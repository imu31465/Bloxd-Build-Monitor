export const id = 64;
export const ids = [64];
export const modules = {
  42239: () => {
    ! function() {
      function xx(Hx) {
        return (xx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        })(Hx)
      }

      function Hx(Hx, Ox, rx) {
        return (Ox = function(Hx) {
          var Ox = function(Hx) {
            if ("object" != xx(Hx) || !Hx) return Hx;
            var Ox = Hx[Symbol.toPrimitive];
            if (void 0 !== Ox) {
              var rx = Ox.call(Hx, "string");
              if ("object" != xx(rx)) return rx;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Hx)
          }(Hx);
          return "symbol" == xx(Ox) ? Ox : Ox + ""
        }(Ox)) in Hx ? Object.defineProperty(Hx, Ox, {
          value: rx,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Hx[Ox] = rx, Hx
      }

      function Ox(xx, Hx) {
        var Ox = Object.keys(xx);
        if (Object.getOwnPropertySymbols) {
          var rx = Object.getOwnPropertySymbols(xx);
          Hx && (rx = rx.filter((function(Hx) {
            return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
          }))), Ox.push.apply(Ox, rx)
        }
        return Ox
      }

      function rx(xx) {
        for (var rx = 1; arguments.length > rx; rx++) {
          var Kx = null != arguments[rx] ? arguments[rx] : {};
          rx % 2 ? Ox(Object(Kx), !0).forEach((function(Ox) {
            Hx(xx, Ox, Kx[Ox])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Kx)) : Ox(Object(Kx)).forEach((function(Hx) {
            Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Kx, Hx))
          }))
        }
        return xx
      }

      function Kx(xx, Hx, Ox, rx, Kx, hx, cx) {
        try {
          var Jx = xx[hx](cx),
            tx = Jx.value
        } catch (xx) {
          return void Ox(xx)
        }
        Jx.done ? Hx(tx) : Promise.resolve(tx).then(rx, Kx)
      }

      function hx(xx) {
        return function() {
          var Hx = this,
            Ox = arguments;
          return new Promise((function(rx, hx) {
            var cx = xx.apply(Hx, Ox);

            function Jx(xx) {
              Kx(cx, rx, hx, Jx, tx, "next", xx)
            }

            function tx(xx) {
              Kx(cx, rx, hx, Jx, tx, "throw", xx)
            }
            Jx(void 0)
          }))
        }
      }
      const cx = ["type"];
      var Jx = function(xx) {
          return xx[xx.DomContentLoaded = 0] = "DomContentLoaded", xx[xx.Load = 1] = "Load", xx[xx.FullSnapshot = 2] = "FullSnapshot", xx[xx.IncrementalSnapshot = 3] = "IncrementalSnapshot", xx[xx.Meta = 4] = "Meta", xx[xx.Custom = 5] = "Custom", xx[xx.Plugin = 6] = "Plugin", xx
        }({}),
        tx = function(xx) {
          return xx[xx.Mutation = 0] = "Mutation", xx[xx.MouseMove = 1] = "MouseMove", xx[xx.MouseInteraction = 2] = "MouseInteraction", xx[xx.Scroll = 3] = "Scroll", xx[xx.ViewportResize = 4] = "ViewportResize", xx[xx.Input = 5] = "Input", xx[xx.TouchMove = 6] = "TouchMove", xx[xx.MediaInteraction = 7] = "MediaInteraction", xx[xx.StyleSheetRule = 8] = "StyleSheetRule", xx[xx.CanvasMutation = 9] = "CanvasMutation", xx[xx.Font = 10] = "Font", xx[xx.Log = 11] = "Log", xx[xx.Drag = 12] = "Drag", xx[xx.StyleDeclaration = 13] = "StyleDeclaration", xx[xx.Selection = 14] = "Selection", xx[xx.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", xx[xx.CustomElement = 16] = "CustomElement", xx
        }({}),
        Sx = function(xx) {
          return xx[xx.MouseUp = 0] = "MouseUp", xx[xx.MouseDown = 1] = "MouseDown", xx[xx.Click = 2] = "Click", xx[xx.ContextMenu = 3] = "ContextMenu", xx[xx.DblClick = 4] = "DblClick", xx[xx.Focus = 5] = "Focus", xx[xx.Blur = 6] = "Blur", xx[xx.TouchStart = 7] = "TouchStart", xx[xx.TouchMove_Departed = 8] = "TouchMove_Departed", xx[xx.TouchEnd = 9] = "TouchEnd", xx[xx.TouchCancel = 10] = "TouchCancel", xx
        }({}),
        Dx = function(xx) {
          return xx[xx.Mouse = 0] = "Mouse", xx[xx.Pen = 1] = "Pen", xx[xx.Touch = 2] = "Touch", xx
        }({}),
        ox = function(xx) {
          return xx[xx["2D"] = 0] = "2D", xx[xx.WebGL = 1] = "WebGL", xx[xx.WebGL2 = 2] = "WebGL2", xx
        }({}),
        ix = function(xx) {
          return xx[xx.Play = 0] = "Play", xx[xx.Pause = 1] = "Pause", xx[xx.Seeked = 2] = "Seeked", xx[xx.VolumeChange = 3] = "VolumeChange", xx[xx.RateChange = 4] = "RateChange", xx
        }({}),
        Xx = function(xx) {
          return xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx
        }({});

      function Ix(xx, Hx) {
        return -1 !== xx.indexOf(Hx)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var jx = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${jx.source}`, "i"), new RegExp(jx.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Nx = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Ax = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        fx = {};

      function Tx(xx) {
        if (fx[xx]) return fx[xx];
        const Hx = function(xx) {
            var Hx, Ox;
            const rx = null === (Hx = globalThis) || void 0 === Hx || null === (Hx = Hx.Zone) || void 0 === Hx || null === (Ox = Hx.__symbol__) || void 0 === Ox ? void 0 : Ox.call(Hx, xx);
            return rx && globalThis[rx] ? globalThis[rx] : void 0
          }(xx) || globalThis[xx],
          Ox = Hx.prototype,
          rx = xx in Nx ? Nx[xx] : void 0,
          Kx = Boolean(rx && rx.every((xx => {
            var Hx;
            return Boolean(null === (Hx = Object.getOwnPropertyDescriptor(Ox, xx)) || void 0 === Hx || null === (Hx = Hx.get) || void 0 === Hx ? void 0 : Hx.toString().includes("[native code]"))
          }))),
          hx = xx in Ax ? Ax[xx] : void 0,
          cx = Boolean(hx && hx.every((xx => {
            var Hx;
            return "function" == typeof Ox[xx] && (null === (Hx = Ox[xx]) || void 0 === Hx ? void 0 : Hx.toString().includes("[native code]"))
          })));
        if (Kx && cx) return fx[xx] = Hx.prototype, Hx.prototype;
        const Jx = document.createElement("iframe");
        Jx.style.display = "none";
        let tx = !1;
        try {
          document.body.appendChild(Jx);
          const rx = Jx.contentWindow;
          if (!rx) return Hx.prototype;
          const Kx = rx[xx].prototype;
          return Kx ? (Ix(Sx = navigator.userAgent, "AppleWebKit") && !Ix(Sx, "Chrome") && (Jx.classList.add("rr-block", "ph-no-capture"), Jx.setAttribute("__rrwebUntaintedPrototype", xx), tx = !0), fx[xx] = Kx) : Ox
        } catch (xx) {
          return Ox
        } finally {
          !tx && Jx.parentNode && document.body.removeChild(Jx)
        }
        var Sx
      }
      var ax = Object.create(null);

      function Px(xx, Hx, Ox) {
        var rx;
        const Kx = ax[xx],
          hx = Kx[Ox];
        if (hx) return hx.call(Hx);
        const cx = Tx(xx),
          Jx = null === (rx = Object.getOwnPropertyDescriptor(cx, Ox)) || void 0 === rx ? void 0 : rx.get;
        return Jx ? (Kx[Ox] = Jx, Jx.call(Hx)) : Hx[Ox]
      }
      ax.Node = Object.create(null), ax.ShadowRoot = Object.create(null), ax.MutationObserver = Object.create(null), ax.Element = Object.create(null);
      var zx, Wx = {};

      function Yx(xx, Hx, Ox) {
        const rx = `${xx}.${String(Ox)}`;
        if (Wx[rx]) return Wx[rx].bind(Hx);
        const Kx = Tx(xx)[Ox];
        return "function" != typeof Kx ? Hx[Ox] : (Wx[rx] = Kx, Kx.bind(Hx))
      }

      function Fx() {
        return Tx("MutationObserver").constructor
      }

      function ux(xx, Hx, Ox) {
        try {
          if (!(Hx in xx)) return () => {};
          const rx = xx[Hx],
            Kx = {
              next: rx
            },
            hx = Ox((function() {
              for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
              return Kx.next.apply(this, Hx)
            }));
          return "function" == typeof hx && (hx.prototype = hx.prototype || {}, Object.defineProperties(hx, {
            __rrweb_original__: {
              enumerable: !1,
              value: rx
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Kx
            }
          })), xx[Hx] = hx, () => {
            if (xx[Hx] === hx) return void(xx[Hx] = Kx.next);
            const Ox = xx => {
              var Hx;
              return "function" == typeof xx ? null !== (Hx = xx.__rrweb_layer__) && void 0 !== Hx ? Hx : xx.__posthog_layer__ : void 0
            };
            let rx = xx[Hx],
              cx = Ox(rx);
            for (; cx;) {
              if (cx.next === hx) return void(cx.next = Kx.next);
              rx = cx.next, cx = Ox(rx)
            }
          }
        } catch (xx) {
          return () => {}
        }
      }
      var dx = {
        childNodes: xx => Px("Node", xx, "childNodes"),
        parentNode: xx => Px("Node", xx, "parentNode"),
        parentElement: xx => Px("Node", xx, "parentElement"),
        textContent: xx => Px("Node", xx, "textContent"),
        isConnected(xx) {
          if (void 0 === zx) {
            var Hx;
            const xx = null === (Hx = Object.getOwnPropertyDescriptor(Tx("Node"), "isConnected")) || void 0 === Hx ? void 0 : Hx.get;
            zx = (null == xx ? void 0 : xx.toString().includes("[native code]")) ? xx : null
          }
          return null == zx ? void 0 : zx.call(xx)
        },
        contains: (xx, Hx) => Yx("Node", xx, "contains")(Hx),
        getRootNode: xx => Yx("Node", xx, "getRootNode")(),
        host: xx => xx && "host" in xx ? Px("ShadowRoot", xx, "host") : null,
        styleSheets: xx => xx.styleSheets,
        shadowRoot: xx => xx && "shadowRoot" in xx ? Px("Element", xx, "shadowRoot") : null,
        querySelector: (xx, Hx) => Yx("Element", xx, "querySelector")(Hx),
        querySelectorAll: (xx, Hx) => Yx("Element", xx, "querySelectorAll")(Hx),
        mutationObserver: Fx,
        patch: ux
      };

      function Gx() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (xx) {}
        return Date.now()
      }
      var bx = 0,
        Mx = 0;

      function Qx() {
        bx += 1
      }

      function mx() {
        return bx
      }

      function sx(xx, Hx) {
        return (Hx !== bx || xx > 6e4) && (Mx += 1, !0)
      }
      var nx = 0,
        lx = 0,
        ex = 0,
        px = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Ex = null,
        Rx = null,
        Ux = [],
        qx = 0,
        Lx = 0,
        Vx = {
          slowestBatchMs: 0
        },
        wx = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Bx(xx) {
        var Hx;
        (nx += 1) > 1 || (px = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Ux = [], qx = 0, Rx = (Hx = xx) && Hx > 0 ? Hx : null, lx = Gx(), ex = bx)
      }

      function Zx() {
        return 0 === nx ? Ex || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (nx -= 1) > 0 ? px : (px.durationMs = Gx() - lx, px.deferredStylesheetCount = qx, wx.deferredCount += qx, Rx = null, sx(px.durationMs, ex) ? px : Ex = px)
      }

      function gx(xx, Hx, Ox) {
        let rx = xx.length;
        if (Ox >= 32) return rx;
        for (let Kx = 0; xx.length > Kx; Kx++) {
          const hx = xx[Kx];
          try {
            const xx = hx.cssRules;
            if (xx && xx.length) rx += gx(xx, Hx, Ox + 1);
            else if (Hx && hx.styleSheet) {
              const xx = hx.styleSheet;
              if (!Hx.has(xx)) {
                Hx.add(xx);
                const Kx = xx.rules || xx.cssRules;
                Kx && (rx += gx(Kx, Hx, Ox + 1))
              }
            }
          } catch (xx) {}
        }
        return rx
      }

      function Cx(xx) {
        if (0 === nx) return;
        const Hx = gx(xx, null, 0);
        px.cssRuleCount += Hx, Lx > 0 && (px.nonDeferrableCssRuleCount += Hx)
      }

      function kx(xx) {
        Lx += 1;
        try {
          return xx()
        } finally {
          Lx -= 1
        }
      }

      function yx(xx) {
        nx > 0 && (px.stylesheetMs += xx)
      }

      function vx(xx) {
        if (0 === nx || null === Rx) return !1;
        const Hx = px.cssRuleCount - px.nonDeferrableCssRuleCount;
        return Hx >= Rx || Hx + function(xx) {
          try {
            const Hx = xx && (xx.rules || xx.cssRules);
            if (!Hx) return 0;
            const Ox = new WeakSet;
            return Ox.add(xx), gx(Hx, Ox, 0)
          } catch (xx) {
            return 0
          }
        }(xx) > Rx
      }

      function xH() {
        const xx = Ux;
        return Ux = [], xx
      }

      function HH() {
        wx.failedCount += 1
      }

      function OH(xx) {
        xx > 0 && (wx.abandonedCount += xx)
      }

      function rH(xx) {
        return rH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        }, rH(xx)
      }

      function KH(xx, Hx, Ox) {
        return (Hx = function(xx) {
          var Hx = function(xx) {
            if ("object" != rH(xx) || !xx) return xx;
            var Hx = xx[Symbol.toPrimitive];
            if (void 0 !== Hx) {
              var Ox = Hx.call(xx, "string");
              if ("object" != rH(Ox)) return Ox;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(xx)
          }(xx);
          return "symbol" == rH(Hx) ? Hx : Hx + ""
        }(Hx)) in xx ? Object.defineProperty(xx, Hx, {
          value: Ox,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : xx[Hx] = Ox, xx
      }

      function hH(xx) {
        return xx.nodeType === xx.ELEMENT_NODE
      }

      function cH(xx) {
        const Hx = xx && "host" in xx && "mode" in xx && dx.host(xx) || null;
        return Boolean(Hx && "shadowRoot" in Hx && dx.shadowRoot(Hx) === xx)
      }

      function JH(xx) {
        return "[object ShadowRoot]" === {}.toString.call(xx)
      }

      function tH(xx) {
        return xx.includes(" background-clip: text;") && !xx.includes(" -webkit-background-clip: text;") && (xx = xx.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), xx
      }

      function SH(xx) {
        const {
          cssText: Hx
        } = xx;
        if (3 > Hx.split('"').length) return Hx;
        const Ox = ["@import", `url(${JSON.stringify(xx.href)})`];
        return "" === xx.layerName ? Ox.push("layer") : xx.layerName && Ox.push(`layer(${xx.layerName})`), xx.supportsText && Ox.push(`supports(${xx.supportsText})`), xx.media.length && Ox.push(xx.media.mediaText), Ox.join(" ") + ";"
      }
      var DH = 0;

      function oH(xx) {
        const Hx = 0 === DH,
          Ox = Hx ? Gx() : 0;
        DH += 1;
        try {
          const Hx = xx.rules || xx.cssRules;
          if (!Hx) return null;
          Cx(Hx);
          let Ox = xx.href;
          return !Ox && xx.ownerNode && (Ox = xx.ownerNode.baseURI), tH(Array.from(Hx, (xx => iH(xx, Ox))).join(""))
        } catch (xx) {
          return null
        } finally {
          DH -= 1, Hx && yx(Gx() - Ox)
        }
      }

      function iH(xx, Hx) {
        if (IH(xx)) {
          let Hx;
          try {
            Hx = oH(xx.styleSheet) || SH(xx)
          } catch (Ox) {
            Hx = xx.cssText
          }
          try {
            var Ox;
            if (Hx && (null === (Ox = xx.styleSheet) || void 0 === Ox ? void 0 : Ox.href)) return bH(Hx, xx.styleSheet.href)
          } catch (xx) {}
          return Hx
        } {
          let Ox = xx.cssText;
          return jH(xx) && xx.selectorText.includes(":") && (Ox = XH(Ox)), Hx ? bH(Ox, Hx) : Ox
        }
      }

      function XH(xx) {
        return xx.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function IH(xx) {
        return "styleSheet" in xx
      }

      function jH(xx) {
        return "selectorText" in xx
      }
      var NH = /^-?[A-Za-z_][\w-]*$/,
        AH = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var fH = class {
        constructor() {
          KH(this, "idNodeMap", new Map), KH(this, "nodeMetaMap", new WeakMap)
        }
        getId(xx) {
          var Hx, Ox;
          return xx && null !== (Hx = null === (Ox = this.getMeta(xx)) || void 0 === Ox ? void 0 : Ox.id) && void 0 !== Hx ? Hx : -1
        }
        qKx(xx) {
          return this.idNodeMap.get(xx) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(xx) {
          return this.nodeMetaMap.get(xx) || null
        }
        removeNodeFromMap(xx) {
          const Hx = this.getId(xx);
          if (this.idNodeMap.delete(Hx), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx))), hH(xx)) {
            const Hx = dx.shadowRoot(xx);
            Hx && this.removeNodeFromMap(Hx), "IFRAME" === xx.nodeName && xx.contentDocument && this.removeNodeFromMap(xx.contentDocument)
          }
        }
        has(xx) {
          return this.idNodeMap.has(xx)
        }
        hasNode(xx) {
          return this.nodeMetaMap.has(xx)
        }
        add(xx, Hx) {
          this.idNodeMap.set(Hx.id, xx), this.nodeMetaMap.set(xx, Hx)
        }
        replace(xx, Hx) {
          const Ox = this.qKx(xx);
          if (Ox) {
            const xx = this.nodeMetaMap.get(Ox);
            xx && this.nodeMetaMap.set(Hx, xx)
          }
          this.idNodeMap.set(xx, Hx)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function TH(xx) {
        let {
          element: Hx,
          maskInputOptions: Ox,
          tagName: rx,
          type: Kx,
          value: hx,
          maskInputFn: cx
        } = xx, Jx = hx || "";
        const tx = Kx && aH(Kx);
        return (Ox[rx.toLowerCase()] || tx && Ox[tx]) && (Jx = cx ? cx(Jx, Hx) : "*".repeat(Jx.length)), Jx
      }

      function aH(xx) {
        return xx.toLowerCase()
      }
      var PH = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function zH(xx) {
        let {
          element: Hx,
          name: Ox,
          value: rx,
          maskAllElementAttributes: Kx,
          maskAttributeFn: hx,
          isGenerated: cx = !1
        } = xx;
        return rx ? Kx ? cx && PH.has(aH(Ox)) ? rx : "*".repeat(rx.length) : hx ? hx(Ox, rx, Hx) : rx : rx
      }
      var WH = "__rrweb_original__";

      function YH(xx) {
        try {
          const Hx = xx.type;
          return xx.hasAttribute("data-rr-is-password") ? "password" : Hx ? aH(Hx) : null
        } catch (xx) {
          return null
        }
      }
      var FH = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        uH = /^(?:[a-z+]+:)?\/\//i,
        dH = /^www\..*/i,
        GH = /^(data:)([^,]*),(.*)/i;

      function bH(xx, Hx) {
        return (xx || "").replace(FH, ((xx, Ox, rx, Kx, hx, cx) => {
          const Jx = rx || hx || cx,
            tx = Ox || Kx || "";
          if (!Jx) return xx;
          if (uH.test(Jx) || dH.test(Jx)) return `url(${tx}${Jx}${tx})`;
          if (GH.test(Jx)) return `url(${tx}${Jx}${tx})`;
          if ("/" === Jx[0]) return `url(${tx}${function(xx){let Hx="";return Hx=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],Hx=Hx.split("?")[0],Hx}(Hx)+Jx}${tx})`;
          const Sx = Hx.split("/"),
            Dx = Jx.split("/");
          Sx.pop();
          for (const Hx of Dx) "." !== Hx && (".." === Hx ? Sx.pop() : Sx.push(Hx));
          return `url(${tx}${Sx.join("/")}${tx})`
        }))
      }
      var MH, QH, mH = new Map,
        sH = 1,
        nH = new RegExp("[^a-z0-9-_:]");

      function lH() {
        return sH++
      }
      var eH = !1,
        pH = /^[^ \t\n\r\u000c]+/,
        EH = /^[, \t\n\r\u000c]+/,
        RH = new WeakMap;

      function UH(xx, Hx) {
        return Hx && "" !== Hx.trim() ? qH(xx, Hx) : Hx
      }

      function qH(xx, Hx) {
        let Ox = RH.get(xx);
        if (Ox || (Ox = xx.createElement("a"), RH.set(xx, Ox)), Hx) {
          if (Hx.startsWith("blob:") || Hx.startsWith("data:")) return Hx
        } else Hx = "";
        return Ox.setAttribute("href", Hx), Ox.href
      }

      function LH(xx, Hx) {
        return (null == Hx ? void 0 : Hx.maxBase64ImageLength) ? function(xx, Hx) {
          return Hx && xx.length > Hx ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : xx
        }(xx, Hx.maxBase64ImageLength) : xx
      }

      function VH(xx, Hx, Ox, rx, Kx, hx) {
        if (!rx) return rx;
        if ("src" === Ox || "href" === Ox && ("use" !== Hx || "#" !== rx[0])) {
          if ("link" === Hx && Kx) {
            var cx;
            const xx = null === (cx = Kx.sheet) || void 0 === cx ? void 0 : cx.href;
            if (xx) return xx
          }
          const Ox = UH(xx, rx);
          if (Ox.startsWith("data:")) {
            if ("img" === Hx && Kx) {
              let xx = Ox;
              return ((null == hx ? void 0 : hx.type) || void 0 !== (null == hx ? void 0 : hx.quality)) && (xx = function(xx, Hx, Ox, rx) {
                if (1e5 > Hx.length) return Hx;
                if (!xx.complete || 0 === xx.naturalWidth) return Hx;
                if (xx.naturalWidth > 4096 || xx.naturalHeight > 4096) return Hx;
                const Kx = mH.get(Hx);
                if (Kx && Kx.type === Ox && Kx.quality === rx) return Kx.result;
                try {
                  const Kx = document.createElement("canvas");
                  Kx.width = xx.naturalWidth, Kx.height = xx.naturalHeight;
                  const hx = Kx.getContext("2d");
                  if (!hx) return Hx;
                  hx.drawImage(xx, 0, 0);
                  const cx = Kx.toDataURL(Ox || "image/webp", null != rx ? rx : .4),
                    Jx = Hx.length > cx.length ? cx : Hx;
                  if (mH.size >= 10) {
                    const xx = mH.keys().next().value;
                    void 0 !== xx && mH.delete(xx)
                  }
                  return mH.set(Hx, {
                    type: Ox,
                    quality: rx,
                    result: Jx
                  }), Jx
                } catch (xx) {
                  return Hx
                }
              }(Kx, Ox, hx.type, hx.quality)), LH(xx, hx)
            }
            if ("image" === Hx) return LH(Ox, hx)
          }
          return Ox
        }
        if ("xlink:href" === Ox && "#" !== rx[0]) {
          const Ox = UH(xx, rx);
          return "image" === Hx && Ox.startsWith("data:") ? LH(Ox, hx) : Ox
        }
        return "background" !== Ox || "table" !== Hx && "td" !== Hx && "th" !== Hx ? "srcset" === Ox ? function(xx, Hx) {
          if ("" === Hx.trim()) return Hx;
          let Ox = 0;

          function rx(xx) {
            let rx;
            const Kx = xx.exec(Hx.substring(Ox));
            return Kx ? (rx = Kx[0], Ox += rx.length, rx) : ""
          }
          const Kx = [];
          for (; rx(EH), Hx.length > Ox;) {
            let hx = rx(pH);
            if ("," === hx.slice(-1)) hx = UH(xx, hx.substring(0, hx.length - 1)), Kx.push(hx);
            else {
              let rx = "";
              hx = UH(xx, hx);
              let cx = !1;
              for (;;) {
                const xx = Hx.charAt(Ox);
                if ("" === xx) {
                  Kx.push((hx + rx).trim());
                  break
                }
                if (cx) ")" === xx && (cx = !1);
                else {
                  if ("," === xx) {
                    Ox += 1, Kx.push((hx + rx).trim());
                    break
                  }
                  "(" === xx && (cx = !0)
                }
                rx += xx, Ox += 1
              }
            }
          }
          return Kx.join(", ")
        }(xx, rx) : "style" === Ox ? bH(rx, qH(xx)) : "object" === Hx && "data" === Ox ? UH(xx, rx) : rx : UH(xx, rx)
      }

      function wH(xx, Hx, Ox) {
        return ("video" === xx || "audio" === xx) && "autoplay" === aH(Hx)
      }

      function BH(xx) {
        return "string" == typeof xx && aH(xx).split(/\s+/).includes("stylesheet")
      }

      function ZH(xx, Hx, Ox) {
        if (!xx) return !1;
        if (xx.nodeType !== xx.ELEMENT_NODE) return !!Ox && ZH(dx.parentNode(xx), Hx, Ox);
        for (let rx = xx.classList.length; rx--;)
          if (Hx.test(xx.classList[rx])) return !0;
        return !!Ox && ZH(dx.parentNode(xx), Hx, Ox)
      }

      function gH(xx, Hx, Ox, rx) {
        let Kx;
        if (hH(xx)) {
          if (Kx = xx, !dx.childNodes(Kx).length) return !1
        } else {
          if (null === dx.parentElement(xx)) return !1;
          Kx = dx.parentElement(xx)
        }
        try {
          if ("string" == typeof Hx) {
            if (rx) {
              if (Kx.closest(`.${Hx}`)) return !0
            } else if (Kx.classList.contains(Hx)) return !0
          } else if (ZH(Kx, Hx, rx)) return !0;
          if (Ox)
            if (rx) {
              if (Kx.closest(Ox)) return !0
            } else if (Kx.matches(Ox)) return !0
        } catch (xx) {}
        return !1
      }

      function CH(xx, Hx, Ox) {
        const rx = xx.removeEventListener;
        "function" == typeof rx && rx.call(xx, Hx, Ox)
      }
      var kH = new Map;

      function yH(xx, Hx) {
        return Array.from(xx.styleSheets).find((xx => xx.href === Hx))
      }

      function vH(xx) {
        return null == xx ? "" : xx.toLowerCase()
      }
      var xO = !1,
        HO = !1;

      function OO(xx, Hx) {
        const {
          doc: Ox,
          mirror: rx,
          blockClass: Kx,
          blockSelector: hx,
          maskTextClass: cx,
          maskTextSelector: Jx,
          skipChild: tx = !1,
          inlineStylesheet: Sx = !0,
          maskInputOptions: Dx = {},
          maskTextFn: ox,
          maskInputFn: ix,
          maskAllElementAttributes: Ix = !1,
          maskAttributeFn: jx,
          slimDOMOptions: Nx,
          dataURLOptions: Ax = {},
          inlineImages: fx = !1,
          recordCanvas: Tx = !1,
          canvasMaskingConfigured: ax,
          onSerialize: Px,
          onIframeLoad: zx,
          iframeLoadTimeout: Wx = 5e3,
          onIframeListenerRegistered: Yx,
          onStylesheetLoad: Fx,
          stylesheetLoadTimeout: ux = 5e3,
          keepIframeSrcFn: Gx = () => !1,
          newlyAddedElement: bx = !1,
          depth: Mx = 0,
          maxDepth: Qx = 50
        } = Hx;
        let {
          needsMask: mx
        } = Hx, {
          preserveWhiteSpace: sx = !0
        } = Hx;
        if (Mx >= Qx) return HO = !0, xO || (xO = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Qx}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        mx || (mx = gH(xx, cx, Jx, void 0 === mx)), nx > 0 && (px.nodeCount += 1);
        const lx = function(xx, Hx) {
          const {
            doc: Ox,
            mirror: rx,
            blockClass: Kx,
            blockSelector: hx,
            needsMask: cx,
            inlineStylesheet: Jx,
            maskInputOptions: tx = {},
            maskTextFn: Sx,
            maskInputFn: Dx,
            maskAllElementAttributes: ox = !1,
            maskAttributeFn: ix,
            dataURLOptions: Ix = {},
            inlineImages: jx,
            recordCanvas: Nx,
            canvasMaskingConfigured: Ax,
            keepIframeSrcFn: fx,
            newlyAddedElement: Tx = !1
          } = Hx, ax = function(xx, Hx) {
            if (!Hx.hasNode(xx)) return;
            const Ox = Hx.getId(xx);
            return 1 === Ox ? void 0 : Ox
          }(Ox, rx);
          switch (xx.nodeType) {
            case xx.DOCUMENT_NODE:
              return "CSS1Compat" !== xx.compatMode ? {
                type: Xx.Document,
                childNodes: [],
                compatMode: xx.compatMode
              } : {
                type: Xx.Document,
                childNodes: []
              };
            case xx.DOCUMENT_TYPE_NODE:
              return {
                type: Xx.DocumentType, name: xx.name, publicId: xx.publicId, systemId: xx.systemId, rootId: ax
              };
            case xx.ELEMENT_NODE:
              return function(xx, Hx) {
                const {
                  doc: Ox,
                  blockClass: rx,
                  blockSelector: Kx,
                  inlineStylesheet: hx,
                  maskInputOptions: cx = {},
                  maskInputFn: Jx,
                  maskAllElementAttributes: tx = !1,
                  maskAttributeFn: Sx,
                  dataURLOptions: Dx = {},
                  inlineImages: ox,
                  recordCanvas: ix,
                  canvasMaskingConfigured: Ix,
                  keepIframeSrcFn: jx,
                  newlyAddedElement: Nx = !1,
                  rootId: Ax
                } = Hx, fx = function(xx, Hx, Ox) {
                  try {
                    if ("string" == typeof Hx) {
                      if (xx.classList.contains(Hx)) return !0
                    } else
                      for (let Ox = xx.classList.length; Ox--;)
                        if (Hx.test(xx.classList[Ox])) return !0;
                    if (Ox) return xx.matches(Ox)
                  } catch (xx) {}
                  return !1
                }(xx, rx, Kx), Tx = function(xx) {
                  if (xx instanceof HTMLFormElement) return "form";
                  const Hx = aH(xx.tagName);
                  return nH.test(Hx) ? "div" : Hx
                }(xx), ax = new Set;
                let Px = {};
                const zx = xx.attributes.length;
                for (let Xx = 0; zx > Xx; Xx++) {
                  const Hx = xx.attributes[Xx];
                  wH(Tx, Hx.name) || (Px[Hx.name] = VH(Ox, Tx, aH(Hx.name), Hx.value, xx, Dx))
                }
                if ("link" === Tx && hx && !fx && BH(Px.rel)) {
                  let Hx = xx.sheet;
                  if (!Hx) {
                    const rx = function(xx) {
                      return xx.href
                    }(xx);
                    rx && (Hx = yH(Ox, rx), !Hx && rx.includes(".css")) && (Hx = yH(Ox, window.location.origin + "/" + rx.replace(window.location.href, "")))
                  }
                  let rx = null;
                  Hx && (vx(Hx) ? nx > 0 && (Ux.push(xx), qx += 1) : rx = oH(Hx)), rx && (delete Px.rel, delete Px.href, Px._cssText = rx)
                }
                var Wx;
                if ("style" === Tx && xx.sheet && !(xx.innerText || dx.textContent(xx) || "").trim().length) {
                  const Hx = kx((() => oH(xx.sheet)));
                  Hx && (Px._cssText = Hx)
                }
                if ("input" === Tx || "textarea" === Tx || "select" === Tx) {
                  const Hx = xx.value,
                    Ox = xx.checked;
                  "radio" !== Px.type && "checkbox" !== Px.type && "submit" !== Px.type && "button" !== Px.type && Hx ? Px.value = TH({
                    element: xx,
                    type: YH(xx),
                    tagName: Tx,
                    value: Hx,
                    maskInputOptions: cx,
                    maskInputFn: Jx
                  }) : Ox && (Px.checked = Ox)
                }
                if ("option" === Tx && (xx.selected && !cx.select ? Px.selected = !0 : delete Px.selected), "dialog" === Tx && xx.open) {
                  try {
                    Px.rr_open_mode = xx.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (xx) {
                    Px.rr_open_mode = "modal", Px.ph_rr_could_not_detect_modal = !0
                  }
                  ax.add("rr_open_mode")
                }
                if ("canvas" === Tx && ix && !(null == Ix ? void 0 : Ix())) try {
                  if ("2d" === xx.__context)(function(xx) {
                    const Hx = xx.getContext("2d");
                    if (!Hx) return !0;
                    for (let Ox = 0; xx.width > Ox; Ox += 50)
                      for (let rx = 0; xx.height > rx; rx += 50) {
                        const Kx = Hx.getImageData,
                          hx = WH in Kx ? Kx[WH] : Kx;
                        let cx;
                        try {
                          cx = hx.call(Hx, Ox, rx, Math.min(50, xx.width - Ox), Math.min(50, xx.height - rx))
                        } catch (xx) {
                          return !1
                        }
                        if (new Uint32Array(cx.data.buffer).some((xx => 0 !== xx))) return !1
                      }
                    return !0
                  })(xx) || (Px.rr_dataURL = xx.toDataURL(Dx.type, Dx.quality));
                  else if (!("__context" in xx)) {
                    const Hx = xx.toDataURL(Dx.type, Dx.quality),
                      rx = Ox.createElement("canvas");
                    rx.width = xx.width, rx.height = xx.height, Hx !== rx.toDataURL(Dx.type, Dx.quality) && (Px.rr_dataURL = Hx)
                  }
                } catch (xx) {
                  "SecurityError" === (null == (Wx = xx) ? void 0 : Wx.name) ? eH || (eH = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Wx)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Wx)
                }
                let Yx, Fx = !1;
                if ("img" === Tx && ox) {
                  MH || (MH = Ox.createElement("canvas"), QH = MH.getContext("2d"));
                  const Hx = xx,
                    rx = Hx.currentSrc || Hx.getAttribute("src") || "<unknown-src>",
                    Kx = Hx.crossOrigin,
                    hx = (Hx, Ox) => Fx ? zH({
                      element: xx,
                      name: Hx,
                      value: Ox,
                      maskAllElementAttributes: tx,
                      maskAttributeFn: Sx
                    }) : Ox,
                    cx = () => {
                      CH(Hx, "load", cx);
                      try {
                        MH.width = Hx.naturalWidth, MH.height = Hx.naturalHeight, QH.drawImage(Hx, 0, 0);
                        const xx = MH.toDataURL(Dx.type, Dx.quality);
                        Px.rr_dataURL = hx("rr_dataURL", xx)
                      } catch (xx) {
                        if ("anonymous" !== Hx.crossOrigin) return Hx.crossOrigin = "anonymous", void(Hx.complete && 0 !== Hx.naturalWidth ? cx() : Hx.addEventListener("load", cx));
                        console.warn(`Cannot inline img src=${rx}! Error: ${xx}`)
                      }
                      "anonymous" === Hx.crossOrigin && (Kx ? Px.crossOrigin = hx("crossOrigin", Kx) : Hx.removeAttribute("crossorigin"))
                    };
                  Hx.complete && 0 !== Hx.naturalWidth ? cx() : Hx.addEventListener("load", cx)
                }
                if ("audio" === Tx || "video" === Tx) {
                  const Hx = Px;
                  Hx.rr_mediaState = xx.paused ? "paused" : "played", ax.add("rr_mediaState"), Hx.rr_mediaCurrentTime = xx.currentTime, Hx.rr_mediaPlaybackRate = xx.playbackRate, Hx.rr_mediaMuted = xx.muted, Hx.rr_mediaLoop = xx.loop, Hx.rr_mediaVolume = xx.volume
                }
                if (Nx || (xx.scrollLeft && (Px.rr_scrollLeft = xx.scrollLeft), xx.scrollTop && (Px.rr_scrollTop = xx.scrollTop)), fx) {
                  var ux, Gx, bx;
                  const {
                    width: Hx,
                    height: rx,
                    left: Kx,
                    top: hx
                  } = xx.getBoundingClientRect(), cx = null === (ux = Ox.defaultView) || void 0 === ux ? void 0 : ux.getComputedStyle(xx);
                  Px = {
                    class: Px.class,
                    rr_width: `${Hx}px`,
                    rr_height: `${rx}px`,
                    rr_left: `${Math.floor(Kx+((null===(Gx=Ox.defaultView)||void 0===Gx?void 0:Gx.scrollX)||0))}px`,
                    rr_top: `${Math.floor(hx+((null===(bx=Ox.defaultView)||void 0===bx?void 0:bx.scrollY)||0))}px`
                  }, ax.add("rr_width"), ax.add("rr_height"), ax.add("rr_left"), ax.add("rr_top"), cx && (Px.rr_position = cx.position || "static", ax.add("rr_position"), cx.transform && "none" !== cx.transform && (Px.rr_transform = cx.transform, ax.add("rr_transform")), cx.display && cx.display.startsWith("inline") && (Px.rr_display = cx.display, ax.add("rr_display")))
                }
                if ("iframe" !== Tx || jx(Px.src) || (xx.contentDocument || (Px.rr_src = Px.src), delete Px.src), tx || Sx)
                  for (const [Xx, dx] of Object.entries(Px)) "string" != typeof dx && null !== dx || (Px[Xx] = zH({
                    element: xx,
                    name: Xx,
                    value: dx,
                    maskAllElementAttributes: tx,
                    maskAttributeFn: Sx,
                    isGenerated: ax.has(Xx)
                  }));
                Fx = !0;
                try {
                  customElements.get(Tx) && (Yx = !0)
                } catch (xx) {}
                return {
                  type: Xx.Element,
                  tagName: Tx,
                  attributes: Px,
                  childNodes: [],
                  isSVG: (Mx = xx, Boolean("svg" === Mx.tagName || Mx.ownerSVGElement) || void 0),
                  needBlock: fx,
                  rootId: Ax,
                  isCustom: Yx
                };
                var Mx
              }(xx, {
                doc: Ox,
                blockClass: Kx,
                blockSelector: hx,
                inlineStylesheet: Jx,
                maskInputOptions: tx,
                maskInputFn: Dx,
                maskAllElementAttributes: ox,
                maskAttributeFn: ix,
                dataURLOptions: Ix,
                inlineImages: jx,
                recordCanvas: Nx,
                canvasMaskingConfigured: Ax,
                keepIframeSrcFn: fx,
                newlyAddedElement: Tx,
                rootId: ax
              });
            case xx.TEXT_NODE:
              return function(xx, Hx) {
                const {
                  needsMask: Ox,
                  maskTextFn: rx,
                  rootId: Kx
                } = Hx, hx = dx.parentNode(xx), cx = hx && hx.tagName;
                let Jx = dx.textContent(xx);
                const tx = "STYLE" === cx || void 0,
                  Sx = "SCRIPT" === cx || void 0;
                if (tx && Jx) {
                  try {
                    var Dx;
                    if (xx.nextSibling || xx.previousSibling);
                    else if (vx(hx.sheet));
                    else if (null === (Dx = hx.sheet) || void 0 === Dx ? void 0 : Dx.cssRules) {
                      const xx = oH(hx.sheet);
                      xx && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(xx) && (Jx = xx)
                    }
                  } catch (Hx) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Hx}`, xx)
                  }
                  Jx = bH(Jx, qH(Hx.doc))
                }
                return Sx && (Jx = "SCRIPT_PLACEHOLDER"), !tx && !Sx && Jx && Ox && (Jx = rx ? rx(Jx, dx.parentElement(xx)) : Jx.replace(/[\S]/g, "*")), {
                  type: Xx.Text,
                  textContent: Jx || "",
                  isStyle: tx,
                  rootId: Kx
                }
              }(xx, {
                doc: Ox,
                needsMask: cx,
                maskTextFn: Sx,
                rootId: ax
              });
            case xx.CDATA_SECTION_NODE:
              return {
                type: Xx.CDATA, textContent: "", rootId: ax
              };
            case xx.COMMENT_NODE:
              return {
                type: Xx.Comment, textContent: dx.textContent(xx) || "", rootId: ax
              };
            default:
              return !1
          }
        }(xx, {
          doc: Ox,
          mirror: rx,
          blockClass: Kx,
          blockSelector: hx,
          needsMask: mx,
          inlineStylesheet: Sx,
          maskInputOptions: Dx,
          maskTextFn: ox,
          maskInputFn: ix,
          maskAllElementAttributes: Ix,
          maskAttributeFn: jx,
          dataURLOptions: Ax,
          inlineImages: fx,
          recordCanvas: Tx,
          canvasMaskingConfigured: ax,
          keepIframeSrcFn: Gx,
          newlyAddedElement: bx
        });
        if (!lx) return console.warn(xx, "not serialized"), null;
        let ex;
        ex = rx.hasNode(xx) ? rx.getId(xx) : function(xx, Hx) {
          if (Hx.comment && xx.type === Xx.Comment) return !0;
          if (xx.type === Xx.Element) {
            if (Hx.script && ("script" === xx.tagName || "link" === xx.tagName && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === xx.tagName && "prefetch" === xx.attributes.rel && "string" == typeof xx.attributes.href && "js" === function(xx) {
                var Hx;
                let Ox;
                try {
                  Ox = new URL(xx, window.location.href)
                } catch (xx) {
                  return null
                }
                const rx = Ox.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Hx = null == rx ? void 0 : rx[1]) && void 0 !== Hx ? Hx : null
              }(xx.attributes.href))) return !0;
            if (Hx.headFavicon && ("link" === xx.tagName && "shortcut icon" === xx.attributes.rel || "meta" === xx.tagName && (vH(xx.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === vH(xx.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(vH(xx.attributes.rel))))) return !0;
            if ("meta" === xx.tagName) {
              if (Hx.headMetaDescKeywords && vH(xx.attributes.name).match(/^description|keywords$/)) return !0;
              if (Hx.headMetaSocial && (vH(xx.attributes.property).match(/^(og|twitter|fb):/) || vH(xx.attributes.name).match(/^(og|twitter):/) || "pinterest" === vH(xx.attributes.name))) return !0;
              if (Hx.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(vH(xx.attributes.name))) return !0;
              if (Hx.headMetaHttpEquiv && void 0 !== xx.attributes["http-equiv"]) return !0;
              if (Hx.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(vH(xx.attributes.name)) || vH(xx.attributes.property).match(/^article:/) || vH(xx.attributes.property).match(/^product:/))) return !0;
              if (Hx.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(vH(xx.attributes.name))) return !0
            }
          }
          return !1
        }(lx, Nx) || !sx && lx.type === Xx.Text && !lx.isStyle && !lx.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : lH();
        const Ex = Object.assign(lx, {
          id: ex
        });
        if (rx.add(xx, Ex), -2 === ex) return null;
        Px && Px(xx);
        let Rx = !tx;
        if (Ex.type === Xx.Element) {
          Rx = Rx && !Ex.needBlock, delete Ex.needBlock;
          const Hx = dx.shadowRoot(xx);
          Hx && JH(Hx) && (Ex.isShadowHost = !0)
        }
        if ((Ex.type === Xx.Document || Ex.type === Xx.Element) && Rx) {
          Nx.headWhitespace && Ex.type === Xx.Element && "head" === Ex.tagName && (sx = !1);
          const Hx = {
            doc: Ox,
            mirror: rx,
            blockClass: Kx,
            blockSelector: hx,
            needsMask: mx,
            maskTextClass: cx,
            maskTextSelector: Jx,
            skipChild: tx,
            inlineStylesheet: Sx,
            maskInputOptions: Dx,
            maskTextFn: ox,
            maskInputFn: ix,
            maskAllElementAttributes: Ix,
            maskAttributeFn: jx,
            slimDOMOptions: Nx,
            dataURLOptions: Ax,
            inlineImages: fx,
            recordCanvas: Tx,
            canvasMaskingConfigured: ax,
            preserveWhiteSpace: sx,
            onSerialize: Px,
            onIframeLoad: zx,
            iframeLoadTimeout: Wx,
            onIframeListenerRegistered: Yx,
            onStylesheetLoad: Fx,
            stylesheetLoadTimeout: ux,
            keepIframeSrcFn: Gx,
            depth: Mx + 1,
            maxDepth: Qx
          };
          if (Ex.type === Xx.Element && "textarea" === Ex.tagName && void 0 !== Ex.attributes.value);
          else
            for (const Ox of Array.from(dx.childNodes(xx))) {
              const xx = OO(Ox, Hx);
              xx && Ex.childNodes.push(xx)
            }
          let bx = null;
          if (hH(xx) && (bx = dx.shadowRoot(xx)))
            for (const xx of Array.from(dx.childNodes(bx))) {
              const Ox = OO(xx, Hx);
              Ox && (JH(bx) && (Ox.isShadow = !0), Ex.childNodes.push(Ox))
            }
        }
        const Lx = dx.parentNode(xx);
        if (Lx && cH(Lx) && JH(Lx) && (Ex.isShadow = !0), Ex.type === Xx.Element && "iframe" === Ex.tagName) {
          const Hx = function(xx, Hx, Ox) {
            const rx = () => {},
              Kx = xx.contentWindow;
            if (!Kx) return rx;
            let hx;
            try {
              hx = Kx.document.readyState
            } catch (xx) {
              return rx
            }
            const cx = () => Hx();
            if ("complete" !== hx) {
              let rx = !1,
                Kx = null;
              const hx = () => {
                  rx || (rx = !0, null !== Kx && (clearTimeout(Kx), Kx = null), CH(xx, "load", Jx), xx.addEventListener("load", cx), Hx())
                },
                Jx = () => hx();
              return Kx = setTimeout(hx, Ox), xx.addEventListener("load", Jx), () => {
                null !== Kx && (clearTimeout(Kx), Kx = null), rx ? CH(xx, "load", cx) : (rx = !0, CH(xx, "load", Jx))
              }
            }
            const Jx = "about:blank";
            let tx;
            try {
              tx = Kx.location.href
            } catch (xx) {
              return rx
            }
            if (tx !== Jx || xx.src === Jx || "" === xx.src) {
              const Ox = setTimeout(Hx, 0);
              return xx.addEventListener("load", cx), () => {
                clearTimeout(Ox), CH(xx, "load", cx)
              }
            }
            return xx.addEventListener("load", cx), () => {
              CH(xx, "load", cx)
            }
          }(xx, (() => {
            const Hx = xx.contentDocument;
            if (Hx && zx) {
              const Ox = OO(Hx, {
                doc: Hx,
                mirror: rx,
                blockClass: Kx,
                blockSelector: hx,
                needsMask: mx,
                maskTextClass: cx,
                maskTextSelector: Jx,
                skipChild: !1,
                inlineStylesheet: Sx,
                maskInputOptions: Dx,
                maskTextFn: ox,
                maskInputFn: ix,
                maskAllElementAttributes: Ix,
                maskAttributeFn: jx,
                slimDOMOptions: Nx,
                dataURLOptions: Ax,
                inlineImages: fx,
                recordCanvas: Tx,
                canvasMaskingConfigured: ax,
                preserveWhiteSpace: sx,
                onSerialize: Px,
                onIframeLoad: zx,
                iframeLoadTimeout: Wx,
                onIframeListenerRegistered: Yx,
                onStylesheetLoad: Fx,
                stylesheetLoadTimeout: ux,
                keepIframeSrcFn: Gx,
                depth: Mx + 1,
                maxDepth: Qx
              });
              Ox && zx(xx, Ox)
            }
          }), Wx);
          null == Yx || Yx(xx, Hx)
        }
        return Ex.type === Xx.Element && "link" === Ex.tagName && BH(Ex.attributes.rel) && function(Hx, tx, Xx) {
          if (kH.has(Hx)) return;
          let Yx;
          try {
            Yx = Hx.sheet
          } catch (xx) {
            return
          }
          if (Yx) return;
          const dx = new AbortController;
          let bx = !1;
          const nx = () => {
              if (!bx) {
                bx = !0;
                try {
                  (() => {
                    if (Fx) {
                      const Hx = OO(xx, {
                        doc: Ox,
                        mirror: rx,
                        blockClass: Kx,
                        blockSelector: hx,
                        needsMask: mx,
                        maskTextClass: cx,
                        maskTextSelector: Jx,
                        skipChild: !1,
                        inlineStylesheet: Sx,
                        maskInputOptions: Dx,
                        maskTextFn: ox,
                        maskInputFn: ix,
                        maskAllElementAttributes: Ix,
                        maskAttributeFn: jx,
                        slimDOMOptions: Nx,
                        dataURLOptions: Ax,
                        inlineImages: fx,
                        recordCanvas: Tx,
                        canvasMaskingConfigured: ax,
                        preserveWhiteSpace: sx,
                        onSerialize: Px,
                        onIframeLoad: zx,
                        iframeLoadTimeout: Wx,
                        onStylesheetLoad: Fx,
                        stylesheetLoadTimeout: ux,
                        keepIframeSrcFn: Gx,
                        depth: Mx,
                        maxDepth: Qx
                      });
                      Hx && Fx(xx, Hx)
                    }
                  })()
                } finally {
                  kH.delete(Hx), dx.abort()
                }
              }
            },
            lx = setTimeout(nx, Xx);
          dx.signal.addEventListener("abort", (() => clearTimeout(lx)), {
            once: !0
          }), Hx.addEventListener("load", nx, {
            signal: dx.signal,
            once: !0
          }), kH.set(Hx, dx)
        }(xx, 0, ux), Ex
      }

      function rO(xx) {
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
      var KO = class xx {
        constructor() {
          KH(this, "parentElement", null), KH(this, "parentNode", null), KH(this, "ownerDocument", void 0), KH(this, "firstChild", null), KH(this, "lastChild", null), KH(this, "previousSibling", null), KH(this, "nextSibling", null), KH(this, "ELEMENT_NODE", 1), KH(this, "TEXT_NODE", 3), KH(this, "nodeType", void 0), KH(this, "nodeName", void 0), KH(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const xx = [];
          let Hx = this.firstChild;
          for (; Hx;) xx.push(Hx), Hx = Hx.nextSibling;
          return xx
        }
        contains(Hx) {
          if (!(Hx instanceof xx)) return !1;
          if (Hx.ownerDocument !== this.ownerDocument) return !1;
          if (Hx === this) return !0;
          for (; Hx.parentNode;) {
            if (Hx.parentNode === this) return !0;
            Hx = Hx.parentNode
          }
          return !1
        }
        appendChild(xx) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(xx, Hx) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(xx) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function hO(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const rx = {
          capture: !0,
          passive: !0
        };
        return Ox.addEventListener(xx, Hx, rx), () => cO(Ox, xx, Hx, rx)
      }

      function cO(xx, Hx, Ox, rx) {
        JO((() => {
          const Kx = xx.removeEventListener;
          "function" == typeof Kx && (void 0 !== rx ? Kx.call(xx, Hx, Ox, rx) : Kx.call(xx, Hx, Ox))
        }))
      }

      function JO(xx) {
        try {
          xx()
        } catch (xx) {
          if (!(xx instanceof DOMException && "SecurityError" === xx.name)) throw xx
        }
      }

      function tO(xx) {
        xx.forEach((xx => {
          if ("function" == typeof xx) try {
            xx()
          } catch (xx) {}
        }))
      }
      var SO = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        DO = {
          map: {},
          getId: () => (console.warn(SO), -1),
          qKx: () => (console.warn(SO), null),
          removeNodeFromMap() {
            console.warn(SO)
          },
          has: () => (console.warn(SO), !1),
          reset() {
            console.warn(SO)
          }
        };

      function oO(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          rx = null,
          Kx = 0;
        return function() {
          for (var hx = arguments.length, cx = new Array(hx), Jx = 0; Jx < hx; Jx++) cx[Jx] = arguments[Jx];
          const tx = Date.now();
          Kx || !1 !== Ox.leading || (Kx = tx);
          const Sx = Hx - (tx - Kx),
            Dx = this;
          0 >= Sx || Sx > Hx ? (rx && (clearTimeout(rx), rx = null), Kx = tx, xx.apply(Dx, cx)) : rx || !1 === Ox.trailing || (rx = setTimeout((() => {
            Kx = !1 === Ox.leading ? 0 : Date.now(), rx = null, xx.apply(Dx, cx)
          }), Sx))
        }
      }

      function iO(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const hx = Kx.Object.getOwnPropertyDescriptor(xx, Hx),
          cx = () => iO(xx, Hx, hx || {}, !0);
        if (rx) return Kx.Object.defineProperty(xx, Hx, Ox), cx;
        const Jx = function(xx) {
          let Hx = "function" == typeof xx.setTimeout ? xx.setTimeout : void 0;
          try {
            var Ox, rx;
            const Kx = null === (Ox = xx.Zone) || void 0 === Ox || null === (rx = Ox.__symbol__) || void 0 === rx ? void 0 : rx.call(Ox, "setTimeout"),
              hx = Kx ? xx[Kx] : void 0;
            "function" == typeof hx && (Hx = hx)
          } catch (xx) {}
          if (!Hx) return () => {};
          const Kx = Hx;
          return Hx => {
            try {
              Kx.call(xx, Hx, 0)
            } catch (xx) {}
          }
        }(Kx);
        return Kx.Object.defineProperty(xx, Hx, {
          set(xx) {
            if (Jx((() => {
                try {
                  Ox.set.call(this, xx)
                } catch (xx) {}
              })), hx && hx.set) {
              if (hx.get) try {
                hx.get.call(this)
              } catch (xx) {
                return
              }
              hx.set.call(this, xx)
            }
          }
        }), cx
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (DO = new Proxy(DO, {
        get: (xx, Hx, Ox) => ("map" === Hx && console.warn(SO), Reflect.get(xx, Hx, Ox))
      }));
      var XO = Date.now;

      function IO(xx) {
        var Hx, Ox, rx, Kx;
        const hx = xx.document;
        return {
          left: hx.scrollingElement ? hx.scrollingElement.scrollLeft : void 0 !== xx.pageXOffset ? xx.pageXOffset : hx.documentElement.scrollLeft || (null == hx ? void 0 : hx.body) && (null === (Hx = dx.parentElement(hx.body)) || void 0 === Hx ? void 0 : Hx.scrollLeft) || (null == hx || null === (Ox = hx.body) || void 0 === Ox ? void 0 : Ox.scrollLeft) || 0,
          top: hx.scrollingElement ? hx.scrollingElement.scrollTop : void 0 !== xx.pageYOffset ? xx.pageYOffset : (null == hx ? void 0 : hx.documentElement.scrollTop) || (null == hx ? void 0 : hx.body) && (null === (rx = dx.parentElement(hx.body)) || void 0 === rx ? void 0 : rx.scrollTop) || (null == hx || null === (Kx = hx.body) || void 0 === Kx ? void 0 : Kx.scrollTop) || 0
        }
      }

      function jO() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function NO() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function AO(xx) {
        return xx ? xx.nodeType === xx.ELEMENT_NODE ? xx : dx.parentElement(xx) : null
      }

      function fO(xx, Hx, Ox, rx) {
        if (!xx) return !1;
        const Kx = AO(xx);
        if (!Kx) return !1;
        try {
          if ("string" == typeof Hx) {
            if (Kx.classList.contains(Hx)) return !0;
            if (rx && null !== Kx.closest("." + Hx)) return !0
          } else if (ZH(Kx, Hx, rx)) return !0
        } catch (xx) {}
        if (Ox) {
          if (Kx.matches(Ox)) return !0;
          if (rx && null !== Kx.closest(Ox)) return !0
        }
        return !1
      }

      function TO(xx, Hx, Ox) {
        return !("TITLE" !== xx.tagName || !Ox.headTitleMutations) || -2 === Hx.getId(xx)
      }

      function aO(xx, Hx) {
        if (cH(xx)) return !1;
        const Ox = Hx.getId(xx);
        if (!Hx.has(Ox)) return !0;
        const rx = dx.parentNode(xx);
        return (!rx || rx.nodeType !== xx.DOCUMENT_NODE) && (!rx || aO(rx, Hx))
      }

      function PO(xx) {
        return Boolean(xx.changedTouches)
      }

      function zO(xx, Hx) {
        return Boolean("IFRAME" === xx.nodeName && Hx.getMeta(xx))
      }

      function WO(xx, Hx) {
        return Boolean("LINK" === xx.nodeName && xx.nodeType === xx.ELEMENT_NODE && xx.getAttribute && "stylesheet" === xx.getAttribute("rel") && Hx.getMeta(xx))
      }

      function YO(xx) {
        return !!xx && (xx instanceof KO && "shadowRoot" in xx ? Boolean(xx.shadowRoot) : Boolean(dx.shadowRoot(xx)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (XO = () => (new Date).getTime());
      var FO = class {
        constructor() {
          KH(this, "id", 1), KH(this, "styleIDMap", new WeakMap), KH(this, "idStyleMap", new Map)
        }
        getId(xx) {
          var Hx;
          return null !== (Hx = this.styleIDMap.get(xx)) && void 0 !== Hx ? Hx : -1
        }
        has(xx) {
          return this.styleIDMap.has(xx)
        }
        add(xx, Hx) {
          if (this.has(xx)) return this.getId(xx);
          let Ox;
          return Ox = void 0 === Hx ? this.id++ : Hx, this.styleIDMap.set(xx, Ox), this.idStyleMap.set(Ox, xx), Ox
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

      function uO(xx) {
        var Hx;
        let Ox = null;
        return "getRootNode" in xx && (null === (Hx = dx.getRootNode(xx)) || void 0 === Hx ? void 0 : Hx.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && dx.host(dx.getRootNode(xx)) && (Ox = dx.host(dx.getRootNode(xx))), Ox
      }

      function dO(xx) {
        const Hx = xx.ownerDocument;
        if (!Hx) return !1;
        if (dx.contains(Hx, xx)) return !0;
        const Ox = dx.isConnected(xx);
        return "boolean" == typeof Ox ? Ox : function(xx) {
          const Hx = xx.ownerDocument;
          if (!Hx) return !1;
          const Ox = function(xx) {
            let Hx, Ox = xx;
            for (; Hx = uO(Ox);) Ox = Hx;
            return Ox
          }(xx);
          return dx.contains(Hx, Ox)
        }(xx)
      }

      function GO(xx) {
        return "__ln" in xx
      }
      var bO, MO = class {
          constructor() {
            KH(this, "length", 0), KH(this, "head", null), KH(this, "tail", null)
          }
          get(xx) {
            if (xx >= this.length) throw new Error("Position outside of list range");
            let Hx = this.head;
            for (let Ox = 0; xx > Ox; Ox++) Hx = (null == Hx ? void 0 : Hx.next) || null;
            return Hx
          }
          addNode(xx) {
            const Hx = {
              value: xx,
              previous: null,
              next: null
            };
            if (xx.__ln = Hx, xx.previousSibling && GO(xx.previousSibling)) {
              const Ox = xx.previousSibling.__ln.next;
              Hx.next = Ox, Hx.previous = xx.previousSibling.__ln, xx.previousSibling.__ln.next = Hx, Ox && (Ox.previous = Hx)
            } else if (xx.nextSibling && GO(xx.nextSibling) && xx.nextSibling.__ln.previous) {
              const Ox = xx.nextSibling.__ln.previous;
              Hx.previous = Ox, Hx.next = xx.nextSibling.__ln, xx.nextSibling.__ln.previous = Hx, Ox && (Ox.next = Hx)
            } else this.head && (this.head.previous = Hx), Hx.next = this.head, this.head = Hx;
            null === Hx.next && (this.tail = Hx), this.length++
          }
          removeNode(xx) {
            const Hx = xx.__ln;
            this.head && (Hx.previous ? (Hx.previous.next = Hx.next, Hx.next ? Hx.next.previous = Hx.previous : this.tail = Hx.previous) : (this.head = Hx.next, this.head ? this.head.previous = null : this.tail = null), xx.__ln && delete xx.__ln, this.length--)
          }
        },
        QO = (xx, Hx) => `${xx}@${Hx}`,
        mO = class {
          constructor() {
            KH(this, "frozen", !1), KH(this, "locked", !1), KH(this, "texts", []), KH(this, "attributes", []), KH(this, "attributeMap", new WeakMap), KH(this, "generatedAttributes", new WeakMap), KH(this, "removes", []), KH(this, "mapRemoves", new Set), KH(this, "movedMap", {}), KH(this, "addedSet", new Set), KH(this, "movedSet", new Set), KH(this, "droppedSet", new Set), KH(this, "removesSubTreeCache", new Set), KH(this, "mutationCb", void 0), KH(this, "blockClass", void 0), KH(this, "blockSelector", void 0), KH(this, "maskTextClass", void 0), KH(this, "maskTextSelector", void 0), KH(this, "inlineStylesheet", void 0), KH(this, "maskInputOptions", void 0), KH(this, "maskTextFn", void 0), KH(this, "maskInputFn", void 0), KH(this, "maskAllElementAttributes", void 0), KH(this, "maskAttributeFn", void 0), KH(this, "keepIframeSrcFn", void 0), KH(this, "recordCanvas", void 0), KH(this, "canvasMaskingConfigured", void 0), KH(this, "inlineImages", void 0), KH(this, "slimDOMOptions", void 0), KH(this, "dataURLOptions", void 0), KH(this, "doc", void 0), KH(this, "mirror", void 0), KH(this, "iframeManager", void 0), KH(this, "stylesheetManager", void 0), KH(this, "shadowDomManager", void 0), KH(this, "canvasManager", void 0), KH(this, "processedNodeManager", void 0), KH(this, "unattachedDoc", void 0), KH(this, "canvasManagerReleased", !1), KH(this, "processMutations", (xx => {
              xx.forEach(this.processMutation), this.emit()
            })), KH(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const xx = Gx(),
                Hx = mx();
              try {
                this.processBufferedMutations()
              } finally {
                Ox = Gx() - xx, rx = Hx, nx > 0 || sx(Ox, null != rx ? rx : bx) || Ox > Vx.slowestBatchMs && (Vx.slowestBatchMs = Ox)
              }
              var Ox, rx
            })), KH(this, "processBufferedMutations", (() => {
              const xx = [],
                Hx = new Set,
                Ox = new MO,
                rx = xx => {
                  let Hx = xx,
                    Ox = -2;
                  for (; - 2 === Ox;) Hx = Hx && Hx.nextSibling, Ox = Hx && this.mirror.getId(Hx);
                  return Ox
                };
              let Kx;
              const hx = hx => {
                var cx;
                const Jx = dx.parentNode(hx);
                if (!Jx || !dO(hx) || "TEXTAREA" === Jx.tagName) return;
                if (this.isBlockedAtEmission(Jx)) return;
                const tx = cH(Jx) ? this.mirror.getId(uO(hx)) : this.mirror.getId(Jx),
                  Sx = rx(hx);
                if (-1 === tx || -1 === Sx) return Ox.addNode(hx);
                null !== (cx = Kx) && void 0 !== cx || (Kx = {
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
                    zO(xx, this.mirror) && this.iframeManager.addIframe(xx), WO(xx, this.mirror) && this.stylesheetManager.trackLinkElement(xx), YO(xx) && !fO(xx, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(dx.shadowRoot(xx), this.doc)
                  },
                  onIframeLoad: (xx, Hx) => {
                    this.iframeManager.attachIframe(xx, Hx), this.shadowDomManager.observeAttachShadow(xx)
                  },
                  onIframeListenerRegistered: (xx, Hx) => {
                    this.iframeManager.registerLoadListenerDisposer(xx, Hx)
                  },
                  onStylesheetLoad: (xx, Hx) => {
                    this.stylesheetManager.attachLinkElement(xx, Hx)
                  }
                });
                const Dx = OO(hx, Kx);
                Dx && (xx.push({
                  parentId: tx,
                  nextId: Sx,
                  node: Dx
                }), Hx.add(Dx.id))
              };
              for (const tx of this.mapRemoves) this.mapRemoves.delete(tx), this.mirror.removeNodeFromMap(tx);
              for (const tx of this.movedSet) nO(this.removesSubTreeCache, tx) && !this.movedSet.has(dx.parentNode(tx)) || hx(tx);
              for (const tx of this.addedSet) lO(this.droppedSet, tx) || nO(this.removesSubTreeCache, tx) ? lO(this.movedSet, tx) ? hx(tx) : this.droppedSet.add(tx) : hx(tx);
              let cx = null;
              for (; Ox.length;) {
                let xx = null;
                if (cx) {
                  const Hx = this.mirror.getId(dx.parentNode(cx.value)),
                    Ox = rx(cx.value); - 1 !== Hx && -1 !== Ox && (xx = cx)
                }
                if (!xx) {
                  let Hx = Ox.tail;
                  for (; Hx;) {
                    const Ox = Hx;
                    if (Hx = Hx.previous, Ox) {
                      const Hx = this.mirror.getId(dx.parentNode(Ox.value));
                      if (-1 === rx(Ox.value)) continue;
                      if (-1 !== Hx) {
                        xx = Ox;
                        break
                      } {
                        const Hx = dx.parentNode(Ox.value);
                        if (Hx && Hx.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const rx = dx.host(Hx);
                          if (-1 !== this.mirror.getId(rx)) {
                            xx = Ox;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!xx) {
                  for (; Ox.head;) Ox.removeNode(Ox.head.value);
                  break
                }
                cx = xx.previous, Ox.removeNode(xx.value), hx(xx.value)
              }
              const Jx = {
                texts: this.texts.filter((xx => !this.isBlockedAtEmission(xx.node))).map((xx => {
                  const Hx = xx.node,
                    Ox = dx.parentNode(Hx);
                  return Ox && "TEXTAREA" === Ox.tagName && this.genTextAreaValueMutation(Ox), {
                    id: this.mirror.getId(Hx),
                    value: xx.value
                  }
                })).filter((xx => !Hx.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
                attributes: this.attributes.filter((xx => !this.isBlockedAtEmission(xx.node))).map((xx => {
                  const {
                    attributes: Hx
                  } = xx;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Hx.style) {
                    const Ox = JSON.stringify(xx.styleDiff),
                      rx = JSON.stringify(xx._unchangedStyles);
                    Hx.style.length > Ox.length && (Ox + rx).split("var(").length === Hx.style.split("var(").length && (Hx.style = xx.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [rx, Kx] of Object.entries(Hx))
                      if ("string" == typeof Kx || null === Kx) {
                        var Ox;
                        Hx[rx] = zH({
                          element: xx.node,
                          name: rx,
                          value: Kx,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Ox = this.generatedAttributes.get(xx.node)) || void 0 === Ox ? void 0 : Ox.has(rx)
                        })
                      } return {
                    id: this.mirror.getId(xx.node),
                    attributes: Hx
                  }
                })).filter((xx => !Hx.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
                removes: this.removes,
                adds: xx
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Jx.texts.length || Jx.attributes.length || Jx.removes.length || Jx.adds.length) && this.mutationCb(Jx)
            })), KH(this, "bufferBelongsToIframe", (xx => this.doc === xx.contentDocument)), KH(this, "genTextAreaValueMutation", (xx => {
              let Hx = this.attributeMap.get(xx);
              Hx || (Hx = {
                node: xx,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Hx), this.attributeMap.set(xx, Hx));
              const Ox = Array.from(dx.childNodes(xx), (xx => dx.textContent(xx) || "")).join("");
              Hx.attributes.value = TH({
                element: xx,
                maskInputOptions: this.maskInputOptions,
                tagName: xx.tagName,
                type: YH(xx),
                value: Ox,
                maskInputFn: this.maskInputFn
              })
            })), KH(this, "processMutation", (xx => {
              if (!TO(xx.target, this.mirror, this.slimDOMOptions)) switch (xx.type) {
                case "characterData": {
                  const Hx = dx.textContent(xx.target);
                  fO(xx.target, this.blockClass, this.blockSelector, !1) || Hx === xx.oldValue || this.texts.push({
                    value: gH(xx.target, this.maskTextClass, this.maskTextSelector, !0) && Hx ? this.maskTextFn ? this.maskTextFn(Hx, AO(xx.target)) : Hx.replace(/[\S]/g, "*") : Hx,
                    node: xx.target
                  });
                  break
                }
                case "attributes": {
                  var Hx;
                  const rx = xx.target,
                    Kx = aH(rx.tagName),
                    hx = xx.attributeName,
                    cx = null !== (Hx = xx.attributeNamespace) && void 0 !== Hx ? Hx : null;
                  let Jx = function(xx, Hx, Ox) {
                      if (!Ox) return Hx;
                      const rx = xx.getAttributeNodeNS(Ox, Hx);
                      if (rx) return rx.name;
                      if ("http://www.w3.org/1999/xlink" === Ox) return `xlink:${Hx}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Ox) return `xml:${Hx}`;
                      if ("http://www.w3.org/2000/xmlns/" === Ox) return "xmlns" === Hx ? Hx : `xmlns:${Hx}`;
                      const Kx = xx.lookupPrefix(Ox);
                      return Kx ? `${Kx}:${Hx}` : Hx
                    }(rx, hx, cx),
                    tx = cx ? rx.getAttributeNS(cx, hx) : xx.target.getAttribute(hx);
                  if ("value" === Jx) {
                    const xx = rx,
                      Hx = YH(xx);
                    tx = TH({
                      element: xx,
                      maskInputOptions: this.maskInputOptions,
                      tagName: rx.tagName,
                      type: Hx,
                      value: tx,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (fO(xx.target, this.blockClass, this.blockSelector, !1) || tx === xx.oldValue) return;
                  let Sx = this.attributeMap.get(xx.target);
                  const Dx = "iframe" === Kx && "src" === Jx;
                  if (Dx && !this.keepIframeSrcFn(tx) && rx.contentDocument) return;
                  if ("type" === Jx && "input" === Kx && "password" === (xx.oldValue || "").toLowerCase() && rx.setAttribute("data-rr-is-password", "true"), !wH(Kx, Jx)) {
                    var Ox;
                    Sx || (Sx = {
                      node: xx.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Sx), this.attributeMap.set(xx.target, Sx));
                    const Hx = VH(this.doc, Kx, aH(Jx), tx, rx, this.dataURLOptions);
                    if (Dx && !this.keepIframeSrcFn(tx) && (Jx = "rr_src"), Sx.attributes[Jx] = Hx, null === (Ox = this.generatedAttributes.get(xx.target)) || void 0 === Ox || Ox.delete(Jx), "style" === Jx) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (xx) {
                        this.unattachedDoc = this.doc
                      }
                      const Hx = this.unattachedDoc.createElement("span"),
                        Ox = rx.style;
                      xx.oldValue && (Hx.style.cssText = xx.oldValue);
                      for (const xx of Array.from(Ox)) {
                        const rx = Ox.getPropertyValue(xx),
                          Kx = Ox.getPropertyPriority(xx);
                        rx !== Hx.style.getPropertyValue(xx) || Kx !== Hx.style.getPropertyPriority(xx) ? Sx.styleDiff[xx] = "" === Kx ? rx : [rx, Kx] : Sx._unchangedStyles[xx] = [rx, Kx]
                      }
                      for (const xx of Array.from(Hx.style)) "" === Ox.getPropertyValue(xx) && (Sx.styleDiff[xx] = !1)
                    } else if ("open" === Jx && "dialog" === Kx) {
                      Sx.attributes.rr_open_mode = rx.matches("dialog:modal") ? "modal" : "non-modal";
                      let Hx = this.generatedAttributes.get(xx.target);
                      Hx || (Hx = new Set, this.generatedAttributes.set(xx.target, Hx)), Hx.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (fO(xx.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === xx.target.tagName) return void this.genTextAreaValueMutation(xx.target);
                  xx.addedNodes.forEach((Hx => this.genAdds(Hx, xx.target))), xx.removedNodes.forEach((Hx => {
                    const Ox = this.mirror.getId(Hx),
                      rx = cH(xx.target) ? this.mirror.getId(dx.host(xx.target)) : this.mirror.getId(xx.target);
                    fO(xx.target, this.blockClass, this.blockSelector, !1) || TO(Hx, this.mirror, this.slimDOMOptions) || ! function(xx, Hx) {
                      return -1 !== Hx.getId(xx)
                    }(Hx, this.mirror) || (this.addedSet.has(Hx) ? (sO(this.addedSet, Hx), this.droppedSet.add(Hx)) : this.addedSet.has(xx.target) && -1 === Ox || aO(xx.target, this.mirror) || (this.movedSet.has(Hx) && this.movedMap[QO(Ox, rx)] ? sO(this.movedSet, Hx) : (this.removes.push({
                      parentId: rx,
                      id: Ox,
                      isShadow: !(!cH(xx.target) || !JH(xx.target)) || void 0
                    }), function(xx, Hx) {
                      const Ox = [xx];
                      for (; Ox.length;) {
                        const xx = Ox.pop();
                        Hx.has(xx) || (Hx.add(xx), dx.childNodes(xx).forEach((xx => Ox.push(xx))))
                      }
                    }(Hx, this.removesSubTreeCache))), this.mapRemoves.add(Hx))
                  }))
              }
            })), KH(this, "genAdds", ((xx, Hx) => {
              if (!this.processedNodeManager.inOtherBuffer(xx, this)) {
                if (this.addedSet.has(xx)) return this.addedSet.delete(xx), void this.addedSet.add(xx);
                if (!this.movedSet.has(xx)) {
                  if (this.mirror.hasNode(xx)) {
                    if (TO(xx, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(xx);
                    let Ox = null;
                    Hx && this.mirror.hasNode(Hx) && (Ox = this.mirror.getId(Hx)), Ox && -1 !== Ox && (this.movedMap[QO(this.mirror.getId(xx), Ox)] = !0)
                  } else this.addedSet.add(xx), this.droppedSet.delete(xx);
                  if (!fO(xx, this.blockClass, this.blockSelector, !1)) {
                    if (xx.nodeType === xx.TEXT_NODE) return;
                    const Hx = dx.childNodes(xx);
                    for (let xx = 0, Ox = Hx.length; Ox > xx; xx++) {
                      const Ox = Hx[xx];
                      Ox && this.genAdds(Ox)
                    }
                    if (YO(xx)) {
                      const Hx = dx.childNodes(dx.shadowRoot(xx));
                      for (let Ox = 0, rx = Hx.length; rx > Ox; Ox++) {
                        const rx = Hx[Ox];
                        rx && (this.processedNodeManager.add(rx, this), this.genAdds(rx, xx))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(xx) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Hx => {
              this[Hx] = xx[Hx]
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
            const Hx = this.blockClass,
              Ox = Hx && "string" != typeof Hx && (Hx.global || Hx.sticky) ? new RegExp(Hx) : null;
            for (; xx;) {
              if (Ox && (Ox.lastIndex = 0), fO(xx, Ox || Hx, this.blockSelector, !0)) return !0;
              const rx = "getRootNode" in xx ? dx.getRootNode(xx) : null;
              xx = (null == rx ? void 0 : rx.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? dx.host(rx) : null
            }
            return !1
          }
        };

      function sO(xx, Hx) {
        const Ox = [Hx];
        for (; Ox.length;) {
          const Hx = Ox.pop();
          if (xx.delete(Hx), Hx.nodeType === Hx.TEXT_NODE) continue;
          const rx = dx.childNodes(Hx);
          for (let xx = 0, Kx = rx.length; Kx > xx; xx++) {
            const Hx = rx[xx];
            Hx && Ox.push(Hx)
          }
        }
      }

      function nO(xx, Hx, Ox) {
        return 0 !== xx.size && function(xx, Hx) {
          const Ox = dx.parentNode(Hx);
          return !!Ox && xx.has(Ox)
        }(xx, Hx)
      }

      function lO(xx, Hx) {
        if (0 === xx.size) return !1;
        let Ox = dx.parentNode(Hx);
        for (; Ox;) {
          if (xx.has(Ox)) return !0;
          Ox = dx.parentNode(Ox)
        }
        return !1
      }
      var eO = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return bO ? function() {
            try {
              return xx(...arguments)
            } catch (xx) {
              if (bO && !0 === bO(xx, Hx)) return;
              throw xx
            }
          } : xx
        },
        pO = [];

      function EO(xx) {
        try {
          if ("composedPath" in xx) {
            const Hx = xx.composedPath();
            if (Hx.length) return Hx[0]
          } else if ("path" in xx && xx.path.length) return xx.path[0]
        } catch (xx) {}
        return xx && xx.target
      }

      function RO(xx, Hx) {
        const Ox = new mO;
        let rx;
        Ox.init(xx);
        try {
          rx = new(Fx())(eO(Ox.processMutations.bind(Ox)));
          const Kx = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return xx.attributeFilter && xx.attributeFilter.length > 0 && (Kx.attributeFilter = xx.attributeFilter), rx.observe(Hx, Kx), pO.push(Ox), {
            observer: rx,
            buffer: Ox
          }
        } catch (xx) {
          try {
            null == rx || rx.disconnect(), Ox.destroy(), Ox.reset()
          } catch (xx) {}
          throw xx
        }
      }

      function UO(xx) {
        let {
          scrollCb: Hx,
          doc: Ox,
          mirror: rx,
          blockClass: Kx,
          blockSelector: hx,
          sampling: cx
        } = xx;
        const Jx = new Map,
          tx = xx => {
            const cx = EO(xx);
            if (!cx || fO(cx, Kx, hx, !0)) return;
            const tx = rx.getId(cx);
            let Sx, Dx;
            if (cx === Ox && Ox.defaultView) {
              const xx = IO(Ox.defaultView);
              Sx = xx.left, Dx = xx.top
            } else Sx = cx.scrollLeft, Dx = cx.scrollTop;
            const ox = `${Sx},${Dx}`;
            Jx.get(tx) !== ox && (Jx.set(tx, ox), Hx({
              id: tx,
              x: Sx,
              y: Dx
            }))
          },
          Sx = [hO("scroll", eO(oO(eO((xx => tx(xx))), cx.scroll || 100)), Ox)];
        return "onscrollend" in Ox && Sx.push(hO("scrollend", eO(tx), Ox)), () => Sx.forEach((xx => xx()))
      }

      function qO(xx, Hx) {
        for (let Ox = pO.length - 1; Ox >= 0; Ox--) {
          const rx = pO[Ox];
          if (!rx) continue;
          let Kx = rx.bufferBelongsToIframe(xx);
          !Kx && Hx && Hx.has(rx.bufferDoc()) && (Kx = !0), Kx && (rx.reset(), pO.splice(Ox, 1))
        }
      }
      var LO = ["INPUT", "TEXTAREA", "SELECT"],
        VO = new WeakMap;

      function wO(xx) {
        return function xx(Hx, Ox) {
          if (kO("CSSGroupingRule") && Hx.parentRule instanceof CSSGroupingRule || kO("CSSMediaRule") && Hx.parentRule instanceof CSSMediaRule || kO("CSSSupportsRule") && Hx.parentRule instanceof CSSSupportsRule || kO("CSSConditionRule") && Hx.parentRule instanceof CSSConditionRule) {
            const rx = Array.from(Hx.parentRule.cssRules).indexOf(Hx);
            return Ox.unshift(rx), xx(Hx.parentRule, Ox)
          }
          if (Hx.parentStyleSheet) {
            const xx = Array.from(Hx.parentStyleSheet.cssRules).indexOf(Hx);
            Ox.unshift(xx)
          }
          return Ox
        }(xx, [])
      }

      function BO(xx, Hx, Ox) {
        let rx, Kx;
        return xx ? (xx.ownerNode ? rx = Hx.getId(xx.ownerNode) : Kx = Ox.getId(xx), {
          styleId: Kx,
          id: rx
        }) : {}
      }

      function ZO(xx, Hx) {
        let {
          mirror: Ox,
          stylesheetManager: rx
        } = xx;
        var Kx, hx;
        let cx = null;
        cx = Ox.getId("#document" === Hx.nodeName ? Hx : dx.host(Hx));
        const Jx = "#document" === Hx.nodeName ? null === (Kx = Hx.defaultView) || void 0 === Kx ? void 0 : Kx.Document : null === (hx = Hx.ownerDocument) || void 0 === hx || null === (hx = hx.defaultView) || void 0 === hx ? void 0 : hx.ShadowRoot,
          tx = (null == Jx ? void 0 : Jx.prototype) ? Object.getOwnPropertyDescriptor(null == Jx ? void 0 : Jx.prototype, "adoptedStyleSheets") : void 0;
        return null !== cx && -1 !== cx && Jx && tx ? (Object.defineProperty(Hx, "adoptedStyleSheets", {
          configurable: tx.configurable,
          enumerable: tx.enumerable,
          get() {
            var xx;
            return null === (xx = tx.get) || void 0 === xx ? void 0 : xx.call(this)
          },
          set(xx) {
            let Hx;
            try {
              var Ox;
              Hx = null === (Ox = tx.set) || void 0 === Ox ? void 0 : Ox.call(this, xx)
            } catch (xx) {
              if (xx && "object" == typeof xx && "NotAllowedError" === xx.name) return;
              throw xx
            }
            if (null !== cx && -1 !== cx) try {
              rx.adoptStyleSheets(xx, cx)
            } catch (xx) {}
            return Hx
          }
        }), eO((() => {
          Object.defineProperty(Hx, "adoptedStyleSheets", {
            configurable: tx.configurable,
            enumerable: tx.enumerable,
            get: tx.get,
            set: tx.set
          })
        }))) : () => {}
      }
      var gO = new Set;

      function CO(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ox = xx.doc.defaultView;
        if (!Ox) return () => {};
        let Kx, hx;
        ! function(xx, Hx) {
          const {
            mutationCb: Ox,
            mousemoveCb: rx,
            mouseInteractionCb: Kx,
            scrollCb: hx,
            viewportResizeCb: cx,
            inputCb: Jx,
            mediaInteractionCb: tx,
            styleSheetRuleCb: Sx,
            styleDeclarationCb: Dx,
            canvasMutationCb: ox,
            fontCb: ix,
            selectionCb: Xx,
            customElementCb: Ix
          } = xx;
          xx.mutationCb = function() {
            Hx.mutation && Hx.mutation(...arguments), Ox(...arguments)
          }, xx.mousemoveCb = function() {
            Hx.mousemove && Hx.mousemove(...arguments), rx(...arguments)
          }, xx.mouseInteractionCb = function() {
            Hx.mouseInteraction && Hx.mouseInteraction(...arguments), Kx(...arguments)
          }, xx.scrollCb = function() {
            Hx.scroll && Hx.scroll(...arguments), hx(...arguments)
          }, xx.viewportResizeCb = function() {
            Hx.viewportResize && Hx.viewportResize(...arguments), cx(...arguments)
          }, xx.inputCb = function() {
            Hx.input && Hx.input(...arguments), Jx(...arguments)
          }, xx.mediaInteractionCb = function() {
            Hx.mediaInteaction && Hx.mediaInteaction(...arguments), tx(...arguments)
          }, xx.styleSheetRuleCb = function() {
            Hx.styleSheetRule && Hx.styleSheetRule(...arguments), Sx(...arguments)
          }, xx.styleDeclarationCb = function() {
            Hx.styleDeclaration && Hx.styleDeclaration(...arguments), Dx(...arguments)
          }, xx.canvasMutationCb = function() {
            Hx.canvasMutation && Hx.canvasMutation(...arguments), ox(...arguments)
          }, xx.fontCb = function() {
            Hx.font && Hx.font(...arguments), ix(...arguments)
          }, xx.selectionCb = function() {
            Hx.selection && Hx.selection(...arguments), Xx(...arguments)
          }, xx.customElementCb = function() {
            Hx.customElement && Hx.customElement(...arguments), Ix(...arguments)
          }
        }(xx, Hx);
        const cx = [],
          Jx = eO((() => {
            try {
              if (hx) try {
                hx.destroy(), hx.reset()
              } finally {
                const xx = pO.indexOf(hx); - 1 !== xx && pO.splice(xx, 1)
              }
              xx.shadowDomManager.resetForDoc(xx.doc), null == Kx || Kx.disconnect()
            } finally {
              tO(cx)
            }
          })),
          ox = (xx, Hx) => {
            const Ox = eO((() => {
              try {
                return Hx()
              } catch (Hx) {
                throw gO.add(xx), Hx
              }
            }))();
            "function" == typeof Ox && cx.push(Ox)
          };
        try {
          if (xx.recordDOM && ox("mutation", (() => {
              const Hx = RO(xx, xx.doc);
              Kx = Hx.observer, hx = Hx.buffer
            })), ox("move", (() => function(xx) {
              let {
                mousemoveCb: Hx,
                sampling: Ox,
                doc: rx,
                mirror: Kx
              } = xx;
              if (!1 === Ox.mousemove) return () => {};
              const hx = "number" == typeof Ox.mousemove ? Ox.mousemove : 50,
                cx = "number" == typeof Ox.mousemoveCallback ? Ox.mousemoveCallback : 500;
              let Jx, Sx = [];
              const Dx = oO(eO((xx => {
                  const Ox = Date.now() - Jx;
                  Hx(Sx.map((xx => (xx.timeOffset -= Ox, xx))), xx), Sx = [], Jx = null
                })), cx),
                ox = eO(oO(eO((xx => {
                  const Hx = EO(xx),
                    {
                      clientX: Ox,
                      clientY: rx
                    } = PO(xx) ? xx.changedTouches[0] : xx;
                  Jx || (Jx = XO()), Sx.push({
                    x: Ox,
                    y: rx,
                    id: Kx.getId(Hx),
                    timeOffset: XO() - Jx
                  }), Dx("undefined" != typeof DragEvent && xx instanceof DragEvent ? tx.Drag : xx instanceof MouseEvent ? tx.MouseMove : tx.TouchMove)
                })), hx, {
                  trailing: !1
                })),
                ix = [hO("mousemove", ox, rx), hO("touchmove", ox, rx), hO("drag", ox, rx)];
              return eO((() => {
                ix.forEach((xx => xx()))
              }))
            }(xx))), ox("mouseInteraction", (() => function(xx) {
              let {
                mouseInteractionCb: Hx,
                doc: Ox,
                mirror: Kx,
                blockClass: hx,
                blockSelector: cx,
                sampling: Jx
              } = xx;
              if (!1 === Jx.mouseInteraction) return () => {};
              const tx = !0 === Jx.mouseInteraction || void 0 === Jx.mouseInteraction ? {} : Jx.mouseInteraction,
                ox = [];
              let ix = null;
              return Object.keys(Sx).filter((xx => Number.isNaN(Number(xx)) && !xx.endsWith("_Departed") && !1 !== tx[xx])).forEach((xx => {
                let Jx = aH(xx);
                const tx = (xx => Ox => {
                  const Jx = EO(Ox);
                  if (fO(Jx, hx, cx, !0)) return;
                  let tx = null,
                    ox = xx;
                  if ("pointerType" in Ox) {
                    switch (Ox.pointerType) {
                      case "mouse":
                        tx = Dx.Mouse;
                        break;
                      case "touch":
                        tx = Dx.Touch;
                        break;
                      case "pen":
                        tx = Dx.Pen
                    }
                    tx === Dx.Touch && (Sx[xx] === Sx.MouseDown ? ox = "TouchStart" : Sx[xx] === Sx.MouseUp && (ox = "TouchEnd"))
                  } else PO(Ox) && (tx = Dx.Touch);
                  null !== tx ? (ix = tx, (ox.startsWith("Touch") && tx === Dx.Touch || ox.startsWith("Mouse") && tx === Dx.Mouse) && (tx = null)) : Sx[xx] === Sx.Click && (tx = ix, ix = null);
                  const Xx = PO(Ox) ? Ox.changedTouches[0] : Ox;
                  if (!Xx) return;
                  const Ix = Kx.getId(Jx),
                    {
                      clientX: jx,
                      clientY: Nx
                    } = Xx;
                  eO(Hx)(rx({
                    type: Sx[ox],
                    id: Ix,
                    x: jx,
                    y: Nx
                  }, null !== tx && {
                    pointerType: tx
                  }))
                })(xx);
                if (window.PointerEvent) switch (Sx[xx]) {
                  case Sx.MouseDown:
                  case Sx.MouseUp:
                    Jx = Jx.replace("mouse", "pointer");
                    break;
                  case Sx.TouchStart:
                  case Sx.TouchEnd:
                    return
                }
                ox.push(hO(Jx, tx, Ox))
              })), eO((() => {
                ox.forEach((xx => xx()))
              }))
            }(xx))), ox("scroll", (() => UO(xx))), ox("viewportResize", (() => function(xx, Hx) {
              let {
                viewportResizeCb: Ox
              } = xx, {
                win: rx
              } = Hx, Kx = -1, hx = -1;
              return hO("resize", eO(oO(eO((() => {
                const xx = jO(),
                  Hx = NO();
                Kx === xx && hx === Hx || (Ox({
                  width: Number(Hx),
                  height: Number(xx)
                }), Kx = xx, hx = Hx)
              })), 200)), rx)
            }(xx, {
              win: Ox
            }))), ox("input", (() => function(xx) {
              let {
                inputCb: Hx,
                doc: Ox,
                mirror: Kx,
                blockClass: hx,
                blockSelector: cx,
                ignoreClass: Jx,
                ignoreSelector: tx,
                maskInputOptions: Sx,
                maskInputFn: Dx,
                sampling: ox,
                userTriggeredOnInput: ix
              } = xx;

              function Xx(xx) {
                let Hx = EO(xx);
                const rx = xx.isTrusted,
                  Kx = Ox.defaultView;
                if (Hx && Kx && !(Hx instanceof Kx.HTMLElement)) return;
                const ox = Hx && Hx.tagName;
                if (Hx && "OPTION" === ox && (Hx = dx.parentElement(Hx)), !Hx || !ox || 0 > LO.indexOf(ox) || fO(Hx, hx, cx, !0)) return;
                if (Hx.classList.contains(Jx) || tx && Hx.matches(tx)) return;
                let Xx = Hx.value,
                  jx = !1;
                const Nx = YH(Hx) || "";
                "radio" === Nx || "checkbox" === Nx ? jx = Hx.checked : (Sx[ox.toLowerCase()] || Sx[Nx]) && (Xx = TH({
                  element: Hx,
                  maskInputOptions: Sx,
                  tagName: ox,
                  type: Nx,
                  value: Xx,
                  maskInputFn: Dx
                })), Ix(Hx, ix ? {
                  text: Xx,
                  isChecked: jx,
                  userTriggered: rx
                } : {
                  text: Xx,
                  isChecked: jx
                });
                const Ax = Hx.name;
                "radio" === Nx && Ax && jx && Ox.querySelectorAll(`input[type="radio"][name="${Ax}"]`).forEach((xx => {
                  if (xx !== Hx) {
                    const Hx = xx.value;
                    Ix(xx, ix ? {
                      text: Hx,
                      isChecked: !jx,
                      userTriggered: !1
                    } : {
                      text: Hx,
                      isChecked: !jx
                    })
                  }
                }))
              }

              function Ix(xx, Ox) {
                const hx = VO.get(xx);
                if (!hx || hx.text !== Ox.text || hx.isChecked !== Ox.isChecked) {
                  VO.set(xx, Ox);
                  const hx = Kx.getId(xx);
                  eO(Hx)(rx(rx({}, Ox), {}, {
                    id: hx
                  }))
                }
              }
              const jx = ("last" === ox.input ? ["change"] : ["input", "change"]).map((xx => hO(xx, eO(Xx), Ox))),
                Nx = Ox.defaultView;
              if (!Nx) return () => {
                jx.forEach((xx => xx()))
              };
              const Ax = Nx.Object.getOwnPropertyDescriptor(Nx.HTMLInputElement.prototype, "value");
              return Ax && Ax.set && jx.push(...[
                [Nx.HTMLInputElement.prototype, "value"],
                [Nx.HTMLInputElement.prototype, "checked"],
                [Nx.HTMLSelectElement.prototype, "value"],
                [Nx.HTMLTextAreaElement.prototype, "value"],
                [Nx.HTMLSelectElement.prototype, "selectedIndex"],
                [Nx.HTMLOptionElement.prototype, "selected"]
              ].map((xx => iO(xx[0], xx[1], {
                set() {
                  eO(Xx)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Nx)))), eO((() => {
                tO(jx)
              }))
            }(xx))), ox("mediaInteraction", (() => function(xx) {
              let {
                mediaInteractionCb: Hx,
                blockClass: Ox,
                blockSelector: rx,
                mirror: Kx,
                sampling: hx,
                doc: cx
              } = xx;
              const Jx = eO((xx => oO(eO((hx => {
                  const cx = EO(hx);
                  if (!cx || fO(cx, Ox, rx, !0)) return;
                  const {
                    currentTime: Jx,
                    volume: tx,
                    muted: Sx,
                    playbackRate: Dx,
                    loop: ox
                  } = cx;
                  Hx({
                    type: xx,
                    id: Kx.getId(cx),
                    currentTime: Jx,
                    volume: tx,
                    muted: Sx,
                    playbackRate: Dx,
                    loop: ox
                  })
                })), hx.media || 500))),
                tx = [hO("play", Jx(ix.Play), cx), hO("pause", Jx(ix.Pause), cx), hO("seeked", Jx(ix.Seeked), cx), hO("volumechange", Jx(ix.VolumeChange), cx), hO("ratechange", Jx(ix.RateChange), cx)];
              return eO((() => {
                tx.forEach((xx => xx()))
              }))
            }(xx))), xx.recordDOM) {
            const Hx = function(xx) {
              const Hx = new Map,
                Ox = new Set;
              let rx = !0;
              const Kx = xx => {
                  if (rx) try {
                    xx()
                  } catch (xx) {}
                },
                hx = xx => {
                  var Ox;
                  const rx = Hx.get(xx);
                  if (rx) {
                    for (; null === (Ox = rx[0]) || void 0 === Ox ? void 0 : Ox.ready;) {
                      const xx = rx.shift();
                      (null == xx ? void 0 : xx.emit) && Kx(xx.emit)
                    }
                    0 === rx.length && Hx.delete(xx)
                  }
                };
              return {
                queueMutation(xx, Ox) {
                  if (!xx) return void Kx(Ox);
                  const rx = Hx.get(xx);
                  rx ? (rx.push({
                    emit: Ox,
                    ready: !0
                  }), hx(xx)) : Kx(Ox)
                },
                queuePendingMutation(cx, Jx, tx) {
                  if (!rx) return () => {};
                  let Sx = Hx.get(cx);
                  Sx || (Sx = [], Hx.set(cx, Sx));
                  const Dx = {
                    emit: Jx,
                    ready: !1
                  };
                  Sx.push(Dx);
                  let ox, ix = !1,
                    Xx = !1;
                  const Ix = () => {
                    ix || Xx || (ix = !0, void 0 !== ox && Ox.delete(ox), Dx.ready = !0, Dx.emit = void 0, hx(cx))
                  };
                  try {
                    ox = xx.setTimeout(Ix, 5e3), ix || Xx ? xx.clearTimeout(ox) : Ox.add(ox)
                  } catch (xx) {
                    Ix()
                  }
                  return Hx => {
                    !Xx && rx && (Xx = !0, void 0 !== ox && (xx.clearTimeout(ox), Ox.delete(ox)), ix ? Hx && Kx(tx) : (Dx.ready = !0, Hx || (Dx.emit = void 0), hx(cx)))
                  }
                },
                reset() {
                  rx = !1, Ox.forEach((Hx => xx.clearTimeout(Hx))), Ox.clear(), Hx.clear()
                }
              }
            }(Ox);
            cx.push(Hx.reset), ox("styleSheet", (() => function(xx, Hx) {
              let {
                styleSheetRuleCb: Ox,
                mirror: rx,
                stylesheetManager: Kx
              } = xx, {
                win: hx,
                mutationQueue: cx
              } = Hx;
              if (!hx.CSSStyleSheet || !hx.CSSStyleSheet.prototype) return () => {};
              const Jx = hx.CSSStyleSheet.prototype.insertRule;
              hx.CSSStyleSheet.prototype.insertRule = new Proxy(Jx, {
                apply: eO(((xx, Hx, hx) => {
                  const [Jx] = hx, tx = xx.apply(Hx, hx);
                  Kx.onCssomSheetMutation(Hx);
                  const {
                    id: Sx,
                    styleId: Dx
                  } = BO(Hx, rx, Kx.styleMirror);
                  return (Sx && -1 !== Sx || Dx && -1 !== Dx) && cx.queueMutation(Hx, (() => Ox({
                    id: Sx,
                    styleId: Dx,
                    adds: [{
                      rule: Jx,
                      index: tx
                    }]
                  }))), tx
                }), "host")
              }), hx.CSSStyleSheet.prototype.addRule = function(xx, Hx) {
                let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return hx.CSSStyleSheet.prototype.insertRule.apply(this, [`${xx} { ${Hx} }`, Ox])
              };
              const tx = hx.CSSStyleSheet.prototype.deleteRule;
              let Sx, Dx;
              hx.CSSStyleSheet.prototype.deleteRule = new Proxy(tx, {
                apply: eO(((xx, Hx, hx) => {
                  const [Jx] = hx, tx = xx.apply(Hx, hx);
                  Kx.onCssomSheetMutation(Hx);
                  const {
                    id: Sx,
                    styleId: Dx
                  } = BO(Hx, rx, Kx.styleMirror);
                  return (Sx && -1 !== Sx || Dx && -1 !== Dx) && cx.queueMutation(Hx, (() => Ox({
                    id: Sx,
                    styleId: Dx,
                    removes: [{
                      index: Jx
                    }]
                  }))), tx
                }), "host")
              }), hx.CSSStyleSheet.prototype.removeRule = function(xx) {
                return hx.CSSStyleSheet.prototype.deleteRule.apply(this, [xx])
              }, hx.CSSStyleSheet.prototype.replace && (Sx = hx.CSSStyleSheet.prototype.replace, hx.CSSStyleSheet.prototype.replace = new Proxy(Sx, {
                apply: eO(((xx, Hx, hx) => {
                  const [Jx] = hx, tx = xx.apply(Hx, hx);
                  try {
                    const xx = null == tx ? void 0 : tx.then;
                    if (Hx.ownerNode || !tx || "function" != typeof xx) return tx;
                    Kx.onCssomSheetMutation(Hx);
                    const {
                      id: hx,
                      styleId: Sx
                    } = BO(Hx, rx, Kx.styleMirror);
                    if (!(hx && -1 !== hx || Sx && -1 !== Sx)) return tx;
                    const Dx = cx.queuePendingMutation(Hx, (() => Ox({
                      id: hx,
                      styleId: Sx,
                      replace: Jx
                    })), (() => {
                      const xx = oH(Hx);
                      null !== xx && Ox({
                        id: hx,
                        styleId: Sx,
                        replace: xx
                      })
                    }));
                    try {
                      xx.call(tx, (() => Dx(!0)), (() => Dx(!1)))
                    } catch (Ox) {
                      Dx(!1)
                    }
                  } catch (Ox) {}
                  return tx
                }), "host")
              })), hx.CSSStyleSheet.prototype.replaceSync && (Dx = hx.CSSStyleSheet.prototype.replaceSync, hx.CSSStyleSheet.prototype.replaceSync = new Proxy(Dx, {
                apply: eO(((xx, Hx, hx) => {
                  const [Jx] = hx, tx = xx.apply(Hx, hx);
                  Kx.onCssomSheetMutation(Hx);
                  const {
                    id: Sx,
                    styleId: Dx
                  } = BO(Hx, rx, Kx.styleMirror);
                  return (Sx && -1 !== Sx || Dx && -1 !== Dx) && cx.queueMutation(Hx, (() => Ox({
                    id: Sx,
                    styleId: Dx,
                    replaceSync: Jx
                  }))), tx
                }), "host")
              }));
              const ox = {};
              yO("CSSGroupingRule") ? ox.CSSGroupingRule = hx.CSSGroupingRule : (yO("CSSMediaRule") && (ox.CSSMediaRule = hx.CSSMediaRule), yO("CSSConditionRule") && (ox.CSSConditionRule = hx.CSSConditionRule), yO("CSSSupportsRule") && (ox.CSSSupportsRule = hx.CSSSupportsRule));
              const ix = {};
              return Object.entries(ox).forEach((xx => {
                let [Hx, hx] = xx;
                ix[Hx] = {
                  insertRule: hx.prototype.insertRule,
                  deleteRule: hx.prototype.deleteRule
                }, hx.prototype.insertRule = new Proxy(ix[Hx].insertRule, {
                  apply: eO(((xx, Hx, hx) => {
                    const [Jx] = hx, tx = xx.apply(Hx, hx);
                    Kx.onCssomSheetMutation(Hx.parentStyleSheet);
                    const {
                      id: Sx,
                      styleId: Dx
                    } = BO(Hx.parentStyleSheet, rx, Kx.styleMirror);
                    if (Hx.parentStyleSheet && (Sx && -1 !== Sx || Dx && -1 !== Dx)) {
                      const xx = [...wO(Hx), tx];
                      cx.queueMutation(Hx.parentStyleSheet, (() => Ox({
                        id: Sx,
                        styleId: Dx,
                        adds: [{
                          rule: Jx,
                          index: xx
                        }]
                      })))
                    }
                    return tx
                  }), "host")
                }), hx.prototype.deleteRule = new Proxy(ix[Hx].deleteRule, {
                  apply: eO(((xx, Hx, hx) => {
                    const [Jx] = hx, tx = xx.apply(Hx, hx);
                    Kx.onCssomSheetMutation(Hx.parentStyleSheet);
                    const {
                      id: Sx,
                      styleId: Dx
                    } = BO(Hx.parentStyleSheet, rx, Kx.styleMirror);
                    if (Hx.parentStyleSheet && (Sx && -1 !== Sx || Dx && -1 !== Dx)) {
                      const xx = [...wO(Hx), Jx];
                      cx.queueMutation(Hx.parentStyleSheet, (() => Ox({
                        id: Sx,
                        styleId: Dx,
                        removes: [{
                          index: xx
                        }]
                      })))
                    }
                    return tx
                  }), "host")
                })
              })), eO((() => {
                hx.CSSStyleSheet.prototype.insertRule = Jx, hx.CSSStyleSheet.prototype.deleteRule = tx, Sx && (hx.CSSStyleSheet.prototype.replace = Sx), Dx && (hx.CSSStyleSheet.prototype.replaceSync = Dx), Object.entries(ox).forEach((xx => {
                  let [Hx, Ox] = xx;
                  Ox.prototype.insertRule = ix[Hx].insertRule, Ox.prototype.deleteRule = ix[Hx].deleteRule
                }))
              }))
            }(xx, {
              win: Ox,
              mutationQueue: Hx
            }))), ox("adoptedStyleSheet", (() => ZO(xx, xx.doc))), ox("styleDeclaration", (() => function(xx, Hx) {
              let {
                styleDeclarationCb: Ox,
                mirror: rx,
                ignoreCSSAttributes: Kx,
                stylesheetManager: hx
              } = xx, {
                win: cx,
                mutationQueue: Jx
              } = Hx;
              const tx = cx.CSSStyleDeclaration.prototype.setProperty;
              cx.CSSStyleDeclaration.prototype.setProperty = new Proxy(tx, {
                apply: eO(((xx, Hx, cx) => {
                  var tx;
                  const [Sx, Dx, ox] = cx, ix = xx.apply(Hx, cx);
                  if (Kx.has(Sx)) return ix;
                  const Xx = null === (tx = Hx.parentRule) || void 0 === tx ? void 0 : tx.parentStyleSheet;
                  hx.onCssomSheetMutation(Xx);
                  const {
                    id: Ix,
                    styleId: jx
                  } = BO(Xx, rx, hx.styleMirror);
                  if (Ix && -1 !== Ix || jx && -1 !== jx) {
                    const xx = wO(Hx.parentRule);
                    Jx.queueMutation(Xx, (() => Ox({
                      id: Ix,
                      styleId: jx,
                      set: {
                        property: Sx,
                        value: Dx,
                        priority: ox
                      },
                      index: xx
                    })))
                  }
                  return ix
                }), "host")
              });
              const Sx = cx.CSSStyleDeclaration.prototype.removeProperty;
              return cx.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Sx, {
                apply: eO(((xx, Hx, cx) => {
                  var tx;
                  const [Sx] = cx, Dx = xx.apply(Hx, cx);
                  if (Kx.has(Sx)) return Dx;
                  const ox = null === (tx = Hx.parentRule) || void 0 === tx ? void 0 : tx.parentStyleSheet;
                  hx.onCssomSheetMutation(ox);
                  const {
                    id: ix,
                    styleId: Xx
                  } = BO(ox, rx, hx.styleMirror);
                  if (ix && -1 !== ix || Xx && -1 !== Xx) {
                    const xx = wO(Hx.parentRule);
                    Jx.queueMutation(ox, (() => Ox({
                      id: ix,
                      styleId: Xx,
                      remove: {
                        property: Sx
                      },
                      index: xx
                    })))
                  }
                  return Dx
                }), "host")
              }), eO((() => {
                cx.CSSStyleDeclaration.prototype.setProperty = tx, cx.CSSStyleDeclaration.prototype.removeProperty = Sx
              }))
            }(xx, {
              win: Ox,
              mutationQueue: Hx
            }))), xx.collectFonts && ox("font", (() => function(xx) {
              let {
                fontCb: Hx,
                doc: Ox
              } = xx;
              const rx = Ox.defaultView;
              if (!rx) return () => {};
              const Kx = [],
                hx = new WeakMap,
                cx = rx.FontFace;
              rx.FontFace = function(xx, Hx, Ox) {
                const rx = new cx(xx, Hx, Ox);
                return hx.set(rx, {
                  family: xx,
                  buffer: "string" != typeof Hx,
                  descriptors: Ox,
                  fontSource: "string" == typeof Hx ? Hx : JSON.stringify(Array.from(new Uint8Array(Hx)))
                }), rx
              };
              const Jx = ux(Ox.fonts, "add", (function(xx) {
                return function(Ox) {
                  return setTimeout(eO((() => {
                    const xx = hx.get(Ox);
                    xx && (Hx(xx), hx.delete(Ox))
                  })), 0), xx.apply(this, [Ox])
                }
              }));
              return Kx.push((() => {
                rx.FontFace = cx
              })), Kx.push(Jx), eO((() => {
                Kx.forEach((xx => xx()))
              }))
            }(xx)))
          }
          ox("selection", (() => function(xx) {
            const {
              doc: Hx,
              mirror: Ox,
              blockClass: rx,
              blockSelector: Kx,
              selectionCb: hx
            } = xx;
            let cx = !0;
            const Jx = eO((() => {
              const xx = Hx.getSelection();
              if (!xx || cx && (null == xx ? void 0 : xx.isCollapsed)) return;
              cx = xx.isCollapsed || !1;
              const Jx = [],
                tx = xx.rangeCount || 0;
              for (let Hx = 0; tx > Hx; Hx++) {
                const {
                  startContainer: hx,
                  startOffset: cx,
                  endContainer: tx,
                  endOffset: Sx
                } = xx.getRangeAt(Hx);
                fO(hx, rx, Kx, !0) || fO(tx, rx, Kx, !0) || Jx.push({
                  start: Ox.getId(hx),
                  startOffset: cx,
                  end: Ox.getId(tx),
                  endOffset: Sx
                })
              }
              hx({
                bN: Jx
              })
            }));
            return Jx(), hO("selectionchange", Jx)
          }(xx))), ox("customElement", (() => function(xx) {
            let {
              doc: Hx,
              customElementCb: Ox
            } = xx;
            const rx = Hx.defaultView;
            return rx && rx.customElements ? ux(rx.customElements, "define", (function(xx) {
              return function(Hx, rx, Kx) {
                try {
                  Ox({
                    define: {
                      name: Hx
                    }
                  })
                } catch (xx) {
                  console.warn(`Custom element callback failed for ${Hx}`)
                }
                return xx.apply(this, [Hx, rx, Kx])
              }
            })) : () => {}
          }(xx)));
          for (const Hx of xx.plugins) ox(`plugin:${Hx.name}`, (() => Hx.observer(Hx.callback, Ox, Hx.options)))
        } catch (xx) {
          try {
            Jx()
          } catch (xx) {}
          throw xx
        }
        return Jx
      }

      function kO(xx) {
        return void 0 !== window[xx]
      }

      function yO(xx) {
        return Boolean(void 0 !== window[xx] && window[xx].prototype && "insertRule" in window[xx].prototype && "deleteRule" in window[xx].prototype)
      }
      var vO = class {
          constructor(xx) {
            KH(this, "generateIdFn", void 0), KH(this, "iframeRemoteIdToLocalIdMap", new WeakMap), KH(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = xx
          }
          getId(xx, Hx, Ox, rx) {
            if (0 > Hx) return Hx;
            const Kx = Ox || this.getRemoteIdToLocalIdMap(xx),
              hx = rx || this.getLocalIdToRemoteIdMap(xx);
            let cx = Kx.get(Hx);
            return void 0 === cx && (cx = this.generateIdFn(), Kx.set(Hx, cx), hx.set(cx, Hx)), cx
          }
          getIds(xx, Hx) {
            const Ox = this.getRemoteIdToLocalIdMap(xx),
              rx = this.getLocalIdToRemoteIdMap(xx);
            return Hx.map((Hx => this.getId(xx, Hx, Ox, rx)))
          }
          getRemoteId(xx, Hx, Ox) {
            var rx;
            return "number" != typeof Hx || 0 > Hx ? Hx : null !== (rx = (Ox || this.getLocalIdToRemoteIdMap(xx)).get(Hx)) && void 0 !== rx ? rx : -1
          }
          getRemoteIds(xx, Hx) {
            const Ox = this.getLocalIdToRemoteIdMap(xx);
            return Hx.map((Hx => this.getRemoteId(xx, Hx, Ox)))
          }
          reset(xx) {
            if (!xx) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(xx), this.iframeLocalIdToRemoteIdMap.delete(xx)
          }
          getRemoteIdToLocalIdMap(xx) {
            let Hx = this.iframeRemoteIdToLocalIdMap.get(xx);
            return Hx || (Hx = new Map, this.iframeRemoteIdToLocalIdMap.set(xx, Hx)), Hx
          }
          getLocalIdToRemoteIdMap(xx) {
            let Hx = this.iframeLocalIdToRemoteIdMap.get(xx);
            return Hx || (Hx = new Map, this.iframeLocalIdToRemoteIdMap.set(xx, Hx)), Hx
          }
        },
        xr = class {
          constructor(xx) {
            KH(this, "iframes", new WeakMap), KH(this, "crossOriginIframeMap", new WeakMap), KH(this, "crossOriginIframeMirror", new vO(lH)), KH(this, "crossOriginIframeStyleMirror", void 0), KH(this, "crossOriginIframeRootIdMap", new WeakMap), KH(this, "mirror", void 0), KH(this, "mutationCb", void 0), KH(this, "wrappedEmit", void 0), KH(this, "loadListener", void 0), KH(this, "pageHideListener", void 0), KH(this, "stylesheetManager", void 0), KH(this, "recordCrossOriginIframes", void 0), KH(this, "messageHandler", void 0), KH(this, "nestedIframeListeners", new Map), KH(this, "attachedWindows", new WeakMap), KH(this, "attachedDocuments", new WeakMap), KH(this, "attachedIframes", new Map), KH(this, "loadListenerDisposers", new WeakMap), KH(this, "iframeElementsById", new Map), KH(this, "pageHideHandlers", new WeakMap), this.mutationCb = xx.mutationCb, this.wrappedEmit = xx.wrappedEmit, this.stylesheetManager = xx.stylesheetManager, this.recordCrossOriginIframes = xx.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new vO(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = xx.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(xx) {
            this.iframes.set(xx, !0), xx.contentWindow && this.crossOriginIframeMap.set(xx.contentWindow, xx)
          }
          registerLoadListenerDisposer(xx, Hx) {
            let Ox = this.loadListenerDisposers.get(xx);
            Ox || (Ox = new Set, this.loadListenerDisposers.set(xx, Ox)), Ox.add(Hx);
            const rx = this.mirror.getId(xx); - 1 !== rx && this.iframeElementsById.set(rx, xx)
          }
          getIframeElementById(xx) {
            var Hx, Ox, rx;
            return null !== (Hx = null !== (Ox = null === (rx = this.attachedIframes.get(xx)) || void 0 === rx ? void 0 : rx.element) && void 0 !== Ox ? Ox : this.iframeElementsById.get(xx)) && void 0 !== Hx ? Hx : null
          }
          forgetIframeId(xx) {
            this.attachedIframes.delete(xx), this.iframeElementsById.delete(xx)
          }
          disposeLoadListeners(xx) {
            const Hx = this.loadListenerDisposers.get(xx);
            Hx && (Hx.forEach((xx => JO(xx))), this.loadListenerDisposers.delete(xx))
          }
          removePageHideListener(xx) {
            const Hx = this.pageHideHandlers.get(xx);
            Hx && (Hx.forEach((xx => {
              let {
                win: Hx,
                handler: Ox
              } = xx;
              cO(Hx, "pagehide", Ox)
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
          trackIframeContent(xx, Hx) {
            const Ox = this.mirror.getId(xx);
            return this.attachedIframes.set(Ox, {
              element: xx,
              content: Hx
            }), Ox
          }
          attachIframe(xx, Hx) {
            var Ox;
            const rx = this.trackIframeContent(xx, Hx);
            if (xx.contentDocument) {
              let Hx = this.attachedDocuments.get(xx);
              Hx || (Hx = new Set, this.attachedDocuments.set(xx, Hx)), Hx.add(xx.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: rx,
                nextId: null,
                node: Hx
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Kx = xx.contentWindow;
            if (this.recordCrossOriginIframes && Kx && !this.nestedIframeListeners.has(Kx)) {
              const Hx = this.handleMessage.bind(this);
              JO((() => {
                Kx.addEventListener("message", Hx), this.nestedIframeListeners.set(Kx, Hx);
                let Ox = this.attachedWindows.get(xx);
                Ox || (Ox = new Set, this.attachedWindows.set(xx, Ox)), Ox.add(Kx)
              }))
            }
            JO((() => {
              const Hx = xx.contentWindow;
              if (!Hx) return;
              let Ox = this.pageHideHandlers.get(xx);
              if (Ox)
                for (const xx of Ox)
                  if (xx.win === Hx) return;
              const rx = () => {
                var Hx;
                null === (Hx = this.pageHideListener) || void 0 === Hx || Hx.call(this, xx), xx.contentDocument && this.mirror.removeNodeFromMap(xx.contentDocument)
              };
              Hx.addEventListener("pagehide", rx), Ox || (Ox = new Set, this.pageHideHandlers.set(xx, Ox)), Ox.add({
                win: Hx,
                handler: rx
              })
            })), null === (Ox = this.loadListener) || void 0 === Ox || Ox.call(this, xx), xx.contentDocument && xx.contentDocument.adoptedStyleSheets && xx.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(xx.contentDocument.adoptedStyleSheets, this.mirror.getId(xx.contentDocument))
          }
          handleMessage(xx) {
            const Hx = xx;
            if ("rrweb" !== Hx.data.type || Hx.origin !== Hx.data.origin) return;
            if (!xx.source) return;
            const Ox = this.crossOriginIframeMap.get(xx.source);
            if (!Ox) return;
            const rx = this.transformCrossOriginEvent(Ox, Hx.data.event);
            rx && this.wrappedEmit(rx, Hx.data.isCheckout)
          }
          transformCrossOriginEvent(xx, Hx) {
            switch (Hx.type) {
              case Jx.FullSnapshot: {
                this.crossOriginIframeMirror.reset(xx), this.crossOriginIframeStyleMirror.reset(xx), this.replaceIdOnNode(Hx.data.node, xx);
                const Ox = Hx.data.node.id;
                return this.crossOriginIframeRootIdMap.set(xx, Ox), this.patchRootIdOnNode(Hx.data.node, Ox), this.trackIframeContent(xx, Hx.data.node), {
                  timestamp: Hx.timestamp,
                  type: Jx.IncrementalSnapshot,
                  data: {
                    source: tx.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(xx),
                      nextId: null,
                      node: Hx.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Jx.Meta:
              case Jx.Load:
              case Jx.DomContentLoaded:
                return !1;
              case Jx.Plugin:
                return Hx;
              case Jx.Custom:
                return this.replaceIds(Hx.data.payload, xx, ["id", "parentId", "previousId", "nextId"]), Hx;
              case Jx.IncrementalSnapshot:
                switch (Hx.data.source) {
                  case tx.Mutation:
                    return Hx.data.adds.forEach((Hx => {
                      this.replaceIds(Hx, xx, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Hx.node, xx);
                      const Ox = this.crossOriginIframeRootIdMap.get(xx);
                      Ox && this.patchRootIdOnNode(Hx.node, Ox)
                    })), Hx.data.removes.forEach((Hx => {
                      this.replaceIds(Hx, xx, ["parentId", "id"])
                    })), Hx.data.attributes.forEach((Hx => {
                      this.replaceIds(Hx, xx, ["id"])
                    })), Hx.data.texts.forEach((Hx => {
                      this.replaceIds(Hx, xx, ["id"])
                    })), Hx;
                  case tx.Drag:
                  case tx.TouchMove:
                  case tx.MouseMove:
                    return Hx.data.positions.forEach((Hx => {
                      this.replaceIds(Hx, xx, ["id"])
                    })), Hx;
                  case tx.ViewportResize:
                    return !1;
                  case tx.MediaInteraction:
                  case tx.MouseInteraction:
                  case tx.Scroll:
                  case tx.CanvasMutation:
                  case tx.Input:
                    return this.replaceIds(Hx.data, xx, ["id"]), Hx;
                  case tx.StyleSheetRule:
                  case tx.StyleDeclaration:
                    return this.replaceIds(Hx.data, xx, ["id"]), this.replaceStyleIds(Hx.data, xx, ["styleId"]), Hx;
                  case tx.Font:
                    return Hx;
                  case tx.Selection:
                    return Hx.data.bN.forEach((Hx => {
                      this.replaceIds(Hx, xx, ["start", "end"])
                    })), Hx;
                  case tx.AdoptedStyleSheet:
                    var Ox;
                    return this.replaceIds(Hx.data, xx, ["id"]), this.replaceStyleIds(Hx.data, xx, ["styleIds"]), null === (Ox = Hx.data.styles) || void 0 === Ox || Ox.forEach((Hx => {
                      this.replaceStyleIds(Hx, xx, ["styleId"])
                    })), Hx
                }
            }
            return !1
          }
          replace(xx, Hx, Ox, rx) {
            for (const Kx of rx)(Array.isArray(Hx[Kx]) || "number" == typeof Hx[Kx]) && (Hx[Kx] = Array.isArray(Hx[Kx]) ? xx.getIds(Ox, Hx[Kx]) : xx.getId(Ox, Hx[Kx]));
            return Hx
          }
          replaceIds(xx, Hx, Ox) {
            return this.replace(this.crossOriginIframeMirror, xx, Hx, Ox)
          }
          replaceStyleIds(xx, Hx, Ox) {
            return this.replace(this.crossOriginIframeStyleMirror, xx, Hx, Ox)
          }
          replaceIdOnNode(xx, Hx) {
            this.replaceIds(xx, Hx, ["id", "rootId"]), "childNodes" in xx && xx.childNodes.forEach((xx => {
              this.replaceIdOnNode(xx, Hx)
            }))
          }
          patchRootIdOnNode(xx, Hx) {
            xx.type === Xx.Document || xx.rootId || (xx.rootId = Hx), "childNodes" in xx && xx.childNodes.forEach((xx => {
              this.patchRootIdOnNode(xx, Hx)
            }))
          }
          removeIframeById(xx) {
            const Hx = this.attachedIframes.get(xx),
              Ox = (null == Hx ? void 0 : Hx.element) || this.iframeElementsById.get(xx) || this.mirror.qKx(xx);
            if (this.iframeElementsById.delete(xx), Ox) {
              const xx = Ox.contentWindow,
                Hx = this.attachedWindows.get(Ox);
              Hx && (Hx.forEach((xx => {
                const Hx = this.nestedIframeListeners.get(xx);
                Hx && (cO(xx, "message", Hx), this.nestedIframeListeners.delete(xx)), this.crossOriginIframeMap.delete(xx)
              })), this.attachedWindows.delete(Ox)), xx && this.nestedIframeListeners.has(xx) && (cO(xx, "message", this.nestedIframeListeners.get(xx)), this.nestedIframeListeners.delete(xx)), xx && this.crossOriginIframeMap.delete(xx), this.iframes.delete(Ox), this.disposeLoadListeners(Ox), this.removePageHideListener(Ox);
              const rx = this.attachedDocuments.get(Ox);
              rx && (rx.forEach((xx => {
                JO((() => this.mirror.removeNodeFromMap(xx)))
              })), JO((() => qO(Ox, rx))), this.attachedDocuments.delete(Ox))
            }
            Hx && this.attachedIframes.delete(xx)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const xx = [];
            this.attachedIframes.forEach(((Hx, Ox) => {
              this.mirror.has(Ox) || xx.push(Ox)
            })), xx.forEach((xx => this.removeIframeById(xx)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((xx, Hx) => {
              let {
                content: Ox
              } = xx;
              this.mirror.has(Hx) ? this.mutationCb({
                adds: [{
                  parentId: Hx,
                  nextId: null,
                  node: Ox
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Hx)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && cO(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((xx, Hx) => {
              cO(Hx, "message", xx)
            })), this.nestedIframeListeners.clear();
            const xx = new Set;
            this.iframeElementsById.forEach((Hx => xx.add(Hx))), this.attachedIframes.forEach((Hx => {
              let {
                element: Ox
              } = Hx;
              return xx.add(Ox)
            })), xx.forEach((xx => {
              this.disposeLoadListeners(xx), this.removePageHideListener(xx)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Hr = class {
          constructor(xx) {
            KH(this, "shadowDoms", new WeakSet), KH(this, "mutationCb", void 0), KH(this, "scrollCb", void 0), KH(this, "bypassOptions", void 0), KH(this, "mirror", void 0), KH(this, "restoreHandlers", []), this.mutationCb = xx.mutationCb, this.scrollCb = xx.scrollCb, this.bypassOptions = xx.bypassOptions, this.mirror = xx.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(xx, Hx) {
            var Ox, Kx;
            if (!JH(xx)) return;
            if (this.shadowDoms.has(xx)) return;
            this.shadowDoms.add(xx);
            const hx = null !== (Ox = null === (Kx = dx.host(xx)) || void 0 === Kx ? void 0 : Kx.ownerDocument) && void 0 !== Ox ? Ox : Hx,
              {
                observer: cx,
                buffer: Jx
              } = RO(rx(rx({}, this.bypassOptions), {}, {
                doc: hx,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), xx);
            this.restoreHandlers.push({
              doc: hx,
              handler() {
                cx.disconnect(), Jx.destroy(), Jx.releaseCanvasManager();
                const xx = pO.indexOf(Jx); - 1 !== xx && pO.splice(xx, 1)
              }
            }), this.restoreHandlers.push({
              doc: hx,
              handler: UO(rx(rx({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: xx,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              xx.adoptedStyleSheets && xx.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(xx.adoptedStyleSheets, this.mirror.getId(dx.host(xx))), this.restoreHandlers.push({
                doc: hx,
                handler: ZO({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, xx)
              })
            }), 0)
          }
          observeAttachShadow(xx) {
            JO((() => {
              const Hx = xx.contentWindow,
                Ox = xx.contentDocument;
              Hx && Ox && this.patchAttachShadow(Hx.Element, Ox)
            }))
          }
          patchAttachShadow(xx, Hx) {
            const Ox = this;
            this.restoreHandlers.push({
              doc: Hx,
              handler: ux(xx.prototype, "attachShadow", (function(xx) {
                return function(rx) {
                  const Kx = xx.call(this, rx),
                    hx = dx.shadowRoot(this);
                  return hx && dO(this) && Ox.addShadowRoot(hx, Hx), Kx
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((xx => {
              let {
                handler: Hx
              } = xx;
              try {
                Hx()
              } catch (Hx) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(xx) {
            const Hx = [];
            for (const Ox of this.restoreHandlers)
              if (Ox.doc === xx) try {
                Ox.handler()
              } catch (xx) {} else Hx.push(Ox);
            this.restoreHandlers = Hx
          }
        },
        Or = "skip-frame";

      function rr(xx) {
        if ("object" != typeof xx || null === xx) return !1;
        const {
          x: Hx,
          y: Ox,
          width: rx,
          height: Kx
        } = xx;
        return Number.isFinite(Hx) && Number.isFinite(Ox) && Number.isFinite(rx) && Number.isFinite(Kx) && rx >= 0 && Kx >= 0
      }
      for (var Kr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", hr = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), cr = 0; 64 > cr; cr++) hr[Kr.charCodeAt(cr)] = cr;
      var Jr = function(xx) {
          var Hx, Ox = new Uint8Array(xx),
            rx = Ox.length,
            Kx = "";
          for (Hx = 0; rx > Hx; Hx += 3) Kx += Kr[Ox[Hx] >> 2], Kx += Kr[(3 & Ox[Hx]) << 4 | Ox[Hx + 1] >> 4], Kx += Kr[(15 & Ox[Hx + 1]) << 2 | Ox[Hx + 2] >> 6], Kx += Kr[63 & Ox[Hx + 2]];
          return rx % 3 == 2 ? Kx = Kx.substring(0, Kx.length - 1) + "=" : rx % 3 == 1 && (Kx = Kx.substring(0, Kx.length - 2) + "=="), Kx
        },
        tr = !1,
        Sr = new Map,
        Dr = (xx, Hx, Ox) => {
          if (!xx || !Xr(xx, Hx) && "object" != typeof xx) return;
          const rx = function(xx, Hx) {
            let Ox = Sr.get(xx);
            return Ox || (Ox = new Map, Sr.set(xx, Ox)), Ox.has(Hx) || Ox.set(Hx, []), Ox.get(Hx)
          }(Ox, xx.constructor.name);
          let Kx = rx.indexOf(xx);
          return -1 === Kx && (Kx = rx.length, rx.push(xx)), Kx
        };

      function or(xx, Hx, Ox, rx) {
        if (xx instanceof Array) return xx.map((xx => or(xx, Hx, Ox, rx)));
        if (null === xx) return xx;
        if (xx instanceof Float32Array || xx instanceof Float64Array || xx instanceof Int32Array || xx instanceof Uint32Array || xx instanceof Uint8Array || xx instanceof Uint16Array || xx instanceof Int16Array || xx instanceof Int8Array || xx instanceof Uint8ClampedArray) return {
          rr_type: xx.constructor.name,
          args: [Object.values(xx)]
        };
        if (xx instanceof ArrayBuffer) return {
          rr_type: xx.constructor.name,
          base64: Jr(xx)
        };
        if (xx instanceof DataView) return {
          rr_type: xx.constructor.name,
          args: [or(xx.buffer, Hx, Ox, rx), xx.byteOffset, xx.byteLength]
        };
        if (xx instanceof HTMLImageElement) {
          const Hx = xx.constructor.name,
            {
              src: Ox
            } = xx;
          return {
            rr_type: Hx,
            src: Ox
          }
        }
        if (xx instanceof HTMLCanvasElement) {
          const Hx = "HTMLImageElement";
          let Ox;
          try {
            Ox = xx.toDataURL(rx.type, rx.quality)
          } catch (xx) {
            throw function(xx) {
              "SecurityError" === (null == xx ? void 0 : xx.name) ? tr || (tr = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", xx)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", xx)
            }(xx), xx
          }
          return {
            rr_type: Hx,
            src: Ox
          }
        }
        return xx instanceof ImageData ? {
          rr_type: xx.constructor.name,
          args: [or(xx.data, Hx, Ox, rx), xx.width, xx.height]
        } : Xr(xx, Hx) || "object" == typeof xx ? {
          rr_type: xx.constructor.name,
          index: Dr(xx, Hx, Ox)
        } : xx
      }
      var ir = (xx, Hx, Ox, rx) => xx.map((xx => or(xx, Hx, Ox, rx))),
        Xr = (xx, Hx) => {
          const Ox = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((xx => "function" == typeof Hx[xx]));
          return Boolean(Ox.find((Ox => xx instanceof Hx[Ox])))
        },
        Ir = ["webgl", "webgl2"];

      function jr(xx) {
        return "nodeType" in xx
      }

      function Nr(xx, Hx, Ox, Kx) {
        const hx = [];
        try {
          if (Kx) {
            const Kx = function(xx, Hx, Ox) {
              const Kx = xx.GPUCanvasContext;
              if ((null == Kx ? void 0 : Kx.prototype) && "function" == typeof Kx.prototype.configure) return ux(Kx.prototype, "configure", (function(Kx) {
                return function(hx) {
                  const cx = function(xx) {
                    const {
                      canvas: Hx
                    } = xx;
                    return Hx && "object" == typeof Hx ? Hx : null
                  }(this);
                  if (!cx || jr(cx) && fO(cx, Hx, Ox, !0)) return Kx.call(this, hx);
                  jr(cx) && !("__context" in cx) && (cx.__context = "webgpu");
                  const Jx = function(xx) {
                    const Hx = xx.GPUTextureUsage;
                    return Hx ? Hx.COPY_SRC | Hx.RENDER_ATTACHMENT : null
                  }(xx);
                  return Kx.call(this, null !== Jx && hx ? rx(rx({}, hx), {}, {
                    usage: "number" == typeof hx.usage ? hx.usage | Jx : Jx
                  }) : hx)
                }
              }))
            }(xx, Hx, Ox);
            Kx && hx.push(Kx)
          }
          const cx = ux(xx.HTMLCanvasElement.prototype, "getContext", (function(xx) {
            return function(rx) {
              const hx = function(xx) {
                return "experimental-webgl" === xx ? "webgl" : xx
              }(rx);
              for (var cx = arguments.length, Jx = new Array(cx > 1 ? cx - 1 : 0), tx = 1; tx < cx; tx++) Jx[tx - 1] = arguments[tx];
              if (!fO(this, Hx, Ox, !0) && ("__context" in this || (this.__context = hx), Kx && Ir.includes(hx)))
                if (Jx[0] && "object" == typeof Jx[0]) {
                  const xx = Jx[0];
                  xx.preserveDrawingBuffer || (xx.preserveDrawingBuffer = !0)
                } else Jx.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return xx.apply(this, [rx, ...Jx])
            }
          }));
          hx.push(cx)
        } catch (xx) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          hx.forEach((xx => xx()))
        }
      }

      function Ar(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = [],
          tx = Object.getOwnPropertyNames(xx);
        for (const Sx of tx)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Sx)) try {
            if ("function" != typeof xx[Sx]) continue;
            const tx = ux(xx, Sx, (function(xx) {
              return function() {
                for (var Jx = arguments.length, tx = new Array(Jx), Dx = 0; Dx < Jx; Dx++) tx[Dx] = arguments[Dx];
                const ox = xx.apply(this, tx);
                if (Dr(ox, hx, this), this.canvas && "tagName" in this.canvas && !fO(this.canvas, rx, Kx, !0)) {
                  let rx;
                  try {
                    rx = ir(tx, hx, this, cx)
                  } catch (xx) {}
                  rx && Ox(this.canvas, {
                    type: Hx,
                    property: Sx,
                    args: rx
                  })
                }
                return ox
              }
            }));
            Jx.push(tx)
          } catch (hx) {
            const cx = iO(xx, Sx, {
              set(xx) {
                this.canvas && "tagName" in this.canvas && !fO(this.canvas, rx, Kx, !0) && Ox(this.canvas, {
                  type: Hx,
                  property: Sx,
                  args: [xx],
                  setter: !0
                })
              }
            });
            Jx.push(cx)
          }
        return Jx
      }
      var fr = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Tr = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", fr], {
          type: "text/javascript;charset=utf-8"
        });

      function ar(xx) {
        let Hx;
        try {
          if (Hx = Tr && (self.URL || self.webkitURL).createObjectURL(Tr), !Hx) throw "";
          const Ox = new Worker(Hx, {
            name: null == xx ? void 0 : xx.name
          });
          return Ox.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Hx)
          })), Ox
        } catch (Hx) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(fr), {
            name: null == xx ? void 0 : xx.name
          })
        }
      }
      var Pr = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function zr(xx) {
        for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
        console.warn(`[replay] canvas capture: ${xx}`, ...Ox)
      }
      var Wr, Yr, Fr, ur = class {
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
            KH(this, "pendingCanvasMutations", new Map), KH(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), KH(this, "mirror", void 0), KH(this, "mutationCb", void 0), KH(this, "resetObservers", void 0), KH(this, "frozen", !1), KH(this, "locked", !1), KH(this, "rafIdTimestamp", null), KH(this, "rafIdFlush", null), KH(this, "refCount", 0), KH(this, "torndown", !1), KH(this, "resetFrameDedup", null), KH(this, "processMutation", ((xx, Hx) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(xx) || this.pendingCanvasMutations.set(xx, []), this.pendingCanvasMutations.get(xx).push(Hx)
            }));
            const {
              sampling: Hx = "all",
              win: Ox,
              blockClass: rx,
              blockSelector: Kx,
              recordCanvas: hx,
              dataURLOptions: cx,
              resolutionScale: Jx,
              canvasMasking: tx
            } = xx;
            this.mutationCb = xx.mutationCb, this.mirror = xx.mirror, hx && "all" === Hx && this.initCanvasMutationObserver(Ox, rx, Kx, cx), hx && "number" == typeof Hx && this.initCanvasFPSObserver(Hx, Ox, rx, Kx, {
              dataURLOptions: cx,
              resolutionScale: Jx,
              canvasMasking: tx
            })
          }
          initCanvasFPSObserver(xx, Hx, Ox, rx, Kx) {
            var cx = this;
            if (!("OffscreenCanvas" in Hx)) return void zr("disabled because this browser does not support OffscreenCanvas");
            const Jx = "number" == typeof Kx.resolutionScale && Number.isFinite(Kx.resolutionScale) ? Math.min(1, Math.max(.1, Kx.resolutionScale)) : 1,
              tx = Nr(Hx, Ox, rx, !0),
              Sx = new Map;
            let Dx;
            try {
              Dx = new ar
            } catch (xx) {
              return zr(`disabled because the encode worker did not start. ${Pr}`, xx), void tx()
            }
            let ix = !1;
            Dx.onerror = xx => {
              var Hx;
              ix = !0, zr(`stopped because the encode worker failed. ${Pr}`, xx), cancelAnimationFrame(Nx), null === (Hx = Dx.terminate) || void 0 === Hx || Hx.call(Dx), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Dx.postMessage({
                resetFrameDedup: !0
              })
            }, Dx.onmessage = xx => {
              const {
                id: Hx
              } = xx.data;
              if (Sx.set(Hx, !1), !("base64" in xx.data)) return;
              const {
                base64: Ox,
                type: rx,
                displayWidth: Kx,
                displayHeight: hx
              } = xx.data;
              this.mutationCb({
                id: Hx,
                type: ox["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Kx, hx]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Ox
                      }],
                      type: rx
                    }]
                  }, 0, 0, Kx, hx]
                }],
                displayWidth: Kx,
                displayHeight: hx
              })
            };
            let Xx = !1,
              Ix = !1;
            const jx = 1e3 / xx;
            let Nx, Ax = 0;
            const fx = xx => {
              var tx;
              ix || (Ax && jx > xx - Ax || (Ax = xx, (() => {
                const xx = [],
                  Kx = Hx => {
                    try {
                      Hx.querySelectorAll("canvas").forEach((Hx => {
                        fO(Hx, Ox, rx, !0) || xx.push(Hx)
                      })), Hx.querySelectorAll("*").forEach((xx => {
                        xx.shadowRoot && Kx(xx.shadowRoot)
                      }))
                    } catch (xx) {}
                  };
                return Kx(Hx.document), xx
              })().forEach((tx = hx((function*(xx) {
                const Hx = cx.mirror.getId(xx);
                if (-1 !== Hx && !Sx.get(Hx) && 0 !== xx.width && 0 !== xx.height) {
                  Sx.set(Hx, !0);
                  try {
                    if (["webgl", "webgl2"].includes(xx.__context)) {
                      var Ox, rx;
                      const Kx = xx.getContext(xx.__context);
                      if (null == Kx || null === (Ox = Kx.isContextLost) || void 0 === Ox ? void 0 : Ox.call(Kx)) return void Sx.set(Hx, !1);
                      !1 === (null == Kx || null === (rx = Kx.getContextAttributes()) || void 0 === rx ? void 0 : rx.preserveDrawingBuffer) && Kx.clear(Kx.COLOR_BUFFER_BIT)
                    }
                    const hx = xx.clientWidth || xx.width,
                      cx = xx.clientHeight || xx.height,
                      tx = Math.max(1, Math.round(hx * Jx)),
                      ox = Math.max(1, Math.round(cx * Jx)),
                      ix = function(xx, Hx, Ox, rx, Kx, hx) {
                        if (!xx || "function" != typeof xx.regionsFn) return;
                        let cx;
                        try {
                          cx = xx.regionsFn(Hx)
                        } catch (xx) {
                          return Or
                        }
                        if (void 0 === cx) return;
                        if (!Array.isArray(cx) || !cx.every(rr)) return Or;
                        const Jx = Ox / Kx,
                          tx = rx / hx;
                        return cx.filter((xx => xx.width > 0 && xx.height > 0)).map((xx => {
                          const Hx = Math.floor(xx.x * Jx),
                            Ox = Math.floor(xx.y * tx);
                          return {
                            x: Hx,
                            y: Ox,
                            width: Math.ceil((xx.x + xx.width) * Jx) - Hx,
                            height: Math.ceil((xx.y + xx.height) * tx) - Ox
                          }
                        }))
                      }(Kx.canvasMasking, xx, tx, ox, hx, cx);
                    if ("skip-frame" === ix) return Xx || (Xx = !0, zr("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Sx.set(Hx, !1);
                    const Ix = yield createImageBitmap(xx, 1 > Jx ? {
                      resizeWidth: tx,
                      resizeHeight: ox,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: tx,
                      resizeHeight: ox
                    });
                    Dx.postMessage({
                      id: Hx,
                      bitmap: Ix,
                      width: tx,
                      height: ox,
                      displayWidth: hx,
                      displayHeight: cx,
                      dataURLOptions: Kx.dataURLOptions,
                      maskRegions: ix
                    }, [Ix])
                  } catch (xx) {
                    Ix || (Ix = !0, zr("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", xx)), Sx.set(Hx, !1)
                  }
                }
              })), function(xx) {
                return tx.apply(this, arguments)
              }))), Nx = requestAnimationFrame(fx))
            };
            Nx = requestAnimationFrame(fx), this.resetObservers = () => {
              var xx;
              tx(), cancelAnimationFrame(Nx), null === (xx = Dx.terminate) || void 0 === xx || xx.call(Dx), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(xx, Hx, Ox, rx) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Kx = Nr(xx, Hx, Ox, !1),
              hx = function(xx, Hx, Ox, rx, Kx) {
                const hx = [],
                  cx = Object.getOwnPropertyNames(Hx.CanvasRenderingContext2D.prototype);
                for (const Jx of cx) try {
                  if ("function" != typeof Hx.CanvasRenderingContext2D.prototype[Jx]) continue;
                  const cx = ux(Hx.CanvasRenderingContext2D.prototype, Jx, (function(hx) {
                    return function() {
                      for (var cx = arguments.length, tx = new Array(cx), Sx = 0; Sx < cx; Sx++) tx[Sx] = arguments[Sx];
                      return fO(this.canvas, Ox, rx, !0) || setTimeout((() => {
                        let Ox;
                        try {
                          Ox = ir(tx, Hx, this, Kx)
                        } catch (xx) {
                          return
                        }
                        xx(this.canvas, {
                          type: ox["2D"],
                          property: Jx,
                          args: Ox
                        })
                      }), 0), hx.apply(this, tx)
                    }
                  }));
                  hx.push(cx)
                } catch (Kx) {
                  const cx = iO(Hx.CanvasRenderingContext2D.prototype, Jx, {
                    set(Hx) {
                      fO(this.canvas, Ox, rx, !0) || xx(this.canvas, {
                        type: ox["2D"],
                        property: Jx,
                        args: [Hx],
                        setter: !0
                      })
                    }
                  });
                  hx.push(cx)
                }
                return () => {
                  hx.forEach((xx => xx()))
                }
              }(this.processMutation.bind(this), xx, Hx, Ox, rx),
              cx = function(xx, Hx, Ox, rx, Kx) {
                const hx = [];
                return void 0 !== Hx.WebGLRenderingContext && hx.push(...Ar(Hx.WebGLRenderingContext.prototype, ox.WebGL, xx, Ox, rx, Hx, Kx)), void 0 !== Hx.WebGL2RenderingContext && hx.push(...Ar(Hx.WebGL2RenderingContext.prototype, ox.WebGL2, xx, Ox, rx, Hx, Kx)), () => {
                  hx.forEach((xx => xx()))
                }
              }(this.processMutation.bind(this), xx, Hx, Ox, rx);
            this.resetObservers = () => {
              Kx(), hx(), cx()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const xx = Hx => {
              this.rafStamps.latestId = Hx, this.rafIdTimestamp = requestAnimationFrame(xx)
            };
            this.rafIdTimestamp = requestAnimationFrame(xx)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((xx, Hx) => {
              const Ox = this.mirror.getId(Hx);
              this.flushPendingCanvasMutationFor(Hx, Ox)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(xx, Hx) {
            if (this.frozen || this.locked) return;
            const Ox = this.pendingCanvasMutations.get(xx);
            if (!Ox || -1 === Hx) return;
            const rx = Ox.map((xx => function(xx, Hx) {
                if (null == xx) return {};
                var Ox, rx, Kx = function(xx, Hx) {
                  if (null == xx) return {};
                  var Ox = {};
                  for (var rx in xx)
                    if ({}.hasOwnProperty.call(xx, rx)) {
                      if (Hx.includes(rx)) continue;
                      Ox[rx] = xx[rx]
                    } return Ox
                }(xx, Hx);
                if (Object.getOwnPropertySymbols) {
                  var hx = Object.getOwnPropertySymbols(xx);
                  for (rx = 0; hx.length > rx; rx++) Hx.includes(Ox = hx[rx]) || {}.propertyIsEnumerable.call(xx, Ox) && (Kx[Ox] = xx[Ox])
                }
                return Kx
              }(xx, cx))),
              {
                type: Kx
              } = Ox[0];
            this.mutationCb({
              id: Hx,
              type: Kx,
              commands: rx
            }), this.pendingCanvasMutations.delete(xx)
          }
        },
        dr = class {
          constructor(xx) {
            var Hx;
            KH(this, "trackedLinkElements", new WeakSet), KH(this, "pendingDeferredSheets", new Set), KH(this, "mutationCb", void 0), KH(this, "adoptedStyleSheetCb", void 0), KH(this, "maskAllElementAttributes", void 0), KH(this, "maskAttributeFn", void 0), KH(this, "styleMirror", new FO), this.mutationCb = xx.mutationCb, this.adoptedStyleSheetCb = xx.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Hx = xx.maskAllElementAttributes) && void 0 !== Hx && Hx, this.maskAttributeFn = xx.maskAttributeFn
          }
          attachLinkElement(xx, Hx) {
            "_cssText" in Hx.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Hx.id,
                attributes: Hx.attributes
              }]
            }), this.trackLinkElement(xx)
          }
          beginDeferredLinkInlining(xx, Hx) {
            if (-1 === Hx || !xx.isConnected) return null;
            let Ox = null,
              rx = null;
            try {
              rx = xx.sheet, rx && (Ox = function(xx) {
                const Hx = [];
                let Ox = !1,
                  rx = null;
                const Kx = new Map;

                function hx(xx) {
                  const Kx = Hx.pop();
                  if ("group" === Kx.kind) {
                    if (null === xx) {
                      for (; Hx.length > 0 && "group" === Hx[Hx.length - 1].kind;) Hx.pop();
                      return void hx(null)
                    }
                    const Ox = Hx[Hx.length - 1];
                    return Ox.parts.push(xx), void(Ox.index += 1)
                  }
                  if (!Kx.importRule) return Ox = !0, void(rx = xx);
                  cx(Hx[Hx.length - 1], Kx.importRule, xx)
                }

                function cx(xx, Hx, Ox) {
                  try {
                    let Kx;
                    try {
                      Kx = Ox || SH(Hx)
                    } catch (xx) {
                      Kx = Hx.cssText
                    }
                    try {
                      var rx;
                      Kx && (null === (rx = Hx.styleSheet) || void 0 === rx ? void 0 : rx.href) && (Kx = bH(Kx, Hx.styleSheet.href))
                    } catch (xx) {}
                    Kx && xx.parts.push(Kx), xx.index += 1
                  } catch (xx) {
                    hx(null)
                  }
                }

                function Jx(xx) {
                  const Ox = xx.rules[xx.index];
                  if ("sheet" === xx.kind && IH(Ox)) {
                    const rx = Kx.get(Ox);
                    return null === rx ? (xx.parts.push(Ox.cssText), void(xx.index += 1)) : rx ? void Hx.push({
                      kind: "sheet",
                      sheet: rx.sheet,
                      rules: rx.rules,
                      sheetHref: rx.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Ox
                    }) : void cx(xx, Ox, null)
                  }
                  if (function(xx, Ox) {
                      try {
                        const rx = function(xx) {
                          const Hx = xx;
                          if (!Hx.cssRules || 0 === Hx.cssRules.length) return null;
                          if (Hx.media && "string" == typeof Hx.media.mediaText) return `@media ${Hx.media.mediaText} {`;
                          if (jH(xx)) {
                            if ("number" == typeof Hx.type && 1 !== Hx.type) return null;
                            const Ox = Hx.style ? Hx.style.cssText : "";
                            return `${xx.selectorText} {${Ox?" "+Ox:""}`
                          }
                          if ("containerName" in Hx) return "string" != typeof Hx.containerQuery || Hx.containerName && !NH.test(Hx.containerName) ? null : `@container ${Hx.containerName?`${Hx.containerName} `:""}${Hx.containerQuery} {`;
                          if ("string" == typeof Hx.conditionText) {
                            let rx = "";
                            try {
                              var Ox;
                              rx = (null === (Ox = xx.constructor) || void 0 === Ox ? void 0 : Ox.name) || ""
                            } catch (xx) {
                              return null
                            }
                            return "" === rx || "Object" === rx || "CSSSupportsRule" === rx ? `@supports ${Hx.conditionText} {` : null
                          }
                          return "string" == typeof Hx.name ? "keyText" in Hx.cssRules[0] ? NH.test(Hx.name) ? `@keyframes ${Hx.name} {` : null : "" === Hx.name ? "@layer {" : AH.test(Hx.name) ? `@layer ${Hx.name} {` : null : null
                        }(xx);
                        if (null === rx) return !1;
                        const Kx = Ox.sheetHref;
                        return Hx.push({
                          kind: "group",
                          rules: Array.from(xx.cssRules),
                          sheetHref: Kx,
                          index: 0,
                          parts: [],
                          prelude: Kx ? bH(rx, Kx) : rx,
                          fixColons: "sheet" === Ox.kind && jH(xx) && xx.selectorText.includes(":")
                        }), !0
                      } catch (xx) {
                        return !1
                      }
                    }(Ox, xx)) return;
                  let rx = Ox.cssText;
                  "sheet" === xx.kind && jH(Ox) && Ox.selectorText.includes(":") && (rx = XH(rx)), xx.parts.push(xx.sheetHref ? bH(rx, xx.sheetHref) : rx), xx.index += 1
                }
                return function(xx) {
                  try {
                    const Ox = xx.rules || xx.cssRules;
                    if (!Ox) return !1;
                    Cx(Ox);
                    let rx = xx.href;
                    !rx && xx.ownerNode && (rx = xx.ownerNode.baseURI);
                    const hx = Array.from(Ox);
                    return Hx.push({
                        kind: "sheet",
                        sheet: xx,
                        rules: hx,
                        sheetHref: rx,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(xx, Hx) {
                        const Ox = [{
                          sheet: Hx,
                          rules: xx,
                          index: 0
                        }];
                        for (; Ox.length > 0;) {
                          const Hx = Ox[Ox.length - 1];
                          if (Hx.index >= Hx.rules.length) {
                            Ox.pop();
                            continue
                          }
                          const rx = Hx.rules[Hx.index];
                          if (Hx.index += 1, !IH(rx) || Kx.has(rx)) continue;
                          let hx = null;
                          try {
                            hx = rx.styleSheet
                          } catch (xx) {
                            Kx.set(rx, null);
                            continue
                          }
                          if (hx && !Ox.some((xx => xx.sheet === hx))) try {
                            const xx = hx.rules || hx.cssRules;
                            if (!xx) continue;
                            Cx(xx);
                            let Hx = hx.href;
                            !Hx && hx.ownerNode && (Hx = hx.ownerNode.baseURI);
                            const cx = Array.from(xx);
                            Kx.set(rx, {
                              sheet: hx,
                              rules: cx,
                              sheetHref: Hx
                            }), Ox.push({
                              sheet: hx,
                              rules: cx,
                              index: 0
                            })
                          } catch (xx) {}
                        }
                      }(hx, xx), !0
                  } catch (xx) {
                    return !1
                  }
                }(xx) || (Ox = !0), {
                  advance(xx) {
                    if (Ox) return !0;
                    const Kx = Gx();
                    let cx = xx > 0 ? xx : 1;
                    try {
                      for (; !Ox && cx > 0;) {
                        const Ox = Hx[Hx.length - 1];
                        if (Ox.index >= Ox.rules.length) {
                          let Hx = null;
                          try {
                            if ("group" === Ox.kind) {
                              const xx = Ox.prelude + Ox.parts.join("") + "}";
                              Hx = Ox.fixColons ? XH(xx) : xx
                            } else Hx = tH(Ox.parts.join(""))
                          } catch (xx) {}
                          hx(Hx)
                        } else {
                          cx -= 1;
                          try {
                            Jx(Ox)
                          } catch (xx) {
                            hx(null)
                          }
                        }
                      }
                    } catch (xx) {
                      Ox = !0, rx = null
                    } finally {
                      yx(Gx() - Kx)
                    }
                    return Ox
                  },
                  text: () => Ox ? rx : null,
                  remainingRules() {
                    if (Ox) return 0;
                    let xx = 0;
                    for (const Ox of Hx) xx += Ox.rules.length - Ox.index;
                    return xx
                  }
                }
              }(rx))
            } catch (xx) {}
            if (!Ox || !rx) return HH(), null;
            const Kx = Ox;
            let hx = !1;
            const cx = {
              sheet: rx,
              invalidate() {
                hx = !0
              }
            };
            this.pendingDeferredSheets.add(cx);
            let Jx = !1;
            return {
              advance: Ox => {
                if (Jx) return !0;
                const tx = Gx(),
                  Sx = mx();
                let Dx = !0;
                try {
                  if (hx) return Jx = !0, HH(), !0;
                  if (!Kx.advance(Ox)) return Dx = !1, !1;
                  Jx = !0;
                  const cx = Kx.text();
                  if (!xx.isConnected) return !0;
                  let tx = null;
                  try {
                    tx = xx.sheet
                  } catch (xx) {}
                  return tx !== rx ? (HH(), !0) : cx ? (this.emitCssTextMutation(xx, Hx, cx), !0) : (HH(), !0)
                } finally {
                  Dx && this.pendingDeferredSheets.delete(cx), sx(ox = Gx() - tx, null != (ix = Sx) ? ix : bx) || (wx.totalMs += ox, ox > wx.slowestSliceMs && (wx.slowestSliceMs = ox))
                }
                var ox, ix
              },
              remainingRules: () => Kx.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(cx)
              }
            }
          }
          onCssomSheetMutation(xx) {
            if (xx && 0 !== this.pendingDeferredSheets.size)
              for (const Hx of this.pendingDeferredSheets) Hx.sheet === xx && (this.pendingDeferredSheets.delete(Hx), Hx.invalidate())
          }
          inlineDeferredLinkElement(xx, Hx) {
            var Ox;
            null === (Ox = this.beginDeferredLinkInlining(xx, Hx)) || void 0 === Ox || Ox.advance(1 / 0)
          }
          emitCssTextMutation(xx, Hx, Ox) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Hx,
                attributes: {
                  _cssText: zH({
                    element: xx,
                    name: "_cssText",
                    value: Ox,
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
          adoptStyleSheets(xx, Hx) {
            if (0 === xx.length) return;
            const Ox = {
                id: Hx,
                styleIds: []
              },
              rx = [];
            for (const Kx of xx) {
              let xx;
              if (this.styleMirror.has(Kx)) xx = this.styleMirror.getId(Kx);
              else {
                const Hx = this.styleMirror.add(Kx);
                xx = Hx;
                const Ox = Gx();
                try {
                  kx((() => {
                    try {
                      const xx = Kx.rules || Kx.cssRules;
                      xx && Cx(xx)
                    } catch (xx) {}
                    rx.push({
                      styleId: Hx,
                      rules: Array.from(Kx.rules || CSSRule, ((xx, Hx) => ({
                        rule: iH(xx, Kx.href),
                        index: Hx
                      })))
                    })
                  }))
                } finally {
                  yx(Gx() - Ox)
                }
              }
              Ox.styleIds.push(xx)
            }
            rx.length > 0 && (Ox.styles = rx), this.adoptedStyleSheetCb(Ox)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), kH.forEach((xx => xx.abort())), kH.clear()
          }
          trackStylesheetInLinkElement(xx) {}
        },
        Gr = class {
          constructor() {
            KH(this, "nodeMap", new WeakMap), KH(this, "active", !1)
          }
          inOtherBuffer(xx, Hx) {
            const Ox = this.nodeMap.get(xx);
            return Ox && Array.from(Ox).some((xx => xx !== Hx))
          }
          add(xx, Hx) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(xx, (this.nodeMap.get(xx) || new Set).add(Hx))
          }
          destroy() {}
        },
        br = !1;
      try {
        if (2 !== Array.from([1], (xx => 2 * xx))[0]) {
          var Mr;
          const xx = document.createElement("iframe");
          document.body.appendChild(xx), Array.from = (null === (Mr = xx.contentWindow) || void 0 === Mr ? void 0 : Mr.Array.from) || Array.from, document.body.removeChild(xx)
        }
      } catch (xx) {
        console.debug("Unable to override Array.from", xx)
      }
      var Qr = new fH,
        mr = new Set([tx.Mutation, tx.MediaInteraction, tx.StyleSheetRule, tx.CanvasMutation, tx.Font, tx.Log, tx.StyleDeclaration, tx.AdoptedStyleSheet]);

      function sr(xx) {
        const Hx = window;
        if ("function" == typeof Hx.requestIdleCallback) {
          const Ox = Hx.requestIdleCallback(xx, {
            timeout: 2e3
          });
          return {
            cancel() {
              var xx;
              return null === (xx = Hx.cancelIdleCallback) || void 0 === xx ? void 0 : xx.call(Hx, Ox)
            }
          }
        }
        const Ox = setTimeout(xx, 250);
        return {
          cancel: () => clearTimeout(Ox)
        }
      }

      function nr() {
        let xx, Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Ox = !1,
          Kx = !1;
        const {
          emit: hx,
          checkoutEveryNms: cx,
          checkoutEveryNth: Sx,
          blockClass: Dx = "rr-block",
          blockSelector: ox = null,
          ignoreClass: ix = "rr-ignore",
          ignoreSelector: Xx = null,
          maskTextClass: Ix = "rr-mask",
          maskTextSelector: jx = null,
          inlineStylesheet: Nx = !0,
          inlineStylesheetBudgetRules: Ax,
          maskAllInputs: fx,
          maskInputOptions: Tx,
          slimDOMOptions: ax,
          maskInputFn: Px,
          maskTextFn: zx,
          maskAllElementAttributes: Wx = !1,
          maskAttributeFn: Yx,
          hooks: Fx,
          packFn: ux,
          sampling: Gx = {},
          dataURLOptions: bx = {},
          canvasResolutionScale: Mx,
          canvasMasking: mx,
          mousemoveWait: sx,
          recordDOM: nx = !0,
          recordCanvas: lx = !1,
          recordCrossOriginIframes: ex = !1,
          recordAfter: px = ("DOMContentLoaded" === Hx.recordAfter ? Hx.recordAfter : "load"),
          userTriggeredOnInput: Ex = !1,
          collectFonts: Rx = !1,
          inlineImages: Ux = !1,
          plugins: qx,
          keepIframeSrcFn: Lx = () => !1,
          ignoreCSSAttributes: Vx = new Set([]),
          attributeFilter: wx,
          errorHandler: gx
        } = Hx;
        ! function(xx) {
          bO = xx
        }(gx);
        const Cx = rx({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, bx),
          kx = !ex || window.parent === window;
        let yx = !1;
        if (!kx) try {
          window.parent.document && (yx = !1)
        } catch (Hx) {
          yx = !0
        }
        if (kx && !hx) throw new Error("emit function is required");
        if (!kx && !yx) return () => {};
        void 0 !== sx && void 0 === Gx.mousemove && (Gx.mousemove = sx), Qr.reset();
        const vx = !0 === fx ? {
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
          } : void 0 !== Tx ? Tx : {
            password: !0
          },
          HH = rO(void 0 !== ax && ax);
        let rH;
        ! function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in xx && !xx.NodeList.prototype.forEach && (xx.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in xx && !xx.DOMTokenList.prototype.forEach && (xx.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let KH = 0;
        const hH = new Map;
        let cH, JH;
        const tH = xx => {
          for (const Hx of qx || []) Hx.eventProcessor && (xx = Hx.eventProcessor(xx));
          return ux && !yx && (xx = ux(xx)), xx
        };
        Wr = (xx, Hx) => {
          var Ox;
          const rx = xx;
          if (rx.timestamp = XO(), !(null === (Ox = pO[0]) || void 0 === Ox ? void 0 : Ox.isFrozen()) || rx.type === Jx.FullSnapshot || rx.type === Jx.IncrementalSnapshot && mr.has(rx.data.source) || pO.forEach((xx => xx.unfreeze())), kx) null == hx || hx(tH(rx), Hx);
          else if (yx) {
            const xx = {
              type: "rrweb",
              event: tH(rx),
              origin: window.location.origin,
              isCheckout: Hx
            };
            window.parent.postMessage(xx, "*")
          }
          if (rx.type === Jx.FullSnapshot) rH = rx, KH = 0;
          else if (rx.type === Jx.IncrementalSnapshot) {
            if (rx.data.source === tx.Mutation && rx.data.isAttachIframe) return;
            KH++, (Sx && KH >= Sx || cx && rx.timestamp - rH.timestamp > cx) && Yr(!0)
          }
        };
        const SH = xx => {
            if (xx.removes && xx.removes.length > 0) {
              const Hx = xx.adds.length > 0 ? new Set(xx.adds.map((xx => xx.node.id))) : null,
                Ox = new Set;
              if (xx.adds.length > 0)
                for (const rx of xx.adds) {
                  const xx = Qr.qKx(rx.node.id);
                  xx && "IFRAME" === xx.nodeName && Ox.add(xx)
                }
              xx.removes.forEach((xx => {
                let {
                  id: rx
                } = xx;
                if (Hx && Hx.has(rx)) return;
                const Kx = XH.getIframeElementById(rx);
                Kx && Ox.has(Kx) ? XH.forgetIframeId(rx) : (null == cH || cH(rx), XH.removeIframeById(rx))
              })), null == JH || JH(), XH.cleanupDetachedIframes()
            }
            Wr({
              type: Jx.IncrementalSnapshot,
              data: rx({
                source: tx.Mutation
              }, xx)
            })
          },
          DH = xx => Wr({
            type: Jx.IncrementalSnapshot,
            data: rx({
              source: tx.Scroll
            }, xx)
          }),
          oH = xx => Wr({
            type: Jx.IncrementalSnapshot,
            data: rx({
              source: tx.CanvasMutation
            }, xx)
          }),
          iH = new dr({
            mutationCb: SH,
            adoptedStyleSheetCb: xx => Wr({
              type: Jx.IncrementalSnapshot,
              data: rx({
                source: tx.AdoptedStyleSheet
              }, xx)
            }),
            maskAllElementAttributes: Wx,
            maskAttributeFn: Yx
          }),
          XH = new xr({
            mirror: Qr,
            mutationCb: SH,
            stylesheetManager: iH,
            recordCrossOriginIframes: ex,
            wrappedEmit: Wr
          });
        for (const rx of qx || []) rx.getMirror && rx.getMirror({
          nodeMirror: Qr,
          crossOriginIframeMirror: XH.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: XH.crossOriginIframeStyleMirror
        });
        const IH = new Gr,
          jH = null == mx ? void 0 : mx.configured;
        Fr = new ur({
          recordCanvas: lx,
          mutationCb: oH,
          win: window,
          blockClass: Dx,
          blockSelector: ox,
          mirror: Qr,
          sampling: Gx.canvas,
          dataURLOptions: Cx,
          resolutionScale: Mx,
          canvasMasking: mx
        });
        const NH = new Hr({
          mutationCb: SH,
          scrollCb: DH,
          bypassOptions: {
            blockClass: Dx,
            blockSelector: ox,
            maskTextClass: Ix,
            maskTextSelector: jx,
            inlineStylesheet: Nx,
            maskInputOptions: vx,
            dataURLOptions: Cx,
            maskTextFn: zx,
            maskInputFn: Px,
            maskAllElementAttributes: Wx,
            maskAttributeFn: Yx,
            recordCanvas: lx,
            canvasMaskingConfigured: jH,
            inlineImages: Ux,
            sampling: Gx,
            slimDOMOptions: HH,
            iframeManager: XH,
            stylesheetManager: iH,
            canvasManager: Fr,
            keepIframeSrcFn: Lx,
            processedNodeManager: IH,
            attributeFilter: wx
          },
          mirror: Qr
        });
        Yr = function() {
          let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (nx) {
            Bx(Ax);
            try {
              if (Wr({
                  type: Jx.Meta,
                  data: {
                    href: window.location.href,
                    width: NO(),
                    height: jO()
                  }
                }, Hx), Ox) return;
              null == xx || xx.cancel(), xx = void 0, iH.reset(), NH.init(), pO.forEach((xx => xx.lock()));
              let rx = null,
                Kx = [];
              try {
                rx = function(xx, Hx) {
                  const {
                    mirror: Ox = new fH,
                    blockClass: rx = "rr-block",
                    blockSelector: Kx = null,
                    maskTextClass: hx = "rr-mask",
                    maskTextSelector: cx = null,
                    inlineStylesheet: Jx = !0,
                    inlineImages: tx = !1,
                    recordCanvas: Sx = !1,
                    canvasMaskingConfigured: Dx,
                    maskAllInputs: ox = !1,
                    maskTextFn: ix,
                    maskInputFn: Xx,
                    maskAllElementAttributes: Ix = !1,
                    maskAttributeFn: jx,
                    slimDOM: Nx = !1,
                    dataURLOptions: Ax,
                    preserveWhiteSpace: fx,
                    onSerialize: Tx,
                    onIframeLoad: ax,
                    iframeLoadTimeout: Px,
                    onIframeListenerRegistered: zx,
                    onStylesheetLoad: Wx,
                    stylesheetLoadTimeout: Yx,
                    keepIframeSrcFn: Fx = () => !1,
                    maxDepth: ux,
                    inlineStylesheetBudgetRules: dx
                  } = Hx || {}, Gx = !0 === ox ? {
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
                  } : !1 === ox ? {
                    password: !0
                  } : ox, bx = rO(Nx);
                  Bx(dx);
                  try {
                    return OO(xx, {
                      doc: xx,
                      mirror: Ox,
                      blockClass: rx,
                      blockSelector: Kx,
                      maskTextClass: hx,
                      maskTextSelector: cx,
                      skipChild: !1,
                      inlineStylesheet: Jx,
                      maskInputOptions: Gx,
                      maskTextFn: ix,
                      maskInputFn: Xx,
                      maskAllElementAttributes: Ix,
                      maskAttributeFn: jx,
                      slimDOMOptions: bx,
                      dataURLOptions: Ax,
                      inlineImages: tx,
                      recordCanvas: Sx,
                      canvasMaskingConfigured: Dx,
                      preserveWhiteSpace: fx,
                      onSerialize: Tx,
                      onIframeLoad: ax,
                      iframeLoadTimeout: Px,
                      onIframeListenerRegistered: zx,
                      onStylesheetLoad: Wx,
                      stylesheetLoadTimeout: Yx,
                      keepIframeSrcFn: Fx,
                      newlyAddedElement: !1,
                      maxDepth: ux
                    })
                  } finally {
                    Zx()
                  }
                }(document, {
                  mirror: Qr,
                  blockClass: Dx,
                  blockSelector: ox,
                  maskTextClass: Ix,
                  maskTextSelector: jx,
                  inlineStylesheet: Nx,
                  maskAllInputs: vx,
                  inlineStylesheetBudgetRules: Ax,
                  maskTextFn: zx,
                  maskInputFn: Px,
                  maskAllElementAttributes: Wx,
                  maskAttributeFn: Yx,
                  slimDOM: HH,
                  dataURLOptions: Cx,
                  recordCanvas: lx,
                  canvasMaskingConfigured: jH,
                  inlineImages: Ux,
                  onSerialize(xx) {
                    zO(xx, Qr) && XH.addIframe(xx), WO(xx, Qr) && iH.trackLinkElement(xx), YO(xx) && NH.addShadowRoot(dx.shadowRoot(xx), document)
                  },
                  onIframeLoad(xx, Hx) {
                    XH.attachIframe(xx, Hx), NH.observeAttachShadow(xx)
                  },
                  onIframeListenerRegistered(xx, Hx) {
                    XH.registerLoadListenerDisposer(xx, Hx)
                  },
                  onStylesheetLoad(xx, Hx) {
                    iH.attachLinkElement(xx, Hx)
                  },
                  keepIframeSrcFn: Lx
                })
              } finally {
                Kx = xH()
              }
              if (Ox) return;
              if (!rx) return console.warn("Failed to snapshot the document");
              if (Wr({
                  type: Jx.FullSnapshot,
                  data: {
                    node: rx,
                    initialOffset: IO(window)
                  }
                }, Hx), Ox) return;
              if (pO.forEach((xx => xx.unlock())), Fr.onFullSnapshot(), Kx.length) {
                const Hx = function(xx, Hx, Ox) {
                  let rx = !1,
                    Kx = null,
                    hx = 0,
                    cx = null;
                  const Jx = () => null !== cx || xx.length > hx,
                    tx = () => {
                      const Ox = xx[hx];
                      xx[hx] = null, hx += 1, Ox && JO((() => {
                        cx = Hx.beginDeferredLinkInlining(Ox, Qr.getId(Ox))
                      }))
                    },
                    Sx = () => {
                      if (!cx) return;
                      const xx = cx;
                      let Hx = !0;
                      JO((() => {
                        Hx = xx.advance(200)
                      })), Hx && (cx = null)
                    },
                    Dx = xx => {
                      if (Kx = null, rx) return;
                      let Hx = 0;
                      do {
                        try {
                          cx || tx(), Sx()
                        } catch (xx) {
                          null == cx || cx.discard(), cx = null, OH(1)
                        }
                        Hx += 1
                      } while (!rx && Jx() && (xx ? !xx.didTimeout && xx.timeRemaining() > 5 : 10 > Hx));
                      rx || (Jx() ? Kx = sr(Dx) : Ox())
                    };
                  return Kx = sr(Dx), {
                    cancel() {
                      rx = !0, null == cx || cx.discard(), cx = null, null == Kx || Kx.cancel(), Kx = null
                    },
                    flush() {
                      if (rx) return;
                      rx = !0, null == Kx || Kx.cancel(), Kx = null;
                      let Hx = 0,
                        Dx = 0;
                      for (; Jx() && 50 > Hx;) {
                        cx || tx();
                        const Ox = cx;
                        if (Ox)
                          if (Math.floor(Ox.remainingRules() / 200) + 1 > 50 - Hx) Ox.discard(), cx = null, Dx += 1;
                          else {
                            try {
                              Sx()
                            } catch (xx) {
                              null == cx || cx.discard(), cx = null, Dx += 1
                            }
                            Hx += 1
                          }
                      }
                      if (Jx() || Dx > 0) {
                        let Hx = Dx + (null !== cx ? 1 : 0);
                        for (let Ox = hx; xx.length > Ox; Ox++) null !== xx[Ox] && (Hx += 1);
                        OH(Hx), null == cx || cx.discard(), cx = null
                      }
                      Ox()
                    }
                  }
                }(Kx, iH, (() => {
                  xx === Hx && (xx = void 0)
                }));
                xx = Hx
              }
              ex && XH.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && iH.adoptStyleSheets(document.adoptedStyleSheets, Qr.getId(document))
            } finally {
              Zx()
            }
          }
        };
        try {
          const Hx = [];
          Hx.push(hO("pagehide", (() => {
            try {
              null == xx || xx.flush()
            } catch (Hx) {}
            xx = void 0
          }), window));
          for (const xx of ["visibilitychange", "freeze", "resume"]) Hx.push(hO(xx, Qx, document));
          cH = xx => {
            const Ox = hH.get(xx);
            Ox && (Ox.forEach((xx => {
              JO(xx);
              const Ox = Hx.indexOf(xx); - 1 !== Ox && Hx.splice(Ox, 1)
            })), hH.delete(xx))
          }, JH = () => {
            for (const [Hx] of hH) {
              const Ox = Qr.qKx(Hx);
              if (Ox) try {
                Ox.contentDocument && Ox.contentDocument.defaultView || null == cH || cH(Hx)
              } catch (xx) {
                null == cH || cH(Hx)
              } else null == cH || cH(Hx)
            }
          };
          const hx = xx => {
            var Hx;
            return eO(CO)({
              mutationCb: SH,
              mousemoveCb: (xx, Hx) => Wr({
                type: Jx.IncrementalSnapshot,
                data: {
                  source: Hx,
                  positions: xx
                }
              }),
              mouseInteractionCb: xx => Wr({
                type: Jx.IncrementalSnapshot,
                data: rx({
                  source: tx.MouseInteraction
                }, xx)
              }),
              scrollCb: DH,
              viewportResizeCb: xx => Wr({
                type: Jx.IncrementalSnapshot,
                data: rx({
                  source: tx.ViewportResize
                }, xx)
              }),
              inputCb: xx => Wr({
                type: Jx.IncrementalSnapshot,
                data: rx({
                  source: tx.Input
                }, xx)
              }),
              mediaInteractionCb: xx => Wr({
                type: Jx.IncrementalSnapshot,
                data: rx({
                  source: tx.MediaInteraction
                }, xx)
              }),
              styleSheetRuleCb: xx => Wr({
                type: Jx.IncrementalSnapshot,
                data: rx({
                  source: tx.StyleSheetRule
                }, xx)
              }),
              styleDeclarationCb: xx => Wr({
                type: Jx.IncrementalSnapshot,
                data: rx({
                  source: tx.StyleDeclaration
                }, xx)
              }),
              canvasMutationCb: oH,
              fontCb: xx => Wr({
                type: Jx.IncrementalSnapshot,
                data: rx({
                  source: tx.Font
                }, xx)
              }),
              selectionCb(xx) {
                Wr({
                  type: Jx.IncrementalSnapshot,
                  data: rx({
                    source: tx.Selection
                  }, xx)
                })
              },
              customElementCb(xx) {
                Wr({
                  type: Jx.IncrementalSnapshot,
                  data: rx({
                    source: tx.CustomElement
                  }, xx)
                })
              },
              blockClass: Dx,
              ignoreClass: ix,
              ignoreSelector: Xx,
              maskTextClass: Ix,
              maskTextSelector: jx,
              maskInputOptions: vx,
              inlineStylesheet: Nx,
              sampling: Gx,
              recordDOM: nx,
              recordCanvas: lx,
              canvasMaskingConfigured: jH,
              inlineImages: Ux,
              userTriggeredOnInput: Ex,
              collectFonts: Rx,
              doc: xx,
              maskInputFn: Px,
              maskTextFn: zx,
              maskAllElementAttributes: Wx,
              maskAttributeFn: Yx,
              keepIframeSrcFn: Lx,
              blockSelector: ox,
              slimDOMOptions: HH,
              dataURLOptions: Cx,
              mirror: Qr,
              iframeManager: XH,
              stylesheetManager: iH,
              shadowDomManager: NH,
              processedNodeManager: IH,
              canvasManager: Fr,
              ignoreCSSAttributes: Vx,
              attributeFilter: wx,
              plugins: (null == qx || null === (Hx = qx.filter((xx => xx.observer))) || void 0 === Hx ? void 0 : Hx.map((xx => ({
                name: xx.name,
                observer: xx.observer,
                options: xx.options,
                callback: Hx => Wr({
                  type: Jx.Plugin,
                  data: {
                    plugin: xx.name,
                    payload: Hx
                  }
                })
              })))) || []
            }, Fx)
          };
          XH.addLoadListener((xx => {
            try {
              const Ox = Qr.getId(xx),
                rx = hx(xx.contentDocument);
              if ("function" == typeof rx && (Hx.push(rx), -1 !== Ox)) {
                let xx = hH.get(Ox);
                xx || (xx = new Set, hH.set(Ox, xx)), xx.add(rx)
              }
            } catch (Hx) {
              console.warn(Hx)
            }
          })), XH.addPageHideListener((xx => {
            const Hx = Qr.getId(xx);
            null == cH || cH(Hx), qO(xx)
          }));
          let cx = -1;
          const Sx = xx => Wr({
              type: Jx.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: xx
              }
            }),
            Ax = () => {
              var xx, Hx, Ox, rx;
              const Kx = document,
                hx = null !== (xx = null !== (Hx = null !== (Ox = null !== (rx = Kx.fullscreenElement) && void 0 !== rx ? rx : Kx.webkitFullscreenElement) && void 0 !== Ox ? Ox : Kx.mozFullScreenElement) && void 0 !== Hx ? Hx : Kx.msFullscreenElement) && void 0 !== xx ? xx : null,
                Jx = hx ? Qr.getId(hx) : -1;
              Jx !== cx && (-1 !== cx && Sx({
                id: cx,
                enter: !1
              }), cx = Jx, -1 !== Jx && Sx({
                id: Jx,
                enter: !0
              }))
            },
            fx = () => {
              if (Ox || Kx) return;
              if (Kx = !0, Yr(), Ox) return;
              const xx = hx(document);
              Ox ? "function" == typeof xx && tO([xx]) : ("function" == typeof xx && Hx.push(xx), Hx.push(hO("fullscreenchange", Ax)), Hx.push(hO("webkitfullscreenchange", Ax)), Hx.push(hO("mozfullscreenchange", Ax)), Hx.push(hO("MSFullscreenChange", Ax)), br = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? fx() : (Hx.push(hO("DOMContentLoaded", (() => {
            Wr({
              type: Jx.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === px && setTimeout(fx, 0)
          }))), Hx.push(hO("load", (() => {
            Wr({
              type: Jx.Load,
              data: {}
            }), "load" === px && fx()
          }), window))), () => {
            Ox = !0;
            try {
              null == xx || xx.flush()
            } catch (Hx) {}
            xx = void 0, tO(Hx), IH.destroy(), XH.removeLoadListener(), XH.destroy(), hH.clear(), NH.reset(), Qr.reset(), br = !1, bO = void 0
          }
        } catch (Hx) {
          console.warn(Hx)
        }
      }
      nr.addCustomEvent = (xx, Hx) => {
        if (!br) throw new Error("please add custom event after start recording");
        Wr({
          type: Jx.Custom,
          data: {
            tag: xx,
            payload: Hx
          }
        })
      }, nr.freezePage = () => {
        pO.forEach((xx => xx.freeze()))
      }, nr.takeFullSnapshot = xx => {
        if (!br) throw new Error("please take full snapshot after start recording");
        Yr(xx)
      }, nr.isRecording = () => br, nr.mirror = Qr, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var lr = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${lr.source}`, "i"), new RegExp(lr.source, "gi"), "0".repeat(32), "0".repeat(16);
      var er = Object.create(null);

      function pr(xx) {
        return pr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        }, pr(xx)
      }

      function Er(xx, Hx, Ox) {
        return (Hx = function(xx) {
          var Hx = function(xx) {
            if ("object" != pr(xx) || !xx) return xx;
            var Hx = xx[Symbol.toPrimitive];
            if (void 0 !== Hx) {
              var Ox = Hx.call(xx, "string");
              if ("object" != pr(Ox)) return Ox;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(xx)
          }(xx);
          return "symbol" == pr(Hx) ? Hx : Hx + ""
        }(Hx)) in xx ? Object.defineProperty(xx, Hx, {
          value: Ox,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : xx[Hx] = Ox, xx
      }
      er.Node = Object.create(null), er.ShadowRoot = Object.create(null), er.MutationObserver = Object.create(null), er.Element = Object.create(null);
      var Rr = class {
          constructor(xx) {
            Er(this, "fileName", void 0), Er(this, "functionName", void 0), Er(this, "lineNumber", void 0), Er(this, "columnNumber", void 0), this.fileName = xx.fileName || "", this.functionName = xx.functionName || "", this.lineNumber = xx.lineNumber, this.columnNumber = xx.columnNumber
          }
          toString() {
            const xx = this.lineNumber || "",
              Hx = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${xx}:${Hx})` : `${this.fileName}:${xx}:${Hx}`
          }
        },
        Ur = /(^|@)\S+:\d+/,
        qr = /^\s*at .*(\S+:\d+|\(native\))/m,
        Lr = /^(eval@)?(\[native code])?$/,
        Vr = {
          parse(xx) {
            return xx ? void 0 !== xx.stacktrace || void 0 !== xx["opera#sourceloc"] ? this.parseOpera(xx) : xx.stack && xx.stack.match(qr) ? this.parseV8OrIE(xx) : xx.stack ? this.parseFFOrSafari(xx) : [] : []
          },
          extractLocation(xx) {
            if (-1 === xx.indexOf(":")) return [xx];
            const Hx = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(xx.replace(/[()]/g, ""));
            if (!Hx) throw new Error(`Cannot parse given url: ${xx}`);
            return [Hx[1], Hx[2] || void 0, Hx[3] || void 0]
          },
          parseV8OrIE(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !!xx.match(qr)
            }), this).map((function(xx) {
              xx.indexOf("(eval ") > -1 && (xx = xx.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Hx = xx.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Ox = Hx.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Hx = Ox ? Hx.replace(Ox[0], "") : Hx;
              const rx = Hx.split(/\s+/).slice(1),
                Kx = this.extractLocation(Ox ? Ox[1] : rx.pop());
              return new Rr({
                functionName: rx.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Kx[0]) > -1 ? void 0 : Kx[0],
                lineNumber: Kx[1],
                columnNumber: Kx[2]
              })
            }), this)
          },
          parseFFOrSafari(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !xx.match(Lr)
            }), this).map((function(xx) {
              if (xx.indexOf(" > eval") > -1 && (xx = xx.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === xx.indexOf("@") && -1 === xx.indexOf(":")) return new Rr({
                functionName: xx
              });
              {
                const Hx = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Ox = xx.match(Hx),
                  rx = Ox && Ox[1] ? Ox[1] : void 0,
                  Kx = this.extractLocation(xx.replace(Hx, ""));
                return new Rr({
                  functionName: rx,
                  fileName: Kx[0],
                  lineNumber: Kx[1],
                  columnNumber: Kx[2]
                })
              }
            }), this)
          },
          parseOpera(xx) {
            return !xx.stacktrace || xx.message.indexOf("\n") > -1 && xx.message.split("\n").length > xx.stacktrace.split("\n").length ? this.parseOpera9(xx) : xx.stack ? this.parseOpera11(xx) : this.parseOpera10(xx)
          },
          parseOpera9(xx) {
            const Hx = /Line (\d+).*script (?:in )?(\S+)/i,
              Ox = xx.message.split("\n"),
              rx = [];
            for (let Kx = 2, hx = Ox.length; hx > Kx; Kx += 2) {
              const xx = Hx.exec(Ox[Kx]);
              xx && rx.push(new Rr({
                fileName: xx[2],
                lineNumber: parseFloat(xx[1])
              }))
            }
            return rx
          },
          parseOpera10(xx) {
            const Hx = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Ox = xx.stacktrace.split("\n"),
              rx = [];
            for (let Kx = 0, hx = Ox.length; hx > Kx; Kx += 2) {
              const xx = Hx.exec(Ox[Kx]);
              xx && rx.push(new Rr({
                functionName: xx[3] || void 0,
                fileName: xx[2],
                lineNumber: parseFloat(xx[1])
              }))
            }
            return rx
          },
          parseOpera11(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !!xx.match(Ur) && !xx.match(/^Error created at/)
            }), this).map((function(xx) {
              const Hx = xx.split("@"),
                Ox = this.extractLocation(Hx.pop());
              return new Rr({
                functionName: (Hx.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Ox[0],
                lineNumber: Ox[1],
                columnNumber: Ox[2]
              })
            }), this)
          }
        };

      function wr(xx) {
        if (!xx || !xx.outerHTML) return "";
        let Hx = "";
        for (; xx.parentElement;) {
          let Ox = xx.localName;
          if (!Ox) break;
          Ox = Ox.toLowerCase();
          const rx = xx.parentElement,
            Kx = [];
          if (rx.children && rx.children.length > 0)
            for (let xx = 0; rx.children.length > xx; xx++) {
              const Hx = rx.children[xx];
              Hx.localName && Hx.localName.toLowerCase && Hx.localName.toLowerCase() === Ox && Kx.push(Hx)
            }
          Kx.length > 1 && (Ox += `:eq(${Kx.indexOf(xx)})`), Hx = Ox + (Hx ? ">" + Hx : ""), xx = rx
        }
        return Hx
      }

      function Br(xx) {
        return Array.isArray(xx)
      }

      function Zr(xx) {
        return "object" == typeof xx && null !== xx && !Br(xx)
      }

      function gr(xx, Hx) {
        if (0 === Hx) return !0;
        const Ox = Object.keys(xx);
        for (const rx of Ox)
          if (Zr(xx[rx]) && gr(xx[rx], Hx - 1)) return !0;
        return !1
      }

      function Cr(xx, Hx) {
        const Ox = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Ox, Hx);
        const rx = [],
          Kx = [];
        return JSON.stringify(xx, (function(xx, Hx) {
          if (rx.length > 0) {
            const Ox = rx.indexOf(this);
            ~Ox ? rx.splice(Ox + 1) : rx.push(this), ~Ox ? Kx.splice(Ox, 1 / 0, xx) : Kx.push(xx), ~rx.indexOf(Hx) && (Hx = rx[0] === Hx ? "[Circular ~]" : "[Circular ~." + Kx.slice(0, rx.indexOf(Hx)).join(".") + "]")
          } else rx.push(Hx);
          if (null === Hx) return Hx;
          if (void 0 === Hx) return "undefined";
          if (Zr(hx = Hx) && Object.keys(hx).length > Ox.numOfKeysLimit || "function" == typeof hx || Zr(hx) && gr(hx, Ox.depthOfLimit)) return function(xx) {
            let Hx = xx.toString();
            return Ox.stringLengthLimit && Hx.length > Ox.stringLengthLimit && (Hx = `${Hx.slice(0,Ox.stringLengthLimit)}...`), Hx
          }(Hx);
          var hx;
          if ("bigint" == typeof Hx) return Hx.toString() + "n";
          if (Hx instanceof Event) {
            const xx = {};
            for (const Ox in Hx) {
              const rx = Hx[Ox];
              xx[Ox] = Br(rx) ? wr(rx.length ? rx[0] : null) : rx
            }
            return xx
          }
          return Hx instanceof Node ? Hx instanceof HTMLElement ? Hx ? Hx.outerHTML : "" : Hx.nodeName : Hx instanceof Error ? Hx.stack ? Hx.stack + "\nEnd of stack for Error object" : Hx.name + ": " + Hx.message : Hx
        }))
      }
      var kr = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function yr(xx, Hx, Ox) {
        const rx = Ox ? Object.assign({}, kr, Ox) : kr,
          Kx = rx.logger;
        if (!Kx) return () => {};
        let hx;
        hx = "string" == typeof Kx ? Hx[Kx] : Kx;
        let cx = 0,
          Jx = !1,
          tx = !0;
        const Sx = [];
        if (rx.level.includes("error")) {
          const Ox = Hx => {
            const Ox = Hx.message;
            xx({
              level: "error",
              trace: Vr.parse(Hx.error).map((xx => xx.toString())),
              payload: [Cr(Ox, rx.stringifyOptions)]
            })
          };
          Hx.addEventListener("error", Ox), Sx.push((() => {
            Hx.removeEventListener("error", Ox)
          }));
          const Kx = Hx => {
            let Ox, Kx;
            Hx.reason instanceof Error ? (Ox = Hx.reason, Kx = [Cr(`Uncaught (in promise) ${Ox.name}: ${Ox.message}`, rx.stringifyOptions)]) : (Ox = new Error, Kx = [Cr("Uncaught (in promise)", rx.stringifyOptions), Cr(Hx.reason, rx.stringifyOptions)]), xx({
              level: "error",
              trace: Vr.parse(Ox).map((xx => xx.toString())),
              payload: Kx
            })
          };
          Hx.addEventListener("unhandledrejection", Kx), Sx.push((() => {
            Hx.removeEventListener("unhandledrejection", Kx)
          }))
        }
        for (const ox of rx.level) Sx.push(Dx(hx, ox));
        return () => {
          tx = !1, Sx.forEach((xx => xx()))
        };

        function Dx(Hx, Ox) {
          return Hx[Ox] ? function(Kx, hx) {
            try {
              if (!(hx in Kx)) return () => {};
              const Sx = Kx[hx],
                Dx = {
                  next: Sx
                },
                ox = (Kx => function() {
                  for (var hx = arguments.length, Sx = new Array(hx), Dx = 0; Dx < hx; Dx++) Sx[Dx] = arguments[Dx];
                  if (Kx.apply(Hx, Sx), tx && !("assert" === Ox && Sx[0] || Jx)) {
                    Jx = !0;
                    try {
                      const Hx = Vr.parse(new Error).map((xx => xx.toString())).splice(1),
                        Kx = ("assert" === Ox ? Sx.slice(1) : Sx).map((xx => Cr(xx, rx.stringifyOptions)));
                      cx++, rx.lengthThreshold > cx ? xx({
                        level: Ox,
                        trace: Hx,
                        payload: Kx
                      }) : cx === rx.lengthThreshold && xx({
                        level: "warn",
                        trace: [],
                        payload: [Cr("The number of log records reached the threshold.")]
                      })
                    } catch (xx) {
                      Kx.apply(Hx, ["rrweb logger error:", xx, ...Sx])
                    } finally {
                      Jx = !1
                    }
                  }
                })((function() {
                  for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
                  return Dx.next.apply(this, Hx)
                }));
              return "function" == typeof ox && (ox.prototype = ox.prototype || {}, Object.defineProperties(ox, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Sx
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Dx
                }
              })), Kx[hx] = ox, () => {
                if (Kx[hx] === ox) return void(Kx[hx] = Dx.next);
                const xx = xx => {
                  var Hx;
                  return "function" == typeof xx ? null !== (Hx = xx.__rrweb_layer__) && void 0 !== Hx ? Hx : xx.__posthog_layer__ : void 0
                };
                let Hx = Kx[hx],
                  Ox = xx(Hx);
                for (; Ox;) {
                  if (Ox.next === ox) return void(Ox.next = Dx.next);
                  Hx = Ox.next, Ox = xx(Hx)
                }
              }
            } catch (xx) {
              return () => {}
            }
          }(Hx, Ox) : () => {}
        }
      }
      const vr = "u" > typeof window ? window : void 0,
        xK = "u" > typeof globalThis ? globalThis : vr,
        HK = null == xK ? void 0 : xK.document,
        OK = null == xK ? void 0 : xK.location;
      null != xK && xK.XMLHttpRequest && new xK.XMLHttpRequest;
      const rK = "undefined" != typeof globalThis ? globalThis : vr;
      rK && "undefined" == typeof self && (rK.self = rK), rK && "undefined" == typeof File && (rK.File = function() {});
      const KK = null != vr ? vr : {},
        hK = Object.prototype,
        cK = hK.hasOwnProperty,
        JK = hK.toString,
        tK = Array.isArray || function(xx) {
          return "[object Array]" === JK.call(xx)
        },
        SK = xx => "function" == typeof xx,
        DK = xx => xx === Object(xx) && !tK(xx),
        oK = xx => void 0 === xx,
        iK = xx => "[object String]" == JK.call(xx),
        XK = xx => null === xx,
        IK = xx => oK(xx) || XK(xx),
        jK = xx => "[object Number]" == JK.call(xx) && xx == xx,
        NK = xx => "[object Boolean]" === JK.call(xx),
        AK = xx => xx instanceof FormData;

      function fK(xx, Hx, Ox, rx, Kx) {
        return Hx > Ox && (rx.warn("min cannot be greater than max."), Hx = Ox), jK(xx) ? xx > Ox ? (rx.warn(" cannot be  greater than max: " + Ox + ". Using max value instead."), Ox) : Hx > xx ? (rx.warn(" cannot be less than min: " + Hx + ". Using min value instead."), Hx) : xx : (rx.warn(" must be a number. using max or fallback. max: " + Ox + ", fallback: " + Kx), fK(null != Kx ? Kx : Ox, Hx, Ox, rx))
      }
      var TK = class {
        constructor(xx) {
          this.C = {}, this.I = xx.I, this.R = fK(xx.bucketSize, 0, 100, xx.A), this.$ = fK(xx.refillRate, 0, this.R, xx.A), this.O = fK(xx.refillInterval, 0, 864e5, xx.A)
        }
        F(xx, Hx) {
          const Ox = Math.floor((Hx - xx.lastAccess) / this.O);
          Ox > 0 && (xx.tokens = Math.min(xx.tokens + Ox * this.$, this.R), xx.lastAccess = xx.lastAccess + Ox * this.O)
        }
        consumeRateLimit(xx) {
          var Hx;
          const Ox = Date.now(),
            rx = String(xx);
          let Kx = this.C[rx];
          return Kx ? this.F(Kx, Ox) : (Kx = {
            tokens: this.R,
            lastAccess: Ox
          }, this.C[rx] = Kx), 0 === Kx.tokens || (Kx.tokens--, 0 === Kx.tokens && (null === (Hx = this.I) || void 0 === Hx || Hx.call(this, xx)), 0 === Kx.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function aK(xx) {
        return xx ? xx.split("#")[0] : xx
      }
      const PK = "NativeGzipValidationError";
      let zK;
      const WK = xx => {
          throw function(xx, Hx) {
            const Ox = new Error(Hx);
            try {
              Object.defineProperty(Ox, "name", {
                value: xx,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (xx) {}
            return Ox
          }(PK, `Native gzip produced invalid output: ${xx}`)
        },
        YK = (FK = hx((function*(xx, Hx) {
          18 > xx.size && WK("too-short");
          const Ox = new Uint8Array(yield xx.slice(0, 10).arrayBuffer());
          var rx;
          (2 > (rx = Ox).length || 31 !== rx[0] || 139 !== rx[1] || 8 !== Ox[2]) && WK("invalid-header");
          const Kx = new DataView(yield xx.slice(xx.size - 8).arrayBuffer());
          Kx.getUint32(0, !0) !== (xx => {
            const Hx = (() => {
              if (zK) return zK;
              zK = [];
              for (let xx = 0; 256 > xx; xx++) {
                let Hx = xx;
                for (let xx = 0; 8 > xx; xx++) Hx = 1 & Hx ? 3988292384 ^ Hx >>> 1 : Hx >>> 1;
                zK[xx] = Hx >>> 0
              }
              return zK
            })();
            let Ox = 4294967295;
            for (let rx = 0; xx.length > rx; rx++) Ox = Hx[255 & (Ox ^ xx[rx])] ^ Ox >>> 8;
            return (4294967295 ^ Ox) >>> 0
          })(Hx) && WK("invalid-crc");
          const hx = Hx.length >>> 0;
          Kx.getUint32(4, !0) !== hx && WK("invalid-size")
        })), function(xx, Hx) {
          return FK.apply(this, arguments)
        });
      var FK;

      function uK() {
        return uK = hx((function*(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Hx = (new TextEncoder).encode(xx),
              Ox = new globalThis.CompressionStream("gzip"),
              Kx = Ox.writable.getWriter(),
              cx = Kx.write(Hx).then((() => Kx.close())).catch((rx = hx((function*(xx) {
                try {
                  yield Kx.abort(xx)
                } catch (xx) {}
                throw xx
              })), function(xx) {
                return rx.apply(this, arguments)
              })),
              Jx = new Response(Ox.readable).blob(),
              [tx] = yield Promise.all([Jx, cx]);
            return yield YK(tx, Hx), tx
          } catch (xx) {
            if (null == Ox ? void 0 : Ox.rethrow) throw xx;
            return Hx && console.error("Failed to gzip compress data", xx), null
          }
          var rx
        })), uK.apply(this, arguments)
      }
      const dK = "0.9.4",
        GK = {
          DEBUG: !1,
          LIB_VERSION: dK,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: dK
        },
        bK = function(xx) {
          let {
            debugEnabled: Hx
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Ox = {
            N(Ox) {
              let rx;
              try {
                rx = typeof window > "u" ? void 0 : window
              } catch (xx) {
                return
              }
              for (var Kx = arguments.length, hx = new Array(Kx > 1 ? Kx - 1 : 0), cx = 1; cx < Kx; cx++) hx[cx - 1] = arguments[cx];
              rx && (GK.DEBUG || rx.POSTHOG_DEBUG || Hx) && !oK(rx.console) && rx.console && ("__rrweb_original__" in rx.console[Ox] ? rx.console[Ox].__rrweb_original__ : rx.console[Ox])(xx, ...hx)
            },
            debug() {
              for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
              Ox.N("debug", ...Hx)
            },
            info() {
              for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
              Ox.N("log", ...Hx)
            },
            warn() {
              for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
              Ox.N("warn", ...Hx)
            },
            error() {
              for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
              Ox.N("error", ...Hx)
            },
            critical() {
              for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
              console.error(xx, ...Ox)
            },
            uninitializedWarning(xx) {
              Ox.error(`You must initialize PostHog before calling ${xx}`)
            },
            createLogger: (Hx, Ox) => bK(`${xx} ${Hx}`, Ox)
          };
          return Ox
        },
        MK = bK("[PostHog.js]"),
        QK = MK.createLogger;

      function mK(xx, Hx) {
        if (!IK(xx))
          if (tK(xx)) xx.forEach(Hx);
          else if (AK(xx)) xx.forEach(((xx, Ox) => Hx(xx, Ox)));
        else
          for (const Ox in xx) cK.call(xx, Ox) && Hx(xx[Ox], Ox)
      }

      function sK(xx, Hx, Ox, rx) {
        const {
          capture: Kx = !1,
          passive: hx = !0
        } = null != rx ? rx : {};
        null == xx || xx.addEventListener(Hx, Ox, {
          capture: Kx,
          passive: hx
        })
      }
      const nK = ["localhost", "127.0.0.1"],
        lK = xx => {
          const Hx = null == HK ? void 0 : HK.createElement("a");
          return oK(Hx) ? null : (Hx.href = xx, Hx)
        },
        eK = () => {},
        pK = xx => {
          var Hx;
          if (SK(xx)) return null !== (Hx = xx.__posthog_layer__) && void 0 !== Hx ? Hx : xx.__rrweb_layer__
        };

      function EK(xx, Hx, Ox) {
        try {
          if (!(Hx in xx)) return eK;
          const rx = {
              next: xx[Hx]
            },
            Kx = Ox((function() {
              for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
              return rx.next.apply(this, Hx)
            }));
          return SK(Kx) && (Kx.prototype = Kx.prototype || {}, Object.defineProperties(Kx, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: rx
            }
          })), xx[Hx] = Kx, () => {
            if (xx[Hx] === Kx) return void(xx[Hx] = rx.next);
            let Ox = xx[Hx],
              hx = pK(Ox);
            for (; hx;) {
              if (hx.next === Kx) return void(hx.next = rx.next);
              Ox = hx.next, hx = pK(Ox)
            }
          }
        } catch (xx) {
          return eK
        }
      }

      function RK(xx, Hx) {
        var Ox;
        const rx = function(xx) {
            try {
              return "string" == typeof xx ? new URL(xx).hostname : "url" in xx ? new URL(xx.url).hostname : xx.hostname
            } catch (xx) {
              return null
            }
          }(xx),
          Kx = {
            hostname: rx,
            isHostDenied: !1
          };
        if (!(null === (Ox = Hx.payloadHostDenyList) || void 0 === Ox ? void 0 : Ox.length) || !(null == rx ? void 0 : rx.trim().length)) return Kx;
        for (const hx of Hx.payloadHostDenyList)
          if (rx.endsWith(hx)) return {
            hostname: rx,
            isHostDenied: !0
          };
        return Kx
      }

      function UK(xx) {
        var Hx;
        const Ox = null == vr || null === (Hx = vr.location) || void 0 === Hx ? void 0 : Hx.href;
        return oK(Ox) ? void 0 : function(xx, Hx) {
          var Ox;
          const rx = null == xx || null === (Ox = xx.config) || void 0 === Ox ? void 0 : Ox.get_current_url;
          if (!SK(rx)) return Hx;
          try {
            const xx = rx(Hx);
            return iK(xx) && xx ? xx : Hx
          } catch (xx) {
            return MK.error("Error in get_current_url, falling back to window.location.href", xx), Hx
          }
        }(xx, Ox)
      }
      const qK = "$stored_person_properties",
        LK = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        VK = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        wK = [16, 15, 14, 13],
        BK = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        ZK = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        gK = /[0-9A-Za-z_]/;

      function CK(xx) {
        let Hx = 0,
          Ox = !1;
        for (let rx = xx.length - 1; rx >= 0; rx--) {
          let Kx = xx.charCodeAt(rx) - 48;
          Ox && (Kx *= 2, Kx > 9 && (Kx -= 9)), Hx += Kx, Ox = !Ox
        }
        return Hx % 10 == 0
      }
      const kK = 1e6;

      function yK(xx) {
        var Hx;
        return Math.min(kK, null !== (Hx = xx.payloadSizeLimitBytes) && void 0 !== Hx ? Hx : kK)
      }
      const vK = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: xx => xx,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: kK,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        xh = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Hh = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Oh = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        rh = xx => {
          IK(xx) || mK(Object.keys(xx), (Hx => {
            (xx => {
              const Hx = xx.toLowerCase();
              return xh.includes(Hx) || Oh.some((xx => Hx.includes(xx)))
            })(Hx) && (xx[Hx] = "redacted")
          }))
        },
        Kh = ["/s/", "/e/", "/i/"];

      function hh(xx, Hx, Ox, rx) {
        if (IK(xx)) return xx;
        let Kx = (null == Hx ? void 0 : Hx["content-length"]) || function(xx) {
          return new Blob([xx]).size
        }(xx);
        return iK(Kx) && (Kx = parseInt(Kx)), Kx > Ox ? `[SessionRecording] ${rx} body too large to record (${Kx} bytes)` : xx
      }

      function ch(xx, Hx) {
        if (IK(xx)) return xx;
        let Ox = xx;
        return function(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (IK(xx)) return !1;
          if (iK(xx)) {
            if (xx = xx.trim(), Hx ? LK.test((xx || "").replace(/[- ]/g, "")) : function(xx) {
                let Hx;
                for (VK.lastIndex = 0; Hx = VK.exec(xx);) {
                  const xx = Hx[2];
                  if (!xx) continue;
                  const Ox = xx.replace(/[- ]/g, "");
                  for (let Hx = 0; Ox.length > Hx; Hx++)
                    for (const xx of wK) {
                      const rx = Hx + xx;
                      if (Ox.length >= rx) {
                        const xx = Ox.slice(Hx, rx);
                        if (LK.test(xx) && CK(xx)) return !0
                      }
                    }
                }
                return !1
              }(xx)) return !1;
            if (Hx ? BK.test(xx) : function(xx) {
                let Hx;
                for (ZK.lastIndex = 0; Hx = ZK.exec(xx);) {
                  const xx = Hx[1],
                    Ox = Hx[3];
                  if (!(xx && Ox && gK.test(xx) && gK.test(Ox))) return !0
                }
                return !1
              }(xx)) return !1
          }
          return !0
        }(Ox, !1) || (Ox = "[SessionRecording] " + Hx + " body redacted"), mK(Hh, (xx => {
          (null == Ox ? void 0 : Ox.length) && -1 !== (null == Ox ? void 0 : Ox.indexOf(xx)) && (Ox = "[SessionRecording] " + Hx + " body redacted as might contain: " + xx)
        })), Ox
      }
      const Jh = new WeakSet,
        th = QK("[Recorder]"),
        Sh = xx => "navigation" === xx.entryType,
        Dh = xx => "resource" === xx.entryType,
        oh = () => {};

      function ih(xx, Hx) {
        var Ox;
        return Sh(Hx) && "complete" === (null === (Ox = xx.document) || void 0 === Ox ? void 0 : Ox.readyState) && Hx.loadEventEnd > 0
      }

      function Xh(xx, Hx) {
        return Hx.recordInitialRequests ? xx.performance.getEntries().filter((Ox => ih(xx, Ox) || Dh(Ox) && Hx.initiatorTypes.includes(Ox.initiatorType))) : Hx.performanceEntryTypeToObserve.includes("navigation") ? function(xx) {
          var Hx;
          return "complete" !== (null === (Hx = xx.document) || void 0 === Hx ? void 0 : Hx.readyState) ? [] : xx.performance.getEntriesByType("navigation").filter((Hx => ih(xx, Hx)))
        }(xx) : []
      }

      function Ih(xx, Hx) {
        return !!Hx && (NK(Hx) || Hx[xx])
      }

      function jh(xx) {
        if ("undefined" == typeof Request) return !1;
        if (xx instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(xx)
        } catch (xx) {
          return !1
        }
      }
      const Nh = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Ah(xx) {
        let {
          type: Hx,
          recordBody: Ox,
          headers: rx,
          url: Kx
        } = xx;

        function hx(xx) {
          const Hx = Object.keys(rx).find((xx => "content-type" === xx.toLowerCase())),
            Ox = Hx && rx[Hx];
          return xx.some((xx => null == Ox ? void 0 : Ox.toLowerCase().includes(xx)))
        }
        if (!Ox) return !1;
        if (function xx(Hx) {
            try {
              return "string" == typeof Hx ? Hx.startsWith("blob:") : Hx instanceof URL ? "blob:" === Hx.protocol : !!jh(Hx) && xx(Hx.url)
            } catch (xx) {
              return !1
            }
          }(Kx)) return !1;
        if (hx(Nh)) return !1;
        if (NK(Ox)) return !0;
        if (tK(Ox)) return hx(Ox);
        const cx = Ox[Hx];
        return NK(cx) ? cx : hx(cx)
      }

      function fh(xx, Hx, Ox, rx, Kx) {
        return Th.apply(this, arguments)
      }

      function Th() {
        return Th = hx((function*(xx, Hx, Ox, rx, Kx) {
          let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (hx > 10) return th.warn("Failed to get performance entry for request", {
            url: Ox,
            initiatorType: Hx
          }), null;
          const cx = function(xx, Hx) {
            for (let Ox = xx.length - 1; Ox >= 0; Ox -= 1)
              if (Hx(xx[Ox])) return xx[Ox]
          }(xx.performance.getEntriesByName(Ox), (xx => Dh(xx) && xx.initiatorType === Hx && (oK(rx) || xx.startTime >= rx) && (oK(Kx) || Kx >= xx.startTime)));
          return cx || (yield new Promise((xx => setTimeout(xx, 50 * hx))), fh(xx, Hx, Ox, rx, Kx, hx + 1))
        })), Th.apply(this, arguments)
      }

      function ah(xx) {
        let {
          body: Hx,
          options: Ox,
          url: rx
        } = xx;
        if (IK(Hx)) return null;
        const {
          hostname: Kx,
          isHostDenied: hx
        } = RK(rx, Ox);
        if (hx) return Kx + " is in deny list";
        if (iK(Hx)) return Hx;
        if ((xx => "u" > typeof Document && xx instanceof Document)(Hx)) return Hx.textContent;
        if (AK(Hx)) return function(xx) {
          let Hx, Ox, rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Kx = [];
          return mK(xx, (function(xx, rx) {
            oK(xx) || oK(rx) || "undefined" === rx || (Hx = encodeURIComponent((xx => xx instanceof File)(xx) ? xx.name : xx.toString()), Ox = encodeURIComponent(rx), Kx[Kx.length] = Ox + "=" + Hx)
          })), Kx.join(rx)
        }(Hx);
        if (DK(Hx)) try {
          return JSON.stringify(Hx)
        } catch (Hx) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Hx)
      }

      function Ph(xx, Hx) {
        let {
          entry: Ox,
          method: Kx,
          status: hx,
          networkRequest: cx,
          isInitial: Jx,
          start: tx,
          end: Sx,
          url: Dx,
          initiatorType: ox
        } = Hx;
        tx = Ox ? Ox.startTime : tx, Sx = Ox ? Ox.responseEnd : Sx;
        const ix = Math.floor(Date.now() - xx.performance.now()),
          Xx = Math.floor(ix + (tx || 0)),
          Ix = [rx(rx({}, Ox ? JSON.parse(JSON.stringify(Ox.toJSON())) : {
            name: Dx
          }), {}, {
            startTime: oK(tx) ? void 0 : Math.round(tx),
            endTime: oK(Sx) ? void 0 : Math.round(Sx),
            timeOrigin: ix,
            timestamp: Xx,
            method: Kx,
            initiatorType: ox || (Ox ? Ox.initiatorType : void 0),
            status: hx,
            requestHeaders: cx.requestHeaders,
            requestBody: cx.requestBody,
            responseHeaders: cx.responseHeaders,
            responseBody: cx.responseBody,
            isInitial: Jx
          })];
        if ((xx => !XK(xx) && ("navigation" === xx.entryType || "resource" === xx.entryType))(Ox))
          for (const rx of Ox.serverTiming || []) Ix.push({
            timeOrigin: ix,
            timestamp: Xx,
            startTime: Math.round(Ox.startTime),
            name: rx.name,
            duration: rx.duration,
            entryType: "serverTiming"
          });
        return Ix
      }
      const zh = ["video/", "audio/"];

      function Wh(xx) {
        return DK(xx) && SK(xx.getReader) && SK(xx.tee)
      }
      const Yh = "[SessionReplay] Timeout while trying to read body",
        Fh = "[SessionReplay] Failed to read body";

      function uh(xx) {
        return `${Fh}: ${xx}`
      }

      function dh(xx) {
        return `[SessionReplay] Body too large to record (> ${xx} bytes)`
      }

      function Gh(xx, Hx) {
        if (!Hx.streamNetworkBody) return function(xx) {
          return new Promise((Hx => {
            const Ox = setTimeout((() => Hx(Yh)), 500);
            try {
              xx.clone().text().then((xx => Hx(xx)), (xx => Hx(uh(xx)))).finally((() => clearTimeout(Ox)))
            } catch (xx) {
              clearTimeout(Ox), Hx(Fh)
            }
          }))
        }(xx);
        const Ox = yK(Hx);
        return function(xx, Hx) {
          try {
            var Ox, rx;
            const Kx = null === (Ox = xx.headers) || void 0 === Ox || null === (rx = Ox.get) || void 0 === rx ? void 0 : rx.call(Ox, "content-length");
            if (!Kx) return !1;
            const hx = parseInt(Kx, 10);
            return Number.isFinite(hx) && hx > Hx
          } catch (xx) {
            return !1
          }
        }(xx, Ox) ? Promise.resolve(dh(Ox)) : function(xx, Hx) {
          return new Promise((Ox => {
            let rx, Kx = !1;

            function hx() {
              try {
                null == rx || rx.cancel().catch((() => {}))
              } catch (xx) {}
            }

            function cx(xx) {
              Kx || (Kx = !0, clearTimeout(Jx), hx(), Ox(xx))
            }
            const Jx = setTimeout((() => cx(Yh)), 500);
            let tx;
            try {
              tx = xx.clone()
            } catch (xx) {
              return void cx(Fh)
            }
            const Sx = tx.body;
            if (!Wh(Sx) || "undefined" == typeof TextDecoder) {
              try {
                tx.text().then((xx => cx(xx)), (xx => cx(uh(xx))))
              } catch (xx) {
                cx(Fh)
              }
              return
            }
            try {
              rx = Sx.getReader()
            } catch (xx) {
              return void cx(Fh)
            }
            const Dx = [];
            let ox = 0;
            ! function xx() {
              rx.read().then((Ox => {
                let {
                  done: rx,
                  value: Jx
                } = Ox;
                if (Kx) hx();
                else if (rx) cx((new TextDecoder).decode(function(xx, Hx) {
                  const Ox = new Uint8Array(Hx);
                  let rx = 0;
                  for (const Kx of xx) Ox.set(Kx, rx), rx += Kx.byteLength;
                  return Ox
                }(Dx, ox)));
                else {
                  if (Jx) {
                    if (ox + Jx.byteLength > Hx) return void cx(dh(Hx));
                    ox += Jx.byteLength, Dx.push(Jx)
                  }
                  xx()
                }
              }), (xx => cx(uh(xx))))
            }()
          }))
        }(xx, Ox)
      }

      function bh(xx) {
        return Mh.apply(this, arguments)
      }

      function Mh() {
        return (Mh = hx((function*(xx) {
          let {
            r: Hx,
            options: Ox,
            url: rx
          } = xx;
          const {
            hostname: Kx,
            isHostDenied: hx
          } = RK(rx, Ox);
          return hx ? Promise.resolve(Kx + " is in deny list") : Gh(Hx, Ox)
        }))).apply(this, arguments)
      }

      function Qh(xx) {
        return mh.apply(this, arguments)
      }

      function mh() {
        return (mh = hx((function*(xx) {
          let {
            r: Hx,
            options: Ox,
            url: rx
          } = xx;
          const Kx = function(xx) {
            let {
              r: Hx,
              options: Ox,
              url: rx
            } = xx;
            var Kx;
            if ("chunked" === Hx.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const hx = null === (Kx = Hx.headers.get("Content-Type")) || void 0 === Kx ? void 0 : Kx.toLowerCase(),
              cx = zh.some((xx => null == hx ? void 0 : hx.startsWith(xx)));
            if (hx && cx) return `Content-Type ${hx} is not supported`;
            const {
              hostname: Jx,
              isHostDenied: tx
            } = RK(rx, Ox);
            return tx ? Jx + " is in deny list" : null
          }({
            r: Hx,
            options: Ox,
            url: rx
          });
          return XK(Kx) ? Gh(Hx, Ox) : Promise.resolve(Kx)
        }))).apply(this, arguments)
      }
      let sh = null;

      function nh(xx, Hx, Ox) {
        if (!("performance" in Hx)) return () => {};
        if (sh) return th.warn("Network observer already initialised, doing nothing"), () => {};
        const Kx = Ox ? Object.assign({}, vK, Ox) : vK;
        let cx = !0,
          Jx = !1;
        const tx = Hx => {
            if (!cx) return;
            const Ox = [];
            let hx = !1;
            Hx.requests.forEach((xx => {
              const Hx = "serverTiming" === xx.entryType;
              if (Hx && hx) return;
              let rx;
              try {
                rx = Kx.maskRequestFn(xx)
              } catch (xx) {
                return Jx || (Jx = !0, th.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Hx || (hx = !0))
              }
              Hx || (hx = !rx || (xx => !!xx && Jh.has(xx))(rx)), rx && Ox.push(rx)
            })), Ox.length > 0 && xx(rx(rx({}, Hx), {}, {
              requests: Ox
            }))
          },
          Sx = function(xx, Hx, Ox) {
            try {
              xx({
                requests: Xh(Hx, Ox).flatMap((xx => Ph(Hx, {
                  entry: xx,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (xx) {
              th.error("Failed to capture initial performance entries for network capture", xx)
            }
            const rx = Hx.PerformanceObserver,
              Kx = null == rx ? void 0 : rx.supportedEntryTypes;
            if (!rx || !tK(Kx)) return;
            const hx = Kx.filter((xx => Ox.performanceEntryTypeToObserve.includes(xx)));
            if (!hx.length) return;
            const cx = new rx((rx => {
              xx({
                requests: rx.getEntries().filter((xx => Sh(xx) || Dh(xx) && Ox.initiatorTypes.includes(xx.initiatorType) && (xx => !Ox.recordBody && !Ox.recordHeaders || "xmlhttprequest" !== xx.initiatorType && "fetch" !== xx.initiatorType)(xx))).flatMap((xx => Ph(Hx, {
                  entry: xx,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return cx.observe({
              entryTypes: hx
            }), () => {
              cx.disconnect()
            }
          }(tx, Hx, Kx),
          Dx = Kx.recordHeaders || Kx.recordBody;
        if (!Sx && !Dx) return cx = !1, oh;
        let ox = () => {},
          ix = () => {};
        return Dx && (ox = function(xx, Hx, Ox) {
          if (!Ox.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const rx = Ih("request", Ox.recordHeaders),
            Kx = Ih("response", Ox.recordHeaders),
            hx = EK(Hx.XMLHttpRequest.prototype, "open", (hx => function(cx, Jx) {
              let tx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Sx = arguments.length > 3 ? arguments[3] : void 0,
                Dx = arguments.length > 4 ? arguments[4] : void 0;
              const ox = this;
              try {
                const hx = new Request(Jx),
                  tx = {};
                let Sx, Dx;
                const ix = {},
                  Xx = ox.setRequestHeader.bind(ox);
                ox.setRequestHeader = (xx, Hx) => (ix[xx] = Hx, Xx(xx, Hx)), rx && (tx.requestHeaders = ix);
                const Ix = ox.send.bind(ox);
                ox.send = xx => (Ah({
                  type: "request",
                  headers: ix,
                  url: Jx,
                  recordBody: Ox.recordBody
                }) && (tx.requestBody = ah({
                  body: xx,
                  options: Ox,
                  url: Jx
                })), Sx = Hx.performance.now(), Ix(xx));
                const jx = () => {
                    ox.removeEventListener("readystatechange", Nx), ox.removeEventListener("error", jx), ox.removeEventListener("abort", jx), ox.removeEventListener("timeout", jx)
                  },
                  Nx = () => {
                    if (ox.readyState !== ox.DONE) return;
                    jx(), Dx = Hx.performance.now();
                    const rx = {};
                    ox.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((xx => {
                      const Hx = xx.split(": "),
                        Ox = Hx.shift(),
                        Kx = Hx.join(": ");
                      Ox && (rx[Ox] = Kx)
                    })), Kx && (tx.responseHeaders = rx), Ah({
                      type: "response",
                      headers: rx,
                      url: Jx,
                      recordBody: Ox.recordBody
                    }) && (tx.responseBody = ah({
                      body: ox.response,
                      options: Ox,
                      url: Jx
                    })), fh(Hx, "xmlhttprequest", hx.url, Sx, Dx).then((Ox => {
                      xx({
                        requests: Ph(Hx, {
                          entry: Ox,
                          method: cx,
                          status: null == ox ? void 0 : ox.status,
                          networkRequest: tx,
                          start: Sx,
                          end: Dx,
                          url: Jx.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                ox.addEventListener("readystatechange", Nx), ox.addEventListener("error", jx), ox.addEventListener("abort", jx), ox.addEventListener("timeout", jx)
              } catch (xx) {
                th.error("Failed to instrument XHR for network capture", xx)
              }
              hx.call(ox, cx, Jx.toString(), tx, Sx, Dx)
            }));
          return () => {
            hx()
          }
        }(tx, Hx, Kx), ix = !0 === Kx.captureFetchSynchronously ? function(xx, Hx, Ox) {
          if (!Ox.initiatorTypes.includes("fetch")) return () => {};
          const rx = Ih("request", Ox.recordHeaders),
            Kx = Ih("response", Ox.recordHeaders),
            cx = EK(Hx, "fetch", (cx => function(Jx, tx) {
              let Sx;
              try {
                Sx = new Request(Jx, tx)
              } catch (xx) {
                th.error("Failed to instrument fetch for network capture", xx);
                try {
                  return Promise.resolve(cx(Jx, tx))
                } catch (xx) {
                  return new Promise(((Ox, rx) => rx(xx)))
                }
              }
              const Dx = {};
              let ox, ix;
              const Xx = hx((function*() {
                  try {
                    const xx = {};
                    Sx.headers.forEach(((Hx, Ox) => {
                      xx[Ox] = Hx
                    })), rx && (Dx.requestHeaders = xx), !Wh(null == tx ? void 0 : tx.body) && Ah({
                      type: "request",
                      headers: xx,
                      url: Jx,
                      recordBody: Ox.recordBody
                    }) && (Dx.requestBody = yield bh({
                      r: Sx,
                      options: Ox,
                      url: Jx
                    }))
                  } catch (xx) {
                    th.error("Failed to record fetch request for network capture", xx)
                  }
                }))(),
                Ix = (jx = hx((function*(xx) {
                  try {
                    const Hx = {};
                    xx.headers.forEach(((xx, Ox) => {
                      Hx[Ox] = xx
                    })), Kx && (Dx.responseHeaders = Hx), Ah({
                      type: "response",
                      headers: Hx,
                      url: Jx,
                      recordBody: Ox.recordBody
                    }) && (Dx.responseBody = yield Qh({
                      r: xx,
                      options: Ox,
                      url: Jx
                    }))
                  } catch (xx) {
                    th.error("Failed to record fetch response for network capture", xx)
                  }
                })), function(xx) {
                  return jx.apply(this, arguments)
                });
              var jx;
              try {
                ox = Hx.performance.now()
              } catch (xx) {}
              let Nx;
              try {
                Nx = jh(Jx) ? cx(Sx) : cx(Jx, tx)
              } catch (xx) {
                Nx = new Promise(((Ox, rx) => rx(xx)))
              }
              const Ax = Promise.resolve(Nx).then((xx => {
                try {
                  ix = Hx.performance.now()
                } catch (xx) {}
                return {
                  status: "fulfilled",
                  response: xx
                }
              }), (xx => ({
                status: "rejected",
                error: xx
              })));
              return hx((function*() {
                let Ox;
                try {
                  yield Xx;
                  const xx = yield Ax;
                  if ("rejected" === xx.status) throw xx.error;
                  return Ox = xx.response, yield Ix(Ox), Ox
                } finally {
                  (rx = Ox, fh(Hx, "fetch", Sx.url, ox, ix).then((Ox => {
                    xx({
                      requests: Ph(Hx, {
                        entry: Ox,
                        method: Sx.method,
                        status: null == rx ? void 0 : rx.status,
                        networkRequest: Dx,
                        start: ox,
                        end: ix,
                        url: Sx.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var rx
              }))()
            }));
          return () => {
            cx()
          }
        }(tx, Hx, Kx) : function(xx, Hx, Ox) {
          if (!Ox.initiatorTypes.includes("fetch")) return () => {};
          const rx = Ih("request", Ox.recordHeaders),
            Kx = Ih("response", Ox.recordHeaders),
            cx = EK(Hx, "fetch", (cx => function() {
              var Jx = hx((function*(hx, Jx) {
                let tx, Sx;
                try {
                  tx = new Request(hx, Jx)
                } catch (xx) {
                  return th.error("Failed to instrument fetch for network capture", xx), cx(hx, Jx)
                }
                const Dx = {};
                let ox, ix;
                try {
                  try {
                    const xx = {};
                    tx.headers.forEach(((Hx, Ox) => {
                      xx[Ox] = Hx
                    })), rx && (Dx.requestHeaders = xx), !Wh(null == Jx ? void 0 : Jx.body) && Ah({
                      type: "request",
                      headers: xx,
                      url: hx,
                      recordBody: Ox.recordBody
                    }) && (Dx.requestBody = yield bh({
                      r: tx,
                      options: Ox,
                      url: hx
                    }))
                  } catch (xx) {
                    th.error("Failed to record fetch request for network capture", xx)
                  }
                  ox = Hx.performance.now(), Sx = jh(hx) ? yield cx(tx): yield cx(hx, Jx), ix = Hx.performance.now();
                  try {
                    const xx = {};
                    Sx.headers.forEach(((Hx, Ox) => {
                      xx[Ox] = Hx
                    })), Kx && (Dx.responseHeaders = xx), Ah({
                      type: "response",
                      headers: xx,
                      url: hx,
                      recordBody: Ox.recordBody
                    }) && (Dx.responseBody = yield Qh({
                      r: Sx,
                      options: Ox,
                      url: hx
                    }))
                  } catch (xx) {
                    th.error("Failed to record fetch response for network capture", xx)
                  }
                  return Sx
                } finally {
                  fh(Hx, "fetch", tx.url, ox, ix).then((Ox => {
                    xx({
                      requests: Ph(Hx, {
                        entry: Ox,
                        method: tx.method,
                        status: null == Sx ? void 0 : Sx.status,
                        networkRequest: Dx,
                        start: ox,
                        end: ix,
                        url: tx.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(xx, Hx) {
                return Jx.apply(this, arguments)
              }
            }()));
          return () => {
            cx()
          }
        }(tx, Hx, Kx)), sh = () => {
          cx = !1, null == Sx || Sx(), ox(), ix(), sh = null
        }, sh
      }
      const lh = "$replay_override_sampling",
        eh = "$replay_override_linked_flag",
        ph = "$replay_override_url_trigger",
        Eh = "$replay_override_event_trigger",
        Rh = "$session_is_sampled",
        Uh = "$session_recording_url_trigger_activated_session",
        qh = "$session_recording_event_trigger_activated_session",
        Lh = "$posthog_sr_group_event_trigger_",
        Vh = "$posthog_sr_group_url_trigger_",
        wh = "$sess_rec_flush_size",
        Bh = "$sdk_debug_replay_event_trigger_status",
        Zh = "$sdk_debug_replay_linked_flag_trigger_status",
        gh = "$sdk_debug_replay_matched_recording_trigger_groups",
        Ch = "$sdk_debug_replay_pending_trigger_conditions",
        kh = "$sdk_debug_replay_remote_trigger_matching_config",
        yh = "$sdk_debug_replay_trigger_groups_count",
        vh = "$sdk_debug_replay_url_trigger_status",
        xc = "$sdk_debug_rrweb_attached",
        Hc = "$sdk_debug_rrweb_start_attempted",
        Oc = "$session_recording_start_reason",
        rc = "disabled",
        Kc = "sampled",
        hc = "active",
        cc = "buffering",
        Jc = "paused",
        tc = "rrweb_error",
        Sc = "trigger_activated",
        Dc = "trigger_pending",
        oc = "trigger_disabled";

      function ic(xx, Hx, Ox, rx, Kx, hx) {
        return 0 === Hx ? oc : (null == xx ? void 0 : xx.get_property(Ox ? rx + Ox : Kx)) === hx ? Sc : Dc
      }

      function Xc(xx, Hx, Ox) {
        return Hx.some((Hx => {
          var rx;
          return "regex" === Hx.matching && (null !== (rx = null == Ox ? void 0 : Ox.get(Hx.url)) && void 0 !== rx ? rx : new RegExp(Hx.url)).test(xx)
        }))
      }

      function Ic(xx) {
        return xx.includes("trigger_activated") ? Sc : xx.includes("trigger_pending") ? Dc : oc
      }

      function jc(xx) {
        const Hx = new Set(xx);
        switch (Hx.delete(oc), Hx.size) {
          case 0:
            return oc;
          case 1:
            return Array.from(Hx)[0];
          default:
            return Dc
        }
      }
      var Nc = class {
          constructor(xx) {
            this.q = xx
          }
          triggerStatus(xx) {
            return Ic(this.q.map((Hx => Hx.triggerStatus(xx))))
          }
          triggerStatusNoSideEffects(xx) {
            return Ic(this.q.map((Hx => Hx.triggerStatusNoSideEffects(xx))))
          }
          stop() {
            this.q.forEach((xx => xx.stop()))
          }
        },
        Ac = class {
          constructor(xx) {
            this.q = xx
          }
          triggerStatus(xx) {
            return jc(this.q.map((Hx => Hx.triggerStatus(xx))))
          }
          triggerStatusNoSideEffects(xx) {
            return jc(this.q.map((Hx => Hx.triggerStatusNoSideEffects(xx))))
          }
          stop() {
            this.q.forEach((xx => xx.stop()))
          }
        },
        fc = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Sc
          }
          stop() {}
        };
      const Tc = xx => "sessionRecording" in xx;
      var ac = class {
          constructor(xx, Hx) {
            this._instance = xx, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Hx
          }
          onConfig(xx) {
            var Hx, Ox;
            this.j = (Tc(xx) ? DK(xx.sessionRecording) ? null === (Hx = xx.sessionRecording) || void 0 === Hx ? void 0 : Hx.urlTriggers : [] : null == xx ? void 0 : xx.urlTriggers) || [], this.B = (Tc(xx) ? DK(xx.sessionRecording) ? null === (Ox = xx.sessionRecording) || void 0 === Ox ? void 0 : Ox.urlBlocklist : [] : null == xx ? void 0 : xx.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const xx of this.j)
              if ("regex" === xx.matching && !this.H.has(xx.url)) try {
                this.H.set(xx.url, new RegExp(xx.url))
              } catch (Hx) {
                MK.error("Invalid URL trigger regex pattern:", xx.url, Hx)
              }
            for (const xx of this.B)
              if ("regex" === xx.matching && !this.U.has(xx.url)) try {
                this.U.set(xx.url, new RegExp(xx.url))
              } catch (Hx) {
                MK.error("Invalid URL blocklist regex pattern:", xx.url, Hx)
              }
          }
          onRemoteConfig(xx) {
            this.onConfig(xx)
          }
          Z(xx) {
            return ic(this._instance, this.j.length, this.V, Vh, Uh, xx)
          }
          triggerStatus(xx) {
            const Hx = this.triggerStatusNoSideEffects(xx);
            return this._instance.register_for_session({
              [vh]: Hx
            }), Hx
          }
          triggerStatusNoSideEffects(xx) {
            return this.Z(xx)
          }
          isCurrentUrlBlocked() {
            const xx = UK(this._instance);
            if (!xx) return !1;
            try {
              return Xc(xx, this.B, this.U)
            } catch (xx) {
              return !0
            }
          }
          checkUrlBlocklist(xx, Hx) {
            const Ox = UK(this._instance);
            if (!Ox) return;
            if (Ox === this.W) return;
            this.W = Ox;
            const rx = this.urlBlocked,
              Kx = Xc(Ox, this.B, this.U);
            rx && Kx || (Kx && !rx ? xx() : !Kx && rx && Hx())
          }
          checkUrlTriggerConditions(xx, Hx, Ox, rx) {
            const Kx = UK(this._instance);
            if (!Kx) return;
            if (Kx === this.W) return;
            this.W = Kx;
            const hx = this.urlBlocked,
              cx = Xc(Kx, this.B, this.U);
            cx && !hx ? xx() : !cx && hx && Hx();
            const Jx = this.Z(rx) === Sc,
              tx = Xc(Kx, this.j, this.H);
            !Jx && tx && Ox("url", Kx)
          }
          stop() {
            this.W = ""
          }
        },
        Pc = class {
          constructor(xx) {
            this._instance = xx, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const xx = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Zh]: xx
            }), xx
          }
          triggerStatusNoSideEffects() {
            let xx = Dc;
            return IK(this.linkedFlag) && (xx = oc), this.linkedFlagSeen && (xx = Sc), xx
          }
          onConfig(xx, Hx) {
            var Ox;
            if (this.linkedFlag = (Tc(xx) ? DK(xx.sessionRecording) ? null === (Ox = xx.sessionRecording) || void 0 === Ox ? void 0 : Ox.linkedFlag : null : null == xx ? void 0 : xx.linkedFlag) || null, !IK(this.linkedFlag) && !this.linkedFlagSeen) {
              const xx = iK(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Ox = iK(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((rx, Kx) => {
                let hx = !1;
                if (DK(Kx) && xx in Kx) {
                  const Hx = Kx[xx];
                  hx = NK(Hx) ? !0 === Hx : Ox ? Hx === Ox : !!Hx
                }
                const cx = hx && !this.linkedFlagSeen;
                this.linkedFlagSeen = hx, cx && Hx(xx, Ox)
              }))
            }
          }
          onRemoteConfig(xx, Hx) {
            this.onConfig(xx, Hx)
          }
          stop() {
            this.J()
          }
        },
        zc = class {
          constructor(xx, Hx) {
            this._instance = xx, this.K = [], this.V = Hx
          }
          onConfig(xx) {
            var Hx;
            this.K = (Tc(xx) ? DK(xx.sessionRecording) ? null === (Hx = xx.sessionRecording) || void 0 === Hx ? void 0 : Hx.eventTriggers : [] : null == xx ? void 0 : xx.eventTriggers) || []
          }
          onRemoteConfig(xx) {
            this.onConfig(xx)
          }
          X(xx) {
            return ic(this._instance, this.K.length, this.V, Lh, qh, xx)
          }
          triggerStatus(xx) {
            const Hx = this.triggerStatusNoSideEffects(xx);
            return this._instance.register_for_session({
              [Bh]: Hx
            }), Hx
          }
          triggerStatusNoSideEffects(xx) {
            return this.X(xx)
          }
          checkEventTriggerConditions(xx, Hx, Ox) {
            if (0 === this.K.length) return;
            const rx = this.X(Ox) === Sc,
              Kx = this.K.includes(xx);
            !rx && Kx && Hx("event", xx)
          }
          stop() {}
        },
        Wc = class {
          constructor(xx, Hx, Ox) {
            if (this._instance = xx, this.group = Hx, this.Y = new ac(xx, Hx.id), this.tt = new zc(xx, Hx.id), this.et = new Pc(xx), Hx.conditions.events && Hx.conditions.events.length > 0 || Hx.conditions.urls && Hx.conditions.urls.length > 0 || Hx.conditions.flag) {
              const xx = (Hx.conditions.events || []).map((xx => xx.name)),
                rx = {
                  urlTriggers: Hx.conditions.urls || [],
                  eventTriggers: xx,
                  linkedFlag: Hx.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(rx), this.tt.onConfig(rx), this.et.onConfig(rx, Ox);
              const Kx = [this.tt, this.Y, this.et];
              this.nt = "any" === Hx.conditions.matchType ? new Nc(Kx) : new Ac(Kx)
            } else this.nt = new fc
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
                status: Hx
              } = xx;
              return Hx === Dc
            })).map((xx => {
              let {
                label: Hx
              } = xx;
              return Hx
            }))
          }
          checkEventTriggerConditions(xx, Hx, Ox) {
            this.tt.checkEventTriggerConditions(xx, Hx, Ox)
          }
          checkUrlTriggerConditions(xx, Hx, Ox, rx) {
            this.Y.checkUrlTriggerConditions(xx, Hx, Ox, rx)
          }
          activateTrigger(xx, Hx) {
            var Ox;
            const rx = "url" === xx ? Vh + this.group.id : Lh + this.group.id;
            null === (Ox = this._instance.persistence) || void 0 === Ox || Ox.register({
              [rx]: Hx
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Yc(xx) {
        if (xx.rrwebError) return tc;
        if (!xx.receivedFlags) return cc;
        if (!xx.isRecordingEnabled) return rc;
        if (xx.urlTriggerMatching.urlBlocked) return Jc;
        const Hx = !0 === xx.isSampled,
          Ox = new Nc([xx.eventTriggerMatching, xx.urlTriggerMatching, xx.linkedFlagMatching]).triggerStatus(xx.sessionId);
        return Hx ? Kc : "trigger_activated" === Ox ? hc : "trigger_pending" === Ox ? cc : !1 === xx.isSampled ? rc : hc
      }

      function Fc(xx) {
        if (xx.rrwebError) return tc;
        if (!xx.receivedFlags) return cc;
        if (!xx.isRecordingEnabled) return rc;
        if (xx.urlTriggerMatching.urlBlocked) return Jc;
        const Hx = new Ac([xx.eventTriggerMatching, xx.urlTriggerMatching, xx.linkedFlagMatching]).triggerStatus(xx.sessionId),
          Ox = Hx !== oc,
          rx = NK(xx.isSampled);
        return Ox && "trigger_pending" === Hx ? cc : Ox && "trigger_disabled" === Hx || rx && !xx.isSampled ? rc : !0 === xx.isSampled ? Kc : hc
      }

      function uc() {
        const xx = [];
        return function(Hx, Ox) {
          if (DK(Ox) || tK(Ox)) {
            for (; xx.length > 0 && xx[xx.length - 1] !== this;) xx.pop();
            return xx.includes(Ox) ? "[Circular]" : (xx.push(Ox), Ox)
          }
          return Ox
        }
      }

      function dc(xx) {
        try {
          const Hx = JSON.stringify(xx, uc());
          return Hx ? new Blob([Hx]).size : 0
        } catch (xx) {
          return -1
        }
      }

      function Gc(xx) {
        if (XK(xx)) return 4;
        if (oK(xx)) return 0;
        switch (typeof xx) {
          case "string":
            return xx.length + 2;
          case "number":
            return String(xx).length;
          case "boolean":
            return xx ? 4 : 5;
          case "object": {
            if (tK(xx)) {
              let Hx = 2;
              for (let Ox = 0; xx.length > Ox; Ox++) {
                Ox > 0 && (Hx += 1);
                const rx = xx[Ox];
                Hx += oK(rx) || XK(rx) ? 4 : Gc(rx)
              }
              return Hx
            }
            const Hx = xx;
            let Ox = 2,
              rx = !0;
            for (const xx in Hx) {
              if (!{}.hasOwnProperty.call(Hx, xx)) continue;
              const Kx = Hx[xx];
              oK(Kx) || (rx || (Ox += 1), rx = !1, Ox += xx.length + 3 + Gc(Kx))
            }
            return Ox
          }
          default:
            return 0
        }
      }

      function bc(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (xx.size >= Hx && xx.data.length > 1) {
          const Hx = Math.floor(xx.data.length / 2),
            Ox = xx.sizes.slice(0, Hx),
            rx = xx.sizes.slice(Hx);
          return [bc({
            size: Ox.reduce(((xx, Hx) => xx + Hx), 0),
            data: xx.data.slice(0, Hx),
            sizes: Ox,
            sessionId: xx.sessionId,
            windowId: xx.windowId
          }), bc({
            size: rx.reduce(((xx, Hx) => xx + Hx), 0),
            data: xx.data.slice(Hx),
            sizes: rx,
            sessionId: xx.sessionId,
            windowId: xx.windowId
          })].flatMap((xx => xx))
        }
        return [xx]
      }
      var Mc = Uint8Array,
        Qc = Uint16Array,
        mc = Uint32Array,
        sc = new Mc([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        nc = new Mc([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        lc = new Mc([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        ec = function(xx, Hx) {
          for (var Ox = new Qc(31), rx = 0; 31 > rx; ++rx) Ox[rx] = Hx += 1 << xx[rx - 1];
          var Kx = new mc(Ox[30]);
          for (rx = 1; 30 > rx; ++rx)
            for (var hx = Ox[rx]; Ox[rx + 1] > hx; ++hx) Kx[hx] = hx - Ox[rx] << 5 | rx;
          return [Ox, Kx]
        },
        pc = ec(sc, 2),
        Ec = pc[1];
      pc[0][28] = 258, Ec[258] = 28;
      for (var Rc = ec(nc, 0)[1], Uc = new Qc(32768), qc = 0; 32768 > qc; ++qc) {
        var Lc = (43690 & qc) >>> 1 | (21845 & qc) << 1;
        Uc[qc] = ((65280 & (Lc = (61680 & (Lc = (52428 & Lc) >>> 2 | (13107 & Lc) << 2)) >>> 4 | (3855 & Lc) << 4)) >>> 8 | (255 & Lc) << 8) >>> 1
      }
      var Vc = function(xx, Hx, Ox) {
          for (var rx = xx.length, Kx = 0, hx = new Qc(Hx); rx > Kx; ++Kx) ++hx[xx[Kx] - 1];
          var cx, Jx = new Qc(Hx);
          for (Kx = 0; Hx > Kx; ++Kx) Jx[Kx] = Jx[Kx - 1] + hx[Kx - 1] << 1;
          if (Ox) {
            cx = new Qc(1 << Hx);
            var tx = 15 - Hx;
            for (Kx = 0; rx > Kx; ++Kx)
              if (xx[Kx])
                for (var Sx = Kx << 4 | xx[Kx], Dx = Hx - xx[Kx], ox = Jx[xx[Kx] - 1]++ << Dx, ix = ox | (1 << Dx) - 1; ix >= ox; ++ox) cx[Uc[ox] >>> tx] = Sx
          } else
            for (cx = new Qc(rx), Kx = 0; rx > Kx; ++Kx) cx[Kx] = Uc[Jx[xx[Kx] - 1]++] >>> 15 - xx[Kx];
          return cx
        },
        wc = new Mc(288);
      for (qc = 0; 144 > qc; ++qc) wc[qc] = 8;
      for (qc = 144; 256 > qc; ++qc) wc[qc] = 9;
      for (qc = 256; 280 > qc; ++qc) wc[qc] = 7;
      for (qc = 280; 288 > qc; ++qc) wc[qc] = 8;
      var Bc = new Mc(32);
      for (qc = 0; 32 > qc; ++qc) Bc[qc] = 5;
      var Zc = Vc(wc, 9, 0),
        gc = Vc(Bc, 5, 0),
        Cc = function(xx) {
          return (xx / 8 | 0) + (7 & xx && 1)
        },
        kc = function(xx, Hx, Ox) {
          (null == Hx || 0 > Hx) && (Hx = 0), (null == Ox || Ox > xx.length) && (Ox = xx.length);
          var rx = new(xx instanceof Qc ? Qc : xx instanceof mc ? mc : Mc)(Ox - Hx);
          return rx.set(xx.subarray(Hx, Ox)), rx
        },
        yc = function(xx, Hx, Ox) {
          var rx = Hx / 8 | 0;
          xx[rx] |= Ox <<= 7 & Hx, xx[rx + 1] |= Ox >>> 8
        },
        vc = function(xx, Hx, Ox) {
          var rx = Hx / 8 | 0;
          xx[rx] |= Ox <<= 7 & Hx, xx[rx + 1] |= Ox >>> 8, xx[rx + 2] |= Ox >>> 16
        },
        xJ = function(xx, Hx) {
          for (var Ox = [], rx = 0; xx.length > rx; ++rx) xx[rx] && Ox.push({
            s: rx,
            f: xx[rx]
          });
          var Kx = Ox.length,
            hx = Ox.slice();
          if (!Kx) return [new Mc(0), 0];
          if (1 == Kx) {
            var cx = new Mc(Ox[0].s + 1);
            return cx[Ox[0].s] = 1, [cx, 1]
          }
          Ox.sort((function(xx, Hx) {
            return xx.f - Hx.f
          })), Ox.push({
            s: -1,
            f: 25001
          });
          var Jx = Ox[0],
            tx = Ox[1],
            Sx = 0,
            Dx = 1,
            ox = 2;
          for (Ox[0] = {
              s: -1,
              f: Jx.f + tx.f,
              l: Jx,
              r: tx
            }; Dx != Kx - 1;) Jx = Ox[Ox[ox].f > Ox[Sx].f ? Sx++ : ox++], tx = Ox[Sx != Dx && Ox[ox].f > Ox[Sx].f ? Sx++ : ox++], Ox[Dx++] = {
            s: -1,
            f: Jx.f + tx.f,
            l: Jx,
            r: tx
          };
          var ix = hx[0].s;
          for (rx = 1; Kx > rx; ++rx) hx[rx].s > ix && (ix = hx[rx].s);
          var Xx = new Qc(ix + 1),
            Ix = HJ(Ox[Dx - 1], Xx, 0);
          if (Ix > Hx) {
            rx = 0;
            var jx = 0,
              Nx = Ix - Hx,
              Ax = 1 << Nx;
            for (hx.sort((function(xx, Hx) {
                return Xx[Hx.s] - Xx[xx.s] || xx.f - Hx.f
              })); Kx > rx; ++rx) {
              var fx = hx[rx].s;
              if (Hx >= Xx[fx]) break;
              jx += Ax - (1 << Ix - Xx[fx]), Xx[fx] = Hx
            }
            for (jx >>>= Nx; jx > 0;) {
              var Tx = hx[rx].s;
              Hx > Xx[Tx] ? jx -= 1 << Hx - Xx[Tx]++ - 1 : ++rx
            }
            for (; rx >= 0 && jx; --rx) {
              var ax = hx[rx].s;
              Xx[ax] == Hx && (--Xx[ax], ++jx)
            }
            Ix = Hx
          }
          return [new Mc(Xx), Ix]
        },
        HJ = function(xx, Hx, Ox) {
          return -1 == xx.s ? Math.max(HJ(xx.l, Hx, Ox + 1), HJ(xx.r, Hx, Ox + 1)) : Hx[xx.s] = Ox
        },
        OJ = function(xx) {
          for (var Hx = xx.length; Hx && !xx[--Hx];);
          for (var Ox = new Qc(++Hx), rx = 0, Kx = xx[0], hx = 1, cx = function(xx) {
              Ox[rx++] = xx
            }, Jx = 1; Hx >= Jx; ++Jx)
            if (xx[Jx] == Kx && Jx != Hx) ++hx;
            else {
              if (!Kx && hx > 2) {
                for (; hx > 138; hx -= 138) cx(32754);
                hx > 2 && (cx(hx > 10 ? hx - 11 << 5 | 28690 : hx - 3 << 5 | 12305), hx = 0)
              } else if (hx > 3) {
                for (cx(Kx), --hx; hx > 6; hx -= 6) cx(8304);
                hx > 2 && (cx(hx - 3 << 5 | 8208), hx = 0)
              }
              for (; hx--;) cx(Kx);
              hx = 1, Kx = xx[Jx]
            } return [Ox.subarray(0, rx), Hx]
        },
        rJ = function(xx, Hx) {
          for (var Ox = 0, rx = 0; Hx.length > rx; ++rx) Ox += xx[rx] * Hx[rx];
          return Ox
        },
        KJ = function(xx, Hx, Ox) {
          var rx = Ox.length,
            Kx = Cc(Hx + 2);
          xx[Kx] = 255 & rx, xx[Kx + 1] = rx >>> 8, xx[Kx + 2] = 255 ^ xx[Kx], xx[Kx + 3] = 255 ^ xx[Kx + 1];
          for (var hx = 0; rx > hx; ++hx) xx[Kx + hx + 4] = Ox[hx];
          return 8 * (Kx + 4 + rx)
        },
        hJ = function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
          yc(Hx, Dx++, Ox), ++Kx[256];
          for (var ox = xJ(Kx, 15), ix = ox[0], Xx = ox[1], Ix = xJ(hx, 15), jx = Ix[0], Nx = Ix[1], Ax = OJ(ix), fx = Ax[0], Tx = Ax[1], ax = OJ(jx), Px = ax[0], zx = ax[1], Wx = new Qc(19), Yx = 0; fx.length > Yx; ++Yx) Wx[31 & fx[Yx]]++;
          for (Yx = 0; Px.length > Yx; ++Yx) Wx[31 & Px[Yx]]++;
          for (var Fx = xJ(Wx, 7), ux = Fx[0], dx = Fx[1], Gx = 19; Gx > 4 && !ux[lc[Gx - 1]]; --Gx);
          var bx, Mx, Qx, mx, sx = Sx + 5 << 3,
            nx = rJ(Kx, wc) + rJ(hx, Bc) + cx,
            lx = rJ(Kx, ix) + rJ(hx, jx) + cx + 14 + 3 * Gx + rJ(Wx, ux) + (2 * Wx[16] + 3 * Wx[17] + 7 * Wx[18]);
          if (nx >= sx && lx >= sx) return KJ(Hx, Dx, xx.subarray(tx, tx + Sx));
          if (yc(Hx, Dx, 1 + (nx > lx)), Dx += 2, nx > lx) {
            bx = Vc(ix, Xx, 0), Mx = ix, Qx = Vc(jx, Nx, 0), mx = jx;
            var ex = Vc(ux, dx, 0);
            for (yc(Hx, Dx, Tx - 257), yc(Hx, Dx + 5, zx - 1), yc(Hx, Dx + 10, Gx - 4), Dx += 14, Yx = 0; Gx > Yx; ++Yx) yc(Hx, Dx + 3 * Yx, ux[lc[Yx]]);
            Dx += 3 * Gx;
            for (var px = [fx, Px], Ex = 0; 2 > Ex; ++Ex) {
              var Rx = px[Ex];
              for (Yx = 0; Rx.length > Yx; ++Yx) yc(Hx, Dx, ex[Ux = 31 & Rx[Yx]]), Dx += ux[Ux], Ux > 15 && (yc(Hx, Dx, Rx[Yx] >>> 5 & 127), Dx += Rx[Yx] >>> 12)
            }
          } else bx = Zc, Mx = wc, Qx = gc, mx = Bc;
          for (Yx = 0; Jx > Yx; ++Yx)
            if (rx[Yx] > 255) {
              var Ux;
              vc(Hx, Dx, bx[257 + (Ux = rx[Yx] >>> 18 & 31)]), Dx += Mx[Ux + 257], Ux > 7 && (yc(Hx, Dx, rx[Yx] >>> 23 & 31), Dx += sc[Ux]);
              var qx = 31 & rx[Yx];
              vc(Hx, Dx, Qx[qx]), Dx += mx[qx], qx > 3 && (vc(Hx, Dx, rx[Yx] >>> 5 & 8191), Dx += nc[qx])
            } else vc(Hx, Dx, bx[rx[Yx]]), Dx += Mx[rx[Yx]];
          return vc(Hx, Dx, bx[256]), Dx + Mx[256]
        },
        cJ = new mc([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        JJ = (new Mc(0), function() {
          for (var xx = new mc(256), Hx = 0; 256 > Hx; ++Hx) {
            for (var Ox = Hx, rx = 9; --rx;) Ox = (1 & Ox && 3988292384) ^ Ox >>> 1;
            xx[Hx] = Ox
          }
          return xx
        }()),
        tJ = function(xx, Hx, Ox) {
          for (; Ox; ++Hx) xx[Hx] = Ox, Ox >>>= 8
        };

      function SJ(xx, Hx) {
        var Ox = "";
        if (!Hx && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(xx);
        for (var rx = 0; xx.length > rx;) {
          var Kx = xx[rx++];
          128 > Kx || Hx ? Ox += String.fromCharCode(Kx) : 224 > Kx ? Ox += String.fromCharCode((31 & Kx) << 6 | 63 & xx[rx++]) : 240 > Kx ? Ox += String.fromCharCode((15 & Kx) << 12 | (63 & xx[rx++]) << 6 | 63 & xx[rx++]) : (Kx = ((15 & Kx) << 18 | (63 & xx[rx++]) << 12 | (63 & xx[rx++]) << 6 | 63 & xx[rx++]) - 65536, Ox += String.fromCharCode(55296 | Kx >> 10, 56320 | 1023 & Kx))
        }
        return Ox
      }
      var DJ = class {
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Ox, rx, Kx, hx;
          this._rrweb = xx, this.it = Hx, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const xx = Date.now(),
              Hx = xx - this.ot;
            Hx > 0 ? (this.ct = Math.min(this.dt, this.ct + Hx / 1e3 * this.ht), this.ot = xx) : this.ot = xx
          }, this.ft = xx => {
            if (!this.rt[xx]) {
              var Hx, Ox;
              this.rt[xx] = !0;
              const rx = this.vt(xx);
              null === (Hx = (Ox = this.it).onBlockedNode) || void 0 === Hx || Hx.call(Ox, xx, rx)
            }
          }, this.yt = xx => {
            const Hx = this.vt(xx);
            if ("svg" !== (null == Hx ? void 0 : Hx.nodeName) && Hx instanceof Element) {
              const xx = Hx.closest("svg");
              if (xx) return [this._rrweb.mirror.getId(xx), xx]
            }
            return [xx, Hx]
          }, this.vt = xx => this._rrweb.mirror.qKx(xx), this.bt = xx => {
            var Hx, Ox, rx, Kx, hx, cx, Jx, tx;
            return (null !== (Hx = null === (Ox = xx.removes) || void 0 === Ox ? void 0 : Ox.length) && void 0 !== Hx ? Hx : 0) + (null !== (rx = null === (Kx = xx.attributes) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== rx ? rx : 0) + (null !== (hx = null === (cx = xx.texts) || void 0 === cx ? void 0 : cx.length) && void 0 !== hx ? hx : 0) + (null !== (Jx = null === (tx = xx.adds) || void 0 === tx ? void 0 : tx.length) && void 0 !== Jx ? Jx : 0)
          }, this.throttleMutations = xx => {
            if (3 !== xx.type || 0 !== xx.data.source) return xx;
            const Hx = xx.data,
              Ox = this.bt(Hx);
            if (Hx.attributes) {
              const xx = Hx.attributes.length;
              Hx.attributes = Hx.attributes.filter((xx => {
                const [Hx] = this.yt(xx.id);
                return !this.wt.consumeRateLimit(Hx) && xx
              }));
              const Ox = xx - Hx.attributes.length;
              var rx, Kx;
              Ox > 0 && (null === (rx = (Kx = this.it).onDroppedAttributeMutations) || void 0 === rx || rx.call(Kx, Ox))
            }
            const hx = this.bt(Hx);
            if (0 === hx && Ox !== hx) return;
            if (this.kt) return xx;
            this.ut();
            const cx = Gc(xx);
            var Jx, tx;
            return cx > this.ct ? (null === (Jx = (tx = this.it).onDroppedOversizedMutation) || void 0 === Jx || Jx.call(tx, cx), void this._t()) : (this.ct -= cx, xx)
          }, this._t = () => {
            if (this.St) return;
            const xx = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var xx, Hx;
              this.St = void 0, this.st = Date.now(), null === (xx = (Hx = this.it).requestFullSnapshot) || void 0 === xx || xx.call(Hx)
            }), xx)
          }, this.wt = new TK({
            bucketSize: null !== (Ox = this.it.bucketSize) && void 0 !== Ox ? Ox : 100,
            refillRate: null !== (rx = this.it.refillRate) && void 0 !== rx ? rx : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: MK
          }), this.dt = null !== (Kx = this.it.bytesBucketSize) && void 0 !== Kx ? Kx : 0, this.ht = null !== (hx = this.it.bytesRefillRate) && void 0 !== hx ? hx : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const cx = this.it.resyncIntervalMs;
          this.xt = jK(cx) && Number.isFinite(cx) && cx > 0 ? cx : 3e5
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
        return jK(xx) && isFinite(xx) && Math.floor(xx) === xx
      }), vr && !oK(vr.crypto) && crypto;
      let oJ = null;
      const iJ = {
        At() {
          if (!XK(oJ)) return oJ;
          if (oJ = !0, oK(vr)) oJ = !1;
          else try {
            const xx = "__support__";
            iJ.$t(xx, "xyz"), '"xyz"' !== iJ.Ot(xx) && (oJ = !1), iJ.Pt(xx)
          } catch (xx) {
            oJ = !1
          }
          return oJ
        },
        Lt(xx) {
          MK.error("sessionStorage error: ", xx)
        },
        Ot(xx) {
          try {
            return null == vr ? void 0 : vr.sessionStorage.getItem(xx)
          } catch (xx) {
            iJ.Lt(xx)
          }
          return null
        },
        Dt(xx) {
          try {
            return JSON.parse(iJ.Ot(xx)) || null
          } catch (xx) {}
          return null
        },
        $t(xx, Hx) {
          try {
            return null == vr || vr.sessionStorage.setItem(xx, JSON.stringify(Hx)), !0
          } catch (xx) {
            iJ.Lt(xx)
          }
          return !1
        },
        Pt(xx) {
          try {
            null == vr || vr.sessionStorage.removeItem(xx)
          } catch (xx) {
            iJ.Lt(xx)
          }
        }
      };
      GK.DEBUG = !1, GK.LIB_VERSION = "1.438.7", GK.LIB_NAME = "web";
      var XJ = GK,
        IJ = class {
          constructor(xx) {
            if (!xx.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = xx.get_property.bind(xx), this.Nt = xx.persistence.set_property.bind(xx.persistence)
          }
          trackSize(xx, Hx) {
            this.Nt(wh, {
              sessionId: xx,
              size: this.currentTrackedSize(xx) + Hx
            })
          }
          currentTrackedSize(xx) {
            const Hx = this.Ft(wh);
            return DK(Ox = Hx) && iK(Ox.sessionId) && jK(Ox.size) && Hx.sessionId === xx ? Hx.size : 0;
            var Ox
          }
        };

      function jJ(xx, Hx) {
        return function(xx) {
          let Hx = 0;
          for (let Ox = 0; xx.length > Ox; Ox++) Hx = (Hx << 5) - Hx + xx.charCodeAt(Ox), Hx |= 0;
          return Math.abs(Hx)
        }(xx) % 100 < fK(100 * Hx, 0, 100, MK)
      }
      const NJ = (xx, Hx) => {
          if (!(xx => {
              try {
                new RegExp(xx)
              } catch (xx) {
                return !1
              }
              return !0
            })(Hx)) return !1;
          try {
            return new RegExp(Hx).test(xx)
          } catch (xx) {
            return !1
          }
        },
        AJ = xx => xx.toLowerCase(),
        fJ = {
          exact: (xx, Hx) => Hx.some((Hx => xx.some((xx => Hx === xx)))),
          is_not: (xx, Hx) => Hx.every((Hx => xx.every((xx => Hx !== xx)))),
          regex: (xx, Hx) => Hx.some((Hx => xx.some((xx => NJ(Hx, xx))))),
          not_regex: (xx, Hx) => Hx.every((Hx => xx.every((xx => !NJ(Hx, xx))))),
          icontains: (xx, Hx) => Hx.map(AJ).some((Hx => xx.map(AJ).some((xx => Hx.includes(xx))))),
          not_icontains: (xx, Hx) => Hx.map(AJ).every((Hx => xx.map(AJ).every((xx => !Hx.includes(xx))))),
          gt: (xx, Hx) => Hx.some((Hx => {
            const Ox = parseFloat(Hx);
            return !isNaN(Ox) && xx.some((xx => Ox > parseFloat(xx)))
          })),
          lt: (xx, Hx) => Hx.some((Hx => {
            const Ox = parseFloat(Hx);
            return !isNaN(Ox) && xx.some((xx => Ox < parseFloat(xx)))
          }))
        },
        TJ = new Set(["is_not", "not_icontains", "not_regex"]);

      function aJ(xx, Hx, Ox) {
        return !xx || 0 === xx.length || xx.every((xx => {
          const rx = "person" === xx.type ? Ox : Hx,
            Kx = null == rx ? void 0 : rx[xx.key],
            hx = xx.operator || "exact";
          if (oK(Kx) || XK(Kx)) return TJ.has(hx);
          const cx = fJ[hx];
          return !!cx && !oK(xx.value) && !XK(xx.value) && cx(tK(xx.value) ? xx.value.map(String) : [String(xx.value)], tK(Kx) ? Kx.map(String) : [String(Kx)])
        }))
      }
      const PJ = QK("[SessionRecording]");

      function zJ(xx, Hx) {
        return Hx ? xx : "!" + xx
      }

      function WJ(xx, Hx) {
        return xx === Hx || xx !== "!" + Hx && null
      }
      var YJ = class {
          constructor(xx, Hx, Ox, rx, Kx, hx, cx) {
            this._instance = xx, this.Y = Hx, this.tt = Ox, this.et = rx, this.qt = Kx, this.jt = hx, this.Bt = cx, this.zt = null, this.Ht = Fc
          }
          onRemoteConfig(xx) {
            this.zt = jK(xx.sampleRate) ? xx.sampleRate : null, "any" === xx.triggerMatchType ? (this.Ut = new Nc([this.tt, this.Y]), this.Ht = Yc) : (this.Ut = new Ac([this.tt, this.Y]), this.Ht = Fc), this._instance.register_for_session({
              [kh]: xx.triggerMatchType
            }), this.Y.onConfig(xx), this.tt.onConfig(xx), this.et.onConfig(xx, ((xx, Hx) => {
              this.qt("linked_flag_matched", {
                flag: xx,
                variant: Hx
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
            const Hx = this._instance.get_property("$session_recording_remote_config"),
              Ox = null == Hx ? void 0 : Hx.minimumDurationMilliseconds;
            return jK(Ox) ? Ox : null
          }
          checkUrlTriggers(xx, Hx, Ox, rx) {
            this.Y.checkUrlTriggerConditions(Hx, Ox, rx, xx)
          }
          setupEventTriggerListeners(xx, Hx, Ox) {
            if (0 !== this.tt.K.length && IK(this.Wt)) return this.Wt = xx((xx => {
              try {
                this.tt.checkEventTriggerConditions(xx.event, Ox, Hx)
              } catch (xx) {
                PJ.error("Could not activate event trigger", xx)
              }
            })), this.Wt
          }
          makeSamplingDecisions(xx) {
            var Hx;
            const Ox = this.zt;
            var rx, Kx;
            if (!jK(Ox)) return null === (rx = this._instance.persistence) || void 0 === rx || rx.unregister("$session_is_sampled"), void(null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.unregister("$replay_sample_rate"));
            const hx = this._instance.get_property(Rh),
              cx = this._instance.get_property("$replay_sample_rate"),
              Jx = WJ(hx, xx),
              tx = jK(cx) && cx !== Ox,
              Sx = oK(cx) && hx === xx,
              Dx = tx || Sx || !NK(Jx),
              ox = Dx ? jJ(xx, Ox) : Jx;
            Dx && (ox ? this.qt("sampled") : PJ.warn(`Sample rate (${Ox}) has determined that this sessionId (${xx}) will not be sent to the server.`)), null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.register({
              $session_is_sampled: zJ(xx, ox),
              $replay_sample_rate: XK(cx) && hx === xx ? null : Ox
            })
          }
          ensureSamplingDecision(xx) {
            if (!jK(this.zt)) return;
            const Hx = this._instance.get_property(Rh);
            NK(WJ(Hx, xx)) || this.makeSamplingDecisions(xx)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var xx, Hx, Ox, rx, Kx;
            null === (xx = this._instance.persistence) || void 0 === xx || xx.unregister("$session_recording_event_trigger_activated_session"), null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.unregister("$session_recording_url_trigger_activated_session"), null === (Ox = this._instance.persistence) || void 0 === Ox || Ox.unregister("$session_is_sampled"), null === (rx = this._instance.persistence) || void 0 === rx || rx.unregister("$replay_sample_rate"), null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(xx) {}
          hasPendingTriggers(xx) {
            var Hx;
            return (null === (Hx = this.Ut) || void 0 === Hx ? void 0 : Hx.triggerStatus(xx)) === Dc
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
                status: Hx
              } = xx;
              return Hx === Dc
            })).map((xx => {
              let {
                label: Hx
              } = xx;
              return Hx
            }))
          }
          stop() {
            var xx;
            null === (xx = this.Wt) || void 0 === xx || xx.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        FJ = class {
          constructor(xx, Hx, Ox, rx, Kx) {
            this._instance = xx, this.Y = Hx, this.qt = Ox, this.Vt = rx, this.Bt = Kx, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(xx) {
            xx.triggerGroups && 0 !== xx.triggerGroups.length ? (this.Jt(xx.triggerGroups), this._instance.register_for_session({
              [kh]: "v2_trigger_groups",
              [yh]: xx.triggerGroups.length
            }), this.Y.onConfig(xx)) : PJ.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(xx) {
            return function(xx) {
              if (xx.rrwebError) return tc;
              if (!xx.receivedFlags) return cc;
              if (!xx.isRecordingEnabled) return rc;
              if (xx.urlTriggerMatching.urlBlocked) return Jc;
              const Hx = xx.triggerGroupMatchers,
                Ox = xx.triggerGroupSamplingResults;
              if (0 === Hx.length) return rc;
              let rx = !1,
                Kx = !1;
              for (const hx of Hx) {
                const Hx = hx.triggerStatus(xx.sessionId);
                if ("trigger_activated" === Hx) {
                  const xx = hx.group.id,
                    Hx = Ox.get(xx);
                  oK(Hx) ? MK.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: xx
                  }) : !0 === Hx && (Kx = !0)
                } else "trigger_pending" === Hx && (rx = !0)
              }
              return Kx ? Kc : rx ? cc : rc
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
            let Hx = null;
            for (const Ox of this.Gt)
              if ("trigger_activated" === Ox.triggerStatus(xx)) {
                const xx = Ox.group.minDurationMs;
                jK(xx) && (XK(Hx) || Hx > xx) && (Hx = xx)
              } return Hx
          }
          checkUrlTriggers(xx, Hx, Ox, rx) {
            this.Y.checkUrlBlocklist(Hx, Ox);
            for (const Kx of this.Gt) Kx.checkUrlTriggerConditions(Hx, Ox, (Hx => {
              this.Kt(Kx, void 0) && (Kx.activateTrigger(Hx, xx), this.updateActiveTriggers(xx), this.Bt(Hx))
            }), xx)
          }
          setupEventTriggerListeners(xx, Hx, Ox) {
            return this.Wt = xx((xx => {
              var Ox;
              if (this.Zt) return PJ.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Ox = this.Wt) || void 0 === Ox || Ox.call(this), void(this.Wt = void 0);
              try {
                for (const Ox of this.Gt) Ox.checkEventTriggerConditions(xx.event, (rx => {
                  if (!this.Kt(Ox, xx.properties)) return;
                  const Kx = (Ox.group.conditions.events || []).filter((Hx => Hx.name === xx.event)),
                    hx = this._instance.get_property(qK);
                  Kx.some((Hx => !Hx.properties || 0 === Hx.properties.length || aJ(Hx.properties, xx.properties, hx))) && (Ox.activateTrigger(rx, Hx), this.updateActiveTriggers(Hx), this.Bt(rx))
                }), Hx)
              } catch (xx) {
                PJ.error("Could not activate event trigger for trigger groups", xx)
              }
            })), this.Wt
          }
          makeSamplingDecisions(xx) {
            for (const Ox of this.Gt) {
              var Hx;
              const rx = Ox.group,
                Kx = rx.id,
                hx = rx.sampleRate,
                cx = "$posthog_sr_group_sampling_" + Kx,
                Jx = this._instance.get_property(cx);
              let tx = null,
                Sx = !1,
                Dx = !1,
                ox = !1;
              if (DK(Jx)) {
                const Hx = Jx.sessionId,
                  Ox = Jx.sampleRate,
                  rx = Jx.sampled;
                Sx = "string" == typeof Hx && Hx !== xx, Dx = jK(Ox) && Ox !== hx, tx = Hx === xx && jK(Ox) && Ox === hx && NK(rx) ? rx : null
              } else tx = Jx === xx || null, Sx = "string" == typeof Jx && Jx !== xx, ox = Jx === xx;
              const ix = Sx || Dx || ox || !NK(tx),
                Xx = ix ? jJ(xx + Kx, hx) : tx;
              ix && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Kx,
                group_name: rx.name,
                sampleRate: hx,
                isSampled: Xx
              }), this.Qt.set(Kx, Xx), null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.register({
                [cx]: {
                  sessionId: xx,
                  sampleRate: hx,
                  sampled: Xx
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
            var xx, Hx, Ox;
            null === (xx = this._instance.persistence) || void 0 === xx || xx.unregister("$session_is_sampled"), null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.unregister("$replay_sample_rate"), null === (Ox = this._instance.persistence) || void 0 === Ox || Ox.unregister("$session_past_minimum_duration");
            for (const cx of this.Gt) {
              var rx, Kx, hx;
              const xx = cx.group.id;
              null === (rx = this._instance.persistence) || void 0 === rx || rx.unregister("$posthog_sr_group_event_trigger_" + xx), null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.unregister("$posthog_sr_group_url_trigger_" + xx), null === (hx = this._instance.persistence) || void 0 === hx || hx.unregister("$posthog_sr_group_sampling_" + xx)
            }
          }
          updateActiveTriggers(xx) {
            const Hx = [];
            for (const Ox of this.Gt) {
              const rx = Ox.group,
                Kx = rx.id,
                hx = "trigger_activated" === Ox.triggerStatus(xx),
                cx = !0 === this.Qt.get(Kx);
              hx && Hx.push({
                id: Kx,
                name: rx.name,
                matched: !0,
                sampled: cx
              })
            }
            this._instance.register_for_session({
              [gh]: Hx
            })
          }
          hasPendingTriggers(xx) {
            for (const Hx of this.Gt)
              if ("trigger_pending" === Hx.triggerStatus(xx)) return !0;
            return !1
          }
          getPendingTriggerConditions(xx) {
            return this.Gt.flatMap((Hx => "trigger_pending" !== Hx.triggerStatusNoSideEffects(xx) ? [] : Hx.getPendingTriggerConditions(xx).map((xx => `trigger group "${Hx.group.name}": ${xx}`))))
          }
          stop() {
            var xx;
            null === (xx = this.Wt) || void 0 === xx || xx.call(this), this.Wt = void 0, this.Gt.forEach((xx => xx.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(xx, Hx) {
            const Ox = xx.group.conditions.properties;
            return !Ox || 0 === Ox.length || aJ(Ox, Hx, this._instance.get_property(qK))
          }
          Jt(xx) {
            this.Gt.forEach((xx => xx.stop())), this.Gt = [], this.Qt.clear();
            for (const Hx of xx) {
              const xx = new Wc(this._instance, Hx, ((xx, Ox) => {
                this.qt("linked_flag_matched", {
                  flag: xx,
                  variant: Ox,
                  group_id: Hx.id,
                  group_name: Hx.name
                }), this.Bt()
              }));
              this.Gt.push(xx)
            }
          }
        };
      const uJ = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        dJ = 1e5,
        GJ = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        bJ = [],
        MJ = () => !1,
        QJ = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        mJ = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        sJ = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        nJ = "Accommodation AdministrativeArea Country Place State".split(" "),
        lJ = {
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
            potentialAction: mJ,
            publisher: sJ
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
            item: bJ
          },
          Offer: {
            seller: sJ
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
            manufacturer: sJ,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: sJ,
            areaServed: nJ,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: bJ
          }
        },
        eJ = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), lJ.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), lJ.Event],
          [sJ, lJ.Organization],
          [nJ, lJ.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), lJ.Product]
        ];

      function pJ(xx, Hx) {
        return cK.call(xx, Hx) ? xx[Hx] : void 0
      }

      function EJ(xx) {
        const Hx = typeof xx;
        return XK(xx) || "string" === Hx || "number" === Hx || "boolean" === Hx
      }

      function RJ(xx, Hx) {
        return Hx && function(xx) {
          return iK(xx) && /^(https?:\/\/|\/|\.\.?\/)/i.test(xx.trim())
        }(xx) ? Hx(xx.trim()) || void 0 : xx
      }

      function UJ(xx, Hx) {
        return tK(xx) && xx.every(EJ) ? xx.map((xx => RJ(xx, Hx))).filter((xx => !oK(xx))) : EJ(xx) ? RJ(xx, Hx) : void 0
      }

      function qJ(xx, Hx) {
        if ("string" != typeof xx) return;
        const Ox = xx.trim(),
          rx = Ox.indexOf("#"),
          Kx = 0 > rx ? Ox : Ox.slice(rx + 1);
        if (Kx && !(0 > rx && (/^[a-z][a-z\d+.-]*:/i.test(Ox) || Ox.includes("/") || Ox.includes("?")))) try {
          return Hx(Kx) ? Kx : void 0
        } catch (xx) {
          return
        }
      }

      function LJ(xx) {
        if (cK.call(lJ, xx)) return lJ[xx];
        for (const [Hx, Ox] of eJ)
          if (Hx.includes(xx)) return Ox
      }

      function VJ(xx, Hx, Ox) {
        Object.defineProperty(xx, Hx, {
          configurable: !0,
          enumerable: !0,
          value: Ox,
          writable: !0
        })
      }

      function wJ(xx, Hx, Ox, rx) {
        if (tK(xx)) {
          const Kx = xx.map((xx => wJ(xx, Hx, Ox, rx))).filter((xx => !oK(xx)));
          return Kx.length ? Kx : void 0
        }
        return BJ(xx, Hx, Ox, rx) || void 0
      }

      function BJ(xx, Hx, Ox, rx) {
        if (!DK(xx) || ! function(xx) {
            return xx.remainingNodes ? (xx.remainingNodes--, !0) : (xx.exceeded = !0, !1)
          }(Ox)) return null;
        const Kx = pJ(xx, "@type"),
          hx = function(xx) {
            const Hx = new Set,
              Ox = "string" == typeof xx ? [xx] : tK(xx) ? xx : [],
              rx = [];
            for (const Kx of Ox) {
              if ("string" != typeof Kx) continue;
              const xx = Kx.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= xx.length && GJ.test(xx) && !Hx.has(xx) && (Hx.add(xx), rx.push(xx), 20 === rx.length)) break
            }
            return rx
          }(Kx),
          cx = hx.filter((xx => !!LJ(xx) && (!rx || !rx.length || rx.includes(xx)))),
          Jx = {};
        for (const Sx of QJ) {
          const rx = "@type" === Sx ? hx.length ? "string" == typeof Kx ? hx[0] : hx : void 0 : "@id" === Sx ? qJ(pJ(xx, Sx), Hx) : UJ(pJ(xx, Sx), Ox.maskUrl);
          oK(rx) || VJ(Jx, Sx, rx)
        }
        for (const Sx of cx) {
          const rx = LJ(Sx);
          for (const Kx of Object.keys(rx)) {
            const hx = pJ(xx, Kx),
              cx = rx[Kx];
            if (!0 === cx) {
              const xx = UJ(hx, Ox.maskUrl);
              oK(xx) || VJ(Jx, Kx, xx)
            } else {
              const xx = wJ(hx, Hx, Ox, cx);
              oK(xx) || VJ(Jx, Kx, xx)
            }
          }
        }
        const tx = wJ(pJ(xx, "@graph"), Hx, Ox);
        return oK(tx) || VJ(Jx, "@graph", tx), Object.keys(Jx).length ? Jx : null
      }

      function ZJ(xx, Hx, Ox) {
        if (!DK(xx)) return null;
        const Kx = pJ(xx, "@context");
        if ("string" != typeof Kx || !/^https?:\/\/schema\.org\/?$/.test(Kx)) return null;
        const hx = BJ(xx, Hx, Ox);
        return hx ? rx({
          "@context": "https://schema.org"
        }, hx) : null
      }

      function gJ(xx) {
        var Hx;
        return "SCRIPT" === xx.nodeName && "application/ld+json" === (null === (Hx = xx.getAttribute("type")) || void 0 === Hx ? void 0 : Hx.trim().toLowerCase())
      }

      function CJ(xx, Hx, Ox) {
        if ("string" == typeof Hx ? xx.classList.contains(Hx) : Hx && Array.from(xx.classList).some((xx => (Hx.lastIndex = 0, Hx.test(xx))))) return !0;
        try {
          return !!Ox && xx.matches(Ox)
        } catch (xx) {
          return !1
        }
      }

      function kJ(xx, Hx, Ox) {
        for (let rx = xx; rx;) {
          if (CJ(rx, Hx, Ox)) return !0;
          const xx = rx.parentNode;
          rx = rx.parentElement || (xx && xx.nodeType === xx.DOCUMENT_FRAGMENT_NODE ? xx.host : null)
        }
        return !1
      }

      function yJ(xx) {
        return gJ(xx) ? [xx] : xx.nodeType !== xx.ELEMENT_NODE ? [] : Array.from(xx.querySelectorAll("script")).filter(gJ)
      }

      function vJ(xx) {
        return DK(xx) ? xx.network_timing : xx
      }
      const xt = QK("[SessionRecording]"),
        Ht = [1, 2, 3, 4, 5, 6, 7, 12],
        Ot = xx => ({
          rrwebMethod: xx,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function rt() {
        var xx;
        return null == KK || null === (xx = KK.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.rrweb
      }

      function Kt() {
        var xx;
        return null === (xx = rt()) || void 0 === xx ? void 0 : xx.record
      }

      function ht(xx) {
        try {
          return JSON.stringify(xx)
        } catch (Hx) {
          if (Hx instanceof RangeError) throw Hx;
          return JSON.stringify(xx, uc())
        }
      }

      function ct(xx) {
        return SJ(function(xx, Hx) {
          void 0 === Hx && (Hx = {});
          var Ox = function() {
              var xx = 4294967295;
              return {
                p(Hx) {
                  for (var Ox = xx, rx = 0; Hx.length > rx; ++rx) Ox = JJ[255 & Ox ^ Hx[rx]] ^ Ox >>> 8;
                  xx = Ox
                },
                d: () => 4294967295 ^ xx
              }
            }(),
            rx = xx.length;
          Ox.p(xx);
          var Kx, hx, cx, Jx, tx = (Jx = 10 + ((Kx = Hx).filename && Kx.filename.length + 1 || 0), function(xx, Hx, Ox, rx, Kx, hx) {
              var cx = xx.length,
                Jx = new Mc(rx + cx + 5 * (1 + Math.floor(cx / 7e3)) + 8),
                tx = Jx.subarray(rx, Jx.length - 8),
                Sx = 0;
              if (!Hx || 8 > cx)
                for (var Dx = 0; cx >= Dx; Dx += 65535) {
                  var ox = Dx + 65535;
                  cx > ox ? Sx = KJ(tx, Sx, xx.subarray(Dx, ox)) : (tx[Dx] = hx, Sx = KJ(tx, Sx, xx.subarray(Dx, cx)))
                } else {
                  for (var ix = cJ[Hx - 1], Xx = ix >>> 13, Ix = 8191 & ix, jx = (1 << Ox) - 1, Nx = new Qc(32768), Ax = new Qc(jx + 1), fx = Math.ceil(Ox / 3), Tx = 2 * fx, ax = function(Hx) {
                      return (xx[Hx] ^ xx[Hx + 1] << fx ^ xx[Hx + 2] << Tx) & jx
                    }, Px = new mc(25e3), zx = new Qc(288), Wx = new Qc(32), Yx = 0, Fx = 0, ux = (Dx = 0, 0), dx = 0, Gx = 0; cx > Dx; ++Dx) {
                    var bx = ax(Dx),
                      Mx = 32767 & Dx,
                      Qx = Ax[bx];
                    if (Nx[Mx] = Qx, Ax[bx] = Mx, Dx >= dx) {
                      var mx = cx - Dx;
                      if ((Yx > 7e3 || ux > 24576) && mx > 423) {
                        Sx = hJ(xx, tx, 0, Px, zx, Wx, Fx, ux, Gx, Dx - Gx, Sx), ux = Yx = Fx = 0, Gx = Dx;
                        for (var sx = 0; 286 > sx; ++sx) zx[sx] = 0;
                        for (sx = 0; 30 > sx; ++sx) Wx[sx] = 0
                      }
                      var nx = 2,
                        lx = 0,
                        ex = Ix,
                        px = Mx - Qx & 32767;
                      if (mx > 2 && bx == ax(Dx - px))
                        for (var Ex = Math.min(Xx, mx) - 1, Rx = Math.min(32767, Dx), Ux = Math.min(258, mx); Rx >= px && --ex && Mx != Qx;) {
                          if (xx[Dx + nx] == xx[Dx + nx - px]) {
                            for (var qx = 0; Ux > qx && xx[Dx + qx] == xx[Dx + qx - px]; ++qx);
                            if (qx > nx) {
                              if (nx = qx, lx = px, qx > Ex) break;
                              var Lx = Math.min(px, qx - 2),
                                Vx = 0;
                              for (sx = 0; Lx > sx; ++sx) {
                                var wx = Dx - px + sx + 32768 & 32767,
                                  Bx = wx - Nx[wx] + 32768 & 32767;
                                Bx > Vx && (Vx = Bx, Qx = wx)
                              }
                            }
                          }
                          px += (Mx = Qx) - (Qx = Nx[Mx]) + 32768 & 32767
                        }
                      if (lx) {
                        Px[ux++] = 268435456 | Ec[nx] << 18 | Rc[lx];
                        var Zx = 31 & Ec[nx],
                          gx = 31 & Rc[lx];
                        Fx += sc[Zx] + nc[gx], ++zx[257 + Zx], ++Wx[gx], dx = Dx + nx, ++Yx
                      } else Px[ux++] = xx[Dx], ++zx[xx[Dx]]
                    }
                  }
                  Sx = hJ(xx, tx, hx, Px, zx, Wx, Fx, ux, Gx, Dx - Gx, Sx)
                }
              return kc(Jx, 0, rx + Cc(Sx) + 8)
            }(hx = xx, null == (cx = Hx).level ? 6 : cx.level, null == cx.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(hx.length)))) : 12 + cx.mem, Jx, 0, !0)),
            Sx = tx.length;
          return function(xx, Hx) {
            var Ox = Hx.filename;
            if (xx[0] = 31, xx[1] = 139, xx[2] = 8, xx[8] = 2 > Hx.level ? 4 : 9 == Hx.level ? 2 : 0, xx[9] = 3, 0 != Hx.mtime && tJ(xx, 4, Math.floor(new Date(Hx.mtime || Date.now()) / 1e3)), Ox) {
              xx[3] = 8;
              for (var rx = 0; Ox.length >= rx; ++rx) xx[rx + 10] = Ox.charCodeAt(rx)
            }
          }(tx, Hx), tJ(tx, Sx - 8, Ox.d()), tJ(tx, Sx - 4, rx), tx
        }(function(xx) {
          var Hx = xx.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(xx);
          for (var Ox = new Mc(xx.length + (xx.length >>> 1)), rx = 0, Kx = function(xx) {
              Ox[rx++] = xx
            }, hx = 0; Hx > hx; ++hx) {
            if (rx + 5 > Ox.length) {
              var cx = new Mc(rx + 8 + (Hx - hx << 1));
              cx.set(Ox), Ox = cx
            }
            var Jx = xx.charCodeAt(hx);
            128 > Jx ? Kx(Jx) : 2048 > Jx ? (Kx(192 | Jx >>> 6), Kx(128 | 63 & Jx)) : Jx > 55295 && 57344 > Jx ? (Kx(240 | (Jx = 65536 + (1047552 & Jx) | 1023 & xx.charCodeAt(++hx)) >>> 18), Kx(128 | Jx >>> 12 & 63), Kx(128 | Jx >>> 6 & 63), Kx(128 | 63 & Jx)) : (Kx(224 | Jx >>> 12), Kx(128 | Jx >>> 6 & 63), Kx(128 | 63 & Jx))
          }
          return kc(Ox, 0, rx)
        }(ht(xx))), !0)
      }

      function Jt(xx) {
        return tt.apply(this, arguments)
      }

      function tt() {
        return tt = hx((function*(xx) {
          const Hx = yield function(xx) {
            return uK.apply(this, arguments)
          }(ht(xx), XJ.DEBUG, {
            rethrow: !0
          });
          return SJ(new Uint8Array(yield Hx.arrayBuffer()), !0)
        })), tt.apply(this, arguments)
      }
      let St, Dt;
      const ot = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let it = !1;

      function Xt(xx) {
        var Hx;
        return tK(xx) && 0 === xx.length ? (St = null !== (Hx = St) && void 0 !== Hx ? Hx : ct([]), St) : ct(xx)
      }

      function It(xx) {
        return jt.apply(this, arguments)
      }

      function jt() {
        return (jt = hx((function*(xx) {
          var Hx;
          return tK(xx) && 0 === xx.length ? St || (Dt = null !== (Hx = Dt) && void 0 !== Hx ? Hx : Jt([]).then((xx => (St = xx, xx))).catch((xx => {
            throw St = void 0, Dt = void 0, xx
          })), Dt) : Jt(xx)
        }))).apply(this, arguments)
      }

      function Nt(xx) {
        return ot && !it && function(xx) {
          return 2 === xx.type || 3 === xx.type && (0 === xx.data.source || 8 === xx.data.source)
        }(xx)
      }

      function At(xx) {
        return {
          event: xx,
          size: Gc(xx)
        }
      }

      function ft(xx, Hx) {
        return rx(rx({}, xx), {}, {
          data: Hx,
          cv: "2024-10"
        })
      }

      function Tt(xx, Hx) {
        return rx(rx({}, xx), {}, {
          cv: "2024-10",
          data: rx(rx({}, xx.data), Hx)
        })
      }

      function Pt(xx) {
        try {
          if (2 === xx.type) return At(ft(xx, ct(xx.data)));
          if (3 === xx.type && 0 === xx.data.source) return At(Tt(xx, {
            texts: Xt(xx.data.texts),
            attributes: Xt(xx.data.attributes),
            removes: Xt(xx.data.removes),
            adds: Xt(xx.data.adds)
          }));
          if (3 === xx.type && 8 === xx.data.source) return At(Tt(xx, {
            adds: xx.data.adds ? ct(xx.data.adds) : void 0,
            removes: xx.data.removes ? ct(xx.data.removes) : void 0
          }))
        } catch (xx) {
          xt.warn("could not compress event - will use uncompressed event", xx)
        }
        return {
          event: xx,
          size: dc(xx)
        }
      }

      function zt() {
        return (zt = hx((function*(xx) {
          try {
            if (2 === xx.type) return At(ft(xx, yield Jt(xx.data)));
            if (3 === xx.type && 0 === xx.data.source) {
              const [Hx, Ox, rx, Kx] = yield Promise.all([It(xx.data.texts), It(xx.data.attributes), It(xx.data.removes), It(xx.data.adds)]);
              return At(Tt(xx, {
                texts: Hx,
                attributes: Ox,
                removes: rx,
                adds: Kx
              }))
            }
            if (3 === xx.type && 8 === xx.data.source) {
              const [Hx, Ox] = yield Promise.all([xx.data.adds ? Jt(xx.data.adds) : void 0, xx.data.removes ? Jt(xx.data.removes) : void 0]);
              return At(Tt(xx, {
                adds: Hx,
                removes: Ox
              }))
            }
          } catch (Hx) {
            return (xx => {
              if (!xx || "object" != typeof xx) return !1;
              const Hx = "name" in xx ? String(xx.name) : "";
              return (xx => !(!xx || "object" != typeof xx) && "NotReadableError" === ("name" in xx ? String(xx.name) : ""))(xx) || Hx === PK
            })(Hx) && (it = !0), xt.warn("could not compress event asynchronously - trying synchronous compression", Hx), Pt(xx)
          }
          return {
            event: xx,
            size: dc(xx)
          }
        }))).apply(this, arguments)
      }

      function Wt(xx, Hx) {
        return 5 === xx.type && xx.data.tag === Hx
      }

      function Yt(xx) {
        return Wt(xx, "sessionIdle")
      }

      function Ft(xx) {
        return Wt(xx, "$session_ending")
      }

      function ut(xx) {
        return Wt(xx, "$session_starting")
      }
      var dt = class {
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
          return WJ(this._instance.get_property(Rh), this.sessionId)
        }
        get zt() {
          var xx;
          const Hx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.sampleRate;
          return jK(Hx) ? Hx : null
        }
        get ie() {
          var xx, Hx;
          return null !== (xx = null === (Hx = this.re) || void 0 === Hx ? void 0 : Hx.getMinimumDuration(this.sessionId)) && void 0 !== xx ? xx : null
        }
        constructor(xx, Hx) {
          this._instance = xx, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (xx, Hx, Ox) => {
            var rx, Kx, hx, cx;
            if (!Ox) return;
            if (xx === this.Xt && Hx === this.je) return;
            const Jx = !Ox.noSessionId && (Ox.activityTimeout || Ox.sessionPastMaximumLength),
              tx = this.Xt,
              Sx = this.je;
            var Dx;
            if (Jx && this.Vt("$session_ending", {
                currentSessionId: tx,
                currentWindowId: Sx,
                nextSessionId: xx,
                nextWindowId: Hx,
                changeReason: Ox,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Dx = this.Be) || void 0 === Dx ? void 0 : Dx.currentTrackedSize(tx)
              }), null === (rx = this._instance.persistence) || void 0 === rx || rx.unregister("$debug_first_full_snapshot_timestamp"), null === (Kx = rt()) || void 0 === Kx || null === (hx = Kx.resetMaxDepthState) || void 0 === hx || hx.call(Kx), this.Vt("$session_id_change", {
                sessionId: xx,
                windowId: Hx,
                changeReason: Ox
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === xx && this.je === Hx)) {
              const Hx = this.Xt !== xx && !1 !== this.de;
              this.de = "unknown", this.He(Hx)
            }
            Jx && this.Vt("$session_starting", {
              previousSessionId: tx,
              previousWindowId: Sx,
              nextSessionId: xx,
              nextWindowId: Hx,
              changeReason: Ox,
              lastActivityTimestamp: this.le
            }), null === (cx = this.re) || void 0 === cx || cx.makeSamplingDecisions(xx)
          }, this.Ue = !1, this.We = () => {
            var xx;
            return (null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var xx, Hx;
            if (0 === this.Rt.data.length) return null;
            const Ox = null === (xx = this.Rt.data[0]) || void 0 === xx ? void 0 : xx.timestamp,
              rx = null === (Hx = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Hx ? void 0 : Hx.timestamp;
            return jK(Ox) && jK(rx) ? rx - Ox : null
          }, this.Ge = () => {
            var xx, Hx;
            const Ox = this.ie;
            if (!jK(Ox)) return !1;
            if (null === (xx = null === (Hx = this._instance.config.session_recording) || void 0 === Hx ? void 0 : Hx.strictMinimumDuration) || void 0 === xx || !xx) {
              const xx = this.Qe;
              return jK(xx) && xx >= 0 && Ox > xx
            }
            if (this.We()) return !1;
            const rx = this.Ve();
            return !!XK(rx) || Ox > rx || (null === (Kx = this._instance.persistence) || void 0 === Kx || Kx.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Kx
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == HK ? void 0 : HK.visibilityState) && ("visible" === HK.visibilityState && (this.Je = !0), this.Vt("window " + HK.visibilityState, {}))
          }, this.Je = null == Hx || Hx;
          const {
            sessionId: Ox,
            windowId: rx,
            sessionStartTimestamp: Kx
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Ox, this.je = rx, this._sessionStartTimestamp = Kx, this.et = new Pc(this._instance), this.Y = new ac(this._instance), this.tt = new zc(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || xt.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new IJ(this._instance)
        }
        setDocumentWasEverVisible(xx) {
          xx && (this.Je = !0)
        }
        get ln() {
          var xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx;
          const Sx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.masking,
            Dx = {
              maskAllInputs: null === (Hx = this._instance.config.session_recording) || void 0 === Hx ? void 0 : Hx.maskAllInputs,
              maskTextSelector: null === (Ox = this._instance.config.session_recording) || void 0 === Ox ? void 0 : Ox.maskTextSelector,
              blockSelector: null === (rx = this._instance.config.session_recording) || void 0 === rx ? void 0 : rx.blockSelector,
              maskAllElementAttributes: null === (Kx = this._instance.config.session_recording) || void 0 === Kx ? void 0 : Kx.maskAllElementAttributes
            },
            ox = null !== (hx = null == Dx ? void 0 : Dx.maskAllInputs) && void 0 !== hx ? hx : null == Sx ? void 0 : Sx.maskAllInputs,
            ix = null !== (cx = null == Dx ? void 0 : Dx.maskTextSelector) && void 0 !== cx ? cx : null == Sx ? void 0 : Sx.maskTextSelector,
            Xx = null !== (Jx = null == Dx ? void 0 : Dx.blockSelector) && void 0 !== Jx ? Jx : null == Sx ? void 0 : Sx.blockSelector,
            Ix = null !== (tx = null == Dx ? void 0 : Dx.maskAllElementAttributes) && void 0 !== tx ? tx : null == Sx ? void 0 : Sx.maskAllElementAttributes;
          return oK(ox) && oK(ix) && oK(Xx) && oK(Ix) ? void 0 : {
            maskAllInputs: null == ox || ox,
            maskTextSelector: ix,
            blockSelector: Xx,
            maskAllElementAttributes: Ix
          }
        }
        un() {
          var xx;
          if (this.xe) return;
          const Hx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.masking;
          if (IK(Hx)) return;
          const Ox = this._instance.config.session_recording,
            rx = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((xx => {
              const rx = null == Ox ? void 0 : Ox[xx],
                Kx = Hx[xx];
              return !oK(rx) && rx !== Kx
            }));
          0 !== rx.length && (this.xe = !0, xt.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + rx.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Ox ? void 0 : Ox.maskAllInputs,
              maskTextSelector: null == Ox ? void 0 : Ox.maskTextSelector,
              blockSelector: null == Ox ? void 0 : Ox.blockSelector,
              maskAllElementAttributes: null == Ox ? void 0 : Ox.maskAllElementAttributes
            },
            project: Hx
          }))
        }
        get cn() {
          var xx;
          return fK(null === (xx = this._instance.config.session_recording.canvasCapture) || void 0 === xx ? void 0 : xx.resolutionScale, .1, 1, QK("canvas recording resolution scale"), 1)
        }
        get dn() {
          var xx, Hx, Ox, rx, Kx, hx, cx;
          const Jx = this._instance.config.session_recording.captureCanvas,
            tx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.canvasRecording,
            Sx = null !== (Hx = null !== (Ox = null == Jx ? void 0 : Jx.recordCanvas) && void 0 !== Ox ? Ox : null == tx ? void 0 : tx.enabled) && void 0 !== Hx && Hx,
            Dx = null !== (rx = null !== (Kx = null == Jx ? void 0 : Jx.canvasFps) && void 0 !== Kx ? Kx : null == tx ? void 0 : tx.fps) && void 0 !== rx ? rx : 4;
          let ox = null !== (hx = null !== (cx = null == Jx ? void 0 : Jx.canvasQuality) && void 0 !== cx ? cx : null == tx ? void 0 : tx.quality) && void 0 !== hx ? hx : .4;
          if ("string" == typeof ox) {
            const xx = parseFloat(ox);
            ox = isNaN(xx) ? .4 : xx
          }
          return {
            enabled: Sx,
            fps: fK(Dx, 0, 12, QK("canvas recording fps"), 4),
            quality: fK(ox, 0, 1, QK("canvas recording quality"), .4)
          }
        }
        get hn() {
          var xx;
          const Hx = !!(null === (xx = this.ne) || void 0 === xx ? void 0 : xx.consoleLogRecordingEnabled),
            Ox = this._instance.config.enable_recording_console_log;
          return null != Ox ? Ox : Hx
        }
        get Go() {
          var xx, Hx, Ox;
          const rx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.networkPayloadCapture,
            Kx = {
              recordHeaders: null === (Hx = this._instance.config.session_recording) || void 0 === Hx ? void 0 : Hx.recordHeaders,
              recordBody: null === (Ox = this._instance.config.session_recording) || void 0 === Ox ? void 0 : Ox.recordBody
            },
            hx = (null == Kx ? void 0 : Kx.recordHeaders) || (null == rx ? void 0 : rx.recordHeaders),
            cx = (null == Kx ? void 0 : Kx.recordBody) || (null == rx ? void 0 : rx.recordBody),
            Jx = vJ(this._instance.config.capture_performance),
            tx = vJ(null == rx ? void 0 : rx.capturePerformance),
            Sx = !!(NK(Jx) ? Jx : tx);
          return hx || cx || Sx ? {
            recordHeaders: hx,
            recordBody: cx,
            recordPerformance: Sx
          } : void 0
        }
        vn() {
          var xx, Hx;
          const Ox = [],
            Kx = null === (xx = KK.__PosthogExtensions__) || void 0 === xx || null === (xx = xx.rrwebPlugins) || void 0 === xx ? void 0 : xx.getRecordConsolePlugin;
          Kx && this.hn && Ox.push(Kx());
          const hx = null === (Hx = KK.__PosthogExtensions__) || void 0 === Hx || null === (Hx = Hx.rrwebPlugins) || void 0 === Hx ? void 0 : Hx.getRecordNetworkPlugin;
          if (this.Go && SK(hx))
            if (!nK.includes(OK.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const xx = SK(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Ox.push(hx(rx(rx({}, ((xx, Hx, Ox) => {
                const Kx = {
                    payloadSizeLimitBytes: vK.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...vK.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Hx.payloadHostDenyList || [], ...vK.payloadHostDenyList]
                  },
                  hx = !1 !== xx.session_recording.recordHeaders && Hx.recordHeaders,
                  cx = !1 !== xx.session_recording.recordBody && Hx.recordBody,
                  Jx = !1 !== xx.capture_performance && Hx.recordPerformance,
                  tx = (xx => {
                    const Hx = yK(xx);
                    return xx => ((null == xx ? void 0 : xx.requestBody) && (xx.requestBody = hh(xx.requestBody, xx.requestHeaders, Hx, "Request")), (null == xx ? void 0 : xx.responseBody) && (xx.responseBody = hh(xx.responseBody, xx.responseHeaders, Hx, "Response")), xx)
                  })(Kx),
                  Sx = Hx => {
                    return tx(((xx, Hx, Ox) => {
                      var rx;
                      if (null == Ox ? void 0 : Ox(xx.name)) return;
                      const Kx = lK(xx.name);
                      let hx = 0 === Hx.indexOf("http") ? null === (rx = lK(Hx)) || void 0 === rx ? void 0 : rx.pathname : Hx;
                      "/" === hx && (hx = "");
                      const cx = null == Kx ? void 0 : Kx.pathname.replace(hx || "", "");
                      return Kx && cx && Kh.some((xx => 0 === cx.indexOf(xx))) ? void 0 : xx
                    })((rh((rx = Hx).requestHeaders), rh(rx.responseHeaders), rx), xx.api_host, Ox));
                    var rx
                  },
                  Dx = SK(xx.session_recording.maskNetworkRequestFn);
                return Dx && SK(xx.session_recording.maskCapturedNetworkRequestFn) ? MK.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Dx && (xx.session_recording.maskCapturedNetworkRequestFn = Hx => {
                  const Ox = xx.session_recording.maskNetworkRequestFn({
                    url: Hx.name
                  });
                  return !Ox && Hx.isInitial ? Ox : rx(rx({}, Hx), {}, {
                    name: null == Ox ? void 0 : Ox.url
                  })
                }), Kx.maskRequestFn = SK(xx.session_recording.maskCapturedNetworkRequestFn) ? Hx => {
                  var Ox, rx;
                  const Kx = Sx(Hx);
                  if (!Kx) return;
                  const hx = Kx.isInitial ? {
                      name: "",
                      entryType: Kx.entryType,
                      startTime: Kx.startTime,
                      duration: Kx.duration,
                      endTime: Kx.endTime,
                      timeOrigin: Kx.timeOrigin,
                      timestamp: Kx.timestamp,
                      isInitial: !0
                    } : void 0,
                    cx = null === (Ox = (rx = xx.session_recording).maskCapturedNetworkRequestFn) || void 0 === Ox ? void 0 : Ox.call(rx, Kx);
                  return IK(cx) && hx ? (Jh.add(hx), hx) : null != cx ? cx : void 0
                } : xx => function(xx) {
                  if (!oK(xx)) return xx.requestBody = ch(xx.requestBody, "Request"), xx.responseBody = ch(xx.responseBody, "Response"), xx
                }(Sx(xx)), rx(rx(rx({}, vK), Kx), {}, {
                  recordHeaders: hx,
                  recordBody: cx,
                  recordPerformance: Jx,
                  recordInitialRequests: Jx,
                  streamNetworkBody: !0 === xx.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Go, xx)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else xt.info("NetworkCapture not started because we are on localhost.");
          return Ox
        }
        pn(xx) {
          return this._instance.config.disable_capture_url_hashes ? aK(xx) : xx
        }
        mn(xx) {
          const Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? aK(xx) : this.pn(xx),
            Ox = this._instance.config.mask_personal_data_properties ? [...uJ, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(xx, Hx) {
            if (!xx || !Hx || !Hx.length) return xx;
            const Ox = xx.split("#"),
              rx = Ox[1],
              Kx = (Ox[0] || "").split("?"),
              hx = Kx[1],
              cx = Kx[0],
              Jx = (hx || "").split("&"),
              tx = [];
            for (let Dx = 0; Jx.length > Dx; Dx++) {
              const xx = Jx[Dx].split("=");
              tK(xx) && (Hx.includes(xx[0]) ? tx.push(xx[0] + "=<masked>") : tx.push(Jx[Dx]))
            }
            let Sx = cx;
            return null != hx && (Sx += "?" + tx.join("&")), null != rx && (Sx += "#" + rx), Sx
          }(Hx, Ox))
        }
        gn(xx) {
          const Hx = this._instance.config.session_recording;
          if (Hx.maskCapturedNetworkRequestFn) {
            var Ox;
            const rx = Hx.maskCapturedNetworkRequestFn({
              name: xx
            });
            return null !== (Ox = null == rx ? void 0 : rx.name) && void 0 !== Ox ? Ox : null == rx ? void 0 : rx.url
          }
          if (Hx.maskNetworkRequestFn) {
            const Ox = Hx.maskNetworkRequestFn({
              url: xx
            });
            return null == Ox ? void 0 : Ox.url
          }
          return xx
        }
        yn(xx) {
          try {
            return xx.rrwebMethod(), !0
          } catch (Hx) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: xx.enqueuedAt || Date.now(),
              attempt: xx.attempt + 1,
              rrwebMethod: xx.rrwebMethod
            }) : xt.warn("could not emit queued rrweb event.", Hx, xx), !1
          }
        }
        Vt(xx, Hx) {
          return this.yn(Ot((() => Kt().addCustomEvent(xx, Hx))))
        }
        bn() {
          var xx;
          return this.ae && !0 === (null === (xx = this._instance.config.session_recording) || void 0 === xx ? void 0 : xx.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(xx) {
          if (!this.bn()) return !1;
          try {
            const Hx = Kt();
            return !!Hx && (Hx.addCustomEvent("$json_ld", xx), this.bn())
          } catch (xx) {
            return !1
          }
        }
        kn() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Hx;
            return null === (Hx = this._n) || void 0 === Hx ? void 0 : Hx.scan(xx)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !vr) return;
            const xx = new URL(vr.location.href),
              Hx = this.mn(xx.origin + xx.pathname + xx.search);
            this.xn !== Hx && (this.xn = Hx, this.Vt("$url_changed", {
              href: Hx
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
          return this.yn(Ot((() => Kt().takeFullSnapshot())))
        }
        get In() {
          var xx, Hx, Ox;
          if ((null === (xx = this.re) || void 0 === xx ? void 0 : xx.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var rx;
            const xx = null === (rx = this._instance.config.session_recording) || void 0 === rx ? void 0 : rx.trigger_pending_buffer_interval_millis;
            return jK(xx) && Number.isFinite(xx) && xx >= 1e3 && 36e5 >= xx ? xx : 6e4
          }
          return null !== (Hx = null === (Ox = this._instance.config.session_recording) || void 0 === Ox ? void 0 : Ox.full_snapshot_interval_millis) && void 0 !== Hx ? Hx : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (xx = this._n) || void 0 === xx || xx.scan(), clearInterval(this.Tn), xt.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var xx;
          this.Y.urlBlocked && (null === (xx = this._n) || void 0 === xx || xx.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), xt.info("recording resumed"))
        }
        $n(xx, Hx) {
          var Ox;
          if ("event" === xx && this.Rn(), !this.ue && (null === (Ox = this.re) || void 0 === Ox ? void 0 : Ox.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var rx, Kx;
              const Ox = "url" === xx ? Uh : qh;
              null === (rx = this._instance.persistence) || void 0 === rx || rx.register({
                [Ox]: this.sessionId
              }), null === (Kx = this.re) || void 0 === Kx || Kx.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(xx + "_trigger_matched", {
                ["url" === xx ? "matchedUrl" : "matchedEvent"]: Hx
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
          let Hx;
          try {
            Hx = DK(xx) ? xx : JSON.parse(xx)
          } catch (xx) {
            return void xt.warn("persisted remote config for session recording is invalid and will be ignored", xx)
          }
          if (!this.isStarted && !this.Ue) {
            var Ox;
            const rx = null !== (Ox = Hx.cache_timestamp) && void 0 !== Ox ? Ox : Date.now();
            if (Date.now() - rx > 36e5) return void xt.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: rx,
              persistedConfig: xx
            })
          }
          return Hx
        }
        On(xx, Hx, Ox) {
          this._instance.get_property(xx) && (Hx(), Ox())
        }
        start(xx) {
          var Hx, Ox;
          const rx = this.ne;
          if (!rx) return void xt.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const xx = !1 !== this.de && !this.we;
            this.Ke(xx ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = xx, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Kx,
            windowId: hx,
            sessionStartTimestamp: cx
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Kx, this.je = hx, this._sessionStartTimestamp = cx, this.Ln(), null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.unregister("$debug_first_full_snapshot_timestamp"), (null == rx ? void 0 : rx.endpoint) && (this.oe = null == rx ? void 0 : rx.endpoint), this.re = 2 === (null == rx ? void 0 : rx.version) && (null == rx ? void 0 : rx.triggerGroups) && rx.triggerGroups.length > 0 ? new FJ(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new YJ(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(rx), null === (Ox = this.Wt) || void 0 === Ox || Ox.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((xx, Hx) => this.$n(xx, Hx))), this.On(lh, (() => {
            this.overrideSampling()
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(lh)
          })), this.On(eh, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(eh)
          })), this.On(Eh, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(Eh)
          })), this.On(ph, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(ph)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (sK(vr, "beforeunload", this.Ze), sK(vr, "pagehide", this.en), sK(vr, "offline", this.nn), sK(vr, "online", this.rn), sK(HK, "visibilitychange", this.sn), !this.De && SK(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && SK(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((xx, Hx, Ox) => {
              var rx;
              null === (rx = this.Ne) || void 0 === rx || rx.call(this), this.Ne = void 0, this.qe(xx, Hx, Ox)
            }))
          })) : SK(this.Yt.on) || xt.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), IK(this.Le) && (this.Le = this._instance.on("eventCaptured", (xx => {
            try {
              if ("$pageview" === xx.event) {
                const Hx = (null == xx ? void 0 : xx.properties.$current_url) ? this.mn(xx.properties.$current_url) : "";
                if (!Hx) return;
                this.Vt("$pageview", {
                  href: Hx
                })
              }
            } catch (xx) {
              xt.error("Could not add $pageview to rrweb session", xx)
            }
          }))), "active" === this.status && this.qt(xx || "recording_initialized"))
        }
        Fn() {
          var xx, Hx, Ox, rx, Kx, hx;
          null == vr || vr.removeEventListener("beforeunload", this.Ze), null == vr || vr.removeEventListener("pagehide", this.en), null == vr || vr.removeEventListener("offline", this.nn), null == vr || vr.removeEventListener("online", this.rn), null == HK || HK.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (xx = this.Le) || void 0 === xx || xx.call(this), this.Le = void 0, null === (Hx = this.Wt) || void 0 === Hx || Hx.call(this), this.Wt = void 0, null === (Ox = this.De) || void 0 === Ox || Ox.call(this), this.De = void 0, null === (rx = this.Fe) || void 0 === rx || rx.call(this), this.Fe = void 0, null === (Kx = this.Ne) || void 0 === Kx || Kx.call(this), this.Ne = void 0, null === (hx = this.re) || void 0 === hx || hx.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var xx, Hx;
          null === (xx = this.Bn) || void 0 === xx || xx.stop(), this.ce = [], null === (Hx = this._n) || void 0 === Hx || Hx.stop(), this._n = void 0, this.ae = !1;
          try {
            var Ox;
            null === (Ox = this.se) || void 0 === Ox || Ox.call(this)
          } catch (xx) {
            xt.warn("could not stop rrweb", xx)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const xx = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            xx === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), xt.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), xt.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), xt.info("stopped")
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
            var Hx, Ox;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Hx = rt()) || void 0 === Hx || null === (Ox = Hx.resetSnapshotCostState) || void 0 === Ox || Ox.call(Hx), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(xx ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(xx) {
          let {
            preserveLogDedup: Hx = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !oK(xx), this.Hn = xx, oK(xx)) return void(Hx || (this.Vn = void 0));
          if (this.Ue) return;
          const Ox = `${this.sessionId}:${xx}`;
          Ox !== this.Vn && (this.Vn = Ox, xt.info(`holding buffer: ${xx}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: xx = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, xx && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), xt.info("discarded")
        }
        Qn(xx, Hx, Ox, rx, Kx) {
          if (-1 === Ox) return this.me += 1, void xt.warn("could not stringify event - dropping it to keep the rest of the recording");
          const hx = {
            $snapshot_bytes: Ox,
            $snapshot_data: Hx,
            $session_id: rx,
            $window_id: Kx
          };
          "disabled" !== this.status ? (this.Zn(xx, rx), this.Jn(hx)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (xx) {
            this.Se || (this.Se = !0, xt.error("could not track full snapshot cost", xx))
          }
        }
        Xn() {
          var xx, Hx;
          const Ox = null === (xx = rt()) || void 0 === xx || null === (Hx = xx.getLastSnapshotCost) || void 0 === Hx ? void 0 : Hx.call(xx);
          Ox && Ox !== this.Wn && (this.Wn = Ox, 500 > Ox.durationMs || xt.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Ox.durationMs),
            stylesheetMs: Math.round(Ox.stylesheetMs),
            nodeCount: Ox.nodeCount,
            cssRuleCount: Ox.cssRuleCount,
            nonDeferrableCssRuleCount: Ox.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Ox.deferredStylesheetCount
          }))
        }
        Zn(xx, Hx) {
          2 !== xx.type ? 3 === xx.type && (oK(this.Te) || this.Te === Hx || this.Re === Hx || (this.Re = Hx, xt.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Hx
          }), this.jt())) : this.Te = Hx
        }
        Yn(xx) {
          xx.counted && xx.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), xx.counted = !1, this.Ae = this.Ae.filter((Hx => Hx !== xx))
        }
        ti(xx, Hx, Ox) {
          xx.processed || xx.generation !== this.Oe || (xx.processed = !0, this.Qn(xx.event, Hx, Ox, xx.targetSessionId, xx.targetWindowId))
        }
        ei(xx) {
          try {
            let Hx, Ox = xx.event;
            if (xx.compressionEnabled) try {
              ({
                event: Ox,
                size: Hx
              } = Pt(xx.event))
            } catch (xx) {
              xt.warn("could not process queued compression event - will use uncompressed event", xx)
            }
            oK(Hx) && (Hx = dc(xx.event));
            try {
              this.ti(xx, Ox, Hx)
            } catch (xx) {
              xt.warn("could not capture queued compression event", xx)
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
              xt.warn("could not drain queued compression event", xx)
            }
          }))
        }
        ni(xx, Hx, Ox, rx) {
          var Kx = this;
          const cx = {
            event: xx,
            compressionEnabled: Hx,
            targetSessionId: Ox,
            targetWindowId: rx,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(cx), this.$e += 1;
          const Jx = (tx = hx((function*() {
            try {
              if (cx.processed) return;
              let Ox, rx;
              try {
                const Kx = Hx ? Nt(xx) ? yield function(xx) {
                  return zt.apply(this, arguments)
                }(xx): Pt(xx): {
                  event: xx,
                  size: dc(xx)
                };
                Ox = Kx.event, rx = Kx.size
              } catch (Hx) {
                xt.warn("could not process queued compression event - will use uncompressed event", Hx), Ox = xx, rx = dc(xx)
              }
              Kx.ti(cx, Ox, rx)
            } finally {
              Kx.Yn(cx)
            }
          })), function() {
            return tx.apply(this, arguments)
          });
          var tx;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Jx) : Jx()
        }
        onRRwebEmit(xx) {
          var Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !xx || !DK(xx)) return;
          if (4 === xx.type) {
            const Hx = this.mn(xx.data.href);
            if (this.xn = Hx, !Hx) return;
            xx.data.href = Hx
          } else this.Sn();
          if (null === (Hx = this.re) || void 0 === Hx || Hx.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((xx, Hx) => this.$n(xx, Hx))), this.Y.urlBlocked && (5 !== (Dx = xx).type || "recording paused" !== Dx.data.tag)) return;
          2 === xx.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (ox = this.Bn) || void 0 === ox || ox.reset(), null === (ix = this._instance.persistence) || void 0 === ix || ix.register_once({
            $debug_first_full_snapshot_timestamp: xx.timestamp
          }, void 0));
          const Xx = 2 === xx.type && (null === (Ox = this.re) || void 0 === Ox ? void 0 : Ox.hasPendingTriggers(this.sessionId));
          Xx && this.ii();
          const Ix = this.Bn ? this.Bn.throttleMutations(xx) : xx;
          if (!Ix) return void(!0 === this.de && this.he++);
          const jx = function(xx) {
              const Hx = xx;
              if (Hx && DK(Hx) && 6 === Hx.type && DK(Hx.data) && "rrweb/console@1" === Hx.data.plugin) {
                Hx.data.payload.payload.length > 10 && (Hx.data.payload.payload = Hx.data.payload.payload.slice(0, 10), Hx.data.payload.payload.push("...[truncated]"));
                const Ox = [];
                for (let xx = 0; Hx.data.payload.payload.length > xx; xx++) Ox.push(Hx.data.payload.payload[xx] && Hx.data.payload.payload[xx].length > 2e3 ? Hx.data.payload.payload[xx].slice(0, 2e3) + "...[truncated]" : Hx.data.payload.payload[xx]);
                return Hx.data.payload.payload = Ox, xx
              }
              return xx
            }(Ix),
            Nx = function(xx) {
              return Ft(xx) ? xx.data.payload : null
            }(jx),
            Ax = function(xx) {
              return ut(xx) ? xx.data.payload : null
            }(jx),
            fx = function(xx) {
              return Yt(xx) ? xx.data.payload : null
            }(jx);
          Nx || Ax ? (null == Nx ? void 0 : Nx.lastActivityTimestamp) && (jx.timestamp = Nx.lastActivityTimestamp) : (null == fx ? void 0 : fx.sessionId) || this.ri(jx);
          const Tx = null !== (rx = null !== (Kx = null !== (hx = null == Nx ? void 0 : Nx.currentSessionId) && void 0 !== hx ? hx : null == Ax ? void 0 : Ax.nextSessionId) && void 0 !== Kx ? Kx : null == fx ? void 0 : fx.sessionId) && void 0 !== rx ? rx : this.Xt,
            ax = null !== (cx = null !== (Jx = null !== (tx = null == Nx ? void 0 : Nx.currentWindowId) && void 0 !== tx ? tx : null == Ax ? void 0 : Ax.nextWindowId) && void 0 !== Jx ? Jx : null == fx ? void 0 : fx.windowId) && void 0 !== cx ? cx : this.je;
          if (!0 === this.de && ! function(xx) {
              return Yt(xx) || Ft(xx) || ut(xx)
            }(jx)) return void(function(xx) {
            return 2 === xx.type || 4 === xx.type || 3 === xx.type && 9 !== xx.data.source
          }(jx) && this.he++);
          2 === jx.type && (this.he = 0), fx && (jx.timestamp = fx.lastActivityTimestamp + fx.threshold);
          const Px = this.ae;
          this.ae = !0, Xx ? this.kn(!0) : Px || this.kn();
          const zx = null === (Sx = this._instance.config.session_recording.compress_events) || void 0 === Sx || Sx;
          if (5 === jx.type && "$json_ld" === jx.data.tag) {
            let Hx;
            try {
              Hx = vr ? this.mn(vr.location.href) : void 0
            } catch (xx) {}
            jx.data.href = Hx
          }
          if (this.$e > 0 || zx && Nt(jx)) return void this.ni(jx, zx, Tx, ax);
          const {
            event: Wx,
            size: Yx
          } = zx ? Pt(jx) : {
            event: jx,
            size: dc(jx)
          };
          this.Qn(jx, Wx, Yx, Tx, ax)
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
          }) : rc
        }
        log(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Ox;
          null === (Ox = this._instance.sessionRecording) || void 0 === Ox || Ox.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Hx,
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
            const Hx = null == vr || null === (xx = vr.location) || void 0 === xx ? void 0 : xx.href;
            if (!Hx) return;
            const Ox = this.mn(Hx);
            if (!Ox) return;
            return new URL(Ox).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((xx => 5 === (null == xx ? void 0 : xx.type) && !Ft(xx) && !ut(xx)))
        }
        li() {
          var xx, Hx;
          return null !== (xx = null === (Hx = this.re) || void 0 === Hx ? void 0 : Hx.getPendingTriggerConditions(this.sessionId)) && void 0 !== xx ? xx : []
        }
        ui(xx) {
          if ("buffering" !== xx) return oK(this.ci) || this._instance.register_for_session({
            [Ch]: []
          }), void(this.ci = void 0);
          const Hx = this.li();
          if (0 === Hx.length) return oK(this.ci) || this._instance.register_for_session({
            [Ch]: []
          }), void(this.ci = void 0);
          const Ox = Hx.join(", "),
            rx = `${this.sessionId}:${Ox}`;
          rx !== this.ci && (this.ci = rx, this._instance.register_for_session({
            [Ch]: Hx
          }), xt.info(`buffering: ${Ox}`))
        }
        di() {
          var xx;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.hi) && iJ.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, iJ.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const xx = iJ.Dt(this.an);
          iJ.Pt(this.an), DK(xx) && tK(xx.data) && 0 !== xx.data.length && tK(xx.sizes) && xx.sizes.length === xx.data.length && jK(xx.size) && xx.sessionId === this.Xt && xx.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = xx))
        }
        Ye() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Hx;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (xx && this.fi(), this.Rt);
          const Ox = this.Rt;
          null === (Hx = this.re) || void 0 === Hx || Hx.ensureSamplingDecision(this.sessionId);
          const Kx = this.Ge(),
            hx = this.status;
          if (this.ui(hx), "buffering" === hx || "paused" === hx || "disabled" === hx || Kx) return !xx || "active" !== hx && "sampled" !== hx || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Ox) return this.Rt;
          if (Ox.data.length > 0) {
            var cx;
            const xx = this.oi();
            bc(Ox).forEach((Hx => {
              try {
                var Ox;
                null === (Ox = this.Be) || void 0 === Ox || Ox.trackSize(Hx.sessionId, Hx.size), this.mi(rx(rx(rx(rx({
                  $snapshot_bytes: Hx.size,
                  $snapshot_data: Hx.data,
                  $session_id: Hx.sessionId,
                  $window_id: Hx.windowId,
                  $lib: XJ.LIB_NAME,
                  $lib_version: XJ.LIB_VERSION,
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
                xt.warn("could not capture snapshot chunk - skipping it", xx)
              }
            })), oK(this.pi) || (iJ.Pt(this.an), this.pi = void 0), null === (cx = this.re) || void 0 === cx || cx.onFlushComplete()
          }
          return this.tn()
        }
        Jn(xx) {
          var Hx;
          const Ox = 2 + ((null === (Hx = this.Rt) || void 0 === Hx ? void 0 : Hx.data.length) || 0),
            rx = xx.$session_id,
            Kx = this.Rt.sessionId !== rx;
          if (Kx || !0 !== this.de && !this.ge && this.Rt.size + xx.$snapshot_bytes + Ox > 943718.4) {
            const Hx = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Hx) return;
            Kx && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = rx, this.Rt.windowId = xx.$window_id
          }
          this.ge && (this.be || this.Rt.size + xx.$snapshot_bytes + Ox > 943718.4) ? this.be = !0 : (this.Rt.size += xx.$snapshot_bytes, this.Rt.data.push(xx.$snapshot_data), this.Rt.sizes.push(xx.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var xx, Hx;
          const Ox = null === (xx = this.Rt) || void 0 === xx ? void 0 : xx.data[(null === (Hx = this.Rt) || void 0 === Hx ? void 0 : Hx.data.length) - 1];
          return Ox ? Ox.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let xx = -1;
          for (let Hx = this.Rt.data.length - 1; Hx >= 0; Hx--)
            if (4 === this.Rt.data[Hx].type) {
              xx = Hx;
              break
            } return 0 > xx ? this.tn() : (this.Rt.data = this.Rt.data.slice(xx), this.Rt.sizes = this.Rt.sizes.slice(xx), this.Rt.size = this.Rt.sizes.reduce(((xx, Hx) => xx + Hx), 0), this.Rt)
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
        qt(xx, Hx) {
          this._instance.register_for_session({
            [Oc]: xx
          }), xt.info(xx.replace("_", " "), Hx), "session_id_changed" !== xx && this.Vt("$recording_started", rx({
            reason: xx
          }, Hx))
        }
        gi(xx) {
          var Hx;
          return 3 === xx.type && -1 !== Ht.indexOf(null === (Hx = xx.data) || void 0 === Hx ? void 0 : Hx.source)
        }
        ri(xx) {
          const Hx = this.gi(xx);
          Hx || !0 === this.de || xx.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: xx.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Ox,
            sessionId: rx
          } = this.Yt.checkAndGetSessionAndWindowId(!Hx, xx.timestamp);
          let Kx = !1;
          if (Hx && (this.le = xx.timestamp, this.de)) {
            const Hx = "unknown" === this.de;
            this.de = !1, Hx || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: xx.type
            }), Kx = !0)
          }
          const hx = this.Xt !== rx,
            cx = this.je !== Ox;
          if (this.je = Ox, this.Xt = rx, hx || cx) {
            const xx = hx && !1 !== this.de;
            xx && (this.de = "unknown"), this.He(xx)
          } else if (Hx && this.Rn(), Kx) {
            var Jx;
            const xx = ["sampled", "active"].includes(this.status) || (null === (Jx = this.re) || void 0 === Jx ? void 0 : Jx.hasPendingTriggers(this.sessionId));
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
            [xc]: this.yi,
            [Hc]: this._e
          }
        }
        get yi() {
          var xx, Hx, Ox;
          return !!this.se && (null === (xx = null === (Hx = Kt()) || void 0 === Hx || null === (Ox = Hx.isRecording) || void 0 === Ox ? void 0 : Ox.call(Hx)) || void 0 === xx || xx)
        }
        Dn() {
          var xx;
          if (this.se) return;
          this._e = !0;
          const Hx = {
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
            Ox = this._instance.config.session_recording;
          for (const [Dx, ox] of Object.entries(Ox || {}))
            if (Dx in Hx)
              if ("maskInputOptions" === Dx) Hx.maskInputOptions = rx({
                password: !0
              }, ox);
              else if ("sampling" === Dx) {
            const xx = null != ox ? ox : {},
              Ox = {};
            oK(xx.mousemove) || (Ox.mousemove = xx.mousemove), oK(xx.mouseInteraction) || (Ox.mouseInteraction = xx.mouseInteraction), Hx.sampling = Ox
          } else Hx[Dx] = ox;
          var Kx, hx, cx, Jx;
          !0 === (null == Ox ? void 0 : Ox.captureJsonLd) && !0 !== Hx.slimDOMOptions && "all" !== Hx.slimDOMOptions && (Hx.slimDOMOptions = rx(rx({}, Hx.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Hx.recordCanvas = !0, Hx.sampling = rx(rx({}, Hx.sampling), {}, {
            canvas: this.dn.fps
          }), Hx.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Hx.canvasResolutionScale = this.cn, Hx.canvasMasking = {
            configured: () => {
              var xx;
              return SK(null === (xx = this._instance.config.session_recording) || void 0 === xx || null === (xx = xx.canvasCapture) || void 0 === xx ? void 0 : xx.maskRegionsFn)
            },
            regionsFn: xx => {
              var Hx;
              const Ox = null === (Hx = this._instance.config.session_recording) || void 0 === Hx || null === (Hx = Hx.canvasCapture) || void 0 === Hx ? void 0 : Hx.maskRegionsFn;
              if (SK(Ox)) try {
                var rx;
                return null !== (rx = Ox(xx)) && void 0 !== rx ? rx : null
              } catch (xx) {
                return this.Ie || (this.Ie = !0, xt.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", xx)), null
              }
            }
          }), this.ln && (Hx.maskAllInputs = null === (Kx = this.ln.maskAllInputs) || void 0 === Kx || Kx, Hx.maskTextSelector = null !== (hx = this.ln.maskTextSelector) && void 0 !== hx ? hx : void 0, Hx.blockSelector = null !== (cx = this.ln.blockSelector) && void 0 !== cx ? cx : void 0, Hx.maskAllElementAttributes = null !== (Jx = this.ln.maskAllElementAttributes) && void 0 !== Jx && Jx), Hx.maskAllElementAttributes && Hx.maskAttributeFn && (Hx.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, xt.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const tx = Kt();
          if (!tx) return void xt.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (xx = this.Bn) && void 0 !== xx ? xx : new DJ(tx, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (xx, Hx) => {
              const Ox = `Too many mutations on node '${xx}'. Rate limiting. This could be due to SVG animations or something similar`;
              xt.info(Ox, {
                node: Hx
              }), this.log("[SessionRecording] " + Ox, "warn")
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
          const Sx = this.vn();
          if (this.se = tx(rx(rx({
              emit: xx => {
                this.onRRwebEmit(xx)
              },
              plugins: Sx,
              errorHandler: (xx, Hx) => "rrweb" === Hx && (this.Me || (this.Me = !0, xt.error("rrweb internal error - recording will continue but may be incomplete", xx)), !0)
            }, Hx), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void xt.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Ox ? void 0 : Ox.captureJsonLd) && HK && (null == vr ? void 0 : vr.MutationObserver) && !this._n && (this._n = function(xx, Hx, Ox) {
            const rx = new WeakMap,
              Kx = Ox.getCaptureState || (() => !0);
            let hx = dJ;
            const cx = function(xx, Hx) {
                const Ox = Hx.attributeFilter;
                return Hx.maskAllElementAttributes || Hx.maskAttributeFn || (null == Ox ? void 0 : Ox.length) && !Ox.includes("id") ? MJ : Ox => {
                  const rx = xx.getElementById(Ox);
                  return !!rx && "SCRIPT" !== rx.nodeName && (!Hx.isRecordedElement || Hx.isRecordedElement(rx)) && !kJ(rx, Hx.blockClass, Hx.blockSelector)
                }
              }(xx, Ox),
              Jx = Hx => {
                try {
                  const Jx = Kx();
                  if (!hx || !1 === Jx || !Hx.isConnected || Hx.ownerDocument !== xx || function(xx, Hx) {
                      return kJ(xx, Hx.blockClass, Hx.blockSelector) || kJ(xx, Hx.maskTextClass, Hx.maskTextSelector)
                    }(Hx, Ox)) return;
                  const tx = function(xx) {
                    let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MJ,
                      Ox = arguments.length > 2 ? arguments[2] : void 0;
                    if (!xx || xx.length > dJ) return null;
                    try {
                      const rx = JSON.parse(xx),
                        Kx = {
                          maskUrl: Ox,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        hx = tK(rx) ? rx.map((xx => ZJ(xx, Hx, Kx))) : ZJ(rx, Hx, Kx);
                      if (Kx.exceeded || XK(hx) || tK(hx) && (!hx.length || hx.some(XK))) return null;
                      const cx = JSON.stringify(hx);
                      return cx.length > 2e4 ? null : [hx, cx]
                    } catch (xx) {
                      return null
                    }
                  }(Hx.text, cx, Ox.maskUrl);
                  if (!tx) return void rx.delete(Hx);
                  const [Sx, Dx] = tx;
                  if (XK(Jx)) return void rx.set(Hx, Dx);
                  if (rx.get(Hx) !== Dx) {
                    if (Dx.length > hx) return void(hx = 0);
                    Ox.emit(Sx) && (rx.set(Hx, Dx), hx -= Dx.length)
                  }
                } catch (xx) {
                  return
                }
              };
            try {
              const Ox = new Hx((xx => {
                try {
                  if (!hx || !1 === Kx()) return;
                  const Hx = xx => {
                    for (const Hx of yJ(xx)) Jx(Hx)
                  };
                  for (const Ox of xx)
                    if ("childList" === Ox.type) gJ(Ox.target) && Jx(Ox.target), Ox.addedNodes.forEach(Hx);
                    else if ("characterData" === Ox.type) {
                    const xx = Ox.target.parentNode;
                    xx && gJ(xx) && Jx(xx)
                  } else "attributes" === Ox.type && gJ(Ox.target) && Jx(Ox.target)
                } catch (xx) {
                  return
                }
              }));
              return Ox.observe(xx, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  hx && !1 !== Kx() && yJ(xx.documentElement).forEach((xx => {
                    Hx && rx.delete(xx), Jx(xx)
                  }))
                },
                stop: () => Ox.disconnect()
              }
            } catch (xx) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(HK, vr.MutationObserver, {
            maskUrl: xx => this.mn(xx),
            attributeFilter: Hx.attributeFilter,
            blockClass: Hx.blockClass,
            blockSelector: Hx.blockSelector,
            isRecordedElement: xx => tx.mirror.getId(xx) > 0,
            maskAllElementAttributes: Hx.maskAllElementAttributes,
            maskAttributeFn: Hx.maskAttributeFn,
            maskTextClass: Hx.maskTextClass,
            maskTextSelector: Hx.maskTextSelector,
            getCaptureState: () => {
              var xx;
              return !0 !== (null === (xx = this._instance.config.session_recording) || void 0 === xx ? void 0 : xx.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: xx => this.wn(xx)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = NK(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Hx,
            activePlugins: Sx.map((xx => null == xx ? void 0 : xx.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(xx, Hx) {
          return this.Vt(xx, Hx)
        }
      };
      KK.__PosthogExtensions__ = KK.__PosthogExtensions__ || {}, KK.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: xx => ({
          name: "rrweb/console@1",
          observer: yr,
          options: xx
        }),
        getRecordNetworkPlugin: xx => ({
          name: "rrweb/network@1",
          observer: nh,
          options: xx
        })
      }, KK.__PosthogExtensions__.rrweb = {
        record: nr,
        version: "v2",
        wasMaxDepthReached: () => HO,
        resetMaxDepthState() {
          HO = !1, xO = !1
        },
        getLastSnapshotCost: () => Ex,
        getMutationCost: () => rx({}, Vx),
        getDeferredStylesheetStats: () => rx({}, wx),
        getDiscardedDurationSamples: () => Mx,
        getObserverInitFailures: () => gO.size ? Array.from(gO) : void 0,
        resetSnapshotCostState() {
          nx = 0, lx = 0, ex = 0, bx = 0, Mx = 0, px = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Ex = null, Rx = null, Ux = [], qx = 0, Lx = 0, Vx = {
            slowestBatchMs: 0
          }, wx = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, KK.__PosthogExtensions__.initSessionRecording = (xx, Hx) => new dt(xx, Hx)
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);