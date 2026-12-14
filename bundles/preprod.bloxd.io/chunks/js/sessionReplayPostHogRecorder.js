export const id = 70;
export const ids = [70];
export const modules = {
  41902: () => {
    ! function() {
      function pp(op) {
        return (pp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
          return typeof pp
        } : function(pp) {
          return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
        })(op)
      }

      function op(op, gp, Zp) {
        return (gp = function(op) {
          var gp = function(op) {
            if ("object" != pp(op) || !op) return op;
            var gp = op[Symbol.toPrimitive];
            if (void 0 !== gp) {
              var Zp = gp.call(op, "string");
              if ("object" != pp(Zp)) return Zp;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(op)
          }(op);
          return "symbol" == pp(gp) ? gp : gp + ""
        }(gp)) in op ? Object.defineProperty(op, gp, {
          value: Zp,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : op[gp] = Zp, op
      }

      function gp(pp, op) {
        var gp = Object.keys(pp);
        if (Object.getOwnPropertySymbols) {
          var Zp = Object.getOwnPropertySymbols(pp);
          op && (Zp = Zp.filter((function(op) {
            return Object.getOwnPropertyDescriptor(pp, op).enumerable
          }))), gp.push.apply(gp, Zp)
        }
        return gp
      }

      function Zp(pp) {
        for (var Zp = 1; arguments.length > Zp; Zp++) {
          var Tp = null != arguments[Zp] ? arguments[Zp] : {};
          Zp % 2 ? gp(Object(Tp), !0).forEach((function(gp) {
            op(pp, gp, Tp[gp])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(Tp)) : gp(Object(Tp)).forEach((function(op) {
            Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(Tp, op))
          }))
        }
        return pp
      }

      function Tp(pp, op, gp, Zp, Tp, zp, Op) {
        try {
          var Dp = pp[zp](Op),
            ap = Dp.value
        } catch (pp) {
          return void gp(pp)
        }
        Dp.done ? op(ap) : Promise.resolve(ap).then(Zp, Tp)
      }

      function zp(pp) {
        return function() {
          var op = this,
            gp = arguments;
          return new Promise((function(Zp, zp) {
            var Op = pp.apply(op, gp);

            function Dp(pp) {
              Tp(Op, Zp, zp, Dp, ap, "next", pp)
            }

            function ap(pp) {
              Tp(Op, Zp, zp, Dp, ap, "throw", pp)
            }
            Dp(void 0)
          }))
        }
      }
      const Op = ["type"];
      var Dp = function(pp) {
          return pp[pp.DomContentLoaded = 0] = "DomContentLoaded", pp[pp.Load = 1] = "Load", pp[pp.FullSnapshot = 2] = "FullSnapshot", pp[pp.IncrementalSnapshot = 3] = "IncrementalSnapshot", pp[pp.Meta = 4] = "Meta", pp[pp.Custom = 5] = "Custom", pp[pp.Plugin = 6] = "Plugin", pp
        }({}),
        ap = function(pp) {
          return pp[pp.Mutation = 0] = "Mutation", pp[pp.MouseMove = 1] = "MouseMove", pp[pp.MouseInteraction = 2] = "MouseInteraction", pp[pp.Scroll = 3] = "Scroll", pp[pp.ViewportResize = 4] = "ViewportResize", pp[pp.Input = 5] = "Input", pp[pp.TouchMove = 6] = "TouchMove", pp[pp.MediaInteraction = 7] = "MediaInteraction", pp[pp.StyleSheetRule = 8] = "StyleSheetRule", pp[pp.CanvasMutation = 9] = "CanvasMutation", pp[pp.Font = 10] = "Font", pp[pp.Log = 11] = "Log", pp[pp.Drag = 12] = "Drag", pp[pp.StyleDeclaration = 13] = "StyleDeclaration", pp[pp.Selection = 14] = "Selection", pp[pp.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", pp[pp.CustomElement = 16] = "CustomElement", pp
        }({}),
        Bp = function(pp) {
          return pp[pp.MouseUp = 0] = "MouseUp", pp[pp.MouseDown = 1] = "MouseDown", pp[pp.Click = 2] = "Click", pp[pp.ContextMenu = 3] = "ContextMenu", pp[pp.DblClick = 4] = "DblClick", pp[pp.Focus = 5] = "Focus", pp[pp.Blur = 6] = "Blur", pp[pp.TouchStart = 7] = "TouchStart", pp[pp.TouchMove_Departed = 8] = "TouchMove_Departed", pp[pp.TouchEnd = 9] = "TouchEnd", pp[pp.TouchCancel = 10] = "TouchCancel", pp
        }({}),
        Ip = function(pp) {
          return pp[pp.Mouse = 0] = "Mouse", pp[pp.Pen = 1] = "Pen", pp[pp.Touch = 2] = "Touch", pp
        }({}),
        lp = function(pp) {
          return pp[pp["2D"] = 0] = "2D", pp[pp.WebGL = 1] = "WebGL", pp[pp.WebGL2 = 2] = "WebGL2", pp
        }({}),
        bp = function(pp) {
          return pp[pp.Play = 0] = "Play", pp[pp.Pause = 1] = "Pause", pp[pp.Seeked = 2] = "Seeked", pp[pp.VolumeChange = 3] = "VolumeChange", pp[pp.RateChange = 4] = "RateChange", pp
        }({}),
        jp = function(pp) {
          return pp[pp.Document = 0] = "Document", pp[pp.DocumentType = 1] = "DocumentType", pp[pp.Element = 2] = "Element", pp[pp.Text = 3] = "Text", pp[pp.CDATA = 4] = "CDATA", pp[pp.Comment = 5] = "Comment", pp
        }({});

      function qp(pp, op) {
        return -1 !== pp.indexOf(op)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Cp = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Cp.source}`, "i"), new RegExp(Cp.source, "gi"), "0".repeat(32), "0".repeat(16);
      var ip = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Up = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        rp = {};

      function dp(pp) {
        if (rp[pp]) return rp[pp];
        const op = function(pp) {
            var op, gp;
            const Zp = null === (op = globalThis) || void 0 === op || null === (op = op.Zone) || void 0 === op || null === (gp = op.__symbol__) || void 0 === gp ? void 0 : gp.call(op, pp);
            return Zp && globalThis[Zp] ? globalThis[Zp] : void 0
          }(pp) || globalThis[pp],
          gp = op.prototype,
          Zp = pp in ip ? ip[pp] : void 0,
          Tp = Boolean(Zp && Zp.every((pp => {
            var op;
            return Boolean(null === (op = Object.getOwnPropertyDescriptor(gp, pp)) || void 0 === op || null === (op = op.get) || void 0 === op ? void 0 : op.toString().includes("[native code]"))
          }))),
          zp = pp in Up ? Up[pp] : void 0,
          Op = Boolean(zp && zp.every((pp => {
            var op;
            return "function" == typeof gp[pp] && (null === (op = gp[pp]) || void 0 === op ? void 0 : op.toString().includes("[native code]"))
          })));
        if (Tp && Op) return rp[pp] = op.prototype, op.prototype;
        const Dp = document.createElement("iframe");
        Dp.style.display = "none";
        let ap = !1;
        try {
          document.body.appendChild(Dp);
          const Zp = Dp.contentWindow;
          if (!Zp) return op.prototype;
          const Tp = Zp[pp].prototype;
          return Tp ? (qp(Bp = navigator.userAgent, "AppleWebKit") && !qp(Bp, "Chrome") && (Dp.classList.add("rr-block", "ph-no-capture"), Dp.setAttribute("__rrwebUntaintedPrototype", pp), ap = !0), rp[pp] = Tp) : gp
        } catch (pp) {
          return gp
        } finally {
          !ap && Dp.parentNode && document.body.removeChild(Dp)
        }
        var Bp
      }
      var Vp = Object.create(null);

      function vp(pp, op, gp) {
        var Zp;
        const Tp = Vp[pp],
          zp = Tp[gp];
        if (zp) return zp.call(op);
        const Op = dp(pp),
          Dp = null === (Zp = Object.getOwnPropertyDescriptor(Op, gp)) || void 0 === Zp ? void 0 : Zp.get;
        return Dp ? (Tp[gp] = Dp, Dp.call(op)) : op[gp]
      }
      Vp.Node = Object.create(null), Vp.ShadowRoot = Object.create(null), Vp.MutationObserver = Object.create(null), Vp.Element = Object.create(null);
      var Sp, Rp = {};

      function Fp(pp, op, gp) {
        const Zp = `${pp}.${String(gp)}`;
        if (Rp[Zp]) return Rp[Zp].bind(op);
        const Tp = dp(pp)[gp];
        return "function" != typeof Tp ? op[gp] : (Rp[Zp] = Tp, Tp.bind(op))
      }

      function Ap() {
        return dp("MutationObserver").constructor
      }

      function yp(pp, op, gp) {
        try {
          if (!(op in pp)) return () => {};
          const Zp = pp[op],
            Tp = {
              next: Zp
            },
            zp = gp((function() {
              for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
              return Tp.next.apply(this, op)
            }));
          return "function" == typeof zp && (zp.prototype = zp.prototype || {}, Object.defineProperties(zp, {
            __rrweb_original__: {
              enumerable: !1,
              value: Zp
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Tp
            }
          })), pp[op] = zp, () => {
            if (pp[op] === zp) return void(pp[op] = Tp.next);
            const gp = pp => {
              var op;
              return "function" == typeof pp ? null !== (op = pp.__rrweb_layer__) && void 0 !== op ? op : pp.__posthog_layer__ : void 0
            };
            let Zp = pp[op],
              Op = gp(Zp);
            for (; Op;) {
              if (Op.next === zp) return void(Op.next = Tp.next);
              Zp = Op.next, Op = gp(Zp)
            }
          }
        } catch (pp) {
          return () => {}
        }
      }
      var sp = {
        childNodes: pp => vp("Node", pp, "childNodes"),
        parentNode: pp => vp("Node", pp, "parentNode"),
        parentElement: pp => vp("Node", pp, "parentElement"),
        textContent: pp => vp("Node", pp, "textContent"),
        isConnected(pp) {
          if (void 0 === Sp) {
            var op;
            const pp = null === (op = Object.getOwnPropertyDescriptor(dp("Node"), "isConnected")) || void 0 === op ? void 0 : op.get;
            Sp = (null == pp ? void 0 : pp.toString().includes("[native code]")) ? pp : null
          }
          return null == Sp ? void 0 : Sp.call(pp)
        },
        contains: (pp, op) => Fp("Node", pp, "contains")(op),
        getRootNode: pp => Fp("Node", pp, "getRootNode")(),
        host: pp => pp && "host" in pp ? vp("ShadowRoot", pp, "host") : null,
        styleSheets: pp => pp.styleSheets,
        shadowRoot: pp => pp && "shadowRoot" in pp ? vp("Element", pp, "shadowRoot") : null,
        querySelector: (pp, op) => Fp("Element", pp, "querySelector")(op),
        querySelectorAll: (pp, op) => Fp("Element", pp, "querySelectorAll")(op),
        mutationObserver: Ap,
        patch: yp
      };

      function Jp() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (pp) {}
        return Date.now()
      }
      var Lp = 0,
        kp = 0;

      function Mp() {
        Lp += 1
      }

      function np() {
        return Lp
      }

      function Xp(pp, op) {
        return (op !== Lp || pp > 6e4) && (kp += 1, !0)
      }
      var mp = 0,
        Wp = 0,
        cp = 0,
        Gp = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        wp = null,
        Pp = null,
        Hp = [],
        Yp = 0,
        xp = 0,
        Qp = {
          slowestBatchMs: 0
        },
        Ep = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function hp(pp) {
        var op;
        (mp += 1) > 1 || (Gp = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Hp = [], Yp = 0, Pp = (op = pp) && op > 0 ? op : null, Wp = Jp(), cp = Lp)
      }

      function tp() {
        return 0 === mp ? wp || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (mp -= 1) > 0 ? Gp : (Gp.durationMs = Jp() - Wp, Gp.deferredStylesheetCount = Yp, Ep.deferredCount += Yp, Pp = null, Xp(Gp.durationMs, cp) ? Gp : wp = Gp)
      }

      function ep(pp, op, gp) {
        let Zp = pp.length;
        if (gp >= 32) return Zp;
        for (let Tp = 0; pp.length > Tp; Tp++) {
          const zp = pp[Tp];
          try {
            const pp = zp.cssRules;
            if (pp && pp.length) Zp += ep(pp, op, gp + 1);
            else if (op && zp.styleSheet) {
              const pp = zp.styleSheet;
              if (!op.has(pp)) {
                op.add(pp);
                const Tp = pp.rules || pp.cssRules;
                Tp && (Zp += ep(Tp, op, gp + 1))
              }
            }
          } catch (pp) {}
        }
        return Zp
      }

      function fp(pp) {
        if (0 === mp) return;
        const op = ep(pp, null, 0);
        Gp.cssRuleCount += op, xp > 0 && (Gp.nonDeferrableCssRuleCount += op)
      }

      function Kp(pp) {
        xp += 1;
        try {
          return pp()
        } finally {
          xp -= 1
        }
      }

      function Np(pp) {
        mp > 0 && (Gp.stylesheetMs += pp)
      }

      function po(pp) {
        if (0 === mp || null === Pp) return !1;
        const op = Gp.cssRuleCount - Gp.nonDeferrableCssRuleCount;
        return op >= Pp || op + function(pp) {
          try {
            const op = pp && (pp.rules || pp.cssRules);
            if (!op) return 0;
            const gp = new WeakSet;
            return gp.add(pp), ep(op, gp, 0)
          } catch (pp) {
            return 0
          }
        }(pp) > Pp
      }

      function oo() {
        const pp = Hp;
        return Hp = [], pp
      }

      function go() {
        Ep.failedCount += 1
      }

      function Zo(pp) {
        pp > 0 && (Ep.abandonedCount += pp)
      }

      function To(pp) {
        return To = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
          return typeof pp
        } : function(pp) {
          return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
        }, To(pp)
      }

      function zo(pp, op, gp) {
        return (op = function(pp) {
          var op = function(pp) {
            if ("object" != To(pp) || !pp) return pp;
            var op = pp[Symbol.toPrimitive];
            if (void 0 !== op) {
              var gp = op.call(pp, "string");
              if ("object" != To(gp)) return gp;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(pp)
          }(pp);
          return "symbol" == To(op) ? op : op + ""
        }(op)) in pp ? Object.defineProperty(pp, op, {
          value: gp,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : pp[op] = gp, pp
      }

      function Oo(pp) {
        return pp.nodeType === pp.ELEMENT_NODE
      }

      function Do(pp) {
        const op = pp && "host" in pp && "mode" in pp && sp.host(pp) || null;
        return Boolean(op && "shadowRoot" in op && sp.shadowRoot(op) === pp)
      }

      function ao(pp) {
        return "[object ShadowRoot]" === {}.toString.call(pp)
      }

      function Bo(pp) {
        return pp.includes(" background-clip: text;") && !pp.includes(" -webkit-background-clip: text;") && (pp = pp.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), pp
      }

      function Io(pp) {
        const {
          cssText: op
        } = pp;
        if (3 > op.split('"').length) return op;
        const gp = ["@import", `url(${JSON.stringify(pp.href)})`];
        return "" === pp.layerName ? gp.push("layer") : pp.layerName && gp.push(`layer(${pp.layerName})`), pp.supportsText && gp.push(`supports(${pp.supportsText})`), pp.media.length && gp.push(pp.media.mediaText), gp.join(" ") + ";"
      }
      var bo = 0;

      function jo(pp) {
        const op = 0 === bo,
          gp = op ? Jp() : 0;
        bo += 1;
        try {
          const op = pp.rules || pp.cssRules;
          if (!op) return null;
          fp(op);
          let gp = pp.href;
          return !gp && pp.ownerNode && (gp = pp.ownerNode.baseURI), Bo(Array.from(op, (pp => qo(pp, gp))).join(""))
        } catch (pp) {
          return null
        } finally {
          bo -= 1, op && Np(Jp() - gp)
        }
      }

      function qo(pp, op) {
        if (io(pp)) {
          let op;
          try {
            op = jo(pp.styleSheet) || Io(pp)
          } catch (gp) {
            op = pp.cssText
          }
          try {
            var gp;
            if (op && (null === (gp = pp.styleSheet) || void 0 === gp ? void 0 : gp.href)) return no(op, pp.styleSheet.href)
          } catch (pp) {}
          return op
        } {
          let gp = pp.cssText;
          return Uo(pp) && pp.selectorText.includes(":") && (gp = Co(gp)), op ? no(gp, op) : gp
        }
      }

      function Co(pp) {
        return pp.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function io(pp) {
        return "styleSheet" in pp
      }

      function Uo(pp) {
        return "selectorText" in pp
      }
      var ro = /^-?[A-Za-z_][\w-]*$/,
        Vo = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var vo = class {
        constructor() {
          zo(this, "idNodeMap", new Map), zo(this, "nodeMetaMap", new WeakMap)
        }
        getId(pp) {
          var op, gp;
          return pp && null !== (op = null === (gp = this.getMeta(pp)) || void 0 === gp ? void 0 : gp.id) && void 0 !== op ? op : -1
        }
        iG(pp) {
          return this.idNodeMap.get(pp) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(pp) {
          return this.nodeMetaMap.get(pp) || null
        }
        removeNodeFromMap(pp) {
          const op = this.getId(pp);
          if (this.idNodeMap.delete(op), pp.childNodes && pp.childNodes.forEach((pp => this.removeNodeFromMap(pp))), Oo(pp)) {
            const op = sp.shadowRoot(pp);
            op && this.removeNodeFromMap(op), "IFRAME" === pp.nodeName && pp.contentDocument && this.removeNodeFromMap(pp.contentDocument)
          }
        }
        has(pp) {
          return this.idNodeMap.has(pp)
        }
        hasNode(pp) {
          return this.nodeMetaMap.has(pp)
        }
        add(pp, op) {
          this.idNodeMap.set(op.id, pp), this.nodeMetaMap.set(pp, op)
        }
        replace(pp, op) {
          const gp = this.iG(pp);
          if (gp) {
            const pp = this.nodeMetaMap.get(gp);
            pp && this.nodeMetaMap.set(op, pp)
          }
          this.idNodeMap.set(pp, op)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function So(pp) {
        let {
          element: op,
          maskInputOptions: gp,
          tagName: Zp,
          type: Tp,
          value: zp,
          maskInputFn: Op
        } = pp, Dp = zp || "";
        const ap = Tp && Ro(Tp);
        return (gp[Zp.toLowerCase()] || ap && gp[ap]) && (Dp = Op ? Op(Dp, op) : "*".repeat(Dp.length)), Dp
      }

      function Ro(pp) {
        return pp.toLowerCase()
      }
      var Fo = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Ao(pp) {
        let {
          element: op,
          name: gp,
          value: Zp,
          maskAllElementAttributes: Tp,
          maskAttributeFn: zp,
          isGenerated: Op = !1
        } = pp;
        return Zp ? Tp ? Op && Fo.has(Ro(gp)) ? Zp : "*".repeat(Zp.length) : zp ? zp(gp, Zp, op) : Zp : Zp
      }
      var yo = "__rrweb_original__";

      function so(pp) {
        try {
          const op = pp.type;
          return pp.hasAttribute("data-rr-is-password") ? "password" : op ? Ro(op) : null
        } catch (pp) {
          return null
        }
      }
      var Jo = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Lo = /^(?:[a-z+]+:)?\/\//i,
        ko = /^www\..*/i,
        Mo = /^(data:)([^,]*),(.*)/i;

      function no(pp, op) {
        return (pp || "").replace(Jo, ((pp, gp, Zp, Tp, zp, Op) => {
          const Dp = Zp || zp || Op,
            ap = gp || Tp || "";
          if (!Dp) return pp;
          if (Lo.test(Dp) || ko.test(Dp)) return `url(${ap}${Dp}${ap})`;
          if (Mo.test(Dp)) return `url(${ap}${Dp}${ap})`;
          if ("/" === Dp[0]) return `url(${ap}${function(pp){let op="";return op=pp.indexOf("//")>-1?pp.split("/").slice(0,3).join("/"):pp.split("/")[0],op=op.split("?")[0],op}(op)+Dp}${ap})`;
          const Bp = op.split("/"),
            Ip = Dp.split("/");
          Bp.pop();
          for (const op of Ip) "." !== op && (".." === op ? Bp.pop() : Bp.push(op));
          return `url(${ap}${Bp.join("/")}${ap})`
        }))
      }
      var Xo, mo, Wo = new Map,
        co = 1,
        Go = new RegExp("[^a-z0-9-_:]");

      function wo() {
        return co++
      }
      var Po = !1,
        Ho = /^[^ \t\n\r\u000c]+/,
        uo = /^[, \t\n\r\u000c]+/,
        Yo = new WeakMap;

      function xo(pp, op) {
        return op && "" !== op.trim() ? Qo(pp, op) : op
      }

      function Qo(pp, op) {
        let gp = Yo.get(pp);
        if (gp || (gp = pp.createElement("a"), Yo.set(pp, gp)), op) {
          if (op.startsWith("blob:") || op.startsWith("data:")) return op
        } else op = "";
        return gp.setAttribute("href", op), gp.href
      }

      function Eo(pp, op) {
        return (null == op ? void 0 : op.maxBase64ImageLength) ? function(pp, op) {
          return op && pp.length > op ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : pp
        }(pp, op.maxBase64ImageLength) : pp
      }

      function ho(pp, op, gp, Zp, Tp, zp) {
        if (!Zp) return Zp;
        if ("src" === gp || "href" === gp && ("use" !== op || "#" !== Zp[0])) {
          if ("link" === op && Tp) {
            var Op;
            const pp = null === (Op = Tp.sheet) || void 0 === Op ? void 0 : Op.href;
            if (pp) return pp
          }
          const gp = xo(pp, Zp);
          if (gp.startsWith("data:")) {
            if ("img" === op && Tp) {
              let pp = gp;
              return ((null == zp ? void 0 : zp.type) || void 0 !== (null == zp ? void 0 : zp.quality)) && (pp = function(pp, op, gp, Zp) {
                if (1e5 > op.length) return op;
                if (!pp.complete || 0 === pp.naturalWidth) return op;
                if (pp.naturalWidth > 4096 || pp.naturalHeight > 4096) return op;
                const Tp = Wo.get(op);
                if (Tp && Tp.type === gp && Tp.quality === Zp) return Tp.result;
                try {
                  const Tp = document.createElement("canvas");
                  Tp.width = pp.naturalWidth, Tp.height = pp.naturalHeight;
                  const zp = Tp.getContext("2d");
                  if (!zp) return op;
                  zp.drawImage(pp, 0, 0);
                  const Op = Tp.toDataURL(gp || "image/webp", null != Zp ? Zp : .4),
                    Dp = op.length > Op.length ? Op : op;
                  if (Wo.size >= 10) {
                    const pp = Wo.keys().next().value;
                    void 0 !== pp && Wo.delete(pp)
                  }
                  return Wo.set(op, {
                    type: gp,
                    quality: Zp,
                    result: Dp
                  }), Dp
                } catch (pp) {
                  return op
                }
              }(Tp, gp, zp.type, zp.quality)), Eo(pp, zp)
            }
            if ("image" === op) return Eo(gp, zp)
          }
          return gp
        }
        if ("xlink:href" === gp && "#" !== Zp[0]) {
          const gp = xo(pp, Zp);
          return "image" === op && gp.startsWith("data:") ? Eo(gp, zp) : gp
        }
        return "background" !== gp || "table" !== op && "td" !== op && "th" !== op ? "srcset" === gp ? function(pp, op) {
          if ("" === op.trim()) return op;
          let gp = 0;

          function Zp(pp) {
            let Zp;
            const Tp = pp.exec(op.substring(gp));
            return Tp ? (Zp = Tp[0], gp += Zp.length, Zp) : ""
          }
          const Tp = [];
          for (; Zp(uo), op.length > gp;) {
            let zp = Zp(Ho);
            if ("," === zp.slice(-1)) zp = xo(pp, zp.substring(0, zp.length - 1)), Tp.push(zp);
            else {
              let Zp = "";
              zp = xo(pp, zp);
              let Op = !1;
              for (;;) {
                const pp = op.charAt(gp);
                if ("" === pp) {
                  Tp.push((zp + Zp).trim());
                  break
                }
                if (Op) ")" === pp && (Op = !1);
                else {
                  if ("," === pp) {
                    gp += 1, Tp.push((zp + Zp).trim());
                    break
                  }
                  "(" === pp && (Op = !0)
                }
                Zp += pp, gp += 1
              }
            }
          }
          return Tp.join(", ")
        }(pp, Zp) : "style" === gp ? no(Zp, Qo(pp)) : "object" === op && "data" === gp ? xo(pp, Zp) : Zp : xo(pp, Zp)
      }

      function to(pp, op, gp) {
        return ("video" === pp || "audio" === pp) && "autoplay" === Ro(op)
      }

      function eo(pp) {
        return "string" == typeof pp && Ro(pp).split(/\s+/).includes("stylesheet")
      }

      function fo(pp, op, gp) {
        if (!pp) return !1;
        if (pp.nodeType !== pp.ELEMENT_NODE) return !!gp && fo(sp.parentNode(pp), op, gp);
        for (let Zp = pp.classList.length; Zp--;)
          if (op.test(pp.classList[Zp])) return !0;
        return !!gp && fo(sp.parentNode(pp), op, gp)
      }

      function Ko(pp, op, gp, Zp) {
        let Tp;
        if (Oo(pp)) {
          if (Tp = pp, !sp.childNodes(Tp).length) return !1
        } else {
          if (null === sp.parentElement(pp)) return !1;
          Tp = sp.parentElement(pp)
        }
        try {
          if ("string" == typeof op) {
            if (Zp) {
              if (Tp.closest(`.${op}`)) return !0
            } else if (Tp.classList.contains(op)) return !0
          } else if (fo(Tp, op, Zp)) return !0;
          if (gp)
            if (Zp) {
              if (Tp.closest(gp)) return !0
            } else if (Tp.matches(gp)) return !0
        } catch (pp) {}
        return !1
      }

      function No(pp, op, gp) {
        const Zp = pp.removeEventListener;
        "function" == typeof Zp && Zp.call(pp, op, gp)
      }
      var pg = new Map;

      function og(pp, op) {
        return Array.from(pp.styleSheets).find((pp => pp.href === op))
      }

      function gg(pp) {
        return null == pp ? "" : pp.toLowerCase()
      }
      var Zg = !1,
        Tg = !1;

      function zg(pp, op) {
        const {
          doc: gp,
          mirror: Zp,
          blockClass: Tp,
          blockSelector: zp,
          maskTextClass: Op,
          maskTextSelector: Dp,
          skipChild: ap = !1,
          inlineStylesheet: Bp = !0,
          maskInputOptions: Ip = {},
          maskTextFn: lp,
          maskInputFn: bp,
          maskAllElementAttributes: qp = !1,
          maskAttributeFn: Cp,
          slimDOMOptions: ip,
          dataURLOptions: Up = {},
          inlineImages: rp = !1,
          recordCanvas: dp = !1,
          canvasMaskingConfigured: Vp,
          onSerialize: vp,
          onIframeLoad: Sp,
          iframeLoadTimeout: Rp = 5e3,
          onIframeListenerRegistered: Fp,
          onStylesheetLoad: Ap,
          stylesheetLoadTimeout: yp = 5e3,
          keepIframeSrcFn: Jp = () => !1,
          newlyAddedElement: Lp = !1,
          depth: kp = 0,
          maxDepth: Mp = 50
        } = op;
        let {
          needsMask: np
        } = op, {
          preserveWhiteSpace: Xp = !0
        } = op;
        if (kp >= Mp) return Tg = !0, Zg || (Zg = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Mp}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        np || (np = Ko(pp, Op, Dp, void 0 === np)), mp > 0 && (Gp.nodeCount += 1);
        const Wp = function(pp, op) {
          const {
            doc: gp,
            mirror: Zp,
            blockClass: Tp,
            blockSelector: zp,
            needsMask: Op,
            inlineStylesheet: Dp,
            maskInputOptions: ap = {},
            maskTextFn: Bp,
            maskInputFn: Ip,
            maskAllElementAttributes: lp = !1,
            maskAttributeFn: bp,
            dataURLOptions: qp = {},
            inlineImages: Cp,
            recordCanvas: ip,
            canvasMaskingConfigured: Up,
            keepIframeSrcFn: rp,
            newlyAddedElement: dp = !1
          } = op, Vp = function(pp, op) {
            if (!op.hasNode(pp)) return;
            const gp = op.getId(pp);
            return 1 === gp ? void 0 : gp
          }(gp, Zp);
          switch (pp.nodeType) {
            case pp.DOCUMENT_NODE:
              return "CSS1Compat" !== pp.compatMode ? {
                type: jp.Document,
                childNodes: [],
                compatMode: pp.compatMode
              } : {
                type: jp.Document,
                childNodes: []
              };
            case pp.DOCUMENT_TYPE_NODE:
              return {
                type: jp.DocumentType, name: pp.name, publicId: pp.publicId, systemId: pp.systemId, rootId: Vp
              };
            case pp.ELEMENT_NODE:
              return function(pp, op) {
                const {
                  doc: gp,
                  blockClass: Zp,
                  blockSelector: Tp,
                  inlineStylesheet: zp,
                  maskInputOptions: Op = {},
                  maskInputFn: Dp,
                  maskAllElementAttributes: ap = !1,
                  maskAttributeFn: Bp,
                  dataURLOptions: Ip = {},
                  inlineImages: lp,
                  recordCanvas: bp,
                  canvasMaskingConfigured: qp,
                  keepIframeSrcFn: Cp,
                  newlyAddedElement: ip = !1,
                  rootId: Up
                } = op, rp = function(pp, op, gp) {
                  try {
                    if ("string" == typeof op) {
                      if (pp.classList.contains(op)) return !0
                    } else
                      for (let gp = pp.classList.length; gp--;)
                        if (op.test(pp.classList[gp])) return !0;
                    if (gp) return pp.matches(gp)
                  } catch (pp) {}
                  return !1
                }(pp, Zp, Tp), dp = function(pp) {
                  if (pp instanceof HTMLFormElement) return "form";
                  const op = Ro(pp.tagName);
                  return Go.test(op) ? "div" : op
                }(pp), Vp = new Set;
                let vp = {};
                const Sp = pp.attributes.length;
                for (let jp = 0; Sp > jp; jp++) {
                  const op = pp.attributes[jp];
                  to(dp, op.name) || (vp[op.name] = ho(gp, dp, Ro(op.name), op.value, pp, Ip))
                }
                if ("link" === dp && zp && !rp && eo(vp.rel)) {
                  let op = pp.sheet;
                  if (!op) {
                    const Zp = function(pp) {
                      return pp.href
                    }(pp);
                    Zp && (op = og(gp, Zp), !op && Zp.includes(".css")) && (op = og(gp, window.location.origin + "/" + Zp.replace(window.location.href, "")))
                  }
                  let Zp = null;
                  op && (po(op) ? mp > 0 && (Hp.push(pp), Yp += 1) : Zp = jo(op)), Zp && (delete vp.rel, delete vp.href, vp._cssText = Zp)
                }
                var Rp;
                if ("style" === dp && pp.sheet && !(pp.innerText || sp.textContent(pp) || "").trim().length) {
                  const op = Kp((() => jo(pp.sheet)));
                  op && (vp._cssText = op)
                }
                if ("input" === dp || "textarea" === dp || "select" === dp) {
                  const op = pp.value,
                    gp = pp.checked;
                  "radio" !== vp.type && "checkbox" !== vp.type && "submit" !== vp.type && "button" !== vp.type && op ? vp.value = So({
                    element: pp,
                    type: so(pp),
                    tagName: dp,
                    value: op,
                    maskInputOptions: Op,
                    maskInputFn: Dp
                  }) : gp && (vp.checked = gp)
                }
                if ("option" === dp && (pp.selected && !Op.select ? vp.selected = !0 : delete vp.selected), "dialog" === dp && pp.open) {
                  try {
                    vp.rr_open_mode = pp.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (pp) {
                    vp.rr_open_mode = "modal", vp.ph_rr_could_not_detect_modal = !0
                  }
                  Vp.add("rr_open_mode")
                }
                if ("canvas" === dp && bp && !(null == qp ? void 0 : qp())) try {
                  if ("2d" === pp.__context)(function(pp) {
                    const op = pp.getContext("2d");
                    if (!op) return !0;
                    for (let gp = 0; pp.width > gp; gp += 50)
                      for (let Zp = 0; pp.height > Zp; Zp += 50) {
                        const Tp = op.getImageData,
                          zp = yo in Tp ? Tp[yo] : Tp;
                        let Op;
                        try {
                          Op = zp.call(op, gp, Zp, Math.min(50, pp.width - gp), Math.min(50, pp.height - Zp))
                        } catch (pp) {
                          return !1
                        }
                        if (new Uint32Array(Op.data.buffer).some((pp => 0 !== pp))) return !1
                      }
                    return !0
                  })(pp) || (vp.rr_dataURL = pp.toDataURL(Ip.type, Ip.quality));
                  else if (!("__context" in pp)) {
                    const op = pp.toDataURL(Ip.type, Ip.quality),
                      Zp = gp.createElement("canvas");
                    Zp.width = pp.width, Zp.height = pp.height, op !== Zp.toDataURL(Ip.type, Ip.quality) && (vp.rr_dataURL = op)
                  }
                } catch (pp) {
                  "SecurityError" === (null == (Rp = pp) ? void 0 : Rp.name) ? Po || (Po = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Rp)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Rp)
                }
                let Fp, Ap = !1;
                if ("img" === dp && lp) {
                  Xo || (Xo = gp.createElement("canvas"), mo = Xo.getContext("2d"));
                  const op = pp,
                    Zp = op.currentSrc || op.getAttribute("src") || "<unknown-src>",
                    Tp = op.crossOrigin,
                    zp = (op, gp) => Ap ? Ao({
                      element: pp,
                      name: op,
                      value: gp,
                      maskAllElementAttributes: ap,
                      maskAttributeFn: Bp
                    }) : gp,
                    Op = () => {
                      No(op, "load", Op);
                      try {
                        Xo.width = op.naturalWidth, Xo.height = op.naturalHeight, mo.drawImage(op, 0, 0);
                        const pp = Xo.toDataURL(Ip.type, Ip.quality);
                        vp.rr_dataURL = zp("rr_dataURL", pp)
                      } catch (pp) {
                        if ("anonymous" !== op.crossOrigin) return op.crossOrigin = "anonymous", void(op.complete && 0 !== op.naturalWidth ? Op() : op.addEventListener("load", Op));
                        console.warn(`Cannot inline img src=${Zp}! Error: ${pp}`)
                      }
                      "anonymous" === op.crossOrigin && (Tp ? vp.crossOrigin = zp("crossOrigin", Tp) : op.removeAttribute("crossorigin"))
                    };
                  op.complete && 0 !== op.naturalWidth ? Op() : op.addEventListener("load", Op)
                }
                if ("audio" === dp || "video" === dp) {
                  const op = vp;
                  op.rr_mediaState = pp.paused ? "paused" : "played", Vp.add("rr_mediaState"), op.rr_mediaCurrentTime = pp.currentTime, op.rr_mediaPlaybackRate = pp.playbackRate, op.rr_mediaMuted = pp.muted, op.rr_mediaLoop = pp.loop, op.rr_mediaVolume = pp.volume
                }
                if (ip || (pp.scrollLeft && (vp.rr_scrollLeft = pp.scrollLeft), pp.scrollTop && (vp.rr_scrollTop = pp.scrollTop)), rp) {
                  var yp, Jp, Lp;
                  const {
                    width: op,
                    height: Zp,
                    left: Tp,
                    top: zp
                  } = pp.getBoundingClientRect(), Op = null === (yp = gp.defaultView) || void 0 === yp ? void 0 : yp.getComputedStyle(pp);
                  vp = {
                    class: vp.class,
                    rr_width: `${op}px`,
                    rr_height: `${Zp}px`,
                    rr_left: `${Math.floor(Tp+((null===(Jp=gp.defaultView)||void 0===Jp?void 0:Jp.scrollX)||0))}px`,
                    rr_top: `${Math.floor(zp+((null===(Lp=gp.defaultView)||void 0===Lp?void 0:Lp.scrollY)||0))}px`
                  }, Vp.add("rr_width"), Vp.add("rr_height"), Vp.add("rr_left"), Vp.add("rr_top"), Op && (vp.rr_position = Op.position || "static", Vp.add("rr_position"), Op.transform && "none" !== Op.transform && (vp.rr_transform = Op.transform, Vp.add("rr_transform")), Op.display && Op.display.startsWith("inline") && (vp.rr_display = Op.display, Vp.add("rr_display")))
                }
                if ("iframe" !== dp || Cp(vp.src) || (pp.contentDocument || (vp.rr_src = vp.src), delete vp.src), ap || Bp)
                  for (const [jp, sp] of Object.entries(vp)) "string" != typeof sp && null !== sp || (vp[jp] = Ao({
                    element: pp,
                    name: jp,
                    value: sp,
                    maskAllElementAttributes: ap,
                    maskAttributeFn: Bp,
                    isGenerated: Vp.has(jp)
                  }));
                Ap = !0;
                try {
                  customElements.get(dp) && (Fp = !0)
                } catch (pp) {}
                return {
                  type: jp.Element,
                  tagName: dp,
                  attributes: vp,
                  childNodes: [],
                  isSVG: (kp = pp, Boolean("svg" === kp.tagName || kp.ownerSVGElement) || void 0),
                  needBlock: rp,
                  rootId: Up,
                  isCustom: Fp
                };
                var kp
              }(pp, {
                doc: gp,
                blockClass: Tp,
                blockSelector: zp,
                inlineStylesheet: Dp,
                maskInputOptions: ap,
                maskInputFn: Ip,
                maskAllElementAttributes: lp,
                maskAttributeFn: bp,
                dataURLOptions: qp,
                inlineImages: Cp,
                recordCanvas: ip,
                canvasMaskingConfigured: Up,
                keepIframeSrcFn: rp,
                newlyAddedElement: dp,
                rootId: Vp
              });
            case pp.TEXT_NODE:
              return function(pp, op) {
                const {
                  needsMask: gp,
                  maskTextFn: Zp,
                  rootId: Tp
                } = op, zp = sp.parentNode(pp), Op = zp && zp.tagName;
                let Dp = sp.textContent(pp);
                const ap = "STYLE" === Op || void 0,
                  Bp = "SCRIPT" === Op || void 0;
                if (ap && Dp) {
                  try {
                    var Ip;
                    if (pp.nextSibling || pp.previousSibling);
                    else if (po(zp.sheet));
                    else if (null === (Ip = zp.sheet) || void 0 === Ip ? void 0 : Ip.cssRules) {
                      const pp = jo(zp.sheet);
                      pp && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(pp) && (Dp = pp)
                    }
                  } catch (op) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${op}`, pp)
                  }
                  Dp = no(Dp, Qo(op.doc))
                }
                return Bp && (Dp = "SCRIPT_PLACEHOLDER"), !ap && !Bp && Dp && gp && (Dp = Zp ? Zp(Dp, sp.parentElement(pp)) : Dp.replace(/[\S]/g, "*")), {
                  type: jp.Text,
                  textContent: Dp || "",
                  isStyle: ap,
                  rootId: Tp
                }
              }(pp, {
                doc: gp,
                needsMask: Op,
                maskTextFn: Bp,
                rootId: Vp
              });
            case pp.CDATA_SECTION_NODE:
              return {
                type: jp.CDATA, textContent: "", rootId: Vp
              };
            case pp.COMMENT_NODE:
              return {
                type: jp.Comment, textContent: sp.textContent(pp) || "", rootId: Vp
              };
            default:
              return !1
          }
        }(pp, {
          doc: gp,
          mirror: Zp,
          blockClass: Tp,
          blockSelector: zp,
          needsMask: np,
          inlineStylesheet: Bp,
          maskInputOptions: Ip,
          maskTextFn: lp,
          maskInputFn: bp,
          maskAllElementAttributes: qp,
          maskAttributeFn: Cp,
          dataURLOptions: Up,
          inlineImages: rp,
          recordCanvas: dp,
          canvasMaskingConfigured: Vp,
          keepIframeSrcFn: Jp,
          newlyAddedElement: Lp
        });
        if (!Wp) return console.warn(pp, "not serialized"), null;
        let cp;
        cp = Zp.hasNode(pp) ? Zp.getId(pp) : function(pp, op) {
          if (op.comment && pp.type === jp.Comment) return !0;
          if (pp.type === jp.Element) {
            if (op.script && ("script" === pp.tagName || "link" === pp.tagName && ("preload" === pp.attributes.rel && "script" === pp.attributes.as || "modulepreload" === pp.attributes.rel) || "link" === pp.tagName && "prefetch" === pp.attributes.rel && "string" == typeof pp.attributes.href && "js" === function(pp) {
                var op;
                let gp;
                try {
                  gp = new URL(pp, window.location.href)
                } catch (pp) {
                  return null
                }
                const Zp = gp.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (op = null == Zp ? void 0 : Zp[1]) && void 0 !== op ? op : null
              }(pp.attributes.href))) return !0;
            if (op.headFavicon && ("link" === pp.tagName && "shortcut icon" === pp.attributes.rel || "meta" === pp.tagName && (gg(pp.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === gg(pp.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(gg(pp.attributes.rel))))) return !0;
            if ("meta" === pp.tagName) {
              if (op.headMetaDescKeywords && gg(pp.attributes.name).match(/^description|keywords$/)) return !0;
              if (op.headMetaSocial && (gg(pp.attributes.property).match(/^(og|twitter|fb):/) || gg(pp.attributes.name).match(/^(og|twitter):/) || "pinterest" === gg(pp.attributes.name))) return !0;
              if (op.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(gg(pp.attributes.name))) return !0;
              if (op.headMetaHttpEquiv && void 0 !== pp.attributes["http-equiv"]) return !0;
              if (op.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(gg(pp.attributes.name)) || gg(pp.attributes.property).match(/^article:/) || gg(pp.attributes.property).match(/^product:/))) return !0;
              if (op.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(gg(pp.attributes.name))) return !0
            }
          }
          return !1
        }(Wp, ip) || !Xp && Wp.type === jp.Text && !Wp.isStyle && !Wp.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : wo();
        const wp = Object.assign(Wp, {
          id: cp
        });
        if (Zp.add(pp, wp), -2 === cp) return null;
        vp && vp(pp);
        let Pp = !ap;
        if (wp.type === jp.Element) {
          Pp = Pp && !wp.needBlock, delete wp.needBlock;
          const op = sp.shadowRoot(pp);
          op && ao(op) && (wp.isShadowHost = !0)
        }
        if ((wp.type === jp.Document || wp.type === jp.Element) && Pp) {
          ip.headWhitespace && wp.type === jp.Element && "head" === wp.tagName && (Xp = !1);
          const op = {
            doc: gp,
            mirror: Zp,
            blockClass: Tp,
            blockSelector: zp,
            needsMask: np,
            maskTextClass: Op,
            maskTextSelector: Dp,
            skipChild: ap,
            inlineStylesheet: Bp,
            maskInputOptions: Ip,
            maskTextFn: lp,
            maskInputFn: bp,
            maskAllElementAttributes: qp,
            maskAttributeFn: Cp,
            slimDOMOptions: ip,
            dataURLOptions: Up,
            inlineImages: rp,
            recordCanvas: dp,
            canvasMaskingConfigured: Vp,
            preserveWhiteSpace: Xp,
            onSerialize: vp,
            onIframeLoad: Sp,
            iframeLoadTimeout: Rp,
            onIframeListenerRegistered: Fp,
            onStylesheetLoad: Ap,
            stylesheetLoadTimeout: yp,
            keepIframeSrcFn: Jp,
            depth: kp + 1,
            maxDepth: Mp
          };
          if (wp.type === jp.Element && "textarea" === wp.tagName && void 0 !== wp.attributes.value);
          else
            for (const gp of Array.from(sp.childNodes(pp))) {
              const pp = zg(gp, op);
              pp && wp.childNodes.push(pp)
            }
          let Lp = null;
          if (Oo(pp) && (Lp = sp.shadowRoot(pp)))
            for (const pp of Array.from(sp.childNodes(Lp))) {
              const gp = zg(pp, op);
              gp && (ao(Lp) && (gp.isShadow = !0), wp.childNodes.push(gp))
            }
        }
        const xp = sp.parentNode(pp);
        if (xp && Do(xp) && ao(xp) && (wp.isShadow = !0), wp.type === jp.Element && "iframe" === wp.tagName) {
          const op = function(pp, op, gp) {
            const Zp = () => {},
              Tp = pp.contentWindow;
            if (!Tp) return Zp;
            let zp;
            try {
              zp = Tp.document.readyState
            } catch (pp) {
              return Zp
            }
            const Op = () => op();
            if ("complete" !== zp) {
              let Zp = !1,
                Tp = null;
              const zp = () => {
                  Zp || (Zp = !0, null !== Tp && (clearTimeout(Tp), Tp = null), No(pp, "load", Dp), pp.addEventListener("load", Op), op())
                },
                Dp = () => zp();
              return Tp = setTimeout(zp, gp), pp.addEventListener("load", Dp), () => {
                null !== Tp && (clearTimeout(Tp), Tp = null), Zp ? No(pp, "load", Op) : (Zp = !0, No(pp, "load", Dp))
              }
            }
            const Dp = "about:blank";
            let ap;
            try {
              ap = Tp.location.href
            } catch (pp) {
              return Zp
            }
            if (ap !== Dp || pp.src === Dp || "" === pp.src) {
              const gp = setTimeout(op, 0);
              return pp.addEventListener("load", Op), () => {
                clearTimeout(gp), No(pp, "load", Op)
              }
            }
            return pp.addEventListener("load", Op), () => {
              No(pp, "load", Op)
            }
          }(pp, (() => {
            const op = pp.contentDocument;
            if (op && Sp) {
              const gp = zg(op, {
                doc: op,
                mirror: Zp,
                blockClass: Tp,
                blockSelector: zp,
                needsMask: np,
                maskTextClass: Op,
                maskTextSelector: Dp,
                skipChild: !1,
                inlineStylesheet: Bp,
                maskInputOptions: Ip,
                maskTextFn: lp,
                maskInputFn: bp,
                maskAllElementAttributes: qp,
                maskAttributeFn: Cp,
                slimDOMOptions: ip,
                dataURLOptions: Up,
                inlineImages: rp,
                recordCanvas: dp,
                canvasMaskingConfigured: Vp,
                preserveWhiteSpace: Xp,
                onSerialize: vp,
                onIframeLoad: Sp,
                iframeLoadTimeout: Rp,
                onIframeListenerRegistered: Fp,
                onStylesheetLoad: Ap,
                stylesheetLoadTimeout: yp,
                keepIframeSrcFn: Jp,
                depth: kp + 1,
                maxDepth: Mp
              });
              gp && Sp(pp, gp)
            }
          }), Rp);
          null == Fp || Fp(pp, op)
        }
        return wp.type === jp.Element && "link" === wp.tagName && eo(wp.attributes.rel) && function(op, ap, jp) {
          if (pg.has(op)) return;
          let Fp;
          try {
            Fp = op.sheet
          } catch (pp) {
            return
          }
          if (Fp) return;
          const sp = new AbortController;
          let Lp = !1;
          const mp = () => {
              if (!Lp) {
                Lp = !0;
                try {
                  (() => {
                    if (Ap) {
                      const op = zg(pp, {
                        doc: gp,
                        mirror: Zp,
                        blockClass: Tp,
                        blockSelector: zp,
                        needsMask: np,
                        maskTextClass: Op,
                        maskTextSelector: Dp,
                        skipChild: !1,
                        inlineStylesheet: Bp,
                        maskInputOptions: Ip,
                        maskTextFn: lp,
                        maskInputFn: bp,
                        maskAllElementAttributes: qp,
                        maskAttributeFn: Cp,
                        slimDOMOptions: ip,
                        dataURLOptions: Up,
                        inlineImages: rp,
                        recordCanvas: dp,
                        canvasMaskingConfigured: Vp,
                        preserveWhiteSpace: Xp,
                        onSerialize: vp,
                        onIframeLoad: Sp,
                        iframeLoadTimeout: Rp,
                        onStylesheetLoad: Ap,
                        stylesheetLoadTimeout: yp,
                        keepIframeSrcFn: Jp,
                        depth: kp,
                        maxDepth: Mp
                      });
                      op && Ap(pp, op)
                    }
                  })()
                } finally {
                  pg.delete(op), sp.abort()
                }
              }
            },
            Wp = setTimeout(mp, jp);
          sp.signal.addEventListener("abort", (() => clearTimeout(Wp)), {
            once: !0
          }), op.addEventListener("load", mp, {
            signal: sp.signal,
            once: !0
          }), pg.set(op, sp)
        }(pp, 0, yp), wp
      }

      function Og(pp) {
        return !0 === pp || "all" === pp ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === pp,
          headMetaDescKeywords: "all" === pp,
          headTitleMutations: "all" === pp
        } : !1 === pp ? {} : pp
      }
      var Dg = class pp {
        constructor() {
          zo(this, "parentElement", null), zo(this, "parentNode", null), zo(this, "ownerDocument", void 0), zo(this, "firstChild", null), zo(this, "lastChild", null), zo(this, "previousSibling", null), zo(this, "nextSibling", null), zo(this, "ELEMENT_NODE", 1), zo(this, "TEXT_NODE", 3), zo(this, "nodeType", void 0), zo(this, "nodeName", void 0), zo(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const pp = [];
          let op = this.firstChild;
          for (; op;) pp.push(op), op = op.nextSibling;
          return pp
        }
        contains(op) {
          if (!(op instanceof pp)) return !1;
          if (op.ownerDocument !== this.ownerDocument) return !1;
          if (op === this) return !0;
          for (; op.parentNode;) {
            if (op.parentNode === this) return !0;
            op = op.parentNode
          }
          return !1
        }
        appendChild(pp) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(pp, op) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(pp) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function ag(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Zp = {
          capture: !0,
          passive: !0
        };
        return gp.addEventListener(pp, op, Zp), () => Bg(gp, pp, op, Zp)
      }

      function Bg(pp, op, gp, Zp) {
        Ig((() => {
          const Tp = pp.removeEventListener;
          "function" == typeof Tp && (void 0 !== Zp ? Tp.call(pp, op, gp, Zp) : Tp.call(pp, op, gp))
        }))
      }

      function Ig(pp) {
        try {
          pp()
        } catch (pp) {
          if (!(pp instanceof DOMException && "SecurityError" === pp.name)) throw pp
        }
      }

      function lg(pp) {
        pp.forEach((pp => {
          if ("function" == typeof pp) try {
            pp()
          } catch (pp) {}
        }))
      }
      var bg = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        jg = {
          map: {},
          getId: () => (console.warn(bg), -1),
          iG: () => (console.warn(bg), null),
          removeNodeFromMap() {
            console.warn(bg)
          },
          has: () => (console.warn(bg), !1),
          reset() {
            console.warn(bg)
          }
        };

      function qg(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Zp = null,
          Tp = 0;
        return function() {
          for (var zp = arguments.length, Op = new Array(zp), Dp = 0; Dp < zp; Dp++) Op[Dp] = arguments[Dp];
          const ap = Date.now();
          Tp || !1 !== gp.leading || (Tp = ap);
          const Bp = op - (ap - Tp),
            Ip = this;
          0 >= Bp || Bp > op ? (Zp && (clearTimeout(Zp), Zp = null), Tp = ap, pp.apply(Ip, Op)) : Zp || !1 === gp.trailing || (Zp = setTimeout((() => {
            Tp = !1 === gp.leading ? 0 : Date.now(), Zp = null, pp.apply(Ip, Op)
          }), Bp))
        }
      }

      function Cg(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const zp = Tp.Object.getOwnPropertyDescriptor(pp, op),
          Op = () => Cg(pp, op, zp || {}, !0);
        if (Zp) return Tp.Object.defineProperty(pp, op, gp), Op;
        const Dp = function(pp) {
          let op = "function" == typeof pp.setTimeout ? pp.setTimeout : void 0;
          try {
            var gp, Zp;
            const Tp = null === (gp = pp.Zone) || void 0 === gp || null === (Zp = gp.__symbol__) || void 0 === Zp ? void 0 : Zp.call(gp, "setTimeout"),
              zp = Tp ? pp[Tp] : void 0;
            "function" == typeof zp && (op = zp)
          } catch (pp) {}
          if (!op) return () => {};
          const Tp = op;
          return op => {
            try {
              Tp.call(pp, op, 0)
            } catch (pp) {}
          }
        }(Tp);
        return Tp.Object.defineProperty(pp, op, {
          set(pp) {
            if (Dp((() => {
                try {
                  gp.set.call(this, pp)
                } catch (pp) {}
              })), zp && zp.set) {
              if (zp.get) try {
                zp.get.call(this)
              } catch (pp) {
                return
              }
              zp.set.call(this, pp)
            }
          }
        }), Op
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (jg = new Proxy(jg, {
        get: (pp, op, gp) => ("map" === op && console.warn(bg), Reflect.get(pp, op, gp))
      }));
      var ig = Date.now;

      function Ug(pp) {
        var op, gp, Zp, Tp;
        const zp = pp.document;
        return {
          left: zp.scrollingElement ? zp.scrollingElement.scrollLeft : void 0 !== pp.pageXOffset ? pp.pageXOffset : zp.documentElement.scrollLeft || (null == zp ? void 0 : zp.body) && (null === (op = sp.parentElement(zp.body)) || void 0 === op ? void 0 : op.scrollLeft) || (null == zp || null === (gp = zp.body) || void 0 === gp ? void 0 : gp.scrollLeft) || 0,
          top: zp.scrollingElement ? zp.scrollingElement.scrollTop : void 0 !== pp.pageYOffset ? pp.pageYOffset : (null == zp ? void 0 : zp.documentElement.scrollTop) || (null == zp ? void 0 : zp.body) && (null === (Zp = sp.parentElement(zp.body)) || void 0 === Zp ? void 0 : Zp.scrollTop) || (null == zp || null === (Tp = zp.body) || void 0 === Tp ? void 0 : Tp.scrollTop) || 0
        }
      }

      function rg() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function dg() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Vg(pp) {
        return pp ? pp.nodeType === pp.ELEMENT_NODE ? pp : sp.parentElement(pp) : null
      }

      function vg(pp, op, gp, Zp) {
        if (!pp) return !1;
        const Tp = Vg(pp);
        if (!Tp) return !1;
        try {
          if ("string" == typeof op) {
            if (Tp.classList.contains(op)) return !0;
            if (Zp && null !== Tp.closest("." + op)) return !0
          } else if (fo(Tp, op, Zp)) return !0
        } catch (pp) {}
        if (gp) {
          if (Tp.matches(gp)) return !0;
          if (Zp && null !== Tp.closest(gp)) return !0
        }
        return !1
      }

      function Sg(pp, op, gp) {
        return !("TITLE" !== pp.tagName || !gp.headTitleMutations) || -2 === op.getId(pp)
      }

      function Rg(pp, op) {
        if (Do(pp)) return !1;
        const gp = op.getId(pp);
        if (!op.has(gp)) return !0;
        const Zp = sp.parentNode(pp);
        return (!Zp || Zp.nodeType !== pp.DOCUMENT_NODE) && (!Zp || Rg(Zp, op))
      }

      function Fg(pp) {
        return Boolean(pp.changedTouches)
      }

      function Ag(pp, op) {
        return Boolean("IFRAME" === pp.nodeName && op.getMeta(pp))
      }

      function yg(pp, op) {
        return Boolean("LINK" === pp.nodeName && pp.nodeType === pp.ELEMENT_NODE && pp.getAttribute && "stylesheet" === pp.getAttribute("rel") && op.getMeta(pp))
      }

      function sg(pp) {
        return !!pp && (pp instanceof Dg && "shadowRoot" in pp ? Boolean(pp.shadowRoot) : Boolean(sp.shadowRoot(pp)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (ig = () => (new Date).getTime());
      var Jg = class {
        constructor() {
          zo(this, "id", 1), zo(this, "styleIDMap", new WeakMap), zo(this, "idStyleMap", new Map)
        }
        getId(pp) {
          var op;
          return null !== (op = this.styleIDMap.get(pp)) && void 0 !== op ? op : -1
        }
        has(pp) {
          return this.styleIDMap.has(pp)
        }
        add(pp, op) {
          if (this.has(pp)) return this.getId(pp);
          let gp;
          return gp = void 0 === op ? this.id++ : op, this.styleIDMap.set(pp, gp), this.idStyleMap.set(gp, pp), gp
        }
        getStyle(pp) {
          return this.idStyleMap.get(pp) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Lg(pp) {
        var op;
        let gp = null;
        return "getRootNode" in pp && (null === (op = sp.getRootNode(pp)) || void 0 === op ? void 0 : op.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && sp.host(sp.getRootNode(pp)) && (gp = sp.host(sp.getRootNode(pp))), gp
      }

      function kg(pp) {
        const op = pp.ownerDocument;
        if (!op) return !1;
        if (sp.contains(op, pp)) return !0;
        const gp = sp.isConnected(pp);
        return "boolean" == typeof gp ? gp : function(pp) {
          const op = pp.ownerDocument;
          if (!op) return !1;
          const gp = function(pp) {
            let op, gp = pp;
            for (; op = Lg(gp);) gp = op;
            return gp
          }(pp);
          return sp.contains(op, gp)
        }(pp)
      }

      function Mg(pp) {
        return "__ln" in pp
      }
      var ng, Xg = class {
          constructor() {
            zo(this, "length", 0), zo(this, "head", null), zo(this, "tail", null)
          }
          get(pp) {
            if (pp >= this.length) throw new Error("Position outside of list range");
            let op = this.head;
            for (let gp = 0; pp > gp; gp++) op = (null == op ? void 0 : op.next) || null;
            return op
          }
          addNode(pp) {
            const op = {
              value: pp,
              previous: null,
              next: null
            };
            if (pp.__ln = op, pp.previousSibling && Mg(pp.previousSibling)) {
              const gp = pp.previousSibling.__ln.next;
              op.next = gp, op.previous = pp.previousSibling.__ln, pp.previousSibling.__ln.next = op, gp && (gp.previous = op)
            } else if (pp.nextSibling && Mg(pp.nextSibling) && pp.nextSibling.__ln.previous) {
              const gp = pp.nextSibling.__ln.previous;
              op.previous = gp, op.next = pp.nextSibling.__ln, pp.nextSibling.__ln.previous = op, gp && (gp.next = op)
            } else this.head && (this.head.previous = op), op.next = this.head, this.head = op;
            null === op.next && (this.tail = op), this.length++
          }
          removeNode(pp) {
            const op = pp.__ln;
            this.head && (op.previous ? (op.previous.next = op.next, op.next ? op.next.previous = op.previous : this.tail = op.previous) : (this.head = op.next, this.head ? this.head.previous = null : this.tail = null), pp.__ln && delete pp.__ln, this.length--)
          }
        },
        mg = (pp, op) => `${pp}@${op}`,
        Wg = class {
          constructor() {
            zo(this, "frozen", !1), zo(this, "locked", !1), zo(this, "texts", []), zo(this, "attributes", []), zo(this, "attributeMap", new WeakMap), zo(this, "generatedAttributes", new WeakMap), zo(this, "removes", []), zo(this, "mapRemoves", new Set), zo(this, "movedMap", {}), zo(this, "addedSet", new Set), zo(this, "movedSet", new Set), zo(this, "droppedSet", new Set), zo(this, "removesSubTreeCache", new Set), zo(this, "mutationCb", void 0), zo(this, "blockClass", void 0), zo(this, "blockSelector", void 0), zo(this, "maskTextClass", void 0), zo(this, "maskTextSelector", void 0), zo(this, "inlineStylesheet", void 0), zo(this, "maskInputOptions", void 0), zo(this, "maskTextFn", void 0), zo(this, "maskInputFn", void 0), zo(this, "maskAllElementAttributes", void 0), zo(this, "maskAttributeFn", void 0), zo(this, "keepIframeSrcFn", void 0), zo(this, "recordCanvas", void 0), zo(this, "canvasMaskingConfigured", void 0), zo(this, "inlineImages", void 0), zo(this, "slimDOMOptions", void 0), zo(this, "dataURLOptions", void 0), zo(this, "doc", void 0), zo(this, "mirror", void 0), zo(this, "iframeManager", void 0), zo(this, "stylesheetManager", void 0), zo(this, "shadowDomManager", void 0), zo(this, "canvasManager", void 0), zo(this, "processedNodeManager", void 0), zo(this, "unattachedDoc", void 0), zo(this, "canvasManagerReleased", !1), zo(this, "processMutations", (pp => {
              pp.forEach(this.processMutation), this.emit()
            })), zo(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const pp = Jp(),
                op = np();
              try {
                this.processBufferedMutations()
              } finally {
                gp = Jp() - pp, Zp = op, mp > 0 || Xp(gp, null != Zp ? Zp : Lp) || gp > Qp.slowestBatchMs && (Qp.slowestBatchMs = gp)
              }
              var gp, Zp
            })), zo(this, "processBufferedMutations", (() => {
              const pp = [],
                op = new Set,
                gp = new Xg,
                Zp = pp => {
                  let op = pp,
                    gp = -2;
                  for (; - 2 === gp;) op = op && op.nextSibling, gp = op && this.mirror.getId(op);
                  return gp
                };
              let Tp;
              const zp = zp => {
                var Op;
                const Dp = sp.parentNode(zp);
                if (!Dp || !kg(zp) || "TEXTAREA" === Dp.tagName) return;
                if (this.isBlockedAtEmission(Dp)) return;
                const ap = Do(Dp) ? this.mirror.getId(Lg(zp)) : this.mirror.getId(Dp),
                  Bp = Zp(zp);
                if (-1 === ap || -1 === Bp) return gp.addNode(zp);
                null !== (Op = Tp) && void 0 !== Op || (Tp = {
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
                  onSerialize: pp => {
                    Ag(pp, this.mirror) && this.iframeManager.addIframe(pp), yg(pp, this.mirror) && this.stylesheetManager.trackLinkElement(pp), sg(pp) && !vg(pp, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(sp.shadowRoot(pp), this.doc)
                  },
                  onIframeLoad: (pp, op) => {
                    this.iframeManager.attachIframe(pp, op), this.shadowDomManager.observeAttachShadow(pp)
                  },
                  onIframeListenerRegistered: (pp, op) => {
                    this.iframeManager.registerLoadListenerDisposer(pp, op)
                  },
                  onStylesheetLoad: (pp, op) => {
                    this.stylesheetManager.attachLinkElement(pp, op)
                  }
                });
                const Ip = zg(zp, Tp);
                Ip && (pp.push({
                  parentId: ap,
                  nextId: Bp,
                  node: Ip
                }), op.add(Ip.id))
              };
              for (const ap of this.mapRemoves) this.mapRemoves.delete(ap), this.mirror.removeNodeFromMap(ap);
              for (const ap of this.movedSet) Gg(this.removesSubTreeCache, ap) && !this.movedSet.has(sp.parentNode(ap)) || zp(ap);
              for (const ap of this.addedSet) wg(this.droppedSet, ap) || Gg(this.removesSubTreeCache, ap) ? wg(this.movedSet, ap) ? zp(ap) : this.droppedSet.add(ap) : zp(ap);
              let Op = null;
              for (; gp.length;) {
                let pp = null;
                if (Op) {
                  const op = this.mirror.getId(sp.parentNode(Op.value)),
                    gp = Zp(Op.value); - 1 !== op && -1 !== gp && (pp = Op)
                }
                if (!pp) {
                  let op = gp.tail;
                  for (; op;) {
                    const gp = op;
                    if (op = op.previous, gp) {
                      const op = this.mirror.getId(sp.parentNode(gp.value));
                      if (-1 === Zp(gp.value)) continue;
                      if (-1 !== op) {
                        pp = gp;
                        break
                      } {
                        const op = sp.parentNode(gp.value);
                        if (op && op.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Zp = sp.host(op);
                          if (-1 !== this.mirror.getId(Zp)) {
                            pp = gp;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!pp) {
                  for (; gp.head;) gp.removeNode(gp.head.value);
                  break
                }
                Op = pp.previous, gp.removeNode(pp.value), zp(pp.value)
              }
              const Dp = {
                texts: this.texts.filter((pp => !this.isBlockedAtEmission(pp.node))).map((pp => {
                  const op = pp.node,
                    gp = sp.parentNode(op);
                  return gp && "TEXTAREA" === gp.tagName && this.genTextAreaValueMutation(gp), {
                    id: this.mirror.getId(op),
                    value: pp.value
                  }
                })).filter((pp => !op.has(pp.id))).filter((pp => this.mirror.has(pp.id))),
                attributes: this.attributes.filter((pp => !this.isBlockedAtEmission(pp.node))).map((pp => {
                  const {
                    attributes: op
                  } = pp;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof op.style) {
                    const gp = JSON.stringify(pp.styleDiff),
                      Zp = JSON.stringify(pp._unchangedStyles);
                    op.style.length > gp.length && (gp + Zp).split("var(").length === op.style.split("var(").length && (op.style = pp.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Zp, Tp] of Object.entries(op))
                      if ("string" == typeof Tp || null === Tp) {
                        var gp;
                        op[Zp] = Ao({
                          element: pp.node,
                          name: Zp,
                          value: Tp,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (gp = this.generatedAttributes.get(pp.node)) || void 0 === gp ? void 0 : gp.has(Zp)
                        })
                      } return {
                    id: this.mirror.getId(pp.node),
                    attributes: op
                  }
                })).filter((pp => !op.has(pp.id))).filter((pp => this.mirror.has(pp.id))),
                removes: this.removes,
                adds: pp
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Dp.texts.length || Dp.attributes.length || Dp.removes.length || Dp.adds.length) && this.mutationCb(Dp)
            })), zo(this, "bufferBelongsToIframe", (pp => this.doc === pp.contentDocument)), zo(this, "genTextAreaValueMutation", (pp => {
              let op = this.attributeMap.get(pp);
              op || (op = {
                node: pp,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(op), this.attributeMap.set(pp, op));
              const gp = Array.from(sp.childNodes(pp), (pp => sp.textContent(pp) || "")).join("");
              op.attributes.value = So({
                element: pp,
                maskInputOptions: this.maskInputOptions,
                tagName: pp.tagName,
                type: so(pp),
                value: gp,
                maskInputFn: this.maskInputFn
              })
            })), zo(this, "processMutation", (pp => {
              if (!Sg(pp.target, this.mirror, this.slimDOMOptions)) switch (pp.type) {
                case "characterData": {
                  const op = sp.textContent(pp.target);
                  vg(pp.target, this.blockClass, this.blockSelector, !1) || op === pp.oldValue || this.texts.push({
                    value: Ko(pp.target, this.maskTextClass, this.maskTextSelector, !0) && op ? this.maskTextFn ? this.maskTextFn(op, Vg(pp.target)) : op.replace(/[\S]/g, "*") : op,
                    node: pp.target
                  });
                  break
                }
                case "attributes": {
                  var op;
                  const Zp = pp.target,
                    Tp = Ro(Zp.tagName),
                    zp = pp.attributeName,
                    Op = null !== (op = pp.attributeNamespace) && void 0 !== op ? op : null;
                  let Dp = function(pp, op, gp) {
                      if (!gp) return op;
                      const Zp = pp.getAttributeNodeNS(gp, op);
                      if (Zp) return Zp.name;
                      if ("http://www.w3.org/1999/xlink" === gp) return `xlink:${op}`;
                      if ("http://www.w3.org/XML/1998/namespace" === gp) return `xml:${op}`;
                      if ("http://www.w3.org/2000/xmlns/" === gp) return "xmlns" === op ? op : `xmlns:${op}`;
                      const Tp = pp.lookupPrefix(gp);
                      return Tp ? `${Tp}:${op}` : op
                    }(Zp, zp, Op),
                    ap = Op ? Zp.getAttributeNS(Op, zp) : pp.target.getAttribute(zp);
                  if ("value" === Dp) {
                    const pp = Zp,
                      op = so(pp);
                    ap = So({
                      element: pp,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Zp.tagName,
                      type: op,
                      value: ap,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (vg(pp.target, this.blockClass, this.blockSelector, !1) || ap === pp.oldValue) return;
                  let Bp = this.attributeMap.get(pp.target);
                  const Ip = "iframe" === Tp && "src" === Dp;
                  if (Ip && !this.keepIframeSrcFn(ap) && Zp.contentDocument) return;
                  if ("type" === Dp && "input" === Tp && "password" === (pp.oldValue || "").toLowerCase() && Zp.setAttribute("data-rr-is-password", "true"), !to(Tp, Dp)) {
                    var gp;
                    Bp || (Bp = {
                      node: pp.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Bp), this.attributeMap.set(pp.target, Bp));
                    const op = ho(this.doc, Tp, Ro(Dp), ap, Zp, this.dataURLOptions);
                    if (Ip && !this.keepIframeSrcFn(ap) && (Dp = "rr_src"), Bp.attributes[Dp] = op, null === (gp = this.generatedAttributes.get(pp.target)) || void 0 === gp || gp.delete(Dp), "style" === Dp) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (pp) {
                        this.unattachedDoc = this.doc
                      }
                      const op = this.unattachedDoc.createElement("span"),
                        gp = Zp.style;
                      pp.oldValue && (op.style.cssText = pp.oldValue);
                      for (const pp of Array.from(gp)) {
                        const Zp = gp.getPropertyValue(pp),
                          Tp = gp.getPropertyPriority(pp);
                        Zp !== op.style.getPropertyValue(pp) || Tp !== op.style.getPropertyPriority(pp) ? Bp.styleDiff[pp] = "" === Tp ? Zp : [Zp, Tp] : Bp._unchangedStyles[pp] = [Zp, Tp]
                      }
                      for (const pp of Array.from(op.style)) "" === gp.getPropertyValue(pp) && (Bp.styleDiff[pp] = !1)
                    } else if ("open" === Dp && "dialog" === Tp) {
                      Bp.attributes.rr_open_mode = Zp.matches("dialog:modal") ? "modal" : "non-modal";
                      let op = this.generatedAttributes.get(pp.target);
                      op || (op = new Set, this.generatedAttributes.set(pp.target, op)), op.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (vg(pp.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === pp.target.tagName) return void this.genTextAreaValueMutation(pp.target);
                  pp.addedNodes.forEach((op => this.genAdds(op, pp.target))), pp.removedNodes.forEach((op => {
                    const gp = this.mirror.getId(op),
                      Zp = Do(pp.target) ? this.mirror.getId(sp.host(pp.target)) : this.mirror.getId(pp.target);
                    vg(pp.target, this.blockClass, this.blockSelector, !1) || Sg(op, this.mirror, this.slimDOMOptions) || ! function(pp, op) {
                      return -1 !== op.getId(pp)
                    }(op, this.mirror) || (this.addedSet.has(op) ? (cg(this.addedSet, op), this.droppedSet.add(op)) : this.addedSet.has(pp.target) && -1 === gp || Rg(pp.target, this.mirror) || (this.movedSet.has(op) && this.movedMap[mg(gp, Zp)] ? cg(this.movedSet, op) : (this.removes.push({
                      parentId: Zp,
                      id: gp,
                      isShadow: !(!Do(pp.target) || !ao(pp.target)) || void 0
                    }), function(pp, op) {
                      const gp = [pp];
                      for (; gp.length;) {
                        const pp = gp.pop();
                        op.has(pp) || (op.add(pp), sp.childNodes(pp).forEach((pp => gp.push(pp))))
                      }
                    }(op, this.removesSubTreeCache))), this.mapRemoves.add(op))
                  }))
              }
            })), zo(this, "genAdds", ((pp, op) => {
              if (!this.processedNodeManager.inOtherBuffer(pp, this)) {
                if (this.addedSet.has(pp)) return this.addedSet.delete(pp), void this.addedSet.add(pp);
                if (!this.movedSet.has(pp)) {
                  if (this.mirror.hasNode(pp)) {
                    if (Sg(pp, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(pp);
                    let gp = null;
                    op && this.mirror.hasNode(op) && (gp = this.mirror.getId(op)), gp && -1 !== gp && (this.movedMap[mg(this.mirror.getId(pp), gp)] = !0)
                  } else this.addedSet.add(pp), this.droppedSet.delete(pp);
                  if (!vg(pp, this.blockClass, this.blockSelector, !1)) {
                    if (pp.nodeType === pp.TEXT_NODE) return;
                    const op = sp.childNodes(pp);
                    for (let pp = 0, gp = op.length; gp > pp; pp++) {
                      const gp = op[pp];
                      gp && this.genAdds(gp)
                    }
                    if (sg(pp)) {
                      const op = sp.childNodes(sp.shadowRoot(pp));
                      for (let gp = 0, Zp = op.length; Zp > gp; gp++) {
                        const Zp = op[gp];
                        Zp && (this.processedNodeManager.add(Zp, this), this.genAdds(Zp, pp))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(pp) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((op => {
              this[op] = pp[op]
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
            for (const pp of this.mapRemoves) this.mapRemoves.delete(pp), this.mirror.removeNodeFromMap(pp)
          }
          isBlockedAtEmission(pp) {
            const op = this.blockClass,
              gp = op && "string" != typeof op && (op.global || op.sticky) ? new RegExp(op) : null;
            for (; pp;) {
              if (gp && (gp.lastIndex = 0), vg(pp, gp || op, this.blockSelector, !0)) return !0;
              const Zp = "getRootNode" in pp ? sp.getRootNode(pp) : null;
              pp = (null == Zp ? void 0 : Zp.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? sp.host(Zp) : null
            }
            return !1
          }
        };

      function cg(pp, op) {
        const gp = [op];
        for (; gp.length;) {
          const op = gp.pop();
          if (pp.delete(op), op.nodeType === op.TEXT_NODE) continue;
          const Zp = sp.childNodes(op);
          for (let pp = 0, Tp = Zp.length; Tp > pp; pp++) {
            const op = Zp[pp];
            op && gp.push(op)
          }
        }
      }

      function Gg(pp, op, gp) {
        return 0 !== pp.size && function(pp, op) {
          const gp = sp.parentNode(op);
          return !!gp && pp.has(gp)
        }(pp, op)
      }

      function wg(pp, op) {
        if (0 === pp.size) return !1;
        let gp = sp.parentNode(op);
        for (; gp;) {
          if (pp.has(gp)) return !0;
          gp = sp.parentNode(gp)
        }
        return !1
      }
      var Pg = function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return ng ? function() {
            try {
              return pp(...arguments)
            } catch (pp) {
              if (ng && !0 === ng(pp, op)) return;
              throw pp
            }
          } : pp
        },
        Hg = [];

      function ug(pp) {
        try {
          if ("composedPath" in pp) {
            const op = pp.composedPath();
            if (op.length) return op[0]
          } else if ("path" in pp && pp.path.length) return pp.path[0]
        } catch (pp) {}
        return pp && pp.target
      }

      function Yg(pp, op) {
        const gp = new Wg;
        let Zp;
        gp.init(pp);
        try {
          Zp = new(Ap())(Pg(gp.processMutations.bind(gp)));
          const Tp = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return pp.attributeFilter && pp.attributeFilter.length > 0 && (Tp.attributeFilter = pp.attributeFilter), Zp.observe(op, Tp), Hg.push(gp), {
            observer: Zp,
            buffer: gp
          }
        } catch (pp) {
          try {
            null == Zp || Zp.disconnect(), gp.destroy(), gp.reset()
          } catch (pp) {}
          throw pp
        }
      }

      function xg(pp) {
        let {
          scrollCb: op,
          doc: gp,
          mirror: Zp,
          blockClass: Tp,
          blockSelector: zp,
          sampling: Op
        } = pp;
        const Dp = new Map,
          ap = pp => {
            const Op = ug(pp);
            if (!Op || vg(Op, Tp, zp, !0)) return;
            const ap = Zp.getId(Op);
            let Bp, Ip;
            if (Op === gp && gp.defaultView) {
              const pp = Ug(gp.defaultView);
              Bp = pp.left, Ip = pp.top
            } else Bp = Op.scrollLeft, Ip = Op.scrollTop;
            const lp = `${Bp},${Ip}`;
            Dp.get(ap) !== lp && (Dp.set(ap, lp), op({
              id: ap,
              x: Bp,
              y: Ip
            }))
          },
          Bp = [ag("scroll", Pg(qg(Pg((pp => ap(pp))), Op.scroll || 100)), gp)];
        return "onscrollend" in gp && Bp.push(ag("scrollend", Pg(ap), gp)), () => Bp.forEach((pp => pp()))
      }

      function Qg(pp, op) {
        for (let gp = Hg.length - 1; gp >= 0; gp--) {
          const Zp = Hg[gp];
          if (!Zp) continue;
          let Tp = Zp.bufferBelongsToIframe(pp);
          !Tp && op && op.has(Zp.bufferDoc()) && (Tp = !0), Tp && (Zp.reset(), Hg.splice(gp, 1))
        }
      }
      var Eg = ["INPUT", "TEXTAREA", "SELECT"],
        hg = new WeakMap;

      function tg(pp) {
        return function pp(op, gp) {
          if (pZ("CSSGroupingRule") && op.parentRule instanceof CSSGroupingRule || pZ("CSSMediaRule") && op.parentRule instanceof CSSMediaRule || pZ("CSSSupportsRule") && op.parentRule instanceof CSSSupportsRule || pZ("CSSConditionRule") && op.parentRule instanceof CSSConditionRule) {
            const Zp = Array.from(op.parentRule.cssRules).indexOf(op);
            return gp.unshift(Zp), pp(op.parentRule, gp)
          }
          if (op.parentStyleSheet) {
            const pp = Array.from(op.parentStyleSheet.cssRules).indexOf(op);
            gp.unshift(pp)
          }
          return gp
        }(pp, [])
      }

      function eg(pp, op, gp) {
        let Zp, Tp;
        return pp ? (pp.ownerNode ? Zp = op.getId(pp.ownerNode) : Tp = gp.getId(pp), {
          styleId: Tp,
          id: Zp
        }) : {}
      }

      function fg(pp, op) {
        let {
          mirror: gp,
          stylesheetManager: Zp
        } = pp;
        var Tp, zp;
        let Op = null;
        Op = gp.getId("#document" === op.nodeName ? op : sp.host(op));
        const Dp = "#document" === op.nodeName ? null === (Tp = op.defaultView) || void 0 === Tp ? void 0 : Tp.Document : null === (zp = op.ownerDocument) || void 0 === zp || null === (zp = zp.defaultView) || void 0 === zp ? void 0 : zp.ShadowRoot,
          ap = (null == Dp ? void 0 : Dp.prototype) ? Object.getOwnPropertyDescriptor(null == Dp ? void 0 : Dp.prototype, "adoptedStyleSheets") : void 0;
        return null !== Op && -1 !== Op && Dp && ap ? (Object.defineProperty(op, "adoptedStyleSheets", {
          configurable: ap.configurable,
          enumerable: ap.enumerable,
          get() {
            var pp;
            return null === (pp = ap.get) || void 0 === pp ? void 0 : pp.call(this)
          },
          set(pp) {
            let op;
            try {
              var gp;
              op = null === (gp = ap.set) || void 0 === gp ? void 0 : gp.call(this, pp)
            } catch (pp) {
              if (pp && "object" == typeof pp && "NotAllowedError" === pp.name) return;
              throw pp
            }
            if (null !== Op && -1 !== Op) try {
              Zp.adoptStyleSheets(pp, Op)
            } catch (pp) {}
            return op
          }
        }), Pg((() => {
          Object.defineProperty(op, "adoptedStyleSheets", {
            configurable: ap.configurable,
            enumerable: ap.enumerable,
            get: ap.get,
            set: ap.set
          })
        }))) : () => {}
      }
      var Kg = new Set;

      function Ng(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gp = pp.doc.defaultView;
        if (!gp) return () => {};
        let Tp, zp;
        ! function(pp, op) {
          const {
            mutationCb: gp,
            mousemoveCb: Zp,
            mouseInteractionCb: Tp,
            scrollCb: zp,
            viewportResizeCb: Op,
            inputCb: Dp,
            mediaInteractionCb: ap,
            styleSheetRuleCb: Bp,
            styleDeclarationCb: Ip,
            canvasMutationCb: lp,
            fontCb: bp,
            selectionCb: jp,
            customElementCb: qp
          } = pp;
          pp.mutationCb = function() {
            op.mutation && op.mutation(...arguments), gp(...arguments)
          }, pp.mousemoveCb = function() {
            op.mousemove && op.mousemove(...arguments), Zp(...arguments)
          }, pp.mouseInteractionCb = function() {
            op.mouseInteraction && op.mouseInteraction(...arguments), Tp(...arguments)
          }, pp.scrollCb = function() {
            op.scroll && op.scroll(...arguments), zp(...arguments)
          }, pp.viewportResizeCb = function() {
            op.viewportResize && op.viewportResize(...arguments), Op(...arguments)
          }, pp.inputCb = function() {
            op.input && op.input(...arguments), Dp(...arguments)
          }, pp.mediaInteractionCb = function() {
            op.mediaInteaction && op.mediaInteaction(...arguments), ap(...arguments)
          }, pp.styleSheetRuleCb = function() {
            op.styleSheetRule && op.styleSheetRule(...arguments), Bp(...arguments)
          }, pp.styleDeclarationCb = function() {
            op.styleDeclaration && op.styleDeclaration(...arguments), Ip(...arguments)
          }, pp.canvasMutationCb = function() {
            op.canvasMutation && op.canvasMutation(...arguments), lp(...arguments)
          }, pp.fontCb = function() {
            op.font && op.font(...arguments), bp(...arguments)
          }, pp.selectionCb = function() {
            op.selection && op.selection(...arguments), jp(...arguments)
          }, pp.customElementCb = function() {
            op.customElement && op.customElement(...arguments), qp(...arguments)
          }
        }(pp, op);
        const Op = [],
          Dp = Pg((() => {
            try {
              if (zp) try {
                zp.destroy(), zp.reset()
              } finally {
                const pp = Hg.indexOf(zp); - 1 !== pp && Hg.splice(pp, 1)
              }
              pp.shadowDomManager.resetForDoc(pp.doc), null == Tp || Tp.disconnect()
            } finally {
              lg(Op)
            }
          })),
          lp = (pp, op) => {
            const gp = Pg((() => {
              try {
                return op()
              } catch (op) {
                throw Kg.add(pp), op
              }
            }))();
            "function" == typeof gp && Op.push(gp)
          };
        try {
          if (pp.recordDOM && lp("mutation", (() => {
              const op = Yg(pp, pp.doc);
              Tp = op.observer, zp = op.buffer
            })), lp("move", (() => function(pp) {
              let {
                mousemoveCb: op,
                sampling: gp,
                doc: Zp,
                mirror: Tp
              } = pp;
              if (!1 === gp.mousemove) return () => {};
              const zp = "number" == typeof gp.mousemove ? gp.mousemove : 50,
                Op = "number" == typeof gp.mousemoveCallback ? gp.mousemoveCallback : 500;
              let Dp, Bp = [];
              const Ip = qg(Pg((pp => {
                  const gp = Date.now() - Dp;
                  op(Bp.map((pp => (pp.timeOffset -= gp, pp))), pp), Bp = [], Dp = null
                })), Op),
                lp = Pg(qg(Pg((pp => {
                  const op = ug(pp),
                    {
                      clientX: gp,
                      clientY: Zp
                    } = Fg(pp) ? pp.changedTouches[0] : pp;
                  Dp || (Dp = ig()), Bp.push({
                    x: gp,
                    y: Zp,
                    id: Tp.getId(op),
                    timeOffset: ig() - Dp
                  }), Ip("undefined" != typeof DragEvent && pp instanceof DragEvent ? ap.Drag : pp instanceof MouseEvent ? ap.MouseMove : ap.TouchMove)
                })), zp, {
                  trailing: !1
                })),
                bp = [ag("mousemove", lp, Zp), ag("touchmove", lp, Zp), ag("drag", lp, Zp)];
              return Pg((() => {
                bp.forEach((pp => pp()))
              }))
            }(pp))), lp("mouseInteraction", (() => function(pp) {
              let {
                mouseInteractionCb: op,
                doc: gp,
                mirror: Tp,
                blockClass: zp,
                blockSelector: Op,
                sampling: Dp
              } = pp;
              if (!1 === Dp.mouseInteraction) return () => {};
              const ap = !0 === Dp.mouseInteraction || void 0 === Dp.mouseInteraction ? {} : Dp.mouseInteraction,
                lp = [];
              let bp = null;
              return Object.keys(Bp).filter((pp => Number.isNaN(Number(pp)) && !pp.endsWith("_Departed") && !1 !== ap[pp])).forEach((pp => {
                let Dp = Ro(pp);
                const ap = (pp => gp => {
                  const Dp = ug(gp);
                  if (vg(Dp, zp, Op, !0)) return;
                  let ap = null,
                    lp = pp;
                  if ("pointerType" in gp) {
                    switch (gp.pointerType) {
                      case "mouse":
                        ap = Ip.Mouse;
                        break;
                      case "touch":
                        ap = Ip.Touch;
                        break;
                      case "pen":
                        ap = Ip.Pen
                    }
                    ap === Ip.Touch && (Bp[pp] === Bp.MouseDown ? lp = "TouchStart" : Bp[pp] === Bp.MouseUp && (lp = "TouchEnd"))
                  } else Fg(gp) && (ap = Ip.Touch);
                  null !== ap ? (bp = ap, (lp.startsWith("Touch") && ap === Ip.Touch || lp.startsWith("Mouse") && ap === Ip.Mouse) && (ap = null)) : Bp[pp] === Bp.Click && (ap = bp, bp = null);
                  const jp = Fg(gp) ? gp.changedTouches[0] : gp;
                  if (!jp) return;
                  const qp = Tp.getId(Dp),
                    {
                      clientX: Cp,
                      clientY: ip
                    } = jp;
                  Pg(op)(Zp({
                    type: Bp[lp],
                    id: qp,
                    x: Cp,
                    y: ip
                  }, null !== ap && {
                    pointerType: ap
                  }))
                })(pp);
                if (window.PointerEvent) switch (Bp[pp]) {
                  case Bp.MouseDown:
                  case Bp.MouseUp:
                    Dp = Dp.replace("mouse", "pointer");
                    break;
                  case Bp.TouchStart:
                  case Bp.TouchEnd:
                    return
                }
                lp.push(ag(Dp, ap, gp))
              })), Pg((() => {
                lp.forEach((pp => pp()))
              }))
            }(pp))), lp("scroll", (() => xg(pp))), lp("viewportResize", (() => function(pp, op) {
              let {
                viewportResizeCb: gp
              } = pp, {
                win: Zp
              } = op, Tp = -1, zp = -1;
              return ag("resize", Pg(qg(Pg((() => {
                const pp = rg(),
                  op = dg();
                Tp === pp && zp === op || (gp({
                  width: Number(op),
                  height: Number(pp)
                }), Tp = pp, zp = op)
              })), 200)), Zp)
            }(pp, {
              win: gp
            }))), lp("input", (() => function(pp) {
              let {
                inputCb: op,
                doc: gp,
                mirror: Tp,
                blockClass: zp,
                blockSelector: Op,
                ignoreClass: Dp,
                ignoreSelector: ap,
                maskInputOptions: Bp,
                maskInputFn: Ip,
                sampling: lp,
                userTriggeredOnInput: bp
              } = pp;

              function jp(pp) {
                let op = ug(pp);
                const Zp = pp.isTrusted,
                  Tp = gp.defaultView;
                if (op && Tp && !(op instanceof Tp.HTMLElement)) return;
                const lp = op && op.tagName;
                if (op && "OPTION" === lp && (op = sp.parentElement(op)), !op || !lp || 0 > Eg.indexOf(lp) || vg(op, zp, Op, !0)) return;
                if (op.classList.contains(Dp) || ap && op.matches(ap)) return;
                let jp = op.value,
                  Cp = !1;
                const ip = so(op) || "";
                "radio" === ip || "checkbox" === ip ? Cp = op.checked : (Bp[lp.toLowerCase()] || Bp[ip]) && (jp = So({
                  element: op,
                  maskInputOptions: Bp,
                  tagName: lp,
                  type: ip,
                  value: jp,
                  maskInputFn: Ip
                })), qp(op, bp ? {
                  text: jp,
                  isChecked: Cp,
                  userTriggered: Zp
                } : {
                  text: jp,
                  isChecked: Cp
                });
                const Up = op.name;
                "radio" === ip && Up && Cp && gp.querySelectorAll(`input[type="radio"][name="${Up}"]`).forEach((pp => {
                  if (pp !== op) {
                    const op = pp.value;
                    qp(pp, bp ? {
                      text: op,
                      isChecked: !Cp,
                      userTriggered: !1
                    } : {
                      text: op,
                      isChecked: !Cp
                    })
                  }
                }))
              }

              function qp(pp, gp) {
                const zp = hg.get(pp);
                if (!zp || zp.text !== gp.text || zp.isChecked !== gp.isChecked) {
                  hg.set(pp, gp);
                  const zp = Tp.getId(pp);
                  Pg(op)(Zp(Zp({}, gp), {}, {
                    id: zp
                  }))
                }
              }
              const Cp = ("last" === lp.input ? ["change"] : ["input", "change"]).map((pp => ag(pp, Pg(jp), gp))),
                ip = gp.defaultView;
              if (!ip) return () => {
                Cp.forEach((pp => pp()))
              };
              const Up = ip.Object.getOwnPropertyDescriptor(ip.HTMLInputElement.prototype, "value");
              return Up && Up.set && Cp.push(...[
                [ip.HTMLInputElement.prototype, "value"],
                [ip.HTMLInputElement.prototype, "checked"],
                [ip.HTMLSelectElement.prototype, "value"],
                [ip.HTMLTextAreaElement.prototype, "value"],
                [ip.HTMLSelectElement.prototype, "selectedIndex"],
                [ip.HTMLOptionElement.prototype, "selected"]
              ].map((pp => Cg(pp[0], pp[1], {
                set() {
                  Pg(jp)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, ip)))), Pg((() => {
                lg(Cp)
              }))
            }(pp))), lp("mediaInteraction", (() => function(pp) {
              let {
                mediaInteractionCb: op,
                blockClass: gp,
                blockSelector: Zp,
                mirror: Tp,
                sampling: zp,
                doc: Op
              } = pp;
              const Dp = Pg((pp => qg(Pg((zp => {
                  const Op = ug(zp);
                  if (!Op || vg(Op, gp, Zp, !0)) return;
                  const {
                    currentTime: Dp,
                    volume: ap,
                    muted: Bp,
                    playbackRate: Ip,
                    loop: lp
                  } = Op;
                  op({
                    type: pp,
                    id: Tp.getId(Op),
                    currentTime: Dp,
                    volume: ap,
                    muted: Bp,
                    playbackRate: Ip,
                    loop: lp
                  })
                })), zp.media || 500))),
                ap = [ag("play", Dp(bp.Play), Op), ag("pause", Dp(bp.Pause), Op), ag("seeked", Dp(bp.Seeked), Op), ag("volumechange", Dp(bp.VolumeChange), Op), ag("ratechange", Dp(bp.RateChange), Op)];
              return Pg((() => {
                ap.forEach((pp => pp()))
              }))
            }(pp))), pp.recordDOM) {
            const op = function(pp) {
              const op = new Map,
                gp = new Set;
              let Zp = !0;
              const Tp = pp => {
                  if (Zp) try {
                    pp()
                  } catch (pp) {}
                },
                zp = pp => {
                  var gp;
                  const Zp = op.get(pp);
                  if (Zp) {
                    for (; null === (gp = Zp[0]) || void 0 === gp ? void 0 : gp.ready;) {
                      const pp = Zp.shift();
                      (null == pp ? void 0 : pp.emit) && Tp(pp.emit)
                    }
                    0 === Zp.length && op.delete(pp)
                  }
                };
              return {
                queueMutation(pp, gp) {
                  if (!pp) return void Tp(gp);
                  const Zp = op.get(pp);
                  Zp ? (Zp.push({
                    emit: gp,
                    ready: !0
                  }), zp(pp)) : Tp(gp)
                },
                queuePendingMutation(Op, Dp, ap) {
                  if (!Zp) return () => {};
                  let Bp = op.get(Op);
                  Bp || (Bp = [], op.set(Op, Bp));
                  const Ip = {
                    emit: Dp,
                    ready: !1
                  };
                  Bp.push(Ip);
                  let lp, bp = !1,
                    jp = !1;
                  const qp = () => {
                    bp || jp || (bp = !0, void 0 !== lp && gp.delete(lp), Ip.ready = !0, Ip.emit = void 0, zp(Op))
                  };
                  try {
                    lp = pp.setTimeout(qp, 5e3), bp || jp ? pp.clearTimeout(lp) : gp.add(lp)
                  } catch (pp) {
                    qp()
                  }
                  return op => {
                    !jp && Zp && (jp = !0, void 0 !== lp && (pp.clearTimeout(lp), gp.delete(lp)), bp ? op && Tp(ap) : (Ip.ready = !0, op || (Ip.emit = void 0), zp(Op)))
                  }
                },
                reset() {
                  Zp = !1, gp.forEach((op => pp.clearTimeout(op))), gp.clear(), op.clear()
                }
              }
            }(gp);
            Op.push(op.reset), lp("styleSheet", (() => function(pp, op) {
              let {
                styleSheetRuleCb: gp,
                mirror: Zp,
                stylesheetManager: Tp
              } = pp, {
                win: zp,
                mutationQueue: Op
              } = op;
              if (!zp.CSSStyleSheet || !zp.CSSStyleSheet.prototype) return () => {};
              const Dp = zp.CSSStyleSheet.prototype.insertRule;
              zp.CSSStyleSheet.prototype.insertRule = new Proxy(Dp, {
                apply: Pg(((pp, op, zp) => {
                  const [Dp] = zp, ap = pp.apply(op, zp);
                  Tp.onCssomSheetMutation(op);
                  const {
                    id: Bp,
                    styleId: Ip
                  } = eg(op, Zp, Tp.styleMirror);
                  return (Bp && -1 !== Bp || Ip && -1 !== Ip) && Op.queueMutation(op, (() => gp({
                    id: Bp,
                    styleId: Ip,
                    adds: [{
                      rule: Dp,
                      index: ap
                    }]
                  }))), ap
                }), "host")
              }), zp.CSSStyleSheet.prototype.addRule = function(pp, op) {
                let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return zp.CSSStyleSheet.prototype.insertRule.apply(this, [`${pp} { ${op} }`, gp])
              };
              const ap = zp.CSSStyleSheet.prototype.deleteRule;
              let Bp, Ip;
              zp.CSSStyleSheet.prototype.deleteRule = new Proxy(ap, {
                apply: Pg(((pp, op, zp) => {
                  const [Dp] = zp, ap = pp.apply(op, zp);
                  Tp.onCssomSheetMutation(op);
                  const {
                    id: Bp,
                    styleId: Ip
                  } = eg(op, Zp, Tp.styleMirror);
                  return (Bp && -1 !== Bp || Ip && -1 !== Ip) && Op.queueMutation(op, (() => gp({
                    id: Bp,
                    styleId: Ip,
                    removes: [{
                      index: Dp
                    }]
                  }))), ap
                }), "host")
              }), zp.CSSStyleSheet.prototype.removeRule = function(pp) {
                return zp.CSSStyleSheet.prototype.deleteRule.apply(this, [pp])
              }, zp.CSSStyleSheet.prototype.replace && (Bp = zp.CSSStyleSheet.prototype.replace, zp.CSSStyleSheet.prototype.replace = new Proxy(Bp, {
                apply: Pg(((pp, op, zp) => {
                  const [Dp] = zp, ap = pp.apply(op, zp);
                  try {
                    const pp = null == ap ? void 0 : ap.then;
                    if (op.ownerNode || !ap || "function" != typeof pp) return ap;
                    Tp.onCssomSheetMutation(op);
                    const {
                      id: zp,
                      styleId: Bp
                    } = eg(op, Zp, Tp.styleMirror);
                    if (!(zp && -1 !== zp || Bp && -1 !== Bp)) return ap;
                    const Ip = Op.queuePendingMutation(op, (() => gp({
                      id: zp,
                      styleId: Bp,
                      replace: Dp
                    })), (() => {
                      const pp = jo(op);
                      null !== pp && gp({
                        id: zp,
                        styleId: Bp,
                        replace: pp
                      })
                    }));
                    try {
                      pp.call(ap, (() => Ip(!0)), (() => Ip(!1)))
                    } catch (gp) {
                      Ip(!1)
                    }
                  } catch (gp) {}
                  return ap
                }), "host")
              })), zp.CSSStyleSheet.prototype.replaceSync && (Ip = zp.CSSStyleSheet.prototype.replaceSync, zp.CSSStyleSheet.prototype.replaceSync = new Proxy(Ip, {
                apply: Pg(((pp, op, zp) => {
                  const [Dp] = zp, ap = pp.apply(op, zp);
                  Tp.onCssomSheetMutation(op);
                  const {
                    id: Bp,
                    styleId: Ip
                  } = eg(op, Zp, Tp.styleMirror);
                  return (Bp && -1 !== Bp || Ip && -1 !== Ip) && Op.queueMutation(op, (() => gp({
                    id: Bp,
                    styleId: Ip,
                    replaceSync: Dp
                  }))), ap
                }), "host")
              }));
              const lp = {};
              oZ("CSSGroupingRule") ? lp.CSSGroupingRule = zp.CSSGroupingRule : (oZ("CSSMediaRule") && (lp.CSSMediaRule = zp.CSSMediaRule), oZ("CSSConditionRule") && (lp.CSSConditionRule = zp.CSSConditionRule), oZ("CSSSupportsRule") && (lp.CSSSupportsRule = zp.CSSSupportsRule));
              const bp = {};
              return Object.entries(lp).forEach((pp => {
                let [op, zp] = pp;
                bp[op] = {
                  insertRule: zp.prototype.insertRule,
                  deleteRule: zp.prototype.deleteRule
                }, zp.prototype.insertRule = new Proxy(bp[op].insertRule, {
                  apply: Pg(((pp, op, zp) => {
                    const [Dp] = zp, ap = pp.apply(op, zp);
                    Tp.onCssomSheetMutation(op.parentStyleSheet);
                    const {
                      id: Bp,
                      styleId: Ip
                    } = eg(op.parentStyleSheet, Zp, Tp.styleMirror);
                    if (op.parentStyleSheet && (Bp && -1 !== Bp || Ip && -1 !== Ip)) {
                      const pp = [...tg(op), ap];
                      Op.queueMutation(op.parentStyleSheet, (() => gp({
                        id: Bp,
                        styleId: Ip,
                        adds: [{
                          rule: Dp,
                          index: pp
                        }]
                      })))
                    }
                    return ap
                  }), "host")
                }), zp.prototype.deleteRule = new Proxy(bp[op].deleteRule, {
                  apply: Pg(((pp, op, zp) => {
                    const [Dp] = zp, ap = pp.apply(op, zp);
                    Tp.onCssomSheetMutation(op.parentStyleSheet);
                    const {
                      id: Bp,
                      styleId: Ip
                    } = eg(op.parentStyleSheet, Zp, Tp.styleMirror);
                    if (op.parentStyleSheet && (Bp && -1 !== Bp || Ip && -1 !== Ip)) {
                      const pp = [...tg(op), Dp];
                      Op.queueMutation(op.parentStyleSheet, (() => gp({
                        id: Bp,
                        styleId: Ip,
                        removes: [{
                          index: pp
                        }]
                      })))
                    }
                    return ap
                  }), "host")
                })
              })), Pg((() => {
                zp.CSSStyleSheet.prototype.insertRule = Dp, zp.CSSStyleSheet.prototype.deleteRule = ap, Bp && (zp.CSSStyleSheet.prototype.replace = Bp), Ip && (zp.CSSStyleSheet.prototype.replaceSync = Ip), Object.entries(lp).forEach((pp => {
                  let [op, gp] = pp;
                  gp.prototype.insertRule = bp[op].insertRule, gp.prototype.deleteRule = bp[op].deleteRule
                }))
              }))
            }(pp, {
              win: gp,
              mutationQueue: op
            }))), lp("adoptedStyleSheet", (() => fg(pp, pp.doc))), lp("styleDeclaration", (() => function(pp, op) {
              let {
                styleDeclarationCb: gp,
                mirror: Zp,
                ignoreCSSAttributes: Tp,
                stylesheetManager: zp
              } = pp, {
                win: Op,
                mutationQueue: Dp
              } = op;
              const ap = Op.CSSStyleDeclaration.prototype.setProperty;
              Op.CSSStyleDeclaration.prototype.setProperty = new Proxy(ap, {
                apply: Pg(((pp, op, Op) => {
                  var ap;
                  const [Bp, Ip, lp] = Op, bp = pp.apply(op, Op);
                  if (Tp.has(Bp)) return bp;
                  const jp = null === (ap = op.parentRule) || void 0 === ap ? void 0 : ap.parentStyleSheet;
                  zp.onCssomSheetMutation(jp);
                  const {
                    id: qp,
                    styleId: Cp
                  } = eg(jp, Zp, zp.styleMirror);
                  if (qp && -1 !== qp || Cp && -1 !== Cp) {
                    const pp = tg(op.parentRule);
                    Dp.queueMutation(jp, (() => gp({
                      id: qp,
                      styleId: Cp,
                      set: {
                        property: Bp,
                        value: Ip,
                        priority: lp
                      },
                      index: pp
                    })))
                  }
                  return bp
                }), "host")
              });
              const Bp = Op.CSSStyleDeclaration.prototype.removeProperty;
              return Op.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Bp, {
                apply: Pg(((pp, op, Op) => {
                  var ap;
                  const [Bp] = Op, Ip = pp.apply(op, Op);
                  if (Tp.has(Bp)) return Ip;
                  const lp = null === (ap = op.parentRule) || void 0 === ap ? void 0 : ap.parentStyleSheet;
                  zp.onCssomSheetMutation(lp);
                  const {
                    id: bp,
                    styleId: jp
                  } = eg(lp, Zp, zp.styleMirror);
                  if (bp && -1 !== bp || jp && -1 !== jp) {
                    const pp = tg(op.parentRule);
                    Dp.queueMutation(lp, (() => gp({
                      id: bp,
                      styleId: jp,
                      remove: {
                        property: Bp
                      },
                      index: pp
                    })))
                  }
                  return Ip
                }), "host")
              }), Pg((() => {
                Op.CSSStyleDeclaration.prototype.setProperty = ap, Op.CSSStyleDeclaration.prototype.removeProperty = Bp
              }))
            }(pp, {
              win: gp,
              mutationQueue: op
            }))), pp.collectFonts && lp("font", (() => function(pp) {
              let {
                fontCb: op,
                doc: gp
              } = pp;
              const Zp = gp.defaultView;
              if (!Zp) return () => {};
              const Tp = [],
                zp = new WeakMap,
                Op = Zp.FontFace;
              Zp.FontFace = function(pp, op, gp) {
                const Zp = new Op(pp, op, gp);
                return zp.set(Zp, {
                  family: pp,
                  buffer: "string" != typeof op,
                  descriptors: gp,
                  fontSource: "string" == typeof op ? op : JSON.stringify(Array.from(new Uint8Array(op)))
                }), Zp
              };
              const Dp = yp(gp.fonts, "add", (function(pp) {
                return function(gp) {
                  return setTimeout(Pg((() => {
                    const pp = zp.get(gp);
                    pp && (op(pp), zp.delete(gp))
                  })), 0), pp.apply(this, [gp])
                }
              }));
              return Tp.push((() => {
                Zp.FontFace = Op
              })), Tp.push(Dp), Pg((() => {
                Tp.forEach((pp => pp()))
              }))
            }(pp)))
          }
          lp("selection", (() => function(pp) {
            const {
              doc: op,
              mirror: gp,
              blockClass: Zp,
              blockSelector: Tp,
              selectionCb: zp
            } = pp;
            let Op = !0;
            const Dp = Pg((() => {
              const pp = op.getSelection();
              if (!pp || Op && (null == pp ? void 0 : pp.isCollapsed)) return;
              Op = pp.isCollapsed || !1;
              const Dp = [],
                ap = pp.rangeCount || 0;
              for (let op = 0; ap > op; op++) {
                const {
                  startContainer: zp,
                  startOffset: Op,
                  endContainer: ap,
                  endOffset: Bp
                } = pp.getRangeAt(op);
                vg(zp, Zp, Tp, !0) || vg(ap, Zp, Tp, !0) || Dp.push({
                  start: gp.getId(zp),
                  startOffset: Op,
                  end: gp.getId(ap),
                  endOffset: Bp
                })
              }
              zp({
                tl: Dp
              })
            }));
            return Dp(), ag("selectionchange", Dp)
          }(pp))), lp("customElement", (() => function(pp) {
            let {
              doc: op,
              customElementCb: gp
            } = pp;
            const Zp = op.defaultView;
            return Zp && Zp.customElements ? yp(Zp.customElements, "define", (function(pp) {
              return function(op, Zp, Tp) {
                try {
                  gp({
                    define: {
                      name: op
                    }
                  })
                } catch (pp) {
                  console.warn(`Custom element callback failed for ${op}`)
                }
                return pp.apply(this, [op, Zp, Tp])
              }
            })) : () => {}
          }(pp)));
          for (const op of pp.plugins) lp(`plugin:${op.name}`, (() => op.observer(op.callback, gp, op.options)))
        } catch (pp) {
          try {
            Dp()
          } catch (pp) {}
          throw pp
        }
        return Dp
      }

      function pZ(pp) {
        return void 0 !== window[pp]
      }

      function oZ(pp) {
        return Boolean(void 0 !== window[pp] && window[pp].prototype && "insertRule" in window[pp].prototype && "deleteRule" in window[pp].prototype)
      }
      var gZ = class {
          constructor(pp) {
            zo(this, "generateIdFn", void 0), zo(this, "iframeRemoteIdToLocalIdMap", new WeakMap), zo(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = pp
          }
          getId(pp, op, gp, Zp) {
            if (0 > op) return op;
            const Tp = gp || this.getRemoteIdToLocalIdMap(pp),
              zp = Zp || this.getLocalIdToRemoteIdMap(pp);
            let Op = Tp.get(op);
            return void 0 === Op && (Op = this.generateIdFn(), Tp.set(op, Op), zp.set(Op, op)), Op
          }
          getIds(pp, op) {
            const gp = this.getRemoteIdToLocalIdMap(pp),
              Zp = this.getLocalIdToRemoteIdMap(pp);
            return op.map((op => this.getId(pp, op, gp, Zp)))
          }
          getRemoteId(pp, op, gp) {
            var Zp;
            return "number" != typeof op || 0 > op ? op : null !== (Zp = (gp || this.getLocalIdToRemoteIdMap(pp)).get(op)) && void 0 !== Zp ? Zp : -1
          }
          getRemoteIds(pp, op) {
            const gp = this.getLocalIdToRemoteIdMap(pp);
            return op.map((op => this.getRemoteId(pp, op, gp)))
          }
          reset(pp) {
            if (!pp) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(pp), this.iframeLocalIdToRemoteIdMap.delete(pp)
          }
          getRemoteIdToLocalIdMap(pp) {
            let op = this.iframeRemoteIdToLocalIdMap.get(pp);
            return op || (op = new Map, this.iframeRemoteIdToLocalIdMap.set(pp, op)), op
          }
          getLocalIdToRemoteIdMap(pp) {
            let op = this.iframeLocalIdToRemoteIdMap.get(pp);
            return op || (op = new Map, this.iframeLocalIdToRemoteIdMap.set(pp, op)), op
          }
        },
        ZZ = class {
          constructor(pp) {
            zo(this, "iframes", new WeakMap), zo(this, "crossOriginIframeMap", new WeakMap), zo(this, "crossOriginIframeMirror", new gZ(wo)), zo(this, "crossOriginIframeStyleMirror", void 0), zo(this, "crossOriginIframeRootIdMap", new WeakMap), zo(this, "mirror", void 0), zo(this, "mutationCb", void 0), zo(this, "wrappedEmit", void 0), zo(this, "loadListener", void 0), zo(this, "pageHideListener", void 0), zo(this, "stylesheetManager", void 0), zo(this, "recordCrossOriginIframes", void 0), zo(this, "messageHandler", void 0), zo(this, "nestedIframeListeners", new Map), zo(this, "attachedWindows", new WeakMap), zo(this, "attachedDocuments", new WeakMap), zo(this, "attachedIframes", new Map), zo(this, "loadListenerDisposers", new WeakMap), zo(this, "iframeElementsById", new Map), zo(this, "pageHideHandlers", new WeakMap), this.mutationCb = pp.mutationCb, this.wrappedEmit = pp.wrappedEmit, this.stylesheetManager = pp.stylesheetManager, this.recordCrossOriginIframes = pp.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new gZ(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = pp.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(pp) {
            this.iframes.set(pp, !0), pp.contentWindow && this.crossOriginIframeMap.set(pp.contentWindow, pp)
          }
          registerLoadListenerDisposer(pp, op) {
            let gp = this.loadListenerDisposers.get(pp);
            gp || (gp = new Set, this.loadListenerDisposers.set(pp, gp)), gp.add(op);
            const Zp = this.mirror.getId(pp); - 1 !== Zp && this.iframeElementsById.set(Zp, pp)
          }
          getIframeElementById(pp) {
            var op, gp, Zp;
            return null !== (op = null !== (gp = null === (Zp = this.attachedIframes.get(pp)) || void 0 === Zp ? void 0 : Zp.element) && void 0 !== gp ? gp : this.iframeElementsById.get(pp)) && void 0 !== op ? op : null
          }
          forgetIframeId(pp) {
            this.attachedIframes.delete(pp), this.iframeElementsById.delete(pp)
          }
          disposeLoadListeners(pp) {
            const op = this.loadListenerDisposers.get(pp);
            op && (op.forEach((pp => Ig(pp))), this.loadListenerDisposers.delete(pp))
          }
          removePageHideListener(pp) {
            const op = this.pageHideHandlers.get(pp);
            op && (op.forEach((pp => {
              let {
                win: op,
                handler: gp
              } = pp;
              Bg(op, "pagehide", gp)
            })), this.pageHideHandlers.delete(pp))
          }
          addLoadListener(pp) {
            this.loadListener = pp
          }
          addPageHideListener(pp) {
            this.pageHideListener = pp
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(pp, op) {
            const gp = this.mirror.getId(pp);
            return this.attachedIframes.set(gp, {
              element: pp,
              content: op
            }), gp
          }
          attachIframe(pp, op) {
            var gp;
            const Zp = this.trackIframeContent(pp, op);
            if (pp.contentDocument) {
              let op = this.attachedDocuments.get(pp);
              op || (op = new Set, this.attachedDocuments.set(pp, op)), op.add(pp.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Zp,
                nextId: null,
                node: op
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Tp = pp.contentWindow;
            if (this.recordCrossOriginIframes && Tp && !this.nestedIframeListeners.has(Tp)) {
              const op = this.handleMessage.bind(this);
              Ig((() => {
                Tp.addEventListener("message", op), this.nestedIframeListeners.set(Tp, op);
                let gp = this.attachedWindows.get(pp);
                gp || (gp = new Set, this.attachedWindows.set(pp, gp)), gp.add(Tp)
              }))
            }
            Ig((() => {
              const op = pp.contentWindow;
              if (!op) return;
              let gp = this.pageHideHandlers.get(pp);
              if (gp)
                for (const pp of gp)
                  if (pp.win === op) return;
              const Zp = () => {
                var op;
                null === (op = this.pageHideListener) || void 0 === op || op.call(this, pp), pp.contentDocument && this.mirror.removeNodeFromMap(pp.contentDocument)
              };
              op.addEventListener("pagehide", Zp), gp || (gp = new Set, this.pageHideHandlers.set(pp, gp)), gp.add({
                win: op,
                handler: Zp
              })
            })), null === (gp = this.loadListener) || void 0 === gp || gp.call(this, pp), pp.contentDocument && pp.contentDocument.adoptedStyleSheets && pp.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(pp.contentDocument.adoptedStyleSheets, this.mirror.getId(pp.contentDocument))
          }
          handleMessage(pp) {
            const op = pp;
            if ("rrweb" !== op.data.type || op.origin !== op.data.origin) return;
            if (!pp.source) return;
            const gp = this.crossOriginIframeMap.get(pp.source);
            if (!gp) return;
            const Zp = this.transformCrossOriginEvent(gp, op.data.event);
            Zp && this.wrappedEmit(Zp, op.data.isCheckout)
          }
          transformCrossOriginEvent(pp, op) {
            switch (op.type) {
              case Dp.FullSnapshot: {
                this.crossOriginIframeMirror.reset(pp), this.crossOriginIframeStyleMirror.reset(pp), this.replaceIdOnNode(op.data.node, pp);
                const gp = op.data.node.id;
                return this.crossOriginIframeRootIdMap.set(pp, gp), this.patchRootIdOnNode(op.data.node, gp), this.trackIframeContent(pp, op.data.node), {
                  timestamp: op.timestamp,
                  type: Dp.IncrementalSnapshot,
                  data: {
                    source: ap.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(pp),
                      nextId: null,
                      node: op.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Dp.Meta:
              case Dp.Load:
              case Dp.DomContentLoaded:
                return !1;
              case Dp.Plugin:
                return op;
              case Dp.Custom:
                return this.replaceIds(op.data.payload, pp, ["id", "parentId", "previousId", "nextId"]), op;
              case Dp.IncrementalSnapshot:
                switch (op.data.source) {
                  case ap.Mutation:
                    return op.data.adds.forEach((op => {
                      this.replaceIds(op, pp, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(op.node, pp);
                      const gp = this.crossOriginIframeRootIdMap.get(pp);
                      gp && this.patchRootIdOnNode(op.node, gp)
                    })), op.data.removes.forEach((op => {
                      this.replaceIds(op, pp, ["parentId", "id"])
                    })), op.data.attributes.forEach((op => {
                      this.replaceIds(op, pp, ["id"])
                    })), op.data.texts.forEach((op => {
                      this.replaceIds(op, pp, ["id"])
                    })), op;
                  case ap.Drag:
                  case ap.TouchMove:
                  case ap.MouseMove:
                    return op.data.positions.forEach((op => {
                      this.replaceIds(op, pp, ["id"])
                    })), op;
                  case ap.ViewportResize:
                    return !1;
                  case ap.MediaInteraction:
                  case ap.MouseInteraction:
                  case ap.Scroll:
                  case ap.CanvasMutation:
                  case ap.Input:
                    return this.replaceIds(op.data, pp, ["id"]), op;
                  case ap.StyleSheetRule:
                  case ap.StyleDeclaration:
                    return this.replaceIds(op.data, pp, ["id"]), this.replaceStyleIds(op.data, pp, ["styleId"]), op;
                  case ap.Font:
                    return op;
                  case ap.Selection:
                    return op.data.tl.forEach((op => {
                      this.replaceIds(op, pp, ["start", "end"])
                    })), op;
                  case ap.AdoptedStyleSheet:
                    var gp;
                    return this.replaceIds(op.data, pp, ["id"]), this.replaceStyleIds(op.data, pp, ["styleIds"]), null === (gp = op.data.styles) || void 0 === gp || gp.forEach((op => {
                      this.replaceStyleIds(op, pp, ["styleId"])
                    })), op
                }
            }
            return !1
          }
          replace(pp, op, gp, Zp) {
            for (const Tp of Zp)(Array.isArray(op[Tp]) || "number" == typeof op[Tp]) && (op[Tp] = Array.isArray(op[Tp]) ? pp.getIds(gp, op[Tp]) : pp.getId(gp, op[Tp]));
            return op
          }
          replaceIds(pp, op, gp) {
            return this.replace(this.crossOriginIframeMirror, pp, op, gp)
          }
          replaceStyleIds(pp, op, gp) {
            return this.replace(this.crossOriginIframeStyleMirror, pp, op, gp)
          }
          replaceIdOnNode(pp, op) {
            this.replaceIds(pp, op, ["id", "rootId"]), "childNodes" in pp && pp.childNodes.forEach((pp => {
              this.replaceIdOnNode(pp, op)
            }))
          }
          patchRootIdOnNode(pp, op) {
            pp.type === jp.Document || pp.rootId || (pp.rootId = op), "childNodes" in pp && pp.childNodes.forEach((pp => {
              this.patchRootIdOnNode(pp, op)
            }))
          }
          removeIframeById(pp) {
            const op = this.attachedIframes.get(pp),
              gp = (null == op ? void 0 : op.element) || this.iframeElementsById.get(pp) || this.mirror.iG(pp);
            if (this.iframeElementsById.delete(pp), gp) {
              const pp = gp.contentWindow,
                op = this.attachedWindows.get(gp);
              op && (op.forEach((pp => {
                const op = this.nestedIframeListeners.get(pp);
                op && (Bg(pp, "message", op), this.nestedIframeListeners.delete(pp)), this.crossOriginIframeMap.delete(pp)
              })), this.attachedWindows.delete(gp)), pp && this.nestedIframeListeners.has(pp) && (Bg(pp, "message", this.nestedIframeListeners.get(pp)), this.nestedIframeListeners.delete(pp)), pp && this.crossOriginIframeMap.delete(pp), this.iframes.delete(gp), this.disposeLoadListeners(gp), this.removePageHideListener(gp);
              const Zp = this.attachedDocuments.get(gp);
              Zp && (Zp.forEach((pp => {
                Ig((() => this.mirror.removeNodeFromMap(pp)))
              })), Ig((() => Qg(gp, Zp))), this.attachedDocuments.delete(gp))
            }
            op && this.attachedIframes.delete(pp)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const pp = [];
            this.attachedIframes.forEach(((op, gp) => {
              this.mirror.has(gp) || pp.push(gp)
            })), pp.forEach((pp => this.removeIframeById(pp)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((pp, op) => {
              let {
                content: gp
              } = pp;
              this.mirror.has(op) ? this.mutationCb({
                adds: [{
                  parentId: op,
                  nextId: null,
                  node: gp
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(op)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Bg(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((pp, op) => {
              Bg(op, "message", pp)
            })), this.nestedIframeListeners.clear();
            const pp = new Set;
            this.iframeElementsById.forEach((op => pp.add(op))), this.attachedIframes.forEach((op => {
              let {
                element: gp
              } = op;
              return pp.add(gp)
            })), pp.forEach((pp => {
              this.disposeLoadListeners(pp), this.removePageHideListener(pp)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        TZ = class {
          constructor(pp) {
            zo(this, "shadowDoms", new WeakSet), zo(this, "mutationCb", void 0), zo(this, "scrollCb", void 0), zo(this, "bypassOptions", void 0), zo(this, "mirror", void 0), zo(this, "restoreHandlers", []), this.mutationCb = pp.mutationCb, this.scrollCb = pp.scrollCb, this.bypassOptions = pp.bypassOptions, this.mirror = pp.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(pp, op) {
            var gp, Tp;
            if (!ao(pp)) return;
            if (this.shadowDoms.has(pp)) return;
            this.shadowDoms.add(pp);
            const zp = null !== (gp = null === (Tp = sp.host(pp)) || void 0 === Tp ? void 0 : Tp.ownerDocument) && void 0 !== gp ? gp : op,
              {
                observer: Op,
                buffer: Dp
              } = Yg(Zp(Zp({}, this.bypassOptions), {}, {
                doc: zp,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), pp);
            this.restoreHandlers.push({
              doc: zp,
              handler() {
                Op.disconnect(), Dp.destroy(), Dp.releaseCanvasManager();
                const pp = Hg.indexOf(Dp); - 1 !== pp && Hg.splice(pp, 1)
              }
            }), this.restoreHandlers.push({
              doc: zp,
              handler: xg(Zp(Zp({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: pp,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              pp.adoptedStyleSheets && pp.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(pp.adoptedStyleSheets, this.mirror.getId(sp.host(pp))), this.restoreHandlers.push({
                doc: zp,
                handler: fg({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, pp)
              })
            }), 0)
          }
          observeAttachShadow(pp) {
            Ig((() => {
              const op = pp.contentWindow,
                gp = pp.contentDocument;
              op && gp && this.patchAttachShadow(op.Element, gp)
            }))
          }
          patchAttachShadow(pp, op) {
            const gp = this;
            this.restoreHandlers.push({
              doc: op,
              handler: yp(pp.prototype, "attachShadow", (function(pp) {
                return function(Zp) {
                  const Tp = pp.call(this, Zp),
                    zp = sp.shadowRoot(this);
                  return zp && kg(this) && gp.addShadowRoot(zp, op), Tp
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((pp => {
              let {
                handler: op
              } = pp;
              try {
                op()
              } catch (op) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(pp) {
            const op = [];
            for (const gp of this.restoreHandlers)
              if (gp.doc === pp) try {
                gp.handler()
              } catch (pp) {} else op.push(gp);
            this.restoreHandlers = op
          }
        },
        zZ = "skip-frame";

      function OZ(pp) {
        if ("object" != typeof pp || null === pp) return !1;
        const {
          x: op,
          y: gp,
          width: Zp,
          height: Tp
        } = pp;
        return Number.isFinite(op) && Number.isFinite(gp) && Number.isFinite(Zp) && Number.isFinite(Tp) && Zp >= 0 && Tp >= 0
      }
      for (var DZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", aZ = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), BZ = 0; 64 > BZ; BZ++) aZ[DZ.charCodeAt(BZ)] = BZ;
      var IZ = function(pp) {
          var op, gp = new Uint8Array(pp),
            Zp = gp.length,
            Tp = "";
          for (op = 0; Zp > op; op += 3) Tp += DZ[gp[op] >> 2], Tp += DZ[(3 & gp[op]) << 4 | gp[op + 1] >> 4], Tp += DZ[(15 & gp[op + 1]) << 2 | gp[op + 2] >> 6], Tp += DZ[63 & gp[op + 2]];
          return Zp % 3 == 2 ? Tp = Tp.substring(0, Tp.length - 1) + "=" : Zp % 3 == 1 && (Tp = Tp.substring(0, Tp.length - 2) + "=="), Tp
        },
        lZ = !1,
        bZ = new Map,
        jZ = (pp, op, gp) => {
          if (!pp || !iZ(pp, op) && "object" != typeof pp) return;
          const Zp = function(pp, op) {
            let gp = bZ.get(pp);
            return gp || (gp = new Map, bZ.set(pp, gp)), gp.has(op) || gp.set(op, []), gp.get(op)
          }(gp, pp.constructor.name);
          let Tp = Zp.indexOf(pp);
          return -1 === Tp && (Tp = Zp.length, Zp.push(pp)), Tp
        };

      function qZ(pp, op, gp, Zp) {
        if (pp instanceof Array) return pp.map((pp => qZ(pp, op, gp, Zp)));
        if (null === pp) return pp;
        if (pp instanceof Float32Array || pp instanceof Float64Array || pp instanceof Int32Array || pp instanceof Uint32Array || pp instanceof Uint8Array || pp instanceof Uint16Array || pp instanceof Int16Array || pp instanceof Int8Array || pp instanceof Uint8ClampedArray) return {
          rr_type: pp.constructor.name,
          args: [Object.values(pp)]
        };
        if (pp instanceof ArrayBuffer) return {
          rr_type: pp.constructor.name,
          base64: IZ(pp)
        };
        if (pp instanceof DataView) return {
          rr_type: pp.constructor.name,
          args: [qZ(pp.buffer, op, gp, Zp), pp.byteOffset, pp.byteLength]
        };
        if (pp instanceof HTMLImageElement) {
          const op = pp.constructor.name,
            {
              src: gp
            } = pp;
          return {
            rr_type: op,
            src: gp
          }
        }
        if (pp instanceof HTMLCanvasElement) {
          const op = "HTMLImageElement";
          let gp;
          try {
            gp = pp.toDataURL(Zp.type, Zp.quality)
          } catch (pp) {
            throw function(pp) {
              "SecurityError" === (null == pp ? void 0 : pp.name) ? lZ || (lZ = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", pp)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", pp)
            }(pp), pp
          }
          return {
            rr_type: op,
            src: gp
          }
        }
        return pp instanceof ImageData ? {
          rr_type: pp.constructor.name,
          args: [qZ(pp.data, op, gp, Zp), pp.width, pp.height]
        } : iZ(pp, op) || "object" == typeof pp ? {
          rr_type: pp.constructor.name,
          index: jZ(pp, op, gp)
        } : pp
      }
      var CZ = (pp, op, gp, Zp) => pp.map((pp => qZ(pp, op, gp, Zp))),
        iZ = (pp, op) => {
          const gp = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((pp => "function" == typeof op[pp]));
          return Boolean(gp.find((gp => pp instanceof op[gp])))
        },
        UZ = ["webgl", "webgl2"];

      function rZ(pp) {
        return "nodeType" in pp
      }

      function dZ(pp, op, gp, Tp) {
        const zp = [];
        try {
          if (Tp) {
            const Tp = function(pp, op, gp) {
              const Tp = pp.GPUCanvasContext;
              if ((null == Tp ? void 0 : Tp.prototype) && "function" == typeof Tp.prototype.configure) return yp(Tp.prototype, "configure", (function(Tp) {
                return function(zp) {
                  const Op = function(pp) {
                    const {
                      canvas: op
                    } = pp;
                    return op && "object" == typeof op ? op : null
                  }(this);
                  if (!Op || rZ(Op) && vg(Op, op, gp, !0)) return Tp.call(this, zp);
                  rZ(Op) && !("__context" in Op) && (Op.__context = "webgpu");
                  const Dp = function(pp) {
                    const op = pp.GPUTextureUsage;
                    return op ? op.COPY_SRC | op.RENDER_ATTACHMENT : null
                  }(pp);
                  return Tp.call(this, null !== Dp && zp ? Zp(Zp({}, zp), {}, {
                    usage: "number" == typeof zp.usage ? zp.usage | Dp : Dp
                  }) : zp)
                }
              }))
            }(pp, op, gp);
            Tp && zp.push(Tp)
          }
          const Op = yp(pp.HTMLCanvasElement.prototype, "getContext", (function(pp) {
            return function(Zp) {
              const zp = function(pp) {
                return "experimental-webgl" === pp ? "webgl" : pp
              }(Zp);
              for (var Op = arguments.length, Dp = new Array(Op > 1 ? Op - 1 : 0), ap = 1; ap < Op; ap++) Dp[ap - 1] = arguments[ap];
              if (!vg(this, op, gp, !0) && ("__context" in this || (this.__context = zp), Tp && UZ.includes(zp)))
                if (Dp[0] && "object" == typeof Dp[0]) {
                  const pp = Dp[0];
                  pp.preserveDrawingBuffer || (pp.preserveDrawingBuffer = !0)
                } else Dp.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return pp.apply(this, [Zp, ...Dp])
            }
          }));
          zp.push(Op)
        } catch (pp) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          zp.forEach((pp => pp()))
        }
      }

      function VZ(pp, op, gp, Zp, Tp, zp, Op) {
        const Dp = [],
          ap = Object.getOwnPropertyNames(pp);
        for (const Bp of ap)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Bp)) try {
            if ("function" != typeof pp[Bp]) continue;
            const ap = yp(pp, Bp, (function(pp) {
              return function() {
                for (var Dp = arguments.length, ap = new Array(Dp), Ip = 0; Ip < Dp; Ip++) ap[Ip] = arguments[Ip];
                const lp = pp.apply(this, ap);
                if (jZ(lp, zp, this), this.canvas && "tagName" in this.canvas && !vg(this.canvas, Zp, Tp, !0)) {
                  let Zp;
                  try {
                    Zp = CZ(ap, zp, this, Op)
                  } catch (pp) {}
                  Zp && gp(this.canvas, {
                    type: op,
                    property: Bp,
                    args: Zp
                  })
                }
                return lp
              }
            }));
            Dp.push(ap)
          } catch (zp) {
            const Op = Cg(pp, Bp, {
              set(pp) {
                this.canvas && "tagName" in this.canvas && !vg(this.canvas, Zp, Tp, !0) && gp(this.canvas, {
                  type: op,
                  property: Bp,
                  args: [pp],
                  setter: !0
                })
              }
            });
            Dp.push(Op)
          }
        return Dp
      }
      var vZ = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        SZ = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", vZ], {
          type: "text/javascript;charset=utf-8"
        });

      function RZ(pp) {
        let op;
        try {
          if (op = SZ && (self.URL || self.webkitURL).createObjectURL(SZ), !op) throw "";
          const gp = new Worker(op, {
            name: null == pp ? void 0 : pp.name
          });
          return gp.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(op)
          })), gp
        } catch (op) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(vZ), {
            name: null == pp ? void 0 : pp.name
          })
        }
      }
      var FZ = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function AZ(pp) {
        for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
        console.warn(`[replay] canvas capture: ${pp}`, ...gp)
      }
      var yZ, sZ, JZ, LZ = class {
          onFullSnapshot() {
            var pp;
            null === (pp = this.resetFrameDedup) || void 0 === pp || pp.call(this)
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
          constructor(pp) {
            zo(this, "pendingCanvasMutations", new Map), zo(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), zo(this, "mirror", void 0), zo(this, "mutationCb", void 0), zo(this, "resetObservers", void 0), zo(this, "frozen", !1), zo(this, "locked", !1), zo(this, "rafIdTimestamp", null), zo(this, "rafIdFlush", null), zo(this, "refCount", 0), zo(this, "torndown", !1), zo(this, "resetFrameDedup", null), zo(this, "processMutation", ((pp, op) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(pp) || this.pendingCanvasMutations.set(pp, []), this.pendingCanvasMutations.get(pp).push(op)
            }));
            const {
              sampling: op = "all",
              win: gp,
              blockClass: Zp,
              blockSelector: Tp,
              recordCanvas: zp,
              dataURLOptions: Op,
              resolutionScale: Dp,
              canvasMasking: ap
            } = pp;
            this.mutationCb = pp.mutationCb, this.mirror = pp.mirror, zp && "all" === op && this.initCanvasMutationObserver(gp, Zp, Tp, Op), zp && "number" == typeof op && this.initCanvasFPSObserver(op, gp, Zp, Tp, {
              dataURLOptions: Op,
              resolutionScale: Dp,
              canvasMasking: ap
            })
          }
          initCanvasFPSObserver(pp, op, gp, Zp, Tp) {
            var Op = this;
            if (!("OffscreenCanvas" in op)) return void AZ("disabled because this browser does not support OffscreenCanvas");
            const Dp = "number" == typeof Tp.resolutionScale && Number.isFinite(Tp.resolutionScale) ? Math.min(1, Math.max(.1, Tp.resolutionScale)) : 1,
              ap = dZ(op, gp, Zp, !0),
              Bp = new Map;
            let Ip;
            try {
              Ip = new RZ
            } catch (pp) {
              return AZ(`disabled because the encode worker did not start. ${FZ}`, pp), void ap()
            }
            let bp = !1;
            Ip.onerror = pp => {
              var op;
              bp = !0, AZ(`stopped because the encode worker failed. ${FZ}`, pp), cancelAnimationFrame(ip), null === (op = Ip.terminate) || void 0 === op || op.call(Ip), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Ip.postMessage({
                resetFrameDedup: !0
              })
            }, Ip.onmessage = pp => {
              const {
                id: op
              } = pp.data;
              if (Bp.set(op, !1), !("base64" in pp.data)) return;
              const {
                base64: gp,
                type: Zp,
                displayWidth: Tp,
                displayHeight: zp
              } = pp.data;
              this.mutationCb({
                id: op,
                type: lp["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Tp, zp]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: gp
                      }],
                      type: Zp
                    }]
                  }, 0, 0, Tp, zp]
                }],
                displayWidth: Tp,
                displayHeight: zp
              })
            };
            let jp = !1,
              qp = !1;
            const Cp = 1e3 / pp;
            let ip, Up = 0;
            const rp = pp => {
              var ap;
              bp || (Up && Cp > pp - Up || (Up = pp, (() => {
                const pp = [],
                  Tp = op => {
                    try {
                      op.querySelectorAll("canvas").forEach((op => {
                        vg(op, gp, Zp, !0) || pp.push(op)
                      })), op.querySelectorAll("*").forEach((pp => {
                        pp.shadowRoot && Tp(pp.shadowRoot)
                      }))
                    } catch (pp) {}
                  };
                return Tp(op.document), pp
              })().forEach((ap = zp((function*(pp) {
                const op = Op.mirror.getId(pp);
                if (-1 !== op && !Bp.get(op) && 0 !== pp.width && 0 !== pp.height) {
                  Bp.set(op, !0);
                  try {
                    if (["webgl", "webgl2"].includes(pp.__context)) {
                      var gp, Zp;
                      const Tp = pp.getContext(pp.__context);
                      if (null == Tp || null === (gp = Tp.isContextLost) || void 0 === gp ? void 0 : gp.call(Tp)) return void Bp.set(op, !1);
                      !1 === (null == Tp || null === (Zp = Tp.getContextAttributes()) || void 0 === Zp ? void 0 : Zp.preserveDrawingBuffer) && Tp.clear(Tp.COLOR_BUFFER_BIT)
                    }
                    const zp = pp.clientWidth || pp.width,
                      Op = pp.clientHeight || pp.height,
                      ap = Math.max(1, Math.round(zp * Dp)),
                      lp = Math.max(1, Math.round(Op * Dp)),
                      bp = function(pp, op, gp, Zp, Tp, zp) {
                        if (!pp || "function" != typeof pp.regionsFn) return;
                        let Op;
                        try {
                          Op = pp.regionsFn(op)
                        } catch (pp) {
                          return zZ
                        }
                        if (void 0 === Op) return;
                        if (!Array.isArray(Op) || !Op.every(OZ)) return zZ;
                        const Dp = gp / Tp,
                          ap = Zp / zp;
                        return Op.filter((pp => pp.width > 0 && pp.height > 0)).map((pp => {
                          const op = Math.floor(pp.x * Dp),
                            gp = Math.floor(pp.y * ap);
                          return {
                            x: op,
                            y: gp,
                            width: Math.ceil((pp.x + pp.width) * Dp) - op,
                            height: Math.ceil((pp.y + pp.height) * ap) - gp
                          }
                        }))
                      }(Tp.canvasMasking, pp, ap, lp, zp, Op);
                    if ("skip-frame" === bp) return jp || (jp = !0, AZ("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Bp.set(op, !1);
                    const qp = yield createImageBitmap(pp, 1 > Dp ? {
                      resizeWidth: ap,
                      resizeHeight: lp,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: ap,
                      resizeHeight: lp
                    });
                    Ip.postMessage({
                      id: op,
                      bitmap: qp,
                      width: ap,
                      height: lp,
                      displayWidth: zp,
                      displayHeight: Op,
                      dataURLOptions: Tp.dataURLOptions,
                      maskRegions: bp
                    }, [qp])
                  } catch (pp) {
                    qp || (qp = !0, AZ("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", pp)), Bp.set(op, !1)
                  }
                }
              })), function(pp) {
                return ap.apply(this, arguments)
              }))), ip = requestAnimationFrame(rp))
            };
            ip = requestAnimationFrame(rp), this.resetObservers = () => {
              var pp;
              ap(), cancelAnimationFrame(ip), null === (pp = Ip.terminate) || void 0 === pp || pp.call(Ip), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(pp, op, gp, Zp) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Tp = dZ(pp, op, gp, !1),
              zp = function(pp, op, gp, Zp, Tp) {
                const zp = [],
                  Op = Object.getOwnPropertyNames(op.CanvasRenderingContext2D.prototype);
                for (const Dp of Op) try {
                  if ("function" != typeof op.CanvasRenderingContext2D.prototype[Dp]) continue;
                  const Op = yp(op.CanvasRenderingContext2D.prototype, Dp, (function(zp) {
                    return function() {
                      for (var Op = arguments.length, ap = new Array(Op), Bp = 0; Bp < Op; Bp++) ap[Bp] = arguments[Bp];
                      return vg(this.canvas, gp, Zp, !0) || setTimeout((() => {
                        let gp;
                        try {
                          gp = CZ(ap, op, this, Tp)
                        } catch (pp) {
                          return
                        }
                        pp(this.canvas, {
                          type: lp["2D"],
                          property: Dp,
                          args: gp
                        })
                      }), 0), zp.apply(this, ap)
                    }
                  }));
                  zp.push(Op)
                } catch (Tp) {
                  const Op = Cg(op.CanvasRenderingContext2D.prototype, Dp, {
                    set(op) {
                      vg(this.canvas, gp, Zp, !0) || pp(this.canvas, {
                        type: lp["2D"],
                        property: Dp,
                        args: [op],
                        setter: !0
                      })
                    }
                  });
                  zp.push(Op)
                }
                return () => {
                  zp.forEach((pp => pp()))
                }
              }(this.processMutation.bind(this), pp, op, gp, Zp),
              Op = function(pp, op, gp, Zp, Tp) {
                const zp = [];
                return void 0 !== op.WebGLRenderingContext && zp.push(...VZ(op.WebGLRenderingContext.prototype, lp.WebGL, pp, gp, Zp, op, Tp)), void 0 !== op.WebGL2RenderingContext && zp.push(...VZ(op.WebGL2RenderingContext.prototype, lp.WebGL2, pp, gp, Zp, op, Tp)), () => {
                  zp.forEach((pp => pp()))
                }
              }(this.processMutation.bind(this), pp, op, gp, Zp);
            this.resetObservers = () => {
              Tp(), zp(), Op()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const pp = op => {
              this.rafStamps.latestId = op, this.rafIdTimestamp = requestAnimationFrame(pp)
            };
            this.rafIdTimestamp = requestAnimationFrame(pp)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((pp, op) => {
              const gp = this.mirror.getId(op);
              this.flushPendingCanvasMutationFor(op, gp)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(pp, op) {
            if (this.frozen || this.locked) return;
            const gp = this.pendingCanvasMutations.get(pp);
            if (!gp || -1 === op) return;
            const Zp = gp.map((pp => function(pp, op) {
                if (null == pp) return {};
                var gp, Zp, Tp = function(pp, op) {
                  if (null == pp) return {};
                  var gp = {};
                  for (var Zp in pp)
                    if ({}.hasOwnProperty.call(pp, Zp)) {
                      if (op.includes(Zp)) continue;
                      gp[Zp] = pp[Zp]
                    } return gp
                }(pp, op);
                if (Object.getOwnPropertySymbols) {
                  var zp = Object.getOwnPropertySymbols(pp);
                  for (Zp = 0; zp.length > Zp; Zp++) op.includes(gp = zp[Zp]) || {}.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
                }
                return Tp
              }(pp, Op))),
              {
                type: Tp
              } = gp[0];
            this.mutationCb({
              id: op,
              type: Tp,
              commands: Zp
            }), this.pendingCanvasMutations.delete(pp)
          }
        },
        kZ = class {
          constructor(pp) {
            var op;
            zo(this, "trackedLinkElements", new WeakSet), zo(this, "pendingDeferredSheets", new Set), zo(this, "mutationCb", void 0), zo(this, "adoptedStyleSheetCb", void 0), zo(this, "maskAllElementAttributes", void 0), zo(this, "maskAttributeFn", void 0), zo(this, "styleMirror", new Jg), this.mutationCb = pp.mutationCb, this.adoptedStyleSheetCb = pp.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (op = pp.maskAllElementAttributes) && void 0 !== op && op, this.maskAttributeFn = pp.maskAttributeFn
          }
          attachLinkElement(pp, op) {
            "_cssText" in op.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: op.id,
                attributes: op.attributes
              }]
            }), this.trackLinkElement(pp)
          }
          beginDeferredLinkInlining(pp, op) {
            if (-1 === op || !pp.isConnected) return null;
            let gp = null,
              Zp = null;
            try {
              Zp = pp.sheet, Zp && (gp = function(pp) {
                const op = [];
                let gp = !1,
                  Zp = null;
                const Tp = new Map;

                function zp(pp) {
                  const Tp = op.pop();
                  if ("group" === Tp.kind) {
                    if (null === pp) {
                      for (; op.length > 0 && "group" === op[op.length - 1].kind;) op.pop();
                      return void zp(null)
                    }
                    const gp = op[op.length - 1];
                    return gp.parts.push(pp), void(gp.index += 1)
                  }
                  if (!Tp.importRule) return gp = !0, void(Zp = pp);
                  Op(op[op.length - 1], Tp.importRule, pp)
                }

                function Op(pp, op, gp) {
                  try {
                    let Tp;
                    try {
                      Tp = gp || Io(op)
                    } catch (pp) {
                      Tp = op.cssText
                    }
                    try {
                      var Zp;
                      Tp && (null === (Zp = op.styleSheet) || void 0 === Zp ? void 0 : Zp.href) && (Tp = no(Tp, op.styleSheet.href))
                    } catch (pp) {}
                    Tp && pp.parts.push(Tp), pp.index += 1
                  } catch (pp) {
                    zp(null)
                  }
                }

                function Dp(pp) {
                  const gp = pp.rules[pp.index];
                  if ("sheet" === pp.kind && io(gp)) {
                    const Zp = Tp.get(gp);
                    return null === Zp ? (pp.parts.push(gp.cssText), void(pp.index += 1)) : Zp ? void op.push({
                      kind: "sheet",
                      sheet: Zp.sheet,
                      rules: Zp.rules,
                      sheetHref: Zp.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: gp
                    }) : void Op(pp, gp, null)
                  }
                  if (function(pp, gp) {
                      try {
                        const Zp = function(pp) {
                          const op = pp;
                          if (!op.cssRules || 0 === op.cssRules.length) return null;
                          if (op.media && "string" == typeof op.media.mediaText) return `@media ${op.media.mediaText} {`;
                          if (Uo(pp)) {
                            if ("number" == typeof op.type && 1 !== op.type) return null;
                            const gp = op.style ? op.style.cssText : "";
                            return `${pp.selectorText} {${gp?" "+gp:""}`
                          }
                          if ("containerName" in op) return "string" != typeof op.containerQuery || op.containerName && !ro.test(op.containerName) ? null : `@container ${op.containerName?`${op.containerName} `:""}${op.containerQuery} {`;
                          if ("string" == typeof op.conditionText) {
                            let Zp = "";
                            try {
                              var gp;
                              Zp = (null === (gp = pp.constructor) || void 0 === gp ? void 0 : gp.name) || ""
                            } catch (pp) {
                              return null
                            }
                            return "" === Zp || "Object" === Zp || "CSSSupportsRule" === Zp ? `@supports ${op.conditionText} {` : null
                          }
                          return "string" == typeof op.name ? "keyText" in op.cssRules[0] ? ro.test(op.name) ? `@keyframes ${op.name} {` : null : "" === op.name ? "@layer {" : Vo.test(op.name) ? `@layer ${op.name} {` : null : null
                        }(pp);
                        if (null === Zp) return !1;
                        const Tp = gp.sheetHref;
                        return op.push({
                          kind: "group",
                          rules: Array.from(pp.cssRules),
                          sheetHref: Tp,
                          index: 0,
                          parts: [],
                          prelude: Tp ? no(Zp, Tp) : Zp,
                          fixColons: "sheet" === gp.kind && Uo(pp) && pp.selectorText.includes(":")
                        }), !0
                      } catch (pp) {
                        return !1
                      }
                    }(gp, pp)) return;
                  let Zp = gp.cssText;
                  "sheet" === pp.kind && Uo(gp) && gp.selectorText.includes(":") && (Zp = Co(Zp)), pp.parts.push(pp.sheetHref ? no(Zp, pp.sheetHref) : Zp), pp.index += 1
                }
                return function(pp) {
                  try {
                    const gp = pp.rules || pp.cssRules;
                    if (!gp) return !1;
                    fp(gp);
                    let Zp = pp.href;
                    !Zp && pp.ownerNode && (Zp = pp.ownerNode.baseURI);
                    const zp = Array.from(gp);
                    return op.push({
                        kind: "sheet",
                        sheet: pp,
                        rules: zp,
                        sheetHref: Zp,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(pp, op) {
                        const gp = [{
                          sheet: op,
                          rules: pp,
                          index: 0
                        }];
                        for (; gp.length > 0;) {
                          const op = gp[gp.length - 1];
                          if (op.index >= op.rules.length) {
                            gp.pop();
                            continue
                          }
                          const Zp = op.rules[op.index];
                          if (op.index += 1, !io(Zp) || Tp.has(Zp)) continue;
                          let zp = null;
                          try {
                            zp = Zp.styleSheet
                          } catch (pp) {
                            Tp.set(Zp, null);
                            continue
                          }
                          if (zp && !gp.some((pp => pp.sheet === zp))) try {
                            const pp = zp.rules || zp.cssRules;
                            if (!pp) continue;
                            fp(pp);
                            let op = zp.href;
                            !op && zp.ownerNode && (op = zp.ownerNode.baseURI);
                            const Op = Array.from(pp);
                            Tp.set(Zp, {
                              sheet: zp,
                              rules: Op,
                              sheetHref: op
                            }), gp.push({
                              sheet: zp,
                              rules: Op,
                              index: 0
                            })
                          } catch (pp) {}
                        }
                      }(zp, pp), !0
                  } catch (pp) {
                    return !1
                  }
                }(pp) || (gp = !0), {
                  advance(pp) {
                    if (gp) return !0;
                    const Tp = Jp();
                    let Op = pp > 0 ? pp : 1;
                    try {
                      for (; !gp && Op > 0;) {
                        const gp = op[op.length - 1];
                        if (gp.index >= gp.rules.length) {
                          let op = null;
                          try {
                            if ("group" === gp.kind) {
                              const pp = gp.prelude + gp.parts.join("") + "}";
                              op = gp.fixColons ? Co(pp) : pp
                            } else op = Bo(gp.parts.join(""))
                          } catch (pp) {}
                          zp(op)
                        } else {
                          Op -= 1;
                          try {
                            Dp(gp)
                          } catch (pp) {
                            zp(null)
                          }
                        }
                      }
                    } catch (pp) {
                      gp = !0, Zp = null
                    } finally {
                      Np(Jp() - Tp)
                    }
                    return gp
                  },
                  text: () => gp ? Zp : null,
                  remainingRules() {
                    if (gp) return 0;
                    let pp = 0;
                    for (const gp of op) pp += gp.rules.length - gp.index;
                    return pp
                  }
                }
              }(Zp))
            } catch (pp) {}
            if (!gp || !Zp) return go(), null;
            const Tp = gp;
            let zp = !1;
            const Op = {
              sheet: Zp,
              invalidate() {
                zp = !0
              }
            };
            this.pendingDeferredSheets.add(Op);
            let Dp = !1;
            return {
              advance: gp => {
                if (Dp) return !0;
                const ap = Jp(),
                  Bp = np();
                let Ip = !0;
                try {
                  if (zp) return Dp = !0, go(), !0;
                  if (!Tp.advance(gp)) return Ip = !1, !1;
                  Dp = !0;
                  const Op = Tp.text();
                  if (!pp.isConnected) return !0;
                  let ap = null;
                  try {
                    ap = pp.sheet
                  } catch (pp) {}
                  return ap !== Zp ? (go(), !0) : Op ? (this.emitCssTextMutation(pp, op, Op), !0) : (go(), !0)
                } finally {
                  Ip && this.pendingDeferredSheets.delete(Op), Xp(lp = Jp() - ap, null != (bp = Bp) ? bp : Lp) || (Ep.totalMs += lp, lp > Ep.slowestSliceMs && (Ep.slowestSliceMs = lp))
                }
                var lp, bp
              },
              remainingRules: () => Tp.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Op)
              }
            }
          }
          onCssomSheetMutation(pp) {
            if (pp && 0 !== this.pendingDeferredSheets.size)
              for (const op of this.pendingDeferredSheets) op.sheet === pp && (this.pendingDeferredSheets.delete(op), op.invalidate())
          }
          inlineDeferredLinkElement(pp, op) {
            var gp;
            null === (gp = this.beginDeferredLinkInlining(pp, op)) || void 0 === gp || gp.advance(1 / 0)
          }
          emitCssTextMutation(pp, op, gp) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: op,
                attributes: {
                  _cssText: Ao({
                    element: pp,
                    name: "_cssText",
                    value: gp,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(pp) {
            this.trackedLinkElements.has(pp) || (this.trackedLinkElements.add(pp), this.trackStylesheetInLinkElement(pp))
          }
          adoptStyleSheets(pp, op) {
            if (0 === pp.length) return;
            const gp = {
                id: op,
                styleIds: []
              },
              Zp = [];
            for (const Tp of pp) {
              let pp;
              if (this.styleMirror.has(Tp)) pp = this.styleMirror.getId(Tp);
              else {
                const op = this.styleMirror.add(Tp);
                pp = op;
                const gp = Jp();
                try {
                  Kp((() => {
                    try {
                      const pp = Tp.rules || Tp.cssRules;
                      pp && fp(pp)
                    } catch (pp) {}
                    Zp.push({
                      styleId: op,
                      rules: Array.from(Tp.rules || CSSRule, ((pp, op) => ({
                        rule: qo(pp, Tp.href),
                        index: op
                      })))
                    })
                  }))
                } finally {
                  Np(Jp() - gp)
                }
              }
              gp.styleIds.push(pp)
            }
            Zp.length > 0 && (gp.styles = Zp), this.adoptedStyleSheetCb(gp)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), pg.forEach((pp => pp.abort())), pg.clear()
          }
          trackStylesheetInLinkElement(pp) {}
        },
        MZ = class {
          constructor() {
            zo(this, "nodeMap", new WeakMap), zo(this, "active", !1)
          }
          inOtherBuffer(pp, op) {
            const gp = this.nodeMap.get(pp);
            return gp && Array.from(gp).some((pp => pp !== op))
          }
          add(pp, op) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(pp, (this.nodeMap.get(pp) || new Set).add(op))
          }
          destroy() {}
        },
        nZ = !1;
      try {
        if (2 !== Array.from([1], (pp => 2 * pp))[0]) {
          var XZ;
          const pp = document.createElement("iframe");
          document.body.appendChild(pp), Array.from = (null === (XZ = pp.contentWindow) || void 0 === XZ ? void 0 : XZ.Array.from) || Array.from, document.body.removeChild(pp)
        }
      } catch (pp) {
        console.debug("Unable to override Array.from", pp)
      }
      var mZ = new vo,
        WZ = new Set([ap.Mutation, ap.MediaInteraction, ap.StyleSheetRule, ap.CanvasMutation, ap.Font, ap.Log, ap.StyleDeclaration, ap.AdoptedStyleSheet]);

      function cZ(pp) {
        const op = window;
        if ("function" == typeof op.requestIdleCallback) {
          const gp = op.requestIdleCallback(pp, {
            timeout: 2e3
          });
          return {
            cancel() {
              var pp;
              return null === (pp = op.cancelIdleCallback) || void 0 === pp ? void 0 : pp.call(op, gp)
            }
          }
        }
        const gp = setTimeout(pp, 250);
        return {
          cancel: () => clearTimeout(gp)
        }
      }

      function GZ() {
        let pp, op = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          gp = !1,
          Tp = !1;
        const {
          emit: zp,
          checkoutEveryNms: Op,
          checkoutEveryNth: Bp,
          blockClass: Ip = "rr-block",
          blockSelector: lp = null,
          ignoreClass: bp = "rr-ignore",
          ignoreSelector: jp = null,
          maskTextClass: qp = "rr-mask",
          maskTextSelector: Cp = null,
          inlineStylesheet: ip = !0,
          inlineStylesheetBudgetRules: Up,
          maskAllInputs: rp,
          maskInputOptions: dp,
          slimDOMOptions: Vp,
          maskInputFn: vp,
          maskTextFn: Sp,
          maskAllElementAttributes: Rp = !1,
          maskAttributeFn: Fp,
          hooks: Ap,
          packFn: yp,
          sampling: Jp = {},
          dataURLOptions: Lp = {},
          canvasResolutionScale: kp,
          canvasMasking: np,
          mousemoveWait: Xp,
          recordDOM: mp = !0,
          recordCanvas: Wp = !1,
          recordCrossOriginIframes: cp = !1,
          recordAfter: Gp = ("DOMContentLoaded" === op.recordAfter ? op.recordAfter : "load"),
          userTriggeredOnInput: wp = !1,
          collectFonts: Pp = !1,
          inlineImages: Hp = !1,
          plugins: Yp,
          keepIframeSrcFn: xp = () => !1,
          ignoreCSSAttributes: Qp = new Set([]),
          attributeFilter: Ep,
          errorHandler: ep
        } = op;
        ! function(pp) {
          ng = pp
        }(ep);
        const fp = Zp({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Lp),
          Kp = !cp || window.parent === window;
        let Np = !1;
        if (!Kp) try {
          window.parent.document && (Np = !1)
        } catch (op) {
          Np = !0
        }
        if (Kp && !zp) throw new Error("emit function is required");
        if (!Kp && !Np) return () => {};
        void 0 !== Xp && void 0 === Jp.mousemove && (Jp.mousemove = Xp), mZ.reset();
        const po = !0 === rp ? {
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
          } : void 0 !== dp ? dp : {
            password: !0
          },
          go = Og(void 0 !== Vp && Vp);
        let To;
        ! function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in pp && !pp.NodeList.prototype.forEach && (pp.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in pp && !pp.DOMTokenList.prototype.forEach && (pp.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let zo = 0;
        const Oo = new Map;
        let Do, ao;
        const Bo = pp => {
          for (const op of Yp || []) op.eventProcessor && (pp = op.eventProcessor(pp));
          return yp && !Np && (pp = yp(pp)), pp
        };
        yZ = (pp, op) => {
          var gp;
          const Zp = pp;
          if (Zp.timestamp = ig(), !(null === (gp = Hg[0]) || void 0 === gp ? void 0 : gp.isFrozen()) || Zp.type === Dp.FullSnapshot || Zp.type === Dp.IncrementalSnapshot && WZ.has(Zp.data.source) || Hg.forEach((pp => pp.unfreeze())), Kp) null == zp || zp(Bo(Zp), op);
          else if (Np) {
            const pp = {
              type: "rrweb",
              event: Bo(Zp),
              origin: window.location.origin,
              isCheckout: op
            };
            window.parent.postMessage(pp, "*")
          }
          if (Zp.type === Dp.FullSnapshot) To = Zp, zo = 0;
          else if (Zp.type === Dp.IncrementalSnapshot) {
            if (Zp.data.source === ap.Mutation && Zp.data.isAttachIframe) return;
            zo++, (Bp && zo >= Bp || Op && Zp.timestamp - To.timestamp > Op) && sZ(!0)
          }
        };
        const Io = pp => {
            if (pp.removes && pp.removes.length > 0) {
              const op = pp.adds.length > 0 ? new Set(pp.adds.map((pp => pp.node.id))) : null,
                gp = new Set;
              if (pp.adds.length > 0)
                for (const Zp of pp.adds) {
                  const pp = mZ.iG(Zp.node.id);
                  pp && "IFRAME" === pp.nodeName && gp.add(pp)
                }
              pp.removes.forEach((pp => {
                let {
                  id: Zp
                } = pp;
                if (op && op.has(Zp)) return;
                const Tp = Co.getIframeElementById(Zp);
                Tp && gp.has(Tp) ? Co.forgetIframeId(Zp) : (null == Do || Do(Zp), Co.removeIframeById(Zp))
              })), null == ao || ao(), Co.cleanupDetachedIframes()
            }
            yZ({
              type: Dp.IncrementalSnapshot,
              data: Zp({
                source: ap.Mutation
              }, pp)
            })
          },
          bo = pp => yZ({
            type: Dp.IncrementalSnapshot,
            data: Zp({
              source: ap.Scroll
            }, pp)
          }),
          jo = pp => yZ({
            type: Dp.IncrementalSnapshot,
            data: Zp({
              source: ap.CanvasMutation
            }, pp)
          }),
          qo = new kZ({
            mutationCb: Io,
            adoptedStyleSheetCb: pp => yZ({
              type: Dp.IncrementalSnapshot,
              data: Zp({
                source: ap.AdoptedStyleSheet
              }, pp)
            }),
            maskAllElementAttributes: Rp,
            maskAttributeFn: Fp
          }),
          Co = new ZZ({
            mirror: mZ,
            mutationCb: Io,
            stylesheetManager: qo,
            recordCrossOriginIframes: cp,
            wrappedEmit: yZ
          });
        for (const Zp of Yp || []) Zp.getMirror && Zp.getMirror({
          nodeMirror: mZ,
          crossOriginIframeMirror: Co.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Co.crossOriginIframeStyleMirror
        });
        const io = new MZ,
          Uo = null == np ? void 0 : np.configured;
        JZ = new LZ({
          recordCanvas: Wp,
          mutationCb: jo,
          win: window,
          blockClass: Ip,
          blockSelector: lp,
          mirror: mZ,
          sampling: Jp.canvas,
          dataURLOptions: fp,
          resolutionScale: kp,
          canvasMasking: np
        });
        const ro = new TZ({
          mutationCb: Io,
          scrollCb: bo,
          bypassOptions: {
            blockClass: Ip,
            blockSelector: lp,
            maskTextClass: qp,
            maskTextSelector: Cp,
            inlineStylesheet: ip,
            maskInputOptions: po,
            dataURLOptions: fp,
            maskTextFn: Sp,
            maskInputFn: vp,
            maskAllElementAttributes: Rp,
            maskAttributeFn: Fp,
            recordCanvas: Wp,
            canvasMaskingConfigured: Uo,
            inlineImages: Hp,
            sampling: Jp,
            slimDOMOptions: go,
            iframeManager: Co,
            stylesheetManager: qo,
            canvasManager: JZ,
            keepIframeSrcFn: xp,
            processedNodeManager: io,
            attributeFilter: Ep
          },
          mirror: mZ
        });
        sZ = function() {
          let op = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (mp) {
            hp(Up);
            try {
              if (yZ({
                  type: Dp.Meta,
                  data: {
                    href: window.location.href,
                    width: dg(),
                    height: rg()
                  }
                }, op), gp) return;
              null == pp || pp.cancel(), pp = void 0, qo.reset(), ro.init(), Hg.forEach((pp => pp.lock()));
              let Zp = null,
                Tp = [];
              try {
                Zp = function(pp, op) {
                  const {
                    mirror: gp = new vo,
                    blockClass: Zp = "rr-block",
                    blockSelector: Tp = null,
                    maskTextClass: zp = "rr-mask",
                    maskTextSelector: Op = null,
                    inlineStylesheet: Dp = !0,
                    inlineImages: ap = !1,
                    recordCanvas: Bp = !1,
                    canvasMaskingConfigured: Ip,
                    maskAllInputs: lp = !1,
                    maskTextFn: bp,
                    maskInputFn: jp,
                    maskAllElementAttributes: qp = !1,
                    maskAttributeFn: Cp,
                    slimDOM: ip = !1,
                    dataURLOptions: Up,
                    preserveWhiteSpace: rp,
                    onSerialize: dp,
                    onIframeLoad: Vp,
                    iframeLoadTimeout: vp,
                    onIframeListenerRegistered: Sp,
                    onStylesheetLoad: Rp,
                    stylesheetLoadTimeout: Fp,
                    keepIframeSrcFn: Ap = () => !1,
                    maxDepth: yp,
                    inlineStylesheetBudgetRules: sp
                  } = op || {}, Jp = !0 === lp ? {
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
                  } : !1 === lp ? {
                    password: !0
                  } : lp, Lp = Og(ip);
                  hp(sp);
                  try {
                    return zg(pp, {
                      doc: pp,
                      mirror: gp,
                      blockClass: Zp,
                      blockSelector: Tp,
                      maskTextClass: zp,
                      maskTextSelector: Op,
                      skipChild: !1,
                      inlineStylesheet: Dp,
                      maskInputOptions: Jp,
                      maskTextFn: bp,
                      maskInputFn: jp,
                      maskAllElementAttributes: qp,
                      maskAttributeFn: Cp,
                      slimDOMOptions: Lp,
                      dataURLOptions: Up,
                      inlineImages: ap,
                      recordCanvas: Bp,
                      canvasMaskingConfigured: Ip,
                      preserveWhiteSpace: rp,
                      onSerialize: dp,
                      onIframeLoad: Vp,
                      iframeLoadTimeout: vp,
                      onIframeListenerRegistered: Sp,
                      onStylesheetLoad: Rp,
                      stylesheetLoadTimeout: Fp,
                      keepIframeSrcFn: Ap,
                      newlyAddedElement: !1,
                      maxDepth: yp
                    })
                  } finally {
                    tp()
                  }
                }(document, {
                  mirror: mZ,
                  blockClass: Ip,
                  blockSelector: lp,
                  maskTextClass: qp,
                  maskTextSelector: Cp,
                  inlineStylesheet: ip,
                  maskAllInputs: po,
                  inlineStylesheetBudgetRules: Up,
                  maskTextFn: Sp,
                  maskInputFn: vp,
                  maskAllElementAttributes: Rp,
                  maskAttributeFn: Fp,
                  slimDOM: go,
                  dataURLOptions: fp,
                  recordCanvas: Wp,
                  canvasMaskingConfigured: Uo,
                  inlineImages: Hp,
                  onSerialize(pp) {
                    Ag(pp, mZ) && Co.addIframe(pp), yg(pp, mZ) && qo.trackLinkElement(pp), sg(pp) && ro.addShadowRoot(sp.shadowRoot(pp), document)
                  },
                  onIframeLoad(pp, op) {
                    Co.attachIframe(pp, op), ro.observeAttachShadow(pp)
                  },
                  onIframeListenerRegistered(pp, op) {
                    Co.registerLoadListenerDisposer(pp, op)
                  },
                  onStylesheetLoad(pp, op) {
                    qo.attachLinkElement(pp, op)
                  },
                  keepIframeSrcFn: xp
                })
              } finally {
                Tp = oo()
              }
              if (gp) return;
              if (!Zp) return console.warn("Failed to snapshot the document");
              if (yZ({
                  type: Dp.FullSnapshot,
                  data: {
                    node: Zp,
                    initialOffset: Ug(window)
                  }
                }, op), gp) return;
              if (Hg.forEach((pp => pp.unlock())), JZ.onFullSnapshot(), Tp.length) {
                const op = function(pp, op, gp) {
                  let Zp = !1,
                    Tp = null,
                    zp = 0,
                    Op = null;
                  const Dp = () => null !== Op || pp.length > zp,
                    ap = () => {
                      const gp = pp[zp];
                      pp[zp] = null, zp += 1, gp && Ig((() => {
                        Op = op.beginDeferredLinkInlining(gp, mZ.getId(gp))
                      }))
                    },
                    Bp = () => {
                      if (!Op) return;
                      const pp = Op;
                      let op = !0;
                      Ig((() => {
                        op = pp.advance(200)
                      })), op && (Op = null)
                    },
                    Ip = pp => {
                      if (Tp = null, Zp) return;
                      let op = 0;
                      do {
                        try {
                          Op || ap(), Bp()
                        } catch (pp) {
                          null == Op || Op.discard(), Op = null, Zo(1)
                        }
                        op += 1
                      } while (!Zp && Dp() && (pp ? !pp.didTimeout && pp.timeRemaining() > 5 : 10 > op));
                      Zp || (Dp() ? Tp = cZ(Ip) : gp())
                    };
                  return Tp = cZ(Ip), {
                    cancel() {
                      Zp = !0, null == Op || Op.discard(), Op = null, null == Tp || Tp.cancel(), Tp = null
                    },
                    flush() {
                      if (Zp) return;
                      Zp = !0, null == Tp || Tp.cancel(), Tp = null;
                      let op = 0,
                        Ip = 0;
                      for (; Dp() && 50 > op;) {
                        Op || ap();
                        const gp = Op;
                        if (gp)
                          if (Math.floor(gp.remainingRules() / 200) + 1 > 50 - op) gp.discard(), Op = null, Ip += 1;
                          else {
                            try {
                              Bp()
                            } catch (pp) {
                              null == Op || Op.discard(), Op = null, Ip += 1
                            }
                            op += 1
                          }
                      }
                      if (Dp() || Ip > 0) {
                        let op = Ip + (null !== Op ? 1 : 0);
                        for (let gp = zp; pp.length > gp; gp++) null !== pp[gp] && (op += 1);
                        Zo(op), null == Op || Op.discard(), Op = null
                      }
                      gp()
                    }
                  }
                }(Tp, qo, (() => {
                  pp === op && (pp = void 0)
                }));
                pp = op
              }
              cp && Co.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && qo.adoptStyleSheets(document.adoptedStyleSheets, mZ.getId(document))
            } finally {
              tp()
            }
          }
        };
        try {
          const op = [];
          op.push(ag("pagehide", (() => {
            try {
              null == pp || pp.flush()
            } catch (op) {}
            pp = void 0
          }), window));
          for (const pp of ["visibilitychange", "freeze", "resume"]) op.push(ag(pp, Mp, document));
          Do = pp => {
            const gp = Oo.get(pp);
            gp && (gp.forEach((pp => {
              Ig(pp);
              const gp = op.indexOf(pp); - 1 !== gp && op.splice(gp, 1)
            })), Oo.delete(pp))
          }, ao = () => {
            for (const [op] of Oo) {
              const gp = mZ.iG(op);
              if (gp) try {
                gp.contentDocument && gp.contentDocument.defaultView || null == Do || Do(op)
              } catch (pp) {
                null == Do || Do(op)
              } else null == Do || Do(op)
            }
          };
          const zp = pp => {
            var op;
            return Pg(Ng)({
              mutationCb: Io,
              mousemoveCb: (pp, op) => yZ({
                type: Dp.IncrementalSnapshot,
                data: {
                  source: op,
                  positions: pp
                }
              }),
              mouseInteractionCb: pp => yZ({
                type: Dp.IncrementalSnapshot,
                data: Zp({
                  source: ap.MouseInteraction
                }, pp)
              }),
              scrollCb: bo,
              viewportResizeCb: pp => yZ({
                type: Dp.IncrementalSnapshot,
                data: Zp({
                  source: ap.ViewportResize
                }, pp)
              }),
              inputCb: pp => yZ({
                type: Dp.IncrementalSnapshot,
                data: Zp({
                  source: ap.Input
                }, pp)
              }),
              mediaInteractionCb: pp => yZ({
                type: Dp.IncrementalSnapshot,
                data: Zp({
                  source: ap.MediaInteraction
                }, pp)
              }),
              styleSheetRuleCb: pp => yZ({
                type: Dp.IncrementalSnapshot,
                data: Zp({
                  source: ap.StyleSheetRule
                }, pp)
              }),
              styleDeclarationCb: pp => yZ({
                type: Dp.IncrementalSnapshot,
                data: Zp({
                  source: ap.StyleDeclaration
                }, pp)
              }),
              canvasMutationCb: jo,
              fontCb: pp => yZ({
                type: Dp.IncrementalSnapshot,
                data: Zp({
                  source: ap.Font
                }, pp)
              }),
              selectionCb(pp) {
                yZ({
                  type: Dp.IncrementalSnapshot,
                  data: Zp({
                    source: ap.Selection
                  }, pp)
                })
              },
              customElementCb(pp) {
                yZ({
                  type: Dp.IncrementalSnapshot,
                  data: Zp({
                    source: ap.CustomElement
                  }, pp)
                })
              },
              blockClass: Ip,
              ignoreClass: bp,
              ignoreSelector: jp,
              maskTextClass: qp,
              maskTextSelector: Cp,
              maskInputOptions: po,
              inlineStylesheet: ip,
              sampling: Jp,
              recordDOM: mp,
              recordCanvas: Wp,
              canvasMaskingConfigured: Uo,
              inlineImages: Hp,
              userTriggeredOnInput: wp,
              collectFonts: Pp,
              doc: pp,
              maskInputFn: vp,
              maskTextFn: Sp,
              maskAllElementAttributes: Rp,
              maskAttributeFn: Fp,
              keepIframeSrcFn: xp,
              blockSelector: lp,
              slimDOMOptions: go,
              dataURLOptions: fp,
              mirror: mZ,
              iframeManager: Co,
              stylesheetManager: qo,
              shadowDomManager: ro,
              processedNodeManager: io,
              canvasManager: JZ,
              ignoreCSSAttributes: Qp,
              attributeFilter: Ep,
              plugins: (null == Yp || null === (op = Yp.filter((pp => pp.observer))) || void 0 === op ? void 0 : op.map((pp => ({
                name: pp.name,
                observer: pp.observer,
                options: pp.options,
                callback: op => yZ({
                  type: Dp.Plugin,
                  data: {
                    plugin: pp.name,
                    payload: op
                  }
                })
              })))) || []
            }, Ap)
          };
          Co.addLoadListener((pp => {
            try {
              const gp = mZ.getId(pp),
                Zp = zp(pp.contentDocument);
              if ("function" == typeof Zp && (op.push(Zp), -1 !== gp)) {
                let pp = Oo.get(gp);
                pp || (pp = new Set, Oo.set(gp, pp)), pp.add(Zp)
              }
            } catch (op) {
              console.warn(op)
            }
          })), Co.addPageHideListener((pp => {
            const op = mZ.getId(pp);
            null == Do || Do(op), Qg(pp)
          }));
          let Op = -1;
          const Bp = pp => yZ({
              type: Dp.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: pp
              }
            }),
            Up = () => {
              var pp, op, gp, Zp;
              const Tp = document,
                zp = null !== (pp = null !== (op = null !== (gp = null !== (Zp = Tp.fullscreenElement) && void 0 !== Zp ? Zp : Tp.webkitFullscreenElement) && void 0 !== gp ? gp : Tp.mozFullScreenElement) && void 0 !== op ? op : Tp.msFullscreenElement) && void 0 !== pp ? pp : null,
                Dp = zp ? mZ.getId(zp) : -1;
              Dp !== Op && (-1 !== Op && Bp({
                id: Op,
                enter: !1
              }), Op = Dp, -1 !== Dp && Bp({
                id: Dp,
                enter: !0
              }))
            },
            rp = () => {
              if (gp || Tp) return;
              if (Tp = !0, sZ(), gp) return;
              const pp = zp(document);
              gp ? "function" == typeof pp && lg([pp]) : ("function" == typeof pp && op.push(pp), op.push(ag("fullscreenchange", Up)), op.push(ag("webkitfullscreenchange", Up)), op.push(ag("mozfullscreenchange", Up)), op.push(ag("MSFullscreenChange", Up)), nZ = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? rp() : (op.push(ag("DOMContentLoaded", (() => {
            yZ({
              type: Dp.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Gp && setTimeout(rp, 0)
          }))), op.push(ag("load", (() => {
            yZ({
              type: Dp.Load,
              data: {}
            }), "load" === Gp && rp()
          }), window))), () => {
            gp = !0;
            try {
              null == pp || pp.flush()
            } catch (op) {}
            pp = void 0, lg(op), io.destroy(), Co.removeLoadListener(), Co.destroy(), Oo.clear(), ro.reset(), mZ.reset(), nZ = !1, ng = void 0
          }
        } catch (op) {
          console.warn(op)
        }
      }
      GZ.addCustomEvent = (pp, op) => {
        if (!nZ) throw new Error("please add custom event after start recording");
        yZ({
          type: Dp.Custom,
          data: {
            tag: pp,
            payload: op
          }
        })
      }, GZ.freezePage = () => {
        Hg.forEach((pp => pp.freeze()))
      }, GZ.takeFullSnapshot = pp => {
        if (!nZ) throw new Error("please take full snapshot after start recording");
        sZ(pp)
      }, GZ.isRecording = () => nZ, GZ.mirror = mZ, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var wZ = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${wZ.source}`, "i"), new RegExp(wZ.source, "gi"), "0".repeat(32), "0".repeat(16);
      var PZ = Object.create(null);

      function HZ(pp) {
        return HZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
          return typeof pp
        } : function(pp) {
          return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
        }, HZ(pp)
      }

      function uZ(pp, op, gp) {
        return (op = function(pp) {
          var op = function(pp) {
            if ("object" != HZ(pp) || !pp) return pp;
            var op = pp[Symbol.toPrimitive];
            if (void 0 !== op) {
              var gp = op.call(pp, "string");
              if ("object" != HZ(gp)) return gp;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(pp)
          }(pp);
          return "symbol" == HZ(op) ? op : op + ""
        }(op)) in pp ? Object.defineProperty(pp, op, {
          value: gp,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : pp[op] = gp, pp
      }
      PZ.Node = Object.create(null), PZ.ShadowRoot = Object.create(null), PZ.MutationObserver = Object.create(null), PZ.Element = Object.create(null);
      var YZ = class {
          constructor(pp) {
            uZ(this, "fileName", void 0), uZ(this, "functionName", void 0), uZ(this, "lineNumber", void 0), uZ(this, "columnNumber", void 0), this.fileName = pp.fileName || "", this.functionName = pp.functionName || "", this.lineNumber = pp.lineNumber, this.columnNumber = pp.columnNumber
          }
          toString() {
            const pp = this.lineNumber || "",
              op = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${pp}:${op})` : `${this.fileName}:${pp}:${op}`
          }
        },
        xZ = /(^|@)\S+:\d+/,
        QZ = /^\s*at .*(\S+:\d+|\(native\))/m,
        EZ = /^(eval@)?(\[native code])?$/,
        hZ = {
          parse(pp) {
            return pp ? void 0 !== pp.stacktrace || void 0 !== pp["opera#sourceloc"] ? this.parseOpera(pp) : pp.stack && pp.stack.match(QZ) ? this.parseV8OrIE(pp) : pp.stack ? this.parseFFOrSafari(pp) : [] : []
          },
          extractLocation(pp) {
            if (-1 === pp.indexOf(":")) return [pp];
            const op = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(pp.replace(/[()]/g, ""));
            if (!op) throw new Error(`Cannot parse given url: ${pp}`);
            return [op[1], op[2] || void 0, op[3] || void 0]
          },
          parseV8OrIE(pp) {
            return pp.stack.split("\n").filter((function(pp) {
              return !!pp.match(QZ)
            }), this).map((function(pp) {
              pp.indexOf("(eval ") > -1 && (pp = pp.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let op = pp.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const gp = op.match(/ (\((.+):(\d+):(\d+)\)$)/);
              op = gp ? op.replace(gp[0], "") : op;
              const Zp = op.split(/\s+/).slice(1),
                Tp = this.extractLocation(gp ? gp[1] : Zp.pop());
              return new YZ({
                functionName: Zp.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Tp[0]) > -1 ? void 0 : Tp[0],
                lineNumber: Tp[1],
                columnNumber: Tp[2]
              })
            }), this)
          },
          parseFFOrSafari(pp) {
            return pp.stack.split("\n").filter((function(pp) {
              return !pp.match(EZ)
            }), this).map((function(pp) {
              if (pp.indexOf(" > eval") > -1 && (pp = pp.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === pp.indexOf("@") && -1 === pp.indexOf(":")) return new YZ({
                functionName: pp
              });
              {
                const op = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  gp = pp.match(op),
                  Zp = gp && gp[1] ? gp[1] : void 0,
                  Tp = this.extractLocation(pp.replace(op, ""));
                return new YZ({
                  functionName: Zp,
                  fileName: Tp[0],
                  lineNumber: Tp[1],
                  columnNumber: Tp[2]
                })
              }
            }), this)
          },
          parseOpera(pp) {
            return !pp.stacktrace || pp.message.indexOf("\n") > -1 && pp.message.split("\n").length > pp.stacktrace.split("\n").length ? this.parseOpera9(pp) : pp.stack ? this.parseOpera11(pp) : this.parseOpera10(pp)
          },
          parseOpera9(pp) {
            const op = /Line (\d+).*script (?:in )?(\S+)/i,
              gp = pp.message.split("\n"),
              Zp = [];
            for (let Tp = 2, zp = gp.length; zp > Tp; Tp += 2) {
              const pp = op.exec(gp[Tp]);
              pp && Zp.push(new YZ({
                fileName: pp[2],
                lineNumber: parseFloat(pp[1])
              }))
            }
            return Zp
          },
          parseOpera10(pp) {
            const op = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              gp = pp.stacktrace.split("\n"),
              Zp = [];
            for (let Tp = 0, zp = gp.length; zp > Tp; Tp += 2) {
              const pp = op.exec(gp[Tp]);
              pp && Zp.push(new YZ({
                functionName: pp[3] || void 0,
                fileName: pp[2],
                lineNumber: parseFloat(pp[1])
              }))
            }
            return Zp
          },
          parseOpera11(pp) {
            return pp.stack.split("\n").filter((function(pp) {
              return !!pp.match(xZ) && !pp.match(/^Error created at/)
            }), this).map((function(pp) {
              const op = pp.split("@"),
                gp = this.extractLocation(op.pop());
              return new YZ({
                functionName: (op.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: gp[0],
                lineNumber: gp[1],
                columnNumber: gp[2]
              })
            }), this)
          }
        };

      function tZ(pp) {
        if (!pp || !pp.outerHTML) return "";
        let op = "";
        for (; pp.parentElement;) {
          let gp = pp.localName;
          if (!gp) break;
          gp = gp.toLowerCase();
          const Zp = pp.parentElement,
            Tp = [];
          if (Zp.children && Zp.children.length > 0)
            for (let pp = 0; Zp.children.length > pp; pp++) {
              const op = Zp.children[pp];
              op.localName && op.localName.toLowerCase && op.localName.toLowerCase() === gp && Tp.push(op)
            }
          Tp.length > 1 && (gp += `:eq(${Tp.indexOf(pp)})`), op = gp + (op ? ">" + op : ""), pp = Zp
        }
        return op
      }

      function eZ(pp) {
        return Array.isArray(pp)
      }

      function fZ(pp) {
        return "object" == typeof pp && null !== pp && !eZ(pp)
      }

      function KZ(pp, op) {
        if (0 === op) return !0;
        const gp = Object.keys(pp);
        for (const Zp of gp)
          if (fZ(pp[Zp]) && KZ(pp[Zp], op - 1)) return !0;
        return !1
      }

      function NZ(pp, op) {
        const gp = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(gp, op);
        const Zp = [],
          Tp = [];
        return JSON.stringify(pp, (function(pp, op) {
          if (Zp.length > 0) {
            const gp = Zp.indexOf(this);
            ~gp ? Zp.splice(gp + 1) : Zp.push(this), ~gp ? Tp.splice(gp, 1 / 0, pp) : Tp.push(pp), ~Zp.indexOf(op) && (op = Zp[0] === op ? "[Circular ~]" : "[Circular ~." + Tp.slice(0, Zp.indexOf(op)).join(".") + "]")
          } else Zp.push(op);
          if (null === op) return op;
          if (void 0 === op) return "undefined";
          if (fZ(zp = op) && Object.keys(zp).length > gp.numOfKeysLimit || "function" == typeof zp || fZ(zp) && KZ(zp, gp.depthOfLimit)) return function(pp) {
            let op = pp.toString();
            return gp.stringLengthLimit && op.length > gp.stringLengthLimit && (op = `${op.slice(0,gp.stringLengthLimit)}...`), op
          }(op);
          var zp;
          if ("bigint" == typeof op) return op.toString() + "n";
          if (op instanceof Event) {
            const pp = {};
            for (const gp in op) {
              const Zp = op[gp];
              pp[gp] = eZ(Zp) ? tZ(Zp.length ? Zp[0] : null) : Zp
            }
            return pp
          }
          return op instanceof Node ? op instanceof HTMLElement ? op ? op.outerHTML : "" : op.nodeName : op instanceof Error ? op.stack ? op.stack + "\nEnd of stack for Error object" : op.name + ": " + op.message : op
        }))
      }
      var pT = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function oT(pp, op, gp) {
        const Zp = gp ? Object.assign({}, pT, gp) : pT,
          Tp = Zp.logger;
        if (!Tp) return () => {};
        let zp;
        zp = "string" == typeof Tp ? op[Tp] : Tp;
        let Op = 0,
          Dp = !1,
          ap = !0;
        const Bp = [];
        if (Zp.level.includes("error")) {
          const gp = op => {
            const gp = op.message;
            pp({
              level: "error",
              trace: hZ.parse(op.error).map((pp => pp.toString())),
              payload: [NZ(gp, Zp.stringifyOptions)]
            })
          };
          op.addEventListener("error", gp), Bp.push((() => {
            op.removeEventListener("error", gp)
          }));
          const Tp = op => {
            let gp, Tp;
            op.reason instanceof Error ? (gp = op.reason, Tp = [NZ(`Uncaught (in promise) ${gp.name}: ${gp.message}`, Zp.stringifyOptions)]) : (gp = new Error, Tp = [NZ("Uncaught (in promise)", Zp.stringifyOptions), NZ(op.reason, Zp.stringifyOptions)]), pp({
              level: "error",
              trace: hZ.parse(gp).map((pp => pp.toString())),
              payload: Tp
            })
          };
          op.addEventListener("unhandledrejection", Tp), Bp.push((() => {
            op.removeEventListener("unhandledrejection", Tp)
          }))
        }
        for (const lp of Zp.level) Bp.push(Ip(zp, lp));
        return () => {
          ap = !1, Bp.forEach((pp => pp()))
        };

        function Ip(op, gp) {
          return op[gp] ? function(Tp, zp) {
            try {
              if (!(zp in Tp)) return () => {};
              const Bp = Tp[zp],
                Ip = {
                  next: Bp
                },
                lp = (Tp => function() {
                  for (var zp = arguments.length, Bp = new Array(zp), Ip = 0; Ip < zp; Ip++) Bp[Ip] = arguments[Ip];
                  if (Tp.apply(op, Bp), ap && !("assert" === gp && Bp[0] || Dp)) {
                    Dp = !0;
                    try {
                      const op = hZ.parse(new Error).map((pp => pp.toString())).splice(1),
                        Tp = ("assert" === gp ? Bp.slice(1) : Bp).map((pp => NZ(pp, Zp.stringifyOptions)));
                      Op++, Zp.lengthThreshold > Op ? pp({
                        level: gp,
                        trace: op,
                        payload: Tp
                      }) : Op === Zp.lengthThreshold && pp({
                        level: "warn",
                        trace: [],
                        payload: [NZ("The number of log records reached the threshold.")]
                      })
                    } catch (pp) {
                      Tp.apply(op, ["rrweb logger error:", pp, ...Bp])
                    } finally {
                      Dp = !1
                    }
                  }
                })((function() {
                  for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
                  return Ip.next.apply(this, op)
                }));
              return "function" == typeof lp && (lp.prototype = lp.prototype || {}, Object.defineProperties(lp, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Bp
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Ip
                }
              })), Tp[zp] = lp, () => {
                if (Tp[zp] === lp) return void(Tp[zp] = Ip.next);
                const pp = pp => {
                  var op;
                  return "function" == typeof pp ? null !== (op = pp.__rrweb_layer__) && void 0 !== op ? op : pp.__posthog_layer__ : void 0
                };
                let op = Tp[zp],
                  gp = pp(op);
                for (; gp;) {
                  if (gp.next === lp) return void(gp.next = Ip.next);
                  op = gp.next, gp = pp(op)
                }
              }
            } catch (pp) {
              return () => {}
            }
          }(op, gp) : () => {}
        }
      }
      const gT = "u" > typeof window ? window : void 0,
        ZT = "u" > typeof globalThis ? globalThis : gT,
        TT = null == ZT ? void 0 : ZT.document,
        zT = null == ZT ? void 0 : ZT.location;
      null != ZT && ZT.XMLHttpRequest && new ZT.XMLHttpRequest;
      const OT = "undefined" != typeof globalThis ? globalThis : gT;
      OT && "undefined" == typeof self && (OT.self = OT), OT && "undefined" == typeof File && (OT.File = function() {});
      const DT = null != gT ? gT : {},
        aT = Object.prototype,
        BT = aT.hasOwnProperty,
        IT = aT.toString,
        lT = Array.isArray || function(pp) {
          return "[object Array]" === IT.call(pp)
        },
        bT = pp => "function" == typeof pp,
        jT = pp => pp === Object(pp) && !lT(pp),
        qT = pp => void 0 === pp,
        CT = pp => "[object String]" == IT.call(pp),
        iT = pp => null === pp,
        UT = pp => qT(pp) || iT(pp),
        rT = pp => "[object Number]" == IT.call(pp) && pp == pp,
        dT = pp => "[object Boolean]" === IT.call(pp),
        VT = pp => pp instanceof FormData;

      function vT(pp, op, gp, Zp, Tp) {
        return op > gp && (Zp.warn("min cannot be greater than max."), op = gp), rT(pp) ? pp > gp ? (Zp.warn(" cannot be  greater than max: " + gp + ". Using max value instead."), gp) : op > pp ? (Zp.warn(" cannot be less than min: " + op + ". Using min value instead."), op) : pp : (Zp.warn(" must be a number. using max or fallback. max: " + gp + ", fallback: " + Tp), vT(null != Tp ? Tp : gp, op, gp, Zp))
      }
      var ST = class {
        constructor(pp) {
          this.C = {}, this.I = pp.I, this.R = vT(pp.bucketSize, 0, 100, pp.A), this.$ = vT(pp.refillRate, 0, this.R, pp.A), this.O = vT(pp.refillInterval, 0, 864e5, pp.A)
        }
        F(pp, op) {
          const gp = Math.floor((op - pp.lastAccess) / this.O);
          gp > 0 && (pp.tokens = Math.min(pp.tokens + gp * this.$, this.R), pp.lastAccess = pp.lastAccess + gp * this.O)
        }
        consumeRateLimit(pp) {
          var op;
          const gp = Date.now(),
            Zp = String(pp);
          let Tp = this.C[Zp];
          return Tp ? this.F(Tp, gp) : (Tp = {
            tokens: this.R,
            lastAccess: gp
          }, this.C[Zp] = Tp), 0 === Tp.tokens || (Tp.tokens--, 0 === Tp.tokens && (null === (op = this.I) || void 0 === op || op.call(this, pp)), 0 === Tp.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function RT(pp) {
        return pp ? pp.split("#")[0] : pp
      }
      const FT = "NativeGzipValidationError";
      let AT;
      const yT = pp => {
          throw function(pp, op) {
            const gp = new Error(op);
            try {
              Object.defineProperty(gp, "name", {
                value: pp,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (pp) {}
            return gp
          }(FT, `Native gzip produced invalid output: ${pp}`)
        },
        sT = (JT = zp((function*(pp, op) {
          18 > pp.size && yT("too-short");
          const gp = new Uint8Array(yield pp.slice(0, 10).arrayBuffer());
          var Zp;
          (2 > (Zp = gp).length || 31 !== Zp[0] || 139 !== Zp[1] || 8 !== gp[2]) && yT("invalid-header");
          const Tp = new DataView(yield pp.slice(pp.size - 8).arrayBuffer());
          Tp.getUint32(0, !0) !== (pp => {
            const op = (() => {
              if (AT) return AT;
              AT = [];
              for (let pp = 0; 256 > pp; pp++) {
                let op = pp;
                for (let pp = 0; 8 > pp; pp++) op = 1 & op ? 3988292384 ^ op >>> 1 : op >>> 1;
                AT[pp] = op >>> 0
              }
              return AT
            })();
            let gp = 4294967295;
            for (let Zp = 0; pp.length > Zp; Zp++) gp = op[255 & (gp ^ pp[Zp])] ^ gp >>> 8;
            return (4294967295 ^ gp) >>> 0
          })(op) && yT("invalid-crc");
          const zp = op.length >>> 0;
          Tp.getUint32(4, !0) !== zp && yT("invalid-size")
        })), function(pp, op) {
          return JT.apply(this, arguments)
        });
      var JT;

      function LT() {
        return LT = zp((function*(pp) {
          let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            gp = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const op = (new TextEncoder).encode(pp),
              gp = new globalThis.CompressionStream("gzip"),
              Tp = gp.writable.getWriter(),
              Op = Tp.write(op).then((() => Tp.close())).catch((Zp = zp((function*(pp) {
                try {
                  yield Tp.abort(pp)
                } catch (pp) {}
                throw pp
              })), function(pp) {
                return Zp.apply(this, arguments)
              })),
              Dp = new Response(gp.readable).blob(),
              [ap] = yield Promise.all([Dp, Op]);
            return yield sT(ap, op), ap
          } catch (pp) {
            if (null == gp ? void 0 : gp.rethrow) throw pp;
            return op && console.error("Failed to gzip compress data", pp), null
          }
          var Zp
        })), LT.apply(this, arguments)
      }
      const kT = "0.9.4",
        MT = {
          DEBUG: !1,
          LIB_VERSION: kT,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: kT
        },
        nT = function(pp) {
          let {
            debugEnabled: op
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const gp = {
            N(gp) {
              let Zp;
              try {
                Zp = typeof window > "u" ? void 0 : window
              } catch (pp) {
                return
              }
              for (var Tp = arguments.length, zp = new Array(Tp > 1 ? Tp - 1 : 0), Op = 1; Op < Tp; Op++) zp[Op - 1] = arguments[Op];
              Zp && (MT.DEBUG || Zp.POSTHOG_DEBUG || op) && !qT(Zp.console) && Zp.console && ("__rrweb_original__" in Zp.console[gp] ? Zp.console[gp].__rrweb_original__ : Zp.console[gp])(pp, ...zp)
            },
            debug() {
              for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
              gp.N("debug", ...op)
            },
            info() {
              for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
              gp.N("log", ...op)
            },
            warn() {
              for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
              gp.N("warn", ...op)
            },
            error() {
              for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
              gp.N("error", ...op)
            },
            critical() {
              for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
              console.error(pp, ...gp)
            },
            uninitializedWarning(pp) {
              gp.error(`You must initialize PostHog before calling ${pp}`)
            },
            createLogger: (op, gp) => nT(`${pp} ${op}`, gp)
          };
          return gp
        },
        XT = nT("[PostHog.js]"),
        mT = XT.createLogger;

      function WT(pp, op) {
        if (!UT(pp))
          if (lT(pp)) pp.forEach(op);
          else if (VT(pp)) pp.forEach(((pp, gp) => op(pp, gp)));
        else
          for (const gp in pp) BT.call(pp, gp) && op(pp[gp], gp)
      }

      function cT(pp, op, gp, Zp) {
        const {
          capture: Tp = !1,
          passive: zp = !0
        } = null != Zp ? Zp : {};
        null == pp || pp.addEventListener(op, gp, {
          capture: Tp,
          passive: zp
        })
      }
      const GT = ["localhost", "127.0.0.1"],
        wT = pp => {
          const op = null == TT ? void 0 : TT.createElement("a");
          return qT(op) ? null : (op.href = pp, op)
        },
        PT = () => {},
        HT = pp => {
          var op;
          if (bT(pp)) return null !== (op = pp.__posthog_layer__) && void 0 !== op ? op : pp.__rrweb_layer__
        };

      function uT(pp, op, gp) {
        try {
          if (!(op in pp)) return PT;
          const Zp = {
              next: pp[op]
            },
            Tp = gp((function() {
              for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
              return Zp.next.apply(this, op)
            }));
          return bT(Tp) && (Tp.prototype = Tp.prototype || {}, Object.defineProperties(Tp, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Zp
            }
          })), pp[op] = Tp, () => {
            if (pp[op] === Tp) return void(pp[op] = Zp.next);
            let gp = pp[op],
              zp = HT(gp);
            for (; zp;) {
              if (zp.next === Tp) return void(zp.next = Zp.next);
              gp = zp.next, zp = HT(gp)
            }
          }
        } catch (pp) {
          return PT
        }
      }

      function YT(pp, op) {
        var gp;
        const Zp = function(pp) {
            try {
              return "string" == typeof pp ? new URL(pp).hostname : "url" in pp ? new URL(pp.url).hostname : pp.hostname
            } catch (pp) {
              return null
            }
          }(pp),
          Tp = {
            hostname: Zp,
            isHostDenied: !1
          };
        if (!(null === (gp = op.payloadHostDenyList) || void 0 === gp ? void 0 : gp.length) || !(null == Zp ? void 0 : Zp.trim().length)) return Tp;
        for (const zp of op.payloadHostDenyList)
          if (Zp.endsWith(zp)) return {
            hostname: Zp,
            isHostDenied: !0
          };
        return Tp
      }

      function xT(pp) {
        var op;
        const gp = null == gT || null === (op = gT.location) || void 0 === op ? void 0 : op.href;
        return qT(gp) ? void 0 : function(pp, op) {
          var gp;
          const Zp = null == pp || null === (gp = pp.config) || void 0 === gp ? void 0 : gp.get_current_url;
          if (!bT(Zp)) return op;
          try {
            const pp = Zp(op);
            return CT(pp) && pp ? pp : op
          } catch (pp) {
            return XT.error("Error in get_current_url, falling back to window.location.href", pp), op
          }
        }(pp, gp)
      }
      const QT = "$stored_person_properties",
        ET = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        hT = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        tT = [16, 15, 14, 13],
        eT = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        fT = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        KT = /[0-9A-Za-z_]/;

      function NT(pp) {
        let op = 0,
          gp = !1;
        for (let Zp = pp.length - 1; Zp >= 0; Zp--) {
          let Tp = pp.charCodeAt(Zp) - 48;
          gp && (Tp *= 2, Tp > 9 && (Tp -= 9)), op += Tp, gp = !gp
        }
        return op % 10 == 0
      }
      const pz = 1e6;

      function oz(pp) {
        var op;
        return Math.min(pz, null !== (op = pp.payloadSizeLimitBytes) && void 0 !== op ? op : pz)
      }
      const gz = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: pp => pp,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: pz,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Zz = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Tz = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        zz = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Oz = pp => {
          UT(pp) || WT(Object.keys(pp), (op => {
            (pp => {
              const op = pp.toLowerCase();
              return Zz.includes(op) || zz.some((pp => op.includes(pp)))
            })(op) && (pp[op] = "redacted")
          }))
        },
        Dz = ["/s/", "/e/", "/i/"];

      function az(pp, op, gp, Zp) {
        if (UT(pp)) return pp;
        let Tp = (null == op ? void 0 : op["content-length"]) || function(pp) {
          return new Blob([pp]).size
        }(pp);
        return CT(Tp) && (Tp = parseInt(Tp)), Tp > gp ? `[SessionRecording] ${Zp} body too large to record (${Tp} bytes)` : pp
      }

      function Bz(pp, op) {
        if (UT(pp)) return pp;
        let gp = pp;
        return function(pp) {
          let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (UT(pp)) return !1;
          if (CT(pp)) {
            if (pp = pp.trim(), op ? ET.test((pp || "").replace(/[- ]/g, "")) : function(pp) {
                let op;
                for (hT.lastIndex = 0; op = hT.exec(pp);) {
                  const pp = op[2];
                  if (!pp) continue;
                  const gp = pp.replace(/[- ]/g, "");
                  for (let op = 0; gp.length > op; op++)
                    for (const pp of tT) {
                      const Zp = op + pp;
                      if (gp.length >= Zp) {
                        const pp = gp.slice(op, Zp);
                        if (ET.test(pp) && NT(pp)) return !0
                      }
                    }
                }
                return !1
              }(pp)) return !1;
            if (op ? eT.test(pp) : function(pp) {
                let op;
                for (fT.lastIndex = 0; op = fT.exec(pp);) {
                  const pp = op[1],
                    gp = op[3];
                  if (!(pp && gp && KT.test(pp) && KT.test(gp))) return !0
                }
                return !1
              }(pp)) return !1
          }
          return !0
        }(gp, !1) || (gp = "[SessionRecording] " + op + " body redacted"), WT(Tz, (pp => {
          (null == gp ? void 0 : gp.length) && -1 !== (null == gp ? void 0 : gp.indexOf(pp)) && (gp = "[SessionRecording] " + op + " body redacted as might contain: " + pp)
        })), gp
      }
      const Iz = new WeakSet,
        lz = mT("[Recorder]"),
        bz = pp => "navigation" === pp.entryType,
        jz = pp => "resource" === pp.entryType,
        qz = () => {};

      function Cz(pp, op) {
        var gp;
        return bz(op) && "complete" === (null === (gp = pp.document) || void 0 === gp ? void 0 : gp.readyState) && op.loadEventEnd > 0
      }

      function iz(pp, op) {
        return op.recordInitialRequests ? pp.performance.getEntries().filter((gp => Cz(pp, gp) || jz(gp) && op.initiatorTypes.includes(gp.initiatorType))) : op.performanceEntryTypeToObserve.includes("navigation") ? function(pp) {
          var op;
          return "complete" !== (null === (op = pp.document) || void 0 === op ? void 0 : op.readyState) ? [] : pp.performance.getEntriesByType("navigation").filter((op => Cz(pp, op)))
        }(pp) : []
      }

      function Uz(pp, op) {
        return !!op && (dT(op) || op[pp])
      }

      function rz(pp) {
        if ("undefined" == typeof Request) return !1;
        if (pp instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(pp)
        } catch (pp) {
          return !1
        }
      }
      const dz = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Vz(pp) {
        let {
          type: op,
          recordBody: gp,
          headers: Zp,
          url: Tp
        } = pp;

        function zp(pp) {
          const op = Object.keys(Zp).find((pp => "content-type" === pp.toLowerCase())),
            gp = op && Zp[op];
          return pp.some((pp => null == gp ? void 0 : gp.toLowerCase().includes(pp)))
        }
        if (!gp) return !1;
        if (function pp(op) {
            try {
              return "string" == typeof op ? op.startsWith("blob:") : op instanceof URL ? "blob:" === op.protocol : !!rz(op) && pp(op.url)
            } catch (pp) {
              return !1
            }
          }(Tp)) return !1;
        if (zp(dz)) return !1;
        if (dT(gp)) return !0;
        if (lT(gp)) return zp(gp);
        const Op = gp[op];
        return dT(Op) ? Op : zp(Op)
      }

      function vz(pp, op, gp, Zp, Tp) {
        return Sz.apply(this, arguments)
      }

      function Sz() {
        return Sz = zp((function*(pp, op, gp, Zp, Tp) {
          let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (zp > 10) return lz.warn("Failed to get performance entry for request", {
            url: gp,
            initiatorType: op
          }), null;
          const Op = function(pp, op) {
            for (let gp = pp.length - 1; gp >= 0; gp -= 1)
              if (op(pp[gp])) return pp[gp]
          }(pp.performance.getEntriesByName(gp), (pp => jz(pp) && pp.initiatorType === op && (qT(Zp) || pp.startTime >= Zp) && (qT(Tp) || Tp >= pp.startTime)));
          return Op || (yield new Promise((pp => setTimeout(pp, 50 * zp))), vz(pp, op, gp, Zp, Tp, zp + 1))
        })), Sz.apply(this, arguments)
      }

      function Rz(pp) {
        let {
          body: op,
          options: gp,
          url: Zp
        } = pp;
        if (UT(op)) return null;
        const {
          hostname: Tp,
          isHostDenied: zp
        } = YT(Zp, gp);
        if (zp) return Tp + " is in deny list";
        if (CT(op)) return op;
        if ((pp => "u" > typeof Document && pp instanceof Document)(op)) return op.textContent;
        if (VT(op)) return function(pp) {
          let op, gp, Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Tp = [];
          return WT(pp, (function(pp, Zp) {
            qT(pp) || qT(Zp) || "undefined" === Zp || (op = encodeURIComponent((pp => pp instanceof File)(pp) ? pp.name : pp.toString()), gp = encodeURIComponent(Zp), Tp[Tp.length] = gp + "=" + op)
          })), Tp.join(Zp)
        }(op);
        if (jT(op)) try {
          return JSON.stringify(op)
        } catch (op) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(op)
      }

      function Fz(pp, op) {
        let {
          entry: gp,
          method: Tp,
          status: zp,
          networkRequest: Op,
          isInitial: Dp,
          start: ap,
          end: Bp,
          url: Ip,
          initiatorType: lp
        } = op;
        ap = gp ? gp.startTime : ap, Bp = gp ? gp.responseEnd : Bp;
        const bp = Math.floor(Date.now() - pp.performance.now()),
          jp = Math.floor(bp + (ap || 0)),
          qp = [Zp(Zp({}, gp ? JSON.parse(JSON.stringify(gp.toJSON())) : {
            name: Ip
          }), {}, {
            startTime: qT(ap) ? void 0 : Math.round(ap),
            endTime: qT(Bp) ? void 0 : Math.round(Bp),
            timeOrigin: bp,
            timestamp: jp,
            method: Tp,
            initiatorType: lp || (gp ? gp.initiatorType : void 0),
            status: zp,
            requestHeaders: Op.requestHeaders,
            requestBody: Op.requestBody,
            responseHeaders: Op.responseHeaders,
            responseBody: Op.responseBody,
            isInitial: Dp
          })];
        if ((pp => !iT(pp) && ("navigation" === pp.entryType || "resource" === pp.entryType))(gp))
          for (const Zp of gp.serverTiming || []) qp.push({
            timeOrigin: bp,
            timestamp: jp,
            startTime: Math.round(gp.startTime),
            name: Zp.name,
            duration: Zp.duration,
            entryType: "serverTiming"
          });
        return qp
      }
      const Az = ["video/", "audio/"];

      function yz(pp) {
        return jT(pp) && bT(pp.getReader) && bT(pp.tee)
      }
      const sz = "[SessionReplay] Timeout while trying to read body",
        Jz = "[SessionReplay] Failed to read body";

      function Lz(pp) {
        return `${Jz}: ${pp}`
      }

      function kz(pp) {
        return `[SessionReplay] Body too large to record (> ${pp} bytes)`
      }

      function Mz(pp, op) {
        if (!op.streamNetworkBody) return function(pp) {
          return new Promise((op => {
            const gp = setTimeout((() => op(sz)), 500);
            try {
              pp.clone().text().then((pp => op(pp)), (pp => op(Lz(pp)))).finally((() => clearTimeout(gp)))
            } catch (pp) {
              clearTimeout(gp), op(Jz)
            }
          }))
        }(pp);
        const gp = oz(op);
        return function(pp, op) {
          try {
            var gp, Zp;
            const Tp = null === (gp = pp.headers) || void 0 === gp || null === (Zp = gp.get) || void 0 === Zp ? void 0 : Zp.call(gp, "content-length");
            if (!Tp) return !1;
            const zp = parseInt(Tp, 10);
            return Number.isFinite(zp) && zp > op
          } catch (pp) {
            return !1
          }
        }(pp, gp) ? Promise.resolve(kz(gp)) : function(pp, op) {
          return new Promise((gp => {
            let Zp, Tp = !1;

            function zp() {
              try {
                null == Zp || Zp.cancel().catch((() => {}))
              } catch (pp) {}
            }

            function Op(pp) {
              Tp || (Tp = !0, clearTimeout(Dp), zp(), gp(pp))
            }
            const Dp = setTimeout((() => Op(sz)), 500);
            let ap;
            try {
              ap = pp.clone()
            } catch (pp) {
              return void Op(Jz)
            }
            const Bp = ap.body;
            if (!yz(Bp) || "undefined" == typeof TextDecoder) {
              try {
                ap.text().then((pp => Op(pp)), (pp => Op(Lz(pp))))
              } catch (pp) {
                Op(Jz)
              }
              return
            }
            try {
              Zp = Bp.getReader()
            } catch (pp) {
              return void Op(Jz)
            }
            const Ip = [];
            let lp = 0;
            ! function pp() {
              Zp.read().then((gp => {
                let {
                  done: Zp,
                  value: Dp
                } = gp;
                if (Tp) zp();
                else if (Zp) Op((new TextDecoder).decode(function(pp, op) {
                  const gp = new Uint8Array(op);
                  let Zp = 0;
                  for (const Tp of pp) gp.set(Tp, Zp), Zp += Tp.byteLength;
                  return gp
                }(Ip, lp)));
                else {
                  if (Dp) {
                    if (lp + Dp.byteLength > op) return void Op(kz(op));
                    lp += Dp.byteLength, Ip.push(Dp)
                  }
                  pp()
                }
              }), (pp => Op(Lz(pp))))
            }()
          }))
        }(pp, gp)
      }

      function nz(pp) {
        return Xz.apply(this, arguments)
      }

      function Xz() {
        return (Xz = zp((function*(pp) {
          let {
            r: op,
            options: gp,
            url: Zp
          } = pp;
          const {
            hostname: Tp,
            isHostDenied: zp
          } = YT(Zp, gp);
          return zp ? Promise.resolve(Tp + " is in deny list") : Mz(op, gp)
        }))).apply(this, arguments)
      }

      function mz(pp) {
        return Wz.apply(this, arguments)
      }

      function Wz() {
        return (Wz = zp((function*(pp) {
          let {
            r: op,
            options: gp,
            url: Zp
          } = pp;
          const Tp = function(pp) {
            let {
              r: op,
              options: gp,
              url: Zp
            } = pp;
            var Tp;
            if ("chunked" === op.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const zp = null === (Tp = op.headers.get("Content-Type")) || void 0 === Tp ? void 0 : Tp.toLowerCase(),
              Op = Az.some((pp => null == zp ? void 0 : zp.startsWith(pp)));
            if (zp && Op) return `Content-Type ${zp} is not supported`;
            const {
              hostname: Dp,
              isHostDenied: ap
            } = YT(Zp, gp);
            return ap ? Dp + " is in deny list" : null
          }({
            r: op,
            options: gp,
            url: Zp
          });
          return iT(Tp) ? Mz(op, gp) : Promise.resolve(Tp)
        }))).apply(this, arguments)
      }
      let cz = null;

      function Gz(pp, op, gp) {
        if (!("performance" in op)) return () => {};
        if (cz) return lz.warn("Network observer already initialised, doing nothing"), () => {};
        const Tp = gp ? Object.assign({}, gz, gp) : gz;
        let Op = !0,
          Dp = !1;
        const ap = op => {
            if (!Op) return;
            const gp = [];
            let zp = !1;
            op.requests.forEach((pp => {
              const op = "serverTiming" === pp.entryType;
              if (op && zp) return;
              let Zp;
              try {
                Zp = Tp.maskRequestFn(pp)
              } catch (pp) {
                return Dp || (Dp = !0, lz.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(op || (zp = !0))
              }
              op || (zp = !Zp || (pp => !!pp && Iz.has(pp))(Zp)), Zp && gp.push(Zp)
            })), gp.length > 0 && pp(Zp(Zp({}, op), {}, {
              requests: gp
            }))
          },
          Bp = function(pp, op, gp) {
            try {
              pp({
                requests: iz(op, gp).flatMap((pp => Fz(op, {
                  entry: pp,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (pp) {
              lz.error("Failed to capture initial performance entries for network capture", pp)
            }
            const Zp = op.PerformanceObserver,
              Tp = null == Zp ? void 0 : Zp.supportedEntryTypes;
            if (!Zp || !lT(Tp)) return;
            const zp = Tp.filter((pp => gp.performanceEntryTypeToObserve.includes(pp)));
            if (!zp.length) return;
            const Op = new Zp((Zp => {
              pp({
                requests: Zp.getEntries().filter((pp => bz(pp) || jz(pp) && gp.initiatorTypes.includes(pp.initiatorType) && (pp => !gp.recordBody && !gp.recordHeaders || "xmlhttprequest" !== pp.initiatorType && "fetch" !== pp.initiatorType)(pp))).flatMap((pp => Fz(op, {
                  entry: pp,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Op.observe({
              entryTypes: zp
            }), () => {
              Op.disconnect()
            }
          }(ap, op, Tp),
          Ip = Tp.recordHeaders || Tp.recordBody;
        if (!Bp && !Ip) return Op = !1, qz;
        let lp = () => {},
          bp = () => {};
        return Ip && (lp = function(pp, op, gp) {
          if (!gp.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Zp = Uz("request", gp.recordHeaders),
            Tp = Uz("response", gp.recordHeaders),
            zp = uT(op.XMLHttpRequest.prototype, "open", (zp => function(Op, Dp) {
              let ap = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Bp = arguments.length > 3 ? arguments[3] : void 0,
                Ip = arguments.length > 4 ? arguments[4] : void 0;
              const lp = this;
              try {
                const zp = new Request(Dp),
                  ap = {};
                let Bp, Ip;
                const bp = {},
                  jp = lp.setRequestHeader.bind(lp);
                lp.setRequestHeader = (pp, op) => (bp[pp] = op, jp(pp, op)), Zp && (ap.requestHeaders = bp);
                const qp = lp.send.bind(lp);
                lp.send = pp => (Vz({
                  type: "request",
                  headers: bp,
                  url: Dp,
                  recordBody: gp.recordBody
                }) && (ap.requestBody = Rz({
                  body: pp,
                  options: gp,
                  url: Dp
                })), Bp = op.performance.now(), qp(pp));
                const Cp = () => {
                    lp.removeEventListener("readystatechange", ip), lp.removeEventListener("error", Cp), lp.removeEventListener("abort", Cp), lp.removeEventListener("timeout", Cp)
                  },
                  ip = () => {
                    if (lp.readyState !== lp.DONE) return;
                    Cp(), Ip = op.performance.now();
                    const Zp = {};
                    lp.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((pp => {
                      const op = pp.split(": "),
                        gp = op.shift(),
                        Tp = op.join(": ");
                      gp && (Zp[gp] = Tp)
                    })), Tp && (ap.responseHeaders = Zp), Vz({
                      type: "response",
                      headers: Zp,
                      url: Dp,
                      recordBody: gp.recordBody
                    }) && (ap.responseBody = Rz({
                      body: lp.response,
                      options: gp,
                      url: Dp
                    })), vz(op, "xmlhttprequest", zp.url, Bp, Ip).then((gp => {
                      pp({
                        requests: Fz(op, {
                          entry: gp,
                          method: Op,
                          status: null == lp ? void 0 : lp.status,
                          networkRequest: ap,
                          start: Bp,
                          end: Ip,
                          url: Dp.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                lp.addEventListener("readystatechange", ip), lp.addEventListener("error", Cp), lp.addEventListener("abort", Cp), lp.addEventListener("timeout", Cp)
              } catch (pp) {
                lz.error("Failed to instrument XHR for network capture", pp)
              }
              zp.call(lp, Op, Dp.toString(), ap, Bp, Ip)
            }));
          return () => {
            zp()
          }
        }(ap, op, Tp), bp = !0 === Tp.captureFetchSynchronously ? function(pp, op, gp) {
          if (!gp.initiatorTypes.includes("fetch")) return () => {};
          const Zp = Uz("request", gp.recordHeaders),
            Tp = Uz("response", gp.recordHeaders),
            Op = uT(op, "fetch", (Op => function(Dp, ap) {
              let Bp;
              try {
                Bp = new Request(Dp, ap)
              } catch (pp) {
                lz.error("Failed to instrument fetch for network capture", pp);
                try {
                  return Promise.resolve(Op(Dp, ap))
                } catch (pp) {
                  return new Promise(((gp, Zp) => Zp(pp)))
                }
              }
              const Ip = {};
              let lp, bp;
              const jp = zp((function*() {
                  try {
                    const pp = {};
                    Bp.headers.forEach(((op, gp) => {
                      pp[gp] = op
                    })), Zp && (Ip.requestHeaders = pp), !yz(null == ap ? void 0 : ap.body) && Vz({
                      type: "request",
                      headers: pp,
                      url: Dp,
                      recordBody: gp.recordBody
                    }) && (Ip.requestBody = yield nz({
                      r: Bp,
                      options: gp,
                      url: Dp
                    }))
                  } catch (pp) {
                    lz.error("Failed to record fetch request for network capture", pp)
                  }
                }))(),
                qp = (Cp = zp((function*(pp) {
                  try {
                    const op = {};
                    pp.headers.forEach(((pp, gp) => {
                      op[gp] = pp
                    })), Tp && (Ip.responseHeaders = op), Vz({
                      type: "response",
                      headers: op,
                      url: Dp,
                      recordBody: gp.recordBody
                    }) && (Ip.responseBody = yield mz({
                      r: pp,
                      options: gp,
                      url: Dp
                    }))
                  } catch (pp) {
                    lz.error("Failed to record fetch response for network capture", pp)
                  }
                })), function(pp) {
                  return Cp.apply(this, arguments)
                });
              var Cp;
              try {
                lp = op.performance.now()
              } catch (pp) {}
              let ip;
              try {
                ip = rz(Dp) ? Op(Bp) : Op(Dp, ap)
              } catch (pp) {
                ip = new Promise(((gp, Zp) => Zp(pp)))
              }
              const Up = Promise.resolve(ip).then((pp => {
                try {
                  bp = op.performance.now()
                } catch (pp) {}
                return {
                  status: "fulfilled",
                  response: pp
                }
              }), (pp => ({
                status: "rejected",
                error: pp
              })));
              return zp((function*() {
                let gp;
                try {
                  yield jp;
                  const pp = yield Up;
                  if ("rejected" === pp.status) throw pp.error;
                  return gp = pp.response, yield qp(gp), gp
                } finally {
                  (Zp = gp, vz(op, "fetch", Bp.url, lp, bp).then((gp => {
                    pp({
                      requests: Fz(op, {
                        entry: gp,
                        method: Bp.method,
                        status: null == Zp ? void 0 : Zp.status,
                        networkRequest: Ip,
                        start: lp,
                        end: bp,
                        url: Bp.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Zp
              }))()
            }));
          return () => {
            Op()
          }
        }(ap, op, Tp) : function(pp, op, gp) {
          if (!gp.initiatorTypes.includes("fetch")) return () => {};
          const Zp = Uz("request", gp.recordHeaders),
            Tp = Uz("response", gp.recordHeaders),
            Op = uT(op, "fetch", (Op => function() {
              var Dp = zp((function*(zp, Dp) {
                let ap, Bp;
                try {
                  ap = new Request(zp, Dp)
                } catch (pp) {
                  return lz.error("Failed to instrument fetch for network capture", pp), Op(zp, Dp)
                }
                const Ip = {};
                let lp, bp;
                try {
                  try {
                    const pp = {};
                    ap.headers.forEach(((op, gp) => {
                      pp[gp] = op
                    })), Zp && (Ip.requestHeaders = pp), !yz(null == Dp ? void 0 : Dp.body) && Vz({
                      type: "request",
                      headers: pp,
                      url: zp,
                      recordBody: gp.recordBody
                    }) && (Ip.requestBody = yield nz({
                      r: ap,
                      options: gp,
                      url: zp
                    }))
                  } catch (pp) {
                    lz.error("Failed to record fetch request for network capture", pp)
                  }
                  lp = op.performance.now(), Bp = rz(zp) ? yield Op(ap): yield Op(zp, Dp), bp = op.performance.now();
                  try {
                    const pp = {};
                    Bp.headers.forEach(((op, gp) => {
                      pp[gp] = op
                    })), Tp && (Ip.responseHeaders = pp), Vz({
                      type: "response",
                      headers: pp,
                      url: zp,
                      recordBody: gp.recordBody
                    }) && (Ip.responseBody = yield mz({
                      r: Bp,
                      options: gp,
                      url: zp
                    }))
                  } catch (pp) {
                    lz.error("Failed to record fetch response for network capture", pp)
                  }
                  return Bp
                } finally {
                  vz(op, "fetch", ap.url, lp, bp).then((gp => {
                    pp({
                      requests: Fz(op, {
                        entry: gp,
                        method: ap.method,
                        status: null == Bp ? void 0 : Bp.status,
                        networkRequest: Ip,
                        start: lp,
                        end: bp,
                        url: ap.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(pp, op) {
                return Dp.apply(this, arguments)
              }
            }()));
          return () => {
            Op()
          }
        }(ap, op, Tp)), cz = () => {
          Op = !1, null == Bp || Bp(), lp(), bp(), cz = null
        }, cz
      }
      const wz = "$replay_override_sampling",
        Pz = "$replay_override_linked_flag",
        Hz = "$replay_override_url_trigger",
        uz = "$replay_override_event_trigger",
        Yz = "$session_is_sampled",
        xz = "$session_recording_url_trigger_activated_session",
        Qz = "$session_recording_event_trigger_activated_session",
        Ez = "$posthog_sr_group_event_trigger_",
        hz = "$posthog_sr_group_url_trigger_",
        tz = "$sess_rec_flush_size",
        ez = "$sdk_debug_replay_event_trigger_status",
        fz = "$sdk_debug_replay_linked_flag_trigger_status",
        Kz = "$sdk_debug_replay_matched_recording_trigger_groups",
        Nz = "$sdk_debug_replay_pending_trigger_conditions",
        pO = "$sdk_debug_replay_remote_trigger_matching_config",
        oO = "$sdk_debug_replay_trigger_groups_count",
        gO = "$sdk_debug_replay_url_trigger_status",
        ZO = "$sdk_debug_rrweb_attached",
        TO = "$sdk_debug_rrweb_start_attempted",
        zO = "$session_recording_start_reason",
        OO = "disabled",
        DO = "sampled",
        aO = "active",
        BO = "buffering",
        IO = "paused",
        lO = "rrweb_error",
        bO = "trigger_activated",
        jO = "trigger_pending",
        qO = "trigger_disabled";

      function CO(pp, op, gp, Zp, Tp, zp) {
        return 0 === op ? qO : (null == pp ? void 0 : pp.get_property(gp ? Zp + gp : Tp)) === zp ? bO : jO
      }

      function iO(pp, op, gp) {
        return op.some((op => {
          var Zp;
          return "regex" === op.matching && (null !== (Zp = null == gp ? void 0 : gp.get(op.url)) && void 0 !== Zp ? Zp : new RegExp(op.url)).test(pp)
        }))
      }

      function UO(pp) {
        return pp.includes("trigger_activated") ? bO : pp.includes("trigger_pending") ? jO : qO
      }

      function rO(pp) {
        const op = new Set(pp);
        switch (op.delete(qO), op.size) {
          case 0:
            return qO;
          case 1:
            return Array.from(op)[0];
          default:
            return jO
        }
      }
      var dO = class {
          constructor(pp) {
            this.q = pp
          }
          triggerStatus(pp) {
            return UO(this.q.map((op => op.triggerStatus(pp))))
          }
          triggerStatusNoSideEffects(pp) {
            return UO(this.q.map((op => op.triggerStatusNoSideEffects(pp))))
          }
          stop() {
            this.q.forEach((pp => pp.stop()))
          }
        },
        VO = class {
          constructor(pp) {
            this.q = pp
          }
          triggerStatus(pp) {
            return rO(this.q.map((op => op.triggerStatus(pp))))
          }
          triggerStatusNoSideEffects(pp) {
            return rO(this.q.map((op => op.triggerStatusNoSideEffects(pp))))
          }
          stop() {
            this.q.forEach((pp => pp.stop()))
          }
        },
        vO = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return bO
          }
          stop() {}
        };
      const SO = pp => "sessionRecording" in pp;
      var RO = class {
          constructor(pp, op) {
            this._instance = pp, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = op
          }
          onConfig(pp) {
            var op, gp;
            this.j = (SO(pp) ? jT(pp.sessionRecording) ? null === (op = pp.sessionRecording) || void 0 === op ? void 0 : op.urlTriggers : [] : null == pp ? void 0 : pp.urlTriggers) || [], this.B = (SO(pp) ? jT(pp.sessionRecording) ? null === (gp = pp.sessionRecording) || void 0 === gp ? void 0 : gp.urlBlocklist : [] : null == pp ? void 0 : pp.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const pp of this.j)
              if ("regex" === pp.matching && !this.H.has(pp.url)) try {
                this.H.set(pp.url, new RegExp(pp.url))
              } catch (op) {
                XT.error("Invalid URL trigger regex pattern:", pp.url, op)
              }
            for (const pp of this.B)
              if ("regex" === pp.matching && !this.U.has(pp.url)) try {
                this.U.set(pp.url, new RegExp(pp.url))
              } catch (op) {
                XT.error("Invalid URL blocklist regex pattern:", pp.url, op)
              }
          }
          onRemoteConfig(pp) {
            this.onConfig(pp)
          }
          Z(pp) {
            return CO(this._instance, this.j.length, this.V, hz, xz, pp)
          }
          triggerStatus(pp) {
            const op = this.triggerStatusNoSideEffects(pp);
            return this._instance.register_for_session({
              [gO]: op
            }), op
          }
          triggerStatusNoSideEffects(pp) {
            return this.Z(pp)
          }
          isCurrentUrlBlocked() {
            const pp = xT(this._instance);
            if (!pp) return !1;
            try {
              return iO(pp, this.B, this.U)
            } catch (pp) {
              return !0
            }
          }
          checkUrlBlocklist(pp, op) {
            const gp = xT(this._instance);
            if (!gp) return;
            if (gp === this.W) return;
            this.W = gp;
            const Zp = this.urlBlocked,
              Tp = iO(gp, this.B, this.U);
            Zp && Tp || (Tp && !Zp ? pp() : !Tp && Zp && op())
          }
          checkUrlTriggerConditions(pp, op, gp, Zp) {
            const Tp = xT(this._instance);
            if (!Tp) return;
            if (Tp === this.W) return;
            this.W = Tp;
            const zp = this.urlBlocked,
              Op = iO(Tp, this.B, this.U);
            Op && !zp ? pp() : !Op && zp && op();
            const Dp = this.Z(Zp) === bO,
              ap = iO(Tp, this.j, this.H);
            !Dp && ap && gp("url", Tp)
          }
          stop() {
            this.W = ""
          }
        },
        FO = class {
          constructor(pp) {
            this._instance = pp, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const pp = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [fz]: pp
            }), pp
          }
          triggerStatusNoSideEffects() {
            let pp = jO;
            return UT(this.linkedFlag) && (pp = qO), this.linkedFlagSeen && (pp = bO), pp
          }
          onConfig(pp, op) {
            var gp;
            if (this.linkedFlag = (SO(pp) ? jT(pp.sessionRecording) ? null === (gp = pp.sessionRecording) || void 0 === gp ? void 0 : gp.linkedFlag : null : null == pp ? void 0 : pp.linkedFlag) || null, !UT(this.linkedFlag) && !this.linkedFlagSeen) {
              const pp = CT(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                gp = CT(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Zp, Tp) => {
                let zp = !1;
                if (jT(Tp) && pp in Tp) {
                  const op = Tp[pp];
                  zp = dT(op) ? !0 === op : gp ? op === gp : !!op
                }
                const Op = zp && !this.linkedFlagSeen;
                this.linkedFlagSeen = zp, Op && op(pp, gp)
              }))
            }
          }
          onRemoteConfig(pp, op) {
            this.onConfig(pp, op)
          }
          stop() {
            this.J()
          }
        },
        AO = class {
          constructor(pp, op) {
            this._instance = pp, this.K = [], this.V = op
          }
          onConfig(pp) {
            var op;
            this.K = (SO(pp) ? jT(pp.sessionRecording) ? null === (op = pp.sessionRecording) || void 0 === op ? void 0 : op.eventTriggers : [] : null == pp ? void 0 : pp.eventTriggers) || []
          }
          onRemoteConfig(pp) {
            this.onConfig(pp)
          }
          X(pp) {
            return CO(this._instance, this.K.length, this.V, Ez, Qz, pp)
          }
          triggerStatus(pp) {
            const op = this.triggerStatusNoSideEffects(pp);
            return this._instance.register_for_session({
              [ez]: op
            }), op
          }
          triggerStatusNoSideEffects(pp) {
            return this.X(pp)
          }
          checkEventTriggerConditions(pp, op, gp) {
            if (0 === this.K.length) return;
            const Zp = this.X(gp) === bO,
              Tp = this.K.includes(pp);
            !Zp && Tp && op("event", pp)
          }
          stop() {}
        },
        yO = class {
          constructor(pp, op, gp) {
            if (this._instance = pp, this.group = op, this.Y = new RO(pp, op.id), this.tt = new AO(pp, op.id), this.et = new FO(pp), op.conditions.events && op.conditions.events.length > 0 || op.conditions.urls && op.conditions.urls.length > 0 || op.conditions.flag) {
              const pp = (op.conditions.events || []).map((pp => pp.name)),
                Zp = {
                  urlTriggers: op.conditions.urls || [],
                  eventTriggers: pp,
                  linkedFlag: op.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Zp), this.tt.onConfig(Zp), this.et.onConfig(Zp, gp);
              const Tp = [this.tt, this.Y, this.et];
              this.nt = "any" === op.conditions.matchType ? new dO(Tp) : new VO(Tp)
            } else this.nt = new vO
          }
          triggerStatus(pp) {
            return this.nt.triggerStatus(pp)
          }
          triggerStatusNoSideEffects(pp) {
            return this.nt.triggerStatusNoSideEffects(pp)
          }
          getPendingTriggerConditions(pp) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(pp) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(pp)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(pp)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((pp => {
              let {
                status: op
              } = pp;
              return op === jO
            })).map((pp => {
              let {
                label: op
              } = pp;
              return op
            }))
          }
          checkEventTriggerConditions(pp, op, gp) {
            this.tt.checkEventTriggerConditions(pp, op, gp)
          }
          checkUrlTriggerConditions(pp, op, gp, Zp) {
            this.Y.checkUrlTriggerConditions(pp, op, gp, Zp)
          }
          activateTrigger(pp, op) {
            var gp;
            const Zp = "url" === pp ? hz + this.group.id : Ez + this.group.id;
            null === (gp = this._instance.persistence) || void 0 === gp || gp.register({
              [Zp]: op
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function sO(pp) {
        if (pp.rrwebError) return lO;
        if (!pp.receivedFlags) return BO;
        if (!pp.isRecordingEnabled) return OO;
        if (pp.urlTriggerMatching.urlBlocked) return IO;
        const op = !0 === pp.isSampled,
          gp = new dO([pp.eventTriggerMatching, pp.urlTriggerMatching, pp.linkedFlagMatching]).triggerStatus(pp.sessionId);
        return op ? DO : "trigger_activated" === gp ? aO : "trigger_pending" === gp ? BO : !1 === pp.isSampled ? OO : aO
      }

      function JO(pp) {
        if (pp.rrwebError) return lO;
        if (!pp.receivedFlags) return BO;
        if (!pp.isRecordingEnabled) return OO;
        if (pp.urlTriggerMatching.urlBlocked) return IO;
        const op = new VO([pp.eventTriggerMatching, pp.urlTriggerMatching, pp.linkedFlagMatching]).triggerStatus(pp.sessionId),
          gp = op !== qO,
          Zp = dT(pp.isSampled);
        return gp && "trigger_pending" === op ? BO : gp && "trigger_disabled" === op || Zp && !pp.isSampled ? OO : !0 === pp.isSampled ? DO : aO
      }

      function LO() {
        const pp = [];
        return function(op, gp) {
          if (jT(gp) || lT(gp)) {
            for (; pp.length > 0 && pp[pp.length - 1] !== this;) pp.pop();
            return pp.includes(gp) ? "[Circular]" : (pp.push(gp), gp)
          }
          return gp
        }
      }

      function kO(pp) {
        try {
          const op = JSON.stringify(pp, LO());
          return op ? new Blob([op]).size : 0
        } catch (pp) {
          return -1
        }
      }

      function MO(pp) {
        if (iT(pp)) return 4;
        if (qT(pp)) return 0;
        switch (typeof pp) {
          case "string":
            return pp.length + 2;
          case "number":
            return String(pp).length;
          case "boolean":
            return pp ? 4 : 5;
          case "object": {
            if (lT(pp)) {
              let op = 2;
              for (let gp = 0; pp.length > gp; gp++) {
                gp > 0 && (op += 1);
                const Zp = pp[gp];
                op += qT(Zp) || iT(Zp) ? 4 : MO(Zp)
              }
              return op
            }
            const op = pp;
            let gp = 2,
              Zp = !0;
            for (const pp in op) {
              if (!{}.hasOwnProperty.call(op, pp)) continue;
              const Tp = op[pp];
              qT(Tp) || (Zp || (gp += 1), Zp = !1, gp += pp.length + 3 + MO(Tp))
            }
            return gp
          }
          default:
            return 0
        }
      }

      function nO(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (pp.size >= op && pp.data.length > 1) {
          const op = Math.floor(pp.data.length / 2),
            gp = pp.sizes.slice(0, op),
            Zp = pp.sizes.slice(op);
          return [nO({
            size: gp.reduce(((pp, op) => pp + op), 0),
            data: pp.data.slice(0, op),
            sizes: gp,
            sessionId: pp.sessionId,
            windowId: pp.windowId
          }), nO({
            size: Zp.reduce(((pp, op) => pp + op), 0),
            data: pp.data.slice(op),
            sizes: Zp,
            sessionId: pp.sessionId,
            windowId: pp.windowId
          })].flatMap((pp => pp))
        }
        return [pp]
      }
      var XO = Uint8Array,
        mO = Uint16Array,
        WO = Uint32Array,
        cO = new XO([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        GO = new XO([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        wO = new XO([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        PO = function(pp, op) {
          for (var gp = new mO(31), Zp = 0; 31 > Zp; ++Zp) gp[Zp] = op += 1 << pp[Zp - 1];
          var Tp = new WO(gp[30]);
          for (Zp = 1; 30 > Zp; ++Zp)
            for (var zp = gp[Zp]; gp[Zp + 1] > zp; ++zp) Tp[zp] = zp - gp[Zp] << 5 | Zp;
          return [gp, Tp]
        },
        HO = PO(cO, 2),
        uO = HO[1];
      HO[0][28] = 258, uO[258] = 28;
      for (var YO = PO(GO, 0)[1], xO = new mO(32768), QO = 0; 32768 > QO; ++QO) {
        var EO = (43690 & QO) >>> 1 | (21845 & QO) << 1;
        xO[QO] = ((65280 & (EO = (61680 & (EO = (52428 & EO) >>> 2 | (13107 & EO) << 2)) >>> 4 | (3855 & EO) << 4)) >>> 8 | (255 & EO) << 8) >>> 1
      }
      var hO = function(pp, op, gp) {
          for (var Zp = pp.length, Tp = 0, zp = new mO(op); Zp > Tp; ++Tp) ++zp[pp[Tp] - 1];
          var Op, Dp = new mO(op);
          for (Tp = 0; op > Tp; ++Tp) Dp[Tp] = Dp[Tp - 1] + zp[Tp - 1] << 1;
          if (gp) {
            Op = new mO(1 << op);
            var ap = 15 - op;
            for (Tp = 0; Zp > Tp; ++Tp)
              if (pp[Tp])
                for (var Bp = Tp << 4 | pp[Tp], Ip = op - pp[Tp], lp = Dp[pp[Tp] - 1]++ << Ip, bp = lp | (1 << Ip) - 1; bp >= lp; ++lp) Op[xO[lp] >>> ap] = Bp
          } else
            for (Op = new mO(Zp), Tp = 0; Zp > Tp; ++Tp) Op[Tp] = xO[Dp[pp[Tp] - 1]++] >>> 15 - pp[Tp];
          return Op
        },
        tO = new XO(288);
      for (QO = 0; 144 > QO; ++QO) tO[QO] = 8;
      for (QO = 144; 256 > QO; ++QO) tO[QO] = 9;
      for (QO = 256; 280 > QO; ++QO) tO[QO] = 7;
      for (QO = 280; 288 > QO; ++QO) tO[QO] = 8;
      var eO = new XO(32);
      for (QO = 0; 32 > QO; ++QO) eO[QO] = 5;
      var fO = hO(tO, 9, 0),
        KO = hO(eO, 5, 0),
        NO = function(pp) {
          return (pp / 8 | 0) + (7 & pp && 1)
        },
        pD = function(pp, op, gp) {
          (null == op || 0 > op) && (op = 0), (null == gp || gp > pp.length) && (gp = pp.length);
          var Zp = new(pp instanceof mO ? mO : pp instanceof WO ? WO : XO)(gp - op);
          return Zp.set(pp.subarray(op, gp)), Zp
        },
        oD = function(pp, op, gp) {
          var Zp = op / 8 | 0;
          pp[Zp] |= gp <<= 7 & op, pp[Zp + 1] |= gp >>> 8
        },
        gD = function(pp, op, gp) {
          var Zp = op / 8 | 0;
          pp[Zp] |= gp <<= 7 & op, pp[Zp + 1] |= gp >>> 8, pp[Zp + 2] |= gp >>> 16
        },
        ZD = function(pp, op) {
          for (var gp = [], Zp = 0; pp.length > Zp; ++Zp) pp[Zp] && gp.push({
            s: Zp,
            f: pp[Zp]
          });
          var Tp = gp.length,
            zp = gp.slice();
          if (!Tp) return [new XO(0), 0];
          if (1 == Tp) {
            var Op = new XO(gp[0].s + 1);
            return Op[gp[0].s] = 1, [Op, 1]
          }
          gp.sort((function(pp, op) {
            return pp.f - op.f
          })), gp.push({
            s: -1,
            f: 25001
          });
          var Dp = gp[0],
            ap = gp[1],
            Bp = 0,
            Ip = 1,
            lp = 2;
          for (gp[0] = {
              s: -1,
              f: Dp.f + ap.f,
              l: Dp,
              r: ap
            }; Ip != Tp - 1;) Dp = gp[gp[lp].f > gp[Bp].f ? Bp++ : lp++], ap = gp[Bp != Ip && gp[lp].f > gp[Bp].f ? Bp++ : lp++], gp[Ip++] = {
            s: -1,
            f: Dp.f + ap.f,
            l: Dp,
            r: ap
          };
          var bp = zp[0].s;
          for (Zp = 1; Tp > Zp; ++Zp) zp[Zp].s > bp && (bp = zp[Zp].s);
          var jp = new mO(bp + 1),
            qp = TD(gp[Ip - 1], jp, 0);
          if (qp > op) {
            Zp = 0;
            var Cp = 0,
              ip = qp - op,
              Up = 1 << ip;
            for (zp.sort((function(pp, op) {
                return jp[op.s] - jp[pp.s] || pp.f - op.f
              })); Tp > Zp; ++Zp) {
              var rp = zp[Zp].s;
              if (op >= jp[rp]) break;
              Cp += Up - (1 << qp - jp[rp]), jp[rp] = op
            }
            for (Cp >>>= ip; Cp > 0;) {
              var dp = zp[Zp].s;
              op > jp[dp] ? Cp -= 1 << op - jp[dp]++ - 1 : ++Zp
            }
            for (; Zp >= 0 && Cp; --Zp) {
              var Vp = zp[Zp].s;
              jp[Vp] == op && (--jp[Vp], ++Cp)
            }
            qp = op
          }
          return [new XO(jp), qp]
        },
        TD = function(pp, op, gp) {
          return -1 == pp.s ? Math.max(TD(pp.l, op, gp + 1), TD(pp.r, op, gp + 1)) : op[pp.s] = gp
        },
        zD = function(pp) {
          for (var op = pp.length; op && !pp[--op];);
          for (var gp = new mO(++op), Zp = 0, Tp = pp[0], zp = 1, Op = function(pp) {
              gp[Zp++] = pp
            }, Dp = 1; op >= Dp; ++Dp)
            if (pp[Dp] == Tp && Dp != op) ++zp;
            else {
              if (!Tp && zp > 2) {
                for (; zp > 138; zp -= 138) Op(32754);
                zp > 2 && (Op(zp > 10 ? zp - 11 << 5 | 28690 : zp - 3 << 5 | 12305), zp = 0)
              } else if (zp > 3) {
                for (Op(Tp), --zp; zp > 6; zp -= 6) Op(8304);
                zp > 2 && (Op(zp - 3 << 5 | 8208), zp = 0)
              }
              for (; zp--;) Op(Tp);
              zp = 1, Tp = pp[Dp]
            } return [gp.subarray(0, Zp), op]
        },
        OD = function(pp, op) {
          for (var gp = 0, Zp = 0; op.length > Zp; ++Zp) gp += pp[Zp] * op[Zp];
          return gp
        },
        DD = function(pp, op, gp) {
          var Zp = gp.length,
            Tp = NO(op + 2);
          pp[Tp] = 255 & Zp, pp[Tp + 1] = Zp >>> 8, pp[Tp + 2] = 255 ^ pp[Tp], pp[Tp + 3] = 255 ^ pp[Tp + 1];
          for (var zp = 0; Zp > zp; ++zp) pp[Tp + zp + 4] = gp[zp];
          return 8 * (Tp + 4 + Zp)
        },
        aD = function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
          oD(op, Ip++, gp), ++Tp[256];
          for (var lp = ZD(Tp, 15), bp = lp[0], jp = lp[1], qp = ZD(zp, 15), Cp = qp[0], ip = qp[1], Up = zD(bp), rp = Up[0], dp = Up[1], Vp = zD(Cp), vp = Vp[0], Sp = Vp[1], Rp = new mO(19), Fp = 0; rp.length > Fp; ++Fp) Rp[31 & rp[Fp]]++;
          for (Fp = 0; vp.length > Fp; ++Fp) Rp[31 & vp[Fp]]++;
          for (var Ap = ZD(Rp, 7), yp = Ap[0], sp = Ap[1], Jp = 19; Jp > 4 && !yp[wO[Jp - 1]]; --Jp);
          var Lp, kp, Mp, np, Xp = Bp + 5 << 3,
            mp = OD(Tp, tO) + OD(zp, eO) + Op,
            Wp = OD(Tp, bp) + OD(zp, Cp) + Op + 14 + 3 * Jp + OD(Rp, yp) + (2 * Rp[16] + 3 * Rp[17] + 7 * Rp[18]);
          if (mp >= Xp && Wp >= Xp) return DD(op, Ip, pp.subarray(ap, ap + Bp));
          if (oD(op, Ip, 1 + (mp > Wp)), Ip += 2, mp > Wp) {
            Lp = hO(bp, jp, 0), kp = bp, Mp = hO(Cp, ip, 0), np = Cp;
            var cp = hO(yp, sp, 0);
            for (oD(op, Ip, dp - 257), oD(op, Ip + 5, Sp - 1), oD(op, Ip + 10, Jp - 4), Ip += 14, Fp = 0; Jp > Fp; ++Fp) oD(op, Ip + 3 * Fp, yp[wO[Fp]]);
            Ip += 3 * Jp;
            for (var Gp = [rp, vp], wp = 0; 2 > wp; ++wp) {
              var Pp = Gp[wp];
              for (Fp = 0; Pp.length > Fp; ++Fp) oD(op, Ip, cp[Hp = 31 & Pp[Fp]]), Ip += yp[Hp], Hp > 15 && (oD(op, Ip, Pp[Fp] >>> 5 & 127), Ip += Pp[Fp] >>> 12)
            }
          } else Lp = fO, kp = tO, Mp = KO, np = eO;
          for (Fp = 0; Dp > Fp; ++Fp)
            if (Zp[Fp] > 255) {
              var Hp;
              gD(op, Ip, Lp[257 + (Hp = Zp[Fp] >>> 18 & 31)]), Ip += kp[Hp + 257], Hp > 7 && (oD(op, Ip, Zp[Fp] >>> 23 & 31), Ip += cO[Hp]);
              var Yp = 31 & Zp[Fp];
              gD(op, Ip, Mp[Yp]), Ip += np[Yp], Yp > 3 && (gD(op, Ip, Zp[Fp] >>> 5 & 8191), Ip += GO[Yp])
            } else gD(op, Ip, Lp[Zp[Fp]]), Ip += kp[Zp[Fp]];
          return gD(op, Ip, Lp[256]), Ip + kp[256]
        },
        BD = new WO([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        ID = (new XO(0), function() {
          for (var pp = new WO(256), op = 0; 256 > op; ++op) {
            for (var gp = op, Zp = 9; --Zp;) gp = (1 & gp && 3988292384) ^ gp >>> 1;
            pp[op] = gp
          }
          return pp
        }()),
        lD = function(pp, op, gp) {
          for (; gp; ++op) pp[op] = gp, gp >>>= 8
        };

      function bD(pp, op) {
        var gp = "";
        if (!op && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(pp);
        for (var Zp = 0; pp.length > Zp;) {
          var Tp = pp[Zp++];
          128 > Tp || op ? gp += String.fromCharCode(Tp) : 224 > Tp ? gp += String.fromCharCode((31 & Tp) << 6 | 63 & pp[Zp++]) : 240 > Tp ? gp += String.fromCharCode((15 & Tp) << 12 | (63 & pp[Zp++]) << 6 | 63 & pp[Zp++]) : (Tp = ((15 & Tp) << 18 | (63 & pp[Zp++]) << 12 | (63 & pp[Zp++]) << 6 | 63 & pp[Zp++]) - 65536, gp += String.fromCharCode(55296 | Tp >> 10, 56320 | 1023 & Tp))
        }
        return gp
      }
      var jD = class {
        constructor(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var gp, Zp, Tp, zp;
          this._rrweb = pp, this.it = op, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const pp = Date.now(),
              op = pp - this.ot;
            op > 0 ? (this.ct = Math.min(this.dt, this.ct + op / 1e3 * this.ht), this.ot = pp) : this.ot = pp
          }, this.ft = pp => {
            if (!this.rt[pp]) {
              var op, gp;
              this.rt[pp] = !0;
              const Zp = this.vt(pp);
              null === (op = (gp = this.it).onBlockedNode) || void 0 === op || op.call(gp, pp, Zp)
            }
          }, this.yt = pp => {
            const op = this.vt(pp);
            if ("svg" !== (null == op ? void 0 : op.nodeName) && op instanceof Element) {
              const pp = op.closest("svg");
              if (pp) return [this._rrweb.mirror.getId(pp), pp]
            }
            return [pp, op]
          }, this.vt = pp => this._rrweb.mirror.iG(pp), this.bt = pp => {
            var op, gp, Zp, Tp, zp, Op, Dp, ap;
            return (null !== (op = null === (gp = pp.removes) || void 0 === gp ? void 0 : gp.length) && void 0 !== op ? op : 0) + (null !== (Zp = null === (Tp = pp.attributes) || void 0 === Tp ? void 0 : Tp.length) && void 0 !== Zp ? Zp : 0) + (null !== (zp = null === (Op = pp.texts) || void 0 === Op ? void 0 : Op.length) && void 0 !== zp ? zp : 0) + (null !== (Dp = null === (ap = pp.adds) || void 0 === ap ? void 0 : ap.length) && void 0 !== Dp ? Dp : 0)
          }, this.throttleMutations = pp => {
            if (3 !== pp.type || 0 !== pp.data.source) return pp;
            const op = pp.data,
              gp = this.bt(op);
            if (op.attributes) {
              const pp = op.attributes.length;
              op.attributes = op.attributes.filter((pp => {
                const [op] = this.yt(pp.id);
                return !this.wt.consumeRateLimit(op) && pp
              }));
              const gp = pp - op.attributes.length;
              var Zp, Tp;
              gp > 0 && (null === (Zp = (Tp = this.it).onDroppedAttributeMutations) || void 0 === Zp || Zp.call(Tp, gp))
            }
            const zp = this.bt(op);
            if (0 === zp && gp !== zp) return;
            if (this.kt) return pp;
            this.ut();
            const Op = MO(pp);
            var Dp, ap;
            return Op > this.ct ? (null === (Dp = (ap = this.it).onDroppedOversizedMutation) || void 0 === Dp || Dp.call(ap, Op), void this._t()) : (this.ct -= Op, pp)
          }, this._t = () => {
            if (this.St) return;
            const pp = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var pp, op;
              this.St = void 0, this.st = Date.now(), null === (pp = (op = this.it).requestFullSnapshot) || void 0 === pp || pp.call(op)
            }), pp)
          }, this.wt = new ST({
            bucketSize: null !== (gp = this.it.bucketSize) && void 0 !== gp ? gp : 100,
            refillRate: null !== (Zp = this.it.refillRate) && void 0 !== Zp ? Zp : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: XT
          }), this.dt = null !== (Tp = this.it.bytesBucketSize) && void 0 !== Tp ? Tp : 0, this.ht = null !== (zp = this.it.bytesRefillRate) && void 0 !== zp ? zp : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Op = this.it.resyncIntervalMs;
          this.xt = rT(Op) && Number.isFinite(Op) && Op > 0 ? Op : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(pp) {
        return 0 > pp ? Math.ceil(pp) : Math.floor(pp)
      }), Number.isInteger || (Number.isInteger = function(pp) {
        return rT(pp) && isFinite(pp) && Math.floor(pp) === pp
      }), gT && !qT(gT.crypto) && crypto;
      let qD = null;
      const CD = {
        At() {
          if (!iT(qD)) return qD;
          if (qD = !0, qT(gT)) qD = !1;
          else try {
            const pp = "__support__";
            CD.$t(pp, "xyz"), '"xyz"' !== CD.Ot(pp) && (qD = !1), CD.Pt(pp)
          } catch (pp) {
            qD = !1
          }
          return qD
        },
        Lt(pp) {
          XT.error("sessionStorage error: ", pp)
        },
        Ot(pp) {
          try {
            return null == gT ? void 0 : gT.sessionStorage.getItem(pp)
          } catch (pp) {
            CD.Lt(pp)
          }
          return null
        },
        Dt(pp) {
          try {
            return JSON.parse(CD.Ot(pp)) || null
          } catch (pp) {}
          return null
        },
        $t(pp, op) {
          try {
            return null == gT || gT.sessionStorage.setItem(pp, JSON.stringify(op)), !0
          } catch (pp) {
            CD.Lt(pp)
          }
          return !1
        },
        Pt(pp) {
          try {
            null == gT || gT.sessionStorage.removeItem(pp)
          } catch (pp) {
            CD.Lt(pp)
          }
        }
      };
      MT.DEBUG = !1, MT.LIB_VERSION = "1.438.7", MT.LIB_NAME = "web";
      var iD = MT,
        UD = class {
          constructor(pp) {
            if (!pp.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = pp.get_property.bind(pp), this.Nt = pp.persistence.set_property.bind(pp.persistence)
          }
          trackSize(pp, op) {
            this.Nt(tz, {
              sessionId: pp,
              size: this.currentTrackedSize(pp) + op
            })
          }
          currentTrackedSize(pp) {
            const op = this.Ft(tz);
            return jT(gp = op) && CT(gp.sessionId) && rT(gp.size) && op.sessionId === pp ? op.size : 0;
            var gp
          }
        };

      function rD(pp, op) {
        return function(pp) {
          let op = 0;
          for (let gp = 0; pp.length > gp; gp++) op = (op << 5) - op + pp.charCodeAt(gp), op |= 0;
          return Math.abs(op)
        }(pp) % 100 < vT(100 * op, 0, 100, XT)
      }
      const dD = (pp, op) => {
          if (!(pp => {
              try {
                new RegExp(pp)
              } catch (pp) {
                return !1
              }
              return !0
            })(op)) return !1;
          try {
            return new RegExp(op).test(pp)
          } catch (pp) {
            return !1
          }
        },
        VD = pp => pp.toLowerCase(),
        vD = {
          exact: (pp, op) => op.some((op => pp.some((pp => op === pp)))),
          is_not: (pp, op) => op.every((op => pp.every((pp => op !== pp)))),
          regex: (pp, op) => op.some((op => pp.some((pp => dD(op, pp))))),
          not_regex: (pp, op) => op.every((op => pp.every((pp => !dD(op, pp))))),
          icontains: (pp, op) => op.map(VD).some((op => pp.map(VD).some((pp => op.includes(pp))))),
          not_icontains: (pp, op) => op.map(VD).every((op => pp.map(VD).every((pp => !op.includes(pp))))),
          gt: (pp, op) => op.some((op => {
            const gp = parseFloat(op);
            return !isNaN(gp) && pp.some((pp => gp > parseFloat(pp)))
          })),
          lt: (pp, op) => op.some((op => {
            const gp = parseFloat(op);
            return !isNaN(gp) && pp.some((pp => gp < parseFloat(pp)))
          }))
        },
        SD = new Set(["is_not", "not_icontains", "not_regex"]);

      function RD(pp, op, gp) {
        return !pp || 0 === pp.length || pp.every((pp => {
          const Zp = "person" === pp.type ? gp : op,
            Tp = null == Zp ? void 0 : Zp[pp.key],
            zp = pp.operator || "exact";
          if (qT(Tp) || iT(Tp)) return SD.has(zp);
          const Op = vD[zp];
          return !!Op && !qT(pp.value) && !iT(pp.value) && Op(lT(pp.value) ? pp.value.map(String) : [String(pp.value)], lT(Tp) ? Tp.map(String) : [String(Tp)])
        }))
      }
      const FD = mT("[SessionRecording]");

      function AD(pp, op) {
        return op ? pp : "!" + pp
      }

      function yD(pp, op) {
        return pp === op || pp !== "!" + op && null
      }
      var sD = class {
          constructor(pp, op, gp, Zp, Tp, zp, Op) {
            this._instance = pp, this.Y = op, this.tt = gp, this.et = Zp, this.qt = Tp, this.jt = zp, this.Bt = Op, this.zt = null, this.Ht = JO
          }
          onRemoteConfig(pp) {
            this.zt = rT(pp.sampleRate) ? pp.sampleRate : null, "any" === pp.triggerMatchType ? (this.Ut = new dO([this.tt, this.Y]), this.Ht = sO) : (this.Ut = new VO([this.tt, this.Y]), this.Ht = JO), this._instance.register_for_session({
              [pO]: pp.triggerMatchType
            }), this.Y.onConfig(pp), this.tt.onConfig(pp), this.et.onConfig(pp, ((pp, op) => {
              this.qt("linked_flag_matched", {
                flag: pp,
                variant: op
              }), this.Bt()
            }))
          }
          getStatus(pp) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: pp.isSampled,
              rrwebError: pp.rrwebError,
              urlTriggerMatching: pp.urlTriggerMatching,
              eventTriggerMatching: pp.eventTriggerMatching,
              linkedFlagMatching: pp.linkedFlagMatching,
              sessionId: pp.sessionId
            })
          }
          getMinimumDuration(pp) {
            const op = this._instance.get_property("$session_recording_remote_config"),
              gp = null == op ? void 0 : op.minimumDurationMilliseconds;
            return rT(gp) ? gp : null
          }
          checkUrlTriggers(pp, op, gp, Zp) {
            this.Y.checkUrlTriggerConditions(op, gp, Zp, pp)
          }
          setupEventTriggerListeners(pp, op, gp) {
            if (0 !== this.tt.K.length && UT(this.Wt)) return this.Wt = pp((pp => {
              try {
                this.tt.checkEventTriggerConditions(pp.event, gp, op)
              } catch (pp) {
                FD.error("Could not activate event trigger", pp)
              }
            })), this.Wt
          }
          makeSamplingDecisions(pp) {
            var op;
            const gp = this.zt;
            var Zp, Tp;
            if (!rT(gp)) return null === (Zp = this._instance.persistence) || void 0 === Zp || Zp.unregister("$session_is_sampled"), void(null === (Tp = this._instance.persistence) || void 0 === Tp || Tp.unregister("$replay_sample_rate"));
            const zp = this._instance.get_property(Yz),
              Op = this._instance.get_property("$replay_sample_rate"),
              Dp = yD(zp, pp),
              ap = rT(Op) && Op !== gp,
              Bp = qT(Op) && zp === pp,
              Ip = ap || Bp || !dT(Dp),
              lp = Ip ? rD(pp, gp) : Dp;
            Ip && (lp ? this.qt("sampled") : FD.warn(`Sample rate (${gp}) has determined that this sessionId (${pp}) will not be sent to the server.`)), null === (op = this._instance.persistence) || void 0 === op || op.register({
              $session_is_sampled: AD(pp, lp),
              $replay_sample_rate: iT(Op) && zp === pp ? null : gp
            })
          }
          ensureSamplingDecision(pp) {
            if (!rT(this.zt)) return;
            const op = this._instance.get_property(Yz);
            dT(yD(op, pp)) || this.makeSamplingDecisions(pp)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var pp, op, gp, Zp, Tp;
            null === (pp = this._instance.persistence) || void 0 === pp || pp.unregister("$session_recording_event_trigger_activated_session"), null === (op = this._instance.persistence) || void 0 === op || op.unregister("$session_recording_url_trigger_activated_session"), null === (gp = this._instance.persistence) || void 0 === gp || gp.unregister("$session_is_sampled"), null === (Zp = this._instance.persistence) || void 0 === Zp || Zp.unregister("$replay_sample_rate"), null === (Tp = this._instance.persistence) || void 0 === Tp || Tp.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(pp) {}
          hasPendingTriggers(pp) {
            var op;
            return (null === (op = this.Ut) || void 0 === op ? void 0 : op.triggerStatus(pp)) === jO
          }
          getPendingTriggerConditions(pp) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(pp)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(pp)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((pp => {
              let {
                status: op
              } = pp;
              return op === jO
            })).map((pp => {
              let {
                label: op
              } = pp;
              return op
            }))
          }
          stop() {
            var pp;
            null === (pp = this.Wt) || void 0 === pp || pp.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        JD = class {
          constructor(pp, op, gp, Zp, Tp) {
            this._instance = pp, this.Y = op, this.qt = gp, this.Vt = Zp, this.Bt = Tp, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(pp) {
            pp.triggerGroups && 0 !== pp.triggerGroups.length ? (this.Jt(pp.triggerGroups), this._instance.register_for_session({
              [pO]: "v2_trigger_groups",
              [oO]: pp.triggerGroups.length
            }), this.Y.onConfig(pp)) : FD.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(pp) {
            return function(pp) {
              if (pp.rrwebError) return lO;
              if (!pp.receivedFlags) return BO;
              if (!pp.isRecordingEnabled) return OO;
              if (pp.urlTriggerMatching.urlBlocked) return IO;
              const op = pp.triggerGroupMatchers,
                gp = pp.triggerGroupSamplingResults;
              if (0 === op.length) return OO;
              let Zp = !1,
                Tp = !1;
              for (const zp of op) {
                const op = zp.triggerStatus(pp.sessionId);
                if ("trigger_activated" === op) {
                  const pp = zp.group.id,
                    op = gp.get(pp);
                  qT(op) ? XT.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: pp
                  }) : !0 === op && (Tp = !0)
                } else "trigger_pending" === op && (Zp = !0)
              }
              return Tp ? DO : Zp ? BO : OO
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: pp.isSampled,
              rrwebError: pp.rrwebError,
              urlTriggerMatching: pp.urlTriggerMatching,
              eventTriggerMatching: pp.eventTriggerMatching,
              linkedFlagMatching: pp.linkedFlagMatching,
              sessionId: pp.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(pp.sessionId)
            })
          }
          getMinimumDuration(pp) {
            let op = null;
            for (const gp of this.Gt)
              if ("trigger_activated" === gp.triggerStatus(pp)) {
                const pp = gp.group.minDurationMs;
                rT(pp) && (iT(op) || op > pp) && (op = pp)
              } return op
          }
          checkUrlTriggers(pp, op, gp, Zp) {
            this.Y.checkUrlBlocklist(op, gp);
            for (const Tp of this.Gt) Tp.checkUrlTriggerConditions(op, gp, (op => {
              this.Kt(Tp, void 0) && (Tp.activateTrigger(op, pp), this.updateActiveTriggers(pp), this.Bt(op))
            }), pp)
          }
          setupEventTriggerListeners(pp, op, gp) {
            return this.Wt = pp((pp => {
              var gp;
              if (this.Zt) return FD.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (gp = this.Wt) || void 0 === gp || gp.call(this), void(this.Wt = void 0);
              try {
                for (const gp of this.Gt) gp.checkEventTriggerConditions(pp.event, (Zp => {
                  if (!this.Kt(gp, pp.properties)) return;
                  const Tp = (gp.group.conditions.events || []).filter((op => op.name === pp.event)),
                    zp = this._instance.get_property(QT);
                  Tp.some((op => !op.properties || 0 === op.properties.length || RD(op.properties, pp.properties, zp))) && (gp.activateTrigger(Zp, op), this.updateActiveTriggers(op), this.Bt(Zp))
                }), op)
              } catch (pp) {
                FD.error("Could not activate event trigger for trigger groups", pp)
              }
            })), this.Wt
          }
          makeSamplingDecisions(pp) {
            for (const gp of this.Gt) {
              var op;
              const Zp = gp.group,
                Tp = Zp.id,
                zp = Zp.sampleRate,
                Op = "$posthog_sr_group_sampling_" + Tp,
                Dp = this._instance.get_property(Op);
              let ap = null,
                Bp = !1,
                Ip = !1,
                lp = !1;
              if (jT(Dp)) {
                const op = Dp.sessionId,
                  gp = Dp.sampleRate,
                  Zp = Dp.sampled;
                Bp = "string" == typeof op && op !== pp, Ip = rT(gp) && gp !== zp, ap = op === pp && rT(gp) && gp === zp && dT(Zp) ? Zp : null
              } else ap = Dp === pp || null, Bp = "string" == typeof Dp && Dp !== pp, lp = Dp === pp;
              const bp = Bp || Ip || lp || !dT(ap),
                jp = bp ? rD(pp + Tp, zp) : ap;
              bp && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Tp,
                group_name: Zp.name,
                sampleRate: zp,
                isSampled: jp
              }), this.Qt.set(Tp, jp), null === (op = this._instance.persistence) || void 0 === op || op.register({
                [Op]: {
                  sessionId: pp,
                  sampleRate: zp,
                  sampled: jp
                }
              })
            }
            this.updateActiveTriggers(pp)
          }
          ensureSamplingDecision(pp) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var pp, op, gp;
            null === (pp = this._instance.persistence) || void 0 === pp || pp.unregister("$session_is_sampled"), null === (op = this._instance.persistence) || void 0 === op || op.unregister("$replay_sample_rate"), null === (gp = this._instance.persistence) || void 0 === gp || gp.unregister("$session_past_minimum_duration");
            for (const Op of this.Gt) {
              var Zp, Tp, zp;
              const pp = Op.group.id;
              null === (Zp = this._instance.persistence) || void 0 === Zp || Zp.unregister("$posthog_sr_group_event_trigger_" + pp), null === (Tp = this._instance.persistence) || void 0 === Tp || Tp.unregister("$posthog_sr_group_url_trigger_" + pp), null === (zp = this._instance.persistence) || void 0 === zp || zp.unregister("$posthog_sr_group_sampling_" + pp)
            }
          }
          updateActiveTriggers(pp) {
            const op = [];
            for (const gp of this.Gt) {
              const Zp = gp.group,
                Tp = Zp.id,
                zp = "trigger_activated" === gp.triggerStatus(pp),
                Op = !0 === this.Qt.get(Tp);
              zp && op.push({
                id: Tp,
                name: Zp.name,
                matched: !0,
                sampled: Op
              })
            }
            this._instance.register_for_session({
              [Kz]: op
            })
          }
          hasPendingTriggers(pp) {
            for (const op of this.Gt)
              if ("trigger_pending" === op.triggerStatus(pp)) return !0;
            return !1
          }
          getPendingTriggerConditions(pp) {
            return this.Gt.flatMap((op => "trigger_pending" !== op.triggerStatusNoSideEffects(pp) ? [] : op.getPendingTriggerConditions(pp).map((pp => `trigger group "${op.group.name}": ${pp}`))))
          }
          stop() {
            var pp;
            null === (pp = this.Wt) || void 0 === pp || pp.call(this), this.Wt = void 0, this.Gt.forEach((pp => pp.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(pp, op) {
            const gp = pp.group.conditions.properties;
            return !gp || 0 === gp.length || RD(gp, op, this._instance.get_property(QT))
          }
          Jt(pp) {
            this.Gt.forEach((pp => pp.stop())), this.Gt = [], this.Qt.clear();
            for (const op of pp) {
              const pp = new yO(this._instance, op, ((pp, gp) => {
                this.qt("linked_flag_matched", {
                  flag: pp,
                  variant: gp,
                  group_id: op.id,
                  group_name: op.name
                }), this.Bt()
              }));
              this.Gt.push(pp)
            }
          }
        };
      const LD = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        kD = 1e5,
        MD = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        nD = [],
        XD = () => !1,
        mD = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        WD = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        cD = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        GD = "Accommodation AdministrativeArea Country Place State".split(" "),
        wD = {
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
            potentialAction: WD,
            publisher: cD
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
            item: nD
          },
          Offer: {
            seller: cD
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
            manufacturer: cD,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: cD,
            areaServed: GD,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: nD
          }
        },
        PD = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), wD.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), wD.Event],
          [cD, wD.Organization],
          [GD, wD.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), wD.Product]
        ];

      function HD(pp, op) {
        return BT.call(pp, op) ? pp[op] : void 0
      }

      function uD(pp) {
        const op = typeof pp;
        return iT(pp) || "string" === op || "number" === op || "boolean" === op
      }

      function YD(pp, op) {
        return op && function(pp) {
          return CT(pp) && /^(https?:\/\/|\/|\.\.?\/)/i.test(pp.trim())
        }(pp) ? op(pp.trim()) || void 0 : pp
      }

      function xD(pp, op) {
        return lT(pp) && pp.every(uD) ? pp.map((pp => YD(pp, op))).filter((pp => !qT(pp))) : uD(pp) ? YD(pp, op) : void 0
      }

      function QD(pp, op) {
        if ("string" != typeof pp) return;
        const gp = pp.trim(),
          Zp = gp.indexOf("#"),
          Tp = 0 > Zp ? gp : gp.slice(Zp + 1);
        if (Tp && !(0 > Zp && (/^[a-z][a-z\d+.-]*:/i.test(gp) || gp.includes("/") || gp.includes("?")))) try {
          return op(Tp) ? Tp : void 0
        } catch (pp) {
          return
        }
      }

      function ED(pp) {
        if (BT.call(wD, pp)) return wD[pp];
        for (const [op, gp] of PD)
          if (op.includes(pp)) return gp
      }

      function hD(pp, op, gp) {
        Object.defineProperty(pp, op, {
          configurable: !0,
          enumerable: !0,
          value: gp,
          writable: !0
        })
      }

      function tD(pp, op, gp, Zp) {
        if (lT(pp)) {
          const Tp = pp.map((pp => tD(pp, op, gp, Zp))).filter((pp => !qT(pp)));
          return Tp.length ? Tp : void 0
        }
        return eD(pp, op, gp, Zp) || void 0
      }

      function eD(pp, op, gp, Zp) {
        if (!jT(pp) || ! function(pp) {
            return pp.remainingNodes ? (pp.remainingNodes--, !0) : (pp.exceeded = !0, !1)
          }(gp)) return null;
        const Tp = HD(pp, "@type"),
          zp = function(pp) {
            const op = new Set,
              gp = "string" == typeof pp ? [pp] : lT(pp) ? pp : [],
              Zp = [];
            for (const Tp of gp) {
              if ("string" != typeof Tp) continue;
              const pp = Tp.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= pp.length && MD.test(pp) && !op.has(pp) && (op.add(pp), Zp.push(pp), 20 === Zp.length)) break
            }
            return Zp
          }(Tp),
          Op = zp.filter((pp => !!ED(pp) && (!Zp || !Zp.length || Zp.includes(pp)))),
          Dp = {};
        for (const Bp of mD) {
          const Zp = "@type" === Bp ? zp.length ? "string" == typeof Tp ? zp[0] : zp : void 0 : "@id" === Bp ? QD(HD(pp, Bp), op) : xD(HD(pp, Bp), gp.maskUrl);
          qT(Zp) || hD(Dp, Bp, Zp)
        }
        for (const Bp of Op) {
          const Zp = ED(Bp);
          for (const Tp of Object.keys(Zp)) {
            const zp = HD(pp, Tp),
              Op = Zp[Tp];
            if (!0 === Op) {
              const pp = xD(zp, gp.maskUrl);
              qT(pp) || hD(Dp, Tp, pp)
            } else {
              const pp = tD(zp, op, gp, Op);
              qT(pp) || hD(Dp, Tp, pp)
            }
          }
        }
        const ap = tD(HD(pp, "@graph"), op, gp);
        return qT(ap) || hD(Dp, "@graph", ap), Object.keys(Dp).length ? Dp : null
      }

      function fD(pp, op, gp) {
        if (!jT(pp)) return null;
        const Tp = HD(pp, "@context");
        if ("string" != typeof Tp || !/^https?:\/\/schema\.org\/?$/.test(Tp)) return null;
        const zp = eD(pp, op, gp);
        return zp ? Zp({
          "@context": "https://schema.org"
        }, zp) : null
      }

      function KD(pp) {
        var op;
        return "SCRIPT" === pp.nodeName && "application/ld+json" === (null === (op = pp.getAttribute("type")) || void 0 === op ? void 0 : op.trim().toLowerCase())
      }

      function ND(pp, op, gp) {
        if ("string" == typeof op ? pp.classList.contains(op) : op && Array.from(pp.classList).some((pp => (op.lastIndex = 0, op.test(pp))))) return !0;
        try {
          return !!gp && pp.matches(gp)
        } catch (pp) {
          return !1
        }
      }

      function pa(pp, op, gp) {
        for (let Zp = pp; Zp;) {
          if (ND(Zp, op, gp)) return !0;
          const pp = Zp.parentNode;
          Zp = Zp.parentElement || (pp && pp.nodeType === pp.DOCUMENT_FRAGMENT_NODE ? pp.host : null)
        }
        return !1
      }

      function oa(pp) {
        return KD(pp) ? [pp] : pp.nodeType !== pp.ELEMENT_NODE ? [] : Array.from(pp.querySelectorAll("script")).filter(KD)
      }

      function ga(pp) {
        return jT(pp) ? pp.network_timing : pp
      }
      const Za = mT("[SessionRecording]"),
        Ta = [1, 2, 3, 4, 5, 6, 7, 12],
        za = pp => ({
          rrwebMethod: pp,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Oa() {
        var pp;
        return null == DT || null === (pp = DT.__PosthogExtensions__) || void 0 === pp ? void 0 : pp.rrweb
      }

      function Da() {
        var pp;
        return null === (pp = Oa()) || void 0 === pp ? void 0 : pp.record
      }

      function aa(pp) {
        try {
          return JSON.stringify(pp)
        } catch (op) {
          if (op instanceof RangeError) throw op;
          return JSON.stringify(pp, LO())
        }
      }

      function Ba(pp) {
        return bD(function(pp, op) {
          void 0 === op && (op = {});
          var gp = function() {
              var pp = 4294967295;
              return {
                p(op) {
                  for (var gp = pp, Zp = 0; op.length > Zp; ++Zp) gp = ID[255 & gp ^ op[Zp]] ^ gp >>> 8;
                  pp = gp
                },
                d: () => 4294967295 ^ pp
              }
            }(),
            Zp = pp.length;
          gp.p(pp);
          var Tp, zp, Op, Dp, ap = (Dp = 10 + ((Tp = op).filename && Tp.filename.length + 1 || 0), function(pp, op, gp, Zp, Tp, zp) {
              var Op = pp.length,
                Dp = new XO(Zp + Op + 5 * (1 + Math.floor(Op / 7e3)) + 8),
                ap = Dp.subarray(Zp, Dp.length - 8),
                Bp = 0;
              if (!op || 8 > Op)
                for (var Ip = 0; Op >= Ip; Ip += 65535) {
                  var lp = Ip + 65535;
                  Op > lp ? Bp = DD(ap, Bp, pp.subarray(Ip, lp)) : (ap[Ip] = zp, Bp = DD(ap, Bp, pp.subarray(Ip, Op)))
                } else {
                  for (var bp = BD[op - 1], jp = bp >>> 13, qp = 8191 & bp, Cp = (1 << gp) - 1, ip = new mO(32768), Up = new mO(Cp + 1), rp = Math.ceil(gp / 3), dp = 2 * rp, Vp = function(op) {
                      return (pp[op] ^ pp[op + 1] << rp ^ pp[op + 2] << dp) & Cp
                    }, vp = new WO(25e3), Sp = new mO(288), Rp = new mO(32), Fp = 0, Ap = 0, yp = (Ip = 0, 0), sp = 0, Jp = 0; Op > Ip; ++Ip) {
                    var Lp = Vp(Ip),
                      kp = 32767 & Ip,
                      Mp = Up[Lp];
                    if (ip[kp] = Mp, Up[Lp] = kp, Ip >= sp) {
                      var np = Op - Ip;
                      if ((Fp > 7e3 || yp > 24576) && np > 423) {
                        Bp = aD(pp, ap, 0, vp, Sp, Rp, Ap, yp, Jp, Ip - Jp, Bp), yp = Fp = Ap = 0, Jp = Ip;
                        for (var Xp = 0; 286 > Xp; ++Xp) Sp[Xp] = 0;
                        for (Xp = 0; 30 > Xp; ++Xp) Rp[Xp] = 0
                      }
                      var mp = 2,
                        Wp = 0,
                        cp = qp,
                        Gp = kp - Mp & 32767;
                      if (np > 2 && Lp == Vp(Ip - Gp))
                        for (var wp = Math.min(jp, np) - 1, Pp = Math.min(32767, Ip), Hp = Math.min(258, np); Pp >= Gp && --cp && kp != Mp;) {
                          if (pp[Ip + mp] == pp[Ip + mp - Gp]) {
                            for (var Yp = 0; Hp > Yp && pp[Ip + Yp] == pp[Ip + Yp - Gp]; ++Yp);
                            if (Yp > mp) {
                              if (mp = Yp, Wp = Gp, Yp > wp) break;
                              var xp = Math.min(Gp, Yp - 2),
                                Qp = 0;
                              for (Xp = 0; xp > Xp; ++Xp) {
                                var Ep = Ip - Gp + Xp + 32768 & 32767,
                                  hp = Ep - ip[Ep] + 32768 & 32767;
                                hp > Qp && (Qp = hp, Mp = Ep)
                              }
                            }
                          }
                          Gp += (kp = Mp) - (Mp = ip[kp]) + 32768 & 32767
                        }
                      if (Wp) {
                        vp[yp++] = 268435456 | uO[mp] << 18 | YO[Wp];
                        var tp = 31 & uO[mp],
                          ep = 31 & YO[Wp];
                        Ap += cO[tp] + GO[ep], ++Sp[257 + tp], ++Rp[ep], sp = Ip + mp, ++Fp
                      } else vp[yp++] = pp[Ip], ++Sp[pp[Ip]]
                    }
                  }
                  Bp = aD(pp, ap, zp, vp, Sp, Rp, Ap, yp, Jp, Ip - Jp, Bp)
                }
              return pD(Dp, 0, Zp + NO(Bp) + 8)
            }(zp = pp, null == (Op = op).level ? 6 : Op.level, null == Op.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(zp.length)))) : 12 + Op.mem, Dp, 0, !0)),
            Bp = ap.length;
          return function(pp, op) {
            var gp = op.filename;
            if (pp[0] = 31, pp[1] = 139, pp[2] = 8, pp[8] = 2 > op.level ? 4 : 9 == op.level ? 2 : 0, pp[9] = 3, 0 != op.mtime && lD(pp, 4, Math.floor(new Date(op.mtime || Date.now()) / 1e3)), gp) {
              pp[3] = 8;
              for (var Zp = 0; gp.length >= Zp; ++Zp) pp[Zp + 10] = gp.charCodeAt(Zp)
            }
          }(ap, op), lD(ap, Bp - 8, gp.d()), lD(ap, Bp - 4, Zp), ap
        }(function(pp) {
          var op = pp.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(pp);
          for (var gp = new XO(pp.length + (pp.length >>> 1)), Zp = 0, Tp = function(pp) {
              gp[Zp++] = pp
            }, zp = 0; op > zp; ++zp) {
            if (Zp + 5 > gp.length) {
              var Op = new XO(Zp + 8 + (op - zp << 1));
              Op.set(gp), gp = Op
            }
            var Dp = pp.charCodeAt(zp);
            128 > Dp ? Tp(Dp) : 2048 > Dp ? (Tp(192 | Dp >>> 6), Tp(128 | 63 & Dp)) : Dp > 55295 && 57344 > Dp ? (Tp(240 | (Dp = 65536 + (1047552 & Dp) | 1023 & pp.charCodeAt(++zp)) >>> 18), Tp(128 | Dp >>> 12 & 63), Tp(128 | Dp >>> 6 & 63), Tp(128 | 63 & Dp)) : (Tp(224 | Dp >>> 12), Tp(128 | Dp >>> 6 & 63), Tp(128 | 63 & Dp))
          }
          return pD(gp, 0, Zp)
        }(aa(pp))), !0)
      }

      function Ia(pp) {
        return la.apply(this, arguments)
      }

      function la() {
        return la = zp((function*(pp) {
          const op = yield function(pp) {
            return LT.apply(this, arguments)
          }(aa(pp), iD.DEBUG, {
            rethrow: !0
          });
          return bD(new Uint8Array(yield op.arrayBuffer()), !0)
        })), la.apply(this, arguments)
      }
      let ba, ja;
      const qa = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Ca = !1;

      function ia(pp) {
        var op;
        return lT(pp) && 0 === pp.length ? (ba = null !== (op = ba) && void 0 !== op ? op : Ba([]), ba) : Ba(pp)
      }

      function Ua(pp) {
        return ra.apply(this, arguments)
      }

      function ra() {
        return (ra = zp((function*(pp) {
          var op;
          return lT(pp) && 0 === pp.length ? ba || (ja = null !== (op = ja) && void 0 !== op ? op : Ia([]).then((pp => (ba = pp, pp))).catch((pp => {
            throw ba = void 0, ja = void 0, pp
          })), ja) : Ia(pp)
        }))).apply(this, arguments)
      }

      function da(pp) {
        return qa && !Ca && function(pp) {
          return 2 === pp.type || 3 === pp.type && (0 === pp.data.source || 8 === pp.data.source)
        }(pp)
      }

      function Va(pp) {
        return {
          event: pp,
          size: MO(pp)
        }
      }

      function va(pp, op) {
        return Zp(Zp({}, pp), {}, {
          data: op,
          cv: "2024-10"
        })
      }

      function Sa(pp, op) {
        return Zp(Zp({}, pp), {}, {
          cv: "2024-10",
          data: Zp(Zp({}, pp.data), op)
        })
      }

      function Ra(pp) {
        try {
          if (2 === pp.type) return Va(va(pp, Ba(pp.data)));
          if (3 === pp.type && 0 === pp.data.source) return Va(Sa(pp, {
            texts: ia(pp.data.texts),
            attributes: ia(pp.data.attributes),
            removes: ia(pp.data.removes),
            adds: ia(pp.data.adds)
          }));
          if (3 === pp.type && 8 === pp.data.source) return Va(Sa(pp, {
            adds: pp.data.adds ? Ba(pp.data.adds) : void 0,
            removes: pp.data.removes ? Ba(pp.data.removes) : void 0
          }))
        } catch (pp) {
          Za.warn("could not compress event - will use uncompressed event", pp)
        }
        return {
          event: pp,
          size: kO(pp)
        }
      }

      function Fa() {
        return (Fa = zp((function*(pp) {
          try {
            if (2 === pp.type) return Va(va(pp, yield Ia(pp.data)));
            if (3 === pp.type && 0 === pp.data.source) {
              const [op, gp, Zp, Tp] = yield Promise.all([Ua(pp.data.texts), Ua(pp.data.attributes), Ua(pp.data.removes), Ua(pp.data.adds)]);
              return Va(Sa(pp, {
                texts: op,
                attributes: gp,
                removes: Zp,
                adds: Tp
              }))
            }
            if (3 === pp.type && 8 === pp.data.source) {
              const [op, gp] = yield Promise.all([pp.data.adds ? Ia(pp.data.adds) : void 0, pp.data.removes ? Ia(pp.data.removes) : void 0]);
              return Va(Sa(pp, {
                adds: op,
                removes: gp
              }))
            }
          } catch (op) {
            return (pp => {
              if (!pp || "object" != typeof pp) return !1;
              const op = "name" in pp ? String(pp.name) : "";
              return (pp => !(!pp || "object" != typeof pp) && "NotReadableError" === ("name" in pp ? String(pp.name) : ""))(pp) || op === FT
            })(op) && (Ca = !0), Za.warn("could not compress event asynchronously - trying synchronous compression", op), Ra(pp)
          }
          return {
            event: pp,
            size: kO(pp)
          }
        }))).apply(this, arguments)
      }

      function Aa(pp, op) {
        return 5 === pp.type && pp.data.tag === op
      }

      function ya(pp) {
        return Aa(pp, "sessionIdle")
      }

      function sa(pp) {
        return Aa(pp, "$session_ending")
      }

      function Ja(pp) {
        return Aa(pp, "$session_starting")
      }
      var La = class {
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
          return yD(this._instance.get_property(Yz), this.sessionId)
        }
        get zt() {
          var pp;
          const op = null === (pp = this.ne) || void 0 === pp ? void 0 : pp.sampleRate;
          return rT(op) ? op : null
        }
        get ie() {
          var pp, op;
          return null !== (pp = null === (op = this.re) || void 0 === op ? void 0 : op.getMinimumDuration(this.sessionId)) && void 0 !== pp ? pp : null
        }
        constructor(pp, op) {
          this._instance = pp, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (pp, op, gp) => {
            var Zp, Tp, zp, Op;
            if (!gp) return;
            if (pp === this.Xt && op === this.je) return;
            const Dp = !gp.noSessionId && (gp.activityTimeout || gp.sessionPastMaximumLength),
              ap = this.Xt,
              Bp = this.je;
            var Ip;
            if (Dp && this.Vt("$session_ending", {
                currentSessionId: ap,
                currentWindowId: Bp,
                nextSessionId: pp,
                nextWindowId: op,
                changeReason: gp,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Ip = this.Be) || void 0 === Ip ? void 0 : Ip.currentTrackedSize(ap)
              }), null === (Zp = this._instance.persistence) || void 0 === Zp || Zp.unregister("$debug_first_full_snapshot_timestamp"), null === (Tp = Oa()) || void 0 === Tp || null === (zp = Tp.resetMaxDepthState) || void 0 === zp || zp.call(Tp), this.Vt("$session_id_change", {
                sessionId: pp,
                windowId: op,
                changeReason: gp
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === pp && this.je === op)) {
              const op = this.Xt !== pp && !1 !== this.de;
              this.de = "unknown", this.He(op)
            }
            Dp && this.Vt("$session_starting", {
              previousSessionId: ap,
              previousWindowId: Bp,
              nextSessionId: pp,
              nextWindowId: op,
              changeReason: gp,
              lastActivityTimestamp: this.le
            }), null === (Op = this.re) || void 0 === Op || Op.makeSamplingDecisions(pp)
          }, this.Ue = !1, this.We = () => {
            var pp;
            return (null === (pp = this._instance.persistence) || void 0 === pp ? void 0 : pp.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var pp, op;
            if (0 === this.Rt.data.length) return null;
            const gp = null === (pp = this.Rt.data[0]) || void 0 === pp ? void 0 : pp.timestamp,
              Zp = null === (op = this.Rt.data[this.Rt.data.length - 1]) || void 0 === op ? void 0 : op.timestamp;
            return rT(gp) && rT(Zp) ? Zp - gp : null
          }, this.Ge = () => {
            var pp, op;
            const gp = this.ie;
            if (!rT(gp)) return !1;
            if (null === (pp = null === (op = this._instance.config.session_recording) || void 0 === op ? void 0 : op.strictMinimumDuration) || void 0 === pp || !pp) {
              const pp = this.Qe;
              return rT(pp) && pp >= 0 && gp > pp
            }
            if (this.We()) return !1;
            const Zp = this.Ve();
            return !!iT(Zp) || gp > Zp || (null === (Tp = this._instance.persistence) || void 0 === Tp || Tp.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Tp
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == TT ? void 0 : TT.visibilityState) && ("visible" === TT.visibilityState && (this.Je = !0), this.Vt("window " + TT.visibilityState, {}))
          }, this.Je = null == op || op;
          const {
            sessionId: gp,
            windowId: Zp,
            sessionStartTimestamp: Tp
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = gp, this.je = Zp, this._sessionStartTimestamp = Tp, this.et = new FO(this._instance), this.Y = new RO(this._instance), this.tt = new AO(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Za.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new UD(this._instance)
        }
        setDocumentWasEverVisible(pp) {
          pp && (this.Je = !0)
        }
        get ln() {
          var pp, op, gp, Zp, Tp, zp, Op, Dp, ap;
          const Bp = null === (pp = this.ne) || void 0 === pp ? void 0 : pp.masking,
            Ip = {
              maskAllInputs: null === (op = this._instance.config.session_recording) || void 0 === op ? void 0 : op.maskAllInputs,
              maskTextSelector: null === (gp = this._instance.config.session_recording) || void 0 === gp ? void 0 : gp.maskTextSelector,
              blockSelector: null === (Zp = this._instance.config.session_recording) || void 0 === Zp ? void 0 : Zp.blockSelector,
              maskAllElementAttributes: null === (Tp = this._instance.config.session_recording) || void 0 === Tp ? void 0 : Tp.maskAllElementAttributes
            },
            lp = null !== (zp = null == Ip ? void 0 : Ip.maskAllInputs) && void 0 !== zp ? zp : null == Bp ? void 0 : Bp.maskAllInputs,
            bp = null !== (Op = null == Ip ? void 0 : Ip.maskTextSelector) && void 0 !== Op ? Op : null == Bp ? void 0 : Bp.maskTextSelector,
            jp = null !== (Dp = null == Ip ? void 0 : Ip.blockSelector) && void 0 !== Dp ? Dp : null == Bp ? void 0 : Bp.blockSelector,
            qp = null !== (ap = null == Ip ? void 0 : Ip.maskAllElementAttributes) && void 0 !== ap ? ap : null == Bp ? void 0 : Bp.maskAllElementAttributes;
          return qT(lp) && qT(bp) && qT(jp) && qT(qp) ? void 0 : {
            maskAllInputs: null == lp || lp,
            maskTextSelector: bp,
            blockSelector: jp,
            maskAllElementAttributes: qp
          }
        }
        un() {
          var pp;
          if (this.xe) return;
          const op = null === (pp = this.ne) || void 0 === pp ? void 0 : pp.masking;
          if (UT(op)) return;
          const gp = this._instance.config.session_recording,
            Zp = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((pp => {
              const Zp = null == gp ? void 0 : gp[pp],
                Tp = op[pp];
              return !qT(Zp) && Zp !== Tp
            }));
          0 !== Zp.length && (this.xe = !0, Za.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Zp.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == gp ? void 0 : gp.maskAllInputs,
              maskTextSelector: null == gp ? void 0 : gp.maskTextSelector,
              blockSelector: null == gp ? void 0 : gp.blockSelector,
              maskAllElementAttributes: null == gp ? void 0 : gp.maskAllElementAttributes
            },
            project: op
          }))
        }
        get cn() {
          var pp;
          return vT(null === (pp = this._instance.config.session_recording.canvasCapture) || void 0 === pp ? void 0 : pp.resolutionScale, .1, 1, mT("canvas recording resolution scale"), 1)
        }
        get dn() {
          var pp, op, gp, Zp, Tp, zp, Op;
          const Dp = this._instance.config.session_recording.captureCanvas,
            ap = null === (pp = this.ne) || void 0 === pp ? void 0 : pp.canvasRecording,
            Bp = null !== (op = null !== (gp = null == Dp ? void 0 : Dp.recordCanvas) && void 0 !== gp ? gp : null == ap ? void 0 : ap.enabled) && void 0 !== op && op,
            Ip = null !== (Zp = null !== (Tp = null == Dp ? void 0 : Dp.canvasFps) && void 0 !== Tp ? Tp : null == ap ? void 0 : ap.fps) && void 0 !== Zp ? Zp : 4;
          let lp = null !== (zp = null !== (Op = null == Dp ? void 0 : Dp.canvasQuality) && void 0 !== Op ? Op : null == ap ? void 0 : ap.quality) && void 0 !== zp ? zp : .4;
          if ("string" == typeof lp) {
            const pp = parseFloat(lp);
            lp = isNaN(pp) ? .4 : pp
          }
          return {
            enabled: Bp,
            fps: vT(Ip, 0, 12, mT("canvas recording fps"), 4),
            quality: vT(lp, 0, 1, mT("canvas recording quality"), .4)
          }
        }
        get hn() {
          var pp;
          const op = !!(null === (pp = this.ne) || void 0 === pp ? void 0 : pp.consoleLogRecordingEnabled),
            gp = this._instance.config.enable_recording_console_log;
          return null != gp ? gp : op
        }
        get Il() {
          var pp, op, gp;
          const Zp = null === (pp = this.ne) || void 0 === pp ? void 0 : pp.networkPayloadCapture,
            Tp = {
              recordHeaders: null === (op = this._instance.config.session_recording) || void 0 === op ? void 0 : op.recordHeaders,
              recordBody: null === (gp = this._instance.config.session_recording) || void 0 === gp ? void 0 : gp.recordBody
            },
            zp = (null == Tp ? void 0 : Tp.recordHeaders) || (null == Zp ? void 0 : Zp.recordHeaders),
            Op = (null == Tp ? void 0 : Tp.recordBody) || (null == Zp ? void 0 : Zp.recordBody),
            Dp = ga(this._instance.config.capture_performance),
            ap = ga(null == Zp ? void 0 : Zp.capturePerformance),
            Bp = !!(dT(Dp) ? Dp : ap);
          return zp || Op || Bp ? {
            recordHeaders: zp,
            recordBody: Op,
            recordPerformance: Bp
          } : void 0
        }
        vn() {
          var pp, op;
          const gp = [],
            Tp = null === (pp = DT.__PosthogExtensions__) || void 0 === pp || null === (pp = pp.rrwebPlugins) || void 0 === pp ? void 0 : pp.getRecordConsolePlugin;
          Tp && this.hn && gp.push(Tp());
          const zp = null === (op = DT.__PosthogExtensions__) || void 0 === op || null === (op = op.rrwebPlugins) || void 0 === op ? void 0 : op.getRecordNetworkPlugin;
          if (this.Il && bT(zp))
            if (!GT.includes(zT.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const pp = bT(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              gp.push(zp(Zp(Zp({}, ((pp, op, gp) => {
                const Tp = {
                    payloadSizeLimitBytes: gz.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...gz.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...op.payloadHostDenyList || [], ...gz.payloadHostDenyList]
                  },
                  zp = !1 !== pp.session_recording.recordHeaders && op.recordHeaders,
                  Op = !1 !== pp.session_recording.recordBody && op.recordBody,
                  Dp = !1 !== pp.capture_performance && op.recordPerformance,
                  ap = (pp => {
                    const op = oz(pp);
                    return pp => ((null == pp ? void 0 : pp.requestBody) && (pp.requestBody = az(pp.requestBody, pp.requestHeaders, op, "Request")), (null == pp ? void 0 : pp.responseBody) && (pp.responseBody = az(pp.responseBody, pp.responseHeaders, op, "Response")), pp)
                  })(Tp),
                  Bp = op => {
                    return ap(((pp, op, gp) => {
                      var Zp;
                      if (null == gp ? void 0 : gp(pp.name)) return;
                      const Tp = wT(pp.name);
                      let zp = 0 === op.indexOf("http") ? null === (Zp = wT(op)) || void 0 === Zp ? void 0 : Zp.pathname : op;
                      "/" === zp && (zp = "");
                      const Op = null == Tp ? void 0 : Tp.pathname.replace(zp || "", "");
                      return Tp && Op && Dz.some((pp => 0 === Op.indexOf(pp))) ? void 0 : pp
                    })((Oz((Zp = op).requestHeaders), Oz(Zp.responseHeaders), Zp), pp.api_host, gp));
                    var Zp
                  },
                  Ip = bT(pp.session_recording.maskNetworkRequestFn);
                return Ip && bT(pp.session_recording.maskCapturedNetworkRequestFn) ? XT.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Ip && (pp.session_recording.maskCapturedNetworkRequestFn = op => {
                  const gp = pp.session_recording.maskNetworkRequestFn({
                    url: op.name
                  });
                  return !gp && op.isInitial ? gp : Zp(Zp({}, op), {}, {
                    name: null == gp ? void 0 : gp.url
                  })
                }), Tp.maskRequestFn = bT(pp.session_recording.maskCapturedNetworkRequestFn) ? op => {
                  var gp, Zp;
                  const Tp = Bp(op);
                  if (!Tp) return;
                  const zp = Tp.isInitial ? {
                      name: "",
                      entryType: Tp.entryType,
                      startTime: Tp.startTime,
                      duration: Tp.duration,
                      endTime: Tp.endTime,
                      timeOrigin: Tp.timeOrigin,
                      timestamp: Tp.timestamp,
                      isInitial: !0
                    } : void 0,
                    Op = null === (gp = (Zp = pp.session_recording).maskCapturedNetworkRequestFn) || void 0 === gp ? void 0 : gp.call(Zp, Tp);
                  return UT(Op) && zp ? (Iz.add(zp), zp) : null != Op ? Op : void 0
                } : pp => function(pp) {
                  if (!qT(pp)) return pp.requestBody = Bz(pp.requestBody, "Request"), pp.responseBody = Bz(pp.responseBody, "Response"), pp
                }(Bp(pp)), Zp(Zp(Zp({}, gz), Tp), {}, {
                  recordHeaders: zp,
                  recordBody: Op,
                  recordPerformance: Dp,
                  recordInitialRequests: Dp,
                  streamNetworkBody: !0 === pp.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Il, pp)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Za.info("NetworkCapture not started because we are on localhost.");
          return gp
        }
        pn(pp) {
          return this._instance.config.disable_capture_url_hashes ? RT(pp) : pp
        }
        mn(pp) {
          const op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? RT(pp) : this.pn(pp),
            gp = this._instance.config.mask_personal_data_properties ? [...LD, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(pp, op) {
            if (!pp || !op || !op.length) return pp;
            const gp = pp.split("#"),
              Zp = gp[1],
              Tp = (gp[0] || "").split("?"),
              zp = Tp[1],
              Op = Tp[0],
              Dp = (zp || "").split("&"),
              ap = [];
            for (let Ip = 0; Dp.length > Ip; Ip++) {
              const pp = Dp[Ip].split("=");
              lT(pp) && (op.includes(pp[0]) ? ap.push(pp[0] + "=<masked>") : ap.push(Dp[Ip]))
            }
            let Bp = Op;
            return null != zp && (Bp += "?" + ap.join("&")), null != Zp && (Bp += "#" + Zp), Bp
          }(op, gp))
        }
        gn(pp) {
          const op = this._instance.config.session_recording;
          if (op.maskCapturedNetworkRequestFn) {
            var gp;
            const Zp = op.maskCapturedNetworkRequestFn({
              name: pp
            });
            return null !== (gp = null == Zp ? void 0 : Zp.name) && void 0 !== gp ? gp : null == Zp ? void 0 : Zp.url
          }
          if (op.maskNetworkRequestFn) {
            const gp = op.maskNetworkRequestFn({
              url: pp
            });
            return null == gp ? void 0 : gp.url
          }
          return pp
        }
        yn(pp) {
          try {
            return pp.rrwebMethod(), !0
          } catch (op) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: pp.enqueuedAt || Date.now(),
              attempt: pp.attempt + 1,
              rrwebMethod: pp.rrwebMethod
            }) : Za.warn("could not emit queued rrweb event.", op, pp), !1
          }
        }
        Vt(pp, op) {
          return this.yn(za((() => Da().addCustomEvent(pp, op))))
        }
        bn() {
          var pp;
          return this.ae && !0 === (null === (pp = this._instance.config.session_recording) || void 0 === pp ? void 0 : pp.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(pp) {
          if (!this.bn()) return !1;
          try {
            const op = Da();
            return !!op && (op.addCustomEvent("$json_ld", pp), this.bn())
          } catch (pp) {
            return !1
          }
        }
        kn() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var op;
            return null === (op = this._n) || void 0 === op ? void 0 : op.scan(pp)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !gT) return;
            const pp = new URL(gT.location.href),
              op = this.mn(pp.origin + pp.pathname + pp.search);
            this.xn !== op && (this.xn = op, this.Vt("$url_changed", {
              href: op
            }))
          } catch (pp) {}
        }
        Cn() {
          if (this.ce.length) {
            const pp = [...this.ce];
            this.ce = [], pp.forEach((pp => {
              Date.now() - pp.enqueuedAt > 2e3 || this.yn(pp)
            }))
          }
        }
        jt() {
          return this.yn(za((() => Da().takeFullSnapshot())))
        }
        get In() {
          var pp, op, gp;
          if ((null === (pp = this.re) || void 0 === pp ? void 0 : pp.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Zp;
            const pp = null === (Zp = this._instance.config.session_recording) || void 0 === Zp ? void 0 : Zp.trigger_pending_buffer_interval_millis;
            return rT(pp) && Number.isFinite(pp) && pp >= 1e3 && 36e5 >= pp ? pp : 6e4
          }
          return null !== (op = null === (gp = this._instance.config.session_recording) || void 0 === gp ? void 0 : gp.full_snapshot_interval_millis) && void 0 !== op ? op : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const pp = this.In;
          pp && (this.Tn = setInterval((() => {
            this.jt()
          }), pp))
        }
        Bt(pp) {
          "event" === pp && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var pp;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (pp = this._n) || void 0 === pp || pp.scan(), clearInterval(this.Tn), Za.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var pp;
          this.Y.urlBlocked && (null === (pp = this._n) || void 0 === pp || pp.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Za.info("recording resumed"))
        }
        $n(pp, op) {
          var gp;
          if ("event" === pp && this.Rn(), !this.ue && (null === (gp = this.re) || void 0 === gp ? void 0 : gp.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Zp, Tp;
              const gp = "url" === pp ? xz : Qz;
              null === (Zp = this._instance.persistence) || void 0 === Zp || Zp.register({
                [gp]: this.sessionId
              }), null === (Tp = this.re) || void 0 === Tp || Tp.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(pp + "_trigger_matched", {
                ["url" === pp ? "matchedUrl" : "matchedEvent"]: op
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
          const pp = this._instance.get_property("$session_recording_remote_config");
          if (!pp) return;
          let op;
          try {
            op = jT(pp) ? pp : JSON.parse(pp)
          } catch (pp) {
            return void Za.warn("persisted remote config for session recording is invalid and will be ignored", pp)
          }
          if (!this.isStarted && !this.Ue) {
            var gp;
            const Zp = null !== (gp = op.cache_timestamp) && void 0 !== gp ? gp : Date.now();
            if (Date.now() - Zp > 36e5) return void Za.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Zp,
              persistedConfig: pp
            })
          }
          return op
        }
        On(pp, op, gp) {
          this._instance.get_property(pp) && (op(), gp())
        }
        start(pp) {
          var op, gp;
          const Zp = this.ne;
          if (!Zp) return void Za.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const pp = !1 !== this.de && !this.we;
            this.Ke(pp ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = pp, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Tp,
            windowId: zp,
            sessionStartTimestamp: Op
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Tp, this.je = zp, this._sessionStartTimestamp = Op, this.Ln(), null === (op = this._instance.persistence) || void 0 === op || op.unregister("$debug_first_full_snapshot_timestamp"), (null == Zp ? void 0 : Zp.endpoint) && (this.oe = null == Zp ? void 0 : Zp.endpoint), this.re = 2 === (null == Zp ? void 0 : Zp.version) && (null == Zp ? void 0 : Zp.triggerGroups) && Zp.triggerGroups.length > 0 ? new JD(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new sD(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Zp), null === (gp = this.Wt) || void 0 === gp || gp.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((pp, op) => this.$n(pp, op))), this.On(wz, (() => {
            this.overrideSampling()
          }), (() => {
            var pp;
            return null === (pp = this._instance.persistence) || void 0 === pp ? void 0 : pp.unregister(wz)
          })), this.On(Pz, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var pp;
            return null === (pp = this._instance.persistence) || void 0 === pp ? void 0 : pp.unregister(Pz)
          })), this.On(uz, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var pp;
            return null === (pp = this._instance.persistence) || void 0 === pp ? void 0 : pp.unregister(uz)
          })), this.On(Hz, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var pp;
            return null === (pp = this._instance.persistence) || void 0 === pp ? void 0 : pp.unregister(Hz)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (cT(gT, "beforeunload", this.Ze), cT(gT, "pagehide", this.en), cT(gT, "offline", this.nn), cT(gT, "online", this.rn), cT(TT, "visibilitychange", this.sn), !this.De && bT(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && bT(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((pp, op, gp) => {
              var Zp;
              null === (Zp = this.Ne) || void 0 === Zp || Zp.call(this), this.Ne = void 0, this.qe(pp, op, gp)
            }))
          })) : bT(this.Yt.on) || Za.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), UT(this.Le) && (this.Le = this._instance.on("eventCaptured", (pp => {
            try {
              if ("$pageview" === pp.event) {
                const op = (null == pp ? void 0 : pp.properties.$current_url) ? this.mn(pp.properties.$current_url) : "";
                if (!op) return;
                this.Vt("$pageview", {
                  href: op
                })
              }
            } catch (pp) {
              Za.error("Could not add $pageview to rrweb session", pp)
            }
          }))), "active" === this.status && this.qt(pp || "recording_initialized"))
        }
        Fn() {
          var pp, op, gp, Zp, Tp, zp;
          null == gT || gT.removeEventListener("beforeunload", this.Ze), null == gT || gT.removeEventListener("pagehide", this.en), null == gT || gT.removeEventListener("offline", this.nn), null == gT || gT.removeEventListener("online", this.rn), null == TT || TT.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (pp = this.Le) || void 0 === pp || pp.call(this), this.Le = void 0, null === (op = this.Wt) || void 0 === op || op.call(this), this.Wt = void 0, null === (gp = this.De) || void 0 === gp || gp.call(this), this.De = void 0, null === (Zp = this.Fe) || void 0 === Zp || Zp.call(this), this.Fe = void 0, null === (Tp = this.Ne) || void 0 === Tp || Tp.call(this), this.Ne = void 0, null === (zp = this.re) || void 0 === zp || zp.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var pp, op;
          null === (pp = this.Bn) || void 0 === pp || pp.stop(), this.ce = [], null === (op = this._n) || void 0 === op || op.stop(), this._n = void 0, this.ae = !1;
          try {
            var gp;
            null === (gp = this.se) || void 0 === gp || gp.call(this)
          } catch (pp) {
            Za.warn("could not stop rrweb", pp)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const pp = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            pp === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Za.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Za.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Za.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(pp) {
          this.Ue = !0, this.le = Date.now();
          try {
            var op, gp;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (op = Oa()) || void 0 === op || null === (gp = op.resetSnapshotCostState) || void 0 === gp || gp.call(op), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(pp ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(pp) {
          let {
            preserveLogDedup: op = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !qT(pp), this.Hn = pp, qT(pp)) return void(op || (this.Vn = void 0));
          if (this.Ue) return;
          const gp = `${this.sessionId}:${pp}`;
          gp !== this.Vn && (this.Vn = gp, Za.info(`holding buffer: ${pp}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: pp = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, pp && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Za.info("discarded")
        }
        Qn(pp, op, gp, Zp, Tp) {
          if (-1 === gp) return this.me += 1, void Za.warn("could not stringify event - dropping it to keep the rest of the recording");
          const zp = {
            $snapshot_bytes: gp,
            $snapshot_data: op,
            $session_id: Zp,
            $window_id: Tp
          };
          "disabled" !== this.status ? (this.Zn(pp, Zp), this.Jn(zp)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (pp) {
            this.Se || (this.Se = !0, Za.error("could not track full snapshot cost", pp))
          }
        }
        Xn() {
          var pp, op;
          const gp = null === (pp = Oa()) || void 0 === pp || null === (op = pp.getLastSnapshotCost) || void 0 === op ? void 0 : op.call(pp);
          gp && gp !== this.Wn && (this.Wn = gp, 500 > gp.durationMs || Za.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(gp.durationMs),
            stylesheetMs: Math.round(gp.stylesheetMs),
            nodeCount: gp.nodeCount,
            cssRuleCount: gp.cssRuleCount,
            nonDeferrableCssRuleCount: gp.nonDeferrableCssRuleCount,
            deferredStylesheetCount: gp.deferredStylesheetCount
          }))
        }
        Zn(pp, op) {
          2 !== pp.type ? 3 === pp.type && (qT(this.Te) || this.Te === op || this.Re === op || (this.Re = op, Za.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: op
          }), this.jt())) : this.Te = op
        }
        Yn(pp) {
          pp.counted && pp.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), pp.counted = !1, this.Ae = this.Ae.filter((op => op !== pp))
        }
        ti(pp, op, gp) {
          pp.processed || pp.generation !== this.Oe || (pp.processed = !0, this.Qn(pp.event, op, gp, pp.targetSessionId, pp.targetWindowId))
        }
        ei(pp) {
          try {
            let op, gp = pp.event;
            if (pp.compressionEnabled) try {
              ({
                event: gp,
                size: op
              } = Ra(pp.event))
            } catch (pp) {
              Za.warn("could not process queued compression event - will use uncompressed event", pp)
            }
            qT(op) && (op = kO(pp.event));
            try {
              this.ti(pp, gp, op)
            } catch (pp) {
              Za.warn("could not capture queued compression event", pp)
            }
          } finally {
            this.Yn(pp)
          }
        }
        Xe() {
          [...this.Ae].forEach((pp => {
            try {
              this.ei(pp)
            } catch (pp) {
              Za.warn("could not drain queued compression event", pp)
            }
          }))
        }
        ni(pp, op, gp, Zp) {
          var Tp = this;
          const Op = {
            event: pp,
            compressionEnabled: op,
            targetSessionId: gp,
            targetWindowId: Zp,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Op), this.$e += 1;
          const Dp = (ap = zp((function*() {
            try {
              if (Op.processed) return;
              let gp, Zp;
              try {
                const Tp = op ? da(pp) ? yield function(pp) {
                  return Fa.apply(this, arguments)
                }(pp): Ra(pp): {
                  event: pp,
                  size: kO(pp)
                };
                gp = Tp.event, Zp = Tp.size
              } catch (op) {
                Za.warn("could not process queued compression event - will use uncompressed event", op), gp = pp, Zp = kO(pp)
              }
              Tp.ti(Op, gp, Zp)
            } finally {
              Tp.Yn(Op)
            }
          })), function() {
            return ap.apply(this, arguments)
          });
          var ap;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Dp) : Dp()
        }
        onRRwebEmit(pp) {
          var op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !pp || !jT(pp)) return;
          if (4 === pp.type) {
            const op = this.mn(pp.data.href);
            if (this.xn = op, !op) return;
            pp.data.href = op
          } else this.Sn();
          if (null === (op = this.re) || void 0 === op || op.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((pp, op) => this.$n(pp, op))), this.Y.urlBlocked && (5 !== (Ip = pp).type || "recording paused" !== Ip.data.tag)) return;
          2 === pp.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (lp = this.Bn) || void 0 === lp || lp.reset(), null === (bp = this._instance.persistence) || void 0 === bp || bp.register_once({
            $debug_first_full_snapshot_timestamp: pp.timestamp
          }, void 0));
          const jp = 2 === pp.type && (null === (gp = this.re) || void 0 === gp ? void 0 : gp.hasPendingTriggers(this.sessionId));
          jp && this.ii();
          const qp = this.Bn ? this.Bn.throttleMutations(pp) : pp;
          if (!qp) return void(!0 === this.de && this.he++);
          const Cp = function(pp) {
              const op = pp;
              if (op && jT(op) && 6 === op.type && jT(op.data) && "rrweb/console@1" === op.data.plugin) {
                op.data.payload.payload.length > 10 && (op.data.payload.payload = op.data.payload.payload.slice(0, 10), op.data.payload.payload.push("...[truncated]"));
                const gp = [];
                for (let pp = 0; op.data.payload.payload.length > pp; pp++) gp.push(op.data.payload.payload[pp] && op.data.payload.payload[pp].length > 2e3 ? op.data.payload.payload[pp].slice(0, 2e3) + "...[truncated]" : op.data.payload.payload[pp]);
                return op.data.payload.payload = gp, pp
              }
              return pp
            }(qp),
            ip = function(pp) {
              return sa(pp) ? pp.data.payload : null
            }(Cp),
            Up = function(pp) {
              return Ja(pp) ? pp.data.payload : null
            }(Cp),
            rp = function(pp) {
              return ya(pp) ? pp.data.payload : null
            }(Cp);
          ip || Up ? (null == ip ? void 0 : ip.lastActivityTimestamp) && (Cp.timestamp = ip.lastActivityTimestamp) : (null == rp ? void 0 : rp.sessionId) || this.ri(Cp);
          const dp = null !== (Zp = null !== (Tp = null !== (zp = null == ip ? void 0 : ip.currentSessionId) && void 0 !== zp ? zp : null == Up ? void 0 : Up.nextSessionId) && void 0 !== Tp ? Tp : null == rp ? void 0 : rp.sessionId) && void 0 !== Zp ? Zp : this.Xt,
            Vp = null !== (Op = null !== (Dp = null !== (ap = null == ip ? void 0 : ip.currentWindowId) && void 0 !== ap ? ap : null == Up ? void 0 : Up.nextWindowId) && void 0 !== Dp ? Dp : null == rp ? void 0 : rp.windowId) && void 0 !== Op ? Op : this.je;
          if (!0 === this.de && ! function(pp) {
              return ya(pp) || sa(pp) || Ja(pp)
            }(Cp)) return void(function(pp) {
            return 2 === pp.type || 4 === pp.type || 3 === pp.type && 9 !== pp.data.source
          }(Cp) && this.he++);
          2 === Cp.type && (this.he = 0), rp && (Cp.timestamp = rp.lastActivityTimestamp + rp.threshold);
          const vp = this.ae;
          this.ae = !0, jp ? this.kn(!0) : vp || this.kn();
          const Sp = null === (Bp = this._instance.config.session_recording.compress_events) || void 0 === Bp || Bp;
          if (5 === Cp.type && "$json_ld" === Cp.data.tag) {
            let op;
            try {
              op = gT ? this.mn(gT.location.href) : void 0
            } catch (pp) {}
            Cp.data.href = op
          }
          if (this.$e > 0 || Sp && da(Cp)) return void this.ni(Cp, Sp, dp, Vp);
          const {
            event: Rp,
            size: Fp
          } = Sp ? Ra(Cp) : {
            event: Cp,
            size: kO(Cp)
          };
          this.Qn(Cp, Rp, Fp, dp, Vp)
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
          }) : OO
        }
        log(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var gp;
          null === (gp = this._instance.sessionRecording) || void 0 === gp || gp.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: op,
                trace: [],
                payload: [JSON.stringify(pp)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var pp;
          null === (pp = this._instance.persistence) || void 0 === pp || pp.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(pp) {
          this.$n(pp), this.Rn()
        }
        oi() {
          try {
            var pp;
            const op = null == gT || null === (pp = gT.location) || void 0 === pp ? void 0 : pp.href;
            if (!op) return;
            const gp = this.mn(op);
            if (!gp) return;
            return new URL(gp).hostname || void 0
          } catch (pp) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((pp => 5 === (null == pp ? void 0 : pp.type) && !sa(pp) && !Ja(pp)))
        }
        li() {
          var pp, op;
          return null !== (pp = null === (op = this.re) || void 0 === op ? void 0 : op.getPendingTriggerConditions(this.sessionId)) && void 0 !== pp ? pp : []
        }
        ui(pp) {
          if ("buffering" !== pp) return qT(this.ci) || this._instance.register_for_session({
            [Nz]: []
          }), void(this.ci = void 0);
          const op = this.li();
          if (0 === op.length) return qT(this.ci) || this._instance.register_for_session({
            [Nz]: []
          }), void(this.ci = void 0);
          const gp = op.join(", "),
            Zp = `${this.sessionId}:${gp}`;
          Zp !== this.ci && (this.ci = Zp, this._instance.register_for_session({
            [Nz]: op
          }), Za.info(`buffering: ${gp}`))
        }
        di() {
          var pp;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (pp = this._instance.persistence) || void 0 === pp ? void 0 : pp.hi) && CD.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, CD.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const pp = CD.Dt(this.an);
          CD.Pt(this.an), jT(pp) && lT(pp.data) && 0 !== pp.data.length && lT(pp.sizes) && pp.sizes.length === pp.data.length && rT(pp.size) && pp.sessionId === this.Xt && pp.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = pp))
        }
        Ye() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var op;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (pp && this.fi(), this.Rt);
          const gp = this.Rt;
          null === (op = this.re) || void 0 === op || op.ensureSamplingDecision(this.sessionId);
          const Tp = this.Ge(),
            zp = this.status;
          if (this.ui(zp), "buffering" === zp || "paused" === zp || "disabled" === zp || Tp) return !pp || "active" !== zp && "sampled" !== zp || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== gp) return this.Rt;
          if (gp.data.length > 0) {
            var Op;
            const pp = this.oi();
            nO(gp).forEach((op => {
              try {
                var gp;
                null === (gp = this.Be) || void 0 === gp || gp.trackSize(op.sessionId, op.size), this.mi(Zp(Zp(Zp(Zp({
                  $snapshot_bytes: op.size,
                  $snapshot_data: op.data,
                  $session_id: op.sessionId,
                  $window_id: op.windowId,
                  $lib: iD.LIB_NAME,
                  $lib_version: iD.LIB_VERSION,
                  $snapshot_host: pp
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (pp) {
                Za.warn("could not capture snapshot chunk - skipping it", pp)
              }
            })), qT(this.pi) || (CD.Pt(this.an), this.pi = void 0), null === (Op = this.re) || void 0 === Op || Op.onFlushComplete()
          }
          return this.tn()
        }
        Jn(pp) {
          var op;
          const gp = 2 + ((null === (op = this.Rt) || void 0 === op ? void 0 : op.data.length) || 0),
            Zp = pp.$session_id,
            Tp = this.Rt.sessionId !== Zp;
          if (Tp || !0 !== this.de && !this.ge && this.Rt.size + pp.$snapshot_bytes + gp > 943718.4) {
            const op = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== op) return;
            Tp && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Zp, this.Rt.windowId = pp.$window_id
          }
          this.ge && (this.be || this.Rt.size + pp.$snapshot_bytes + gp > 943718.4) ? this.be = !0 : (this.Rt.size += pp.$snapshot_bytes, this.Rt.data.push(pp.$snapshot_data), this.Rt.sizes.push(pp.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(pp) {
          this._instance.capture("$snapshot", pp, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var pp, op;
          const gp = null === (pp = this.Rt) || void 0 === pp ? void 0 : pp.data[(null === (op = this.Rt) || void 0 === op ? void 0 : op.data.length) - 1];
          return gp ? gp.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let pp = -1;
          for (let op = this.Rt.data.length - 1; op >= 0; op--)
            if (4 === this.Rt.data[op].type) {
              pp = op;
              break
            } return 0 > pp ? this.tn() : (this.Rt.data = this.Rt.data.slice(pp), this.Rt.sizes = this.Rt.sizes.slice(pp), this.Rt.size = this.Rt.sizes.reduce(((pp, op) => pp + op), 0), this.Rt)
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
        qt(pp, op) {
          this._instance.register_for_session({
            [zO]: pp
          }), Za.info(pp.replace("_", " "), op), "session_id_changed" !== pp && this.Vt("$recording_started", Zp({
            reason: pp
          }, op))
        }
        gi(pp) {
          var op;
          return 3 === pp.type && -1 !== Ta.indexOf(null === (op = pp.data) || void 0 === op ? void 0 : op.source)
        }
        ri(pp) {
          const op = this.gi(pp);
          op || !0 === this.de || pp.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: pp.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: gp,
            sessionId: Zp
          } = this.Yt.checkAndGetSessionAndWindowId(!op, pp.timestamp);
          let Tp = !1;
          if (op && (this.le = pp.timestamp, this.de)) {
            const op = "unknown" === this.de;
            this.de = !1, op || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: pp.type
            }), Tp = !0)
          }
          const zp = this.Xt !== Zp,
            Op = this.je !== gp;
          if (this.je = gp, this.Xt = Zp, zp || Op) {
            const pp = zp && !1 !== this.de;
            pp && (this.de = "unknown"), this.He(pp)
          } else if (op && this.Rn(), Tp) {
            var Dp;
            const pp = ["sampled", "active"].includes(this.status) || (null === (Dp = this.re) || void 0 === Dp ? void 0 : Dp.hasPendingTriggers(this.sessionId));
            this.he > 0 && pp && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var pp;
          null === (pp = this.re) || void 0 === pp || pp.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var pp;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (pp = this.Be) || void 0 === pp ? void 0 : pp.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [ZO]: this.yi,
            [TO]: this._e
          }
        }
        get yi() {
          var pp, op, gp;
          return !!this.se && (null === (pp = null === (op = Da()) || void 0 === op || null === (gp = op.isRecording) || void 0 === gp ? void 0 : gp.call(op)) || void 0 === pp || pp)
        }
        Dn() {
          var pp;
          if (this.se) return;
          this._e = !0;
          const op = {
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
            gp = this._instance.config.session_recording;
          for (const [Ip, lp] of Object.entries(gp || {}))
            if (Ip in op)
              if ("maskInputOptions" === Ip) op.maskInputOptions = Zp({
                password: !0
              }, lp);
              else if ("sampling" === Ip) {
            const pp = null != lp ? lp : {},
              gp = {};
            qT(pp.mousemove) || (gp.mousemove = pp.mousemove), qT(pp.mouseInteraction) || (gp.mouseInteraction = pp.mouseInteraction), op.sampling = gp
          } else op[Ip] = lp;
          var Tp, zp, Op, Dp;
          !0 === (null == gp ? void 0 : gp.captureJsonLd) && !0 !== op.slimDOMOptions && "all" !== op.slimDOMOptions && (op.slimDOMOptions = Zp(Zp({}, op.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (op.recordCanvas = !0, op.sampling = Zp(Zp({}, op.sampling), {}, {
            canvas: this.dn.fps
          }), op.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, op.canvasResolutionScale = this.cn, op.canvasMasking = {
            configured: () => {
              var pp;
              return bT(null === (pp = this._instance.config.session_recording) || void 0 === pp || null === (pp = pp.canvasCapture) || void 0 === pp ? void 0 : pp.maskRegionsFn)
            },
            regionsFn: pp => {
              var op;
              const gp = null === (op = this._instance.config.session_recording) || void 0 === op || null === (op = op.canvasCapture) || void 0 === op ? void 0 : op.maskRegionsFn;
              if (bT(gp)) try {
                var Zp;
                return null !== (Zp = gp(pp)) && void 0 !== Zp ? Zp : null
              } catch (pp) {
                return this.Ie || (this.Ie = !0, Za.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", pp)), null
              }
            }
          }), this.ln && (op.maskAllInputs = null === (Tp = this.ln.maskAllInputs) || void 0 === Tp || Tp, op.maskTextSelector = null !== (zp = this.ln.maskTextSelector) && void 0 !== zp ? zp : void 0, op.blockSelector = null !== (Op = this.ln.blockSelector) && void 0 !== Op ? Op : void 0, op.maskAllElementAttributes = null !== (Dp = this.ln.maskAllElementAttributes) && void 0 !== Dp && Dp), op.maskAllElementAttributes && op.maskAttributeFn && (op.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Za.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const ap = Da();
          if (!ap) return void Za.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (pp = this.Bn) && void 0 !== pp ? pp : new jD(ap, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (pp, op) => {
              const gp = `Too many mutations on node '${pp}'. Rate limiting. This could be due to SVG animations or something similar`;
              Za.info(gp, {
                node: op
              }), this.log("[SessionRecording] " + gp, "warn")
            },
            onDroppedAttributeMutations: pp => this.fe += pp,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: pp => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += pp
            },
            requestFullSnapshot: () => this.jt()
          });
          const Bp = this.vn();
          if (this.se = ap(Zp(Zp({
              emit: pp => {
                this.onRRwebEmit(pp)
              },
              plugins: Bp,
              errorHandler: (pp, op) => "rrweb" === op && (this.Me || (this.Me = !0, Za.error("rrweb internal error - recording will continue but may be incomplete", pp)), !0)
            }, op), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Za.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == gp ? void 0 : gp.captureJsonLd) && TT && (null == gT ? void 0 : gT.MutationObserver) && !this._n && (this._n = function(pp, op, gp) {
            const Zp = new WeakMap,
              Tp = gp.getCaptureState || (() => !0);
            let zp = kD;
            const Op = function(pp, op) {
                const gp = op.attributeFilter;
                return op.maskAllElementAttributes || op.maskAttributeFn || (null == gp ? void 0 : gp.length) && !gp.includes("id") ? XD : gp => {
                  const Zp = pp.getElementById(gp);
                  return !!Zp && "SCRIPT" !== Zp.nodeName && (!op.isRecordedElement || op.isRecordedElement(Zp)) && !pa(Zp, op.blockClass, op.blockSelector)
                }
              }(pp, gp),
              Dp = op => {
                try {
                  const Dp = Tp();
                  if (!zp || !1 === Dp || !op.isConnected || op.ownerDocument !== pp || function(pp, op) {
                      return pa(pp, op.blockClass, op.blockSelector) || pa(pp, op.maskTextClass, op.maskTextSelector)
                    }(op, gp)) return;
                  const ap = function(pp) {
                    let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XD,
                      gp = arguments.length > 2 ? arguments[2] : void 0;
                    if (!pp || pp.length > kD) return null;
                    try {
                      const Zp = JSON.parse(pp),
                        Tp = {
                          maskUrl: gp,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        zp = lT(Zp) ? Zp.map((pp => fD(pp, op, Tp))) : fD(Zp, op, Tp);
                      if (Tp.exceeded || iT(zp) || lT(zp) && (!zp.length || zp.some(iT))) return null;
                      const Op = JSON.stringify(zp);
                      return Op.length > 2e4 ? null : [zp, Op]
                    } catch (pp) {
                      return null
                    }
                  }(op.text, Op, gp.maskUrl);
                  if (!ap) return void Zp.delete(op);
                  const [Bp, Ip] = ap;
                  if (iT(Dp)) return void Zp.set(op, Ip);
                  if (Zp.get(op) !== Ip) {
                    if (Ip.length > zp) return void(zp = 0);
                    gp.emit(Bp) && (Zp.set(op, Ip), zp -= Ip.length)
                  }
                } catch (pp) {
                  return
                }
              };
            try {
              const gp = new op((pp => {
                try {
                  if (!zp || !1 === Tp()) return;
                  const op = pp => {
                    for (const op of oa(pp)) Dp(op)
                  };
                  for (const gp of pp)
                    if ("childList" === gp.type) KD(gp.target) && Dp(gp.target), gp.addedNodes.forEach(op);
                    else if ("characterData" === gp.type) {
                    const pp = gp.target.parentNode;
                    pp && KD(pp) && Dp(pp)
                  } else "attributes" === gp.type && KD(gp.target) && Dp(gp.target)
                } catch (pp) {
                  return
                }
              }));
              return gp.observe(pp, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let op = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  zp && !1 !== Tp() && oa(pp.documentElement).forEach((pp => {
                    op && Zp.delete(pp), Dp(pp)
                  }))
                },
                stop: () => gp.disconnect()
              }
            } catch (pp) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(TT, gT.MutationObserver, {
            maskUrl: pp => this.mn(pp),
            attributeFilter: op.attributeFilter,
            blockClass: op.blockClass,
            blockSelector: op.blockSelector,
            isRecordedElement: pp => ap.mirror.getId(pp) > 0,
            maskAllElementAttributes: op.maskAllElementAttributes,
            maskAttributeFn: op.maskAttributeFn,
            maskTextClass: op.maskTextClass,
            maskTextSelector: op.maskTextSelector,
            getCaptureState: () => {
              var pp;
              return !0 !== (null === (pp = this._instance.config.session_recording) || void 0 === pp ? void 0 : pp.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: pp => this.wn(pp)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = dT(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: op,
            activePlugins: Bp.map((pp => null == pp ? void 0 : pp.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(pp, op) {
          return this.Vt(pp, op)
        }
      };
      DT.__PosthogExtensions__ = DT.__PosthogExtensions__ || {}, DT.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: pp => ({
          name: "rrweb/console@1",
          observer: oT,
          options: pp
        }),
        getRecordNetworkPlugin: pp => ({
          name: "rrweb/network@1",
          observer: Gz,
          options: pp
        })
      }, DT.__PosthogExtensions__.rrweb = {
        record: GZ,
        version: "v2",
        wasMaxDepthReached: () => Tg,
        resetMaxDepthState() {
          Tg = !1, Zg = !1
        },
        getLastSnapshotCost: () => wp,
        getMutationCost: () => Zp({}, Qp),
        getDeferredStylesheetStats: () => Zp({}, Ep),
        getDiscardedDurationSamples: () => kp,
        getObserverInitFailures: () => Kg.size ? Array.from(Kg) : void 0,
        resetSnapshotCostState() {
          mp = 0, Wp = 0, cp = 0, Lp = 0, kp = 0, Gp = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, wp = null, Pp = null, Hp = [], Yp = 0, xp = 0, Qp = {
            slowestBatchMs: 0
          }, Ep = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, DT.__PosthogExtensions__.initSessionRecording = (pp, op) => new La(pp, op)
    }()
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);