export const id = 64;
export const ids = [64];
export const modules = {
  42043: () => {
    ! function() {
      function CC(DC) {
        return (CC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
          return typeof CC
        } : function(CC) {
          return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
        })(DC)
      }

      function DC(DC, lC, oC) {
        return (lC = function(DC) {
          var lC = function(DC) {
            if ("object" != CC(DC) || !DC) return DC;
            var lC = DC[Symbol.toPrimitive];
            if (void 0 !== lC) {
              var oC = lC.call(DC, "string");
              if ("object" != CC(oC)) return oC;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(DC)
          }(DC);
          return "symbol" == CC(lC) ? lC : lC + ""
        }(lC)) in DC ? Object.defineProperty(DC, lC, {
          value: oC,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : DC[lC] = oC, DC
      }

      function lC(CC, DC) {
        var lC = Object.keys(CC);
        if (Object.getOwnPropertySymbols) {
          var oC = Object.getOwnPropertySymbols(CC);
          DC && (oC = oC.filter((function(DC) {
            return Object.getOwnPropertyDescriptor(CC, DC).enumerable
          }))), lC.push.apply(lC, oC)
        }
        return lC
      }

      function oC(CC) {
        for (var oC = 1; arguments.length > oC; oC++) {
          var aC = null != arguments[oC] ? arguments[oC] : {};
          oC % 2 ? lC(Object(aC), !0).forEach((function(lC) {
            DC(CC, lC, aC[lC])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(aC)) : lC(Object(aC)).forEach((function(DC) {
            Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(aC, DC))
          }))
        }
        return CC
      }

      function aC(CC, DC, lC, oC, aC, PC, AC) {
        try {
          var KC = CC[PC](AC),
            LC = KC.value
        } catch (CC) {
          return void lC(CC)
        }
        KC.done ? DC(LC) : Promise.resolve(LC).then(oC, aC)
      }

      function PC(CC) {
        return function() {
          var DC = this,
            lC = arguments;
          return new Promise((function(oC, PC) {
            var AC = CC.apply(DC, lC);

            function KC(CC) {
              aC(AC, oC, PC, KC, LC, "next", CC)
            }

            function LC(CC) {
              aC(AC, oC, PC, KC, LC, "throw", CC)
            }
            KC(void 0)
          }))
        }
      }
      const AC = ["type"];
      var KC = function(CC) {
          return CC[CC.DomContentLoaded = 0] = "DomContentLoaded", CC[CC.Load = 1] = "Load", CC[CC.FullSnapshot = 2] = "FullSnapshot", CC[CC.IncrementalSnapshot = 3] = "IncrementalSnapshot", CC[CC.Meta = 4] = "Meta", CC[CC.Custom = 5] = "Custom", CC[CC.Plugin = 6] = "Plugin", CC
        }({}),
        LC = function(CC) {
          return CC[CC.Mutation = 0] = "Mutation", CC[CC.MouseMove = 1] = "MouseMove", CC[CC.MouseInteraction = 2] = "MouseInteraction", CC[CC.Scroll = 3] = "Scroll", CC[CC.ViewportResize = 4] = "ViewportResize", CC[CC.Input = 5] = "Input", CC[CC.TouchMove = 6] = "TouchMove", CC[CC.MediaInteraction = 7] = "MediaInteraction", CC[CC.StyleSheetRule = 8] = "StyleSheetRule", CC[CC.CanvasMutation = 9] = "CanvasMutation", CC[CC.Font = 10] = "Font", CC[CC.Log = 11] = "Log", CC[CC.Drag = 12] = "Drag", CC[CC.StyleDeclaration = 13] = "StyleDeclaration", CC[CC.Selection = 14] = "Selection", CC[CC.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", CC[CC.CustomElement = 16] = "CustomElement", CC
        }({}),
        vC = function(CC) {
          return CC[CC.MouseUp = 0] = "MouseUp", CC[CC.MouseDown = 1] = "MouseDown", CC[CC.Click = 2] = "Click", CC[CC.ContextMenu = 3] = "ContextMenu", CC[CC.DblClick = 4] = "DblClick", CC[CC.Focus = 5] = "Focus", CC[CC.Blur = 6] = "Blur", CC[CC.TouchStart = 7] = "TouchStart", CC[CC.TouchMove_Departed = 8] = "TouchMove_Departed", CC[CC.TouchEnd = 9] = "TouchEnd", CC[CC.TouchCancel = 10] = "TouchCancel", CC
        }({}),
        bC = function(CC) {
          return CC[CC.Mouse = 0] = "Mouse", CC[CC.Pen = 1] = "Pen", CC[CC.Touch = 2] = "Touch", CC
        }({}),
        cC = function(CC) {
          return CC[CC["2D"] = 0] = "2D", CC[CC.WebGL = 1] = "WebGL", CC[CC.WebGL2 = 2] = "WebGL2", CC
        }({}),
        hC = function(CC) {
          return CC[CC.Play = 0] = "Play", CC[CC.Pause = 1] = "Pause", CC[CC.Seeked = 2] = "Seeked", CC[CC.VolumeChange = 3] = "VolumeChange", CC[CC.RateChange = 4] = "RateChange", CC
        }({}),
        kC = function(CC) {
          return CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC
        }({});

      function QC(CC, DC) {
        return -1 !== CC.indexOf(DC)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var rC = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${rC.source}`, "i"), new RegExp(rC.source, "gi"), "0".repeat(32), "0".repeat(16);
      var yC = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        iC = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        XC = {};

      function RC(CC) {
        if (XC[CC]) return XC[CC];
        const DC = function(CC) {
            var DC, lC;
            const oC = null === (DC = globalThis) || void 0 === DC || null === (DC = DC.Zone) || void 0 === DC || null === (lC = DC.__symbol__) || void 0 === lC ? void 0 : lC.call(DC, CC);
            return oC && globalThis[oC] ? globalThis[oC] : void 0
          }(CC) || globalThis[CC],
          lC = DC.prototype,
          oC = CC in yC ? yC[CC] : void 0,
          aC = Boolean(oC && oC.every((CC => {
            var DC;
            return Boolean(null === (DC = Object.getOwnPropertyDescriptor(lC, CC)) || void 0 === DC || null === (DC = DC.get) || void 0 === DC ? void 0 : DC.toString().includes("[native code]"))
          }))),
          PC = CC in iC ? iC[CC] : void 0,
          AC = Boolean(PC && PC.every((CC => {
            var DC;
            return "function" == typeof lC[CC] && (null === (DC = lC[CC]) || void 0 === DC ? void 0 : DC.toString().includes("[native code]"))
          })));
        if (aC && AC) return XC[CC] = DC.prototype, DC.prototype;
        const KC = document.createElement("iframe");
        KC.style.display = "none";
        let LC = !1;
        try {
          document.body.appendChild(KC);
          const oC = KC.contentWindow;
          if (!oC) return DC.prototype;
          const aC = oC[CC].prototype;
          return aC ? (QC(vC = navigator.userAgent, "AppleWebKit") && !QC(vC, "Chrome") && (KC.classList.add("rr-block", "ph-no-capture"), KC.setAttribute("__rrwebUntaintedPrototype", CC), LC = !0), XC[CC] = aC) : lC
        } catch (CC) {
          return lC
        } finally {
          !LC && KC.parentNode && document.body.removeChild(KC)
        }
        var vC
      }
      var EC = Object.create(null);

      function xC(CC, DC, lC) {
        var oC;
        const aC = EC[CC],
          PC = aC[lC];
        if (PC) return PC.call(DC);
        const AC = RC(CC),
          KC = null === (oC = Object.getOwnPropertyDescriptor(AC, lC)) || void 0 === oC ? void 0 : oC.get;
        return KC ? (aC[lC] = KC, KC.call(DC)) : DC[lC]
      }
      EC.Node = Object.create(null), EC.ShadowRoot = Object.create(null), EC.MutationObserver = Object.create(null), EC.Element = Object.create(null);
      var nC, wC = {};

      function uC(CC, DC, lC) {
        const oC = `${CC}.${String(lC)}`;
        if (wC[oC]) return wC[oC].bind(DC);
        const aC = RC(CC)[lC];
        return "function" != typeof aC ? DC[lC] : (wC[oC] = aC, aC.bind(DC))
      }

      function jC() {
        return RC("MutationObserver").constructor
      }

      function SC(CC, DC, lC) {
        try {
          if (!(DC in CC)) return () => {};
          const oC = CC[DC],
            aC = {
              next: oC
            },
            PC = lC((function() {
              for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
              return aC.next.apply(this, DC)
            }));
          return "function" == typeof PC && (PC.prototype = PC.prototype || {}, Object.defineProperties(PC, {
            __rrweb_original__: {
              enumerable: !1,
              value: oC
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: aC
            }
          })), CC[DC] = PC, () => {
            if (CC[DC] === PC) return void(CC[DC] = aC.next);
            const lC = CC => {
              var DC;
              return "function" == typeof CC ? null !== (DC = CC.__rrweb_layer__) && void 0 !== DC ? DC : CC.__posthog_layer__ : void 0
            };
            let oC = CC[DC],
              AC = lC(oC);
            for (; AC;) {
              if (AC.next === PC) return void(AC.next = aC.next);
              oC = AC.next, AC = lC(oC)
            }
          }
        } catch (CC) {
          return () => {}
        }
      }
      var BC = {
        childNodes: CC => xC("Node", CC, "childNodes"),
        parentNode: CC => xC("Node", CC, "parentNode"),
        parentElement: CC => xC("Node", CC, "parentElement"),
        textContent: CC => xC("Node", CC, "textContent"),
        isConnected(CC) {
          if (void 0 === nC) {
            var DC;
            const CC = null === (DC = Object.getOwnPropertyDescriptor(RC("Node"), "isConnected")) || void 0 === DC ? void 0 : DC.get;
            nC = (null == CC ? void 0 : CC.toString().includes("[native code]")) ? CC : null
          }
          return null == nC ? void 0 : nC.call(CC)
        },
        contains: (CC, DC) => uC("Node", CC, "contains")(DC),
        getRootNode: CC => uC("Node", CC, "getRootNode")(),
        host: CC => CC && "host" in CC ? xC("ShadowRoot", CC, "host") : null,
        styleSheets: CC => CC.styleSheets,
        shadowRoot: CC => CC && "shadowRoot" in CC ? xC("Element", CC, "shadowRoot") : null,
        querySelector: (CC, DC) => uC("Element", CC, "querySelector")(DC),
        querySelectorAll: (CC, DC) => uC("Element", CC, "querySelectorAll")(DC),
        mutationObserver: jC,
        patch: SC
      };

      function sC() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (CC) {}
        return Date.now()
      }
      var ZC = 0,
        UC = 0;

      function TC() {
        ZC += 1
      }

      function dC() {
        return ZC
      }

      function MC(CC, DC) {
        return (DC !== ZC || CC > 6e4) && (UC += 1, !0)
      }
      var IC = 0,
        eC = 0,
        qC = 0,
        tC = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        FC = null,
        JC = null,
        OC = [],
        VC = 0,
        HC = 0,
        WC = {
          slowestBatchMs: 0
        },
        mC = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function fC(CC) {
        var DC;
        (IC += 1) > 1 || (tC = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, OC = [], VC = 0, JC = (DC = CC) && DC > 0 ? DC : null, eC = sC(), qC = ZC)
      }

      function GC() {
        return 0 === IC ? FC || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (IC -= 1) > 0 ? tC : (tC.durationMs = sC() - eC, tC.deferredStylesheetCount = VC, mC.deferredCount += VC, JC = null, MC(tC.durationMs, qC) ? tC : FC = tC)
      }

      function gC(CC, DC, lC) {
        let oC = CC.length;
        if (lC >= 32) return oC;
        for (let aC = 0; CC.length > aC; aC++) {
          const PC = CC[aC];
          try {
            const CC = PC.cssRules;
            if (CC && CC.length) oC += gC(CC, DC, lC + 1);
            else if (DC && PC.styleSheet) {
              const CC = PC.styleSheet;
              if (!DC.has(CC)) {
                DC.add(CC);
                const aC = CC.rules || CC.cssRules;
                aC && (oC += gC(aC, DC, lC + 1))
              }
            }
          } catch (CC) {}
        }
        return oC
      }

      function zC(CC) {
        if (0 === IC) return;
        const DC = gC(CC, null, 0);
        tC.cssRuleCount += DC, HC > 0 && (tC.nonDeferrableCssRuleCount += DC)
      }

      function YC(CC) {
        HC += 1;
        try {
          return CC()
        } finally {
          HC -= 1
        }
      }

      function NC(CC) {
        IC > 0 && (tC.stylesheetMs += CC)
      }

      function pC(CC) {
        if (0 === IC || null === JC) return !1;
        const DC = tC.cssRuleCount - tC.nonDeferrableCssRuleCount;
        return DC >= JC || DC + function(CC) {
          try {
            const DC = CC && (CC.rules || CC.cssRules);
            if (!DC) return 0;
            const lC = new WeakSet;
            return lC.add(CC), gC(DC, lC, 0)
          } catch (CC) {
            return 0
          }
        }(CC) > JC
      }

      function CD() {
        const CC = OC;
        return OC = [], CC
      }

      function DD() {
        mC.failedCount += 1
      }

      function lD(CC) {
        CC > 0 && (mC.abandonedCount += CC)
      }

      function oD(CC) {
        return oD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
          return typeof CC
        } : function(CC) {
          return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
        }, oD(CC)
      }

      function aD(CC, DC, lC) {
        return (DC = function(CC) {
          var DC = function(CC) {
            if ("object" != oD(CC) || !CC) return CC;
            var DC = CC[Symbol.toPrimitive];
            if (void 0 !== DC) {
              var lC = DC.call(CC, "string");
              if ("object" != oD(lC)) return lC;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(CC)
          }(CC);
          return "symbol" == oD(DC) ? DC : DC + ""
        }(DC)) in CC ? Object.defineProperty(CC, DC, {
          value: lC,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : CC[DC] = lC, CC
      }

      function PD(CC) {
        return CC.nodeType === CC.ELEMENT_NODE
      }

      function AD(CC) {
        const DC = CC && "host" in CC && "mode" in CC && BC.host(CC) || null;
        return Boolean(DC && "shadowRoot" in DC && BC.shadowRoot(DC) === CC)
      }

      function KD(CC) {
        return "[object ShadowRoot]" === {}.toString.call(CC)
      }

      function LD(CC) {
        return CC.includes(" background-clip: text;") && !CC.includes(" -webkit-background-clip: text;") && (CC = CC.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), CC
      }

      function vD(CC) {
        const {
          cssText: DC
        } = CC;
        if (3 > DC.split('"').length) return DC;
        const lC = ["@import", `url(${JSON.stringify(CC.href)})`];
        return "" === CC.layerName ? lC.push("layer") : CC.layerName && lC.push(`layer(${CC.layerName})`), CC.supportsText && lC.push(`supports(${CC.supportsText})`), CC.media.length && lC.push(CC.media.mediaText), lC.join(" ") + ";"
      }
      var bD = 0;

      function cD(CC) {
        const DC = 0 === bD,
          lC = DC ? sC() : 0;
        bD += 1;
        try {
          const DC = CC.rules || CC.cssRules;
          if (!DC) return null;
          zC(DC);
          let lC = CC.href;
          return !lC && CC.ownerNode && (lC = CC.ownerNode.baseURI), LD(Array.from(DC, (CC => hD(CC, lC))).join(""))
        } catch (CC) {
          return null
        } finally {
          bD -= 1, DC && NC(sC() - lC)
        }
      }

      function hD(CC, DC) {
        if (QD(CC)) {
          let DC;
          try {
            DC = cD(CC.styleSheet) || vD(CC)
          } catch (lC) {
            DC = CC.cssText
          }
          try {
            var lC;
            if (DC && (null === (lC = CC.styleSheet) || void 0 === lC ? void 0 : lC.href)) return ZD(DC, CC.styleSheet.href)
          } catch (CC) {}
          return DC
        } {
          let lC = CC.cssText;
          return rD(CC) && CC.selectorText.includes(":") && (lC = kD(lC)), DC ? ZD(lC, DC) : lC
        }
      }

      function kD(CC) {
        return CC.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function QD(CC) {
        return "styleSheet" in CC
      }

      function rD(CC) {
        return "selectorText" in CC
      }
      var yD = /^-?[A-Za-z_][\w-]*$/,
        iD = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var XD = class {
        constructor() {
          aD(this, "idNodeMap", new Map), aD(this, "nodeMetaMap", new WeakMap)
        }
        getId(CC) {
          var DC, lC;
          return CC && null !== (DC = null === (lC = this.getMeta(CC)) || void 0 === lC ? void 0 : lC.id) && void 0 !== DC ? DC : -1
        }
        naC(CC) {
          return this.idNodeMap.get(CC) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(CC) {
          return this.nodeMetaMap.get(CC) || null
        }
        removeNodeFromMap(CC) {
          const DC = this.getId(CC);
          if (this.idNodeMap.delete(DC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC))), PD(CC)) {
            const DC = BC.shadowRoot(CC);
            DC && this.removeNodeFromMap(DC), "IFRAME" === CC.nodeName && CC.contentDocument && this.removeNodeFromMap(CC.contentDocument)
          }
        }
        has(CC) {
          return this.idNodeMap.has(CC)
        }
        hasNode(CC) {
          return this.nodeMetaMap.has(CC)
        }
        add(CC, DC) {
          this.idNodeMap.set(DC.id, CC), this.nodeMetaMap.set(CC, DC)
        }
        replace(CC, DC) {
          const lC = this.naC(CC);
          if (lC) {
            const CC = this.nodeMetaMap.get(lC);
            CC && this.nodeMetaMap.set(DC, CC)
          }
          this.idNodeMap.set(CC, DC)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function RD(CC) {
        let {
          element: DC,
          maskInputOptions: lC,
          tagName: oC,
          type: aC,
          value: PC,
          maskInputFn: AC
        } = CC, KC = PC || "";
        const LC = aC && ED(aC);
        return (lC[oC.toLowerCase()] || LC && lC[LC]) && (KC = AC ? AC(KC, DC) : "*".repeat(KC.length)), KC
      }

      function ED(CC) {
        return CC.toLowerCase()
      }
      var xD = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function nD(CC) {
        let {
          element: DC,
          name: lC,
          value: oC,
          maskAllElementAttributes: aC,
          maskAttributeFn: PC,
          isGenerated: AC = !1
        } = CC;
        return oC ? aC ? AC && xD.has(ED(lC)) ? oC : "*".repeat(oC.length) : PC ? PC(lC, oC, DC) : oC : oC
      }
      var wD = "__rrweb_original__";

      function uD(CC) {
        try {
          const DC = CC.type;
          return CC.hasAttribute("data-rr-is-password") ? "password" : DC ? ED(DC) : null
        } catch (CC) {
          return null
        }
      }
      var jD = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        SD = /^(?:[a-z+]+:)?\/\//i,
        BD = /^www\..*/i,
        sD = /^(data:)([^,]*),(.*)/i;

      function ZD(CC, DC) {
        return (CC || "").replace(jD, ((CC, lC, oC, aC, PC, AC) => {
          const KC = oC || PC || AC,
            LC = lC || aC || "";
          if (!KC) return CC;
          if (SD.test(KC) || BD.test(KC)) return `url(${LC}${KC}${LC})`;
          if (sD.test(KC)) return `url(${LC}${KC}${LC})`;
          if ("/" === KC[0]) return `url(${LC}${function(CC){let DC="";return DC=CC.indexOf("//")>-1?CC.split("/").slice(0,3).join("/"):CC.split("/")[0],DC=DC.split("?")[0],DC}(DC)+KC}${LC})`;
          const vC = DC.split("/"),
            bC = KC.split("/");
          vC.pop();
          for (const DC of bC) "." !== DC && (".." === DC ? vC.pop() : vC.push(DC));
          return `url(${LC}${vC.join("/")}${LC})`
        }))
      }
      var UD, TD, dD = new Map,
        MD = 1,
        ID = new RegExp("[^a-z0-9-_:]");

      function eD() {
        return MD++
      }
      var qD = !1,
        tD = /^[^ \t\n\r\u000c]+/,
        FD = /^[, \t\n\r\u000c]+/,
        JD = new WeakMap;

      function OD(CC, DC) {
        return DC && "" !== DC.trim() ? VD(CC, DC) : DC
      }

      function VD(CC, DC) {
        let lC = JD.get(CC);
        if (lC || (lC = CC.createElement("a"), JD.set(CC, lC)), DC) {
          if (DC.startsWith("blob:") || DC.startsWith("data:")) return DC
        } else DC = "";
        return lC.setAttribute("href", DC), lC.href
      }

      function HD(CC, DC) {
        return (null == DC ? void 0 : DC.maxBase64ImageLength) ? function(CC, DC) {
          return DC && CC.length > DC ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : CC
        }(CC, DC.maxBase64ImageLength) : CC
      }

      function WD(CC, DC, lC, oC, aC, PC) {
        if (!oC) return oC;
        if ("src" === lC || "href" === lC && ("use" !== DC || "#" !== oC[0])) {
          if ("link" === DC && aC) {
            var AC;
            const CC = null === (AC = aC.sheet) || void 0 === AC ? void 0 : AC.href;
            if (CC) return CC
          }
          const lC = OD(CC, oC);
          if (lC.startsWith("data:")) {
            if ("img" === DC && aC) {
              let CC = lC;
              return ((null == PC ? void 0 : PC.type) || void 0 !== (null == PC ? void 0 : PC.quality)) && (CC = function(CC, DC, lC, oC) {
                if (1e5 > DC.length) return DC;
                if (!CC.complete || 0 === CC.naturalWidth) return DC;
                if (CC.naturalWidth > 4096 || CC.naturalHeight > 4096) return DC;
                const aC = dD.get(DC);
                if (aC && aC.type === lC && aC.quality === oC) return aC.result;
                try {
                  const aC = document.createElement("canvas");
                  aC.width = CC.naturalWidth, aC.height = CC.naturalHeight;
                  const PC = aC.getContext("2d");
                  if (!PC) return DC;
                  PC.drawImage(CC, 0, 0);
                  const AC = aC.toDataURL(lC || "image/webp", null != oC ? oC : .4),
                    KC = DC.length > AC.length ? AC : DC;
                  if (dD.size >= 10) {
                    const CC = dD.keys().next().value;
                    void 0 !== CC && dD.delete(CC)
                  }
                  return dD.set(DC, {
                    type: lC,
                    quality: oC,
                    result: KC
                  }), KC
                } catch (CC) {
                  return DC
                }
              }(aC, lC, PC.type, PC.quality)), HD(CC, PC)
            }
            if ("image" === DC) return HD(lC, PC)
          }
          return lC
        }
        if ("xlink:href" === lC && "#" !== oC[0]) {
          const lC = OD(CC, oC);
          return "image" === DC && lC.startsWith("data:") ? HD(lC, PC) : lC
        }
        return "background" !== lC || "table" !== DC && "td" !== DC && "th" !== DC ? "srcset" === lC ? function(CC, DC) {
          if ("" === DC.trim()) return DC;
          let lC = 0;

          function oC(CC) {
            let oC;
            const aC = CC.exec(DC.substring(lC));
            return aC ? (oC = aC[0], lC += oC.length, oC) : ""
          }
          const aC = [];
          for (; oC(FD), DC.length > lC;) {
            let PC = oC(tD);
            if ("," === PC.slice(-1)) PC = OD(CC, PC.substring(0, PC.length - 1)), aC.push(PC);
            else {
              let oC = "";
              PC = OD(CC, PC);
              let AC = !1;
              for (;;) {
                const CC = DC.charAt(lC);
                if ("" === CC) {
                  aC.push((PC + oC).trim());
                  break
                }
                if (AC) ")" === CC && (AC = !1);
                else {
                  if ("," === CC) {
                    lC += 1, aC.push((PC + oC).trim());
                    break
                  }
                  "(" === CC && (AC = !0)
                }
                oC += CC, lC += 1
              }
            }
          }
          return aC.join(", ")
        }(CC, oC) : "style" === lC ? ZD(oC, VD(CC)) : "object" === DC && "data" === lC ? OD(CC, oC) : oC : OD(CC, oC)
      }

      function mD(CC, DC, lC) {
        return ("video" === CC || "audio" === CC) && "autoplay" === ED(DC)
      }

      function fD(CC) {
        return "string" == typeof CC && ED(CC).split(/\s+/).includes("stylesheet")
      }

      function GD(CC, DC, lC) {
        if (!CC) return !1;
        if (CC.nodeType !== CC.ELEMENT_NODE) return !!lC && GD(BC.parentNode(CC), DC, lC);
        for (let oC = CC.classList.length; oC--;)
          if (DC.test(CC.classList[oC])) return !0;
        return !!lC && GD(BC.parentNode(CC), DC, lC)
      }

      function gD(CC, DC, lC, oC) {
        let aC;
        if (PD(CC)) {
          if (aC = CC, !BC.childNodes(aC).length) return !1
        } else {
          if (null === BC.parentElement(CC)) return !1;
          aC = BC.parentElement(CC)
        }
        try {
          if ("string" == typeof DC) {
            if (oC) {
              if (aC.closest(`.${DC}`)) return !0
            } else if (aC.classList.contains(DC)) return !0
          } else if (GD(aC, DC, oC)) return !0;
          if (lC)
            if (oC) {
              if (aC.closest(lC)) return !0
            } else if (aC.matches(lC)) return !0
        } catch (CC) {}
        return !1
      }

      function zD(CC, DC, lC) {
        const oC = CC.removeEventListener;
        "function" == typeof oC && oC.call(CC, DC, lC)
      }
      var YD = new Map;

      function ND(CC, DC) {
        return Array.from(CC.styleSheets).find((CC => CC.href === DC))
      }

      function pD(CC) {
        return null == CC ? "" : CC.toLowerCase()
      }
      var Cl = !1,
        Dl = !1;

      function ll(CC, DC) {
        const {
          doc: lC,
          mirror: oC,
          blockClass: aC,
          blockSelector: PC,
          maskTextClass: AC,
          maskTextSelector: KC,
          skipChild: LC = !1,
          inlineStylesheet: vC = !0,
          maskInputOptions: bC = {},
          maskTextFn: cC,
          maskInputFn: hC,
          maskAllElementAttributes: QC = !1,
          maskAttributeFn: rC,
          slimDOMOptions: yC,
          dataURLOptions: iC = {},
          inlineImages: XC = !1,
          recordCanvas: RC = !1,
          canvasMaskingConfigured: EC,
          onSerialize: xC,
          onIframeLoad: nC,
          iframeLoadTimeout: wC = 5e3,
          onIframeListenerRegistered: uC,
          onStylesheetLoad: jC,
          stylesheetLoadTimeout: SC = 5e3,
          keepIframeSrcFn: sC = () => !1,
          newlyAddedElement: ZC = !1,
          depth: UC = 0,
          maxDepth: TC = 50
        } = DC;
        let {
          needsMask: dC
        } = DC, {
          preserveWhiteSpace: MC = !0
        } = DC;
        if (UC >= TC) return Dl = !0, Cl || (Cl = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${TC}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        dC || (dC = gD(CC, AC, KC, void 0 === dC)), IC > 0 && (tC.nodeCount += 1);
        const eC = function(CC, DC) {
          const {
            doc: lC,
            mirror: oC,
            blockClass: aC,
            blockSelector: PC,
            needsMask: AC,
            inlineStylesheet: KC,
            maskInputOptions: LC = {},
            maskTextFn: vC,
            maskInputFn: bC,
            maskAllElementAttributes: cC = !1,
            maskAttributeFn: hC,
            dataURLOptions: QC = {},
            inlineImages: rC,
            recordCanvas: yC,
            canvasMaskingConfigured: iC,
            keepIframeSrcFn: XC,
            newlyAddedElement: RC = !1
          } = DC, EC = function(CC, DC) {
            if (!DC.hasNode(CC)) return;
            const lC = DC.getId(CC);
            return 1 === lC ? void 0 : lC
          }(lC, oC);
          switch (CC.nodeType) {
            case CC.DOCUMENT_NODE:
              return "CSS1Compat" !== CC.compatMode ? {
                type: kC.Document,
                childNodes: [],
                compatMode: CC.compatMode
              } : {
                type: kC.Document,
                childNodes: []
              };
            case CC.DOCUMENT_TYPE_NODE:
              return {
                type: kC.DocumentType, name: CC.name, publicId: CC.publicId, systemId: CC.systemId, rootId: EC
              };
            case CC.ELEMENT_NODE:
              return function(CC, DC) {
                const {
                  doc: lC,
                  blockClass: oC,
                  blockSelector: aC,
                  inlineStylesheet: PC,
                  maskInputOptions: AC = {},
                  maskInputFn: KC,
                  maskAllElementAttributes: LC = !1,
                  maskAttributeFn: vC,
                  dataURLOptions: bC = {},
                  inlineImages: cC,
                  recordCanvas: hC,
                  canvasMaskingConfigured: QC,
                  keepIframeSrcFn: rC,
                  newlyAddedElement: yC = !1,
                  rootId: iC
                } = DC, XC = function(CC, DC, lC) {
                  try {
                    if ("string" == typeof DC) {
                      if (CC.classList.contains(DC)) return !0
                    } else
                      for (let lC = CC.classList.length; lC--;)
                        if (DC.test(CC.classList[lC])) return !0;
                    if (lC) return CC.matches(lC)
                  } catch (CC) {}
                  return !1
                }(CC, oC, aC), RC = function(CC) {
                  if (CC instanceof HTMLFormElement) return "form";
                  const DC = ED(CC.tagName);
                  return ID.test(DC) ? "div" : DC
                }(CC), EC = new Set;
                let xC = {};
                const nC = CC.attributes.length;
                for (let kC = 0; nC > kC; kC++) {
                  const DC = CC.attributes[kC];
                  mD(RC, DC.name) || (xC[DC.name] = WD(lC, RC, ED(DC.name), DC.value, CC, bC))
                }
                if ("link" === RC && PC && !XC && fD(xC.rel)) {
                  let DC = CC.sheet;
                  if (!DC) {
                    const oC = function(CC) {
                      return CC.href
                    }(CC);
                    oC && (DC = ND(lC, oC), !DC && oC.includes(".css")) && (DC = ND(lC, window.location.origin + "/" + oC.replace(window.location.href, "")))
                  }
                  let oC = null;
                  DC && (pC(DC) ? IC > 0 && (OC.push(CC), VC += 1) : oC = cD(DC)), oC && (delete xC.rel, delete xC.href, xC._cssText = oC)
                }
                var wC;
                if ("style" === RC && CC.sheet && !(CC.innerText || BC.textContent(CC) || "").trim().length) {
                  const DC = YC((() => cD(CC.sheet)));
                  DC && (xC._cssText = DC)
                }
                if ("input" === RC || "textarea" === RC || "select" === RC) {
                  const DC = CC.value,
                    lC = CC.checked;
                  "radio" !== xC.type && "checkbox" !== xC.type && "submit" !== xC.type && "button" !== xC.type && DC ? xC.value = RD({
                    element: CC,
                    type: uD(CC),
                    tagName: RC,
                    value: DC,
                    maskInputOptions: AC,
                    maskInputFn: KC
                  }) : lC && (xC.checked = lC)
                }
                if ("option" === RC && (CC.selected && !AC.select ? xC.selected = !0 : delete xC.selected), "dialog" === RC && CC.open) {
                  try {
                    xC.rr_open_mode = CC.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (CC) {
                    xC.rr_open_mode = "modal", xC.ph_rr_could_not_detect_modal = !0
                  }
                  EC.add("rr_open_mode")
                }
                if ("canvas" === RC && hC && !(null == QC ? void 0 : QC())) try {
                  if ("2d" === CC.__context)(function(CC) {
                    const DC = CC.getContext("2d");
                    if (!DC) return !0;
                    for (let lC = 0; CC.width > lC; lC += 50)
                      for (let oC = 0; CC.height > oC; oC += 50) {
                        const aC = DC.getImageData,
                          PC = wD in aC ? aC[wD] : aC;
                        let AC;
                        try {
                          AC = PC.call(DC, lC, oC, Math.min(50, CC.width - lC), Math.min(50, CC.height - oC))
                        } catch (CC) {
                          return !1
                        }
                        if (new Uint32Array(AC.data.buffer).some((CC => 0 !== CC))) return !1
                      }
                    return !0
                  })(CC) || (xC.rr_dataURL = CC.toDataURL(bC.type, bC.quality));
                  else if (!("__context" in CC)) {
                    const DC = CC.toDataURL(bC.type, bC.quality),
                      oC = lC.createElement("canvas");
                    oC.width = CC.width, oC.height = CC.height, DC !== oC.toDataURL(bC.type, bC.quality) && (xC.rr_dataURL = DC)
                  }
                } catch (CC) {
                  "SecurityError" === (null == (wC = CC) ? void 0 : wC.name) ? qD || (qD = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", wC)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", wC)
                }
                let uC, jC = !1;
                if ("img" === RC && cC) {
                  UD || (UD = lC.createElement("canvas"), TD = UD.getContext("2d"));
                  const DC = CC,
                    oC = DC.currentSrc || DC.getAttribute("src") || "<unknown-src>",
                    aC = DC.crossOrigin,
                    PC = (DC, lC) => jC ? nD({
                      element: CC,
                      name: DC,
                      value: lC,
                      maskAllElementAttributes: LC,
                      maskAttributeFn: vC
                    }) : lC,
                    AC = () => {
                      zD(DC, "load", AC);
                      try {
                        UD.width = DC.naturalWidth, UD.height = DC.naturalHeight, TD.drawImage(DC, 0, 0);
                        const CC = UD.toDataURL(bC.type, bC.quality);
                        xC.rr_dataURL = PC("rr_dataURL", CC)
                      } catch (CC) {
                        if ("anonymous" !== DC.crossOrigin) return DC.crossOrigin = "anonymous", void(DC.complete && 0 !== DC.naturalWidth ? AC() : DC.addEventListener("load", AC));
                        console.warn(`Cannot inline img src=${oC}! Error: ${CC}`)
                      }
                      "anonymous" === DC.crossOrigin && (aC ? xC.crossOrigin = PC("crossOrigin", aC) : DC.removeAttribute("crossorigin"))
                    };
                  DC.complete && 0 !== DC.naturalWidth ? AC() : DC.addEventListener("load", AC)
                }
                if ("audio" === RC || "video" === RC) {
                  const DC = xC;
                  DC.rr_mediaState = CC.paused ? "paused" : "played", EC.add("rr_mediaState"), DC.rr_mediaCurrentTime = CC.currentTime, DC.rr_mediaPlaybackRate = CC.playbackRate, DC.rr_mediaMuted = CC.muted, DC.rr_mediaLoop = CC.loop, DC.rr_mediaVolume = CC.volume
                }
                if (yC || (CC.scrollLeft && (xC.rr_scrollLeft = CC.scrollLeft), CC.scrollTop && (xC.rr_scrollTop = CC.scrollTop)), XC) {
                  var SC, sC, ZC;
                  const {
                    width: DC,
                    height: oC,
                    left: aC,
                    top: PC
                  } = CC.getBoundingClientRect(), AC = null === (SC = lC.defaultView) || void 0 === SC ? void 0 : SC.getComputedStyle(CC);
                  xC = {
                    class: xC.class,
                    rr_width: `${DC}px`,
                    rr_height: `${oC}px`,
                    rr_left: `${Math.floor(aC+((null===(sC=lC.defaultView)||void 0===sC?void 0:sC.scrollX)||0))}px`,
                    rr_top: `${Math.floor(PC+((null===(ZC=lC.defaultView)||void 0===ZC?void 0:ZC.scrollY)||0))}px`
                  }, EC.add("rr_width"), EC.add("rr_height"), EC.add("rr_left"), EC.add("rr_top"), AC && (xC.rr_position = AC.position || "static", EC.add("rr_position"), AC.transform && "none" !== AC.transform && (xC.rr_transform = AC.transform, EC.add("rr_transform")), AC.display && AC.display.startsWith("inline") && (xC.rr_display = AC.display, EC.add("rr_display")))
                }
                if ("iframe" !== RC || rC(xC.src) || (CC.contentDocument || (xC.rr_src = xC.src), delete xC.src), LC || vC)
                  for (const [kC, BC] of Object.entries(xC)) "string" != typeof BC && null !== BC || (xC[kC] = nD({
                    element: CC,
                    name: kC,
                    value: BC,
                    maskAllElementAttributes: LC,
                    maskAttributeFn: vC,
                    isGenerated: EC.has(kC)
                  }));
                jC = !0;
                try {
                  customElements.get(RC) && (uC = !0)
                } catch (CC) {}
                return {
                  type: kC.Element,
                  tagName: RC,
                  attributes: xC,
                  childNodes: [],
                  isSVG: (UC = CC, Boolean("svg" === UC.tagName || UC.ownerSVGElement) || void 0),
                  needBlock: XC,
                  rootId: iC,
                  isCustom: uC
                };
                var UC
              }(CC, {
                doc: lC,
                blockClass: aC,
                blockSelector: PC,
                inlineStylesheet: KC,
                maskInputOptions: LC,
                maskInputFn: bC,
                maskAllElementAttributes: cC,
                maskAttributeFn: hC,
                dataURLOptions: QC,
                inlineImages: rC,
                recordCanvas: yC,
                canvasMaskingConfigured: iC,
                keepIframeSrcFn: XC,
                newlyAddedElement: RC,
                rootId: EC
              });
            case CC.TEXT_NODE:
              return function(CC, DC) {
                const {
                  needsMask: lC,
                  maskTextFn: oC,
                  rootId: aC
                } = DC, PC = BC.parentNode(CC), AC = PC && PC.tagName;
                let KC = BC.textContent(CC);
                const LC = "STYLE" === AC || void 0,
                  vC = "SCRIPT" === AC || void 0;
                if (LC && KC) {
                  try {
                    var bC;
                    if (CC.nextSibling || CC.previousSibling);
                    else if (pC(PC.sheet));
                    else if (null === (bC = PC.sheet) || void 0 === bC ? void 0 : bC.cssRules) {
                      const CC = cD(PC.sheet);
                      CC && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(CC) && (KC = CC)
                    }
                  } catch (DC) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${DC}`, CC)
                  }
                  KC = ZD(KC, VD(DC.doc))
                }
                return vC && (KC = "SCRIPT_PLACEHOLDER"), !LC && !vC && KC && lC && (KC = oC ? oC(KC, BC.parentElement(CC)) : KC.replace(/[\S]/g, "*")), {
                  type: kC.Text,
                  textContent: KC || "",
                  isStyle: LC,
                  rootId: aC
                }
              }(CC, {
                doc: lC,
                needsMask: AC,
                maskTextFn: vC,
                rootId: EC
              });
            case CC.CDATA_SECTION_NODE:
              return {
                type: kC.CDATA, textContent: "", rootId: EC
              };
            case CC.COMMENT_NODE:
              return {
                type: kC.Comment, textContent: BC.textContent(CC) || "", rootId: EC
              };
            default:
              return !1
          }
        }(CC, {
          doc: lC,
          mirror: oC,
          blockClass: aC,
          blockSelector: PC,
          needsMask: dC,
          inlineStylesheet: vC,
          maskInputOptions: bC,
          maskTextFn: cC,
          maskInputFn: hC,
          maskAllElementAttributes: QC,
          maskAttributeFn: rC,
          dataURLOptions: iC,
          inlineImages: XC,
          recordCanvas: RC,
          canvasMaskingConfigured: EC,
          keepIframeSrcFn: sC,
          newlyAddedElement: ZC
        });
        if (!eC) return console.warn(CC, "not serialized"), null;
        let qC;
        qC = oC.hasNode(CC) ? oC.getId(CC) : function(CC, DC) {
          if (DC.comment && CC.type === kC.Comment) return !0;
          if (CC.type === kC.Element) {
            if (DC.script && ("script" === CC.tagName || "link" === CC.tagName && ("preload" === CC.attributes.rel && "script" === CC.attributes.as || "modulepreload" === CC.attributes.rel) || "link" === CC.tagName && "prefetch" === CC.attributes.rel && "string" == typeof CC.attributes.href && "js" === function(CC) {
                var DC;
                let lC;
                try {
                  lC = new URL(CC, window.location.href)
                } catch (CC) {
                  return null
                }
                const oC = lC.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (DC = null == oC ? void 0 : oC[1]) && void 0 !== DC ? DC : null
              }(CC.attributes.href))) return !0;
            if (DC.headFavicon && ("link" === CC.tagName && "shortcut icon" === CC.attributes.rel || "meta" === CC.tagName && (pD(CC.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === pD(CC.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(pD(CC.attributes.rel))))) return !0;
            if ("meta" === CC.tagName) {
              if (DC.headMetaDescKeywords && pD(CC.attributes.name).match(/^description|keywords$/)) return !0;
              if (DC.headMetaSocial && (pD(CC.attributes.property).match(/^(og|twitter|fb):/) || pD(CC.attributes.name).match(/^(og|twitter):/) || "pinterest" === pD(CC.attributes.name))) return !0;
              if (DC.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(pD(CC.attributes.name))) return !0;
              if (DC.headMetaHttpEquiv && void 0 !== CC.attributes["http-equiv"]) return !0;
              if (DC.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(pD(CC.attributes.name)) || pD(CC.attributes.property).match(/^article:/) || pD(CC.attributes.property).match(/^product:/))) return !0;
              if (DC.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(pD(CC.attributes.name))) return !0
            }
          }
          return !1
        }(eC, yC) || !MC && eC.type === kC.Text && !eC.isStyle && !eC.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : eD();
        const FC = Object.assign(eC, {
          id: qC
        });
        if (oC.add(CC, FC), -2 === qC) return null;
        xC && xC(CC);
        let JC = !LC;
        if (FC.type === kC.Element) {
          JC = JC && !FC.needBlock, delete FC.needBlock;
          const DC = BC.shadowRoot(CC);
          DC && KD(DC) && (FC.isShadowHost = !0)
        }
        if ((FC.type === kC.Document || FC.type === kC.Element) && JC) {
          yC.headWhitespace && FC.type === kC.Element && "head" === FC.tagName && (MC = !1);
          const DC = {
            doc: lC,
            mirror: oC,
            blockClass: aC,
            blockSelector: PC,
            needsMask: dC,
            maskTextClass: AC,
            maskTextSelector: KC,
            skipChild: LC,
            inlineStylesheet: vC,
            maskInputOptions: bC,
            maskTextFn: cC,
            maskInputFn: hC,
            maskAllElementAttributes: QC,
            maskAttributeFn: rC,
            slimDOMOptions: yC,
            dataURLOptions: iC,
            inlineImages: XC,
            recordCanvas: RC,
            canvasMaskingConfigured: EC,
            preserveWhiteSpace: MC,
            onSerialize: xC,
            onIframeLoad: nC,
            iframeLoadTimeout: wC,
            onIframeListenerRegistered: uC,
            onStylesheetLoad: jC,
            stylesheetLoadTimeout: SC,
            keepIframeSrcFn: sC,
            depth: UC + 1,
            maxDepth: TC
          };
          if (FC.type === kC.Element && "textarea" === FC.tagName && void 0 !== FC.attributes.value);
          else
            for (const lC of Array.from(BC.childNodes(CC))) {
              const CC = ll(lC, DC);
              CC && FC.childNodes.push(CC)
            }
          let ZC = null;
          if (PD(CC) && (ZC = BC.shadowRoot(CC)))
            for (const CC of Array.from(BC.childNodes(ZC))) {
              const lC = ll(CC, DC);
              lC && (KD(ZC) && (lC.isShadow = !0), FC.childNodes.push(lC))
            }
        }
        const HC = BC.parentNode(CC);
        if (HC && AD(HC) && KD(HC) && (FC.isShadow = !0), FC.type === kC.Element && "iframe" === FC.tagName) {
          const DC = function(CC, DC, lC) {
            const oC = () => {},
              aC = CC.contentWindow;
            if (!aC) return oC;
            let PC;
            try {
              PC = aC.document.readyState
            } catch (CC) {
              return oC
            }
            const AC = () => DC();
            if ("complete" !== PC) {
              let oC = !1,
                aC = null;
              const PC = () => {
                  oC || (oC = !0, null !== aC && (clearTimeout(aC), aC = null), zD(CC, "load", KC), CC.addEventListener("load", AC), DC())
                },
                KC = () => PC();
              return aC = setTimeout(PC, lC), CC.addEventListener("load", KC), () => {
                null !== aC && (clearTimeout(aC), aC = null), oC ? zD(CC, "load", AC) : (oC = !0, zD(CC, "load", KC))
              }
            }
            const KC = "about:blank";
            let LC;
            try {
              LC = aC.location.href
            } catch (CC) {
              return oC
            }
            if (LC !== KC || CC.src === KC || "" === CC.src) {
              const lC = setTimeout(DC, 0);
              return CC.addEventListener("load", AC), () => {
                clearTimeout(lC), zD(CC, "load", AC)
              }
            }
            return CC.addEventListener("load", AC), () => {
              zD(CC, "load", AC)
            }
          }(CC, (() => {
            const DC = CC.contentDocument;
            if (DC && nC) {
              const lC = ll(DC, {
                doc: DC,
                mirror: oC,
                blockClass: aC,
                blockSelector: PC,
                needsMask: dC,
                maskTextClass: AC,
                maskTextSelector: KC,
                skipChild: !1,
                inlineStylesheet: vC,
                maskInputOptions: bC,
                maskTextFn: cC,
                maskInputFn: hC,
                maskAllElementAttributes: QC,
                maskAttributeFn: rC,
                slimDOMOptions: yC,
                dataURLOptions: iC,
                inlineImages: XC,
                recordCanvas: RC,
                canvasMaskingConfigured: EC,
                preserveWhiteSpace: MC,
                onSerialize: xC,
                onIframeLoad: nC,
                iframeLoadTimeout: wC,
                onIframeListenerRegistered: uC,
                onStylesheetLoad: jC,
                stylesheetLoadTimeout: SC,
                keepIframeSrcFn: sC,
                depth: UC + 1,
                maxDepth: TC
              });
              lC && nC(CC, lC)
            }
          }), wC);
          null == uC || uC(CC, DC)
        }
        return FC.type === kC.Element && "link" === FC.tagName && fD(FC.attributes.rel) && function(DC, LC, kC) {
          if (YD.has(DC)) return;
          let uC;
          try {
            uC = DC.sheet
          } catch (CC) {
            return
          }
          if (uC) return;
          const BC = new AbortController;
          let ZC = !1;
          const IC = () => {
              if (!ZC) {
                ZC = !0;
                try {
                  (() => {
                    if (jC) {
                      const DC = ll(CC, {
                        doc: lC,
                        mirror: oC,
                        blockClass: aC,
                        blockSelector: PC,
                        needsMask: dC,
                        maskTextClass: AC,
                        maskTextSelector: KC,
                        skipChild: !1,
                        inlineStylesheet: vC,
                        maskInputOptions: bC,
                        maskTextFn: cC,
                        maskInputFn: hC,
                        maskAllElementAttributes: QC,
                        maskAttributeFn: rC,
                        slimDOMOptions: yC,
                        dataURLOptions: iC,
                        inlineImages: XC,
                        recordCanvas: RC,
                        canvasMaskingConfigured: EC,
                        preserveWhiteSpace: MC,
                        onSerialize: xC,
                        onIframeLoad: nC,
                        iframeLoadTimeout: wC,
                        onStylesheetLoad: jC,
                        stylesheetLoadTimeout: SC,
                        keepIframeSrcFn: sC,
                        depth: UC,
                        maxDepth: TC
                      });
                      DC && jC(CC, DC)
                    }
                  })()
                } finally {
                  YD.delete(DC), BC.abort()
                }
              }
            },
            eC = setTimeout(IC, kC);
          BC.signal.addEventListener("abort", (() => clearTimeout(eC)), {
            once: !0
          }), DC.addEventListener("load", IC, {
            signal: BC.signal,
            once: !0
          }), YD.set(DC, BC)
        }(CC, 0, SC), FC
      }

      function ol(CC) {
        return !0 === CC || "all" === CC ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === CC,
          headMetaDescKeywords: "all" === CC,
          headTitleMutations: "all" === CC
        } : !1 === CC ? {} : CC
      }
      var al = class CC {
        constructor() {
          aD(this, "parentElement", null), aD(this, "parentNode", null), aD(this, "ownerDocument", void 0), aD(this, "firstChild", null), aD(this, "lastChild", null), aD(this, "previousSibling", null), aD(this, "nextSibling", null), aD(this, "ELEMENT_NODE", 1), aD(this, "TEXT_NODE", 3), aD(this, "nodeType", void 0), aD(this, "nodeName", void 0), aD(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const CC = [];
          let DC = this.firstChild;
          for (; DC;) CC.push(DC), DC = DC.nextSibling;
          return CC
        }
        contains(DC) {
          if (!(DC instanceof CC)) return !1;
          if (DC.ownerDocument !== this.ownerDocument) return !1;
          if (DC === this) return !0;
          for (; DC.parentNode;) {
            if (DC.parentNode === this) return !0;
            DC = DC.parentNode
          }
          return !1
        }
        appendChild(CC) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(CC, DC) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(CC) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Pl(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const oC = {
          capture: !0,
          passive: !0
        };
        return lC.addEventListener(CC, DC, oC), () => Al(lC, CC, DC, oC)
      }

      function Al(CC, DC, lC, oC) {
        Kl((() => {
          const aC = CC.removeEventListener;
          "function" == typeof aC && (void 0 !== oC ? aC.call(CC, DC, lC, oC) : aC.call(CC, DC, lC))
        }))
      }

      function Kl(CC) {
        try {
          CC()
        } catch (CC) {
          if (!(CC instanceof DOMException && "SecurityError" === CC.name)) throw CC
        }
      }

      function Ll(CC) {
        CC.forEach((CC => {
          if ("function" == typeof CC) try {
            CC()
          } catch (CC) {}
        }))
      }
      var vl = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        bl = {
          map: {},
          getId: () => (console.warn(vl), -1),
          naC: () => (console.warn(vl), null),
          removeNodeFromMap() {
            console.warn(vl)
          },
          has: () => (console.warn(vl), !1),
          reset() {
            console.warn(vl)
          }
        };

      function cl(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          oC = null,
          aC = 0;
        return function() {
          for (var PC = arguments.length, AC = new Array(PC), KC = 0; KC < PC; KC++) AC[KC] = arguments[KC];
          const LC = Date.now();
          aC || !1 !== lC.leading || (aC = LC);
          const vC = DC - (LC - aC),
            bC = this;
          0 >= vC || vC > DC ? (oC && (clearTimeout(oC), oC = null), aC = LC, CC.apply(bC, AC)) : oC || !1 === lC.trailing || (oC = setTimeout((() => {
            aC = !1 === lC.leading ? 0 : Date.now(), oC = null, CC.apply(bC, AC)
          }), vC))
        }
      }

      function hl(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const PC = aC.Object.getOwnPropertyDescriptor(CC, DC),
          AC = () => hl(CC, DC, PC || {}, !0);
        if (oC) return aC.Object.defineProperty(CC, DC, lC), AC;
        const KC = function(CC) {
          let DC = "function" == typeof CC.setTimeout ? CC.setTimeout : void 0;
          try {
            var lC, oC;
            const aC = null === (lC = CC.Zone) || void 0 === lC || null === (oC = lC.__symbol__) || void 0 === oC ? void 0 : oC.call(lC, "setTimeout"),
              PC = aC ? CC[aC] : void 0;
            "function" == typeof PC && (DC = PC)
          } catch (CC) {}
          if (!DC) return () => {};
          const aC = DC;
          return DC => {
            try {
              aC.call(CC, DC, 0)
            } catch (CC) {}
          }
        }(aC);
        return aC.Object.defineProperty(CC, DC, {
          set(CC) {
            if (KC((() => {
                try {
                  lC.set.call(this, CC)
                } catch (CC) {}
              })), PC && PC.set) {
              if (PC.get) try {
                PC.get.call(this)
              } catch (CC) {
                return
              }
              PC.set.call(this, CC)
            }
          }
        }), AC
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (bl = new Proxy(bl, {
        get: (CC, DC, lC) => ("map" === DC && console.warn(vl), Reflect.get(CC, DC, lC))
      }));
      var kl = Date.now;

      function Ql(CC) {
        var DC, lC, oC, aC;
        const PC = CC.document;
        return {
          left: PC.scrollingElement ? PC.scrollingElement.scrollLeft : void 0 !== CC.pageXOffset ? CC.pageXOffset : PC.documentElement.scrollLeft || (null == PC ? void 0 : PC.body) && (null === (DC = BC.parentElement(PC.body)) || void 0 === DC ? void 0 : DC.scrollLeft) || (null == PC || null === (lC = PC.body) || void 0 === lC ? void 0 : lC.scrollLeft) || 0,
          top: PC.scrollingElement ? PC.scrollingElement.scrollTop : void 0 !== CC.pageYOffset ? CC.pageYOffset : (null == PC ? void 0 : PC.documentElement.scrollTop) || (null == PC ? void 0 : PC.body) && (null === (oC = BC.parentElement(PC.body)) || void 0 === oC ? void 0 : oC.scrollTop) || (null == PC || null === (aC = PC.body) || void 0 === aC ? void 0 : aC.scrollTop) || 0
        }
      }

      function rl() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function yl() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function il(CC) {
        return CC ? CC.nodeType === CC.ELEMENT_NODE ? CC : BC.parentElement(CC) : null
      }

      function Xl(CC, DC, lC, oC) {
        if (!CC) return !1;
        const aC = il(CC);
        if (!aC) return !1;
        try {
          if ("string" == typeof DC) {
            if (aC.classList.contains(DC)) return !0;
            if (oC && null !== aC.closest("." + DC)) return !0
          } else if (GD(aC, DC, oC)) return !0
        } catch (CC) {}
        if (lC) {
          if (aC.matches(lC)) return !0;
          if (oC && null !== aC.closest(lC)) return !0
        }
        return !1
      }

      function Rl(CC, DC, lC) {
        return !("TITLE" !== CC.tagName || !lC.headTitleMutations) || -2 === DC.getId(CC)
      }

      function El(CC, DC) {
        if (AD(CC)) return !1;
        const lC = DC.getId(CC);
        if (!DC.has(lC)) return !0;
        const oC = BC.parentNode(CC);
        return (!oC || oC.nodeType !== CC.DOCUMENT_NODE) && (!oC || El(oC, DC))
      }

      function xl(CC) {
        return Boolean(CC.changedTouches)
      }

      function nl(CC, DC) {
        return Boolean("IFRAME" === CC.nodeName && DC.getMeta(CC))
      }

      function wl(CC, DC) {
        return Boolean("LINK" === CC.nodeName && CC.nodeType === CC.ELEMENT_NODE && CC.getAttribute && "stylesheet" === CC.getAttribute("rel") && DC.getMeta(CC))
      }

      function ul(CC) {
        return !!CC && (CC instanceof al && "shadowRoot" in CC ? Boolean(CC.shadowRoot) : Boolean(BC.shadowRoot(CC)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (kl = () => (new Date).getTime());
      var jl = class {
        constructor() {
          aD(this, "id", 1), aD(this, "styleIDMap", new WeakMap), aD(this, "idStyleMap", new Map)
        }
        getId(CC) {
          var DC;
          return null !== (DC = this.styleIDMap.get(CC)) && void 0 !== DC ? DC : -1
        }
        has(CC) {
          return this.styleIDMap.has(CC)
        }
        add(CC, DC) {
          if (this.has(CC)) return this.getId(CC);
          let lC;
          return lC = void 0 === DC ? this.id++ : DC, this.styleIDMap.set(CC, lC), this.idStyleMap.set(lC, CC), lC
        }
        getStyle(CC) {
          return this.idStyleMap.get(CC) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Sl(CC) {
        var DC;
        let lC = null;
        return "getRootNode" in CC && (null === (DC = BC.getRootNode(CC)) || void 0 === DC ? void 0 : DC.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && BC.host(BC.getRootNode(CC)) && (lC = BC.host(BC.getRootNode(CC))), lC
      }

      function Bl(CC) {
        const DC = CC.ownerDocument;
        if (!DC) return !1;
        if (BC.contains(DC, CC)) return !0;
        const lC = BC.isConnected(CC);
        return "boolean" == typeof lC ? lC : function(CC) {
          const DC = CC.ownerDocument;
          if (!DC) return !1;
          const lC = function(CC) {
            let DC, lC = CC;
            for (; DC = Sl(lC);) lC = DC;
            return lC
          }(CC);
          return BC.contains(DC, lC)
        }(CC)
      }

      function sl(CC) {
        return "__ln" in CC
      }
      var Zl, Ul = class {
          constructor() {
            aD(this, "length", 0), aD(this, "head", null), aD(this, "tail", null)
          }
          get(CC) {
            if (CC >= this.length) throw new Error("Position outside of list range");
            let DC = this.head;
            for (let lC = 0; CC > lC; lC++) DC = (null == DC ? void 0 : DC.next) || null;
            return DC
          }
          addNode(CC) {
            const DC = {
              value: CC,
              previous: null,
              next: null
            };
            if (CC.__ln = DC, CC.previousSibling && sl(CC.previousSibling)) {
              const lC = CC.previousSibling.__ln.next;
              DC.next = lC, DC.previous = CC.previousSibling.__ln, CC.previousSibling.__ln.next = DC, lC && (lC.previous = DC)
            } else if (CC.nextSibling && sl(CC.nextSibling) && CC.nextSibling.__ln.previous) {
              const lC = CC.nextSibling.__ln.previous;
              DC.previous = lC, DC.next = CC.nextSibling.__ln, CC.nextSibling.__ln.previous = DC, lC && (lC.next = DC)
            } else this.head && (this.head.previous = DC), DC.next = this.head, this.head = DC;
            null === DC.next && (this.tail = DC), this.length++
          }
          removeNode(CC) {
            const DC = CC.__ln;
            this.head && (DC.previous ? (DC.previous.next = DC.next, DC.next ? DC.next.previous = DC.previous : this.tail = DC.previous) : (this.head = DC.next, this.head ? this.head.previous = null : this.tail = null), CC.__ln && delete CC.__ln, this.length--)
          }
        },
        Tl = (CC, DC) => `${CC}@${DC}`,
        dl = class {
          constructor() {
            aD(this, "frozen", !1), aD(this, "locked", !1), aD(this, "texts", []), aD(this, "attributes", []), aD(this, "attributeMap", new WeakMap), aD(this, "generatedAttributes", new WeakMap), aD(this, "removes", []), aD(this, "mapRemoves", new Set), aD(this, "movedMap", {}), aD(this, "addedSet", new Set), aD(this, "movedSet", new Set), aD(this, "droppedSet", new Set), aD(this, "removesSubTreeCache", new Set), aD(this, "mutationCb", void 0), aD(this, "blockClass", void 0), aD(this, "blockSelector", void 0), aD(this, "maskTextClass", void 0), aD(this, "maskTextSelector", void 0), aD(this, "inlineStylesheet", void 0), aD(this, "maskInputOptions", void 0), aD(this, "maskTextFn", void 0), aD(this, "maskInputFn", void 0), aD(this, "maskAllElementAttributes", void 0), aD(this, "maskAttributeFn", void 0), aD(this, "keepIframeSrcFn", void 0), aD(this, "recordCanvas", void 0), aD(this, "canvasMaskingConfigured", void 0), aD(this, "inlineImages", void 0), aD(this, "slimDOMOptions", void 0), aD(this, "dataURLOptions", void 0), aD(this, "doc", void 0), aD(this, "mirror", void 0), aD(this, "iframeManager", void 0), aD(this, "stylesheetManager", void 0), aD(this, "shadowDomManager", void 0), aD(this, "canvasManager", void 0), aD(this, "processedNodeManager", void 0), aD(this, "unattachedDoc", void 0), aD(this, "canvasManagerReleased", !1), aD(this, "processMutations", (CC => {
              CC.forEach(this.processMutation), this.emit()
            })), aD(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const CC = sC(),
                DC = dC();
              try {
                this.processBufferedMutations()
              } finally {
                lC = sC() - CC, oC = DC, IC > 0 || MC(lC, null != oC ? oC : ZC) || lC > WC.slowestBatchMs && (WC.slowestBatchMs = lC)
              }
              var lC, oC
            })), aD(this, "processBufferedMutations", (() => {
              const CC = [],
                DC = new Set,
                lC = new Ul,
                oC = CC => {
                  let DC = CC,
                    lC = -2;
                  for (; - 2 === lC;) DC = DC && DC.nextSibling, lC = DC && this.mirror.getId(DC);
                  return lC
                };
              let aC;
              const PC = PC => {
                var AC;
                const KC = BC.parentNode(PC);
                if (!KC || !Bl(PC) || "TEXTAREA" === KC.tagName) return;
                if (this.isBlockedAtEmission(KC)) return;
                const LC = AD(KC) ? this.mirror.getId(Sl(PC)) : this.mirror.getId(KC),
                  vC = oC(PC);
                if (-1 === LC || -1 === vC) return lC.addNode(PC);
                null !== (AC = aC) && void 0 !== AC || (aC = {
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
                  onSerialize: CC => {
                    nl(CC, this.mirror) && this.iframeManager.addIframe(CC), wl(CC, this.mirror) && this.stylesheetManager.trackLinkElement(CC), ul(CC) && !Xl(CC, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(BC.shadowRoot(CC), this.doc)
                  },
                  onIframeLoad: (CC, DC) => {
                    this.iframeManager.attachIframe(CC, DC), this.shadowDomManager.observeAttachShadow(CC)
                  },
                  onIframeListenerRegistered: (CC, DC) => {
                    this.iframeManager.registerLoadListenerDisposer(CC, DC)
                  },
                  onStylesheetLoad: (CC, DC) => {
                    this.stylesheetManager.attachLinkElement(CC, DC)
                  }
                });
                const bC = ll(PC, aC);
                bC && (CC.push({
                  parentId: LC,
                  nextId: vC,
                  node: bC
                }), DC.add(bC.id))
              };
              for (const LC of this.mapRemoves) this.mapRemoves.delete(LC), this.mirror.removeNodeFromMap(LC);
              for (const LC of this.movedSet) Il(this.removesSubTreeCache, LC) && !this.movedSet.has(BC.parentNode(LC)) || PC(LC);
              for (const LC of this.addedSet) el(this.droppedSet, LC) || Il(this.removesSubTreeCache, LC) ? el(this.movedSet, LC) ? PC(LC) : this.droppedSet.add(LC) : PC(LC);
              let AC = null;
              for (; lC.length;) {
                let CC = null;
                if (AC) {
                  const DC = this.mirror.getId(BC.parentNode(AC.value)),
                    lC = oC(AC.value); - 1 !== DC && -1 !== lC && (CC = AC)
                }
                if (!CC) {
                  let DC = lC.tail;
                  for (; DC;) {
                    const lC = DC;
                    if (DC = DC.previous, lC) {
                      const DC = this.mirror.getId(BC.parentNode(lC.value));
                      if (-1 === oC(lC.value)) continue;
                      if (-1 !== DC) {
                        CC = lC;
                        break
                      } {
                        const DC = BC.parentNode(lC.value);
                        if (DC && DC.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const oC = BC.host(DC);
                          if (-1 !== this.mirror.getId(oC)) {
                            CC = lC;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!CC) {
                  for (; lC.head;) lC.removeNode(lC.head.value);
                  break
                }
                AC = CC.previous, lC.removeNode(CC.value), PC(CC.value)
              }
              const KC = {
                texts: this.texts.filter((CC => !this.isBlockedAtEmission(CC.node))).map((CC => {
                  const DC = CC.node,
                    lC = BC.parentNode(DC);
                  return lC && "TEXTAREA" === lC.tagName && this.genTextAreaValueMutation(lC), {
                    id: this.mirror.getId(DC),
                    value: CC.value
                  }
                })).filter((CC => !DC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
                attributes: this.attributes.filter((CC => !this.isBlockedAtEmission(CC.node))).map((CC => {
                  const {
                    attributes: DC
                  } = CC;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof DC.style) {
                    const lC = JSON.stringify(CC.styleDiff),
                      oC = JSON.stringify(CC._unchangedStyles);
                    DC.style.length > lC.length && (lC + oC).split("var(").length === DC.style.split("var(").length && (DC.style = CC.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [oC, aC] of Object.entries(DC))
                      if ("string" == typeof aC || null === aC) {
                        var lC;
                        DC[oC] = nD({
                          element: CC.node,
                          name: oC,
                          value: aC,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (lC = this.generatedAttributes.get(CC.node)) || void 0 === lC ? void 0 : lC.has(oC)
                        })
                      } return {
                    id: this.mirror.getId(CC.node),
                    attributes: DC
                  }
                })).filter((CC => !DC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
                removes: this.removes,
                adds: CC
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (KC.texts.length || KC.attributes.length || KC.removes.length || KC.adds.length) && this.mutationCb(KC)
            })), aD(this, "bufferBelongsToIframe", (CC => this.doc === CC.contentDocument)), aD(this, "genTextAreaValueMutation", (CC => {
              let DC = this.attributeMap.get(CC);
              DC || (DC = {
                node: CC,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(DC), this.attributeMap.set(CC, DC));
              const lC = Array.from(BC.childNodes(CC), (CC => BC.textContent(CC) || "")).join("");
              DC.attributes.value = RD({
                element: CC,
                maskInputOptions: this.maskInputOptions,
                tagName: CC.tagName,
                type: uD(CC),
                value: lC,
                maskInputFn: this.maskInputFn
              })
            })), aD(this, "processMutation", (CC => {
              if (!Rl(CC.target, this.mirror, this.slimDOMOptions)) switch (CC.type) {
                case "characterData": {
                  const DC = BC.textContent(CC.target);
                  Xl(CC.target, this.blockClass, this.blockSelector, !1) || DC === CC.oldValue || this.texts.push({
                    value: gD(CC.target, this.maskTextClass, this.maskTextSelector, !0) && DC ? this.maskTextFn ? this.maskTextFn(DC, il(CC.target)) : DC.replace(/[\S]/g, "*") : DC,
                    node: CC.target
                  });
                  break
                }
                case "attributes": {
                  var DC;
                  const oC = CC.target,
                    aC = ED(oC.tagName),
                    PC = CC.attributeName,
                    AC = null !== (DC = CC.attributeNamespace) && void 0 !== DC ? DC : null;
                  let KC = function(CC, DC, lC) {
                      if (!lC) return DC;
                      const oC = CC.getAttributeNodeNS(lC, DC);
                      if (oC) return oC.name;
                      if ("http://www.w3.org/1999/xlink" === lC) return `xlink:${DC}`;
                      if ("http://www.w3.org/XML/1998/namespace" === lC) return `xml:${DC}`;
                      if ("http://www.w3.org/2000/xmlns/" === lC) return "xmlns" === DC ? DC : `xmlns:${DC}`;
                      const aC = CC.lookupPrefix(lC);
                      return aC ? `${aC}:${DC}` : DC
                    }(oC, PC, AC),
                    LC = AC ? oC.getAttributeNS(AC, PC) : CC.target.getAttribute(PC);
                  if ("value" === KC) {
                    const CC = oC,
                      DC = uD(CC);
                    LC = RD({
                      element: CC,
                      maskInputOptions: this.maskInputOptions,
                      tagName: oC.tagName,
                      type: DC,
                      value: LC,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Xl(CC.target, this.blockClass, this.blockSelector, !1) || LC === CC.oldValue) return;
                  let vC = this.attributeMap.get(CC.target);
                  const bC = "iframe" === aC && "src" === KC;
                  if (bC && !this.keepIframeSrcFn(LC) && oC.contentDocument) return;
                  if ("type" === KC && "input" === aC && "password" === (CC.oldValue || "").toLowerCase() && oC.setAttribute("data-rr-is-password", "true"), !mD(aC, KC)) {
                    var lC;
                    vC || (vC = {
                      node: CC.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(vC), this.attributeMap.set(CC.target, vC));
                    const DC = WD(this.doc, aC, ED(KC), LC, oC, this.dataURLOptions);
                    if (bC && !this.keepIframeSrcFn(LC) && (KC = "rr_src"), vC.attributes[KC] = DC, null === (lC = this.generatedAttributes.get(CC.target)) || void 0 === lC || lC.delete(KC), "style" === KC) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (CC) {
                        this.unattachedDoc = this.doc
                      }
                      const DC = this.unattachedDoc.createElement("span"),
                        lC = oC.style;
                      CC.oldValue && (DC.style.cssText = CC.oldValue);
                      for (const CC of Array.from(lC)) {
                        const oC = lC.getPropertyValue(CC),
                          aC = lC.getPropertyPriority(CC);
                        oC !== DC.style.getPropertyValue(CC) || aC !== DC.style.getPropertyPriority(CC) ? vC.styleDiff[CC] = "" === aC ? oC : [oC, aC] : vC._unchangedStyles[CC] = [oC, aC]
                      }
                      for (const CC of Array.from(DC.style)) "" === lC.getPropertyValue(CC) && (vC.styleDiff[CC] = !1)
                    } else if ("open" === KC && "dialog" === aC) {
                      vC.attributes.rr_open_mode = oC.matches("dialog:modal") ? "modal" : "non-modal";
                      let DC = this.generatedAttributes.get(CC.target);
                      DC || (DC = new Set, this.generatedAttributes.set(CC.target, DC)), DC.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Xl(CC.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === CC.target.tagName) return void this.genTextAreaValueMutation(CC.target);
                  CC.addedNodes.forEach((DC => this.genAdds(DC, CC.target))), CC.removedNodes.forEach((DC => {
                    const lC = this.mirror.getId(DC),
                      oC = AD(CC.target) ? this.mirror.getId(BC.host(CC.target)) : this.mirror.getId(CC.target);
                    Xl(CC.target, this.blockClass, this.blockSelector, !1) || Rl(DC, this.mirror, this.slimDOMOptions) || ! function(CC, DC) {
                      return -1 !== DC.getId(CC)
                    }(DC, this.mirror) || (this.addedSet.has(DC) ? (Ml(this.addedSet, DC), this.droppedSet.add(DC)) : this.addedSet.has(CC.target) && -1 === lC || El(CC.target, this.mirror) || (this.movedSet.has(DC) && this.movedMap[Tl(lC, oC)] ? Ml(this.movedSet, DC) : (this.removes.push({
                      parentId: oC,
                      id: lC,
                      isShadow: !(!AD(CC.target) || !KD(CC.target)) || void 0
                    }), function(CC, DC) {
                      const lC = [CC];
                      for (; lC.length;) {
                        const CC = lC.pop();
                        DC.has(CC) || (DC.add(CC), BC.childNodes(CC).forEach((CC => lC.push(CC))))
                      }
                    }(DC, this.removesSubTreeCache))), this.mapRemoves.add(DC))
                  }))
              }
            })), aD(this, "genAdds", ((CC, DC) => {
              if (!this.processedNodeManager.inOtherBuffer(CC, this)) {
                if (this.addedSet.has(CC)) return this.addedSet.delete(CC), void this.addedSet.add(CC);
                if (!this.movedSet.has(CC)) {
                  if (this.mirror.hasNode(CC)) {
                    if (Rl(CC, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(CC);
                    let lC = null;
                    DC && this.mirror.hasNode(DC) && (lC = this.mirror.getId(DC)), lC && -1 !== lC && (this.movedMap[Tl(this.mirror.getId(CC), lC)] = !0)
                  } else this.addedSet.add(CC), this.droppedSet.delete(CC);
                  if (!Xl(CC, this.blockClass, this.blockSelector, !1)) {
                    if (CC.nodeType === CC.TEXT_NODE) return;
                    const DC = BC.childNodes(CC);
                    for (let CC = 0, lC = DC.length; lC > CC; CC++) {
                      const lC = DC[CC];
                      lC && this.genAdds(lC)
                    }
                    if (ul(CC)) {
                      const DC = BC.childNodes(BC.shadowRoot(CC));
                      for (let lC = 0, oC = DC.length; oC > lC; lC++) {
                        const oC = DC[lC];
                        oC && (this.processedNodeManager.add(oC, this), this.genAdds(oC, CC))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(CC) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((DC => {
              this[DC] = CC[DC]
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
            for (const CC of this.mapRemoves) this.mapRemoves.delete(CC), this.mirror.removeNodeFromMap(CC)
          }
          isBlockedAtEmission(CC) {
            const DC = this.blockClass,
              lC = DC && "string" != typeof DC && (DC.global || DC.sticky) ? new RegExp(DC) : null;
            for (; CC;) {
              if (lC && (lC.lastIndex = 0), Xl(CC, lC || DC, this.blockSelector, !0)) return !0;
              const oC = "getRootNode" in CC ? BC.getRootNode(CC) : null;
              CC = (null == oC ? void 0 : oC.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? BC.host(oC) : null
            }
            return !1
          }
        };

      function Ml(CC, DC) {
        const lC = [DC];
        for (; lC.length;) {
          const DC = lC.pop();
          if (CC.delete(DC), DC.nodeType === DC.TEXT_NODE) continue;
          const oC = BC.childNodes(DC);
          for (let CC = 0, aC = oC.length; aC > CC; CC++) {
            const DC = oC[CC];
            DC && lC.push(DC)
          }
        }
      }

      function Il(CC, DC, lC) {
        return 0 !== CC.size && function(CC, DC) {
          const lC = BC.parentNode(DC);
          return !!lC && CC.has(lC)
        }(CC, DC)
      }

      function el(CC, DC) {
        if (0 === CC.size) return !1;
        let lC = BC.parentNode(DC);
        for (; lC;) {
          if (CC.has(lC)) return !0;
          lC = BC.parentNode(lC)
        }
        return !1
      }
      var ql = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Zl ? function() {
            try {
              return CC(...arguments)
            } catch (CC) {
              if (Zl && !0 === Zl(CC, DC)) return;
              throw CC
            }
          } : CC
        },
        tl = [];

      function Fl(CC) {
        try {
          if ("composedPath" in CC) {
            const DC = CC.composedPath();
            if (DC.length) return DC[0]
          } else if ("path" in CC && CC.path.length) return CC.path[0]
        } catch (CC) {}
        return CC && CC.target
      }

      function Jl(CC, DC) {
        const lC = new dl;
        let oC;
        lC.init(CC);
        try {
          oC = new(jC())(ql(lC.processMutations.bind(lC)));
          const aC = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return CC.attributeFilter && CC.attributeFilter.length > 0 && (aC.attributeFilter = CC.attributeFilter), oC.observe(DC, aC), tl.push(lC), {
            observer: oC,
            buffer: lC
          }
        } catch (CC) {
          try {
            null == oC || oC.disconnect(), lC.destroy(), lC.reset()
          } catch (CC) {}
          throw CC
        }
      }

      function Ol(CC) {
        let {
          scrollCb: DC,
          doc: lC,
          mirror: oC,
          blockClass: aC,
          blockSelector: PC,
          sampling: AC
        } = CC;
        const KC = new Map,
          LC = CC => {
            const AC = Fl(CC);
            if (!AC || Xl(AC, aC, PC, !0)) return;
            const LC = oC.getId(AC);
            let vC, bC;
            if (AC === lC && lC.defaultView) {
              const CC = Ql(lC.defaultView);
              vC = CC.left, bC = CC.top
            } else vC = AC.scrollLeft, bC = AC.scrollTop;
            const cC = `${vC},${bC}`;
            KC.get(LC) !== cC && (KC.set(LC, cC), DC({
              id: LC,
              x: vC,
              y: bC
            }))
          },
          vC = [Pl("scroll", ql(cl(ql((CC => LC(CC))), AC.scroll || 100)), lC)];
        return "onscrollend" in lC && vC.push(Pl("scrollend", ql(LC), lC)), () => vC.forEach((CC => CC()))
      }

      function Vl(CC, DC) {
        for (let lC = tl.length - 1; lC >= 0; lC--) {
          const oC = tl[lC];
          if (!oC) continue;
          let aC = oC.bufferBelongsToIframe(CC);
          !aC && DC && DC.has(oC.bufferDoc()) && (aC = !0), aC && (oC.reset(), tl.splice(lC, 1))
        }
      }
      var Hl = ["INPUT", "TEXTAREA", "SELECT"],
        Wl = new WeakMap;

      function ml(CC) {
        return function CC(DC, lC) {
          if (Yl("CSSGroupingRule") && DC.parentRule instanceof CSSGroupingRule || Yl("CSSMediaRule") && DC.parentRule instanceof CSSMediaRule || Yl("CSSSupportsRule") && DC.parentRule instanceof CSSSupportsRule || Yl("CSSConditionRule") && DC.parentRule instanceof CSSConditionRule) {
            const oC = Array.from(DC.parentRule.cssRules).indexOf(DC);
            return lC.unshift(oC), CC(DC.parentRule, lC)
          }
          if (DC.parentStyleSheet) {
            const CC = Array.from(DC.parentStyleSheet.cssRules).indexOf(DC);
            lC.unshift(CC)
          }
          return lC
        }(CC, [])
      }

      function fl(CC, DC, lC) {
        let oC, aC;
        return CC ? (CC.ownerNode ? oC = DC.getId(CC.ownerNode) : aC = lC.getId(CC), {
          styleId: aC,
          id: oC
        }) : {}
      }

      function Gl(CC, DC) {
        let {
          mirror: lC,
          stylesheetManager: oC
        } = CC;
        var aC, PC;
        let AC = null;
        AC = lC.getId("#document" === DC.nodeName ? DC : BC.host(DC));
        const KC = "#document" === DC.nodeName ? null === (aC = DC.defaultView) || void 0 === aC ? void 0 : aC.Document : null === (PC = DC.ownerDocument) || void 0 === PC || null === (PC = PC.defaultView) || void 0 === PC ? void 0 : PC.ShadowRoot,
          LC = (null == KC ? void 0 : KC.prototype) ? Object.getOwnPropertyDescriptor(null == KC ? void 0 : KC.prototype, "adoptedStyleSheets") : void 0;
        return null !== AC && -1 !== AC && KC && LC ? (Object.defineProperty(DC, "adoptedStyleSheets", {
          configurable: LC.configurable,
          enumerable: LC.enumerable,
          get() {
            var CC;
            return null === (CC = LC.get) || void 0 === CC ? void 0 : CC.call(this)
          },
          set(CC) {
            let DC;
            try {
              var lC;
              DC = null === (lC = LC.set) || void 0 === lC ? void 0 : lC.call(this, CC)
            } catch (CC) {
              if (CC && "object" == typeof CC && "NotAllowedError" === CC.name) return;
              throw CC
            }
            if (null !== AC && -1 !== AC) try {
              oC.adoptStyleSheets(CC, AC)
            } catch (CC) {}
            return DC
          }
        }), ql((() => {
          Object.defineProperty(DC, "adoptedStyleSheets", {
            configurable: LC.configurable,
            enumerable: LC.enumerable,
            get: LC.get,
            set: LC.set
          })
        }))) : () => {}
      }
      var gl = new Set;

      function zl(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lC = CC.doc.defaultView;
        if (!lC) return () => {};
        let aC, PC;
        ! function(CC, DC) {
          const {
            mutationCb: lC,
            mousemoveCb: oC,
            mouseInteractionCb: aC,
            scrollCb: PC,
            viewportResizeCb: AC,
            inputCb: KC,
            mediaInteractionCb: LC,
            styleSheetRuleCb: vC,
            styleDeclarationCb: bC,
            canvasMutationCb: cC,
            fontCb: hC,
            selectionCb: kC,
            customElementCb: QC
          } = CC;
          CC.mutationCb = function() {
            DC.mutation && DC.mutation(...arguments), lC(...arguments)
          }, CC.mousemoveCb = function() {
            DC.mousemove && DC.mousemove(...arguments), oC(...arguments)
          }, CC.mouseInteractionCb = function() {
            DC.mouseInteraction && DC.mouseInteraction(...arguments), aC(...arguments)
          }, CC.scrollCb = function() {
            DC.scroll && DC.scroll(...arguments), PC(...arguments)
          }, CC.viewportResizeCb = function() {
            DC.viewportResize && DC.viewportResize(...arguments), AC(...arguments)
          }, CC.inputCb = function() {
            DC.input && DC.input(...arguments), KC(...arguments)
          }, CC.mediaInteractionCb = function() {
            DC.mediaInteaction && DC.mediaInteaction(...arguments), LC(...arguments)
          }, CC.styleSheetRuleCb = function() {
            DC.styleSheetRule && DC.styleSheetRule(...arguments), vC(...arguments)
          }, CC.styleDeclarationCb = function() {
            DC.styleDeclaration && DC.styleDeclaration(...arguments), bC(...arguments)
          }, CC.canvasMutationCb = function() {
            DC.canvasMutation && DC.canvasMutation(...arguments), cC(...arguments)
          }, CC.fontCb = function() {
            DC.font && DC.font(...arguments), hC(...arguments)
          }, CC.selectionCb = function() {
            DC.selection && DC.selection(...arguments), kC(...arguments)
          }, CC.customElementCb = function() {
            DC.customElement && DC.customElement(...arguments), QC(...arguments)
          }
        }(CC, DC);
        const AC = [],
          KC = ql((() => {
            try {
              if (PC) try {
                PC.destroy(), PC.reset()
              } finally {
                const CC = tl.indexOf(PC); - 1 !== CC && tl.splice(CC, 1)
              }
              CC.shadowDomManager.resetForDoc(CC.doc), null == aC || aC.disconnect()
            } finally {
              Ll(AC)
            }
          })),
          cC = (CC, DC) => {
            const lC = ql((() => {
              try {
                return DC()
              } catch (DC) {
                throw gl.add(CC), DC
              }
            }))();
            "function" == typeof lC && AC.push(lC)
          };
        try {
          if (CC.recordDOM && cC("mutation", (() => {
              const DC = Jl(CC, CC.doc);
              aC = DC.observer, PC = DC.buffer
            })), cC("move", (() => function(CC) {
              let {
                mousemoveCb: DC,
                sampling: lC,
                doc: oC,
                mirror: aC
              } = CC;
              if (!1 === lC.mousemove) return () => {};
              const PC = "number" == typeof lC.mousemove ? lC.mousemove : 50,
                AC = "number" == typeof lC.mousemoveCallback ? lC.mousemoveCallback : 500;
              let KC, vC = [];
              const bC = cl(ql((CC => {
                  const lC = Date.now() - KC;
                  DC(vC.map((CC => (CC.timeOffset -= lC, CC))), CC), vC = [], KC = null
                })), AC),
                cC = ql(cl(ql((CC => {
                  const DC = Fl(CC),
                    {
                      clientX: lC,
                      clientY: oC
                    } = xl(CC) ? CC.changedTouches[0] : CC;
                  KC || (KC = kl()), vC.push({
                    x: lC,
                    y: oC,
                    id: aC.getId(DC),
                    timeOffset: kl() - KC
                  }), bC("undefined" != typeof DragEvent && CC instanceof DragEvent ? LC.Drag : CC instanceof MouseEvent ? LC.MouseMove : LC.TouchMove)
                })), PC, {
                  trailing: !1
                })),
                hC = [Pl("mousemove", cC, oC), Pl("touchmove", cC, oC), Pl("drag", cC, oC)];
              return ql((() => {
                hC.forEach((CC => CC()))
              }))
            }(CC))), cC("mouseInteraction", (() => function(CC) {
              let {
                mouseInteractionCb: DC,
                doc: lC,
                mirror: aC,
                blockClass: PC,
                blockSelector: AC,
                sampling: KC
              } = CC;
              if (!1 === KC.mouseInteraction) return () => {};
              const LC = !0 === KC.mouseInteraction || void 0 === KC.mouseInteraction ? {} : KC.mouseInteraction,
                cC = [];
              let hC = null;
              return Object.keys(vC).filter((CC => Number.isNaN(Number(CC)) && !CC.endsWith("_Departed") && !1 !== LC[CC])).forEach((CC => {
                let KC = ED(CC);
                const LC = (CC => lC => {
                  const KC = Fl(lC);
                  if (Xl(KC, PC, AC, !0)) return;
                  let LC = null,
                    cC = CC;
                  if ("pointerType" in lC) {
                    switch (lC.pointerType) {
                      case "mouse":
                        LC = bC.Mouse;
                        break;
                      case "touch":
                        LC = bC.Touch;
                        break;
                      case "pen":
                        LC = bC.Pen
                    }
                    LC === bC.Touch && (vC[CC] === vC.MouseDown ? cC = "TouchStart" : vC[CC] === vC.MouseUp && (cC = "TouchEnd"))
                  } else xl(lC) && (LC = bC.Touch);
                  null !== LC ? (hC = LC, (cC.startsWith("Touch") && LC === bC.Touch || cC.startsWith("Mouse") && LC === bC.Mouse) && (LC = null)) : vC[CC] === vC.Click && (LC = hC, hC = null);
                  const kC = xl(lC) ? lC.changedTouches[0] : lC;
                  if (!kC) return;
                  const QC = aC.getId(KC),
                    {
                      clientX: rC,
                      clientY: yC
                    } = kC;
                  ql(DC)(oC({
                    type: vC[cC],
                    id: QC,
                    x: rC,
                    y: yC
                  }, null !== LC && {
                    pointerType: LC
                  }))
                })(CC);
                if (window.PointerEvent) switch (vC[CC]) {
                  case vC.MouseDown:
                  case vC.MouseUp:
                    KC = KC.replace("mouse", "pointer");
                    break;
                  case vC.TouchStart:
                  case vC.TouchEnd:
                    return
                }
                cC.push(Pl(KC, LC, lC))
              })), ql((() => {
                cC.forEach((CC => CC()))
              }))
            }(CC))), cC("scroll", (() => Ol(CC))), cC("viewportResize", (() => function(CC, DC) {
              let {
                viewportResizeCb: lC
              } = CC, {
                win: oC
              } = DC, aC = -1, PC = -1;
              return Pl("resize", ql(cl(ql((() => {
                const CC = rl(),
                  DC = yl();
                aC === CC && PC === DC || (lC({
                  width: Number(DC),
                  height: Number(CC)
                }), aC = CC, PC = DC)
              })), 200)), oC)
            }(CC, {
              win: lC
            }))), cC("input", (() => function(CC) {
              let {
                inputCb: DC,
                doc: lC,
                mirror: aC,
                blockClass: PC,
                blockSelector: AC,
                ignoreClass: KC,
                ignoreSelector: LC,
                maskInputOptions: vC,
                maskInputFn: bC,
                sampling: cC,
                userTriggeredOnInput: hC
              } = CC;

              function kC(CC) {
                let DC = Fl(CC);
                const oC = CC.isTrusted,
                  aC = lC.defaultView;
                if (DC && aC && !(DC instanceof aC.HTMLElement)) return;
                const cC = DC && DC.tagName;
                if (DC && "OPTION" === cC && (DC = BC.parentElement(DC)), !DC || !cC || 0 > Hl.indexOf(cC) || Xl(DC, PC, AC, !0)) return;
                if (DC.classList.contains(KC) || LC && DC.matches(LC)) return;
                let kC = DC.value,
                  rC = !1;
                const yC = uD(DC) || "";
                "radio" === yC || "checkbox" === yC ? rC = DC.checked : (vC[cC.toLowerCase()] || vC[yC]) && (kC = RD({
                  element: DC,
                  maskInputOptions: vC,
                  tagName: cC,
                  type: yC,
                  value: kC,
                  maskInputFn: bC
                })), QC(DC, hC ? {
                  text: kC,
                  isChecked: rC,
                  userTriggered: oC
                } : {
                  text: kC,
                  isChecked: rC
                });
                const iC = DC.name;
                "radio" === yC && iC && rC && lC.querySelectorAll(`input[type="radio"][name="${iC}"]`).forEach((CC => {
                  if (CC !== DC) {
                    const DC = CC.value;
                    QC(CC, hC ? {
                      text: DC,
                      isChecked: !rC,
                      userTriggered: !1
                    } : {
                      text: DC,
                      isChecked: !rC
                    })
                  }
                }))
              }

              function QC(CC, lC) {
                const PC = Wl.get(CC);
                if (!PC || PC.text !== lC.text || PC.isChecked !== lC.isChecked) {
                  Wl.set(CC, lC);
                  const PC = aC.getId(CC);
                  ql(DC)(oC(oC({}, lC), {}, {
                    id: PC
                  }))
                }
              }
              const rC = ("last" === cC.input ? ["change"] : ["input", "change"]).map((CC => Pl(CC, ql(kC), lC))),
                yC = lC.defaultView;
              if (!yC) return () => {
                rC.forEach((CC => CC()))
              };
              const iC = yC.Object.getOwnPropertyDescriptor(yC.HTMLInputElement.prototype, "value");
              return iC && iC.set && rC.push(...[
                [yC.HTMLInputElement.prototype, "value"],
                [yC.HTMLInputElement.prototype, "checked"],
                [yC.HTMLSelectElement.prototype, "value"],
                [yC.HTMLTextAreaElement.prototype, "value"],
                [yC.HTMLSelectElement.prototype, "selectedIndex"],
                [yC.HTMLOptionElement.prototype, "selected"]
              ].map((CC => hl(CC[0], CC[1], {
                set() {
                  ql(kC)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, yC)))), ql((() => {
                Ll(rC)
              }))
            }(CC))), cC("mediaInteraction", (() => function(CC) {
              let {
                mediaInteractionCb: DC,
                blockClass: lC,
                blockSelector: oC,
                mirror: aC,
                sampling: PC,
                doc: AC
              } = CC;
              const KC = ql((CC => cl(ql((PC => {
                  const AC = Fl(PC);
                  if (!AC || Xl(AC, lC, oC, !0)) return;
                  const {
                    currentTime: KC,
                    volume: LC,
                    muted: vC,
                    playbackRate: bC,
                    loop: cC
                  } = AC;
                  DC({
                    type: CC,
                    id: aC.getId(AC),
                    currentTime: KC,
                    volume: LC,
                    muted: vC,
                    playbackRate: bC,
                    loop: cC
                  })
                })), PC.media || 500))),
                LC = [Pl("play", KC(hC.Play), AC), Pl("pause", KC(hC.Pause), AC), Pl("seeked", KC(hC.Seeked), AC), Pl("volumechange", KC(hC.VolumeChange), AC), Pl("ratechange", KC(hC.RateChange), AC)];
              return ql((() => {
                LC.forEach((CC => CC()))
              }))
            }(CC))), CC.recordDOM) {
            const DC = function(CC) {
              const DC = new Map,
                lC = new Set;
              let oC = !0;
              const aC = CC => {
                  if (oC) try {
                    CC()
                  } catch (CC) {}
                },
                PC = CC => {
                  var lC;
                  const oC = DC.get(CC);
                  if (oC) {
                    for (; null === (lC = oC[0]) || void 0 === lC ? void 0 : lC.ready;) {
                      const CC = oC.shift();
                      (null == CC ? void 0 : CC.emit) && aC(CC.emit)
                    }
                    0 === oC.length && DC.delete(CC)
                  }
                };
              return {
                queueMutation(CC, lC) {
                  if (!CC) return void aC(lC);
                  const oC = DC.get(CC);
                  oC ? (oC.push({
                    emit: lC,
                    ready: !0
                  }), PC(CC)) : aC(lC)
                },
                queuePendingMutation(AC, KC, LC) {
                  if (!oC) return () => {};
                  let vC = DC.get(AC);
                  vC || (vC = [], DC.set(AC, vC));
                  const bC = {
                    emit: KC,
                    ready: !1
                  };
                  vC.push(bC);
                  let cC, hC = !1,
                    kC = !1;
                  const QC = () => {
                    hC || kC || (hC = !0, void 0 !== cC && lC.delete(cC), bC.ready = !0, bC.emit = void 0, PC(AC))
                  };
                  try {
                    cC = CC.setTimeout(QC, 5e3), hC || kC ? CC.clearTimeout(cC) : lC.add(cC)
                  } catch (CC) {
                    QC()
                  }
                  return DC => {
                    !kC && oC && (kC = !0, void 0 !== cC && (CC.clearTimeout(cC), lC.delete(cC)), hC ? DC && aC(LC) : (bC.ready = !0, DC || (bC.emit = void 0), PC(AC)))
                  }
                },
                reset() {
                  oC = !1, lC.forEach((DC => CC.clearTimeout(DC))), lC.clear(), DC.clear()
                }
              }
            }(lC);
            AC.push(DC.reset), cC("styleSheet", (() => function(CC, DC) {
              let {
                styleSheetRuleCb: lC,
                mirror: oC,
                stylesheetManager: aC
              } = CC, {
                win: PC,
                mutationQueue: AC
              } = DC;
              if (!PC.CSSStyleSheet || !PC.CSSStyleSheet.prototype) return () => {};
              const KC = PC.CSSStyleSheet.prototype.insertRule;
              PC.CSSStyleSheet.prototype.insertRule = new Proxy(KC, {
                apply: ql(((CC, DC, PC) => {
                  const [KC] = PC, LC = CC.apply(DC, PC);
                  aC.onCssomSheetMutation(DC);
                  const {
                    id: vC,
                    styleId: bC
                  } = fl(DC, oC, aC.styleMirror);
                  return (vC && -1 !== vC || bC && -1 !== bC) && AC.queueMutation(DC, (() => lC({
                    id: vC,
                    styleId: bC,
                    adds: [{
                      rule: KC,
                      index: LC
                    }]
                  }))), LC
                }), "host")
              }), PC.CSSStyleSheet.prototype.addRule = function(CC, DC) {
                let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return PC.CSSStyleSheet.prototype.insertRule.apply(this, [`${CC} { ${DC} }`, lC])
              };
              const LC = PC.CSSStyleSheet.prototype.deleteRule;
              let vC, bC;
              PC.CSSStyleSheet.prototype.deleteRule = new Proxy(LC, {
                apply: ql(((CC, DC, PC) => {
                  const [KC] = PC, LC = CC.apply(DC, PC);
                  aC.onCssomSheetMutation(DC);
                  const {
                    id: vC,
                    styleId: bC
                  } = fl(DC, oC, aC.styleMirror);
                  return (vC && -1 !== vC || bC && -1 !== bC) && AC.queueMutation(DC, (() => lC({
                    id: vC,
                    styleId: bC,
                    removes: [{
                      index: KC
                    }]
                  }))), LC
                }), "host")
              }), PC.CSSStyleSheet.prototype.removeRule = function(CC) {
                return PC.CSSStyleSheet.prototype.deleteRule.apply(this, [CC])
              }, PC.CSSStyleSheet.prototype.replace && (vC = PC.CSSStyleSheet.prototype.replace, PC.CSSStyleSheet.prototype.replace = new Proxy(vC, {
                apply: ql(((CC, DC, PC) => {
                  const [KC] = PC, LC = CC.apply(DC, PC);
                  try {
                    const CC = null == LC ? void 0 : LC.then;
                    if (DC.ownerNode || !LC || "function" != typeof CC) return LC;
                    aC.onCssomSheetMutation(DC);
                    const {
                      id: PC,
                      styleId: vC
                    } = fl(DC, oC, aC.styleMirror);
                    if (!(PC && -1 !== PC || vC && -1 !== vC)) return LC;
                    const bC = AC.queuePendingMutation(DC, (() => lC({
                      id: PC,
                      styleId: vC,
                      replace: KC
                    })), (() => {
                      const CC = cD(DC);
                      null !== CC && lC({
                        id: PC,
                        styleId: vC,
                        replace: CC
                      })
                    }));
                    try {
                      CC.call(LC, (() => bC(!0)), (() => bC(!1)))
                    } catch (lC) {
                      bC(!1)
                    }
                  } catch (lC) {}
                  return LC
                }), "host")
              })), PC.CSSStyleSheet.prototype.replaceSync && (bC = PC.CSSStyleSheet.prototype.replaceSync, PC.CSSStyleSheet.prototype.replaceSync = new Proxy(bC, {
                apply: ql(((CC, DC, PC) => {
                  const [KC] = PC, LC = CC.apply(DC, PC);
                  aC.onCssomSheetMutation(DC);
                  const {
                    id: vC,
                    styleId: bC
                  } = fl(DC, oC, aC.styleMirror);
                  return (vC && -1 !== vC || bC && -1 !== bC) && AC.queueMutation(DC, (() => lC({
                    id: vC,
                    styleId: bC,
                    replaceSync: KC
                  }))), LC
                }), "host")
              }));
              const cC = {};
              Nl("CSSGroupingRule") ? cC.CSSGroupingRule = PC.CSSGroupingRule : (Nl("CSSMediaRule") && (cC.CSSMediaRule = PC.CSSMediaRule), Nl("CSSConditionRule") && (cC.CSSConditionRule = PC.CSSConditionRule), Nl("CSSSupportsRule") && (cC.CSSSupportsRule = PC.CSSSupportsRule));
              const hC = {};
              return Object.entries(cC).forEach((CC => {
                let [DC, PC] = CC;
                hC[DC] = {
                  insertRule: PC.prototype.insertRule,
                  deleteRule: PC.prototype.deleteRule
                }, PC.prototype.insertRule = new Proxy(hC[DC].insertRule, {
                  apply: ql(((CC, DC, PC) => {
                    const [KC] = PC, LC = CC.apply(DC, PC);
                    aC.onCssomSheetMutation(DC.parentStyleSheet);
                    const {
                      id: vC,
                      styleId: bC
                    } = fl(DC.parentStyleSheet, oC, aC.styleMirror);
                    if (DC.parentStyleSheet && (vC && -1 !== vC || bC && -1 !== bC)) {
                      const CC = [...ml(DC), LC];
                      AC.queueMutation(DC.parentStyleSheet, (() => lC({
                        id: vC,
                        styleId: bC,
                        adds: [{
                          rule: KC,
                          index: CC
                        }]
                      })))
                    }
                    return LC
                  }), "host")
                }), PC.prototype.deleteRule = new Proxy(hC[DC].deleteRule, {
                  apply: ql(((CC, DC, PC) => {
                    const [KC] = PC, LC = CC.apply(DC, PC);
                    aC.onCssomSheetMutation(DC.parentStyleSheet);
                    const {
                      id: vC,
                      styleId: bC
                    } = fl(DC.parentStyleSheet, oC, aC.styleMirror);
                    if (DC.parentStyleSheet && (vC && -1 !== vC || bC && -1 !== bC)) {
                      const CC = [...ml(DC), KC];
                      AC.queueMutation(DC.parentStyleSheet, (() => lC({
                        id: vC,
                        styleId: bC,
                        removes: [{
                          index: CC
                        }]
                      })))
                    }
                    return LC
                  }), "host")
                })
              })), ql((() => {
                PC.CSSStyleSheet.prototype.insertRule = KC, PC.CSSStyleSheet.prototype.deleteRule = LC, vC && (PC.CSSStyleSheet.prototype.replace = vC), bC && (PC.CSSStyleSheet.prototype.replaceSync = bC), Object.entries(cC).forEach((CC => {
                  let [DC, lC] = CC;
                  lC.prototype.insertRule = hC[DC].insertRule, lC.prototype.deleteRule = hC[DC].deleteRule
                }))
              }))
            }(CC, {
              win: lC,
              mutationQueue: DC
            }))), cC("adoptedStyleSheet", (() => Gl(CC, CC.doc))), cC("styleDeclaration", (() => function(CC, DC) {
              let {
                styleDeclarationCb: lC,
                mirror: oC,
                ignoreCSSAttributes: aC,
                stylesheetManager: PC
              } = CC, {
                win: AC,
                mutationQueue: KC
              } = DC;
              const LC = AC.CSSStyleDeclaration.prototype.setProperty;
              AC.CSSStyleDeclaration.prototype.setProperty = new Proxy(LC, {
                apply: ql(((CC, DC, AC) => {
                  var LC;
                  const [vC, bC, cC] = AC, hC = CC.apply(DC, AC);
                  if (aC.has(vC)) return hC;
                  const kC = null === (LC = DC.parentRule) || void 0 === LC ? void 0 : LC.parentStyleSheet;
                  PC.onCssomSheetMutation(kC);
                  const {
                    id: QC,
                    styleId: rC
                  } = fl(kC, oC, PC.styleMirror);
                  if (QC && -1 !== QC || rC && -1 !== rC) {
                    const CC = ml(DC.parentRule);
                    KC.queueMutation(kC, (() => lC({
                      id: QC,
                      styleId: rC,
                      set: {
                        property: vC,
                        value: bC,
                        priority: cC
                      },
                      index: CC
                    })))
                  }
                  return hC
                }), "host")
              });
              const vC = AC.CSSStyleDeclaration.prototype.removeProperty;
              return AC.CSSStyleDeclaration.prototype.removeProperty = new Proxy(vC, {
                apply: ql(((CC, DC, AC) => {
                  var LC;
                  const [vC] = AC, bC = CC.apply(DC, AC);
                  if (aC.has(vC)) return bC;
                  const cC = null === (LC = DC.parentRule) || void 0 === LC ? void 0 : LC.parentStyleSheet;
                  PC.onCssomSheetMutation(cC);
                  const {
                    id: hC,
                    styleId: kC
                  } = fl(cC, oC, PC.styleMirror);
                  if (hC && -1 !== hC || kC && -1 !== kC) {
                    const CC = ml(DC.parentRule);
                    KC.queueMutation(cC, (() => lC({
                      id: hC,
                      styleId: kC,
                      remove: {
                        property: vC
                      },
                      index: CC
                    })))
                  }
                  return bC
                }), "host")
              }), ql((() => {
                AC.CSSStyleDeclaration.prototype.setProperty = LC, AC.CSSStyleDeclaration.prototype.removeProperty = vC
              }))
            }(CC, {
              win: lC,
              mutationQueue: DC
            }))), CC.collectFonts && cC("font", (() => function(CC) {
              let {
                fontCb: DC,
                doc: lC
              } = CC;
              const oC = lC.defaultView;
              if (!oC) return () => {};
              const aC = [],
                PC = new WeakMap,
                AC = oC.FontFace;
              oC.FontFace = function(CC, DC, lC) {
                const oC = new AC(CC, DC, lC);
                return PC.set(oC, {
                  family: CC,
                  buffer: "string" != typeof DC,
                  descriptors: lC,
                  fontSource: "string" == typeof DC ? DC : JSON.stringify(Array.from(new Uint8Array(DC)))
                }), oC
              };
              const KC = SC(lC.fonts, "add", (function(CC) {
                return function(lC) {
                  return setTimeout(ql((() => {
                    const CC = PC.get(lC);
                    CC && (DC(CC), PC.delete(lC))
                  })), 0), CC.apply(this, [lC])
                }
              }));
              return aC.push((() => {
                oC.FontFace = AC
              })), aC.push(KC), ql((() => {
                aC.forEach((CC => CC()))
              }))
            }(CC)))
          }
          cC("selection", (() => function(CC) {
            const {
              doc: DC,
              mirror: lC,
              blockClass: oC,
              blockSelector: aC,
              selectionCb: PC
            } = CC;
            let AC = !0;
            const KC = ql((() => {
              const CC = DC.getSelection();
              if (!CC || AC && (null == CC ? void 0 : CC.isCollapsed)) return;
              AC = CC.isCollapsed || !1;
              const KC = [],
                LC = CC.rangeCount || 0;
              for (let DC = 0; LC > DC; DC++) {
                const {
                  startContainer: PC,
                  startOffset: AC,
                  endContainer: LC,
                  endOffset: vC
                } = CC.getRangeAt(DC);
                Xl(PC, oC, aC, !0) || Xl(LC, oC, aC, !0) || KC.push({
                  start: lC.getId(PC),
                  startOffset: AC,
                  end: lC.getId(LC),
                  endOffset: vC
                })
              }
              PC({
                Ey: KC
              })
            }));
            return KC(), Pl("selectionchange", KC)
          }(CC))), cC("customElement", (() => function(CC) {
            let {
              doc: DC,
              customElementCb: lC
            } = CC;
            const oC = DC.defaultView;
            return oC && oC.customElements ? SC(oC.customElements, "define", (function(CC) {
              return function(DC, oC, aC) {
                try {
                  lC({
                    define: {
                      name: DC
                    }
                  })
                } catch (CC) {
                  console.warn(`Custom element callback failed for ${DC}`)
                }
                return CC.apply(this, [DC, oC, aC])
              }
            })) : () => {}
          }(CC)));
          for (const DC of CC.plugins) cC(`plugin:${DC.name}`, (() => DC.observer(DC.callback, lC, DC.options)))
        } catch (CC) {
          try {
            KC()
          } catch (CC) {}
          throw CC
        }
        return KC
      }

      function Yl(CC) {
        return void 0 !== window[CC]
      }

      function Nl(CC) {
        return Boolean(void 0 !== window[CC] && window[CC].prototype && "insertRule" in window[CC].prototype && "deleteRule" in window[CC].prototype)
      }
      var pl = class {
          constructor(CC) {
            aD(this, "generateIdFn", void 0), aD(this, "iframeRemoteIdToLocalIdMap", new WeakMap), aD(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = CC
          }
          getId(CC, DC, lC, oC) {
            if (0 > DC) return DC;
            const aC = lC || this.getRemoteIdToLocalIdMap(CC),
              PC = oC || this.getLocalIdToRemoteIdMap(CC);
            let AC = aC.get(DC);
            return void 0 === AC && (AC = this.generateIdFn(), aC.set(DC, AC), PC.set(AC, DC)), AC
          }
          getIds(CC, DC) {
            const lC = this.getRemoteIdToLocalIdMap(CC),
              oC = this.getLocalIdToRemoteIdMap(CC);
            return DC.map((DC => this.getId(CC, DC, lC, oC)))
          }
          getRemoteId(CC, DC, lC) {
            var oC;
            return "number" != typeof DC || 0 > DC ? DC : null !== (oC = (lC || this.getLocalIdToRemoteIdMap(CC)).get(DC)) && void 0 !== oC ? oC : -1
          }
          getRemoteIds(CC, DC) {
            const lC = this.getLocalIdToRemoteIdMap(CC);
            return DC.map((DC => this.getRemoteId(CC, DC, lC)))
          }
          reset(CC) {
            if (!CC) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(CC), this.iframeLocalIdToRemoteIdMap.delete(CC)
          }
          getRemoteIdToLocalIdMap(CC) {
            let DC = this.iframeRemoteIdToLocalIdMap.get(CC);
            return DC || (DC = new Map, this.iframeRemoteIdToLocalIdMap.set(CC, DC)), DC
          }
          getLocalIdToRemoteIdMap(CC) {
            let DC = this.iframeLocalIdToRemoteIdMap.get(CC);
            return DC || (DC = new Map, this.iframeLocalIdToRemoteIdMap.set(CC, DC)), DC
          }
        },
        Co = class {
          constructor(CC) {
            aD(this, "iframes", new WeakMap), aD(this, "crossOriginIframeMap", new WeakMap), aD(this, "crossOriginIframeMirror", new pl(eD)), aD(this, "crossOriginIframeStyleMirror", void 0), aD(this, "crossOriginIframeRootIdMap", new WeakMap), aD(this, "mirror", void 0), aD(this, "mutationCb", void 0), aD(this, "wrappedEmit", void 0), aD(this, "loadListener", void 0), aD(this, "pageHideListener", void 0), aD(this, "stylesheetManager", void 0), aD(this, "recordCrossOriginIframes", void 0), aD(this, "messageHandler", void 0), aD(this, "nestedIframeListeners", new Map), aD(this, "attachedWindows", new WeakMap), aD(this, "attachedDocuments", new WeakMap), aD(this, "attachedIframes", new Map), aD(this, "loadListenerDisposers", new WeakMap), aD(this, "iframeElementsById", new Map), aD(this, "pageHideHandlers", new WeakMap), this.mutationCb = CC.mutationCb, this.wrappedEmit = CC.wrappedEmit, this.stylesheetManager = CC.stylesheetManager, this.recordCrossOriginIframes = CC.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new pl(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = CC.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(CC) {
            this.iframes.set(CC, !0), CC.contentWindow && this.crossOriginIframeMap.set(CC.contentWindow, CC)
          }
          registerLoadListenerDisposer(CC, DC) {
            let lC = this.loadListenerDisposers.get(CC);
            lC || (lC = new Set, this.loadListenerDisposers.set(CC, lC)), lC.add(DC);
            const oC = this.mirror.getId(CC); - 1 !== oC && this.iframeElementsById.set(oC, CC)
          }
          getIframeElementById(CC) {
            var DC, lC, oC;
            return null !== (DC = null !== (lC = null === (oC = this.attachedIframes.get(CC)) || void 0 === oC ? void 0 : oC.element) && void 0 !== lC ? lC : this.iframeElementsById.get(CC)) && void 0 !== DC ? DC : null
          }
          forgetIframeId(CC) {
            this.attachedIframes.delete(CC), this.iframeElementsById.delete(CC)
          }
          disposeLoadListeners(CC) {
            const DC = this.loadListenerDisposers.get(CC);
            DC && (DC.forEach((CC => Kl(CC))), this.loadListenerDisposers.delete(CC))
          }
          removePageHideListener(CC) {
            const DC = this.pageHideHandlers.get(CC);
            DC && (DC.forEach((CC => {
              let {
                win: DC,
                handler: lC
              } = CC;
              Al(DC, "pagehide", lC)
            })), this.pageHideHandlers.delete(CC))
          }
          addLoadListener(CC) {
            this.loadListener = CC
          }
          addPageHideListener(CC) {
            this.pageHideListener = CC
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(CC, DC) {
            const lC = this.mirror.getId(CC);
            return this.attachedIframes.set(lC, {
              element: CC,
              content: DC
            }), lC
          }
          attachIframe(CC, DC) {
            var lC;
            const oC = this.trackIframeContent(CC, DC);
            if (CC.contentDocument) {
              let DC = this.attachedDocuments.get(CC);
              DC || (DC = new Set, this.attachedDocuments.set(CC, DC)), DC.add(CC.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: oC,
                nextId: null,
                node: DC
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const aC = CC.contentWindow;
            if (this.recordCrossOriginIframes && aC && !this.nestedIframeListeners.has(aC)) {
              const DC = this.handleMessage.bind(this);
              Kl((() => {
                aC.addEventListener("message", DC), this.nestedIframeListeners.set(aC, DC);
                let lC = this.attachedWindows.get(CC);
                lC || (lC = new Set, this.attachedWindows.set(CC, lC)), lC.add(aC)
              }))
            }
            Kl((() => {
              const DC = CC.contentWindow;
              if (!DC) return;
              let lC = this.pageHideHandlers.get(CC);
              if (lC)
                for (const CC of lC)
                  if (CC.win === DC) return;
              const oC = () => {
                var DC;
                null === (DC = this.pageHideListener) || void 0 === DC || DC.call(this, CC), CC.contentDocument && this.mirror.removeNodeFromMap(CC.contentDocument)
              };
              DC.addEventListener("pagehide", oC), lC || (lC = new Set, this.pageHideHandlers.set(CC, lC)), lC.add({
                win: DC,
                handler: oC
              })
            })), null === (lC = this.loadListener) || void 0 === lC || lC.call(this, CC), CC.contentDocument && CC.contentDocument.adoptedStyleSheets && CC.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(CC.contentDocument.adoptedStyleSheets, this.mirror.getId(CC.contentDocument))
          }
          handleMessage(CC) {
            const DC = CC;
            if ("rrweb" !== DC.data.type || DC.origin !== DC.data.origin) return;
            if (!CC.source) return;
            const lC = this.crossOriginIframeMap.get(CC.source);
            if (!lC) return;
            const oC = this.transformCrossOriginEvent(lC, DC.data.event);
            oC && this.wrappedEmit(oC, DC.data.isCheckout)
          }
          transformCrossOriginEvent(CC, DC) {
            switch (DC.type) {
              case KC.FullSnapshot: {
                this.crossOriginIframeMirror.reset(CC), this.crossOriginIframeStyleMirror.reset(CC), this.replaceIdOnNode(DC.data.node, CC);
                const lC = DC.data.node.id;
                return this.crossOriginIframeRootIdMap.set(CC, lC), this.patchRootIdOnNode(DC.data.node, lC), this.trackIframeContent(CC, DC.data.node), {
                  timestamp: DC.timestamp,
                  type: KC.IncrementalSnapshot,
                  data: {
                    source: LC.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(CC),
                      nextId: null,
                      node: DC.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case KC.Meta:
              case KC.Load:
              case KC.DomContentLoaded:
                return !1;
              case KC.Plugin:
                return DC;
              case KC.Custom:
                return this.replaceIds(DC.data.payload, CC, ["id", "parentId", "previousId", "nextId"]), DC;
              case KC.IncrementalSnapshot:
                switch (DC.data.source) {
                  case LC.Mutation:
                    return DC.data.adds.forEach((DC => {
                      this.replaceIds(DC, CC, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(DC.node, CC);
                      const lC = this.crossOriginIframeRootIdMap.get(CC);
                      lC && this.patchRootIdOnNode(DC.node, lC)
                    })), DC.data.removes.forEach((DC => {
                      this.replaceIds(DC, CC, ["parentId", "id"])
                    })), DC.data.attributes.forEach((DC => {
                      this.replaceIds(DC, CC, ["id"])
                    })), DC.data.texts.forEach((DC => {
                      this.replaceIds(DC, CC, ["id"])
                    })), DC;
                  case LC.Drag:
                  case LC.TouchMove:
                  case LC.MouseMove:
                    return DC.data.positions.forEach((DC => {
                      this.replaceIds(DC, CC, ["id"])
                    })), DC;
                  case LC.ViewportResize:
                    return !1;
                  case LC.MediaInteraction:
                  case LC.MouseInteraction:
                  case LC.Scroll:
                  case LC.CanvasMutation:
                  case LC.Input:
                    return this.replaceIds(DC.data, CC, ["id"]), DC;
                  case LC.StyleSheetRule:
                  case LC.StyleDeclaration:
                    return this.replaceIds(DC.data, CC, ["id"]), this.replaceStyleIds(DC.data, CC, ["styleId"]), DC;
                  case LC.Font:
                    return DC;
                  case LC.Selection:
                    return DC.data.Ey.forEach((DC => {
                      this.replaceIds(DC, CC, ["start", "end"])
                    })), DC;
                  case LC.AdoptedStyleSheet:
                    var lC;
                    return this.replaceIds(DC.data, CC, ["id"]), this.replaceStyleIds(DC.data, CC, ["styleIds"]), null === (lC = DC.data.styles) || void 0 === lC || lC.forEach((DC => {
                      this.replaceStyleIds(DC, CC, ["styleId"])
                    })), DC
                }
            }
            return !1
          }
          replace(CC, DC, lC, oC) {
            for (const aC of oC)(Array.isArray(DC[aC]) || "number" == typeof DC[aC]) && (DC[aC] = Array.isArray(DC[aC]) ? CC.getIds(lC, DC[aC]) : CC.getId(lC, DC[aC]));
            return DC
          }
          replaceIds(CC, DC, lC) {
            return this.replace(this.crossOriginIframeMirror, CC, DC, lC)
          }
          replaceStyleIds(CC, DC, lC) {
            return this.replace(this.crossOriginIframeStyleMirror, CC, DC, lC)
          }
          replaceIdOnNode(CC, DC) {
            this.replaceIds(CC, DC, ["id", "rootId"]), "childNodes" in CC && CC.childNodes.forEach((CC => {
              this.replaceIdOnNode(CC, DC)
            }))
          }
          patchRootIdOnNode(CC, DC) {
            CC.type === kC.Document || CC.rootId || (CC.rootId = DC), "childNodes" in CC && CC.childNodes.forEach((CC => {
              this.patchRootIdOnNode(CC, DC)
            }))
          }
          removeIframeById(CC) {
            const DC = this.attachedIframes.get(CC),
              lC = (null == DC ? void 0 : DC.element) || this.iframeElementsById.get(CC) || this.mirror.naC(CC);
            if (this.iframeElementsById.delete(CC), lC) {
              const CC = lC.contentWindow,
                DC = this.attachedWindows.get(lC);
              DC && (DC.forEach((CC => {
                const DC = this.nestedIframeListeners.get(CC);
                DC && (Al(CC, "message", DC), this.nestedIframeListeners.delete(CC)), this.crossOriginIframeMap.delete(CC)
              })), this.attachedWindows.delete(lC)), CC && this.nestedIframeListeners.has(CC) && (Al(CC, "message", this.nestedIframeListeners.get(CC)), this.nestedIframeListeners.delete(CC)), CC && this.crossOriginIframeMap.delete(CC), this.iframes.delete(lC), this.disposeLoadListeners(lC), this.removePageHideListener(lC);
              const oC = this.attachedDocuments.get(lC);
              oC && (oC.forEach((CC => {
                Kl((() => this.mirror.removeNodeFromMap(CC)))
              })), Kl((() => Vl(lC, oC))), this.attachedDocuments.delete(lC))
            }
            DC && this.attachedIframes.delete(CC)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const CC = [];
            this.attachedIframes.forEach(((DC, lC) => {
              this.mirror.has(lC) || CC.push(lC)
            })), CC.forEach((CC => this.removeIframeById(CC)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((CC, DC) => {
              let {
                content: lC
              } = CC;
              this.mirror.has(DC) ? this.mutationCb({
                adds: [{
                  parentId: DC,
                  nextId: null,
                  node: lC
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(DC)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Al(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((CC, DC) => {
              Al(DC, "message", CC)
            })), this.nestedIframeListeners.clear();
            const CC = new Set;
            this.iframeElementsById.forEach((DC => CC.add(DC))), this.attachedIframes.forEach((DC => {
              let {
                element: lC
              } = DC;
              return CC.add(lC)
            })), CC.forEach((CC => {
              this.disposeLoadListeners(CC), this.removePageHideListener(CC)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Do = class {
          constructor(CC) {
            aD(this, "shadowDoms", new WeakSet), aD(this, "mutationCb", void 0), aD(this, "scrollCb", void 0), aD(this, "bypassOptions", void 0), aD(this, "mirror", void 0), aD(this, "restoreHandlers", []), this.mutationCb = CC.mutationCb, this.scrollCb = CC.scrollCb, this.bypassOptions = CC.bypassOptions, this.mirror = CC.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(CC, DC) {
            var lC, aC;
            if (!KD(CC)) return;
            if (this.shadowDoms.has(CC)) return;
            this.shadowDoms.add(CC);
            const PC = null !== (lC = null === (aC = BC.host(CC)) || void 0 === aC ? void 0 : aC.ownerDocument) && void 0 !== lC ? lC : DC,
              {
                observer: AC,
                buffer: KC
              } = Jl(oC(oC({}, this.bypassOptions), {}, {
                doc: PC,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), CC);
            this.restoreHandlers.push({
              doc: PC,
              handler() {
                AC.disconnect(), KC.destroy(), KC.releaseCanvasManager();
                const CC = tl.indexOf(KC); - 1 !== CC && tl.splice(CC, 1)
              }
            }), this.restoreHandlers.push({
              doc: PC,
              handler: Ol(oC(oC({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: CC,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              CC.adoptedStyleSheets && CC.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(CC.adoptedStyleSheets, this.mirror.getId(BC.host(CC))), this.restoreHandlers.push({
                doc: PC,
                handler: Gl({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, CC)
              })
            }), 0)
          }
          observeAttachShadow(CC) {
            Kl((() => {
              const DC = CC.contentWindow,
                lC = CC.contentDocument;
              DC && lC && this.patchAttachShadow(DC.Element, lC)
            }))
          }
          patchAttachShadow(CC, DC) {
            const lC = this;
            this.restoreHandlers.push({
              doc: DC,
              handler: SC(CC.prototype, "attachShadow", (function(CC) {
                return function(oC) {
                  const aC = CC.call(this, oC),
                    PC = BC.shadowRoot(this);
                  return PC && Bl(this) && lC.addShadowRoot(PC, DC), aC
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((CC => {
              let {
                handler: DC
              } = CC;
              try {
                DC()
              } catch (DC) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(CC) {
            const DC = [];
            for (const lC of this.restoreHandlers)
              if (lC.doc === CC) try {
                lC.handler()
              } catch (CC) {} else DC.push(lC);
            this.restoreHandlers = DC
          }
        },
        oo = "skip-frame";

      function ao(CC) {
        if ("object" != typeof CC || null === CC) return !1;
        const {
          x: DC,
          y: lC,
          width: oC,
          height: aC
        } = CC;
        return Number.isFinite(DC) && Number.isFinite(lC) && Number.isFinite(oC) && Number.isFinite(aC) && oC >= 0 && aC >= 0
      }
      for (var Po = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ao = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Ko = 0; 64 > Ko; Ko++) Ao[Po.charCodeAt(Ko)] = Ko;
      var Lo = function(CC) {
          var DC, lC = new Uint8Array(CC),
            oC = lC.length,
            aC = "";
          for (DC = 0; oC > DC; DC += 3) aC += Po[lC[DC] >> 2], aC += Po[(3 & lC[DC]) << 4 | lC[DC + 1] >> 4], aC += Po[(15 & lC[DC + 1]) << 2 | lC[DC + 2] >> 6], aC += Po[63 & lC[DC + 2]];
          return oC % 3 == 2 ? aC = aC.substring(0, aC.length - 1) + "=" : oC % 3 == 1 && (aC = aC.substring(0, aC.length - 2) + "=="), aC
        },
        vo = !1,
        bo = new Map,
        co = (CC, DC, lC) => {
          if (!CC || !Qo(CC, DC) && "object" != typeof CC) return;
          const oC = function(CC, DC) {
            let lC = bo.get(CC);
            return lC || (lC = new Map, bo.set(CC, lC)), lC.has(DC) || lC.set(DC, []), lC.get(DC)
          }(lC, CC.constructor.name);
          let aC = oC.indexOf(CC);
          return -1 === aC && (aC = oC.length, oC.push(CC)), aC
        };

      function ho(CC, DC, lC, oC) {
        if (CC instanceof Array) return CC.map((CC => ho(CC, DC, lC, oC)));
        if (null === CC) return CC;
        if (CC instanceof Float32Array || CC instanceof Float64Array || CC instanceof Int32Array || CC instanceof Uint32Array || CC instanceof Uint8Array || CC instanceof Uint16Array || CC instanceof Int16Array || CC instanceof Int8Array || CC instanceof Uint8ClampedArray) return {
          rr_type: CC.constructor.name,
          args: [Object.values(CC)]
        };
        if (CC instanceof ArrayBuffer) return {
          rr_type: CC.constructor.name,
          base64: Lo(CC)
        };
        if (CC instanceof DataView) return {
          rr_type: CC.constructor.name,
          args: [ho(CC.buffer, DC, lC, oC), CC.byteOffset, CC.byteLength]
        };
        if (CC instanceof HTMLImageElement) {
          const DC = CC.constructor.name,
            {
              src: lC
            } = CC;
          return {
            rr_type: DC,
            src: lC
          }
        }
        if (CC instanceof HTMLCanvasElement) {
          const DC = "HTMLImageElement";
          let lC;
          try {
            lC = CC.toDataURL(oC.type, oC.quality)
          } catch (CC) {
            throw function(CC) {
              "SecurityError" === (null == CC ? void 0 : CC.name) ? vo || (vo = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", CC)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", CC)
            }(CC), CC
          }
          return {
            rr_type: DC,
            src: lC
          }
        }
        return CC instanceof ImageData ? {
          rr_type: CC.constructor.name,
          args: [ho(CC.data, DC, lC, oC), CC.width, CC.height]
        } : Qo(CC, DC) || "object" == typeof CC ? {
          rr_type: CC.constructor.name,
          index: co(CC, DC, lC)
        } : CC
      }
      var ko = (CC, DC, lC, oC) => CC.map((CC => ho(CC, DC, lC, oC))),
        Qo = (CC, DC) => {
          const lC = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((CC => "function" == typeof DC[CC]));
          return Boolean(lC.find((lC => CC instanceof DC[lC])))
        },
        ro = ["webgl", "webgl2"];

      function yo(CC) {
        return "nodeType" in CC
      }

      function io(CC, DC, lC, aC) {
        const PC = [];
        try {
          if (aC) {
            const aC = function(CC, DC, lC) {
              const aC = CC.GPUCanvasContext;
              if ((null == aC ? void 0 : aC.prototype) && "function" == typeof aC.prototype.configure) return SC(aC.prototype, "configure", (function(aC) {
                return function(PC) {
                  const AC = function(CC) {
                    const {
                      canvas: DC
                    } = CC;
                    return DC && "object" == typeof DC ? DC : null
                  }(this);
                  if (!AC || yo(AC) && Xl(AC, DC, lC, !0)) return aC.call(this, PC);
                  yo(AC) && !("__context" in AC) && (AC.__context = "webgpu");
                  const KC = function(CC) {
                    const DC = CC.GPUTextureUsage;
                    return DC ? DC.COPY_SRC | DC.RENDER_ATTACHMENT : null
                  }(CC);
                  return aC.call(this, null !== KC && PC ? oC(oC({}, PC), {}, {
                    usage: "number" == typeof PC.usage ? PC.usage | KC : KC
                  }) : PC)
                }
              }))
            }(CC, DC, lC);
            aC && PC.push(aC)
          }
          const AC = SC(CC.HTMLCanvasElement.prototype, "getContext", (function(CC) {
            return function(oC) {
              const PC = function(CC) {
                return "experimental-webgl" === CC ? "webgl" : CC
              }(oC);
              for (var AC = arguments.length, KC = new Array(AC > 1 ? AC - 1 : 0), LC = 1; LC < AC; LC++) KC[LC - 1] = arguments[LC];
              if (!Xl(this, DC, lC, !0) && ("__context" in this || (this.__context = PC), aC && ro.includes(PC)))
                if (KC[0] && "object" == typeof KC[0]) {
                  const CC = KC[0];
                  CC.preserveDrawingBuffer || (CC.preserveDrawingBuffer = !0)
                } else KC.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return CC.apply(this, [oC, ...KC])
            }
          }));
          PC.push(AC)
        } catch (CC) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          PC.forEach((CC => CC()))
        }
      }

      function Xo(CC, DC, lC, oC, aC, PC, AC) {
        const KC = [],
          LC = Object.getOwnPropertyNames(CC);
        for (const vC of LC)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(vC)) try {
            if ("function" != typeof CC[vC]) continue;
            const LC = SC(CC, vC, (function(CC) {
              return function() {
                for (var KC = arguments.length, LC = new Array(KC), bC = 0; bC < KC; bC++) LC[bC] = arguments[bC];
                const cC = CC.apply(this, LC);
                if (co(cC, PC, this), this.canvas && "tagName" in this.canvas && !Xl(this.canvas, oC, aC, !0)) {
                  let oC;
                  try {
                    oC = ko(LC, PC, this, AC)
                  } catch (CC) {}
                  oC && lC(this.canvas, {
                    type: DC,
                    property: vC,
                    args: oC
                  })
                }
                return cC
              }
            }));
            KC.push(LC)
          } catch (PC) {
            const AC = hl(CC, vC, {
              set(CC) {
                this.canvas && "tagName" in this.canvas && !Xl(this.canvas, oC, aC, !0) && lC(this.canvas, {
                  type: DC,
                  property: vC,
                  args: [CC],
                  setter: !0
                })
              }
            });
            KC.push(AC)
          }
        return KC
      }
      var Ro = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Eo = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Ro], {
          type: "text/javascript;charset=utf-8"
        });

      function xo(CC) {
        let DC;
        try {
          if (DC = Eo && (self.URL || self.webkitURL).createObjectURL(Eo), !DC) throw "";
          const lC = new Worker(DC, {
            name: null == CC ? void 0 : CC.name
          });
          return lC.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(DC)
          })), lC
        } catch (DC) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ro), {
            name: null == CC ? void 0 : CC.name
          })
        }
      }
      var no = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function wo(CC) {
        for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
        console.warn(`[replay] canvas capture: ${CC}`, ...lC)
      }
      var uo, jo, So, Bo = class {
          onFullSnapshot() {
            var CC;
            null === (CC = this.resetFrameDedup) || void 0 === CC || CC.call(this)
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
          constructor(CC) {
            aD(this, "pendingCanvasMutations", new Map), aD(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), aD(this, "mirror", void 0), aD(this, "mutationCb", void 0), aD(this, "resetObservers", void 0), aD(this, "frozen", !1), aD(this, "locked", !1), aD(this, "rafIdTimestamp", null), aD(this, "rafIdFlush", null), aD(this, "refCount", 0), aD(this, "torndown", !1), aD(this, "resetFrameDedup", null), aD(this, "processMutation", ((CC, DC) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(CC) || this.pendingCanvasMutations.set(CC, []), this.pendingCanvasMutations.get(CC).push(DC)
            }));
            const {
              sampling: DC = "all",
              win: lC,
              blockClass: oC,
              blockSelector: aC,
              recordCanvas: PC,
              dataURLOptions: AC,
              resolutionScale: KC,
              canvasMasking: LC
            } = CC;
            this.mutationCb = CC.mutationCb, this.mirror = CC.mirror, PC && "all" === DC && this.initCanvasMutationObserver(lC, oC, aC, AC), PC && "number" == typeof DC && this.initCanvasFPSObserver(DC, lC, oC, aC, {
              dataURLOptions: AC,
              resolutionScale: KC,
              canvasMasking: LC
            })
          }
          initCanvasFPSObserver(CC, DC, lC, oC, aC) {
            var AC = this;
            if (!("OffscreenCanvas" in DC)) return void wo("disabled because this browser does not support OffscreenCanvas");
            const KC = "number" == typeof aC.resolutionScale && Number.isFinite(aC.resolutionScale) ? Math.min(1, Math.max(.1, aC.resolutionScale)) : 1,
              LC = io(DC, lC, oC, !0),
              vC = new Map;
            let bC;
            try {
              bC = new xo
            } catch (CC) {
              return wo(`disabled because the encode worker did not start. ${no}`, CC), void LC()
            }
            let hC = !1;
            bC.onerror = CC => {
              var DC;
              hC = !0, wo(`stopped because the encode worker failed. ${no}`, CC), cancelAnimationFrame(yC), null === (DC = bC.terminate) || void 0 === DC || DC.call(bC), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              bC.postMessage({
                resetFrameDedup: !0
              })
            }, bC.onmessage = CC => {
              const {
                id: DC
              } = CC.data;
              if (vC.set(DC, !1), !("base64" in CC.data)) return;
              const {
                base64: lC,
                type: oC,
                displayWidth: aC,
                displayHeight: PC
              } = CC.data;
              this.mutationCb({
                id: DC,
                type: cC["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, aC, PC]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: lC
                      }],
                      type: oC
                    }]
                  }, 0, 0, aC, PC]
                }],
                displayWidth: aC,
                displayHeight: PC
              })
            };
            let kC = !1,
              QC = !1;
            const rC = 1e3 / CC;
            let yC, iC = 0;
            const XC = CC => {
              var LC;
              hC || (iC && rC > CC - iC || (iC = CC, (() => {
                const CC = [],
                  aC = DC => {
                    try {
                      DC.querySelectorAll("canvas").forEach((DC => {
                        Xl(DC, lC, oC, !0) || CC.push(DC)
                      })), DC.querySelectorAll("*").forEach((CC => {
                        CC.shadowRoot && aC(CC.shadowRoot)
                      }))
                    } catch (CC) {}
                  };
                return aC(DC.document), CC
              })().forEach((LC = PC((function*(CC) {
                const DC = AC.mirror.getId(CC);
                if (-1 !== DC && !vC.get(DC) && 0 !== CC.width && 0 !== CC.height) {
                  vC.set(DC, !0);
                  try {
                    if (["webgl", "webgl2"].includes(CC.__context)) {
                      var lC, oC;
                      const aC = CC.getContext(CC.__context);
                      if (null == aC || null === (lC = aC.isContextLost) || void 0 === lC ? void 0 : lC.call(aC)) return void vC.set(DC, !1);
                      !1 === (null == aC || null === (oC = aC.getContextAttributes()) || void 0 === oC ? void 0 : oC.preserveDrawingBuffer) && aC.clear(aC.COLOR_BUFFER_BIT)
                    }
                    const PC = CC.clientWidth || CC.width,
                      AC = CC.clientHeight || CC.height,
                      LC = Math.max(1, Math.round(PC * KC)),
                      cC = Math.max(1, Math.round(AC * KC)),
                      hC = function(CC, DC, lC, oC, aC, PC) {
                        if (!CC || "function" != typeof CC.regionsFn) return;
                        let AC;
                        try {
                          AC = CC.regionsFn(DC)
                        } catch (CC) {
                          return oo
                        }
                        if (void 0 === AC) return;
                        if (!Array.isArray(AC) || !AC.every(ao)) return oo;
                        const KC = lC / aC,
                          LC = oC / PC;
                        return AC.filter((CC => CC.width > 0 && CC.height > 0)).map((CC => {
                          const DC = Math.floor(CC.x * KC),
                            lC = Math.floor(CC.y * LC);
                          return {
                            x: DC,
                            y: lC,
                            width: Math.ceil((CC.x + CC.width) * KC) - DC,
                            height: Math.ceil((CC.y + CC.height) * LC) - lC
                          }
                        }))
                      }(aC.canvasMasking, CC, LC, cC, PC, AC);
                    if ("skip-frame" === hC) return kC || (kC = !0, wo("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void vC.set(DC, !1);
                    const QC = yield createImageBitmap(CC, 1 > KC ? {
                      resizeWidth: LC,
                      resizeHeight: cC,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: LC,
                      resizeHeight: cC
                    });
                    bC.postMessage({
                      id: DC,
                      bitmap: QC,
                      width: LC,
                      height: cC,
                      displayWidth: PC,
                      displayHeight: AC,
                      dataURLOptions: aC.dataURLOptions,
                      maskRegions: hC
                    }, [QC])
                  } catch (CC) {
                    QC || (QC = !0, wo("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", CC)), vC.set(DC, !1)
                  }
                }
              })), function(CC) {
                return LC.apply(this, arguments)
              }))), yC = requestAnimationFrame(XC))
            };
            yC = requestAnimationFrame(XC), this.resetObservers = () => {
              var CC;
              LC(), cancelAnimationFrame(yC), null === (CC = bC.terminate) || void 0 === CC || CC.call(bC), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(CC, DC, lC, oC) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const aC = io(CC, DC, lC, !1),
              PC = function(CC, DC, lC, oC, aC) {
                const PC = [],
                  AC = Object.getOwnPropertyNames(DC.CanvasRenderingContext2D.prototype);
                for (const KC of AC) try {
                  if ("function" != typeof DC.CanvasRenderingContext2D.prototype[KC]) continue;
                  const AC = SC(DC.CanvasRenderingContext2D.prototype, KC, (function(PC) {
                    return function() {
                      for (var AC = arguments.length, LC = new Array(AC), vC = 0; vC < AC; vC++) LC[vC] = arguments[vC];
                      return Xl(this.canvas, lC, oC, !0) || setTimeout((() => {
                        let lC;
                        try {
                          lC = ko(LC, DC, this, aC)
                        } catch (CC) {
                          return
                        }
                        CC(this.canvas, {
                          type: cC["2D"],
                          property: KC,
                          args: lC
                        })
                      }), 0), PC.apply(this, LC)
                    }
                  }));
                  PC.push(AC)
                } catch (aC) {
                  const AC = hl(DC.CanvasRenderingContext2D.prototype, KC, {
                    set(DC) {
                      Xl(this.canvas, lC, oC, !0) || CC(this.canvas, {
                        type: cC["2D"],
                        property: KC,
                        args: [DC],
                        setter: !0
                      })
                    }
                  });
                  PC.push(AC)
                }
                return () => {
                  PC.forEach((CC => CC()))
                }
              }(this.processMutation.bind(this), CC, DC, lC, oC),
              AC = function(CC, DC, lC, oC, aC) {
                const PC = [];
                return void 0 !== DC.WebGLRenderingContext && PC.push(...Xo(DC.WebGLRenderingContext.prototype, cC.WebGL, CC, lC, oC, DC, aC)), void 0 !== DC.WebGL2RenderingContext && PC.push(...Xo(DC.WebGL2RenderingContext.prototype, cC.WebGL2, CC, lC, oC, DC, aC)), () => {
                  PC.forEach((CC => CC()))
                }
              }(this.processMutation.bind(this), CC, DC, lC, oC);
            this.resetObservers = () => {
              aC(), PC(), AC()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const CC = DC => {
              this.rafStamps.latestId = DC, this.rafIdTimestamp = requestAnimationFrame(CC)
            };
            this.rafIdTimestamp = requestAnimationFrame(CC)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((CC, DC) => {
              const lC = this.mirror.getId(DC);
              this.flushPendingCanvasMutationFor(DC, lC)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(CC, DC) {
            if (this.frozen || this.locked) return;
            const lC = this.pendingCanvasMutations.get(CC);
            if (!lC || -1 === DC) return;
            const oC = lC.map((CC => function(CC, DC) {
                if (null == CC) return {};
                var lC, oC, aC = function(CC, DC) {
                  if (null == CC) return {};
                  var lC = {};
                  for (var oC in CC)
                    if ({}.hasOwnProperty.call(CC, oC)) {
                      if (DC.includes(oC)) continue;
                      lC[oC] = CC[oC]
                    } return lC
                }(CC, DC);
                if (Object.getOwnPropertySymbols) {
                  var PC = Object.getOwnPropertySymbols(CC);
                  for (oC = 0; PC.length > oC; oC++) DC.includes(lC = PC[oC]) || {}.propertyIsEnumerable.call(CC, lC) && (aC[lC] = CC[lC])
                }
                return aC
              }(CC, AC))),
              {
                type: aC
              } = lC[0];
            this.mutationCb({
              id: DC,
              type: aC,
              commands: oC
            }), this.pendingCanvasMutations.delete(CC)
          }
        },
        so = class {
          constructor(CC) {
            var DC;
            aD(this, "trackedLinkElements", new WeakSet), aD(this, "pendingDeferredSheets", new Set), aD(this, "mutationCb", void 0), aD(this, "adoptedStyleSheetCb", void 0), aD(this, "maskAllElementAttributes", void 0), aD(this, "maskAttributeFn", void 0), aD(this, "styleMirror", new jl), this.mutationCb = CC.mutationCb, this.adoptedStyleSheetCb = CC.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (DC = CC.maskAllElementAttributes) && void 0 !== DC && DC, this.maskAttributeFn = CC.maskAttributeFn
          }
          attachLinkElement(CC, DC) {
            "_cssText" in DC.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: DC.id,
                attributes: DC.attributes
              }]
            }), this.trackLinkElement(CC)
          }
          beginDeferredLinkInlining(CC, DC) {
            if (-1 === DC || !CC.isConnected) return null;
            let lC = null,
              oC = null;
            try {
              oC = CC.sheet, oC && (lC = function(CC) {
                const DC = [];
                let lC = !1,
                  oC = null;
                const aC = new Map;

                function PC(CC) {
                  const aC = DC.pop();
                  if ("group" === aC.kind) {
                    if (null === CC) {
                      for (; DC.length > 0 && "group" === DC[DC.length - 1].kind;) DC.pop();
                      return void PC(null)
                    }
                    const lC = DC[DC.length - 1];
                    return lC.parts.push(CC), void(lC.index += 1)
                  }
                  if (!aC.importRule) return lC = !0, void(oC = CC);
                  AC(DC[DC.length - 1], aC.importRule, CC)
                }

                function AC(CC, DC, lC) {
                  try {
                    let aC;
                    try {
                      aC = lC || vD(DC)
                    } catch (CC) {
                      aC = DC.cssText
                    }
                    try {
                      var oC;
                      aC && (null === (oC = DC.styleSheet) || void 0 === oC ? void 0 : oC.href) && (aC = ZD(aC, DC.styleSheet.href))
                    } catch (CC) {}
                    aC && CC.parts.push(aC), CC.index += 1
                  } catch (CC) {
                    PC(null)
                  }
                }

                function KC(CC) {
                  const lC = CC.rules[CC.index];
                  if ("sheet" === CC.kind && QD(lC)) {
                    const oC = aC.get(lC);
                    return null === oC ? (CC.parts.push(lC.cssText), void(CC.index += 1)) : oC ? void DC.push({
                      kind: "sheet",
                      sheet: oC.sheet,
                      rules: oC.rules,
                      sheetHref: oC.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: lC
                    }) : void AC(CC, lC, null)
                  }
                  if (function(CC, lC) {
                      try {
                        const oC = function(CC) {
                          const DC = CC;
                          if (!DC.cssRules || 0 === DC.cssRules.length) return null;
                          if (DC.media && "string" == typeof DC.media.mediaText) return `@media ${DC.media.mediaText} {`;
                          if (rD(CC)) {
                            if ("number" == typeof DC.type && 1 !== DC.type) return null;
                            const lC = DC.style ? DC.style.cssText : "";
                            return `${CC.selectorText} {${lC?" "+lC:""}`
                          }
                          if ("containerName" in DC) return "string" != typeof DC.containerQuery || DC.containerName && !yD.test(DC.containerName) ? null : `@container ${DC.containerName?`${DC.containerName} `:""}${DC.containerQuery} {`;
                          if ("string" == typeof DC.conditionText) {
                            let oC = "";
                            try {
                              var lC;
                              oC = (null === (lC = CC.constructor) || void 0 === lC ? void 0 : lC.name) || ""
                            } catch (CC) {
                              return null
                            }
                            return "" === oC || "Object" === oC || "CSSSupportsRule" === oC ? `@supports ${DC.conditionText} {` : null
                          }
                          return "string" == typeof DC.name ? "keyText" in DC.cssRules[0] ? yD.test(DC.name) ? `@keyframes ${DC.name} {` : null : "" === DC.name ? "@layer {" : iD.test(DC.name) ? `@layer ${DC.name} {` : null : null
                        }(CC);
                        if (null === oC) return !1;
                        const aC = lC.sheetHref;
                        return DC.push({
                          kind: "group",
                          rules: Array.from(CC.cssRules),
                          sheetHref: aC,
                          index: 0,
                          parts: [],
                          prelude: aC ? ZD(oC, aC) : oC,
                          fixColons: "sheet" === lC.kind && rD(CC) && CC.selectorText.includes(":")
                        }), !0
                      } catch (CC) {
                        return !1
                      }
                    }(lC, CC)) return;
                  let oC = lC.cssText;
                  "sheet" === CC.kind && rD(lC) && lC.selectorText.includes(":") && (oC = kD(oC)), CC.parts.push(CC.sheetHref ? ZD(oC, CC.sheetHref) : oC), CC.index += 1
                }
                return function(CC) {
                  try {
                    const lC = CC.rules || CC.cssRules;
                    if (!lC) return !1;
                    zC(lC);
                    let oC = CC.href;
                    !oC && CC.ownerNode && (oC = CC.ownerNode.baseURI);
                    const PC = Array.from(lC);
                    return DC.push({
                        kind: "sheet",
                        sheet: CC,
                        rules: PC,
                        sheetHref: oC,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(CC, DC) {
                        const lC = [{
                          sheet: DC,
                          rules: CC,
                          index: 0
                        }];
                        for (; lC.length > 0;) {
                          const DC = lC[lC.length - 1];
                          if (DC.index >= DC.rules.length) {
                            lC.pop();
                            continue
                          }
                          const oC = DC.rules[DC.index];
                          if (DC.index += 1, !QD(oC) || aC.has(oC)) continue;
                          let PC = null;
                          try {
                            PC = oC.styleSheet
                          } catch (CC) {
                            aC.set(oC, null);
                            continue
                          }
                          if (PC && !lC.some((CC => CC.sheet === PC))) try {
                            const CC = PC.rules || PC.cssRules;
                            if (!CC) continue;
                            zC(CC);
                            let DC = PC.href;
                            !DC && PC.ownerNode && (DC = PC.ownerNode.baseURI);
                            const AC = Array.from(CC);
                            aC.set(oC, {
                              sheet: PC,
                              rules: AC,
                              sheetHref: DC
                            }), lC.push({
                              sheet: PC,
                              rules: AC,
                              index: 0
                            })
                          } catch (CC) {}
                        }
                      }(PC, CC), !0
                  } catch (CC) {
                    return !1
                  }
                }(CC) || (lC = !0), {
                  advance(CC) {
                    if (lC) return !0;
                    const aC = sC();
                    let AC = CC > 0 ? CC : 1;
                    try {
                      for (; !lC && AC > 0;) {
                        const lC = DC[DC.length - 1];
                        if (lC.index >= lC.rules.length) {
                          let DC = null;
                          try {
                            if ("group" === lC.kind) {
                              const CC = lC.prelude + lC.parts.join("") + "}";
                              DC = lC.fixColons ? kD(CC) : CC
                            } else DC = LD(lC.parts.join(""))
                          } catch (CC) {}
                          PC(DC)
                        } else {
                          AC -= 1;
                          try {
                            KC(lC)
                          } catch (CC) {
                            PC(null)
                          }
                        }
                      }
                    } catch (CC) {
                      lC = !0, oC = null
                    } finally {
                      NC(sC() - aC)
                    }
                    return lC
                  },
                  text: () => lC ? oC : null,
                  remainingRules() {
                    if (lC) return 0;
                    let CC = 0;
                    for (const lC of DC) CC += lC.rules.length - lC.index;
                    return CC
                  }
                }
              }(oC))
            } catch (CC) {}
            if (!lC || !oC) return DD(), null;
            const aC = lC;
            let PC = !1;
            const AC = {
              sheet: oC,
              invalidate() {
                PC = !0
              }
            };
            this.pendingDeferredSheets.add(AC);
            let KC = !1;
            return {
              advance: lC => {
                if (KC) return !0;
                const LC = sC(),
                  vC = dC();
                let bC = !0;
                try {
                  if (PC) return KC = !0, DD(), !0;
                  if (!aC.advance(lC)) return bC = !1, !1;
                  KC = !0;
                  const AC = aC.text();
                  if (!CC.isConnected) return !0;
                  let LC = null;
                  try {
                    LC = CC.sheet
                  } catch (CC) {}
                  return LC !== oC ? (DD(), !0) : AC ? (this.emitCssTextMutation(CC, DC, AC), !0) : (DD(), !0)
                } finally {
                  bC && this.pendingDeferredSheets.delete(AC), MC(cC = sC() - LC, null != (hC = vC) ? hC : ZC) || (mC.totalMs += cC, cC > mC.slowestSliceMs && (mC.slowestSliceMs = cC))
                }
                var cC, hC
              },
              remainingRules: () => aC.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(AC)
              }
            }
          }
          onCssomSheetMutation(CC) {
            if (CC && 0 !== this.pendingDeferredSheets.size)
              for (const DC of this.pendingDeferredSheets) DC.sheet === CC && (this.pendingDeferredSheets.delete(DC), DC.invalidate())
          }
          inlineDeferredLinkElement(CC, DC) {
            var lC;
            null === (lC = this.beginDeferredLinkInlining(CC, DC)) || void 0 === lC || lC.advance(1 / 0)
          }
          emitCssTextMutation(CC, DC, lC) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: DC,
                attributes: {
                  _cssText: nD({
                    element: CC,
                    name: "_cssText",
                    value: lC,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(CC) {
            this.trackedLinkElements.has(CC) || (this.trackedLinkElements.add(CC), this.trackStylesheetInLinkElement(CC))
          }
          adoptStyleSheets(CC, DC) {
            if (0 === CC.length) return;
            const lC = {
                id: DC,
                styleIds: []
              },
              oC = [];
            for (const aC of CC) {
              let CC;
              if (this.styleMirror.has(aC)) CC = this.styleMirror.getId(aC);
              else {
                const DC = this.styleMirror.add(aC);
                CC = DC;
                const lC = sC();
                try {
                  YC((() => {
                    try {
                      const CC = aC.rules || aC.cssRules;
                      CC && zC(CC)
                    } catch (CC) {}
                    oC.push({
                      styleId: DC,
                      rules: Array.from(aC.rules || CSSRule, ((CC, DC) => ({
                        rule: hD(CC, aC.href),
                        index: DC
                      })))
                    })
                  }))
                } finally {
                  NC(sC() - lC)
                }
              }
              lC.styleIds.push(CC)
            }
            oC.length > 0 && (lC.styles = oC), this.adoptedStyleSheetCb(lC)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), YD.forEach((CC => CC.abort())), YD.clear()
          }
          trackStylesheetInLinkElement(CC) {}
        },
        Zo = class {
          constructor() {
            aD(this, "nodeMap", new WeakMap), aD(this, "active", !1)
          }
          inOtherBuffer(CC, DC) {
            const lC = this.nodeMap.get(CC);
            return lC && Array.from(lC).some((CC => CC !== DC))
          }
          add(CC, DC) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(CC, (this.nodeMap.get(CC) || new Set).add(DC))
          }
          destroy() {}
        },
        Uo = !1;
      try {
        if (2 !== Array.from([1], (CC => 2 * CC))[0]) {
          var To;
          const CC = document.createElement("iframe");
          document.body.appendChild(CC), Array.from = (null === (To = CC.contentWindow) || void 0 === To ? void 0 : To.Array.from) || Array.from, document.body.removeChild(CC)
        }
      } catch (CC) {
        console.debug("Unable to override Array.from", CC)
      }
      var Mo = new XD,
        Io = new Set([LC.Mutation, LC.MediaInteraction, LC.StyleSheetRule, LC.CanvasMutation, LC.Font, LC.Log, LC.StyleDeclaration, LC.AdoptedStyleSheet]);

      function eo(CC) {
        const DC = window;
        if ("function" == typeof DC.requestIdleCallback) {
          const lC = DC.requestIdleCallback(CC, {
            timeout: 2e3
          });
          return {
            cancel() {
              var CC;
              return null === (CC = DC.cancelIdleCallback) || void 0 === CC ? void 0 : CC.call(DC, lC)
            }
          }
        }
        const lC = setTimeout(CC, 250);
        return {
          cancel: () => clearTimeout(lC)
        }
      }

      function qo() {
        let CC, DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          lC = !1,
          aC = !1;
        const {
          emit: PC,
          checkoutEveryNms: AC,
          checkoutEveryNth: vC,
          blockClass: bC = "rr-block",
          blockSelector: cC = null,
          ignoreClass: hC = "rr-ignore",
          ignoreSelector: kC = null,
          maskTextClass: QC = "rr-mask",
          maskTextSelector: rC = null,
          inlineStylesheet: yC = !0,
          inlineStylesheetBudgetRules: iC,
          maskAllInputs: XC,
          maskInputOptions: RC,
          slimDOMOptions: EC,
          maskInputFn: xC,
          maskTextFn: nC,
          maskAllElementAttributes: wC = !1,
          maskAttributeFn: uC,
          hooks: jC,
          packFn: SC,
          sampling: sC = {},
          dataURLOptions: ZC = {},
          canvasResolutionScale: UC,
          canvasMasking: dC,
          mousemoveWait: MC,
          recordDOM: IC = !0,
          recordCanvas: eC = !1,
          recordCrossOriginIframes: qC = !1,
          recordAfter: tC = ("DOMContentLoaded" === DC.recordAfter ? DC.recordAfter : "load"),
          userTriggeredOnInput: FC = !1,
          collectFonts: JC = !1,
          inlineImages: OC = !1,
          plugins: VC,
          keepIframeSrcFn: HC = () => !1,
          ignoreCSSAttributes: WC = new Set([]),
          attributeFilter: mC,
          errorHandler: gC
        } = DC;
        ! function(CC) {
          Zl = CC
        }(gC);
        const zC = oC({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, ZC),
          YC = !qC || window.parent === window;
        let NC = !1;
        if (!YC) try {
          window.parent.document && (NC = !1)
        } catch (DC) {
          NC = !0
        }
        if (YC && !PC) throw new Error("emit function is required");
        if (!YC && !NC) return () => {};
        void 0 !== MC && void 0 === sC.mousemove && (sC.mousemove = MC), Mo.reset();
        const pC = !0 === XC ? {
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
          } : void 0 !== RC ? RC : {
            password: !0
          },
          DD = ol(void 0 !== EC && EC);
        let oD;
        ! function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in CC && !CC.NodeList.prototype.forEach && (CC.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in CC && !CC.DOMTokenList.prototype.forEach && (CC.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let aD = 0;
        const PD = new Map;
        let AD, KD;
        const LD = CC => {
          for (const DC of VC || []) DC.eventProcessor && (CC = DC.eventProcessor(CC));
          return SC && !NC && (CC = SC(CC)), CC
        };
        uo = (CC, DC) => {
          var lC;
          const oC = CC;
          if (oC.timestamp = kl(), !(null === (lC = tl[0]) || void 0 === lC ? void 0 : lC.isFrozen()) || oC.type === KC.FullSnapshot || oC.type === KC.IncrementalSnapshot && Io.has(oC.data.source) || tl.forEach((CC => CC.unfreeze())), YC) null == PC || PC(LD(oC), DC);
          else if (NC) {
            const CC = {
              type: "rrweb",
              event: LD(oC),
              origin: window.location.origin,
              isCheckout: DC
            };
            window.parent.postMessage(CC, "*")
          }
          if (oC.type === KC.FullSnapshot) oD = oC, aD = 0;
          else if (oC.type === KC.IncrementalSnapshot) {
            if (oC.data.source === LC.Mutation && oC.data.isAttachIframe) return;
            aD++, (vC && aD >= vC || AC && oC.timestamp - oD.timestamp > AC) && jo(!0)
          }
        };
        const vD = CC => {
            if (CC.removes && CC.removes.length > 0) {
              const DC = CC.adds.length > 0 ? new Set(CC.adds.map((CC => CC.node.id))) : null,
                lC = new Set;
              if (CC.adds.length > 0)
                for (const oC of CC.adds) {
                  const CC = Mo.naC(oC.node.id);
                  CC && "IFRAME" === CC.nodeName && lC.add(CC)
                }
              CC.removes.forEach((CC => {
                let {
                  id: oC
                } = CC;
                if (DC && DC.has(oC)) return;
                const aC = kD.getIframeElementById(oC);
                aC && lC.has(aC) ? kD.forgetIframeId(oC) : (null == AD || AD(oC), kD.removeIframeById(oC))
              })), null == KD || KD(), kD.cleanupDetachedIframes()
            }
            uo({
              type: KC.IncrementalSnapshot,
              data: oC({
                source: LC.Mutation
              }, CC)
            })
          },
          bD = CC => uo({
            type: KC.IncrementalSnapshot,
            data: oC({
              source: LC.Scroll
            }, CC)
          }),
          cD = CC => uo({
            type: KC.IncrementalSnapshot,
            data: oC({
              source: LC.CanvasMutation
            }, CC)
          }),
          hD = new so({
            mutationCb: vD,
            adoptedStyleSheetCb: CC => uo({
              type: KC.IncrementalSnapshot,
              data: oC({
                source: LC.AdoptedStyleSheet
              }, CC)
            }),
            maskAllElementAttributes: wC,
            maskAttributeFn: uC
          }),
          kD = new Co({
            mirror: Mo,
            mutationCb: vD,
            stylesheetManager: hD,
            recordCrossOriginIframes: qC,
            wrappedEmit: uo
          });
        for (const oC of VC || []) oC.getMirror && oC.getMirror({
          nodeMirror: Mo,
          crossOriginIframeMirror: kD.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: kD.crossOriginIframeStyleMirror
        });
        const QD = new Zo,
          rD = null == dC ? void 0 : dC.configured;
        So = new Bo({
          recordCanvas: eC,
          mutationCb: cD,
          win: window,
          blockClass: bC,
          blockSelector: cC,
          mirror: Mo,
          sampling: sC.canvas,
          dataURLOptions: zC,
          resolutionScale: UC,
          canvasMasking: dC
        });
        const yD = new Do({
          mutationCb: vD,
          scrollCb: bD,
          bypassOptions: {
            blockClass: bC,
            blockSelector: cC,
            maskTextClass: QC,
            maskTextSelector: rC,
            inlineStylesheet: yC,
            maskInputOptions: pC,
            dataURLOptions: zC,
            maskTextFn: nC,
            maskInputFn: xC,
            maskAllElementAttributes: wC,
            maskAttributeFn: uC,
            recordCanvas: eC,
            canvasMaskingConfigured: rD,
            inlineImages: OC,
            sampling: sC,
            slimDOMOptions: DD,
            iframeManager: kD,
            stylesheetManager: hD,
            canvasManager: So,
            keepIframeSrcFn: HC,
            processedNodeManager: QD,
            attributeFilter: mC
          },
          mirror: Mo
        });
        jo = function() {
          let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (IC) {
            fC(iC);
            try {
              if (uo({
                  type: KC.Meta,
                  data: {
                    href: window.location.href,
                    width: yl(),
                    height: rl()
                  }
                }, DC), lC) return;
              null == CC || CC.cancel(), CC = void 0, hD.reset(), yD.init(), tl.forEach((CC => CC.lock()));
              let oC = null,
                aC = [];
              try {
                oC = function(CC, DC) {
                  const {
                    mirror: lC = new XD,
                    blockClass: oC = "rr-block",
                    blockSelector: aC = null,
                    maskTextClass: PC = "rr-mask",
                    maskTextSelector: AC = null,
                    inlineStylesheet: KC = !0,
                    inlineImages: LC = !1,
                    recordCanvas: vC = !1,
                    canvasMaskingConfigured: bC,
                    maskAllInputs: cC = !1,
                    maskTextFn: hC,
                    maskInputFn: kC,
                    maskAllElementAttributes: QC = !1,
                    maskAttributeFn: rC,
                    slimDOM: yC = !1,
                    dataURLOptions: iC,
                    preserveWhiteSpace: XC,
                    onSerialize: RC,
                    onIframeLoad: EC,
                    iframeLoadTimeout: xC,
                    onIframeListenerRegistered: nC,
                    onStylesheetLoad: wC,
                    stylesheetLoadTimeout: uC,
                    keepIframeSrcFn: jC = () => !1,
                    maxDepth: SC,
                    inlineStylesheetBudgetRules: BC
                  } = DC || {}, sC = !0 === cC ? {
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
                  } : !1 === cC ? {
                    password: !0
                  } : cC, ZC = ol(yC);
                  fC(BC);
                  try {
                    return ll(CC, {
                      doc: CC,
                      mirror: lC,
                      blockClass: oC,
                      blockSelector: aC,
                      maskTextClass: PC,
                      maskTextSelector: AC,
                      skipChild: !1,
                      inlineStylesheet: KC,
                      maskInputOptions: sC,
                      maskTextFn: hC,
                      maskInputFn: kC,
                      maskAllElementAttributes: QC,
                      maskAttributeFn: rC,
                      slimDOMOptions: ZC,
                      dataURLOptions: iC,
                      inlineImages: LC,
                      recordCanvas: vC,
                      canvasMaskingConfigured: bC,
                      preserveWhiteSpace: XC,
                      onSerialize: RC,
                      onIframeLoad: EC,
                      iframeLoadTimeout: xC,
                      onIframeListenerRegistered: nC,
                      onStylesheetLoad: wC,
                      stylesheetLoadTimeout: uC,
                      keepIframeSrcFn: jC,
                      newlyAddedElement: !1,
                      maxDepth: SC
                    })
                  } finally {
                    GC()
                  }
                }(document, {
                  mirror: Mo,
                  blockClass: bC,
                  blockSelector: cC,
                  maskTextClass: QC,
                  maskTextSelector: rC,
                  inlineStylesheet: yC,
                  maskAllInputs: pC,
                  inlineStylesheetBudgetRules: iC,
                  maskTextFn: nC,
                  maskInputFn: xC,
                  maskAllElementAttributes: wC,
                  maskAttributeFn: uC,
                  slimDOM: DD,
                  dataURLOptions: zC,
                  recordCanvas: eC,
                  canvasMaskingConfigured: rD,
                  inlineImages: OC,
                  onSerialize(CC) {
                    nl(CC, Mo) && kD.addIframe(CC), wl(CC, Mo) && hD.trackLinkElement(CC), ul(CC) && yD.addShadowRoot(BC.shadowRoot(CC), document)
                  },
                  onIframeLoad(CC, DC) {
                    kD.attachIframe(CC, DC), yD.observeAttachShadow(CC)
                  },
                  onIframeListenerRegistered(CC, DC) {
                    kD.registerLoadListenerDisposer(CC, DC)
                  },
                  onStylesheetLoad(CC, DC) {
                    hD.attachLinkElement(CC, DC)
                  },
                  keepIframeSrcFn: HC
                })
              } finally {
                aC = CD()
              }
              if (lC) return;
              if (!oC) return console.warn("Failed to snapshot the document");
              if (uo({
                  type: KC.FullSnapshot,
                  data: {
                    node: oC,
                    initialOffset: Ql(window)
                  }
                }, DC), lC) return;
              if (tl.forEach((CC => CC.unlock())), So.onFullSnapshot(), aC.length) {
                const DC = function(CC, DC, lC) {
                  let oC = !1,
                    aC = null,
                    PC = 0,
                    AC = null;
                  const KC = () => null !== AC || CC.length > PC,
                    LC = () => {
                      const lC = CC[PC];
                      CC[PC] = null, PC += 1, lC && Kl((() => {
                        AC = DC.beginDeferredLinkInlining(lC, Mo.getId(lC))
                      }))
                    },
                    vC = () => {
                      if (!AC) return;
                      const CC = AC;
                      let DC = !0;
                      Kl((() => {
                        DC = CC.advance(200)
                      })), DC && (AC = null)
                    },
                    bC = CC => {
                      if (aC = null, oC) return;
                      let DC = 0;
                      do {
                        try {
                          AC || LC(), vC()
                        } catch (CC) {
                          null == AC || AC.discard(), AC = null, lD(1)
                        }
                        DC += 1
                      } while (!oC && KC() && (CC ? !CC.didTimeout && CC.timeRemaining() > 5 : 10 > DC));
                      oC || (KC() ? aC = eo(bC) : lC())
                    };
                  return aC = eo(bC), {
                    cancel() {
                      oC = !0, null == AC || AC.discard(), AC = null, null == aC || aC.cancel(), aC = null
                    },
                    flush() {
                      if (oC) return;
                      oC = !0, null == aC || aC.cancel(), aC = null;
                      let DC = 0,
                        bC = 0;
                      for (; KC() && 50 > DC;) {
                        AC || LC();
                        const lC = AC;
                        if (lC)
                          if (Math.floor(lC.remainingRules() / 200) + 1 > 50 - DC) lC.discard(), AC = null, bC += 1;
                          else {
                            try {
                              vC()
                            } catch (CC) {
                              null == AC || AC.discard(), AC = null, bC += 1
                            }
                            DC += 1
                          }
                      }
                      if (KC() || bC > 0) {
                        let DC = bC + (null !== AC ? 1 : 0);
                        for (let lC = PC; CC.length > lC; lC++) null !== CC[lC] && (DC += 1);
                        lD(DC), null == AC || AC.discard(), AC = null
                      }
                      lC()
                    }
                  }
                }(aC, hD, (() => {
                  CC === DC && (CC = void 0)
                }));
                CC = DC
              }
              qC && kD.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && hD.adoptStyleSheets(document.adoptedStyleSheets, Mo.getId(document))
            } finally {
              GC()
            }
          }
        };
        try {
          const DC = [];
          DC.push(Pl("pagehide", (() => {
            try {
              null == CC || CC.flush()
            } catch (DC) {}
            CC = void 0
          }), window));
          for (const CC of ["visibilitychange", "freeze", "resume"]) DC.push(Pl(CC, TC, document));
          AD = CC => {
            const lC = PD.get(CC);
            lC && (lC.forEach((CC => {
              Kl(CC);
              const lC = DC.indexOf(CC); - 1 !== lC && DC.splice(lC, 1)
            })), PD.delete(CC))
          }, KD = () => {
            for (const [DC] of PD) {
              const lC = Mo.naC(DC);
              if (lC) try {
                lC.contentDocument && lC.contentDocument.defaultView || null == AD || AD(DC)
              } catch (CC) {
                null == AD || AD(DC)
              } else null == AD || AD(DC)
            }
          };
          const PC = CC => {
            var DC;
            return ql(zl)({
              mutationCb: vD,
              mousemoveCb: (CC, DC) => uo({
                type: KC.IncrementalSnapshot,
                data: {
                  source: DC,
                  positions: CC
                }
              }),
              mouseInteractionCb: CC => uo({
                type: KC.IncrementalSnapshot,
                data: oC({
                  source: LC.MouseInteraction
                }, CC)
              }),
              scrollCb: bD,
              viewportResizeCb: CC => uo({
                type: KC.IncrementalSnapshot,
                data: oC({
                  source: LC.ViewportResize
                }, CC)
              }),
              inputCb: CC => uo({
                type: KC.IncrementalSnapshot,
                data: oC({
                  source: LC.Input
                }, CC)
              }),
              mediaInteractionCb: CC => uo({
                type: KC.IncrementalSnapshot,
                data: oC({
                  source: LC.MediaInteraction
                }, CC)
              }),
              styleSheetRuleCb: CC => uo({
                type: KC.IncrementalSnapshot,
                data: oC({
                  source: LC.StyleSheetRule
                }, CC)
              }),
              styleDeclarationCb: CC => uo({
                type: KC.IncrementalSnapshot,
                data: oC({
                  source: LC.StyleDeclaration
                }, CC)
              }),
              canvasMutationCb: cD,
              fontCb: CC => uo({
                type: KC.IncrementalSnapshot,
                data: oC({
                  source: LC.Font
                }, CC)
              }),
              selectionCb(CC) {
                uo({
                  type: KC.IncrementalSnapshot,
                  data: oC({
                    source: LC.Selection
                  }, CC)
                })
              },
              customElementCb(CC) {
                uo({
                  type: KC.IncrementalSnapshot,
                  data: oC({
                    source: LC.CustomElement
                  }, CC)
                })
              },
              blockClass: bC,
              ignoreClass: hC,
              ignoreSelector: kC,
              maskTextClass: QC,
              maskTextSelector: rC,
              maskInputOptions: pC,
              inlineStylesheet: yC,
              sampling: sC,
              recordDOM: IC,
              recordCanvas: eC,
              canvasMaskingConfigured: rD,
              inlineImages: OC,
              userTriggeredOnInput: FC,
              collectFonts: JC,
              doc: CC,
              maskInputFn: xC,
              maskTextFn: nC,
              maskAllElementAttributes: wC,
              maskAttributeFn: uC,
              keepIframeSrcFn: HC,
              blockSelector: cC,
              slimDOMOptions: DD,
              dataURLOptions: zC,
              mirror: Mo,
              iframeManager: kD,
              stylesheetManager: hD,
              shadowDomManager: yD,
              processedNodeManager: QD,
              canvasManager: So,
              ignoreCSSAttributes: WC,
              attributeFilter: mC,
              plugins: (null == VC || null === (DC = VC.filter((CC => CC.observer))) || void 0 === DC ? void 0 : DC.map((CC => ({
                name: CC.name,
                observer: CC.observer,
                options: CC.options,
                callback: DC => uo({
                  type: KC.Plugin,
                  data: {
                    plugin: CC.name,
                    payload: DC
                  }
                })
              })))) || []
            }, jC)
          };
          kD.addLoadListener((CC => {
            try {
              const lC = Mo.getId(CC),
                oC = PC(CC.contentDocument);
              if ("function" == typeof oC && (DC.push(oC), -1 !== lC)) {
                let CC = PD.get(lC);
                CC || (CC = new Set, PD.set(lC, CC)), CC.add(oC)
              }
            } catch (DC) {
              console.warn(DC)
            }
          })), kD.addPageHideListener((CC => {
            const DC = Mo.getId(CC);
            null == AD || AD(DC), Vl(CC)
          }));
          let AC = -1;
          const vC = CC => uo({
              type: KC.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: CC
              }
            }),
            iC = () => {
              var CC, DC, lC, oC;
              const aC = document,
                PC = null !== (CC = null !== (DC = null !== (lC = null !== (oC = aC.fullscreenElement) && void 0 !== oC ? oC : aC.webkitFullscreenElement) && void 0 !== lC ? lC : aC.mozFullScreenElement) && void 0 !== DC ? DC : aC.msFullscreenElement) && void 0 !== CC ? CC : null,
                KC = PC ? Mo.getId(PC) : -1;
              KC !== AC && (-1 !== AC && vC({
                id: AC,
                enter: !1
              }), AC = KC, -1 !== KC && vC({
                id: KC,
                enter: !0
              }))
            },
            XC = () => {
              if (lC || aC) return;
              if (aC = !0, jo(), lC) return;
              const CC = PC(document);
              lC ? "function" == typeof CC && Ll([CC]) : ("function" == typeof CC && DC.push(CC), DC.push(Pl("fullscreenchange", iC)), DC.push(Pl("webkitfullscreenchange", iC)), DC.push(Pl("mozfullscreenchange", iC)), DC.push(Pl("MSFullscreenChange", iC)), Uo = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? XC() : (DC.push(Pl("DOMContentLoaded", (() => {
            uo({
              type: KC.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === tC && setTimeout(XC, 0)
          }))), DC.push(Pl("load", (() => {
            uo({
              type: KC.Load,
              data: {}
            }), "load" === tC && XC()
          }), window))), () => {
            lC = !0;
            try {
              null == CC || CC.flush()
            } catch (DC) {}
            CC = void 0, Ll(DC), QD.destroy(), kD.removeLoadListener(), kD.destroy(), PD.clear(), yD.reset(), Mo.reset(), Uo = !1, Zl = void 0
          }
        } catch (DC) {
          console.warn(DC)
        }
      }
      qo.addCustomEvent = (CC, DC) => {
        if (!Uo) throw new Error("please add custom event after start recording");
        uo({
          type: KC.Custom,
          data: {
            tag: CC,
            payload: DC
          }
        })
      }, qo.freezePage = () => {
        tl.forEach((CC => CC.freeze()))
      }, qo.takeFullSnapshot = CC => {
        if (!Uo) throw new Error("please take full snapshot after start recording");
        jo(CC)
      }, qo.isRecording = () => Uo, qo.mirror = Mo, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var to = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${to.source}`, "i"), new RegExp(to.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Fo = Object.create(null);

      function Jo(CC) {
        return Jo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
          return typeof CC
        } : function(CC) {
          return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
        }, Jo(CC)
      }

      function Oo(CC, DC, lC) {
        return (DC = function(CC) {
          var DC = function(CC) {
            if ("object" != Jo(CC) || !CC) return CC;
            var DC = CC[Symbol.toPrimitive];
            if (void 0 !== DC) {
              var lC = DC.call(CC, "string");
              if ("object" != Jo(lC)) return lC;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(CC)
          }(CC);
          return "symbol" == Jo(DC) ? DC : DC + ""
        }(DC)) in CC ? Object.defineProperty(CC, DC, {
          value: lC,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : CC[DC] = lC, CC
      }
      Fo.Node = Object.create(null), Fo.ShadowRoot = Object.create(null), Fo.MutationObserver = Object.create(null), Fo.Element = Object.create(null);
      var Vo = class {
          constructor(CC) {
            Oo(this, "fileName", void 0), Oo(this, "functionName", void 0), Oo(this, "lineNumber", void 0), Oo(this, "columnNumber", void 0), this.fileName = CC.fileName || "", this.functionName = CC.functionName || "", this.lineNumber = CC.lineNumber, this.columnNumber = CC.columnNumber
          }
          toString() {
            const CC = this.lineNumber || "",
              DC = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${CC}:${DC})` : `${this.fileName}:${CC}:${DC}`
          }
        },
        Ho = /(^|@)\S+:\d+/,
        Wo = /^\s*at .*(\S+:\d+|\(native\))/m,
        mo = /^(eval@)?(\[native code])?$/,
        fo = {
          parse(CC) {
            return CC ? void 0 !== CC.stacktrace || void 0 !== CC["opera#sourceloc"] ? this.parseOpera(CC) : CC.stack && CC.stack.match(Wo) ? this.parseV8OrIE(CC) : CC.stack ? this.parseFFOrSafari(CC) : [] : []
          },
          extractLocation(CC) {
            if (-1 === CC.indexOf(":")) return [CC];
            const DC = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(CC.replace(/[()]/g, ""));
            if (!DC) throw new Error(`Cannot parse given url: ${CC}`);
            return [DC[1], DC[2] || void 0, DC[3] || void 0]
          },
          parseV8OrIE(CC) {
            return CC.stack.split("\n").filter((function(CC) {
              return !!CC.match(Wo)
            }), this).map((function(CC) {
              CC.indexOf("(eval ") > -1 && (CC = CC.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let DC = CC.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const lC = DC.match(/ (\((.+):(\d+):(\d+)\)$)/);
              DC = lC ? DC.replace(lC[0], "") : DC;
              const oC = DC.split(/\s+/).slice(1),
                aC = this.extractLocation(lC ? lC[1] : oC.pop());
              return new Vo({
                functionName: oC.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(aC[0]) > -1 ? void 0 : aC[0],
                lineNumber: aC[1],
                columnNumber: aC[2]
              })
            }), this)
          },
          parseFFOrSafari(CC) {
            return CC.stack.split("\n").filter((function(CC) {
              return !CC.match(mo)
            }), this).map((function(CC) {
              if (CC.indexOf(" > eval") > -1 && (CC = CC.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === CC.indexOf("@") && -1 === CC.indexOf(":")) return new Vo({
                functionName: CC
              });
              {
                const DC = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  lC = CC.match(DC),
                  oC = lC && lC[1] ? lC[1] : void 0,
                  aC = this.extractLocation(CC.replace(DC, ""));
                return new Vo({
                  functionName: oC,
                  fileName: aC[0],
                  lineNumber: aC[1],
                  columnNumber: aC[2]
                })
              }
            }), this)
          },
          parseOpera(CC) {
            return !CC.stacktrace || CC.message.indexOf("\n") > -1 && CC.message.split("\n").length > CC.stacktrace.split("\n").length ? this.parseOpera9(CC) : CC.stack ? this.parseOpera11(CC) : this.parseOpera10(CC)
          },
          parseOpera9(CC) {
            const DC = /Line (\d+).*script (?:in )?(\S+)/i,
              lC = CC.message.split("\n"),
              oC = [];
            for (let aC = 2, PC = lC.length; PC > aC; aC += 2) {
              const CC = DC.exec(lC[aC]);
              CC && oC.push(new Vo({
                fileName: CC[2],
                lineNumber: parseFloat(CC[1])
              }))
            }
            return oC
          },
          parseOpera10(CC) {
            const DC = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              lC = CC.stacktrace.split("\n"),
              oC = [];
            for (let aC = 0, PC = lC.length; PC > aC; aC += 2) {
              const CC = DC.exec(lC[aC]);
              CC && oC.push(new Vo({
                functionName: CC[3] || void 0,
                fileName: CC[2],
                lineNumber: parseFloat(CC[1])
              }))
            }
            return oC
          },
          parseOpera11(CC) {
            return CC.stack.split("\n").filter((function(CC) {
              return !!CC.match(Ho) && !CC.match(/^Error created at/)
            }), this).map((function(CC) {
              const DC = CC.split("@"),
                lC = this.extractLocation(DC.pop());
              return new Vo({
                functionName: (DC.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: lC[0],
                lineNumber: lC[1],
                columnNumber: lC[2]
              })
            }), this)
          }
        };

      function Go(CC) {
        if (!CC || !CC.outerHTML) return "";
        let DC = "";
        for (; CC.parentElement;) {
          let lC = CC.localName;
          if (!lC) break;
          lC = lC.toLowerCase();
          const oC = CC.parentElement,
            aC = [];
          if (oC.children && oC.children.length > 0)
            for (let CC = 0; oC.children.length > CC; CC++) {
              const DC = oC.children[CC];
              DC.localName && DC.localName.toLowerCase && DC.localName.toLowerCase() === lC && aC.push(DC)
            }
          aC.length > 1 && (lC += `:eq(${aC.indexOf(CC)})`), DC = lC + (DC ? ">" + DC : ""), CC = oC
        }
        return DC
      }

      function go(CC) {
        return Array.isArray(CC)
      }

      function zo(CC) {
        return "object" == typeof CC && null !== CC && !go(CC)
      }

      function Yo(CC, DC) {
        if (0 === DC) return !0;
        const lC = Object.keys(CC);
        for (const oC of lC)
          if (zo(CC[oC]) && Yo(CC[oC], DC - 1)) return !0;
        return !1
      }

      function No(CC, DC) {
        const lC = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(lC, DC);
        const oC = [],
          aC = [];
        return JSON.stringify(CC, (function(CC, DC) {
          if (oC.length > 0) {
            const lC = oC.indexOf(this);
            ~lC ? oC.splice(lC + 1) : oC.push(this), ~lC ? aC.splice(lC, 1 / 0, CC) : aC.push(CC), ~oC.indexOf(DC) && (DC = oC[0] === DC ? "[Circular ~]" : "[Circular ~." + aC.slice(0, oC.indexOf(DC)).join(".") + "]")
          } else oC.push(DC);
          if (null === DC) return DC;
          if (void 0 === DC) return "undefined";
          if (zo(PC = DC) && Object.keys(PC).length > lC.numOfKeysLimit || "function" == typeof PC || zo(PC) && Yo(PC, lC.depthOfLimit)) return function(CC) {
            let DC = CC.toString();
            return lC.stringLengthLimit && DC.length > lC.stringLengthLimit && (DC = `${DC.slice(0,lC.stringLengthLimit)}...`), DC
          }(DC);
          var PC;
          if ("bigint" == typeof DC) return DC.toString() + "n";
          if (DC instanceof Event) {
            const CC = {};
            for (const lC in DC) {
              const oC = DC[lC];
              CC[lC] = go(oC) ? Go(oC.length ? oC[0] : null) : oC
            }
            return CC
          }
          return DC instanceof Node ? DC instanceof HTMLElement ? DC ? DC.outerHTML : "" : DC.nodeName : DC instanceof Error ? DC.stack ? DC.stack + "\nEnd of stack for Error object" : DC.name + ": " + DC.message : DC
        }))
      }
      var po = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Ca(CC, DC, lC) {
        const oC = lC ? Object.assign({}, po, lC) : po,
          aC = oC.logger;
        if (!aC) return () => {};
        let PC;
        PC = "string" == typeof aC ? DC[aC] : aC;
        let AC = 0,
          KC = !1,
          LC = !0;
        const vC = [];
        if (oC.level.includes("error")) {
          const lC = DC => {
            const lC = DC.message;
            CC({
              level: "error",
              trace: fo.parse(DC.error).map((CC => CC.toString())),
              payload: [No(lC, oC.stringifyOptions)]
            })
          };
          DC.addEventListener("error", lC), vC.push((() => {
            DC.removeEventListener("error", lC)
          }));
          const aC = DC => {
            let lC, aC;
            DC.reason instanceof Error ? (lC = DC.reason, aC = [No(`Uncaught (in promise) ${lC.name}: ${lC.message}`, oC.stringifyOptions)]) : (lC = new Error, aC = [No("Uncaught (in promise)", oC.stringifyOptions), No(DC.reason, oC.stringifyOptions)]), CC({
              level: "error",
              trace: fo.parse(lC).map((CC => CC.toString())),
              payload: aC
            })
          };
          DC.addEventListener("unhandledrejection", aC), vC.push((() => {
            DC.removeEventListener("unhandledrejection", aC)
          }))
        }
        for (const cC of oC.level) vC.push(bC(PC, cC));
        return () => {
          LC = !1, vC.forEach((CC => CC()))
        };

        function bC(DC, lC) {
          return DC[lC] ? function(aC, PC) {
            try {
              if (!(PC in aC)) return () => {};
              const vC = aC[PC],
                bC = {
                  next: vC
                },
                cC = (aC => function() {
                  for (var PC = arguments.length, vC = new Array(PC), bC = 0; bC < PC; bC++) vC[bC] = arguments[bC];
                  if (aC.apply(DC, vC), LC && !("assert" === lC && vC[0] || KC)) {
                    KC = !0;
                    try {
                      const DC = fo.parse(new Error).map((CC => CC.toString())).splice(1),
                        aC = ("assert" === lC ? vC.slice(1) : vC).map((CC => No(CC, oC.stringifyOptions)));
                      AC++, oC.lengthThreshold > AC ? CC({
                        level: lC,
                        trace: DC,
                        payload: aC
                      }) : AC === oC.lengthThreshold && CC({
                        level: "warn",
                        trace: [],
                        payload: [No("The number of log records reached the threshold.")]
                      })
                    } catch (CC) {
                      aC.apply(DC, ["rrweb logger error:", CC, ...vC])
                    } finally {
                      KC = !1
                    }
                  }
                })((function() {
                  for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
                  return bC.next.apply(this, DC)
                }));
              return "function" == typeof cC && (cC.prototype = cC.prototype || {}, Object.defineProperties(cC, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: vC
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: bC
                }
              })), aC[PC] = cC, () => {
                if (aC[PC] === cC) return void(aC[PC] = bC.next);
                const CC = CC => {
                  var DC;
                  return "function" == typeof CC ? null !== (DC = CC.__rrweb_layer__) && void 0 !== DC ? DC : CC.__posthog_layer__ : void 0
                };
                let DC = aC[PC],
                  lC = CC(DC);
                for (; lC;) {
                  if (lC.next === cC) return void(lC.next = bC.next);
                  DC = lC.next, lC = CC(DC)
                }
              }
            } catch (CC) {
              return () => {}
            }
          }(DC, lC) : () => {}
        }
      }
      const Da = "u" > typeof window ? window : void 0,
        la = "u" > typeof globalThis ? globalThis : Da,
        oa = null == la ? void 0 : la.document,
        aa = null == la ? void 0 : la.location;
      null != la && la.XMLHttpRequest && new la.XMLHttpRequest;
      const Pa = "undefined" != typeof globalThis ? globalThis : Da;
      Pa && "undefined" == typeof self && (Pa.self = Pa), Pa && "undefined" == typeof File && (Pa.File = function() {});
      const Aa = null != Da ? Da : {},
        Ka = Object.prototype,
        La = Ka.hasOwnProperty,
        va = Ka.toString,
        ba = Array.isArray || function(CC) {
          return "[object Array]" === va.call(CC)
        },
        ca = CC => "function" == typeof CC,
        ha = CC => CC === Object(CC) && !ba(CC),
        ka = CC => void 0 === CC,
        Qa = CC => "[object String]" == va.call(CC),
        ra = CC => null === CC,
        ya = CC => ka(CC) || ra(CC),
        ia = CC => "[object Number]" == va.call(CC) && CC == CC,
        Xa = CC => "[object Boolean]" === va.call(CC),
        Ra = CC => CC instanceof FormData;

      function Ea(CC, DC, lC, oC, aC) {
        return DC > lC && (oC.warn("min cannot be greater than max."), DC = lC), ia(CC) ? CC > lC ? (oC.warn(" cannot be  greater than max: " + lC + ". Using max value instead."), lC) : DC > CC ? (oC.warn(" cannot be less than min: " + DC + ". Using min value instead."), DC) : CC : (oC.warn(" must be a number. using max or fallback. max: " + lC + ", fallback: " + aC), Ea(null != aC ? aC : lC, DC, lC, oC))
      }
      var xa = class {
        constructor(CC) {
          this.C = {}, this.I = CC.I, this.R = Ea(CC.bucketSize, 0, 100, CC.A), this.$ = Ea(CC.refillRate, 0, this.R, CC.A), this.O = Ea(CC.refillInterval, 0, 864e5, CC.A)
        }
        F(CC, DC) {
          const lC = Math.floor((DC - CC.lastAccess) / this.O);
          lC > 0 && (CC.tokens = Math.min(CC.tokens + lC * this.$, this.R), CC.lastAccess = CC.lastAccess + lC * this.O)
        }
        consumeRateLimit(CC) {
          var DC;
          const lC = Date.now(),
            oC = String(CC);
          let aC = this.C[oC];
          return aC ? this.F(aC, lC) : (aC = {
            tokens: this.R,
            lastAccess: lC
          }, this.C[oC] = aC), 0 === aC.tokens || (aC.tokens--, 0 === aC.tokens && (null === (DC = this.I) || void 0 === DC || DC.call(this, CC)), 0 === aC.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function na(CC) {
        return CC ? CC.split("#")[0] : CC
      }
      const wa = "NativeGzipValidationError";
      let ua;
      const ja = CC => {
          throw function(CC, DC) {
            const lC = new Error(DC);
            try {
              Object.defineProperty(lC, "name", {
                value: CC,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (CC) {}
            return lC
          }(wa, `Native gzip produced invalid output: ${CC}`)
        },
        Sa = (Ba = PC((function*(CC, DC) {
          18 > CC.size && ja("too-short");
          const lC = new Uint8Array(yield CC.slice(0, 10).arrayBuffer());
          var oC;
          (2 > (oC = lC).length || 31 !== oC[0] || 139 !== oC[1] || 8 !== lC[2]) && ja("invalid-header");
          const aC = new DataView(yield CC.slice(CC.size - 8).arrayBuffer());
          aC.getUint32(0, !0) !== (CC => {
            const DC = (() => {
              if (ua) return ua;
              ua = [];
              for (let CC = 0; 256 > CC; CC++) {
                let DC = CC;
                for (let CC = 0; 8 > CC; CC++) DC = 1 & DC ? 3988292384 ^ DC >>> 1 : DC >>> 1;
                ua[CC] = DC >>> 0
              }
              return ua
            })();
            let lC = 4294967295;
            for (let oC = 0; CC.length > oC; oC++) lC = DC[255 & (lC ^ CC[oC])] ^ lC >>> 8;
            return (4294967295 ^ lC) >>> 0
          })(DC) && ja("invalid-crc");
          const PC = DC.length >>> 0;
          aC.getUint32(4, !0) !== PC && ja("invalid-size")
        })), function(CC, DC) {
          return Ba.apply(this, arguments)
        });
      var Ba;

      function sa() {
        return sa = PC((function*(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            lC = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const DC = (new TextEncoder).encode(CC),
              lC = new globalThis.CompressionStream("gzip"),
              aC = lC.writable.getWriter(),
              AC = aC.write(DC).then((() => aC.close())).catch((oC = PC((function*(CC) {
                try {
                  yield aC.abort(CC)
                } catch (CC) {}
                throw CC
              })), function(CC) {
                return oC.apply(this, arguments)
              })),
              KC = new Response(lC.readable).blob(),
              [LC] = yield Promise.all([KC, AC]);
            return yield Sa(LC, DC), LC
          } catch (CC) {
            if (null == lC ? void 0 : lC.rethrow) throw CC;
            return DC && console.error("Failed to gzip compress data", CC), null
          }
          var oC
        })), sa.apply(this, arguments)
      }
      const Za = "0.9.4",
        Ua = {
          DEBUG: !1,
          LIB_VERSION: Za,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Za
        },
        Ta = function(CC) {
          let {
            debugEnabled: DC
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const lC = {
            N(lC) {
              let oC;
              try {
                oC = typeof window > "u" ? void 0 : window
              } catch (CC) {
                return
              }
              for (var aC = arguments.length, PC = new Array(aC > 1 ? aC - 1 : 0), AC = 1; AC < aC; AC++) PC[AC - 1] = arguments[AC];
              oC && (Ua.DEBUG || oC.POSTHOG_DEBUG || DC) && !ka(oC.console) && oC.console && ("__rrweb_original__" in oC.console[lC] ? oC.console[lC].__rrweb_original__ : oC.console[lC])(CC, ...PC)
            },
            debug() {
              for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
              lC.N("debug", ...DC)
            },
            info() {
              for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
              lC.N("log", ...DC)
            },
            warn() {
              for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
              lC.N("warn", ...DC)
            },
            error() {
              for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
              lC.N("error", ...DC)
            },
            critical() {
              for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
              console.error(CC, ...lC)
            },
            uninitializedWarning(CC) {
              lC.error(`You must initialize PostHog before calling ${CC}`)
            },
            createLogger: (DC, lC) => Ta(`${CC} ${DC}`, lC)
          };
          return lC
        },
        da = Ta("[PostHog.js]"),
        Ma = da.createLogger;

      function Ia(CC, DC) {
        if (!ya(CC))
          if (ba(CC)) CC.forEach(DC);
          else if (Ra(CC)) CC.forEach(((CC, lC) => DC(CC, lC)));
        else
          for (const lC in CC) La.call(CC, lC) && DC(CC[lC], lC)
      }

      function ea(CC, DC, lC, oC) {
        const {
          capture: aC = !1,
          passive: PC = !0
        } = null != oC ? oC : {};
        null == CC || CC.addEventListener(DC, lC, {
          capture: aC,
          passive: PC
        })
      }
      const qa = ["localhost", "127.0.0.1"],
        ta = CC => {
          const DC = null == oa ? void 0 : oa.createElement("a");
          return ka(DC) ? null : (DC.href = CC, DC)
        },
        Fa = () => {},
        Ja = CC => {
          var DC;
          if (ca(CC)) return null !== (DC = CC.__posthog_layer__) && void 0 !== DC ? DC : CC.__rrweb_layer__
        };

      function Oa(CC, DC, lC) {
        try {
          if (!(DC in CC)) return Fa;
          const oC = {
              next: CC[DC]
            },
            aC = lC((function() {
              for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
              return oC.next.apply(this, DC)
            }));
          return ca(aC) && (aC.prototype = aC.prototype || {}, Object.defineProperties(aC, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: oC
            }
          })), CC[DC] = aC, () => {
            if (CC[DC] === aC) return void(CC[DC] = oC.next);
            let lC = CC[DC],
              PC = Ja(lC);
            for (; PC;) {
              if (PC.next === aC) return void(PC.next = oC.next);
              lC = PC.next, PC = Ja(lC)
            }
          }
        } catch (CC) {
          return Fa
        }
      }

      function Va(CC, DC) {
        var lC;
        const oC = function(CC) {
            try {
              return "string" == typeof CC ? new URL(CC).hostname : "url" in CC ? new URL(CC.url).hostname : CC.hostname
            } catch (CC) {
              return null
            }
          }(CC),
          aC = {
            hostname: oC,
            isHostDenied: !1
          };
        if (!(null === (lC = DC.payloadHostDenyList) || void 0 === lC ? void 0 : lC.length) || !(null == oC ? void 0 : oC.trim().length)) return aC;
        for (const PC of DC.payloadHostDenyList)
          if (oC.endsWith(PC)) return {
            hostname: oC,
            isHostDenied: !0
          };
        return aC
      }

      function Ha(CC) {
        var DC;
        const lC = null == Da || null === (DC = Da.location) || void 0 === DC ? void 0 : DC.href;
        return ka(lC) ? void 0 : function(CC, DC) {
          var lC;
          const oC = null == CC || null === (lC = CC.config) || void 0 === lC ? void 0 : lC.get_current_url;
          if (!ca(oC)) return DC;
          try {
            const CC = oC(DC);
            return Qa(CC) && CC ? CC : DC
          } catch (CC) {
            return da.error("Error in get_current_url, falling back to window.location.href", CC), DC
          }
        }(CC, lC)
      }
      const Wa = "$stored_person_properties",
        ma = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        fa = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Ga = [16, 15, 14, 13],
        ga = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        za = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Ya = /[0-9A-Za-z_]/;

      function Na(CC) {
        let DC = 0,
          lC = !1;
        for (let oC = CC.length - 1; oC >= 0; oC--) {
          let aC = CC.charCodeAt(oC) - 48;
          lC && (aC *= 2, aC > 9 && (aC -= 9)), DC += aC, lC = !lC
        }
        return DC % 10 == 0
      }
      const pa = 1e6;

      function CP(CC) {
        var DC;
        return Math.min(pa, null !== (DC = CC.payloadSizeLimitBytes) && void 0 !== DC ? DC : pa)
      }
      const DP = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: CC => CC,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: pa,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        lP = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        oP = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        aP = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        PP = CC => {
          ya(CC) || Ia(Object.keys(CC), (DC => {
            (CC => {
              const DC = CC.toLowerCase();
              return lP.includes(DC) || aP.some((CC => DC.includes(CC)))
            })(DC) && (CC[DC] = "redacted")
          }))
        },
        AP = ["/s/", "/e/", "/i/"];

      function KP(CC, DC, lC, oC) {
        if (ya(CC)) return CC;
        let aC = (null == DC ? void 0 : DC["content-length"]) || function(CC) {
          return new Blob([CC]).size
        }(CC);
        return Qa(aC) && (aC = parseInt(aC)), aC > lC ? `[SessionRecording] ${oC} body too large to record (${aC} bytes)` : CC
      }

      function LP(CC, DC) {
        if (ya(CC)) return CC;
        let lC = CC;
        return function(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (ya(CC)) return !1;
          if (Qa(CC)) {
            if (CC = CC.trim(), DC ? ma.test((CC || "").replace(/[- ]/g, "")) : function(CC) {
                let DC;
                for (fa.lastIndex = 0; DC = fa.exec(CC);) {
                  const CC = DC[2];
                  if (!CC) continue;
                  const lC = CC.replace(/[- ]/g, "");
                  for (let DC = 0; lC.length > DC; DC++)
                    for (const CC of Ga) {
                      const oC = DC + CC;
                      if (lC.length >= oC) {
                        const CC = lC.slice(DC, oC);
                        if (ma.test(CC) && Na(CC)) return !0
                      }
                    }
                }
                return !1
              }(CC)) return !1;
            if (DC ? ga.test(CC) : function(CC) {
                let DC;
                for (za.lastIndex = 0; DC = za.exec(CC);) {
                  const CC = DC[1],
                    lC = DC[3];
                  if (!(CC && lC && Ya.test(CC) && Ya.test(lC))) return !0
                }
                return !1
              }(CC)) return !1
          }
          return !0
        }(lC, !1) || (lC = "[SessionRecording] " + DC + " body redacted"), Ia(oP, (CC => {
          (null == lC ? void 0 : lC.length) && -1 !== (null == lC ? void 0 : lC.indexOf(CC)) && (lC = "[SessionRecording] " + DC + " body redacted as might contain: " + CC)
        })), lC
      }
      const vP = new WeakSet,
        bP = Ma("[Recorder]"),
        cP = CC => "navigation" === CC.entryType,
        hP = CC => "resource" === CC.entryType,
        kP = () => {};

      function QP(CC, DC) {
        var lC;
        return cP(DC) && "complete" === (null === (lC = CC.document) || void 0 === lC ? void 0 : lC.readyState) && DC.loadEventEnd > 0
      }

      function rP(CC, DC) {
        return DC.recordInitialRequests ? CC.performance.getEntries().filter((lC => QP(CC, lC) || hP(lC) && DC.initiatorTypes.includes(lC.initiatorType))) : DC.performanceEntryTypeToObserve.includes("navigation") ? function(CC) {
          var DC;
          return "complete" !== (null === (DC = CC.document) || void 0 === DC ? void 0 : DC.readyState) ? [] : CC.performance.getEntriesByType("navigation").filter((DC => QP(CC, DC)))
        }(CC) : []
      }

      function yP(CC, DC) {
        return !!DC && (Xa(DC) || DC[CC])
      }

      function iP(CC) {
        if ("undefined" == typeof Request) return !1;
        if (CC instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(CC)
        } catch (CC) {
          return !1
        }
      }
      const XP = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function RP(CC) {
        let {
          type: DC,
          recordBody: lC,
          headers: oC,
          url: aC
        } = CC;

        function PC(CC) {
          const DC = Object.keys(oC).find((CC => "content-type" === CC.toLowerCase())),
            lC = DC && oC[DC];
          return CC.some((CC => null == lC ? void 0 : lC.toLowerCase().includes(CC)))
        }
        if (!lC) return !1;
        if (function CC(DC) {
            try {
              return "string" == typeof DC ? DC.startsWith("blob:") : DC instanceof URL ? "blob:" === DC.protocol : !!iP(DC) && CC(DC.url)
            } catch (CC) {
              return !1
            }
          }(aC)) return !1;
        if (PC(XP)) return !1;
        if (Xa(lC)) return !0;
        if (ba(lC)) return PC(lC);
        const AC = lC[DC];
        return Xa(AC) ? AC : PC(AC)
      }

      function EP(CC, DC, lC, oC, aC) {
        return xP.apply(this, arguments)
      }

      function xP() {
        return xP = PC((function*(CC, DC, lC, oC, aC) {
          let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (PC > 10) return bP.warn("Failed to get performance entry for request", {
            url: lC,
            initiatorType: DC
          }), null;
          const AC = function(CC, DC) {
            for (let lC = CC.length - 1; lC >= 0; lC -= 1)
              if (DC(CC[lC])) return CC[lC]
          }(CC.performance.getEntriesByName(lC), (CC => hP(CC) && CC.initiatorType === DC && (ka(oC) || CC.startTime >= oC) && (ka(aC) || aC >= CC.startTime)));
          return AC || (yield new Promise((CC => setTimeout(CC, 50 * PC))), EP(CC, DC, lC, oC, aC, PC + 1))
        })), xP.apply(this, arguments)
      }

      function nP(CC) {
        let {
          body: DC,
          options: lC,
          url: oC
        } = CC;
        if (ya(DC)) return null;
        const {
          hostname: aC,
          isHostDenied: PC
        } = Va(oC, lC);
        if (PC) return aC + " is in deny list";
        if (Qa(DC)) return DC;
        if ((CC => "u" > typeof Document && CC instanceof Document)(DC)) return DC.textContent;
        if (Ra(DC)) return function(CC) {
          let DC, lC, oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const aC = [];
          return Ia(CC, (function(CC, oC) {
            ka(CC) || ka(oC) || "undefined" === oC || (DC = encodeURIComponent((CC => CC instanceof File)(CC) ? CC.name : CC.toString()), lC = encodeURIComponent(oC), aC[aC.length] = lC + "=" + DC)
          })), aC.join(oC)
        }(DC);
        if (ha(DC)) try {
          return JSON.stringify(DC)
        } catch (DC) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(DC)
      }

      function wP(CC, DC) {
        let {
          entry: lC,
          method: aC,
          status: PC,
          networkRequest: AC,
          isInitial: KC,
          start: LC,
          end: vC,
          url: bC,
          initiatorType: cC
        } = DC;
        LC = lC ? lC.startTime : LC, vC = lC ? lC.responseEnd : vC;
        const hC = Math.floor(Date.now() - CC.performance.now()),
          kC = Math.floor(hC + (LC || 0)),
          QC = [oC(oC({}, lC ? JSON.parse(JSON.stringify(lC.toJSON())) : {
            name: bC
          }), {}, {
            startTime: ka(LC) ? void 0 : Math.round(LC),
            endTime: ka(vC) ? void 0 : Math.round(vC),
            timeOrigin: hC,
            timestamp: kC,
            method: aC,
            initiatorType: cC || (lC ? lC.initiatorType : void 0),
            status: PC,
            requestHeaders: AC.requestHeaders,
            requestBody: AC.requestBody,
            responseHeaders: AC.responseHeaders,
            responseBody: AC.responseBody,
            isInitial: KC
          })];
        if ((CC => !ra(CC) && ("navigation" === CC.entryType || "resource" === CC.entryType))(lC))
          for (const oC of lC.serverTiming || []) QC.push({
            timeOrigin: hC,
            timestamp: kC,
            startTime: Math.round(lC.startTime),
            name: oC.name,
            duration: oC.duration,
            entryType: "serverTiming"
          });
        return QC
      }
      const uP = ["video/", "audio/"];

      function jP(CC) {
        return ha(CC) && ca(CC.getReader) && ca(CC.tee)
      }
      const SP = "[SessionReplay] Timeout while trying to read body",
        BP = "[SessionReplay] Failed to read body";

      function sP(CC) {
        return `${BP}: ${CC}`
      }

      function ZP(CC) {
        return `[SessionReplay] Body too large to record (> ${CC} bytes)`
      }

      function UP(CC, DC) {
        if (!DC.streamNetworkBody) return function(CC) {
          return new Promise((DC => {
            const lC = setTimeout((() => DC(SP)), 500);
            try {
              CC.clone().text().then((CC => DC(CC)), (CC => DC(sP(CC)))).finally((() => clearTimeout(lC)))
            } catch (CC) {
              clearTimeout(lC), DC(BP)
            }
          }))
        }(CC);
        const lC = CP(DC);
        return function(CC, DC) {
          try {
            var lC, oC;
            const aC = null === (lC = CC.headers) || void 0 === lC || null === (oC = lC.get) || void 0 === oC ? void 0 : oC.call(lC, "content-length");
            if (!aC) return !1;
            const PC = parseInt(aC, 10);
            return Number.isFinite(PC) && PC > DC
          } catch (CC) {
            return !1
          }
        }(CC, lC) ? Promise.resolve(ZP(lC)) : function(CC, DC) {
          return new Promise((lC => {
            let oC, aC = !1;

            function PC() {
              try {
                null == oC || oC.cancel().catch((() => {}))
              } catch (CC) {}
            }

            function AC(CC) {
              aC || (aC = !0, clearTimeout(KC), PC(), lC(CC))
            }
            const KC = setTimeout((() => AC(SP)), 500);
            let LC;
            try {
              LC = CC.clone()
            } catch (CC) {
              return void AC(BP)
            }
            const vC = LC.body;
            if (!jP(vC) || "undefined" == typeof TextDecoder) {
              try {
                LC.text().then((CC => AC(CC)), (CC => AC(sP(CC))))
              } catch (CC) {
                AC(BP)
              }
              return
            }
            try {
              oC = vC.getReader()
            } catch (CC) {
              return void AC(BP)
            }
            const bC = [];
            let cC = 0;
            ! function CC() {
              oC.read().then((lC => {
                let {
                  done: oC,
                  value: KC
                } = lC;
                if (aC) PC();
                else if (oC) AC((new TextDecoder).decode(function(CC, DC) {
                  const lC = new Uint8Array(DC);
                  let oC = 0;
                  for (const aC of CC) lC.set(aC, oC), oC += aC.byteLength;
                  return lC
                }(bC, cC)));
                else {
                  if (KC) {
                    if (cC + KC.byteLength > DC) return void AC(ZP(DC));
                    cC += KC.byteLength, bC.push(KC)
                  }
                  CC()
                }
              }), (CC => AC(sP(CC))))
            }()
          }))
        }(CC, lC)
      }

      function TP(CC) {
        return dP.apply(this, arguments)
      }

      function dP() {
        return (dP = PC((function*(CC) {
          let {
            r: DC,
            options: lC,
            url: oC
          } = CC;
          const {
            hostname: aC,
            isHostDenied: PC
          } = Va(oC, lC);
          return PC ? Promise.resolve(aC + " is in deny list") : UP(DC, lC)
        }))).apply(this, arguments)
      }

      function MP(CC) {
        return IP.apply(this, arguments)
      }

      function IP() {
        return (IP = PC((function*(CC) {
          let {
            r: DC,
            options: lC,
            url: oC
          } = CC;
          const aC = function(CC) {
            let {
              r: DC,
              options: lC,
              url: oC
            } = CC;
            var aC;
            if ("chunked" === DC.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const PC = null === (aC = DC.headers.get("Content-Type")) || void 0 === aC ? void 0 : aC.toLowerCase(),
              AC = uP.some((CC => null == PC ? void 0 : PC.startsWith(CC)));
            if (PC && AC) return `Content-Type ${PC} is not supported`;
            const {
              hostname: KC,
              isHostDenied: LC
            } = Va(oC, lC);
            return LC ? KC + " is in deny list" : null
          }({
            r: DC,
            options: lC,
            url: oC
          });
          return ra(aC) ? UP(DC, lC) : Promise.resolve(aC)
        }))).apply(this, arguments)
      }
      let eP = null;

      function qP(CC, DC, lC) {
        if (!("performance" in DC)) return () => {};
        if (eP) return bP.warn("Network observer already initialised, doing nothing"), () => {};
        const aC = lC ? Object.assign({}, DP, lC) : DP;
        let AC = !0,
          KC = !1;
        const LC = DC => {
            if (!AC) return;
            const lC = [];
            let PC = !1;
            DC.requests.forEach((CC => {
              const DC = "serverTiming" === CC.entryType;
              if (DC && PC) return;
              let oC;
              try {
                oC = aC.maskRequestFn(CC)
              } catch (CC) {
                return KC || (KC = !0, bP.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(DC || (PC = !0))
              }
              DC || (PC = !oC || (CC => !!CC && vP.has(CC))(oC)), oC && lC.push(oC)
            })), lC.length > 0 && CC(oC(oC({}, DC), {}, {
              requests: lC
            }))
          },
          vC = function(CC, DC, lC) {
            try {
              CC({
                requests: rP(DC, lC).flatMap((CC => wP(DC, {
                  entry: CC,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (CC) {
              bP.error("Failed to capture initial performance entries for network capture", CC)
            }
            const oC = DC.PerformanceObserver,
              aC = null == oC ? void 0 : oC.supportedEntryTypes;
            if (!oC || !ba(aC)) return;
            const PC = aC.filter((CC => lC.performanceEntryTypeToObserve.includes(CC)));
            if (!PC.length) return;
            const AC = new oC((oC => {
              CC({
                requests: oC.getEntries().filter((CC => cP(CC) || hP(CC) && lC.initiatorTypes.includes(CC.initiatorType) && (CC => !lC.recordBody && !lC.recordHeaders || "xmlhttprequest" !== CC.initiatorType && "fetch" !== CC.initiatorType)(CC))).flatMap((CC => wP(DC, {
                  entry: CC,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return AC.observe({
              entryTypes: PC
            }), () => {
              AC.disconnect()
            }
          }(LC, DC, aC),
          bC = aC.recordHeaders || aC.recordBody;
        if (!vC && !bC) return AC = !1, kP;
        let cC = () => {},
          hC = () => {};
        return bC && (cC = function(CC, DC, lC) {
          if (!lC.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const oC = yP("request", lC.recordHeaders),
            aC = yP("response", lC.recordHeaders),
            PC = Oa(DC.XMLHttpRequest.prototype, "open", (PC => function(AC, KC) {
              let LC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                vC = arguments.length > 3 ? arguments[3] : void 0,
                bC = arguments.length > 4 ? arguments[4] : void 0;
              const cC = this;
              try {
                const PC = new Request(KC),
                  LC = {};
                let vC, bC;
                const hC = {},
                  kC = cC.setRequestHeader.bind(cC);
                cC.setRequestHeader = (CC, DC) => (hC[CC] = DC, kC(CC, DC)), oC && (LC.requestHeaders = hC);
                const QC = cC.send.bind(cC);
                cC.send = CC => (RP({
                  type: "request",
                  headers: hC,
                  url: KC,
                  recordBody: lC.recordBody
                }) && (LC.requestBody = nP({
                  body: CC,
                  options: lC,
                  url: KC
                })), vC = DC.performance.now(), QC(CC));
                const rC = () => {
                    cC.removeEventListener("readystatechange", yC), cC.removeEventListener("error", rC), cC.removeEventListener("abort", rC), cC.removeEventListener("timeout", rC)
                  },
                  yC = () => {
                    if (cC.readyState !== cC.DONE) return;
                    rC(), bC = DC.performance.now();
                    const oC = {};
                    cC.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((CC => {
                      const DC = CC.split(": "),
                        lC = DC.shift(),
                        aC = DC.join(": ");
                      lC && (oC[lC] = aC)
                    })), aC && (LC.responseHeaders = oC), RP({
                      type: "response",
                      headers: oC,
                      url: KC,
                      recordBody: lC.recordBody
                    }) && (LC.responseBody = nP({
                      body: cC.response,
                      options: lC,
                      url: KC
                    })), EP(DC, "xmlhttprequest", PC.url, vC, bC).then((lC => {
                      CC({
                        requests: wP(DC, {
                          entry: lC,
                          method: AC,
                          status: null == cC ? void 0 : cC.status,
                          networkRequest: LC,
                          start: vC,
                          end: bC,
                          url: KC.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                cC.addEventListener("readystatechange", yC), cC.addEventListener("error", rC), cC.addEventListener("abort", rC), cC.addEventListener("timeout", rC)
              } catch (CC) {
                bP.error("Failed to instrument XHR for network capture", CC)
              }
              PC.call(cC, AC, KC.toString(), LC, vC, bC)
            }));
          return () => {
            PC()
          }
        }(LC, DC, aC), hC = !0 === aC.captureFetchSynchronously ? function(CC, DC, lC) {
          if (!lC.initiatorTypes.includes("fetch")) return () => {};
          const oC = yP("request", lC.recordHeaders),
            aC = yP("response", lC.recordHeaders),
            AC = Oa(DC, "fetch", (AC => function(KC, LC) {
              let vC;
              try {
                vC = new Request(KC, LC)
              } catch (CC) {
                bP.error("Failed to instrument fetch for network capture", CC);
                try {
                  return Promise.resolve(AC(KC, LC))
                } catch (CC) {
                  return new Promise(((lC, oC) => oC(CC)))
                }
              }
              const bC = {};
              let cC, hC;
              const kC = PC((function*() {
                  try {
                    const CC = {};
                    vC.headers.forEach(((DC, lC) => {
                      CC[lC] = DC
                    })), oC && (bC.requestHeaders = CC), !jP(null == LC ? void 0 : LC.body) && RP({
                      type: "request",
                      headers: CC,
                      url: KC,
                      recordBody: lC.recordBody
                    }) && (bC.requestBody = yield TP({
                      r: vC,
                      options: lC,
                      url: KC
                    }))
                  } catch (CC) {
                    bP.error("Failed to record fetch request for network capture", CC)
                  }
                }))(),
                QC = (rC = PC((function*(CC) {
                  try {
                    const DC = {};
                    CC.headers.forEach(((CC, lC) => {
                      DC[lC] = CC
                    })), aC && (bC.responseHeaders = DC), RP({
                      type: "response",
                      headers: DC,
                      url: KC,
                      recordBody: lC.recordBody
                    }) && (bC.responseBody = yield MP({
                      r: CC,
                      options: lC,
                      url: KC
                    }))
                  } catch (CC) {
                    bP.error("Failed to record fetch response for network capture", CC)
                  }
                })), function(CC) {
                  return rC.apply(this, arguments)
                });
              var rC;
              try {
                cC = DC.performance.now()
              } catch (CC) {}
              let yC;
              try {
                yC = iP(KC) ? AC(vC) : AC(KC, LC)
              } catch (CC) {
                yC = new Promise(((lC, oC) => oC(CC)))
              }
              const iC = Promise.resolve(yC).then((CC => {
                try {
                  hC = DC.performance.now()
                } catch (CC) {}
                return {
                  status: "fulfilled",
                  response: CC
                }
              }), (CC => ({
                status: "rejected",
                error: CC
              })));
              return PC((function*() {
                let lC;
                try {
                  yield kC;
                  const CC = yield iC;
                  if ("rejected" === CC.status) throw CC.error;
                  return lC = CC.response, yield QC(lC), lC
                } finally {
                  (oC = lC, EP(DC, "fetch", vC.url, cC, hC).then((lC => {
                    CC({
                      requests: wP(DC, {
                        entry: lC,
                        method: vC.method,
                        status: null == oC ? void 0 : oC.status,
                        networkRequest: bC,
                        start: cC,
                        end: hC,
                        url: vC.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var oC
              }))()
            }));
          return () => {
            AC()
          }
        }(LC, DC, aC) : function(CC, DC, lC) {
          if (!lC.initiatorTypes.includes("fetch")) return () => {};
          const oC = yP("request", lC.recordHeaders),
            aC = yP("response", lC.recordHeaders),
            AC = Oa(DC, "fetch", (AC => function() {
              var KC = PC((function*(PC, KC) {
                let LC, vC;
                try {
                  LC = new Request(PC, KC)
                } catch (CC) {
                  return bP.error("Failed to instrument fetch for network capture", CC), AC(PC, KC)
                }
                const bC = {};
                let cC, hC;
                try {
                  try {
                    const CC = {};
                    LC.headers.forEach(((DC, lC) => {
                      CC[lC] = DC
                    })), oC && (bC.requestHeaders = CC), !jP(null == KC ? void 0 : KC.body) && RP({
                      type: "request",
                      headers: CC,
                      url: PC,
                      recordBody: lC.recordBody
                    }) && (bC.requestBody = yield TP({
                      r: LC,
                      options: lC,
                      url: PC
                    }))
                  } catch (CC) {
                    bP.error("Failed to record fetch request for network capture", CC)
                  }
                  cC = DC.performance.now(), vC = iP(PC) ? yield AC(LC): yield AC(PC, KC), hC = DC.performance.now();
                  try {
                    const CC = {};
                    vC.headers.forEach(((DC, lC) => {
                      CC[lC] = DC
                    })), aC && (bC.responseHeaders = CC), RP({
                      type: "response",
                      headers: CC,
                      url: PC,
                      recordBody: lC.recordBody
                    }) && (bC.responseBody = yield MP({
                      r: vC,
                      options: lC,
                      url: PC
                    }))
                  } catch (CC) {
                    bP.error("Failed to record fetch response for network capture", CC)
                  }
                  return vC
                } finally {
                  EP(DC, "fetch", LC.url, cC, hC).then((lC => {
                    CC({
                      requests: wP(DC, {
                        entry: lC,
                        method: LC.method,
                        status: null == vC ? void 0 : vC.status,
                        networkRequest: bC,
                        start: cC,
                        end: hC,
                        url: LC.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(CC, DC) {
                return KC.apply(this, arguments)
              }
            }()));
          return () => {
            AC()
          }
        }(LC, DC, aC)), eP = () => {
          AC = !1, null == vC || vC(), cC(), hC(), eP = null
        }, eP
      }
      const tP = "$replay_override_sampling",
        FP = "$replay_override_linked_flag",
        JP = "$replay_override_url_trigger",
        OP = "$replay_override_event_trigger",
        VP = "$session_is_sampled",
        HP = "$session_recording_url_trigger_activated_session",
        WP = "$session_recording_event_trigger_activated_session",
        mP = "$posthog_sr_group_event_trigger_",
        fP = "$posthog_sr_group_url_trigger_",
        GP = "$sess_rec_flush_size",
        gP = "$sdk_debug_replay_event_trigger_status",
        zP = "$sdk_debug_replay_linked_flag_trigger_status",
        YP = "$sdk_debug_replay_matched_recording_trigger_groups",
        NP = "$sdk_debug_replay_pending_trigger_conditions",
        pP = "$sdk_debug_replay_remote_trigger_matching_config",
        CA = "$sdk_debug_replay_trigger_groups_count",
        DA = "$sdk_debug_replay_url_trigger_status",
        lA = "$sdk_debug_rrweb_attached",
        oA = "$sdk_debug_rrweb_start_attempted",
        aA = "$session_recording_start_reason",
        PA = "disabled",
        AA = "sampled",
        KA = "active",
        LA = "buffering",
        vA = "paused",
        bA = "rrweb_error",
        cA = "trigger_activated",
        hA = "trigger_pending",
        kA = "trigger_disabled";

      function QA(CC, DC, lC, oC, aC, PC) {
        return 0 === DC ? kA : (null == CC ? void 0 : CC.get_property(lC ? oC + lC : aC)) === PC ? cA : hA
      }

      function rA(CC, DC, lC) {
        return DC.some((DC => {
          var oC;
          return "regex" === DC.matching && (null !== (oC = null == lC ? void 0 : lC.get(DC.url)) && void 0 !== oC ? oC : new RegExp(DC.url)).test(CC)
        }))
      }

      function yA(CC) {
        return CC.includes("trigger_activated") ? cA : CC.includes("trigger_pending") ? hA : kA
      }

      function iA(CC) {
        const DC = new Set(CC);
        switch (DC.delete(kA), DC.size) {
          case 0:
            return kA;
          case 1:
            return Array.from(DC)[0];
          default:
            return hA
        }
      }
      var XA = class {
          constructor(CC) {
            this.q = CC
          }
          triggerStatus(CC) {
            return yA(this.q.map((DC => DC.triggerStatus(CC))))
          }
          triggerStatusNoSideEffects(CC) {
            return yA(this.q.map((DC => DC.triggerStatusNoSideEffects(CC))))
          }
          stop() {
            this.q.forEach((CC => CC.stop()))
          }
        },
        RA = class {
          constructor(CC) {
            this.q = CC
          }
          triggerStatus(CC) {
            return iA(this.q.map((DC => DC.triggerStatus(CC))))
          }
          triggerStatusNoSideEffects(CC) {
            return iA(this.q.map((DC => DC.triggerStatusNoSideEffects(CC))))
          }
          stop() {
            this.q.forEach((CC => CC.stop()))
          }
        },
        EA = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return cA
          }
          stop() {}
        };
      const xA = CC => "sessionRecording" in CC;
      var nA = class {
          constructor(CC, DC) {
            this._instance = CC, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = DC
          }
          onConfig(CC) {
            var DC, lC;
            this.j = (xA(CC) ? ha(CC.sessionRecording) ? null === (DC = CC.sessionRecording) || void 0 === DC ? void 0 : DC.urlTriggers : [] : null == CC ? void 0 : CC.urlTriggers) || [], this.B = (xA(CC) ? ha(CC.sessionRecording) ? null === (lC = CC.sessionRecording) || void 0 === lC ? void 0 : lC.urlBlocklist : [] : null == CC ? void 0 : CC.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const CC of this.j)
              if ("regex" === CC.matching && !this.H.has(CC.url)) try {
                this.H.set(CC.url, new RegExp(CC.url))
              } catch (DC) {
                da.error("Invalid URL trigger regex pattern:", CC.url, DC)
              }
            for (const CC of this.B)
              if ("regex" === CC.matching && !this.U.has(CC.url)) try {
                this.U.set(CC.url, new RegExp(CC.url))
              } catch (DC) {
                da.error("Invalid URL blocklist regex pattern:", CC.url, DC)
              }
          }
          onRemoteConfig(CC) {
            this.onConfig(CC)
          }
          Z(CC) {
            return QA(this._instance, this.j.length, this.V, fP, HP, CC)
          }
          triggerStatus(CC) {
            const DC = this.triggerStatusNoSideEffects(CC);
            return this._instance.register_for_session({
              [DA]: DC
            }), DC
          }
          triggerStatusNoSideEffects(CC) {
            return this.Z(CC)
          }
          isCurrentUrlBlocked() {
            const CC = Ha(this._instance);
            if (!CC) return !1;
            try {
              return rA(CC, this.B, this.U)
            } catch (CC) {
              return !0
            }
          }
          checkUrlBlocklist(CC, DC) {
            const lC = Ha(this._instance);
            if (!lC) return;
            if (lC === this.W) return;
            this.W = lC;
            const oC = this.urlBlocked,
              aC = rA(lC, this.B, this.U);
            oC && aC || (aC && !oC ? CC() : !aC && oC && DC())
          }
          checkUrlTriggerConditions(CC, DC, lC, oC) {
            const aC = Ha(this._instance);
            if (!aC) return;
            if (aC === this.W) return;
            this.W = aC;
            const PC = this.urlBlocked,
              AC = rA(aC, this.B, this.U);
            AC && !PC ? CC() : !AC && PC && DC();
            const KC = this.Z(oC) === cA,
              LC = rA(aC, this.j, this.H);
            !KC && LC && lC("url", aC)
          }
          stop() {
            this.W = ""
          }
        },
        wA = class {
          constructor(CC) {
            this._instance = CC, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const CC = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [zP]: CC
            }), CC
          }
          triggerStatusNoSideEffects() {
            let CC = hA;
            return ya(this.linkedFlag) && (CC = kA), this.linkedFlagSeen && (CC = cA), CC
          }
          onConfig(CC, DC) {
            var lC;
            if (this.linkedFlag = (xA(CC) ? ha(CC.sessionRecording) ? null === (lC = CC.sessionRecording) || void 0 === lC ? void 0 : lC.linkedFlag : null : null == CC ? void 0 : CC.linkedFlag) || null, !ya(this.linkedFlag) && !this.linkedFlagSeen) {
              const CC = Qa(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                lC = Qa(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((oC, aC) => {
                let PC = !1;
                if (ha(aC) && CC in aC) {
                  const DC = aC[CC];
                  PC = Xa(DC) ? !0 === DC : lC ? DC === lC : !!DC
                }
                const AC = PC && !this.linkedFlagSeen;
                this.linkedFlagSeen = PC, AC && DC(CC, lC)
              }))
            }
          }
          onRemoteConfig(CC, DC) {
            this.onConfig(CC, DC)
          }
          stop() {
            this.J()
          }
        },
        uA = class {
          constructor(CC, DC) {
            this._instance = CC, this.K = [], this.V = DC
          }
          onConfig(CC) {
            var DC;
            this.K = (xA(CC) ? ha(CC.sessionRecording) ? null === (DC = CC.sessionRecording) || void 0 === DC ? void 0 : DC.eventTriggers : [] : null == CC ? void 0 : CC.eventTriggers) || []
          }
          onRemoteConfig(CC) {
            this.onConfig(CC)
          }
          X(CC) {
            return QA(this._instance, this.K.length, this.V, mP, WP, CC)
          }
          triggerStatus(CC) {
            const DC = this.triggerStatusNoSideEffects(CC);
            return this._instance.register_for_session({
              [gP]: DC
            }), DC
          }
          triggerStatusNoSideEffects(CC) {
            return this.X(CC)
          }
          checkEventTriggerConditions(CC, DC, lC) {
            if (0 === this.K.length) return;
            const oC = this.X(lC) === cA,
              aC = this.K.includes(CC);
            !oC && aC && DC("event", CC)
          }
          stop() {}
        },
        jA = class {
          constructor(CC, DC, lC) {
            if (this._instance = CC, this.group = DC, this.Y = new nA(CC, DC.id), this.tt = new uA(CC, DC.id), this.et = new wA(CC), DC.conditions.events && DC.conditions.events.length > 0 || DC.conditions.urls && DC.conditions.urls.length > 0 || DC.conditions.flag) {
              const CC = (DC.conditions.events || []).map((CC => CC.name)),
                oC = {
                  urlTriggers: DC.conditions.urls || [],
                  eventTriggers: CC,
                  linkedFlag: DC.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(oC), this.tt.onConfig(oC), this.et.onConfig(oC, lC);
              const aC = [this.tt, this.Y, this.et];
              this.nt = "any" === DC.conditions.matchType ? new XA(aC) : new RA(aC)
            } else this.nt = new EA
          }
          triggerStatus(CC) {
            return this.nt.triggerStatus(CC)
          }
          triggerStatusNoSideEffects(CC) {
            return this.nt.triggerStatusNoSideEffects(CC)
          }
          getPendingTriggerConditions(CC) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(CC) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(CC)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(CC)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((CC => {
              let {
                status: DC
              } = CC;
              return DC === hA
            })).map((CC => {
              let {
                label: DC
              } = CC;
              return DC
            }))
          }
          checkEventTriggerConditions(CC, DC, lC) {
            this.tt.checkEventTriggerConditions(CC, DC, lC)
          }
          checkUrlTriggerConditions(CC, DC, lC, oC) {
            this.Y.checkUrlTriggerConditions(CC, DC, lC, oC)
          }
          activateTrigger(CC, DC) {
            var lC;
            const oC = "url" === CC ? fP + this.group.id : mP + this.group.id;
            null === (lC = this._instance.persistence) || void 0 === lC || lC.register({
              [oC]: DC
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function SA(CC) {
        if (CC.rrwebError) return bA;
        if (!CC.receivedFlags) return LA;
        if (!CC.isRecordingEnabled) return PA;
        if (CC.urlTriggerMatching.urlBlocked) return vA;
        const DC = !0 === CC.isSampled,
          lC = new XA([CC.eventTriggerMatching, CC.urlTriggerMatching, CC.linkedFlagMatching]).triggerStatus(CC.sessionId);
        return DC ? AA : "trigger_activated" === lC ? KA : "trigger_pending" === lC ? LA : !1 === CC.isSampled ? PA : KA
      }

      function BA(CC) {
        if (CC.rrwebError) return bA;
        if (!CC.receivedFlags) return LA;
        if (!CC.isRecordingEnabled) return PA;
        if (CC.urlTriggerMatching.urlBlocked) return vA;
        const DC = new RA([CC.eventTriggerMatching, CC.urlTriggerMatching, CC.linkedFlagMatching]).triggerStatus(CC.sessionId),
          lC = DC !== kA,
          oC = Xa(CC.isSampled);
        return lC && "trigger_pending" === DC ? LA : lC && "trigger_disabled" === DC || oC && !CC.isSampled ? PA : !0 === CC.isSampled ? AA : KA
      }

      function sA() {
        const CC = [];
        return function(DC, lC) {
          if (ha(lC) || ba(lC)) {
            for (; CC.length > 0 && CC[CC.length - 1] !== this;) CC.pop();
            return CC.includes(lC) ? "[Circular]" : (CC.push(lC), lC)
          }
          return lC
        }
      }

      function ZA(CC) {
        try {
          const DC = JSON.stringify(CC, sA());
          return DC ? new Blob([DC]).size : 0
        } catch (CC) {
          return -1
        }
      }

      function UA(CC) {
        if (ra(CC)) return 4;
        if (ka(CC)) return 0;
        switch (typeof CC) {
          case "string":
            return CC.length + 2;
          case "number":
            return String(CC).length;
          case "boolean":
            return CC ? 4 : 5;
          case "object": {
            if (ba(CC)) {
              let DC = 2;
              for (let lC = 0; CC.length > lC; lC++) {
                lC > 0 && (DC += 1);
                const oC = CC[lC];
                DC += ka(oC) || ra(oC) ? 4 : UA(oC)
              }
              return DC
            }
            const DC = CC;
            let lC = 2,
              oC = !0;
            for (const CC in DC) {
              if (!{}.hasOwnProperty.call(DC, CC)) continue;
              const aC = DC[CC];
              ka(aC) || (oC || (lC += 1), oC = !1, lC += CC.length + 3 + UA(aC))
            }
            return lC
          }
          default:
            return 0
        }
      }

      function TA(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (CC.size >= DC && CC.data.length > 1) {
          const DC = Math.floor(CC.data.length / 2),
            lC = CC.sizes.slice(0, DC),
            oC = CC.sizes.slice(DC);
          return [TA({
            size: lC.reduce(((CC, DC) => CC + DC), 0),
            data: CC.data.slice(0, DC),
            sizes: lC,
            sessionId: CC.sessionId,
            windowId: CC.windowId
          }), TA({
            size: oC.reduce(((CC, DC) => CC + DC), 0),
            data: CC.data.slice(DC),
            sizes: oC,
            sessionId: CC.sessionId,
            windowId: CC.windowId
          })].flatMap((CC => CC))
        }
        return [CC]
      }
      var dA = Uint8Array,
        MA = Uint16Array,
        IA = Uint32Array,
        eA = new dA([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        qA = new dA([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        tA = new dA([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        FA = function(CC, DC) {
          for (var lC = new MA(31), oC = 0; 31 > oC; ++oC) lC[oC] = DC += 1 << CC[oC - 1];
          var aC = new IA(lC[30]);
          for (oC = 1; 30 > oC; ++oC)
            for (var PC = lC[oC]; lC[oC + 1] > PC; ++PC) aC[PC] = PC - lC[oC] << 5 | oC;
          return [lC, aC]
        },
        JA = FA(eA, 2),
        OA = JA[1];
      JA[0][28] = 258, OA[258] = 28;
      for (var VA = FA(qA, 0)[1], HA = new MA(32768), WA = 0; 32768 > WA; ++WA) {
        var mA = (43690 & WA) >>> 1 | (21845 & WA) << 1;
        HA[WA] = ((65280 & (mA = (61680 & (mA = (52428 & mA) >>> 2 | (13107 & mA) << 2)) >>> 4 | (3855 & mA) << 4)) >>> 8 | (255 & mA) << 8) >>> 1
      }
      var fA = function(CC, DC, lC) {
          for (var oC = CC.length, aC = 0, PC = new MA(DC); oC > aC; ++aC) ++PC[CC[aC] - 1];
          var AC, KC = new MA(DC);
          for (aC = 0; DC > aC; ++aC) KC[aC] = KC[aC - 1] + PC[aC - 1] << 1;
          if (lC) {
            AC = new MA(1 << DC);
            var LC = 15 - DC;
            for (aC = 0; oC > aC; ++aC)
              if (CC[aC])
                for (var vC = aC << 4 | CC[aC], bC = DC - CC[aC], cC = KC[CC[aC] - 1]++ << bC, hC = cC | (1 << bC) - 1; hC >= cC; ++cC) AC[HA[cC] >>> LC] = vC
          } else
            for (AC = new MA(oC), aC = 0; oC > aC; ++aC) AC[aC] = HA[KC[CC[aC] - 1]++] >>> 15 - CC[aC];
          return AC
        },
        GA = new dA(288);
      for (WA = 0; 144 > WA; ++WA) GA[WA] = 8;
      for (WA = 144; 256 > WA; ++WA) GA[WA] = 9;
      for (WA = 256; 280 > WA; ++WA) GA[WA] = 7;
      for (WA = 280; 288 > WA; ++WA) GA[WA] = 8;
      var gA = new dA(32);
      for (WA = 0; 32 > WA; ++WA) gA[WA] = 5;
      var zA = fA(GA, 9, 0),
        YA = fA(gA, 5, 0),
        NA = function(CC) {
          return (CC / 8 | 0) + (7 & CC && 1)
        },
        pA = function(CC, DC, lC) {
          (null == DC || 0 > DC) && (DC = 0), (null == lC || lC > CC.length) && (lC = CC.length);
          var oC = new(CC instanceof MA ? MA : CC instanceof IA ? IA : dA)(lC - DC);
          return oC.set(CC.subarray(DC, lC)), oC
        },
        CK = function(CC, DC, lC) {
          var oC = DC / 8 | 0;
          CC[oC] |= lC <<= 7 & DC, CC[oC + 1] |= lC >>> 8
        },
        DK = function(CC, DC, lC) {
          var oC = DC / 8 | 0;
          CC[oC] |= lC <<= 7 & DC, CC[oC + 1] |= lC >>> 8, CC[oC + 2] |= lC >>> 16
        },
        lK = function(CC, DC) {
          for (var lC = [], oC = 0; CC.length > oC; ++oC) CC[oC] && lC.push({
            s: oC,
            f: CC[oC]
          });
          var aC = lC.length,
            PC = lC.slice();
          if (!aC) return [new dA(0), 0];
          if (1 == aC) {
            var AC = new dA(lC[0].s + 1);
            return AC[lC[0].s] = 1, [AC, 1]
          }
          lC.sort((function(CC, DC) {
            return CC.f - DC.f
          })), lC.push({
            s: -1,
            f: 25001
          });
          var KC = lC[0],
            LC = lC[1],
            vC = 0,
            bC = 1,
            cC = 2;
          for (lC[0] = {
              s: -1,
              f: KC.f + LC.f,
              l: KC,
              r: LC
            }; bC != aC - 1;) KC = lC[lC[cC].f > lC[vC].f ? vC++ : cC++], LC = lC[vC != bC && lC[cC].f > lC[vC].f ? vC++ : cC++], lC[bC++] = {
            s: -1,
            f: KC.f + LC.f,
            l: KC,
            r: LC
          };
          var hC = PC[0].s;
          for (oC = 1; aC > oC; ++oC) PC[oC].s > hC && (hC = PC[oC].s);
          var kC = new MA(hC + 1),
            QC = oK(lC[bC - 1], kC, 0);
          if (QC > DC) {
            oC = 0;
            var rC = 0,
              yC = QC - DC,
              iC = 1 << yC;
            for (PC.sort((function(CC, DC) {
                return kC[DC.s] - kC[CC.s] || CC.f - DC.f
              })); aC > oC; ++oC) {
              var XC = PC[oC].s;
              if (DC >= kC[XC]) break;
              rC += iC - (1 << QC - kC[XC]), kC[XC] = DC
            }
            for (rC >>>= yC; rC > 0;) {
              var RC = PC[oC].s;
              DC > kC[RC] ? rC -= 1 << DC - kC[RC]++ - 1 : ++oC
            }
            for (; oC >= 0 && rC; --oC) {
              var EC = PC[oC].s;
              kC[EC] == DC && (--kC[EC], ++rC)
            }
            QC = DC
          }
          return [new dA(kC), QC]
        },
        oK = function(CC, DC, lC) {
          return -1 == CC.s ? Math.max(oK(CC.l, DC, lC + 1), oK(CC.r, DC, lC + 1)) : DC[CC.s] = lC
        },
        aK = function(CC) {
          for (var DC = CC.length; DC && !CC[--DC];);
          for (var lC = new MA(++DC), oC = 0, aC = CC[0], PC = 1, AC = function(CC) {
              lC[oC++] = CC
            }, KC = 1; DC >= KC; ++KC)
            if (CC[KC] == aC && KC != DC) ++PC;
            else {
              if (!aC && PC > 2) {
                for (; PC > 138; PC -= 138) AC(32754);
                PC > 2 && (AC(PC > 10 ? PC - 11 << 5 | 28690 : PC - 3 << 5 | 12305), PC = 0)
              } else if (PC > 3) {
                for (AC(aC), --PC; PC > 6; PC -= 6) AC(8304);
                PC > 2 && (AC(PC - 3 << 5 | 8208), PC = 0)
              }
              for (; PC--;) AC(aC);
              PC = 1, aC = CC[KC]
            } return [lC.subarray(0, oC), DC]
        },
        PK = function(CC, DC) {
          for (var lC = 0, oC = 0; DC.length > oC; ++oC) lC += CC[oC] * DC[oC];
          return lC
        },
        AK = function(CC, DC, lC) {
          var oC = lC.length,
            aC = NA(DC + 2);
          CC[aC] = 255 & oC, CC[aC + 1] = oC >>> 8, CC[aC + 2] = 255 ^ CC[aC], CC[aC + 3] = 255 ^ CC[aC + 1];
          for (var PC = 0; oC > PC; ++PC) CC[aC + PC + 4] = lC[PC];
          return 8 * (aC + 4 + oC)
        },
        KK = function(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
          CK(DC, bC++, lC), ++aC[256];
          for (var cC = lK(aC, 15), hC = cC[0], kC = cC[1], QC = lK(PC, 15), rC = QC[0], yC = QC[1], iC = aK(hC), XC = iC[0], RC = iC[1], EC = aK(rC), xC = EC[0], nC = EC[1], wC = new MA(19), uC = 0; XC.length > uC; ++uC) wC[31 & XC[uC]]++;
          for (uC = 0; xC.length > uC; ++uC) wC[31 & xC[uC]]++;
          for (var jC = lK(wC, 7), SC = jC[0], BC = jC[1], sC = 19; sC > 4 && !SC[tA[sC - 1]]; --sC);
          var ZC, UC, TC, dC, MC = vC + 5 << 3,
            IC = PK(aC, GA) + PK(PC, gA) + AC,
            eC = PK(aC, hC) + PK(PC, rC) + AC + 14 + 3 * sC + PK(wC, SC) + (2 * wC[16] + 3 * wC[17] + 7 * wC[18]);
          if (IC >= MC && eC >= MC) return AK(DC, bC, CC.subarray(LC, LC + vC));
          if (CK(DC, bC, 1 + (IC > eC)), bC += 2, IC > eC) {
            ZC = fA(hC, kC, 0), UC = hC, TC = fA(rC, yC, 0), dC = rC;
            var qC = fA(SC, BC, 0);
            for (CK(DC, bC, RC - 257), CK(DC, bC + 5, nC - 1), CK(DC, bC + 10, sC - 4), bC += 14, uC = 0; sC > uC; ++uC) CK(DC, bC + 3 * uC, SC[tA[uC]]);
            bC += 3 * sC;
            for (var tC = [XC, xC], FC = 0; 2 > FC; ++FC) {
              var JC = tC[FC];
              for (uC = 0; JC.length > uC; ++uC) CK(DC, bC, qC[OC = 31 & JC[uC]]), bC += SC[OC], OC > 15 && (CK(DC, bC, JC[uC] >>> 5 & 127), bC += JC[uC] >>> 12)
            }
          } else ZC = zA, UC = GA, TC = YA, dC = gA;
          for (uC = 0; KC > uC; ++uC)
            if (oC[uC] > 255) {
              var OC;
              DK(DC, bC, ZC[257 + (OC = oC[uC] >>> 18 & 31)]), bC += UC[OC + 257], OC > 7 && (CK(DC, bC, oC[uC] >>> 23 & 31), bC += eA[OC]);
              var VC = 31 & oC[uC];
              DK(DC, bC, TC[VC]), bC += dC[VC], VC > 3 && (DK(DC, bC, oC[uC] >>> 5 & 8191), bC += qA[VC])
            } else DK(DC, bC, ZC[oC[uC]]), bC += UC[oC[uC]];
          return DK(DC, bC, ZC[256]), bC + UC[256]
        },
        LK = new IA([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        vK = (new dA(0), function() {
          for (var CC = new IA(256), DC = 0; 256 > DC; ++DC) {
            for (var lC = DC, oC = 9; --oC;) lC = (1 & lC && 3988292384) ^ lC >>> 1;
            CC[DC] = lC
          }
          return CC
        }()),
        bK = function(CC, DC, lC) {
          for (; lC; ++DC) CC[DC] = lC, lC >>>= 8
        };

      function cK(CC, DC) {
        var lC = "";
        if (!DC && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(CC);
        for (var oC = 0; CC.length > oC;) {
          var aC = CC[oC++];
          128 > aC || DC ? lC += String.fromCharCode(aC) : 224 > aC ? lC += String.fromCharCode((31 & aC) << 6 | 63 & CC[oC++]) : 240 > aC ? lC += String.fromCharCode((15 & aC) << 12 | (63 & CC[oC++]) << 6 | 63 & CC[oC++]) : (aC = ((15 & aC) << 18 | (63 & CC[oC++]) << 12 | (63 & CC[oC++]) << 6 | 63 & CC[oC++]) - 65536, lC += String.fromCharCode(55296 | aC >> 10, 56320 | 1023 & aC))
        }
        return lC
      }
      var hK = class {
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var lC, oC, aC, PC;
          this._rrweb = CC, this.it = DC, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const CC = Date.now(),
              DC = CC - this.ot;
            DC > 0 ? (this.ct = Math.min(this.dt, this.ct + DC / 1e3 * this.ht), this.ot = CC) : this.ot = CC
          }, this.ft = CC => {
            if (!this.rt[CC]) {
              var DC, lC;
              this.rt[CC] = !0;
              const oC = this.vt(CC);
              null === (DC = (lC = this.it).onBlockedNode) || void 0 === DC || DC.call(lC, CC, oC)
            }
          }, this.yt = CC => {
            const DC = this.vt(CC);
            if ("svg" !== (null == DC ? void 0 : DC.nodeName) && DC instanceof Element) {
              const CC = DC.closest("svg");
              if (CC) return [this._rrweb.mirror.getId(CC), CC]
            }
            return [CC, DC]
          }, this.vt = CC => this._rrweb.mirror.naC(CC), this.bt = CC => {
            var DC, lC, oC, aC, PC, AC, KC, LC;
            return (null !== (DC = null === (lC = CC.removes) || void 0 === lC ? void 0 : lC.length) && void 0 !== DC ? DC : 0) + (null !== (oC = null === (aC = CC.attributes) || void 0 === aC ? void 0 : aC.length) && void 0 !== oC ? oC : 0) + (null !== (PC = null === (AC = CC.texts) || void 0 === AC ? void 0 : AC.length) && void 0 !== PC ? PC : 0) + (null !== (KC = null === (LC = CC.adds) || void 0 === LC ? void 0 : LC.length) && void 0 !== KC ? KC : 0)
          }, this.throttleMutations = CC => {
            if (3 !== CC.type || 0 !== CC.data.source) return CC;
            const DC = CC.data,
              lC = this.bt(DC);
            if (DC.attributes) {
              const CC = DC.attributes.length;
              DC.attributes = DC.attributes.filter((CC => {
                const [DC] = this.yt(CC.id);
                return !this.wt.consumeRateLimit(DC) && CC
              }));
              const lC = CC - DC.attributes.length;
              var oC, aC;
              lC > 0 && (null === (oC = (aC = this.it).onDroppedAttributeMutations) || void 0 === oC || oC.call(aC, lC))
            }
            const PC = this.bt(DC);
            if (0 === PC && lC !== PC) return;
            if (this.kt) return CC;
            this.ut();
            const AC = UA(CC);
            var KC, LC;
            return AC > this.ct ? (null === (KC = (LC = this.it).onDroppedOversizedMutation) || void 0 === KC || KC.call(LC, AC), void this._t()) : (this.ct -= AC, CC)
          }, this._t = () => {
            if (this.St) return;
            const CC = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var CC, DC;
              this.St = void 0, this.st = Date.now(), null === (CC = (DC = this.it).requestFullSnapshot) || void 0 === CC || CC.call(DC)
            }), CC)
          }, this.wt = new xa({
            bucketSize: null !== (lC = this.it.bucketSize) && void 0 !== lC ? lC : 100,
            refillRate: null !== (oC = this.it.refillRate) && void 0 !== oC ? oC : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: da
          }), this.dt = null !== (aC = this.it.bytesBucketSize) && void 0 !== aC ? aC : 0, this.ht = null !== (PC = this.it.bytesRefillRate) && void 0 !== PC ? PC : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const AC = this.it.resyncIntervalMs;
          this.xt = ia(AC) && Number.isFinite(AC) && AC > 0 ? AC : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(CC) {
        return 0 > CC ? Math.ceil(CC) : Math.floor(CC)
      }), Number.isInteger || (Number.isInteger = function(CC) {
        return ia(CC) && isFinite(CC) && Math.floor(CC) === CC
      }), Da && !ka(Da.crypto) && crypto;
      let kK = null;
      const QK = {
        At() {
          if (!ra(kK)) return kK;
          if (kK = !0, ka(Da)) kK = !1;
          else try {
            const CC = "__support__";
            QK.$t(CC, "xyz"), '"xyz"' !== QK.Ot(CC) && (kK = !1), QK.Pt(CC)
          } catch (CC) {
            kK = !1
          }
          return kK
        },
        Lt(CC) {
          da.error("sessionStorage error: ", CC)
        },
        Ot(CC) {
          try {
            return null == Da ? void 0 : Da.sessionStorage.getItem(CC)
          } catch (CC) {
            QK.Lt(CC)
          }
          return null
        },
        Dt(CC) {
          try {
            return JSON.parse(QK.Ot(CC)) || null
          } catch (CC) {}
          return null
        },
        $t(CC, DC) {
          try {
            return null == Da || Da.sessionStorage.setItem(CC, JSON.stringify(DC)), !0
          } catch (CC) {
            QK.Lt(CC)
          }
          return !1
        },
        Pt(CC) {
          try {
            null == Da || Da.sessionStorage.removeItem(CC)
          } catch (CC) {
            QK.Lt(CC)
          }
        }
      };
      Ua.DEBUG = !1, Ua.LIB_VERSION = "1.438.7", Ua.LIB_NAME = "web";
      var rK = Ua,
        yK = class {
          constructor(CC) {
            if (!CC.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = CC.get_property.bind(CC), this.Nt = CC.persistence.set_property.bind(CC.persistence)
          }
          trackSize(CC, DC) {
            this.Nt(GP, {
              sessionId: CC,
              size: this.currentTrackedSize(CC) + DC
            })
          }
          currentTrackedSize(CC) {
            const DC = this.Ft(GP);
            return ha(lC = DC) && Qa(lC.sessionId) && ia(lC.size) && DC.sessionId === CC ? DC.size : 0;
            var lC
          }
        };

      function iK(CC, DC) {
        return function(CC) {
          let DC = 0;
          for (let lC = 0; CC.length > lC; lC++) DC = (DC << 5) - DC + CC.charCodeAt(lC), DC |= 0;
          return Math.abs(DC)
        }(CC) % 100 < Ea(100 * DC, 0, 100, da)
      }
      const XK = (CC, DC) => {
          if (!(CC => {
              try {
                new RegExp(CC)
              } catch (CC) {
                return !1
              }
              return !0
            })(DC)) return !1;
          try {
            return new RegExp(DC).test(CC)
          } catch (CC) {
            return !1
          }
        },
        RK = CC => CC.toLowerCase(),
        EK = {
          exact: (CC, DC) => DC.some((DC => CC.some((CC => DC === CC)))),
          is_not: (CC, DC) => DC.every((DC => CC.every((CC => DC !== CC)))),
          regex: (CC, DC) => DC.some((DC => CC.some((CC => XK(DC, CC))))),
          not_regex: (CC, DC) => DC.every((DC => CC.every((CC => !XK(DC, CC))))),
          icontains: (CC, DC) => DC.map(RK).some((DC => CC.map(RK).some((CC => DC.includes(CC))))),
          not_icontains: (CC, DC) => DC.map(RK).every((DC => CC.map(RK).every((CC => !DC.includes(CC))))),
          gt: (CC, DC) => DC.some((DC => {
            const lC = parseFloat(DC);
            return !isNaN(lC) && CC.some((CC => lC > parseFloat(CC)))
          })),
          lt: (CC, DC) => DC.some((DC => {
            const lC = parseFloat(DC);
            return !isNaN(lC) && CC.some((CC => lC < parseFloat(CC)))
          }))
        },
        xK = new Set(["is_not", "not_icontains", "not_regex"]);

      function nK(CC, DC, lC) {
        return !CC || 0 === CC.length || CC.every((CC => {
          const oC = "person" === CC.type ? lC : DC,
            aC = null == oC ? void 0 : oC[CC.key],
            PC = CC.operator || "exact";
          if (ka(aC) || ra(aC)) return xK.has(PC);
          const AC = EK[PC];
          return !!AC && !ka(CC.value) && !ra(CC.value) && AC(ba(CC.value) ? CC.value.map(String) : [String(CC.value)], ba(aC) ? aC.map(String) : [String(aC)])
        }))
      }
      const wK = Ma("[SessionRecording]");

      function uK(CC, DC) {
        return DC ? CC : "!" + CC
      }

      function jK(CC, DC) {
        return CC === DC || CC !== "!" + DC && null
      }
      var SK = class {
          constructor(CC, DC, lC, oC, aC, PC, AC) {
            this._instance = CC, this.Y = DC, this.tt = lC, this.et = oC, this.qt = aC, this.jt = PC, this.Bt = AC, this.zt = null, this.Ht = BA
          }
          onRemoteConfig(CC) {
            this.zt = ia(CC.sampleRate) ? CC.sampleRate : null, "any" === CC.triggerMatchType ? (this.Ut = new XA([this.tt, this.Y]), this.Ht = SA) : (this.Ut = new RA([this.tt, this.Y]), this.Ht = BA), this._instance.register_for_session({
              [pP]: CC.triggerMatchType
            }), this.Y.onConfig(CC), this.tt.onConfig(CC), this.et.onConfig(CC, ((CC, DC) => {
              this.qt("linked_flag_matched", {
                flag: CC,
                variant: DC
              }), this.Bt()
            }))
          }
          getStatus(CC) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: CC.isSampled,
              rrwebError: CC.rrwebError,
              urlTriggerMatching: CC.urlTriggerMatching,
              eventTriggerMatching: CC.eventTriggerMatching,
              linkedFlagMatching: CC.linkedFlagMatching,
              sessionId: CC.sessionId
            })
          }
          getMinimumDuration(CC) {
            const DC = this._instance.get_property("$session_recording_remote_config"),
              lC = null == DC ? void 0 : DC.minimumDurationMilliseconds;
            return ia(lC) ? lC : null
          }
          checkUrlTriggers(CC, DC, lC, oC) {
            this.Y.checkUrlTriggerConditions(DC, lC, oC, CC)
          }
          setupEventTriggerListeners(CC, DC, lC) {
            if (0 !== this.tt.K.length && ya(this.Wt)) return this.Wt = CC((CC => {
              try {
                this.tt.checkEventTriggerConditions(CC.event, lC, DC)
              } catch (CC) {
                wK.error("Could not activate event trigger", CC)
              }
            })), this.Wt
          }
          makeSamplingDecisions(CC) {
            var DC;
            const lC = this.zt;
            var oC, aC;
            if (!ia(lC)) return null === (oC = this._instance.persistence) || void 0 === oC || oC.unregister("$session_is_sampled"), void(null === (aC = this._instance.persistence) || void 0 === aC || aC.unregister("$replay_sample_rate"));
            const PC = this._instance.get_property(VP),
              AC = this._instance.get_property("$replay_sample_rate"),
              KC = jK(PC, CC),
              LC = ia(AC) && AC !== lC,
              vC = ka(AC) && PC === CC,
              bC = LC || vC || !Xa(KC),
              cC = bC ? iK(CC, lC) : KC;
            bC && (cC ? this.qt("sampled") : wK.warn(`Sample rate (${lC}) has determined that this sessionId (${CC}) will not be sent to the server.`)), null === (DC = this._instance.persistence) || void 0 === DC || DC.register({
              $session_is_sampled: uK(CC, cC),
              $replay_sample_rate: ra(AC) && PC === CC ? null : lC
            })
          }
          ensureSamplingDecision(CC) {
            if (!ia(this.zt)) return;
            const DC = this._instance.get_property(VP);
            Xa(jK(DC, CC)) || this.makeSamplingDecisions(CC)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var CC, DC, lC, oC, aC;
            null === (CC = this._instance.persistence) || void 0 === CC || CC.unregister("$session_recording_event_trigger_activated_session"), null === (DC = this._instance.persistence) || void 0 === DC || DC.unregister("$session_recording_url_trigger_activated_session"), null === (lC = this._instance.persistence) || void 0 === lC || lC.unregister("$session_is_sampled"), null === (oC = this._instance.persistence) || void 0 === oC || oC.unregister("$replay_sample_rate"), null === (aC = this._instance.persistence) || void 0 === aC || aC.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(CC) {}
          hasPendingTriggers(CC) {
            var DC;
            return (null === (DC = this.Ut) || void 0 === DC ? void 0 : DC.triggerStatus(CC)) === hA
          }
          getPendingTriggerConditions(CC) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(CC)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(CC)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((CC => {
              let {
                status: DC
              } = CC;
              return DC === hA
            })).map((CC => {
              let {
                label: DC
              } = CC;
              return DC
            }))
          }
          stop() {
            var CC;
            null === (CC = this.Wt) || void 0 === CC || CC.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        BK = class {
          constructor(CC, DC, lC, oC, aC) {
            this._instance = CC, this.Y = DC, this.qt = lC, this.Vt = oC, this.Bt = aC, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(CC) {
            CC.triggerGroups && 0 !== CC.triggerGroups.length ? (this.Jt(CC.triggerGroups), this._instance.register_for_session({
              [pP]: "v2_trigger_groups",
              [CA]: CC.triggerGroups.length
            }), this.Y.onConfig(CC)) : wK.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(CC) {
            return function(CC) {
              if (CC.rrwebError) return bA;
              if (!CC.receivedFlags) return LA;
              if (!CC.isRecordingEnabled) return PA;
              if (CC.urlTriggerMatching.urlBlocked) return vA;
              const DC = CC.triggerGroupMatchers,
                lC = CC.triggerGroupSamplingResults;
              if (0 === DC.length) return PA;
              let oC = !1,
                aC = !1;
              for (const PC of DC) {
                const DC = PC.triggerStatus(CC.sessionId);
                if ("trigger_activated" === DC) {
                  const CC = PC.group.id,
                    DC = lC.get(CC);
                  ka(DC) ? da.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: CC
                  }) : !0 === DC && (aC = !0)
                } else "trigger_pending" === DC && (oC = !0)
              }
              return aC ? AA : oC ? LA : PA
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: CC.isSampled,
              rrwebError: CC.rrwebError,
              urlTriggerMatching: CC.urlTriggerMatching,
              eventTriggerMatching: CC.eventTriggerMatching,
              linkedFlagMatching: CC.linkedFlagMatching,
              sessionId: CC.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(CC.sessionId)
            })
          }
          getMinimumDuration(CC) {
            let DC = null;
            for (const lC of this.Gt)
              if ("trigger_activated" === lC.triggerStatus(CC)) {
                const CC = lC.group.minDurationMs;
                ia(CC) && (ra(DC) || DC > CC) && (DC = CC)
              } return DC
          }
          checkUrlTriggers(CC, DC, lC, oC) {
            this.Y.checkUrlBlocklist(DC, lC);
            for (const aC of this.Gt) aC.checkUrlTriggerConditions(DC, lC, (DC => {
              this.Kt(aC, void 0) && (aC.activateTrigger(DC, CC), this.updateActiveTriggers(CC), this.Bt(DC))
            }), CC)
          }
          setupEventTriggerListeners(CC, DC, lC) {
            return this.Wt = CC((CC => {
              var lC;
              if (this.Zt) return wK.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (lC = this.Wt) || void 0 === lC || lC.call(this), void(this.Wt = void 0);
              try {
                for (const lC of this.Gt) lC.checkEventTriggerConditions(CC.event, (oC => {
                  if (!this.Kt(lC, CC.properties)) return;
                  const aC = (lC.group.conditions.events || []).filter((DC => DC.name === CC.event)),
                    PC = this._instance.get_property(Wa);
                  aC.some((DC => !DC.properties || 0 === DC.properties.length || nK(DC.properties, CC.properties, PC))) && (lC.activateTrigger(oC, DC), this.updateActiveTriggers(DC), this.Bt(oC))
                }), DC)
              } catch (CC) {
                wK.error("Could not activate event trigger for trigger groups", CC)
              }
            })), this.Wt
          }
          makeSamplingDecisions(CC) {
            for (const lC of this.Gt) {
              var DC;
              const oC = lC.group,
                aC = oC.id,
                PC = oC.sampleRate,
                AC = "$posthog_sr_group_sampling_" + aC,
                KC = this._instance.get_property(AC);
              let LC = null,
                vC = !1,
                bC = !1,
                cC = !1;
              if (ha(KC)) {
                const DC = KC.sessionId,
                  lC = KC.sampleRate,
                  oC = KC.sampled;
                vC = "string" == typeof DC && DC !== CC, bC = ia(lC) && lC !== PC, LC = DC === CC && ia(lC) && lC === PC && Xa(oC) ? oC : null
              } else LC = KC === CC || null, vC = "string" == typeof KC && KC !== CC, cC = KC === CC;
              const hC = vC || bC || cC || !Xa(LC),
                kC = hC ? iK(CC + aC, PC) : LC;
              hC && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: aC,
                group_name: oC.name,
                sampleRate: PC,
                isSampled: kC
              }), this.Qt.set(aC, kC), null === (DC = this._instance.persistence) || void 0 === DC || DC.register({
                [AC]: {
                  sessionId: CC,
                  sampleRate: PC,
                  sampled: kC
                }
              })
            }
            this.updateActiveTriggers(CC)
          }
          ensureSamplingDecision(CC) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var CC, DC, lC;
            null === (CC = this._instance.persistence) || void 0 === CC || CC.unregister("$session_is_sampled"), null === (DC = this._instance.persistence) || void 0 === DC || DC.unregister("$replay_sample_rate"), null === (lC = this._instance.persistence) || void 0 === lC || lC.unregister("$session_past_minimum_duration");
            for (const AC of this.Gt) {
              var oC, aC, PC;
              const CC = AC.group.id;
              null === (oC = this._instance.persistence) || void 0 === oC || oC.unregister("$posthog_sr_group_event_trigger_" + CC), null === (aC = this._instance.persistence) || void 0 === aC || aC.unregister("$posthog_sr_group_url_trigger_" + CC), null === (PC = this._instance.persistence) || void 0 === PC || PC.unregister("$posthog_sr_group_sampling_" + CC)
            }
          }
          updateActiveTriggers(CC) {
            const DC = [];
            for (const lC of this.Gt) {
              const oC = lC.group,
                aC = oC.id,
                PC = "trigger_activated" === lC.triggerStatus(CC),
                AC = !0 === this.Qt.get(aC);
              PC && DC.push({
                id: aC,
                name: oC.name,
                matched: !0,
                sampled: AC
              })
            }
            this._instance.register_for_session({
              [YP]: DC
            })
          }
          hasPendingTriggers(CC) {
            for (const DC of this.Gt)
              if ("trigger_pending" === DC.triggerStatus(CC)) return !0;
            return !1
          }
          getPendingTriggerConditions(CC) {
            return this.Gt.flatMap((DC => "trigger_pending" !== DC.triggerStatusNoSideEffects(CC) ? [] : DC.getPendingTriggerConditions(CC).map((CC => `trigger group "${DC.group.name}": ${CC}`))))
          }
          stop() {
            var CC;
            null === (CC = this.Wt) || void 0 === CC || CC.call(this), this.Wt = void 0, this.Gt.forEach((CC => CC.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(CC, DC) {
            const lC = CC.group.conditions.properties;
            return !lC || 0 === lC.length || nK(lC, DC, this._instance.get_property(Wa))
          }
          Jt(CC) {
            this.Gt.forEach((CC => CC.stop())), this.Gt = [], this.Qt.clear();
            for (const DC of CC) {
              const CC = new jA(this._instance, DC, ((CC, lC) => {
                this.qt("linked_flag_matched", {
                  flag: CC,
                  variant: lC,
                  group_id: DC.id,
                  group_name: DC.name
                }), this.Bt()
              }));
              this.Gt.push(CC)
            }
          }
        };
      const sK = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        ZK = 1e5,
        UK = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        TK = [],
        dK = () => !1,
        MK = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        IK = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        eK = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        qK = "Accommodation AdministrativeArea Country Place State".split(" "),
        tK = {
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
            potentialAction: IK,
            publisher: eK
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
            item: TK
          },
          Offer: {
            seller: eK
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
            manufacturer: eK,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: eK,
            areaServed: qK,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: TK
          }
        },
        FK = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), tK.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), tK.Event],
          [eK, tK.Organization],
          [qK, tK.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), tK.Product]
        ];

      function JK(CC, DC) {
        return La.call(CC, DC) ? CC[DC] : void 0
      }

      function OK(CC) {
        const DC = typeof CC;
        return ra(CC) || "string" === DC || "number" === DC || "boolean" === DC
      }

      function VK(CC, DC) {
        return DC && function(CC) {
          return Qa(CC) && /^(https?:\/\/|\/|\.\.?\/)/i.test(CC.trim())
        }(CC) ? DC(CC.trim()) || void 0 : CC
      }

      function HK(CC, DC) {
        return ba(CC) && CC.every(OK) ? CC.map((CC => VK(CC, DC))).filter((CC => !ka(CC))) : OK(CC) ? VK(CC, DC) : void 0
      }

      function WK(CC, DC) {
        if ("string" != typeof CC) return;
        const lC = CC.trim(),
          oC = lC.indexOf("#"),
          aC = 0 > oC ? lC : lC.slice(oC + 1);
        if (aC && !(0 > oC && (/^[a-z][a-z\d+.-]*:/i.test(lC) || lC.includes("/") || lC.includes("?")))) try {
          return DC(aC) ? aC : void 0
        } catch (CC) {
          return
        }
      }

      function mK(CC) {
        if (La.call(tK, CC)) return tK[CC];
        for (const [DC, lC] of FK)
          if (DC.includes(CC)) return lC
      }

      function fK(CC, DC, lC) {
        Object.defineProperty(CC, DC, {
          configurable: !0,
          enumerable: !0,
          value: lC,
          writable: !0
        })
      }

      function GK(CC, DC, lC, oC) {
        if (ba(CC)) {
          const aC = CC.map((CC => GK(CC, DC, lC, oC))).filter((CC => !ka(CC)));
          return aC.length ? aC : void 0
        }
        return gK(CC, DC, lC, oC) || void 0
      }

      function gK(CC, DC, lC, oC) {
        if (!ha(CC) || ! function(CC) {
            return CC.remainingNodes ? (CC.remainingNodes--, !0) : (CC.exceeded = !0, !1)
          }(lC)) return null;
        const aC = JK(CC, "@type"),
          PC = function(CC) {
            const DC = new Set,
              lC = "string" == typeof CC ? [CC] : ba(CC) ? CC : [],
              oC = [];
            for (const aC of lC) {
              if ("string" != typeof aC) continue;
              const CC = aC.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= CC.length && UK.test(CC) && !DC.has(CC) && (DC.add(CC), oC.push(CC), 20 === oC.length)) break
            }
            return oC
          }(aC),
          AC = PC.filter((CC => !!mK(CC) && (!oC || !oC.length || oC.includes(CC)))),
          KC = {};
        for (const vC of MK) {
          const oC = "@type" === vC ? PC.length ? "string" == typeof aC ? PC[0] : PC : void 0 : "@id" === vC ? WK(JK(CC, vC), DC) : HK(JK(CC, vC), lC.maskUrl);
          ka(oC) || fK(KC, vC, oC)
        }
        for (const vC of AC) {
          const oC = mK(vC);
          for (const aC of Object.keys(oC)) {
            const PC = JK(CC, aC),
              AC = oC[aC];
            if (!0 === AC) {
              const CC = HK(PC, lC.maskUrl);
              ka(CC) || fK(KC, aC, CC)
            } else {
              const CC = GK(PC, DC, lC, AC);
              ka(CC) || fK(KC, aC, CC)
            }
          }
        }
        const LC = GK(JK(CC, "@graph"), DC, lC);
        return ka(LC) || fK(KC, "@graph", LC), Object.keys(KC).length ? KC : null
      }

      function zK(CC, DC, lC) {
        if (!ha(CC)) return null;
        const aC = JK(CC, "@context");
        if ("string" != typeof aC || !/^https?:\/\/schema\.org\/?$/.test(aC)) return null;
        const PC = gK(CC, DC, lC);
        return PC ? oC({
          "@context": "https://schema.org"
        }, PC) : null
      }

      function YK(CC) {
        var DC;
        return "SCRIPT" === CC.nodeName && "application/ld+json" === (null === (DC = CC.getAttribute("type")) || void 0 === DC ? void 0 : DC.trim().toLowerCase())
      }

      function NK(CC, DC, lC) {
        if ("string" == typeof DC ? CC.classList.contains(DC) : DC && Array.from(CC.classList).some((CC => (DC.lastIndex = 0, DC.test(CC))))) return !0;
        try {
          return !!lC && CC.matches(lC)
        } catch (CC) {
          return !1
        }
      }

      function pK(CC, DC, lC) {
        for (let oC = CC; oC;) {
          if (NK(oC, DC, lC)) return !0;
          const CC = oC.parentNode;
          oC = oC.parentElement || (CC && CC.nodeType === CC.DOCUMENT_FRAGMENT_NODE ? CC.host : null)
        }
        return !1
      }

      function CL(CC) {
        return YK(CC) ? [CC] : CC.nodeType !== CC.ELEMENT_NODE ? [] : Array.from(CC.querySelectorAll("script")).filter(YK)
      }

      function DL(CC) {
        return ha(CC) ? CC.network_timing : CC
      }
      const lL = Ma("[SessionRecording]"),
        oL = [1, 2, 3, 4, 5, 6, 7, 12],
        aL = CC => ({
          rrwebMethod: CC,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function PL() {
        var CC;
        return null == Aa || null === (CC = Aa.__PosthogExtensions__) || void 0 === CC ? void 0 : CC.rrweb
      }

      function AL() {
        var CC;
        return null === (CC = PL()) || void 0 === CC ? void 0 : CC.record
      }

      function KL(CC) {
        try {
          return JSON.stringify(CC)
        } catch (DC) {
          if (DC instanceof RangeError) throw DC;
          return JSON.stringify(CC, sA())
        }
      }

      function LL(CC) {
        return cK(function(CC, DC) {
          void 0 === DC && (DC = {});
          var lC = function() {
              var CC = 4294967295;
              return {
                p(DC) {
                  for (var lC = CC, oC = 0; DC.length > oC; ++oC) lC = vK[255 & lC ^ DC[oC]] ^ lC >>> 8;
                  CC = lC
                },
                d: () => 4294967295 ^ CC
              }
            }(),
            oC = CC.length;
          lC.p(CC);
          var aC, PC, AC, KC, LC = (KC = 10 + ((aC = DC).filename && aC.filename.length + 1 || 0), function(CC, DC, lC, oC, aC, PC) {
              var AC = CC.length,
                KC = new dA(oC + AC + 5 * (1 + Math.floor(AC / 7e3)) + 8),
                LC = KC.subarray(oC, KC.length - 8),
                vC = 0;
              if (!DC || 8 > AC)
                for (var bC = 0; AC >= bC; bC += 65535) {
                  var cC = bC + 65535;
                  AC > cC ? vC = AK(LC, vC, CC.subarray(bC, cC)) : (LC[bC] = PC, vC = AK(LC, vC, CC.subarray(bC, AC)))
                } else {
                  for (var hC = LK[DC - 1], kC = hC >>> 13, QC = 8191 & hC, rC = (1 << lC) - 1, yC = new MA(32768), iC = new MA(rC + 1), XC = Math.ceil(lC / 3), RC = 2 * XC, EC = function(DC) {
                      return (CC[DC] ^ CC[DC + 1] << XC ^ CC[DC + 2] << RC) & rC
                    }, xC = new IA(25e3), nC = new MA(288), wC = new MA(32), uC = 0, jC = 0, SC = (bC = 0, 0), BC = 0, sC = 0; AC > bC; ++bC) {
                    var ZC = EC(bC),
                      UC = 32767 & bC,
                      TC = iC[ZC];
                    if (yC[UC] = TC, iC[ZC] = UC, bC >= BC) {
                      var dC = AC - bC;
                      if ((uC > 7e3 || SC > 24576) && dC > 423) {
                        vC = KK(CC, LC, 0, xC, nC, wC, jC, SC, sC, bC - sC, vC), SC = uC = jC = 0, sC = bC;
                        for (var MC = 0; 286 > MC; ++MC) nC[MC] = 0;
                        for (MC = 0; 30 > MC; ++MC) wC[MC] = 0
                      }
                      var IC = 2,
                        eC = 0,
                        qC = QC,
                        tC = UC - TC & 32767;
                      if (dC > 2 && ZC == EC(bC - tC))
                        for (var FC = Math.min(kC, dC) - 1, JC = Math.min(32767, bC), OC = Math.min(258, dC); JC >= tC && --qC && UC != TC;) {
                          if (CC[bC + IC] == CC[bC + IC - tC]) {
                            for (var VC = 0; OC > VC && CC[bC + VC] == CC[bC + VC - tC]; ++VC);
                            if (VC > IC) {
                              if (IC = VC, eC = tC, VC > FC) break;
                              var HC = Math.min(tC, VC - 2),
                                WC = 0;
                              for (MC = 0; HC > MC; ++MC) {
                                var mC = bC - tC + MC + 32768 & 32767,
                                  fC = mC - yC[mC] + 32768 & 32767;
                                fC > WC && (WC = fC, TC = mC)
                              }
                            }
                          }
                          tC += (UC = TC) - (TC = yC[UC]) + 32768 & 32767
                        }
                      if (eC) {
                        xC[SC++] = 268435456 | OA[IC] << 18 | VA[eC];
                        var GC = 31 & OA[IC],
                          gC = 31 & VA[eC];
                        jC += eA[GC] + qA[gC], ++nC[257 + GC], ++wC[gC], BC = bC + IC, ++uC
                      } else xC[SC++] = CC[bC], ++nC[CC[bC]]
                    }
                  }
                  vC = KK(CC, LC, PC, xC, nC, wC, jC, SC, sC, bC - sC, vC)
                }
              return pA(KC, 0, oC + NA(vC) + 8)
            }(PC = CC, null == (AC = DC).level ? 6 : AC.level, null == AC.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(PC.length)))) : 12 + AC.mem, KC, 0, !0)),
            vC = LC.length;
          return function(CC, DC) {
            var lC = DC.filename;
            if (CC[0] = 31, CC[1] = 139, CC[2] = 8, CC[8] = 2 > DC.level ? 4 : 9 == DC.level ? 2 : 0, CC[9] = 3, 0 != DC.mtime && bK(CC, 4, Math.floor(new Date(DC.mtime || Date.now()) / 1e3)), lC) {
              CC[3] = 8;
              for (var oC = 0; lC.length >= oC; ++oC) CC[oC + 10] = lC.charCodeAt(oC)
            }
          }(LC, DC), bK(LC, vC - 8, lC.d()), bK(LC, vC - 4, oC), LC
        }(function(CC) {
          var DC = CC.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(CC);
          for (var lC = new dA(CC.length + (CC.length >>> 1)), oC = 0, aC = function(CC) {
              lC[oC++] = CC
            }, PC = 0; DC > PC; ++PC) {
            if (oC + 5 > lC.length) {
              var AC = new dA(oC + 8 + (DC - PC << 1));
              AC.set(lC), lC = AC
            }
            var KC = CC.charCodeAt(PC);
            128 > KC ? aC(KC) : 2048 > KC ? (aC(192 | KC >>> 6), aC(128 | 63 & KC)) : KC > 55295 && 57344 > KC ? (aC(240 | (KC = 65536 + (1047552 & KC) | 1023 & CC.charCodeAt(++PC)) >>> 18), aC(128 | KC >>> 12 & 63), aC(128 | KC >>> 6 & 63), aC(128 | 63 & KC)) : (aC(224 | KC >>> 12), aC(128 | KC >>> 6 & 63), aC(128 | 63 & KC))
          }
          return pA(lC, 0, oC)
        }(KL(CC))), !0)
      }

      function vL(CC) {
        return bL.apply(this, arguments)
      }

      function bL() {
        return bL = PC((function*(CC) {
          const DC = yield function(CC) {
            return sa.apply(this, arguments)
          }(KL(CC), rK.DEBUG, {
            rethrow: !0
          });
          return cK(new Uint8Array(yield DC.arrayBuffer()), !0)
        })), bL.apply(this, arguments)
      }
      let cL, hL;
      const kL = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let QL = !1;

      function rL(CC) {
        var DC;
        return ba(CC) && 0 === CC.length ? (cL = null !== (DC = cL) && void 0 !== DC ? DC : LL([]), cL) : LL(CC)
      }

      function yL(CC) {
        return iL.apply(this, arguments)
      }

      function iL() {
        return (iL = PC((function*(CC) {
          var DC;
          return ba(CC) && 0 === CC.length ? cL || (hL = null !== (DC = hL) && void 0 !== DC ? DC : vL([]).then((CC => (cL = CC, CC))).catch((CC => {
            throw cL = void 0, hL = void 0, CC
          })), hL) : vL(CC)
        }))).apply(this, arguments)
      }

      function XL(CC) {
        return kL && !QL && function(CC) {
          return 2 === CC.type || 3 === CC.type && (0 === CC.data.source || 8 === CC.data.source)
        }(CC)
      }

      function RL(CC) {
        return {
          event: CC,
          size: UA(CC)
        }
      }

      function EL(CC, DC) {
        return oC(oC({}, CC), {}, {
          data: DC,
          cv: "2024-10"
        })
      }

      function xL(CC, DC) {
        return oC(oC({}, CC), {}, {
          cv: "2024-10",
          data: oC(oC({}, CC.data), DC)
        })
      }

      function nL(CC) {
        try {
          if (2 === CC.type) return RL(EL(CC, LL(CC.data)));
          if (3 === CC.type && 0 === CC.data.source) return RL(xL(CC, {
            texts: rL(CC.data.texts),
            attributes: rL(CC.data.attributes),
            removes: rL(CC.data.removes),
            adds: rL(CC.data.adds)
          }));
          if (3 === CC.type && 8 === CC.data.source) return RL(xL(CC, {
            adds: CC.data.adds ? LL(CC.data.adds) : void 0,
            removes: CC.data.removes ? LL(CC.data.removes) : void 0
          }))
        } catch (CC) {
          lL.warn("could not compress event - will use uncompressed event", CC)
        }
        return {
          event: CC,
          size: ZA(CC)
        }
      }

      function wL() {
        return (wL = PC((function*(CC) {
          try {
            if (2 === CC.type) return RL(EL(CC, yield vL(CC.data)));
            if (3 === CC.type && 0 === CC.data.source) {
              const [DC, lC, oC, aC] = yield Promise.all([yL(CC.data.texts), yL(CC.data.attributes), yL(CC.data.removes), yL(CC.data.adds)]);
              return RL(xL(CC, {
                texts: DC,
                attributes: lC,
                removes: oC,
                adds: aC
              }))
            }
            if (3 === CC.type && 8 === CC.data.source) {
              const [DC, lC] = yield Promise.all([CC.data.adds ? vL(CC.data.adds) : void 0, CC.data.removes ? vL(CC.data.removes) : void 0]);
              return RL(xL(CC, {
                adds: DC,
                removes: lC
              }))
            }
          } catch (DC) {
            return (CC => {
              if (!CC || "object" != typeof CC) return !1;
              const DC = "name" in CC ? String(CC.name) : "";
              return (CC => !(!CC || "object" != typeof CC) && "NotReadableError" === ("name" in CC ? String(CC.name) : ""))(CC) || DC === wa
            })(DC) && (QL = !0), lL.warn("could not compress event asynchronously - trying synchronous compression", DC), nL(CC)
          }
          return {
            event: CC,
            size: ZA(CC)
          }
        }))).apply(this, arguments)
      }

      function uL(CC, DC) {
        return 5 === CC.type && CC.data.tag === DC
      }

      function jL(CC) {
        return uL(CC, "sessionIdle")
      }

      function SL(CC) {
        return uL(CC, "$session_ending")
      }

      function BL(CC) {
        return uL(CC, "$session_starting")
      }
      var sL = class {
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
          return jK(this._instance.get_property(VP), this.sessionId)
        }
        get zt() {
          var CC;
          const DC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.sampleRate;
          return ia(DC) ? DC : null
        }
        get ie() {
          var CC, DC;
          return null !== (CC = null === (DC = this.re) || void 0 === DC ? void 0 : DC.getMinimumDuration(this.sessionId)) && void 0 !== CC ? CC : null
        }
        constructor(CC, DC) {
          this._instance = CC, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (CC, DC, lC) => {
            var oC, aC, PC, AC;
            if (!lC) return;
            if (CC === this.Xt && DC === this.je) return;
            const KC = !lC.noSessionId && (lC.activityTimeout || lC.sessionPastMaximumLength),
              LC = this.Xt,
              vC = this.je;
            var bC;
            if (KC && this.Vt("$session_ending", {
                currentSessionId: LC,
                currentWindowId: vC,
                nextSessionId: CC,
                nextWindowId: DC,
                changeReason: lC,
                lastActivityTimestamp: this.le,
                flushed_size: null === (bC = this.Be) || void 0 === bC ? void 0 : bC.currentTrackedSize(LC)
              }), null === (oC = this._instance.persistence) || void 0 === oC || oC.unregister("$debug_first_full_snapshot_timestamp"), null === (aC = PL()) || void 0 === aC || null === (PC = aC.resetMaxDepthState) || void 0 === PC || PC.call(aC), this.Vt("$session_id_change", {
                sessionId: CC,
                windowId: DC,
                changeReason: lC
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === CC && this.je === DC)) {
              const DC = this.Xt !== CC && !1 !== this.de;
              this.de = "unknown", this.He(DC)
            }
            KC && this.Vt("$session_starting", {
              previousSessionId: LC,
              previousWindowId: vC,
              nextSessionId: CC,
              nextWindowId: DC,
              changeReason: lC,
              lastActivityTimestamp: this.le
            }), null === (AC = this.re) || void 0 === AC || AC.makeSamplingDecisions(CC)
          }, this.Ue = !1, this.We = () => {
            var CC;
            return (null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var CC, DC;
            if (0 === this.Rt.data.length) return null;
            const lC = null === (CC = this.Rt.data[0]) || void 0 === CC ? void 0 : CC.timestamp,
              oC = null === (DC = this.Rt.data[this.Rt.data.length - 1]) || void 0 === DC ? void 0 : DC.timestamp;
            return ia(lC) && ia(oC) ? oC - lC : null
          }, this.Ge = () => {
            var CC, DC;
            const lC = this.ie;
            if (!ia(lC)) return !1;
            if (null === (CC = null === (DC = this._instance.config.session_recording) || void 0 === DC ? void 0 : DC.strictMinimumDuration) || void 0 === CC || !CC) {
              const CC = this.Qe;
              return ia(CC) && CC >= 0 && lC > CC
            }
            if (this.We()) return !1;
            const oC = this.Ve();
            return !!ra(oC) || lC > oC || (null === (aC = this._instance.persistence) || void 0 === aC || aC.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var aC
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == oa ? void 0 : oa.visibilityState) && ("visible" === oa.visibilityState && (this.Je = !0), this.Vt("window " + oa.visibilityState, {}))
          }, this.Je = null == DC || DC;
          const {
            sessionId: lC,
            windowId: oC,
            sessionStartTimestamp: aC
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = lC, this.je = oC, this._sessionStartTimestamp = aC, this.et = new wA(this._instance), this.Y = new nA(this._instance), this.tt = new uA(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || lL.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new yK(this._instance)
        }
        setDocumentWasEverVisible(CC) {
          CC && (this.Je = !0)
        }
        get ln() {
          var CC, DC, lC, oC, aC, PC, AC, KC, LC;
          const vC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.masking,
            bC = {
              maskAllInputs: null === (DC = this._instance.config.session_recording) || void 0 === DC ? void 0 : DC.maskAllInputs,
              maskTextSelector: null === (lC = this._instance.config.session_recording) || void 0 === lC ? void 0 : lC.maskTextSelector,
              blockSelector: null === (oC = this._instance.config.session_recording) || void 0 === oC ? void 0 : oC.blockSelector,
              maskAllElementAttributes: null === (aC = this._instance.config.session_recording) || void 0 === aC ? void 0 : aC.maskAllElementAttributes
            },
            cC = null !== (PC = null == bC ? void 0 : bC.maskAllInputs) && void 0 !== PC ? PC : null == vC ? void 0 : vC.maskAllInputs,
            hC = null !== (AC = null == bC ? void 0 : bC.maskTextSelector) && void 0 !== AC ? AC : null == vC ? void 0 : vC.maskTextSelector,
            kC = null !== (KC = null == bC ? void 0 : bC.blockSelector) && void 0 !== KC ? KC : null == vC ? void 0 : vC.blockSelector,
            QC = null !== (LC = null == bC ? void 0 : bC.maskAllElementAttributes) && void 0 !== LC ? LC : null == vC ? void 0 : vC.maskAllElementAttributes;
          return ka(cC) && ka(hC) && ka(kC) && ka(QC) ? void 0 : {
            maskAllInputs: null == cC || cC,
            maskTextSelector: hC,
            blockSelector: kC,
            maskAllElementAttributes: QC
          }
        }
        un() {
          var CC;
          if (this.xe) return;
          const DC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.masking;
          if (ya(DC)) return;
          const lC = this._instance.config.session_recording,
            oC = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((CC => {
              const oC = null == lC ? void 0 : lC[CC],
                aC = DC[CC];
              return !ka(oC) && oC !== aC
            }));
          0 !== oC.length && (this.xe = !0, lL.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + oC.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == lC ? void 0 : lC.maskAllInputs,
              maskTextSelector: null == lC ? void 0 : lC.maskTextSelector,
              blockSelector: null == lC ? void 0 : lC.blockSelector,
              maskAllElementAttributes: null == lC ? void 0 : lC.maskAllElementAttributes
            },
            project: DC
          }))
        }
        get cn() {
          var CC;
          return Ea(null === (CC = this._instance.config.session_recording.canvasCapture) || void 0 === CC ? void 0 : CC.resolutionScale, .1, 1, Ma("canvas recording resolution scale"), 1)
        }
        get dn() {
          var CC, DC, lC, oC, aC, PC, AC;
          const KC = this._instance.config.session_recording.captureCanvas,
            LC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.canvasRecording,
            vC = null !== (DC = null !== (lC = null == KC ? void 0 : KC.recordCanvas) && void 0 !== lC ? lC : null == LC ? void 0 : LC.enabled) && void 0 !== DC && DC,
            bC = null !== (oC = null !== (aC = null == KC ? void 0 : KC.canvasFps) && void 0 !== aC ? aC : null == LC ? void 0 : LC.fps) && void 0 !== oC ? oC : 4;
          let cC = null !== (PC = null !== (AC = null == KC ? void 0 : KC.canvasQuality) && void 0 !== AC ? AC : null == LC ? void 0 : LC.quality) && void 0 !== PC ? PC : .4;
          if ("string" == typeof cC) {
            const CC = parseFloat(cC);
            cC = isNaN(CC) ? .4 : CC
          }
          return {
            enabled: vC,
            fps: Ea(bC, 0, 12, Ma("canvas recording fps"), 4),
            quality: Ea(cC, 0, 1, Ma("canvas recording quality"), .4)
          }
        }
        get hn() {
          var CC;
          const DC = !!(null === (CC = this.ne) || void 0 === CC ? void 0 : CC.consoleLogRecordingEnabled),
            lC = this._instance.config.enable_recording_console_log;
          return null != lC ? lC : DC
        }
        get oc() {
          var CC, DC, lC;
          const oC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.networkPayloadCapture,
            aC = {
              recordHeaders: null === (DC = this._instance.config.session_recording) || void 0 === DC ? void 0 : DC.recordHeaders,
              recordBody: null === (lC = this._instance.config.session_recording) || void 0 === lC ? void 0 : lC.recordBody
            },
            PC = (null == aC ? void 0 : aC.recordHeaders) || (null == oC ? void 0 : oC.recordHeaders),
            AC = (null == aC ? void 0 : aC.recordBody) || (null == oC ? void 0 : oC.recordBody),
            KC = DL(this._instance.config.capture_performance),
            LC = DL(null == oC ? void 0 : oC.capturePerformance),
            vC = !!(Xa(KC) ? KC : LC);
          return PC || AC || vC ? {
            recordHeaders: PC,
            recordBody: AC,
            recordPerformance: vC
          } : void 0
        }
        vn() {
          var CC, DC;
          const lC = [],
            aC = null === (CC = Aa.__PosthogExtensions__) || void 0 === CC || null === (CC = CC.rrwebPlugins) || void 0 === CC ? void 0 : CC.getRecordConsolePlugin;
          aC && this.hn && lC.push(aC());
          const PC = null === (DC = Aa.__PosthogExtensions__) || void 0 === DC || null === (DC = DC.rrwebPlugins) || void 0 === DC ? void 0 : DC.getRecordNetworkPlugin;
          if (this.oc && ca(PC))
            if (!qa.includes(aa.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const CC = ca(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              lC.push(PC(oC(oC({}, ((CC, DC, lC) => {
                const aC = {
                    payloadSizeLimitBytes: DP.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...DP.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...DC.payloadHostDenyList || [], ...DP.payloadHostDenyList]
                  },
                  PC = !1 !== CC.session_recording.recordHeaders && DC.recordHeaders,
                  AC = !1 !== CC.session_recording.recordBody && DC.recordBody,
                  KC = !1 !== CC.capture_performance && DC.recordPerformance,
                  LC = (CC => {
                    const DC = CP(CC);
                    return CC => ((null == CC ? void 0 : CC.requestBody) && (CC.requestBody = KP(CC.requestBody, CC.requestHeaders, DC, "Request")), (null == CC ? void 0 : CC.responseBody) && (CC.responseBody = KP(CC.responseBody, CC.responseHeaders, DC, "Response")), CC)
                  })(aC),
                  vC = DC => {
                    return LC(((CC, DC, lC) => {
                      var oC;
                      if (null == lC ? void 0 : lC(CC.name)) return;
                      const aC = ta(CC.name);
                      let PC = 0 === DC.indexOf("http") ? null === (oC = ta(DC)) || void 0 === oC ? void 0 : oC.pathname : DC;
                      "/" === PC && (PC = "");
                      const AC = null == aC ? void 0 : aC.pathname.replace(PC || "", "");
                      return aC && AC && AP.some((CC => 0 === AC.indexOf(CC))) ? void 0 : CC
                    })((PP((oC = DC).requestHeaders), PP(oC.responseHeaders), oC), CC.api_host, lC));
                    var oC
                  },
                  bC = ca(CC.session_recording.maskNetworkRequestFn);
                return bC && ca(CC.session_recording.maskCapturedNetworkRequestFn) ? da.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : bC && (CC.session_recording.maskCapturedNetworkRequestFn = DC => {
                  const lC = CC.session_recording.maskNetworkRequestFn({
                    url: DC.name
                  });
                  return !lC && DC.isInitial ? lC : oC(oC({}, DC), {}, {
                    name: null == lC ? void 0 : lC.url
                  })
                }), aC.maskRequestFn = ca(CC.session_recording.maskCapturedNetworkRequestFn) ? DC => {
                  var lC, oC;
                  const aC = vC(DC);
                  if (!aC) return;
                  const PC = aC.isInitial ? {
                      name: "",
                      entryType: aC.entryType,
                      startTime: aC.startTime,
                      duration: aC.duration,
                      endTime: aC.endTime,
                      timeOrigin: aC.timeOrigin,
                      timestamp: aC.timestamp,
                      isInitial: !0
                    } : void 0,
                    AC = null === (lC = (oC = CC.session_recording).maskCapturedNetworkRequestFn) || void 0 === lC ? void 0 : lC.call(oC, aC);
                  return ya(AC) && PC ? (vP.add(PC), PC) : null != AC ? AC : void 0
                } : CC => function(CC) {
                  if (!ka(CC)) return CC.requestBody = LP(CC.requestBody, "Request"), CC.responseBody = LP(CC.responseBody, "Response"), CC
                }(vC(CC)), oC(oC(oC({}, DP), aC), {}, {
                  recordHeaders: PC,
                  recordBody: AC,
                  recordPerformance: KC,
                  recordInitialRequests: KC,
                  streamNetworkBody: !0 === CC.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.oc, CC)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else lL.info("NetworkCapture not started because we are on localhost.");
          return lC
        }
        pn(CC) {
          return this._instance.config.disable_capture_url_hashes ? na(CC) : CC
        }
        mn(CC) {
          const DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? na(CC) : this.pn(CC),
            lC = this._instance.config.mask_personal_data_properties ? [...sK, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(CC, DC) {
            if (!CC || !DC || !DC.length) return CC;
            const lC = CC.split("#"),
              oC = lC[1],
              aC = (lC[0] || "").split("?"),
              PC = aC[1],
              AC = aC[0],
              KC = (PC || "").split("&"),
              LC = [];
            for (let bC = 0; KC.length > bC; bC++) {
              const CC = KC[bC].split("=");
              ba(CC) && (DC.includes(CC[0]) ? LC.push(CC[0] + "=<masked>") : LC.push(KC[bC]))
            }
            let vC = AC;
            return null != PC && (vC += "?" + LC.join("&")), null != oC && (vC += "#" + oC), vC
          }(DC, lC))
        }
        gn(CC) {
          const DC = this._instance.config.session_recording;
          if (DC.maskCapturedNetworkRequestFn) {
            var lC;
            const oC = DC.maskCapturedNetworkRequestFn({
              name: CC
            });
            return null !== (lC = null == oC ? void 0 : oC.name) && void 0 !== lC ? lC : null == oC ? void 0 : oC.url
          }
          if (DC.maskNetworkRequestFn) {
            const lC = DC.maskNetworkRequestFn({
              url: CC
            });
            return null == lC ? void 0 : lC.url
          }
          return CC
        }
        yn(CC) {
          try {
            return CC.rrwebMethod(), !0
          } catch (DC) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: CC.enqueuedAt || Date.now(),
              attempt: CC.attempt + 1,
              rrwebMethod: CC.rrwebMethod
            }) : lL.warn("could not emit queued rrweb event.", DC, CC), !1
          }
        }
        Vt(CC, DC) {
          return this.yn(aL((() => AL().addCustomEvent(CC, DC))))
        }
        bn() {
          var CC;
          return this.ae && !0 === (null === (CC = this._instance.config.session_recording) || void 0 === CC ? void 0 : CC.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(CC) {
          if (!this.bn()) return !1;
          try {
            const DC = AL();
            return !!DC && (DC.addCustomEvent("$json_ld", CC), this.bn())
          } catch (CC) {
            return !1
          }
        }
        kn() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var DC;
            return null === (DC = this._n) || void 0 === DC ? void 0 : DC.scan(CC)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Da) return;
            const CC = new URL(Da.location.href),
              DC = this.mn(CC.origin + CC.pathname + CC.search);
            this.xn !== DC && (this.xn = DC, this.Vt("$url_changed", {
              href: DC
            }))
          } catch (CC) {}
        }
        Cn() {
          if (this.ce.length) {
            const CC = [...this.ce];
            this.ce = [], CC.forEach((CC => {
              Date.now() - CC.enqueuedAt > 2e3 || this.yn(CC)
            }))
          }
        }
        jt() {
          return this.yn(aL((() => AL().takeFullSnapshot())))
        }
        get In() {
          var CC, DC, lC;
          if ((null === (CC = this.re) || void 0 === CC ? void 0 : CC.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var oC;
            const CC = null === (oC = this._instance.config.session_recording) || void 0 === oC ? void 0 : oC.trigger_pending_buffer_interval_millis;
            return ia(CC) && Number.isFinite(CC) && CC >= 1e3 && 36e5 >= CC ? CC : 6e4
          }
          return null !== (DC = null === (lC = this._instance.config.session_recording) || void 0 === lC ? void 0 : lC.full_snapshot_interval_millis) && void 0 !== DC ? DC : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const CC = this.In;
          CC && (this.Tn = setInterval((() => {
            this.jt()
          }), CC))
        }
        Bt(CC) {
          "event" === CC && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var CC;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (CC = this._n) || void 0 === CC || CC.scan(), clearInterval(this.Tn), lL.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var CC;
          this.Y.urlBlocked && (null === (CC = this._n) || void 0 === CC || CC.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), lL.info("recording resumed"))
        }
        $n(CC, DC) {
          var lC;
          if ("event" === CC && this.Rn(), !this.ue && (null === (lC = this.re) || void 0 === lC ? void 0 : lC.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var oC, aC;
              const lC = "url" === CC ? HP : WP;
              null === (oC = this._instance.persistence) || void 0 === oC || oC.register({
                [lC]: this.sessionId
              }), null === (aC = this.re) || void 0 === aC || aC.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(CC + "_trigger_matched", {
                ["url" === CC ? "matchedUrl" : "matchedEvent"]: DC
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
          const CC = this._instance.get_property("$session_recording_remote_config");
          if (!CC) return;
          let DC;
          try {
            DC = ha(CC) ? CC : JSON.parse(CC)
          } catch (CC) {
            return void lL.warn("persisted remote config for session recording is invalid and will be ignored", CC)
          }
          if (!this.isStarted && !this.Ue) {
            var lC;
            const oC = null !== (lC = DC.cache_timestamp) && void 0 !== lC ? lC : Date.now();
            if (Date.now() - oC > 36e5) return void lL.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: oC,
              persistedConfig: CC
            })
          }
          return DC
        }
        On(CC, DC, lC) {
          this._instance.get_property(CC) && (DC(), lC())
        }
        start(CC) {
          var DC, lC;
          const oC = this.ne;
          if (!oC) return void lL.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const CC = !1 !== this.de && !this.we;
            this.Ke(CC ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = CC, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: aC,
            windowId: PC,
            sessionStartTimestamp: AC
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = aC, this.je = PC, this._sessionStartTimestamp = AC, this.Ln(), null === (DC = this._instance.persistence) || void 0 === DC || DC.unregister("$debug_first_full_snapshot_timestamp"), (null == oC ? void 0 : oC.endpoint) && (this.oe = null == oC ? void 0 : oC.endpoint), this.re = 2 === (null == oC ? void 0 : oC.version) && (null == oC ? void 0 : oC.triggerGroups) && oC.triggerGroups.length > 0 ? new BK(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new SK(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(oC), null === (lC = this.Wt) || void 0 === lC || lC.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((CC, DC) => this.$n(CC, DC))), this.On(tP, (() => {
            this.overrideSampling()
          }), (() => {
            var CC;
            return null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.unregister(tP)
          })), this.On(FP, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var CC;
            return null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.unregister(FP)
          })), this.On(OP, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var CC;
            return null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.unregister(OP)
          })), this.On(JP, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var CC;
            return null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.unregister(JP)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (ea(Da, "beforeunload", this.Ze), ea(Da, "pagehide", this.en), ea(Da, "offline", this.nn), ea(Da, "online", this.rn), ea(oa, "visibilitychange", this.sn), !this.De && ca(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && ca(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((CC, DC, lC) => {
              var oC;
              null === (oC = this.Ne) || void 0 === oC || oC.call(this), this.Ne = void 0, this.qe(CC, DC, lC)
            }))
          })) : ca(this.Yt.on) || lL.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), ya(this.Le) && (this.Le = this._instance.on("eventCaptured", (CC => {
            try {
              if ("$pageview" === CC.event) {
                const DC = (null == CC ? void 0 : CC.properties.$current_url) ? this.mn(CC.properties.$current_url) : "";
                if (!DC) return;
                this.Vt("$pageview", {
                  href: DC
                })
              }
            } catch (CC) {
              lL.error("Could not add $pageview to rrweb session", CC)
            }
          }))), "active" === this.status && this.qt(CC || "recording_initialized"))
        }
        Fn() {
          var CC, DC, lC, oC, aC, PC;
          null == Da || Da.removeEventListener("beforeunload", this.Ze), null == Da || Da.removeEventListener("pagehide", this.en), null == Da || Da.removeEventListener("offline", this.nn), null == Da || Da.removeEventListener("online", this.rn), null == oa || oa.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (CC = this.Le) || void 0 === CC || CC.call(this), this.Le = void 0, null === (DC = this.Wt) || void 0 === DC || DC.call(this), this.Wt = void 0, null === (lC = this.De) || void 0 === lC || lC.call(this), this.De = void 0, null === (oC = this.Fe) || void 0 === oC || oC.call(this), this.Fe = void 0, null === (aC = this.Ne) || void 0 === aC || aC.call(this), this.Ne = void 0, null === (PC = this.re) || void 0 === PC || PC.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var CC, DC;
          null === (CC = this.Bn) || void 0 === CC || CC.stop(), this.ce = [], null === (DC = this._n) || void 0 === DC || DC.stop(), this._n = void 0, this.ae = !1;
          try {
            var lC;
            null === (lC = this.se) || void 0 === lC || lC.call(this)
          } catch (CC) {
            lL.warn("could not stop rrweb", CC)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const CC = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            CC === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), lL.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), lL.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), lL.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(CC) {
          this.Ue = !0, this.le = Date.now();
          try {
            var DC, lC;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (DC = PL()) || void 0 === DC || null === (lC = DC.resetSnapshotCostState) || void 0 === lC || lC.call(DC), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(CC ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(CC) {
          let {
            preserveLogDedup: DC = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !ka(CC), this.Hn = CC, ka(CC)) return void(DC || (this.Vn = void 0));
          if (this.Ue) return;
          const lC = `${this.sessionId}:${CC}`;
          lC !== this.Vn && (this.Vn = lC, lL.info(`holding buffer: ${CC}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: CC = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, CC && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), lL.info("discarded")
        }
        Qn(CC, DC, lC, oC, aC) {
          if (-1 === lC) return this.me += 1, void lL.warn("could not stringify event - dropping it to keep the rest of the recording");
          const PC = {
            $snapshot_bytes: lC,
            $snapshot_data: DC,
            $session_id: oC,
            $window_id: aC
          };
          "disabled" !== this.status ? (this.Zn(CC, oC), this.Jn(PC)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (CC) {
            this.Se || (this.Se = !0, lL.error("could not track full snapshot cost", CC))
          }
        }
        Xn() {
          var CC, DC;
          const lC = null === (CC = PL()) || void 0 === CC || null === (DC = CC.getLastSnapshotCost) || void 0 === DC ? void 0 : DC.call(CC);
          lC && lC !== this.Wn && (this.Wn = lC, 500 > lC.durationMs || lL.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(lC.durationMs),
            stylesheetMs: Math.round(lC.stylesheetMs),
            nodeCount: lC.nodeCount,
            cssRuleCount: lC.cssRuleCount,
            nonDeferrableCssRuleCount: lC.nonDeferrableCssRuleCount,
            deferredStylesheetCount: lC.deferredStylesheetCount
          }))
        }
        Zn(CC, DC) {
          2 !== CC.type ? 3 === CC.type && (ka(this.Te) || this.Te === DC || this.Re === DC || (this.Re = DC, lL.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: DC
          }), this.jt())) : this.Te = DC
        }
        Yn(CC) {
          CC.counted && CC.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), CC.counted = !1, this.Ae = this.Ae.filter((DC => DC !== CC))
        }
        ti(CC, DC, lC) {
          CC.processed || CC.generation !== this.Oe || (CC.processed = !0, this.Qn(CC.event, DC, lC, CC.targetSessionId, CC.targetWindowId))
        }
        ei(CC) {
          try {
            let DC, lC = CC.event;
            if (CC.compressionEnabled) try {
              ({
                event: lC,
                size: DC
              } = nL(CC.event))
            } catch (CC) {
              lL.warn("could not process queued compression event - will use uncompressed event", CC)
            }
            ka(DC) && (DC = ZA(CC.event));
            try {
              this.ti(CC, lC, DC)
            } catch (CC) {
              lL.warn("could not capture queued compression event", CC)
            }
          } finally {
            this.Yn(CC)
          }
        }
        Xe() {
          [...this.Ae].forEach((CC => {
            try {
              this.ei(CC)
            } catch (CC) {
              lL.warn("could not drain queued compression event", CC)
            }
          }))
        }
        ni(CC, DC, lC, oC) {
          var aC = this;
          const AC = {
            event: CC,
            compressionEnabled: DC,
            targetSessionId: lC,
            targetWindowId: oC,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(AC), this.$e += 1;
          const KC = (LC = PC((function*() {
            try {
              if (AC.processed) return;
              let lC, oC;
              try {
                const aC = DC ? XL(CC) ? yield function(CC) {
                  return wL.apply(this, arguments)
                }(CC): nL(CC): {
                  event: CC,
                  size: ZA(CC)
                };
                lC = aC.event, oC = aC.size
              } catch (DC) {
                lL.warn("could not process queued compression event - will use uncompressed event", DC), lC = CC, oC = ZA(CC)
              }
              aC.ti(AC, lC, oC)
            } finally {
              aC.Yn(AC)
            }
          })), function() {
            return LC.apply(this, arguments)
          });
          var LC;
          this.jn = this.jn ? this.jn.catch((() => {})).then(KC) : KC()
        }
        onRRwebEmit(CC) {
          var DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !CC || !ha(CC)) return;
          if (4 === CC.type) {
            const DC = this.mn(CC.data.href);
            if (this.xn = DC, !DC) return;
            CC.data.href = DC
          } else this.Sn();
          if (null === (DC = this.re) || void 0 === DC || DC.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((CC, DC) => this.$n(CC, DC))), this.Y.urlBlocked && (5 !== (bC = CC).type || "recording paused" !== bC.data.tag)) return;
          2 === CC.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (cC = this.Bn) || void 0 === cC || cC.reset(), null === (hC = this._instance.persistence) || void 0 === hC || hC.register_once({
            $debug_first_full_snapshot_timestamp: CC.timestamp
          }, void 0));
          const kC = 2 === CC.type && (null === (lC = this.re) || void 0 === lC ? void 0 : lC.hasPendingTriggers(this.sessionId));
          kC && this.ii();
          const QC = this.Bn ? this.Bn.throttleMutations(CC) : CC;
          if (!QC) return void(!0 === this.de && this.he++);
          const rC = function(CC) {
              const DC = CC;
              if (DC && ha(DC) && 6 === DC.type && ha(DC.data) && "rrweb/console@1" === DC.data.plugin) {
                DC.data.payload.payload.length > 10 && (DC.data.payload.payload = DC.data.payload.payload.slice(0, 10), DC.data.payload.payload.push("...[truncated]"));
                const lC = [];
                for (let CC = 0; DC.data.payload.payload.length > CC; CC++) lC.push(DC.data.payload.payload[CC] && DC.data.payload.payload[CC].length > 2e3 ? DC.data.payload.payload[CC].slice(0, 2e3) + "...[truncated]" : DC.data.payload.payload[CC]);
                return DC.data.payload.payload = lC, CC
              }
              return CC
            }(QC),
            yC = function(CC) {
              return SL(CC) ? CC.data.payload : null
            }(rC),
            iC = function(CC) {
              return BL(CC) ? CC.data.payload : null
            }(rC),
            XC = function(CC) {
              return jL(CC) ? CC.data.payload : null
            }(rC);
          yC || iC ? (null == yC ? void 0 : yC.lastActivityTimestamp) && (rC.timestamp = yC.lastActivityTimestamp) : (null == XC ? void 0 : XC.sessionId) || this.ri(rC);
          const RC = null !== (oC = null !== (aC = null !== (PC = null == yC ? void 0 : yC.currentSessionId) && void 0 !== PC ? PC : null == iC ? void 0 : iC.nextSessionId) && void 0 !== aC ? aC : null == XC ? void 0 : XC.sessionId) && void 0 !== oC ? oC : this.Xt,
            EC = null !== (AC = null !== (KC = null !== (LC = null == yC ? void 0 : yC.currentWindowId) && void 0 !== LC ? LC : null == iC ? void 0 : iC.nextWindowId) && void 0 !== KC ? KC : null == XC ? void 0 : XC.windowId) && void 0 !== AC ? AC : this.je;
          if (!0 === this.de && ! function(CC) {
              return jL(CC) || SL(CC) || BL(CC)
            }(rC)) return void(function(CC) {
            return 2 === CC.type || 4 === CC.type || 3 === CC.type && 9 !== CC.data.source
          }(rC) && this.he++);
          2 === rC.type && (this.he = 0), XC && (rC.timestamp = XC.lastActivityTimestamp + XC.threshold);
          const xC = this.ae;
          this.ae = !0, kC ? this.kn(!0) : xC || this.kn();
          const nC = null === (vC = this._instance.config.session_recording.compress_events) || void 0 === vC || vC;
          if (5 === rC.type && "$json_ld" === rC.data.tag) {
            let DC;
            try {
              DC = Da ? this.mn(Da.location.href) : void 0
            } catch (CC) {}
            rC.data.href = DC
          }
          if (this.$e > 0 || nC && XL(rC)) return void this.ni(rC, nC, RC, EC);
          const {
            event: wC,
            size: uC
          } = nC ? nL(rC) : {
            event: rC,
            size: ZA(rC)
          };
          this.Qn(rC, wC, uC, RC, EC)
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
          }) : PA
        }
        log(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var lC;
          null === (lC = this._instance.sessionRecording) || void 0 === lC || lC.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: DC,
                trace: [],
                payload: [JSON.stringify(CC)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var CC;
          null === (CC = this._instance.persistence) || void 0 === CC || CC.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(CC) {
          this.$n(CC), this.Rn()
        }
        oi() {
          try {
            var CC;
            const DC = null == Da || null === (CC = Da.location) || void 0 === CC ? void 0 : CC.href;
            if (!DC) return;
            const lC = this.mn(DC);
            if (!lC) return;
            return new URL(lC).hostname || void 0
          } catch (CC) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((CC => 5 === (null == CC ? void 0 : CC.type) && !SL(CC) && !BL(CC)))
        }
        li() {
          var CC, DC;
          return null !== (CC = null === (DC = this.re) || void 0 === DC ? void 0 : DC.getPendingTriggerConditions(this.sessionId)) && void 0 !== CC ? CC : []
        }
        ui(CC) {
          if ("buffering" !== CC) return ka(this.ci) || this._instance.register_for_session({
            [NP]: []
          }), void(this.ci = void 0);
          const DC = this.li();
          if (0 === DC.length) return ka(this.ci) || this._instance.register_for_session({
            [NP]: []
          }), void(this.ci = void 0);
          const lC = DC.join(", "),
            oC = `${this.sessionId}:${lC}`;
          oC !== this.ci && (this.ci = oC, this._instance.register_for_session({
            [NP]: DC
          }), lL.info(`buffering: ${lC}`))
        }
        di() {
          var CC;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.hi) && QK.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, QK.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const CC = QK.Dt(this.an);
          QK.Pt(this.an), ha(CC) && ba(CC.data) && 0 !== CC.data.length && ba(CC.sizes) && CC.sizes.length === CC.data.length && ia(CC.size) && CC.sessionId === this.Xt && CC.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = CC))
        }
        Ye() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var DC;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (CC && this.fi(), this.Rt);
          const lC = this.Rt;
          null === (DC = this.re) || void 0 === DC || DC.ensureSamplingDecision(this.sessionId);
          const aC = this.Ge(),
            PC = this.status;
          if (this.ui(PC), "buffering" === PC || "paused" === PC || "disabled" === PC || aC) return !CC || "active" !== PC && "sampled" !== PC || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== lC) return this.Rt;
          if (lC.data.length > 0) {
            var AC;
            const CC = this.oi();
            TA(lC).forEach((DC => {
              try {
                var lC;
                null === (lC = this.Be) || void 0 === lC || lC.trackSize(DC.sessionId, DC.size), this.mi(oC(oC(oC(oC({
                  $snapshot_bytes: DC.size,
                  $snapshot_data: DC.data,
                  $session_id: DC.sessionId,
                  $window_id: DC.windowId,
                  $lib: rK.LIB_NAME,
                  $lib_version: rK.LIB_VERSION,
                  $snapshot_host: CC
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (CC) {
                lL.warn("could not capture snapshot chunk - skipping it", CC)
              }
            })), ka(this.pi) || (QK.Pt(this.an), this.pi = void 0), null === (AC = this.re) || void 0 === AC || AC.onFlushComplete()
          }
          return this.tn()
        }
        Jn(CC) {
          var DC;
          const lC = 2 + ((null === (DC = this.Rt) || void 0 === DC ? void 0 : DC.data.length) || 0),
            oC = CC.$session_id,
            aC = this.Rt.sessionId !== oC;
          if (aC || !0 !== this.de && !this.ge && this.Rt.size + CC.$snapshot_bytes + lC > 943718.4) {
            const DC = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== DC) return;
            aC && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = oC, this.Rt.windowId = CC.$window_id
          }
          this.ge && (this.be || this.Rt.size + CC.$snapshot_bytes + lC > 943718.4) ? this.be = !0 : (this.Rt.size += CC.$snapshot_bytes, this.Rt.data.push(CC.$snapshot_data), this.Rt.sizes.push(CC.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(CC) {
          this._instance.capture("$snapshot", CC, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var CC, DC;
          const lC = null === (CC = this.Rt) || void 0 === CC ? void 0 : CC.data[(null === (DC = this.Rt) || void 0 === DC ? void 0 : DC.data.length) - 1];
          return lC ? lC.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let CC = -1;
          for (let DC = this.Rt.data.length - 1; DC >= 0; DC--)
            if (4 === this.Rt.data[DC].type) {
              CC = DC;
              break
            } return 0 > CC ? this.tn() : (this.Rt.data = this.Rt.data.slice(CC), this.Rt.sizes = this.Rt.sizes.slice(CC), this.Rt.size = this.Rt.sizes.reduce(((CC, DC) => CC + DC), 0), this.Rt)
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
        qt(CC, DC) {
          this._instance.register_for_session({
            [aA]: CC
          }), lL.info(CC.replace("_", " "), DC), "session_id_changed" !== CC && this.Vt("$recording_started", oC({
            reason: CC
          }, DC))
        }
        gi(CC) {
          var DC;
          return 3 === CC.type && -1 !== oL.indexOf(null === (DC = CC.data) || void 0 === DC ? void 0 : DC.source)
        }
        ri(CC) {
          const DC = this.gi(CC);
          DC || !0 === this.de || CC.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: CC.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: lC,
            sessionId: oC
          } = this.Yt.checkAndGetSessionAndWindowId(!DC, CC.timestamp);
          let aC = !1;
          if (DC && (this.le = CC.timestamp, this.de)) {
            const DC = "unknown" === this.de;
            this.de = !1, DC || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: CC.type
            }), aC = !0)
          }
          const PC = this.Xt !== oC,
            AC = this.je !== lC;
          if (this.je = lC, this.Xt = oC, PC || AC) {
            const CC = PC && !1 !== this.de;
            CC && (this.de = "unknown"), this.He(CC)
          } else if (DC && this.Rn(), aC) {
            var KC;
            const CC = ["sampled", "active"].includes(this.status) || (null === (KC = this.re) || void 0 === KC ? void 0 : KC.hasPendingTriggers(this.sessionId));
            this.he > 0 && CC && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var CC;
          null === (CC = this.re) || void 0 === CC || CC.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var CC;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (CC = this.Be) || void 0 === CC ? void 0 : CC.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [lA]: this.yi,
            [oA]: this._e
          }
        }
        get yi() {
          var CC, DC, lC;
          return !!this.se && (null === (CC = null === (DC = AL()) || void 0 === DC || null === (lC = DC.isRecording) || void 0 === lC ? void 0 : lC.call(DC)) || void 0 === CC || CC)
        }
        Dn() {
          var CC;
          if (this.se) return;
          this._e = !0;
          const DC = {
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
            lC = this._instance.config.session_recording;
          for (const [bC, cC] of Object.entries(lC || {}))
            if (bC in DC)
              if ("maskInputOptions" === bC) DC.maskInputOptions = oC({
                password: !0
              }, cC);
              else if ("sampling" === bC) {
            const CC = null != cC ? cC : {},
              lC = {};
            ka(CC.mousemove) || (lC.mousemove = CC.mousemove), ka(CC.mouseInteraction) || (lC.mouseInteraction = CC.mouseInteraction), DC.sampling = lC
          } else DC[bC] = cC;
          var aC, PC, AC, KC;
          !0 === (null == lC ? void 0 : lC.captureJsonLd) && !0 !== DC.slimDOMOptions && "all" !== DC.slimDOMOptions && (DC.slimDOMOptions = oC(oC({}, DC.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (DC.recordCanvas = !0, DC.sampling = oC(oC({}, DC.sampling), {}, {
            canvas: this.dn.fps
          }), DC.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, DC.canvasResolutionScale = this.cn, DC.canvasMasking = {
            configured: () => {
              var CC;
              return ca(null === (CC = this._instance.config.session_recording) || void 0 === CC || null === (CC = CC.canvasCapture) || void 0 === CC ? void 0 : CC.maskRegionsFn)
            },
            regionsFn: CC => {
              var DC;
              const lC = null === (DC = this._instance.config.session_recording) || void 0 === DC || null === (DC = DC.canvasCapture) || void 0 === DC ? void 0 : DC.maskRegionsFn;
              if (ca(lC)) try {
                var oC;
                return null !== (oC = lC(CC)) && void 0 !== oC ? oC : null
              } catch (CC) {
                return this.Ie || (this.Ie = !0, lL.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", CC)), null
              }
            }
          }), this.ln && (DC.maskAllInputs = null === (aC = this.ln.maskAllInputs) || void 0 === aC || aC, DC.maskTextSelector = null !== (PC = this.ln.maskTextSelector) && void 0 !== PC ? PC : void 0, DC.blockSelector = null !== (AC = this.ln.blockSelector) && void 0 !== AC ? AC : void 0, DC.maskAllElementAttributes = null !== (KC = this.ln.maskAllElementAttributes) && void 0 !== KC && KC), DC.maskAllElementAttributes && DC.maskAttributeFn && (DC.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, lL.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const LC = AL();
          if (!LC) return void lL.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (CC = this.Bn) && void 0 !== CC ? CC : new hK(LC, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (CC, DC) => {
              const lC = `Too many mutations on node '${CC}'. Rate limiting. This could be due to SVG animations or something similar`;
              lL.info(lC, {
                node: DC
              }), this.log("[SessionRecording] " + lC, "warn")
            },
            onDroppedAttributeMutations: CC => this.fe += CC,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: CC => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += CC
            },
            requestFullSnapshot: () => this.jt()
          });
          const vC = this.vn();
          if (this.se = LC(oC(oC({
              emit: CC => {
                this.onRRwebEmit(CC)
              },
              plugins: vC,
              errorHandler: (CC, DC) => "rrweb" === DC && (this.Me || (this.Me = !0, lL.error("rrweb internal error - recording will continue but may be incomplete", CC)), !0)
            }, DC), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void lL.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == lC ? void 0 : lC.captureJsonLd) && oa && (null == Da ? void 0 : Da.MutationObserver) && !this._n && (this._n = function(CC, DC, lC) {
            const oC = new WeakMap,
              aC = lC.getCaptureState || (() => !0);
            let PC = ZK;
            const AC = function(CC, DC) {
                const lC = DC.attributeFilter;
                return DC.maskAllElementAttributes || DC.maskAttributeFn || (null == lC ? void 0 : lC.length) && !lC.includes("id") ? dK : lC => {
                  const oC = CC.getElementById(lC);
                  return !!oC && "SCRIPT" !== oC.nodeName && (!DC.isRecordedElement || DC.isRecordedElement(oC)) && !pK(oC, DC.blockClass, DC.blockSelector)
                }
              }(CC, lC),
              KC = DC => {
                try {
                  const KC = aC();
                  if (!PC || !1 === KC || !DC.isConnected || DC.ownerDocument !== CC || function(CC, DC) {
                      return pK(CC, DC.blockClass, DC.blockSelector) || pK(CC, DC.maskTextClass, DC.maskTextSelector)
                    }(DC, lC)) return;
                  const LC = function(CC) {
                    let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dK,
                      lC = arguments.length > 2 ? arguments[2] : void 0;
                    if (!CC || CC.length > ZK) return null;
                    try {
                      const oC = JSON.parse(CC),
                        aC = {
                          maskUrl: lC,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        PC = ba(oC) ? oC.map((CC => zK(CC, DC, aC))) : zK(oC, DC, aC);
                      if (aC.exceeded || ra(PC) || ba(PC) && (!PC.length || PC.some(ra))) return null;
                      const AC = JSON.stringify(PC);
                      return AC.length > 2e4 ? null : [PC, AC]
                    } catch (CC) {
                      return null
                    }
                  }(DC.text, AC, lC.maskUrl);
                  if (!LC) return void oC.delete(DC);
                  const [vC, bC] = LC;
                  if (ra(KC)) return void oC.set(DC, bC);
                  if (oC.get(DC) !== bC) {
                    if (bC.length > PC) return void(PC = 0);
                    lC.emit(vC) && (oC.set(DC, bC), PC -= bC.length)
                  }
                } catch (CC) {
                  return
                }
              };
            try {
              const lC = new DC((CC => {
                try {
                  if (!PC || !1 === aC()) return;
                  const DC = CC => {
                    for (const DC of CL(CC)) KC(DC)
                  };
                  for (const lC of CC)
                    if ("childList" === lC.type) YK(lC.target) && KC(lC.target), lC.addedNodes.forEach(DC);
                    else if ("characterData" === lC.type) {
                    const CC = lC.target.parentNode;
                    CC && YK(CC) && KC(CC)
                  } else "attributes" === lC.type && YK(lC.target) && KC(lC.target)
                } catch (CC) {
                  return
                }
              }));
              return lC.observe(CC, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  PC && !1 !== aC() && CL(CC.documentElement).forEach((CC => {
                    DC && oC.delete(CC), KC(CC)
                  }))
                },
                stop: () => lC.disconnect()
              }
            } catch (CC) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(oa, Da.MutationObserver, {
            maskUrl: CC => this.mn(CC),
            attributeFilter: DC.attributeFilter,
            blockClass: DC.blockClass,
            blockSelector: DC.blockSelector,
            isRecordedElement: CC => LC.mirror.getId(CC) > 0,
            maskAllElementAttributes: DC.maskAllElementAttributes,
            maskAttributeFn: DC.maskAttributeFn,
            maskTextClass: DC.maskTextClass,
            maskTextSelector: DC.maskTextSelector,
            getCaptureState: () => {
              var CC;
              return !0 !== (null === (CC = this._instance.config.session_recording) || void 0 === CC ? void 0 : CC.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: CC => this.wn(CC)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Xa(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: DC,
            activePlugins: vC.map((CC => null == CC ? void 0 : CC.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(CC, DC) {
          return this.Vt(CC, DC)
        }
      };
      Aa.__PosthogExtensions__ = Aa.__PosthogExtensions__ || {}, Aa.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: CC => ({
          name: "rrweb/console@1",
          observer: Ca,
          options: CC
        }),
        getRecordNetworkPlugin: CC => ({
          name: "rrweb/network@1",
          observer: qP,
          options: CC
        })
      }, Aa.__PosthogExtensions__.rrweb = {
        record: qo,
        version: "v2",
        wasMaxDepthReached: () => Dl,
        resetMaxDepthState() {
          Dl = !1, Cl = !1
        },
        getLastSnapshotCost: () => FC,
        getMutationCost: () => oC({}, WC),
        getDeferredStylesheetStats: () => oC({}, mC),
        getDiscardedDurationSamples: () => UC,
        getObserverInitFailures: () => gl.size ? Array.from(gl) : void 0,
        resetSnapshotCostState() {
          IC = 0, eC = 0, qC = 0, ZC = 0, UC = 0, tC = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, FC = null, JC = null, OC = [], VC = 0, HC = 0, WC = {
            slowestBatchMs: 0
          }, mC = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Aa.__PosthogExtensions__.initSessionRecording = (CC, DC) => new sL(CC, DC)
    }()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);