export const id = 75;
export const ids = [75];
export const modules = {
  42478: () => {
    ! function() {
      function ww(Pw) {
        return (ww = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
          return typeof ww
        } : function(ww) {
          return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
        })(Pw)
      }

      function Pw(Pw, Uw, Fw) {
        return (Uw = function(Pw) {
          var Uw = function(Pw) {
            if ("object" != ww(Pw) || !Pw) return Pw;
            var Uw = Pw[Symbol.toPrimitive];
            if (void 0 !== Uw) {
              var Fw = Uw.call(Pw, "string");
              if ("object" != ww(Fw)) return Fw;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Pw)
          }(Pw);
          return "symbol" == ww(Uw) ? Uw : Uw + ""
        }(Uw)) in Pw ? Object.defineProperty(Pw, Uw, {
          value: Fw,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Pw[Uw] = Fw, Pw
      }

      function Uw(ww, Pw) {
        var Uw = Object.keys(ww);
        if (Object.getOwnPropertySymbols) {
          var Fw = Object.getOwnPropertySymbols(ww);
          Pw && (Fw = Fw.filter((function(Pw) {
            return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
          }))), Uw.push.apply(Uw, Fw)
        }
        return Uw
      }

      function Fw(ww) {
        for (var Fw = 1; arguments.length > Fw; Fw++) {
          var Dw = null != arguments[Fw] ? arguments[Fw] : {};
          Fw % 2 ? Uw(Object(Dw), !0).forEach((function(Uw) {
            Pw(ww, Uw, Dw[Uw])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Dw)) : Uw(Object(Dw)).forEach((function(Pw) {
            Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Dw, Pw))
          }))
        }
        return ww
      }

      function Dw(ww, Pw, Uw, Fw, Dw, uw, jw) {
        try {
          var pw = ww[uw](jw),
            ow = pw.value
        } catch (ww) {
          return void Uw(ww)
        }
        pw.done ? Pw(ow) : Promise.resolve(ow).then(Fw, Dw)
      }

      function uw(ww) {
        return function() {
          var Pw = this,
            Uw = arguments;
          return new Promise((function(Fw, uw) {
            var jw = ww.apply(Pw, Uw);

            function pw(ww) {
              Dw(jw, Fw, uw, pw, ow, "next", ww)
            }

            function ow(ww) {
              Dw(jw, Fw, uw, pw, ow, "throw", ww)
            }
            pw(void 0)
          }))
        }
      }
      const jw = ["type"];
      var pw = function(ww) {
          return ww[ww.DomContentLoaded = 0] = "DomContentLoaded", ww[ww.Load = 1] = "Load", ww[ww.FullSnapshot = 2] = "FullSnapshot", ww[ww.IncrementalSnapshot = 3] = "IncrementalSnapshot", ww[ww.Meta = 4] = "Meta", ww[ww.Custom = 5] = "Custom", ww[ww.Plugin = 6] = "Plugin", ww
        }({}),
        ow = function(ww) {
          return ww[ww.Mutation = 0] = "Mutation", ww[ww.MouseMove = 1] = "MouseMove", ww[ww.MouseInteraction = 2] = "MouseInteraction", ww[ww.Scroll = 3] = "Scroll", ww[ww.ViewportResize = 4] = "ViewportResize", ww[ww.Input = 5] = "Input", ww[ww.TouchMove = 6] = "TouchMove", ww[ww.MediaInteraction = 7] = "MediaInteraction", ww[ww.StyleSheetRule = 8] = "StyleSheetRule", ww[ww.CanvasMutation = 9] = "CanvasMutation", ww[ww.Font = 10] = "Font", ww[ww.Log = 11] = "Log", ww[ww.Drag = 12] = "Drag", ww[ww.StyleDeclaration = 13] = "StyleDeclaration", ww[ww.Selection = 14] = "Selection", ww[ww.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ww[ww.CustomElement = 16] = "CustomElement", ww
        }({}),
        Lw = function(ww) {
          return ww[ww.MouseUp = 0] = "MouseUp", ww[ww.MouseDown = 1] = "MouseDown", ww[ww.Click = 2] = "Click", ww[ww.ContextMenu = 3] = "ContextMenu", ww[ww.DblClick = 4] = "DblClick", ww[ww.Focus = 5] = "Focus", ww[ww.Blur = 6] = "Blur", ww[ww.TouchStart = 7] = "TouchStart", ww[ww.TouchMove_Departed = 8] = "TouchMove_Departed", ww[ww.TouchEnd = 9] = "TouchEnd", ww[ww.TouchCancel = 10] = "TouchCancel", ww
        }({}),
        Kw = function(ww) {
          return ww[ww.Mouse = 0] = "Mouse", ww[ww.Pen = 1] = "Pen", ww[ww.Touch = 2] = "Touch", ww
        }({}),
        tw = function(ww) {
          return ww[ww["2D"] = 0] = "2D", ww[ww.WebGL = 1] = "WebGL", ww[ww.WebGL2 = 2] = "WebGL2", ww
        }({}),
        ew = function(ww) {
          return ww[ww.Play = 0] = "Play", ww[ww.Pause = 1] = "Pause", ww[ww.Seeked = 2] = "Seeked", ww[ww.VolumeChange = 3] = "VolumeChange", ww[ww.RateChange = 4] = "RateChange", ww
        }({}),
        Qw = function(ww) {
          return ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww
        }({});

      function hw(ww, Pw) {
        return -1 !== ww.indexOf(Pw)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Ew = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Ew.source}`, "i"), new RegExp(Ew.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Zw = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        gw = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Ww = {};

      function nw(ww) {
        if (Ww[ww]) return Ww[ww];
        const Pw = function(ww) {
            var Pw, Uw;
            const Fw = null === (Pw = globalThis) || void 0 === Pw || null === (Pw = Pw.Zone) || void 0 === Pw || null === (Uw = Pw.__symbol__) || void 0 === Uw ? void 0 : Uw.call(Pw, ww);
            return Fw && globalThis[Fw] ? globalThis[Fw] : void 0
          }(ww) || globalThis[ww],
          Uw = Pw.prototype,
          Fw = ww in Zw ? Zw[ww] : void 0,
          Dw = Boolean(Fw && Fw.every((ww => {
            var Pw;
            return Boolean(null === (Pw = Object.getOwnPropertyDescriptor(Uw, ww)) || void 0 === Pw || null === (Pw = Pw.get) || void 0 === Pw ? void 0 : Pw.toString().includes("[native code]"))
          }))),
          uw = ww in gw ? gw[ww] : void 0,
          jw = Boolean(uw && uw.every((ww => {
            var Pw;
            return "function" == typeof Uw[ww] && (null === (Pw = Uw[ww]) || void 0 === Pw ? void 0 : Pw.toString().includes("[native code]"))
          })));
        if (Dw && jw) return Ww[ww] = Pw.prototype, Pw.prototype;
        const pw = document.createElement("iframe");
        pw.style.display = "none";
        let ow = !1;
        try {
          document.body.appendChild(pw);
          const Fw = pw.contentWindow;
          if (!Fw) return Pw.prototype;
          const Dw = Fw[ww].prototype;
          return Dw ? (hw(Lw = navigator.userAgent, "AppleWebKit") && !hw(Lw, "Chrome") && (pw.classList.add("rr-block", "ph-no-capture"), pw.setAttribute("__rrwebUntaintedPrototype", ww), ow = !0), Ww[ww] = Dw) : Uw
        } catch (ww) {
          return Uw
        } finally {
          !ow && pw.parentNode && document.body.removeChild(pw)
        }
        var Lw
      }
      var sw = Object.create(null);

      function aw(ww, Pw, Uw) {
        var Fw;
        const Dw = sw[ww],
          uw = Dw[Uw];
        if (uw) return uw.call(Pw);
        const jw = nw(ww),
          pw = null === (Fw = Object.getOwnPropertyDescriptor(jw, Uw)) || void 0 === Fw ? void 0 : Fw.get;
        return pw ? (Dw[Uw] = pw, pw.call(Pw)) : Pw[Uw]
      }
      sw.Node = Object.create(null), sw.ShadowRoot = Object.create(null), sw.MutationObserver = Object.create(null), sw.Element = Object.create(null);
      var Aw, lw = {};

      function dw(ww, Pw, Uw) {
        const Fw = `${ww}.${String(Uw)}`;
        if (lw[Fw]) return lw[Fw].bind(Pw);
        const Dw = nw(ww)[Uw];
        return "function" != typeof Dw ? Pw[Uw] : (lw[Fw] = Dw, Dw.bind(Pw))
      }

      function Hw() {
        return nw("MutationObserver").constructor
      }

      function qw(ww, Pw, Uw) {
        try {
          if (!(Pw in ww)) return () => {};
          const Fw = ww[Pw],
            Dw = {
              next: Fw
            },
            uw = Uw((function() {
              for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
              return Dw.next.apply(this, Pw)
            }));
          return "function" == typeof uw && (uw.prototype = uw.prototype || {}, Object.defineProperties(uw, {
            __rrweb_original__: {
              enumerable: !1,
              value: Fw
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Dw
            }
          })), ww[Pw] = uw, () => {
            if (ww[Pw] === uw) return void(ww[Pw] = Dw.next);
            const Uw = ww => {
              var Pw;
              return "function" == typeof ww ? null !== (Pw = ww.__rrweb_layer__) && void 0 !== Pw ? Pw : ww.__posthog_layer__ : void 0
            };
            let Fw = ww[Pw],
              jw = Uw(Fw);
            for (; jw;) {
              if (jw.next === uw) return void(jw.next = Dw.next);
              Fw = jw.next, jw = Uw(Fw)
            }
          }
        } catch (ww) {
          return () => {}
        }
      }
      var Mw = {
        childNodes: ww => aw("Node", ww, "childNodes"),
        parentNode: ww => aw("Node", ww, "parentNode"),
        parentElement: ww => aw("Node", ww, "parentElement"),
        textContent: ww => aw("Node", ww, "textContent"),
        isConnected(ww) {
          if (void 0 === Aw) {
            var Pw;
            const ww = null === (Pw = Object.getOwnPropertyDescriptor(nw("Node"), "isConnected")) || void 0 === Pw ? void 0 : Pw.get;
            Aw = (null == ww ? void 0 : ww.toString().includes("[native code]")) ? ww : null
          }
          return null == Aw ? void 0 : Aw.call(ww)
        },
        contains: (ww, Pw) => dw("Node", ww, "contains")(Pw),
        getRootNode: ww => dw("Node", ww, "getRootNode")(),
        host: ww => ww && "host" in ww ? aw("ShadowRoot", ww, "host") : null,
        styleSheets: ww => ww.styleSheets,
        shadowRoot: ww => ww && "shadowRoot" in ww ? aw("Element", ww, "shadowRoot") : null,
        querySelector: (ww, Pw) => dw("Element", ww, "querySelector")(Pw),
        querySelectorAll: (ww, Pw) => dw("Element", ww, "querySelectorAll")(Pw),
        mutationObserver: Hw,
        patch: qw
      };

      function mw() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ww) {}
        return Date.now()
      }
      var fw = 0,
        Bw = 0;

      function zw() {
        fw += 1
      }

      function Yw() {
        return fw
      }

      function Sw(ww, Pw) {
        return (Pw !== fw || ww > 6e4) && (Bw += 1, !0)
      }
      var iw = 0,
        kw = 0,
        xw = 0,
        Gw = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        vw = null,
        Cw = null,
        yw = [],
        Rw = 0,
        Ow = 0,
        Tw = {
          slowestBatchMs: 0
        },
        Jw = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Vw(ww) {
        var Pw;
        (iw += 1) > 1 || (Gw = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, yw = [], Rw = 0, Cw = (Pw = ww) && Pw > 0 ? Pw : null, kw = mw(), xw = fw)
      }

      function rw() {
        return 0 === iw ? vw || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (iw -= 1) > 0 ? Gw : (Gw.durationMs = mw() - kw, Gw.deferredStylesheetCount = Rw, Jw.deferredCount += Rw, Cw = null, Sw(Gw.durationMs, xw) ? Gw : vw = Gw)
      }

      function Iw(ww, Pw, Uw) {
        let Fw = ww.length;
        if (Uw >= 32) return Fw;
        for (let Dw = 0; ww.length > Dw; Dw++) {
          const uw = ww[Dw];
          try {
            const ww = uw.cssRules;
            if (ww && ww.length) Fw += Iw(ww, Pw, Uw + 1);
            else if (Pw && uw.styleSheet) {
              const ww = uw.styleSheet;
              if (!Pw.has(ww)) {
                Pw.add(ww);
                const Dw = ww.rules || ww.cssRules;
                Dw && (Fw += Iw(Dw, Pw, Uw + 1))
              }
            }
          } catch (ww) {}
        }
        return Fw
      }

      function Xw(ww) {
        if (0 === iw) return;
        const Pw = Iw(ww, null, 0);
        Gw.cssRuleCount += Pw, Ow > 0 && (Gw.nonDeferrableCssRuleCount += Pw)
      }

      function Nw(ww) {
        Ow += 1;
        try {
          return ww()
        } finally {
          Ow -= 1
        }
      }

      function bw(ww) {
        iw > 0 && (Gw.stylesheetMs += ww)
      }

      function wP(ww) {
        if (0 === iw || null === Cw) return !1;
        const Pw = Gw.cssRuleCount - Gw.nonDeferrableCssRuleCount;
        return Pw >= Cw || Pw + function(ww) {
          try {
            const Pw = ww && (ww.rules || ww.cssRules);
            if (!Pw) return 0;
            const Uw = new WeakSet;
            return Uw.add(ww), Iw(Pw, Uw, 0)
          } catch (ww) {
            return 0
          }
        }(ww) > Cw
      }

      function PP() {
        const ww = yw;
        return yw = [], ww
      }

      function UP() {
        Jw.failedCount += 1
      }

      function FP(ww) {
        ww > 0 && (Jw.abandonedCount += ww)
      }

      function DP(ww) {
        return DP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
          return typeof ww
        } : function(ww) {
          return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
        }, DP(ww)
      }

      function uP(ww, Pw, Uw) {
        return (Pw = function(ww) {
          var Pw = function(ww) {
            if ("object" != DP(ww) || !ww) return ww;
            var Pw = ww[Symbol.toPrimitive];
            if (void 0 !== Pw) {
              var Uw = Pw.call(ww, "string");
              if ("object" != DP(Uw)) return Uw;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ww)
          }(ww);
          return "symbol" == DP(Pw) ? Pw : Pw + ""
        }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
          value: Uw,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ww[Pw] = Uw, ww
      }

      function jP(ww) {
        return ww.nodeType === ww.ELEMENT_NODE
      }

      function pP(ww) {
        const Pw = ww && "host" in ww && "mode" in ww && Mw.host(ww) || null;
        return Boolean(Pw && "shadowRoot" in Pw && Mw.shadowRoot(Pw) === ww)
      }

      function oP(ww) {
        return "[object ShadowRoot]" === {}.toString.call(ww)
      }

      function LP(ww) {
        return ww.includes(" background-clip: text;") && !ww.includes(" -webkit-background-clip: text;") && (ww = ww.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ww
      }

      function KP(ww) {
        const {
          cssText: Pw
        } = ww;
        if (3 > Pw.split('"').length) return Pw;
        const Uw = ["@import", `url(${JSON.stringify(ww.href)})`];
        return "" === ww.layerName ? Uw.push("layer") : ww.layerName && Uw.push(`layer(${ww.layerName})`), ww.supportsText && Uw.push(`supports(${ww.supportsText})`), ww.media.length && Uw.push(ww.media.mediaText), Uw.join(" ") + ";"
      }
      var tP = 0;

      function eP(ww) {
        const Pw = 0 === tP,
          Uw = Pw ? mw() : 0;
        tP += 1;
        try {
          const Pw = ww.rules || ww.cssRules;
          if (!Pw) return null;
          Xw(Pw);
          let Uw = ww.href;
          return !Uw && ww.ownerNode && (Uw = ww.ownerNode.baseURI), LP(Array.from(Pw, (ww => QP(ww, Uw))).join(""))
        } catch (ww) {
          return null
        } finally {
          tP -= 1, Pw && bw(mw() - Uw)
        }
      }

      function QP(ww, Pw) {
        if (EP(ww)) {
          let Pw;
          try {
            Pw = eP(ww.styleSheet) || KP(ww)
          } catch (Uw) {
            Pw = ww.cssText
          }
          try {
            var Uw;
            if (Pw && (null === (Uw = ww.styleSheet) || void 0 === Uw ? void 0 : Uw.href)) return BP(Pw, ww.styleSheet.href)
          } catch (ww) {}
          return Pw
        } {
          let Uw = ww.cssText;
          return ZP(ww) && ww.selectorText.includes(":") && (Uw = hP(Uw)), Pw ? BP(Uw, Pw) : Uw
        }
      }

      function hP(ww) {
        return ww.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function EP(ww) {
        return "styleSheet" in ww
      }

      function ZP(ww) {
        return "selectorText" in ww
      }
      var gP = /^-?[A-Za-z_][\w-]*$/,
        WP = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var nP = class {
        constructor() {
          uP(this, "idNodeMap", new Map), uP(this, "nodeMetaMap", new WeakMap)
        }
        getId(ww) {
          var Pw, Uw;
          return ww && null !== (Pw = null === (Uw = this.getMeta(ww)) || void 0 === Uw ? void 0 : Uw.id) && void 0 !== Pw ? Pw : -1
        }
        Qy(ww) {
          return this.idNodeMap.get(ww) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ww) {
          return this.nodeMetaMap.get(ww) || null
        }
        removeNodeFromMap(ww) {
          const Pw = this.getId(ww);
          if (this.idNodeMap.delete(Pw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww))), jP(ww)) {
            const Pw = Mw.shadowRoot(ww);
            Pw && this.removeNodeFromMap(Pw), "IFRAME" === ww.nodeName && ww.contentDocument && this.removeNodeFromMap(ww.contentDocument)
          }
        }
        has(ww) {
          return this.idNodeMap.has(ww)
        }
        hasNode(ww) {
          return this.nodeMetaMap.has(ww)
        }
        add(ww, Pw) {
          this.idNodeMap.set(Pw.id, ww), this.nodeMetaMap.set(ww, Pw)
        }
        replace(ww, Pw) {
          const Uw = this.Qy(ww);
          if (Uw) {
            const ww = this.nodeMetaMap.get(Uw);
            ww && this.nodeMetaMap.set(Pw, ww)
          }
          this.idNodeMap.set(ww, Pw)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function sP(ww) {
        let {
          element: Pw,
          maskInputOptions: Uw,
          tagName: Fw,
          type: Dw,
          value: uw,
          maskInputFn: jw
        } = ww, pw = uw || "";
        const ow = Dw && aP(Dw);
        return (Uw[Fw.toLowerCase()] || ow && Uw[ow]) && (pw = jw ? jw(pw, Pw) : "*".repeat(pw.length)), pw
      }

      function aP(ww) {
        return ww.toLowerCase()
      }
      var AP = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function lP(ww) {
        let {
          element: Pw,
          name: Uw,
          value: Fw,
          maskAllElementAttributes: Dw,
          maskAttributeFn: uw,
          isGenerated: jw = !1
        } = ww;
        return Fw ? Dw ? jw && AP.has(aP(Uw)) ? Fw : "*".repeat(Fw.length) : uw ? uw(Uw, Fw, Pw) : Fw : Fw
      }
      var dP = "__rrweb_original__";

      function HP(ww) {
        try {
          const Pw = ww.type;
          return ww.hasAttribute("data-rr-is-password") ? "password" : Pw ? aP(Pw) : null
        } catch (ww) {
          return null
        }
      }
      var qP = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        MP = /^(?:[a-z+]+:)?\/\//i,
        mP = /^www\..*/i,
        fP = /^(data:)([^,]*),(.*)/i;

      function BP(ww, Pw) {
        return (ww || "").replace(qP, ((ww, Uw, Fw, Dw, uw, jw) => {
          const pw = Fw || uw || jw,
            ow = Uw || Dw || "";
          if (!pw) return ww;
          if (MP.test(pw) || mP.test(pw)) return `url(${ow}${pw}${ow})`;
          if (fP.test(pw)) return `url(${ow}${pw}${ow})`;
          if ("/" === pw[0]) return `url(${ow}${function(ww){let Pw="";return Pw=ww.indexOf("//")>-1?ww.split("/").slice(0,3).join("/"):ww.split("/")[0],Pw=Pw.split("?")[0],Pw}(Pw)+pw}${ow})`;
          const Lw = Pw.split("/"),
            Kw = pw.split("/");
          Lw.pop();
          for (const Pw of Kw) "." !== Pw && (".." === Pw ? Lw.pop() : Lw.push(Pw));
          return `url(${ow}${Lw.join("/")}${ow})`
        }))
      }
      var zP, YP, SP = new Map,
        iP = 1,
        kP = new RegExp("[^a-z0-9-_:]");

      function xP() {
        return iP++
      }
      var GP = !1,
        vP = /^[^ \t\n\r\u000c]+/,
        CP = /^[, \t\n\r\u000c]+/,
        yP = new WeakMap;

      function RP(ww, Pw) {
        return Pw && "" !== Pw.trim() ? OP(ww, Pw) : Pw
      }

      function OP(ww, Pw) {
        let Uw = yP.get(ww);
        if (Uw || (Uw = ww.createElement("a"), yP.set(ww, Uw)), Pw) {
          if (Pw.startsWith("blob:") || Pw.startsWith("data:")) return Pw
        } else Pw = "";
        return Uw.setAttribute("href", Pw), Uw.href
      }

      function cP(ww, Pw) {
        return (null == Pw ? void 0 : Pw.maxBase64ImageLength) ? function(ww, Pw) {
          return Pw && ww.length > Pw ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ww
        }(ww, Pw.maxBase64ImageLength) : ww
      }

      function TP(ww, Pw, Uw, Fw, Dw, uw) {
        if (!Fw) return Fw;
        if ("src" === Uw || "href" === Uw && ("use" !== Pw || "#" !== Fw[0])) {
          if ("link" === Pw && Dw) {
            var jw;
            const ww = null === (jw = Dw.sheet) || void 0 === jw ? void 0 : jw.href;
            if (ww) return ww
          }
          const Uw = RP(ww, Fw);
          if (Uw.startsWith("data:")) {
            if ("img" === Pw && Dw) {
              let ww = Uw;
              return ((null == uw ? void 0 : uw.type) || void 0 !== (null == uw ? void 0 : uw.quality)) && (ww = function(ww, Pw, Uw, Fw) {
                if (1e5 > Pw.length) return Pw;
                if (!ww.complete || 0 === ww.naturalWidth) return Pw;
                if (ww.naturalWidth > 4096 || ww.naturalHeight > 4096) return Pw;
                const Dw = SP.get(Pw);
                if (Dw && Dw.type === Uw && Dw.quality === Fw) return Dw.result;
                try {
                  const Dw = document.createElement("canvas");
                  Dw.width = ww.naturalWidth, Dw.height = ww.naturalHeight;
                  const uw = Dw.getContext("2d");
                  if (!uw) return Pw;
                  uw.drawImage(ww, 0, 0);
                  const jw = Dw.toDataURL(Uw || "image/webp", null != Fw ? Fw : .4),
                    pw = Pw.length > jw.length ? jw : Pw;
                  if (SP.size >= 10) {
                    const ww = SP.keys().next().value;
                    void 0 !== ww && SP.delete(ww)
                  }
                  return SP.set(Pw, {
                    type: Uw,
                    quality: Fw,
                    result: pw
                  }), pw
                } catch (ww) {
                  return Pw
                }
              }(Dw, Uw, uw.type, uw.quality)), cP(ww, uw)
            }
            if ("image" === Pw) return cP(Uw, uw)
          }
          return Uw
        }
        if ("xlink:href" === Uw && "#" !== Fw[0]) {
          const Uw = RP(ww, Fw);
          return "image" === Pw && Uw.startsWith("data:") ? cP(Uw, uw) : Uw
        }
        return "background" !== Uw || "table" !== Pw && "td" !== Pw && "th" !== Pw ? "srcset" === Uw ? function(ww, Pw) {
          if ("" === Pw.trim()) return Pw;
          let Uw = 0;

          function Fw(ww) {
            let Fw;
            const Dw = ww.exec(Pw.substring(Uw));
            return Dw ? (Fw = Dw[0], Uw += Fw.length, Fw) : ""
          }
          const Dw = [];
          for (; Fw(CP), Pw.length > Uw;) {
            let uw = Fw(vP);
            if ("," === uw.slice(-1)) uw = RP(ww, uw.substring(0, uw.length - 1)), Dw.push(uw);
            else {
              let Fw = "";
              uw = RP(ww, uw);
              let jw = !1;
              for (;;) {
                const ww = Pw.charAt(Uw);
                if ("" === ww) {
                  Dw.push((uw + Fw).trim());
                  break
                }
                if (jw) ")" === ww && (jw = !1);
                else {
                  if ("," === ww) {
                    Uw += 1, Dw.push((uw + Fw).trim());
                    break
                  }
                  "(" === ww && (jw = !0)
                }
                Fw += ww, Uw += 1
              }
            }
          }
          return Dw.join(", ")
        }(ww, Fw) : "style" === Uw ? BP(Fw, OP(ww)) : "object" === Pw && "data" === Uw ? RP(ww, Fw) : Fw : RP(ww, Fw)
      }

      function JP(ww, Pw, Uw) {
        return ("video" === ww || "audio" === ww) && "autoplay" === aP(Pw)
      }

      function VP(ww) {
        return "string" == typeof ww && aP(ww).split(/\s+/).includes("stylesheet")
      }

      function rP(ww, Pw, Uw) {
        if (!ww) return !1;
        if (ww.nodeType !== ww.ELEMENT_NODE) return !!Uw && rP(Mw.parentNode(ww), Pw, Uw);
        for (let Fw = ww.classList.length; Fw--;)
          if (Pw.test(ww.classList[Fw])) return !0;
        return !!Uw && rP(Mw.parentNode(ww), Pw, Uw)
      }

      function IP(ww, Pw, Uw, Fw) {
        let Dw;
        if (jP(ww)) {
          if (Dw = ww, !Mw.childNodes(Dw).length) return !1
        } else {
          if (null === Mw.parentElement(ww)) return !1;
          Dw = Mw.parentElement(ww)
        }
        try {
          if ("string" == typeof Pw) {
            if (Fw) {
              if (Dw.closest(`.${Pw}`)) return !0
            } else if (Dw.classList.contains(Pw)) return !0
          } else if (rP(Dw, Pw, Fw)) return !0;
          if (Uw)
            if (Fw) {
              if (Dw.closest(Uw)) return !0
            } else if (Dw.matches(Uw)) return !0
        } catch (ww) {}
        return !1
      }

      function XP(ww, Pw, Uw) {
        const Fw = ww.removeEventListener;
        "function" == typeof Fw && Fw.call(ww, Pw, Uw)
      }
      var NP = new Map;

      function bP(ww, Pw) {
        return Array.from(ww.styleSheets).find((ww => ww.href === Pw))
      }

      function wU(ww) {
        return null == ww ? "" : ww.toLowerCase()
      }
      var PU = !1,
        UU = !1;

      function FU(ww, Pw) {
        const {
          doc: Uw,
          mirror: Fw,
          blockClass: Dw,
          blockSelector: uw,
          maskTextClass: jw,
          maskTextSelector: pw,
          skipChild: ow = !1,
          inlineStylesheet: Lw = !0,
          maskInputOptions: Kw = {},
          maskTextFn: tw,
          maskInputFn: ew,
          maskAllElementAttributes: hw = !1,
          maskAttributeFn: Ew,
          slimDOMOptions: Zw,
          dataURLOptions: gw = {},
          inlineImages: Ww = !1,
          recordCanvas: nw = !1,
          canvasMaskingConfigured: sw,
          onSerialize: aw,
          onIframeLoad: Aw,
          iframeLoadTimeout: lw = 5e3,
          onIframeListenerRegistered: dw,
          onStylesheetLoad: Hw,
          stylesheetLoadTimeout: qw = 5e3,
          keepIframeSrcFn: mw = () => !1,
          newlyAddedElement: fw = !1,
          depth: Bw = 0,
          maxDepth: zw = 50
        } = Pw;
        let {
          needsMask: Yw
        } = Pw, {
          preserveWhiteSpace: Sw = !0
        } = Pw;
        if (Bw >= zw) return UU = !0, PU || (PU = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${zw}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Yw || (Yw = IP(ww, jw, pw, void 0 === Yw)), iw > 0 && (Gw.nodeCount += 1);
        const kw = function(ww, Pw) {
          const {
            doc: Uw,
            mirror: Fw,
            blockClass: Dw,
            blockSelector: uw,
            needsMask: jw,
            inlineStylesheet: pw,
            maskInputOptions: ow = {},
            maskTextFn: Lw,
            maskInputFn: Kw,
            maskAllElementAttributes: tw = !1,
            maskAttributeFn: ew,
            dataURLOptions: hw = {},
            inlineImages: Ew,
            recordCanvas: Zw,
            canvasMaskingConfigured: gw,
            keepIframeSrcFn: Ww,
            newlyAddedElement: nw = !1
          } = Pw, sw = function(ww, Pw) {
            if (!Pw.hasNode(ww)) return;
            const Uw = Pw.getId(ww);
            return 1 === Uw ? void 0 : Uw
          }(Uw, Fw);
          switch (ww.nodeType) {
            case ww.DOCUMENT_NODE:
              return "CSS1Compat" !== ww.compatMode ? {
                type: Qw.Document,
                childNodes: [],
                compatMode: ww.compatMode
              } : {
                type: Qw.Document,
                childNodes: []
              };
            case ww.DOCUMENT_TYPE_NODE:
              return {
                type: Qw.DocumentType, name: ww.name, publicId: ww.publicId, systemId: ww.systemId, rootId: sw
              };
            case ww.ELEMENT_NODE:
              return function(ww, Pw) {
                const {
                  doc: Uw,
                  blockClass: Fw,
                  blockSelector: Dw,
                  inlineStylesheet: uw,
                  maskInputOptions: jw = {},
                  maskInputFn: pw,
                  maskAllElementAttributes: ow = !1,
                  maskAttributeFn: Lw,
                  dataURLOptions: Kw = {},
                  inlineImages: tw,
                  recordCanvas: ew,
                  canvasMaskingConfigured: hw,
                  keepIframeSrcFn: Ew,
                  newlyAddedElement: Zw = !1,
                  rootId: gw
                } = Pw, Ww = function(ww, Pw, Uw) {
                  try {
                    if ("string" == typeof Pw) {
                      if (ww.classList.contains(Pw)) return !0
                    } else
                      for (let Uw = ww.classList.length; Uw--;)
                        if (Pw.test(ww.classList[Uw])) return !0;
                    if (Uw) return ww.matches(Uw)
                  } catch (ww) {}
                  return !1
                }(ww, Fw, Dw), nw = function(ww) {
                  if (ww instanceof HTMLFormElement) return "form";
                  const Pw = aP(ww.tagName);
                  return kP.test(Pw) ? "div" : Pw
                }(ww), sw = new Set;
                let aw = {};
                const Aw = ww.attributes.length;
                for (let Qw = 0; Aw > Qw; Qw++) {
                  const Pw = ww.attributes[Qw];
                  JP(nw, Pw.name) || (aw[Pw.name] = TP(Uw, nw, aP(Pw.name), Pw.value, ww, Kw))
                }
                if ("link" === nw && uw && !Ww && VP(aw.rel)) {
                  let Pw = ww.sheet;
                  if (!Pw) {
                    const Fw = function(ww) {
                      return ww.href
                    }(ww);
                    Fw && (Pw = bP(Uw, Fw), !Pw && Fw.includes(".css")) && (Pw = bP(Uw, window.location.origin + "/" + Fw.replace(window.location.href, "")))
                  }
                  let Fw = null;
                  Pw && (wP(Pw) ? iw > 0 && (yw.push(ww), Rw += 1) : Fw = eP(Pw)), Fw && (delete aw.rel, delete aw.href, aw._cssText = Fw)
                }
                var lw;
                if ("style" === nw && ww.sheet && !(ww.innerText || Mw.textContent(ww) || "").trim().length) {
                  const Pw = Nw((() => eP(ww.sheet)));
                  Pw && (aw._cssText = Pw)
                }
                if ("input" === nw || "textarea" === nw || "select" === nw) {
                  const Pw = ww.value,
                    Uw = ww.checked;
                  "radio" !== aw.type && "checkbox" !== aw.type && "submit" !== aw.type && "button" !== aw.type && Pw ? aw.value = sP({
                    element: ww,
                    type: HP(ww),
                    tagName: nw,
                    value: Pw,
                    maskInputOptions: jw,
                    maskInputFn: pw
                  }) : Uw && (aw.checked = Uw)
                }
                if ("option" === nw && (ww.selected && !jw.select ? aw.selected = !0 : delete aw.selected), "dialog" === nw && ww.open) {
                  try {
                    aw.rr_open_mode = ww.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ww) {
                    aw.rr_open_mode = "modal", aw.ph_rr_could_not_detect_modal = !0
                  }
                  sw.add("rr_open_mode")
                }
                if ("canvas" === nw && ew && !(null == hw ? void 0 : hw())) try {
                  if ("2d" === ww.__context)(function(ww) {
                    const Pw = ww.getContext("2d");
                    if (!Pw) return !0;
                    for (let Uw = 0; ww.width > Uw; Uw += 50)
                      for (let Fw = 0; ww.height > Fw; Fw += 50) {
                        const Dw = Pw.getImageData,
                          uw = dP in Dw ? Dw[dP] : Dw;
                        let jw;
                        try {
                          jw = uw.call(Pw, Uw, Fw, Math.min(50, ww.width - Uw), Math.min(50, ww.height - Fw))
                        } catch (ww) {
                          return !1
                        }
                        if (new Uint32Array(jw.data.buffer).some((ww => 0 !== ww))) return !1
                      }
                    return !0
                  })(ww) || (aw.rr_dataURL = ww.toDataURL(Kw.type, Kw.quality));
                  else if (!("__context" in ww)) {
                    const Pw = ww.toDataURL(Kw.type, Kw.quality),
                      Fw = Uw.createElement("canvas");
                    Fw.width = ww.width, Fw.height = ww.height, Pw !== Fw.toDataURL(Kw.type, Kw.quality) && (aw.rr_dataURL = Pw)
                  }
                } catch (ww) {
                  "SecurityError" === (null == (lw = ww) ? void 0 : lw.name) ? GP || (GP = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", lw)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", lw)
                }
                let dw, Hw = !1;
                if ("img" === nw && tw) {
                  zP || (zP = Uw.createElement("canvas"), YP = zP.getContext("2d"));
                  const Pw = ww,
                    Fw = Pw.currentSrc || Pw.getAttribute("src") || "<unknown-src>",
                    Dw = Pw.crossOrigin,
                    uw = (Pw, Uw) => Hw ? lP({
                      element: ww,
                      name: Pw,
                      value: Uw,
                      maskAllElementAttributes: ow,
                      maskAttributeFn: Lw
                    }) : Uw,
                    jw = () => {
                      XP(Pw, "load", jw);
                      try {
                        zP.width = Pw.naturalWidth, zP.height = Pw.naturalHeight, YP.drawImage(Pw, 0, 0);
                        const ww = zP.toDataURL(Kw.type, Kw.quality);
                        aw.rr_dataURL = uw("rr_dataURL", ww)
                      } catch (ww) {
                        if ("anonymous" !== Pw.crossOrigin) return Pw.crossOrigin = "anonymous", void(Pw.complete && 0 !== Pw.naturalWidth ? jw() : Pw.addEventListener("load", jw));
                        console.warn(`Cannot inline img src=${Fw}! Error: ${ww}`)
                      }
                      "anonymous" === Pw.crossOrigin && (Dw ? aw.crossOrigin = uw("crossOrigin", Dw) : Pw.removeAttribute("crossorigin"))
                    };
                  Pw.complete && 0 !== Pw.naturalWidth ? jw() : Pw.addEventListener("load", jw)
                }
                if ("audio" === nw || "video" === nw) {
                  const Pw = aw;
                  Pw.rr_mediaState = ww.paused ? "paused" : "played", sw.add("rr_mediaState"), Pw.rr_mediaCurrentTime = ww.currentTime, Pw.rr_mediaPlaybackRate = ww.playbackRate, Pw.rr_mediaMuted = ww.muted, Pw.rr_mediaLoop = ww.loop, Pw.rr_mediaVolume = ww.volume
                }
                if (Zw || (ww.scrollLeft && (aw.rr_scrollLeft = ww.scrollLeft), ww.scrollTop && (aw.rr_scrollTop = ww.scrollTop)), Ww) {
                  var qw, mw, fw;
                  const {
                    width: Pw,
                    height: Fw,
                    left: Dw,
                    top: uw
                  } = ww.getBoundingClientRect(), jw = null === (qw = Uw.defaultView) || void 0 === qw ? void 0 : qw.getComputedStyle(ww);
                  aw = {
                    class: aw.class,
                    rr_width: `${Pw}px`,
                    rr_height: `${Fw}px`,
                    rr_left: `${Math.floor(Dw+((null===(mw=Uw.defaultView)||void 0===mw?void 0:mw.scrollX)||0))}px`,
                    rr_top: `${Math.floor(uw+((null===(fw=Uw.defaultView)||void 0===fw?void 0:fw.scrollY)||0))}px`
                  }, sw.add("rr_width"), sw.add("rr_height"), sw.add("rr_left"), sw.add("rr_top"), jw && (aw.rr_position = jw.position || "static", sw.add("rr_position"), jw.transform && "none" !== jw.transform && (aw.rr_transform = jw.transform, sw.add("rr_transform")), jw.display && jw.display.startsWith("inline") && (aw.rr_display = jw.display, sw.add("rr_display")))
                }
                if ("iframe" !== nw || Ew(aw.src) || (ww.contentDocument || (aw.rr_src = aw.src), delete aw.src), ow || Lw)
                  for (const [Qw, Mw] of Object.entries(aw)) "string" != typeof Mw && null !== Mw || (aw[Qw] = lP({
                    element: ww,
                    name: Qw,
                    value: Mw,
                    maskAllElementAttributes: ow,
                    maskAttributeFn: Lw,
                    isGenerated: sw.has(Qw)
                  }));
                Hw = !0;
                try {
                  customElements.get(nw) && (dw = !0)
                } catch (ww) {}
                return {
                  type: Qw.Element,
                  tagName: nw,
                  attributes: aw,
                  childNodes: [],
                  isSVG: (Bw = ww, Boolean("svg" === Bw.tagName || Bw.ownerSVGElement) || void 0),
                  needBlock: Ww,
                  rootId: gw,
                  isCustom: dw
                };
                var Bw
              }(ww, {
                doc: Uw,
                blockClass: Dw,
                blockSelector: uw,
                inlineStylesheet: pw,
                maskInputOptions: ow,
                maskInputFn: Kw,
                maskAllElementAttributes: tw,
                maskAttributeFn: ew,
                dataURLOptions: hw,
                inlineImages: Ew,
                recordCanvas: Zw,
                canvasMaskingConfigured: gw,
                keepIframeSrcFn: Ww,
                newlyAddedElement: nw,
                rootId: sw
              });
            case ww.TEXT_NODE:
              return function(ww, Pw) {
                const {
                  needsMask: Uw,
                  maskTextFn: Fw,
                  rootId: Dw
                } = Pw, uw = Mw.parentNode(ww), jw = uw && uw.tagName;
                let pw = Mw.textContent(ww);
                const ow = "STYLE" === jw || void 0,
                  Lw = "SCRIPT" === jw || void 0;
                if (ow && pw) {
                  try {
                    var Kw;
                    if (ww.nextSibling || ww.previousSibling);
                    else if (wP(uw.sheet));
                    else if (null === (Kw = uw.sheet) || void 0 === Kw ? void 0 : Kw.cssRules) {
                      const ww = eP(uw.sheet);
                      ww && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ww) && (pw = ww)
                    }
                  } catch (Pw) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Pw}`, ww)
                  }
                  pw = BP(pw, OP(Pw.doc))
                }
                return Lw && (pw = "SCRIPT_PLACEHOLDER"), !ow && !Lw && pw && Uw && (pw = Fw ? Fw(pw, Mw.parentElement(ww)) : pw.replace(/[\S]/g, "*")), {
                  type: Qw.Text,
                  textContent: pw || "",
                  isStyle: ow,
                  rootId: Dw
                }
              }(ww, {
                doc: Uw,
                needsMask: jw,
                maskTextFn: Lw,
                rootId: sw
              });
            case ww.CDATA_SECTION_NODE:
              return {
                type: Qw.CDATA, textContent: "", rootId: sw
              };
            case ww.COMMENT_NODE:
              return {
                type: Qw.Comment, textContent: Mw.textContent(ww) || "", rootId: sw
              };
            default:
              return !1
          }
        }(ww, {
          doc: Uw,
          mirror: Fw,
          blockClass: Dw,
          blockSelector: uw,
          needsMask: Yw,
          inlineStylesheet: Lw,
          maskInputOptions: Kw,
          maskTextFn: tw,
          maskInputFn: ew,
          maskAllElementAttributes: hw,
          maskAttributeFn: Ew,
          dataURLOptions: gw,
          inlineImages: Ww,
          recordCanvas: nw,
          canvasMaskingConfigured: sw,
          keepIframeSrcFn: mw,
          newlyAddedElement: fw
        });
        if (!kw) return console.warn(ww, "not serialized"), null;
        let xw;
        xw = Fw.hasNode(ww) ? Fw.getId(ww) : function(ww, Pw) {
          if (Pw.comment && ww.type === Qw.Comment) return !0;
          if (ww.type === Qw.Element) {
            if (Pw.script && ("script" === ww.tagName || "link" === ww.tagName && ("preload" === ww.attributes.rel && "script" === ww.attributes.as || "modulepreload" === ww.attributes.rel) || "link" === ww.tagName && "prefetch" === ww.attributes.rel && "string" == typeof ww.attributes.href && "js" === function(ww) {
                var Pw;
                let Uw;
                try {
                  Uw = new URL(ww, window.location.href)
                } catch (ww) {
                  return null
                }
                const Fw = Uw.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Pw = null == Fw ? void 0 : Fw[1]) && void 0 !== Pw ? Pw : null
              }(ww.attributes.href))) return !0;
            if (Pw.headFavicon && ("link" === ww.tagName && "shortcut icon" === ww.attributes.rel || "meta" === ww.tagName && (wU(ww.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === wU(ww.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(wU(ww.attributes.rel))))) return !0;
            if ("meta" === ww.tagName) {
              if (Pw.headMetaDescKeywords && wU(ww.attributes.name).match(/^description|keywords$/)) return !0;
              if (Pw.headMetaSocial && (wU(ww.attributes.property).match(/^(og|twitter|fb):/) || wU(ww.attributes.name).match(/^(og|twitter):/) || "pinterest" === wU(ww.attributes.name))) return !0;
              if (Pw.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(wU(ww.attributes.name))) return !0;
              if (Pw.headMetaHttpEquiv && void 0 !== ww.attributes["http-equiv"]) return !0;
              if (Pw.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(wU(ww.attributes.name)) || wU(ww.attributes.property).match(/^article:/) || wU(ww.attributes.property).match(/^product:/))) return !0;
              if (Pw.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(wU(ww.attributes.name))) return !0
            }
          }
          return !1
        }(kw, Zw) || !Sw && kw.type === Qw.Text && !kw.isStyle && !kw.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : xP();
        const vw = Object.assign(kw, {
          id: xw
        });
        if (Fw.add(ww, vw), -2 === xw) return null;
        aw && aw(ww);
        let Cw = !ow;
        if (vw.type === Qw.Element) {
          Cw = Cw && !vw.needBlock, delete vw.needBlock;
          const Pw = Mw.shadowRoot(ww);
          Pw && oP(Pw) && (vw.isShadowHost = !0)
        }
        if ((vw.type === Qw.Document || vw.type === Qw.Element) && Cw) {
          Zw.headWhitespace && vw.type === Qw.Element && "head" === vw.tagName && (Sw = !1);
          const Pw = {
            doc: Uw,
            mirror: Fw,
            blockClass: Dw,
            blockSelector: uw,
            needsMask: Yw,
            maskTextClass: jw,
            maskTextSelector: pw,
            skipChild: ow,
            inlineStylesheet: Lw,
            maskInputOptions: Kw,
            maskTextFn: tw,
            maskInputFn: ew,
            maskAllElementAttributes: hw,
            maskAttributeFn: Ew,
            slimDOMOptions: Zw,
            dataURLOptions: gw,
            inlineImages: Ww,
            recordCanvas: nw,
            canvasMaskingConfigured: sw,
            preserveWhiteSpace: Sw,
            onSerialize: aw,
            onIframeLoad: Aw,
            iframeLoadTimeout: lw,
            onIframeListenerRegistered: dw,
            onStylesheetLoad: Hw,
            stylesheetLoadTimeout: qw,
            keepIframeSrcFn: mw,
            depth: Bw + 1,
            maxDepth: zw
          };
          if (vw.type === Qw.Element && "textarea" === vw.tagName && void 0 !== vw.attributes.value);
          else
            for (const Uw of Array.from(Mw.childNodes(ww))) {
              const ww = FU(Uw, Pw);
              ww && vw.childNodes.push(ww)
            }
          let fw = null;
          if (jP(ww) && (fw = Mw.shadowRoot(ww)))
            for (const ww of Array.from(Mw.childNodes(fw))) {
              const Uw = FU(ww, Pw);
              Uw && (oP(fw) && (Uw.isShadow = !0), vw.childNodes.push(Uw))
            }
        }
        const Ow = Mw.parentNode(ww);
        if (Ow && pP(Ow) && oP(Ow) && (vw.isShadow = !0), vw.type === Qw.Element && "iframe" === vw.tagName) {
          const Pw = function(ww, Pw, Uw) {
            const Fw = () => {},
              Dw = ww.contentWindow;
            if (!Dw) return Fw;
            let uw;
            try {
              uw = Dw.document.readyState
            } catch (ww) {
              return Fw
            }
            const jw = () => Pw();
            if ("complete" !== uw) {
              let Fw = !1,
                Dw = null;
              const uw = () => {
                  Fw || (Fw = !0, null !== Dw && (clearTimeout(Dw), Dw = null), XP(ww, "load", pw), ww.addEventListener("load", jw), Pw())
                },
                pw = () => uw();
              return Dw = setTimeout(uw, Uw), ww.addEventListener("load", pw), () => {
                null !== Dw && (clearTimeout(Dw), Dw = null), Fw ? XP(ww, "load", jw) : (Fw = !0, XP(ww, "load", pw))
              }
            }
            const pw = "about:blank";
            let ow;
            try {
              ow = Dw.location.href
            } catch (ww) {
              return Fw
            }
            if (ow !== pw || ww.src === pw || "" === ww.src) {
              const Uw = setTimeout(Pw, 0);
              return ww.addEventListener("load", jw), () => {
                clearTimeout(Uw), XP(ww, "load", jw)
              }
            }
            return ww.addEventListener("load", jw), () => {
              XP(ww, "load", jw)
            }
          }(ww, (() => {
            const Pw = ww.contentDocument;
            if (Pw && Aw) {
              const Uw = FU(Pw, {
                doc: Pw,
                mirror: Fw,
                blockClass: Dw,
                blockSelector: uw,
                needsMask: Yw,
                maskTextClass: jw,
                maskTextSelector: pw,
                skipChild: !1,
                inlineStylesheet: Lw,
                maskInputOptions: Kw,
                maskTextFn: tw,
                maskInputFn: ew,
                maskAllElementAttributes: hw,
                maskAttributeFn: Ew,
                slimDOMOptions: Zw,
                dataURLOptions: gw,
                inlineImages: Ww,
                recordCanvas: nw,
                canvasMaskingConfigured: sw,
                preserveWhiteSpace: Sw,
                onSerialize: aw,
                onIframeLoad: Aw,
                iframeLoadTimeout: lw,
                onIframeListenerRegistered: dw,
                onStylesheetLoad: Hw,
                stylesheetLoadTimeout: qw,
                keepIframeSrcFn: mw,
                depth: Bw + 1,
                maxDepth: zw
              });
              Uw && Aw(ww, Uw)
            }
          }), lw);
          null == dw || dw(ww, Pw)
        }
        return vw.type === Qw.Element && "link" === vw.tagName && VP(vw.attributes.rel) && function(Pw, ow, Qw) {
          if (NP.has(Pw)) return;
          let dw;
          try {
            dw = Pw.sheet
          } catch (ww) {
            return
          }
          if (dw) return;
          const Mw = new AbortController;
          let fw = !1;
          const iw = () => {
              if (!fw) {
                fw = !0;
                try {
                  (() => {
                    if (Hw) {
                      const Pw = FU(ww, {
                        doc: Uw,
                        mirror: Fw,
                        blockClass: Dw,
                        blockSelector: uw,
                        needsMask: Yw,
                        maskTextClass: jw,
                        maskTextSelector: pw,
                        skipChild: !1,
                        inlineStylesheet: Lw,
                        maskInputOptions: Kw,
                        maskTextFn: tw,
                        maskInputFn: ew,
                        maskAllElementAttributes: hw,
                        maskAttributeFn: Ew,
                        slimDOMOptions: Zw,
                        dataURLOptions: gw,
                        inlineImages: Ww,
                        recordCanvas: nw,
                        canvasMaskingConfigured: sw,
                        preserveWhiteSpace: Sw,
                        onSerialize: aw,
                        onIframeLoad: Aw,
                        iframeLoadTimeout: lw,
                        onStylesheetLoad: Hw,
                        stylesheetLoadTimeout: qw,
                        keepIframeSrcFn: mw,
                        depth: Bw,
                        maxDepth: zw
                      });
                      Pw && Hw(ww, Pw)
                    }
                  })()
                } finally {
                  NP.delete(Pw), Mw.abort()
                }
              }
            },
            kw = setTimeout(iw, Qw);
          Mw.signal.addEventListener("abort", (() => clearTimeout(kw)), {
            once: !0
          }), Pw.addEventListener("load", iw, {
            signal: Mw.signal,
            once: !0
          }), NP.set(Pw, Mw)
        }(ww, 0, qw), vw
      }

      function DU(ww) {
        return !0 === ww || "all" === ww ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === ww,
          headMetaDescKeywords: "all" === ww,
          headTitleMutations: "all" === ww
        } : !1 === ww ? {} : ww
      }
      var uU = class ww {
        constructor() {
          uP(this, "parentElement", null), uP(this, "parentNode", null), uP(this, "ownerDocument", void 0), uP(this, "firstChild", null), uP(this, "lastChild", null), uP(this, "previousSibling", null), uP(this, "nextSibling", null), uP(this, "ELEMENT_NODE", 1), uP(this, "TEXT_NODE", 3), uP(this, "nodeType", void 0), uP(this, "nodeName", void 0), uP(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ww = [];
          let Pw = this.firstChild;
          for (; Pw;) ww.push(Pw), Pw = Pw.nextSibling;
          return ww
        }
        contains(Pw) {
          if (!(Pw instanceof ww)) return !1;
          if (Pw.ownerDocument !== this.ownerDocument) return !1;
          if (Pw === this) return !0;
          for (; Pw.parentNode;) {
            if (Pw.parentNode === this) return !0;
            Pw = Pw.parentNode
          }
          return !1
        }
        appendChild(ww) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ww, Pw) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ww) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function jU(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Fw = {
          capture: !0,
          passive: !0
        };
        return Uw.addEventListener(ww, Pw, Fw), () => pU(Uw, ww, Pw, Fw)
      }

      function pU(ww, Pw, Uw, Fw) {
        oU((() => {
          const Dw = ww.removeEventListener;
          "function" == typeof Dw && (void 0 !== Fw ? Dw.call(ww, Pw, Uw, Fw) : Dw.call(ww, Pw, Uw))
        }))
      }

      function oU(ww) {
        try {
          ww()
        } catch (ww) {
          if (!(ww instanceof DOMException && "SecurityError" === ww.name)) throw ww
        }
      }

      function LU(ww) {
        ww.forEach((ww => {
          if ("function" == typeof ww) try {
            ww()
          } catch (ww) {}
        }))
      }
      var KU = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        tU = {
          map: {},
          getId: () => (console.warn(KU), -1),
          Qy: () => (console.warn(KU), null),
          removeNodeFromMap() {
            console.warn(KU)
          },
          has: () => (console.warn(KU), !1),
          reset() {
            console.warn(KU)
          }
        };

      function eU(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Fw = null,
          Dw = 0;
        return function() {
          for (var uw = arguments.length, jw = new Array(uw), pw = 0; pw < uw; pw++) jw[pw] = arguments[pw];
          const ow = Date.now();
          Dw || !1 !== Uw.leading || (Dw = ow);
          const Lw = Pw - (ow - Dw),
            Kw = this;
          0 >= Lw || Lw > Pw ? (Fw && (clearTimeout(Fw), Fw = null), Dw = ow, ww.apply(Kw, jw)) : Fw || !1 === Uw.trailing || (Fw = setTimeout((() => {
            Dw = !1 === Uw.leading ? 0 : Date.now(), Fw = null, ww.apply(Kw, jw)
          }), Lw))
        }
      }

      function QU(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const uw = Dw.Object.getOwnPropertyDescriptor(ww, Pw),
          jw = () => QU(ww, Pw, uw || {}, !0);
        if (Fw) return Dw.Object.defineProperty(ww, Pw, Uw), jw;
        const pw = function(ww) {
          let Pw = "function" == typeof ww.setTimeout ? ww.setTimeout : void 0;
          try {
            var Uw, Fw;
            const Dw = null === (Uw = ww.Zone) || void 0 === Uw || null === (Fw = Uw.__symbol__) || void 0 === Fw ? void 0 : Fw.call(Uw, "setTimeout"),
              uw = Dw ? ww[Dw] : void 0;
            "function" == typeof uw && (Pw = uw)
          } catch (ww) {}
          if (!Pw) return () => {};
          const Dw = Pw;
          return Pw => {
            try {
              Dw.call(ww, Pw, 0)
            } catch (ww) {}
          }
        }(Dw);
        return Dw.Object.defineProperty(ww, Pw, {
          set(ww) {
            if (pw((() => {
                try {
                  Uw.set.call(this, ww)
                } catch (ww) {}
              })), uw && uw.set) {
              if (uw.get) try {
                uw.get.call(this)
              } catch (ww) {
                return
              }
              uw.set.call(this, ww)
            }
          }
        }), jw
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (tU = new Proxy(tU, {
        get: (ww, Pw, Uw) => ("map" === Pw && console.warn(KU), Reflect.get(ww, Pw, Uw))
      }));
      var hU = Date.now;

      function EU(ww) {
        var Pw, Uw, Fw, Dw;
        const uw = ww.document;
        return {
          left: uw.scrollingElement ? uw.scrollingElement.scrollLeft : void 0 !== ww.pageXOffset ? ww.pageXOffset : uw.documentElement.scrollLeft || (null == uw ? void 0 : uw.body) && (null === (Pw = Mw.parentElement(uw.body)) || void 0 === Pw ? void 0 : Pw.scrollLeft) || (null == uw || null === (Uw = uw.body) || void 0 === Uw ? void 0 : Uw.scrollLeft) || 0,
          top: uw.scrollingElement ? uw.scrollingElement.scrollTop : void 0 !== ww.pageYOffset ? ww.pageYOffset : (null == uw ? void 0 : uw.documentElement.scrollTop) || (null == uw ? void 0 : uw.body) && (null === (Fw = Mw.parentElement(uw.body)) || void 0 === Fw ? void 0 : Fw.scrollTop) || (null == uw || null === (Dw = uw.body) || void 0 === Dw ? void 0 : Dw.scrollTop) || 0
        }
      }

      function ZU() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function gU() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function WU(ww) {
        return ww ? ww.nodeType === ww.ELEMENT_NODE ? ww : Mw.parentElement(ww) : null
      }

      function nU(ww, Pw, Uw, Fw) {
        if (!ww) return !1;
        const Dw = WU(ww);
        if (!Dw) return !1;
        try {
          if ("string" == typeof Pw) {
            if (Dw.classList.contains(Pw)) return !0;
            if (Fw && null !== Dw.closest("." + Pw)) return !0
          } else if (rP(Dw, Pw, Fw)) return !0
        } catch (ww) {}
        if (Uw) {
          if (Dw.matches(Uw)) return !0;
          if (Fw && null !== Dw.closest(Uw)) return !0
        }
        return !1
      }

      function sU(ww, Pw, Uw) {
        return !("TITLE" !== ww.tagName || !Uw.headTitleMutations) || -2 === Pw.getId(ww)
      }

      function aU(ww, Pw) {
        if (pP(ww)) return !1;
        const Uw = Pw.getId(ww);
        if (!Pw.has(Uw)) return !0;
        const Fw = Mw.parentNode(ww);
        return (!Fw || Fw.nodeType !== ww.DOCUMENT_NODE) && (!Fw || aU(Fw, Pw))
      }

      function AU(ww) {
        return Boolean(ww.changedTouches)
      }

      function lU(ww, Pw) {
        return Boolean("IFRAME" === ww.nodeName && Pw.getMeta(ww))
      }

      function dU(ww, Pw) {
        return Boolean("LINK" === ww.nodeName && ww.nodeType === ww.ELEMENT_NODE && ww.getAttribute && "stylesheet" === ww.getAttribute("rel") && Pw.getMeta(ww))
      }

      function HU(ww) {
        return !!ww && (ww instanceof uU && "shadowRoot" in ww ? Boolean(ww.shadowRoot) : Boolean(Mw.shadowRoot(ww)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (hU = () => (new Date).getTime());
      var qU = class {
        constructor() {
          uP(this, "id", 1), uP(this, "styleIDMap", new WeakMap), uP(this, "idStyleMap", new Map)
        }
        getId(ww) {
          var Pw;
          return null !== (Pw = this.styleIDMap.get(ww)) && void 0 !== Pw ? Pw : -1
        }
        has(ww) {
          return this.styleIDMap.has(ww)
        }
        add(ww, Pw) {
          if (this.has(ww)) return this.getId(ww);
          let Uw;
          return Uw = void 0 === Pw ? this.id++ : Pw, this.styleIDMap.set(ww, Uw), this.idStyleMap.set(Uw, ww), Uw
        }
        getStyle(ww) {
          return this.idStyleMap.get(ww) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function MU(ww) {
        var Pw;
        let Uw = null;
        return "getRootNode" in ww && (null === (Pw = Mw.getRootNode(ww)) || void 0 === Pw ? void 0 : Pw.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Mw.host(Mw.getRootNode(ww)) && (Uw = Mw.host(Mw.getRootNode(ww))), Uw
      }

      function mU(ww) {
        const Pw = ww.ownerDocument;
        if (!Pw) return !1;
        if (Mw.contains(Pw, ww)) return !0;
        const Uw = Mw.isConnected(ww);
        return "boolean" == typeof Uw ? Uw : function(ww) {
          const Pw = ww.ownerDocument;
          if (!Pw) return !1;
          const Uw = function(ww) {
            let Pw, Uw = ww;
            for (; Pw = MU(Uw);) Uw = Pw;
            return Uw
          }(ww);
          return Mw.contains(Pw, Uw)
        }(ww)
      }

      function fU(ww) {
        return "__ln" in ww
      }
      var BU, zU = class {
          constructor() {
            uP(this, "length", 0), uP(this, "head", null), uP(this, "tail", null)
          }
          get(ww) {
            if (ww >= this.length) throw new Error("Position outside of list range");
            let Pw = this.head;
            for (let Uw = 0; ww > Uw; Uw++) Pw = (null == Pw ? void 0 : Pw.next) || null;
            return Pw
          }
          addNode(ww) {
            const Pw = {
              value: ww,
              previous: null,
              next: null
            };
            if (ww.__ln = Pw, ww.previousSibling && fU(ww.previousSibling)) {
              const Uw = ww.previousSibling.__ln.next;
              Pw.next = Uw, Pw.previous = ww.previousSibling.__ln, ww.previousSibling.__ln.next = Pw, Uw && (Uw.previous = Pw)
            } else if (ww.nextSibling && fU(ww.nextSibling) && ww.nextSibling.__ln.previous) {
              const Uw = ww.nextSibling.__ln.previous;
              Pw.previous = Uw, Pw.next = ww.nextSibling.__ln, ww.nextSibling.__ln.previous = Pw, Uw && (Uw.next = Pw)
            } else this.head && (this.head.previous = Pw), Pw.next = this.head, this.head = Pw;
            null === Pw.next && (this.tail = Pw), this.length++
          }
          removeNode(ww) {
            const Pw = ww.__ln;
            this.head && (Pw.previous ? (Pw.previous.next = Pw.next, Pw.next ? Pw.next.previous = Pw.previous : this.tail = Pw.previous) : (this.head = Pw.next, this.head ? this.head.previous = null : this.tail = null), ww.__ln && delete ww.__ln, this.length--)
          }
        },
        YU = (ww, Pw) => `${ww}@${Pw}`,
        SU = class {
          constructor() {
            uP(this, "frozen", !1), uP(this, "locked", !1), uP(this, "texts", []), uP(this, "attributes", []), uP(this, "attributeMap", new WeakMap), uP(this, "generatedAttributes", new WeakMap), uP(this, "removes", []), uP(this, "mapRemoves", new Set), uP(this, "movedMap", {}), uP(this, "addedSet", new Set), uP(this, "movedSet", new Set), uP(this, "droppedSet", new Set), uP(this, "removesSubTreeCache", new Set), uP(this, "mutationCb", void 0), uP(this, "blockClass", void 0), uP(this, "blockSelector", void 0), uP(this, "maskTextClass", void 0), uP(this, "maskTextSelector", void 0), uP(this, "inlineStylesheet", void 0), uP(this, "maskInputOptions", void 0), uP(this, "maskTextFn", void 0), uP(this, "maskInputFn", void 0), uP(this, "maskAllElementAttributes", void 0), uP(this, "maskAttributeFn", void 0), uP(this, "keepIframeSrcFn", void 0), uP(this, "recordCanvas", void 0), uP(this, "canvasMaskingConfigured", void 0), uP(this, "inlineImages", void 0), uP(this, "slimDOMOptions", void 0), uP(this, "dataURLOptions", void 0), uP(this, "doc", void 0), uP(this, "mirror", void 0), uP(this, "iframeManager", void 0), uP(this, "stylesheetManager", void 0), uP(this, "shadowDomManager", void 0), uP(this, "canvasManager", void 0), uP(this, "processedNodeManager", void 0), uP(this, "unattachedDoc", void 0), uP(this, "canvasManagerReleased", !1), uP(this, "processMutations", (ww => {
              ww.forEach(this.processMutation), this.emit()
            })), uP(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ww = mw(),
                Pw = Yw();
              try {
                this.processBufferedMutations()
              } finally {
                Uw = mw() - ww, Fw = Pw, iw > 0 || Sw(Uw, null != Fw ? Fw : fw) || Uw > Tw.slowestBatchMs && (Tw.slowestBatchMs = Uw)
              }
              var Uw, Fw
            })), uP(this, "processBufferedMutations", (() => {
              const ww = [],
                Pw = new Set,
                Uw = new zU,
                Fw = ww => {
                  let Pw = ww,
                    Uw = -2;
                  for (; - 2 === Uw;) Pw = Pw && Pw.nextSibling, Uw = Pw && this.mirror.getId(Pw);
                  return Uw
                };
              let Dw;
              const uw = uw => {
                var jw;
                const pw = Mw.parentNode(uw);
                if (!pw || !mU(uw) || "TEXTAREA" === pw.tagName) return;
                if (this.isBlockedAtEmission(pw)) return;
                const ow = pP(pw) ? this.mirror.getId(MU(uw)) : this.mirror.getId(pw),
                  Lw = Fw(uw);
                if (-1 === ow || -1 === Lw) return Uw.addNode(uw);
                null !== (jw = Dw) && void 0 !== jw || (Dw = {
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
                  onSerialize: ww => {
                    lU(ww, this.mirror) && this.iframeManager.addIframe(ww), dU(ww, this.mirror) && this.stylesheetManager.trackLinkElement(ww), HU(ww) && !nU(ww, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Mw.shadowRoot(ww), this.doc)
                  },
                  onIframeLoad: (ww, Pw) => {
                    this.iframeManager.attachIframe(ww, Pw), this.shadowDomManager.observeAttachShadow(ww)
                  },
                  onIframeListenerRegistered: (ww, Pw) => {
                    this.iframeManager.registerLoadListenerDisposer(ww, Pw)
                  },
                  onStylesheetLoad: (ww, Pw) => {
                    this.stylesheetManager.attachLinkElement(ww, Pw)
                  }
                });
                const Kw = FU(uw, Dw);
                Kw && (ww.push({
                  parentId: ow,
                  nextId: Lw,
                  node: Kw
                }), Pw.add(Kw.id))
              };
              for (const ow of this.mapRemoves) this.mapRemoves.delete(ow), this.mirror.removeNodeFromMap(ow);
              for (const ow of this.movedSet) kU(this.removesSubTreeCache, ow) && !this.movedSet.has(Mw.parentNode(ow)) || uw(ow);
              for (const ow of this.addedSet) xU(this.droppedSet, ow) || kU(this.removesSubTreeCache, ow) ? xU(this.movedSet, ow) ? uw(ow) : this.droppedSet.add(ow) : uw(ow);
              let jw = null;
              for (; Uw.length;) {
                let ww = null;
                if (jw) {
                  const Pw = this.mirror.getId(Mw.parentNode(jw.value)),
                    Uw = Fw(jw.value); - 1 !== Pw && -1 !== Uw && (ww = jw)
                }
                if (!ww) {
                  let Pw = Uw.tail;
                  for (; Pw;) {
                    const Uw = Pw;
                    if (Pw = Pw.previous, Uw) {
                      const Pw = this.mirror.getId(Mw.parentNode(Uw.value));
                      if (-1 === Fw(Uw.value)) continue;
                      if (-1 !== Pw) {
                        ww = Uw;
                        break
                      } {
                        const Pw = Mw.parentNode(Uw.value);
                        if (Pw && Pw.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Fw = Mw.host(Pw);
                          if (-1 !== this.mirror.getId(Fw)) {
                            ww = Uw;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ww) {
                  for (; Uw.head;) Uw.removeNode(Uw.head.value);
                  break
                }
                jw = ww.previous, Uw.removeNode(ww.value), uw(ww.value)
              }
              const pw = {
                texts: this.texts.filter((ww => !this.isBlockedAtEmission(ww.node))).map((ww => {
                  const Pw = ww.node,
                    Uw = Mw.parentNode(Pw);
                  return Uw && "TEXTAREA" === Uw.tagName && this.genTextAreaValueMutation(Uw), {
                    id: this.mirror.getId(Pw),
                    value: ww.value
                  }
                })).filter((ww => !Pw.has(ww.id))).filter((ww => this.mirror.has(ww.id))),
                attributes: this.attributes.filter((ww => !this.isBlockedAtEmission(ww.node))).map((ww => {
                  const {
                    attributes: Pw
                  } = ww;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Pw.style) {
                    const Uw = JSON.stringify(ww.styleDiff),
                      Fw = JSON.stringify(ww._unchangedStyles);
                    Pw.style.length > Uw.length && (Uw + Fw).split("var(").length === Pw.style.split("var(").length && (Pw.style = ww.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Fw, Dw] of Object.entries(Pw))
                      if ("string" == typeof Dw || null === Dw) {
                        var Uw;
                        Pw[Fw] = lP({
                          element: ww.node,
                          name: Fw,
                          value: Dw,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Uw = this.generatedAttributes.get(ww.node)) || void 0 === Uw ? void 0 : Uw.has(Fw)
                        })
                      } return {
                    id: this.mirror.getId(ww.node),
                    attributes: Pw
                  }
                })).filter((ww => !Pw.has(ww.id))).filter((ww => this.mirror.has(ww.id))),
                removes: this.removes,
                adds: ww
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (pw.texts.length || pw.attributes.length || pw.removes.length || pw.adds.length) && this.mutationCb(pw)
            })), uP(this, "bufferBelongsToIframe", (ww => this.doc === ww.contentDocument)), uP(this, "genTextAreaValueMutation", (ww => {
              let Pw = this.attributeMap.get(ww);
              Pw || (Pw = {
                node: ww,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Pw), this.attributeMap.set(ww, Pw));
              const Uw = Array.from(Mw.childNodes(ww), (ww => Mw.textContent(ww) || "")).join("");
              Pw.attributes.value = sP({
                element: ww,
                maskInputOptions: this.maskInputOptions,
                tagName: ww.tagName,
                type: HP(ww),
                value: Uw,
                maskInputFn: this.maskInputFn
              })
            })), uP(this, "processMutation", (ww => {
              if (!sU(ww.target, this.mirror, this.slimDOMOptions)) switch (ww.type) {
                case "characterData": {
                  const Pw = Mw.textContent(ww.target);
                  nU(ww.target, this.blockClass, this.blockSelector, !1) || Pw === ww.oldValue || this.texts.push({
                    value: IP(ww.target, this.maskTextClass, this.maskTextSelector, !0) && Pw ? this.maskTextFn ? this.maskTextFn(Pw, WU(ww.target)) : Pw.replace(/[\S]/g, "*") : Pw,
                    node: ww.target
                  });
                  break
                }
                case "attributes": {
                  var Pw;
                  const Fw = ww.target,
                    Dw = aP(Fw.tagName),
                    uw = ww.attributeName,
                    jw = null !== (Pw = ww.attributeNamespace) && void 0 !== Pw ? Pw : null;
                  let pw = function(ww, Pw, Uw) {
                      if (!Uw) return Pw;
                      const Fw = ww.getAttributeNodeNS(Uw, Pw);
                      if (Fw) return Fw.name;
                      if ("http://www.w3.org/1999/xlink" === Uw) return `xlink:${Pw}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Uw) return `xml:${Pw}`;
                      if ("http://www.w3.org/2000/xmlns/" === Uw) return "xmlns" === Pw ? Pw : `xmlns:${Pw}`;
                      const Dw = ww.lookupPrefix(Uw);
                      return Dw ? `${Dw}:${Pw}` : Pw
                    }(Fw, uw, jw),
                    ow = jw ? Fw.getAttributeNS(jw, uw) : ww.target.getAttribute(uw);
                  if ("value" === pw) {
                    const ww = Fw,
                      Pw = HP(ww);
                    ow = sP({
                      element: ww,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Fw.tagName,
                      type: Pw,
                      value: ow,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (nU(ww.target, this.blockClass, this.blockSelector, !1) || ow === ww.oldValue) return;
                  let Lw = this.attributeMap.get(ww.target);
                  const Kw = "iframe" === Dw && "src" === pw;
                  if (Kw && !this.keepIframeSrcFn(ow) && Fw.contentDocument) return;
                  if ("type" === pw && "input" === Dw && "password" === (ww.oldValue || "").toLowerCase() && Fw.setAttribute("data-rr-is-password", "true"), !JP(Dw, pw)) {
                    var Uw;
                    Lw || (Lw = {
                      node: ww.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Lw), this.attributeMap.set(ww.target, Lw));
                    const Pw = TP(this.doc, Dw, aP(pw), ow, Fw, this.dataURLOptions);
                    if (Kw && !this.keepIframeSrcFn(ow) && (pw = "rr_src"), Lw.attributes[pw] = Pw, null === (Uw = this.generatedAttributes.get(ww.target)) || void 0 === Uw || Uw.delete(pw), "style" === pw) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ww) {
                        this.unattachedDoc = this.doc
                      }
                      const Pw = this.unattachedDoc.createElement("span"),
                        Uw = Fw.style;
                      ww.oldValue && (Pw.style.cssText = ww.oldValue);
                      for (const ww of Array.from(Uw)) {
                        const Fw = Uw.getPropertyValue(ww),
                          Dw = Uw.getPropertyPriority(ww);
                        Fw !== Pw.style.getPropertyValue(ww) || Dw !== Pw.style.getPropertyPriority(ww) ? Lw.styleDiff[ww] = "" === Dw ? Fw : [Fw, Dw] : Lw._unchangedStyles[ww] = [Fw, Dw]
                      }
                      for (const ww of Array.from(Pw.style)) "" === Uw.getPropertyValue(ww) && (Lw.styleDiff[ww] = !1)
                    } else if ("open" === pw && "dialog" === Dw) {
                      Lw.attributes.rr_open_mode = Fw.matches("dialog:modal") ? "modal" : "non-modal";
                      let Pw = this.generatedAttributes.get(ww.target);
                      Pw || (Pw = new Set, this.generatedAttributes.set(ww.target, Pw)), Pw.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (nU(ww.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ww.target.tagName) return void this.genTextAreaValueMutation(ww.target);
                  ww.addedNodes.forEach((Pw => this.genAdds(Pw, ww.target))), ww.removedNodes.forEach((Pw => {
                    const Uw = this.mirror.getId(Pw),
                      Fw = pP(ww.target) ? this.mirror.getId(Mw.host(ww.target)) : this.mirror.getId(ww.target);
                    nU(ww.target, this.blockClass, this.blockSelector, !1) || sU(Pw, this.mirror, this.slimDOMOptions) || ! function(ww, Pw) {
                      return -1 !== Pw.getId(ww)
                    }(Pw, this.mirror) || (this.addedSet.has(Pw) ? (iU(this.addedSet, Pw), this.droppedSet.add(Pw)) : this.addedSet.has(ww.target) && -1 === Uw || aU(ww.target, this.mirror) || (this.movedSet.has(Pw) && this.movedMap[YU(Uw, Fw)] ? iU(this.movedSet, Pw) : (this.removes.push({
                      parentId: Fw,
                      id: Uw,
                      isShadow: !(!pP(ww.target) || !oP(ww.target)) || void 0
                    }), function(ww, Pw) {
                      const Uw = [ww];
                      for (; Uw.length;) {
                        const ww = Uw.pop();
                        Pw.has(ww) || (Pw.add(ww), Mw.childNodes(ww).forEach((ww => Uw.push(ww))))
                      }
                    }(Pw, this.removesSubTreeCache))), this.mapRemoves.add(Pw))
                  }))
              }
            })), uP(this, "genAdds", ((ww, Pw) => {
              if (!this.processedNodeManager.inOtherBuffer(ww, this)) {
                if (this.addedSet.has(ww)) return this.addedSet.delete(ww), void this.addedSet.add(ww);
                if (!this.movedSet.has(ww)) {
                  if (this.mirror.hasNode(ww)) {
                    if (sU(ww, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ww);
                    let Uw = null;
                    Pw && this.mirror.hasNode(Pw) && (Uw = this.mirror.getId(Pw)), Uw && -1 !== Uw && (this.movedMap[YU(this.mirror.getId(ww), Uw)] = !0)
                  } else this.addedSet.add(ww), this.droppedSet.delete(ww);
                  if (!nU(ww, this.blockClass, this.blockSelector, !1)) {
                    if (ww.nodeType === ww.TEXT_NODE) return;
                    const Pw = Mw.childNodes(ww);
                    for (let ww = 0, Uw = Pw.length; Uw > ww; ww++) {
                      const Uw = Pw[ww];
                      Uw && this.genAdds(Uw)
                    }
                    if (HU(ww)) {
                      const Pw = Mw.childNodes(Mw.shadowRoot(ww));
                      for (let Uw = 0, Fw = Pw.length; Fw > Uw; Uw++) {
                        const Fw = Pw[Uw];
                        Fw && (this.processedNodeManager.add(Fw, this), this.genAdds(Fw, ww))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ww) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Pw => {
              this[Pw] = ww[Pw]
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
            for (const ww of this.mapRemoves) this.mapRemoves.delete(ww), this.mirror.removeNodeFromMap(ww)
          }
          isBlockedAtEmission(ww) {
            const Pw = this.blockClass,
              Uw = Pw && "string" != typeof Pw && (Pw.global || Pw.sticky) ? new RegExp(Pw) : null;
            for (; ww;) {
              if (Uw && (Uw.lastIndex = 0), nU(ww, Uw || Pw, this.blockSelector, !0)) return !0;
              const Fw = "getRootNode" in ww ? Mw.getRootNode(ww) : null;
              ww = (null == Fw ? void 0 : Fw.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Mw.host(Fw) : null
            }
            return !1
          }
        };

      function iU(ww, Pw) {
        const Uw = [Pw];
        for (; Uw.length;) {
          const Pw = Uw.pop();
          if (ww.delete(Pw), Pw.nodeType === Pw.TEXT_NODE) continue;
          const Fw = Mw.childNodes(Pw);
          for (let ww = 0, Dw = Fw.length; Dw > ww; ww++) {
            const Pw = Fw[ww];
            Pw && Uw.push(Pw)
          }
        }
      }

      function kU(ww, Pw, Uw) {
        return 0 !== ww.size && function(ww, Pw) {
          const Uw = Mw.parentNode(Pw);
          return !!Uw && ww.has(Uw)
        }(ww, Pw)
      }

      function xU(ww, Pw) {
        if (0 === ww.size) return !1;
        let Uw = Mw.parentNode(Pw);
        for (; Uw;) {
          if (ww.has(Uw)) return !0;
          Uw = Mw.parentNode(Uw)
        }
        return !1
      }
      var GU = function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return BU ? function() {
            try {
              return ww(...arguments)
            } catch (ww) {
              if (BU && !0 === BU(ww, Pw)) return;
              throw ww
            }
          } : ww
        },
        vU = [];

      function CU(ww) {
        try {
          if ("composedPath" in ww) {
            const Pw = ww.composedPath();
            if (Pw.length) return Pw[0]
          } else if ("path" in ww && ww.path.length) return ww.path[0]
        } catch (ww) {}
        return ww && ww.target
      }

      function yU(ww, Pw) {
        const Uw = new SU;
        let Fw;
        Uw.init(ww);
        try {
          Fw = new(Hw())(GU(Uw.processMutations.bind(Uw)));
          const Dw = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ww.attributeFilter && ww.attributeFilter.length > 0 && (Dw.attributeFilter = ww.attributeFilter), Fw.observe(Pw, Dw), vU.push(Uw), {
            observer: Fw,
            buffer: Uw
          }
        } catch (ww) {
          try {
            null == Fw || Fw.disconnect(), Uw.destroy(), Uw.reset()
          } catch (ww) {}
          throw ww
        }
      }

      function RU(ww) {
        let {
          scrollCb: Pw,
          doc: Uw,
          mirror: Fw,
          blockClass: Dw,
          blockSelector: uw,
          sampling: jw
        } = ww;
        const pw = new Map,
          ow = ww => {
            const jw = CU(ww);
            if (!jw || nU(jw, Dw, uw, !0)) return;
            const ow = Fw.getId(jw);
            let Lw, Kw;
            if (jw === Uw && Uw.defaultView) {
              const ww = EU(Uw.defaultView);
              Lw = ww.left, Kw = ww.top
            } else Lw = jw.scrollLeft, Kw = jw.scrollTop;
            const tw = `${Lw},${Kw}`;
            pw.get(ow) !== tw && (pw.set(ow, tw), Pw({
              id: ow,
              x: Lw,
              y: Kw
            }))
          },
          Lw = [jU("scroll", GU(eU(GU((ww => ow(ww))), jw.scroll || 100)), Uw)];
        return "onscrollend" in Uw && Lw.push(jU("scrollend", GU(ow), Uw)), () => Lw.forEach((ww => ww()))
      }

      function OU(ww, Pw) {
        for (let Uw = vU.length - 1; Uw >= 0; Uw--) {
          const Fw = vU[Uw];
          if (!Fw) continue;
          let Dw = Fw.bufferBelongsToIframe(ww);
          !Dw && Pw && Pw.has(Fw.bufferDoc()) && (Dw = !0), Dw && (Fw.reset(), vU.splice(Uw, 1))
        }
      }
      var cU = ["INPUT", "TEXTAREA", "SELECT"],
        TU = new WeakMap;

      function JU(ww) {
        return function ww(Pw, Uw) {
          if (NU("CSSGroupingRule") && Pw.parentRule instanceof CSSGroupingRule || NU("CSSMediaRule") && Pw.parentRule instanceof CSSMediaRule || NU("CSSSupportsRule") && Pw.parentRule instanceof CSSSupportsRule || NU("CSSConditionRule") && Pw.parentRule instanceof CSSConditionRule) {
            const Fw = Array.from(Pw.parentRule.cssRules).indexOf(Pw);
            return Uw.unshift(Fw), ww(Pw.parentRule, Uw)
          }
          if (Pw.parentStyleSheet) {
            const ww = Array.from(Pw.parentStyleSheet.cssRules).indexOf(Pw);
            Uw.unshift(ww)
          }
          return Uw
        }(ww, [])
      }

      function VU(ww, Pw, Uw) {
        let Fw, Dw;
        return ww ? (ww.ownerNode ? Fw = Pw.getId(ww.ownerNode) : Dw = Uw.getId(ww), {
          styleId: Dw,
          id: Fw
        }) : {}
      }

      function rU(ww, Pw) {
        let {
          mirror: Uw,
          stylesheetManager: Fw
        } = ww;
        var Dw, uw;
        let jw = null;
        jw = Uw.getId("#document" === Pw.nodeName ? Pw : Mw.host(Pw));
        const pw = "#document" === Pw.nodeName ? null === (Dw = Pw.defaultView) || void 0 === Dw ? void 0 : Dw.Document : null === (uw = Pw.ownerDocument) || void 0 === uw || null === (uw = uw.defaultView) || void 0 === uw ? void 0 : uw.ShadowRoot,
          ow = (null == pw ? void 0 : pw.prototype) ? Object.getOwnPropertyDescriptor(null == pw ? void 0 : pw.prototype, "adoptedStyleSheets") : void 0;
        return null !== jw && -1 !== jw && pw && ow ? (Object.defineProperty(Pw, "adoptedStyleSheets", {
          configurable: ow.configurable,
          enumerable: ow.enumerable,
          get() {
            var ww;
            return null === (ww = ow.get) || void 0 === ww ? void 0 : ww.call(this)
          },
          set(ww) {
            let Pw;
            try {
              var Uw;
              Pw = null === (Uw = ow.set) || void 0 === Uw ? void 0 : Uw.call(this, ww)
            } catch (ww) {
              if (ww && "object" == typeof ww && "NotAllowedError" === ww.name) return;
              throw ww
            }
            if (null !== jw && -1 !== jw) try {
              Fw.adoptStyleSheets(ww, jw)
            } catch (ww) {}
            return Pw
          }
        }), GU((() => {
          Object.defineProperty(Pw, "adoptedStyleSheets", {
            configurable: ow.configurable,
            enumerable: ow.enumerable,
            get: ow.get,
            set: ow.set
          })
        }))) : () => {}
      }
      var IU = new Set;

      function XU(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Uw = ww.doc.defaultView;
        if (!Uw) return () => {};
        let Dw, uw;
        ! function(ww, Pw) {
          const {
            mutationCb: Uw,
            mousemoveCb: Fw,
            mouseInteractionCb: Dw,
            scrollCb: uw,
            viewportResizeCb: jw,
            inputCb: pw,
            mediaInteractionCb: ow,
            styleSheetRuleCb: Lw,
            styleDeclarationCb: Kw,
            canvasMutationCb: tw,
            fontCb: ew,
            selectionCb: Qw,
            customElementCb: hw
          } = ww;
          ww.mutationCb = function() {
            Pw.mutation && Pw.mutation(...arguments), Uw(...arguments)
          }, ww.mousemoveCb = function() {
            Pw.mousemove && Pw.mousemove(...arguments), Fw(...arguments)
          }, ww.mouseInteractionCb = function() {
            Pw.mouseInteraction && Pw.mouseInteraction(...arguments), Dw(...arguments)
          }, ww.scrollCb = function() {
            Pw.scroll && Pw.scroll(...arguments), uw(...arguments)
          }, ww.viewportResizeCb = function() {
            Pw.viewportResize && Pw.viewportResize(...arguments), jw(...arguments)
          }, ww.inputCb = function() {
            Pw.input && Pw.input(...arguments), pw(...arguments)
          }, ww.mediaInteractionCb = function() {
            Pw.mediaInteaction && Pw.mediaInteaction(...arguments), ow(...arguments)
          }, ww.styleSheetRuleCb = function() {
            Pw.styleSheetRule && Pw.styleSheetRule(...arguments), Lw(...arguments)
          }, ww.styleDeclarationCb = function() {
            Pw.styleDeclaration && Pw.styleDeclaration(...arguments), Kw(...arguments)
          }, ww.canvasMutationCb = function() {
            Pw.canvasMutation && Pw.canvasMutation(...arguments), tw(...arguments)
          }, ww.fontCb = function() {
            Pw.font && Pw.font(...arguments), ew(...arguments)
          }, ww.selectionCb = function() {
            Pw.selection && Pw.selection(...arguments), Qw(...arguments)
          }, ww.customElementCb = function() {
            Pw.customElement && Pw.customElement(...arguments), hw(...arguments)
          }
        }(ww, Pw);
        const jw = [],
          pw = GU((() => {
            try {
              if (uw) try {
                uw.destroy(), uw.reset()
              } finally {
                const ww = vU.indexOf(uw); - 1 !== ww && vU.splice(ww, 1)
              }
              ww.shadowDomManager.resetForDoc(ww.doc), null == Dw || Dw.disconnect()
            } finally {
              LU(jw)
            }
          })),
          tw = (ww, Pw) => {
            const Uw = GU((() => {
              try {
                return Pw()
              } catch (Pw) {
                throw IU.add(ww), Pw
              }
            }))();
            "function" == typeof Uw && jw.push(Uw)
          };
        try {
          if (ww.recordDOM && tw("mutation", (() => {
              const Pw = yU(ww, ww.doc);
              Dw = Pw.observer, uw = Pw.buffer
            })), tw("move", (() => function(ww) {
              let {
                mousemoveCb: Pw,
                sampling: Uw,
                doc: Fw,
                mirror: Dw
              } = ww;
              if (!1 === Uw.mousemove) return () => {};
              const uw = "number" == typeof Uw.mousemove ? Uw.mousemove : 50,
                jw = "number" == typeof Uw.mousemoveCallback ? Uw.mousemoveCallback : 500;
              let pw, Lw = [];
              const Kw = eU(GU((ww => {
                  const Uw = Date.now() - pw;
                  Pw(Lw.map((ww => (ww.timeOffset -= Uw, ww))), ww), Lw = [], pw = null
                })), jw),
                tw = GU(eU(GU((ww => {
                  const Pw = CU(ww),
                    {
                      clientX: Uw,
                      clientY: Fw
                    } = AU(ww) ? ww.changedTouches[0] : ww;
                  pw || (pw = hU()), Lw.push({
                    x: Uw,
                    y: Fw,
                    id: Dw.getId(Pw),
                    timeOffset: hU() - pw
                  }), Kw("undefined" != typeof DragEvent && ww instanceof DragEvent ? ow.Drag : ww instanceof MouseEvent ? ow.MouseMove : ow.TouchMove)
                })), uw, {
                  trailing: !1
                })),
                ew = [jU("mousemove", tw, Fw), jU("touchmove", tw, Fw), jU("drag", tw, Fw)];
              return GU((() => {
                ew.forEach((ww => ww()))
              }))
            }(ww))), tw("mouseInteraction", (() => function(ww) {
              let {
                mouseInteractionCb: Pw,
                doc: Uw,
                mirror: Dw,
                blockClass: uw,
                blockSelector: jw,
                sampling: pw
              } = ww;
              if (!1 === pw.mouseInteraction) return () => {};
              const ow = !0 === pw.mouseInteraction || void 0 === pw.mouseInteraction ? {} : pw.mouseInteraction,
                tw = [];
              let ew = null;
              return Object.keys(Lw).filter((ww => Number.isNaN(Number(ww)) && !ww.endsWith("_Departed") && !1 !== ow[ww])).forEach((ww => {
                let pw = aP(ww);
                const ow = (ww => Uw => {
                  const pw = CU(Uw);
                  if (nU(pw, uw, jw, !0)) return;
                  let ow = null,
                    tw = ww;
                  if ("pointerType" in Uw) {
                    switch (Uw.pointerType) {
                      case "mouse":
                        ow = Kw.Mouse;
                        break;
                      case "touch":
                        ow = Kw.Touch;
                        break;
                      case "pen":
                        ow = Kw.Pen
                    }
                    ow === Kw.Touch && (Lw[ww] === Lw.MouseDown ? tw = "TouchStart" : Lw[ww] === Lw.MouseUp && (tw = "TouchEnd"))
                  } else AU(Uw) && (ow = Kw.Touch);
                  null !== ow ? (ew = ow, (tw.startsWith("Touch") && ow === Kw.Touch || tw.startsWith("Mouse") && ow === Kw.Mouse) && (ow = null)) : Lw[ww] === Lw.Click && (ow = ew, ew = null);
                  const Qw = AU(Uw) ? Uw.changedTouches[0] : Uw;
                  if (!Qw) return;
                  const hw = Dw.getId(pw),
                    {
                      clientX: Ew,
                      clientY: Zw
                    } = Qw;
                  GU(Pw)(Fw({
                    type: Lw[tw],
                    id: hw,
                    x: Ew,
                    y: Zw
                  }, null !== ow && {
                    pointerType: ow
                  }))
                })(ww);
                if (window.PointerEvent) switch (Lw[ww]) {
                  case Lw.MouseDown:
                  case Lw.MouseUp:
                    pw = pw.replace("mouse", "pointer");
                    break;
                  case Lw.TouchStart:
                  case Lw.TouchEnd:
                    return
                }
                tw.push(jU(pw, ow, Uw))
              })), GU((() => {
                tw.forEach((ww => ww()))
              }))
            }(ww))), tw("scroll", (() => RU(ww))), tw("viewportResize", (() => function(ww, Pw) {
              let {
                viewportResizeCb: Uw
              } = ww, {
                win: Fw
              } = Pw, Dw = -1, uw = -1;
              return jU("resize", GU(eU(GU((() => {
                const ww = ZU(),
                  Pw = gU();
                Dw === ww && uw === Pw || (Uw({
                  width: Number(Pw),
                  height: Number(ww)
                }), Dw = ww, uw = Pw)
              })), 200)), Fw)
            }(ww, {
              win: Uw
            }))), tw("input", (() => function(ww) {
              let {
                inputCb: Pw,
                doc: Uw,
                mirror: Dw,
                blockClass: uw,
                blockSelector: jw,
                ignoreClass: pw,
                ignoreSelector: ow,
                maskInputOptions: Lw,
                maskInputFn: Kw,
                sampling: tw,
                userTriggeredOnInput: ew
              } = ww;

              function Qw(ww) {
                let Pw = CU(ww);
                const Fw = ww.isTrusted,
                  Dw = Uw.defaultView;
                if (Pw && Dw && !(Pw instanceof Dw.HTMLElement)) return;
                const tw = Pw && Pw.tagName;
                if (Pw && "OPTION" === tw && (Pw = Mw.parentElement(Pw)), !Pw || !tw || 0 > cU.indexOf(tw) || nU(Pw, uw, jw, !0)) return;
                if (Pw.classList.contains(pw) || ow && Pw.matches(ow)) return;
                let Qw = Pw.value,
                  Ew = !1;
                const Zw = HP(Pw) || "";
                "radio" === Zw || "checkbox" === Zw ? Ew = Pw.checked : (Lw[tw.toLowerCase()] || Lw[Zw]) && (Qw = sP({
                  element: Pw,
                  maskInputOptions: Lw,
                  tagName: tw,
                  type: Zw,
                  value: Qw,
                  maskInputFn: Kw
                })), hw(Pw, ew ? {
                  text: Qw,
                  isChecked: Ew,
                  userTriggered: Fw
                } : {
                  text: Qw,
                  isChecked: Ew
                });
                const gw = Pw.name;
                "radio" === Zw && gw && Ew && Uw.querySelectorAll(`input[type="radio"][name="${gw}"]`).forEach((ww => {
                  if (ww !== Pw) {
                    const Pw = ww.value;
                    hw(ww, ew ? {
                      text: Pw,
                      isChecked: !Ew,
                      userTriggered: !1
                    } : {
                      text: Pw,
                      isChecked: !Ew
                    })
                  }
                }))
              }

              function hw(ww, Uw) {
                const uw = TU.get(ww);
                if (!uw || uw.text !== Uw.text || uw.isChecked !== Uw.isChecked) {
                  TU.set(ww, Uw);
                  const uw = Dw.getId(ww);
                  GU(Pw)(Fw(Fw({}, Uw), {}, {
                    id: uw
                  }))
                }
              }
              const Ew = ("last" === tw.input ? ["change"] : ["input", "change"]).map((ww => jU(ww, GU(Qw), Uw))),
                Zw = Uw.defaultView;
              if (!Zw) return () => {
                Ew.forEach((ww => ww()))
              };
              const gw = Zw.Object.getOwnPropertyDescriptor(Zw.HTMLInputElement.prototype, "value");
              return gw && gw.set && Ew.push(...[
                [Zw.HTMLInputElement.prototype, "value"],
                [Zw.HTMLInputElement.prototype, "checked"],
                [Zw.HTMLSelectElement.prototype, "value"],
                [Zw.HTMLTextAreaElement.prototype, "value"],
                [Zw.HTMLSelectElement.prototype, "selectedIndex"],
                [Zw.HTMLOptionElement.prototype, "selected"]
              ].map((ww => QU(ww[0], ww[1], {
                set() {
                  GU(Qw)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Zw)))), GU((() => {
                LU(Ew)
              }))
            }(ww))), tw("mediaInteraction", (() => function(ww) {
              let {
                mediaInteractionCb: Pw,
                blockClass: Uw,
                blockSelector: Fw,
                mirror: Dw,
                sampling: uw,
                doc: jw
              } = ww;
              const pw = GU((ww => eU(GU((uw => {
                  const jw = CU(uw);
                  if (!jw || nU(jw, Uw, Fw, !0)) return;
                  const {
                    currentTime: pw,
                    volume: ow,
                    muted: Lw,
                    playbackRate: Kw,
                    loop: tw
                  } = jw;
                  Pw({
                    type: ww,
                    id: Dw.getId(jw),
                    currentTime: pw,
                    volume: ow,
                    muted: Lw,
                    playbackRate: Kw,
                    loop: tw
                  })
                })), uw.media || 500))),
                ow = [jU("play", pw(ew.Play), jw), jU("pause", pw(ew.Pause), jw), jU("seeked", pw(ew.Seeked), jw), jU("volumechange", pw(ew.VolumeChange), jw), jU("ratechange", pw(ew.RateChange), jw)];
              return GU((() => {
                ow.forEach((ww => ww()))
              }))
            }(ww))), ww.recordDOM) {
            const Pw = function(ww) {
              const Pw = new Map,
                Uw = new Set;
              let Fw = !0;
              const Dw = ww => {
                  if (Fw) try {
                    ww()
                  } catch (ww) {}
                },
                uw = ww => {
                  var Uw;
                  const Fw = Pw.get(ww);
                  if (Fw) {
                    for (; null === (Uw = Fw[0]) || void 0 === Uw ? void 0 : Uw.ready;) {
                      const ww = Fw.shift();
                      (null == ww ? void 0 : ww.emit) && Dw(ww.emit)
                    }
                    0 === Fw.length && Pw.delete(ww)
                  }
                };
              return {
                queueMutation(ww, Uw) {
                  if (!ww) return void Dw(Uw);
                  const Fw = Pw.get(ww);
                  Fw ? (Fw.push({
                    emit: Uw,
                    ready: !0
                  }), uw(ww)) : Dw(Uw)
                },
                queuePendingMutation(jw, pw, ow) {
                  if (!Fw) return () => {};
                  let Lw = Pw.get(jw);
                  Lw || (Lw = [], Pw.set(jw, Lw));
                  const Kw = {
                    emit: pw,
                    ready: !1
                  };
                  Lw.push(Kw);
                  let tw, ew = !1,
                    Qw = !1;
                  const hw = () => {
                    ew || Qw || (ew = !0, void 0 !== tw && Uw.delete(tw), Kw.ready = !0, Kw.emit = void 0, uw(jw))
                  };
                  try {
                    tw = ww.setTimeout(hw, 5e3), ew || Qw ? ww.clearTimeout(tw) : Uw.add(tw)
                  } catch (ww) {
                    hw()
                  }
                  return Pw => {
                    !Qw && Fw && (Qw = !0, void 0 !== tw && (ww.clearTimeout(tw), Uw.delete(tw)), ew ? Pw && Dw(ow) : (Kw.ready = !0, Pw || (Kw.emit = void 0), uw(jw)))
                  }
                },
                reset() {
                  Fw = !1, Uw.forEach((Pw => ww.clearTimeout(Pw))), Uw.clear(), Pw.clear()
                }
              }
            }(Uw);
            jw.push(Pw.reset), tw("styleSheet", (() => function(ww, Pw) {
              let {
                styleSheetRuleCb: Uw,
                mirror: Fw,
                stylesheetManager: Dw
              } = ww, {
                win: uw,
                mutationQueue: jw
              } = Pw;
              if (!uw.CSSStyleSheet || !uw.CSSStyleSheet.prototype) return () => {};
              const pw = uw.CSSStyleSheet.prototype.insertRule;
              uw.CSSStyleSheet.prototype.insertRule = new Proxy(pw, {
                apply: GU(((ww, Pw, uw) => {
                  const [pw] = uw, ow = ww.apply(Pw, uw);
                  Dw.onCssomSheetMutation(Pw);
                  const {
                    id: Lw,
                    styleId: Kw
                  } = VU(Pw, Fw, Dw.styleMirror);
                  return (Lw && -1 !== Lw || Kw && -1 !== Kw) && jw.queueMutation(Pw, (() => Uw({
                    id: Lw,
                    styleId: Kw,
                    adds: [{
                      rule: pw,
                      index: ow
                    }]
                  }))), ow
                }), "host")
              }), uw.CSSStyleSheet.prototype.addRule = function(ww, Pw) {
                let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return uw.CSSStyleSheet.prototype.insertRule.apply(this, [`${ww} { ${Pw} }`, Uw])
              };
              const ow = uw.CSSStyleSheet.prototype.deleteRule;
              let Lw, Kw;
              uw.CSSStyleSheet.prototype.deleteRule = new Proxy(ow, {
                apply: GU(((ww, Pw, uw) => {
                  const [pw] = uw, ow = ww.apply(Pw, uw);
                  Dw.onCssomSheetMutation(Pw);
                  const {
                    id: Lw,
                    styleId: Kw
                  } = VU(Pw, Fw, Dw.styleMirror);
                  return (Lw && -1 !== Lw || Kw && -1 !== Kw) && jw.queueMutation(Pw, (() => Uw({
                    id: Lw,
                    styleId: Kw,
                    removes: [{
                      index: pw
                    }]
                  }))), ow
                }), "host")
              }), uw.CSSStyleSheet.prototype.removeRule = function(ww) {
                return uw.CSSStyleSheet.prototype.deleteRule.apply(this, [ww])
              }, uw.CSSStyleSheet.prototype.replace && (Lw = uw.CSSStyleSheet.prototype.replace, uw.CSSStyleSheet.prototype.replace = new Proxy(Lw, {
                apply: GU(((ww, Pw, uw) => {
                  const [pw] = uw, ow = ww.apply(Pw, uw);
                  try {
                    const ww = null == ow ? void 0 : ow.then;
                    if (Pw.ownerNode || !ow || "function" != typeof ww) return ow;
                    Dw.onCssomSheetMutation(Pw);
                    const {
                      id: uw,
                      styleId: Lw
                    } = VU(Pw, Fw, Dw.styleMirror);
                    if (!(uw && -1 !== uw || Lw && -1 !== Lw)) return ow;
                    const Kw = jw.queuePendingMutation(Pw, (() => Uw({
                      id: uw,
                      styleId: Lw,
                      replace: pw
                    })), (() => {
                      const ww = eP(Pw);
                      null !== ww && Uw({
                        id: uw,
                        styleId: Lw,
                        replace: ww
                      })
                    }));
                    try {
                      ww.call(ow, (() => Kw(!0)), (() => Kw(!1)))
                    } catch (Uw) {
                      Kw(!1)
                    }
                  } catch (Uw) {}
                  return ow
                }), "host")
              })), uw.CSSStyleSheet.prototype.replaceSync && (Kw = uw.CSSStyleSheet.prototype.replaceSync, uw.CSSStyleSheet.prototype.replaceSync = new Proxy(Kw, {
                apply: GU(((ww, Pw, uw) => {
                  const [pw] = uw, ow = ww.apply(Pw, uw);
                  Dw.onCssomSheetMutation(Pw);
                  const {
                    id: Lw,
                    styleId: Kw
                  } = VU(Pw, Fw, Dw.styleMirror);
                  return (Lw && -1 !== Lw || Kw && -1 !== Kw) && jw.queueMutation(Pw, (() => Uw({
                    id: Lw,
                    styleId: Kw,
                    replaceSync: pw
                  }))), ow
                }), "host")
              }));
              const tw = {};
              bU("CSSGroupingRule") ? tw.CSSGroupingRule = uw.CSSGroupingRule : (bU("CSSMediaRule") && (tw.CSSMediaRule = uw.CSSMediaRule), bU("CSSConditionRule") && (tw.CSSConditionRule = uw.CSSConditionRule), bU("CSSSupportsRule") && (tw.CSSSupportsRule = uw.CSSSupportsRule));
              const ew = {};
              return Object.entries(tw).forEach((ww => {
                let [Pw, uw] = ww;
                ew[Pw] = {
                  insertRule: uw.prototype.insertRule,
                  deleteRule: uw.prototype.deleteRule
                }, uw.prototype.insertRule = new Proxy(ew[Pw].insertRule, {
                  apply: GU(((ww, Pw, uw) => {
                    const [pw] = uw, ow = ww.apply(Pw, uw);
                    Dw.onCssomSheetMutation(Pw.parentStyleSheet);
                    const {
                      id: Lw,
                      styleId: Kw
                    } = VU(Pw.parentStyleSheet, Fw, Dw.styleMirror);
                    if (Pw.parentStyleSheet && (Lw && -1 !== Lw || Kw && -1 !== Kw)) {
                      const ww = [...JU(Pw), ow];
                      jw.queueMutation(Pw.parentStyleSheet, (() => Uw({
                        id: Lw,
                        styleId: Kw,
                        adds: [{
                          rule: pw,
                          index: ww
                        }]
                      })))
                    }
                    return ow
                  }), "host")
                }), uw.prototype.deleteRule = new Proxy(ew[Pw].deleteRule, {
                  apply: GU(((ww, Pw, uw) => {
                    const [pw] = uw, ow = ww.apply(Pw, uw);
                    Dw.onCssomSheetMutation(Pw.parentStyleSheet);
                    const {
                      id: Lw,
                      styleId: Kw
                    } = VU(Pw.parentStyleSheet, Fw, Dw.styleMirror);
                    if (Pw.parentStyleSheet && (Lw && -1 !== Lw || Kw && -1 !== Kw)) {
                      const ww = [...JU(Pw), pw];
                      jw.queueMutation(Pw.parentStyleSheet, (() => Uw({
                        id: Lw,
                        styleId: Kw,
                        removes: [{
                          index: ww
                        }]
                      })))
                    }
                    return ow
                  }), "host")
                })
              })), GU((() => {
                uw.CSSStyleSheet.prototype.insertRule = pw, uw.CSSStyleSheet.prototype.deleteRule = ow, Lw && (uw.CSSStyleSheet.prototype.replace = Lw), Kw && (uw.CSSStyleSheet.prototype.replaceSync = Kw), Object.entries(tw).forEach((ww => {
                  let [Pw, Uw] = ww;
                  Uw.prototype.insertRule = ew[Pw].insertRule, Uw.prototype.deleteRule = ew[Pw].deleteRule
                }))
              }))
            }(ww, {
              win: Uw,
              mutationQueue: Pw
            }))), tw("adoptedStyleSheet", (() => rU(ww, ww.doc))), tw("styleDeclaration", (() => function(ww, Pw) {
              let {
                styleDeclarationCb: Uw,
                mirror: Fw,
                ignoreCSSAttributes: Dw,
                stylesheetManager: uw
              } = ww, {
                win: jw,
                mutationQueue: pw
              } = Pw;
              const ow = jw.CSSStyleDeclaration.prototype.setProperty;
              jw.CSSStyleDeclaration.prototype.setProperty = new Proxy(ow, {
                apply: GU(((ww, Pw, jw) => {
                  var ow;
                  const [Lw, Kw, tw] = jw, ew = ww.apply(Pw, jw);
                  if (Dw.has(Lw)) return ew;
                  const Qw = null === (ow = Pw.parentRule) || void 0 === ow ? void 0 : ow.parentStyleSheet;
                  uw.onCssomSheetMutation(Qw);
                  const {
                    id: hw,
                    styleId: Ew
                  } = VU(Qw, Fw, uw.styleMirror);
                  if (hw && -1 !== hw || Ew && -1 !== Ew) {
                    const ww = JU(Pw.parentRule);
                    pw.queueMutation(Qw, (() => Uw({
                      id: hw,
                      styleId: Ew,
                      set: {
                        property: Lw,
                        value: Kw,
                        priority: tw
                      },
                      index: ww
                    })))
                  }
                  return ew
                }), "host")
              });
              const Lw = jw.CSSStyleDeclaration.prototype.removeProperty;
              return jw.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Lw, {
                apply: GU(((ww, Pw, jw) => {
                  var ow;
                  const [Lw] = jw, Kw = ww.apply(Pw, jw);
                  if (Dw.has(Lw)) return Kw;
                  const tw = null === (ow = Pw.parentRule) || void 0 === ow ? void 0 : ow.parentStyleSheet;
                  uw.onCssomSheetMutation(tw);
                  const {
                    id: ew,
                    styleId: Qw
                  } = VU(tw, Fw, uw.styleMirror);
                  if (ew && -1 !== ew || Qw && -1 !== Qw) {
                    const ww = JU(Pw.parentRule);
                    pw.queueMutation(tw, (() => Uw({
                      id: ew,
                      styleId: Qw,
                      remove: {
                        property: Lw
                      },
                      index: ww
                    })))
                  }
                  return Kw
                }), "host")
              }), GU((() => {
                jw.CSSStyleDeclaration.prototype.setProperty = ow, jw.CSSStyleDeclaration.prototype.removeProperty = Lw
              }))
            }(ww, {
              win: Uw,
              mutationQueue: Pw
            }))), ww.collectFonts && tw("font", (() => function(ww) {
              let {
                fontCb: Pw,
                doc: Uw
              } = ww;
              const Fw = Uw.defaultView;
              if (!Fw) return () => {};
              const Dw = [],
                uw = new WeakMap,
                jw = Fw.FontFace;
              Fw.FontFace = function(ww, Pw, Uw) {
                const Fw = new jw(ww, Pw, Uw);
                return uw.set(Fw, {
                  family: ww,
                  buffer: "string" != typeof Pw,
                  descriptors: Uw,
                  fontSource: "string" == typeof Pw ? Pw : JSON.stringify(Array.from(new Uint8Array(Pw)))
                }), Fw
              };
              const pw = qw(Uw.fonts, "add", (function(ww) {
                return function(Uw) {
                  return setTimeout(GU((() => {
                    const ww = uw.get(Uw);
                    ww && (Pw(ww), uw.delete(Uw))
                  })), 0), ww.apply(this, [Uw])
                }
              }));
              return Dw.push((() => {
                Fw.FontFace = jw
              })), Dw.push(pw), GU((() => {
                Dw.forEach((ww => ww()))
              }))
            }(ww)))
          }
          tw("selection", (() => function(ww) {
            const {
              doc: Pw,
              mirror: Uw,
              blockClass: Fw,
              blockSelector: Dw,
              selectionCb: uw
            } = ww;
            let jw = !0;
            const pw = GU((() => {
              const ww = Pw.getSelection();
              if (!ww || jw && (null == ww ? void 0 : ww.isCollapsed)) return;
              jw = ww.isCollapsed || !1;
              const pw = [],
                ow = ww.rangeCount || 0;
              for (let Pw = 0; ow > Pw; Pw++) {
                const {
                  startContainer: uw,
                  startOffset: jw,
                  endContainer: ow,
                  endOffset: Lw
                } = ww.getRangeAt(Pw);
                nU(uw, Fw, Dw, !0) || nU(ow, Fw, Dw, !0) || pw.push({
                  start: Uw.getId(uw),
                  startOffset: jw,
                  end: Uw.getId(ow),
                  endOffset: Lw
                })
              }
              uw({
                Le: pw
              })
            }));
            return pw(), jU("selectionchange", pw)
          }(ww))), tw("customElement", (() => function(ww) {
            let {
              doc: Pw,
              customElementCb: Uw
            } = ww;
            const Fw = Pw.defaultView;
            return Fw && Fw.customElements ? qw(Fw.customElements, "define", (function(ww) {
              return function(Pw, Fw, Dw) {
                try {
                  Uw({
                    define: {
                      name: Pw
                    }
                  })
                } catch (ww) {
                  console.warn(`Custom element callback failed for ${Pw}`)
                }
                return ww.apply(this, [Pw, Fw, Dw])
              }
            })) : () => {}
          }(ww)));
          for (const Pw of ww.plugins) tw(`plugin:${Pw.name}`, (() => Pw.observer(Pw.callback, Uw, Pw.options)))
        } catch (ww) {
          try {
            pw()
          } catch (ww) {}
          throw ww
        }
        return pw
      }

      function NU(ww) {
        return void 0 !== window[ww]
      }

      function bU(ww) {
        return Boolean(void 0 !== window[ww] && window[ww].prototype && "insertRule" in window[ww].prototype && "deleteRule" in window[ww].prototype)
      }
      var wF = class {
          constructor(ww) {
            uP(this, "generateIdFn", void 0), uP(this, "iframeRemoteIdToLocalIdMap", new WeakMap), uP(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ww
          }
          getId(ww, Pw, Uw, Fw) {
            if (0 > Pw) return Pw;
            const Dw = Uw || this.getRemoteIdToLocalIdMap(ww),
              uw = Fw || this.getLocalIdToRemoteIdMap(ww);
            let jw = Dw.get(Pw);
            return void 0 === jw && (jw = this.generateIdFn(), Dw.set(Pw, jw), uw.set(jw, Pw)), jw
          }
          getIds(ww, Pw) {
            const Uw = this.getRemoteIdToLocalIdMap(ww),
              Fw = this.getLocalIdToRemoteIdMap(ww);
            return Pw.map((Pw => this.getId(ww, Pw, Uw, Fw)))
          }
          getRemoteId(ww, Pw, Uw) {
            var Fw;
            return "number" != typeof Pw || 0 > Pw ? Pw : null !== (Fw = (Uw || this.getLocalIdToRemoteIdMap(ww)).get(Pw)) && void 0 !== Fw ? Fw : -1
          }
          getRemoteIds(ww, Pw) {
            const Uw = this.getLocalIdToRemoteIdMap(ww);
            return Pw.map((Pw => this.getRemoteId(ww, Pw, Uw)))
          }
          reset(ww) {
            if (!ww) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ww), this.iframeLocalIdToRemoteIdMap.delete(ww)
          }
          getRemoteIdToLocalIdMap(ww) {
            let Pw = this.iframeRemoteIdToLocalIdMap.get(ww);
            return Pw || (Pw = new Map, this.iframeRemoteIdToLocalIdMap.set(ww, Pw)), Pw
          }
          getLocalIdToRemoteIdMap(ww) {
            let Pw = this.iframeLocalIdToRemoteIdMap.get(ww);
            return Pw || (Pw = new Map, this.iframeLocalIdToRemoteIdMap.set(ww, Pw)), Pw
          }
        },
        PF = class {
          constructor(ww) {
            uP(this, "iframes", new WeakMap), uP(this, "crossOriginIframeMap", new WeakMap), uP(this, "crossOriginIframeMirror", new wF(xP)), uP(this, "crossOriginIframeStyleMirror", void 0), uP(this, "crossOriginIframeRootIdMap", new WeakMap), uP(this, "mirror", void 0), uP(this, "mutationCb", void 0), uP(this, "wrappedEmit", void 0), uP(this, "loadListener", void 0), uP(this, "pageHideListener", void 0), uP(this, "stylesheetManager", void 0), uP(this, "recordCrossOriginIframes", void 0), uP(this, "messageHandler", void 0), uP(this, "nestedIframeListeners", new Map), uP(this, "attachedWindows", new WeakMap), uP(this, "attachedDocuments", new WeakMap), uP(this, "attachedIframes", new Map), uP(this, "loadListenerDisposers", new WeakMap), uP(this, "iframeElementsById", new Map), uP(this, "pageHideHandlers", new WeakMap), this.mutationCb = ww.mutationCb, this.wrappedEmit = ww.wrappedEmit, this.stylesheetManager = ww.stylesheetManager, this.recordCrossOriginIframes = ww.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new wF(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ww.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ww) {
            this.iframes.set(ww, !0), ww.contentWindow && this.crossOriginIframeMap.set(ww.contentWindow, ww)
          }
          registerLoadListenerDisposer(ww, Pw) {
            let Uw = this.loadListenerDisposers.get(ww);
            Uw || (Uw = new Set, this.loadListenerDisposers.set(ww, Uw)), Uw.add(Pw);
            const Fw = this.mirror.getId(ww); - 1 !== Fw && this.iframeElementsById.set(Fw, ww)
          }
          getIframeElementById(ww) {
            var Pw, Uw, Fw;
            return null !== (Pw = null !== (Uw = null === (Fw = this.attachedIframes.get(ww)) || void 0 === Fw ? void 0 : Fw.element) && void 0 !== Uw ? Uw : this.iframeElementsById.get(ww)) && void 0 !== Pw ? Pw : null
          }
          forgetIframeId(ww) {
            this.attachedIframes.delete(ww), this.iframeElementsById.delete(ww)
          }
          disposeLoadListeners(ww) {
            const Pw = this.loadListenerDisposers.get(ww);
            Pw && (Pw.forEach((ww => oU(ww))), this.loadListenerDisposers.delete(ww))
          }
          removePageHideListener(ww) {
            const Pw = this.pageHideHandlers.get(ww);
            Pw && (Pw.forEach((ww => {
              let {
                win: Pw,
                handler: Uw
              } = ww;
              pU(Pw, "pagehide", Uw)
            })), this.pageHideHandlers.delete(ww))
          }
          addLoadListener(ww) {
            this.loadListener = ww
          }
          addPageHideListener(ww) {
            this.pageHideListener = ww
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(ww, Pw) {
            const Uw = this.mirror.getId(ww);
            return this.attachedIframes.set(Uw, {
              element: ww,
              content: Pw
            }), Uw
          }
          attachIframe(ww, Pw) {
            var Uw;
            const Fw = this.trackIframeContent(ww, Pw);
            if (ww.contentDocument) {
              let Pw = this.attachedDocuments.get(ww);
              Pw || (Pw = new Set, this.attachedDocuments.set(ww, Pw)), Pw.add(ww.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Fw,
                nextId: null,
                node: Pw
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Dw = ww.contentWindow;
            if (this.recordCrossOriginIframes && Dw && !this.nestedIframeListeners.has(Dw)) {
              const Pw = this.handleMessage.bind(this);
              oU((() => {
                Dw.addEventListener("message", Pw), this.nestedIframeListeners.set(Dw, Pw);
                let Uw = this.attachedWindows.get(ww);
                Uw || (Uw = new Set, this.attachedWindows.set(ww, Uw)), Uw.add(Dw)
              }))
            }
            oU((() => {
              const Pw = ww.contentWindow;
              if (!Pw) return;
              let Uw = this.pageHideHandlers.get(ww);
              if (Uw)
                for (const ww of Uw)
                  if (ww.win === Pw) return;
              const Fw = () => {
                var Pw;
                null === (Pw = this.pageHideListener) || void 0 === Pw || Pw.call(this, ww), ww.contentDocument && this.mirror.removeNodeFromMap(ww.contentDocument)
              };
              Pw.addEventListener("pagehide", Fw), Uw || (Uw = new Set, this.pageHideHandlers.set(ww, Uw)), Uw.add({
                win: Pw,
                handler: Fw
              })
            })), null === (Uw = this.loadListener) || void 0 === Uw || Uw.call(this, ww), ww.contentDocument && ww.contentDocument.adoptedStyleSheets && ww.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ww.contentDocument.adoptedStyleSheets, this.mirror.getId(ww.contentDocument))
          }
          handleMessage(ww) {
            const Pw = ww;
            if ("rrweb" !== Pw.data.type || Pw.origin !== Pw.data.origin) return;
            if (!ww.source) return;
            const Uw = this.crossOriginIframeMap.get(ww.source);
            if (!Uw) return;
            const Fw = this.transformCrossOriginEvent(Uw, Pw.data.event);
            Fw && this.wrappedEmit(Fw, Pw.data.isCheckout)
          }
          transformCrossOriginEvent(ww, Pw) {
            switch (Pw.type) {
              case pw.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ww), this.crossOriginIframeStyleMirror.reset(ww), this.replaceIdOnNode(Pw.data.node, ww);
                const Uw = Pw.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ww, Uw), this.patchRootIdOnNode(Pw.data.node, Uw), this.trackIframeContent(ww, Pw.data.node), {
                  timestamp: Pw.timestamp,
                  type: pw.IncrementalSnapshot,
                  data: {
                    source: ow.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ww),
                      nextId: null,
                      node: Pw.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case pw.Meta:
              case pw.Load:
              case pw.DomContentLoaded:
                return !1;
              case pw.Plugin:
                return Pw;
              case pw.Custom:
                return this.replaceIds(Pw.data.payload, ww, ["id", "parentId", "previousId", "nextId"]), Pw;
              case pw.IncrementalSnapshot:
                switch (Pw.data.source) {
                  case ow.Mutation:
                    return Pw.data.adds.forEach((Pw => {
                      this.replaceIds(Pw, ww, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Pw.node, ww);
                      const Uw = this.crossOriginIframeRootIdMap.get(ww);
                      Uw && this.patchRootIdOnNode(Pw.node, Uw)
                    })), Pw.data.removes.forEach((Pw => {
                      this.replaceIds(Pw, ww, ["parentId", "id"])
                    })), Pw.data.attributes.forEach((Pw => {
                      this.replaceIds(Pw, ww, ["id"])
                    })), Pw.data.texts.forEach((Pw => {
                      this.replaceIds(Pw, ww, ["id"])
                    })), Pw;
                  case ow.Drag:
                  case ow.TouchMove:
                  case ow.MouseMove:
                    return Pw.data.positions.forEach((Pw => {
                      this.replaceIds(Pw, ww, ["id"])
                    })), Pw;
                  case ow.ViewportResize:
                    return !1;
                  case ow.MediaInteraction:
                  case ow.MouseInteraction:
                  case ow.Scroll:
                  case ow.CanvasMutation:
                  case ow.Input:
                    return this.replaceIds(Pw.data, ww, ["id"]), Pw;
                  case ow.StyleSheetRule:
                  case ow.StyleDeclaration:
                    return this.replaceIds(Pw.data, ww, ["id"]), this.replaceStyleIds(Pw.data, ww, ["styleId"]), Pw;
                  case ow.Font:
                    return Pw;
                  case ow.Selection:
                    return Pw.data.Le.forEach((Pw => {
                      this.replaceIds(Pw, ww, ["start", "end"])
                    })), Pw;
                  case ow.AdoptedStyleSheet:
                    var Uw;
                    return this.replaceIds(Pw.data, ww, ["id"]), this.replaceStyleIds(Pw.data, ww, ["styleIds"]), null === (Uw = Pw.data.styles) || void 0 === Uw || Uw.forEach((Pw => {
                      this.replaceStyleIds(Pw, ww, ["styleId"])
                    })), Pw
                }
            }
            return !1
          }
          replace(ww, Pw, Uw, Fw) {
            for (const Dw of Fw)(Array.isArray(Pw[Dw]) || "number" == typeof Pw[Dw]) && (Pw[Dw] = Array.isArray(Pw[Dw]) ? ww.getIds(Uw, Pw[Dw]) : ww.getId(Uw, Pw[Dw]));
            return Pw
          }
          replaceIds(ww, Pw, Uw) {
            return this.replace(this.crossOriginIframeMirror, ww, Pw, Uw)
          }
          replaceStyleIds(ww, Pw, Uw) {
            return this.replace(this.crossOriginIframeStyleMirror, ww, Pw, Uw)
          }
          replaceIdOnNode(ww, Pw) {
            this.replaceIds(ww, Pw, ["id", "rootId"]), "childNodes" in ww && ww.childNodes.forEach((ww => {
              this.replaceIdOnNode(ww, Pw)
            }))
          }
          patchRootIdOnNode(ww, Pw) {
            ww.type === Qw.Document || ww.rootId || (ww.rootId = Pw), "childNodes" in ww && ww.childNodes.forEach((ww => {
              this.patchRootIdOnNode(ww, Pw)
            }))
          }
          removeIframeById(ww) {
            const Pw = this.attachedIframes.get(ww),
              Uw = (null == Pw ? void 0 : Pw.element) || this.iframeElementsById.get(ww) || this.mirror.Qy(ww);
            if (this.iframeElementsById.delete(ww), Uw) {
              const ww = Uw.contentWindow,
                Pw = this.attachedWindows.get(Uw);
              Pw && (Pw.forEach((ww => {
                const Pw = this.nestedIframeListeners.get(ww);
                Pw && (pU(ww, "message", Pw), this.nestedIframeListeners.delete(ww)), this.crossOriginIframeMap.delete(ww)
              })), this.attachedWindows.delete(Uw)), ww && this.nestedIframeListeners.has(ww) && (pU(ww, "message", this.nestedIframeListeners.get(ww)), this.nestedIframeListeners.delete(ww)), ww && this.crossOriginIframeMap.delete(ww), this.iframes.delete(Uw), this.disposeLoadListeners(Uw), this.removePageHideListener(Uw);
              const Fw = this.attachedDocuments.get(Uw);
              Fw && (Fw.forEach((ww => {
                oU((() => this.mirror.removeNodeFromMap(ww)))
              })), oU((() => OU(Uw, Fw))), this.attachedDocuments.delete(Uw))
            }
            Pw && this.attachedIframes.delete(ww)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ww = [];
            this.attachedIframes.forEach(((Pw, Uw) => {
              this.mirror.has(Uw) || ww.push(Uw)
            })), ww.forEach((ww => this.removeIframeById(ww)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ww, Pw) => {
              let {
                content: Uw
              } = ww;
              this.mirror.has(Pw) ? this.mutationCb({
                adds: [{
                  parentId: Pw,
                  nextId: null,
                  node: Uw
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Pw)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && pU(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ww, Pw) => {
              pU(Pw, "message", ww)
            })), this.nestedIframeListeners.clear();
            const ww = new Set;
            this.iframeElementsById.forEach((Pw => ww.add(Pw))), this.attachedIframes.forEach((Pw => {
              let {
                element: Uw
              } = Pw;
              return ww.add(Uw)
            })), ww.forEach((ww => {
              this.disposeLoadListeners(ww), this.removePageHideListener(ww)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        UF = class {
          constructor(ww) {
            uP(this, "shadowDoms", new WeakSet), uP(this, "mutationCb", void 0), uP(this, "scrollCb", void 0), uP(this, "bypassOptions", void 0), uP(this, "mirror", void 0), uP(this, "restoreHandlers", []), this.mutationCb = ww.mutationCb, this.scrollCb = ww.scrollCb, this.bypassOptions = ww.bypassOptions, this.mirror = ww.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ww, Pw) {
            var Uw, Dw;
            if (!oP(ww)) return;
            if (this.shadowDoms.has(ww)) return;
            this.shadowDoms.add(ww);
            const uw = null !== (Uw = null === (Dw = Mw.host(ww)) || void 0 === Dw ? void 0 : Dw.ownerDocument) && void 0 !== Uw ? Uw : Pw,
              {
                observer: jw,
                buffer: pw
              } = yU(Fw(Fw({}, this.bypassOptions), {}, {
                doc: uw,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ww);
            this.restoreHandlers.push({
              doc: uw,
              handler() {
                jw.disconnect(), pw.destroy(), pw.releaseCanvasManager();
                const ww = vU.indexOf(pw); - 1 !== ww && vU.splice(ww, 1)
              }
            }), this.restoreHandlers.push({
              doc: uw,
              handler: RU(Fw(Fw({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ww,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ww.adoptedStyleSheets && ww.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ww.adoptedStyleSheets, this.mirror.getId(Mw.host(ww))), this.restoreHandlers.push({
                doc: uw,
                handler: rU({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ww)
              })
            }), 0)
          }
          observeAttachShadow(ww) {
            oU((() => {
              const Pw = ww.contentWindow,
                Uw = ww.contentDocument;
              Pw && Uw && this.patchAttachShadow(Pw.Element, Uw)
            }))
          }
          patchAttachShadow(ww, Pw) {
            const Uw = this;
            this.restoreHandlers.push({
              doc: Pw,
              handler: qw(ww.prototype, "attachShadow", (function(ww) {
                return function(Fw) {
                  const Dw = ww.call(this, Fw),
                    uw = Mw.shadowRoot(this);
                  return uw && mU(this) && Uw.addShadowRoot(uw, Pw), Dw
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ww => {
              let {
                handler: Pw
              } = ww;
              try {
                Pw()
              } catch (Pw) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ww) {
            const Pw = [];
            for (const Uw of this.restoreHandlers)
              if (Uw.doc === ww) try {
                Uw.handler()
              } catch (ww) {} else Pw.push(Uw);
            this.restoreHandlers = Pw
          }
        },
        FF = "skip-frame";

      function DF(ww) {
        if ("object" != typeof ww || null === ww) return !1;
        const {
          x: Pw,
          y: Uw,
          width: Fw,
          height: Dw
        } = ww;
        return Number.isFinite(Pw) && Number.isFinite(Uw) && Number.isFinite(Fw) && Number.isFinite(Dw) && Fw >= 0 && Dw >= 0
      }
      for (var uF = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", jF = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), pF = 0; 64 > pF; pF++) jF[uF.charCodeAt(pF)] = pF;
      var oF = function(ww) {
          var Pw, Uw = new Uint8Array(ww),
            Fw = Uw.length,
            Dw = "";
          for (Pw = 0; Fw > Pw; Pw += 3) Dw += uF[Uw[Pw] >> 2], Dw += uF[(3 & Uw[Pw]) << 4 | Uw[Pw + 1] >> 4], Dw += uF[(15 & Uw[Pw + 1]) << 2 | Uw[Pw + 2] >> 6], Dw += uF[63 & Uw[Pw + 2]];
          return Fw % 3 == 2 ? Dw = Dw.substring(0, Dw.length - 1) + "=" : Fw % 3 == 1 && (Dw = Dw.substring(0, Dw.length - 2) + "=="), Dw
        },
        LF = !1,
        KF = new Map,
        tF = (ww, Pw, Uw) => {
          if (!ww || !hF(ww, Pw) && "object" != typeof ww) return;
          const Fw = function(ww, Pw) {
            let Uw = KF.get(ww);
            return Uw || (Uw = new Map, KF.set(ww, Uw)), Uw.has(Pw) || Uw.set(Pw, []), Uw.get(Pw)
          }(Uw, ww.constructor.name);
          let Dw = Fw.indexOf(ww);
          return -1 === Dw && (Dw = Fw.length, Fw.push(ww)), Dw
        };

      function eF(ww, Pw, Uw, Fw) {
        if (ww instanceof Array) return ww.map((ww => eF(ww, Pw, Uw, Fw)));
        if (null === ww) return ww;
        if (ww instanceof Float32Array || ww instanceof Float64Array || ww instanceof Int32Array || ww instanceof Uint32Array || ww instanceof Uint8Array || ww instanceof Uint16Array || ww instanceof Int16Array || ww instanceof Int8Array || ww instanceof Uint8ClampedArray) return {
          rr_type: ww.constructor.name,
          args: [Object.values(ww)]
        };
        if (ww instanceof ArrayBuffer) return {
          rr_type: ww.constructor.name,
          base64: oF(ww)
        };
        if (ww instanceof DataView) return {
          rr_type: ww.constructor.name,
          args: [eF(ww.buffer, Pw, Uw, Fw), ww.byteOffset, ww.byteLength]
        };
        if (ww instanceof HTMLImageElement) {
          const Pw = ww.constructor.name,
            {
              src: Uw
            } = ww;
          return {
            rr_type: Pw,
            src: Uw
          }
        }
        if (ww instanceof HTMLCanvasElement) {
          const Pw = "HTMLImageElement";
          let Uw;
          try {
            Uw = ww.toDataURL(Fw.type, Fw.quality)
          } catch (ww) {
            throw function(ww) {
              "SecurityError" === (null == ww ? void 0 : ww.name) ? LF || (LF = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ww)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ww)
            }(ww), ww
          }
          return {
            rr_type: Pw,
            src: Uw
          }
        }
        return ww instanceof ImageData ? {
          rr_type: ww.constructor.name,
          args: [eF(ww.data, Pw, Uw, Fw), ww.width, ww.height]
        } : hF(ww, Pw) || "object" == typeof ww ? {
          rr_type: ww.constructor.name,
          index: tF(ww, Pw, Uw)
        } : ww
      }
      var QF = (ww, Pw, Uw, Fw) => ww.map((ww => eF(ww, Pw, Uw, Fw))),
        hF = (ww, Pw) => {
          const Uw = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ww => "function" == typeof Pw[ww]));
          return Boolean(Uw.find((Uw => ww instanceof Pw[Uw])))
        },
        EF = ["webgl", "webgl2"];

      function ZF(ww) {
        return "nodeType" in ww
      }

      function gF(ww, Pw, Uw, Dw) {
        const uw = [];
        try {
          if (Dw) {
            const Dw = function(ww, Pw, Uw) {
              const Dw = ww.GPUCanvasContext;
              if ((null == Dw ? void 0 : Dw.prototype) && "function" == typeof Dw.prototype.configure) return qw(Dw.prototype, "configure", (function(Dw) {
                return function(uw) {
                  const jw = function(ww) {
                    const {
                      canvas: Pw
                    } = ww;
                    return Pw && "object" == typeof Pw ? Pw : null
                  }(this);
                  if (!jw || ZF(jw) && nU(jw, Pw, Uw, !0)) return Dw.call(this, uw);
                  ZF(jw) && !("__context" in jw) && (jw.__context = "webgpu");
                  const pw = function(ww) {
                    const Pw = ww.GPUTextureUsage;
                    return Pw ? Pw.COPY_SRC | Pw.RENDER_ATTACHMENT : null
                  }(ww);
                  return Dw.call(this, null !== pw && uw ? Fw(Fw({}, uw), {}, {
                    usage: "number" == typeof uw.usage ? uw.usage | pw : pw
                  }) : uw)
                }
              }))
            }(ww, Pw, Uw);
            Dw && uw.push(Dw)
          }
          const jw = qw(ww.HTMLCanvasElement.prototype, "getContext", (function(ww) {
            return function(Fw) {
              const uw = function(ww) {
                return "experimental-webgl" === ww ? "webgl" : ww
              }(Fw);
              for (var jw = arguments.length, pw = new Array(jw > 1 ? jw - 1 : 0), ow = 1; ow < jw; ow++) pw[ow - 1] = arguments[ow];
              if (!nU(this, Pw, Uw, !0) && ("__context" in this || (this.__context = uw), Dw && EF.includes(uw)))
                if (pw[0] && "object" == typeof pw[0]) {
                  const ww = pw[0];
                  ww.preserveDrawingBuffer || (ww.preserveDrawingBuffer = !0)
                } else pw.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ww.apply(this, [Fw, ...pw])
            }
          }));
          uw.push(jw)
        } catch (ww) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          uw.forEach((ww => ww()))
        }
      }

      function WF(ww, Pw, Uw, Fw, Dw, uw, jw) {
        const pw = [],
          ow = Object.getOwnPropertyNames(ww);
        for (const Lw of ow)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Lw)) try {
            if ("function" != typeof ww[Lw]) continue;
            const ow = qw(ww, Lw, (function(ww) {
              return function() {
                for (var pw = arguments.length, ow = new Array(pw), Kw = 0; Kw < pw; Kw++) ow[Kw] = arguments[Kw];
                const tw = ww.apply(this, ow);
                if (tF(tw, uw, this), this.canvas && "tagName" in this.canvas && !nU(this.canvas, Fw, Dw, !0)) {
                  let Fw;
                  try {
                    Fw = QF(ow, uw, this, jw)
                  } catch (ww) {}
                  Fw && Uw(this.canvas, {
                    type: Pw,
                    property: Lw,
                    args: Fw
                  })
                }
                return tw
              }
            }));
            pw.push(ow)
          } catch (uw) {
            const jw = QU(ww, Lw, {
              set(ww) {
                this.canvas && "tagName" in this.canvas && !nU(this.canvas, Fw, Dw, !0) && Uw(this.canvas, {
                  type: Pw,
                  property: Lw,
                  args: [ww],
                  setter: !0
                })
              }
            });
            pw.push(jw)
          }
        return pw
      }
      var nF = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        sF = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", nF], {
          type: "text/javascript;charset=utf-8"
        });

      function aF(ww) {
        let Pw;
        try {
          if (Pw = sF && (self.URL || self.webkitURL).createObjectURL(sF), !Pw) throw "";
          const Uw = new Worker(Pw, {
            name: null == ww ? void 0 : ww.name
          });
          return Uw.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Pw)
          })), Uw
        } catch (Pw) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(nF), {
            name: null == ww ? void 0 : ww.name
          })
        }
      }
      var AF = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function lF(ww) {
        for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
        console.warn(`[replay] canvas capture: ${ww}`, ...Uw)
      }
      var dF, HF, qF, MF = class {
          onFullSnapshot() {
            var ww;
            null === (ww = this.resetFrameDedup) || void 0 === ww || ww.call(this)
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
          constructor(ww) {
            uP(this, "pendingCanvasMutations", new Map), uP(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), uP(this, "mirror", void 0), uP(this, "mutationCb", void 0), uP(this, "resetObservers", void 0), uP(this, "frozen", !1), uP(this, "locked", !1), uP(this, "rafIdTimestamp", null), uP(this, "rafIdFlush", null), uP(this, "refCount", 0), uP(this, "torndown", !1), uP(this, "resetFrameDedup", null), uP(this, "processMutation", ((ww, Pw) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ww) || this.pendingCanvasMutations.set(ww, []), this.pendingCanvasMutations.get(ww).push(Pw)
            }));
            const {
              sampling: Pw = "all",
              win: Uw,
              blockClass: Fw,
              blockSelector: Dw,
              recordCanvas: uw,
              dataURLOptions: jw,
              resolutionScale: pw,
              canvasMasking: ow
            } = ww;
            this.mutationCb = ww.mutationCb, this.mirror = ww.mirror, uw && "all" === Pw && this.initCanvasMutationObserver(Uw, Fw, Dw, jw), uw && "number" == typeof Pw && this.initCanvasFPSObserver(Pw, Uw, Fw, Dw, {
              dataURLOptions: jw,
              resolutionScale: pw,
              canvasMasking: ow
            })
          }
          initCanvasFPSObserver(ww, Pw, Uw, Fw, Dw) {
            var jw = this;
            if (!("OffscreenCanvas" in Pw)) return void lF("disabled because this browser does not support OffscreenCanvas");
            const pw = "number" == typeof Dw.resolutionScale && Number.isFinite(Dw.resolutionScale) ? Math.min(1, Math.max(.1, Dw.resolutionScale)) : 1,
              ow = gF(Pw, Uw, Fw, !0),
              Lw = new Map;
            let Kw;
            try {
              Kw = new aF
            } catch (ww) {
              return lF(`disabled because the encode worker did not start. ${AF}`, ww), void ow()
            }
            let ew = !1;
            Kw.onerror = ww => {
              var Pw;
              ew = !0, lF(`stopped because the encode worker failed. ${AF}`, ww), cancelAnimationFrame(Zw), null === (Pw = Kw.terminate) || void 0 === Pw || Pw.call(Kw), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Kw.postMessage({
                resetFrameDedup: !0
              })
            }, Kw.onmessage = ww => {
              const {
                id: Pw
              } = ww.data;
              if (Lw.set(Pw, !1), !("base64" in ww.data)) return;
              const {
                base64: Uw,
                type: Fw,
                displayWidth: Dw,
                displayHeight: uw
              } = ww.data;
              this.mutationCb({
                id: Pw,
                type: tw["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Dw, uw]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Uw
                      }],
                      type: Fw
                    }]
                  }, 0, 0, Dw, uw]
                }],
                displayWidth: Dw,
                displayHeight: uw
              })
            };
            let Qw = !1,
              hw = !1;
            const Ew = 1e3 / ww;
            let Zw, gw = 0;
            const Ww = ww => {
              var ow;
              ew || (gw && Ew > ww - gw || (gw = ww, (() => {
                const ww = [],
                  Dw = Pw => {
                    try {
                      Pw.querySelectorAll("canvas").forEach((Pw => {
                        nU(Pw, Uw, Fw, !0) || ww.push(Pw)
                      })), Pw.querySelectorAll("*").forEach((ww => {
                        ww.shadowRoot && Dw(ww.shadowRoot)
                      }))
                    } catch (ww) {}
                  };
                return Dw(Pw.document), ww
              })().forEach((ow = uw((function*(ww) {
                const Pw = jw.mirror.getId(ww);
                if (-1 !== Pw && !Lw.get(Pw) && 0 !== ww.width && 0 !== ww.height) {
                  Lw.set(Pw, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ww.__context)) {
                      var Uw, Fw;
                      const Dw = ww.getContext(ww.__context);
                      if (null == Dw || null === (Uw = Dw.isContextLost) || void 0 === Uw ? void 0 : Uw.call(Dw)) return void Lw.set(Pw, !1);
                      !1 === (null == Dw || null === (Fw = Dw.getContextAttributes()) || void 0 === Fw ? void 0 : Fw.preserveDrawingBuffer) && Dw.clear(Dw.COLOR_BUFFER_BIT)
                    }
                    const uw = ww.clientWidth || ww.width,
                      jw = ww.clientHeight || ww.height,
                      ow = Math.max(1, Math.round(uw * pw)),
                      tw = Math.max(1, Math.round(jw * pw)),
                      ew = function(ww, Pw, Uw, Fw, Dw, uw) {
                        if (!ww || "function" != typeof ww.regionsFn) return;
                        let jw;
                        try {
                          jw = ww.regionsFn(Pw)
                        } catch (ww) {
                          return FF
                        }
                        if (void 0 === jw) return;
                        if (!Array.isArray(jw) || !jw.every(DF)) return FF;
                        const pw = Uw / Dw,
                          ow = Fw / uw;
                        return jw.filter((ww => ww.width > 0 && ww.height > 0)).map((ww => {
                          const Pw = Math.floor(ww.x * pw),
                            Uw = Math.floor(ww.y * ow);
                          return {
                            x: Pw,
                            y: Uw,
                            width: Math.ceil((ww.x + ww.width) * pw) - Pw,
                            height: Math.ceil((ww.y + ww.height) * ow) - Uw
                          }
                        }))
                      }(Dw.canvasMasking, ww, ow, tw, uw, jw);
                    if ("skip-frame" === ew) return Qw || (Qw = !0, lF("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Lw.set(Pw, !1);
                    const hw = yield createImageBitmap(ww, 1 > pw ? {
                      resizeWidth: ow,
                      resizeHeight: tw,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: ow,
                      resizeHeight: tw
                    });
                    Kw.postMessage({
                      id: Pw,
                      bitmap: hw,
                      width: ow,
                      height: tw,
                      displayWidth: uw,
                      displayHeight: jw,
                      dataURLOptions: Dw.dataURLOptions,
                      maskRegions: ew
                    }, [hw])
                  } catch (ww) {
                    hw || (hw = !0, lF("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ww)), Lw.set(Pw, !1)
                  }
                }
              })), function(ww) {
                return ow.apply(this, arguments)
              }))), Zw = requestAnimationFrame(Ww))
            };
            Zw = requestAnimationFrame(Ww), this.resetObservers = () => {
              var ww;
              ow(), cancelAnimationFrame(Zw), null === (ww = Kw.terminate) || void 0 === ww || ww.call(Kw), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ww, Pw, Uw, Fw) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Dw = gF(ww, Pw, Uw, !1),
              uw = function(ww, Pw, Uw, Fw, Dw) {
                const uw = [],
                  jw = Object.getOwnPropertyNames(Pw.CanvasRenderingContext2D.prototype);
                for (const pw of jw) try {
                  if ("function" != typeof Pw.CanvasRenderingContext2D.prototype[pw]) continue;
                  const jw = qw(Pw.CanvasRenderingContext2D.prototype, pw, (function(uw) {
                    return function() {
                      for (var jw = arguments.length, ow = new Array(jw), Lw = 0; Lw < jw; Lw++) ow[Lw] = arguments[Lw];
                      return nU(this.canvas, Uw, Fw, !0) || setTimeout((() => {
                        let Uw;
                        try {
                          Uw = QF(ow, Pw, this, Dw)
                        } catch (ww) {
                          return
                        }
                        ww(this.canvas, {
                          type: tw["2D"],
                          property: pw,
                          args: Uw
                        })
                      }), 0), uw.apply(this, ow)
                    }
                  }));
                  uw.push(jw)
                } catch (Dw) {
                  const jw = QU(Pw.CanvasRenderingContext2D.prototype, pw, {
                    set(Pw) {
                      nU(this.canvas, Uw, Fw, !0) || ww(this.canvas, {
                        type: tw["2D"],
                        property: pw,
                        args: [Pw],
                        setter: !0
                      })
                    }
                  });
                  uw.push(jw)
                }
                return () => {
                  uw.forEach((ww => ww()))
                }
              }(this.processMutation.bind(this), ww, Pw, Uw, Fw),
              jw = function(ww, Pw, Uw, Fw, Dw) {
                const uw = [];
                return void 0 !== Pw.WebGLRenderingContext && uw.push(...WF(Pw.WebGLRenderingContext.prototype, tw.WebGL, ww, Uw, Fw, Pw, Dw)), void 0 !== Pw.WebGL2RenderingContext && uw.push(...WF(Pw.WebGL2RenderingContext.prototype, tw.WebGL2, ww, Uw, Fw, Pw, Dw)), () => {
                  uw.forEach((ww => ww()))
                }
              }(this.processMutation.bind(this), ww, Pw, Uw, Fw);
            this.resetObservers = () => {
              Dw(), uw(), jw()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ww = Pw => {
              this.rafStamps.latestId = Pw, this.rafIdTimestamp = requestAnimationFrame(ww)
            };
            this.rafIdTimestamp = requestAnimationFrame(ww)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ww, Pw) => {
              const Uw = this.mirror.getId(Pw);
              this.flushPendingCanvasMutationFor(Pw, Uw)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ww, Pw) {
            if (this.frozen || this.locked) return;
            const Uw = this.pendingCanvasMutations.get(ww);
            if (!Uw || -1 === Pw) return;
            const Fw = Uw.map((ww => function(ww, Pw) {
                if (null == ww) return {};
                var Uw, Fw, Dw = function(ww, Pw) {
                  if (null == ww) return {};
                  var Uw = {};
                  for (var Fw in ww)
                    if ({}.hasOwnProperty.call(ww, Fw)) {
                      if (Pw.includes(Fw)) continue;
                      Uw[Fw] = ww[Fw]
                    } return Uw
                }(ww, Pw);
                if (Object.getOwnPropertySymbols) {
                  var uw = Object.getOwnPropertySymbols(ww);
                  for (Fw = 0; uw.length > Fw; Fw++) Pw.includes(Uw = uw[Fw]) || {}.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
                }
                return Dw
              }(ww, jw))),
              {
                type: Dw
              } = Uw[0];
            this.mutationCb({
              id: Pw,
              type: Dw,
              commands: Fw
            }), this.pendingCanvasMutations.delete(ww)
          }
        },
        mF = class {
          constructor(ww) {
            var Pw;
            uP(this, "trackedLinkElements", new WeakSet), uP(this, "pendingDeferredSheets", new Set), uP(this, "mutationCb", void 0), uP(this, "adoptedStyleSheetCb", void 0), uP(this, "maskAllElementAttributes", void 0), uP(this, "maskAttributeFn", void 0), uP(this, "styleMirror", new qU), this.mutationCb = ww.mutationCb, this.adoptedStyleSheetCb = ww.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Pw = ww.maskAllElementAttributes) && void 0 !== Pw && Pw, this.maskAttributeFn = ww.maskAttributeFn
          }
          attachLinkElement(ww, Pw) {
            "_cssText" in Pw.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Pw.id,
                attributes: Pw.attributes
              }]
            }), this.trackLinkElement(ww)
          }
          beginDeferredLinkInlining(ww, Pw) {
            if (-1 === Pw || !ww.isConnected) return null;
            let Uw = null,
              Fw = null;
            try {
              Fw = ww.sheet, Fw && (Uw = function(ww) {
                const Pw = [];
                let Uw = !1,
                  Fw = null;
                const Dw = new Map;

                function uw(ww) {
                  const Dw = Pw.pop();
                  if ("group" === Dw.kind) {
                    if (null === ww) {
                      for (; Pw.length > 0 && "group" === Pw[Pw.length - 1].kind;) Pw.pop();
                      return void uw(null)
                    }
                    const Uw = Pw[Pw.length - 1];
                    return Uw.parts.push(ww), void(Uw.index += 1)
                  }
                  if (!Dw.importRule) return Uw = !0, void(Fw = ww);
                  jw(Pw[Pw.length - 1], Dw.importRule, ww)
                }

                function jw(ww, Pw, Uw) {
                  try {
                    let Dw;
                    try {
                      Dw = Uw || KP(Pw)
                    } catch (ww) {
                      Dw = Pw.cssText
                    }
                    try {
                      var Fw;
                      Dw && (null === (Fw = Pw.styleSheet) || void 0 === Fw ? void 0 : Fw.href) && (Dw = BP(Dw, Pw.styleSheet.href))
                    } catch (ww) {}
                    Dw && ww.parts.push(Dw), ww.index += 1
                  } catch (ww) {
                    uw(null)
                  }
                }

                function pw(ww) {
                  const Uw = ww.rules[ww.index];
                  if ("sheet" === ww.kind && EP(Uw)) {
                    const Fw = Dw.get(Uw);
                    return null === Fw ? (ww.parts.push(Uw.cssText), void(ww.index += 1)) : Fw ? void Pw.push({
                      kind: "sheet",
                      sheet: Fw.sheet,
                      rules: Fw.rules,
                      sheetHref: Fw.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Uw
                    }) : void jw(ww, Uw, null)
                  }
                  if (function(ww, Uw) {
                      try {
                        const Fw = function(ww) {
                          const Pw = ww;
                          if (!Pw.cssRules || 0 === Pw.cssRules.length) return null;
                          if (Pw.media && "string" == typeof Pw.media.mediaText) return `@media ${Pw.media.mediaText} {`;
                          if (ZP(ww)) {
                            if ("number" == typeof Pw.type && 1 !== Pw.type) return null;
                            const Uw = Pw.style ? Pw.style.cssText : "";
                            return `${ww.selectorText} {${Uw?" "+Uw:""}`
                          }
                          if ("containerName" in Pw) return "string" != typeof Pw.containerQuery || Pw.containerName && !gP.test(Pw.containerName) ? null : `@container ${Pw.containerName?`${Pw.containerName} `:""}${Pw.containerQuery} {`;
                          if ("string" == typeof Pw.conditionText) {
                            let Fw = "";
                            try {
                              var Uw;
                              Fw = (null === (Uw = ww.constructor) || void 0 === Uw ? void 0 : Uw.name) || ""
                            } catch (ww) {
                              return null
                            }
                            return "" === Fw || "Object" === Fw || "CSSSupportsRule" === Fw ? `@supports ${Pw.conditionText} {` : null
                          }
                          return "string" == typeof Pw.name ? "keyText" in Pw.cssRules[0] ? gP.test(Pw.name) ? `@keyframes ${Pw.name} {` : null : "" === Pw.name ? "@layer {" : WP.test(Pw.name) ? `@layer ${Pw.name} {` : null : null
                        }(ww);
                        if (null === Fw) return !1;
                        const Dw = Uw.sheetHref;
                        return Pw.push({
                          kind: "group",
                          rules: Array.from(ww.cssRules),
                          sheetHref: Dw,
                          index: 0,
                          parts: [],
                          prelude: Dw ? BP(Fw, Dw) : Fw,
                          fixColons: "sheet" === Uw.kind && ZP(ww) && ww.selectorText.includes(":")
                        }), !0
                      } catch (ww) {
                        return !1
                      }
                    }(Uw, ww)) return;
                  let Fw = Uw.cssText;
                  "sheet" === ww.kind && ZP(Uw) && Uw.selectorText.includes(":") && (Fw = hP(Fw)), ww.parts.push(ww.sheetHref ? BP(Fw, ww.sheetHref) : Fw), ww.index += 1
                }
                return function(ww) {
                  try {
                    const Uw = ww.rules || ww.cssRules;
                    if (!Uw) return !1;
                    Xw(Uw);
                    let Fw = ww.href;
                    !Fw && ww.ownerNode && (Fw = ww.ownerNode.baseURI);
                    const uw = Array.from(Uw);
                    return Pw.push({
                        kind: "sheet",
                        sheet: ww,
                        rules: uw,
                        sheetHref: Fw,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ww, Pw) {
                        const Uw = [{
                          sheet: Pw,
                          rules: ww,
                          index: 0
                        }];
                        for (; Uw.length > 0;) {
                          const Pw = Uw[Uw.length - 1];
                          if (Pw.index >= Pw.rules.length) {
                            Uw.pop();
                            continue
                          }
                          const Fw = Pw.rules[Pw.index];
                          if (Pw.index += 1, !EP(Fw) || Dw.has(Fw)) continue;
                          let uw = null;
                          try {
                            uw = Fw.styleSheet
                          } catch (ww) {
                            Dw.set(Fw, null);
                            continue
                          }
                          if (uw && !Uw.some((ww => ww.sheet === uw))) try {
                            const ww = uw.rules || uw.cssRules;
                            if (!ww) continue;
                            Xw(ww);
                            let Pw = uw.href;
                            !Pw && uw.ownerNode && (Pw = uw.ownerNode.baseURI);
                            const jw = Array.from(ww);
                            Dw.set(Fw, {
                              sheet: uw,
                              rules: jw,
                              sheetHref: Pw
                            }), Uw.push({
                              sheet: uw,
                              rules: jw,
                              index: 0
                            })
                          } catch (ww) {}
                        }
                      }(uw, ww), !0
                  } catch (ww) {
                    return !1
                  }
                }(ww) || (Uw = !0), {
                  advance(ww) {
                    if (Uw) return !0;
                    const Dw = mw();
                    let jw = ww > 0 ? ww : 1;
                    try {
                      for (; !Uw && jw > 0;) {
                        const Uw = Pw[Pw.length - 1];
                        if (Uw.index >= Uw.rules.length) {
                          let Pw = null;
                          try {
                            if ("group" === Uw.kind) {
                              const ww = Uw.prelude + Uw.parts.join("") + "}";
                              Pw = Uw.fixColons ? hP(ww) : ww
                            } else Pw = LP(Uw.parts.join(""))
                          } catch (ww) {}
                          uw(Pw)
                        } else {
                          jw -= 1;
                          try {
                            pw(Uw)
                          } catch (ww) {
                            uw(null)
                          }
                        }
                      }
                    } catch (ww) {
                      Uw = !0, Fw = null
                    } finally {
                      bw(mw() - Dw)
                    }
                    return Uw
                  },
                  text: () => Uw ? Fw : null,
                  remainingRules() {
                    if (Uw) return 0;
                    let ww = 0;
                    for (const Uw of Pw) ww += Uw.rules.length - Uw.index;
                    return ww
                  }
                }
              }(Fw))
            } catch (ww) {}
            if (!Uw || !Fw) return UP(), null;
            const Dw = Uw;
            let uw = !1;
            const jw = {
              sheet: Fw,
              invalidate() {
                uw = !0
              }
            };
            this.pendingDeferredSheets.add(jw);
            let pw = !1;
            return {
              advance: Uw => {
                if (pw) return !0;
                const ow = mw(),
                  Lw = Yw();
                let Kw = !0;
                try {
                  if (uw) return pw = !0, UP(), !0;
                  if (!Dw.advance(Uw)) return Kw = !1, !1;
                  pw = !0;
                  const jw = Dw.text();
                  if (!ww.isConnected) return !0;
                  let ow = null;
                  try {
                    ow = ww.sheet
                  } catch (ww) {}
                  return ow !== Fw ? (UP(), !0) : jw ? (this.emitCssTextMutation(ww, Pw, jw), !0) : (UP(), !0)
                } finally {
                  Kw && this.pendingDeferredSheets.delete(jw), Sw(tw = mw() - ow, null != (ew = Lw) ? ew : fw) || (Jw.totalMs += tw, tw > Jw.slowestSliceMs && (Jw.slowestSliceMs = tw))
                }
                var tw, ew
              },
              remainingRules: () => Dw.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(jw)
              }
            }
          }
          onCssomSheetMutation(ww) {
            if (ww && 0 !== this.pendingDeferredSheets.size)
              for (const Pw of this.pendingDeferredSheets) Pw.sheet === ww && (this.pendingDeferredSheets.delete(Pw), Pw.invalidate())
          }
          inlineDeferredLinkElement(ww, Pw) {
            var Uw;
            null === (Uw = this.beginDeferredLinkInlining(ww, Pw)) || void 0 === Uw || Uw.advance(1 / 0)
          }
          emitCssTextMutation(ww, Pw, Uw) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Pw,
                attributes: {
                  _cssText: lP({
                    element: ww,
                    name: "_cssText",
                    value: Uw,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(ww) {
            this.trackedLinkElements.has(ww) || (this.trackedLinkElements.add(ww), this.trackStylesheetInLinkElement(ww))
          }
          adoptStyleSheets(ww, Pw) {
            if (0 === ww.length) return;
            const Uw = {
                id: Pw,
                styleIds: []
              },
              Fw = [];
            for (const Dw of ww) {
              let ww;
              if (this.styleMirror.has(Dw)) ww = this.styleMirror.getId(Dw);
              else {
                const Pw = this.styleMirror.add(Dw);
                ww = Pw;
                const Uw = mw();
                try {
                  Nw((() => {
                    try {
                      const ww = Dw.rules || Dw.cssRules;
                      ww && Xw(ww)
                    } catch (ww) {}
                    Fw.push({
                      styleId: Pw,
                      rules: Array.from(Dw.rules || CSSRule, ((ww, Pw) => ({
                        rule: QP(ww, Dw.href),
                        index: Pw
                      })))
                    })
                  }))
                } finally {
                  bw(mw() - Uw)
                }
              }
              Uw.styleIds.push(ww)
            }
            Fw.length > 0 && (Uw.styles = Fw), this.adoptedStyleSheetCb(Uw)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), NP.forEach((ww => ww.abort())), NP.clear()
          }
          trackStylesheetInLinkElement(ww) {}
        },
        fF = class {
          constructor() {
            uP(this, "nodeMap", new WeakMap), uP(this, "active", !1)
          }
          inOtherBuffer(ww, Pw) {
            const Uw = this.nodeMap.get(ww);
            return Uw && Array.from(Uw).some((ww => ww !== Pw))
          }
          add(ww, Pw) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ww, (this.nodeMap.get(ww) || new Set).add(Pw))
          }
          destroy() {}
        },
        BF = !1;
      try {
        if (2 !== Array.from([1], (ww => 2 * ww))[0]) {
          var zF;
          const ww = document.createElement("iframe");
          document.body.appendChild(ww), Array.from = (null === (zF = ww.contentWindow) || void 0 === zF ? void 0 : zF.Array.from) || Array.from, document.body.removeChild(ww)
        }
      } catch (ww) {
        console.debug("Unable to override Array.from", ww)
      }
      var YF = new nP,
        SF = new Set([ow.Mutation, ow.MediaInteraction, ow.StyleSheetRule, ow.CanvasMutation, ow.Font, ow.Log, ow.StyleDeclaration, ow.AdoptedStyleSheet]);

      function iF(ww) {
        const Pw = window;
        if ("function" == typeof Pw.requestIdleCallback) {
          const Uw = Pw.requestIdleCallback(ww, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ww;
              return null === (ww = Pw.cancelIdleCallback) || void 0 === ww ? void 0 : ww.call(Pw, Uw)
            }
          }
        }
        const Uw = setTimeout(ww, 250);
        return {
          cancel: () => clearTimeout(Uw)
        }
      }

      function kF() {
        let ww, Pw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Uw = !1,
          Dw = !1;
        const {
          emit: uw,
          checkoutEveryNms: jw,
          checkoutEveryNth: Lw,
          blockClass: Kw = "rr-block",
          blockSelector: tw = null,
          ignoreClass: ew = "rr-ignore",
          ignoreSelector: Qw = null,
          maskTextClass: hw = "rr-mask",
          maskTextSelector: Ew = null,
          inlineStylesheet: Zw = !0,
          inlineStylesheetBudgetRules: gw,
          maskAllInputs: Ww,
          maskInputOptions: nw,
          slimDOMOptions: sw,
          maskInputFn: aw,
          maskTextFn: Aw,
          maskAllElementAttributes: lw = !1,
          maskAttributeFn: dw,
          hooks: Hw,
          packFn: qw,
          sampling: mw = {},
          dataURLOptions: fw = {},
          canvasResolutionScale: Bw,
          canvasMasking: Yw,
          mousemoveWait: Sw,
          recordDOM: iw = !0,
          recordCanvas: kw = !1,
          recordCrossOriginIframes: xw = !1,
          recordAfter: Gw = ("DOMContentLoaded" === Pw.recordAfter ? Pw.recordAfter : "load"),
          userTriggeredOnInput: vw = !1,
          collectFonts: Cw = !1,
          inlineImages: yw = !1,
          plugins: Rw,
          keepIframeSrcFn: Ow = () => !1,
          ignoreCSSAttributes: Tw = new Set([]),
          attributeFilter: Jw,
          errorHandler: Iw
        } = Pw;
        ! function(ww) {
          BU = ww
        }(Iw);
        const Xw = Fw({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, fw),
          Nw = !xw || window.parent === window;
        let bw = !1;
        if (!Nw) try {
          window.parent.document && (bw = !1)
        } catch (Pw) {
          bw = !0
        }
        if (Nw && !uw) throw new Error("emit function is required");
        if (!Nw && !bw) return () => {};
        void 0 !== Sw && void 0 === mw.mousemove && (mw.mousemove = Sw), YF.reset();
        const wP = !0 === Ww ? {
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
          } : void 0 !== nw ? nw : {
            password: !0
          },
          UP = DU(void 0 !== sw && sw);
        let DP;
        ! function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ww && !ww.NodeList.prototype.forEach && (ww.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ww && !ww.DOMTokenList.prototype.forEach && (ww.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let uP = 0;
        const jP = new Map;
        let pP, oP;
        const LP = ww => {
          for (const Pw of Rw || []) Pw.eventProcessor && (ww = Pw.eventProcessor(ww));
          return qw && !bw && (ww = qw(ww)), ww
        };
        dF = (ww, Pw) => {
          var Uw;
          const Fw = ww;
          if (Fw.timestamp = hU(), !(null === (Uw = vU[0]) || void 0 === Uw ? void 0 : Uw.isFrozen()) || Fw.type === pw.FullSnapshot || Fw.type === pw.IncrementalSnapshot && SF.has(Fw.data.source) || vU.forEach((ww => ww.unfreeze())), Nw) null == uw || uw(LP(Fw), Pw);
          else if (bw) {
            const ww = {
              type: "rrweb",
              event: LP(Fw),
              origin: window.location.origin,
              isCheckout: Pw
            };
            window.parent.postMessage(ww, "*")
          }
          if (Fw.type === pw.FullSnapshot) DP = Fw, uP = 0;
          else if (Fw.type === pw.IncrementalSnapshot) {
            if (Fw.data.source === ow.Mutation && Fw.data.isAttachIframe) return;
            uP++, (Lw && uP >= Lw || jw && Fw.timestamp - DP.timestamp > jw) && HF(!0)
          }
        };
        const KP = ww => {
            if (ww.removes && ww.removes.length > 0) {
              const Pw = ww.adds.length > 0 ? new Set(ww.adds.map((ww => ww.node.id))) : null,
                Uw = new Set;
              if (ww.adds.length > 0)
                for (const Fw of ww.adds) {
                  const ww = YF.Qy(Fw.node.id);
                  ww && "IFRAME" === ww.nodeName && Uw.add(ww)
                }
              ww.removes.forEach((ww => {
                let {
                  id: Fw
                } = ww;
                if (Pw && Pw.has(Fw)) return;
                const Dw = hP.getIframeElementById(Fw);
                Dw && Uw.has(Dw) ? hP.forgetIframeId(Fw) : (null == pP || pP(Fw), hP.removeIframeById(Fw))
              })), null == oP || oP(), hP.cleanupDetachedIframes()
            }
            dF({
              type: pw.IncrementalSnapshot,
              data: Fw({
                source: ow.Mutation
              }, ww)
            })
          },
          tP = ww => dF({
            type: pw.IncrementalSnapshot,
            data: Fw({
              source: ow.Scroll
            }, ww)
          }),
          eP = ww => dF({
            type: pw.IncrementalSnapshot,
            data: Fw({
              source: ow.CanvasMutation
            }, ww)
          }),
          QP = new mF({
            mutationCb: KP,
            adoptedStyleSheetCb: ww => dF({
              type: pw.IncrementalSnapshot,
              data: Fw({
                source: ow.AdoptedStyleSheet
              }, ww)
            }),
            maskAllElementAttributes: lw,
            maskAttributeFn: dw
          }),
          hP = new PF({
            mirror: YF,
            mutationCb: KP,
            stylesheetManager: QP,
            recordCrossOriginIframes: xw,
            wrappedEmit: dF
          });
        for (const Fw of Rw || []) Fw.getMirror && Fw.getMirror({
          nodeMirror: YF,
          crossOriginIframeMirror: hP.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: hP.crossOriginIframeStyleMirror
        });
        const EP = new fF,
          ZP = null == Yw ? void 0 : Yw.configured;
        qF = new MF({
          recordCanvas: kw,
          mutationCb: eP,
          win: window,
          blockClass: Kw,
          blockSelector: tw,
          mirror: YF,
          sampling: mw.canvas,
          dataURLOptions: Xw,
          resolutionScale: Bw,
          canvasMasking: Yw
        });
        const gP = new UF({
          mutationCb: KP,
          scrollCb: tP,
          bypassOptions: {
            blockClass: Kw,
            blockSelector: tw,
            maskTextClass: hw,
            maskTextSelector: Ew,
            inlineStylesheet: Zw,
            maskInputOptions: wP,
            dataURLOptions: Xw,
            maskTextFn: Aw,
            maskInputFn: aw,
            maskAllElementAttributes: lw,
            maskAttributeFn: dw,
            recordCanvas: kw,
            canvasMaskingConfigured: ZP,
            inlineImages: yw,
            sampling: mw,
            slimDOMOptions: UP,
            iframeManager: hP,
            stylesheetManager: QP,
            canvasManager: qF,
            keepIframeSrcFn: Ow,
            processedNodeManager: EP,
            attributeFilter: Jw
          },
          mirror: YF
        });
        HF = function() {
          let Pw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (iw) {
            Vw(gw);
            try {
              if (dF({
                  type: pw.Meta,
                  data: {
                    href: window.location.href,
                    width: gU(),
                    height: ZU()
                  }
                }, Pw), Uw) return;
              null == ww || ww.cancel(), ww = void 0, QP.reset(), gP.init(), vU.forEach((ww => ww.lock()));
              let Fw = null,
                Dw = [];
              try {
                Fw = function(ww, Pw) {
                  const {
                    mirror: Uw = new nP,
                    blockClass: Fw = "rr-block",
                    blockSelector: Dw = null,
                    maskTextClass: uw = "rr-mask",
                    maskTextSelector: jw = null,
                    inlineStylesheet: pw = !0,
                    inlineImages: ow = !1,
                    recordCanvas: Lw = !1,
                    canvasMaskingConfigured: Kw,
                    maskAllInputs: tw = !1,
                    maskTextFn: ew,
                    maskInputFn: Qw,
                    maskAllElementAttributes: hw = !1,
                    maskAttributeFn: Ew,
                    slimDOM: Zw = !1,
                    dataURLOptions: gw,
                    preserveWhiteSpace: Ww,
                    onSerialize: nw,
                    onIframeLoad: sw,
                    iframeLoadTimeout: aw,
                    onIframeListenerRegistered: Aw,
                    onStylesheetLoad: lw,
                    stylesheetLoadTimeout: dw,
                    keepIframeSrcFn: Hw = () => !1,
                    maxDepth: qw,
                    inlineStylesheetBudgetRules: Mw
                  } = Pw || {}, mw = !0 === tw ? {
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
                  } : !1 === tw ? {
                    password: !0
                  } : tw, fw = DU(Zw);
                  Vw(Mw);
                  try {
                    return FU(ww, {
                      doc: ww,
                      mirror: Uw,
                      blockClass: Fw,
                      blockSelector: Dw,
                      maskTextClass: uw,
                      maskTextSelector: jw,
                      skipChild: !1,
                      inlineStylesheet: pw,
                      maskInputOptions: mw,
                      maskTextFn: ew,
                      maskInputFn: Qw,
                      maskAllElementAttributes: hw,
                      maskAttributeFn: Ew,
                      slimDOMOptions: fw,
                      dataURLOptions: gw,
                      inlineImages: ow,
                      recordCanvas: Lw,
                      canvasMaskingConfigured: Kw,
                      preserveWhiteSpace: Ww,
                      onSerialize: nw,
                      onIframeLoad: sw,
                      iframeLoadTimeout: aw,
                      onIframeListenerRegistered: Aw,
                      onStylesheetLoad: lw,
                      stylesheetLoadTimeout: dw,
                      keepIframeSrcFn: Hw,
                      newlyAddedElement: !1,
                      maxDepth: qw
                    })
                  } finally {
                    rw()
                  }
                }(document, {
                  mirror: YF,
                  blockClass: Kw,
                  blockSelector: tw,
                  maskTextClass: hw,
                  maskTextSelector: Ew,
                  inlineStylesheet: Zw,
                  maskAllInputs: wP,
                  inlineStylesheetBudgetRules: gw,
                  maskTextFn: Aw,
                  maskInputFn: aw,
                  maskAllElementAttributes: lw,
                  maskAttributeFn: dw,
                  slimDOM: UP,
                  dataURLOptions: Xw,
                  recordCanvas: kw,
                  canvasMaskingConfigured: ZP,
                  inlineImages: yw,
                  onSerialize(ww) {
                    lU(ww, YF) && hP.addIframe(ww), dU(ww, YF) && QP.trackLinkElement(ww), HU(ww) && gP.addShadowRoot(Mw.shadowRoot(ww), document)
                  },
                  onIframeLoad(ww, Pw) {
                    hP.attachIframe(ww, Pw), gP.observeAttachShadow(ww)
                  },
                  onIframeListenerRegistered(ww, Pw) {
                    hP.registerLoadListenerDisposer(ww, Pw)
                  },
                  onStylesheetLoad(ww, Pw) {
                    QP.attachLinkElement(ww, Pw)
                  },
                  keepIframeSrcFn: Ow
                })
              } finally {
                Dw = PP()
              }
              if (Uw) return;
              if (!Fw) return console.warn("Failed to snapshot the document");
              if (dF({
                  type: pw.FullSnapshot,
                  data: {
                    node: Fw,
                    initialOffset: EU(window)
                  }
                }, Pw), Uw) return;
              if (vU.forEach((ww => ww.unlock())), qF.onFullSnapshot(), Dw.length) {
                const Pw = function(ww, Pw, Uw) {
                  let Fw = !1,
                    Dw = null,
                    uw = 0,
                    jw = null;
                  const pw = () => null !== jw || ww.length > uw,
                    ow = () => {
                      const Uw = ww[uw];
                      ww[uw] = null, uw += 1, Uw && oU((() => {
                        jw = Pw.beginDeferredLinkInlining(Uw, YF.getId(Uw))
                      }))
                    },
                    Lw = () => {
                      if (!jw) return;
                      const ww = jw;
                      let Pw = !0;
                      oU((() => {
                        Pw = ww.advance(200)
                      })), Pw && (jw = null)
                    },
                    Kw = ww => {
                      if (Dw = null, Fw) return;
                      let Pw = 0;
                      do {
                        try {
                          jw || ow(), Lw()
                        } catch (ww) {
                          null == jw || jw.discard(), jw = null, FP(1)
                        }
                        Pw += 1
                      } while (!Fw && pw() && (ww ? !ww.didTimeout && ww.timeRemaining() > 5 : 10 > Pw));
                      Fw || (pw() ? Dw = iF(Kw) : Uw())
                    };
                  return Dw = iF(Kw), {
                    cancel() {
                      Fw = !0, null == jw || jw.discard(), jw = null, null == Dw || Dw.cancel(), Dw = null
                    },
                    flush() {
                      if (Fw) return;
                      Fw = !0, null == Dw || Dw.cancel(), Dw = null;
                      let Pw = 0,
                        Kw = 0;
                      for (; pw() && 50 > Pw;) {
                        jw || ow();
                        const Uw = jw;
                        if (Uw)
                          if (Math.floor(Uw.remainingRules() / 200) + 1 > 50 - Pw) Uw.discard(), jw = null, Kw += 1;
                          else {
                            try {
                              Lw()
                            } catch (ww) {
                              null == jw || jw.discard(), jw = null, Kw += 1
                            }
                            Pw += 1
                          }
                      }
                      if (pw() || Kw > 0) {
                        let Pw = Kw + (null !== jw ? 1 : 0);
                        for (let Uw = uw; ww.length > Uw; Uw++) null !== ww[Uw] && (Pw += 1);
                        FP(Pw), null == jw || jw.discard(), jw = null
                      }
                      Uw()
                    }
                  }
                }(Dw, QP, (() => {
                  ww === Pw && (ww = void 0)
                }));
                ww = Pw
              }
              xw && hP.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && QP.adoptStyleSheets(document.adoptedStyleSheets, YF.getId(document))
            } finally {
              rw()
            }
          }
        };
        try {
          const Pw = [];
          Pw.push(jU("pagehide", (() => {
            try {
              null == ww || ww.flush()
            } catch (Pw) {}
            ww = void 0
          }), window));
          for (const ww of ["visibilitychange", "freeze", "resume"]) Pw.push(jU(ww, zw, document));
          pP = ww => {
            const Uw = jP.get(ww);
            Uw && (Uw.forEach((ww => {
              oU(ww);
              const Uw = Pw.indexOf(ww); - 1 !== Uw && Pw.splice(Uw, 1)
            })), jP.delete(ww))
          }, oP = () => {
            for (const [Pw] of jP) {
              const Uw = YF.Qy(Pw);
              if (Uw) try {
                Uw.contentDocument && Uw.contentDocument.defaultView || null == pP || pP(Pw)
              } catch (ww) {
                null == pP || pP(Pw)
              } else null == pP || pP(Pw)
            }
          };
          const uw = ww => {
            var Pw;
            return GU(XU)({
              mutationCb: KP,
              mousemoveCb: (ww, Pw) => dF({
                type: pw.IncrementalSnapshot,
                data: {
                  source: Pw,
                  positions: ww
                }
              }),
              mouseInteractionCb: ww => dF({
                type: pw.IncrementalSnapshot,
                data: Fw({
                  source: ow.MouseInteraction
                }, ww)
              }),
              scrollCb: tP,
              viewportResizeCb: ww => dF({
                type: pw.IncrementalSnapshot,
                data: Fw({
                  source: ow.ViewportResize
                }, ww)
              }),
              inputCb: ww => dF({
                type: pw.IncrementalSnapshot,
                data: Fw({
                  source: ow.Input
                }, ww)
              }),
              mediaInteractionCb: ww => dF({
                type: pw.IncrementalSnapshot,
                data: Fw({
                  source: ow.MediaInteraction
                }, ww)
              }),
              styleSheetRuleCb: ww => dF({
                type: pw.IncrementalSnapshot,
                data: Fw({
                  source: ow.StyleSheetRule
                }, ww)
              }),
              styleDeclarationCb: ww => dF({
                type: pw.IncrementalSnapshot,
                data: Fw({
                  source: ow.StyleDeclaration
                }, ww)
              }),
              canvasMutationCb: eP,
              fontCb: ww => dF({
                type: pw.IncrementalSnapshot,
                data: Fw({
                  source: ow.Font
                }, ww)
              }),
              selectionCb(ww) {
                dF({
                  type: pw.IncrementalSnapshot,
                  data: Fw({
                    source: ow.Selection
                  }, ww)
                })
              },
              customElementCb(ww) {
                dF({
                  type: pw.IncrementalSnapshot,
                  data: Fw({
                    source: ow.CustomElement
                  }, ww)
                })
              },
              blockClass: Kw,
              ignoreClass: ew,
              ignoreSelector: Qw,
              maskTextClass: hw,
              maskTextSelector: Ew,
              maskInputOptions: wP,
              inlineStylesheet: Zw,
              sampling: mw,
              recordDOM: iw,
              recordCanvas: kw,
              canvasMaskingConfigured: ZP,
              inlineImages: yw,
              userTriggeredOnInput: vw,
              collectFonts: Cw,
              doc: ww,
              maskInputFn: aw,
              maskTextFn: Aw,
              maskAllElementAttributes: lw,
              maskAttributeFn: dw,
              keepIframeSrcFn: Ow,
              blockSelector: tw,
              slimDOMOptions: UP,
              dataURLOptions: Xw,
              mirror: YF,
              iframeManager: hP,
              stylesheetManager: QP,
              shadowDomManager: gP,
              processedNodeManager: EP,
              canvasManager: qF,
              ignoreCSSAttributes: Tw,
              attributeFilter: Jw,
              plugins: (null == Rw || null === (Pw = Rw.filter((ww => ww.observer))) || void 0 === Pw ? void 0 : Pw.map((ww => ({
                name: ww.name,
                observer: ww.observer,
                options: ww.options,
                callback: Pw => dF({
                  type: pw.Plugin,
                  data: {
                    plugin: ww.name,
                    payload: Pw
                  }
                })
              })))) || []
            }, Hw)
          };
          hP.addLoadListener((ww => {
            try {
              const Uw = YF.getId(ww),
                Fw = uw(ww.contentDocument);
              if ("function" == typeof Fw && (Pw.push(Fw), -1 !== Uw)) {
                let ww = jP.get(Uw);
                ww || (ww = new Set, jP.set(Uw, ww)), ww.add(Fw)
              }
            } catch (Pw) {
              console.warn(Pw)
            }
          })), hP.addPageHideListener((ww => {
            const Pw = YF.getId(ww);
            null == pP || pP(Pw), OU(ww)
          }));
          let jw = -1;
          const Lw = ww => dF({
              type: pw.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ww
              }
            }),
            gw = () => {
              var ww, Pw, Uw, Fw;
              const Dw = document,
                uw = null !== (ww = null !== (Pw = null !== (Uw = null !== (Fw = Dw.fullscreenElement) && void 0 !== Fw ? Fw : Dw.webkitFullscreenElement) && void 0 !== Uw ? Uw : Dw.mozFullScreenElement) && void 0 !== Pw ? Pw : Dw.msFullscreenElement) && void 0 !== ww ? ww : null,
                pw = uw ? YF.getId(uw) : -1;
              pw !== jw && (-1 !== jw && Lw({
                id: jw,
                enter: !1
              }), jw = pw, -1 !== pw && Lw({
                id: pw,
                enter: !0
              }))
            },
            Ww = () => {
              if (Uw || Dw) return;
              if (Dw = !0, HF(), Uw) return;
              const ww = uw(document);
              Uw ? "function" == typeof ww && LU([ww]) : ("function" == typeof ww && Pw.push(ww), Pw.push(jU("fullscreenchange", gw)), Pw.push(jU("webkitfullscreenchange", gw)), Pw.push(jU("mozfullscreenchange", gw)), Pw.push(jU("MSFullscreenChange", gw)), BF = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Ww() : (Pw.push(jU("DOMContentLoaded", (() => {
            dF({
              type: pw.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Gw && setTimeout(Ww, 0)
          }))), Pw.push(jU("load", (() => {
            dF({
              type: pw.Load,
              data: {}
            }), "load" === Gw && Ww()
          }), window))), () => {
            Uw = !0;
            try {
              null == ww || ww.flush()
            } catch (Pw) {}
            ww = void 0, LU(Pw), EP.destroy(), hP.removeLoadListener(), hP.destroy(), jP.clear(), gP.reset(), YF.reset(), BF = !1, BU = void 0
          }
        } catch (Pw) {
          console.warn(Pw)
        }
      }
      kF.addCustomEvent = (ww, Pw) => {
        if (!BF) throw new Error("please add custom event after start recording");
        dF({
          type: pw.Custom,
          data: {
            tag: ww,
            payload: Pw
          }
        })
      }, kF.freezePage = () => {
        vU.forEach((ww => ww.freeze()))
      }, kF.takeFullSnapshot = ww => {
        if (!BF) throw new Error("please take full snapshot after start recording");
        HF(ww)
      }, kF.isRecording = () => BF, kF.mirror = YF, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var xF = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${xF.source}`, "i"), new RegExp(xF.source, "gi"), "0".repeat(32), "0".repeat(16);
      var GF = Object.create(null);

      function vF(ww) {
        return vF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
          return typeof ww
        } : function(ww) {
          return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
        }, vF(ww)
      }

      function CF(ww, Pw, Uw) {
        return (Pw = function(ww) {
          var Pw = function(ww) {
            if ("object" != vF(ww) || !ww) return ww;
            var Pw = ww[Symbol.toPrimitive];
            if (void 0 !== Pw) {
              var Uw = Pw.call(ww, "string");
              if ("object" != vF(Uw)) return Uw;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ww)
          }(ww);
          return "symbol" == vF(Pw) ? Pw : Pw + ""
        }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
          value: Uw,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ww[Pw] = Uw, ww
      }
      GF.Node = Object.create(null), GF.ShadowRoot = Object.create(null), GF.MutationObserver = Object.create(null), GF.Element = Object.create(null);
      var yF = class {
          constructor(ww) {
            CF(this, "fileName", void 0), CF(this, "functionName", void 0), CF(this, "lineNumber", void 0), CF(this, "columnNumber", void 0), this.fileName = ww.fileName || "", this.functionName = ww.functionName || "", this.lineNumber = ww.lineNumber, this.columnNumber = ww.columnNumber
          }
          toString() {
            const ww = this.lineNumber || "",
              Pw = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ww}:${Pw})` : `${this.fileName}:${ww}:${Pw}`
          }
        },
        RF = /(^|@)\S+:\d+/,
        OF = /^\s*at .*(\S+:\d+|\(native\))/m,
        cF = /^(eval@)?(\[native code])?$/,
        TF = {
          parse(ww) {
            return ww ? void 0 !== ww.stacktrace || void 0 !== ww["opera#sourceloc"] ? this.parseOpera(ww) : ww.stack && ww.stack.match(OF) ? this.parseV8OrIE(ww) : ww.stack ? this.parseFFOrSafari(ww) : [] : []
          },
          extractLocation(ww) {
            if (-1 === ww.indexOf(":")) return [ww];
            const Pw = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ww.replace(/[()]/g, ""));
            if (!Pw) throw new Error(`Cannot parse given url: ${ww}`);
            return [Pw[1], Pw[2] || void 0, Pw[3] || void 0]
          },
          parseV8OrIE(ww) {
            return ww.stack.split("\n").filter((function(ww) {
              return !!ww.match(OF)
            }), this).map((function(ww) {
              ww.indexOf("(eval ") > -1 && (ww = ww.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Pw = ww.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Uw = Pw.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Pw = Uw ? Pw.replace(Uw[0], "") : Pw;
              const Fw = Pw.split(/\s+/).slice(1),
                Dw = this.extractLocation(Uw ? Uw[1] : Fw.pop());
              return new yF({
                functionName: Fw.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Dw[0]) > -1 ? void 0 : Dw[0],
                lineNumber: Dw[1],
                columnNumber: Dw[2]
              })
            }), this)
          },
          parseFFOrSafari(ww) {
            return ww.stack.split("\n").filter((function(ww) {
              return !ww.match(cF)
            }), this).map((function(ww) {
              if (ww.indexOf(" > eval") > -1 && (ww = ww.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ww.indexOf("@") && -1 === ww.indexOf(":")) return new yF({
                functionName: ww
              });
              {
                const Pw = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Uw = ww.match(Pw),
                  Fw = Uw && Uw[1] ? Uw[1] : void 0,
                  Dw = this.extractLocation(ww.replace(Pw, ""));
                return new yF({
                  functionName: Fw,
                  fileName: Dw[0],
                  lineNumber: Dw[1],
                  columnNumber: Dw[2]
                })
              }
            }), this)
          },
          parseOpera(ww) {
            return !ww.stacktrace || ww.message.indexOf("\n") > -1 && ww.message.split("\n").length > ww.stacktrace.split("\n").length ? this.parseOpera9(ww) : ww.stack ? this.parseOpera11(ww) : this.parseOpera10(ww)
          },
          parseOpera9(ww) {
            const Pw = /Line (\d+).*script (?:in )?(\S+)/i,
              Uw = ww.message.split("\n"),
              Fw = [];
            for (let Dw = 2, uw = Uw.length; uw > Dw; Dw += 2) {
              const ww = Pw.exec(Uw[Dw]);
              ww && Fw.push(new yF({
                fileName: ww[2],
                lineNumber: parseFloat(ww[1])
              }))
            }
            return Fw
          },
          parseOpera10(ww) {
            const Pw = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Uw = ww.stacktrace.split("\n"),
              Fw = [];
            for (let Dw = 0, uw = Uw.length; uw > Dw; Dw += 2) {
              const ww = Pw.exec(Uw[Dw]);
              ww && Fw.push(new yF({
                functionName: ww[3] || void 0,
                fileName: ww[2],
                lineNumber: parseFloat(ww[1])
              }))
            }
            return Fw
          },
          parseOpera11(ww) {
            return ww.stack.split("\n").filter((function(ww) {
              return !!ww.match(RF) && !ww.match(/^Error created at/)
            }), this).map((function(ww) {
              const Pw = ww.split("@"),
                Uw = this.extractLocation(Pw.pop());
              return new yF({
                functionName: (Pw.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Uw[0],
                lineNumber: Uw[1],
                columnNumber: Uw[2]
              })
            }), this)
          }
        };

      function JF(ww) {
        if (!ww || !ww.outerHTML) return "";
        let Pw = "";
        for (; ww.parentElement;) {
          let Uw = ww.localName;
          if (!Uw) break;
          Uw = Uw.toLowerCase();
          const Fw = ww.parentElement,
            Dw = [];
          if (Fw.children && Fw.children.length > 0)
            for (let ww = 0; Fw.children.length > ww; ww++) {
              const Pw = Fw.children[ww];
              Pw.localName && Pw.localName.toLowerCase && Pw.localName.toLowerCase() === Uw && Dw.push(Pw)
            }
          Dw.length > 1 && (Uw += `:eq(${Dw.indexOf(ww)})`), Pw = Uw + (Pw ? ">" + Pw : ""), ww = Fw
        }
        return Pw
      }

      function VF(ww) {
        return Array.isArray(ww)
      }

      function rF(ww) {
        return "object" == typeof ww && null !== ww && !VF(ww)
      }

      function IF(ww, Pw) {
        if (0 === Pw) return !0;
        const Uw = Object.keys(ww);
        for (const Fw of Uw)
          if (rF(ww[Fw]) && IF(ww[Fw], Pw - 1)) return !0;
        return !1
      }

      function XF(ww, Pw) {
        const Uw = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Uw, Pw);
        const Fw = [],
          Dw = [];
        return JSON.stringify(ww, (function(ww, Pw) {
          if (Fw.length > 0) {
            const Uw = Fw.indexOf(this);
            ~Uw ? Fw.splice(Uw + 1) : Fw.push(this), ~Uw ? Dw.splice(Uw, 1 / 0, ww) : Dw.push(ww), ~Fw.indexOf(Pw) && (Pw = Fw[0] === Pw ? "[Circular ~]" : "[Circular ~." + Dw.slice(0, Fw.indexOf(Pw)).join(".") + "]")
          } else Fw.push(Pw);
          if (null === Pw) return Pw;
          if (void 0 === Pw) return "undefined";
          if (rF(uw = Pw) && Object.keys(uw).length > Uw.numOfKeysLimit || "function" == typeof uw || rF(uw) && IF(uw, Uw.depthOfLimit)) return function(ww) {
            let Pw = ww.toString();
            return Uw.stringLengthLimit && Pw.length > Uw.stringLengthLimit && (Pw = `${Pw.slice(0,Uw.stringLengthLimit)}...`), Pw
          }(Pw);
          var uw;
          if ("bigint" == typeof Pw) return Pw.toString() + "n";
          if (Pw instanceof Event) {
            const ww = {};
            for (const Uw in Pw) {
              const Fw = Pw[Uw];
              ww[Uw] = VF(Fw) ? JF(Fw.length ? Fw[0] : null) : Fw
            }
            return ww
          }
          return Pw instanceof Node ? Pw instanceof HTMLElement ? Pw ? Pw.outerHTML : "" : Pw.nodeName : Pw instanceof Error ? Pw.stack ? Pw.stack + "\nEnd of stack for Error object" : Pw.name + ": " + Pw.message : Pw
        }))
      }
      var NF = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function bF(ww, Pw, Uw) {
        const Fw = Uw ? Object.assign({}, NF, Uw) : NF,
          Dw = Fw.logger;
        if (!Dw) return () => {};
        let uw;
        uw = "string" == typeof Dw ? Pw[Dw] : Dw;
        let jw = 0,
          pw = !1,
          ow = !0;
        const Lw = [];
        if (Fw.level.includes("error")) {
          const Uw = Pw => {
            const Uw = Pw.message;
            ww({
              level: "error",
              trace: TF.parse(Pw.error).map((ww => ww.toString())),
              payload: [XF(Uw, Fw.stringifyOptions)]
            })
          };
          Pw.addEventListener("error", Uw), Lw.push((() => {
            Pw.removeEventListener("error", Uw)
          }));
          const Dw = Pw => {
            let Uw, Dw;
            Pw.reason instanceof Error ? (Uw = Pw.reason, Dw = [XF(`Uncaught (in promise) ${Uw.name}: ${Uw.message}`, Fw.stringifyOptions)]) : (Uw = new Error, Dw = [XF("Uncaught (in promise)", Fw.stringifyOptions), XF(Pw.reason, Fw.stringifyOptions)]), ww({
              level: "error",
              trace: TF.parse(Uw).map((ww => ww.toString())),
              payload: Dw
            })
          };
          Pw.addEventListener("unhandledrejection", Dw), Lw.push((() => {
            Pw.removeEventListener("unhandledrejection", Dw)
          }))
        }
        for (const tw of Fw.level) Lw.push(Kw(uw, tw));
        return () => {
          ow = !1, Lw.forEach((ww => ww()))
        };

        function Kw(Pw, Uw) {
          return Pw[Uw] ? function(Dw, uw) {
            try {
              if (!(uw in Dw)) return () => {};
              const Lw = Dw[uw],
                Kw = {
                  next: Lw
                },
                tw = (Dw => function() {
                  for (var uw = arguments.length, Lw = new Array(uw), Kw = 0; Kw < uw; Kw++) Lw[Kw] = arguments[Kw];
                  if (Dw.apply(Pw, Lw), ow && !("assert" === Uw && Lw[0] || pw)) {
                    pw = !0;
                    try {
                      const Pw = TF.parse(new Error).map((ww => ww.toString())).splice(1),
                        Dw = ("assert" === Uw ? Lw.slice(1) : Lw).map((ww => XF(ww, Fw.stringifyOptions)));
                      jw++, Fw.lengthThreshold > jw ? ww({
                        level: Uw,
                        trace: Pw,
                        payload: Dw
                      }) : jw === Fw.lengthThreshold && ww({
                        level: "warn",
                        trace: [],
                        payload: [XF("The number of log records reached the threshold.")]
                      })
                    } catch (ww) {
                      Dw.apply(Pw, ["rrweb logger error:", ww, ...Lw])
                    } finally {
                      pw = !1
                    }
                  }
                })((function() {
                  for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
                  return Kw.next.apply(this, Pw)
                }));
              return "function" == typeof tw && (tw.prototype = tw.prototype || {}, Object.defineProperties(tw, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Lw
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Kw
                }
              })), Dw[uw] = tw, () => {
                if (Dw[uw] === tw) return void(Dw[uw] = Kw.next);
                const ww = ww => {
                  var Pw;
                  return "function" == typeof ww ? null !== (Pw = ww.__rrweb_layer__) && void 0 !== Pw ? Pw : ww.__posthog_layer__ : void 0
                };
                let Pw = Dw[uw],
                  Uw = ww(Pw);
                for (; Uw;) {
                  if (Uw.next === tw) return void(Uw.next = Kw.next);
                  Pw = Uw.next, Uw = ww(Pw)
                }
              }
            } catch (ww) {
              return () => {}
            }
          }(Pw, Uw) : () => {}
        }
      }
      const wD = "u" > typeof window ? window : void 0,
        PD = "u" > typeof globalThis ? globalThis : wD,
        UD = null == PD ? void 0 : PD.document,
        FD = null == PD ? void 0 : PD.location;
      null != PD && PD.XMLHttpRequest && new PD.XMLHttpRequest;
      const DD = "undefined" != typeof globalThis ? globalThis : wD;
      DD && "undefined" == typeof self && (DD.self = DD), DD && "undefined" == typeof File && (DD.File = function() {});
      const uD = null != wD ? wD : {},
        jD = Object.prototype,
        pD = jD.hasOwnProperty,
        oD = jD.toString,
        LD = Array.isArray || function(ww) {
          return "[object Array]" === oD.call(ww)
        },
        KD = ww => "function" == typeof ww,
        tD = ww => ww === Object(ww) && !LD(ww),
        eD = ww => void 0 === ww,
        QD = ww => "[object String]" == oD.call(ww),
        hD = ww => null === ww,
        ED = ww => eD(ww) || hD(ww),
        ZD = ww => "[object Number]" == oD.call(ww) && ww == ww,
        gD = ww => "[object Boolean]" === oD.call(ww),
        WD = ww => ww instanceof FormData;

      function nD(ww, Pw, Uw, Fw, Dw) {
        return Pw > Uw && (Fw.warn("min cannot be greater than max."), Pw = Uw), ZD(ww) ? ww > Uw ? (Fw.warn(" cannot be  greater than max: " + Uw + ". Using max value instead."), Uw) : Pw > ww ? (Fw.warn(" cannot be less than min: " + Pw + ". Using min value instead."), Pw) : ww : (Fw.warn(" must be a number. using max or fallback. max: " + Uw + ", fallback: " + Dw), nD(null != Dw ? Dw : Uw, Pw, Uw, Fw))
      }
      var sD = class {
        constructor(ww) {
          this.C = {}, this.I = ww.I, this.R = nD(ww.bucketSize, 0, 100, ww.A), this.$ = nD(ww.refillRate, 0, this.R, ww.A), this.O = nD(ww.refillInterval, 0, 864e5, ww.A)
        }
        F(ww, Pw) {
          const Uw = Math.floor((Pw - ww.lastAccess) / this.O);
          Uw > 0 && (ww.tokens = Math.min(ww.tokens + Uw * this.$, this.R), ww.lastAccess = ww.lastAccess + Uw * this.O)
        }
        consumeRateLimit(ww) {
          var Pw;
          const Uw = Date.now(),
            Fw = String(ww);
          let Dw = this.C[Fw];
          return Dw ? this.F(Dw, Uw) : (Dw = {
            tokens: this.R,
            lastAccess: Uw
          }, this.C[Fw] = Dw), 0 === Dw.tokens || (Dw.tokens--, 0 === Dw.tokens && (null === (Pw = this.I) || void 0 === Pw || Pw.call(this, ww)), 0 === Dw.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function aD(ww) {
        return ww ? ww.split("#")[0] : ww
      }
      const AD = "NativeGzipValidationError";
      let lD;
      const dD = ww => {
          throw function(ww, Pw) {
            const Uw = new Error(Pw);
            try {
              Object.defineProperty(Uw, "name", {
                value: ww,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ww) {}
            return Uw
          }(AD, `Native gzip produced invalid output: ${ww}`)
        },
        HD = (qD = uw((function*(ww, Pw) {
          18 > ww.size && dD("too-short");
          const Uw = new Uint8Array(yield ww.slice(0, 10).arrayBuffer());
          var Fw;
          (2 > (Fw = Uw).length || 31 !== Fw[0] || 139 !== Fw[1] || 8 !== Uw[2]) && dD("invalid-header");
          const Dw = new DataView(yield ww.slice(ww.size - 8).arrayBuffer());
          Dw.getUint32(0, !0) !== (ww => {
            const Pw = (() => {
              if (lD) return lD;
              lD = [];
              for (let ww = 0; 256 > ww; ww++) {
                let Pw = ww;
                for (let ww = 0; 8 > ww; ww++) Pw = 1 & Pw ? 3988292384 ^ Pw >>> 1 : Pw >>> 1;
                lD[ww] = Pw >>> 0
              }
              return lD
            })();
            let Uw = 4294967295;
            for (let Fw = 0; ww.length > Fw; Fw++) Uw = Pw[255 & (Uw ^ ww[Fw])] ^ Uw >>> 8;
            return (4294967295 ^ Uw) >>> 0
          })(Pw) && dD("invalid-crc");
          const uw = Pw.length >>> 0;
          Dw.getUint32(4, !0) !== uw && dD("invalid-size")
        })), function(ww, Pw) {
          return qD.apply(this, arguments)
        });
      var qD;

      function MD() {
        return MD = uw((function*(ww) {
          let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Pw = (new TextEncoder).encode(ww),
              Uw = new globalThis.CompressionStream("gzip"),
              Dw = Uw.writable.getWriter(),
              jw = Dw.write(Pw).then((() => Dw.close())).catch((Fw = uw((function*(ww) {
                try {
                  yield Dw.abort(ww)
                } catch (ww) {}
                throw ww
              })), function(ww) {
                return Fw.apply(this, arguments)
              })),
              pw = new Response(Uw.readable).blob(),
              [ow] = yield Promise.all([pw, jw]);
            return yield HD(ow, Pw), ow
          } catch (ww) {
            if (null == Uw ? void 0 : Uw.rethrow) throw ww;
            return Pw && console.error("Failed to gzip compress data", ww), null
          }
          var Fw
        })), MD.apply(this, arguments)
      }
      const mD = "0.9.4",
        fD = {
          DEBUG: !1,
          LIB_VERSION: mD,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: mD
        },
        BD = function(ww) {
          let {
            debugEnabled: Pw
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Uw = {
            N(Uw) {
              let Fw;
              try {
                Fw = typeof window > "u" ? void 0 : window
              } catch (ww) {
                return
              }
              for (var Dw = arguments.length, uw = new Array(Dw > 1 ? Dw - 1 : 0), jw = 1; jw < Dw; jw++) uw[jw - 1] = arguments[jw];
              Fw && (fD.DEBUG || Fw.POSTHOG_DEBUG || Pw) && !eD(Fw.console) && Fw.console && ("__rrweb_original__" in Fw.console[Uw] ? Fw.console[Uw].__rrweb_original__ : Fw.console[Uw])(ww, ...uw)
            },
            debug() {
              for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
              Uw.N("debug", ...Pw)
            },
            info() {
              for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
              Uw.N("log", ...Pw)
            },
            warn() {
              for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
              Uw.N("warn", ...Pw)
            },
            error() {
              for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
              Uw.N("error", ...Pw)
            },
            critical() {
              for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
              console.error(ww, ...Uw)
            },
            uninitializedWarning(ww) {
              Uw.error(`You must initialize PostHog before calling ${ww}`)
            },
            createLogger: (Pw, Uw) => BD(`${ww} ${Pw}`, Uw)
          };
          return Uw
        },
        zD = BD("[PostHog.js]"),
        YD = zD.createLogger;

      function SD(ww, Pw) {
        if (!ED(ww))
          if (LD(ww)) ww.forEach(Pw);
          else if (WD(ww)) ww.forEach(((ww, Uw) => Pw(ww, Uw)));
        else
          for (const Uw in ww) pD.call(ww, Uw) && Pw(ww[Uw], Uw)
      }

      function iD(ww, Pw, Uw, Fw) {
        const {
          capture: Dw = !1,
          passive: uw = !0
        } = null != Fw ? Fw : {};
        null == ww || ww.addEventListener(Pw, Uw, {
          capture: Dw,
          passive: uw
        })
      }
      const kD = ["localhost", "127.0.0.1"],
        xD = ww => {
          const Pw = null == UD ? void 0 : UD.createElement("a");
          return eD(Pw) ? null : (Pw.href = ww, Pw)
        },
        GD = () => {},
        vD = ww => {
          var Pw;
          if (KD(ww)) return null !== (Pw = ww.__posthog_layer__) && void 0 !== Pw ? Pw : ww.__rrweb_layer__
        };

      function CD(ww, Pw, Uw) {
        try {
          if (!(Pw in ww)) return GD;
          const Fw = {
              next: ww[Pw]
            },
            Dw = Uw((function() {
              for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
              return Fw.next.apply(this, Pw)
            }));
          return KD(Dw) && (Dw.prototype = Dw.prototype || {}, Object.defineProperties(Dw, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Fw
            }
          })), ww[Pw] = Dw, () => {
            if (ww[Pw] === Dw) return void(ww[Pw] = Fw.next);
            let Uw = ww[Pw],
              uw = vD(Uw);
            for (; uw;) {
              if (uw.next === Dw) return void(uw.next = Fw.next);
              Uw = uw.next, uw = vD(Uw)
            }
          }
        } catch (ww) {
          return GD
        }
      }

      function yD(ww, Pw) {
        var Uw;
        const Fw = function(ww) {
            try {
              return "string" == typeof ww ? new URL(ww).hostname : "url" in ww ? new URL(ww.url).hostname : ww.hostname
            } catch (ww) {
              return null
            }
          }(ww),
          Dw = {
            hostname: Fw,
            isHostDenied: !1
          };
        if (!(null === (Uw = Pw.payloadHostDenyList) || void 0 === Uw ? void 0 : Uw.length) || !(null == Fw ? void 0 : Fw.trim().length)) return Dw;
        for (const uw of Pw.payloadHostDenyList)
          if (Fw.endsWith(uw)) return {
            hostname: Fw,
            isHostDenied: !0
          };
        return Dw
      }

      function RD(ww) {
        var Pw;
        const Uw = null == wD || null === (Pw = wD.location) || void 0 === Pw ? void 0 : Pw.href;
        return eD(Uw) ? void 0 : function(ww, Pw) {
          var Uw;
          const Fw = null == ww || null === (Uw = ww.config) || void 0 === Uw ? void 0 : Uw.get_current_url;
          if (!KD(Fw)) return Pw;
          try {
            const ww = Fw(Pw);
            return QD(ww) && ww ? ww : Pw
          } catch (ww) {
            return zD.error("Error in get_current_url, falling back to window.location.href", ww), Pw
          }
        }(ww, Uw)
      }
      const OD = "$stored_person_properties",
        cD = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        TD = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        JD = [16, 15, 14, 13],
        VD = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        rD = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        ID = /[0-9A-Za-z_]/;

      function XD(ww) {
        let Pw = 0,
          Uw = !1;
        for (let Fw = ww.length - 1; Fw >= 0; Fw--) {
          let Dw = ww.charCodeAt(Fw) - 48;
          Uw && (Dw *= 2, Dw > 9 && (Dw -= 9)), Pw += Dw, Uw = !Uw
        }
        return Pw % 10 == 0
      }
      const ND = 1e6;

      function bD(ww) {
        var Pw;
        return Math.min(ND, null !== (Pw = ww.payloadSizeLimitBytes) && void 0 !== Pw ? Pw : ND)
      }
      const wu = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ww => ww,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: ND,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Pu = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Uu = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Fu = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Du = ww => {
          ED(ww) || SD(Object.keys(ww), (Pw => {
            (ww => {
              const Pw = ww.toLowerCase();
              return Pu.includes(Pw) || Fu.some((ww => Pw.includes(ww)))
            })(Pw) && (ww[Pw] = "redacted")
          }))
        },
        uu = ["/s/", "/e/", "/i/"];

      function ju(ww, Pw, Uw, Fw) {
        if (ED(ww)) return ww;
        let Dw = (null == Pw ? void 0 : Pw["content-length"]) || function(ww) {
          return new Blob([ww]).size
        }(ww);
        return QD(Dw) && (Dw = parseInt(Dw)), Dw > Uw ? `[SessionRecording] ${Fw} body too large to record (${Dw} bytes)` : ww
      }

      function pu(ww, Pw) {
        if (ED(ww)) return ww;
        let Uw = ww;
        return function(ww) {
          let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (ED(ww)) return !1;
          if (QD(ww)) {
            if (ww = ww.trim(), Pw ? cD.test((ww || "").replace(/[- ]/g, "")) : function(ww) {
                let Pw;
                for (TD.lastIndex = 0; Pw = TD.exec(ww);) {
                  const ww = Pw[2];
                  if (!ww) continue;
                  const Uw = ww.replace(/[- ]/g, "");
                  for (let Pw = 0; Uw.length > Pw; Pw++)
                    for (const ww of JD) {
                      const Fw = Pw + ww;
                      if (Uw.length >= Fw) {
                        const ww = Uw.slice(Pw, Fw);
                        if (cD.test(ww) && XD(ww)) return !0
                      }
                    }
                }
                return !1
              }(ww)) return !1;
            if (Pw ? VD.test(ww) : function(ww) {
                let Pw;
                for (rD.lastIndex = 0; Pw = rD.exec(ww);) {
                  const ww = Pw[1],
                    Uw = Pw[3];
                  if (!(ww && Uw && ID.test(ww) && ID.test(Uw))) return !0
                }
                return !1
              }(ww)) return !1
          }
          return !0
        }(Uw, !1) || (Uw = "[SessionRecording] " + Pw + " body redacted"), SD(Uu, (ww => {
          (null == Uw ? void 0 : Uw.length) && -1 !== (null == Uw ? void 0 : Uw.indexOf(ww)) && (Uw = "[SessionRecording] " + Pw + " body redacted as might contain: " + ww)
        })), Uw
      }
      const ou = new WeakSet,
        Lu = YD("[Recorder]"),
        Ku = ww => "navigation" === ww.entryType,
        tu = ww => "resource" === ww.entryType,
        eu = () => {};

      function Qu(ww, Pw) {
        var Uw;
        return Ku(Pw) && "complete" === (null === (Uw = ww.document) || void 0 === Uw ? void 0 : Uw.readyState) && Pw.loadEventEnd > 0
      }

      function hu(ww, Pw) {
        return Pw.recordInitialRequests ? ww.performance.getEntries().filter((Uw => Qu(ww, Uw) || tu(Uw) && Pw.initiatorTypes.includes(Uw.initiatorType))) : Pw.performanceEntryTypeToObserve.includes("navigation") ? function(ww) {
          var Pw;
          return "complete" !== (null === (Pw = ww.document) || void 0 === Pw ? void 0 : Pw.readyState) ? [] : ww.performance.getEntriesByType("navigation").filter((Pw => Qu(ww, Pw)))
        }(ww) : []
      }

      function Eu(ww, Pw) {
        return !!Pw && (gD(Pw) || Pw[ww])
      }

      function Zu(ww) {
        if ("undefined" == typeof Request) return !1;
        if (ww instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ww)
        } catch (ww) {
          return !1
        }
      }
      const gu = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Wu(ww) {
        let {
          type: Pw,
          recordBody: Uw,
          headers: Fw,
          url: Dw
        } = ww;

        function uw(ww) {
          const Pw = Object.keys(Fw).find((ww => "content-type" === ww.toLowerCase())),
            Uw = Pw && Fw[Pw];
          return ww.some((ww => null == Uw ? void 0 : Uw.toLowerCase().includes(ww)))
        }
        if (!Uw) return !1;
        if (function ww(Pw) {
            try {
              return "string" == typeof Pw ? Pw.startsWith("blob:") : Pw instanceof URL ? "blob:" === Pw.protocol : !!Zu(Pw) && ww(Pw.url)
            } catch (ww) {
              return !1
            }
          }(Dw)) return !1;
        if (uw(gu)) return !1;
        if (gD(Uw)) return !0;
        if (LD(Uw)) return uw(Uw);
        const jw = Uw[Pw];
        return gD(jw) ? jw : uw(jw)
      }

      function nu(ww, Pw, Uw, Fw, Dw) {
        return su.apply(this, arguments)
      }

      function su() {
        return su = uw((function*(ww, Pw, Uw, Fw, Dw) {
          let uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (uw > 10) return Lu.warn("Failed to get performance entry for request", {
            url: Uw,
            initiatorType: Pw
          }), null;
          const jw = function(ww, Pw) {
            for (let Uw = ww.length - 1; Uw >= 0; Uw -= 1)
              if (Pw(ww[Uw])) return ww[Uw]
          }(ww.performance.getEntriesByName(Uw), (ww => tu(ww) && ww.initiatorType === Pw && (eD(Fw) || ww.startTime >= Fw) && (eD(Dw) || Dw >= ww.startTime)));
          return jw || (yield new Promise((ww => setTimeout(ww, 50 * uw))), nu(ww, Pw, Uw, Fw, Dw, uw + 1))
        })), su.apply(this, arguments)
      }

      function au(ww) {
        let {
          body: Pw,
          options: Uw,
          url: Fw
        } = ww;
        if (ED(Pw)) return null;
        const {
          hostname: Dw,
          isHostDenied: uw
        } = yD(Fw, Uw);
        if (uw) return Dw + " is in deny list";
        if (QD(Pw)) return Pw;
        if ((ww => "u" > typeof Document && ww instanceof Document)(Pw)) return Pw.textContent;
        if (WD(Pw)) return function(ww) {
          let Pw, Uw, Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Dw = [];
          return SD(ww, (function(ww, Fw) {
            eD(ww) || eD(Fw) || "undefined" === Fw || (Pw = encodeURIComponent((ww => ww instanceof File)(ww) ? ww.name : ww.toString()), Uw = encodeURIComponent(Fw), Dw[Dw.length] = Uw + "=" + Pw)
          })), Dw.join(Fw)
        }(Pw);
        if (tD(Pw)) try {
          return JSON.stringify(Pw)
        } catch (Pw) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Pw)
      }

      function Au(ww, Pw) {
        let {
          entry: Uw,
          method: Dw,
          status: uw,
          networkRequest: jw,
          isInitial: pw,
          start: ow,
          end: Lw,
          url: Kw,
          initiatorType: tw
        } = Pw;
        ow = Uw ? Uw.startTime : ow, Lw = Uw ? Uw.responseEnd : Lw;
        const ew = Math.floor(Date.now() - ww.performance.now()),
          Qw = Math.floor(ew + (ow || 0)),
          hw = [Fw(Fw({}, Uw ? JSON.parse(JSON.stringify(Uw.toJSON())) : {
            name: Kw
          }), {}, {
            startTime: eD(ow) ? void 0 : Math.round(ow),
            endTime: eD(Lw) ? void 0 : Math.round(Lw),
            timeOrigin: ew,
            timestamp: Qw,
            method: Dw,
            initiatorType: tw || (Uw ? Uw.initiatorType : void 0),
            status: uw,
            requestHeaders: jw.requestHeaders,
            requestBody: jw.requestBody,
            responseHeaders: jw.responseHeaders,
            responseBody: jw.responseBody,
            isInitial: pw
          })];
        if ((ww => !hD(ww) && ("navigation" === ww.entryType || "resource" === ww.entryType))(Uw))
          for (const Fw of Uw.serverTiming || []) hw.push({
            timeOrigin: ew,
            timestamp: Qw,
            startTime: Math.round(Uw.startTime),
            name: Fw.name,
            duration: Fw.duration,
            entryType: "serverTiming"
          });
        return hw
      }
      const lu = ["video/", "audio/"];

      function du(ww) {
        return tD(ww) && KD(ww.getReader) && KD(ww.tee)
      }
      const Hu = "[SessionReplay] Timeout while trying to read body",
        qu = "[SessionReplay] Failed to read body";

      function Mu(ww) {
        return `${qu}: ${ww}`
      }

      function mu(ww) {
        return `[SessionReplay] Body too large to record (> ${ww} bytes)`
      }

      function fu(ww, Pw) {
        if (!Pw.streamNetworkBody) return function(ww) {
          return new Promise((Pw => {
            const Uw = setTimeout((() => Pw(Hu)), 500);
            try {
              ww.clone().text().then((ww => Pw(ww)), (ww => Pw(Mu(ww)))).finally((() => clearTimeout(Uw)))
            } catch (ww) {
              clearTimeout(Uw), Pw(qu)
            }
          }))
        }(ww);
        const Uw = bD(Pw);
        return function(ww, Pw) {
          try {
            var Uw, Fw;
            const Dw = null === (Uw = ww.headers) || void 0 === Uw || null === (Fw = Uw.get) || void 0 === Fw ? void 0 : Fw.call(Uw, "content-length");
            if (!Dw) return !1;
            const uw = parseInt(Dw, 10);
            return Number.isFinite(uw) && uw > Pw
          } catch (ww) {
            return !1
          }
        }(ww, Uw) ? Promise.resolve(mu(Uw)) : function(ww, Pw) {
          return new Promise((Uw => {
            let Fw, Dw = !1;

            function uw() {
              try {
                null == Fw || Fw.cancel().catch((() => {}))
              } catch (ww) {}
            }

            function jw(ww) {
              Dw || (Dw = !0, clearTimeout(pw), uw(), Uw(ww))
            }
            const pw = setTimeout((() => jw(Hu)), 500);
            let ow;
            try {
              ow = ww.clone()
            } catch (ww) {
              return void jw(qu)
            }
            const Lw = ow.body;
            if (!du(Lw) || "undefined" == typeof TextDecoder) {
              try {
                ow.text().then((ww => jw(ww)), (ww => jw(Mu(ww))))
              } catch (ww) {
                jw(qu)
              }
              return
            }
            try {
              Fw = Lw.getReader()
            } catch (ww) {
              return void jw(qu)
            }
            const Kw = [];
            let tw = 0;
            ! function ww() {
              Fw.read().then((Uw => {
                let {
                  done: Fw,
                  value: pw
                } = Uw;
                if (Dw) uw();
                else if (Fw) jw((new TextDecoder).decode(function(ww, Pw) {
                  const Uw = new Uint8Array(Pw);
                  let Fw = 0;
                  for (const Dw of ww) Uw.set(Dw, Fw), Fw += Dw.byteLength;
                  return Uw
                }(Kw, tw)));
                else {
                  if (pw) {
                    if (tw + pw.byteLength > Pw) return void jw(mu(Pw));
                    tw += pw.byteLength, Kw.push(pw)
                  }
                  ww()
                }
              }), (ww => jw(Mu(ww))))
            }()
          }))
        }(ww, Uw)
      }

      function Bu(ww) {
        return zu.apply(this, arguments)
      }

      function zu() {
        return (zu = uw((function*(ww) {
          let {
            r: Pw,
            options: Uw,
            url: Fw
          } = ww;
          const {
            hostname: Dw,
            isHostDenied: uw
          } = yD(Fw, Uw);
          return uw ? Promise.resolve(Dw + " is in deny list") : fu(Pw, Uw)
        }))).apply(this, arguments)
      }

      function Yu(ww) {
        return Su.apply(this, arguments)
      }

      function Su() {
        return (Su = uw((function*(ww) {
          let {
            r: Pw,
            options: Uw,
            url: Fw
          } = ww;
          const Dw = function(ww) {
            let {
              r: Pw,
              options: Uw,
              url: Fw
            } = ww;
            var Dw;
            if ("chunked" === Pw.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const uw = null === (Dw = Pw.headers.get("Content-Type")) || void 0 === Dw ? void 0 : Dw.toLowerCase(),
              jw = lu.some((ww => null == uw ? void 0 : uw.startsWith(ww)));
            if (uw && jw) return `Content-Type ${uw} is not supported`;
            const {
              hostname: pw,
              isHostDenied: ow
            } = yD(Fw, Uw);
            return ow ? pw + " is in deny list" : null
          }({
            r: Pw,
            options: Uw,
            url: Fw
          });
          return hD(Dw) ? fu(Pw, Uw) : Promise.resolve(Dw)
        }))).apply(this, arguments)
      }
      let iu = null;

      function ku(ww, Pw, Uw) {
        if (!("performance" in Pw)) return () => {};
        if (iu) return Lu.warn("Network observer already initialised, doing nothing"), () => {};
        const Dw = Uw ? Object.assign({}, wu, Uw) : wu;
        let jw = !0,
          pw = !1;
        const ow = Pw => {
            if (!jw) return;
            const Uw = [];
            let uw = !1;
            Pw.requests.forEach((ww => {
              const Pw = "serverTiming" === ww.entryType;
              if (Pw && uw) return;
              let Fw;
              try {
                Fw = Dw.maskRequestFn(ww)
              } catch (ww) {
                return pw || (pw = !0, Lu.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Pw || (uw = !0))
              }
              Pw || (uw = !Fw || (ww => !!ww && ou.has(ww))(Fw)), Fw && Uw.push(Fw)
            })), Uw.length > 0 && ww(Fw(Fw({}, Pw), {}, {
              requests: Uw
            }))
          },
          Lw = function(ww, Pw, Uw) {
            try {
              ww({
                requests: hu(Pw, Uw).flatMap((ww => Au(Pw, {
                  entry: ww,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ww) {
              Lu.error("Failed to capture initial performance entries for network capture", ww)
            }
            const Fw = Pw.PerformanceObserver,
              Dw = null == Fw ? void 0 : Fw.supportedEntryTypes;
            if (!Fw || !LD(Dw)) return;
            const uw = Dw.filter((ww => Uw.performanceEntryTypeToObserve.includes(ww)));
            if (!uw.length) return;
            const jw = new Fw((Fw => {
              ww({
                requests: Fw.getEntries().filter((ww => Ku(ww) || tu(ww) && Uw.initiatorTypes.includes(ww.initiatorType) && (ww => !Uw.recordBody && !Uw.recordHeaders || "xmlhttprequest" !== ww.initiatorType && "fetch" !== ww.initiatorType)(ww))).flatMap((ww => Au(Pw, {
                  entry: ww,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return jw.observe({
              entryTypes: uw
            }), () => {
              jw.disconnect()
            }
          }(ow, Pw, Dw),
          Kw = Dw.recordHeaders || Dw.recordBody;
        if (!Lw && !Kw) return jw = !1, eu;
        let tw = () => {},
          ew = () => {};
        return Kw && (tw = function(ww, Pw, Uw) {
          if (!Uw.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Fw = Eu("request", Uw.recordHeaders),
            Dw = Eu("response", Uw.recordHeaders),
            uw = CD(Pw.XMLHttpRequest.prototype, "open", (uw => function(jw, pw) {
              let ow = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Lw = arguments.length > 3 ? arguments[3] : void 0,
                Kw = arguments.length > 4 ? arguments[4] : void 0;
              const tw = this;
              try {
                const uw = new Request(pw),
                  ow = {};
                let Lw, Kw;
                const ew = {},
                  Qw = tw.setRequestHeader.bind(tw);
                tw.setRequestHeader = (ww, Pw) => (ew[ww] = Pw, Qw(ww, Pw)), Fw && (ow.requestHeaders = ew);
                const hw = tw.send.bind(tw);
                tw.send = ww => (Wu({
                  type: "request",
                  headers: ew,
                  url: pw,
                  recordBody: Uw.recordBody
                }) && (ow.requestBody = au({
                  body: ww,
                  options: Uw,
                  url: pw
                })), Lw = Pw.performance.now(), hw(ww));
                const Ew = () => {
                    tw.removeEventListener("readystatechange", Zw), tw.removeEventListener("error", Ew), tw.removeEventListener("abort", Ew), tw.removeEventListener("timeout", Ew)
                  },
                  Zw = () => {
                    if (tw.readyState !== tw.DONE) return;
                    Ew(), Kw = Pw.performance.now();
                    const Fw = {};
                    tw.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ww => {
                      const Pw = ww.split(": "),
                        Uw = Pw.shift(),
                        Dw = Pw.join(": ");
                      Uw && (Fw[Uw] = Dw)
                    })), Dw && (ow.responseHeaders = Fw), Wu({
                      type: "response",
                      headers: Fw,
                      url: pw,
                      recordBody: Uw.recordBody
                    }) && (ow.responseBody = au({
                      body: tw.response,
                      options: Uw,
                      url: pw
                    })), nu(Pw, "xmlhttprequest", uw.url, Lw, Kw).then((Uw => {
                      ww({
                        requests: Au(Pw, {
                          entry: Uw,
                          method: jw,
                          status: null == tw ? void 0 : tw.status,
                          networkRequest: ow,
                          start: Lw,
                          end: Kw,
                          url: pw.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                tw.addEventListener("readystatechange", Zw), tw.addEventListener("error", Ew), tw.addEventListener("abort", Ew), tw.addEventListener("timeout", Ew)
              } catch (ww) {
                Lu.error("Failed to instrument XHR for network capture", ww)
              }
              uw.call(tw, jw, pw.toString(), ow, Lw, Kw)
            }));
          return () => {
            uw()
          }
        }(ow, Pw, Dw), ew = !0 === Dw.captureFetchSynchronously ? function(ww, Pw, Uw) {
          if (!Uw.initiatorTypes.includes("fetch")) return () => {};
          const Fw = Eu("request", Uw.recordHeaders),
            Dw = Eu("response", Uw.recordHeaders),
            jw = CD(Pw, "fetch", (jw => function(pw, ow) {
              let Lw;
              try {
                Lw = new Request(pw, ow)
              } catch (ww) {
                Lu.error("Failed to instrument fetch for network capture", ww);
                try {
                  return Promise.resolve(jw(pw, ow))
                } catch (ww) {
                  return new Promise(((Uw, Fw) => Fw(ww)))
                }
              }
              const Kw = {};
              let tw, ew;
              const Qw = uw((function*() {
                  try {
                    const ww = {};
                    Lw.headers.forEach(((Pw, Uw) => {
                      ww[Uw] = Pw
                    })), Fw && (Kw.requestHeaders = ww), !du(null == ow ? void 0 : ow.body) && Wu({
                      type: "request",
                      headers: ww,
                      url: pw,
                      recordBody: Uw.recordBody
                    }) && (Kw.requestBody = yield Bu({
                      r: Lw,
                      options: Uw,
                      url: pw
                    }))
                  } catch (ww) {
                    Lu.error("Failed to record fetch request for network capture", ww)
                  }
                }))(),
                hw = (Ew = uw((function*(ww) {
                  try {
                    const Pw = {};
                    ww.headers.forEach(((ww, Uw) => {
                      Pw[Uw] = ww
                    })), Dw && (Kw.responseHeaders = Pw), Wu({
                      type: "response",
                      headers: Pw,
                      url: pw,
                      recordBody: Uw.recordBody
                    }) && (Kw.responseBody = yield Yu({
                      r: ww,
                      options: Uw,
                      url: pw
                    }))
                  } catch (ww) {
                    Lu.error("Failed to record fetch response for network capture", ww)
                  }
                })), function(ww) {
                  return Ew.apply(this, arguments)
                });
              var Ew;
              try {
                tw = Pw.performance.now()
              } catch (ww) {}
              let Zw;
              try {
                Zw = Zu(pw) ? jw(Lw) : jw(pw, ow)
              } catch (ww) {
                Zw = new Promise(((Uw, Fw) => Fw(ww)))
              }
              const gw = Promise.resolve(Zw).then((ww => {
                try {
                  ew = Pw.performance.now()
                } catch (ww) {}
                return {
                  status: "fulfilled",
                  response: ww
                }
              }), (ww => ({
                status: "rejected",
                error: ww
              })));
              return uw((function*() {
                let Uw;
                try {
                  yield Qw;
                  const ww = yield gw;
                  if ("rejected" === ww.status) throw ww.error;
                  return Uw = ww.response, yield hw(Uw), Uw
                } finally {
                  (Fw = Uw, nu(Pw, "fetch", Lw.url, tw, ew).then((Uw => {
                    ww({
                      requests: Au(Pw, {
                        entry: Uw,
                        method: Lw.method,
                        status: null == Fw ? void 0 : Fw.status,
                        networkRequest: Kw,
                        start: tw,
                        end: ew,
                        url: Lw.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Fw
              }))()
            }));
          return () => {
            jw()
          }
        }(ow, Pw, Dw) : function(ww, Pw, Uw) {
          if (!Uw.initiatorTypes.includes("fetch")) return () => {};
          const Fw = Eu("request", Uw.recordHeaders),
            Dw = Eu("response", Uw.recordHeaders),
            jw = CD(Pw, "fetch", (jw => function() {
              var pw = uw((function*(uw, pw) {
                let ow, Lw;
                try {
                  ow = new Request(uw, pw)
                } catch (ww) {
                  return Lu.error("Failed to instrument fetch for network capture", ww), jw(uw, pw)
                }
                const Kw = {};
                let tw, ew;
                try {
                  try {
                    const ww = {};
                    ow.headers.forEach(((Pw, Uw) => {
                      ww[Uw] = Pw
                    })), Fw && (Kw.requestHeaders = ww), !du(null == pw ? void 0 : pw.body) && Wu({
                      type: "request",
                      headers: ww,
                      url: uw,
                      recordBody: Uw.recordBody
                    }) && (Kw.requestBody = yield Bu({
                      r: ow,
                      options: Uw,
                      url: uw
                    }))
                  } catch (ww) {
                    Lu.error("Failed to record fetch request for network capture", ww)
                  }
                  tw = Pw.performance.now(), Lw = Zu(uw) ? yield jw(ow): yield jw(uw, pw), ew = Pw.performance.now();
                  try {
                    const ww = {};
                    Lw.headers.forEach(((Pw, Uw) => {
                      ww[Uw] = Pw
                    })), Dw && (Kw.responseHeaders = ww), Wu({
                      type: "response",
                      headers: ww,
                      url: uw,
                      recordBody: Uw.recordBody
                    }) && (Kw.responseBody = yield Yu({
                      r: Lw,
                      options: Uw,
                      url: uw
                    }))
                  } catch (ww) {
                    Lu.error("Failed to record fetch response for network capture", ww)
                  }
                  return Lw
                } finally {
                  nu(Pw, "fetch", ow.url, tw, ew).then((Uw => {
                    ww({
                      requests: Au(Pw, {
                        entry: Uw,
                        method: ow.method,
                        status: null == Lw ? void 0 : Lw.status,
                        networkRequest: Kw,
                        start: tw,
                        end: ew,
                        url: ow.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ww, Pw) {
                return pw.apply(this, arguments)
              }
            }()));
          return () => {
            jw()
          }
        }(ow, Pw, Dw)), iu = () => {
          jw = !1, null == Lw || Lw(), tw(), ew(), iu = null
        }, iu
      }
      const xu = "$replay_override_sampling",
        Gu = "$replay_override_linked_flag",
        vu = "$replay_override_url_trigger",
        Cu = "$replay_override_event_trigger",
        yu = "$session_is_sampled",
        Ru = "$session_recording_url_trigger_activated_session",
        Ou = "$session_recording_event_trigger_activated_session",
        cu = "$posthog_sr_group_event_trigger_",
        Tu = "$posthog_sr_group_url_trigger_",
        Ju = "$sess_rec_flush_size",
        Vu = "$sdk_debug_replay_event_trigger_status",
        ru = "$sdk_debug_replay_linked_flag_trigger_status",
        Iu = "$sdk_debug_replay_matched_recording_trigger_groups",
        Xu = "$sdk_debug_replay_pending_trigger_conditions",
        Nu = "$sdk_debug_replay_remote_trigger_matching_config",
        bu = "$sdk_debug_replay_trigger_groups_count",
        wj = "$sdk_debug_replay_url_trigger_status",
        Pj = "$sdk_debug_rrweb_attached",
        Uj = "$sdk_debug_rrweb_start_attempted",
        Fj = "$session_recording_start_reason",
        Dj = "disabled",
        uj = "sampled",
        jj = "active",
        pj = "buffering",
        oj = "paused",
        Lj = "rrweb_error",
        Kj = "trigger_activated",
        tj = "trigger_pending",
        ej = "trigger_disabled";

      function Qj(ww, Pw, Uw, Fw, Dw, uw) {
        return 0 === Pw ? ej : (null == ww ? void 0 : ww.get_property(Uw ? Fw + Uw : Dw)) === uw ? Kj : tj
      }

      function hj(ww, Pw, Uw) {
        return Pw.some((Pw => {
          var Fw;
          return "regex" === Pw.matching && (null !== (Fw = null == Uw ? void 0 : Uw.get(Pw.url)) && void 0 !== Fw ? Fw : new RegExp(Pw.url)).test(ww)
        }))
      }

      function Ej(ww) {
        return ww.includes("trigger_activated") ? Kj : ww.includes("trigger_pending") ? tj : ej
      }

      function Zj(ww) {
        const Pw = new Set(ww);
        switch (Pw.delete(ej), Pw.size) {
          case 0:
            return ej;
          case 1:
            return Array.from(Pw)[0];
          default:
            return tj
        }
      }
      var gj = class {
          constructor(ww) {
            this.q = ww
          }
          triggerStatus(ww) {
            return Ej(this.q.map((Pw => Pw.triggerStatus(ww))))
          }
          triggerStatusNoSideEffects(ww) {
            return Ej(this.q.map((Pw => Pw.triggerStatusNoSideEffects(ww))))
          }
          stop() {
            this.q.forEach((ww => ww.stop()))
          }
        },
        Wj = class {
          constructor(ww) {
            this.q = ww
          }
          triggerStatus(ww) {
            return Zj(this.q.map((Pw => Pw.triggerStatus(ww))))
          }
          triggerStatusNoSideEffects(ww) {
            return Zj(this.q.map((Pw => Pw.triggerStatusNoSideEffects(ww))))
          }
          stop() {
            this.q.forEach((ww => ww.stop()))
          }
        },
        nj = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Kj
          }
          stop() {}
        };
      const sj = ww => "sessionRecording" in ww;
      var aj = class {
          constructor(ww, Pw) {
            this._instance = ww, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Pw
          }
          onConfig(ww) {
            var Pw, Uw;
            this.j = (sj(ww) ? tD(ww.sessionRecording) ? null === (Pw = ww.sessionRecording) || void 0 === Pw ? void 0 : Pw.urlTriggers : [] : null == ww ? void 0 : ww.urlTriggers) || [], this.B = (sj(ww) ? tD(ww.sessionRecording) ? null === (Uw = ww.sessionRecording) || void 0 === Uw ? void 0 : Uw.urlBlocklist : [] : null == ww ? void 0 : ww.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ww of this.j)
              if ("regex" === ww.matching && !this.H.has(ww.url)) try {
                this.H.set(ww.url, new RegExp(ww.url))
              } catch (Pw) {
                zD.error("Invalid URL trigger regex pattern:", ww.url, Pw)
              }
            for (const ww of this.B)
              if ("regex" === ww.matching && !this.U.has(ww.url)) try {
                this.U.set(ww.url, new RegExp(ww.url))
              } catch (Pw) {
                zD.error("Invalid URL blocklist regex pattern:", ww.url, Pw)
              }
          }
          onRemoteConfig(ww) {
            this.onConfig(ww)
          }
          Z(ww) {
            return Qj(this._instance, this.j.length, this.V, Tu, Ru, ww)
          }
          triggerStatus(ww) {
            const Pw = this.triggerStatusNoSideEffects(ww);
            return this._instance.register_for_session({
              [wj]: Pw
            }), Pw
          }
          triggerStatusNoSideEffects(ww) {
            return this.Z(ww)
          }
          isCurrentUrlBlocked() {
            const ww = RD(this._instance);
            if (!ww) return !1;
            try {
              return hj(ww, this.B, this.U)
            } catch (ww) {
              return !0
            }
          }
          checkUrlBlocklist(ww, Pw) {
            const Uw = RD(this._instance);
            if (!Uw) return;
            if (Uw === this.W) return;
            this.W = Uw;
            const Fw = this.urlBlocked,
              Dw = hj(Uw, this.B, this.U);
            Fw && Dw || (Dw && !Fw ? ww() : !Dw && Fw && Pw())
          }
          checkUrlTriggerConditions(ww, Pw, Uw, Fw) {
            const Dw = RD(this._instance);
            if (!Dw) return;
            if (Dw === this.W) return;
            this.W = Dw;
            const uw = this.urlBlocked,
              jw = hj(Dw, this.B, this.U);
            jw && !uw ? ww() : !jw && uw && Pw();
            const pw = this.Z(Fw) === Kj,
              ow = hj(Dw, this.j, this.H);
            !pw && ow && Uw("url", Dw)
          }
          stop() {
            this.W = ""
          }
        },
        Aj = class {
          constructor(ww) {
            this._instance = ww, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ww = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [ru]: ww
            }), ww
          }
          triggerStatusNoSideEffects() {
            let ww = tj;
            return ED(this.linkedFlag) && (ww = ej), this.linkedFlagSeen && (ww = Kj), ww
          }
          onConfig(ww, Pw) {
            var Uw;
            if (this.linkedFlag = (sj(ww) ? tD(ww.sessionRecording) ? null === (Uw = ww.sessionRecording) || void 0 === Uw ? void 0 : Uw.linkedFlag : null : null == ww ? void 0 : ww.linkedFlag) || null, !ED(this.linkedFlag) && !this.linkedFlagSeen) {
              const ww = QD(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Uw = QD(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Fw, Dw) => {
                let uw = !1;
                if (tD(Dw) && ww in Dw) {
                  const Pw = Dw[ww];
                  uw = gD(Pw) ? !0 === Pw : Uw ? Pw === Uw : !!Pw
                }
                const jw = uw && !this.linkedFlagSeen;
                this.linkedFlagSeen = uw, jw && Pw(ww, Uw)
              }))
            }
          }
          onRemoteConfig(ww, Pw) {
            this.onConfig(ww, Pw)
          }
          stop() {
            this.J()
          }
        },
        lj = class {
          constructor(ww, Pw) {
            this._instance = ww, this.K = [], this.V = Pw
          }
          onConfig(ww) {
            var Pw;
            this.K = (sj(ww) ? tD(ww.sessionRecording) ? null === (Pw = ww.sessionRecording) || void 0 === Pw ? void 0 : Pw.eventTriggers : [] : null == ww ? void 0 : ww.eventTriggers) || []
          }
          onRemoteConfig(ww) {
            this.onConfig(ww)
          }
          X(ww) {
            return Qj(this._instance, this.K.length, this.V, cu, Ou, ww)
          }
          triggerStatus(ww) {
            const Pw = this.triggerStatusNoSideEffects(ww);
            return this._instance.register_for_session({
              [Vu]: Pw
            }), Pw
          }
          triggerStatusNoSideEffects(ww) {
            return this.X(ww)
          }
          checkEventTriggerConditions(ww, Pw, Uw) {
            if (0 === this.K.length) return;
            const Fw = this.X(Uw) === Kj,
              Dw = this.K.includes(ww);
            !Fw && Dw && Pw("event", ww)
          }
          stop() {}
        },
        dj = class {
          constructor(ww, Pw, Uw) {
            if (this._instance = ww, this.group = Pw, this.Y = new aj(ww, Pw.id), this.tt = new lj(ww, Pw.id), this.et = new Aj(ww), Pw.conditions.events && Pw.conditions.events.length > 0 || Pw.conditions.urls && Pw.conditions.urls.length > 0 || Pw.conditions.flag) {
              const ww = (Pw.conditions.events || []).map((ww => ww.name)),
                Fw = {
                  urlTriggers: Pw.conditions.urls || [],
                  eventTriggers: ww,
                  linkedFlag: Pw.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Fw), this.tt.onConfig(Fw), this.et.onConfig(Fw, Uw);
              const Dw = [this.tt, this.Y, this.et];
              this.nt = "any" === Pw.conditions.matchType ? new gj(Dw) : new Wj(Dw)
            } else this.nt = new nj
          }
          triggerStatus(ww) {
            return this.nt.triggerStatus(ww)
          }
          triggerStatusNoSideEffects(ww) {
            return this.nt.triggerStatusNoSideEffects(ww)
          }
          getPendingTriggerConditions(ww) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(ww) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ww)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ww)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ww => {
              let {
                status: Pw
              } = ww;
              return Pw === tj
            })).map((ww => {
              let {
                label: Pw
              } = ww;
              return Pw
            }))
          }
          checkEventTriggerConditions(ww, Pw, Uw) {
            this.tt.checkEventTriggerConditions(ww, Pw, Uw)
          }
          checkUrlTriggerConditions(ww, Pw, Uw, Fw) {
            this.Y.checkUrlTriggerConditions(ww, Pw, Uw, Fw)
          }
          activateTrigger(ww, Pw) {
            var Uw;
            const Fw = "url" === ww ? Tu + this.group.id : cu + this.group.id;
            null === (Uw = this._instance.persistence) || void 0 === Uw || Uw.register({
              [Fw]: Pw
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Hj(ww) {
        if (ww.rrwebError) return Lj;
        if (!ww.receivedFlags) return pj;
        if (!ww.isRecordingEnabled) return Dj;
        if (ww.urlTriggerMatching.urlBlocked) return oj;
        const Pw = !0 === ww.isSampled,
          Uw = new gj([ww.eventTriggerMatching, ww.urlTriggerMatching, ww.linkedFlagMatching]).triggerStatus(ww.sessionId);
        return Pw ? uj : "trigger_activated" === Uw ? jj : "trigger_pending" === Uw ? pj : !1 === ww.isSampled ? Dj : jj
      }

      function qj(ww) {
        if (ww.rrwebError) return Lj;
        if (!ww.receivedFlags) return pj;
        if (!ww.isRecordingEnabled) return Dj;
        if (ww.urlTriggerMatching.urlBlocked) return oj;
        const Pw = new Wj([ww.eventTriggerMatching, ww.urlTriggerMatching, ww.linkedFlagMatching]).triggerStatus(ww.sessionId),
          Uw = Pw !== ej,
          Fw = gD(ww.isSampled);
        return Uw && "trigger_pending" === Pw ? pj : Uw && "trigger_disabled" === Pw || Fw && !ww.isSampled ? Dj : !0 === ww.isSampled ? uj : jj
      }

      function Mj() {
        const ww = [];
        return function(Pw, Uw) {
          if (tD(Uw) || LD(Uw)) {
            for (; ww.length > 0 && ww[ww.length - 1] !== this;) ww.pop();
            return ww.includes(Uw) ? "[Circular]" : (ww.push(Uw), Uw)
          }
          return Uw
        }
      }

      function mj(ww) {
        try {
          const Pw = JSON.stringify(ww, Mj());
          return Pw ? new Blob([Pw]).size : 0
        } catch (ww) {
          return -1
        }
      }

      function fj(ww) {
        if (hD(ww)) return 4;
        if (eD(ww)) return 0;
        switch (typeof ww) {
          case "string":
            return ww.length + 2;
          case "number":
            return String(ww).length;
          case "boolean":
            return ww ? 4 : 5;
          case "object": {
            if (LD(ww)) {
              let Pw = 2;
              for (let Uw = 0; ww.length > Uw; Uw++) {
                Uw > 0 && (Pw += 1);
                const Fw = ww[Uw];
                Pw += eD(Fw) || hD(Fw) ? 4 : fj(Fw)
              }
              return Pw
            }
            const Pw = ww;
            let Uw = 2,
              Fw = !0;
            for (const ww in Pw) {
              if (!{}.hasOwnProperty.call(Pw, ww)) continue;
              const Dw = Pw[ww];
              eD(Dw) || (Fw || (Uw += 1), Fw = !1, Uw += ww.length + 3 + fj(Dw))
            }
            return Uw
          }
          default:
            return 0
        }
      }

      function Bj(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ww.size >= Pw && ww.data.length > 1) {
          const Pw = Math.floor(ww.data.length / 2),
            Uw = ww.sizes.slice(0, Pw),
            Fw = ww.sizes.slice(Pw);
          return [Bj({
            size: Uw.reduce(((ww, Pw) => ww + Pw), 0),
            data: ww.data.slice(0, Pw),
            sizes: Uw,
            sessionId: ww.sessionId,
            windowId: ww.windowId
          }), Bj({
            size: Fw.reduce(((ww, Pw) => ww + Pw), 0),
            data: ww.data.slice(Pw),
            sizes: Fw,
            sessionId: ww.sessionId,
            windowId: ww.windowId
          })].flatMap((ww => ww))
        }
        return [ww]
      }
      var zj = Uint8Array,
        Yj = Uint16Array,
        Sj = Uint32Array,
        ij = new zj([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        kj = new zj([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        xj = new zj([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Gj = function(ww, Pw) {
          for (var Uw = new Yj(31), Fw = 0; 31 > Fw; ++Fw) Uw[Fw] = Pw += 1 << ww[Fw - 1];
          var Dw = new Sj(Uw[30]);
          for (Fw = 1; 30 > Fw; ++Fw)
            for (var uw = Uw[Fw]; Uw[Fw + 1] > uw; ++uw) Dw[uw] = uw - Uw[Fw] << 5 | Fw;
          return [Uw, Dw]
        },
        vj = Gj(ij, 2),
        Cj = vj[1];
      vj[0][28] = 258, Cj[258] = 28;
      for (var yj = Gj(kj, 0)[1], Rj = new Yj(32768), Oj = 0; 32768 > Oj; ++Oj) {
        var cj = (43690 & Oj) >>> 1 | (21845 & Oj) << 1;
        Rj[Oj] = ((65280 & (cj = (61680 & (cj = (52428 & cj) >>> 2 | (13107 & cj) << 2)) >>> 4 | (3855 & cj) << 4)) >>> 8 | (255 & cj) << 8) >>> 1
      }
      var Tj = function(ww, Pw, Uw) {
          for (var Fw = ww.length, Dw = 0, uw = new Yj(Pw); Fw > Dw; ++Dw) ++uw[ww[Dw] - 1];
          var jw, pw = new Yj(Pw);
          for (Dw = 0; Pw > Dw; ++Dw) pw[Dw] = pw[Dw - 1] + uw[Dw - 1] << 1;
          if (Uw) {
            jw = new Yj(1 << Pw);
            var ow = 15 - Pw;
            for (Dw = 0; Fw > Dw; ++Dw)
              if (ww[Dw])
                for (var Lw = Dw << 4 | ww[Dw], Kw = Pw - ww[Dw], tw = pw[ww[Dw] - 1]++ << Kw, ew = tw | (1 << Kw) - 1; ew >= tw; ++tw) jw[Rj[tw] >>> ow] = Lw
          } else
            for (jw = new Yj(Fw), Dw = 0; Fw > Dw; ++Dw) jw[Dw] = Rj[pw[ww[Dw] - 1]++] >>> 15 - ww[Dw];
          return jw
        },
        Jj = new zj(288);
      for (Oj = 0; 144 > Oj; ++Oj) Jj[Oj] = 8;
      for (Oj = 144; 256 > Oj; ++Oj) Jj[Oj] = 9;
      for (Oj = 256; 280 > Oj; ++Oj) Jj[Oj] = 7;
      for (Oj = 280; 288 > Oj; ++Oj) Jj[Oj] = 8;
      var Vj = new zj(32);
      for (Oj = 0; 32 > Oj; ++Oj) Vj[Oj] = 5;
      var rj = Tj(Jj, 9, 0),
        Ij = Tj(Vj, 5, 0),
        Xj = function(ww) {
          return (ww / 8 | 0) + (7 & ww && 1)
        },
        Nj = function(ww, Pw, Uw) {
          (null == Pw || 0 > Pw) && (Pw = 0), (null == Uw || Uw > ww.length) && (Uw = ww.length);
          var Fw = new(ww instanceof Yj ? Yj : ww instanceof Sj ? Sj : zj)(Uw - Pw);
          return Fw.set(ww.subarray(Pw, Uw)), Fw
        },
        bj = function(ww, Pw, Uw) {
          var Fw = Pw / 8 | 0;
          ww[Fw] |= Uw <<= 7 & Pw, ww[Fw + 1] |= Uw >>> 8
        },
        wp = function(ww, Pw, Uw) {
          var Fw = Pw / 8 | 0;
          ww[Fw] |= Uw <<= 7 & Pw, ww[Fw + 1] |= Uw >>> 8, ww[Fw + 2] |= Uw >>> 16
        },
        Pp = function(ww, Pw) {
          for (var Uw = [], Fw = 0; ww.length > Fw; ++Fw) ww[Fw] && Uw.push({
            s: Fw,
            f: ww[Fw]
          });
          var Dw = Uw.length,
            uw = Uw.slice();
          if (!Dw) return [new zj(0), 0];
          if (1 == Dw) {
            var jw = new zj(Uw[0].s + 1);
            return jw[Uw[0].s] = 1, [jw, 1]
          }
          Uw.sort((function(ww, Pw) {
            return ww.f - Pw.f
          })), Uw.push({
            s: -1,
            f: 25001
          });
          var pw = Uw[0],
            ow = Uw[1],
            Lw = 0,
            Kw = 1,
            tw = 2;
          for (Uw[0] = {
              s: -1,
              f: pw.f + ow.f,
              l: pw,
              r: ow
            }; Kw != Dw - 1;) pw = Uw[Uw[tw].f > Uw[Lw].f ? Lw++ : tw++], ow = Uw[Lw != Kw && Uw[tw].f > Uw[Lw].f ? Lw++ : tw++], Uw[Kw++] = {
            s: -1,
            f: pw.f + ow.f,
            l: pw,
            r: ow
          };
          var ew = uw[0].s;
          for (Fw = 1; Dw > Fw; ++Fw) uw[Fw].s > ew && (ew = uw[Fw].s);
          var Qw = new Yj(ew + 1),
            hw = Up(Uw[Kw - 1], Qw, 0);
          if (hw > Pw) {
            Fw = 0;
            var Ew = 0,
              Zw = hw - Pw,
              gw = 1 << Zw;
            for (uw.sort((function(ww, Pw) {
                return Qw[Pw.s] - Qw[ww.s] || ww.f - Pw.f
              })); Dw > Fw; ++Fw) {
              var Ww = uw[Fw].s;
              if (Pw >= Qw[Ww]) break;
              Ew += gw - (1 << hw - Qw[Ww]), Qw[Ww] = Pw
            }
            for (Ew >>>= Zw; Ew > 0;) {
              var nw = uw[Fw].s;
              Pw > Qw[nw] ? Ew -= 1 << Pw - Qw[nw]++ - 1 : ++Fw
            }
            for (; Fw >= 0 && Ew; --Fw) {
              var sw = uw[Fw].s;
              Qw[sw] == Pw && (--Qw[sw], ++Ew)
            }
            hw = Pw
          }
          return [new zj(Qw), hw]
        },
        Up = function(ww, Pw, Uw) {
          return -1 == ww.s ? Math.max(Up(ww.l, Pw, Uw + 1), Up(ww.r, Pw, Uw + 1)) : Pw[ww.s] = Uw
        },
        Fp = function(ww) {
          for (var Pw = ww.length; Pw && !ww[--Pw];);
          for (var Uw = new Yj(++Pw), Fw = 0, Dw = ww[0], uw = 1, jw = function(ww) {
              Uw[Fw++] = ww
            }, pw = 1; Pw >= pw; ++pw)
            if (ww[pw] == Dw && pw != Pw) ++uw;
            else {
              if (!Dw && uw > 2) {
                for (; uw > 138; uw -= 138) jw(32754);
                uw > 2 && (jw(uw > 10 ? uw - 11 << 5 | 28690 : uw - 3 << 5 | 12305), uw = 0)
              } else if (uw > 3) {
                for (jw(Dw), --uw; uw > 6; uw -= 6) jw(8304);
                uw > 2 && (jw(uw - 3 << 5 | 8208), uw = 0)
              }
              for (; uw--;) jw(Dw);
              uw = 1, Dw = ww[pw]
            } return [Uw.subarray(0, Fw), Pw]
        },
        Dp = function(ww, Pw) {
          for (var Uw = 0, Fw = 0; Pw.length > Fw; ++Fw) Uw += ww[Fw] * Pw[Fw];
          return Uw
        },
        jp = function(ww, Pw, Uw) {
          var Fw = Uw.length,
            Dw = Xj(Pw + 2);
          ww[Dw] = 255 & Fw, ww[Dw + 1] = Fw >>> 8, ww[Dw + 2] = 255 ^ ww[Dw], ww[Dw + 3] = 255 ^ ww[Dw + 1];
          for (var uw = 0; Fw > uw; ++uw) ww[Dw + uw + 4] = Uw[uw];
          return 8 * (Dw + 4 + Fw)
        },
        pp = function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw) {
          bj(Pw, Kw++, Uw), ++Dw[256];
          for (var tw = Pp(Dw, 15), ew = tw[0], Qw = tw[1], hw = Pp(uw, 15), Ew = hw[0], Zw = hw[1], gw = Fp(ew), Ww = gw[0], nw = gw[1], sw = Fp(Ew), aw = sw[0], Aw = sw[1], lw = new Yj(19), dw = 0; Ww.length > dw; ++dw) lw[31 & Ww[dw]]++;
          for (dw = 0; aw.length > dw; ++dw) lw[31 & aw[dw]]++;
          for (var Hw = Pp(lw, 7), qw = Hw[0], Mw = Hw[1], mw = 19; mw > 4 && !qw[xj[mw - 1]]; --mw);
          var fw, Bw, zw, Yw, Sw = Lw + 5 << 3,
            iw = Dp(Dw, Jj) + Dp(uw, Vj) + jw,
            kw = Dp(Dw, ew) + Dp(uw, Ew) + jw + 14 + 3 * mw + Dp(lw, qw) + (2 * lw[16] + 3 * lw[17] + 7 * lw[18]);
          if (iw >= Sw && kw >= Sw) return jp(Pw, Kw, ww.subarray(ow, ow + Lw));
          if (bj(Pw, Kw, 1 + (iw > kw)), Kw += 2, iw > kw) {
            fw = Tj(ew, Qw, 0), Bw = ew, zw = Tj(Ew, Zw, 0), Yw = Ew;
            var xw = Tj(qw, Mw, 0);
            for (bj(Pw, Kw, nw - 257), bj(Pw, Kw + 5, Aw - 1), bj(Pw, Kw + 10, mw - 4), Kw += 14, dw = 0; mw > dw; ++dw) bj(Pw, Kw + 3 * dw, qw[xj[dw]]);
            Kw += 3 * mw;
            for (var Gw = [Ww, aw], vw = 0; 2 > vw; ++vw) {
              var Cw = Gw[vw];
              for (dw = 0; Cw.length > dw; ++dw) bj(Pw, Kw, xw[yw = 31 & Cw[dw]]), Kw += qw[yw], yw > 15 && (bj(Pw, Kw, Cw[dw] >>> 5 & 127), Kw += Cw[dw] >>> 12)
            }
          } else fw = rj, Bw = Jj, zw = Ij, Yw = Vj;
          for (dw = 0; pw > dw; ++dw)
            if (Fw[dw] > 255) {
              var yw;
              wp(Pw, Kw, fw[257 + (yw = Fw[dw] >>> 18 & 31)]), Kw += Bw[yw + 257], yw > 7 && (bj(Pw, Kw, Fw[dw] >>> 23 & 31), Kw += ij[yw]);
              var Rw = 31 & Fw[dw];
              wp(Pw, Kw, zw[Rw]), Kw += Yw[Rw], Rw > 3 && (wp(Pw, Kw, Fw[dw] >>> 5 & 8191), Kw += kj[Rw])
            } else wp(Pw, Kw, fw[Fw[dw]]), Kw += Bw[Fw[dw]];
          return wp(Pw, Kw, fw[256]), Kw + Bw[256]
        },
        op = new Sj([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Lp = (new zj(0), function() {
          for (var ww = new Sj(256), Pw = 0; 256 > Pw; ++Pw) {
            for (var Uw = Pw, Fw = 9; --Fw;) Uw = (1 & Uw && 3988292384) ^ Uw >>> 1;
            ww[Pw] = Uw
          }
          return ww
        }()),
        Kp = function(ww, Pw, Uw) {
          for (; Uw; ++Pw) ww[Pw] = Uw, Uw >>>= 8
        };

      function tp(ww, Pw) {
        var Uw = "";
        if (!Pw && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ww);
        for (var Fw = 0; ww.length > Fw;) {
          var Dw = ww[Fw++];
          128 > Dw || Pw ? Uw += String.fromCharCode(Dw) : 224 > Dw ? Uw += String.fromCharCode((31 & Dw) << 6 | 63 & ww[Fw++]) : 240 > Dw ? Uw += String.fromCharCode((15 & Dw) << 12 | (63 & ww[Fw++]) << 6 | 63 & ww[Fw++]) : (Dw = ((15 & Dw) << 18 | (63 & ww[Fw++]) << 12 | (63 & ww[Fw++]) << 6 | 63 & ww[Fw++]) - 65536, Uw += String.fromCharCode(55296 | Dw >> 10, 56320 | 1023 & Dw))
        }
        return Uw
      }
      var ep = class {
        constructor(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Uw, Fw, Dw, uw;
          this._rrweb = ww, this.it = Pw, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ww = Date.now(),
              Pw = ww - this.ot;
            Pw > 0 ? (this.ct = Math.min(this.dt, this.ct + Pw / 1e3 * this.ht), this.ot = ww) : this.ot = ww
          }, this.ft = ww => {
            if (!this.rt[ww]) {
              var Pw, Uw;
              this.rt[ww] = !0;
              const Fw = this.vt(ww);
              null === (Pw = (Uw = this.it).onBlockedNode) || void 0 === Pw || Pw.call(Uw, ww, Fw)
            }
          }, this.yt = ww => {
            const Pw = this.vt(ww);
            if ("svg" !== (null == Pw ? void 0 : Pw.nodeName) && Pw instanceof Element) {
              const ww = Pw.closest("svg");
              if (ww) return [this._rrweb.mirror.getId(ww), ww]
            }
            return [ww, Pw]
          }, this.vt = ww => this._rrweb.mirror.Qy(ww), this.bt = ww => {
            var Pw, Uw, Fw, Dw, uw, jw, pw, ow;
            return (null !== (Pw = null === (Uw = ww.removes) || void 0 === Uw ? void 0 : Uw.length) && void 0 !== Pw ? Pw : 0) + (null !== (Fw = null === (Dw = ww.attributes) || void 0 === Dw ? void 0 : Dw.length) && void 0 !== Fw ? Fw : 0) + (null !== (uw = null === (jw = ww.texts) || void 0 === jw ? void 0 : jw.length) && void 0 !== uw ? uw : 0) + (null !== (pw = null === (ow = ww.adds) || void 0 === ow ? void 0 : ow.length) && void 0 !== pw ? pw : 0)
          }, this.throttleMutations = ww => {
            if (3 !== ww.type || 0 !== ww.data.source) return ww;
            const Pw = ww.data,
              Uw = this.bt(Pw);
            if (Pw.attributes) {
              const ww = Pw.attributes.length;
              Pw.attributes = Pw.attributes.filter((ww => {
                const [Pw] = this.yt(ww.id);
                return !this.wt.consumeRateLimit(Pw) && ww
              }));
              const Uw = ww - Pw.attributes.length;
              var Fw, Dw;
              Uw > 0 && (null === (Fw = (Dw = this.it).onDroppedAttributeMutations) || void 0 === Fw || Fw.call(Dw, Uw))
            }
            const uw = this.bt(Pw);
            if (0 === uw && Uw !== uw) return;
            if (this.kt) return ww;
            this.ut();
            const jw = fj(ww);
            var pw, ow;
            return jw > this.ct ? (null === (pw = (ow = this.it).onDroppedOversizedMutation) || void 0 === pw || pw.call(ow, jw), void this._t()) : (this.ct -= jw, ww)
          }, this._t = () => {
            if (this.St) return;
            const ww = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ww, Pw;
              this.St = void 0, this.st = Date.now(), null === (ww = (Pw = this.it).requestFullSnapshot) || void 0 === ww || ww.call(Pw)
            }), ww)
          }, this.wt = new sD({
            bucketSize: null !== (Uw = this.it.bucketSize) && void 0 !== Uw ? Uw : 100,
            refillRate: null !== (Fw = this.it.refillRate) && void 0 !== Fw ? Fw : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: zD
          }), this.dt = null !== (Dw = this.it.bytesBucketSize) && void 0 !== Dw ? Dw : 0, this.ht = null !== (uw = this.it.bytesRefillRate) && void 0 !== uw ? uw : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const jw = this.it.resyncIntervalMs;
          this.xt = ZD(jw) && Number.isFinite(jw) && jw > 0 ? jw : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(ww) {
        return 0 > ww ? Math.ceil(ww) : Math.floor(ww)
      }), Number.isInteger || (Number.isInteger = function(ww) {
        return ZD(ww) && isFinite(ww) && Math.floor(ww) === ww
      }), wD && !eD(wD.crypto) && crypto;
      let Qp = null;
      const hp = {
        At() {
          if (!hD(Qp)) return Qp;
          if (Qp = !0, eD(wD)) Qp = !1;
          else try {
            const ww = "__support__";
            hp.$t(ww, "xyz"), '"xyz"' !== hp.Ot(ww) && (Qp = !1), hp.Pt(ww)
          } catch (ww) {
            Qp = !1
          }
          return Qp
        },
        Lt(ww) {
          zD.error("sessionStorage error: ", ww)
        },
        Ot(ww) {
          try {
            return null == wD ? void 0 : wD.sessionStorage.getItem(ww)
          } catch (ww) {
            hp.Lt(ww)
          }
          return null
        },
        Dt(ww) {
          try {
            return JSON.parse(hp.Ot(ww)) || null
          } catch (ww) {}
          return null
        },
        $t(ww, Pw) {
          try {
            return null == wD || wD.sessionStorage.setItem(ww, JSON.stringify(Pw)), !0
          } catch (ww) {
            hp.Lt(ww)
          }
          return !1
        },
        Pt(ww) {
          try {
            null == wD || wD.sessionStorage.removeItem(ww)
          } catch (ww) {
            hp.Lt(ww)
          }
        }
      };
      fD.DEBUG = !1, fD.LIB_VERSION = "1.438.7", fD.LIB_NAME = "web";
      var Ep = fD,
        Zp = class {
          constructor(ww) {
            if (!ww.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ww.get_property.bind(ww), this.Nt = ww.persistence.set_property.bind(ww.persistence)
          }
          trackSize(ww, Pw) {
            this.Nt(Ju, {
              sessionId: ww,
              size: this.currentTrackedSize(ww) + Pw
            })
          }
          currentTrackedSize(ww) {
            const Pw = this.Ft(Ju);
            return tD(Uw = Pw) && QD(Uw.sessionId) && ZD(Uw.size) && Pw.sessionId === ww ? Pw.size : 0;
            var Uw
          }
        };

      function gp(ww, Pw) {
        return function(ww) {
          let Pw = 0;
          for (let Uw = 0; ww.length > Uw; Uw++) Pw = (Pw << 5) - Pw + ww.charCodeAt(Uw), Pw |= 0;
          return Math.abs(Pw)
        }(ww) % 100 < nD(100 * Pw, 0, 100, zD)
      }
      const Wp = (ww, Pw) => {
          if (!(ww => {
              try {
                new RegExp(ww)
              } catch (ww) {
                return !1
              }
              return !0
            })(Pw)) return !1;
          try {
            return new RegExp(Pw).test(ww)
          } catch (ww) {
            return !1
          }
        },
        np = ww => ww.toLowerCase(),
        sp = {
          exact: (ww, Pw) => Pw.some((Pw => ww.some((ww => Pw === ww)))),
          is_not: (ww, Pw) => Pw.every((Pw => ww.every((ww => Pw !== ww)))),
          regex: (ww, Pw) => Pw.some((Pw => ww.some((ww => Wp(Pw, ww))))),
          not_regex: (ww, Pw) => Pw.every((Pw => ww.every((ww => !Wp(Pw, ww))))),
          icontains: (ww, Pw) => Pw.map(np).some((Pw => ww.map(np).some((ww => Pw.includes(ww))))),
          not_icontains: (ww, Pw) => Pw.map(np).every((Pw => ww.map(np).every((ww => !Pw.includes(ww))))),
          gt: (ww, Pw) => Pw.some((Pw => {
            const Uw = parseFloat(Pw);
            return !isNaN(Uw) && ww.some((ww => Uw > parseFloat(ww)))
          })),
          lt: (ww, Pw) => Pw.some((Pw => {
            const Uw = parseFloat(Pw);
            return !isNaN(Uw) && ww.some((ww => Uw < parseFloat(ww)))
          }))
        },
        ap = new Set(["is_not", "not_icontains", "not_regex"]);

      function Ap(ww, Pw, Uw) {
        return !ww || 0 === ww.length || ww.every((ww => {
          const Fw = "person" === ww.type ? Uw : Pw,
            Dw = null == Fw ? void 0 : Fw[ww.key],
            uw = ww.operator || "exact";
          if (eD(Dw) || hD(Dw)) return ap.has(uw);
          const jw = sp[uw];
          return !!jw && !eD(ww.value) && !hD(ww.value) && jw(LD(ww.value) ? ww.value.map(String) : [String(ww.value)], LD(Dw) ? Dw.map(String) : [String(Dw)])
        }))
      }
      const lp = YD("[SessionRecording]");

      function dp(ww, Pw) {
        return Pw ? ww : "!" + ww
      }

      function Hp(ww, Pw) {
        return ww === Pw || ww !== "!" + Pw && null
      }
      var qp = class {
          constructor(ww, Pw, Uw, Fw, Dw, uw, jw) {
            this._instance = ww, this.Y = Pw, this.tt = Uw, this.et = Fw, this.qt = Dw, this.jt = uw, this.Bt = jw, this.zt = null, this.Ht = qj
          }
          onRemoteConfig(ww) {
            this.zt = ZD(ww.sampleRate) ? ww.sampleRate : null, "any" === ww.triggerMatchType ? (this.Ut = new gj([this.tt, this.Y]), this.Ht = Hj) : (this.Ut = new Wj([this.tt, this.Y]), this.Ht = qj), this._instance.register_for_session({
              [Nu]: ww.triggerMatchType
            }), this.Y.onConfig(ww), this.tt.onConfig(ww), this.et.onConfig(ww, ((ww, Pw) => {
              this.qt("linked_flag_matched", {
                flag: ww,
                variant: Pw
              }), this.Bt()
            }))
          }
          getStatus(ww) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ww.isSampled,
              rrwebError: ww.rrwebError,
              urlTriggerMatching: ww.urlTriggerMatching,
              eventTriggerMatching: ww.eventTriggerMatching,
              linkedFlagMatching: ww.linkedFlagMatching,
              sessionId: ww.sessionId
            })
          }
          getMinimumDuration(ww) {
            const Pw = this._instance.get_property("$session_recording_remote_config"),
              Uw = null == Pw ? void 0 : Pw.minimumDurationMilliseconds;
            return ZD(Uw) ? Uw : null
          }
          checkUrlTriggers(ww, Pw, Uw, Fw) {
            this.Y.checkUrlTriggerConditions(Pw, Uw, Fw, ww)
          }
          setupEventTriggerListeners(ww, Pw, Uw) {
            if (0 !== this.tt.K.length && ED(this.Wt)) return this.Wt = ww((ww => {
              try {
                this.tt.checkEventTriggerConditions(ww.event, Uw, Pw)
              } catch (ww) {
                lp.error("Could not activate event trigger", ww)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ww) {
            var Pw;
            const Uw = this.zt;
            var Fw, Dw;
            if (!ZD(Uw)) return null === (Fw = this._instance.persistence) || void 0 === Fw || Fw.unregister("$session_is_sampled"), void(null === (Dw = this._instance.persistence) || void 0 === Dw || Dw.unregister("$replay_sample_rate"));
            const uw = this._instance.get_property(yu),
              jw = this._instance.get_property("$replay_sample_rate"),
              pw = Hp(uw, ww),
              ow = ZD(jw) && jw !== Uw,
              Lw = eD(jw) && uw === ww,
              Kw = ow || Lw || !gD(pw),
              tw = Kw ? gp(ww, Uw) : pw;
            Kw && (tw ? this.qt("sampled") : lp.warn(`Sample rate (${Uw}) has determined that this sessionId (${ww}) will not be sent to the server.`)), null === (Pw = this._instance.persistence) || void 0 === Pw || Pw.register({
              $session_is_sampled: dp(ww, tw),
              $replay_sample_rate: hD(jw) && uw === ww ? null : Uw
            })
          }
          ensureSamplingDecision(ww) {
            if (!ZD(this.zt)) return;
            const Pw = this._instance.get_property(yu);
            gD(Hp(Pw, ww)) || this.makeSamplingDecisions(ww)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ww, Pw, Uw, Fw, Dw;
            null === (ww = this._instance.persistence) || void 0 === ww || ww.unregister("$session_recording_event_trigger_activated_session"), null === (Pw = this._instance.persistence) || void 0 === Pw || Pw.unregister("$session_recording_url_trigger_activated_session"), null === (Uw = this._instance.persistence) || void 0 === Uw || Uw.unregister("$session_is_sampled"), null === (Fw = this._instance.persistence) || void 0 === Fw || Fw.unregister("$replay_sample_rate"), null === (Dw = this._instance.persistence) || void 0 === Dw || Dw.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ww) {}
          hasPendingTriggers(ww) {
            var Pw;
            return (null === (Pw = this.Ut) || void 0 === Pw ? void 0 : Pw.triggerStatus(ww)) === tj
          }
          getPendingTriggerConditions(ww) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ww)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ww)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ww => {
              let {
                status: Pw
              } = ww;
              return Pw === tj
            })).map((ww => {
              let {
                label: Pw
              } = ww;
              return Pw
            }))
          }
          stop() {
            var ww;
            null === (ww = this.Wt) || void 0 === ww || ww.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Mp = class {
          constructor(ww, Pw, Uw, Fw, Dw) {
            this._instance = ww, this.Y = Pw, this.qt = Uw, this.Vt = Fw, this.Bt = Dw, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ww) {
            ww.triggerGroups && 0 !== ww.triggerGroups.length ? (this.Jt(ww.triggerGroups), this._instance.register_for_session({
              [Nu]: "v2_trigger_groups",
              [bu]: ww.triggerGroups.length
            }), this.Y.onConfig(ww)) : lp.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ww) {
            return function(ww) {
              if (ww.rrwebError) return Lj;
              if (!ww.receivedFlags) return pj;
              if (!ww.isRecordingEnabled) return Dj;
              if (ww.urlTriggerMatching.urlBlocked) return oj;
              const Pw = ww.triggerGroupMatchers,
                Uw = ww.triggerGroupSamplingResults;
              if (0 === Pw.length) return Dj;
              let Fw = !1,
                Dw = !1;
              for (const uw of Pw) {
                const Pw = uw.triggerStatus(ww.sessionId);
                if ("trigger_activated" === Pw) {
                  const ww = uw.group.id,
                    Pw = Uw.get(ww);
                  eD(Pw) ? zD.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ww
                  }) : !0 === Pw && (Dw = !0)
                } else "trigger_pending" === Pw && (Fw = !0)
              }
              return Dw ? uj : Fw ? pj : Dj
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ww.isSampled,
              rrwebError: ww.rrwebError,
              urlTriggerMatching: ww.urlTriggerMatching,
              eventTriggerMatching: ww.eventTriggerMatching,
              linkedFlagMatching: ww.linkedFlagMatching,
              sessionId: ww.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(ww.sessionId)
            })
          }
          getMinimumDuration(ww) {
            let Pw = null;
            for (const Uw of this.Gt)
              if ("trigger_activated" === Uw.triggerStatus(ww)) {
                const ww = Uw.group.minDurationMs;
                ZD(ww) && (hD(Pw) || Pw > ww) && (Pw = ww)
              } return Pw
          }
          checkUrlTriggers(ww, Pw, Uw, Fw) {
            this.Y.checkUrlBlocklist(Pw, Uw);
            for (const Dw of this.Gt) Dw.checkUrlTriggerConditions(Pw, Uw, (Pw => {
              this.Kt(Dw, void 0) && (Dw.activateTrigger(Pw, ww), this.updateActiveTriggers(ww), this.Bt(Pw))
            }), ww)
          }
          setupEventTriggerListeners(ww, Pw, Uw) {
            return this.Wt = ww((ww => {
              var Uw;
              if (this.Zt) return lp.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Uw = this.Wt) || void 0 === Uw || Uw.call(this), void(this.Wt = void 0);
              try {
                for (const Uw of this.Gt) Uw.checkEventTriggerConditions(ww.event, (Fw => {
                  if (!this.Kt(Uw, ww.properties)) return;
                  const Dw = (Uw.group.conditions.events || []).filter((Pw => Pw.name === ww.event)),
                    uw = this._instance.get_property(OD);
                  Dw.some((Pw => !Pw.properties || 0 === Pw.properties.length || Ap(Pw.properties, ww.properties, uw))) && (Uw.activateTrigger(Fw, Pw), this.updateActiveTriggers(Pw), this.Bt(Fw))
                }), Pw)
              } catch (ww) {
                lp.error("Could not activate event trigger for trigger groups", ww)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ww) {
            for (const Uw of this.Gt) {
              var Pw;
              const Fw = Uw.group,
                Dw = Fw.id,
                uw = Fw.sampleRate,
                jw = "$posthog_sr_group_sampling_" + Dw,
                pw = this._instance.get_property(jw);
              let ow = null,
                Lw = !1,
                Kw = !1,
                tw = !1;
              if (tD(pw)) {
                const Pw = pw.sessionId,
                  Uw = pw.sampleRate,
                  Fw = pw.sampled;
                Lw = "string" == typeof Pw && Pw !== ww, Kw = ZD(Uw) && Uw !== uw, ow = Pw === ww && ZD(Uw) && Uw === uw && gD(Fw) ? Fw : null
              } else ow = pw === ww || null, Lw = "string" == typeof pw && pw !== ww, tw = pw === ww;
              const ew = Lw || Kw || tw || !gD(ow),
                Qw = ew ? gp(ww + Dw, uw) : ow;
              ew && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Dw,
                group_name: Fw.name,
                sampleRate: uw,
                isSampled: Qw
              }), this.Qt.set(Dw, Qw), null === (Pw = this._instance.persistence) || void 0 === Pw || Pw.register({
                [jw]: {
                  sessionId: ww,
                  sampleRate: uw,
                  sampled: Qw
                }
              })
            }
            this.updateActiveTriggers(ww)
          }
          ensureSamplingDecision(ww) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var ww, Pw, Uw;
            null === (ww = this._instance.persistence) || void 0 === ww || ww.unregister("$session_is_sampled"), null === (Pw = this._instance.persistence) || void 0 === Pw || Pw.unregister("$replay_sample_rate"), null === (Uw = this._instance.persistence) || void 0 === Uw || Uw.unregister("$session_past_minimum_duration");
            for (const jw of this.Gt) {
              var Fw, Dw, uw;
              const ww = jw.group.id;
              null === (Fw = this._instance.persistence) || void 0 === Fw || Fw.unregister("$posthog_sr_group_event_trigger_" + ww), null === (Dw = this._instance.persistence) || void 0 === Dw || Dw.unregister("$posthog_sr_group_url_trigger_" + ww), null === (uw = this._instance.persistence) || void 0 === uw || uw.unregister("$posthog_sr_group_sampling_" + ww)
            }
          }
          updateActiveTriggers(ww) {
            const Pw = [];
            for (const Uw of this.Gt) {
              const Fw = Uw.group,
                Dw = Fw.id,
                uw = "trigger_activated" === Uw.triggerStatus(ww),
                jw = !0 === this.Qt.get(Dw);
              uw && Pw.push({
                id: Dw,
                name: Fw.name,
                matched: !0,
                sampled: jw
              })
            }
            this._instance.register_for_session({
              [Iu]: Pw
            })
          }
          hasPendingTriggers(ww) {
            for (const Pw of this.Gt)
              if ("trigger_pending" === Pw.triggerStatus(ww)) return !0;
            return !1
          }
          getPendingTriggerConditions(ww) {
            return this.Gt.flatMap((Pw => "trigger_pending" !== Pw.triggerStatusNoSideEffects(ww) ? [] : Pw.getPendingTriggerConditions(ww).map((ww => `trigger group "${Pw.group.name}": ${ww}`))))
          }
          stop() {
            var ww;
            null === (ww = this.Wt) || void 0 === ww || ww.call(this), this.Wt = void 0, this.Gt.forEach((ww => ww.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ww, Pw) {
            const Uw = ww.group.conditions.properties;
            return !Uw || 0 === Uw.length || Ap(Uw, Pw, this._instance.get_property(OD))
          }
          Jt(ww) {
            this.Gt.forEach((ww => ww.stop())), this.Gt = [], this.Qt.clear();
            for (const Pw of ww) {
              const ww = new dj(this._instance, Pw, ((ww, Uw) => {
                this.qt("linked_flag_matched", {
                  flag: ww,
                  variant: Uw,
                  group_id: Pw.id,
                  group_name: Pw.name
                }), this.Bt()
              }));
              this.Gt.push(ww)
            }
          }
        };
      const mp = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        fp = 1e5,
        Bp = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        zp = [],
        Yp = () => !1,
        Sp = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        ip = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        kp = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        xp = "Accommodation AdministrativeArea Country Place State".split(" "),
        Gp = {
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
            potentialAction: ip,
            publisher: kp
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
            item: zp
          },
          Offer: {
            seller: kp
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
            manufacturer: kp,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: kp,
            areaServed: xp,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: zp
          }
        },
        vp = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Gp.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Gp.Event],
          [kp, Gp.Organization],
          [xp, Gp.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Gp.Product]
        ];

      function Cp(ww, Pw) {
        return pD.call(ww, Pw) ? ww[Pw] : void 0
      }

      function yp(ww) {
        const Pw = typeof ww;
        return hD(ww) || "string" === Pw || "number" === Pw || "boolean" === Pw
      }

      function Rp(ww, Pw) {
        return Pw && function(ww) {
          return QD(ww) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ww.trim())
        }(ww) ? Pw(ww.trim()) || void 0 : ww
      }

      function Op(ww, Pw) {
        return LD(ww) && ww.every(yp) ? ww.map((ww => Rp(ww, Pw))).filter((ww => !eD(ww))) : yp(ww) ? Rp(ww, Pw) : void 0
      }

      function cp(ww, Pw) {
        if ("string" != typeof ww) return;
        const Uw = ww.trim(),
          Fw = Uw.indexOf("#"),
          Dw = 0 > Fw ? Uw : Uw.slice(Fw + 1);
        if (Dw && !(0 > Fw && (/^[a-z][a-z\d+.-]*:/i.test(Uw) || Uw.includes("/") || Uw.includes("?")))) try {
          return Pw(Dw) ? Dw : void 0
        } catch (ww) {
          return
        }
      }

      function Tp(ww) {
        if (pD.call(Gp, ww)) return Gp[ww];
        for (const [Pw, Uw] of vp)
          if (Pw.includes(ww)) return Uw
      }

      function Jp(ww, Pw, Uw) {
        Object.defineProperty(ww, Pw, {
          configurable: !0,
          enumerable: !0,
          value: Uw,
          writable: !0
        })
      }

      function Vp(ww, Pw, Uw, Fw) {
        if (LD(ww)) {
          const Dw = ww.map((ww => Vp(ww, Pw, Uw, Fw))).filter((ww => !eD(ww)));
          return Dw.length ? Dw : void 0
        }
        return rp(ww, Pw, Uw, Fw) || void 0
      }

      function rp(ww, Pw, Uw, Fw) {
        if (!tD(ww) || ! function(ww) {
            return ww.remainingNodes ? (ww.remainingNodes--, !0) : (ww.exceeded = !0, !1)
          }(Uw)) return null;
        const Dw = Cp(ww, "@type"),
          uw = function(ww) {
            const Pw = new Set,
              Uw = "string" == typeof ww ? [ww] : LD(ww) ? ww : [],
              Fw = [];
            for (const Dw of Uw) {
              if ("string" != typeof Dw) continue;
              const ww = Dw.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ww.length && Bp.test(ww) && !Pw.has(ww) && (Pw.add(ww), Fw.push(ww), 20 === Fw.length)) break
            }
            return Fw
          }(Dw),
          jw = uw.filter((ww => !!Tp(ww) && (!Fw || !Fw.length || Fw.includes(ww)))),
          pw = {};
        for (const Lw of Sp) {
          const Fw = "@type" === Lw ? uw.length ? "string" == typeof Dw ? uw[0] : uw : void 0 : "@id" === Lw ? cp(Cp(ww, Lw), Pw) : Op(Cp(ww, Lw), Uw.maskUrl);
          eD(Fw) || Jp(pw, Lw, Fw)
        }
        for (const Lw of jw) {
          const Fw = Tp(Lw);
          for (const Dw of Object.keys(Fw)) {
            const uw = Cp(ww, Dw),
              jw = Fw[Dw];
            if (!0 === jw) {
              const ww = Op(uw, Uw.maskUrl);
              eD(ww) || Jp(pw, Dw, ww)
            } else {
              const ww = Vp(uw, Pw, Uw, jw);
              eD(ww) || Jp(pw, Dw, ww)
            }
          }
        }
        const ow = Vp(Cp(ww, "@graph"), Pw, Uw);
        return eD(ow) || Jp(pw, "@graph", ow), Object.keys(pw).length ? pw : null
      }

      function Ip(ww, Pw, Uw) {
        if (!tD(ww)) return null;
        const Dw = Cp(ww, "@context");
        if ("string" != typeof Dw || !/^https?:\/\/schema\.org\/?$/.test(Dw)) return null;
        const uw = rp(ww, Pw, Uw);
        return uw ? Fw({
          "@context": "https://schema.org"
        }, uw) : null
      }

      function Xp(ww) {
        var Pw;
        return "SCRIPT" === ww.nodeName && "application/ld+json" === (null === (Pw = ww.getAttribute("type")) || void 0 === Pw ? void 0 : Pw.trim().toLowerCase())
      }

      function Np(ww, Pw, Uw) {
        if ("string" == typeof Pw ? ww.classList.contains(Pw) : Pw && Array.from(ww.classList).some((ww => (Pw.lastIndex = 0, Pw.test(ww))))) return !0;
        try {
          return !!Uw && ww.matches(Uw)
        } catch (ww) {
          return !1
        }
      }

      function bp(ww, Pw, Uw) {
        for (let Fw = ww; Fw;) {
          if (Np(Fw, Pw, Uw)) return !0;
          const ww = Fw.parentNode;
          Fw = Fw.parentElement || (ww && ww.nodeType === ww.DOCUMENT_FRAGMENT_NODE ? ww.host : null)
        }
        return !1
      }

      function wo(ww) {
        return Xp(ww) ? [ww] : ww.nodeType !== ww.ELEMENT_NODE ? [] : Array.from(ww.querySelectorAll("script")).filter(Xp)
      }

      function Po(ww) {
        return tD(ww) ? ww.network_timing : ww
      }
      const Uo = YD("[SessionRecording]"),
        Fo = [1, 2, 3, 4, 5, 6, 7, 12],
        Do = ww => ({
          rrwebMethod: ww,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function uo() {
        var ww;
        return null == uD || null === (ww = uD.__PosthogExtensions__) || void 0 === ww ? void 0 : ww.rrweb
      }

      function jo() {
        var ww;
        return null === (ww = uo()) || void 0 === ww ? void 0 : ww.record
      }

      function po(ww) {
        try {
          return JSON.stringify(ww)
        } catch (Pw) {
          if (Pw instanceof RangeError) throw Pw;
          return JSON.stringify(ww, Mj())
        }
      }

      function oo(ww) {
        return tp(function(ww, Pw) {
          void 0 === Pw && (Pw = {});
          var Uw = function() {
              var ww = 4294967295;
              return {
                p(Pw) {
                  for (var Uw = ww, Fw = 0; Pw.length > Fw; ++Fw) Uw = Lp[255 & Uw ^ Pw[Fw]] ^ Uw >>> 8;
                  ww = Uw
                },
                d: () => 4294967295 ^ ww
              }
            }(),
            Fw = ww.length;
          Uw.p(ww);
          var Dw, uw, jw, pw, ow = (pw = 10 + ((Dw = Pw).filename && Dw.filename.length + 1 || 0), function(ww, Pw, Uw, Fw, Dw, uw) {
              var jw = ww.length,
                pw = new zj(Fw + jw + 5 * (1 + Math.floor(jw / 7e3)) + 8),
                ow = pw.subarray(Fw, pw.length - 8),
                Lw = 0;
              if (!Pw || 8 > jw)
                for (var Kw = 0; jw >= Kw; Kw += 65535) {
                  var tw = Kw + 65535;
                  jw > tw ? Lw = jp(ow, Lw, ww.subarray(Kw, tw)) : (ow[Kw] = uw, Lw = jp(ow, Lw, ww.subarray(Kw, jw)))
                } else {
                  for (var ew = op[Pw - 1], Qw = ew >>> 13, hw = 8191 & ew, Ew = (1 << Uw) - 1, Zw = new Yj(32768), gw = new Yj(Ew + 1), Ww = Math.ceil(Uw / 3), nw = 2 * Ww, sw = function(Pw) {
                      return (ww[Pw] ^ ww[Pw + 1] << Ww ^ ww[Pw + 2] << nw) & Ew
                    }, aw = new Sj(25e3), Aw = new Yj(288), lw = new Yj(32), dw = 0, Hw = 0, qw = (Kw = 0, 0), Mw = 0, mw = 0; jw > Kw; ++Kw) {
                    var fw = sw(Kw),
                      Bw = 32767 & Kw,
                      zw = gw[fw];
                    if (Zw[Bw] = zw, gw[fw] = Bw, Kw >= Mw) {
                      var Yw = jw - Kw;
                      if ((dw > 7e3 || qw > 24576) && Yw > 423) {
                        Lw = pp(ww, ow, 0, aw, Aw, lw, Hw, qw, mw, Kw - mw, Lw), qw = dw = Hw = 0, mw = Kw;
                        for (var Sw = 0; 286 > Sw; ++Sw) Aw[Sw] = 0;
                        for (Sw = 0; 30 > Sw; ++Sw) lw[Sw] = 0
                      }
                      var iw = 2,
                        kw = 0,
                        xw = hw,
                        Gw = Bw - zw & 32767;
                      if (Yw > 2 && fw == sw(Kw - Gw))
                        for (var vw = Math.min(Qw, Yw) - 1, Cw = Math.min(32767, Kw), yw = Math.min(258, Yw); Cw >= Gw && --xw && Bw != zw;) {
                          if (ww[Kw + iw] == ww[Kw + iw - Gw]) {
                            for (var Rw = 0; yw > Rw && ww[Kw + Rw] == ww[Kw + Rw - Gw]; ++Rw);
                            if (Rw > iw) {
                              if (iw = Rw, kw = Gw, Rw > vw) break;
                              var Ow = Math.min(Gw, Rw - 2),
                                Tw = 0;
                              for (Sw = 0; Ow > Sw; ++Sw) {
                                var Jw = Kw - Gw + Sw + 32768 & 32767,
                                  Vw = Jw - Zw[Jw] + 32768 & 32767;
                                Vw > Tw && (Tw = Vw, zw = Jw)
                              }
                            }
                          }
                          Gw += (Bw = zw) - (zw = Zw[Bw]) + 32768 & 32767
                        }
                      if (kw) {
                        aw[qw++] = 268435456 | Cj[iw] << 18 | yj[kw];
                        var rw = 31 & Cj[iw],
                          Iw = 31 & yj[kw];
                        Hw += ij[rw] + kj[Iw], ++Aw[257 + rw], ++lw[Iw], Mw = Kw + iw, ++dw
                      } else aw[qw++] = ww[Kw], ++Aw[ww[Kw]]
                    }
                  }
                  Lw = pp(ww, ow, uw, aw, Aw, lw, Hw, qw, mw, Kw - mw, Lw)
                }
              return Nj(pw, 0, Fw + Xj(Lw) + 8)
            }(uw = ww, null == (jw = Pw).level ? 6 : jw.level, null == jw.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(uw.length)))) : 12 + jw.mem, pw, 0, !0)),
            Lw = ow.length;
          return function(ww, Pw) {
            var Uw = Pw.filename;
            if (ww[0] = 31, ww[1] = 139, ww[2] = 8, ww[8] = 2 > Pw.level ? 4 : 9 == Pw.level ? 2 : 0, ww[9] = 3, 0 != Pw.mtime && Kp(ww, 4, Math.floor(new Date(Pw.mtime || Date.now()) / 1e3)), Uw) {
              ww[3] = 8;
              for (var Fw = 0; Uw.length >= Fw; ++Fw) ww[Fw + 10] = Uw.charCodeAt(Fw)
            }
          }(ow, Pw), Kp(ow, Lw - 8, Uw.d()), Kp(ow, Lw - 4, Fw), ow
        }(function(ww) {
          var Pw = ww.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ww);
          for (var Uw = new zj(ww.length + (ww.length >>> 1)), Fw = 0, Dw = function(ww) {
              Uw[Fw++] = ww
            }, uw = 0; Pw > uw; ++uw) {
            if (Fw + 5 > Uw.length) {
              var jw = new zj(Fw + 8 + (Pw - uw << 1));
              jw.set(Uw), Uw = jw
            }
            var pw = ww.charCodeAt(uw);
            128 > pw ? Dw(pw) : 2048 > pw ? (Dw(192 | pw >>> 6), Dw(128 | 63 & pw)) : pw > 55295 && 57344 > pw ? (Dw(240 | (pw = 65536 + (1047552 & pw) | 1023 & ww.charCodeAt(++uw)) >>> 18), Dw(128 | pw >>> 12 & 63), Dw(128 | pw >>> 6 & 63), Dw(128 | 63 & pw)) : (Dw(224 | pw >>> 12), Dw(128 | pw >>> 6 & 63), Dw(128 | 63 & pw))
          }
          return Nj(Uw, 0, Fw)
        }(po(ww))), !0)
      }

      function Lo(ww) {
        return Ko.apply(this, arguments)
      }

      function Ko() {
        return Ko = uw((function*(ww) {
          const Pw = yield function(ww) {
            return MD.apply(this, arguments)
          }(po(ww), Ep.DEBUG, {
            rethrow: !0
          });
          return tp(new Uint8Array(yield Pw.arrayBuffer()), !0)
        })), Ko.apply(this, arguments)
      }
      let to, eo;
      const Qo = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let ho = !1;

      function Eo(ww) {
        var Pw;
        return LD(ww) && 0 === ww.length ? (to = null !== (Pw = to) && void 0 !== Pw ? Pw : oo([]), to) : oo(ww)
      }

      function Zo(ww) {
        return go.apply(this, arguments)
      }

      function go() {
        return (go = uw((function*(ww) {
          var Pw;
          return LD(ww) && 0 === ww.length ? to || (eo = null !== (Pw = eo) && void 0 !== Pw ? Pw : Lo([]).then((ww => (to = ww, ww))).catch((ww => {
            throw to = void 0, eo = void 0, ww
          })), eo) : Lo(ww)
        }))).apply(this, arguments)
      }

      function Wo(ww) {
        return Qo && !ho && function(ww) {
          return 2 === ww.type || 3 === ww.type && (0 === ww.data.source || 8 === ww.data.source)
        }(ww)
      }

      function no(ww) {
        return {
          event: ww,
          size: fj(ww)
        }
      }

      function so(ww, Pw) {
        return Fw(Fw({}, ww), {}, {
          data: Pw,
          cv: "2024-10"
        })
      }

      function ao(ww, Pw) {
        return Fw(Fw({}, ww), {}, {
          cv: "2024-10",
          data: Fw(Fw({}, ww.data), Pw)
        })
      }

      function Ao(ww) {
        try {
          if (2 === ww.type) return no(so(ww, oo(ww.data)));
          if (3 === ww.type && 0 === ww.data.source) return no(ao(ww, {
            texts: Eo(ww.data.texts),
            attributes: Eo(ww.data.attributes),
            removes: Eo(ww.data.removes),
            adds: Eo(ww.data.adds)
          }));
          if (3 === ww.type && 8 === ww.data.source) return no(ao(ww, {
            adds: ww.data.adds ? oo(ww.data.adds) : void 0,
            removes: ww.data.removes ? oo(ww.data.removes) : void 0
          }))
        } catch (ww) {
          Uo.warn("could not compress event - will use uncompressed event", ww)
        }
        return {
          event: ww,
          size: mj(ww)
        }
      }

      function Ho() {
        return (Ho = uw((function*(ww) {
          try {
            if (2 === ww.type) return no(so(ww, yield Lo(ww.data)));
            if (3 === ww.type && 0 === ww.data.source) {
              const [Pw, Uw, Fw, Dw] = yield Promise.all([Zo(ww.data.texts), Zo(ww.data.attributes), Zo(ww.data.removes), Zo(ww.data.adds)]);
              return no(ao(ww, {
                texts: Pw,
                attributes: Uw,
                removes: Fw,
                adds: Dw
              }))
            }
            if (3 === ww.type && 8 === ww.data.source) {
              const [Pw, Uw] = yield Promise.all([ww.data.adds ? Lo(ww.data.adds) : void 0, ww.data.removes ? Lo(ww.data.removes) : void 0]);
              return no(ao(ww, {
                adds: Pw,
                removes: Uw
              }))
            }
          } catch (Pw) {
            return (ww => {
              if (!ww || "object" != typeof ww) return !1;
              const Pw = "name" in ww ? String(ww.name) : "";
              return (ww => !(!ww || "object" != typeof ww) && "NotReadableError" === ("name" in ww ? String(ww.name) : ""))(ww) || Pw === AD
            })(Pw) && (ho = !0), Uo.warn("could not compress event asynchronously - trying synchronous compression", Pw), Ao(ww)
          }
          return {
            event: ww,
            size: mj(ww)
          }
        }))).apply(this, arguments)
      }

      function qo(ww, Pw) {
        return 5 === ww.type && ww.data.tag === Pw
      }

      function Mo(ww) {
        return qo(ww, "sessionIdle")
      }

      function mo(ww) {
        return qo(ww, "$session_ending")
      }

      function fo(ww) {
        return qo(ww, "$session_starting")
      }
      var Bo = class {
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
          return Hp(this._instance.get_property(yu), this.sessionId)
        }
        get zt() {
          var ww;
          const Pw = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.sampleRate;
          return ZD(Pw) ? Pw : null
        }
        get ie() {
          var ww, Pw;
          return null !== (ww = null === (Pw = this.re) || void 0 === Pw ? void 0 : Pw.getMinimumDuration(this.sessionId)) && void 0 !== ww ? ww : null
        }
        constructor(ww, Pw) {
          this._instance = ww, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ww, Pw, Uw) => {
            var Fw, Dw, uw, jw;
            if (!Uw) return;
            if (ww === this.Xt && Pw === this.je) return;
            const pw = !Uw.noSessionId && (Uw.activityTimeout || Uw.sessionPastMaximumLength),
              ow = this.Xt,
              Lw = this.je;
            var Kw;
            if (pw && this.Vt("$session_ending", {
                currentSessionId: ow,
                currentWindowId: Lw,
                nextSessionId: ww,
                nextWindowId: Pw,
                changeReason: Uw,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Kw = this.Be) || void 0 === Kw ? void 0 : Kw.currentTrackedSize(ow)
              }), null === (Fw = this._instance.persistence) || void 0 === Fw || Fw.unregister("$debug_first_full_snapshot_timestamp"), null === (Dw = uo()) || void 0 === Dw || null === (uw = Dw.resetMaxDepthState) || void 0 === uw || uw.call(Dw), this.Vt("$session_id_change", {
                sessionId: ww,
                windowId: Pw,
                changeReason: Uw
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ww && this.je === Pw)) {
              const Pw = this.Xt !== ww && !1 !== this.de;
              this.de = "unknown", this.He(Pw)
            }
            pw && this.Vt("$session_starting", {
              previousSessionId: ow,
              previousWindowId: Lw,
              nextSessionId: ww,
              nextWindowId: Pw,
              changeReason: Uw,
              lastActivityTimestamp: this.le
            }), null === (jw = this.re) || void 0 === jw || jw.makeSamplingDecisions(ww)
          }, this.Ue = !1, this.We = () => {
            var ww;
            return (null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ww, Pw;
            if (0 === this.Rt.data.length) return null;
            const Uw = null === (ww = this.Rt.data[0]) || void 0 === ww ? void 0 : ww.timestamp,
              Fw = null === (Pw = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Pw ? void 0 : Pw.timestamp;
            return ZD(Uw) && ZD(Fw) ? Fw - Uw : null
          }, this.Ge = () => {
            var ww, Pw;
            const Uw = this.ie;
            if (!ZD(Uw)) return !1;
            if (null === (ww = null === (Pw = this._instance.config.session_recording) || void 0 === Pw ? void 0 : Pw.strictMinimumDuration) || void 0 === ww || !ww) {
              const ww = this.Qe;
              return ZD(ww) && ww >= 0 && Uw > ww
            }
            if (this.We()) return !1;
            const Fw = this.Ve();
            return !!hD(Fw) || Uw > Fw || (null === (Dw = this._instance.persistence) || void 0 === Dw || Dw.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Dw
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == UD ? void 0 : UD.visibilityState) && ("visible" === UD.visibilityState && (this.Je = !0), this.Vt("window " + UD.visibilityState, {}))
          }, this.Je = null == Pw || Pw;
          const {
            sessionId: Uw,
            windowId: Fw,
            sessionStartTimestamp: Dw
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Uw, this.je = Fw, this._sessionStartTimestamp = Dw, this.et = new Aj(this._instance), this.Y = new aj(this._instance), this.tt = new lj(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Uo.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Zp(this._instance)
        }
        setDocumentWasEverVisible(ww) {
          ww && (this.Je = !0)
        }
        get ln() {
          var ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow;
          const Lw = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.masking,
            Kw = {
              maskAllInputs: null === (Pw = this._instance.config.session_recording) || void 0 === Pw ? void 0 : Pw.maskAllInputs,
              maskTextSelector: null === (Uw = this._instance.config.session_recording) || void 0 === Uw ? void 0 : Uw.maskTextSelector,
              blockSelector: null === (Fw = this._instance.config.session_recording) || void 0 === Fw ? void 0 : Fw.blockSelector,
              maskAllElementAttributes: null === (Dw = this._instance.config.session_recording) || void 0 === Dw ? void 0 : Dw.maskAllElementAttributes
            },
            tw = null !== (uw = null == Kw ? void 0 : Kw.maskAllInputs) && void 0 !== uw ? uw : null == Lw ? void 0 : Lw.maskAllInputs,
            ew = null !== (jw = null == Kw ? void 0 : Kw.maskTextSelector) && void 0 !== jw ? jw : null == Lw ? void 0 : Lw.maskTextSelector,
            Qw = null !== (pw = null == Kw ? void 0 : Kw.blockSelector) && void 0 !== pw ? pw : null == Lw ? void 0 : Lw.blockSelector,
            hw = null !== (ow = null == Kw ? void 0 : Kw.maskAllElementAttributes) && void 0 !== ow ? ow : null == Lw ? void 0 : Lw.maskAllElementAttributes;
          return eD(tw) && eD(ew) && eD(Qw) && eD(hw) ? void 0 : {
            maskAllInputs: null == tw || tw,
            maskTextSelector: ew,
            blockSelector: Qw,
            maskAllElementAttributes: hw
          }
        }
        un() {
          var ww;
          if (this.xe) return;
          const Pw = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.masking;
          if (ED(Pw)) return;
          const Uw = this._instance.config.session_recording,
            Fw = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ww => {
              const Fw = null == Uw ? void 0 : Uw[ww],
                Dw = Pw[ww];
              return !eD(Fw) && Fw !== Dw
            }));
          0 !== Fw.length && (this.xe = !0, Uo.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Fw.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Uw ? void 0 : Uw.maskAllInputs,
              maskTextSelector: null == Uw ? void 0 : Uw.maskTextSelector,
              blockSelector: null == Uw ? void 0 : Uw.blockSelector,
              maskAllElementAttributes: null == Uw ? void 0 : Uw.maskAllElementAttributes
            },
            project: Pw
          }))
        }
        get cn() {
          var ww;
          return nD(null === (ww = this._instance.config.session_recording.canvasCapture) || void 0 === ww ? void 0 : ww.resolutionScale, .1, 1, YD("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ww, Pw, Uw, Fw, Dw, uw, jw;
          const pw = this._instance.config.session_recording.captureCanvas,
            ow = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.canvasRecording,
            Lw = null !== (Pw = null !== (Uw = null == pw ? void 0 : pw.recordCanvas) && void 0 !== Uw ? Uw : null == ow ? void 0 : ow.enabled) && void 0 !== Pw && Pw,
            Kw = null !== (Fw = null !== (Dw = null == pw ? void 0 : pw.canvasFps) && void 0 !== Dw ? Dw : null == ow ? void 0 : ow.fps) && void 0 !== Fw ? Fw : 4;
          let tw = null !== (uw = null !== (jw = null == pw ? void 0 : pw.canvasQuality) && void 0 !== jw ? jw : null == ow ? void 0 : ow.quality) && void 0 !== uw ? uw : .4;
          if ("string" == typeof tw) {
            const ww = parseFloat(tw);
            tw = isNaN(ww) ? .4 : ww
          }
          return {
            enabled: Lw,
            fps: nD(Kw, 0, 12, YD("canvas recording fps"), 4),
            quality: nD(tw, 0, 1, YD("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ww;
          const Pw = !!(null === (ww = this.ne) || void 0 === ww ? void 0 : ww.consoleLogRecordingEnabled),
            Uw = this._instance.config.enable_recording_console_log;
          return null != Uw ? Uw : Pw
        }
        get gt() {
          var ww, Pw, Uw;
          const Fw = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.networkPayloadCapture,
            Dw = {
              recordHeaders: null === (Pw = this._instance.config.session_recording) || void 0 === Pw ? void 0 : Pw.recordHeaders,
              recordBody: null === (Uw = this._instance.config.session_recording) || void 0 === Uw ? void 0 : Uw.recordBody
            },
            uw = (null == Dw ? void 0 : Dw.recordHeaders) || (null == Fw ? void 0 : Fw.recordHeaders),
            jw = (null == Dw ? void 0 : Dw.recordBody) || (null == Fw ? void 0 : Fw.recordBody),
            pw = Po(this._instance.config.capture_performance),
            ow = Po(null == Fw ? void 0 : Fw.capturePerformance),
            Lw = !!(gD(pw) ? pw : ow);
          return uw || jw || Lw ? {
            recordHeaders: uw,
            recordBody: jw,
            recordPerformance: Lw
          } : void 0
        }
        vn() {
          var ww, Pw;
          const Uw = [],
            Dw = null === (ww = uD.__PosthogExtensions__) || void 0 === ww || null === (ww = ww.rrwebPlugins) || void 0 === ww ? void 0 : ww.getRecordConsolePlugin;
          Dw && this.hn && Uw.push(Dw());
          const uw = null === (Pw = uD.__PosthogExtensions__) || void 0 === Pw || null === (Pw = Pw.rrwebPlugins) || void 0 === Pw ? void 0 : Pw.getRecordNetworkPlugin;
          if (this.gt && KD(uw))
            if (!kD.includes(FD.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ww = KD(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Uw.push(uw(Fw(Fw({}, ((ww, Pw, Uw) => {
                const Dw = {
                    payloadSizeLimitBytes: wu.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...wu.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Pw.payloadHostDenyList || [], ...wu.payloadHostDenyList]
                  },
                  uw = !1 !== ww.session_recording.recordHeaders && Pw.recordHeaders,
                  jw = !1 !== ww.session_recording.recordBody && Pw.recordBody,
                  pw = !1 !== ww.capture_performance && Pw.recordPerformance,
                  ow = (ww => {
                    const Pw = bD(ww);
                    return ww => ((null == ww ? void 0 : ww.requestBody) && (ww.requestBody = ju(ww.requestBody, ww.requestHeaders, Pw, "Request")), (null == ww ? void 0 : ww.responseBody) && (ww.responseBody = ju(ww.responseBody, ww.responseHeaders, Pw, "Response")), ww)
                  })(Dw),
                  Lw = Pw => {
                    return ow(((ww, Pw, Uw) => {
                      var Fw;
                      if (null == Uw ? void 0 : Uw(ww.name)) return;
                      const Dw = xD(ww.name);
                      let uw = 0 === Pw.indexOf("http") ? null === (Fw = xD(Pw)) || void 0 === Fw ? void 0 : Fw.pathname : Pw;
                      "/" === uw && (uw = "");
                      const jw = null == Dw ? void 0 : Dw.pathname.replace(uw || "", "");
                      return Dw && jw && uu.some((ww => 0 === jw.indexOf(ww))) ? void 0 : ww
                    })((Du((Fw = Pw).requestHeaders), Du(Fw.responseHeaders), Fw), ww.api_host, Uw));
                    var Fw
                  },
                  Kw = KD(ww.session_recording.maskNetworkRequestFn);
                return Kw && KD(ww.session_recording.maskCapturedNetworkRequestFn) ? zD.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Kw && (ww.session_recording.maskCapturedNetworkRequestFn = Pw => {
                  const Uw = ww.session_recording.maskNetworkRequestFn({
                    url: Pw.name
                  });
                  return !Uw && Pw.isInitial ? Uw : Fw(Fw({}, Pw), {}, {
                    name: null == Uw ? void 0 : Uw.url
                  })
                }), Dw.maskRequestFn = KD(ww.session_recording.maskCapturedNetworkRequestFn) ? Pw => {
                  var Uw, Fw;
                  const Dw = Lw(Pw);
                  if (!Dw) return;
                  const uw = Dw.isInitial ? {
                      name: "",
                      entryType: Dw.entryType,
                      startTime: Dw.startTime,
                      duration: Dw.duration,
                      endTime: Dw.endTime,
                      timeOrigin: Dw.timeOrigin,
                      timestamp: Dw.timestamp,
                      isInitial: !0
                    } : void 0,
                    jw = null === (Uw = (Fw = ww.session_recording).maskCapturedNetworkRequestFn) || void 0 === Uw ? void 0 : Uw.call(Fw, Dw);
                  return ED(jw) && uw ? (ou.add(uw), uw) : null != jw ? jw : void 0
                } : ww => function(ww) {
                  if (!eD(ww)) return ww.requestBody = pu(ww.requestBody, "Request"), ww.responseBody = pu(ww.responseBody, "Response"), ww
                }(Lw(ww)), Fw(Fw(Fw({}, wu), Dw), {}, {
                  recordHeaders: uw,
                  recordBody: jw,
                  recordPerformance: pw,
                  recordInitialRequests: pw,
                  streamNetworkBody: !0 === ww.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.gt, ww)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Uo.info("NetworkCapture not started because we are on localhost.");
          return Uw
        }
        pn(ww) {
          return this._instance.config.disable_capture_url_hashes ? aD(ww) : ww
        }
        mn(ww) {
          const Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? aD(ww) : this.pn(ww),
            Uw = this._instance.config.mask_personal_data_properties ? [...mp, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ww, Pw) {
            if (!ww || !Pw || !Pw.length) return ww;
            const Uw = ww.split("#"),
              Fw = Uw[1],
              Dw = (Uw[0] || "").split("?"),
              uw = Dw[1],
              jw = Dw[0],
              pw = (uw || "").split("&"),
              ow = [];
            for (let Kw = 0; pw.length > Kw; Kw++) {
              const ww = pw[Kw].split("=");
              LD(ww) && (Pw.includes(ww[0]) ? ow.push(ww[0] + "=<masked>") : ow.push(pw[Kw]))
            }
            let Lw = jw;
            return null != uw && (Lw += "?" + ow.join("&")), null != Fw && (Lw += "#" + Fw), Lw
          }(Pw, Uw))
        }
        gn(ww) {
          const Pw = this._instance.config.session_recording;
          if (Pw.maskCapturedNetworkRequestFn) {
            var Uw;
            const Fw = Pw.maskCapturedNetworkRequestFn({
              name: ww
            });
            return null !== (Uw = null == Fw ? void 0 : Fw.name) && void 0 !== Uw ? Uw : null == Fw ? void 0 : Fw.url
          }
          if (Pw.maskNetworkRequestFn) {
            const Uw = Pw.maskNetworkRequestFn({
              url: ww
            });
            return null == Uw ? void 0 : Uw.url
          }
          return ww
        }
        yn(ww) {
          try {
            return ww.rrwebMethod(), !0
          } catch (Pw) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ww.enqueuedAt || Date.now(),
              attempt: ww.attempt + 1,
              rrwebMethod: ww.rrwebMethod
            }) : Uo.warn("could not emit queued rrweb event.", Pw, ww), !1
          }
        }
        Vt(ww, Pw) {
          return this.yn(Do((() => jo().addCustomEvent(ww, Pw))))
        }
        bn() {
          var ww;
          return this.ae && !0 === (null === (ww = this._instance.config.session_recording) || void 0 === ww ? void 0 : ww.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ww) {
          if (!this.bn()) return !1;
          try {
            const Pw = jo();
            return !!Pw && (Pw.addCustomEvent("$json_ld", ww), this.bn())
          } catch (ww) {
            return !1
          }
        }
        kn() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Pw;
            return null === (Pw = this._n) || void 0 === Pw ? void 0 : Pw.scan(ww)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !wD) return;
            const ww = new URL(wD.location.href),
              Pw = this.mn(ww.origin + ww.pathname + ww.search);
            this.xn !== Pw && (this.xn = Pw, this.Vt("$url_changed", {
              href: Pw
            }))
          } catch (ww) {}
        }
        Cn() {
          if (this.ce.length) {
            const ww = [...this.ce];
            this.ce = [], ww.forEach((ww => {
              Date.now() - ww.enqueuedAt > 2e3 || this.yn(ww)
            }))
          }
        }
        jt() {
          return this.yn(Do((() => jo().takeFullSnapshot())))
        }
        get In() {
          var ww, Pw, Uw;
          if ((null === (ww = this.re) || void 0 === ww ? void 0 : ww.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Fw;
            const ww = null === (Fw = this._instance.config.session_recording) || void 0 === Fw ? void 0 : Fw.trigger_pending_buffer_interval_millis;
            return ZD(ww) && Number.isFinite(ww) && ww >= 1e3 && 36e5 >= ww ? ww : 6e4
          }
          return null !== (Pw = null === (Uw = this._instance.config.session_recording) || void 0 === Uw ? void 0 : Uw.full_snapshot_interval_millis) && void 0 !== Pw ? Pw : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const ww = this.In;
          ww && (this.Tn = setInterval((() => {
            this.jt()
          }), ww))
        }
        Bt(ww) {
          "event" === ww && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var ww;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ww = this._n) || void 0 === ww || ww.scan(), clearInterval(this.Tn), Uo.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ww;
          this.Y.urlBlocked && (null === (ww = this._n) || void 0 === ww || ww.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Uo.info("recording resumed"))
        }
        $n(ww, Pw) {
          var Uw;
          if ("event" === ww && this.Rn(), !this.ue && (null === (Uw = this.re) || void 0 === Uw ? void 0 : Uw.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Fw, Dw;
              const Uw = "url" === ww ? Ru : Ou;
              null === (Fw = this._instance.persistence) || void 0 === Fw || Fw.register({
                [Uw]: this.sessionId
              }), null === (Dw = this.re) || void 0 === Dw || Dw.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ww + "_trigger_matched", {
                ["url" === ww ? "matchedUrl" : "matchedEvent"]: Pw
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
          const ww = this._instance.get_property("$session_recording_remote_config");
          if (!ww) return;
          let Pw;
          try {
            Pw = tD(ww) ? ww : JSON.parse(ww)
          } catch (ww) {
            return void Uo.warn("persisted remote config for session recording is invalid and will be ignored", ww)
          }
          if (!this.isStarted && !this.Ue) {
            var Uw;
            const Fw = null !== (Uw = Pw.cache_timestamp) && void 0 !== Uw ? Uw : Date.now();
            if (Date.now() - Fw > 36e5) return void Uo.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Fw,
              persistedConfig: ww
            })
          }
          return Pw
        }
        On(ww, Pw, Uw) {
          this._instance.get_property(ww) && (Pw(), Uw())
        }
        start(ww) {
          var Pw, Uw;
          const Fw = this.ne;
          if (!Fw) return void Uo.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ww = !1 !== this.de && !this.we;
            this.Ke(ww ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ww, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Dw,
            windowId: uw,
            sessionStartTimestamp: jw
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Dw, this.je = uw, this._sessionStartTimestamp = jw, this.Ln(), null === (Pw = this._instance.persistence) || void 0 === Pw || Pw.unregister("$debug_first_full_snapshot_timestamp"), (null == Fw ? void 0 : Fw.endpoint) && (this.oe = null == Fw ? void 0 : Fw.endpoint), this.re = 2 === (null == Fw ? void 0 : Fw.version) && (null == Fw ? void 0 : Fw.triggerGroups) && Fw.triggerGroups.length > 0 ? new Mp(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new qp(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Fw), null === (Uw = this.Wt) || void 0 === Uw || Uw.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ww, Pw) => this.$n(ww, Pw))), this.On(xu, (() => {
            this.overrideSampling()
          }), (() => {
            var ww;
            return null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.unregister(xu)
          })), this.On(Gu, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ww;
            return null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.unregister(Gu)
          })), this.On(Cu, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ww;
            return null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.unregister(Cu)
          })), this.On(vu, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ww;
            return null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.unregister(vu)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (iD(wD, "beforeunload", this.Ze), iD(wD, "pagehide", this.en), iD(wD, "offline", this.nn), iD(wD, "online", this.rn), iD(UD, "visibilitychange", this.sn), !this.De && KD(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && KD(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ww, Pw, Uw) => {
              var Fw;
              null === (Fw = this.Ne) || void 0 === Fw || Fw.call(this), this.Ne = void 0, this.qe(ww, Pw, Uw)
            }))
          })) : KD(this.Yt.on) || Uo.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), ED(this.Le) && (this.Le = this._instance.on("eventCaptured", (ww => {
            try {
              if ("$pageview" === ww.event) {
                const Pw = (null == ww ? void 0 : ww.properties.$current_url) ? this.mn(ww.properties.$current_url) : "";
                if (!Pw) return;
                this.Vt("$pageview", {
                  href: Pw
                })
              }
            } catch (ww) {
              Uo.error("Could not add $pageview to rrweb session", ww)
            }
          }))), "active" === this.status && this.qt(ww || "recording_initialized"))
        }
        Fn() {
          var ww, Pw, Uw, Fw, Dw, uw;
          null == wD || wD.removeEventListener("beforeunload", this.Ze), null == wD || wD.removeEventListener("pagehide", this.en), null == wD || wD.removeEventListener("offline", this.nn), null == wD || wD.removeEventListener("online", this.rn), null == UD || UD.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ww = this.Le) || void 0 === ww || ww.call(this), this.Le = void 0, null === (Pw = this.Wt) || void 0 === Pw || Pw.call(this), this.Wt = void 0, null === (Uw = this.De) || void 0 === Uw || Uw.call(this), this.De = void 0, null === (Fw = this.Fe) || void 0 === Fw || Fw.call(this), this.Fe = void 0, null === (Dw = this.Ne) || void 0 === Dw || Dw.call(this), this.Ne = void 0, null === (uw = this.re) || void 0 === uw || uw.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ww, Pw;
          null === (ww = this.Bn) || void 0 === ww || ww.stop(), this.ce = [], null === (Pw = this._n) || void 0 === Pw || Pw.stop(), this._n = void 0, this.ae = !1;
          try {
            var Uw;
            null === (Uw = this.se) || void 0 === Uw || Uw.call(this)
          } catch (ww) {
            Uo.warn("could not stop rrweb", ww)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ww = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ww === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Uo.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Uo.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Uo.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(ww) {
          this.Ue = !0, this.le = Date.now();
          try {
            var Pw, Uw;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Pw = uo()) || void 0 === Pw || null === (Uw = Pw.resetSnapshotCostState) || void 0 === Uw || Uw.call(Pw), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ww ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ww) {
          let {
            preserveLogDedup: Pw = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !eD(ww), this.Hn = ww, eD(ww)) return void(Pw || (this.Vn = void 0));
          if (this.Ue) return;
          const Uw = `${this.sessionId}:${ww}`;
          Uw !== this.Vn && (this.Vn = Uw, Uo.info(`holding buffer: ${ww}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ww = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ww && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Uo.info("discarded")
        }
        Qn(ww, Pw, Uw, Fw, Dw) {
          if (-1 === Uw) return this.me += 1, void Uo.warn("could not stringify event - dropping it to keep the rest of the recording");
          const uw = {
            $snapshot_bytes: Uw,
            $snapshot_data: Pw,
            $session_id: Fw,
            $window_id: Dw
          };
          "disabled" !== this.status ? (this.Zn(ww, Fw), this.Jn(uw)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ww) {
            this.Se || (this.Se = !0, Uo.error("could not track full snapshot cost", ww))
          }
        }
        Xn() {
          var ww, Pw;
          const Uw = null === (ww = uo()) || void 0 === ww || null === (Pw = ww.getLastSnapshotCost) || void 0 === Pw ? void 0 : Pw.call(ww);
          Uw && Uw !== this.Wn && (this.Wn = Uw, 500 > Uw.durationMs || Uo.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Uw.durationMs),
            stylesheetMs: Math.round(Uw.stylesheetMs),
            nodeCount: Uw.nodeCount,
            cssRuleCount: Uw.cssRuleCount,
            nonDeferrableCssRuleCount: Uw.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Uw.deferredStylesheetCount
          }))
        }
        Zn(ww, Pw) {
          2 !== ww.type ? 3 === ww.type && (eD(this.Te) || this.Te === Pw || this.Re === Pw || (this.Re = Pw, Uo.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Pw
          }), this.jt())) : this.Te = Pw
        }
        Yn(ww) {
          ww.counted && ww.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ww.counted = !1, this.Ae = this.Ae.filter((Pw => Pw !== ww))
        }
        ti(ww, Pw, Uw) {
          ww.processed || ww.generation !== this.Oe || (ww.processed = !0, this.Qn(ww.event, Pw, Uw, ww.targetSessionId, ww.targetWindowId))
        }
        ei(ww) {
          try {
            let Pw, Uw = ww.event;
            if (ww.compressionEnabled) try {
              ({
                event: Uw,
                size: Pw
              } = Ao(ww.event))
            } catch (ww) {
              Uo.warn("could not process queued compression event - will use uncompressed event", ww)
            }
            eD(Pw) && (Pw = mj(ww.event));
            try {
              this.ti(ww, Uw, Pw)
            } catch (ww) {
              Uo.warn("could not capture queued compression event", ww)
            }
          } finally {
            this.Yn(ww)
          }
        }
        Xe() {
          [...this.Ae].forEach((ww => {
            try {
              this.ei(ww)
            } catch (ww) {
              Uo.warn("could not drain queued compression event", ww)
            }
          }))
        }
        ni(ww, Pw, Uw, Fw) {
          var Dw = this;
          const jw = {
            event: ww,
            compressionEnabled: Pw,
            targetSessionId: Uw,
            targetWindowId: Fw,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(jw), this.$e += 1;
          const pw = (ow = uw((function*() {
            try {
              if (jw.processed) return;
              let Uw, Fw;
              try {
                const Dw = Pw ? Wo(ww) ? yield function(ww) {
                  return Ho.apply(this, arguments)
                }(ww): Ao(ww): {
                  event: ww,
                  size: mj(ww)
                };
                Uw = Dw.event, Fw = Dw.size
              } catch (Pw) {
                Uo.warn("could not process queued compression event - will use uncompressed event", Pw), Uw = ww, Fw = mj(ww)
              }
              Dw.ti(jw, Uw, Fw)
            } finally {
              Dw.Yn(jw)
            }
          })), function() {
            return ow.apply(this, arguments)
          });
          var ow;
          this.jn = this.jn ? this.jn.catch((() => {})).then(pw) : pw()
        }
        onRRwebEmit(ww) {
          var Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, ew;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ww || !tD(ww)) return;
          if (4 === ww.type) {
            const Pw = this.mn(ww.data.href);
            if (this.xn = Pw, !Pw) return;
            ww.data.href = Pw
          } else this.Sn();
          if (null === (Pw = this.re) || void 0 === Pw || Pw.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ww, Pw) => this.$n(ww, Pw))), this.Y.urlBlocked && (5 !== (Kw = ww).type || "recording paused" !== Kw.data.tag)) return;
          2 === ww.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (tw = this.Bn) || void 0 === tw || tw.reset(), null === (ew = this._instance.persistence) || void 0 === ew || ew.register_once({
            $debug_first_full_snapshot_timestamp: ww.timestamp
          }, void 0));
          const Qw = 2 === ww.type && (null === (Uw = this.re) || void 0 === Uw ? void 0 : Uw.hasPendingTriggers(this.sessionId));
          Qw && this.ii();
          const hw = this.Bn ? this.Bn.throttleMutations(ww) : ww;
          if (!hw) return void(!0 === this.de && this.he++);
          const Ew = function(ww) {
              const Pw = ww;
              if (Pw && tD(Pw) && 6 === Pw.type && tD(Pw.data) && "rrweb/console@1" === Pw.data.plugin) {
                Pw.data.payload.payload.length > 10 && (Pw.data.payload.payload = Pw.data.payload.payload.slice(0, 10), Pw.data.payload.payload.push("...[truncated]"));
                const Uw = [];
                for (let ww = 0; Pw.data.payload.payload.length > ww; ww++) Uw.push(Pw.data.payload.payload[ww] && Pw.data.payload.payload[ww].length > 2e3 ? Pw.data.payload.payload[ww].slice(0, 2e3) + "...[truncated]" : Pw.data.payload.payload[ww]);
                return Pw.data.payload.payload = Uw, ww
              }
              return ww
            }(hw),
            Zw = function(ww) {
              return mo(ww) ? ww.data.payload : null
            }(Ew),
            gw = function(ww) {
              return fo(ww) ? ww.data.payload : null
            }(Ew),
            Ww = function(ww) {
              return Mo(ww) ? ww.data.payload : null
            }(Ew);
          Zw || gw ? (null == Zw ? void 0 : Zw.lastActivityTimestamp) && (Ew.timestamp = Zw.lastActivityTimestamp) : (null == Ww ? void 0 : Ww.sessionId) || this.ri(Ew);
          const nw = null !== (Fw = null !== (Dw = null !== (uw = null == Zw ? void 0 : Zw.currentSessionId) && void 0 !== uw ? uw : null == gw ? void 0 : gw.nextSessionId) && void 0 !== Dw ? Dw : null == Ww ? void 0 : Ww.sessionId) && void 0 !== Fw ? Fw : this.Xt,
            sw = null !== (jw = null !== (pw = null !== (ow = null == Zw ? void 0 : Zw.currentWindowId) && void 0 !== ow ? ow : null == gw ? void 0 : gw.nextWindowId) && void 0 !== pw ? pw : null == Ww ? void 0 : Ww.windowId) && void 0 !== jw ? jw : this.je;
          if (!0 === this.de && ! function(ww) {
              return Mo(ww) || mo(ww) || fo(ww)
            }(Ew)) return void(function(ww) {
            return 2 === ww.type || 4 === ww.type || 3 === ww.type && 9 !== ww.data.source
          }(Ew) && this.he++);
          2 === Ew.type && (this.he = 0), Ww && (Ew.timestamp = Ww.lastActivityTimestamp + Ww.threshold);
          const aw = this.ae;
          this.ae = !0, Qw ? this.kn(!0) : aw || this.kn();
          const Aw = null === (Lw = this._instance.config.session_recording.compress_events) || void 0 === Lw || Lw;
          if (5 === Ew.type && "$json_ld" === Ew.data.tag) {
            let Pw;
            try {
              Pw = wD ? this.mn(wD.location.href) : void 0
            } catch (ww) {}
            Ew.data.href = Pw
          }
          if (this.$e > 0 || Aw && Wo(Ew)) return void this.ni(Ew, Aw, nw, sw);
          const {
            event: lw,
            size: dw
          } = Aw ? Ao(Ew) : {
            event: Ew,
            size: mj(Ew)
          };
          this.Qn(Ew, lw, dw, nw, sw)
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
          }) : Dj
        }
        log(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Uw;
          null === (Uw = this._instance.sessionRecording) || void 0 === Uw || Uw.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Pw,
                trace: [],
                payload: [JSON.stringify(ww)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var ww;
          null === (ww = this._instance.persistence) || void 0 === ww || ww.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(ww) {
          this.$n(ww), this.Rn()
        }
        oi() {
          try {
            var ww;
            const Pw = null == wD || null === (ww = wD.location) || void 0 === ww ? void 0 : ww.href;
            if (!Pw) return;
            const Uw = this.mn(Pw);
            if (!Uw) return;
            return new URL(Uw).hostname || void 0
          } catch (ww) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ww => 5 === (null == ww ? void 0 : ww.type) && !mo(ww) && !fo(ww)))
        }
        li() {
          var ww, Pw;
          return null !== (ww = null === (Pw = this.re) || void 0 === Pw ? void 0 : Pw.getPendingTriggerConditions(this.sessionId)) && void 0 !== ww ? ww : []
        }
        ui(ww) {
          if ("buffering" !== ww) return eD(this.ci) || this._instance.register_for_session({
            [Xu]: []
          }), void(this.ci = void 0);
          const Pw = this.li();
          if (0 === Pw.length) return eD(this.ci) || this._instance.register_for_session({
            [Xu]: []
          }), void(this.ci = void 0);
          const Uw = Pw.join(", "),
            Fw = `${this.sessionId}:${Uw}`;
          Fw !== this.ci && (this.ci = Fw, this._instance.register_for_session({
            [Xu]: Pw
          }), Uo.info(`buffering: ${Uw}`))
        }
        di() {
          var ww;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.hi) && hp.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, hp.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ww = hp.Dt(this.an);
          hp.Pt(this.an), tD(ww) && LD(ww.data) && 0 !== ww.data.length && LD(ww.sizes) && ww.sizes.length === ww.data.length && ZD(ww.size) && ww.sessionId === this.Xt && ww.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ww))
        }
        Ye() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Pw;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ww && this.fi(), this.Rt);
          const Uw = this.Rt;
          null === (Pw = this.re) || void 0 === Pw || Pw.ensureSamplingDecision(this.sessionId);
          const Dw = this.Ge(),
            uw = this.status;
          if (this.ui(uw), "buffering" === uw || "paused" === uw || "disabled" === uw || Dw) return !ww || "active" !== uw && "sampled" !== uw || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Uw) return this.Rt;
          if (Uw.data.length > 0) {
            var jw;
            const ww = this.oi();
            Bj(Uw).forEach((Pw => {
              try {
                var Uw;
                null === (Uw = this.Be) || void 0 === Uw || Uw.trackSize(Pw.sessionId, Pw.size), this.mi(Fw(Fw(Fw(Fw({
                  $snapshot_bytes: Pw.size,
                  $snapshot_data: Pw.data,
                  $session_id: Pw.sessionId,
                  $window_id: Pw.windowId,
                  $lib: Ep.LIB_NAME,
                  $lib_version: Ep.LIB_VERSION,
                  $snapshot_host: ww
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (ww) {
                Uo.warn("could not capture snapshot chunk - skipping it", ww)
              }
            })), eD(this.pi) || (hp.Pt(this.an), this.pi = void 0), null === (jw = this.re) || void 0 === jw || jw.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ww) {
          var Pw;
          const Uw = 2 + ((null === (Pw = this.Rt) || void 0 === Pw ? void 0 : Pw.data.length) || 0),
            Fw = ww.$session_id,
            Dw = this.Rt.sessionId !== Fw;
          if (Dw || !0 !== this.de && !this.ge && this.Rt.size + ww.$snapshot_bytes + Uw > 943718.4) {
            const Pw = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Pw) return;
            Dw && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Fw, this.Rt.windowId = ww.$window_id
          }
          this.ge && (this.be || this.Rt.size + ww.$snapshot_bytes + Uw > 943718.4) ? this.be = !0 : (this.Rt.size += ww.$snapshot_bytes, this.Rt.data.push(ww.$snapshot_data), this.Rt.sizes.push(ww.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(ww) {
          this._instance.capture("$snapshot", ww, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var ww, Pw;
          const Uw = null === (ww = this.Rt) || void 0 === ww ? void 0 : ww.data[(null === (Pw = this.Rt) || void 0 === Pw ? void 0 : Pw.data.length) - 1];
          return Uw ? Uw.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ww = -1;
          for (let Pw = this.Rt.data.length - 1; Pw >= 0; Pw--)
            if (4 === this.Rt.data[Pw].type) {
              ww = Pw;
              break
            } return 0 > ww ? this.tn() : (this.Rt.data = this.Rt.data.slice(ww), this.Rt.sizes = this.Rt.sizes.slice(ww), this.Rt.size = this.Rt.sizes.reduce(((ww, Pw) => ww + Pw), 0), this.Rt)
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
        qt(ww, Pw) {
          this._instance.register_for_session({
            [Fj]: ww
          }), Uo.info(ww.replace("_", " "), Pw), "session_id_changed" !== ww && this.Vt("$recording_started", Fw({
            reason: ww
          }, Pw))
        }
        gi(ww) {
          var Pw;
          return 3 === ww.type && -1 !== Fo.indexOf(null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.source)
        }
        ri(ww) {
          const Pw = this.gi(ww);
          Pw || !0 === this.de || ww.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ww.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Uw,
            sessionId: Fw
          } = this.Yt.checkAndGetSessionAndWindowId(!Pw, ww.timestamp);
          let Dw = !1;
          if (Pw && (this.le = ww.timestamp, this.de)) {
            const Pw = "unknown" === this.de;
            this.de = !1, Pw || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ww.type
            }), Dw = !0)
          }
          const uw = this.Xt !== Fw,
            jw = this.je !== Uw;
          if (this.je = Uw, this.Xt = Fw, uw || jw) {
            const ww = uw && !1 !== this.de;
            ww && (this.de = "unknown"), this.He(ww)
          } else if (Pw && this.Rn(), Dw) {
            var pw;
            const ww = ["sampled", "active"].includes(this.status) || (null === (pw = this.re) || void 0 === pw ? void 0 : pw.hasPendingTriggers(this.sessionId));
            this.he > 0 && ww && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var ww;
          null === (ww = this.re) || void 0 === ww || ww.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var ww;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (ww = this.Be) || void 0 === ww ? void 0 : ww.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Pj]: this.yi,
            [Uj]: this._e
          }
        }
        get yi() {
          var ww, Pw, Uw;
          return !!this.se && (null === (ww = null === (Pw = jo()) || void 0 === Pw || null === (Uw = Pw.isRecording) || void 0 === Uw ? void 0 : Uw.call(Pw)) || void 0 === ww || ww)
        }
        Dn() {
          var ww;
          if (this.se) return;
          this._e = !0;
          const Pw = {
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
            Uw = this._instance.config.session_recording;
          for (const [Kw, tw] of Object.entries(Uw || {}))
            if (Kw in Pw)
              if ("maskInputOptions" === Kw) Pw.maskInputOptions = Fw({
                password: !0
              }, tw);
              else if ("sampling" === Kw) {
            const ww = null != tw ? tw : {},
              Uw = {};
            eD(ww.mousemove) || (Uw.mousemove = ww.mousemove), eD(ww.mouseInteraction) || (Uw.mouseInteraction = ww.mouseInteraction), Pw.sampling = Uw
          } else Pw[Kw] = tw;
          var Dw, uw, jw, pw;
          !0 === (null == Uw ? void 0 : Uw.captureJsonLd) && !0 !== Pw.slimDOMOptions && "all" !== Pw.slimDOMOptions && (Pw.slimDOMOptions = Fw(Fw({}, Pw.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Pw.recordCanvas = !0, Pw.sampling = Fw(Fw({}, Pw.sampling), {}, {
            canvas: this.dn.fps
          }), Pw.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Pw.canvasResolutionScale = this.cn, Pw.canvasMasking = {
            configured: () => {
              var ww;
              return KD(null === (ww = this._instance.config.session_recording) || void 0 === ww || null === (ww = ww.canvasCapture) || void 0 === ww ? void 0 : ww.maskRegionsFn)
            },
            regionsFn: ww => {
              var Pw;
              const Uw = null === (Pw = this._instance.config.session_recording) || void 0 === Pw || null === (Pw = Pw.canvasCapture) || void 0 === Pw ? void 0 : Pw.maskRegionsFn;
              if (KD(Uw)) try {
                var Fw;
                return null !== (Fw = Uw(ww)) && void 0 !== Fw ? Fw : null
              } catch (ww) {
                return this.Ie || (this.Ie = !0, Uo.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ww)), null
              }
            }
          }), this.ln && (Pw.maskAllInputs = null === (Dw = this.ln.maskAllInputs) || void 0 === Dw || Dw, Pw.maskTextSelector = null !== (uw = this.ln.maskTextSelector) && void 0 !== uw ? uw : void 0, Pw.blockSelector = null !== (jw = this.ln.blockSelector) && void 0 !== jw ? jw : void 0, Pw.maskAllElementAttributes = null !== (pw = this.ln.maskAllElementAttributes) && void 0 !== pw && pw), Pw.maskAllElementAttributes && Pw.maskAttributeFn && (Pw.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Uo.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const ow = jo();
          if (!ow) return void Uo.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ww = this.Bn) && void 0 !== ww ? ww : new ep(ow, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ww, Pw) => {
              const Uw = `Too many mutations on node '${ww}'. Rate limiting. This could be due to SVG animations or something similar`;
              Uo.info(Uw, {
                node: Pw
              }), this.log("[SessionRecording] " + Uw, "warn")
            },
            onDroppedAttributeMutations: ww => this.fe += ww,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: ww => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += ww
            },
            requestFullSnapshot: () => this.jt()
          });
          const Lw = this.vn();
          if (this.se = ow(Fw(Fw({
              emit: ww => {
                this.onRRwebEmit(ww)
              },
              plugins: Lw,
              errorHandler: (ww, Pw) => "rrweb" === Pw && (this.Me || (this.Me = !0, Uo.error("rrweb internal error - recording will continue but may be incomplete", ww)), !0)
            }, Pw), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Uo.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Uw ? void 0 : Uw.captureJsonLd) && UD && (null == wD ? void 0 : wD.MutationObserver) && !this._n && (this._n = function(ww, Pw, Uw) {
            const Fw = new WeakMap,
              Dw = Uw.getCaptureState || (() => !0);
            let uw = fp;
            const jw = function(ww, Pw) {
                const Uw = Pw.attributeFilter;
                return Pw.maskAllElementAttributes || Pw.maskAttributeFn || (null == Uw ? void 0 : Uw.length) && !Uw.includes("id") ? Yp : Uw => {
                  const Fw = ww.getElementById(Uw);
                  return !!Fw && "SCRIPT" !== Fw.nodeName && (!Pw.isRecordedElement || Pw.isRecordedElement(Fw)) && !bp(Fw, Pw.blockClass, Pw.blockSelector)
                }
              }(ww, Uw),
              pw = Pw => {
                try {
                  const pw = Dw();
                  if (!uw || !1 === pw || !Pw.isConnected || Pw.ownerDocument !== ww || function(ww, Pw) {
                      return bp(ww, Pw.blockClass, Pw.blockSelector) || bp(ww, Pw.maskTextClass, Pw.maskTextSelector)
                    }(Pw, Uw)) return;
                  const ow = function(ww) {
                    let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yp,
                      Uw = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ww || ww.length > fp) return null;
                    try {
                      const Fw = JSON.parse(ww),
                        Dw = {
                          maskUrl: Uw,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        uw = LD(Fw) ? Fw.map((ww => Ip(ww, Pw, Dw))) : Ip(Fw, Pw, Dw);
                      if (Dw.exceeded || hD(uw) || LD(uw) && (!uw.length || uw.some(hD))) return null;
                      const jw = JSON.stringify(uw);
                      return jw.length > 2e4 ? null : [uw, jw]
                    } catch (ww) {
                      return null
                    }
                  }(Pw.text, jw, Uw.maskUrl);
                  if (!ow) return void Fw.delete(Pw);
                  const [Lw, Kw] = ow;
                  if (hD(pw)) return void Fw.set(Pw, Kw);
                  if (Fw.get(Pw) !== Kw) {
                    if (Kw.length > uw) return void(uw = 0);
                    Uw.emit(Lw) && (Fw.set(Pw, Kw), uw -= Kw.length)
                  }
                } catch (ww) {
                  return
                }
              };
            try {
              const Uw = new Pw((ww => {
                try {
                  if (!uw || !1 === Dw()) return;
                  const Pw = ww => {
                    for (const Pw of wo(ww)) pw(Pw)
                  };
                  for (const Uw of ww)
                    if ("childList" === Uw.type) Xp(Uw.target) && pw(Uw.target), Uw.addedNodes.forEach(Pw);
                    else if ("characterData" === Uw.type) {
                    const ww = Uw.target.parentNode;
                    ww && Xp(ww) && pw(ww)
                  } else "attributes" === Uw.type && Xp(Uw.target) && pw(Uw.target)
                } catch (ww) {
                  return
                }
              }));
              return Uw.observe(ww, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Pw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  uw && !1 !== Dw() && wo(ww.documentElement).forEach((ww => {
                    Pw && Fw.delete(ww), pw(ww)
                  }))
                },
                stop: () => Uw.disconnect()
              }
            } catch (ww) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(UD, wD.MutationObserver, {
            maskUrl: ww => this.mn(ww),
            attributeFilter: Pw.attributeFilter,
            blockClass: Pw.blockClass,
            blockSelector: Pw.blockSelector,
            isRecordedElement: ww => ow.mirror.getId(ww) > 0,
            maskAllElementAttributes: Pw.maskAllElementAttributes,
            maskAttributeFn: Pw.maskAttributeFn,
            maskTextClass: Pw.maskTextClass,
            maskTextSelector: Pw.maskTextSelector,
            getCaptureState: () => {
              var ww;
              return !0 !== (null === (ww = this._instance.config.session_recording) || void 0 === ww ? void 0 : ww.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ww => this.wn(ww)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = gD(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Pw,
            activePlugins: Lw.map((ww => null == ww ? void 0 : ww.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ww, Pw) {
          return this.Vt(ww, Pw)
        }
      };
      uD.__PosthogExtensions__ = uD.__PosthogExtensions__ || {}, uD.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ww => ({
          name: "rrweb/console@1",
          observer: bF,
          options: ww
        }),
        getRecordNetworkPlugin: ww => ({
          name: "rrweb/network@1",
          observer: ku,
          options: ww
        })
      }, uD.__PosthogExtensions__.rrweb = {
        record: kF,
        version: "v2",
        wasMaxDepthReached: () => UU,
        resetMaxDepthState() {
          UU = !1, PU = !1
        },
        getLastSnapshotCost: () => vw,
        getMutationCost: () => Fw({}, Tw),
        getDeferredStylesheetStats: () => Fw({}, Jw),
        getDiscardedDurationSamples: () => Bw,
        getObserverInitFailures: () => IU.size ? Array.from(IU) : void 0,
        resetSnapshotCostState() {
          iw = 0, kw = 0, xw = 0, fw = 0, Bw = 0, Gw = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, vw = null, Cw = null, yw = [], Rw = 0, Ow = 0, Tw = {
            slowestBatchMs: 0
          }, Jw = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, uD.__PosthogExtensions__.initSessionRecording = (ww, Pw) => new Bo(ww, Pw)
    }()
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);