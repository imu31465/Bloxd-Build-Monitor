export const id = 66;
export const ids = [66];
export const modules = {
  42341: () => {
    ! function() {
      function FF(jF) {
        return (FF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        })(jF)
      }

      function jF(jF, pF, HF) {
        return (pF = function(jF) {
          var pF = function(jF) {
            if ("object" != FF(jF) || !jF) return jF;
            var pF = jF[Symbol.toPrimitive];
            if (void 0 !== pF) {
              var HF = pF.call(jF, "string");
              if ("object" != FF(HF)) return HF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(jF)
          }(jF);
          return "symbol" == FF(pF) ? pF : pF + ""
        }(pF)) in jF ? Object.defineProperty(jF, pF, {
          value: HF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : jF[pF] = HF, jF
      }

      function pF(FF, jF) {
        var pF = Object.keys(FF);
        if (Object.getOwnPropertySymbols) {
          var HF = Object.getOwnPropertySymbols(FF);
          jF && (HF = HF.filter((function(jF) {
            return Object.getOwnPropertyDescriptor(FF, jF).enumerable
          }))), pF.push.apply(pF, HF)
        }
        return pF
      }

      function HF(FF) {
        for (var HF = 1; arguments.length > HF; HF++) {
          var oF = null != arguments[HF] ? arguments[HF] : {};
          HF % 2 ? pF(Object(oF), !0).forEach((function(pF) {
            jF(FF, pF, oF[pF])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(oF)) : pF(Object(oF)).forEach((function(jF) {
            Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(oF, jF))
          }))
        }
        return FF
      }

      function oF(FF, jF, pF, HF, oF, vF, WF) {
        try {
          var tF = FF[vF](WF),
            KF = tF.value
        } catch (FF) {
          return void pF(FF)
        }
        tF.done ? jF(KF) : Promise.resolve(KF).then(HF, oF)
      }

      function vF(FF) {
        return function() {
          var jF = this,
            pF = arguments;
          return new Promise((function(HF, vF) {
            var WF = FF.apply(jF, pF);

            function tF(FF) {
              oF(WF, HF, vF, tF, KF, "next", FF)
            }

            function KF(FF) {
              oF(WF, HF, vF, tF, KF, "throw", FF)
            }
            tF(void 0)
          }))
        }
      }
      const WF = ["type"];
      var tF = function(FF) {
          return FF[FF.DomContentLoaded = 0] = "DomContentLoaded", FF[FF.Load = 1] = "Load", FF[FF.FullSnapshot = 2] = "FullSnapshot", FF[FF.IncrementalSnapshot = 3] = "IncrementalSnapshot", FF[FF.Meta = 4] = "Meta", FF[FF.Custom = 5] = "Custom", FF[FF.Plugin = 6] = "Plugin", FF
        }({}),
        KF = function(FF) {
          return FF[FF.Mutation = 0] = "Mutation", FF[FF.MouseMove = 1] = "MouseMove", FF[FF.MouseInteraction = 2] = "MouseInteraction", FF[FF.Scroll = 3] = "Scroll", FF[FF.ViewportResize = 4] = "ViewportResize", FF[FF.Input = 5] = "Input", FF[FF.TouchMove = 6] = "TouchMove", FF[FF.MediaInteraction = 7] = "MediaInteraction", FF[FF.StyleSheetRule = 8] = "StyleSheetRule", FF[FF.CanvasMutation = 9] = "CanvasMutation", FF[FF.Font = 10] = "Font", FF[FF.Log = 11] = "Log", FF[FF.Drag = 12] = "Drag", FF[FF.StyleDeclaration = 13] = "StyleDeclaration", FF[FF.Selection = 14] = "Selection", FF[FF.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", FF[FF.CustomElement = 16] = "CustomElement", FF
        }({}),
        zF = function(FF) {
          return FF[FF.MouseUp = 0] = "MouseUp", FF[FF.MouseDown = 1] = "MouseDown", FF[FF.Click = 2] = "Click", FF[FF.ContextMenu = 3] = "ContextMenu", FF[FF.DblClick = 4] = "DblClick", FF[FF.Focus = 5] = "Focus", FF[FF.Blur = 6] = "Blur", FF[FF.TouchStart = 7] = "TouchStart", FF[FF.TouchMove_Departed = 8] = "TouchMove_Departed", FF[FF.TouchEnd = 9] = "TouchEnd", FF[FF.TouchCancel = 10] = "TouchCancel", FF
        }({}),
        CF = function(FF) {
          return FF[FF.Mouse = 0] = "Mouse", FF[FF.Pen = 1] = "Pen", FF[FF.Touch = 2] = "Touch", FF
        }({}),
        qF = function(FF) {
          return FF[FF["2D"] = 0] = "2D", FF[FF.WebGL = 1] = "WebGL", FF[FF.WebGL2 = 2] = "WebGL2", FF
        }({}),
        gF = function(FF) {
          return FF[FF.Play = 0] = "Play", FF[FF.Pause = 1] = "Pause", FF[FF.Seeked = 2] = "Seeked", FF[FF.VolumeChange = 3] = "VolumeChange", FF[FF.RateChange = 4] = "RateChange", FF
        }({}),
        iF = function(FF) {
          return FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF
        }({});

      function lF(FF, jF) {
        return -1 !== FF.indexOf(jF)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var sF = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${sF.source}`, "i"), new RegExp(sF.source, "gi"), "0".repeat(32), "0".repeat(16);
      var ZF = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        yF = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        JF = {};

      function RF(FF) {
        if (JF[FF]) return JF[FF];
        const jF = function(FF) {
            var jF, pF;
            const HF = null === (jF = globalThis) || void 0 === jF || null === (jF = jF.Zone) || void 0 === jF || null === (pF = jF.__symbol__) || void 0 === pF ? void 0 : pF.call(jF, FF);
            return HF && globalThis[HF] ? globalThis[HF] : void 0
          }(FF) || globalThis[FF],
          pF = jF.prototype,
          HF = FF in ZF ? ZF[FF] : void 0,
          oF = Boolean(HF && HF.every((FF => {
            var jF;
            return Boolean(null === (jF = Object.getOwnPropertyDescriptor(pF, FF)) || void 0 === jF || null === (jF = jF.get) || void 0 === jF ? void 0 : jF.toString().includes("[native code]"))
          }))),
          vF = FF in yF ? yF[FF] : void 0,
          WF = Boolean(vF && vF.every((FF => {
            var jF;
            return "function" == typeof pF[FF] && (null === (jF = pF[FF]) || void 0 === jF ? void 0 : jF.toString().includes("[native code]"))
          })));
        if (oF && WF) return JF[FF] = jF.prototype, jF.prototype;
        const tF = document.createElement("iframe");
        tF.style.display = "none";
        let KF = !1;
        try {
          document.body.appendChild(tF);
          const HF = tF.contentWindow;
          if (!HF) return jF.prototype;
          const oF = HF[FF].prototype;
          return oF ? (lF(zF = navigator.userAgent, "AppleWebKit") && !lF(zF, "Chrome") && (tF.classList.add("rr-block", "ph-no-capture"), tF.setAttribute("__rrwebUntaintedPrototype", FF), KF = !0), JF[FF] = oF) : pF
        } catch (FF) {
          return pF
        } finally {
          !KF && tF.parentNode && document.body.removeChild(tF)
        }
        var zF
      }
      var DF = Object.create(null);

      function hF(FF, jF, pF) {
        var HF;
        const oF = DF[FF],
          vF = oF[pF];
        if (vF) return vF.call(jF);
        const WF = RF(FF),
          tF = null === (HF = Object.getOwnPropertyDescriptor(WF, pF)) || void 0 === HF ? void 0 : HF.get;
        return tF ? (oF[pF] = tF, tF.call(jF)) : jF[pF]
      }
      DF.Node = Object.create(null), DF.ShadowRoot = Object.create(null), DF.MutationObserver = Object.create(null), DF.Element = Object.create(null);
      var bF, OF = {};

      function YF(FF, jF, pF) {
        const HF = `${FF}.${String(pF)}`;
        if (OF[HF]) return OF[HF].bind(jF);
        const oF = RF(FF)[pF];
        return "function" != typeof oF ? jF[pF] : (OF[HF] = oF, oF.bind(jF))
      }

      function XF() {
        return RF("MutationObserver").constructor
      }

      function QF(FF, jF, pF) {
        try {
          if (!(jF in FF)) return () => {};
          const HF = FF[jF],
            oF = {
              next: HF
            },
            vF = pF((function() {
              for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
              return oF.next.apply(this, jF)
            }));
          return "function" == typeof vF && (vF.prototype = vF.prototype || {}, Object.defineProperties(vF, {
            __rrweb_original__: {
              enumerable: !1,
              value: HF
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: oF
            }
          })), FF[jF] = vF, () => {
            if (FF[jF] === vF) return void(FF[jF] = oF.next);
            const pF = FF => {
              var jF;
              return "function" == typeof FF ? null !== (jF = FF.__rrweb_layer__) && void 0 !== jF ? jF : FF.__posthog_layer__ : void 0
            };
            let HF = FF[jF],
              WF = pF(HF);
            for (; WF;) {
              if (WF.next === vF) return void(WF.next = oF.next);
              HF = WF.next, WF = pF(HF)
            }
          }
        } catch (FF) {
          return () => {}
        }
      }
      var mF = {
        childNodes: FF => hF("Node", FF, "childNodes"),
        parentNode: FF => hF("Node", FF, "parentNode"),
        parentElement: FF => hF("Node", FF, "parentElement"),
        textContent: FF => hF("Node", FF, "textContent"),
        isConnected(FF) {
          if (void 0 === bF) {
            var jF;
            const FF = null === (jF = Object.getOwnPropertyDescriptor(RF("Node"), "isConnected")) || void 0 === jF ? void 0 : jF.get;
            bF = (null == FF ? void 0 : FF.toString().includes("[native code]")) ? FF : null
          }
          return null == bF ? void 0 : bF.call(FF)
        },
        contains: (FF, jF) => YF("Node", FF, "contains")(jF),
        getRootNode: FF => YF("Node", FF, "getRootNode")(),
        host: FF => FF && "host" in FF ? hF("ShadowRoot", FF, "host") : null,
        styleSheets: FF => FF.styleSheets,
        shadowRoot: FF => FF && "shadowRoot" in FF ? hF("Element", FF, "shadowRoot") : null,
        querySelector: (FF, jF) => YF("Element", FF, "querySelector")(jF),
        querySelectorAll: (FF, jF) => YF("Element", FF, "querySelectorAll")(jF),
        mutationObserver: XF,
        patch: QF
      };

      function IF() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (FF) {}
        return Date.now()
      }
      var MF = 0,
        TF = 0;

      function LF() {
        MF += 1
      }

      function xF() {
        return MF
      }

      function fF(FF, jF) {
        return (jF !== MF || FF > 6e4) && (TF += 1, !0)
      }
      var aF = 0,
        VF = 0,
        EF = 0,
        dF = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        nF = null,
        BF = null,
        AF = [],
        UF = 0,
        eF = 0,
        GF = {
          slowestBatchMs: 0
        },
        SF = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function wF(FF) {
        var jF;
        (aF += 1) > 1 || (dF = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, AF = [], UF = 0, BF = (jF = FF) && jF > 0 ? jF : null, VF = IF(), EF = MF)
      }

      function cF() {
        return 0 === aF ? nF || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (aF -= 1) > 0 ? dF : (dF.durationMs = IF() - VF, dF.deferredStylesheetCount = UF, SF.deferredCount += UF, BF = null, fF(dF.durationMs, EF) ? dF : nF = dF)
      }

      function uF(FF, jF, pF) {
        let HF = FF.length;
        if (pF >= 32) return HF;
        for (let oF = 0; FF.length > oF; oF++) {
          const vF = FF[oF];
          try {
            const FF = vF.cssRules;
            if (FF && FF.length) HF += uF(FF, jF, pF + 1);
            else if (jF && vF.styleSheet) {
              const FF = vF.styleSheet;
              if (!jF.has(FF)) {
                jF.add(FF);
                const oF = FF.rules || FF.cssRules;
                oF && (HF += uF(oF, jF, pF + 1))
              }
            }
          } catch (FF) {}
        }
        return HF
      }

      function rF(FF) {
        if (0 === aF) return;
        const jF = uF(FF, null, 0);
        dF.cssRuleCount += jF, eF > 0 && (dF.nonDeferrableCssRuleCount += jF)
      }

      function kF(FF) {
        eF += 1;
        try {
          return FF()
        } finally {
          eF -= 1
        }
      }

      function PF(FF) {
        aF > 0 && (dF.stylesheetMs += FF)
      }

      function NF(FF) {
        if (0 === aF || null === BF) return !1;
        const jF = dF.cssRuleCount - dF.nonDeferrableCssRuleCount;
        return jF >= BF || jF + function(FF) {
          try {
            const jF = FF && (FF.rules || FF.cssRules);
            if (!jF) return 0;
            const pF = new WeakSet;
            return pF.add(FF), uF(jF, pF, 0)
          } catch (FF) {
            return 0
          }
        }(FF) > BF
      }

      function Fj() {
        const FF = AF;
        return AF = [], FF
      }

      function jj() {
        SF.failedCount += 1
      }

      function pj(FF) {
        FF > 0 && (SF.abandonedCount += FF)
      }

      function Hj(FF) {
        return Hj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        }, Hj(FF)
      }

      function oj(FF, jF, pF) {
        return (jF = function(FF) {
          var jF = function(FF) {
            if ("object" != Hj(FF) || !FF) return FF;
            var jF = FF[Symbol.toPrimitive];
            if (void 0 !== jF) {
              var pF = jF.call(FF, "string");
              if ("object" != Hj(pF)) return pF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(FF)
          }(FF);
          return "symbol" == Hj(jF) ? jF : jF + ""
        }(jF)) in FF ? Object.defineProperty(FF, jF, {
          value: pF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : FF[jF] = pF, FF
      }

      function vj(FF) {
        return FF.nodeType === FF.ELEMENT_NODE
      }

      function Wj(FF) {
        const jF = FF && "host" in FF && "mode" in FF && mF.host(FF) || null;
        return Boolean(jF && "shadowRoot" in jF && mF.shadowRoot(jF) === FF)
      }

      function tj(FF) {
        return "[object ShadowRoot]" === {}.toString.call(FF)
      }

      function Kj(FF) {
        return FF.includes(" background-clip: text;") && !FF.includes(" -webkit-background-clip: text;") && (FF = FF.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), FF
      }

      function zj(FF) {
        const {
          cssText: jF
        } = FF;
        if (3 > jF.split('"').length) return jF;
        const pF = ["@import", `url(${JSON.stringify(FF.href)})`];
        return "" === FF.layerName ? pF.push("layer") : FF.layerName && pF.push(`layer(${FF.layerName})`), FF.supportsText && pF.push(`supports(${FF.supportsText})`), FF.media.length && pF.push(FF.media.mediaText), pF.join(" ") + ";"
      }
      var Cj = 0;

      function qj(FF) {
        const jF = 0 === Cj,
          pF = jF ? IF() : 0;
        Cj += 1;
        try {
          const jF = FF.rules || FF.cssRules;
          if (!jF) return null;
          rF(jF);
          let pF = FF.href;
          return !pF && FF.ownerNode && (pF = FF.ownerNode.baseURI), Kj(Array.from(jF, (FF => gj(FF, pF))).join(""))
        } catch (FF) {
          return null
        } finally {
          Cj -= 1, jF && PF(IF() - pF)
        }
      }

      function gj(FF, jF) {
        if (lj(FF)) {
          let jF;
          try {
            jF = qj(FF.styleSheet) || zj(FF)
          } catch (pF) {
            jF = FF.cssText
          }
          try {
            var pF;
            if (jF && (null === (pF = FF.styleSheet) || void 0 === pF ? void 0 : pF.href)) return Mj(jF, FF.styleSheet.href)
          } catch (FF) {}
          return jF
        } {
          let pF = FF.cssText;
          return sj(FF) && FF.selectorText.includes(":") && (pF = ij(pF)), jF ? Mj(pF, jF) : pF
        }
      }

      function ij(FF) {
        return FF.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function lj(FF) {
        return "styleSheet" in FF
      }

      function sj(FF) {
        return "selectorText" in FF
      }
      var Zj = /^-?[A-Za-z_][\w-]*$/,
        yj = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Jj = class {
        constructor() {
          oj(this, "idNodeMap", new Map), oj(this, "nodeMetaMap", new WeakMap)
        }
        getId(FF) {
          var jF, pF;
          return FF && null !== (jF = null === (pF = this.getMeta(FF)) || void 0 === pF ? void 0 : pF.id) && void 0 !== jF ? jF : -1
        }
        woF(FF) {
          return this.idNodeMap.get(FF) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(FF) {
          return this.nodeMetaMap.get(FF) || null
        }
        removeNodeFromMap(FF) {
          const jF = this.getId(FF);
          if (this.idNodeMap.delete(jF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF))), vj(FF)) {
            const jF = mF.shadowRoot(FF);
            jF && this.removeNodeFromMap(jF), "IFRAME" === FF.nodeName && FF.contentDocument && this.removeNodeFromMap(FF.contentDocument)
          }
        }
        has(FF) {
          return this.idNodeMap.has(FF)
        }
        hasNode(FF) {
          return this.nodeMetaMap.has(FF)
        }
        add(FF, jF) {
          this.idNodeMap.set(jF.id, FF), this.nodeMetaMap.set(FF, jF)
        }
        replace(FF, jF) {
          const pF = this.woF(FF);
          if (pF) {
            const FF = this.nodeMetaMap.get(pF);
            FF && this.nodeMetaMap.set(jF, FF)
          }
          this.idNodeMap.set(FF, jF)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Rj(FF) {
        let {
          element: jF,
          maskInputOptions: pF,
          tagName: HF,
          type: oF,
          value: vF,
          maskInputFn: WF
        } = FF, tF = vF || "";
        const KF = oF && Dj(oF);
        return (pF[HF.toLowerCase()] || KF && pF[KF]) && (tF = WF ? WF(tF, jF) : "*".repeat(tF.length)), tF
      }

      function Dj(FF) {
        return FF.toLowerCase()
      }
      var hj = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function bj(FF) {
        let {
          element: jF,
          name: pF,
          value: HF,
          maskAllElementAttributes: oF,
          maskAttributeFn: vF,
          isGenerated: WF = !1
        } = FF;
        return HF ? oF ? WF && hj.has(Dj(pF)) ? HF : "*".repeat(HF.length) : vF ? vF(pF, HF, jF) : HF : HF
      }
      var Oj = "__rrweb_original__";

      function Yj(FF) {
        try {
          const jF = FF.type;
          return FF.hasAttribute("data-rr-is-password") ? "password" : jF ? Dj(jF) : null
        } catch (FF) {
          return null
        }
      }
      var Xj = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Qj = /^(?:[a-z+]+:)?\/\//i,
        mj = /^www\..*/i,
        Ij = /^(data:)([^,]*),(.*)/i;

      function Mj(FF, jF) {
        return (FF || "").replace(Xj, ((FF, pF, HF, oF, vF, WF) => {
          const tF = HF || vF || WF,
            KF = pF || oF || "";
          if (!tF) return FF;
          if (Qj.test(tF) || mj.test(tF)) return `url(${KF}${tF}${KF})`;
          if (Ij.test(tF)) return `url(${KF}${tF}${KF})`;
          if ("/" === tF[0]) return `url(${KF}${function(FF){let jF="";return jF=FF.indexOf("//")>-1?FF.split("/").slice(0,3).join("/"):FF.split("/")[0],jF=jF.split("?")[0],jF}(jF)+tF}${KF})`;
          const zF = jF.split("/"),
            CF = tF.split("/");
          zF.pop();
          for (const jF of CF) "." !== jF && (".." === jF ? zF.pop() : zF.push(jF));
          return `url(${KF}${zF.join("/")}${KF})`
        }))
      }
      var Tj, Lj, xj = new Map,
        fj = 1,
        aj = new RegExp("[^a-z0-9-_:]");

      function Vj() {
        return fj++
      }
      var Ej = !1,
        dj = /^[^ \t\n\r\u000c]+/,
        nj = /^[, \t\n\r\u000c]+/,
        Bj = new WeakMap;

      function Aj(FF, jF) {
        return jF && "" !== jF.trim() ? Uj(FF, jF) : jF
      }

      function Uj(FF, jF) {
        let pF = Bj.get(FF);
        if (pF || (pF = FF.createElement("a"), Bj.set(FF, pF)), jF) {
          if (jF.startsWith("blob:") || jF.startsWith("data:")) return jF
        } else jF = "";
        return pF.setAttribute("href", jF), pF.href
      }

      function ej(FF, jF) {
        return (null == jF ? void 0 : jF.maxBase64ImageLength) ? function(FF, jF) {
          return jF && FF.length > jF ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : FF
        }(FF, jF.maxBase64ImageLength) : FF
      }

      function Gj(FF, jF, pF, HF, oF, vF) {
        if (!HF) return HF;
        if ("src" === pF || "href" === pF && ("use" !== jF || "#" !== HF[0])) {
          if ("link" === jF && oF) {
            var WF;
            const FF = null === (WF = oF.sheet) || void 0 === WF ? void 0 : WF.href;
            if (FF) return FF
          }
          const pF = Aj(FF, HF);
          if (pF.startsWith("data:")) {
            if ("img" === jF && oF) {
              let FF = pF;
              return ((null == vF ? void 0 : vF.type) || void 0 !== (null == vF ? void 0 : vF.quality)) && (FF = function(FF, jF, pF, HF) {
                if (1e5 > jF.length) return jF;
                if (!FF.complete || 0 === FF.naturalWidth) return jF;
                if (FF.naturalWidth > 4096 || FF.naturalHeight > 4096) return jF;
                const oF = xj.get(jF);
                if (oF && oF.type === pF && oF.quality === HF) return oF.result;
                try {
                  const oF = document.createElement("canvas");
                  oF.width = FF.naturalWidth, oF.height = FF.naturalHeight;
                  const vF = oF.getContext("2d");
                  if (!vF) return jF;
                  vF.drawImage(FF, 0, 0);
                  const WF = oF.toDataURL(pF || "image/webp", null != HF ? HF : .4),
                    tF = jF.length > WF.length ? WF : jF;
                  if (xj.size >= 10) {
                    const FF = xj.keys().next().value;
                    void 0 !== FF && xj.delete(FF)
                  }
                  return xj.set(jF, {
                    type: pF,
                    quality: HF,
                    result: tF
                  }), tF
                } catch (FF) {
                  return jF
                }
              }(oF, pF, vF.type, vF.quality)), ej(FF, vF)
            }
            if ("image" === jF) return ej(pF, vF)
          }
          return pF
        }
        if ("xlink:href" === pF && "#" !== HF[0]) {
          const pF = Aj(FF, HF);
          return "image" === jF && pF.startsWith("data:") ? ej(pF, vF) : pF
        }
        return "background" !== pF || "table" !== jF && "td" !== jF && "th" !== jF ? "srcset" === pF ? function(FF, jF) {
          if ("" === jF.trim()) return jF;
          let pF = 0;

          function HF(FF) {
            let HF;
            const oF = FF.exec(jF.substring(pF));
            return oF ? (HF = oF[0], pF += HF.length, HF) : ""
          }
          const oF = [];
          for (; HF(nj), jF.length > pF;) {
            let vF = HF(dj);
            if ("," === vF.slice(-1)) vF = Aj(FF, vF.substring(0, vF.length - 1)), oF.push(vF);
            else {
              let HF = "";
              vF = Aj(FF, vF);
              let WF = !1;
              for (;;) {
                const FF = jF.charAt(pF);
                if ("" === FF) {
                  oF.push((vF + HF).trim());
                  break
                }
                if (WF) ")" === FF && (WF = !1);
                else {
                  if ("," === FF) {
                    pF += 1, oF.push((vF + HF).trim());
                    break
                  }
                  "(" === FF && (WF = !0)
                }
                HF += FF, pF += 1
              }
            }
          }
          return oF.join(", ")
        }(FF, HF) : "style" === pF ? Mj(HF, Uj(FF)) : "object" === jF && "data" === pF ? Aj(FF, HF) : HF : Aj(FF, HF)
      }

      function Sj(FF, jF, pF) {
        return ("video" === FF || "audio" === FF) && "autoplay" === Dj(jF)
      }

      function wj(FF) {
        return "string" == typeof FF && Dj(FF).split(/\s+/).includes("stylesheet")
      }

      function cj(FF, jF, pF) {
        if (!FF) return !1;
        if (FF.nodeType !== FF.ELEMENT_NODE) return !!pF && cj(mF.parentNode(FF), jF, pF);
        for (let HF = FF.classList.length; HF--;)
          if (jF.test(FF.classList[HF])) return !0;
        return !!pF && cj(mF.parentNode(FF), jF, pF)
      }

      function uj(FF, jF, pF, HF) {
        let oF;
        if (vj(FF)) {
          if (oF = FF, !mF.childNodes(oF).length) return !1
        } else {
          if (null === mF.parentElement(FF)) return !1;
          oF = mF.parentElement(FF)
        }
        try {
          if ("string" == typeof jF) {
            if (HF) {
              if (oF.closest(`.${jF}`)) return !0
            } else if (oF.classList.contains(jF)) return !0
          } else if (cj(oF, jF, HF)) return !0;
          if (pF)
            if (HF) {
              if (oF.closest(pF)) return !0
            } else if (oF.matches(pF)) return !0
        } catch (FF) {}
        return !1
      }

      function rj(FF, jF, pF) {
        const HF = FF.removeEventListener;
        "function" == typeof HF && HF.call(FF, jF, pF)
      }
      var kj = new Map;

      function Pj(FF, jF) {
        return Array.from(FF.styleSheets).find((FF => FF.href === jF))
      }

      function Nj(FF) {
        return null == FF ? "" : FF.toLowerCase()
      }
      var Fp = !1,
        jp = !1;

      function pp(FF, jF) {
        const {
          doc: pF,
          mirror: HF,
          blockClass: oF,
          blockSelector: vF,
          maskTextClass: WF,
          maskTextSelector: tF,
          skipChild: KF = !1,
          inlineStylesheet: zF = !0,
          maskInputOptions: CF = {},
          maskTextFn: qF,
          maskInputFn: gF,
          maskAllElementAttributes: lF = !1,
          maskAttributeFn: sF,
          slimDOMOptions: ZF,
          dataURLOptions: yF = {},
          inlineImages: JF = !1,
          recordCanvas: RF = !1,
          canvasMaskingConfigured: DF,
          onSerialize: hF,
          onIframeLoad: bF,
          iframeLoadTimeout: OF = 5e3,
          onIframeListenerRegistered: YF,
          onStylesheetLoad: XF,
          stylesheetLoadTimeout: QF = 5e3,
          keepIframeSrcFn: IF = () => !1,
          newlyAddedElement: MF = !1,
          depth: TF = 0,
          maxDepth: LF = 50
        } = jF;
        let {
          needsMask: xF
        } = jF, {
          preserveWhiteSpace: fF = !0
        } = jF;
        if (TF >= LF) return jp = !0, Fp || (Fp = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${LF}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        xF || (xF = uj(FF, WF, tF, void 0 === xF)), aF > 0 && (dF.nodeCount += 1);
        const VF = function(FF, jF) {
          const {
            doc: pF,
            mirror: HF,
            blockClass: oF,
            blockSelector: vF,
            needsMask: WF,
            inlineStylesheet: tF,
            maskInputOptions: KF = {},
            maskTextFn: zF,
            maskInputFn: CF,
            maskAllElementAttributes: qF = !1,
            maskAttributeFn: gF,
            dataURLOptions: lF = {},
            inlineImages: sF,
            recordCanvas: ZF,
            canvasMaskingConfigured: yF,
            keepIframeSrcFn: JF,
            newlyAddedElement: RF = !1
          } = jF, DF = function(FF, jF) {
            if (!jF.hasNode(FF)) return;
            const pF = jF.getId(FF);
            return 1 === pF ? void 0 : pF
          }(pF, HF);
          switch (FF.nodeType) {
            case FF.DOCUMENT_NODE:
              return "CSS1Compat" !== FF.compatMode ? {
                type: iF.Document,
                childNodes: [],
                compatMode: FF.compatMode
              } : {
                type: iF.Document,
                childNodes: []
              };
            case FF.DOCUMENT_TYPE_NODE:
              return {
                type: iF.DocumentType, name: FF.name, publicId: FF.publicId, systemId: FF.systemId, rootId: DF
              };
            case FF.ELEMENT_NODE:
              return function(FF, jF) {
                const {
                  doc: pF,
                  blockClass: HF,
                  blockSelector: oF,
                  inlineStylesheet: vF,
                  maskInputOptions: WF = {},
                  maskInputFn: tF,
                  maskAllElementAttributes: KF = !1,
                  maskAttributeFn: zF,
                  dataURLOptions: CF = {},
                  inlineImages: qF,
                  recordCanvas: gF,
                  canvasMaskingConfigured: lF,
                  keepIframeSrcFn: sF,
                  newlyAddedElement: ZF = !1,
                  rootId: yF
                } = jF, JF = function(FF, jF, pF) {
                  try {
                    if ("string" == typeof jF) {
                      if (FF.classList.contains(jF)) return !0
                    } else
                      for (let pF = FF.classList.length; pF--;)
                        if (jF.test(FF.classList[pF])) return !0;
                    if (pF) return FF.matches(pF)
                  } catch (FF) {}
                  return !1
                }(FF, HF, oF), RF = function(FF) {
                  if (FF instanceof HTMLFormElement) return "form";
                  const jF = Dj(FF.tagName);
                  return aj.test(jF) ? "div" : jF
                }(FF), DF = new Set;
                let hF = {};
                const bF = FF.attributes.length;
                for (let iF = 0; bF > iF; iF++) {
                  const jF = FF.attributes[iF];
                  Sj(RF, jF.name) || (hF[jF.name] = Gj(pF, RF, Dj(jF.name), jF.value, FF, CF))
                }
                if ("link" === RF && vF && !JF && wj(hF.rel)) {
                  let jF = FF.sheet;
                  if (!jF) {
                    const HF = function(FF) {
                      return FF.href
                    }(FF);
                    HF && (jF = Pj(pF, HF), !jF && HF.includes(".css")) && (jF = Pj(pF, window.location.origin + "/" + HF.replace(window.location.href, "")))
                  }
                  let HF = null;
                  jF && (NF(jF) ? aF > 0 && (AF.push(FF), UF += 1) : HF = qj(jF)), HF && (delete hF.rel, delete hF.href, hF._cssText = HF)
                }
                var OF;
                if ("style" === RF && FF.sheet && !(FF.innerText || mF.textContent(FF) || "").trim().length) {
                  const jF = kF((() => qj(FF.sheet)));
                  jF && (hF._cssText = jF)
                }
                if ("input" === RF || "textarea" === RF || "select" === RF) {
                  const jF = FF.value,
                    pF = FF.checked;
                  "radio" !== hF.type && "checkbox" !== hF.type && "submit" !== hF.type && "button" !== hF.type && jF ? hF.value = Rj({
                    element: FF,
                    type: Yj(FF),
                    tagName: RF,
                    value: jF,
                    maskInputOptions: WF,
                    maskInputFn: tF
                  }) : pF && (hF.checked = pF)
                }
                if ("option" === RF && (FF.selected && !WF.select ? hF.selected = !0 : delete hF.selected), "dialog" === RF && FF.open) {
                  try {
                    hF.rr_open_mode = FF.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (FF) {
                    hF.rr_open_mode = "modal", hF.ph_rr_could_not_detect_modal = !0
                  }
                  DF.add("rr_open_mode")
                }
                if ("canvas" === RF && gF && !(null == lF ? void 0 : lF())) try {
                  if ("2d" === FF.__context)(function(FF) {
                    const jF = FF.getContext("2d");
                    if (!jF) return !0;
                    for (let pF = 0; FF.width > pF; pF += 50)
                      for (let HF = 0; FF.height > HF; HF += 50) {
                        const oF = jF.getImageData,
                          vF = Oj in oF ? oF[Oj] : oF;
                        let WF;
                        try {
                          WF = vF.call(jF, pF, HF, Math.min(50, FF.width - pF), Math.min(50, FF.height - HF))
                        } catch (FF) {
                          return !1
                        }
                        if (new Uint32Array(WF.data.buffer).some((FF => 0 !== FF))) return !1
                      }
                    return !0
                  })(FF) || (hF.rr_dataURL = FF.toDataURL(CF.type, CF.quality));
                  else if (!("__context" in FF)) {
                    const jF = FF.toDataURL(CF.type, CF.quality),
                      HF = pF.createElement("canvas");
                    HF.width = FF.width, HF.height = FF.height, jF !== HF.toDataURL(CF.type, CF.quality) && (hF.rr_dataURL = jF)
                  }
                } catch (FF) {
                  "SecurityError" === (null == (OF = FF) ? void 0 : OF.name) ? Ej || (Ej = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", OF)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", OF)
                }
                let YF, XF = !1;
                if ("img" === RF && qF) {
                  Tj || (Tj = pF.createElement("canvas"), Lj = Tj.getContext("2d"));
                  const jF = FF,
                    HF = jF.currentSrc || jF.getAttribute("src") || "<unknown-src>",
                    oF = jF.crossOrigin,
                    vF = (jF, pF) => XF ? bj({
                      element: FF,
                      name: jF,
                      value: pF,
                      maskAllElementAttributes: KF,
                      maskAttributeFn: zF
                    }) : pF,
                    WF = () => {
                      rj(jF, "load", WF);
                      try {
                        Tj.width = jF.naturalWidth, Tj.height = jF.naturalHeight, Lj.drawImage(jF, 0, 0);
                        const FF = Tj.toDataURL(CF.type, CF.quality);
                        hF.rr_dataURL = vF("rr_dataURL", FF)
                      } catch (FF) {
                        if ("anonymous" !== jF.crossOrigin) return jF.crossOrigin = "anonymous", void(jF.complete && 0 !== jF.naturalWidth ? WF() : jF.addEventListener("load", WF));
                        console.warn(`Cannot inline img src=${HF}! Error: ${FF}`)
                      }
                      "anonymous" === jF.crossOrigin && (oF ? hF.crossOrigin = vF("crossOrigin", oF) : jF.removeAttribute("crossorigin"))
                    };
                  jF.complete && 0 !== jF.naturalWidth ? WF() : jF.addEventListener("load", WF)
                }
                if ("audio" === RF || "video" === RF) {
                  const jF = hF;
                  jF.rr_mediaState = FF.paused ? "paused" : "played", DF.add("rr_mediaState"), jF.rr_mediaCurrentTime = FF.currentTime, jF.rr_mediaPlaybackRate = FF.playbackRate, jF.rr_mediaMuted = FF.muted, jF.rr_mediaLoop = FF.loop, jF.rr_mediaVolume = FF.volume
                }
                if (ZF || (FF.scrollLeft && (hF.rr_scrollLeft = FF.scrollLeft), FF.scrollTop && (hF.rr_scrollTop = FF.scrollTop)), JF) {
                  var QF, IF, MF;
                  const {
                    width: jF,
                    height: HF,
                    left: oF,
                    top: vF
                  } = FF.getBoundingClientRect(), WF = null === (QF = pF.defaultView) || void 0 === QF ? void 0 : QF.getComputedStyle(FF);
                  hF = {
                    class: hF.class,
                    rr_width: `${jF}px`,
                    rr_height: `${HF}px`,
                    rr_left: `${Math.floor(oF+((null===(IF=pF.defaultView)||void 0===IF?void 0:IF.scrollX)||0))}px`,
                    rr_top: `${Math.floor(vF+((null===(MF=pF.defaultView)||void 0===MF?void 0:MF.scrollY)||0))}px`
                  }, DF.add("rr_width"), DF.add("rr_height"), DF.add("rr_left"), DF.add("rr_top"), WF && (hF.rr_position = WF.position || "static", DF.add("rr_position"), WF.transform && "none" !== WF.transform && (hF.rr_transform = WF.transform, DF.add("rr_transform")), WF.display && WF.display.startsWith("inline") && (hF.rr_display = WF.display, DF.add("rr_display")))
                }
                if ("iframe" !== RF || sF(hF.src) || (FF.contentDocument || (hF.rr_src = hF.src), delete hF.src), KF || zF)
                  for (const [iF, mF] of Object.entries(hF)) "string" != typeof mF && null !== mF || (hF[iF] = bj({
                    element: FF,
                    name: iF,
                    value: mF,
                    maskAllElementAttributes: KF,
                    maskAttributeFn: zF,
                    isGenerated: DF.has(iF)
                  }));
                XF = !0;
                try {
                  customElements.get(RF) && (YF = !0)
                } catch (FF) {}
                return {
                  type: iF.Element,
                  tagName: RF,
                  attributes: hF,
                  childNodes: [],
                  isSVG: (TF = FF, Boolean("svg" === TF.tagName || TF.ownerSVGElement) || void 0),
                  needBlock: JF,
                  rootId: yF,
                  isCustom: YF
                };
                var TF
              }(FF, {
                doc: pF,
                blockClass: oF,
                blockSelector: vF,
                inlineStylesheet: tF,
                maskInputOptions: KF,
                maskInputFn: CF,
                maskAllElementAttributes: qF,
                maskAttributeFn: gF,
                dataURLOptions: lF,
                inlineImages: sF,
                recordCanvas: ZF,
                canvasMaskingConfigured: yF,
                keepIframeSrcFn: JF,
                newlyAddedElement: RF,
                rootId: DF
              });
            case FF.TEXT_NODE:
              return function(FF, jF) {
                const {
                  needsMask: pF,
                  maskTextFn: HF,
                  rootId: oF
                } = jF, vF = mF.parentNode(FF), WF = vF && vF.tagName;
                let tF = mF.textContent(FF);
                const KF = "STYLE" === WF || void 0,
                  zF = "SCRIPT" === WF || void 0;
                if (KF && tF) {
                  try {
                    var CF;
                    if (FF.nextSibling || FF.previousSibling);
                    else if (NF(vF.sheet));
                    else if (null === (CF = vF.sheet) || void 0 === CF ? void 0 : CF.cssRules) {
                      const FF = qj(vF.sheet);
                      FF && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(FF) && (tF = FF)
                    }
                  } catch (jF) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${jF}`, FF)
                  }
                  tF = Mj(tF, Uj(jF.doc))
                }
                return zF && (tF = "SCRIPT_PLACEHOLDER"), !KF && !zF && tF && pF && (tF = HF ? HF(tF, mF.parentElement(FF)) : tF.replace(/[\S]/g, "*")), {
                  type: iF.Text,
                  textContent: tF || "",
                  isStyle: KF,
                  rootId: oF
                }
              }(FF, {
                doc: pF,
                needsMask: WF,
                maskTextFn: zF,
                rootId: DF
              });
            case FF.CDATA_SECTION_NODE:
              return {
                type: iF.CDATA, textContent: "", rootId: DF
              };
            case FF.COMMENT_NODE:
              return {
                type: iF.Comment, textContent: mF.textContent(FF) || "", rootId: DF
              };
            default:
              return !1
          }
        }(FF, {
          doc: pF,
          mirror: HF,
          blockClass: oF,
          blockSelector: vF,
          needsMask: xF,
          inlineStylesheet: zF,
          maskInputOptions: CF,
          maskTextFn: qF,
          maskInputFn: gF,
          maskAllElementAttributes: lF,
          maskAttributeFn: sF,
          dataURLOptions: yF,
          inlineImages: JF,
          recordCanvas: RF,
          canvasMaskingConfigured: DF,
          keepIframeSrcFn: IF,
          newlyAddedElement: MF
        });
        if (!VF) return console.warn(FF, "not serialized"), null;
        let EF;
        EF = HF.hasNode(FF) ? HF.getId(FF) : function(FF, jF) {
          if (jF.comment && FF.type === iF.Comment) return !0;
          if (FF.type === iF.Element) {
            if (jF.script && ("script" === FF.tagName || "link" === FF.tagName && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === FF.tagName && "prefetch" === FF.attributes.rel && "string" == typeof FF.attributes.href && "js" === function(FF) {
                var jF;
                let pF;
                try {
                  pF = new URL(FF, window.location.href)
                } catch (FF) {
                  return null
                }
                const HF = pF.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (jF = null == HF ? void 0 : HF[1]) && void 0 !== jF ? jF : null
              }(FF.attributes.href))) return !0;
            if (jF.headFavicon && ("link" === FF.tagName && "shortcut icon" === FF.attributes.rel || "meta" === FF.tagName && (Nj(FF.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Nj(FF.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(Nj(FF.attributes.rel))))) return !0;
            if ("meta" === FF.tagName) {
              if (jF.headMetaDescKeywords && Nj(FF.attributes.name).match(/^description|keywords$/)) return !0;
              if (jF.headMetaSocial && (Nj(FF.attributes.property).match(/^(og|twitter|fb):/) || Nj(FF.attributes.name).match(/^(og|twitter):/) || "pinterest" === Nj(FF.attributes.name))) return !0;
              if (jF.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(Nj(FF.attributes.name))) return !0;
              if (jF.headMetaHttpEquiv && void 0 !== FF.attributes["http-equiv"]) return !0;
              if (jF.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(Nj(FF.attributes.name)) || Nj(FF.attributes.property).match(/^article:/) || Nj(FF.attributes.property).match(/^product:/))) return !0;
              if (jF.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(Nj(FF.attributes.name))) return !0
            }
          }
          return !1
        }(VF, ZF) || !fF && VF.type === iF.Text && !VF.isStyle && !VF.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Vj();
        const nF = Object.assign(VF, {
          id: EF
        });
        if (HF.add(FF, nF), -2 === EF) return null;
        hF && hF(FF);
        let BF = !KF;
        if (nF.type === iF.Element) {
          BF = BF && !nF.needBlock, delete nF.needBlock;
          const jF = mF.shadowRoot(FF);
          jF && tj(jF) && (nF.isShadowHost = !0)
        }
        if ((nF.type === iF.Document || nF.type === iF.Element) && BF) {
          ZF.headWhitespace && nF.type === iF.Element && "head" === nF.tagName && (fF = !1);
          const jF = {
            doc: pF,
            mirror: HF,
            blockClass: oF,
            blockSelector: vF,
            needsMask: xF,
            maskTextClass: WF,
            maskTextSelector: tF,
            skipChild: KF,
            inlineStylesheet: zF,
            maskInputOptions: CF,
            maskTextFn: qF,
            maskInputFn: gF,
            maskAllElementAttributes: lF,
            maskAttributeFn: sF,
            slimDOMOptions: ZF,
            dataURLOptions: yF,
            inlineImages: JF,
            recordCanvas: RF,
            canvasMaskingConfigured: DF,
            preserveWhiteSpace: fF,
            onSerialize: hF,
            onIframeLoad: bF,
            iframeLoadTimeout: OF,
            onIframeListenerRegistered: YF,
            onStylesheetLoad: XF,
            stylesheetLoadTimeout: QF,
            keepIframeSrcFn: IF,
            depth: TF + 1,
            maxDepth: LF
          };
          if (nF.type === iF.Element && "textarea" === nF.tagName && void 0 !== nF.attributes.value);
          else
            for (const pF of Array.from(mF.childNodes(FF))) {
              const FF = pp(pF, jF);
              FF && nF.childNodes.push(FF)
            }
          let MF = null;
          if (vj(FF) && (MF = mF.shadowRoot(FF)))
            for (const FF of Array.from(mF.childNodes(MF))) {
              const pF = pp(FF, jF);
              pF && (tj(MF) && (pF.isShadow = !0), nF.childNodes.push(pF))
            }
        }
        const eF = mF.parentNode(FF);
        if (eF && Wj(eF) && tj(eF) && (nF.isShadow = !0), nF.type === iF.Element && "iframe" === nF.tagName) {
          const jF = function(FF, jF, pF) {
            const HF = () => {},
              oF = FF.contentWindow;
            if (!oF) return HF;
            let vF;
            try {
              vF = oF.document.readyState
            } catch (FF) {
              return HF
            }
            const WF = () => jF();
            if ("complete" !== vF) {
              let HF = !1,
                oF = null;
              const vF = () => {
                  HF || (HF = !0, null !== oF && (clearTimeout(oF), oF = null), rj(FF, "load", tF), FF.addEventListener("load", WF), jF())
                },
                tF = () => vF();
              return oF = setTimeout(vF, pF), FF.addEventListener("load", tF), () => {
                null !== oF && (clearTimeout(oF), oF = null), HF ? rj(FF, "load", WF) : (HF = !0, rj(FF, "load", tF))
              }
            }
            const tF = "about:blank";
            let KF;
            try {
              KF = oF.location.href
            } catch (FF) {
              return HF
            }
            if (KF !== tF || FF.src === tF || "" === FF.src) {
              const pF = setTimeout(jF, 0);
              return FF.addEventListener("load", WF), () => {
                clearTimeout(pF), rj(FF, "load", WF)
              }
            }
            return FF.addEventListener("load", WF), () => {
              rj(FF, "load", WF)
            }
          }(FF, (() => {
            const jF = FF.contentDocument;
            if (jF && bF) {
              const pF = pp(jF, {
                doc: jF,
                mirror: HF,
                blockClass: oF,
                blockSelector: vF,
                needsMask: xF,
                maskTextClass: WF,
                maskTextSelector: tF,
                skipChild: !1,
                inlineStylesheet: zF,
                maskInputOptions: CF,
                maskTextFn: qF,
                maskInputFn: gF,
                maskAllElementAttributes: lF,
                maskAttributeFn: sF,
                slimDOMOptions: ZF,
                dataURLOptions: yF,
                inlineImages: JF,
                recordCanvas: RF,
                canvasMaskingConfigured: DF,
                preserveWhiteSpace: fF,
                onSerialize: hF,
                onIframeLoad: bF,
                iframeLoadTimeout: OF,
                onIframeListenerRegistered: YF,
                onStylesheetLoad: XF,
                stylesheetLoadTimeout: QF,
                keepIframeSrcFn: IF,
                depth: TF + 1,
                maxDepth: LF
              });
              pF && bF(FF, pF)
            }
          }), OF);
          null == YF || YF(FF, jF)
        }
        return nF.type === iF.Element && "link" === nF.tagName && wj(nF.attributes.rel) && function(jF, KF, iF) {
          if (kj.has(jF)) return;
          let YF;
          try {
            YF = jF.sheet
          } catch (FF) {
            return
          }
          if (YF) return;
          const mF = new AbortController;
          let MF = !1;
          const aF = () => {
              if (!MF) {
                MF = !0;
                try {
                  (() => {
                    if (XF) {
                      const jF = pp(FF, {
                        doc: pF,
                        mirror: HF,
                        blockClass: oF,
                        blockSelector: vF,
                        needsMask: xF,
                        maskTextClass: WF,
                        maskTextSelector: tF,
                        skipChild: !1,
                        inlineStylesheet: zF,
                        maskInputOptions: CF,
                        maskTextFn: qF,
                        maskInputFn: gF,
                        maskAllElementAttributes: lF,
                        maskAttributeFn: sF,
                        slimDOMOptions: ZF,
                        dataURLOptions: yF,
                        inlineImages: JF,
                        recordCanvas: RF,
                        canvasMaskingConfigured: DF,
                        preserveWhiteSpace: fF,
                        onSerialize: hF,
                        onIframeLoad: bF,
                        iframeLoadTimeout: OF,
                        onStylesheetLoad: XF,
                        stylesheetLoadTimeout: QF,
                        keepIframeSrcFn: IF,
                        depth: TF,
                        maxDepth: LF
                      });
                      jF && XF(FF, jF)
                    }
                  })()
                } finally {
                  kj.delete(jF), mF.abort()
                }
              }
            },
            VF = setTimeout(aF, iF);
          mF.signal.addEventListener("abort", (() => clearTimeout(VF)), {
            once: !0
          }), jF.addEventListener("load", aF, {
            signal: mF.signal,
            once: !0
          }), kj.set(jF, mF)
        }(FF, 0, QF), nF
      }

      function Hp(FF) {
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
      var op = class FF {
        constructor() {
          oj(this, "parentElement", null), oj(this, "parentNode", null), oj(this, "ownerDocument", void 0), oj(this, "firstChild", null), oj(this, "lastChild", null), oj(this, "previousSibling", null), oj(this, "nextSibling", null), oj(this, "ELEMENT_NODE", 1), oj(this, "TEXT_NODE", 3), oj(this, "nodeType", void 0), oj(this, "nodeName", void 0), oj(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const FF = [];
          let jF = this.firstChild;
          for (; jF;) FF.push(jF), jF = jF.nextSibling;
          return FF
        }
        contains(jF) {
          if (!(jF instanceof FF)) return !1;
          if (jF.ownerDocument !== this.ownerDocument) return !1;
          if (jF === this) return !0;
          for (; jF.parentNode;) {
            if (jF.parentNode === this) return !0;
            jF = jF.parentNode
          }
          return !1
        }
        appendChild(FF) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(FF, jF) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(FF) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function vp(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const HF = {
          capture: !0,
          passive: !0
        };
        return pF.addEventListener(FF, jF, HF), () => Wp(pF, FF, jF, HF)
      }

      function Wp(FF, jF, pF, HF) {
        tp((() => {
          const oF = FF.removeEventListener;
          "function" == typeof oF && (void 0 !== HF ? oF.call(FF, jF, pF, HF) : oF.call(FF, jF, pF))
        }))
      }

      function tp(FF) {
        try {
          FF()
        } catch (FF) {
          if (!(FF instanceof DOMException && "SecurityError" === FF.name)) throw FF
        }
      }

      function Kp(FF) {
        FF.forEach((FF => {
          if ("function" == typeof FF) try {
            FF()
          } catch (FF) {}
        }))
      }
      var zp = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Cp = {
          map: {},
          getId: () => (console.warn(zp), -1),
          woF: () => (console.warn(zp), null),
          removeNodeFromMap() {
            console.warn(zp)
          },
          has: () => (console.warn(zp), !1),
          reset() {
            console.warn(zp)
          }
        };

      function qp(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          HF = null,
          oF = 0;
        return function() {
          for (var vF = arguments.length, WF = new Array(vF), tF = 0; tF < vF; tF++) WF[tF] = arguments[tF];
          const KF = Date.now();
          oF || !1 !== pF.leading || (oF = KF);
          const zF = jF - (KF - oF),
            CF = this;
          0 >= zF || zF > jF ? (HF && (clearTimeout(HF), HF = null), oF = KF, FF.apply(CF, WF)) : HF || !1 === pF.trailing || (HF = setTimeout((() => {
            oF = !1 === pF.leading ? 0 : Date.now(), HF = null, FF.apply(CF, WF)
          }), zF))
        }
      }

      function gp(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const vF = oF.Object.getOwnPropertyDescriptor(FF, jF),
          WF = () => gp(FF, jF, vF || {}, !0);
        if (HF) return oF.Object.defineProperty(FF, jF, pF), WF;
        const tF = function(FF) {
          let jF = "function" == typeof FF.setTimeout ? FF.setTimeout : void 0;
          try {
            var pF, HF;
            const oF = null === (pF = FF.Zone) || void 0 === pF || null === (HF = pF.__symbol__) || void 0 === HF ? void 0 : HF.call(pF, "setTimeout"),
              vF = oF ? FF[oF] : void 0;
            "function" == typeof vF && (jF = vF)
          } catch (FF) {}
          if (!jF) return () => {};
          const oF = jF;
          return jF => {
            try {
              oF.call(FF, jF, 0)
            } catch (FF) {}
          }
        }(oF);
        return oF.Object.defineProperty(FF, jF, {
          set(FF) {
            if (tF((() => {
                try {
                  pF.set.call(this, FF)
                } catch (FF) {}
              })), vF && vF.set) {
              if (vF.get) try {
                vF.get.call(this)
              } catch (FF) {
                return
              }
              vF.set.call(this, FF)
            }
          }
        }), WF
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Cp = new Proxy(Cp, {
        get: (FF, jF, pF) => ("map" === jF && console.warn(zp), Reflect.get(FF, jF, pF))
      }));
      var ip = Date.now;

      function lp(FF) {
        var jF, pF, HF, oF;
        const vF = FF.document;
        return {
          left: vF.scrollingElement ? vF.scrollingElement.scrollLeft : void 0 !== FF.pageXOffset ? FF.pageXOffset : vF.documentElement.scrollLeft || (null == vF ? void 0 : vF.body) && (null === (jF = mF.parentElement(vF.body)) || void 0 === jF ? void 0 : jF.scrollLeft) || (null == vF || null === (pF = vF.body) || void 0 === pF ? void 0 : pF.scrollLeft) || 0,
          top: vF.scrollingElement ? vF.scrollingElement.scrollTop : void 0 !== FF.pageYOffset ? FF.pageYOffset : (null == vF ? void 0 : vF.documentElement.scrollTop) || (null == vF ? void 0 : vF.body) && (null === (HF = mF.parentElement(vF.body)) || void 0 === HF ? void 0 : HF.scrollTop) || (null == vF || null === (oF = vF.body) || void 0 === oF ? void 0 : oF.scrollTop) || 0
        }
      }

      function sp() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Zp() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function yp(FF) {
        return FF ? FF.nodeType === FF.ELEMENT_NODE ? FF : mF.parentElement(FF) : null
      }

      function Jp(FF, jF, pF, HF) {
        if (!FF) return !1;
        const oF = yp(FF);
        if (!oF) return !1;
        try {
          if ("string" == typeof jF) {
            if (oF.classList.contains(jF)) return !0;
            if (HF && null !== oF.closest("." + jF)) return !0
          } else if (cj(oF, jF, HF)) return !0
        } catch (FF) {}
        if (pF) {
          if (oF.matches(pF)) return !0;
          if (HF && null !== oF.closest(pF)) return !0
        }
        return !1
      }

      function Rp(FF, jF, pF) {
        return !("TITLE" !== FF.tagName || !pF.headTitleMutations) || -2 === jF.getId(FF)
      }

      function Dp(FF, jF) {
        if (Wj(FF)) return !1;
        const pF = jF.getId(FF);
        if (!jF.has(pF)) return !0;
        const HF = mF.parentNode(FF);
        return (!HF || HF.nodeType !== FF.DOCUMENT_NODE) && (!HF || Dp(HF, jF))
      }

      function hp(FF) {
        return Boolean(FF.changedTouches)
      }

      function bp(FF, jF) {
        return Boolean("IFRAME" === FF.nodeName && jF.getMeta(FF))
      }

      function Op(FF, jF) {
        return Boolean("LINK" === FF.nodeName && FF.nodeType === FF.ELEMENT_NODE && FF.getAttribute && "stylesheet" === FF.getAttribute("rel") && jF.getMeta(FF))
      }

      function Yp(FF) {
        return !!FF && (FF instanceof op && "shadowRoot" in FF ? Boolean(FF.shadowRoot) : Boolean(mF.shadowRoot(FF)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (ip = () => (new Date).getTime());
      var Xp = class {
        constructor() {
          oj(this, "id", 1), oj(this, "styleIDMap", new WeakMap), oj(this, "idStyleMap", new Map)
        }
        getId(FF) {
          var jF;
          return null !== (jF = this.styleIDMap.get(FF)) && void 0 !== jF ? jF : -1
        }
        has(FF) {
          return this.styleIDMap.has(FF)
        }
        add(FF, jF) {
          if (this.has(FF)) return this.getId(FF);
          let pF;
          return pF = void 0 === jF ? this.id++ : jF, this.styleIDMap.set(FF, pF), this.idStyleMap.set(pF, FF), pF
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

      function Qp(FF) {
        var jF;
        let pF = null;
        return "getRootNode" in FF && (null === (jF = mF.getRootNode(FF)) || void 0 === jF ? void 0 : jF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && mF.host(mF.getRootNode(FF)) && (pF = mF.host(mF.getRootNode(FF))), pF
      }

      function mp(FF) {
        const jF = FF.ownerDocument;
        if (!jF) return !1;
        if (mF.contains(jF, FF)) return !0;
        const pF = mF.isConnected(FF);
        return "boolean" == typeof pF ? pF : function(FF) {
          const jF = FF.ownerDocument;
          if (!jF) return !1;
          const pF = function(FF) {
            let jF, pF = FF;
            for (; jF = Qp(pF);) pF = jF;
            return pF
          }(FF);
          return mF.contains(jF, pF)
        }(FF)
      }

      function Ip(FF) {
        return "__ln" in FF
      }
      var Mp, Tp = class {
          constructor() {
            oj(this, "length", 0), oj(this, "head", null), oj(this, "tail", null)
          }
          get(FF) {
            if (FF >= this.length) throw new Error("Position outside of list range");
            let jF = this.head;
            for (let pF = 0; FF > pF; pF++) jF = (null == jF ? void 0 : jF.next) || null;
            return jF
          }
          addNode(FF) {
            const jF = {
              value: FF,
              previous: null,
              next: null
            };
            if (FF.__ln = jF, FF.previousSibling && Ip(FF.previousSibling)) {
              const pF = FF.previousSibling.__ln.next;
              jF.next = pF, jF.previous = FF.previousSibling.__ln, FF.previousSibling.__ln.next = jF, pF && (pF.previous = jF)
            } else if (FF.nextSibling && Ip(FF.nextSibling) && FF.nextSibling.__ln.previous) {
              const pF = FF.nextSibling.__ln.previous;
              jF.previous = pF, jF.next = FF.nextSibling.__ln, FF.nextSibling.__ln.previous = jF, pF && (pF.next = jF)
            } else this.head && (this.head.previous = jF), jF.next = this.head, this.head = jF;
            null === jF.next && (this.tail = jF), this.length++
          }
          removeNode(FF) {
            const jF = FF.__ln;
            this.head && (jF.previous ? (jF.previous.next = jF.next, jF.next ? jF.next.previous = jF.previous : this.tail = jF.previous) : (this.head = jF.next, this.head ? this.head.previous = null : this.tail = null), FF.__ln && delete FF.__ln, this.length--)
          }
        },
        Lp = (FF, jF) => `${FF}@${jF}`,
        xp = class {
          constructor() {
            oj(this, "frozen", !1), oj(this, "locked", !1), oj(this, "texts", []), oj(this, "attributes", []), oj(this, "attributeMap", new WeakMap), oj(this, "generatedAttributes", new WeakMap), oj(this, "removes", []), oj(this, "mapRemoves", new Set), oj(this, "movedMap", {}), oj(this, "addedSet", new Set), oj(this, "movedSet", new Set), oj(this, "droppedSet", new Set), oj(this, "removesSubTreeCache", new Set), oj(this, "mutationCb", void 0), oj(this, "blockClass", void 0), oj(this, "blockSelector", void 0), oj(this, "maskTextClass", void 0), oj(this, "maskTextSelector", void 0), oj(this, "inlineStylesheet", void 0), oj(this, "maskInputOptions", void 0), oj(this, "maskTextFn", void 0), oj(this, "maskInputFn", void 0), oj(this, "maskAllElementAttributes", void 0), oj(this, "maskAttributeFn", void 0), oj(this, "keepIframeSrcFn", void 0), oj(this, "recordCanvas", void 0), oj(this, "canvasMaskingConfigured", void 0), oj(this, "inlineImages", void 0), oj(this, "slimDOMOptions", void 0), oj(this, "dataURLOptions", void 0), oj(this, "doc", void 0), oj(this, "mirror", void 0), oj(this, "iframeManager", void 0), oj(this, "stylesheetManager", void 0), oj(this, "shadowDomManager", void 0), oj(this, "canvasManager", void 0), oj(this, "processedNodeManager", void 0), oj(this, "unattachedDoc", void 0), oj(this, "canvasManagerReleased", !1), oj(this, "processMutations", (FF => {
              FF.forEach(this.processMutation), this.emit()
            })), oj(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const FF = IF(),
                jF = xF();
              try {
                this.processBufferedMutations()
              } finally {
                pF = IF() - FF, HF = jF, aF > 0 || fF(pF, null != HF ? HF : MF) || pF > GF.slowestBatchMs && (GF.slowestBatchMs = pF)
              }
              var pF, HF
            })), oj(this, "processBufferedMutations", (() => {
              const FF = [],
                jF = new Set,
                pF = new Tp,
                HF = FF => {
                  let jF = FF,
                    pF = -2;
                  for (; - 2 === pF;) jF = jF && jF.nextSibling, pF = jF && this.mirror.getId(jF);
                  return pF
                };
              let oF;
              const vF = vF => {
                var WF;
                const tF = mF.parentNode(vF);
                if (!tF || !mp(vF) || "TEXTAREA" === tF.tagName) return;
                if (this.isBlockedAtEmission(tF)) return;
                const KF = Wj(tF) ? this.mirror.getId(Qp(vF)) : this.mirror.getId(tF),
                  zF = HF(vF);
                if (-1 === KF || -1 === zF) return pF.addNode(vF);
                null !== (WF = oF) && void 0 !== WF || (oF = {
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
                    bp(FF, this.mirror) && this.iframeManager.addIframe(FF), Op(FF, this.mirror) && this.stylesheetManager.trackLinkElement(FF), Yp(FF) && !Jp(FF, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(mF.shadowRoot(FF), this.doc)
                  },
                  onIframeLoad: (FF, jF) => {
                    this.iframeManager.attachIframe(FF, jF), this.shadowDomManager.observeAttachShadow(FF)
                  },
                  onIframeListenerRegistered: (FF, jF) => {
                    this.iframeManager.registerLoadListenerDisposer(FF, jF)
                  },
                  onStylesheetLoad: (FF, jF) => {
                    this.stylesheetManager.attachLinkElement(FF, jF)
                  }
                });
                const CF = pp(vF, oF);
                CF && (FF.push({
                  parentId: KF,
                  nextId: zF,
                  node: CF
                }), jF.add(CF.id))
              };
              for (const KF of this.mapRemoves) this.mapRemoves.delete(KF), this.mirror.removeNodeFromMap(KF);
              for (const KF of this.movedSet) ap(this.removesSubTreeCache, KF) && !this.movedSet.has(mF.parentNode(KF)) || vF(KF);
              for (const KF of this.addedSet) Vp(this.droppedSet, KF) || ap(this.removesSubTreeCache, KF) ? Vp(this.movedSet, KF) ? vF(KF) : this.droppedSet.add(KF) : vF(KF);
              let WF = null;
              for (; pF.length;) {
                let FF = null;
                if (WF) {
                  const jF = this.mirror.getId(mF.parentNode(WF.value)),
                    pF = HF(WF.value); - 1 !== jF && -1 !== pF && (FF = WF)
                }
                if (!FF) {
                  let jF = pF.tail;
                  for (; jF;) {
                    const pF = jF;
                    if (jF = jF.previous, pF) {
                      const jF = this.mirror.getId(mF.parentNode(pF.value));
                      if (-1 === HF(pF.value)) continue;
                      if (-1 !== jF) {
                        FF = pF;
                        break
                      } {
                        const jF = mF.parentNode(pF.value);
                        if (jF && jF.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const HF = mF.host(jF);
                          if (-1 !== this.mirror.getId(HF)) {
                            FF = pF;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!FF) {
                  for (; pF.head;) pF.removeNode(pF.head.value);
                  break
                }
                WF = FF.previous, pF.removeNode(FF.value), vF(FF.value)
              }
              const tF = {
                texts: this.texts.filter((FF => !this.isBlockedAtEmission(FF.node))).map((FF => {
                  const jF = FF.node,
                    pF = mF.parentNode(jF);
                  return pF && "TEXTAREA" === pF.tagName && this.genTextAreaValueMutation(pF), {
                    id: this.mirror.getId(jF),
                    value: FF.value
                  }
                })).filter((FF => !jF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
                attributes: this.attributes.filter((FF => !this.isBlockedAtEmission(FF.node))).map((FF => {
                  const {
                    attributes: jF
                  } = FF;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof jF.style) {
                    const pF = JSON.stringify(FF.styleDiff),
                      HF = JSON.stringify(FF._unchangedStyles);
                    jF.style.length > pF.length && (pF + HF).split("var(").length === jF.style.split("var(").length && (jF.style = FF.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [HF, oF] of Object.entries(jF))
                      if ("string" == typeof oF || null === oF) {
                        var pF;
                        jF[HF] = bj({
                          element: FF.node,
                          name: HF,
                          value: oF,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (pF = this.generatedAttributes.get(FF.node)) || void 0 === pF ? void 0 : pF.has(HF)
                        })
                      } return {
                    id: this.mirror.getId(FF.node),
                    attributes: jF
                  }
                })).filter((FF => !jF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
                removes: this.removes,
                adds: FF
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (tF.texts.length || tF.attributes.length || tF.removes.length || tF.adds.length) && this.mutationCb(tF)
            })), oj(this, "bufferBelongsToIframe", (FF => this.doc === FF.contentDocument)), oj(this, "genTextAreaValueMutation", (FF => {
              let jF = this.attributeMap.get(FF);
              jF || (jF = {
                node: FF,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(jF), this.attributeMap.set(FF, jF));
              const pF = Array.from(mF.childNodes(FF), (FF => mF.textContent(FF) || "")).join("");
              jF.attributes.value = Rj({
                element: FF,
                maskInputOptions: this.maskInputOptions,
                tagName: FF.tagName,
                type: Yj(FF),
                value: pF,
                maskInputFn: this.maskInputFn
              })
            })), oj(this, "processMutation", (FF => {
              if (!Rp(FF.target, this.mirror, this.slimDOMOptions)) switch (FF.type) {
                case "characterData": {
                  const jF = mF.textContent(FF.target);
                  Jp(FF.target, this.blockClass, this.blockSelector, !1) || jF === FF.oldValue || this.texts.push({
                    value: uj(FF.target, this.maskTextClass, this.maskTextSelector, !0) && jF ? this.maskTextFn ? this.maskTextFn(jF, yp(FF.target)) : jF.replace(/[\S]/g, "*") : jF,
                    node: FF.target
                  });
                  break
                }
                case "attributes": {
                  var jF;
                  const HF = FF.target,
                    oF = Dj(HF.tagName),
                    vF = FF.attributeName,
                    WF = null !== (jF = FF.attributeNamespace) && void 0 !== jF ? jF : null;
                  let tF = function(FF, jF, pF) {
                      if (!pF) return jF;
                      const HF = FF.getAttributeNodeNS(pF, jF);
                      if (HF) return HF.name;
                      if ("http://www.w3.org/1999/xlink" === pF) return `xlink:${jF}`;
                      if ("http://www.w3.org/XML/1998/namespace" === pF) return `xml:${jF}`;
                      if ("http://www.w3.org/2000/xmlns/" === pF) return "xmlns" === jF ? jF : `xmlns:${jF}`;
                      const oF = FF.lookupPrefix(pF);
                      return oF ? `${oF}:${jF}` : jF
                    }(HF, vF, WF),
                    KF = WF ? HF.getAttributeNS(WF, vF) : FF.target.getAttribute(vF);
                  if ("value" === tF) {
                    const FF = HF,
                      jF = Yj(FF);
                    KF = Rj({
                      element: FF,
                      maskInputOptions: this.maskInputOptions,
                      tagName: HF.tagName,
                      type: jF,
                      value: KF,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Jp(FF.target, this.blockClass, this.blockSelector, !1) || KF === FF.oldValue) return;
                  let zF = this.attributeMap.get(FF.target);
                  const CF = "iframe" === oF && "src" === tF;
                  if (CF && !this.keepIframeSrcFn(KF) && HF.contentDocument) return;
                  if ("type" === tF && "input" === oF && "password" === (FF.oldValue || "").toLowerCase() && HF.setAttribute("data-rr-is-password", "true"), !Sj(oF, tF)) {
                    var pF;
                    zF || (zF = {
                      node: FF.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(zF), this.attributeMap.set(FF.target, zF));
                    const jF = Gj(this.doc, oF, Dj(tF), KF, HF, this.dataURLOptions);
                    if (CF && !this.keepIframeSrcFn(KF) && (tF = "rr_src"), zF.attributes[tF] = jF, null === (pF = this.generatedAttributes.get(FF.target)) || void 0 === pF || pF.delete(tF), "style" === tF) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (FF) {
                        this.unattachedDoc = this.doc
                      }
                      const jF = this.unattachedDoc.createElement("span"),
                        pF = HF.style;
                      FF.oldValue && (jF.style.cssText = FF.oldValue);
                      for (const FF of Array.from(pF)) {
                        const HF = pF.getPropertyValue(FF),
                          oF = pF.getPropertyPriority(FF);
                        HF !== jF.style.getPropertyValue(FF) || oF !== jF.style.getPropertyPriority(FF) ? zF.styleDiff[FF] = "" === oF ? HF : [HF, oF] : zF._unchangedStyles[FF] = [HF, oF]
                      }
                      for (const FF of Array.from(jF.style)) "" === pF.getPropertyValue(FF) && (zF.styleDiff[FF] = !1)
                    } else if ("open" === tF && "dialog" === oF) {
                      zF.attributes.rr_open_mode = HF.matches("dialog:modal") ? "modal" : "non-modal";
                      let jF = this.generatedAttributes.get(FF.target);
                      jF || (jF = new Set, this.generatedAttributes.set(FF.target, jF)), jF.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Jp(FF.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === FF.target.tagName) return void this.genTextAreaValueMutation(FF.target);
                  FF.addedNodes.forEach((jF => this.genAdds(jF, FF.target))), FF.removedNodes.forEach((jF => {
                    const pF = this.mirror.getId(jF),
                      HF = Wj(FF.target) ? this.mirror.getId(mF.host(FF.target)) : this.mirror.getId(FF.target);
                    Jp(FF.target, this.blockClass, this.blockSelector, !1) || Rp(jF, this.mirror, this.slimDOMOptions) || ! function(FF, jF) {
                      return -1 !== jF.getId(FF)
                    }(jF, this.mirror) || (this.addedSet.has(jF) ? (fp(this.addedSet, jF), this.droppedSet.add(jF)) : this.addedSet.has(FF.target) && -1 === pF || Dp(FF.target, this.mirror) || (this.movedSet.has(jF) && this.movedMap[Lp(pF, HF)] ? fp(this.movedSet, jF) : (this.removes.push({
                      parentId: HF,
                      id: pF,
                      isShadow: !(!Wj(FF.target) || !tj(FF.target)) || void 0
                    }), function(FF, jF) {
                      const pF = [FF];
                      for (; pF.length;) {
                        const FF = pF.pop();
                        jF.has(FF) || (jF.add(FF), mF.childNodes(FF).forEach((FF => pF.push(FF))))
                      }
                    }(jF, this.removesSubTreeCache))), this.mapRemoves.add(jF))
                  }))
              }
            })), oj(this, "genAdds", ((FF, jF) => {
              if (!this.processedNodeManager.inOtherBuffer(FF, this)) {
                if (this.addedSet.has(FF)) return this.addedSet.delete(FF), void this.addedSet.add(FF);
                if (!this.movedSet.has(FF)) {
                  if (this.mirror.hasNode(FF)) {
                    if (Rp(FF, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(FF);
                    let pF = null;
                    jF && this.mirror.hasNode(jF) && (pF = this.mirror.getId(jF)), pF && -1 !== pF && (this.movedMap[Lp(this.mirror.getId(FF), pF)] = !0)
                  } else this.addedSet.add(FF), this.droppedSet.delete(FF);
                  if (!Jp(FF, this.blockClass, this.blockSelector, !1)) {
                    if (FF.nodeType === FF.TEXT_NODE) return;
                    const jF = mF.childNodes(FF);
                    for (let FF = 0, pF = jF.length; pF > FF; FF++) {
                      const pF = jF[FF];
                      pF && this.genAdds(pF)
                    }
                    if (Yp(FF)) {
                      const jF = mF.childNodes(mF.shadowRoot(FF));
                      for (let pF = 0, HF = jF.length; HF > pF; pF++) {
                        const HF = jF[pF];
                        HF && (this.processedNodeManager.add(HF, this), this.genAdds(HF, FF))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(FF) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((jF => {
              this[jF] = FF[jF]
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
            const jF = this.blockClass,
              pF = jF && "string" != typeof jF && (jF.global || jF.sticky) ? new RegExp(jF) : null;
            for (; FF;) {
              if (pF && (pF.lastIndex = 0), Jp(FF, pF || jF, this.blockSelector, !0)) return !0;
              const HF = "getRootNode" in FF ? mF.getRootNode(FF) : null;
              FF = (null == HF ? void 0 : HF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? mF.host(HF) : null
            }
            return !1
          }
        };

      function fp(FF, jF) {
        const pF = [jF];
        for (; pF.length;) {
          const jF = pF.pop();
          if (FF.delete(jF), jF.nodeType === jF.TEXT_NODE) continue;
          const HF = mF.childNodes(jF);
          for (let FF = 0, oF = HF.length; oF > FF; FF++) {
            const jF = HF[FF];
            jF && pF.push(jF)
          }
        }
      }

      function ap(FF, jF, pF) {
        return 0 !== FF.size && function(FF, jF) {
          const pF = mF.parentNode(jF);
          return !!pF && FF.has(pF)
        }(FF, jF)
      }

      function Vp(FF, jF) {
        if (0 === FF.size) return !1;
        let pF = mF.parentNode(jF);
        for (; pF;) {
          if (FF.has(pF)) return !0;
          pF = mF.parentNode(pF)
        }
        return !1
      }
      var Ep = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Mp ? function() {
            try {
              return FF(...arguments)
            } catch (FF) {
              if (Mp && !0 === Mp(FF, jF)) return;
              throw FF
            }
          } : FF
        },
        dp = [];

      function np(FF) {
        try {
          if ("composedPath" in FF) {
            const jF = FF.composedPath();
            if (jF.length) return jF[0]
          } else if ("path" in FF && FF.path.length) return FF.path[0]
        } catch (FF) {}
        return FF && FF.target
      }

      function Bp(FF, jF) {
        const pF = new xp;
        let HF;
        pF.init(FF);
        try {
          HF = new(XF())(Ep(pF.processMutations.bind(pF)));
          const oF = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return FF.attributeFilter && FF.attributeFilter.length > 0 && (oF.attributeFilter = FF.attributeFilter), HF.observe(jF, oF), dp.push(pF), {
            observer: HF,
            buffer: pF
          }
        } catch (FF) {
          try {
            null == HF || HF.disconnect(), pF.destroy(), pF.reset()
          } catch (FF) {}
          throw FF
        }
      }

      function Ap(FF) {
        let {
          scrollCb: jF,
          doc: pF,
          mirror: HF,
          blockClass: oF,
          blockSelector: vF,
          sampling: WF
        } = FF;
        const tF = new Map,
          KF = FF => {
            const WF = np(FF);
            if (!WF || Jp(WF, oF, vF, !0)) return;
            const KF = HF.getId(WF);
            let zF, CF;
            if (WF === pF && pF.defaultView) {
              const FF = lp(pF.defaultView);
              zF = FF.left, CF = FF.top
            } else zF = WF.scrollLeft, CF = WF.scrollTop;
            const qF = `${zF},${CF}`;
            tF.get(KF) !== qF && (tF.set(KF, qF), jF({
              id: KF,
              x: zF,
              y: CF
            }))
          },
          zF = [vp("scroll", Ep(qp(Ep((FF => KF(FF))), WF.scroll || 100)), pF)];
        return "onscrollend" in pF && zF.push(vp("scrollend", Ep(KF), pF)), () => zF.forEach((FF => FF()))
      }

      function Up(FF, jF) {
        for (let pF = dp.length - 1; pF >= 0; pF--) {
          const HF = dp[pF];
          if (!HF) continue;
          let oF = HF.bufferBelongsToIframe(FF);
          !oF && jF && jF.has(HF.bufferDoc()) && (oF = !0), oF && (HF.reset(), dp.splice(pF, 1))
        }
      }
      var ep = ["INPUT", "TEXTAREA", "SELECT"],
        Gp = new WeakMap;

      function Sp(FF) {
        return function FF(jF, pF) {
          if (Pp("CSSGroupingRule") && jF.parentRule instanceof CSSGroupingRule || Pp("CSSMediaRule") && jF.parentRule instanceof CSSMediaRule || Pp("CSSSupportsRule") && jF.parentRule instanceof CSSSupportsRule || Pp("CSSConditionRule") && jF.parentRule instanceof CSSConditionRule) {
            const HF = Array.from(jF.parentRule.cssRules).indexOf(jF);
            return pF.unshift(HF), FF(jF.parentRule, pF)
          }
          if (jF.parentStyleSheet) {
            const FF = Array.from(jF.parentStyleSheet.cssRules).indexOf(jF);
            pF.unshift(FF)
          }
          return pF
        }(FF, [])
      }

      function wp(FF, jF, pF) {
        let HF, oF;
        return FF ? (FF.ownerNode ? HF = jF.getId(FF.ownerNode) : oF = pF.getId(FF), {
          styleId: oF,
          id: HF
        }) : {}
      }

      function cp(FF, jF) {
        let {
          mirror: pF,
          stylesheetManager: HF
        } = FF;
        var oF, vF;
        let WF = null;
        WF = pF.getId("#document" === jF.nodeName ? jF : mF.host(jF));
        const tF = "#document" === jF.nodeName ? null === (oF = jF.defaultView) || void 0 === oF ? void 0 : oF.Document : null === (vF = jF.ownerDocument) || void 0 === vF || null === (vF = vF.defaultView) || void 0 === vF ? void 0 : vF.ShadowRoot,
          KF = (null == tF ? void 0 : tF.prototype) ? Object.getOwnPropertyDescriptor(null == tF ? void 0 : tF.prototype, "adoptedStyleSheets") : void 0;
        return null !== WF && -1 !== WF && tF && KF ? (Object.defineProperty(jF, "adoptedStyleSheets", {
          configurable: KF.configurable,
          enumerable: KF.enumerable,
          get() {
            var FF;
            return null === (FF = KF.get) || void 0 === FF ? void 0 : FF.call(this)
          },
          set(FF) {
            let jF;
            try {
              var pF;
              jF = null === (pF = KF.set) || void 0 === pF ? void 0 : pF.call(this, FF)
            } catch (FF) {
              if (FF && "object" == typeof FF && "NotAllowedError" === FF.name) return;
              throw FF
            }
            if (null !== WF && -1 !== WF) try {
              HF.adoptStyleSheets(FF, WF)
            } catch (FF) {}
            return jF
          }
        }), Ep((() => {
          Object.defineProperty(jF, "adoptedStyleSheets", {
            configurable: KF.configurable,
            enumerable: KF.enumerable,
            get: KF.get,
            set: KF.set
          })
        }))) : () => {}
      }
      var rp = new Set;

      function kp(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pF = FF.doc.defaultView;
        if (!pF) return () => {};
        let oF, vF;
        ! function(FF, jF) {
          const {
            mutationCb: pF,
            mousemoveCb: HF,
            mouseInteractionCb: oF,
            scrollCb: vF,
            viewportResizeCb: WF,
            inputCb: tF,
            mediaInteractionCb: KF,
            styleSheetRuleCb: zF,
            styleDeclarationCb: CF,
            canvasMutationCb: qF,
            fontCb: gF,
            selectionCb: iF,
            customElementCb: lF
          } = FF;
          FF.mutationCb = function() {
            jF.mutation && jF.mutation(...arguments), pF(...arguments)
          }, FF.mousemoveCb = function() {
            jF.mousemove && jF.mousemove(...arguments), HF(...arguments)
          }, FF.mouseInteractionCb = function() {
            jF.mouseInteraction && jF.mouseInteraction(...arguments), oF(...arguments)
          }, FF.scrollCb = function() {
            jF.scroll && jF.scroll(...arguments), vF(...arguments)
          }, FF.viewportResizeCb = function() {
            jF.viewportResize && jF.viewportResize(...arguments), WF(...arguments)
          }, FF.inputCb = function() {
            jF.input && jF.input(...arguments), tF(...arguments)
          }, FF.mediaInteractionCb = function() {
            jF.mediaInteaction && jF.mediaInteaction(...arguments), KF(...arguments)
          }, FF.styleSheetRuleCb = function() {
            jF.styleSheetRule && jF.styleSheetRule(...arguments), zF(...arguments)
          }, FF.styleDeclarationCb = function() {
            jF.styleDeclaration && jF.styleDeclaration(...arguments), CF(...arguments)
          }, FF.canvasMutationCb = function() {
            jF.canvasMutation && jF.canvasMutation(...arguments), qF(...arguments)
          }, FF.fontCb = function() {
            jF.font && jF.font(...arguments), gF(...arguments)
          }, FF.selectionCb = function() {
            jF.selection && jF.selection(...arguments), iF(...arguments)
          }, FF.customElementCb = function() {
            jF.customElement && jF.customElement(...arguments), lF(...arguments)
          }
        }(FF, jF);
        const WF = [],
          tF = Ep((() => {
            try {
              if (vF) try {
                vF.destroy(), vF.reset()
              } finally {
                const FF = dp.indexOf(vF); - 1 !== FF && dp.splice(FF, 1)
              }
              FF.shadowDomManager.resetForDoc(FF.doc), null == oF || oF.disconnect()
            } finally {
              Kp(WF)
            }
          })),
          qF = (FF, jF) => {
            const pF = Ep((() => {
              try {
                return jF()
              } catch (jF) {
                throw rp.add(FF), jF
              }
            }))();
            "function" == typeof pF && WF.push(pF)
          };
        try {
          if (FF.recordDOM && qF("mutation", (() => {
              const jF = Bp(FF, FF.doc);
              oF = jF.observer, vF = jF.buffer
            })), qF("move", (() => function(FF) {
              let {
                mousemoveCb: jF,
                sampling: pF,
                doc: HF,
                mirror: oF
              } = FF;
              if (!1 === pF.mousemove) return () => {};
              const vF = "number" == typeof pF.mousemove ? pF.mousemove : 50,
                WF = "number" == typeof pF.mousemoveCallback ? pF.mousemoveCallback : 500;
              let tF, zF = [];
              const CF = qp(Ep((FF => {
                  const pF = Date.now() - tF;
                  jF(zF.map((FF => (FF.timeOffset -= pF, FF))), FF), zF = [], tF = null
                })), WF),
                qF = Ep(qp(Ep((FF => {
                  const jF = np(FF),
                    {
                      clientX: pF,
                      clientY: HF
                    } = hp(FF) ? FF.changedTouches[0] : FF;
                  tF || (tF = ip()), zF.push({
                    x: pF,
                    y: HF,
                    id: oF.getId(jF),
                    timeOffset: ip() - tF
                  }), CF("undefined" != typeof DragEvent && FF instanceof DragEvent ? KF.Drag : FF instanceof MouseEvent ? KF.MouseMove : KF.TouchMove)
                })), vF, {
                  trailing: !1
                })),
                gF = [vp("mousemove", qF, HF), vp("touchmove", qF, HF), vp("drag", qF, HF)];
              return Ep((() => {
                gF.forEach((FF => FF()))
              }))
            }(FF))), qF("mouseInteraction", (() => function(FF) {
              let {
                mouseInteractionCb: jF,
                doc: pF,
                mirror: oF,
                blockClass: vF,
                blockSelector: WF,
                sampling: tF
              } = FF;
              if (!1 === tF.mouseInteraction) return () => {};
              const KF = !0 === tF.mouseInteraction || void 0 === tF.mouseInteraction ? {} : tF.mouseInteraction,
                qF = [];
              let gF = null;
              return Object.keys(zF).filter((FF => Number.isNaN(Number(FF)) && !FF.endsWith("_Departed") && !1 !== KF[FF])).forEach((FF => {
                let tF = Dj(FF);
                const KF = (FF => pF => {
                  const tF = np(pF);
                  if (Jp(tF, vF, WF, !0)) return;
                  let KF = null,
                    qF = FF;
                  if ("pointerType" in pF) {
                    switch (pF.pointerType) {
                      case "mouse":
                        KF = CF.Mouse;
                        break;
                      case "touch":
                        KF = CF.Touch;
                        break;
                      case "pen":
                        KF = CF.Pen
                    }
                    KF === CF.Touch && (zF[FF] === zF.MouseDown ? qF = "TouchStart" : zF[FF] === zF.MouseUp && (qF = "TouchEnd"))
                  } else hp(pF) && (KF = CF.Touch);
                  null !== KF ? (gF = KF, (qF.startsWith("Touch") && KF === CF.Touch || qF.startsWith("Mouse") && KF === CF.Mouse) && (KF = null)) : zF[FF] === zF.Click && (KF = gF, gF = null);
                  const iF = hp(pF) ? pF.changedTouches[0] : pF;
                  if (!iF) return;
                  const lF = oF.getId(tF),
                    {
                      clientX: sF,
                      clientY: ZF
                    } = iF;
                  Ep(jF)(HF({
                    type: zF[qF],
                    id: lF,
                    x: sF,
                    y: ZF
                  }, null !== KF && {
                    pointerType: KF
                  }))
                })(FF);
                if (window.PointerEvent) switch (zF[FF]) {
                  case zF.MouseDown:
                  case zF.MouseUp:
                    tF = tF.replace("mouse", "pointer");
                    break;
                  case zF.TouchStart:
                  case zF.TouchEnd:
                    return
                }
                qF.push(vp(tF, KF, pF))
              })), Ep((() => {
                qF.forEach((FF => FF()))
              }))
            }(FF))), qF("scroll", (() => Ap(FF))), qF("viewportResize", (() => function(FF, jF) {
              let {
                viewportResizeCb: pF
              } = FF, {
                win: HF
              } = jF, oF = -1, vF = -1;
              return vp("resize", Ep(qp(Ep((() => {
                const FF = sp(),
                  jF = Zp();
                oF === FF && vF === jF || (pF({
                  width: Number(jF),
                  height: Number(FF)
                }), oF = FF, vF = jF)
              })), 200)), HF)
            }(FF, {
              win: pF
            }))), qF("input", (() => function(FF) {
              let {
                inputCb: jF,
                doc: pF,
                mirror: oF,
                blockClass: vF,
                blockSelector: WF,
                ignoreClass: tF,
                ignoreSelector: KF,
                maskInputOptions: zF,
                maskInputFn: CF,
                sampling: qF,
                userTriggeredOnInput: gF
              } = FF;

              function iF(FF) {
                let jF = np(FF);
                const HF = FF.isTrusted,
                  oF = pF.defaultView;
                if (jF && oF && !(jF instanceof oF.HTMLElement)) return;
                const qF = jF && jF.tagName;
                if (jF && "OPTION" === qF && (jF = mF.parentElement(jF)), !jF || !qF || 0 > ep.indexOf(qF) || Jp(jF, vF, WF, !0)) return;
                if (jF.classList.contains(tF) || KF && jF.matches(KF)) return;
                let iF = jF.value,
                  sF = !1;
                const ZF = Yj(jF) || "";
                "radio" === ZF || "checkbox" === ZF ? sF = jF.checked : (zF[qF.toLowerCase()] || zF[ZF]) && (iF = Rj({
                  element: jF,
                  maskInputOptions: zF,
                  tagName: qF,
                  type: ZF,
                  value: iF,
                  maskInputFn: CF
                })), lF(jF, gF ? {
                  text: iF,
                  isChecked: sF,
                  userTriggered: HF
                } : {
                  text: iF,
                  isChecked: sF
                });
                const yF = jF.name;
                "radio" === ZF && yF && sF && pF.querySelectorAll(`input[type="radio"][name="${yF}"]`).forEach((FF => {
                  if (FF !== jF) {
                    const jF = FF.value;
                    lF(FF, gF ? {
                      text: jF,
                      isChecked: !sF,
                      userTriggered: !1
                    } : {
                      text: jF,
                      isChecked: !sF
                    })
                  }
                }))
              }

              function lF(FF, pF) {
                const vF = Gp.get(FF);
                if (!vF || vF.text !== pF.text || vF.isChecked !== pF.isChecked) {
                  Gp.set(FF, pF);
                  const vF = oF.getId(FF);
                  Ep(jF)(HF(HF({}, pF), {}, {
                    id: vF
                  }))
                }
              }
              const sF = ("last" === qF.input ? ["change"] : ["input", "change"]).map((FF => vp(FF, Ep(iF), pF))),
                ZF = pF.defaultView;
              if (!ZF) return () => {
                sF.forEach((FF => FF()))
              };
              const yF = ZF.Object.getOwnPropertyDescriptor(ZF.HTMLInputElement.prototype, "value");
              return yF && yF.set && sF.push(...[
                [ZF.HTMLInputElement.prototype, "value"],
                [ZF.HTMLInputElement.prototype, "checked"],
                [ZF.HTMLSelectElement.prototype, "value"],
                [ZF.HTMLTextAreaElement.prototype, "value"],
                [ZF.HTMLSelectElement.prototype, "selectedIndex"],
                [ZF.HTMLOptionElement.prototype, "selected"]
              ].map((FF => gp(FF[0], FF[1], {
                set() {
                  Ep(iF)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, ZF)))), Ep((() => {
                Kp(sF)
              }))
            }(FF))), qF("mediaInteraction", (() => function(FF) {
              let {
                mediaInteractionCb: jF,
                blockClass: pF,
                blockSelector: HF,
                mirror: oF,
                sampling: vF,
                doc: WF
              } = FF;
              const tF = Ep((FF => qp(Ep((vF => {
                  const WF = np(vF);
                  if (!WF || Jp(WF, pF, HF, !0)) return;
                  const {
                    currentTime: tF,
                    volume: KF,
                    muted: zF,
                    playbackRate: CF,
                    loop: qF
                  } = WF;
                  jF({
                    type: FF,
                    id: oF.getId(WF),
                    currentTime: tF,
                    volume: KF,
                    muted: zF,
                    playbackRate: CF,
                    loop: qF
                  })
                })), vF.media || 500))),
                KF = [vp("play", tF(gF.Play), WF), vp("pause", tF(gF.Pause), WF), vp("seeked", tF(gF.Seeked), WF), vp("volumechange", tF(gF.VolumeChange), WF), vp("ratechange", tF(gF.RateChange), WF)];
              return Ep((() => {
                KF.forEach((FF => FF()))
              }))
            }(FF))), FF.recordDOM) {
            const jF = function(FF) {
              const jF = new Map,
                pF = new Set;
              let HF = !0;
              const oF = FF => {
                  if (HF) try {
                    FF()
                  } catch (FF) {}
                },
                vF = FF => {
                  var pF;
                  const HF = jF.get(FF);
                  if (HF) {
                    for (; null === (pF = HF[0]) || void 0 === pF ? void 0 : pF.ready;) {
                      const FF = HF.shift();
                      (null == FF ? void 0 : FF.emit) && oF(FF.emit)
                    }
                    0 === HF.length && jF.delete(FF)
                  }
                };
              return {
                queueMutation(FF, pF) {
                  if (!FF) return void oF(pF);
                  const HF = jF.get(FF);
                  HF ? (HF.push({
                    emit: pF,
                    ready: !0
                  }), vF(FF)) : oF(pF)
                },
                queuePendingMutation(WF, tF, KF) {
                  if (!HF) return () => {};
                  let zF = jF.get(WF);
                  zF || (zF = [], jF.set(WF, zF));
                  const CF = {
                    emit: tF,
                    ready: !1
                  };
                  zF.push(CF);
                  let qF, gF = !1,
                    iF = !1;
                  const lF = () => {
                    gF || iF || (gF = !0, void 0 !== qF && pF.delete(qF), CF.ready = !0, CF.emit = void 0, vF(WF))
                  };
                  try {
                    qF = FF.setTimeout(lF, 5e3), gF || iF ? FF.clearTimeout(qF) : pF.add(qF)
                  } catch (FF) {
                    lF()
                  }
                  return jF => {
                    !iF && HF && (iF = !0, void 0 !== qF && (FF.clearTimeout(qF), pF.delete(qF)), gF ? jF && oF(KF) : (CF.ready = !0, jF || (CF.emit = void 0), vF(WF)))
                  }
                },
                reset() {
                  HF = !1, pF.forEach((jF => FF.clearTimeout(jF))), pF.clear(), jF.clear()
                }
              }
            }(pF);
            WF.push(jF.reset), qF("styleSheet", (() => function(FF, jF) {
              let {
                styleSheetRuleCb: pF,
                mirror: HF,
                stylesheetManager: oF
              } = FF, {
                win: vF,
                mutationQueue: WF
              } = jF;
              if (!vF.CSSStyleSheet || !vF.CSSStyleSheet.prototype) return () => {};
              const tF = vF.CSSStyleSheet.prototype.insertRule;
              vF.CSSStyleSheet.prototype.insertRule = new Proxy(tF, {
                apply: Ep(((FF, jF, vF) => {
                  const [tF] = vF, KF = FF.apply(jF, vF);
                  oF.onCssomSheetMutation(jF);
                  const {
                    id: zF,
                    styleId: CF
                  } = wp(jF, HF, oF.styleMirror);
                  return (zF && -1 !== zF || CF && -1 !== CF) && WF.queueMutation(jF, (() => pF({
                    id: zF,
                    styleId: CF,
                    adds: [{
                      rule: tF,
                      index: KF
                    }]
                  }))), KF
                }), "host")
              }), vF.CSSStyleSheet.prototype.addRule = function(FF, jF) {
                let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return vF.CSSStyleSheet.prototype.insertRule.apply(this, [`${FF} { ${jF} }`, pF])
              };
              const KF = vF.CSSStyleSheet.prototype.deleteRule;
              let zF, CF;
              vF.CSSStyleSheet.prototype.deleteRule = new Proxy(KF, {
                apply: Ep(((FF, jF, vF) => {
                  const [tF] = vF, KF = FF.apply(jF, vF);
                  oF.onCssomSheetMutation(jF);
                  const {
                    id: zF,
                    styleId: CF
                  } = wp(jF, HF, oF.styleMirror);
                  return (zF && -1 !== zF || CF && -1 !== CF) && WF.queueMutation(jF, (() => pF({
                    id: zF,
                    styleId: CF,
                    removes: [{
                      index: tF
                    }]
                  }))), KF
                }), "host")
              }), vF.CSSStyleSheet.prototype.removeRule = function(FF) {
                return vF.CSSStyleSheet.prototype.deleteRule.apply(this, [FF])
              }, vF.CSSStyleSheet.prototype.replace && (zF = vF.CSSStyleSheet.prototype.replace, vF.CSSStyleSheet.prototype.replace = new Proxy(zF, {
                apply: Ep(((FF, jF, vF) => {
                  const [tF] = vF, KF = FF.apply(jF, vF);
                  try {
                    const FF = null == KF ? void 0 : KF.then;
                    if (jF.ownerNode || !KF || "function" != typeof FF) return KF;
                    oF.onCssomSheetMutation(jF);
                    const {
                      id: vF,
                      styleId: zF
                    } = wp(jF, HF, oF.styleMirror);
                    if (!(vF && -1 !== vF || zF && -1 !== zF)) return KF;
                    const CF = WF.queuePendingMutation(jF, (() => pF({
                      id: vF,
                      styleId: zF,
                      replace: tF
                    })), (() => {
                      const FF = qj(jF);
                      null !== FF && pF({
                        id: vF,
                        styleId: zF,
                        replace: FF
                      })
                    }));
                    try {
                      FF.call(KF, (() => CF(!0)), (() => CF(!1)))
                    } catch (pF) {
                      CF(!1)
                    }
                  } catch (pF) {}
                  return KF
                }), "host")
              })), vF.CSSStyleSheet.prototype.replaceSync && (CF = vF.CSSStyleSheet.prototype.replaceSync, vF.CSSStyleSheet.prototype.replaceSync = new Proxy(CF, {
                apply: Ep(((FF, jF, vF) => {
                  const [tF] = vF, KF = FF.apply(jF, vF);
                  oF.onCssomSheetMutation(jF);
                  const {
                    id: zF,
                    styleId: CF
                  } = wp(jF, HF, oF.styleMirror);
                  return (zF && -1 !== zF || CF && -1 !== CF) && WF.queueMutation(jF, (() => pF({
                    id: zF,
                    styleId: CF,
                    replaceSync: tF
                  }))), KF
                }), "host")
              }));
              const qF = {};
              Np("CSSGroupingRule") ? qF.CSSGroupingRule = vF.CSSGroupingRule : (Np("CSSMediaRule") && (qF.CSSMediaRule = vF.CSSMediaRule), Np("CSSConditionRule") && (qF.CSSConditionRule = vF.CSSConditionRule), Np("CSSSupportsRule") && (qF.CSSSupportsRule = vF.CSSSupportsRule));
              const gF = {};
              return Object.entries(qF).forEach((FF => {
                let [jF, vF] = FF;
                gF[jF] = {
                  insertRule: vF.prototype.insertRule,
                  deleteRule: vF.prototype.deleteRule
                }, vF.prototype.insertRule = new Proxy(gF[jF].insertRule, {
                  apply: Ep(((FF, jF, vF) => {
                    const [tF] = vF, KF = FF.apply(jF, vF);
                    oF.onCssomSheetMutation(jF.parentStyleSheet);
                    const {
                      id: zF,
                      styleId: CF
                    } = wp(jF.parentStyleSheet, HF, oF.styleMirror);
                    if (jF.parentStyleSheet && (zF && -1 !== zF || CF && -1 !== CF)) {
                      const FF = [...Sp(jF), KF];
                      WF.queueMutation(jF.parentStyleSheet, (() => pF({
                        id: zF,
                        styleId: CF,
                        adds: [{
                          rule: tF,
                          index: FF
                        }]
                      })))
                    }
                    return KF
                  }), "host")
                }), vF.prototype.deleteRule = new Proxy(gF[jF].deleteRule, {
                  apply: Ep(((FF, jF, vF) => {
                    const [tF] = vF, KF = FF.apply(jF, vF);
                    oF.onCssomSheetMutation(jF.parentStyleSheet);
                    const {
                      id: zF,
                      styleId: CF
                    } = wp(jF.parentStyleSheet, HF, oF.styleMirror);
                    if (jF.parentStyleSheet && (zF && -1 !== zF || CF && -1 !== CF)) {
                      const FF = [...Sp(jF), tF];
                      WF.queueMutation(jF.parentStyleSheet, (() => pF({
                        id: zF,
                        styleId: CF,
                        removes: [{
                          index: FF
                        }]
                      })))
                    }
                    return KF
                  }), "host")
                })
              })), Ep((() => {
                vF.CSSStyleSheet.prototype.insertRule = tF, vF.CSSStyleSheet.prototype.deleteRule = KF, zF && (vF.CSSStyleSheet.prototype.replace = zF), CF && (vF.CSSStyleSheet.prototype.replaceSync = CF), Object.entries(qF).forEach((FF => {
                  let [jF, pF] = FF;
                  pF.prototype.insertRule = gF[jF].insertRule, pF.prototype.deleteRule = gF[jF].deleteRule
                }))
              }))
            }(FF, {
              win: pF,
              mutationQueue: jF
            }))), qF("adoptedStyleSheet", (() => cp(FF, FF.doc))), qF("styleDeclaration", (() => function(FF, jF) {
              let {
                styleDeclarationCb: pF,
                mirror: HF,
                ignoreCSSAttributes: oF,
                stylesheetManager: vF
              } = FF, {
                win: WF,
                mutationQueue: tF
              } = jF;
              const KF = WF.CSSStyleDeclaration.prototype.setProperty;
              WF.CSSStyleDeclaration.prototype.setProperty = new Proxy(KF, {
                apply: Ep(((FF, jF, WF) => {
                  var KF;
                  const [zF, CF, qF] = WF, gF = FF.apply(jF, WF);
                  if (oF.has(zF)) return gF;
                  const iF = null === (KF = jF.parentRule) || void 0 === KF ? void 0 : KF.parentStyleSheet;
                  vF.onCssomSheetMutation(iF);
                  const {
                    id: lF,
                    styleId: sF
                  } = wp(iF, HF, vF.styleMirror);
                  if (lF && -1 !== lF || sF && -1 !== sF) {
                    const FF = Sp(jF.parentRule);
                    tF.queueMutation(iF, (() => pF({
                      id: lF,
                      styleId: sF,
                      set: {
                        property: zF,
                        value: CF,
                        priority: qF
                      },
                      index: FF
                    })))
                  }
                  return gF
                }), "host")
              });
              const zF = WF.CSSStyleDeclaration.prototype.removeProperty;
              return WF.CSSStyleDeclaration.prototype.removeProperty = new Proxy(zF, {
                apply: Ep(((FF, jF, WF) => {
                  var KF;
                  const [zF] = WF, CF = FF.apply(jF, WF);
                  if (oF.has(zF)) return CF;
                  const qF = null === (KF = jF.parentRule) || void 0 === KF ? void 0 : KF.parentStyleSheet;
                  vF.onCssomSheetMutation(qF);
                  const {
                    id: gF,
                    styleId: iF
                  } = wp(qF, HF, vF.styleMirror);
                  if (gF && -1 !== gF || iF && -1 !== iF) {
                    const FF = Sp(jF.parentRule);
                    tF.queueMutation(qF, (() => pF({
                      id: gF,
                      styleId: iF,
                      remove: {
                        property: zF
                      },
                      index: FF
                    })))
                  }
                  return CF
                }), "host")
              }), Ep((() => {
                WF.CSSStyleDeclaration.prototype.setProperty = KF, WF.CSSStyleDeclaration.prototype.removeProperty = zF
              }))
            }(FF, {
              win: pF,
              mutationQueue: jF
            }))), FF.collectFonts && qF("font", (() => function(FF) {
              let {
                fontCb: jF,
                doc: pF
              } = FF;
              const HF = pF.defaultView;
              if (!HF) return () => {};
              const oF = [],
                vF = new WeakMap,
                WF = HF.FontFace;
              HF.FontFace = function(FF, jF, pF) {
                const HF = new WF(FF, jF, pF);
                return vF.set(HF, {
                  family: FF,
                  buffer: "string" != typeof jF,
                  descriptors: pF,
                  fontSource: "string" == typeof jF ? jF : JSON.stringify(Array.from(new Uint8Array(jF)))
                }), HF
              };
              const tF = QF(pF.fonts, "add", (function(FF) {
                return function(pF) {
                  return setTimeout(Ep((() => {
                    const FF = vF.get(pF);
                    FF && (jF(FF), vF.delete(pF))
                  })), 0), FF.apply(this, [pF])
                }
              }));
              return oF.push((() => {
                HF.FontFace = WF
              })), oF.push(tF), Ep((() => {
                oF.forEach((FF => FF()))
              }))
            }(FF)))
          }
          qF("selection", (() => function(FF) {
            const {
              doc: jF,
              mirror: pF,
              blockClass: HF,
              blockSelector: oF,
              selectionCb: vF
            } = FF;
            let WF = !0;
            const tF = Ep((() => {
              const FF = jF.getSelection();
              if (!FF || WF && (null == FF ? void 0 : FF.isCollapsed)) return;
              WF = FF.isCollapsed || !1;
              const tF = [],
                KF = FF.rangeCount || 0;
              for (let jF = 0; KF > jF; jF++) {
                const {
                  startContainer: vF,
                  startOffset: WF,
                  endContainer: KF,
                  endOffset: zF
                } = FF.getRangeAt(jF);
                Jp(vF, HF, oF, !0) || Jp(KF, HF, oF, !0) || tF.push({
                  start: pF.getId(vF),
                  startOffset: WF,
                  end: pF.getId(KF),
                  endOffset: zF
                })
              }
              vF({
                TZ: tF
              })
            }));
            return tF(), vp("selectionchange", tF)
          }(FF))), qF("customElement", (() => function(FF) {
            let {
              doc: jF,
              customElementCb: pF
            } = FF;
            const HF = jF.defaultView;
            return HF && HF.customElements ? QF(HF.customElements, "define", (function(FF) {
              return function(jF, HF, oF) {
                try {
                  pF({
                    define: {
                      name: jF
                    }
                  })
                } catch (FF) {
                  console.warn(`Custom element callback failed for ${jF}`)
                }
                return FF.apply(this, [jF, HF, oF])
              }
            })) : () => {}
          }(FF)));
          for (const jF of FF.plugins) qF(`plugin:${jF.name}`, (() => jF.observer(jF.callback, pF, jF.options)))
        } catch (FF) {
          try {
            tF()
          } catch (FF) {}
          throw FF
        }
        return tF
      }

      function Pp(FF) {
        return void 0 !== window[FF]
      }

      function Np(FF) {
        return Boolean(void 0 !== window[FF] && window[FF].prototype && "insertRule" in window[FF].prototype && "deleteRule" in window[FF].prototype)
      }
      var FH = class {
          constructor(FF) {
            oj(this, "generateIdFn", void 0), oj(this, "iframeRemoteIdToLocalIdMap", new WeakMap), oj(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = FF
          }
          getId(FF, jF, pF, HF) {
            if (0 > jF) return jF;
            const oF = pF || this.getRemoteIdToLocalIdMap(FF),
              vF = HF || this.getLocalIdToRemoteIdMap(FF);
            let WF = oF.get(jF);
            return void 0 === WF && (WF = this.generateIdFn(), oF.set(jF, WF), vF.set(WF, jF)), WF
          }
          getIds(FF, jF) {
            const pF = this.getRemoteIdToLocalIdMap(FF),
              HF = this.getLocalIdToRemoteIdMap(FF);
            return jF.map((jF => this.getId(FF, jF, pF, HF)))
          }
          getRemoteId(FF, jF, pF) {
            var HF;
            return "number" != typeof jF || 0 > jF ? jF : null !== (HF = (pF || this.getLocalIdToRemoteIdMap(FF)).get(jF)) && void 0 !== HF ? HF : -1
          }
          getRemoteIds(FF, jF) {
            const pF = this.getLocalIdToRemoteIdMap(FF);
            return jF.map((jF => this.getRemoteId(FF, jF, pF)))
          }
          reset(FF) {
            if (!FF) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(FF), this.iframeLocalIdToRemoteIdMap.delete(FF)
          }
          getRemoteIdToLocalIdMap(FF) {
            let jF = this.iframeRemoteIdToLocalIdMap.get(FF);
            return jF || (jF = new Map, this.iframeRemoteIdToLocalIdMap.set(FF, jF)), jF
          }
          getLocalIdToRemoteIdMap(FF) {
            let jF = this.iframeLocalIdToRemoteIdMap.get(FF);
            return jF || (jF = new Map, this.iframeLocalIdToRemoteIdMap.set(FF, jF)), jF
          }
        },
        jH = class {
          constructor(FF) {
            oj(this, "iframes", new WeakMap), oj(this, "crossOriginIframeMap", new WeakMap), oj(this, "crossOriginIframeMirror", new FH(Vj)), oj(this, "crossOriginIframeStyleMirror", void 0), oj(this, "crossOriginIframeRootIdMap", new WeakMap), oj(this, "mirror", void 0), oj(this, "mutationCb", void 0), oj(this, "wrappedEmit", void 0), oj(this, "loadListener", void 0), oj(this, "pageHideListener", void 0), oj(this, "stylesheetManager", void 0), oj(this, "recordCrossOriginIframes", void 0), oj(this, "messageHandler", void 0), oj(this, "nestedIframeListeners", new Map), oj(this, "attachedWindows", new WeakMap), oj(this, "attachedDocuments", new WeakMap), oj(this, "attachedIframes", new Map), oj(this, "loadListenerDisposers", new WeakMap), oj(this, "iframeElementsById", new Map), oj(this, "pageHideHandlers", new WeakMap), this.mutationCb = FF.mutationCb, this.wrappedEmit = FF.wrappedEmit, this.stylesheetManager = FF.stylesheetManager, this.recordCrossOriginIframes = FF.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new FH(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = FF.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(FF) {
            this.iframes.set(FF, !0), FF.contentWindow && this.crossOriginIframeMap.set(FF.contentWindow, FF)
          }
          registerLoadListenerDisposer(FF, jF) {
            let pF = this.loadListenerDisposers.get(FF);
            pF || (pF = new Set, this.loadListenerDisposers.set(FF, pF)), pF.add(jF);
            const HF = this.mirror.getId(FF); - 1 !== HF && this.iframeElementsById.set(HF, FF)
          }
          getIframeElementById(FF) {
            var jF, pF, HF;
            return null !== (jF = null !== (pF = null === (HF = this.attachedIframes.get(FF)) || void 0 === HF ? void 0 : HF.element) && void 0 !== pF ? pF : this.iframeElementsById.get(FF)) && void 0 !== jF ? jF : null
          }
          forgetIframeId(FF) {
            this.attachedIframes.delete(FF), this.iframeElementsById.delete(FF)
          }
          disposeLoadListeners(FF) {
            const jF = this.loadListenerDisposers.get(FF);
            jF && (jF.forEach((FF => tp(FF))), this.loadListenerDisposers.delete(FF))
          }
          removePageHideListener(FF) {
            const jF = this.pageHideHandlers.get(FF);
            jF && (jF.forEach((FF => {
              let {
                win: jF,
                handler: pF
              } = FF;
              Wp(jF, "pagehide", pF)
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
          trackIframeContent(FF, jF) {
            const pF = this.mirror.getId(FF);
            return this.attachedIframes.set(pF, {
              element: FF,
              content: jF
            }), pF
          }
          attachIframe(FF, jF) {
            var pF;
            const HF = this.trackIframeContent(FF, jF);
            if (FF.contentDocument) {
              let jF = this.attachedDocuments.get(FF);
              jF || (jF = new Set, this.attachedDocuments.set(FF, jF)), jF.add(FF.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: HF,
                nextId: null,
                node: jF
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const oF = FF.contentWindow;
            if (this.recordCrossOriginIframes && oF && !this.nestedIframeListeners.has(oF)) {
              const jF = this.handleMessage.bind(this);
              tp((() => {
                oF.addEventListener("message", jF), this.nestedIframeListeners.set(oF, jF);
                let pF = this.attachedWindows.get(FF);
                pF || (pF = new Set, this.attachedWindows.set(FF, pF)), pF.add(oF)
              }))
            }
            tp((() => {
              const jF = FF.contentWindow;
              if (!jF) return;
              let pF = this.pageHideHandlers.get(FF);
              if (pF)
                for (const FF of pF)
                  if (FF.win === jF) return;
              const HF = () => {
                var jF;
                null === (jF = this.pageHideListener) || void 0 === jF || jF.call(this, FF), FF.contentDocument && this.mirror.removeNodeFromMap(FF.contentDocument)
              };
              jF.addEventListener("pagehide", HF), pF || (pF = new Set, this.pageHideHandlers.set(FF, pF)), pF.add({
                win: jF,
                handler: HF
              })
            })), null === (pF = this.loadListener) || void 0 === pF || pF.call(this, FF), FF.contentDocument && FF.contentDocument.adoptedStyleSheets && FF.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(FF.contentDocument.adoptedStyleSheets, this.mirror.getId(FF.contentDocument))
          }
          handleMessage(FF) {
            const jF = FF;
            if ("rrweb" !== jF.data.type || jF.origin !== jF.data.origin) return;
            if (!FF.source) return;
            const pF = this.crossOriginIframeMap.get(FF.source);
            if (!pF) return;
            const HF = this.transformCrossOriginEvent(pF, jF.data.event);
            HF && this.wrappedEmit(HF, jF.data.isCheckout)
          }
          transformCrossOriginEvent(FF, jF) {
            switch (jF.type) {
              case tF.FullSnapshot: {
                this.crossOriginIframeMirror.reset(FF), this.crossOriginIframeStyleMirror.reset(FF), this.replaceIdOnNode(jF.data.node, FF);
                const pF = jF.data.node.id;
                return this.crossOriginIframeRootIdMap.set(FF, pF), this.patchRootIdOnNode(jF.data.node, pF), this.trackIframeContent(FF, jF.data.node), {
                  timestamp: jF.timestamp,
                  type: tF.IncrementalSnapshot,
                  data: {
                    source: KF.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(FF),
                      nextId: null,
                      node: jF.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case tF.Meta:
              case tF.Load:
              case tF.DomContentLoaded:
                return !1;
              case tF.Plugin:
                return jF;
              case tF.Custom:
                return this.replaceIds(jF.data.payload, FF, ["id", "parentId", "previousId", "nextId"]), jF;
              case tF.IncrementalSnapshot:
                switch (jF.data.source) {
                  case KF.Mutation:
                    return jF.data.adds.forEach((jF => {
                      this.replaceIds(jF, FF, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(jF.node, FF);
                      const pF = this.crossOriginIframeRootIdMap.get(FF);
                      pF && this.patchRootIdOnNode(jF.node, pF)
                    })), jF.data.removes.forEach((jF => {
                      this.replaceIds(jF, FF, ["parentId", "id"])
                    })), jF.data.attributes.forEach((jF => {
                      this.replaceIds(jF, FF, ["id"])
                    })), jF.data.texts.forEach((jF => {
                      this.replaceIds(jF, FF, ["id"])
                    })), jF;
                  case KF.Drag:
                  case KF.TouchMove:
                  case KF.MouseMove:
                    return jF.data.positions.forEach((jF => {
                      this.replaceIds(jF, FF, ["id"])
                    })), jF;
                  case KF.ViewportResize:
                    return !1;
                  case KF.MediaInteraction:
                  case KF.MouseInteraction:
                  case KF.Scroll:
                  case KF.CanvasMutation:
                  case KF.Input:
                    return this.replaceIds(jF.data, FF, ["id"]), jF;
                  case KF.StyleSheetRule:
                  case KF.StyleDeclaration:
                    return this.replaceIds(jF.data, FF, ["id"]), this.replaceStyleIds(jF.data, FF, ["styleId"]), jF;
                  case KF.Font:
                    return jF;
                  case KF.Selection:
                    return jF.data.TZ.forEach((jF => {
                      this.replaceIds(jF, FF, ["start", "end"])
                    })), jF;
                  case KF.AdoptedStyleSheet:
                    var pF;
                    return this.replaceIds(jF.data, FF, ["id"]), this.replaceStyleIds(jF.data, FF, ["styleIds"]), null === (pF = jF.data.styles) || void 0 === pF || pF.forEach((jF => {
                      this.replaceStyleIds(jF, FF, ["styleId"])
                    })), jF
                }
            }
            return !1
          }
          replace(FF, jF, pF, HF) {
            for (const oF of HF)(Array.isArray(jF[oF]) || "number" == typeof jF[oF]) && (jF[oF] = Array.isArray(jF[oF]) ? FF.getIds(pF, jF[oF]) : FF.getId(pF, jF[oF]));
            return jF
          }
          replaceIds(FF, jF, pF) {
            return this.replace(this.crossOriginIframeMirror, FF, jF, pF)
          }
          replaceStyleIds(FF, jF, pF) {
            return this.replace(this.crossOriginIframeStyleMirror, FF, jF, pF)
          }
          replaceIdOnNode(FF, jF) {
            this.replaceIds(FF, jF, ["id", "rootId"]), "childNodes" in FF && FF.childNodes.forEach((FF => {
              this.replaceIdOnNode(FF, jF)
            }))
          }
          patchRootIdOnNode(FF, jF) {
            FF.type === iF.Document || FF.rootId || (FF.rootId = jF), "childNodes" in FF && FF.childNodes.forEach((FF => {
              this.patchRootIdOnNode(FF, jF)
            }))
          }
          removeIframeById(FF) {
            const jF = this.attachedIframes.get(FF),
              pF = (null == jF ? void 0 : jF.element) || this.iframeElementsById.get(FF) || this.mirror.woF(FF);
            if (this.iframeElementsById.delete(FF), pF) {
              const FF = pF.contentWindow,
                jF = this.attachedWindows.get(pF);
              jF && (jF.forEach((FF => {
                const jF = this.nestedIframeListeners.get(FF);
                jF && (Wp(FF, "message", jF), this.nestedIframeListeners.delete(FF)), this.crossOriginIframeMap.delete(FF)
              })), this.attachedWindows.delete(pF)), FF && this.nestedIframeListeners.has(FF) && (Wp(FF, "message", this.nestedIframeListeners.get(FF)), this.nestedIframeListeners.delete(FF)), FF && this.crossOriginIframeMap.delete(FF), this.iframes.delete(pF), this.disposeLoadListeners(pF), this.removePageHideListener(pF);
              const HF = this.attachedDocuments.get(pF);
              HF && (HF.forEach((FF => {
                tp((() => this.mirror.removeNodeFromMap(FF)))
              })), tp((() => Up(pF, HF))), this.attachedDocuments.delete(pF))
            }
            jF && this.attachedIframes.delete(FF)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const FF = [];
            this.attachedIframes.forEach(((jF, pF) => {
              this.mirror.has(pF) || FF.push(pF)
            })), FF.forEach((FF => this.removeIframeById(FF)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((FF, jF) => {
              let {
                content: pF
              } = FF;
              this.mirror.has(jF) ? this.mutationCb({
                adds: [{
                  parentId: jF,
                  nextId: null,
                  node: pF
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(jF)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Wp(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((FF, jF) => {
              Wp(jF, "message", FF)
            })), this.nestedIframeListeners.clear();
            const FF = new Set;
            this.iframeElementsById.forEach((jF => FF.add(jF))), this.attachedIframes.forEach((jF => {
              let {
                element: pF
              } = jF;
              return FF.add(pF)
            })), FF.forEach((FF => {
              this.disposeLoadListeners(FF), this.removePageHideListener(FF)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        pH = class {
          constructor(FF) {
            oj(this, "shadowDoms", new WeakSet), oj(this, "mutationCb", void 0), oj(this, "scrollCb", void 0), oj(this, "bypassOptions", void 0), oj(this, "mirror", void 0), oj(this, "restoreHandlers", []), this.mutationCb = FF.mutationCb, this.scrollCb = FF.scrollCb, this.bypassOptions = FF.bypassOptions, this.mirror = FF.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(FF, jF) {
            var pF, oF;
            if (!tj(FF)) return;
            if (this.shadowDoms.has(FF)) return;
            this.shadowDoms.add(FF);
            const vF = null !== (pF = null === (oF = mF.host(FF)) || void 0 === oF ? void 0 : oF.ownerDocument) && void 0 !== pF ? pF : jF,
              {
                observer: WF,
                buffer: tF
              } = Bp(HF(HF({}, this.bypassOptions), {}, {
                doc: vF,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), FF);
            this.restoreHandlers.push({
              doc: vF,
              handler() {
                WF.disconnect(), tF.destroy(), tF.releaseCanvasManager();
                const FF = dp.indexOf(tF); - 1 !== FF && dp.splice(FF, 1)
              }
            }), this.restoreHandlers.push({
              doc: vF,
              handler: Ap(HF(HF({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: FF,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              FF.adoptedStyleSheets && FF.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(FF.adoptedStyleSheets, this.mirror.getId(mF.host(FF))), this.restoreHandlers.push({
                doc: vF,
                handler: cp({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, FF)
              })
            }), 0)
          }
          observeAttachShadow(FF) {
            tp((() => {
              const jF = FF.contentWindow,
                pF = FF.contentDocument;
              jF && pF && this.patchAttachShadow(jF.Element, pF)
            }))
          }
          patchAttachShadow(FF, jF) {
            const pF = this;
            this.restoreHandlers.push({
              doc: jF,
              handler: QF(FF.prototype, "attachShadow", (function(FF) {
                return function(HF) {
                  const oF = FF.call(this, HF),
                    vF = mF.shadowRoot(this);
                  return vF && mp(this) && pF.addShadowRoot(vF, jF), oF
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((FF => {
              let {
                handler: jF
              } = FF;
              try {
                jF()
              } catch (jF) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(FF) {
            const jF = [];
            for (const pF of this.restoreHandlers)
              if (pF.doc === FF) try {
                pF.handler()
              } catch (FF) {} else jF.push(pF);
            this.restoreHandlers = jF
          }
        },
        HH = "skip-frame";

      function oH(FF) {
        if ("object" != typeof FF || null === FF) return !1;
        const {
          x: jF,
          y: pF,
          width: HF,
          height: oF
        } = FF;
        return Number.isFinite(jF) && Number.isFinite(pF) && Number.isFinite(HF) && Number.isFinite(oF) && HF >= 0 && oF >= 0
      }
      for (var vH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", WH = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), tH = 0; 64 > tH; tH++) WH[vH.charCodeAt(tH)] = tH;
      var KH = function(FF) {
          var jF, pF = new Uint8Array(FF),
            HF = pF.length,
            oF = "";
          for (jF = 0; HF > jF; jF += 3) oF += vH[pF[jF] >> 2], oF += vH[(3 & pF[jF]) << 4 | pF[jF + 1] >> 4], oF += vH[(15 & pF[jF + 1]) << 2 | pF[jF + 2] >> 6], oF += vH[63 & pF[jF + 2]];
          return HF % 3 == 2 ? oF = oF.substring(0, oF.length - 1) + "=" : HF % 3 == 1 && (oF = oF.substring(0, oF.length - 2) + "=="), oF
        },
        zH = !1,
        CH = new Map,
        qH = (FF, jF, pF) => {
          if (!FF || !lH(FF, jF) && "object" != typeof FF) return;
          const HF = function(FF, jF) {
            let pF = CH.get(FF);
            return pF || (pF = new Map, CH.set(FF, pF)), pF.has(jF) || pF.set(jF, []), pF.get(jF)
          }(pF, FF.constructor.name);
          let oF = HF.indexOf(FF);
          return -1 === oF && (oF = HF.length, HF.push(FF)), oF
        };

      function gH(FF, jF, pF, HF) {
        if (FF instanceof Array) return FF.map((FF => gH(FF, jF, pF, HF)));
        if (null === FF) return FF;
        if (FF instanceof Float32Array || FF instanceof Float64Array || FF instanceof Int32Array || FF instanceof Uint32Array || FF instanceof Uint8Array || FF instanceof Uint16Array || FF instanceof Int16Array || FF instanceof Int8Array || FF instanceof Uint8ClampedArray) return {
          rr_type: FF.constructor.name,
          args: [Object.values(FF)]
        };
        if (FF instanceof ArrayBuffer) return {
          rr_type: FF.constructor.name,
          base64: KH(FF)
        };
        if (FF instanceof DataView) return {
          rr_type: FF.constructor.name,
          args: [gH(FF.buffer, jF, pF, HF), FF.byteOffset, FF.byteLength]
        };
        if (FF instanceof HTMLImageElement) {
          const jF = FF.constructor.name,
            {
              src: pF
            } = FF;
          return {
            rr_type: jF,
            src: pF
          }
        }
        if (FF instanceof HTMLCanvasElement) {
          const jF = "HTMLImageElement";
          let pF;
          try {
            pF = FF.toDataURL(HF.type, HF.quality)
          } catch (FF) {
            throw function(FF) {
              "SecurityError" === (null == FF ? void 0 : FF.name) ? zH || (zH = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", FF)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", FF)
            }(FF), FF
          }
          return {
            rr_type: jF,
            src: pF
          }
        }
        return FF instanceof ImageData ? {
          rr_type: FF.constructor.name,
          args: [gH(FF.data, jF, pF, HF), FF.width, FF.height]
        } : lH(FF, jF) || "object" == typeof FF ? {
          rr_type: FF.constructor.name,
          index: qH(FF, jF, pF)
        } : FF
      }
      var iH = (FF, jF, pF, HF) => FF.map((FF => gH(FF, jF, pF, HF))),
        lH = (FF, jF) => {
          const pF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((FF => "function" == typeof jF[FF]));
          return Boolean(pF.find((pF => FF instanceof jF[pF])))
        },
        sH = ["webgl", "webgl2"];

      function ZH(FF) {
        return "nodeType" in FF
      }

      function yH(FF, jF, pF, oF) {
        const vF = [];
        try {
          if (oF) {
            const oF = function(FF, jF, pF) {
              const oF = FF.GPUCanvasContext;
              if ((null == oF ? void 0 : oF.prototype) && "function" == typeof oF.prototype.configure) return QF(oF.prototype, "configure", (function(oF) {
                return function(vF) {
                  const WF = function(FF) {
                    const {
                      canvas: jF
                    } = FF;
                    return jF && "object" == typeof jF ? jF : null
                  }(this);
                  if (!WF || ZH(WF) && Jp(WF, jF, pF, !0)) return oF.call(this, vF);
                  ZH(WF) && !("__context" in WF) && (WF.__context = "webgpu");
                  const tF = function(FF) {
                    const jF = FF.GPUTextureUsage;
                    return jF ? jF.COPY_SRC | jF.RENDER_ATTACHMENT : null
                  }(FF);
                  return oF.call(this, null !== tF && vF ? HF(HF({}, vF), {}, {
                    usage: "number" == typeof vF.usage ? vF.usage | tF : tF
                  }) : vF)
                }
              }))
            }(FF, jF, pF);
            oF && vF.push(oF)
          }
          const WF = QF(FF.HTMLCanvasElement.prototype, "getContext", (function(FF) {
            return function(HF) {
              const vF = function(FF) {
                return "experimental-webgl" === FF ? "webgl" : FF
              }(HF);
              for (var WF = arguments.length, tF = new Array(WF > 1 ? WF - 1 : 0), KF = 1; KF < WF; KF++) tF[KF - 1] = arguments[KF];
              if (!Jp(this, jF, pF, !0) && ("__context" in this || (this.__context = vF), oF && sH.includes(vF)))
                if (tF[0] && "object" == typeof tF[0]) {
                  const FF = tF[0];
                  FF.preserveDrawingBuffer || (FF.preserveDrawingBuffer = !0)
                } else tF.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return FF.apply(this, [HF, ...tF])
            }
          }));
          vF.push(WF)
        } catch (FF) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          vF.forEach((FF => FF()))
        }
      }

      function JH(FF, jF, pF, HF, oF, vF, WF) {
        const tF = [],
          KF = Object.getOwnPropertyNames(FF);
        for (const zF of KF)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(zF)) try {
            if ("function" != typeof FF[zF]) continue;
            const KF = QF(FF, zF, (function(FF) {
              return function() {
                for (var tF = arguments.length, KF = new Array(tF), CF = 0; CF < tF; CF++) KF[CF] = arguments[CF];
                const qF = FF.apply(this, KF);
                if (qH(qF, vF, this), this.canvas && "tagName" in this.canvas && !Jp(this.canvas, HF, oF, !0)) {
                  let HF;
                  try {
                    HF = iH(KF, vF, this, WF)
                  } catch (FF) {}
                  HF && pF(this.canvas, {
                    type: jF,
                    property: zF,
                    args: HF
                  })
                }
                return qF
              }
            }));
            tF.push(KF)
          } catch (vF) {
            const WF = gp(FF, zF, {
              set(FF) {
                this.canvas && "tagName" in this.canvas && !Jp(this.canvas, HF, oF, !0) && pF(this.canvas, {
                  type: jF,
                  property: zF,
                  args: [FF],
                  setter: !0
                })
              }
            });
            tF.push(WF)
          }
        return tF
      }
      var RH = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        DH = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", RH], {
          type: "text/javascript;charset=utf-8"
        });

      function hH(FF) {
        let jF;
        try {
          if (jF = DH && (self.URL || self.webkitURL).createObjectURL(DH), !jF) throw "";
          const pF = new Worker(jF, {
            name: null == FF ? void 0 : FF.name
          });
          return pF.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(jF)
          })), pF
        } catch (jF) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(RH), {
            name: null == FF ? void 0 : FF.name
          })
        }
      }
      var bH = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function OH(FF) {
        for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
        console.warn(`[replay] canvas capture: ${FF}`, ...pF)
      }
      var YH, XH, QH, mH = class {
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
            oj(this, "pendingCanvasMutations", new Map), oj(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), oj(this, "mirror", void 0), oj(this, "mutationCb", void 0), oj(this, "resetObservers", void 0), oj(this, "frozen", !1), oj(this, "locked", !1), oj(this, "rafIdTimestamp", null), oj(this, "rafIdFlush", null), oj(this, "refCount", 0), oj(this, "torndown", !1), oj(this, "resetFrameDedup", null), oj(this, "processMutation", ((FF, jF) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(FF) || this.pendingCanvasMutations.set(FF, []), this.pendingCanvasMutations.get(FF).push(jF)
            }));
            const {
              sampling: jF = "all",
              win: pF,
              blockClass: HF,
              blockSelector: oF,
              recordCanvas: vF,
              dataURLOptions: WF,
              resolutionScale: tF,
              canvasMasking: KF
            } = FF;
            this.mutationCb = FF.mutationCb, this.mirror = FF.mirror, vF && "all" === jF && this.initCanvasMutationObserver(pF, HF, oF, WF), vF && "number" == typeof jF && this.initCanvasFPSObserver(jF, pF, HF, oF, {
              dataURLOptions: WF,
              resolutionScale: tF,
              canvasMasking: KF
            })
          }
          initCanvasFPSObserver(FF, jF, pF, HF, oF) {
            var WF = this;
            if (!("OffscreenCanvas" in jF)) return void OH("disabled because this browser does not support OffscreenCanvas");
            const tF = "number" == typeof oF.resolutionScale && Number.isFinite(oF.resolutionScale) ? Math.min(1, Math.max(.1, oF.resolutionScale)) : 1,
              KF = yH(jF, pF, HF, !0),
              zF = new Map;
            let CF;
            try {
              CF = new hH
            } catch (FF) {
              return OH(`disabled because the encode worker did not start. ${bH}`, FF), void KF()
            }
            let gF = !1;
            CF.onerror = FF => {
              var jF;
              gF = !0, OH(`stopped because the encode worker failed. ${bH}`, FF), cancelAnimationFrame(ZF), null === (jF = CF.terminate) || void 0 === jF || jF.call(CF), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              CF.postMessage({
                resetFrameDedup: !0
              })
            }, CF.onmessage = FF => {
              const {
                id: jF
              } = FF.data;
              if (zF.set(jF, !1), !("base64" in FF.data)) return;
              const {
                base64: pF,
                type: HF,
                displayWidth: oF,
                displayHeight: vF
              } = FF.data;
              this.mutationCb({
                id: jF,
                type: qF["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, oF, vF]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: pF
                      }],
                      type: HF
                    }]
                  }, 0, 0, oF, vF]
                }],
                displayWidth: oF,
                displayHeight: vF
              })
            };
            let iF = !1,
              lF = !1;
            const sF = 1e3 / FF;
            let ZF, yF = 0;
            const JF = FF => {
              var KF;
              gF || (yF && sF > FF - yF || (yF = FF, (() => {
                const FF = [],
                  oF = jF => {
                    try {
                      jF.querySelectorAll("canvas").forEach((jF => {
                        Jp(jF, pF, HF, !0) || FF.push(jF)
                      })), jF.querySelectorAll("*").forEach((FF => {
                        FF.shadowRoot && oF(FF.shadowRoot)
                      }))
                    } catch (FF) {}
                  };
                return oF(jF.document), FF
              })().forEach((KF = vF((function*(FF) {
                const jF = WF.mirror.getId(FF);
                if (-1 !== jF && !zF.get(jF) && 0 !== FF.width && 0 !== FF.height) {
                  zF.set(jF, !0);
                  try {
                    if (["webgl", "webgl2"].includes(FF.__context)) {
                      var pF, HF;
                      const oF = FF.getContext(FF.__context);
                      if (null == oF || null === (pF = oF.isContextLost) || void 0 === pF ? void 0 : pF.call(oF)) return void zF.set(jF, !1);
                      !1 === (null == oF || null === (HF = oF.getContextAttributes()) || void 0 === HF ? void 0 : HF.preserveDrawingBuffer) && oF.clear(oF.COLOR_BUFFER_BIT)
                    }
                    const vF = FF.clientWidth || FF.width,
                      WF = FF.clientHeight || FF.height,
                      KF = Math.max(1, Math.round(vF * tF)),
                      qF = Math.max(1, Math.round(WF * tF)),
                      gF = function(FF, jF, pF, HF, oF, vF) {
                        if (!FF || "function" != typeof FF.regionsFn) return;
                        let WF;
                        try {
                          WF = FF.regionsFn(jF)
                        } catch (FF) {
                          return HH
                        }
                        if (void 0 === WF) return;
                        if (!Array.isArray(WF) || !WF.every(oH)) return HH;
                        const tF = pF / oF,
                          KF = HF / vF;
                        return WF.filter((FF => FF.width > 0 && FF.height > 0)).map((FF => {
                          const jF = Math.floor(FF.x * tF),
                            pF = Math.floor(FF.y * KF);
                          return {
                            x: jF,
                            y: pF,
                            width: Math.ceil((FF.x + FF.width) * tF) - jF,
                            height: Math.ceil((FF.y + FF.height) * KF) - pF
                          }
                        }))
                      }(oF.canvasMasking, FF, KF, qF, vF, WF);
                    if ("skip-frame" === gF) return iF || (iF = !0, OH("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void zF.set(jF, !1);
                    const lF = yield createImageBitmap(FF, 1 > tF ? {
                      resizeWidth: KF,
                      resizeHeight: qF,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: KF,
                      resizeHeight: qF
                    });
                    CF.postMessage({
                      id: jF,
                      bitmap: lF,
                      width: KF,
                      height: qF,
                      displayWidth: vF,
                      displayHeight: WF,
                      dataURLOptions: oF.dataURLOptions,
                      maskRegions: gF
                    }, [lF])
                  } catch (FF) {
                    lF || (lF = !0, OH("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", FF)), zF.set(jF, !1)
                  }
                }
              })), function(FF) {
                return KF.apply(this, arguments)
              }))), ZF = requestAnimationFrame(JF))
            };
            ZF = requestAnimationFrame(JF), this.resetObservers = () => {
              var FF;
              KF(), cancelAnimationFrame(ZF), null === (FF = CF.terminate) || void 0 === FF || FF.call(CF), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(FF, jF, pF, HF) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const oF = yH(FF, jF, pF, !1),
              vF = function(FF, jF, pF, HF, oF) {
                const vF = [],
                  WF = Object.getOwnPropertyNames(jF.CanvasRenderingContext2D.prototype);
                for (const tF of WF) try {
                  if ("function" != typeof jF.CanvasRenderingContext2D.prototype[tF]) continue;
                  const WF = QF(jF.CanvasRenderingContext2D.prototype, tF, (function(vF) {
                    return function() {
                      for (var WF = arguments.length, KF = new Array(WF), zF = 0; zF < WF; zF++) KF[zF] = arguments[zF];
                      return Jp(this.canvas, pF, HF, !0) || setTimeout((() => {
                        let pF;
                        try {
                          pF = iH(KF, jF, this, oF)
                        } catch (FF) {
                          return
                        }
                        FF(this.canvas, {
                          type: qF["2D"],
                          property: tF,
                          args: pF
                        })
                      }), 0), vF.apply(this, KF)
                    }
                  }));
                  vF.push(WF)
                } catch (oF) {
                  const WF = gp(jF.CanvasRenderingContext2D.prototype, tF, {
                    set(jF) {
                      Jp(this.canvas, pF, HF, !0) || FF(this.canvas, {
                        type: qF["2D"],
                        property: tF,
                        args: [jF],
                        setter: !0
                      })
                    }
                  });
                  vF.push(WF)
                }
                return () => {
                  vF.forEach((FF => FF()))
                }
              }(this.processMutation.bind(this), FF, jF, pF, HF),
              WF = function(FF, jF, pF, HF, oF) {
                const vF = [];
                return void 0 !== jF.WebGLRenderingContext && vF.push(...JH(jF.WebGLRenderingContext.prototype, qF.WebGL, FF, pF, HF, jF, oF)), void 0 !== jF.WebGL2RenderingContext && vF.push(...JH(jF.WebGL2RenderingContext.prototype, qF.WebGL2, FF, pF, HF, jF, oF)), () => {
                  vF.forEach((FF => FF()))
                }
              }(this.processMutation.bind(this), FF, jF, pF, HF);
            this.resetObservers = () => {
              oF(), vF(), WF()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const FF = jF => {
              this.rafStamps.latestId = jF, this.rafIdTimestamp = requestAnimationFrame(FF)
            };
            this.rafIdTimestamp = requestAnimationFrame(FF)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((FF, jF) => {
              const pF = this.mirror.getId(jF);
              this.flushPendingCanvasMutationFor(jF, pF)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(FF, jF) {
            if (this.frozen || this.locked) return;
            const pF = this.pendingCanvasMutations.get(FF);
            if (!pF || -1 === jF) return;
            const HF = pF.map((FF => function(FF, jF) {
                if (null == FF) return {};
                var pF, HF, oF = function(FF, jF) {
                  if (null == FF) return {};
                  var pF = {};
                  for (var HF in FF)
                    if ({}.hasOwnProperty.call(FF, HF)) {
                      if (jF.includes(HF)) continue;
                      pF[HF] = FF[HF]
                    } return pF
                }(FF, jF);
                if (Object.getOwnPropertySymbols) {
                  var vF = Object.getOwnPropertySymbols(FF);
                  for (HF = 0; vF.length > HF; HF++) jF.includes(pF = vF[HF]) || {}.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
                }
                return oF
              }(FF, WF))),
              {
                type: oF
              } = pF[0];
            this.mutationCb({
              id: jF,
              type: oF,
              commands: HF
            }), this.pendingCanvasMutations.delete(FF)
          }
        },
        IH = class {
          constructor(FF) {
            var jF;
            oj(this, "trackedLinkElements", new WeakSet), oj(this, "pendingDeferredSheets", new Set), oj(this, "mutationCb", void 0), oj(this, "adoptedStyleSheetCb", void 0), oj(this, "maskAllElementAttributes", void 0), oj(this, "maskAttributeFn", void 0), oj(this, "styleMirror", new Xp), this.mutationCb = FF.mutationCb, this.adoptedStyleSheetCb = FF.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (jF = FF.maskAllElementAttributes) && void 0 !== jF && jF, this.maskAttributeFn = FF.maskAttributeFn
          }
          attachLinkElement(FF, jF) {
            "_cssText" in jF.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: jF.id,
                attributes: jF.attributes
              }]
            }), this.trackLinkElement(FF)
          }
          beginDeferredLinkInlining(FF, jF) {
            if (-1 === jF || !FF.isConnected) return null;
            let pF = null,
              HF = null;
            try {
              HF = FF.sheet, HF && (pF = function(FF) {
                const jF = [];
                let pF = !1,
                  HF = null;
                const oF = new Map;

                function vF(FF) {
                  const oF = jF.pop();
                  if ("group" === oF.kind) {
                    if (null === FF) {
                      for (; jF.length > 0 && "group" === jF[jF.length - 1].kind;) jF.pop();
                      return void vF(null)
                    }
                    const pF = jF[jF.length - 1];
                    return pF.parts.push(FF), void(pF.index += 1)
                  }
                  if (!oF.importRule) return pF = !0, void(HF = FF);
                  WF(jF[jF.length - 1], oF.importRule, FF)
                }

                function WF(FF, jF, pF) {
                  try {
                    let oF;
                    try {
                      oF = pF || zj(jF)
                    } catch (FF) {
                      oF = jF.cssText
                    }
                    try {
                      var HF;
                      oF && (null === (HF = jF.styleSheet) || void 0 === HF ? void 0 : HF.href) && (oF = Mj(oF, jF.styleSheet.href))
                    } catch (FF) {}
                    oF && FF.parts.push(oF), FF.index += 1
                  } catch (FF) {
                    vF(null)
                  }
                }

                function tF(FF) {
                  const pF = FF.rules[FF.index];
                  if ("sheet" === FF.kind && lj(pF)) {
                    const HF = oF.get(pF);
                    return null === HF ? (FF.parts.push(pF.cssText), void(FF.index += 1)) : HF ? void jF.push({
                      kind: "sheet",
                      sheet: HF.sheet,
                      rules: HF.rules,
                      sheetHref: HF.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: pF
                    }) : void WF(FF, pF, null)
                  }
                  if (function(FF, pF) {
                      try {
                        const HF = function(FF) {
                          const jF = FF;
                          if (!jF.cssRules || 0 === jF.cssRules.length) return null;
                          if (jF.media && "string" == typeof jF.media.mediaText) return `@media ${jF.media.mediaText} {`;
                          if (sj(FF)) {
                            if ("number" == typeof jF.type && 1 !== jF.type) return null;
                            const pF = jF.style ? jF.style.cssText : "";
                            return `${FF.selectorText} {${pF?" "+pF:""}`
                          }
                          if ("containerName" in jF) return "string" != typeof jF.containerQuery || jF.containerName && !Zj.test(jF.containerName) ? null : `@container ${jF.containerName?`${jF.containerName} `:""}${jF.containerQuery} {`;
                          if ("string" == typeof jF.conditionText) {
                            let HF = "";
                            try {
                              var pF;
                              HF = (null === (pF = FF.constructor) || void 0 === pF ? void 0 : pF.name) || ""
                            } catch (FF) {
                              return null
                            }
                            return "" === HF || "Object" === HF || "CSSSupportsRule" === HF ? `@supports ${jF.conditionText} {` : null
                          }
                          return "string" == typeof jF.name ? "keyText" in jF.cssRules[0] ? Zj.test(jF.name) ? `@keyframes ${jF.name} {` : null : "" === jF.name ? "@layer {" : yj.test(jF.name) ? `@layer ${jF.name} {` : null : null
                        }(FF);
                        if (null === HF) return !1;
                        const oF = pF.sheetHref;
                        return jF.push({
                          kind: "group",
                          rules: Array.from(FF.cssRules),
                          sheetHref: oF,
                          index: 0,
                          parts: [],
                          prelude: oF ? Mj(HF, oF) : HF,
                          fixColons: "sheet" === pF.kind && sj(FF) && FF.selectorText.includes(":")
                        }), !0
                      } catch (FF) {
                        return !1
                      }
                    }(pF, FF)) return;
                  let HF = pF.cssText;
                  "sheet" === FF.kind && sj(pF) && pF.selectorText.includes(":") && (HF = ij(HF)), FF.parts.push(FF.sheetHref ? Mj(HF, FF.sheetHref) : HF), FF.index += 1
                }
                return function(FF) {
                  try {
                    const pF = FF.rules || FF.cssRules;
                    if (!pF) return !1;
                    rF(pF);
                    let HF = FF.href;
                    !HF && FF.ownerNode && (HF = FF.ownerNode.baseURI);
                    const vF = Array.from(pF);
                    return jF.push({
                        kind: "sheet",
                        sheet: FF,
                        rules: vF,
                        sheetHref: HF,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(FF, jF) {
                        const pF = [{
                          sheet: jF,
                          rules: FF,
                          index: 0
                        }];
                        for (; pF.length > 0;) {
                          const jF = pF[pF.length - 1];
                          if (jF.index >= jF.rules.length) {
                            pF.pop();
                            continue
                          }
                          const HF = jF.rules[jF.index];
                          if (jF.index += 1, !lj(HF) || oF.has(HF)) continue;
                          let vF = null;
                          try {
                            vF = HF.styleSheet
                          } catch (FF) {
                            oF.set(HF, null);
                            continue
                          }
                          if (vF && !pF.some((FF => FF.sheet === vF))) try {
                            const FF = vF.rules || vF.cssRules;
                            if (!FF) continue;
                            rF(FF);
                            let jF = vF.href;
                            !jF && vF.ownerNode && (jF = vF.ownerNode.baseURI);
                            const WF = Array.from(FF);
                            oF.set(HF, {
                              sheet: vF,
                              rules: WF,
                              sheetHref: jF
                            }), pF.push({
                              sheet: vF,
                              rules: WF,
                              index: 0
                            })
                          } catch (FF) {}
                        }
                      }(vF, FF), !0
                  } catch (FF) {
                    return !1
                  }
                }(FF) || (pF = !0), {
                  advance(FF) {
                    if (pF) return !0;
                    const oF = IF();
                    let WF = FF > 0 ? FF : 1;
                    try {
                      for (; !pF && WF > 0;) {
                        const pF = jF[jF.length - 1];
                        if (pF.index >= pF.rules.length) {
                          let jF = null;
                          try {
                            if ("group" === pF.kind) {
                              const FF = pF.prelude + pF.parts.join("") + "}";
                              jF = pF.fixColons ? ij(FF) : FF
                            } else jF = Kj(pF.parts.join(""))
                          } catch (FF) {}
                          vF(jF)
                        } else {
                          WF -= 1;
                          try {
                            tF(pF)
                          } catch (FF) {
                            vF(null)
                          }
                        }
                      }
                    } catch (FF) {
                      pF = !0, HF = null
                    } finally {
                      PF(IF() - oF)
                    }
                    return pF
                  },
                  text: () => pF ? HF : null,
                  remainingRules() {
                    if (pF) return 0;
                    let FF = 0;
                    for (const pF of jF) FF += pF.rules.length - pF.index;
                    return FF
                  }
                }
              }(HF))
            } catch (FF) {}
            if (!pF || !HF) return jj(), null;
            const oF = pF;
            let vF = !1;
            const WF = {
              sheet: HF,
              invalidate() {
                vF = !0
              }
            };
            this.pendingDeferredSheets.add(WF);
            let tF = !1;
            return {
              advance: pF => {
                if (tF) return !0;
                const KF = IF(),
                  zF = xF();
                let CF = !0;
                try {
                  if (vF) return tF = !0, jj(), !0;
                  if (!oF.advance(pF)) return CF = !1, !1;
                  tF = !0;
                  const WF = oF.text();
                  if (!FF.isConnected) return !0;
                  let KF = null;
                  try {
                    KF = FF.sheet
                  } catch (FF) {}
                  return KF !== HF ? (jj(), !0) : WF ? (this.emitCssTextMutation(FF, jF, WF), !0) : (jj(), !0)
                } finally {
                  CF && this.pendingDeferredSheets.delete(WF), fF(qF = IF() - KF, null != (gF = zF) ? gF : MF) || (SF.totalMs += qF, qF > SF.slowestSliceMs && (SF.slowestSliceMs = qF))
                }
                var qF, gF
              },
              remainingRules: () => oF.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(WF)
              }
            }
          }
          onCssomSheetMutation(FF) {
            if (FF && 0 !== this.pendingDeferredSheets.size)
              for (const jF of this.pendingDeferredSheets) jF.sheet === FF && (this.pendingDeferredSheets.delete(jF), jF.invalidate())
          }
          inlineDeferredLinkElement(FF, jF) {
            var pF;
            null === (pF = this.beginDeferredLinkInlining(FF, jF)) || void 0 === pF || pF.advance(1 / 0)
          }
          emitCssTextMutation(FF, jF, pF) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: jF,
                attributes: {
                  _cssText: bj({
                    element: FF,
                    name: "_cssText",
                    value: pF,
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
          adoptStyleSheets(FF, jF) {
            if (0 === FF.length) return;
            const pF = {
                id: jF,
                styleIds: []
              },
              HF = [];
            for (const oF of FF) {
              let FF;
              if (this.styleMirror.has(oF)) FF = this.styleMirror.getId(oF);
              else {
                const jF = this.styleMirror.add(oF);
                FF = jF;
                const pF = IF();
                try {
                  kF((() => {
                    try {
                      const FF = oF.rules || oF.cssRules;
                      FF && rF(FF)
                    } catch (FF) {}
                    HF.push({
                      styleId: jF,
                      rules: Array.from(oF.rules || CSSRule, ((FF, jF) => ({
                        rule: gj(FF, oF.href),
                        index: jF
                      })))
                    })
                  }))
                } finally {
                  PF(IF() - pF)
                }
              }
              pF.styleIds.push(FF)
            }
            HF.length > 0 && (pF.styles = HF), this.adoptedStyleSheetCb(pF)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), kj.forEach((FF => FF.abort())), kj.clear()
          }
          trackStylesheetInLinkElement(FF) {}
        },
        MH = class {
          constructor() {
            oj(this, "nodeMap", new WeakMap), oj(this, "active", !1)
          }
          inOtherBuffer(FF, jF) {
            const pF = this.nodeMap.get(FF);
            return pF && Array.from(pF).some((FF => FF !== jF))
          }
          add(FF, jF) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(FF, (this.nodeMap.get(FF) || new Set).add(jF))
          }
          destroy() {}
        },
        TH = !1;
      try {
        if (2 !== Array.from([1], (FF => 2 * FF))[0]) {
          var LH;
          const FF = document.createElement("iframe");
          document.body.appendChild(FF), Array.from = (null === (LH = FF.contentWindow) || void 0 === LH ? void 0 : LH.Array.from) || Array.from, document.body.removeChild(FF)
        }
      } catch (FF) {
        console.debug("Unable to override Array.from", FF)
      }
      var xH = new Jj,
        fH = new Set([KF.Mutation, KF.MediaInteraction, KF.StyleSheetRule, KF.CanvasMutation, KF.Font, KF.Log, KF.StyleDeclaration, KF.AdoptedStyleSheet]);

      function aH(FF) {
        const jF = window;
        if ("function" == typeof jF.requestIdleCallback) {
          const pF = jF.requestIdleCallback(FF, {
            timeout: 2e3
          });
          return {
            cancel() {
              var FF;
              return null === (FF = jF.cancelIdleCallback) || void 0 === FF ? void 0 : FF.call(jF, pF)
            }
          }
        }
        const pF = setTimeout(FF, 250);
        return {
          cancel: () => clearTimeout(pF)
        }
      }

      function VH() {
        let FF, jF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          pF = !1,
          oF = !1;
        const {
          emit: vF,
          checkoutEveryNms: WF,
          checkoutEveryNth: zF,
          blockClass: CF = "rr-block",
          blockSelector: qF = null,
          ignoreClass: gF = "rr-ignore",
          ignoreSelector: iF = null,
          maskTextClass: lF = "rr-mask",
          maskTextSelector: sF = null,
          inlineStylesheet: ZF = !0,
          inlineStylesheetBudgetRules: yF,
          maskAllInputs: JF,
          maskInputOptions: RF,
          slimDOMOptions: DF,
          maskInputFn: hF,
          maskTextFn: bF,
          maskAllElementAttributes: OF = !1,
          maskAttributeFn: YF,
          hooks: XF,
          packFn: QF,
          sampling: IF = {},
          dataURLOptions: MF = {},
          canvasResolutionScale: TF,
          canvasMasking: xF,
          mousemoveWait: fF,
          recordDOM: aF = !0,
          recordCanvas: VF = !1,
          recordCrossOriginIframes: EF = !1,
          recordAfter: dF = ("DOMContentLoaded" === jF.recordAfter ? jF.recordAfter : "load"),
          userTriggeredOnInput: nF = !1,
          collectFonts: BF = !1,
          inlineImages: AF = !1,
          plugins: UF,
          keepIframeSrcFn: eF = () => !1,
          ignoreCSSAttributes: GF = new Set([]),
          attributeFilter: SF,
          errorHandler: uF
        } = jF;
        ! function(FF) {
          Mp = FF
        }(uF);
        const rF = HF({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, MF),
          kF = !EF || window.parent === window;
        let PF = !1;
        if (!kF) try {
          window.parent.document && (PF = !1)
        } catch (jF) {
          PF = !0
        }
        if (kF && !vF) throw new Error("emit function is required");
        if (!kF && !PF) return () => {};
        void 0 !== fF && void 0 === IF.mousemove && (IF.mousemove = fF), xH.reset();
        const NF = !0 === JF ? {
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
          } : void 0 !== RF ? RF : {
            password: !0
          },
          jj = Hp(void 0 !== DF && DF);
        let Hj;
        ! function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in FF && !FF.NodeList.prototype.forEach && (FF.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in FF && !FF.DOMTokenList.prototype.forEach && (FF.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let oj = 0;
        const vj = new Map;
        let Wj, tj;
        const Kj = FF => {
          for (const jF of UF || []) jF.eventProcessor && (FF = jF.eventProcessor(FF));
          return QF && !PF && (FF = QF(FF)), FF
        };
        YH = (FF, jF) => {
          var pF;
          const HF = FF;
          if (HF.timestamp = ip(), !(null === (pF = dp[0]) || void 0 === pF ? void 0 : pF.isFrozen()) || HF.type === tF.FullSnapshot || HF.type === tF.IncrementalSnapshot && fH.has(HF.data.source) || dp.forEach((FF => FF.unfreeze())), kF) null == vF || vF(Kj(HF), jF);
          else if (PF) {
            const FF = {
              type: "rrweb",
              event: Kj(HF),
              origin: window.location.origin,
              isCheckout: jF
            };
            window.parent.postMessage(FF, "*")
          }
          if (HF.type === tF.FullSnapshot) Hj = HF, oj = 0;
          else if (HF.type === tF.IncrementalSnapshot) {
            if (HF.data.source === KF.Mutation && HF.data.isAttachIframe) return;
            oj++, (zF && oj >= zF || WF && HF.timestamp - Hj.timestamp > WF) && XH(!0)
          }
        };
        const zj = FF => {
            if (FF.removes && FF.removes.length > 0) {
              const jF = FF.adds.length > 0 ? new Set(FF.adds.map((FF => FF.node.id))) : null,
                pF = new Set;
              if (FF.adds.length > 0)
                for (const HF of FF.adds) {
                  const FF = xH.woF(HF.node.id);
                  FF && "IFRAME" === FF.nodeName && pF.add(FF)
                }
              FF.removes.forEach((FF => {
                let {
                  id: HF
                } = FF;
                if (jF && jF.has(HF)) return;
                const oF = ij.getIframeElementById(HF);
                oF && pF.has(oF) ? ij.forgetIframeId(HF) : (null == Wj || Wj(HF), ij.removeIframeById(HF))
              })), null == tj || tj(), ij.cleanupDetachedIframes()
            }
            YH({
              type: tF.IncrementalSnapshot,
              data: HF({
                source: KF.Mutation
              }, FF)
            })
          },
          Cj = FF => YH({
            type: tF.IncrementalSnapshot,
            data: HF({
              source: KF.Scroll
            }, FF)
          }),
          qj = FF => YH({
            type: tF.IncrementalSnapshot,
            data: HF({
              source: KF.CanvasMutation
            }, FF)
          }),
          gj = new IH({
            mutationCb: zj,
            adoptedStyleSheetCb: FF => YH({
              type: tF.IncrementalSnapshot,
              data: HF({
                source: KF.AdoptedStyleSheet
              }, FF)
            }),
            maskAllElementAttributes: OF,
            maskAttributeFn: YF
          }),
          ij = new jH({
            mirror: xH,
            mutationCb: zj,
            stylesheetManager: gj,
            recordCrossOriginIframes: EF,
            wrappedEmit: YH
          });
        for (const HF of UF || []) HF.getMirror && HF.getMirror({
          nodeMirror: xH,
          crossOriginIframeMirror: ij.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: ij.crossOriginIframeStyleMirror
        });
        const lj = new MH,
          sj = null == xF ? void 0 : xF.configured;
        QH = new mH({
          recordCanvas: VF,
          mutationCb: qj,
          win: window,
          blockClass: CF,
          blockSelector: qF,
          mirror: xH,
          sampling: IF.canvas,
          dataURLOptions: rF,
          resolutionScale: TF,
          canvasMasking: xF
        });
        const Zj = new pH({
          mutationCb: zj,
          scrollCb: Cj,
          bypassOptions: {
            blockClass: CF,
            blockSelector: qF,
            maskTextClass: lF,
            maskTextSelector: sF,
            inlineStylesheet: ZF,
            maskInputOptions: NF,
            dataURLOptions: rF,
            maskTextFn: bF,
            maskInputFn: hF,
            maskAllElementAttributes: OF,
            maskAttributeFn: YF,
            recordCanvas: VF,
            canvasMaskingConfigured: sj,
            inlineImages: AF,
            sampling: IF,
            slimDOMOptions: jj,
            iframeManager: ij,
            stylesheetManager: gj,
            canvasManager: QH,
            keepIframeSrcFn: eF,
            processedNodeManager: lj,
            attributeFilter: SF
          },
          mirror: xH
        });
        XH = function() {
          let jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (aF) {
            wF(yF);
            try {
              if (YH({
                  type: tF.Meta,
                  data: {
                    href: window.location.href,
                    width: Zp(),
                    height: sp()
                  }
                }, jF), pF) return;
              null == FF || FF.cancel(), FF = void 0, gj.reset(), Zj.init(), dp.forEach((FF => FF.lock()));
              let HF = null,
                oF = [];
              try {
                HF = function(FF, jF) {
                  const {
                    mirror: pF = new Jj,
                    blockClass: HF = "rr-block",
                    blockSelector: oF = null,
                    maskTextClass: vF = "rr-mask",
                    maskTextSelector: WF = null,
                    inlineStylesheet: tF = !0,
                    inlineImages: KF = !1,
                    recordCanvas: zF = !1,
                    canvasMaskingConfigured: CF,
                    maskAllInputs: qF = !1,
                    maskTextFn: gF,
                    maskInputFn: iF,
                    maskAllElementAttributes: lF = !1,
                    maskAttributeFn: sF,
                    slimDOM: ZF = !1,
                    dataURLOptions: yF,
                    preserveWhiteSpace: JF,
                    onSerialize: RF,
                    onIframeLoad: DF,
                    iframeLoadTimeout: hF,
                    onIframeListenerRegistered: bF,
                    onStylesheetLoad: OF,
                    stylesheetLoadTimeout: YF,
                    keepIframeSrcFn: XF = () => !1,
                    maxDepth: QF,
                    inlineStylesheetBudgetRules: mF
                  } = jF || {}, IF = !0 === qF ? {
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
                  } : !1 === qF ? {
                    password: !0
                  } : qF, MF = Hp(ZF);
                  wF(mF);
                  try {
                    return pp(FF, {
                      doc: FF,
                      mirror: pF,
                      blockClass: HF,
                      blockSelector: oF,
                      maskTextClass: vF,
                      maskTextSelector: WF,
                      skipChild: !1,
                      inlineStylesheet: tF,
                      maskInputOptions: IF,
                      maskTextFn: gF,
                      maskInputFn: iF,
                      maskAllElementAttributes: lF,
                      maskAttributeFn: sF,
                      slimDOMOptions: MF,
                      dataURLOptions: yF,
                      inlineImages: KF,
                      recordCanvas: zF,
                      canvasMaskingConfigured: CF,
                      preserveWhiteSpace: JF,
                      onSerialize: RF,
                      onIframeLoad: DF,
                      iframeLoadTimeout: hF,
                      onIframeListenerRegistered: bF,
                      onStylesheetLoad: OF,
                      stylesheetLoadTimeout: YF,
                      keepIframeSrcFn: XF,
                      newlyAddedElement: !1,
                      maxDepth: QF
                    })
                  } finally {
                    cF()
                  }
                }(document, {
                  mirror: xH,
                  blockClass: CF,
                  blockSelector: qF,
                  maskTextClass: lF,
                  maskTextSelector: sF,
                  inlineStylesheet: ZF,
                  maskAllInputs: NF,
                  inlineStylesheetBudgetRules: yF,
                  maskTextFn: bF,
                  maskInputFn: hF,
                  maskAllElementAttributes: OF,
                  maskAttributeFn: YF,
                  slimDOM: jj,
                  dataURLOptions: rF,
                  recordCanvas: VF,
                  canvasMaskingConfigured: sj,
                  inlineImages: AF,
                  onSerialize(FF) {
                    bp(FF, xH) && ij.addIframe(FF), Op(FF, xH) && gj.trackLinkElement(FF), Yp(FF) && Zj.addShadowRoot(mF.shadowRoot(FF), document)
                  },
                  onIframeLoad(FF, jF) {
                    ij.attachIframe(FF, jF), Zj.observeAttachShadow(FF)
                  },
                  onIframeListenerRegistered(FF, jF) {
                    ij.registerLoadListenerDisposer(FF, jF)
                  },
                  onStylesheetLoad(FF, jF) {
                    gj.attachLinkElement(FF, jF)
                  },
                  keepIframeSrcFn: eF
                })
              } finally {
                oF = Fj()
              }
              if (pF) return;
              if (!HF) return console.warn("Failed to snapshot the document");
              if (YH({
                  type: tF.FullSnapshot,
                  data: {
                    node: HF,
                    initialOffset: lp(window)
                  }
                }, jF), pF) return;
              if (dp.forEach((FF => FF.unlock())), QH.onFullSnapshot(), oF.length) {
                const jF = function(FF, jF, pF) {
                  let HF = !1,
                    oF = null,
                    vF = 0,
                    WF = null;
                  const tF = () => null !== WF || FF.length > vF,
                    KF = () => {
                      const pF = FF[vF];
                      FF[vF] = null, vF += 1, pF && tp((() => {
                        WF = jF.beginDeferredLinkInlining(pF, xH.getId(pF))
                      }))
                    },
                    zF = () => {
                      if (!WF) return;
                      const FF = WF;
                      let jF = !0;
                      tp((() => {
                        jF = FF.advance(200)
                      })), jF && (WF = null)
                    },
                    CF = FF => {
                      if (oF = null, HF) return;
                      let jF = 0;
                      do {
                        try {
                          WF || KF(), zF()
                        } catch (FF) {
                          null == WF || WF.discard(), WF = null, pj(1)
                        }
                        jF += 1
                      } while (!HF && tF() && (FF ? !FF.didTimeout && FF.timeRemaining() > 5 : 10 > jF));
                      HF || (tF() ? oF = aH(CF) : pF())
                    };
                  return oF = aH(CF), {
                    cancel() {
                      HF = !0, null == WF || WF.discard(), WF = null, null == oF || oF.cancel(), oF = null
                    },
                    flush() {
                      if (HF) return;
                      HF = !0, null == oF || oF.cancel(), oF = null;
                      let jF = 0,
                        CF = 0;
                      for (; tF() && 50 > jF;) {
                        WF || KF();
                        const pF = WF;
                        if (pF)
                          if (Math.floor(pF.remainingRules() / 200) + 1 > 50 - jF) pF.discard(), WF = null, CF += 1;
                          else {
                            try {
                              zF()
                            } catch (FF) {
                              null == WF || WF.discard(), WF = null, CF += 1
                            }
                            jF += 1
                          }
                      }
                      if (tF() || CF > 0) {
                        let jF = CF + (null !== WF ? 1 : 0);
                        for (let pF = vF; FF.length > pF; pF++) null !== FF[pF] && (jF += 1);
                        pj(jF), null == WF || WF.discard(), WF = null
                      }
                      pF()
                    }
                  }
                }(oF, gj, (() => {
                  FF === jF && (FF = void 0)
                }));
                FF = jF
              }
              EF && ij.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && gj.adoptStyleSheets(document.adoptedStyleSheets, xH.getId(document))
            } finally {
              cF()
            }
          }
        };
        try {
          const jF = [];
          jF.push(vp("pagehide", (() => {
            try {
              null == FF || FF.flush()
            } catch (jF) {}
            FF = void 0
          }), window));
          for (const FF of ["visibilitychange", "freeze", "resume"]) jF.push(vp(FF, LF, document));
          Wj = FF => {
            const pF = vj.get(FF);
            pF && (pF.forEach((FF => {
              tp(FF);
              const pF = jF.indexOf(FF); - 1 !== pF && jF.splice(pF, 1)
            })), vj.delete(FF))
          }, tj = () => {
            for (const [jF] of vj) {
              const pF = xH.woF(jF);
              if (pF) try {
                pF.contentDocument && pF.contentDocument.defaultView || null == Wj || Wj(jF)
              } catch (FF) {
                null == Wj || Wj(jF)
              } else null == Wj || Wj(jF)
            }
          };
          const vF = FF => {
            var jF;
            return Ep(kp)({
              mutationCb: zj,
              mousemoveCb: (FF, jF) => YH({
                type: tF.IncrementalSnapshot,
                data: {
                  source: jF,
                  positions: FF
                }
              }),
              mouseInteractionCb: FF => YH({
                type: tF.IncrementalSnapshot,
                data: HF({
                  source: KF.MouseInteraction
                }, FF)
              }),
              scrollCb: Cj,
              viewportResizeCb: FF => YH({
                type: tF.IncrementalSnapshot,
                data: HF({
                  source: KF.ViewportResize
                }, FF)
              }),
              inputCb: FF => YH({
                type: tF.IncrementalSnapshot,
                data: HF({
                  source: KF.Input
                }, FF)
              }),
              mediaInteractionCb: FF => YH({
                type: tF.IncrementalSnapshot,
                data: HF({
                  source: KF.MediaInteraction
                }, FF)
              }),
              styleSheetRuleCb: FF => YH({
                type: tF.IncrementalSnapshot,
                data: HF({
                  source: KF.StyleSheetRule
                }, FF)
              }),
              styleDeclarationCb: FF => YH({
                type: tF.IncrementalSnapshot,
                data: HF({
                  source: KF.StyleDeclaration
                }, FF)
              }),
              canvasMutationCb: qj,
              fontCb: FF => YH({
                type: tF.IncrementalSnapshot,
                data: HF({
                  source: KF.Font
                }, FF)
              }),
              selectionCb(FF) {
                YH({
                  type: tF.IncrementalSnapshot,
                  data: HF({
                    source: KF.Selection
                  }, FF)
                })
              },
              customElementCb(FF) {
                YH({
                  type: tF.IncrementalSnapshot,
                  data: HF({
                    source: KF.CustomElement
                  }, FF)
                })
              },
              blockClass: CF,
              ignoreClass: gF,
              ignoreSelector: iF,
              maskTextClass: lF,
              maskTextSelector: sF,
              maskInputOptions: NF,
              inlineStylesheet: ZF,
              sampling: IF,
              recordDOM: aF,
              recordCanvas: VF,
              canvasMaskingConfigured: sj,
              inlineImages: AF,
              userTriggeredOnInput: nF,
              collectFonts: BF,
              doc: FF,
              maskInputFn: hF,
              maskTextFn: bF,
              maskAllElementAttributes: OF,
              maskAttributeFn: YF,
              keepIframeSrcFn: eF,
              blockSelector: qF,
              slimDOMOptions: jj,
              dataURLOptions: rF,
              mirror: xH,
              iframeManager: ij,
              stylesheetManager: gj,
              shadowDomManager: Zj,
              processedNodeManager: lj,
              canvasManager: QH,
              ignoreCSSAttributes: GF,
              attributeFilter: SF,
              plugins: (null == UF || null === (jF = UF.filter((FF => FF.observer))) || void 0 === jF ? void 0 : jF.map((FF => ({
                name: FF.name,
                observer: FF.observer,
                options: FF.options,
                callback: jF => YH({
                  type: tF.Plugin,
                  data: {
                    plugin: FF.name,
                    payload: jF
                  }
                })
              })))) || []
            }, XF)
          };
          ij.addLoadListener((FF => {
            try {
              const pF = xH.getId(FF),
                HF = vF(FF.contentDocument);
              if ("function" == typeof HF && (jF.push(HF), -1 !== pF)) {
                let FF = vj.get(pF);
                FF || (FF = new Set, vj.set(pF, FF)), FF.add(HF)
              }
            } catch (jF) {
              console.warn(jF)
            }
          })), ij.addPageHideListener((FF => {
            const jF = xH.getId(FF);
            null == Wj || Wj(jF), Up(FF)
          }));
          let WF = -1;
          const zF = FF => YH({
              type: tF.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: FF
              }
            }),
            yF = () => {
              var FF, jF, pF, HF;
              const oF = document,
                vF = null !== (FF = null !== (jF = null !== (pF = null !== (HF = oF.fullscreenElement) && void 0 !== HF ? HF : oF.webkitFullscreenElement) && void 0 !== pF ? pF : oF.mozFullScreenElement) && void 0 !== jF ? jF : oF.msFullscreenElement) && void 0 !== FF ? FF : null,
                tF = vF ? xH.getId(vF) : -1;
              tF !== WF && (-1 !== WF && zF({
                id: WF,
                enter: !1
              }), WF = tF, -1 !== tF && zF({
                id: tF,
                enter: !0
              }))
            },
            JF = () => {
              if (pF || oF) return;
              if (oF = !0, XH(), pF) return;
              const FF = vF(document);
              pF ? "function" == typeof FF && Kp([FF]) : ("function" == typeof FF && jF.push(FF), jF.push(vp("fullscreenchange", yF)), jF.push(vp("webkitfullscreenchange", yF)), jF.push(vp("mozfullscreenchange", yF)), jF.push(vp("MSFullscreenChange", yF)), TH = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? JF() : (jF.push(vp("DOMContentLoaded", (() => {
            YH({
              type: tF.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === dF && setTimeout(JF, 0)
          }))), jF.push(vp("load", (() => {
            YH({
              type: tF.Load,
              data: {}
            }), "load" === dF && JF()
          }), window))), () => {
            pF = !0;
            try {
              null == FF || FF.flush()
            } catch (jF) {}
            FF = void 0, Kp(jF), lj.destroy(), ij.removeLoadListener(), ij.destroy(), vj.clear(), Zj.reset(), xH.reset(), TH = !1, Mp = void 0
          }
        } catch (jF) {
          console.warn(jF)
        }
      }
      VH.addCustomEvent = (FF, jF) => {
        if (!TH) throw new Error("please add custom event after start recording");
        YH({
          type: tF.Custom,
          data: {
            tag: FF,
            payload: jF
          }
        })
      }, VH.freezePage = () => {
        dp.forEach((FF => FF.freeze()))
      }, VH.takeFullSnapshot = FF => {
        if (!TH) throw new Error("please take full snapshot after start recording");
        XH(FF)
      }, VH.isRecording = () => TH, VH.mirror = xH, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var EH = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${EH.source}`, "i"), new RegExp(EH.source, "gi"), "0".repeat(32), "0".repeat(16);
      var dH = Object.create(null);

      function nH(FF) {
        return nH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        }, nH(FF)
      }

      function BH(FF, jF, pF) {
        return (jF = function(FF) {
          var jF = function(FF) {
            if ("object" != nH(FF) || !FF) return FF;
            var jF = FF[Symbol.toPrimitive];
            if (void 0 !== jF) {
              var pF = jF.call(FF, "string");
              if ("object" != nH(pF)) return pF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(FF)
          }(FF);
          return "symbol" == nH(jF) ? jF : jF + ""
        }(jF)) in FF ? Object.defineProperty(FF, jF, {
          value: pF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : FF[jF] = pF, FF
      }
      dH.Node = Object.create(null), dH.ShadowRoot = Object.create(null), dH.MutationObserver = Object.create(null), dH.Element = Object.create(null);
      var AH = class {
          constructor(FF) {
            BH(this, "fileName", void 0), BH(this, "functionName", void 0), BH(this, "lineNumber", void 0), BH(this, "columnNumber", void 0), this.fileName = FF.fileName || "", this.functionName = FF.functionName || "", this.lineNumber = FF.lineNumber, this.columnNumber = FF.columnNumber
          }
          toString() {
            const FF = this.lineNumber || "",
              jF = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${FF}:${jF})` : `${this.fileName}:${FF}:${jF}`
          }
        },
        UH = /(^|@)\S+:\d+/,
        eH = /^\s*at .*(\S+:\d+|\(native\))/m,
        GH = /^(eval@)?(\[native code])?$/,
        SH = {
          parse(FF) {
            return FF ? void 0 !== FF.stacktrace || void 0 !== FF["opera#sourceloc"] ? this.parseOpera(FF) : FF.stack && FF.stack.match(eH) ? this.parseV8OrIE(FF) : FF.stack ? this.parseFFOrSafari(FF) : [] : []
          },
          extractLocation(FF) {
            if (-1 === FF.indexOf(":")) return [FF];
            const jF = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(FF.replace(/[()]/g, ""));
            if (!jF) throw new Error(`Cannot parse given url: ${FF}`);
            return [jF[1], jF[2] || void 0, jF[3] || void 0]
          },
          parseV8OrIE(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !!FF.match(eH)
            }), this).map((function(FF) {
              FF.indexOf("(eval ") > -1 && (FF = FF.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let jF = FF.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const pF = jF.match(/ (\((.+):(\d+):(\d+)\)$)/);
              jF = pF ? jF.replace(pF[0], "") : jF;
              const HF = jF.split(/\s+/).slice(1),
                oF = this.extractLocation(pF ? pF[1] : HF.pop());
              return new AH({
                functionName: HF.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(oF[0]) > -1 ? void 0 : oF[0],
                lineNumber: oF[1],
                columnNumber: oF[2]
              })
            }), this)
          },
          parseFFOrSafari(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !FF.match(GH)
            }), this).map((function(FF) {
              if (FF.indexOf(" > eval") > -1 && (FF = FF.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === FF.indexOf("@") && -1 === FF.indexOf(":")) return new AH({
                functionName: FF
              });
              {
                const jF = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  pF = FF.match(jF),
                  HF = pF && pF[1] ? pF[1] : void 0,
                  oF = this.extractLocation(FF.replace(jF, ""));
                return new AH({
                  functionName: HF,
                  fileName: oF[0],
                  lineNumber: oF[1],
                  columnNumber: oF[2]
                })
              }
            }), this)
          },
          parseOpera(FF) {
            return !FF.stacktrace || FF.message.indexOf("\n") > -1 && FF.message.split("\n").length > FF.stacktrace.split("\n").length ? this.parseOpera9(FF) : FF.stack ? this.parseOpera11(FF) : this.parseOpera10(FF)
          },
          parseOpera9(FF) {
            const jF = /Line (\d+).*script (?:in )?(\S+)/i,
              pF = FF.message.split("\n"),
              HF = [];
            for (let oF = 2, vF = pF.length; vF > oF; oF += 2) {
              const FF = jF.exec(pF[oF]);
              FF && HF.push(new AH({
                fileName: FF[2],
                lineNumber: parseFloat(FF[1])
              }))
            }
            return HF
          },
          parseOpera10(FF) {
            const jF = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              pF = FF.stacktrace.split("\n"),
              HF = [];
            for (let oF = 0, vF = pF.length; vF > oF; oF += 2) {
              const FF = jF.exec(pF[oF]);
              FF && HF.push(new AH({
                functionName: FF[3] || void 0,
                fileName: FF[2],
                lineNumber: parseFloat(FF[1])
              }))
            }
            return HF
          },
          parseOpera11(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !!FF.match(UH) && !FF.match(/^Error created at/)
            }), this).map((function(FF) {
              const jF = FF.split("@"),
                pF = this.extractLocation(jF.pop());
              return new AH({
                functionName: (jF.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: pF[0],
                lineNumber: pF[1],
                columnNumber: pF[2]
              })
            }), this)
          }
        };

      function wH(FF) {
        if (!FF || !FF.outerHTML) return "";
        let jF = "";
        for (; FF.parentElement;) {
          let pF = FF.localName;
          if (!pF) break;
          pF = pF.toLowerCase();
          const HF = FF.parentElement,
            oF = [];
          if (HF.children && HF.children.length > 0)
            for (let FF = 0; HF.children.length > FF; FF++) {
              const jF = HF.children[FF];
              jF.localName && jF.localName.toLowerCase && jF.localName.toLowerCase() === pF && oF.push(jF)
            }
          oF.length > 1 && (pF += `:eq(${oF.indexOf(FF)})`), jF = pF + (jF ? ">" + jF : ""), FF = HF
        }
        return jF
      }

      function cH(FF) {
        return Array.isArray(FF)
      }

      function uH(FF) {
        return "object" == typeof FF && null !== FF && !cH(FF)
      }

      function rH(FF, jF) {
        if (0 === jF) return !0;
        const pF = Object.keys(FF);
        for (const HF of pF)
          if (uH(FF[HF]) && rH(FF[HF], jF - 1)) return !0;
        return !1
      }

      function kH(FF, jF) {
        const pF = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(pF, jF);
        const HF = [],
          oF = [];
        return JSON.stringify(FF, (function(FF, jF) {
          if (HF.length > 0) {
            const pF = HF.indexOf(this);
            ~pF ? HF.splice(pF + 1) : HF.push(this), ~pF ? oF.splice(pF, 1 / 0, FF) : oF.push(FF), ~HF.indexOf(jF) && (jF = HF[0] === jF ? "[Circular ~]" : "[Circular ~." + oF.slice(0, HF.indexOf(jF)).join(".") + "]")
          } else HF.push(jF);
          if (null === jF) return jF;
          if (void 0 === jF) return "undefined";
          if (uH(vF = jF) && Object.keys(vF).length > pF.numOfKeysLimit || "function" == typeof vF || uH(vF) && rH(vF, pF.depthOfLimit)) return function(FF) {
            let jF = FF.toString();
            return pF.stringLengthLimit && jF.length > pF.stringLengthLimit && (jF = `${jF.slice(0,pF.stringLengthLimit)}...`), jF
          }(jF);
          var vF;
          if ("bigint" == typeof jF) return jF.toString() + "n";
          if (jF instanceof Event) {
            const FF = {};
            for (const pF in jF) {
              const HF = jF[pF];
              FF[pF] = cH(HF) ? wH(HF.length ? HF[0] : null) : HF
            }
            return FF
          }
          return jF instanceof Node ? jF instanceof HTMLElement ? jF ? jF.outerHTML : "" : jF.nodeName : jF instanceof Error ? jF.stack ? jF.stack + "\nEnd of stack for Error object" : jF.name + ": " + jF.message : jF
        }))
      }
      var PH = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function NH(FF, jF, pF) {
        const HF = pF ? Object.assign({}, PH, pF) : PH,
          oF = HF.logger;
        if (!oF) return () => {};
        let vF;
        vF = "string" == typeof oF ? jF[oF] : oF;
        let WF = 0,
          tF = !1,
          KF = !0;
        const zF = [];
        if (HF.level.includes("error")) {
          const pF = jF => {
            const pF = jF.message;
            FF({
              level: "error",
              trace: SH.parse(jF.error).map((FF => FF.toString())),
              payload: [kH(pF, HF.stringifyOptions)]
            })
          };
          jF.addEventListener("error", pF), zF.push((() => {
            jF.removeEventListener("error", pF)
          }));
          const oF = jF => {
            let pF, oF;
            jF.reason instanceof Error ? (pF = jF.reason, oF = [kH(`Uncaught (in promise) ${pF.name}: ${pF.message}`, HF.stringifyOptions)]) : (pF = new Error, oF = [kH("Uncaught (in promise)", HF.stringifyOptions), kH(jF.reason, HF.stringifyOptions)]), FF({
              level: "error",
              trace: SH.parse(pF).map((FF => FF.toString())),
              payload: oF
            })
          };
          jF.addEventListener("unhandledrejection", oF), zF.push((() => {
            jF.removeEventListener("unhandledrejection", oF)
          }))
        }
        for (const qF of HF.level) zF.push(CF(vF, qF));
        return () => {
          KF = !1, zF.forEach((FF => FF()))
        };

        function CF(jF, pF) {
          return jF[pF] ? function(oF, vF) {
            try {
              if (!(vF in oF)) return () => {};
              const zF = oF[vF],
                CF = {
                  next: zF
                },
                qF = (oF => function() {
                  for (var vF = arguments.length, zF = new Array(vF), CF = 0; CF < vF; CF++) zF[CF] = arguments[CF];
                  if (oF.apply(jF, zF), KF && !("assert" === pF && zF[0] || tF)) {
                    tF = !0;
                    try {
                      const jF = SH.parse(new Error).map((FF => FF.toString())).splice(1),
                        oF = ("assert" === pF ? zF.slice(1) : zF).map((FF => kH(FF, HF.stringifyOptions)));
                      WF++, HF.lengthThreshold > WF ? FF({
                        level: pF,
                        trace: jF,
                        payload: oF
                      }) : WF === HF.lengthThreshold && FF({
                        level: "warn",
                        trace: [],
                        payload: [kH("The number of log records reached the threshold.")]
                      })
                    } catch (FF) {
                      oF.apply(jF, ["rrweb logger error:", FF, ...zF])
                    } finally {
                      tF = !1
                    }
                  }
                })((function() {
                  for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
                  return CF.next.apply(this, jF)
                }));
              return "function" == typeof qF && (qF.prototype = qF.prototype || {}, Object.defineProperties(qF, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: zF
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: CF
                }
              })), oF[vF] = qF, () => {
                if (oF[vF] === qF) return void(oF[vF] = CF.next);
                const FF = FF => {
                  var jF;
                  return "function" == typeof FF ? null !== (jF = FF.__rrweb_layer__) && void 0 !== jF ? jF : FF.__posthog_layer__ : void 0
                };
                let jF = oF[vF],
                  pF = FF(jF);
                for (; pF;) {
                  if (pF.next === qF) return void(pF.next = CF.next);
                  jF = pF.next, pF = FF(jF)
                }
              }
            } catch (FF) {
              return () => {}
            }
          }(jF, pF) : () => {}
        }
      }
      const Fo = "u" > typeof window ? window : void 0,
        jo = "u" > typeof globalThis ? globalThis : Fo,
        po = null == jo ? void 0 : jo.document,
        Ho = null == jo ? void 0 : jo.location;
      null != jo && jo.XMLHttpRequest && new jo.XMLHttpRequest;
      const oo = "undefined" != typeof globalThis ? globalThis : Fo;
      oo && "undefined" == typeof self && (oo.self = oo), oo && "undefined" == typeof File && (oo.File = function() {});
      const vo = null != Fo ? Fo : {},
        Wo = Object.prototype,
        to = Wo.hasOwnProperty,
        Ko = Wo.toString,
        zo = Array.isArray || function(FF) {
          return "[object Array]" === Ko.call(FF)
        },
        Co = FF => "function" == typeof FF,
        qo = FF => FF === Object(FF) && !zo(FF),
        go = FF => void 0 === FF,
        io = FF => "[object String]" == Ko.call(FF),
        so = FF => null === FF,
        Zo = FF => go(FF) || so(FF),
        yo = FF => "[object Number]" == Ko.call(FF) && FF == FF,
        Jo = FF => "[object Boolean]" === Ko.call(FF),
        Ro = FF => FF instanceof FormData;

      function Do(FF, jF, pF, HF, oF) {
        return jF > pF && (HF.warn("min cannot be greater than max."), jF = pF), yo(FF) ? FF > pF ? (HF.warn(" cannot be  greater than max: " + pF + ". Using max value instead."), pF) : jF > FF ? (HF.warn(" cannot be less than min: " + jF + ". Using min value instead."), jF) : FF : (HF.warn(" must be a number. using max or fallback. max: " + pF + ", fallback: " + oF), Do(null != oF ? oF : pF, jF, pF, HF))
      }
      var ho = class {
        constructor(FF) {
          this.C = {}, this.I = FF.I, this.R = Do(FF.bucketSize, 0, 100, FF.A), this.$ = Do(FF.refillRate, 0, this.R, FF.A), this.O = Do(FF.refillInterval, 0, 864e5, FF.A)
        }
        F(FF, jF) {
          const pF = Math.floor((jF - FF.lastAccess) / this.O);
          pF > 0 && (FF.tokens = Math.min(FF.tokens + pF * this.$, this.R), FF.lastAccess = FF.lastAccess + pF * this.O)
        }
        consumeRateLimit(FF) {
          var jF;
          const pF = Date.now(),
            HF = String(FF);
          let oF = this.C[HF];
          return oF ? this.F(oF, pF) : (oF = {
            tokens: this.R,
            lastAccess: pF
          }, this.C[HF] = oF), 0 === oF.tokens || (oF.tokens--, 0 === oF.tokens && (null === (jF = this.I) || void 0 === jF || jF.call(this, FF)), 0 === oF.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function bo(FF) {
        return FF ? FF.split("#")[0] : FF
      }
      const Oo = "NativeGzipValidationError";
      let Yo;
      const Xo = FF => {
          throw function(FF, jF) {
            const pF = new Error(jF);
            try {
              Object.defineProperty(pF, "name", {
                value: FF,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (FF) {}
            return pF
          }(Oo, `Native gzip produced invalid output: ${FF}`)
        },
        Qo = (mo = vF((function*(FF, jF) {
          18 > FF.size && Xo("too-short");
          const pF = new Uint8Array(yield FF.slice(0, 10).arrayBuffer());
          var HF;
          (2 > (HF = pF).length || 31 !== HF[0] || 139 !== HF[1] || 8 !== pF[2]) && Xo("invalid-header");
          const oF = new DataView(yield FF.slice(FF.size - 8).arrayBuffer());
          oF.getUint32(0, !0) !== (FF => {
            const jF = (() => {
              if (Yo) return Yo;
              Yo = [];
              for (let FF = 0; 256 > FF; FF++) {
                let jF = FF;
                for (let FF = 0; 8 > FF; FF++) jF = 1 & jF ? 3988292384 ^ jF >>> 1 : jF >>> 1;
                Yo[FF] = jF >>> 0
              }
              return Yo
            })();
            let pF = 4294967295;
            for (let HF = 0; FF.length > HF; HF++) pF = jF[255 & (pF ^ FF[HF])] ^ pF >>> 8;
            return (4294967295 ^ pF) >>> 0
          })(jF) && Xo("invalid-crc");
          const vF = jF.length >>> 0;
          oF.getUint32(4, !0) !== vF && Xo("invalid-size")
        })), function(FF, jF) {
          return mo.apply(this, arguments)
        });
      var mo;

      function Io() {
        return Io = vF((function*(FF) {
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            pF = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const jF = (new TextEncoder).encode(FF),
              pF = new globalThis.CompressionStream("gzip"),
              oF = pF.writable.getWriter(),
              WF = oF.write(jF).then((() => oF.close())).catch((HF = vF((function*(FF) {
                try {
                  yield oF.abort(FF)
                } catch (FF) {}
                throw FF
              })), function(FF) {
                return HF.apply(this, arguments)
              })),
              tF = new Response(pF.readable).blob(),
              [KF] = yield Promise.all([tF, WF]);
            return yield Qo(KF, jF), KF
          } catch (FF) {
            if (null == pF ? void 0 : pF.rethrow) throw FF;
            return jF && console.error("Failed to gzip compress data", FF), null
          }
          var HF
        })), Io.apply(this, arguments)
      }
      const Mo = "0.9.4",
        To = {
          DEBUG: !1,
          LIB_VERSION: Mo,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Mo
        },
        Lo = function(FF) {
          let {
            debugEnabled: jF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const pF = {
            N(pF) {
              let HF;
              try {
                HF = typeof window > "u" ? void 0 : window
              } catch (FF) {
                return
              }
              for (var oF = arguments.length, vF = new Array(oF > 1 ? oF - 1 : 0), WF = 1; WF < oF; WF++) vF[WF - 1] = arguments[WF];
              HF && (To.DEBUG || HF.POSTHOG_DEBUG || jF) && !go(HF.console) && HF.console && ("__rrweb_original__" in HF.console[pF] ? HF.console[pF].__rrweb_original__ : HF.console[pF])(FF, ...vF)
            },
            debug() {
              for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
              pF.N("debug", ...jF)
            },
            info() {
              for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
              pF.N("log", ...jF)
            },
            warn() {
              for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
              pF.N("warn", ...jF)
            },
            error() {
              for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
              pF.N("error", ...jF)
            },
            critical() {
              for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
              console.error(FF, ...pF)
            },
            uninitializedWarning(FF) {
              pF.error(`You must initialize PostHog before calling ${FF}`)
            },
            createLogger: (jF, pF) => Lo(`${FF} ${jF}`, pF)
          };
          return pF
        },
        xo = Lo("[PostHog.js]"),
        fo = xo.createLogger;

      function ao(FF, jF) {
        if (!Zo(FF))
          if (zo(FF)) FF.forEach(jF);
          else if (Ro(FF)) FF.forEach(((FF, pF) => jF(FF, pF)));
        else
          for (const pF in FF) to.call(FF, pF) && jF(FF[pF], pF)
      }

      function Vo(FF, jF, pF, HF) {
        const {
          capture: oF = !1,
          passive: vF = !0
        } = null != HF ? HF : {};
        null == FF || FF.addEventListener(jF, pF, {
          capture: oF,
          passive: vF
        })
      }
      const Eo = ["localhost", "127.0.0.1"],
        no = FF => {
          const jF = null == po ? void 0 : po.createElement("a");
          return go(jF) ? null : (jF.href = FF, jF)
        },
        Bo = () => {},
        Ao = FF => {
          var jF;
          if (Co(FF)) return null !== (jF = FF.__posthog_layer__) && void 0 !== jF ? jF : FF.__rrweb_layer__
        };

      function Uo(FF, jF, pF) {
        try {
          if (!(jF in FF)) return Bo;
          const HF = {
              next: FF[jF]
            },
            oF = pF((function() {
              for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
              return HF.next.apply(this, jF)
            }));
          return Co(oF) && (oF.prototype = oF.prototype || {}, Object.defineProperties(oF, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: HF
            }
          })), FF[jF] = oF, () => {
            if (FF[jF] === oF) return void(FF[jF] = HF.next);
            let pF = FF[jF],
              vF = Ao(pF);
            for (; vF;) {
              if (vF.next === oF) return void(vF.next = HF.next);
              pF = vF.next, vF = Ao(pF)
            }
          }
        } catch (FF) {
          return Bo
        }
      }

      function eo(FF, jF) {
        var pF;
        const HF = function(FF) {
            try {
              return "string" == typeof FF ? new URL(FF).hostname : "url" in FF ? new URL(FF.url).hostname : FF.hostname
            } catch (FF) {
              return null
            }
          }(FF),
          oF = {
            hostname: HF,
            isHostDenied: !1
          };
        if (!(null === (pF = jF.payloadHostDenyList) || void 0 === pF ? void 0 : pF.length) || !(null == HF ? void 0 : HF.trim().length)) return oF;
        for (const vF of jF.payloadHostDenyList)
          if (HF.endsWith(vF)) return {
            hostname: HF,
            isHostDenied: !0
          };
        return oF
      }

      function Go(FF) {
        var jF;
        const pF = null == Fo || null === (jF = Fo.location) || void 0 === jF ? void 0 : jF.href;
        return go(pF) ? void 0 : function(FF, jF) {
          var pF;
          const HF = null == FF || null === (pF = FF.config) || void 0 === pF ? void 0 : pF.get_current_url;
          if (!Co(HF)) return jF;
          try {
            const FF = HF(jF);
            return io(FF) && FF ? FF : jF
          } catch (FF) {
            return xo.error("Error in get_current_url, falling back to window.location.href", FF), jF
          }
        }(FF, pF)
      }
      const So = "$stored_person_properties",
        wo = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        co = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        uo = [16, 15, 14, 13],
        ro = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        ko = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Po = /[0-9A-Za-z_]/;

      function No(FF) {
        let jF = 0,
          pF = !1;
        for (let HF = FF.length - 1; HF >= 0; HF--) {
          let oF = FF.charCodeAt(HF) - 48;
          pF && (oF *= 2, oF > 9 && (oF -= 9)), jF += oF, pF = !pF
        }
        return jF % 10 == 0
      }
      const Fv = 1e6;

      function jv(FF) {
        var jF;
        return Math.min(Fv, null !== (jF = FF.payloadSizeLimitBytes) && void 0 !== jF ? jF : Fv)
      }
      const pv = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: FF => FF,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Fv,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Hv = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        ov = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        vv = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Wv = FF => {
          Zo(FF) || ao(Object.keys(FF), (jF => {
            (FF => {
              const jF = FF.toLowerCase();
              return Hv.includes(jF) || vv.some((FF => jF.includes(FF)))
            })(jF) && (FF[jF] = "redacted")
          }))
        },
        tv = ["/s/", "/e/", "/i/"];

      function Kv(FF, jF, pF, HF) {
        if (Zo(FF)) return FF;
        let oF = (null == jF ? void 0 : jF["content-length"]) || function(FF) {
          return new Blob([FF]).size
        }(FF);
        return io(oF) && (oF = parseInt(oF)), oF > pF ? `[SessionRecording] ${HF} body too large to record (${oF} bytes)` : FF
      }

      function zv(FF, jF) {
        if (Zo(FF)) return FF;
        let pF = FF;
        return function(FF) {
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Zo(FF)) return !1;
          if (io(FF)) {
            if (FF = FF.trim(), jF ? wo.test((FF || "").replace(/[- ]/g, "")) : function(FF) {
                let jF;
                for (co.lastIndex = 0; jF = co.exec(FF);) {
                  const FF = jF[2];
                  if (!FF) continue;
                  const pF = FF.replace(/[- ]/g, "");
                  for (let jF = 0; pF.length > jF; jF++)
                    for (const FF of uo) {
                      const HF = jF + FF;
                      if (pF.length >= HF) {
                        const FF = pF.slice(jF, HF);
                        if (wo.test(FF) && No(FF)) return !0
                      }
                    }
                }
                return !1
              }(FF)) return !1;
            if (jF ? ro.test(FF) : function(FF) {
                let jF;
                for (ko.lastIndex = 0; jF = ko.exec(FF);) {
                  const FF = jF[1],
                    pF = jF[3];
                  if (!(FF && pF && Po.test(FF) && Po.test(pF))) return !0
                }
                return !1
              }(FF)) return !1
          }
          return !0
        }(pF, !1) || (pF = "[SessionRecording] " + jF + " body redacted"), ao(ov, (FF => {
          (null == pF ? void 0 : pF.length) && -1 !== (null == pF ? void 0 : pF.indexOf(FF)) && (pF = "[SessionRecording] " + jF + " body redacted as might contain: " + FF)
        })), pF
      }
      const Cv = new WeakSet,
        qv = fo("[Recorder]"),
        gv = FF => "navigation" === FF.entryType,
        iv = FF => "resource" === FF.entryType,
        lv = () => {};

      function sv(FF, jF) {
        var pF;
        return gv(jF) && "complete" === (null === (pF = FF.document) || void 0 === pF ? void 0 : pF.readyState) && jF.loadEventEnd > 0
      }

      function Zv(FF, jF) {
        return jF.recordInitialRequests ? FF.performance.getEntries().filter((pF => sv(FF, pF) || iv(pF) && jF.initiatorTypes.includes(pF.initiatorType))) : jF.performanceEntryTypeToObserve.includes("navigation") ? function(FF) {
          var jF;
          return "complete" !== (null === (jF = FF.document) || void 0 === jF ? void 0 : jF.readyState) ? [] : FF.performance.getEntriesByType("navigation").filter((jF => sv(FF, jF)))
        }(FF) : []
      }

      function yv(FF, jF) {
        return !!jF && (Jo(jF) || jF[FF])
      }

      function Jv(FF) {
        if ("undefined" == typeof Request) return !1;
        if (FF instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(FF)
        } catch (FF) {
          return !1
        }
      }
      const Rv = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Dv(FF) {
        let {
          type: jF,
          recordBody: pF,
          headers: HF,
          url: oF
        } = FF;

        function vF(FF) {
          const jF = Object.keys(HF).find((FF => "content-type" === FF.toLowerCase())),
            pF = jF && HF[jF];
          return FF.some((FF => null == pF ? void 0 : pF.toLowerCase().includes(FF)))
        }
        if (!pF) return !1;
        if (function FF(jF) {
            try {
              return "string" == typeof jF ? jF.startsWith("blob:") : jF instanceof URL ? "blob:" === jF.protocol : !!Jv(jF) && FF(jF.url)
            } catch (FF) {
              return !1
            }
          }(oF)) return !1;
        if (vF(Rv)) return !1;
        if (Jo(pF)) return !0;
        if (zo(pF)) return vF(pF);
        const WF = pF[jF];
        return Jo(WF) ? WF : vF(WF)
      }

      function hv(FF, jF, pF, HF, oF) {
        return bv.apply(this, arguments)
      }

      function bv() {
        return bv = vF((function*(FF, jF, pF, HF, oF) {
          let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (vF > 10) return qv.warn("Failed to get performance entry for request", {
            url: pF,
            initiatorType: jF
          }), null;
          const WF = function(FF, jF) {
            for (let pF = FF.length - 1; pF >= 0; pF -= 1)
              if (jF(FF[pF])) return FF[pF]
          }(FF.performance.getEntriesByName(pF), (FF => iv(FF) && FF.initiatorType === jF && (go(HF) || FF.startTime >= HF) && (go(oF) || oF >= FF.startTime)));
          return WF || (yield new Promise((FF => setTimeout(FF, 50 * vF))), hv(FF, jF, pF, HF, oF, vF + 1))
        })), bv.apply(this, arguments)
      }

      function Ov(FF) {
        let {
          body: jF,
          options: pF,
          url: HF
        } = FF;
        if (Zo(jF)) return null;
        const {
          hostname: oF,
          isHostDenied: vF
        } = eo(HF, pF);
        if (vF) return oF + " is in deny list";
        if (io(jF)) return jF;
        if ((FF => "u" > typeof Document && FF instanceof Document)(jF)) return jF.textContent;
        if (Ro(jF)) return function(FF) {
          let jF, pF, HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const oF = [];
          return ao(FF, (function(FF, HF) {
            go(FF) || go(HF) || "undefined" === HF || (jF = encodeURIComponent((FF => FF instanceof File)(FF) ? FF.name : FF.toString()), pF = encodeURIComponent(HF), oF[oF.length] = pF + "=" + jF)
          })), oF.join(HF)
        }(jF);
        if (qo(jF)) try {
          return JSON.stringify(jF)
        } catch (jF) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(jF)
      }

      function Yv(FF, jF) {
        let {
          entry: pF,
          method: oF,
          status: vF,
          networkRequest: WF,
          isInitial: tF,
          start: KF,
          end: zF,
          url: CF,
          initiatorType: qF
        } = jF;
        KF = pF ? pF.startTime : KF, zF = pF ? pF.responseEnd : zF;
        const gF = Math.floor(Date.now() - FF.performance.now()),
          iF = Math.floor(gF + (KF || 0)),
          lF = [HF(HF({}, pF ? JSON.parse(JSON.stringify(pF.toJSON())) : {
            name: CF
          }), {}, {
            startTime: go(KF) ? void 0 : Math.round(KF),
            endTime: go(zF) ? void 0 : Math.round(zF),
            timeOrigin: gF,
            timestamp: iF,
            method: oF,
            initiatorType: qF || (pF ? pF.initiatorType : void 0),
            status: vF,
            requestHeaders: WF.requestHeaders,
            requestBody: WF.requestBody,
            responseHeaders: WF.responseHeaders,
            responseBody: WF.responseBody,
            isInitial: tF
          })];
        if ((FF => !so(FF) && ("navigation" === FF.entryType || "resource" === FF.entryType))(pF))
          for (const HF of pF.serverTiming || []) lF.push({
            timeOrigin: gF,
            timestamp: iF,
            startTime: Math.round(pF.startTime),
            name: HF.name,
            duration: HF.duration,
            entryType: "serverTiming"
          });
        return lF
      }
      const Xv = ["video/", "audio/"];

      function Qv(FF) {
        return qo(FF) && Co(FF.getReader) && Co(FF.tee)
      }
      const mv = "[SessionReplay] Timeout while trying to read body",
        Iv = "[SessionReplay] Failed to read body";

      function Mv(FF) {
        return `${Iv}: ${FF}`
      }

      function Tv(FF) {
        return `[SessionReplay] Body too large to record (> ${FF} bytes)`
      }

      function Lv(FF, jF) {
        if (!jF.streamNetworkBody) return function(FF) {
          return new Promise((jF => {
            const pF = setTimeout((() => jF(mv)), 500);
            try {
              FF.clone().text().then((FF => jF(FF)), (FF => jF(Mv(FF)))).finally((() => clearTimeout(pF)))
            } catch (FF) {
              clearTimeout(pF), jF(Iv)
            }
          }))
        }(FF);
        const pF = jv(jF);
        return function(FF, jF) {
          try {
            var pF, HF;
            const oF = null === (pF = FF.headers) || void 0 === pF || null === (HF = pF.get) || void 0 === HF ? void 0 : HF.call(pF, "content-length");
            if (!oF) return !1;
            const vF = parseInt(oF, 10);
            return Number.isFinite(vF) && vF > jF
          } catch (FF) {
            return !1
          }
        }(FF, pF) ? Promise.resolve(Tv(pF)) : function(FF, jF) {
          return new Promise((pF => {
            let HF, oF = !1;

            function vF() {
              try {
                null == HF || HF.cancel().catch((() => {}))
              } catch (FF) {}
            }

            function WF(FF) {
              oF || (oF = !0, clearTimeout(tF), vF(), pF(FF))
            }
            const tF = setTimeout((() => WF(mv)), 500);
            let KF;
            try {
              KF = FF.clone()
            } catch (FF) {
              return void WF(Iv)
            }
            const zF = KF.body;
            if (!Qv(zF) || "undefined" == typeof TextDecoder) {
              try {
                KF.text().then((FF => WF(FF)), (FF => WF(Mv(FF))))
              } catch (FF) {
                WF(Iv)
              }
              return
            }
            try {
              HF = zF.getReader()
            } catch (FF) {
              return void WF(Iv)
            }
            const CF = [];
            let qF = 0;
            ! function FF() {
              HF.read().then((pF => {
                let {
                  done: HF,
                  value: tF
                } = pF;
                if (oF) vF();
                else if (HF) WF((new TextDecoder).decode(function(FF, jF) {
                  const pF = new Uint8Array(jF);
                  let HF = 0;
                  for (const oF of FF) pF.set(oF, HF), HF += oF.byteLength;
                  return pF
                }(CF, qF)));
                else {
                  if (tF) {
                    if (qF + tF.byteLength > jF) return void WF(Tv(jF));
                    qF += tF.byteLength, CF.push(tF)
                  }
                  FF()
                }
              }), (FF => WF(Mv(FF))))
            }()
          }))
        }(FF, pF)
      }

      function xv(FF) {
        return fv.apply(this, arguments)
      }

      function fv() {
        return (fv = vF((function*(FF) {
          let {
            r: jF,
            options: pF,
            url: HF
          } = FF;
          const {
            hostname: oF,
            isHostDenied: vF
          } = eo(HF, pF);
          return vF ? Promise.resolve(oF + " is in deny list") : Lv(jF, pF)
        }))).apply(this, arguments)
      }

      function av(FF) {
        return Vv.apply(this, arguments)
      }

      function Vv() {
        return (Vv = vF((function*(FF) {
          let {
            r: jF,
            options: pF,
            url: HF
          } = FF;
          const oF = function(FF) {
            let {
              r: jF,
              options: pF,
              url: HF
            } = FF;
            var oF;
            if ("chunked" === jF.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const vF = null === (oF = jF.headers.get("Content-Type")) || void 0 === oF ? void 0 : oF.toLowerCase(),
              WF = Xv.some((FF => null == vF ? void 0 : vF.startsWith(FF)));
            if (vF && WF) return `Content-Type ${vF} is not supported`;
            const {
              hostname: tF,
              isHostDenied: KF
            } = eo(HF, pF);
            return KF ? tF + " is in deny list" : null
          }({
            r: jF,
            options: pF,
            url: HF
          });
          return so(oF) ? Lv(jF, pF) : Promise.resolve(oF)
        }))).apply(this, arguments)
      }
      let Ev = null;

      function dv(FF, jF, pF) {
        if (!("performance" in jF)) return () => {};
        if (Ev) return qv.warn("Network observer already initialised, doing nothing"), () => {};
        const oF = pF ? Object.assign({}, pv, pF) : pv;
        let WF = !0,
          tF = !1;
        const KF = jF => {
            if (!WF) return;
            const pF = [];
            let vF = !1;
            jF.requests.forEach((FF => {
              const jF = "serverTiming" === FF.entryType;
              if (jF && vF) return;
              let HF;
              try {
                HF = oF.maskRequestFn(FF)
              } catch (FF) {
                return tF || (tF = !0, qv.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(jF || (vF = !0))
              }
              jF || (vF = !HF || (FF => !!FF && Cv.has(FF))(HF)), HF && pF.push(HF)
            })), pF.length > 0 && FF(HF(HF({}, jF), {}, {
              requests: pF
            }))
          },
          zF = function(FF, jF, pF) {
            try {
              FF({
                requests: Zv(jF, pF).flatMap((FF => Yv(jF, {
                  entry: FF,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (FF) {
              qv.error("Failed to capture initial performance entries for network capture", FF)
            }
            const HF = jF.PerformanceObserver,
              oF = null == HF ? void 0 : HF.supportedEntryTypes;
            if (!HF || !zo(oF)) return;
            const vF = oF.filter((FF => pF.performanceEntryTypeToObserve.includes(FF)));
            if (!vF.length) return;
            const WF = new HF((HF => {
              FF({
                requests: HF.getEntries().filter((FF => gv(FF) || iv(FF) && pF.initiatorTypes.includes(FF.initiatorType) && (FF => !pF.recordBody && !pF.recordHeaders || "xmlhttprequest" !== FF.initiatorType && "fetch" !== FF.initiatorType)(FF))).flatMap((FF => Yv(jF, {
                  entry: FF,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return WF.observe({
              entryTypes: vF
            }), () => {
              WF.disconnect()
            }
          }(KF, jF, oF),
          CF = oF.recordHeaders || oF.recordBody;
        if (!zF && !CF) return WF = !1, lv;
        let qF = () => {},
          gF = () => {};
        return CF && (qF = function(FF, jF, pF) {
          if (!pF.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const HF = yv("request", pF.recordHeaders),
            oF = yv("response", pF.recordHeaders),
            vF = Uo(jF.XMLHttpRequest.prototype, "open", (vF => function(WF, tF) {
              let KF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                zF = arguments.length > 3 ? arguments[3] : void 0,
                CF = arguments.length > 4 ? arguments[4] : void 0;
              const qF = this;
              try {
                const vF = new Request(tF),
                  KF = {};
                let zF, CF;
                const gF = {},
                  iF = qF.setRequestHeader.bind(qF);
                qF.setRequestHeader = (FF, jF) => (gF[FF] = jF, iF(FF, jF)), HF && (KF.requestHeaders = gF);
                const lF = qF.send.bind(qF);
                qF.send = FF => (Dv({
                  type: "request",
                  headers: gF,
                  url: tF,
                  recordBody: pF.recordBody
                }) && (KF.requestBody = Ov({
                  body: FF,
                  options: pF,
                  url: tF
                })), zF = jF.performance.now(), lF(FF));
                const sF = () => {
                    qF.removeEventListener("readystatechange", ZF), qF.removeEventListener("error", sF), qF.removeEventListener("abort", sF), qF.removeEventListener("timeout", sF)
                  },
                  ZF = () => {
                    if (qF.readyState !== qF.DONE) return;
                    sF(), CF = jF.performance.now();
                    const HF = {};
                    qF.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((FF => {
                      const jF = FF.split(": "),
                        pF = jF.shift(),
                        oF = jF.join(": ");
                      pF && (HF[pF] = oF)
                    })), oF && (KF.responseHeaders = HF), Dv({
                      type: "response",
                      headers: HF,
                      url: tF,
                      recordBody: pF.recordBody
                    }) && (KF.responseBody = Ov({
                      body: qF.response,
                      options: pF,
                      url: tF
                    })), hv(jF, "xmlhttprequest", vF.url, zF, CF).then((pF => {
                      FF({
                        requests: Yv(jF, {
                          entry: pF,
                          method: WF,
                          status: null == qF ? void 0 : qF.status,
                          networkRequest: KF,
                          start: zF,
                          end: CF,
                          url: tF.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                qF.addEventListener("readystatechange", ZF), qF.addEventListener("error", sF), qF.addEventListener("abort", sF), qF.addEventListener("timeout", sF)
              } catch (FF) {
                qv.error("Failed to instrument XHR for network capture", FF)
              }
              vF.call(qF, WF, tF.toString(), KF, zF, CF)
            }));
          return () => {
            vF()
          }
        }(KF, jF, oF), gF = !0 === oF.captureFetchSynchronously ? function(FF, jF, pF) {
          if (!pF.initiatorTypes.includes("fetch")) return () => {};
          const HF = yv("request", pF.recordHeaders),
            oF = yv("response", pF.recordHeaders),
            WF = Uo(jF, "fetch", (WF => function(tF, KF) {
              let zF;
              try {
                zF = new Request(tF, KF)
              } catch (FF) {
                qv.error("Failed to instrument fetch for network capture", FF);
                try {
                  return Promise.resolve(WF(tF, KF))
                } catch (FF) {
                  return new Promise(((pF, HF) => HF(FF)))
                }
              }
              const CF = {};
              let qF, gF;
              const iF = vF((function*() {
                  try {
                    const FF = {};
                    zF.headers.forEach(((jF, pF) => {
                      FF[pF] = jF
                    })), HF && (CF.requestHeaders = FF), !Qv(null == KF ? void 0 : KF.body) && Dv({
                      type: "request",
                      headers: FF,
                      url: tF,
                      recordBody: pF.recordBody
                    }) && (CF.requestBody = yield xv({
                      r: zF,
                      options: pF,
                      url: tF
                    }))
                  } catch (FF) {
                    qv.error("Failed to record fetch request for network capture", FF)
                  }
                }))(),
                lF = (sF = vF((function*(FF) {
                  try {
                    const jF = {};
                    FF.headers.forEach(((FF, pF) => {
                      jF[pF] = FF
                    })), oF && (CF.responseHeaders = jF), Dv({
                      type: "response",
                      headers: jF,
                      url: tF,
                      recordBody: pF.recordBody
                    }) && (CF.responseBody = yield av({
                      r: FF,
                      options: pF,
                      url: tF
                    }))
                  } catch (FF) {
                    qv.error("Failed to record fetch response for network capture", FF)
                  }
                })), function(FF) {
                  return sF.apply(this, arguments)
                });
              var sF;
              try {
                qF = jF.performance.now()
              } catch (FF) {}
              let ZF;
              try {
                ZF = Jv(tF) ? WF(zF) : WF(tF, KF)
              } catch (FF) {
                ZF = new Promise(((pF, HF) => HF(FF)))
              }
              const yF = Promise.resolve(ZF).then((FF => {
                try {
                  gF = jF.performance.now()
                } catch (FF) {}
                return {
                  status: "fulfilled",
                  response: FF
                }
              }), (FF => ({
                status: "rejected",
                error: FF
              })));
              return vF((function*() {
                let pF;
                try {
                  yield iF;
                  const FF = yield yF;
                  if ("rejected" === FF.status) throw FF.error;
                  return pF = FF.response, yield lF(pF), pF
                } finally {
                  (HF = pF, hv(jF, "fetch", zF.url, qF, gF).then((pF => {
                    FF({
                      requests: Yv(jF, {
                        entry: pF,
                        method: zF.method,
                        status: null == HF ? void 0 : HF.status,
                        networkRequest: CF,
                        start: qF,
                        end: gF,
                        url: zF.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var HF
              }))()
            }));
          return () => {
            WF()
          }
        }(KF, jF, oF) : function(FF, jF, pF) {
          if (!pF.initiatorTypes.includes("fetch")) return () => {};
          const HF = yv("request", pF.recordHeaders),
            oF = yv("response", pF.recordHeaders),
            WF = Uo(jF, "fetch", (WF => function() {
              var tF = vF((function*(vF, tF) {
                let KF, zF;
                try {
                  KF = new Request(vF, tF)
                } catch (FF) {
                  return qv.error("Failed to instrument fetch for network capture", FF), WF(vF, tF)
                }
                const CF = {};
                let qF, gF;
                try {
                  try {
                    const FF = {};
                    KF.headers.forEach(((jF, pF) => {
                      FF[pF] = jF
                    })), HF && (CF.requestHeaders = FF), !Qv(null == tF ? void 0 : tF.body) && Dv({
                      type: "request",
                      headers: FF,
                      url: vF,
                      recordBody: pF.recordBody
                    }) && (CF.requestBody = yield xv({
                      r: KF,
                      options: pF,
                      url: vF
                    }))
                  } catch (FF) {
                    qv.error("Failed to record fetch request for network capture", FF)
                  }
                  qF = jF.performance.now(), zF = Jv(vF) ? yield WF(KF): yield WF(vF, tF), gF = jF.performance.now();
                  try {
                    const FF = {};
                    zF.headers.forEach(((jF, pF) => {
                      FF[pF] = jF
                    })), oF && (CF.responseHeaders = FF), Dv({
                      type: "response",
                      headers: FF,
                      url: vF,
                      recordBody: pF.recordBody
                    }) && (CF.responseBody = yield av({
                      r: zF,
                      options: pF,
                      url: vF
                    }))
                  } catch (FF) {
                    qv.error("Failed to record fetch response for network capture", FF)
                  }
                  return zF
                } finally {
                  hv(jF, "fetch", KF.url, qF, gF).then((pF => {
                    FF({
                      requests: Yv(jF, {
                        entry: pF,
                        method: KF.method,
                        status: null == zF ? void 0 : zF.status,
                        networkRequest: CF,
                        start: qF,
                        end: gF,
                        url: KF.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(FF, jF) {
                return tF.apply(this, arguments)
              }
            }()));
          return () => {
            WF()
          }
        }(KF, jF, oF)), Ev = () => {
          WF = !1, null == zF || zF(), qF(), gF(), Ev = null
        }, Ev
      }
      const nv = "$replay_override_sampling",
        Bv = "$replay_override_linked_flag",
        Av = "$replay_override_url_trigger",
        Uv = "$replay_override_event_trigger",
        ev = "$session_is_sampled",
        Gv = "$session_recording_url_trigger_activated_session",
        Sv = "$session_recording_event_trigger_activated_session",
        wv = "$posthog_sr_group_event_trigger_",
        cv = "$posthog_sr_group_url_trigger_",
        uv = "$sess_rec_flush_size",
        rv = "$sdk_debug_replay_event_trigger_status",
        kv = "$sdk_debug_replay_linked_flag_trigger_status",
        Pv = "$sdk_debug_replay_matched_recording_trigger_groups",
        Nv = "$sdk_debug_replay_pending_trigger_conditions",
        FW = "$sdk_debug_replay_remote_trigger_matching_config",
        jW = "$sdk_debug_replay_trigger_groups_count",
        pW = "$sdk_debug_replay_url_trigger_status",
        HW = "$sdk_debug_rrweb_attached",
        oW = "$sdk_debug_rrweb_start_attempted",
        vW = "$session_recording_start_reason",
        WW = "disabled",
        tW = "sampled",
        KW = "active",
        zW = "buffering",
        CW = "paused",
        qW = "rrweb_error",
        gW = "trigger_activated",
        iW = "trigger_pending",
        lW = "trigger_disabled";

      function sW(FF, jF, pF, HF, oF, vF) {
        return 0 === jF ? lW : (null == FF ? void 0 : FF.get_property(pF ? HF + pF : oF)) === vF ? gW : iW
      }

      function ZW(FF, jF, pF) {
        return jF.some((jF => {
          var HF;
          return "regex" === jF.matching && (null !== (HF = null == pF ? void 0 : pF.get(jF.url)) && void 0 !== HF ? HF : new RegExp(jF.url)).test(FF)
        }))
      }

      function yW(FF) {
        return FF.includes("trigger_activated") ? gW : FF.includes("trigger_pending") ? iW : lW
      }

      function JW(FF) {
        const jF = new Set(FF);
        switch (jF.delete(lW), jF.size) {
          case 0:
            return lW;
          case 1:
            return Array.from(jF)[0];
          default:
            return iW
        }
      }
      var RW = class {
          constructor(FF) {
            this.q = FF
          }
          triggerStatus(FF) {
            return yW(this.q.map((jF => jF.triggerStatus(FF))))
          }
          triggerStatusNoSideEffects(FF) {
            return yW(this.q.map((jF => jF.triggerStatusNoSideEffects(FF))))
          }
          stop() {
            this.q.forEach((FF => FF.stop()))
          }
        },
        DW = class {
          constructor(FF) {
            this.q = FF
          }
          triggerStatus(FF) {
            return JW(this.q.map((jF => jF.triggerStatus(FF))))
          }
          triggerStatusNoSideEffects(FF) {
            return JW(this.q.map((jF => jF.triggerStatusNoSideEffects(FF))))
          }
          stop() {
            this.q.forEach((FF => FF.stop()))
          }
        },
        hW = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return gW
          }
          stop() {}
        };
      const bW = FF => "sessionRecording" in FF;
      var OW = class {
          constructor(FF, jF) {
            this._instance = FF, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = jF
          }
          onConfig(FF) {
            var jF, pF;
            this.j = (bW(FF) ? qo(FF.sessionRecording) ? null === (jF = FF.sessionRecording) || void 0 === jF ? void 0 : jF.urlTriggers : [] : null == FF ? void 0 : FF.urlTriggers) || [], this.B = (bW(FF) ? qo(FF.sessionRecording) ? null === (pF = FF.sessionRecording) || void 0 === pF ? void 0 : pF.urlBlocklist : [] : null == FF ? void 0 : FF.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const FF of this.j)
              if ("regex" === FF.matching && !this.H.has(FF.url)) try {
                this.H.set(FF.url, new RegExp(FF.url))
              } catch (jF) {
                xo.error("Invalid URL trigger regex pattern:", FF.url, jF)
              }
            for (const FF of this.B)
              if ("regex" === FF.matching && !this.U.has(FF.url)) try {
                this.U.set(FF.url, new RegExp(FF.url))
              } catch (jF) {
                xo.error("Invalid URL blocklist regex pattern:", FF.url, jF)
              }
          }
          onRemoteConfig(FF) {
            this.onConfig(FF)
          }
          Z(FF) {
            return sW(this._instance, this.j.length, this.V, cv, Gv, FF)
          }
          triggerStatus(FF) {
            const jF = this.triggerStatusNoSideEffects(FF);
            return this._instance.register_for_session({
              [pW]: jF
            }), jF
          }
          triggerStatusNoSideEffects(FF) {
            return this.Z(FF)
          }
          isCurrentUrlBlocked() {
            const FF = Go(this._instance);
            if (!FF) return !1;
            try {
              return ZW(FF, this.B, this.U)
            } catch (FF) {
              return !0
            }
          }
          checkUrlBlocklist(FF, jF) {
            const pF = Go(this._instance);
            if (!pF) return;
            if (pF === this.W) return;
            this.W = pF;
            const HF = this.urlBlocked,
              oF = ZW(pF, this.B, this.U);
            HF && oF || (oF && !HF ? FF() : !oF && HF && jF())
          }
          checkUrlTriggerConditions(FF, jF, pF, HF) {
            const oF = Go(this._instance);
            if (!oF) return;
            if (oF === this.W) return;
            this.W = oF;
            const vF = this.urlBlocked,
              WF = ZW(oF, this.B, this.U);
            WF && !vF ? FF() : !WF && vF && jF();
            const tF = this.Z(HF) === gW,
              KF = ZW(oF, this.j, this.H);
            !tF && KF && pF("url", oF)
          }
          stop() {
            this.W = ""
          }
        },
        YW = class {
          constructor(FF) {
            this._instance = FF, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const FF = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [kv]: FF
            }), FF
          }
          triggerStatusNoSideEffects() {
            let FF = iW;
            return Zo(this.linkedFlag) && (FF = lW), this.linkedFlagSeen && (FF = gW), FF
          }
          onConfig(FF, jF) {
            var pF;
            if (this.linkedFlag = (bW(FF) ? qo(FF.sessionRecording) ? null === (pF = FF.sessionRecording) || void 0 === pF ? void 0 : pF.linkedFlag : null : null == FF ? void 0 : FF.linkedFlag) || null, !Zo(this.linkedFlag) && !this.linkedFlagSeen) {
              const FF = io(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                pF = io(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((HF, oF) => {
                let vF = !1;
                if (qo(oF) && FF in oF) {
                  const jF = oF[FF];
                  vF = Jo(jF) ? !0 === jF : pF ? jF === pF : !!jF
                }
                const WF = vF && !this.linkedFlagSeen;
                this.linkedFlagSeen = vF, WF && jF(FF, pF)
              }))
            }
          }
          onRemoteConfig(FF, jF) {
            this.onConfig(FF, jF)
          }
          stop() {
            this.J()
          }
        },
        XW = class {
          constructor(FF, jF) {
            this._instance = FF, this.K = [], this.V = jF
          }
          onConfig(FF) {
            var jF;
            this.K = (bW(FF) ? qo(FF.sessionRecording) ? null === (jF = FF.sessionRecording) || void 0 === jF ? void 0 : jF.eventTriggers : [] : null == FF ? void 0 : FF.eventTriggers) || []
          }
          onRemoteConfig(FF) {
            this.onConfig(FF)
          }
          X(FF) {
            return sW(this._instance, this.K.length, this.V, wv, Sv, FF)
          }
          triggerStatus(FF) {
            const jF = this.triggerStatusNoSideEffects(FF);
            return this._instance.register_for_session({
              [rv]: jF
            }), jF
          }
          triggerStatusNoSideEffects(FF) {
            return this.X(FF)
          }
          checkEventTriggerConditions(FF, jF, pF) {
            if (0 === this.K.length) return;
            const HF = this.X(pF) === gW,
              oF = this.K.includes(FF);
            !HF && oF && jF("event", FF)
          }
          stop() {}
        },
        QW = class {
          constructor(FF, jF, pF) {
            if (this._instance = FF, this.group = jF, this.Y = new OW(FF, jF.id), this.tt = new XW(FF, jF.id), this.et = new YW(FF), jF.conditions.events && jF.conditions.events.length > 0 || jF.conditions.urls && jF.conditions.urls.length > 0 || jF.conditions.flag) {
              const FF = (jF.conditions.events || []).map((FF => FF.name)),
                HF = {
                  urlTriggers: jF.conditions.urls || [],
                  eventTriggers: FF,
                  linkedFlag: jF.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(HF), this.tt.onConfig(HF), this.et.onConfig(HF, pF);
              const oF = [this.tt, this.Y, this.et];
              this.nt = "any" === jF.conditions.matchType ? new RW(oF) : new DW(oF)
            } else this.nt = new hW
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
                status: jF
              } = FF;
              return jF === iW
            })).map((FF => {
              let {
                label: jF
              } = FF;
              return jF
            }))
          }
          checkEventTriggerConditions(FF, jF, pF) {
            this.tt.checkEventTriggerConditions(FF, jF, pF)
          }
          checkUrlTriggerConditions(FF, jF, pF, HF) {
            this.Y.checkUrlTriggerConditions(FF, jF, pF, HF)
          }
          activateTrigger(FF, jF) {
            var pF;
            const HF = "url" === FF ? cv + this.group.id : wv + this.group.id;
            null === (pF = this._instance.persistence) || void 0 === pF || pF.register({
              [HF]: jF
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function mW(FF) {
        if (FF.rrwebError) return qW;
        if (!FF.receivedFlags) return zW;
        if (!FF.isRecordingEnabled) return WW;
        if (FF.urlTriggerMatching.urlBlocked) return CW;
        const jF = !0 === FF.isSampled,
          pF = new RW([FF.eventTriggerMatching, FF.urlTriggerMatching, FF.linkedFlagMatching]).triggerStatus(FF.sessionId);
        return jF ? tW : "trigger_activated" === pF ? KW : "trigger_pending" === pF ? zW : !1 === FF.isSampled ? WW : KW
      }

      function IW(FF) {
        if (FF.rrwebError) return qW;
        if (!FF.receivedFlags) return zW;
        if (!FF.isRecordingEnabled) return WW;
        if (FF.urlTriggerMatching.urlBlocked) return CW;
        const jF = new DW([FF.eventTriggerMatching, FF.urlTriggerMatching, FF.linkedFlagMatching]).triggerStatus(FF.sessionId),
          pF = jF !== lW,
          HF = Jo(FF.isSampled);
        return pF && "trigger_pending" === jF ? zW : pF && "trigger_disabled" === jF || HF && !FF.isSampled ? WW : !0 === FF.isSampled ? tW : KW
      }

      function MW() {
        const FF = [];
        return function(jF, pF) {
          if (qo(pF) || zo(pF)) {
            for (; FF.length > 0 && FF[FF.length - 1] !== this;) FF.pop();
            return FF.includes(pF) ? "[Circular]" : (FF.push(pF), pF)
          }
          return pF
        }
      }

      function TW(FF) {
        try {
          const jF = JSON.stringify(FF, MW());
          return jF ? new Blob([jF]).size : 0
        } catch (FF) {
          return -1
        }
      }

      function LW(FF) {
        if (so(FF)) return 4;
        if (go(FF)) return 0;
        switch (typeof FF) {
          case "string":
            return FF.length + 2;
          case "number":
            return String(FF).length;
          case "boolean":
            return FF ? 4 : 5;
          case "object": {
            if (zo(FF)) {
              let jF = 2;
              for (let pF = 0; FF.length > pF; pF++) {
                pF > 0 && (jF += 1);
                const HF = FF[pF];
                jF += go(HF) || so(HF) ? 4 : LW(HF)
              }
              return jF
            }
            const jF = FF;
            let pF = 2,
              HF = !0;
            for (const FF in jF) {
              if (!{}.hasOwnProperty.call(jF, FF)) continue;
              const oF = jF[FF];
              go(oF) || (HF || (pF += 1), HF = !1, pF += FF.length + 3 + LW(oF))
            }
            return pF
          }
          default:
            return 0
        }
      }

      function xW(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (FF.size >= jF && FF.data.length > 1) {
          const jF = Math.floor(FF.data.length / 2),
            pF = FF.sizes.slice(0, jF),
            HF = FF.sizes.slice(jF);
          return [xW({
            size: pF.reduce(((FF, jF) => FF + jF), 0),
            data: FF.data.slice(0, jF),
            sizes: pF,
            sessionId: FF.sessionId,
            windowId: FF.windowId
          }), xW({
            size: HF.reduce(((FF, jF) => FF + jF), 0),
            data: FF.data.slice(jF),
            sizes: HF,
            sessionId: FF.sessionId,
            windowId: FF.windowId
          })].flatMap((FF => FF))
        }
        return [FF]
      }
      var fW = Uint8Array,
        aW = Uint16Array,
        VW = Uint32Array,
        EW = new fW([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        dW = new fW([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        nW = new fW([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        BW = function(FF, jF) {
          for (var pF = new aW(31), HF = 0; 31 > HF; ++HF) pF[HF] = jF += 1 << FF[HF - 1];
          var oF = new VW(pF[30]);
          for (HF = 1; 30 > HF; ++HF)
            for (var vF = pF[HF]; pF[HF + 1] > vF; ++vF) oF[vF] = vF - pF[HF] << 5 | HF;
          return [pF, oF]
        },
        AW = BW(EW, 2),
        UW = AW[1];
      AW[0][28] = 258, UW[258] = 28;
      for (var eW = BW(dW, 0)[1], GW = new aW(32768), SW = 0; 32768 > SW; ++SW) {
        var wW = (43690 & SW) >>> 1 | (21845 & SW) << 1;
        GW[SW] = ((65280 & (wW = (61680 & (wW = (52428 & wW) >>> 2 | (13107 & wW) << 2)) >>> 4 | (3855 & wW) << 4)) >>> 8 | (255 & wW) << 8) >>> 1
      }
      var cW = function(FF, jF, pF) {
          for (var HF = FF.length, oF = 0, vF = new aW(jF); HF > oF; ++oF) ++vF[FF[oF] - 1];
          var WF, tF = new aW(jF);
          for (oF = 0; jF > oF; ++oF) tF[oF] = tF[oF - 1] + vF[oF - 1] << 1;
          if (pF) {
            WF = new aW(1 << jF);
            var KF = 15 - jF;
            for (oF = 0; HF > oF; ++oF)
              if (FF[oF])
                for (var zF = oF << 4 | FF[oF], CF = jF - FF[oF], qF = tF[FF[oF] - 1]++ << CF, gF = qF | (1 << CF) - 1; gF >= qF; ++qF) WF[GW[qF] >>> KF] = zF
          } else
            for (WF = new aW(HF), oF = 0; HF > oF; ++oF) WF[oF] = GW[tF[FF[oF] - 1]++] >>> 15 - FF[oF];
          return WF
        },
        uW = new fW(288);
      for (SW = 0; 144 > SW; ++SW) uW[SW] = 8;
      for (SW = 144; 256 > SW; ++SW) uW[SW] = 9;
      for (SW = 256; 280 > SW; ++SW) uW[SW] = 7;
      for (SW = 280; 288 > SW; ++SW) uW[SW] = 8;
      var rW = new fW(32);
      for (SW = 0; 32 > SW; ++SW) rW[SW] = 5;
      var kW = cW(uW, 9, 0),
        PW = cW(rW, 5, 0),
        NW = function(FF) {
          return (FF / 8 | 0) + (7 & FF && 1)
        },
        Ft = function(FF, jF, pF) {
          (null == jF || 0 > jF) && (jF = 0), (null == pF || pF > FF.length) && (pF = FF.length);
          var HF = new(FF instanceof aW ? aW : FF instanceof VW ? VW : fW)(pF - jF);
          return HF.set(FF.subarray(jF, pF)), HF
        },
        jt = function(FF, jF, pF) {
          var HF = jF / 8 | 0;
          FF[HF] |= pF <<= 7 & jF, FF[HF + 1] |= pF >>> 8
        },
        pt = function(FF, jF, pF) {
          var HF = jF / 8 | 0;
          FF[HF] |= pF <<= 7 & jF, FF[HF + 1] |= pF >>> 8, FF[HF + 2] |= pF >>> 16
        },
        Ht = function(FF, jF) {
          for (var pF = [], HF = 0; FF.length > HF; ++HF) FF[HF] && pF.push({
            s: HF,
            f: FF[HF]
          });
          var oF = pF.length,
            vF = pF.slice();
          if (!oF) return [new fW(0), 0];
          if (1 == oF) {
            var WF = new fW(pF[0].s + 1);
            return WF[pF[0].s] = 1, [WF, 1]
          }
          pF.sort((function(FF, jF) {
            return FF.f - jF.f
          })), pF.push({
            s: -1,
            f: 25001
          });
          var tF = pF[0],
            KF = pF[1],
            zF = 0,
            CF = 1,
            qF = 2;
          for (pF[0] = {
              s: -1,
              f: tF.f + KF.f,
              l: tF,
              r: KF
            }; CF != oF - 1;) tF = pF[pF[qF].f > pF[zF].f ? zF++ : qF++], KF = pF[zF != CF && pF[qF].f > pF[zF].f ? zF++ : qF++], pF[CF++] = {
            s: -1,
            f: tF.f + KF.f,
            l: tF,
            r: KF
          };
          var gF = vF[0].s;
          for (HF = 1; oF > HF; ++HF) vF[HF].s > gF && (gF = vF[HF].s);
          var iF = new aW(gF + 1),
            lF = ot(pF[CF - 1], iF, 0);
          if (lF > jF) {
            HF = 0;
            var sF = 0,
              ZF = lF - jF,
              yF = 1 << ZF;
            for (vF.sort((function(FF, jF) {
                return iF[jF.s] - iF[FF.s] || FF.f - jF.f
              })); oF > HF; ++HF) {
              var JF = vF[HF].s;
              if (jF >= iF[JF]) break;
              sF += yF - (1 << lF - iF[JF]), iF[JF] = jF
            }
            for (sF >>>= ZF; sF > 0;) {
              var RF = vF[HF].s;
              jF > iF[RF] ? sF -= 1 << jF - iF[RF]++ - 1 : ++HF
            }
            for (; HF >= 0 && sF; --HF) {
              var DF = vF[HF].s;
              iF[DF] == jF && (--iF[DF], ++sF)
            }
            lF = jF
          }
          return [new fW(iF), lF]
        },
        ot = function(FF, jF, pF) {
          return -1 == FF.s ? Math.max(ot(FF.l, jF, pF + 1), ot(FF.r, jF, pF + 1)) : jF[FF.s] = pF
        },
        vt = function(FF) {
          for (var jF = FF.length; jF && !FF[--jF];);
          for (var pF = new aW(++jF), HF = 0, oF = FF[0], vF = 1, WF = function(FF) {
              pF[HF++] = FF
            }, tF = 1; jF >= tF; ++tF)
            if (FF[tF] == oF && tF != jF) ++vF;
            else {
              if (!oF && vF > 2) {
                for (; vF > 138; vF -= 138) WF(32754);
                vF > 2 && (WF(vF > 10 ? vF - 11 << 5 | 28690 : vF - 3 << 5 | 12305), vF = 0)
              } else if (vF > 3) {
                for (WF(oF), --vF; vF > 6; vF -= 6) WF(8304);
                vF > 2 && (WF(vF - 3 << 5 | 8208), vF = 0)
              }
              for (; vF--;) WF(oF);
              vF = 1, oF = FF[tF]
            } return [pF.subarray(0, HF), jF]
        },
        Wt = function(FF, jF) {
          for (var pF = 0, HF = 0; jF.length > HF; ++HF) pF += FF[HF] * jF[HF];
          return pF
        },
        tt = function(FF, jF, pF) {
          var HF = pF.length,
            oF = NW(jF + 2);
          FF[oF] = 255 & HF, FF[oF + 1] = HF >>> 8, FF[oF + 2] = 255 ^ FF[oF], FF[oF + 3] = 255 ^ FF[oF + 1];
          for (var vF = 0; HF > vF; ++vF) FF[oF + vF + 4] = pF[vF];
          return 8 * (oF + 4 + HF)
        },
        Kt = function(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
          jt(jF, CF++, pF), ++oF[256];
          for (var qF = Ht(oF, 15), gF = qF[0], iF = qF[1], lF = Ht(vF, 15), sF = lF[0], ZF = lF[1], yF = vt(gF), JF = yF[0], RF = yF[1], DF = vt(sF), hF = DF[0], bF = DF[1], OF = new aW(19), YF = 0; JF.length > YF; ++YF) OF[31 & JF[YF]]++;
          for (YF = 0; hF.length > YF; ++YF) OF[31 & hF[YF]]++;
          for (var XF = Ht(OF, 7), QF = XF[0], mF = XF[1], IF = 19; IF > 4 && !QF[nW[IF - 1]]; --IF);
          var MF, TF, LF, xF, fF = zF + 5 << 3,
            aF = Wt(oF, uW) + Wt(vF, rW) + WF,
            VF = Wt(oF, gF) + Wt(vF, sF) + WF + 14 + 3 * IF + Wt(OF, QF) + (2 * OF[16] + 3 * OF[17] + 7 * OF[18]);
          if (aF >= fF && VF >= fF) return tt(jF, CF, FF.subarray(KF, KF + zF));
          if (jt(jF, CF, 1 + (aF > VF)), CF += 2, aF > VF) {
            MF = cW(gF, iF, 0), TF = gF, LF = cW(sF, ZF, 0), xF = sF;
            var EF = cW(QF, mF, 0);
            for (jt(jF, CF, RF - 257), jt(jF, CF + 5, bF - 1), jt(jF, CF + 10, IF - 4), CF += 14, YF = 0; IF > YF; ++YF) jt(jF, CF + 3 * YF, QF[nW[YF]]);
            CF += 3 * IF;
            for (var dF = [JF, hF], nF = 0; 2 > nF; ++nF) {
              var BF = dF[nF];
              for (YF = 0; BF.length > YF; ++YF) jt(jF, CF, EF[AF = 31 & BF[YF]]), CF += QF[AF], AF > 15 && (jt(jF, CF, BF[YF] >>> 5 & 127), CF += BF[YF] >>> 12)
            }
          } else MF = kW, TF = uW, LF = PW, xF = rW;
          for (YF = 0; tF > YF; ++YF)
            if (HF[YF] > 255) {
              var AF;
              pt(jF, CF, MF[257 + (AF = HF[YF] >>> 18 & 31)]), CF += TF[AF + 257], AF > 7 && (jt(jF, CF, HF[YF] >>> 23 & 31), CF += EW[AF]);
              var UF = 31 & HF[YF];
              pt(jF, CF, LF[UF]), CF += xF[UF], UF > 3 && (pt(jF, CF, HF[YF] >>> 5 & 8191), CF += dW[UF])
            } else pt(jF, CF, MF[HF[YF]]), CF += TF[HF[YF]];
          return pt(jF, CF, MF[256]), CF + TF[256]
        },
        zt = new VW([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Ct = (new fW(0), function() {
          for (var FF = new VW(256), jF = 0; 256 > jF; ++jF) {
            for (var pF = jF, HF = 9; --HF;) pF = (1 & pF && 3988292384) ^ pF >>> 1;
            FF[jF] = pF
          }
          return FF
        }()),
        qt = function(FF, jF, pF) {
          for (; pF; ++jF) FF[jF] = pF, pF >>>= 8
        };

      function gt(FF, jF) {
        var pF = "";
        if (!jF && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(FF);
        for (var HF = 0; FF.length > HF;) {
          var oF = FF[HF++];
          128 > oF || jF ? pF += String.fromCharCode(oF) : 224 > oF ? pF += String.fromCharCode((31 & oF) << 6 | 63 & FF[HF++]) : 240 > oF ? pF += String.fromCharCode((15 & oF) << 12 | (63 & FF[HF++]) << 6 | 63 & FF[HF++]) : (oF = ((15 & oF) << 18 | (63 & FF[HF++]) << 12 | (63 & FF[HF++]) << 6 | 63 & FF[HF++]) - 65536, pF += String.fromCharCode(55296 | oF >> 10, 56320 | 1023 & oF))
        }
        return pF
      }
      var it = class {
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var pF, HF, oF, vF;
          this._rrweb = FF, this.it = jF, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const FF = Date.now(),
              jF = FF - this.ot;
            jF > 0 ? (this.ct = Math.min(this.dt, this.ct + jF / 1e3 * this.ht), this.ot = FF) : this.ot = FF
          }, this.ft = FF => {
            if (!this.rt[FF]) {
              var jF, pF;
              this.rt[FF] = !0;
              const HF = this.vt(FF);
              null === (jF = (pF = this.it).onBlockedNode) || void 0 === jF || jF.call(pF, FF, HF)
            }
          }, this.yt = FF => {
            const jF = this.vt(FF);
            if ("svg" !== (null == jF ? void 0 : jF.nodeName) && jF instanceof Element) {
              const FF = jF.closest("svg");
              if (FF) return [this._rrweb.mirror.getId(FF), FF]
            }
            return [FF, jF]
          }, this.vt = FF => this._rrweb.mirror.woF(FF), this.bt = FF => {
            var jF, pF, HF, oF, vF, WF, tF, KF;
            return (null !== (jF = null === (pF = FF.removes) || void 0 === pF ? void 0 : pF.length) && void 0 !== jF ? jF : 0) + (null !== (HF = null === (oF = FF.attributes) || void 0 === oF ? void 0 : oF.length) && void 0 !== HF ? HF : 0) + (null !== (vF = null === (WF = FF.texts) || void 0 === WF ? void 0 : WF.length) && void 0 !== vF ? vF : 0) + (null !== (tF = null === (KF = FF.adds) || void 0 === KF ? void 0 : KF.length) && void 0 !== tF ? tF : 0)
          }, this.throttleMutations = FF => {
            if (3 !== FF.type || 0 !== FF.data.source) return FF;
            const jF = FF.data,
              pF = this.bt(jF);
            if (jF.attributes) {
              const FF = jF.attributes.length;
              jF.attributes = jF.attributes.filter((FF => {
                const [jF] = this.yt(FF.id);
                return !this.wt.consumeRateLimit(jF) && FF
              }));
              const pF = FF - jF.attributes.length;
              var HF, oF;
              pF > 0 && (null === (HF = (oF = this.it).onDroppedAttributeMutations) || void 0 === HF || HF.call(oF, pF))
            }
            const vF = this.bt(jF);
            if (0 === vF && pF !== vF) return;
            if (this.kt) return FF;
            this.ut();
            const WF = LW(FF);
            var tF, KF;
            return WF > this.ct ? (null === (tF = (KF = this.it).onDroppedOversizedMutation) || void 0 === tF || tF.call(KF, WF), void this._t()) : (this.ct -= WF, FF)
          }, this._t = () => {
            if (this.St) return;
            const FF = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var FF, jF;
              this.St = void 0, this.st = Date.now(), null === (FF = (jF = this.it).requestFullSnapshot) || void 0 === FF || FF.call(jF)
            }), FF)
          }, this.wt = new ho({
            bucketSize: null !== (pF = this.it.bucketSize) && void 0 !== pF ? pF : 100,
            refillRate: null !== (HF = this.it.refillRate) && void 0 !== HF ? HF : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: xo
          }), this.dt = null !== (oF = this.it.bytesBucketSize) && void 0 !== oF ? oF : 0, this.ht = null !== (vF = this.it.bytesRefillRate) && void 0 !== vF ? vF : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const WF = this.it.resyncIntervalMs;
          this.xt = yo(WF) && Number.isFinite(WF) && WF > 0 ? WF : 3e5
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
        return yo(FF) && isFinite(FF) && Math.floor(FF) === FF
      }), Fo && !go(Fo.crypto) && crypto;
      let lt = null;
      const st = {
        At() {
          if (!so(lt)) return lt;
          if (lt = !0, go(Fo)) lt = !1;
          else try {
            const FF = "__support__";
            st.$t(FF, "xyz"), '"xyz"' !== st.Ot(FF) && (lt = !1), st.Pt(FF)
          } catch (FF) {
            lt = !1
          }
          return lt
        },
        Lt(FF) {
          xo.error("sessionStorage error: ", FF)
        },
        Ot(FF) {
          try {
            return null == Fo ? void 0 : Fo.sessionStorage.getItem(FF)
          } catch (FF) {
            st.Lt(FF)
          }
          return null
        },
        Dt(FF) {
          try {
            return JSON.parse(st.Ot(FF)) || null
          } catch (FF) {}
          return null
        },
        $t(FF, jF) {
          try {
            return null == Fo || Fo.sessionStorage.setItem(FF, JSON.stringify(jF)), !0
          } catch (FF) {
            st.Lt(FF)
          }
          return !1
        },
        Pt(FF) {
          try {
            null == Fo || Fo.sessionStorage.removeItem(FF)
          } catch (FF) {
            st.Lt(FF)
          }
        }
      };
      To.DEBUG = !1, To.LIB_VERSION = "1.438.7", To.LIB_NAME = "web";
      var Zt = To,
        yt = class {
          constructor(FF) {
            if (!FF.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = FF.get_property.bind(FF), this.Nt = FF.persistence.set_property.bind(FF.persistence)
          }
          trackSize(FF, jF) {
            this.Nt(uv, {
              sessionId: FF,
              size: this.currentTrackedSize(FF) + jF
            })
          }
          currentTrackedSize(FF) {
            const jF = this.Ft(uv);
            return qo(pF = jF) && io(pF.sessionId) && yo(pF.size) && jF.sessionId === FF ? jF.size : 0;
            var pF
          }
        };

      function Jt(FF, jF) {
        return function(FF) {
          let jF = 0;
          for (let pF = 0; FF.length > pF; pF++) jF = (jF << 5) - jF + FF.charCodeAt(pF), jF |= 0;
          return Math.abs(jF)
        }(FF) % 100 < Do(100 * jF, 0, 100, xo)
      }
      const Rt = (FF, jF) => {
          if (!(FF => {
              try {
                new RegExp(FF)
              } catch (FF) {
                return !1
              }
              return !0
            })(jF)) return !1;
          try {
            return new RegExp(jF).test(FF)
          } catch (FF) {
            return !1
          }
        },
        Dt = FF => FF.toLowerCase(),
        ht = {
          exact: (FF, jF) => jF.some((jF => FF.some((FF => jF === FF)))),
          is_not: (FF, jF) => jF.every((jF => FF.every((FF => jF !== FF)))),
          regex: (FF, jF) => jF.some((jF => FF.some((FF => Rt(jF, FF))))),
          not_regex: (FF, jF) => jF.every((jF => FF.every((FF => !Rt(jF, FF))))),
          icontains: (FF, jF) => jF.map(Dt).some((jF => FF.map(Dt).some((FF => jF.includes(FF))))),
          not_icontains: (FF, jF) => jF.map(Dt).every((jF => FF.map(Dt).every((FF => !jF.includes(FF))))),
          gt: (FF, jF) => jF.some((jF => {
            const pF = parseFloat(jF);
            return !isNaN(pF) && FF.some((FF => pF > parseFloat(FF)))
          })),
          lt: (FF, jF) => jF.some((jF => {
            const pF = parseFloat(jF);
            return !isNaN(pF) && FF.some((FF => pF < parseFloat(FF)))
          }))
        },
        bt = new Set(["is_not", "not_icontains", "not_regex"]);

      function Ot(FF, jF, pF) {
        return !FF || 0 === FF.length || FF.every((FF => {
          const HF = "person" === FF.type ? pF : jF,
            oF = null == HF ? void 0 : HF[FF.key],
            vF = FF.operator || "exact";
          if (go(oF) || so(oF)) return bt.has(vF);
          const WF = ht[vF];
          return !!WF && !go(FF.value) && !so(FF.value) && WF(zo(FF.value) ? FF.value.map(String) : [String(FF.value)], zo(oF) ? oF.map(String) : [String(oF)])
        }))
      }
      const Yt = fo("[SessionRecording]");

      function Xt(FF, jF) {
        return jF ? FF : "!" + FF
      }

      function Qt(FF, jF) {
        return FF === jF || FF !== "!" + jF && null
      }
      var mt = class {
          constructor(FF, jF, pF, HF, oF, vF, WF) {
            this._instance = FF, this.Y = jF, this.tt = pF, this.et = HF, this.qt = oF, this.jt = vF, this.Bt = WF, this.zt = null, this.Ht = IW
          }
          onRemoteConfig(FF) {
            this.zt = yo(FF.sampleRate) ? FF.sampleRate : null, "any" === FF.triggerMatchType ? (this.Ut = new RW([this.tt, this.Y]), this.Ht = mW) : (this.Ut = new DW([this.tt, this.Y]), this.Ht = IW), this._instance.register_for_session({
              [FW]: FF.triggerMatchType
            }), this.Y.onConfig(FF), this.tt.onConfig(FF), this.et.onConfig(FF, ((FF, jF) => {
              this.qt("linked_flag_matched", {
                flag: FF,
                variant: jF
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
            const jF = this._instance.get_property("$session_recording_remote_config"),
              pF = null == jF ? void 0 : jF.minimumDurationMilliseconds;
            return yo(pF) ? pF : null
          }
          checkUrlTriggers(FF, jF, pF, HF) {
            this.Y.checkUrlTriggerConditions(jF, pF, HF, FF)
          }
          setupEventTriggerListeners(FF, jF, pF) {
            if (0 !== this.tt.K.length && Zo(this.Wt)) return this.Wt = FF((FF => {
              try {
                this.tt.checkEventTriggerConditions(FF.event, pF, jF)
              } catch (FF) {
                Yt.error("Could not activate event trigger", FF)
              }
            })), this.Wt
          }
          makeSamplingDecisions(FF) {
            var jF;
            const pF = this.zt;
            var HF, oF;
            if (!yo(pF)) return null === (HF = this._instance.persistence) || void 0 === HF || HF.unregister("$session_is_sampled"), void(null === (oF = this._instance.persistence) || void 0 === oF || oF.unregister("$replay_sample_rate"));
            const vF = this._instance.get_property(ev),
              WF = this._instance.get_property("$replay_sample_rate"),
              tF = Qt(vF, FF),
              KF = yo(WF) && WF !== pF,
              zF = go(WF) && vF === FF,
              CF = KF || zF || !Jo(tF),
              qF = CF ? Jt(FF, pF) : tF;
            CF && (qF ? this.qt("sampled") : Yt.warn(`Sample rate (${pF}) has determined that this sessionId (${FF}) will not be sent to the server.`)), null === (jF = this._instance.persistence) || void 0 === jF || jF.register({
              $session_is_sampled: Xt(FF, qF),
              $replay_sample_rate: so(WF) && vF === FF ? null : pF
            })
          }
          ensureSamplingDecision(FF) {
            if (!yo(this.zt)) return;
            const jF = this._instance.get_property(ev);
            Jo(Qt(jF, FF)) || this.makeSamplingDecisions(FF)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var FF, jF, pF, HF, oF;
            null === (FF = this._instance.persistence) || void 0 === FF || FF.unregister("$session_recording_event_trigger_activated_session"), null === (jF = this._instance.persistence) || void 0 === jF || jF.unregister("$session_recording_url_trigger_activated_session"), null === (pF = this._instance.persistence) || void 0 === pF || pF.unregister("$session_is_sampled"), null === (HF = this._instance.persistence) || void 0 === HF || HF.unregister("$replay_sample_rate"), null === (oF = this._instance.persistence) || void 0 === oF || oF.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(FF) {}
          hasPendingTriggers(FF) {
            var jF;
            return (null === (jF = this.Ut) || void 0 === jF ? void 0 : jF.triggerStatus(FF)) === iW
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
                status: jF
              } = FF;
              return jF === iW
            })).map((FF => {
              let {
                label: jF
              } = FF;
              return jF
            }))
          }
          stop() {
            var FF;
            null === (FF = this.Wt) || void 0 === FF || FF.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        It = class {
          constructor(FF, jF, pF, HF, oF) {
            this._instance = FF, this.Y = jF, this.qt = pF, this.Vt = HF, this.Bt = oF, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(FF) {
            FF.triggerGroups && 0 !== FF.triggerGroups.length ? (this.Jt(FF.triggerGroups), this._instance.register_for_session({
              [FW]: "v2_trigger_groups",
              [jW]: FF.triggerGroups.length
            }), this.Y.onConfig(FF)) : Yt.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(FF) {
            return function(FF) {
              if (FF.rrwebError) return qW;
              if (!FF.receivedFlags) return zW;
              if (!FF.isRecordingEnabled) return WW;
              if (FF.urlTriggerMatching.urlBlocked) return CW;
              const jF = FF.triggerGroupMatchers,
                pF = FF.triggerGroupSamplingResults;
              if (0 === jF.length) return WW;
              let HF = !1,
                oF = !1;
              for (const vF of jF) {
                const jF = vF.triggerStatus(FF.sessionId);
                if ("trigger_activated" === jF) {
                  const FF = vF.group.id,
                    jF = pF.get(FF);
                  go(jF) ? xo.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: FF
                  }) : !0 === jF && (oF = !0)
                } else "trigger_pending" === jF && (HF = !0)
              }
              return oF ? tW : HF ? zW : WW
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
            let jF = null;
            for (const pF of this.Gt)
              if ("trigger_activated" === pF.triggerStatus(FF)) {
                const FF = pF.group.minDurationMs;
                yo(FF) && (so(jF) || jF > FF) && (jF = FF)
              } return jF
          }
          checkUrlTriggers(FF, jF, pF, HF) {
            this.Y.checkUrlBlocklist(jF, pF);
            for (const oF of this.Gt) oF.checkUrlTriggerConditions(jF, pF, (jF => {
              this.Kt(oF, void 0) && (oF.activateTrigger(jF, FF), this.updateActiveTriggers(FF), this.Bt(jF))
            }), FF)
          }
          setupEventTriggerListeners(FF, jF, pF) {
            return this.Wt = FF((FF => {
              var pF;
              if (this.Zt) return Yt.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (pF = this.Wt) || void 0 === pF || pF.call(this), void(this.Wt = void 0);
              try {
                for (const pF of this.Gt) pF.checkEventTriggerConditions(FF.event, (HF => {
                  if (!this.Kt(pF, FF.properties)) return;
                  const oF = (pF.group.conditions.events || []).filter((jF => jF.name === FF.event)),
                    vF = this._instance.get_property(So);
                  oF.some((jF => !jF.properties || 0 === jF.properties.length || Ot(jF.properties, FF.properties, vF))) && (pF.activateTrigger(HF, jF), this.updateActiveTriggers(jF), this.Bt(HF))
                }), jF)
              } catch (FF) {
                Yt.error("Could not activate event trigger for trigger groups", FF)
              }
            })), this.Wt
          }
          makeSamplingDecisions(FF) {
            for (const pF of this.Gt) {
              var jF;
              const HF = pF.group,
                oF = HF.id,
                vF = HF.sampleRate,
                WF = "$posthog_sr_group_sampling_" + oF,
                tF = this._instance.get_property(WF);
              let KF = null,
                zF = !1,
                CF = !1,
                qF = !1;
              if (qo(tF)) {
                const jF = tF.sessionId,
                  pF = tF.sampleRate,
                  HF = tF.sampled;
                zF = "string" == typeof jF && jF !== FF, CF = yo(pF) && pF !== vF, KF = jF === FF && yo(pF) && pF === vF && Jo(HF) ? HF : null
              } else KF = tF === FF || null, zF = "string" == typeof tF && tF !== FF, qF = tF === FF;
              const gF = zF || CF || qF || !Jo(KF),
                iF = gF ? Jt(FF + oF, vF) : KF;
              gF && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: oF,
                group_name: HF.name,
                sampleRate: vF,
                isSampled: iF
              }), this.Qt.set(oF, iF), null === (jF = this._instance.persistence) || void 0 === jF || jF.register({
                [WF]: {
                  sessionId: FF,
                  sampleRate: vF,
                  sampled: iF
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
            var FF, jF, pF;
            null === (FF = this._instance.persistence) || void 0 === FF || FF.unregister("$session_is_sampled"), null === (jF = this._instance.persistence) || void 0 === jF || jF.unregister("$replay_sample_rate"), null === (pF = this._instance.persistence) || void 0 === pF || pF.unregister("$session_past_minimum_duration");
            for (const WF of this.Gt) {
              var HF, oF, vF;
              const FF = WF.group.id;
              null === (HF = this._instance.persistence) || void 0 === HF || HF.unregister("$posthog_sr_group_event_trigger_" + FF), null === (oF = this._instance.persistence) || void 0 === oF || oF.unregister("$posthog_sr_group_url_trigger_" + FF), null === (vF = this._instance.persistence) || void 0 === vF || vF.unregister("$posthog_sr_group_sampling_" + FF)
            }
          }
          updateActiveTriggers(FF) {
            const jF = [];
            for (const pF of this.Gt) {
              const HF = pF.group,
                oF = HF.id,
                vF = "trigger_activated" === pF.triggerStatus(FF),
                WF = !0 === this.Qt.get(oF);
              vF && jF.push({
                id: oF,
                name: HF.name,
                matched: !0,
                sampled: WF
              })
            }
            this._instance.register_for_session({
              [Pv]: jF
            })
          }
          hasPendingTriggers(FF) {
            for (const jF of this.Gt)
              if ("trigger_pending" === jF.triggerStatus(FF)) return !0;
            return !1
          }
          getPendingTriggerConditions(FF) {
            return this.Gt.flatMap((jF => "trigger_pending" !== jF.triggerStatusNoSideEffects(FF) ? [] : jF.getPendingTriggerConditions(FF).map((FF => `trigger group "${jF.group.name}": ${FF}`))))
          }
          stop() {
            var FF;
            null === (FF = this.Wt) || void 0 === FF || FF.call(this), this.Wt = void 0, this.Gt.forEach((FF => FF.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(FF, jF) {
            const pF = FF.group.conditions.properties;
            return !pF || 0 === pF.length || Ot(pF, jF, this._instance.get_property(So))
          }
          Jt(FF) {
            this.Gt.forEach((FF => FF.stop())), this.Gt = [], this.Qt.clear();
            for (const jF of FF) {
              const FF = new QW(this._instance, jF, ((FF, pF) => {
                this.qt("linked_flag_matched", {
                  flag: FF,
                  variant: pF,
                  group_id: jF.id,
                  group_name: jF.name
                }), this.Bt()
              }));
              this.Gt.push(FF)
            }
          }
        };
      const Mt = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Tt = 1e5,
        Lt = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        xt = [],
        ft = () => !1,
        Vt = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Et = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        dt = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        nt = "Accommodation AdministrativeArea Country Place State".split(" "),
        Bt = {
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
            potentialAction: Et,
            publisher: dt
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
            item: xt
          },
          Offer: {
            seller: dt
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
            manufacturer: dt,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: dt,
            areaServed: nt,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: xt
          }
        },
        At = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Bt.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Bt.Event],
          [dt, Bt.Organization],
          [nt, Bt.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Bt.Product]
        ];

      function Ut(FF, jF) {
        return to.call(FF, jF) ? FF[jF] : void 0
      }

      function et(FF) {
        const jF = typeof FF;
        return so(FF) || "string" === jF || "number" === jF || "boolean" === jF
      }

      function Gt(FF, jF) {
        return jF && function(FF) {
          return io(FF) && /^(https?:\/\/|\/|\.\.?\/)/i.test(FF.trim())
        }(FF) ? jF(FF.trim()) || void 0 : FF
      }

      function St(FF, jF) {
        return zo(FF) && FF.every(et) ? FF.map((FF => Gt(FF, jF))).filter((FF => !go(FF))) : et(FF) ? Gt(FF, jF) : void 0
      }

      function wt(FF, jF) {
        if ("string" != typeof FF) return;
        const pF = FF.trim(),
          HF = pF.indexOf("#"),
          oF = 0 > HF ? pF : pF.slice(HF + 1);
        if (oF && !(0 > HF && (/^[a-z][a-z\d+.-]*:/i.test(pF) || pF.includes("/") || pF.includes("?")))) try {
          return jF(oF) ? oF : void 0
        } catch (FF) {
          return
        }
      }

      function ct(FF) {
        if (to.call(Bt, FF)) return Bt[FF];
        for (const [jF, pF] of At)
          if (jF.includes(FF)) return pF
      }

      function ut(FF, jF, pF) {
        Object.defineProperty(FF, jF, {
          configurable: !0,
          enumerable: !0,
          value: pF,
          writable: !0
        })
      }

      function rt(FF, jF, pF, HF) {
        if (zo(FF)) {
          const oF = FF.map((FF => rt(FF, jF, pF, HF))).filter((FF => !go(FF)));
          return oF.length ? oF : void 0
        }
        return kt(FF, jF, pF, HF) || void 0
      }

      function kt(FF, jF, pF, HF) {
        if (!qo(FF) || ! function(FF) {
            return FF.remainingNodes ? (FF.remainingNodes--, !0) : (FF.exceeded = !0, !1)
          }(pF)) return null;
        const oF = Ut(FF, "@type"),
          vF = function(FF) {
            const jF = new Set,
              pF = "string" == typeof FF ? [FF] : zo(FF) ? FF : [],
              HF = [];
            for (const oF of pF) {
              if ("string" != typeof oF) continue;
              const FF = oF.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= FF.length && Lt.test(FF) && !jF.has(FF) && (jF.add(FF), HF.push(FF), 20 === HF.length)) break
            }
            return HF
          }(oF),
          WF = vF.filter((FF => !!ct(FF) && (!HF || !HF.length || HF.includes(FF)))),
          tF = {};
        for (const zF of Vt) {
          const HF = "@type" === zF ? vF.length ? "string" == typeof oF ? vF[0] : vF : void 0 : "@id" === zF ? wt(Ut(FF, zF), jF) : St(Ut(FF, zF), pF.maskUrl);
          go(HF) || ut(tF, zF, HF)
        }
        for (const zF of WF) {
          const HF = ct(zF);
          for (const oF of Object.keys(HF)) {
            const vF = Ut(FF, oF),
              WF = HF[oF];
            if (!0 === WF) {
              const FF = St(vF, pF.maskUrl);
              go(FF) || ut(tF, oF, FF)
            } else {
              const FF = rt(vF, jF, pF, WF);
              go(FF) || ut(tF, oF, FF)
            }
          }
        }
        const KF = rt(Ut(FF, "@graph"), jF, pF);
        return go(KF) || ut(tF, "@graph", KF), Object.keys(tF).length ? tF : null
      }

      function Pt(FF, jF, pF) {
        if (!qo(FF)) return null;
        const oF = Ut(FF, "@context");
        if ("string" != typeof oF || !/^https?:\/\/schema\.org\/?$/.test(oF)) return null;
        const vF = kt(FF, jF, pF);
        return vF ? HF({
          "@context": "https://schema.org"
        }, vF) : null
      }

      function Nt(FF) {
        var jF;
        return "SCRIPT" === FF.nodeName && "application/ld+json" === (null === (jF = FF.getAttribute("type")) || void 0 === jF ? void 0 : jF.trim().toLowerCase())
      }

      function FK(FF, jF, pF) {
        if ("string" == typeof jF ? FF.classList.contains(jF) : jF && Array.from(FF.classList).some((FF => (jF.lastIndex = 0, jF.test(FF))))) return !0;
        try {
          return !!pF && FF.matches(pF)
        } catch (FF) {
          return !1
        }
      }

      function jK(FF, jF, pF) {
        for (let HF = FF; HF;) {
          if (FK(HF, jF, pF)) return !0;
          const FF = HF.parentNode;
          HF = HF.parentElement || (FF && FF.nodeType === FF.DOCUMENT_FRAGMENT_NODE ? FF.host : null)
        }
        return !1
      }

      function pK(FF) {
        return Nt(FF) ? [FF] : FF.nodeType !== FF.ELEMENT_NODE ? [] : Array.from(FF.querySelectorAll("script")).filter(Nt)
      }

      function HK(FF) {
        return qo(FF) ? FF.network_timing : FF
      }
      const oK = fo("[SessionRecording]"),
        vK = [1, 2, 3, 4, 5, 6, 7, 12],
        WK = FF => ({
          rrwebMethod: FF,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function tK() {
        var FF;
        return null == vo || null === (FF = vo.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.rrweb
      }

      function KK() {
        var FF;
        return null === (FF = tK()) || void 0 === FF ? void 0 : FF.record
      }

      function zK(FF) {
        try {
          return JSON.stringify(FF)
        } catch (jF) {
          if (jF instanceof RangeError) throw jF;
          return JSON.stringify(FF, MW())
        }
      }

      function CK(FF) {
        return gt(function(FF, jF) {
          void 0 === jF && (jF = {});
          var pF = function() {
              var FF = 4294967295;
              return {
                p(jF) {
                  for (var pF = FF, HF = 0; jF.length > HF; ++HF) pF = Ct[255 & pF ^ jF[HF]] ^ pF >>> 8;
                  FF = pF
                },
                d: () => 4294967295 ^ FF
              }
            }(),
            HF = FF.length;
          pF.p(FF);
          var oF, vF, WF, tF, KF = (tF = 10 + ((oF = jF).filename && oF.filename.length + 1 || 0), function(FF, jF, pF, HF, oF, vF) {
              var WF = FF.length,
                tF = new fW(HF + WF + 5 * (1 + Math.floor(WF / 7e3)) + 8),
                KF = tF.subarray(HF, tF.length - 8),
                zF = 0;
              if (!jF || 8 > WF)
                for (var CF = 0; WF >= CF; CF += 65535) {
                  var qF = CF + 65535;
                  WF > qF ? zF = tt(KF, zF, FF.subarray(CF, qF)) : (KF[CF] = vF, zF = tt(KF, zF, FF.subarray(CF, WF)))
                } else {
                  for (var gF = zt[jF - 1], iF = gF >>> 13, lF = 8191 & gF, sF = (1 << pF) - 1, ZF = new aW(32768), yF = new aW(sF + 1), JF = Math.ceil(pF / 3), RF = 2 * JF, DF = function(jF) {
                      return (FF[jF] ^ FF[jF + 1] << JF ^ FF[jF + 2] << RF) & sF
                    }, hF = new VW(25e3), bF = new aW(288), OF = new aW(32), YF = 0, XF = 0, QF = (CF = 0, 0), mF = 0, IF = 0; WF > CF; ++CF) {
                    var MF = DF(CF),
                      TF = 32767 & CF,
                      LF = yF[MF];
                    if (ZF[TF] = LF, yF[MF] = TF, CF >= mF) {
                      var xF = WF - CF;
                      if ((YF > 7e3 || QF > 24576) && xF > 423) {
                        zF = Kt(FF, KF, 0, hF, bF, OF, XF, QF, IF, CF - IF, zF), QF = YF = XF = 0, IF = CF;
                        for (var fF = 0; 286 > fF; ++fF) bF[fF] = 0;
                        for (fF = 0; 30 > fF; ++fF) OF[fF] = 0
                      }
                      var aF = 2,
                        VF = 0,
                        EF = lF,
                        dF = TF - LF & 32767;
                      if (xF > 2 && MF == DF(CF - dF))
                        for (var nF = Math.min(iF, xF) - 1, BF = Math.min(32767, CF), AF = Math.min(258, xF); BF >= dF && --EF && TF != LF;) {
                          if (FF[CF + aF] == FF[CF + aF - dF]) {
                            for (var UF = 0; AF > UF && FF[CF + UF] == FF[CF + UF - dF]; ++UF);
                            if (UF > aF) {
                              if (aF = UF, VF = dF, UF > nF) break;
                              var eF = Math.min(dF, UF - 2),
                                GF = 0;
                              for (fF = 0; eF > fF; ++fF) {
                                var SF = CF - dF + fF + 32768 & 32767,
                                  wF = SF - ZF[SF] + 32768 & 32767;
                                wF > GF && (GF = wF, LF = SF)
                              }
                            }
                          }
                          dF += (TF = LF) - (LF = ZF[TF]) + 32768 & 32767
                        }
                      if (VF) {
                        hF[QF++] = 268435456 | UW[aF] << 18 | eW[VF];
                        var cF = 31 & UW[aF],
                          uF = 31 & eW[VF];
                        XF += EW[cF] + dW[uF], ++bF[257 + cF], ++OF[uF], mF = CF + aF, ++YF
                      } else hF[QF++] = FF[CF], ++bF[FF[CF]]
                    }
                  }
                  zF = Kt(FF, KF, vF, hF, bF, OF, XF, QF, IF, CF - IF, zF)
                }
              return Ft(tF, 0, HF + NW(zF) + 8)
            }(vF = FF, null == (WF = jF).level ? 6 : WF.level, null == WF.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(vF.length)))) : 12 + WF.mem, tF, 0, !0)),
            zF = KF.length;
          return function(FF, jF) {
            var pF = jF.filename;
            if (FF[0] = 31, FF[1] = 139, FF[2] = 8, FF[8] = 2 > jF.level ? 4 : 9 == jF.level ? 2 : 0, FF[9] = 3, 0 != jF.mtime && qt(FF, 4, Math.floor(new Date(jF.mtime || Date.now()) / 1e3)), pF) {
              FF[3] = 8;
              for (var HF = 0; pF.length >= HF; ++HF) FF[HF + 10] = pF.charCodeAt(HF)
            }
          }(KF, jF), qt(KF, zF - 8, pF.d()), qt(KF, zF - 4, HF), KF
        }(function(FF) {
          var jF = FF.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(FF);
          for (var pF = new fW(FF.length + (FF.length >>> 1)), HF = 0, oF = function(FF) {
              pF[HF++] = FF
            }, vF = 0; jF > vF; ++vF) {
            if (HF + 5 > pF.length) {
              var WF = new fW(HF + 8 + (jF - vF << 1));
              WF.set(pF), pF = WF
            }
            var tF = FF.charCodeAt(vF);
            128 > tF ? oF(tF) : 2048 > tF ? (oF(192 | tF >>> 6), oF(128 | 63 & tF)) : tF > 55295 && 57344 > tF ? (oF(240 | (tF = 65536 + (1047552 & tF) | 1023 & FF.charCodeAt(++vF)) >>> 18), oF(128 | tF >>> 12 & 63), oF(128 | tF >>> 6 & 63), oF(128 | 63 & tF)) : (oF(224 | tF >>> 12), oF(128 | tF >>> 6 & 63), oF(128 | 63 & tF))
          }
          return Ft(pF, 0, HF)
        }(zK(FF))), !0)
      }

      function qK(FF) {
        return gK.apply(this, arguments)
      }

      function gK() {
        return gK = vF((function*(FF) {
          const jF = yield function(FF) {
            return Io.apply(this, arguments)
          }(zK(FF), Zt.DEBUG, {
            rethrow: !0
          });
          return gt(new Uint8Array(yield jF.arrayBuffer()), !0)
        })), gK.apply(this, arguments)
      }
      let iK, lK;
      const sK = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let ZK = !1;

      function yK(FF) {
        var jF;
        return zo(FF) && 0 === FF.length ? (iK = null !== (jF = iK) && void 0 !== jF ? jF : CK([]), iK) : CK(FF)
      }

      function JK(FF) {
        return RK.apply(this, arguments)
      }

      function RK() {
        return (RK = vF((function*(FF) {
          var jF;
          return zo(FF) && 0 === FF.length ? iK || (lK = null !== (jF = lK) && void 0 !== jF ? jF : qK([]).then((FF => (iK = FF, FF))).catch((FF => {
            throw iK = void 0, lK = void 0, FF
          })), lK) : qK(FF)
        }))).apply(this, arguments)
      }

      function DK(FF) {
        return sK && !ZK && function(FF) {
          return 2 === FF.type || 3 === FF.type && (0 === FF.data.source || 8 === FF.data.source)
        }(FF)
      }

      function hK(FF) {
        return {
          event: FF,
          size: LW(FF)
        }
      }

      function bK(FF, jF) {
        return HF(HF({}, FF), {}, {
          data: jF,
          cv: "2024-10"
        })
      }

      function OK(FF, jF) {
        return HF(HF({}, FF), {}, {
          cv: "2024-10",
          data: HF(HF({}, FF.data), jF)
        })
      }

      function YK(FF) {
        try {
          if (2 === FF.type) return hK(bK(FF, CK(FF.data)));
          if (3 === FF.type && 0 === FF.data.source) return hK(OK(FF, {
            texts: yK(FF.data.texts),
            attributes: yK(FF.data.attributes),
            removes: yK(FF.data.removes),
            adds: yK(FF.data.adds)
          }));
          if (3 === FF.type && 8 === FF.data.source) return hK(OK(FF, {
            adds: FF.data.adds ? CK(FF.data.adds) : void 0,
            removes: FF.data.removes ? CK(FF.data.removes) : void 0
          }))
        } catch (FF) {
          oK.warn("could not compress event - will use uncompressed event", FF)
        }
        return {
          event: FF,
          size: TW(FF)
        }
      }

      function XK() {
        return (XK = vF((function*(FF) {
          try {
            if (2 === FF.type) return hK(bK(FF, yield qK(FF.data)));
            if (3 === FF.type && 0 === FF.data.source) {
              const [jF, pF, HF, oF] = yield Promise.all([JK(FF.data.texts), JK(FF.data.attributes), JK(FF.data.removes), JK(FF.data.adds)]);
              return hK(OK(FF, {
                texts: jF,
                attributes: pF,
                removes: HF,
                adds: oF
              }))
            }
            if (3 === FF.type && 8 === FF.data.source) {
              const [jF, pF] = yield Promise.all([FF.data.adds ? qK(FF.data.adds) : void 0, FF.data.removes ? qK(FF.data.removes) : void 0]);
              return hK(OK(FF, {
                adds: jF,
                removes: pF
              }))
            }
          } catch (jF) {
            return (FF => {
              if (!FF || "object" != typeof FF) return !1;
              const jF = "name" in FF ? String(FF.name) : "";
              return (FF => !(!FF || "object" != typeof FF) && "NotReadableError" === ("name" in FF ? String(FF.name) : ""))(FF) || jF === Oo
            })(jF) && (ZK = !0), oK.warn("could not compress event asynchronously - trying synchronous compression", jF), YK(FF)
          }
          return {
            event: FF,
            size: TW(FF)
          }
        }))).apply(this, arguments)
      }

      function QK(FF, jF) {
        return 5 === FF.type && FF.data.tag === jF
      }

      function mK(FF) {
        return QK(FF, "sessionIdle")
      }

      function IK(FF) {
        return QK(FF, "$session_ending")
      }

      function MK(FF) {
        return QK(FF, "$session_starting")
      }
      var TK = class {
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
          return Qt(this._instance.get_property(ev), this.sessionId)
        }
        get zt() {
          var FF;
          const jF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.sampleRate;
          return yo(jF) ? jF : null
        }
        get ie() {
          var FF, jF;
          return null !== (FF = null === (jF = this.re) || void 0 === jF ? void 0 : jF.getMinimumDuration(this.sessionId)) && void 0 !== FF ? FF : null
        }
        constructor(FF, jF) {
          this._instance = FF, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (FF, jF, pF) => {
            var HF, oF, vF, WF;
            if (!pF) return;
            if (FF === this.Xt && jF === this.je) return;
            const tF = !pF.noSessionId && (pF.activityTimeout || pF.sessionPastMaximumLength),
              KF = this.Xt,
              zF = this.je;
            var CF;
            if (tF && this.Vt("$session_ending", {
                currentSessionId: KF,
                currentWindowId: zF,
                nextSessionId: FF,
                nextWindowId: jF,
                changeReason: pF,
                lastActivityTimestamp: this.le,
                flushed_size: null === (CF = this.Be) || void 0 === CF ? void 0 : CF.currentTrackedSize(KF)
              }), null === (HF = this._instance.persistence) || void 0 === HF || HF.unregister("$debug_first_full_snapshot_timestamp"), null === (oF = tK()) || void 0 === oF || null === (vF = oF.resetMaxDepthState) || void 0 === vF || vF.call(oF), this.Vt("$session_id_change", {
                sessionId: FF,
                windowId: jF,
                changeReason: pF
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === FF && this.je === jF)) {
              const jF = this.Xt !== FF && !1 !== this.de;
              this.de = "unknown", this.He(jF)
            }
            tF && this.Vt("$session_starting", {
              previousSessionId: KF,
              previousWindowId: zF,
              nextSessionId: FF,
              nextWindowId: jF,
              changeReason: pF,
              lastActivityTimestamp: this.le
            }), null === (WF = this.re) || void 0 === WF || WF.makeSamplingDecisions(FF)
          }, this.Ue = !1, this.We = () => {
            var FF;
            return (null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var FF, jF;
            if (0 === this.Rt.data.length) return null;
            const pF = null === (FF = this.Rt.data[0]) || void 0 === FF ? void 0 : FF.timestamp,
              HF = null === (jF = this.Rt.data[this.Rt.data.length - 1]) || void 0 === jF ? void 0 : jF.timestamp;
            return yo(pF) && yo(HF) ? HF - pF : null
          }, this.Ge = () => {
            var FF, jF;
            const pF = this.ie;
            if (!yo(pF)) return !1;
            if (null === (FF = null === (jF = this._instance.config.session_recording) || void 0 === jF ? void 0 : jF.strictMinimumDuration) || void 0 === FF || !FF) {
              const FF = this.Qe;
              return yo(FF) && FF >= 0 && pF > FF
            }
            if (this.We()) return !1;
            const HF = this.Ve();
            return !!so(HF) || pF > HF || (null === (oF = this._instance.persistence) || void 0 === oF || oF.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var oF
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == po ? void 0 : po.visibilityState) && ("visible" === po.visibilityState && (this.Je = !0), this.Vt("window " + po.visibilityState, {}))
          }, this.Je = null == jF || jF;
          const {
            sessionId: pF,
            windowId: HF,
            sessionStartTimestamp: oF
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = pF, this.je = HF, this._sessionStartTimestamp = oF, this.et = new YW(this._instance), this.Y = new OW(this._instance), this.tt = new XW(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || oK.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new yt(this._instance)
        }
        setDocumentWasEverVisible(FF) {
          FF && (this.Je = !0)
        }
        get ln() {
          var FF, jF, pF, HF, oF, vF, WF, tF, KF;
          const zF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.masking,
            CF = {
              maskAllInputs: null === (jF = this._instance.config.session_recording) || void 0 === jF ? void 0 : jF.maskAllInputs,
              maskTextSelector: null === (pF = this._instance.config.session_recording) || void 0 === pF ? void 0 : pF.maskTextSelector,
              blockSelector: null === (HF = this._instance.config.session_recording) || void 0 === HF ? void 0 : HF.blockSelector,
              maskAllElementAttributes: null === (oF = this._instance.config.session_recording) || void 0 === oF ? void 0 : oF.maskAllElementAttributes
            },
            qF = null !== (vF = null == CF ? void 0 : CF.maskAllInputs) && void 0 !== vF ? vF : null == zF ? void 0 : zF.maskAllInputs,
            gF = null !== (WF = null == CF ? void 0 : CF.maskTextSelector) && void 0 !== WF ? WF : null == zF ? void 0 : zF.maskTextSelector,
            iF = null !== (tF = null == CF ? void 0 : CF.blockSelector) && void 0 !== tF ? tF : null == zF ? void 0 : zF.blockSelector,
            lF = null !== (KF = null == CF ? void 0 : CF.maskAllElementAttributes) && void 0 !== KF ? KF : null == zF ? void 0 : zF.maskAllElementAttributes;
          return go(qF) && go(gF) && go(iF) && go(lF) ? void 0 : {
            maskAllInputs: null == qF || qF,
            maskTextSelector: gF,
            blockSelector: iF,
            maskAllElementAttributes: lF
          }
        }
        un() {
          var FF;
          if (this.xe) return;
          const jF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.masking;
          if (Zo(jF)) return;
          const pF = this._instance.config.session_recording,
            HF = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((FF => {
              const HF = null == pF ? void 0 : pF[FF],
                oF = jF[FF];
              return !go(HF) && HF !== oF
            }));
          0 !== HF.length && (this.xe = !0, oK.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + HF.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == pF ? void 0 : pF.maskAllInputs,
              maskTextSelector: null == pF ? void 0 : pF.maskTextSelector,
              blockSelector: null == pF ? void 0 : pF.blockSelector,
              maskAllElementAttributes: null == pF ? void 0 : pF.maskAllElementAttributes
            },
            project: jF
          }))
        }
        get cn() {
          var FF;
          return Do(null === (FF = this._instance.config.session_recording.canvasCapture) || void 0 === FF ? void 0 : FF.resolutionScale, .1, 1, fo("canvas recording resolution scale"), 1)
        }
        get dn() {
          var FF, jF, pF, HF, oF, vF, WF;
          const tF = this._instance.config.session_recording.captureCanvas,
            KF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.canvasRecording,
            zF = null !== (jF = null !== (pF = null == tF ? void 0 : tF.recordCanvas) && void 0 !== pF ? pF : null == KF ? void 0 : KF.enabled) && void 0 !== jF && jF,
            CF = null !== (HF = null !== (oF = null == tF ? void 0 : tF.canvasFps) && void 0 !== oF ? oF : null == KF ? void 0 : KF.fps) && void 0 !== HF ? HF : 4;
          let qF = null !== (vF = null !== (WF = null == tF ? void 0 : tF.canvasQuality) && void 0 !== WF ? WF : null == KF ? void 0 : KF.quality) && void 0 !== vF ? vF : .4;
          if ("string" == typeof qF) {
            const FF = parseFloat(qF);
            qF = isNaN(FF) ? .4 : FF
          }
          return {
            enabled: zF,
            fps: Do(CF, 0, 12, fo("canvas recording fps"), 4),
            quality: Do(qF, 0, 1, fo("canvas recording quality"), .4)
          }
        }
        get hn() {
          var FF;
          const jF = !!(null === (FF = this.ne) || void 0 === FF ? void 0 : FF.consoleLogRecordingEnabled),
            pF = this._instance.config.enable_recording_console_log;
          return null != pF ? pF : jF
        }
        get Cq() {
          var FF, jF, pF;
          const HF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.networkPayloadCapture,
            oF = {
              recordHeaders: null === (jF = this._instance.config.session_recording) || void 0 === jF ? void 0 : jF.recordHeaders,
              recordBody: null === (pF = this._instance.config.session_recording) || void 0 === pF ? void 0 : pF.recordBody
            },
            vF = (null == oF ? void 0 : oF.recordHeaders) || (null == HF ? void 0 : HF.recordHeaders),
            WF = (null == oF ? void 0 : oF.recordBody) || (null == HF ? void 0 : HF.recordBody),
            tF = HK(this._instance.config.capture_performance),
            KF = HK(null == HF ? void 0 : HF.capturePerformance),
            zF = !!(Jo(tF) ? tF : KF);
          return vF || WF || zF ? {
            recordHeaders: vF,
            recordBody: WF,
            recordPerformance: zF
          } : void 0
        }
        vn() {
          var FF, jF;
          const pF = [],
            oF = null === (FF = vo.__PosthogExtensions__) || void 0 === FF || null === (FF = FF.rrwebPlugins) || void 0 === FF ? void 0 : FF.getRecordConsolePlugin;
          oF && this.hn && pF.push(oF());
          const vF = null === (jF = vo.__PosthogExtensions__) || void 0 === jF || null === (jF = jF.rrwebPlugins) || void 0 === jF ? void 0 : jF.getRecordNetworkPlugin;
          if (this.Cq && Co(vF))
            if (!Eo.includes(Ho.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const FF = Co(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              pF.push(vF(HF(HF({}, ((FF, jF, pF) => {
                const oF = {
                    payloadSizeLimitBytes: pv.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...pv.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...jF.payloadHostDenyList || [], ...pv.payloadHostDenyList]
                  },
                  vF = !1 !== FF.session_recording.recordHeaders && jF.recordHeaders,
                  WF = !1 !== FF.session_recording.recordBody && jF.recordBody,
                  tF = !1 !== FF.capture_performance && jF.recordPerformance,
                  KF = (FF => {
                    const jF = jv(FF);
                    return FF => ((null == FF ? void 0 : FF.requestBody) && (FF.requestBody = Kv(FF.requestBody, FF.requestHeaders, jF, "Request")), (null == FF ? void 0 : FF.responseBody) && (FF.responseBody = Kv(FF.responseBody, FF.responseHeaders, jF, "Response")), FF)
                  })(oF),
                  zF = jF => {
                    return KF(((FF, jF, pF) => {
                      var HF;
                      if (null == pF ? void 0 : pF(FF.name)) return;
                      const oF = no(FF.name);
                      let vF = 0 === jF.indexOf("http") ? null === (HF = no(jF)) || void 0 === HF ? void 0 : HF.pathname : jF;
                      "/" === vF && (vF = "");
                      const WF = null == oF ? void 0 : oF.pathname.replace(vF || "", "");
                      return oF && WF && tv.some((FF => 0 === WF.indexOf(FF))) ? void 0 : FF
                    })((Wv((HF = jF).requestHeaders), Wv(HF.responseHeaders), HF), FF.api_host, pF));
                    var HF
                  },
                  CF = Co(FF.session_recording.maskNetworkRequestFn);
                return CF && Co(FF.session_recording.maskCapturedNetworkRequestFn) ? xo.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : CF && (FF.session_recording.maskCapturedNetworkRequestFn = jF => {
                  const pF = FF.session_recording.maskNetworkRequestFn({
                    url: jF.name
                  });
                  return !pF && jF.isInitial ? pF : HF(HF({}, jF), {}, {
                    name: null == pF ? void 0 : pF.url
                  })
                }), oF.maskRequestFn = Co(FF.session_recording.maskCapturedNetworkRequestFn) ? jF => {
                  var pF, HF;
                  const oF = zF(jF);
                  if (!oF) return;
                  const vF = oF.isInitial ? {
                      name: "",
                      entryType: oF.entryType,
                      startTime: oF.startTime,
                      duration: oF.duration,
                      endTime: oF.endTime,
                      timeOrigin: oF.timeOrigin,
                      timestamp: oF.timestamp,
                      isInitial: !0
                    } : void 0,
                    WF = null === (pF = (HF = FF.session_recording).maskCapturedNetworkRequestFn) || void 0 === pF ? void 0 : pF.call(HF, oF);
                  return Zo(WF) && vF ? (Cv.add(vF), vF) : null != WF ? WF : void 0
                } : FF => function(FF) {
                  if (!go(FF)) return FF.requestBody = zv(FF.requestBody, "Request"), FF.responseBody = zv(FF.responseBody, "Response"), FF
                }(zF(FF)), HF(HF(HF({}, pv), oF), {}, {
                  recordHeaders: vF,
                  recordBody: WF,
                  recordPerformance: tF,
                  recordInitialRequests: tF,
                  streamNetworkBody: !0 === FF.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Cq, FF)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else oK.info("NetworkCapture not started because we are on localhost.");
          return pF
        }
        pn(FF) {
          return this._instance.config.disable_capture_url_hashes ? bo(FF) : FF
        }
        mn(FF) {
          const jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? bo(FF) : this.pn(FF),
            pF = this._instance.config.mask_personal_data_properties ? [...Mt, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(FF, jF) {
            if (!FF || !jF || !jF.length) return FF;
            const pF = FF.split("#"),
              HF = pF[1],
              oF = (pF[0] || "").split("?"),
              vF = oF[1],
              WF = oF[0],
              tF = (vF || "").split("&"),
              KF = [];
            for (let CF = 0; tF.length > CF; CF++) {
              const FF = tF[CF].split("=");
              zo(FF) && (jF.includes(FF[0]) ? KF.push(FF[0] + "=<masked>") : KF.push(tF[CF]))
            }
            let zF = WF;
            return null != vF && (zF += "?" + KF.join("&")), null != HF && (zF += "#" + HF), zF
          }(jF, pF))
        }
        gn(FF) {
          const jF = this._instance.config.session_recording;
          if (jF.maskCapturedNetworkRequestFn) {
            var pF;
            const HF = jF.maskCapturedNetworkRequestFn({
              name: FF
            });
            return null !== (pF = null == HF ? void 0 : HF.name) && void 0 !== pF ? pF : null == HF ? void 0 : HF.url
          }
          if (jF.maskNetworkRequestFn) {
            const pF = jF.maskNetworkRequestFn({
              url: FF
            });
            return null == pF ? void 0 : pF.url
          }
          return FF
        }
        yn(FF) {
          try {
            return FF.rrwebMethod(), !0
          } catch (jF) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: FF.enqueuedAt || Date.now(),
              attempt: FF.attempt + 1,
              rrwebMethod: FF.rrwebMethod
            }) : oK.warn("could not emit queued rrweb event.", jF, FF), !1
          }
        }
        Vt(FF, jF) {
          return this.yn(WK((() => KK().addCustomEvent(FF, jF))))
        }
        bn() {
          var FF;
          return this.ae && !0 === (null === (FF = this._instance.config.session_recording) || void 0 === FF ? void 0 : FF.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(FF) {
          if (!this.bn()) return !1;
          try {
            const jF = KK();
            return !!jF && (jF.addCustomEvent("$json_ld", FF), this.bn())
          } catch (FF) {
            return !1
          }
        }
        kn() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var jF;
            return null === (jF = this._n) || void 0 === jF ? void 0 : jF.scan(FF)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Fo) return;
            const FF = new URL(Fo.location.href),
              jF = this.mn(FF.origin + FF.pathname + FF.search);
            this.xn !== jF && (this.xn = jF, this.Vt("$url_changed", {
              href: jF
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
          return this.yn(WK((() => KK().takeFullSnapshot())))
        }
        get In() {
          var FF, jF, pF;
          if ((null === (FF = this.re) || void 0 === FF ? void 0 : FF.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var HF;
            const FF = null === (HF = this._instance.config.session_recording) || void 0 === HF ? void 0 : HF.trigger_pending_buffer_interval_millis;
            return yo(FF) && Number.isFinite(FF) && FF >= 1e3 && 36e5 >= FF ? FF : 6e4
          }
          return null !== (jF = null === (pF = this._instance.config.session_recording) || void 0 === pF ? void 0 : pF.full_snapshot_interval_millis) && void 0 !== jF ? jF : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (FF = this._n) || void 0 === FF || FF.scan(), clearInterval(this.Tn), oK.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var FF;
          this.Y.urlBlocked && (null === (FF = this._n) || void 0 === FF || FF.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), oK.info("recording resumed"))
        }
        $n(FF, jF) {
          var pF;
          if ("event" === FF && this.Rn(), !this.ue && (null === (pF = this.re) || void 0 === pF ? void 0 : pF.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var HF, oF;
              const pF = "url" === FF ? Gv : Sv;
              null === (HF = this._instance.persistence) || void 0 === HF || HF.register({
                [pF]: this.sessionId
              }), null === (oF = this.re) || void 0 === oF || oF.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(FF + "_trigger_matched", {
                ["url" === FF ? "matchedUrl" : "matchedEvent"]: jF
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
          let jF;
          try {
            jF = qo(FF) ? FF : JSON.parse(FF)
          } catch (FF) {
            return void oK.warn("persisted remote config for session recording is invalid and will be ignored", FF)
          }
          if (!this.isStarted && !this.Ue) {
            var pF;
            const HF = null !== (pF = jF.cache_timestamp) && void 0 !== pF ? pF : Date.now();
            if (Date.now() - HF > 36e5) return void oK.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: HF,
              persistedConfig: FF
            })
          }
          return jF
        }
        On(FF, jF, pF) {
          this._instance.get_property(FF) && (jF(), pF())
        }
        start(FF) {
          var jF, pF;
          const HF = this.ne;
          if (!HF) return void oK.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const FF = !1 !== this.de && !this.we;
            this.Ke(FF ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = FF, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: oF,
            windowId: vF,
            sessionStartTimestamp: WF
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = oF, this.je = vF, this._sessionStartTimestamp = WF, this.Ln(), null === (jF = this._instance.persistence) || void 0 === jF || jF.unregister("$debug_first_full_snapshot_timestamp"), (null == HF ? void 0 : HF.endpoint) && (this.oe = null == HF ? void 0 : HF.endpoint), this.re = 2 === (null == HF ? void 0 : HF.version) && (null == HF ? void 0 : HF.triggerGroups) && HF.triggerGroups.length > 0 ? new It(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new mt(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(HF), null === (pF = this.Wt) || void 0 === pF || pF.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((FF, jF) => this.$n(FF, jF))), this.On(nv, (() => {
            this.overrideSampling()
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(nv)
          })), this.On(Bv, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(Bv)
          })), this.On(Uv, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(Uv)
          })), this.On(Av, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(Av)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Vo(Fo, "beforeunload", this.Ze), Vo(Fo, "pagehide", this.en), Vo(Fo, "offline", this.nn), Vo(Fo, "online", this.rn), Vo(po, "visibilitychange", this.sn), !this.De && Co(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Co(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((FF, jF, pF) => {
              var HF;
              null === (HF = this.Ne) || void 0 === HF || HF.call(this), this.Ne = void 0, this.qe(FF, jF, pF)
            }))
          })) : Co(this.Yt.on) || oK.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Zo(this.Le) && (this.Le = this._instance.on("eventCaptured", (FF => {
            try {
              if ("$pageview" === FF.event) {
                const jF = (null == FF ? void 0 : FF.properties.$current_url) ? this.mn(FF.properties.$current_url) : "";
                if (!jF) return;
                this.Vt("$pageview", {
                  href: jF
                })
              }
            } catch (FF) {
              oK.error("Could not add $pageview to rrweb session", FF)
            }
          }))), "active" === this.status && this.qt(FF || "recording_initialized"))
        }
        Fn() {
          var FF, jF, pF, HF, oF, vF;
          null == Fo || Fo.removeEventListener("beforeunload", this.Ze), null == Fo || Fo.removeEventListener("pagehide", this.en), null == Fo || Fo.removeEventListener("offline", this.nn), null == Fo || Fo.removeEventListener("online", this.rn), null == po || po.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (FF = this.Le) || void 0 === FF || FF.call(this), this.Le = void 0, null === (jF = this.Wt) || void 0 === jF || jF.call(this), this.Wt = void 0, null === (pF = this.De) || void 0 === pF || pF.call(this), this.De = void 0, null === (HF = this.Fe) || void 0 === HF || HF.call(this), this.Fe = void 0, null === (oF = this.Ne) || void 0 === oF || oF.call(this), this.Ne = void 0, null === (vF = this.re) || void 0 === vF || vF.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var FF, jF;
          null === (FF = this.Bn) || void 0 === FF || FF.stop(), this.ce = [], null === (jF = this._n) || void 0 === jF || jF.stop(), this._n = void 0, this.ae = !1;
          try {
            var pF;
            null === (pF = this.se) || void 0 === pF || pF.call(this)
          } catch (FF) {
            oK.warn("could not stop rrweb", FF)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const FF = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            FF === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), oK.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), oK.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), oK.info("stopped")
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
            var jF, pF;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (jF = tK()) || void 0 === jF || null === (pF = jF.resetSnapshotCostState) || void 0 === pF || pF.call(jF), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(FF ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(FF) {
          let {
            preserveLogDedup: jF = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !go(FF), this.Hn = FF, go(FF)) return void(jF || (this.Vn = void 0));
          if (this.Ue) return;
          const pF = `${this.sessionId}:${FF}`;
          pF !== this.Vn && (this.Vn = pF, oK.info(`holding buffer: ${FF}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: FF = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, FF && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), oK.info("discarded")
        }
        Qn(FF, jF, pF, HF, oF) {
          if (-1 === pF) return this.me += 1, void oK.warn("could not stringify event - dropping it to keep the rest of the recording");
          const vF = {
            $snapshot_bytes: pF,
            $snapshot_data: jF,
            $session_id: HF,
            $window_id: oF
          };
          "disabled" !== this.status ? (this.Zn(FF, HF), this.Jn(vF)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (FF) {
            this.Se || (this.Se = !0, oK.error("could not track full snapshot cost", FF))
          }
        }
        Xn() {
          var FF, jF;
          const pF = null === (FF = tK()) || void 0 === FF || null === (jF = FF.getLastSnapshotCost) || void 0 === jF ? void 0 : jF.call(FF);
          pF && pF !== this.Wn && (this.Wn = pF, 500 > pF.durationMs || oK.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(pF.durationMs),
            stylesheetMs: Math.round(pF.stylesheetMs),
            nodeCount: pF.nodeCount,
            cssRuleCount: pF.cssRuleCount,
            nonDeferrableCssRuleCount: pF.nonDeferrableCssRuleCount,
            deferredStylesheetCount: pF.deferredStylesheetCount
          }))
        }
        Zn(FF, jF) {
          2 !== FF.type ? 3 === FF.type && (go(this.Te) || this.Te === jF || this.Re === jF || (this.Re = jF, oK.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: jF
          }), this.jt())) : this.Te = jF
        }
        Yn(FF) {
          FF.counted && FF.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), FF.counted = !1, this.Ae = this.Ae.filter((jF => jF !== FF))
        }
        ti(FF, jF, pF) {
          FF.processed || FF.generation !== this.Oe || (FF.processed = !0, this.Qn(FF.event, jF, pF, FF.targetSessionId, FF.targetWindowId))
        }
        ei(FF) {
          try {
            let jF, pF = FF.event;
            if (FF.compressionEnabled) try {
              ({
                event: pF,
                size: jF
              } = YK(FF.event))
            } catch (FF) {
              oK.warn("could not process queued compression event - will use uncompressed event", FF)
            }
            go(jF) && (jF = TW(FF.event));
            try {
              this.ti(FF, pF, jF)
            } catch (FF) {
              oK.warn("could not capture queued compression event", FF)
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
              oK.warn("could not drain queued compression event", FF)
            }
          }))
        }
        ni(FF, jF, pF, HF) {
          var oF = this;
          const WF = {
            event: FF,
            compressionEnabled: jF,
            targetSessionId: pF,
            targetWindowId: HF,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(WF), this.$e += 1;
          const tF = (KF = vF((function*() {
            try {
              if (WF.processed) return;
              let pF, HF;
              try {
                const oF = jF ? DK(FF) ? yield function(FF) {
                  return XK.apply(this, arguments)
                }(FF): YK(FF): {
                  event: FF,
                  size: TW(FF)
                };
                pF = oF.event, HF = oF.size
              } catch (jF) {
                oK.warn("could not process queued compression event - will use uncompressed event", jF), pF = FF, HF = TW(FF)
              }
              oF.ti(WF, pF, HF)
            } finally {
              oF.Yn(WF)
            }
          })), function() {
            return KF.apply(this, arguments)
          });
          var KF;
          this.jn = this.jn ? this.jn.catch((() => {})).then(tF) : tF()
        }
        onRRwebEmit(FF) {
          var jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !FF || !qo(FF)) return;
          if (4 === FF.type) {
            const jF = this.mn(FF.data.href);
            if (this.xn = jF, !jF) return;
            FF.data.href = jF
          } else this.Sn();
          if (null === (jF = this.re) || void 0 === jF || jF.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((FF, jF) => this.$n(FF, jF))), this.Y.urlBlocked && (5 !== (CF = FF).type || "recording paused" !== CF.data.tag)) return;
          2 === FF.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (qF = this.Bn) || void 0 === qF || qF.reset(), null === (gF = this._instance.persistence) || void 0 === gF || gF.register_once({
            $debug_first_full_snapshot_timestamp: FF.timestamp
          }, void 0));
          const iF = 2 === FF.type && (null === (pF = this.re) || void 0 === pF ? void 0 : pF.hasPendingTriggers(this.sessionId));
          iF && this.ii();
          const lF = this.Bn ? this.Bn.throttleMutations(FF) : FF;
          if (!lF) return void(!0 === this.de && this.he++);
          const sF = function(FF) {
              const jF = FF;
              if (jF && qo(jF) && 6 === jF.type && qo(jF.data) && "rrweb/console@1" === jF.data.plugin) {
                jF.data.payload.payload.length > 10 && (jF.data.payload.payload = jF.data.payload.payload.slice(0, 10), jF.data.payload.payload.push("...[truncated]"));
                const pF = [];
                for (let FF = 0; jF.data.payload.payload.length > FF; FF++) pF.push(jF.data.payload.payload[FF] && jF.data.payload.payload[FF].length > 2e3 ? jF.data.payload.payload[FF].slice(0, 2e3) + "...[truncated]" : jF.data.payload.payload[FF]);
                return jF.data.payload.payload = pF, FF
              }
              return FF
            }(lF),
            ZF = function(FF) {
              return IK(FF) ? FF.data.payload : null
            }(sF),
            yF = function(FF) {
              return MK(FF) ? FF.data.payload : null
            }(sF),
            JF = function(FF) {
              return mK(FF) ? FF.data.payload : null
            }(sF);
          ZF || yF ? (null == ZF ? void 0 : ZF.lastActivityTimestamp) && (sF.timestamp = ZF.lastActivityTimestamp) : (null == JF ? void 0 : JF.sessionId) || this.ri(sF);
          const RF = null !== (HF = null !== (oF = null !== (vF = null == ZF ? void 0 : ZF.currentSessionId) && void 0 !== vF ? vF : null == yF ? void 0 : yF.nextSessionId) && void 0 !== oF ? oF : null == JF ? void 0 : JF.sessionId) && void 0 !== HF ? HF : this.Xt,
            DF = null !== (WF = null !== (tF = null !== (KF = null == ZF ? void 0 : ZF.currentWindowId) && void 0 !== KF ? KF : null == yF ? void 0 : yF.nextWindowId) && void 0 !== tF ? tF : null == JF ? void 0 : JF.windowId) && void 0 !== WF ? WF : this.je;
          if (!0 === this.de && ! function(FF) {
              return mK(FF) || IK(FF) || MK(FF)
            }(sF)) return void(function(FF) {
            return 2 === FF.type || 4 === FF.type || 3 === FF.type && 9 !== FF.data.source
          }(sF) && this.he++);
          2 === sF.type && (this.he = 0), JF && (sF.timestamp = JF.lastActivityTimestamp + JF.threshold);
          const hF = this.ae;
          this.ae = !0, iF ? this.kn(!0) : hF || this.kn();
          const bF = null === (zF = this._instance.config.session_recording.compress_events) || void 0 === zF || zF;
          if (5 === sF.type && "$json_ld" === sF.data.tag) {
            let jF;
            try {
              jF = Fo ? this.mn(Fo.location.href) : void 0
            } catch (FF) {}
            sF.data.href = jF
          }
          if (this.$e > 0 || bF && DK(sF)) return void this.ni(sF, bF, RF, DF);
          const {
            event: OF,
            size: YF
          } = bF ? YK(sF) : {
            event: sF,
            size: TW(sF)
          };
          this.Qn(sF, OF, YF, RF, DF)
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
          }) : WW
        }
        log(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var pF;
          null === (pF = this._instance.sessionRecording) || void 0 === pF || pF.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: jF,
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
            const jF = null == Fo || null === (FF = Fo.location) || void 0 === FF ? void 0 : FF.href;
            if (!jF) return;
            const pF = this.mn(jF);
            if (!pF) return;
            return new URL(pF).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((FF => 5 === (null == FF ? void 0 : FF.type) && !IK(FF) && !MK(FF)))
        }
        li() {
          var FF, jF;
          return null !== (FF = null === (jF = this.re) || void 0 === jF ? void 0 : jF.getPendingTriggerConditions(this.sessionId)) && void 0 !== FF ? FF : []
        }
        ui(FF) {
          if ("buffering" !== FF) return go(this.ci) || this._instance.register_for_session({
            [Nv]: []
          }), void(this.ci = void 0);
          const jF = this.li();
          if (0 === jF.length) return go(this.ci) || this._instance.register_for_session({
            [Nv]: []
          }), void(this.ci = void 0);
          const pF = jF.join(", "),
            HF = `${this.sessionId}:${pF}`;
          HF !== this.ci && (this.ci = HF, this._instance.register_for_session({
            [Nv]: jF
          }), oK.info(`buffering: ${pF}`))
        }
        di() {
          var FF;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.hi) && st.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, st.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const FF = st.Dt(this.an);
          st.Pt(this.an), qo(FF) && zo(FF.data) && 0 !== FF.data.length && zo(FF.sizes) && FF.sizes.length === FF.data.length && yo(FF.size) && FF.sessionId === this.Xt && FF.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = FF))
        }
        Ye() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var jF;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (FF && this.fi(), this.Rt);
          const pF = this.Rt;
          null === (jF = this.re) || void 0 === jF || jF.ensureSamplingDecision(this.sessionId);
          const oF = this.Ge(),
            vF = this.status;
          if (this.ui(vF), "buffering" === vF || "paused" === vF || "disabled" === vF || oF) return !FF || "active" !== vF && "sampled" !== vF || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== pF) return this.Rt;
          if (pF.data.length > 0) {
            var WF;
            const FF = this.oi();
            xW(pF).forEach((jF => {
              try {
                var pF;
                null === (pF = this.Be) || void 0 === pF || pF.trackSize(jF.sessionId, jF.size), this.mi(HF(HF(HF(HF({
                  $snapshot_bytes: jF.size,
                  $snapshot_data: jF.data,
                  $session_id: jF.sessionId,
                  $window_id: jF.windowId,
                  $lib: Zt.LIB_NAME,
                  $lib_version: Zt.LIB_VERSION,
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
                oK.warn("could not capture snapshot chunk - skipping it", FF)
              }
            })), go(this.pi) || (st.Pt(this.an), this.pi = void 0), null === (WF = this.re) || void 0 === WF || WF.onFlushComplete()
          }
          return this.tn()
        }
        Jn(FF) {
          var jF;
          const pF = 2 + ((null === (jF = this.Rt) || void 0 === jF ? void 0 : jF.data.length) || 0),
            HF = FF.$session_id,
            oF = this.Rt.sessionId !== HF;
          if (oF || !0 !== this.de && !this.ge && this.Rt.size + FF.$snapshot_bytes + pF > 943718.4) {
            const jF = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== jF) return;
            oF && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = HF, this.Rt.windowId = FF.$window_id
          }
          this.ge && (this.be || this.Rt.size + FF.$snapshot_bytes + pF > 943718.4) ? this.be = !0 : (this.Rt.size += FF.$snapshot_bytes, this.Rt.data.push(FF.$snapshot_data), this.Rt.sizes.push(FF.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var FF, jF;
          const pF = null === (FF = this.Rt) || void 0 === FF ? void 0 : FF.data[(null === (jF = this.Rt) || void 0 === jF ? void 0 : jF.data.length) - 1];
          return pF ? pF.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let FF = -1;
          for (let jF = this.Rt.data.length - 1; jF >= 0; jF--)
            if (4 === this.Rt.data[jF].type) {
              FF = jF;
              break
            } return 0 > FF ? this.tn() : (this.Rt.data = this.Rt.data.slice(FF), this.Rt.sizes = this.Rt.sizes.slice(FF), this.Rt.size = this.Rt.sizes.reduce(((FF, jF) => FF + jF), 0), this.Rt)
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
        qt(FF, jF) {
          this._instance.register_for_session({
            [vW]: FF
          }), oK.info(FF.replace("_", " "), jF), "session_id_changed" !== FF && this.Vt("$recording_started", HF({
            reason: FF
          }, jF))
        }
        gi(FF) {
          var jF;
          return 3 === FF.type && -1 !== vK.indexOf(null === (jF = FF.data) || void 0 === jF ? void 0 : jF.source)
        }
        ri(FF) {
          const jF = this.gi(FF);
          jF || !0 === this.de || FF.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: FF.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: pF,
            sessionId: HF
          } = this.Yt.checkAndGetSessionAndWindowId(!jF, FF.timestamp);
          let oF = !1;
          if (jF && (this.le = FF.timestamp, this.de)) {
            const jF = "unknown" === this.de;
            this.de = !1, jF || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: FF.type
            }), oF = !0)
          }
          const vF = this.Xt !== HF,
            WF = this.je !== pF;
          if (this.je = pF, this.Xt = HF, vF || WF) {
            const FF = vF && !1 !== this.de;
            FF && (this.de = "unknown"), this.He(FF)
          } else if (jF && this.Rn(), oF) {
            var tF;
            const FF = ["sampled", "active"].includes(this.status) || (null === (tF = this.re) || void 0 === tF ? void 0 : tF.hasPendingTriggers(this.sessionId));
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
            [HW]: this.yi,
            [oW]: this._e
          }
        }
        get yi() {
          var FF, jF, pF;
          return !!this.se && (null === (FF = null === (jF = KK()) || void 0 === jF || null === (pF = jF.isRecording) || void 0 === pF ? void 0 : pF.call(jF)) || void 0 === FF || FF)
        }
        Dn() {
          var FF;
          if (this.se) return;
          this._e = !0;
          const jF = {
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
            pF = this._instance.config.session_recording;
          for (const [CF, qF] of Object.entries(pF || {}))
            if (CF in jF)
              if ("maskInputOptions" === CF) jF.maskInputOptions = HF({
                password: !0
              }, qF);
              else if ("sampling" === CF) {
            const FF = null != qF ? qF : {},
              pF = {};
            go(FF.mousemove) || (pF.mousemove = FF.mousemove), go(FF.mouseInteraction) || (pF.mouseInteraction = FF.mouseInteraction), jF.sampling = pF
          } else jF[CF] = qF;
          var oF, vF, WF, tF;
          !0 === (null == pF ? void 0 : pF.captureJsonLd) && !0 !== jF.slimDOMOptions && "all" !== jF.slimDOMOptions && (jF.slimDOMOptions = HF(HF({}, jF.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (jF.recordCanvas = !0, jF.sampling = HF(HF({}, jF.sampling), {}, {
            canvas: this.dn.fps
          }), jF.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, jF.canvasResolutionScale = this.cn, jF.canvasMasking = {
            configured: () => {
              var FF;
              return Co(null === (FF = this._instance.config.session_recording) || void 0 === FF || null === (FF = FF.canvasCapture) || void 0 === FF ? void 0 : FF.maskRegionsFn)
            },
            regionsFn: FF => {
              var jF;
              const pF = null === (jF = this._instance.config.session_recording) || void 0 === jF || null === (jF = jF.canvasCapture) || void 0 === jF ? void 0 : jF.maskRegionsFn;
              if (Co(pF)) try {
                var HF;
                return null !== (HF = pF(FF)) && void 0 !== HF ? HF : null
              } catch (FF) {
                return this.Ie || (this.Ie = !0, oK.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", FF)), null
              }
            }
          }), this.ln && (jF.maskAllInputs = null === (oF = this.ln.maskAllInputs) || void 0 === oF || oF, jF.maskTextSelector = null !== (vF = this.ln.maskTextSelector) && void 0 !== vF ? vF : void 0, jF.blockSelector = null !== (WF = this.ln.blockSelector) && void 0 !== WF ? WF : void 0, jF.maskAllElementAttributes = null !== (tF = this.ln.maskAllElementAttributes) && void 0 !== tF && tF), jF.maskAllElementAttributes && jF.maskAttributeFn && (jF.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, oK.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const KF = KK();
          if (!KF) return void oK.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (FF = this.Bn) && void 0 !== FF ? FF : new it(KF, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (FF, jF) => {
              const pF = `Too many mutations on node '${FF}'. Rate limiting. This could be due to SVG animations or something similar`;
              oK.info(pF, {
                node: jF
              }), this.log("[SessionRecording] " + pF, "warn")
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
          const zF = this.vn();
          if (this.se = KF(HF(HF({
              emit: FF => {
                this.onRRwebEmit(FF)
              },
              plugins: zF,
              errorHandler: (FF, jF) => "rrweb" === jF && (this.Me || (this.Me = !0, oK.error("rrweb internal error - recording will continue but may be incomplete", FF)), !0)
            }, jF), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void oK.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == pF ? void 0 : pF.captureJsonLd) && po && (null == Fo ? void 0 : Fo.MutationObserver) && !this._n && (this._n = function(FF, jF, pF) {
            const HF = new WeakMap,
              oF = pF.getCaptureState || (() => !0);
            let vF = Tt;
            const WF = function(FF, jF) {
                const pF = jF.attributeFilter;
                return jF.maskAllElementAttributes || jF.maskAttributeFn || (null == pF ? void 0 : pF.length) && !pF.includes("id") ? ft : pF => {
                  const HF = FF.getElementById(pF);
                  return !!HF && "SCRIPT" !== HF.nodeName && (!jF.isRecordedElement || jF.isRecordedElement(HF)) && !jK(HF, jF.blockClass, jF.blockSelector)
                }
              }(FF, pF),
              tF = jF => {
                try {
                  const tF = oF();
                  if (!vF || !1 === tF || !jF.isConnected || jF.ownerDocument !== FF || function(FF, jF) {
                      return jK(FF, jF.blockClass, jF.blockSelector) || jK(FF, jF.maskTextClass, jF.maskTextSelector)
                    }(jF, pF)) return;
                  const KF = function(FF) {
                    let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ft,
                      pF = arguments.length > 2 ? arguments[2] : void 0;
                    if (!FF || FF.length > Tt) return null;
                    try {
                      const HF = JSON.parse(FF),
                        oF = {
                          maskUrl: pF,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        vF = zo(HF) ? HF.map((FF => Pt(FF, jF, oF))) : Pt(HF, jF, oF);
                      if (oF.exceeded || so(vF) || zo(vF) && (!vF.length || vF.some(so))) return null;
                      const WF = JSON.stringify(vF);
                      return WF.length > 2e4 ? null : [vF, WF]
                    } catch (FF) {
                      return null
                    }
                  }(jF.text, WF, pF.maskUrl);
                  if (!KF) return void HF.delete(jF);
                  const [zF, CF] = KF;
                  if (so(tF)) return void HF.set(jF, CF);
                  if (HF.get(jF) !== CF) {
                    if (CF.length > vF) return void(vF = 0);
                    pF.emit(zF) && (HF.set(jF, CF), vF -= CF.length)
                  }
                } catch (FF) {
                  return
                }
              };
            try {
              const pF = new jF((FF => {
                try {
                  if (!vF || !1 === oF()) return;
                  const jF = FF => {
                    for (const jF of pK(FF)) tF(jF)
                  };
                  for (const pF of FF)
                    if ("childList" === pF.type) Nt(pF.target) && tF(pF.target), pF.addedNodes.forEach(jF);
                    else if ("characterData" === pF.type) {
                    const FF = pF.target.parentNode;
                    FF && Nt(FF) && tF(FF)
                  } else "attributes" === pF.type && Nt(pF.target) && tF(pF.target)
                } catch (FF) {
                  return
                }
              }));
              return pF.observe(FF, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  vF && !1 !== oF() && pK(FF.documentElement).forEach((FF => {
                    jF && HF.delete(FF), tF(FF)
                  }))
                },
                stop: () => pF.disconnect()
              }
            } catch (FF) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(po, Fo.MutationObserver, {
            maskUrl: FF => this.mn(FF),
            attributeFilter: jF.attributeFilter,
            blockClass: jF.blockClass,
            blockSelector: jF.blockSelector,
            isRecordedElement: FF => KF.mirror.getId(FF) > 0,
            maskAllElementAttributes: jF.maskAllElementAttributes,
            maskAttributeFn: jF.maskAttributeFn,
            maskTextClass: jF.maskTextClass,
            maskTextSelector: jF.maskTextSelector,
            getCaptureState: () => {
              var FF;
              return !0 !== (null === (FF = this._instance.config.session_recording) || void 0 === FF ? void 0 : FF.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: FF => this.wn(FF)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Jo(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: jF,
            activePlugins: zF.map((FF => null == FF ? void 0 : FF.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(FF, jF) {
          return this.Vt(FF, jF)
        }
      };
      vo.__PosthogExtensions__ = vo.__PosthogExtensions__ || {}, vo.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: FF => ({
          name: "rrweb/console@1",
          observer: NH,
          options: FF
        }),
        getRecordNetworkPlugin: FF => ({
          name: "rrweb/network@1",
          observer: dv,
          options: FF
        })
      }, vo.__PosthogExtensions__.rrweb = {
        record: VH,
        version: "v2",
        wasMaxDepthReached: () => jp,
        resetMaxDepthState() {
          jp = !1, Fp = !1
        },
        getLastSnapshotCost: () => nF,
        getMutationCost: () => HF({}, GF),
        getDeferredStylesheetStats: () => HF({}, SF),
        getDiscardedDurationSamples: () => TF,
        getObserverInitFailures: () => rp.size ? Array.from(rp) : void 0,
        resetSnapshotCostState() {
          aF = 0, VF = 0, EF = 0, MF = 0, TF = 0, dF = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, nF = null, BF = null, AF = [], UF = 0, eF = 0, GF = {
            slowestBatchMs: 0
          }, SF = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, vo.__PosthogExtensions__.initSessionRecording = (FF, jF) => new TK(FF, jF)
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);