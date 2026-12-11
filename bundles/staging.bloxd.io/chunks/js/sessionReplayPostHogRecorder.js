export const id = 70;
export const ids = [70];
export const modules = {
  41136: () => {
    ! function() {
      function xx(Ex) {
        return (xx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        })(Ex)
      }

      function Ex(Ex, Hx, Kx) {
        return (Hx = function(Ex) {
          var Hx = function(Ex) {
            if ("object" != xx(Ex) || !Ex) return Ex;
            var Hx = Ex[Symbol.toPrimitive];
            if (void 0 !== Hx) {
              var Kx = Hx.call(Ex, "string");
              if ("object" != xx(Kx)) return Kx;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Ex)
          }(Ex);
          return "symbol" == xx(Hx) ? Hx : Hx + ""
        }(Hx)) in Ex ? Object.defineProperty(Ex, Hx, {
          value: Kx,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Ex[Hx] = Kx, Ex
      }

      function Hx(xx, Ex) {
        var Hx = Object.keys(xx);
        if (Object.getOwnPropertySymbols) {
          var Kx = Object.getOwnPropertySymbols(xx);
          Ex && (Kx = Kx.filter((function(Ex) {
            return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
          }))), Hx.push.apply(Hx, Kx)
        }
        return Hx
      }

      function Kx(xx) {
        for (var Kx = 1; arguments.length > Kx; Kx++) {
          var rx = null != arguments[Kx] ? arguments[Kx] : {};
          Kx % 2 ? Hx(Object(rx), !0).forEach((function(Hx) {
            Ex(xx, Hx, rx[Hx])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(rx)) : Hx(Object(rx)).forEach((function(Ex) {
            Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(rx, Ex))
          }))
        }
        return xx
      }

      function rx(xx, Ex, Hx, Kx, rx, vx, Bx) {
        try {
          var ox = xx[vx](Bx),
            fx = ox.value
        } catch (xx) {
          return void Hx(xx)
        }
        ox.done ? Ex(fx) : Promise.resolve(fx).then(Kx, rx)
      }

      function vx(xx) {
        return function() {
          var Ex = this,
            Hx = arguments;
          return new Promise((function(Kx, vx) {
            var Bx = xx.apply(Ex, Hx);

            function ox(xx) {
              rx(Bx, Kx, vx, ox, fx, "next", xx)
            }

            function fx(xx) {
              rx(Bx, Kx, vx, ox, fx, "throw", xx)
            }
            ox(void 0)
          }))
        }
      }
      const Bx = ["type"];
      var ox = function(xx) {
          return xx[xx.DomContentLoaded = 0] = "DomContentLoaded", xx[xx.Load = 1] = "Load", xx[xx.FullSnapshot = 2] = "FullSnapshot", xx[xx.IncrementalSnapshot = 3] = "IncrementalSnapshot", xx[xx.Meta = 4] = "Meta", xx[xx.Custom = 5] = "Custom", xx[xx.Plugin = 6] = "Plugin", xx
        }({}),
        fx = function(xx) {
          return xx[xx.Mutation = 0] = "Mutation", xx[xx.MouseMove = 1] = "MouseMove", xx[xx.MouseInteraction = 2] = "MouseInteraction", xx[xx.Scroll = 3] = "Scroll", xx[xx.ViewportResize = 4] = "ViewportResize", xx[xx.Input = 5] = "Input", xx[xx.TouchMove = 6] = "TouchMove", xx[xx.MediaInteraction = 7] = "MediaInteraction", xx[xx.StyleSheetRule = 8] = "StyleSheetRule", xx[xx.CanvasMutation = 9] = "CanvasMutation", xx[xx.Font = 10] = "Font", xx[xx.Log = 11] = "Log", xx[xx.Drag = 12] = "Drag", xx[xx.StyleDeclaration = 13] = "StyleDeclaration", xx[xx.Selection = 14] = "Selection", xx[xx.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", xx[xx.CustomElement = 16] = "CustomElement", xx
        }({}),
        cx = function(xx) {
          return xx[xx.MouseUp = 0] = "MouseUp", xx[xx.MouseDown = 1] = "MouseDown", xx[xx.Click = 2] = "Click", xx[xx.ContextMenu = 3] = "ContextMenu", xx[xx.DblClick = 4] = "DblClick", xx[xx.Focus = 5] = "Focus", xx[xx.Blur = 6] = "Blur", xx[xx.TouchStart = 7] = "TouchStart", xx[xx.TouchMove_Departed = 8] = "TouchMove_Departed", xx[xx.TouchEnd = 9] = "TouchEnd", xx[xx.TouchCancel = 10] = "TouchCancel", xx
        }({}),
        Tx = function(xx) {
          return xx[xx.Mouse = 0] = "Mouse", xx[xx.Pen = 1] = "Pen", xx[xx.Touch = 2] = "Touch", xx
        }({}),
        px = function(xx) {
          return xx[xx["2D"] = 0] = "2D", xx[xx.WebGL = 1] = "WebGL", xx[xx.WebGL2 = 2] = "WebGL2", xx
        }({}),
        hx = function(xx) {
          return xx[xx.Play = 0] = "Play", xx[xx.Pause = 1] = "Pause", xx[xx.Seeked = 2] = "Seeked", xx[xx.VolumeChange = 3] = "VolumeChange", xx[xx.RateChange = 4] = "RateChange", xx
        }({}),
        Px = function(xx) {
          return xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx
        }({});

      function Zx(xx, Ex) {
        return -1 !== xx.indexOf(Ex)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var jx = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${jx.source}`, "i"), new RegExp(jx.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Yx = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Sx = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        dx = {};

      function Gx(xx) {
        if (dx[xx]) return dx[xx];
        const Ex = function(xx) {
            var Ex, Hx;
            const Kx = null === (Ex = globalThis) || void 0 === Ex || null === (Ex = Ex.Zone) || void 0 === Ex || null === (Hx = Ex.__symbol__) || void 0 === Hx ? void 0 : Hx.call(Ex, xx);
            return Kx && globalThis[Kx] ? globalThis[Kx] : void 0
          }(xx) || globalThis[xx],
          Hx = Ex.prototype,
          Kx = xx in Yx ? Yx[xx] : void 0,
          rx = Boolean(Kx && Kx.every((xx => {
            var Ex;
            return Boolean(null === (Ex = Object.getOwnPropertyDescriptor(Hx, xx)) || void 0 === Ex || null === (Ex = Ex.get) || void 0 === Ex ? void 0 : Ex.toString().includes("[native code]"))
          }))),
          vx = xx in Sx ? Sx[xx] : void 0,
          Bx = Boolean(vx && vx.every((xx => {
            var Ex;
            return "function" == typeof Hx[xx] && (null === (Ex = Hx[xx]) || void 0 === Ex ? void 0 : Ex.toString().includes("[native code]"))
          })));
        if (rx && Bx) return dx[xx] = Ex.prototype, Ex.prototype;
        const ox = document.createElement("iframe");
        ox.style.display = "none";
        let fx = !1;
        try {
          document.body.appendChild(ox);
          const Kx = ox.contentWindow;
          if (!Kx) return Ex.prototype;
          const rx = Kx[xx].prototype;
          return rx ? (Zx(cx = navigator.userAgent, "AppleWebKit") && !Zx(cx, "Chrome") && (ox.classList.add("rr-block", "ph-no-capture"), ox.setAttribute("__rrwebUntaintedPrototype", xx), fx = !0), dx[xx] = rx) : Hx
        } catch (xx) {
          return Hx
        } finally {
          !fx && ox.parentNode && document.body.removeChild(ox)
        }
        var cx
      }
      var ux = Object.create(null);

      function ax(xx, Ex, Hx) {
        var Kx;
        const rx = ux[xx],
          vx = rx[Hx];
        if (vx) return vx.call(Ex);
        const Bx = Gx(xx),
          ox = null === (Kx = Object.getOwnPropertyDescriptor(Bx, Hx)) || void 0 === Kx ? void 0 : Kx.get;
        return ox ? (rx[Hx] = ox, ox.call(Ex)) : Ex[Hx]
      }
      ux.Node = Object.create(null), ux.ShadowRoot = Object.create(null), ux.MutationObserver = Object.create(null), ux.Element = Object.create(null);
      var Rx, tx = {};

      function Ax(xx, Ex, Hx) {
        const Kx = `${xx}.${String(Hx)}`;
        if (tx[Kx]) return tx[Kx].bind(Ex);
        const rx = Gx(xx)[Hx];
        return "function" != typeof rx ? Ex[Hx] : (tx[Kx] = rx, rx.bind(Ex))
      }

      function bx() {
        return Gx("MutationObserver").constructor
      }

      function Qx(xx, Ex, Hx) {
        try {
          if (!(Ex in xx)) return () => {};
          const Kx = xx[Ex],
            rx = {
              next: Kx
            },
            vx = Hx((function() {
              for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
              return rx.next.apply(this, Ex)
            }));
          return "function" == typeof vx && (vx.prototype = vx.prototype || {}, Object.defineProperties(vx, {
            __rrweb_original__: {
              enumerable: !1,
              value: Kx
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: rx
            }
          })), xx[Ex] = vx, () => {
            if (xx[Ex] === vx) return void(xx[Ex] = rx.next);
            const Hx = xx => {
              var Ex;
              return "function" == typeof xx ? null !== (Ex = xx.__rrweb_layer__) && void 0 !== Ex ? Ex : xx.__posthog_layer__ : void 0
            };
            let Kx = xx[Ex],
              Bx = Hx(Kx);
            for (; Bx;) {
              if (Bx.next === vx) return void(Bx.next = rx.next);
              Kx = Bx.next, Bx = Hx(Kx)
            }
          }
        } catch (xx) {
          return () => {}
        }
      }
      var nx = {
        childNodes: xx => ax("Node", xx, "childNodes"),
        parentNode: xx => ax("Node", xx, "parentNode"),
        parentElement: xx => ax("Node", xx, "parentElement"),
        textContent: xx => ax("Node", xx, "textContent"),
        isConnected(xx) {
          if (void 0 === Rx) {
            var Ex;
            const xx = null === (Ex = Object.getOwnPropertyDescriptor(Gx("Node"), "isConnected")) || void 0 === Ex ? void 0 : Ex.get;
            Rx = (null == xx ? void 0 : xx.toString().includes("[native code]")) ? xx : null
          }
          return null == Rx ? void 0 : Rx.call(xx)
        },
        contains: (xx, Ex) => Ax("Node", xx, "contains")(Ex),
        getRootNode: xx => Ax("Node", xx, "getRootNode")(),
        host: xx => xx && "host" in xx ? ax("ShadowRoot", xx, "host") : null,
        styleSheets: xx => xx.styleSheets,
        shadowRoot: xx => xx && "shadowRoot" in xx ? ax("Element", xx, "shadowRoot") : null,
        querySelector: (xx, Ex) => Ax("Element", xx, "querySelector")(Ex),
        querySelectorAll: (xx, Ex) => Ax("Element", xx, "querySelectorAll")(Ex),
        mutationObserver: bx,
        patch: Qx
      };

      function wx() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (xx) {}
        return Date.now()
      }
      var Dx = 0,
        Fx = 0;

      function Xx() {
        Dx += 1
      }

      function qx() {
        return Dx
      }

      function gx(xx, Ex) {
        return (Ex !== Dx || xx > 6e4) && (Fx += 1, !0)
      }
      var Vx = 0,
        Ix = 0,
        lx = 0,
        yx = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Ux = null,
        kx = null,
        Mx = [],
        Jx = 0,
        ex = 0,
        mx = {
          slowestBatchMs: 0
        },
        Lx = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Ox(xx) {
        var Ex;
        (Vx += 1) > 1 || (yx = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Mx = [], Jx = 0, kx = (Ex = xx) && Ex > 0 ? Ex : null, Ix = wx(), lx = Dx)
      }

      function Wx() {
        return 0 === Vx ? Ux || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Vx -= 1) > 0 ? yx : (yx.durationMs = wx() - Ix, yx.deferredStylesheetCount = Jx, Lx.deferredCount += Jx, kx = null, gx(yx.durationMs, lx) ? yx : Ux = yx)
      }

      function ix(xx, Ex, Hx) {
        let Kx = xx.length;
        if (Hx >= 32) return Kx;
        for (let rx = 0; xx.length > rx; rx++) {
          const vx = xx[rx];
          try {
            const xx = vx.cssRules;
            if (xx && xx.length) Kx += ix(xx, Ex, Hx + 1);
            else if (Ex && vx.styleSheet) {
              const xx = vx.styleSheet;
              if (!Ex.has(xx)) {
                Ex.add(xx);
                const rx = xx.rules || xx.cssRules;
                rx && (Kx += ix(rx, Ex, Hx + 1))
              }
            }
          } catch (xx) {}
        }
        return Kx
      }

      function zx(xx) {
        if (0 === Vx) return;
        const Ex = ix(xx, null, 0);
        yx.cssRuleCount += Ex, ex > 0 && (yx.nonDeferrableCssRuleCount += Ex)
      }

      function Nx(xx) {
        ex += 1;
        try {
          return xx()
        } finally {
          ex -= 1
        }
      }

      function Cx(xx) {
        Vx > 0 && (yx.stylesheetMs += xx)
      }

      function sx(xx) {
        if (0 === Vx || null === kx) return !1;
        const Ex = yx.cssRuleCount - yx.nonDeferrableCssRuleCount;
        return Ex >= kx || Ex + function(xx) {
          try {
            const Ex = xx && (xx.rules || xx.cssRules);
            if (!Ex) return 0;
            const Hx = new WeakSet;
            return Hx.add(xx), ix(Ex, Hx, 0)
          } catch (xx) {
            return 0
          }
        }(xx) > kx
      }

      function xE() {
        const xx = Mx;
        return Mx = [], xx
      }

      function EE() {
        Lx.failedCount += 1
      }

      function HE(xx) {
        xx > 0 && (Lx.abandonedCount += xx)
      }

      function KE(xx) {
        return KE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        }, KE(xx)
      }

      function rE(xx, Ex, Hx) {
        return (Ex = function(xx) {
          var Ex = function(xx) {
            if ("object" != KE(xx) || !xx) return xx;
            var Ex = xx[Symbol.toPrimitive];
            if (void 0 !== Ex) {
              var Hx = Ex.call(xx, "string");
              if ("object" != KE(Hx)) return Hx;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(xx)
          }(xx);
          return "symbol" == KE(Ex) ? Ex : Ex + ""
        }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
          value: Hx,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : xx[Ex] = Hx, xx
      }

      function vE(xx) {
        return xx.nodeType === xx.ELEMENT_NODE
      }

      function BE(xx) {
        const Ex = xx && "host" in xx && "mode" in xx && nx.host(xx) || null;
        return Boolean(Ex && "shadowRoot" in Ex && nx.shadowRoot(Ex) === xx)
      }

      function oE(xx) {
        return "[object ShadowRoot]" === {}.toString.call(xx)
      }

      function fE(xx) {
        return xx.includes(" background-clip: text;") && !xx.includes(" -webkit-background-clip: text;") && (xx = xx.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), xx
      }

      function cE(xx) {
        const {
          cssText: Ex
        } = xx;
        if (3 > Ex.split('"').length) return Ex;
        const Hx = ["@import", `url(${JSON.stringify(xx.href)})`];
        return "" === xx.layerName ? Hx.push("layer") : xx.layerName && Hx.push(`layer(${xx.layerName})`), xx.supportsText && Hx.push(`supports(${xx.supportsText})`), xx.media.length && Hx.push(xx.media.mediaText), Hx.join(" ") + ";"
      }
      var TE = 0;

      function pE(xx) {
        const Ex = 0 === TE,
          Hx = Ex ? wx() : 0;
        TE += 1;
        try {
          const Ex = xx.rules || xx.cssRules;
          if (!Ex) return null;
          zx(Ex);
          let Hx = xx.href;
          return !Hx && xx.ownerNode && (Hx = xx.ownerNode.baseURI), fE(Array.from(Ex, (xx => hE(xx, Hx))).join(""))
        } catch (xx) {
          return null
        } finally {
          TE -= 1, Ex && Cx(wx() - Hx)
        }
      }

      function hE(xx, Ex) {
        if (ZE(xx)) {
          let Ex;
          try {
            Ex = pE(xx.styleSheet) || cE(xx)
          } catch (Hx) {
            Ex = xx.cssText
          }
          try {
            var Hx;
            if (Ex && (null === (Hx = xx.styleSheet) || void 0 === Hx ? void 0 : Hx.href)) return DE(Ex, xx.styleSheet.href)
          } catch (xx) {}
          return Ex
        } {
          let Hx = xx.cssText;
          return jE(xx) && xx.selectorText.includes(":") && (Hx = PE(Hx)), Ex ? DE(Hx, Ex) : Hx
        }
      }

      function PE(xx) {
        return xx.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function ZE(xx) {
        return "styleSheet" in xx
      }

      function jE(xx) {
        return "selectorText" in xx
      }
      var YE = /^-?[A-Za-z_][\w-]*$/,
        SE = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var dE = class {
        constructor() {
          rE(this, "idNodeMap", new Map), rE(this, "nodeMetaMap", new WeakMap)
        }
        getId(xx) {
          var Ex, Hx;
          return xx && null !== (Ex = null === (Hx = this.getMeta(xx)) || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Ex ? Ex : -1
        }
        HJ(xx) {
          return this.idNodeMap.get(xx) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(xx) {
          return this.nodeMetaMap.get(xx) || null
        }
        removeNodeFromMap(xx) {
          const Ex = this.getId(xx);
          if (this.idNodeMap.delete(Ex), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx))), vE(xx)) {
            const Ex = nx.shadowRoot(xx);
            Ex && this.removeNodeFromMap(Ex), "IFRAME" === xx.nodeName && xx.contentDocument && this.removeNodeFromMap(xx.contentDocument)
          }
        }
        has(xx) {
          return this.idNodeMap.has(xx)
        }
        hasNode(xx) {
          return this.nodeMetaMap.has(xx)
        }
        add(xx, Ex) {
          this.idNodeMap.set(Ex.id, xx), this.nodeMetaMap.set(xx, Ex)
        }
        replace(xx, Ex) {
          const Hx = this.HJ(xx);
          if (Hx) {
            const xx = this.nodeMetaMap.get(Hx);
            xx && this.nodeMetaMap.set(Ex, xx)
          }
          this.idNodeMap.set(xx, Ex)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function GE(xx) {
        let {
          element: Ex,
          maskInputOptions: Hx,
          tagName: Kx,
          type: rx,
          value: vx,
          maskInputFn: Bx
        } = xx, ox = vx || "";
        const fx = rx && uE(rx);
        return (Hx[Kx.toLowerCase()] || fx && Hx[fx]) && (ox = Bx ? Bx(ox, Ex) : "*".repeat(ox.length)), ox
      }

      function uE(xx) {
        return xx.toLowerCase()
      }
      var aE = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function RE(xx) {
        let {
          element: Ex,
          name: Hx,
          value: Kx,
          maskAllElementAttributes: rx,
          maskAttributeFn: vx,
          isGenerated: Bx = !1
        } = xx;
        return Kx ? rx ? Bx && aE.has(uE(Hx)) ? Kx : "*".repeat(Kx.length) : vx ? vx(Hx, Kx, Ex) : Kx : Kx
      }
      var tE = "__rrweb_original__";

      function AE(xx) {
        try {
          const Ex = xx.type;
          return xx.hasAttribute("data-rr-is-password") ? "password" : Ex ? uE(Ex) : null
        } catch (xx) {
          return null
        }
      }
      var bE = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        QE = /^(?:[a-z+]+:)?\/\//i,
        nE = /^www\..*/i,
        wE = /^(data:)([^,]*),(.*)/i;

      function DE(xx, Ex) {
        return (xx || "").replace(bE, ((xx, Hx, Kx, rx, vx, Bx) => {
          const ox = Kx || vx || Bx,
            fx = Hx || rx || "";
          if (!ox) return xx;
          if (QE.test(ox) || nE.test(ox)) return `url(${fx}${ox}${fx})`;
          if (wE.test(ox)) return `url(${fx}${ox}${fx})`;
          if ("/" === ox[0]) return `url(${fx}${function(xx){let Ex="";return Ex=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],Ex=Ex.split("?")[0],Ex}(Ex)+ox}${fx})`;
          const cx = Ex.split("/"),
            Tx = ox.split("/");
          cx.pop();
          for (const Ex of Tx) "." !== Ex && (".." === Ex ? cx.pop() : cx.push(Ex));
          return `url(${fx}${cx.join("/")}${fx})`
        }))
      }
      var FE, XE, qE = new Map,
        gE = 1,
        VE = new RegExp("[^a-z0-9-_:]");

      function IE() {
        return gE++
      }
      var lE = !1,
        yE = /^[^ \t\n\r\u000c]+/,
        UE = /^[, \t\n\r\u000c]+/,
        kE = new WeakMap;

      function ME(xx, Ex) {
        return Ex && "" !== Ex.trim() ? JE(xx, Ex) : Ex
      }

      function JE(xx, Ex) {
        let Hx = kE.get(xx);
        if (Hx || (Hx = xx.createElement("a"), kE.set(xx, Hx)), Ex) {
          if (Ex.startsWith("blob:") || Ex.startsWith("data:")) return Ex
        } else Ex = "";
        return Hx.setAttribute("href", Ex), Hx.href
      }

      function eE(xx, Ex) {
        return (null == Ex ? void 0 : Ex.maxBase64ImageLength) ? function(xx, Ex) {
          return Ex && xx.length > Ex ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : xx
        }(xx, Ex.maxBase64ImageLength) : xx
      }

      function mE(xx, Ex, Hx, Kx, rx, vx) {
        if (!Kx) return Kx;
        if ("src" === Hx || "href" === Hx && ("use" !== Ex || "#" !== Kx[0])) {
          if ("link" === Ex && rx) {
            var Bx;
            const xx = null === (Bx = rx.sheet) || void 0 === Bx ? void 0 : Bx.href;
            if (xx) return xx
          }
          const Hx = ME(xx, Kx);
          if (Hx.startsWith("data:")) {
            if ("img" === Ex && rx) {
              let xx = Hx;
              return ((null == vx ? void 0 : vx.type) || void 0 !== (null == vx ? void 0 : vx.quality)) && (xx = function(xx, Ex, Hx, Kx) {
                if (1e5 > Ex.length) return Ex;
                if (!xx.complete || 0 === xx.naturalWidth) return Ex;
                if (xx.naturalWidth > 4096 || xx.naturalHeight > 4096) return Ex;
                const rx = qE.get(Ex);
                if (rx && rx.type === Hx && rx.quality === Kx) return rx.result;
                try {
                  const rx = document.createElement("canvas");
                  rx.width = xx.naturalWidth, rx.height = xx.naturalHeight;
                  const vx = rx.getContext("2d");
                  if (!vx) return Ex;
                  vx.drawImage(xx, 0, 0);
                  const Bx = rx.toDataURL(Hx || "image/webp", null != Kx ? Kx : .4),
                    ox = Ex.length > Bx.length ? Bx : Ex;
                  if (qE.size >= 10) {
                    const xx = qE.keys().next().value;
                    void 0 !== xx && qE.delete(xx)
                  }
                  return qE.set(Ex, {
                    type: Hx,
                    quality: Kx,
                    result: ox
                  }), ox
                } catch (xx) {
                  return Ex
                }
              }(rx, Hx, vx.type, vx.quality)), eE(xx, vx)
            }
            if ("image" === Ex) return eE(Hx, vx)
          }
          return Hx
        }
        if ("xlink:href" === Hx && "#" !== Kx[0]) {
          const Hx = ME(xx, Kx);
          return "image" === Ex && Hx.startsWith("data:") ? eE(Hx, vx) : Hx
        }
        return "background" !== Hx || "table" !== Ex && "td" !== Ex && "th" !== Ex ? "srcset" === Hx ? function(xx, Ex) {
          if ("" === Ex.trim()) return Ex;
          let Hx = 0;

          function Kx(xx) {
            let Kx;
            const rx = xx.exec(Ex.substring(Hx));
            return rx ? (Kx = rx[0], Hx += Kx.length, Kx) : ""
          }
          const rx = [];
          for (; Kx(UE), Ex.length > Hx;) {
            let vx = Kx(yE);
            if ("," === vx.slice(-1)) vx = ME(xx, vx.substring(0, vx.length - 1)), rx.push(vx);
            else {
              let Kx = "";
              vx = ME(xx, vx);
              let Bx = !1;
              for (;;) {
                const xx = Ex.charAt(Hx);
                if ("" === xx) {
                  rx.push((vx + Kx).trim());
                  break
                }
                if (Bx) ")" === xx && (Bx = !1);
                else {
                  if ("," === xx) {
                    Hx += 1, rx.push((vx + Kx).trim());
                    break
                  }
                  "(" === xx && (Bx = !0)
                }
                Kx += xx, Hx += 1
              }
            }
          }
          return rx.join(", ")
        }(xx, Kx) : "style" === Hx ? DE(Kx, JE(xx)) : "object" === Ex && "data" === Hx ? ME(xx, Kx) : Kx : ME(xx, Kx)
      }

      function LE(xx, Ex, Hx) {
        return ("video" === xx || "audio" === xx) && "autoplay" === uE(Ex)
      }

      function OE(xx) {
        return "string" == typeof xx && uE(xx).split(/\s+/).includes("stylesheet")
      }

      function WE(xx, Ex, Hx) {
        if (!xx) return !1;
        if (xx.nodeType !== xx.ELEMENT_NODE) return !!Hx && WE(nx.parentNode(xx), Ex, Hx);
        for (let Kx = xx.classList.length; Kx--;)
          if (Ex.test(xx.classList[Kx])) return !0;
        return !!Hx && WE(nx.parentNode(xx), Ex, Hx)
      }

      function iE(xx, Ex, Hx, Kx) {
        let rx;
        if (vE(xx)) {
          if (rx = xx, !nx.childNodes(rx).length) return !1
        } else {
          if (null === nx.parentElement(xx)) return !1;
          rx = nx.parentElement(xx)
        }
        try {
          if ("string" == typeof Ex) {
            if (Kx) {
              if (rx.closest(`.${Ex}`)) return !0
            } else if (rx.classList.contains(Ex)) return !0
          } else if (WE(rx, Ex, Kx)) return !0;
          if (Hx)
            if (Kx) {
              if (rx.closest(Hx)) return !0
            } else if (rx.matches(Hx)) return !0
        } catch (xx) {}
        return !1
      }

      function zE(xx, Ex, Hx) {
        const Kx = xx.removeEventListener;
        "function" == typeof Kx && Kx.call(xx, Ex, Hx)
      }
      var NE = new Map;

      function CE(xx, Ex) {
        return Array.from(xx.styleSheets).find((xx => xx.href === Ex))
      }

      function sE(xx) {
        return null == xx ? "" : xx.toLowerCase()
      }
      var xH = !1,
        EH = !1;

      function HH(xx, Ex) {
        const {
          doc: Hx,
          mirror: Kx,
          blockClass: rx,
          blockSelector: vx,
          maskTextClass: Bx,
          maskTextSelector: ox,
          skipChild: fx = !1,
          inlineStylesheet: cx = !0,
          maskInputOptions: Tx = {},
          maskTextFn: px,
          maskInputFn: hx,
          maskAllElementAttributes: Zx = !1,
          maskAttributeFn: jx,
          slimDOMOptions: Yx,
          dataURLOptions: Sx = {},
          inlineImages: dx = !1,
          recordCanvas: Gx = !1,
          canvasMaskingConfigured: ux,
          onSerialize: ax,
          onIframeLoad: Rx,
          iframeLoadTimeout: tx = 5e3,
          onIframeListenerRegistered: Ax,
          onStylesheetLoad: bx,
          stylesheetLoadTimeout: Qx = 5e3,
          keepIframeSrcFn: wx = () => !1,
          newlyAddedElement: Dx = !1,
          depth: Fx = 0,
          maxDepth: Xx = 50
        } = Ex;
        let {
          needsMask: qx
        } = Ex, {
          preserveWhiteSpace: gx = !0
        } = Ex;
        if (Fx >= Xx) return EH = !0, xH || (xH = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Xx}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        qx || (qx = iE(xx, Bx, ox, void 0 === qx)), Vx > 0 && (yx.nodeCount += 1);
        const Ix = function(xx, Ex) {
          const {
            doc: Hx,
            mirror: Kx,
            blockClass: rx,
            blockSelector: vx,
            needsMask: Bx,
            inlineStylesheet: ox,
            maskInputOptions: fx = {},
            maskTextFn: cx,
            maskInputFn: Tx,
            maskAllElementAttributes: px = !1,
            maskAttributeFn: hx,
            dataURLOptions: Zx = {},
            inlineImages: jx,
            recordCanvas: Yx,
            canvasMaskingConfigured: Sx,
            keepIframeSrcFn: dx,
            newlyAddedElement: Gx = !1
          } = Ex, ux = function(xx, Ex) {
            if (!Ex.hasNode(xx)) return;
            const Hx = Ex.getId(xx);
            return 1 === Hx ? void 0 : Hx
          }(Hx, Kx);
          switch (xx.nodeType) {
            case xx.DOCUMENT_NODE:
              return "CSS1Compat" !== xx.compatMode ? {
                type: Px.Document,
                childNodes: [],
                compatMode: xx.compatMode
              } : {
                type: Px.Document,
                childNodes: []
              };
            case xx.DOCUMENT_TYPE_NODE:
              return {
                type: Px.DocumentType, name: xx.name, publicId: xx.publicId, systemId: xx.systemId, rootId: ux
              };
            case xx.ELEMENT_NODE:
              return function(xx, Ex) {
                const {
                  doc: Hx,
                  blockClass: Kx,
                  blockSelector: rx,
                  inlineStylesheet: vx,
                  maskInputOptions: Bx = {},
                  maskInputFn: ox,
                  maskAllElementAttributes: fx = !1,
                  maskAttributeFn: cx,
                  dataURLOptions: Tx = {},
                  inlineImages: px,
                  recordCanvas: hx,
                  canvasMaskingConfigured: Zx,
                  keepIframeSrcFn: jx,
                  newlyAddedElement: Yx = !1,
                  rootId: Sx
                } = Ex, dx = function(xx, Ex, Hx) {
                  try {
                    if ("string" == typeof Ex) {
                      if (xx.classList.contains(Ex)) return !0
                    } else
                      for (let Hx = xx.classList.length; Hx--;)
                        if (Ex.test(xx.classList[Hx])) return !0;
                    if (Hx) return xx.matches(Hx)
                  } catch (xx) {}
                  return !1
                }(xx, Kx, rx), Gx = function(xx) {
                  if (xx instanceof HTMLFormElement) return "form";
                  const Ex = uE(xx.tagName);
                  return VE.test(Ex) ? "div" : Ex
                }(xx), ux = new Set;
                let ax = {};
                const Rx = xx.attributes.length;
                for (let Px = 0; Rx > Px; Px++) {
                  const Ex = xx.attributes[Px];
                  LE(Gx, Ex.name) || (ax[Ex.name] = mE(Hx, Gx, uE(Ex.name), Ex.value, xx, Tx))
                }
                if ("link" === Gx && vx && !dx && OE(ax.rel)) {
                  let Ex = xx.sheet;
                  if (!Ex) {
                    const Kx = function(xx) {
                      return xx.href
                    }(xx);
                    Kx && (Ex = CE(Hx, Kx), !Ex && Kx.includes(".css")) && (Ex = CE(Hx, window.location.origin + "/" + Kx.replace(window.location.href, "")))
                  }
                  let Kx = null;
                  Ex && (sx(Ex) ? Vx > 0 && (Mx.push(xx), Jx += 1) : Kx = pE(Ex)), Kx && (delete ax.rel, delete ax.href, ax._cssText = Kx)
                }
                var tx;
                if ("style" === Gx && xx.sheet && !(xx.innerText || nx.textContent(xx) || "").trim().length) {
                  const Ex = Nx((() => pE(xx.sheet)));
                  Ex && (ax._cssText = Ex)
                }
                if ("input" === Gx || "textarea" === Gx || "select" === Gx) {
                  const Ex = xx.value,
                    Hx = xx.checked;
                  "radio" !== ax.type && "checkbox" !== ax.type && "submit" !== ax.type && "button" !== ax.type && Ex ? ax.value = GE({
                    element: xx,
                    type: AE(xx),
                    tagName: Gx,
                    value: Ex,
                    maskInputOptions: Bx,
                    maskInputFn: ox
                  }) : Hx && (ax.checked = Hx)
                }
                if ("option" === Gx && (xx.selected && !Bx.select ? ax.selected = !0 : delete ax.selected), "dialog" === Gx && xx.open) {
                  try {
                    ax.rr_open_mode = xx.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (xx) {
                    ax.rr_open_mode = "modal", ax.ph_rr_could_not_detect_modal = !0
                  }
                  ux.add("rr_open_mode")
                }
                if ("canvas" === Gx && hx && !(null == Zx ? void 0 : Zx())) try {
                  if ("2d" === xx.__context)(function(xx) {
                    const Ex = xx.getContext("2d");
                    if (!Ex) return !0;
                    for (let Hx = 0; xx.width > Hx; Hx += 50)
                      for (let Kx = 0; xx.height > Kx; Kx += 50) {
                        const rx = Ex.getImageData,
                          vx = tE in rx ? rx[tE] : rx;
                        let Bx;
                        try {
                          Bx = vx.call(Ex, Hx, Kx, Math.min(50, xx.width - Hx), Math.min(50, xx.height - Kx))
                        } catch (xx) {
                          return !1
                        }
                        if (new Uint32Array(Bx.data.buffer).some((xx => 0 !== xx))) return !1
                      }
                    return !0
                  })(xx) || (ax.rr_dataURL = xx.toDataURL(Tx.type, Tx.quality));
                  else if (!("__context" in xx)) {
                    const Ex = xx.toDataURL(Tx.type, Tx.quality),
                      Kx = Hx.createElement("canvas");
                    Kx.width = xx.width, Kx.height = xx.height, Ex !== Kx.toDataURL(Tx.type, Tx.quality) && (ax.rr_dataURL = Ex)
                  }
                } catch (xx) {
                  "SecurityError" === (null == (tx = xx) ? void 0 : tx.name) ? lE || (lE = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", tx)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", tx)
                }
                let Ax, bx = !1;
                if ("img" === Gx && px) {
                  FE || (FE = Hx.createElement("canvas"), XE = FE.getContext("2d"));
                  const Ex = xx,
                    Kx = Ex.currentSrc || Ex.getAttribute("src") || "<unknown-src>",
                    rx = Ex.crossOrigin,
                    vx = (Ex, Hx) => bx ? RE({
                      element: xx,
                      name: Ex,
                      value: Hx,
                      maskAllElementAttributes: fx,
                      maskAttributeFn: cx
                    }) : Hx,
                    Bx = () => {
                      zE(Ex, "load", Bx);
                      try {
                        FE.width = Ex.naturalWidth, FE.height = Ex.naturalHeight, XE.drawImage(Ex, 0, 0);
                        const xx = FE.toDataURL(Tx.type, Tx.quality);
                        ax.rr_dataURL = vx("rr_dataURL", xx)
                      } catch (xx) {
                        if ("anonymous" !== Ex.crossOrigin) return Ex.crossOrigin = "anonymous", void(Ex.complete && 0 !== Ex.naturalWidth ? Bx() : Ex.addEventListener("load", Bx));
                        console.warn(`Cannot inline img src=${Kx}! Error: ${xx}`)
                      }
                      "anonymous" === Ex.crossOrigin && (rx ? ax.crossOrigin = vx("crossOrigin", rx) : Ex.removeAttribute("crossorigin"))
                    };
                  Ex.complete && 0 !== Ex.naturalWidth ? Bx() : Ex.addEventListener("load", Bx)
                }
                if ("audio" === Gx || "video" === Gx) {
                  const Ex = ax;
                  Ex.rr_mediaState = xx.paused ? "paused" : "played", ux.add("rr_mediaState"), Ex.rr_mediaCurrentTime = xx.currentTime, Ex.rr_mediaPlaybackRate = xx.playbackRate, Ex.rr_mediaMuted = xx.muted, Ex.rr_mediaLoop = xx.loop, Ex.rr_mediaVolume = xx.volume
                }
                if (Yx || (xx.scrollLeft && (ax.rr_scrollLeft = xx.scrollLeft), xx.scrollTop && (ax.rr_scrollTop = xx.scrollTop)), dx) {
                  var Qx, wx, Dx;
                  const {
                    width: Ex,
                    height: Kx,
                    left: rx,
                    top: vx
                  } = xx.getBoundingClientRect(), Bx = null === (Qx = Hx.defaultView) || void 0 === Qx ? void 0 : Qx.getComputedStyle(xx);
                  ax = {
                    class: ax.class,
                    rr_width: `${Ex}px`,
                    rr_height: `${Kx}px`,
                    rr_left: `${Math.floor(rx+((null===(wx=Hx.defaultView)||void 0===wx?void 0:wx.scrollX)||0))}px`,
                    rr_top: `${Math.floor(vx+((null===(Dx=Hx.defaultView)||void 0===Dx?void 0:Dx.scrollY)||0))}px`
                  }, ux.add("rr_width"), ux.add("rr_height"), ux.add("rr_left"), ux.add("rr_top"), Bx && (ax.rr_position = Bx.position || "static", ux.add("rr_position"), Bx.transform && "none" !== Bx.transform && (ax.rr_transform = Bx.transform, ux.add("rr_transform")), Bx.display && Bx.display.startsWith("inline") && (ax.rr_display = Bx.display, ux.add("rr_display")))
                }
                if ("iframe" !== Gx || jx(ax.src) || (xx.contentDocument || (ax.rr_src = ax.src), delete ax.src), fx || cx)
                  for (const [Px, nx] of Object.entries(ax)) "string" != typeof nx && null !== nx || (ax[Px] = RE({
                    element: xx,
                    name: Px,
                    value: nx,
                    maskAllElementAttributes: fx,
                    maskAttributeFn: cx,
                    isGenerated: ux.has(Px)
                  }));
                bx = !0;
                try {
                  customElements.get(Gx) && (Ax = !0)
                } catch (xx) {}
                return {
                  type: Px.Element,
                  tagName: Gx,
                  attributes: ax,
                  childNodes: [],
                  isSVG: (Fx = xx, Boolean("svg" === Fx.tagName || Fx.ownerSVGElement) || void 0),
                  needBlock: dx,
                  rootId: Sx,
                  isCustom: Ax
                };
                var Fx
              }(xx, {
                doc: Hx,
                blockClass: rx,
                blockSelector: vx,
                inlineStylesheet: ox,
                maskInputOptions: fx,
                maskInputFn: Tx,
                maskAllElementAttributes: px,
                maskAttributeFn: hx,
                dataURLOptions: Zx,
                inlineImages: jx,
                recordCanvas: Yx,
                canvasMaskingConfigured: Sx,
                keepIframeSrcFn: dx,
                newlyAddedElement: Gx,
                rootId: ux
              });
            case xx.TEXT_NODE:
              return function(xx, Ex) {
                const {
                  needsMask: Hx,
                  maskTextFn: Kx,
                  rootId: rx
                } = Ex, vx = nx.parentNode(xx), Bx = vx && vx.tagName;
                let ox = nx.textContent(xx);
                const fx = "STYLE" === Bx || void 0,
                  cx = "SCRIPT" === Bx || void 0;
                if (fx && ox) {
                  try {
                    var Tx;
                    if (xx.nextSibling || xx.previousSibling);
                    else if (sx(vx.sheet));
                    else if (null === (Tx = vx.sheet) || void 0 === Tx ? void 0 : Tx.cssRules) {
                      const xx = pE(vx.sheet);
                      xx && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(xx) && (ox = xx)
                    }
                  } catch (Ex) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Ex}`, xx)
                  }
                  ox = DE(ox, JE(Ex.doc))
                }
                return cx && (ox = "SCRIPT_PLACEHOLDER"), !fx && !cx && ox && Hx && (ox = Kx ? Kx(ox, nx.parentElement(xx)) : ox.replace(/[\S]/g, "*")), {
                  type: Px.Text,
                  textContent: ox || "",
                  isStyle: fx,
                  rootId: rx
                }
              }(xx, {
                doc: Hx,
                needsMask: Bx,
                maskTextFn: cx,
                rootId: ux
              });
            case xx.CDATA_SECTION_NODE:
              return {
                type: Px.CDATA, textContent: "", rootId: ux
              };
            case xx.COMMENT_NODE:
              return {
                type: Px.Comment, textContent: nx.textContent(xx) || "", rootId: ux
              };
            default:
              return !1
          }
        }(xx, {
          doc: Hx,
          mirror: Kx,
          blockClass: rx,
          blockSelector: vx,
          needsMask: qx,
          inlineStylesheet: cx,
          maskInputOptions: Tx,
          maskTextFn: px,
          maskInputFn: hx,
          maskAllElementAttributes: Zx,
          maskAttributeFn: jx,
          dataURLOptions: Sx,
          inlineImages: dx,
          recordCanvas: Gx,
          canvasMaskingConfigured: ux,
          keepIframeSrcFn: wx,
          newlyAddedElement: Dx
        });
        if (!Ix) return console.warn(xx, "not serialized"), null;
        let lx;
        lx = Kx.hasNode(xx) ? Kx.getId(xx) : function(xx, Ex) {
          if (Ex.comment && xx.type === Px.Comment) return !0;
          if (xx.type === Px.Element) {
            if (Ex.script && ("script" === xx.tagName || "link" === xx.tagName && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === xx.tagName && "prefetch" === xx.attributes.rel && "string" == typeof xx.attributes.href && "js" === function(xx) {
                var Ex;
                let Hx;
                try {
                  Hx = new URL(xx, window.location.href)
                } catch (xx) {
                  return null
                }
                const Kx = Hx.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Ex = null == Kx ? void 0 : Kx[1]) && void 0 !== Ex ? Ex : null
              }(xx.attributes.href))) return !0;
            if (Ex.headFavicon && ("link" === xx.tagName && "shortcut icon" === xx.attributes.rel || "meta" === xx.tagName && (sE(xx.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === sE(xx.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(sE(xx.attributes.rel))))) return !0;
            if ("meta" === xx.tagName) {
              if (Ex.headMetaDescKeywords && sE(xx.attributes.name).match(/^description|keywords$/)) return !0;
              if (Ex.headMetaSocial && (sE(xx.attributes.property).match(/^(og|twitter|fb):/) || sE(xx.attributes.name).match(/^(og|twitter):/) || "pinterest" === sE(xx.attributes.name))) return !0;
              if (Ex.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(sE(xx.attributes.name))) return !0;
              if (Ex.headMetaHttpEquiv && void 0 !== xx.attributes["http-equiv"]) return !0;
              if (Ex.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(sE(xx.attributes.name)) || sE(xx.attributes.property).match(/^article:/) || sE(xx.attributes.property).match(/^product:/))) return !0;
              if (Ex.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(sE(xx.attributes.name))) return !0
            }
          }
          return !1
        }(Ix, Yx) || !gx && Ix.type === Px.Text && !Ix.isStyle && !Ix.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : IE();
        const Ux = Object.assign(Ix, {
          id: lx
        });
        if (Kx.add(xx, Ux), -2 === lx) return null;
        ax && ax(xx);
        let kx = !fx;
        if (Ux.type === Px.Element) {
          kx = kx && !Ux.needBlock, delete Ux.needBlock;
          const Ex = nx.shadowRoot(xx);
          Ex && oE(Ex) && (Ux.isShadowHost = !0)
        }
        if ((Ux.type === Px.Document || Ux.type === Px.Element) && kx) {
          Yx.headWhitespace && Ux.type === Px.Element && "head" === Ux.tagName && (gx = !1);
          const Ex = {
            doc: Hx,
            mirror: Kx,
            blockClass: rx,
            blockSelector: vx,
            needsMask: qx,
            maskTextClass: Bx,
            maskTextSelector: ox,
            skipChild: fx,
            inlineStylesheet: cx,
            maskInputOptions: Tx,
            maskTextFn: px,
            maskInputFn: hx,
            maskAllElementAttributes: Zx,
            maskAttributeFn: jx,
            slimDOMOptions: Yx,
            dataURLOptions: Sx,
            inlineImages: dx,
            recordCanvas: Gx,
            canvasMaskingConfigured: ux,
            preserveWhiteSpace: gx,
            onSerialize: ax,
            onIframeLoad: Rx,
            iframeLoadTimeout: tx,
            onIframeListenerRegistered: Ax,
            onStylesheetLoad: bx,
            stylesheetLoadTimeout: Qx,
            keepIframeSrcFn: wx,
            depth: Fx + 1,
            maxDepth: Xx
          };
          if (Ux.type === Px.Element && "textarea" === Ux.tagName && void 0 !== Ux.attributes.value);
          else
            for (const Hx of Array.from(nx.childNodes(xx))) {
              const xx = HH(Hx, Ex);
              xx && Ux.childNodes.push(xx)
            }
          let Dx = null;
          if (vE(xx) && (Dx = nx.shadowRoot(xx)))
            for (const xx of Array.from(nx.childNodes(Dx))) {
              const Hx = HH(xx, Ex);
              Hx && (oE(Dx) && (Hx.isShadow = !0), Ux.childNodes.push(Hx))
            }
        }
        const ex = nx.parentNode(xx);
        if (ex && BE(ex) && oE(ex) && (Ux.isShadow = !0), Ux.type === Px.Element && "iframe" === Ux.tagName) {
          const Ex = function(xx, Ex, Hx) {
            const Kx = () => {},
              rx = xx.contentWindow;
            if (!rx) return Kx;
            let vx;
            try {
              vx = rx.document.readyState
            } catch (xx) {
              return Kx
            }
            const Bx = () => Ex();
            if ("complete" !== vx) {
              let Kx = !1,
                rx = null;
              const vx = () => {
                  Kx || (Kx = !0, null !== rx && (clearTimeout(rx), rx = null), zE(xx, "load", ox), xx.addEventListener("load", Bx), Ex())
                },
                ox = () => vx();
              return rx = setTimeout(vx, Hx), xx.addEventListener("load", ox), () => {
                null !== rx && (clearTimeout(rx), rx = null), Kx ? zE(xx, "load", Bx) : (Kx = !0, zE(xx, "load", ox))
              }
            }
            const ox = "about:blank";
            let fx;
            try {
              fx = rx.location.href
            } catch (xx) {
              return Kx
            }
            if (fx !== ox || xx.src === ox || "" === xx.src) {
              const Hx = setTimeout(Ex, 0);
              return xx.addEventListener("load", Bx), () => {
                clearTimeout(Hx), zE(xx, "load", Bx)
              }
            }
            return xx.addEventListener("load", Bx), () => {
              zE(xx, "load", Bx)
            }
          }(xx, (() => {
            const Ex = xx.contentDocument;
            if (Ex && Rx) {
              const Hx = HH(Ex, {
                doc: Ex,
                mirror: Kx,
                blockClass: rx,
                blockSelector: vx,
                needsMask: qx,
                maskTextClass: Bx,
                maskTextSelector: ox,
                skipChild: !1,
                inlineStylesheet: cx,
                maskInputOptions: Tx,
                maskTextFn: px,
                maskInputFn: hx,
                maskAllElementAttributes: Zx,
                maskAttributeFn: jx,
                slimDOMOptions: Yx,
                dataURLOptions: Sx,
                inlineImages: dx,
                recordCanvas: Gx,
                canvasMaskingConfigured: ux,
                preserveWhiteSpace: gx,
                onSerialize: ax,
                onIframeLoad: Rx,
                iframeLoadTimeout: tx,
                onIframeListenerRegistered: Ax,
                onStylesheetLoad: bx,
                stylesheetLoadTimeout: Qx,
                keepIframeSrcFn: wx,
                depth: Fx + 1,
                maxDepth: Xx
              });
              Hx && Rx(xx, Hx)
            }
          }), tx);
          null == Ax || Ax(xx, Ex)
        }
        return Ux.type === Px.Element && "link" === Ux.tagName && OE(Ux.attributes.rel) && function(Ex, fx, Px) {
          if (NE.has(Ex)) return;
          let Ax;
          try {
            Ax = Ex.sheet
          } catch (xx) {
            return
          }
          if (Ax) return;
          const nx = new AbortController;
          let Dx = !1;
          const Vx = () => {
              if (!Dx) {
                Dx = !0;
                try {
                  (() => {
                    if (bx) {
                      const Ex = HH(xx, {
                        doc: Hx,
                        mirror: Kx,
                        blockClass: rx,
                        blockSelector: vx,
                        needsMask: qx,
                        maskTextClass: Bx,
                        maskTextSelector: ox,
                        skipChild: !1,
                        inlineStylesheet: cx,
                        maskInputOptions: Tx,
                        maskTextFn: px,
                        maskInputFn: hx,
                        maskAllElementAttributes: Zx,
                        maskAttributeFn: jx,
                        slimDOMOptions: Yx,
                        dataURLOptions: Sx,
                        inlineImages: dx,
                        recordCanvas: Gx,
                        canvasMaskingConfigured: ux,
                        preserveWhiteSpace: gx,
                        onSerialize: ax,
                        onIframeLoad: Rx,
                        iframeLoadTimeout: tx,
                        onStylesheetLoad: bx,
                        stylesheetLoadTimeout: Qx,
                        keepIframeSrcFn: wx,
                        depth: Fx,
                        maxDepth: Xx
                      });
                      Ex && bx(xx, Ex)
                    }
                  })()
                } finally {
                  NE.delete(Ex), nx.abort()
                }
              }
            },
            Ix = setTimeout(Vx, Px);
          nx.signal.addEventListener("abort", (() => clearTimeout(Ix)), {
            once: !0
          }), Ex.addEventListener("load", Vx, {
            signal: nx.signal,
            once: !0
          }), NE.set(Ex, nx)
        }(xx, 0, Qx), Ux
      }

      function KH(xx) {
        return !0 === xx || "all" === xx ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === xx,
          headMetaDescKeywords: "all" === xx,
          headTitleMutations: "all" === xx
        } : !1 === xx ? {} : xx
      }
      var rH = class xx {
        constructor() {
          rE(this, "parentElement", null), rE(this, "parentNode", null), rE(this, "ownerDocument", void 0), rE(this, "firstChild", null), rE(this, "lastChild", null), rE(this, "previousSibling", null), rE(this, "nextSibling", null), rE(this, "ELEMENT_NODE", 1), rE(this, "TEXT_NODE", 3), rE(this, "nodeType", void 0), rE(this, "nodeName", void 0), rE(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const xx = [];
          let Ex = this.firstChild;
          for (; Ex;) xx.push(Ex), Ex = Ex.nextSibling;
          return xx
        }
        contains(Ex) {
          if (!(Ex instanceof xx)) return !1;
          if (Ex.ownerDocument !== this.ownerDocument) return !1;
          if (Ex === this) return !0;
          for (; Ex.parentNode;) {
            if (Ex.parentNode === this) return !0;
            Ex = Ex.parentNode
          }
          return !1
        }
        appendChild(xx) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(xx, Ex) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(xx) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function vH(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Kx = {
          capture: !0,
          passive: !0
        };
        return Hx.addEventListener(xx, Ex, Kx), () => BH(Hx, xx, Ex, Kx)
      }

      function BH(xx, Ex, Hx, Kx) {
        oH((() => {
          const rx = xx.removeEventListener;
          "function" == typeof rx && (void 0 !== Kx ? rx.call(xx, Ex, Hx, Kx) : rx.call(xx, Ex, Hx))
        }))
      }

      function oH(xx) {
        try {
          xx()
        } catch (xx) {
          if (!(xx instanceof DOMException && "SecurityError" === xx.name)) throw xx
        }
      }

      function fH(xx) {
        xx.forEach((xx => {
          if ("function" == typeof xx) try {
            xx()
          } catch (xx) {}
        }))
      }
      var cH = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        TH = {
          map: {},
          getId: () => (console.warn(cH), -1),
          HJ: () => (console.warn(cH), null),
          removeNodeFromMap() {
            console.warn(cH)
          },
          has: () => (console.warn(cH), !1),
          reset() {
            console.warn(cH)
          }
        };

      function pH(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Kx = null,
          rx = 0;
        return function() {
          for (var vx = arguments.length, Bx = new Array(vx), ox = 0; ox < vx; ox++) Bx[ox] = arguments[ox];
          const fx = Date.now();
          rx || !1 !== Hx.leading || (rx = fx);
          const cx = Ex - (fx - rx),
            Tx = this;
          0 >= cx || cx > Ex ? (Kx && (clearTimeout(Kx), Kx = null), rx = fx, xx.apply(Tx, Bx)) : Kx || !1 === Hx.trailing || (Kx = setTimeout((() => {
            rx = !1 === Hx.leading ? 0 : Date.now(), Kx = null, xx.apply(Tx, Bx)
          }), cx))
        }
      }

      function hH(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const vx = rx.Object.getOwnPropertyDescriptor(xx, Ex),
          Bx = () => hH(xx, Ex, vx || {}, !0);
        if (Kx) return rx.Object.defineProperty(xx, Ex, Hx), Bx;
        const ox = function(xx) {
          let Ex = "function" == typeof xx.setTimeout ? xx.setTimeout : void 0;
          try {
            var Hx, Kx;
            const rx = null === (Hx = xx.Zone) || void 0 === Hx || null === (Kx = Hx.__symbol__) || void 0 === Kx ? void 0 : Kx.call(Hx, "setTimeout"),
              vx = rx ? xx[rx] : void 0;
            "function" == typeof vx && (Ex = vx)
          } catch (xx) {}
          if (!Ex) return () => {};
          const rx = Ex;
          return Ex => {
            try {
              rx.call(xx, Ex, 0)
            } catch (xx) {}
          }
        }(rx);
        return rx.Object.defineProperty(xx, Ex, {
          set(xx) {
            if (ox((() => {
                try {
                  Hx.set.call(this, xx)
                } catch (xx) {}
              })), vx && vx.set) {
              if (vx.get) try {
                vx.get.call(this)
              } catch (xx) {
                return
              }
              vx.set.call(this, xx)
            }
          }
        }), Bx
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (TH = new Proxy(TH, {
        get: (xx, Ex, Hx) => ("map" === Ex && console.warn(cH), Reflect.get(xx, Ex, Hx))
      }));
      var PH = Date.now;

      function ZH(xx) {
        var Ex, Hx, Kx, rx;
        const vx = xx.document;
        return {
          left: vx.scrollingElement ? vx.scrollingElement.scrollLeft : void 0 !== xx.pageXOffset ? xx.pageXOffset : vx.documentElement.scrollLeft || (null == vx ? void 0 : vx.body) && (null === (Ex = nx.parentElement(vx.body)) || void 0 === Ex ? void 0 : Ex.scrollLeft) || (null == vx || null === (Hx = vx.body) || void 0 === Hx ? void 0 : Hx.scrollLeft) || 0,
          top: vx.scrollingElement ? vx.scrollingElement.scrollTop : void 0 !== xx.pageYOffset ? xx.pageYOffset : (null == vx ? void 0 : vx.documentElement.scrollTop) || (null == vx ? void 0 : vx.body) && (null === (Kx = nx.parentElement(vx.body)) || void 0 === Kx ? void 0 : Kx.scrollTop) || (null == vx || null === (rx = vx.body) || void 0 === rx ? void 0 : rx.scrollTop) || 0
        }
      }

      function jH() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function YH() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function SH(xx) {
        return xx ? xx.nodeType === xx.ELEMENT_NODE ? xx : nx.parentElement(xx) : null
      }

      function dH(xx, Ex, Hx, Kx) {
        if (!xx) return !1;
        const rx = SH(xx);
        if (!rx) return !1;
        try {
          if ("string" == typeof Ex) {
            if (rx.classList.contains(Ex)) return !0;
            if (Kx && null !== rx.closest("." + Ex)) return !0
          } else if (WE(rx, Ex, Kx)) return !0
        } catch (xx) {}
        if (Hx) {
          if (rx.matches(Hx)) return !0;
          if (Kx && null !== rx.closest(Hx)) return !0
        }
        return !1
      }

      function GH(xx, Ex, Hx) {
        return !("TITLE" !== xx.tagName || !Hx.headTitleMutations) || -2 === Ex.getId(xx)
      }

      function uH(xx, Ex) {
        if (BE(xx)) return !1;
        const Hx = Ex.getId(xx);
        if (!Ex.has(Hx)) return !0;
        const Kx = nx.parentNode(xx);
        return (!Kx || Kx.nodeType !== xx.DOCUMENT_NODE) && (!Kx || uH(Kx, Ex))
      }

      function aH(xx) {
        return Boolean(xx.changedTouches)
      }

      function RH(xx, Ex) {
        return Boolean("IFRAME" === xx.nodeName && Ex.getMeta(xx))
      }

      function tH(xx, Ex) {
        return Boolean("LINK" === xx.nodeName && xx.nodeType === xx.ELEMENT_NODE && xx.getAttribute && "stylesheet" === xx.getAttribute("rel") && Ex.getMeta(xx))
      }

      function AH(xx) {
        return !!xx && (xx instanceof rH && "shadowRoot" in xx ? Boolean(xx.shadowRoot) : Boolean(nx.shadowRoot(xx)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (PH = () => (new Date).getTime());
      var bH = class {
        constructor() {
          rE(this, "id", 1), rE(this, "styleIDMap", new WeakMap), rE(this, "idStyleMap", new Map)
        }
        getId(xx) {
          var Ex;
          return null !== (Ex = this.styleIDMap.get(xx)) && void 0 !== Ex ? Ex : -1
        }
        has(xx) {
          return this.styleIDMap.has(xx)
        }
        add(xx, Ex) {
          if (this.has(xx)) return this.getId(xx);
          let Hx;
          return Hx = void 0 === Ex ? this.id++ : Ex, this.styleIDMap.set(xx, Hx), this.idStyleMap.set(Hx, xx), Hx
        }
        getStyle(xx) {
          return this.idStyleMap.get(xx) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function QH(xx) {
        var Ex;
        let Hx = null;
        return "getRootNode" in xx && (null === (Ex = nx.getRootNode(xx)) || void 0 === Ex ? void 0 : Ex.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && nx.host(nx.getRootNode(xx)) && (Hx = nx.host(nx.getRootNode(xx))), Hx
      }

      function nH(xx) {
        const Ex = xx.ownerDocument;
        if (!Ex) return !1;
        if (nx.contains(Ex, xx)) return !0;
        const Hx = nx.isConnected(xx);
        return "boolean" == typeof Hx ? Hx : function(xx) {
          const Ex = xx.ownerDocument;
          if (!Ex) return !1;
          const Hx = function(xx) {
            let Ex, Hx = xx;
            for (; Ex = QH(Hx);) Hx = Ex;
            return Hx
          }(xx);
          return nx.contains(Ex, Hx)
        }(xx)
      }

      function wH(xx) {
        return "__ln" in xx
      }
      var DH, FH = class {
          constructor() {
            rE(this, "length", 0), rE(this, "head", null), rE(this, "tail", null)
          }
          get(xx) {
            if (xx >= this.length) throw new Error("Position outside of list range");
            let Ex = this.head;
            for (let Hx = 0; xx > Hx; Hx++) Ex = (null == Ex ? void 0 : Ex.next) || null;
            return Ex
          }
          addNode(xx) {
            const Ex = {
              value: xx,
              previous: null,
              next: null
            };
            if (xx.__ln = Ex, xx.previousSibling && wH(xx.previousSibling)) {
              const Hx = xx.previousSibling.__ln.next;
              Ex.next = Hx, Ex.previous = xx.previousSibling.__ln, xx.previousSibling.__ln.next = Ex, Hx && (Hx.previous = Ex)
            } else if (xx.nextSibling && wH(xx.nextSibling) && xx.nextSibling.__ln.previous) {
              const Hx = xx.nextSibling.__ln.previous;
              Ex.previous = Hx, Ex.next = xx.nextSibling.__ln, xx.nextSibling.__ln.previous = Ex, Hx && (Hx.next = Ex)
            } else this.head && (this.head.previous = Ex), Ex.next = this.head, this.head = Ex;
            null === Ex.next && (this.tail = Ex), this.length++
          }
          removeNode(xx) {
            const Ex = xx.__ln;
            this.head && (Ex.previous ? (Ex.previous.next = Ex.next, Ex.next ? Ex.next.previous = Ex.previous : this.tail = Ex.previous) : (this.head = Ex.next, this.head ? this.head.previous = null : this.tail = null), xx.__ln && delete xx.__ln, this.length--)
          }
        },
        XH = (xx, Ex) => `${xx}@${Ex}`,
        qH = class {
          constructor() {
            rE(this, "frozen", !1), rE(this, "locked", !1), rE(this, "texts", []), rE(this, "attributes", []), rE(this, "attributeMap", new WeakMap), rE(this, "generatedAttributes", new WeakMap), rE(this, "removes", []), rE(this, "mapRemoves", new Set), rE(this, "movedMap", {}), rE(this, "addedSet", new Set), rE(this, "movedSet", new Set), rE(this, "droppedSet", new Set), rE(this, "removesSubTreeCache", new Set), rE(this, "mutationCb", void 0), rE(this, "blockClass", void 0), rE(this, "blockSelector", void 0), rE(this, "maskTextClass", void 0), rE(this, "maskTextSelector", void 0), rE(this, "inlineStylesheet", void 0), rE(this, "maskInputOptions", void 0), rE(this, "maskTextFn", void 0), rE(this, "maskInputFn", void 0), rE(this, "maskAllElementAttributes", void 0), rE(this, "maskAttributeFn", void 0), rE(this, "keepIframeSrcFn", void 0), rE(this, "recordCanvas", void 0), rE(this, "canvasMaskingConfigured", void 0), rE(this, "inlineImages", void 0), rE(this, "slimDOMOptions", void 0), rE(this, "dataURLOptions", void 0), rE(this, "doc", void 0), rE(this, "mirror", void 0), rE(this, "iframeManager", void 0), rE(this, "stylesheetManager", void 0), rE(this, "shadowDomManager", void 0), rE(this, "canvasManager", void 0), rE(this, "processedNodeManager", void 0), rE(this, "unattachedDoc", void 0), rE(this, "canvasManagerReleased", !1), rE(this, "processMutations", (xx => {
              xx.forEach(this.processMutation), this.emit()
            })), rE(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const xx = wx(),
                Ex = qx();
              try {
                this.processBufferedMutations()
              } finally {
                Hx = wx() - xx, Kx = Ex, Vx > 0 || gx(Hx, null != Kx ? Kx : Dx) || Hx > mx.slowestBatchMs && (mx.slowestBatchMs = Hx)
              }
              var Hx, Kx
            })), rE(this, "processBufferedMutations", (() => {
              const xx = [],
                Ex = new Set,
                Hx = new FH,
                Kx = xx => {
                  let Ex = xx,
                    Hx = -2;
                  for (; - 2 === Hx;) Ex = Ex && Ex.nextSibling, Hx = Ex && this.mirror.getId(Ex);
                  return Hx
                };
              let rx;
              const vx = vx => {
                var Bx;
                const ox = nx.parentNode(vx);
                if (!ox || !nH(vx) || "TEXTAREA" === ox.tagName) return;
                if (this.isBlockedAtEmission(ox)) return;
                const fx = BE(ox) ? this.mirror.getId(QH(vx)) : this.mirror.getId(ox),
                  cx = Kx(vx);
                if (-1 === fx || -1 === cx) return Hx.addNode(vx);
                null !== (Bx = rx) && void 0 !== Bx || (rx = {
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
                  onSerialize: xx => {
                    RH(xx, this.mirror) && this.iframeManager.addIframe(xx), tH(xx, this.mirror) && this.stylesheetManager.trackLinkElement(xx), AH(xx) && !dH(xx, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(nx.shadowRoot(xx), this.doc)
                  },
                  onIframeLoad: (xx, Ex) => {
                    this.iframeManager.attachIframe(xx, Ex), this.shadowDomManager.observeAttachShadow(xx)
                  },
                  onIframeListenerRegistered: (xx, Ex) => {
                    this.iframeManager.registerLoadListenerDisposer(xx, Ex)
                  },
                  onStylesheetLoad: (xx, Ex) => {
                    this.stylesheetManager.attachLinkElement(xx, Ex)
                  }
                });
                const Tx = HH(vx, rx);
                Tx && (xx.push({
                  parentId: fx,
                  nextId: cx,
                  node: Tx
                }), Ex.add(Tx.id))
              };
              for (const fx of this.mapRemoves) this.mapRemoves.delete(fx), this.mirror.removeNodeFromMap(fx);
              for (const fx of this.movedSet) VH(this.removesSubTreeCache, fx) && !this.movedSet.has(nx.parentNode(fx)) || vx(fx);
              for (const fx of this.addedSet) IH(this.droppedSet, fx) || VH(this.removesSubTreeCache, fx) ? IH(this.movedSet, fx) ? vx(fx) : this.droppedSet.add(fx) : vx(fx);
              let Bx = null;
              for (; Hx.length;) {
                let xx = null;
                if (Bx) {
                  const Ex = this.mirror.getId(nx.parentNode(Bx.value)),
                    Hx = Kx(Bx.value); - 1 !== Ex && -1 !== Hx && (xx = Bx)
                }
                if (!xx) {
                  let Ex = Hx.tail;
                  for (; Ex;) {
                    const Hx = Ex;
                    if (Ex = Ex.previous, Hx) {
                      const Ex = this.mirror.getId(nx.parentNode(Hx.value));
                      if (-1 === Kx(Hx.value)) continue;
                      if (-1 !== Ex) {
                        xx = Hx;
                        break
                      } {
                        const Ex = nx.parentNode(Hx.value);
                        if (Ex && Ex.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Kx = nx.host(Ex);
                          if (-1 !== this.mirror.getId(Kx)) {
                            xx = Hx;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!xx) {
                  for (; Hx.head;) Hx.removeNode(Hx.head.value);
                  break
                }
                Bx = xx.previous, Hx.removeNode(xx.value), vx(xx.value)
              }
              const ox = {
                texts: this.texts.filter((xx => !this.isBlockedAtEmission(xx.node))).map((xx => {
                  const Ex = xx.node,
                    Hx = nx.parentNode(Ex);
                  return Hx && "TEXTAREA" === Hx.tagName && this.genTextAreaValueMutation(Hx), {
                    id: this.mirror.getId(Ex),
                    value: xx.value
                  }
                })).filter((xx => !Ex.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
                attributes: this.attributes.filter((xx => !this.isBlockedAtEmission(xx.node))).map((xx => {
                  const {
                    attributes: Ex
                  } = xx;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Ex.style) {
                    const Hx = JSON.stringify(xx.styleDiff),
                      Kx = JSON.stringify(xx._unchangedStyles);
                    Ex.style.length > Hx.length && (Hx + Kx).split("var(").length === Ex.style.split("var(").length && (Ex.style = xx.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Kx, rx] of Object.entries(Ex))
                      if ("string" == typeof rx || null === rx) {
                        var Hx;
                        Ex[Kx] = RE({
                          element: xx.node,
                          name: Kx,
                          value: rx,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Hx = this.generatedAttributes.get(xx.node)) || void 0 === Hx ? void 0 : Hx.has(Kx)
                        })
                      } return {
                    id: this.mirror.getId(xx.node),
                    attributes: Ex
                  }
                })).filter((xx => !Ex.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
                removes: this.removes,
                adds: xx
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (ox.texts.length || ox.attributes.length || ox.removes.length || ox.adds.length) && this.mutationCb(ox)
            })), rE(this, "bufferBelongsToIframe", (xx => this.doc === xx.contentDocument)), rE(this, "genTextAreaValueMutation", (xx => {
              let Ex = this.attributeMap.get(xx);
              Ex || (Ex = {
                node: xx,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Ex), this.attributeMap.set(xx, Ex));
              const Hx = Array.from(nx.childNodes(xx), (xx => nx.textContent(xx) || "")).join("");
              Ex.attributes.value = GE({
                element: xx,
                maskInputOptions: this.maskInputOptions,
                tagName: xx.tagName,
                type: AE(xx),
                value: Hx,
                maskInputFn: this.maskInputFn
              })
            })), rE(this, "processMutation", (xx => {
              if (!GH(xx.target, this.mirror, this.slimDOMOptions)) switch (xx.type) {
                case "characterData": {
                  const Ex = nx.textContent(xx.target);
                  dH(xx.target, this.blockClass, this.blockSelector, !1) || Ex === xx.oldValue || this.texts.push({
                    value: iE(xx.target, this.maskTextClass, this.maskTextSelector, !0) && Ex ? this.maskTextFn ? this.maskTextFn(Ex, SH(xx.target)) : Ex.replace(/[\S]/g, "*") : Ex,
                    node: xx.target
                  });
                  break
                }
                case "attributes": {
                  var Ex;
                  const Kx = xx.target,
                    rx = uE(Kx.tagName),
                    vx = xx.attributeName,
                    Bx = null !== (Ex = xx.attributeNamespace) && void 0 !== Ex ? Ex : null;
                  let ox = function(xx, Ex, Hx) {
                      if (!Hx) return Ex;
                      const Kx = xx.getAttributeNodeNS(Hx, Ex);
                      if (Kx) return Kx.name;
                      if ("http://www.w3.org/1999/xlink" === Hx) return `xlink:${Ex}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Hx) return `xml:${Ex}`;
                      if ("http://www.w3.org/2000/xmlns/" === Hx) return "xmlns" === Ex ? Ex : `xmlns:${Ex}`;
                      const rx = xx.lookupPrefix(Hx);
                      return rx ? `${rx}:${Ex}` : Ex
                    }(Kx, vx, Bx),
                    fx = Bx ? Kx.getAttributeNS(Bx, vx) : xx.target.getAttribute(vx);
                  if ("value" === ox) {
                    const xx = Kx,
                      Ex = AE(xx);
                    fx = GE({
                      element: xx,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Kx.tagName,
                      type: Ex,
                      value: fx,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (dH(xx.target, this.blockClass, this.blockSelector, !1) || fx === xx.oldValue) return;
                  let cx = this.attributeMap.get(xx.target);
                  const Tx = "iframe" === rx && "src" === ox;
                  if (Tx && !this.keepIframeSrcFn(fx) && Kx.contentDocument) return;
                  if ("type" === ox && "input" === rx && "password" === (xx.oldValue || "").toLowerCase() && Kx.setAttribute("data-rr-is-password", "true"), !LE(rx, ox)) {
                    var Hx;
                    cx || (cx = {
                      node: xx.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(cx), this.attributeMap.set(xx.target, cx));
                    const Ex = mE(this.doc, rx, uE(ox), fx, Kx, this.dataURLOptions);
                    if (Tx && !this.keepIframeSrcFn(fx) && (ox = "rr_src"), cx.attributes[ox] = Ex, null === (Hx = this.generatedAttributes.get(xx.target)) || void 0 === Hx || Hx.delete(ox), "style" === ox) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (xx) {
                        this.unattachedDoc = this.doc
                      }
                      const Ex = this.unattachedDoc.createElement("span"),
                        Hx = Kx.style;
                      xx.oldValue && (Ex.style.cssText = xx.oldValue);
                      for (const xx of Array.from(Hx)) {
                        const Kx = Hx.getPropertyValue(xx),
                          rx = Hx.getPropertyPriority(xx);
                        Kx !== Ex.style.getPropertyValue(xx) || rx !== Ex.style.getPropertyPriority(xx) ? cx.styleDiff[xx] = "" === rx ? Kx : [Kx, rx] : cx._unchangedStyles[xx] = [Kx, rx]
                      }
                      for (const xx of Array.from(Ex.style)) "" === Hx.getPropertyValue(xx) && (cx.styleDiff[xx] = !1)
                    } else if ("open" === ox && "dialog" === rx) {
                      cx.attributes.rr_open_mode = Kx.matches("dialog:modal") ? "modal" : "non-modal";
                      let Ex = this.generatedAttributes.get(xx.target);
                      Ex || (Ex = new Set, this.generatedAttributes.set(xx.target, Ex)), Ex.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (dH(xx.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === xx.target.tagName) return void this.genTextAreaValueMutation(xx.target);
                  xx.addedNodes.forEach((Ex => this.genAdds(Ex, xx.target))), xx.removedNodes.forEach((Ex => {
                    const Hx = this.mirror.getId(Ex),
                      Kx = BE(xx.target) ? this.mirror.getId(nx.host(xx.target)) : this.mirror.getId(xx.target);
                    dH(xx.target, this.blockClass, this.blockSelector, !1) || GH(Ex, this.mirror, this.slimDOMOptions) || ! function(xx, Ex) {
                      return -1 !== Ex.getId(xx)
                    }(Ex, this.mirror) || (this.addedSet.has(Ex) ? (gH(this.addedSet, Ex), this.droppedSet.add(Ex)) : this.addedSet.has(xx.target) && -1 === Hx || uH(xx.target, this.mirror) || (this.movedSet.has(Ex) && this.movedMap[XH(Hx, Kx)] ? gH(this.movedSet, Ex) : (this.removes.push({
                      parentId: Kx,
                      id: Hx,
                      isShadow: !(!BE(xx.target) || !oE(xx.target)) || void 0
                    }), function(xx, Ex) {
                      const Hx = [xx];
                      for (; Hx.length;) {
                        const xx = Hx.pop();
                        Ex.has(xx) || (Ex.add(xx), nx.childNodes(xx).forEach((xx => Hx.push(xx))))
                      }
                    }(Ex, this.removesSubTreeCache))), this.mapRemoves.add(Ex))
                  }))
              }
            })), rE(this, "genAdds", ((xx, Ex) => {
              if (!this.processedNodeManager.inOtherBuffer(xx, this)) {
                if (this.addedSet.has(xx)) return this.addedSet.delete(xx), void this.addedSet.add(xx);
                if (!this.movedSet.has(xx)) {
                  if (this.mirror.hasNode(xx)) {
                    if (GH(xx, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(xx);
                    let Hx = null;
                    Ex && this.mirror.hasNode(Ex) && (Hx = this.mirror.getId(Ex)), Hx && -1 !== Hx && (this.movedMap[XH(this.mirror.getId(xx), Hx)] = !0)
                  } else this.addedSet.add(xx), this.droppedSet.delete(xx);
                  if (!dH(xx, this.blockClass, this.blockSelector, !1)) {
                    if (xx.nodeType === xx.TEXT_NODE) return;
                    const Ex = nx.childNodes(xx);
                    for (let xx = 0, Hx = Ex.length; Hx > xx; xx++) {
                      const Hx = Ex[xx];
                      Hx && this.genAdds(Hx)
                    }
                    if (AH(xx)) {
                      const Ex = nx.childNodes(nx.shadowRoot(xx));
                      for (let Hx = 0, Kx = Ex.length; Kx > Hx; Hx++) {
                        const Kx = Ex[Hx];
                        Kx && (this.processedNodeManager.add(Kx, this), this.genAdds(Kx, xx))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(xx) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Ex => {
              this[Ex] = xx[Ex]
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
            for (const xx of this.mapRemoves) this.mapRemoves.delete(xx), this.mirror.removeNodeFromMap(xx)
          }
          isBlockedAtEmission(xx) {
            const Ex = this.blockClass,
              Hx = Ex && "string" != typeof Ex && (Ex.global || Ex.sticky) ? new RegExp(Ex) : null;
            for (; xx;) {
              if (Hx && (Hx.lastIndex = 0), dH(xx, Hx || Ex, this.blockSelector, !0)) return !0;
              const Kx = "getRootNode" in xx ? nx.getRootNode(xx) : null;
              xx = (null == Kx ? void 0 : Kx.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? nx.host(Kx) : null
            }
            return !1
          }
        };

      function gH(xx, Ex) {
        const Hx = [Ex];
        for (; Hx.length;) {
          const Ex = Hx.pop();
          if (xx.delete(Ex), Ex.nodeType === Ex.TEXT_NODE) continue;
          const Kx = nx.childNodes(Ex);
          for (let xx = 0, rx = Kx.length; rx > xx; xx++) {
            const Ex = Kx[xx];
            Ex && Hx.push(Ex)
          }
        }
      }

      function VH(xx, Ex, Hx) {
        return 0 !== xx.size && function(xx, Ex) {
          const Hx = nx.parentNode(Ex);
          return !!Hx && xx.has(Hx)
        }(xx, Ex)
      }

      function IH(xx, Ex) {
        if (0 === xx.size) return !1;
        let Hx = nx.parentNode(Ex);
        for (; Hx;) {
          if (xx.has(Hx)) return !0;
          Hx = nx.parentNode(Hx)
        }
        return !1
      }
      var lH = function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return DH ? function() {
            try {
              return xx(...arguments)
            } catch (xx) {
              if (DH && !0 === DH(xx, Ex)) return;
              throw xx
            }
          } : xx
        },
        yH = [];

      function UH(xx) {
        try {
          if ("composedPath" in xx) {
            const Ex = xx.composedPath();
            if (Ex.length) return Ex[0]
          } else if ("path" in xx && xx.path.length) return xx.path[0]
        } catch (xx) {}
        return xx && xx.target
      }

      function kH(xx, Ex) {
        const Hx = new qH;
        let Kx;
        Hx.init(xx);
        try {
          Kx = new(bx())(lH(Hx.processMutations.bind(Hx)));
          const rx = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return xx.attributeFilter && xx.attributeFilter.length > 0 && (rx.attributeFilter = xx.attributeFilter), Kx.observe(Ex, rx), yH.push(Hx), {
            observer: Kx,
            buffer: Hx
          }
        } catch (xx) {
          try {
            null == Kx || Kx.disconnect(), Hx.destroy(), Hx.reset()
          } catch (xx) {}
          throw xx
        }
      }

      function MH(xx) {
        let {
          scrollCb: Ex,
          doc: Hx,
          mirror: Kx,
          blockClass: rx,
          blockSelector: vx,
          sampling: Bx
        } = xx;
        const ox = new Map,
          fx = xx => {
            const Bx = UH(xx);
            if (!Bx || dH(Bx, rx, vx, !0)) return;
            const fx = Kx.getId(Bx);
            let cx, Tx;
            if (Bx === Hx && Hx.defaultView) {
              const xx = ZH(Hx.defaultView);
              cx = xx.left, Tx = xx.top
            } else cx = Bx.scrollLeft, Tx = Bx.scrollTop;
            const px = `${cx},${Tx}`;
            ox.get(fx) !== px && (ox.set(fx, px), Ex({
              id: fx,
              x: cx,
              y: Tx
            }))
          },
          cx = [vH("scroll", lH(pH(lH((xx => fx(xx))), Bx.scroll || 100)), Hx)];
        return "onscrollend" in Hx && cx.push(vH("scrollend", lH(fx), Hx)), () => cx.forEach((xx => xx()))
      }

      function JH(xx, Ex) {
        for (let Hx = yH.length - 1; Hx >= 0; Hx--) {
          const Kx = yH[Hx];
          if (!Kx) continue;
          let rx = Kx.bufferBelongsToIframe(xx);
          !rx && Ex && Ex.has(Kx.bufferDoc()) && (rx = !0), rx && (Kx.reset(), yH.splice(Hx, 1))
        }
      }
      var eH = ["INPUT", "TEXTAREA", "SELECT"],
        mH = new WeakMap;

      function LH(xx) {
        return function xx(Ex, Hx) {
          if (NH("CSSGroupingRule") && Ex.parentRule instanceof CSSGroupingRule || NH("CSSMediaRule") && Ex.parentRule instanceof CSSMediaRule || NH("CSSSupportsRule") && Ex.parentRule instanceof CSSSupportsRule || NH("CSSConditionRule") && Ex.parentRule instanceof CSSConditionRule) {
            const Kx = Array.from(Ex.parentRule.cssRules).indexOf(Ex);
            return Hx.unshift(Kx), xx(Ex.parentRule, Hx)
          }
          if (Ex.parentStyleSheet) {
            const xx = Array.from(Ex.parentStyleSheet.cssRules).indexOf(Ex);
            Hx.unshift(xx)
          }
          return Hx
        }(xx, [])
      }

      function OH(xx, Ex, Hx) {
        let Kx, rx;
        return xx ? (xx.ownerNode ? Kx = Ex.getId(xx.ownerNode) : rx = Hx.getId(xx), {
          styleId: rx,
          id: Kx
        }) : {}
      }

      function WH(xx, Ex) {
        let {
          mirror: Hx,
          stylesheetManager: Kx
        } = xx;
        var rx, vx;
        let Bx = null;
        Bx = Hx.getId("#document" === Ex.nodeName ? Ex : nx.host(Ex));
        const ox = "#document" === Ex.nodeName ? null === (rx = Ex.defaultView) || void 0 === rx ? void 0 : rx.Document : null === (vx = Ex.ownerDocument) || void 0 === vx || null === (vx = vx.defaultView) || void 0 === vx ? void 0 : vx.ShadowRoot,
          fx = (null == ox ? void 0 : ox.prototype) ? Object.getOwnPropertyDescriptor(null == ox ? void 0 : ox.prototype, "adoptedStyleSheets") : void 0;
        return null !== Bx && -1 !== Bx && ox && fx ? (Object.defineProperty(Ex, "adoptedStyleSheets", {
          configurable: fx.configurable,
          enumerable: fx.enumerable,
          get() {
            var xx;
            return null === (xx = fx.get) || void 0 === xx ? void 0 : xx.call(this)
          },
          set(xx) {
            let Ex;
            try {
              var Hx;
              Ex = null === (Hx = fx.set) || void 0 === Hx ? void 0 : Hx.call(this, xx)
            } catch (xx) {
              if (xx && "object" == typeof xx && "NotAllowedError" === xx.name) return;
              throw xx
            }
            if (null !== Bx && -1 !== Bx) try {
              Kx.adoptStyleSheets(xx, Bx)
            } catch (xx) {}
            return Ex
          }
        }), lH((() => {
          Object.defineProperty(Ex, "adoptedStyleSheets", {
            configurable: fx.configurable,
            enumerable: fx.enumerable,
            get: fx.get,
            set: fx.set
          })
        }))) : () => {}
      }
      var iH = new Set;

      function zH(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Hx = xx.doc.defaultView;
        if (!Hx) return () => {};
        let rx, vx;
        ! function(xx, Ex) {
          const {
            mutationCb: Hx,
            mousemoveCb: Kx,
            mouseInteractionCb: rx,
            scrollCb: vx,
            viewportResizeCb: Bx,
            inputCb: ox,
            mediaInteractionCb: fx,
            styleSheetRuleCb: cx,
            styleDeclarationCb: Tx,
            canvasMutationCb: px,
            fontCb: hx,
            selectionCb: Px,
            customElementCb: Zx
          } = xx;
          xx.mutationCb = function() {
            Ex.mutation && Ex.mutation(...arguments), Hx(...arguments)
          }, xx.mousemoveCb = function() {
            Ex.mousemove && Ex.mousemove(...arguments), Kx(...arguments)
          }, xx.mouseInteractionCb = function() {
            Ex.mouseInteraction && Ex.mouseInteraction(...arguments), rx(...arguments)
          }, xx.scrollCb = function() {
            Ex.scroll && Ex.scroll(...arguments), vx(...arguments)
          }, xx.viewportResizeCb = function() {
            Ex.viewportResize && Ex.viewportResize(...arguments), Bx(...arguments)
          }, xx.inputCb = function() {
            Ex.input && Ex.input(...arguments), ox(...arguments)
          }, xx.mediaInteractionCb = function() {
            Ex.mediaInteaction && Ex.mediaInteaction(...arguments), fx(...arguments)
          }, xx.styleSheetRuleCb = function() {
            Ex.styleSheetRule && Ex.styleSheetRule(...arguments), cx(...arguments)
          }, xx.styleDeclarationCb = function() {
            Ex.styleDeclaration && Ex.styleDeclaration(...arguments), Tx(...arguments)
          }, xx.canvasMutationCb = function() {
            Ex.canvasMutation && Ex.canvasMutation(...arguments), px(...arguments)
          }, xx.fontCb = function() {
            Ex.font && Ex.font(...arguments), hx(...arguments)
          }, xx.selectionCb = function() {
            Ex.selection && Ex.selection(...arguments), Px(...arguments)
          }, xx.customElementCb = function() {
            Ex.customElement && Ex.customElement(...arguments), Zx(...arguments)
          }
        }(xx, Ex);
        const Bx = [],
          ox = lH((() => {
            try {
              if (vx) try {
                vx.destroy(), vx.reset()
              } finally {
                const xx = yH.indexOf(vx); - 1 !== xx && yH.splice(xx, 1)
              }
              xx.shadowDomManager.resetForDoc(xx.doc), null == rx || rx.disconnect()
            } finally {
              fH(Bx)
            }
          })),
          px = (xx, Ex) => {
            const Hx = lH((() => {
              try {
                return Ex()
              } catch (Ex) {
                throw iH.add(xx), Ex
              }
            }))();
            "function" == typeof Hx && Bx.push(Hx)
          };
        try {
          if (xx.recordDOM && px("mutation", (() => {
              const Ex = kH(xx, xx.doc);
              rx = Ex.observer, vx = Ex.buffer
            })), px("move", (() => function(xx) {
              let {
                mousemoveCb: Ex,
                sampling: Hx,
                doc: Kx,
                mirror: rx
              } = xx;
              if (!1 === Hx.mousemove) return () => {};
              const vx = "number" == typeof Hx.mousemove ? Hx.mousemove : 50,
                Bx = "number" == typeof Hx.mousemoveCallback ? Hx.mousemoveCallback : 500;
              let ox, cx = [];
              const Tx = pH(lH((xx => {
                  const Hx = Date.now() - ox;
                  Ex(cx.map((xx => (xx.timeOffset -= Hx, xx))), xx), cx = [], ox = null
                })), Bx),
                px = lH(pH(lH((xx => {
                  const Ex = UH(xx),
                    {
                      clientX: Hx,
                      clientY: Kx
                    } = aH(xx) ? xx.changedTouches[0] : xx;
                  ox || (ox = PH()), cx.push({
                    x: Hx,
                    y: Kx,
                    id: rx.getId(Ex),
                    timeOffset: PH() - ox
                  }), Tx("undefined" != typeof DragEvent && xx instanceof DragEvent ? fx.Drag : xx instanceof MouseEvent ? fx.MouseMove : fx.TouchMove)
                })), vx, {
                  trailing: !1
                })),
                hx = [vH("mousemove", px, Kx), vH("touchmove", px, Kx), vH("drag", px, Kx)];
              return lH((() => {
                hx.forEach((xx => xx()))
              }))
            }(xx))), px("mouseInteraction", (() => function(xx) {
              let {
                mouseInteractionCb: Ex,
                doc: Hx,
                mirror: rx,
                blockClass: vx,
                blockSelector: Bx,
                sampling: ox
              } = xx;
              if (!1 === ox.mouseInteraction) return () => {};
              const fx = !0 === ox.mouseInteraction || void 0 === ox.mouseInteraction ? {} : ox.mouseInteraction,
                px = [];
              let hx = null;
              return Object.keys(cx).filter((xx => Number.isNaN(Number(xx)) && !xx.endsWith("_Departed") && !1 !== fx[xx])).forEach((xx => {
                let ox = uE(xx);
                const fx = (xx => Hx => {
                  const ox = UH(Hx);
                  if (dH(ox, vx, Bx, !0)) return;
                  let fx = null,
                    px = xx;
                  if ("pointerType" in Hx) {
                    switch (Hx.pointerType) {
                      case "mouse":
                        fx = Tx.Mouse;
                        break;
                      case "touch":
                        fx = Tx.Touch;
                        break;
                      case "pen":
                        fx = Tx.Pen
                    }
                    fx === Tx.Touch && (cx[xx] === cx.MouseDown ? px = "TouchStart" : cx[xx] === cx.MouseUp && (px = "TouchEnd"))
                  } else aH(Hx) && (fx = Tx.Touch);
                  null !== fx ? (hx = fx, (px.startsWith("Touch") && fx === Tx.Touch || px.startsWith("Mouse") && fx === Tx.Mouse) && (fx = null)) : cx[xx] === cx.Click && (fx = hx, hx = null);
                  const Px = aH(Hx) ? Hx.changedTouches[0] : Hx;
                  if (!Px) return;
                  const Zx = rx.getId(ox),
                    {
                      clientX: jx,
                      clientY: Yx
                    } = Px;
                  lH(Ex)(Kx({
                    type: cx[px],
                    id: Zx,
                    x: jx,
                    y: Yx
                  }, null !== fx && {
                    pointerType: fx
                  }))
                })(xx);
                if (window.PointerEvent) switch (cx[xx]) {
                  case cx.MouseDown:
                  case cx.MouseUp:
                    ox = ox.replace("mouse", "pointer");
                    break;
                  case cx.TouchStart:
                  case cx.TouchEnd:
                    return
                }
                px.push(vH(ox, fx, Hx))
              })), lH((() => {
                px.forEach((xx => xx()))
              }))
            }(xx))), px("scroll", (() => MH(xx))), px("viewportResize", (() => function(xx, Ex) {
              let {
                viewportResizeCb: Hx
              } = xx, {
                win: Kx
              } = Ex, rx = -1, vx = -1;
              return vH("resize", lH(pH(lH((() => {
                const xx = jH(),
                  Ex = YH();
                rx === xx && vx === Ex || (Hx({
                  width: Number(Ex),
                  height: Number(xx)
                }), rx = xx, vx = Ex)
              })), 200)), Kx)
            }(xx, {
              win: Hx
            }))), px("input", (() => function(xx) {
              let {
                inputCb: Ex,
                doc: Hx,
                mirror: rx,
                blockClass: vx,
                blockSelector: Bx,
                ignoreClass: ox,
                ignoreSelector: fx,
                maskInputOptions: cx,
                maskInputFn: Tx,
                sampling: px,
                userTriggeredOnInput: hx
              } = xx;

              function Px(xx) {
                let Ex = UH(xx);
                const Kx = xx.isTrusted,
                  rx = Hx.defaultView;
                if (Ex && rx && !(Ex instanceof rx.HTMLElement)) return;
                const px = Ex && Ex.tagName;
                if (Ex && "OPTION" === px && (Ex = nx.parentElement(Ex)), !Ex || !px || 0 > eH.indexOf(px) || dH(Ex, vx, Bx, !0)) return;
                if (Ex.classList.contains(ox) || fx && Ex.matches(fx)) return;
                let Px = Ex.value,
                  jx = !1;
                const Yx = AE(Ex) || "";
                "radio" === Yx || "checkbox" === Yx ? jx = Ex.checked : (cx[px.toLowerCase()] || cx[Yx]) && (Px = GE({
                  element: Ex,
                  maskInputOptions: cx,
                  tagName: px,
                  type: Yx,
                  value: Px,
                  maskInputFn: Tx
                })), Zx(Ex, hx ? {
                  text: Px,
                  isChecked: jx,
                  userTriggered: Kx
                } : {
                  text: Px,
                  isChecked: jx
                });
                const Sx = Ex.name;
                "radio" === Yx && Sx && jx && Hx.querySelectorAll(`input[type="radio"][name="${Sx}"]`).forEach((xx => {
                  if (xx !== Ex) {
                    const Ex = xx.value;
                    Zx(xx, hx ? {
                      text: Ex,
                      isChecked: !jx,
                      userTriggered: !1
                    } : {
                      text: Ex,
                      isChecked: !jx
                    })
                  }
                }))
              }

              function Zx(xx, Hx) {
                const vx = mH.get(xx);
                if (!vx || vx.text !== Hx.text || vx.isChecked !== Hx.isChecked) {
                  mH.set(xx, Hx);
                  const vx = rx.getId(xx);
                  lH(Ex)(Kx(Kx({}, Hx), {}, {
                    id: vx
                  }))
                }
              }
              const jx = ("last" === px.input ? ["change"] : ["input", "change"]).map((xx => vH(xx, lH(Px), Hx))),
                Yx = Hx.defaultView;
              if (!Yx) return () => {
                jx.forEach((xx => xx()))
              };
              const Sx = Yx.Object.getOwnPropertyDescriptor(Yx.HTMLInputElement.prototype, "value");
              return Sx && Sx.set && jx.push(...[
                [Yx.HTMLInputElement.prototype, "value"],
                [Yx.HTMLInputElement.prototype, "checked"],
                [Yx.HTMLSelectElement.prototype, "value"],
                [Yx.HTMLTextAreaElement.prototype, "value"],
                [Yx.HTMLSelectElement.prototype, "selectedIndex"],
                [Yx.HTMLOptionElement.prototype, "selected"]
              ].map((xx => hH(xx[0], xx[1], {
                set() {
                  lH(Px)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Yx)))), lH((() => {
                fH(jx)
              }))
            }(xx))), px("mediaInteraction", (() => function(xx) {
              let {
                mediaInteractionCb: Ex,
                blockClass: Hx,
                blockSelector: Kx,
                mirror: rx,
                sampling: vx,
                doc: Bx
              } = xx;
              const ox = lH((xx => pH(lH((vx => {
                  const Bx = UH(vx);
                  if (!Bx || dH(Bx, Hx, Kx, !0)) return;
                  const {
                    currentTime: ox,
                    volume: fx,
                    muted: cx,
                    playbackRate: Tx,
                    loop: px
                  } = Bx;
                  Ex({
                    type: xx,
                    id: rx.getId(Bx),
                    currentTime: ox,
                    volume: fx,
                    muted: cx,
                    playbackRate: Tx,
                    loop: px
                  })
                })), vx.media || 500))),
                fx = [vH("play", ox(hx.Play), Bx), vH("pause", ox(hx.Pause), Bx), vH("seeked", ox(hx.Seeked), Bx), vH("volumechange", ox(hx.VolumeChange), Bx), vH("ratechange", ox(hx.RateChange), Bx)];
              return lH((() => {
                fx.forEach((xx => xx()))
              }))
            }(xx))), xx.recordDOM) {
            const Ex = function(xx) {
              const Ex = new Map,
                Hx = new Set;
              let Kx = !0;
              const rx = xx => {
                  if (Kx) try {
                    xx()
                  } catch (xx) {}
                },
                vx = xx => {
                  var Hx;
                  const Kx = Ex.get(xx);
                  if (Kx) {
                    for (; null === (Hx = Kx[0]) || void 0 === Hx ? void 0 : Hx.ready;) {
                      const xx = Kx.shift();
                      (null == xx ? void 0 : xx.emit) && rx(xx.emit)
                    }
                    0 === Kx.length && Ex.delete(xx)
                  }
                };
              return {
                queueMutation(xx, Hx) {
                  if (!xx) return void rx(Hx);
                  const Kx = Ex.get(xx);
                  Kx ? (Kx.push({
                    emit: Hx,
                    ready: !0
                  }), vx(xx)) : rx(Hx)
                },
                queuePendingMutation(Bx, ox, fx) {
                  if (!Kx) return () => {};
                  let cx = Ex.get(Bx);
                  cx || (cx = [], Ex.set(Bx, cx));
                  const Tx = {
                    emit: ox,
                    ready: !1
                  };
                  cx.push(Tx);
                  let px, hx = !1,
                    Px = !1;
                  const Zx = () => {
                    hx || Px || (hx = !0, void 0 !== px && Hx.delete(px), Tx.ready = !0, Tx.emit = void 0, vx(Bx))
                  };
                  try {
                    px = xx.setTimeout(Zx, 5e3), hx || Px ? xx.clearTimeout(px) : Hx.add(px)
                  } catch (xx) {
                    Zx()
                  }
                  return Ex => {
                    !Px && Kx && (Px = !0, void 0 !== px && (xx.clearTimeout(px), Hx.delete(px)), hx ? Ex && rx(fx) : (Tx.ready = !0, Ex || (Tx.emit = void 0), vx(Bx)))
                  }
                },
                reset() {
                  Kx = !1, Hx.forEach((Ex => xx.clearTimeout(Ex))), Hx.clear(), Ex.clear()
                }
              }
            }(Hx);
            Bx.push(Ex.reset), px("styleSheet", (() => function(xx, Ex) {
              let {
                styleSheetRuleCb: Hx,
                mirror: Kx,
                stylesheetManager: rx
              } = xx, {
                win: vx,
                mutationQueue: Bx
              } = Ex;
              if (!vx.CSSStyleSheet || !vx.CSSStyleSheet.prototype) return () => {};
              const ox = vx.CSSStyleSheet.prototype.insertRule;
              vx.CSSStyleSheet.prototype.insertRule = new Proxy(ox, {
                apply: lH(((xx, Ex, vx) => {
                  const [ox] = vx, fx = xx.apply(Ex, vx);
                  rx.onCssomSheetMutation(Ex);
                  const {
                    id: cx,
                    styleId: Tx
                  } = OH(Ex, Kx, rx.styleMirror);
                  return (cx && -1 !== cx || Tx && -1 !== Tx) && Bx.queueMutation(Ex, (() => Hx({
                    id: cx,
                    styleId: Tx,
                    adds: [{
                      rule: ox,
                      index: fx
                    }]
                  }))), fx
                }), "host")
              }), vx.CSSStyleSheet.prototype.addRule = function(xx, Ex) {
                let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return vx.CSSStyleSheet.prototype.insertRule.apply(this, [`${xx} { ${Ex} }`, Hx])
              };
              const fx = vx.CSSStyleSheet.prototype.deleteRule;
              let cx, Tx;
              vx.CSSStyleSheet.prototype.deleteRule = new Proxy(fx, {
                apply: lH(((xx, Ex, vx) => {
                  const [ox] = vx, fx = xx.apply(Ex, vx);
                  rx.onCssomSheetMutation(Ex);
                  const {
                    id: cx,
                    styleId: Tx
                  } = OH(Ex, Kx, rx.styleMirror);
                  return (cx && -1 !== cx || Tx && -1 !== Tx) && Bx.queueMutation(Ex, (() => Hx({
                    id: cx,
                    styleId: Tx,
                    removes: [{
                      index: ox
                    }]
                  }))), fx
                }), "host")
              }), vx.CSSStyleSheet.prototype.removeRule = function(xx) {
                return vx.CSSStyleSheet.prototype.deleteRule.apply(this, [xx])
              }, vx.CSSStyleSheet.prototype.replace && (cx = vx.CSSStyleSheet.prototype.replace, vx.CSSStyleSheet.prototype.replace = new Proxy(cx, {
                apply: lH(((xx, Ex, vx) => {
                  const [ox] = vx, fx = xx.apply(Ex, vx);
                  try {
                    const xx = null == fx ? void 0 : fx.then;
                    if (Ex.ownerNode || !fx || "function" != typeof xx) return fx;
                    rx.onCssomSheetMutation(Ex);
                    const {
                      id: vx,
                      styleId: cx
                    } = OH(Ex, Kx, rx.styleMirror);
                    if (!(vx && -1 !== vx || cx && -1 !== cx)) return fx;
                    const Tx = Bx.queuePendingMutation(Ex, (() => Hx({
                      id: vx,
                      styleId: cx,
                      replace: ox
                    })), (() => {
                      const xx = pE(Ex);
                      null !== xx && Hx({
                        id: vx,
                        styleId: cx,
                        replace: xx
                      })
                    }));
                    try {
                      xx.call(fx, (() => Tx(!0)), (() => Tx(!1)))
                    } catch (Hx) {
                      Tx(!1)
                    }
                  } catch (Hx) {}
                  return fx
                }), "host")
              })), vx.CSSStyleSheet.prototype.replaceSync && (Tx = vx.CSSStyleSheet.prototype.replaceSync, vx.CSSStyleSheet.prototype.replaceSync = new Proxy(Tx, {
                apply: lH(((xx, Ex, vx) => {
                  const [ox] = vx, fx = xx.apply(Ex, vx);
                  rx.onCssomSheetMutation(Ex);
                  const {
                    id: cx,
                    styleId: Tx
                  } = OH(Ex, Kx, rx.styleMirror);
                  return (cx && -1 !== cx || Tx && -1 !== Tx) && Bx.queueMutation(Ex, (() => Hx({
                    id: cx,
                    styleId: Tx,
                    replaceSync: ox
                  }))), fx
                }), "host")
              }));
              const px = {};
              CH("CSSGroupingRule") ? px.CSSGroupingRule = vx.CSSGroupingRule : (CH("CSSMediaRule") && (px.CSSMediaRule = vx.CSSMediaRule), CH("CSSConditionRule") && (px.CSSConditionRule = vx.CSSConditionRule), CH("CSSSupportsRule") && (px.CSSSupportsRule = vx.CSSSupportsRule));
              const hx = {};
              return Object.entries(px).forEach((xx => {
                let [Ex, vx] = xx;
                hx[Ex] = {
                  insertRule: vx.prototype.insertRule,
                  deleteRule: vx.prototype.deleteRule
                }, vx.prototype.insertRule = new Proxy(hx[Ex].insertRule, {
                  apply: lH(((xx, Ex, vx) => {
                    const [ox] = vx, fx = xx.apply(Ex, vx);
                    rx.onCssomSheetMutation(Ex.parentStyleSheet);
                    const {
                      id: cx,
                      styleId: Tx
                    } = OH(Ex.parentStyleSheet, Kx, rx.styleMirror);
                    if (Ex.parentStyleSheet && (cx && -1 !== cx || Tx && -1 !== Tx)) {
                      const xx = [...LH(Ex), fx];
                      Bx.queueMutation(Ex.parentStyleSheet, (() => Hx({
                        id: cx,
                        styleId: Tx,
                        adds: [{
                          rule: ox,
                          index: xx
                        }]
                      })))
                    }
                    return fx
                  }), "host")
                }), vx.prototype.deleteRule = new Proxy(hx[Ex].deleteRule, {
                  apply: lH(((xx, Ex, vx) => {
                    const [ox] = vx, fx = xx.apply(Ex, vx);
                    rx.onCssomSheetMutation(Ex.parentStyleSheet);
                    const {
                      id: cx,
                      styleId: Tx
                    } = OH(Ex.parentStyleSheet, Kx, rx.styleMirror);
                    if (Ex.parentStyleSheet && (cx && -1 !== cx || Tx && -1 !== Tx)) {
                      const xx = [...LH(Ex), ox];
                      Bx.queueMutation(Ex.parentStyleSheet, (() => Hx({
                        id: cx,
                        styleId: Tx,
                        removes: [{
                          index: xx
                        }]
                      })))
                    }
                    return fx
                  }), "host")
                })
              })), lH((() => {
                vx.CSSStyleSheet.prototype.insertRule = ox, vx.CSSStyleSheet.prototype.deleteRule = fx, cx && (vx.CSSStyleSheet.prototype.replace = cx), Tx && (vx.CSSStyleSheet.prototype.replaceSync = Tx), Object.entries(px).forEach((xx => {
                  let [Ex, Hx] = xx;
                  Hx.prototype.insertRule = hx[Ex].insertRule, Hx.prototype.deleteRule = hx[Ex].deleteRule
                }))
              }))
            }(xx, {
              win: Hx,
              mutationQueue: Ex
            }))), px("adoptedStyleSheet", (() => WH(xx, xx.doc))), px("styleDeclaration", (() => function(xx, Ex) {
              let {
                styleDeclarationCb: Hx,
                mirror: Kx,
                ignoreCSSAttributes: rx,
                stylesheetManager: vx
              } = xx, {
                win: Bx,
                mutationQueue: ox
              } = Ex;
              const fx = Bx.CSSStyleDeclaration.prototype.setProperty;
              Bx.CSSStyleDeclaration.prototype.setProperty = new Proxy(fx, {
                apply: lH(((xx, Ex, Bx) => {
                  var fx;
                  const [cx, Tx, px] = Bx, hx = xx.apply(Ex, Bx);
                  if (rx.has(cx)) return hx;
                  const Px = null === (fx = Ex.parentRule) || void 0 === fx ? void 0 : fx.parentStyleSheet;
                  vx.onCssomSheetMutation(Px);
                  const {
                    id: Zx,
                    styleId: jx
                  } = OH(Px, Kx, vx.styleMirror);
                  if (Zx && -1 !== Zx || jx && -1 !== jx) {
                    const xx = LH(Ex.parentRule);
                    ox.queueMutation(Px, (() => Hx({
                      id: Zx,
                      styleId: jx,
                      set: {
                        property: cx,
                        value: Tx,
                        priority: px
                      },
                      index: xx
                    })))
                  }
                  return hx
                }), "host")
              });
              const cx = Bx.CSSStyleDeclaration.prototype.removeProperty;
              return Bx.CSSStyleDeclaration.prototype.removeProperty = new Proxy(cx, {
                apply: lH(((xx, Ex, Bx) => {
                  var fx;
                  const [cx] = Bx, Tx = xx.apply(Ex, Bx);
                  if (rx.has(cx)) return Tx;
                  const px = null === (fx = Ex.parentRule) || void 0 === fx ? void 0 : fx.parentStyleSheet;
                  vx.onCssomSheetMutation(px);
                  const {
                    id: hx,
                    styleId: Px
                  } = OH(px, Kx, vx.styleMirror);
                  if (hx && -1 !== hx || Px && -1 !== Px) {
                    const xx = LH(Ex.parentRule);
                    ox.queueMutation(px, (() => Hx({
                      id: hx,
                      styleId: Px,
                      remove: {
                        property: cx
                      },
                      index: xx
                    })))
                  }
                  return Tx
                }), "host")
              }), lH((() => {
                Bx.CSSStyleDeclaration.prototype.setProperty = fx, Bx.CSSStyleDeclaration.prototype.removeProperty = cx
              }))
            }(xx, {
              win: Hx,
              mutationQueue: Ex
            }))), xx.collectFonts && px("font", (() => function(xx) {
              let {
                fontCb: Ex,
                doc: Hx
              } = xx;
              const Kx = Hx.defaultView;
              if (!Kx) return () => {};
              const rx = [],
                vx = new WeakMap,
                Bx = Kx.FontFace;
              Kx.FontFace = function(xx, Ex, Hx) {
                const Kx = new Bx(xx, Ex, Hx);
                return vx.set(Kx, {
                  family: xx,
                  buffer: "string" != typeof Ex,
                  descriptors: Hx,
                  fontSource: "string" == typeof Ex ? Ex : JSON.stringify(Array.from(new Uint8Array(Ex)))
                }), Kx
              };
              const ox = Qx(Hx.fonts, "add", (function(xx) {
                return function(Hx) {
                  return setTimeout(lH((() => {
                    const xx = vx.get(Hx);
                    xx && (Ex(xx), vx.delete(Hx))
                  })), 0), xx.apply(this, [Hx])
                }
              }));
              return rx.push((() => {
                Kx.FontFace = Bx
              })), rx.push(ox), lH((() => {
                rx.forEach((xx => xx()))
              }))
            }(xx)))
          }
          px("selection", (() => function(xx) {
            const {
              doc: Ex,
              mirror: Hx,
              blockClass: Kx,
              blockSelector: rx,
              selectionCb: vx
            } = xx;
            let Bx = !0;
            const ox = lH((() => {
              const xx = Ex.getSelection();
              if (!xx || Bx && (null == xx ? void 0 : xx.isCollapsed)) return;
              Bx = xx.isCollapsed || !1;
              const ox = [],
                fx = xx.rangeCount || 0;
              for (let Ex = 0; fx > Ex; Ex++) {
                const {
                  startContainer: vx,
                  startOffset: Bx,
                  endContainer: fx,
                  endOffset: cx
                } = xx.getRangeAt(Ex);
                dH(vx, Kx, rx, !0) || dH(fx, Kx, rx, !0) || ox.push({
                  start: Hx.getId(vx),
                  startOffset: Bx,
                  end: Hx.getId(fx),
                  endOffset: cx
                })
              }
              vx({
                Ph: ox
              })
            }));
            return ox(), vH("selectionchange", ox)
          }(xx))), px("customElement", (() => function(xx) {
            let {
              doc: Ex,
              customElementCb: Hx
            } = xx;
            const Kx = Ex.defaultView;
            return Kx && Kx.customElements ? Qx(Kx.customElements, "define", (function(xx) {
              return function(Ex, Kx, rx) {
                try {
                  Hx({
                    define: {
                      name: Ex
                    }
                  })
                } catch (xx) {
                  console.warn(`Custom element callback failed for ${Ex}`)
                }
                return xx.apply(this, [Ex, Kx, rx])
              }
            })) : () => {}
          }(xx)));
          for (const Ex of xx.plugins) px(`plugin:${Ex.name}`, (() => Ex.observer(Ex.callback, Hx, Ex.options)))
        } catch (xx) {
          try {
            ox()
          } catch (xx) {}
          throw xx
        }
        return ox
      }

      function NH(xx) {
        return void 0 !== window[xx]
      }

      function CH(xx) {
        return Boolean(void 0 !== window[xx] && window[xx].prototype && "insertRule" in window[xx].prototype && "deleteRule" in window[xx].prototype)
      }
      var sH = class {
          constructor(xx) {
            rE(this, "generateIdFn", void 0), rE(this, "iframeRemoteIdToLocalIdMap", new WeakMap), rE(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = xx
          }
          getId(xx, Ex, Hx, Kx) {
            if (0 > Ex) return Ex;
            const rx = Hx || this.getRemoteIdToLocalIdMap(xx),
              vx = Kx || this.getLocalIdToRemoteIdMap(xx);
            let Bx = rx.get(Ex);
            return void 0 === Bx && (Bx = this.generateIdFn(), rx.set(Ex, Bx), vx.set(Bx, Ex)), Bx
          }
          getIds(xx, Ex) {
            const Hx = this.getRemoteIdToLocalIdMap(xx),
              Kx = this.getLocalIdToRemoteIdMap(xx);
            return Ex.map((Ex => this.getId(xx, Ex, Hx, Kx)))
          }
          getRemoteId(xx, Ex, Hx) {
            var Kx;
            return "number" != typeof Ex || 0 > Ex ? Ex : null !== (Kx = (Hx || this.getLocalIdToRemoteIdMap(xx)).get(Ex)) && void 0 !== Kx ? Kx : -1
          }
          getRemoteIds(xx, Ex) {
            const Hx = this.getLocalIdToRemoteIdMap(xx);
            return Ex.map((Ex => this.getRemoteId(xx, Ex, Hx)))
          }
          reset(xx) {
            if (!xx) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(xx), this.iframeLocalIdToRemoteIdMap.delete(xx)
          }
          getRemoteIdToLocalIdMap(xx) {
            let Ex = this.iframeRemoteIdToLocalIdMap.get(xx);
            return Ex || (Ex = new Map, this.iframeRemoteIdToLocalIdMap.set(xx, Ex)), Ex
          }
          getLocalIdToRemoteIdMap(xx) {
            let Ex = this.iframeLocalIdToRemoteIdMap.get(xx);
            return Ex || (Ex = new Map, this.iframeLocalIdToRemoteIdMap.set(xx, Ex)), Ex
          }
        },
        xK = class {
          constructor(xx) {
            rE(this, "iframes", new WeakMap), rE(this, "crossOriginIframeMap", new WeakMap), rE(this, "crossOriginIframeMirror", new sH(IE)), rE(this, "crossOriginIframeStyleMirror", void 0), rE(this, "crossOriginIframeRootIdMap", new WeakMap), rE(this, "mirror", void 0), rE(this, "mutationCb", void 0), rE(this, "wrappedEmit", void 0), rE(this, "loadListener", void 0), rE(this, "pageHideListener", void 0), rE(this, "stylesheetManager", void 0), rE(this, "recordCrossOriginIframes", void 0), rE(this, "messageHandler", void 0), rE(this, "nestedIframeListeners", new Map), rE(this, "attachedWindows", new WeakMap), rE(this, "attachedDocuments", new WeakMap), rE(this, "attachedIframes", new Map), rE(this, "loadListenerDisposers", new WeakMap), rE(this, "iframeElementsById", new Map), rE(this, "pageHideHandlers", new WeakMap), this.mutationCb = xx.mutationCb, this.wrappedEmit = xx.wrappedEmit, this.stylesheetManager = xx.stylesheetManager, this.recordCrossOriginIframes = xx.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new sH(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = xx.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(xx) {
            this.iframes.set(xx, !0), xx.contentWindow && this.crossOriginIframeMap.set(xx.contentWindow, xx)
          }
          registerLoadListenerDisposer(xx, Ex) {
            let Hx = this.loadListenerDisposers.get(xx);
            Hx || (Hx = new Set, this.loadListenerDisposers.set(xx, Hx)), Hx.add(Ex);
            const Kx = this.mirror.getId(xx); - 1 !== Kx && this.iframeElementsById.set(Kx, xx)
          }
          getIframeElementById(xx) {
            var Ex, Hx, Kx;
            return null !== (Ex = null !== (Hx = null === (Kx = this.attachedIframes.get(xx)) || void 0 === Kx ? void 0 : Kx.element) && void 0 !== Hx ? Hx : this.iframeElementsById.get(xx)) && void 0 !== Ex ? Ex : null
          }
          forgetIframeId(xx) {
            this.attachedIframes.delete(xx), this.iframeElementsById.delete(xx)
          }
          disposeLoadListeners(xx) {
            const Ex = this.loadListenerDisposers.get(xx);
            Ex && (Ex.forEach((xx => oH(xx))), this.loadListenerDisposers.delete(xx))
          }
          removePageHideListener(xx) {
            const Ex = this.pageHideHandlers.get(xx);
            Ex && (Ex.forEach((xx => {
              let {
                win: Ex,
                handler: Hx
              } = xx;
              BH(Ex, "pagehide", Hx)
            })), this.pageHideHandlers.delete(xx))
          }
          addLoadListener(xx) {
            this.loadListener = xx
          }
          addPageHideListener(xx) {
            this.pageHideListener = xx
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(xx, Ex) {
            const Hx = this.mirror.getId(xx);
            return this.attachedIframes.set(Hx, {
              element: xx,
              content: Ex
            }), Hx
          }
          attachIframe(xx, Ex) {
            var Hx;
            const Kx = this.trackIframeContent(xx, Ex);
            if (xx.contentDocument) {
              let Ex = this.attachedDocuments.get(xx);
              Ex || (Ex = new Set, this.attachedDocuments.set(xx, Ex)), Ex.add(xx.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Kx,
                nextId: null,
                node: Ex
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const rx = xx.contentWindow;
            if (this.recordCrossOriginIframes && rx && !this.nestedIframeListeners.has(rx)) {
              const Ex = this.handleMessage.bind(this);
              oH((() => {
                rx.addEventListener("message", Ex), this.nestedIframeListeners.set(rx, Ex);
                let Hx = this.attachedWindows.get(xx);
                Hx || (Hx = new Set, this.attachedWindows.set(xx, Hx)), Hx.add(rx)
              }))
            }
            oH((() => {
              const Ex = xx.contentWindow;
              if (!Ex) return;
              let Hx = this.pageHideHandlers.get(xx);
              if (Hx)
                for (const xx of Hx)
                  if (xx.win === Ex) return;
              const Kx = () => {
                var Ex;
                null === (Ex = this.pageHideListener) || void 0 === Ex || Ex.call(this, xx), xx.contentDocument && this.mirror.removeNodeFromMap(xx.contentDocument)
              };
              Ex.addEventListener("pagehide", Kx), Hx || (Hx = new Set, this.pageHideHandlers.set(xx, Hx)), Hx.add({
                win: Ex,
                handler: Kx
              })
            })), null === (Hx = this.loadListener) || void 0 === Hx || Hx.call(this, xx), xx.contentDocument && xx.contentDocument.adoptedStyleSheets && xx.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(xx.contentDocument.adoptedStyleSheets, this.mirror.getId(xx.contentDocument))
          }
          handleMessage(xx) {
            const Ex = xx;
            if ("rrweb" !== Ex.data.type || Ex.origin !== Ex.data.origin) return;
            if (!xx.source) return;
            const Hx = this.crossOriginIframeMap.get(xx.source);
            if (!Hx) return;
            const Kx = this.transformCrossOriginEvent(Hx, Ex.data.event);
            Kx && this.wrappedEmit(Kx, Ex.data.isCheckout)
          }
          transformCrossOriginEvent(xx, Ex) {
            switch (Ex.type) {
              case ox.FullSnapshot: {
                this.crossOriginIframeMirror.reset(xx), this.crossOriginIframeStyleMirror.reset(xx), this.replaceIdOnNode(Ex.data.node, xx);
                const Hx = Ex.data.node.id;
                return this.crossOriginIframeRootIdMap.set(xx, Hx), this.patchRootIdOnNode(Ex.data.node, Hx), this.trackIframeContent(xx, Ex.data.node), {
                  timestamp: Ex.timestamp,
                  type: ox.IncrementalSnapshot,
                  data: {
                    source: fx.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(xx),
                      nextId: null,
                      node: Ex.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case ox.Meta:
              case ox.Load:
              case ox.DomContentLoaded:
                return !1;
              case ox.Plugin:
                return Ex;
              case ox.Custom:
                return this.replaceIds(Ex.data.payload, xx, ["id", "parentId", "previousId", "nextId"]), Ex;
              case ox.IncrementalSnapshot:
                switch (Ex.data.source) {
                  case fx.Mutation:
                    return Ex.data.adds.forEach((Ex => {
                      this.replaceIds(Ex, xx, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Ex.node, xx);
                      const Hx = this.crossOriginIframeRootIdMap.get(xx);
                      Hx && this.patchRootIdOnNode(Ex.node, Hx)
                    })), Ex.data.removes.forEach((Ex => {
                      this.replaceIds(Ex, xx, ["parentId", "id"])
                    })), Ex.data.attributes.forEach((Ex => {
                      this.replaceIds(Ex, xx, ["id"])
                    })), Ex.data.texts.forEach((Ex => {
                      this.replaceIds(Ex, xx, ["id"])
                    })), Ex;
                  case fx.Drag:
                  case fx.TouchMove:
                  case fx.MouseMove:
                    return Ex.data.positions.forEach((Ex => {
                      this.replaceIds(Ex, xx, ["id"])
                    })), Ex;
                  case fx.ViewportResize:
                    return !1;
                  case fx.MediaInteraction:
                  case fx.MouseInteraction:
                  case fx.Scroll:
                  case fx.CanvasMutation:
                  case fx.Input:
                    return this.replaceIds(Ex.data, xx, ["id"]), Ex;
                  case fx.StyleSheetRule:
                  case fx.StyleDeclaration:
                    return this.replaceIds(Ex.data, xx, ["id"]), this.replaceStyleIds(Ex.data, xx, ["styleId"]), Ex;
                  case fx.Font:
                    return Ex;
                  case fx.Selection:
                    return Ex.data.Ph.forEach((Ex => {
                      this.replaceIds(Ex, xx, ["start", "end"])
                    })), Ex;
                  case fx.AdoptedStyleSheet:
                    var Hx;
                    return this.replaceIds(Ex.data, xx, ["id"]), this.replaceStyleIds(Ex.data, xx, ["styleIds"]), null === (Hx = Ex.data.styles) || void 0 === Hx || Hx.forEach((Ex => {
                      this.replaceStyleIds(Ex, xx, ["styleId"])
                    })), Ex
                }
            }
            return !1
          }
          replace(xx, Ex, Hx, Kx) {
            for (const rx of Kx)(Array.isArray(Ex[rx]) || "number" == typeof Ex[rx]) && (Ex[rx] = Array.isArray(Ex[rx]) ? xx.getIds(Hx, Ex[rx]) : xx.getId(Hx, Ex[rx]));
            return Ex
          }
          replaceIds(xx, Ex, Hx) {
            return this.replace(this.crossOriginIframeMirror, xx, Ex, Hx)
          }
          replaceStyleIds(xx, Ex, Hx) {
            return this.replace(this.crossOriginIframeStyleMirror, xx, Ex, Hx)
          }
          replaceIdOnNode(xx, Ex) {
            this.replaceIds(xx, Ex, ["id", "rootId"]), "childNodes" in xx && xx.childNodes.forEach((xx => {
              this.replaceIdOnNode(xx, Ex)
            }))
          }
          patchRootIdOnNode(xx, Ex) {
            xx.type === Px.Document || xx.rootId || (xx.rootId = Ex), "childNodes" in xx && xx.childNodes.forEach((xx => {
              this.patchRootIdOnNode(xx, Ex)
            }))
          }
          removeIframeById(xx) {
            const Ex = this.attachedIframes.get(xx),
              Hx = (null == Ex ? void 0 : Ex.element) || this.iframeElementsById.get(xx) || this.mirror.HJ(xx);
            if (this.iframeElementsById.delete(xx), Hx) {
              const xx = Hx.contentWindow,
                Ex = this.attachedWindows.get(Hx);
              Ex && (Ex.forEach((xx => {
                const Ex = this.nestedIframeListeners.get(xx);
                Ex && (BH(xx, "message", Ex), this.nestedIframeListeners.delete(xx)), this.crossOriginIframeMap.delete(xx)
              })), this.attachedWindows.delete(Hx)), xx && this.nestedIframeListeners.has(xx) && (BH(xx, "message", this.nestedIframeListeners.get(xx)), this.nestedIframeListeners.delete(xx)), xx && this.crossOriginIframeMap.delete(xx), this.iframes.delete(Hx), this.disposeLoadListeners(Hx), this.removePageHideListener(Hx);
              const Kx = this.attachedDocuments.get(Hx);
              Kx && (Kx.forEach((xx => {
                oH((() => this.mirror.removeNodeFromMap(xx)))
              })), oH((() => JH(Hx, Kx))), this.attachedDocuments.delete(Hx))
            }
            Ex && this.attachedIframes.delete(xx)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const xx = [];
            this.attachedIframes.forEach(((Ex, Hx) => {
              this.mirror.has(Hx) || xx.push(Hx)
            })), xx.forEach((xx => this.removeIframeById(xx)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((xx, Ex) => {
              let {
                content: Hx
              } = xx;
              this.mirror.has(Ex) ? this.mutationCb({
                adds: [{
                  parentId: Ex,
                  nextId: null,
                  node: Hx
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Ex)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && BH(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((xx, Ex) => {
              BH(Ex, "message", xx)
            })), this.nestedIframeListeners.clear();
            const xx = new Set;
            this.iframeElementsById.forEach((Ex => xx.add(Ex))), this.attachedIframes.forEach((Ex => {
              let {
                element: Hx
              } = Ex;
              return xx.add(Hx)
            })), xx.forEach((xx => {
              this.disposeLoadListeners(xx), this.removePageHideListener(xx)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        EK = class {
          constructor(xx) {
            rE(this, "shadowDoms", new WeakSet), rE(this, "mutationCb", void 0), rE(this, "scrollCb", void 0), rE(this, "bypassOptions", void 0), rE(this, "mirror", void 0), rE(this, "restoreHandlers", []), this.mutationCb = xx.mutationCb, this.scrollCb = xx.scrollCb, this.bypassOptions = xx.bypassOptions, this.mirror = xx.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(xx, Ex) {
            var Hx, rx;
            if (!oE(xx)) return;
            if (this.shadowDoms.has(xx)) return;
            this.shadowDoms.add(xx);
            const vx = null !== (Hx = null === (rx = nx.host(xx)) || void 0 === rx ? void 0 : rx.ownerDocument) && void 0 !== Hx ? Hx : Ex,
              {
                observer: Bx,
                buffer: ox
              } = kH(Kx(Kx({}, this.bypassOptions), {}, {
                doc: vx,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), xx);
            this.restoreHandlers.push({
              doc: vx,
              handler() {
                Bx.disconnect(), ox.destroy(), ox.releaseCanvasManager();
                const xx = yH.indexOf(ox); - 1 !== xx && yH.splice(xx, 1)
              }
            }), this.restoreHandlers.push({
              doc: vx,
              handler: MH(Kx(Kx({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: xx,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              xx.adoptedStyleSheets && xx.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(xx.adoptedStyleSheets, this.mirror.getId(nx.host(xx))), this.restoreHandlers.push({
                doc: vx,
                handler: WH({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, xx)
              })
            }), 0)
          }
          observeAttachShadow(xx) {
            oH((() => {
              const Ex = xx.contentWindow,
                Hx = xx.contentDocument;
              Ex && Hx && this.patchAttachShadow(Ex.Element, Hx)
            }))
          }
          patchAttachShadow(xx, Ex) {
            const Hx = this;
            this.restoreHandlers.push({
              doc: Ex,
              handler: Qx(xx.prototype, "attachShadow", (function(xx) {
                return function(Kx) {
                  const rx = xx.call(this, Kx),
                    vx = nx.shadowRoot(this);
                  return vx && nH(this) && Hx.addShadowRoot(vx, Ex), rx
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((xx => {
              let {
                handler: Ex
              } = xx;
              try {
                Ex()
              } catch (Ex) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(xx) {
            const Ex = [];
            for (const Hx of this.restoreHandlers)
              if (Hx.doc === xx) try {
                Hx.handler()
              } catch (xx) {} else Ex.push(Hx);
            this.restoreHandlers = Ex
          }
        },
        HK = "skip-frame";

      function KK(xx) {
        if ("object" != typeof xx || null === xx) return !1;
        const {
          x: Ex,
          y: Hx,
          width: Kx,
          height: rx
        } = xx;
        return Number.isFinite(Ex) && Number.isFinite(Hx) && Number.isFinite(Kx) && Number.isFinite(rx) && Kx >= 0 && rx >= 0
      }
      for (var rK = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", vK = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), BK = 0; 64 > BK; BK++) vK[rK.charCodeAt(BK)] = BK;
      var oK = function(xx) {
          var Ex, Hx = new Uint8Array(xx),
            Kx = Hx.length,
            rx = "";
          for (Ex = 0; Kx > Ex; Ex += 3) rx += rK[Hx[Ex] >> 2], rx += rK[(3 & Hx[Ex]) << 4 | Hx[Ex + 1] >> 4], rx += rK[(15 & Hx[Ex + 1]) << 2 | Hx[Ex + 2] >> 6], rx += rK[63 & Hx[Ex + 2]];
          return Kx % 3 == 2 ? rx = rx.substring(0, rx.length - 1) + "=" : Kx % 3 == 1 && (rx = rx.substring(0, rx.length - 2) + "=="), rx
        },
        fK = !1,
        cK = new Map,
        TK = (xx, Ex, Hx) => {
          if (!xx || !PK(xx, Ex) && "object" != typeof xx) return;
          const Kx = function(xx, Ex) {
            let Hx = cK.get(xx);
            return Hx || (Hx = new Map, cK.set(xx, Hx)), Hx.has(Ex) || Hx.set(Ex, []), Hx.get(Ex)
          }(Hx, xx.constructor.name);
          let rx = Kx.indexOf(xx);
          return -1 === rx && (rx = Kx.length, Kx.push(xx)), rx
        };

      function pK(xx, Ex, Hx, Kx) {
        if (xx instanceof Array) return xx.map((xx => pK(xx, Ex, Hx, Kx)));
        if (null === xx) return xx;
        if (xx instanceof Float32Array || xx instanceof Float64Array || xx instanceof Int32Array || xx instanceof Uint32Array || xx instanceof Uint8Array || xx instanceof Uint16Array || xx instanceof Int16Array || xx instanceof Int8Array || xx instanceof Uint8ClampedArray) return {
          rr_type: xx.constructor.name,
          args: [Object.values(xx)]
        };
        if (xx instanceof ArrayBuffer) return {
          rr_type: xx.constructor.name,
          base64: oK(xx)
        };
        if (xx instanceof DataView) return {
          rr_type: xx.constructor.name,
          args: [pK(xx.buffer, Ex, Hx, Kx), xx.byteOffset, xx.byteLength]
        };
        if (xx instanceof HTMLImageElement) {
          const Ex = xx.constructor.name,
            {
              src: Hx
            } = xx;
          return {
            rr_type: Ex,
            src: Hx
          }
        }
        if (xx instanceof HTMLCanvasElement) {
          const Ex = "HTMLImageElement";
          let Hx;
          try {
            Hx = xx.toDataURL(Kx.type, Kx.quality)
          } catch (xx) {
            throw function(xx) {
              "SecurityError" === (null == xx ? void 0 : xx.name) ? fK || (fK = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", xx)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", xx)
            }(xx), xx
          }
          return {
            rr_type: Ex,
            src: Hx
          }
        }
        return xx instanceof ImageData ? {
          rr_type: xx.constructor.name,
          args: [pK(xx.data, Ex, Hx, Kx), xx.width, xx.height]
        } : PK(xx, Ex) || "object" == typeof xx ? {
          rr_type: xx.constructor.name,
          index: TK(xx, Ex, Hx)
        } : xx
      }
      var hK = (xx, Ex, Hx, Kx) => xx.map((xx => pK(xx, Ex, Hx, Kx))),
        PK = (xx, Ex) => {
          const Hx = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((xx => "function" == typeof Ex[xx]));
          return Boolean(Hx.find((Hx => xx instanceof Ex[Hx])))
        },
        ZK = ["webgl", "webgl2"];

      function jK(xx) {
        return "nodeType" in xx
      }

      function YK(xx, Ex, Hx, rx) {
        const vx = [];
        try {
          if (rx) {
            const rx = function(xx, Ex, Hx) {
              const rx = xx.GPUCanvasContext;
              if ((null == rx ? void 0 : rx.prototype) && "function" == typeof rx.prototype.configure) return Qx(rx.prototype, "configure", (function(rx) {
                return function(vx) {
                  const Bx = function(xx) {
                    const {
                      canvas: Ex
                    } = xx;
                    return Ex && "object" == typeof Ex ? Ex : null
                  }(this);
                  if (!Bx || jK(Bx) && dH(Bx, Ex, Hx, !0)) return rx.call(this, vx);
                  jK(Bx) && !("__context" in Bx) && (Bx.__context = "webgpu");
                  const ox = function(xx) {
                    const Ex = xx.GPUTextureUsage;
                    return Ex ? Ex.COPY_SRC | Ex.RENDER_ATTACHMENT : null
                  }(xx);
                  return rx.call(this, null !== ox && vx ? Kx(Kx({}, vx), {}, {
                    usage: "number" == typeof vx.usage ? vx.usage | ox : ox
                  }) : vx)
                }
              }))
            }(xx, Ex, Hx);
            rx && vx.push(rx)
          }
          const Bx = Qx(xx.HTMLCanvasElement.prototype, "getContext", (function(xx) {
            return function(Kx) {
              const vx = function(xx) {
                return "experimental-webgl" === xx ? "webgl" : xx
              }(Kx);
              for (var Bx = arguments.length, ox = new Array(Bx > 1 ? Bx - 1 : 0), fx = 1; fx < Bx; fx++) ox[fx - 1] = arguments[fx];
              if (!dH(this, Ex, Hx, !0) && ("__context" in this || (this.__context = vx), rx && ZK.includes(vx)))
                if (ox[0] && "object" == typeof ox[0]) {
                  const xx = ox[0];
                  xx.preserveDrawingBuffer || (xx.preserveDrawingBuffer = !0)
                } else ox.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return xx.apply(this, [Kx, ...ox])
            }
          }));
          vx.push(Bx)
        } catch (xx) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          vx.forEach((xx => xx()))
        }
      }

      function SK(xx, Ex, Hx, Kx, rx, vx, Bx) {
        const ox = [],
          fx = Object.getOwnPropertyNames(xx);
        for (const cx of fx)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(cx)) try {
            if ("function" != typeof xx[cx]) continue;
            const fx = Qx(xx, cx, (function(xx) {
              return function() {
                for (var ox = arguments.length, fx = new Array(ox), Tx = 0; Tx < ox; Tx++) fx[Tx] = arguments[Tx];
                const px = xx.apply(this, fx);
                if (TK(px, vx, this), this.canvas && "tagName" in this.canvas && !dH(this.canvas, Kx, rx, !0)) {
                  let Kx;
                  try {
                    Kx = hK(fx, vx, this, Bx)
                  } catch (xx) {}
                  Kx && Hx(this.canvas, {
                    type: Ex,
                    property: cx,
                    args: Kx
                  })
                }
                return px
              }
            }));
            ox.push(fx)
          } catch (vx) {
            const Bx = hH(xx, cx, {
              set(xx) {
                this.canvas && "tagName" in this.canvas && !dH(this.canvas, Kx, rx, !0) && Hx(this.canvas, {
                  type: Ex,
                  property: cx,
                  args: [xx],
                  setter: !0
                })
              }
            });
            ox.push(Bx)
          }
        return ox
      }
      var dK = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        GK = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", dK], {
          type: "text/javascript;charset=utf-8"
        });

      function uK(xx) {
        let Ex;
        try {
          if (Ex = GK && (self.URL || self.webkitURL).createObjectURL(GK), !Ex) throw "";
          const Hx = new Worker(Ex, {
            name: null == xx ? void 0 : xx.name
          });
          return Hx.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Ex)
          })), Hx
        } catch (Ex) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(dK), {
            name: null == xx ? void 0 : xx.name
          })
        }
      }
      var aK = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function RK(xx) {
        for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
        console.warn(`[replay] canvas capture: ${xx}`, ...Hx)
      }
      var tK, AK, bK, QK = class {
          onFullSnapshot() {
            var xx;
            null === (xx = this.resetFrameDedup) || void 0 === xx || xx.call(this)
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
          constructor(xx) {
            rE(this, "pendingCanvasMutations", new Map), rE(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), rE(this, "mirror", void 0), rE(this, "mutationCb", void 0), rE(this, "resetObservers", void 0), rE(this, "frozen", !1), rE(this, "locked", !1), rE(this, "rafIdTimestamp", null), rE(this, "rafIdFlush", null), rE(this, "refCount", 0), rE(this, "torndown", !1), rE(this, "resetFrameDedup", null), rE(this, "processMutation", ((xx, Ex) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(xx) || this.pendingCanvasMutations.set(xx, []), this.pendingCanvasMutations.get(xx).push(Ex)
            }));
            const {
              sampling: Ex = "all",
              win: Hx,
              blockClass: Kx,
              blockSelector: rx,
              recordCanvas: vx,
              dataURLOptions: Bx,
              resolutionScale: ox,
              canvasMasking: fx
            } = xx;
            this.mutationCb = xx.mutationCb, this.mirror = xx.mirror, vx && "all" === Ex && this.initCanvasMutationObserver(Hx, Kx, rx, Bx), vx && "number" == typeof Ex && this.initCanvasFPSObserver(Ex, Hx, Kx, rx, {
              dataURLOptions: Bx,
              resolutionScale: ox,
              canvasMasking: fx
            })
          }
          initCanvasFPSObserver(xx, Ex, Hx, Kx, rx) {
            var Bx = this;
            if (!("OffscreenCanvas" in Ex)) return void RK("disabled because this browser does not support OffscreenCanvas");
            const ox = "number" == typeof rx.resolutionScale && Number.isFinite(rx.resolutionScale) ? Math.min(1, Math.max(.1, rx.resolutionScale)) : 1,
              fx = YK(Ex, Hx, Kx, !0),
              cx = new Map;
            let Tx;
            try {
              Tx = new uK
            } catch (xx) {
              return RK(`disabled because the encode worker did not start. ${aK}`, xx), void fx()
            }
            let hx = !1;
            Tx.onerror = xx => {
              var Ex;
              hx = !0, RK(`stopped because the encode worker failed. ${aK}`, xx), cancelAnimationFrame(Yx), null === (Ex = Tx.terminate) || void 0 === Ex || Ex.call(Tx), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Tx.postMessage({
                resetFrameDedup: !0
              })
            }, Tx.onmessage = xx => {
              const {
                id: Ex
              } = xx.data;
              if (cx.set(Ex, !1), !("base64" in xx.data)) return;
              const {
                base64: Hx,
                type: Kx,
                displayWidth: rx,
                displayHeight: vx
              } = xx.data;
              this.mutationCb({
                id: Ex,
                type: px["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, rx, vx]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Hx
                      }],
                      type: Kx
                    }]
                  }, 0, 0, rx, vx]
                }],
                displayWidth: rx,
                displayHeight: vx
              })
            };
            let Px = !1,
              Zx = !1;
            const jx = 1e3 / xx;
            let Yx, Sx = 0;
            const dx = xx => {
              var fx;
              hx || (Sx && jx > xx - Sx || (Sx = xx, (() => {
                const xx = [],
                  rx = Ex => {
                    try {
                      Ex.querySelectorAll("canvas").forEach((Ex => {
                        dH(Ex, Hx, Kx, !0) || xx.push(Ex)
                      })), Ex.querySelectorAll("*").forEach((xx => {
                        xx.shadowRoot && rx(xx.shadowRoot)
                      }))
                    } catch (xx) {}
                  };
                return rx(Ex.document), xx
              })().forEach((fx = vx((function*(xx) {
                const Ex = Bx.mirror.getId(xx);
                if (-1 !== Ex && !cx.get(Ex) && 0 !== xx.width && 0 !== xx.height) {
                  cx.set(Ex, !0);
                  try {
                    if (["webgl", "webgl2"].includes(xx.__context)) {
                      var Hx, Kx;
                      const rx = xx.getContext(xx.__context);
                      if (null == rx || null === (Hx = rx.isContextLost) || void 0 === Hx ? void 0 : Hx.call(rx)) return void cx.set(Ex, !1);
                      !1 === (null == rx || null === (Kx = rx.getContextAttributes()) || void 0 === Kx ? void 0 : Kx.preserveDrawingBuffer) && rx.clear(rx.COLOR_BUFFER_BIT)
                    }
                    const vx = xx.clientWidth || xx.width,
                      Bx = xx.clientHeight || xx.height,
                      fx = Math.max(1, Math.round(vx * ox)),
                      px = Math.max(1, Math.round(Bx * ox)),
                      hx = function(xx, Ex, Hx, Kx, rx, vx) {
                        if (!xx || "function" != typeof xx.regionsFn) return;
                        let Bx;
                        try {
                          Bx = xx.regionsFn(Ex)
                        } catch (xx) {
                          return HK
                        }
                        if (void 0 === Bx) return;
                        if (!Array.isArray(Bx) || !Bx.every(KK)) return HK;
                        const ox = Hx / rx,
                          fx = Kx / vx;
                        return Bx.filter((xx => xx.width > 0 && xx.height > 0)).map((xx => {
                          const Ex = Math.floor(xx.x * ox),
                            Hx = Math.floor(xx.y * fx);
                          return {
                            x: Ex,
                            y: Hx,
                            width: Math.ceil((xx.x + xx.width) * ox) - Ex,
                            height: Math.ceil((xx.y + xx.height) * fx) - Hx
                          }
                        }))
                      }(rx.canvasMasking, xx, fx, px, vx, Bx);
                    if ("skip-frame" === hx) return Px || (Px = !0, RK("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void cx.set(Ex, !1);
                    const Zx = yield createImageBitmap(xx, 1 > ox ? {
                      resizeWidth: fx,
                      resizeHeight: px,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: fx,
                      resizeHeight: px
                    });
                    Tx.postMessage({
                      id: Ex,
                      bitmap: Zx,
                      width: fx,
                      height: px,
                      displayWidth: vx,
                      displayHeight: Bx,
                      dataURLOptions: rx.dataURLOptions,
                      maskRegions: hx
                    }, [Zx])
                  } catch (xx) {
                    Zx || (Zx = !0, RK("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", xx)), cx.set(Ex, !1)
                  }
                }
              })), function(xx) {
                return fx.apply(this, arguments)
              }))), Yx = requestAnimationFrame(dx))
            };
            Yx = requestAnimationFrame(dx), this.resetObservers = () => {
              var xx;
              fx(), cancelAnimationFrame(Yx), null === (xx = Tx.terminate) || void 0 === xx || xx.call(Tx), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(xx, Ex, Hx, Kx) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const rx = YK(xx, Ex, Hx, !1),
              vx = function(xx, Ex, Hx, Kx, rx) {
                const vx = [],
                  Bx = Object.getOwnPropertyNames(Ex.CanvasRenderingContext2D.prototype);
                for (const ox of Bx) try {
                  if ("function" != typeof Ex.CanvasRenderingContext2D.prototype[ox]) continue;
                  const Bx = Qx(Ex.CanvasRenderingContext2D.prototype, ox, (function(vx) {
                    return function() {
                      for (var Bx = arguments.length, fx = new Array(Bx), cx = 0; cx < Bx; cx++) fx[cx] = arguments[cx];
                      return dH(this.canvas, Hx, Kx, !0) || setTimeout((() => {
                        let Hx;
                        try {
                          Hx = hK(fx, Ex, this, rx)
                        } catch (xx) {
                          return
                        }
                        xx(this.canvas, {
                          type: px["2D"],
                          property: ox,
                          args: Hx
                        })
                      }), 0), vx.apply(this, fx)
                    }
                  }));
                  vx.push(Bx)
                } catch (rx) {
                  const Bx = hH(Ex.CanvasRenderingContext2D.prototype, ox, {
                    set(Ex) {
                      dH(this.canvas, Hx, Kx, !0) || xx(this.canvas, {
                        type: px["2D"],
                        property: ox,
                        args: [Ex],
                        setter: !0
                      })
                    }
                  });
                  vx.push(Bx)
                }
                return () => {
                  vx.forEach((xx => xx()))
                }
              }(this.processMutation.bind(this), xx, Ex, Hx, Kx),
              Bx = function(xx, Ex, Hx, Kx, rx) {
                const vx = [];
                return void 0 !== Ex.WebGLRenderingContext && vx.push(...SK(Ex.WebGLRenderingContext.prototype, px.WebGL, xx, Hx, Kx, Ex, rx)), void 0 !== Ex.WebGL2RenderingContext && vx.push(...SK(Ex.WebGL2RenderingContext.prototype, px.WebGL2, xx, Hx, Kx, Ex, rx)), () => {
                  vx.forEach((xx => xx()))
                }
              }(this.processMutation.bind(this), xx, Ex, Hx, Kx);
            this.resetObservers = () => {
              rx(), vx(), Bx()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const xx = Ex => {
              this.rafStamps.latestId = Ex, this.rafIdTimestamp = requestAnimationFrame(xx)
            };
            this.rafIdTimestamp = requestAnimationFrame(xx)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((xx, Ex) => {
              const Hx = this.mirror.getId(Ex);
              this.flushPendingCanvasMutationFor(Ex, Hx)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(xx, Ex) {
            if (this.frozen || this.locked) return;
            const Hx = this.pendingCanvasMutations.get(xx);
            if (!Hx || -1 === Ex) return;
            const Kx = Hx.map((xx => function(xx, Ex) {
                if (null == xx) return {};
                var Hx, Kx, rx = function(xx, Ex) {
                  if (null == xx) return {};
                  var Hx = {};
                  for (var Kx in xx)
                    if ({}.hasOwnProperty.call(xx, Kx)) {
                      if (Ex.includes(Kx)) continue;
                      Hx[Kx] = xx[Kx]
                    } return Hx
                }(xx, Ex);
                if (Object.getOwnPropertySymbols) {
                  var vx = Object.getOwnPropertySymbols(xx);
                  for (Kx = 0; vx.length > Kx; Kx++) Ex.includes(Hx = vx[Kx]) || {}.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
                }
                return rx
              }(xx, Bx))),
              {
                type: rx
              } = Hx[0];
            this.mutationCb({
              id: Ex,
              type: rx,
              commands: Kx
            }), this.pendingCanvasMutations.delete(xx)
          }
        },
        nK = class {
          constructor(xx) {
            var Ex;
            rE(this, "trackedLinkElements", new WeakSet), rE(this, "pendingDeferredSheets", new Set), rE(this, "mutationCb", void 0), rE(this, "adoptedStyleSheetCb", void 0), rE(this, "maskAllElementAttributes", void 0), rE(this, "maskAttributeFn", void 0), rE(this, "styleMirror", new bH), this.mutationCb = xx.mutationCb, this.adoptedStyleSheetCb = xx.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Ex = xx.maskAllElementAttributes) && void 0 !== Ex && Ex, this.maskAttributeFn = xx.maskAttributeFn
          }
          attachLinkElement(xx, Ex) {
            "_cssText" in Ex.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Ex.id,
                attributes: Ex.attributes
              }]
            }), this.trackLinkElement(xx)
          }
          beginDeferredLinkInlining(xx, Ex) {
            if (-1 === Ex || !xx.isConnected) return null;
            let Hx = null,
              Kx = null;
            try {
              Kx = xx.sheet, Kx && (Hx = function(xx) {
                const Ex = [];
                let Hx = !1,
                  Kx = null;
                const rx = new Map;

                function vx(xx) {
                  const rx = Ex.pop();
                  if ("group" === rx.kind) {
                    if (null === xx) {
                      for (; Ex.length > 0 && "group" === Ex[Ex.length - 1].kind;) Ex.pop();
                      return void vx(null)
                    }
                    const Hx = Ex[Ex.length - 1];
                    return Hx.parts.push(xx), void(Hx.index += 1)
                  }
                  if (!rx.importRule) return Hx = !0, void(Kx = xx);
                  Bx(Ex[Ex.length - 1], rx.importRule, xx)
                }

                function Bx(xx, Ex, Hx) {
                  try {
                    let rx;
                    try {
                      rx = Hx || cE(Ex)
                    } catch (xx) {
                      rx = Ex.cssText
                    }
                    try {
                      var Kx;
                      rx && (null === (Kx = Ex.styleSheet) || void 0 === Kx ? void 0 : Kx.href) && (rx = DE(rx, Ex.styleSheet.href))
                    } catch (xx) {}
                    rx && xx.parts.push(rx), xx.index += 1
                  } catch (xx) {
                    vx(null)
                  }
                }

                function ox(xx) {
                  const Hx = xx.rules[xx.index];
                  if ("sheet" === xx.kind && ZE(Hx)) {
                    const Kx = rx.get(Hx);
                    return null === Kx ? (xx.parts.push(Hx.cssText), void(xx.index += 1)) : Kx ? void Ex.push({
                      kind: "sheet",
                      sheet: Kx.sheet,
                      rules: Kx.rules,
                      sheetHref: Kx.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Hx
                    }) : void Bx(xx, Hx, null)
                  }
                  if (function(xx, Hx) {
                      try {
                        const Kx = function(xx) {
                          const Ex = xx;
                          if (!Ex.cssRules || 0 === Ex.cssRules.length) return null;
                          if (Ex.media && "string" == typeof Ex.media.mediaText) return `@media ${Ex.media.mediaText} {`;
                          if (jE(xx)) {
                            if ("number" == typeof Ex.type && 1 !== Ex.type) return null;
                            const Hx = Ex.style ? Ex.style.cssText : "";
                            return `${xx.selectorText} {${Hx?" "+Hx:""}`
                          }
                          if ("containerName" in Ex) return "string" != typeof Ex.containerQuery || Ex.containerName && !YE.test(Ex.containerName) ? null : `@container ${Ex.containerName?`${Ex.containerName} `:""}${Ex.containerQuery} {`;
                          if ("string" == typeof Ex.conditionText) {
                            let Kx = "";
                            try {
                              var Hx;
                              Kx = (null === (Hx = xx.constructor) || void 0 === Hx ? void 0 : Hx.name) || ""
                            } catch (xx) {
                              return null
                            }
                            return "" === Kx || "Object" === Kx || "CSSSupportsRule" === Kx ? `@supports ${Ex.conditionText} {` : null
                          }
                          return "string" == typeof Ex.name ? "keyText" in Ex.cssRules[0] ? YE.test(Ex.name) ? `@keyframes ${Ex.name} {` : null : "" === Ex.name ? "@layer {" : SE.test(Ex.name) ? `@layer ${Ex.name} {` : null : null
                        }(xx);
                        if (null === Kx) return !1;
                        const rx = Hx.sheetHref;
                        return Ex.push({
                          kind: "group",
                          rules: Array.from(xx.cssRules),
                          sheetHref: rx,
                          index: 0,
                          parts: [],
                          prelude: rx ? DE(Kx, rx) : Kx,
                          fixColons: "sheet" === Hx.kind && jE(xx) && xx.selectorText.includes(":")
                        }), !0
                      } catch (xx) {
                        return !1
                      }
                    }(Hx, xx)) return;
                  let Kx = Hx.cssText;
                  "sheet" === xx.kind && jE(Hx) && Hx.selectorText.includes(":") && (Kx = PE(Kx)), xx.parts.push(xx.sheetHref ? DE(Kx, xx.sheetHref) : Kx), xx.index += 1
                }
                return function(xx) {
                  try {
                    const Hx = xx.rules || xx.cssRules;
                    if (!Hx) return !1;
                    zx(Hx);
                    let Kx = xx.href;
                    !Kx && xx.ownerNode && (Kx = xx.ownerNode.baseURI);
                    const vx = Array.from(Hx);
                    return Ex.push({
                        kind: "sheet",
                        sheet: xx,
                        rules: vx,
                        sheetHref: Kx,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(xx, Ex) {
                        const Hx = [{
                          sheet: Ex,
                          rules: xx,
                          index: 0
                        }];
                        for (; Hx.length > 0;) {
                          const Ex = Hx[Hx.length - 1];
                          if (Ex.index >= Ex.rules.length) {
                            Hx.pop();
                            continue
                          }
                          const Kx = Ex.rules[Ex.index];
                          if (Ex.index += 1, !ZE(Kx) || rx.has(Kx)) continue;
                          let vx = null;
                          try {
                            vx = Kx.styleSheet
                          } catch (xx) {
                            rx.set(Kx, null);
                            continue
                          }
                          if (vx && !Hx.some((xx => xx.sheet === vx))) try {
                            const xx = vx.rules || vx.cssRules;
                            if (!xx) continue;
                            zx(xx);
                            let Ex = vx.href;
                            !Ex && vx.ownerNode && (Ex = vx.ownerNode.baseURI);
                            const Bx = Array.from(xx);
                            rx.set(Kx, {
                              sheet: vx,
                              rules: Bx,
                              sheetHref: Ex
                            }), Hx.push({
                              sheet: vx,
                              rules: Bx,
                              index: 0
                            })
                          } catch (xx) {}
                        }
                      }(vx, xx), !0
                  } catch (xx) {
                    return !1
                  }
                }(xx) || (Hx = !0), {
                  advance(xx) {
                    if (Hx) return !0;
                    const rx = wx();
                    let Bx = xx > 0 ? xx : 1;
                    try {
                      for (; !Hx && Bx > 0;) {
                        const Hx = Ex[Ex.length - 1];
                        if (Hx.index >= Hx.rules.length) {
                          let Ex = null;
                          try {
                            if ("group" === Hx.kind) {
                              const xx = Hx.prelude + Hx.parts.join("") + "}";
                              Ex = Hx.fixColons ? PE(xx) : xx
                            } else Ex = fE(Hx.parts.join(""))
                          } catch (xx) {}
                          vx(Ex)
                        } else {
                          Bx -= 1;
                          try {
                            ox(Hx)
                          } catch (xx) {
                            vx(null)
                          }
                        }
                      }
                    } catch (xx) {
                      Hx = !0, Kx = null
                    } finally {
                      Cx(wx() - rx)
                    }
                    return Hx
                  },
                  text: () => Hx ? Kx : null,
                  remainingRules() {
                    if (Hx) return 0;
                    let xx = 0;
                    for (const Hx of Ex) xx += Hx.rules.length - Hx.index;
                    return xx
                  }
                }
              }(Kx))
            } catch (xx) {}
            if (!Hx || !Kx) return EE(), null;
            const rx = Hx;
            let vx = !1;
            const Bx = {
              sheet: Kx,
              invalidate() {
                vx = !0
              }
            };
            this.pendingDeferredSheets.add(Bx);
            let ox = !1;
            return {
              advance: Hx => {
                if (ox) return !0;
                const fx = wx(),
                  cx = qx();
                let Tx = !0;
                try {
                  if (vx) return ox = !0, EE(), !0;
                  if (!rx.advance(Hx)) return Tx = !1, !1;
                  ox = !0;
                  const Bx = rx.text();
                  if (!xx.isConnected) return !0;
                  let fx = null;
                  try {
                    fx = xx.sheet
                  } catch (xx) {}
                  return fx !== Kx ? (EE(), !0) : Bx ? (this.emitCssTextMutation(xx, Ex, Bx), !0) : (EE(), !0)
                } finally {
                  Tx && this.pendingDeferredSheets.delete(Bx), gx(px = wx() - fx, null != (hx = cx) ? hx : Dx) || (Lx.totalMs += px, px > Lx.slowestSliceMs && (Lx.slowestSliceMs = px))
                }
                var px, hx
              },
              remainingRules: () => rx.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Bx)
              }
            }
          }
          onCssomSheetMutation(xx) {
            if (xx && 0 !== this.pendingDeferredSheets.size)
              for (const Ex of this.pendingDeferredSheets) Ex.sheet === xx && (this.pendingDeferredSheets.delete(Ex), Ex.invalidate())
          }
          inlineDeferredLinkElement(xx, Ex) {
            var Hx;
            null === (Hx = this.beginDeferredLinkInlining(xx, Ex)) || void 0 === Hx || Hx.advance(1 / 0)
          }
          emitCssTextMutation(xx, Ex, Hx) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Ex,
                attributes: {
                  _cssText: RE({
                    element: xx,
                    name: "_cssText",
                    value: Hx,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(xx) {
            this.trackedLinkElements.has(xx) || (this.trackedLinkElements.add(xx), this.trackStylesheetInLinkElement(xx))
          }
          adoptStyleSheets(xx, Ex) {
            if (0 === xx.length) return;
            const Hx = {
                id: Ex,
                styleIds: []
              },
              Kx = [];
            for (const rx of xx) {
              let xx;
              if (this.styleMirror.has(rx)) xx = this.styleMirror.getId(rx);
              else {
                const Ex = this.styleMirror.add(rx);
                xx = Ex;
                const Hx = wx();
                try {
                  Nx((() => {
                    try {
                      const xx = rx.rules || rx.cssRules;
                      xx && zx(xx)
                    } catch (xx) {}
                    Kx.push({
                      styleId: Ex,
                      rules: Array.from(rx.rules || CSSRule, ((xx, Ex) => ({
                        rule: hE(xx, rx.href),
                        index: Ex
                      })))
                    })
                  }))
                } finally {
                  Cx(wx() - Hx)
                }
              }
              Hx.styleIds.push(xx)
            }
            Kx.length > 0 && (Hx.styles = Kx), this.adoptedStyleSheetCb(Hx)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), NE.forEach((xx => xx.abort())), NE.clear()
          }
          trackStylesheetInLinkElement(xx) {}
        },
        wK = class {
          constructor() {
            rE(this, "nodeMap", new WeakMap), rE(this, "active", !1)
          }
          inOtherBuffer(xx, Ex) {
            const Hx = this.nodeMap.get(xx);
            return Hx && Array.from(Hx).some((xx => xx !== Ex))
          }
          add(xx, Ex) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(xx, (this.nodeMap.get(xx) || new Set).add(Ex))
          }
          destroy() {}
        },
        DK = !1;
      try {
        if (2 !== Array.from([1], (xx => 2 * xx))[0]) {
          var FK;
          const xx = document.createElement("iframe");
          document.body.appendChild(xx), Array.from = (null === (FK = xx.contentWindow) || void 0 === FK ? void 0 : FK.Array.from) || Array.from, document.body.removeChild(xx)
        }
      } catch (xx) {
        console.debug("Unable to override Array.from", xx)
      }
      var XK = new dE,
        qK = new Set([fx.Mutation, fx.MediaInteraction, fx.StyleSheetRule, fx.CanvasMutation, fx.Font, fx.Log, fx.StyleDeclaration, fx.AdoptedStyleSheet]);

      function gK(xx) {
        const Ex = window;
        if ("function" == typeof Ex.requestIdleCallback) {
          const Hx = Ex.requestIdleCallback(xx, {
            timeout: 2e3
          });
          return {
            cancel() {
              var xx;
              return null === (xx = Ex.cancelIdleCallback) || void 0 === xx ? void 0 : xx.call(Ex, Hx)
            }
          }
        }
        const Hx = setTimeout(xx, 250);
        return {
          cancel: () => clearTimeout(Hx)
        }
      }

      function VK() {
        let xx, Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Hx = !1,
          rx = !1;
        const {
          emit: vx,
          checkoutEveryNms: Bx,
          checkoutEveryNth: cx,
          blockClass: Tx = "rr-block",
          blockSelector: px = null,
          ignoreClass: hx = "rr-ignore",
          ignoreSelector: Px = null,
          maskTextClass: Zx = "rr-mask",
          maskTextSelector: jx = null,
          inlineStylesheet: Yx = !0,
          inlineStylesheetBudgetRules: Sx,
          maskAllInputs: dx,
          maskInputOptions: Gx,
          slimDOMOptions: ux,
          maskInputFn: ax,
          maskTextFn: Rx,
          maskAllElementAttributes: tx = !1,
          maskAttributeFn: Ax,
          hooks: bx,
          packFn: Qx,
          sampling: wx = {},
          dataURLOptions: Dx = {},
          canvasResolutionScale: Fx,
          canvasMasking: qx,
          mousemoveWait: gx,
          recordDOM: Vx = !0,
          recordCanvas: Ix = !1,
          recordCrossOriginIframes: lx = !1,
          recordAfter: yx = ("DOMContentLoaded" === Ex.recordAfter ? Ex.recordAfter : "load"),
          userTriggeredOnInput: Ux = !1,
          collectFonts: kx = !1,
          inlineImages: Mx = !1,
          plugins: Jx,
          keepIframeSrcFn: ex = () => !1,
          ignoreCSSAttributes: mx = new Set([]),
          attributeFilter: Lx,
          errorHandler: ix
        } = Ex;
        ! function(xx) {
          DH = xx
        }(ix);
        const zx = Kx({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Dx),
          Nx = !lx || window.parent === window;
        let Cx = !1;
        if (!Nx) try {
          window.parent.document && (Cx = !1)
        } catch (Ex) {
          Cx = !0
        }
        if (Nx && !vx) throw new Error("emit function is required");
        if (!Nx && !Cx) return () => {};
        void 0 !== gx && void 0 === wx.mousemove && (wx.mousemove = gx), XK.reset();
        const sx = !0 === dx ? {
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
          } : void 0 !== Gx ? Gx : {
            password: !0
          },
          EE = KH(void 0 !== ux && ux);
        let KE;
        ! function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in xx && !xx.NodeList.prototype.forEach && (xx.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in xx && !xx.DOMTokenList.prototype.forEach && (xx.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let rE = 0;
        const vE = new Map;
        let BE, oE;
        const fE = xx => {
          for (const Ex of Jx || []) Ex.eventProcessor && (xx = Ex.eventProcessor(xx));
          return Qx && !Cx && (xx = Qx(xx)), xx
        };
        tK = (xx, Ex) => {
          var Hx;
          const Kx = xx;
          if (Kx.timestamp = PH(), !(null === (Hx = yH[0]) || void 0 === Hx ? void 0 : Hx.isFrozen()) || Kx.type === ox.FullSnapshot || Kx.type === ox.IncrementalSnapshot && qK.has(Kx.data.source) || yH.forEach((xx => xx.unfreeze())), Nx) null == vx || vx(fE(Kx), Ex);
          else if (Cx) {
            const xx = {
              type: "rrweb",
              event: fE(Kx),
              origin: window.location.origin,
              isCheckout: Ex
            };
            window.parent.postMessage(xx, "*")
          }
          if (Kx.type === ox.FullSnapshot) KE = Kx, rE = 0;
          else if (Kx.type === ox.IncrementalSnapshot) {
            if (Kx.data.source === fx.Mutation && Kx.data.isAttachIframe) return;
            rE++, (cx && rE >= cx || Bx && Kx.timestamp - KE.timestamp > Bx) && AK(!0)
          }
        };
        const cE = xx => {
            if (xx.removes && xx.removes.length > 0) {
              const Ex = xx.adds.length > 0 ? new Set(xx.adds.map((xx => xx.node.id))) : null,
                Hx = new Set;
              if (xx.adds.length > 0)
                for (const Kx of xx.adds) {
                  const xx = XK.HJ(Kx.node.id);
                  xx && "IFRAME" === xx.nodeName && Hx.add(xx)
                }
              xx.removes.forEach((xx => {
                let {
                  id: Kx
                } = xx;
                if (Ex && Ex.has(Kx)) return;
                const rx = PE.getIframeElementById(Kx);
                rx && Hx.has(rx) ? PE.forgetIframeId(Kx) : (null == BE || BE(Kx), PE.removeIframeById(Kx))
              })), null == oE || oE(), PE.cleanupDetachedIframes()
            }
            tK({
              type: ox.IncrementalSnapshot,
              data: Kx({
                source: fx.Mutation
              }, xx)
            })
          },
          TE = xx => tK({
            type: ox.IncrementalSnapshot,
            data: Kx({
              source: fx.Scroll
            }, xx)
          }),
          pE = xx => tK({
            type: ox.IncrementalSnapshot,
            data: Kx({
              source: fx.CanvasMutation
            }, xx)
          }),
          hE = new nK({
            mutationCb: cE,
            adoptedStyleSheetCb: xx => tK({
              type: ox.IncrementalSnapshot,
              data: Kx({
                source: fx.AdoptedStyleSheet
              }, xx)
            }),
            maskAllElementAttributes: tx,
            maskAttributeFn: Ax
          }),
          PE = new xK({
            mirror: XK,
            mutationCb: cE,
            stylesheetManager: hE,
            recordCrossOriginIframes: lx,
            wrappedEmit: tK
          });
        for (const Kx of Jx || []) Kx.getMirror && Kx.getMirror({
          nodeMirror: XK,
          crossOriginIframeMirror: PE.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: PE.crossOriginIframeStyleMirror
        });
        const ZE = new wK,
          jE = null == qx ? void 0 : qx.configured;
        bK = new QK({
          recordCanvas: Ix,
          mutationCb: pE,
          win: window,
          blockClass: Tx,
          blockSelector: px,
          mirror: XK,
          sampling: wx.canvas,
          dataURLOptions: zx,
          resolutionScale: Fx,
          canvasMasking: qx
        });
        const YE = new EK({
          mutationCb: cE,
          scrollCb: TE,
          bypassOptions: {
            blockClass: Tx,
            blockSelector: px,
            maskTextClass: Zx,
            maskTextSelector: jx,
            inlineStylesheet: Yx,
            maskInputOptions: sx,
            dataURLOptions: zx,
            maskTextFn: Rx,
            maskInputFn: ax,
            maskAllElementAttributes: tx,
            maskAttributeFn: Ax,
            recordCanvas: Ix,
            canvasMaskingConfigured: jE,
            inlineImages: Mx,
            sampling: wx,
            slimDOMOptions: EE,
            iframeManager: PE,
            stylesheetManager: hE,
            canvasManager: bK,
            keepIframeSrcFn: ex,
            processedNodeManager: ZE,
            attributeFilter: Lx
          },
          mirror: XK
        });
        AK = function() {
          let Ex = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Vx) {
            Ox(Sx);
            try {
              if (tK({
                  type: ox.Meta,
                  data: {
                    href: window.location.href,
                    width: YH(),
                    height: jH()
                  }
                }, Ex), Hx) return;
              null == xx || xx.cancel(), xx = void 0, hE.reset(), YE.init(), yH.forEach((xx => xx.lock()));
              let Kx = null,
                rx = [];
              try {
                Kx = function(xx, Ex) {
                  const {
                    mirror: Hx = new dE,
                    blockClass: Kx = "rr-block",
                    blockSelector: rx = null,
                    maskTextClass: vx = "rr-mask",
                    maskTextSelector: Bx = null,
                    inlineStylesheet: ox = !0,
                    inlineImages: fx = !1,
                    recordCanvas: cx = !1,
                    canvasMaskingConfigured: Tx,
                    maskAllInputs: px = !1,
                    maskTextFn: hx,
                    maskInputFn: Px,
                    maskAllElementAttributes: Zx = !1,
                    maskAttributeFn: jx,
                    slimDOM: Yx = !1,
                    dataURLOptions: Sx,
                    preserveWhiteSpace: dx,
                    onSerialize: Gx,
                    onIframeLoad: ux,
                    iframeLoadTimeout: ax,
                    onIframeListenerRegistered: Rx,
                    onStylesheetLoad: tx,
                    stylesheetLoadTimeout: Ax,
                    keepIframeSrcFn: bx = () => !1,
                    maxDepth: Qx,
                    inlineStylesheetBudgetRules: nx
                  } = Ex || {}, wx = !0 === px ? {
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
                  } : !1 === px ? {
                    password: !0
                  } : px, Dx = KH(Yx);
                  Ox(nx);
                  try {
                    return HH(xx, {
                      doc: xx,
                      mirror: Hx,
                      blockClass: Kx,
                      blockSelector: rx,
                      maskTextClass: vx,
                      maskTextSelector: Bx,
                      skipChild: !1,
                      inlineStylesheet: ox,
                      maskInputOptions: wx,
                      maskTextFn: hx,
                      maskInputFn: Px,
                      maskAllElementAttributes: Zx,
                      maskAttributeFn: jx,
                      slimDOMOptions: Dx,
                      dataURLOptions: Sx,
                      inlineImages: fx,
                      recordCanvas: cx,
                      canvasMaskingConfigured: Tx,
                      preserveWhiteSpace: dx,
                      onSerialize: Gx,
                      onIframeLoad: ux,
                      iframeLoadTimeout: ax,
                      onIframeListenerRegistered: Rx,
                      onStylesheetLoad: tx,
                      stylesheetLoadTimeout: Ax,
                      keepIframeSrcFn: bx,
                      newlyAddedElement: !1,
                      maxDepth: Qx
                    })
                  } finally {
                    Wx()
                  }
                }(document, {
                  mirror: XK,
                  blockClass: Tx,
                  blockSelector: px,
                  maskTextClass: Zx,
                  maskTextSelector: jx,
                  inlineStylesheet: Yx,
                  maskAllInputs: sx,
                  inlineStylesheetBudgetRules: Sx,
                  maskTextFn: Rx,
                  maskInputFn: ax,
                  maskAllElementAttributes: tx,
                  maskAttributeFn: Ax,
                  slimDOM: EE,
                  dataURLOptions: zx,
                  recordCanvas: Ix,
                  canvasMaskingConfigured: jE,
                  inlineImages: Mx,
                  onSerialize(xx) {
                    RH(xx, XK) && PE.addIframe(xx), tH(xx, XK) && hE.trackLinkElement(xx), AH(xx) && YE.addShadowRoot(nx.shadowRoot(xx), document)
                  },
                  onIframeLoad(xx, Ex) {
                    PE.attachIframe(xx, Ex), YE.observeAttachShadow(xx)
                  },
                  onIframeListenerRegistered(xx, Ex) {
                    PE.registerLoadListenerDisposer(xx, Ex)
                  },
                  onStylesheetLoad(xx, Ex) {
                    hE.attachLinkElement(xx, Ex)
                  },
                  keepIframeSrcFn: ex
                })
              } finally {
                rx = xE()
              }
              if (Hx) return;
              if (!Kx) return console.warn("Failed to snapshot the document");
              if (tK({
                  type: ox.FullSnapshot,
                  data: {
                    node: Kx,
                    initialOffset: ZH(window)
                  }
                }, Ex), Hx) return;
              if (yH.forEach((xx => xx.unlock())), bK.onFullSnapshot(), rx.length) {
                const Ex = function(xx, Ex, Hx) {
                  let Kx = !1,
                    rx = null,
                    vx = 0,
                    Bx = null;
                  const ox = () => null !== Bx || xx.length > vx,
                    fx = () => {
                      const Hx = xx[vx];
                      xx[vx] = null, vx += 1, Hx && oH((() => {
                        Bx = Ex.beginDeferredLinkInlining(Hx, XK.getId(Hx))
                      }))
                    },
                    cx = () => {
                      if (!Bx) return;
                      const xx = Bx;
                      let Ex = !0;
                      oH((() => {
                        Ex = xx.advance(200)
                      })), Ex && (Bx = null)
                    },
                    Tx = xx => {
                      if (rx = null, Kx) return;
                      let Ex = 0;
                      do {
                        try {
                          Bx || fx(), cx()
                        } catch (xx) {
                          null == Bx || Bx.discard(), Bx = null, HE(1)
                        }
                        Ex += 1
                      } while (!Kx && ox() && (xx ? !xx.didTimeout && xx.timeRemaining() > 5 : 10 > Ex));
                      Kx || (ox() ? rx = gK(Tx) : Hx())
                    };
                  return rx = gK(Tx), {
                    cancel() {
                      Kx = !0, null == Bx || Bx.discard(), Bx = null, null == rx || rx.cancel(), rx = null
                    },
                    flush() {
                      if (Kx) return;
                      Kx = !0, null == rx || rx.cancel(), rx = null;
                      let Ex = 0,
                        Tx = 0;
                      for (; ox() && 50 > Ex;) {
                        Bx || fx();
                        const Hx = Bx;
                        if (Hx)
                          if (Math.floor(Hx.remainingRules() / 200) + 1 > 50 - Ex) Hx.discard(), Bx = null, Tx += 1;
                          else {
                            try {
                              cx()
                            } catch (xx) {
                              null == Bx || Bx.discard(), Bx = null, Tx += 1
                            }
                            Ex += 1
                          }
                      }
                      if (ox() || Tx > 0) {
                        let Ex = Tx + (null !== Bx ? 1 : 0);
                        for (let Hx = vx; xx.length > Hx; Hx++) null !== xx[Hx] && (Ex += 1);
                        HE(Ex), null == Bx || Bx.discard(), Bx = null
                      }
                      Hx()
                    }
                  }
                }(rx, hE, (() => {
                  xx === Ex && (xx = void 0)
                }));
                xx = Ex
              }
              lx && PE.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && hE.adoptStyleSheets(document.adoptedStyleSheets, XK.getId(document))
            } finally {
              Wx()
            }
          }
        };
        try {
          const Ex = [];
          Ex.push(vH("pagehide", (() => {
            try {
              null == xx || xx.flush()
            } catch (Ex) {}
            xx = void 0
          }), window));
          for (const xx of ["visibilitychange", "freeze", "resume"]) Ex.push(vH(xx, Xx, document));
          BE = xx => {
            const Hx = vE.get(xx);
            Hx && (Hx.forEach((xx => {
              oH(xx);
              const Hx = Ex.indexOf(xx); - 1 !== Hx && Ex.splice(Hx, 1)
            })), vE.delete(xx))
          }, oE = () => {
            for (const [Ex] of vE) {
              const Hx = XK.HJ(Ex);
              if (Hx) try {
                Hx.contentDocument && Hx.contentDocument.defaultView || null == BE || BE(Ex)
              } catch (xx) {
                null == BE || BE(Ex)
              } else null == BE || BE(Ex)
            }
          };
          const vx = xx => {
            var Ex;
            return lH(zH)({
              mutationCb: cE,
              mousemoveCb: (xx, Ex) => tK({
                type: ox.IncrementalSnapshot,
                data: {
                  source: Ex,
                  positions: xx
                }
              }),
              mouseInteractionCb: xx => tK({
                type: ox.IncrementalSnapshot,
                data: Kx({
                  source: fx.MouseInteraction
                }, xx)
              }),
              scrollCb: TE,
              viewportResizeCb: xx => tK({
                type: ox.IncrementalSnapshot,
                data: Kx({
                  source: fx.ViewportResize
                }, xx)
              }),
              inputCb: xx => tK({
                type: ox.IncrementalSnapshot,
                data: Kx({
                  source: fx.Input
                }, xx)
              }),
              mediaInteractionCb: xx => tK({
                type: ox.IncrementalSnapshot,
                data: Kx({
                  source: fx.MediaInteraction
                }, xx)
              }),
              styleSheetRuleCb: xx => tK({
                type: ox.IncrementalSnapshot,
                data: Kx({
                  source: fx.StyleSheetRule
                }, xx)
              }),
              styleDeclarationCb: xx => tK({
                type: ox.IncrementalSnapshot,
                data: Kx({
                  source: fx.StyleDeclaration
                }, xx)
              }),
              canvasMutationCb: pE,
              fontCb: xx => tK({
                type: ox.IncrementalSnapshot,
                data: Kx({
                  source: fx.Font
                }, xx)
              }),
              selectionCb(xx) {
                tK({
                  type: ox.IncrementalSnapshot,
                  data: Kx({
                    source: fx.Selection
                  }, xx)
                })
              },
              customElementCb(xx) {
                tK({
                  type: ox.IncrementalSnapshot,
                  data: Kx({
                    source: fx.CustomElement
                  }, xx)
                })
              },
              blockClass: Tx,
              ignoreClass: hx,
              ignoreSelector: Px,
              maskTextClass: Zx,
              maskTextSelector: jx,
              maskInputOptions: sx,
              inlineStylesheet: Yx,
              sampling: wx,
              recordDOM: Vx,
              recordCanvas: Ix,
              canvasMaskingConfigured: jE,
              inlineImages: Mx,
              userTriggeredOnInput: Ux,
              collectFonts: kx,
              doc: xx,
              maskInputFn: ax,
              maskTextFn: Rx,
              maskAllElementAttributes: tx,
              maskAttributeFn: Ax,
              keepIframeSrcFn: ex,
              blockSelector: px,
              slimDOMOptions: EE,
              dataURLOptions: zx,
              mirror: XK,
              iframeManager: PE,
              stylesheetManager: hE,
              shadowDomManager: YE,
              processedNodeManager: ZE,
              canvasManager: bK,
              ignoreCSSAttributes: mx,
              attributeFilter: Lx,
              plugins: (null == Jx || null === (Ex = Jx.filter((xx => xx.observer))) || void 0 === Ex ? void 0 : Ex.map((xx => ({
                name: xx.name,
                observer: xx.observer,
                options: xx.options,
                callback: Ex => tK({
                  type: ox.Plugin,
                  data: {
                    plugin: xx.name,
                    payload: Ex
                  }
                })
              })))) || []
            }, bx)
          };
          PE.addLoadListener((xx => {
            try {
              const Hx = XK.getId(xx),
                Kx = vx(xx.contentDocument);
              if ("function" == typeof Kx && (Ex.push(Kx), -1 !== Hx)) {
                let xx = vE.get(Hx);
                xx || (xx = new Set, vE.set(Hx, xx)), xx.add(Kx)
              }
            } catch (Ex) {
              console.warn(Ex)
            }
          })), PE.addPageHideListener((xx => {
            const Ex = XK.getId(xx);
            null == BE || BE(Ex), JH(xx)
          }));
          let Bx = -1;
          const cx = xx => tK({
              type: ox.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: xx
              }
            }),
            Sx = () => {
              var xx, Ex, Hx, Kx;
              const rx = document,
                vx = null !== (xx = null !== (Ex = null !== (Hx = null !== (Kx = rx.fullscreenElement) && void 0 !== Kx ? Kx : rx.webkitFullscreenElement) && void 0 !== Hx ? Hx : rx.mozFullScreenElement) && void 0 !== Ex ? Ex : rx.msFullscreenElement) && void 0 !== xx ? xx : null,
                ox = vx ? XK.getId(vx) : -1;
              ox !== Bx && (-1 !== Bx && cx({
                id: Bx,
                enter: !1
              }), Bx = ox, -1 !== ox && cx({
                id: ox,
                enter: !0
              }))
            },
            dx = () => {
              if (Hx || rx) return;
              if (rx = !0, AK(), Hx) return;
              const xx = vx(document);
              Hx ? "function" == typeof xx && fH([xx]) : ("function" == typeof xx && Ex.push(xx), Ex.push(vH("fullscreenchange", Sx)), Ex.push(vH("webkitfullscreenchange", Sx)), Ex.push(vH("mozfullscreenchange", Sx)), Ex.push(vH("MSFullscreenChange", Sx)), DK = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? dx() : (Ex.push(vH("DOMContentLoaded", (() => {
            tK({
              type: ox.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === yx && setTimeout(dx, 0)
          }))), Ex.push(vH("load", (() => {
            tK({
              type: ox.Load,
              data: {}
            }), "load" === yx && dx()
          }), window))), () => {
            Hx = !0;
            try {
              null == xx || xx.flush()
            } catch (Ex) {}
            xx = void 0, fH(Ex), ZE.destroy(), PE.removeLoadListener(), PE.destroy(), vE.clear(), YE.reset(), XK.reset(), DK = !1, DH = void 0
          }
        } catch (Ex) {
          console.warn(Ex)
        }
      }
      VK.addCustomEvent = (xx, Ex) => {
        if (!DK) throw new Error("please add custom event after start recording");
        tK({
          type: ox.Custom,
          data: {
            tag: xx,
            payload: Ex
          }
        })
      }, VK.freezePage = () => {
        yH.forEach((xx => xx.freeze()))
      }, VK.takeFullSnapshot = xx => {
        if (!DK) throw new Error("please take full snapshot after start recording");
        AK(xx)
      }, VK.isRecording = () => DK, VK.mirror = XK, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var IK = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${IK.source}`, "i"), new RegExp(IK.source, "gi"), "0".repeat(32), "0".repeat(16);
      var lK = Object.create(null);

      function yK(xx) {
        return yK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        }, yK(xx)
      }

      function UK(xx, Ex, Hx) {
        return (Ex = function(xx) {
          var Ex = function(xx) {
            if ("object" != yK(xx) || !xx) return xx;
            var Ex = xx[Symbol.toPrimitive];
            if (void 0 !== Ex) {
              var Hx = Ex.call(xx, "string");
              if ("object" != yK(Hx)) return Hx;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(xx)
          }(xx);
          return "symbol" == yK(Ex) ? Ex : Ex + ""
        }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
          value: Hx,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : xx[Ex] = Hx, xx
      }
      lK.Node = Object.create(null), lK.ShadowRoot = Object.create(null), lK.MutationObserver = Object.create(null), lK.Element = Object.create(null);
      var kK = class {
          constructor(xx) {
            UK(this, "fileName", void 0), UK(this, "functionName", void 0), UK(this, "lineNumber", void 0), UK(this, "columnNumber", void 0), this.fileName = xx.fileName || "", this.functionName = xx.functionName || "", this.lineNumber = xx.lineNumber, this.columnNumber = xx.columnNumber
          }
          toString() {
            const xx = this.lineNumber || "",
              Ex = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${xx}:${Ex})` : `${this.fileName}:${xx}:${Ex}`
          }
        },
        MK = /(^|@)\S+:\d+/,
        JK = /^\s*at .*(\S+:\d+|\(native\))/m,
        eK = /^(eval@)?(\[native code])?$/,
        mK = {
          parse(xx) {
            return xx ? void 0 !== xx.stacktrace || void 0 !== xx["opera#sourceloc"] ? this.parseOpera(xx) : xx.stack && xx.stack.match(JK) ? this.parseV8OrIE(xx) : xx.stack ? this.parseFFOrSafari(xx) : [] : []
          },
          extractLocation(xx) {
            if (-1 === xx.indexOf(":")) return [xx];
            const Ex = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(xx.replace(/[()]/g, ""));
            if (!Ex) throw new Error(`Cannot parse given url: ${xx}`);
            return [Ex[1], Ex[2] || void 0, Ex[3] || void 0]
          },
          parseV8OrIE(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !!xx.match(JK)
            }), this).map((function(xx) {
              xx.indexOf("(eval ") > -1 && (xx = xx.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Ex = xx.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Hx = Ex.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Ex = Hx ? Ex.replace(Hx[0], "") : Ex;
              const Kx = Ex.split(/\s+/).slice(1),
                rx = this.extractLocation(Hx ? Hx[1] : Kx.pop());
              return new kK({
                functionName: Kx.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(rx[0]) > -1 ? void 0 : rx[0],
                lineNumber: rx[1],
                columnNumber: rx[2]
              })
            }), this)
          },
          parseFFOrSafari(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !xx.match(eK)
            }), this).map((function(xx) {
              if (xx.indexOf(" > eval") > -1 && (xx = xx.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === xx.indexOf("@") && -1 === xx.indexOf(":")) return new kK({
                functionName: xx
              });
              {
                const Ex = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Hx = xx.match(Ex),
                  Kx = Hx && Hx[1] ? Hx[1] : void 0,
                  rx = this.extractLocation(xx.replace(Ex, ""));
                return new kK({
                  functionName: Kx,
                  fileName: rx[0],
                  lineNumber: rx[1],
                  columnNumber: rx[2]
                })
              }
            }), this)
          },
          parseOpera(xx) {
            return !xx.stacktrace || xx.message.indexOf("\n") > -1 && xx.message.split("\n").length > xx.stacktrace.split("\n").length ? this.parseOpera9(xx) : xx.stack ? this.parseOpera11(xx) : this.parseOpera10(xx)
          },
          parseOpera9(xx) {
            const Ex = /Line (\d+).*script (?:in )?(\S+)/i,
              Hx = xx.message.split("\n"),
              Kx = [];
            for (let rx = 2, vx = Hx.length; vx > rx; rx += 2) {
              const xx = Ex.exec(Hx[rx]);
              xx && Kx.push(new kK({
                fileName: xx[2],
                lineNumber: parseFloat(xx[1])
              }))
            }
            return Kx
          },
          parseOpera10(xx) {
            const Ex = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Hx = xx.stacktrace.split("\n"),
              Kx = [];
            for (let rx = 0, vx = Hx.length; vx > rx; rx += 2) {
              const xx = Ex.exec(Hx[rx]);
              xx && Kx.push(new kK({
                functionName: xx[3] || void 0,
                fileName: xx[2],
                lineNumber: parseFloat(xx[1])
              }))
            }
            return Kx
          },
          parseOpera11(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !!xx.match(MK) && !xx.match(/^Error created at/)
            }), this).map((function(xx) {
              const Ex = xx.split("@"),
                Hx = this.extractLocation(Ex.pop());
              return new kK({
                functionName: (Ex.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Hx[0],
                lineNumber: Hx[1],
                columnNumber: Hx[2]
              })
            }), this)
          }
        };

      function LK(xx) {
        if (!xx || !xx.outerHTML) return "";
        let Ex = "";
        for (; xx.parentElement;) {
          let Hx = xx.localName;
          if (!Hx) break;
          Hx = Hx.toLowerCase();
          const Kx = xx.parentElement,
            rx = [];
          if (Kx.children && Kx.children.length > 0)
            for (let xx = 0; Kx.children.length > xx; xx++) {
              const Ex = Kx.children[xx];
              Ex.localName && Ex.localName.toLowerCase && Ex.localName.toLowerCase() === Hx && rx.push(Ex)
            }
          rx.length > 1 && (Hx += `:eq(${rx.indexOf(xx)})`), Ex = Hx + (Ex ? ">" + Ex : ""), xx = Kx
        }
        return Ex
      }

      function OK(xx) {
        return Array.isArray(xx)
      }

      function WK(xx) {
        return "object" == typeof xx && null !== xx && !OK(xx)
      }

      function iK(xx, Ex) {
        if (0 === Ex) return !0;
        const Hx = Object.keys(xx);
        for (const Kx of Hx)
          if (WK(xx[Kx]) && iK(xx[Kx], Ex - 1)) return !0;
        return !1
      }

      function zK(xx, Ex) {
        const Hx = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Hx, Ex);
        const Kx = [],
          rx = [];
        return JSON.stringify(xx, (function(xx, Ex) {
          if (Kx.length > 0) {
            const Hx = Kx.indexOf(this);
            ~Hx ? Kx.splice(Hx + 1) : Kx.push(this), ~Hx ? rx.splice(Hx, 1 / 0, xx) : rx.push(xx), ~Kx.indexOf(Ex) && (Ex = Kx[0] === Ex ? "[Circular ~]" : "[Circular ~." + rx.slice(0, Kx.indexOf(Ex)).join(".") + "]")
          } else Kx.push(Ex);
          if (null === Ex) return Ex;
          if (void 0 === Ex) return "undefined";
          if (WK(vx = Ex) && Object.keys(vx).length > Hx.numOfKeysLimit || "function" == typeof vx || WK(vx) && iK(vx, Hx.depthOfLimit)) return function(xx) {
            let Ex = xx.toString();
            return Hx.stringLengthLimit && Ex.length > Hx.stringLengthLimit && (Ex = `${Ex.slice(0,Hx.stringLengthLimit)}...`), Ex
          }(Ex);
          var vx;
          if ("bigint" == typeof Ex) return Ex.toString() + "n";
          if (Ex instanceof Event) {
            const xx = {};
            for (const Hx in Ex) {
              const Kx = Ex[Hx];
              xx[Hx] = OK(Kx) ? LK(Kx.length ? Kx[0] : null) : Kx
            }
            return xx
          }
          return Ex instanceof Node ? Ex instanceof HTMLElement ? Ex ? Ex.outerHTML : "" : Ex.nodeName : Ex instanceof Error ? Ex.stack ? Ex.stack + "\nEnd of stack for Error object" : Ex.name + ": " + Ex.message : Ex
        }))
      }
      var NK = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function CK(xx, Ex, Hx) {
        const Kx = Hx ? Object.assign({}, NK, Hx) : NK,
          rx = Kx.logger;
        if (!rx) return () => {};
        let vx;
        vx = "string" == typeof rx ? Ex[rx] : rx;
        let Bx = 0,
          ox = !1,
          fx = !0;
        const cx = [];
        if (Kx.level.includes("error")) {
          const Hx = Ex => {
            const Hx = Ex.message;
            xx({
              level: "error",
              trace: mK.parse(Ex.error).map((xx => xx.toString())),
              payload: [zK(Hx, Kx.stringifyOptions)]
            })
          };
          Ex.addEventListener("error", Hx), cx.push((() => {
            Ex.removeEventListener("error", Hx)
          }));
          const rx = Ex => {
            let Hx, rx;
            Ex.reason instanceof Error ? (Hx = Ex.reason, rx = [zK(`Uncaught (in promise) ${Hx.name}: ${Hx.message}`, Kx.stringifyOptions)]) : (Hx = new Error, rx = [zK("Uncaught (in promise)", Kx.stringifyOptions), zK(Ex.reason, Kx.stringifyOptions)]), xx({
              level: "error",
              trace: mK.parse(Hx).map((xx => xx.toString())),
              payload: rx
            })
          };
          Ex.addEventListener("unhandledrejection", rx), cx.push((() => {
            Ex.removeEventListener("unhandledrejection", rx)
          }))
        }
        for (const px of Kx.level) cx.push(Tx(vx, px));
        return () => {
          fx = !1, cx.forEach((xx => xx()))
        };

        function Tx(Ex, Hx) {
          return Ex[Hx] ? function(rx, vx) {
            try {
              if (!(vx in rx)) return () => {};
              const cx = rx[vx],
                Tx = {
                  next: cx
                },
                px = (rx => function() {
                  for (var vx = arguments.length, cx = new Array(vx), Tx = 0; Tx < vx; Tx++) cx[Tx] = arguments[Tx];
                  if (rx.apply(Ex, cx), fx && !("assert" === Hx && cx[0] || ox)) {
                    ox = !0;
                    try {
                      const Ex = mK.parse(new Error).map((xx => xx.toString())).splice(1),
                        rx = ("assert" === Hx ? cx.slice(1) : cx).map((xx => zK(xx, Kx.stringifyOptions)));
                      Bx++, Kx.lengthThreshold > Bx ? xx({
                        level: Hx,
                        trace: Ex,
                        payload: rx
                      }) : Bx === Kx.lengthThreshold && xx({
                        level: "warn",
                        trace: [],
                        payload: [zK("The number of log records reached the threshold.")]
                      })
                    } catch (xx) {
                      rx.apply(Ex, ["rrweb logger error:", xx, ...cx])
                    } finally {
                      ox = !1
                    }
                  }
                })((function() {
                  for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
                  return Tx.next.apply(this, Ex)
                }));
              return "function" == typeof px && (px.prototype = px.prototype || {}, Object.defineProperties(px, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: cx
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Tx
                }
              })), rx[vx] = px, () => {
                if (rx[vx] === px) return void(rx[vx] = Tx.next);
                const xx = xx => {
                  var Ex;
                  return "function" == typeof xx ? null !== (Ex = xx.__rrweb_layer__) && void 0 !== Ex ? Ex : xx.__posthog_layer__ : void 0
                };
                let Ex = rx[vx],
                  Hx = xx(Ex);
                for (; Hx;) {
                  if (Hx.next === px) return void(Hx.next = Tx.next);
                  Ex = Hx.next, Hx = xx(Ex)
                }
              }
            } catch (xx) {
              return () => {}
            }
          }(Ex, Hx) : () => {}
        }
      }
      const sK = "u" > typeof window ? window : void 0,
        xr = "u" > typeof globalThis ? globalThis : sK,
        Er = null == xr ? void 0 : xr.document,
        Hr = null == xr ? void 0 : xr.location;
      null != xr && xr.XMLHttpRequest && new xr.XMLHttpRequest;
      const Kr = "undefined" != typeof globalThis ? globalThis : sK;
      Kr && "undefined" == typeof self && (Kr.self = Kr), Kr && "undefined" == typeof File && (Kr.File = function() {});
      const rr = null != sK ? sK : {},
        vr = Object.prototype,
        Br = vr.hasOwnProperty,
        or = vr.toString,
        fr = Array.isArray || function(xx) {
          return "[object Array]" === or.call(xx)
        },
        cr = xx => "function" == typeof xx,
        Tr = xx => xx === Object(xx) && !fr(xx),
        pr = xx => void 0 === xx,
        hr = xx => "[object String]" == or.call(xx),
        Pr = xx => null === xx,
        Zr = xx => pr(xx) || Pr(xx),
        jr = xx => "[object Number]" == or.call(xx) && xx == xx,
        Yr = xx => "[object Boolean]" === or.call(xx),
        Sr = xx => xx instanceof FormData;

      function dr(xx, Ex, Hx, Kx, rx) {
        return Ex > Hx && (Kx.warn("min cannot be greater than max."), Ex = Hx), jr(xx) ? xx > Hx ? (Kx.warn(" cannot be  greater than max: " + Hx + ". Using max value instead."), Hx) : Ex > xx ? (Kx.warn(" cannot be less than min: " + Ex + ". Using min value instead."), Ex) : xx : (Kx.warn(" must be a number. using max or fallback. max: " + Hx + ", fallback: " + rx), dr(null != rx ? rx : Hx, Ex, Hx, Kx))
      }
      var Gr = class {
        constructor(xx) {
          this.C = {}, this.I = xx.I, this.R = dr(xx.bucketSize, 0, 100, xx.A), this.$ = dr(xx.refillRate, 0, this.R, xx.A), this.O = dr(xx.refillInterval, 0, 864e5, xx.A)
        }
        F(xx, Ex) {
          const Hx = Math.floor((Ex - xx.lastAccess) / this.O);
          Hx > 0 && (xx.tokens = Math.min(xx.tokens + Hx * this.$, this.R), xx.lastAccess = xx.lastAccess + Hx * this.O)
        }
        consumeRateLimit(xx) {
          var Ex;
          const Hx = Date.now(),
            Kx = String(xx);
          let rx = this.C[Kx];
          return rx ? this.F(rx, Hx) : (rx = {
            tokens: this.R,
            lastAccess: Hx
          }, this.C[Kx] = rx), 0 === rx.tokens || (rx.tokens--, 0 === rx.tokens && (null === (Ex = this.I) || void 0 === Ex || Ex.call(this, xx)), 0 === rx.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function ur(xx) {
        return xx ? xx.split("#")[0] : xx
      }
      const ar = "NativeGzipValidationError";
      let Rr;
      const tr = xx => {
          throw function(xx, Ex) {
            const Hx = new Error(Ex);
            try {
              Object.defineProperty(Hx, "name", {
                value: xx,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (xx) {}
            return Hx
          }(ar, `Native gzip produced invalid output: ${xx}`)
        },
        Ar = (br = vx((function*(xx, Ex) {
          18 > xx.size && tr("too-short");
          const Hx = new Uint8Array(yield xx.slice(0, 10).arrayBuffer());
          var Kx;
          (2 > (Kx = Hx).length || 31 !== Kx[0] || 139 !== Kx[1] || 8 !== Hx[2]) && tr("invalid-header");
          const rx = new DataView(yield xx.slice(xx.size - 8).arrayBuffer());
          rx.getUint32(0, !0) !== (xx => {
            const Ex = (() => {
              if (Rr) return Rr;
              Rr = [];
              for (let xx = 0; 256 > xx; xx++) {
                let Ex = xx;
                for (let xx = 0; 8 > xx; xx++) Ex = 1 & Ex ? 3988292384 ^ Ex >>> 1 : Ex >>> 1;
                Rr[xx] = Ex >>> 0
              }
              return Rr
            })();
            let Hx = 4294967295;
            for (let Kx = 0; xx.length > Kx; Kx++) Hx = Ex[255 & (Hx ^ xx[Kx])] ^ Hx >>> 8;
            return (4294967295 ^ Hx) >>> 0
          })(Ex) && tr("invalid-crc");
          const vx = Ex.length >>> 0;
          rx.getUint32(4, !0) !== vx && tr("invalid-size")
        })), function(xx, Ex) {
          return br.apply(this, arguments)
        });
      var br;

      function Qr() {
        return Qr = vx((function*(xx) {
          let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Ex = (new TextEncoder).encode(xx),
              Hx = new globalThis.CompressionStream("gzip"),
              rx = Hx.writable.getWriter(),
              Bx = rx.write(Ex).then((() => rx.close())).catch((Kx = vx((function*(xx) {
                try {
                  yield rx.abort(xx)
                } catch (xx) {}
                throw xx
              })), function(xx) {
                return Kx.apply(this, arguments)
              })),
              ox = new Response(Hx.readable).blob(),
              [fx] = yield Promise.all([ox, Bx]);
            return yield Ar(fx, Ex), fx
          } catch (xx) {
            if (null == Hx ? void 0 : Hx.rethrow) throw xx;
            return Ex && console.error("Failed to gzip compress data", xx), null
          }
          var Kx
        })), Qr.apply(this, arguments)
      }
      const nr = "0.9.4",
        wr = {
          DEBUG: !1,
          LIB_VERSION: nr,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: nr
        },
        Dr = function(xx) {
          let {
            debugEnabled: Ex
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Hx = {
            N(Hx) {
              let Kx;
              try {
                Kx = typeof window > "u" ? void 0 : window
              } catch (xx) {
                return
              }
              for (var rx = arguments.length, vx = new Array(rx > 1 ? rx - 1 : 0), Bx = 1; Bx < rx; Bx++) vx[Bx - 1] = arguments[Bx];
              Kx && (wr.DEBUG || Kx.POSTHOG_DEBUG || Ex) && !pr(Kx.console) && Kx.console && ("__rrweb_original__" in Kx.console[Hx] ? Kx.console[Hx].__rrweb_original__ : Kx.console[Hx])(xx, ...vx)
            },
            debug() {
              for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
              Hx.N("debug", ...Ex)
            },
            info() {
              for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
              Hx.N("log", ...Ex)
            },
            warn() {
              for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
              Hx.N("warn", ...Ex)
            },
            error() {
              for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
              Hx.N("error", ...Ex)
            },
            critical() {
              for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
              console.error(xx, ...Hx)
            },
            uninitializedWarning(xx) {
              Hx.error(`You must initialize PostHog before calling ${xx}`)
            },
            createLogger: (Ex, Hx) => Dr(`${xx} ${Ex}`, Hx)
          };
          return Hx
        },
        Fr = Dr("[PostHog.js]"),
        Xr = Fr.createLogger;

      function qr(xx, Ex) {
        if (!Zr(xx))
          if (fr(xx)) xx.forEach(Ex);
          else if (Sr(xx)) xx.forEach(((xx, Hx) => Ex(xx, Hx)));
        else
          for (const Hx in xx) Br.call(xx, Hx) && Ex(xx[Hx], Hx)
      }

      function gr(xx, Ex, Hx, Kx) {
        const {
          capture: rx = !1,
          passive: vx = !0
        } = null != Kx ? Kx : {};
        null == xx || xx.addEventListener(Ex, Hx, {
          capture: rx,
          passive: vx
        })
      }
      const Vr = ["localhost", "127.0.0.1"],
        Ir = xx => {
          const Ex = null == Er ? void 0 : Er.createElement("a");
          return pr(Ex) ? null : (Ex.href = xx, Ex)
        },
        lr = () => {},
        yr = xx => {
          var Ex;
          if (cr(xx)) return null !== (Ex = xx.__posthog_layer__) && void 0 !== Ex ? Ex : xx.__rrweb_layer__
        };

      function Ur(xx, Ex, Hx) {
        try {
          if (!(Ex in xx)) return lr;
          const Kx = {
              next: xx[Ex]
            },
            rx = Hx((function() {
              for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
              return Kx.next.apply(this, Ex)
            }));
          return cr(rx) && (rx.prototype = rx.prototype || {}, Object.defineProperties(rx, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Kx
            }
          })), xx[Ex] = rx, () => {
            if (xx[Ex] === rx) return void(xx[Ex] = Kx.next);
            let Hx = xx[Ex],
              vx = yr(Hx);
            for (; vx;) {
              if (vx.next === rx) return void(vx.next = Kx.next);
              Hx = vx.next, vx = yr(Hx)
            }
          }
        } catch (xx) {
          return lr
        }
      }

      function kr(xx, Ex) {
        var Hx;
        const Kx = function(xx) {
            try {
              return "string" == typeof xx ? new URL(xx).hostname : "url" in xx ? new URL(xx.url).hostname : xx.hostname
            } catch (xx) {
              return null
            }
          }(xx),
          rx = {
            hostname: Kx,
            isHostDenied: !1
          };
        if (!(null === (Hx = Ex.payloadHostDenyList) || void 0 === Hx ? void 0 : Hx.length) || !(null == Kx ? void 0 : Kx.trim().length)) return rx;
        for (const vx of Ex.payloadHostDenyList)
          if (Kx.endsWith(vx)) return {
            hostname: Kx,
            isHostDenied: !0
          };
        return rx
      }

      function Mr(xx) {
        var Ex;
        const Hx = null == sK || null === (Ex = sK.location) || void 0 === Ex ? void 0 : Ex.href;
        return pr(Hx) ? void 0 : function(xx, Ex) {
          var Hx;
          const Kx = null == xx || null === (Hx = xx.config) || void 0 === Hx ? void 0 : Hx.get_current_url;
          if (!cr(Kx)) return Ex;
          try {
            const xx = Kx(Ex);
            return hr(xx) && xx ? xx : Ex
          } catch (xx) {
            return Fr.error("Error in get_current_url, falling back to window.location.href", xx), Ex
          }
        }(xx, Hx)
      }
      const Jr = "$stored_person_properties",
        er = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        mr = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Lr = [16, 15, 14, 13],
        Or = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        Wr = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        ir = /[0-9A-Za-z_]/;

      function zr(xx) {
        let Ex = 0,
          Hx = !1;
        for (let Kx = xx.length - 1; Kx >= 0; Kx--) {
          let rx = xx.charCodeAt(Kx) - 48;
          Hx && (rx *= 2, rx > 9 && (rx -= 9)), Ex += rx, Hx = !Hx
        }
        return Ex % 10 == 0
      }
      const Nr = 1e6;

      function Cr(xx) {
        var Ex;
        return Math.min(Nr, null !== (Ex = xx.payloadSizeLimitBytes) && void 0 !== Ex ? Ex : Nr)
      }
      const sr = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: xx => xx,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Nr,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        xv = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Ev = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Hv = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Kv = xx => {
          Zr(xx) || qr(Object.keys(xx), (Ex => {
            (xx => {
              const Ex = xx.toLowerCase();
              return xv.includes(Ex) || Hv.some((xx => Ex.includes(xx)))
            })(Ex) && (xx[Ex] = "redacted")
          }))
        },
        rv = ["/s/", "/e/", "/i/"];

      function vv(xx, Ex, Hx, Kx) {
        if (Zr(xx)) return xx;
        let rx = (null == Ex ? void 0 : Ex["content-length"]) || function(xx) {
          return new Blob([xx]).size
        }(xx);
        return hr(rx) && (rx = parseInt(rx)), rx > Hx ? `[SessionRecording] ${Kx} body too large to record (${rx} bytes)` : xx
      }

      function Bv(xx, Ex) {
        if (Zr(xx)) return xx;
        let Hx = xx;
        return function(xx) {
          let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Zr(xx)) return !1;
          if (hr(xx)) {
            if (xx = xx.trim(), Ex ? er.test((xx || "").replace(/[- ]/g, "")) : function(xx) {
                let Ex;
                for (mr.lastIndex = 0; Ex = mr.exec(xx);) {
                  const xx = Ex[2];
                  if (!xx) continue;
                  const Hx = xx.replace(/[- ]/g, "");
                  for (let Ex = 0; Hx.length > Ex; Ex++)
                    for (const xx of Lr) {
                      const Kx = Ex + xx;
                      if (Hx.length >= Kx) {
                        const xx = Hx.slice(Ex, Kx);
                        if (er.test(xx) && zr(xx)) return !0
                      }
                    }
                }
                return !1
              }(xx)) return !1;
            if (Ex ? Or.test(xx) : function(xx) {
                let Ex;
                for (Wr.lastIndex = 0; Ex = Wr.exec(xx);) {
                  const xx = Ex[1],
                    Hx = Ex[3];
                  if (!(xx && Hx && ir.test(xx) && ir.test(Hx))) return !0
                }
                return !1
              }(xx)) return !1
          }
          return !0
        }(Hx, !1) || (Hx = "[SessionRecording] " + Ex + " body redacted"), qr(Ev, (xx => {
          (null == Hx ? void 0 : Hx.length) && -1 !== (null == Hx ? void 0 : Hx.indexOf(xx)) && (Hx = "[SessionRecording] " + Ex + " body redacted as might contain: " + xx)
        })), Hx
      }
      const ov = new WeakSet,
        fv = Xr("[Recorder]"),
        cv = xx => "navigation" === xx.entryType,
        Tv = xx => "resource" === xx.entryType,
        pv = () => {};

      function hv(xx, Ex) {
        var Hx;
        return cv(Ex) && "complete" === (null === (Hx = xx.document) || void 0 === Hx ? void 0 : Hx.readyState) && Ex.loadEventEnd > 0
      }

      function Pv(xx, Ex) {
        return Ex.recordInitialRequests ? xx.performance.getEntries().filter((Hx => hv(xx, Hx) || Tv(Hx) && Ex.initiatorTypes.includes(Hx.initiatorType))) : Ex.performanceEntryTypeToObserve.includes("navigation") ? function(xx) {
          var Ex;
          return "complete" !== (null === (Ex = xx.document) || void 0 === Ex ? void 0 : Ex.readyState) ? [] : xx.performance.getEntriesByType("navigation").filter((Ex => hv(xx, Ex)))
        }(xx) : []
      }

      function Zv(xx, Ex) {
        return !!Ex && (Yr(Ex) || Ex[xx])
      }

      function jv(xx) {
        if ("undefined" == typeof Request) return !1;
        if (xx instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(xx)
        } catch (xx) {
          return !1
        }
      }
      const Yv = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Sv(xx) {
        let {
          type: Ex,
          recordBody: Hx,
          headers: Kx,
          url: rx
        } = xx;

        function vx(xx) {
          const Ex = Object.keys(Kx).find((xx => "content-type" === xx.toLowerCase())),
            Hx = Ex && Kx[Ex];
          return xx.some((xx => null == Hx ? void 0 : Hx.toLowerCase().includes(xx)))
        }
        if (!Hx) return !1;
        if (function xx(Ex) {
            try {
              return "string" == typeof Ex ? Ex.startsWith("blob:") : Ex instanceof URL ? "blob:" === Ex.protocol : !!jv(Ex) && xx(Ex.url)
            } catch (xx) {
              return !1
            }
          }(rx)) return !1;
        if (vx(Yv)) return !1;
        if (Yr(Hx)) return !0;
        if (fr(Hx)) return vx(Hx);
        const Bx = Hx[Ex];
        return Yr(Bx) ? Bx : vx(Bx)
      }

      function dv(xx, Ex, Hx, Kx, rx) {
        return Gv.apply(this, arguments)
      }

      function Gv() {
        return Gv = vx((function*(xx, Ex, Hx, Kx, rx) {
          let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (vx > 10) return fv.warn("Failed to get performance entry for request", {
            url: Hx,
            initiatorType: Ex
          }), null;
          const Bx = function(xx, Ex) {
            for (let Hx = xx.length - 1; Hx >= 0; Hx -= 1)
              if (Ex(xx[Hx])) return xx[Hx]
          }(xx.performance.getEntriesByName(Hx), (xx => Tv(xx) && xx.initiatorType === Ex && (pr(Kx) || xx.startTime >= Kx) && (pr(rx) || rx >= xx.startTime)));
          return Bx || (yield new Promise((xx => setTimeout(xx, 50 * vx))), dv(xx, Ex, Hx, Kx, rx, vx + 1))
        })), Gv.apply(this, arguments)
      }

      function uv(xx) {
        let {
          body: Ex,
          options: Hx,
          url: Kx
        } = xx;
        if (Zr(Ex)) return null;
        const {
          hostname: rx,
          isHostDenied: vx
        } = kr(Kx, Hx);
        if (vx) return rx + " is in deny list";
        if (hr(Ex)) return Ex;
        if ((xx => "u" > typeof Document && xx instanceof Document)(Ex)) return Ex.textContent;
        if (Sr(Ex)) return function(xx) {
          let Ex, Hx, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const rx = [];
          return qr(xx, (function(xx, Kx) {
            pr(xx) || pr(Kx) || "undefined" === Kx || (Ex = encodeURIComponent((xx => xx instanceof File)(xx) ? xx.name : xx.toString()), Hx = encodeURIComponent(Kx), rx[rx.length] = Hx + "=" + Ex)
          })), rx.join(Kx)
        }(Ex);
        if (Tr(Ex)) try {
          return JSON.stringify(Ex)
        } catch (Ex) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Ex)
      }

      function av(xx, Ex) {
        let {
          entry: Hx,
          method: rx,
          status: vx,
          networkRequest: Bx,
          isInitial: ox,
          start: fx,
          end: cx,
          url: Tx,
          initiatorType: px
        } = Ex;
        fx = Hx ? Hx.startTime : fx, cx = Hx ? Hx.responseEnd : cx;
        const hx = Math.floor(Date.now() - xx.performance.now()),
          Px = Math.floor(hx + (fx || 0)),
          Zx = [Kx(Kx({}, Hx ? JSON.parse(JSON.stringify(Hx.toJSON())) : {
            name: Tx
          }), {}, {
            startTime: pr(fx) ? void 0 : Math.round(fx),
            endTime: pr(cx) ? void 0 : Math.round(cx),
            timeOrigin: hx,
            timestamp: Px,
            method: rx,
            initiatorType: px || (Hx ? Hx.initiatorType : void 0),
            status: vx,
            requestHeaders: Bx.requestHeaders,
            requestBody: Bx.requestBody,
            responseHeaders: Bx.responseHeaders,
            responseBody: Bx.responseBody,
            isInitial: ox
          })];
        if ((xx => !Pr(xx) && ("navigation" === xx.entryType || "resource" === xx.entryType))(Hx))
          for (const Kx of Hx.serverTiming || []) Zx.push({
            timeOrigin: hx,
            timestamp: Px,
            startTime: Math.round(Hx.startTime),
            name: Kx.name,
            duration: Kx.duration,
            entryType: "serverTiming"
          });
        return Zx
      }
      const Rv = ["video/", "audio/"];

      function tv(xx) {
        return Tr(xx) && cr(xx.getReader) && cr(xx.tee)
      }
      const Av = "[SessionReplay] Timeout while trying to read body",
        bv = "[SessionReplay] Failed to read body";

      function Qv(xx) {
        return `${bv}: ${xx}`
      }

      function nv(xx) {
        return `[SessionReplay] Body too large to record (> ${xx} bytes)`
      }

      function wv(xx, Ex) {
        if (!Ex.streamNetworkBody) return function(xx) {
          return new Promise((Ex => {
            const Hx = setTimeout((() => Ex(Av)), 500);
            try {
              xx.clone().text().then((xx => Ex(xx)), (xx => Ex(Qv(xx)))).finally((() => clearTimeout(Hx)))
            } catch (xx) {
              clearTimeout(Hx), Ex(bv)
            }
          }))
        }(xx);
        const Hx = Cr(Ex);
        return function(xx, Ex) {
          try {
            var Hx, Kx;
            const rx = null === (Hx = xx.headers) || void 0 === Hx || null === (Kx = Hx.get) || void 0 === Kx ? void 0 : Kx.call(Hx, "content-length");
            if (!rx) return !1;
            const vx = parseInt(rx, 10);
            return Number.isFinite(vx) && vx > Ex
          } catch (xx) {
            return !1
          }
        }(xx, Hx) ? Promise.resolve(nv(Hx)) : function(xx, Ex) {
          return new Promise((Hx => {
            let Kx, rx = !1;

            function vx() {
              try {
                null == Kx || Kx.cancel().catch((() => {}))
              } catch (xx) {}
            }

            function Bx(xx) {
              rx || (rx = !0, clearTimeout(ox), vx(), Hx(xx))
            }
            const ox = setTimeout((() => Bx(Av)), 500);
            let fx;
            try {
              fx = xx.clone()
            } catch (xx) {
              return void Bx(bv)
            }
            const cx = fx.body;
            if (!tv(cx) || "undefined" == typeof TextDecoder) {
              try {
                fx.text().then((xx => Bx(xx)), (xx => Bx(Qv(xx))))
              } catch (xx) {
                Bx(bv)
              }
              return
            }
            try {
              Kx = cx.getReader()
            } catch (xx) {
              return void Bx(bv)
            }
            const Tx = [];
            let px = 0;
            ! function xx() {
              Kx.read().then((Hx => {
                let {
                  done: Kx,
                  value: ox
                } = Hx;
                if (rx) vx();
                else if (Kx) Bx((new TextDecoder).decode(function(xx, Ex) {
                  const Hx = new Uint8Array(Ex);
                  let Kx = 0;
                  for (const rx of xx) Hx.set(rx, Kx), Kx += rx.byteLength;
                  return Hx
                }(Tx, px)));
                else {
                  if (ox) {
                    if (px + ox.byteLength > Ex) return void Bx(nv(Ex));
                    px += ox.byteLength, Tx.push(ox)
                  }
                  xx()
                }
              }), (xx => Bx(Qv(xx))))
            }()
          }))
        }(xx, Hx)
      }

      function Dv(xx) {
        return Fv.apply(this, arguments)
      }

      function Fv() {
        return (Fv = vx((function*(xx) {
          let {
            r: Ex,
            options: Hx,
            url: Kx
          } = xx;
          const {
            hostname: rx,
            isHostDenied: vx
          } = kr(Kx, Hx);
          return vx ? Promise.resolve(rx + " is in deny list") : wv(Ex, Hx)
        }))).apply(this, arguments)
      }

      function Xv(xx) {
        return qv.apply(this, arguments)
      }

      function qv() {
        return (qv = vx((function*(xx) {
          let {
            r: Ex,
            options: Hx,
            url: Kx
          } = xx;
          const rx = function(xx) {
            let {
              r: Ex,
              options: Hx,
              url: Kx
            } = xx;
            var rx;
            if ("chunked" === Ex.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const vx = null === (rx = Ex.headers.get("Content-Type")) || void 0 === rx ? void 0 : rx.toLowerCase(),
              Bx = Rv.some((xx => null == vx ? void 0 : vx.startsWith(xx)));
            if (vx && Bx) return `Content-Type ${vx} is not supported`;
            const {
              hostname: ox,
              isHostDenied: fx
            } = kr(Kx, Hx);
            return fx ? ox + " is in deny list" : null
          }({
            r: Ex,
            options: Hx,
            url: Kx
          });
          return Pr(rx) ? wv(Ex, Hx) : Promise.resolve(rx)
        }))).apply(this, arguments)
      }
      let gv = null;

      function Vv(xx, Ex, Hx) {
        if (!("performance" in Ex)) return () => {};
        if (gv) return fv.warn("Network observer already initialised, doing nothing"), () => {};
        const rx = Hx ? Object.assign({}, sr, Hx) : sr;
        let Bx = !0,
          ox = !1;
        const fx = Ex => {
            if (!Bx) return;
            const Hx = [];
            let vx = !1;
            Ex.requests.forEach((xx => {
              const Ex = "serverTiming" === xx.entryType;
              if (Ex && vx) return;
              let Kx;
              try {
                Kx = rx.maskRequestFn(xx)
              } catch (xx) {
                return ox || (ox = !0, fv.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Ex || (vx = !0))
              }
              Ex || (vx = !Kx || (xx => !!xx && ov.has(xx))(Kx)), Kx && Hx.push(Kx)
            })), Hx.length > 0 && xx(Kx(Kx({}, Ex), {}, {
              requests: Hx
            }))
          },
          cx = function(xx, Ex, Hx) {
            try {
              xx({
                requests: Pv(Ex, Hx).flatMap((xx => av(Ex, {
                  entry: xx,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (xx) {
              fv.error("Failed to capture initial performance entries for network capture", xx)
            }
            const Kx = Ex.PerformanceObserver,
              rx = null == Kx ? void 0 : Kx.supportedEntryTypes;
            if (!Kx || !fr(rx)) return;
            const vx = rx.filter((xx => Hx.performanceEntryTypeToObserve.includes(xx)));
            if (!vx.length) return;
            const Bx = new Kx((Kx => {
              xx({
                requests: Kx.getEntries().filter((xx => cv(xx) || Tv(xx) && Hx.initiatorTypes.includes(xx.initiatorType) && (xx => !Hx.recordBody && !Hx.recordHeaders || "xmlhttprequest" !== xx.initiatorType && "fetch" !== xx.initiatorType)(xx))).flatMap((xx => av(Ex, {
                  entry: xx,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Bx.observe({
              entryTypes: vx
            }), () => {
              Bx.disconnect()
            }
          }(fx, Ex, rx),
          Tx = rx.recordHeaders || rx.recordBody;
        if (!cx && !Tx) return Bx = !1, pv;
        let px = () => {},
          hx = () => {};
        return Tx && (px = function(xx, Ex, Hx) {
          if (!Hx.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Kx = Zv("request", Hx.recordHeaders),
            rx = Zv("response", Hx.recordHeaders),
            vx = Ur(Ex.XMLHttpRequest.prototype, "open", (vx => function(Bx, ox) {
              let fx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                cx = arguments.length > 3 ? arguments[3] : void 0,
                Tx = arguments.length > 4 ? arguments[4] : void 0;
              const px = this;
              try {
                const vx = new Request(ox),
                  fx = {};
                let cx, Tx;
                const hx = {},
                  Px = px.setRequestHeader.bind(px);
                px.setRequestHeader = (xx, Ex) => (hx[xx] = Ex, Px(xx, Ex)), Kx && (fx.requestHeaders = hx);
                const Zx = px.send.bind(px);
                px.send = xx => (Sv({
                  type: "request",
                  headers: hx,
                  url: ox,
                  recordBody: Hx.recordBody
                }) && (fx.requestBody = uv({
                  body: xx,
                  options: Hx,
                  url: ox
                })), cx = Ex.performance.now(), Zx(xx));
                const jx = () => {
                    px.removeEventListener("readystatechange", Yx), px.removeEventListener("error", jx), px.removeEventListener("abort", jx), px.removeEventListener("timeout", jx)
                  },
                  Yx = () => {
                    if (px.readyState !== px.DONE) return;
                    jx(), Tx = Ex.performance.now();
                    const Kx = {};
                    px.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((xx => {
                      const Ex = xx.split(": "),
                        Hx = Ex.shift(),
                        rx = Ex.join(": ");
                      Hx && (Kx[Hx] = rx)
                    })), rx && (fx.responseHeaders = Kx), Sv({
                      type: "response",
                      headers: Kx,
                      url: ox,
                      recordBody: Hx.recordBody
                    }) && (fx.responseBody = uv({
                      body: px.response,
                      options: Hx,
                      url: ox
                    })), dv(Ex, "xmlhttprequest", vx.url, cx, Tx).then((Hx => {
                      xx({
                        requests: av(Ex, {
                          entry: Hx,
                          method: Bx,
                          status: null == px ? void 0 : px.status,
                          networkRequest: fx,
                          start: cx,
                          end: Tx,
                          url: ox.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                px.addEventListener("readystatechange", Yx), px.addEventListener("error", jx), px.addEventListener("abort", jx), px.addEventListener("timeout", jx)
              } catch (xx) {
                fv.error("Failed to instrument XHR for network capture", xx)
              }
              vx.call(px, Bx, ox.toString(), fx, cx, Tx)
            }));
          return () => {
            vx()
          }
        }(fx, Ex, rx), hx = !0 === rx.captureFetchSynchronously ? function(xx, Ex, Hx) {
          if (!Hx.initiatorTypes.includes("fetch")) return () => {};
          const Kx = Zv("request", Hx.recordHeaders),
            rx = Zv("response", Hx.recordHeaders),
            Bx = Ur(Ex, "fetch", (Bx => function(ox, fx) {
              let cx;
              try {
                cx = new Request(ox, fx)
              } catch (xx) {
                fv.error("Failed to instrument fetch for network capture", xx);
                try {
                  return Promise.resolve(Bx(ox, fx))
                } catch (xx) {
                  return new Promise(((Hx, Kx) => Kx(xx)))
                }
              }
              const Tx = {};
              let px, hx;
              const Px = vx((function*() {
                  try {
                    const xx = {};
                    cx.headers.forEach(((Ex, Hx) => {
                      xx[Hx] = Ex
                    })), Kx && (Tx.requestHeaders = xx), !tv(null == fx ? void 0 : fx.body) && Sv({
                      type: "request",
                      headers: xx,
                      url: ox,
                      recordBody: Hx.recordBody
                    }) && (Tx.requestBody = yield Dv({
                      r: cx,
                      options: Hx,
                      url: ox
                    }))
                  } catch (xx) {
                    fv.error("Failed to record fetch request for network capture", xx)
                  }
                }))(),
                Zx = (jx = vx((function*(xx) {
                  try {
                    const Ex = {};
                    xx.headers.forEach(((xx, Hx) => {
                      Ex[Hx] = xx
                    })), rx && (Tx.responseHeaders = Ex), Sv({
                      type: "response",
                      headers: Ex,
                      url: ox,
                      recordBody: Hx.recordBody
                    }) && (Tx.responseBody = yield Xv({
                      r: xx,
                      options: Hx,
                      url: ox
                    }))
                  } catch (xx) {
                    fv.error("Failed to record fetch response for network capture", xx)
                  }
                })), function(xx) {
                  return jx.apply(this, arguments)
                });
              var jx;
              try {
                px = Ex.performance.now()
              } catch (xx) {}
              let Yx;
              try {
                Yx = jv(ox) ? Bx(cx) : Bx(ox, fx)
              } catch (xx) {
                Yx = new Promise(((Hx, Kx) => Kx(xx)))
              }
              const Sx = Promise.resolve(Yx).then((xx => {
                try {
                  hx = Ex.performance.now()
                } catch (xx) {}
                return {
                  status: "fulfilled",
                  response: xx
                }
              }), (xx => ({
                status: "rejected",
                error: xx
              })));
              return vx((function*() {
                let Hx;
                try {
                  yield Px;
                  const xx = yield Sx;
                  if ("rejected" === xx.status) throw xx.error;
                  return Hx = xx.response, yield Zx(Hx), Hx
                } finally {
                  (Kx = Hx, dv(Ex, "fetch", cx.url, px, hx).then((Hx => {
                    xx({
                      requests: av(Ex, {
                        entry: Hx,
                        method: cx.method,
                        status: null == Kx ? void 0 : Kx.status,
                        networkRequest: Tx,
                        start: px,
                        end: hx,
                        url: cx.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Kx
              }))()
            }));
          return () => {
            Bx()
          }
        }(fx, Ex, rx) : function(xx, Ex, Hx) {
          if (!Hx.initiatorTypes.includes("fetch")) return () => {};
          const Kx = Zv("request", Hx.recordHeaders),
            rx = Zv("response", Hx.recordHeaders),
            Bx = Ur(Ex, "fetch", (Bx => function() {
              var ox = vx((function*(vx, ox) {
                let fx, cx;
                try {
                  fx = new Request(vx, ox)
                } catch (xx) {
                  return fv.error("Failed to instrument fetch for network capture", xx), Bx(vx, ox)
                }
                const Tx = {};
                let px, hx;
                try {
                  try {
                    const xx = {};
                    fx.headers.forEach(((Ex, Hx) => {
                      xx[Hx] = Ex
                    })), Kx && (Tx.requestHeaders = xx), !tv(null == ox ? void 0 : ox.body) && Sv({
                      type: "request",
                      headers: xx,
                      url: vx,
                      recordBody: Hx.recordBody
                    }) && (Tx.requestBody = yield Dv({
                      r: fx,
                      options: Hx,
                      url: vx
                    }))
                  } catch (xx) {
                    fv.error("Failed to record fetch request for network capture", xx)
                  }
                  px = Ex.performance.now(), cx = jv(vx) ? yield Bx(fx): yield Bx(vx, ox), hx = Ex.performance.now();
                  try {
                    const xx = {};
                    cx.headers.forEach(((Ex, Hx) => {
                      xx[Hx] = Ex
                    })), rx && (Tx.responseHeaders = xx), Sv({
                      type: "response",
                      headers: xx,
                      url: vx,
                      recordBody: Hx.recordBody
                    }) && (Tx.responseBody = yield Xv({
                      r: cx,
                      options: Hx,
                      url: vx
                    }))
                  } catch (xx) {
                    fv.error("Failed to record fetch response for network capture", xx)
                  }
                  return cx
                } finally {
                  dv(Ex, "fetch", fx.url, px, hx).then((Hx => {
                    xx({
                      requests: av(Ex, {
                        entry: Hx,
                        method: fx.method,
                        status: null == cx ? void 0 : cx.status,
                        networkRequest: Tx,
                        start: px,
                        end: hx,
                        url: fx.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(xx, Ex) {
                return ox.apply(this, arguments)
              }
            }()));
          return () => {
            Bx()
          }
        }(fx, Ex, rx)), gv = () => {
          Bx = !1, null == cx || cx(), px(), hx(), gv = null
        }, gv
      }
      const Iv = "$replay_override_sampling",
        lv = "$replay_override_linked_flag",
        yv = "$replay_override_url_trigger",
        Uv = "$replay_override_event_trigger",
        kv = "$session_is_sampled",
        Mv = "$session_recording_url_trigger_activated_session",
        Jv = "$session_recording_event_trigger_activated_session",
        ev = "$posthog_sr_group_event_trigger_",
        mv = "$posthog_sr_group_url_trigger_",
        Lv = "$sess_rec_flush_size",
        Ov = "$sdk_debug_replay_event_trigger_status",
        Wv = "$sdk_debug_replay_linked_flag_trigger_status",
        iv = "$sdk_debug_replay_matched_recording_trigger_groups",
        zv = "$sdk_debug_replay_pending_trigger_conditions",
        Nv = "$sdk_debug_replay_remote_trigger_matching_config",
        Cv = "$sdk_debug_replay_trigger_groups_count",
        sv = "$sdk_debug_replay_url_trigger_status",
        xB = "$sdk_debug_rrweb_attached",
        EB = "$sdk_debug_rrweb_start_attempted",
        HB = "$session_recording_start_reason",
        KB = "disabled",
        rB = "sampled",
        vB = "active",
        BB = "buffering",
        oB = "paused",
        fB = "rrweb_error",
        cB = "trigger_activated",
        TB = "trigger_pending",
        pB = "trigger_disabled";

      function hB(xx, Ex, Hx, Kx, rx, vx) {
        return 0 === Ex ? pB : (null == xx ? void 0 : xx.get_property(Hx ? Kx + Hx : rx)) === vx ? cB : TB
      }

      function PB(xx, Ex, Hx) {
        return Ex.some((Ex => {
          var Kx;
          return "regex" === Ex.matching && (null !== (Kx = null == Hx ? void 0 : Hx.get(Ex.url)) && void 0 !== Kx ? Kx : new RegExp(Ex.url)).test(xx)
        }))
      }

      function ZB(xx) {
        return xx.includes("trigger_activated") ? cB : xx.includes("trigger_pending") ? TB : pB
      }

      function jB(xx) {
        const Ex = new Set(xx);
        switch (Ex.delete(pB), Ex.size) {
          case 0:
            return pB;
          case 1:
            return Array.from(Ex)[0];
          default:
            return TB
        }
      }
      var YB = class {
          constructor(xx) {
            this.q = xx
          }
          triggerStatus(xx) {
            return ZB(this.q.map((Ex => Ex.triggerStatus(xx))))
          }
          triggerStatusNoSideEffects(xx) {
            return ZB(this.q.map((Ex => Ex.triggerStatusNoSideEffects(xx))))
          }
          stop() {
            this.q.forEach((xx => xx.stop()))
          }
        },
        SB = class {
          constructor(xx) {
            this.q = xx
          }
          triggerStatus(xx) {
            return jB(this.q.map((Ex => Ex.triggerStatus(xx))))
          }
          triggerStatusNoSideEffects(xx) {
            return jB(this.q.map((Ex => Ex.triggerStatusNoSideEffects(xx))))
          }
          stop() {
            this.q.forEach((xx => xx.stop()))
          }
        },
        dB = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return cB
          }
          stop() {}
        };
      const GB = xx => "sessionRecording" in xx;
      var uB = class {
          constructor(xx, Ex) {
            this._instance = xx, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Ex
          }
          onConfig(xx) {
            var Ex, Hx;
            this.j = (GB(xx) ? Tr(xx.sessionRecording) ? null === (Ex = xx.sessionRecording) || void 0 === Ex ? void 0 : Ex.urlTriggers : [] : null == xx ? void 0 : xx.urlTriggers) || [], this.B = (GB(xx) ? Tr(xx.sessionRecording) ? null === (Hx = xx.sessionRecording) || void 0 === Hx ? void 0 : Hx.urlBlocklist : [] : null == xx ? void 0 : xx.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const xx of this.j)
              if ("regex" === xx.matching && !this.H.has(xx.url)) try {
                this.H.set(xx.url, new RegExp(xx.url))
              } catch (Ex) {
                Fr.error("Invalid URL trigger regex pattern:", xx.url, Ex)
              }
            for (const xx of this.B)
              if ("regex" === xx.matching && !this.U.has(xx.url)) try {
                this.U.set(xx.url, new RegExp(xx.url))
              } catch (Ex) {
                Fr.error("Invalid URL blocklist regex pattern:", xx.url, Ex)
              }
          }
          onRemoteConfig(xx) {
            this.onConfig(xx)
          }
          Z(xx) {
            return hB(this._instance, this.j.length, this.V, mv, Mv, xx)
          }
          triggerStatus(xx) {
            const Ex = this.triggerStatusNoSideEffects(xx);
            return this._instance.register_for_session({
              [sv]: Ex
            }), Ex
          }
          triggerStatusNoSideEffects(xx) {
            return this.Z(xx)
          }
          isCurrentUrlBlocked() {
            const xx = Mr(this._instance);
            if (!xx) return !1;
            try {
              return PB(xx, this.B, this.U)
            } catch (xx) {
              return !0
            }
          }
          checkUrlBlocklist(xx, Ex) {
            const Hx = Mr(this._instance);
            if (!Hx) return;
            if (Hx === this.W) return;
            this.W = Hx;
            const Kx = this.urlBlocked,
              rx = PB(Hx, this.B, this.U);
            Kx && rx || (rx && !Kx ? xx() : !rx && Kx && Ex())
          }
          checkUrlTriggerConditions(xx, Ex, Hx, Kx) {
            const rx = Mr(this._instance);
            if (!rx) return;
            if (rx === this.W) return;
            this.W = rx;
            const vx = this.urlBlocked,
              Bx = PB(rx, this.B, this.U);
            Bx && !vx ? xx() : !Bx && vx && Ex();
            const ox = this.Z(Kx) === cB,
              fx = PB(rx, this.j, this.H);
            !ox && fx && Hx("url", rx)
          }
          stop() {
            this.W = ""
          }
        },
        aB = class {
          constructor(xx) {
            this._instance = xx, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const xx = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Wv]: xx
            }), xx
          }
          triggerStatusNoSideEffects() {
            let xx = TB;
            return Zr(this.linkedFlag) && (xx = pB), this.linkedFlagSeen && (xx = cB), xx
          }
          onConfig(xx, Ex) {
            var Hx;
            if (this.linkedFlag = (GB(xx) ? Tr(xx.sessionRecording) ? null === (Hx = xx.sessionRecording) || void 0 === Hx ? void 0 : Hx.linkedFlag : null : null == xx ? void 0 : xx.linkedFlag) || null, !Zr(this.linkedFlag) && !this.linkedFlagSeen) {
              const xx = hr(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Hx = hr(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Kx, rx) => {
                let vx = !1;
                if (Tr(rx) && xx in rx) {
                  const Ex = rx[xx];
                  vx = Yr(Ex) ? !0 === Ex : Hx ? Ex === Hx : !!Ex
                }
                const Bx = vx && !this.linkedFlagSeen;
                this.linkedFlagSeen = vx, Bx && Ex(xx, Hx)
              }))
            }
          }
          onRemoteConfig(xx, Ex) {
            this.onConfig(xx, Ex)
          }
          stop() {
            this.J()
          }
        },
        RB = class {
          constructor(xx, Ex) {
            this._instance = xx, this.K = [], this.V = Ex
          }
          onConfig(xx) {
            var Ex;
            this.K = (GB(xx) ? Tr(xx.sessionRecording) ? null === (Ex = xx.sessionRecording) || void 0 === Ex ? void 0 : Ex.eventTriggers : [] : null == xx ? void 0 : xx.eventTriggers) || []
          }
          onRemoteConfig(xx) {
            this.onConfig(xx)
          }
          X(xx) {
            return hB(this._instance, this.K.length, this.V, ev, Jv, xx)
          }
          triggerStatus(xx) {
            const Ex = this.triggerStatusNoSideEffects(xx);
            return this._instance.register_for_session({
              [Ov]: Ex
            }), Ex
          }
          triggerStatusNoSideEffects(xx) {
            return this.X(xx)
          }
          checkEventTriggerConditions(xx, Ex, Hx) {
            if (0 === this.K.length) return;
            const Kx = this.X(Hx) === cB,
              rx = this.K.includes(xx);
            !Kx && rx && Ex("event", xx)
          }
          stop() {}
        },
        tB = class {
          constructor(xx, Ex, Hx) {
            if (this._instance = xx, this.group = Ex, this.Y = new uB(xx, Ex.id), this.tt = new RB(xx, Ex.id), this.et = new aB(xx), Ex.conditions.events && Ex.conditions.events.length > 0 || Ex.conditions.urls && Ex.conditions.urls.length > 0 || Ex.conditions.flag) {
              const xx = (Ex.conditions.events || []).map((xx => xx.name)),
                Kx = {
                  urlTriggers: Ex.conditions.urls || [],
                  eventTriggers: xx,
                  linkedFlag: Ex.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Kx), this.tt.onConfig(Kx), this.et.onConfig(Kx, Hx);
              const rx = [this.tt, this.Y, this.et];
              this.nt = "any" === Ex.conditions.matchType ? new YB(rx) : new SB(rx)
            } else this.nt = new dB
          }
          triggerStatus(xx) {
            return this.nt.triggerStatus(xx)
          }
          triggerStatusNoSideEffects(xx) {
            return this.nt.triggerStatusNoSideEffects(xx)
          }
          getPendingTriggerConditions(xx) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(xx) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(xx)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(xx)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((xx => {
              let {
                status: Ex
              } = xx;
              return Ex === TB
            })).map((xx => {
              let {
                label: Ex
              } = xx;
              return Ex
            }))
          }
          checkEventTriggerConditions(xx, Ex, Hx) {
            this.tt.checkEventTriggerConditions(xx, Ex, Hx)
          }
          checkUrlTriggerConditions(xx, Ex, Hx, Kx) {
            this.Y.checkUrlTriggerConditions(xx, Ex, Hx, Kx)
          }
          activateTrigger(xx, Ex) {
            var Hx;
            const Kx = "url" === xx ? mv + this.group.id : ev + this.group.id;
            null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.register({
              [Kx]: Ex
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function AB(xx) {
        if (xx.rrwebError) return fB;
        if (!xx.receivedFlags) return BB;
        if (!xx.isRecordingEnabled) return KB;
        if (xx.urlTriggerMatching.urlBlocked) return oB;
        const Ex = !0 === xx.isSampled,
          Hx = new YB([xx.eventTriggerMatching, xx.urlTriggerMatching, xx.linkedFlagMatching]).triggerStatus(xx.sessionId);
        return Ex ? rB : "trigger_activated" === Hx ? vB : "trigger_pending" === Hx ? BB : !1 === xx.isSampled ? KB : vB
      }

      function bB(xx) {
        if (xx.rrwebError) return fB;
        if (!xx.receivedFlags) return BB;
        if (!xx.isRecordingEnabled) return KB;
        if (xx.urlTriggerMatching.urlBlocked) return oB;
        const Ex = new SB([xx.eventTriggerMatching, xx.urlTriggerMatching, xx.linkedFlagMatching]).triggerStatus(xx.sessionId),
          Hx = Ex !== pB,
          Kx = Yr(xx.isSampled);
        return Hx && "trigger_pending" === Ex ? BB : Hx && "trigger_disabled" === Ex || Kx && !xx.isSampled ? KB : !0 === xx.isSampled ? rB : vB
      }

      function QB() {
        const xx = [];
        return function(Ex, Hx) {
          if (Tr(Hx) || fr(Hx)) {
            for (; xx.length > 0 && xx[xx.length - 1] !== this;) xx.pop();
            return xx.includes(Hx) ? "[Circular]" : (xx.push(Hx), Hx)
          }
          return Hx
        }
      }

      function nB(xx) {
        try {
          const Ex = JSON.stringify(xx, QB());
          return Ex ? new Blob([Ex]).size : 0
        } catch (xx) {
          return -1
        }
      }

      function wB(xx) {
        if (Pr(xx)) return 4;
        if (pr(xx)) return 0;
        switch (typeof xx) {
          case "string":
            return xx.length + 2;
          case "number":
            return String(xx).length;
          case "boolean":
            return xx ? 4 : 5;
          case "object": {
            if (fr(xx)) {
              let Ex = 2;
              for (let Hx = 0; xx.length > Hx; Hx++) {
                Hx > 0 && (Ex += 1);
                const Kx = xx[Hx];
                Ex += pr(Kx) || Pr(Kx) ? 4 : wB(Kx)
              }
              return Ex
            }
            const Ex = xx;
            let Hx = 2,
              Kx = !0;
            for (const xx in Ex) {
              if (!{}.hasOwnProperty.call(Ex, xx)) continue;
              const rx = Ex[xx];
              pr(rx) || (Kx || (Hx += 1), Kx = !1, Hx += xx.length + 3 + wB(rx))
            }
            return Hx
          }
          default:
            return 0
        }
      }

      function DB(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (xx.size >= Ex && xx.data.length > 1) {
          const Ex = Math.floor(xx.data.length / 2),
            Hx = xx.sizes.slice(0, Ex),
            Kx = xx.sizes.slice(Ex);
          return [DB({
            size: Hx.reduce(((xx, Ex) => xx + Ex), 0),
            data: xx.data.slice(0, Ex),
            sizes: Hx,
            sessionId: xx.sessionId,
            windowId: xx.windowId
          }), DB({
            size: Kx.reduce(((xx, Ex) => xx + Ex), 0),
            data: xx.data.slice(Ex),
            sizes: Kx,
            sessionId: xx.sessionId,
            windowId: xx.windowId
          })].flatMap((xx => xx))
        }
        return [xx]
      }
      var FB = Uint8Array,
        XB = Uint16Array,
        qB = Uint32Array,
        gB = new FB([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        VB = new FB([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        IB = new FB([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        lB = function(xx, Ex) {
          for (var Hx = new XB(31), Kx = 0; 31 > Kx; ++Kx) Hx[Kx] = Ex += 1 << xx[Kx - 1];
          var rx = new qB(Hx[30]);
          for (Kx = 1; 30 > Kx; ++Kx)
            for (var vx = Hx[Kx]; Hx[Kx + 1] > vx; ++vx) rx[vx] = vx - Hx[Kx] << 5 | Kx;
          return [Hx, rx]
        },
        yB = lB(gB, 2),
        UB = yB[1];
      yB[0][28] = 258, UB[258] = 28;
      for (var kB = lB(VB, 0)[1], MB = new XB(32768), JB = 0; 32768 > JB; ++JB) {
        var eB = (43690 & JB) >>> 1 | (21845 & JB) << 1;
        MB[JB] = ((65280 & (eB = (61680 & (eB = (52428 & eB) >>> 2 | (13107 & eB) << 2)) >>> 4 | (3855 & eB) << 4)) >>> 8 | (255 & eB) << 8) >>> 1
      }
      var mB = function(xx, Ex, Hx) {
          for (var Kx = xx.length, rx = 0, vx = new XB(Ex); Kx > rx; ++rx) ++vx[xx[rx] - 1];
          var Bx, ox = new XB(Ex);
          for (rx = 0; Ex > rx; ++rx) ox[rx] = ox[rx - 1] + vx[rx - 1] << 1;
          if (Hx) {
            Bx = new XB(1 << Ex);
            var fx = 15 - Ex;
            for (rx = 0; Kx > rx; ++rx)
              if (xx[rx])
                for (var cx = rx << 4 | xx[rx], Tx = Ex - xx[rx], px = ox[xx[rx] - 1]++ << Tx, hx = px | (1 << Tx) - 1; hx >= px; ++px) Bx[MB[px] >>> fx] = cx
          } else
            for (Bx = new XB(Kx), rx = 0; Kx > rx; ++rx) Bx[rx] = MB[ox[xx[rx] - 1]++] >>> 15 - xx[rx];
          return Bx
        },
        LB = new FB(288);
      for (JB = 0; 144 > JB; ++JB) LB[JB] = 8;
      for (JB = 144; 256 > JB; ++JB) LB[JB] = 9;
      for (JB = 256; 280 > JB; ++JB) LB[JB] = 7;
      for (JB = 280; 288 > JB; ++JB) LB[JB] = 8;
      var OB = new FB(32);
      for (JB = 0; 32 > JB; ++JB) OB[JB] = 5;
      var WB = mB(LB, 9, 0),
        iB = mB(OB, 5, 0),
        zB = function(xx) {
          return (xx / 8 | 0) + (7 & xx && 1)
        },
        NB = function(xx, Ex, Hx) {
          (null == Ex || 0 > Ex) && (Ex = 0), (null == Hx || Hx > xx.length) && (Hx = xx.length);
          var Kx = new(xx instanceof XB ? XB : xx instanceof qB ? qB : FB)(Hx - Ex);
          return Kx.set(xx.subarray(Ex, Hx)), Kx
        },
        CB = function(xx, Ex, Hx) {
          var Kx = Ex / 8 | 0;
          xx[Kx] |= Hx <<= 7 & Ex, xx[Kx + 1] |= Hx >>> 8
        },
        sB = function(xx, Ex, Hx) {
          var Kx = Ex / 8 | 0;
          xx[Kx] |= Hx <<= 7 & Ex, xx[Kx + 1] |= Hx >>> 8, xx[Kx + 2] |= Hx >>> 16
        },
        xo = function(xx, Ex) {
          for (var Hx = [], Kx = 0; xx.length > Kx; ++Kx) xx[Kx] && Hx.push({
            s: Kx,
            f: xx[Kx]
          });
          var rx = Hx.length,
            vx = Hx.slice();
          if (!rx) return [new FB(0), 0];
          if (1 == rx) {
            var Bx = new FB(Hx[0].s + 1);
            return Bx[Hx[0].s] = 1, [Bx, 1]
          }
          Hx.sort((function(xx, Ex) {
            return xx.f - Ex.f
          })), Hx.push({
            s: -1,
            f: 25001
          });
          var ox = Hx[0],
            fx = Hx[1],
            cx = 0,
            Tx = 1,
            px = 2;
          for (Hx[0] = {
              s: -1,
              f: ox.f + fx.f,
              l: ox,
              r: fx
            }; Tx != rx - 1;) ox = Hx[Hx[px].f > Hx[cx].f ? cx++ : px++], fx = Hx[cx != Tx && Hx[px].f > Hx[cx].f ? cx++ : px++], Hx[Tx++] = {
            s: -1,
            f: ox.f + fx.f,
            l: ox,
            r: fx
          };
          var hx = vx[0].s;
          for (Kx = 1; rx > Kx; ++Kx) vx[Kx].s > hx && (hx = vx[Kx].s);
          var Px = new XB(hx + 1),
            Zx = Eo(Hx[Tx - 1], Px, 0);
          if (Zx > Ex) {
            Kx = 0;
            var jx = 0,
              Yx = Zx - Ex,
              Sx = 1 << Yx;
            for (vx.sort((function(xx, Ex) {
                return Px[Ex.s] - Px[xx.s] || xx.f - Ex.f
              })); rx > Kx; ++Kx) {
              var dx = vx[Kx].s;
              if (Ex >= Px[dx]) break;
              jx += Sx - (1 << Zx - Px[dx]), Px[dx] = Ex
            }
            for (jx >>>= Yx; jx > 0;) {
              var Gx = vx[Kx].s;
              Ex > Px[Gx] ? jx -= 1 << Ex - Px[Gx]++ - 1 : ++Kx
            }
            for (; Kx >= 0 && jx; --Kx) {
              var ux = vx[Kx].s;
              Px[ux] == Ex && (--Px[ux], ++jx)
            }
            Zx = Ex
          }
          return [new FB(Px), Zx]
        },
        Eo = function(xx, Ex, Hx) {
          return -1 == xx.s ? Math.max(Eo(xx.l, Ex, Hx + 1), Eo(xx.r, Ex, Hx + 1)) : Ex[xx.s] = Hx
        },
        Ho = function(xx) {
          for (var Ex = xx.length; Ex && !xx[--Ex];);
          for (var Hx = new XB(++Ex), Kx = 0, rx = xx[0], vx = 1, Bx = function(xx) {
              Hx[Kx++] = xx
            }, ox = 1; Ex >= ox; ++ox)
            if (xx[ox] == rx && ox != Ex) ++vx;
            else {
              if (!rx && vx > 2) {
                for (; vx > 138; vx -= 138) Bx(32754);
                vx > 2 && (Bx(vx > 10 ? vx - 11 << 5 | 28690 : vx - 3 << 5 | 12305), vx = 0)
              } else if (vx > 3) {
                for (Bx(rx), --vx; vx > 6; vx -= 6) Bx(8304);
                vx > 2 && (Bx(vx - 3 << 5 | 8208), vx = 0)
              }
              for (; vx--;) Bx(rx);
              vx = 1, rx = xx[ox]
            } return [Hx.subarray(0, Kx), Ex]
        },
        Ko = function(xx, Ex) {
          for (var Hx = 0, Kx = 0; Ex.length > Kx; ++Kx) Hx += xx[Kx] * Ex[Kx];
          return Hx
        },
        ro = function(xx, Ex, Hx) {
          var Kx = Hx.length,
            rx = zB(Ex + 2);
          xx[rx] = 255 & Kx, xx[rx + 1] = Kx >>> 8, xx[rx + 2] = 255 ^ xx[rx], xx[rx + 3] = 255 ^ xx[rx + 1];
          for (var vx = 0; Kx > vx; ++vx) xx[rx + vx + 4] = Hx[vx];
          return 8 * (rx + 4 + Kx)
        },
        vo = function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx) {
          CB(Ex, Tx++, Hx), ++rx[256];
          for (var px = xo(rx, 15), hx = px[0], Px = px[1], Zx = xo(vx, 15), jx = Zx[0], Yx = Zx[1], Sx = Ho(hx), dx = Sx[0], Gx = Sx[1], ux = Ho(jx), ax = ux[0], Rx = ux[1], tx = new XB(19), Ax = 0; dx.length > Ax; ++Ax) tx[31 & dx[Ax]]++;
          for (Ax = 0; ax.length > Ax; ++Ax) tx[31 & ax[Ax]]++;
          for (var bx = xo(tx, 7), Qx = bx[0], nx = bx[1], wx = 19; wx > 4 && !Qx[IB[wx - 1]]; --wx);
          var Dx, Fx, Xx, qx, gx = cx + 5 << 3,
            Vx = Ko(rx, LB) + Ko(vx, OB) + Bx,
            Ix = Ko(rx, hx) + Ko(vx, jx) + Bx + 14 + 3 * wx + Ko(tx, Qx) + (2 * tx[16] + 3 * tx[17] + 7 * tx[18]);
          if (Vx >= gx && Ix >= gx) return ro(Ex, Tx, xx.subarray(fx, fx + cx));
          if (CB(Ex, Tx, 1 + (Vx > Ix)), Tx += 2, Vx > Ix) {
            Dx = mB(hx, Px, 0), Fx = hx, Xx = mB(jx, Yx, 0), qx = jx;
            var lx = mB(Qx, nx, 0);
            for (CB(Ex, Tx, Gx - 257), CB(Ex, Tx + 5, Rx - 1), CB(Ex, Tx + 10, wx - 4), Tx += 14, Ax = 0; wx > Ax; ++Ax) CB(Ex, Tx + 3 * Ax, Qx[IB[Ax]]);
            Tx += 3 * wx;
            for (var yx = [dx, ax], Ux = 0; 2 > Ux; ++Ux) {
              var kx = yx[Ux];
              for (Ax = 0; kx.length > Ax; ++Ax) CB(Ex, Tx, lx[Mx = 31 & kx[Ax]]), Tx += Qx[Mx], Mx > 15 && (CB(Ex, Tx, kx[Ax] >>> 5 & 127), Tx += kx[Ax] >>> 12)
            }
          } else Dx = WB, Fx = LB, Xx = iB, qx = OB;
          for (Ax = 0; ox > Ax; ++Ax)
            if (Kx[Ax] > 255) {
              var Mx;
              sB(Ex, Tx, Dx[257 + (Mx = Kx[Ax] >>> 18 & 31)]), Tx += Fx[Mx + 257], Mx > 7 && (CB(Ex, Tx, Kx[Ax] >>> 23 & 31), Tx += gB[Mx]);
              var Jx = 31 & Kx[Ax];
              sB(Ex, Tx, Xx[Jx]), Tx += qx[Jx], Jx > 3 && (sB(Ex, Tx, Kx[Ax] >>> 5 & 8191), Tx += VB[Jx])
            } else sB(Ex, Tx, Dx[Kx[Ax]]), Tx += Fx[Kx[Ax]];
          return sB(Ex, Tx, Dx[256]), Tx + Fx[256]
        },
        Bo = new qB([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        oo = (new FB(0), function() {
          for (var xx = new qB(256), Ex = 0; 256 > Ex; ++Ex) {
            for (var Hx = Ex, Kx = 9; --Kx;) Hx = (1 & Hx && 3988292384) ^ Hx >>> 1;
            xx[Ex] = Hx
          }
          return xx
        }()),
        fo = function(xx, Ex, Hx) {
          for (; Hx; ++Ex) xx[Ex] = Hx, Hx >>>= 8
        };

      function co(xx, Ex) {
        var Hx = "";
        if (!Ex && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(xx);
        for (var Kx = 0; xx.length > Kx;) {
          var rx = xx[Kx++];
          128 > rx || Ex ? Hx += String.fromCharCode(rx) : 224 > rx ? Hx += String.fromCharCode((31 & rx) << 6 | 63 & xx[Kx++]) : 240 > rx ? Hx += String.fromCharCode((15 & rx) << 12 | (63 & xx[Kx++]) << 6 | 63 & xx[Kx++]) : (rx = ((15 & rx) << 18 | (63 & xx[Kx++]) << 12 | (63 & xx[Kx++]) << 6 | 63 & xx[Kx++]) - 65536, Hx += String.fromCharCode(55296 | rx >> 10, 56320 | 1023 & rx))
        }
        return Hx
      }
      var To = class {
        constructor(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Hx, Kx, rx, vx;
          this._rrweb = xx, this.it = Ex, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const xx = Date.now(),
              Ex = xx - this.ot;
            Ex > 0 ? (this.ct = Math.min(this.dt, this.ct + Ex / 1e3 * this.ht), this.ot = xx) : this.ot = xx
          }, this.ft = xx => {
            if (!this.rt[xx]) {
              var Ex, Hx;
              this.rt[xx] = !0;
              const Kx = this.vt(xx);
              null === (Ex = (Hx = this.it).onBlockedNode) || void 0 === Ex || Ex.call(Hx, xx, Kx)
            }
          }, this.yt = xx => {
            const Ex = this.vt(xx);
            if ("svg" !== (null == Ex ? void 0 : Ex.nodeName) && Ex instanceof Element) {
              const xx = Ex.closest("svg");
              if (xx) return [this._rrweb.mirror.getId(xx), xx]
            }
            return [xx, Ex]
          }, this.vt = xx => this._rrweb.mirror.HJ(xx), this.bt = xx => {
            var Ex, Hx, Kx, rx, vx, Bx, ox, fx;
            return (null !== (Ex = null === (Hx = xx.removes) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : 0) + (null !== (Kx = null === (rx = xx.attributes) || void 0 === rx ? void 0 : rx.length) && void 0 !== Kx ? Kx : 0) + (null !== (vx = null === (Bx = xx.texts) || void 0 === Bx ? void 0 : Bx.length) && void 0 !== vx ? vx : 0) + (null !== (ox = null === (fx = xx.adds) || void 0 === fx ? void 0 : fx.length) && void 0 !== ox ? ox : 0)
          }, this.throttleMutations = xx => {
            if (3 !== xx.type || 0 !== xx.data.source) return xx;
            const Ex = xx.data,
              Hx = this.bt(Ex);
            if (Ex.attributes) {
              const xx = Ex.attributes.length;
              Ex.attributes = Ex.attributes.filter((xx => {
                const [Ex] = this.yt(xx.id);
                return !this.wt.consumeRateLimit(Ex) && xx
              }));
              const Hx = xx - Ex.attributes.length;
              var Kx, rx;
              Hx > 0 && (null === (Kx = (rx = this.it).onDroppedAttributeMutations) || void 0 === Kx || Kx.call(rx, Hx))
            }
            const vx = this.bt(Ex);
            if (0 === vx && Hx !== vx) return;
            if (this.kt) return xx;
            this.ut();
            const Bx = wB(xx);
            var ox, fx;
            return Bx > this.ct ? (null === (ox = (fx = this.it).onDroppedOversizedMutation) || void 0 === ox || ox.call(fx, Bx), void this._t()) : (this.ct -= Bx, xx)
          }, this._t = () => {
            if (this.St) return;
            const xx = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var xx, Ex;
              this.St = void 0, this.st = Date.now(), null === (xx = (Ex = this.it).requestFullSnapshot) || void 0 === xx || xx.call(Ex)
            }), xx)
          }, this.wt = new Gr({
            bucketSize: null !== (Hx = this.it.bucketSize) && void 0 !== Hx ? Hx : 100,
            refillRate: null !== (Kx = this.it.refillRate) && void 0 !== Kx ? Kx : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Fr
          }), this.dt = null !== (rx = this.it.bytesBucketSize) && void 0 !== rx ? rx : 0, this.ht = null !== (vx = this.it.bytesRefillRate) && void 0 !== vx ? vx : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Bx = this.it.resyncIntervalMs;
          this.xt = jr(Bx) && Number.isFinite(Bx) && Bx > 0 ? Bx : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(xx) {
        return 0 > xx ? Math.ceil(xx) : Math.floor(xx)
      }), Number.isInteger || (Number.isInteger = function(xx) {
        return jr(xx) && isFinite(xx) && Math.floor(xx) === xx
      }), sK && !pr(sK.crypto) && crypto;
      let po = null;
      const ho = {
        At() {
          if (!Pr(po)) return po;
          if (po = !0, pr(sK)) po = !1;
          else try {
            const xx = "__support__";
            ho.$t(xx, "xyz"), '"xyz"' !== ho.Ot(xx) && (po = !1), ho.Pt(xx)
          } catch (xx) {
            po = !1
          }
          return po
        },
        Lt(xx) {
          Fr.error("sessionStorage error: ", xx)
        },
        Ot(xx) {
          try {
            return null == sK ? void 0 : sK.sessionStorage.getItem(xx)
          } catch (xx) {
            ho.Lt(xx)
          }
          return null
        },
        Dt(xx) {
          try {
            return JSON.parse(ho.Ot(xx)) || null
          } catch (xx) {}
          return null
        },
        $t(xx, Ex) {
          try {
            return null == sK || sK.sessionStorage.setItem(xx, JSON.stringify(Ex)), !0
          } catch (xx) {
            ho.Lt(xx)
          }
          return !1
        },
        Pt(xx) {
          try {
            null == sK || sK.sessionStorage.removeItem(xx)
          } catch (xx) {
            ho.Lt(xx)
          }
        }
      };
      wr.DEBUG = !1, wr.LIB_VERSION = "1.438.7", wr.LIB_NAME = "web";
      var Po = wr,
        Zo = class {
          constructor(xx) {
            if (!xx.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = xx.get_property.bind(xx), this.Nt = xx.persistence.set_property.bind(xx.persistence)
          }
          trackSize(xx, Ex) {
            this.Nt(Lv, {
              sessionId: xx,
              size: this.currentTrackedSize(xx) + Ex
            })
          }
          currentTrackedSize(xx) {
            const Ex = this.Ft(Lv);
            return Tr(Hx = Ex) && hr(Hx.sessionId) && jr(Hx.size) && Ex.sessionId === xx ? Ex.size : 0;
            var Hx
          }
        };

      function jo(xx, Ex) {
        return function(xx) {
          let Ex = 0;
          for (let Hx = 0; xx.length > Hx; Hx++) Ex = (Ex << 5) - Ex + xx.charCodeAt(Hx), Ex |= 0;
          return Math.abs(Ex)
        }(xx) % 100 < dr(100 * Ex, 0, 100, Fr)
      }
      const Yo = (xx, Ex) => {
          if (!(xx => {
              try {
                new RegExp(xx)
              } catch (xx) {
                return !1
              }
              return !0
            })(Ex)) return !1;
          try {
            return new RegExp(Ex).test(xx)
          } catch (xx) {
            return !1
          }
        },
        So = xx => xx.toLowerCase(),
        Go = {
          exact: (xx, Ex) => Ex.some((Ex => xx.some((xx => Ex === xx)))),
          is_not: (xx, Ex) => Ex.every((Ex => xx.every((xx => Ex !== xx)))),
          regex: (xx, Ex) => Ex.some((Ex => xx.some((xx => Yo(Ex, xx))))),
          not_regex: (xx, Ex) => Ex.every((Ex => xx.every((xx => !Yo(Ex, xx))))),
          icontains: (xx, Ex) => Ex.map(So).some((Ex => xx.map(So).some((xx => Ex.includes(xx))))),
          not_icontains: (xx, Ex) => Ex.map(So).every((Ex => xx.map(So).every((xx => !Ex.includes(xx))))),
          gt: (xx, Ex) => Ex.some((Ex => {
            const Hx = parseFloat(Ex);
            return !isNaN(Hx) && xx.some((xx => Hx > parseFloat(xx)))
          })),
          lt: (xx, Ex) => Ex.some((Ex => {
            const Hx = parseFloat(Ex);
            return !isNaN(Hx) && xx.some((xx => Hx < parseFloat(xx)))
          }))
        },
        uo = new Set(["is_not", "not_icontains", "not_regex"]);

      function ao(xx, Ex, Hx) {
        return !xx || 0 === xx.length || xx.every((xx => {
          const Kx = "person" === xx.type ? Hx : Ex,
            rx = null == Kx ? void 0 : Kx[xx.key],
            vx = xx.operator || "exact";
          if (pr(rx) || Pr(rx)) return uo.has(vx);
          const Bx = Go[vx];
          return !!Bx && !pr(xx.value) && !Pr(xx.value) && Bx(fr(xx.value) ? xx.value.map(String) : [String(xx.value)], fr(rx) ? rx.map(String) : [String(rx)])
        }))
      }
      const Ro = Xr("[SessionRecording]");

      function to(xx, Ex) {
        return Ex ? xx : "!" + xx
      }

      function Ao(xx, Ex) {
        return xx === Ex || xx !== "!" + Ex && null
      }
      var bo = class {
          constructor(xx, Ex, Hx, Kx, rx, vx, Bx) {
            this._instance = xx, this.Y = Ex, this.tt = Hx, this.et = Kx, this.qt = rx, this.jt = vx, this.Bt = Bx, this.zt = null, this.Ht = bB
          }
          onRemoteConfig(xx) {
            this.zt = jr(xx.sampleRate) ? xx.sampleRate : null, "any" === xx.triggerMatchType ? (this.Ut = new YB([this.tt, this.Y]), this.Ht = AB) : (this.Ut = new SB([this.tt, this.Y]), this.Ht = bB), this._instance.register_for_session({
              [Nv]: xx.triggerMatchType
            }), this.Y.onConfig(xx), this.tt.onConfig(xx), this.et.onConfig(xx, ((xx, Ex) => {
              this.qt("linked_flag_matched", {
                flag: xx,
                variant: Ex
              }), this.Bt()
            }))
          }
          getStatus(xx) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: xx.isSampled,
              rrwebError: xx.rrwebError,
              urlTriggerMatching: xx.urlTriggerMatching,
              eventTriggerMatching: xx.eventTriggerMatching,
              linkedFlagMatching: xx.linkedFlagMatching,
              sessionId: xx.sessionId
            })
          }
          getMinimumDuration(xx) {
            const Ex = this._instance.get_property("$session_recording_remote_config"),
              Hx = null == Ex ? void 0 : Ex.minimumDurationMilliseconds;
            return jr(Hx) ? Hx : null
          }
          checkUrlTriggers(xx, Ex, Hx, Kx) {
            this.Y.checkUrlTriggerConditions(Ex, Hx, Kx, xx)
          }
          setupEventTriggerListeners(xx, Ex, Hx) {
            if (0 !== this.tt.K.length && Zr(this.Wt)) return this.Wt = xx((xx => {
              try {
                this.tt.checkEventTriggerConditions(xx.event, Hx, Ex)
              } catch (xx) {
                Ro.error("Could not activate event trigger", xx)
              }
            })), this.Wt
          }
          makeSamplingDecisions(xx) {
            var Ex;
            const Hx = this.zt;
            var Kx, rx;
            if (!jr(Hx)) return null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.unregister("$session_is_sampled"), void(null === (rx = this._instance.persistence) || void 0 === rx || rx.unregister("$replay_sample_rate"));
            const vx = this._instance.get_property(kv),
              Bx = this._instance.get_property("$replay_sample_rate"),
              ox = Ao(vx, xx),
              fx = jr(Bx) && Bx !== Hx,
              cx = pr(Bx) && vx === xx,
              Tx = fx || cx || !Yr(ox),
              px = Tx ? jo(xx, Hx) : ox;
            Tx && (px ? this.qt("sampled") : Ro.warn(`Sample rate (${Hx}) has determined that this sessionId (${xx}) will not be sent to the server.`)), null === (Ex = this._instance.persistence) || void 0 === Ex || Ex.register({
              $session_is_sampled: to(xx, px),
              $replay_sample_rate: Pr(Bx) && vx === xx ? null : Hx
            })
          }
          ensureSamplingDecision(xx) {
            if (!jr(this.zt)) return;
            const Ex = this._instance.get_property(kv);
            Yr(Ao(Ex, xx)) || this.makeSamplingDecisions(xx)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var xx, Ex, Hx, Kx, rx;
            null === (xx = this._instance.persistence) || void 0 === xx || xx.unregister("$session_recording_event_trigger_activated_session"), null === (Ex = this._instance.persistence) || void 0 === Ex || Ex.unregister("$session_recording_url_trigger_activated_session"), null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.unregister("$session_is_sampled"), null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.unregister("$replay_sample_rate"), null === (rx = this._instance.persistence) || void 0 === rx || rx.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(xx) {}
          hasPendingTriggers(xx) {
            var Ex;
            return (null === (Ex = this.Ut) || void 0 === Ex ? void 0 : Ex.triggerStatus(xx)) === TB
          }
          getPendingTriggerConditions(xx) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(xx)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(xx)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((xx => {
              let {
                status: Ex
              } = xx;
              return Ex === TB
            })).map((xx => {
              let {
                label: Ex
              } = xx;
              return Ex
            }))
          }
          stop() {
            var xx;
            null === (xx = this.Wt) || void 0 === xx || xx.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Qo = class {
          constructor(xx, Ex, Hx, Kx, rx) {
            this._instance = xx, this.Y = Ex, this.qt = Hx, this.Vt = Kx, this.Bt = rx, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(xx) {
            xx.triggerGroups && 0 !== xx.triggerGroups.length ? (this.Jt(xx.triggerGroups), this._instance.register_for_session({
              [Nv]: "v2_trigger_groups",
              [Cv]: xx.triggerGroups.length
            }), this.Y.onConfig(xx)) : Ro.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(xx) {
            return function(xx) {
              if (xx.rrwebError) return fB;
              if (!xx.receivedFlags) return BB;
              if (!xx.isRecordingEnabled) return KB;
              if (xx.urlTriggerMatching.urlBlocked) return oB;
              const Ex = xx.triggerGroupMatchers,
                Hx = xx.triggerGroupSamplingResults;
              if (0 === Ex.length) return KB;
              let Kx = !1,
                rx = !1;
              for (const vx of Ex) {
                const Ex = vx.triggerStatus(xx.sessionId);
                if ("trigger_activated" === Ex) {
                  const xx = vx.group.id,
                    Ex = Hx.get(xx);
                  pr(Ex) ? Fr.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: xx
                  }) : !0 === Ex && (rx = !0)
                } else "trigger_pending" === Ex && (Kx = !0)
              }
              return rx ? rB : Kx ? BB : KB
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: xx.isSampled,
              rrwebError: xx.rrwebError,
              urlTriggerMatching: xx.urlTriggerMatching,
              eventTriggerMatching: xx.eventTriggerMatching,
              linkedFlagMatching: xx.linkedFlagMatching,
              sessionId: xx.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(xx.sessionId)
            })
          }
          getMinimumDuration(xx) {
            let Ex = null;
            for (const Hx of this.Gt)
              if ("trigger_activated" === Hx.triggerStatus(xx)) {
                const xx = Hx.group.minDurationMs;
                jr(xx) && (Pr(Ex) || Ex > xx) && (Ex = xx)
              } return Ex
          }
          checkUrlTriggers(xx, Ex, Hx, Kx) {
            this.Y.checkUrlBlocklist(Ex, Hx);
            for (const rx of this.Gt) rx.checkUrlTriggerConditions(Ex, Hx, (Ex => {
              this.Kt(rx, void 0) && (rx.activateTrigger(Ex, xx), this.updateActiveTriggers(xx), this.Bt(Ex))
            }), xx)
          }
          setupEventTriggerListeners(xx, Ex, Hx) {
            return this.Wt = xx((xx => {
              var Hx;
              if (this.Zt) return Ro.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Hx = this.Wt) || void 0 === Hx || Hx.call(this), void(this.Wt = void 0);
              try {
                for (const Hx of this.Gt) Hx.checkEventTriggerConditions(xx.event, (Kx => {
                  if (!this.Kt(Hx, xx.properties)) return;
                  const rx = (Hx.group.conditions.events || []).filter((Ex => Ex.name === xx.event)),
                    vx = this._instance.get_property(Jr);
                  rx.some((Ex => !Ex.properties || 0 === Ex.properties.length || ao(Ex.properties, xx.properties, vx))) && (Hx.activateTrigger(Kx, Ex), this.updateActiveTriggers(Ex), this.Bt(Kx))
                }), Ex)
              } catch (xx) {
                Ro.error("Could not activate event trigger for trigger groups", xx)
              }
            })), this.Wt
          }
          makeSamplingDecisions(xx) {
            for (const Hx of this.Gt) {
              var Ex;
              const Kx = Hx.group,
                rx = Kx.id,
                vx = Kx.sampleRate,
                Bx = "$posthog_sr_group_sampling_" + rx,
                ox = this._instance.get_property(Bx);
              let fx = null,
                cx = !1,
                Tx = !1,
                px = !1;
              if (Tr(ox)) {
                const Ex = ox.sessionId,
                  Hx = ox.sampleRate,
                  Kx = ox.sampled;
                cx = "string" == typeof Ex && Ex !== xx, Tx = jr(Hx) && Hx !== vx, fx = Ex === xx && jr(Hx) && Hx === vx && Yr(Kx) ? Kx : null
              } else fx = ox === xx || null, cx = "string" == typeof ox && ox !== xx, px = ox === xx;
              const hx = cx || Tx || px || !Yr(fx),
                Px = hx ? jo(xx + rx, vx) : fx;
              hx && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: rx,
                group_name: Kx.name,
                sampleRate: vx,
                isSampled: Px
              }), this.Qt.set(rx, Px), null === (Ex = this._instance.persistence) || void 0 === Ex || Ex.register({
                [Bx]: {
                  sessionId: xx,
                  sampleRate: vx,
                  sampled: Px
                }
              })
            }
            this.updateActiveTriggers(xx)
          }
          ensureSamplingDecision(xx) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var xx, Ex, Hx;
            null === (xx = this._instance.persistence) || void 0 === xx || xx.unregister("$session_is_sampled"), null === (Ex = this._instance.persistence) || void 0 === Ex || Ex.unregister("$replay_sample_rate"), null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.unregister("$session_past_minimum_duration");
            for (const Bx of this.Gt) {
              var Kx, rx, vx;
              const xx = Bx.group.id;
              null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.unregister("$posthog_sr_group_event_trigger_" + xx), null === (rx = this._instance.persistence) || void 0 === rx || rx.unregister("$posthog_sr_group_url_trigger_" + xx), null === (vx = this._instance.persistence) || void 0 === vx || vx.unregister("$posthog_sr_group_sampling_" + xx)
            }
          }
          updateActiveTriggers(xx) {
            const Ex = [];
            for (const Hx of this.Gt) {
              const Kx = Hx.group,
                rx = Kx.id,
                vx = "trigger_activated" === Hx.triggerStatus(xx),
                Bx = !0 === this.Qt.get(rx);
              vx && Ex.push({
                id: rx,
                name: Kx.name,
                matched: !0,
                sampled: Bx
              })
            }
            this._instance.register_for_session({
              [iv]: Ex
            })
          }
          hasPendingTriggers(xx) {
            for (const Ex of this.Gt)
              if ("trigger_pending" === Ex.triggerStatus(xx)) return !0;
            return !1
          }
          getPendingTriggerConditions(xx) {
            return this.Gt.flatMap((Ex => "trigger_pending" !== Ex.triggerStatusNoSideEffects(xx) ? [] : Ex.getPendingTriggerConditions(xx).map((xx => `trigger group "${Ex.group.name}": ${xx}`))))
          }
          stop() {
            var xx;
            null === (xx = this.Wt) || void 0 === xx || xx.call(this), this.Wt = void 0, this.Gt.forEach((xx => xx.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(xx, Ex) {
            const Hx = xx.group.conditions.properties;
            return !Hx || 0 === Hx.length || ao(Hx, Ex, this._instance.get_property(Jr))
          }
          Jt(xx) {
            this.Gt.forEach((xx => xx.stop())), this.Gt = [], this.Qt.clear();
            for (const Ex of xx) {
              const xx = new tB(this._instance, Ex, ((xx, Hx) => {
                this.qt("linked_flag_matched", {
                  flag: xx,
                  variant: Hx,
                  group_id: Ex.id,
                  group_name: Ex.name
                }), this.Bt()
              }));
              this.Gt.push(xx)
            }
          }
        };
      const no = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        wo = 1e5,
        Do = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Fo = [],
        Xo = () => !1,
        qo = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        go = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Vo = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Io = "Accommodation AdministrativeArea Country Place State".split(" "),
        yo = {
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
            potentialAction: go,
            publisher: Vo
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
            item: Fo
          },
          Offer: {
            seller: Vo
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
            manufacturer: Vo,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Vo,
            areaServed: Io,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Fo
          }
        },
        Uo = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), yo.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), yo.Event],
          [Vo, yo.Organization],
          [Io, yo.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), yo.Product]
        ];

      function ko(xx, Ex) {
        return Br.call(xx, Ex) ? xx[Ex] : void 0
      }

      function Mo(xx) {
        const Ex = typeof xx;
        return Pr(xx) || "string" === Ex || "number" === Ex || "boolean" === Ex
      }

      function Jo(xx, Ex) {
        return Ex && function(xx) {
          return hr(xx) && /^(https?:\/\/|\/|\.\.?\/)/i.test(xx.trim())
        }(xx) ? Ex(xx.trim()) || void 0 : xx
      }

      function eo(xx, Ex) {
        return fr(xx) && xx.every(Mo) ? xx.map((xx => Jo(xx, Ex))).filter((xx => !pr(xx))) : Mo(xx) ? Jo(xx, Ex) : void 0
      }

      function mo(xx, Ex) {
        if ("string" != typeof xx) return;
        const Hx = xx.trim(),
          Kx = Hx.indexOf("#"),
          rx = 0 > Kx ? Hx : Hx.slice(Kx + 1);
        if (rx && !(0 > Kx && (/^[a-z][a-z\d+.-]*:/i.test(Hx) || Hx.includes("/") || Hx.includes("?")))) try {
          return Ex(rx) ? rx : void 0
        } catch (xx) {
          return
        }
      }

      function Lo(xx) {
        if (Br.call(yo, xx)) return yo[xx];
        for (const [Ex, Hx] of Uo)
          if (Ex.includes(xx)) return Hx
      }

      function Oo(xx, Ex, Hx) {
        Object.defineProperty(xx, Ex, {
          configurable: !0,
          enumerable: !0,
          value: Hx,
          writable: !0
        })
      }

      function Wo(xx, Ex, Hx, Kx) {
        if (fr(xx)) {
          const rx = xx.map((xx => Wo(xx, Ex, Hx, Kx))).filter((xx => !pr(xx)));
          return rx.length ? rx : void 0
        }
        return io(xx, Ex, Hx, Kx) || void 0
      }

      function io(xx, Ex, Hx, Kx) {
        if (!Tr(xx) || ! function(xx) {
            return xx.remainingNodes ? (xx.remainingNodes--, !0) : (xx.exceeded = !0, !1)
          }(Hx)) return null;
        const rx = ko(xx, "@type"),
          vx = function(xx) {
            const Ex = new Set,
              Hx = "string" == typeof xx ? [xx] : fr(xx) ? xx : [],
              Kx = [];
            for (const rx of Hx) {
              if ("string" != typeof rx) continue;
              const xx = rx.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= xx.length && Do.test(xx) && !Ex.has(xx) && (Ex.add(xx), Kx.push(xx), 20 === Kx.length)) break
            }
            return Kx
          }(rx),
          Bx = vx.filter((xx => !!Lo(xx) && (!Kx || !Kx.length || Kx.includes(xx)))),
          ox = {};
        for (const cx of qo) {
          const Kx = "@type" === cx ? vx.length ? "string" == typeof rx ? vx[0] : vx : void 0 : "@id" === cx ? mo(ko(xx, cx), Ex) : eo(ko(xx, cx), Hx.maskUrl);
          pr(Kx) || Oo(ox, cx, Kx)
        }
        for (const cx of Bx) {
          const Kx = Lo(cx);
          for (const rx of Object.keys(Kx)) {
            const vx = ko(xx, rx),
              Bx = Kx[rx];
            if (!0 === Bx) {
              const xx = eo(vx, Hx.maskUrl);
              pr(xx) || Oo(ox, rx, xx)
            } else {
              const xx = Wo(vx, Ex, Hx, Bx);
              pr(xx) || Oo(ox, rx, xx)
            }
          }
        }
        const fx = Wo(ko(xx, "@graph"), Ex, Hx);
        return pr(fx) || Oo(ox, "@graph", fx), Object.keys(ox).length ? ox : null
      }

      function zo(xx, Ex, Hx) {
        if (!Tr(xx)) return null;
        const rx = ko(xx, "@context");
        if ("string" != typeof rx || !/^https?:\/\/schema\.org\/?$/.test(rx)) return null;
        const vx = io(xx, Ex, Hx);
        return vx ? Kx({
          "@context": "https://schema.org"
        }, vx) : null
      }

      function No(xx) {
        var Ex;
        return "SCRIPT" === xx.nodeName && "application/ld+json" === (null === (Ex = xx.getAttribute("type")) || void 0 === Ex ? void 0 : Ex.trim().toLowerCase())
      }

      function Co(xx, Ex, Hx) {
        if ("string" == typeof Ex ? xx.classList.contains(Ex) : Ex && Array.from(xx.classList).some((xx => (Ex.lastIndex = 0, Ex.test(xx))))) return !0;
        try {
          return !!Hx && xx.matches(Hx)
        } catch (xx) {
          return !1
        }
      }

      function so(xx, Ex, Hx) {
        for (let Kx = xx; Kx;) {
          if (Co(Kx, Ex, Hx)) return !0;
          const xx = Kx.parentNode;
          Kx = Kx.parentElement || (xx && xx.nodeType === xx.DOCUMENT_FRAGMENT_NODE ? xx.host : null)
        }
        return !1
      }

      function xf(xx) {
        return No(xx) ? [xx] : xx.nodeType !== xx.ELEMENT_NODE ? [] : Array.from(xx.querySelectorAll("script")).filter(No)
      }

      function Ef(xx) {
        return Tr(xx) ? xx.network_timing : xx
      }
      const Hf = Xr("[SessionRecording]"),
        Kf = [1, 2, 3, 4, 5, 6, 7, 12],
        rf = xx => ({
          rrwebMethod: xx,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function vf() {
        var xx;
        return null == rr || null === (xx = rr.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.rrweb
      }

      function Bf() {
        var xx;
        return null === (xx = vf()) || void 0 === xx ? void 0 : xx.record
      }

      function of(xx) {
        try {
          return JSON.stringify(xx)
        } catch (Ex) {
          if (Ex instanceof RangeError) throw Ex;
          return JSON.stringify(xx, QB())
        }
      }

      function ff(xx) {
        return co(function(xx, Ex) {
          void 0 === Ex && (Ex = {});
          var Hx = function() {
              var xx = 4294967295;
              return {
                p(Ex) {
                  for (var Hx = xx, Kx = 0; Ex.length > Kx; ++Kx) Hx = oo[255 & Hx ^ Ex[Kx]] ^ Hx >>> 8;
                  xx = Hx
                },
                d: () => 4294967295 ^ xx
              }
            }(),
            Kx = xx.length;
          Hx.p(xx);
          var rx, vx, Bx, ox, fx = (ox = 10 + ((rx = Ex).filename && rx.filename.length + 1 || 0), function(xx, Ex, Hx, Kx, rx, vx) {
              var Bx = xx.length,
                ox = new FB(Kx + Bx + 5 * (1 + Math.floor(Bx / 7e3)) + 8),
                fx = ox.subarray(Kx, ox.length - 8),
                cx = 0;
              if (!Ex || 8 > Bx)
                for (var Tx = 0; Bx >= Tx; Tx += 65535) {
                  var px = Tx + 65535;
                  Bx > px ? cx = ro(fx, cx, xx.subarray(Tx, px)) : (fx[Tx] = vx, cx = ro(fx, cx, xx.subarray(Tx, Bx)))
                } else {
                  for (var hx = Bo[Ex - 1], Px = hx >>> 13, Zx = 8191 & hx, jx = (1 << Hx) - 1, Yx = new XB(32768), Sx = new XB(jx + 1), dx = Math.ceil(Hx / 3), Gx = 2 * dx, ux = function(Ex) {
                      return (xx[Ex] ^ xx[Ex + 1] << dx ^ xx[Ex + 2] << Gx) & jx
                    }, ax = new qB(25e3), Rx = new XB(288), tx = new XB(32), Ax = 0, bx = 0, Qx = (Tx = 0, 0), nx = 0, wx = 0; Bx > Tx; ++Tx) {
                    var Dx = ux(Tx),
                      Fx = 32767 & Tx,
                      Xx = Sx[Dx];
                    if (Yx[Fx] = Xx, Sx[Dx] = Fx, Tx >= nx) {
                      var qx = Bx - Tx;
                      if ((Ax > 7e3 || Qx > 24576) && qx > 423) {
                        cx = vo(xx, fx, 0, ax, Rx, tx, bx, Qx, wx, Tx - wx, cx), Qx = Ax = bx = 0, wx = Tx;
                        for (var gx = 0; 286 > gx; ++gx) Rx[gx] = 0;
                        for (gx = 0; 30 > gx; ++gx) tx[gx] = 0
                      }
                      var Vx = 2,
                        Ix = 0,
                        lx = Zx,
                        yx = Fx - Xx & 32767;
                      if (qx > 2 && Dx == ux(Tx - yx))
                        for (var Ux = Math.min(Px, qx) - 1, kx = Math.min(32767, Tx), Mx = Math.min(258, qx); kx >= yx && --lx && Fx != Xx;) {
                          if (xx[Tx + Vx] == xx[Tx + Vx - yx]) {
                            for (var Jx = 0; Mx > Jx && xx[Tx + Jx] == xx[Tx + Jx - yx]; ++Jx);
                            if (Jx > Vx) {
                              if (Vx = Jx, Ix = yx, Jx > Ux) break;
                              var ex = Math.min(yx, Jx - 2),
                                mx = 0;
                              for (gx = 0; ex > gx; ++gx) {
                                var Lx = Tx - yx + gx + 32768 & 32767,
                                  Ox = Lx - Yx[Lx] + 32768 & 32767;
                                Ox > mx && (mx = Ox, Xx = Lx)
                              }
                            }
                          }
                          yx += (Fx = Xx) - (Xx = Yx[Fx]) + 32768 & 32767
                        }
                      if (Ix) {
                        ax[Qx++] = 268435456 | UB[Vx] << 18 | kB[Ix];
                        var Wx = 31 & UB[Vx],
                          ix = 31 & kB[Ix];
                        bx += gB[Wx] + VB[ix], ++Rx[257 + Wx], ++tx[ix], nx = Tx + Vx, ++Ax
                      } else ax[Qx++] = xx[Tx], ++Rx[xx[Tx]]
                    }
                  }
                  cx = vo(xx, fx, vx, ax, Rx, tx, bx, Qx, wx, Tx - wx, cx)
                }
              return NB(ox, 0, Kx + zB(cx) + 8)
            }(vx = xx, null == (Bx = Ex).level ? 6 : Bx.level, null == Bx.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(vx.length)))) : 12 + Bx.mem, ox, 0, !0)),
            cx = fx.length;
          return function(xx, Ex) {
            var Hx = Ex.filename;
            if (xx[0] = 31, xx[1] = 139, xx[2] = 8, xx[8] = 2 > Ex.level ? 4 : 9 == Ex.level ? 2 : 0, xx[9] = 3, 0 != Ex.mtime && fo(xx, 4, Math.floor(new Date(Ex.mtime || Date.now()) / 1e3)), Hx) {
              xx[3] = 8;
              for (var Kx = 0; Hx.length >= Kx; ++Kx) xx[Kx + 10] = Hx.charCodeAt(Kx)
            }
          }(fx, Ex), fo(fx, cx - 8, Hx.d()), fo(fx, cx - 4, Kx), fx
        }(function(xx) {
          var Ex = xx.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(xx);
          for (var Hx = new FB(xx.length + (xx.length >>> 1)), Kx = 0, rx = function(xx) {
              Hx[Kx++] = xx
            }, vx = 0; Ex > vx; ++vx) {
            if (Kx + 5 > Hx.length) {
              var Bx = new FB(Kx + 8 + (Ex - vx << 1));
              Bx.set(Hx), Hx = Bx
            }
            var ox = xx.charCodeAt(vx);
            128 > ox ? rx(ox) : 2048 > ox ? (rx(192 | ox >>> 6), rx(128 | 63 & ox)) : ox > 55295 && 57344 > ox ? (rx(240 | (ox = 65536 + (1047552 & ox) | 1023 & xx.charCodeAt(++vx)) >>> 18), rx(128 | ox >>> 12 & 63), rx(128 | ox >>> 6 & 63), rx(128 | 63 & ox)) : (rx(224 | ox >>> 12), rx(128 | ox >>> 6 & 63), rx(128 | 63 & ox))
          }
          return NB(Hx, 0, Kx)
        }(of(xx))), !0)
      }

      function Tf(xx) {
        return pf.apply(this, arguments)
      }

      function pf() {
        return pf = vx((function*(xx) {
          const Ex = yield function(xx) {
            return Qr.apply(this, arguments)
          }(of(xx), Po.DEBUG, {
            rethrow: !0
          });
          return co(new Uint8Array(yield Ex.arrayBuffer()), !0)
        })), pf.apply(this, arguments)
      }
      let hf, Pf;
      const Zf = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let jf = !1;

      function Yf(xx) {
        var Ex;
        return fr(xx) && 0 === xx.length ? (hf = null !== (Ex = hf) && void 0 !== Ex ? Ex : ff([]), hf) : ff(xx)
      }

      function Sf(xx) {
        return df.apply(this, arguments)
      }

      function df() {
        return (df = vx((function*(xx) {
          var Ex;
          return fr(xx) && 0 === xx.length ? hf || (Pf = null !== (Ex = Pf) && void 0 !== Ex ? Ex : Tf([]).then((xx => (hf = xx, xx))).catch((xx => {
            throw hf = void 0, Pf = void 0, xx
          })), Pf) : Tf(xx)
        }))).apply(this, arguments)
      }

      function Gf(xx) {
        return Zf && !jf && function(xx) {
          return 2 === xx.type || 3 === xx.type && (0 === xx.data.source || 8 === xx.data.source)
        }(xx)
      }

      function uf(xx) {
        return {
          event: xx,
          size: wB(xx)
        }
      }

      function af(xx, Ex) {
        return Kx(Kx({}, xx), {}, {
          data: Ex,
          cv: "2024-10"
        })
      }

      function Rf(xx, Ex) {
        return Kx(Kx({}, xx), {}, {
          cv: "2024-10",
          data: Kx(Kx({}, xx.data), Ex)
        })
      }

      function tf(xx) {
        try {
          if (2 === xx.type) return uf(af(xx, ff(xx.data)));
          if (3 === xx.type && 0 === xx.data.source) return uf(Rf(xx, {
            texts: Yf(xx.data.texts),
            attributes: Yf(xx.data.attributes),
            removes: Yf(xx.data.removes),
            adds: Yf(xx.data.adds)
          }));
          if (3 === xx.type && 8 === xx.data.source) return uf(Rf(xx, {
            adds: xx.data.adds ? ff(xx.data.adds) : void 0,
            removes: xx.data.removes ? ff(xx.data.removes) : void 0
          }))
        } catch (xx) {
          Hf.warn("could not compress event - will use uncompressed event", xx)
        }
        return {
          event: xx,
          size: nB(xx)
        }
      }

      function Af() {
        return (Af = vx((function*(xx) {
          try {
            if (2 === xx.type) return uf(af(xx, yield Tf(xx.data)));
            if (3 === xx.type && 0 === xx.data.source) {
              const [Ex, Hx, Kx, rx] = yield Promise.all([Sf(xx.data.texts), Sf(xx.data.attributes), Sf(xx.data.removes), Sf(xx.data.adds)]);
              return uf(Rf(xx, {
                texts: Ex,
                attributes: Hx,
                removes: Kx,
                adds: rx
              }))
            }
            if (3 === xx.type && 8 === xx.data.source) {
              const [Ex, Hx] = yield Promise.all([xx.data.adds ? Tf(xx.data.adds) : void 0, xx.data.removes ? Tf(xx.data.removes) : void 0]);
              return uf(Rf(xx, {
                adds: Ex,
                removes: Hx
              }))
            }
          } catch (Ex) {
            return (xx => {
              if (!xx || "object" != typeof xx) return !1;
              const Ex = "name" in xx ? String(xx.name) : "";
              return (xx => !(!xx || "object" != typeof xx) && "NotReadableError" === ("name" in xx ? String(xx.name) : ""))(xx) || Ex === ar
            })(Ex) && (jf = !0), Hf.warn("could not compress event asynchronously - trying synchronous compression", Ex), tf(xx)
          }
          return {
            event: xx,
            size: nB(xx)
          }
        }))).apply(this, arguments)
      }

      function bf(xx, Ex) {
        return 5 === xx.type && xx.data.tag === Ex
      }

      function Qf(xx) {
        return bf(xx, "sessionIdle")
      }

      function nf(xx) {
        return bf(xx, "$session_ending")
      }

      function wf(xx) {
        return bf(xx, "$session_starting")
      }
      var Df = class {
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
          return Ao(this._instance.get_property(kv), this.sessionId)
        }
        get zt() {
          var xx;
          const Ex = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.sampleRate;
          return jr(Ex) ? Ex : null
        }
        get ie() {
          var xx, Ex;
          return null !== (xx = null === (Ex = this.re) || void 0 === Ex ? void 0 : Ex.getMinimumDuration(this.sessionId)) && void 0 !== xx ? xx : null
        }
        constructor(xx, Ex) {
          this._instance = xx, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (xx, Ex, Hx) => {
            var Kx, rx, vx, Bx;
            if (!Hx) return;
            if (xx === this.Xt && Ex === this.je) return;
            const ox = !Hx.noSessionId && (Hx.activityTimeout || Hx.sessionPastMaximumLength),
              fx = this.Xt,
              cx = this.je;
            var Tx;
            if (ox && this.Vt("$session_ending", {
                currentSessionId: fx,
                currentWindowId: cx,
                nextSessionId: xx,
                nextWindowId: Ex,
                changeReason: Hx,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Tx = this.Be) || void 0 === Tx ? void 0 : Tx.currentTrackedSize(fx)
              }), null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.unregister("$debug_first_full_snapshot_timestamp"), null === (rx = vf()) || void 0 === rx || null === (vx = rx.resetMaxDepthState) || void 0 === vx || vx.call(rx), this.Vt("$session_id_change", {
                sessionId: xx,
                windowId: Ex,
                changeReason: Hx
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === xx && this.je === Ex)) {
              const Ex = this.Xt !== xx && !1 !== this.de;
              this.de = "unknown", this.He(Ex)
            }
            ox && this.Vt("$session_starting", {
              previousSessionId: fx,
              previousWindowId: cx,
              nextSessionId: xx,
              nextWindowId: Ex,
              changeReason: Hx,
              lastActivityTimestamp: this.le
            }), null === (Bx = this.re) || void 0 === Bx || Bx.makeSamplingDecisions(xx)
          }, this.Ue = !1, this.We = () => {
            var xx;
            return (null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var xx, Ex;
            if (0 === this.Rt.data.length) return null;
            const Hx = null === (xx = this.Rt.data[0]) || void 0 === xx ? void 0 : xx.timestamp,
              Kx = null === (Ex = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Ex ? void 0 : Ex.timestamp;
            return jr(Hx) && jr(Kx) ? Kx - Hx : null
          }, this.Ge = () => {
            var xx, Ex;
            const Hx = this.ie;
            if (!jr(Hx)) return !1;
            if (null === (xx = null === (Ex = this._instance.config.session_recording) || void 0 === Ex ? void 0 : Ex.strictMinimumDuration) || void 0 === xx || !xx) {
              const xx = this.Qe;
              return jr(xx) && xx >= 0 && Hx > xx
            }
            if (this.We()) return !1;
            const Kx = this.Ve();
            return !!Pr(Kx) || Hx > Kx || (null === (rx = this._instance.persistence) || void 0 === rx || rx.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var rx
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Er ? void 0 : Er.visibilityState) && ("visible" === Er.visibilityState && (this.Je = !0), this.Vt("window " + Er.visibilityState, {}))
          }, this.Je = null == Ex || Ex;
          const {
            sessionId: Hx,
            windowId: Kx,
            sessionStartTimestamp: rx
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Hx, this.je = Kx, this._sessionStartTimestamp = rx, this.et = new aB(this._instance), this.Y = new uB(this._instance), this.tt = new RB(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Hf.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Zo(this._instance)
        }
        setDocumentWasEverVisible(xx) {
          xx && (this.Je = !0)
        }
        get ln() {
          var xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx;
          const cx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.masking,
            Tx = {
              maskAllInputs: null === (Ex = this._instance.config.session_recording) || void 0 === Ex ? void 0 : Ex.maskAllInputs,
              maskTextSelector: null === (Hx = this._instance.config.session_recording) || void 0 === Hx ? void 0 : Hx.maskTextSelector,
              blockSelector: null === (Kx = this._instance.config.session_recording) || void 0 === Kx ? void 0 : Kx.blockSelector,
              maskAllElementAttributes: null === (rx = this._instance.config.session_recording) || void 0 === rx ? void 0 : rx.maskAllElementAttributes
            },
            px = null !== (vx = null == Tx ? void 0 : Tx.maskAllInputs) && void 0 !== vx ? vx : null == cx ? void 0 : cx.maskAllInputs,
            hx = null !== (Bx = null == Tx ? void 0 : Tx.maskTextSelector) && void 0 !== Bx ? Bx : null == cx ? void 0 : cx.maskTextSelector,
            Px = null !== (ox = null == Tx ? void 0 : Tx.blockSelector) && void 0 !== ox ? ox : null == cx ? void 0 : cx.blockSelector,
            Zx = null !== (fx = null == Tx ? void 0 : Tx.maskAllElementAttributes) && void 0 !== fx ? fx : null == cx ? void 0 : cx.maskAllElementAttributes;
          return pr(px) && pr(hx) && pr(Px) && pr(Zx) ? void 0 : {
            maskAllInputs: null == px || px,
            maskTextSelector: hx,
            blockSelector: Px,
            maskAllElementAttributes: Zx
          }
        }
        un() {
          var xx;
          if (this.xe) return;
          const Ex = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.masking;
          if (Zr(Ex)) return;
          const Hx = this._instance.config.session_recording,
            Kx = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((xx => {
              const Kx = null == Hx ? void 0 : Hx[xx],
                rx = Ex[xx];
              return !pr(Kx) && Kx !== rx
            }));
          0 !== Kx.length && (this.xe = !0, Hf.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Kx.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Hx ? void 0 : Hx.maskAllInputs,
              maskTextSelector: null == Hx ? void 0 : Hx.maskTextSelector,
              blockSelector: null == Hx ? void 0 : Hx.blockSelector,
              maskAllElementAttributes: null == Hx ? void 0 : Hx.maskAllElementAttributes
            },
            project: Ex
          }))
        }
        get cn() {
          var xx;
          return dr(null === (xx = this._instance.config.session_recording.canvasCapture) || void 0 === xx ? void 0 : xx.resolutionScale, .1, 1, Xr("canvas recording resolution scale"), 1)
        }
        get dn() {
          var xx, Ex, Hx, Kx, rx, vx, Bx;
          const ox = this._instance.config.session_recording.captureCanvas,
            fx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.canvasRecording,
            cx = null !== (Ex = null !== (Hx = null == ox ? void 0 : ox.recordCanvas) && void 0 !== Hx ? Hx : null == fx ? void 0 : fx.enabled) && void 0 !== Ex && Ex,
            Tx = null !== (Kx = null !== (rx = null == ox ? void 0 : ox.canvasFps) && void 0 !== rx ? rx : null == fx ? void 0 : fx.fps) && void 0 !== Kx ? Kx : 4;
          let px = null !== (vx = null !== (Bx = null == ox ? void 0 : ox.canvasQuality) && void 0 !== Bx ? Bx : null == fx ? void 0 : fx.quality) && void 0 !== vx ? vx : .4;
          if ("string" == typeof px) {
            const xx = parseFloat(px);
            px = isNaN(xx) ? .4 : xx
          }
          return {
            enabled: cx,
            fps: dr(Tx, 0, 12, Xr("canvas recording fps"), 4),
            quality: dr(px, 0, 1, Xr("canvas recording quality"), .4)
          }
        }
        get hn() {
          var xx;
          const Ex = !!(null === (xx = this.ne) || void 0 === xx ? void 0 : xx.consoleLogRecordingEnabled),
            Hx = this._instance.config.enable_recording_console_log;
          return null != Hx ? Hx : Ex
        }
        get wp() {
          var xx, Ex, Hx;
          const Kx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.networkPayloadCapture,
            rx = {
              recordHeaders: null === (Ex = this._instance.config.session_recording) || void 0 === Ex ? void 0 : Ex.recordHeaders,
              recordBody: null === (Hx = this._instance.config.session_recording) || void 0 === Hx ? void 0 : Hx.recordBody
            },
            vx = (null == rx ? void 0 : rx.recordHeaders) || (null == Kx ? void 0 : Kx.recordHeaders),
            Bx = (null == rx ? void 0 : rx.recordBody) || (null == Kx ? void 0 : Kx.recordBody),
            ox = Ef(this._instance.config.capture_performance),
            fx = Ef(null == Kx ? void 0 : Kx.capturePerformance),
            cx = !!(Yr(ox) ? ox : fx);
          return vx || Bx || cx ? {
            recordHeaders: vx,
            recordBody: Bx,
            recordPerformance: cx
          } : void 0
        }
        vn() {
          var xx, Ex;
          const Hx = [],
            rx = null === (xx = rr.__PosthogExtensions__) || void 0 === xx || null === (xx = xx.rrwebPlugins) || void 0 === xx ? void 0 : xx.getRecordConsolePlugin;
          rx && this.hn && Hx.push(rx());
          const vx = null === (Ex = rr.__PosthogExtensions__) || void 0 === Ex || null === (Ex = Ex.rrwebPlugins) || void 0 === Ex ? void 0 : Ex.getRecordNetworkPlugin;
          if (this.wp && cr(vx))
            if (!Vr.includes(Hr.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const xx = cr(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Hx.push(vx(Kx(Kx({}, ((xx, Ex, Hx) => {
                const rx = {
                    payloadSizeLimitBytes: sr.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...sr.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Ex.payloadHostDenyList || [], ...sr.payloadHostDenyList]
                  },
                  vx = !1 !== xx.session_recording.recordHeaders && Ex.recordHeaders,
                  Bx = !1 !== xx.session_recording.recordBody && Ex.recordBody,
                  ox = !1 !== xx.capture_performance && Ex.recordPerformance,
                  fx = (xx => {
                    const Ex = Cr(xx);
                    return xx => ((null == xx ? void 0 : xx.requestBody) && (xx.requestBody = vv(xx.requestBody, xx.requestHeaders, Ex, "Request")), (null == xx ? void 0 : xx.responseBody) && (xx.responseBody = vv(xx.responseBody, xx.responseHeaders, Ex, "Response")), xx)
                  })(rx),
                  cx = Ex => {
                    return fx(((xx, Ex, Hx) => {
                      var Kx;
                      if (null == Hx ? void 0 : Hx(xx.name)) return;
                      const rx = Ir(xx.name);
                      let vx = 0 === Ex.indexOf("http") ? null === (Kx = Ir(Ex)) || void 0 === Kx ? void 0 : Kx.pathname : Ex;
                      "/" === vx && (vx = "");
                      const Bx = null == rx ? void 0 : rx.pathname.replace(vx || "", "");
                      return rx && Bx && rv.some((xx => 0 === Bx.indexOf(xx))) ? void 0 : xx
                    })((Kv((Kx = Ex).requestHeaders), Kv(Kx.responseHeaders), Kx), xx.api_host, Hx));
                    var Kx
                  },
                  Tx = cr(xx.session_recording.maskNetworkRequestFn);
                return Tx && cr(xx.session_recording.maskCapturedNetworkRequestFn) ? Fr.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Tx && (xx.session_recording.maskCapturedNetworkRequestFn = Ex => {
                  const Hx = xx.session_recording.maskNetworkRequestFn({
                    url: Ex.name
                  });
                  return !Hx && Ex.isInitial ? Hx : Kx(Kx({}, Ex), {}, {
                    name: null == Hx ? void 0 : Hx.url
                  })
                }), rx.maskRequestFn = cr(xx.session_recording.maskCapturedNetworkRequestFn) ? Ex => {
                  var Hx, Kx;
                  const rx = cx(Ex);
                  if (!rx) return;
                  const vx = rx.isInitial ? {
                      name: "",
                      entryType: rx.entryType,
                      startTime: rx.startTime,
                      duration: rx.duration,
                      endTime: rx.endTime,
                      timeOrigin: rx.timeOrigin,
                      timestamp: rx.timestamp,
                      isInitial: !0
                    } : void 0,
                    Bx = null === (Hx = (Kx = xx.session_recording).maskCapturedNetworkRequestFn) || void 0 === Hx ? void 0 : Hx.call(Kx, rx);
                  return Zr(Bx) && vx ? (ov.add(vx), vx) : null != Bx ? Bx : void 0
                } : xx => function(xx) {
                  if (!pr(xx)) return xx.requestBody = Bv(xx.requestBody, "Request"), xx.responseBody = Bv(xx.responseBody, "Response"), xx
                }(cx(xx)), Kx(Kx(Kx({}, sr), rx), {}, {
                  recordHeaders: vx,
                  recordBody: Bx,
                  recordPerformance: ox,
                  recordInitialRequests: ox,
                  streamNetworkBody: !0 === xx.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.wp, xx)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Hf.info("NetworkCapture not started because we are on localhost.");
          return Hx
        }
        pn(xx) {
          return this._instance.config.disable_capture_url_hashes ? ur(xx) : xx
        }
        mn(xx) {
          const Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ur(xx) : this.pn(xx),
            Hx = this._instance.config.mask_personal_data_properties ? [...no, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(xx, Ex) {
            if (!xx || !Ex || !Ex.length) return xx;
            const Hx = xx.split("#"),
              Kx = Hx[1],
              rx = (Hx[0] || "").split("?"),
              vx = rx[1],
              Bx = rx[0],
              ox = (vx || "").split("&"),
              fx = [];
            for (let Tx = 0; ox.length > Tx; Tx++) {
              const xx = ox[Tx].split("=");
              fr(xx) && (Ex.includes(xx[0]) ? fx.push(xx[0] + "=<masked>") : fx.push(ox[Tx]))
            }
            let cx = Bx;
            return null != vx && (cx += "?" + fx.join("&")), null != Kx && (cx += "#" + Kx), cx
          }(Ex, Hx))
        }
        gn(xx) {
          const Ex = this._instance.config.session_recording;
          if (Ex.maskCapturedNetworkRequestFn) {
            var Hx;
            const Kx = Ex.maskCapturedNetworkRequestFn({
              name: xx
            });
            return null !== (Hx = null == Kx ? void 0 : Kx.name) && void 0 !== Hx ? Hx : null == Kx ? void 0 : Kx.url
          }
          if (Ex.maskNetworkRequestFn) {
            const Hx = Ex.maskNetworkRequestFn({
              url: xx
            });
            return null == Hx ? void 0 : Hx.url
          }
          return xx
        }
        yn(xx) {
          try {
            return xx.rrwebMethod(), !0
          } catch (Ex) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: xx.enqueuedAt || Date.now(),
              attempt: xx.attempt + 1,
              rrwebMethod: xx.rrwebMethod
            }) : Hf.warn("could not emit queued rrweb event.", Ex, xx), !1
          }
        }
        Vt(xx, Ex) {
          return this.yn(rf((() => Bf().addCustomEvent(xx, Ex))))
        }
        bn() {
          var xx;
          return this.ae && !0 === (null === (xx = this._instance.config.session_recording) || void 0 === xx ? void 0 : xx.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(xx) {
          if (!this.bn()) return !1;
          try {
            const Ex = Bf();
            return !!Ex && (Ex.addCustomEvent("$json_ld", xx), this.bn())
          } catch (xx) {
            return !1
          }
        }
        kn() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Ex;
            return null === (Ex = this._n) || void 0 === Ex ? void 0 : Ex.scan(xx)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !sK) return;
            const xx = new URL(sK.location.href),
              Ex = this.mn(xx.origin + xx.pathname + xx.search);
            this.xn !== Ex && (this.xn = Ex, this.Vt("$url_changed", {
              href: Ex
            }))
          } catch (xx) {}
        }
        Cn() {
          if (this.ce.length) {
            const xx = [...this.ce];
            this.ce = [], xx.forEach((xx => {
              Date.now() - xx.enqueuedAt > 2e3 || this.yn(xx)
            }))
          }
        }
        jt() {
          return this.yn(rf((() => Bf().takeFullSnapshot())))
        }
        get In() {
          var xx, Ex, Hx;
          if ((null === (xx = this.re) || void 0 === xx ? void 0 : xx.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Kx;
            const xx = null === (Kx = this._instance.config.session_recording) || void 0 === Kx ? void 0 : Kx.trigger_pending_buffer_interval_millis;
            return jr(xx) && Number.isFinite(xx) && xx >= 1e3 && 36e5 >= xx ? xx : 6e4
          }
          return null !== (Ex = null === (Hx = this._instance.config.session_recording) || void 0 === Hx ? void 0 : Hx.full_snapshot_interval_millis) && void 0 !== Ex ? Ex : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const xx = this.In;
          xx && (this.Tn = setInterval((() => {
            this.jt()
          }), xx))
        }
        Bt(xx) {
          "event" === xx && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var xx;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (xx = this._n) || void 0 === xx || xx.scan(), clearInterval(this.Tn), Hf.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var xx;
          this.Y.urlBlocked && (null === (xx = this._n) || void 0 === xx || xx.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Hf.info("recording resumed"))
        }
        $n(xx, Ex) {
          var Hx;
          if ("event" === xx && this.Rn(), !this.ue && (null === (Hx = this.re) || void 0 === Hx ? void 0 : Hx.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Kx, rx;
              const Hx = "url" === xx ? Mv : Jv;
              null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.register({
                [Hx]: this.sessionId
              }), null === (rx = this.re) || void 0 === rx || rx.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(xx + "_trigger_matched", {
                ["url" === xx ? "matchedUrl" : "matchedEvent"]: Ex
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
          const xx = this._instance.get_property("$session_recording_remote_config");
          if (!xx) return;
          let Ex;
          try {
            Ex = Tr(xx) ? xx : JSON.parse(xx)
          } catch (xx) {
            return void Hf.warn("persisted remote config for session recording is invalid and will be ignored", xx)
          }
          if (!this.isStarted && !this.Ue) {
            var Hx;
            const Kx = null !== (Hx = Ex.cache_timestamp) && void 0 !== Hx ? Hx : Date.now();
            if (Date.now() - Kx > 36e5) return void Hf.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Kx,
              persistedConfig: xx
            })
          }
          return Ex
        }
        On(xx, Ex, Hx) {
          this._instance.get_property(xx) && (Ex(), Hx())
        }
        start(xx) {
          var Ex, Hx;
          const Kx = this.ne;
          if (!Kx) return void Hf.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const xx = !1 !== this.de && !this.we;
            this.Ke(xx ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = xx, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: rx,
            windowId: vx,
            sessionStartTimestamp: Bx
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = rx, this.je = vx, this._sessionStartTimestamp = Bx, this.Ln(), null === (Ex = this._instance.persistence) || void 0 === Ex || Ex.unregister("$debug_first_full_snapshot_timestamp"), (null == Kx ? void 0 : Kx.endpoint) && (this.oe = null == Kx ? void 0 : Kx.endpoint), this.re = 2 === (null == Kx ? void 0 : Kx.version) && (null == Kx ? void 0 : Kx.triggerGroups) && Kx.triggerGroups.length > 0 ? new Qo(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new bo(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Kx), null === (Hx = this.Wt) || void 0 === Hx || Hx.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((xx, Ex) => this.$n(xx, Ex))), this.On(Iv, (() => {
            this.overrideSampling()
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(Iv)
          })), this.On(lv, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(lv)
          })), this.On(Uv, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(Uv)
          })), this.On(yv, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(yv)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (gr(sK, "beforeunload", this.Ze), gr(sK, "pagehide", this.en), gr(sK, "offline", this.nn), gr(sK, "online", this.rn), gr(Er, "visibilitychange", this.sn), !this.De && cr(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && cr(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((xx, Ex, Hx) => {
              var Kx;
              null === (Kx = this.Ne) || void 0 === Kx || Kx.call(this), this.Ne = void 0, this.qe(xx, Ex, Hx)
            }))
          })) : cr(this.Yt.on) || Hf.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Zr(this.Le) && (this.Le = this._instance.on("eventCaptured", (xx => {
            try {
              if ("$pageview" === xx.event) {
                const Ex = (null == xx ? void 0 : xx.properties.$current_url) ? this.mn(xx.properties.$current_url) : "";
                if (!Ex) return;
                this.Vt("$pageview", {
                  href: Ex
                })
              }
            } catch (xx) {
              Hf.error("Could not add $pageview to rrweb session", xx)
            }
          }))), "active" === this.status && this.qt(xx || "recording_initialized"))
        }
        Fn() {
          var xx, Ex, Hx, Kx, rx, vx;
          null == sK || sK.removeEventListener("beforeunload", this.Ze), null == sK || sK.removeEventListener("pagehide", this.en), null == sK || sK.removeEventListener("offline", this.nn), null == sK || sK.removeEventListener("online", this.rn), null == Er || Er.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (xx = this.Le) || void 0 === xx || xx.call(this), this.Le = void 0, null === (Ex = this.Wt) || void 0 === Ex || Ex.call(this), this.Wt = void 0, null === (Hx = this.De) || void 0 === Hx || Hx.call(this), this.De = void 0, null === (Kx = this.Fe) || void 0 === Kx || Kx.call(this), this.Fe = void 0, null === (rx = this.Ne) || void 0 === rx || rx.call(this), this.Ne = void 0, null === (vx = this.re) || void 0 === vx || vx.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var xx, Ex;
          null === (xx = this.Bn) || void 0 === xx || xx.stop(), this.ce = [], null === (Ex = this._n) || void 0 === Ex || Ex.stop(), this._n = void 0, this.ae = !1;
          try {
            var Hx;
            null === (Hx = this.se) || void 0 === Hx || Hx.call(this)
          } catch (xx) {
            Hf.warn("could not stop rrweb", xx)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const xx = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            xx === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Hf.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Hf.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Hf.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(xx) {
          this.Ue = !0, this.le = Date.now();
          try {
            var Ex, Hx;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Ex = vf()) || void 0 === Ex || null === (Hx = Ex.resetSnapshotCostState) || void 0 === Hx || Hx.call(Ex), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(xx ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(xx) {
          let {
            preserveLogDedup: Ex = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !pr(xx), this.Hn = xx, pr(xx)) return void(Ex || (this.Vn = void 0));
          if (this.Ue) return;
          const Hx = `${this.sessionId}:${xx}`;
          Hx !== this.Vn && (this.Vn = Hx, Hf.info(`holding buffer: ${xx}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: xx = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, xx && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Hf.info("discarded")
        }
        Qn(xx, Ex, Hx, Kx, rx) {
          if (-1 === Hx) return this.me += 1, void Hf.warn("could not stringify event - dropping it to keep the rest of the recording");
          const vx = {
            $snapshot_bytes: Hx,
            $snapshot_data: Ex,
            $session_id: Kx,
            $window_id: rx
          };
          "disabled" !== this.status ? (this.Zn(xx, Kx), this.Jn(vx)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (xx) {
            this.Se || (this.Se = !0, Hf.error("could not track full snapshot cost", xx))
          }
        }
        Xn() {
          var xx, Ex;
          const Hx = null === (xx = vf()) || void 0 === xx || null === (Ex = xx.getLastSnapshotCost) || void 0 === Ex ? void 0 : Ex.call(xx);
          Hx && Hx !== this.Wn && (this.Wn = Hx, 500 > Hx.durationMs || Hf.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Hx.durationMs),
            stylesheetMs: Math.round(Hx.stylesheetMs),
            nodeCount: Hx.nodeCount,
            cssRuleCount: Hx.cssRuleCount,
            nonDeferrableCssRuleCount: Hx.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Hx.deferredStylesheetCount
          }))
        }
        Zn(xx, Ex) {
          2 !== xx.type ? 3 === xx.type && (pr(this.Te) || this.Te === Ex || this.Re === Ex || (this.Re = Ex, Hf.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Ex
          }), this.jt())) : this.Te = Ex
        }
        Yn(xx) {
          xx.counted && xx.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), xx.counted = !1, this.Ae = this.Ae.filter((Ex => Ex !== xx))
        }
        ti(xx, Ex, Hx) {
          xx.processed || xx.generation !== this.Oe || (xx.processed = !0, this.Qn(xx.event, Ex, Hx, xx.targetSessionId, xx.targetWindowId))
        }
        ei(xx) {
          try {
            let Ex, Hx = xx.event;
            if (xx.compressionEnabled) try {
              ({
                event: Hx,
                size: Ex
              } = tf(xx.event))
            } catch (xx) {
              Hf.warn("could not process queued compression event - will use uncompressed event", xx)
            }
            pr(Ex) && (Ex = nB(xx.event));
            try {
              this.ti(xx, Hx, Ex)
            } catch (xx) {
              Hf.warn("could not capture queued compression event", xx)
            }
          } finally {
            this.Yn(xx)
          }
        }
        Xe() {
          [...this.Ae].forEach((xx => {
            try {
              this.ei(xx)
            } catch (xx) {
              Hf.warn("could not drain queued compression event", xx)
            }
          }))
        }
        ni(xx, Ex, Hx, Kx) {
          var rx = this;
          const Bx = {
            event: xx,
            compressionEnabled: Ex,
            targetSessionId: Hx,
            targetWindowId: Kx,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Bx), this.$e += 1;
          const ox = (fx = vx((function*() {
            try {
              if (Bx.processed) return;
              let Hx, Kx;
              try {
                const rx = Ex ? Gf(xx) ? yield function(xx) {
                  return Af.apply(this, arguments)
                }(xx): tf(xx): {
                  event: xx,
                  size: nB(xx)
                };
                Hx = rx.event, Kx = rx.size
              } catch (Ex) {
                Hf.warn("could not process queued compression event - will use uncompressed event", Ex), Hx = xx, Kx = nB(xx)
              }
              rx.ti(Bx, Hx, Kx)
            } finally {
              rx.Yn(Bx)
            }
          })), function() {
            return fx.apply(this, arguments)
          });
          var fx;
          this.jn = this.jn ? this.jn.catch((() => {})).then(ox) : ox()
        }
        onRRwebEmit(xx) {
          var Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !xx || !Tr(xx)) return;
          if (4 === xx.type) {
            const Ex = this.mn(xx.data.href);
            if (this.xn = Ex, !Ex) return;
            xx.data.href = Ex
          } else this.Sn();
          if (null === (Ex = this.re) || void 0 === Ex || Ex.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((xx, Ex) => this.$n(xx, Ex))), this.Y.urlBlocked && (5 !== (Tx = xx).type || "recording paused" !== Tx.data.tag)) return;
          2 === xx.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (px = this.Bn) || void 0 === px || px.reset(), null === (hx = this._instance.persistence) || void 0 === hx || hx.register_once({
            $debug_first_full_snapshot_timestamp: xx.timestamp
          }, void 0));
          const Px = 2 === xx.type && (null === (Hx = this.re) || void 0 === Hx ? void 0 : Hx.hasPendingTriggers(this.sessionId));
          Px && this.ii();
          const Zx = this.Bn ? this.Bn.throttleMutations(xx) : xx;
          if (!Zx) return void(!0 === this.de && this.he++);
          const jx = function(xx) {
              const Ex = xx;
              if (Ex && Tr(Ex) && 6 === Ex.type && Tr(Ex.data) && "rrweb/console@1" === Ex.data.plugin) {
                Ex.data.payload.payload.length > 10 && (Ex.data.payload.payload = Ex.data.payload.payload.slice(0, 10), Ex.data.payload.payload.push("...[truncated]"));
                const Hx = [];
                for (let xx = 0; Ex.data.payload.payload.length > xx; xx++) Hx.push(Ex.data.payload.payload[xx] && Ex.data.payload.payload[xx].length > 2e3 ? Ex.data.payload.payload[xx].slice(0, 2e3) + "...[truncated]" : Ex.data.payload.payload[xx]);
                return Ex.data.payload.payload = Hx, xx
              }
              return xx
            }(Zx),
            Yx = function(xx) {
              return nf(xx) ? xx.data.payload : null
            }(jx),
            Sx = function(xx) {
              return wf(xx) ? xx.data.payload : null
            }(jx),
            dx = function(xx) {
              return Qf(xx) ? xx.data.payload : null
            }(jx);
          Yx || Sx ? (null == Yx ? void 0 : Yx.lastActivityTimestamp) && (jx.timestamp = Yx.lastActivityTimestamp) : (null == dx ? void 0 : dx.sessionId) || this.ri(jx);
          const Gx = null !== (Kx = null !== (rx = null !== (vx = null == Yx ? void 0 : Yx.currentSessionId) && void 0 !== vx ? vx : null == Sx ? void 0 : Sx.nextSessionId) && void 0 !== rx ? rx : null == dx ? void 0 : dx.sessionId) && void 0 !== Kx ? Kx : this.Xt,
            ux = null !== (Bx = null !== (ox = null !== (fx = null == Yx ? void 0 : Yx.currentWindowId) && void 0 !== fx ? fx : null == Sx ? void 0 : Sx.nextWindowId) && void 0 !== ox ? ox : null == dx ? void 0 : dx.windowId) && void 0 !== Bx ? Bx : this.je;
          if (!0 === this.de && ! function(xx) {
              return Qf(xx) || nf(xx) || wf(xx)
            }(jx)) return void(function(xx) {
            return 2 === xx.type || 4 === xx.type || 3 === xx.type && 9 !== xx.data.source
          }(jx) && this.he++);
          2 === jx.type && (this.he = 0), dx && (jx.timestamp = dx.lastActivityTimestamp + dx.threshold);
          const ax = this.ae;
          this.ae = !0, Px ? this.kn(!0) : ax || this.kn();
          const Rx = null === (cx = this._instance.config.session_recording.compress_events) || void 0 === cx || cx;
          if (5 === jx.type && "$json_ld" === jx.data.tag) {
            let Ex;
            try {
              Ex = sK ? this.mn(sK.location.href) : void 0
            } catch (xx) {}
            jx.data.href = Ex
          }
          if (this.$e > 0 || Rx && Gf(jx)) return void this.ni(jx, Rx, Gx, ux);
          const {
            event: tx,
            size: Ax
          } = Rx ? tf(jx) : {
            event: jx,
            size: nB(jx)
          };
          this.Qn(jx, tx, Ax, Gx, ux)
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
          }) : KB
        }
        log(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Hx;
          null === (Hx = this._instance.sessionRecording) || void 0 === Hx || Hx.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Ex,
                trace: [],
                payload: [JSON.stringify(xx)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var xx;
          null === (xx = this._instance.persistence) || void 0 === xx || xx.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(xx) {
          this.$n(xx), this.Rn()
        }
        oi() {
          try {
            var xx;
            const Ex = null == sK || null === (xx = sK.location) || void 0 === xx ? void 0 : xx.href;
            if (!Ex) return;
            const Hx = this.mn(Ex);
            if (!Hx) return;
            return new URL(Hx).hostname || void 0
          } catch (xx) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((xx => 5 === (null == xx ? void 0 : xx.type) && !nf(xx) && !wf(xx)))
        }
        li() {
          var xx, Ex;
          return null !== (xx = null === (Ex = this.re) || void 0 === Ex ? void 0 : Ex.getPendingTriggerConditions(this.sessionId)) && void 0 !== xx ? xx : []
        }
        ui(xx) {
          if ("buffering" !== xx) return pr(this.ci) || this._instance.register_for_session({
            [zv]: []
          }), void(this.ci = void 0);
          const Ex = this.li();
          if (0 === Ex.length) return pr(this.ci) || this._instance.register_for_session({
            [zv]: []
          }), void(this.ci = void 0);
          const Hx = Ex.join(", "),
            Kx = `${this.sessionId}:${Hx}`;
          Kx !== this.ci && (this.ci = Kx, this._instance.register_for_session({
            [zv]: Ex
          }), Hf.info(`buffering: ${Hx}`))
        }
        di() {
          var xx;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.hi) && ho.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, ho.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const xx = ho.Dt(this.an);
          ho.Pt(this.an), Tr(xx) && fr(xx.data) && 0 !== xx.data.length && fr(xx.sizes) && xx.sizes.length === xx.data.length && jr(xx.size) && xx.sessionId === this.Xt && xx.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = xx))
        }
        Ye() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Ex;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (xx && this.fi(), this.Rt);
          const Hx = this.Rt;
          null === (Ex = this.re) || void 0 === Ex || Ex.ensureSamplingDecision(this.sessionId);
          const rx = this.Ge(),
            vx = this.status;
          if (this.ui(vx), "buffering" === vx || "paused" === vx || "disabled" === vx || rx) return !xx || "active" !== vx && "sampled" !== vx || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Hx) return this.Rt;
          if (Hx.data.length > 0) {
            var Bx;
            const xx = this.oi();
            DB(Hx).forEach((Ex => {
              try {
                var Hx;
                null === (Hx = this.Be) || void 0 === Hx || Hx.trackSize(Ex.sessionId, Ex.size), this.mi(Kx(Kx(Kx(Kx({
                  $snapshot_bytes: Ex.size,
                  $snapshot_data: Ex.data,
                  $session_id: Ex.sessionId,
                  $window_id: Ex.windowId,
                  $lib: Po.LIB_NAME,
                  $lib_version: Po.LIB_VERSION,
                  $snapshot_host: xx
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (xx) {
                Hf.warn("could not capture snapshot chunk - skipping it", xx)
              }
            })), pr(this.pi) || (ho.Pt(this.an), this.pi = void 0), null === (Bx = this.re) || void 0 === Bx || Bx.onFlushComplete()
          }
          return this.tn()
        }
        Jn(xx) {
          var Ex;
          const Hx = 2 + ((null === (Ex = this.Rt) || void 0 === Ex ? void 0 : Ex.data.length) || 0),
            Kx = xx.$session_id,
            rx = this.Rt.sessionId !== Kx;
          if (rx || !0 !== this.de && !this.ge && this.Rt.size + xx.$snapshot_bytes + Hx > 943718.4) {
            const Ex = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Ex) return;
            rx && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Kx, this.Rt.windowId = xx.$window_id
          }
          this.ge && (this.be || this.Rt.size + xx.$snapshot_bytes + Hx > 943718.4) ? this.be = !0 : (this.Rt.size += xx.$snapshot_bytes, this.Rt.data.push(xx.$snapshot_data), this.Rt.sizes.push(xx.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(xx) {
          this._instance.capture("$snapshot", xx, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var xx, Ex;
          const Hx = null === (xx = this.Rt) || void 0 === xx ? void 0 : xx.data[(null === (Ex = this.Rt) || void 0 === Ex ? void 0 : Ex.data.length) - 1];
          return Hx ? Hx.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let xx = -1;
          for (let Ex = this.Rt.data.length - 1; Ex >= 0; Ex--)
            if (4 === this.Rt.data[Ex].type) {
              xx = Ex;
              break
            } return 0 > xx ? this.tn() : (this.Rt.data = this.Rt.data.slice(xx), this.Rt.sizes = this.Rt.sizes.slice(xx), this.Rt.size = this.Rt.sizes.reduce(((xx, Ex) => xx + Ex), 0), this.Rt)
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
        qt(xx, Ex) {
          this._instance.register_for_session({
            [HB]: xx
          }), Hf.info(xx.replace("_", " "), Ex), "session_id_changed" !== xx && this.Vt("$recording_started", Kx({
            reason: xx
          }, Ex))
        }
        gi(xx) {
          var Ex;
          return 3 === xx.type && -1 !== Kf.indexOf(null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.source)
        }
        ri(xx) {
          const Ex = this.gi(xx);
          Ex || !0 === this.de || xx.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: xx.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Hx,
            sessionId: Kx
          } = this.Yt.checkAndGetSessionAndWindowId(!Ex, xx.timestamp);
          let rx = !1;
          if (Ex && (this.le = xx.timestamp, this.de)) {
            const Ex = "unknown" === this.de;
            this.de = !1, Ex || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: xx.type
            }), rx = !0)
          }
          const vx = this.Xt !== Kx,
            Bx = this.je !== Hx;
          if (this.je = Hx, this.Xt = Kx, vx || Bx) {
            const xx = vx && !1 !== this.de;
            xx && (this.de = "unknown"), this.He(xx)
          } else if (Ex && this.Rn(), rx) {
            var ox;
            const xx = ["sampled", "active"].includes(this.status) || (null === (ox = this.re) || void 0 === ox ? void 0 : ox.hasPendingTriggers(this.sessionId));
            this.he > 0 && xx && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var xx;
          null === (xx = this.re) || void 0 === xx || xx.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var xx;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (xx = this.Be) || void 0 === xx ? void 0 : xx.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [xB]: this.yi,
            [EB]: this._e
          }
        }
        get yi() {
          var xx, Ex, Hx;
          return !!this.se && (null === (xx = null === (Ex = Bf()) || void 0 === Ex || null === (Hx = Ex.isRecording) || void 0 === Hx ? void 0 : Hx.call(Ex)) || void 0 === xx || xx)
        }
        Dn() {
          var xx;
          if (this.se) return;
          this._e = !0;
          const Ex = {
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
            Hx = this._instance.config.session_recording;
          for (const [Tx, px] of Object.entries(Hx || {}))
            if (Tx in Ex)
              if ("maskInputOptions" === Tx) Ex.maskInputOptions = Kx({
                password: !0
              }, px);
              else if ("sampling" === Tx) {
            const xx = null != px ? px : {},
              Hx = {};
            pr(xx.mousemove) || (Hx.mousemove = xx.mousemove), pr(xx.mouseInteraction) || (Hx.mouseInteraction = xx.mouseInteraction), Ex.sampling = Hx
          } else Ex[Tx] = px;
          var rx, vx, Bx, ox;
          !0 === (null == Hx ? void 0 : Hx.captureJsonLd) && !0 !== Ex.slimDOMOptions && "all" !== Ex.slimDOMOptions && (Ex.slimDOMOptions = Kx(Kx({}, Ex.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Ex.recordCanvas = !0, Ex.sampling = Kx(Kx({}, Ex.sampling), {}, {
            canvas: this.dn.fps
          }), Ex.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Ex.canvasResolutionScale = this.cn, Ex.canvasMasking = {
            configured: () => {
              var xx;
              return cr(null === (xx = this._instance.config.session_recording) || void 0 === xx || null === (xx = xx.canvasCapture) || void 0 === xx ? void 0 : xx.maskRegionsFn)
            },
            regionsFn: xx => {
              var Ex;
              const Hx = null === (Ex = this._instance.config.session_recording) || void 0 === Ex || null === (Ex = Ex.canvasCapture) || void 0 === Ex ? void 0 : Ex.maskRegionsFn;
              if (cr(Hx)) try {
                var Kx;
                return null !== (Kx = Hx(xx)) && void 0 !== Kx ? Kx : null
              } catch (xx) {
                return this.Ie || (this.Ie = !0, Hf.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", xx)), null
              }
            }
          }), this.ln && (Ex.maskAllInputs = null === (rx = this.ln.maskAllInputs) || void 0 === rx || rx, Ex.maskTextSelector = null !== (vx = this.ln.maskTextSelector) && void 0 !== vx ? vx : void 0, Ex.blockSelector = null !== (Bx = this.ln.blockSelector) && void 0 !== Bx ? Bx : void 0, Ex.maskAllElementAttributes = null !== (ox = this.ln.maskAllElementAttributes) && void 0 !== ox && ox), Ex.maskAllElementAttributes && Ex.maskAttributeFn && (Ex.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Hf.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const fx = Bf();
          if (!fx) return void Hf.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (xx = this.Bn) && void 0 !== xx ? xx : new To(fx, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (xx, Ex) => {
              const Hx = `Too many mutations on node '${xx}'. Rate limiting. This could be due to SVG animations or something similar`;
              Hf.info(Hx, {
                node: Ex
              }), this.log("[SessionRecording] " + Hx, "warn")
            },
            onDroppedAttributeMutations: xx => this.fe += xx,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: xx => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += xx
            },
            requestFullSnapshot: () => this.jt()
          });
          const cx = this.vn();
          if (this.se = fx(Kx(Kx({
              emit: xx => {
                this.onRRwebEmit(xx)
              },
              plugins: cx,
              errorHandler: (xx, Ex) => "rrweb" === Ex && (this.Me || (this.Me = !0, Hf.error("rrweb internal error - recording will continue but may be incomplete", xx)), !0)
            }, Ex), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Hf.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Hx ? void 0 : Hx.captureJsonLd) && Er && (null == sK ? void 0 : sK.MutationObserver) && !this._n && (this._n = function(xx, Ex, Hx) {
            const Kx = new WeakMap,
              rx = Hx.getCaptureState || (() => !0);
            let vx = wo;
            const Bx = function(xx, Ex) {
                const Hx = Ex.attributeFilter;
                return Ex.maskAllElementAttributes || Ex.maskAttributeFn || (null == Hx ? void 0 : Hx.length) && !Hx.includes("id") ? Xo : Hx => {
                  const Kx = xx.getElementById(Hx);
                  return !!Kx && "SCRIPT" !== Kx.nodeName && (!Ex.isRecordedElement || Ex.isRecordedElement(Kx)) && !so(Kx, Ex.blockClass, Ex.blockSelector)
                }
              }(xx, Hx),
              ox = Ex => {
                try {
                  const ox = rx();
                  if (!vx || !1 === ox || !Ex.isConnected || Ex.ownerDocument !== xx || function(xx, Ex) {
                      return so(xx, Ex.blockClass, Ex.blockSelector) || so(xx, Ex.maskTextClass, Ex.maskTextSelector)
                    }(Ex, Hx)) return;
                  const fx = function(xx) {
                    let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xo,
                      Hx = arguments.length > 2 ? arguments[2] : void 0;
                    if (!xx || xx.length > wo) return null;
                    try {
                      const Kx = JSON.parse(xx),
                        rx = {
                          maskUrl: Hx,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        vx = fr(Kx) ? Kx.map((xx => zo(xx, Ex, rx))) : zo(Kx, Ex, rx);
                      if (rx.exceeded || Pr(vx) || fr(vx) && (!vx.length || vx.some(Pr))) return null;
                      const Bx = JSON.stringify(vx);
                      return Bx.length > 2e4 ? null : [vx, Bx]
                    } catch (xx) {
                      return null
                    }
                  }(Ex.text, Bx, Hx.maskUrl);
                  if (!fx) return void Kx.delete(Ex);
                  const [cx, Tx] = fx;
                  if (Pr(ox)) return void Kx.set(Ex, Tx);
                  if (Kx.get(Ex) !== Tx) {
                    if (Tx.length > vx) return void(vx = 0);
                    Hx.emit(cx) && (Kx.set(Ex, Tx), vx -= Tx.length)
                  }
                } catch (xx) {
                  return
                }
              };
            try {
              const Hx = new Ex((xx => {
                try {
                  if (!vx || !1 === rx()) return;
                  const Ex = xx => {
                    for (const Ex of xf(xx)) ox(Ex)
                  };
                  for (const Hx of xx)
                    if ("childList" === Hx.type) No(Hx.target) && ox(Hx.target), Hx.addedNodes.forEach(Ex);
                    else if ("characterData" === Hx.type) {
                    const xx = Hx.target.parentNode;
                    xx && No(xx) && ox(xx)
                  } else "attributes" === Hx.type && No(Hx.target) && ox(Hx.target)
                } catch (xx) {
                  return
                }
              }));
              return Hx.observe(xx, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Ex = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  vx && !1 !== rx() && xf(xx.documentElement).forEach((xx => {
                    Ex && Kx.delete(xx), ox(xx)
                  }))
                },
                stop: () => Hx.disconnect()
              }
            } catch (xx) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Er, sK.MutationObserver, {
            maskUrl: xx => this.mn(xx),
            attributeFilter: Ex.attributeFilter,
            blockClass: Ex.blockClass,
            blockSelector: Ex.blockSelector,
            isRecordedElement: xx => fx.mirror.getId(xx) > 0,
            maskAllElementAttributes: Ex.maskAllElementAttributes,
            maskAttributeFn: Ex.maskAttributeFn,
            maskTextClass: Ex.maskTextClass,
            maskTextSelector: Ex.maskTextSelector,
            getCaptureState: () => {
              var xx;
              return !0 !== (null === (xx = this._instance.config.session_recording) || void 0 === xx ? void 0 : xx.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: xx => this.wn(xx)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Yr(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Ex,
            activePlugins: cx.map((xx => null == xx ? void 0 : xx.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(xx, Ex) {
          return this.Vt(xx, Ex)
        }
      };
      rr.__PosthogExtensions__ = rr.__PosthogExtensions__ || {}, rr.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: xx => ({
          name: "rrweb/console@1",
          observer: CK,
          options: xx
        }),
        getRecordNetworkPlugin: xx => ({
          name: "rrweb/network@1",
          observer: Vv,
          options: xx
        })
      }, rr.__PosthogExtensions__.rrweb = {
        record: VK,
        version: "v2",
        wasMaxDepthReached: () => EH,
        resetMaxDepthState() {
          EH = !1, xH = !1
        },
        getLastSnapshotCost: () => Ux,
        getMutationCost: () => Kx({}, mx),
        getDeferredStylesheetStats: () => Kx({}, Lx),
        getDiscardedDurationSamples: () => Fx,
        getObserverInitFailures: () => iH.size ? Array.from(iH) : void 0,
        resetSnapshotCostState() {
          Vx = 0, Ix = 0, lx = 0, Dx = 0, Fx = 0, yx = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Ux = null, kx = null, Mx = [], Jx = 0, ex = 0, mx = {
            slowestBatchMs: 0
          }, Lx = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, rr.__PosthogExtensions__.initSessionRecording = (xx, Ex) => new Df(xx, Ex)
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);