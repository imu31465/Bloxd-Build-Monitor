export const id = 75;
export const ids = [75];
export const modules = {
  42758: () => {
    ! function() {
      function kk(Rk) {
        return (kk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        })(Rk)
      }

      function Rk(Rk, jk, rk) {
        return (jk = function(Rk) {
          var jk = function(Rk) {
            if ("object" != kk(Rk) || !Rk) return Rk;
            var jk = Rk[Symbol.toPrimitive];
            if (void 0 !== jk) {
              var rk = jk.call(Rk, "string");
              if ("object" != kk(rk)) return rk;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Rk)
          }(Rk);
          return "symbol" == kk(jk) ? jk : jk + ""
        }(jk)) in Rk ? Object.defineProperty(Rk, jk, {
          value: rk,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Rk[jk] = rk, Rk
      }

      function jk(kk, Rk) {
        var jk = Object.keys(kk);
        if (Object.getOwnPropertySymbols) {
          var rk = Object.getOwnPropertySymbols(kk);
          Rk && (rk = rk.filter((function(Rk) {
            return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
          }))), jk.push.apply(jk, rk)
        }
        return jk
      }

      function rk(kk) {
        for (var rk = 1; arguments.length > rk; rk++) {
          var Yk = null != arguments[rk] ? arguments[rk] : {};
          rk % 2 ? jk(Object(Yk), !0).forEach((function(jk) {
            Rk(kk, jk, Yk[jk])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Yk)) : jk(Object(Yk)).forEach((function(Rk) {
            Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(Yk, Rk))
          }))
        }
        return kk
      }

      function Yk(kk, Rk, jk, rk, Yk, Qk, wk) {
        try {
          var Tk = kk[Qk](wk),
            ck = Tk.value
        } catch (kk) {
          return void jk(kk)
        }
        Tk.done ? Rk(ck) : Promise.resolve(ck).then(rk, Yk)
      }

      function Qk(kk) {
        return function() {
          var Rk = this,
            jk = arguments;
          return new Promise((function(rk, Qk) {
            var wk = kk.apply(Rk, jk);

            function Tk(kk) {
              Yk(wk, rk, Qk, Tk, ck, "next", kk)
            }

            function ck(kk) {
              Yk(wk, rk, Qk, Tk, ck, "throw", kk)
            }
            Tk(void 0)
          }))
        }
      }
      const wk = ["type"];
      var Tk = function(kk) {
          return kk[kk.DomContentLoaded = 0] = "DomContentLoaded", kk[kk.Load = 1] = "Load", kk[kk.FullSnapshot = 2] = "FullSnapshot", kk[kk.IncrementalSnapshot = 3] = "IncrementalSnapshot", kk[kk.Meta = 4] = "Meta", kk[kk.Custom = 5] = "Custom", kk[kk.Plugin = 6] = "Plugin", kk
        }({}),
        ck = function(kk) {
          return kk[kk.Mutation = 0] = "Mutation", kk[kk.MouseMove = 1] = "MouseMove", kk[kk.MouseInteraction = 2] = "MouseInteraction", kk[kk.Scroll = 3] = "Scroll", kk[kk.ViewportResize = 4] = "ViewportResize", kk[kk.Input = 5] = "Input", kk[kk.TouchMove = 6] = "TouchMove", kk[kk.MediaInteraction = 7] = "MediaInteraction", kk[kk.StyleSheetRule = 8] = "StyleSheetRule", kk[kk.CanvasMutation = 9] = "CanvasMutation", kk[kk.Font = 10] = "Font", kk[kk.Log = 11] = "Log", kk[kk.Drag = 12] = "Drag", kk[kk.StyleDeclaration = 13] = "StyleDeclaration", kk[kk.Selection = 14] = "Selection", kk[kk.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", kk[kk.CustomElement = 16] = "CustomElement", kk
        }({}),
        yk = function(kk) {
          return kk[kk.MouseUp = 0] = "MouseUp", kk[kk.MouseDown = 1] = "MouseDown", kk[kk.Click = 2] = "Click", kk[kk.ContextMenu = 3] = "ContextMenu", kk[kk.DblClick = 4] = "DblClick", kk[kk.Focus = 5] = "Focus", kk[kk.Blur = 6] = "Blur", kk[kk.TouchStart = 7] = "TouchStart", kk[kk.TouchMove_Departed = 8] = "TouchMove_Departed", kk[kk.TouchEnd = 9] = "TouchEnd", kk[kk.TouchCancel = 10] = "TouchCancel", kk
        }({}),
        Uk = function(kk) {
          return kk[kk.Mouse = 0] = "Mouse", kk[kk.Pen = 1] = "Pen", kk[kk.Touch = 2] = "Touch", kk
        }({}),
        Ak = function(kk) {
          return kk[kk["2D"] = 0] = "2D", kk[kk.WebGL = 1] = "WebGL", kk[kk.WebGL2 = 2] = "WebGL2", kk
        }({}),
        Ck = function(kk) {
          return kk[kk.Play = 0] = "Play", kk[kk.Pause = 1] = "Pause", kk[kk.Seeked = 2] = "Seeked", kk[kk.VolumeChange = 3] = "VolumeChange", kk[kk.RateChange = 4] = "RateChange", kk
        }({}),
        Ek = function(kk) {
          return kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk
        }({});

      function Gk(kk, Rk) {
        return -1 !== kk.indexOf(Rk)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Lk = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Lk.source}`, "i"), new RegExp(Lk.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Dk = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        bk = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Bk = {};

      function Ik(kk) {
        if (Bk[kk]) return Bk[kk];
        const Rk = function(kk) {
            var Rk, jk;
            const rk = null === (Rk = globalThis) || void 0 === Rk || null === (Rk = Rk.Zone) || void 0 === Rk || null === (jk = Rk.__symbol__) || void 0 === jk ? void 0 : jk.call(Rk, kk);
            return rk && globalThis[rk] ? globalThis[rk] : void 0
          }(kk) || globalThis[kk],
          jk = Rk.prototype,
          rk = kk in Dk ? Dk[kk] : void 0,
          Yk = Boolean(rk && rk.every((kk => {
            var Rk;
            return Boolean(null === (Rk = Object.getOwnPropertyDescriptor(jk, kk)) || void 0 === Rk || null === (Rk = Rk.get) || void 0 === Rk ? void 0 : Rk.toString().includes("[native code]"))
          }))),
          Qk = kk in bk ? bk[kk] : void 0,
          wk = Boolean(Qk && Qk.every((kk => {
            var Rk;
            return "function" == typeof jk[kk] && (null === (Rk = jk[kk]) || void 0 === Rk ? void 0 : Rk.toString().includes("[native code]"))
          })));
        if (Yk && wk) return Bk[kk] = Rk.prototype, Rk.prototype;
        const Tk = document.createElement("iframe");
        Tk.style.display = "none";
        let ck = !1;
        try {
          document.body.appendChild(Tk);
          const rk = Tk.contentWindow;
          if (!rk) return Rk.prototype;
          const Yk = rk[kk].prototype;
          return Yk ? (Gk(yk = navigator.userAgent, "AppleWebKit") && !Gk(yk, "Chrome") && (Tk.classList.add("rr-block", "ph-no-capture"), Tk.setAttribute("__rrwebUntaintedPrototype", kk), ck = !0), Bk[kk] = Yk) : jk
        } catch (kk) {
          return jk
        } finally {
          !ck && Tk.parentNode && document.body.removeChild(Tk)
        }
        var yk
      }
      var dk = Object.create(null);

      function lk(kk, Rk, jk) {
        var rk;
        const Yk = dk[kk],
          Qk = Yk[jk];
        if (Qk) return Qk.call(Rk);
        const wk = Ik(kk),
          Tk = null === (rk = Object.getOwnPropertyDescriptor(wk, jk)) || void 0 === rk ? void 0 : rk.get;
        return Tk ? (Yk[jk] = Tk, Tk.call(Rk)) : Rk[jk]
      }
      dk.Node = Object.create(null), dk.ShadowRoot = Object.create(null), dk.MutationObserver = Object.create(null), dk.Element = Object.create(null);
      var Sk, qk = {};

      function nk(kk, Rk, jk) {
        const rk = `${kk}.${String(jk)}`;
        if (qk[rk]) return qk[rk].bind(Rk);
        const Yk = Ik(kk)[jk];
        return "function" != typeof Yk ? Rk[jk] : (qk[rk] = Yk, Yk.bind(Rk))
      }

      function Kk() {
        return Ik("MutationObserver").constructor
      }

      function ak(kk, Rk, jk) {
        try {
          if (!(Rk in kk)) return () => {};
          const rk = kk[Rk],
            Yk = {
              next: rk
            },
            Qk = jk((function() {
              for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
              return Yk.next.apply(this, Rk)
            }));
          return "function" == typeof Qk && (Qk.prototype = Qk.prototype || {}, Object.defineProperties(Qk, {
            __rrweb_original__: {
              enumerable: !1,
              value: rk
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Yk
            }
          })), kk[Rk] = Qk, () => {
            if (kk[Rk] === Qk) return void(kk[Rk] = Yk.next);
            const jk = kk => {
              var Rk;
              return "function" == typeof kk ? null !== (Rk = kk.__rrweb_layer__) && void 0 !== Rk ? Rk : kk.__posthog_layer__ : void 0
            };
            let rk = kk[Rk],
              wk = jk(rk);
            for (; wk;) {
              if (wk.next === Qk) return void(wk.next = Yk.next);
              rk = wk.next, wk = jk(rk)
            }
          }
        } catch (kk) {
          return () => {}
        }
      }
      var pk = {
        childNodes: kk => lk("Node", kk, "childNodes"),
        parentNode: kk => lk("Node", kk, "parentNode"),
        parentElement: kk => lk("Node", kk, "parentElement"),
        textContent: kk => lk("Node", kk, "textContent"),
        isConnected(kk) {
          if (void 0 === Sk) {
            var Rk;
            const kk = null === (Rk = Object.getOwnPropertyDescriptor(Ik("Node"), "isConnected")) || void 0 === Rk ? void 0 : Rk.get;
            Sk = (null == kk ? void 0 : kk.toString().includes("[native code]")) ? kk : null
          }
          return null == Sk ? void 0 : Sk.call(kk)
        },
        contains: (kk, Rk) => nk("Node", kk, "contains")(Rk),
        getRootNode: kk => nk("Node", kk, "getRootNode")(),
        host: kk => kk && "host" in kk ? lk("ShadowRoot", kk, "host") : null,
        styleSheets: kk => kk.styleSheets,
        shadowRoot: kk => kk && "shadowRoot" in kk ? lk("Element", kk, "shadowRoot") : null,
        querySelector: (kk, Rk) => nk("Element", kk, "querySelector")(Rk),
        querySelectorAll: (kk, Rk) => nk("Element", kk, "querySelectorAll")(Rk),
        mutationObserver: Kk,
        patch: ak
      };

      function zk() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (kk) {}
        return Date.now()
      }
      var Fk = 0,
        Hk = 0;

      function Zk() {
        Fk += 1
      }

      function tk() {
        return Fk
      }

      function Xk(kk, Rk) {
        return (Rk !== Fk || kk > 6e4) && (Hk += 1, !0)
      }
      var xk = 0,
        Jk = 0,
        Nk = 0,
        vk = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        fk = null,
        ik = null,
        Vk = [],
        sk = 0,
        uk = 0,
        Pk = {
          slowestBatchMs: 0
        },
        mk = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function hk(kk) {
        var Rk;
        (xk += 1) > 1 || (vk = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Vk = [], sk = 0, ik = (Rk = kk) && Rk > 0 ? Rk : null, Jk = zk(), Nk = Fk)
      }

      function gk() {
        return 0 === xk ? fk || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (xk -= 1) > 0 ? vk : (vk.durationMs = zk() - Jk, vk.deferredStylesheetCount = sk, mk.deferredCount += sk, ik = null, Xk(vk.durationMs, Nk) ? vk : fk = vk)
      }

      function ek(kk, Rk, jk) {
        let rk = kk.length;
        if (jk >= 32) return rk;
        for (let Yk = 0; kk.length > Yk; Yk++) {
          const Qk = kk[Yk];
          try {
            const kk = Qk.cssRules;
            if (kk && kk.length) rk += ek(kk, Rk, jk + 1);
            else if (Rk && Qk.styleSheet) {
              const kk = Qk.styleSheet;
              if (!Rk.has(kk)) {
                Rk.add(kk);
                const Yk = kk.rules || kk.cssRules;
                Yk && (rk += ek(Yk, Rk, jk + 1))
              }
            }
          } catch (kk) {}
        }
        return rk
      }

      function Wk(kk) {
        if (0 === xk) return;
        const Rk = ek(kk, null, 0);
        vk.cssRuleCount += Rk, uk > 0 && (vk.nonDeferrableCssRuleCount += Rk)
      }

      function Ok(kk) {
        uk += 1;
        try {
          return kk()
        } finally {
          uk -= 1
        }
      }

      function Mk(kk) {
        xk > 0 && (vk.stylesheetMs += kk)
      }

      function kR(kk) {
        if (0 === xk || null === ik) return !1;
        const Rk = vk.cssRuleCount - vk.nonDeferrableCssRuleCount;
        return Rk >= ik || Rk + function(kk) {
          try {
            const Rk = kk && (kk.rules || kk.cssRules);
            if (!Rk) return 0;
            const jk = new WeakSet;
            return jk.add(kk), ek(Rk, jk, 0)
          } catch (kk) {
            return 0
          }
        }(kk) > ik
      }

      function RR() {
        const kk = Vk;
        return Vk = [], kk
      }

      function jR() {
        mk.failedCount += 1
      }

      function rR(kk) {
        kk > 0 && (mk.abandonedCount += kk)
      }

      function YR(kk) {
        return YR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        }, YR(kk)
      }

      function QR(kk, Rk, jk) {
        return (Rk = function(kk) {
          var Rk = function(kk) {
            if ("object" != YR(kk) || !kk) return kk;
            var Rk = kk[Symbol.toPrimitive];
            if (void 0 !== Rk) {
              var jk = Rk.call(kk, "string");
              if ("object" != YR(jk)) return jk;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(kk)
          }(kk);
          return "symbol" == YR(Rk) ? Rk : Rk + ""
        }(Rk)) in kk ? Object.defineProperty(kk, Rk, {
          value: jk,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : kk[Rk] = jk, kk
      }

      function wR(kk) {
        return kk.nodeType === kk.ELEMENT_NODE
      }

      function TR(kk) {
        const Rk = kk && "host" in kk && "mode" in kk && pk.host(kk) || null;
        return Boolean(Rk && "shadowRoot" in Rk && pk.shadowRoot(Rk) === kk)
      }

      function cR(kk) {
        return "[object ShadowRoot]" === {}.toString.call(kk)
      }

      function yR(kk) {
        return kk.includes(" background-clip: text;") && !kk.includes(" -webkit-background-clip: text;") && (kk = kk.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), kk
      }

      function UR(kk) {
        const {
          cssText: Rk
        } = kk;
        if (3 > Rk.split('"').length) return Rk;
        const jk = ["@import", `url(${JSON.stringify(kk.href)})`];
        return "" === kk.layerName ? jk.push("layer") : kk.layerName && jk.push(`layer(${kk.layerName})`), kk.supportsText && jk.push(`supports(${kk.supportsText})`), kk.media.length && jk.push(kk.media.mediaText), jk.join(" ") + ";"
      }
      var AR = 0;

      function CR(kk) {
        const Rk = 0 === AR,
          jk = Rk ? zk() : 0;
        AR += 1;
        try {
          const Rk = kk.rules || kk.cssRules;
          if (!Rk) return null;
          Wk(Rk);
          let jk = kk.href;
          return !jk && kk.ownerNode && (jk = kk.ownerNode.baseURI), yR(Array.from(Rk, (kk => ER(kk, jk))).join(""))
        } catch (kk) {
          return null
        } finally {
          AR -= 1, Rk && Mk(zk() - jk)
        }
      }

      function ER(kk, Rk) {
        if (LR(kk)) {
          let Rk;
          try {
            Rk = CR(kk.styleSheet) || UR(kk)
          } catch (jk) {
            Rk = kk.cssText
          }
          try {
            var jk;
            if (Rk && (null === (jk = kk.styleSheet) || void 0 === jk ? void 0 : jk.href)) return HR(Rk, kk.styleSheet.href)
          } catch (kk) {}
          return Rk
        } {
          let jk = kk.cssText;
          return DR(kk) && kk.selectorText.includes(":") && (jk = GR(jk)), Rk ? HR(jk, Rk) : jk
        }
      }

      function GR(kk) {
        return kk.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function LR(kk) {
        return "styleSheet" in kk
      }

      function DR(kk) {
        return "selectorText" in kk
      }
      var bR = /^-?[A-Za-z_][\w-]*$/,
        BR = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var IR = class {
        constructor() {
          QR(this, "idNodeMap", new Map), QR(this, "nodeMetaMap", new WeakMap)
        }
        getId(kk) {
          var Rk, jk;
          return kk && null !== (Rk = null === (jk = this.getMeta(kk)) || void 0 === jk ? void 0 : jk.id) && void 0 !== Rk ? Rk : -1
        }
        JN(kk) {
          return this.idNodeMap.get(kk) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(kk) {
          return this.nodeMetaMap.get(kk) || null
        }
        removeNodeFromMap(kk) {
          const Rk = this.getId(kk);
          if (this.idNodeMap.delete(Rk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk))), wR(kk)) {
            const Rk = pk.shadowRoot(kk);
            Rk && this.removeNodeFromMap(Rk), "IFRAME" === kk.nodeName && kk.contentDocument && this.removeNodeFromMap(kk.contentDocument)
          }
        }
        has(kk) {
          return this.idNodeMap.has(kk)
        }
        hasNode(kk) {
          return this.nodeMetaMap.has(kk)
        }
        add(kk, Rk) {
          this.idNodeMap.set(Rk.id, kk), this.nodeMetaMap.set(kk, Rk)
        }
        replace(kk, Rk) {
          const jk = this.JN(kk);
          if (jk) {
            const kk = this.nodeMetaMap.get(jk);
            kk && this.nodeMetaMap.set(Rk, kk)
          }
          this.idNodeMap.set(kk, Rk)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function dR(kk) {
        let {
          element: Rk,
          maskInputOptions: jk,
          tagName: rk,
          type: Yk,
          value: Qk,
          maskInputFn: wk
        } = kk, Tk = Qk || "";
        const ck = Yk && lR(Yk);
        return (jk[rk.toLowerCase()] || ck && jk[ck]) && (Tk = wk ? wk(Tk, Rk) : "*".repeat(Tk.length)), Tk
      }

      function lR(kk) {
        return kk.toLowerCase()
      }
      var SR = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function qR(kk) {
        let {
          element: Rk,
          name: jk,
          value: rk,
          maskAllElementAttributes: Yk,
          maskAttributeFn: Qk,
          isGenerated: wk = !1
        } = kk;
        return rk ? Yk ? wk && SR.has(lR(jk)) ? rk : "*".repeat(rk.length) : Qk ? Qk(jk, rk, Rk) : rk : rk
      }
      var nR = "__rrweb_original__";

      function KR(kk) {
        try {
          const Rk = kk.type;
          return kk.hasAttribute("data-rr-is-password") ? "password" : Rk ? lR(Rk) : null
        } catch (kk) {
          return null
        }
      }
      var aR = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        pR = /^(?:[a-z+]+:)?\/\//i,
        zR = /^www\..*/i,
        FR = /^(data:)([^,]*),(.*)/i;

      function HR(kk, Rk) {
        return (kk || "").replace(aR, ((kk, jk, rk, Yk, Qk, wk) => {
          const Tk = rk || Qk || wk,
            ck = jk || Yk || "";
          if (!Tk) return kk;
          if (pR.test(Tk) || zR.test(Tk)) return `url(${ck}${Tk}${ck})`;
          if (FR.test(Tk)) return `url(${ck}${Tk}${ck})`;
          if ("/" === Tk[0]) return `url(${ck}${function(kk){let Rk="";return Rk=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],Rk=Rk.split("?")[0],Rk}(Rk)+Tk}${ck})`;
          const yk = Rk.split("/"),
            Uk = Tk.split("/");
          yk.pop();
          for (const Rk of Uk) "." !== Rk && (".." === Rk ? yk.pop() : yk.push(Rk));
          return `url(${ck}${yk.join("/")}${ck})`
        }))
      }
      var ZR, oR, tR = new Map,
        XR = 1,
        xR = new RegExp("[^a-z0-9-_:]");

      function JR() {
        return XR++
      }
      var NR = !1,
        vR = /^[^ \t\n\r\u000c]+/,
        fR = /^[, \t\n\r\u000c]+/,
        iR = new WeakMap;

      function VR(kk, Rk) {
        return Rk && "" !== Rk.trim() ? sR(kk, Rk) : Rk
      }

      function sR(kk, Rk) {
        let jk = iR.get(kk);
        if (jk || (jk = kk.createElement("a"), iR.set(kk, jk)), Rk) {
          if (Rk.startsWith("blob:") || Rk.startsWith("data:")) return Rk
        } else Rk = "";
        return jk.setAttribute("href", Rk), jk.href
      }

      function uR(kk, Rk) {
        return (null == Rk ? void 0 : Rk.maxBase64ImageLength) ? function(kk, Rk) {
          return Rk && kk.length > Rk ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : kk
        }(kk, Rk.maxBase64ImageLength) : kk
      }

      function PR(kk, Rk, jk, rk, Yk, Qk) {
        if (!rk) return rk;
        if ("src" === jk || "href" === jk && ("use" !== Rk || "#" !== rk[0])) {
          if ("link" === Rk && Yk) {
            var wk;
            const kk = null === (wk = Yk.sheet) || void 0 === wk ? void 0 : wk.href;
            if (kk) return kk
          }
          const jk = VR(kk, rk);
          if (jk.startsWith("data:")) {
            if ("img" === Rk && Yk) {
              let kk = jk;
              return ((null == Qk ? void 0 : Qk.type) || void 0 !== (null == Qk ? void 0 : Qk.quality)) && (kk = function(kk, Rk, jk, rk) {
                if (1e5 > Rk.length) return Rk;
                if (!kk.complete || 0 === kk.naturalWidth) return Rk;
                if (kk.naturalWidth > 4096 || kk.naturalHeight > 4096) return Rk;
                const Yk = tR.get(Rk);
                if (Yk && Yk.type === jk && Yk.quality === rk) return Yk.result;
                try {
                  const Yk = document.createElement("canvas");
                  Yk.width = kk.naturalWidth, Yk.height = kk.naturalHeight;
                  const Qk = Yk.getContext("2d");
                  if (!Qk) return Rk;
                  Qk.drawImage(kk, 0, 0);
                  const wk = Yk.toDataURL(jk || "image/webp", null != rk ? rk : .4),
                    Tk = Rk.length > wk.length ? wk : Rk;
                  if (tR.size >= 10) {
                    const kk = tR.keys().next().value;
                    void 0 !== kk && tR.delete(kk)
                  }
                  return tR.set(Rk, {
                    type: jk,
                    quality: rk,
                    result: Tk
                  }), Tk
                } catch (kk) {
                  return Rk
                }
              }(Yk, jk, Qk.type, Qk.quality)), uR(kk, Qk)
            }
            if ("image" === Rk) return uR(jk, Qk)
          }
          return jk
        }
        if ("xlink:href" === jk && "#" !== rk[0]) {
          const jk = VR(kk, rk);
          return "image" === Rk && jk.startsWith("data:") ? uR(jk, Qk) : jk
        }
        return "background" !== jk || "table" !== Rk && "td" !== Rk && "th" !== Rk ? "srcset" === jk ? function(kk, Rk) {
          if ("" === Rk.trim()) return Rk;
          let jk = 0;

          function rk(kk) {
            let rk;
            const Yk = kk.exec(Rk.substring(jk));
            return Yk ? (rk = Yk[0], jk += rk.length, rk) : ""
          }
          const Yk = [];
          for (; rk(fR), Rk.length > jk;) {
            let Qk = rk(vR);
            if ("," === Qk.slice(-1)) Qk = VR(kk, Qk.substring(0, Qk.length - 1)), Yk.push(Qk);
            else {
              let rk = "";
              Qk = VR(kk, Qk);
              let wk = !1;
              for (;;) {
                const kk = Rk.charAt(jk);
                if ("" === kk) {
                  Yk.push((Qk + rk).trim());
                  break
                }
                if (wk) ")" === kk && (wk = !1);
                else {
                  if ("," === kk) {
                    jk += 1, Yk.push((Qk + rk).trim());
                    break
                  }
                  "(" === kk && (wk = !0)
                }
                rk += kk, jk += 1
              }
            }
          }
          return Yk.join(", ")
        }(kk, rk) : "style" === jk ? HR(rk, sR(kk)) : "object" === Rk && "data" === jk ? VR(kk, rk) : rk : VR(kk, rk)
      }

      function mR(kk, Rk, jk) {
        return ("video" === kk || "audio" === kk) && "autoplay" === lR(Rk)
      }

      function hR(kk) {
        return "string" == typeof kk && lR(kk).split(/\s+/).includes("stylesheet")
      }

      function gR(kk, Rk, jk) {
        if (!kk) return !1;
        if (kk.nodeType !== kk.ELEMENT_NODE) return !!jk && gR(pk.parentNode(kk), Rk, jk);
        for (let rk = kk.classList.length; rk--;)
          if (Rk.test(kk.classList[rk])) return !0;
        return !!jk && gR(pk.parentNode(kk), Rk, jk)
      }

      function eR(kk, Rk, jk, rk) {
        let Yk;
        if (wR(kk)) {
          if (Yk = kk, !pk.childNodes(Yk).length) return !1
        } else {
          if (null === pk.parentElement(kk)) return !1;
          Yk = pk.parentElement(kk)
        }
        try {
          if ("string" == typeof Rk) {
            if (rk) {
              if (Yk.closest(`.${Rk}`)) return !0
            } else if (Yk.classList.contains(Rk)) return !0
          } else if (gR(Yk, Rk, rk)) return !0;
          if (jk)
            if (rk) {
              if (Yk.closest(jk)) return !0
            } else if (Yk.matches(jk)) return !0
        } catch (kk) {}
        return !1
      }

      function WR(kk, Rk, jk) {
        const rk = kk.removeEventListener;
        "function" == typeof rk && rk.call(kk, Rk, jk)
      }
      var OR = new Map;

      function MR(kk, Rk) {
        return Array.from(kk.styleSheets).find((kk => kk.href === Rk))
      }

      function kj(kk) {
        return null == kk ? "" : kk.toLowerCase()
      }
      var Rj = !1,
        jj = !1;

      function rj(kk, Rk) {
        const {
          doc: jk,
          mirror: rk,
          blockClass: Yk,
          blockSelector: Qk,
          maskTextClass: wk,
          maskTextSelector: Tk,
          skipChild: ck = !1,
          inlineStylesheet: yk = !0,
          maskInputOptions: Uk = {},
          maskTextFn: Ak,
          maskInputFn: Ck,
          maskAllElementAttributes: Gk = !1,
          maskAttributeFn: Lk,
          slimDOMOptions: Dk,
          dataURLOptions: bk = {},
          inlineImages: Bk = !1,
          recordCanvas: Ik = !1,
          canvasMaskingConfigured: dk,
          onSerialize: lk,
          onIframeLoad: Sk,
          iframeLoadTimeout: qk = 5e3,
          onIframeListenerRegistered: nk,
          onStylesheetLoad: Kk,
          stylesheetLoadTimeout: ak = 5e3,
          keepIframeSrcFn: zk = () => !1,
          newlyAddedElement: Fk = !1,
          depth: Hk = 0,
          maxDepth: Zk = 50
        } = Rk;
        let {
          needsMask: tk
        } = Rk, {
          preserveWhiteSpace: Xk = !0
        } = Rk;
        if (Hk >= Zk) return jj = !0, Rj || (Rj = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Zk}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        tk || (tk = eR(kk, wk, Tk, void 0 === tk)), xk > 0 && (vk.nodeCount += 1);
        const Jk = function(kk, Rk) {
          const {
            doc: jk,
            mirror: rk,
            blockClass: Yk,
            blockSelector: Qk,
            needsMask: wk,
            inlineStylesheet: Tk,
            maskInputOptions: ck = {},
            maskTextFn: yk,
            maskInputFn: Uk,
            maskAllElementAttributes: Ak = !1,
            maskAttributeFn: Ck,
            dataURLOptions: Gk = {},
            inlineImages: Lk,
            recordCanvas: Dk,
            canvasMaskingConfigured: bk,
            keepIframeSrcFn: Bk,
            newlyAddedElement: Ik = !1
          } = Rk, dk = function(kk, Rk) {
            if (!Rk.hasNode(kk)) return;
            const jk = Rk.getId(kk);
            return 1 === jk ? void 0 : jk
          }(jk, rk);
          switch (kk.nodeType) {
            case kk.DOCUMENT_NODE:
              return "CSS1Compat" !== kk.compatMode ? {
                type: Ek.Document,
                childNodes: [],
                compatMode: kk.compatMode
              } : {
                type: Ek.Document,
                childNodes: []
              };
            case kk.DOCUMENT_TYPE_NODE:
              return {
                type: Ek.DocumentType, name: kk.name, publicId: kk.publicId, systemId: kk.systemId, rootId: dk
              };
            case kk.ELEMENT_NODE:
              return function(kk, Rk) {
                const {
                  doc: jk,
                  blockClass: rk,
                  blockSelector: Yk,
                  inlineStylesheet: Qk,
                  maskInputOptions: wk = {},
                  maskInputFn: Tk,
                  maskAllElementAttributes: ck = !1,
                  maskAttributeFn: yk,
                  dataURLOptions: Uk = {},
                  inlineImages: Ak,
                  recordCanvas: Ck,
                  canvasMaskingConfigured: Gk,
                  keepIframeSrcFn: Lk,
                  newlyAddedElement: Dk = !1,
                  rootId: bk
                } = Rk, Bk = function(kk, Rk, jk) {
                  try {
                    if ("string" == typeof Rk) {
                      if (kk.classList.contains(Rk)) return !0
                    } else
                      for (let jk = kk.classList.length; jk--;)
                        if (Rk.test(kk.classList[jk])) return !0;
                    if (jk) return kk.matches(jk)
                  } catch (kk) {}
                  return !1
                }(kk, rk, Yk), Ik = function(kk) {
                  if (kk instanceof HTMLFormElement) return "form";
                  const Rk = lR(kk.tagName);
                  return xR.test(Rk) ? "div" : Rk
                }(kk), dk = new Set;
                let lk = {};
                const Sk = kk.attributes.length;
                for (let Ek = 0; Sk > Ek; Ek++) {
                  const Rk = kk.attributes[Ek];
                  mR(Ik, Rk.name) || (lk[Rk.name] = PR(jk, Ik, lR(Rk.name), Rk.value, kk, Uk))
                }
                if ("link" === Ik && Qk && !Bk && hR(lk.rel)) {
                  let Rk = kk.sheet;
                  if (!Rk) {
                    const rk = function(kk) {
                      return kk.href
                    }(kk);
                    rk && (Rk = MR(jk, rk), !Rk && rk.includes(".css")) && (Rk = MR(jk, window.location.origin + "/" + rk.replace(window.location.href, "")))
                  }
                  let rk = null;
                  Rk && (kR(Rk) ? xk > 0 && (Vk.push(kk), sk += 1) : rk = CR(Rk)), rk && (delete lk.rel, delete lk.href, lk._cssText = rk)
                }
                var qk;
                if ("style" === Ik && kk.sheet && !(kk.innerText || pk.textContent(kk) || "").trim().length) {
                  const Rk = Ok((() => CR(kk.sheet)));
                  Rk && (lk._cssText = Rk)
                }
                if ("input" === Ik || "textarea" === Ik || "select" === Ik) {
                  const Rk = kk.value,
                    jk = kk.checked;
                  "radio" !== lk.type && "checkbox" !== lk.type && "submit" !== lk.type && "button" !== lk.type && Rk ? lk.value = dR({
                    element: kk,
                    type: KR(kk),
                    tagName: Ik,
                    value: Rk,
                    maskInputOptions: wk,
                    maskInputFn: Tk
                  }) : jk && (lk.checked = jk)
                }
                if ("option" === Ik && (kk.selected && !wk.select ? lk.selected = !0 : delete lk.selected), "dialog" === Ik && kk.open) {
                  try {
                    lk.rr_open_mode = kk.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (kk) {
                    lk.rr_open_mode = "modal", lk.ph_rr_could_not_detect_modal = !0
                  }
                  dk.add("rr_open_mode")
                }
                if ("canvas" === Ik && Ck && !(null == Gk ? void 0 : Gk())) try {
                  if ("2d" === kk.__context)(function(kk) {
                    const Rk = kk.getContext("2d");
                    if (!Rk) return !0;
                    for (let jk = 0; kk.width > jk; jk += 50)
                      for (let rk = 0; kk.height > rk; rk += 50) {
                        const Yk = Rk.getImageData,
                          Qk = nR in Yk ? Yk[nR] : Yk;
                        let wk;
                        try {
                          wk = Qk.call(Rk, jk, rk, Math.min(50, kk.width - jk), Math.min(50, kk.height - rk))
                        } catch (kk) {
                          return !1
                        }
                        if (new Uint32Array(wk.data.buffer).some((kk => 0 !== kk))) return !1
                      }
                    return !0
                  })(kk) || (lk.rr_dataURL = kk.toDataURL(Uk.type, Uk.quality));
                  else if (!("__context" in kk)) {
                    const Rk = kk.toDataURL(Uk.type, Uk.quality),
                      rk = jk.createElement("canvas");
                    rk.width = kk.width, rk.height = kk.height, Rk !== rk.toDataURL(Uk.type, Uk.quality) && (lk.rr_dataURL = Rk)
                  }
                } catch (kk) {
                  "SecurityError" === (null == (qk = kk) ? void 0 : qk.name) ? NR || (NR = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", qk)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", qk)
                }
                let nk, Kk = !1;
                if ("img" === Ik && Ak) {
                  ZR || (ZR = jk.createElement("canvas"), oR = ZR.getContext("2d"));
                  const Rk = kk,
                    rk = Rk.currentSrc || Rk.getAttribute("src") || "<unknown-src>",
                    Yk = Rk.crossOrigin,
                    Qk = (Rk, jk) => Kk ? qR({
                      element: kk,
                      name: Rk,
                      value: jk,
                      maskAllElementAttributes: ck,
                      maskAttributeFn: yk
                    }) : jk,
                    wk = () => {
                      WR(Rk, "load", wk);
                      try {
                        ZR.width = Rk.naturalWidth, ZR.height = Rk.naturalHeight, oR.drawImage(Rk, 0, 0);
                        const kk = ZR.toDataURL(Uk.type, Uk.quality);
                        lk.rr_dataURL = Qk("rr_dataURL", kk)
                      } catch (kk) {
                        if ("anonymous" !== Rk.crossOrigin) return Rk.crossOrigin = "anonymous", void(Rk.complete && 0 !== Rk.naturalWidth ? wk() : Rk.addEventListener("load", wk));
                        console.warn(`Cannot inline img src=${rk}! Error: ${kk}`)
                      }
                      "anonymous" === Rk.crossOrigin && (Yk ? lk.crossOrigin = Qk("crossOrigin", Yk) : Rk.removeAttribute("crossorigin"))
                    };
                  Rk.complete && 0 !== Rk.naturalWidth ? wk() : Rk.addEventListener("load", wk)
                }
                if ("audio" === Ik || "video" === Ik) {
                  const Rk = lk;
                  Rk.rr_mediaState = kk.paused ? "paused" : "played", dk.add("rr_mediaState"), Rk.rr_mediaCurrentTime = kk.currentTime, Rk.rr_mediaPlaybackRate = kk.playbackRate, Rk.rr_mediaMuted = kk.muted, Rk.rr_mediaLoop = kk.loop, Rk.rr_mediaVolume = kk.volume
                }
                if (Dk || (kk.scrollLeft && (lk.rr_scrollLeft = kk.scrollLeft), kk.scrollTop && (lk.rr_scrollTop = kk.scrollTop)), Bk) {
                  var ak, zk, Fk;
                  const {
                    width: Rk,
                    height: rk,
                    left: Yk,
                    top: Qk
                  } = kk.getBoundingClientRect(), wk = null === (ak = jk.defaultView) || void 0 === ak ? void 0 : ak.getComputedStyle(kk);
                  lk = {
                    class: lk.class,
                    rr_width: `${Rk}px`,
                    rr_height: `${rk}px`,
                    rr_left: `${Math.floor(Yk+((null===(zk=jk.defaultView)||void 0===zk?void 0:zk.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Qk+((null===(Fk=jk.defaultView)||void 0===Fk?void 0:Fk.scrollY)||0))}px`
                  }, dk.add("rr_width"), dk.add("rr_height"), dk.add("rr_left"), dk.add("rr_top"), wk && (lk.rr_position = wk.position || "static", dk.add("rr_position"), wk.transform && "none" !== wk.transform && (lk.rr_transform = wk.transform, dk.add("rr_transform")), wk.display && wk.display.startsWith("inline") && (lk.rr_display = wk.display, dk.add("rr_display")))
                }
                if ("iframe" !== Ik || Lk(lk.src) || (kk.contentDocument || (lk.rr_src = lk.src), delete lk.src), ck || yk)
                  for (const [Ek, pk] of Object.entries(lk)) "string" != typeof pk && null !== pk || (lk[Ek] = qR({
                    element: kk,
                    name: Ek,
                    value: pk,
                    maskAllElementAttributes: ck,
                    maskAttributeFn: yk,
                    isGenerated: dk.has(Ek)
                  }));
                Kk = !0;
                try {
                  customElements.get(Ik) && (nk = !0)
                } catch (kk) {}
                return {
                  type: Ek.Element,
                  tagName: Ik,
                  attributes: lk,
                  childNodes: [],
                  isSVG: (Hk = kk, Boolean("svg" === Hk.tagName || Hk.ownerSVGElement) || void 0),
                  needBlock: Bk,
                  rootId: bk,
                  isCustom: nk
                };
                var Hk
              }(kk, {
                doc: jk,
                blockClass: Yk,
                blockSelector: Qk,
                inlineStylesheet: Tk,
                maskInputOptions: ck,
                maskInputFn: Uk,
                maskAllElementAttributes: Ak,
                maskAttributeFn: Ck,
                dataURLOptions: Gk,
                inlineImages: Lk,
                recordCanvas: Dk,
                canvasMaskingConfigured: bk,
                keepIframeSrcFn: Bk,
                newlyAddedElement: Ik,
                rootId: dk
              });
            case kk.TEXT_NODE:
              return function(kk, Rk) {
                const {
                  needsMask: jk,
                  maskTextFn: rk,
                  rootId: Yk
                } = Rk, Qk = pk.parentNode(kk), wk = Qk && Qk.tagName;
                let Tk = pk.textContent(kk);
                const ck = "STYLE" === wk || void 0,
                  yk = "SCRIPT" === wk || void 0;
                if (ck && Tk) {
                  try {
                    var Uk;
                    if (kk.nextSibling || kk.previousSibling);
                    else if (kR(Qk.sheet));
                    else if (null === (Uk = Qk.sheet) || void 0 === Uk ? void 0 : Uk.cssRules) {
                      const kk = CR(Qk.sheet);
                      kk && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(kk) && (Tk = kk)
                    }
                  } catch (Rk) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Rk}`, kk)
                  }
                  Tk = HR(Tk, sR(Rk.doc))
                }
                return yk && (Tk = "SCRIPT_PLACEHOLDER"), !ck && !yk && Tk && jk && (Tk = rk ? rk(Tk, pk.parentElement(kk)) : Tk.replace(/[\S]/g, "*")), {
                  type: Ek.Text,
                  textContent: Tk || "",
                  isStyle: ck,
                  rootId: Yk
                }
              }(kk, {
                doc: jk,
                needsMask: wk,
                maskTextFn: yk,
                rootId: dk
              });
            case kk.CDATA_SECTION_NODE:
              return {
                type: Ek.CDATA, textContent: "", rootId: dk
              };
            case kk.COMMENT_NODE:
              return {
                type: Ek.Comment, textContent: pk.textContent(kk) || "", rootId: dk
              };
            default:
              return !1
          }
        }(kk, {
          doc: jk,
          mirror: rk,
          blockClass: Yk,
          blockSelector: Qk,
          needsMask: tk,
          inlineStylesheet: yk,
          maskInputOptions: Uk,
          maskTextFn: Ak,
          maskInputFn: Ck,
          maskAllElementAttributes: Gk,
          maskAttributeFn: Lk,
          dataURLOptions: bk,
          inlineImages: Bk,
          recordCanvas: Ik,
          canvasMaskingConfigured: dk,
          keepIframeSrcFn: zk,
          newlyAddedElement: Fk
        });
        if (!Jk) return console.warn(kk, "not serialized"), null;
        let Nk;
        Nk = rk.hasNode(kk) ? rk.getId(kk) : function(kk, Rk) {
          if (Rk.comment && kk.type === Ek.Comment) return !0;
          if (kk.type === Ek.Element) {
            if (Rk.script && ("script" === kk.tagName || "link" === kk.tagName && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === kk.tagName && "prefetch" === kk.attributes.rel && "string" == typeof kk.attributes.href && "js" === function(kk) {
                var Rk;
                let jk;
                try {
                  jk = new URL(kk, window.location.href)
                } catch (kk) {
                  return null
                }
                const rk = jk.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Rk = null == rk ? void 0 : rk[1]) && void 0 !== Rk ? Rk : null
              }(kk.attributes.href))) return !0;
            if (Rk.headFavicon && ("link" === kk.tagName && "shortcut icon" === kk.attributes.rel || "meta" === kk.tagName && (kj(kk.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === kj(kk.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(kj(kk.attributes.rel))))) return !0;
            if ("meta" === kk.tagName) {
              if (Rk.headMetaDescKeywords && kj(kk.attributes.name).match(/^description|keywords$/)) return !0;
              if (Rk.headMetaSocial && (kj(kk.attributes.property).match(/^(og|twitter|fb):/) || kj(kk.attributes.name).match(/^(og|twitter):/) || "pinterest" === kj(kk.attributes.name))) return !0;
              if (Rk.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(kj(kk.attributes.name))) return !0;
              if (Rk.headMetaHttpEquiv && void 0 !== kk.attributes["http-equiv"]) return !0;
              if (Rk.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(kj(kk.attributes.name)) || kj(kk.attributes.property).match(/^article:/) || kj(kk.attributes.property).match(/^product:/))) return !0;
              if (Rk.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(kj(kk.attributes.name))) return !0
            }
          }
          return !1
        }(Jk, Dk) || !Xk && Jk.type === Ek.Text && !Jk.isStyle && !Jk.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : JR();
        const fk = Object.assign(Jk, {
          id: Nk
        });
        if (rk.add(kk, fk), -2 === Nk) return null;
        lk && lk(kk);
        let ik = !ck;
        if (fk.type === Ek.Element) {
          ik = ik && !fk.needBlock, delete fk.needBlock;
          const Rk = pk.shadowRoot(kk);
          Rk && cR(Rk) && (fk.isShadowHost = !0)
        }
        if ((fk.type === Ek.Document || fk.type === Ek.Element) && ik) {
          Dk.headWhitespace && fk.type === Ek.Element && "head" === fk.tagName && (Xk = !1);
          const Rk = {
            doc: jk,
            mirror: rk,
            blockClass: Yk,
            blockSelector: Qk,
            needsMask: tk,
            maskTextClass: wk,
            maskTextSelector: Tk,
            skipChild: ck,
            inlineStylesheet: yk,
            maskInputOptions: Uk,
            maskTextFn: Ak,
            maskInputFn: Ck,
            maskAllElementAttributes: Gk,
            maskAttributeFn: Lk,
            slimDOMOptions: Dk,
            dataURLOptions: bk,
            inlineImages: Bk,
            recordCanvas: Ik,
            canvasMaskingConfigured: dk,
            preserveWhiteSpace: Xk,
            onSerialize: lk,
            onIframeLoad: Sk,
            iframeLoadTimeout: qk,
            onIframeListenerRegistered: nk,
            onStylesheetLoad: Kk,
            stylesheetLoadTimeout: ak,
            keepIframeSrcFn: zk,
            depth: Hk + 1,
            maxDepth: Zk
          };
          if (fk.type === Ek.Element && "textarea" === fk.tagName && void 0 !== fk.attributes.value);
          else
            for (const jk of Array.from(pk.childNodes(kk))) {
              const kk = rj(jk, Rk);
              kk && fk.childNodes.push(kk)
            }
          let Fk = null;
          if (wR(kk) && (Fk = pk.shadowRoot(kk)))
            for (const kk of Array.from(pk.childNodes(Fk))) {
              const jk = rj(kk, Rk);
              jk && (cR(Fk) && (jk.isShadow = !0), fk.childNodes.push(jk))
            }
        }
        const uk = pk.parentNode(kk);
        if (uk && TR(uk) && cR(uk) && (fk.isShadow = !0), fk.type === Ek.Element && "iframe" === fk.tagName) {
          const Rk = function(kk, Rk, jk) {
            const rk = () => {},
              Yk = kk.contentWindow;
            if (!Yk) return rk;
            let Qk;
            try {
              Qk = Yk.document.readyState
            } catch (kk) {
              return rk
            }
            const wk = () => Rk();
            if ("complete" !== Qk) {
              let rk = !1,
                Yk = null;
              const Qk = () => {
                  rk || (rk = !0, null !== Yk && (clearTimeout(Yk), Yk = null), WR(kk, "load", Tk), kk.addEventListener("load", wk), Rk())
                },
                Tk = () => Qk();
              return Yk = setTimeout(Qk, jk), kk.addEventListener("load", Tk), () => {
                null !== Yk && (clearTimeout(Yk), Yk = null), rk ? WR(kk, "load", wk) : (rk = !0, WR(kk, "load", Tk))
              }
            }
            const Tk = "about:blank";
            let ck;
            try {
              ck = Yk.location.href
            } catch (kk) {
              return rk
            }
            if (ck !== Tk || kk.src === Tk || "" === kk.src) {
              const jk = setTimeout(Rk, 0);
              return kk.addEventListener("load", wk), () => {
                clearTimeout(jk), WR(kk, "load", wk)
              }
            }
            return kk.addEventListener("load", wk), () => {
              WR(kk, "load", wk)
            }
          }(kk, (() => {
            const Rk = kk.contentDocument;
            if (Rk && Sk) {
              const jk = rj(Rk, {
                doc: Rk,
                mirror: rk,
                blockClass: Yk,
                blockSelector: Qk,
                needsMask: tk,
                maskTextClass: wk,
                maskTextSelector: Tk,
                skipChild: !1,
                inlineStylesheet: yk,
                maskInputOptions: Uk,
                maskTextFn: Ak,
                maskInputFn: Ck,
                maskAllElementAttributes: Gk,
                maskAttributeFn: Lk,
                slimDOMOptions: Dk,
                dataURLOptions: bk,
                inlineImages: Bk,
                recordCanvas: Ik,
                canvasMaskingConfigured: dk,
                preserveWhiteSpace: Xk,
                onSerialize: lk,
                onIframeLoad: Sk,
                iframeLoadTimeout: qk,
                onIframeListenerRegistered: nk,
                onStylesheetLoad: Kk,
                stylesheetLoadTimeout: ak,
                keepIframeSrcFn: zk,
                depth: Hk + 1,
                maxDepth: Zk
              });
              jk && Sk(kk, jk)
            }
          }), qk);
          null == nk || nk(kk, Rk)
        }
        return fk.type === Ek.Element && "link" === fk.tagName && hR(fk.attributes.rel) && function(Rk, ck, Ek) {
          if (OR.has(Rk)) return;
          let nk;
          try {
            nk = Rk.sheet
          } catch (kk) {
            return
          }
          if (nk) return;
          const pk = new AbortController;
          let Fk = !1;
          const xk = () => {
              if (!Fk) {
                Fk = !0;
                try {
                  (() => {
                    if (Kk) {
                      const Rk = rj(kk, {
                        doc: jk,
                        mirror: rk,
                        blockClass: Yk,
                        blockSelector: Qk,
                        needsMask: tk,
                        maskTextClass: wk,
                        maskTextSelector: Tk,
                        skipChild: !1,
                        inlineStylesheet: yk,
                        maskInputOptions: Uk,
                        maskTextFn: Ak,
                        maskInputFn: Ck,
                        maskAllElementAttributes: Gk,
                        maskAttributeFn: Lk,
                        slimDOMOptions: Dk,
                        dataURLOptions: bk,
                        inlineImages: Bk,
                        recordCanvas: Ik,
                        canvasMaskingConfigured: dk,
                        preserveWhiteSpace: Xk,
                        onSerialize: lk,
                        onIframeLoad: Sk,
                        iframeLoadTimeout: qk,
                        onStylesheetLoad: Kk,
                        stylesheetLoadTimeout: ak,
                        keepIframeSrcFn: zk,
                        depth: Hk,
                        maxDepth: Zk
                      });
                      Rk && Kk(kk, Rk)
                    }
                  })()
                } finally {
                  OR.delete(Rk), pk.abort()
                }
              }
            },
            Jk = setTimeout(xk, Ek);
          pk.signal.addEventListener("abort", (() => clearTimeout(Jk)), {
            once: !0
          }), Rk.addEventListener("load", xk, {
            signal: pk.signal,
            once: !0
          }), OR.set(Rk, pk)
        }(kk, 0, ak), fk
      }

      function Yj(kk) {
        return !0 === kk || "all" === kk ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === kk,
          headMetaDescKeywords: "all" === kk,
          headTitleMutations: "all" === kk
        } : !1 === kk ? {} : kk
      }
      var Qj = class kk {
        constructor() {
          QR(this, "parentElement", null), QR(this, "parentNode", null), QR(this, "ownerDocument", void 0), QR(this, "firstChild", null), QR(this, "lastChild", null), QR(this, "previousSibling", null), QR(this, "nextSibling", null), QR(this, "ELEMENT_NODE", 1), QR(this, "TEXT_NODE", 3), QR(this, "nodeType", void 0), QR(this, "nodeName", void 0), QR(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const kk = [];
          let Rk = this.firstChild;
          for (; Rk;) kk.push(Rk), Rk = Rk.nextSibling;
          return kk
        }
        contains(Rk) {
          if (!(Rk instanceof kk)) return !1;
          if (Rk.ownerDocument !== this.ownerDocument) return !1;
          if (Rk === this) return !0;
          for (; Rk.parentNode;) {
            if (Rk.parentNode === this) return !0;
            Rk = Rk.parentNode
          }
          return !1
        }
        appendChild(kk) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(kk, Rk) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(kk) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function wj(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const rk = {
          capture: !0,
          passive: !0
        };
        return jk.addEventListener(kk, Rk, rk), () => Tj(jk, kk, Rk, rk)
      }

      function Tj(kk, Rk, jk, rk) {
        cj((() => {
          const Yk = kk.removeEventListener;
          "function" == typeof Yk && (void 0 !== rk ? Yk.call(kk, Rk, jk, rk) : Yk.call(kk, Rk, jk))
        }))
      }

      function cj(kk) {
        try {
          kk()
        } catch (kk) {
          if (!(kk instanceof DOMException && "SecurityError" === kk.name)) throw kk
        }
      }

      function yj(kk) {
        kk.forEach((kk => {
          if ("function" == typeof kk) try {
            kk()
          } catch (kk) {}
        }))
      }
      var Uj = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Aj = {
          map: {},
          getId: () => (console.warn(Uj), -1),
          JN: () => (console.warn(Uj), null),
          removeNodeFromMap() {
            console.warn(Uj)
          },
          has: () => (console.warn(Uj), !1),
          reset() {
            console.warn(Uj)
          }
        };

      function Cj(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          rk = null,
          Yk = 0;
        return function() {
          for (var Qk = arguments.length, wk = new Array(Qk), Tk = 0; Tk < Qk; Tk++) wk[Tk] = arguments[Tk];
          const ck = Date.now();
          Yk || !1 !== jk.leading || (Yk = ck);
          const yk = Rk - (ck - Yk),
            Uk = this;
          0 >= yk || yk > Rk ? (rk && (clearTimeout(rk), rk = null), Yk = ck, kk.apply(Uk, wk)) : rk || !1 === jk.trailing || (rk = setTimeout((() => {
            Yk = !1 === jk.leading ? 0 : Date.now(), rk = null, kk.apply(Uk, wk)
          }), yk))
        }
      }

      function Ej(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Qk = Yk.Object.getOwnPropertyDescriptor(kk, Rk),
          wk = () => Ej(kk, Rk, Qk || {}, !0);
        if (rk) return Yk.Object.defineProperty(kk, Rk, jk), wk;
        const Tk = function(kk) {
          let Rk = "function" == typeof kk.setTimeout ? kk.setTimeout : void 0;
          try {
            var jk, rk;
            const Yk = null === (jk = kk.Zone) || void 0 === jk || null === (rk = jk.__symbol__) || void 0 === rk ? void 0 : rk.call(jk, "setTimeout"),
              Qk = Yk ? kk[Yk] : void 0;
            "function" == typeof Qk && (Rk = Qk)
          } catch (kk) {}
          if (!Rk) return () => {};
          const Yk = Rk;
          return Rk => {
            try {
              Yk.call(kk, Rk, 0)
            } catch (kk) {}
          }
        }(Yk);
        return Yk.Object.defineProperty(kk, Rk, {
          set(kk) {
            if (Tk((() => {
                try {
                  jk.set.call(this, kk)
                } catch (kk) {}
              })), Qk && Qk.set) {
              if (Qk.get) try {
                Qk.get.call(this)
              } catch (kk) {
                return
              }
              Qk.set.call(this, kk)
            }
          }
        }), wk
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Aj = new Proxy(Aj, {
        get: (kk, Rk, jk) => ("map" === Rk && console.warn(Uj), Reflect.get(kk, Rk, jk))
      }));
      var Gj = Date.now;

      function Lj(kk) {
        var Rk, jk, rk, Yk;
        const Qk = kk.document;
        return {
          left: Qk.scrollingElement ? Qk.scrollingElement.scrollLeft : void 0 !== kk.pageXOffset ? kk.pageXOffset : Qk.documentElement.scrollLeft || (null == Qk ? void 0 : Qk.body) && (null === (Rk = pk.parentElement(Qk.body)) || void 0 === Rk ? void 0 : Rk.scrollLeft) || (null == Qk || null === (jk = Qk.body) || void 0 === jk ? void 0 : jk.scrollLeft) || 0,
          top: Qk.scrollingElement ? Qk.scrollingElement.scrollTop : void 0 !== kk.pageYOffset ? kk.pageYOffset : (null == Qk ? void 0 : Qk.documentElement.scrollTop) || (null == Qk ? void 0 : Qk.body) && (null === (rk = pk.parentElement(Qk.body)) || void 0 === rk ? void 0 : rk.scrollTop) || (null == Qk || null === (Yk = Qk.body) || void 0 === Yk ? void 0 : Yk.scrollTop) || 0
        }
      }

      function Dj() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function bj() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Bj(kk) {
        return kk ? kk.nodeType === kk.ELEMENT_NODE ? kk : pk.parentElement(kk) : null
      }

      function Ij(kk, Rk, jk, rk) {
        if (!kk) return !1;
        const Yk = Bj(kk);
        if (!Yk) return !1;
        try {
          if ("string" == typeof Rk) {
            if (Yk.classList.contains(Rk)) return !0;
            if (rk && null !== Yk.closest("." + Rk)) return !0
          } else if (gR(Yk, Rk, rk)) return !0
        } catch (kk) {}
        if (jk) {
          if (Yk.matches(jk)) return !0;
          if (rk && null !== Yk.closest(jk)) return !0
        }
        return !1
      }

      function dj(kk, Rk, jk) {
        return !("TITLE" !== kk.tagName || !jk.headTitleMutations) || -2 === Rk.getId(kk)
      }

      function lj(kk, Rk) {
        if (TR(kk)) return !1;
        const jk = Rk.getId(kk);
        if (!Rk.has(jk)) return !0;
        const rk = pk.parentNode(kk);
        return (!rk || rk.nodeType !== kk.DOCUMENT_NODE) && (!rk || lj(rk, Rk))
      }

      function Sj(kk) {
        return Boolean(kk.changedTouches)
      }

      function qj(kk, Rk) {
        return Boolean("IFRAME" === kk.nodeName && Rk.getMeta(kk))
      }

      function nj(kk, Rk) {
        return Boolean("LINK" === kk.nodeName && kk.nodeType === kk.ELEMENT_NODE && kk.getAttribute && "stylesheet" === kk.getAttribute("rel") && Rk.getMeta(kk))
      }

      function Kj(kk) {
        return !!kk && (kk instanceof Qj && "shadowRoot" in kk ? Boolean(kk.shadowRoot) : Boolean(pk.shadowRoot(kk)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Gj = () => (new Date).getTime());
      var aj = class {
        constructor() {
          QR(this, "id", 1), QR(this, "styleIDMap", new WeakMap), QR(this, "idStyleMap", new Map)
        }
        getId(kk) {
          var Rk;
          return null !== (Rk = this.styleIDMap.get(kk)) && void 0 !== Rk ? Rk : -1
        }
        has(kk) {
          return this.styleIDMap.has(kk)
        }
        add(kk, Rk) {
          if (this.has(kk)) return this.getId(kk);
          let jk;
          return jk = void 0 === Rk ? this.id++ : Rk, this.styleIDMap.set(kk, jk), this.idStyleMap.set(jk, kk), jk
        }
        getStyle(kk) {
          return this.idStyleMap.get(kk) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function pj(kk) {
        var Rk;
        let jk = null;
        return "getRootNode" in kk && (null === (Rk = pk.getRootNode(kk)) || void 0 === Rk ? void 0 : Rk.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && pk.host(pk.getRootNode(kk)) && (jk = pk.host(pk.getRootNode(kk))), jk
      }

      function zj(kk) {
        const Rk = kk.ownerDocument;
        if (!Rk) return !1;
        if (pk.contains(Rk, kk)) return !0;
        const jk = pk.isConnected(kk);
        return "boolean" == typeof jk ? jk : function(kk) {
          const Rk = kk.ownerDocument;
          if (!Rk) return !1;
          const jk = function(kk) {
            let Rk, jk = kk;
            for (; Rk = pj(jk);) jk = Rk;
            return jk
          }(kk);
          return pk.contains(Rk, jk)
        }(kk)
      }

      function Fj(kk) {
        return "__ln" in kk
      }
      var Hj, Zj = class {
          constructor() {
            QR(this, "length", 0), QR(this, "head", null), QR(this, "tail", null)
          }
          get(kk) {
            if (kk >= this.length) throw new Error("Position outside of list range");
            let Rk = this.head;
            for (let jk = 0; kk > jk; jk++) Rk = (null == Rk ? void 0 : Rk.next) || null;
            return Rk
          }
          addNode(kk) {
            const Rk = {
              value: kk,
              previous: null,
              next: null
            };
            if (kk.__ln = Rk, kk.previousSibling && Fj(kk.previousSibling)) {
              const jk = kk.previousSibling.__ln.next;
              Rk.next = jk, Rk.previous = kk.previousSibling.__ln, kk.previousSibling.__ln.next = Rk, jk && (jk.previous = Rk)
            } else if (kk.nextSibling && Fj(kk.nextSibling) && kk.nextSibling.__ln.previous) {
              const jk = kk.nextSibling.__ln.previous;
              Rk.previous = jk, Rk.next = kk.nextSibling.__ln, kk.nextSibling.__ln.previous = Rk, jk && (jk.next = Rk)
            } else this.head && (this.head.previous = Rk), Rk.next = this.head, this.head = Rk;
            null === Rk.next && (this.tail = Rk), this.length++
          }
          removeNode(kk) {
            const Rk = kk.__ln;
            this.head && (Rk.previous ? (Rk.previous.next = Rk.next, Rk.next ? Rk.next.previous = Rk.previous : this.tail = Rk.previous) : (this.head = Rk.next, this.head ? this.head.previous = null : this.tail = null), kk.__ln && delete kk.__ln, this.length--)
          }
        },
        oj = (kk, Rk) => `${kk}@${Rk}`,
        tj = class {
          constructor() {
            QR(this, "frozen", !1), QR(this, "locked", !1), QR(this, "texts", []), QR(this, "attributes", []), QR(this, "attributeMap", new WeakMap), QR(this, "generatedAttributes", new WeakMap), QR(this, "removes", []), QR(this, "mapRemoves", new Set), QR(this, "movedMap", {}), QR(this, "addedSet", new Set), QR(this, "movedSet", new Set), QR(this, "droppedSet", new Set), QR(this, "removesSubTreeCache", new Set), QR(this, "mutationCb", void 0), QR(this, "blockClass", void 0), QR(this, "blockSelector", void 0), QR(this, "maskTextClass", void 0), QR(this, "maskTextSelector", void 0), QR(this, "inlineStylesheet", void 0), QR(this, "maskInputOptions", void 0), QR(this, "maskTextFn", void 0), QR(this, "maskInputFn", void 0), QR(this, "maskAllElementAttributes", void 0), QR(this, "maskAttributeFn", void 0), QR(this, "keepIframeSrcFn", void 0), QR(this, "recordCanvas", void 0), QR(this, "canvasMaskingConfigured", void 0), QR(this, "inlineImages", void 0), QR(this, "slimDOMOptions", void 0), QR(this, "dataURLOptions", void 0), QR(this, "doc", void 0), QR(this, "mirror", void 0), QR(this, "iframeManager", void 0), QR(this, "stylesheetManager", void 0), QR(this, "shadowDomManager", void 0), QR(this, "canvasManager", void 0), QR(this, "processedNodeManager", void 0), QR(this, "unattachedDoc", void 0), QR(this, "canvasManagerReleased", !1), QR(this, "processMutations", (kk => {
              kk.forEach(this.processMutation), this.emit()
            })), QR(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const kk = zk(),
                Rk = tk();
              try {
                this.processBufferedMutations()
              } finally {
                jk = zk() - kk, rk = Rk, xk > 0 || Xk(jk, null != rk ? rk : Fk) || jk > Pk.slowestBatchMs && (Pk.slowestBatchMs = jk)
              }
              var jk, rk
            })), QR(this, "processBufferedMutations", (() => {
              const kk = [],
                Rk = new Set,
                jk = new Zj,
                rk = kk => {
                  let Rk = kk,
                    jk = -2;
                  for (; - 2 === jk;) Rk = Rk && Rk.nextSibling, jk = Rk && this.mirror.getId(Rk);
                  return jk
                };
              let Yk;
              const Qk = Qk => {
                var wk;
                const Tk = pk.parentNode(Qk);
                if (!Tk || !zj(Qk) || "TEXTAREA" === Tk.tagName) return;
                if (this.isBlockedAtEmission(Tk)) return;
                const ck = TR(Tk) ? this.mirror.getId(pj(Qk)) : this.mirror.getId(Tk),
                  yk = rk(Qk);
                if (-1 === ck || -1 === yk) return jk.addNode(Qk);
                null !== (wk = Yk) && void 0 !== wk || (Yk = {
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
                  onSerialize: kk => {
                    qj(kk, this.mirror) && this.iframeManager.addIframe(kk), nj(kk, this.mirror) && this.stylesheetManager.trackLinkElement(kk), Kj(kk) && !Ij(kk, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(pk.shadowRoot(kk), this.doc)
                  },
                  onIframeLoad: (kk, Rk) => {
                    this.iframeManager.attachIframe(kk, Rk), this.shadowDomManager.observeAttachShadow(kk)
                  },
                  onIframeListenerRegistered: (kk, Rk) => {
                    this.iframeManager.registerLoadListenerDisposer(kk, Rk)
                  },
                  onStylesheetLoad: (kk, Rk) => {
                    this.stylesheetManager.attachLinkElement(kk, Rk)
                  }
                });
                const Uk = rj(Qk, Yk);
                Uk && (kk.push({
                  parentId: ck,
                  nextId: yk,
                  node: Uk
                }), Rk.add(Uk.id))
              };
              for (const ck of this.mapRemoves) this.mapRemoves.delete(ck), this.mirror.removeNodeFromMap(ck);
              for (const ck of this.movedSet) xj(this.removesSubTreeCache, ck) && !this.movedSet.has(pk.parentNode(ck)) || Qk(ck);
              for (const ck of this.addedSet) Jj(this.droppedSet, ck) || xj(this.removesSubTreeCache, ck) ? Jj(this.movedSet, ck) ? Qk(ck) : this.droppedSet.add(ck) : Qk(ck);
              let wk = null;
              for (; jk.length;) {
                let kk = null;
                if (wk) {
                  const Rk = this.mirror.getId(pk.parentNode(wk.value)),
                    jk = rk(wk.value); - 1 !== Rk && -1 !== jk && (kk = wk)
                }
                if (!kk) {
                  let Rk = jk.tail;
                  for (; Rk;) {
                    const jk = Rk;
                    if (Rk = Rk.previous, jk) {
                      const Rk = this.mirror.getId(pk.parentNode(jk.value));
                      if (-1 === rk(jk.value)) continue;
                      if (-1 !== Rk) {
                        kk = jk;
                        break
                      } {
                        const Rk = pk.parentNode(jk.value);
                        if (Rk && Rk.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const rk = pk.host(Rk);
                          if (-1 !== this.mirror.getId(rk)) {
                            kk = jk;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!kk) {
                  for (; jk.head;) jk.removeNode(jk.head.value);
                  break
                }
                wk = kk.previous, jk.removeNode(kk.value), Qk(kk.value)
              }
              const Tk = {
                texts: this.texts.filter((kk => !this.isBlockedAtEmission(kk.node))).map((kk => {
                  const Rk = kk.node,
                    jk = pk.parentNode(Rk);
                  return jk && "TEXTAREA" === jk.tagName && this.genTextAreaValueMutation(jk), {
                    id: this.mirror.getId(Rk),
                    value: kk.value
                  }
                })).filter((kk => !Rk.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
                attributes: this.attributes.filter((kk => !this.isBlockedAtEmission(kk.node))).map((kk => {
                  const {
                    attributes: Rk
                  } = kk;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Rk.style) {
                    const jk = JSON.stringify(kk.styleDiff),
                      rk = JSON.stringify(kk._unchangedStyles);
                    Rk.style.length > jk.length && (jk + rk).split("var(").length === Rk.style.split("var(").length && (Rk.style = kk.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [rk, Yk] of Object.entries(Rk))
                      if ("string" == typeof Yk || null === Yk) {
                        var jk;
                        Rk[rk] = qR({
                          element: kk.node,
                          name: rk,
                          value: Yk,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (jk = this.generatedAttributes.get(kk.node)) || void 0 === jk ? void 0 : jk.has(rk)
                        })
                      } return {
                    id: this.mirror.getId(kk.node),
                    attributes: Rk
                  }
                })).filter((kk => !Rk.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
                removes: this.removes,
                adds: kk
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Tk.texts.length || Tk.attributes.length || Tk.removes.length || Tk.adds.length) && this.mutationCb(Tk)
            })), QR(this, "bufferBelongsToIframe", (kk => this.doc === kk.contentDocument)), QR(this, "genTextAreaValueMutation", (kk => {
              let Rk = this.attributeMap.get(kk);
              Rk || (Rk = {
                node: kk,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Rk), this.attributeMap.set(kk, Rk));
              const jk = Array.from(pk.childNodes(kk), (kk => pk.textContent(kk) || "")).join("");
              Rk.attributes.value = dR({
                element: kk,
                maskInputOptions: this.maskInputOptions,
                tagName: kk.tagName,
                type: KR(kk),
                value: jk,
                maskInputFn: this.maskInputFn
              })
            })), QR(this, "processMutation", (kk => {
              if (!dj(kk.target, this.mirror, this.slimDOMOptions)) switch (kk.type) {
                case "characterData": {
                  const Rk = pk.textContent(kk.target);
                  Ij(kk.target, this.blockClass, this.blockSelector, !1) || Rk === kk.oldValue || this.texts.push({
                    value: eR(kk.target, this.maskTextClass, this.maskTextSelector, !0) && Rk ? this.maskTextFn ? this.maskTextFn(Rk, Bj(kk.target)) : Rk.replace(/[\S]/g, "*") : Rk,
                    node: kk.target
                  });
                  break
                }
                case "attributes": {
                  var Rk;
                  const rk = kk.target,
                    Yk = lR(rk.tagName),
                    Qk = kk.attributeName,
                    wk = null !== (Rk = kk.attributeNamespace) && void 0 !== Rk ? Rk : null;
                  let Tk = function(kk, Rk, jk) {
                      if (!jk) return Rk;
                      const rk = kk.getAttributeNodeNS(jk, Rk);
                      if (rk) return rk.name;
                      if ("http://www.w3.org/1999/xlink" === jk) return `xlink:${Rk}`;
                      if ("http://www.w3.org/XML/1998/namespace" === jk) return `xml:${Rk}`;
                      if ("http://www.w3.org/2000/xmlns/" === jk) return "xmlns" === Rk ? Rk : `xmlns:${Rk}`;
                      const Yk = kk.lookupPrefix(jk);
                      return Yk ? `${Yk}:${Rk}` : Rk
                    }(rk, Qk, wk),
                    ck = wk ? rk.getAttributeNS(wk, Qk) : kk.target.getAttribute(Qk);
                  if ("value" === Tk) {
                    const kk = rk,
                      Rk = KR(kk);
                    ck = dR({
                      element: kk,
                      maskInputOptions: this.maskInputOptions,
                      tagName: rk.tagName,
                      type: Rk,
                      value: ck,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Ij(kk.target, this.blockClass, this.blockSelector, !1) || ck === kk.oldValue) return;
                  let yk = this.attributeMap.get(kk.target);
                  const Uk = "iframe" === Yk && "src" === Tk;
                  if (Uk && !this.keepIframeSrcFn(ck) && rk.contentDocument) return;
                  if ("type" === Tk && "input" === Yk && "password" === (kk.oldValue || "").toLowerCase() && rk.setAttribute("data-rr-is-password", "true"), !mR(Yk, Tk)) {
                    var jk;
                    yk || (yk = {
                      node: kk.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(yk), this.attributeMap.set(kk.target, yk));
                    const Rk = PR(this.doc, Yk, lR(Tk), ck, rk, this.dataURLOptions);
                    if (Uk && !this.keepIframeSrcFn(ck) && (Tk = "rr_src"), yk.attributes[Tk] = Rk, null === (jk = this.generatedAttributes.get(kk.target)) || void 0 === jk || jk.delete(Tk), "style" === Tk) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (kk) {
                        this.unattachedDoc = this.doc
                      }
                      const Rk = this.unattachedDoc.createElement("span"),
                        jk = rk.style;
                      kk.oldValue && (Rk.style.cssText = kk.oldValue);
                      for (const kk of Array.from(jk)) {
                        const rk = jk.getPropertyValue(kk),
                          Yk = jk.getPropertyPriority(kk);
                        rk !== Rk.style.getPropertyValue(kk) || Yk !== Rk.style.getPropertyPriority(kk) ? yk.styleDiff[kk] = "" === Yk ? rk : [rk, Yk] : yk._unchangedStyles[kk] = [rk, Yk]
                      }
                      for (const kk of Array.from(Rk.style)) "" === jk.getPropertyValue(kk) && (yk.styleDiff[kk] = !1)
                    } else if ("open" === Tk && "dialog" === Yk) {
                      yk.attributes.rr_open_mode = rk.matches("dialog:modal") ? "modal" : "non-modal";
                      let Rk = this.generatedAttributes.get(kk.target);
                      Rk || (Rk = new Set, this.generatedAttributes.set(kk.target, Rk)), Rk.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Ij(kk.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === kk.target.tagName) return void this.genTextAreaValueMutation(kk.target);
                  kk.addedNodes.forEach((Rk => this.genAdds(Rk, kk.target))), kk.removedNodes.forEach((Rk => {
                    const jk = this.mirror.getId(Rk),
                      rk = TR(kk.target) ? this.mirror.getId(pk.host(kk.target)) : this.mirror.getId(kk.target);
                    Ij(kk.target, this.blockClass, this.blockSelector, !1) || dj(Rk, this.mirror, this.slimDOMOptions) || ! function(kk, Rk) {
                      return -1 !== Rk.getId(kk)
                    }(Rk, this.mirror) || (this.addedSet.has(Rk) ? (Xj(this.addedSet, Rk), this.droppedSet.add(Rk)) : this.addedSet.has(kk.target) && -1 === jk || lj(kk.target, this.mirror) || (this.movedSet.has(Rk) && this.movedMap[oj(jk, rk)] ? Xj(this.movedSet, Rk) : (this.removes.push({
                      parentId: rk,
                      id: jk,
                      isShadow: !(!TR(kk.target) || !cR(kk.target)) || void 0
                    }), function(kk, Rk) {
                      const jk = [kk];
                      for (; jk.length;) {
                        const kk = jk.pop();
                        Rk.has(kk) || (Rk.add(kk), pk.childNodes(kk).forEach((kk => jk.push(kk))))
                      }
                    }(Rk, this.removesSubTreeCache))), this.mapRemoves.add(Rk))
                  }))
              }
            })), QR(this, "genAdds", ((kk, Rk) => {
              if (!this.processedNodeManager.inOtherBuffer(kk, this)) {
                if (this.addedSet.has(kk)) return this.addedSet.delete(kk), void this.addedSet.add(kk);
                if (!this.movedSet.has(kk)) {
                  if (this.mirror.hasNode(kk)) {
                    if (dj(kk, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(kk);
                    let jk = null;
                    Rk && this.mirror.hasNode(Rk) && (jk = this.mirror.getId(Rk)), jk && -1 !== jk && (this.movedMap[oj(this.mirror.getId(kk), jk)] = !0)
                  } else this.addedSet.add(kk), this.droppedSet.delete(kk);
                  if (!Ij(kk, this.blockClass, this.blockSelector, !1)) {
                    if (kk.nodeType === kk.TEXT_NODE) return;
                    const Rk = pk.childNodes(kk);
                    for (let kk = 0, jk = Rk.length; jk > kk; kk++) {
                      const jk = Rk[kk];
                      jk && this.genAdds(jk)
                    }
                    if (Kj(kk)) {
                      const Rk = pk.childNodes(pk.shadowRoot(kk));
                      for (let jk = 0, rk = Rk.length; rk > jk; jk++) {
                        const rk = Rk[jk];
                        rk && (this.processedNodeManager.add(rk, this), this.genAdds(rk, kk))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(kk) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Rk => {
              this[Rk] = kk[Rk]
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
            for (const kk of this.mapRemoves) this.mapRemoves.delete(kk), this.mirror.removeNodeFromMap(kk)
          }
          isBlockedAtEmission(kk) {
            const Rk = this.blockClass,
              jk = Rk && "string" != typeof Rk && (Rk.global || Rk.sticky) ? new RegExp(Rk) : null;
            for (; kk;) {
              if (jk && (jk.lastIndex = 0), Ij(kk, jk || Rk, this.blockSelector, !0)) return !0;
              const rk = "getRootNode" in kk ? pk.getRootNode(kk) : null;
              kk = (null == rk ? void 0 : rk.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? pk.host(rk) : null
            }
            return !1
          }
        };

      function Xj(kk, Rk) {
        const jk = [Rk];
        for (; jk.length;) {
          const Rk = jk.pop();
          if (kk.delete(Rk), Rk.nodeType === Rk.TEXT_NODE) continue;
          const rk = pk.childNodes(Rk);
          for (let kk = 0, Yk = rk.length; Yk > kk; kk++) {
            const Rk = rk[kk];
            Rk && jk.push(Rk)
          }
        }
      }

      function xj(kk, Rk, jk) {
        return 0 !== kk.size && function(kk, Rk) {
          const jk = pk.parentNode(Rk);
          return !!jk && kk.has(jk)
        }(kk, Rk)
      }

      function Jj(kk, Rk) {
        if (0 === kk.size) return !1;
        let jk = pk.parentNode(Rk);
        for (; jk;) {
          if (kk.has(jk)) return !0;
          jk = pk.parentNode(jk)
        }
        return !1
      }
      var Nj = function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Hj ? function() {
            try {
              return kk(...arguments)
            } catch (kk) {
              if (Hj && !0 === Hj(kk, Rk)) return;
              throw kk
            }
          } : kk
        },
        vj = [];

      function fj(kk) {
        try {
          if ("composedPath" in kk) {
            const Rk = kk.composedPath();
            if (Rk.length) return Rk[0]
          } else if ("path" in kk && kk.path.length) return kk.path[0]
        } catch (kk) {}
        return kk && kk.target
      }

      function ij(kk, Rk) {
        const jk = new tj;
        let rk;
        jk.init(kk);
        try {
          rk = new(Kk())(Nj(jk.processMutations.bind(jk)));
          const Yk = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return kk.attributeFilter && kk.attributeFilter.length > 0 && (Yk.attributeFilter = kk.attributeFilter), rk.observe(Rk, Yk), vj.push(jk), {
            observer: rk,
            buffer: jk
          }
        } catch (kk) {
          try {
            null == rk || rk.disconnect(), jk.destroy(), jk.reset()
          } catch (kk) {}
          throw kk
        }
      }

      function Vj(kk) {
        let {
          scrollCb: Rk,
          doc: jk,
          mirror: rk,
          blockClass: Yk,
          blockSelector: Qk,
          sampling: wk
        } = kk;
        const Tk = new Map,
          ck = kk => {
            const wk = fj(kk);
            if (!wk || Ij(wk, Yk, Qk, !0)) return;
            const ck = rk.getId(wk);
            let yk, Uk;
            if (wk === jk && jk.defaultView) {
              const kk = Lj(jk.defaultView);
              yk = kk.left, Uk = kk.top
            } else yk = wk.scrollLeft, Uk = wk.scrollTop;
            const Ak = `${yk},${Uk}`;
            Tk.get(ck) !== Ak && (Tk.set(ck, Ak), Rk({
              id: ck,
              x: yk,
              y: Uk
            }))
          },
          yk = [wj("scroll", Nj(Cj(Nj((kk => ck(kk))), wk.scroll || 100)), jk)];
        return "onscrollend" in jk && yk.push(wj("scrollend", Nj(ck), jk)), () => yk.forEach((kk => kk()))
      }

      function sj(kk, Rk) {
        for (let jk = vj.length - 1; jk >= 0; jk--) {
          const rk = vj[jk];
          if (!rk) continue;
          let Yk = rk.bufferBelongsToIframe(kk);
          !Yk && Rk && Rk.has(rk.bufferDoc()) && (Yk = !0), Yk && (rk.reset(), vj.splice(jk, 1))
        }
      }
      var uj = ["INPUT", "TEXTAREA", "SELECT"],
        Pj = new WeakMap;

      function mj(kk) {
        return function kk(Rk, jk) {
          if (Oj("CSSGroupingRule") && Rk.parentRule instanceof CSSGroupingRule || Oj("CSSMediaRule") && Rk.parentRule instanceof CSSMediaRule || Oj("CSSSupportsRule") && Rk.parentRule instanceof CSSSupportsRule || Oj("CSSConditionRule") && Rk.parentRule instanceof CSSConditionRule) {
            const rk = Array.from(Rk.parentRule.cssRules).indexOf(Rk);
            return jk.unshift(rk), kk(Rk.parentRule, jk)
          }
          if (Rk.parentStyleSheet) {
            const kk = Array.from(Rk.parentStyleSheet.cssRules).indexOf(Rk);
            jk.unshift(kk)
          }
          return jk
        }(kk, [])
      }

      function hj(kk, Rk, jk) {
        let rk, Yk;
        return kk ? (kk.ownerNode ? rk = Rk.getId(kk.ownerNode) : Yk = jk.getId(kk), {
          styleId: Yk,
          id: rk
        }) : {}
      }

      function gj(kk, Rk) {
        let {
          mirror: jk,
          stylesheetManager: rk
        } = kk;
        var Yk, Qk;
        let wk = null;
        wk = jk.getId("#document" === Rk.nodeName ? Rk : pk.host(Rk));
        const Tk = "#document" === Rk.nodeName ? null === (Yk = Rk.defaultView) || void 0 === Yk ? void 0 : Yk.Document : null === (Qk = Rk.ownerDocument) || void 0 === Qk || null === (Qk = Qk.defaultView) || void 0 === Qk ? void 0 : Qk.ShadowRoot,
          ck = (null == Tk ? void 0 : Tk.prototype) ? Object.getOwnPropertyDescriptor(null == Tk ? void 0 : Tk.prototype, "adoptedStyleSheets") : void 0;
        return null !== wk && -1 !== wk && Tk && ck ? (Object.defineProperty(Rk, "adoptedStyleSheets", {
          configurable: ck.configurable,
          enumerable: ck.enumerable,
          get() {
            var kk;
            return null === (kk = ck.get) || void 0 === kk ? void 0 : kk.call(this)
          },
          set(kk) {
            let Rk;
            try {
              var jk;
              Rk = null === (jk = ck.set) || void 0 === jk ? void 0 : jk.call(this, kk)
            } catch (kk) {
              if (kk && "object" == typeof kk && "NotAllowedError" === kk.name) return;
              throw kk
            }
            if (null !== wk && -1 !== wk) try {
              rk.adoptStyleSheets(kk, wk)
            } catch (kk) {}
            return Rk
          }
        }), Nj((() => {
          Object.defineProperty(Rk, "adoptedStyleSheets", {
            configurable: ck.configurable,
            enumerable: ck.enumerable,
            get: ck.get,
            set: ck.set
          })
        }))) : () => {}
      }
      var ej = new Set;

      function Wj(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const jk = kk.doc.defaultView;
        if (!jk) return () => {};
        let Yk, Qk;
        ! function(kk, Rk) {
          const {
            mutationCb: jk,
            mousemoveCb: rk,
            mouseInteractionCb: Yk,
            scrollCb: Qk,
            viewportResizeCb: wk,
            inputCb: Tk,
            mediaInteractionCb: ck,
            styleSheetRuleCb: yk,
            styleDeclarationCb: Uk,
            canvasMutationCb: Ak,
            fontCb: Ck,
            selectionCb: Ek,
            customElementCb: Gk
          } = kk;
          kk.mutationCb = function() {
            Rk.mutation && Rk.mutation(...arguments), jk(...arguments)
          }, kk.mousemoveCb = function() {
            Rk.mousemove && Rk.mousemove(...arguments), rk(...arguments)
          }, kk.mouseInteractionCb = function() {
            Rk.mouseInteraction && Rk.mouseInteraction(...arguments), Yk(...arguments)
          }, kk.scrollCb = function() {
            Rk.scroll && Rk.scroll(...arguments), Qk(...arguments)
          }, kk.viewportResizeCb = function() {
            Rk.viewportResize && Rk.viewportResize(...arguments), wk(...arguments)
          }, kk.inputCb = function() {
            Rk.input && Rk.input(...arguments), Tk(...arguments)
          }, kk.mediaInteractionCb = function() {
            Rk.mediaInteaction && Rk.mediaInteaction(...arguments), ck(...arguments)
          }, kk.styleSheetRuleCb = function() {
            Rk.styleSheetRule && Rk.styleSheetRule(...arguments), yk(...arguments)
          }, kk.styleDeclarationCb = function() {
            Rk.styleDeclaration && Rk.styleDeclaration(...arguments), Uk(...arguments)
          }, kk.canvasMutationCb = function() {
            Rk.canvasMutation && Rk.canvasMutation(...arguments), Ak(...arguments)
          }, kk.fontCb = function() {
            Rk.font && Rk.font(...arguments), Ck(...arguments)
          }, kk.selectionCb = function() {
            Rk.selection && Rk.selection(...arguments), Ek(...arguments)
          }, kk.customElementCb = function() {
            Rk.customElement && Rk.customElement(...arguments), Gk(...arguments)
          }
        }(kk, Rk);
        const wk = [],
          Tk = Nj((() => {
            try {
              if (Qk) try {
                Qk.destroy(), Qk.reset()
              } finally {
                const kk = vj.indexOf(Qk); - 1 !== kk && vj.splice(kk, 1)
              }
              kk.shadowDomManager.resetForDoc(kk.doc), null == Yk || Yk.disconnect()
            } finally {
              yj(wk)
            }
          })),
          Ak = (kk, Rk) => {
            const jk = Nj((() => {
              try {
                return Rk()
              } catch (Rk) {
                throw ej.add(kk), Rk
              }
            }))();
            "function" == typeof jk && wk.push(jk)
          };
        try {
          if (kk.recordDOM && Ak("mutation", (() => {
              const Rk = ij(kk, kk.doc);
              Yk = Rk.observer, Qk = Rk.buffer
            })), Ak("move", (() => function(kk) {
              let {
                mousemoveCb: Rk,
                sampling: jk,
                doc: rk,
                mirror: Yk
              } = kk;
              if (!1 === jk.mousemove) return () => {};
              const Qk = "number" == typeof jk.mousemove ? jk.mousemove : 50,
                wk = "number" == typeof jk.mousemoveCallback ? jk.mousemoveCallback : 500;
              let Tk, yk = [];
              const Uk = Cj(Nj((kk => {
                  const jk = Date.now() - Tk;
                  Rk(yk.map((kk => (kk.timeOffset -= jk, kk))), kk), yk = [], Tk = null
                })), wk),
                Ak = Nj(Cj(Nj((kk => {
                  const Rk = fj(kk),
                    {
                      clientX: jk,
                      clientY: rk
                    } = Sj(kk) ? kk.changedTouches[0] : kk;
                  Tk || (Tk = Gj()), yk.push({
                    x: jk,
                    y: rk,
                    id: Yk.getId(Rk),
                    timeOffset: Gj() - Tk
                  }), Uk("undefined" != typeof DragEvent && kk instanceof DragEvent ? ck.Drag : kk instanceof MouseEvent ? ck.MouseMove : ck.TouchMove)
                })), Qk, {
                  trailing: !1
                })),
                Ck = [wj("mousemove", Ak, rk), wj("touchmove", Ak, rk), wj("drag", Ak, rk)];
              return Nj((() => {
                Ck.forEach((kk => kk()))
              }))
            }(kk))), Ak("mouseInteraction", (() => function(kk) {
              let {
                mouseInteractionCb: Rk,
                doc: jk,
                mirror: Yk,
                blockClass: Qk,
                blockSelector: wk,
                sampling: Tk
              } = kk;
              if (!1 === Tk.mouseInteraction) return () => {};
              const ck = !0 === Tk.mouseInteraction || void 0 === Tk.mouseInteraction ? {} : Tk.mouseInteraction,
                Ak = [];
              let Ck = null;
              return Object.keys(yk).filter((kk => Number.isNaN(Number(kk)) && !kk.endsWith("_Departed") && !1 !== ck[kk])).forEach((kk => {
                let Tk = lR(kk);
                const ck = (kk => jk => {
                  const Tk = fj(jk);
                  if (Ij(Tk, Qk, wk, !0)) return;
                  let ck = null,
                    Ak = kk;
                  if ("pointerType" in jk) {
                    switch (jk.pointerType) {
                      case "mouse":
                        ck = Uk.Mouse;
                        break;
                      case "touch":
                        ck = Uk.Touch;
                        break;
                      case "pen":
                        ck = Uk.Pen
                    }
                    ck === Uk.Touch && (yk[kk] === yk.MouseDown ? Ak = "TouchStart" : yk[kk] === yk.MouseUp && (Ak = "TouchEnd"))
                  } else Sj(jk) && (ck = Uk.Touch);
                  null !== ck ? (Ck = ck, (Ak.startsWith("Touch") && ck === Uk.Touch || Ak.startsWith("Mouse") && ck === Uk.Mouse) && (ck = null)) : yk[kk] === yk.Click && (ck = Ck, Ck = null);
                  const Ek = Sj(jk) ? jk.changedTouches[0] : jk;
                  if (!Ek) return;
                  const Gk = Yk.getId(Tk),
                    {
                      clientX: Lk,
                      clientY: Dk
                    } = Ek;
                  Nj(Rk)(rk({
                    type: yk[Ak],
                    id: Gk,
                    x: Lk,
                    y: Dk
                  }, null !== ck && {
                    pointerType: ck
                  }))
                })(kk);
                if (window.PointerEvent) switch (yk[kk]) {
                  case yk.MouseDown:
                  case yk.MouseUp:
                    Tk = Tk.replace("mouse", "pointer");
                    break;
                  case yk.TouchStart:
                  case yk.TouchEnd:
                    return
                }
                Ak.push(wj(Tk, ck, jk))
              })), Nj((() => {
                Ak.forEach((kk => kk()))
              }))
            }(kk))), Ak("scroll", (() => Vj(kk))), Ak("viewportResize", (() => function(kk, Rk) {
              let {
                viewportResizeCb: jk
              } = kk, {
                win: rk
              } = Rk, Yk = -1, Qk = -1;
              return wj("resize", Nj(Cj(Nj((() => {
                const kk = Dj(),
                  Rk = bj();
                Yk === kk && Qk === Rk || (jk({
                  width: Number(Rk),
                  height: Number(kk)
                }), Yk = kk, Qk = Rk)
              })), 200)), rk)
            }(kk, {
              win: jk
            }))), Ak("input", (() => function(kk) {
              let {
                inputCb: Rk,
                doc: jk,
                mirror: Yk,
                blockClass: Qk,
                blockSelector: wk,
                ignoreClass: Tk,
                ignoreSelector: ck,
                maskInputOptions: yk,
                maskInputFn: Uk,
                sampling: Ak,
                userTriggeredOnInput: Ck
              } = kk;

              function Ek(kk) {
                let Rk = fj(kk);
                const rk = kk.isTrusted,
                  Yk = jk.defaultView;
                if (Rk && Yk && !(Rk instanceof Yk.HTMLElement)) return;
                const Ak = Rk && Rk.tagName;
                if (Rk && "OPTION" === Ak && (Rk = pk.parentElement(Rk)), !Rk || !Ak || 0 > uj.indexOf(Ak) || Ij(Rk, Qk, wk, !0)) return;
                if (Rk.classList.contains(Tk) || ck && Rk.matches(ck)) return;
                let Ek = Rk.value,
                  Lk = !1;
                const Dk = KR(Rk) || "";
                "radio" === Dk || "checkbox" === Dk ? Lk = Rk.checked : (yk[Ak.toLowerCase()] || yk[Dk]) && (Ek = dR({
                  element: Rk,
                  maskInputOptions: yk,
                  tagName: Ak,
                  type: Dk,
                  value: Ek,
                  maskInputFn: Uk
                })), Gk(Rk, Ck ? {
                  text: Ek,
                  isChecked: Lk,
                  userTriggered: rk
                } : {
                  text: Ek,
                  isChecked: Lk
                });
                const bk = Rk.name;
                "radio" === Dk && bk && Lk && jk.querySelectorAll(`input[type="radio"][name="${bk}"]`).forEach((kk => {
                  if (kk !== Rk) {
                    const Rk = kk.value;
                    Gk(kk, Ck ? {
                      text: Rk,
                      isChecked: !Lk,
                      userTriggered: !1
                    } : {
                      text: Rk,
                      isChecked: !Lk
                    })
                  }
                }))
              }

              function Gk(kk, jk) {
                const Qk = Pj.get(kk);
                if (!Qk || Qk.text !== jk.text || Qk.isChecked !== jk.isChecked) {
                  Pj.set(kk, jk);
                  const Qk = Yk.getId(kk);
                  Nj(Rk)(rk(rk({}, jk), {}, {
                    id: Qk
                  }))
                }
              }
              const Lk = ("last" === Ak.input ? ["change"] : ["input", "change"]).map((kk => wj(kk, Nj(Ek), jk))),
                Dk = jk.defaultView;
              if (!Dk) return () => {
                Lk.forEach((kk => kk()))
              };
              const bk = Dk.Object.getOwnPropertyDescriptor(Dk.HTMLInputElement.prototype, "value");
              return bk && bk.set && Lk.push(...[
                [Dk.HTMLInputElement.prototype, "value"],
                [Dk.HTMLInputElement.prototype, "checked"],
                [Dk.HTMLSelectElement.prototype, "value"],
                [Dk.HTMLTextAreaElement.prototype, "value"],
                [Dk.HTMLSelectElement.prototype, "selectedIndex"],
                [Dk.HTMLOptionElement.prototype, "selected"]
              ].map((kk => Ej(kk[0], kk[1], {
                set() {
                  Nj(Ek)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Dk)))), Nj((() => {
                yj(Lk)
              }))
            }(kk))), Ak("mediaInteraction", (() => function(kk) {
              let {
                mediaInteractionCb: Rk,
                blockClass: jk,
                blockSelector: rk,
                mirror: Yk,
                sampling: Qk,
                doc: wk
              } = kk;
              const Tk = Nj((kk => Cj(Nj((Qk => {
                  const wk = fj(Qk);
                  if (!wk || Ij(wk, jk, rk, !0)) return;
                  const {
                    currentTime: Tk,
                    volume: ck,
                    muted: yk,
                    playbackRate: Uk,
                    loop: Ak
                  } = wk;
                  Rk({
                    type: kk,
                    id: Yk.getId(wk),
                    currentTime: Tk,
                    volume: ck,
                    muted: yk,
                    playbackRate: Uk,
                    loop: Ak
                  })
                })), Qk.media || 500))),
                ck = [wj("play", Tk(Ck.Play), wk), wj("pause", Tk(Ck.Pause), wk), wj("seeked", Tk(Ck.Seeked), wk), wj("volumechange", Tk(Ck.VolumeChange), wk), wj("ratechange", Tk(Ck.RateChange), wk)];
              return Nj((() => {
                ck.forEach((kk => kk()))
              }))
            }(kk))), kk.recordDOM) {
            const Rk = function(kk) {
              const Rk = new Map,
                jk = new Set;
              let rk = !0;
              const Yk = kk => {
                  if (rk) try {
                    kk()
                  } catch (kk) {}
                },
                Qk = kk => {
                  var jk;
                  const rk = Rk.get(kk);
                  if (rk) {
                    for (; null === (jk = rk[0]) || void 0 === jk ? void 0 : jk.ready;) {
                      const kk = rk.shift();
                      (null == kk ? void 0 : kk.emit) && Yk(kk.emit)
                    }
                    0 === rk.length && Rk.delete(kk)
                  }
                };
              return {
                queueMutation(kk, jk) {
                  if (!kk) return void Yk(jk);
                  const rk = Rk.get(kk);
                  rk ? (rk.push({
                    emit: jk,
                    ready: !0
                  }), Qk(kk)) : Yk(jk)
                },
                queuePendingMutation(wk, Tk, ck) {
                  if (!rk) return () => {};
                  let yk = Rk.get(wk);
                  yk || (yk = [], Rk.set(wk, yk));
                  const Uk = {
                    emit: Tk,
                    ready: !1
                  };
                  yk.push(Uk);
                  let Ak, Ck = !1,
                    Ek = !1;
                  const Gk = () => {
                    Ck || Ek || (Ck = !0, void 0 !== Ak && jk.delete(Ak), Uk.ready = !0, Uk.emit = void 0, Qk(wk))
                  };
                  try {
                    Ak = kk.setTimeout(Gk, 5e3), Ck || Ek ? kk.clearTimeout(Ak) : jk.add(Ak)
                  } catch (kk) {
                    Gk()
                  }
                  return Rk => {
                    !Ek && rk && (Ek = !0, void 0 !== Ak && (kk.clearTimeout(Ak), jk.delete(Ak)), Ck ? Rk && Yk(ck) : (Uk.ready = !0, Rk || (Uk.emit = void 0), Qk(wk)))
                  }
                },
                reset() {
                  rk = !1, jk.forEach((Rk => kk.clearTimeout(Rk))), jk.clear(), Rk.clear()
                }
              }
            }(jk);
            wk.push(Rk.reset), Ak("styleSheet", (() => function(kk, Rk) {
              let {
                styleSheetRuleCb: jk,
                mirror: rk,
                stylesheetManager: Yk
              } = kk, {
                win: Qk,
                mutationQueue: wk
              } = Rk;
              if (!Qk.CSSStyleSheet || !Qk.CSSStyleSheet.prototype) return () => {};
              const Tk = Qk.CSSStyleSheet.prototype.insertRule;
              Qk.CSSStyleSheet.prototype.insertRule = new Proxy(Tk, {
                apply: Nj(((kk, Rk, Qk) => {
                  const [Tk] = Qk, ck = kk.apply(Rk, Qk);
                  Yk.onCssomSheetMutation(Rk);
                  const {
                    id: yk,
                    styleId: Uk
                  } = hj(Rk, rk, Yk.styleMirror);
                  return (yk && -1 !== yk || Uk && -1 !== Uk) && wk.queueMutation(Rk, (() => jk({
                    id: yk,
                    styleId: Uk,
                    adds: [{
                      rule: Tk,
                      index: ck
                    }]
                  }))), ck
                }), "host")
              }), Qk.CSSStyleSheet.prototype.addRule = function(kk, Rk) {
                let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Qk.CSSStyleSheet.prototype.insertRule.apply(this, [`${kk} { ${Rk} }`, jk])
              };
              const ck = Qk.CSSStyleSheet.prototype.deleteRule;
              let yk, Uk;
              Qk.CSSStyleSheet.prototype.deleteRule = new Proxy(ck, {
                apply: Nj(((kk, Rk, Qk) => {
                  const [Tk] = Qk, ck = kk.apply(Rk, Qk);
                  Yk.onCssomSheetMutation(Rk);
                  const {
                    id: yk,
                    styleId: Uk
                  } = hj(Rk, rk, Yk.styleMirror);
                  return (yk && -1 !== yk || Uk && -1 !== Uk) && wk.queueMutation(Rk, (() => jk({
                    id: yk,
                    styleId: Uk,
                    removes: [{
                      index: Tk
                    }]
                  }))), ck
                }), "host")
              }), Qk.CSSStyleSheet.prototype.removeRule = function(kk) {
                return Qk.CSSStyleSheet.prototype.deleteRule.apply(this, [kk])
              }, Qk.CSSStyleSheet.prototype.replace && (yk = Qk.CSSStyleSheet.prototype.replace, Qk.CSSStyleSheet.prototype.replace = new Proxy(yk, {
                apply: Nj(((kk, Rk, Qk) => {
                  const [Tk] = Qk, ck = kk.apply(Rk, Qk);
                  try {
                    const kk = null == ck ? void 0 : ck.then;
                    if (Rk.ownerNode || !ck || "function" != typeof kk) return ck;
                    Yk.onCssomSheetMutation(Rk);
                    const {
                      id: Qk,
                      styleId: yk
                    } = hj(Rk, rk, Yk.styleMirror);
                    if (!(Qk && -1 !== Qk || yk && -1 !== yk)) return ck;
                    const Uk = wk.queuePendingMutation(Rk, (() => jk({
                      id: Qk,
                      styleId: yk,
                      replace: Tk
                    })), (() => {
                      const kk = CR(Rk);
                      null !== kk && jk({
                        id: Qk,
                        styleId: yk,
                        replace: kk
                      })
                    }));
                    try {
                      kk.call(ck, (() => Uk(!0)), (() => Uk(!1)))
                    } catch (jk) {
                      Uk(!1)
                    }
                  } catch (jk) {}
                  return ck
                }), "host")
              })), Qk.CSSStyleSheet.prototype.replaceSync && (Uk = Qk.CSSStyleSheet.prototype.replaceSync, Qk.CSSStyleSheet.prototype.replaceSync = new Proxy(Uk, {
                apply: Nj(((kk, Rk, Qk) => {
                  const [Tk] = Qk, ck = kk.apply(Rk, Qk);
                  Yk.onCssomSheetMutation(Rk);
                  const {
                    id: yk,
                    styleId: Uk
                  } = hj(Rk, rk, Yk.styleMirror);
                  return (yk && -1 !== yk || Uk && -1 !== Uk) && wk.queueMutation(Rk, (() => jk({
                    id: yk,
                    styleId: Uk,
                    replaceSync: Tk
                  }))), ck
                }), "host")
              }));
              const Ak = {};
              Mj("CSSGroupingRule") ? Ak.CSSGroupingRule = Qk.CSSGroupingRule : (Mj("CSSMediaRule") && (Ak.CSSMediaRule = Qk.CSSMediaRule), Mj("CSSConditionRule") && (Ak.CSSConditionRule = Qk.CSSConditionRule), Mj("CSSSupportsRule") && (Ak.CSSSupportsRule = Qk.CSSSupportsRule));
              const Ck = {};
              return Object.entries(Ak).forEach((kk => {
                let [Rk, Qk] = kk;
                Ck[Rk] = {
                  insertRule: Qk.prototype.insertRule,
                  deleteRule: Qk.prototype.deleteRule
                }, Qk.prototype.insertRule = new Proxy(Ck[Rk].insertRule, {
                  apply: Nj(((kk, Rk, Qk) => {
                    const [Tk] = Qk, ck = kk.apply(Rk, Qk);
                    Yk.onCssomSheetMutation(Rk.parentStyleSheet);
                    const {
                      id: yk,
                      styleId: Uk
                    } = hj(Rk.parentStyleSheet, rk, Yk.styleMirror);
                    if (Rk.parentStyleSheet && (yk && -1 !== yk || Uk && -1 !== Uk)) {
                      const kk = [...mj(Rk), ck];
                      wk.queueMutation(Rk.parentStyleSheet, (() => jk({
                        id: yk,
                        styleId: Uk,
                        adds: [{
                          rule: Tk,
                          index: kk
                        }]
                      })))
                    }
                    return ck
                  }), "host")
                }), Qk.prototype.deleteRule = new Proxy(Ck[Rk].deleteRule, {
                  apply: Nj(((kk, Rk, Qk) => {
                    const [Tk] = Qk, ck = kk.apply(Rk, Qk);
                    Yk.onCssomSheetMutation(Rk.parentStyleSheet);
                    const {
                      id: yk,
                      styleId: Uk
                    } = hj(Rk.parentStyleSheet, rk, Yk.styleMirror);
                    if (Rk.parentStyleSheet && (yk && -1 !== yk || Uk && -1 !== Uk)) {
                      const kk = [...mj(Rk), Tk];
                      wk.queueMutation(Rk.parentStyleSheet, (() => jk({
                        id: yk,
                        styleId: Uk,
                        removes: [{
                          index: kk
                        }]
                      })))
                    }
                    return ck
                  }), "host")
                })
              })), Nj((() => {
                Qk.CSSStyleSheet.prototype.insertRule = Tk, Qk.CSSStyleSheet.prototype.deleteRule = ck, yk && (Qk.CSSStyleSheet.prototype.replace = yk), Uk && (Qk.CSSStyleSheet.prototype.replaceSync = Uk), Object.entries(Ak).forEach((kk => {
                  let [Rk, jk] = kk;
                  jk.prototype.insertRule = Ck[Rk].insertRule, jk.prototype.deleteRule = Ck[Rk].deleteRule
                }))
              }))
            }(kk, {
              win: jk,
              mutationQueue: Rk
            }))), Ak("adoptedStyleSheet", (() => gj(kk, kk.doc))), Ak("styleDeclaration", (() => function(kk, Rk) {
              let {
                styleDeclarationCb: jk,
                mirror: rk,
                ignoreCSSAttributes: Yk,
                stylesheetManager: Qk
              } = kk, {
                win: wk,
                mutationQueue: Tk
              } = Rk;
              const ck = wk.CSSStyleDeclaration.prototype.setProperty;
              wk.CSSStyleDeclaration.prototype.setProperty = new Proxy(ck, {
                apply: Nj(((kk, Rk, wk) => {
                  var ck;
                  const [yk, Uk, Ak] = wk, Ck = kk.apply(Rk, wk);
                  if (Yk.has(yk)) return Ck;
                  const Ek = null === (ck = Rk.parentRule) || void 0 === ck ? void 0 : ck.parentStyleSheet;
                  Qk.onCssomSheetMutation(Ek);
                  const {
                    id: Gk,
                    styleId: Lk
                  } = hj(Ek, rk, Qk.styleMirror);
                  if (Gk && -1 !== Gk || Lk && -1 !== Lk) {
                    const kk = mj(Rk.parentRule);
                    Tk.queueMutation(Ek, (() => jk({
                      id: Gk,
                      styleId: Lk,
                      set: {
                        property: yk,
                        value: Uk,
                        priority: Ak
                      },
                      index: kk
                    })))
                  }
                  return Ck
                }), "host")
              });
              const yk = wk.CSSStyleDeclaration.prototype.removeProperty;
              return wk.CSSStyleDeclaration.prototype.removeProperty = new Proxy(yk, {
                apply: Nj(((kk, Rk, wk) => {
                  var ck;
                  const [yk] = wk, Uk = kk.apply(Rk, wk);
                  if (Yk.has(yk)) return Uk;
                  const Ak = null === (ck = Rk.parentRule) || void 0 === ck ? void 0 : ck.parentStyleSheet;
                  Qk.onCssomSheetMutation(Ak);
                  const {
                    id: Ck,
                    styleId: Ek
                  } = hj(Ak, rk, Qk.styleMirror);
                  if (Ck && -1 !== Ck || Ek && -1 !== Ek) {
                    const kk = mj(Rk.parentRule);
                    Tk.queueMutation(Ak, (() => jk({
                      id: Ck,
                      styleId: Ek,
                      remove: {
                        property: yk
                      },
                      index: kk
                    })))
                  }
                  return Uk
                }), "host")
              }), Nj((() => {
                wk.CSSStyleDeclaration.prototype.setProperty = ck, wk.CSSStyleDeclaration.prototype.removeProperty = yk
              }))
            }(kk, {
              win: jk,
              mutationQueue: Rk
            }))), kk.collectFonts && Ak("font", (() => function(kk) {
              let {
                fontCb: Rk,
                doc: jk
              } = kk;
              const rk = jk.defaultView;
              if (!rk) return () => {};
              const Yk = [],
                Qk = new WeakMap,
                wk = rk.FontFace;
              rk.FontFace = function(kk, Rk, jk) {
                const rk = new wk(kk, Rk, jk);
                return Qk.set(rk, {
                  family: kk,
                  buffer: "string" != typeof Rk,
                  descriptors: jk,
                  fontSource: "string" == typeof Rk ? Rk : JSON.stringify(Array.from(new Uint8Array(Rk)))
                }), rk
              };
              const Tk = ak(jk.fonts, "add", (function(kk) {
                return function(jk) {
                  return setTimeout(Nj((() => {
                    const kk = Qk.get(jk);
                    kk && (Rk(kk), Qk.delete(jk))
                  })), 0), kk.apply(this, [jk])
                }
              }));
              return Yk.push((() => {
                rk.FontFace = wk
              })), Yk.push(Tk), Nj((() => {
                Yk.forEach((kk => kk()))
              }))
            }(kk)))
          }
          Ak("selection", (() => function(kk) {
            const {
              doc: Rk,
              mirror: jk,
              blockClass: rk,
              blockSelector: Yk,
              selectionCb: Qk
            } = kk;
            let wk = !0;
            const Tk = Nj((() => {
              const kk = Rk.getSelection();
              if (!kk || wk && (null == kk ? void 0 : kk.isCollapsed)) return;
              wk = kk.isCollapsed || !1;
              const Tk = [],
                ck = kk.rangeCount || 0;
              for (let Rk = 0; ck > Rk; Rk++) {
                const {
                  startContainer: Qk,
                  startOffset: wk,
                  endContainer: ck,
                  endOffset: yk
                } = kk.getRangeAt(Rk);
                Ij(Qk, rk, Yk, !0) || Ij(ck, rk, Yk, !0) || Tk.push({
                  start: jk.getId(Qk),
                  startOffset: wk,
                  end: jk.getId(ck),
                  endOffset: yk
                })
              }
              Qk({
                AC: Tk
              })
            }));
            return Tk(), wj("selectionchange", Tk)
          }(kk))), Ak("customElement", (() => function(kk) {
            let {
              doc: Rk,
              customElementCb: jk
            } = kk;
            const rk = Rk.defaultView;
            return rk && rk.customElements ? ak(rk.customElements, "define", (function(kk) {
              return function(Rk, rk, Yk) {
                try {
                  jk({
                    define: {
                      name: Rk
                    }
                  })
                } catch (kk) {
                  console.warn(`Custom element callback failed for ${Rk}`)
                }
                return kk.apply(this, [Rk, rk, Yk])
              }
            })) : () => {}
          }(kk)));
          for (const Rk of kk.plugins) Ak(`plugin:${Rk.name}`, (() => Rk.observer(Rk.callback, jk, Rk.options)))
        } catch (kk) {
          try {
            Tk()
          } catch (kk) {}
          throw kk
        }
        return Tk
      }

      function Oj(kk) {
        return void 0 !== window[kk]
      }

      function Mj(kk) {
        return Boolean(void 0 !== window[kk] && window[kk].prototype && "insertRule" in window[kk].prototype && "deleteRule" in window[kk].prototype)
      }
      var kr = class {
          constructor(kk) {
            QR(this, "generateIdFn", void 0), QR(this, "iframeRemoteIdToLocalIdMap", new WeakMap), QR(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = kk
          }
          getId(kk, Rk, jk, rk) {
            if (0 > Rk) return Rk;
            const Yk = jk || this.getRemoteIdToLocalIdMap(kk),
              Qk = rk || this.getLocalIdToRemoteIdMap(kk);
            let wk = Yk.get(Rk);
            return void 0 === wk && (wk = this.generateIdFn(), Yk.set(Rk, wk), Qk.set(wk, Rk)), wk
          }
          getIds(kk, Rk) {
            const jk = this.getRemoteIdToLocalIdMap(kk),
              rk = this.getLocalIdToRemoteIdMap(kk);
            return Rk.map((Rk => this.getId(kk, Rk, jk, rk)))
          }
          getRemoteId(kk, Rk, jk) {
            var rk;
            return "number" != typeof Rk || 0 > Rk ? Rk : null !== (rk = (jk || this.getLocalIdToRemoteIdMap(kk)).get(Rk)) && void 0 !== rk ? rk : -1
          }
          getRemoteIds(kk, Rk) {
            const jk = this.getLocalIdToRemoteIdMap(kk);
            return Rk.map((Rk => this.getRemoteId(kk, Rk, jk)))
          }
          reset(kk) {
            if (!kk) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(kk), this.iframeLocalIdToRemoteIdMap.delete(kk)
          }
          getRemoteIdToLocalIdMap(kk) {
            let Rk = this.iframeRemoteIdToLocalIdMap.get(kk);
            return Rk || (Rk = new Map, this.iframeRemoteIdToLocalIdMap.set(kk, Rk)), Rk
          }
          getLocalIdToRemoteIdMap(kk) {
            let Rk = this.iframeLocalIdToRemoteIdMap.get(kk);
            return Rk || (Rk = new Map, this.iframeLocalIdToRemoteIdMap.set(kk, Rk)), Rk
          }
        },
        Rr = class {
          constructor(kk) {
            QR(this, "iframes", new WeakMap), QR(this, "crossOriginIframeMap", new WeakMap), QR(this, "crossOriginIframeMirror", new kr(JR)), QR(this, "crossOriginIframeStyleMirror", void 0), QR(this, "crossOriginIframeRootIdMap", new WeakMap), QR(this, "mirror", void 0), QR(this, "mutationCb", void 0), QR(this, "wrappedEmit", void 0), QR(this, "loadListener", void 0), QR(this, "pageHideListener", void 0), QR(this, "stylesheetManager", void 0), QR(this, "recordCrossOriginIframes", void 0), QR(this, "messageHandler", void 0), QR(this, "nestedIframeListeners", new Map), QR(this, "attachedWindows", new WeakMap), QR(this, "attachedDocuments", new WeakMap), QR(this, "attachedIframes", new Map), QR(this, "loadListenerDisposers", new WeakMap), QR(this, "iframeElementsById", new Map), QR(this, "pageHideHandlers", new WeakMap), this.mutationCb = kk.mutationCb, this.wrappedEmit = kk.wrappedEmit, this.stylesheetManager = kk.stylesheetManager, this.recordCrossOriginIframes = kk.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new kr(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = kk.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(kk) {
            this.iframes.set(kk, !0), kk.contentWindow && this.crossOriginIframeMap.set(kk.contentWindow, kk)
          }
          registerLoadListenerDisposer(kk, Rk) {
            let jk = this.loadListenerDisposers.get(kk);
            jk || (jk = new Set, this.loadListenerDisposers.set(kk, jk)), jk.add(Rk);
            const rk = this.mirror.getId(kk); - 1 !== rk && this.iframeElementsById.set(rk, kk)
          }
          getIframeElementById(kk) {
            var Rk, jk, rk;
            return null !== (Rk = null !== (jk = null === (rk = this.attachedIframes.get(kk)) || void 0 === rk ? void 0 : rk.element) && void 0 !== jk ? jk : this.iframeElementsById.get(kk)) && void 0 !== Rk ? Rk : null
          }
          forgetIframeId(kk) {
            this.attachedIframes.delete(kk), this.iframeElementsById.delete(kk)
          }
          disposeLoadListeners(kk) {
            const Rk = this.loadListenerDisposers.get(kk);
            Rk && (Rk.forEach((kk => cj(kk))), this.loadListenerDisposers.delete(kk))
          }
          removePageHideListener(kk) {
            const Rk = this.pageHideHandlers.get(kk);
            Rk && (Rk.forEach((kk => {
              let {
                win: Rk,
                handler: jk
              } = kk;
              Tj(Rk, "pagehide", jk)
            })), this.pageHideHandlers.delete(kk))
          }
          addLoadListener(kk) {
            this.loadListener = kk
          }
          addPageHideListener(kk) {
            this.pageHideListener = kk
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(kk, Rk) {
            const jk = this.mirror.getId(kk);
            return this.attachedIframes.set(jk, {
              element: kk,
              content: Rk
            }), jk
          }
          attachIframe(kk, Rk) {
            var jk;
            const rk = this.trackIframeContent(kk, Rk);
            if (kk.contentDocument) {
              let Rk = this.attachedDocuments.get(kk);
              Rk || (Rk = new Set, this.attachedDocuments.set(kk, Rk)), Rk.add(kk.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: rk,
                nextId: null,
                node: Rk
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Yk = kk.contentWindow;
            if (this.recordCrossOriginIframes && Yk && !this.nestedIframeListeners.has(Yk)) {
              const Rk = this.handleMessage.bind(this);
              cj((() => {
                Yk.addEventListener("message", Rk), this.nestedIframeListeners.set(Yk, Rk);
                let jk = this.attachedWindows.get(kk);
                jk || (jk = new Set, this.attachedWindows.set(kk, jk)), jk.add(Yk)
              }))
            }
            cj((() => {
              const Rk = kk.contentWindow;
              if (!Rk) return;
              let jk = this.pageHideHandlers.get(kk);
              if (jk)
                for (const kk of jk)
                  if (kk.win === Rk) return;
              const rk = () => {
                var Rk;
                null === (Rk = this.pageHideListener) || void 0 === Rk || Rk.call(this, kk), kk.contentDocument && this.mirror.removeNodeFromMap(kk.contentDocument)
              };
              Rk.addEventListener("pagehide", rk), jk || (jk = new Set, this.pageHideHandlers.set(kk, jk)), jk.add({
                win: Rk,
                handler: rk
              })
            })), null === (jk = this.loadListener) || void 0 === jk || jk.call(this, kk), kk.contentDocument && kk.contentDocument.adoptedStyleSheets && kk.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(kk.contentDocument.adoptedStyleSheets, this.mirror.getId(kk.contentDocument))
          }
          handleMessage(kk) {
            const Rk = kk;
            if ("rrweb" !== Rk.data.type || Rk.origin !== Rk.data.origin) return;
            if (!kk.source) return;
            const jk = this.crossOriginIframeMap.get(kk.source);
            if (!jk) return;
            const rk = this.transformCrossOriginEvent(jk, Rk.data.event);
            rk && this.wrappedEmit(rk, Rk.data.isCheckout)
          }
          transformCrossOriginEvent(kk, Rk) {
            switch (Rk.type) {
              case Tk.FullSnapshot: {
                this.crossOriginIframeMirror.reset(kk), this.crossOriginIframeStyleMirror.reset(kk), this.replaceIdOnNode(Rk.data.node, kk);
                const jk = Rk.data.node.id;
                return this.crossOriginIframeRootIdMap.set(kk, jk), this.patchRootIdOnNode(Rk.data.node, jk), this.trackIframeContent(kk, Rk.data.node), {
                  timestamp: Rk.timestamp,
                  type: Tk.IncrementalSnapshot,
                  data: {
                    source: ck.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(kk),
                      nextId: null,
                      node: Rk.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Tk.Meta:
              case Tk.Load:
              case Tk.DomContentLoaded:
                return !1;
              case Tk.Plugin:
                return Rk;
              case Tk.Custom:
                return this.replaceIds(Rk.data.payload, kk, ["id", "parentId", "previousId", "nextId"]), Rk;
              case Tk.IncrementalSnapshot:
                switch (Rk.data.source) {
                  case ck.Mutation:
                    return Rk.data.adds.forEach((Rk => {
                      this.replaceIds(Rk, kk, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Rk.node, kk);
                      const jk = this.crossOriginIframeRootIdMap.get(kk);
                      jk && this.patchRootIdOnNode(Rk.node, jk)
                    })), Rk.data.removes.forEach((Rk => {
                      this.replaceIds(Rk, kk, ["parentId", "id"])
                    })), Rk.data.attributes.forEach((Rk => {
                      this.replaceIds(Rk, kk, ["id"])
                    })), Rk.data.texts.forEach((Rk => {
                      this.replaceIds(Rk, kk, ["id"])
                    })), Rk;
                  case ck.Drag:
                  case ck.TouchMove:
                  case ck.MouseMove:
                    return Rk.data.positions.forEach((Rk => {
                      this.replaceIds(Rk, kk, ["id"])
                    })), Rk;
                  case ck.ViewportResize:
                    return !1;
                  case ck.MediaInteraction:
                  case ck.MouseInteraction:
                  case ck.Scroll:
                  case ck.CanvasMutation:
                  case ck.Input:
                    return this.replaceIds(Rk.data, kk, ["id"]), Rk;
                  case ck.StyleSheetRule:
                  case ck.StyleDeclaration:
                    return this.replaceIds(Rk.data, kk, ["id"]), this.replaceStyleIds(Rk.data, kk, ["styleId"]), Rk;
                  case ck.Font:
                    return Rk;
                  case ck.Selection:
                    return Rk.data.AC.forEach((Rk => {
                      this.replaceIds(Rk, kk, ["start", "end"])
                    })), Rk;
                  case ck.AdoptedStyleSheet:
                    var jk;
                    return this.replaceIds(Rk.data, kk, ["id"]), this.replaceStyleIds(Rk.data, kk, ["styleIds"]), null === (jk = Rk.data.styles) || void 0 === jk || jk.forEach((Rk => {
                      this.replaceStyleIds(Rk, kk, ["styleId"])
                    })), Rk
                }
            }
            return !1
          }
          replace(kk, Rk, jk, rk) {
            for (const Yk of rk)(Array.isArray(Rk[Yk]) || "number" == typeof Rk[Yk]) && (Rk[Yk] = Array.isArray(Rk[Yk]) ? kk.getIds(jk, Rk[Yk]) : kk.getId(jk, Rk[Yk]));
            return Rk
          }
          replaceIds(kk, Rk, jk) {
            return this.replace(this.crossOriginIframeMirror, kk, Rk, jk)
          }
          replaceStyleIds(kk, Rk, jk) {
            return this.replace(this.crossOriginIframeStyleMirror, kk, Rk, jk)
          }
          replaceIdOnNode(kk, Rk) {
            this.replaceIds(kk, Rk, ["id", "rootId"]), "childNodes" in kk && kk.childNodes.forEach((kk => {
              this.replaceIdOnNode(kk, Rk)
            }))
          }
          patchRootIdOnNode(kk, Rk) {
            kk.type === Ek.Document || kk.rootId || (kk.rootId = Rk), "childNodes" in kk && kk.childNodes.forEach((kk => {
              this.patchRootIdOnNode(kk, Rk)
            }))
          }
          removeIframeById(kk) {
            const Rk = this.attachedIframes.get(kk),
              jk = (null == Rk ? void 0 : Rk.element) || this.iframeElementsById.get(kk) || this.mirror.JN(kk);
            if (this.iframeElementsById.delete(kk), jk) {
              const kk = jk.contentWindow,
                Rk = this.attachedWindows.get(jk);
              Rk && (Rk.forEach((kk => {
                const Rk = this.nestedIframeListeners.get(kk);
                Rk && (Tj(kk, "message", Rk), this.nestedIframeListeners.delete(kk)), this.crossOriginIframeMap.delete(kk)
              })), this.attachedWindows.delete(jk)), kk && this.nestedIframeListeners.has(kk) && (Tj(kk, "message", this.nestedIframeListeners.get(kk)), this.nestedIframeListeners.delete(kk)), kk && this.crossOriginIframeMap.delete(kk), this.iframes.delete(jk), this.disposeLoadListeners(jk), this.removePageHideListener(jk);
              const rk = this.attachedDocuments.get(jk);
              rk && (rk.forEach((kk => {
                cj((() => this.mirror.removeNodeFromMap(kk)))
              })), cj((() => sj(jk, rk))), this.attachedDocuments.delete(jk))
            }
            Rk && this.attachedIframes.delete(kk)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const kk = [];
            this.attachedIframes.forEach(((Rk, jk) => {
              this.mirror.has(jk) || kk.push(jk)
            })), kk.forEach((kk => this.removeIframeById(kk)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((kk, Rk) => {
              let {
                content: jk
              } = kk;
              this.mirror.has(Rk) ? this.mutationCb({
                adds: [{
                  parentId: Rk,
                  nextId: null,
                  node: jk
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Rk)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Tj(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((kk, Rk) => {
              Tj(Rk, "message", kk)
            })), this.nestedIframeListeners.clear();
            const kk = new Set;
            this.iframeElementsById.forEach((Rk => kk.add(Rk))), this.attachedIframes.forEach((Rk => {
              let {
                element: jk
              } = Rk;
              return kk.add(jk)
            })), kk.forEach((kk => {
              this.disposeLoadListeners(kk), this.removePageHideListener(kk)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        jr = class {
          constructor(kk) {
            QR(this, "shadowDoms", new WeakSet), QR(this, "mutationCb", void 0), QR(this, "scrollCb", void 0), QR(this, "bypassOptions", void 0), QR(this, "mirror", void 0), QR(this, "restoreHandlers", []), this.mutationCb = kk.mutationCb, this.scrollCb = kk.scrollCb, this.bypassOptions = kk.bypassOptions, this.mirror = kk.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(kk, Rk) {
            var jk, Yk;
            if (!cR(kk)) return;
            if (this.shadowDoms.has(kk)) return;
            this.shadowDoms.add(kk);
            const Qk = null !== (jk = null === (Yk = pk.host(kk)) || void 0 === Yk ? void 0 : Yk.ownerDocument) && void 0 !== jk ? jk : Rk,
              {
                observer: wk,
                buffer: Tk
              } = ij(rk(rk({}, this.bypassOptions), {}, {
                doc: Qk,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), kk);
            this.restoreHandlers.push({
              doc: Qk,
              handler() {
                wk.disconnect(), Tk.destroy(), Tk.releaseCanvasManager();
                const kk = vj.indexOf(Tk); - 1 !== kk && vj.splice(kk, 1)
              }
            }), this.restoreHandlers.push({
              doc: Qk,
              handler: Vj(rk(rk({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: kk,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              kk.adoptedStyleSheets && kk.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(kk.adoptedStyleSheets, this.mirror.getId(pk.host(kk))), this.restoreHandlers.push({
                doc: Qk,
                handler: gj({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, kk)
              })
            }), 0)
          }
          observeAttachShadow(kk) {
            cj((() => {
              const Rk = kk.contentWindow,
                jk = kk.contentDocument;
              Rk && jk && this.patchAttachShadow(Rk.Element, jk)
            }))
          }
          patchAttachShadow(kk, Rk) {
            const jk = this;
            this.restoreHandlers.push({
              doc: Rk,
              handler: ak(kk.prototype, "attachShadow", (function(kk) {
                return function(rk) {
                  const Yk = kk.call(this, rk),
                    Qk = pk.shadowRoot(this);
                  return Qk && zj(this) && jk.addShadowRoot(Qk, Rk), Yk
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((kk => {
              let {
                handler: Rk
              } = kk;
              try {
                Rk()
              } catch (Rk) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(kk) {
            const Rk = [];
            for (const jk of this.restoreHandlers)
              if (jk.doc === kk) try {
                jk.handler()
              } catch (kk) {} else Rk.push(jk);
            this.restoreHandlers = Rk
          }
        },
        rr = "skip-frame";

      function Yr(kk) {
        if ("object" != typeof kk || null === kk) return !1;
        const {
          x: Rk,
          y: jk,
          width: rk,
          height: Yk
        } = kk;
        return Number.isFinite(Rk) && Number.isFinite(jk) && Number.isFinite(rk) && Number.isFinite(Yk) && rk >= 0 && Yk >= 0
      }
      for (var Qr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", wr = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Tr = 0; 64 > Tr; Tr++) wr[Qr.charCodeAt(Tr)] = Tr;
      var cr = function(kk) {
          var Rk, jk = new Uint8Array(kk),
            rk = jk.length,
            Yk = "";
          for (Rk = 0; rk > Rk; Rk += 3) Yk += Qr[jk[Rk] >> 2], Yk += Qr[(3 & jk[Rk]) << 4 | jk[Rk + 1] >> 4], Yk += Qr[(15 & jk[Rk + 1]) << 2 | jk[Rk + 2] >> 6], Yk += Qr[63 & jk[Rk + 2]];
          return rk % 3 == 2 ? Yk = Yk.substring(0, Yk.length - 1) + "=" : rk % 3 == 1 && (Yk = Yk.substring(0, Yk.length - 2) + "=="), Yk
        },
        yr = !1,
        Ur = new Map,
        Ar = (kk, Rk, jk) => {
          if (!kk || !Gr(kk, Rk) && "object" != typeof kk) return;
          const rk = function(kk, Rk) {
            let jk = Ur.get(kk);
            return jk || (jk = new Map, Ur.set(kk, jk)), jk.has(Rk) || jk.set(Rk, []), jk.get(Rk)
          }(jk, kk.constructor.name);
          let Yk = rk.indexOf(kk);
          return -1 === Yk && (Yk = rk.length, rk.push(kk)), Yk
        };

      function Cr(kk, Rk, jk, rk) {
        if (kk instanceof Array) return kk.map((kk => Cr(kk, Rk, jk, rk)));
        if (null === kk) return kk;
        if (kk instanceof Float32Array || kk instanceof Float64Array || kk instanceof Int32Array || kk instanceof Uint32Array || kk instanceof Uint8Array || kk instanceof Uint16Array || kk instanceof Int16Array || kk instanceof Int8Array || kk instanceof Uint8ClampedArray) return {
          rr_type: kk.constructor.name,
          args: [Object.values(kk)]
        };
        if (kk instanceof ArrayBuffer) return {
          rr_type: kk.constructor.name,
          base64: cr(kk)
        };
        if (kk instanceof DataView) return {
          rr_type: kk.constructor.name,
          args: [Cr(kk.buffer, Rk, jk, rk), kk.byteOffset, kk.byteLength]
        };
        if (kk instanceof HTMLImageElement) {
          const Rk = kk.constructor.name,
            {
              src: jk
            } = kk;
          return {
            rr_type: Rk,
            src: jk
          }
        }
        if (kk instanceof HTMLCanvasElement) {
          const Rk = "HTMLImageElement";
          let jk;
          try {
            jk = kk.toDataURL(rk.type, rk.quality)
          } catch (kk) {
            throw function(kk) {
              "SecurityError" === (null == kk ? void 0 : kk.name) ? yr || (yr = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", kk)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", kk)
            }(kk), kk
          }
          return {
            rr_type: Rk,
            src: jk
          }
        }
        return kk instanceof ImageData ? {
          rr_type: kk.constructor.name,
          args: [Cr(kk.data, Rk, jk, rk), kk.width, kk.height]
        } : Gr(kk, Rk) || "object" == typeof kk ? {
          rr_type: kk.constructor.name,
          index: Ar(kk, Rk, jk)
        } : kk
      }
      var Er = (kk, Rk, jk, rk) => kk.map((kk => Cr(kk, Rk, jk, rk))),
        Gr = (kk, Rk) => {
          const jk = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((kk => "function" == typeof Rk[kk]));
          return Boolean(jk.find((jk => kk instanceof Rk[jk])))
        },
        Lr = ["webgl", "webgl2"];

      function Dr(kk) {
        return "nodeType" in kk
      }

      function br(kk, Rk, jk, Yk) {
        const Qk = [];
        try {
          if (Yk) {
            const Yk = function(kk, Rk, jk) {
              const Yk = kk.GPUCanvasContext;
              if ((null == Yk ? void 0 : Yk.prototype) && "function" == typeof Yk.prototype.configure) return ak(Yk.prototype, "configure", (function(Yk) {
                return function(Qk) {
                  const wk = function(kk) {
                    const {
                      canvas: Rk
                    } = kk;
                    return Rk && "object" == typeof Rk ? Rk : null
                  }(this);
                  if (!wk || Dr(wk) && Ij(wk, Rk, jk, !0)) return Yk.call(this, Qk);
                  Dr(wk) && !("__context" in wk) && (wk.__context = "webgpu");
                  const Tk = function(kk) {
                    const Rk = kk.GPUTextureUsage;
                    return Rk ? Rk.COPY_SRC | Rk.RENDER_ATTACHMENT : null
                  }(kk);
                  return Yk.call(this, null !== Tk && Qk ? rk(rk({}, Qk), {}, {
                    usage: "number" == typeof Qk.usage ? Qk.usage | Tk : Tk
                  }) : Qk)
                }
              }))
            }(kk, Rk, jk);
            Yk && Qk.push(Yk)
          }
          const wk = ak(kk.HTMLCanvasElement.prototype, "getContext", (function(kk) {
            return function(rk) {
              const Qk = function(kk) {
                return "experimental-webgl" === kk ? "webgl" : kk
              }(rk);
              for (var wk = arguments.length, Tk = new Array(wk > 1 ? wk - 1 : 0), ck = 1; ck < wk; ck++) Tk[ck - 1] = arguments[ck];
              if (!Ij(this, Rk, jk, !0) && ("__context" in this || (this.__context = Qk), Yk && Lr.includes(Qk)))
                if (Tk[0] && "object" == typeof Tk[0]) {
                  const kk = Tk[0];
                  kk.preserveDrawingBuffer || (kk.preserveDrawingBuffer = !0)
                } else Tk.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return kk.apply(this, [rk, ...Tk])
            }
          }));
          Qk.push(wk)
        } catch (kk) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Qk.forEach((kk => kk()))
        }
      }

      function Br(kk, Rk, jk, rk, Yk, Qk, wk) {
        const Tk = [],
          ck = Object.getOwnPropertyNames(kk);
        for (const yk of ck)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(yk)) try {
            if ("function" != typeof kk[yk]) continue;
            const ck = ak(kk, yk, (function(kk) {
              return function() {
                for (var Tk = arguments.length, ck = new Array(Tk), Uk = 0; Uk < Tk; Uk++) ck[Uk] = arguments[Uk];
                const Ak = kk.apply(this, ck);
                if (Ar(Ak, Qk, this), this.canvas && "tagName" in this.canvas && !Ij(this.canvas, rk, Yk, !0)) {
                  let rk;
                  try {
                    rk = Er(ck, Qk, this, wk)
                  } catch (kk) {}
                  rk && jk(this.canvas, {
                    type: Rk,
                    property: yk,
                    args: rk
                  })
                }
                return Ak
              }
            }));
            Tk.push(ck)
          } catch (Qk) {
            const wk = Ej(kk, yk, {
              set(kk) {
                this.canvas && "tagName" in this.canvas && !Ij(this.canvas, rk, Yk, !0) && jk(this.canvas, {
                  type: Rk,
                  property: yk,
                  args: [kk],
                  setter: !0
                })
              }
            });
            Tk.push(wk)
          }
        return Tk
      }
      var Ir = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        dr = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Ir], {
          type: "text/javascript;charset=utf-8"
        });

      function lr(kk) {
        let Rk;
        try {
          if (Rk = dr && (self.URL || self.webkitURL).createObjectURL(dr), !Rk) throw "";
          const jk = new Worker(Rk, {
            name: null == kk ? void 0 : kk.name
          });
          return jk.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Rk)
          })), jk
        } catch (Rk) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ir), {
            name: null == kk ? void 0 : kk.name
          })
        }
      }
      var Sr = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function qr(kk) {
        for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
        console.warn(`[replay] canvas capture: ${kk}`, ...jk)
      }
      var nr, Kr, ar, pr = class {
          onFullSnapshot() {
            var kk;
            null === (kk = this.resetFrameDedup) || void 0 === kk || kk.call(this)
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
          constructor(kk) {
            QR(this, "pendingCanvasMutations", new Map), QR(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), QR(this, "mirror", void 0), QR(this, "mutationCb", void 0), QR(this, "resetObservers", void 0), QR(this, "frozen", !1), QR(this, "locked", !1), QR(this, "rafIdTimestamp", null), QR(this, "rafIdFlush", null), QR(this, "refCount", 0), QR(this, "torndown", !1), QR(this, "resetFrameDedup", null), QR(this, "processMutation", ((kk, Rk) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(kk) || this.pendingCanvasMutations.set(kk, []), this.pendingCanvasMutations.get(kk).push(Rk)
            }));
            const {
              sampling: Rk = "all",
              win: jk,
              blockClass: rk,
              blockSelector: Yk,
              recordCanvas: Qk,
              dataURLOptions: wk,
              resolutionScale: Tk,
              canvasMasking: ck
            } = kk;
            this.mutationCb = kk.mutationCb, this.mirror = kk.mirror, Qk && "all" === Rk && this.initCanvasMutationObserver(jk, rk, Yk, wk), Qk && "number" == typeof Rk && this.initCanvasFPSObserver(Rk, jk, rk, Yk, {
              dataURLOptions: wk,
              resolutionScale: Tk,
              canvasMasking: ck
            })
          }
          initCanvasFPSObserver(kk, Rk, jk, rk, Yk) {
            var wk = this;
            if (!("OffscreenCanvas" in Rk)) return void qr("disabled because this browser does not support OffscreenCanvas");
            const Tk = "number" == typeof Yk.resolutionScale && Number.isFinite(Yk.resolutionScale) ? Math.min(1, Math.max(.1, Yk.resolutionScale)) : 1,
              ck = br(Rk, jk, rk, !0),
              yk = new Map;
            let Uk;
            try {
              Uk = new lr
            } catch (kk) {
              return qr(`disabled because the encode worker did not start. ${Sr}`, kk), void ck()
            }
            let Ck = !1;
            Uk.onerror = kk => {
              var Rk;
              Ck = !0, qr(`stopped because the encode worker failed. ${Sr}`, kk), cancelAnimationFrame(Dk), null === (Rk = Uk.terminate) || void 0 === Rk || Rk.call(Uk), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Uk.postMessage({
                resetFrameDedup: !0
              })
            }, Uk.onmessage = kk => {
              const {
                id: Rk
              } = kk.data;
              if (yk.set(Rk, !1), !("base64" in kk.data)) return;
              const {
                base64: jk,
                type: rk,
                displayWidth: Yk,
                displayHeight: Qk
              } = kk.data;
              this.mutationCb({
                id: Rk,
                type: Ak["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Yk, Qk]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: jk
                      }],
                      type: rk
                    }]
                  }, 0, 0, Yk, Qk]
                }],
                displayWidth: Yk,
                displayHeight: Qk
              })
            };
            let Ek = !1,
              Gk = !1;
            const Lk = 1e3 / kk;
            let Dk, bk = 0;
            const Bk = kk => {
              var ck;
              Ck || (bk && Lk > kk - bk || (bk = kk, (() => {
                const kk = [],
                  Yk = Rk => {
                    try {
                      Rk.querySelectorAll("canvas").forEach((Rk => {
                        Ij(Rk, jk, rk, !0) || kk.push(Rk)
                      })), Rk.querySelectorAll("*").forEach((kk => {
                        kk.shadowRoot && Yk(kk.shadowRoot)
                      }))
                    } catch (kk) {}
                  };
                return Yk(Rk.document), kk
              })().forEach((ck = Qk((function*(kk) {
                const Rk = wk.mirror.getId(kk);
                if (-1 !== Rk && !yk.get(Rk) && 0 !== kk.width && 0 !== kk.height) {
                  yk.set(Rk, !0);
                  try {
                    if (["webgl", "webgl2"].includes(kk.__context)) {
                      var jk, rk;
                      const Yk = kk.getContext(kk.__context);
                      if (null == Yk || null === (jk = Yk.isContextLost) || void 0 === jk ? void 0 : jk.call(Yk)) return void yk.set(Rk, !1);
                      !1 === (null == Yk || null === (rk = Yk.getContextAttributes()) || void 0 === rk ? void 0 : rk.preserveDrawingBuffer) && Yk.clear(Yk.COLOR_BUFFER_BIT)
                    }
                    const Qk = kk.clientWidth || kk.width,
                      wk = kk.clientHeight || kk.height,
                      ck = Math.max(1, Math.round(Qk * Tk)),
                      Ak = Math.max(1, Math.round(wk * Tk)),
                      Ck = function(kk, Rk, jk, rk, Yk, Qk) {
                        if (!kk || "function" != typeof kk.regionsFn) return;
                        let wk;
                        try {
                          wk = kk.regionsFn(Rk)
                        } catch (kk) {
                          return rr
                        }
                        if (void 0 === wk) return;
                        if (!Array.isArray(wk) || !wk.every(Yr)) return rr;
                        const Tk = jk / Yk,
                          ck = rk / Qk;
                        return wk.filter((kk => kk.width > 0 && kk.height > 0)).map((kk => {
                          const Rk = Math.floor(kk.x * Tk),
                            jk = Math.floor(kk.y * ck);
                          return {
                            x: Rk,
                            y: jk,
                            width: Math.ceil((kk.x + kk.width) * Tk) - Rk,
                            height: Math.ceil((kk.y + kk.height) * ck) - jk
                          }
                        }))
                      }(Yk.canvasMasking, kk, ck, Ak, Qk, wk);
                    if ("skip-frame" === Ck) return Ek || (Ek = !0, qr("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void yk.set(Rk, !1);
                    const Gk = yield createImageBitmap(kk, 1 > Tk ? {
                      resizeWidth: ck,
                      resizeHeight: Ak,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: ck,
                      resizeHeight: Ak
                    });
                    Uk.postMessage({
                      id: Rk,
                      bitmap: Gk,
                      width: ck,
                      height: Ak,
                      displayWidth: Qk,
                      displayHeight: wk,
                      dataURLOptions: Yk.dataURLOptions,
                      maskRegions: Ck
                    }, [Gk])
                  } catch (kk) {
                    Gk || (Gk = !0, qr("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", kk)), yk.set(Rk, !1)
                  }
                }
              })), function(kk) {
                return ck.apply(this, arguments)
              }))), Dk = requestAnimationFrame(Bk))
            };
            Dk = requestAnimationFrame(Bk), this.resetObservers = () => {
              var kk;
              ck(), cancelAnimationFrame(Dk), null === (kk = Uk.terminate) || void 0 === kk || kk.call(Uk), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(kk, Rk, jk, rk) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Yk = br(kk, Rk, jk, !1),
              Qk = function(kk, Rk, jk, rk, Yk) {
                const Qk = [],
                  wk = Object.getOwnPropertyNames(Rk.CanvasRenderingContext2D.prototype);
                for (const Tk of wk) try {
                  if ("function" != typeof Rk.CanvasRenderingContext2D.prototype[Tk]) continue;
                  const wk = ak(Rk.CanvasRenderingContext2D.prototype, Tk, (function(Qk) {
                    return function() {
                      for (var wk = arguments.length, ck = new Array(wk), yk = 0; yk < wk; yk++) ck[yk] = arguments[yk];
                      return Ij(this.canvas, jk, rk, !0) || setTimeout((() => {
                        let jk;
                        try {
                          jk = Er(ck, Rk, this, Yk)
                        } catch (kk) {
                          return
                        }
                        kk(this.canvas, {
                          type: Ak["2D"],
                          property: Tk,
                          args: jk
                        })
                      }), 0), Qk.apply(this, ck)
                    }
                  }));
                  Qk.push(wk)
                } catch (Yk) {
                  const wk = Ej(Rk.CanvasRenderingContext2D.prototype, Tk, {
                    set(Rk) {
                      Ij(this.canvas, jk, rk, !0) || kk(this.canvas, {
                        type: Ak["2D"],
                        property: Tk,
                        args: [Rk],
                        setter: !0
                      })
                    }
                  });
                  Qk.push(wk)
                }
                return () => {
                  Qk.forEach((kk => kk()))
                }
              }(this.processMutation.bind(this), kk, Rk, jk, rk),
              wk = function(kk, Rk, jk, rk, Yk) {
                const Qk = [];
                return void 0 !== Rk.WebGLRenderingContext && Qk.push(...Br(Rk.WebGLRenderingContext.prototype, Ak.WebGL, kk, jk, rk, Rk, Yk)), void 0 !== Rk.WebGL2RenderingContext && Qk.push(...Br(Rk.WebGL2RenderingContext.prototype, Ak.WebGL2, kk, jk, rk, Rk, Yk)), () => {
                  Qk.forEach((kk => kk()))
                }
              }(this.processMutation.bind(this), kk, Rk, jk, rk);
            this.resetObservers = () => {
              Yk(), Qk(), wk()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const kk = Rk => {
              this.rafStamps.latestId = Rk, this.rafIdTimestamp = requestAnimationFrame(kk)
            };
            this.rafIdTimestamp = requestAnimationFrame(kk)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((kk, Rk) => {
              const jk = this.mirror.getId(Rk);
              this.flushPendingCanvasMutationFor(Rk, jk)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(kk, Rk) {
            if (this.frozen || this.locked) return;
            const jk = this.pendingCanvasMutations.get(kk);
            if (!jk || -1 === Rk) return;
            const rk = jk.map((kk => function(kk, Rk) {
                if (null == kk) return {};
                var jk, rk, Yk = function(kk, Rk) {
                  if (null == kk) return {};
                  var jk = {};
                  for (var rk in kk)
                    if ({}.hasOwnProperty.call(kk, rk)) {
                      if (Rk.includes(rk)) continue;
                      jk[rk] = kk[rk]
                    } return jk
                }(kk, Rk);
                if (Object.getOwnPropertySymbols) {
                  var Qk = Object.getOwnPropertySymbols(kk);
                  for (rk = 0; Qk.length > rk; rk++) Rk.includes(jk = Qk[rk]) || {}.propertyIsEnumerable.call(kk, jk) && (Yk[jk] = kk[jk])
                }
                return Yk
              }(kk, wk))),
              {
                type: Yk
              } = jk[0];
            this.mutationCb({
              id: Rk,
              type: Yk,
              commands: rk
            }), this.pendingCanvasMutations.delete(kk)
          }
        },
        zr = class {
          constructor(kk) {
            var Rk;
            QR(this, "trackedLinkElements", new WeakSet), QR(this, "pendingDeferredSheets", new Set), QR(this, "mutationCb", void 0), QR(this, "adoptedStyleSheetCb", void 0), QR(this, "maskAllElementAttributes", void 0), QR(this, "maskAttributeFn", void 0), QR(this, "styleMirror", new aj), this.mutationCb = kk.mutationCb, this.adoptedStyleSheetCb = kk.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Rk = kk.maskAllElementAttributes) && void 0 !== Rk && Rk, this.maskAttributeFn = kk.maskAttributeFn
          }
          attachLinkElement(kk, Rk) {
            "_cssText" in Rk.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Rk.id,
                attributes: Rk.attributes
              }]
            }), this.trackLinkElement(kk)
          }
          beginDeferredLinkInlining(kk, Rk) {
            if (-1 === Rk || !kk.isConnected) return null;
            let jk = null,
              rk = null;
            try {
              rk = kk.sheet, rk && (jk = function(kk) {
                const Rk = [];
                let jk = !1,
                  rk = null;
                const Yk = new Map;

                function Qk(kk) {
                  const Yk = Rk.pop();
                  if ("group" === Yk.kind) {
                    if (null === kk) {
                      for (; Rk.length > 0 && "group" === Rk[Rk.length - 1].kind;) Rk.pop();
                      return void Qk(null)
                    }
                    const jk = Rk[Rk.length - 1];
                    return jk.parts.push(kk), void(jk.index += 1)
                  }
                  if (!Yk.importRule) return jk = !0, void(rk = kk);
                  wk(Rk[Rk.length - 1], Yk.importRule, kk)
                }

                function wk(kk, Rk, jk) {
                  try {
                    let Yk;
                    try {
                      Yk = jk || UR(Rk)
                    } catch (kk) {
                      Yk = Rk.cssText
                    }
                    try {
                      var rk;
                      Yk && (null === (rk = Rk.styleSheet) || void 0 === rk ? void 0 : rk.href) && (Yk = HR(Yk, Rk.styleSheet.href))
                    } catch (kk) {}
                    Yk && kk.parts.push(Yk), kk.index += 1
                  } catch (kk) {
                    Qk(null)
                  }
                }

                function Tk(kk) {
                  const jk = kk.rules[kk.index];
                  if ("sheet" === kk.kind && LR(jk)) {
                    const rk = Yk.get(jk);
                    return null === rk ? (kk.parts.push(jk.cssText), void(kk.index += 1)) : rk ? void Rk.push({
                      kind: "sheet",
                      sheet: rk.sheet,
                      rules: rk.rules,
                      sheetHref: rk.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: jk
                    }) : void wk(kk, jk, null)
                  }
                  if (function(kk, jk) {
                      try {
                        const rk = function(kk) {
                          const Rk = kk;
                          if (!Rk.cssRules || 0 === Rk.cssRules.length) return null;
                          if (Rk.media && "string" == typeof Rk.media.mediaText) return `@media ${Rk.media.mediaText} {`;
                          if (DR(kk)) {
                            if ("number" == typeof Rk.type && 1 !== Rk.type) return null;
                            const jk = Rk.style ? Rk.style.cssText : "";
                            return `${kk.selectorText} {${jk?" "+jk:""}`
                          }
                          if ("containerName" in Rk) return "string" != typeof Rk.containerQuery || Rk.containerName && !bR.test(Rk.containerName) ? null : `@container ${Rk.containerName?`${Rk.containerName} `:""}${Rk.containerQuery} {`;
                          if ("string" == typeof Rk.conditionText) {
                            let rk = "";
                            try {
                              var jk;
                              rk = (null === (jk = kk.constructor) || void 0 === jk ? void 0 : jk.name) || ""
                            } catch (kk) {
                              return null
                            }
                            return "" === rk || "Object" === rk || "CSSSupportsRule" === rk ? `@supports ${Rk.conditionText} {` : null
                          }
                          return "string" == typeof Rk.name ? "keyText" in Rk.cssRules[0] ? bR.test(Rk.name) ? `@keyframes ${Rk.name} {` : null : "" === Rk.name ? "@layer {" : BR.test(Rk.name) ? `@layer ${Rk.name} {` : null : null
                        }(kk);
                        if (null === rk) return !1;
                        const Yk = jk.sheetHref;
                        return Rk.push({
                          kind: "group",
                          rules: Array.from(kk.cssRules),
                          sheetHref: Yk,
                          index: 0,
                          parts: [],
                          prelude: Yk ? HR(rk, Yk) : rk,
                          fixColons: "sheet" === jk.kind && DR(kk) && kk.selectorText.includes(":")
                        }), !0
                      } catch (kk) {
                        return !1
                      }
                    }(jk, kk)) return;
                  let rk = jk.cssText;
                  "sheet" === kk.kind && DR(jk) && jk.selectorText.includes(":") && (rk = GR(rk)), kk.parts.push(kk.sheetHref ? HR(rk, kk.sheetHref) : rk), kk.index += 1
                }
                return function(kk) {
                  try {
                    const jk = kk.rules || kk.cssRules;
                    if (!jk) return !1;
                    Wk(jk);
                    let rk = kk.href;
                    !rk && kk.ownerNode && (rk = kk.ownerNode.baseURI);
                    const Qk = Array.from(jk);
                    return Rk.push({
                        kind: "sheet",
                        sheet: kk,
                        rules: Qk,
                        sheetHref: rk,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(kk, Rk) {
                        const jk = [{
                          sheet: Rk,
                          rules: kk,
                          index: 0
                        }];
                        for (; jk.length > 0;) {
                          const Rk = jk[jk.length - 1];
                          if (Rk.index >= Rk.rules.length) {
                            jk.pop();
                            continue
                          }
                          const rk = Rk.rules[Rk.index];
                          if (Rk.index += 1, !LR(rk) || Yk.has(rk)) continue;
                          let Qk = null;
                          try {
                            Qk = rk.styleSheet
                          } catch (kk) {
                            Yk.set(rk, null);
                            continue
                          }
                          if (Qk && !jk.some((kk => kk.sheet === Qk))) try {
                            const kk = Qk.rules || Qk.cssRules;
                            if (!kk) continue;
                            Wk(kk);
                            let Rk = Qk.href;
                            !Rk && Qk.ownerNode && (Rk = Qk.ownerNode.baseURI);
                            const wk = Array.from(kk);
                            Yk.set(rk, {
                              sheet: Qk,
                              rules: wk,
                              sheetHref: Rk
                            }), jk.push({
                              sheet: Qk,
                              rules: wk,
                              index: 0
                            })
                          } catch (kk) {}
                        }
                      }(Qk, kk), !0
                  } catch (kk) {
                    return !1
                  }
                }(kk) || (jk = !0), {
                  advance(kk) {
                    if (jk) return !0;
                    const Yk = zk();
                    let wk = kk > 0 ? kk : 1;
                    try {
                      for (; !jk && wk > 0;) {
                        const jk = Rk[Rk.length - 1];
                        if (jk.index >= jk.rules.length) {
                          let Rk = null;
                          try {
                            if ("group" === jk.kind) {
                              const kk = jk.prelude + jk.parts.join("") + "}";
                              Rk = jk.fixColons ? GR(kk) : kk
                            } else Rk = yR(jk.parts.join(""))
                          } catch (kk) {}
                          Qk(Rk)
                        } else {
                          wk -= 1;
                          try {
                            Tk(jk)
                          } catch (kk) {
                            Qk(null)
                          }
                        }
                      }
                    } catch (kk) {
                      jk = !0, rk = null
                    } finally {
                      Mk(zk() - Yk)
                    }
                    return jk
                  },
                  text: () => jk ? rk : null,
                  remainingRules() {
                    if (jk) return 0;
                    let kk = 0;
                    for (const jk of Rk) kk += jk.rules.length - jk.index;
                    return kk
                  }
                }
              }(rk))
            } catch (kk) {}
            if (!jk || !rk) return jR(), null;
            const Yk = jk;
            let Qk = !1;
            const wk = {
              sheet: rk,
              invalidate() {
                Qk = !0
              }
            };
            this.pendingDeferredSheets.add(wk);
            let Tk = !1;
            return {
              advance: jk => {
                if (Tk) return !0;
                const ck = zk(),
                  yk = tk();
                let Uk = !0;
                try {
                  if (Qk) return Tk = !0, jR(), !0;
                  if (!Yk.advance(jk)) return Uk = !1, !1;
                  Tk = !0;
                  const wk = Yk.text();
                  if (!kk.isConnected) return !0;
                  let ck = null;
                  try {
                    ck = kk.sheet
                  } catch (kk) {}
                  return ck !== rk ? (jR(), !0) : wk ? (this.emitCssTextMutation(kk, Rk, wk), !0) : (jR(), !0)
                } finally {
                  Uk && this.pendingDeferredSheets.delete(wk), Xk(Ak = zk() - ck, null != (Ck = yk) ? Ck : Fk) || (mk.totalMs += Ak, Ak > mk.slowestSliceMs && (mk.slowestSliceMs = Ak))
                }
                var Ak, Ck
              },
              remainingRules: () => Yk.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(wk)
              }
            }
          }
          onCssomSheetMutation(kk) {
            if (kk && 0 !== this.pendingDeferredSheets.size)
              for (const Rk of this.pendingDeferredSheets) Rk.sheet === kk && (this.pendingDeferredSheets.delete(Rk), Rk.invalidate())
          }
          inlineDeferredLinkElement(kk, Rk) {
            var jk;
            null === (jk = this.beginDeferredLinkInlining(kk, Rk)) || void 0 === jk || jk.advance(1 / 0)
          }
          emitCssTextMutation(kk, Rk, jk) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Rk,
                attributes: {
                  _cssText: qR({
                    element: kk,
                    name: "_cssText",
                    value: jk,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(kk) {
            this.trackedLinkElements.has(kk) || (this.trackedLinkElements.add(kk), this.trackStylesheetInLinkElement(kk))
          }
          adoptStyleSheets(kk, Rk) {
            if (0 === kk.length) return;
            const jk = {
                id: Rk,
                styleIds: []
              },
              rk = [];
            for (const Yk of kk) {
              let kk;
              if (this.styleMirror.has(Yk)) kk = this.styleMirror.getId(Yk);
              else {
                const Rk = this.styleMirror.add(Yk);
                kk = Rk;
                const jk = zk();
                try {
                  Ok((() => {
                    try {
                      const kk = Yk.rules || Yk.cssRules;
                      kk && Wk(kk)
                    } catch (kk) {}
                    rk.push({
                      styleId: Rk,
                      rules: Array.from(Yk.rules || CSSRule, ((kk, Rk) => ({
                        rule: ER(kk, Yk.href),
                        index: Rk
                      })))
                    })
                  }))
                } finally {
                  Mk(zk() - jk)
                }
              }
              jk.styleIds.push(kk)
            }
            rk.length > 0 && (jk.styles = rk), this.adoptedStyleSheetCb(jk)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), OR.forEach((kk => kk.abort())), OR.clear()
          }
          trackStylesheetInLinkElement(kk) {}
        },
        Fr = class {
          constructor() {
            QR(this, "nodeMap", new WeakMap), QR(this, "active", !1)
          }
          inOtherBuffer(kk, Rk) {
            const jk = this.nodeMap.get(kk);
            return jk && Array.from(jk).some((kk => kk !== Rk))
          }
          add(kk, Rk) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(kk, (this.nodeMap.get(kk) || new Set).add(Rk))
          }
          destroy() {}
        },
        Hr = !1;
      try {
        if (2 !== Array.from([1], (kk => 2 * kk))[0]) {
          var Zr;
          const kk = document.createElement("iframe");
          document.body.appendChild(kk), Array.from = (null === (Zr = kk.contentWindow) || void 0 === Zr ? void 0 : Zr.Array.from) || Array.from, document.body.removeChild(kk)
        }
      } catch (kk) {
        console.debug("Unable to override Array.from", kk)
      }
      var or = new IR,
        tr = new Set([ck.Mutation, ck.MediaInteraction, ck.StyleSheetRule, ck.CanvasMutation, ck.Font, ck.Log, ck.StyleDeclaration, ck.AdoptedStyleSheet]);

      function Xr(kk) {
        const Rk = window;
        if ("function" == typeof Rk.requestIdleCallback) {
          const jk = Rk.requestIdleCallback(kk, {
            timeout: 2e3
          });
          return {
            cancel() {
              var kk;
              return null === (kk = Rk.cancelIdleCallback) || void 0 === kk ? void 0 : kk.call(Rk, jk)
            }
          }
        }
        const jk = setTimeout(kk, 250);
        return {
          cancel: () => clearTimeout(jk)
        }
      }

      function xr() {
        let kk, Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          jk = !1,
          Yk = !1;
        const {
          emit: Qk,
          checkoutEveryNms: wk,
          checkoutEveryNth: yk,
          blockClass: Uk = "rr-block",
          blockSelector: Ak = null,
          ignoreClass: Ck = "rr-ignore",
          ignoreSelector: Ek = null,
          maskTextClass: Gk = "rr-mask",
          maskTextSelector: Lk = null,
          inlineStylesheet: Dk = !0,
          inlineStylesheetBudgetRules: bk,
          maskAllInputs: Bk,
          maskInputOptions: Ik,
          slimDOMOptions: dk,
          maskInputFn: lk,
          maskTextFn: Sk,
          maskAllElementAttributes: qk = !1,
          maskAttributeFn: nk,
          hooks: Kk,
          packFn: ak,
          sampling: zk = {},
          dataURLOptions: Fk = {},
          canvasResolutionScale: Hk,
          canvasMasking: tk,
          mousemoveWait: Xk,
          recordDOM: xk = !0,
          recordCanvas: Jk = !1,
          recordCrossOriginIframes: Nk = !1,
          recordAfter: vk = ("DOMContentLoaded" === Rk.recordAfter ? Rk.recordAfter : "load"),
          userTriggeredOnInput: fk = !1,
          collectFonts: ik = !1,
          inlineImages: Vk = !1,
          plugins: sk,
          keepIframeSrcFn: uk = () => !1,
          ignoreCSSAttributes: Pk = new Set([]),
          attributeFilter: mk,
          errorHandler: ek
        } = Rk;
        ! function(kk) {
          Hj = kk
        }(ek);
        const Wk = rk({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Fk),
          Ok = !Nk || window.parent === window;
        let Mk = !1;
        if (!Ok) try {
          window.parent.document && (Mk = !1)
        } catch (Rk) {
          Mk = !0
        }
        if (Ok && !Qk) throw new Error("emit function is required");
        if (!Ok && !Mk) return () => {};
        void 0 !== Xk && void 0 === zk.mousemove && (zk.mousemove = Xk), or.reset();
        const kR = !0 === Bk ? {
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
          } : void 0 !== Ik ? Ik : {
            password: !0
          },
          jR = Yj(void 0 !== dk && dk);
        let YR;
        ! function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in kk && !kk.NodeList.prototype.forEach && (kk.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in kk && !kk.DOMTokenList.prototype.forEach && (kk.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let QR = 0;
        const wR = new Map;
        let TR, cR;
        const yR = kk => {
          for (const Rk of sk || []) Rk.eventProcessor && (kk = Rk.eventProcessor(kk));
          return ak && !Mk && (kk = ak(kk)), kk
        };
        nr = (kk, Rk) => {
          var jk;
          const rk = kk;
          if (rk.timestamp = Gj(), !(null === (jk = vj[0]) || void 0 === jk ? void 0 : jk.isFrozen()) || rk.type === Tk.FullSnapshot || rk.type === Tk.IncrementalSnapshot && tr.has(rk.data.source) || vj.forEach((kk => kk.unfreeze())), Ok) null == Qk || Qk(yR(rk), Rk);
          else if (Mk) {
            const kk = {
              type: "rrweb",
              event: yR(rk),
              origin: window.location.origin,
              isCheckout: Rk
            };
            window.parent.postMessage(kk, "*")
          }
          if (rk.type === Tk.FullSnapshot) YR = rk, QR = 0;
          else if (rk.type === Tk.IncrementalSnapshot) {
            if (rk.data.source === ck.Mutation && rk.data.isAttachIframe) return;
            QR++, (yk && QR >= yk || wk && rk.timestamp - YR.timestamp > wk) && Kr(!0)
          }
        };
        const UR = kk => {
            if (kk.removes && kk.removes.length > 0) {
              const Rk = kk.adds.length > 0 ? new Set(kk.adds.map((kk => kk.node.id))) : null,
                jk = new Set;
              if (kk.adds.length > 0)
                for (const rk of kk.adds) {
                  const kk = or.JN(rk.node.id);
                  kk && "IFRAME" === kk.nodeName && jk.add(kk)
                }
              kk.removes.forEach((kk => {
                let {
                  id: rk
                } = kk;
                if (Rk && Rk.has(rk)) return;
                const Yk = GR.getIframeElementById(rk);
                Yk && jk.has(Yk) ? GR.forgetIframeId(rk) : (null == TR || TR(rk), GR.removeIframeById(rk))
              })), null == cR || cR(), GR.cleanupDetachedIframes()
            }
            nr({
              type: Tk.IncrementalSnapshot,
              data: rk({
                source: ck.Mutation
              }, kk)
            })
          },
          AR = kk => nr({
            type: Tk.IncrementalSnapshot,
            data: rk({
              source: ck.Scroll
            }, kk)
          }),
          CR = kk => nr({
            type: Tk.IncrementalSnapshot,
            data: rk({
              source: ck.CanvasMutation
            }, kk)
          }),
          ER = new zr({
            mutationCb: UR,
            adoptedStyleSheetCb: kk => nr({
              type: Tk.IncrementalSnapshot,
              data: rk({
                source: ck.AdoptedStyleSheet
              }, kk)
            }),
            maskAllElementAttributes: qk,
            maskAttributeFn: nk
          }),
          GR = new Rr({
            mirror: or,
            mutationCb: UR,
            stylesheetManager: ER,
            recordCrossOriginIframes: Nk,
            wrappedEmit: nr
          });
        for (const rk of sk || []) rk.getMirror && rk.getMirror({
          nodeMirror: or,
          crossOriginIframeMirror: GR.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: GR.crossOriginIframeStyleMirror
        });
        const LR = new Fr,
          DR = null == tk ? void 0 : tk.configured;
        ar = new pr({
          recordCanvas: Jk,
          mutationCb: CR,
          win: window,
          blockClass: Uk,
          blockSelector: Ak,
          mirror: or,
          sampling: zk.canvas,
          dataURLOptions: Wk,
          resolutionScale: Hk,
          canvasMasking: tk
        });
        const bR = new jr({
          mutationCb: UR,
          scrollCb: AR,
          bypassOptions: {
            blockClass: Uk,
            blockSelector: Ak,
            maskTextClass: Gk,
            maskTextSelector: Lk,
            inlineStylesheet: Dk,
            maskInputOptions: kR,
            dataURLOptions: Wk,
            maskTextFn: Sk,
            maskInputFn: lk,
            maskAllElementAttributes: qk,
            maskAttributeFn: nk,
            recordCanvas: Jk,
            canvasMaskingConfigured: DR,
            inlineImages: Vk,
            sampling: zk,
            slimDOMOptions: jR,
            iframeManager: GR,
            stylesheetManager: ER,
            canvasManager: ar,
            keepIframeSrcFn: uk,
            processedNodeManager: LR,
            attributeFilter: mk
          },
          mirror: or
        });
        Kr = function() {
          let Rk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (xk) {
            hk(bk);
            try {
              if (nr({
                  type: Tk.Meta,
                  data: {
                    href: window.location.href,
                    width: bj(),
                    height: Dj()
                  }
                }, Rk), jk) return;
              null == kk || kk.cancel(), kk = void 0, ER.reset(), bR.init(), vj.forEach((kk => kk.lock()));
              let rk = null,
                Yk = [];
              try {
                rk = function(kk, Rk) {
                  const {
                    mirror: jk = new IR,
                    blockClass: rk = "rr-block",
                    blockSelector: Yk = null,
                    maskTextClass: Qk = "rr-mask",
                    maskTextSelector: wk = null,
                    inlineStylesheet: Tk = !0,
                    inlineImages: ck = !1,
                    recordCanvas: yk = !1,
                    canvasMaskingConfigured: Uk,
                    maskAllInputs: Ak = !1,
                    maskTextFn: Ck,
                    maskInputFn: Ek,
                    maskAllElementAttributes: Gk = !1,
                    maskAttributeFn: Lk,
                    slimDOM: Dk = !1,
                    dataURLOptions: bk,
                    preserveWhiteSpace: Bk,
                    onSerialize: Ik,
                    onIframeLoad: dk,
                    iframeLoadTimeout: lk,
                    onIframeListenerRegistered: Sk,
                    onStylesheetLoad: qk,
                    stylesheetLoadTimeout: nk,
                    keepIframeSrcFn: Kk = () => !1,
                    maxDepth: ak,
                    inlineStylesheetBudgetRules: pk
                  } = Rk || {}, zk = !0 === Ak ? {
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
                  } : !1 === Ak ? {
                    password: !0
                  } : Ak, Fk = Yj(Dk);
                  hk(pk);
                  try {
                    return rj(kk, {
                      doc: kk,
                      mirror: jk,
                      blockClass: rk,
                      blockSelector: Yk,
                      maskTextClass: Qk,
                      maskTextSelector: wk,
                      skipChild: !1,
                      inlineStylesheet: Tk,
                      maskInputOptions: zk,
                      maskTextFn: Ck,
                      maskInputFn: Ek,
                      maskAllElementAttributes: Gk,
                      maskAttributeFn: Lk,
                      slimDOMOptions: Fk,
                      dataURLOptions: bk,
                      inlineImages: ck,
                      recordCanvas: yk,
                      canvasMaskingConfigured: Uk,
                      preserveWhiteSpace: Bk,
                      onSerialize: Ik,
                      onIframeLoad: dk,
                      iframeLoadTimeout: lk,
                      onIframeListenerRegistered: Sk,
                      onStylesheetLoad: qk,
                      stylesheetLoadTimeout: nk,
                      keepIframeSrcFn: Kk,
                      newlyAddedElement: !1,
                      maxDepth: ak
                    })
                  } finally {
                    gk()
                  }
                }(document, {
                  mirror: or,
                  blockClass: Uk,
                  blockSelector: Ak,
                  maskTextClass: Gk,
                  maskTextSelector: Lk,
                  inlineStylesheet: Dk,
                  maskAllInputs: kR,
                  inlineStylesheetBudgetRules: bk,
                  maskTextFn: Sk,
                  maskInputFn: lk,
                  maskAllElementAttributes: qk,
                  maskAttributeFn: nk,
                  slimDOM: jR,
                  dataURLOptions: Wk,
                  recordCanvas: Jk,
                  canvasMaskingConfigured: DR,
                  inlineImages: Vk,
                  onSerialize(kk) {
                    qj(kk, or) && GR.addIframe(kk), nj(kk, or) && ER.trackLinkElement(kk), Kj(kk) && bR.addShadowRoot(pk.shadowRoot(kk), document)
                  },
                  onIframeLoad(kk, Rk) {
                    GR.attachIframe(kk, Rk), bR.observeAttachShadow(kk)
                  },
                  onIframeListenerRegistered(kk, Rk) {
                    GR.registerLoadListenerDisposer(kk, Rk)
                  },
                  onStylesheetLoad(kk, Rk) {
                    ER.attachLinkElement(kk, Rk)
                  },
                  keepIframeSrcFn: uk
                })
              } finally {
                Yk = RR()
              }
              if (jk) return;
              if (!rk) return console.warn("Failed to snapshot the document");
              if (nr({
                  type: Tk.FullSnapshot,
                  data: {
                    node: rk,
                    initialOffset: Lj(window)
                  }
                }, Rk), jk) return;
              if (vj.forEach((kk => kk.unlock())), ar.onFullSnapshot(), Yk.length) {
                const Rk = function(kk, Rk, jk) {
                  let rk = !1,
                    Yk = null,
                    Qk = 0,
                    wk = null;
                  const Tk = () => null !== wk || kk.length > Qk,
                    ck = () => {
                      const jk = kk[Qk];
                      kk[Qk] = null, Qk += 1, jk && cj((() => {
                        wk = Rk.beginDeferredLinkInlining(jk, or.getId(jk))
                      }))
                    },
                    yk = () => {
                      if (!wk) return;
                      const kk = wk;
                      let Rk = !0;
                      cj((() => {
                        Rk = kk.advance(200)
                      })), Rk && (wk = null)
                    },
                    Uk = kk => {
                      if (Yk = null, rk) return;
                      let Rk = 0;
                      do {
                        try {
                          wk || ck(), yk()
                        } catch (kk) {
                          null == wk || wk.discard(), wk = null, rR(1)
                        }
                        Rk += 1
                      } while (!rk && Tk() && (kk ? !kk.didTimeout && kk.timeRemaining() > 5 : 10 > Rk));
                      rk || (Tk() ? Yk = Xr(Uk) : jk())
                    };
                  return Yk = Xr(Uk), {
                    cancel() {
                      rk = !0, null == wk || wk.discard(), wk = null, null == Yk || Yk.cancel(), Yk = null
                    },
                    flush() {
                      if (rk) return;
                      rk = !0, null == Yk || Yk.cancel(), Yk = null;
                      let Rk = 0,
                        Uk = 0;
                      for (; Tk() && 50 > Rk;) {
                        wk || ck();
                        const jk = wk;
                        if (jk)
                          if (Math.floor(jk.remainingRules() / 200) + 1 > 50 - Rk) jk.discard(), wk = null, Uk += 1;
                          else {
                            try {
                              yk()
                            } catch (kk) {
                              null == wk || wk.discard(), wk = null, Uk += 1
                            }
                            Rk += 1
                          }
                      }
                      if (Tk() || Uk > 0) {
                        let Rk = Uk + (null !== wk ? 1 : 0);
                        for (let jk = Qk; kk.length > jk; jk++) null !== kk[jk] && (Rk += 1);
                        rR(Rk), null == wk || wk.discard(), wk = null
                      }
                      jk()
                    }
                  }
                }(Yk, ER, (() => {
                  kk === Rk && (kk = void 0)
                }));
                kk = Rk
              }
              Nk && GR.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ER.adoptStyleSheets(document.adoptedStyleSheets, or.getId(document))
            } finally {
              gk()
            }
          }
        };
        try {
          const Rk = [];
          Rk.push(wj("pagehide", (() => {
            try {
              null == kk || kk.flush()
            } catch (Rk) {}
            kk = void 0
          }), window));
          for (const kk of ["visibilitychange", "freeze", "resume"]) Rk.push(wj(kk, Zk, document));
          TR = kk => {
            const jk = wR.get(kk);
            jk && (jk.forEach((kk => {
              cj(kk);
              const jk = Rk.indexOf(kk); - 1 !== jk && Rk.splice(jk, 1)
            })), wR.delete(kk))
          }, cR = () => {
            for (const [Rk] of wR) {
              const jk = or.JN(Rk);
              if (jk) try {
                jk.contentDocument && jk.contentDocument.defaultView || null == TR || TR(Rk)
              } catch (kk) {
                null == TR || TR(Rk)
              } else null == TR || TR(Rk)
            }
          };
          const Qk = kk => {
            var Rk;
            return Nj(Wj)({
              mutationCb: UR,
              mousemoveCb: (kk, Rk) => nr({
                type: Tk.IncrementalSnapshot,
                data: {
                  source: Rk,
                  positions: kk
                }
              }),
              mouseInteractionCb: kk => nr({
                type: Tk.IncrementalSnapshot,
                data: rk({
                  source: ck.MouseInteraction
                }, kk)
              }),
              scrollCb: AR,
              viewportResizeCb: kk => nr({
                type: Tk.IncrementalSnapshot,
                data: rk({
                  source: ck.ViewportResize
                }, kk)
              }),
              inputCb: kk => nr({
                type: Tk.IncrementalSnapshot,
                data: rk({
                  source: ck.Input
                }, kk)
              }),
              mediaInteractionCb: kk => nr({
                type: Tk.IncrementalSnapshot,
                data: rk({
                  source: ck.MediaInteraction
                }, kk)
              }),
              styleSheetRuleCb: kk => nr({
                type: Tk.IncrementalSnapshot,
                data: rk({
                  source: ck.StyleSheetRule
                }, kk)
              }),
              styleDeclarationCb: kk => nr({
                type: Tk.IncrementalSnapshot,
                data: rk({
                  source: ck.StyleDeclaration
                }, kk)
              }),
              canvasMutationCb: CR,
              fontCb: kk => nr({
                type: Tk.IncrementalSnapshot,
                data: rk({
                  source: ck.Font
                }, kk)
              }),
              selectionCb(kk) {
                nr({
                  type: Tk.IncrementalSnapshot,
                  data: rk({
                    source: ck.Selection
                  }, kk)
                })
              },
              customElementCb(kk) {
                nr({
                  type: Tk.IncrementalSnapshot,
                  data: rk({
                    source: ck.CustomElement
                  }, kk)
                })
              },
              blockClass: Uk,
              ignoreClass: Ck,
              ignoreSelector: Ek,
              maskTextClass: Gk,
              maskTextSelector: Lk,
              maskInputOptions: kR,
              inlineStylesheet: Dk,
              sampling: zk,
              recordDOM: xk,
              recordCanvas: Jk,
              canvasMaskingConfigured: DR,
              inlineImages: Vk,
              userTriggeredOnInput: fk,
              collectFonts: ik,
              doc: kk,
              maskInputFn: lk,
              maskTextFn: Sk,
              maskAllElementAttributes: qk,
              maskAttributeFn: nk,
              keepIframeSrcFn: uk,
              blockSelector: Ak,
              slimDOMOptions: jR,
              dataURLOptions: Wk,
              mirror: or,
              iframeManager: GR,
              stylesheetManager: ER,
              shadowDomManager: bR,
              processedNodeManager: LR,
              canvasManager: ar,
              ignoreCSSAttributes: Pk,
              attributeFilter: mk,
              plugins: (null == sk || null === (Rk = sk.filter((kk => kk.observer))) || void 0 === Rk ? void 0 : Rk.map((kk => ({
                name: kk.name,
                observer: kk.observer,
                options: kk.options,
                callback: Rk => nr({
                  type: Tk.Plugin,
                  data: {
                    plugin: kk.name,
                    payload: Rk
                  }
                })
              })))) || []
            }, Kk)
          };
          GR.addLoadListener((kk => {
            try {
              const jk = or.getId(kk),
                rk = Qk(kk.contentDocument);
              if ("function" == typeof rk && (Rk.push(rk), -1 !== jk)) {
                let kk = wR.get(jk);
                kk || (kk = new Set, wR.set(jk, kk)), kk.add(rk)
              }
            } catch (Rk) {
              console.warn(Rk)
            }
          })), GR.addPageHideListener((kk => {
            const Rk = or.getId(kk);
            null == TR || TR(Rk), sj(kk)
          }));
          let wk = -1;
          const yk = kk => nr({
              type: Tk.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: kk
              }
            }),
            bk = () => {
              var kk, Rk, jk, rk;
              const Yk = document,
                Qk = null !== (kk = null !== (Rk = null !== (jk = null !== (rk = Yk.fullscreenElement) && void 0 !== rk ? rk : Yk.webkitFullscreenElement) && void 0 !== jk ? jk : Yk.mozFullScreenElement) && void 0 !== Rk ? Rk : Yk.msFullscreenElement) && void 0 !== kk ? kk : null,
                Tk = Qk ? or.getId(Qk) : -1;
              Tk !== wk && (-1 !== wk && yk({
                id: wk,
                enter: !1
              }), wk = Tk, -1 !== Tk && yk({
                id: Tk,
                enter: !0
              }))
            },
            Bk = () => {
              if (jk || Yk) return;
              if (Yk = !0, Kr(), jk) return;
              const kk = Qk(document);
              jk ? "function" == typeof kk && yj([kk]) : ("function" == typeof kk && Rk.push(kk), Rk.push(wj("fullscreenchange", bk)), Rk.push(wj("webkitfullscreenchange", bk)), Rk.push(wj("mozfullscreenchange", bk)), Rk.push(wj("MSFullscreenChange", bk)), Hr = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Bk() : (Rk.push(wj("DOMContentLoaded", (() => {
            nr({
              type: Tk.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === vk && setTimeout(Bk, 0)
          }))), Rk.push(wj("load", (() => {
            nr({
              type: Tk.Load,
              data: {}
            }), "load" === vk && Bk()
          }), window))), () => {
            jk = !0;
            try {
              null == kk || kk.flush()
            } catch (Rk) {}
            kk = void 0, yj(Rk), LR.destroy(), GR.removeLoadListener(), GR.destroy(), wR.clear(), bR.reset(), or.reset(), Hr = !1, Hj = void 0
          }
        } catch (Rk) {
          console.warn(Rk)
        }
      }
      xr.addCustomEvent = (kk, Rk) => {
        if (!Hr) throw new Error("please add custom event after start recording");
        nr({
          type: Tk.Custom,
          data: {
            tag: kk,
            payload: Rk
          }
        })
      }, xr.freezePage = () => {
        vj.forEach((kk => kk.freeze()))
      }, xr.takeFullSnapshot = kk => {
        if (!Hr) throw new Error("please take full snapshot after start recording");
        Kr(kk)
      }, xr.isRecording = () => Hr, xr.mirror = or, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Jr = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Jr.source}`, "i"), new RegExp(Jr.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Nr = Object.create(null);

      function vr(kk) {
        return vr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        }, vr(kk)
      }

      function fr(kk, Rk, jk) {
        return (Rk = function(kk) {
          var Rk = function(kk) {
            if ("object" != vr(kk) || !kk) return kk;
            var Rk = kk[Symbol.toPrimitive];
            if (void 0 !== Rk) {
              var jk = Rk.call(kk, "string");
              if ("object" != vr(jk)) return jk;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(kk)
          }(kk);
          return "symbol" == vr(Rk) ? Rk : Rk + ""
        }(Rk)) in kk ? Object.defineProperty(kk, Rk, {
          value: jk,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : kk[Rk] = jk, kk
      }
      Nr.Node = Object.create(null), Nr.ShadowRoot = Object.create(null), Nr.MutationObserver = Object.create(null), Nr.Element = Object.create(null);
      var ir = class {
          constructor(kk) {
            fr(this, "fileName", void 0), fr(this, "functionName", void 0), fr(this, "lineNumber", void 0), fr(this, "columnNumber", void 0), this.fileName = kk.fileName || "", this.functionName = kk.functionName || "", this.lineNumber = kk.lineNumber, this.columnNumber = kk.columnNumber
          }
          toString() {
            const kk = this.lineNumber || "",
              Rk = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${kk}:${Rk})` : `${this.fileName}:${kk}:${Rk}`
          }
        },
        Vr = /(^|@)\S+:\d+/,
        sr = /^\s*at .*(\S+:\d+|\(native\))/m,
        ur = /^(eval@)?(\[native code])?$/,
        Pr = {
          parse(kk) {
            return kk ? void 0 !== kk.stacktrace || void 0 !== kk["opera#sourceloc"] ? this.parseOpera(kk) : kk.stack && kk.stack.match(sr) ? this.parseV8OrIE(kk) : kk.stack ? this.parseFFOrSafari(kk) : [] : []
          },
          extractLocation(kk) {
            if (-1 === kk.indexOf(":")) return [kk];
            const Rk = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(kk.replace(/[()]/g, ""));
            if (!Rk) throw new Error(`Cannot parse given url: ${kk}`);
            return [Rk[1], Rk[2] || void 0, Rk[3] || void 0]
          },
          parseV8OrIE(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !!kk.match(sr)
            }), this).map((function(kk) {
              kk.indexOf("(eval ") > -1 && (kk = kk.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Rk = kk.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const jk = Rk.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Rk = jk ? Rk.replace(jk[0], "") : Rk;
              const rk = Rk.split(/\s+/).slice(1),
                Yk = this.extractLocation(jk ? jk[1] : rk.pop());
              return new ir({
                functionName: rk.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Yk[0]) > -1 ? void 0 : Yk[0],
                lineNumber: Yk[1],
                columnNumber: Yk[2]
              })
            }), this)
          },
          parseFFOrSafari(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !kk.match(ur)
            }), this).map((function(kk) {
              if (kk.indexOf(" > eval") > -1 && (kk = kk.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === kk.indexOf("@") && -1 === kk.indexOf(":")) return new ir({
                functionName: kk
              });
              {
                const Rk = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  jk = kk.match(Rk),
                  rk = jk && jk[1] ? jk[1] : void 0,
                  Yk = this.extractLocation(kk.replace(Rk, ""));
                return new ir({
                  functionName: rk,
                  fileName: Yk[0],
                  lineNumber: Yk[1],
                  columnNumber: Yk[2]
                })
              }
            }), this)
          },
          parseOpera(kk) {
            return !kk.stacktrace || kk.message.indexOf("\n") > -1 && kk.message.split("\n").length > kk.stacktrace.split("\n").length ? this.parseOpera9(kk) : kk.stack ? this.parseOpera11(kk) : this.parseOpera10(kk)
          },
          parseOpera9(kk) {
            const Rk = /Line (\d+).*script (?:in )?(\S+)/i,
              jk = kk.message.split("\n"),
              rk = [];
            for (let Yk = 2, Qk = jk.length; Qk > Yk; Yk += 2) {
              const kk = Rk.exec(jk[Yk]);
              kk && rk.push(new ir({
                fileName: kk[2],
                lineNumber: parseFloat(kk[1])
              }))
            }
            return rk
          },
          parseOpera10(kk) {
            const Rk = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              jk = kk.stacktrace.split("\n"),
              rk = [];
            for (let Yk = 0, Qk = jk.length; Qk > Yk; Yk += 2) {
              const kk = Rk.exec(jk[Yk]);
              kk && rk.push(new ir({
                functionName: kk[3] || void 0,
                fileName: kk[2],
                lineNumber: parseFloat(kk[1])
              }))
            }
            return rk
          },
          parseOpera11(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !!kk.match(Vr) && !kk.match(/^Error created at/)
            }), this).map((function(kk) {
              const Rk = kk.split("@"),
                jk = this.extractLocation(Rk.pop());
              return new ir({
                functionName: (Rk.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: jk[0],
                lineNumber: jk[1],
                columnNumber: jk[2]
              })
            }), this)
          }
        };

      function mr(kk) {
        if (!kk || !kk.outerHTML) return "";
        let Rk = "";
        for (; kk.parentElement;) {
          let jk = kk.localName;
          if (!jk) break;
          jk = jk.toLowerCase();
          const rk = kk.parentElement,
            Yk = [];
          if (rk.children && rk.children.length > 0)
            for (let kk = 0; rk.children.length > kk; kk++) {
              const Rk = rk.children[kk];
              Rk.localName && Rk.localName.toLowerCase && Rk.localName.toLowerCase() === jk && Yk.push(Rk)
            }
          Yk.length > 1 && (jk += `:eq(${Yk.indexOf(kk)})`), Rk = jk + (Rk ? ">" + Rk : ""), kk = rk
        }
        return Rk
      }

      function hr(kk) {
        return Array.isArray(kk)
      }

      function gr(kk) {
        return "object" == typeof kk && null !== kk && !hr(kk)
      }

      function er(kk, Rk) {
        if (0 === Rk) return !0;
        const jk = Object.keys(kk);
        for (const rk of jk)
          if (gr(kk[rk]) && er(kk[rk], Rk - 1)) return !0;
        return !1
      }

      function Wr(kk, Rk) {
        const jk = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(jk, Rk);
        const rk = [],
          Yk = [];
        return JSON.stringify(kk, (function(kk, Rk) {
          if (rk.length > 0) {
            const jk = rk.indexOf(this);
            ~jk ? rk.splice(jk + 1) : rk.push(this), ~jk ? Yk.splice(jk, 1 / 0, kk) : Yk.push(kk), ~rk.indexOf(Rk) && (Rk = rk[0] === Rk ? "[Circular ~]" : "[Circular ~." + Yk.slice(0, rk.indexOf(Rk)).join(".") + "]")
          } else rk.push(Rk);
          if (null === Rk) return Rk;
          if (void 0 === Rk) return "undefined";
          if (gr(Qk = Rk) && Object.keys(Qk).length > jk.numOfKeysLimit || "function" == typeof Qk || gr(Qk) && er(Qk, jk.depthOfLimit)) return function(kk) {
            let Rk = kk.toString();
            return jk.stringLengthLimit && Rk.length > jk.stringLengthLimit && (Rk = `${Rk.slice(0,jk.stringLengthLimit)}...`), Rk
          }(Rk);
          var Qk;
          if ("bigint" == typeof Rk) return Rk.toString() + "n";
          if (Rk instanceof Event) {
            const kk = {};
            for (const jk in Rk) {
              const rk = Rk[jk];
              kk[jk] = hr(rk) ? mr(rk.length ? rk[0] : null) : rk
            }
            return kk
          }
          return Rk instanceof Node ? Rk instanceof HTMLElement ? Rk ? Rk.outerHTML : "" : Rk.nodeName : Rk instanceof Error ? Rk.stack ? Rk.stack + "\nEnd of stack for Error object" : Rk.name + ": " + Rk.message : Rk
        }))
      }
      var Or = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Mr(kk, Rk, jk) {
        const rk = jk ? Object.assign({}, Or, jk) : Or,
          Yk = rk.logger;
        if (!Yk) return () => {};
        let Qk;
        Qk = "string" == typeof Yk ? Rk[Yk] : Yk;
        let wk = 0,
          Tk = !1,
          ck = !0;
        const yk = [];
        if (rk.level.includes("error")) {
          const jk = Rk => {
            const jk = Rk.message;
            kk({
              level: "error",
              trace: Pr.parse(Rk.error).map((kk => kk.toString())),
              payload: [Wr(jk, rk.stringifyOptions)]
            })
          };
          Rk.addEventListener("error", jk), yk.push((() => {
            Rk.removeEventListener("error", jk)
          }));
          const Yk = Rk => {
            let jk, Yk;
            Rk.reason instanceof Error ? (jk = Rk.reason, Yk = [Wr(`Uncaught (in promise) ${jk.name}: ${jk.message}`, rk.stringifyOptions)]) : (jk = new Error, Yk = [Wr("Uncaught (in promise)", rk.stringifyOptions), Wr(Rk.reason, rk.stringifyOptions)]), kk({
              level: "error",
              trace: Pr.parse(jk).map((kk => kk.toString())),
              payload: Yk
            })
          };
          Rk.addEventListener("unhandledrejection", Yk), yk.push((() => {
            Rk.removeEventListener("unhandledrejection", Yk)
          }))
        }
        for (const Ak of rk.level) yk.push(Uk(Qk, Ak));
        return () => {
          ck = !1, yk.forEach((kk => kk()))
        };

        function Uk(Rk, jk) {
          return Rk[jk] ? function(Yk, Qk) {
            try {
              if (!(Qk in Yk)) return () => {};
              const yk = Yk[Qk],
                Uk = {
                  next: yk
                },
                Ak = (Yk => function() {
                  for (var Qk = arguments.length, yk = new Array(Qk), Uk = 0; Uk < Qk; Uk++) yk[Uk] = arguments[Uk];
                  if (Yk.apply(Rk, yk), ck && !("assert" === jk && yk[0] || Tk)) {
                    Tk = !0;
                    try {
                      const Rk = Pr.parse(new Error).map((kk => kk.toString())).splice(1),
                        Yk = ("assert" === jk ? yk.slice(1) : yk).map((kk => Wr(kk, rk.stringifyOptions)));
                      wk++, rk.lengthThreshold > wk ? kk({
                        level: jk,
                        trace: Rk,
                        payload: Yk
                      }) : wk === rk.lengthThreshold && kk({
                        level: "warn",
                        trace: [],
                        payload: [Wr("The number of log records reached the threshold.")]
                      })
                    } catch (kk) {
                      Yk.apply(Rk, ["rrweb logger error:", kk, ...yk])
                    } finally {
                      Tk = !1
                    }
                  }
                })((function() {
                  for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
                  return Uk.next.apply(this, Rk)
                }));
              return "function" == typeof Ak && (Ak.prototype = Ak.prototype || {}, Object.defineProperties(Ak, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: yk
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Uk
                }
              })), Yk[Qk] = Ak, () => {
                if (Yk[Qk] === Ak) return void(Yk[Qk] = Uk.next);
                const kk = kk => {
                  var Rk;
                  return "function" == typeof kk ? null !== (Rk = kk.__rrweb_layer__) && void 0 !== Rk ? Rk : kk.__posthog_layer__ : void 0
                };
                let Rk = Yk[Qk],
                  jk = kk(Rk);
                for (; jk;) {
                  if (jk.next === Ak) return void(jk.next = Uk.next);
                  Rk = jk.next, jk = kk(Rk)
                }
              }
            } catch (kk) {
              return () => {}
            }
          }(Rk, jk) : () => {}
        }
      }
      const kY = "u" > typeof window ? window : void 0,
        RY = "u" > typeof globalThis ? globalThis : kY,
        jY = null == RY ? void 0 : RY.document,
        rY = null == RY ? void 0 : RY.location;
      null != RY && RY.XMLHttpRequest && new RY.XMLHttpRequest;
      const YY = "undefined" != typeof globalThis ? globalThis : kY;
      YY && "undefined" == typeof self && (YY.self = YY), YY && "undefined" == typeof File && (YY.File = function() {});
      const QY = null != kY ? kY : {},
        wY = Object.prototype,
        TY = wY.hasOwnProperty,
        cY = wY.toString,
        yY = Array.isArray || function(kk) {
          return "[object Array]" === cY.call(kk)
        },
        UY = kk => "function" == typeof kk,
        AY = kk => kk === Object(kk) && !yY(kk),
        CY = kk => void 0 === kk,
        EY = kk => "[object String]" == cY.call(kk),
        GY = kk => null === kk,
        LY = kk => CY(kk) || GY(kk),
        DY = kk => "[object Number]" == cY.call(kk) && kk == kk,
        bY = kk => "[object Boolean]" === cY.call(kk),
        BY = kk => kk instanceof FormData;

      function IY(kk, Rk, jk, rk, Yk) {
        return Rk > jk && (rk.warn("min cannot be greater than max."), Rk = jk), DY(kk) ? kk > jk ? (rk.warn(" cannot be  greater than max: " + jk + ". Using max value instead."), jk) : Rk > kk ? (rk.warn(" cannot be less than min: " + Rk + ". Using min value instead."), Rk) : kk : (rk.warn(" must be a number. using max or fallback. max: " + jk + ", fallback: " + Yk), IY(null != Yk ? Yk : jk, Rk, jk, rk))
      }
      var dY = class {
        constructor(kk) {
          this.C = {}, this.I = kk.I, this.R = IY(kk.bucketSize, 0, 100, kk.A), this.$ = IY(kk.refillRate, 0, this.R, kk.A), this.O = IY(kk.refillInterval, 0, 864e5, kk.A)
        }
        F(kk, Rk) {
          const jk = Math.floor((Rk - kk.lastAccess) / this.O);
          jk > 0 && (kk.tokens = Math.min(kk.tokens + jk * this.$, this.R), kk.lastAccess = kk.lastAccess + jk * this.O)
        }
        consumeRateLimit(kk) {
          var Rk;
          const jk = Date.now(),
            rk = String(kk);
          let Yk = this.C[rk];
          return Yk ? this.F(Yk, jk) : (Yk = {
            tokens: this.R,
            lastAccess: jk
          }, this.C[rk] = Yk), 0 === Yk.tokens || (Yk.tokens--, 0 === Yk.tokens && (null === (Rk = this.I) || void 0 === Rk || Rk.call(this, kk)), 0 === Yk.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function lY(kk) {
        return kk ? kk.split("#")[0] : kk
      }
      const SY = "NativeGzipValidationError";
      let qY;
      const nY = kk => {
          throw function(kk, Rk) {
            const jk = new Error(Rk);
            try {
              Object.defineProperty(jk, "name", {
                value: kk,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (kk) {}
            return jk
          }(SY, `Native gzip produced invalid output: ${kk}`)
        },
        KY = (aY = Qk((function*(kk, Rk) {
          18 > kk.size && nY("too-short");
          const jk = new Uint8Array(yield kk.slice(0, 10).arrayBuffer());
          var rk;
          (2 > (rk = jk).length || 31 !== rk[0] || 139 !== rk[1] || 8 !== jk[2]) && nY("invalid-header");
          const Yk = new DataView(yield kk.slice(kk.size - 8).arrayBuffer());
          Yk.getUint32(0, !0) !== (kk => {
            const Rk = (() => {
              if (qY) return qY;
              qY = [];
              for (let kk = 0; 256 > kk; kk++) {
                let Rk = kk;
                for (let kk = 0; 8 > kk; kk++) Rk = 1 & Rk ? 3988292384 ^ Rk >>> 1 : Rk >>> 1;
                qY[kk] = Rk >>> 0
              }
              return qY
            })();
            let jk = 4294967295;
            for (let rk = 0; kk.length > rk; rk++) jk = Rk[255 & (jk ^ kk[rk])] ^ jk >>> 8;
            return (4294967295 ^ jk) >>> 0
          })(Rk) && nY("invalid-crc");
          const Qk = Rk.length >>> 0;
          Yk.getUint32(4, !0) !== Qk && nY("invalid-size")
        })), function(kk, Rk) {
          return aY.apply(this, arguments)
        });
      var aY;

      function pY() {
        return pY = Qk((function*(kk) {
          let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            jk = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Rk = (new TextEncoder).encode(kk),
              jk = new globalThis.CompressionStream("gzip"),
              Yk = jk.writable.getWriter(),
              wk = Yk.write(Rk).then((() => Yk.close())).catch((rk = Qk((function*(kk) {
                try {
                  yield Yk.abort(kk)
                } catch (kk) {}
                throw kk
              })), function(kk) {
                return rk.apply(this, arguments)
              })),
              Tk = new Response(jk.readable).blob(),
              [ck] = yield Promise.all([Tk, wk]);
            return yield KY(ck, Rk), ck
          } catch (kk) {
            if (null == jk ? void 0 : jk.rethrow) throw kk;
            return Rk && console.error("Failed to gzip compress data", kk), null
          }
          var rk
        })), pY.apply(this, arguments)
      }
      const zY = "0.9.4",
        FY = {
          DEBUG: !1,
          LIB_VERSION: zY,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: zY
        },
        HY = function(kk) {
          let {
            debugEnabled: Rk
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const jk = {
            N(jk) {
              let rk;
              try {
                rk = typeof window > "u" ? void 0 : window
              } catch (kk) {
                return
              }
              for (var Yk = arguments.length, Qk = new Array(Yk > 1 ? Yk - 1 : 0), wk = 1; wk < Yk; wk++) Qk[wk - 1] = arguments[wk];
              rk && (FY.DEBUG || rk.POSTHOG_DEBUG || Rk) && !CY(rk.console) && rk.console && ("__rrweb_original__" in rk.console[jk] ? rk.console[jk].__rrweb_original__ : rk.console[jk])(kk, ...Qk)
            },
            debug() {
              for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
              jk.N("debug", ...Rk)
            },
            info() {
              for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
              jk.N("log", ...Rk)
            },
            warn() {
              for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
              jk.N("warn", ...Rk)
            },
            error() {
              for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
              jk.N("error", ...Rk)
            },
            critical() {
              for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
              console.error(kk, ...jk)
            },
            uninitializedWarning(kk) {
              jk.error(`You must initialize PostHog before calling ${kk}`)
            },
            createLogger: (Rk, jk) => HY(`${kk} ${Rk}`, jk)
          };
          return jk
        },
        ZY = HY("[PostHog.js]"),
        oY = ZY.createLogger;

      function tY(kk, Rk) {
        if (!LY(kk))
          if (yY(kk)) kk.forEach(Rk);
          else if (BY(kk)) kk.forEach(((kk, jk) => Rk(kk, jk)));
        else
          for (const jk in kk) TY.call(kk, jk) && Rk(kk[jk], jk)
      }

      function XY(kk, Rk, jk, rk) {
        const {
          capture: Yk = !1,
          passive: Qk = !0
        } = null != rk ? rk : {};
        null == kk || kk.addEventListener(Rk, jk, {
          capture: Yk,
          passive: Qk
        })
      }
      const xY = ["localhost", "127.0.0.1"],
        JY = kk => {
          const Rk = null == jY ? void 0 : jY.createElement("a");
          return CY(Rk) ? null : (Rk.href = kk, Rk)
        },
        NY = () => {},
        vY = kk => {
          var Rk;
          if (UY(kk)) return null !== (Rk = kk.__posthog_layer__) && void 0 !== Rk ? Rk : kk.__rrweb_layer__
        };

      function fY(kk, Rk, jk) {
        try {
          if (!(Rk in kk)) return NY;
          const rk = {
              next: kk[Rk]
            },
            Yk = jk((function() {
              for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
              return rk.next.apply(this, Rk)
            }));
          return UY(Yk) && (Yk.prototype = Yk.prototype || {}, Object.defineProperties(Yk, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: rk
            }
          })), kk[Rk] = Yk, () => {
            if (kk[Rk] === Yk) return void(kk[Rk] = rk.next);
            let jk = kk[Rk],
              Qk = vY(jk);
            for (; Qk;) {
              if (Qk.next === Yk) return void(Qk.next = rk.next);
              jk = Qk.next, Qk = vY(jk)
            }
          }
        } catch (kk) {
          return NY
        }
      }

      function iY(kk, Rk) {
        var jk;
        const rk = function(kk) {
            try {
              return "string" == typeof kk ? new URL(kk).hostname : "url" in kk ? new URL(kk.url).hostname : kk.hostname
            } catch (kk) {
              return null
            }
          }(kk),
          Yk = {
            hostname: rk,
            isHostDenied: !1
          };
        if (!(null === (jk = Rk.payloadHostDenyList) || void 0 === jk ? void 0 : jk.length) || !(null == rk ? void 0 : rk.trim().length)) return Yk;
        for (const Qk of Rk.payloadHostDenyList)
          if (rk.endsWith(Qk)) return {
            hostname: rk,
            isHostDenied: !0
          };
        return Yk
      }

      function VY(kk) {
        var Rk;
        const jk = null == kY || null === (Rk = kY.location) || void 0 === Rk ? void 0 : Rk.href;
        return CY(jk) ? void 0 : function(kk, Rk) {
          var jk;
          const rk = null == kk || null === (jk = kk.config) || void 0 === jk ? void 0 : jk.get_current_url;
          if (!UY(rk)) return Rk;
          try {
            const kk = rk(Rk);
            return EY(kk) && kk ? kk : Rk
          } catch (kk) {
            return ZY.error("Error in get_current_url, falling back to window.location.href", kk), Rk
          }
        }(kk, jk)
      }
      const sY = "$stored_person_properties",
        uY = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        PY = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        mY = [16, 15, 14, 13],
        hY = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        gY = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        eY = /[0-9A-Za-z_]/;

      function WY(kk) {
        let Rk = 0,
          jk = !1;
        for (let rk = kk.length - 1; rk >= 0; rk--) {
          let Yk = kk.charCodeAt(rk) - 48;
          jk && (Yk *= 2, Yk > 9 && (Yk -= 9)), Rk += Yk, jk = !jk
        }
        return Rk % 10 == 0
      }
      const OY = 1e6;

      function MY(kk) {
        var Rk;
        return Math.min(OY, null !== (Rk = kk.payloadSizeLimitBytes) && void 0 !== Rk ? Rk : OY)
      }
      const kQ = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: kk => kk,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: OY,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        RQ = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        jQ = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        rQ = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        YQ = kk => {
          LY(kk) || tY(Object.keys(kk), (Rk => {
            (kk => {
              const Rk = kk.toLowerCase();
              return RQ.includes(Rk) || rQ.some((kk => Rk.includes(kk)))
            })(Rk) && (kk[Rk] = "redacted")
          }))
        },
        QQ = ["/s/", "/e/", "/i/"];

      function wQ(kk, Rk, jk, rk) {
        if (LY(kk)) return kk;
        let Yk = (null == Rk ? void 0 : Rk["content-length"]) || function(kk) {
          return new Blob([kk]).size
        }(kk);
        return EY(Yk) && (Yk = parseInt(Yk)), Yk > jk ? `[SessionRecording] ${rk} body too large to record (${Yk} bytes)` : kk
      }

      function TQ(kk, Rk) {
        if (LY(kk)) return kk;
        let jk = kk;
        return function(kk) {
          let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (LY(kk)) return !1;
          if (EY(kk)) {
            if (kk = kk.trim(), Rk ? uY.test((kk || "").replace(/[- ]/g, "")) : function(kk) {
                let Rk;
                for (PY.lastIndex = 0; Rk = PY.exec(kk);) {
                  const kk = Rk[2];
                  if (!kk) continue;
                  const jk = kk.replace(/[- ]/g, "");
                  for (let Rk = 0; jk.length > Rk; Rk++)
                    for (const kk of mY) {
                      const rk = Rk + kk;
                      if (jk.length >= rk) {
                        const kk = jk.slice(Rk, rk);
                        if (uY.test(kk) && WY(kk)) return !0
                      }
                    }
                }
                return !1
              }(kk)) return !1;
            if (Rk ? hY.test(kk) : function(kk) {
                let Rk;
                for (gY.lastIndex = 0; Rk = gY.exec(kk);) {
                  const kk = Rk[1],
                    jk = Rk[3];
                  if (!(kk && jk && eY.test(kk) && eY.test(jk))) return !0
                }
                return !1
              }(kk)) return !1
          }
          return !0
        }(jk, !1) || (jk = "[SessionRecording] " + Rk + " body redacted"), tY(jQ, (kk => {
          (null == jk ? void 0 : jk.length) && -1 !== (null == jk ? void 0 : jk.indexOf(kk)) && (jk = "[SessionRecording] " + Rk + " body redacted as might contain: " + kk)
        })), jk
      }
      const cQ = new WeakSet,
        yQ = oY("[Recorder]"),
        UQ = kk => "navigation" === kk.entryType,
        AQ = kk => "resource" === kk.entryType,
        CQ = () => {};

      function EQ(kk, Rk) {
        var jk;
        return UQ(Rk) && "complete" === (null === (jk = kk.document) || void 0 === jk ? void 0 : jk.readyState) && Rk.loadEventEnd > 0
      }

      function GQ(kk, Rk) {
        return Rk.recordInitialRequests ? kk.performance.getEntries().filter((jk => EQ(kk, jk) || AQ(jk) && Rk.initiatorTypes.includes(jk.initiatorType))) : Rk.performanceEntryTypeToObserve.includes("navigation") ? function(kk) {
          var Rk;
          return "complete" !== (null === (Rk = kk.document) || void 0 === Rk ? void 0 : Rk.readyState) ? [] : kk.performance.getEntriesByType("navigation").filter((Rk => EQ(kk, Rk)))
        }(kk) : []
      }

      function LQ(kk, Rk) {
        return !!Rk && (bY(Rk) || Rk[kk])
      }

      function DQ(kk) {
        if ("undefined" == typeof Request) return !1;
        if (kk instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(kk)
        } catch (kk) {
          return !1
        }
      }
      const bQ = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function BQ(kk) {
        let {
          type: Rk,
          recordBody: jk,
          headers: rk,
          url: Yk
        } = kk;

        function Qk(kk) {
          const Rk = Object.keys(rk).find((kk => "content-type" === kk.toLowerCase())),
            jk = Rk && rk[Rk];
          return kk.some((kk => null == jk ? void 0 : jk.toLowerCase().includes(kk)))
        }
        if (!jk) return !1;
        if (function kk(Rk) {
            try {
              return "string" == typeof Rk ? Rk.startsWith("blob:") : Rk instanceof URL ? "blob:" === Rk.protocol : !!DQ(Rk) && kk(Rk.url)
            } catch (kk) {
              return !1
            }
          }(Yk)) return !1;
        if (Qk(bQ)) return !1;
        if (bY(jk)) return !0;
        if (yY(jk)) return Qk(jk);
        const wk = jk[Rk];
        return bY(wk) ? wk : Qk(wk)
      }

      function IQ(kk, Rk, jk, rk, Yk) {
        return dQ.apply(this, arguments)
      }

      function dQ() {
        return dQ = Qk((function*(kk, Rk, jk, rk, Yk) {
          let Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Qk > 10) return yQ.warn("Failed to get performance entry for request", {
            url: jk,
            initiatorType: Rk
          }), null;
          const wk = function(kk, Rk) {
            for (let jk = kk.length - 1; jk >= 0; jk -= 1)
              if (Rk(kk[jk])) return kk[jk]
          }(kk.performance.getEntriesByName(jk), (kk => AQ(kk) && kk.initiatorType === Rk && (CY(rk) || kk.startTime >= rk) && (CY(Yk) || Yk >= kk.startTime)));
          return wk || (yield new Promise((kk => setTimeout(kk, 50 * Qk))), IQ(kk, Rk, jk, rk, Yk, Qk + 1))
        })), dQ.apply(this, arguments)
      }

      function lQ(kk) {
        let {
          body: Rk,
          options: jk,
          url: rk
        } = kk;
        if (LY(Rk)) return null;
        const {
          hostname: Yk,
          isHostDenied: Qk
        } = iY(rk, jk);
        if (Qk) return Yk + " is in deny list";
        if (EY(Rk)) return Rk;
        if ((kk => "u" > typeof Document && kk instanceof Document)(Rk)) return Rk.textContent;
        if (BY(Rk)) return function(kk) {
          let Rk, jk, rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Yk = [];
          return tY(kk, (function(kk, rk) {
            CY(kk) || CY(rk) || "undefined" === rk || (Rk = encodeURIComponent((kk => kk instanceof File)(kk) ? kk.name : kk.toString()), jk = encodeURIComponent(rk), Yk[Yk.length] = jk + "=" + Rk)
          })), Yk.join(rk)
        }(Rk);
        if (AY(Rk)) try {
          return JSON.stringify(Rk)
        } catch (Rk) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Rk)
      }

      function SQ(kk, Rk) {
        let {
          entry: jk,
          method: Yk,
          status: Qk,
          networkRequest: wk,
          isInitial: Tk,
          start: ck,
          end: yk,
          url: Uk,
          initiatorType: Ak
        } = Rk;
        ck = jk ? jk.startTime : ck, yk = jk ? jk.responseEnd : yk;
        const Ck = Math.floor(Date.now() - kk.performance.now()),
          Ek = Math.floor(Ck + (ck || 0)),
          Gk = [rk(rk({}, jk ? JSON.parse(JSON.stringify(jk.toJSON())) : {
            name: Uk
          }), {}, {
            startTime: CY(ck) ? void 0 : Math.round(ck),
            endTime: CY(yk) ? void 0 : Math.round(yk),
            timeOrigin: Ck,
            timestamp: Ek,
            method: Yk,
            initiatorType: Ak || (jk ? jk.initiatorType : void 0),
            status: Qk,
            requestHeaders: wk.requestHeaders,
            requestBody: wk.requestBody,
            responseHeaders: wk.responseHeaders,
            responseBody: wk.responseBody,
            isInitial: Tk
          })];
        if ((kk => !GY(kk) && ("navigation" === kk.entryType || "resource" === kk.entryType))(jk))
          for (const rk of jk.serverTiming || []) Gk.push({
            timeOrigin: Ck,
            timestamp: Ek,
            startTime: Math.round(jk.startTime),
            name: rk.name,
            duration: rk.duration,
            entryType: "serverTiming"
          });
        return Gk
      }
      const qQ = ["video/", "audio/"];

      function nQ(kk) {
        return AY(kk) && UY(kk.getReader) && UY(kk.tee)
      }
      const KQ = "[SessionReplay] Timeout while trying to read body",
        aQ = "[SessionReplay] Failed to read body";

      function pQ(kk) {
        return `${aQ}: ${kk}`
      }

      function zQ(kk) {
        return `[SessionReplay] Body too large to record (> ${kk} bytes)`
      }

      function FQ(kk, Rk) {
        if (!Rk.streamNetworkBody) return function(kk) {
          return new Promise((Rk => {
            const jk = setTimeout((() => Rk(KQ)), 500);
            try {
              kk.clone().text().then((kk => Rk(kk)), (kk => Rk(pQ(kk)))).finally((() => clearTimeout(jk)))
            } catch (kk) {
              clearTimeout(jk), Rk(aQ)
            }
          }))
        }(kk);
        const jk = MY(Rk);
        return function(kk, Rk) {
          try {
            var jk, rk;
            const Yk = null === (jk = kk.headers) || void 0 === jk || null === (rk = jk.get) || void 0 === rk ? void 0 : rk.call(jk, "content-length");
            if (!Yk) return !1;
            const Qk = parseInt(Yk, 10);
            return Number.isFinite(Qk) && Qk > Rk
          } catch (kk) {
            return !1
          }
        }(kk, jk) ? Promise.resolve(zQ(jk)) : function(kk, Rk) {
          return new Promise((jk => {
            let rk, Yk = !1;

            function Qk() {
              try {
                null == rk || rk.cancel().catch((() => {}))
              } catch (kk) {}
            }

            function wk(kk) {
              Yk || (Yk = !0, clearTimeout(Tk), Qk(), jk(kk))
            }
            const Tk = setTimeout((() => wk(KQ)), 500);
            let ck;
            try {
              ck = kk.clone()
            } catch (kk) {
              return void wk(aQ)
            }
            const yk = ck.body;
            if (!nQ(yk) || "undefined" == typeof TextDecoder) {
              try {
                ck.text().then((kk => wk(kk)), (kk => wk(pQ(kk))))
              } catch (kk) {
                wk(aQ)
              }
              return
            }
            try {
              rk = yk.getReader()
            } catch (kk) {
              return void wk(aQ)
            }
            const Uk = [];
            let Ak = 0;
            ! function kk() {
              rk.read().then((jk => {
                let {
                  done: rk,
                  value: Tk
                } = jk;
                if (Yk) Qk();
                else if (rk) wk((new TextDecoder).decode(function(kk, Rk) {
                  const jk = new Uint8Array(Rk);
                  let rk = 0;
                  for (const Yk of kk) jk.set(Yk, rk), rk += Yk.byteLength;
                  return jk
                }(Uk, Ak)));
                else {
                  if (Tk) {
                    if (Ak + Tk.byteLength > Rk) return void wk(zQ(Rk));
                    Ak += Tk.byteLength, Uk.push(Tk)
                  }
                  kk()
                }
              }), (kk => wk(pQ(kk))))
            }()
          }))
        }(kk, jk)
      }

      function HQ(kk) {
        return ZQ.apply(this, arguments)
      }

      function ZQ() {
        return (ZQ = Qk((function*(kk) {
          let {
            r: Rk,
            options: jk,
            url: rk
          } = kk;
          const {
            hostname: Yk,
            isHostDenied: Qk
          } = iY(rk, jk);
          return Qk ? Promise.resolve(Yk + " is in deny list") : FQ(Rk, jk)
        }))).apply(this, arguments)
      }

      function oQ(kk) {
        return tQ.apply(this, arguments)
      }

      function tQ() {
        return (tQ = Qk((function*(kk) {
          let {
            r: Rk,
            options: jk,
            url: rk
          } = kk;
          const Yk = function(kk) {
            let {
              r: Rk,
              options: jk,
              url: rk
            } = kk;
            var Yk;
            if ("chunked" === Rk.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Qk = null === (Yk = Rk.headers.get("Content-Type")) || void 0 === Yk ? void 0 : Yk.toLowerCase(),
              wk = qQ.some((kk => null == Qk ? void 0 : Qk.startsWith(kk)));
            if (Qk && wk) return `Content-Type ${Qk} is not supported`;
            const {
              hostname: Tk,
              isHostDenied: ck
            } = iY(rk, jk);
            return ck ? Tk + " is in deny list" : null
          }({
            r: Rk,
            options: jk,
            url: rk
          });
          return GY(Yk) ? FQ(Rk, jk) : Promise.resolve(Yk)
        }))).apply(this, arguments)
      }
      let XQ = null;

      function xQ(kk, Rk, jk) {
        if (!("performance" in Rk)) return () => {};
        if (XQ) return yQ.warn("Network observer already initialised, doing nothing"), () => {};
        const Yk = jk ? Object.assign({}, kQ, jk) : kQ;
        let wk = !0,
          Tk = !1;
        const ck = Rk => {
            if (!wk) return;
            const jk = [];
            let Qk = !1;
            Rk.requests.forEach((kk => {
              const Rk = "serverTiming" === kk.entryType;
              if (Rk && Qk) return;
              let rk;
              try {
                rk = Yk.maskRequestFn(kk)
              } catch (kk) {
                return Tk || (Tk = !0, yQ.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Rk || (Qk = !0))
              }
              Rk || (Qk = !rk || (kk => !!kk && cQ.has(kk))(rk)), rk && jk.push(rk)
            })), jk.length > 0 && kk(rk(rk({}, Rk), {}, {
              requests: jk
            }))
          },
          yk = function(kk, Rk, jk) {
            try {
              kk({
                requests: GQ(Rk, jk).flatMap((kk => SQ(Rk, {
                  entry: kk,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (kk) {
              yQ.error("Failed to capture initial performance entries for network capture", kk)
            }
            const rk = Rk.PerformanceObserver,
              Yk = null == rk ? void 0 : rk.supportedEntryTypes;
            if (!rk || !yY(Yk)) return;
            const Qk = Yk.filter((kk => jk.performanceEntryTypeToObserve.includes(kk)));
            if (!Qk.length) return;
            const wk = new rk((rk => {
              kk({
                requests: rk.getEntries().filter((kk => UQ(kk) || AQ(kk) && jk.initiatorTypes.includes(kk.initiatorType) && (kk => !jk.recordBody && !jk.recordHeaders || "xmlhttprequest" !== kk.initiatorType && "fetch" !== kk.initiatorType)(kk))).flatMap((kk => SQ(Rk, {
                  entry: kk,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return wk.observe({
              entryTypes: Qk
            }), () => {
              wk.disconnect()
            }
          }(ck, Rk, Yk),
          Uk = Yk.recordHeaders || Yk.recordBody;
        if (!yk && !Uk) return wk = !1, CQ;
        let Ak = () => {},
          Ck = () => {};
        return Uk && (Ak = function(kk, Rk, jk) {
          if (!jk.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const rk = LQ("request", jk.recordHeaders),
            Yk = LQ("response", jk.recordHeaders),
            Qk = fY(Rk.XMLHttpRequest.prototype, "open", (Qk => function(wk, Tk) {
              let ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                yk = arguments.length > 3 ? arguments[3] : void 0,
                Uk = arguments.length > 4 ? arguments[4] : void 0;
              const Ak = this;
              try {
                const Qk = new Request(Tk),
                  ck = {};
                let yk, Uk;
                const Ck = {},
                  Ek = Ak.setRequestHeader.bind(Ak);
                Ak.setRequestHeader = (kk, Rk) => (Ck[kk] = Rk, Ek(kk, Rk)), rk && (ck.requestHeaders = Ck);
                const Gk = Ak.send.bind(Ak);
                Ak.send = kk => (BQ({
                  type: "request",
                  headers: Ck,
                  url: Tk,
                  recordBody: jk.recordBody
                }) && (ck.requestBody = lQ({
                  body: kk,
                  options: jk,
                  url: Tk
                })), yk = Rk.performance.now(), Gk(kk));
                const Lk = () => {
                    Ak.removeEventListener("readystatechange", Dk), Ak.removeEventListener("error", Lk), Ak.removeEventListener("abort", Lk), Ak.removeEventListener("timeout", Lk)
                  },
                  Dk = () => {
                    if (Ak.readyState !== Ak.DONE) return;
                    Lk(), Uk = Rk.performance.now();
                    const rk = {};
                    Ak.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((kk => {
                      const Rk = kk.split(": "),
                        jk = Rk.shift(),
                        Yk = Rk.join(": ");
                      jk && (rk[jk] = Yk)
                    })), Yk && (ck.responseHeaders = rk), BQ({
                      type: "response",
                      headers: rk,
                      url: Tk,
                      recordBody: jk.recordBody
                    }) && (ck.responseBody = lQ({
                      body: Ak.response,
                      options: jk,
                      url: Tk
                    })), IQ(Rk, "xmlhttprequest", Qk.url, yk, Uk).then((jk => {
                      kk({
                        requests: SQ(Rk, {
                          entry: jk,
                          method: wk,
                          status: null == Ak ? void 0 : Ak.status,
                          networkRequest: ck,
                          start: yk,
                          end: Uk,
                          url: Tk.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Ak.addEventListener("readystatechange", Dk), Ak.addEventListener("error", Lk), Ak.addEventListener("abort", Lk), Ak.addEventListener("timeout", Lk)
              } catch (kk) {
                yQ.error("Failed to instrument XHR for network capture", kk)
              }
              Qk.call(Ak, wk, Tk.toString(), ck, yk, Uk)
            }));
          return () => {
            Qk()
          }
        }(ck, Rk, Yk), Ck = !0 === Yk.captureFetchSynchronously ? function(kk, Rk, jk) {
          if (!jk.initiatorTypes.includes("fetch")) return () => {};
          const rk = LQ("request", jk.recordHeaders),
            Yk = LQ("response", jk.recordHeaders),
            wk = fY(Rk, "fetch", (wk => function(Tk, ck) {
              let yk;
              try {
                yk = new Request(Tk, ck)
              } catch (kk) {
                yQ.error("Failed to instrument fetch for network capture", kk);
                try {
                  return Promise.resolve(wk(Tk, ck))
                } catch (kk) {
                  return new Promise(((jk, rk) => rk(kk)))
                }
              }
              const Uk = {};
              let Ak, Ck;
              const Ek = Qk((function*() {
                  try {
                    const kk = {};
                    yk.headers.forEach(((Rk, jk) => {
                      kk[jk] = Rk
                    })), rk && (Uk.requestHeaders = kk), !nQ(null == ck ? void 0 : ck.body) && BQ({
                      type: "request",
                      headers: kk,
                      url: Tk,
                      recordBody: jk.recordBody
                    }) && (Uk.requestBody = yield HQ({
                      r: yk,
                      options: jk,
                      url: Tk
                    }))
                  } catch (kk) {
                    yQ.error("Failed to record fetch request for network capture", kk)
                  }
                }))(),
                Gk = (Lk = Qk((function*(kk) {
                  try {
                    const Rk = {};
                    kk.headers.forEach(((kk, jk) => {
                      Rk[jk] = kk
                    })), Yk && (Uk.responseHeaders = Rk), BQ({
                      type: "response",
                      headers: Rk,
                      url: Tk,
                      recordBody: jk.recordBody
                    }) && (Uk.responseBody = yield oQ({
                      r: kk,
                      options: jk,
                      url: Tk
                    }))
                  } catch (kk) {
                    yQ.error("Failed to record fetch response for network capture", kk)
                  }
                })), function(kk) {
                  return Lk.apply(this, arguments)
                });
              var Lk;
              try {
                Ak = Rk.performance.now()
              } catch (kk) {}
              let Dk;
              try {
                Dk = DQ(Tk) ? wk(yk) : wk(Tk, ck)
              } catch (kk) {
                Dk = new Promise(((jk, rk) => rk(kk)))
              }
              const bk = Promise.resolve(Dk).then((kk => {
                try {
                  Ck = Rk.performance.now()
                } catch (kk) {}
                return {
                  status: "fulfilled",
                  response: kk
                }
              }), (kk => ({
                status: "rejected",
                error: kk
              })));
              return Qk((function*() {
                let jk;
                try {
                  yield Ek;
                  const kk = yield bk;
                  if ("rejected" === kk.status) throw kk.error;
                  return jk = kk.response, yield Gk(jk), jk
                } finally {
                  (rk = jk, IQ(Rk, "fetch", yk.url, Ak, Ck).then((jk => {
                    kk({
                      requests: SQ(Rk, {
                        entry: jk,
                        method: yk.method,
                        status: null == rk ? void 0 : rk.status,
                        networkRequest: Uk,
                        start: Ak,
                        end: Ck,
                        url: yk.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var rk
              }))()
            }));
          return () => {
            wk()
          }
        }(ck, Rk, Yk) : function(kk, Rk, jk) {
          if (!jk.initiatorTypes.includes("fetch")) return () => {};
          const rk = LQ("request", jk.recordHeaders),
            Yk = LQ("response", jk.recordHeaders),
            wk = fY(Rk, "fetch", (wk => function() {
              var Tk = Qk((function*(Qk, Tk) {
                let ck, yk;
                try {
                  ck = new Request(Qk, Tk)
                } catch (kk) {
                  return yQ.error("Failed to instrument fetch for network capture", kk), wk(Qk, Tk)
                }
                const Uk = {};
                let Ak, Ck;
                try {
                  try {
                    const kk = {};
                    ck.headers.forEach(((Rk, jk) => {
                      kk[jk] = Rk
                    })), rk && (Uk.requestHeaders = kk), !nQ(null == Tk ? void 0 : Tk.body) && BQ({
                      type: "request",
                      headers: kk,
                      url: Qk,
                      recordBody: jk.recordBody
                    }) && (Uk.requestBody = yield HQ({
                      r: ck,
                      options: jk,
                      url: Qk
                    }))
                  } catch (kk) {
                    yQ.error("Failed to record fetch request for network capture", kk)
                  }
                  Ak = Rk.performance.now(), yk = DQ(Qk) ? yield wk(ck): yield wk(Qk, Tk), Ck = Rk.performance.now();
                  try {
                    const kk = {};
                    yk.headers.forEach(((Rk, jk) => {
                      kk[jk] = Rk
                    })), Yk && (Uk.responseHeaders = kk), BQ({
                      type: "response",
                      headers: kk,
                      url: Qk,
                      recordBody: jk.recordBody
                    }) && (Uk.responseBody = yield oQ({
                      r: yk,
                      options: jk,
                      url: Qk
                    }))
                  } catch (kk) {
                    yQ.error("Failed to record fetch response for network capture", kk)
                  }
                  return yk
                } finally {
                  IQ(Rk, "fetch", ck.url, Ak, Ck).then((jk => {
                    kk({
                      requests: SQ(Rk, {
                        entry: jk,
                        method: ck.method,
                        status: null == yk ? void 0 : yk.status,
                        networkRequest: Uk,
                        start: Ak,
                        end: Ck,
                        url: ck.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(kk, Rk) {
                return Tk.apply(this, arguments)
              }
            }()));
          return () => {
            wk()
          }
        }(ck, Rk, Yk)), XQ = () => {
          wk = !1, null == yk || yk(), Ak(), Ck(), XQ = null
        }, XQ
      }
      const JQ = "$replay_override_sampling",
        NQ = "$replay_override_linked_flag",
        vQ = "$replay_override_url_trigger",
        fQ = "$replay_override_event_trigger",
        iQ = "$session_is_sampled",
        VQ = "$session_recording_url_trigger_activated_session",
        sQ = "$session_recording_event_trigger_activated_session",
        uQ = "$posthog_sr_group_event_trigger_",
        PQ = "$posthog_sr_group_url_trigger_",
        mQ = "$sess_rec_flush_size",
        hQ = "$sdk_debug_replay_event_trigger_status",
        gQ = "$sdk_debug_replay_linked_flag_trigger_status",
        eQ = "$sdk_debug_replay_matched_recording_trigger_groups",
        WQ = "$sdk_debug_replay_pending_trigger_conditions",
        OQ = "$sdk_debug_replay_remote_trigger_matching_config",
        MQ = "$sdk_debug_replay_trigger_groups_count",
        kw = "$sdk_debug_replay_url_trigger_status",
        Rw = "$sdk_debug_rrweb_attached",
        jw = "$sdk_debug_rrweb_start_attempted",
        rw = "$session_recording_start_reason",
        Yw = "disabled",
        Qw = "sampled",
        ww = "active",
        Tw = "buffering",
        yw = "paused",
        Uw = "rrweb_error",
        Aw = "trigger_activated",
        Cw = "trigger_pending",
        Ew = "trigger_disabled";

      function Gw(kk, Rk, jk, rk, Yk, Qk) {
        return 0 === Rk ? Ew : (null == kk ? void 0 : kk.get_property(jk ? rk + jk : Yk)) === Qk ? Aw : Cw
      }

      function Lw(kk, Rk, jk) {
        return Rk.some((Rk => {
          var rk;
          return "regex" === Rk.matching && (null !== (rk = null == jk ? void 0 : jk.get(Rk.url)) && void 0 !== rk ? rk : new RegExp(Rk.url)).test(kk)
        }))
      }

      function Dw(kk) {
        return kk.includes("trigger_activated") ? Aw : kk.includes("trigger_pending") ? Cw : Ew
      }

      function bw(kk) {
        const Rk = new Set(kk);
        switch (Rk.delete(Ew), Rk.size) {
          case 0:
            return Ew;
          case 1:
            return Array.from(Rk)[0];
          default:
            return Cw
        }
      }
      var Bw = class {
          constructor(kk) {
            this.q = kk
          }
          triggerStatus(kk) {
            return Dw(this.q.map((Rk => Rk.triggerStatus(kk))))
          }
          triggerStatusNoSideEffects(kk) {
            return Dw(this.q.map((Rk => Rk.triggerStatusNoSideEffects(kk))))
          }
          stop() {
            this.q.forEach((kk => kk.stop()))
          }
        },
        Iw = class {
          constructor(kk) {
            this.q = kk
          }
          triggerStatus(kk) {
            return bw(this.q.map((Rk => Rk.triggerStatus(kk))))
          }
          triggerStatusNoSideEffects(kk) {
            return bw(this.q.map((Rk => Rk.triggerStatusNoSideEffects(kk))))
          }
          stop() {
            this.q.forEach((kk => kk.stop()))
          }
        },
        dw = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Aw
          }
          stop() {}
        };
      const lw = kk => "sessionRecording" in kk;
      var Sw = class {
          constructor(kk, Rk) {
            this._instance = kk, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Rk
          }
          onConfig(kk) {
            var Rk, jk;
            this.j = (lw(kk) ? AY(kk.sessionRecording) ? null === (Rk = kk.sessionRecording) || void 0 === Rk ? void 0 : Rk.urlTriggers : [] : null == kk ? void 0 : kk.urlTriggers) || [], this.B = (lw(kk) ? AY(kk.sessionRecording) ? null === (jk = kk.sessionRecording) || void 0 === jk ? void 0 : jk.urlBlocklist : [] : null == kk ? void 0 : kk.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const kk of this.j)
              if ("regex" === kk.matching && !this.H.has(kk.url)) try {
                this.H.set(kk.url, new RegExp(kk.url))
              } catch (Rk) {
                ZY.error("Invalid URL trigger regex pattern:", kk.url, Rk)
              }
            for (const kk of this.B)
              if ("regex" === kk.matching && !this.U.has(kk.url)) try {
                this.U.set(kk.url, new RegExp(kk.url))
              } catch (Rk) {
                ZY.error("Invalid URL blocklist regex pattern:", kk.url, Rk)
              }
          }
          onRemoteConfig(kk) {
            this.onConfig(kk)
          }
          Z(kk) {
            return Gw(this._instance, this.j.length, this.V, PQ, VQ, kk)
          }
          triggerStatus(kk) {
            const Rk = this.triggerStatusNoSideEffects(kk);
            return this._instance.register_for_session({
              [kw]: Rk
            }), Rk
          }
          triggerStatusNoSideEffects(kk) {
            return this.Z(kk)
          }
          isCurrentUrlBlocked() {
            const kk = VY(this._instance);
            if (!kk) return !1;
            try {
              return Lw(kk, this.B, this.U)
            } catch (kk) {
              return !0
            }
          }
          checkUrlBlocklist(kk, Rk) {
            const jk = VY(this._instance);
            if (!jk) return;
            if (jk === this.W) return;
            this.W = jk;
            const rk = this.urlBlocked,
              Yk = Lw(jk, this.B, this.U);
            rk && Yk || (Yk && !rk ? kk() : !Yk && rk && Rk())
          }
          checkUrlTriggerConditions(kk, Rk, jk, rk) {
            const Yk = VY(this._instance);
            if (!Yk) return;
            if (Yk === this.W) return;
            this.W = Yk;
            const Qk = this.urlBlocked,
              wk = Lw(Yk, this.B, this.U);
            wk && !Qk ? kk() : !wk && Qk && Rk();
            const Tk = this.Z(rk) === Aw,
              ck = Lw(Yk, this.j, this.H);
            !Tk && ck && jk("url", Yk)
          }
          stop() {
            this.W = ""
          }
        },
        qw = class {
          constructor(kk) {
            this._instance = kk, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const kk = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [gQ]: kk
            }), kk
          }
          triggerStatusNoSideEffects() {
            let kk = Cw;
            return LY(this.linkedFlag) && (kk = Ew), this.linkedFlagSeen && (kk = Aw), kk
          }
          onConfig(kk, Rk) {
            var jk;
            if (this.linkedFlag = (lw(kk) ? AY(kk.sessionRecording) ? null === (jk = kk.sessionRecording) || void 0 === jk ? void 0 : jk.linkedFlag : null : null == kk ? void 0 : kk.linkedFlag) || null, !LY(this.linkedFlag) && !this.linkedFlagSeen) {
              const kk = EY(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                jk = EY(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((rk, Yk) => {
                let Qk = !1;
                if (AY(Yk) && kk in Yk) {
                  const Rk = Yk[kk];
                  Qk = bY(Rk) ? !0 === Rk : jk ? Rk === jk : !!Rk
                }
                const wk = Qk && !this.linkedFlagSeen;
                this.linkedFlagSeen = Qk, wk && Rk(kk, jk)
              }))
            }
          }
          onRemoteConfig(kk, Rk) {
            this.onConfig(kk, Rk)
          }
          stop() {
            this.J()
          }
        },
        nw = class {
          constructor(kk, Rk) {
            this._instance = kk, this.K = [], this.V = Rk
          }
          onConfig(kk) {
            var Rk;
            this.K = (lw(kk) ? AY(kk.sessionRecording) ? null === (Rk = kk.sessionRecording) || void 0 === Rk ? void 0 : Rk.eventTriggers : [] : null == kk ? void 0 : kk.eventTriggers) || []
          }
          onRemoteConfig(kk) {
            this.onConfig(kk)
          }
          X(kk) {
            return Gw(this._instance, this.K.length, this.V, uQ, sQ, kk)
          }
          triggerStatus(kk) {
            const Rk = this.triggerStatusNoSideEffects(kk);
            return this._instance.register_for_session({
              [hQ]: Rk
            }), Rk
          }
          triggerStatusNoSideEffects(kk) {
            return this.X(kk)
          }
          checkEventTriggerConditions(kk, Rk, jk) {
            if (0 === this.K.length) return;
            const rk = this.X(jk) === Aw,
              Yk = this.K.includes(kk);
            !rk && Yk && Rk("event", kk)
          }
          stop() {}
        },
        Kw = class {
          constructor(kk, Rk, jk) {
            if (this._instance = kk, this.group = Rk, this.Y = new Sw(kk, Rk.id), this.tt = new nw(kk, Rk.id), this.et = new qw(kk), Rk.conditions.events && Rk.conditions.events.length > 0 || Rk.conditions.urls && Rk.conditions.urls.length > 0 || Rk.conditions.flag) {
              const kk = (Rk.conditions.events || []).map((kk => kk.name)),
                rk = {
                  urlTriggers: Rk.conditions.urls || [],
                  eventTriggers: kk,
                  linkedFlag: Rk.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(rk), this.tt.onConfig(rk), this.et.onConfig(rk, jk);
              const Yk = [this.tt, this.Y, this.et];
              this.nt = "any" === Rk.conditions.matchType ? new Bw(Yk) : new Iw(Yk)
            } else this.nt = new dw
          }
          triggerStatus(kk) {
            return this.nt.triggerStatus(kk)
          }
          triggerStatusNoSideEffects(kk) {
            return this.nt.triggerStatusNoSideEffects(kk)
          }
          getPendingTriggerConditions(kk) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(kk) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(kk)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(kk)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((kk => {
              let {
                status: Rk
              } = kk;
              return Rk === Cw
            })).map((kk => {
              let {
                label: Rk
              } = kk;
              return Rk
            }))
          }
          checkEventTriggerConditions(kk, Rk, jk) {
            this.tt.checkEventTriggerConditions(kk, Rk, jk)
          }
          checkUrlTriggerConditions(kk, Rk, jk, rk) {
            this.Y.checkUrlTriggerConditions(kk, Rk, jk, rk)
          }
          activateTrigger(kk, Rk) {
            var jk;
            const rk = "url" === kk ? PQ + this.group.id : uQ + this.group.id;
            null === (jk = this._instance.persistence) || void 0 === jk || jk.register({
              [rk]: Rk
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function aw(kk) {
        if (kk.rrwebError) return Uw;
        if (!kk.receivedFlags) return Tw;
        if (!kk.isRecordingEnabled) return Yw;
        if (kk.urlTriggerMatching.urlBlocked) return yw;
        const Rk = !0 === kk.isSampled,
          jk = new Bw([kk.eventTriggerMatching, kk.urlTriggerMatching, kk.linkedFlagMatching]).triggerStatus(kk.sessionId);
        return Rk ? Qw : "trigger_activated" === jk ? ww : "trigger_pending" === jk ? Tw : !1 === kk.isSampled ? Yw : ww
      }

      function pw(kk) {
        if (kk.rrwebError) return Uw;
        if (!kk.receivedFlags) return Tw;
        if (!kk.isRecordingEnabled) return Yw;
        if (kk.urlTriggerMatching.urlBlocked) return yw;
        const Rk = new Iw([kk.eventTriggerMatching, kk.urlTriggerMatching, kk.linkedFlagMatching]).triggerStatus(kk.sessionId),
          jk = Rk !== Ew,
          rk = bY(kk.isSampled);
        return jk && "trigger_pending" === Rk ? Tw : jk && "trigger_disabled" === Rk || rk && !kk.isSampled ? Yw : !0 === kk.isSampled ? Qw : ww
      }

      function zw() {
        const kk = [];
        return function(Rk, jk) {
          if (AY(jk) || yY(jk)) {
            for (; kk.length > 0 && kk[kk.length - 1] !== this;) kk.pop();
            return kk.includes(jk) ? "[Circular]" : (kk.push(jk), jk)
          }
          return jk
        }
      }

      function Fw(kk) {
        try {
          const Rk = JSON.stringify(kk, zw());
          return Rk ? new Blob([Rk]).size : 0
        } catch (kk) {
          return -1
        }
      }

      function Hw(kk) {
        if (GY(kk)) return 4;
        if (CY(kk)) return 0;
        switch (typeof kk) {
          case "string":
            return kk.length + 2;
          case "number":
            return String(kk).length;
          case "boolean":
            return kk ? 4 : 5;
          case "object": {
            if (yY(kk)) {
              let Rk = 2;
              for (let jk = 0; kk.length > jk; jk++) {
                jk > 0 && (Rk += 1);
                const rk = kk[jk];
                Rk += CY(rk) || GY(rk) ? 4 : Hw(rk)
              }
              return Rk
            }
            const Rk = kk;
            let jk = 2,
              rk = !0;
            for (const kk in Rk) {
              if (!{}.hasOwnProperty.call(Rk, kk)) continue;
              const Yk = Rk[kk];
              CY(Yk) || (rk || (jk += 1), rk = !1, jk += kk.length + 3 + Hw(Yk))
            }
            return jk
          }
          default:
            return 0
        }
      }

      function Zw(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (kk.size >= Rk && kk.data.length > 1) {
          const Rk = Math.floor(kk.data.length / 2),
            jk = kk.sizes.slice(0, Rk),
            rk = kk.sizes.slice(Rk);
          return [Zw({
            size: jk.reduce(((kk, Rk) => kk + Rk), 0),
            data: kk.data.slice(0, Rk),
            sizes: jk,
            sessionId: kk.sessionId,
            windowId: kk.windowId
          }), Zw({
            size: rk.reduce(((kk, Rk) => kk + Rk), 0),
            data: kk.data.slice(Rk),
            sizes: rk,
            sessionId: kk.sessionId,
            windowId: kk.windowId
          })].flatMap((kk => kk))
        }
        return [kk]
      }
      var ow = Uint8Array,
        tw = Uint16Array,
        Xw = Uint32Array,
        xw = new ow([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Jw = new ow([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Nw = new ow([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        vw = function(kk, Rk) {
          for (var jk = new tw(31), rk = 0; 31 > rk; ++rk) jk[rk] = Rk += 1 << kk[rk - 1];
          var Yk = new Xw(jk[30]);
          for (rk = 1; 30 > rk; ++rk)
            for (var Qk = jk[rk]; jk[rk + 1] > Qk; ++Qk) Yk[Qk] = Qk - jk[rk] << 5 | rk;
          return [jk, Yk]
        },
        fw = vw(xw, 2),
        iw = fw[1];
      fw[0][28] = 258, iw[258] = 28;
      for (var Vw = vw(Jw, 0)[1], sw = new tw(32768), uw = 0; 32768 > uw; ++uw) {
        var Pw = (43690 & uw) >>> 1 | (21845 & uw) << 1;
        sw[uw] = ((65280 & (Pw = (61680 & (Pw = (52428 & Pw) >>> 2 | (13107 & Pw) << 2)) >>> 4 | (3855 & Pw) << 4)) >>> 8 | (255 & Pw) << 8) >>> 1
      }
      var mw = function(kk, Rk, jk) {
          for (var rk = kk.length, Yk = 0, Qk = new tw(Rk); rk > Yk; ++Yk) ++Qk[kk[Yk] - 1];
          var wk, Tk = new tw(Rk);
          for (Yk = 0; Rk > Yk; ++Yk) Tk[Yk] = Tk[Yk - 1] + Qk[Yk - 1] << 1;
          if (jk) {
            wk = new tw(1 << Rk);
            var ck = 15 - Rk;
            for (Yk = 0; rk > Yk; ++Yk)
              if (kk[Yk])
                for (var yk = Yk << 4 | kk[Yk], Uk = Rk - kk[Yk], Ak = Tk[kk[Yk] - 1]++ << Uk, Ck = Ak | (1 << Uk) - 1; Ck >= Ak; ++Ak) wk[sw[Ak] >>> ck] = yk
          } else
            for (wk = new tw(rk), Yk = 0; rk > Yk; ++Yk) wk[Yk] = sw[Tk[kk[Yk] - 1]++] >>> 15 - kk[Yk];
          return wk
        },
        hw = new ow(288);
      for (uw = 0; 144 > uw; ++uw) hw[uw] = 8;
      for (uw = 144; 256 > uw; ++uw) hw[uw] = 9;
      for (uw = 256; 280 > uw; ++uw) hw[uw] = 7;
      for (uw = 280; 288 > uw; ++uw) hw[uw] = 8;
      var gw = new ow(32);
      for (uw = 0; 32 > uw; ++uw) gw[uw] = 5;
      var ew = mw(hw, 9, 0),
        Ww = mw(gw, 5, 0),
        Ow = function(kk) {
          return (kk / 8 | 0) + (7 & kk && 1)
        },
        Mw = function(kk, Rk, jk) {
          (null == Rk || 0 > Rk) && (Rk = 0), (null == jk || jk > kk.length) && (jk = kk.length);
          var rk = new(kk instanceof tw ? tw : kk instanceof Xw ? Xw : ow)(jk - Rk);
          return rk.set(kk.subarray(Rk, jk)), rk
        },
        kT = function(kk, Rk, jk) {
          var rk = Rk / 8 | 0;
          kk[rk] |= jk <<= 7 & Rk, kk[rk + 1] |= jk >>> 8
        },
        RT = function(kk, Rk, jk) {
          var rk = Rk / 8 | 0;
          kk[rk] |= jk <<= 7 & Rk, kk[rk + 1] |= jk >>> 8, kk[rk + 2] |= jk >>> 16
        },
        jT = function(kk, Rk) {
          for (var jk = [], rk = 0; kk.length > rk; ++rk) kk[rk] && jk.push({
            s: rk,
            f: kk[rk]
          });
          var Yk = jk.length,
            Qk = jk.slice();
          if (!Yk) return [new ow(0), 0];
          if (1 == Yk) {
            var wk = new ow(jk[0].s + 1);
            return wk[jk[0].s] = 1, [wk, 1]
          }
          jk.sort((function(kk, Rk) {
            return kk.f - Rk.f
          })), jk.push({
            s: -1,
            f: 25001
          });
          var Tk = jk[0],
            ck = jk[1],
            yk = 0,
            Uk = 1,
            Ak = 2;
          for (jk[0] = {
              s: -1,
              f: Tk.f + ck.f,
              l: Tk,
              r: ck
            }; Uk != Yk - 1;) Tk = jk[jk[Ak].f > jk[yk].f ? yk++ : Ak++], ck = jk[yk != Uk && jk[Ak].f > jk[yk].f ? yk++ : Ak++], jk[Uk++] = {
            s: -1,
            f: Tk.f + ck.f,
            l: Tk,
            r: ck
          };
          var Ck = Qk[0].s;
          for (rk = 1; Yk > rk; ++rk) Qk[rk].s > Ck && (Ck = Qk[rk].s);
          var Ek = new tw(Ck + 1),
            Gk = rT(jk[Uk - 1], Ek, 0);
          if (Gk > Rk) {
            rk = 0;
            var Lk = 0,
              Dk = Gk - Rk,
              bk = 1 << Dk;
            for (Qk.sort((function(kk, Rk) {
                return Ek[Rk.s] - Ek[kk.s] || kk.f - Rk.f
              })); Yk > rk; ++rk) {
              var Bk = Qk[rk].s;
              if (Rk >= Ek[Bk]) break;
              Lk += bk - (1 << Gk - Ek[Bk]), Ek[Bk] = Rk
            }
            for (Lk >>>= Dk; Lk > 0;) {
              var Ik = Qk[rk].s;
              Rk > Ek[Ik] ? Lk -= 1 << Rk - Ek[Ik]++ - 1 : ++rk
            }
            for (; rk >= 0 && Lk; --rk) {
              var dk = Qk[rk].s;
              Ek[dk] == Rk && (--Ek[dk], ++Lk)
            }
            Gk = Rk
          }
          return [new ow(Ek), Gk]
        },
        rT = function(kk, Rk, jk) {
          return -1 == kk.s ? Math.max(rT(kk.l, Rk, jk + 1), rT(kk.r, Rk, jk + 1)) : Rk[kk.s] = jk
        },
        YT = function(kk) {
          for (var Rk = kk.length; Rk && !kk[--Rk];);
          for (var jk = new tw(++Rk), rk = 0, Yk = kk[0], Qk = 1, wk = function(kk) {
              jk[rk++] = kk
            }, Tk = 1; Rk >= Tk; ++Tk)
            if (kk[Tk] == Yk && Tk != Rk) ++Qk;
            else {
              if (!Yk && Qk > 2) {
                for (; Qk > 138; Qk -= 138) wk(32754);
                Qk > 2 && (wk(Qk > 10 ? Qk - 11 << 5 | 28690 : Qk - 3 << 5 | 12305), Qk = 0)
              } else if (Qk > 3) {
                for (wk(Yk), --Qk; Qk > 6; Qk -= 6) wk(8304);
                Qk > 2 && (wk(Qk - 3 << 5 | 8208), Qk = 0)
              }
              for (; Qk--;) wk(Yk);
              Qk = 1, Yk = kk[Tk]
            } return [jk.subarray(0, rk), Rk]
        },
        QT = function(kk, Rk) {
          for (var jk = 0, rk = 0; Rk.length > rk; ++rk) jk += kk[rk] * Rk[rk];
          return jk
        },
        wT = function(kk, Rk, jk) {
          var rk = jk.length,
            Yk = Ow(Rk + 2);
          kk[Yk] = 255 & rk, kk[Yk + 1] = rk >>> 8, kk[Yk + 2] = 255 ^ kk[Yk], kk[Yk + 3] = 255 ^ kk[Yk + 1];
          for (var Qk = 0; rk > Qk; ++Qk) kk[Yk + Qk + 4] = jk[Qk];
          return 8 * (Yk + 4 + rk)
        },
        TT = function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk) {
          kT(Rk, Uk++, jk), ++Yk[256];
          for (var Ak = jT(Yk, 15), Ck = Ak[0], Ek = Ak[1], Gk = jT(Qk, 15), Lk = Gk[0], Dk = Gk[1], bk = YT(Ck), Bk = bk[0], Ik = bk[1], dk = YT(Lk), lk = dk[0], Sk = dk[1], qk = new tw(19), nk = 0; Bk.length > nk; ++nk) qk[31 & Bk[nk]]++;
          for (nk = 0; lk.length > nk; ++nk) qk[31 & lk[nk]]++;
          for (var Kk = jT(qk, 7), ak = Kk[0], pk = Kk[1], zk = 19; zk > 4 && !ak[Nw[zk - 1]]; --zk);
          var Fk, Hk, Zk, tk, Xk = yk + 5 << 3,
            xk = QT(Yk, hw) + QT(Qk, gw) + wk,
            Jk = QT(Yk, Ck) + QT(Qk, Lk) + wk + 14 + 3 * zk + QT(qk, ak) + (2 * qk[16] + 3 * qk[17] + 7 * qk[18]);
          if (xk >= Xk && Jk >= Xk) return wT(Rk, Uk, kk.subarray(ck, ck + yk));
          if (kT(Rk, Uk, 1 + (xk > Jk)), Uk += 2, xk > Jk) {
            Fk = mw(Ck, Ek, 0), Hk = Ck, Zk = mw(Lk, Dk, 0), tk = Lk;
            var Nk = mw(ak, pk, 0);
            for (kT(Rk, Uk, Ik - 257), kT(Rk, Uk + 5, Sk - 1), kT(Rk, Uk + 10, zk - 4), Uk += 14, nk = 0; zk > nk; ++nk) kT(Rk, Uk + 3 * nk, ak[Nw[nk]]);
            Uk += 3 * zk;
            for (var vk = [Bk, lk], fk = 0; 2 > fk; ++fk) {
              var ik = vk[fk];
              for (nk = 0; ik.length > nk; ++nk) kT(Rk, Uk, Nk[Vk = 31 & ik[nk]]), Uk += ak[Vk], Vk > 15 && (kT(Rk, Uk, ik[nk] >>> 5 & 127), Uk += ik[nk] >>> 12)
            }
          } else Fk = ew, Hk = hw, Zk = Ww, tk = gw;
          for (nk = 0; Tk > nk; ++nk)
            if (rk[nk] > 255) {
              var Vk;
              RT(Rk, Uk, Fk[257 + (Vk = rk[nk] >>> 18 & 31)]), Uk += Hk[Vk + 257], Vk > 7 && (kT(Rk, Uk, rk[nk] >>> 23 & 31), Uk += xw[Vk]);
              var sk = 31 & rk[nk];
              RT(Rk, Uk, Zk[sk]), Uk += tk[sk], sk > 3 && (RT(Rk, Uk, rk[nk] >>> 5 & 8191), Uk += Jw[sk])
            } else RT(Rk, Uk, Fk[rk[nk]]), Uk += Hk[rk[nk]];
          return RT(Rk, Uk, Fk[256]), Uk + Hk[256]
        },
        cT = new Xw([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        yT = (new ow(0), function() {
          for (var kk = new Xw(256), Rk = 0; 256 > Rk; ++Rk) {
            for (var jk = Rk, rk = 9; --rk;) jk = (1 & jk && 3988292384) ^ jk >>> 1;
            kk[Rk] = jk
          }
          return kk
        }()),
        UT = function(kk, Rk, jk) {
          for (; jk; ++Rk) kk[Rk] = jk, jk >>>= 8
        };

      function AT(kk, Rk) {
        var jk = "";
        if (!Rk && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(kk);
        for (var rk = 0; kk.length > rk;) {
          var Yk = kk[rk++];
          128 > Yk || Rk ? jk += String.fromCharCode(Yk) : 224 > Yk ? jk += String.fromCharCode((31 & Yk) << 6 | 63 & kk[rk++]) : 240 > Yk ? jk += String.fromCharCode((15 & Yk) << 12 | (63 & kk[rk++]) << 6 | 63 & kk[rk++]) : (Yk = ((15 & Yk) << 18 | (63 & kk[rk++]) << 12 | (63 & kk[rk++]) << 6 | 63 & kk[rk++]) - 65536, jk += String.fromCharCode(55296 | Yk >> 10, 56320 | 1023 & Yk))
        }
        return jk
      }
      var CT = class {
        constructor(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var jk, rk, Yk, Qk;
          this._rrweb = kk, this.it = Rk, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const kk = Date.now(),
              Rk = kk - this.ot;
            Rk > 0 ? (this.ct = Math.min(this.dt, this.ct + Rk / 1e3 * this.ht), this.ot = kk) : this.ot = kk
          }, this.ft = kk => {
            if (!this.rt[kk]) {
              var Rk, jk;
              this.rt[kk] = !0;
              const rk = this.vt(kk);
              null === (Rk = (jk = this.it).onBlockedNode) || void 0 === Rk || Rk.call(jk, kk, rk)
            }
          }, this.yt = kk => {
            const Rk = this.vt(kk);
            if ("svg" !== (null == Rk ? void 0 : Rk.nodeName) && Rk instanceof Element) {
              const kk = Rk.closest("svg");
              if (kk) return [this._rrweb.mirror.getId(kk), kk]
            }
            return [kk, Rk]
          }, this.vt = kk => this._rrweb.mirror.JN(kk), this.bt = kk => {
            var Rk, jk, rk, Yk, Qk, wk, Tk, ck;
            return (null !== (Rk = null === (jk = kk.removes) || void 0 === jk ? void 0 : jk.length) && void 0 !== Rk ? Rk : 0) + (null !== (rk = null === (Yk = kk.attributes) || void 0 === Yk ? void 0 : Yk.length) && void 0 !== rk ? rk : 0) + (null !== (Qk = null === (wk = kk.texts) || void 0 === wk ? void 0 : wk.length) && void 0 !== Qk ? Qk : 0) + (null !== (Tk = null === (ck = kk.adds) || void 0 === ck ? void 0 : ck.length) && void 0 !== Tk ? Tk : 0)
          }, this.throttleMutations = kk => {
            if (3 !== kk.type || 0 !== kk.data.source) return kk;
            const Rk = kk.data,
              jk = this.bt(Rk);
            if (Rk.attributes) {
              const kk = Rk.attributes.length;
              Rk.attributes = Rk.attributes.filter((kk => {
                const [Rk] = this.yt(kk.id);
                return !this.wt.consumeRateLimit(Rk) && kk
              }));
              const jk = kk - Rk.attributes.length;
              var rk, Yk;
              jk > 0 && (null === (rk = (Yk = this.it).onDroppedAttributeMutations) || void 0 === rk || rk.call(Yk, jk))
            }
            const Qk = this.bt(Rk);
            if (0 === Qk && jk !== Qk) return;
            if (this.kt) return kk;
            this.ut();
            const wk = Hw(kk);
            var Tk, ck;
            return wk > this.ct ? (null === (Tk = (ck = this.it).onDroppedOversizedMutation) || void 0 === Tk || Tk.call(ck, wk), void this._t()) : (this.ct -= wk, kk)
          }, this._t = () => {
            if (this.St) return;
            const kk = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var kk, Rk;
              this.St = void 0, this.st = Date.now(), null === (kk = (Rk = this.it).requestFullSnapshot) || void 0 === kk || kk.call(Rk)
            }), kk)
          }, this.wt = new dY({
            bucketSize: null !== (jk = this.it.bucketSize) && void 0 !== jk ? jk : 100,
            refillRate: null !== (rk = this.it.refillRate) && void 0 !== rk ? rk : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: ZY
          }), this.dt = null !== (Yk = this.it.bytesBucketSize) && void 0 !== Yk ? Yk : 0, this.ht = null !== (Qk = this.it.bytesRefillRate) && void 0 !== Qk ? Qk : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const wk = this.it.resyncIntervalMs;
          this.xt = DY(wk) && Number.isFinite(wk) && wk > 0 ? wk : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(kk) {
        return 0 > kk ? Math.ceil(kk) : Math.floor(kk)
      }), Number.isInteger || (Number.isInteger = function(kk) {
        return DY(kk) && isFinite(kk) && Math.floor(kk) === kk
      }), kY && !CY(kY.crypto) && crypto;
      let ET = null;
      const GT = {
        At() {
          if (!GY(ET)) return ET;
          if (ET = !0, CY(kY)) ET = !1;
          else try {
            const kk = "__support__";
            GT.$t(kk, "xyz"), '"xyz"' !== GT.Ot(kk) && (ET = !1), GT.Pt(kk)
          } catch (kk) {
            ET = !1
          }
          return ET
        },
        Lt(kk) {
          ZY.error("sessionStorage error: ", kk)
        },
        Ot(kk) {
          try {
            return null == kY ? void 0 : kY.sessionStorage.getItem(kk)
          } catch (kk) {
            GT.Lt(kk)
          }
          return null
        },
        Dt(kk) {
          try {
            return JSON.parse(GT.Ot(kk)) || null
          } catch (kk) {}
          return null
        },
        $t(kk, Rk) {
          try {
            return null == kY || kY.sessionStorage.setItem(kk, JSON.stringify(Rk)), !0
          } catch (kk) {
            GT.Lt(kk)
          }
          return !1
        },
        Pt(kk) {
          try {
            null == kY || kY.sessionStorage.removeItem(kk)
          } catch (kk) {
            GT.Lt(kk)
          }
        }
      };
      FY.DEBUG = !1, FY.LIB_VERSION = "1.438.7", FY.LIB_NAME = "web";
      var LT = FY,
        DT = class {
          constructor(kk) {
            if (!kk.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = kk.get_property.bind(kk), this.Nt = kk.persistence.set_property.bind(kk.persistence)
          }
          trackSize(kk, Rk) {
            this.Nt(mQ, {
              sessionId: kk,
              size: this.currentTrackedSize(kk) + Rk
            })
          }
          currentTrackedSize(kk) {
            const Rk = this.Ft(mQ);
            return AY(jk = Rk) && EY(jk.sessionId) && DY(jk.size) && Rk.sessionId === kk ? Rk.size : 0;
            var jk
          }
        };

      function bT(kk, Rk) {
        return function(kk) {
          let Rk = 0;
          for (let jk = 0; kk.length > jk; jk++) Rk = (Rk << 5) - Rk + kk.charCodeAt(jk), Rk |= 0;
          return Math.abs(Rk)
        }(kk) % 100 < IY(100 * Rk, 0, 100, ZY)
      }
      const BT = (kk, Rk) => {
          if (!(kk => {
              try {
                new RegExp(kk)
              } catch (kk) {
                return !1
              }
              return !0
            })(Rk)) return !1;
          try {
            return new RegExp(Rk).test(kk)
          } catch (kk) {
            return !1
          }
        },
        IT = kk => kk.toLowerCase(),
        dT = {
          exact: (kk, Rk) => Rk.some((Rk => kk.some((kk => Rk === kk)))),
          is_not: (kk, Rk) => Rk.every((Rk => kk.every((kk => Rk !== kk)))),
          regex: (kk, Rk) => Rk.some((Rk => kk.some((kk => BT(Rk, kk))))),
          not_regex: (kk, Rk) => Rk.every((Rk => kk.every((kk => !BT(Rk, kk))))),
          icontains: (kk, Rk) => Rk.map(IT).some((Rk => kk.map(IT).some((kk => Rk.includes(kk))))),
          not_icontains: (kk, Rk) => Rk.map(IT).every((Rk => kk.map(IT).every((kk => !Rk.includes(kk))))),
          gt: (kk, Rk) => Rk.some((Rk => {
            const jk = parseFloat(Rk);
            return !isNaN(jk) && kk.some((kk => jk > parseFloat(kk)))
          })),
          lt: (kk, Rk) => Rk.some((Rk => {
            const jk = parseFloat(Rk);
            return !isNaN(jk) && kk.some((kk => jk < parseFloat(kk)))
          }))
        },
        lT = new Set(["is_not", "not_icontains", "not_regex"]);

      function ST(kk, Rk, jk) {
        return !kk || 0 === kk.length || kk.every((kk => {
          const rk = "person" === kk.type ? jk : Rk,
            Yk = null == rk ? void 0 : rk[kk.key],
            Qk = kk.operator || "exact";
          if (CY(Yk) || GY(Yk)) return lT.has(Qk);
          const wk = dT[Qk];
          return !!wk && !CY(kk.value) && !GY(kk.value) && wk(yY(kk.value) ? kk.value.map(String) : [String(kk.value)], yY(Yk) ? Yk.map(String) : [String(Yk)])
        }))
      }
      const qT = oY("[SessionRecording]");

      function nT(kk, Rk) {
        return Rk ? kk : "!" + kk
      }

      function KT(kk, Rk) {
        return kk === Rk || kk !== "!" + Rk && null
      }
      var aT = class {
          constructor(kk, Rk, jk, rk, Yk, Qk, wk) {
            this._instance = kk, this.Y = Rk, this.tt = jk, this.et = rk, this.qt = Yk, this.jt = Qk, this.Bt = wk, this.zt = null, this.Ht = pw
          }
          onRemoteConfig(kk) {
            this.zt = DY(kk.sampleRate) ? kk.sampleRate : null, "any" === kk.triggerMatchType ? (this.Ut = new Bw([this.tt, this.Y]), this.Ht = aw) : (this.Ut = new Iw([this.tt, this.Y]), this.Ht = pw), this._instance.register_for_session({
              [OQ]: kk.triggerMatchType
            }), this.Y.onConfig(kk), this.tt.onConfig(kk), this.et.onConfig(kk, ((kk, Rk) => {
              this.qt("linked_flag_matched", {
                flag: kk,
                variant: Rk
              }), this.Bt()
            }))
          }
          getStatus(kk) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: kk.isSampled,
              rrwebError: kk.rrwebError,
              urlTriggerMatching: kk.urlTriggerMatching,
              eventTriggerMatching: kk.eventTriggerMatching,
              linkedFlagMatching: kk.linkedFlagMatching,
              sessionId: kk.sessionId
            })
          }
          getMinimumDuration(kk) {
            const Rk = this._instance.get_property("$session_recording_remote_config"),
              jk = null == Rk ? void 0 : Rk.minimumDurationMilliseconds;
            return DY(jk) ? jk : null
          }
          checkUrlTriggers(kk, Rk, jk, rk) {
            this.Y.checkUrlTriggerConditions(Rk, jk, rk, kk)
          }
          setupEventTriggerListeners(kk, Rk, jk) {
            if (0 !== this.tt.K.length && LY(this.Wt)) return this.Wt = kk((kk => {
              try {
                this.tt.checkEventTriggerConditions(kk.event, jk, Rk)
              } catch (kk) {
                qT.error("Could not activate event trigger", kk)
              }
            })), this.Wt
          }
          makeSamplingDecisions(kk) {
            var Rk;
            const jk = this.zt;
            var rk, Yk;
            if (!DY(jk)) return null === (rk = this._instance.persistence) || void 0 === rk || rk.unregister("$session_is_sampled"), void(null === (Yk = this._instance.persistence) || void 0 === Yk || Yk.unregister("$replay_sample_rate"));
            const Qk = this._instance.get_property(iQ),
              wk = this._instance.get_property("$replay_sample_rate"),
              Tk = KT(Qk, kk),
              ck = DY(wk) && wk !== jk,
              yk = CY(wk) && Qk === kk,
              Uk = ck || yk || !bY(Tk),
              Ak = Uk ? bT(kk, jk) : Tk;
            Uk && (Ak ? this.qt("sampled") : qT.warn(`Sample rate (${jk}) has determined that this sessionId (${kk}) will not be sent to the server.`)), null === (Rk = this._instance.persistence) || void 0 === Rk || Rk.register({
              $session_is_sampled: nT(kk, Ak),
              $replay_sample_rate: GY(wk) && Qk === kk ? null : jk
            })
          }
          ensureSamplingDecision(kk) {
            if (!DY(this.zt)) return;
            const Rk = this._instance.get_property(iQ);
            bY(KT(Rk, kk)) || this.makeSamplingDecisions(kk)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var kk, Rk, jk, rk, Yk;
            null === (kk = this._instance.persistence) || void 0 === kk || kk.unregister("$session_recording_event_trigger_activated_session"), null === (Rk = this._instance.persistence) || void 0 === Rk || Rk.unregister("$session_recording_url_trigger_activated_session"), null === (jk = this._instance.persistence) || void 0 === jk || jk.unregister("$session_is_sampled"), null === (rk = this._instance.persistence) || void 0 === rk || rk.unregister("$replay_sample_rate"), null === (Yk = this._instance.persistence) || void 0 === Yk || Yk.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(kk) {}
          hasPendingTriggers(kk) {
            var Rk;
            return (null === (Rk = this.Ut) || void 0 === Rk ? void 0 : Rk.triggerStatus(kk)) === Cw
          }
          getPendingTriggerConditions(kk) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(kk)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(kk)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((kk => {
              let {
                status: Rk
              } = kk;
              return Rk === Cw
            })).map((kk => {
              let {
                label: Rk
              } = kk;
              return Rk
            }))
          }
          stop() {
            var kk;
            null === (kk = this.Wt) || void 0 === kk || kk.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        pT = class {
          constructor(kk, Rk, jk, rk, Yk) {
            this._instance = kk, this.Y = Rk, this.qt = jk, this.Vt = rk, this.Bt = Yk, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(kk) {
            kk.triggerGroups && 0 !== kk.triggerGroups.length ? (this.Jt(kk.triggerGroups), this._instance.register_for_session({
              [OQ]: "v2_trigger_groups",
              [MQ]: kk.triggerGroups.length
            }), this.Y.onConfig(kk)) : qT.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(kk) {
            return function(kk) {
              if (kk.rrwebError) return Uw;
              if (!kk.receivedFlags) return Tw;
              if (!kk.isRecordingEnabled) return Yw;
              if (kk.urlTriggerMatching.urlBlocked) return yw;
              const Rk = kk.triggerGroupMatchers,
                jk = kk.triggerGroupSamplingResults;
              if (0 === Rk.length) return Yw;
              let rk = !1,
                Yk = !1;
              for (const Qk of Rk) {
                const Rk = Qk.triggerStatus(kk.sessionId);
                if ("trigger_activated" === Rk) {
                  const kk = Qk.group.id,
                    Rk = jk.get(kk);
                  CY(Rk) ? ZY.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: kk
                  }) : !0 === Rk && (Yk = !0)
                } else "trigger_pending" === Rk && (rk = !0)
              }
              return Yk ? Qw : rk ? Tw : Yw
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: kk.isSampled,
              rrwebError: kk.rrwebError,
              urlTriggerMatching: kk.urlTriggerMatching,
              eventTriggerMatching: kk.eventTriggerMatching,
              linkedFlagMatching: kk.linkedFlagMatching,
              sessionId: kk.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(kk.sessionId)
            })
          }
          getMinimumDuration(kk) {
            let Rk = null;
            for (const jk of this.Gt)
              if ("trigger_activated" === jk.triggerStatus(kk)) {
                const kk = jk.group.minDurationMs;
                DY(kk) && (GY(Rk) || Rk > kk) && (Rk = kk)
              } return Rk
          }
          checkUrlTriggers(kk, Rk, jk, rk) {
            this.Y.checkUrlBlocklist(Rk, jk);
            for (const Yk of this.Gt) Yk.checkUrlTriggerConditions(Rk, jk, (Rk => {
              this.Kt(Yk, void 0) && (Yk.activateTrigger(Rk, kk), this.updateActiveTriggers(kk), this.Bt(Rk))
            }), kk)
          }
          setupEventTriggerListeners(kk, Rk, jk) {
            return this.Wt = kk((kk => {
              var jk;
              if (this.Zt) return qT.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (jk = this.Wt) || void 0 === jk || jk.call(this), void(this.Wt = void 0);
              try {
                for (const jk of this.Gt) jk.checkEventTriggerConditions(kk.event, (rk => {
                  if (!this.Kt(jk, kk.properties)) return;
                  const Yk = (jk.group.conditions.events || []).filter((Rk => Rk.name === kk.event)),
                    Qk = this._instance.get_property(sY);
                  Yk.some((Rk => !Rk.properties || 0 === Rk.properties.length || ST(Rk.properties, kk.properties, Qk))) && (jk.activateTrigger(rk, Rk), this.updateActiveTriggers(Rk), this.Bt(rk))
                }), Rk)
              } catch (kk) {
                qT.error("Could not activate event trigger for trigger groups", kk)
              }
            })), this.Wt
          }
          makeSamplingDecisions(kk) {
            for (const jk of this.Gt) {
              var Rk;
              const rk = jk.group,
                Yk = rk.id,
                Qk = rk.sampleRate,
                wk = "$posthog_sr_group_sampling_" + Yk,
                Tk = this._instance.get_property(wk);
              let ck = null,
                yk = !1,
                Uk = !1,
                Ak = !1;
              if (AY(Tk)) {
                const Rk = Tk.sessionId,
                  jk = Tk.sampleRate,
                  rk = Tk.sampled;
                yk = "string" == typeof Rk && Rk !== kk, Uk = DY(jk) && jk !== Qk, ck = Rk === kk && DY(jk) && jk === Qk && bY(rk) ? rk : null
              } else ck = Tk === kk || null, yk = "string" == typeof Tk && Tk !== kk, Ak = Tk === kk;
              const Ck = yk || Uk || Ak || !bY(ck),
                Ek = Ck ? bT(kk + Yk, Qk) : ck;
              Ck && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Yk,
                group_name: rk.name,
                sampleRate: Qk,
                isSampled: Ek
              }), this.Qt.set(Yk, Ek), null === (Rk = this._instance.persistence) || void 0 === Rk || Rk.register({
                [wk]: {
                  sessionId: kk,
                  sampleRate: Qk,
                  sampled: Ek
                }
              })
            }
            this.updateActiveTriggers(kk)
          }
          ensureSamplingDecision(kk) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var kk, Rk, jk;
            null === (kk = this._instance.persistence) || void 0 === kk || kk.unregister("$session_is_sampled"), null === (Rk = this._instance.persistence) || void 0 === Rk || Rk.unregister("$replay_sample_rate"), null === (jk = this._instance.persistence) || void 0 === jk || jk.unregister("$session_past_minimum_duration");
            for (const wk of this.Gt) {
              var rk, Yk, Qk;
              const kk = wk.group.id;
              null === (rk = this._instance.persistence) || void 0 === rk || rk.unregister("$posthog_sr_group_event_trigger_" + kk), null === (Yk = this._instance.persistence) || void 0 === Yk || Yk.unregister("$posthog_sr_group_url_trigger_" + kk), null === (Qk = this._instance.persistence) || void 0 === Qk || Qk.unregister("$posthog_sr_group_sampling_" + kk)
            }
          }
          updateActiveTriggers(kk) {
            const Rk = [];
            for (const jk of this.Gt) {
              const rk = jk.group,
                Yk = rk.id,
                Qk = "trigger_activated" === jk.triggerStatus(kk),
                wk = !0 === this.Qt.get(Yk);
              Qk && Rk.push({
                id: Yk,
                name: rk.name,
                matched: !0,
                sampled: wk
              })
            }
            this._instance.register_for_session({
              [eQ]: Rk
            })
          }
          hasPendingTriggers(kk) {
            for (const Rk of this.Gt)
              if ("trigger_pending" === Rk.triggerStatus(kk)) return !0;
            return !1
          }
          getPendingTriggerConditions(kk) {
            return this.Gt.flatMap((Rk => "trigger_pending" !== Rk.triggerStatusNoSideEffects(kk) ? [] : Rk.getPendingTriggerConditions(kk).map((kk => `trigger group "${Rk.group.name}": ${kk}`))))
          }
          stop() {
            var kk;
            null === (kk = this.Wt) || void 0 === kk || kk.call(this), this.Wt = void 0, this.Gt.forEach((kk => kk.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(kk, Rk) {
            const jk = kk.group.conditions.properties;
            return !jk || 0 === jk.length || ST(jk, Rk, this._instance.get_property(sY))
          }
          Jt(kk) {
            this.Gt.forEach((kk => kk.stop())), this.Gt = [], this.Qt.clear();
            for (const Rk of kk) {
              const kk = new Kw(this._instance, Rk, ((kk, jk) => {
                this.qt("linked_flag_matched", {
                  flag: kk,
                  variant: jk,
                  group_id: Rk.id,
                  group_name: Rk.name
                }), this.Bt()
              }));
              this.Gt.push(kk)
            }
          }
        };
      const zT = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        FT = 1e5,
        HT = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        ZT = [],
        oT = () => !1,
        tT = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        XT = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        xT = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        JT = "Accommodation AdministrativeArea Country Place State".split(" "),
        NT = {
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
            potentialAction: XT,
            publisher: xT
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
            item: ZT
          },
          Offer: {
            seller: xT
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
            manufacturer: xT,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: xT,
            areaServed: JT,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: ZT
          }
        },
        vT = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), NT.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), NT.Event],
          [xT, NT.Organization],
          [JT, NT.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), NT.Product]
        ];

      function fT(kk, Rk) {
        return TY.call(kk, Rk) ? kk[Rk] : void 0
      }

      function iT(kk) {
        const Rk = typeof kk;
        return GY(kk) || "string" === Rk || "number" === Rk || "boolean" === Rk
      }

      function VT(kk, Rk) {
        return Rk && function(kk) {
          return EY(kk) && /^(https?:\/\/|\/|\.\.?\/)/i.test(kk.trim())
        }(kk) ? Rk(kk.trim()) || void 0 : kk
      }

      function sT(kk, Rk) {
        return yY(kk) && kk.every(iT) ? kk.map((kk => VT(kk, Rk))).filter((kk => !CY(kk))) : iT(kk) ? VT(kk, Rk) : void 0
      }

      function uT(kk, Rk) {
        if ("string" != typeof kk) return;
        const jk = kk.trim(),
          rk = jk.indexOf("#"),
          Yk = 0 > rk ? jk : jk.slice(rk + 1);
        if (Yk && !(0 > rk && (/^[a-z][a-z\d+.-]*:/i.test(jk) || jk.includes("/") || jk.includes("?")))) try {
          return Rk(Yk) ? Yk : void 0
        } catch (kk) {
          return
        }
      }

      function PT(kk) {
        if (TY.call(NT, kk)) return NT[kk];
        for (const [Rk, jk] of vT)
          if (Rk.includes(kk)) return jk
      }

      function mT(kk, Rk, jk) {
        Object.defineProperty(kk, Rk, {
          configurable: !0,
          enumerable: !0,
          value: jk,
          writable: !0
        })
      }

      function hT(kk, Rk, jk, rk) {
        if (yY(kk)) {
          const Yk = kk.map((kk => hT(kk, Rk, jk, rk))).filter((kk => !CY(kk)));
          return Yk.length ? Yk : void 0
        }
        return gT(kk, Rk, jk, rk) || void 0
      }

      function gT(kk, Rk, jk, rk) {
        if (!AY(kk) || ! function(kk) {
            return kk.remainingNodes ? (kk.remainingNodes--, !0) : (kk.exceeded = !0, !1)
          }(jk)) return null;
        const Yk = fT(kk, "@type"),
          Qk = function(kk) {
            const Rk = new Set,
              jk = "string" == typeof kk ? [kk] : yY(kk) ? kk : [],
              rk = [];
            for (const Yk of jk) {
              if ("string" != typeof Yk) continue;
              const kk = Yk.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= kk.length && HT.test(kk) && !Rk.has(kk) && (Rk.add(kk), rk.push(kk), 20 === rk.length)) break
            }
            return rk
          }(Yk),
          wk = Qk.filter((kk => !!PT(kk) && (!rk || !rk.length || rk.includes(kk)))),
          Tk = {};
        for (const yk of tT) {
          const rk = "@type" === yk ? Qk.length ? "string" == typeof Yk ? Qk[0] : Qk : void 0 : "@id" === yk ? uT(fT(kk, yk), Rk) : sT(fT(kk, yk), jk.maskUrl);
          CY(rk) || mT(Tk, yk, rk)
        }
        for (const yk of wk) {
          const rk = PT(yk);
          for (const Yk of Object.keys(rk)) {
            const Qk = fT(kk, Yk),
              wk = rk[Yk];
            if (!0 === wk) {
              const kk = sT(Qk, jk.maskUrl);
              CY(kk) || mT(Tk, Yk, kk)
            } else {
              const kk = hT(Qk, Rk, jk, wk);
              CY(kk) || mT(Tk, Yk, kk)
            }
          }
        }
        const ck = hT(fT(kk, "@graph"), Rk, jk);
        return CY(ck) || mT(Tk, "@graph", ck), Object.keys(Tk).length ? Tk : null
      }

      function eT(kk, Rk, jk) {
        if (!AY(kk)) return null;
        const Yk = fT(kk, "@context");
        if ("string" != typeof Yk || !/^https?:\/\/schema\.org\/?$/.test(Yk)) return null;
        const Qk = gT(kk, Rk, jk);
        return Qk ? rk({
          "@context": "https://schema.org"
        }, Qk) : null
      }

      function WT(kk) {
        var Rk;
        return "SCRIPT" === kk.nodeName && "application/ld+json" === (null === (Rk = kk.getAttribute("type")) || void 0 === Rk ? void 0 : Rk.trim().toLowerCase())
      }

      function OT(kk, Rk, jk) {
        if ("string" == typeof Rk ? kk.classList.contains(Rk) : Rk && Array.from(kk.classList).some((kk => (Rk.lastIndex = 0, Rk.test(kk))))) return !0;
        try {
          return !!jk && kk.matches(jk)
        } catch (kk) {
          return !1
        }
      }

      function MT(kk, Rk, jk) {
        for (let rk = kk; rk;) {
          if (OT(rk, Rk, jk)) return !0;
          const kk = rk.parentNode;
          rk = rk.parentElement || (kk && kk.nodeType === kk.DOCUMENT_FRAGMENT_NODE ? kk.host : null)
        }
        return !1
      }

      function kc(kk) {
        return WT(kk) ? [kk] : kk.nodeType !== kk.ELEMENT_NODE ? [] : Array.from(kk.querySelectorAll("script")).filter(WT)
      }

      function Rc(kk) {
        return AY(kk) ? kk.network_timing : kk
      }
      const jc = oY("[SessionRecording]"),
        rc = [1, 2, 3, 4, 5, 6, 7, 12],
        Yc = kk => ({
          rrwebMethod: kk,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Qc() {
        var kk;
        return null == QY || null === (kk = QY.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.rrweb
      }

      function wc() {
        var kk;
        return null === (kk = Qc()) || void 0 === kk ? void 0 : kk.record
      }

      function Tc(kk) {
        try {
          return JSON.stringify(kk)
        } catch (Rk) {
          if (Rk instanceof RangeError) throw Rk;
          return JSON.stringify(kk, zw())
        }
      }

      function cc(kk) {
        return AT(function(kk, Rk) {
          void 0 === Rk && (Rk = {});
          var jk = function() {
              var kk = 4294967295;
              return {
                p(Rk) {
                  for (var jk = kk, rk = 0; Rk.length > rk; ++rk) jk = yT[255 & jk ^ Rk[rk]] ^ jk >>> 8;
                  kk = jk
                },
                d: () => 4294967295 ^ kk
              }
            }(),
            rk = kk.length;
          jk.p(kk);
          var Yk, Qk, wk, Tk, ck = (Tk = 10 + ((Yk = Rk).filename && Yk.filename.length + 1 || 0), function(kk, Rk, jk, rk, Yk, Qk) {
              var wk = kk.length,
                Tk = new ow(rk + wk + 5 * (1 + Math.floor(wk / 7e3)) + 8),
                ck = Tk.subarray(rk, Tk.length - 8),
                yk = 0;
              if (!Rk || 8 > wk)
                for (var Uk = 0; wk >= Uk; Uk += 65535) {
                  var Ak = Uk + 65535;
                  wk > Ak ? yk = wT(ck, yk, kk.subarray(Uk, Ak)) : (ck[Uk] = Qk, yk = wT(ck, yk, kk.subarray(Uk, wk)))
                } else {
                  for (var Ck = cT[Rk - 1], Ek = Ck >>> 13, Gk = 8191 & Ck, Lk = (1 << jk) - 1, Dk = new tw(32768), bk = new tw(Lk + 1), Bk = Math.ceil(jk / 3), Ik = 2 * Bk, dk = function(Rk) {
                      return (kk[Rk] ^ kk[Rk + 1] << Bk ^ kk[Rk + 2] << Ik) & Lk
                    }, lk = new Xw(25e3), Sk = new tw(288), qk = new tw(32), nk = 0, Kk = 0, ak = (Uk = 0, 0), pk = 0, zk = 0; wk > Uk; ++Uk) {
                    var Fk = dk(Uk),
                      Hk = 32767 & Uk,
                      Zk = bk[Fk];
                    if (Dk[Hk] = Zk, bk[Fk] = Hk, Uk >= pk) {
                      var tk = wk - Uk;
                      if ((nk > 7e3 || ak > 24576) && tk > 423) {
                        yk = TT(kk, ck, 0, lk, Sk, qk, Kk, ak, zk, Uk - zk, yk), ak = nk = Kk = 0, zk = Uk;
                        for (var Xk = 0; 286 > Xk; ++Xk) Sk[Xk] = 0;
                        for (Xk = 0; 30 > Xk; ++Xk) qk[Xk] = 0
                      }
                      var xk = 2,
                        Jk = 0,
                        Nk = Gk,
                        vk = Hk - Zk & 32767;
                      if (tk > 2 && Fk == dk(Uk - vk))
                        for (var fk = Math.min(Ek, tk) - 1, ik = Math.min(32767, Uk), Vk = Math.min(258, tk); ik >= vk && --Nk && Hk != Zk;) {
                          if (kk[Uk + xk] == kk[Uk + xk - vk]) {
                            for (var sk = 0; Vk > sk && kk[Uk + sk] == kk[Uk + sk - vk]; ++sk);
                            if (sk > xk) {
                              if (xk = sk, Jk = vk, sk > fk) break;
                              var uk = Math.min(vk, sk - 2),
                                Pk = 0;
                              for (Xk = 0; uk > Xk; ++Xk) {
                                var mk = Uk - vk + Xk + 32768 & 32767,
                                  hk = mk - Dk[mk] + 32768 & 32767;
                                hk > Pk && (Pk = hk, Zk = mk)
                              }
                            }
                          }
                          vk += (Hk = Zk) - (Zk = Dk[Hk]) + 32768 & 32767
                        }
                      if (Jk) {
                        lk[ak++] = 268435456 | iw[xk] << 18 | Vw[Jk];
                        var gk = 31 & iw[xk],
                          ek = 31 & Vw[Jk];
                        Kk += xw[gk] + Jw[ek], ++Sk[257 + gk], ++qk[ek], pk = Uk + xk, ++nk
                      } else lk[ak++] = kk[Uk], ++Sk[kk[Uk]]
                    }
                  }
                  yk = TT(kk, ck, Qk, lk, Sk, qk, Kk, ak, zk, Uk - zk, yk)
                }
              return Mw(Tk, 0, rk + Ow(yk) + 8)
            }(Qk = kk, null == (wk = Rk).level ? 6 : wk.level, null == wk.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Qk.length)))) : 12 + wk.mem, Tk, 0, !0)),
            yk = ck.length;
          return function(kk, Rk) {
            var jk = Rk.filename;
            if (kk[0] = 31, kk[1] = 139, kk[2] = 8, kk[8] = 2 > Rk.level ? 4 : 9 == Rk.level ? 2 : 0, kk[9] = 3, 0 != Rk.mtime && UT(kk, 4, Math.floor(new Date(Rk.mtime || Date.now()) / 1e3)), jk) {
              kk[3] = 8;
              for (var rk = 0; jk.length >= rk; ++rk) kk[rk + 10] = jk.charCodeAt(rk)
            }
          }(ck, Rk), UT(ck, yk - 8, jk.d()), UT(ck, yk - 4, rk), ck
        }(function(kk) {
          var Rk = kk.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(kk);
          for (var jk = new ow(kk.length + (kk.length >>> 1)), rk = 0, Yk = function(kk) {
              jk[rk++] = kk
            }, Qk = 0; Rk > Qk; ++Qk) {
            if (rk + 5 > jk.length) {
              var wk = new ow(rk + 8 + (Rk - Qk << 1));
              wk.set(jk), jk = wk
            }
            var Tk = kk.charCodeAt(Qk);
            128 > Tk ? Yk(Tk) : 2048 > Tk ? (Yk(192 | Tk >>> 6), Yk(128 | 63 & Tk)) : Tk > 55295 && 57344 > Tk ? (Yk(240 | (Tk = 65536 + (1047552 & Tk) | 1023 & kk.charCodeAt(++Qk)) >>> 18), Yk(128 | Tk >>> 12 & 63), Yk(128 | Tk >>> 6 & 63), Yk(128 | 63 & Tk)) : (Yk(224 | Tk >>> 12), Yk(128 | Tk >>> 6 & 63), Yk(128 | 63 & Tk))
          }
          return Mw(jk, 0, rk)
        }(Tc(kk))), !0)
      }

      function yc(kk) {
        return Uc.apply(this, arguments)
      }

      function Uc() {
        return Uc = Qk((function*(kk) {
          const Rk = yield function(kk) {
            return pY.apply(this, arguments)
          }(Tc(kk), LT.DEBUG, {
            rethrow: !0
          });
          return AT(new Uint8Array(yield Rk.arrayBuffer()), !0)
        })), Uc.apply(this, arguments)
      }
      let Ac, Cc;
      const Ec = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Gc = !1;

      function Lc(kk) {
        var Rk;
        return yY(kk) && 0 === kk.length ? (Ac = null !== (Rk = Ac) && void 0 !== Rk ? Rk : cc([]), Ac) : cc(kk)
      }

      function Dc(kk) {
        return bc.apply(this, arguments)
      }

      function bc() {
        return (bc = Qk((function*(kk) {
          var Rk;
          return yY(kk) && 0 === kk.length ? Ac || (Cc = null !== (Rk = Cc) && void 0 !== Rk ? Rk : yc([]).then((kk => (Ac = kk, kk))).catch((kk => {
            throw Ac = void 0, Cc = void 0, kk
          })), Cc) : yc(kk)
        }))).apply(this, arguments)
      }

      function Bc(kk) {
        return Ec && !Gc && function(kk) {
          return 2 === kk.type || 3 === kk.type && (0 === kk.data.source || 8 === kk.data.source)
        }(kk)
      }

      function Ic(kk) {
        return {
          event: kk,
          size: Hw(kk)
        }
      }

      function dc(kk, Rk) {
        return rk(rk({}, kk), {}, {
          data: Rk,
          cv: "2024-10"
        })
      }

      function lc(kk, Rk) {
        return rk(rk({}, kk), {}, {
          cv: "2024-10",
          data: rk(rk({}, kk.data), Rk)
        })
      }

      function Sc(kk) {
        try {
          if (2 === kk.type) return Ic(dc(kk, cc(kk.data)));
          if (3 === kk.type && 0 === kk.data.source) return Ic(lc(kk, {
            texts: Lc(kk.data.texts),
            attributes: Lc(kk.data.attributes),
            removes: Lc(kk.data.removes),
            adds: Lc(kk.data.adds)
          }));
          if (3 === kk.type && 8 === kk.data.source) return Ic(lc(kk, {
            adds: kk.data.adds ? cc(kk.data.adds) : void 0,
            removes: kk.data.removes ? cc(kk.data.removes) : void 0
          }))
        } catch (kk) {
          jc.warn("could not compress event - will use uncompressed event", kk)
        }
        return {
          event: kk,
          size: Fw(kk)
        }
      }

      function qc() {
        return (qc = Qk((function*(kk) {
          try {
            if (2 === kk.type) return Ic(dc(kk, yield yc(kk.data)));
            if (3 === kk.type && 0 === kk.data.source) {
              const [Rk, jk, rk, Yk] = yield Promise.all([Dc(kk.data.texts), Dc(kk.data.attributes), Dc(kk.data.removes), Dc(kk.data.adds)]);
              return Ic(lc(kk, {
                texts: Rk,
                attributes: jk,
                removes: rk,
                adds: Yk
              }))
            }
            if (3 === kk.type && 8 === kk.data.source) {
              const [Rk, jk] = yield Promise.all([kk.data.adds ? yc(kk.data.adds) : void 0, kk.data.removes ? yc(kk.data.removes) : void 0]);
              return Ic(lc(kk, {
                adds: Rk,
                removes: jk
              }))
            }
          } catch (Rk) {
            return (kk => {
              if (!kk || "object" != typeof kk) return !1;
              const Rk = "name" in kk ? String(kk.name) : "";
              return (kk => !(!kk || "object" != typeof kk) && "NotReadableError" === ("name" in kk ? String(kk.name) : ""))(kk) || Rk === SY
            })(Rk) && (Gc = !0), jc.warn("could not compress event asynchronously - trying synchronous compression", Rk), Sc(kk)
          }
          return {
            event: kk,
            size: Fw(kk)
          }
        }))).apply(this, arguments)
      }

      function nc(kk, Rk) {
        return 5 === kk.type && kk.data.tag === Rk
      }

      function Kc(kk) {
        return nc(kk, "sessionIdle")
      }

      function ac(kk) {
        return nc(kk, "$session_ending")
      }

      function pc(kk) {
        return nc(kk, "$session_starting")
      }
      var zc = class {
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
          return KT(this._instance.get_property(iQ), this.sessionId)
        }
        get zt() {
          var kk;
          const Rk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.sampleRate;
          return DY(Rk) ? Rk : null
        }
        get ie() {
          var kk, Rk;
          return null !== (kk = null === (Rk = this.re) || void 0 === Rk ? void 0 : Rk.getMinimumDuration(this.sessionId)) && void 0 !== kk ? kk : null
        }
        constructor(kk, Rk) {
          this._instance = kk, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (kk, Rk, jk) => {
            var rk, Yk, Qk, wk;
            if (!jk) return;
            if (kk === this.Xt && Rk === this.je) return;
            const Tk = !jk.noSessionId && (jk.activityTimeout || jk.sessionPastMaximumLength),
              ck = this.Xt,
              yk = this.je;
            var Uk;
            if (Tk && this.Vt("$session_ending", {
                currentSessionId: ck,
                currentWindowId: yk,
                nextSessionId: kk,
                nextWindowId: Rk,
                changeReason: jk,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Uk = this.Be) || void 0 === Uk ? void 0 : Uk.currentTrackedSize(ck)
              }), null === (rk = this._instance.persistence) || void 0 === rk || rk.unregister("$debug_first_full_snapshot_timestamp"), null === (Yk = Qc()) || void 0 === Yk || null === (Qk = Yk.resetMaxDepthState) || void 0 === Qk || Qk.call(Yk), this.Vt("$session_id_change", {
                sessionId: kk,
                windowId: Rk,
                changeReason: jk
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === kk && this.je === Rk)) {
              const Rk = this.Xt !== kk && !1 !== this.de;
              this.de = "unknown", this.He(Rk)
            }
            Tk && this.Vt("$session_starting", {
              previousSessionId: ck,
              previousWindowId: yk,
              nextSessionId: kk,
              nextWindowId: Rk,
              changeReason: jk,
              lastActivityTimestamp: this.le
            }), null === (wk = this.re) || void 0 === wk || wk.makeSamplingDecisions(kk)
          }, this.Ue = !1, this.We = () => {
            var kk;
            return (null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var kk, Rk;
            if (0 === this.Rt.data.length) return null;
            const jk = null === (kk = this.Rt.data[0]) || void 0 === kk ? void 0 : kk.timestamp,
              rk = null === (Rk = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Rk ? void 0 : Rk.timestamp;
            return DY(jk) && DY(rk) ? rk - jk : null
          }, this.Ge = () => {
            var kk, Rk;
            const jk = this.ie;
            if (!DY(jk)) return !1;
            if (null === (kk = null === (Rk = this._instance.config.session_recording) || void 0 === Rk ? void 0 : Rk.strictMinimumDuration) || void 0 === kk || !kk) {
              const kk = this.Qe;
              return DY(kk) && kk >= 0 && jk > kk
            }
            if (this.We()) return !1;
            const rk = this.Ve();
            return !!GY(rk) || jk > rk || (null === (Yk = this._instance.persistence) || void 0 === Yk || Yk.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Yk
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == jY ? void 0 : jY.visibilityState) && ("visible" === jY.visibilityState && (this.Je = !0), this.Vt("window " + jY.visibilityState, {}))
          }, this.Je = null == Rk || Rk;
          const {
            sessionId: jk,
            windowId: rk,
            sessionStartTimestamp: Yk
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = jk, this.je = rk, this._sessionStartTimestamp = Yk, this.et = new qw(this._instance), this.Y = new Sw(this._instance), this.tt = new nw(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || jc.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new DT(this._instance)
        }
        setDocumentWasEverVisible(kk) {
          kk && (this.Je = !0)
        }
        get ln() {
          var kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck;
          const yk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.masking,
            Uk = {
              maskAllInputs: null === (Rk = this._instance.config.session_recording) || void 0 === Rk ? void 0 : Rk.maskAllInputs,
              maskTextSelector: null === (jk = this._instance.config.session_recording) || void 0 === jk ? void 0 : jk.maskTextSelector,
              blockSelector: null === (rk = this._instance.config.session_recording) || void 0 === rk ? void 0 : rk.blockSelector,
              maskAllElementAttributes: null === (Yk = this._instance.config.session_recording) || void 0 === Yk ? void 0 : Yk.maskAllElementAttributes
            },
            Ak = null !== (Qk = null == Uk ? void 0 : Uk.maskAllInputs) && void 0 !== Qk ? Qk : null == yk ? void 0 : yk.maskAllInputs,
            Ck = null !== (wk = null == Uk ? void 0 : Uk.maskTextSelector) && void 0 !== wk ? wk : null == yk ? void 0 : yk.maskTextSelector,
            Ek = null !== (Tk = null == Uk ? void 0 : Uk.blockSelector) && void 0 !== Tk ? Tk : null == yk ? void 0 : yk.blockSelector,
            Gk = null !== (ck = null == Uk ? void 0 : Uk.maskAllElementAttributes) && void 0 !== ck ? ck : null == yk ? void 0 : yk.maskAllElementAttributes;
          return CY(Ak) && CY(Ck) && CY(Ek) && CY(Gk) ? void 0 : {
            maskAllInputs: null == Ak || Ak,
            maskTextSelector: Ck,
            blockSelector: Ek,
            maskAllElementAttributes: Gk
          }
        }
        un() {
          var kk;
          if (this.xe) return;
          const Rk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.masking;
          if (LY(Rk)) return;
          const jk = this._instance.config.session_recording,
            rk = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((kk => {
              const rk = null == jk ? void 0 : jk[kk],
                Yk = Rk[kk];
              return !CY(rk) && rk !== Yk
            }));
          0 !== rk.length && (this.xe = !0, jc.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + rk.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == jk ? void 0 : jk.maskAllInputs,
              maskTextSelector: null == jk ? void 0 : jk.maskTextSelector,
              blockSelector: null == jk ? void 0 : jk.blockSelector,
              maskAllElementAttributes: null == jk ? void 0 : jk.maskAllElementAttributes
            },
            project: Rk
          }))
        }
        get cn() {
          var kk;
          return IY(null === (kk = this._instance.config.session_recording.canvasCapture) || void 0 === kk ? void 0 : kk.resolutionScale, .1, 1, oY("canvas recording resolution scale"), 1)
        }
        get dn() {
          var kk, Rk, jk, rk, Yk, Qk, wk;
          const Tk = this._instance.config.session_recording.captureCanvas,
            ck = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.canvasRecording,
            yk = null !== (Rk = null !== (jk = null == Tk ? void 0 : Tk.recordCanvas) && void 0 !== jk ? jk : null == ck ? void 0 : ck.enabled) && void 0 !== Rk && Rk,
            Uk = null !== (rk = null !== (Yk = null == Tk ? void 0 : Tk.canvasFps) && void 0 !== Yk ? Yk : null == ck ? void 0 : ck.fps) && void 0 !== rk ? rk : 4;
          let Ak = null !== (Qk = null !== (wk = null == Tk ? void 0 : Tk.canvasQuality) && void 0 !== wk ? wk : null == ck ? void 0 : ck.quality) && void 0 !== Qk ? Qk : .4;
          if ("string" == typeof Ak) {
            const kk = parseFloat(Ak);
            Ak = isNaN(kk) ? .4 : kk
          }
          return {
            enabled: yk,
            fps: IY(Uk, 0, 12, oY("canvas recording fps"), 4),
            quality: IY(Ak, 0, 1, oY("canvas recording quality"), .4)
          }
        }
        get hn() {
          var kk;
          const Rk = !!(null === (kk = this.ne) || void 0 === kk ? void 0 : kk.consoleLogRecordingEnabled),
            jk = this._instance.config.enable_recording_console_log;
          return null != jk ? jk : Rk
        }
        get dA() {
          var kk, Rk, jk;
          const rk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.networkPayloadCapture,
            Yk = {
              recordHeaders: null === (Rk = this._instance.config.session_recording) || void 0 === Rk ? void 0 : Rk.recordHeaders,
              recordBody: null === (jk = this._instance.config.session_recording) || void 0 === jk ? void 0 : jk.recordBody
            },
            Qk = (null == Yk ? void 0 : Yk.recordHeaders) || (null == rk ? void 0 : rk.recordHeaders),
            wk = (null == Yk ? void 0 : Yk.recordBody) || (null == rk ? void 0 : rk.recordBody),
            Tk = Rc(this._instance.config.capture_performance),
            ck = Rc(null == rk ? void 0 : rk.capturePerformance),
            yk = !!(bY(Tk) ? Tk : ck);
          return Qk || wk || yk ? {
            recordHeaders: Qk,
            recordBody: wk,
            recordPerformance: yk
          } : void 0
        }
        vn() {
          var kk, Rk;
          const jk = [],
            Yk = null === (kk = QY.__PosthogExtensions__) || void 0 === kk || null === (kk = kk.rrwebPlugins) || void 0 === kk ? void 0 : kk.getRecordConsolePlugin;
          Yk && this.hn && jk.push(Yk());
          const Qk = null === (Rk = QY.__PosthogExtensions__) || void 0 === Rk || null === (Rk = Rk.rrwebPlugins) || void 0 === Rk ? void 0 : Rk.getRecordNetworkPlugin;
          if (this.dA && UY(Qk))
            if (!xY.includes(rY.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const kk = UY(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              jk.push(Qk(rk(rk({}, ((kk, Rk, jk) => {
                const Yk = {
                    payloadSizeLimitBytes: kQ.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...kQ.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Rk.payloadHostDenyList || [], ...kQ.payloadHostDenyList]
                  },
                  Qk = !1 !== kk.session_recording.recordHeaders && Rk.recordHeaders,
                  wk = !1 !== kk.session_recording.recordBody && Rk.recordBody,
                  Tk = !1 !== kk.capture_performance && Rk.recordPerformance,
                  ck = (kk => {
                    const Rk = MY(kk);
                    return kk => ((null == kk ? void 0 : kk.requestBody) && (kk.requestBody = wQ(kk.requestBody, kk.requestHeaders, Rk, "Request")), (null == kk ? void 0 : kk.responseBody) && (kk.responseBody = wQ(kk.responseBody, kk.responseHeaders, Rk, "Response")), kk)
                  })(Yk),
                  yk = Rk => {
                    return ck(((kk, Rk, jk) => {
                      var rk;
                      if (null == jk ? void 0 : jk(kk.name)) return;
                      const Yk = JY(kk.name);
                      let Qk = 0 === Rk.indexOf("http") ? null === (rk = JY(Rk)) || void 0 === rk ? void 0 : rk.pathname : Rk;
                      "/" === Qk && (Qk = "");
                      const wk = null == Yk ? void 0 : Yk.pathname.replace(Qk || "", "");
                      return Yk && wk && QQ.some((kk => 0 === wk.indexOf(kk))) ? void 0 : kk
                    })((YQ((rk = Rk).requestHeaders), YQ(rk.responseHeaders), rk), kk.api_host, jk));
                    var rk
                  },
                  Uk = UY(kk.session_recording.maskNetworkRequestFn);
                return Uk && UY(kk.session_recording.maskCapturedNetworkRequestFn) ? ZY.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Uk && (kk.session_recording.maskCapturedNetworkRequestFn = Rk => {
                  const jk = kk.session_recording.maskNetworkRequestFn({
                    url: Rk.name
                  });
                  return !jk && Rk.isInitial ? jk : rk(rk({}, Rk), {}, {
                    name: null == jk ? void 0 : jk.url
                  })
                }), Yk.maskRequestFn = UY(kk.session_recording.maskCapturedNetworkRequestFn) ? Rk => {
                  var jk, rk;
                  const Yk = yk(Rk);
                  if (!Yk) return;
                  const Qk = Yk.isInitial ? {
                      name: "",
                      entryType: Yk.entryType,
                      startTime: Yk.startTime,
                      duration: Yk.duration,
                      endTime: Yk.endTime,
                      timeOrigin: Yk.timeOrigin,
                      timestamp: Yk.timestamp,
                      isInitial: !0
                    } : void 0,
                    wk = null === (jk = (rk = kk.session_recording).maskCapturedNetworkRequestFn) || void 0 === jk ? void 0 : jk.call(rk, Yk);
                  return LY(wk) && Qk ? (cQ.add(Qk), Qk) : null != wk ? wk : void 0
                } : kk => function(kk) {
                  if (!CY(kk)) return kk.requestBody = TQ(kk.requestBody, "Request"), kk.responseBody = TQ(kk.responseBody, "Response"), kk
                }(yk(kk)), rk(rk(rk({}, kQ), Yk), {}, {
                  recordHeaders: Qk,
                  recordBody: wk,
                  recordPerformance: Tk,
                  recordInitialRequests: Tk,
                  streamNetworkBody: !0 === kk.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.dA, kk)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else jc.info("NetworkCapture not started because we are on localhost.");
          return jk
        }
        pn(kk) {
          return this._instance.config.disable_capture_url_hashes ? lY(kk) : kk
        }
        mn(kk) {
          const Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? lY(kk) : this.pn(kk),
            jk = this._instance.config.mask_personal_data_properties ? [...zT, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(kk, Rk) {
            if (!kk || !Rk || !Rk.length) return kk;
            const jk = kk.split("#"),
              rk = jk[1],
              Yk = (jk[0] || "").split("?"),
              Qk = Yk[1],
              wk = Yk[0],
              Tk = (Qk || "").split("&"),
              ck = [];
            for (let Uk = 0; Tk.length > Uk; Uk++) {
              const kk = Tk[Uk].split("=");
              yY(kk) && (Rk.includes(kk[0]) ? ck.push(kk[0] + "=<masked>") : ck.push(Tk[Uk]))
            }
            let yk = wk;
            return null != Qk && (yk += "?" + ck.join("&")), null != rk && (yk += "#" + rk), yk
          }(Rk, jk))
        }
        gn(kk) {
          const Rk = this._instance.config.session_recording;
          if (Rk.maskCapturedNetworkRequestFn) {
            var jk;
            const rk = Rk.maskCapturedNetworkRequestFn({
              name: kk
            });
            return null !== (jk = null == rk ? void 0 : rk.name) && void 0 !== jk ? jk : null == rk ? void 0 : rk.url
          }
          if (Rk.maskNetworkRequestFn) {
            const jk = Rk.maskNetworkRequestFn({
              url: kk
            });
            return null == jk ? void 0 : jk.url
          }
          return kk
        }
        yn(kk) {
          try {
            return kk.rrwebMethod(), !0
          } catch (Rk) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: kk.enqueuedAt || Date.now(),
              attempt: kk.attempt + 1,
              rrwebMethod: kk.rrwebMethod
            }) : jc.warn("could not emit queued rrweb event.", Rk, kk), !1
          }
        }
        Vt(kk, Rk) {
          return this.yn(Yc((() => wc().addCustomEvent(kk, Rk))))
        }
        bn() {
          var kk;
          return this.ae && !0 === (null === (kk = this._instance.config.session_recording) || void 0 === kk ? void 0 : kk.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(kk) {
          if (!this.bn()) return !1;
          try {
            const Rk = wc();
            return !!Rk && (Rk.addCustomEvent("$json_ld", kk), this.bn())
          } catch (kk) {
            return !1
          }
        }
        kn() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Rk;
            return null === (Rk = this._n) || void 0 === Rk ? void 0 : Rk.scan(kk)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !kY) return;
            const kk = new URL(kY.location.href),
              Rk = this.mn(kk.origin + kk.pathname + kk.search);
            this.xn !== Rk && (this.xn = Rk, this.Vt("$url_changed", {
              href: Rk
            }))
          } catch (kk) {}
        }
        Cn() {
          if (this.ce.length) {
            const kk = [...this.ce];
            this.ce = [], kk.forEach((kk => {
              Date.now() - kk.enqueuedAt > 2e3 || this.yn(kk)
            }))
          }
        }
        jt() {
          return this.yn(Yc((() => wc().takeFullSnapshot())))
        }
        get In() {
          var kk, Rk, jk;
          if ((null === (kk = this.re) || void 0 === kk ? void 0 : kk.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var rk;
            const kk = null === (rk = this._instance.config.session_recording) || void 0 === rk ? void 0 : rk.trigger_pending_buffer_interval_millis;
            return DY(kk) && Number.isFinite(kk) && kk >= 1e3 && 36e5 >= kk ? kk : 6e4
          }
          return null !== (Rk = null === (jk = this._instance.config.session_recording) || void 0 === jk ? void 0 : jk.full_snapshot_interval_millis) && void 0 !== Rk ? Rk : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const kk = this.In;
          kk && (this.Tn = setInterval((() => {
            this.jt()
          }), kk))
        }
        Bt(kk) {
          "event" === kk && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var kk;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (kk = this._n) || void 0 === kk || kk.scan(), clearInterval(this.Tn), jc.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var kk;
          this.Y.urlBlocked && (null === (kk = this._n) || void 0 === kk || kk.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), jc.info("recording resumed"))
        }
        $n(kk, Rk) {
          var jk;
          if ("event" === kk && this.Rn(), !this.ue && (null === (jk = this.re) || void 0 === jk ? void 0 : jk.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var rk, Yk;
              const jk = "url" === kk ? VQ : sQ;
              null === (rk = this._instance.persistence) || void 0 === rk || rk.register({
                [jk]: this.sessionId
              }), null === (Yk = this.re) || void 0 === Yk || Yk.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(kk + "_trigger_matched", {
                ["url" === kk ? "matchedUrl" : "matchedEvent"]: Rk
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
          const kk = this._instance.get_property("$session_recording_remote_config");
          if (!kk) return;
          let Rk;
          try {
            Rk = AY(kk) ? kk : JSON.parse(kk)
          } catch (kk) {
            return void jc.warn("persisted remote config for session recording is invalid and will be ignored", kk)
          }
          if (!this.isStarted && !this.Ue) {
            var jk;
            const rk = null !== (jk = Rk.cache_timestamp) && void 0 !== jk ? jk : Date.now();
            if (Date.now() - rk > 36e5) return void jc.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: rk,
              persistedConfig: kk
            })
          }
          return Rk
        }
        On(kk, Rk, jk) {
          this._instance.get_property(kk) && (Rk(), jk())
        }
        start(kk) {
          var Rk, jk;
          const rk = this.ne;
          if (!rk) return void jc.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const kk = !1 !== this.de && !this.we;
            this.Ke(kk ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = kk, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Yk,
            windowId: Qk,
            sessionStartTimestamp: wk
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Yk, this.je = Qk, this._sessionStartTimestamp = wk, this.Ln(), null === (Rk = this._instance.persistence) || void 0 === Rk || Rk.unregister("$debug_first_full_snapshot_timestamp"), (null == rk ? void 0 : rk.endpoint) && (this.oe = null == rk ? void 0 : rk.endpoint), this.re = 2 === (null == rk ? void 0 : rk.version) && (null == rk ? void 0 : rk.triggerGroups) && rk.triggerGroups.length > 0 ? new pT(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new aT(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(rk), null === (jk = this.Wt) || void 0 === jk || jk.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((kk, Rk) => this.$n(kk, Rk))), this.On(JQ, (() => {
            this.overrideSampling()
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(JQ)
          })), this.On(NQ, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(NQ)
          })), this.On(fQ, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(fQ)
          })), this.On(vQ, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(vQ)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (XY(kY, "beforeunload", this.Ze), XY(kY, "pagehide", this.en), XY(kY, "offline", this.nn), XY(kY, "online", this.rn), XY(jY, "visibilitychange", this.sn), !this.De && UY(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && UY(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((kk, Rk, jk) => {
              var rk;
              null === (rk = this.Ne) || void 0 === rk || rk.call(this), this.Ne = void 0, this.qe(kk, Rk, jk)
            }))
          })) : UY(this.Yt.on) || jc.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), LY(this.Le) && (this.Le = this._instance.on("eventCaptured", (kk => {
            try {
              if ("$pageview" === kk.event) {
                const Rk = (null == kk ? void 0 : kk.properties.$current_url) ? this.mn(kk.properties.$current_url) : "";
                if (!Rk) return;
                this.Vt("$pageview", {
                  href: Rk
                })
              }
            } catch (kk) {
              jc.error("Could not add $pageview to rrweb session", kk)
            }
          }))), "active" === this.status && this.qt(kk || "recording_initialized"))
        }
        Fn() {
          var kk, Rk, jk, rk, Yk, Qk;
          null == kY || kY.removeEventListener("beforeunload", this.Ze), null == kY || kY.removeEventListener("pagehide", this.en), null == kY || kY.removeEventListener("offline", this.nn), null == kY || kY.removeEventListener("online", this.rn), null == jY || jY.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (kk = this.Le) || void 0 === kk || kk.call(this), this.Le = void 0, null === (Rk = this.Wt) || void 0 === Rk || Rk.call(this), this.Wt = void 0, null === (jk = this.De) || void 0 === jk || jk.call(this), this.De = void 0, null === (rk = this.Fe) || void 0 === rk || rk.call(this), this.Fe = void 0, null === (Yk = this.Ne) || void 0 === Yk || Yk.call(this), this.Ne = void 0, null === (Qk = this.re) || void 0 === Qk || Qk.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var kk, Rk;
          null === (kk = this.Bn) || void 0 === kk || kk.stop(), this.ce = [], null === (Rk = this._n) || void 0 === Rk || Rk.stop(), this._n = void 0, this.ae = !1;
          try {
            var jk;
            null === (jk = this.se) || void 0 === jk || jk.call(this)
          } catch (kk) {
            jc.warn("could not stop rrweb", kk)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const kk = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            kk === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), jc.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), jc.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), jc.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(kk) {
          this.Ue = !0, this.le = Date.now();
          try {
            var Rk, jk;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Rk = Qc()) || void 0 === Rk || null === (jk = Rk.resetSnapshotCostState) || void 0 === jk || jk.call(Rk), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(kk ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(kk) {
          let {
            preserveLogDedup: Rk = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !CY(kk), this.Hn = kk, CY(kk)) return void(Rk || (this.Vn = void 0));
          if (this.Ue) return;
          const jk = `${this.sessionId}:${kk}`;
          jk !== this.Vn && (this.Vn = jk, jc.info(`holding buffer: ${kk}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: kk = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, kk && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), jc.info("discarded")
        }
        Qn(kk, Rk, jk, rk, Yk) {
          if (-1 === jk) return this.me += 1, void jc.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Qk = {
            $snapshot_bytes: jk,
            $snapshot_data: Rk,
            $session_id: rk,
            $window_id: Yk
          };
          "disabled" !== this.status ? (this.Zn(kk, rk), this.Jn(Qk)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (kk) {
            this.Se || (this.Se = !0, jc.error("could not track full snapshot cost", kk))
          }
        }
        Xn() {
          var kk, Rk;
          const jk = null === (kk = Qc()) || void 0 === kk || null === (Rk = kk.getLastSnapshotCost) || void 0 === Rk ? void 0 : Rk.call(kk);
          jk && jk !== this.Wn && (this.Wn = jk, 500 > jk.durationMs || jc.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(jk.durationMs),
            stylesheetMs: Math.round(jk.stylesheetMs),
            nodeCount: jk.nodeCount,
            cssRuleCount: jk.cssRuleCount,
            nonDeferrableCssRuleCount: jk.nonDeferrableCssRuleCount,
            deferredStylesheetCount: jk.deferredStylesheetCount
          }))
        }
        Zn(kk, Rk) {
          2 !== kk.type ? 3 === kk.type && (CY(this.Te) || this.Te === Rk || this.Re === Rk || (this.Re = Rk, jc.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Rk
          }), this.jt())) : this.Te = Rk
        }
        Yn(kk) {
          kk.counted && kk.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), kk.counted = !1, this.Ae = this.Ae.filter((Rk => Rk !== kk))
        }
        ti(kk, Rk, jk) {
          kk.processed || kk.generation !== this.Oe || (kk.processed = !0, this.Qn(kk.event, Rk, jk, kk.targetSessionId, kk.targetWindowId))
        }
        ei(kk) {
          try {
            let Rk, jk = kk.event;
            if (kk.compressionEnabled) try {
              ({
                event: jk,
                size: Rk
              } = Sc(kk.event))
            } catch (kk) {
              jc.warn("could not process queued compression event - will use uncompressed event", kk)
            }
            CY(Rk) && (Rk = Fw(kk.event));
            try {
              this.ti(kk, jk, Rk)
            } catch (kk) {
              jc.warn("could not capture queued compression event", kk)
            }
          } finally {
            this.Yn(kk)
          }
        }
        Xe() {
          [...this.Ae].forEach((kk => {
            try {
              this.ei(kk)
            } catch (kk) {
              jc.warn("could not drain queued compression event", kk)
            }
          }))
        }
        ni(kk, Rk, jk, rk) {
          var Yk = this;
          const wk = {
            event: kk,
            compressionEnabled: Rk,
            targetSessionId: jk,
            targetWindowId: rk,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(wk), this.$e += 1;
          const Tk = (ck = Qk((function*() {
            try {
              if (wk.processed) return;
              let jk, rk;
              try {
                const Yk = Rk ? Bc(kk) ? yield function(kk) {
                  return qc.apply(this, arguments)
                }(kk): Sc(kk): {
                  event: kk,
                  size: Fw(kk)
                };
                jk = Yk.event, rk = Yk.size
              } catch (Rk) {
                jc.warn("could not process queued compression event - will use uncompressed event", Rk), jk = kk, rk = Fw(kk)
              }
              Yk.ti(wk, jk, rk)
            } finally {
              Yk.Yn(wk)
            }
          })), function() {
            return ck.apply(this, arguments)
          });
          var ck;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Tk) : Tk()
        }
        onRRwebEmit(kk) {
          var Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !kk || !AY(kk)) return;
          if (4 === kk.type) {
            const Rk = this.mn(kk.data.href);
            if (this.xn = Rk, !Rk) return;
            kk.data.href = Rk
          } else this.Sn();
          if (null === (Rk = this.re) || void 0 === Rk || Rk.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((kk, Rk) => this.$n(kk, Rk))), this.Y.urlBlocked && (5 !== (Uk = kk).type || "recording paused" !== Uk.data.tag)) return;
          2 === kk.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Ak = this.Bn) || void 0 === Ak || Ak.reset(), null === (Ck = this._instance.persistence) || void 0 === Ck || Ck.register_once({
            $debug_first_full_snapshot_timestamp: kk.timestamp
          }, void 0));
          const Ek = 2 === kk.type && (null === (jk = this.re) || void 0 === jk ? void 0 : jk.hasPendingTriggers(this.sessionId));
          Ek && this.ii();
          const Gk = this.Bn ? this.Bn.throttleMutations(kk) : kk;
          if (!Gk) return void(!0 === this.de && this.he++);
          const Lk = function(kk) {
              const Rk = kk;
              if (Rk && AY(Rk) && 6 === Rk.type && AY(Rk.data) && "rrweb/console@1" === Rk.data.plugin) {
                Rk.data.payload.payload.length > 10 && (Rk.data.payload.payload = Rk.data.payload.payload.slice(0, 10), Rk.data.payload.payload.push("...[truncated]"));
                const jk = [];
                for (let kk = 0; Rk.data.payload.payload.length > kk; kk++) jk.push(Rk.data.payload.payload[kk] && Rk.data.payload.payload[kk].length > 2e3 ? Rk.data.payload.payload[kk].slice(0, 2e3) + "...[truncated]" : Rk.data.payload.payload[kk]);
                return Rk.data.payload.payload = jk, kk
              }
              return kk
            }(Gk),
            Dk = function(kk) {
              return ac(kk) ? kk.data.payload : null
            }(Lk),
            bk = function(kk) {
              return pc(kk) ? kk.data.payload : null
            }(Lk),
            Bk = function(kk) {
              return Kc(kk) ? kk.data.payload : null
            }(Lk);
          Dk || bk ? (null == Dk ? void 0 : Dk.lastActivityTimestamp) && (Lk.timestamp = Dk.lastActivityTimestamp) : (null == Bk ? void 0 : Bk.sessionId) || this.ri(Lk);
          const Ik = null !== (rk = null !== (Yk = null !== (Qk = null == Dk ? void 0 : Dk.currentSessionId) && void 0 !== Qk ? Qk : null == bk ? void 0 : bk.nextSessionId) && void 0 !== Yk ? Yk : null == Bk ? void 0 : Bk.sessionId) && void 0 !== rk ? rk : this.Xt,
            dk = null !== (wk = null !== (Tk = null !== (ck = null == Dk ? void 0 : Dk.currentWindowId) && void 0 !== ck ? ck : null == bk ? void 0 : bk.nextWindowId) && void 0 !== Tk ? Tk : null == Bk ? void 0 : Bk.windowId) && void 0 !== wk ? wk : this.je;
          if (!0 === this.de && ! function(kk) {
              return Kc(kk) || ac(kk) || pc(kk)
            }(Lk)) return void(function(kk) {
            return 2 === kk.type || 4 === kk.type || 3 === kk.type && 9 !== kk.data.source
          }(Lk) && this.he++);
          2 === Lk.type && (this.he = 0), Bk && (Lk.timestamp = Bk.lastActivityTimestamp + Bk.threshold);
          const lk = this.ae;
          this.ae = !0, Ek ? this.kn(!0) : lk || this.kn();
          const Sk = null === (yk = this._instance.config.session_recording.compress_events) || void 0 === yk || yk;
          if (5 === Lk.type && "$json_ld" === Lk.data.tag) {
            let Rk;
            try {
              Rk = kY ? this.mn(kY.location.href) : void 0
            } catch (kk) {}
            Lk.data.href = Rk
          }
          if (this.$e > 0 || Sk && Bc(Lk)) return void this.ni(Lk, Sk, Ik, dk);
          const {
            event: qk,
            size: nk
          } = Sk ? Sc(Lk) : {
            event: Lk,
            size: Fw(Lk)
          };
          this.Qn(Lk, qk, nk, Ik, dk)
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
          }) : Yw
        }
        log(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var jk;
          null === (jk = this._instance.sessionRecording) || void 0 === jk || jk.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Rk,
                trace: [],
                payload: [JSON.stringify(kk)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var kk;
          null === (kk = this._instance.persistence) || void 0 === kk || kk.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(kk) {
          this.$n(kk), this.Rn()
        }
        oi() {
          try {
            var kk;
            const Rk = null == kY || null === (kk = kY.location) || void 0 === kk ? void 0 : kk.href;
            if (!Rk) return;
            const jk = this.mn(Rk);
            if (!jk) return;
            return new URL(jk).hostname || void 0
          } catch (kk) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((kk => 5 === (null == kk ? void 0 : kk.type) && !ac(kk) && !pc(kk)))
        }
        li() {
          var kk, Rk;
          return null !== (kk = null === (Rk = this.re) || void 0 === Rk ? void 0 : Rk.getPendingTriggerConditions(this.sessionId)) && void 0 !== kk ? kk : []
        }
        ui(kk) {
          if ("buffering" !== kk) return CY(this.ci) || this._instance.register_for_session({
            [WQ]: []
          }), void(this.ci = void 0);
          const Rk = this.li();
          if (0 === Rk.length) return CY(this.ci) || this._instance.register_for_session({
            [WQ]: []
          }), void(this.ci = void 0);
          const jk = Rk.join(", "),
            rk = `${this.sessionId}:${jk}`;
          rk !== this.ci && (this.ci = rk, this._instance.register_for_session({
            [WQ]: Rk
          }), jc.info(`buffering: ${jk}`))
        }
        di() {
          var kk;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.hi) && GT.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, GT.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const kk = GT.Dt(this.an);
          GT.Pt(this.an), AY(kk) && yY(kk.data) && 0 !== kk.data.length && yY(kk.sizes) && kk.sizes.length === kk.data.length && DY(kk.size) && kk.sessionId === this.Xt && kk.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = kk))
        }
        Ye() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Rk;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (kk && this.fi(), this.Rt);
          const jk = this.Rt;
          null === (Rk = this.re) || void 0 === Rk || Rk.ensureSamplingDecision(this.sessionId);
          const Yk = this.Ge(),
            Qk = this.status;
          if (this.ui(Qk), "buffering" === Qk || "paused" === Qk || "disabled" === Qk || Yk) return !kk || "active" !== Qk && "sampled" !== Qk || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== jk) return this.Rt;
          if (jk.data.length > 0) {
            var wk;
            const kk = this.oi();
            Zw(jk).forEach((Rk => {
              try {
                var jk;
                null === (jk = this.Be) || void 0 === jk || jk.trackSize(Rk.sessionId, Rk.size), this.mi(rk(rk(rk(rk({
                  $snapshot_bytes: Rk.size,
                  $snapshot_data: Rk.data,
                  $session_id: Rk.sessionId,
                  $window_id: Rk.windowId,
                  $lib: LT.LIB_NAME,
                  $lib_version: LT.LIB_VERSION,
                  $snapshot_host: kk
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (kk) {
                jc.warn("could not capture snapshot chunk - skipping it", kk)
              }
            })), CY(this.pi) || (GT.Pt(this.an), this.pi = void 0), null === (wk = this.re) || void 0 === wk || wk.onFlushComplete()
          }
          return this.tn()
        }
        Jn(kk) {
          var Rk;
          const jk = 2 + ((null === (Rk = this.Rt) || void 0 === Rk ? void 0 : Rk.data.length) || 0),
            rk = kk.$session_id,
            Yk = this.Rt.sessionId !== rk;
          if (Yk || !0 !== this.de && !this.ge && this.Rt.size + kk.$snapshot_bytes + jk > 943718.4) {
            const Rk = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Rk) return;
            Yk && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = rk, this.Rt.windowId = kk.$window_id
          }
          this.ge && (this.be || this.Rt.size + kk.$snapshot_bytes + jk > 943718.4) ? this.be = !0 : (this.Rt.size += kk.$snapshot_bytes, this.Rt.data.push(kk.$snapshot_data), this.Rt.sizes.push(kk.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(kk) {
          this._instance.capture("$snapshot", kk, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var kk, Rk;
          const jk = null === (kk = this.Rt) || void 0 === kk ? void 0 : kk.data[(null === (Rk = this.Rt) || void 0 === Rk ? void 0 : Rk.data.length) - 1];
          return jk ? jk.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let kk = -1;
          for (let Rk = this.Rt.data.length - 1; Rk >= 0; Rk--)
            if (4 === this.Rt.data[Rk].type) {
              kk = Rk;
              break
            } return 0 > kk ? this.tn() : (this.Rt.data = this.Rt.data.slice(kk), this.Rt.sizes = this.Rt.sizes.slice(kk), this.Rt.size = this.Rt.sizes.reduce(((kk, Rk) => kk + Rk), 0), this.Rt)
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
        qt(kk, Rk) {
          this._instance.register_for_session({
            [rw]: kk
          }), jc.info(kk.replace("_", " "), Rk), "session_id_changed" !== kk && this.Vt("$recording_started", rk({
            reason: kk
          }, Rk))
        }
        gi(kk) {
          var Rk;
          return 3 === kk.type && -1 !== rc.indexOf(null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.source)
        }
        ri(kk) {
          const Rk = this.gi(kk);
          Rk || !0 === this.de || kk.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: kk.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: jk,
            sessionId: rk
          } = this.Yt.checkAndGetSessionAndWindowId(!Rk, kk.timestamp);
          let Yk = !1;
          if (Rk && (this.le = kk.timestamp, this.de)) {
            const Rk = "unknown" === this.de;
            this.de = !1, Rk || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: kk.type
            }), Yk = !0)
          }
          const Qk = this.Xt !== rk,
            wk = this.je !== jk;
          if (this.je = jk, this.Xt = rk, Qk || wk) {
            const kk = Qk && !1 !== this.de;
            kk && (this.de = "unknown"), this.He(kk)
          } else if (Rk && this.Rn(), Yk) {
            var Tk;
            const kk = ["sampled", "active"].includes(this.status) || (null === (Tk = this.re) || void 0 === Tk ? void 0 : Tk.hasPendingTriggers(this.sessionId));
            this.he > 0 && kk && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var kk;
          null === (kk = this.re) || void 0 === kk || kk.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var kk;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (kk = this.Be) || void 0 === kk ? void 0 : kk.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Rw]: this.yi,
            [jw]: this._e
          }
        }
        get yi() {
          var kk, Rk, jk;
          return !!this.se && (null === (kk = null === (Rk = wc()) || void 0 === Rk || null === (jk = Rk.isRecording) || void 0 === jk ? void 0 : jk.call(Rk)) || void 0 === kk || kk)
        }
        Dn() {
          var kk;
          if (this.se) return;
          this._e = !0;
          const Rk = {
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
            jk = this._instance.config.session_recording;
          for (const [Uk, Ak] of Object.entries(jk || {}))
            if (Uk in Rk)
              if ("maskInputOptions" === Uk) Rk.maskInputOptions = rk({
                password: !0
              }, Ak);
              else if ("sampling" === Uk) {
            const kk = null != Ak ? Ak : {},
              jk = {};
            CY(kk.mousemove) || (jk.mousemove = kk.mousemove), CY(kk.mouseInteraction) || (jk.mouseInteraction = kk.mouseInteraction), Rk.sampling = jk
          } else Rk[Uk] = Ak;
          var Yk, Qk, wk, Tk;
          !0 === (null == jk ? void 0 : jk.captureJsonLd) && !0 !== Rk.slimDOMOptions && "all" !== Rk.slimDOMOptions && (Rk.slimDOMOptions = rk(rk({}, Rk.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Rk.recordCanvas = !0, Rk.sampling = rk(rk({}, Rk.sampling), {}, {
            canvas: this.dn.fps
          }), Rk.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Rk.canvasResolutionScale = this.cn, Rk.canvasMasking = {
            configured: () => {
              var kk;
              return UY(null === (kk = this._instance.config.session_recording) || void 0 === kk || null === (kk = kk.canvasCapture) || void 0 === kk ? void 0 : kk.maskRegionsFn)
            },
            regionsFn: kk => {
              var Rk;
              const jk = null === (Rk = this._instance.config.session_recording) || void 0 === Rk || null === (Rk = Rk.canvasCapture) || void 0 === Rk ? void 0 : Rk.maskRegionsFn;
              if (UY(jk)) try {
                var rk;
                return null !== (rk = jk(kk)) && void 0 !== rk ? rk : null
              } catch (kk) {
                return this.Ie || (this.Ie = !0, jc.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", kk)), null
              }
            }
          }), this.ln && (Rk.maskAllInputs = null === (Yk = this.ln.maskAllInputs) || void 0 === Yk || Yk, Rk.maskTextSelector = null !== (Qk = this.ln.maskTextSelector) && void 0 !== Qk ? Qk : void 0, Rk.blockSelector = null !== (wk = this.ln.blockSelector) && void 0 !== wk ? wk : void 0, Rk.maskAllElementAttributes = null !== (Tk = this.ln.maskAllElementAttributes) && void 0 !== Tk && Tk), Rk.maskAllElementAttributes && Rk.maskAttributeFn && (Rk.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, jc.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const ck = wc();
          if (!ck) return void jc.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (kk = this.Bn) && void 0 !== kk ? kk : new CT(ck, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (kk, Rk) => {
              const jk = `Too many mutations on node '${kk}'. Rate limiting. This could be due to SVG animations or something similar`;
              jc.info(jk, {
                node: Rk
              }), this.log("[SessionRecording] " + jk, "warn")
            },
            onDroppedAttributeMutations: kk => this.fe += kk,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: kk => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += kk
            },
            requestFullSnapshot: () => this.jt()
          });
          const yk = this.vn();
          if (this.se = ck(rk(rk({
              emit: kk => {
                this.onRRwebEmit(kk)
              },
              plugins: yk,
              errorHandler: (kk, Rk) => "rrweb" === Rk && (this.Me || (this.Me = !0, jc.error("rrweb internal error - recording will continue but may be incomplete", kk)), !0)
            }, Rk), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void jc.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == jk ? void 0 : jk.captureJsonLd) && jY && (null == kY ? void 0 : kY.MutationObserver) && !this._n && (this._n = function(kk, Rk, jk) {
            const rk = new WeakMap,
              Yk = jk.getCaptureState || (() => !0);
            let Qk = FT;
            const wk = function(kk, Rk) {
                const jk = Rk.attributeFilter;
                return Rk.maskAllElementAttributes || Rk.maskAttributeFn || (null == jk ? void 0 : jk.length) && !jk.includes("id") ? oT : jk => {
                  const rk = kk.getElementById(jk);
                  return !!rk && "SCRIPT" !== rk.nodeName && (!Rk.isRecordedElement || Rk.isRecordedElement(rk)) && !MT(rk, Rk.blockClass, Rk.blockSelector)
                }
              }(kk, jk),
              Tk = Rk => {
                try {
                  const Tk = Yk();
                  if (!Qk || !1 === Tk || !Rk.isConnected || Rk.ownerDocument !== kk || function(kk, Rk) {
                      return MT(kk, Rk.blockClass, Rk.blockSelector) || MT(kk, Rk.maskTextClass, Rk.maskTextSelector)
                    }(Rk, jk)) return;
                  const ck = function(kk) {
                    let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT,
                      jk = arguments.length > 2 ? arguments[2] : void 0;
                    if (!kk || kk.length > FT) return null;
                    try {
                      const rk = JSON.parse(kk),
                        Yk = {
                          maskUrl: jk,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Qk = yY(rk) ? rk.map((kk => eT(kk, Rk, Yk))) : eT(rk, Rk, Yk);
                      if (Yk.exceeded || GY(Qk) || yY(Qk) && (!Qk.length || Qk.some(GY))) return null;
                      const wk = JSON.stringify(Qk);
                      return wk.length > 2e4 ? null : [Qk, wk]
                    } catch (kk) {
                      return null
                    }
                  }(Rk.text, wk, jk.maskUrl);
                  if (!ck) return void rk.delete(Rk);
                  const [yk, Uk] = ck;
                  if (GY(Tk)) return void rk.set(Rk, Uk);
                  if (rk.get(Rk) !== Uk) {
                    if (Uk.length > Qk) return void(Qk = 0);
                    jk.emit(yk) && (rk.set(Rk, Uk), Qk -= Uk.length)
                  }
                } catch (kk) {
                  return
                }
              };
            try {
              const jk = new Rk((kk => {
                try {
                  if (!Qk || !1 === Yk()) return;
                  const Rk = kk => {
                    for (const Rk of kc(kk)) Tk(Rk)
                  };
                  for (const jk of kk)
                    if ("childList" === jk.type) WT(jk.target) && Tk(jk.target), jk.addedNodes.forEach(Rk);
                    else if ("characterData" === jk.type) {
                    const kk = jk.target.parentNode;
                    kk && WT(kk) && Tk(kk)
                  } else "attributes" === jk.type && WT(jk.target) && Tk(jk.target)
                } catch (kk) {
                  return
                }
              }));
              return jk.observe(kk, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Rk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Qk && !1 !== Yk() && kc(kk.documentElement).forEach((kk => {
                    Rk && rk.delete(kk), Tk(kk)
                  }))
                },
                stop: () => jk.disconnect()
              }
            } catch (kk) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(jY, kY.MutationObserver, {
            maskUrl: kk => this.mn(kk),
            attributeFilter: Rk.attributeFilter,
            blockClass: Rk.blockClass,
            blockSelector: Rk.blockSelector,
            isRecordedElement: kk => ck.mirror.getId(kk) > 0,
            maskAllElementAttributes: Rk.maskAllElementAttributes,
            maskAttributeFn: Rk.maskAttributeFn,
            maskTextClass: Rk.maskTextClass,
            maskTextSelector: Rk.maskTextSelector,
            getCaptureState: () => {
              var kk;
              return !0 !== (null === (kk = this._instance.config.session_recording) || void 0 === kk ? void 0 : kk.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: kk => this.wn(kk)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = bY(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Rk,
            activePlugins: yk.map((kk => null == kk ? void 0 : kk.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(kk, Rk) {
          return this.Vt(kk, Rk)
        }
      };
      QY.__PosthogExtensions__ = QY.__PosthogExtensions__ || {}, QY.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: kk => ({
          name: "rrweb/console@1",
          observer: Mr,
          options: kk
        }),
        getRecordNetworkPlugin: kk => ({
          name: "rrweb/network@1",
          observer: xQ,
          options: kk
        })
      }, QY.__PosthogExtensions__.rrweb = {
        record: xr,
        version: "v2",
        wasMaxDepthReached: () => jj,
        resetMaxDepthState() {
          jj = !1, Rj = !1
        },
        getLastSnapshotCost: () => fk,
        getMutationCost: () => rk({}, Pk),
        getDeferredStylesheetStats: () => rk({}, mk),
        getDiscardedDurationSamples: () => Hk,
        getObserverInitFailures: () => ej.size ? Array.from(ej) : void 0,
        resetSnapshotCostState() {
          xk = 0, Jk = 0, Nk = 0, Fk = 0, Hk = 0, vk = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, fk = null, ik = null, Vk = [], sk = 0, uk = 0, Pk = {
            slowestBatchMs: 0
          }, mk = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, QY.__PosthogExtensions__.initSessionRecording = (kk, Rk) => new zc(kk, Rk)
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);