export const id = 73;
export const ids = [73];
export const modules = {
  42606: () => {
    ! function() {
      function DD(JD) {
        return (DD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
          return typeof DD
        } : function(DD) {
          return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
        })(JD)
      }

      function JD(JD, FD, kD) {
        return (FD = function(JD) {
          var FD = function(JD) {
            if ("object" != DD(JD) || !JD) return JD;
            var FD = JD[Symbol.toPrimitive];
            if (void 0 !== FD) {
              var kD = FD.call(JD, "string");
              if ("object" != DD(kD)) return kD;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(JD)
          }(JD);
          return "symbol" == DD(FD) ? FD : FD + ""
        }(FD)) in JD ? Object.defineProperty(JD, FD, {
          value: kD,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : JD[FD] = kD, JD
      }

      function FD(DD, JD) {
        var FD = Object.keys(DD);
        if (Object.getOwnPropertySymbols) {
          var kD = Object.getOwnPropertySymbols(DD);
          JD && (kD = kD.filter((function(JD) {
            return Object.getOwnPropertyDescriptor(DD, JD).enumerable
          }))), FD.push.apply(FD, kD)
        }
        return FD
      }

      function kD(DD) {
        for (var kD = 1; arguments.length > kD; kD++) {
          var sD = null != arguments[kD] ? arguments[kD] : {};
          kD % 2 ? FD(Object(sD), !0).forEach((function(FD) {
            JD(DD, FD, sD[FD])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(sD)) : FD(Object(sD)).forEach((function(JD) {
            Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(sD, JD))
          }))
        }
        return DD
      }

      function sD(DD, JD, FD, kD, sD, UD, xD) {
        try {
          var dD = DD[UD](xD),
            uD = dD.value
        } catch (DD) {
          return void FD(DD)
        }
        dD.done ? JD(uD) : Promise.resolve(uD).then(kD, sD)
      }

      function UD(DD) {
        return function() {
          var JD = this,
            FD = arguments;
          return new Promise((function(kD, UD) {
            var xD = DD.apply(JD, FD);

            function dD(DD) {
              sD(xD, kD, UD, dD, uD, "next", DD)
            }

            function uD(DD) {
              sD(xD, kD, UD, dD, uD, "throw", DD)
            }
            dD(void 0)
          }))
        }
      }
      const xD = ["type"];
      var dD = function(DD) {
          return DD[DD.DomContentLoaded = 0] = "DomContentLoaded", DD[DD.Load = 1] = "Load", DD[DD.FullSnapshot = 2] = "FullSnapshot", DD[DD.IncrementalSnapshot = 3] = "IncrementalSnapshot", DD[DD.Meta = 4] = "Meta", DD[DD.Custom = 5] = "Custom", DD[DD.Plugin = 6] = "Plugin", DD
        }({}),
        uD = function(DD) {
          return DD[DD.Mutation = 0] = "Mutation", DD[DD.MouseMove = 1] = "MouseMove", DD[DD.MouseInteraction = 2] = "MouseInteraction", DD[DD.Scroll = 3] = "Scroll", DD[DD.ViewportResize = 4] = "ViewportResize", DD[DD.Input = 5] = "Input", DD[DD.TouchMove = 6] = "TouchMove", DD[DD.MediaInteraction = 7] = "MediaInteraction", DD[DD.StyleSheetRule = 8] = "StyleSheetRule", DD[DD.CanvasMutation = 9] = "CanvasMutation", DD[DD.Font = 10] = "Font", DD[DD.Log = 11] = "Log", DD[DD.Drag = 12] = "Drag", DD[DD.StyleDeclaration = 13] = "StyleDeclaration", DD[DD.Selection = 14] = "Selection", DD[DD.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", DD[DD.CustomElement = 16] = "CustomElement", DD
        }({}),
        pD = function(DD) {
          return DD[DD.MouseUp = 0] = "MouseUp", DD[DD.MouseDown = 1] = "MouseDown", DD[DD.Click = 2] = "Click", DD[DD.ContextMenu = 3] = "ContextMenu", DD[DD.DblClick = 4] = "DblClick", DD[DD.Focus = 5] = "Focus", DD[DD.Blur = 6] = "Blur", DD[DD.TouchStart = 7] = "TouchStart", DD[DD.TouchMove_Departed = 8] = "TouchMove_Departed", DD[DD.TouchEnd = 9] = "TouchEnd", DD[DD.TouchCancel = 10] = "TouchCancel", DD
        }({}),
        zD = function(DD) {
          return DD[DD.Mouse = 0] = "Mouse", DD[DD.Pen = 1] = "Pen", DD[DD.Touch = 2] = "Touch", DD
        }({}),
        jD = function(DD) {
          return DD[DD["2D"] = 0] = "2D", DD[DD.WebGL = 1] = "WebGL", DD[DD.WebGL2 = 2] = "WebGL2", DD
        }({}),
        tD = function(DD) {
          return DD[DD.Play = 0] = "Play", DD[DD.Pause = 1] = "Pause", DD[DD.Seeked = 2] = "Seeked", DD[DD.VolumeChange = 3] = "VolumeChange", DD[DD.RateChange = 4] = "RateChange", DD
        }({}),
        eD = function(DD) {
          return DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD
        }({});

      function yD(DD, JD) {
        return -1 !== DD.indexOf(JD)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var hD = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${hD.source}`, "i"), new RegExp(hD.source, "gi"), "0".repeat(32), "0".repeat(16);
      var rD = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        GD = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        BD = {};

      function LD(DD) {
        if (BD[DD]) return BD[DD];
        const JD = function(DD) {
            var JD, FD;
            const kD = null === (JD = globalThis) || void 0 === JD || null === (JD = JD.Zone) || void 0 === JD || null === (FD = JD.__symbol__) || void 0 === FD ? void 0 : FD.call(JD, DD);
            return kD && globalThis[kD] ? globalThis[kD] : void 0
          }(DD) || globalThis[DD],
          FD = JD.prototype,
          kD = DD in rD ? rD[DD] : void 0,
          sD = Boolean(kD && kD.every((DD => {
            var JD;
            return Boolean(null === (JD = Object.getOwnPropertyDescriptor(FD, DD)) || void 0 === JD || null === (JD = JD.get) || void 0 === JD ? void 0 : JD.toString().includes("[native code]"))
          }))),
          UD = DD in GD ? GD[DD] : void 0,
          xD = Boolean(UD && UD.every((DD => {
            var JD;
            return "function" == typeof FD[DD] && (null === (JD = FD[DD]) || void 0 === JD ? void 0 : JD.toString().includes("[native code]"))
          })));
        if (sD && xD) return BD[DD] = JD.prototype, JD.prototype;
        const dD = document.createElement("iframe");
        dD.style.display = "none";
        let uD = !1;
        try {
          document.body.appendChild(dD);
          const kD = dD.contentWindow;
          if (!kD) return JD.prototype;
          const sD = kD[DD].prototype;
          return sD ? (yD(pD = navigator.userAgent, "AppleWebKit") && !yD(pD, "Chrome") && (dD.classList.add("rr-block", "ph-no-capture"), dD.setAttribute("__rrwebUntaintedPrototype", DD), uD = !0), BD[DD] = sD) : FD
        } catch (DD) {
          return FD
        } finally {
          !uD && dD.parentNode && document.body.removeChild(dD)
        }
        var pD
      }
      var SD = Object.create(null);

      function fD(DD, JD, FD) {
        var kD;
        const sD = SD[DD],
          UD = sD[FD];
        if (UD) return UD.call(JD);
        const xD = LD(DD),
          dD = null === (kD = Object.getOwnPropertyDescriptor(xD, FD)) || void 0 === kD ? void 0 : kD.get;
        return dD ? (sD[FD] = dD, dD.call(JD)) : JD[FD]
      }
      SD.Node = Object.create(null), SD.ShadowRoot = Object.create(null), SD.MutationObserver = Object.create(null), SD.Element = Object.create(null);
      var nD, qD = {};

      function ID(DD, JD, FD) {
        const kD = `${DD}.${String(FD)}`;
        if (qD[kD]) return qD[kD].bind(JD);
        const sD = LD(DD)[FD];
        return "function" != typeof sD ? JD[FD] : (qD[kD] = sD, sD.bind(JD))
      }

      function cD() {
        return LD("MutationObserver").constructor
      }

      function CD(DD, JD, FD) {
        try {
          if (!(JD in DD)) return () => {};
          const kD = DD[JD],
            sD = {
              next: kD
            },
            UD = FD((function() {
              for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
              return sD.next.apply(this, JD)
            }));
          return "function" == typeof UD && (UD.prototype = UD.prototype || {}, Object.defineProperties(UD, {
            __rrweb_original__: {
              enumerable: !1,
              value: kD
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: sD
            }
          })), DD[JD] = UD, () => {
            if (DD[JD] === UD) return void(DD[JD] = sD.next);
            const FD = DD => {
              var JD;
              return "function" == typeof DD ? null !== (JD = DD.__rrweb_layer__) && void 0 !== JD ? JD : DD.__posthog_layer__ : void 0
            };
            let kD = DD[JD],
              xD = FD(kD);
            for (; xD;) {
              if (xD.next === UD) return void(xD.next = sD.next);
              kD = xD.next, xD = FD(kD)
            }
          }
        } catch (DD) {
          return () => {}
        }
      }
      var ZD = {
        childNodes: DD => fD("Node", DD, "childNodes"),
        parentNode: DD => fD("Node", DD, "parentNode"),
        parentElement: DD => fD("Node", DD, "parentElement"),
        textContent: DD => fD("Node", DD, "textContent"),
        isConnected(DD) {
          if (void 0 === nD) {
            var JD;
            const DD = null === (JD = Object.getOwnPropertyDescriptor(LD("Node"), "isConnected")) || void 0 === JD ? void 0 : JD.get;
            nD = (null == DD ? void 0 : DD.toString().includes("[native code]")) ? DD : null
          }
          return null == nD ? void 0 : nD.call(DD)
        },
        contains: (DD, JD) => ID("Node", DD, "contains")(JD),
        getRootNode: DD => ID("Node", DD, "getRootNode")(),
        host: DD => DD && "host" in DD ? fD("ShadowRoot", DD, "host") : null,
        styleSheets: DD => DD.styleSheets,
        shadowRoot: DD => DD && "shadowRoot" in DD ? fD("Element", DD, "shadowRoot") : null,
        querySelector: (DD, JD) => ID("Element", DD, "querySelector")(JD),
        querySelectorAll: (DD, JD) => ID("Element", DD, "querySelectorAll")(JD),
        mutationObserver: cD,
        patch: CD
      };

      function VD() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (DD) {}
        return Date.now()
      }
      var bD = 0,
        TD = 0;

      function iD() {
        bD += 1
      }

      function mD() {
        return bD
      }

      function KD(DD, JD) {
        return (JD !== bD || DD > 6e4) && (TD += 1, !0)
      }
      var ED = 0,
        YD = 0,
        MD = 0,
        ND = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        aD = null,
        RD = null,
        HD = [],
        oD = 0,
        gD = 0,
        vD = {
          slowestBatchMs: 0
        },
        PD = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function lD(DD) {
        var JD;
        (ED += 1) > 1 || (ND = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, HD = [], oD = 0, RD = (JD = DD) && JD > 0 ? JD : null, YD = VD(), MD = bD)
      }

      function OD() {
        return 0 === ED ? aD || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (ED -= 1) > 0 ? ND : (ND.durationMs = VD() - YD, ND.deferredStylesheetCount = oD, PD.deferredCount += oD, RD = null, KD(ND.durationMs, MD) ? ND : aD = ND)
      }

      function QD(DD, JD, FD) {
        let kD = DD.length;
        if (FD >= 32) return kD;
        for (let sD = 0; DD.length > sD; sD++) {
          const UD = DD[sD];
          try {
            const DD = UD.cssRules;
            if (DD && DD.length) kD += QD(DD, JD, FD + 1);
            else if (JD && UD.styleSheet) {
              const DD = UD.styleSheet;
              if (!JD.has(DD)) {
                JD.add(DD);
                const sD = DD.rules || DD.cssRules;
                sD && (kD += QD(sD, JD, FD + 1))
              }
            }
          } catch (DD) {}
        }
        return kD
      }

      function XD(DD) {
        if (0 === ED) return;
        const JD = QD(DD, null, 0);
        ND.cssRuleCount += JD, gD > 0 && (ND.nonDeferrableCssRuleCount += JD)
      }

      function wD(DD) {
        gD += 1;
        try {
          return DD()
        } finally {
          gD -= 1
        }
      }

      function WD(DD) {
        ED > 0 && (ND.stylesheetMs += DD)
      }

      function AD(DD) {
        if (0 === ED || null === RD) return !1;
        const JD = ND.cssRuleCount - ND.nonDeferrableCssRuleCount;
        return JD >= RD || JD + function(DD) {
          try {
            const JD = DD && (DD.rules || DD.cssRules);
            if (!JD) return 0;
            const FD = new WeakSet;
            return FD.add(DD), QD(JD, FD, 0)
          } catch (DD) {
            return 0
          }
        }(DD) > RD
      }

      function DJ() {
        const DD = HD;
        return HD = [], DD
      }

      function JJ() {
        PD.failedCount += 1
      }

      function FJ(DD) {
        DD > 0 && (PD.abandonedCount += DD)
      }

      function kJ(DD) {
        return kJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
          return typeof DD
        } : function(DD) {
          return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
        }, kJ(DD)
      }

      function sJ(DD, JD, FD) {
        return (JD = function(DD) {
          var JD = function(DD) {
            if ("object" != kJ(DD) || !DD) return DD;
            var JD = DD[Symbol.toPrimitive];
            if (void 0 !== JD) {
              var FD = JD.call(DD, "string");
              if ("object" != kJ(FD)) return FD;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(DD)
          }(DD);
          return "symbol" == kJ(JD) ? JD : JD + ""
        }(JD)) in DD ? Object.defineProperty(DD, JD, {
          value: FD,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : DD[JD] = FD, DD
      }

      function UJ(DD) {
        return DD.nodeType === DD.ELEMENT_NODE
      }

      function xJ(DD) {
        const JD = DD && "host" in DD && "mode" in DD && ZD.host(DD) || null;
        return Boolean(JD && "shadowRoot" in JD && ZD.shadowRoot(JD) === DD)
      }

      function dJ(DD) {
        return "[object ShadowRoot]" === {}.toString.call(DD)
      }

      function uJ(DD) {
        return DD.includes(" background-clip: text;") && !DD.includes(" -webkit-background-clip: text;") && (DD = DD.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), DD
      }

      function pJ(DD) {
        const {
          cssText: JD
        } = DD;
        if (3 > JD.split('"').length) return JD;
        const FD = ["@import", `url(${JSON.stringify(DD.href)})`];
        return "" === DD.layerName ? FD.push("layer") : DD.layerName && FD.push(`layer(${DD.layerName})`), DD.supportsText && FD.push(`supports(${DD.supportsText})`), DD.media.length && FD.push(DD.media.mediaText), FD.join(" ") + ";"
      }
      var zJ = 0;

      function jJ(DD) {
        const JD = 0 === zJ,
          FD = JD ? VD() : 0;
        zJ += 1;
        try {
          const JD = DD.rules || DD.cssRules;
          if (!JD) return null;
          XD(JD);
          let FD = DD.href;
          return !FD && DD.ownerNode && (FD = DD.ownerNode.baseURI), uJ(Array.from(JD, (DD => tJ(DD, FD))).join(""))
        } catch (DD) {
          return null
        } finally {
          zJ -= 1, JD && WD(VD() - FD)
        }
      }

      function tJ(DD, JD) {
        if (yJ(DD)) {
          let JD;
          try {
            JD = jJ(DD.styleSheet) || pJ(DD)
          } catch (FD) {
            JD = DD.cssText
          }
          try {
            var FD;
            if (JD && (null === (FD = DD.styleSheet) || void 0 === FD ? void 0 : FD.href)) return bJ(JD, DD.styleSheet.href)
          } catch (DD) {}
          return JD
        } {
          let FD = DD.cssText;
          return hJ(DD) && DD.selectorText.includes(":") && (FD = eJ(FD)), JD ? bJ(FD, JD) : FD
        }
      }

      function eJ(DD) {
        return DD.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function yJ(DD) {
        return "styleSheet" in DD
      }

      function hJ(DD) {
        return "selectorText" in DD
      }
      var rJ = /^-?[A-Za-z_][\w-]*$/,
        GJ = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var BJ = class {
        constructor() {
          sJ(this, "idNodeMap", new Map), sJ(this, "nodeMetaMap", new WeakMap)
        }
        getId(DD) {
          var JD, FD;
          return DD && null !== (JD = null === (FD = this.getMeta(DD)) || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : -1
        }
        vY(DD) {
          return this.idNodeMap.get(DD) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(DD) {
          return this.nodeMetaMap.get(DD) || null
        }
        removeNodeFromMap(DD) {
          const JD = this.getId(DD);
          if (this.idNodeMap.delete(JD), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD))), UJ(DD)) {
            const JD = ZD.shadowRoot(DD);
            JD && this.removeNodeFromMap(JD), "IFRAME" === DD.nodeName && DD.contentDocument && this.removeNodeFromMap(DD.contentDocument)
          }
        }
        has(DD) {
          return this.idNodeMap.has(DD)
        }
        hasNode(DD) {
          return this.nodeMetaMap.has(DD)
        }
        add(DD, JD) {
          this.idNodeMap.set(JD.id, DD), this.nodeMetaMap.set(DD, JD)
        }
        replace(DD, JD) {
          const FD = this.vY(DD);
          if (FD) {
            const DD = this.nodeMetaMap.get(FD);
            DD && this.nodeMetaMap.set(JD, DD)
          }
          this.idNodeMap.set(DD, JD)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function LJ(DD) {
        let {
          element: JD,
          maskInputOptions: FD,
          tagName: kD,
          type: sD,
          value: UD,
          maskInputFn: xD
        } = DD, dD = UD || "";
        const uD = sD && SJ(sD);
        return (FD[kD.toLowerCase()] || uD && FD[uD]) && (dD = xD ? xD(dD, JD) : "*".repeat(dD.length)), dD
      }

      function SJ(DD) {
        return DD.toLowerCase()
      }
      var fJ = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function nJ(DD) {
        let {
          element: JD,
          name: FD,
          value: kD,
          maskAllElementAttributes: sD,
          maskAttributeFn: UD,
          isGenerated: xD = !1
        } = DD;
        return kD ? sD ? xD && fJ.has(SJ(FD)) ? kD : "*".repeat(kD.length) : UD ? UD(FD, kD, JD) : kD : kD
      }
      var qJ = "__rrweb_original__";

      function IJ(DD) {
        try {
          const JD = DD.type;
          return DD.hasAttribute("data-rr-is-password") ? "password" : JD ? SJ(JD) : null
        } catch (DD) {
          return null
        }
      }
      var cJ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        CJ = /^(?:[a-z+]+:)?\/\//i,
        ZJ = /^www\..*/i,
        VJ = /^(data:)([^,]*),(.*)/i;

      function bJ(DD, JD) {
        return (DD || "").replace(cJ, ((DD, FD, kD, sD, UD, xD) => {
          const dD = kD || UD || xD,
            uD = FD || sD || "";
          if (!dD) return DD;
          if (CJ.test(dD) || ZJ.test(dD)) return `url(${uD}${dD}${uD})`;
          if (VJ.test(dD)) return `url(${uD}${dD}${uD})`;
          if ("/" === dD[0]) return `url(${uD}${function(DD){let JD="";return JD=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],JD=JD.split("?")[0],JD}(JD)+dD}${uD})`;
          const pD = JD.split("/"),
            zD = dD.split("/");
          pD.pop();
          for (const JD of zD) "." !== JD && (".." === JD ? pD.pop() : pD.push(JD));
          return `url(${uD}${pD.join("/")}${uD})`
        }))
      }
      var TJ, iJ, mJ = new Map,
        KJ = 1,
        EJ = new RegExp("[^a-z0-9-_:]");

      function YJ() {
        return KJ++
      }
      var MJ = !1,
        NJ = /^[^ \t\n\r\u000c]+/,
        aJ = /^[, \t\n\r\u000c]+/,
        RJ = new WeakMap;

      function HJ(DD, JD) {
        return JD && "" !== JD.trim() ? oJ(DD, JD) : JD
      }

      function oJ(DD, JD) {
        let FD = RJ.get(DD);
        if (FD || (FD = DD.createElement("a"), RJ.set(DD, FD)), JD) {
          if (JD.startsWith("blob:") || JD.startsWith("data:")) return JD
        } else JD = "";
        return FD.setAttribute("href", JD), FD.href
      }

      function gJ(DD, JD) {
        return (null == JD ? void 0 : JD.maxBase64ImageLength) ? function(DD, JD) {
          return JD && DD.length > JD ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : DD
        }(DD, JD.maxBase64ImageLength) : DD
      }

      function vJ(DD, JD, FD, kD, sD, UD) {
        if (!kD) return kD;
        if ("src" === FD || "href" === FD && ("use" !== JD || "#" !== kD[0])) {
          if ("link" === JD && sD) {
            var xD;
            const DD = null === (xD = sD.sheet) || void 0 === xD ? void 0 : xD.href;
            if (DD) return DD
          }
          const FD = HJ(DD, kD);
          if (FD.startsWith("data:")) {
            if ("img" === JD && sD) {
              let DD = FD;
              return ((null == UD ? void 0 : UD.type) || void 0 !== (null == UD ? void 0 : UD.quality)) && (DD = function(DD, JD, FD, kD) {
                if (1e5 > JD.length) return JD;
                if (!DD.complete || 0 === DD.naturalWidth) return JD;
                if (DD.naturalWidth > 4096 || DD.naturalHeight > 4096) return JD;
                const sD = mJ.get(JD);
                if (sD && sD.type === FD && sD.quality === kD) return sD.result;
                try {
                  const sD = document.createElement("canvas");
                  sD.width = DD.naturalWidth, sD.height = DD.naturalHeight;
                  const UD = sD.getContext("2d");
                  if (!UD) return JD;
                  UD.drawImage(DD, 0, 0);
                  const xD = sD.toDataURL(FD || "image/webp", null != kD ? kD : .4),
                    dD = JD.length > xD.length ? xD : JD;
                  if (mJ.size >= 10) {
                    const DD = mJ.keys().next().value;
                    void 0 !== DD && mJ.delete(DD)
                  }
                  return mJ.set(JD, {
                    type: FD,
                    quality: kD,
                    result: dD
                  }), dD
                } catch (DD) {
                  return JD
                }
              }(sD, FD, UD.type, UD.quality)), gJ(DD, UD)
            }
            if ("image" === JD) return gJ(FD, UD)
          }
          return FD
        }
        if ("xlink:href" === FD && "#" !== kD[0]) {
          const FD = HJ(DD, kD);
          return "image" === JD && FD.startsWith("data:") ? gJ(FD, UD) : FD
        }
        return "background" !== FD || "table" !== JD && "td" !== JD && "th" !== JD ? "srcset" === FD ? function(DD, JD) {
          if ("" === JD.trim()) return JD;
          let FD = 0;

          function kD(DD) {
            let kD;
            const sD = DD.exec(JD.substring(FD));
            return sD ? (kD = sD[0], FD += kD.length, kD) : ""
          }
          const sD = [];
          for (; kD(aJ), JD.length > FD;) {
            let UD = kD(NJ);
            if ("," === UD.slice(-1)) UD = HJ(DD, UD.substring(0, UD.length - 1)), sD.push(UD);
            else {
              let kD = "";
              UD = HJ(DD, UD);
              let xD = !1;
              for (;;) {
                const DD = JD.charAt(FD);
                if ("" === DD) {
                  sD.push((UD + kD).trim());
                  break
                }
                if (xD) ")" === DD && (xD = !1);
                else {
                  if ("," === DD) {
                    FD += 1, sD.push((UD + kD).trim());
                    break
                  }
                  "(" === DD && (xD = !0)
                }
                kD += DD, FD += 1
              }
            }
          }
          return sD.join(", ")
        }(DD, kD) : "style" === FD ? bJ(kD, oJ(DD)) : "object" === JD && "data" === FD ? HJ(DD, kD) : kD : HJ(DD, kD)
      }

      function PJ(DD, JD, FD) {
        return ("video" === DD || "audio" === DD) && "autoplay" === SJ(JD)
      }

      function lJ(DD) {
        return "string" == typeof DD && SJ(DD).split(/\s+/).includes("stylesheet")
      }

      function OJ(DD, JD, FD) {
        if (!DD) return !1;
        if (DD.nodeType !== DD.ELEMENT_NODE) return !!FD && OJ(ZD.parentNode(DD), JD, FD);
        for (let kD = DD.classList.length; kD--;)
          if (JD.test(DD.classList[kD])) return !0;
        return !!FD && OJ(ZD.parentNode(DD), JD, FD)
      }

      function QJ(DD, JD, FD, kD) {
        let sD;
        if (UJ(DD)) {
          if (sD = DD, !ZD.childNodes(sD).length) return !1
        } else {
          if (null === ZD.parentElement(DD)) return !1;
          sD = ZD.parentElement(DD)
        }
        try {
          if ("string" == typeof JD) {
            if (kD) {
              if (sD.closest(`.${JD}`)) return !0
            } else if (sD.classList.contains(JD)) return !0
          } else if (OJ(sD, JD, kD)) return !0;
          if (FD)
            if (kD) {
              if (sD.closest(FD)) return !0
            } else if (sD.matches(FD)) return !0
        } catch (DD) {}
        return !1
      }

      function XJ(DD, JD, FD) {
        const kD = DD.removeEventListener;
        "function" == typeof kD && kD.call(DD, JD, FD)
      }
      var wJ = new Map;

      function WJ(DD, JD) {
        return Array.from(DD.styleSheets).find((DD => DD.href === JD))
      }

      function AJ(DD) {
        return null == DD ? "" : DD.toLowerCase()
      }
      var DF = !1,
        JF = !1;

      function FF(DD, JD) {
        const {
          doc: FD,
          mirror: kD,
          blockClass: sD,
          blockSelector: UD,
          maskTextClass: xD,
          maskTextSelector: dD,
          skipChild: uD = !1,
          inlineStylesheet: pD = !0,
          maskInputOptions: zD = {},
          maskTextFn: jD,
          maskInputFn: tD,
          maskAllElementAttributes: yD = !1,
          maskAttributeFn: hD,
          slimDOMOptions: rD,
          dataURLOptions: GD = {},
          inlineImages: BD = !1,
          recordCanvas: LD = !1,
          canvasMaskingConfigured: SD,
          onSerialize: fD,
          onIframeLoad: nD,
          iframeLoadTimeout: qD = 5e3,
          onIframeListenerRegistered: ID,
          onStylesheetLoad: cD,
          stylesheetLoadTimeout: CD = 5e3,
          keepIframeSrcFn: VD = () => !1,
          newlyAddedElement: bD = !1,
          depth: TD = 0,
          maxDepth: iD = 50
        } = JD;
        let {
          needsMask: mD
        } = JD, {
          preserveWhiteSpace: KD = !0
        } = JD;
        if (TD >= iD) return JF = !0, DF || (DF = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${iD}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        mD || (mD = QJ(DD, xD, dD, void 0 === mD)), ED > 0 && (ND.nodeCount += 1);
        const YD = function(DD, JD) {
          const {
            doc: FD,
            mirror: kD,
            blockClass: sD,
            blockSelector: UD,
            needsMask: xD,
            inlineStylesheet: dD,
            maskInputOptions: uD = {},
            maskTextFn: pD,
            maskInputFn: zD,
            maskAllElementAttributes: jD = !1,
            maskAttributeFn: tD,
            dataURLOptions: yD = {},
            inlineImages: hD,
            recordCanvas: rD,
            canvasMaskingConfigured: GD,
            keepIframeSrcFn: BD,
            newlyAddedElement: LD = !1
          } = JD, SD = function(DD, JD) {
            if (!JD.hasNode(DD)) return;
            const FD = JD.getId(DD);
            return 1 === FD ? void 0 : FD
          }(FD, kD);
          switch (DD.nodeType) {
            case DD.DOCUMENT_NODE:
              return "CSS1Compat" !== DD.compatMode ? {
                type: eD.Document,
                childNodes: [],
                compatMode: DD.compatMode
              } : {
                type: eD.Document,
                childNodes: []
              };
            case DD.DOCUMENT_TYPE_NODE:
              return {
                type: eD.DocumentType, name: DD.name, publicId: DD.publicId, systemId: DD.systemId, rootId: SD
              };
            case DD.ELEMENT_NODE:
              return function(DD, JD) {
                const {
                  doc: FD,
                  blockClass: kD,
                  blockSelector: sD,
                  inlineStylesheet: UD,
                  maskInputOptions: xD = {},
                  maskInputFn: dD,
                  maskAllElementAttributes: uD = !1,
                  maskAttributeFn: pD,
                  dataURLOptions: zD = {},
                  inlineImages: jD,
                  recordCanvas: tD,
                  canvasMaskingConfigured: yD,
                  keepIframeSrcFn: hD,
                  newlyAddedElement: rD = !1,
                  rootId: GD
                } = JD, BD = function(DD, JD, FD) {
                  try {
                    if ("string" == typeof JD) {
                      if (DD.classList.contains(JD)) return !0
                    } else
                      for (let FD = DD.classList.length; FD--;)
                        if (JD.test(DD.classList[FD])) return !0;
                    if (FD) return DD.matches(FD)
                  } catch (DD) {}
                  return !1
                }(DD, kD, sD), LD = function(DD) {
                  if (DD instanceof HTMLFormElement) return "form";
                  const JD = SJ(DD.tagName);
                  return EJ.test(JD) ? "div" : JD
                }(DD), SD = new Set;
                let fD = {};
                const nD = DD.attributes.length;
                for (let eD = 0; nD > eD; eD++) {
                  const JD = DD.attributes[eD];
                  PJ(LD, JD.name) || (fD[JD.name] = vJ(FD, LD, SJ(JD.name), JD.value, DD, zD))
                }
                if ("link" === LD && UD && !BD && lJ(fD.rel)) {
                  let JD = DD.sheet;
                  if (!JD) {
                    const kD = function(DD) {
                      return DD.href
                    }(DD);
                    kD && (JD = WJ(FD, kD), !JD && kD.includes(".css")) && (JD = WJ(FD, window.location.origin + "/" + kD.replace(window.location.href, "")))
                  }
                  let kD = null;
                  JD && (AD(JD) ? ED > 0 && (HD.push(DD), oD += 1) : kD = jJ(JD)), kD && (delete fD.rel, delete fD.href, fD._cssText = kD)
                }
                var qD;
                if ("style" === LD && DD.sheet && !(DD.innerText || ZD.textContent(DD) || "").trim().length) {
                  const JD = wD((() => jJ(DD.sheet)));
                  JD && (fD._cssText = JD)
                }
                if ("input" === LD || "textarea" === LD || "select" === LD) {
                  const JD = DD.value,
                    FD = DD.checked;
                  "radio" !== fD.type && "checkbox" !== fD.type && "submit" !== fD.type && "button" !== fD.type && JD ? fD.value = LJ({
                    element: DD,
                    type: IJ(DD),
                    tagName: LD,
                    value: JD,
                    maskInputOptions: xD,
                    maskInputFn: dD
                  }) : FD && (fD.checked = FD)
                }
                if ("option" === LD && (DD.selected && !xD.select ? fD.selected = !0 : delete fD.selected), "dialog" === LD && DD.open) {
                  try {
                    fD.rr_open_mode = DD.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (DD) {
                    fD.rr_open_mode = "modal", fD.ph_rr_could_not_detect_modal = !0
                  }
                  SD.add("rr_open_mode")
                }
                if ("canvas" === LD && tD && !(null == yD ? void 0 : yD())) try {
                  if ("2d" === DD.__context)(function(DD) {
                    const JD = DD.getContext("2d");
                    if (!JD) return !0;
                    for (let FD = 0; DD.width > FD; FD += 50)
                      for (let kD = 0; DD.height > kD; kD += 50) {
                        const sD = JD.getImageData,
                          UD = qJ in sD ? sD[qJ] : sD;
                        let xD;
                        try {
                          xD = UD.call(JD, FD, kD, Math.min(50, DD.width - FD), Math.min(50, DD.height - kD))
                        } catch (DD) {
                          return !1
                        }
                        if (new Uint32Array(xD.data.buffer).some((DD => 0 !== DD))) return !1
                      }
                    return !0
                  })(DD) || (fD.rr_dataURL = DD.toDataURL(zD.type, zD.quality));
                  else if (!("__context" in DD)) {
                    const JD = DD.toDataURL(zD.type, zD.quality),
                      kD = FD.createElement("canvas");
                    kD.width = DD.width, kD.height = DD.height, JD !== kD.toDataURL(zD.type, zD.quality) && (fD.rr_dataURL = JD)
                  }
                } catch (DD) {
                  "SecurityError" === (null == (qD = DD) ? void 0 : qD.name) ? MJ || (MJ = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", qD)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", qD)
                }
                let ID, cD = !1;
                if ("img" === LD && jD) {
                  TJ || (TJ = FD.createElement("canvas"), iJ = TJ.getContext("2d"));
                  const JD = DD,
                    kD = JD.currentSrc || JD.getAttribute("src") || "<unknown-src>",
                    sD = JD.crossOrigin,
                    UD = (JD, FD) => cD ? nJ({
                      element: DD,
                      name: JD,
                      value: FD,
                      maskAllElementAttributes: uD,
                      maskAttributeFn: pD
                    }) : FD,
                    xD = () => {
                      XJ(JD, "load", xD);
                      try {
                        TJ.width = JD.naturalWidth, TJ.height = JD.naturalHeight, iJ.drawImage(JD, 0, 0);
                        const DD = TJ.toDataURL(zD.type, zD.quality);
                        fD.rr_dataURL = UD("rr_dataURL", DD)
                      } catch (DD) {
                        if ("anonymous" !== JD.crossOrigin) return JD.crossOrigin = "anonymous", void(JD.complete && 0 !== JD.naturalWidth ? xD() : JD.addEventListener("load", xD));
                        console.warn(`Cannot inline img src=${kD}! Error: ${DD}`)
                      }
                      "anonymous" === JD.crossOrigin && (sD ? fD.crossOrigin = UD("crossOrigin", sD) : JD.removeAttribute("crossorigin"))
                    };
                  JD.complete && 0 !== JD.naturalWidth ? xD() : JD.addEventListener("load", xD)
                }
                if ("audio" === LD || "video" === LD) {
                  const JD = fD;
                  JD.rr_mediaState = DD.paused ? "paused" : "played", SD.add("rr_mediaState"), JD.rr_mediaCurrentTime = DD.currentTime, JD.rr_mediaPlaybackRate = DD.playbackRate, JD.rr_mediaMuted = DD.muted, JD.rr_mediaLoop = DD.loop, JD.rr_mediaVolume = DD.volume
                }
                if (rD || (DD.scrollLeft && (fD.rr_scrollLeft = DD.scrollLeft), DD.scrollTop && (fD.rr_scrollTop = DD.scrollTop)), BD) {
                  var CD, VD, bD;
                  const {
                    width: JD,
                    height: kD,
                    left: sD,
                    top: UD
                  } = DD.getBoundingClientRect(), xD = null === (CD = FD.defaultView) || void 0 === CD ? void 0 : CD.getComputedStyle(DD);
                  fD = {
                    class: fD.class,
                    rr_width: `${JD}px`,
                    rr_height: `${kD}px`,
                    rr_left: `${Math.floor(sD+((null===(VD=FD.defaultView)||void 0===VD?void 0:VD.scrollX)||0))}px`,
                    rr_top: `${Math.floor(UD+((null===(bD=FD.defaultView)||void 0===bD?void 0:bD.scrollY)||0))}px`
                  }, SD.add("rr_width"), SD.add("rr_height"), SD.add("rr_left"), SD.add("rr_top"), xD && (fD.rr_position = xD.position || "static", SD.add("rr_position"), xD.transform && "none" !== xD.transform && (fD.rr_transform = xD.transform, SD.add("rr_transform")), xD.display && xD.display.startsWith("inline") && (fD.rr_display = xD.display, SD.add("rr_display")))
                }
                if ("iframe" !== LD || hD(fD.src) || (DD.contentDocument || (fD.rr_src = fD.src), delete fD.src), uD || pD)
                  for (const [eD, ZD] of Object.entries(fD)) "string" != typeof ZD && null !== ZD || (fD[eD] = nJ({
                    element: DD,
                    name: eD,
                    value: ZD,
                    maskAllElementAttributes: uD,
                    maskAttributeFn: pD,
                    isGenerated: SD.has(eD)
                  }));
                cD = !0;
                try {
                  customElements.get(LD) && (ID = !0)
                } catch (DD) {}
                return {
                  type: eD.Element,
                  tagName: LD,
                  attributes: fD,
                  childNodes: [],
                  isSVG: (TD = DD, Boolean("svg" === TD.tagName || TD.ownerSVGElement) || void 0),
                  needBlock: BD,
                  rootId: GD,
                  isCustom: ID
                };
                var TD
              }(DD, {
                doc: FD,
                blockClass: sD,
                blockSelector: UD,
                inlineStylesheet: dD,
                maskInputOptions: uD,
                maskInputFn: zD,
                maskAllElementAttributes: jD,
                maskAttributeFn: tD,
                dataURLOptions: yD,
                inlineImages: hD,
                recordCanvas: rD,
                canvasMaskingConfigured: GD,
                keepIframeSrcFn: BD,
                newlyAddedElement: LD,
                rootId: SD
              });
            case DD.TEXT_NODE:
              return function(DD, JD) {
                const {
                  needsMask: FD,
                  maskTextFn: kD,
                  rootId: sD
                } = JD, UD = ZD.parentNode(DD), xD = UD && UD.tagName;
                let dD = ZD.textContent(DD);
                const uD = "STYLE" === xD || void 0,
                  pD = "SCRIPT" === xD || void 0;
                if (uD && dD) {
                  try {
                    var zD;
                    if (DD.nextSibling || DD.previousSibling);
                    else if (AD(UD.sheet));
                    else if (null === (zD = UD.sheet) || void 0 === zD ? void 0 : zD.cssRules) {
                      const DD = jJ(UD.sheet);
                      DD && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(DD) && (dD = DD)
                    }
                  } catch (JD) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${JD}`, DD)
                  }
                  dD = bJ(dD, oJ(JD.doc))
                }
                return pD && (dD = "SCRIPT_PLACEHOLDER"), !uD && !pD && dD && FD && (dD = kD ? kD(dD, ZD.parentElement(DD)) : dD.replace(/[\S]/g, "*")), {
                  type: eD.Text,
                  textContent: dD || "",
                  isStyle: uD,
                  rootId: sD
                }
              }(DD, {
                doc: FD,
                needsMask: xD,
                maskTextFn: pD,
                rootId: SD
              });
            case DD.CDATA_SECTION_NODE:
              return {
                type: eD.CDATA, textContent: "", rootId: SD
              };
            case DD.COMMENT_NODE:
              return {
                type: eD.Comment, textContent: ZD.textContent(DD) || "", rootId: SD
              };
            default:
              return !1
          }
        }(DD, {
          doc: FD,
          mirror: kD,
          blockClass: sD,
          blockSelector: UD,
          needsMask: mD,
          inlineStylesheet: pD,
          maskInputOptions: zD,
          maskTextFn: jD,
          maskInputFn: tD,
          maskAllElementAttributes: yD,
          maskAttributeFn: hD,
          dataURLOptions: GD,
          inlineImages: BD,
          recordCanvas: LD,
          canvasMaskingConfigured: SD,
          keepIframeSrcFn: VD,
          newlyAddedElement: bD
        });
        if (!YD) return console.warn(DD, "not serialized"), null;
        let MD;
        MD = kD.hasNode(DD) ? kD.getId(DD) : function(DD, JD) {
          if (JD.comment && DD.type === eD.Comment) return !0;
          if (DD.type === eD.Element) {
            if (JD.script && ("script" === DD.tagName || "link" === DD.tagName && ("preload" === DD.attributes.rel && "script" === DD.attributes.as || "modulepreload" === DD.attributes.rel) || "link" === DD.tagName && "prefetch" === DD.attributes.rel && "string" == typeof DD.attributes.href && "js" === function(DD) {
                var JD;
                let FD;
                try {
                  FD = new URL(DD, window.location.href)
                } catch (DD) {
                  return null
                }
                const kD = FD.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (JD = null == kD ? void 0 : kD[1]) && void 0 !== JD ? JD : null
              }(DD.attributes.href))) return !0;
            if (JD.headFavicon && ("link" === DD.tagName && "shortcut icon" === DD.attributes.rel || "meta" === DD.tagName && (AJ(DD.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === AJ(DD.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(AJ(DD.attributes.rel))))) return !0;
            if ("meta" === DD.tagName) {
              if (JD.headMetaDescKeywords && AJ(DD.attributes.name).match(/^description|keywords$/)) return !0;
              if (JD.headMetaSocial && (AJ(DD.attributes.property).match(/^(og|twitter|fb):/) || AJ(DD.attributes.name).match(/^(og|twitter):/) || "pinterest" === AJ(DD.attributes.name))) return !0;
              if (JD.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(AJ(DD.attributes.name))) return !0;
              if (JD.headMetaHttpEquiv && void 0 !== DD.attributes["http-equiv"]) return !0;
              if (JD.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(AJ(DD.attributes.name)) || AJ(DD.attributes.property).match(/^article:/) || AJ(DD.attributes.property).match(/^product:/))) return !0;
              if (JD.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(AJ(DD.attributes.name))) return !0
            }
          }
          return !1
        }(YD, rD) || !KD && YD.type === eD.Text && !YD.isStyle && !YD.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : YJ();
        const aD = Object.assign(YD, {
          id: MD
        });
        if (kD.add(DD, aD), -2 === MD) return null;
        fD && fD(DD);
        let RD = !uD;
        if (aD.type === eD.Element) {
          RD = RD && !aD.needBlock, delete aD.needBlock;
          const JD = ZD.shadowRoot(DD);
          JD && dJ(JD) && (aD.isShadowHost = !0)
        }
        if ((aD.type === eD.Document || aD.type === eD.Element) && RD) {
          rD.headWhitespace && aD.type === eD.Element && "head" === aD.tagName && (KD = !1);
          const JD = {
            doc: FD,
            mirror: kD,
            blockClass: sD,
            blockSelector: UD,
            needsMask: mD,
            maskTextClass: xD,
            maskTextSelector: dD,
            skipChild: uD,
            inlineStylesheet: pD,
            maskInputOptions: zD,
            maskTextFn: jD,
            maskInputFn: tD,
            maskAllElementAttributes: yD,
            maskAttributeFn: hD,
            slimDOMOptions: rD,
            dataURLOptions: GD,
            inlineImages: BD,
            recordCanvas: LD,
            canvasMaskingConfigured: SD,
            preserveWhiteSpace: KD,
            onSerialize: fD,
            onIframeLoad: nD,
            iframeLoadTimeout: qD,
            onIframeListenerRegistered: ID,
            onStylesheetLoad: cD,
            stylesheetLoadTimeout: CD,
            keepIframeSrcFn: VD,
            depth: TD + 1,
            maxDepth: iD
          };
          if (aD.type === eD.Element && "textarea" === aD.tagName && void 0 !== aD.attributes.value);
          else
            for (const FD of Array.from(ZD.childNodes(DD))) {
              const DD = FF(FD, JD);
              DD && aD.childNodes.push(DD)
            }
          let bD = null;
          if (UJ(DD) && (bD = ZD.shadowRoot(DD)))
            for (const DD of Array.from(ZD.childNodes(bD))) {
              const FD = FF(DD, JD);
              FD && (dJ(bD) && (FD.isShadow = !0), aD.childNodes.push(FD))
            }
        }
        const gD = ZD.parentNode(DD);
        if (gD && xJ(gD) && dJ(gD) && (aD.isShadow = !0), aD.type === eD.Element && "iframe" === aD.tagName) {
          const JD = function(DD, JD, FD) {
            const kD = () => {},
              sD = DD.contentWindow;
            if (!sD) return kD;
            let UD;
            try {
              UD = sD.document.readyState
            } catch (DD) {
              return kD
            }
            const xD = () => JD();
            if ("complete" !== UD) {
              let kD = !1,
                sD = null;
              const UD = () => {
                  kD || (kD = !0, null !== sD && (clearTimeout(sD), sD = null), XJ(DD, "load", dD), DD.addEventListener("load", xD), JD())
                },
                dD = () => UD();
              return sD = setTimeout(UD, FD), DD.addEventListener("load", dD), () => {
                null !== sD && (clearTimeout(sD), sD = null), kD ? XJ(DD, "load", xD) : (kD = !0, XJ(DD, "load", dD))
              }
            }
            const dD = "about:blank";
            let uD;
            try {
              uD = sD.location.href
            } catch (DD) {
              return kD
            }
            if (uD !== dD || DD.src === dD || "" === DD.src) {
              const FD = setTimeout(JD, 0);
              return DD.addEventListener("load", xD), () => {
                clearTimeout(FD), XJ(DD, "load", xD)
              }
            }
            return DD.addEventListener("load", xD), () => {
              XJ(DD, "load", xD)
            }
          }(DD, (() => {
            const JD = DD.contentDocument;
            if (JD && nD) {
              const FD = FF(JD, {
                doc: JD,
                mirror: kD,
                blockClass: sD,
                blockSelector: UD,
                needsMask: mD,
                maskTextClass: xD,
                maskTextSelector: dD,
                skipChild: !1,
                inlineStylesheet: pD,
                maskInputOptions: zD,
                maskTextFn: jD,
                maskInputFn: tD,
                maskAllElementAttributes: yD,
                maskAttributeFn: hD,
                slimDOMOptions: rD,
                dataURLOptions: GD,
                inlineImages: BD,
                recordCanvas: LD,
                canvasMaskingConfigured: SD,
                preserveWhiteSpace: KD,
                onSerialize: fD,
                onIframeLoad: nD,
                iframeLoadTimeout: qD,
                onIframeListenerRegistered: ID,
                onStylesheetLoad: cD,
                stylesheetLoadTimeout: CD,
                keepIframeSrcFn: VD,
                depth: TD + 1,
                maxDepth: iD
              });
              FD && nD(DD, FD)
            }
          }), qD);
          null == ID || ID(DD, JD)
        }
        return aD.type === eD.Element && "link" === aD.tagName && lJ(aD.attributes.rel) && function(JD, uD, eD) {
          if (wJ.has(JD)) return;
          let ID;
          try {
            ID = JD.sheet
          } catch (DD) {
            return
          }
          if (ID) return;
          const ZD = new AbortController;
          let bD = !1;
          const ED = () => {
              if (!bD) {
                bD = !0;
                try {
                  (() => {
                    if (cD) {
                      const JD = FF(DD, {
                        doc: FD,
                        mirror: kD,
                        blockClass: sD,
                        blockSelector: UD,
                        needsMask: mD,
                        maskTextClass: xD,
                        maskTextSelector: dD,
                        skipChild: !1,
                        inlineStylesheet: pD,
                        maskInputOptions: zD,
                        maskTextFn: jD,
                        maskInputFn: tD,
                        maskAllElementAttributes: yD,
                        maskAttributeFn: hD,
                        slimDOMOptions: rD,
                        dataURLOptions: GD,
                        inlineImages: BD,
                        recordCanvas: LD,
                        canvasMaskingConfigured: SD,
                        preserveWhiteSpace: KD,
                        onSerialize: fD,
                        onIframeLoad: nD,
                        iframeLoadTimeout: qD,
                        onStylesheetLoad: cD,
                        stylesheetLoadTimeout: CD,
                        keepIframeSrcFn: VD,
                        depth: TD,
                        maxDepth: iD
                      });
                      JD && cD(DD, JD)
                    }
                  })()
                } finally {
                  wJ.delete(JD), ZD.abort()
                }
              }
            },
            YD = setTimeout(ED, eD);
          ZD.signal.addEventListener("abort", (() => clearTimeout(YD)), {
            once: !0
          }), JD.addEventListener("load", ED, {
            signal: ZD.signal,
            once: !0
          }), wJ.set(JD, ZD)
        }(DD, 0, CD), aD
      }

      function kF(DD) {
        return !0 === DD || "all" === DD ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === DD,
          headMetaDescKeywords: "all" === DD,
          headTitleMutations: "all" === DD
        } : !1 === DD ? {} : DD
      }
      var sF = class DD {
        constructor() {
          sJ(this, "parentElement", null), sJ(this, "parentNode", null), sJ(this, "ownerDocument", void 0), sJ(this, "firstChild", null), sJ(this, "lastChild", null), sJ(this, "previousSibling", null), sJ(this, "nextSibling", null), sJ(this, "ELEMENT_NODE", 1), sJ(this, "TEXT_NODE", 3), sJ(this, "nodeType", void 0), sJ(this, "nodeName", void 0), sJ(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const DD = [];
          let JD = this.firstChild;
          for (; JD;) DD.push(JD), JD = JD.nextSibling;
          return DD
        }
        contains(JD) {
          if (!(JD instanceof DD)) return !1;
          if (JD.ownerDocument !== this.ownerDocument) return !1;
          if (JD === this) return !0;
          for (; JD.parentNode;) {
            if (JD.parentNode === this) return !0;
            JD = JD.parentNode
          }
          return !1
        }
        appendChild(DD) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(DD, JD) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(DD) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function UF(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const kD = {
          capture: !0,
          passive: !0
        };
        return FD.addEventListener(DD, JD, kD), () => xF(FD, DD, JD, kD)
      }

      function xF(DD, JD, FD, kD) {
        dF((() => {
          const sD = DD.removeEventListener;
          "function" == typeof sD && (void 0 !== kD ? sD.call(DD, JD, FD, kD) : sD.call(DD, JD, FD))
        }))
      }

      function dF(DD) {
        try {
          DD()
        } catch (DD) {
          if (!(DD instanceof DOMException && "SecurityError" === DD.name)) throw DD
        }
      }

      function uF(DD) {
        DD.forEach((DD => {
          if ("function" == typeof DD) try {
            DD()
          } catch (DD) {}
        }))
      }
      var pF = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        zF = {
          map: {},
          getId: () => (console.warn(pF), -1),
          vY: () => (console.warn(pF), null),
          removeNodeFromMap() {
            console.warn(pF)
          },
          has: () => (console.warn(pF), !1),
          reset() {
            console.warn(pF)
          }
        };

      function jF(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          kD = null,
          sD = 0;
        return function() {
          for (var UD = arguments.length, xD = new Array(UD), dD = 0; dD < UD; dD++) xD[dD] = arguments[dD];
          const uD = Date.now();
          sD || !1 !== FD.leading || (sD = uD);
          const pD = JD - (uD - sD),
            zD = this;
          0 >= pD || pD > JD ? (kD && (clearTimeout(kD), kD = null), sD = uD, DD.apply(zD, xD)) : kD || !1 === FD.trailing || (kD = setTimeout((() => {
            sD = !1 === FD.leading ? 0 : Date.now(), kD = null, DD.apply(zD, xD)
          }), pD))
        }
      }

      function tF(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const UD = sD.Object.getOwnPropertyDescriptor(DD, JD),
          xD = () => tF(DD, JD, UD || {}, !0);
        if (kD) return sD.Object.defineProperty(DD, JD, FD), xD;
        const dD = function(DD) {
          let JD = "function" == typeof DD.setTimeout ? DD.setTimeout : void 0;
          try {
            var FD, kD;
            const sD = null === (FD = DD.Zone) || void 0 === FD || null === (kD = FD.__symbol__) || void 0 === kD ? void 0 : kD.call(FD, "setTimeout"),
              UD = sD ? DD[sD] : void 0;
            "function" == typeof UD && (JD = UD)
          } catch (DD) {}
          if (!JD) return () => {};
          const sD = JD;
          return JD => {
            try {
              sD.call(DD, JD, 0)
            } catch (DD) {}
          }
        }(sD);
        return sD.Object.defineProperty(DD, JD, {
          set(DD) {
            if (dD((() => {
                try {
                  FD.set.call(this, DD)
                } catch (DD) {}
              })), UD && UD.set) {
              if (UD.get) try {
                UD.get.call(this)
              } catch (DD) {
                return
              }
              UD.set.call(this, DD)
            }
          }
        }), xD
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (zF = new Proxy(zF, {
        get: (DD, JD, FD) => ("map" === JD && console.warn(pF), Reflect.get(DD, JD, FD))
      }));
      var eF = Date.now;

      function yF(DD) {
        var JD, FD, kD, sD;
        const UD = DD.document;
        return {
          left: UD.scrollingElement ? UD.scrollingElement.scrollLeft : void 0 !== DD.pageXOffset ? DD.pageXOffset : UD.documentElement.scrollLeft || (null == UD ? void 0 : UD.body) && (null === (JD = ZD.parentElement(UD.body)) || void 0 === JD ? void 0 : JD.scrollLeft) || (null == UD || null === (FD = UD.body) || void 0 === FD ? void 0 : FD.scrollLeft) || 0,
          top: UD.scrollingElement ? UD.scrollingElement.scrollTop : void 0 !== DD.pageYOffset ? DD.pageYOffset : (null == UD ? void 0 : UD.documentElement.scrollTop) || (null == UD ? void 0 : UD.body) && (null === (kD = ZD.parentElement(UD.body)) || void 0 === kD ? void 0 : kD.scrollTop) || (null == UD || null === (sD = UD.body) || void 0 === sD ? void 0 : sD.scrollTop) || 0
        }
      }

      function hF() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function rF() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function GF(DD) {
        return DD ? DD.nodeType === DD.ELEMENT_NODE ? DD : ZD.parentElement(DD) : null
      }

      function BF(DD, JD, FD, kD) {
        if (!DD) return !1;
        const sD = GF(DD);
        if (!sD) return !1;
        try {
          if ("string" == typeof JD) {
            if (sD.classList.contains(JD)) return !0;
            if (kD && null !== sD.closest("." + JD)) return !0
          } else if (OJ(sD, JD, kD)) return !0
        } catch (DD) {}
        if (FD) {
          if (sD.matches(FD)) return !0;
          if (kD && null !== sD.closest(FD)) return !0
        }
        return !1
      }

      function LF(DD, JD, FD) {
        return !("TITLE" !== DD.tagName || !FD.headTitleMutations) || -2 === JD.getId(DD)
      }

      function SF(DD, JD) {
        if (xJ(DD)) return !1;
        const FD = JD.getId(DD);
        if (!JD.has(FD)) return !0;
        const kD = ZD.parentNode(DD);
        return (!kD || kD.nodeType !== DD.DOCUMENT_NODE) && (!kD || SF(kD, JD))
      }

      function fF(DD) {
        return Boolean(DD.changedTouches)
      }

      function nF(DD, JD) {
        return Boolean("IFRAME" === DD.nodeName && JD.getMeta(DD))
      }

      function qF(DD, JD) {
        return Boolean("LINK" === DD.nodeName && DD.nodeType === DD.ELEMENT_NODE && DD.getAttribute && "stylesheet" === DD.getAttribute("rel") && JD.getMeta(DD))
      }

      function IF(DD) {
        return !!DD && (DD instanceof sF && "shadowRoot" in DD ? Boolean(DD.shadowRoot) : Boolean(ZD.shadowRoot(DD)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (eF = () => (new Date).getTime());
      var cF = class {
        constructor() {
          sJ(this, "id", 1), sJ(this, "styleIDMap", new WeakMap), sJ(this, "idStyleMap", new Map)
        }
        getId(DD) {
          var JD;
          return null !== (JD = this.styleIDMap.get(DD)) && void 0 !== JD ? JD : -1
        }
        has(DD) {
          return this.styleIDMap.has(DD)
        }
        add(DD, JD) {
          if (this.has(DD)) return this.getId(DD);
          let FD;
          return FD = void 0 === JD ? this.id++ : JD, this.styleIDMap.set(DD, FD), this.idStyleMap.set(FD, DD), FD
        }
        getStyle(DD) {
          return this.idStyleMap.get(DD) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function CF(DD) {
        var JD;
        let FD = null;
        return "getRootNode" in DD && (null === (JD = ZD.getRootNode(DD)) || void 0 === JD ? void 0 : JD.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ZD.host(ZD.getRootNode(DD)) && (FD = ZD.host(ZD.getRootNode(DD))), FD
      }

      function ZF(DD) {
        const JD = DD.ownerDocument;
        if (!JD) return !1;
        if (ZD.contains(JD, DD)) return !0;
        const FD = ZD.isConnected(DD);
        return "boolean" == typeof FD ? FD : function(DD) {
          const JD = DD.ownerDocument;
          if (!JD) return !1;
          const FD = function(DD) {
            let JD, FD = DD;
            for (; JD = CF(FD);) FD = JD;
            return FD
          }(DD);
          return ZD.contains(JD, FD)
        }(DD)
      }

      function VF(DD) {
        return "__ln" in DD
      }
      var bF, TF = class {
          constructor() {
            sJ(this, "length", 0), sJ(this, "head", null), sJ(this, "tail", null)
          }
          get(DD) {
            if (DD >= this.length) throw new Error("Position outside of list range");
            let JD = this.head;
            for (let FD = 0; DD > FD; FD++) JD = (null == JD ? void 0 : JD.next) || null;
            return JD
          }
          addNode(DD) {
            const JD = {
              value: DD,
              previous: null,
              next: null
            };
            if (DD.__ln = JD, DD.previousSibling && VF(DD.previousSibling)) {
              const FD = DD.previousSibling.__ln.next;
              JD.next = FD, JD.previous = DD.previousSibling.__ln, DD.previousSibling.__ln.next = JD, FD && (FD.previous = JD)
            } else if (DD.nextSibling && VF(DD.nextSibling) && DD.nextSibling.__ln.previous) {
              const FD = DD.nextSibling.__ln.previous;
              JD.previous = FD, JD.next = DD.nextSibling.__ln, DD.nextSibling.__ln.previous = JD, FD && (FD.next = JD)
            } else this.head && (this.head.previous = JD), JD.next = this.head, this.head = JD;
            null === JD.next && (this.tail = JD), this.length++
          }
          removeNode(DD) {
            const JD = DD.__ln;
            this.head && (JD.previous ? (JD.previous.next = JD.next, JD.next ? JD.next.previous = JD.previous : this.tail = JD.previous) : (this.head = JD.next, this.head ? this.head.previous = null : this.tail = null), DD.__ln && delete DD.__ln, this.length--)
          }
        },
        iF = (DD, JD) => `${DD}@${JD}`,
        mF = class {
          constructor() {
            sJ(this, "frozen", !1), sJ(this, "locked", !1), sJ(this, "texts", []), sJ(this, "attributes", []), sJ(this, "attributeMap", new WeakMap), sJ(this, "generatedAttributes", new WeakMap), sJ(this, "removes", []), sJ(this, "mapRemoves", new Set), sJ(this, "movedMap", {}), sJ(this, "addedSet", new Set), sJ(this, "movedSet", new Set), sJ(this, "droppedSet", new Set), sJ(this, "removesSubTreeCache", new Set), sJ(this, "mutationCb", void 0), sJ(this, "blockClass", void 0), sJ(this, "blockSelector", void 0), sJ(this, "maskTextClass", void 0), sJ(this, "maskTextSelector", void 0), sJ(this, "inlineStylesheet", void 0), sJ(this, "maskInputOptions", void 0), sJ(this, "maskTextFn", void 0), sJ(this, "maskInputFn", void 0), sJ(this, "maskAllElementAttributes", void 0), sJ(this, "maskAttributeFn", void 0), sJ(this, "keepIframeSrcFn", void 0), sJ(this, "recordCanvas", void 0), sJ(this, "canvasMaskingConfigured", void 0), sJ(this, "inlineImages", void 0), sJ(this, "slimDOMOptions", void 0), sJ(this, "dataURLOptions", void 0), sJ(this, "doc", void 0), sJ(this, "mirror", void 0), sJ(this, "iframeManager", void 0), sJ(this, "stylesheetManager", void 0), sJ(this, "shadowDomManager", void 0), sJ(this, "canvasManager", void 0), sJ(this, "processedNodeManager", void 0), sJ(this, "unattachedDoc", void 0), sJ(this, "canvasManagerReleased", !1), sJ(this, "processMutations", (DD => {
              DD.forEach(this.processMutation), this.emit()
            })), sJ(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const DD = VD(),
                JD = mD();
              try {
                this.processBufferedMutations()
              } finally {
                FD = VD() - DD, kD = JD, ED > 0 || KD(FD, null != kD ? kD : bD) || FD > vD.slowestBatchMs && (vD.slowestBatchMs = FD)
              }
              var FD, kD
            })), sJ(this, "processBufferedMutations", (() => {
              const DD = [],
                JD = new Set,
                FD = new TF,
                kD = DD => {
                  let JD = DD,
                    FD = -2;
                  for (; - 2 === FD;) JD = JD && JD.nextSibling, FD = JD && this.mirror.getId(JD);
                  return FD
                };
              let sD;
              const UD = UD => {
                var xD;
                const dD = ZD.parentNode(UD);
                if (!dD || !ZF(UD) || "TEXTAREA" === dD.tagName) return;
                if (this.isBlockedAtEmission(dD)) return;
                const uD = xJ(dD) ? this.mirror.getId(CF(UD)) : this.mirror.getId(dD),
                  pD = kD(UD);
                if (-1 === uD || -1 === pD) return FD.addNode(UD);
                null !== (xD = sD) && void 0 !== xD || (sD = {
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
                  onSerialize: DD => {
                    nF(DD, this.mirror) && this.iframeManager.addIframe(DD), qF(DD, this.mirror) && this.stylesheetManager.trackLinkElement(DD), IF(DD) && !BF(DD, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(ZD.shadowRoot(DD), this.doc)
                  },
                  onIframeLoad: (DD, JD) => {
                    this.iframeManager.attachIframe(DD, JD), this.shadowDomManager.observeAttachShadow(DD)
                  },
                  onIframeListenerRegistered: (DD, JD) => {
                    this.iframeManager.registerLoadListenerDisposer(DD, JD)
                  },
                  onStylesheetLoad: (DD, JD) => {
                    this.stylesheetManager.attachLinkElement(DD, JD)
                  }
                });
                const zD = FF(UD, sD);
                zD && (DD.push({
                  parentId: uD,
                  nextId: pD,
                  node: zD
                }), JD.add(zD.id))
              };
              for (const uD of this.mapRemoves) this.mapRemoves.delete(uD), this.mirror.removeNodeFromMap(uD);
              for (const uD of this.movedSet) EF(this.removesSubTreeCache, uD) && !this.movedSet.has(ZD.parentNode(uD)) || UD(uD);
              for (const uD of this.addedSet) YF(this.droppedSet, uD) || EF(this.removesSubTreeCache, uD) ? YF(this.movedSet, uD) ? UD(uD) : this.droppedSet.add(uD) : UD(uD);
              let xD = null;
              for (; FD.length;) {
                let DD = null;
                if (xD) {
                  const JD = this.mirror.getId(ZD.parentNode(xD.value)),
                    FD = kD(xD.value); - 1 !== JD && -1 !== FD && (DD = xD)
                }
                if (!DD) {
                  let JD = FD.tail;
                  for (; JD;) {
                    const FD = JD;
                    if (JD = JD.previous, FD) {
                      const JD = this.mirror.getId(ZD.parentNode(FD.value));
                      if (-1 === kD(FD.value)) continue;
                      if (-1 !== JD) {
                        DD = FD;
                        break
                      } {
                        const JD = ZD.parentNode(FD.value);
                        if (JD && JD.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const kD = ZD.host(JD);
                          if (-1 !== this.mirror.getId(kD)) {
                            DD = FD;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!DD) {
                  for (; FD.head;) FD.removeNode(FD.head.value);
                  break
                }
                xD = DD.previous, FD.removeNode(DD.value), UD(DD.value)
              }
              const dD = {
                texts: this.texts.filter((DD => !this.isBlockedAtEmission(DD.node))).map((DD => {
                  const JD = DD.node,
                    FD = ZD.parentNode(JD);
                  return FD && "TEXTAREA" === FD.tagName && this.genTextAreaValueMutation(FD), {
                    id: this.mirror.getId(JD),
                    value: DD.value
                  }
                })).filter((DD => !JD.has(DD.id))).filter((DD => this.mirror.has(DD.id))),
                attributes: this.attributes.filter((DD => !this.isBlockedAtEmission(DD.node))).map((DD => {
                  const {
                    attributes: JD
                  } = DD;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof JD.style) {
                    const FD = JSON.stringify(DD.styleDiff),
                      kD = JSON.stringify(DD._unchangedStyles);
                    JD.style.length > FD.length && (FD + kD).split("var(").length === JD.style.split("var(").length && (JD.style = DD.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [kD, sD] of Object.entries(JD))
                      if ("string" == typeof sD || null === sD) {
                        var FD;
                        JD[kD] = nJ({
                          element: DD.node,
                          name: kD,
                          value: sD,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (FD = this.generatedAttributes.get(DD.node)) || void 0 === FD ? void 0 : FD.has(kD)
                        })
                      } return {
                    id: this.mirror.getId(DD.node),
                    attributes: JD
                  }
                })).filter((DD => !JD.has(DD.id))).filter((DD => this.mirror.has(DD.id))),
                removes: this.removes,
                adds: DD
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (dD.texts.length || dD.attributes.length || dD.removes.length || dD.adds.length) && this.mutationCb(dD)
            })), sJ(this, "bufferBelongsToIframe", (DD => this.doc === DD.contentDocument)), sJ(this, "genTextAreaValueMutation", (DD => {
              let JD = this.attributeMap.get(DD);
              JD || (JD = {
                node: DD,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(JD), this.attributeMap.set(DD, JD));
              const FD = Array.from(ZD.childNodes(DD), (DD => ZD.textContent(DD) || "")).join("");
              JD.attributes.value = LJ({
                element: DD,
                maskInputOptions: this.maskInputOptions,
                tagName: DD.tagName,
                type: IJ(DD),
                value: FD,
                maskInputFn: this.maskInputFn
              })
            })), sJ(this, "processMutation", (DD => {
              if (!LF(DD.target, this.mirror, this.slimDOMOptions)) switch (DD.type) {
                case "characterData": {
                  const JD = ZD.textContent(DD.target);
                  BF(DD.target, this.blockClass, this.blockSelector, !1) || JD === DD.oldValue || this.texts.push({
                    value: QJ(DD.target, this.maskTextClass, this.maskTextSelector, !0) && JD ? this.maskTextFn ? this.maskTextFn(JD, GF(DD.target)) : JD.replace(/[\S]/g, "*") : JD,
                    node: DD.target
                  });
                  break
                }
                case "attributes": {
                  var JD;
                  const kD = DD.target,
                    sD = SJ(kD.tagName),
                    UD = DD.attributeName,
                    xD = null !== (JD = DD.attributeNamespace) && void 0 !== JD ? JD : null;
                  let dD = function(DD, JD, FD) {
                      if (!FD) return JD;
                      const kD = DD.getAttributeNodeNS(FD, JD);
                      if (kD) return kD.name;
                      if ("http://www.w3.org/1999/xlink" === FD) return `xlink:${JD}`;
                      if ("http://www.w3.org/XML/1998/namespace" === FD) return `xml:${JD}`;
                      if ("http://www.w3.org/2000/xmlns/" === FD) return "xmlns" === JD ? JD : `xmlns:${JD}`;
                      const sD = DD.lookupPrefix(FD);
                      return sD ? `${sD}:${JD}` : JD
                    }(kD, UD, xD),
                    uD = xD ? kD.getAttributeNS(xD, UD) : DD.target.getAttribute(UD);
                  if ("value" === dD) {
                    const DD = kD,
                      JD = IJ(DD);
                    uD = LJ({
                      element: DD,
                      maskInputOptions: this.maskInputOptions,
                      tagName: kD.tagName,
                      type: JD,
                      value: uD,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (BF(DD.target, this.blockClass, this.blockSelector, !1) || uD === DD.oldValue) return;
                  let pD = this.attributeMap.get(DD.target);
                  const zD = "iframe" === sD && "src" === dD;
                  if (zD && !this.keepIframeSrcFn(uD) && kD.contentDocument) return;
                  if ("type" === dD && "input" === sD && "password" === (DD.oldValue || "").toLowerCase() && kD.setAttribute("data-rr-is-password", "true"), !PJ(sD, dD)) {
                    var FD;
                    pD || (pD = {
                      node: DD.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(pD), this.attributeMap.set(DD.target, pD));
                    const JD = vJ(this.doc, sD, SJ(dD), uD, kD, this.dataURLOptions);
                    if (zD && !this.keepIframeSrcFn(uD) && (dD = "rr_src"), pD.attributes[dD] = JD, null === (FD = this.generatedAttributes.get(DD.target)) || void 0 === FD || FD.delete(dD), "style" === dD) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (DD) {
                        this.unattachedDoc = this.doc
                      }
                      const JD = this.unattachedDoc.createElement("span"),
                        FD = kD.style;
                      DD.oldValue && (JD.style.cssText = DD.oldValue);
                      for (const DD of Array.from(FD)) {
                        const kD = FD.getPropertyValue(DD),
                          sD = FD.getPropertyPriority(DD);
                        kD !== JD.style.getPropertyValue(DD) || sD !== JD.style.getPropertyPriority(DD) ? pD.styleDiff[DD] = "" === sD ? kD : [kD, sD] : pD._unchangedStyles[DD] = [kD, sD]
                      }
                      for (const DD of Array.from(JD.style)) "" === FD.getPropertyValue(DD) && (pD.styleDiff[DD] = !1)
                    } else if ("open" === dD && "dialog" === sD) {
                      pD.attributes.rr_open_mode = kD.matches("dialog:modal") ? "modal" : "non-modal";
                      let JD = this.generatedAttributes.get(DD.target);
                      JD || (JD = new Set, this.generatedAttributes.set(DD.target, JD)), JD.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (BF(DD.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === DD.target.tagName) return void this.genTextAreaValueMutation(DD.target);
                  DD.addedNodes.forEach((JD => this.genAdds(JD, DD.target))), DD.removedNodes.forEach((JD => {
                    const FD = this.mirror.getId(JD),
                      kD = xJ(DD.target) ? this.mirror.getId(ZD.host(DD.target)) : this.mirror.getId(DD.target);
                    BF(DD.target, this.blockClass, this.blockSelector, !1) || LF(JD, this.mirror, this.slimDOMOptions) || ! function(DD, JD) {
                      return -1 !== JD.getId(DD)
                    }(JD, this.mirror) || (this.addedSet.has(JD) ? (KF(this.addedSet, JD), this.droppedSet.add(JD)) : this.addedSet.has(DD.target) && -1 === FD || SF(DD.target, this.mirror) || (this.movedSet.has(JD) && this.movedMap[iF(FD, kD)] ? KF(this.movedSet, JD) : (this.removes.push({
                      parentId: kD,
                      id: FD,
                      isShadow: !(!xJ(DD.target) || !dJ(DD.target)) || void 0
                    }), function(DD, JD) {
                      const FD = [DD];
                      for (; FD.length;) {
                        const DD = FD.pop();
                        JD.has(DD) || (JD.add(DD), ZD.childNodes(DD).forEach((DD => FD.push(DD))))
                      }
                    }(JD, this.removesSubTreeCache))), this.mapRemoves.add(JD))
                  }))
              }
            })), sJ(this, "genAdds", ((DD, JD) => {
              if (!this.processedNodeManager.inOtherBuffer(DD, this)) {
                if (this.addedSet.has(DD)) return this.addedSet.delete(DD), void this.addedSet.add(DD);
                if (!this.movedSet.has(DD)) {
                  if (this.mirror.hasNode(DD)) {
                    if (LF(DD, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(DD);
                    let FD = null;
                    JD && this.mirror.hasNode(JD) && (FD = this.mirror.getId(JD)), FD && -1 !== FD && (this.movedMap[iF(this.mirror.getId(DD), FD)] = !0)
                  } else this.addedSet.add(DD), this.droppedSet.delete(DD);
                  if (!BF(DD, this.blockClass, this.blockSelector, !1)) {
                    if (DD.nodeType === DD.TEXT_NODE) return;
                    const JD = ZD.childNodes(DD);
                    for (let DD = 0, FD = JD.length; FD > DD; DD++) {
                      const FD = JD[DD];
                      FD && this.genAdds(FD)
                    }
                    if (IF(DD)) {
                      const JD = ZD.childNodes(ZD.shadowRoot(DD));
                      for (let FD = 0, kD = JD.length; kD > FD; FD++) {
                        const kD = JD[FD];
                        kD && (this.processedNodeManager.add(kD, this), this.genAdds(kD, DD))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(DD) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((JD => {
              this[JD] = DD[JD]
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
            for (const DD of this.mapRemoves) this.mapRemoves.delete(DD), this.mirror.removeNodeFromMap(DD)
          }
          isBlockedAtEmission(DD) {
            const JD = this.blockClass,
              FD = JD && "string" != typeof JD && (JD.global || JD.sticky) ? new RegExp(JD) : null;
            for (; DD;) {
              if (FD && (FD.lastIndex = 0), BF(DD, FD || JD, this.blockSelector, !0)) return !0;
              const kD = "getRootNode" in DD ? ZD.getRootNode(DD) : null;
              DD = (null == kD ? void 0 : kD.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? ZD.host(kD) : null
            }
            return !1
          }
        };

      function KF(DD, JD) {
        const FD = [JD];
        for (; FD.length;) {
          const JD = FD.pop();
          if (DD.delete(JD), JD.nodeType === JD.TEXT_NODE) continue;
          const kD = ZD.childNodes(JD);
          for (let DD = 0, sD = kD.length; sD > DD; DD++) {
            const JD = kD[DD];
            JD && FD.push(JD)
          }
        }
      }

      function EF(DD, JD, FD) {
        return 0 !== DD.size && function(DD, JD) {
          const FD = ZD.parentNode(JD);
          return !!FD && DD.has(FD)
        }(DD, JD)
      }

      function YF(DD, JD) {
        if (0 === DD.size) return !1;
        let FD = ZD.parentNode(JD);
        for (; FD;) {
          if (DD.has(FD)) return !0;
          FD = ZD.parentNode(FD)
        }
        return !1
      }
      var MF = function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return bF ? function() {
            try {
              return DD(...arguments)
            } catch (DD) {
              if (bF && !0 === bF(DD, JD)) return;
              throw DD
            }
          } : DD
        },
        NF = [];

      function aF(DD) {
        try {
          if ("composedPath" in DD) {
            const JD = DD.composedPath();
            if (JD.length) return JD[0]
          } else if ("path" in DD && DD.path.length) return DD.path[0]
        } catch (DD) {}
        return DD && DD.target
      }

      function RF(DD, JD) {
        const FD = new mF;
        let kD;
        FD.init(DD);
        try {
          kD = new(cD())(MF(FD.processMutations.bind(FD)));
          const sD = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return DD.attributeFilter && DD.attributeFilter.length > 0 && (sD.attributeFilter = DD.attributeFilter), kD.observe(JD, sD), NF.push(FD), {
            observer: kD,
            buffer: FD
          }
        } catch (DD) {
          try {
            null == kD || kD.disconnect(), FD.destroy(), FD.reset()
          } catch (DD) {}
          throw DD
        }
      }

      function HF(DD) {
        let {
          scrollCb: JD,
          doc: FD,
          mirror: kD,
          blockClass: sD,
          blockSelector: UD,
          sampling: xD
        } = DD;
        const dD = new Map,
          uD = DD => {
            const xD = aF(DD);
            if (!xD || BF(xD, sD, UD, !0)) return;
            const uD = kD.getId(xD);
            let pD, zD;
            if (xD === FD && FD.defaultView) {
              const DD = yF(FD.defaultView);
              pD = DD.left, zD = DD.top
            } else pD = xD.scrollLeft, zD = xD.scrollTop;
            const jD = `${pD},${zD}`;
            dD.get(uD) !== jD && (dD.set(uD, jD), JD({
              id: uD,
              x: pD,
              y: zD
            }))
          },
          pD = [UF("scroll", MF(jF(MF((DD => uD(DD))), xD.scroll || 100)), FD)];
        return "onscrollend" in FD && pD.push(UF("scrollend", MF(uD), FD)), () => pD.forEach((DD => DD()))
      }

      function oF(DD, JD) {
        for (let FD = NF.length - 1; FD >= 0; FD--) {
          const kD = NF[FD];
          if (!kD) continue;
          let sD = kD.bufferBelongsToIframe(DD);
          !sD && JD && JD.has(kD.bufferDoc()) && (sD = !0), sD && (kD.reset(), NF.splice(FD, 1))
        }
      }
      var gF = ["INPUT", "TEXTAREA", "SELECT"],
        vF = new WeakMap;

      function PF(DD) {
        return function DD(JD, FD) {
          if (wF("CSSGroupingRule") && JD.parentRule instanceof CSSGroupingRule || wF("CSSMediaRule") && JD.parentRule instanceof CSSMediaRule || wF("CSSSupportsRule") && JD.parentRule instanceof CSSSupportsRule || wF("CSSConditionRule") && JD.parentRule instanceof CSSConditionRule) {
            const kD = Array.from(JD.parentRule.cssRules).indexOf(JD);
            return FD.unshift(kD), DD(JD.parentRule, FD)
          }
          if (JD.parentStyleSheet) {
            const DD = Array.from(JD.parentStyleSheet.cssRules).indexOf(JD);
            FD.unshift(DD)
          }
          return FD
        }(DD, [])
      }

      function lF(DD, JD, FD) {
        let kD, sD;
        return DD ? (DD.ownerNode ? kD = JD.getId(DD.ownerNode) : sD = FD.getId(DD), {
          styleId: sD,
          id: kD
        }) : {}
      }

      function OF(DD, JD) {
        let {
          mirror: FD,
          stylesheetManager: kD
        } = DD;
        var sD, UD;
        let xD = null;
        xD = FD.getId("#document" === JD.nodeName ? JD : ZD.host(JD));
        const dD = "#document" === JD.nodeName ? null === (sD = JD.defaultView) || void 0 === sD ? void 0 : sD.Document : null === (UD = JD.ownerDocument) || void 0 === UD || null === (UD = UD.defaultView) || void 0 === UD ? void 0 : UD.ShadowRoot,
          uD = (null == dD ? void 0 : dD.prototype) ? Object.getOwnPropertyDescriptor(null == dD ? void 0 : dD.prototype, "adoptedStyleSheets") : void 0;
        return null !== xD && -1 !== xD && dD && uD ? (Object.defineProperty(JD, "adoptedStyleSheets", {
          configurable: uD.configurable,
          enumerable: uD.enumerable,
          get() {
            var DD;
            return null === (DD = uD.get) || void 0 === DD ? void 0 : DD.call(this)
          },
          set(DD) {
            let JD;
            try {
              var FD;
              JD = null === (FD = uD.set) || void 0 === FD ? void 0 : FD.call(this, DD)
            } catch (DD) {
              if (DD && "object" == typeof DD && "NotAllowedError" === DD.name) return;
              throw DD
            }
            if (null !== xD && -1 !== xD) try {
              kD.adoptStyleSheets(DD, xD)
            } catch (DD) {}
            return JD
          }
        }), MF((() => {
          Object.defineProperty(JD, "adoptedStyleSheets", {
            configurable: uD.configurable,
            enumerable: uD.enumerable,
            get: uD.get,
            set: uD.set
          })
        }))) : () => {}
      }
      var QF = new Set;

      function XF(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FD = DD.doc.defaultView;
        if (!FD) return () => {};
        let sD, UD;
        ! function(DD, JD) {
          const {
            mutationCb: FD,
            mousemoveCb: kD,
            mouseInteractionCb: sD,
            scrollCb: UD,
            viewportResizeCb: xD,
            inputCb: dD,
            mediaInteractionCb: uD,
            styleSheetRuleCb: pD,
            styleDeclarationCb: zD,
            canvasMutationCb: jD,
            fontCb: tD,
            selectionCb: eD,
            customElementCb: yD
          } = DD;
          DD.mutationCb = function() {
            JD.mutation && JD.mutation(...arguments), FD(...arguments)
          }, DD.mousemoveCb = function() {
            JD.mousemove && JD.mousemove(...arguments), kD(...arguments)
          }, DD.mouseInteractionCb = function() {
            JD.mouseInteraction && JD.mouseInteraction(...arguments), sD(...arguments)
          }, DD.scrollCb = function() {
            JD.scroll && JD.scroll(...arguments), UD(...arguments)
          }, DD.viewportResizeCb = function() {
            JD.viewportResize && JD.viewportResize(...arguments), xD(...arguments)
          }, DD.inputCb = function() {
            JD.input && JD.input(...arguments), dD(...arguments)
          }, DD.mediaInteractionCb = function() {
            JD.mediaInteaction && JD.mediaInteaction(...arguments), uD(...arguments)
          }, DD.styleSheetRuleCb = function() {
            JD.styleSheetRule && JD.styleSheetRule(...arguments), pD(...arguments)
          }, DD.styleDeclarationCb = function() {
            JD.styleDeclaration && JD.styleDeclaration(...arguments), zD(...arguments)
          }, DD.canvasMutationCb = function() {
            JD.canvasMutation && JD.canvasMutation(...arguments), jD(...arguments)
          }, DD.fontCb = function() {
            JD.font && JD.font(...arguments), tD(...arguments)
          }, DD.selectionCb = function() {
            JD.selection && JD.selection(...arguments), eD(...arguments)
          }, DD.customElementCb = function() {
            JD.customElement && JD.customElement(...arguments), yD(...arguments)
          }
        }(DD, JD);
        const xD = [],
          dD = MF((() => {
            try {
              if (UD) try {
                UD.destroy(), UD.reset()
              } finally {
                const DD = NF.indexOf(UD); - 1 !== DD && NF.splice(DD, 1)
              }
              DD.shadowDomManager.resetForDoc(DD.doc), null == sD || sD.disconnect()
            } finally {
              uF(xD)
            }
          })),
          jD = (DD, JD) => {
            const FD = MF((() => {
              try {
                return JD()
              } catch (JD) {
                throw QF.add(DD), JD
              }
            }))();
            "function" == typeof FD && xD.push(FD)
          };
        try {
          if (DD.recordDOM && jD("mutation", (() => {
              const JD = RF(DD, DD.doc);
              sD = JD.observer, UD = JD.buffer
            })), jD("move", (() => function(DD) {
              let {
                mousemoveCb: JD,
                sampling: FD,
                doc: kD,
                mirror: sD
              } = DD;
              if (!1 === FD.mousemove) return () => {};
              const UD = "number" == typeof FD.mousemove ? FD.mousemove : 50,
                xD = "number" == typeof FD.mousemoveCallback ? FD.mousemoveCallback : 500;
              let dD, pD = [];
              const zD = jF(MF((DD => {
                  const FD = Date.now() - dD;
                  JD(pD.map((DD => (DD.timeOffset -= FD, DD))), DD), pD = [], dD = null
                })), xD),
                jD = MF(jF(MF((DD => {
                  const JD = aF(DD),
                    {
                      clientX: FD,
                      clientY: kD
                    } = fF(DD) ? DD.changedTouches[0] : DD;
                  dD || (dD = eF()), pD.push({
                    x: FD,
                    y: kD,
                    id: sD.getId(JD),
                    timeOffset: eF() - dD
                  }), zD("undefined" != typeof DragEvent && DD instanceof DragEvent ? uD.Drag : DD instanceof MouseEvent ? uD.MouseMove : uD.TouchMove)
                })), UD, {
                  trailing: !1
                })),
                tD = [UF("mousemove", jD, kD), UF("touchmove", jD, kD), UF("drag", jD, kD)];
              return MF((() => {
                tD.forEach((DD => DD()))
              }))
            }(DD))), jD("mouseInteraction", (() => function(DD) {
              let {
                mouseInteractionCb: JD,
                doc: FD,
                mirror: sD,
                blockClass: UD,
                blockSelector: xD,
                sampling: dD
              } = DD;
              if (!1 === dD.mouseInteraction) return () => {};
              const uD = !0 === dD.mouseInteraction || void 0 === dD.mouseInteraction ? {} : dD.mouseInteraction,
                jD = [];
              let tD = null;
              return Object.keys(pD).filter((DD => Number.isNaN(Number(DD)) && !DD.endsWith("_Departed") && !1 !== uD[DD])).forEach((DD => {
                let dD = SJ(DD);
                const uD = (DD => FD => {
                  const dD = aF(FD);
                  if (BF(dD, UD, xD, !0)) return;
                  let uD = null,
                    jD = DD;
                  if ("pointerType" in FD) {
                    switch (FD.pointerType) {
                      case "mouse":
                        uD = zD.Mouse;
                        break;
                      case "touch":
                        uD = zD.Touch;
                        break;
                      case "pen":
                        uD = zD.Pen
                    }
                    uD === zD.Touch && (pD[DD] === pD.MouseDown ? jD = "TouchStart" : pD[DD] === pD.MouseUp && (jD = "TouchEnd"))
                  } else fF(FD) && (uD = zD.Touch);
                  null !== uD ? (tD = uD, (jD.startsWith("Touch") && uD === zD.Touch || jD.startsWith("Mouse") && uD === zD.Mouse) && (uD = null)) : pD[DD] === pD.Click && (uD = tD, tD = null);
                  const eD = fF(FD) ? FD.changedTouches[0] : FD;
                  if (!eD) return;
                  const yD = sD.getId(dD),
                    {
                      clientX: hD,
                      clientY: rD
                    } = eD;
                  MF(JD)(kD({
                    type: pD[jD],
                    id: yD,
                    x: hD,
                    y: rD
                  }, null !== uD && {
                    pointerType: uD
                  }))
                })(DD);
                if (window.PointerEvent) switch (pD[DD]) {
                  case pD.MouseDown:
                  case pD.MouseUp:
                    dD = dD.replace("mouse", "pointer");
                    break;
                  case pD.TouchStart:
                  case pD.TouchEnd:
                    return
                }
                jD.push(UF(dD, uD, FD))
              })), MF((() => {
                jD.forEach((DD => DD()))
              }))
            }(DD))), jD("scroll", (() => HF(DD))), jD("viewportResize", (() => function(DD, JD) {
              let {
                viewportResizeCb: FD
              } = DD, {
                win: kD
              } = JD, sD = -1, UD = -1;
              return UF("resize", MF(jF(MF((() => {
                const DD = hF(),
                  JD = rF();
                sD === DD && UD === JD || (FD({
                  width: Number(JD),
                  height: Number(DD)
                }), sD = DD, UD = JD)
              })), 200)), kD)
            }(DD, {
              win: FD
            }))), jD("input", (() => function(DD) {
              let {
                inputCb: JD,
                doc: FD,
                mirror: sD,
                blockClass: UD,
                blockSelector: xD,
                ignoreClass: dD,
                ignoreSelector: uD,
                maskInputOptions: pD,
                maskInputFn: zD,
                sampling: jD,
                userTriggeredOnInput: tD
              } = DD;

              function eD(DD) {
                let JD = aF(DD);
                const kD = DD.isTrusted,
                  sD = FD.defaultView;
                if (JD && sD && !(JD instanceof sD.HTMLElement)) return;
                const jD = JD && JD.tagName;
                if (JD && "OPTION" === jD && (JD = ZD.parentElement(JD)), !JD || !jD || 0 > gF.indexOf(jD) || BF(JD, UD, xD, !0)) return;
                if (JD.classList.contains(dD) || uD && JD.matches(uD)) return;
                let eD = JD.value,
                  hD = !1;
                const rD = IJ(JD) || "";
                "radio" === rD || "checkbox" === rD ? hD = JD.checked : (pD[jD.toLowerCase()] || pD[rD]) && (eD = LJ({
                  element: JD,
                  maskInputOptions: pD,
                  tagName: jD,
                  type: rD,
                  value: eD,
                  maskInputFn: zD
                })), yD(JD, tD ? {
                  text: eD,
                  isChecked: hD,
                  userTriggered: kD
                } : {
                  text: eD,
                  isChecked: hD
                });
                const GD = JD.name;
                "radio" === rD && GD && hD && FD.querySelectorAll(`input[type="radio"][name="${GD}"]`).forEach((DD => {
                  if (DD !== JD) {
                    const JD = DD.value;
                    yD(DD, tD ? {
                      text: JD,
                      isChecked: !hD,
                      userTriggered: !1
                    } : {
                      text: JD,
                      isChecked: !hD
                    })
                  }
                }))
              }

              function yD(DD, FD) {
                const UD = vF.get(DD);
                if (!UD || UD.text !== FD.text || UD.isChecked !== FD.isChecked) {
                  vF.set(DD, FD);
                  const UD = sD.getId(DD);
                  MF(JD)(kD(kD({}, FD), {}, {
                    id: UD
                  }))
                }
              }
              const hD = ("last" === jD.input ? ["change"] : ["input", "change"]).map((DD => UF(DD, MF(eD), FD))),
                rD = FD.defaultView;
              if (!rD) return () => {
                hD.forEach((DD => DD()))
              };
              const GD = rD.Object.getOwnPropertyDescriptor(rD.HTMLInputElement.prototype, "value");
              return GD && GD.set && hD.push(...[
                [rD.HTMLInputElement.prototype, "value"],
                [rD.HTMLInputElement.prototype, "checked"],
                [rD.HTMLSelectElement.prototype, "value"],
                [rD.HTMLTextAreaElement.prototype, "value"],
                [rD.HTMLSelectElement.prototype, "selectedIndex"],
                [rD.HTMLOptionElement.prototype, "selected"]
              ].map((DD => tF(DD[0], DD[1], {
                set() {
                  MF(eD)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, rD)))), MF((() => {
                uF(hD)
              }))
            }(DD))), jD("mediaInteraction", (() => function(DD) {
              let {
                mediaInteractionCb: JD,
                blockClass: FD,
                blockSelector: kD,
                mirror: sD,
                sampling: UD,
                doc: xD
              } = DD;
              const dD = MF((DD => jF(MF((UD => {
                  const xD = aF(UD);
                  if (!xD || BF(xD, FD, kD, !0)) return;
                  const {
                    currentTime: dD,
                    volume: uD,
                    muted: pD,
                    playbackRate: zD,
                    loop: jD
                  } = xD;
                  JD({
                    type: DD,
                    id: sD.getId(xD),
                    currentTime: dD,
                    volume: uD,
                    muted: pD,
                    playbackRate: zD,
                    loop: jD
                  })
                })), UD.media || 500))),
                uD = [UF("play", dD(tD.Play), xD), UF("pause", dD(tD.Pause), xD), UF("seeked", dD(tD.Seeked), xD), UF("volumechange", dD(tD.VolumeChange), xD), UF("ratechange", dD(tD.RateChange), xD)];
              return MF((() => {
                uD.forEach((DD => DD()))
              }))
            }(DD))), DD.recordDOM) {
            const JD = function(DD) {
              const JD = new Map,
                FD = new Set;
              let kD = !0;
              const sD = DD => {
                  if (kD) try {
                    DD()
                  } catch (DD) {}
                },
                UD = DD => {
                  var FD;
                  const kD = JD.get(DD);
                  if (kD) {
                    for (; null === (FD = kD[0]) || void 0 === FD ? void 0 : FD.ready;) {
                      const DD = kD.shift();
                      (null == DD ? void 0 : DD.emit) && sD(DD.emit)
                    }
                    0 === kD.length && JD.delete(DD)
                  }
                };
              return {
                queueMutation(DD, FD) {
                  if (!DD) return void sD(FD);
                  const kD = JD.get(DD);
                  kD ? (kD.push({
                    emit: FD,
                    ready: !0
                  }), UD(DD)) : sD(FD)
                },
                queuePendingMutation(xD, dD, uD) {
                  if (!kD) return () => {};
                  let pD = JD.get(xD);
                  pD || (pD = [], JD.set(xD, pD));
                  const zD = {
                    emit: dD,
                    ready: !1
                  };
                  pD.push(zD);
                  let jD, tD = !1,
                    eD = !1;
                  const yD = () => {
                    tD || eD || (tD = !0, void 0 !== jD && FD.delete(jD), zD.ready = !0, zD.emit = void 0, UD(xD))
                  };
                  try {
                    jD = DD.setTimeout(yD, 5e3), tD || eD ? DD.clearTimeout(jD) : FD.add(jD)
                  } catch (DD) {
                    yD()
                  }
                  return JD => {
                    !eD && kD && (eD = !0, void 0 !== jD && (DD.clearTimeout(jD), FD.delete(jD)), tD ? JD && sD(uD) : (zD.ready = !0, JD || (zD.emit = void 0), UD(xD)))
                  }
                },
                reset() {
                  kD = !1, FD.forEach((JD => DD.clearTimeout(JD))), FD.clear(), JD.clear()
                }
              }
            }(FD);
            xD.push(JD.reset), jD("styleSheet", (() => function(DD, JD) {
              let {
                styleSheetRuleCb: FD,
                mirror: kD,
                stylesheetManager: sD
              } = DD, {
                win: UD,
                mutationQueue: xD
              } = JD;
              if (!UD.CSSStyleSheet || !UD.CSSStyleSheet.prototype) return () => {};
              const dD = UD.CSSStyleSheet.prototype.insertRule;
              UD.CSSStyleSheet.prototype.insertRule = new Proxy(dD, {
                apply: MF(((DD, JD, UD) => {
                  const [dD] = UD, uD = DD.apply(JD, UD);
                  sD.onCssomSheetMutation(JD);
                  const {
                    id: pD,
                    styleId: zD
                  } = lF(JD, kD, sD.styleMirror);
                  return (pD && -1 !== pD || zD && -1 !== zD) && xD.queueMutation(JD, (() => FD({
                    id: pD,
                    styleId: zD,
                    adds: [{
                      rule: dD,
                      index: uD
                    }]
                  }))), uD
                }), "host")
              }), UD.CSSStyleSheet.prototype.addRule = function(DD, JD) {
                let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return UD.CSSStyleSheet.prototype.insertRule.apply(this, [`${DD} { ${JD} }`, FD])
              };
              const uD = UD.CSSStyleSheet.prototype.deleteRule;
              let pD, zD;
              UD.CSSStyleSheet.prototype.deleteRule = new Proxy(uD, {
                apply: MF(((DD, JD, UD) => {
                  const [dD] = UD, uD = DD.apply(JD, UD);
                  sD.onCssomSheetMutation(JD);
                  const {
                    id: pD,
                    styleId: zD
                  } = lF(JD, kD, sD.styleMirror);
                  return (pD && -1 !== pD || zD && -1 !== zD) && xD.queueMutation(JD, (() => FD({
                    id: pD,
                    styleId: zD,
                    removes: [{
                      index: dD
                    }]
                  }))), uD
                }), "host")
              }), UD.CSSStyleSheet.prototype.removeRule = function(DD) {
                return UD.CSSStyleSheet.prototype.deleteRule.apply(this, [DD])
              }, UD.CSSStyleSheet.prototype.replace && (pD = UD.CSSStyleSheet.prototype.replace, UD.CSSStyleSheet.prototype.replace = new Proxy(pD, {
                apply: MF(((DD, JD, UD) => {
                  const [dD] = UD, uD = DD.apply(JD, UD);
                  try {
                    const DD = null == uD ? void 0 : uD.then;
                    if (JD.ownerNode || !uD || "function" != typeof DD) return uD;
                    sD.onCssomSheetMutation(JD);
                    const {
                      id: UD,
                      styleId: pD
                    } = lF(JD, kD, sD.styleMirror);
                    if (!(UD && -1 !== UD || pD && -1 !== pD)) return uD;
                    const zD = xD.queuePendingMutation(JD, (() => FD({
                      id: UD,
                      styleId: pD,
                      replace: dD
                    })), (() => {
                      const DD = jJ(JD);
                      null !== DD && FD({
                        id: UD,
                        styleId: pD,
                        replace: DD
                      })
                    }));
                    try {
                      DD.call(uD, (() => zD(!0)), (() => zD(!1)))
                    } catch (FD) {
                      zD(!1)
                    }
                  } catch (FD) {}
                  return uD
                }), "host")
              })), UD.CSSStyleSheet.prototype.replaceSync && (zD = UD.CSSStyleSheet.prototype.replaceSync, UD.CSSStyleSheet.prototype.replaceSync = new Proxy(zD, {
                apply: MF(((DD, JD, UD) => {
                  const [dD] = UD, uD = DD.apply(JD, UD);
                  sD.onCssomSheetMutation(JD);
                  const {
                    id: pD,
                    styleId: zD
                  } = lF(JD, kD, sD.styleMirror);
                  return (pD && -1 !== pD || zD && -1 !== zD) && xD.queueMutation(JD, (() => FD({
                    id: pD,
                    styleId: zD,
                    replaceSync: dD
                  }))), uD
                }), "host")
              }));
              const jD = {};
              WF("CSSGroupingRule") ? jD.CSSGroupingRule = UD.CSSGroupingRule : (WF("CSSMediaRule") && (jD.CSSMediaRule = UD.CSSMediaRule), WF("CSSConditionRule") && (jD.CSSConditionRule = UD.CSSConditionRule), WF("CSSSupportsRule") && (jD.CSSSupportsRule = UD.CSSSupportsRule));
              const tD = {};
              return Object.entries(jD).forEach((DD => {
                let [JD, UD] = DD;
                tD[JD] = {
                  insertRule: UD.prototype.insertRule,
                  deleteRule: UD.prototype.deleteRule
                }, UD.prototype.insertRule = new Proxy(tD[JD].insertRule, {
                  apply: MF(((DD, JD, UD) => {
                    const [dD] = UD, uD = DD.apply(JD, UD);
                    sD.onCssomSheetMutation(JD.parentStyleSheet);
                    const {
                      id: pD,
                      styleId: zD
                    } = lF(JD.parentStyleSheet, kD, sD.styleMirror);
                    if (JD.parentStyleSheet && (pD && -1 !== pD || zD && -1 !== zD)) {
                      const DD = [...PF(JD), uD];
                      xD.queueMutation(JD.parentStyleSheet, (() => FD({
                        id: pD,
                        styleId: zD,
                        adds: [{
                          rule: dD,
                          index: DD
                        }]
                      })))
                    }
                    return uD
                  }), "host")
                }), UD.prototype.deleteRule = new Proxy(tD[JD].deleteRule, {
                  apply: MF(((DD, JD, UD) => {
                    const [dD] = UD, uD = DD.apply(JD, UD);
                    sD.onCssomSheetMutation(JD.parentStyleSheet);
                    const {
                      id: pD,
                      styleId: zD
                    } = lF(JD.parentStyleSheet, kD, sD.styleMirror);
                    if (JD.parentStyleSheet && (pD && -1 !== pD || zD && -1 !== zD)) {
                      const DD = [...PF(JD), dD];
                      xD.queueMutation(JD.parentStyleSheet, (() => FD({
                        id: pD,
                        styleId: zD,
                        removes: [{
                          index: DD
                        }]
                      })))
                    }
                    return uD
                  }), "host")
                })
              })), MF((() => {
                UD.CSSStyleSheet.prototype.insertRule = dD, UD.CSSStyleSheet.prototype.deleteRule = uD, pD && (UD.CSSStyleSheet.prototype.replace = pD), zD && (UD.CSSStyleSheet.prototype.replaceSync = zD), Object.entries(jD).forEach((DD => {
                  let [JD, FD] = DD;
                  FD.prototype.insertRule = tD[JD].insertRule, FD.prototype.deleteRule = tD[JD].deleteRule
                }))
              }))
            }(DD, {
              win: FD,
              mutationQueue: JD
            }))), jD("adoptedStyleSheet", (() => OF(DD, DD.doc))), jD("styleDeclaration", (() => function(DD, JD) {
              let {
                styleDeclarationCb: FD,
                mirror: kD,
                ignoreCSSAttributes: sD,
                stylesheetManager: UD
              } = DD, {
                win: xD,
                mutationQueue: dD
              } = JD;
              const uD = xD.CSSStyleDeclaration.prototype.setProperty;
              xD.CSSStyleDeclaration.prototype.setProperty = new Proxy(uD, {
                apply: MF(((DD, JD, xD) => {
                  var uD;
                  const [pD, zD, jD] = xD, tD = DD.apply(JD, xD);
                  if (sD.has(pD)) return tD;
                  const eD = null === (uD = JD.parentRule) || void 0 === uD ? void 0 : uD.parentStyleSheet;
                  UD.onCssomSheetMutation(eD);
                  const {
                    id: yD,
                    styleId: hD
                  } = lF(eD, kD, UD.styleMirror);
                  if (yD && -1 !== yD || hD && -1 !== hD) {
                    const DD = PF(JD.parentRule);
                    dD.queueMutation(eD, (() => FD({
                      id: yD,
                      styleId: hD,
                      set: {
                        property: pD,
                        value: zD,
                        priority: jD
                      },
                      index: DD
                    })))
                  }
                  return tD
                }), "host")
              });
              const pD = xD.CSSStyleDeclaration.prototype.removeProperty;
              return xD.CSSStyleDeclaration.prototype.removeProperty = new Proxy(pD, {
                apply: MF(((DD, JD, xD) => {
                  var uD;
                  const [pD] = xD, zD = DD.apply(JD, xD);
                  if (sD.has(pD)) return zD;
                  const jD = null === (uD = JD.parentRule) || void 0 === uD ? void 0 : uD.parentStyleSheet;
                  UD.onCssomSheetMutation(jD);
                  const {
                    id: tD,
                    styleId: eD
                  } = lF(jD, kD, UD.styleMirror);
                  if (tD && -1 !== tD || eD && -1 !== eD) {
                    const DD = PF(JD.parentRule);
                    dD.queueMutation(jD, (() => FD({
                      id: tD,
                      styleId: eD,
                      remove: {
                        property: pD
                      },
                      index: DD
                    })))
                  }
                  return zD
                }), "host")
              }), MF((() => {
                xD.CSSStyleDeclaration.prototype.setProperty = uD, xD.CSSStyleDeclaration.prototype.removeProperty = pD
              }))
            }(DD, {
              win: FD,
              mutationQueue: JD
            }))), DD.collectFonts && jD("font", (() => function(DD) {
              let {
                fontCb: JD,
                doc: FD
              } = DD;
              const kD = FD.defaultView;
              if (!kD) return () => {};
              const sD = [],
                UD = new WeakMap,
                xD = kD.FontFace;
              kD.FontFace = function(DD, JD, FD) {
                const kD = new xD(DD, JD, FD);
                return UD.set(kD, {
                  family: DD,
                  buffer: "string" != typeof JD,
                  descriptors: FD,
                  fontSource: "string" == typeof JD ? JD : JSON.stringify(Array.from(new Uint8Array(JD)))
                }), kD
              };
              const dD = CD(FD.fonts, "add", (function(DD) {
                return function(FD) {
                  return setTimeout(MF((() => {
                    const DD = UD.get(FD);
                    DD && (JD(DD), UD.delete(FD))
                  })), 0), DD.apply(this, [FD])
                }
              }));
              return sD.push((() => {
                kD.FontFace = xD
              })), sD.push(dD), MF((() => {
                sD.forEach((DD => DD()))
              }))
            }(DD)))
          }
          jD("selection", (() => function(DD) {
            const {
              doc: JD,
              mirror: FD,
              blockClass: kD,
              blockSelector: sD,
              selectionCb: UD
            } = DD;
            let xD = !0;
            const dD = MF((() => {
              const DD = JD.getSelection();
              if (!DD || xD && (null == DD ? void 0 : DD.isCollapsed)) return;
              xD = DD.isCollapsed || !1;
              const dD = [],
                uD = DD.rangeCount || 0;
              for (let JD = 0; uD > JD; JD++) {
                const {
                  startContainer: UD,
                  startOffset: xD,
                  endContainer: uD,
                  endOffset: pD
                } = DD.getRangeAt(JD);
                BF(UD, kD, sD, !0) || BF(uD, kD, sD, !0) || dD.push({
                  start: FD.getId(UD),
                  startOffset: xD,
                  end: FD.getId(uD),
                  endOffset: pD
                })
              }
              UD({
                xt: dD
              })
            }));
            return dD(), UF("selectionchange", dD)
          }(DD))), jD("customElement", (() => function(DD) {
            let {
              doc: JD,
              customElementCb: FD
            } = DD;
            const kD = JD.defaultView;
            return kD && kD.customElements ? CD(kD.customElements, "define", (function(DD) {
              return function(JD, kD, sD) {
                try {
                  FD({
                    define: {
                      name: JD
                    }
                  })
                } catch (DD) {
                  console.warn(`Custom element callback failed for ${JD}`)
                }
                return DD.apply(this, [JD, kD, sD])
              }
            })) : () => {}
          }(DD)));
          for (const JD of DD.plugins) jD(`plugin:${JD.name}`, (() => JD.observer(JD.callback, FD, JD.options)))
        } catch (DD) {
          try {
            dD()
          } catch (DD) {}
          throw DD
        }
        return dD
      }

      function wF(DD) {
        return void 0 !== window[DD]
      }

      function WF(DD) {
        return Boolean(void 0 !== window[DD] && window[DD].prototype && "insertRule" in window[DD].prototype && "deleteRule" in window[DD].prototype)
      }
      var AF = class {
          constructor(DD) {
            sJ(this, "generateIdFn", void 0), sJ(this, "iframeRemoteIdToLocalIdMap", new WeakMap), sJ(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = DD
          }
          getId(DD, JD, FD, kD) {
            if (0 > JD) return JD;
            const sD = FD || this.getRemoteIdToLocalIdMap(DD),
              UD = kD || this.getLocalIdToRemoteIdMap(DD);
            let xD = sD.get(JD);
            return void 0 === xD && (xD = this.generateIdFn(), sD.set(JD, xD), UD.set(xD, JD)), xD
          }
          getIds(DD, JD) {
            const FD = this.getRemoteIdToLocalIdMap(DD),
              kD = this.getLocalIdToRemoteIdMap(DD);
            return JD.map((JD => this.getId(DD, JD, FD, kD)))
          }
          getRemoteId(DD, JD, FD) {
            var kD;
            return "number" != typeof JD || 0 > JD ? JD : null !== (kD = (FD || this.getLocalIdToRemoteIdMap(DD)).get(JD)) && void 0 !== kD ? kD : -1
          }
          getRemoteIds(DD, JD) {
            const FD = this.getLocalIdToRemoteIdMap(DD);
            return JD.map((JD => this.getRemoteId(DD, JD, FD)))
          }
          reset(DD) {
            if (!DD) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(DD), this.iframeLocalIdToRemoteIdMap.delete(DD)
          }
          getRemoteIdToLocalIdMap(DD) {
            let JD = this.iframeRemoteIdToLocalIdMap.get(DD);
            return JD || (JD = new Map, this.iframeRemoteIdToLocalIdMap.set(DD, JD)), JD
          }
          getLocalIdToRemoteIdMap(DD) {
            let JD = this.iframeLocalIdToRemoteIdMap.get(DD);
            return JD || (JD = new Map, this.iframeLocalIdToRemoteIdMap.set(DD, JD)), JD
          }
        },
        Dk = class {
          constructor(DD) {
            sJ(this, "iframes", new WeakMap), sJ(this, "crossOriginIframeMap", new WeakMap), sJ(this, "crossOriginIframeMirror", new AF(YJ)), sJ(this, "crossOriginIframeStyleMirror", void 0), sJ(this, "crossOriginIframeRootIdMap", new WeakMap), sJ(this, "mirror", void 0), sJ(this, "mutationCb", void 0), sJ(this, "wrappedEmit", void 0), sJ(this, "loadListener", void 0), sJ(this, "pageHideListener", void 0), sJ(this, "stylesheetManager", void 0), sJ(this, "recordCrossOriginIframes", void 0), sJ(this, "messageHandler", void 0), sJ(this, "nestedIframeListeners", new Map), sJ(this, "attachedWindows", new WeakMap), sJ(this, "attachedDocuments", new WeakMap), sJ(this, "attachedIframes", new Map), sJ(this, "loadListenerDisposers", new WeakMap), sJ(this, "iframeElementsById", new Map), sJ(this, "pageHideHandlers", new WeakMap), this.mutationCb = DD.mutationCb, this.wrappedEmit = DD.wrappedEmit, this.stylesheetManager = DD.stylesheetManager, this.recordCrossOriginIframes = DD.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new AF(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = DD.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(DD) {
            this.iframes.set(DD, !0), DD.contentWindow && this.crossOriginIframeMap.set(DD.contentWindow, DD)
          }
          registerLoadListenerDisposer(DD, JD) {
            let FD = this.loadListenerDisposers.get(DD);
            FD || (FD = new Set, this.loadListenerDisposers.set(DD, FD)), FD.add(JD);
            const kD = this.mirror.getId(DD); - 1 !== kD && this.iframeElementsById.set(kD, DD)
          }
          getIframeElementById(DD) {
            var JD, FD, kD;
            return null !== (JD = null !== (FD = null === (kD = this.attachedIframes.get(DD)) || void 0 === kD ? void 0 : kD.element) && void 0 !== FD ? FD : this.iframeElementsById.get(DD)) && void 0 !== JD ? JD : null
          }
          forgetIframeId(DD) {
            this.attachedIframes.delete(DD), this.iframeElementsById.delete(DD)
          }
          disposeLoadListeners(DD) {
            const JD = this.loadListenerDisposers.get(DD);
            JD && (JD.forEach((DD => dF(DD))), this.loadListenerDisposers.delete(DD))
          }
          removePageHideListener(DD) {
            const JD = this.pageHideHandlers.get(DD);
            JD && (JD.forEach((DD => {
              let {
                win: JD,
                handler: FD
              } = DD;
              xF(JD, "pagehide", FD)
            })), this.pageHideHandlers.delete(DD))
          }
          addLoadListener(DD) {
            this.loadListener = DD
          }
          addPageHideListener(DD) {
            this.pageHideListener = DD
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(DD, JD) {
            const FD = this.mirror.getId(DD);
            return this.attachedIframes.set(FD, {
              element: DD,
              content: JD
            }), FD
          }
          attachIframe(DD, JD) {
            var FD;
            const kD = this.trackIframeContent(DD, JD);
            if (DD.contentDocument) {
              let JD = this.attachedDocuments.get(DD);
              JD || (JD = new Set, this.attachedDocuments.set(DD, JD)), JD.add(DD.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: kD,
                nextId: null,
                node: JD
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const sD = DD.contentWindow;
            if (this.recordCrossOriginIframes && sD && !this.nestedIframeListeners.has(sD)) {
              const JD = this.handleMessage.bind(this);
              dF((() => {
                sD.addEventListener("message", JD), this.nestedIframeListeners.set(sD, JD);
                let FD = this.attachedWindows.get(DD);
                FD || (FD = new Set, this.attachedWindows.set(DD, FD)), FD.add(sD)
              }))
            }
            dF((() => {
              const JD = DD.contentWindow;
              if (!JD) return;
              let FD = this.pageHideHandlers.get(DD);
              if (FD)
                for (const DD of FD)
                  if (DD.win === JD) return;
              const kD = () => {
                var JD;
                null === (JD = this.pageHideListener) || void 0 === JD || JD.call(this, DD), DD.contentDocument && this.mirror.removeNodeFromMap(DD.contentDocument)
              };
              JD.addEventListener("pagehide", kD), FD || (FD = new Set, this.pageHideHandlers.set(DD, FD)), FD.add({
                win: JD,
                handler: kD
              })
            })), null === (FD = this.loadListener) || void 0 === FD || FD.call(this, DD), DD.contentDocument && DD.contentDocument.adoptedStyleSheets && DD.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(DD.contentDocument.adoptedStyleSheets, this.mirror.getId(DD.contentDocument))
          }
          handleMessage(DD) {
            const JD = DD;
            if ("rrweb" !== JD.data.type || JD.origin !== JD.data.origin) return;
            if (!DD.source) return;
            const FD = this.crossOriginIframeMap.get(DD.source);
            if (!FD) return;
            const kD = this.transformCrossOriginEvent(FD, JD.data.event);
            kD && this.wrappedEmit(kD, JD.data.isCheckout)
          }
          transformCrossOriginEvent(DD, JD) {
            switch (JD.type) {
              case dD.FullSnapshot: {
                this.crossOriginIframeMirror.reset(DD), this.crossOriginIframeStyleMirror.reset(DD), this.replaceIdOnNode(JD.data.node, DD);
                const FD = JD.data.node.id;
                return this.crossOriginIframeRootIdMap.set(DD, FD), this.patchRootIdOnNode(JD.data.node, FD), this.trackIframeContent(DD, JD.data.node), {
                  timestamp: JD.timestamp,
                  type: dD.IncrementalSnapshot,
                  data: {
                    source: uD.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(DD),
                      nextId: null,
                      node: JD.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case dD.Meta:
              case dD.Load:
              case dD.DomContentLoaded:
                return !1;
              case dD.Plugin:
                return JD;
              case dD.Custom:
                return this.replaceIds(JD.data.payload, DD, ["id", "parentId", "previousId", "nextId"]), JD;
              case dD.IncrementalSnapshot:
                switch (JD.data.source) {
                  case uD.Mutation:
                    return JD.data.adds.forEach((JD => {
                      this.replaceIds(JD, DD, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(JD.node, DD);
                      const FD = this.crossOriginIframeRootIdMap.get(DD);
                      FD && this.patchRootIdOnNode(JD.node, FD)
                    })), JD.data.removes.forEach((JD => {
                      this.replaceIds(JD, DD, ["parentId", "id"])
                    })), JD.data.attributes.forEach((JD => {
                      this.replaceIds(JD, DD, ["id"])
                    })), JD.data.texts.forEach((JD => {
                      this.replaceIds(JD, DD, ["id"])
                    })), JD;
                  case uD.Drag:
                  case uD.TouchMove:
                  case uD.MouseMove:
                    return JD.data.positions.forEach((JD => {
                      this.replaceIds(JD, DD, ["id"])
                    })), JD;
                  case uD.ViewportResize:
                    return !1;
                  case uD.MediaInteraction:
                  case uD.MouseInteraction:
                  case uD.Scroll:
                  case uD.CanvasMutation:
                  case uD.Input:
                    return this.replaceIds(JD.data, DD, ["id"]), JD;
                  case uD.StyleSheetRule:
                  case uD.StyleDeclaration:
                    return this.replaceIds(JD.data, DD, ["id"]), this.replaceStyleIds(JD.data, DD, ["styleId"]), JD;
                  case uD.Font:
                    return JD;
                  case uD.Selection:
                    return JD.data.xt.forEach((JD => {
                      this.replaceIds(JD, DD, ["start", "end"])
                    })), JD;
                  case uD.AdoptedStyleSheet:
                    var FD;
                    return this.replaceIds(JD.data, DD, ["id"]), this.replaceStyleIds(JD.data, DD, ["styleIds"]), null === (FD = JD.data.styles) || void 0 === FD || FD.forEach((JD => {
                      this.replaceStyleIds(JD, DD, ["styleId"])
                    })), JD
                }
            }
            return !1
          }
          replace(DD, JD, FD, kD) {
            for (const sD of kD)(Array.isArray(JD[sD]) || "number" == typeof JD[sD]) && (JD[sD] = Array.isArray(JD[sD]) ? DD.getIds(FD, JD[sD]) : DD.getId(FD, JD[sD]));
            return JD
          }
          replaceIds(DD, JD, FD) {
            return this.replace(this.crossOriginIframeMirror, DD, JD, FD)
          }
          replaceStyleIds(DD, JD, FD) {
            return this.replace(this.crossOriginIframeStyleMirror, DD, JD, FD)
          }
          replaceIdOnNode(DD, JD) {
            this.replaceIds(DD, JD, ["id", "rootId"]), "childNodes" in DD && DD.childNodes.forEach((DD => {
              this.replaceIdOnNode(DD, JD)
            }))
          }
          patchRootIdOnNode(DD, JD) {
            DD.type === eD.Document || DD.rootId || (DD.rootId = JD), "childNodes" in DD && DD.childNodes.forEach((DD => {
              this.patchRootIdOnNode(DD, JD)
            }))
          }
          removeIframeById(DD) {
            const JD = this.attachedIframes.get(DD),
              FD = (null == JD ? void 0 : JD.element) || this.iframeElementsById.get(DD) || this.mirror.vY(DD);
            if (this.iframeElementsById.delete(DD), FD) {
              const DD = FD.contentWindow,
                JD = this.attachedWindows.get(FD);
              JD && (JD.forEach((DD => {
                const JD = this.nestedIframeListeners.get(DD);
                JD && (xF(DD, "message", JD), this.nestedIframeListeners.delete(DD)), this.crossOriginIframeMap.delete(DD)
              })), this.attachedWindows.delete(FD)), DD && this.nestedIframeListeners.has(DD) && (xF(DD, "message", this.nestedIframeListeners.get(DD)), this.nestedIframeListeners.delete(DD)), DD && this.crossOriginIframeMap.delete(DD), this.iframes.delete(FD), this.disposeLoadListeners(FD), this.removePageHideListener(FD);
              const kD = this.attachedDocuments.get(FD);
              kD && (kD.forEach((DD => {
                dF((() => this.mirror.removeNodeFromMap(DD)))
              })), dF((() => oF(FD, kD))), this.attachedDocuments.delete(FD))
            }
            JD && this.attachedIframes.delete(DD)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const DD = [];
            this.attachedIframes.forEach(((JD, FD) => {
              this.mirror.has(FD) || DD.push(FD)
            })), DD.forEach((DD => this.removeIframeById(DD)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((DD, JD) => {
              let {
                content: FD
              } = DD;
              this.mirror.has(JD) ? this.mutationCb({
                adds: [{
                  parentId: JD,
                  nextId: null,
                  node: FD
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(JD)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && xF(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((DD, JD) => {
              xF(JD, "message", DD)
            })), this.nestedIframeListeners.clear();
            const DD = new Set;
            this.iframeElementsById.forEach((JD => DD.add(JD))), this.attachedIframes.forEach((JD => {
              let {
                element: FD
              } = JD;
              return DD.add(FD)
            })), DD.forEach((DD => {
              this.disposeLoadListeners(DD), this.removePageHideListener(DD)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Jk = class {
          constructor(DD) {
            sJ(this, "shadowDoms", new WeakSet), sJ(this, "mutationCb", void 0), sJ(this, "scrollCb", void 0), sJ(this, "bypassOptions", void 0), sJ(this, "mirror", void 0), sJ(this, "restoreHandlers", []), this.mutationCb = DD.mutationCb, this.scrollCb = DD.scrollCb, this.bypassOptions = DD.bypassOptions, this.mirror = DD.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(DD, JD) {
            var FD, sD;
            if (!dJ(DD)) return;
            if (this.shadowDoms.has(DD)) return;
            this.shadowDoms.add(DD);
            const UD = null !== (FD = null === (sD = ZD.host(DD)) || void 0 === sD ? void 0 : sD.ownerDocument) && void 0 !== FD ? FD : JD,
              {
                observer: xD,
                buffer: dD
              } = RF(kD(kD({}, this.bypassOptions), {}, {
                doc: UD,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), DD);
            this.restoreHandlers.push({
              doc: UD,
              handler() {
                xD.disconnect(), dD.destroy(), dD.releaseCanvasManager();
                const DD = NF.indexOf(dD); - 1 !== DD && NF.splice(DD, 1)
              }
            }), this.restoreHandlers.push({
              doc: UD,
              handler: HF(kD(kD({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: DD,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              DD.adoptedStyleSheets && DD.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(DD.adoptedStyleSheets, this.mirror.getId(ZD.host(DD))), this.restoreHandlers.push({
                doc: UD,
                handler: OF({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, DD)
              })
            }), 0)
          }
          observeAttachShadow(DD) {
            dF((() => {
              const JD = DD.contentWindow,
                FD = DD.contentDocument;
              JD && FD && this.patchAttachShadow(JD.Element, FD)
            }))
          }
          patchAttachShadow(DD, JD) {
            const FD = this;
            this.restoreHandlers.push({
              doc: JD,
              handler: CD(DD.prototype, "attachShadow", (function(DD) {
                return function(kD) {
                  const sD = DD.call(this, kD),
                    UD = ZD.shadowRoot(this);
                  return UD && ZF(this) && FD.addShadowRoot(UD, JD), sD
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((DD => {
              let {
                handler: JD
              } = DD;
              try {
                JD()
              } catch (JD) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(DD) {
            const JD = [];
            for (const FD of this.restoreHandlers)
              if (FD.doc === DD) try {
                FD.handler()
              } catch (DD) {} else JD.push(FD);
            this.restoreHandlers = JD
          }
        },
        Fk = "skip-frame";

      function kk(DD) {
        if ("object" != typeof DD || null === DD) return !1;
        const {
          x: JD,
          y: FD,
          width: kD,
          height: sD
        } = DD;
        return Number.isFinite(JD) && Number.isFinite(FD) && Number.isFinite(kD) && Number.isFinite(sD) && kD >= 0 && sD >= 0
      }
      for (var sk = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Uk = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), xk = 0; 64 > xk; xk++) Uk[sk.charCodeAt(xk)] = xk;
      var dk = function(DD) {
          var JD, FD = new Uint8Array(DD),
            kD = FD.length,
            sD = "";
          for (JD = 0; kD > JD; JD += 3) sD += sk[FD[JD] >> 2], sD += sk[(3 & FD[JD]) << 4 | FD[JD + 1] >> 4], sD += sk[(15 & FD[JD + 1]) << 2 | FD[JD + 2] >> 6], sD += sk[63 & FD[JD + 2]];
          return kD % 3 == 2 ? sD = sD.substring(0, sD.length - 1) + "=" : kD % 3 == 1 && (sD = sD.substring(0, sD.length - 2) + "=="), sD
        },
        uk = !1,
        pk = new Map,
        zk = (DD, JD, FD) => {
          if (!DD || !ek(DD, JD) && "object" != typeof DD) return;
          const kD = function(DD, JD) {
            let FD = pk.get(DD);
            return FD || (FD = new Map, pk.set(DD, FD)), FD.has(JD) || FD.set(JD, []), FD.get(JD)
          }(FD, DD.constructor.name);
          let sD = kD.indexOf(DD);
          return -1 === sD && (sD = kD.length, kD.push(DD)), sD
        };

      function jk(DD, JD, FD, kD) {
        if (DD instanceof Array) return DD.map((DD => jk(DD, JD, FD, kD)));
        if (null === DD) return DD;
        if (DD instanceof Float32Array || DD instanceof Float64Array || DD instanceof Int32Array || DD instanceof Uint32Array || DD instanceof Uint8Array || DD instanceof Uint16Array || DD instanceof Int16Array || DD instanceof Int8Array || DD instanceof Uint8ClampedArray) return {
          rr_type: DD.constructor.name,
          args: [Object.values(DD)]
        };
        if (DD instanceof ArrayBuffer) return {
          rr_type: DD.constructor.name,
          base64: dk(DD)
        };
        if (DD instanceof DataView) return {
          rr_type: DD.constructor.name,
          args: [jk(DD.buffer, JD, FD, kD), DD.byteOffset, DD.byteLength]
        };
        if (DD instanceof HTMLImageElement) {
          const JD = DD.constructor.name,
            {
              src: FD
            } = DD;
          return {
            rr_type: JD,
            src: FD
          }
        }
        if (DD instanceof HTMLCanvasElement) {
          const JD = "HTMLImageElement";
          let FD;
          try {
            FD = DD.toDataURL(kD.type, kD.quality)
          } catch (DD) {
            throw function(DD) {
              "SecurityError" === (null == DD ? void 0 : DD.name) ? uk || (uk = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", DD)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", DD)
            }(DD), DD
          }
          return {
            rr_type: JD,
            src: FD
          }
        }
        return DD instanceof ImageData ? {
          rr_type: DD.constructor.name,
          args: [jk(DD.data, JD, FD, kD), DD.width, DD.height]
        } : ek(DD, JD) || "object" == typeof DD ? {
          rr_type: DD.constructor.name,
          index: zk(DD, JD, FD)
        } : DD
      }
      var tk = (DD, JD, FD, kD) => DD.map((DD => jk(DD, JD, FD, kD))),
        ek = (DD, JD) => {
          const FD = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((DD => "function" == typeof JD[DD]));
          return Boolean(FD.find((FD => DD instanceof JD[FD])))
        },
        yk = ["webgl", "webgl2"];

      function hk(DD) {
        return "nodeType" in DD
      }

      function rk(DD, JD, FD, sD) {
        const UD = [];
        try {
          if (sD) {
            const sD = function(DD, JD, FD) {
              const sD = DD.GPUCanvasContext;
              if ((null == sD ? void 0 : sD.prototype) && "function" == typeof sD.prototype.configure) return CD(sD.prototype, "configure", (function(sD) {
                return function(UD) {
                  const xD = function(DD) {
                    const {
                      canvas: JD
                    } = DD;
                    return JD && "object" == typeof JD ? JD : null
                  }(this);
                  if (!xD || hk(xD) && BF(xD, JD, FD, !0)) return sD.call(this, UD);
                  hk(xD) && !("__context" in xD) && (xD.__context = "webgpu");
                  const dD = function(DD) {
                    const JD = DD.GPUTextureUsage;
                    return JD ? JD.COPY_SRC | JD.RENDER_ATTACHMENT : null
                  }(DD);
                  return sD.call(this, null !== dD && UD ? kD(kD({}, UD), {}, {
                    usage: "number" == typeof UD.usage ? UD.usage | dD : dD
                  }) : UD)
                }
              }))
            }(DD, JD, FD);
            sD && UD.push(sD)
          }
          const xD = CD(DD.HTMLCanvasElement.prototype, "getContext", (function(DD) {
            return function(kD) {
              const UD = function(DD) {
                return "experimental-webgl" === DD ? "webgl" : DD
              }(kD);
              for (var xD = arguments.length, dD = new Array(xD > 1 ? xD - 1 : 0), uD = 1; uD < xD; uD++) dD[uD - 1] = arguments[uD];
              if (!BF(this, JD, FD, !0) && ("__context" in this || (this.__context = UD), sD && yk.includes(UD)))
                if (dD[0] && "object" == typeof dD[0]) {
                  const DD = dD[0];
                  DD.preserveDrawingBuffer || (DD.preserveDrawingBuffer = !0)
                } else dD.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return DD.apply(this, [kD, ...dD])
            }
          }));
          UD.push(xD)
        } catch (DD) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          UD.forEach((DD => DD()))
        }
      }

      function Gk(DD, JD, FD, kD, sD, UD, xD) {
        const dD = [],
          uD = Object.getOwnPropertyNames(DD);
        for (const pD of uD)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(pD)) try {
            if ("function" != typeof DD[pD]) continue;
            const uD = CD(DD, pD, (function(DD) {
              return function() {
                for (var dD = arguments.length, uD = new Array(dD), zD = 0; zD < dD; zD++) uD[zD] = arguments[zD];
                const jD = DD.apply(this, uD);
                if (zk(jD, UD, this), this.canvas && "tagName" in this.canvas && !BF(this.canvas, kD, sD, !0)) {
                  let kD;
                  try {
                    kD = tk(uD, UD, this, xD)
                  } catch (DD) {}
                  kD && FD(this.canvas, {
                    type: JD,
                    property: pD,
                    args: kD
                  })
                }
                return jD
              }
            }));
            dD.push(uD)
          } catch (UD) {
            const xD = tF(DD, pD, {
              set(DD) {
                this.canvas && "tagName" in this.canvas && !BF(this.canvas, kD, sD, !0) && FD(this.canvas, {
                  type: JD,
                  property: pD,
                  args: [DD],
                  setter: !0
                })
              }
            });
            dD.push(xD)
          }
        return dD
      }
      var Bk = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Lk = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Bk], {
          type: "text/javascript;charset=utf-8"
        });

      function Sk(DD) {
        let JD;
        try {
          if (JD = Lk && (self.URL || self.webkitURL).createObjectURL(Lk), !JD) throw "";
          const FD = new Worker(JD, {
            name: null == DD ? void 0 : DD.name
          });
          return FD.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(JD)
          })), FD
        } catch (JD) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Bk), {
            name: null == DD ? void 0 : DD.name
          })
        }
      }
      var fk = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function nk(DD) {
        for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
        console.warn(`[replay] canvas capture: ${DD}`, ...FD)
      }
      var qk, Ik, ck, Ck = class {
          onFullSnapshot() {
            var DD;
            null === (DD = this.resetFrameDedup) || void 0 === DD || DD.call(this)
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
          constructor(DD) {
            sJ(this, "pendingCanvasMutations", new Map), sJ(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), sJ(this, "mirror", void 0), sJ(this, "mutationCb", void 0), sJ(this, "resetObservers", void 0), sJ(this, "frozen", !1), sJ(this, "locked", !1), sJ(this, "rafIdTimestamp", null), sJ(this, "rafIdFlush", null), sJ(this, "refCount", 0), sJ(this, "torndown", !1), sJ(this, "resetFrameDedup", null), sJ(this, "processMutation", ((DD, JD) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(DD) || this.pendingCanvasMutations.set(DD, []), this.pendingCanvasMutations.get(DD).push(JD)
            }));
            const {
              sampling: JD = "all",
              win: FD,
              blockClass: kD,
              blockSelector: sD,
              recordCanvas: UD,
              dataURLOptions: xD,
              resolutionScale: dD,
              canvasMasking: uD
            } = DD;
            this.mutationCb = DD.mutationCb, this.mirror = DD.mirror, UD && "all" === JD && this.initCanvasMutationObserver(FD, kD, sD, xD), UD && "number" == typeof JD && this.initCanvasFPSObserver(JD, FD, kD, sD, {
              dataURLOptions: xD,
              resolutionScale: dD,
              canvasMasking: uD
            })
          }
          initCanvasFPSObserver(DD, JD, FD, kD, sD) {
            var xD = this;
            if (!("OffscreenCanvas" in JD)) return void nk("disabled because this browser does not support OffscreenCanvas");
            const dD = "number" == typeof sD.resolutionScale && Number.isFinite(sD.resolutionScale) ? Math.min(1, Math.max(.1, sD.resolutionScale)) : 1,
              uD = rk(JD, FD, kD, !0),
              pD = new Map;
            let zD;
            try {
              zD = new Sk
            } catch (DD) {
              return nk(`disabled because the encode worker did not start. ${fk}`, DD), void uD()
            }
            let tD = !1;
            zD.onerror = DD => {
              var JD;
              tD = !0, nk(`stopped because the encode worker failed. ${fk}`, DD), cancelAnimationFrame(rD), null === (JD = zD.terminate) || void 0 === JD || JD.call(zD), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              zD.postMessage({
                resetFrameDedup: !0
              })
            }, zD.onmessage = DD => {
              const {
                id: JD
              } = DD.data;
              if (pD.set(JD, !1), !("base64" in DD.data)) return;
              const {
                base64: FD,
                type: kD,
                displayWidth: sD,
                displayHeight: UD
              } = DD.data;
              this.mutationCb({
                id: JD,
                type: jD["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, sD, UD]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: FD
                      }],
                      type: kD
                    }]
                  }, 0, 0, sD, UD]
                }],
                displayWidth: sD,
                displayHeight: UD
              })
            };
            let eD = !1,
              yD = !1;
            const hD = 1e3 / DD;
            let rD, GD = 0;
            const BD = DD => {
              var uD;
              tD || (GD && hD > DD - GD || (GD = DD, (() => {
                const DD = [],
                  sD = JD => {
                    try {
                      JD.querySelectorAll("canvas").forEach((JD => {
                        BF(JD, FD, kD, !0) || DD.push(JD)
                      })), JD.querySelectorAll("*").forEach((DD => {
                        DD.shadowRoot && sD(DD.shadowRoot)
                      }))
                    } catch (DD) {}
                  };
                return sD(JD.document), DD
              })().forEach((uD = UD((function*(DD) {
                const JD = xD.mirror.getId(DD);
                if (-1 !== JD && !pD.get(JD) && 0 !== DD.width && 0 !== DD.height) {
                  pD.set(JD, !0);
                  try {
                    if (["webgl", "webgl2"].includes(DD.__context)) {
                      var FD, kD;
                      const sD = DD.getContext(DD.__context);
                      if (null == sD || null === (FD = sD.isContextLost) || void 0 === FD ? void 0 : FD.call(sD)) return void pD.set(JD, !1);
                      !1 === (null == sD || null === (kD = sD.getContextAttributes()) || void 0 === kD ? void 0 : kD.preserveDrawingBuffer) && sD.clear(sD.COLOR_BUFFER_BIT)
                    }
                    const UD = DD.clientWidth || DD.width,
                      xD = DD.clientHeight || DD.height,
                      uD = Math.max(1, Math.round(UD * dD)),
                      jD = Math.max(1, Math.round(xD * dD)),
                      tD = function(DD, JD, FD, kD, sD, UD) {
                        if (!DD || "function" != typeof DD.regionsFn) return;
                        let xD;
                        try {
                          xD = DD.regionsFn(JD)
                        } catch (DD) {
                          return Fk
                        }
                        if (void 0 === xD) return;
                        if (!Array.isArray(xD) || !xD.every(kk)) return Fk;
                        const dD = FD / sD,
                          uD = kD / UD;
                        return xD.filter((DD => DD.width > 0 && DD.height > 0)).map((DD => {
                          const JD = Math.floor(DD.x * dD),
                            FD = Math.floor(DD.y * uD);
                          return {
                            x: JD,
                            y: FD,
                            width: Math.ceil((DD.x + DD.width) * dD) - JD,
                            height: Math.ceil((DD.y + DD.height) * uD) - FD
                          }
                        }))
                      }(sD.canvasMasking, DD, uD, jD, UD, xD);
                    if ("skip-frame" === tD) return eD || (eD = !0, nk("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void pD.set(JD, !1);
                    const yD = yield createImageBitmap(DD, 1 > dD ? {
                      resizeWidth: uD,
                      resizeHeight: jD,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: uD,
                      resizeHeight: jD
                    });
                    zD.postMessage({
                      id: JD,
                      bitmap: yD,
                      width: uD,
                      height: jD,
                      displayWidth: UD,
                      displayHeight: xD,
                      dataURLOptions: sD.dataURLOptions,
                      maskRegions: tD
                    }, [yD])
                  } catch (DD) {
                    yD || (yD = !0, nk("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", DD)), pD.set(JD, !1)
                  }
                }
              })), function(DD) {
                return uD.apply(this, arguments)
              }))), rD = requestAnimationFrame(BD))
            };
            rD = requestAnimationFrame(BD), this.resetObservers = () => {
              var DD;
              uD(), cancelAnimationFrame(rD), null === (DD = zD.terminate) || void 0 === DD || DD.call(zD), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(DD, JD, FD, kD) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const sD = rk(DD, JD, FD, !1),
              UD = function(DD, JD, FD, kD, sD) {
                const UD = [],
                  xD = Object.getOwnPropertyNames(JD.CanvasRenderingContext2D.prototype);
                for (const dD of xD) try {
                  if ("function" != typeof JD.CanvasRenderingContext2D.prototype[dD]) continue;
                  const xD = CD(JD.CanvasRenderingContext2D.prototype, dD, (function(UD) {
                    return function() {
                      for (var xD = arguments.length, uD = new Array(xD), pD = 0; pD < xD; pD++) uD[pD] = arguments[pD];
                      return BF(this.canvas, FD, kD, !0) || setTimeout((() => {
                        let FD;
                        try {
                          FD = tk(uD, JD, this, sD)
                        } catch (DD) {
                          return
                        }
                        DD(this.canvas, {
                          type: jD["2D"],
                          property: dD,
                          args: FD
                        })
                      }), 0), UD.apply(this, uD)
                    }
                  }));
                  UD.push(xD)
                } catch (sD) {
                  const xD = tF(JD.CanvasRenderingContext2D.prototype, dD, {
                    set(JD) {
                      BF(this.canvas, FD, kD, !0) || DD(this.canvas, {
                        type: jD["2D"],
                        property: dD,
                        args: [JD],
                        setter: !0
                      })
                    }
                  });
                  UD.push(xD)
                }
                return () => {
                  UD.forEach((DD => DD()))
                }
              }(this.processMutation.bind(this), DD, JD, FD, kD),
              xD = function(DD, JD, FD, kD, sD) {
                const UD = [];
                return void 0 !== JD.WebGLRenderingContext && UD.push(...Gk(JD.WebGLRenderingContext.prototype, jD.WebGL, DD, FD, kD, JD, sD)), void 0 !== JD.WebGL2RenderingContext && UD.push(...Gk(JD.WebGL2RenderingContext.prototype, jD.WebGL2, DD, FD, kD, JD, sD)), () => {
                  UD.forEach((DD => DD()))
                }
              }(this.processMutation.bind(this), DD, JD, FD, kD);
            this.resetObservers = () => {
              sD(), UD(), xD()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const DD = JD => {
              this.rafStamps.latestId = JD, this.rafIdTimestamp = requestAnimationFrame(DD)
            };
            this.rafIdTimestamp = requestAnimationFrame(DD)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((DD, JD) => {
              const FD = this.mirror.getId(JD);
              this.flushPendingCanvasMutationFor(JD, FD)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(DD, JD) {
            if (this.frozen || this.locked) return;
            const FD = this.pendingCanvasMutations.get(DD);
            if (!FD || -1 === JD) return;
            const kD = FD.map((DD => function(DD, JD) {
                if (null == DD) return {};
                var FD, kD, sD = function(DD, JD) {
                  if (null == DD) return {};
                  var FD = {};
                  for (var kD in DD)
                    if ({}.hasOwnProperty.call(DD, kD)) {
                      if (JD.includes(kD)) continue;
                      FD[kD] = DD[kD]
                    } return FD
                }(DD, JD);
                if (Object.getOwnPropertySymbols) {
                  var UD = Object.getOwnPropertySymbols(DD);
                  for (kD = 0; UD.length > kD; kD++) JD.includes(FD = UD[kD]) || {}.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
                }
                return sD
              }(DD, xD))),
              {
                type: sD
              } = FD[0];
            this.mutationCb({
              id: JD,
              type: sD,
              commands: kD
            }), this.pendingCanvasMutations.delete(DD)
          }
        },
        Zk = class {
          constructor(DD) {
            var JD;
            sJ(this, "trackedLinkElements", new WeakSet), sJ(this, "pendingDeferredSheets", new Set), sJ(this, "mutationCb", void 0), sJ(this, "adoptedStyleSheetCb", void 0), sJ(this, "maskAllElementAttributes", void 0), sJ(this, "maskAttributeFn", void 0), sJ(this, "styleMirror", new cF), this.mutationCb = DD.mutationCb, this.adoptedStyleSheetCb = DD.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (JD = DD.maskAllElementAttributes) && void 0 !== JD && JD, this.maskAttributeFn = DD.maskAttributeFn
          }
          attachLinkElement(DD, JD) {
            "_cssText" in JD.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: JD.id,
                attributes: JD.attributes
              }]
            }), this.trackLinkElement(DD)
          }
          beginDeferredLinkInlining(DD, JD) {
            if (-1 === JD || !DD.isConnected) return null;
            let FD = null,
              kD = null;
            try {
              kD = DD.sheet, kD && (FD = function(DD) {
                const JD = [];
                let FD = !1,
                  kD = null;
                const sD = new Map;

                function UD(DD) {
                  const sD = JD.pop();
                  if ("group" === sD.kind) {
                    if (null === DD) {
                      for (; JD.length > 0 && "group" === JD[JD.length - 1].kind;) JD.pop();
                      return void UD(null)
                    }
                    const FD = JD[JD.length - 1];
                    return FD.parts.push(DD), void(FD.index += 1)
                  }
                  if (!sD.importRule) return FD = !0, void(kD = DD);
                  xD(JD[JD.length - 1], sD.importRule, DD)
                }

                function xD(DD, JD, FD) {
                  try {
                    let sD;
                    try {
                      sD = FD || pJ(JD)
                    } catch (DD) {
                      sD = JD.cssText
                    }
                    try {
                      var kD;
                      sD && (null === (kD = JD.styleSheet) || void 0 === kD ? void 0 : kD.href) && (sD = bJ(sD, JD.styleSheet.href))
                    } catch (DD) {}
                    sD && DD.parts.push(sD), DD.index += 1
                  } catch (DD) {
                    UD(null)
                  }
                }

                function dD(DD) {
                  const FD = DD.rules[DD.index];
                  if ("sheet" === DD.kind && yJ(FD)) {
                    const kD = sD.get(FD);
                    return null === kD ? (DD.parts.push(FD.cssText), void(DD.index += 1)) : kD ? void JD.push({
                      kind: "sheet",
                      sheet: kD.sheet,
                      rules: kD.rules,
                      sheetHref: kD.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: FD
                    }) : void xD(DD, FD, null)
                  }
                  if (function(DD, FD) {
                      try {
                        const kD = function(DD) {
                          const JD = DD;
                          if (!JD.cssRules || 0 === JD.cssRules.length) return null;
                          if (JD.media && "string" == typeof JD.media.mediaText) return `@media ${JD.media.mediaText} {`;
                          if (hJ(DD)) {
                            if ("number" == typeof JD.type && 1 !== JD.type) return null;
                            const FD = JD.style ? JD.style.cssText : "";
                            return `${DD.selectorText} {${FD?" "+FD:""}`
                          }
                          if ("containerName" in JD) return "string" != typeof JD.containerQuery || JD.containerName && !rJ.test(JD.containerName) ? null : `@container ${JD.containerName?`${JD.containerName} `:""}${JD.containerQuery} {`;
                          if ("string" == typeof JD.conditionText) {
                            let kD = "";
                            try {
                              var FD;
                              kD = (null === (FD = DD.constructor) || void 0 === FD ? void 0 : FD.name) || ""
                            } catch (DD) {
                              return null
                            }
                            return "" === kD || "Object" === kD || "CSSSupportsRule" === kD ? `@supports ${JD.conditionText} {` : null
                          }
                          return "string" == typeof JD.name ? "keyText" in JD.cssRules[0] ? rJ.test(JD.name) ? `@keyframes ${JD.name} {` : null : "" === JD.name ? "@layer {" : GJ.test(JD.name) ? `@layer ${JD.name} {` : null : null
                        }(DD);
                        if (null === kD) return !1;
                        const sD = FD.sheetHref;
                        return JD.push({
                          kind: "group",
                          rules: Array.from(DD.cssRules),
                          sheetHref: sD,
                          index: 0,
                          parts: [],
                          prelude: sD ? bJ(kD, sD) : kD,
                          fixColons: "sheet" === FD.kind && hJ(DD) && DD.selectorText.includes(":")
                        }), !0
                      } catch (DD) {
                        return !1
                      }
                    }(FD, DD)) return;
                  let kD = FD.cssText;
                  "sheet" === DD.kind && hJ(FD) && FD.selectorText.includes(":") && (kD = eJ(kD)), DD.parts.push(DD.sheetHref ? bJ(kD, DD.sheetHref) : kD), DD.index += 1
                }
                return function(DD) {
                  try {
                    const FD = DD.rules || DD.cssRules;
                    if (!FD) return !1;
                    XD(FD);
                    let kD = DD.href;
                    !kD && DD.ownerNode && (kD = DD.ownerNode.baseURI);
                    const UD = Array.from(FD);
                    return JD.push({
                        kind: "sheet",
                        sheet: DD,
                        rules: UD,
                        sheetHref: kD,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(DD, JD) {
                        const FD = [{
                          sheet: JD,
                          rules: DD,
                          index: 0
                        }];
                        for (; FD.length > 0;) {
                          const JD = FD[FD.length - 1];
                          if (JD.index >= JD.rules.length) {
                            FD.pop();
                            continue
                          }
                          const kD = JD.rules[JD.index];
                          if (JD.index += 1, !yJ(kD) || sD.has(kD)) continue;
                          let UD = null;
                          try {
                            UD = kD.styleSheet
                          } catch (DD) {
                            sD.set(kD, null);
                            continue
                          }
                          if (UD && !FD.some((DD => DD.sheet === UD))) try {
                            const DD = UD.rules || UD.cssRules;
                            if (!DD) continue;
                            XD(DD);
                            let JD = UD.href;
                            !JD && UD.ownerNode && (JD = UD.ownerNode.baseURI);
                            const xD = Array.from(DD);
                            sD.set(kD, {
                              sheet: UD,
                              rules: xD,
                              sheetHref: JD
                            }), FD.push({
                              sheet: UD,
                              rules: xD,
                              index: 0
                            })
                          } catch (DD) {}
                        }
                      }(UD, DD), !0
                  } catch (DD) {
                    return !1
                  }
                }(DD) || (FD = !0), {
                  advance(DD) {
                    if (FD) return !0;
                    const sD = VD();
                    let xD = DD > 0 ? DD : 1;
                    try {
                      for (; !FD && xD > 0;) {
                        const FD = JD[JD.length - 1];
                        if (FD.index >= FD.rules.length) {
                          let JD = null;
                          try {
                            if ("group" === FD.kind) {
                              const DD = FD.prelude + FD.parts.join("") + "}";
                              JD = FD.fixColons ? eJ(DD) : DD
                            } else JD = uJ(FD.parts.join(""))
                          } catch (DD) {}
                          UD(JD)
                        } else {
                          xD -= 1;
                          try {
                            dD(FD)
                          } catch (DD) {
                            UD(null)
                          }
                        }
                      }
                    } catch (DD) {
                      FD = !0, kD = null
                    } finally {
                      WD(VD() - sD)
                    }
                    return FD
                  },
                  text: () => FD ? kD : null,
                  remainingRules() {
                    if (FD) return 0;
                    let DD = 0;
                    for (const FD of JD) DD += FD.rules.length - FD.index;
                    return DD
                  }
                }
              }(kD))
            } catch (DD) {}
            if (!FD || !kD) return JJ(), null;
            const sD = FD;
            let UD = !1;
            const xD = {
              sheet: kD,
              invalidate() {
                UD = !0
              }
            };
            this.pendingDeferredSheets.add(xD);
            let dD = !1;
            return {
              advance: FD => {
                if (dD) return !0;
                const uD = VD(),
                  pD = mD();
                let zD = !0;
                try {
                  if (UD) return dD = !0, JJ(), !0;
                  if (!sD.advance(FD)) return zD = !1, !1;
                  dD = !0;
                  const xD = sD.text();
                  if (!DD.isConnected) return !0;
                  let uD = null;
                  try {
                    uD = DD.sheet
                  } catch (DD) {}
                  return uD !== kD ? (JJ(), !0) : xD ? (this.emitCssTextMutation(DD, JD, xD), !0) : (JJ(), !0)
                } finally {
                  zD && this.pendingDeferredSheets.delete(xD), KD(jD = VD() - uD, null != (tD = pD) ? tD : bD) || (PD.totalMs += jD, jD > PD.slowestSliceMs && (PD.slowestSliceMs = jD))
                }
                var jD, tD
              },
              remainingRules: () => sD.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(xD)
              }
            }
          }
          onCssomSheetMutation(DD) {
            if (DD && 0 !== this.pendingDeferredSheets.size)
              for (const JD of this.pendingDeferredSheets) JD.sheet === DD && (this.pendingDeferredSheets.delete(JD), JD.invalidate())
          }
          inlineDeferredLinkElement(DD, JD) {
            var FD;
            null === (FD = this.beginDeferredLinkInlining(DD, JD)) || void 0 === FD || FD.advance(1 / 0)
          }
          emitCssTextMutation(DD, JD, FD) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: JD,
                attributes: {
                  _cssText: nJ({
                    element: DD,
                    name: "_cssText",
                    value: FD,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(DD) {
            this.trackedLinkElements.has(DD) || (this.trackedLinkElements.add(DD), this.trackStylesheetInLinkElement(DD))
          }
          adoptStyleSheets(DD, JD) {
            if (0 === DD.length) return;
            const FD = {
                id: JD,
                styleIds: []
              },
              kD = [];
            for (const sD of DD) {
              let DD;
              if (this.styleMirror.has(sD)) DD = this.styleMirror.getId(sD);
              else {
                const JD = this.styleMirror.add(sD);
                DD = JD;
                const FD = VD();
                try {
                  wD((() => {
                    try {
                      const DD = sD.rules || sD.cssRules;
                      DD && XD(DD)
                    } catch (DD) {}
                    kD.push({
                      styleId: JD,
                      rules: Array.from(sD.rules || CSSRule, ((DD, JD) => ({
                        rule: tJ(DD, sD.href),
                        index: JD
                      })))
                    })
                  }))
                } finally {
                  WD(VD() - FD)
                }
              }
              FD.styleIds.push(DD)
            }
            kD.length > 0 && (FD.styles = kD), this.adoptedStyleSheetCb(FD)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), wJ.forEach((DD => DD.abort())), wJ.clear()
          }
          trackStylesheetInLinkElement(DD) {}
        },
        Vk = class {
          constructor() {
            sJ(this, "nodeMap", new WeakMap), sJ(this, "active", !1)
          }
          inOtherBuffer(DD, JD) {
            const FD = this.nodeMap.get(DD);
            return FD && Array.from(FD).some((DD => DD !== JD))
          }
          add(DD, JD) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(DD, (this.nodeMap.get(DD) || new Set).add(JD))
          }
          destroy() {}
        },
        bk = !1;
      try {
        if (2 !== Array.from([1], (DD => 2 * DD))[0]) {
          var Tk;
          const DD = document.createElement("iframe");
          document.body.appendChild(DD), Array.from = (null === (Tk = DD.contentWindow) || void 0 === Tk ? void 0 : Tk.Array.from) || Array.from, document.body.removeChild(DD)
        }
      } catch (DD) {
        console.debug("Unable to override Array.from", DD)
      }
      var ik = new BJ,
        mk = new Set([uD.Mutation, uD.MediaInteraction, uD.StyleSheetRule, uD.CanvasMutation, uD.Font, uD.Log, uD.StyleDeclaration, uD.AdoptedStyleSheet]);

      function Kk(DD) {
        const JD = window;
        if ("function" == typeof JD.requestIdleCallback) {
          const FD = JD.requestIdleCallback(DD, {
            timeout: 2e3
          });
          return {
            cancel() {
              var DD;
              return null === (DD = JD.cancelIdleCallback) || void 0 === DD ? void 0 : DD.call(JD, FD)
            }
          }
        }
        const FD = setTimeout(DD, 250);
        return {
          cancel: () => clearTimeout(FD)
        }
      }

      function Ek() {
        let DD, JD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          FD = !1,
          sD = !1;
        const {
          emit: UD,
          checkoutEveryNms: xD,
          checkoutEveryNth: pD,
          blockClass: zD = "rr-block",
          blockSelector: jD = null,
          ignoreClass: tD = "rr-ignore",
          ignoreSelector: eD = null,
          maskTextClass: yD = "rr-mask",
          maskTextSelector: hD = null,
          inlineStylesheet: rD = !0,
          inlineStylesheetBudgetRules: GD,
          maskAllInputs: BD,
          maskInputOptions: LD,
          slimDOMOptions: SD,
          maskInputFn: fD,
          maskTextFn: nD,
          maskAllElementAttributes: qD = !1,
          maskAttributeFn: ID,
          hooks: cD,
          packFn: CD,
          sampling: VD = {},
          dataURLOptions: bD = {},
          canvasResolutionScale: TD,
          canvasMasking: mD,
          mousemoveWait: KD,
          recordDOM: ED = !0,
          recordCanvas: YD = !1,
          recordCrossOriginIframes: MD = !1,
          recordAfter: ND = ("DOMContentLoaded" === JD.recordAfter ? JD.recordAfter : "load"),
          userTriggeredOnInput: aD = !1,
          collectFonts: RD = !1,
          inlineImages: HD = !1,
          plugins: oD,
          keepIframeSrcFn: gD = () => !1,
          ignoreCSSAttributes: vD = new Set([]),
          attributeFilter: PD,
          errorHandler: QD
        } = JD;
        ! function(DD) {
          bF = DD
        }(QD);
        const XD = kD({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, bD),
          wD = !MD || window.parent === window;
        let WD = !1;
        if (!wD) try {
          window.parent.document && (WD = !1)
        } catch (JD) {
          WD = !0
        }
        if (wD && !UD) throw new Error("emit function is required");
        if (!wD && !WD) return () => {};
        void 0 !== KD && void 0 === VD.mousemove && (VD.mousemove = KD), ik.reset();
        const AD = !0 === BD ? {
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
          } : void 0 !== LD ? LD : {
            password: !0
          },
          JJ = kF(void 0 !== SD && SD);
        let kJ;
        ! function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in DD && !DD.NodeList.prototype.forEach && (DD.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in DD && !DD.DOMTokenList.prototype.forEach && (DD.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let sJ = 0;
        const UJ = new Map;
        let xJ, dJ;
        const uJ = DD => {
          for (const JD of oD || []) JD.eventProcessor && (DD = JD.eventProcessor(DD));
          return CD && !WD && (DD = CD(DD)), DD
        };
        qk = (DD, JD) => {
          var FD;
          const kD = DD;
          if (kD.timestamp = eF(), !(null === (FD = NF[0]) || void 0 === FD ? void 0 : FD.isFrozen()) || kD.type === dD.FullSnapshot || kD.type === dD.IncrementalSnapshot && mk.has(kD.data.source) || NF.forEach((DD => DD.unfreeze())), wD) null == UD || UD(uJ(kD), JD);
          else if (WD) {
            const DD = {
              type: "rrweb",
              event: uJ(kD),
              origin: window.location.origin,
              isCheckout: JD
            };
            window.parent.postMessage(DD, "*")
          }
          if (kD.type === dD.FullSnapshot) kJ = kD, sJ = 0;
          else if (kD.type === dD.IncrementalSnapshot) {
            if (kD.data.source === uD.Mutation && kD.data.isAttachIframe) return;
            sJ++, (pD && sJ >= pD || xD && kD.timestamp - kJ.timestamp > xD) && Ik(!0)
          }
        };
        const pJ = DD => {
            if (DD.removes && DD.removes.length > 0) {
              const JD = DD.adds.length > 0 ? new Set(DD.adds.map((DD => DD.node.id))) : null,
                FD = new Set;
              if (DD.adds.length > 0)
                for (const kD of DD.adds) {
                  const DD = ik.vY(kD.node.id);
                  DD && "IFRAME" === DD.nodeName && FD.add(DD)
                }
              DD.removes.forEach((DD => {
                let {
                  id: kD
                } = DD;
                if (JD && JD.has(kD)) return;
                const sD = eJ.getIframeElementById(kD);
                sD && FD.has(sD) ? eJ.forgetIframeId(kD) : (null == xJ || xJ(kD), eJ.removeIframeById(kD))
              })), null == dJ || dJ(), eJ.cleanupDetachedIframes()
            }
            qk({
              type: dD.IncrementalSnapshot,
              data: kD({
                source: uD.Mutation
              }, DD)
            })
          },
          zJ = DD => qk({
            type: dD.IncrementalSnapshot,
            data: kD({
              source: uD.Scroll
            }, DD)
          }),
          jJ = DD => qk({
            type: dD.IncrementalSnapshot,
            data: kD({
              source: uD.CanvasMutation
            }, DD)
          }),
          tJ = new Zk({
            mutationCb: pJ,
            adoptedStyleSheetCb: DD => qk({
              type: dD.IncrementalSnapshot,
              data: kD({
                source: uD.AdoptedStyleSheet
              }, DD)
            }),
            maskAllElementAttributes: qD,
            maskAttributeFn: ID
          }),
          eJ = new Dk({
            mirror: ik,
            mutationCb: pJ,
            stylesheetManager: tJ,
            recordCrossOriginIframes: MD,
            wrappedEmit: qk
          });
        for (const kD of oD || []) kD.getMirror && kD.getMirror({
          nodeMirror: ik,
          crossOriginIframeMirror: eJ.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: eJ.crossOriginIframeStyleMirror
        });
        const yJ = new Vk,
          hJ = null == mD ? void 0 : mD.configured;
        ck = new Ck({
          recordCanvas: YD,
          mutationCb: jJ,
          win: window,
          blockClass: zD,
          blockSelector: jD,
          mirror: ik,
          sampling: VD.canvas,
          dataURLOptions: XD,
          resolutionScale: TD,
          canvasMasking: mD
        });
        const rJ = new Jk({
          mutationCb: pJ,
          scrollCb: zJ,
          bypassOptions: {
            blockClass: zD,
            blockSelector: jD,
            maskTextClass: yD,
            maskTextSelector: hD,
            inlineStylesheet: rD,
            maskInputOptions: AD,
            dataURLOptions: XD,
            maskTextFn: nD,
            maskInputFn: fD,
            maskAllElementAttributes: qD,
            maskAttributeFn: ID,
            recordCanvas: YD,
            canvasMaskingConfigured: hJ,
            inlineImages: HD,
            sampling: VD,
            slimDOMOptions: JJ,
            iframeManager: eJ,
            stylesheetManager: tJ,
            canvasManager: ck,
            keepIframeSrcFn: gD,
            processedNodeManager: yJ,
            attributeFilter: PD
          },
          mirror: ik
        });
        Ik = function() {
          let JD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (ED) {
            lD(GD);
            try {
              if (qk({
                  type: dD.Meta,
                  data: {
                    href: window.location.href,
                    width: rF(),
                    height: hF()
                  }
                }, JD), FD) return;
              null == DD || DD.cancel(), DD = void 0, tJ.reset(), rJ.init(), NF.forEach((DD => DD.lock()));
              let kD = null,
                sD = [];
              try {
                kD = function(DD, JD) {
                  const {
                    mirror: FD = new BJ,
                    blockClass: kD = "rr-block",
                    blockSelector: sD = null,
                    maskTextClass: UD = "rr-mask",
                    maskTextSelector: xD = null,
                    inlineStylesheet: dD = !0,
                    inlineImages: uD = !1,
                    recordCanvas: pD = !1,
                    canvasMaskingConfigured: zD,
                    maskAllInputs: jD = !1,
                    maskTextFn: tD,
                    maskInputFn: eD,
                    maskAllElementAttributes: yD = !1,
                    maskAttributeFn: hD,
                    slimDOM: rD = !1,
                    dataURLOptions: GD,
                    preserveWhiteSpace: BD,
                    onSerialize: LD,
                    onIframeLoad: SD,
                    iframeLoadTimeout: fD,
                    onIframeListenerRegistered: nD,
                    onStylesheetLoad: qD,
                    stylesheetLoadTimeout: ID,
                    keepIframeSrcFn: cD = () => !1,
                    maxDepth: CD,
                    inlineStylesheetBudgetRules: ZD
                  } = JD || {}, VD = !0 === jD ? {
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
                  } : !1 === jD ? {
                    password: !0
                  } : jD, bD = kF(rD);
                  lD(ZD);
                  try {
                    return FF(DD, {
                      doc: DD,
                      mirror: FD,
                      blockClass: kD,
                      blockSelector: sD,
                      maskTextClass: UD,
                      maskTextSelector: xD,
                      skipChild: !1,
                      inlineStylesheet: dD,
                      maskInputOptions: VD,
                      maskTextFn: tD,
                      maskInputFn: eD,
                      maskAllElementAttributes: yD,
                      maskAttributeFn: hD,
                      slimDOMOptions: bD,
                      dataURLOptions: GD,
                      inlineImages: uD,
                      recordCanvas: pD,
                      canvasMaskingConfigured: zD,
                      preserveWhiteSpace: BD,
                      onSerialize: LD,
                      onIframeLoad: SD,
                      iframeLoadTimeout: fD,
                      onIframeListenerRegistered: nD,
                      onStylesheetLoad: qD,
                      stylesheetLoadTimeout: ID,
                      keepIframeSrcFn: cD,
                      newlyAddedElement: !1,
                      maxDepth: CD
                    })
                  } finally {
                    OD()
                  }
                }(document, {
                  mirror: ik,
                  blockClass: zD,
                  blockSelector: jD,
                  maskTextClass: yD,
                  maskTextSelector: hD,
                  inlineStylesheet: rD,
                  maskAllInputs: AD,
                  inlineStylesheetBudgetRules: GD,
                  maskTextFn: nD,
                  maskInputFn: fD,
                  maskAllElementAttributes: qD,
                  maskAttributeFn: ID,
                  slimDOM: JJ,
                  dataURLOptions: XD,
                  recordCanvas: YD,
                  canvasMaskingConfigured: hJ,
                  inlineImages: HD,
                  onSerialize(DD) {
                    nF(DD, ik) && eJ.addIframe(DD), qF(DD, ik) && tJ.trackLinkElement(DD), IF(DD) && rJ.addShadowRoot(ZD.shadowRoot(DD), document)
                  },
                  onIframeLoad(DD, JD) {
                    eJ.attachIframe(DD, JD), rJ.observeAttachShadow(DD)
                  },
                  onIframeListenerRegistered(DD, JD) {
                    eJ.registerLoadListenerDisposer(DD, JD)
                  },
                  onStylesheetLoad(DD, JD) {
                    tJ.attachLinkElement(DD, JD)
                  },
                  keepIframeSrcFn: gD
                })
              } finally {
                sD = DJ()
              }
              if (FD) return;
              if (!kD) return console.warn("Failed to snapshot the document");
              if (qk({
                  type: dD.FullSnapshot,
                  data: {
                    node: kD,
                    initialOffset: yF(window)
                  }
                }, JD), FD) return;
              if (NF.forEach((DD => DD.unlock())), ck.onFullSnapshot(), sD.length) {
                const JD = function(DD, JD, FD) {
                  let kD = !1,
                    sD = null,
                    UD = 0,
                    xD = null;
                  const dD = () => null !== xD || DD.length > UD,
                    uD = () => {
                      const FD = DD[UD];
                      DD[UD] = null, UD += 1, FD && dF((() => {
                        xD = JD.beginDeferredLinkInlining(FD, ik.getId(FD))
                      }))
                    },
                    pD = () => {
                      if (!xD) return;
                      const DD = xD;
                      let JD = !0;
                      dF((() => {
                        JD = DD.advance(200)
                      })), JD && (xD = null)
                    },
                    zD = DD => {
                      if (sD = null, kD) return;
                      let JD = 0;
                      do {
                        try {
                          xD || uD(), pD()
                        } catch (DD) {
                          null == xD || xD.discard(), xD = null, FJ(1)
                        }
                        JD += 1
                      } while (!kD && dD() && (DD ? !DD.didTimeout && DD.timeRemaining() > 5 : 10 > JD));
                      kD || (dD() ? sD = Kk(zD) : FD())
                    };
                  return sD = Kk(zD), {
                    cancel() {
                      kD = !0, null == xD || xD.discard(), xD = null, null == sD || sD.cancel(), sD = null
                    },
                    flush() {
                      if (kD) return;
                      kD = !0, null == sD || sD.cancel(), sD = null;
                      let JD = 0,
                        zD = 0;
                      for (; dD() && 50 > JD;) {
                        xD || uD();
                        const FD = xD;
                        if (FD)
                          if (Math.floor(FD.remainingRules() / 200) + 1 > 50 - JD) FD.discard(), xD = null, zD += 1;
                          else {
                            try {
                              pD()
                            } catch (DD) {
                              null == xD || xD.discard(), xD = null, zD += 1
                            }
                            JD += 1
                          }
                      }
                      if (dD() || zD > 0) {
                        let JD = zD + (null !== xD ? 1 : 0);
                        for (let FD = UD; DD.length > FD; FD++) null !== DD[FD] && (JD += 1);
                        FJ(JD), null == xD || xD.discard(), xD = null
                      }
                      FD()
                    }
                  }
                }(sD, tJ, (() => {
                  DD === JD && (DD = void 0)
                }));
                DD = JD
              }
              MD && eJ.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && tJ.adoptStyleSheets(document.adoptedStyleSheets, ik.getId(document))
            } finally {
              OD()
            }
          }
        };
        try {
          const JD = [];
          JD.push(UF("pagehide", (() => {
            try {
              null == DD || DD.flush()
            } catch (JD) {}
            DD = void 0
          }), window));
          for (const DD of ["visibilitychange", "freeze", "resume"]) JD.push(UF(DD, iD, document));
          xJ = DD => {
            const FD = UJ.get(DD);
            FD && (FD.forEach((DD => {
              dF(DD);
              const FD = JD.indexOf(DD); - 1 !== FD && JD.splice(FD, 1)
            })), UJ.delete(DD))
          }, dJ = () => {
            for (const [JD] of UJ) {
              const FD = ik.vY(JD);
              if (FD) try {
                FD.contentDocument && FD.contentDocument.defaultView || null == xJ || xJ(JD)
              } catch (DD) {
                null == xJ || xJ(JD)
              } else null == xJ || xJ(JD)
            }
          };
          const UD = DD => {
            var JD;
            return MF(XF)({
              mutationCb: pJ,
              mousemoveCb: (DD, JD) => qk({
                type: dD.IncrementalSnapshot,
                data: {
                  source: JD,
                  positions: DD
                }
              }),
              mouseInteractionCb: DD => qk({
                type: dD.IncrementalSnapshot,
                data: kD({
                  source: uD.MouseInteraction
                }, DD)
              }),
              scrollCb: zJ,
              viewportResizeCb: DD => qk({
                type: dD.IncrementalSnapshot,
                data: kD({
                  source: uD.ViewportResize
                }, DD)
              }),
              inputCb: DD => qk({
                type: dD.IncrementalSnapshot,
                data: kD({
                  source: uD.Input
                }, DD)
              }),
              mediaInteractionCb: DD => qk({
                type: dD.IncrementalSnapshot,
                data: kD({
                  source: uD.MediaInteraction
                }, DD)
              }),
              styleSheetRuleCb: DD => qk({
                type: dD.IncrementalSnapshot,
                data: kD({
                  source: uD.StyleSheetRule
                }, DD)
              }),
              styleDeclarationCb: DD => qk({
                type: dD.IncrementalSnapshot,
                data: kD({
                  source: uD.StyleDeclaration
                }, DD)
              }),
              canvasMutationCb: jJ,
              fontCb: DD => qk({
                type: dD.IncrementalSnapshot,
                data: kD({
                  source: uD.Font
                }, DD)
              }),
              selectionCb(DD) {
                qk({
                  type: dD.IncrementalSnapshot,
                  data: kD({
                    source: uD.Selection
                  }, DD)
                })
              },
              customElementCb(DD) {
                qk({
                  type: dD.IncrementalSnapshot,
                  data: kD({
                    source: uD.CustomElement
                  }, DD)
                })
              },
              blockClass: zD,
              ignoreClass: tD,
              ignoreSelector: eD,
              maskTextClass: yD,
              maskTextSelector: hD,
              maskInputOptions: AD,
              inlineStylesheet: rD,
              sampling: VD,
              recordDOM: ED,
              recordCanvas: YD,
              canvasMaskingConfigured: hJ,
              inlineImages: HD,
              userTriggeredOnInput: aD,
              collectFonts: RD,
              doc: DD,
              maskInputFn: fD,
              maskTextFn: nD,
              maskAllElementAttributes: qD,
              maskAttributeFn: ID,
              keepIframeSrcFn: gD,
              blockSelector: jD,
              slimDOMOptions: JJ,
              dataURLOptions: XD,
              mirror: ik,
              iframeManager: eJ,
              stylesheetManager: tJ,
              shadowDomManager: rJ,
              processedNodeManager: yJ,
              canvasManager: ck,
              ignoreCSSAttributes: vD,
              attributeFilter: PD,
              plugins: (null == oD || null === (JD = oD.filter((DD => DD.observer))) || void 0 === JD ? void 0 : JD.map((DD => ({
                name: DD.name,
                observer: DD.observer,
                options: DD.options,
                callback: JD => qk({
                  type: dD.Plugin,
                  data: {
                    plugin: DD.name,
                    payload: JD
                  }
                })
              })))) || []
            }, cD)
          };
          eJ.addLoadListener((DD => {
            try {
              const FD = ik.getId(DD),
                kD = UD(DD.contentDocument);
              if ("function" == typeof kD && (JD.push(kD), -1 !== FD)) {
                let DD = UJ.get(FD);
                DD || (DD = new Set, UJ.set(FD, DD)), DD.add(kD)
              }
            } catch (JD) {
              console.warn(JD)
            }
          })), eJ.addPageHideListener((DD => {
            const JD = ik.getId(DD);
            null == xJ || xJ(JD), oF(DD)
          }));
          let xD = -1;
          const pD = DD => qk({
              type: dD.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: DD
              }
            }),
            GD = () => {
              var DD, JD, FD, kD;
              const sD = document,
                UD = null !== (DD = null !== (JD = null !== (FD = null !== (kD = sD.fullscreenElement) && void 0 !== kD ? kD : sD.webkitFullscreenElement) && void 0 !== FD ? FD : sD.mozFullScreenElement) && void 0 !== JD ? JD : sD.msFullscreenElement) && void 0 !== DD ? DD : null,
                dD = UD ? ik.getId(UD) : -1;
              dD !== xD && (-1 !== xD && pD({
                id: xD,
                enter: !1
              }), xD = dD, -1 !== dD && pD({
                id: dD,
                enter: !0
              }))
            },
            BD = () => {
              if (FD || sD) return;
              if (sD = !0, Ik(), FD) return;
              const DD = UD(document);
              FD ? "function" == typeof DD && uF([DD]) : ("function" == typeof DD && JD.push(DD), JD.push(UF("fullscreenchange", GD)), JD.push(UF("webkitfullscreenchange", GD)), JD.push(UF("mozfullscreenchange", GD)), JD.push(UF("MSFullscreenChange", GD)), bk = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? BD() : (JD.push(UF("DOMContentLoaded", (() => {
            qk({
              type: dD.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === ND && setTimeout(BD, 0)
          }))), JD.push(UF("load", (() => {
            qk({
              type: dD.Load,
              data: {}
            }), "load" === ND && BD()
          }), window))), () => {
            FD = !0;
            try {
              null == DD || DD.flush()
            } catch (JD) {}
            DD = void 0, uF(JD), yJ.destroy(), eJ.removeLoadListener(), eJ.destroy(), UJ.clear(), rJ.reset(), ik.reset(), bk = !1, bF = void 0
          }
        } catch (JD) {
          console.warn(JD)
        }
      }
      Ek.addCustomEvent = (DD, JD) => {
        if (!bk) throw new Error("please add custom event after start recording");
        qk({
          type: dD.Custom,
          data: {
            tag: DD,
            payload: JD
          }
        })
      }, Ek.freezePage = () => {
        NF.forEach((DD => DD.freeze()))
      }, Ek.takeFullSnapshot = DD => {
        if (!bk) throw new Error("please take full snapshot after start recording");
        Ik(DD)
      }, Ek.isRecording = () => bk, Ek.mirror = ik, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Yk = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Yk.source}`, "i"), new RegExp(Yk.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Mk = Object.create(null);

      function Nk(DD) {
        return Nk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
          return typeof DD
        } : function(DD) {
          return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
        }, Nk(DD)
      }

      function ak(DD, JD, FD) {
        return (JD = function(DD) {
          var JD = function(DD) {
            if ("object" != Nk(DD) || !DD) return DD;
            var JD = DD[Symbol.toPrimitive];
            if (void 0 !== JD) {
              var FD = JD.call(DD, "string");
              if ("object" != Nk(FD)) return FD;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(DD)
          }(DD);
          return "symbol" == Nk(JD) ? JD : JD + ""
        }(JD)) in DD ? Object.defineProperty(DD, JD, {
          value: FD,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : DD[JD] = FD, DD
      }
      Mk.Node = Object.create(null), Mk.ShadowRoot = Object.create(null), Mk.MutationObserver = Object.create(null), Mk.Element = Object.create(null);
      var Rk = class {
          constructor(DD) {
            ak(this, "fileName", void 0), ak(this, "functionName", void 0), ak(this, "lineNumber", void 0), ak(this, "columnNumber", void 0), this.fileName = DD.fileName || "", this.functionName = DD.functionName || "", this.lineNumber = DD.lineNumber, this.columnNumber = DD.columnNumber
          }
          toString() {
            const DD = this.lineNumber || "",
              JD = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${DD}:${JD})` : `${this.fileName}:${DD}:${JD}`
          }
        },
        Hk = /(^|@)\S+:\d+/,
        gk = /^\s*at .*(\S+:\d+|\(native\))/m,
        vk = /^(eval@)?(\[native code])?$/,
        Pk = {
          parse(DD) {
            return DD ? void 0 !== DD.stacktrace || void 0 !== DD["opera#sourceloc"] ? this.parseOpera(DD) : DD.stack && DD.stack.match(gk) ? this.parseV8OrIE(DD) : DD.stack ? this.parseFFOrSafari(DD) : [] : []
          },
          extractLocation(DD) {
            if (-1 === DD.indexOf(":")) return [DD];
            const JD = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(DD.replace(/[()]/g, ""));
            if (!JD) throw new Error(`Cannot parse given url: ${DD}`);
            return [JD[1], JD[2] || void 0, JD[3] || void 0]
          },
          parseV8OrIE(DD) {
            return DD.stack.split("\n").filter((function(DD) {
              return !!DD.match(gk)
            }), this).map((function(DD) {
              DD.indexOf("(eval ") > -1 && (DD = DD.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let JD = DD.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const FD = JD.match(/ (\((.+):(\d+):(\d+)\)$)/);
              JD = FD ? JD.replace(FD[0], "") : JD;
              const kD = JD.split(/\s+/).slice(1),
                sD = this.extractLocation(FD ? FD[1] : kD.pop());
              return new Rk({
                functionName: kD.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(sD[0]) > -1 ? void 0 : sD[0],
                lineNumber: sD[1],
                columnNumber: sD[2]
              })
            }), this)
          },
          parseFFOrSafari(DD) {
            return DD.stack.split("\n").filter((function(DD) {
              return !DD.match(vk)
            }), this).map((function(DD) {
              if (DD.indexOf(" > eval") > -1 && (DD = DD.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === DD.indexOf("@") && -1 === DD.indexOf(":")) return new Rk({
                functionName: DD
              });
              {
                const JD = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  FD = DD.match(JD),
                  kD = FD && FD[1] ? FD[1] : void 0,
                  sD = this.extractLocation(DD.replace(JD, ""));
                return new Rk({
                  functionName: kD,
                  fileName: sD[0],
                  lineNumber: sD[1],
                  columnNumber: sD[2]
                })
              }
            }), this)
          },
          parseOpera(DD) {
            return !DD.stacktrace || DD.message.indexOf("\n") > -1 && DD.message.split("\n").length > DD.stacktrace.split("\n").length ? this.parseOpera9(DD) : DD.stack ? this.parseOpera11(DD) : this.parseOpera10(DD)
          },
          parseOpera9(DD) {
            const JD = /Line (\d+).*script (?:in )?(\S+)/i,
              FD = DD.message.split("\n"),
              kD = [];
            for (let sD = 2, UD = FD.length; UD > sD; sD += 2) {
              const DD = JD.exec(FD[sD]);
              DD && kD.push(new Rk({
                fileName: DD[2],
                lineNumber: parseFloat(DD[1])
              }))
            }
            return kD
          },
          parseOpera10(DD) {
            const JD = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              FD = DD.stacktrace.split("\n"),
              kD = [];
            for (let sD = 0, UD = FD.length; UD > sD; sD += 2) {
              const DD = JD.exec(FD[sD]);
              DD && kD.push(new Rk({
                functionName: DD[3] || void 0,
                fileName: DD[2],
                lineNumber: parseFloat(DD[1])
              }))
            }
            return kD
          },
          parseOpera11(DD) {
            return DD.stack.split("\n").filter((function(DD) {
              return !!DD.match(Hk) && !DD.match(/^Error created at/)
            }), this).map((function(DD) {
              const JD = DD.split("@"),
                FD = this.extractLocation(JD.pop());
              return new Rk({
                functionName: (JD.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: FD[0],
                lineNumber: FD[1],
                columnNumber: FD[2]
              })
            }), this)
          }
        };

      function lk(DD) {
        if (!DD || !DD.outerHTML) return "";
        let JD = "";
        for (; DD.parentElement;) {
          let FD = DD.localName;
          if (!FD) break;
          FD = FD.toLowerCase();
          const kD = DD.parentElement,
            sD = [];
          if (kD.children && kD.children.length > 0)
            for (let DD = 0; kD.children.length > DD; DD++) {
              const JD = kD.children[DD];
              JD.localName && JD.localName.toLowerCase && JD.localName.toLowerCase() === FD && sD.push(JD)
            }
          sD.length > 1 && (FD += `:eq(${sD.indexOf(DD)})`), JD = FD + (JD ? ">" + JD : ""), DD = kD
        }
        return JD
      }

      function Ok(DD) {
        return Array.isArray(DD)
      }

      function Qk(DD) {
        return "object" == typeof DD && null !== DD && !Ok(DD)
      }

      function Xk(DD, JD) {
        if (0 === JD) return !0;
        const FD = Object.keys(DD);
        for (const kD of FD)
          if (Qk(DD[kD]) && Xk(DD[kD], JD - 1)) return !0;
        return !1
      }

      function wk(DD, JD) {
        const FD = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(FD, JD);
        const kD = [],
          sD = [];
        return JSON.stringify(DD, (function(DD, JD) {
          if (kD.length > 0) {
            const FD = kD.indexOf(this);
            ~FD ? kD.splice(FD + 1) : kD.push(this), ~FD ? sD.splice(FD, 1 / 0, DD) : sD.push(DD), ~kD.indexOf(JD) && (JD = kD[0] === JD ? "[Circular ~]" : "[Circular ~." + sD.slice(0, kD.indexOf(JD)).join(".") + "]")
          } else kD.push(JD);
          if (null === JD) return JD;
          if (void 0 === JD) return "undefined";
          if (Qk(UD = JD) && Object.keys(UD).length > FD.numOfKeysLimit || "function" == typeof UD || Qk(UD) && Xk(UD, FD.depthOfLimit)) return function(DD) {
            let JD = DD.toString();
            return FD.stringLengthLimit && JD.length > FD.stringLengthLimit && (JD = `${JD.slice(0,FD.stringLengthLimit)}...`), JD
          }(JD);
          var UD;
          if ("bigint" == typeof JD) return JD.toString() + "n";
          if (JD instanceof Event) {
            const DD = {};
            for (const FD in JD) {
              const kD = JD[FD];
              DD[FD] = Ok(kD) ? lk(kD.length ? kD[0] : null) : kD
            }
            return DD
          }
          return JD instanceof Node ? JD instanceof HTMLElement ? JD ? JD.outerHTML : "" : JD.nodeName : JD instanceof Error ? JD.stack ? JD.stack + "\nEnd of stack for Error object" : JD.name + ": " + JD.message : JD
        }))
      }
      var Wk = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Ak(DD, JD, FD) {
        const kD = FD ? Object.assign({}, Wk, FD) : Wk,
          sD = kD.logger;
        if (!sD) return () => {};
        let UD;
        UD = "string" == typeof sD ? JD[sD] : sD;
        let xD = 0,
          dD = !1,
          uD = !0;
        const pD = [];
        if (kD.level.includes("error")) {
          const FD = JD => {
            const FD = JD.message;
            DD({
              level: "error",
              trace: Pk.parse(JD.error).map((DD => DD.toString())),
              payload: [wk(FD, kD.stringifyOptions)]
            })
          };
          JD.addEventListener("error", FD), pD.push((() => {
            JD.removeEventListener("error", FD)
          }));
          const sD = JD => {
            let FD, sD;
            JD.reason instanceof Error ? (FD = JD.reason, sD = [wk(`Uncaught (in promise) ${FD.name}: ${FD.message}`, kD.stringifyOptions)]) : (FD = new Error, sD = [wk("Uncaught (in promise)", kD.stringifyOptions), wk(JD.reason, kD.stringifyOptions)]), DD({
              level: "error",
              trace: Pk.parse(FD).map((DD => DD.toString())),
              payload: sD
            })
          };
          JD.addEventListener("unhandledrejection", sD), pD.push((() => {
            JD.removeEventListener("unhandledrejection", sD)
          }))
        }
        for (const jD of kD.level) pD.push(zD(UD, jD));
        return () => {
          uD = !1, pD.forEach((DD => DD()))
        };

        function zD(JD, FD) {
          return JD[FD] ? function(sD, UD) {
            try {
              if (!(UD in sD)) return () => {};
              const pD = sD[UD],
                zD = {
                  next: pD
                },
                jD = (sD => function() {
                  for (var UD = arguments.length, pD = new Array(UD), zD = 0; zD < UD; zD++) pD[zD] = arguments[zD];
                  if (sD.apply(JD, pD), uD && !("assert" === FD && pD[0] || dD)) {
                    dD = !0;
                    try {
                      const JD = Pk.parse(new Error).map((DD => DD.toString())).splice(1),
                        sD = ("assert" === FD ? pD.slice(1) : pD).map((DD => wk(DD, kD.stringifyOptions)));
                      xD++, kD.lengthThreshold > xD ? DD({
                        level: FD,
                        trace: JD,
                        payload: sD
                      }) : xD === kD.lengthThreshold && DD({
                        level: "warn",
                        trace: [],
                        payload: [wk("The number of log records reached the threshold.")]
                      })
                    } catch (DD) {
                      sD.apply(JD, ["rrweb logger error:", DD, ...pD])
                    } finally {
                      dD = !1
                    }
                  }
                })((function() {
                  for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
                  return zD.next.apply(this, JD)
                }));
              return "function" == typeof jD && (jD.prototype = jD.prototype || {}, Object.defineProperties(jD, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: pD
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: zD
                }
              })), sD[UD] = jD, () => {
                if (sD[UD] === jD) return void(sD[UD] = zD.next);
                const DD = DD => {
                  var JD;
                  return "function" == typeof DD ? null !== (JD = DD.__rrweb_layer__) && void 0 !== JD ? JD : DD.__posthog_layer__ : void 0
                };
                let JD = sD[UD],
                  FD = DD(JD);
                for (; FD;) {
                  if (FD.next === jD) return void(FD.next = zD.next);
                  JD = FD.next, FD = DD(JD)
                }
              }
            } catch (DD) {
              return () => {}
            }
          }(JD, FD) : () => {}
        }
      }
      const Ds = "u" > typeof window ? window : void 0,
        Fs = "u" > typeof globalThis ? globalThis : Ds,
        ks = null == Fs ? void 0 : Fs.document,
        ss = null == Fs ? void 0 : Fs.location;
      null != Fs && Fs.XMLHttpRequest && new Fs.XMLHttpRequest;
      const Us = "undefined" != typeof globalThis ? globalThis : Ds;
      Us && "undefined" == typeof self && (Us.self = Us), Us && "undefined" == typeof File && (Us.File = function() {});
      const xs = null != Ds ? Ds : {},
        ds = Object.prototype,
        us = ds.hasOwnProperty,
        ps = ds.toString,
        zs = Array.isArray || function(DD) {
          return "[object Array]" === ps.call(DD)
        },
        ts = DD => "function" == typeof DD,
        es = DD => DD === Object(DD) && !zs(DD),
        ys = DD => void 0 === DD,
        hs = DD => "[object String]" == ps.call(DD),
        rs = DD => null === DD,
        Gs = DD => ys(DD) || rs(DD),
        Bs = DD => "[object Number]" == ps.call(DD) && DD == DD,
        Ls = DD => "[object Boolean]" === ps.call(DD),
        Ss = DD => DD instanceof FormData;

      function fs(DD, JD, FD, kD, sD) {
        return JD > FD && (kD.warn("min cannot be greater than max."), JD = FD), Bs(DD) ? DD > FD ? (kD.warn(" cannot be  greater than max: " + FD + ". Using max value instead."), FD) : JD > DD ? (kD.warn(" cannot be less than min: " + JD + ". Using min value instead."), JD) : DD : (kD.warn(" must be a number. using max or fallback. max: " + FD + ", fallback: " + sD), fs(null != sD ? sD : FD, JD, FD, kD))
      }
      var ns = class {
        constructor(DD) {
          this.C = {}, this.I = DD.I, this.R = fs(DD.bucketSize, 0, 100, DD.A), this.$ = fs(DD.refillRate, 0, this.R, DD.A), this.O = fs(DD.refillInterval, 0, 864e5, DD.A)
        }
        F(DD, JD) {
          const FD = Math.floor((JD - DD.lastAccess) / this.O);
          FD > 0 && (DD.tokens = Math.min(DD.tokens + FD * this.$, this.R), DD.lastAccess = DD.lastAccess + FD * this.O)
        }
        consumeRateLimit(DD) {
          var JD;
          const FD = Date.now(),
            kD = String(DD);
          let sD = this.C[kD];
          return sD ? this.F(sD, FD) : (sD = {
            tokens: this.R,
            lastAccess: FD
          }, this.C[kD] = sD), 0 === sD.tokens || (sD.tokens--, 0 === sD.tokens && (null === (JD = this.I) || void 0 === JD || JD.call(this, DD)), 0 === sD.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function qs(DD) {
        return DD ? DD.split("#")[0] : DD
      }
      const Is = "NativeGzipValidationError";
      let cs;
      const Cs = DD => {
          throw function(DD, JD) {
            const FD = new Error(JD);
            try {
              Object.defineProperty(FD, "name", {
                value: DD,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (DD) {}
            return FD
          }(Is, `Native gzip produced invalid output: ${DD}`)
        },
        Zs = (Vs = UD((function*(DD, JD) {
          18 > DD.size && Cs("too-short");
          const FD = new Uint8Array(yield DD.slice(0, 10).arrayBuffer());
          var kD;
          (2 > (kD = FD).length || 31 !== kD[0] || 139 !== kD[1] || 8 !== FD[2]) && Cs("invalid-header");
          const sD = new DataView(yield DD.slice(DD.size - 8).arrayBuffer());
          sD.getUint32(0, !0) !== (DD => {
            const JD = (() => {
              if (cs) return cs;
              cs = [];
              for (let DD = 0; 256 > DD; DD++) {
                let JD = DD;
                for (let DD = 0; 8 > DD; DD++) JD = 1 & JD ? 3988292384 ^ JD >>> 1 : JD >>> 1;
                cs[DD] = JD >>> 0
              }
              return cs
            })();
            let FD = 4294967295;
            for (let kD = 0; DD.length > kD; kD++) FD = JD[255 & (FD ^ DD[kD])] ^ FD >>> 8;
            return (4294967295 ^ FD) >>> 0
          })(JD) && Cs("invalid-crc");
          const UD = JD.length >>> 0;
          sD.getUint32(4, !0) !== UD && Cs("invalid-size")
        })), function(DD, JD) {
          return Vs.apply(this, arguments)
        });
      var Vs;

      function bs() {
        return bs = UD((function*(DD) {
          let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            FD = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const JD = (new TextEncoder).encode(DD),
              FD = new globalThis.CompressionStream("gzip"),
              sD = FD.writable.getWriter(),
              xD = sD.write(JD).then((() => sD.close())).catch((kD = UD((function*(DD) {
                try {
                  yield sD.abort(DD)
                } catch (DD) {}
                throw DD
              })), function(DD) {
                return kD.apply(this, arguments)
              })),
              dD = new Response(FD.readable).blob(),
              [uD] = yield Promise.all([dD, xD]);
            return yield Zs(uD, JD), uD
          } catch (DD) {
            if (null == FD ? void 0 : FD.rethrow) throw DD;
            return JD && console.error("Failed to gzip compress data", DD), null
          }
          var kD
        })), bs.apply(this, arguments)
      }
      const Ts = "0.9.4",
        is = {
          DEBUG: !1,
          LIB_VERSION: Ts,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Ts
        },
        ms = function(DD) {
          let {
            debugEnabled: JD
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const FD = {
            N(FD) {
              let kD;
              try {
                kD = typeof window > "u" ? void 0 : window
              } catch (DD) {
                return
              }
              for (var sD = arguments.length, UD = new Array(sD > 1 ? sD - 1 : 0), xD = 1; xD < sD; xD++) UD[xD - 1] = arguments[xD];
              kD && (is.DEBUG || kD.POSTHOG_DEBUG || JD) && !ys(kD.console) && kD.console && ("__rrweb_original__" in kD.console[FD] ? kD.console[FD].__rrweb_original__ : kD.console[FD])(DD, ...UD)
            },
            debug() {
              for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
              FD.N("debug", ...JD)
            },
            info() {
              for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
              FD.N("log", ...JD)
            },
            warn() {
              for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
              FD.N("warn", ...JD)
            },
            error() {
              for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
              FD.N("error", ...JD)
            },
            critical() {
              for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
              console.error(DD, ...FD)
            },
            uninitializedWarning(DD) {
              FD.error(`You must initialize PostHog before calling ${DD}`)
            },
            createLogger: (JD, FD) => ms(`${DD} ${JD}`, FD)
          };
          return FD
        },
        Ks = ms("[PostHog.js]"),
        Es = Ks.createLogger;

      function Ys(DD, JD) {
        if (!Gs(DD))
          if (zs(DD)) DD.forEach(JD);
          else if (Ss(DD)) DD.forEach(((DD, FD) => JD(DD, FD)));
        else
          for (const FD in DD) us.call(DD, FD) && JD(DD[FD], FD)
      }

      function Ms(DD, JD, FD, kD) {
        const {
          capture: sD = !1,
          passive: UD = !0
        } = null != kD ? kD : {};
        null == DD || DD.addEventListener(JD, FD, {
          capture: sD,
          passive: UD
        })
      }
      const Ns = ["localhost", "127.0.0.1"],
        as = DD => {
          const JD = null == ks ? void 0 : ks.createElement("a");
          return ys(JD) ? null : (JD.href = DD, JD)
        },
        Rs = () => {},
        Hs = DD => {
          var JD;
          if (ts(DD)) return null !== (JD = DD.__posthog_layer__) && void 0 !== JD ? JD : DD.__rrweb_layer__
        };

      function os(DD, JD, FD) {
        try {
          if (!(JD in DD)) return Rs;
          const kD = {
              next: DD[JD]
            },
            sD = FD((function() {
              for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
              return kD.next.apply(this, JD)
            }));
          return ts(sD) && (sD.prototype = sD.prototype || {}, Object.defineProperties(sD, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: kD
            }
          })), DD[JD] = sD, () => {
            if (DD[JD] === sD) return void(DD[JD] = kD.next);
            let FD = DD[JD],
              UD = Hs(FD);
            for (; UD;) {
              if (UD.next === sD) return void(UD.next = kD.next);
              FD = UD.next, UD = Hs(FD)
            }
          }
        } catch (DD) {
          return Rs
        }
      }

      function gs(DD, JD) {
        var FD;
        const kD = function(DD) {
            try {
              return "string" == typeof DD ? new URL(DD).hostname : "url" in DD ? new URL(DD.url).hostname : DD.hostname
            } catch (DD) {
              return null
            }
          }(DD),
          sD = {
            hostname: kD,
            isHostDenied: !1
          };
        if (!(null === (FD = JD.payloadHostDenyList) || void 0 === FD ? void 0 : FD.length) || !(null == kD ? void 0 : kD.trim().length)) return sD;
        for (const UD of JD.payloadHostDenyList)
          if (kD.endsWith(UD)) return {
            hostname: kD,
            isHostDenied: !0
          };
        return sD
      }

      function vs(DD) {
        var JD;
        const FD = null == Ds || null === (JD = Ds.location) || void 0 === JD ? void 0 : JD.href;
        return ys(FD) ? void 0 : function(DD, JD) {
          var FD;
          const kD = null == DD || null === (FD = DD.config) || void 0 === FD ? void 0 : FD.get_current_url;
          if (!ts(kD)) return JD;
          try {
            const DD = kD(JD);
            return hs(DD) && DD ? DD : JD
          } catch (DD) {
            return Ks.error("Error in get_current_url, falling back to window.location.href", DD), JD
          }
        }(DD, FD)
      }
      const Ps = "$stored_person_properties",
        ls = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Os = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Qs = [16, 15, 14, 13],
        Xs = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        ws = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Ws = /[0-9A-Za-z_]/;

      function As(DD) {
        let JD = 0,
          FD = !1;
        for (let kD = DD.length - 1; kD >= 0; kD--) {
          let sD = DD.charCodeAt(kD) - 48;
          FD && (sD *= 2, sD > 9 && (sD -= 9)), JD += sD, FD = !FD
        }
        return JD % 10 == 0
      }
      const DU = 1e6;

      function JU(DD) {
        var JD;
        return Math.min(DU, null !== (JD = DD.payloadSizeLimitBytes) && void 0 !== JD ? JD : DU)
      }
      const FU = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: DD => DD,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: DU,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        kU = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        sU = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        UU = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        xU = DD => {
          Gs(DD) || Ys(Object.keys(DD), (JD => {
            (DD => {
              const JD = DD.toLowerCase();
              return kU.includes(JD) || UU.some((DD => JD.includes(DD)))
            })(JD) && (DD[JD] = "redacted")
          }))
        },
        dU = ["/s/", "/e/", "/i/"];

      function uU(DD, JD, FD, kD) {
        if (Gs(DD)) return DD;
        let sD = (null == JD ? void 0 : JD["content-length"]) || function(DD) {
          return new Blob([DD]).size
        }(DD);
        return hs(sD) && (sD = parseInt(sD)), sD > FD ? `[SessionRecording] ${kD} body too large to record (${sD} bytes)` : DD
      }

      function pU(DD, JD) {
        if (Gs(DD)) return DD;
        let FD = DD;
        return function(DD) {
          let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Gs(DD)) return !1;
          if (hs(DD)) {
            if (DD = DD.trim(), JD ? ls.test((DD || "").replace(/[- ]/g, "")) : function(DD) {
                let JD;
                for (Os.lastIndex = 0; JD = Os.exec(DD);) {
                  const DD = JD[2];
                  if (!DD) continue;
                  const FD = DD.replace(/[- ]/g, "");
                  for (let JD = 0; FD.length > JD; JD++)
                    for (const DD of Qs) {
                      const kD = JD + DD;
                      if (FD.length >= kD) {
                        const DD = FD.slice(JD, kD);
                        if (ls.test(DD) && As(DD)) return !0
                      }
                    }
                }
                return !1
              }(DD)) return !1;
            if (JD ? Xs.test(DD) : function(DD) {
                let JD;
                for (ws.lastIndex = 0; JD = ws.exec(DD);) {
                  const DD = JD[1],
                    FD = JD[3];
                  if (!(DD && FD && Ws.test(DD) && Ws.test(FD))) return !0
                }
                return !1
              }(DD)) return !1
          }
          return !0
        }(FD, !1) || (FD = "[SessionRecording] " + JD + " body redacted"), Ys(sU, (DD => {
          (null == FD ? void 0 : FD.length) && -1 !== (null == FD ? void 0 : FD.indexOf(DD)) && (FD = "[SessionRecording] " + JD + " body redacted as might contain: " + DD)
        })), FD
      }
      const zU = new WeakSet,
        jU = Es("[Recorder]"),
        tU = DD => "navigation" === DD.entryType,
        eU = DD => "resource" === DD.entryType,
        yU = () => {};

      function hU(DD, JD) {
        var FD;
        return tU(JD) && "complete" === (null === (FD = DD.document) || void 0 === FD ? void 0 : FD.readyState) && JD.loadEventEnd > 0
      }

      function rU(DD, JD) {
        return JD.recordInitialRequests ? DD.performance.getEntries().filter((FD => hU(DD, FD) || eU(FD) && JD.initiatorTypes.includes(FD.initiatorType))) : JD.performanceEntryTypeToObserve.includes("navigation") ? function(DD) {
          var JD;
          return "complete" !== (null === (JD = DD.document) || void 0 === JD ? void 0 : JD.readyState) ? [] : DD.performance.getEntriesByType("navigation").filter((JD => hU(DD, JD)))
        }(DD) : []
      }

      function GU(DD, JD) {
        return !!JD && (Ls(JD) || JD[DD])
      }

      function BU(DD) {
        if ("undefined" == typeof Request) return !1;
        if (DD instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(DD)
        } catch (DD) {
          return !1
        }
      }
      const LU = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function SU(DD) {
        let {
          type: JD,
          recordBody: FD,
          headers: kD,
          url: sD
        } = DD;

        function UD(DD) {
          const JD = Object.keys(kD).find((DD => "content-type" === DD.toLowerCase())),
            FD = JD && kD[JD];
          return DD.some((DD => null == FD ? void 0 : FD.toLowerCase().includes(DD)))
        }
        if (!FD) return !1;
        if (function DD(JD) {
            try {
              return "string" == typeof JD ? JD.startsWith("blob:") : JD instanceof URL ? "blob:" === JD.protocol : !!BU(JD) && DD(JD.url)
            } catch (DD) {
              return !1
            }
          }(sD)) return !1;
        if (UD(LU)) return !1;
        if (Ls(FD)) return !0;
        if (zs(FD)) return UD(FD);
        const xD = FD[JD];
        return Ls(xD) ? xD : UD(xD)
      }

      function fU(DD, JD, FD, kD, sD) {
        return nU.apply(this, arguments)
      }

      function nU() {
        return nU = UD((function*(DD, JD, FD, kD, sD) {
          let UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (UD > 10) return jU.warn("Failed to get performance entry for request", {
            url: FD,
            initiatorType: JD
          }), null;
          const xD = function(DD, JD) {
            for (let FD = DD.length - 1; FD >= 0; FD -= 1)
              if (JD(DD[FD])) return DD[FD]
          }(DD.performance.getEntriesByName(FD), (DD => eU(DD) && DD.initiatorType === JD && (ys(kD) || DD.startTime >= kD) && (ys(sD) || sD >= DD.startTime)));
          return xD || (yield new Promise((DD => setTimeout(DD, 50 * UD))), fU(DD, JD, FD, kD, sD, UD + 1))
        })), nU.apply(this, arguments)
      }

      function qU(DD) {
        let {
          body: JD,
          options: FD,
          url: kD
        } = DD;
        if (Gs(JD)) return null;
        const {
          hostname: sD,
          isHostDenied: UD
        } = gs(kD, FD);
        if (UD) return sD + " is in deny list";
        if (hs(JD)) return JD;
        if ((DD => "u" > typeof Document && DD instanceof Document)(JD)) return JD.textContent;
        if (Ss(JD)) return function(DD) {
          let JD, FD, kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sD = [];
          return Ys(DD, (function(DD, kD) {
            ys(DD) || ys(kD) || "undefined" === kD || (JD = encodeURIComponent((DD => DD instanceof File)(DD) ? DD.name : DD.toString()), FD = encodeURIComponent(kD), sD[sD.length] = FD + "=" + JD)
          })), sD.join(kD)
        }(JD);
        if (es(JD)) try {
          return JSON.stringify(JD)
        } catch (JD) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(JD)
      }

      function IU(DD, JD) {
        let {
          entry: FD,
          method: sD,
          status: UD,
          networkRequest: xD,
          isInitial: dD,
          start: uD,
          end: pD,
          url: zD,
          initiatorType: jD
        } = JD;
        uD = FD ? FD.startTime : uD, pD = FD ? FD.responseEnd : pD;
        const tD = Math.floor(Date.now() - DD.performance.now()),
          eD = Math.floor(tD + (uD || 0)),
          yD = [kD(kD({}, FD ? JSON.parse(JSON.stringify(FD.toJSON())) : {
            name: zD
          }), {}, {
            startTime: ys(uD) ? void 0 : Math.round(uD),
            endTime: ys(pD) ? void 0 : Math.round(pD),
            timeOrigin: tD,
            timestamp: eD,
            method: sD,
            initiatorType: jD || (FD ? FD.initiatorType : void 0),
            status: UD,
            requestHeaders: xD.requestHeaders,
            requestBody: xD.requestBody,
            responseHeaders: xD.responseHeaders,
            responseBody: xD.responseBody,
            isInitial: dD
          })];
        if ((DD => !rs(DD) && ("navigation" === DD.entryType || "resource" === DD.entryType))(FD))
          for (const kD of FD.serverTiming || []) yD.push({
            timeOrigin: tD,
            timestamp: eD,
            startTime: Math.round(FD.startTime),
            name: kD.name,
            duration: kD.duration,
            entryType: "serverTiming"
          });
        return yD
      }
      const cU = ["video/", "audio/"];

      function CU(DD) {
        return es(DD) && ts(DD.getReader) && ts(DD.tee)
      }
      const ZU = "[SessionReplay] Timeout while trying to read body",
        VU = "[SessionReplay] Failed to read body";

      function bU(DD) {
        return `${VU}: ${DD}`
      }

      function TU(DD) {
        return `[SessionReplay] Body too large to record (> ${DD} bytes)`
      }

      function iU(DD, JD) {
        if (!JD.streamNetworkBody) return function(DD) {
          return new Promise((JD => {
            const FD = setTimeout((() => JD(ZU)), 500);
            try {
              DD.clone().text().then((DD => JD(DD)), (DD => JD(bU(DD)))).finally((() => clearTimeout(FD)))
            } catch (DD) {
              clearTimeout(FD), JD(VU)
            }
          }))
        }(DD);
        const FD = JU(JD);
        return function(DD, JD) {
          try {
            var FD, kD;
            const sD = null === (FD = DD.headers) || void 0 === FD || null === (kD = FD.get) || void 0 === kD ? void 0 : kD.call(FD, "content-length");
            if (!sD) return !1;
            const UD = parseInt(sD, 10);
            return Number.isFinite(UD) && UD > JD
          } catch (DD) {
            return !1
          }
        }(DD, FD) ? Promise.resolve(TU(FD)) : function(DD, JD) {
          return new Promise((FD => {
            let kD, sD = !1;

            function UD() {
              try {
                null == kD || kD.cancel().catch((() => {}))
              } catch (DD) {}
            }

            function xD(DD) {
              sD || (sD = !0, clearTimeout(dD), UD(), FD(DD))
            }
            const dD = setTimeout((() => xD(ZU)), 500);
            let uD;
            try {
              uD = DD.clone()
            } catch (DD) {
              return void xD(VU)
            }
            const pD = uD.body;
            if (!CU(pD) || "undefined" == typeof TextDecoder) {
              try {
                uD.text().then((DD => xD(DD)), (DD => xD(bU(DD))))
              } catch (DD) {
                xD(VU)
              }
              return
            }
            try {
              kD = pD.getReader()
            } catch (DD) {
              return void xD(VU)
            }
            const zD = [];
            let jD = 0;
            ! function DD() {
              kD.read().then((FD => {
                let {
                  done: kD,
                  value: dD
                } = FD;
                if (sD) UD();
                else if (kD) xD((new TextDecoder).decode(function(DD, JD) {
                  const FD = new Uint8Array(JD);
                  let kD = 0;
                  for (const sD of DD) FD.set(sD, kD), kD += sD.byteLength;
                  return FD
                }(zD, jD)));
                else {
                  if (dD) {
                    if (jD + dD.byteLength > JD) return void xD(TU(JD));
                    jD += dD.byteLength, zD.push(dD)
                  }
                  DD()
                }
              }), (DD => xD(bU(DD))))
            }()
          }))
        }(DD, FD)
      }

      function mU(DD) {
        return KU.apply(this, arguments)
      }

      function KU() {
        return (KU = UD((function*(DD) {
          let {
            r: JD,
            options: FD,
            url: kD
          } = DD;
          const {
            hostname: sD,
            isHostDenied: UD
          } = gs(kD, FD);
          return UD ? Promise.resolve(sD + " is in deny list") : iU(JD, FD)
        }))).apply(this, arguments)
      }

      function EU(DD) {
        return YU.apply(this, arguments)
      }

      function YU() {
        return (YU = UD((function*(DD) {
          let {
            r: JD,
            options: FD,
            url: kD
          } = DD;
          const sD = function(DD) {
            let {
              r: JD,
              options: FD,
              url: kD
            } = DD;
            var sD;
            if ("chunked" === JD.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const UD = null === (sD = JD.headers.get("Content-Type")) || void 0 === sD ? void 0 : sD.toLowerCase(),
              xD = cU.some((DD => null == UD ? void 0 : UD.startsWith(DD)));
            if (UD && xD) return `Content-Type ${UD} is not supported`;
            const {
              hostname: dD,
              isHostDenied: uD
            } = gs(kD, FD);
            return uD ? dD + " is in deny list" : null
          }({
            r: JD,
            options: FD,
            url: kD
          });
          return rs(sD) ? iU(JD, FD) : Promise.resolve(sD)
        }))).apply(this, arguments)
      }
      let MU = null;

      function NU(DD, JD, FD) {
        if (!("performance" in JD)) return () => {};
        if (MU) return jU.warn("Network observer already initialised, doing nothing"), () => {};
        const sD = FD ? Object.assign({}, FU, FD) : FU;
        let xD = !0,
          dD = !1;
        const uD = JD => {
            if (!xD) return;
            const FD = [];
            let UD = !1;
            JD.requests.forEach((DD => {
              const JD = "serverTiming" === DD.entryType;
              if (JD && UD) return;
              let kD;
              try {
                kD = sD.maskRequestFn(DD)
              } catch (DD) {
                return dD || (dD = !0, jU.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(JD || (UD = !0))
              }
              JD || (UD = !kD || (DD => !!DD && zU.has(DD))(kD)), kD && FD.push(kD)
            })), FD.length > 0 && DD(kD(kD({}, JD), {}, {
              requests: FD
            }))
          },
          pD = function(DD, JD, FD) {
            try {
              DD({
                requests: rU(JD, FD).flatMap((DD => IU(JD, {
                  entry: DD,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (DD) {
              jU.error("Failed to capture initial performance entries for network capture", DD)
            }
            const kD = JD.PerformanceObserver,
              sD = null == kD ? void 0 : kD.supportedEntryTypes;
            if (!kD || !zs(sD)) return;
            const UD = sD.filter((DD => FD.performanceEntryTypeToObserve.includes(DD)));
            if (!UD.length) return;
            const xD = new kD((kD => {
              DD({
                requests: kD.getEntries().filter((DD => tU(DD) || eU(DD) && FD.initiatorTypes.includes(DD.initiatorType) && (DD => !FD.recordBody && !FD.recordHeaders || "xmlhttprequest" !== DD.initiatorType && "fetch" !== DD.initiatorType)(DD))).flatMap((DD => IU(JD, {
                  entry: DD,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return xD.observe({
              entryTypes: UD
            }), () => {
              xD.disconnect()
            }
          }(uD, JD, sD),
          zD = sD.recordHeaders || sD.recordBody;
        if (!pD && !zD) return xD = !1, yU;
        let jD = () => {},
          tD = () => {};
        return zD && (jD = function(DD, JD, FD) {
          if (!FD.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const kD = GU("request", FD.recordHeaders),
            sD = GU("response", FD.recordHeaders),
            UD = os(JD.XMLHttpRequest.prototype, "open", (UD => function(xD, dD) {
              let uD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                pD = arguments.length > 3 ? arguments[3] : void 0,
                zD = arguments.length > 4 ? arguments[4] : void 0;
              const jD = this;
              try {
                const UD = new Request(dD),
                  uD = {};
                let pD, zD;
                const tD = {},
                  eD = jD.setRequestHeader.bind(jD);
                jD.setRequestHeader = (DD, JD) => (tD[DD] = JD, eD(DD, JD)), kD && (uD.requestHeaders = tD);
                const yD = jD.send.bind(jD);
                jD.send = DD => (SU({
                  type: "request",
                  headers: tD,
                  url: dD,
                  recordBody: FD.recordBody
                }) && (uD.requestBody = qU({
                  body: DD,
                  options: FD,
                  url: dD
                })), pD = JD.performance.now(), yD(DD));
                const hD = () => {
                    jD.removeEventListener("readystatechange", rD), jD.removeEventListener("error", hD), jD.removeEventListener("abort", hD), jD.removeEventListener("timeout", hD)
                  },
                  rD = () => {
                    if (jD.readyState !== jD.DONE) return;
                    hD(), zD = JD.performance.now();
                    const kD = {};
                    jD.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((DD => {
                      const JD = DD.split(": "),
                        FD = JD.shift(),
                        sD = JD.join(": ");
                      FD && (kD[FD] = sD)
                    })), sD && (uD.responseHeaders = kD), SU({
                      type: "response",
                      headers: kD,
                      url: dD,
                      recordBody: FD.recordBody
                    }) && (uD.responseBody = qU({
                      body: jD.response,
                      options: FD,
                      url: dD
                    })), fU(JD, "xmlhttprequest", UD.url, pD, zD).then((FD => {
                      DD({
                        requests: IU(JD, {
                          entry: FD,
                          method: xD,
                          status: null == jD ? void 0 : jD.status,
                          networkRequest: uD,
                          start: pD,
                          end: zD,
                          url: dD.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                jD.addEventListener("readystatechange", rD), jD.addEventListener("error", hD), jD.addEventListener("abort", hD), jD.addEventListener("timeout", hD)
              } catch (DD) {
                jU.error("Failed to instrument XHR for network capture", DD)
              }
              UD.call(jD, xD, dD.toString(), uD, pD, zD)
            }));
          return () => {
            UD()
          }
        }(uD, JD, sD), tD = !0 === sD.captureFetchSynchronously ? function(DD, JD, FD) {
          if (!FD.initiatorTypes.includes("fetch")) return () => {};
          const kD = GU("request", FD.recordHeaders),
            sD = GU("response", FD.recordHeaders),
            xD = os(JD, "fetch", (xD => function(dD, uD) {
              let pD;
              try {
                pD = new Request(dD, uD)
              } catch (DD) {
                jU.error("Failed to instrument fetch for network capture", DD);
                try {
                  return Promise.resolve(xD(dD, uD))
                } catch (DD) {
                  return new Promise(((FD, kD) => kD(DD)))
                }
              }
              const zD = {};
              let jD, tD;
              const eD = UD((function*() {
                  try {
                    const DD = {};
                    pD.headers.forEach(((JD, FD) => {
                      DD[FD] = JD
                    })), kD && (zD.requestHeaders = DD), !CU(null == uD ? void 0 : uD.body) && SU({
                      type: "request",
                      headers: DD,
                      url: dD,
                      recordBody: FD.recordBody
                    }) && (zD.requestBody = yield mU({
                      r: pD,
                      options: FD,
                      url: dD
                    }))
                  } catch (DD) {
                    jU.error("Failed to record fetch request for network capture", DD)
                  }
                }))(),
                yD = (hD = UD((function*(DD) {
                  try {
                    const JD = {};
                    DD.headers.forEach(((DD, FD) => {
                      JD[FD] = DD
                    })), sD && (zD.responseHeaders = JD), SU({
                      type: "response",
                      headers: JD,
                      url: dD,
                      recordBody: FD.recordBody
                    }) && (zD.responseBody = yield EU({
                      r: DD,
                      options: FD,
                      url: dD
                    }))
                  } catch (DD) {
                    jU.error("Failed to record fetch response for network capture", DD)
                  }
                })), function(DD) {
                  return hD.apply(this, arguments)
                });
              var hD;
              try {
                jD = JD.performance.now()
              } catch (DD) {}
              let rD;
              try {
                rD = BU(dD) ? xD(pD) : xD(dD, uD)
              } catch (DD) {
                rD = new Promise(((FD, kD) => kD(DD)))
              }
              const GD = Promise.resolve(rD).then((DD => {
                try {
                  tD = JD.performance.now()
                } catch (DD) {}
                return {
                  status: "fulfilled",
                  response: DD
                }
              }), (DD => ({
                status: "rejected",
                error: DD
              })));
              return UD((function*() {
                let FD;
                try {
                  yield eD;
                  const DD = yield GD;
                  if ("rejected" === DD.status) throw DD.error;
                  return FD = DD.response, yield yD(FD), FD
                } finally {
                  (kD = FD, fU(JD, "fetch", pD.url, jD, tD).then((FD => {
                    DD({
                      requests: IU(JD, {
                        entry: FD,
                        method: pD.method,
                        status: null == kD ? void 0 : kD.status,
                        networkRequest: zD,
                        start: jD,
                        end: tD,
                        url: pD.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var kD
              }))()
            }));
          return () => {
            xD()
          }
        }(uD, JD, sD) : function(DD, JD, FD) {
          if (!FD.initiatorTypes.includes("fetch")) return () => {};
          const kD = GU("request", FD.recordHeaders),
            sD = GU("response", FD.recordHeaders),
            xD = os(JD, "fetch", (xD => function() {
              var dD = UD((function*(UD, dD) {
                let uD, pD;
                try {
                  uD = new Request(UD, dD)
                } catch (DD) {
                  return jU.error("Failed to instrument fetch for network capture", DD), xD(UD, dD)
                }
                const zD = {};
                let jD, tD;
                try {
                  try {
                    const DD = {};
                    uD.headers.forEach(((JD, FD) => {
                      DD[FD] = JD
                    })), kD && (zD.requestHeaders = DD), !CU(null == dD ? void 0 : dD.body) && SU({
                      type: "request",
                      headers: DD,
                      url: UD,
                      recordBody: FD.recordBody
                    }) && (zD.requestBody = yield mU({
                      r: uD,
                      options: FD,
                      url: UD
                    }))
                  } catch (DD) {
                    jU.error("Failed to record fetch request for network capture", DD)
                  }
                  jD = JD.performance.now(), pD = BU(UD) ? yield xD(uD): yield xD(UD, dD), tD = JD.performance.now();
                  try {
                    const DD = {};
                    pD.headers.forEach(((JD, FD) => {
                      DD[FD] = JD
                    })), sD && (zD.responseHeaders = DD), SU({
                      type: "response",
                      headers: DD,
                      url: UD,
                      recordBody: FD.recordBody
                    }) && (zD.responseBody = yield EU({
                      r: pD,
                      options: FD,
                      url: UD
                    }))
                  } catch (DD) {
                    jU.error("Failed to record fetch response for network capture", DD)
                  }
                  return pD
                } finally {
                  fU(JD, "fetch", uD.url, jD, tD).then((FD => {
                    DD({
                      requests: IU(JD, {
                        entry: FD,
                        method: uD.method,
                        status: null == pD ? void 0 : pD.status,
                        networkRequest: zD,
                        start: jD,
                        end: tD,
                        url: uD.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(DD, JD) {
                return dD.apply(this, arguments)
              }
            }()));
          return () => {
            xD()
          }
        }(uD, JD, sD)), MU = () => {
          xD = !1, null == pD || pD(), jD(), tD(), MU = null
        }, MU
      }
      const aU = "$replay_override_sampling",
        RU = "$replay_override_linked_flag",
        HU = "$replay_override_url_trigger",
        oU = "$replay_override_event_trigger",
        gU = "$session_is_sampled",
        vU = "$session_recording_url_trigger_activated_session",
        PU = "$session_recording_event_trigger_activated_session",
        lU = "$posthog_sr_group_event_trigger_",
        OU = "$posthog_sr_group_url_trigger_",
        QU = "$sess_rec_flush_size",
        XU = "$sdk_debug_replay_event_trigger_status",
        wU = "$sdk_debug_replay_linked_flag_trigger_status",
        WU = "$sdk_debug_replay_matched_recording_trigger_groups",
        AU = "$sdk_debug_replay_pending_trigger_conditions",
        Dx = "$sdk_debug_replay_remote_trigger_matching_config",
        Jx = "$sdk_debug_replay_trigger_groups_count",
        Fx = "$sdk_debug_replay_url_trigger_status",
        kx = "$sdk_debug_rrweb_attached",
        sx = "$sdk_debug_rrweb_start_attempted",
        Ux = "$session_recording_start_reason",
        xx = "disabled",
        dx = "sampled",
        ux = "active",
        px = "buffering",
        zx = "paused",
        jx = "rrweb_error",
        tx = "trigger_activated",
        ex = "trigger_pending",
        yx = "trigger_disabled";

      function hx(DD, JD, FD, kD, sD, UD) {
        return 0 === JD ? yx : (null == DD ? void 0 : DD.get_property(FD ? kD + FD : sD)) === UD ? tx : ex
      }

      function rx(DD, JD, FD) {
        return JD.some((JD => {
          var kD;
          return "regex" === JD.matching && (null !== (kD = null == FD ? void 0 : FD.get(JD.url)) && void 0 !== kD ? kD : new RegExp(JD.url)).test(DD)
        }))
      }

      function Gx(DD) {
        return DD.includes("trigger_activated") ? tx : DD.includes("trigger_pending") ? ex : yx
      }

      function Bx(DD) {
        const JD = new Set(DD);
        switch (JD.delete(yx), JD.size) {
          case 0:
            return yx;
          case 1:
            return Array.from(JD)[0];
          default:
            return ex
        }
      }
      var Lx = class {
          constructor(DD) {
            this.q = DD
          }
          triggerStatus(DD) {
            return Gx(this.q.map((JD => JD.triggerStatus(DD))))
          }
          triggerStatusNoSideEffects(DD) {
            return Gx(this.q.map((JD => JD.triggerStatusNoSideEffects(DD))))
          }
          stop() {
            this.q.forEach((DD => DD.stop()))
          }
        },
        Sx = class {
          constructor(DD) {
            this.q = DD
          }
          triggerStatus(DD) {
            return Bx(this.q.map((JD => JD.triggerStatus(DD))))
          }
          triggerStatusNoSideEffects(DD) {
            return Bx(this.q.map((JD => JD.triggerStatusNoSideEffects(DD))))
          }
          stop() {
            this.q.forEach((DD => DD.stop()))
          }
        },
        fx = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return tx
          }
          stop() {}
        };
      const nx = DD => "sessionRecording" in DD;
      var qx = class {
          constructor(DD, JD) {
            this._instance = DD, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = JD
          }
          onConfig(DD) {
            var JD, FD;
            this.j = (nx(DD) ? es(DD.sessionRecording) ? null === (JD = DD.sessionRecording) || void 0 === JD ? void 0 : JD.urlTriggers : [] : null == DD ? void 0 : DD.urlTriggers) || [], this.B = (nx(DD) ? es(DD.sessionRecording) ? null === (FD = DD.sessionRecording) || void 0 === FD ? void 0 : FD.urlBlocklist : [] : null == DD ? void 0 : DD.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const DD of this.j)
              if ("regex" === DD.matching && !this.H.has(DD.url)) try {
                this.H.set(DD.url, new RegExp(DD.url))
              } catch (JD) {
                Ks.error("Invalid URL trigger regex pattern:", DD.url, JD)
              }
            for (const DD of this.B)
              if ("regex" === DD.matching && !this.U.has(DD.url)) try {
                this.U.set(DD.url, new RegExp(DD.url))
              } catch (JD) {
                Ks.error("Invalid URL blocklist regex pattern:", DD.url, JD)
              }
          }
          onRemoteConfig(DD) {
            this.onConfig(DD)
          }
          Z(DD) {
            return hx(this._instance, this.j.length, this.V, OU, vU, DD)
          }
          triggerStatus(DD) {
            const JD = this.triggerStatusNoSideEffects(DD);
            return this._instance.register_for_session({
              [Fx]: JD
            }), JD
          }
          triggerStatusNoSideEffects(DD) {
            return this.Z(DD)
          }
          isCurrentUrlBlocked() {
            const DD = vs(this._instance);
            if (!DD) return !1;
            try {
              return rx(DD, this.B, this.U)
            } catch (DD) {
              return !0
            }
          }
          checkUrlBlocklist(DD, JD) {
            const FD = vs(this._instance);
            if (!FD) return;
            if (FD === this.W) return;
            this.W = FD;
            const kD = this.urlBlocked,
              sD = rx(FD, this.B, this.U);
            kD && sD || (sD && !kD ? DD() : !sD && kD && JD())
          }
          checkUrlTriggerConditions(DD, JD, FD, kD) {
            const sD = vs(this._instance);
            if (!sD) return;
            if (sD === this.W) return;
            this.W = sD;
            const UD = this.urlBlocked,
              xD = rx(sD, this.B, this.U);
            xD && !UD ? DD() : !xD && UD && JD();
            const dD = this.Z(kD) === tx,
              uD = rx(sD, this.j, this.H);
            !dD && uD && FD("url", sD)
          }
          stop() {
            this.W = ""
          }
        },
        Ix = class {
          constructor(DD) {
            this._instance = DD, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const DD = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [wU]: DD
            }), DD
          }
          triggerStatusNoSideEffects() {
            let DD = ex;
            return Gs(this.linkedFlag) && (DD = yx), this.linkedFlagSeen && (DD = tx), DD
          }
          onConfig(DD, JD) {
            var FD;
            if (this.linkedFlag = (nx(DD) ? es(DD.sessionRecording) ? null === (FD = DD.sessionRecording) || void 0 === FD ? void 0 : FD.linkedFlag : null : null == DD ? void 0 : DD.linkedFlag) || null, !Gs(this.linkedFlag) && !this.linkedFlagSeen) {
              const DD = hs(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                FD = hs(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((kD, sD) => {
                let UD = !1;
                if (es(sD) && DD in sD) {
                  const JD = sD[DD];
                  UD = Ls(JD) ? !0 === JD : FD ? JD === FD : !!JD
                }
                const xD = UD && !this.linkedFlagSeen;
                this.linkedFlagSeen = UD, xD && JD(DD, FD)
              }))
            }
          }
          onRemoteConfig(DD, JD) {
            this.onConfig(DD, JD)
          }
          stop() {
            this.J()
          }
        },
        cx = class {
          constructor(DD, JD) {
            this._instance = DD, this.K = [], this.V = JD
          }
          onConfig(DD) {
            var JD;
            this.K = (nx(DD) ? es(DD.sessionRecording) ? null === (JD = DD.sessionRecording) || void 0 === JD ? void 0 : JD.eventTriggers : [] : null == DD ? void 0 : DD.eventTriggers) || []
          }
          onRemoteConfig(DD) {
            this.onConfig(DD)
          }
          X(DD) {
            return hx(this._instance, this.K.length, this.V, lU, PU, DD)
          }
          triggerStatus(DD) {
            const JD = this.triggerStatusNoSideEffects(DD);
            return this._instance.register_for_session({
              [XU]: JD
            }), JD
          }
          triggerStatusNoSideEffects(DD) {
            return this.X(DD)
          }
          checkEventTriggerConditions(DD, JD, FD) {
            if (0 === this.K.length) return;
            const kD = this.X(FD) === tx,
              sD = this.K.includes(DD);
            !kD && sD && JD("event", DD)
          }
          stop() {}
        },
        Cx = class {
          constructor(DD, JD, FD) {
            if (this._instance = DD, this.group = JD, this.Y = new qx(DD, JD.id), this.tt = new cx(DD, JD.id), this.et = new Ix(DD), JD.conditions.events && JD.conditions.events.length > 0 || JD.conditions.urls && JD.conditions.urls.length > 0 || JD.conditions.flag) {
              const DD = (JD.conditions.events || []).map((DD => DD.name)),
                kD = {
                  urlTriggers: JD.conditions.urls || [],
                  eventTriggers: DD,
                  linkedFlag: JD.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(kD), this.tt.onConfig(kD), this.et.onConfig(kD, FD);
              const sD = [this.tt, this.Y, this.et];
              this.nt = "any" === JD.conditions.matchType ? new Lx(sD) : new Sx(sD)
            } else this.nt = new fx
          }
          triggerStatus(DD) {
            return this.nt.triggerStatus(DD)
          }
          triggerStatusNoSideEffects(DD) {
            return this.nt.triggerStatusNoSideEffects(DD)
          }
          getPendingTriggerConditions(DD) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(DD) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(DD)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(DD)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((DD => {
              let {
                status: JD
              } = DD;
              return JD === ex
            })).map((DD => {
              let {
                label: JD
              } = DD;
              return JD
            }))
          }
          checkEventTriggerConditions(DD, JD, FD) {
            this.tt.checkEventTriggerConditions(DD, JD, FD)
          }
          checkUrlTriggerConditions(DD, JD, FD, kD) {
            this.Y.checkUrlTriggerConditions(DD, JD, FD, kD)
          }
          activateTrigger(DD, JD) {
            var FD;
            const kD = "url" === DD ? OU + this.group.id : lU + this.group.id;
            null === (FD = this._instance.persistence) || void 0 === FD || FD.register({
              [kD]: JD
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Zx(DD) {
        if (DD.rrwebError) return jx;
        if (!DD.receivedFlags) return px;
        if (!DD.isRecordingEnabled) return xx;
        if (DD.urlTriggerMatching.urlBlocked) return zx;
        const JD = !0 === DD.isSampled,
          FD = new Lx([DD.eventTriggerMatching, DD.urlTriggerMatching, DD.linkedFlagMatching]).triggerStatus(DD.sessionId);
        return JD ? dx : "trigger_activated" === FD ? ux : "trigger_pending" === FD ? px : !1 === DD.isSampled ? xx : ux
      }

      function Vx(DD) {
        if (DD.rrwebError) return jx;
        if (!DD.receivedFlags) return px;
        if (!DD.isRecordingEnabled) return xx;
        if (DD.urlTriggerMatching.urlBlocked) return zx;
        const JD = new Sx([DD.eventTriggerMatching, DD.urlTriggerMatching, DD.linkedFlagMatching]).triggerStatus(DD.sessionId),
          FD = JD !== yx,
          kD = Ls(DD.isSampled);
        return FD && "trigger_pending" === JD ? px : FD && "trigger_disabled" === JD || kD && !DD.isSampled ? xx : !0 === DD.isSampled ? dx : ux
      }

      function bx() {
        const DD = [];
        return function(JD, FD) {
          if (es(FD) || zs(FD)) {
            for (; DD.length > 0 && DD[DD.length - 1] !== this;) DD.pop();
            return DD.includes(FD) ? "[Circular]" : (DD.push(FD), FD)
          }
          return FD
        }
      }

      function Tx(DD) {
        try {
          const JD = JSON.stringify(DD, bx());
          return JD ? new Blob([JD]).size : 0
        } catch (DD) {
          return -1
        }
      }

      function ix(DD) {
        if (rs(DD)) return 4;
        if (ys(DD)) return 0;
        switch (typeof DD) {
          case "string":
            return DD.length + 2;
          case "number":
            return String(DD).length;
          case "boolean":
            return DD ? 4 : 5;
          case "object": {
            if (zs(DD)) {
              let JD = 2;
              for (let FD = 0; DD.length > FD; FD++) {
                FD > 0 && (JD += 1);
                const kD = DD[FD];
                JD += ys(kD) || rs(kD) ? 4 : ix(kD)
              }
              return JD
            }
            const JD = DD;
            let FD = 2,
              kD = !0;
            for (const DD in JD) {
              if (!{}.hasOwnProperty.call(JD, DD)) continue;
              const sD = JD[DD];
              ys(sD) || (kD || (FD += 1), kD = !1, FD += DD.length + 3 + ix(sD))
            }
            return FD
          }
          default:
            return 0
        }
      }

      function mx(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (DD.size >= JD && DD.data.length > 1) {
          const JD = Math.floor(DD.data.length / 2),
            FD = DD.sizes.slice(0, JD),
            kD = DD.sizes.slice(JD);
          return [mx({
            size: FD.reduce(((DD, JD) => DD + JD), 0),
            data: DD.data.slice(0, JD),
            sizes: FD,
            sessionId: DD.sessionId,
            windowId: DD.windowId
          }), mx({
            size: kD.reduce(((DD, JD) => DD + JD), 0),
            data: DD.data.slice(JD),
            sizes: kD,
            sessionId: DD.sessionId,
            windowId: DD.windowId
          })].flatMap((DD => DD))
        }
        return [DD]
      }
      var Kx = Uint8Array,
        Ex = Uint16Array,
        Yx = Uint32Array,
        Mx = new Kx([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Nx = new Kx([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        ax = new Kx([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Rx = function(DD, JD) {
          for (var FD = new Ex(31), kD = 0; 31 > kD; ++kD) FD[kD] = JD += 1 << DD[kD - 1];
          var sD = new Yx(FD[30]);
          for (kD = 1; 30 > kD; ++kD)
            for (var UD = FD[kD]; FD[kD + 1] > UD; ++UD) sD[UD] = UD - FD[kD] << 5 | kD;
          return [FD, sD]
        },
        Hx = Rx(Mx, 2),
        ox = Hx[1];
      Hx[0][28] = 258, ox[258] = 28;
      for (var gx = Rx(Nx, 0)[1], vx = new Ex(32768), Px = 0; 32768 > Px; ++Px) {
        var lx = (43690 & Px) >>> 1 | (21845 & Px) << 1;
        vx[Px] = ((65280 & (lx = (61680 & (lx = (52428 & lx) >>> 2 | (13107 & lx) << 2)) >>> 4 | (3855 & lx) << 4)) >>> 8 | (255 & lx) << 8) >>> 1
      }
      var Ox = function(DD, JD, FD) {
          for (var kD = DD.length, sD = 0, UD = new Ex(JD); kD > sD; ++sD) ++UD[DD[sD] - 1];
          var xD, dD = new Ex(JD);
          for (sD = 0; JD > sD; ++sD) dD[sD] = dD[sD - 1] + UD[sD - 1] << 1;
          if (FD) {
            xD = new Ex(1 << JD);
            var uD = 15 - JD;
            for (sD = 0; kD > sD; ++sD)
              if (DD[sD])
                for (var pD = sD << 4 | DD[sD], zD = JD - DD[sD], jD = dD[DD[sD] - 1]++ << zD, tD = jD | (1 << zD) - 1; tD >= jD; ++jD) xD[vx[jD] >>> uD] = pD
          } else
            for (xD = new Ex(kD), sD = 0; kD > sD; ++sD) xD[sD] = vx[dD[DD[sD] - 1]++] >>> 15 - DD[sD];
          return xD
        },
        Qx = new Kx(288);
      for (Px = 0; 144 > Px; ++Px) Qx[Px] = 8;
      for (Px = 144; 256 > Px; ++Px) Qx[Px] = 9;
      for (Px = 256; 280 > Px; ++Px) Qx[Px] = 7;
      for (Px = 280; 288 > Px; ++Px) Qx[Px] = 8;
      var Xx = new Kx(32);
      for (Px = 0; 32 > Px; ++Px) Xx[Px] = 5;
      var wx = Ox(Qx, 9, 0),
        Wx = Ox(Xx, 5, 0),
        Ax = function(DD) {
          return (DD / 8 | 0) + (7 & DD && 1)
        },
        Dd = function(DD, JD, FD) {
          (null == JD || 0 > JD) && (JD = 0), (null == FD || FD > DD.length) && (FD = DD.length);
          var kD = new(DD instanceof Ex ? Ex : DD instanceof Yx ? Yx : Kx)(FD - JD);
          return kD.set(DD.subarray(JD, FD)), kD
        },
        Jd = function(DD, JD, FD) {
          var kD = JD / 8 | 0;
          DD[kD] |= FD <<= 7 & JD, DD[kD + 1] |= FD >>> 8
        },
        Fd = function(DD, JD, FD) {
          var kD = JD / 8 | 0;
          DD[kD] |= FD <<= 7 & JD, DD[kD + 1] |= FD >>> 8, DD[kD + 2] |= FD >>> 16
        },
        kd = function(DD, JD) {
          for (var FD = [], kD = 0; DD.length > kD; ++kD) DD[kD] && FD.push({
            s: kD,
            f: DD[kD]
          });
          var sD = FD.length,
            UD = FD.slice();
          if (!sD) return [new Kx(0), 0];
          if (1 == sD) {
            var xD = new Kx(FD[0].s + 1);
            return xD[FD[0].s] = 1, [xD, 1]
          }
          FD.sort((function(DD, JD) {
            return DD.f - JD.f
          })), FD.push({
            s: -1,
            f: 25001
          });
          var dD = FD[0],
            uD = FD[1],
            pD = 0,
            zD = 1,
            jD = 2;
          for (FD[0] = {
              s: -1,
              f: dD.f + uD.f,
              l: dD,
              r: uD
            }; zD != sD - 1;) dD = FD[FD[jD].f > FD[pD].f ? pD++ : jD++], uD = FD[pD != zD && FD[jD].f > FD[pD].f ? pD++ : jD++], FD[zD++] = {
            s: -1,
            f: dD.f + uD.f,
            l: dD,
            r: uD
          };
          var tD = UD[0].s;
          for (kD = 1; sD > kD; ++kD) UD[kD].s > tD && (tD = UD[kD].s);
          var eD = new Ex(tD + 1),
            yD = sd(FD[zD - 1], eD, 0);
          if (yD > JD) {
            kD = 0;
            var hD = 0,
              rD = yD - JD,
              GD = 1 << rD;
            for (UD.sort((function(DD, JD) {
                return eD[JD.s] - eD[DD.s] || DD.f - JD.f
              })); sD > kD; ++kD) {
              var BD = UD[kD].s;
              if (JD >= eD[BD]) break;
              hD += GD - (1 << yD - eD[BD]), eD[BD] = JD
            }
            for (hD >>>= rD; hD > 0;) {
              var LD = UD[kD].s;
              JD > eD[LD] ? hD -= 1 << JD - eD[LD]++ - 1 : ++kD
            }
            for (; kD >= 0 && hD; --kD) {
              var SD = UD[kD].s;
              eD[SD] == JD && (--eD[SD], ++hD)
            }
            yD = JD
          }
          return [new Kx(eD), yD]
        },
        sd = function(DD, JD, FD) {
          return -1 == DD.s ? Math.max(sd(DD.l, JD, FD + 1), sd(DD.r, JD, FD + 1)) : JD[DD.s] = FD
        },
        Ud = function(DD) {
          for (var JD = DD.length; JD && !DD[--JD];);
          for (var FD = new Ex(++JD), kD = 0, sD = DD[0], UD = 1, xD = function(DD) {
              FD[kD++] = DD
            }, dD = 1; JD >= dD; ++dD)
            if (DD[dD] == sD && dD != JD) ++UD;
            else {
              if (!sD && UD > 2) {
                for (; UD > 138; UD -= 138) xD(32754);
                UD > 2 && (xD(UD > 10 ? UD - 11 << 5 | 28690 : UD - 3 << 5 | 12305), UD = 0)
              } else if (UD > 3) {
                for (xD(sD), --UD; UD > 6; UD -= 6) xD(8304);
                UD > 2 && (xD(UD - 3 << 5 | 8208), UD = 0)
              }
              for (; UD--;) xD(sD);
              UD = 1, sD = DD[dD]
            } return [FD.subarray(0, kD), JD]
        },
        xd = function(DD, JD) {
          for (var FD = 0, kD = 0; JD.length > kD; ++kD) FD += DD[kD] * JD[kD];
          return FD
        },
        dd = function(DD, JD, FD) {
          var kD = FD.length,
            sD = Ax(JD + 2);
          DD[sD] = 255 & kD, DD[sD + 1] = kD >>> 8, DD[sD + 2] = 255 ^ DD[sD], DD[sD + 3] = 255 ^ DD[sD + 1];
          for (var UD = 0; kD > UD; ++UD) DD[sD + UD + 4] = FD[UD];
          return 8 * (sD + 4 + kD)
        },
        ud = function(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD) {
          Jd(JD, zD++, FD), ++sD[256];
          for (var jD = kd(sD, 15), tD = jD[0], eD = jD[1], yD = kd(UD, 15), hD = yD[0], rD = yD[1], GD = Ud(tD), BD = GD[0], LD = GD[1], SD = Ud(hD), fD = SD[0], nD = SD[1], qD = new Ex(19), ID = 0; BD.length > ID; ++ID) qD[31 & BD[ID]]++;
          for (ID = 0; fD.length > ID; ++ID) qD[31 & fD[ID]]++;
          for (var cD = kd(qD, 7), CD = cD[0], ZD = cD[1], VD = 19; VD > 4 && !CD[ax[VD - 1]]; --VD);
          var bD, TD, iD, mD, KD = pD + 5 << 3,
            ED = xd(sD, Qx) + xd(UD, Xx) + xD,
            YD = xd(sD, tD) + xd(UD, hD) + xD + 14 + 3 * VD + xd(qD, CD) + (2 * qD[16] + 3 * qD[17] + 7 * qD[18]);
          if (ED >= KD && YD >= KD) return dd(JD, zD, DD.subarray(uD, uD + pD));
          if (Jd(JD, zD, 1 + (ED > YD)), zD += 2, ED > YD) {
            bD = Ox(tD, eD, 0), TD = tD, iD = Ox(hD, rD, 0), mD = hD;
            var MD = Ox(CD, ZD, 0);
            for (Jd(JD, zD, LD - 257), Jd(JD, zD + 5, nD - 1), Jd(JD, zD + 10, VD - 4), zD += 14, ID = 0; VD > ID; ++ID) Jd(JD, zD + 3 * ID, CD[ax[ID]]);
            zD += 3 * VD;
            for (var ND = [BD, fD], aD = 0; 2 > aD; ++aD) {
              var RD = ND[aD];
              for (ID = 0; RD.length > ID; ++ID) Jd(JD, zD, MD[HD = 31 & RD[ID]]), zD += CD[HD], HD > 15 && (Jd(JD, zD, RD[ID] >>> 5 & 127), zD += RD[ID] >>> 12)
            }
          } else bD = wx, TD = Qx, iD = Wx, mD = Xx;
          for (ID = 0; dD > ID; ++ID)
            if (kD[ID] > 255) {
              var HD;
              Fd(JD, zD, bD[257 + (HD = kD[ID] >>> 18 & 31)]), zD += TD[HD + 257], HD > 7 && (Jd(JD, zD, kD[ID] >>> 23 & 31), zD += Mx[HD]);
              var oD = 31 & kD[ID];
              Fd(JD, zD, iD[oD]), zD += mD[oD], oD > 3 && (Fd(JD, zD, kD[ID] >>> 5 & 8191), zD += Nx[oD])
            } else Fd(JD, zD, bD[kD[ID]]), zD += TD[kD[ID]];
          return Fd(JD, zD, bD[256]), zD + TD[256]
        },
        pd = new Yx([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        zd = (new Kx(0), function() {
          for (var DD = new Yx(256), JD = 0; 256 > JD; ++JD) {
            for (var FD = JD, kD = 9; --kD;) FD = (1 & FD && 3988292384) ^ FD >>> 1;
            DD[JD] = FD
          }
          return DD
        }()),
        jd = function(DD, JD, FD) {
          for (; FD; ++JD) DD[JD] = FD, FD >>>= 8
        };

      function td(DD, JD) {
        var FD = "";
        if (!JD && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(DD);
        for (var kD = 0; DD.length > kD;) {
          var sD = DD[kD++];
          128 > sD || JD ? FD += String.fromCharCode(sD) : 224 > sD ? FD += String.fromCharCode((31 & sD) << 6 | 63 & DD[kD++]) : 240 > sD ? FD += String.fromCharCode((15 & sD) << 12 | (63 & DD[kD++]) << 6 | 63 & DD[kD++]) : (sD = ((15 & sD) << 18 | (63 & DD[kD++]) << 12 | (63 & DD[kD++]) << 6 | 63 & DD[kD++]) - 65536, FD += String.fromCharCode(55296 | sD >> 10, 56320 | 1023 & sD))
        }
        return FD
      }
      var ed = class {
        constructor(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var FD, kD, sD, UD;
          this._rrweb = DD, this.it = JD, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const DD = Date.now(),
              JD = DD - this.ot;
            JD > 0 ? (this.ct = Math.min(this.dt, this.ct + JD / 1e3 * this.ht), this.ot = DD) : this.ot = DD
          }, this.ft = DD => {
            if (!this.rt[DD]) {
              var JD, FD;
              this.rt[DD] = !0;
              const kD = this.vt(DD);
              null === (JD = (FD = this.it).onBlockedNode) || void 0 === JD || JD.call(FD, DD, kD)
            }
          }, this.yt = DD => {
            const JD = this.vt(DD);
            if ("svg" !== (null == JD ? void 0 : JD.nodeName) && JD instanceof Element) {
              const DD = JD.closest("svg");
              if (DD) return [this._rrweb.mirror.getId(DD), DD]
            }
            return [DD, JD]
          }, this.vt = DD => this._rrweb.mirror.vY(DD), this.bt = DD => {
            var JD, FD, kD, sD, UD, xD, dD, uD;
            return (null !== (JD = null === (FD = DD.removes) || void 0 === FD ? void 0 : FD.length) && void 0 !== JD ? JD : 0) + (null !== (kD = null === (sD = DD.attributes) || void 0 === sD ? void 0 : sD.length) && void 0 !== kD ? kD : 0) + (null !== (UD = null === (xD = DD.texts) || void 0 === xD ? void 0 : xD.length) && void 0 !== UD ? UD : 0) + (null !== (dD = null === (uD = DD.adds) || void 0 === uD ? void 0 : uD.length) && void 0 !== dD ? dD : 0)
          }, this.throttleMutations = DD => {
            if (3 !== DD.type || 0 !== DD.data.source) return DD;
            const JD = DD.data,
              FD = this.bt(JD);
            if (JD.attributes) {
              const DD = JD.attributes.length;
              JD.attributes = JD.attributes.filter((DD => {
                const [JD] = this.yt(DD.id);
                return !this.wt.consumeRateLimit(JD) && DD
              }));
              const FD = DD - JD.attributes.length;
              var kD, sD;
              FD > 0 && (null === (kD = (sD = this.it).onDroppedAttributeMutations) || void 0 === kD || kD.call(sD, FD))
            }
            const UD = this.bt(JD);
            if (0 === UD && FD !== UD) return;
            if (this.kt) return DD;
            this.ut();
            const xD = ix(DD);
            var dD, uD;
            return xD > this.ct ? (null === (dD = (uD = this.it).onDroppedOversizedMutation) || void 0 === dD || dD.call(uD, xD), void this._t()) : (this.ct -= xD, DD)
          }, this._t = () => {
            if (this.St) return;
            const DD = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var DD, JD;
              this.St = void 0, this.st = Date.now(), null === (DD = (JD = this.it).requestFullSnapshot) || void 0 === DD || DD.call(JD)
            }), DD)
          }, this.wt = new ns({
            bucketSize: null !== (FD = this.it.bucketSize) && void 0 !== FD ? FD : 100,
            refillRate: null !== (kD = this.it.refillRate) && void 0 !== kD ? kD : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Ks
          }), this.dt = null !== (sD = this.it.bytesBucketSize) && void 0 !== sD ? sD : 0, this.ht = null !== (UD = this.it.bytesRefillRate) && void 0 !== UD ? UD : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const xD = this.it.resyncIntervalMs;
          this.xt = Bs(xD) && Number.isFinite(xD) && xD > 0 ? xD : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(DD) {
        return 0 > DD ? Math.ceil(DD) : Math.floor(DD)
      }), Number.isInteger || (Number.isInteger = function(DD) {
        return Bs(DD) && isFinite(DD) && Math.floor(DD) === DD
      }), Ds && !ys(Ds.crypto) && crypto;
      let yd = null;
      const hd = {
        At() {
          if (!rs(yd)) return yd;
          if (yd = !0, ys(Ds)) yd = !1;
          else try {
            const DD = "__support__";
            hd.$t(DD, "xyz"), '"xyz"' !== hd.Ot(DD) && (yd = !1), hd.Pt(DD)
          } catch (DD) {
            yd = !1
          }
          return yd
        },
        Lt(DD) {
          Ks.error("sessionStorage error: ", DD)
        },
        Ot(DD) {
          try {
            return null == Ds ? void 0 : Ds.sessionStorage.getItem(DD)
          } catch (DD) {
            hd.Lt(DD)
          }
          return null
        },
        Dt(DD) {
          try {
            return JSON.parse(hd.Ot(DD)) || null
          } catch (DD) {}
          return null
        },
        $t(DD, JD) {
          try {
            return null == Ds || Ds.sessionStorage.setItem(DD, JSON.stringify(JD)), !0
          } catch (DD) {
            hd.Lt(DD)
          }
          return !1
        },
        Pt(DD) {
          try {
            null == Ds || Ds.sessionStorage.removeItem(DD)
          } catch (DD) {
            hd.Lt(DD)
          }
        }
      };
      is.DEBUG = !1, is.LIB_VERSION = "1.438.7", is.LIB_NAME = "web";
      var rd = is,
        Gd = class {
          constructor(DD) {
            if (!DD.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = DD.get_property.bind(DD), this.Nt = DD.persistence.set_property.bind(DD.persistence)
          }
          trackSize(DD, JD) {
            this.Nt(QU, {
              sessionId: DD,
              size: this.currentTrackedSize(DD) + JD
            })
          }
          currentTrackedSize(DD) {
            const JD = this.Ft(QU);
            return es(FD = JD) && hs(FD.sessionId) && Bs(FD.size) && JD.sessionId === DD ? JD.size : 0;
            var FD
          }
        };

      function Bd(DD, JD) {
        return function(DD) {
          let JD = 0;
          for (let FD = 0; DD.length > FD; FD++) JD = (JD << 5) - JD + DD.charCodeAt(FD), JD |= 0;
          return Math.abs(JD)
        }(DD) % 100 < fs(100 * JD, 0, 100, Ks)
      }
      const Ld = (DD, JD) => {
          if (!(DD => {
              try {
                new RegExp(DD)
              } catch (DD) {
                return !1
              }
              return !0
            })(JD)) return !1;
          try {
            return new RegExp(JD).test(DD)
          } catch (DD) {
            return !1
          }
        },
        Sd = DD => DD.toLowerCase(),
        fd = {
          exact: (DD, JD) => JD.some((JD => DD.some((DD => JD === DD)))),
          is_not: (DD, JD) => JD.every((JD => DD.every((DD => JD !== DD)))),
          regex: (DD, JD) => JD.some((JD => DD.some((DD => Ld(JD, DD))))),
          not_regex: (DD, JD) => JD.every((JD => DD.every((DD => !Ld(JD, DD))))),
          icontains: (DD, JD) => JD.map(Sd).some((JD => DD.map(Sd).some((DD => JD.includes(DD))))),
          not_icontains: (DD, JD) => JD.map(Sd).every((JD => DD.map(Sd).every((DD => !JD.includes(DD))))),
          gt: (DD, JD) => JD.some((JD => {
            const FD = parseFloat(JD);
            return !isNaN(FD) && DD.some((DD => FD > parseFloat(DD)))
          })),
          lt: (DD, JD) => JD.some((JD => {
            const FD = parseFloat(JD);
            return !isNaN(FD) && DD.some((DD => FD < parseFloat(DD)))
          }))
        },
        nd = new Set(["is_not", "not_icontains", "not_regex"]);

      function qd(DD, JD, FD) {
        return !DD || 0 === DD.length || DD.every((DD => {
          const kD = "person" === DD.type ? FD : JD,
            sD = null == kD ? void 0 : kD[DD.key],
            UD = DD.operator || "exact";
          if (ys(sD) || rs(sD)) return nd.has(UD);
          const xD = fd[UD];
          return !!xD && !ys(DD.value) && !rs(DD.value) && xD(zs(DD.value) ? DD.value.map(String) : [String(DD.value)], zs(sD) ? sD.map(String) : [String(sD)])
        }))
      }
      const Id = Es("[SessionRecording]");

      function cd(DD, JD) {
        return JD ? DD : "!" + DD
      }

      function Cd(DD, JD) {
        return DD === JD || DD !== "!" + JD && null
      }
      var Zd = class {
          constructor(DD, JD, FD, kD, sD, UD, xD) {
            this._instance = DD, this.Y = JD, this.tt = FD, this.et = kD, this.qt = sD, this.jt = UD, this.Bt = xD, this.zt = null, this.Ht = Vx
          }
          onRemoteConfig(DD) {
            this.zt = Bs(DD.sampleRate) ? DD.sampleRate : null, "any" === DD.triggerMatchType ? (this.Ut = new Lx([this.tt, this.Y]), this.Ht = Zx) : (this.Ut = new Sx([this.tt, this.Y]), this.Ht = Vx), this._instance.register_for_session({
              [Dx]: DD.triggerMatchType
            }), this.Y.onConfig(DD), this.tt.onConfig(DD), this.et.onConfig(DD, ((DD, JD) => {
              this.qt("linked_flag_matched", {
                flag: DD,
                variant: JD
              }), this.Bt()
            }))
          }
          getStatus(DD) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: DD.isSampled,
              rrwebError: DD.rrwebError,
              urlTriggerMatching: DD.urlTriggerMatching,
              eventTriggerMatching: DD.eventTriggerMatching,
              linkedFlagMatching: DD.linkedFlagMatching,
              sessionId: DD.sessionId
            })
          }
          getMinimumDuration(DD) {
            const JD = this._instance.get_property("$session_recording_remote_config"),
              FD = null == JD ? void 0 : JD.minimumDurationMilliseconds;
            return Bs(FD) ? FD : null
          }
          checkUrlTriggers(DD, JD, FD, kD) {
            this.Y.checkUrlTriggerConditions(JD, FD, kD, DD)
          }
          setupEventTriggerListeners(DD, JD, FD) {
            if (0 !== this.tt.K.length && Gs(this.Wt)) return this.Wt = DD((DD => {
              try {
                this.tt.checkEventTriggerConditions(DD.event, FD, JD)
              } catch (DD) {
                Id.error("Could not activate event trigger", DD)
              }
            })), this.Wt
          }
          makeSamplingDecisions(DD) {
            var JD;
            const FD = this.zt;
            var kD, sD;
            if (!Bs(FD)) return null === (kD = this._instance.persistence) || void 0 === kD || kD.unregister("$session_is_sampled"), void(null === (sD = this._instance.persistence) || void 0 === sD || sD.unregister("$replay_sample_rate"));
            const UD = this._instance.get_property(gU),
              xD = this._instance.get_property("$replay_sample_rate"),
              dD = Cd(UD, DD),
              uD = Bs(xD) && xD !== FD,
              pD = ys(xD) && UD === DD,
              zD = uD || pD || !Ls(dD),
              jD = zD ? Bd(DD, FD) : dD;
            zD && (jD ? this.qt("sampled") : Id.warn(`Sample rate (${FD}) has determined that this sessionId (${DD}) will not be sent to the server.`)), null === (JD = this._instance.persistence) || void 0 === JD || JD.register({
              $session_is_sampled: cd(DD, jD),
              $replay_sample_rate: rs(xD) && UD === DD ? null : FD
            })
          }
          ensureSamplingDecision(DD) {
            if (!Bs(this.zt)) return;
            const JD = this._instance.get_property(gU);
            Ls(Cd(JD, DD)) || this.makeSamplingDecisions(DD)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var DD, JD, FD, kD, sD;
            null === (DD = this._instance.persistence) || void 0 === DD || DD.unregister("$session_recording_event_trigger_activated_session"), null === (JD = this._instance.persistence) || void 0 === JD || JD.unregister("$session_recording_url_trigger_activated_session"), null === (FD = this._instance.persistence) || void 0 === FD || FD.unregister("$session_is_sampled"), null === (kD = this._instance.persistence) || void 0 === kD || kD.unregister("$replay_sample_rate"), null === (sD = this._instance.persistence) || void 0 === sD || sD.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(DD) {}
          hasPendingTriggers(DD) {
            var JD;
            return (null === (JD = this.Ut) || void 0 === JD ? void 0 : JD.triggerStatus(DD)) === ex
          }
          getPendingTriggerConditions(DD) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(DD)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(DD)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((DD => {
              let {
                status: JD
              } = DD;
              return JD === ex
            })).map((DD => {
              let {
                label: JD
              } = DD;
              return JD
            }))
          }
          stop() {
            var DD;
            null === (DD = this.Wt) || void 0 === DD || DD.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Vd = class {
          constructor(DD, JD, FD, kD, sD) {
            this._instance = DD, this.Y = JD, this.qt = FD, this.Vt = kD, this.Bt = sD, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(DD) {
            DD.triggerGroups && 0 !== DD.triggerGroups.length ? (this.Jt(DD.triggerGroups), this._instance.register_for_session({
              [Dx]: "v2_trigger_groups",
              [Jx]: DD.triggerGroups.length
            }), this.Y.onConfig(DD)) : Id.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(DD) {
            return function(DD) {
              if (DD.rrwebError) return jx;
              if (!DD.receivedFlags) return px;
              if (!DD.isRecordingEnabled) return xx;
              if (DD.urlTriggerMatching.urlBlocked) return zx;
              const JD = DD.triggerGroupMatchers,
                FD = DD.triggerGroupSamplingResults;
              if (0 === JD.length) return xx;
              let kD = !1,
                sD = !1;
              for (const UD of JD) {
                const JD = UD.triggerStatus(DD.sessionId);
                if ("trigger_activated" === JD) {
                  const DD = UD.group.id,
                    JD = FD.get(DD);
                  ys(JD) ? Ks.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: DD
                  }) : !0 === JD && (sD = !0)
                } else "trigger_pending" === JD && (kD = !0)
              }
              return sD ? dx : kD ? px : xx
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: DD.isSampled,
              rrwebError: DD.rrwebError,
              urlTriggerMatching: DD.urlTriggerMatching,
              eventTriggerMatching: DD.eventTriggerMatching,
              linkedFlagMatching: DD.linkedFlagMatching,
              sessionId: DD.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(DD.sessionId)
            })
          }
          getMinimumDuration(DD) {
            let JD = null;
            for (const FD of this.Gt)
              if ("trigger_activated" === FD.triggerStatus(DD)) {
                const DD = FD.group.minDurationMs;
                Bs(DD) && (rs(JD) || JD > DD) && (JD = DD)
              } return JD
          }
          checkUrlTriggers(DD, JD, FD, kD) {
            this.Y.checkUrlBlocklist(JD, FD);
            for (const sD of this.Gt) sD.checkUrlTriggerConditions(JD, FD, (JD => {
              this.Kt(sD, void 0) && (sD.activateTrigger(JD, DD), this.updateActiveTriggers(DD), this.Bt(JD))
            }), DD)
          }
          setupEventTriggerListeners(DD, JD, FD) {
            return this.Wt = DD((DD => {
              var FD;
              if (this.Zt) return Id.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (FD = this.Wt) || void 0 === FD || FD.call(this), void(this.Wt = void 0);
              try {
                for (const FD of this.Gt) FD.checkEventTriggerConditions(DD.event, (kD => {
                  if (!this.Kt(FD, DD.properties)) return;
                  const sD = (FD.group.conditions.events || []).filter((JD => JD.name === DD.event)),
                    UD = this._instance.get_property(Ps);
                  sD.some((JD => !JD.properties || 0 === JD.properties.length || qd(JD.properties, DD.properties, UD))) && (FD.activateTrigger(kD, JD), this.updateActiveTriggers(JD), this.Bt(kD))
                }), JD)
              } catch (DD) {
                Id.error("Could not activate event trigger for trigger groups", DD)
              }
            })), this.Wt
          }
          makeSamplingDecisions(DD) {
            for (const FD of this.Gt) {
              var JD;
              const kD = FD.group,
                sD = kD.id,
                UD = kD.sampleRate,
                xD = "$posthog_sr_group_sampling_" + sD,
                dD = this._instance.get_property(xD);
              let uD = null,
                pD = !1,
                zD = !1,
                jD = !1;
              if (es(dD)) {
                const JD = dD.sessionId,
                  FD = dD.sampleRate,
                  kD = dD.sampled;
                pD = "string" == typeof JD && JD !== DD, zD = Bs(FD) && FD !== UD, uD = JD === DD && Bs(FD) && FD === UD && Ls(kD) ? kD : null
              } else uD = dD === DD || null, pD = "string" == typeof dD && dD !== DD, jD = dD === DD;
              const tD = pD || zD || jD || !Ls(uD),
                eD = tD ? Bd(DD + sD, UD) : uD;
              tD && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: sD,
                group_name: kD.name,
                sampleRate: UD,
                isSampled: eD
              }), this.Qt.set(sD, eD), null === (JD = this._instance.persistence) || void 0 === JD || JD.register({
                [xD]: {
                  sessionId: DD,
                  sampleRate: UD,
                  sampled: eD
                }
              })
            }
            this.updateActiveTriggers(DD)
          }
          ensureSamplingDecision(DD) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var DD, JD, FD;
            null === (DD = this._instance.persistence) || void 0 === DD || DD.unregister("$session_is_sampled"), null === (JD = this._instance.persistence) || void 0 === JD || JD.unregister("$replay_sample_rate"), null === (FD = this._instance.persistence) || void 0 === FD || FD.unregister("$session_past_minimum_duration");
            for (const xD of this.Gt) {
              var kD, sD, UD;
              const DD = xD.group.id;
              null === (kD = this._instance.persistence) || void 0 === kD || kD.unregister("$posthog_sr_group_event_trigger_" + DD), null === (sD = this._instance.persistence) || void 0 === sD || sD.unregister("$posthog_sr_group_url_trigger_" + DD), null === (UD = this._instance.persistence) || void 0 === UD || UD.unregister("$posthog_sr_group_sampling_" + DD)
            }
          }
          updateActiveTriggers(DD) {
            const JD = [];
            for (const FD of this.Gt) {
              const kD = FD.group,
                sD = kD.id,
                UD = "trigger_activated" === FD.triggerStatus(DD),
                xD = !0 === this.Qt.get(sD);
              UD && JD.push({
                id: sD,
                name: kD.name,
                matched: !0,
                sampled: xD
              })
            }
            this._instance.register_for_session({
              [WU]: JD
            })
          }
          hasPendingTriggers(DD) {
            for (const JD of this.Gt)
              if ("trigger_pending" === JD.triggerStatus(DD)) return !0;
            return !1
          }
          getPendingTriggerConditions(DD) {
            return this.Gt.flatMap((JD => "trigger_pending" !== JD.triggerStatusNoSideEffects(DD) ? [] : JD.getPendingTriggerConditions(DD).map((DD => `trigger group "${JD.group.name}": ${DD}`))))
          }
          stop() {
            var DD;
            null === (DD = this.Wt) || void 0 === DD || DD.call(this), this.Wt = void 0, this.Gt.forEach((DD => DD.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(DD, JD) {
            const FD = DD.group.conditions.properties;
            return !FD || 0 === FD.length || qd(FD, JD, this._instance.get_property(Ps))
          }
          Jt(DD) {
            this.Gt.forEach((DD => DD.stop())), this.Gt = [], this.Qt.clear();
            for (const JD of DD) {
              const DD = new Cx(this._instance, JD, ((DD, FD) => {
                this.qt("linked_flag_matched", {
                  flag: DD,
                  variant: FD,
                  group_id: JD.id,
                  group_name: JD.name
                }), this.Bt()
              }));
              this.Gt.push(DD)
            }
          }
        };
      const bd = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Td = 1e5,
        md = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Kd = [],
        Ed = () => !1,
        Yd = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Md = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Nd = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Rd = "Accommodation AdministrativeArea Country Place State".split(" "),
        Hd = {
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
            potentialAction: Md,
            publisher: Nd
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
            item: Kd
          },
          Offer: {
            seller: Nd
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
            manufacturer: Nd,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Nd,
            areaServed: Rd,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Kd
          }
        },
        od = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Hd.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Hd.Event],
          [Nd, Hd.Organization],
          [Rd, Hd.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Hd.Product]
        ];

      function gd(DD, JD) {
        return us.call(DD, JD) ? DD[JD] : void 0
      }

      function vd(DD) {
        const JD = typeof DD;
        return rs(DD) || "string" === JD || "number" === JD || "boolean" === JD
      }

      function Pd(DD, JD) {
        return JD && function(DD) {
          return hs(DD) && /^(https?:\/\/|\/|\.\.?\/)/i.test(DD.trim())
        }(DD) ? JD(DD.trim()) || void 0 : DD
      }

      function ld(DD, JD) {
        return zs(DD) && DD.every(vd) ? DD.map((DD => Pd(DD, JD))).filter((DD => !ys(DD))) : vd(DD) ? Pd(DD, JD) : void 0
      }

      function Od(DD, JD) {
        if ("string" != typeof DD) return;
        const FD = DD.trim(),
          kD = FD.indexOf("#"),
          sD = 0 > kD ? FD : FD.slice(kD + 1);
        if (sD && !(0 > kD && (/^[a-z][a-z\d+.-]*:/i.test(FD) || FD.includes("/") || FD.includes("?")))) try {
          return JD(sD) ? sD : void 0
        } catch (DD) {
          return
        }
      }

      function Qd(DD) {
        if (us.call(Hd, DD)) return Hd[DD];
        for (const [JD, FD] of od)
          if (JD.includes(DD)) return FD
      }

      function Xd(DD, JD, FD) {
        Object.defineProperty(DD, JD, {
          configurable: !0,
          enumerable: !0,
          value: FD,
          writable: !0
        })
      }

      function wd(DD, JD, FD, kD) {
        if (zs(DD)) {
          const sD = DD.map((DD => wd(DD, JD, FD, kD))).filter((DD => !ys(DD)));
          return sD.length ? sD : void 0
        }
        return Wd(DD, JD, FD, kD) || void 0
      }

      function Wd(DD, JD, FD, kD) {
        if (!es(DD) || ! function(DD) {
            return DD.remainingNodes ? (DD.remainingNodes--, !0) : (DD.exceeded = !0, !1)
          }(FD)) return null;
        const sD = gd(DD, "@type"),
          UD = function(DD) {
            const JD = new Set,
              FD = "string" == typeof DD ? [DD] : zs(DD) ? DD : [],
              kD = [];
            for (const sD of FD) {
              if ("string" != typeof sD) continue;
              const DD = sD.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= DD.length && md.test(DD) && !JD.has(DD) && (JD.add(DD), kD.push(DD), 20 === kD.length)) break
            }
            return kD
          }(sD),
          xD = UD.filter((DD => !!Qd(DD) && (!kD || !kD.length || kD.includes(DD)))),
          dD = {};
        for (const pD of Yd) {
          const kD = "@type" === pD ? UD.length ? "string" == typeof sD ? UD[0] : UD : void 0 : "@id" === pD ? Od(gd(DD, pD), JD) : ld(gd(DD, pD), FD.maskUrl);
          ys(kD) || Xd(dD, pD, kD)
        }
        for (const pD of xD) {
          const kD = Qd(pD);
          for (const sD of Object.keys(kD)) {
            const UD = gd(DD, sD),
              xD = kD[sD];
            if (!0 === xD) {
              const DD = ld(UD, FD.maskUrl);
              ys(DD) || Xd(dD, sD, DD)
            } else {
              const DD = wd(UD, JD, FD, xD);
              ys(DD) || Xd(dD, sD, DD)
            }
          }
        }
        const uD = wd(gd(DD, "@graph"), JD, FD);
        return ys(uD) || Xd(dD, "@graph", uD), Object.keys(dD).length ? dD : null
      }

      function Ad(DD, JD, FD) {
        if (!es(DD)) return null;
        const sD = gd(DD, "@context");
        if ("string" != typeof sD || !/^https?:\/\/schema\.org\/?$/.test(sD)) return null;
        const UD = Wd(DD, JD, FD);
        return UD ? kD({
          "@context": "https://schema.org"
        }, UD) : null
      }

      function Du(DD) {
        var JD;
        return "SCRIPT" === DD.nodeName && "application/ld+json" === (null === (JD = DD.getAttribute("type")) || void 0 === JD ? void 0 : JD.trim().toLowerCase())
      }

      function Ju(DD, JD, FD) {
        if ("string" == typeof JD ? DD.classList.contains(JD) : JD && Array.from(DD.classList).some((DD => (JD.lastIndex = 0, JD.test(DD))))) return !0;
        try {
          return !!FD && DD.matches(FD)
        } catch (DD) {
          return !1
        }
      }

      function Fu(DD, JD, FD) {
        for (let kD = DD; kD;) {
          if (Ju(kD, JD, FD)) return !0;
          const DD = kD.parentNode;
          kD = kD.parentElement || (DD && DD.nodeType === DD.DOCUMENT_FRAGMENT_NODE ? DD.host : null)
        }
        return !1
      }

      function ku(DD) {
        return Du(DD) ? [DD] : DD.nodeType !== DD.ELEMENT_NODE ? [] : Array.from(DD.querySelectorAll("script")).filter(Du)
      }

      function su(DD) {
        return es(DD) ? DD.network_timing : DD
      }
      const Uu = Es("[SessionRecording]"),
        xu = [1, 2, 3, 4, 5, 6, 7, 12],
        du = DD => ({
          rrwebMethod: DD,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function uu() {
        var DD;
        return null == xs || null === (DD = xs.__PosthogExtensions__) || void 0 === DD ? void 0 : DD.rrweb
      }

      function pu() {
        var DD;
        return null === (DD = uu()) || void 0 === DD ? void 0 : DD.record
      }

      function zu(DD) {
        try {
          return JSON.stringify(DD)
        } catch (JD) {
          if (JD instanceof RangeError) throw JD;
          return JSON.stringify(DD, bx())
        }
      }

      function ju(DD) {
        return td(function(DD, JD) {
          void 0 === JD && (JD = {});
          var FD = function() {
              var DD = 4294967295;
              return {
                p(JD) {
                  for (var FD = DD, kD = 0; JD.length > kD; ++kD) FD = zd[255 & FD ^ JD[kD]] ^ FD >>> 8;
                  DD = FD
                },
                d: () => 4294967295 ^ DD
              }
            }(),
            kD = DD.length;
          FD.p(DD);
          var sD, UD, xD, dD, uD = (dD = 10 + ((sD = JD).filename && sD.filename.length + 1 || 0), function(DD, JD, FD, kD, sD, UD) {
              var xD = DD.length,
                dD = new Kx(kD + xD + 5 * (1 + Math.floor(xD / 7e3)) + 8),
                uD = dD.subarray(kD, dD.length - 8),
                pD = 0;
              if (!JD || 8 > xD)
                for (var zD = 0; xD >= zD; zD += 65535) {
                  var jD = zD + 65535;
                  xD > jD ? pD = dd(uD, pD, DD.subarray(zD, jD)) : (uD[zD] = UD, pD = dd(uD, pD, DD.subarray(zD, xD)))
                } else {
                  for (var tD = pd[JD - 1], eD = tD >>> 13, yD = 8191 & tD, hD = (1 << FD) - 1, rD = new Ex(32768), GD = new Ex(hD + 1), BD = Math.ceil(FD / 3), LD = 2 * BD, SD = function(JD) {
                      return (DD[JD] ^ DD[JD + 1] << BD ^ DD[JD + 2] << LD) & hD
                    }, fD = new Yx(25e3), nD = new Ex(288), qD = new Ex(32), ID = 0, cD = 0, CD = (zD = 0, 0), ZD = 0, VD = 0; xD > zD; ++zD) {
                    var bD = SD(zD),
                      TD = 32767 & zD,
                      iD = GD[bD];
                    if (rD[TD] = iD, GD[bD] = TD, zD >= ZD) {
                      var mD = xD - zD;
                      if ((ID > 7e3 || CD > 24576) && mD > 423) {
                        pD = ud(DD, uD, 0, fD, nD, qD, cD, CD, VD, zD - VD, pD), CD = ID = cD = 0, VD = zD;
                        for (var KD = 0; 286 > KD; ++KD) nD[KD] = 0;
                        for (KD = 0; 30 > KD; ++KD) qD[KD] = 0
                      }
                      var ED = 2,
                        YD = 0,
                        MD = yD,
                        ND = TD - iD & 32767;
                      if (mD > 2 && bD == SD(zD - ND))
                        for (var aD = Math.min(eD, mD) - 1, RD = Math.min(32767, zD), HD = Math.min(258, mD); RD >= ND && --MD && TD != iD;) {
                          if (DD[zD + ED] == DD[zD + ED - ND]) {
                            for (var oD = 0; HD > oD && DD[zD + oD] == DD[zD + oD - ND]; ++oD);
                            if (oD > ED) {
                              if (ED = oD, YD = ND, oD > aD) break;
                              var gD = Math.min(ND, oD - 2),
                                vD = 0;
                              for (KD = 0; gD > KD; ++KD) {
                                var PD = zD - ND + KD + 32768 & 32767,
                                  lD = PD - rD[PD] + 32768 & 32767;
                                lD > vD && (vD = lD, iD = PD)
                              }
                            }
                          }
                          ND += (TD = iD) - (iD = rD[TD]) + 32768 & 32767
                        }
                      if (YD) {
                        fD[CD++] = 268435456 | ox[ED] << 18 | gx[YD];
                        var OD = 31 & ox[ED],
                          QD = 31 & gx[YD];
                        cD += Mx[OD] + Nx[QD], ++nD[257 + OD], ++qD[QD], ZD = zD + ED, ++ID
                      } else fD[CD++] = DD[zD], ++nD[DD[zD]]
                    }
                  }
                  pD = ud(DD, uD, UD, fD, nD, qD, cD, CD, VD, zD - VD, pD)
                }
              return Dd(dD, 0, kD + Ax(pD) + 8)
            }(UD = DD, null == (xD = JD).level ? 6 : xD.level, null == xD.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(UD.length)))) : 12 + xD.mem, dD, 0, !0)),
            pD = uD.length;
          return function(DD, JD) {
            var FD = JD.filename;
            if (DD[0] = 31, DD[1] = 139, DD[2] = 8, DD[8] = 2 > JD.level ? 4 : 9 == JD.level ? 2 : 0, DD[9] = 3, 0 != JD.mtime && jd(DD, 4, Math.floor(new Date(JD.mtime || Date.now()) / 1e3)), FD) {
              DD[3] = 8;
              for (var kD = 0; FD.length >= kD; ++kD) DD[kD + 10] = FD.charCodeAt(kD)
            }
          }(uD, JD), jd(uD, pD - 8, FD.d()), jd(uD, pD - 4, kD), uD
        }(function(DD) {
          var JD = DD.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(DD);
          for (var FD = new Kx(DD.length + (DD.length >>> 1)), kD = 0, sD = function(DD) {
              FD[kD++] = DD
            }, UD = 0; JD > UD; ++UD) {
            if (kD + 5 > FD.length) {
              var xD = new Kx(kD + 8 + (JD - UD << 1));
              xD.set(FD), FD = xD
            }
            var dD = DD.charCodeAt(UD);
            128 > dD ? sD(dD) : 2048 > dD ? (sD(192 | dD >>> 6), sD(128 | 63 & dD)) : dD > 55295 && 57344 > dD ? (sD(240 | (dD = 65536 + (1047552 & dD) | 1023 & DD.charCodeAt(++UD)) >>> 18), sD(128 | dD >>> 12 & 63), sD(128 | dD >>> 6 & 63), sD(128 | 63 & dD)) : (sD(224 | dD >>> 12), sD(128 | dD >>> 6 & 63), sD(128 | 63 & dD))
          }
          return Dd(FD, 0, kD)
        }(zu(DD))), !0)
      }

      function tu(DD) {
        return eu.apply(this, arguments)
      }

      function eu() {
        return eu = UD((function*(DD) {
          const JD = yield function(DD) {
            return bs.apply(this, arguments)
          }(zu(DD), rd.DEBUG, {
            rethrow: !0
          });
          return td(new Uint8Array(yield JD.arrayBuffer()), !0)
        })), eu.apply(this, arguments)
      }
      let yu, hu;
      const ru = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Gu = !1;

      function Bu(DD) {
        var JD;
        return zs(DD) && 0 === DD.length ? (yu = null !== (JD = yu) && void 0 !== JD ? JD : ju([]), yu) : ju(DD)
      }

      function Lu(DD) {
        return Su.apply(this, arguments)
      }

      function Su() {
        return (Su = UD((function*(DD) {
          var JD;
          return zs(DD) && 0 === DD.length ? yu || (hu = null !== (JD = hu) && void 0 !== JD ? JD : tu([]).then((DD => (yu = DD, DD))).catch((DD => {
            throw yu = void 0, hu = void 0, DD
          })), hu) : tu(DD)
        }))).apply(this, arguments)
      }

      function fu(DD) {
        return ru && !Gu && function(DD) {
          return 2 === DD.type || 3 === DD.type && (0 === DD.data.source || 8 === DD.data.source)
        }(DD)
      }

      function nu(DD) {
        return {
          event: DD,
          size: ix(DD)
        }
      }

      function qu(DD, JD) {
        return kD(kD({}, DD), {}, {
          data: JD,
          cv: "2024-10"
        })
      }

      function Iu(DD, JD) {
        return kD(kD({}, DD), {}, {
          cv: "2024-10",
          data: kD(kD({}, DD.data), JD)
        })
      }

      function cu(DD) {
        try {
          if (2 === DD.type) return nu(qu(DD, ju(DD.data)));
          if (3 === DD.type && 0 === DD.data.source) return nu(Iu(DD, {
            texts: Bu(DD.data.texts),
            attributes: Bu(DD.data.attributes),
            removes: Bu(DD.data.removes),
            adds: Bu(DD.data.adds)
          }));
          if (3 === DD.type && 8 === DD.data.source) return nu(Iu(DD, {
            adds: DD.data.adds ? ju(DD.data.adds) : void 0,
            removes: DD.data.removes ? ju(DD.data.removes) : void 0
          }))
        } catch (DD) {
          Uu.warn("could not compress event - will use uncompressed event", DD)
        }
        return {
          event: DD,
          size: Tx(DD)
        }
      }

      function Cu() {
        return (Cu = UD((function*(DD) {
          try {
            if (2 === DD.type) return nu(qu(DD, yield tu(DD.data)));
            if (3 === DD.type && 0 === DD.data.source) {
              const [JD, FD, kD, sD] = yield Promise.all([Lu(DD.data.texts), Lu(DD.data.attributes), Lu(DD.data.removes), Lu(DD.data.adds)]);
              return nu(Iu(DD, {
                texts: JD,
                attributes: FD,
                removes: kD,
                adds: sD
              }))
            }
            if (3 === DD.type && 8 === DD.data.source) {
              const [JD, FD] = yield Promise.all([DD.data.adds ? tu(DD.data.adds) : void 0, DD.data.removes ? tu(DD.data.removes) : void 0]);
              return nu(Iu(DD, {
                adds: JD,
                removes: FD
              }))
            }
          } catch (JD) {
            return (DD => {
              if (!DD || "object" != typeof DD) return !1;
              const JD = "name" in DD ? String(DD.name) : "";
              return (DD => !(!DD || "object" != typeof DD) && "NotReadableError" === ("name" in DD ? String(DD.name) : ""))(DD) || JD === Is
            })(JD) && (Gu = !0), Uu.warn("could not compress event asynchronously - trying synchronous compression", JD), cu(DD)
          }
          return {
            event: DD,
            size: Tx(DD)
          }
        }))).apply(this, arguments)
      }

      function Zu(DD, JD) {
        return 5 === DD.type && DD.data.tag === JD
      }

      function Vu(DD) {
        return Zu(DD, "sessionIdle")
      }

      function bu(DD) {
        return Zu(DD, "$session_ending")
      }

      function Tu(DD) {
        return Zu(DD, "$session_starting")
      }
      var iu = class {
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
          return Cd(this._instance.get_property(gU), this.sessionId)
        }
        get zt() {
          var DD;
          const JD = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.sampleRate;
          return Bs(JD) ? JD : null
        }
        get ie() {
          var DD, JD;
          return null !== (DD = null === (JD = this.re) || void 0 === JD ? void 0 : JD.getMinimumDuration(this.sessionId)) && void 0 !== DD ? DD : null
        }
        constructor(DD, JD) {
          this._instance = DD, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (DD, JD, FD) => {
            var kD, sD, UD, xD;
            if (!FD) return;
            if (DD === this.Xt && JD === this.je) return;
            const dD = !FD.noSessionId && (FD.activityTimeout || FD.sessionPastMaximumLength),
              uD = this.Xt,
              pD = this.je;
            var zD;
            if (dD && this.Vt("$session_ending", {
                currentSessionId: uD,
                currentWindowId: pD,
                nextSessionId: DD,
                nextWindowId: JD,
                changeReason: FD,
                lastActivityTimestamp: this.le,
                flushed_size: null === (zD = this.Be) || void 0 === zD ? void 0 : zD.currentTrackedSize(uD)
              }), null === (kD = this._instance.persistence) || void 0 === kD || kD.unregister("$debug_first_full_snapshot_timestamp"), null === (sD = uu()) || void 0 === sD || null === (UD = sD.resetMaxDepthState) || void 0 === UD || UD.call(sD), this.Vt("$session_id_change", {
                sessionId: DD,
                windowId: JD,
                changeReason: FD
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === DD && this.je === JD)) {
              const JD = this.Xt !== DD && !1 !== this.de;
              this.de = "unknown", this.He(JD)
            }
            dD && this.Vt("$session_starting", {
              previousSessionId: uD,
              previousWindowId: pD,
              nextSessionId: DD,
              nextWindowId: JD,
              changeReason: FD,
              lastActivityTimestamp: this.le
            }), null === (xD = this.re) || void 0 === xD || xD.makeSamplingDecisions(DD)
          }, this.Ue = !1, this.We = () => {
            var DD;
            return (null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var DD, JD;
            if (0 === this.Rt.data.length) return null;
            const FD = null === (DD = this.Rt.data[0]) || void 0 === DD ? void 0 : DD.timestamp,
              kD = null === (JD = this.Rt.data[this.Rt.data.length - 1]) || void 0 === JD ? void 0 : JD.timestamp;
            return Bs(FD) && Bs(kD) ? kD - FD : null
          }, this.Ge = () => {
            var DD, JD;
            const FD = this.ie;
            if (!Bs(FD)) return !1;
            if (null === (DD = null === (JD = this._instance.config.session_recording) || void 0 === JD ? void 0 : JD.strictMinimumDuration) || void 0 === DD || !DD) {
              const DD = this.Qe;
              return Bs(DD) && DD >= 0 && FD > DD
            }
            if (this.We()) return !1;
            const kD = this.Ve();
            return !!rs(kD) || FD > kD || (null === (sD = this._instance.persistence) || void 0 === sD || sD.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var sD
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == ks ? void 0 : ks.visibilityState) && ("visible" === ks.visibilityState && (this.Je = !0), this.Vt("window " + ks.visibilityState, {}))
          }, this.Je = null == JD || JD;
          const {
            sessionId: FD,
            windowId: kD,
            sessionStartTimestamp: sD
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = FD, this.je = kD, this._sessionStartTimestamp = sD, this.et = new Ix(this._instance), this.Y = new qx(this._instance), this.tt = new cx(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Uu.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Gd(this._instance)
        }
        setDocumentWasEverVisible(DD) {
          DD && (this.Je = !0)
        }
        get ln() {
          var DD, JD, FD, kD, sD, UD, xD, dD, uD;
          const pD = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.masking,
            zD = {
              maskAllInputs: null === (JD = this._instance.config.session_recording) || void 0 === JD ? void 0 : JD.maskAllInputs,
              maskTextSelector: null === (FD = this._instance.config.session_recording) || void 0 === FD ? void 0 : FD.maskTextSelector,
              blockSelector: null === (kD = this._instance.config.session_recording) || void 0 === kD ? void 0 : kD.blockSelector,
              maskAllElementAttributes: null === (sD = this._instance.config.session_recording) || void 0 === sD ? void 0 : sD.maskAllElementAttributes
            },
            jD = null !== (UD = null == zD ? void 0 : zD.maskAllInputs) && void 0 !== UD ? UD : null == pD ? void 0 : pD.maskAllInputs,
            tD = null !== (xD = null == zD ? void 0 : zD.maskTextSelector) && void 0 !== xD ? xD : null == pD ? void 0 : pD.maskTextSelector,
            eD = null !== (dD = null == zD ? void 0 : zD.blockSelector) && void 0 !== dD ? dD : null == pD ? void 0 : pD.blockSelector,
            yD = null !== (uD = null == zD ? void 0 : zD.maskAllElementAttributes) && void 0 !== uD ? uD : null == pD ? void 0 : pD.maskAllElementAttributes;
          return ys(jD) && ys(tD) && ys(eD) && ys(yD) ? void 0 : {
            maskAllInputs: null == jD || jD,
            maskTextSelector: tD,
            blockSelector: eD,
            maskAllElementAttributes: yD
          }
        }
        un() {
          var DD;
          if (this.xe) return;
          const JD = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.masking;
          if (Gs(JD)) return;
          const FD = this._instance.config.session_recording,
            kD = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((DD => {
              const kD = null == FD ? void 0 : FD[DD],
                sD = JD[DD];
              return !ys(kD) && kD !== sD
            }));
          0 !== kD.length && (this.xe = !0, Uu.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + kD.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == FD ? void 0 : FD.maskAllInputs,
              maskTextSelector: null == FD ? void 0 : FD.maskTextSelector,
              blockSelector: null == FD ? void 0 : FD.blockSelector,
              maskAllElementAttributes: null == FD ? void 0 : FD.maskAllElementAttributes
            },
            project: JD
          }))
        }
        get cn() {
          var DD;
          return fs(null === (DD = this._instance.config.session_recording.canvasCapture) || void 0 === DD ? void 0 : DD.resolutionScale, .1, 1, Es("canvas recording resolution scale"), 1)
        }
        get dn() {
          var DD, JD, FD, kD, sD, UD, xD;
          const dD = this._instance.config.session_recording.captureCanvas,
            uD = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.canvasRecording,
            pD = null !== (JD = null !== (FD = null == dD ? void 0 : dD.recordCanvas) && void 0 !== FD ? FD : null == uD ? void 0 : uD.enabled) && void 0 !== JD && JD,
            zD = null !== (kD = null !== (sD = null == dD ? void 0 : dD.canvasFps) && void 0 !== sD ? sD : null == uD ? void 0 : uD.fps) && void 0 !== kD ? kD : 4;
          let jD = null !== (UD = null !== (xD = null == dD ? void 0 : dD.canvasQuality) && void 0 !== xD ? xD : null == uD ? void 0 : uD.quality) && void 0 !== UD ? UD : .4;
          if ("string" == typeof jD) {
            const DD = parseFloat(jD);
            jD = isNaN(DD) ? .4 : DD
          }
          return {
            enabled: pD,
            fps: fs(zD, 0, 12, Es("canvas recording fps"), 4),
            quality: fs(jD, 0, 1, Es("canvas recording quality"), .4)
          }
        }
        get hn() {
          var DD;
          const JD = !!(null === (DD = this.ne) || void 0 === DD ? void 0 : DD.consoleLogRecordingEnabled),
            FD = this._instance.config.enable_recording_console_log;
          return null != FD ? FD : JD
        }
        get Gj() {
          var DD, JD, FD;
          const kD = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.networkPayloadCapture,
            sD = {
              recordHeaders: null === (JD = this._instance.config.session_recording) || void 0 === JD ? void 0 : JD.recordHeaders,
              recordBody: null === (FD = this._instance.config.session_recording) || void 0 === FD ? void 0 : FD.recordBody
            },
            UD = (null == sD ? void 0 : sD.recordHeaders) || (null == kD ? void 0 : kD.recordHeaders),
            xD = (null == sD ? void 0 : sD.recordBody) || (null == kD ? void 0 : kD.recordBody),
            dD = su(this._instance.config.capture_performance),
            uD = su(null == kD ? void 0 : kD.capturePerformance),
            pD = !!(Ls(dD) ? dD : uD);
          return UD || xD || pD ? {
            recordHeaders: UD,
            recordBody: xD,
            recordPerformance: pD
          } : void 0
        }
        vn() {
          var DD, JD;
          const FD = [],
            sD = null === (DD = xs.__PosthogExtensions__) || void 0 === DD || null === (DD = DD.rrwebPlugins) || void 0 === DD ? void 0 : DD.getRecordConsolePlugin;
          sD && this.hn && FD.push(sD());
          const UD = null === (JD = xs.__PosthogExtensions__) || void 0 === JD || null === (JD = JD.rrwebPlugins) || void 0 === JD ? void 0 : JD.getRecordNetworkPlugin;
          if (this.Gj && ts(UD))
            if (!Ns.includes(ss.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const DD = ts(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              FD.push(UD(kD(kD({}, ((DD, JD, FD) => {
                const sD = {
                    payloadSizeLimitBytes: FU.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...FU.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...JD.payloadHostDenyList || [], ...FU.payloadHostDenyList]
                  },
                  UD = !1 !== DD.session_recording.recordHeaders && JD.recordHeaders,
                  xD = !1 !== DD.session_recording.recordBody && JD.recordBody,
                  dD = !1 !== DD.capture_performance && JD.recordPerformance,
                  uD = (DD => {
                    const JD = JU(DD);
                    return DD => ((null == DD ? void 0 : DD.requestBody) && (DD.requestBody = uU(DD.requestBody, DD.requestHeaders, JD, "Request")), (null == DD ? void 0 : DD.responseBody) && (DD.responseBody = uU(DD.responseBody, DD.responseHeaders, JD, "Response")), DD)
                  })(sD),
                  pD = JD => {
                    return uD(((DD, JD, FD) => {
                      var kD;
                      if (null == FD ? void 0 : FD(DD.name)) return;
                      const sD = as(DD.name);
                      let UD = 0 === JD.indexOf("http") ? null === (kD = as(JD)) || void 0 === kD ? void 0 : kD.pathname : JD;
                      "/" === UD && (UD = "");
                      const xD = null == sD ? void 0 : sD.pathname.replace(UD || "", "");
                      return sD && xD && dU.some((DD => 0 === xD.indexOf(DD))) ? void 0 : DD
                    })((xU((kD = JD).requestHeaders), xU(kD.responseHeaders), kD), DD.api_host, FD));
                    var kD
                  },
                  zD = ts(DD.session_recording.maskNetworkRequestFn);
                return zD && ts(DD.session_recording.maskCapturedNetworkRequestFn) ? Ks.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : zD && (DD.session_recording.maskCapturedNetworkRequestFn = JD => {
                  const FD = DD.session_recording.maskNetworkRequestFn({
                    url: JD.name
                  });
                  return !FD && JD.isInitial ? FD : kD(kD({}, JD), {}, {
                    name: null == FD ? void 0 : FD.url
                  })
                }), sD.maskRequestFn = ts(DD.session_recording.maskCapturedNetworkRequestFn) ? JD => {
                  var FD, kD;
                  const sD = pD(JD);
                  if (!sD) return;
                  const UD = sD.isInitial ? {
                      name: "",
                      entryType: sD.entryType,
                      startTime: sD.startTime,
                      duration: sD.duration,
                      endTime: sD.endTime,
                      timeOrigin: sD.timeOrigin,
                      timestamp: sD.timestamp,
                      isInitial: !0
                    } : void 0,
                    xD = null === (FD = (kD = DD.session_recording).maskCapturedNetworkRequestFn) || void 0 === FD ? void 0 : FD.call(kD, sD);
                  return Gs(xD) && UD ? (zU.add(UD), UD) : null != xD ? xD : void 0
                } : DD => function(DD) {
                  if (!ys(DD)) return DD.requestBody = pU(DD.requestBody, "Request"), DD.responseBody = pU(DD.responseBody, "Response"), DD
                }(pD(DD)), kD(kD(kD({}, FU), sD), {}, {
                  recordHeaders: UD,
                  recordBody: xD,
                  recordPerformance: dD,
                  recordInitialRequests: dD,
                  streamNetworkBody: !0 === DD.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Gj, DD)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Uu.info("NetworkCapture not started because we are on localhost.");
          return FD
        }
        pn(DD) {
          return this._instance.config.disable_capture_url_hashes ? qs(DD) : DD
        }
        mn(DD) {
          const JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? qs(DD) : this.pn(DD),
            FD = this._instance.config.mask_personal_data_properties ? [...bd, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(DD, JD) {
            if (!DD || !JD || !JD.length) return DD;
            const FD = DD.split("#"),
              kD = FD[1],
              sD = (FD[0] || "").split("?"),
              UD = sD[1],
              xD = sD[0],
              dD = (UD || "").split("&"),
              uD = [];
            for (let zD = 0; dD.length > zD; zD++) {
              const DD = dD[zD].split("=");
              zs(DD) && (JD.includes(DD[0]) ? uD.push(DD[0] + "=<masked>") : uD.push(dD[zD]))
            }
            let pD = xD;
            return null != UD && (pD += "?" + uD.join("&")), null != kD && (pD += "#" + kD), pD
          }(JD, FD))
        }
        gn(DD) {
          const JD = this._instance.config.session_recording;
          if (JD.maskCapturedNetworkRequestFn) {
            var FD;
            const kD = JD.maskCapturedNetworkRequestFn({
              name: DD
            });
            return null !== (FD = null == kD ? void 0 : kD.name) && void 0 !== FD ? FD : null == kD ? void 0 : kD.url
          }
          if (JD.maskNetworkRequestFn) {
            const FD = JD.maskNetworkRequestFn({
              url: DD
            });
            return null == FD ? void 0 : FD.url
          }
          return DD
        }
        yn(DD) {
          try {
            return DD.rrwebMethod(), !0
          } catch (JD) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: DD.enqueuedAt || Date.now(),
              attempt: DD.attempt + 1,
              rrwebMethod: DD.rrwebMethod
            }) : Uu.warn("could not emit queued rrweb event.", JD, DD), !1
          }
        }
        Vt(DD, JD) {
          return this.yn(du((() => pu().addCustomEvent(DD, JD))))
        }
        bn() {
          var DD;
          return this.ae && !0 === (null === (DD = this._instance.config.session_recording) || void 0 === DD ? void 0 : DD.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(DD) {
          if (!this.bn()) return !1;
          try {
            const JD = pu();
            return !!JD && (JD.addCustomEvent("$json_ld", DD), this.bn())
          } catch (DD) {
            return !1
          }
        }
        kn() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var JD;
            return null === (JD = this._n) || void 0 === JD ? void 0 : JD.scan(DD)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Ds) return;
            const DD = new URL(Ds.location.href),
              JD = this.mn(DD.origin + DD.pathname + DD.search);
            this.xn !== JD && (this.xn = JD, this.Vt("$url_changed", {
              href: JD
            }))
          } catch (DD) {}
        }
        Cn() {
          if (this.ce.length) {
            const DD = [...this.ce];
            this.ce = [], DD.forEach((DD => {
              Date.now() - DD.enqueuedAt > 2e3 || this.yn(DD)
            }))
          }
        }
        jt() {
          return this.yn(du((() => pu().takeFullSnapshot())))
        }
        get In() {
          var DD, JD, FD;
          if ((null === (DD = this.re) || void 0 === DD ? void 0 : DD.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var kD;
            const DD = null === (kD = this._instance.config.session_recording) || void 0 === kD ? void 0 : kD.trigger_pending_buffer_interval_millis;
            return Bs(DD) && Number.isFinite(DD) && DD >= 1e3 && 36e5 >= DD ? DD : 6e4
          }
          return null !== (JD = null === (FD = this._instance.config.session_recording) || void 0 === FD ? void 0 : FD.full_snapshot_interval_millis) && void 0 !== JD ? JD : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const DD = this.In;
          DD && (this.Tn = setInterval((() => {
            this.jt()
          }), DD))
        }
        Bt(DD) {
          "event" === DD && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var DD;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (DD = this._n) || void 0 === DD || DD.scan(), clearInterval(this.Tn), Uu.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var DD;
          this.Y.urlBlocked && (null === (DD = this._n) || void 0 === DD || DD.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Uu.info("recording resumed"))
        }
        $n(DD, JD) {
          var FD;
          if ("event" === DD && this.Rn(), !this.ue && (null === (FD = this.re) || void 0 === FD ? void 0 : FD.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var kD, sD;
              const FD = "url" === DD ? vU : PU;
              null === (kD = this._instance.persistence) || void 0 === kD || kD.register({
                [FD]: this.sessionId
              }), null === (sD = this.re) || void 0 === sD || sD.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(DD + "_trigger_matched", {
                ["url" === DD ? "matchedUrl" : "matchedEvent"]: JD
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
          const DD = this._instance.get_property("$session_recording_remote_config");
          if (!DD) return;
          let JD;
          try {
            JD = es(DD) ? DD : JSON.parse(DD)
          } catch (DD) {
            return void Uu.warn("persisted remote config for session recording is invalid and will be ignored", DD)
          }
          if (!this.isStarted && !this.Ue) {
            var FD;
            const kD = null !== (FD = JD.cache_timestamp) && void 0 !== FD ? FD : Date.now();
            if (Date.now() - kD > 36e5) return void Uu.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: kD,
              persistedConfig: DD
            })
          }
          return JD
        }
        On(DD, JD, FD) {
          this._instance.get_property(DD) && (JD(), FD())
        }
        start(DD) {
          var JD, FD;
          const kD = this.ne;
          if (!kD) return void Uu.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const DD = !1 !== this.de && !this.we;
            this.Ke(DD ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = DD, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: sD,
            windowId: UD,
            sessionStartTimestamp: xD
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = sD, this.je = UD, this._sessionStartTimestamp = xD, this.Ln(), null === (JD = this._instance.persistence) || void 0 === JD || JD.unregister("$debug_first_full_snapshot_timestamp"), (null == kD ? void 0 : kD.endpoint) && (this.oe = null == kD ? void 0 : kD.endpoint), this.re = 2 === (null == kD ? void 0 : kD.version) && (null == kD ? void 0 : kD.triggerGroups) && kD.triggerGroups.length > 0 ? new Vd(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Zd(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(kD), null === (FD = this.Wt) || void 0 === FD || FD.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((DD, JD) => this.$n(DD, JD))), this.On(aU, (() => {
            this.overrideSampling()
          }), (() => {
            var DD;
            return null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.unregister(aU)
          })), this.On(RU, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var DD;
            return null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.unregister(RU)
          })), this.On(oU, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var DD;
            return null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.unregister(oU)
          })), this.On(HU, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var DD;
            return null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.unregister(HU)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Ms(Ds, "beforeunload", this.Ze), Ms(Ds, "pagehide", this.en), Ms(Ds, "offline", this.nn), Ms(Ds, "online", this.rn), Ms(ks, "visibilitychange", this.sn), !this.De && ts(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && ts(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((DD, JD, FD) => {
              var kD;
              null === (kD = this.Ne) || void 0 === kD || kD.call(this), this.Ne = void 0, this.qe(DD, JD, FD)
            }))
          })) : ts(this.Yt.on) || Uu.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Gs(this.Le) && (this.Le = this._instance.on("eventCaptured", (DD => {
            try {
              if ("$pageview" === DD.event) {
                const JD = (null == DD ? void 0 : DD.properties.$current_url) ? this.mn(DD.properties.$current_url) : "";
                if (!JD) return;
                this.Vt("$pageview", {
                  href: JD
                })
              }
            } catch (DD) {
              Uu.error("Could not add $pageview to rrweb session", DD)
            }
          }))), "active" === this.status && this.qt(DD || "recording_initialized"))
        }
        Fn() {
          var DD, JD, FD, kD, sD, UD;
          null == Ds || Ds.removeEventListener("beforeunload", this.Ze), null == Ds || Ds.removeEventListener("pagehide", this.en), null == Ds || Ds.removeEventListener("offline", this.nn), null == Ds || Ds.removeEventListener("online", this.rn), null == ks || ks.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (DD = this.Le) || void 0 === DD || DD.call(this), this.Le = void 0, null === (JD = this.Wt) || void 0 === JD || JD.call(this), this.Wt = void 0, null === (FD = this.De) || void 0 === FD || FD.call(this), this.De = void 0, null === (kD = this.Fe) || void 0 === kD || kD.call(this), this.Fe = void 0, null === (sD = this.Ne) || void 0 === sD || sD.call(this), this.Ne = void 0, null === (UD = this.re) || void 0 === UD || UD.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var DD, JD;
          null === (DD = this.Bn) || void 0 === DD || DD.stop(), this.ce = [], null === (JD = this._n) || void 0 === JD || JD.stop(), this._n = void 0, this.ae = !1;
          try {
            var FD;
            null === (FD = this.se) || void 0 === FD || FD.call(this)
          } catch (DD) {
            Uu.warn("could not stop rrweb", DD)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const DD = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            DD === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Uu.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Uu.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Uu.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(DD) {
          this.Ue = !0, this.le = Date.now();
          try {
            var JD, FD;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (JD = uu()) || void 0 === JD || null === (FD = JD.resetSnapshotCostState) || void 0 === FD || FD.call(JD), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(DD ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(DD) {
          let {
            preserveLogDedup: JD = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !ys(DD), this.Hn = DD, ys(DD)) return void(JD || (this.Vn = void 0));
          if (this.Ue) return;
          const FD = `${this.sessionId}:${DD}`;
          FD !== this.Vn && (this.Vn = FD, Uu.info(`holding buffer: ${DD}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: DD = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, DD && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Uu.info("discarded")
        }
        Qn(DD, JD, FD, kD, sD) {
          if (-1 === FD) return this.me += 1, void Uu.warn("could not stringify event - dropping it to keep the rest of the recording");
          const UD = {
            $snapshot_bytes: FD,
            $snapshot_data: JD,
            $session_id: kD,
            $window_id: sD
          };
          "disabled" !== this.status ? (this.Zn(DD, kD), this.Jn(UD)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (DD) {
            this.Se || (this.Se = !0, Uu.error("could not track full snapshot cost", DD))
          }
        }
        Xn() {
          var DD, JD;
          const FD = null === (DD = uu()) || void 0 === DD || null === (JD = DD.getLastSnapshotCost) || void 0 === JD ? void 0 : JD.call(DD);
          FD && FD !== this.Wn && (this.Wn = FD, 500 > FD.durationMs || Uu.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(FD.durationMs),
            stylesheetMs: Math.round(FD.stylesheetMs),
            nodeCount: FD.nodeCount,
            cssRuleCount: FD.cssRuleCount,
            nonDeferrableCssRuleCount: FD.nonDeferrableCssRuleCount,
            deferredStylesheetCount: FD.deferredStylesheetCount
          }))
        }
        Zn(DD, JD) {
          2 !== DD.type ? 3 === DD.type && (ys(this.Te) || this.Te === JD || this.Re === JD || (this.Re = JD, Uu.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: JD
          }), this.jt())) : this.Te = JD
        }
        Yn(DD) {
          DD.counted && DD.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), DD.counted = !1, this.Ae = this.Ae.filter((JD => JD !== DD))
        }
        ti(DD, JD, FD) {
          DD.processed || DD.generation !== this.Oe || (DD.processed = !0, this.Qn(DD.event, JD, FD, DD.targetSessionId, DD.targetWindowId))
        }
        ei(DD) {
          try {
            let JD, FD = DD.event;
            if (DD.compressionEnabled) try {
              ({
                event: FD,
                size: JD
              } = cu(DD.event))
            } catch (DD) {
              Uu.warn("could not process queued compression event - will use uncompressed event", DD)
            }
            ys(JD) && (JD = Tx(DD.event));
            try {
              this.ti(DD, FD, JD)
            } catch (DD) {
              Uu.warn("could not capture queued compression event", DD)
            }
          } finally {
            this.Yn(DD)
          }
        }
        Xe() {
          [...this.Ae].forEach((DD => {
            try {
              this.ei(DD)
            } catch (DD) {
              Uu.warn("could not drain queued compression event", DD)
            }
          }))
        }
        ni(DD, JD, FD, kD) {
          var sD = this;
          const xD = {
            event: DD,
            compressionEnabled: JD,
            targetSessionId: FD,
            targetWindowId: kD,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(xD), this.$e += 1;
          const dD = (uD = UD((function*() {
            try {
              if (xD.processed) return;
              let FD, kD;
              try {
                const sD = JD ? fu(DD) ? yield function(DD) {
                  return Cu.apply(this, arguments)
                }(DD): cu(DD): {
                  event: DD,
                  size: Tx(DD)
                };
                FD = sD.event, kD = sD.size
              } catch (JD) {
                Uu.warn("could not process queued compression event - will use uncompressed event", JD), FD = DD, kD = Tx(DD)
              }
              sD.ti(xD, FD, kD)
            } finally {
              sD.Yn(xD)
            }
          })), function() {
            return uD.apply(this, arguments)
          });
          var uD;
          this.jn = this.jn ? this.jn.catch((() => {})).then(dD) : dD()
        }
        onRRwebEmit(DD) {
          var JD, FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !DD || !es(DD)) return;
          if (4 === DD.type) {
            const JD = this.mn(DD.data.href);
            if (this.xn = JD, !JD) return;
            DD.data.href = JD
          } else this.Sn();
          if (null === (JD = this.re) || void 0 === JD || JD.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((DD, JD) => this.$n(DD, JD))), this.Y.urlBlocked && (5 !== (zD = DD).type || "recording paused" !== zD.data.tag)) return;
          2 === DD.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (jD = this.Bn) || void 0 === jD || jD.reset(), null === (tD = this._instance.persistence) || void 0 === tD || tD.register_once({
            $debug_first_full_snapshot_timestamp: DD.timestamp
          }, void 0));
          const eD = 2 === DD.type && (null === (FD = this.re) || void 0 === FD ? void 0 : FD.hasPendingTriggers(this.sessionId));
          eD && this.ii();
          const yD = this.Bn ? this.Bn.throttleMutations(DD) : DD;
          if (!yD) return void(!0 === this.de && this.he++);
          const hD = function(DD) {
              const JD = DD;
              if (JD && es(JD) && 6 === JD.type && es(JD.data) && "rrweb/console@1" === JD.data.plugin) {
                JD.data.payload.payload.length > 10 && (JD.data.payload.payload = JD.data.payload.payload.slice(0, 10), JD.data.payload.payload.push("...[truncated]"));
                const FD = [];
                for (let DD = 0; JD.data.payload.payload.length > DD; DD++) FD.push(JD.data.payload.payload[DD] && JD.data.payload.payload[DD].length > 2e3 ? JD.data.payload.payload[DD].slice(0, 2e3) + "...[truncated]" : JD.data.payload.payload[DD]);
                return JD.data.payload.payload = FD, DD
              }
              return DD
            }(yD),
            rD = function(DD) {
              return bu(DD) ? DD.data.payload : null
            }(hD),
            GD = function(DD) {
              return Tu(DD) ? DD.data.payload : null
            }(hD),
            BD = function(DD) {
              return Vu(DD) ? DD.data.payload : null
            }(hD);
          rD || GD ? (null == rD ? void 0 : rD.lastActivityTimestamp) && (hD.timestamp = rD.lastActivityTimestamp) : (null == BD ? void 0 : BD.sessionId) || this.ri(hD);
          const LD = null !== (kD = null !== (sD = null !== (UD = null == rD ? void 0 : rD.currentSessionId) && void 0 !== UD ? UD : null == GD ? void 0 : GD.nextSessionId) && void 0 !== sD ? sD : null == BD ? void 0 : BD.sessionId) && void 0 !== kD ? kD : this.Xt,
            SD = null !== (xD = null !== (dD = null !== (uD = null == rD ? void 0 : rD.currentWindowId) && void 0 !== uD ? uD : null == GD ? void 0 : GD.nextWindowId) && void 0 !== dD ? dD : null == BD ? void 0 : BD.windowId) && void 0 !== xD ? xD : this.je;
          if (!0 === this.de && ! function(DD) {
              return Vu(DD) || bu(DD) || Tu(DD)
            }(hD)) return void(function(DD) {
            return 2 === DD.type || 4 === DD.type || 3 === DD.type && 9 !== DD.data.source
          }(hD) && this.he++);
          2 === hD.type && (this.he = 0), BD && (hD.timestamp = BD.lastActivityTimestamp + BD.threshold);
          const fD = this.ae;
          this.ae = !0, eD ? this.kn(!0) : fD || this.kn();
          const nD = null === (pD = this._instance.config.session_recording.compress_events) || void 0 === pD || pD;
          if (5 === hD.type && "$json_ld" === hD.data.tag) {
            let JD;
            try {
              JD = Ds ? this.mn(Ds.location.href) : void 0
            } catch (DD) {}
            hD.data.href = JD
          }
          if (this.$e > 0 || nD && fu(hD)) return void this.ni(hD, nD, LD, SD);
          const {
            event: qD,
            size: ID
          } = nD ? cu(hD) : {
            event: hD,
            size: Tx(hD)
          };
          this.Qn(hD, qD, ID, LD, SD)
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
          }) : xx
        }
        log(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var FD;
          null === (FD = this._instance.sessionRecording) || void 0 === FD || FD.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: JD,
                trace: [],
                payload: [JSON.stringify(DD)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var DD;
          null === (DD = this._instance.persistence) || void 0 === DD || DD.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(DD) {
          this.$n(DD), this.Rn()
        }
        oi() {
          try {
            var DD;
            const JD = null == Ds || null === (DD = Ds.location) || void 0 === DD ? void 0 : DD.href;
            if (!JD) return;
            const FD = this.mn(JD);
            if (!FD) return;
            return new URL(FD).hostname || void 0
          } catch (DD) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((DD => 5 === (null == DD ? void 0 : DD.type) && !bu(DD) && !Tu(DD)))
        }
        li() {
          var DD, JD;
          return null !== (DD = null === (JD = this.re) || void 0 === JD ? void 0 : JD.getPendingTriggerConditions(this.sessionId)) && void 0 !== DD ? DD : []
        }
        ui(DD) {
          if ("buffering" !== DD) return ys(this.ci) || this._instance.register_for_session({
            [AU]: []
          }), void(this.ci = void 0);
          const JD = this.li();
          if (0 === JD.length) return ys(this.ci) || this._instance.register_for_session({
            [AU]: []
          }), void(this.ci = void 0);
          const FD = JD.join(", "),
            kD = `${this.sessionId}:${FD}`;
          kD !== this.ci && (this.ci = kD, this._instance.register_for_session({
            [AU]: JD
          }), Uu.info(`buffering: ${FD}`))
        }
        di() {
          var DD;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.hi) && hd.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, hd.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const DD = hd.Dt(this.an);
          hd.Pt(this.an), es(DD) && zs(DD.data) && 0 !== DD.data.length && zs(DD.sizes) && DD.sizes.length === DD.data.length && Bs(DD.size) && DD.sessionId === this.Xt && DD.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = DD))
        }
        Ye() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var JD;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (DD && this.fi(), this.Rt);
          const FD = this.Rt;
          null === (JD = this.re) || void 0 === JD || JD.ensureSamplingDecision(this.sessionId);
          const sD = this.Ge(),
            UD = this.status;
          if (this.ui(UD), "buffering" === UD || "paused" === UD || "disabled" === UD || sD) return !DD || "active" !== UD && "sampled" !== UD || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== FD) return this.Rt;
          if (FD.data.length > 0) {
            var xD;
            const DD = this.oi();
            mx(FD).forEach((JD => {
              try {
                var FD;
                null === (FD = this.Be) || void 0 === FD || FD.trackSize(JD.sessionId, JD.size), this.mi(kD(kD(kD(kD({
                  $snapshot_bytes: JD.size,
                  $snapshot_data: JD.data,
                  $session_id: JD.sessionId,
                  $window_id: JD.windowId,
                  $lib: rd.LIB_NAME,
                  $lib_version: rd.LIB_VERSION,
                  $snapshot_host: DD
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (DD) {
                Uu.warn("could not capture snapshot chunk - skipping it", DD)
              }
            })), ys(this.pi) || (hd.Pt(this.an), this.pi = void 0), null === (xD = this.re) || void 0 === xD || xD.onFlushComplete()
          }
          return this.tn()
        }
        Jn(DD) {
          var JD;
          const FD = 2 + ((null === (JD = this.Rt) || void 0 === JD ? void 0 : JD.data.length) || 0),
            kD = DD.$session_id,
            sD = this.Rt.sessionId !== kD;
          if (sD || !0 !== this.de && !this.ge && this.Rt.size + DD.$snapshot_bytes + FD > 943718.4) {
            const JD = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== JD) return;
            sD && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = kD, this.Rt.windowId = DD.$window_id
          }
          this.ge && (this.be || this.Rt.size + DD.$snapshot_bytes + FD > 943718.4) ? this.be = !0 : (this.Rt.size += DD.$snapshot_bytes, this.Rt.data.push(DD.$snapshot_data), this.Rt.sizes.push(DD.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(DD) {
          this._instance.capture("$snapshot", DD, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var DD, JD;
          const FD = null === (DD = this.Rt) || void 0 === DD ? void 0 : DD.data[(null === (JD = this.Rt) || void 0 === JD ? void 0 : JD.data.length) - 1];
          return FD ? FD.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let DD = -1;
          for (let JD = this.Rt.data.length - 1; JD >= 0; JD--)
            if (4 === this.Rt.data[JD].type) {
              DD = JD;
              break
            } return 0 > DD ? this.tn() : (this.Rt.data = this.Rt.data.slice(DD), this.Rt.sizes = this.Rt.sizes.slice(DD), this.Rt.size = this.Rt.sizes.reduce(((DD, JD) => DD + JD), 0), this.Rt)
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
        qt(DD, JD) {
          this._instance.register_for_session({
            [Ux]: DD
          }), Uu.info(DD.replace("_", " "), JD), "session_id_changed" !== DD && this.Vt("$recording_started", kD({
            reason: DD
          }, JD))
        }
        gi(DD) {
          var JD;
          return 3 === DD.type && -1 !== xu.indexOf(null === (JD = DD.data) || void 0 === JD ? void 0 : JD.source)
        }
        ri(DD) {
          const JD = this.gi(DD);
          JD || !0 === this.de || DD.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: DD.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: FD,
            sessionId: kD
          } = this.Yt.checkAndGetSessionAndWindowId(!JD, DD.timestamp);
          let sD = !1;
          if (JD && (this.le = DD.timestamp, this.de)) {
            const JD = "unknown" === this.de;
            this.de = !1, JD || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: DD.type
            }), sD = !0)
          }
          const UD = this.Xt !== kD,
            xD = this.je !== FD;
          if (this.je = FD, this.Xt = kD, UD || xD) {
            const DD = UD && !1 !== this.de;
            DD && (this.de = "unknown"), this.He(DD)
          } else if (JD && this.Rn(), sD) {
            var dD;
            const DD = ["sampled", "active"].includes(this.status) || (null === (dD = this.re) || void 0 === dD ? void 0 : dD.hasPendingTriggers(this.sessionId));
            this.he > 0 && DD && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var DD;
          null === (DD = this.re) || void 0 === DD || DD.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var DD;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (DD = this.Be) || void 0 === DD ? void 0 : DD.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [kx]: this.yi,
            [sx]: this._e
          }
        }
        get yi() {
          var DD, JD, FD;
          return !!this.se && (null === (DD = null === (JD = pu()) || void 0 === JD || null === (FD = JD.isRecording) || void 0 === FD ? void 0 : FD.call(JD)) || void 0 === DD || DD)
        }
        Dn() {
          var DD;
          if (this.se) return;
          this._e = !0;
          const JD = {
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
            FD = this._instance.config.session_recording;
          for (const [zD, jD] of Object.entries(FD || {}))
            if (zD in JD)
              if ("maskInputOptions" === zD) JD.maskInputOptions = kD({
                password: !0
              }, jD);
              else if ("sampling" === zD) {
            const DD = null != jD ? jD : {},
              FD = {};
            ys(DD.mousemove) || (FD.mousemove = DD.mousemove), ys(DD.mouseInteraction) || (FD.mouseInteraction = DD.mouseInteraction), JD.sampling = FD
          } else JD[zD] = jD;
          var sD, UD, xD, dD;
          !0 === (null == FD ? void 0 : FD.captureJsonLd) && !0 !== JD.slimDOMOptions && "all" !== JD.slimDOMOptions && (JD.slimDOMOptions = kD(kD({}, JD.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (JD.recordCanvas = !0, JD.sampling = kD(kD({}, JD.sampling), {}, {
            canvas: this.dn.fps
          }), JD.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, JD.canvasResolutionScale = this.cn, JD.canvasMasking = {
            configured: () => {
              var DD;
              return ts(null === (DD = this._instance.config.session_recording) || void 0 === DD || null === (DD = DD.canvasCapture) || void 0 === DD ? void 0 : DD.maskRegionsFn)
            },
            regionsFn: DD => {
              var JD;
              const FD = null === (JD = this._instance.config.session_recording) || void 0 === JD || null === (JD = JD.canvasCapture) || void 0 === JD ? void 0 : JD.maskRegionsFn;
              if (ts(FD)) try {
                var kD;
                return null !== (kD = FD(DD)) && void 0 !== kD ? kD : null
              } catch (DD) {
                return this.Ie || (this.Ie = !0, Uu.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", DD)), null
              }
            }
          }), this.ln && (JD.maskAllInputs = null === (sD = this.ln.maskAllInputs) || void 0 === sD || sD, JD.maskTextSelector = null !== (UD = this.ln.maskTextSelector) && void 0 !== UD ? UD : void 0, JD.blockSelector = null !== (xD = this.ln.blockSelector) && void 0 !== xD ? xD : void 0, JD.maskAllElementAttributes = null !== (dD = this.ln.maskAllElementAttributes) && void 0 !== dD && dD), JD.maskAllElementAttributes && JD.maskAttributeFn && (JD.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Uu.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const uD = pu();
          if (!uD) return void Uu.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (DD = this.Bn) && void 0 !== DD ? DD : new ed(uD, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (DD, JD) => {
              const FD = `Too many mutations on node '${DD}'. Rate limiting. This could be due to SVG animations or something similar`;
              Uu.info(FD, {
                node: JD
              }), this.log("[SessionRecording] " + FD, "warn")
            },
            onDroppedAttributeMutations: DD => this.fe += DD,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: DD => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += DD
            },
            requestFullSnapshot: () => this.jt()
          });
          const pD = this.vn();
          if (this.se = uD(kD(kD({
              emit: DD => {
                this.onRRwebEmit(DD)
              },
              plugins: pD,
              errorHandler: (DD, JD) => "rrweb" === JD && (this.Me || (this.Me = !0, Uu.error("rrweb internal error - recording will continue but may be incomplete", DD)), !0)
            }, JD), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Uu.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == FD ? void 0 : FD.captureJsonLd) && ks && (null == Ds ? void 0 : Ds.MutationObserver) && !this._n && (this._n = function(DD, JD, FD) {
            const kD = new WeakMap,
              sD = FD.getCaptureState || (() => !0);
            let UD = Td;
            const xD = function(DD, JD) {
                const FD = JD.attributeFilter;
                return JD.maskAllElementAttributes || JD.maskAttributeFn || (null == FD ? void 0 : FD.length) && !FD.includes("id") ? Ed : FD => {
                  const kD = DD.getElementById(FD);
                  return !!kD && "SCRIPT" !== kD.nodeName && (!JD.isRecordedElement || JD.isRecordedElement(kD)) && !Fu(kD, JD.blockClass, JD.blockSelector)
                }
              }(DD, FD),
              dD = JD => {
                try {
                  const dD = sD();
                  if (!UD || !1 === dD || !JD.isConnected || JD.ownerDocument !== DD || function(DD, JD) {
                      return Fu(DD, JD.blockClass, JD.blockSelector) || Fu(DD, JD.maskTextClass, JD.maskTextSelector)
                    }(JD, FD)) return;
                  const uD = function(DD) {
                    let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ed,
                      FD = arguments.length > 2 ? arguments[2] : void 0;
                    if (!DD || DD.length > Td) return null;
                    try {
                      const kD = JSON.parse(DD),
                        sD = {
                          maskUrl: FD,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        UD = zs(kD) ? kD.map((DD => Ad(DD, JD, sD))) : Ad(kD, JD, sD);
                      if (sD.exceeded || rs(UD) || zs(UD) && (!UD.length || UD.some(rs))) return null;
                      const xD = JSON.stringify(UD);
                      return xD.length > 2e4 ? null : [UD, xD]
                    } catch (DD) {
                      return null
                    }
                  }(JD.text, xD, FD.maskUrl);
                  if (!uD) return void kD.delete(JD);
                  const [pD, zD] = uD;
                  if (rs(dD)) return void kD.set(JD, zD);
                  if (kD.get(JD) !== zD) {
                    if (zD.length > UD) return void(UD = 0);
                    FD.emit(pD) && (kD.set(JD, zD), UD -= zD.length)
                  }
                } catch (DD) {
                  return
                }
              };
            try {
              const FD = new JD((DD => {
                try {
                  if (!UD || !1 === sD()) return;
                  const JD = DD => {
                    for (const JD of ku(DD)) dD(JD)
                  };
                  for (const FD of DD)
                    if ("childList" === FD.type) Du(FD.target) && dD(FD.target), FD.addedNodes.forEach(JD);
                    else if ("characterData" === FD.type) {
                    const DD = FD.target.parentNode;
                    DD && Du(DD) && dD(DD)
                  } else "attributes" === FD.type && Du(FD.target) && dD(FD.target)
                } catch (DD) {
                  return
                }
              }));
              return FD.observe(DD, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let JD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  UD && !1 !== sD() && ku(DD.documentElement).forEach((DD => {
                    JD && kD.delete(DD), dD(DD)
                  }))
                },
                stop: () => FD.disconnect()
              }
            } catch (DD) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(ks, Ds.MutationObserver, {
            maskUrl: DD => this.mn(DD),
            attributeFilter: JD.attributeFilter,
            blockClass: JD.blockClass,
            blockSelector: JD.blockSelector,
            isRecordedElement: DD => uD.mirror.getId(DD) > 0,
            maskAllElementAttributes: JD.maskAllElementAttributes,
            maskAttributeFn: JD.maskAttributeFn,
            maskTextClass: JD.maskTextClass,
            maskTextSelector: JD.maskTextSelector,
            getCaptureState: () => {
              var DD;
              return !0 !== (null === (DD = this._instance.config.session_recording) || void 0 === DD ? void 0 : DD.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: DD => this.wn(DD)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Ls(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: JD,
            activePlugins: pD.map((DD => null == DD ? void 0 : DD.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(DD, JD) {
          return this.Vt(DD, JD)
        }
      };
      xs.__PosthogExtensions__ = xs.__PosthogExtensions__ || {}, xs.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: DD => ({
          name: "rrweb/console@1",
          observer: Ak,
          options: DD
        }),
        getRecordNetworkPlugin: DD => ({
          name: "rrweb/network@1",
          observer: NU,
          options: DD
        })
      }, xs.__PosthogExtensions__.rrweb = {
        record: Ek,
        version: "v2",
        wasMaxDepthReached: () => JF,
        resetMaxDepthState() {
          JF = !1, DF = !1
        },
        getLastSnapshotCost: () => aD,
        getMutationCost: () => kD({}, vD),
        getDeferredStylesheetStats: () => kD({}, PD),
        getDiscardedDurationSamples: () => TD,
        getObserverInitFailures: () => QF.size ? Array.from(QF) : void 0,
        resetSnapshotCostState() {
          ED = 0, YD = 0, MD = 0, bD = 0, TD = 0, ND = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, aD = null, RD = null, HD = [], oD = 0, gD = 0, vD = {
            slowestBatchMs: 0
          }, PD = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, xs.__PosthogExtensions__.initSessionRecording = (DD, JD) => new iu(DD, JD)
    }()
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);