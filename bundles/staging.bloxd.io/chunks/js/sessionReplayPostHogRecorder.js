export const id = 69;
export const ids = [69];
export const modules = {
  43683: () => {
    ! function() {
      function xx(px) {
        return (xx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        })(px)
      }

      function px(px, gx, Zx) {
        return (gx = function(px) {
          var gx = function(px) {
            if ("object" != xx(px) || !px) return px;
            var gx = px[Symbol.toPrimitive];
            if (void 0 !== gx) {
              var Zx = gx.call(px, "string");
              if ("object" != xx(Zx)) return Zx;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(px)
          }(px);
          return "symbol" == xx(gx) ? gx : gx + ""
        }(gx)) in px ? Object.defineProperty(px, gx, {
          value: Zx,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : px[gx] = Zx, px
      }

      function gx(xx, px) {
        var gx = Object.keys(xx);
        if (Object.getOwnPropertySymbols) {
          var Zx = Object.getOwnPropertySymbols(xx);
          px && (Zx = Zx.filter((function(px) {
            return Object.getOwnPropertyDescriptor(xx, px).enumerable
          }))), gx.push.apply(gx, Zx)
        }
        return gx
      }

      function Zx(xx) {
        for (var Zx = 1; arguments.length > Zx; Zx++) {
          var Px = null != arguments[Zx] ? arguments[Zx] : {};
          Zx % 2 ? gx(Object(Px), !0).forEach((function(gx) {
            px(xx, gx, Px[gx])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Px)) : gx(Object(Px)).forEach((function(px) {
            Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(Px, px))
          }))
        }
        return xx
      }

      function Px(xx, px, gx, Zx, Px, Ux, bx) {
        try {
          var Fx = xx[Ux](bx),
            fx = Fx.value
        } catch (xx) {
          return void gx(xx)
        }
        Fx.done ? px(fx) : Promise.resolve(fx).then(Zx, Px)
      }

      function Ux(xx) {
        return function() {
          var px = this,
            gx = arguments;
          return new Promise((function(Zx, Ux) {
            var bx = xx.apply(px, gx);

            function Fx(xx) {
              Px(bx, Zx, Ux, Fx, fx, "next", xx)
            }

            function fx(xx) {
              Px(bx, Zx, Ux, Fx, fx, "throw", xx)
            }
            Fx(void 0)
          }))
        }
      }
      const bx = ["type"];
      var Fx = function(xx) {
          return xx[xx.DomContentLoaded = 0] = "DomContentLoaded", xx[xx.Load = 1] = "Load", xx[xx.FullSnapshot = 2] = "FullSnapshot", xx[xx.IncrementalSnapshot = 3] = "IncrementalSnapshot", xx[xx.Meta = 4] = "Meta", xx[xx.Custom = 5] = "Custom", xx[xx.Plugin = 6] = "Plugin", xx
        }({}),
        fx = function(xx) {
          return xx[xx.Mutation = 0] = "Mutation", xx[xx.MouseMove = 1] = "MouseMove", xx[xx.MouseInteraction = 2] = "MouseInteraction", xx[xx.Scroll = 3] = "Scroll", xx[xx.ViewportResize = 4] = "ViewportResize", xx[xx.Input = 5] = "Input", xx[xx.TouchMove = 6] = "TouchMove", xx[xx.MediaInteraction = 7] = "MediaInteraction", xx[xx.StyleSheetRule = 8] = "StyleSheetRule", xx[xx.CanvasMutation = 9] = "CanvasMutation", xx[xx.Font = 10] = "Font", xx[xx.Log = 11] = "Log", xx[xx.Drag = 12] = "Drag", xx[xx.StyleDeclaration = 13] = "StyleDeclaration", xx[xx.Selection = 14] = "Selection", xx[xx.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", xx[xx.CustomElement = 16] = "CustomElement", xx
        }({}),
        zx = function(xx) {
          return xx[xx.MouseUp = 0] = "MouseUp", xx[xx.MouseDown = 1] = "MouseDown", xx[xx.Click = 2] = "Click", xx[xx.ContextMenu = 3] = "ContextMenu", xx[xx.DblClick = 4] = "DblClick", xx[xx.Focus = 5] = "Focus", xx[xx.Blur = 6] = "Blur", xx[xx.TouchStart = 7] = "TouchStart", xx[xx.TouchMove_Departed = 8] = "TouchMove_Departed", xx[xx.TouchEnd = 9] = "TouchEnd", xx[xx.TouchCancel = 10] = "TouchCancel", xx
        }({}),
        kx = function(xx) {
          return xx[xx.Mouse = 0] = "Mouse", xx[xx.Pen = 1] = "Pen", xx[xx.Touch = 2] = "Touch", xx
        }({}),
        sx = function(xx) {
          return xx[xx["2D"] = 0] = "2D", xx[xx.WebGL = 1] = "WebGL", xx[xx.WebGL2 = 2] = "WebGL2", xx
        }({}),
        ax = function(xx) {
          return xx[xx.Play = 0] = "Play", xx[xx.Pause = 1] = "Pause", xx[xx.Seeked = 2] = "Seeked", xx[xx.VolumeChange = 3] = "VolumeChange", xx[xx.RateChange = 4] = "RateChange", xx
        }({}),
        wx = function(xx) {
          return xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx
        }({});

      function Nx(xx, px) {
        return -1 !== xx.indexOf(px)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var lx = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${lx.source}`, "i"), new RegExp(lx.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Ix = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        cx = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        vx = {};

      function dx(xx) {
        if (vx[xx]) return vx[xx];
        const px = function(xx) {
            var px, gx;
            const Zx = null === (px = globalThis) || void 0 === px || null === (px = px.Zone) || void 0 === px || null === (gx = px.__symbol__) || void 0 === gx ? void 0 : gx.call(px, xx);
            return Zx && globalThis[Zx] ? globalThis[Zx] : void 0
          }(xx) || globalThis[xx],
          gx = px.prototype,
          Zx = xx in Ix ? Ix[xx] : void 0,
          Px = Boolean(Zx && Zx.every((xx => {
            var px;
            return Boolean(null === (px = Object.getOwnPropertyDescriptor(gx, xx)) || void 0 === px || null === (px = px.get) || void 0 === px ? void 0 : px.toString().includes("[native code]"))
          }))),
          Ux = xx in cx ? cx[xx] : void 0,
          bx = Boolean(Ux && Ux.every((xx => {
            var px;
            return "function" == typeof gx[xx] && (null === (px = gx[xx]) || void 0 === px ? void 0 : px.toString().includes("[native code]"))
          })));
        if (Px && bx) return vx[xx] = px.prototype, px.prototype;
        const Fx = document.createElement("iframe");
        Fx.style.display = "none";
        let fx = !1;
        try {
          document.body.appendChild(Fx);
          const Zx = Fx.contentWindow;
          if (!Zx) return px.prototype;
          const Px = Zx[xx].prototype;
          return Px ? (Nx(zx = navigator.userAgent, "AppleWebKit") && !Nx(zx, "Chrome") && (Fx.classList.add("rr-block", "ph-no-capture"), Fx.setAttribute("__rrwebUntaintedPrototype", xx), fx = !0), vx[xx] = Px) : gx
        } catch (xx) {
          return gx
        } finally {
          !fx && Fx.parentNode && document.body.removeChild(Fx)
        }
        var zx
      }
      var Yx = Object.create(null);

      function qx(xx, px, gx) {
        var Zx;
        const Px = Yx[xx],
          Ux = Px[gx];
        if (Ux) return Ux.call(px);
        const bx = dx(xx),
          Fx = null === (Zx = Object.getOwnPropertyDescriptor(bx, gx)) || void 0 === Zx ? void 0 : Zx.get;
        return Fx ? (Px[gx] = Fx, Fx.call(px)) : px[gx]
      }
      Yx.Node = Object.create(null), Yx.ShadowRoot = Object.create(null), Yx.MutationObserver = Object.create(null), Yx.Element = Object.create(null);
      var hx, nx = {};

      function ox(xx, px, gx) {
        const Zx = `${xx}.${String(gx)}`;
        if (nx[Zx]) return nx[Zx].bind(px);
        const Px = dx(xx)[gx];
        return "function" != typeof Px ? px[gx] : (nx[Zx] = Px, Px.bind(px))
      }

      function Lx() {
        return dx("MutationObserver").constructor
      }

      function Tx(xx, px, gx) {
        try {
          if (!(px in xx)) return () => {};
          const Zx = xx[px],
            Px = {
              next: Zx
            },
            Ux = gx((function() {
              for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
              return Px.next.apply(this, px)
            }));
          return "function" == typeof Ux && (Ux.prototype = Ux.prototype || {}, Object.defineProperties(Ux, {
            __rrweb_original__: {
              enumerable: !1,
              value: Zx
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Px
            }
          })), xx[px] = Ux, () => {
            if (xx[px] === Ux) return void(xx[px] = Px.next);
            const gx = xx => {
              var px;
              return "function" == typeof xx ? null !== (px = xx.__rrweb_layer__) && void 0 !== px ? px : xx.__posthog_layer__ : void 0
            };
            let Zx = xx[px],
              bx = gx(Zx);
            for (; bx;) {
              if (bx.next === Ux) return void(bx.next = Px.next);
              Zx = bx.next, bx = gx(Zx)
            }
          }
        } catch (xx) {
          return () => {}
        }
      }
      var Cx = {
        childNodes: xx => qx("Node", xx, "childNodes"),
        parentNode: xx => qx("Node", xx, "parentNode"),
        parentElement: xx => qx("Node", xx, "parentElement"),
        textContent: xx => qx("Node", xx, "textContent"),
        isConnected(xx) {
          if (void 0 === hx) {
            var px;
            const xx = null === (px = Object.getOwnPropertyDescriptor(dx("Node"), "isConnected")) || void 0 === px ? void 0 : px.get;
            hx = (null == xx ? void 0 : xx.toString().includes("[native code]")) ? xx : null
          }
          return null == hx ? void 0 : hx.call(xx)
        },
        contains: (xx, px) => ox("Node", xx, "contains")(px),
        getRootNode: xx => ox("Node", xx, "getRootNode")(),
        host: xx => xx && "host" in xx ? qx("ShadowRoot", xx, "host") : null,
        styleSheets: xx => xx.styleSheets,
        shadowRoot: xx => xx && "shadowRoot" in xx ? qx("Element", xx, "shadowRoot") : null,
        querySelector: (xx, px) => ox("Element", xx, "querySelector")(px),
        querySelectorAll: (xx, px) => ox("Element", xx, "querySelectorAll")(px),
        mutationObserver: Lx,
        patch: Tx
      };

      function Hx() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (xx) {}
        return Date.now()
      }
      var Bx = 0,
        ex = 0;

      function Xx() {
        Bx += 1
      }

      function yx() {
        return Bx
      }

      function Dx(xx, px) {
        return (px !== Bx || xx > 6e4) && (ex += 1, !0)
      }
      var Jx = 0,
        Qx = 0,
        Kx = 0,
        Wx = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        tx = null,
        Ox = null,
        Vx = [],
        Mx = 0,
        Gx = 0,
        Sx = {
          slowestBatchMs: 0
        },
        ux = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function ix(xx) {
        var px;
        (Jx += 1) > 1 || (Wx = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Vx = [], Mx = 0, Ox = (px = xx) && px > 0 ? px : null, Qx = Hx(), Kx = Bx)
      }

      function rx() {
        return 0 === Jx ? tx || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Jx -= 1) > 0 ? Wx : (Wx.durationMs = Hx() - Qx, Wx.deferredStylesheetCount = Mx, ux.deferredCount += Mx, Ox = null, Dx(Wx.durationMs, Kx) ? Wx : tx = Wx)
      }

      function mx(xx, px, gx) {
        let Zx = xx.length;
        if (gx >= 32) return Zx;
        for (let Px = 0; xx.length > Px; Px++) {
          const Ux = xx[Px];
          try {
            const xx = Ux.cssRules;
            if (xx && xx.length) Zx += mx(xx, px, gx + 1);
            else if (px && Ux.styleSheet) {
              const xx = Ux.styleSheet;
              if (!px.has(xx)) {
                px.add(xx);
                const Px = xx.rules || xx.cssRules;
                Px && (Zx += mx(Px, px, gx + 1))
              }
            }
          } catch (xx) {}
        }
        return Zx
      }

      function Ex(xx) {
        if (0 === Jx) return;
        const px = mx(xx, null, 0);
        Wx.cssRuleCount += px, Gx > 0 && (Wx.nonDeferrableCssRuleCount += px)
      }

      function jx(xx) {
        Gx += 1;
        try {
          return xx()
        } finally {
          Gx -= 1
        }
      }

      function Rx(xx) {
        Jx > 0 && (Wx.stylesheetMs += xx)
      }

      function Ax(xx) {
        if (0 === Jx || null === Ox) return !1;
        const px = Wx.cssRuleCount - Wx.nonDeferrableCssRuleCount;
        return px >= Ox || px + function(xx) {
          try {
            const px = xx && (xx.rules || xx.cssRules);
            if (!px) return 0;
            const gx = new WeakSet;
            return gx.add(xx), mx(px, gx, 0)
          } catch (xx) {
            return 0
          }
        }(xx) > Ox
      }

      function xp() {
        const xx = Vx;
        return Vx = [], xx
      }

      function pp() {
        ux.failedCount += 1
      }

      function gp(xx) {
        xx > 0 && (ux.abandonedCount += xx)
      }

      function Zp(xx) {
        return Zp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        }, Zp(xx)
      }

      function Pp(xx, px, gx) {
        return (px = function(xx) {
          var px = function(xx) {
            if ("object" != Zp(xx) || !xx) return xx;
            var px = xx[Symbol.toPrimitive];
            if (void 0 !== px) {
              var gx = px.call(xx, "string");
              if ("object" != Zp(gx)) return gx;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(xx)
          }(xx);
          return "symbol" == Zp(px) ? px : px + ""
        }(px)) in xx ? Object.defineProperty(xx, px, {
          value: gx,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : xx[px] = gx, xx
      }

      function Up(xx) {
        return xx.nodeType === xx.ELEMENT_NODE
      }

      function bp(xx) {
        const px = xx && "host" in xx && "mode" in xx && Cx.host(xx) || null;
        return Boolean(px && "shadowRoot" in px && Cx.shadowRoot(px) === xx)
      }

      function Fp(xx) {
        return "[object ShadowRoot]" === {}.toString.call(xx)
      }

      function fp(xx) {
        return xx.includes(" background-clip: text;") && !xx.includes(" -webkit-background-clip: text;") && (xx = xx.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), xx
      }

      function zp(xx) {
        const {
          cssText: px
        } = xx;
        if (3 > px.split('"').length) return px;
        const gx = ["@import", `url(${JSON.stringify(xx.href)})`];
        return "" === xx.layerName ? gx.push("layer") : xx.layerName && gx.push(`layer(${xx.layerName})`), xx.supportsText && gx.push(`supports(${xx.supportsText})`), xx.media.length && gx.push(xx.media.mediaText), gx.join(" ") + ";"
      }
      var kp = 0;

      function sp(xx) {
        const px = 0 === kp,
          gx = px ? Hx() : 0;
        kp += 1;
        try {
          const px = xx.rules || xx.cssRules;
          if (!px) return null;
          Ex(px);
          let gx = xx.href;
          return !gx && xx.ownerNode && (gx = xx.ownerNode.baseURI), fp(Array.from(px, (xx => ap(xx, gx))).join(""))
        } catch (xx) {
          return null
        } finally {
          kp -= 1, px && Rx(Hx() - gx)
        }
      }

      function ap(xx, px) {
        if (Np(xx)) {
          let px;
          try {
            px = sp(xx.styleSheet) || zp(xx)
          } catch (gx) {
            px = xx.cssText
          }
          try {
            var gx;
            if (px && (null === (gx = xx.styleSheet) || void 0 === gx ? void 0 : gx.href)) return Bp(px, xx.styleSheet.href)
          } catch (xx) {}
          return px
        } {
          let gx = xx.cssText;
          return lp(xx) && xx.selectorText.includes(":") && (gx = wp(gx)), px ? Bp(gx, px) : gx
        }
      }

      function wp(xx) {
        return xx.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Np(xx) {
        return "styleSheet" in xx
      }

      function lp(xx) {
        return "selectorText" in xx
      }
      var Ip = /^-?[A-Za-z_][\w-]*$/,
        cp = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var vp = class {
        constructor() {
          Pp(this, "idNodeMap", new Map), Pp(this, "nodeMetaMap", new WeakMap)
        }
        getId(xx) {
          var px, gx;
          return xx && null !== (px = null === (gx = this.getMeta(xx)) || void 0 === gx ? void 0 : gx.id) && void 0 !== px ? px : -1
        }
        VUx(xx) {
          return this.idNodeMap.get(xx) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(xx) {
          return this.nodeMetaMap.get(xx) || null
        }
        removeNodeFromMap(xx) {
          const px = this.getId(xx);
          if (this.idNodeMap.delete(px), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx))), Up(xx)) {
            const px = Cx.shadowRoot(xx);
            px && this.removeNodeFromMap(px), "IFRAME" === xx.nodeName && xx.contentDocument && this.removeNodeFromMap(xx.contentDocument)
          }
        }
        has(xx) {
          return this.idNodeMap.has(xx)
        }
        hasNode(xx) {
          return this.nodeMetaMap.has(xx)
        }
        add(xx, px) {
          this.idNodeMap.set(px.id, xx), this.nodeMetaMap.set(xx, px)
        }
        replace(xx, px) {
          const gx = this.VUx(xx);
          if (gx) {
            const xx = this.nodeMetaMap.get(gx);
            xx && this.nodeMetaMap.set(px, xx)
          }
          this.idNodeMap.set(xx, px)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function dp(xx) {
        let {
          element: px,
          maskInputOptions: gx,
          tagName: Zx,
          type: Px,
          value: Ux,
          maskInputFn: bx
        } = xx, Fx = Ux || "";
        const fx = Px && Yp(Px);
        return (gx[Zx.toLowerCase()] || fx && gx[fx]) && (Fx = bx ? bx(Fx, px) : "*".repeat(Fx.length)), Fx
      }

      function Yp(xx) {
        return xx.toLowerCase()
      }
      var qp = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function hp(xx) {
        let {
          element: px,
          name: gx,
          value: Zx,
          maskAllElementAttributes: Px,
          maskAttributeFn: Ux,
          isGenerated: bx = !1
        } = xx;
        return Zx ? Px ? bx && qp.has(Yp(gx)) ? Zx : "*".repeat(Zx.length) : Ux ? Ux(gx, Zx, px) : Zx : Zx
      }
      var np = "__rrweb_original__";

      function op(xx) {
        try {
          const px = xx.type;
          return xx.hasAttribute("data-rr-is-password") ? "password" : px ? Yp(px) : null
        } catch (xx) {
          return null
        }
      }
      var Lp = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Tp = /^(?:[a-z+]+:)?\/\//i,
        Cp = /^www\..*/i,
        Hp = /^(data:)([^,]*),(.*)/i;

      function Bp(xx, px) {
        return (xx || "").replace(Lp, ((xx, gx, Zx, Px, Ux, bx) => {
          const Fx = Zx || Ux || bx,
            fx = gx || Px || "";
          if (!Fx) return xx;
          if (Tp.test(Fx) || Cp.test(Fx)) return `url(${fx}${Fx}${fx})`;
          if (Hp.test(Fx)) return `url(${fx}${Fx}${fx})`;
          if ("/" === Fx[0]) return `url(${fx}${function(xx){let px="";return px=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],px=px.split("?")[0],px}(px)+Fx}${fx})`;
          const zx = px.split("/"),
            kx = Fx.split("/");
          zx.pop();
          for (const px of kx) "." !== px && (".." === px ? zx.pop() : zx.push(px));
          return `url(${fx}${zx.join("/")}${fx})`
        }))
      }
      var ep, Xp, yp = new Map,
        Dp = 1,
        Jp = new RegExp("[^a-z0-9-_:]");

      function Qp() {
        return Dp++
      }
      var Kp = !1,
        Wp = /^[^ \t\n\r\u000c]+/,
        tp = /^[, \t\n\r\u000c]+/,
        Op = new WeakMap;

      function Vp(xx, px) {
        return px && "" !== px.trim() ? Mp(xx, px) : px
      }

      function Mp(xx, px) {
        let gx = Op.get(xx);
        if (gx || (gx = xx.createElement("a"), Op.set(xx, gx)), px) {
          if (px.startsWith("blob:") || px.startsWith("data:")) return px
        } else px = "";
        return gx.setAttribute("href", px), gx.href
      }

      function Gp(xx, px) {
        return (null == px ? void 0 : px.maxBase64ImageLength) ? function(xx, px) {
          return px && xx.length > px ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : xx
        }(xx, px.maxBase64ImageLength) : xx
      }

      function Sp(xx, px, gx, Zx, Px, Ux) {
        if (!Zx) return Zx;
        if ("src" === gx || "href" === gx && ("use" !== px || "#" !== Zx[0])) {
          if ("link" === px && Px) {
            var bx;
            const xx = null === (bx = Px.sheet) || void 0 === bx ? void 0 : bx.href;
            if (xx) return xx
          }
          const gx = Vp(xx, Zx);
          if (gx.startsWith("data:")) {
            if ("img" === px && Px) {
              let xx = gx;
              return ((null == Ux ? void 0 : Ux.type) || void 0 !== (null == Ux ? void 0 : Ux.quality)) && (xx = function(xx, px, gx, Zx) {
                if (1e5 > px.length) return px;
                if (!xx.complete || 0 === xx.naturalWidth) return px;
                if (xx.naturalWidth > 4096 || xx.naturalHeight > 4096) return px;
                const Px = yp.get(px);
                if (Px && Px.type === gx && Px.quality === Zx) return Px.result;
                try {
                  const Px = document.createElement("canvas");
                  Px.width = xx.naturalWidth, Px.height = xx.naturalHeight;
                  const Ux = Px.getContext("2d");
                  if (!Ux) return px;
                  Ux.drawImage(xx, 0, 0);
                  const bx = Px.toDataURL(gx || "image/webp", null != Zx ? Zx : .4),
                    Fx = px.length > bx.length ? bx : px;
                  if (yp.size >= 10) {
                    const xx = yp.keys().next().value;
                    void 0 !== xx && yp.delete(xx)
                  }
                  return yp.set(px, {
                    type: gx,
                    quality: Zx,
                    result: Fx
                  }), Fx
                } catch (xx) {
                  return px
                }
              }(Px, gx, Ux.type, Ux.quality)), Gp(xx, Ux)
            }
            if ("image" === px) return Gp(gx, Ux)
          }
          return gx
        }
        if ("xlink:href" === gx && "#" !== Zx[0]) {
          const gx = Vp(xx, Zx);
          return "image" === px && gx.startsWith("data:") ? Gp(gx, Ux) : gx
        }
        return "background" !== gx || "table" !== px && "td" !== px && "th" !== px ? "srcset" === gx ? function(xx, px) {
          if ("" === px.trim()) return px;
          let gx = 0;

          function Zx(xx) {
            let Zx;
            const Px = xx.exec(px.substring(gx));
            return Px ? (Zx = Px[0], gx += Zx.length, Zx) : ""
          }
          const Px = [];
          for (; Zx(tp), px.length > gx;) {
            let Ux = Zx(Wp);
            if ("," === Ux.slice(-1)) Ux = Vp(xx, Ux.substring(0, Ux.length - 1)), Px.push(Ux);
            else {
              let Zx = "";
              Ux = Vp(xx, Ux);
              let bx = !1;
              for (;;) {
                const xx = px.charAt(gx);
                if ("" === xx) {
                  Px.push((Ux + Zx).trim());
                  break
                }
                if (bx) ")" === xx && (bx = !1);
                else {
                  if ("," === xx) {
                    gx += 1, Px.push((Ux + Zx).trim());
                    break
                  }
                  "(" === xx && (bx = !0)
                }
                Zx += xx, gx += 1
              }
            }
          }
          return Px.join(", ")
        }(xx, Zx) : "style" === gx ? Bp(Zx, Mp(xx)) : "object" === px && "data" === gx ? Vp(xx, Zx) : Zx : Vp(xx, Zx)
      }

      function ip(xx, px, gx) {
        return ("video" === xx || "audio" === xx) && "autoplay" === Yp(px)
      }

      function rp(xx) {
        return "string" == typeof xx && Yp(xx).split(/\s+/).includes("stylesheet")
      }

      function mp(xx, px, gx) {
        if (!xx) return !1;
        if (xx.nodeType !== xx.ELEMENT_NODE) return !!gx && mp(Cx.parentNode(xx), px, gx);
        for (let Zx = xx.classList.length; Zx--;)
          if (px.test(xx.classList[Zx])) return !0;
        return !!gx && mp(Cx.parentNode(xx), px, gx)
      }

      function Ep(xx, px, gx, Zx) {
        let Px;
        if (Up(xx)) {
          if (Px = xx, !Cx.childNodes(Px).length) return !1
        } else {
          if (null === Cx.parentElement(xx)) return !1;
          Px = Cx.parentElement(xx)
        }
        try {
          if ("string" == typeof px) {
            if (Zx) {
              if (Px.closest(`.${px}`)) return !0
            } else if (Px.classList.contains(px)) return !0
          } else if (mp(Px, px, Zx)) return !0;
          if (gx)
            if (Zx) {
              if (Px.closest(gx)) return !0
            } else if (Px.matches(gx)) return !0
        } catch (xx) {}
        return !1
      }

      function jp(xx, px, gx) {
        const Zx = xx.removeEventListener;
        "function" == typeof Zx && Zx.call(xx, px, gx)
      }
      var Rp = new Map;

      function Ap(xx, px) {
        return Array.from(xx.styleSheets).find((xx => xx.href === px))
      }

      function xg(xx) {
        return null == xx ? "" : xx.toLowerCase()
      }
      var pg = !1,
        gg = !1;

      function Zg(xx, px) {
        const {
          doc: gx,
          mirror: Zx,
          blockClass: Px,
          blockSelector: Ux,
          maskTextClass: bx,
          maskTextSelector: Fx,
          skipChild: fx = !1,
          inlineStylesheet: zx = !0,
          maskInputOptions: kx = {},
          maskTextFn: sx,
          maskInputFn: ax,
          maskAllElementAttributes: Nx = !1,
          maskAttributeFn: lx,
          slimDOMOptions: Ix,
          dataURLOptions: cx = {},
          inlineImages: vx = !1,
          recordCanvas: dx = !1,
          canvasMaskingConfigured: Yx,
          onSerialize: qx,
          onIframeLoad: hx,
          iframeLoadTimeout: nx = 5e3,
          onIframeListenerRegistered: ox,
          onStylesheetLoad: Lx,
          stylesheetLoadTimeout: Tx = 5e3,
          keepIframeSrcFn: Hx = () => !1,
          newlyAddedElement: Bx = !1,
          depth: ex = 0,
          maxDepth: Xx = 50
        } = px;
        let {
          needsMask: yx
        } = px, {
          preserveWhiteSpace: Dx = !0
        } = px;
        if (ex >= Xx) return gg = !0, pg || (pg = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Xx}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        yx || (yx = Ep(xx, bx, Fx, void 0 === yx)), Jx > 0 && (Wx.nodeCount += 1);
        const Qx = function(xx, px) {
          const {
            doc: gx,
            mirror: Zx,
            blockClass: Px,
            blockSelector: Ux,
            needsMask: bx,
            inlineStylesheet: Fx,
            maskInputOptions: fx = {},
            maskTextFn: zx,
            maskInputFn: kx,
            maskAllElementAttributes: sx = !1,
            maskAttributeFn: ax,
            dataURLOptions: Nx = {},
            inlineImages: lx,
            recordCanvas: Ix,
            canvasMaskingConfigured: cx,
            keepIframeSrcFn: vx,
            newlyAddedElement: dx = !1
          } = px, Yx = function(xx, px) {
            if (!px.hasNode(xx)) return;
            const gx = px.getId(xx);
            return 1 === gx ? void 0 : gx
          }(gx, Zx);
          switch (xx.nodeType) {
            case xx.DOCUMENT_NODE:
              return "CSS1Compat" !== xx.compatMode ? {
                type: wx.Document,
                childNodes: [],
                compatMode: xx.compatMode
              } : {
                type: wx.Document,
                childNodes: []
              };
            case xx.DOCUMENT_TYPE_NODE:
              return {
                type: wx.DocumentType, name: xx.name, publicId: xx.publicId, systemId: xx.systemId, rootId: Yx
              };
            case xx.ELEMENT_NODE:
              return function(xx, px) {
                const {
                  doc: gx,
                  blockClass: Zx,
                  blockSelector: Px,
                  inlineStylesheet: Ux,
                  maskInputOptions: bx = {},
                  maskInputFn: Fx,
                  maskAllElementAttributes: fx = !1,
                  maskAttributeFn: zx,
                  dataURLOptions: kx = {},
                  inlineImages: sx,
                  recordCanvas: ax,
                  canvasMaskingConfigured: Nx,
                  keepIframeSrcFn: lx,
                  newlyAddedElement: Ix = !1,
                  rootId: cx
                } = px, vx = function(xx, px, gx) {
                  try {
                    if ("string" == typeof px) {
                      if (xx.classList.contains(px)) return !0
                    } else
                      for (let gx = xx.classList.length; gx--;)
                        if (px.test(xx.classList[gx])) return !0;
                    if (gx) return xx.matches(gx)
                  } catch (xx) {}
                  return !1
                }(xx, Zx, Px), dx = function(xx) {
                  if (xx instanceof HTMLFormElement) return "form";
                  const px = Yp(xx.tagName);
                  return Jp.test(px) ? "div" : px
                }(xx), Yx = new Set;
                let qx = {};
                const hx = xx.attributes.length;
                for (let wx = 0; hx > wx; wx++) {
                  const px = xx.attributes[wx];
                  ip(dx, px.name) || (qx[px.name] = Sp(gx, dx, Yp(px.name), px.value, xx, kx))
                }
                if ("link" === dx && Ux && !vx && rp(qx.rel)) {
                  let px = xx.sheet;
                  if (!px) {
                    const Zx = function(xx) {
                      return xx.href
                    }(xx);
                    Zx && (px = Ap(gx, Zx), !px && Zx.includes(".css")) && (px = Ap(gx, window.location.origin + "/" + Zx.replace(window.location.href, "")))
                  }
                  let Zx = null;
                  px && (Ax(px) ? Jx > 0 && (Vx.push(xx), Mx += 1) : Zx = sp(px)), Zx && (delete qx.rel, delete qx.href, qx._cssText = Zx)
                }
                var nx;
                if ("style" === dx && xx.sheet && !(xx.innerText || Cx.textContent(xx) || "").trim().length) {
                  const px = jx((() => sp(xx.sheet)));
                  px && (qx._cssText = px)
                }
                if ("input" === dx || "textarea" === dx || "select" === dx) {
                  const px = xx.value,
                    gx = xx.checked;
                  "radio" !== qx.type && "checkbox" !== qx.type && "submit" !== qx.type && "button" !== qx.type && px ? qx.value = dp({
                    element: xx,
                    type: op(xx),
                    tagName: dx,
                    value: px,
                    maskInputOptions: bx,
                    maskInputFn: Fx
                  }) : gx && (qx.checked = gx)
                }
                if ("option" === dx && (xx.selected && !bx.select ? qx.selected = !0 : delete qx.selected), "dialog" === dx && xx.open) {
                  try {
                    qx.rr_open_mode = xx.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (xx) {
                    qx.rr_open_mode = "modal", qx.ph_rr_could_not_detect_modal = !0
                  }
                  Yx.add("rr_open_mode")
                }
                if ("canvas" === dx && ax && !(null == Nx ? void 0 : Nx())) try {
                  if ("2d" === xx.__context)(function(xx) {
                    const px = xx.getContext("2d");
                    if (!px) return !0;
                    for (let gx = 0; xx.width > gx; gx += 50)
                      for (let Zx = 0; xx.height > Zx; Zx += 50) {
                        const Px = px.getImageData,
                          Ux = np in Px ? Px[np] : Px;
                        let bx;
                        try {
                          bx = Ux.call(px, gx, Zx, Math.min(50, xx.width - gx), Math.min(50, xx.height - Zx))
                        } catch (xx) {
                          return !1
                        }
                        if (new Uint32Array(bx.data.buffer).some((xx => 0 !== xx))) return !1
                      }
                    return !0
                  })(xx) || (qx.rr_dataURL = xx.toDataURL(kx.type, kx.quality));
                  else if (!("__context" in xx)) {
                    const px = xx.toDataURL(kx.type, kx.quality),
                      Zx = gx.createElement("canvas");
                    Zx.width = xx.width, Zx.height = xx.height, px !== Zx.toDataURL(kx.type, kx.quality) && (qx.rr_dataURL = px)
                  }
                } catch (xx) {
                  "SecurityError" === (null == (nx = xx) ? void 0 : nx.name) ? Kp || (Kp = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", nx)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", nx)
                }
                let ox, Lx = !1;
                if ("img" === dx && sx) {
                  ep || (ep = gx.createElement("canvas"), Xp = ep.getContext("2d"));
                  const px = xx,
                    Zx = px.currentSrc || px.getAttribute("src") || "<unknown-src>",
                    Px = px.crossOrigin,
                    Ux = (px, gx) => Lx ? hp({
                      element: xx,
                      name: px,
                      value: gx,
                      maskAllElementAttributes: fx,
                      maskAttributeFn: zx
                    }) : gx,
                    bx = () => {
                      jp(px, "load", bx);
                      try {
                        ep.width = px.naturalWidth, ep.height = px.naturalHeight, Xp.drawImage(px, 0, 0);
                        const xx = ep.toDataURL(kx.type, kx.quality);
                        qx.rr_dataURL = Ux("rr_dataURL", xx)
                      } catch (xx) {
                        if ("anonymous" !== px.crossOrigin) return px.crossOrigin = "anonymous", void(px.complete && 0 !== px.naturalWidth ? bx() : px.addEventListener("load", bx));
                        console.warn(`Cannot inline img src=${Zx}! Error: ${xx}`)
                      }
                      "anonymous" === px.crossOrigin && (Px ? qx.crossOrigin = Ux("crossOrigin", Px) : px.removeAttribute("crossorigin"))
                    };
                  px.complete && 0 !== px.naturalWidth ? bx() : px.addEventListener("load", bx)
                }
                if ("audio" === dx || "video" === dx) {
                  const px = qx;
                  px.rr_mediaState = xx.paused ? "paused" : "played", Yx.add("rr_mediaState"), px.rr_mediaCurrentTime = xx.currentTime, px.rr_mediaPlaybackRate = xx.playbackRate, px.rr_mediaMuted = xx.muted, px.rr_mediaLoop = xx.loop, px.rr_mediaVolume = xx.volume
                }
                if (Ix || (xx.scrollLeft && (qx.rr_scrollLeft = xx.scrollLeft), xx.scrollTop && (qx.rr_scrollTop = xx.scrollTop)), vx) {
                  var Tx, Hx, Bx;
                  const {
                    width: px,
                    height: Zx,
                    left: Px,
                    top: Ux
                  } = xx.getBoundingClientRect(), bx = null === (Tx = gx.defaultView) || void 0 === Tx ? void 0 : Tx.getComputedStyle(xx);
                  qx = {
                    class: qx.class,
                    rr_width: `${px}px`,
                    rr_height: `${Zx}px`,
                    rr_left: `${Math.floor(Px+((null===(Hx=gx.defaultView)||void 0===Hx?void 0:Hx.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Ux+((null===(Bx=gx.defaultView)||void 0===Bx?void 0:Bx.scrollY)||0))}px`
                  }, Yx.add("rr_width"), Yx.add("rr_height"), Yx.add("rr_left"), Yx.add("rr_top"), bx && (qx.rr_position = bx.position || "static", Yx.add("rr_position"), bx.transform && "none" !== bx.transform && (qx.rr_transform = bx.transform, Yx.add("rr_transform")), bx.display && bx.display.startsWith("inline") && (qx.rr_display = bx.display, Yx.add("rr_display")))
                }
                if ("iframe" !== dx || lx(qx.src) || (xx.contentDocument || (qx.rr_src = qx.src), delete qx.src), fx || zx)
                  for (const [wx, Cx] of Object.entries(qx)) "string" != typeof Cx && null !== Cx || (qx[wx] = hp({
                    element: xx,
                    name: wx,
                    value: Cx,
                    maskAllElementAttributes: fx,
                    maskAttributeFn: zx,
                    isGenerated: Yx.has(wx)
                  }));
                Lx = !0;
                try {
                  customElements.get(dx) && (ox = !0)
                } catch (xx) {}
                return {
                  type: wx.Element,
                  tagName: dx,
                  attributes: qx,
                  childNodes: [],
                  isSVG: (ex = xx, Boolean("svg" === ex.tagName || ex.ownerSVGElement) || void 0),
                  needBlock: vx,
                  rootId: cx,
                  isCustom: ox
                };
                var ex
              }(xx, {
                doc: gx,
                blockClass: Px,
                blockSelector: Ux,
                inlineStylesheet: Fx,
                maskInputOptions: fx,
                maskInputFn: kx,
                maskAllElementAttributes: sx,
                maskAttributeFn: ax,
                dataURLOptions: Nx,
                inlineImages: lx,
                recordCanvas: Ix,
                canvasMaskingConfigured: cx,
                keepIframeSrcFn: vx,
                newlyAddedElement: dx,
                rootId: Yx
              });
            case xx.TEXT_NODE:
              return function(xx, px) {
                const {
                  needsMask: gx,
                  maskTextFn: Zx,
                  rootId: Px
                } = px, Ux = Cx.parentNode(xx), bx = Ux && Ux.tagName;
                let Fx = Cx.textContent(xx);
                const fx = "STYLE" === bx || void 0,
                  zx = "SCRIPT" === bx || void 0;
                if (fx && Fx) {
                  try {
                    var kx;
                    if (xx.nextSibling || xx.previousSibling);
                    else if (Ax(Ux.sheet));
                    else if (null === (kx = Ux.sheet) || void 0 === kx ? void 0 : kx.cssRules) {
                      const xx = sp(Ux.sheet);
                      xx && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(xx) && (Fx = xx)
                    }
                  } catch (px) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${px}`, xx)
                  }
                  Fx = Bp(Fx, Mp(px.doc))
                }
                return zx && (Fx = "SCRIPT_PLACEHOLDER"), !fx && !zx && Fx && gx && (Fx = Zx ? Zx(Fx, Cx.parentElement(xx)) : Fx.replace(/[\S]/g, "*")), {
                  type: wx.Text,
                  textContent: Fx || "",
                  isStyle: fx,
                  rootId: Px
                }
              }(xx, {
                doc: gx,
                needsMask: bx,
                maskTextFn: zx,
                rootId: Yx
              });
            case xx.CDATA_SECTION_NODE:
              return {
                type: wx.CDATA, textContent: "", rootId: Yx
              };
            case xx.COMMENT_NODE:
              return {
                type: wx.Comment, textContent: Cx.textContent(xx) || "", rootId: Yx
              };
            default:
              return !1
          }
        }(xx, {
          doc: gx,
          mirror: Zx,
          blockClass: Px,
          blockSelector: Ux,
          needsMask: yx,
          inlineStylesheet: zx,
          maskInputOptions: kx,
          maskTextFn: sx,
          maskInputFn: ax,
          maskAllElementAttributes: Nx,
          maskAttributeFn: lx,
          dataURLOptions: cx,
          inlineImages: vx,
          recordCanvas: dx,
          canvasMaskingConfigured: Yx,
          keepIframeSrcFn: Hx,
          newlyAddedElement: Bx
        });
        if (!Qx) return console.warn(xx, "not serialized"), null;
        let Kx;
        Kx = Zx.hasNode(xx) ? Zx.getId(xx) : function(xx, px) {
          if (px.comment && xx.type === wx.Comment) return !0;
          if (xx.type === wx.Element) {
            if (px.script && ("script" === xx.tagName || "link" === xx.tagName && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === xx.tagName && "prefetch" === xx.attributes.rel && "string" == typeof xx.attributes.href && "js" === function(xx) {
                var px;
                let gx;
                try {
                  gx = new URL(xx, window.location.href)
                } catch (xx) {
                  return null
                }
                const Zx = gx.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (px = null == Zx ? void 0 : Zx[1]) && void 0 !== px ? px : null
              }(xx.attributes.href))) return !0;
            if (px.headFavicon && ("link" === xx.tagName && "shortcut icon" === xx.attributes.rel || "meta" === xx.tagName && (xg(xx.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === xg(xx.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(xg(xx.attributes.rel))))) return !0;
            if ("meta" === xx.tagName) {
              if (px.headMetaDescKeywords && xg(xx.attributes.name).match(/^description|keywords$/)) return !0;
              if (px.headMetaSocial && (xg(xx.attributes.property).match(/^(og|twitter|fb):/) || xg(xx.attributes.name).match(/^(og|twitter):/) || "pinterest" === xg(xx.attributes.name))) return !0;
              if (px.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(xg(xx.attributes.name))) return !0;
              if (px.headMetaHttpEquiv && void 0 !== xx.attributes["http-equiv"]) return !0;
              if (px.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(xg(xx.attributes.name)) || xg(xx.attributes.property).match(/^article:/) || xg(xx.attributes.property).match(/^product:/))) return !0;
              if (px.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(xg(xx.attributes.name))) return !0
            }
          }
          return !1
        }(Qx, Ix) || !Dx && Qx.type === wx.Text && !Qx.isStyle && !Qx.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Qp();
        const tx = Object.assign(Qx, {
          id: Kx
        });
        if (Zx.add(xx, tx), -2 === Kx) return null;
        qx && qx(xx);
        let Ox = !fx;
        if (tx.type === wx.Element) {
          Ox = Ox && !tx.needBlock, delete tx.needBlock;
          const px = Cx.shadowRoot(xx);
          px && Fp(px) && (tx.isShadowHost = !0)
        }
        if ((tx.type === wx.Document || tx.type === wx.Element) && Ox) {
          Ix.headWhitespace && tx.type === wx.Element && "head" === tx.tagName && (Dx = !1);
          const px = {
            doc: gx,
            mirror: Zx,
            blockClass: Px,
            blockSelector: Ux,
            needsMask: yx,
            maskTextClass: bx,
            maskTextSelector: Fx,
            skipChild: fx,
            inlineStylesheet: zx,
            maskInputOptions: kx,
            maskTextFn: sx,
            maskInputFn: ax,
            maskAllElementAttributes: Nx,
            maskAttributeFn: lx,
            slimDOMOptions: Ix,
            dataURLOptions: cx,
            inlineImages: vx,
            recordCanvas: dx,
            canvasMaskingConfigured: Yx,
            preserveWhiteSpace: Dx,
            onSerialize: qx,
            onIframeLoad: hx,
            iframeLoadTimeout: nx,
            onIframeListenerRegistered: ox,
            onStylesheetLoad: Lx,
            stylesheetLoadTimeout: Tx,
            keepIframeSrcFn: Hx,
            depth: ex + 1,
            maxDepth: Xx
          };
          if (tx.type === wx.Element && "textarea" === tx.tagName && void 0 !== tx.attributes.value);
          else
            for (const gx of Array.from(Cx.childNodes(xx))) {
              const xx = Zg(gx, px);
              xx && tx.childNodes.push(xx)
            }
          let Bx = null;
          if (Up(xx) && (Bx = Cx.shadowRoot(xx)))
            for (const xx of Array.from(Cx.childNodes(Bx))) {
              const gx = Zg(xx, px);
              gx && (Fp(Bx) && (gx.isShadow = !0), tx.childNodes.push(gx))
            }
        }
        const Gx = Cx.parentNode(xx);
        if (Gx && bp(Gx) && Fp(Gx) && (tx.isShadow = !0), tx.type === wx.Element && "iframe" === tx.tagName) {
          const px = function(xx, px, gx) {
            const Zx = () => {},
              Px = xx.contentWindow;
            if (!Px) return Zx;
            let Ux;
            try {
              Ux = Px.document.readyState
            } catch (xx) {
              return Zx
            }
            const bx = () => px();
            if ("complete" !== Ux) {
              let Zx = !1,
                Px = null;
              const Ux = () => {
                  Zx || (Zx = !0, null !== Px && (clearTimeout(Px), Px = null), jp(xx, "load", Fx), xx.addEventListener("load", bx), px())
                },
                Fx = () => Ux();
              return Px = setTimeout(Ux, gx), xx.addEventListener("load", Fx), () => {
                null !== Px && (clearTimeout(Px), Px = null), Zx ? jp(xx, "load", bx) : (Zx = !0, jp(xx, "load", Fx))
              }
            }
            const Fx = "about:blank";
            let fx;
            try {
              fx = Px.location.href
            } catch (xx) {
              return Zx
            }
            if (fx !== Fx || xx.src === Fx || "" === xx.src) {
              const gx = setTimeout(px, 0);
              return xx.addEventListener("load", bx), () => {
                clearTimeout(gx), jp(xx, "load", bx)
              }
            }
            return xx.addEventListener("load", bx), () => {
              jp(xx, "load", bx)
            }
          }(xx, (() => {
            const px = xx.contentDocument;
            if (px && hx) {
              const gx = Zg(px, {
                doc: px,
                mirror: Zx,
                blockClass: Px,
                blockSelector: Ux,
                needsMask: yx,
                maskTextClass: bx,
                maskTextSelector: Fx,
                skipChild: !1,
                inlineStylesheet: zx,
                maskInputOptions: kx,
                maskTextFn: sx,
                maskInputFn: ax,
                maskAllElementAttributes: Nx,
                maskAttributeFn: lx,
                slimDOMOptions: Ix,
                dataURLOptions: cx,
                inlineImages: vx,
                recordCanvas: dx,
                canvasMaskingConfigured: Yx,
                preserveWhiteSpace: Dx,
                onSerialize: qx,
                onIframeLoad: hx,
                iframeLoadTimeout: nx,
                onIframeListenerRegistered: ox,
                onStylesheetLoad: Lx,
                stylesheetLoadTimeout: Tx,
                keepIframeSrcFn: Hx,
                depth: ex + 1,
                maxDepth: Xx
              });
              gx && hx(xx, gx)
            }
          }), nx);
          null == ox || ox(xx, px)
        }
        return tx.type === wx.Element && "link" === tx.tagName && rp(tx.attributes.rel) && function(px, fx, wx) {
          if (Rp.has(px)) return;
          let ox;
          try {
            ox = px.sheet
          } catch (xx) {
            return
          }
          if (ox) return;
          const Cx = new AbortController;
          let Bx = !1;
          const Jx = () => {
              if (!Bx) {
                Bx = !0;
                try {
                  (() => {
                    if (Lx) {
                      const px = Zg(xx, {
                        doc: gx,
                        mirror: Zx,
                        blockClass: Px,
                        blockSelector: Ux,
                        needsMask: yx,
                        maskTextClass: bx,
                        maskTextSelector: Fx,
                        skipChild: !1,
                        inlineStylesheet: zx,
                        maskInputOptions: kx,
                        maskTextFn: sx,
                        maskInputFn: ax,
                        maskAllElementAttributes: Nx,
                        maskAttributeFn: lx,
                        slimDOMOptions: Ix,
                        dataURLOptions: cx,
                        inlineImages: vx,
                        recordCanvas: dx,
                        canvasMaskingConfigured: Yx,
                        preserveWhiteSpace: Dx,
                        onSerialize: qx,
                        onIframeLoad: hx,
                        iframeLoadTimeout: nx,
                        onStylesheetLoad: Lx,
                        stylesheetLoadTimeout: Tx,
                        keepIframeSrcFn: Hx,
                        depth: ex,
                        maxDepth: Xx
                      });
                      px && Lx(xx, px)
                    }
                  })()
                } finally {
                  Rp.delete(px), Cx.abort()
                }
              }
            },
            Qx = setTimeout(Jx, wx);
          Cx.signal.addEventListener("abort", (() => clearTimeout(Qx)), {
            once: !0
          }), px.addEventListener("load", Jx, {
            signal: Cx.signal,
            once: !0
          }), Rp.set(px, Cx)
        }(xx, 0, Tx), tx
      }

      function Pg(xx) {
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
      var Ug = class xx {
        constructor() {
          Pp(this, "parentElement", null), Pp(this, "parentNode", null), Pp(this, "ownerDocument", void 0), Pp(this, "firstChild", null), Pp(this, "lastChild", null), Pp(this, "previousSibling", null), Pp(this, "nextSibling", null), Pp(this, "ELEMENT_NODE", 1), Pp(this, "TEXT_NODE", 3), Pp(this, "nodeType", void 0), Pp(this, "nodeName", void 0), Pp(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const xx = [];
          let px = this.firstChild;
          for (; px;) xx.push(px), px = px.nextSibling;
          return xx
        }
        contains(px) {
          if (!(px instanceof xx)) return !1;
          if (px.ownerDocument !== this.ownerDocument) return !1;
          if (px === this) return !0;
          for (; px.parentNode;) {
            if (px.parentNode === this) return !0;
            px = px.parentNode
          }
          return !1
        }
        appendChild(xx) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(xx, px) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(xx) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function bg(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Zx = {
          capture: !0,
          passive: !0
        };
        return gx.addEventListener(xx, px, Zx), () => Fg(gx, xx, px, Zx)
      }

      function Fg(xx, px, gx, Zx) {
        fg((() => {
          const Px = xx.removeEventListener;
          "function" == typeof Px && (void 0 !== Zx ? Px.call(xx, px, gx, Zx) : Px.call(xx, px, gx))
        }))
      }

      function fg(xx) {
        try {
          xx()
        } catch (xx) {
          if (!(xx instanceof DOMException && "SecurityError" === xx.name)) throw xx
        }
      }

      function zg(xx) {
        xx.forEach((xx => {
          if ("function" == typeof xx) try {
            xx()
          } catch (xx) {}
        }))
      }
      var kg = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        sg = {
          map: {},
          getId: () => (console.warn(kg), -1),
          VUx: () => (console.warn(kg), null),
          removeNodeFromMap() {
            console.warn(kg)
          },
          has: () => (console.warn(kg), !1),
          reset() {
            console.warn(kg)
          }
        };

      function ag(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Zx = null,
          Px = 0;
        return function() {
          for (var Ux = arguments.length, bx = new Array(Ux), Fx = 0; Fx < Ux; Fx++) bx[Fx] = arguments[Fx];
          const fx = Date.now();
          Px || !1 !== gx.leading || (Px = fx);
          const zx = px - (fx - Px),
            kx = this;
          0 >= zx || zx > px ? (Zx && (clearTimeout(Zx), Zx = null), Px = fx, xx.apply(kx, bx)) : Zx || !1 === gx.trailing || (Zx = setTimeout((() => {
            Px = !1 === gx.leading ? 0 : Date.now(), Zx = null, xx.apply(kx, bx)
          }), zx))
        }
      }

      function wg(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Ux = Px.Object.getOwnPropertyDescriptor(xx, px),
          bx = () => wg(xx, px, Ux || {}, !0);
        if (Zx) return Px.Object.defineProperty(xx, px, gx), bx;
        const Fx = function(xx) {
          let px = "function" == typeof xx.setTimeout ? xx.setTimeout : void 0;
          try {
            var gx, Zx;
            const Px = null === (gx = xx.Zone) || void 0 === gx || null === (Zx = gx.__symbol__) || void 0 === Zx ? void 0 : Zx.call(gx, "setTimeout"),
              Ux = Px ? xx[Px] : void 0;
            "function" == typeof Ux && (px = Ux)
          } catch (xx) {}
          if (!px) return () => {};
          const Px = px;
          return px => {
            try {
              Px.call(xx, px, 0)
            } catch (xx) {}
          }
        }(Px);
        return Px.Object.defineProperty(xx, px, {
          set(xx) {
            if (Fx((() => {
                try {
                  gx.set.call(this, xx)
                } catch (xx) {}
              })), Ux && Ux.set) {
              if (Ux.get) try {
                Ux.get.call(this)
              } catch (xx) {
                return
              }
              Ux.set.call(this, xx)
            }
          }
        }), bx
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (sg = new Proxy(sg, {
        get: (xx, px, gx) => ("map" === px && console.warn(kg), Reflect.get(xx, px, gx))
      }));
      var Ng = Date.now;

      function lg(xx) {
        var px, gx, Zx, Px;
        const Ux = xx.document;
        return {
          left: Ux.scrollingElement ? Ux.scrollingElement.scrollLeft : void 0 !== xx.pageXOffset ? xx.pageXOffset : Ux.documentElement.scrollLeft || (null == Ux ? void 0 : Ux.body) && (null === (px = Cx.parentElement(Ux.body)) || void 0 === px ? void 0 : px.scrollLeft) || (null == Ux || null === (gx = Ux.body) || void 0 === gx ? void 0 : gx.scrollLeft) || 0,
          top: Ux.scrollingElement ? Ux.scrollingElement.scrollTop : void 0 !== xx.pageYOffset ? xx.pageYOffset : (null == Ux ? void 0 : Ux.documentElement.scrollTop) || (null == Ux ? void 0 : Ux.body) && (null === (Zx = Cx.parentElement(Ux.body)) || void 0 === Zx ? void 0 : Zx.scrollTop) || (null == Ux || null === (Px = Ux.body) || void 0 === Px ? void 0 : Px.scrollTop) || 0
        }
      }

      function Ig() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function cg() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function vg(xx) {
        return xx ? xx.nodeType === xx.ELEMENT_NODE ? xx : Cx.parentElement(xx) : null
      }

      function dg(xx, px, gx, Zx) {
        if (!xx) return !1;
        const Px = vg(xx);
        if (!Px) return !1;
        try {
          if ("string" == typeof px) {
            if (Px.classList.contains(px)) return !0;
            if (Zx && null !== Px.closest("." + px)) return !0
          } else if (mp(Px, px, Zx)) return !0
        } catch (xx) {}
        if (gx) {
          if (Px.matches(gx)) return !0;
          if (Zx && null !== Px.closest(gx)) return !0
        }
        return !1
      }

      function Yg(xx, px, gx) {
        return !("TITLE" !== xx.tagName || !gx.headTitleMutations) || -2 === px.getId(xx)
      }

      function qg(xx, px) {
        if (bp(xx)) return !1;
        const gx = px.getId(xx);
        if (!px.has(gx)) return !0;
        const Zx = Cx.parentNode(xx);
        return (!Zx || Zx.nodeType !== xx.DOCUMENT_NODE) && (!Zx || qg(Zx, px))
      }

      function hg(xx) {
        return Boolean(xx.changedTouches)
      }

      function ng(xx, px) {
        return Boolean("IFRAME" === xx.nodeName && px.getMeta(xx))
      }

      function og(xx, px) {
        return Boolean("LINK" === xx.nodeName && xx.nodeType === xx.ELEMENT_NODE && xx.getAttribute && "stylesheet" === xx.getAttribute("rel") && px.getMeta(xx))
      }

      function Lg(xx) {
        return !!xx && (xx instanceof Ug && "shadowRoot" in xx ? Boolean(xx.shadowRoot) : Boolean(Cx.shadowRoot(xx)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ng = () => (new Date).getTime());
      var Tg = class {
        constructor() {
          Pp(this, "id", 1), Pp(this, "styleIDMap", new WeakMap), Pp(this, "idStyleMap", new Map)
        }
        getId(xx) {
          var px;
          return null !== (px = this.styleIDMap.get(xx)) && void 0 !== px ? px : -1
        }
        has(xx) {
          return this.styleIDMap.has(xx)
        }
        add(xx, px) {
          if (this.has(xx)) return this.getId(xx);
          let gx;
          return gx = void 0 === px ? this.id++ : px, this.styleIDMap.set(xx, gx), this.idStyleMap.set(gx, xx), gx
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

      function Cg(xx) {
        var px;
        let gx = null;
        return "getRootNode" in xx && (null === (px = Cx.getRootNode(xx)) || void 0 === px ? void 0 : px.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Cx.host(Cx.getRootNode(xx)) && (gx = Cx.host(Cx.getRootNode(xx))), gx
      }

      function Hg(xx) {
        const px = xx.ownerDocument;
        if (!px) return !1;
        if (Cx.contains(px, xx)) return !0;
        const gx = Cx.isConnected(xx);
        return "boolean" == typeof gx ? gx : function(xx) {
          const px = xx.ownerDocument;
          if (!px) return !1;
          const gx = function(xx) {
            let px, gx = xx;
            for (; px = Cg(gx);) gx = px;
            return gx
          }(xx);
          return Cx.contains(px, gx)
        }(xx)
      }

      function Bg(xx) {
        return "__ln" in xx
      }
      var eg, Xg = class {
          constructor() {
            Pp(this, "length", 0), Pp(this, "head", null), Pp(this, "tail", null)
          }
          get(xx) {
            if (xx >= this.length) throw new Error("Position outside of list range");
            let px = this.head;
            for (let gx = 0; xx > gx; gx++) px = (null == px ? void 0 : px.next) || null;
            return px
          }
          addNode(xx) {
            const px = {
              value: xx,
              previous: null,
              next: null
            };
            if (xx.__ln = px, xx.previousSibling && Bg(xx.previousSibling)) {
              const gx = xx.previousSibling.__ln.next;
              px.next = gx, px.previous = xx.previousSibling.__ln, xx.previousSibling.__ln.next = px, gx && (gx.previous = px)
            } else if (xx.nextSibling && Bg(xx.nextSibling) && xx.nextSibling.__ln.previous) {
              const gx = xx.nextSibling.__ln.previous;
              px.previous = gx, px.next = xx.nextSibling.__ln, xx.nextSibling.__ln.previous = px, gx && (gx.next = px)
            } else this.head && (this.head.previous = px), px.next = this.head, this.head = px;
            null === px.next && (this.tail = px), this.length++
          }
          removeNode(xx) {
            const px = xx.__ln;
            this.head && (px.previous ? (px.previous.next = px.next, px.next ? px.next.previous = px.previous : this.tail = px.previous) : (this.head = px.next, this.head ? this.head.previous = null : this.tail = null), xx.__ln && delete xx.__ln, this.length--)
          }
        },
        yg = (xx, px) => `${xx}@${px}`,
        Dg = class {
          constructor() {
            Pp(this, "frozen", !1), Pp(this, "locked", !1), Pp(this, "texts", []), Pp(this, "attributes", []), Pp(this, "attributeMap", new WeakMap), Pp(this, "generatedAttributes", new WeakMap), Pp(this, "removes", []), Pp(this, "mapRemoves", new Set), Pp(this, "movedMap", {}), Pp(this, "addedSet", new Set), Pp(this, "movedSet", new Set), Pp(this, "droppedSet", new Set), Pp(this, "removesSubTreeCache", new Set), Pp(this, "mutationCb", void 0), Pp(this, "blockClass", void 0), Pp(this, "blockSelector", void 0), Pp(this, "maskTextClass", void 0), Pp(this, "maskTextSelector", void 0), Pp(this, "inlineStylesheet", void 0), Pp(this, "maskInputOptions", void 0), Pp(this, "maskTextFn", void 0), Pp(this, "maskInputFn", void 0), Pp(this, "maskAllElementAttributes", void 0), Pp(this, "maskAttributeFn", void 0), Pp(this, "keepIframeSrcFn", void 0), Pp(this, "recordCanvas", void 0), Pp(this, "canvasMaskingConfigured", void 0), Pp(this, "inlineImages", void 0), Pp(this, "slimDOMOptions", void 0), Pp(this, "dataURLOptions", void 0), Pp(this, "doc", void 0), Pp(this, "mirror", void 0), Pp(this, "iframeManager", void 0), Pp(this, "stylesheetManager", void 0), Pp(this, "shadowDomManager", void 0), Pp(this, "canvasManager", void 0), Pp(this, "processedNodeManager", void 0), Pp(this, "unattachedDoc", void 0), Pp(this, "canvasManagerReleased", !1), Pp(this, "processMutations", (xx => {
              xx.forEach(this.processMutation), this.emit()
            })), Pp(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const xx = Hx(),
                px = yx();
              try {
                this.processBufferedMutations()
              } finally {
                gx = Hx() - xx, Zx = px, Jx > 0 || Dx(gx, null != Zx ? Zx : Bx) || gx > Sx.slowestBatchMs && (Sx.slowestBatchMs = gx)
              }
              var gx, Zx
            })), Pp(this, "processBufferedMutations", (() => {
              const xx = [],
                px = new Set,
                gx = new Xg,
                Zx = xx => {
                  let px = xx,
                    gx = -2;
                  for (; - 2 === gx;) px = px && px.nextSibling, gx = px && this.mirror.getId(px);
                  return gx
                };
              let Px;
              const Ux = Ux => {
                var bx;
                const Fx = Cx.parentNode(Ux);
                if (!Fx || !Hg(Ux) || "TEXTAREA" === Fx.tagName) return;
                if (this.isBlockedAtEmission(Fx)) return;
                const fx = bp(Fx) ? this.mirror.getId(Cg(Ux)) : this.mirror.getId(Fx),
                  zx = Zx(Ux);
                if (-1 === fx || -1 === zx) return gx.addNode(Ux);
                null !== (bx = Px) && void 0 !== bx || (Px = {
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
                    ng(xx, this.mirror) && this.iframeManager.addIframe(xx), og(xx, this.mirror) && this.stylesheetManager.trackLinkElement(xx), Lg(xx) && !dg(xx, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Cx.shadowRoot(xx), this.doc)
                  },
                  onIframeLoad: (xx, px) => {
                    this.iframeManager.attachIframe(xx, px), this.shadowDomManager.observeAttachShadow(xx)
                  },
                  onIframeListenerRegistered: (xx, px) => {
                    this.iframeManager.registerLoadListenerDisposer(xx, px)
                  },
                  onStylesheetLoad: (xx, px) => {
                    this.stylesheetManager.attachLinkElement(xx, px)
                  }
                });
                const kx = Zg(Ux, Px);
                kx && (xx.push({
                  parentId: fx,
                  nextId: zx,
                  node: kx
                }), px.add(kx.id))
              };
              for (const fx of this.mapRemoves) this.mapRemoves.delete(fx), this.mirror.removeNodeFromMap(fx);
              for (const fx of this.movedSet) Qg(this.removesSubTreeCache, fx) && !this.movedSet.has(Cx.parentNode(fx)) || Ux(fx);
              for (const fx of this.addedSet) Kg(this.droppedSet, fx) || Qg(this.removesSubTreeCache, fx) ? Kg(this.movedSet, fx) ? Ux(fx) : this.droppedSet.add(fx) : Ux(fx);
              let bx = null;
              for (; gx.length;) {
                let xx = null;
                if (bx) {
                  const px = this.mirror.getId(Cx.parentNode(bx.value)),
                    gx = Zx(bx.value); - 1 !== px && -1 !== gx && (xx = bx)
                }
                if (!xx) {
                  let px = gx.tail;
                  for (; px;) {
                    const gx = px;
                    if (px = px.previous, gx) {
                      const px = this.mirror.getId(Cx.parentNode(gx.value));
                      if (-1 === Zx(gx.value)) continue;
                      if (-1 !== px) {
                        xx = gx;
                        break
                      } {
                        const px = Cx.parentNode(gx.value);
                        if (px && px.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Zx = Cx.host(px);
                          if (-1 !== this.mirror.getId(Zx)) {
                            xx = gx;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!xx) {
                  for (; gx.head;) gx.removeNode(gx.head.value);
                  break
                }
                bx = xx.previous, gx.removeNode(xx.value), Ux(xx.value)
              }
              const Fx = {
                texts: this.texts.filter((xx => !this.isBlockedAtEmission(xx.node))).map((xx => {
                  const px = xx.node,
                    gx = Cx.parentNode(px);
                  return gx && "TEXTAREA" === gx.tagName && this.genTextAreaValueMutation(gx), {
                    id: this.mirror.getId(px),
                    value: xx.value
                  }
                })).filter((xx => !px.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
                attributes: this.attributes.filter((xx => !this.isBlockedAtEmission(xx.node))).map((xx => {
                  const {
                    attributes: px
                  } = xx;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof px.style) {
                    const gx = JSON.stringify(xx.styleDiff),
                      Zx = JSON.stringify(xx._unchangedStyles);
                    px.style.length > gx.length && (gx + Zx).split("var(").length === px.style.split("var(").length && (px.style = xx.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Zx, Px] of Object.entries(px))
                      if ("string" == typeof Px || null === Px) {
                        var gx;
                        px[Zx] = hp({
                          element: xx.node,
                          name: Zx,
                          value: Px,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (gx = this.generatedAttributes.get(xx.node)) || void 0 === gx ? void 0 : gx.has(Zx)
                        })
                      } return {
                    id: this.mirror.getId(xx.node),
                    attributes: px
                  }
                })).filter((xx => !px.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
                removes: this.removes,
                adds: xx
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Fx.texts.length || Fx.attributes.length || Fx.removes.length || Fx.adds.length) && this.mutationCb(Fx)
            })), Pp(this, "bufferBelongsToIframe", (xx => this.doc === xx.contentDocument)), Pp(this, "genTextAreaValueMutation", (xx => {
              let px = this.attributeMap.get(xx);
              px || (px = {
                node: xx,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(px), this.attributeMap.set(xx, px));
              const gx = Array.from(Cx.childNodes(xx), (xx => Cx.textContent(xx) || "")).join("");
              px.attributes.value = dp({
                element: xx,
                maskInputOptions: this.maskInputOptions,
                tagName: xx.tagName,
                type: op(xx),
                value: gx,
                maskInputFn: this.maskInputFn
              })
            })), Pp(this, "processMutation", (xx => {
              if (!Yg(xx.target, this.mirror, this.slimDOMOptions)) switch (xx.type) {
                case "characterData": {
                  const px = Cx.textContent(xx.target);
                  dg(xx.target, this.blockClass, this.blockSelector, !1) || px === xx.oldValue || this.texts.push({
                    value: Ep(xx.target, this.maskTextClass, this.maskTextSelector, !0) && px ? this.maskTextFn ? this.maskTextFn(px, vg(xx.target)) : px.replace(/[\S]/g, "*") : px,
                    node: xx.target
                  });
                  break
                }
                case "attributes": {
                  var px;
                  const Zx = xx.target,
                    Px = Yp(Zx.tagName),
                    Ux = xx.attributeName,
                    bx = null !== (px = xx.attributeNamespace) && void 0 !== px ? px : null;
                  let Fx = function(xx, px, gx) {
                      if (!gx) return px;
                      const Zx = xx.getAttributeNodeNS(gx, px);
                      if (Zx) return Zx.name;
                      if ("http://www.w3.org/1999/xlink" === gx) return `xlink:${px}`;
                      if ("http://www.w3.org/XML/1998/namespace" === gx) return `xml:${px}`;
                      if ("http://www.w3.org/2000/xmlns/" === gx) return "xmlns" === px ? px : `xmlns:${px}`;
                      const Px = xx.lookupPrefix(gx);
                      return Px ? `${Px}:${px}` : px
                    }(Zx, Ux, bx),
                    fx = bx ? Zx.getAttributeNS(bx, Ux) : xx.target.getAttribute(Ux);
                  if ("value" === Fx) {
                    const xx = Zx,
                      px = op(xx);
                    fx = dp({
                      element: xx,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Zx.tagName,
                      type: px,
                      value: fx,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (dg(xx.target, this.blockClass, this.blockSelector, !1) || fx === xx.oldValue) return;
                  let zx = this.attributeMap.get(xx.target);
                  const kx = "iframe" === Px && "src" === Fx;
                  if (kx && !this.keepIframeSrcFn(fx) && Zx.contentDocument) return;
                  if ("type" === Fx && "input" === Px && "password" === (xx.oldValue || "").toLowerCase() && Zx.setAttribute("data-rr-is-password", "true"), !ip(Px, Fx)) {
                    var gx;
                    zx || (zx = {
                      node: xx.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(zx), this.attributeMap.set(xx.target, zx));
                    const px = Sp(this.doc, Px, Yp(Fx), fx, Zx, this.dataURLOptions);
                    if (kx && !this.keepIframeSrcFn(fx) && (Fx = "rr_src"), zx.attributes[Fx] = px, null === (gx = this.generatedAttributes.get(xx.target)) || void 0 === gx || gx.delete(Fx), "style" === Fx) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (xx) {
                        this.unattachedDoc = this.doc
                      }
                      const px = this.unattachedDoc.createElement("span"),
                        gx = Zx.style;
                      xx.oldValue && (px.style.cssText = xx.oldValue);
                      for (const xx of Array.from(gx)) {
                        const Zx = gx.getPropertyValue(xx),
                          Px = gx.getPropertyPriority(xx);
                        Zx !== px.style.getPropertyValue(xx) || Px !== px.style.getPropertyPriority(xx) ? zx.styleDiff[xx] = "" === Px ? Zx : [Zx, Px] : zx._unchangedStyles[xx] = [Zx, Px]
                      }
                      for (const xx of Array.from(px.style)) "" === gx.getPropertyValue(xx) && (zx.styleDiff[xx] = !1)
                    } else if ("open" === Fx && "dialog" === Px) {
                      zx.attributes.rr_open_mode = Zx.matches("dialog:modal") ? "modal" : "non-modal";
                      let px = this.generatedAttributes.get(xx.target);
                      px || (px = new Set, this.generatedAttributes.set(xx.target, px)), px.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (dg(xx.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === xx.target.tagName) return void this.genTextAreaValueMutation(xx.target);
                  xx.addedNodes.forEach((px => this.genAdds(px, xx.target))), xx.removedNodes.forEach((px => {
                    const gx = this.mirror.getId(px),
                      Zx = bp(xx.target) ? this.mirror.getId(Cx.host(xx.target)) : this.mirror.getId(xx.target);
                    dg(xx.target, this.blockClass, this.blockSelector, !1) || Yg(px, this.mirror, this.slimDOMOptions) || ! function(xx, px) {
                      return -1 !== px.getId(xx)
                    }(px, this.mirror) || (this.addedSet.has(px) ? (Jg(this.addedSet, px), this.droppedSet.add(px)) : this.addedSet.has(xx.target) && -1 === gx || qg(xx.target, this.mirror) || (this.movedSet.has(px) && this.movedMap[yg(gx, Zx)] ? Jg(this.movedSet, px) : (this.removes.push({
                      parentId: Zx,
                      id: gx,
                      isShadow: !(!bp(xx.target) || !Fp(xx.target)) || void 0
                    }), function(xx, px) {
                      const gx = [xx];
                      for (; gx.length;) {
                        const xx = gx.pop();
                        px.has(xx) || (px.add(xx), Cx.childNodes(xx).forEach((xx => gx.push(xx))))
                      }
                    }(px, this.removesSubTreeCache))), this.mapRemoves.add(px))
                  }))
              }
            })), Pp(this, "genAdds", ((xx, px) => {
              if (!this.processedNodeManager.inOtherBuffer(xx, this)) {
                if (this.addedSet.has(xx)) return this.addedSet.delete(xx), void this.addedSet.add(xx);
                if (!this.movedSet.has(xx)) {
                  if (this.mirror.hasNode(xx)) {
                    if (Yg(xx, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(xx);
                    let gx = null;
                    px && this.mirror.hasNode(px) && (gx = this.mirror.getId(px)), gx && -1 !== gx && (this.movedMap[yg(this.mirror.getId(xx), gx)] = !0)
                  } else this.addedSet.add(xx), this.droppedSet.delete(xx);
                  if (!dg(xx, this.blockClass, this.blockSelector, !1)) {
                    if (xx.nodeType === xx.TEXT_NODE) return;
                    const px = Cx.childNodes(xx);
                    for (let xx = 0, gx = px.length; gx > xx; xx++) {
                      const gx = px[xx];
                      gx && this.genAdds(gx)
                    }
                    if (Lg(xx)) {
                      const px = Cx.childNodes(Cx.shadowRoot(xx));
                      for (let gx = 0, Zx = px.length; Zx > gx; gx++) {
                        const Zx = px[gx];
                        Zx && (this.processedNodeManager.add(Zx, this), this.genAdds(Zx, xx))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(xx) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((px => {
              this[px] = xx[px]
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
            const px = this.blockClass,
              gx = px && "string" != typeof px && (px.global || px.sticky) ? new RegExp(px) : null;
            for (; xx;) {
              if (gx && (gx.lastIndex = 0), dg(xx, gx || px, this.blockSelector, !0)) return !0;
              const Zx = "getRootNode" in xx ? Cx.getRootNode(xx) : null;
              xx = (null == Zx ? void 0 : Zx.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Cx.host(Zx) : null
            }
            return !1
          }
        };

      function Jg(xx, px) {
        const gx = [px];
        for (; gx.length;) {
          const px = gx.pop();
          if (xx.delete(px), px.nodeType === px.TEXT_NODE) continue;
          const Zx = Cx.childNodes(px);
          for (let xx = 0, Px = Zx.length; Px > xx; xx++) {
            const px = Zx[xx];
            px && gx.push(px)
          }
        }
      }

      function Qg(xx, px, gx) {
        return 0 !== xx.size && function(xx, px) {
          const gx = Cx.parentNode(px);
          return !!gx && xx.has(gx)
        }(xx, px)
      }

      function Kg(xx, px) {
        if (0 === xx.size) return !1;
        let gx = Cx.parentNode(px);
        for (; gx;) {
          if (xx.has(gx)) return !0;
          gx = Cx.parentNode(gx)
        }
        return !1
      }
      var Wg = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return eg ? function() {
            try {
              return xx(...arguments)
            } catch (xx) {
              if (eg && !0 === eg(xx, px)) return;
              throw xx
            }
          } : xx
        },
        tg = [];

      function Og(xx) {
        try {
          if ("composedPath" in xx) {
            const px = xx.composedPath();
            if (px.length) return px[0]
          } else if ("path" in xx && xx.path.length) return xx.path[0]
        } catch (xx) {}
        return xx && xx.target
      }

      function Vg(xx, px) {
        const gx = new Dg;
        let Zx;
        gx.init(xx);
        try {
          Zx = new(Lx())(Wg(gx.processMutations.bind(gx)));
          const Px = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return xx.attributeFilter && xx.attributeFilter.length > 0 && (Px.attributeFilter = xx.attributeFilter), Zx.observe(px, Px), tg.push(gx), {
            observer: Zx,
            buffer: gx
          }
        } catch (xx) {
          try {
            null == Zx || Zx.disconnect(), gx.destroy(), gx.reset()
          } catch (xx) {}
          throw xx
        }
      }

      function Mg(xx) {
        let {
          scrollCb: px,
          doc: gx,
          mirror: Zx,
          blockClass: Px,
          blockSelector: Ux,
          sampling: bx
        } = xx;
        const Fx = new Map,
          fx = xx => {
            const bx = Og(xx);
            if (!bx || dg(bx, Px, Ux, !0)) return;
            const fx = Zx.getId(bx);
            let zx, kx;
            if (bx === gx && gx.defaultView) {
              const xx = lg(gx.defaultView);
              zx = xx.left, kx = xx.top
            } else zx = bx.scrollLeft, kx = bx.scrollTop;
            const sx = `${zx},${kx}`;
            Fx.get(fx) !== sx && (Fx.set(fx, sx), px({
              id: fx,
              x: zx,
              y: kx
            }))
          },
          zx = [bg("scroll", Wg(ag(Wg((xx => fx(xx))), bx.scroll || 100)), gx)];
        return "onscrollend" in gx && zx.push(bg("scrollend", Wg(fx), gx)), () => zx.forEach((xx => xx()))
      }

      function Gg(xx, px) {
        for (let gx = tg.length - 1; gx >= 0; gx--) {
          const Zx = tg[gx];
          if (!Zx) continue;
          let Px = Zx.bufferBelongsToIframe(xx);
          !Px && px && px.has(Zx.bufferDoc()) && (Px = !0), Px && (Zx.reset(), tg.splice(gx, 1))
        }
      }
      var Sg = ["INPUT", "TEXTAREA", "SELECT"],
        ug = new WeakMap;

      function ig(xx) {
        return function xx(px, gx) {
          if (Rg("CSSGroupingRule") && px.parentRule instanceof CSSGroupingRule || Rg("CSSMediaRule") && px.parentRule instanceof CSSMediaRule || Rg("CSSSupportsRule") && px.parentRule instanceof CSSSupportsRule || Rg("CSSConditionRule") && px.parentRule instanceof CSSConditionRule) {
            const Zx = Array.from(px.parentRule.cssRules).indexOf(px);
            return gx.unshift(Zx), xx(px.parentRule, gx)
          }
          if (px.parentStyleSheet) {
            const xx = Array.from(px.parentStyleSheet.cssRules).indexOf(px);
            gx.unshift(xx)
          }
          return gx
        }(xx, [])
      }

      function rg(xx, px, gx) {
        let Zx, Px;
        return xx ? (xx.ownerNode ? Zx = px.getId(xx.ownerNode) : Px = gx.getId(xx), {
          styleId: Px,
          id: Zx
        }) : {}
      }

      function mg(xx, px) {
        let {
          mirror: gx,
          stylesheetManager: Zx
        } = xx;
        var Px, Ux;
        let bx = null;
        bx = gx.getId("#document" === px.nodeName ? px : Cx.host(px));
        const Fx = "#document" === px.nodeName ? null === (Px = px.defaultView) || void 0 === Px ? void 0 : Px.Document : null === (Ux = px.ownerDocument) || void 0 === Ux || null === (Ux = Ux.defaultView) || void 0 === Ux ? void 0 : Ux.ShadowRoot,
          fx = (null == Fx ? void 0 : Fx.prototype) ? Object.getOwnPropertyDescriptor(null == Fx ? void 0 : Fx.prototype, "adoptedStyleSheets") : void 0;
        return null !== bx && -1 !== bx && Fx && fx ? (Object.defineProperty(px, "adoptedStyleSheets", {
          configurable: fx.configurable,
          enumerable: fx.enumerable,
          get() {
            var xx;
            return null === (xx = fx.get) || void 0 === xx ? void 0 : xx.call(this)
          },
          set(xx) {
            let px;
            try {
              var gx;
              px = null === (gx = fx.set) || void 0 === gx ? void 0 : gx.call(this, xx)
            } catch (xx) {
              if (xx && "object" == typeof xx && "NotAllowedError" === xx.name) return;
              throw xx
            }
            if (null !== bx && -1 !== bx) try {
              Zx.adoptStyleSheets(xx, bx)
            } catch (xx) {}
            return px
          }
        }), Wg((() => {
          Object.defineProperty(px, "adoptedStyleSheets", {
            configurable: fx.configurable,
            enumerable: fx.enumerable,
            get: fx.get,
            set: fx.set
          })
        }))) : () => {}
      }
      var Eg = new Set;

      function jg(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gx = xx.doc.defaultView;
        if (!gx) return () => {};
        let Px, Ux;
        ! function(xx, px) {
          const {
            mutationCb: gx,
            mousemoveCb: Zx,
            mouseInteractionCb: Px,
            scrollCb: Ux,
            viewportResizeCb: bx,
            inputCb: Fx,
            mediaInteractionCb: fx,
            styleSheetRuleCb: zx,
            styleDeclarationCb: kx,
            canvasMutationCb: sx,
            fontCb: ax,
            selectionCb: wx,
            customElementCb: Nx
          } = xx;
          xx.mutationCb = function() {
            px.mutation && px.mutation(...arguments), gx(...arguments)
          }, xx.mousemoveCb = function() {
            px.mousemove && px.mousemove(...arguments), Zx(...arguments)
          }, xx.mouseInteractionCb = function() {
            px.mouseInteraction && px.mouseInteraction(...arguments), Px(...arguments)
          }, xx.scrollCb = function() {
            px.scroll && px.scroll(...arguments), Ux(...arguments)
          }, xx.viewportResizeCb = function() {
            px.viewportResize && px.viewportResize(...arguments), bx(...arguments)
          }, xx.inputCb = function() {
            px.input && px.input(...arguments), Fx(...arguments)
          }, xx.mediaInteractionCb = function() {
            px.mediaInteaction && px.mediaInteaction(...arguments), fx(...arguments)
          }, xx.styleSheetRuleCb = function() {
            px.styleSheetRule && px.styleSheetRule(...arguments), zx(...arguments)
          }, xx.styleDeclarationCb = function() {
            px.styleDeclaration && px.styleDeclaration(...arguments), kx(...arguments)
          }, xx.canvasMutationCb = function() {
            px.canvasMutation && px.canvasMutation(...arguments), sx(...arguments)
          }, xx.fontCb = function() {
            px.font && px.font(...arguments), ax(...arguments)
          }, xx.selectionCb = function() {
            px.selection && px.selection(...arguments), wx(...arguments)
          }, xx.customElementCb = function() {
            px.customElement && px.customElement(...arguments), Nx(...arguments)
          }
        }(xx, px);
        const bx = [],
          Fx = Wg((() => {
            try {
              if (Ux) try {
                Ux.destroy(), Ux.reset()
              } finally {
                const xx = tg.indexOf(Ux); - 1 !== xx && tg.splice(xx, 1)
              }
              xx.shadowDomManager.resetForDoc(xx.doc), null == Px || Px.disconnect()
            } finally {
              zg(bx)
            }
          })),
          sx = (xx, px) => {
            const gx = Wg((() => {
              try {
                return px()
              } catch (px) {
                throw Eg.add(xx), px
              }
            }))();
            "function" == typeof gx && bx.push(gx)
          };
        try {
          if (xx.recordDOM && sx("mutation", (() => {
              const px = Vg(xx, xx.doc);
              Px = px.observer, Ux = px.buffer
            })), sx("move", (() => function(xx) {
              let {
                mousemoveCb: px,
                sampling: gx,
                doc: Zx,
                mirror: Px
              } = xx;
              if (!1 === gx.mousemove) return () => {};
              const Ux = "number" == typeof gx.mousemove ? gx.mousemove : 50,
                bx = "number" == typeof gx.mousemoveCallback ? gx.mousemoveCallback : 500;
              let Fx, zx = [];
              const kx = ag(Wg((xx => {
                  const gx = Date.now() - Fx;
                  px(zx.map((xx => (xx.timeOffset -= gx, xx))), xx), zx = [], Fx = null
                })), bx),
                sx = Wg(ag(Wg((xx => {
                  const px = Og(xx),
                    {
                      clientX: gx,
                      clientY: Zx
                    } = hg(xx) ? xx.changedTouches[0] : xx;
                  Fx || (Fx = Ng()), zx.push({
                    x: gx,
                    y: Zx,
                    id: Px.getId(px),
                    timeOffset: Ng() - Fx
                  }), kx("undefined" != typeof DragEvent && xx instanceof DragEvent ? fx.Drag : xx instanceof MouseEvent ? fx.MouseMove : fx.TouchMove)
                })), Ux, {
                  trailing: !1
                })),
                ax = [bg("mousemove", sx, Zx), bg("touchmove", sx, Zx), bg("drag", sx, Zx)];
              return Wg((() => {
                ax.forEach((xx => xx()))
              }))
            }(xx))), sx("mouseInteraction", (() => function(xx) {
              let {
                mouseInteractionCb: px,
                doc: gx,
                mirror: Px,
                blockClass: Ux,
                blockSelector: bx,
                sampling: Fx
              } = xx;
              if (!1 === Fx.mouseInteraction) return () => {};
              const fx = !0 === Fx.mouseInteraction || void 0 === Fx.mouseInteraction ? {} : Fx.mouseInteraction,
                sx = [];
              let ax = null;
              return Object.keys(zx).filter((xx => Number.isNaN(Number(xx)) && !xx.endsWith("_Departed") && !1 !== fx[xx])).forEach((xx => {
                let Fx = Yp(xx);
                const fx = (xx => gx => {
                  const Fx = Og(gx);
                  if (dg(Fx, Ux, bx, !0)) return;
                  let fx = null,
                    sx = xx;
                  if ("pointerType" in gx) {
                    switch (gx.pointerType) {
                      case "mouse":
                        fx = kx.Mouse;
                        break;
                      case "touch":
                        fx = kx.Touch;
                        break;
                      case "pen":
                        fx = kx.Pen
                    }
                    fx === kx.Touch && (zx[xx] === zx.MouseDown ? sx = "TouchStart" : zx[xx] === zx.MouseUp && (sx = "TouchEnd"))
                  } else hg(gx) && (fx = kx.Touch);
                  null !== fx ? (ax = fx, (sx.startsWith("Touch") && fx === kx.Touch || sx.startsWith("Mouse") && fx === kx.Mouse) && (fx = null)) : zx[xx] === zx.Click && (fx = ax, ax = null);
                  const wx = hg(gx) ? gx.changedTouches[0] : gx;
                  if (!wx) return;
                  const Nx = Px.getId(Fx),
                    {
                      clientX: lx,
                      clientY: Ix
                    } = wx;
                  Wg(px)(Zx({
                    type: zx[sx],
                    id: Nx,
                    x: lx,
                    y: Ix
                  }, null !== fx && {
                    pointerType: fx
                  }))
                })(xx);
                if (window.PointerEvent) switch (zx[xx]) {
                  case zx.MouseDown:
                  case zx.MouseUp:
                    Fx = Fx.replace("mouse", "pointer");
                    break;
                  case zx.TouchStart:
                  case zx.TouchEnd:
                    return
                }
                sx.push(bg(Fx, fx, gx))
              })), Wg((() => {
                sx.forEach((xx => xx()))
              }))
            }(xx))), sx("scroll", (() => Mg(xx))), sx("viewportResize", (() => function(xx, px) {
              let {
                viewportResizeCb: gx
              } = xx, {
                win: Zx
              } = px, Px = -1, Ux = -1;
              return bg("resize", Wg(ag(Wg((() => {
                const xx = Ig(),
                  px = cg();
                Px === xx && Ux === px || (gx({
                  width: Number(px),
                  height: Number(xx)
                }), Px = xx, Ux = px)
              })), 200)), Zx)
            }(xx, {
              win: gx
            }))), sx("input", (() => function(xx) {
              let {
                inputCb: px,
                doc: gx,
                mirror: Px,
                blockClass: Ux,
                blockSelector: bx,
                ignoreClass: Fx,
                ignoreSelector: fx,
                maskInputOptions: zx,
                maskInputFn: kx,
                sampling: sx,
                userTriggeredOnInput: ax
              } = xx;

              function wx(xx) {
                let px = Og(xx);
                const Zx = xx.isTrusted,
                  Px = gx.defaultView;
                if (px && Px && !(px instanceof Px.HTMLElement)) return;
                const sx = px && px.tagName;
                if (px && "OPTION" === sx && (px = Cx.parentElement(px)), !px || !sx || 0 > Sg.indexOf(sx) || dg(px, Ux, bx, !0)) return;
                if (px.classList.contains(Fx) || fx && px.matches(fx)) return;
                let wx = px.value,
                  lx = !1;
                const Ix = op(px) || "";
                "radio" === Ix || "checkbox" === Ix ? lx = px.checked : (zx[sx.toLowerCase()] || zx[Ix]) && (wx = dp({
                  element: px,
                  maskInputOptions: zx,
                  tagName: sx,
                  type: Ix,
                  value: wx,
                  maskInputFn: kx
                })), Nx(px, ax ? {
                  text: wx,
                  isChecked: lx,
                  userTriggered: Zx
                } : {
                  text: wx,
                  isChecked: lx
                });
                const cx = px.name;
                "radio" === Ix && cx && lx && gx.querySelectorAll(`input[type="radio"][name="${cx}"]`).forEach((xx => {
                  if (xx !== px) {
                    const px = xx.value;
                    Nx(xx, ax ? {
                      text: px,
                      isChecked: !lx,
                      userTriggered: !1
                    } : {
                      text: px,
                      isChecked: !lx
                    })
                  }
                }))
              }

              function Nx(xx, gx) {
                const Ux = ug.get(xx);
                if (!Ux || Ux.text !== gx.text || Ux.isChecked !== gx.isChecked) {
                  ug.set(xx, gx);
                  const Ux = Px.getId(xx);
                  Wg(px)(Zx(Zx({}, gx), {}, {
                    id: Ux
                  }))
                }
              }
              const lx = ("last" === sx.input ? ["change"] : ["input", "change"]).map((xx => bg(xx, Wg(wx), gx))),
                Ix = gx.defaultView;
              if (!Ix) return () => {
                lx.forEach((xx => xx()))
              };
              const cx = Ix.Object.getOwnPropertyDescriptor(Ix.HTMLInputElement.prototype, "value");
              return cx && cx.set && lx.push(...[
                [Ix.HTMLInputElement.prototype, "value"],
                [Ix.HTMLInputElement.prototype, "checked"],
                [Ix.HTMLSelectElement.prototype, "value"],
                [Ix.HTMLTextAreaElement.prototype, "value"],
                [Ix.HTMLSelectElement.prototype, "selectedIndex"],
                [Ix.HTMLOptionElement.prototype, "selected"]
              ].map((xx => wg(xx[0], xx[1], {
                set() {
                  Wg(wx)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Ix)))), Wg((() => {
                zg(lx)
              }))
            }(xx))), sx("mediaInteraction", (() => function(xx) {
              let {
                mediaInteractionCb: px,
                blockClass: gx,
                blockSelector: Zx,
                mirror: Px,
                sampling: Ux,
                doc: bx
              } = xx;
              const Fx = Wg((xx => ag(Wg((Ux => {
                  const bx = Og(Ux);
                  if (!bx || dg(bx, gx, Zx, !0)) return;
                  const {
                    currentTime: Fx,
                    volume: fx,
                    muted: zx,
                    playbackRate: kx,
                    loop: sx
                  } = bx;
                  px({
                    type: xx,
                    id: Px.getId(bx),
                    currentTime: Fx,
                    volume: fx,
                    muted: zx,
                    playbackRate: kx,
                    loop: sx
                  })
                })), Ux.media || 500))),
                fx = [bg("play", Fx(ax.Play), bx), bg("pause", Fx(ax.Pause), bx), bg("seeked", Fx(ax.Seeked), bx), bg("volumechange", Fx(ax.VolumeChange), bx), bg("ratechange", Fx(ax.RateChange), bx)];
              return Wg((() => {
                fx.forEach((xx => xx()))
              }))
            }(xx))), xx.recordDOM) {
            const px = function(xx) {
              const px = new Map,
                gx = new Set;
              let Zx = !0;
              const Px = xx => {
                  if (Zx) try {
                    xx()
                  } catch (xx) {}
                },
                Ux = xx => {
                  var gx;
                  const Zx = px.get(xx);
                  if (Zx) {
                    for (; null === (gx = Zx[0]) || void 0 === gx ? void 0 : gx.ready;) {
                      const xx = Zx.shift();
                      (null == xx ? void 0 : xx.emit) && Px(xx.emit)
                    }
                    0 === Zx.length && px.delete(xx)
                  }
                };
              return {
                queueMutation(xx, gx) {
                  if (!xx) return void Px(gx);
                  const Zx = px.get(xx);
                  Zx ? (Zx.push({
                    emit: gx,
                    ready: !0
                  }), Ux(xx)) : Px(gx)
                },
                queuePendingMutation(bx, Fx, fx) {
                  if (!Zx) return () => {};
                  let zx = px.get(bx);
                  zx || (zx = [], px.set(bx, zx));
                  const kx = {
                    emit: Fx,
                    ready: !1
                  };
                  zx.push(kx);
                  let sx, ax = !1,
                    wx = !1;
                  const Nx = () => {
                    ax || wx || (ax = !0, void 0 !== sx && gx.delete(sx), kx.ready = !0, kx.emit = void 0, Ux(bx))
                  };
                  try {
                    sx = xx.setTimeout(Nx, 5e3), ax || wx ? xx.clearTimeout(sx) : gx.add(sx)
                  } catch (xx) {
                    Nx()
                  }
                  return px => {
                    !wx && Zx && (wx = !0, void 0 !== sx && (xx.clearTimeout(sx), gx.delete(sx)), ax ? px && Px(fx) : (kx.ready = !0, px || (kx.emit = void 0), Ux(bx)))
                  }
                },
                reset() {
                  Zx = !1, gx.forEach((px => xx.clearTimeout(px))), gx.clear(), px.clear()
                }
              }
            }(gx);
            bx.push(px.reset), sx("styleSheet", (() => function(xx, px) {
              let {
                styleSheetRuleCb: gx,
                mirror: Zx,
                stylesheetManager: Px
              } = xx, {
                win: Ux,
                mutationQueue: bx
              } = px;
              if (!Ux.CSSStyleSheet || !Ux.CSSStyleSheet.prototype) return () => {};
              const Fx = Ux.CSSStyleSheet.prototype.insertRule;
              Ux.CSSStyleSheet.prototype.insertRule = new Proxy(Fx, {
                apply: Wg(((xx, px, Ux) => {
                  const [Fx] = Ux, fx = xx.apply(px, Ux);
                  Px.onCssomSheetMutation(px);
                  const {
                    id: zx,
                    styleId: kx
                  } = rg(px, Zx, Px.styleMirror);
                  return (zx && -1 !== zx || kx && -1 !== kx) && bx.queueMutation(px, (() => gx({
                    id: zx,
                    styleId: kx,
                    adds: [{
                      rule: Fx,
                      index: fx
                    }]
                  }))), fx
                }), "host")
              }), Ux.CSSStyleSheet.prototype.addRule = function(xx, px) {
                let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Ux.CSSStyleSheet.prototype.insertRule.apply(this, [`${xx} { ${px} }`, gx])
              };
              const fx = Ux.CSSStyleSheet.prototype.deleteRule;
              let zx, kx;
              Ux.CSSStyleSheet.prototype.deleteRule = new Proxy(fx, {
                apply: Wg(((xx, px, Ux) => {
                  const [Fx] = Ux, fx = xx.apply(px, Ux);
                  Px.onCssomSheetMutation(px);
                  const {
                    id: zx,
                    styleId: kx
                  } = rg(px, Zx, Px.styleMirror);
                  return (zx && -1 !== zx || kx && -1 !== kx) && bx.queueMutation(px, (() => gx({
                    id: zx,
                    styleId: kx,
                    removes: [{
                      index: Fx
                    }]
                  }))), fx
                }), "host")
              }), Ux.CSSStyleSheet.prototype.removeRule = function(xx) {
                return Ux.CSSStyleSheet.prototype.deleteRule.apply(this, [xx])
              }, Ux.CSSStyleSheet.prototype.replace && (zx = Ux.CSSStyleSheet.prototype.replace, Ux.CSSStyleSheet.prototype.replace = new Proxy(zx, {
                apply: Wg(((xx, px, Ux) => {
                  const [Fx] = Ux, fx = xx.apply(px, Ux);
                  try {
                    const xx = null == fx ? void 0 : fx.then;
                    if (px.ownerNode || !fx || "function" != typeof xx) return fx;
                    Px.onCssomSheetMutation(px);
                    const {
                      id: Ux,
                      styleId: zx
                    } = rg(px, Zx, Px.styleMirror);
                    if (!(Ux && -1 !== Ux || zx && -1 !== zx)) return fx;
                    const kx = bx.queuePendingMutation(px, (() => gx({
                      id: Ux,
                      styleId: zx,
                      replace: Fx
                    })), (() => {
                      const xx = sp(px);
                      null !== xx && gx({
                        id: Ux,
                        styleId: zx,
                        replace: xx
                      })
                    }));
                    try {
                      xx.call(fx, (() => kx(!0)), (() => kx(!1)))
                    } catch (gx) {
                      kx(!1)
                    }
                  } catch (gx) {}
                  return fx
                }), "host")
              })), Ux.CSSStyleSheet.prototype.replaceSync && (kx = Ux.CSSStyleSheet.prototype.replaceSync, Ux.CSSStyleSheet.prototype.replaceSync = new Proxy(kx, {
                apply: Wg(((xx, px, Ux) => {
                  const [Fx] = Ux, fx = xx.apply(px, Ux);
                  Px.onCssomSheetMutation(px);
                  const {
                    id: zx,
                    styleId: kx
                  } = rg(px, Zx, Px.styleMirror);
                  return (zx && -1 !== zx || kx && -1 !== kx) && bx.queueMutation(px, (() => gx({
                    id: zx,
                    styleId: kx,
                    replaceSync: Fx
                  }))), fx
                }), "host")
              }));
              const sx = {};
              Ag("CSSGroupingRule") ? sx.CSSGroupingRule = Ux.CSSGroupingRule : (Ag("CSSMediaRule") && (sx.CSSMediaRule = Ux.CSSMediaRule), Ag("CSSConditionRule") && (sx.CSSConditionRule = Ux.CSSConditionRule), Ag("CSSSupportsRule") && (sx.CSSSupportsRule = Ux.CSSSupportsRule));
              const ax = {};
              return Object.entries(sx).forEach((xx => {
                let [px, Ux] = xx;
                ax[px] = {
                  insertRule: Ux.prototype.insertRule,
                  deleteRule: Ux.prototype.deleteRule
                }, Ux.prototype.insertRule = new Proxy(ax[px].insertRule, {
                  apply: Wg(((xx, px, Ux) => {
                    const [Fx] = Ux, fx = xx.apply(px, Ux);
                    Px.onCssomSheetMutation(px.parentStyleSheet);
                    const {
                      id: zx,
                      styleId: kx
                    } = rg(px.parentStyleSheet, Zx, Px.styleMirror);
                    if (px.parentStyleSheet && (zx && -1 !== zx || kx && -1 !== kx)) {
                      const xx = [...ig(px), fx];
                      bx.queueMutation(px.parentStyleSheet, (() => gx({
                        id: zx,
                        styleId: kx,
                        adds: [{
                          rule: Fx,
                          index: xx
                        }]
                      })))
                    }
                    return fx
                  }), "host")
                }), Ux.prototype.deleteRule = new Proxy(ax[px].deleteRule, {
                  apply: Wg(((xx, px, Ux) => {
                    const [Fx] = Ux, fx = xx.apply(px, Ux);
                    Px.onCssomSheetMutation(px.parentStyleSheet);
                    const {
                      id: zx,
                      styleId: kx
                    } = rg(px.parentStyleSheet, Zx, Px.styleMirror);
                    if (px.parentStyleSheet && (zx && -1 !== zx || kx && -1 !== kx)) {
                      const xx = [...ig(px), Fx];
                      bx.queueMutation(px.parentStyleSheet, (() => gx({
                        id: zx,
                        styleId: kx,
                        removes: [{
                          index: xx
                        }]
                      })))
                    }
                    return fx
                  }), "host")
                })
              })), Wg((() => {
                Ux.CSSStyleSheet.prototype.insertRule = Fx, Ux.CSSStyleSheet.prototype.deleteRule = fx, zx && (Ux.CSSStyleSheet.prototype.replace = zx), kx && (Ux.CSSStyleSheet.prototype.replaceSync = kx), Object.entries(sx).forEach((xx => {
                  let [px, gx] = xx;
                  gx.prototype.insertRule = ax[px].insertRule, gx.prototype.deleteRule = ax[px].deleteRule
                }))
              }))
            }(xx, {
              win: gx,
              mutationQueue: px
            }))), sx("adoptedStyleSheet", (() => mg(xx, xx.doc))), sx("styleDeclaration", (() => function(xx, px) {
              let {
                styleDeclarationCb: gx,
                mirror: Zx,
                ignoreCSSAttributes: Px,
                stylesheetManager: Ux
              } = xx, {
                win: bx,
                mutationQueue: Fx
              } = px;
              const fx = bx.CSSStyleDeclaration.prototype.setProperty;
              bx.CSSStyleDeclaration.prototype.setProperty = new Proxy(fx, {
                apply: Wg(((xx, px, bx) => {
                  var fx;
                  const [zx, kx, sx] = bx, ax = xx.apply(px, bx);
                  if (Px.has(zx)) return ax;
                  const wx = null === (fx = px.parentRule) || void 0 === fx ? void 0 : fx.parentStyleSheet;
                  Ux.onCssomSheetMutation(wx);
                  const {
                    id: Nx,
                    styleId: lx
                  } = rg(wx, Zx, Ux.styleMirror);
                  if (Nx && -1 !== Nx || lx && -1 !== lx) {
                    const xx = ig(px.parentRule);
                    Fx.queueMutation(wx, (() => gx({
                      id: Nx,
                      styleId: lx,
                      set: {
                        property: zx,
                        value: kx,
                        priority: sx
                      },
                      index: xx
                    })))
                  }
                  return ax
                }), "host")
              });
              const zx = bx.CSSStyleDeclaration.prototype.removeProperty;
              return bx.CSSStyleDeclaration.prototype.removeProperty = new Proxy(zx, {
                apply: Wg(((xx, px, bx) => {
                  var fx;
                  const [zx] = bx, kx = xx.apply(px, bx);
                  if (Px.has(zx)) return kx;
                  const sx = null === (fx = px.parentRule) || void 0 === fx ? void 0 : fx.parentStyleSheet;
                  Ux.onCssomSheetMutation(sx);
                  const {
                    id: ax,
                    styleId: wx
                  } = rg(sx, Zx, Ux.styleMirror);
                  if (ax && -1 !== ax || wx && -1 !== wx) {
                    const xx = ig(px.parentRule);
                    Fx.queueMutation(sx, (() => gx({
                      id: ax,
                      styleId: wx,
                      remove: {
                        property: zx
                      },
                      index: xx
                    })))
                  }
                  return kx
                }), "host")
              }), Wg((() => {
                bx.CSSStyleDeclaration.prototype.setProperty = fx, bx.CSSStyleDeclaration.prototype.removeProperty = zx
              }))
            }(xx, {
              win: gx,
              mutationQueue: px
            }))), xx.collectFonts && sx("font", (() => function(xx) {
              let {
                fontCb: px,
                doc: gx
              } = xx;
              const Zx = gx.defaultView;
              if (!Zx) return () => {};
              const Px = [],
                Ux = new WeakMap,
                bx = Zx.FontFace;
              Zx.FontFace = function(xx, px, gx) {
                const Zx = new bx(xx, px, gx);
                return Ux.set(Zx, {
                  family: xx,
                  buffer: "string" != typeof px,
                  descriptors: gx,
                  fontSource: "string" == typeof px ? px : JSON.stringify(Array.from(new Uint8Array(px)))
                }), Zx
              };
              const Fx = Tx(gx.fonts, "add", (function(xx) {
                return function(gx) {
                  return setTimeout(Wg((() => {
                    const xx = Ux.get(gx);
                    xx && (px(xx), Ux.delete(gx))
                  })), 0), xx.apply(this, [gx])
                }
              }));
              return Px.push((() => {
                Zx.FontFace = bx
              })), Px.push(Fx), Wg((() => {
                Px.forEach((xx => xx()))
              }))
            }(xx)))
          }
          sx("selection", (() => function(xx) {
            const {
              doc: px,
              mirror: gx,
              blockClass: Zx,
              blockSelector: Px,
              selectionCb: Ux
            } = xx;
            let bx = !0;
            const Fx = Wg((() => {
              const xx = px.getSelection();
              if (!xx || bx && (null == xx ? void 0 : xx.isCollapsed)) return;
              bx = xx.isCollapsed || !1;
              const Fx = [],
                fx = xx.rangeCount || 0;
              for (let px = 0; fx > px; px++) {
                const {
                  startContainer: Ux,
                  startOffset: bx,
                  endContainer: fx,
                  endOffset: zx
                } = xx.getRangeAt(px);
                dg(Ux, Zx, Px, !0) || dg(fx, Zx, Px, !0) || Fx.push({
                  start: gx.getId(Ux),
                  startOffset: bx,
                  end: gx.getId(fx),
                  endOffset: zx
                })
              }
              Ux({
                hI: Fx
              })
            }));
            return Fx(), bg("selectionchange", Fx)
          }(xx))), sx("customElement", (() => function(xx) {
            let {
              doc: px,
              customElementCb: gx
            } = xx;
            const Zx = px.defaultView;
            return Zx && Zx.customElements ? Tx(Zx.customElements, "define", (function(xx) {
              return function(px, Zx, Px) {
                try {
                  gx({
                    define: {
                      name: px
                    }
                  })
                } catch (xx) {
                  console.warn(`Custom element callback failed for ${px}`)
                }
                return xx.apply(this, [px, Zx, Px])
              }
            })) : () => {}
          }(xx)));
          for (const px of xx.plugins) sx(`plugin:${px.name}`, (() => px.observer(px.callback, gx, px.options)))
        } catch (xx) {
          try {
            Fx()
          } catch (xx) {}
          throw xx
        }
        return Fx
      }

      function Rg(xx) {
        return void 0 !== window[xx]
      }

      function Ag(xx) {
        return Boolean(void 0 !== window[xx] && window[xx].prototype && "insertRule" in window[xx].prototype && "deleteRule" in window[xx].prototype)
      }
      var xZ = class {
          constructor(xx) {
            Pp(this, "generateIdFn", void 0), Pp(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Pp(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = xx
          }
          getId(xx, px, gx, Zx) {
            if (0 > px) return px;
            const Px = gx || this.getRemoteIdToLocalIdMap(xx),
              Ux = Zx || this.getLocalIdToRemoteIdMap(xx);
            let bx = Px.get(px);
            return void 0 === bx && (bx = this.generateIdFn(), Px.set(px, bx), Ux.set(bx, px)), bx
          }
          getIds(xx, px) {
            const gx = this.getRemoteIdToLocalIdMap(xx),
              Zx = this.getLocalIdToRemoteIdMap(xx);
            return px.map((px => this.getId(xx, px, gx, Zx)))
          }
          getRemoteId(xx, px, gx) {
            var Zx;
            return "number" != typeof px || 0 > px ? px : null !== (Zx = (gx || this.getLocalIdToRemoteIdMap(xx)).get(px)) && void 0 !== Zx ? Zx : -1
          }
          getRemoteIds(xx, px) {
            const gx = this.getLocalIdToRemoteIdMap(xx);
            return px.map((px => this.getRemoteId(xx, px, gx)))
          }
          reset(xx) {
            if (!xx) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(xx), this.iframeLocalIdToRemoteIdMap.delete(xx)
          }
          getRemoteIdToLocalIdMap(xx) {
            let px = this.iframeRemoteIdToLocalIdMap.get(xx);
            return px || (px = new Map, this.iframeRemoteIdToLocalIdMap.set(xx, px)), px
          }
          getLocalIdToRemoteIdMap(xx) {
            let px = this.iframeLocalIdToRemoteIdMap.get(xx);
            return px || (px = new Map, this.iframeLocalIdToRemoteIdMap.set(xx, px)), px
          }
        },
        pZ = class {
          constructor(xx) {
            Pp(this, "iframes", new WeakMap), Pp(this, "crossOriginIframeMap", new WeakMap), Pp(this, "crossOriginIframeMirror", new xZ(Qp)), Pp(this, "crossOriginIframeStyleMirror", void 0), Pp(this, "crossOriginIframeRootIdMap", new WeakMap), Pp(this, "mirror", void 0), Pp(this, "mutationCb", void 0), Pp(this, "wrappedEmit", void 0), Pp(this, "loadListener", void 0), Pp(this, "pageHideListener", void 0), Pp(this, "stylesheetManager", void 0), Pp(this, "recordCrossOriginIframes", void 0), Pp(this, "messageHandler", void 0), Pp(this, "nestedIframeListeners", new Map), Pp(this, "attachedWindows", new WeakMap), Pp(this, "attachedDocuments", new WeakMap), Pp(this, "attachedIframes", new Map), Pp(this, "loadListenerDisposers", new WeakMap), Pp(this, "iframeElementsById", new Map), Pp(this, "pageHideHandlers", new WeakMap), this.mutationCb = xx.mutationCb, this.wrappedEmit = xx.wrappedEmit, this.stylesheetManager = xx.stylesheetManager, this.recordCrossOriginIframes = xx.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new xZ(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = xx.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(xx) {
            this.iframes.set(xx, !0), xx.contentWindow && this.crossOriginIframeMap.set(xx.contentWindow, xx)
          }
          registerLoadListenerDisposer(xx, px) {
            let gx = this.loadListenerDisposers.get(xx);
            gx || (gx = new Set, this.loadListenerDisposers.set(xx, gx)), gx.add(px);
            const Zx = this.mirror.getId(xx); - 1 !== Zx && this.iframeElementsById.set(Zx, xx)
          }
          getIframeElementById(xx) {
            var px, gx, Zx;
            return null !== (px = null !== (gx = null === (Zx = this.attachedIframes.get(xx)) || void 0 === Zx ? void 0 : Zx.element) && void 0 !== gx ? gx : this.iframeElementsById.get(xx)) && void 0 !== px ? px : null
          }
          forgetIframeId(xx) {
            this.attachedIframes.delete(xx), this.iframeElementsById.delete(xx)
          }
          disposeLoadListeners(xx) {
            const px = this.loadListenerDisposers.get(xx);
            px && (px.forEach((xx => fg(xx))), this.loadListenerDisposers.delete(xx))
          }
          removePageHideListener(xx) {
            const px = this.pageHideHandlers.get(xx);
            px && (px.forEach((xx => {
              let {
                win: px,
                handler: gx
              } = xx;
              Fg(px, "pagehide", gx)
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
          trackIframeContent(xx, px) {
            const gx = this.mirror.getId(xx);
            return this.attachedIframes.set(gx, {
              element: xx,
              content: px
            }), gx
          }
          attachIframe(xx, px) {
            var gx;
            const Zx = this.trackIframeContent(xx, px);
            if (xx.contentDocument) {
              let px = this.attachedDocuments.get(xx);
              px || (px = new Set, this.attachedDocuments.set(xx, px)), px.add(xx.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Zx,
                nextId: null,
                node: px
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Px = xx.contentWindow;
            if (this.recordCrossOriginIframes && Px && !this.nestedIframeListeners.has(Px)) {
              const px = this.handleMessage.bind(this);
              fg((() => {
                Px.addEventListener("message", px), this.nestedIframeListeners.set(Px, px);
                let gx = this.attachedWindows.get(xx);
                gx || (gx = new Set, this.attachedWindows.set(xx, gx)), gx.add(Px)
              }))
            }
            fg((() => {
              const px = xx.contentWindow;
              if (!px) return;
              let gx = this.pageHideHandlers.get(xx);
              if (gx)
                for (const xx of gx)
                  if (xx.win === px) return;
              const Zx = () => {
                var px;
                null === (px = this.pageHideListener) || void 0 === px || px.call(this, xx), xx.contentDocument && this.mirror.removeNodeFromMap(xx.contentDocument)
              };
              px.addEventListener("pagehide", Zx), gx || (gx = new Set, this.pageHideHandlers.set(xx, gx)), gx.add({
                win: px,
                handler: Zx
              })
            })), null === (gx = this.loadListener) || void 0 === gx || gx.call(this, xx), xx.contentDocument && xx.contentDocument.adoptedStyleSheets && xx.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(xx.contentDocument.adoptedStyleSheets, this.mirror.getId(xx.contentDocument))
          }
          handleMessage(xx) {
            const px = xx;
            if ("rrweb" !== px.data.type || px.origin !== px.data.origin) return;
            if (!xx.source) return;
            const gx = this.crossOriginIframeMap.get(xx.source);
            if (!gx) return;
            const Zx = this.transformCrossOriginEvent(gx, px.data.event);
            Zx && this.wrappedEmit(Zx, px.data.isCheckout)
          }
          transformCrossOriginEvent(xx, px) {
            switch (px.type) {
              case Fx.FullSnapshot: {
                this.crossOriginIframeMirror.reset(xx), this.crossOriginIframeStyleMirror.reset(xx), this.replaceIdOnNode(px.data.node, xx);
                const gx = px.data.node.id;
                return this.crossOriginIframeRootIdMap.set(xx, gx), this.patchRootIdOnNode(px.data.node, gx), this.trackIframeContent(xx, px.data.node), {
                  timestamp: px.timestamp,
                  type: Fx.IncrementalSnapshot,
                  data: {
                    source: fx.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(xx),
                      nextId: null,
                      node: px.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Fx.Meta:
              case Fx.Load:
              case Fx.DomContentLoaded:
                return !1;
              case Fx.Plugin:
                return px;
              case Fx.Custom:
                return this.replaceIds(px.data.payload, xx, ["id", "parentId", "previousId", "nextId"]), px;
              case Fx.IncrementalSnapshot:
                switch (px.data.source) {
                  case fx.Mutation:
                    return px.data.adds.forEach((px => {
                      this.replaceIds(px, xx, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(px.node, xx);
                      const gx = this.crossOriginIframeRootIdMap.get(xx);
                      gx && this.patchRootIdOnNode(px.node, gx)
                    })), px.data.removes.forEach((px => {
                      this.replaceIds(px, xx, ["parentId", "id"])
                    })), px.data.attributes.forEach((px => {
                      this.replaceIds(px, xx, ["id"])
                    })), px.data.texts.forEach((px => {
                      this.replaceIds(px, xx, ["id"])
                    })), px;
                  case fx.Drag:
                  case fx.TouchMove:
                  case fx.MouseMove:
                    return px.data.positions.forEach((px => {
                      this.replaceIds(px, xx, ["id"])
                    })), px;
                  case fx.ViewportResize:
                    return !1;
                  case fx.MediaInteraction:
                  case fx.MouseInteraction:
                  case fx.Scroll:
                  case fx.CanvasMutation:
                  case fx.Input:
                    return this.replaceIds(px.data, xx, ["id"]), px;
                  case fx.StyleSheetRule:
                  case fx.StyleDeclaration:
                    return this.replaceIds(px.data, xx, ["id"]), this.replaceStyleIds(px.data, xx, ["styleId"]), px;
                  case fx.Font:
                    return px;
                  case fx.Selection:
                    return px.data.hI.forEach((px => {
                      this.replaceIds(px, xx, ["start", "end"])
                    })), px;
                  case fx.AdoptedStyleSheet:
                    var gx;
                    return this.replaceIds(px.data, xx, ["id"]), this.replaceStyleIds(px.data, xx, ["styleIds"]), null === (gx = px.data.styles) || void 0 === gx || gx.forEach((px => {
                      this.replaceStyleIds(px, xx, ["styleId"])
                    })), px
                }
            }
            return !1
          }
          replace(xx, px, gx, Zx) {
            for (const Px of Zx)(Array.isArray(px[Px]) || "number" == typeof px[Px]) && (px[Px] = Array.isArray(px[Px]) ? xx.getIds(gx, px[Px]) : xx.getId(gx, px[Px]));
            return px
          }
          replaceIds(xx, px, gx) {
            return this.replace(this.crossOriginIframeMirror, xx, px, gx)
          }
          replaceStyleIds(xx, px, gx) {
            return this.replace(this.crossOriginIframeStyleMirror, xx, px, gx)
          }
          replaceIdOnNode(xx, px) {
            this.replaceIds(xx, px, ["id", "rootId"]), "childNodes" in xx && xx.childNodes.forEach((xx => {
              this.replaceIdOnNode(xx, px)
            }))
          }
          patchRootIdOnNode(xx, px) {
            xx.type === wx.Document || xx.rootId || (xx.rootId = px), "childNodes" in xx && xx.childNodes.forEach((xx => {
              this.patchRootIdOnNode(xx, px)
            }))
          }
          removeIframeById(xx) {
            const px = this.attachedIframes.get(xx),
              gx = (null == px ? void 0 : px.element) || this.iframeElementsById.get(xx) || this.mirror.VUx(xx);
            if (this.iframeElementsById.delete(xx), gx) {
              const xx = gx.contentWindow,
                px = this.attachedWindows.get(gx);
              px && (px.forEach((xx => {
                const px = this.nestedIframeListeners.get(xx);
                px && (Fg(xx, "message", px), this.nestedIframeListeners.delete(xx)), this.crossOriginIframeMap.delete(xx)
              })), this.attachedWindows.delete(gx)), xx && this.nestedIframeListeners.has(xx) && (Fg(xx, "message", this.nestedIframeListeners.get(xx)), this.nestedIframeListeners.delete(xx)), xx && this.crossOriginIframeMap.delete(xx), this.iframes.delete(gx), this.disposeLoadListeners(gx), this.removePageHideListener(gx);
              const Zx = this.attachedDocuments.get(gx);
              Zx && (Zx.forEach((xx => {
                fg((() => this.mirror.removeNodeFromMap(xx)))
              })), fg((() => Gg(gx, Zx))), this.attachedDocuments.delete(gx))
            }
            px && this.attachedIframes.delete(xx)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const xx = [];
            this.attachedIframes.forEach(((px, gx) => {
              this.mirror.has(gx) || xx.push(gx)
            })), xx.forEach((xx => this.removeIframeById(xx)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((xx, px) => {
              let {
                content: gx
              } = xx;
              this.mirror.has(px) ? this.mutationCb({
                adds: [{
                  parentId: px,
                  nextId: null,
                  node: gx
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(px)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Fg(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((xx, px) => {
              Fg(px, "message", xx)
            })), this.nestedIframeListeners.clear();
            const xx = new Set;
            this.iframeElementsById.forEach((px => xx.add(px))), this.attachedIframes.forEach((px => {
              let {
                element: gx
              } = px;
              return xx.add(gx)
            })), xx.forEach((xx => {
              this.disposeLoadListeners(xx), this.removePageHideListener(xx)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        gZ = class {
          constructor(xx) {
            Pp(this, "shadowDoms", new WeakSet), Pp(this, "mutationCb", void 0), Pp(this, "scrollCb", void 0), Pp(this, "bypassOptions", void 0), Pp(this, "mirror", void 0), Pp(this, "restoreHandlers", []), this.mutationCb = xx.mutationCb, this.scrollCb = xx.scrollCb, this.bypassOptions = xx.bypassOptions, this.mirror = xx.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(xx, px) {
            var gx, Px;
            if (!Fp(xx)) return;
            if (this.shadowDoms.has(xx)) return;
            this.shadowDoms.add(xx);
            const Ux = null !== (gx = null === (Px = Cx.host(xx)) || void 0 === Px ? void 0 : Px.ownerDocument) && void 0 !== gx ? gx : px,
              {
                observer: bx,
                buffer: Fx
              } = Vg(Zx(Zx({}, this.bypassOptions), {}, {
                doc: Ux,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), xx);
            this.restoreHandlers.push({
              doc: Ux,
              handler() {
                bx.disconnect(), Fx.destroy(), Fx.releaseCanvasManager();
                const xx = tg.indexOf(Fx); - 1 !== xx && tg.splice(xx, 1)
              }
            }), this.restoreHandlers.push({
              doc: Ux,
              handler: Mg(Zx(Zx({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: xx,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              xx.adoptedStyleSheets && xx.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(xx.adoptedStyleSheets, this.mirror.getId(Cx.host(xx))), this.restoreHandlers.push({
                doc: Ux,
                handler: mg({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, xx)
              })
            }), 0)
          }
          observeAttachShadow(xx) {
            fg((() => {
              const px = xx.contentWindow,
                gx = xx.contentDocument;
              px && gx && this.patchAttachShadow(px.Element, gx)
            }))
          }
          patchAttachShadow(xx, px) {
            const gx = this;
            this.restoreHandlers.push({
              doc: px,
              handler: Tx(xx.prototype, "attachShadow", (function(xx) {
                return function(Zx) {
                  const Px = xx.call(this, Zx),
                    Ux = Cx.shadowRoot(this);
                  return Ux && Hg(this) && gx.addShadowRoot(Ux, px), Px
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((xx => {
              let {
                handler: px
              } = xx;
              try {
                px()
              } catch (px) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(xx) {
            const px = [];
            for (const gx of this.restoreHandlers)
              if (gx.doc === xx) try {
                gx.handler()
              } catch (xx) {} else px.push(gx);
            this.restoreHandlers = px
          }
        },
        ZZ = "skip-frame";

      function PZ(xx) {
        if ("object" != typeof xx || null === xx) return !1;
        const {
          x: px,
          y: gx,
          width: Zx,
          height: Px
        } = xx;
        return Number.isFinite(px) && Number.isFinite(gx) && Number.isFinite(Zx) && Number.isFinite(Px) && Zx >= 0 && Px >= 0
      }
      for (var UZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", bZ = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), FZ = 0; 64 > FZ; FZ++) bZ[UZ.charCodeAt(FZ)] = FZ;
      var fZ = function(xx) {
          var px, gx = new Uint8Array(xx),
            Zx = gx.length,
            Px = "";
          for (px = 0; Zx > px; px += 3) Px += UZ[gx[px] >> 2], Px += UZ[(3 & gx[px]) << 4 | gx[px + 1] >> 4], Px += UZ[(15 & gx[px + 1]) << 2 | gx[px + 2] >> 6], Px += UZ[63 & gx[px + 2]];
          return Zx % 3 == 2 ? Px = Px.substring(0, Px.length - 1) + "=" : Zx % 3 == 1 && (Px = Px.substring(0, Px.length - 2) + "=="), Px
        },
        zZ = !1,
        kZ = new Map,
        sZ = (xx, px, gx) => {
          if (!xx || !NZ(xx, px) && "object" != typeof xx) return;
          const Zx = function(xx, px) {
            let gx = kZ.get(xx);
            return gx || (gx = new Map, kZ.set(xx, gx)), gx.has(px) || gx.set(px, []), gx.get(px)
          }(gx, xx.constructor.name);
          let Px = Zx.indexOf(xx);
          return -1 === Px && (Px = Zx.length, Zx.push(xx)), Px
        };

      function aZ(xx, px, gx, Zx) {
        if (xx instanceof Array) return xx.map((xx => aZ(xx, px, gx, Zx)));
        if (null === xx) return xx;
        if (xx instanceof Float32Array || xx instanceof Float64Array || xx instanceof Int32Array || xx instanceof Uint32Array || xx instanceof Uint8Array || xx instanceof Uint16Array || xx instanceof Int16Array || xx instanceof Int8Array || xx instanceof Uint8ClampedArray) return {
          rr_type: xx.constructor.name,
          args: [Object.values(xx)]
        };
        if (xx instanceof ArrayBuffer) return {
          rr_type: xx.constructor.name,
          base64: fZ(xx)
        };
        if (xx instanceof DataView) return {
          rr_type: xx.constructor.name,
          args: [aZ(xx.buffer, px, gx, Zx), xx.byteOffset, xx.byteLength]
        };
        if (xx instanceof HTMLImageElement) {
          const px = xx.constructor.name,
            {
              src: gx
            } = xx;
          return {
            rr_type: px,
            src: gx
          }
        }
        if (xx instanceof HTMLCanvasElement) {
          const px = "HTMLImageElement";
          let gx;
          try {
            gx = xx.toDataURL(Zx.type, Zx.quality)
          } catch (xx) {
            throw function(xx) {
              "SecurityError" === (null == xx ? void 0 : xx.name) ? zZ || (zZ = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", xx)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", xx)
            }(xx), xx
          }
          return {
            rr_type: px,
            src: gx
          }
        }
        return xx instanceof ImageData ? {
          rr_type: xx.constructor.name,
          args: [aZ(xx.data, px, gx, Zx), xx.width, xx.height]
        } : NZ(xx, px) || "object" == typeof xx ? {
          rr_type: xx.constructor.name,
          index: sZ(xx, px, gx)
        } : xx
      }
      var wZ = (xx, px, gx, Zx) => xx.map((xx => aZ(xx, px, gx, Zx))),
        NZ = (xx, px) => {
          const gx = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((xx => "function" == typeof px[xx]));
          return Boolean(gx.find((gx => xx instanceof px[gx])))
        },
        lZ = ["webgl", "webgl2"];

      function IZ(xx) {
        return "nodeType" in xx
      }

      function cZ(xx, px, gx, Px) {
        const Ux = [];
        try {
          if (Px) {
            const Px = function(xx, px, gx) {
              const Px = xx.GPUCanvasContext;
              if ((null == Px ? void 0 : Px.prototype) && "function" == typeof Px.prototype.configure) return Tx(Px.prototype, "configure", (function(Px) {
                return function(Ux) {
                  const bx = function(xx) {
                    const {
                      canvas: px
                    } = xx;
                    return px && "object" == typeof px ? px : null
                  }(this);
                  if (!bx || IZ(bx) && dg(bx, px, gx, !0)) return Px.call(this, Ux);
                  IZ(bx) && !("__context" in bx) && (bx.__context = "webgpu");
                  const Fx = function(xx) {
                    const px = xx.GPUTextureUsage;
                    return px ? px.COPY_SRC | px.RENDER_ATTACHMENT : null
                  }(xx);
                  return Px.call(this, null !== Fx && Ux ? Zx(Zx({}, Ux), {}, {
                    usage: "number" == typeof Ux.usage ? Ux.usage | Fx : Fx
                  }) : Ux)
                }
              }))
            }(xx, px, gx);
            Px && Ux.push(Px)
          }
          const bx = Tx(xx.HTMLCanvasElement.prototype, "getContext", (function(xx) {
            return function(Zx) {
              const Ux = function(xx) {
                return "experimental-webgl" === xx ? "webgl" : xx
              }(Zx);
              for (var bx = arguments.length, Fx = new Array(bx > 1 ? bx - 1 : 0), fx = 1; fx < bx; fx++) Fx[fx - 1] = arguments[fx];
              if (!dg(this, px, gx, !0) && ("__context" in this || (this.__context = Ux), Px && lZ.includes(Ux)))
                if (Fx[0] && "object" == typeof Fx[0]) {
                  const xx = Fx[0];
                  xx.preserveDrawingBuffer || (xx.preserveDrawingBuffer = !0)
                } else Fx.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return xx.apply(this, [Zx, ...Fx])
            }
          }));
          Ux.push(bx)
        } catch (xx) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Ux.forEach((xx => xx()))
        }
      }

      function vZ(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = [],
          fx = Object.getOwnPropertyNames(xx);
        for (const zx of fx)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(zx)) try {
            if ("function" != typeof xx[zx]) continue;
            const fx = Tx(xx, zx, (function(xx) {
              return function() {
                for (var Fx = arguments.length, fx = new Array(Fx), kx = 0; kx < Fx; kx++) fx[kx] = arguments[kx];
                const sx = xx.apply(this, fx);
                if (sZ(sx, Ux, this), this.canvas && "tagName" in this.canvas && !dg(this.canvas, Zx, Px, !0)) {
                  let Zx;
                  try {
                    Zx = wZ(fx, Ux, this, bx)
                  } catch (xx) {}
                  Zx && gx(this.canvas, {
                    type: px,
                    property: zx,
                    args: Zx
                  })
                }
                return sx
              }
            }));
            Fx.push(fx)
          } catch (Ux) {
            const bx = wg(xx, zx, {
              set(xx) {
                this.canvas && "tagName" in this.canvas && !dg(this.canvas, Zx, Px, !0) && gx(this.canvas, {
                  type: px,
                  property: zx,
                  args: [xx],
                  setter: !0
                })
              }
            });
            Fx.push(bx)
          }
        return Fx
      }
      var dZ = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        YZ = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", dZ], {
          type: "text/javascript;charset=utf-8"
        });

      function qZ(xx) {
        let px;
        try {
          if (px = YZ && (self.URL || self.webkitURL).createObjectURL(YZ), !px) throw "";
          const gx = new Worker(px, {
            name: null == xx ? void 0 : xx.name
          });
          return gx.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(px)
          })), gx
        } catch (px) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(dZ), {
            name: null == xx ? void 0 : xx.name
          })
        }
      }
      var hZ = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function nZ(xx) {
        for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
        console.warn(`[replay] canvas capture: ${xx}`, ...gx)
      }
      var oZ, LZ, TZ, CZ = class {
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
            Pp(this, "pendingCanvasMutations", new Map), Pp(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Pp(this, "mirror", void 0), Pp(this, "mutationCb", void 0), Pp(this, "resetObservers", void 0), Pp(this, "frozen", !1), Pp(this, "locked", !1), Pp(this, "rafIdTimestamp", null), Pp(this, "rafIdFlush", null), Pp(this, "refCount", 0), Pp(this, "torndown", !1), Pp(this, "resetFrameDedup", null), Pp(this, "processMutation", ((xx, px) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(xx) || this.pendingCanvasMutations.set(xx, []), this.pendingCanvasMutations.get(xx).push(px)
            }));
            const {
              sampling: px = "all",
              win: gx,
              blockClass: Zx,
              blockSelector: Px,
              recordCanvas: Ux,
              dataURLOptions: bx,
              resolutionScale: Fx,
              canvasMasking: fx
            } = xx;
            this.mutationCb = xx.mutationCb, this.mirror = xx.mirror, Ux && "all" === px && this.initCanvasMutationObserver(gx, Zx, Px, bx), Ux && "number" == typeof px && this.initCanvasFPSObserver(px, gx, Zx, Px, {
              dataURLOptions: bx,
              resolutionScale: Fx,
              canvasMasking: fx
            })
          }
          initCanvasFPSObserver(xx, px, gx, Zx, Px) {
            var bx = this;
            if (!("OffscreenCanvas" in px)) return void nZ("disabled because this browser does not support OffscreenCanvas");
            const Fx = "number" == typeof Px.resolutionScale && Number.isFinite(Px.resolutionScale) ? Math.min(1, Math.max(.1, Px.resolutionScale)) : 1,
              fx = cZ(px, gx, Zx, !0),
              zx = new Map;
            let kx;
            try {
              kx = new qZ
            } catch (xx) {
              return nZ(`disabled because the encode worker did not start. ${hZ}`, xx), void fx()
            }
            let ax = !1;
            kx.onerror = xx => {
              var px;
              ax = !0, nZ(`stopped because the encode worker failed. ${hZ}`, xx), cancelAnimationFrame(Ix), null === (px = kx.terminate) || void 0 === px || px.call(kx), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              kx.postMessage({
                resetFrameDedup: !0
              })
            }, kx.onmessage = xx => {
              const {
                id: px
              } = xx.data;
              if (zx.set(px, !1), !("base64" in xx.data)) return;
              const {
                base64: gx,
                type: Zx,
                displayWidth: Px,
                displayHeight: Ux
              } = xx.data;
              this.mutationCb({
                id: px,
                type: sx["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Px, Ux]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: gx
                      }],
                      type: Zx
                    }]
                  }, 0, 0, Px, Ux]
                }],
                displayWidth: Px,
                displayHeight: Ux
              })
            };
            let wx = !1,
              Nx = !1;
            const lx = 1e3 / xx;
            let Ix, cx = 0;
            const vx = xx => {
              var fx;
              ax || (cx && lx > xx - cx || (cx = xx, (() => {
                const xx = [],
                  Px = px => {
                    try {
                      px.querySelectorAll("canvas").forEach((px => {
                        dg(px, gx, Zx, !0) || xx.push(px)
                      })), px.querySelectorAll("*").forEach((xx => {
                        xx.shadowRoot && Px(xx.shadowRoot)
                      }))
                    } catch (xx) {}
                  };
                return Px(px.document), xx
              })().forEach((fx = Ux((function*(xx) {
                const px = bx.mirror.getId(xx);
                if (-1 !== px && !zx.get(px) && 0 !== xx.width && 0 !== xx.height) {
                  zx.set(px, !0);
                  try {
                    if (["webgl", "webgl2"].includes(xx.__context)) {
                      var gx, Zx;
                      const Px = xx.getContext(xx.__context);
                      if (null == Px || null === (gx = Px.isContextLost) || void 0 === gx ? void 0 : gx.call(Px)) return void zx.set(px, !1);
                      !1 === (null == Px || null === (Zx = Px.getContextAttributes()) || void 0 === Zx ? void 0 : Zx.preserveDrawingBuffer) && Px.clear(Px.COLOR_BUFFER_BIT)
                    }
                    const Ux = xx.clientWidth || xx.width,
                      bx = xx.clientHeight || xx.height,
                      fx = Math.max(1, Math.round(Ux * Fx)),
                      sx = Math.max(1, Math.round(bx * Fx)),
                      ax = function(xx, px, gx, Zx, Px, Ux) {
                        if (!xx || "function" != typeof xx.regionsFn) return;
                        let bx;
                        try {
                          bx = xx.regionsFn(px)
                        } catch (xx) {
                          return ZZ
                        }
                        if (void 0 === bx) return;
                        if (!Array.isArray(bx) || !bx.every(PZ)) return ZZ;
                        const Fx = gx / Px,
                          fx = Zx / Ux;
                        return bx.filter((xx => xx.width > 0 && xx.height > 0)).map((xx => {
                          const px = Math.floor(xx.x * Fx),
                            gx = Math.floor(xx.y * fx);
                          return {
                            x: px,
                            y: gx,
                            width: Math.ceil((xx.x + xx.width) * Fx) - px,
                            height: Math.ceil((xx.y + xx.height) * fx) - gx
                          }
                        }))
                      }(Px.canvasMasking, xx, fx, sx, Ux, bx);
                    if ("skip-frame" === ax) return wx || (wx = !0, nZ("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void zx.set(px, !1);
                    const Nx = yield createImageBitmap(xx, 1 > Fx ? {
                      resizeWidth: fx,
                      resizeHeight: sx,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: fx,
                      resizeHeight: sx
                    });
                    kx.postMessage({
                      id: px,
                      bitmap: Nx,
                      width: fx,
                      height: sx,
                      displayWidth: Ux,
                      displayHeight: bx,
                      dataURLOptions: Px.dataURLOptions,
                      maskRegions: ax
                    }, [Nx])
                  } catch (xx) {
                    Nx || (Nx = !0, nZ("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", xx)), zx.set(px, !1)
                  }
                }
              })), function(xx) {
                return fx.apply(this, arguments)
              }))), Ix = requestAnimationFrame(vx))
            };
            Ix = requestAnimationFrame(vx), this.resetObservers = () => {
              var xx;
              fx(), cancelAnimationFrame(Ix), null === (xx = kx.terminate) || void 0 === xx || xx.call(kx), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(xx, px, gx, Zx) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Px = cZ(xx, px, gx, !1),
              Ux = function(xx, px, gx, Zx, Px) {
                const Ux = [],
                  bx = Object.getOwnPropertyNames(px.CanvasRenderingContext2D.prototype);
                for (const Fx of bx) try {
                  if ("function" != typeof px.CanvasRenderingContext2D.prototype[Fx]) continue;
                  const bx = Tx(px.CanvasRenderingContext2D.prototype, Fx, (function(Ux) {
                    return function() {
                      for (var bx = arguments.length, fx = new Array(bx), zx = 0; zx < bx; zx++) fx[zx] = arguments[zx];
                      return dg(this.canvas, gx, Zx, !0) || setTimeout((() => {
                        let gx;
                        try {
                          gx = wZ(fx, px, this, Px)
                        } catch (xx) {
                          return
                        }
                        xx(this.canvas, {
                          type: sx["2D"],
                          property: Fx,
                          args: gx
                        })
                      }), 0), Ux.apply(this, fx)
                    }
                  }));
                  Ux.push(bx)
                } catch (Px) {
                  const bx = wg(px.CanvasRenderingContext2D.prototype, Fx, {
                    set(px) {
                      dg(this.canvas, gx, Zx, !0) || xx(this.canvas, {
                        type: sx["2D"],
                        property: Fx,
                        args: [px],
                        setter: !0
                      })
                    }
                  });
                  Ux.push(bx)
                }
                return () => {
                  Ux.forEach((xx => xx()))
                }
              }(this.processMutation.bind(this), xx, px, gx, Zx),
              bx = function(xx, px, gx, Zx, Px) {
                const Ux = [];
                return void 0 !== px.WebGLRenderingContext && Ux.push(...vZ(px.WebGLRenderingContext.prototype, sx.WebGL, xx, gx, Zx, px, Px)), void 0 !== px.WebGL2RenderingContext && Ux.push(...vZ(px.WebGL2RenderingContext.prototype, sx.WebGL2, xx, gx, Zx, px, Px)), () => {
                  Ux.forEach((xx => xx()))
                }
              }(this.processMutation.bind(this), xx, px, gx, Zx);
            this.resetObservers = () => {
              Px(), Ux(), bx()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const xx = px => {
              this.rafStamps.latestId = px, this.rafIdTimestamp = requestAnimationFrame(xx)
            };
            this.rafIdTimestamp = requestAnimationFrame(xx)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((xx, px) => {
              const gx = this.mirror.getId(px);
              this.flushPendingCanvasMutationFor(px, gx)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(xx, px) {
            if (this.frozen || this.locked) return;
            const gx = this.pendingCanvasMutations.get(xx);
            if (!gx || -1 === px) return;
            const Zx = gx.map((xx => function(xx, px) {
                if (null == xx) return {};
                var gx, Zx, Px = function(xx, px) {
                  if (null == xx) return {};
                  var gx = {};
                  for (var Zx in xx)
                    if ({}.hasOwnProperty.call(xx, Zx)) {
                      if (px.includes(Zx)) continue;
                      gx[Zx] = xx[Zx]
                    } return gx
                }(xx, px);
                if (Object.getOwnPropertySymbols) {
                  var Ux = Object.getOwnPropertySymbols(xx);
                  for (Zx = 0; Ux.length > Zx; Zx++) px.includes(gx = Ux[Zx]) || {}.propertyIsEnumerable.call(xx, gx) && (Px[gx] = xx[gx])
                }
                return Px
              }(xx, bx))),
              {
                type: Px
              } = gx[0];
            this.mutationCb({
              id: px,
              type: Px,
              commands: Zx
            }), this.pendingCanvasMutations.delete(xx)
          }
        },
        HZ = class {
          constructor(xx) {
            var px;
            Pp(this, "trackedLinkElements", new WeakSet), Pp(this, "pendingDeferredSheets", new Set), Pp(this, "mutationCb", void 0), Pp(this, "adoptedStyleSheetCb", void 0), Pp(this, "maskAllElementAttributes", void 0), Pp(this, "maskAttributeFn", void 0), Pp(this, "styleMirror", new Tg), this.mutationCb = xx.mutationCb, this.adoptedStyleSheetCb = xx.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (px = xx.maskAllElementAttributes) && void 0 !== px && px, this.maskAttributeFn = xx.maskAttributeFn
          }
          attachLinkElement(xx, px) {
            "_cssText" in px.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: px.id,
                attributes: px.attributes
              }]
            }), this.trackLinkElement(xx)
          }
          beginDeferredLinkInlining(xx, px) {
            if (-1 === px || !xx.isConnected) return null;
            let gx = null,
              Zx = null;
            try {
              Zx = xx.sheet, Zx && (gx = function(xx) {
                const px = [];
                let gx = !1,
                  Zx = null;
                const Px = new Map;

                function Ux(xx) {
                  const Px = px.pop();
                  if ("group" === Px.kind) {
                    if (null === xx) {
                      for (; px.length > 0 && "group" === px[px.length - 1].kind;) px.pop();
                      return void Ux(null)
                    }
                    const gx = px[px.length - 1];
                    return gx.parts.push(xx), void(gx.index += 1)
                  }
                  if (!Px.importRule) return gx = !0, void(Zx = xx);
                  bx(px[px.length - 1], Px.importRule, xx)
                }

                function bx(xx, px, gx) {
                  try {
                    let Px;
                    try {
                      Px = gx || zp(px)
                    } catch (xx) {
                      Px = px.cssText
                    }
                    try {
                      var Zx;
                      Px && (null === (Zx = px.styleSheet) || void 0 === Zx ? void 0 : Zx.href) && (Px = Bp(Px, px.styleSheet.href))
                    } catch (xx) {}
                    Px && xx.parts.push(Px), xx.index += 1
                  } catch (xx) {
                    Ux(null)
                  }
                }

                function Fx(xx) {
                  const gx = xx.rules[xx.index];
                  if ("sheet" === xx.kind && Np(gx)) {
                    const Zx = Px.get(gx);
                    return null === Zx ? (xx.parts.push(gx.cssText), void(xx.index += 1)) : Zx ? void px.push({
                      kind: "sheet",
                      sheet: Zx.sheet,
                      rules: Zx.rules,
                      sheetHref: Zx.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: gx
                    }) : void bx(xx, gx, null)
                  }
                  if (function(xx, gx) {
                      try {
                        const Zx = function(xx) {
                          const px = xx;
                          if (!px.cssRules || 0 === px.cssRules.length) return null;
                          if (px.media && "string" == typeof px.media.mediaText) return `@media ${px.media.mediaText} {`;
                          if (lp(xx)) {
                            if ("number" == typeof px.type && 1 !== px.type) return null;
                            const gx = px.style ? px.style.cssText : "";
                            return `${xx.selectorText} {${gx?" "+gx:""}`
                          }
                          if ("containerName" in px) return "string" != typeof px.containerQuery || px.containerName && !Ip.test(px.containerName) ? null : `@container ${px.containerName?`${px.containerName} `:""}${px.containerQuery} {`;
                          if ("string" == typeof px.conditionText) {
                            let Zx = "";
                            try {
                              var gx;
                              Zx = (null === (gx = xx.constructor) || void 0 === gx ? void 0 : gx.name) || ""
                            } catch (xx) {
                              return null
                            }
                            return "" === Zx || "Object" === Zx || "CSSSupportsRule" === Zx ? `@supports ${px.conditionText} {` : null
                          }
                          return "string" == typeof px.name ? "keyText" in px.cssRules[0] ? Ip.test(px.name) ? `@keyframes ${px.name} {` : null : "" === px.name ? "@layer {" : cp.test(px.name) ? `@layer ${px.name} {` : null : null
                        }(xx);
                        if (null === Zx) return !1;
                        const Px = gx.sheetHref;
                        return px.push({
                          kind: "group",
                          rules: Array.from(xx.cssRules),
                          sheetHref: Px,
                          index: 0,
                          parts: [],
                          prelude: Px ? Bp(Zx, Px) : Zx,
                          fixColons: "sheet" === gx.kind && lp(xx) && xx.selectorText.includes(":")
                        }), !0
                      } catch (xx) {
                        return !1
                      }
                    }(gx, xx)) return;
                  let Zx = gx.cssText;
                  "sheet" === xx.kind && lp(gx) && gx.selectorText.includes(":") && (Zx = wp(Zx)), xx.parts.push(xx.sheetHref ? Bp(Zx, xx.sheetHref) : Zx), xx.index += 1
                }
                return function(xx) {
                  try {
                    const gx = xx.rules || xx.cssRules;
                    if (!gx) return !1;
                    Ex(gx);
                    let Zx = xx.href;
                    !Zx && xx.ownerNode && (Zx = xx.ownerNode.baseURI);
                    const Ux = Array.from(gx);
                    return px.push({
                        kind: "sheet",
                        sheet: xx,
                        rules: Ux,
                        sheetHref: Zx,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(xx, px) {
                        const gx = [{
                          sheet: px,
                          rules: xx,
                          index: 0
                        }];
                        for (; gx.length > 0;) {
                          const px = gx[gx.length - 1];
                          if (px.index >= px.rules.length) {
                            gx.pop();
                            continue
                          }
                          const Zx = px.rules[px.index];
                          if (px.index += 1, !Np(Zx) || Px.has(Zx)) continue;
                          let Ux = null;
                          try {
                            Ux = Zx.styleSheet
                          } catch (xx) {
                            Px.set(Zx, null);
                            continue
                          }
                          if (Ux && !gx.some((xx => xx.sheet === Ux))) try {
                            const xx = Ux.rules || Ux.cssRules;
                            if (!xx) continue;
                            Ex(xx);
                            let px = Ux.href;
                            !px && Ux.ownerNode && (px = Ux.ownerNode.baseURI);
                            const bx = Array.from(xx);
                            Px.set(Zx, {
                              sheet: Ux,
                              rules: bx,
                              sheetHref: px
                            }), gx.push({
                              sheet: Ux,
                              rules: bx,
                              index: 0
                            })
                          } catch (xx) {}
                        }
                      }(Ux, xx), !0
                  } catch (xx) {
                    return !1
                  }
                }(xx) || (gx = !0), {
                  advance(xx) {
                    if (gx) return !0;
                    const Px = Hx();
                    let bx = xx > 0 ? xx : 1;
                    try {
                      for (; !gx && bx > 0;) {
                        const gx = px[px.length - 1];
                        if (gx.index >= gx.rules.length) {
                          let px = null;
                          try {
                            if ("group" === gx.kind) {
                              const xx = gx.prelude + gx.parts.join("") + "}";
                              px = gx.fixColons ? wp(xx) : xx
                            } else px = fp(gx.parts.join(""))
                          } catch (xx) {}
                          Ux(px)
                        } else {
                          bx -= 1;
                          try {
                            Fx(gx)
                          } catch (xx) {
                            Ux(null)
                          }
                        }
                      }
                    } catch (xx) {
                      gx = !0, Zx = null
                    } finally {
                      Rx(Hx() - Px)
                    }
                    return gx
                  },
                  text: () => gx ? Zx : null,
                  remainingRules() {
                    if (gx) return 0;
                    let xx = 0;
                    for (const gx of px) xx += gx.rules.length - gx.index;
                    return xx
                  }
                }
              }(Zx))
            } catch (xx) {}
            if (!gx || !Zx) return pp(), null;
            const Px = gx;
            let Ux = !1;
            const bx = {
              sheet: Zx,
              invalidate() {
                Ux = !0
              }
            };
            this.pendingDeferredSheets.add(bx);
            let Fx = !1;
            return {
              advance: gx => {
                if (Fx) return !0;
                const fx = Hx(),
                  zx = yx();
                let kx = !0;
                try {
                  if (Ux) return Fx = !0, pp(), !0;
                  if (!Px.advance(gx)) return kx = !1, !1;
                  Fx = !0;
                  const bx = Px.text();
                  if (!xx.isConnected) return !0;
                  let fx = null;
                  try {
                    fx = xx.sheet
                  } catch (xx) {}
                  return fx !== Zx ? (pp(), !0) : bx ? (this.emitCssTextMutation(xx, px, bx), !0) : (pp(), !0)
                } finally {
                  kx && this.pendingDeferredSheets.delete(bx), Dx(sx = Hx() - fx, null != (ax = zx) ? ax : Bx) || (ux.totalMs += sx, sx > ux.slowestSliceMs && (ux.slowestSliceMs = sx))
                }
                var sx, ax
              },
              remainingRules: () => Px.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(bx)
              }
            }
          }
          onCssomSheetMutation(xx) {
            if (xx && 0 !== this.pendingDeferredSheets.size)
              for (const px of this.pendingDeferredSheets) px.sheet === xx && (this.pendingDeferredSheets.delete(px), px.invalidate())
          }
          inlineDeferredLinkElement(xx, px) {
            var gx;
            null === (gx = this.beginDeferredLinkInlining(xx, px)) || void 0 === gx || gx.advance(1 / 0)
          }
          emitCssTextMutation(xx, px, gx) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: px,
                attributes: {
                  _cssText: hp({
                    element: xx,
                    name: "_cssText",
                    value: gx,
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
          adoptStyleSheets(xx, px) {
            if (0 === xx.length) return;
            const gx = {
                id: px,
                styleIds: []
              },
              Zx = [];
            for (const Px of xx) {
              let xx;
              if (this.styleMirror.has(Px)) xx = this.styleMirror.getId(Px);
              else {
                const px = this.styleMirror.add(Px);
                xx = px;
                const gx = Hx();
                try {
                  jx((() => {
                    try {
                      const xx = Px.rules || Px.cssRules;
                      xx && Ex(xx)
                    } catch (xx) {}
                    Zx.push({
                      styleId: px,
                      rules: Array.from(Px.rules || CSSRule, ((xx, px) => ({
                        rule: ap(xx, Px.href),
                        index: px
                      })))
                    })
                  }))
                } finally {
                  Rx(Hx() - gx)
                }
              }
              gx.styleIds.push(xx)
            }
            Zx.length > 0 && (gx.styles = Zx), this.adoptedStyleSheetCb(gx)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Rp.forEach((xx => xx.abort())), Rp.clear()
          }
          trackStylesheetInLinkElement(xx) {}
        },
        BZ = class {
          constructor() {
            Pp(this, "nodeMap", new WeakMap), Pp(this, "active", !1)
          }
          inOtherBuffer(xx, px) {
            const gx = this.nodeMap.get(xx);
            return gx && Array.from(gx).some((xx => xx !== px))
          }
          add(xx, px) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(xx, (this.nodeMap.get(xx) || new Set).add(px))
          }
          destroy() {}
        },
        eZ = !1;
      try {
        if (2 !== Array.from([1], (xx => 2 * xx))[0]) {
          var XZ;
          const xx = document.createElement("iframe");
          document.body.appendChild(xx), Array.from = (null === (XZ = xx.contentWindow) || void 0 === XZ ? void 0 : XZ.Array.from) || Array.from, document.body.removeChild(xx)
        }
      } catch (xx) {
        console.debug("Unable to override Array.from", xx)
      }
      var yZ = new vp,
        DZ = new Set([fx.Mutation, fx.MediaInteraction, fx.StyleSheetRule, fx.CanvasMutation, fx.Font, fx.Log, fx.StyleDeclaration, fx.AdoptedStyleSheet]);

      function JZ(xx) {
        const px = window;
        if ("function" == typeof px.requestIdleCallback) {
          const gx = px.requestIdleCallback(xx, {
            timeout: 2e3
          });
          return {
            cancel() {
              var xx;
              return null === (xx = px.cancelIdleCallback) || void 0 === xx ? void 0 : xx.call(px, gx)
            }
          }
        }
        const gx = setTimeout(xx, 250);
        return {
          cancel: () => clearTimeout(gx)
        }
      }

      function QZ() {
        let xx, px = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          gx = !1,
          Px = !1;
        const {
          emit: Ux,
          checkoutEveryNms: bx,
          checkoutEveryNth: zx,
          blockClass: kx = "rr-block",
          blockSelector: sx = null,
          ignoreClass: ax = "rr-ignore",
          ignoreSelector: wx = null,
          maskTextClass: Nx = "rr-mask",
          maskTextSelector: lx = null,
          inlineStylesheet: Ix = !0,
          inlineStylesheetBudgetRules: cx,
          maskAllInputs: vx,
          maskInputOptions: dx,
          slimDOMOptions: Yx,
          maskInputFn: qx,
          maskTextFn: hx,
          maskAllElementAttributes: nx = !1,
          maskAttributeFn: ox,
          hooks: Lx,
          packFn: Tx,
          sampling: Hx = {},
          dataURLOptions: Bx = {},
          canvasResolutionScale: ex,
          canvasMasking: yx,
          mousemoveWait: Dx,
          recordDOM: Jx = !0,
          recordCanvas: Qx = !1,
          recordCrossOriginIframes: Kx = !1,
          recordAfter: Wx = ("DOMContentLoaded" === px.recordAfter ? px.recordAfter : "load"),
          userTriggeredOnInput: tx = !1,
          collectFonts: Ox = !1,
          inlineImages: Vx = !1,
          plugins: Mx,
          keepIframeSrcFn: Gx = () => !1,
          ignoreCSSAttributes: Sx = new Set([]),
          attributeFilter: ux,
          errorHandler: mx
        } = px;
        ! function(xx) {
          eg = xx
        }(mx);
        const Ex = Zx({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Bx),
          jx = !Kx || window.parent === window;
        let Rx = !1;
        if (!jx) try {
          window.parent.document && (Rx = !1)
        } catch (px) {
          Rx = !0
        }
        if (jx && !Ux) throw new Error("emit function is required");
        if (!jx && !Rx) return () => {};
        void 0 !== Dx && void 0 === Hx.mousemove && (Hx.mousemove = Dx), yZ.reset();
        const Ax = !0 === vx ? {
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
          } : void 0 !== dx ? dx : {
            password: !0
          },
          pp = Pg(void 0 !== Yx && Yx);
        let Zp;
        ! function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in xx && !xx.NodeList.prototype.forEach && (xx.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in xx && !xx.DOMTokenList.prototype.forEach && (xx.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Pp = 0;
        const Up = new Map;
        let bp, Fp;
        const fp = xx => {
          for (const px of Mx || []) px.eventProcessor && (xx = px.eventProcessor(xx));
          return Tx && !Rx && (xx = Tx(xx)), xx
        };
        oZ = (xx, px) => {
          var gx;
          const Zx = xx;
          if (Zx.timestamp = Ng(), !(null === (gx = tg[0]) || void 0 === gx ? void 0 : gx.isFrozen()) || Zx.type === Fx.FullSnapshot || Zx.type === Fx.IncrementalSnapshot && DZ.has(Zx.data.source) || tg.forEach((xx => xx.unfreeze())), jx) null == Ux || Ux(fp(Zx), px);
          else if (Rx) {
            const xx = {
              type: "rrweb",
              event: fp(Zx),
              origin: window.location.origin,
              isCheckout: px
            };
            window.parent.postMessage(xx, "*")
          }
          if (Zx.type === Fx.FullSnapshot) Zp = Zx, Pp = 0;
          else if (Zx.type === Fx.IncrementalSnapshot) {
            if (Zx.data.source === fx.Mutation && Zx.data.isAttachIframe) return;
            Pp++, (zx && Pp >= zx || bx && Zx.timestamp - Zp.timestamp > bx) && LZ(!0)
          }
        };
        const zp = xx => {
            if (xx.removes && xx.removes.length > 0) {
              const px = xx.adds.length > 0 ? new Set(xx.adds.map((xx => xx.node.id))) : null,
                gx = new Set;
              if (xx.adds.length > 0)
                for (const Zx of xx.adds) {
                  const xx = yZ.VUx(Zx.node.id);
                  xx && "IFRAME" === xx.nodeName && gx.add(xx)
                }
              xx.removes.forEach((xx => {
                let {
                  id: Zx
                } = xx;
                if (px && px.has(Zx)) return;
                const Px = wp.getIframeElementById(Zx);
                Px && gx.has(Px) ? wp.forgetIframeId(Zx) : (null == bp || bp(Zx), wp.removeIframeById(Zx))
              })), null == Fp || Fp(), wp.cleanupDetachedIframes()
            }
            oZ({
              type: Fx.IncrementalSnapshot,
              data: Zx({
                source: fx.Mutation
              }, xx)
            })
          },
          kp = xx => oZ({
            type: Fx.IncrementalSnapshot,
            data: Zx({
              source: fx.Scroll
            }, xx)
          }),
          sp = xx => oZ({
            type: Fx.IncrementalSnapshot,
            data: Zx({
              source: fx.CanvasMutation
            }, xx)
          }),
          ap = new HZ({
            mutationCb: zp,
            adoptedStyleSheetCb: xx => oZ({
              type: Fx.IncrementalSnapshot,
              data: Zx({
                source: fx.AdoptedStyleSheet
              }, xx)
            }),
            maskAllElementAttributes: nx,
            maskAttributeFn: ox
          }),
          wp = new pZ({
            mirror: yZ,
            mutationCb: zp,
            stylesheetManager: ap,
            recordCrossOriginIframes: Kx,
            wrappedEmit: oZ
          });
        for (const Zx of Mx || []) Zx.getMirror && Zx.getMirror({
          nodeMirror: yZ,
          crossOriginIframeMirror: wp.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: wp.crossOriginIframeStyleMirror
        });
        const Np = new BZ,
          lp = null == yx ? void 0 : yx.configured;
        TZ = new CZ({
          recordCanvas: Qx,
          mutationCb: sp,
          win: window,
          blockClass: kx,
          blockSelector: sx,
          mirror: yZ,
          sampling: Hx.canvas,
          dataURLOptions: Ex,
          resolutionScale: ex,
          canvasMasking: yx
        });
        const Ip = new gZ({
          mutationCb: zp,
          scrollCb: kp,
          bypassOptions: {
            blockClass: kx,
            blockSelector: sx,
            maskTextClass: Nx,
            maskTextSelector: lx,
            inlineStylesheet: Ix,
            maskInputOptions: Ax,
            dataURLOptions: Ex,
            maskTextFn: hx,
            maskInputFn: qx,
            maskAllElementAttributes: nx,
            maskAttributeFn: ox,
            recordCanvas: Qx,
            canvasMaskingConfigured: lp,
            inlineImages: Vx,
            sampling: Hx,
            slimDOMOptions: pp,
            iframeManager: wp,
            stylesheetManager: ap,
            canvasManager: TZ,
            keepIframeSrcFn: Gx,
            processedNodeManager: Np,
            attributeFilter: ux
          },
          mirror: yZ
        });
        LZ = function() {
          let px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Jx) {
            ix(cx);
            try {
              if (oZ({
                  type: Fx.Meta,
                  data: {
                    href: window.location.href,
                    width: cg(),
                    height: Ig()
                  }
                }, px), gx) return;
              null == xx || xx.cancel(), xx = void 0, ap.reset(), Ip.init(), tg.forEach((xx => xx.lock()));
              let Zx = null,
                Px = [];
              try {
                Zx = function(xx, px) {
                  const {
                    mirror: gx = new vp,
                    blockClass: Zx = "rr-block",
                    blockSelector: Px = null,
                    maskTextClass: Ux = "rr-mask",
                    maskTextSelector: bx = null,
                    inlineStylesheet: Fx = !0,
                    inlineImages: fx = !1,
                    recordCanvas: zx = !1,
                    canvasMaskingConfigured: kx,
                    maskAllInputs: sx = !1,
                    maskTextFn: ax,
                    maskInputFn: wx,
                    maskAllElementAttributes: Nx = !1,
                    maskAttributeFn: lx,
                    slimDOM: Ix = !1,
                    dataURLOptions: cx,
                    preserveWhiteSpace: vx,
                    onSerialize: dx,
                    onIframeLoad: Yx,
                    iframeLoadTimeout: qx,
                    onIframeListenerRegistered: hx,
                    onStylesheetLoad: nx,
                    stylesheetLoadTimeout: ox,
                    keepIframeSrcFn: Lx = () => !1,
                    maxDepth: Tx,
                    inlineStylesheetBudgetRules: Cx
                  } = px || {}, Hx = !0 === sx ? {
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
                  } : !1 === sx ? {
                    password: !0
                  } : sx, Bx = Pg(Ix);
                  ix(Cx);
                  try {
                    return Zg(xx, {
                      doc: xx,
                      mirror: gx,
                      blockClass: Zx,
                      blockSelector: Px,
                      maskTextClass: Ux,
                      maskTextSelector: bx,
                      skipChild: !1,
                      inlineStylesheet: Fx,
                      maskInputOptions: Hx,
                      maskTextFn: ax,
                      maskInputFn: wx,
                      maskAllElementAttributes: Nx,
                      maskAttributeFn: lx,
                      slimDOMOptions: Bx,
                      dataURLOptions: cx,
                      inlineImages: fx,
                      recordCanvas: zx,
                      canvasMaskingConfigured: kx,
                      preserveWhiteSpace: vx,
                      onSerialize: dx,
                      onIframeLoad: Yx,
                      iframeLoadTimeout: qx,
                      onIframeListenerRegistered: hx,
                      onStylesheetLoad: nx,
                      stylesheetLoadTimeout: ox,
                      keepIframeSrcFn: Lx,
                      newlyAddedElement: !1,
                      maxDepth: Tx
                    })
                  } finally {
                    rx()
                  }
                }(document, {
                  mirror: yZ,
                  blockClass: kx,
                  blockSelector: sx,
                  maskTextClass: Nx,
                  maskTextSelector: lx,
                  inlineStylesheet: Ix,
                  maskAllInputs: Ax,
                  inlineStylesheetBudgetRules: cx,
                  maskTextFn: hx,
                  maskInputFn: qx,
                  maskAllElementAttributes: nx,
                  maskAttributeFn: ox,
                  slimDOM: pp,
                  dataURLOptions: Ex,
                  recordCanvas: Qx,
                  canvasMaskingConfigured: lp,
                  inlineImages: Vx,
                  onSerialize(xx) {
                    ng(xx, yZ) && wp.addIframe(xx), og(xx, yZ) && ap.trackLinkElement(xx), Lg(xx) && Ip.addShadowRoot(Cx.shadowRoot(xx), document)
                  },
                  onIframeLoad(xx, px) {
                    wp.attachIframe(xx, px), Ip.observeAttachShadow(xx)
                  },
                  onIframeListenerRegistered(xx, px) {
                    wp.registerLoadListenerDisposer(xx, px)
                  },
                  onStylesheetLoad(xx, px) {
                    ap.attachLinkElement(xx, px)
                  },
                  keepIframeSrcFn: Gx
                })
              } finally {
                Px = xp()
              }
              if (gx) return;
              if (!Zx) return console.warn("Failed to snapshot the document");
              if (oZ({
                  type: Fx.FullSnapshot,
                  data: {
                    node: Zx,
                    initialOffset: lg(window)
                  }
                }, px), gx) return;
              if (tg.forEach((xx => xx.unlock())), TZ.onFullSnapshot(), Px.length) {
                const px = function(xx, px, gx) {
                  let Zx = !1,
                    Px = null,
                    Ux = 0,
                    bx = null;
                  const Fx = () => null !== bx || xx.length > Ux,
                    fx = () => {
                      const gx = xx[Ux];
                      xx[Ux] = null, Ux += 1, gx && fg((() => {
                        bx = px.beginDeferredLinkInlining(gx, yZ.getId(gx))
                      }))
                    },
                    zx = () => {
                      if (!bx) return;
                      const xx = bx;
                      let px = !0;
                      fg((() => {
                        px = xx.advance(200)
                      })), px && (bx = null)
                    },
                    kx = xx => {
                      if (Px = null, Zx) return;
                      let px = 0;
                      do {
                        try {
                          bx || fx(), zx()
                        } catch (xx) {
                          null == bx || bx.discard(), bx = null, gp(1)
                        }
                        px += 1
                      } while (!Zx && Fx() && (xx ? !xx.didTimeout && xx.timeRemaining() > 5 : 10 > px));
                      Zx || (Fx() ? Px = JZ(kx) : gx())
                    };
                  return Px = JZ(kx), {
                    cancel() {
                      Zx = !0, null == bx || bx.discard(), bx = null, null == Px || Px.cancel(), Px = null
                    },
                    flush() {
                      if (Zx) return;
                      Zx = !0, null == Px || Px.cancel(), Px = null;
                      let px = 0,
                        kx = 0;
                      for (; Fx() && 50 > px;) {
                        bx || fx();
                        const gx = bx;
                        if (gx)
                          if (Math.floor(gx.remainingRules() / 200) + 1 > 50 - px) gx.discard(), bx = null, kx += 1;
                          else {
                            try {
                              zx()
                            } catch (xx) {
                              null == bx || bx.discard(), bx = null, kx += 1
                            }
                            px += 1
                          }
                      }
                      if (Fx() || kx > 0) {
                        let px = kx + (null !== bx ? 1 : 0);
                        for (let gx = Ux; xx.length > gx; gx++) null !== xx[gx] && (px += 1);
                        gp(px), null == bx || bx.discard(), bx = null
                      }
                      gx()
                    }
                  }
                }(Px, ap, (() => {
                  xx === px && (xx = void 0)
                }));
                xx = px
              }
              Kx && wp.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ap.adoptStyleSheets(document.adoptedStyleSheets, yZ.getId(document))
            } finally {
              rx()
            }
          }
        };
        try {
          const px = [];
          px.push(bg("pagehide", (() => {
            try {
              null == xx || xx.flush()
            } catch (px) {}
            xx = void 0
          }), window));
          for (const xx of ["visibilitychange", "freeze", "resume"]) px.push(bg(xx, Xx, document));
          bp = xx => {
            const gx = Up.get(xx);
            gx && (gx.forEach((xx => {
              fg(xx);
              const gx = px.indexOf(xx); - 1 !== gx && px.splice(gx, 1)
            })), Up.delete(xx))
          }, Fp = () => {
            for (const [px] of Up) {
              const gx = yZ.VUx(px);
              if (gx) try {
                gx.contentDocument && gx.contentDocument.defaultView || null == bp || bp(px)
              } catch (xx) {
                null == bp || bp(px)
              } else null == bp || bp(px)
            }
          };
          const Ux = xx => {
            var px;
            return Wg(jg)({
              mutationCb: zp,
              mousemoveCb: (xx, px) => oZ({
                type: Fx.IncrementalSnapshot,
                data: {
                  source: px,
                  positions: xx
                }
              }),
              mouseInteractionCb: xx => oZ({
                type: Fx.IncrementalSnapshot,
                data: Zx({
                  source: fx.MouseInteraction
                }, xx)
              }),
              scrollCb: kp,
              viewportResizeCb: xx => oZ({
                type: Fx.IncrementalSnapshot,
                data: Zx({
                  source: fx.ViewportResize
                }, xx)
              }),
              inputCb: xx => oZ({
                type: Fx.IncrementalSnapshot,
                data: Zx({
                  source: fx.Input
                }, xx)
              }),
              mediaInteractionCb: xx => oZ({
                type: Fx.IncrementalSnapshot,
                data: Zx({
                  source: fx.MediaInteraction
                }, xx)
              }),
              styleSheetRuleCb: xx => oZ({
                type: Fx.IncrementalSnapshot,
                data: Zx({
                  source: fx.StyleSheetRule
                }, xx)
              }),
              styleDeclarationCb: xx => oZ({
                type: Fx.IncrementalSnapshot,
                data: Zx({
                  source: fx.StyleDeclaration
                }, xx)
              }),
              canvasMutationCb: sp,
              fontCb: xx => oZ({
                type: Fx.IncrementalSnapshot,
                data: Zx({
                  source: fx.Font
                }, xx)
              }),
              selectionCb(xx) {
                oZ({
                  type: Fx.IncrementalSnapshot,
                  data: Zx({
                    source: fx.Selection
                  }, xx)
                })
              },
              customElementCb(xx) {
                oZ({
                  type: Fx.IncrementalSnapshot,
                  data: Zx({
                    source: fx.CustomElement
                  }, xx)
                })
              },
              blockClass: kx,
              ignoreClass: ax,
              ignoreSelector: wx,
              maskTextClass: Nx,
              maskTextSelector: lx,
              maskInputOptions: Ax,
              inlineStylesheet: Ix,
              sampling: Hx,
              recordDOM: Jx,
              recordCanvas: Qx,
              canvasMaskingConfigured: lp,
              inlineImages: Vx,
              userTriggeredOnInput: tx,
              collectFonts: Ox,
              doc: xx,
              maskInputFn: qx,
              maskTextFn: hx,
              maskAllElementAttributes: nx,
              maskAttributeFn: ox,
              keepIframeSrcFn: Gx,
              blockSelector: sx,
              slimDOMOptions: pp,
              dataURLOptions: Ex,
              mirror: yZ,
              iframeManager: wp,
              stylesheetManager: ap,
              shadowDomManager: Ip,
              processedNodeManager: Np,
              canvasManager: TZ,
              ignoreCSSAttributes: Sx,
              attributeFilter: ux,
              plugins: (null == Mx || null === (px = Mx.filter((xx => xx.observer))) || void 0 === px ? void 0 : px.map((xx => ({
                name: xx.name,
                observer: xx.observer,
                options: xx.options,
                callback: px => oZ({
                  type: Fx.Plugin,
                  data: {
                    plugin: xx.name,
                    payload: px
                  }
                })
              })))) || []
            }, Lx)
          };
          wp.addLoadListener((xx => {
            try {
              const gx = yZ.getId(xx),
                Zx = Ux(xx.contentDocument);
              if ("function" == typeof Zx && (px.push(Zx), -1 !== gx)) {
                let xx = Up.get(gx);
                xx || (xx = new Set, Up.set(gx, xx)), xx.add(Zx)
              }
            } catch (px) {
              console.warn(px)
            }
          })), wp.addPageHideListener((xx => {
            const px = yZ.getId(xx);
            null == bp || bp(px), Gg(xx)
          }));
          let bx = -1;
          const zx = xx => oZ({
              type: Fx.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: xx
              }
            }),
            cx = () => {
              var xx, px, gx, Zx;
              const Px = document,
                Ux = null !== (xx = null !== (px = null !== (gx = null !== (Zx = Px.fullscreenElement) && void 0 !== Zx ? Zx : Px.webkitFullscreenElement) && void 0 !== gx ? gx : Px.mozFullScreenElement) && void 0 !== px ? px : Px.msFullscreenElement) && void 0 !== xx ? xx : null,
                Fx = Ux ? yZ.getId(Ux) : -1;
              Fx !== bx && (-1 !== bx && zx({
                id: bx,
                enter: !1
              }), bx = Fx, -1 !== Fx && zx({
                id: Fx,
                enter: !0
              }))
            },
            vx = () => {
              if (gx || Px) return;
              if (Px = !0, LZ(), gx) return;
              const xx = Ux(document);
              gx ? "function" == typeof xx && zg([xx]) : ("function" == typeof xx && px.push(xx), px.push(bg("fullscreenchange", cx)), px.push(bg("webkitfullscreenchange", cx)), px.push(bg("mozfullscreenchange", cx)), px.push(bg("MSFullscreenChange", cx)), eZ = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? vx() : (px.push(bg("DOMContentLoaded", (() => {
            oZ({
              type: Fx.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Wx && setTimeout(vx, 0)
          }))), px.push(bg("load", (() => {
            oZ({
              type: Fx.Load,
              data: {}
            }), "load" === Wx && vx()
          }), window))), () => {
            gx = !0;
            try {
              null == xx || xx.flush()
            } catch (px) {}
            xx = void 0, zg(px), Np.destroy(), wp.removeLoadListener(), wp.destroy(), Up.clear(), Ip.reset(), yZ.reset(), eZ = !1, eg = void 0
          }
        } catch (px) {
          console.warn(px)
        }
      }
      QZ.addCustomEvent = (xx, px) => {
        if (!eZ) throw new Error("please add custom event after start recording");
        oZ({
          type: Fx.Custom,
          data: {
            tag: xx,
            payload: px
          }
        })
      }, QZ.freezePage = () => {
        tg.forEach((xx => xx.freeze()))
      }, QZ.takeFullSnapshot = xx => {
        if (!eZ) throw new Error("please take full snapshot after start recording");
        LZ(xx)
      }, QZ.isRecording = () => eZ, QZ.mirror = yZ, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var KZ = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${KZ.source}`, "i"), new RegExp(KZ.source, "gi"), "0".repeat(32), "0".repeat(16);
      var WZ = Object.create(null);

      function tZ(xx) {
        return tZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
          return typeof xx
        } : function(xx) {
          return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
        }, tZ(xx)
      }

      function OZ(xx, px, gx) {
        return (px = function(xx) {
          var px = function(xx) {
            if ("object" != tZ(xx) || !xx) return xx;
            var px = xx[Symbol.toPrimitive];
            if (void 0 !== px) {
              var gx = px.call(xx, "string");
              if ("object" != tZ(gx)) return gx;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(xx)
          }(xx);
          return "symbol" == tZ(px) ? px : px + ""
        }(px)) in xx ? Object.defineProperty(xx, px, {
          value: gx,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : xx[px] = gx, xx
      }
      WZ.Node = Object.create(null), WZ.ShadowRoot = Object.create(null), WZ.MutationObserver = Object.create(null), WZ.Element = Object.create(null);
      var VZ = class {
          constructor(xx) {
            OZ(this, "fileName", void 0), OZ(this, "functionName", void 0), OZ(this, "lineNumber", void 0), OZ(this, "columnNumber", void 0), this.fileName = xx.fileName || "", this.functionName = xx.functionName || "", this.lineNumber = xx.lineNumber, this.columnNumber = xx.columnNumber
          }
          toString() {
            const xx = this.lineNumber || "",
              px = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${xx}:${px})` : `${this.fileName}:${xx}:${px}`
          }
        },
        MZ = /(^|@)\S+:\d+/,
        GZ = /^\s*at .*(\S+:\d+|\(native\))/m,
        SZ = /^(eval@)?(\[native code])?$/,
        uZ = {
          parse(xx) {
            return xx ? void 0 !== xx.stacktrace || void 0 !== xx["opera#sourceloc"] ? this.parseOpera(xx) : xx.stack && xx.stack.match(GZ) ? this.parseV8OrIE(xx) : xx.stack ? this.parseFFOrSafari(xx) : [] : []
          },
          extractLocation(xx) {
            if (-1 === xx.indexOf(":")) return [xx];
            const px = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(xx.replace(/[()]/g, ""));
            if (!px) throw new Error(`Cannot parse given url: ${xx}`);
            return [px[1], px[2] || void 0, px[3] || void 0]
          },
          parseV8OrIE(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !!xx.match(GZ)
            }), this).map((function(xx) {
              xx.indexOf("(eval ") > -1 && (xx = xx.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let px = xx.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const gx = px.match(/ (\((.+):(\d+):(\d+)\)$)/);
              px = gx ? px.replace(gx[0], "") : px;
              const Zx = px.split(/\s+/).slice(1),
                Px = this.extractLocation(gx ? gx[1] : Zx.pop());
              return new VZ({
                functionName: Zx.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Px[0]) > -1 ? void 0 : Px[0],
                lineNumber: Px[1],
                columnNumber: Px[2]
              })
            }), this)
          },
          parseFFOrSafari(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !xx.match(SZ)
            }), this).map((function(xx) {
              if (xx.indexOf(" > eval") > -1 && (xx = xx.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === xx.indexOf("@") && -1 === xx.indexOf(":")) return new VZ({
                functionName: xx
              });
              {
                const px = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  gx = xx.match(px),
                  Zx = gx && gx[1] ? gx[1] : void 0,
                  Px = this.extractLocation(xx.replace(px, ""));
                return new VZ({
                  functionName: Zx,
                  fileName: Px[0],
                  lineNumber: Px[1],
                  columnNumber: Px[2]
                })
              }
            }), this)
          },
          parseOpera(xx) {
            return !xx.stacktrace || xx.message.indexOf("\n") > -1 && xx.message.split("\n").length > xx.stacktrace.split("\n").length ? this.parseOpera9(xx) : xx.stack ? this.parseOpera11(xx) : this.parseOpera10(xx)
          },
          parseOpera9(xx) {
            const px = /Line (\d+).*script (?:in )?(\S+)/i,
              gx = xx.message.split("\n"),
              Zx = [];
            for (let Px = 2, Ux = gx.length; Ux > Px; Px += 2) {
              const xx = px.exec(gx[Px]);
              xx && Zx.push(new VZ({
                fileName: xx[2],
                lineNumber: parseFloat(xx[1])
              }))
            }
            return Zx
          },
          parseOpera10(xx) {
            const px = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              gx = xx.stacktrace.split("\n"),
              Zx = [];
            for (let Px = 0, Ux = gx.length; Ux > Px; Px += 2) {
              const xx = px.exec(gx[Px]);
              xx && Zx.push(new VZ({
                functionName: xx[3] || void 0,
                fileName: xx[2],
                lineNumber: parseFloat(xx[1])
              }))
            }
            return Zx
          },
          parseOpera11(xx) {
            return xx.stack.split("\n").filter((function(xx) {
              return !!xx.match(MZ) && !xx.match(/^Error created at/)
            }), this).map((function(xx) {
              const px = xx.split("@"),
                gx = this.extractLocation(px.pop());
              return new VZ({
                functionName: (px.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: gx[0],
                lineNumber: gx[1],
                columnNumber: gx[2]
              })
            }), this)
          }
        };

      function iZ(xx) {
        if (!xx || !xx.outerHTML) return "";
        let px = "";
        for (; xx.parentElement;) {
          let gx = xx.localName;
          if (!gx) break;
          gx = gx.toLowerCase();
          const Zx = xx.parentElement,
            Px = [];
          if (Zx.children && Zx.children.length > 0)
            for (let xx = 0; Zx.children.length > xx; xx++) {
              const px = Zx.children[xx];
              px.localName && px.localName.toLowerCase && px.localName.toLowerCase() === gx && Px.push(px)
            }
          Px.length > 1 && (gx += `:eq(${Px.indexOf(xx)})`), px = gx + (px ? ">" + px : ""), xx = Zx
        }
        return px
      }

      function rZ(xx) {
        return Array.isArray(xx)
      }

      function mZ(xx) {
        return "object" == typeof xx && null !== xx && !rZ(xx)
      }

      function EZ(xx, px) {
        if (0 === px) return !0;
        const gx = Object.keys(xx);
        for (const Zx of gx)
          if (mZ(xx[Zx]) && EZ(xx[Zx], px - 1)) return !0;
        return !1
      }

      function jZ(xx, px) {
        const gx = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(gx, px);
        const Zx = [],
          Px = [];
        return JSON.stringify(xx, (function(xx, px) {
          if (Zx.length > 0) {
            const gx = Zx.indexOf(this);
            ~gx ? Zx.splice(gx + 1) : Zx.push(this), ~gx ? Px.splice(gx, 1 / 0, xx) : Px.push(xx), ~Zx.indexOf(px) && (px = Zx[0] === px ? "[Circular ~]" : "[Circular ~." + Px.slice(0, Zx.indexOf(px)).join(".") + "]")
          } else Zx.push(px);
          if (null === px) return px;
          if (void 0 === px) return "undefined";
          if (mZ(Ux = px) && Object.keys(Ux).length > gx.numOfKeysLimit || "function" == typeof Ux || mZ(Ux) && EZ(Ux, gx.depthOfLimit)) return function(xx) {
            let px = xx.toString();
            return gx.stringLengthLimit && px.length > gx.stringLengthLimit && (px = `${px.slice(0,gx.stringLengthLimit)}...`), px
          }(px);
          var Ux;
          if ("bigint" == typeof px) return px.toString() + "n";
          if (px instanceof Event) {
            const xx = {};
            for (const gx in px) {
              const Zx = px[gx];
              xx[gx] = rZ(Zx) ? iZ(Zx.length ? Zx[0] : null) : Zx
            }
            return xx
          }
          return px instanceof Node ? px instanceof HTMLElement ? px ? px.outerHTML : "" : px.nodeName : px instanceof Error ? px.stack ? px.stack + "\nEnd of stack for Error object" : px.name + ": " + px.message : px
        }))
      }
      var RZ = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function AZ(xx, px, gx) {
        const Zx = gx ? Object.assign({}, RZ, gx) : RZ,
          Px = Zx.logger;
        if (!Px) return () => {};
        let Ux;
        Ux = "string" == typeof Px ? px[Px] : Px;
        let bx = 0,
          Fx = !1,
          fx = !0;
        const zx = [];
        if (Zx.level.includes("error")) {
          const gx = px => {
            const gx = px.message;
            xx({
              level: "error",
              trace: uZ.parse(px.error).map((xx => xx.toString())),
              payload: [jZ(gx, Zx.stringifyOptions)]
            })
          };
          px.addEventListener("error", gx), zx.push((() => {
            px.removeEventListener("error", gx)
          }));
          const Px = px => {
            let gx, Px;
            px.reason instanceof Error ? (gx = px.reason, Px = [jZ(`Uncaught (in promise) ${gx.name}: ${gx.message}`, Zx.stringifyOptions)]) : (gx = new Error, Px = [jZ("Uncaught (in promise)", Zx.stringifyOptions), jZ(px.reason, Zx.stringifyOptions)]), xx({
              level: "error",
              trace: uZ.parse(gx).map((xx => xx.toString())),
              payload: Px
            })
          };
          px.addEventListener("unhandledrejection", Px), zx.push((() => {
            px.removeEventListener("unhandledrejection", Px)
          }))
        }
        for (const sx of Zx.level) zx.push(kx(Ux, sx));
        return () => {
          fx = !1, zx.forEach((xx => xx()))
        };

        function kx(px, gx) {
          return px[gx] ? function(Px, Ux) {
            try {
              if (!(Ux in Px)) return () => {};
              const zx = Px[Ux],
                kx = {
                  next: zx
                },
                sx = (Px => function() {
                  for (var Ux = arguments.length, zx = new Array(Ux), kx = 0; kx < Ux; kx++) zx[kx] = arguments[kx];
                  if (Px.apply(px, zx), fx && !("assert" === gx && zx[0] || Fx)) {
                    Fx = !0;
                    try {
                      const px = uZ.parse(new Error).map((xx => xx.toString())).splice(1),
                        Px = ("assert" === gx ? zx.slice(1) : zx).map((xx => jZ(xx, Zx.stringifyOptions)));
                      bx++, Zx.lengthThreshold > bx ? xx({
                        level: gx,
                        trace: px,
                        payload: Px
                      }) : bx === Zx.lengthThreshold && xx({
                        level: "warn",
                        trace: [],
                        payload: [jZ("The number of log records reached the threshold.")]
                      })
                    } catch (xx) {
                      Px.apply(px, ["rrweb logger error:", xx, ...zx])
                    } finally {
                      Fx = !1
                    }
                  }
                })((function() {
                  for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
                  return kx.next.apply(this, px)
                }));
              return "function" == typeof sx && (sx.prototype = sx.prototype || {}, Object.defineProperties(sx, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: zx
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: kx
                }
              })), Px[Ux] = sx, () => {
                if (Px[Ux] === sx) return void(Px[Ux] = kx.next);
                const xx = xx => {
                  var px;
                  return "function" == typeof xx ? null !== (px = xx.__rrweb_layer__) && void 0 !== px ? px : xx.__posthog_layer__ : void 0
                };
                let px = Px[Ux],
                  gx = xx(px);
                for (; gx;) {
                  if (gx.next === sx) return void(gx.next = kx.next);
                  px = gx.next, gx = xx(px)
                }
              }
            } catch (xx) {
              return () => {}
            }
          }(px, gx) : () => {}
        }
      }
      const xP = "u" > typeof window ? window : void 0,
        pP = "u" > typeof globalThis ? globalThis : xP,
        gP = null == pP ? void 0 : pP.document,
        ZP = null == pP ? void 0 : pP.location;
      null != pP && pP.XMLHttpRequest && new pP.XMLHttpRequest;
      const PP = "undefined" != typeof globalThis ? globalThis : xP;
      PP && "undefined" == typeof self && (PP.self = PP), PP && "undefined" == typeof File && (PP.File = function() {});
      const UP = null != xP ? xP : {},
        bP = Object.prototype,
        FP = bP.hasOwnProperty,
        fP = bP.toString,
        zP = Array.isArray || function(xx) {
          return "[object Array]" === fP.call(xx)
        },
        kP = xx => "function" == typeof xx,
        sP = xx => xx === Object(xx) && !zP(xx),
        aP = xx => void 0 === xx,
        wP = xx => "[object String]" == fP.call(xx),
        NP = xx => null === xx,
        lP = xx => aP(xx) || NP(xx),
        IP = xx => "[object Number]" == fP.call(xx) && xx == xx,
        cP = xx => "[object Boolean]" === fP.call(xx),
        vP = xx => xx instanceof FormData;

      function dP(xx, px, gx, Zx, Px) {
        return px > gx && (Zx.warn("min cannot be greater than max."), px = gx), IP(xx) ? xx > gx ? (Zx.warn(" cannot be  greater than max: " + gx + ". Using max value instead."), gx) : px > xx ? (Zx.warn(" cannot be less than min: " + px + ". Using min value instead."), px) : xx : (Zx.warn(" must be a number. using max or fallback. max: " + gx + ", fallback: " + Px), dP(null != Px ? Px : gx, px, gx, Zx))
      }
      var YP = class {
        constructor(xx) {
          this.C = {}, this.I = xx.I, this.R = dP(xx.bucketSize, 0, 100, xx.A), this.$ = dP(xx.refillRate, 0, this.R, xx.A), this.O = dP(xx.refillInterval, 0, 864e5, xx.A)
        }
        F(xx, px) {
          const gx = Math.floor((px - xx.lastAccess) / this.O);
          gx > 0 && (xx.tokens = Math.min(xx.tokens + gx * this.$, this.R), xx.lastAccess = xx.lastAccess + gx * this.O)
        }
        consumeRateLimit(xx) {
          var px;
          const gx = Date.now(),
            Zx = String(xx);
          let Px = this.C[Zx];
          return Px ? this.F(Px, gx) : (Px = {
            tokens: this.R,
            lastAccess: gx
          }, this.C[Zx] = Px), 0 === Px.tokens || (Px.tokens--, 0 === Px.tokens && (null === (px = this.I) || void 0 === px || px.call(this, xx)), 0 === Px.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function qP(xx) {
        return xx ? xx.split("#")[0] : xx
      }
      const hP = "NativeGzipValidationError";
      let nP;
      const oP = xx => {
          throw function(xx, px) {
            const gx = new Error(px);
            try {
              Object.defineProperty(gx, "name", {
                value: xx,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (xx) {}
            return gx
          }(hP, `Native gzip produced invalid output: ${xx}`)
        },
        LP = (TP = Ux((function*(xx, px) {
          18 > xx.size && oP("too-short");
          const gx = new Uint8Array(yield xx.slice(0, 10).arrayBuffer());
          var Zx;
          (2 > (Zx = gx).length || 31 !== Zx[0] || 139 !== Zx[1] || 8 !== gx[2]) && oP("invalid-header");
          const Px = new DataView(yield xx.slice(xx.size - 8).arrayBuffer());
          Px.getUint32(0, !0) !== (xx => {
            const px = (() => {
              if (nP) return nP;
              nP = [];
              for (let xx = 0; 256 > xx; xx++) {
                let px = xx;
                for (let xx = 0; 8 > xx; xx++) px = 1 & px ? 3988292384 ^ px >>> 1 : px >>> 1;
                nP[xx] = px >>> 0
              }
              return nP
            })();
            let gx = 4294967295;
            for (let Zx = 0; xx.length > Zx; Zx++) gx = px[255 & (gx ^ xx[Zx])] ^ gx >>> 8;
            return (4294967295 ^ gx) >>> 0
          })(px) && oP("invalid-crc");
          const Ux = px.length >>> 0;
          Px.getUint32(4, !0) !== Ux && oP("invalid-size")
        })), function(xx, px) {
          return TP.apply(this, arguments)
        });
      var TP;

      function CP() {
        return CP = Ux((function*(xx) {
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            gx = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const px = (new TextEncoder).encode(xx),
              gx = new globalThis.CompressionStream("gzip"),
              Px = gx.writable.getWriter(),
              bx = Px.write(px).then((() => Px.close())).catch((Zx = Ux((function*(xx) {
                try {
                  yield Px.abort(xx)
                } catch (xx) {}
                throw xx
              })), function(xx) {
                return Zx.apply(this, arguments)
              })),
              Fx = new Response(gx.readable).blob(),
              [fx] = yield Promise.all([Fx, bx]);
            return yield LP(fx, px), fx
          } catch (xx) {
            if (null == gx ? void 0 : gx.rethrow) throw xx;
            return px && console.error("Failed to gzip compress data", xx), null
          }
          var Zx
        })), CP.apply(this, arguments)
      }
      const HP = "0.9.4",
        BP = {
          DEBUG: !1,
          LIB_VERSION: HP,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: HP
        },
        eP = function(xx) {
          let {
            debugEnabled: px
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const gx = {
            N(gx) {
              let Zx;
              try {
                Zx = typeof window > "u" ? void 0 : window
              } catch (xx) {
                return
              }
              for (var Px = arguments.length, Ux = new Array(Px > 1 ? Px - 1 : 0), bx = 1; bx < Px; bx++) Ux[bx - 1] = arguments[bx];
              Zx && (BP.DEBUG || Zx.POSTHOG_DEBUG || px) && !aP(Zx.console) && Zx.console && ("__rrweb_original__" in Zx.console[gx] ? Zx.console[gx].__rrweb_original__ : Zx.console[gx])(xx, ...Ux)
            },
            debug() {
              for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
              gx.N("debug", ...px)
            },
            info() {
              for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
              gx.N("log", ...px)
            },
            warn() {
              for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
              gx.N("warn", ...px)
            },
            error() {
              for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
              gx.N("error", ...px)
            },
            critical() {
              for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
              console.error(xx, ...gx)
            },
            uninitializedWarning(xx) {
              gx.error(`You must initialize PostHog before calling ${xx}`)
            },
            createLogger: (px, gx) => eP(`${xx} ${px}`, gx)
          };
          return gx
        },
        XP = eP("[PostHog.js]"),
        yP = XP.createLogger;

      function DP(xx, px) {
        if (!lP(xx))
          if (zP(xx)) xx.forEach(px);
          else if (vP(xx)) xx.forEach(((xx, gx) => px(xx, gx)));
        else
          for (const gx in xx) FP.call(xx, gx) && px(xx[gx], gx)
      }

      function JP(xx, px, gx, Zx) {
        const {
          capture: Px = !1,
          passive: Ux = !0
        } = null != Zx ? Zx : {};
        null == xx || xx.addEventListener(px, gx, {
          capture: Px,
          passive: Ux
        })
      }
      const QP = ["localhost", "127.0.0.1"],
        KP = xx => {
          const px = null == gP ? void 0 : gP.createElement("a");
          return aP(px) ? null : (px.href = xx, px)
        },
        WP = () => {},
        tP = xx => {
          var px;
          if (kP(xx)) return null !== (px = xx.__posthog_layer__) && void 0 !== px ? px : xx.__rrweb_layer__
        };

      function OP(xx, px, gx) {
        try {
          if (!(px in xx)) return WP;
          const Zx = {
              next: xx[px]
            },
            Px = gx((function() {
              for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
              return Zx.next.apply(this, px)
            }));
          return kP(Px) && (Px.prototype = Px.prototype || {}, Object.defineProperties(Px, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Zx
            }
          })), xx[px] = Px, () => {
            if (xx[px] === Px) return void(xx[px] = Zx.next);
            let gx = xx[px],
              Ux = tP(gx);
            for (; Ux;) {
              if (Ux.next === Px) return void(Ux.next = Zx.next);
              gx = Ux.next, Ux = tP(gx)
            }
          }
        } catch (xx) {
          return WP
        }
      }

      function VP(xx, px) {
        var gx;
        const Zx = function(xx) {
            try {
              return "string" == typeof xx ? new URL(xx).hostname : "url" in xx ? new URL(xx.url).hostname : xx.hostname
            } catch (xx) {
              return null
            }
          }(xx),
          Px = {
            hostname: Zx,
            isHostDenied: !1
          };
        if (!(null === (gx = px.payloadHostDenyList) || void 0 === gx ? void 0 : gx.length) || !(null == Zx ? void 0 : Zx.trim().length)) return Px;
        for (const Ux of px.payloadHostDenyList)
          if (Zx.endsWith(Ux)) return {
            hostname: Zx,
            isHostDenied: !0
          };
        return Px
      }

      function MP(xx) {
        var px;
        const gx = null == xP || null === (px = xP.location) || void 0 === px ? void 0 : px.href;
        return aP(gx) ? void 0 : function(xx, px) {
          var gx;
          const Zx = null == xx || null === (gx = xx.config) || void 0 === gx ? void 0 : gx.get_current_url;
          if (!kP(Zx)) return px;
          try {
            const xx = Zx(px);
            return wP(xx) && xx ? xx : px
          } catch (xx) {
            return XP.error("Error in get_current_url, falling back to window.location.href", xx), px
          }
        }(xx, gx)
      }
      const GP = "$stored_person_properties",
        SP = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        uP = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        iP = [16, 15, 14, 13],
        rP = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        mP = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        EP = /[0-9A-Za-z_]/;

      function jP(xx) {
        let px = 0,
          gx = !1;
        for (let Zx = xx.length - 1; Zx >= 0; Zx--) {
          let Px = xx.charCodeAt(Zx) - 48;
          gx && (Px *= 2, Px > 9 && (Px -= 9)), px += Px, gx = !gx
        }
        return px % 10 == 0
      }
      const RP = 1e6;

      function AP(xx) {
        var px;
        return Math.min(RP, null !== (px = xx.payloadSizeLimitBytes) && void 0 !== px ? px : RP)
      }
      const xU = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: xx => xx,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: RP,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        pU = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        gU = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        ZU = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        PU = xx => {
          lP(xx) || DP(Object.keys(xx), (px => {
            (xx => {
              const px = xx.toLowerCase();
              return pU.includes(px) || ZU.some((xx => px.includes(xx)))
            })(px) && (xx[px] = "redacted")
          }))
        },
        UU = ["/s/", "/e/", "/i/"];

      function bU(xx, px, gx, Zx) {
        if (lP(xx)) return xx;
        let Px = (null == px ? void 0 : px["content-length"]) || function(xx) {
          return new Blob([xx]).size
        }(xx);
        return wP(Px) && (Px = parseInt(Px)), Px > gx ? `[SessionRecording] ${Zx} body too large to record (${Px} bytes)` : xx
      }

      function FU(xx, px) {
        if (lP(xx)) return xx;
        let gx = xx;
        return function(xx) {
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (lP(xx)) return !1;
          if (wP(xx)) {
            if (xx = xx.trim(), px ? SP.test((xx || "").replace(/[- ]/g, "")) : function(xx) {
                let px;
                for (uP.lastIndex = 0; px = uP.exec(xx);) {
                  const xx = px[2];
                  if (!xx) continue;
                  const gx = xx.replace(/[- ]/g, "");
                  for (let px = 0; gx.length > px; px++)
                    for (const xx of iP) {
                      const Zx = px + xx;
                      if (gx.length >= Zx) {
                        const xx = gx.slice(px, Zx);
                        if (SP.test(xx) && jP(xx)) return !0
                      }
                    }
                }
                return !1
              }(xx)) return !1;
            if (px ? rP.test(xx) : function(xx) {
                let px;
                for (mP.lastIndex = 0; px = mP.exec(xx);) {
                  const xx = px[1],
                    gx = px[3];
                  if (!(xx && gx && EP.test(xx) && EP.test(gx))) return !0
                }
                return !1
              }(xx)) return !1
          }
          return !0
        }(gx, !1) || (gx = "[SessionRecording] " + px + " body redacted"), DP(gU, (xx => {
          (null == gx ? void 0 : gx.length) && -1 !== (null == gx ? void 0 : gx.indexOf(xx)) && (gx = "[SessionRecording] " + px + " body redacted as might contain: " + xx)
        })), gx
      }
      const fU = new WeakSet,
        zU = yP("[Recorder]"),
        kU = xx => "navigation" === xx.entryType,
        sU = xx => "resource" === xx.entryType,
        aU = () => {};

      function wU(xx, px) {
        var gx;
        return kU(px) && "complete" === (null === (gx = xx.document) || void 0 === gx ? void 0 : gx.readyState) && px.loadEventEnd > 0
      }

      function NU(xx, px) {
        return px.recordInitialRequests ? xx.performance.getEntries().filter((gx => wU(xx, gx) || sU(gx) && px.initiatorTypes.includes(gx.initiatorType))) : px.performanceEntryTypeToObserve.includes("navigation") ? function(xx) {
          var px;
          return "complete" !== (null === (px = xx.document) || void 0 === px ? void 0 : px.readyState) ? [] : xx.performance.getEntriesByType("navigation").filter((px => wU(xx, px)))
        }(xx) : []
      }

      function lU(xx, px) {
        return !!px && (cP(px) || px[xx])
      }

      function IU(xx) {
        if ("undefined" == typeof Request) return !1;
        if (xx instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(xx)
        } catch (xx) {
          return !1
        }
      }
      const cU = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function vU(xx) {
        let {
          type: px,
          recordBody: gx,
          headers: Zx,
          url: Px
        } = xx;

        function Ux(xx) {
          const px = Object.keys(Zx).find((xx => "content-type" === xx.toLowerCase())),
            gx = px && Zx[px];
          return xx.some((xx => null == gx ? void 0 : gx.toLowerCase().includes(xx)))
        }
        if (!gx) return !1;
        if (function xx(px) {
            try {
              return "string" == typeof px ? px.startsWith("blob:") : px instanceof URL ? "blob:" === px.protocol : !!IU(px) && xx(px.url)
            } catch (xx) {
              return !1
            }
          }(Px)) return !1;
        if (Ux(cU)) return !1;
        if (cP(gx)) return !0;
        if (zP(gx)) return Ux(gx);
        const bx = gx[px];
        return cP(bx) ? bx : Ux(bx)
      }

      function dU(xx, px, gx, Zx, Px) {
        return YU.apply(this, arguments)
      }

      function YU() {
        return YU = Ux((function*(xx, px, gx, Zx, Px) {
          let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Ux > 10) return zU.warn("Failed to get performance entry for request", {
            url: gx,
            initiatorType: px
          }), null;
          const bx = function(xx, px) {
            for (let gx = xx.length - 1; gx >= 0; gx -= 1)
              if (px(xx[gx])) return xx[gx]
          }(xx.performance.getEntriesByName(gx), (xx => sU(xx) && xx.initiatorType === px && (aP(Zx) || xx.startTime >= Zx) && (aP(Px) || Px >= xx.startTime)));
          return bx || (yield new Promise((xx => setTimeout(xx, 50 * Ux))), dU(xx, px, gx, Zx, Px, Ux + 1))
        })), YU.apply(this, arguments)
      }

      function qU(xx) {
        let {
          body: px,
          options: gx,
          url: Zx
        } = xx;
        if (lP(px)) return null;
        const {
          hostname: Px,
          isHostDenied: Ux
        } = VP(Zx, gx);
        if (Ux) return Px + " is in deny list";
        if (wP(px)) return px;
        if ((xx => "u" > typeof Document && xx instanceof Document)(px)) return px.textContent;
        if (vP(px)) return function(xx) {
          let px, gx, Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Px = [];
          return DP(xx, (function(xx, Zx) {
            aP(xx) || aP(Zx) || "undefined" === Zx || (px = encodeURIComponent((xx => xx instanceof File)(xx) ? xx.name : xx.toString()), gx = encodeURIComponent(Zx), Px[Px.length] = gx + "=" + px)
          })), Px.join(Zx)
        }(px);
        if (sP(px)) try {
          return JSON.stringify(px)
        } catch (px) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(px)
      }

      function hU(xx, px) {
        let {
          entry: gx,
          method: Px,
          status: Ux,
          networkRequest: bx,
          isInitial: Fx,
          start: fx,
          end: zx,
          url: kx,
          initiatorType: sx
        } = px;
        fx = gx ? gx.startTime : fx, zx = gx ? gx.responseEnd : zx;
        const ax = Math.floor(Date.now() - xx.performance.now()),
          wx = Math.floor(ax + (fx || 0)),
          Nx = [Zx(Zx({}, gx ? JSON.parse(JSON.stringify(gx.toJSON())) : {
            name: kx
          }), {}, {
            startTime: aP(fx) ? void 0 : Math.round(fx),
            endTime: aP(zx) ? void 0 : Math.round(zx),
            timeOrigin: ax,
            timestamp: wx,
            method: Px,
            initiatorType: sx || (gx ? gx.initiatorType : void 0),
            status: Ux,
            requestHeaders: bx.requestHeaders,
            requestBody: bx.requestBody,
            responseHeaders: bx.responseHeaders,
            responseBody: bx.responseBody,
            isInitial: Fx
          })];
        if ((xx => !NP(xx) && ("navigation" === xx.entryType || "resource" === xx.entryType))(gx))
          for (const Zx of gx.serverTiming || []) Nx.push({
            timeOrigin: ax,
            timestamp: wx,
            startTime: Math.round(gx.startTime),
            name: Zx.name,
            duration: Zx.duration,
            entryType: "serverTiming"
          });
        return Nx
      }
      const nU = ["video/", "audio/"];

      function oU(xx) {
        return sP(xx) && kP(xx.getReader) && kP(xx.tee)
      }
      const LU = "[SessionReplay] Timeout while trying to read body",
        TU = "[SessionReplay] Failed to read body";

      function CU(xx) {
        return `${TU}: ${xx}`
      }

      function HU(xx) {
        return `[SessionReplay] Body too large to record (> ${xx} bytes)`
      }

      function BU(xx, px) {
        if (!px.streamNetworkBody) return function(xx) {
          return new Promise((px => {
            const gx = setTimeout((() => px(LU)), 500);
            try {
              xx.clone().text().then((xx => px(xx)), (xx => px(CU(xx)))).finally((() => clearTimeout(gx)))
            } catch (xx) {
              clearTimeout(gx), px(TU)
            }
          }))
        }(xx);
        const gx = AP(px);
        return function(xx, px) {
          try {
            var gx, Zx;
            const Px = null === (gx = xx.headers) || void 0 === gx || null === (Zx = gx.get) || void 0 === Zx ? void 0 : Zx.call(gx, "content-length");
            if (!Px) return !1;
            const Ux = parseInt(Px, 10);
            return Number.isFinite(Ux) && Ux > px
          } catch (xx) {
            return !1
          }
        }(xx, gx) ? Promise.resolve(HU(gx)) : function(xx, px) {
          return new Promise((gx => {
            let Zx, Px = !1;

            function Ux() {
              try {
                null == Zx || Zx.cancel().catch((() => {}))
              } catch (xx) {}
            }

            function bx(xx) {
              Px || (Px = !0, clearTimeout(Fx), Ux(), gx(xx))
            }
            const Fx = setTimeout((() => bx(LU)), 500);
            let fx;
            try {
              fx = xx.clone()
            } catch (xx) {
              return void bx(TU)
            }
            const zx = fx.body;
            if (!oU(zx) || "undefined" == typeof TextDecoder) {
              try {
                fx.text().then((xx => bx(xx)), (xx => bx(CU(xx))))
              } catch (xx) {
                bx(TU)
              }
              return
            }
            try {
              Zx = zx.getReader()
            } catch (xx) {
              return void bx(TU)
            }
            const kx = [];
            let sx = 0;
            ! function xx() {
              Zx.read().then((gx => {
                let {
                  done: Zx,
                  value: Fx
                } = gx;
                if (Px) Ux();
                else if (Zx) bx((new TextDecoder).decode(function(xx, px) {
                  const gx = new Uint8Array(px);
                  let Zx = 0;
                  for (const Px of xx) gx.set(Px, Zx), Zx += Px.byteLength;
                  return gx
                }(kx, sx)));
                else {
                  if (Fx) {
                    if (sx + Fx.byteLength > px) return void bx(HU(px));
                    sx += Fx.byteLength, kx.push(Fx)
                  }
                  xx()
                }
              }), (xx => bx(CU(xx))))
            }()
          }))
        }(xx, gx)
      }

      function eU(xx) {
        return XU.apply(this, arguments)
      }

      function XU() {
        return (XU = Ux((function*(xx) {
          let {
            r: px,
            options: gx,
            url: Zx
          } = xx;
          const {
            hostname: Px,
            isHostDenied: Ux
          } = VP(Zx, gx);
          return Ux ? Promise.resolve(Px + " is in deny list") : BU(px, gx)
        }))).apply(this, arguments)
      }

      function yU(xx) {
        return DU.apply(this, arguments)
      }

      function DU() {
        return (DU = Ux((function*(xx) {
          let {
            r: px,
            options: gx,
            url: Zx
          } = xx;
          const Px = function(xx) {
            let {
              r: px,
              options: gx,
              url: Zx
            } = xx;
            var Px;
            if ("chunked" === px.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Ux = null === (Px = px.headers.get("Content-Type")) || void 0 === Px ? void 0 : Px.toLowerCase(),
              bx = nU.some((xx => null == Ux ? void 0 : Ux.startsWith(xx)));
            if (Ux && bx) return `Content-Type ${Ux} is not supported`;
            const {
              hostname: Fx,
              isHostDenied: fx
            } = VP(Zx, gx);
            return fx ? Fx + " is in deny list" : null
          }({
            r: px,
            options: gx,
            url: Zx
          });
          return NP(Px) ? BU(px, gx) : Promise.resolve(Px)
        }))).apply(this, arguments)
      }
      let JU = null;

      function QU(xx, px, gx) {
        if (!("performance" in px)) return () => {};
        if (JU) return zU.warn("Network observer already initialised, doing nothing"), () => {};
        const Px = gx ? Object.assign({}, xU, gx) : xU;
        let bx = !0,
          Fx = !1;
        const fx = px => {
            if (!bx) return;
            const gx = [];
            let Ux = !1;
            px.requests.forEach((xx => {
              const px = "serverTiming" === xx.entryType;
              if (px && Ux) return;
              let Zx;
              try {
                Zx = Px.maskRequestFn(xx)
              } catch (xx) {
                return Fx || (Fx = !0, zU.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(px || (Ux = !0))
              }
              px || (Ux = !Zx || (xx => !!xx && fU.has(xx))(Zx)), Zx && gx.push(Zx)
            })), gx.length > 0 && xx(Zx(Zx({}, px), {}, {
              requests: gx
            }))
          },
          zx = function(xx, px, gx) {
            try {
              xx({
                requests: NU(px, gx).flatMap((xx => hU(px, {
                  entry: xx,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (xx) {
              zU.error("Failed to capture initial performance entries for network capture", xx)
            }
            const Zx = px.PerformanceObserver,
              Px = null == Zx ? void 0 : Zx.supportedEntryTypes;
            if (!Zx || !zP(Px)) return;
            const Ux = Px.filter((xx => gx.performanceEntryTypeToObserve.includes(xx)));
            if (!Ux.length) return;
            const bx = new Zx((Zx => {
              xx({
                requests: Zx.getEntries().filter((xx => kU(xx) || sU(xx) && gx.initiatorTypes.includes(xx.initiatorType) && (xx => !gx.recordBody && !gx.recordHeaders || "xmlhttprequest" !== xx.initiatorType && "fetch" !== xx.initiatorType)(xx))).flatMap((xx => hU(px, {
                  entry: xx,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return bx.observe({
              entryTypes: Ux
            }), () => {
              bx.disconnect()
            }
          }(fx, px, Px),
          kx = Px.recordHeaders || Px.recordBody;
        if (!zx && !kx) return bx = !1, aU;
        let sx = () => {},
          ax = () => {};
        return kx && (sx = function(xx, px, gx) {
          if (!gx.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Zx = lU("request", gx.recordHeaders),
            Px = lU("response", gx.recordHeaders),
            Ux = OP(px.XMLHttpRequest.prototype, "open", (Ux => function(bx, Fx) {
              let fx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                zx = arguments.length > 3 ? arguments[3] : void 0,
                kx = arguments.length > 4 ? arguments[4] : void 0;
              const sx = this;
              try {
                const Ux = new Request(Fx),
                  fx = {};
                let zx, kx;
                const ax = {},
                  wx = sx.setRequestHeader.bind(sx);
                sx.setRequestHeader = (xx, px) => (ax[xx] = px, wx(xx, px)), Zx && (fx.requestHeaders = ax);
                const Nx = sx.send.bind(sx);
                sx.send = xx => (vU({
                  type: "request",
                  headers: ax,
                  url: Fx,
                  recordBody: gx.recordBody
                }) && (fx.requestBody = qU({
                  body: xx,
                  options: gx,
                  url: Fx
                })), zx = px.performance.now(), Nx(xx));
                const lx = () => {
                    sx.removeEventListener("readystatechange", Ix), sx.removeEventListener("error", lx), sx.removeEventListener("abort", lx), sx.removeEventListener("timeout", lx)
                  },
                  Ix = () => {
                    if (sx.readyState !== sx.DONE) return;
                    lx(), kx = px.performance.now();
                    const Zx = {};
                    sx.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((xx => {
                      const px = xx.split(": "),
                        gx = px.shift(),
                        Px = px.join(": ");
                      gx && (Zx[gx] = Px)
                    })), Px && (fx.responseHeaders = Zx), vU({
                      type: "response",
                      headers: Zx,
                      url: Fx,
                      recordBody: gx.recordBody
                    }) && (fx.responseBody = qU({
                      body: sx.response,
                      options: gx,
                      url: Fx
                    })), dU(px, "xmlhttprequest", Ux.url, zx, kx).then((gx => {
                      xx({
                        requests: hU(px, {
                          entry: gx,
                          method: bx,
                          status: null == sx ? void 0 : sx.status,
                          networkRequest: fx,
                          start: zx,
                          end: kx,
                          url: Fx.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                sx.addEventListener("readystatechange", Ix), sx.addEventListener("error", lx), sx.addEventListener("abort", lx), sx.addEventListener("timeout", lx)
              } catch (xx) {
                zU.error("Failed to instrument XHR for network capture", xx)
              }
              Ux.call(sx, bx, Fx.toString(), fx, zx, kx)
            }));
          return () => {
            Ux()
          }
        }(fx, px, Px), ax = !0 === Px.captureFetchSynchronously ? function(xx, px, gx) {
          if (!gx.initiatorTypes.includes("fetch")) return () => {};
          const Zx = lU("request", gx.recordHeaders),
            Px = lU("response", gx.recordHeaders),
            bx = OP(px, "fetch", (bx => function(Fx, fx) {
              let zx;
              try {
                zx = new Request(Fx, fx)
              } catch (xx) {
                zU.error("Failed to instrument fetch for network capture", xx);
                try {
                  return Promise.resolve(bx(Fx, fx))
                } catch (xx) {
                  return new Promise(((gx, Zx) => Zx(xx)))
                }
              }
              const kx = {};
              let sx, ax;
              const wx = Ux((function*() {
                  try {
                    const xx = {};
                    zx.headers.forEach(((px, gx) => {
                      xx[gx] = px
                    })), Zx && (kx.requestHeaders = xx), !oU(null == fx ? void 0 : fx.body) && vU({
                      type: "request",
                      headers: xx,
                      url: Fx,
                      recordBody: gx.recordBody
                    }) && (kx.requestBody = yield eU({
                      r: zx,
                      options: gx,
                      url: Fx
                    }))
                  } catch (xx) {
                    zU.error("Failed to record fetch request for network capture", xx)
                  }
                }))(),
                Nx = (lx = Ux((function*(xx) {
                  try {
                    const px = {};
                    xx.headers.forEach(((xx, gx) => {
                      px[gx] = xx
                    })), Px && (kx.responseHeaders = px), vU({
                      type: "response",
                      headers: px,
                      url: Fx,
                      recordBody: gx.recordBody
                    }) && (kx.responseBody = yield yU({
                      r: xx,
                      options: gx,
                      url: Fx
                    }))
                  } catch (xx) {
                    zU.error("Failed to record fetch response for network capture", xx)
                  }
                })), function(xx) {
                  return lx.apply(this, arguments)
                });
              var lx;
              try {
                sx = px.performance.now()
              } catch (xx) {}
              let Ix;
              try {
                Ix = IU(Fx) ? bx(zx) : bx(Fx, fx)
              } catch (xx) {
                Ix = new Promise(((gx, Zx) => Zx(xx)))
              }
              const cx = Promise.resolve(Ix).then((xx => {
                try {
                  ax = px.performance.now()
                } catch (xx) {}
                return {
                  status: "fulfilled",
                  response: xx
                }
              }), (xx => ({
                status: "rejected",
                error: xx
              })));
              return Ux((function*() {
                let gx;
                try {
                  yield wx;
                  const xx = yield cx;
                  if ("rejected" === xx.status) throw xx.error;
                  return gx = xx.response, yield Nx(gx), gx
                } finally {
                  (Zx = gx, dU(px, "fetch", zx.url, sx, ax).then((gx => {
                    xx({
                      requests: hU(px, {
                        entry: gx,
                        method: zx.method,
                        status: null == Zx ? void 0 : Zx.status,
                        networkRequest: kx,
                        start: sx,
                        end: ax,
                        url: zx.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Zx
              }))()
            }));
          return () => {
            bx()
          }
        }(fx, px, Px) : function(xx, px, gx) {
          if (!gx.initiatorTypes.includes("fetch")) return () => {};
          const Zx = lU("request", gx.recordHeaders),
            Px = lU("response", gx.recordHeaders),
            bx = OP(px, "fetch", (bx => function() {
              var Fx = Ux((function*(Ux, Fx) {
                let fx, zx;
                try {
                  fx = new Request(Ux, Fx)
                } catch (xx) {
                  return zU.error("Failed to instrument fetch for network capture", xx), bx(Ux, Fx)
                }
                const kx = {};
                let sx, ax;
                try {
                  try {
                    const xx = {};
                    fx.headers.forEach(((px, gx) => {
                      xx[gx] = px
                    })), Zx && (kx.requestHeaders = xx), !oU(null == Fx ? void 0 : Fx.body) && vU({
                      type: "request",
                      headers: xx,
                      url: Ux,
                      recordBody: gx.recordBody
                    }) && (kx.requestBody = yield eU({
                      r: fx,
                      options: gx,
                      url: Ux
                    }))
                  } catch (xx) {
                    zU.error("Failed to record fetch request for network capture", xx)
                  }
                  sx = px.performance.now(), zx = IU(Ux) ? yield bx(fx): yield bx(Ux, Fx), ax = px.performance.now();
                  try {
                    const xx = {};
                    zx.headers.forEach(((px, gx) => {
                      xx[gx] = px
                    })), Px && (kx.responseHeaders = xx), vU({
                      type: "response",
                      headers: xx,
                      url: Ux,
                      recordBody: gx.recordBody
                    }) && (kx.responseBody = yield yU({
                      r: zx,
                      options: gx,
                      url: Ux
                    }))
                  } catch (xx) {
                    zU.error("Failed to record fetch response for network capture", xx)
                  }
                  return zx
                } finally {
                  dU(px, "fetch", fx.url, sx, ax).then((gx => {
                    xx({
                      requests: hU(px, {
                        entry: gx,
                        method: fx.method,
                        status: null == zx ? void 0 : zx.status,
                        networkRequest: kx,
                        start: sx,
                        end: ax,
                        url: fx.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(xx, px) {
                return Fx.apply(this, arguments)
              }
            }()));
          return () => {
            bx()
          }
        }(fx, px, Px)), JU = () => {
          bx = !1, null == zx || zx(), sx(), ax(), JU = null
        }, JU
      }
      const KU = "$replay_override_sampling",
        WU = "$replay_override_linked_flag",
        tU = "$replay_override_url_trigger",
        OU = "$replay_override_event_trigger",
        VU = "$session_is_sampled",
        MU = "$session_recording_url_trigger_activated_session",
        GU = "$session_recording_event_trigger_activated_session",
        SU = "$posthog_sr_group_event_trigger_",
        uU = "$posthog_sr_group_url_trigger_",
        iU = "$sess_rec_flush_size",
        rU = "$sdk_debug_replay_event_trigger_status",
        mU = "$sdk_debug_replay_linked_flag_trigger_status",
        EU = "$sdk_debug_replay_matched_recording_trigger_groups",
        jU = "$sdk_debug_replay_pending_trigger_conditions",
        RU = "$sdk_debug_replay_remote_trigger_matching_config",
        AU = "$sdk_debug_replay_trigger_groups_count",
        xb = "$sdk_debug_replay_url_trigger_status",
        pb = "$sdk_debug_rrweb_attached",
        gb = "$sdk_debug_rrweb_start_attempted",
        Zb = "$session_recording_start_reason",
        Pb = "disabled",
        Ub = "sampled",
        bb = "active",
        Fb = "buffering",
        fb = "paused",
        zb = "rrweb_error",
        kb = "trigger_activated",
        sb = "trigger_pending",
        ab = "trigger_disabled";

      function wb(xx, px, gx, Zx, Px, Ux) {
        return 0 === px ? ab : (null == xx ? void 0 : xx.get_property(gx ? Zx + gx : Px)) === Ux ? kb : sb
      }

      function Nb(xx, px, gx) {
        return px.some((px => {
          var Zx;
          return "regex" === px.matching && (null !== (Zx = null == gx ? void 0 : gx.get(px.url)) && void 0 !== Zx ? Zx : new RegExp(px.url)).test(xx)
        }))
      }

      function lb(xx) {
        return xx.includes("trigger_activated") ? kb : xx.includes("trigger_pending") ? sb : ab
      }

      function Ib(xx) {
        const px = new Set(xx);
        switch (px.delete(ab), px.size) {
          case 0:
            return ab;
          case 1:
            return Array.from(px)[0];
          default:
            return sb
        }
      }
      var cb = class {
          constructor(xx) {
            this.q = xx
          }
          triggerStatus(xx) {
            return lb(this.q.map((px => px.triggerStatus(xx))))
          }
          triggerStatusNoSideEffects(xx) {
            return lb(this.q.map((px => px.triggerStatusNoSideEffects(xx))))
          }
          stop() {
            this.q.forEach((xx => xx.stop()))
          }
        },
        vb = class {
          constructor(xx) {
            this.q = xx
          }
          triggerStatus(xx) {
            return Ib(this.q.map((px => px.triggerStatus(xx))))
          }
          triggerStatusNoSideEffects(xx) {
            return Ib(this.q.map((px => px.triggerStatusNoSideEffects(xx))))
          }
          stop() {
            this.q.forEach((xx => xx.stop()))
          }
        },
        db = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return kb
          }
          stop() {}
        };
      const Yb = xx => "sessionRecording" in xx;
      var qb = class {
          constructor(xx, px) {
            this._instance = xx, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = px
          }
          onConfig(xx) {
            var px, gx;
            this.j = (Yb(xx) ? sP(xx.sessionRecording) ? null === (px = xx.sessionRecording) || void 0 === px ? void 0 : px.urlTriggers : [] : null == xx ? void 0 : xx.urlTriggers) || [], this.B = (Yb(xx) ? sP(xx.sessionRecording) ? null === (gx = xx.sessionRecording) || void 0 === gx ? void 0 : gx.urlBlocklist : [] : null == xx ? void 0 : xx.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const xx of this.j)
              if ("regex" === xx.matching && !this.H.has(xx.url)) try {
                this.H.set(xx.url, new RegExp(xx.url))
              } catch (px) {
                XP.error("Invalid URL trigger regex pattern:", xx.url, px)
              }
            for (const xx of this.B)
              if ("regex" === xx.matching && !this.U.has(xx.url)) try {
                this.U.set(xx.url, new RegExp(xx.url))
              } catch (px) {
                XP.error("Invalid URL blocklist regex pattern:", xx.url, px)
              }
          }
          onRemoteConfig(xx) {
            this.onConfig(xx)
          }
          Z(xx) {
            return wb(this._instance, this.j.length, this.V, uU, MU, xx)
          }
          triggerStatus(xx) {
            const px = this.triggerStatusNoSideEffects(xx);
            return this._instance.register_for_session({
              [xb]: px
            }), px
          }
          triggerStatusNoSideEffects(xx) {
            return this.Z(xx)
          }
          isCurrentUrlBlocked() {
            const xx = MP(this._instance);
            if (!xx) return !1;
            try {
              return Nb(xx, this.B, this.U)
            } catch (xx) {
              return !0
            }
          }
          checkUrlBlocklist(xx, px) {
            const gx = MP(this._instance);
            if (!gx) return;
            if (gx === this.W) return;
            this.W = gx;
            const Zx = this.urlBlocked,
              Px = Nb(gx, this.B, this.U);
            Zx && Px || (Px && !Zx ? xx() : !Px && Zx && px())
          }
          checkUrlTriggerConditions(xx, px, gx, Zx) {
            const Px = MP(this._instance);
            if (!Px) return;
            if (Px === this.W) return;
            this.W = Px;
            const Ux = this.urlBlocked,
              bx = Nb(Px, this.B, this.U);
            bx && !Ux ? xx() : !bx && Ux && px();
            const Fx = this.Z(Zx) === kb,
              fx = Nb(Px, this.j, this.H);
            !Fx && fx && gx("url", Px)
          }
          stop() {
            this.W = ""
          }
        },
        hb = class {
          constructor(xx) {
            this._instance = xx, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const xx = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [mU]: xx
            }), xx
          }
          triggerStatusNoSideEffects() {
            let xx = sb;
            return lP(this.linkedFlag) && (xx = ab), this.linkedFlagSeen && (xx = kb), xx
          }
          onConfig(xx, px) {
            var gx;
            if (this.linkedFlag = (Yb(xx) ? sP(xx.sessionRecording) ? null === (gx = xx.sessionRecording) || void 0 === gx ? void 0 : gx.linkedFlag : null : null == xx ? void 0 : xx.linkedFlag) || null, !lP(this.linkedFlag) && !this.linkedFlagSeen) {
              const xx = wP(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                gx = wP(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Zx, Px) => {
                let Ux = !1;
                if (sP(Px) && xx in Px) {
                  const px = Px[xx];
                  Ux = cP(px) ? !0 === px : gx ? px === gx : !!px
                }
                const bx = Ux && !this.linkedFlagSeen;
                this.linkedFlagSeen = Ux, bx && px(xx, gx)
              }))
            }
          }
          onRemoteConfig(xx, px) {
            this.onConfig(xx, px)
          }
          stop() {
            this.J()
          }
        },
        nb = class {
          constructor(xx, px) {
            this._instance = xx, this.K = [], this.V = px
          }
          onConfig(xx) {
            var px;
            this.K = (Yb(xx) ? sP(xx.sessionRecording) ? null === (px = xx.sessionRecording) || void 0 === px ? void 0 : px.eventTriggers : [] : null == xx ? void 0 : xx.eventTriggers) || []
          }
          onRemoteConfig(xx) {
            this.onConfig(xx)
          }
          X(xx) {
            return wb(this._instance, this.K.length, this.V, SU, GU, xx)
          }
          triggerStatus(xx) {
            const px = this.triggerStatusNoSideEffects(xx);
            return this._instance.register_for_session({
              [rU]: px
            }), px
          }
          triggerStatusNoSideEffects(xx) {
            return this.X(xx)
          }
          checkEventTriggerConditions(xx, px, gx) {
            if (0 === this.K.length) return;
            const Zx = this.X(gx) === kb,
              Px = this.K.includes(xx);
            !Zx && Px && px("event", xx)
          }
          stop() {}
        },
        ob = class {
          constructor(xx, px, gx) {
            if (this._instance = xx, this.group = px, this.Y = new qb(xx, px.id), this.tt = new nb(xx, px.id), this.et = new hb(xx), px.conditions.events && px.conditions.events.length > 0 || px.conditions.urls && px.conditions.urls.length > 0 || px.conditions.flag) {
              const xx = (px.conditions.events || []).map((xx => xx.name)),
                Zx = {
                  urlTriggers: px.conditions.urls || [],
                  eventTriggers: xx,
                  linkedFlag: px.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Zx), this.tt.onConfig(Zx), this.et.onConfig(Zx, gx);
              const Px = [this.tt, this.Y, this.et];
              this.nt = "any" === px.conditions.matchType ? new cb(Px) : new vb(Px)
            } else this.nt = new db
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
                status: px
              } = xx;
              return px === sb
            })).map((xx => {
              let {
                label: px
              } = xx;
              return px
            }))
          }
          checkEventTriggerConditions(xx, px, gx) {
            this.tt.checkEventTriggerConditions(xx, px, gx)
          }
          checkUrlTriggerConditions(xx, px, gx, Zx) {
            this.Y.checkUrlTriggerConditions(xx, px, gx, Zx)
          }
          activateTrigger(xx, px) {
            var gx;
            const Zx = "url" === xx ? uU + this.group.id : SU + this.group.id;
            null === (gx = this._instance.persistence) || void 0 === gx || gx.register({
              [Zx]: px
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Lb(xx) {
        if (xx.rrwebError) return zb;
        if (!xx.receivedFlags) return Fb;
        if (!xx.isRecordingEnabled) return Pb;
        if (xx.urlTriggerMatching.urlBlocked) return fb;
        const px = !0 === xx.isSampled,
          gx = new cb([xx.eventTriggerMatching, xx.urlTriggerMatching, xx.linkedFlagMatching]).triggerStatus(xx.sessionId);
        return px ? Ub : "trigger_activated" === gx ? bb : "trigger_pending" === gx ? Fb : !1 === xx.isSampled ? Pb : bb
      }

      function Tb(xx) {
        if (xx.rrwebError) return zb;
        if (!xx.receivedFlags) return Fb;
        if (!xx.isRecordingEnabled) return Pb;
        if (xx.urlTriggerMatching.urlBlocked) return fb;
        const px = new vb([xx.eventTriggerMatching, xx.urlTriggerMatching, xx.linkedFlagMatching]).triggerStatus(xx.sessionId),
          gx = px !== ab,
          Zx = cP(xx.isSampled);
        return gx && "trigger_pending" === px ? Fb : gx && "trigger_disabled" === px || Zx && !xx.isSampled ? Pb : !0 === xx.isSampled ? Ub : bb
      }

      function Cb() {
        const xx = [];
        return function(px, gx) {
          if (sP(gx) || zP(gx)) {
            for (; xx.length > 0 && xx[xx.length - 1] !== this;) xx.pop();
            return xx.includes(gx) ? "[Circular]" : (xx.push(gx), gx)
          }
          return gx
        }
      }

      function Hb(xx) {
        try {
          const px = JSON.stringify(xx, Cb());
          return px ? new Blob([px]).size : 0
        } catch (xx) {
          return -1
        }
      }

      function Bb(xx) {
        if (NP(xx)) return 4;
        if (aP(xx)) return 0;
        switch (typeof xx) {
          case "string":
            return xx.length + 2;
          case "number":
            return String(xx).length;
          case "boolean":
            return xx ? 4 : 5;
          case "object": {
            if (zP(xx)) {
              let px = 2;
              for (let gx = 0; xx.length > gx; gx++) {
                gx > 0 && (px += 1);
                const Zx = xx[gx];
                px += aP(Zx) || NP(Zx) ? 4 : Bb(Zx)
              }
              return px
            }
            const px = xx;
            let gx = 2,
              Zx = !0;
            for (const xx in px) {
              if (!{}.hasOwnProperty.call(px, xx)) continue;
              const Px = px[xx];
              aP(Px) || (Zx || (gx += 1), Zx = !1, gx += xx.length + 3 + Bb(Px))
            }
            return gx
          }
          default:
            return 0
        }
      }

      function eb(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (xx.size >= px && xx.data.length > 1) {
          const px = Math.floor(xx.data.length / 2),
            gx = xx.sizes.slice(0, px),
            Zx = xx.sizes.slice(px);
          return [eb({
            size: gx.reduce(((xx, px) => xx + px), 0),
            data: xx.data.slice(0, px),
            sizes: gx,
            sessionId: xx.sessionId,
            windowId: xx.windowId
          }), eb({
            size: Zx.reduce(((xx, px) => xx + px), 0),
            data: xx.data.slice(px),
            sizes: Zx,
            sessionId: xx.sessionId,
            windowId: xx.windowId
          })].flatMap((xx => xx))
        }
        return [xx]
      }
      var Xb = Uint8Array,
        yb = Uint16Array,
        Db = Uint32Array,
        Jb = new Xb([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Qb = new Xb([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Kb = new Xb([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Wb = function(xx, px) {
          for (var gx = new yb(31), Zx = 0; 31 > Zx; ++Zx) gx[Zx] = px += 1 << xx[Zx - 1];
          var Px = new Db(gx[30]);
          for (Zx = 1; 30 > Zx; ++Zx)
            for (var Ux = gx[Zx]; gx[Zx + 1] > Ux; ++Ux) Px[Ux] = Ux - gx[Zx] << 5 | Zx;
          return [gx, Px]
        },
        tb = Wb(Jb, 2),
        Ob = tb[1];
      tb[0][28] = 258, Ob[258] = 28;
      for (var Vb = Wb(Qb, 0)[1], Mb = new yb(32768), Gb = 0; 32768 > Gb; ++Gb) {
        var Sb = (43690 & Gb) >>> 1 | (21845 & Gb) << 1;
        Mb[Gb] = ((65280 & (Sb = (61680 & (Sb = (52428 & Sb) >>> 2 | (13107 & Sb) << 2)) >>> 4 | (3855 & Sb) << 4)) >>> 8 | (255 & Sb) << 8) >>> 1
      }
      var ub = function(xx, px, gx) {
          for (var Zx = xx.length, Px = 0, Ux = new yb(px); Zx > Px; ++Px) ++Ux[xx[Px] - 1];
          var bx, Fx = new yb(px);
          for (Px = 0; px > Px; ++Px) Fx[Px] = Fx[Px - 1] + Ux[Px - 1] << 1;
          if (gx) {
            bx = new yb(1 << px);
            var fx = 15 - px;
            for (Px = 0; Zx > Px; ++Px)
              if (xx[Px])
                for (var zx = Px << 4 | xx[Px], kx = px - xx[Px], sx = Fx[xx[Px] - 1]++ << kx, ax = sx | (1 << kx) - 1; ax >= sx; ++sx) bx[Mb[sx] >>> fx] = zx
          } else
            for (bx = new yb(Zx), Px = 0; Zx > Px; ++Px) bx[Px] = Mb[Fx[xx[Px] - 1]++] >>> 15 - xx[Px];
          return bx
        },
        ib = new Xb(288);
      for (Gb = 0; 144 > Gb; ++Gb) ib[Gb] = 8;
      for (Gb = 144; 256 > Gb; ++Gb) ib[Gb] = 9;
      for (Gb = 256; 280 > Gb; ++Gb) ib[Gb] = 7;
      for (Gb = 280; 288 > Gb; ++Gb) ib[Gb] = 8;
      var rb = new Xb(32);
      for (Gb = 0; 32 > Gb; ++Gb) rb[Gb] = 5;
      var mb = ub(ib, 9, 0),
        Eb = ub(rb, 5, 0),
        jb = function(xx) {
          return (xx / 8 | 0) + (7 & xx && 1)
        },
        Rb = function(xx, px, gx) {
          (null == px || 0 > px) && (px = 0), (null == gx || gx > xx.length) && (gx = xx.length);
          var Zx = new(xx instanceof yb ? yb : xx instanceof Db ? Db : Xb)(gx - px);
          return Zx.set(xx.subarray(px, gx)), Zx
        },
        Ab = function(xx, px, gx) {
          var Zx = px / 8 | 0;
          xx[Zx] |= gx <<= 7 & px, xx[Zx + 1] |= gx >>> 8
        },
        xF = function(xx, px, gx) {
          var Zx = px / 8 | 0;
          xx[Zx] |= gx <<= 7 & px, xx[Zx + 1] |= gx >>> 8, xx[Zx + 2] |= gx >>> 16
        },
        pF = function(xx, px) {
          for (var gx = [], Zx = 0; xx.length > Zx; ++Zx) xx[Zx] && gx.push({
            s: Zx,
            f: xx[Zx]
          });
          var Px = gx.length,
            Ux = gx.slice();
          if (!Px) return [new Xb(0), 0];
          if (1 == Px) {
            var bx = new Xb(gx[0].s + 1);
            return bx[gx[0].s] = 1, [bx, 1]
          }
          gx.sort((function(xx, px) {
            return xx.f - px.f
          })), gx.push({
            s: -1,
            f: 25001
          });
          var Fx = gx[0],
            fx = gx[1],
            zx = 0,
            kx = 1,
            sx = 2;
          for (gx[0] = {
              s: -1,
              f: Fx.f + fx.f,
              l: Fx,
              r: fx
            }; kx != Px - 1;) Fx = gx[gx[sx].f > gx[zx].f ? zx++ : sx++], fx = gx[zx != kx && gx[sx].f > gx[zx].f ? zx++ : sx++], gx[kx++] = {
            s: -1,
            f: Fx.f + fx.f,
            l: Fx,
            r: fx
          };
          var ax = Ux[0].s;
          for (Zx = 1; Px > Zx; ++Zx) Ux[Zx].s > ax && (ax = Ux[Zx].s);
          var wx = new yb(ax + 1),
            Nx = gF(gx[kx - 1], wx, 0);
          if (Nx > px) {
            Zx = 0;
            var lx = 0,
              Ix = Nx - px,
              cx = 1 << Ix;
            for (Ux.sort((function(xx, px) {
                return wx[px.s] - wx[xx.s] || xx.f - px.f
              })); Px > Zx; ++Zx) {
              var vx = Ux[Zx].s;
              if (px >= wx[vx]) break;
              lx += cx - (1 << Nx - wx[vx]), wx[vx] = px
            }
            for (lx >>>= Ix; lx > 0;) {
              var dx = Ux[Zx].s;
              px > wx[dx] ? lx -= 1 << px - wx[dx]++ - 1 : ++Zx
            }
            for (; Zx >= 0 && lx; --Zx) {
              var Yx = Ux[Zx].s;
              wx[Yx] == px && (--wx[Yx], ++lx)
            }
            Nx = px
          }
          return [new Xb(wx), Nx]
        },
        gF = function(xx, px, gx) {
          return -1 == xx.s ? Math.max(gF(xx.l, px, gx + 1), gF(xx.r, px, gx + 1)) : px[xx.s] = gx
        },
        ZF = function(xx) {
          for (var px = xx.length; px && !xx[--px];);
          for (var gx = new yb(++px), Zx = 0, Px = xx[0], Ux = 1, bx = function(xx) {
              gx[Zx++] = xx
            }, Fx = 1; px >= Fx; ++Fx)
            if (xx[Fx] == Px && Fx != px) ++Ux;
            else {
              if (!Px && Ux > 2) {
                for (; Ux > 138; Ux -= 138) bx(32754);
                Ux > 2 && (bx(Ux > 10 ? Ux - 11 << 5 | 28690 : Ux - 3 << 5 | 12305), Ux = 0)
              } else if (Ux > 3) {
                for (bx(Px), --Ux; Ux > 6; Ux -= 6) bx(8304);
                Ux > 2 && (bx(Ux - 3 << 5 | 8208), Ux = 0)
              }
              for (; Ux--;) bx(Px);
              Ux = 1, Px = xx[Fx]
            } return [gx.subarray(0, Zx), px]
        },
        PF = function(xx, px) {
          for (var gx = 0, Zx = 0; px.length > Zx; ++Zx) gx += xx[Zx] * px[Zx];
          return gx
        },
        UF = function(xx, px, gx) {
          var Zx = gx.length,
            Px = jb(px + 2);
          xx[Px] = 255 & Zx, xx[Px + 1] = Zx >>> 8, xx[Px + 2] = 255 ^ xx[Px], xx[Px + 3] = 255 ^ xx[Px + 1];
          for (var Ux = 0; Zx > Ux; ++Ux) xx[Px + Ux + 4] = gx[Ux];
          return 8 * (Px + 4 + Zx)
        },
        bF = function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
          Ab(px, kx++, gx), ++Px[256];
          for (var sx = pF(Px, 15), ax = sx[0], wx = sx[1], Nx = pF(Ux, 15), lx = Nx[0], Ix = Nx[1], cx = ZF(ax), vx = cx[0], dx = cx[1], Yx = ZF(lx), qx = Yx[0], hx = Yx[1], nx = new yb(19), ox = 0; vx.length > ox; ++ox) nx[31 & vx[ox]]++;
          for (ox = 0; qx.length > ox; ++ox) nx[31 & qx[ox]]++;
          for (var Lx = pF(nx, 7), Tx = Lx[0], Cx = Lx[1], Hx = 19; Hx > 4 && !Tx[Kb[Hx - 1]]; --Hx);
          var Bx, ex, Xx, yx, Dx = zx + 5 << 3,
            Jx = PF(Px, ib) + PF(Ux, rb) + bx,
            Qx = PF(Px, ax) + PF(Ux, lx) + bx + 14 + 3 * Hx + PF(nx, Tx) + (2 * nx[16] + 3 * nx[17] + 7 * nx[18]);
          if (Jx >= Dx && Qx >= Dx) return UF(px, kx, xx.subarray(fx, fx + zx));
          if (Ab(px, kx, 1 + (Jx > Qx)), kx += 2, Jx > Qx) {
            Bx = ub(ax, wx, 0), ex = ax, Xx = ub(lx, Ix, 0), yx = lx;
            var Kx = ub(Tx, Cx, 0);
            for (Ab(px, kx, dx - 257), Ab(px, kx + 5, hx - 1), Ab(px, kx + 10, Hx - 4), kx += 14, ox = 0; Hx > ox; ++ox) Ab(px, kx + 3 * ox, Tx[Kb[ox]]);
            kx += 3 * Hx;
            for (var Wx = [vx, qx], tx = 0; 2 > tx; ++tx) {
              var Ox = Wx[tx];
              for (ox = 0; Ox.length > ox; ++ox) Ab(px, kx, Kx[Vx = 31 & Ox[ox]]), kx += Tx[Vx], Vx > 15 && (Ab(px, kx, Ox[ox] >>> 5 & 127), kx += Ox[ox] >>> 12)
            }
          } else Bx = mb, ex = ib, Xx = Eb, yx = rb;
          for (ox = 0; Fx > ox; ++ox)
            if (Zx[ox] > 255) {
              var Vx;
              xF(px, kx, Bx[257 + (Vx = Zx[ox] >>> 18 & 31)]), kx += ex[Vx + 257], Vx > 7 && (Ab(px, kx, Zx[ox] >>> 23 & 31), kx += Jb[Vx]);
              var Mx = 31 & Zx[ox];
              xF(px, kx, Xx[Mx]), kx += yx[Mx], Mx > 3 && (xF(px, kx, Zx[ox] >>> 5 & 8191), kx += Qb[Mx])
            } else xF(px, kx, Bx[Zx[ox]]), kx += ex[Zx[ox]];
          return xF(px, kx, Bx[256]), kx + ex[256]
        },
        FF = new Db([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        fF = (new Xb(0), function() {
          for (var xx = new Db(256), px = 0; 256 > px; ++px) {
            for (var gx = px, Zx = 9; --Zx;) gx = (1 & gx && 3988292384) ^ gx >>> 1;
            xx[px] = gx
          }
          return xx
        }()),
        zF = function(xx, px, gx) {
          for (; gx; ++px) xx[px] = gx, gx >>>= 8
        };

      function kF(xx, px) {
        var gx = "";
        if (!px && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(xx);
        for (var Zx = 0; xx.length > Zx;) {
          var Px = xx[Zx++];
          128 > Px || px ? gx += String.fromCharCode(Px) : 224 > Px ? gx += String.fromCharCode((31 & Px) << 6 | 63 & xx[Zx++]) : 240 > Px ? gx += String.fromCharCode((15 & Px) << 12 | (63 & xx[Zx++]) << 6 | 63 & xx[Zx++]) : (Px = ((15 & Px) << 18 | (63 & xx[Zx++]) << 12 | (63 & xx[Zx++]) << 6 | 63 & xx[Zx++]) - 65536, gx += String.fromCharCode(55296 | Px >> 10, 56320 | 1023 & Px))
        }
        return gx
      }
      var sF = class {
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var gx, Zx, Px, Ux;
          this._rrweb = xx, this.it = px, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const xx = Date.now(),
              px = xx - this.ot;
            px > 0 ? (this.ct = Math.min(this.dt, this.ct + px / 1e3 * this.ht), this.ot = xx) : this.ot = xx
          }, this.ft = xx => {
            if (!this.rt[xx]) {
              var px, gx;
              this.rt[xx] = !0;
              const Zx = this.vt(xx);
              null === (px = (gx = this.it).onBlockedNode) || void 0 === px || px.call(gx, xx, Zx)
            }
          }, this.yt = xx => {
            const px = this.vt(xx);
            if ("svg" !== (null == px ? void 0 : px.nodeName) && px instanceof Element) {
              const xx = px.closest("svg");
              if (xx) return [this._rrweb.mirror.getId(xx), xx]
            }
            return [xx, px]
          }, this.vt = xx => this._rrweb.mirror.VUx(xx), this.bt = xx => {
            var px, gx, Zx, Px, Ux, bx, Fx, fx;
            return (null !== (px = null === (gx = xx.removes) || void 0 === gx ? void 0 : gx.length) && void 0 !== px ? px : 0) + (null !== (Zx = null === (Px = xx.attributes) || void 0 === Px ? void 0 : Px.length) && void 0 !== Zx ? Zx : 0) + (null !== (Ux = null === (bx = xx.texts) || void 0 === bx ? void 0 : bx.length) && void 0 !== Ux ? Ux : 0) + (null !== (Fx = null === (fx = xx.adds) || void 0 === fx ? void 0 : fx.length) && void 0 !== Fx ? Fx : 0)
          }, this.throttleMutations = xx => {
            if (3 !== xx.type || 0 !== xx.data.source) return xx;
            const px = xx.data,
              gx = this.bt(px);
            if (px.attributes) {
              const xx = px.attributes.length;
              px.attributes = px.attributes.filter((xx => {
                const [px] = this.yt(xx.id);
                return !this.wt.consumeRateLimit(px) && xx
              }));
              const gx = xx - px.attributes.length;
              var Zx, Px;
              gx > 0 && (null === (Zx = (Px = this.it).onDroppedAttributeMutations) || void 0 === Zx || Zx.call(Px, gx))
            }
            const Ux = this.bt(px);
            if (0 === Ux && gx !== Ux) return;
            if (this.kt) return xx;
            this.ut();
            const bx = Bb(xx);
            var Fx, fx;
            return bx > this.ct ? (null === (Fx = (fx = this.it).onDroppedOversizedMutation) || void 0 === Fx || Fx.call(fx, bx), void this._t()) : (this.ct -= bx, xx)
          }, this._t = () => {
            if (this.St) return;
            const xx = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var xx, px;
              this.St = void 0, this.st = Date.now(), null === (xx = (px = this.it).requestFullSnapshot) || void 0 === xx || xx.call(px)
            }), xx)
          }, this.wt = new YP({
            bucketSize: null !== (gx = this.it.bucketSize) && void 0 !== gx ? gx : 100,
            refillRate: null !== (Zx = this.it.refillRate) && void 0 !== Zx ? Zx : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: XP
          }), this.dt = null !== (Px = this.it.bytesBucketSize) && void 0 !== Px ? Px : 0, this.ht = null !== (Ux = this.it.bytesRefillRate) && void 0 !== Ux ? Ux : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const bx = this.it.resyncIntervalMs;
          this.xt = IP(bx) && Number.isFinite(bx) && bx > 0 ? bx : 3e5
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
        return IP(xx) && isFinite(xx) && Math.floor(xx) === xx
      }), xP && !aP(xP.crypto) && crypto;
      let aF = null;
      const wF = {
        At() {
          if (!NP(aF)) return aF;
          if (aF = !0, aP(xP)) aF = !1;
          else try {
            const xx = "__support__";
            wF.$t(xx, "xyz"), '"xyz"' !== wF.Ot(xx) && (aF = !1), wF.Pt(xx)
          } catch (xx) {
            aF = !1
          }
          return aF
        },
        Lt(xx) {
          XP.error("sessionStorage error: ", xx)
        },
        Ot(xx) {
          try {
            return null == xP ? void 0 : xP.sessionStorage.getItem(xx)
          } catch (xx) {
            wF.Lt(xx)
          }
          return null
        },
        Dt(xx) {
          try {
            return JSON.parse(wF.Ot(xx)) || null
          } catch (xx) {}
          return null
        },
        $t(xx, px) {
          try {
            return null == xP || xP.sessionStorage.setItem(xx, JSON.stringify(px)), !0
          } catch (xx) {
            wF.Lt(xx)
          }
          return !1
        },
        Pt(xx) {
          try {
            null == xP || xP.sessionStorage.removeItem(xx)
          } catch (xx) {
            wF.Lt(xx)
          }
        }
      };
      BP.DEBUG = !1, BP.LIB_VERSION = "1.438.7", BP.LIB_NAME = "web";
      var NF = BP,
        lF = class {
          constructor(xx) {
            if (!xx.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = xx.get_property.bind(xx), this.Nt = xx.persistence.set_property.bind(xx.persistence)
          }
          trackSize(xx, px) {
            this.Nt(iU, {
              sessionId: xx,
              size: this.currentTrackedSize(xx) + px
            })
          }
          currentTrackedSize(xx) {
            const px = this.Ft(iU);
            return sP(gx = px) && wP(gx.sessionId) && IP(gx.size) && px.sessionId === xx ? px.size : 0;
            var gx
          }
        };

      function IF(xx, px) {
        return function(xx) {
          let px = 0;
          for (let gx = 0; xx.length > gx; gx++) px = (px << 5) - px + xx.charCodeAt(gx), px |= 0;
          return Math.abs(px)
        }(xx) % 100 < dP(100 * px, 0, 100, XP)
      }
      const cF = (xx, px) => {
          if (!(xx => {
              try {
                new RegExp(xx)
              } catch (xx) {
                return !1
              }
              return !0
            })(px)) return !1;
          try {
            return new RegExp(px).test(xx)
          } catch (xx) {
            return !1
          }
        },
        vF = xx => xx.toLowerCase(),
        dF = {
          exact: (xx, px) => px.some((px => xx.some((xx => px === xx)))),
          is_not: (xx, px) => px.every((px => xx.every((xx => px !== xx)))),
          regex: (xx, px) => px.some((px => xx.some((xx => cF(px, xx))))),
          not_regex: (xx, px) => px.every((px => xx.every((xx => !cF(px, xx))))),
          icontains: (xx, px) => px.map(vF).some((px => xx.map(vF).some((xx => px.includes(xx))))),
          not_icontains: (xx, px) => px.map(vF).every((px => xx.map(vF).every((xx => !px.includes(xx))))),
          gt: (xx, px) => px.some((px => {
            const gx = parseFloat(px);
            return !isNaN(gx) && xx.some((xx => gx > parseFloat(xx)))
          })),
          lt: (xx, px) => px.some((px => {
            const gx = parseFloat(px);
            return !isNaN(gx) && xx.some((xx => gx < parseFloat(xx)))
          }))
        },
        YF = new Set(["is_not", "not_icontains", "not_regex"]);

      function qF(xx, px, gx) {
        return !xx || 0 === xx.length || xx.every((xx => {
          const Zx = "person" === xx.type ? gx : px,
            Px = null == Zx ? void 0 : Zx[xx.key],
            Ux = xx.operator || "exact";
          if (aP(Px) || NP(Px)) return YF.has(Ux);
          const bx = dF[Ux];
          return !!bx && !aP(xx.value) && !NP(xx.value) && bx(zP(xx.value) ? xx.value.map(String) : [String(xx.value)], zP(Px) ? Px.map(String) : [String(Px)])
        }))
      }
      const hF = yP("[SessionRecording]");

      function nF(xx, px) {
        return px ? xx : "!" + xx
      }

      function oF(xx, px) {
        return xx === px || xx !== "!" + px && null
      }
      var LF = class {
          constructor(xx, px, gx, Zx, Px, Ux, bx) {
            this._instance = xx, this.Y = px, this.tt = gx, this.et = Zx, this.qt = Px, this.jt = Ux, this.Bt = bx, this.zt = null, this.Ht = Tb
          }
          onRemoteConfig(xx) {
            this.zt = IP(xx.sampleRate) ? xx.sampleRate : null, "any" === xx.triggerMatchType ? (this.Ut = new cb([this.tt, this.Y]), this.Ht = Lb) : (this.Ut = new vb([this.tt, this.Y]), this.Ht = Tb), this._instance.register_for_session({
              [RU]: xx.triggerMatchType
            }), this.Y.onConfig(xx), this.tt.onConfig(xx), this.et.onConfig(xx, ((xx, px) => {
              this.qt("linked_flag_matched", {
                flag: xx,
                variant: px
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
            const px = this._instance.get_property("$session_recording_remote_config"),
              gx = null == px ? void 0 : px.minimumDurationMilliseconds;
            return IP(gx) ? gx : null
          }
          checkUrlTriggers(xx, px, gx, Zx) {
            this.Y.checkUrlTriggerConditions(px, gx, Zx, xx)
          }
          setupEventTriggerListeners(xx, px, gx) {
            if (0 !== this.tt.K.length && lP(this.Wt)) return this.Wt = xx((xx => {
              try {
                this.tt.checkEventTriggerConditions(xx.event, gx, px)
              } catch (xx) {
                hF.error("Could not activate event trigger", xx)
              }
            })), this.Wt
          }
          makeSamplingDecisions(xx) {
            var px;
            const gx = this.zt;
            var Zx, Px;
            if (!IP(gx)) return null === (Zx = this._instance.persistence) || void 0 === Zx || Zx.unregister("$session_is_sampled"), void(null === (Px = this._instance.persistence) || void 0 === Px || Px.unregister("$replay_sample_rate"));
            const Ux = this._instance.get_property(VU),
              bx = this._instance.get_property("$replay_sample_rate"),
              Fx = oF(Ux, xx),
              fx = IP(bx) && bx !== gx,
              zx = aP(bx) && Ux === xx,
              kx = fx || zx || !cP(Fx),
              sx = kx ? IF(xx, gx) : Fx;
            kx && (sx ? this.qt("sampled") : hF.warn(`Sample rate (${gx}) has determined that this sessionId (${xx}) will not be sent to the server.`)), null === (px = this._instance.persistence) || void 0 === px || px.register({
              $session_is_sampled: nF(xx, sx),
              $replay_sample_rate: NP(bx) && Ux === xx ? null : gx
            })
          }
          ensureSamplingDecision(xx) {
            if (!IP(this.zt)) return;
            const px = this._instance.get_property(VU);
            cP(oF(px, xx)) || this.makeSamplingDecisions(xx)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var xx, px, gx, Zx, Px;
            null === (xx = this._instance.persistence) || void 0 === xx || xx.unregister("$session_recording_event_trigger_activated_session"), null === (px = this._instance.persistence) || void 0 === px || px.unregister("$session_recording_url_trigger_activated_session"), null === (gx = this._instance.persistence) || void 0 === gx || gx.unregister("$session_is_sampled"), null === (Zx = this._instance.persistence) || void 0 === Zx || Zx.unregister("$replay_sample_rate"), null === (Px = this._instance.persistence) || void 0 === Px || Px.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(xx) {}
          hasPendingTriggers(xx) {
            var px;
            return (null === (px = this.Ut) || void 0 === px ? void 0 : px.triggerStatus(xx)) === sb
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
                status: px
              } = xx;
              return px === sb
            })).map((xx => {
              let {
                label: px
              } = xx;
              return px
            }))
          }
          stop() {
            var xx;
            null === (xx = this.Wt) || void 0 === xx || xx.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        TF = class {
          constructor(xx, px, gx, Zx, Px) {
            this._instance = xx, this.Y = px, this.qt = gx, this.Vt = Zx, this.Bt = Px, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(xx) {
            xx.triggerGroups && 0 !== xx.triggerGroups.length ? (this.Jt(xx.triggerGroups), this._instance.register_for_session({
              [RU]: "v2_trigger_groups",
              [AU]: xx.triggerGroups.length
            }), this.Y.onConfig(xx)) : hF.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(xx) {
            return function(xx) {
              if (xx.rrwebError) return zb;
              if (!xx.receivedFlags) return Fb;
              if (!xx.isRecordingEnabled) return Pb;
              if (xx.urlTriggerMatching.urlBlocked) return fb;
              const px = xx.triggerGroupMatchers,
                gx = xx.triggerGroupSamplingResults;
              if (0 === px.length) return Pb;
              let Zx = !1,
                Px = !1;
              for (const Ux of px) {
                const px = Ux.triggerStatus(xx.sessionId);
                if ("trigger_activated" === px) {
                  const xx = Ux.group.id,
                    px = gx.get(xx);
                  aP(px) ? XP.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: xx
                  }) : !0 === px && (Px = !0)
                } else "trigger_pending" === px && (Zx = !0)
              }
              return Px ? Ub : Zx ? Fb : Pb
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
            let px = null;
            for (const gx of this.Gt)
              if ("trigger_activated" === gx.triggerStatus(xx)) {
                const xx = gx.group.minDurationMs;
                IP(xx) && (NP(px) || px > xx) && (px = xx)
              } return px
          }
          checkUrlTriggers(xx, px, gx, Zx) {
            this.Y.checkUrlBlocklist(px, gx);
            for (const Px of this.Gt) Px.checkUrlTriggerConditions(px, gx, (px => {
              this.Kt(Px, void 0) && (Px.activateTrigger(px, xx), this.updateActiveTriggers(xx), this.Bt(px))
            }), xx)
          }
          setupEventTriggerListeners(xx, px, gx) {
            return this.Wt = xx((xx => {
              var gx;
              if (this.Zt) return hF.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (gx = this.Wt) || void 0 === gx || gx.call(this), void(this.Wt = void 0);
              try {
                for (const gx of this.Gt) gx.checkEventTriggerConditions(xx.event, (Zx => {
                  if (!this.Kt(gx, xx.properties)) return;
                  const Px = (gx.group.conditions.events || []).filter((px => px.name === xx.event)),
                    Ux = this._instance.get_property(GP);
                  Px.some((px => !px.properties || 0 === px.properties.length || qF(px.properties, xx.properties, Ux))) && (gx.activateTrigger(Zx, px), this.updateActiveTriggers(px), this.Bt(Zx))
                }), px)
              } catch (xx) {
                hF.error("Could not activate event trigger for trigger groups", xx)
              }
            })), this.Wt
          }
          makeSamplingDecisions(xx) {
            for (const gx of this.Gt) {
              var px;
              const Zx = gx.group,
                Px = Zx.id,
                Ux = Zx.sampleRate,
                bx = "$posthog_sr_group_sampling_" + Px,
                Fx = this._instance.get_property(bx);
              let fx = null,
                zx = !1,
                kx = !1,
                sx = !1;
              if (sP(Fx)) {
                const px = Fx.sessionId,
                  gx = Fx.sampleRate,
                  Zx = Fx.sampled;
                zx = "string" == typeof px && px !== xx, kx = IP(gx) && gx !== Ux, fx = px === xx && IP(gx) && gx === Ux && cP(Zx) ? Zx : null
              } else fx = Fx === xx || null, zx = "string" == typeof Fx && Fx !== xx, sx = Fx === xx;
              const ax = zx || kx || sx || !cP(fx),
                wx = ax ? IF(xx + Px, Ux) : fx;
              ax && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Px,
                group_name: Zx.name,
                sampleRate: Ux,
                isSampled: wx
              }), this.Qt.set(Px, wx), null === (px = this._instance.persistence) || void 0 === px || px.register({
                [bx]: {
                  sessionId: xx,
                  sampleRate: Ux,
                  sampled: wx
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
            var xx, px, gx;
            null === (xx = this._instance.persistence) || void 0 === xx || xx.unregister("$session_is_sampled"), null === (px = this._instance.persistence) || void 0 === px || px.unregister("$replay_sample_rate"), null === (gx = this._instance.persistence) || void 0 === gx || gx.unregister("$session_past_minimum_duration");
            for (const bx of this.Gt) {
              var Zx, Px, Ux;
              const xx = bx.group.id;
              null === (Zx = this._instance.persistence) || void 0 === Zx || Zx.unregister("$posthog_sr_group_event_trigger_" + xx), null === (Px = this._instance.persistence) || void 0 === Px || Px.unregister("$posthog_sr_group_url_trigger_" + xx), null === (Ux = this._instance.persistence) || void 0 === Ux || Ux.unregister("$posthog_sr_group_sampling_" + xx)
            }
          }
          updateActiveTriggers(xx) {
            const px = [];
            for (const gx of this.Gt) {
              const Zx = gx.group,
                Px = Zx.id,
                Ux = "trigger_activated" === gx.triggerStatus(xx),
                bx = !0 === this.Qt.get(Px);
              Ux && px.push({
                id: Px,
                name: Zx.name,
                matched: !0,
                sampled: bx
              })
            }
            this._instance.register_for_session({
              [EU]: px
            })
          }
          hasPendingTriggers(xx) {
            for (const px of this.Gt)
              if ("trigger_pending" === px.triggerStatus(xx)) return !0;
            return !1
          }
          getPendingTriggerConditions(xx) {
            return this.Gt.flatMap((px => "trigger_pending" !== px.triggerStatusNoSideEffects(xx) ? [] : px.getPendingTriggerConditions(xx).map((xx => `trigger group "${px.group.name}": ${xx}`))))
          }
          stop() {
            var xx;
            null === (xx = this.Wt) || void 0 === xx || xx.call(this), this.Wt = void 0, this.Gt.forEach((xx => xx.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(xx, px) {
            const gx = xx.group.conditions.properties;
            return !gx || 0 === gx.length || qF(gx, px, this._instance.get_property(GP))
          }
          Jt(xx) {
            this.Gt.forEach((xx => xx.stop())), this.Gt = [], this.Qt.clear();
            for (const px of xx) {
              const xx = new ob(this._instance, px, ((xx, gx) => {
                this.qt("linked_flag_matched", {
                  flag: xx,
                  variant: gx,
                  group_id: px.id,
                  group_name: px.name
                }), this.Bt()
              }));
              this.Gt.push(xx)
            }
          }
        };
      const CF = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        HF = 1e5,
        BF = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        eF = [],
        XF = () => !1,
        yF = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        DF = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        JF = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        QF = "Accommodation AdministrativeArea Country Place State".split(" "),
        KF = {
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
            potentialAction: DF,
            publisher: JF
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
            item: eF
          },
          Offer: {
            seller: JF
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
            manufacturer: JF,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: JF,
            areaServed: QF,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: eF
          }
        },
        WF = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), KF.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), KF.Event],
          [JF, KF.Organization],
          [QF, KF.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), KF.Product]
        ];

      function tF(xx, px) {
        return FP.call(xx, px) ? xx[px] : void 0
      }

      function OF(xx) {
        const px = typeof xx;
        return NP(xx) || "string" === px || "number" === px || "boolean" === px
      }

      function VF(xx, px) {
        return px && function(xx) {
          return wP(xx) && /^(https?:\/\/|\/|\.\.?\/)/i.test(xx.trim())
        }(xx) ? px(xx.trim()) || void 0 : xx
      }

      function MF(xx, px) {
        return zP(xx) && xx.every(OF) ? xx.map((xx => VF(xx, px))).filter((xx => !aP(xx))) : OF(xx) ? VF(xx, px) : void 0
      }

      function GF(xx, px) {
        if ("string" != typeof xx) return;
        const gx = xx.trim(),
          Zx = gx.indexOf("#"),
          Px = 0 > Zx ? gx : gx.slice(Zx + 1);
        if (Px && !(0 > Zx && (/^[a-z][a-z\d+.-]*:/i.test(gx) || gx.includes("/") || gx.includes("?")))) try {
          return px(Px) ? Px : void 0
        } catch (xx) {
          return
        }
      }

      function SF(xx) {
        if (FP.call(KF, xx)) return KF[xx];
        for (const [px, gx] of WF)
          if (px.includes(xx)) return gx
      }

      function uF(xx, px, gx) {
        Object.defineProperty(xx, px, {
          configurable: !0,
          enumerable: !0,
          value: gx,
          writable: !0
        })
      }

      function iF(xx, px, gx, Zx) {
        if (zP(xx)) {
          const Px = xx.map((xx => iF(xx, px, gx, Zx))).filter((xx => !aP(xx)));
          return Px.length ? Px : void 0
        }
        return rF(xx, px, gx, Zx) || void 0
      }

      function rF(xx, px, gx, Zx) {
        if (!sP(xx) || ! function(xx) {
            return xx.remainingNodes ? (xx.remainingNodes--, !0) : (xx.exceeded = !0, !1)
          }(gx)) return null;
        const Px = tF(xx, "@type"),
          Ux = function(xx) {
            const px = new Set,
              gx = "string" == typeof xx ? [xx] : zP(xx) ? xx : [],
              Zx = [];
            for (const Px of gx) {
              if ("string" != typeof Px) continue;
              const xx = Px.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= xx.length && BF.test(xx) && !px.has(xx) && (px.add(xx), Zx.push(xx), 20 === Zx.length)) break
            }
            return Zx
          }(Px),
          bx = Ux.filter((xx => !!SF(xx) && (!Zx || !Zx.length || Zx.includes(xx)))),
          Fx = {};
        for (const zx of yF) {
          const Zx = "@type" === zx ? Ux.length ? "string" == typeof Px ? Ux[0] : Ux : void 0 : "@id" === zx ? GF(tF(xx, zx), px) : MF(tF(xx, zx), gx.maskUrl);
          aP(Zx) || uF(Fx, zx, Zx)
        }
        for (const zx of bx) {
          const Zx = SF(zx);
          for (const Px of Object.keys(Zx)) {
            const Ux = tF(xx, Px),
              bx = Zx[Px];
            if (!0 === bx) {
              const xx = MF(Ux, gx.maskUrl);
              aP(xx) || uF(Fx, Px, xx)
            } else {
              const xx = iF(Ux, px, gx, bx);
              aP(xx) || uF(Fx, Px, xx)
            }
          }
        }
        const fx = iF(tF(xx, "@graph"), px, gx);
        return aP(fx) || uF(Fx, "@graph", fx), Object.keys(Fx).length ? Fx : null
      }

      function mF(xx, px, gx) {
        if (!sP(xx)) return null;
        const Px = tF(xx, "@context");
        if ("string" != typeof Px || !/^https?:\/\/schema\.org\/?$/.test(Px)) return null;
        const Ux = rF(xx, px, gx);
        return Ux ? Zx({
          "@context": "https://schema.org"
        }, Ux) : null
      }

      function EF(xx) {
        var px;
        return "SCRIPT" === xx.nodeName && "application/ld+json" === (null === (px = xx.getAttribute("type")) || void 0 === px ? void 0 : px.trim().toLowerCase())
      }

      function jF(xx, px, gx) {
        if ("string" == typeof px ? xx.classList.contains(px) : px && Array.from(xx.classList).some((xx => (px.lastIndex = 0, px.test(xx))))) return !0;
        try {
          return !!gx && xx.matches(gx)
        } catch (xx) {
          return !1
        }
      }

      function RF(xx, px, gx) {
        for (let Zx = xx; Zx;) {
          if (jF(Zx, px, gx)) return !0;
          const xx = Zx.parentNode;
          Zx = Zx.parentElement || (xx && xx.nodeType === xx.DOCUMENT_FRAGMENT_NODE ? xx.host : null)
        }
        return !1
      }

      function AF(xx) {
        return EF(xx) ? [xx] : xx.nodeType !== xx.ELEMENT_NODE ? [] : Array.from(xx.querySelectorAll("script")).filter(EF)
      }

      function xf(xx) {
        return sP(xx) ? xx.network_timing : xx
      }
      const pf = yP("[SessionRecording]"),
        gf = [1, 2, 3, 4, 5, 6, 7, 12],
        Zf = xx => ({
          rrwebMethod: xx,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Pf() {
        var xx;
        return null == UP || null === (xx = UP.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.rrweb
      }

      function Uf() {
        var xx;
        return null === (xx = Pf()) || void 0 === xx ? void 0 : xx.record
      }

      function bf(xx) {
        try {
          return JSON.stringify(xx)
        } catch (px) {
          if (px instanceof RangeError) throw px;
          return JSON.stringify(xx, Cb())
        }
      }

      function Ff(xx) {
        return kF(function(xx, px) {
          void 0 === px && (px = {});
          var gx = function() {
              var xx = 4294967295;
              return {
                p(px) {
                  for (var gx = xx, Zx = 0; px.length > Zx; ++Zx) gx = fF[255 & gx ^ px[Zx]] ^ gx >>> 8;
                  xx = gx
                },
                d: () => 4294967295 ^ xx
              }
            }(),
            Zx = xx.length;
          gx.p(xx);
          var Px, Ux, bx, Fx, fx = (Fx = 10 + ((Px = px).filename && Px.filename.length + 1 || 0), function(xx, px, gx, Zx, Px, Ux) {
              var bx = xx.length,
                Fx = new Xb(Zx + bx + 5 * (1 + Math.floor(bx / 7e3)) + 8),
                fx = Fx.subarray(Zx, Fx.length - 8),
                zx = 0;
              if (!px || 8 > bx)
                for (var kx = 0; bx >= kx; kx += 65535) {
                  var sx = kx + 65535;
                  bx > sx ? zx = UF(fx, zx, xx.subarray(kx, sx)) : (fx[kx] = Ux, zx = UF(fx, zx, xx.subarray(kx, bx)))
                } else {
                  for (var ax = FF[px - 1], wx = ax >>> 13, Nx = 8191 & ax, lx = (1 << gx) - 1, Ix = new yb(32768), cx = new yb(lx + 1), vx = Math.ceil(gx / 3), dx = 2 * vx, Yx = function(px) {
                      return (xx[px] ^ xx[px + 1] << vx ^ xx[px + 2] << dx) & lx
                    }, qx = new Db(25e3), hx = new yb(288), nx = new yb(32), ox = 0, Lx = 0, Tx = (kx = 0, 0), Cx = 0, Hx = 0; bx > kx; ++kx) {
                    var Bx = Yx(kx),
                      ex = 32767 & kx,
                      Xx = cx[Bx];
                    if (Ix[ex] = Xx, cx[Bx] = ex, kx >= Cx) {
                      var yx = bx - kx;
                      if ((ox > 7e3 || Tx > 24576) && yx > 423) {
                        zx = bF(xx, fx, 0, qx, hx, nx, Lx, Tx, Hx, kx - Hx, zx), Tx = ox = Lx = 0, Hx = kx;
                        for (var Dx = 0; 286 > Dx; ++Dx) hx[Dx] = 0;
                        for (Dx = 0; 30 > Dx; ++Dx) nx[Dx] = 0
                      }
                      var Jx = 2,
                        Qx = 0,
                        Kx = Nx,
                        Wx = ex - Xx & 32767;
                      if (yx > 2 && Bx == Yx(kx - Wx))
                        for (var tx = Math.min(wx, yx) - 1, Ox = Math.min(32767, kx), Vx = Math.min(258, yx); Ox >= Wx && --Kx && ex != Xx;) {
                          if (xx[kx + Jx] == xx[kx + Jx - Wx]) {
                            for (var Mx = 0; Vx > Mx && xx[kx + Mx] == xx[kx + Mx - Wx]; ++Mx);
                            if (Mx > Jx) {
                              if (Jx = Mx, Qx = Wx, Mx > tx) break;
                              var Gx = Math.min(Wx, Mx - 2),
                                Sx = 0;
                              for (Dx = 0; Gx > Dx; ++Dx) {
                                var ux = kx - Wx + Dx + 32768 & 32767,
                                  ix = ux - Ix[ux] + 32768 & 32767;
                                ix > Sx && (Sx = ix, Xx = ux)
                              }
                            }
                          }
                          Wx += (ex = Xx) - (Xx = Ix[ex]) + 32768 & 32767
                        }
                      if (Qx) {
                        qx[Tx++] = 268435456 | Ob[Jx] << 18 | Vb[Qx];
                        var rx = 31 & Ob[Jx],
                          mx = 31 & Vb[Qx];
                        Lx += Jb[rx] + Qb[mx], ++hx[257 + rx], ++nx[mx], Cx = kx + Jx, ++ox
                      } else qx[Tx++] = xx[kx], ++hx[xx[kx]]
                    }
                  }
                  zx = bF(xx, fx, Ux, qx, hx, nx, Lx, Tx, Hx, kx - Hx, zx)
                }
              return Rb(Fx, 0, Zx + jb(zx) + 8)
            }(Ux = xx, null == (bx = px).level ? 6 : bx.level, null == bx.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Ux.length)))) : 12 + bx.mem, Fx, 0, !0)),
            zx = fx.length;
          return function(xx, px) {
            var gx = px.filename;
            if (xx[0] = 31, xx[1] = 139, xx[2] = 8, xx[8] = 2 > px.level ? 4 : 9 == px.level ? 2 : 0, xx[9] = 3, 0 != px.mtime && zF(xx, 4, Math.floor(new Date(px.mtime || Date.now()) / 1e3)), gx) {
              xx[3] = 8;
              for (var Zx = 0; gx.length >= Zx; ++Zx) xx[Zx + 10] = gx.charCodeAt(Zx)
            }
          }(fx, px), zF(fx, zx - 8, gx.d()), zF(fx, zx - 4, Zx), fx
        }(function(xx) {
          var px = xx.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(xx);
          for (var gx = new Xb(xx.length + (xx.length >>> 1)), Zx = 0, Px = function(xx) {
              gx[Zx++] = xx
            }, Ux = 0; px > Ux; ++Ux) {
            if (Zx + 5 > gx.length) {
              var bx = new Xb(Zx + 8 + (px - Ux << 1));
              bx.set(gx), gx = bx
            }
            var Fx = xx.charCodeAt(Ux);
            128 > Fx ? Px(Fx) : 2048 > Fx ? (Px(192 | Fx >>> 6), Px(128 | 63 & Fx)) : Fx > 55295 && 57344 > Fx ? (Px(240 | (Fx = 65536 + (1047552 & Fx) | 1023 & xx.charCodeAt(++Ux)) >>> 18), Px(128 | Fx >>> 12 & 63), Px(128 | Fx >>> 6 & 63), Px(128 | 63 & Fx)) : (Px(224 | Fx >>> 12), Px(128 | Fx >>> 6 & 63), Px(128 | 63 & Fx))
          }
          return Rb(gx, 0, Zx)
        }(bf(xx))), !0)
      }

      function ff(xx) {
        return zf.apply(this, arguments)
      }

      function zf() {
        return zf = Ux((function*(xx) {
          const px = yield function(xx) {
            return CP.apply(this, arguments)
          }(bf(xx), NF.DEBUG, {
            rethrow: !0
          });
          return kF(new Uint8Array(yield px.arrayBuffer()), !0)
        })), zf.apply(this, arguments)
      }
      let kf, sf;
      const af = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let wf = !1;

      function Nf(xx) {
        var px;
        return zP(xx) && 0 === xx.length ? (kf = null !== (px = kf) && void 0 !== px ? px : Ff([]), kf) : Ff(xx)
      }

      function lf(xx) {
        return If.apply(this, arguments)
      }

      function If() {
        return (If = Ux((function*(xx) {
          var px;
          return zP(xx) && 0 === xx.length ? kf || (sf = null !== (px = sf) && void 0 !== px ? px : ff([]).then((xx => (kf = xx, xx))).catch((xx => {
            throw kf = void 0, sf = void 0, xx
          })), sf) : ff(xx)
        }))).apply(this, arguments)
      }

      function vf(xx) {
        return af && !wf && function(xx) {
          return 2 === xx.type || 3 === xx.type && (0 === xx.data.source || 8 === xx.data.source)
        }(xx)
      }

      function df(xx) {
        return {
          event: xx,
          size: Bb(xx)
        }
      }

      function Yf(xx, px) {
        return Zx(Zx({}, xx), {}, {
          data: px,
          cv: "2024-10"
        })
      }

      function qf(xx, px) {
        return Zx(Zx({}, xx), {}, {
          cv: "2024-10",
          data: Zx(Zx({}, xx.data), px)
        })
      }

      function hf(xx) {
        try {
          if (2 === xx.type) return df(Yf(xx, Ff(xx.data)));
          if (3 === xx.type && 0 === xx.data.source) return df(qf(xx, {
            texts: Nf(xx.data.texts),
            attributes: Nf(xx.data.attributes),
            removes: Nf(xx.data.removes),
            adds: Nf(xx.data.adds)
          }));
          if (3 === xx.type && 8 === xx.data.source) return df(qf(xx, {
            adds: xx.data.adds ? Ff(xx.data.adds) : void 0,
            removes: xx.data.removes ? Ff(xx.data.removes) : void 0
          }))
        } catch (xx) {
          pf.warn("could not compress event - will use uncompressed event", xx)
        }
        return {
          event: xx,
          size: Hb(xx)
        }
      }

      function nf() {
        return (nf = Ux((function*(xx) {
          try {
            if (2 === xx.type) return df(Yf(xx, yield ff(xx.data)));
            if (3 === xx.type && 0 === xx.data.source) {
              const [px, gx, Zx, Px] = yield Promise.all([lf(xx.data.texts), lf(xx.data.attributes), lf(xx.data.removes), lf(xx.data.adds)]);
              return df(qf(xx, {
                texts: px,
                attributes: gx,
                removes: Zx,
                adds: Px
              }))
            }
            if (3 === xx.type && 8 === xx.data.source) {
              const [px, gx] = yield Promise.all([xx.data.adds ? ff(xx.data.adds) : void 0, xx.data.removes ? ff(xx.data.removes) : void 0]);
              return df(qf(xx, {
                adds: px,
                removes: gx
              }))
            }
          } catch (px) {
            return (xx => {
              if (!xx || "object" != typeof xx) return !1;
              const px = "name" in xx ? String(xx.name) : "";
              return (xx => !(!xx || "object" != typeof xx) && "NotReadableError" === ("name" in xx ? String(xx.name) : ""))(xx) || px === hP
            })(px) && (wf = !0), pf.warn("could not compress event asynchronously - trying synchronous compression", px), hf(xx)
          }
          return {
            event: xx,
            size: Hb(xx)
          }
        }))).apply(this, arguments)
      }

      function of(xx, px) {
        return 5 === xx.type && xx.data.tag === px
      }

      function Lf(xx) {
        return of(xx, "sessionIdle")
      }

      function Tf(xx) {
        return of(xx, "$session_ending")
      }

      function Cf(xx) {
        return of(xx, "$session_starting")
      }
      var Hf = class {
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
          return oF(this._instance.get_property(VU), this.sessionId)
        }
        get zt() {
          var xx;
          const px = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.sampleRate;
          return IP(px) ? px : null
        }
        get ie() {
          var xx, px;
          return null !== (xx = null === (px = this.re) || void 0 === px ? void 0 : px.getMinimumDuration(this.sessionId)) && void 0 !== xx ? xx : null
        }
        constructor(xx, px) {
          this._instance = xx, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (xx, px, gx) => {
            var Zx, Px, Ux, bx;
            if (!gx) return;
            if (xx === this.Xt && px === this.je) return;
            const Fx = !gx.noSessionId && (gx.activityTimeout || gx.sessionPastMaximumLength),
              fx = this.Xt,
              zx = this.je;
            var kx;
            if (Fx && this.Vt("$session_ending", {
                currentSessionId: fx,
                currentWindowId: zx,
                nextSessionId: xx,
                nextWindowId: px,
                changeReason: gx,
                lastActivityTimestamp: this.le,
                flushed_size: null === (kx = this.Be) || void 0 === kx ? void 0 : kx.currentTrackedSize(fx)
              }), null === (Zx = this._instance.persistence) || void 0 === Zx || Zx.unregister("$debug_first_full_snapshot_timestamp"), null === (Px = Pf()) || void 0 === Px || null === (Ux = Px.resetMaxDepthState) || void 0 === Ux || Ux.call(Px), this.Vt("$session_id_change", {
                sessionId: xx,
                windowId: px,
                changeReason: gx
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === xx && this.je === px)) {
              const px = this.Xt !== xx && !1 !== this.de;
              this.de = "unknown", this.He(px)
            }
            Fx && this.Vt("$session_starting", {
              previousSessionId: fx,
              previousWindowId: zx,
              nextSessionId: xx,
              nextWindowId: px,
              changeReason: gx,
              lastActivityTimestamp: this.le
            }), null === (bx = this.re) || void 0 === bx || bx.makeSamplingDecisions(xx)
          }, this.Ue = !1, this.We = () => {
            var xx;
            return (null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var xx, px;
            if (0 === this.Rt.data.length) return null;
            const gx = null === (xx = this.Rt.data[0]) || void 0 === xx ? void 0 : xx.timestamp,
              Zx = null === (px = this.Rt.data[this.Rt.data.length - 1]) || void 0 === px ? void 0 : px.timestamp;
            return IP(gx) && IP(Zx) ? Zx - gx : null
          }, this.Ge = () => {
            var xx, px;
            const gx = this.ie;
            if (!IP(gx)) return !1;
            if (null === (xx = null === (px = this._instance.config.session_recording) || void 0 === px ? void 0 : px.strictMinimumDuration) || void 0 === xx || !xx) {
              const xx = this.Qe;
              return IP(xx) && xx >= 0 && gx > xx
            }
            if (this.We()) return !1;
            const Zx = this.Ve();
            return !!NP(Zx) || gx > Zx || (null === (Px = this._instance.persistence) || void 0 === Px || Px.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Px
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == gP ? void 0 : gP.visibilityState) && ("visible" === gP.visibilityState && (this.Je = !0), this.Vt("window " + gP.visibilityState, {}))
          }, this.Je = null == px || px;
          const {
            sessionId: gx,
            windowId: Zx,
            sessionStartTimestamp: Px
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = gx, this.je = Zx, this._sessionStartTimestamp = Px, this.et = new hb(this._instance), this.Y = new qb(this._instance), this.tt = new nb(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || pf.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new lF(this._instance)
        }
        setDocumentWasEverVisible(xx) {
          xx && (this.Je = !0)
        }
        get ln() {
          var xx, px, gx, Zx, Px, Ux, bx, Fx, fx;
          const zx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.masking,
            kx = {
              maskAllInputs: null === (px = this._instance.config.session_recording) || void 0 === px ? void 0 : px.maskAllInputs,
              maskTextSelector: null === (gx = this._instance.config.session_recording) || void 0 === gx ? void 0 : gx.maskTextSelector,
              blockSelector: null === (Zx = this._instance.config.session_recording) || void 0 === Zx ? void 0 : Zx.blockSelector,
              maskAllElementAttributes: null === (Px = this._instance.config.session_recording) || void 0 === Px ? void 0 : Px.maskAllElementAttributes
            },
            sx = null !== (Ux = null == kx ? void 0 : kx.maskAllInputs) && void 0 !== Ux ? Ux : null == zx ? void 0 : zx.maskAllInputs,
            ax = null !== (bx = null == kx ? void 0 : kx.maskTextSelector) && void 0 !== bx ? bx : null == zx ? void 0 : zx.maskTextSelector,
            wx = null !== (Fx = null == kx ? void 0 : kx.blockSelector) && void 0 !== Fx ? Fx : null == zx ? void 0 : zx.blockSelector,
            Nx = null !== (fx = null == kx ? void 0 : kx.maskAllElementAttributes) && void 0 !== fx ? fx : null == zx ? void 0 : zx.maskAllElementAttributes;
          return aP(sx) && aP(ax) && aP(wx) && aP(Nx) ? void 0 : {
            maskAllInputs: null == sx || sx,
            maskTextSelector: ax,
            blockSelector: wx,
            maskAllElementAttributes: Nx
          }
        }
        un() {
          var xx;
          if (this.xe) return;
          const px = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.masking;
          if (lP(px)) return;
          const gx = this._instance.config.session_recording,
            Zx = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((xx => {
              const Zx = null == gx ? void 0 : gx[xx],
                Px = px[xx];
              return !aP(Zx) && Zx !== Px
            }));
          0 !== Zx.length && (this.xe = !0, pf.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Zx.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == gx ? void 0 : gx.maskAllInputs,
              maskTextSelector: null == gx ? void 0 : gx.maskTextSelector,
              blockSelector: null == gx ? void 0 : gx.blockSelector,
              maskAllElementAttributes: null == gx ? void 0 : gx.maskAllElementAttributes
            },
            project: px
          }))
        }
        get cn() {
          var xx;
          return dP(null === (xx = this._instance.config.session_recording.canvasCapture) || void 0 === xx ? void 0 : xx.resolutionScale, .1, 1, yP("canvas recording resolution scale"), 1)
        }
        get dn() {
          var xx, px, gx, Zx, Px, Ux, bx;
          const Fx = this._instance.config.session_recording.captureCanvas,
            fx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.canvasRecording,
            zx = null !== (px = null !== (gx = null == Fx ? void 0 : Fx.recordCanvas) && void 0 !== gx ? gx : null == fx ? void 0 : fx.enabled) && void 0 !== px && px,
            kx = null !== (Zx = null !== (Px = null == Fx ? void 0 : Fx.canvasFps) && void 0 !== Px ? Px : null == fx ? void 0 : fx.fps) && void 0 !== Zx ? Zx : 4;
          let sx = null !== (Ux = null !== (bx = null == Fx ? void 0 : Fx.canvasQuality) && void 0 !== bx ? bx : null == fx ? void 0 : fx.quality) && void 0 !== Ux ? Ux : .4;
          if ("string" == typeof sx) {
            const xx = parseFloat(sx);
            sx = isNaN(xx) ? .4 : xx
          }
          return {
            enabled: zx,
            fps: dP(kx, 0, 12, yP("canvas recording fps"), 4),
            quality: dP(sx, 0, 1, yP("canvas recording quality"), .4)
          }
        }
        get hn() {
          var xx;
          const px = !!(null === (xx = this.ne) || void 0 === xx ? void 0 : xx.consoleLogRecordingEnabled),
            gx = this._instance.config.enable_recording_console_log;
          return null != gx ? gx : px
        }
        get bs() {
          var xx, px, gx;
          const Zx = null === (xx = this.ne) || void 0 === xx ? void 0 : xx.networkPayloadCapture,
            Px = {
              recordHeaders: null === (px = this._instance.config.session_recording) || void 0 === px ? void 0 : px.recordHeaders,
              recordBody: null === (gx = this._instance.config.session_recording) || void 0 === gx ? void 0 : gx.recordBody
            },
            Ux = (null == Px ? void 0 : Px.recordHeaders) || (null == Zx ? void 0 : Zx.recordHeaders),
            bx = (null == Px ? void 0 : Px.recordBody) || (null == Zx ? void 0 : Zx.recordBody),
            Fx = xf(this._instance.config.capture_performance),
            fx = xf(null == Zx ? void 0 : Zx.capturePerformance),
            zx = !!(cP(Fx) ? Fx : fx);
          return Ux || bx || zx ? {
            recordHeaders: Ux,
            recordBody: bx,
            recordPerformance: zx
          } : void 0
        }
        vn() {
          var xx, px;
          const gx = [],
            Px = null === (xx = UP.__PosthogExtensions__) || void 0 === xx || null === (xx = xx.rrwebPlugins) || void 0 === xx ? void 0 : xx.getRecordConsolePlugin;
          Px && this.hn && gx.push(Px());
          const Ux = null === (px = UP.__PosthogExtensions__) || void 0 === px || null === (px = px.rrwebPlugins) || void 0 === px ? void 0 : px.getRecordNetworkPlugin;
          if (this.bs && kP(Ux))
            if (!QP.includes(ZP.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const xx = kP(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              gx.push(Ux(Zx(Zx({}, ((xx, px, gx) => {
                const Px = {
                    payloadSizeLimitBytes: xU.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...xU.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...px.payloadHostDenyList || [], ...xU.payloadHostDenyList]
                  },
                  Ux = !1 !== xx.session_recording.recordHeaders && px.recordHeaders,
                  bx = !1 !== xx.session_recording.recordBody && px.recordBody,
                  Fx = !1 !== xx.capture_performance && px.recordPerformance,
                  fx = (xx => {
                    const px = AP(xx);
                    return xx => ((null == xx ? void 0 : xx.requestBody) && (xx.requestBody = bU(xx.requestBody, xx.requestHeaders, px, "Request")), (null == xx ? void 0 : xx.responseBody) && (xx.responseBody = bU(xx.responseBody, xx.responseHeaders, px, "Response")), xx)
                  })(Px),
                  zx = px => {
                    return fx(((xx, px, gx) => {
                      var Zx;
                      if (null == gx ? void 0 : gx(xx.name)) return;
                      const Px = KP(xx.name);
                      let Ux = 0 === px.indexOf("http") ? null === (Zx = KP(px)) || void 0 === Zx ? void 0 : Zx.pathname : px;
                      "/" === Ux && (Ux = "");
                      const bx = null == Px ? void 0 : Px.pathname.replace(Ux || "", "");
                      return Px && bx && UU.some((xx => 0 === bx.indexOf(xx))) ? void 0 : xx
                    })((PU((Zx = px).requestHeaders), PU(Zx.responseHeaders), Zx), xx.api_host, gx));
                    var Zx
                  },
                  kx = kP(xx.session_recording.maskNetworkRequestFn);
                return kx && kP(xx.session_recording.maskCapturedNetworkRequestFn) ? XP.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : kx && (xx.session_recording.maskCapturedNetworkRequestFn = px => {
                  const gx = xx.session_recording.maskNetworkRequestFn({
                    url: px.name
                  });
                  return !gx && px.isInitial ? gx : Zx(Zx({}, px), {}, {
                    name: null == gx ? void 0 : gx.url
                  })
                }), Px.maskRequestFn = kP(xx.session_recording.maskCapturedNetworkRequestFn) ? px => {
                  var gx, Zx;
                  const Px = zx(px);
                  if (!Px) return;
                  const Ux = Px.isInitial ? {
                      name: "",
                      entryType: Px.entryType,
                      startTime: Px.startTime,
                      duration: Px.duration,
                      endTime: Px.endTime,
                      timeOrigin: Px.timeOrigin,
                      timestamp: Px.timestamp,
                      isInitial: !0
                    } : void 0,
                    bx = null === (gx = (Zx = xx.session_recording).maskCapturedNetworkRequestFn) || void 0 === gx ? void 0 : gx.call(Zx, Px);
                  return lP(bx) && Ux ? (fU.add(Ux), Ux) : null != bx ? bx : void 0
                } : xx => function(xx) {
                  if (!aP(xx)) return xx.requestBody = FU(xx.requestBody, "Request"), xx.responseBody = FU(xx.responseBody, "Response"), xx
                }(zx(xx)), Zx(Zx(Zx({}, xU), Px), {}, {
                  recordHeaders: Ux,
                  recordBody: bx,
                  recordPerformance: Fx,
                  recordInitialRequests: Fx,
                  streamNetworkBody: !0 === xx.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.bs, xx)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else pf.info("NetworkCapture not started because we are on localhost.");
          return gx
        }
        pn(xx) {
          return this._instance.config.disable_capture_url_hashes ? qP(xx) : xx
        }
        mn(xx) {
          const px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? qP(xx) : this.pn(xx),
            gx = this._instance.config.mask_personal_data_properties ? [...CF, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(xx, px) {
            if (!xx || !px || !px.length) return xx;
            const gx = xx.split("#"),
              Zx = gx[1],
              Px = (gx[0] || "").split("?"),
              Ux = Px[1],
              bx = Px[0],
              Fx = (Ux || "").split("&"),
              fx = [];
            for (let kx = 0; Fx.length > kx; kx++) {
              const xx = Fx[kx].split("=");
              zP(xx) && (px.includes(xx[0]) ? fx.push(xx[0] + "=<masked>") : fx.push(Fx[kx]))
            }
            let zx = bx;
            return null != Ux && (zx += "?" + fx.join("&")), null != Zx && (zx += "#" + Zx), zx
          }(px, gx))
        }
        gn(xx) {
          const px = this._instance.config.session_recording;
          if (px.maskCapturedNetworkRequestFn) {
            var gx;
            const Zx = px.maskCapturedNetworkRequestFn({
              name: xx
            });
            return null !== (gx = null == Zx ? void 0 : Zx.name) && void 0 !== gx ? gx : null == Zx ? void 0 : Zx.url
          }
          if (px.maskNetworkRequestFn) {
            const gx = px.maskNetworkRequestFn({
              url: xx
            });
            return null == gx ? void 0 : gx.url
          }
          return xx
        }
        yn(xx) {
          try {
            return xx.rrwebMethod(), !0
          } catch (px) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: xx.enqueuedAt || Date.now(),
              attempt: xx.attempt + 1,
              rrwebMethod: xx.rrwebMethod
            }) : pf.warn("could not emit queued rrweb event.", px, xx), !1
          }
        }
        Vt(xx, px) {
          return this.yn(Zf((() => Uf().addCustomEvent(xx, px))))
        }
        bn() {
          var xx;
          return this.ae && !0 === (null === (xx = this._instance.config.session_recording) || void 0 === xx ? void 0 : xx.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(xx) {
          if (!this.bn()) return !1;
          try {
            const px = Uf();
            return !!px && (px.addCustomEvent("$json_ld", xx), this.bn())
          } catch (xx) {
            return !1
          }
        }
        kn() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var px;
            return null === (px = this._n) || void 0 === px ? void 0 : px.scan(xx)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !xP) return;
            const xx = new URL(xP.location.href),
              px = this.mn(xx.origin + xx.pathname + xx.search);
            this.xn !== px && (this.xn = px, this.Vt("$url_changed", {
              href: px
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
          return this.yn(Zf((() => Uf().takeFullSnapshot())))
        }
        get In() {
          var xx, px, gx;
          if ((null === (xx = this.re) || void 0 === xx ? void 0 : xx.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Zx;
            const xx = null === (Zx = this._instance.config.session_recording) || void 0 === Zx ? void 0 : Zx.trigger_pending_buffer_interval_millis;
            return IP(xx) && Number.isFinite(xx) && xx >= 1e3 && 36e5 >= xx ? xx : 6e4
          }
          return null !== (px = null === (gx = this._instance.config.session_recording) || void 0 === gx ? void 0 : gx.full_snapshot_interval_millis) && void 0 !== px ? px : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (xx = this._n) || void 0 === xx || xx.scan(), clearInterval(this.Tn), pf.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var xx;
          this.Y.urlBlocked && (null === (xx = this._n) || void 0 === xx || xx.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), pf.info("recording resumed"))
        }
        $n(xx, px) {
          var gx;
          if ("event" === xx && this.Rn(), !this.ue && (null === (gx = this.re) || void 0 === gx ? void 0 : gx.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Zx, Px;
              const gx = "url" === xx ? MU : GU;
              null === (Zx = this._instance.persistence) || void 0 === Zx || Zx.register({
                [gx]: this.sessionId
              }), null === (Px = this.re) || void 0 === Px || Px.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(xx + "_trigger_matched", {
                ["url" === xx ? "matchedUrl" : "matchedEvent"]: px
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
          let px;
          try {
            px = sP(xx) ? xx : JSON.parse(xx)
          } catch (xx) {
            return void pf.warn("persisted remote config for session recording is invalid and will be ignored", xx)
          }
          if (!this.isStarted && !this.Ue) {
            var gx;
            const Zx = null !== (gx = px.cache_timestamp) && void 0 !== gx ? gx : Date.now();
            if (Date.now() - Zx > 36e5) return void pf.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Zx,
              persistedConfig: xx
            })
          }
          return px
        }
        On(xx, px, gx) {
          this._instance.get_property(xx) && (px(), gx())
        }
        start(xx) {
          var px, gx;
          const Zx = this.ne;
          if (!Zx) return void pf.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const xx = !1 !== this.de && !this.we;
            this.Ke(xx ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = xx, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Px,
            windowId: Ux,
            sessionStartTimestamp: bx
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Px, this.je = Ux, this._sessionStartTimestamp = bx, this.Ln(), null === (px = this._instance.persistence) || void 0 === px || px.unregister("$debug_first_full_snapshot_timestamp"), (null == Zx ? void 0 : Zx.endpoint) && (this.oe = null == Zx ? void 0 : Zx.endpoint), this.re = 2 === (null == Zx ? void 0 : Zx.version) && (null == Zx ? void 0 : Zx.triggerGroups) && Zx.triggerGroups.length > 0 ? new TF(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new LF(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Zx), null === (gx = this.Wt) || void 0 === gx || gx.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((xx, px) => this.$n(xx, px))), this.On(KU, (() => {
            this.overrideSampling()
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(KU)
          })), this.On(WU, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(WU)
          })), this.On(OU, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(OU)
          })), this.On(tU, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var xx;
            return null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.unregister(tU)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (JP(xP, "beforeunload", this.Ze), JP(xP, "pagehide", this.en), JP(xP, "offline", this.nn), JP(xP, "online", this.rn), JP(gP, "visibilitychange", this.sn), !this.De && kP(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && kP(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((xx, px, gx) => {
              var Zx;
              null === (Zx = this.Ne) || void 0 === Zx || Zx.call(this), this.Ne = void 0, this.qe(xx, px, gx)
            }))
          })) : kP(this.Yt.on) || pf.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), lP(this.Le) && (this.Le = this._instance.on("eventCaptured", (xx => {
            try {
              if ("$pageview" === xx.event) {
                const px = (null == xx ? void 0 : xx.properties.$current_url) ? this.mn(xx.properties.$current_url) : "";
                if (!px) return;
                this.Vt("$pageview", {
                  href: px
                })
              }
            } catch (xx) {
              pf.error("Could not add $pageview to rrweb session", xx)
            }
          }))), "active" === this.status && this.qt(xx || "recording_initialized"))
        }
        Fn() {
          var xx, px, gx, Zx, Px, Ux;
          null == xP || xP.removeEventListener("beforeunload", this.Ze), null == xP || xP.removeEventListener("pagehide", this.en), null == xP || xP.removeEventListener("offline", this.nn), null == xP || xP.removeEventListener("online", this.rn), null == gP || gP.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (xx = this.Le) || void 0 === xx || xx.call(this), this.Le = void 0, null === (px = this.Wt) || void 0 === px || px.call(this), this.Wt = void 0, null === (gx = this.De) || void 0 === gx || gx.call(this), this.De = void 0, null === (Zx = this.Fe) || void 0 === Zx || Zx.call(this), this.Fe = void 0, null === (Px = this.Ne) || void 0 === Px || Px.call(this), this.Ne = void 0, null === (Ux = this.re) || void 0 === Ux || Ux.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var xx, px;
          null === (xx = this.Bn) || void 0 === xx || xx.stop(), this.ce = [], null === (px = this._n) || void 0 === px || px.stop(), this._n = void 0, this.ae = !1;
          try {
            var gx;
            null === (gx = this.se) || void 0 === gx || gx.call(this)
          } catch (xx) {
            pf.warn("could not stop rrweb", xx)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const xx = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            xx === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), pf.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), pf.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), pf.info("stopped")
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
            var px, gx;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (px = Pf()) || void 0 === px || null === (gx = px.resetSnapshotCostState) || void 0 === gx || gx.call(px), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(xx ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(xx) {
          let {
            preserveLogDedup: px = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !aP(xx), this.Hn = xx, aP(xx)) return void(px || (this.Vn = void 0));
          if (this.Ue) return;
          const gx = `${this.sessionId}:${xx}`;
          gx !== this.Vn && (this.Vn = gx, pf.info(`holding buffer: ${xx}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: xx = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, xx && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), pf.info("discarded")
        }
        Qn(xx, px, gx, Zx, Px) {
          if (-1 === gx) return this.me += 1, void pf.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Ux = {
            $snapshot_bytes: gx,
            $snapshot_data: px,
            $session_id: Zx,
            $window_id: Px
          };
          "disabled" !== this.status ? (this.Zn(xx, Zx), this.Jn(Ux)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (xx) {
            this.Se || (this.Se = !0, pf.error("could not track full snapshot cost", xx))
          }
        }
        Xn() {
          var xx, px;
          const gx = null === (xx = Pf()) || void 0 === xx || null === (px = xx.getLastSnapshotCost) || void 0 === px ? void 0 : px.call(xx);
          gx && gx !== this.Wn && (this.Wn = gx, 500 > gx.durationMs || pf.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(gx.durationMs),
            stylesheetMs: Math.round(gx.stylesheetMs),
            nodeCount: gx.nodeCount,
            cssRuleCount: gx.cssRuleCount,
            nonDeferrableCssRuleCount: gx.nonDeferrableCssRuleCount,
            deferredStylesheetCount: gx.deferredStylesheetCount
          }))
        }
        Zn(xx, px) {
          2 !== xx.type ? 3 === xx.type && (aP(this.Te) || this.Te === px || this.Re === px || (this.Re = px, pf.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: px
          }), this.jt())) : this.Te = px
        }
        Yn(xx) {
          xx.counted && xx.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), xx.counted = !1, this.Ae = this.Ae.filter((px => px !== xx))
        }
        ti(xx, px, gx) {
          xx.processed || xx.generation !== this.Oe || (xx.processed = !0, this.Qn(xx.event, px, gx, xx.targetSessionId, xx.targetWindowId))
        }
        ei(xx) {
          try {
            let px, gx = xx.event;
            if (xx.compressionEnabled) try {
              ({
                event: gx,
                size: px
              } = hf(xx.event))
            } catch (xx) {
              pf.warn("could not process queued compression event - will use uncompressed event", xx)
            }
            aP(px) && (px = Hb(xx.event));
            try {
              this.ti(xx, gx, px)
            } catch (xx) {
              pf.warn("could not capture queued compression event", xx)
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
              pf.warn("could not drain queued compression event", xx)
            }
          }))
        }
        ni(xx, px, gx, Zx) {
          var Px = this;
          const bx = {
            event: xx,
            compressionEnabled: px,
            targetSessionId: gx,
            targetWindowId: Zx,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(bx), this.$e += 1;
          const Fx = (fx = Ux((function*() {
            try {
              if (bx.processed) return;
              let gx, Zx;
              try {
                const Px = px ? vf(xx) ? yield function(xx) {
                  return nf.apply(this, arguments)
                }(xx): hf(xx): {
                  event: xx,
                  size: Hb(xx)
                };
                gx = Px.event, Zx = Px.size
              } catch (px) {
                pf.warn("could not process queued compression event - will use uncompressed event", px), gx = xx, Zx = Hb(xx)
              }
              Px.ti(bx, gx, Zx)
            } finally {
              Px.Yn(bx)
            }
          })), function() {
            return fx.apply(this, arguments)
          });
          var fx;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Fx) : Fx()
        }
        onRRwebEmit(xx) {
          var px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !xx || !sP(xx)) return;
          if (4 === xx.type) {
            const px = this.mn(xx.data.href);
            if (this.xn = px, !px) return;
            xx.data.href = px
          } else this.Sn();
          if (null === (px = this.re) || void 0 === px || px.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((xx, px) => this.$n(xx, px))), this.Y.urlBlocked && (5 !== (kx = xx).type || "recording paused" !== kx.data.tag)) return;
          2 === xx.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (sx = this.Bn) || void 0 === sx || sx.reset(), null === (ax = this._instance.persistence) || void 0 === ax || ax.register_once({
            $debug_first_full_snapshot_timestamp: xx.timestamp
          }, void 0));
          const wx = 2 === xx.type && (null === (gx = this.re) || void 0 === gx ? void 0 : gx.hasPendingTriggers(this.sessionId));
          wx && this.ii();
          const Nx = this.Bn ? this.Bn.throttleMutations(xx) : xx;
          if (!Nx) return void(!0 === this.de && this.he++);
          const lx = function(xx) {
              const px = xx;
              if (px && sP(px) && 6 === px.type && sP(px.data) && "rrweb/console@1" === px.data.plugin) {
                px.data.payload.payload.length > 10 && (px.data.payload.payload = px.data.payload.payload.slice(0, 10), px.data.payload.payload.push("...[truncated]"));
                const gx = [];
                for (let xx = 0; px.data.payload.payload.length > xx; xx++) gx.push(px.data.payload.payload[xx] && px.data.payload.payload[xx].length > 2e3 ? px.data.payload.payload[xx].slice(0, 2e3) + "...[truncated]" : px.data.payload.payload[xx]);
                return px.data.payload.payload = gx, xx
              }
              return xx
            }(Nx),
            Ix = function(xx) {
              return Tf(xx) ? xx.data.payload : null
            }(lx),
            cx = function(xx) {
              return Cf(xx) ? xx.data.payload : null
            }(lx),
            vx = function(xx) {
              return Lf(xx) ? xx.data.payload : null
            }(lx);
          Ix || cx ? (null == Ix ? void 0 : Ix.lastActivityTimestamp) && (lx.timestamp = Ix.lastActivityTimestamp) : (null == vx ? void 0 : vx.sessionId) || this.ri(lx);
          const dx = null !== (Zx = null !== (Px = null !== (Ux = null == Ix ? void 0 : Ix.currentSessionId) && void 0 !== Ux ? Ux : null == cx ? void 0 : cx.nextSessionId) && void 0 !== Px ? Px : null == vx ? void 0 : vx.sessionId) && void 0 !== Zx ? Zx : this.Xt,
            Yx = null !== (bx = null !== (Fx = null !== (fx = null == Ix ? void 0 : Ix.currentWindowId) && void 0 !== fx ? fx : null == cx ? void 0 : cx.nextWindowId) && void 0 !== Fx ? Fx : null == vx ? void 0 : vx.windowId) && void 0 !== bx ? bx : this.je;
          if (!0 === this.de && ! function(xx) {
              return Lf(xx) || Tf(xx) || Cf(xx)
            }(lx)) return void(function(xx) {
            return 2 === xx.type || 4 === xx.type || 3 === xx.type && 9 !== xx.data.source
          }(lx) && this.he++);
          2 === lx.type && (this.he = 0), vx && (lx.timestamp = vx.lastActivityTimestamp + vx.threshold);
          const qx = this.ae;
          this.ae = !0, wx ? this.kn(!0) : qx || this.kn();
          const hx = null === (zx = this._instance.config.session_recording.compress_events) || void 0 === zx || zx;
          if (5 === lx.type && "$json_ld" === lx.data.tag) {
            let px;
            try {
              px = xP ? this.mn(xP.location.href) : void 0
            } catch (xx) {}
            lx.data.href = px
          }
          if (this.$e > 0 || hx && vf(lx)) return void this.ni(lx, hx, dx, Yx);
          const {
            event: nx,
            size: ox
          } = hx ? hf(lx) : {
            event: lx,
            size: Hb(lx)
          };
          this.Qn(lx, nx, ox, dx, Yx)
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
          }) : Pb
        }
        log(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var gx;
          null === (gx = this._instance.sessionRecording) || void 0 === gx || gx.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: px,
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
            const px = null == xP || null === (xx = xP.location) || void 0 === xx ? void 0 : xx.href;
            if (!px) return;
            const gx = this.mn(px);
            if (!gx) return;
            return new URL(gx).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((xx => 5 === (null == xx ? void 0 : xx.type) && !Tf(xx) && !Cf(xx)))
        }
        li() {
          var xx, px;
          return null !== (xx = null === (px = this.re) || void 0 === px ? void 0 : px.getPendingTriggerConditions(this.sessionId)) && void 0 !== xx ? xx : []
        }
        ui(xx) {
          if ("buffering" !== xx) return aP(this.ci) || this._instance.register_for_session({
            [jU]: []
          }), void(this.ci = void 0);
          const px = this.li();
          if (0 === px.length) return aP(this.ci) || this._instance.register_for_session({
            [jU]: []
          }), void(this.ci = void 0);
          const gx = px.join(", "),
            Zx = `${this.sessionId}:${gx}`;
          Zx !== this.ci && (this.ci = Zx, this._instance.register_for_session({
            [jU]: px
          }), pf.info(`buffering: ${gx}`))
        }
        di() {
          var xx;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (xx = this._instance.persistence) || void 0 === xx ? void 0 : xx.hi) && wF.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, wF.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const xx = wF.Dt(this.an);
          wF.Pt(this.an), sP(xx) && zP(xx.data) && 0 !== xx.data.length && zP(xx.sizes) && xx.sizes.length === xx.data.length && IP(xx.size) && xx.sessionId === this.Xt && xx.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = xx))
        }
        Ye() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var px;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (xx && this.fi(), this.Rt);
          const gx = this.Rt;
          null === (px = this.re) || void 0 === px || px.ensureSamplingDecision(this.sessionId);
          const Px = this.Ge(),
            Ux = this.status;
          if (this.ui(Ux), "buffering" === Ux || "paused" === Ux || "disabled" === Ux || Px) return !xx || "active" !== Ux && "sampled" !== Ux || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== gx) return this.Rt;
          if (gx.data.length > 0) {
            var bx;
            const xx = this.oi();
            eb(gx).forEach((px => {
              try {
                var gx;
                null === (gx = this.Be) || void 0 === gx || gx.trackSize(px.sessionId, px.size), this.mi(Zx(Zx(Zx(Zx({
                  $snapshot_bytes: px.size,
                  $snapshot_data: px.data,
                  $session_id: px.sessionId,
                  $window_id: px.windowId,
                  $lib: NF.LIB_NAME,
                  $lib_version: NF.LIB_VERSION,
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
                pf.warn("could not capture snapshot chunk - skipping it", xx)
              }
            })), aP(this.pi) || (wF.Pt(this.an), this.pi = void 0), null === (bx = this.re) || void 0 === bx || bx.onFlushComplete()
          }
          return this.tn()
        }
        Jn(xx) {
          var px;
          const gx = 2 + ((null === (px = this.Rt) || void 0 === px ? void 0 : px.data.length) || 0),
            Zx = xx.$session_id,
            Px = this.Rt.sessionId !== Zx;
          if (Px || !0 !== this.de && !this.ge && this.Rt.size + xx.$snapshot_bytes + gx > 943718.4) {
            const px = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== px) return;
            Px && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Zx, this.Rt.windowId = xx.$window_id
          }
          this.ge && (this.be || this.Rt.size + xx.$snapshot_bytes + gx > 943718.4) ? this.be = !0 : (this.Rt.size += xx.$snapshot_bytes, this.Rt.data.push(xx.$snapshot_data), this.Rt.sizes.push(xx.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var xx, px;
          const gx = null === (xx = this.Rt) || void 0 === xx ? void 0 : xx.data[(null === (px = this.Rt) || void 0 === px ? void 0 : px.data.length) - 1];
          return gx ? gx.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let xx = -1;
          for (let px = this.Rt.data.length - 1; px >= 0; px--)
            if (4 === this.Rt.data[px].type) {
              xx = px;
              break
            } return 0 > xx ? this.tn() : (this.Rt.data = this.Rt.data.slice(xx), this.Rt.sizes = this.Rt.sizes.slice(xx), this.Rt.size = this.Rt.sizes.reduce(((xx, px) => xx + px), 0), this.Rt)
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
        qt(xx, px) {
          this._instance.register_for_session({
            [Zb]: xx
          }), pf.info(xx.replace("_", " "), px), "session_id_changed" !== xx && this.Vt("$recording_started", Zx({
            reason: xx
          }, px))
        }
        gi(xx) {
          var px;
          return 3 === xx.type && -1 !== gf.indexOf(null === (px = xx.data) || void 0 === px ? void 0 : px.source)
        }
        ri(xx) {
          const px = this.gi(xx);
          px || !0 === this.de || xx.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: xx.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: gx,
            sessionId: Zx
          } = this.Yt.checkAndGetSessionAndWindowId(!px, xx.timestamp);
          let Px = !1;
          if (px && (this.le = xx.timestamp, this.de)) {
            const px = "unknown" === this.de;
            this.de = !1, px || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: xx.type
            }), Px = !0)
          }
          const Ux = this.Xt !== Zx,
            bx = this.je !== gx;
          if (this.je = gx, this.Xt = Zx, Ux || bx) {
            const xx = Ux && !1 !== this.de;
            xx && (this.de = "unknown"), this.He(xx)
          } else if (px && this.Rn(), Px) {
            var Fx;
            const xx = ["sampled", "active"].includes(this.status) || (null === (Fx = this.re) || void 0 === Fx ? void 0 : Fx.hasPendingTriggers(this.sessionId));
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
            [pb]: this.yi,
            [gb]: this._e
          }
        }
        get yi() {
          var xx, px, gx;
          return !!this.se && (null === (xx = null === (px = Uf()) || void 0 === px || null === (gx = px.isRecording) || void 0 === gx ? void 0 : gx.call(px)) || void 0 === xx || xx)
        }
        Dn() {
          var xx;
          if (this.se) return;
          this._e = !0;
          const px = {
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
            gx = this._instance.config.session_recording;
          for (const [kx, sx] of Object.entries(gx || {}))
            if (kx in px)
              if ("maskInputOptions" === kx) px.maskInputOptions = Zx({
                password: !0
              }, sx);
              else if ("sampling" === kx) {
            const xx = null != sx ? sx : {},
              gx = {};
            aP(xx.mousemove) || (gx.mousemove = xx.mousemove), aP(xx.mouseInteraction) || (gx.mouseInteraction = xx.mouseInteraction), px.sampling = gx
          } else px[kx] = sx;
          var Px, Ux, bx, Fx;
          !0 === (null == gx ? void 0 : gx.captureJsonLd) && !0 !== px.slimDOMOptions && "all" !== px.slimDOMOptions && (px.slimDOMOptions = Zx(Zx({}, px.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (px.recordCanvas = !0, px.sampling = Zx(Zx({}, px.sampling), {}, {
            canvas: this.dn.fps
          }), px.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, px.canvasResolutionScale = this.cn, px.canvasMasking = {
            configured: () => {
              var xx;
              return kP(null === (xx = this._instance.config.session_recording) || void 0 === xx || null === (xx = xx.canvasCapture) || void 0 === xx ? void 0 : xx.maskRegionsFn)
            },
            regionsFn: xx => {
              var px;
              const gx = null === (px = this._instance.config.session_recording) || void 0 === px || null === (px = px.canvasCapture) || void 0 === px ? void 0 : px.maskRegionsFn;
              if (kP(gx)) try {
                var Zx;
                return null !== (Zx = gx(xx)) && void 0 !== Zx ? Zx : null
              } catch (xx) {
                return this.Ie || (this.Ie = !0, pf.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", xx)), null
              }
            }
          }), this.ln && (px.maskAllInputs = null === (Px = this.ln.maskAllInputs) || void 0 === Px || Px, px.maskTextSelector = null !== (Ux = this.ln.maskTextSelector) && void 0 !== Ux ? Ux : void 0, px.blockSelector = null !== (bx = this.ln.blockSelector) && void 0 !== bx ? bx : void 0, px.maskAllElementAttributes = null !== (Fx = this.ln.maskAllElementAttributes) && void 0 !== Fx && Fx), px.maskAllElementAttributes && px.maskAttributeFn && (px.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, pf.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const fx = Uf();
          if (!fx) return void pf.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (xx = this.Bn) && void 0 !== xx ? xx : new sF(fx, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (xx, px) => {
              const gx = `Too many mutations on node '${xx}'. Rate limiting. This could be due to SVG animations or something similar`;
              pf.info(gx, {
                node: px
              }), this.log("[SessionRecording] " + gx, "warn")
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
          const zx = this.vn();
          if (this.se = fx(Zx(Zx({
              emit: xx => {
                this.onRRwebEmit(xx)
              },
              plugins: zx,
              errorHandler: (xx, px) => "rrweb" === px && (this.Me || (this.Me = !0, pf.error("rrweb internal error - recording will continue but may be incomplete", xx)), !0)
            }, px), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void pf.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == gx ? void 0 : gx.captureJsonLd) && gP && (null == xP ? void 0 : xP.MutationObserver) && !this._n && (this._n = function(xx, px, gx) {
            const Zx = new WeakMap,
              Px = gx.getCaptureState || (() => !0);
            let Ux = HF;
            const bx = function(xx, px) {
                const gx = px.attributeFilter;
                return px.maskAllElementAttributes || px.maskAttributeFn || (null == gx ? void 0 : gx.length) && !gx.includes("id") ? XF : gx => {
                  const Zx = xx.getElementById(gx);
                  return !!Zx && "SCRIPT" !== Zx.nodeName && (!px.isRecordedElement || px.isRecordedElement(Zx)) && !RF(Zx, px.blockClass, px.blockSelector)
                }
              }(xx, gx),
              Fx = px => {
                try {
                  const Fx = Px();
                  if (!Ux || !1 === Fx || !px.isConnected || px.ownerDocument !== xx || function(xx, px) {
                      return RF(xx, px.blockClass, px.blockSelector) || RF(xx, px.maskTextClass, px.maskTextSelector)
                    }(px, gx)) return;
                  const fx = function(xx) {
                    let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XF,
                      gx = arguments.length > 2 ? arguments[2] : void 0;
                    if (!xx || xx.length > HF) return null;
                    try {
                      const Zx = JSON.parse(xx),
                        Px = {
                          maskUrl: gx,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Ux = zP(Zx) ? Zx.map((xx => mF(xx, px, Px))) : mF(Zx, px, Px);
                      if (Px.exceeded || NP(Ux) || zP(Ux) && (!Ux.length || Ux.some(NP))) return null;
                      const bx = JSON.stringify(Ux);
                      return bx.length > 2e4 ? null : [Ux, bx]
                    } catch (xx) {
                      return null
                    }
                  }(px.text, bx, gx.maskUrl);
                  if (!fx) return void Zx.delete(px);
                  const [zx, kx] = fx;
                  if (NP(Fx)) return void Zx.set(px, kx);
                  if (Zx.get(px) !== kx) {
                    if (kx.length > Ux) return void(Ux = 0);
                    gx.emit(zx) && (Zx.set(px, kx), Ux -= kx.length)
                  }
                } catch (xx) {
                  return
                }
              };
            try {
              const gx = new px((xx => {
                try {
                  if (!Ux || !1 === Px()) return;
                  const px = xx => {
                    for (const px of AF(xx)) Fx(px)
                  };
                  for (const gx of xx)
                    if ("childList" === gx.type) EF(gx.target) && Fx(gx.target), gx.addedNodes.forEach(px);
                    else if ("characterData" === gx.type) {
                    const xx = gx.target.parentNode;
                    xx && EF(xx) && Fx(xx)
                  } else "attributes" === gx.type && EF(gx.target) && Fx(gx.target)
                } catch (xx) {
                  return
                }
              }));
              return gx.observe(xx, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Ux && !1 !== Px() && AF(xx.documentElement).forEach((xx => {
                    px && Zx.delete(xx), Fx(xx)
                  }))
                },
                stop: () => gx.disconnect()
              }
            } catch (xx) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(gP, xP.MutationObserver, {
            maskUrl: xx => this.mn(xx),
            attributeFilter: px.attributeFilter,
            blockClass: px.blockClass,
            blockSelector: px.blockSelector,
            isRecordedElement: xx => fx.mirror.getId(xx) > 0,
            maskAllElementAttributes: px.maskAllElementAttributes,
            maskAttributeFn: px.maskAttributeFn,
            maskTextClass: px.maskTextClass,
            maskTextSelector: px.maskTextSelector,
            getCaptureState: () => {
              var xx;
              return !0 !== (null === (xx = this._instance.config.session_recording) || void 0 === xx ? void 0 : xx.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: xx => this.wn(xx)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = cP(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: px,
            activePlugins: zx.map((xx => null == xx ? void 0 : xx.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(xx, px) {
          return this.Vt(xx, px)
        }
      };
      UP.__PosthogExtensions__ = UP.__PosthogExtensions__ || {}, UP.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: xx => ({
          name: "rrweb/console@1",
          observer: AZ,
          options: xx
        }),
        getRecordNetworkPlugin: xx => ({
          name: "rrweb/network@1",
          observer: QU,
          options: xx
        })
      }, UP.__PosthogExtensions__.rrweb = {
        record: QZ,
        version: "v2",
        wasMaxDepthReached: () => gg,
        resetMaxDepthState() {
          gg = !1, pg = !1
        },
        getLastSnapshotCost: () => tx,
        getMutationCost: () => Zx({}, Sx),
        getDeferredStylesheetStats: () => Zx({}, ux),
        getDiscardedDurationSamples: () => ex,
        getObserverInitFailures: () => Eg.size ? Array.from(Eg) : void 0,
        resetSnapshotCostState() {
          Jx = 0, Qx = 0, Kx = 0, Bx = 0, ex = 0, Wx = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, tx = null, Ox = null, Vx = [], Mx = 0, Gx = 0, Sx = {
            slowestBatchMs: 0
          }, ux = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, UP.__PosthogExtensions__.initSessionRecording = (xx, px) => new Hf(xx, px)
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);