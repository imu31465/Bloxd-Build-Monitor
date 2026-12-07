export const id = 69;
export const ids = [69];
export const modules = {
  43679: () => {
    ! function() {
      function bb(Lb) {
        return (bb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
          return typeof bb
        } : function(bb) {
          return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
        })(Lb)
      }

      function Lb(Lb, Qb, Yb) {
        return (Qb = function(Lb) {
          var Qb = function(Lb) {
            if ("object" != bb(Lb) || !Lb) return Lb;
            var Qb = Lb[Symbol.toPrimitive];
            if (void 0 !== Qb) {
              var Yb = Qb.call(Lb, "string");
              if ("object" != bb(Yb)) return Yb;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Lb)
          }(Lb);
          return "symbol" == bb(Qb) ? Qb : Qb + ""
        }(Qb)) in Lb ? Object.defineProperty(Lb, Qb, {
          value: Yb,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Lb[Qb] = Yb, Lb
      }

      function Qb(bb, Lb) {
        var Qb = Object.keys(bb);
        if (Object.getOwnPropertySymbols) {
          var Yb = Object.getOwnPropertySymbols(bb);
          Lb && (Yb = Yb.filter((function(Lb) {
            return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
          }))), Qb.push.apply(Qb, Yb)
        }
        return Qb
      }

      function Yb(bb) {
        for (var Yb = 1; arguments.length > Yb; Yb++) {
          var Vb = null != arguments[Yb] ? arguments[Yb] : {};
          Yb % 2 ? Qb(Object(Vb), !0).forEach((function(Qb) {
            Lb(bb, Qb, Vb[Qb])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Vb)) : Qb(Object(Vb)).forEach((function(Lb) {
            Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Vb, Lb))
          }))
        }
        return bb
      }

      function Vb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        try {
          var rb = bb[Hb](Sb),
            fb = rb.value
        } catch (bb) {
          return void Qb(bb)
        }
        rb.done ? Lb(fb) : Promise.resolve(fb).then(Yb, Vb)
      }

      function Hb(bb) {
        return function() {
          var Lb = this,
            Qb = arguments;
          return new Promise((function(Yb, Hb) {
            var Sb = bb.apply(Lb, Qb);

            function rb(bb) {
              Vb(Sb, Yb, Hb, rb, fb, "next", bb)
            }

            function fb(bb) {
              Vb(Sb, Yb, Hb, rb, fb, "throw", bb)
            }
            rb(void 0)
          }))
        }
      }
      const Sb = ["type"];
      var rb = function(bb) {
          return bb[bb.DomContentLoaded = 0] = "DomContentLoaded", bb[bb.Load = 1] = "Load", bb[bb.FullSnapshot = 2] = "FullSnapshot", bb[bb.IncrementalSnapshot = 3] = "IncrementalSnapshot", bb[bb.Meta = 4] = "Meta", bb[bb.Custom = 5] = "Custom", bb[bb.Plugin = 6] = "Plugin", bb
        }({}),
        fb = function(bb) {
          return bb[bb.Mutation = 0] = "Mutation", bb[bb.MouseMove = 1] = "MouseMove", bb[bb.MouseInteraction = 2] = "MouseInteraction", bb[bb.Scroll = 3] = "Scroll", bb[bb.ViewportResize = 4] = "ViewportResize", bb[bb.Input = 5] = "Input", bb[bb.TouchMove = 6] = "TouchMove", bb[bb.MediaInteraction = 7] = "MediaInteraction", bb[bb.StyleSheetRule = 8] = "StyleSheetRule", bb[bb.CanvasMutation = 9] = "CanvasMutation", bb[bb.Font = 10] = "Font", bb[bb.Log = 11] = "Log", bb[bb.Drag = 12] = "Drag", bb[bb.StyleDeclaration = 13] = "StyleDeclaration", bb[bb.Selection = 14] = "Selection", bb[bb.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", bb[bb.CustomElement = 16] = "CustomElement", bb
        }({}),
        mb = function(bb) {
          return bb[bb.MouseUp = 0] = "MouseUp", bb[bb.MouseDown = 1] = "MouseDown", bb[bb.Click = 2] = "Click", bb[bb.ContextMenu = 3] = "ContextMenu", bb[bb.DblClick = 4] = "DblClick", bb[bb.Focus = 5] = "Focus", bb[bb.Blur = 6] = "Blur", bb[bb.TouchStart = 7] = "TouchStart", bb[bb.TouchMove_Departed = 8] = "TouchMove_Departed", bb[bb.TouchEnd = 9] = "TouchEnd", bb[bb.TouchCancel = 10] = "TouchCancel", bb
        }({}),
        Ab = function(bb) {
          return bb[bb.Mouse = 0] = "Mouse", bb[bb.Pen = 1] = "Pen", bb[bb.Touch = 2] = "Touch", bb
        }({}),
        Fb = function(bb) {
          return bb[bb["2D"] = 0] = "2D", bb[bb.WebGL = 1] = "WebGL", bb[bb.WebGL2 = 2] = "WebGL2", bb
        }({}),
        wb = function(bb) {
          return bb[bb.Play = 0] = "Play", bb[bb.Pause = 1] = "Pause", bb[bb.Seeked = 2] = "Seeked", bb[bb.VolumeChange = 3] = "VolumeChange", bb[bb.RateChange = 4] = "RateChange", bb
        }({}),
        Xb = function(bb) {
          return bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb
        }({});

      function Gb(bb, Lb) {
        return -1 !== bb.indexOf(Lb)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Tb = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Tb.source}`, "i"), new RegExp(Tb.source, "gi"), "0".repeat(32), "0".repeat(16);
      var kb = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        ib = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        ab = {};

      function lb(bb) {
        if (ab[bb]) return ab[bb];
        const Lb = function(bb) {
            var Lb, Qb;
            const Yb = null === (Lb = globalThis) || void 0 === Lb || null === (Lb = Lb.Zone) || void 0 === Lb || null === (Qb = Lb.__symbol__) || void 0 === Qb ? void 0 : Qb.call(Lb, bb);
            return Yb && globalThis[Yb] ? globalThis[Yb] : void 0
          }(bb) || globalThis[bb],
          Qb = Lb.prototype,
          Yb = bb in kb ? kb[bb] : void 0,
          Vb = Boolean(Yb && Yb.every((bb => {
            var Lb;
            return Boolean(null === (Lb = Object.getOwnPropertyDescriptor(Qb, bb)) || void 0 === Lb || null === (Lb = Lb.get) || void 0 === Lb ? void 0 : Lb.toString().includes("[native code]"))
          }))),
          Hb = bb in ib ? ib[bb] : void 0,
          Sb = Boolean(Hb && Hb.every((bb => {
            var Lb;
            return "function" == typeof Qb[bb] && (null === (Lb = Qb[bb]) || void 0 === Lb ? void 0 : Lb.toString().includes("[native code]"))
          })));
        if (Vb && Sb) return ab[bb] = Lb.prototype, Lb.prototype;
        const rb = document.createElement("iframe");
        rb.style.display = "none";
        let fb = !1;
        try {
          document.body.appendChild(rb);
          const Yb = rb.contentWindow;
          if (!Yb) return Lb.prototype;
          const Vb = Yb[bb].prototype;
          return Vb ? (Gb(mb = navigator.userAgent, "AppleWebKit") && !Gb(mb, "Chrome") && (rb.classList.add("rr-block", "ph-no-capture"), rb.setAttribute("__rrwebUntaintedPrototype", bb), fb = !0), ab[bb] = Vb) : Qb
        } catch (bb) {
          return Qb
        } finally {
          !fb && rb.parentNode && document.body.removeChild(rb)
        }
        var mb
      }
      var Nb = Object.create(null);

      function sb(bb, Lb, Qb) {
        var Yb;
        const Vb = Nb[bb],
          Hb = Vb[Qb];
        if (Hb) return Hb.call(Lb);
        const Sb = lb(bb),
          rb = null === (Yb = Object.getOwnPropertyDescriptor(Sb, Qb)) || void 0 === Yb ? void 0 : Yb.get;
        return rb ? (Vb[Qb] = rb, rb.call(Lb)) : Lb[Qb]
      }
      Nb.Node = Object.create(null), Nb.ShadowRoot = Object.create(null), Nb.MutationObserver = Object.create(null), Nb.Element = Object.create(null);
      var xb, zb = {};

      function Pb(bb, Lb, Qb) {
        const Yb = `${bb}.${String(Qb)}`;
        if (zb[Yb]) return zb[Yb].bind(Lb);
        const Vb = lb(bb)[Qb];
        return "function" != typeof Vb ? Lb[Qb] : (zb[Yb] = Vb, Vb.bind(Lb))
      }

      function gb() {
        return lb("MutationObserver").constructor
      }

      function Jb(bb, Lb, Qb) {
        try {
          if (!(Lb in bb)) return () => {};
          const Yb = bb[Lb],
            Vb = {
              next: Yb
            },
            Hb = Qb((function() {
              for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
              return Vb.next.apply(this, Lb)
            }));
          return "function" == typeof Hb && (Hb.prototype = Hb.prototype || {}, Object.defineProperties(Hb, {
            __rrweb_original__: {
              enumerable: !1,
              value: Yb
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Vb
            }
          })), bb[Lb] = Hb, () => {
            if (bb[Lb] === Hb) return void(bb[Lb] = Vb.next);
            const Qb = bb => {
              var Lb;
              return "function" == typeof bb ? null !== (Lb = bb.__rrweb_layer__) && void 0 !== Lb ? Lb : bb.__posthog_layer__ : void 0
            };
            let Yb = bb[Lb],
              Sb = Qb(Yb);
            for (; Sb;) {
              if (Sb.next === Hb) return void(Sb.next = Vb.next);
              Yb = Sb.next, Sb = Qb(Yb)
            }
          }
        } catch (bb) {
          return () => {}
        }
      }
      var eb = {
        childNodes: bb => sb("Node", bb, "childNodes"),
        parentNode: bb => sb("Node", bb, "parentNode"),
        parentElement: bb => sb("Node", bb, "parentElement"),
        textContent: bb => sb("Node", bb, "textContent"),
        isConnected(bb) {
          if (void 0 === xb) {
            var Lb;
            const bb = null === (Lb = Object.getOwnPropertyDescriptor(lb("Node"), "isConnected")) || void 0 === Lb ? void 0 : Lb.get;
            xb = (null == bb ? void 0 : bb.toString().includes("[native code]")) ? bb : null
          }
          return null == xb ? void 0 : xb.call(bb)
        },
        contains: (bb, Lb) => Pb("Node", bb, "contains")(Lb),
        getRootNode: bb => Pb("Node", bb, "getRootNode")(),
        host: bb => bb && "host" in bb ? sb("ShadowRoot", bb, "host") : null,
        styleSheets: bb => bb.styleSheets,
        shadowRoot: bb => bb && "shadowRoot" in bb ? sb("Element", bb, "shadowRoot") : null,
        querySelector: (bb, Lb) => Pb("Element", bb, "querySelector")(Lb),
        querySelectorAll: (bb, Lb) => Pb("Element", bb, "querySelectorAll")(Lb),
        mutationObserver: gb,
        patch: Jb
      };

      function Kb() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (bb) {}
        return Date.now()
      }
      var pb = 0,
        Mb = 0;

      function ob() {
        pb += 1
      }

      function jb() {
        return pb
      }

      function Ib(bb, Lb) {
        return (Lb !== pb || bb > 6e4) && (Mb += 1, !0)
      }
      var Eb = 0,
        Ob = 0,
        Bb = 0,
        hb = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        tb = null,
        Cb = null,
        qb = [],
        ub = 0,
        cb = 0,
        yb = {
          slowestBatchMs: 0
        },
        Wb = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Db(bb) {
        var Lb;
        (Eb += 1) > 1 || (hb = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, qb = [], ub = 0, Cb = (Lb = bb) && Lb > 0 ? Lb : null, Ob = Kb(), Bb = pb)
      }

      function Ub() {
        return 0 === Eb ? tb || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Eb -= 1) > 0 ? hb : (hb.durationMs = Kb() - Ob, hb.deferredStylesheetCount = ub, Wb.deferredCount += ub, Cb = null, Ib(hb.durationMs, Bb) ? hb : tb = hb)
      }

      function Zb(bb, Lb, Qb) {
        let Yb = bb.length;
        if (Qb >= 32) return Yb;
        for (let Vb = 0; bb.length > Vb; Vb++) {
          const Hb = bb[Vb];
          try {
            const bb = Hb.cssRules;
            if (bb && bb.length) Yb += Zb(bb, Lb, Qb + 1);
            else if (Lb && Hb.styleSheet) {
              const bb = Hb.styleSheet;
              if (!Lb.has(bb)) {
                Lb.add(bb);
                const Vb = bb.rules || bb.cssRules;
                Vb && (Yb += Zb(Vb, Lb, Qb + 1))
              }
            }
          } catch (bb) {}
        }
        return Yb
      }

      function nb(bb) {
        if (0 === Eb) return;
        const Lb = Zb(bb, null, 0);
        hb.cssRuleCount += Lb, cb > 0 && (hb.nonDeferrableCssRuleCount += Lb)
      }

      function vb(bb) {
        cb += 1;
        try {
          return bb()
        } finally {
          cb -= 1
        }
      }

      function Rb(bb) {
        Eb > 0 && (hb.stylesheetMs += bb)
      }

      function db(bb) {
        if (0 === Eb || null === Cb) return !1;
        const Lb = hb.cssRuleCount - hb.nonDeferrableCssRuleCount;
        return Lb >= Cb || Lb + function(bb) {
          try {
            const Lb = bb && (bb.rules || bb.cssRules);
            if (!Lb) return 0;
            const Qb = new WeakSet;
            return Qb.add(bb), Zb(Lb, Qb, 0)
          } catch (bb) {
            return 0
          }
        }(bb) > Cb
      }

      function bL() {
        const bb = qb;
        return qb = [], bb
      }

      function LL() {
        Wb.failedCount += 1
      }

      function QL(bb) {
        bb > 0 && (Wb.abandonedCount += bb)
      }

      function YL(bb) {
        return YL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
          return typeof bb
        } : function(bb) {
          return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
        }, YL(bb)
      }

      function VL(bb, Lb, Qb) {
        return (Lb = function(bb) {
          var Lb = function(bb) {
            if ("object" != YL(bb) || !bb) return bb;
            var Lb = bb[Symbol.toPrimitive];
            if (void 0 !== Lb) {
              var Qb = Lb.call(bb, "string");
              if ("object" != YL(Qb)) return Qb;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(bb)
          }(bb);
          return "symbol" == YL(Lb) ? Lb : Lb + ""
        }(Lb)) in bb ? Object.defineProperty(bb, Lb, {
          value: Qb,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : bb[Lb] = Qb, bb
      }

      function HL(bb) {
        return bb.nodeType === bb.ELEMENT_NODE
      }

      function SL(bb) {
        const Lb = bb && "host" in bb && "mode" in bb && eb.host(bb) || null;
        return Boolean(Lb && "shadowRoot" in Lb && eb.shadowRoot(Lb) === bb)
      }

      function rL(bb) {
        return "[object ShadowRoot]" === {}.toString.call(bb)
      }

      function fL(bb) {
        return bb.includes(" background-clip: text;") && !bb.includes(" -webkit-background-clip: text;") && (bb = bb.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), bb
      }

      function mL(bb) {
        const {
          cssText: Lb
        } = bb;
        if (3 > Lb.split('"').length) return Lb;
        const Qb = ["@import", `url(${JSON.stringify(bb.href)})`];
        return "" === bb.layerName ? Qb.push("layer") : bb.layerName && Qb.push(`layer(${bb.layerName})`), bb.supportsText && Qb.push(`supports(${bb.supportsText})`), bb.media.length && Qb.push(bb.media.mediaText), Qb.join(" ") + ";"
      }
      var AL = 0;

      function FL(bb) {
        const Lb = 0 === AL,
          Qb = Lb ? Kb() : 0;
        AL += 1;
        try {
          const Lb = bb.rules || bb.cssRules;
          if (!Lb) return null;
          nb(Lb);
          let Qb = bb.href;
          return !Qb && bb.ownerNode && (Qb = bb.ownerNode.baseURI), fL(Array.from(Lb, (bb => wL(bb, Qb))).join(""))
        } catch (bb) {
          return null
        } finally {
          AL -= 1, Lb && Rb(Kb() - Qb)
        }
      }

      function wL(bb, Lb) {
        if (GL(bb)) {
          let Lb;
          try {
            Lb = FL(bb.styleSheet) || mL(bb)
          } catch (Qb) {
            Lb = bb.cssText
          }
          try {
            var Qb;
            if (Lb && (null === (Qb = bb.styleSheet) || void 0 === Qb ? void 0 : Qb.href)) return pL(Lb, bb.styleSheet.href)
          } catch (bb) {}
          return Lb
        } {
          let Qb = bb.cssText;
          return TL(bb) && bb.selectorText.includes(":") && (Qb = XL(Qb)), Lb ? pL(Qb, Lb) : Qb
        }
      }

      function XL(bb) {
        return bb.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function GL(bb) {
        return "styleSheet" in bb
      }

      function TL(bb) {
        return "selectorText" in bb
      }
      var kL = /^-?[A-Za-z_][\w-]*$/,
        iL = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var aL = class {
        constructor() {
          VL(this, "idNodeMap", new Map), VL(this, "nodeMetaMap", new WeakMap)
        }
        getId(bb) {
          var Lb, Qb;
          return bb && null !== (Lb = null === (Qb = this.getMeta(bb)) || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Lb ? Lb : -1
        }
        RSb(bb) {
          return this.idNodeMap.get(bb) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(bb) {
          return this.nodeMetaMap.get(bb) || null
        }
        removeNodeFromMap(bb) {
          const Lb = this.getId(bb);
          if (this.idNodeMap.delete(Lb), bb.childNodes && bb.childNodes.forEach((bb => this.removeNodeFromMap(bb))), HL(bb)) {
            const Lb = eb.shadowRoot(bb);
            Lb && this.removeNodeFromMap(Lb), "IFRAME" === bb.nodeName && bb.contentDocument && this.removeNodeFromMap(bb.contentDocument)
          }
        }
        has(bb) {
          return this.idNodeMap.has(bb)
        }
        hasNode(bb) {
          return this.nodeMetaMap.has(bb)
        }
        add(bb, Lb) {
          this.idNodeMap.set(Lb.id, bb), this.nodeMetaMap.set(bb, Lb)
        }
        replace(bb, Lb) {
          const Qb = this.RSb(bb);
          if (Qb) {
            const bb = this.nodeMetaMap.get(Qb);
            bb && this.nodeMetaMap.set(Lb, bb)
          }
          this.idNodeMap.set(bb, Lb)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function lL(bb) {
        let {
          element: Lb,
          maskInputOptions: Qb,
          tagName: Yb,
          type: Vb,
          value: Hb,
          maskInputFn: Sb
        } = bb, rb = Hb || "";
        const fb = Vb && NL(Vb);
        return (Qb[Yb.toLowerCase()] || fb && Qb[fb]) && (rb = Sb ? Sb(rb, Lb) : "*".repeat(rb.length)), rb
      }

      function NL(bb) {
        return bb.toLowerCase()
      }
      var sL = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function xL(bb) {
        let {
          element: Lb,
          name: Qb,
          value: Yb,
          maskAllElementAttributes: Vb,
          maskAttributeFn: Hb,
          isGenerated: Sb = !1
        } = bb;
        return Yb ? Vb ? Sb && sL.has(NL(Qb)) ? Yb : "*".repeat(Yb.length) : Hb ? Hb(Qb, Yb, Lb) : Yb : Yb
      }
      var zL = "__rrweb_original__";

      function PL(bb) {
        try {
          const Lb = bb.type;
          return bb.hasAttribute("data-rr-is-password") ? "password" : Lb ? NL(Lb) : null
        } catch (bb) {
          return null
        }
      }
      var gL = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        JL = /^(?:[a-z+]+:)?\/\//i,
        eL = /^www\..*/i,
        KL = /^(data:)([^,]*),(.*)/i;

      function pL(bb, Lb) {
        return (bb || "").replace(gL, ((bb, Qb, Yb, Vb, Hb, Sb) => {
          const rb = Yb || Hb || Sb,
            fb = Qb || Vb || "";
          if (!rb) return bb;
          if (JL.test(rb) || eL.test(rb)) return `url(${fb}${rb}${fb})`;
          if (KL.test(rb)) return `url(${fb}${rb}${fb})`;
          if ("/" === rb[0]) return `url(${fb}${function(bb){let Lb="";return Lb=bb.indexOf("//")>-1?bb.split("/").slice(0,3).join("/"):bb.split("/")[0],Lb=Lb.split("?")[0],Lb}(Lb)+rb}${fb})`;
          const mb = Lb.split("/"),
            Ab = rb.split("/");
          mb.pop();
          for (const Lb of Ab) "." !== Lb && (".." === Lb ? mb.pop() : mb.push(Lb));
          return `url(${fb}${mb.join("/")}${fb})`
        }))
      }
      var ML, oL, jL = new Map,
        IL = 1,
        EL = new RegExp("[^a-z0-9-_:]");

      function OL() {
        return IL++
      }
      var BL = !1,
        hL = /^[^ \t\n\r\u000c]+/,
        tL = /^[, \t\n\r\u000c]+/,
        CL = new WeakMap;

      function qL(bb, Lb) {
        return Lb && "" !== Lb.trim() ? uL(bb, Lb) : Lb
      }

      function uL(bb, Lb) {
        let Qb = CL.get(bb);
        if (Qb || (Qb = bb.createElement("a"), CL.set(bb, Qb)), Lb) {
          if (Lb.startsWith("blob:") || Lb.startsWith("data:")) return Lb
        } else Lb = "";
        return Qb.setAttribute("href", Lb), Qb.href
      }

      function cL(bb, Lb) {
        return (null == Lb ? void 0 : Lb.maxBase64ImageLength) ? function(bb, Lb) {
          return Lb && bb.length > Lb ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : bb
        }(bb, Lb.maxBase64ImageLength) : bb
      }

      function yL(bb, Lb, Qb, Yb, Vb, Hb) {
        if (!Yb) return Yb;
        if ("src" === Qb || "href" === Qb && ("use" !== Lb || "#" !== Yb[0])) {
          if ("link" === Lb && Vb) {
            var Sb;
            const bb = null === (Sb = Vb.sheet) || void 0 === Sb ? void 0 : Sb.href;
            if (bb) return bb
          }
          const Qb = qL(bb, Yb);
          if (Qb.startsWith("data:")) {
            if ("img" === Lb && Vb) {
              let bb = Qb;
              return ((null == Hb ? void 0 : Hb.type) || void 0 !== (null == Hb ? void 0 : Hb.quality)) && (bb = function(bb, Lb, Qb, Yb) {
                if (1e5 > Lb.length) return Lb;
                if (!bb.complete || 0 === bb.naturalWidth) return Lb;
                if (bb.naturalWidth > 4096 || bb.naturalHeight > 4096) return Lb;
                const Vb = jL.get(Lb);
                if (Vb && Vb.type === Qb && Vb.quality === Yb) return Vb.result;
                try {
                  const Vb = document.createElement("canvas");
                  Vb.width = bb.naturalWidth, Vb.height = bb.naturalHeight;
                  const Hb = Vb.getContext("2d");
                  if (!Hb) return Lb;
                  Hb.drawImage(bb, 0, 0);
                  const Sb = Vb.toDataURL(Qb || "image/webp", null != Yb ? Yb : .4),
                    rb = Lb.length > Sb.length ? Sb : Lb;
                  if (jL.size >= 10) {
                    const bb = jL.keys().next().value;
                    void 0 !== bb && jL.delete(bb)
                  }
                  return jL.set(Lb, {
                    type: Qb,
                    quality: Yb,
                    result: rb
                  }), rb
                } catch (bb) {
                  return Lb
                }
              }(Vb, Qb, Hb.type, Hb.quality)), cL(bb, Hb)
            }
            if ("image" === Lb) return cL(Qb, Hb)
          }
          return Qb
        }
        if ("xlink:href" === Qb && "#" !== Yb[0]) {
          const Qb = qL(bb, Yb);
          return "image" === Lb && Qb.startsWith("data:") ? cL(Qb, Hb) : Qb
        }
        return "background" !== Qb || "table" !== Lb && "td" !== Lb && "th" !== Lb ? "srcset" === Qb ? function(bb, Lb) {
          if ("" === Lb.trim()) return Lb;
          let Qb = 0;

          function Yb(bb) {
            let Yb;
            const Vb = bb.exec(Lb.substring(Qb));
            return Vb ? (Yb = Vb[0], Qb += Yb.length, Yb) : ""
          }
          const Vb = [];
          for (; Yb(tL), Lb.length > Qb;) {
            let Hb = Yb(hL);
            if ("," === Hb.slice(-1)) Hb = qL(bb, Hb.substring(0, Hb.length - 1)), Vb.push(Hb);
            else {
              let Yb = "";
              Hb = qL(bb, Hb);
              let Sb = !1;
              for (;;) {
                const bb = Lb.charAt(Qb);
                if ("" === bb) {
                  Vb.push((Hb + Yb).trim());
                  break
                }
                if (Sb) ")" === bb && (Sb = !1);
                else {
                  if ("," === bb) {
                    Qb += 1, Vb.push((Hb + Yb).trim());
                    break
                  }
                  "(" === bb && (Sb = !0)
                }
                Yb += bb, Qb += 1
              }
            }
          }
          return Vb.join(", ")
        }(bb, Yb) : "style" === Qb ? pL(Yb, uL(bb)) : "object" === Lb && "data" === Qb ? qL(bb, Yb) : Yb : qL(bb, Yb)
      }

      function WL(bb, Lb, Qb) {
        return ("video" === bb || "audio" === bb) && "autoplay" === NL(Lb)
      }

      function DL(bb) {
        return "string" == typeof bb && NL(bb).split(/\s+/).includes("stylesheet")
      }

      function UL(bb, Lb, Qb) {
        if (!bb) return !1;
        if (bb.nodeType !== bb.ELEMENT_NODE) return !!Qb && UL(eb.parentNode(bb), Lb, Qb);
        for (let Yb = bb.classList.length; Yb--;)
          if (Lb.test(bb.classList[Yb])) return !0;
        return !!Qb && UL(eb.parentNode(bb), Lb, Qb)
      }

      function ZL(bb, Lb, Qb, Yb) {
        let Vb;
        if (HL(bb)) {
          if (Vb = bb, !eb.childNodes(Vb).length) return !1
        } else {
          if (null === eb.parentElement(bb)) return !1;
          Vb = eb.parentElement(bb)
        }
        try {
          if ("string" == typeof Lb) {
            if (Yb) {
              if (Vb.closest(`.${Lb}`)) return !0
            } else if (Vb.classList.contains(Lb)) return !0
          } else if (UL(Vb, Lb, Yb)) return !0;
          if (Qb)
            if (Yb) {
              if (Vb.closest(Qb)) return !0
            } else if (Vb.matches(Qb)) return !0
        } catch (bb) {}
        return !1
      }

      function nL(bb, Lb, Qb) {
        const Yb = bb.removeEventListener;
        "function" == typeof Yb && Yb.call(bb, Lb, Qb)
      }
      var vL = new Map;

      function RL(bb, Lb) {
        return Array.from(bb.styleSheets).find((bb => bb.href === Lb))
      }

      function dL(bb) {
        return null == bb ? "" : bb.toLowerCase()
      }
      var bQ = !1,
        LQ = !1;

      function QQ(bb, Lb) {
        const {
          doc: Qb,
          mirror: Yb,
          blockClass: Vb,
          blockSelector: Hb,
          maskTextClass: Sb,
          maskTextSelector: rb,
          skipChild: fb = !1,
          inlineStylesheet: mb = !0,
          maskInputOptions: Ab = {},
          maskTextFn: Fb,
          maskInputFn: wb,
          maskAllElementAttributes: Gb = !1,
          maskAttributeFn: Tb,
          slimDOMOptions: kb,
          dataURLOptions: ib = {},
          inlineImages: ab = !1,
          recordCanvas: lb = !1,
          canvasMaskingConfigured: Nb,
          onSerialize: sb,
          onIframeLoad: xb,
          iframeLoadTimeout: zb = 5e3,
          onIframeListenerRegistered: Pb,
          onStylesheetLoad: gb,
          stylesheetLoadTimeout: Jb = 5e3,
          keepIframeSrcFn: Kb = () => !1,
          newlyAddedElement: pb = !1,
          depth: Mb = 0,
          maxDepth: ob = 50
        } = Lb;
        let {
          needsMask: jb
        } = Lb, {
          preserveWhiteSpace: Ib = !0
        } = Lb;
        if (Mb >= ob) return LQ = !0, bQ || (bQ = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${ob}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        jb || (jb = ZL(bb, Sb, rb, void 0 === jb)), Eb > 0 && (hb.nodeCount += 1);
        const Ob = function(bb, Lb) {
          const {
            doc: Qb,
            mirror: Yb,
            blockClass: Vb,
            blockSelector: Hb,
            needsMask: Sb,
            inlineStylesheet: rb,
            maskInputOptions: fb = {},
            maskTextFn: mb,
            maskInputFn: Ab,
            maskAllElementAttributes: Fb = !1,
            maskAttributeFn: wb,
            dataURLOptions: Gb = {},
            inlineImages: Tb,
            recordCanvas: kb,
            canvasMaskingConfigured: ib,
            keepIframeSrcFn: ab,
            newlyAddedElement: lb = !1
          } = Lb, Nb = function(bb, Lb) {
            if (!Lb.hasNode(bb)) return;
            const Qb = Lb.getId(bb);
            return 1 === Qb ? void 0 : Qb
          }(Qb, Yb);
          switch (bb.nodeType) {
            case bb.DOCUMENT_NODE:
              return "CSS1Compat" !== bb.compatMode ? {
                type: Xb.Document,
                childNodes: [],
                compatMode: bb.compatMode
              } : {
                type: Xb.Document,
                childNodes: []
              };
            case bb.DOCUMENT_TYPE_NODE:
              return {
                type: Xb.DocumentType, name: bb.name, publicId: bb.publicId, systemId: bb.systemId, rootId: Nb
              };
            case bb.ELEMENT_NODE:
              return function(bb, Lb) {
                const {
                  doc: Qb,
                  blockClass: Yb,
                  blockSelector: Vb,
                  inlineStylesheet: Hb,
                  maskInputOptions: Sb = {},
                  maskInputFn: rb,
                  maskAllElementAttributes: fb = !1,
                  maskAttributeFn: mb,
                  dataURLOptions: Ab = {},
                  inlineImages: Fb,
                  recordCanvas: wb,
                  canvasMaskingConfigured: Gb,
                  keepIframeSrcFn: Tb,
                  newlyAddedElement: kb = !1,
                  rootId: ib
                } = Lb, ab = function(bb, Lb, Qb) {
                  try {
                    if ("string" == typeof Lb) {
                      if (bb.classList.contains(Lb)) return !0
                    } else
                      for (let Qb = bb.classList.length; Qb--;)
                        if (Lb.test(bb.classList[Qb])) return !0;
                    if (Qb) return bb.matches(Qb)
                  } catch (bb) {}
                  return !1
                }(bb, Yb, Vb), lb = function(bb) {
                  if (bb instanceof HTMLFormElement) return "form";
                  const Lb = NL(bb.tagName);
                  return EL.test(Lb) ? "div" : Lb
                }(bb), Nb = new Set;
                let sb = {};
                const xb = bb.attributes.length;
                for (let Xb = 0; xb > Xb; Xb++) {
                  const Lb = bb.attributes[Xb];
                  WL(lb, Lb.name) || (sb[Lb.name] = yL(Qb, lb, NL(Lb.name), Lb.value, bb, Ab))
                }
                if ("link" === lb && Hb && !ab && DL(sb.rel)) {
                  let Lb = bb.sheet;
                  if (!Lb) {
                    const Yb = function(bb) {
                      return bb.href
                    }(bb);
                    Yb && (Lb = RL(Qb, Yb), !Lb && Yb.includes(".css")) && (Lb = RL(Qb, window.location.origin + "/" + Yb.replace(window.location.href, "")))
                  }
                  let Yb = null;
                  Lb && (db(Lb) ? Eb > 0 && (qb.push(bb), ub += 1) : Yb = FL(Lb)), Yb && (delete sb.rel, delete sb.href, sb._cssText = Yb)
                }
                var zb;
                if ("style" === lb && bb.sheet && !(bb.innerText || eb.textContent(bb) || "").trim().length) {
                  const Lb = vb((() => FL(bb.sheet)));
                  Lb && (sb._cssText = Lb)
                }
                if ("input" === lb || "textarea" === lb || "select" === lb) {
                  const Lb = bb.value,
                    Qb = bb.checked;
                  "radio" !== sb.type && "checkbox" !== sb.type && "submit" !== sb.type && "button" !== sb.type && Lb ? sb.value = lL({
                    element: bb,
                    type: PL(bb),
                    tagName: lb,
                    value: Lb,
                    maskInputOptions: Sb,
                    maskInputFn: rb
                  }) : Qb && (sb.checked = Qb)
                }
                if ("option" === lb && (bb.selected && !Sb.select ? sb.selected = !0 : delete sb.selected), "dialog" === lb && bb.open) {
                  try {
                    sb.rr_open_mode = bb.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (bb) {
                    sb.rr_open_mode = "modal", sb.ph_rr_could_not_detect_modal = !0
                  }
                  Nb.add("rr_open_mode")
                }
                if ("canvas" === lb && wb && !(null == Gb ? void 0 : Gb())) try {
                  if ("2d" === bb.__context)(function(bb) {
                    const Lb = bb.getContext("2d");
                    if (!Lb) return !0;
                    for (let Qb = 0; bb.width > Qb; Qb += 50)
                      for (let Yb = 0; bb.height > Yb; Yb += 50) {
                        const Vb = Lb.getImageData,
                          Hb = zL in Vb ? Vb[zL] : Vb;
                        let Sb;
                        try {
                          Sb = Hb.call(Lb, Qb, Yb, Math.min(50, bb.width - Qb), Math.min(50, bb.height - Yb))
                        } catch (bb) {
                          return !1
                        }
                        if (new Uint32Array(Sb.data.buffer).some((bb => 0 !== bb))) return !1
                      }
                    return !0
                  })(bb) || (sb.rr_dataURL = bb.toDataURL(Ab.type, Ab.quality));
                  else if (!("__context" in bb)) {
                    const Lb = bb.toDataURL(Ab.type, Ab.quality),
                      Yb = Qb.createElement("canvas");
                    Yb.width = bb.width, Yb.height = bb.height, Lb !== Yb.toDataURL(Ab.type, Ab.quality) && (sb.rr_dataURL = Lb)
                  }
                } catch (bb) {
                  "SecurityError" === (null == (zb = bb) ? void 0 : zb.name) ? BL || (BL = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", zb)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", zb)
                }
                let Pb, gb = !1;
                if ("img" === lb && Fb) {
                  ML || (ML = Qb.createElement("canvas"), oL = ML.getContext("2d"));
                  const Lb = bb,
                    Yb = Lb.currentSrc || Lb.getAttribute("src") || "<unknown-src>",
                    Vb = Lb.crossOrigin,
                    Hb = (Lb, Qb) => gb ? xL({
                      element: bb,
                      name: Lb,
                      value: Qb,
                      maskAllElementAttributes: fb,
                      maskAttributeFn: mb
                    }) : Qb,
                    Sb = () => {
                      nL(Lb, "load", Sb);
                      try {
                        ML.width = Lb.naturalWidth, ML.height = Lb.naturalHeight, oL.drawImage(Lb, 0, 0);
                        const bb = ML.toDataURL(Ab.type, Ab.quality);
                        sb.rr_dataURL = Hb("rr_dataURL", bb)
                      } catch (bb) {
                        if ("anonymous" !== Lb.crossOrigin) return Lb.crossOrigin = "anonymous", void(Lb.complete && 0 !== Lb.naturalWidth ? Sb() : Lb.addEventListener("load", Sb));
                        console.warn(`Cannot inline img src=${Yb}! Error: ${bb}`)
                      }
                      "anonymous" === Lb.crossOrigin && (Vb ? sb.crossOrigin = Hb("crossOrigin", Vb) : Lb.removeAttribute("crossorigin"))
                    };
                  Lb.complete && 0 !== Lb.naturalWidth ? Sb() : Lb.addEventListener("load", Sb)
                }
                if ("audio" === lb || "video" === lb) {
                  const Lb = sb;
                  Lb.rr_mediaState = bb.paused ? "paused" : "played", Nb.add("rr_mediaState"), Lb.rr_mediaCurrentTime = bb.currentTime, Lb.rr_mediaPlaybackRate = bb.playbackRate, Lb.rr_mediaMuted = bb.muted, Lb.rr_mediaLoop = bb.loop, Lb.rr_mediaVolume = bb.volume
                }
                if (kb || (bb.scrollLeft && (sb.rr_scrollLeft = bb.scrollLeft), bb.scrollTop && (sb.rr_scrollTop = bb.scrollTop)), ab) {
                  var Jb, Kb, pb;
                  const {
                    width: Lb,
                    height: Yb,
                    left: Vb,
                    top: Hb
                  } = bb.getBoundingClientRect(), Sb = null === (Jb = Qb.defaultView) || void 0 === Jb ? void 0 : Jb.getComputedStyle(bb);
                  sb = {
                    class: sb.class,
                    rr_width: `${Lb}px`,
                    rr_height: `${Yb}px`,
                    rr_left: `${Math.floor(Vb+((null===(Kb=Qb.defaultView)||void 0===Kb?void 0:Kb.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Hb+((null===(pb=Qb.defaultView)||void 0===pb?void 0:pb.scrollY)||0))}px`
                  }, Nb.add("rr_width"), Nb.add("rr_height"), Nb.add("rr_left"), Nb.add("rr_top"), Sb && (sb.rr_position = Sb.position || "static", Nb.add("rr_position"), Sb.transform && "none" !== Sb.transform && (sb.rr_transform = Sb.transform, Nb.add("rr_transform")), Sb.display && Sb.display.startsWith("inline") && (sb.rr_display = Sb.display, Nb.add("rr_display")))
                }
                if ("iframe" !== lb || Tb(sb.src) || (bb.contentDocument || (sb.rr_src = sb.src), delete sb.src), fb || mb)
                  for (const [Xb, eb] of Object.entries(sb)) "string" != typeof eb && null !== eb || (sb[Xb] = xL({
                    element: bb,
                    name: Xb,
                    value: eb,
                    maskAllElementAttributes: fb,
                    maskAttributeFn: mb,
                    isGenerated: Nb.has(Xb)
                  }));
                gb = !0;
                try {
                  customElements.get(lb) && (Pb = !0)
                } catch (bb) {}
                return {
                  type: Xb.Element,
                  tagName: lb,
                  attributes: sb,
                  childNodes: [],
                  isSVG: (Mb = bb, Boolean("svg" === Mb.tagName || Mb.ownerSVGElement) || void 0),
                  needBlock: ab,
                  rootId: ib,
                  isCustom: Pb
                };
                var Mb
              }(bb, {
                doc: Qb,
                blockClass: Vb,
                blockSelector: Hb,
                inlineStylesheet: rb,
                maskInputOptions: fb,
                maskInputFn: Ab,
                maskAllElementAttributes: Fb,
                maskAttributeFn: wb,
                dataURLOptions: Gb,
                inlineImages: Tb,
                recordCanvas: kb,
                canvasMaskingConfigured: ib,
                keepIframeSrcFn: ab,
                newlyAddedElement: lb,
                rootId: Nb
              });
            case bb.TEXT_NODE:
              return function(bb, Lb) {
                const {
                  needsMask: Qb,
                  maskTextFn: Yb,
                  rootId: Vb
                } = Lb, Hb = eb.parentNode(bb), Sb = Hb && Hb.tagName;
                let rb = eb.textContent(bb);
                const fb = "STYLE" === Sb || void 0,
                  mb = "SCRIPT" === Sb || void 0;
                if (fb && rb) {
                  try {
                    var Ab;
                    if (bb.nextSibling || bb.previousSibling);
                    else if (db(Hb.sheet));
                    else if (null === (Ab = Hb.sheet) || void 0 === Ab ? void 0 : Ab.cssRules) {
                      const bb = FL(Hb.sheet);
                      bb && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(bb) && (rb = bb)
                    }
                  } catch (Lb) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Lb}`, bb)
                  }
                  rb = pL(rb, uL(Lb.doc))
                }
                return mb && (rb = "SCRIPT_PLACEHOLDER"), !fb && !mb && rb && Qb && (rb = Yb ? Yb(rb, eb.parentElement(bb)) : rb.replace(/[\S]/g, "*")), {
                  type: Xb.Text,
                  textContent: rb || "",
                  isStyle: fb,
                  rootId: Vb
                }
              }(bb, {
                doc: Qb,
                needsMask: Sb,
                maskTextFn: mb,
                rootId: Nb
              });
            case bb.CDATA_SECTION_NODE:
              return {
                type: Xb.CDATA, textContent: "", rootId: Nb
              };
            case bb.COMMENT_NODE:
              return {
                type: Xb.Comment, textContent: eb.textContent(bb) || "", rootId: Nb
              };
            default:
              return !1
          }
        }(bb, {
          doc: Qb,
          mirror: Yb,
          blockClass: Vb,
          blockSelector: Hb,
          needsMask: jb,
          inlineStylesheet: mb,
          maskInputOptions: Ab,
          maskTextFn: Fb,
          maskInputFn: wb,
          maskAllElementAttributes: Gb,
          maskAttributeFn: Tb,
          dataURLOptions: ib,
          inlineImages: ab,
          recordCanvas: lb,
          canvasMaskingConfigured: Nb,
          keepIframeSrcFn: Kb,
          newlyAddedElement: pb
        });
        if (!Ob) return console.warn(bb, "not serialized"), null;
        let Bb;
        Bb = Yb.hasNode(bb) ? Yb.getId(bb) : function(bb, Lb) {
          if (Lb.comment && bb.type === Xb.Comment) return !0;
          if (bb.type === Xb.Element) {
            if (Lb.script && ("script" === bb.tagName || "link" === bb.tagName && ("preload" === bb.attributes.rel && "script" === bb.attributes.as || "modulepreload" === bb.attributes.rel) || "link" === bb.tagName && "prefetch" === bb.attributes.rel && "string" == typeof bb.attributes.href && "js" === function(bb) {
                var Lb;
                let Qb;
                try {
                  Qb = new URL(bb, window.location.href)
                } catch (bb) {
                  return null
                }
                const Yb = Qb.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Lb = null == Yb ? void 0 : Yb[1]) && void 0 !== Lb ? Lb : null
              }(bb.attributes.href))) return !0;
            if (Lb.headFavicon && ("link" === bb.tagName && "shortcut icon" === bb.attributes.rel || "meta" === bb.tagName && (dL(bb.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === dL(bb.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(dL(bb.attributes.rel))))) return !0;
            if ("meta" === bb.tagName) {
              if (Lb.headMetaDescKeywords && dL(bb.attributes.name).match(/^description|keywords$/)) return !0;
              if (Lb.headMetaSocial && (dL(bb.attributes.property).match(/^(og|twitter|fb):/) || dL(bb.attributes.name).match(/^(og|twitter):/) || "pinterest" === dL(bb.attributes.name))) return !0;
              if (Lb.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(dL(bb.attributes.name))) return !0;
              if (Lb.headMetaHttpEquiv && void 0 !== bb.attributes["http-equiv"]) return !0;
              if (Lb.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(dL(bb.attributes.name)) || dL(bb.attributes.property).match(/^article:/) || dL(bb.attributes.property).match(/^product:/))) return !0;
              if (Lb.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(dL(bb.attributes.name))) return !0
            }
          }
          return !1
        }(Ob, kb) || !Ib && Ob.type === Xb.Text && !Ob.isStyle && !Ob.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : OL();
        const tb = Object.assign(Ob, {
          id: Bb
        });
        if (Yb.add(bb, tb), -2 === Bb) return null;
        sb && sb(bb);
        let Cb = !fb;
        if (tb.type === Xb.Element) {
          Cb = Cb && !tb.needBlock, delete tb.needBlock;
          const Lb = eb.shadowRoot(bb);
          Lb && rL(Lb) && (tb.isShadowHost = !0)
        }
        if ((tb.type === Xb.Document || tb.type === Xb.Element) && Cb) {
          kb.headWhitespace && tb.type === Xb.Element && "head" === tb.tagName && (Ib = !1);
          const Lb = {
            doc: Qb,
            mirror: Yb,
            blockClass: Vb,
            blockSelector: Hb,
            needsMask: jb,
            maskTextClass: Sb,
            maskTextSelector: rb,
            skipChild: fb,
            inlineStylesheet: mb,
            maskInputOptions: Ab,
            maskTextFn: Fb,
            maskInputFn: wb,
            maskAllElementAttributes: Gb,
            maskAttributeFn: Tb,
            slimDOMOptions: kb,
            dataURLOptions: ib,
            inlineImages: ab,
            recordCanvas: lb,
            canvasMaskingConfigured: Nb,
            preserveWhiteSpace: Ib,
            onSerialize: sb,
            onIframeLoad: xb,
            iframeLoadTimeout: zb,
            onIframeListenerRegistered: Pb,
            onStylesheetLoad: gb,
            stylesheetLoadTimeout: Jb,
            keepIframeSrcFn: Kb,
            depth: Mb + 1,
            maxDepth: ob
          };
          if (tb.type === Xb.Element && "textarea" === tb.tagName && void 0 !== tb.attributes.value);
          else
            for (const Qb of Array.from(eb.childNodes(bb))) {
              const bb = QQ(Qb, Lb);
              bb && tb.childNodes.push(bb)
            }
          let pb = null;
          if (HL(bb) && (pb = eb.shadowRoot(bb)))
            for (const bb of Array.from(eb.childNodes(pb))) {
              const Qb = QQ(bb, Lb);
              Qb && (rL(pb) && (Qb.isShadow = !0), tb.childNodes.push(Qb))
            }
        }
        const cb = eb.parentNode(bb);
        if (cb && SL(cb) && rL(cb) && (tb.isShadow = !0), tb.type === Xb.Element && "iframe" === tb.tagName) {
          const Lb = function(bb, Lb, Qb) {
            const Yb = () => {},
              Vb = bb.contentWindow;
            if (!Vb) return Yb;
            let Hb;
            try {
              Hb = Vb.document.readyState
            } catch (bb) {
              return Yb
            }
            const Sb = () => Lb();
            if ("complete" !== Hb) {
              let Yb = !1,
                Vb = null;
              const Hb = () => {
                  Yb || (Yb = !0, null !== Vb && (clearTimeout(Vb), Vb = null), nL(bb, "load", rb), bb.addEventListener("load", Sb), Lb())
                },
                rb = () => Hb();
              return Vb = setTimeout(Hb, Qb), bb.addEventListener("load", rb), () => {
                null !== Vb && (clearTimeout(Vb), Vb = null), Yb ? nL(bb, "load", Sb) : (Yb = !0, nL(bb, "load", rb))
              }
            }
            const rb = "about:blank";
            let fb;
            try {
              fb = Vb.location.href
            } catch (bb) {
              return Yb
            }
            if (fb !== rb || bb.src === rb || "" === bb.src) {
              const Qb = setTimeout(Lb, 0);
              return bb.addEventListener("load", Sb), () => {
                clearTimeout(Qb), nL(bb, "load", Sb)
              }
            }
            return bb.addEventListener("load", Sb), () => {
              nL(bb, "load", Sb)
            }
          }(bb, (() => {
            const Lb = bb.contentDocument;
            if (Lb && xb) {
              const Qb = QQ(Lb, {
                doc: Lb,
                mirror: Yb,
                blockClass: Vb,
                blockSelector: Hb,
                needsMask: jb,
                maskTextClass: Sb,
                maskTextSelector: rb,
                skipChild: !1,
                inlineStylesheet: mb,
                maskInputOptions: Ab,
                maskTextFn: Fb,
                maskInputFn: wb,
                maskAllElementAttributes: Gb,
                maskAttributeFn: Tb,
                slimDOMOptions: kb,
                dataURLOptions: ib,
                inlineImages: ab,
                recordCanvas: lb,
                canvasMaskingConfigured: Nb,
                preserveWhiteSpace: Ib,
                onSerialize: sb,
                onIframeLoad: xb,
                iframeLoadTimeout: zb,
                onIframeListenerRegistered: Pb,
                onStylesheetLoad: gb,
                stylesheetLoadTimeout: Jb,
                keepIframeSrcFn: Kb,
                depth: Mb + 1,
                maxDepth: ob
              });
              Qb && xb(bb, Qb)
            }
          }), zb);
          null == Pb || Pb(bb, Lb)
        }
        return tb.type === Xb.Element && "link" === tb.tagName && DL(tb.attributes.rel) && function(Lb, fb, Xb) {
          if (vL.has(Lb)) return;
          let Pb;
          try {
            Pb = Lb.sheet
          } catch (bb) {
            return
          }
          if (Pb) return;
          const eb = new AbortController;
          let pb = !1;
          const Eb = () => {
              if (!pb) {
                pb = !0;
                try {
                  (() => {
                    if (gb) {
                      const Lb = QQ(bb, {
                        doc: Qb,
                        mirror: Yb,
                        blockClass: Vb,
                        blockSelector: Hb,
                        needsMask: jb,
                        maskTextClass: Sb,
                        maskTextSelector: rb,
                        skipChild: !1,
                        inlineStylesheet: mb,
                        maskInputOptions: Ab,
                        maskTextFn: Fb,
                        maskInputFn: wb,
                        maskAllElementAttributes: Gb,
                        maskAttributeFn: Tb,
                        slimDOMOptions: kb,
                        dataURLOptions: ib,
                        inlineImages: ab,
                        recordCanvas: lb,
                        canvasMaskingConfigured: Nb,
                        preserveWhiteSpace: Ib,
                        onSerialize: sb,
                        onIframeLoad: xb,
                        iframeLoadTimeout: zb,
                        onStylesheetLoad: gb,
                        stylesheetLoadTimeout: Jb,
                        keepIframeSrcFn: Kb,
                        depth: Mb,
                        maxDepth: ob
                      });
                      Lb && gb(bb, Lb)
                    }
                  })()
                } finally {
                  vL.delete(Lb), eb.abort()
                }
              }
            },
            Ob = setTimeout(Eb, Xb);
          eb.signal.addEventListener("abort", (() => clearTimeout(Ob)), {
            once: !0
          }), Lb.addEventListener("load", Eb, {
            signal: eb.signal,
            once: !0
          }), vL.set(Lb, eb)
        }(bb, 0, Jb), tb
      }

      function YQ(bb) {
        return !0 === bb || "all" === bb ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === bb,
          headMetaDescKeywords: "all" === bb,
          headTitleMutations: "all" === bb
        } : !1 === bb ? {} : bb
      }
      var VQ = class bb {
        constructor() {
          VL(this, "parentElement", null), VL(this, "parentNode", null), VL(this, "ownerDocument", void 0), VL(this, "firstChild", null), VL(this, "lastChild", null), VL(this, "previousSibling", null), VL(this, "nextSibling", null), VL(this, "ELEMENT_NODE", 1), VL(this, "TEXT_NODE", 3), VL(this, "nodeType", void 0), VL(this, "nodeName", void 0), VL(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const bb = [];
          let Lb = this.firstChild;
          for (; Lb;) bb.push(Lb), Lb = Lb.nextSibling;
          return bb
        }
        contains(Lb) {
          if (!(Lb instanceof bb)) return !1;
          if (Lb.ownerDocument !== this.ownerDocument) return !1;
          if (Lb === this) return !0;
          for (; Lb.parentNode;) {
            if (Lb.parentNode === this) return !0;
            Lb = Lb.parentNode
          }
          return !1
        }
        appendChild(bb) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(bb, Lb) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(bb) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function HQ(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Yb = {
          capture: !0,
          passive: !0
        };
        return Qb.addEventListener(bb, Lb, Yb), () => SQ(Qb, bb, Lb, Yb)
      }

      function SQ(bb, Lb, Qb, Yb) {
        rQ((() => {
          const Vb = bb.removeEventListener;
          "function" == typeof Vb && (void 0 !== Yb ? Vb.call(bb, Lb, Qb, Yb) : Vb.call(bb, Lb, Qb))
        }))
      }

      function rQ(bb) {
        try {
          bb()
        } catch (bb) {
          if (!(bb instanceof DOMException && "SecurityError" === bb.name)) throw bb
        }
      }

      function fQ(bb) {
        bb.forEach((bb => {
          if ("function" == typeof bb) try {
            bb()
          } catch (bb) {}
        }))
      }
      var mQ = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        AQ = {
          map: {},
          getId: () => (console.warn(mQ), -1),
          RSb: () => (console.warn(mQ), null),
          removeNodeFromMap() {
            console.warn(mQ)
          },
          has: () => (console.warn(mQ), !1),
          reset() {
            console.warn(mQ)
          }
        };

      function FQ(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Yb = null,
          Vb = 0;
        return function() {
          for (var Hb = arguments.length, Sb = new Array(Hb), rb = 0; rb < Hb; rb++) Sb[rb] = arguments[rb];
          const fb = Date.now();
          Vb || !1 !== Qb.leading || (Vb = fb);
          const mb = Lb - (fb - Vb),
            Ab = this;
          0 >= mb || mb > Lb ? (Yb && (clearTimeout(Yb), Yb = null), Vb = fb, bb.apply(Ab, Sb)) : Yb || !1 === Qb.trailing || (Yb = setTimeout((() => {
            Vb = !1 === Qb.leading ? 0 : Date.now(), Yb = null, bb.apply(Ab, Sb)
          }), mb))
        }
      }

      function wQ(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Hb = Vb.Object.getOwnPropertyDescriptor(bb, Lb),
          Sb = () => wQ(bb, Lb, Hb || {}, !0);
        if (Yb) return Vb.Object.defineProperty(bb, Lb, Qb), Sb;
        const rb = function(bb) {
          let Lb = "function" == typeof bb.setTimeout ? bb.setTimeout : void 0;
          try {
            var Qb, Yb;
            const Vb = null === (Qb = bb.Zone) || void 0 === Qb || null === (Yb = Qb.__symbol__) || void 0 === Yb ? void 0 : Yb.call(Qb, "setTimeout"),
              Hb = Vb ? bb[Vb] : void 0;
            "function" == typeof Hb && (Lb = Hb)
          } catch (bb) {}
          if (!Lb) return () => {};
          const Vb = Lb;
          return Lb => {
            try {
              Vb.call(bb, Lb, 0)
            } catch (bb) {}
          }
        }(Vb);
        return Vb.Object.defineProperty(bb, Lb, {
          set(bb) {
            if (rb((() => {
                try {
                  Qb.set.call(this, bb)
                } catch (bb) {}
              })), Hb && Hb.set) {
              if (Hb.get) try {
                Hb.get.call(this)
              } catch (bb) {
                return
              }
              Hb.set.call(this, bb)
            }
          }
        }), Sb
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (AQ = new Proxy(AQ, {
        get: (bb, Lb, Qb) => ("map" === Lb && console.warn(mQ), Reflect.get(bb, Lb, Qb))
      }));
      var XQ = Date.now;

      function GQ(bb) {
        var Lb, Qb, Yb, Vb;
        const Hb = bb.document;
        return {
          left: Hb.scrollingElement ? Hb.scrollingElement.scrollLeft : void 0 !== bb.pageXOffset ? bb.pageXOffset : Hb.documentElement.scrollLeft || (null == Hb ? void 0 : Hb.body) && (null === (Lb = eb.parentElement(Hb.body)) || void 0 === Lb ? void 0 : Lb.scrollLeft) || (null == Hb || null === (Qb = Hb.body) || void 0 === Qb ? void 0 : Qb.scrollLeft) || 0,
          top: Hb.scrollingElement ? Hb.scrollingElement.scrollTop : void 0 !== bb.pageYOffset ? bb.pageYOffset : (null == Hb ? void 0 : Hb.documentElement.scrollTop) || (null == Hb ? void 0 : Hb.body) && (null === (Yb = eb.parentElement(Hb.body)) || void 0 === Yb ? void 0 : Yb.scrollTop) || (null == Hb || null === (Vb = Hb.body) || void 0 === Vb ? void 0 : Vb.scrollTop) || 0
        }
      }

      function TQ() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function kQ() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function iQ(bb) {
        return bb ? bb.nodeType === bb.ELEMENT_NODE ? bb : eb.parentElement(bb) : null
      }

      function aQ(bb, Lb, Qb, Yb) {
        if (!bb) return !1;
        const Vb = iQ(bb);
        if (!Vb) return !1;
        try {
          if ("string" == typeof Lb) {
            if (Vb.classList.contains(Lb)) return !0;
            if (Yb && null !== Vb.closest("." + Lb)) return !0
          } else if (UL(Vb, Lb, Yb)) return !0
        } catch (bb) {}
        if (Qb) {
          if (Vb.matches(Qb)) return !0;
          if (Yb && null !== Vb.closest(Qb)) return !0
        }
        return !1
      }

      function lQ(bb, Lb, Qb) {
        return !("TITLE" !== bb.tagName || !Qb.headTitleMutations) || -2 === Lb.getId(bb)
      }

      function NQ(bb, Lb) {
        if (SL(bb)) return !1;
        const Qb = Lb.getId(bb);
        if (!Lb.has(Qb)) return !0;
        const Yb = eb.parentNode(bb);
        return (!Yb || Yb.nodeType !== bb.DOCUMENT_NODE) && (!Yb || NQ(Yb, Lb))
      }

      function sQ(bb) {
        return Boolean(bb.changedTouches)
      }

      function xQ(bb, Lb) {
        return Boolean("IFRAME" === bb.nodeName && Lb.getMeta(bb))
      }

      function zQ(bb, Lb) {
        return Boolean("LINK" === bb.nodeName && bb.nodeType === bb.ELEMENT_NODE && bb.getAttribute && "stylesheet" === bb.getAttribute("rel") && Lb.getMeta(bb))
      }

      function PQ(bb) {
        return !!bb && (bb instanceof VQ && "shadowRoot" in bb ? Boolean(bb.shadowRoot) : Boolean(eb.shadowRoot(bb)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (XQ = () => (new Date).getTime());
      var gQ = class {
        constructor() {
          VL(this, "id", 1), VL(this, "styleIDMap", new WeakMap), VL(this, "idStyleMap", new Map)
        }
        getId(bb) {
          var Lb;
          return null !== (Lb = this.styleIDMap.get(bb)) && void 0 !== Lb ? Lb : -1
        }
        has(bb) {
          return this.styleIDMap.has(bb)
        }
        add(bb, Lb) {
          if (this.has(bb)) return this.getId(bb);
          let Qb;
          return Qb = void 0 === Lb ? this.id++ : Lb, this.styleIDMap.set(bb, Qb), this.idStyleMap.set(Qb, bb), Qb
        }
        getStyle(bb) {
          return this.idStyleMap.get(bb) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function JQ(bb) {
        var Lb;
        let Qb = null;
        return "getRootNode" in bb && (null === (Lb = eb.getRootNode(bb)) || void 0 === Lb ? void 0 : Lb.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && eb.host(eb.getRootNode(bb)) && (Qb = eb.host(eb.getRootNode(bb))), Qb
      }

      function eQ(bb) {
        const Lb = bb.ownerDocument;
        if (!Lb) return !1;
        if (eb.contains(Lb, bb)) return !0;
        const Qb = eb.isConnected(bb);
        return "boolean" == typeof Qb ? Qb : function(bb) {
          const Lb = bb.ownerDocument;
          if (!Lb) return !1;
          const Qb = function(bb) {
            let Lb, Qb = bb;
            for (; Lb = JQ(Qb);) Qb = Lb;
            return Qb
          }(bb);
          return eb.contains(Lb, Qb)
        }(bb)
      }

      function KQ(bb) {
        return "__ln" in bb
      }
      var pQ, MQ = class {
          constructor() {
            VL(this, "length", 0), VL(this, "head", null), VL(this, "tail", null)
          }
          get(bb) {
            if (bb >= this.length) throw new Error("Position outside of list range");
            let Lb = this.head;
            for (let Qb = 0; bb > Qb; Qb++) Lb = (null == Lb ? void 0 : Lb.next) || null;
            return Lb
          }
          addNode(bb) {
            const Lb = {
              value: bb,
              previous: null,
              next: null
            };
            if (bb.__ln = Lb, bb.previousSibling && KQ(bb.previousSibling)) {
              const Qb = bb.previousSibling.__ln.next;
              Lb.next = Qb, Lb.previous = bb.previousSibling.__ln, bb.previousSibling.__ln.next = Lb, Qb && (Qb.previous = Lb)
            } else if (bb.nextSibling && KQ(bb.nextSibling) && bb.nextSibling.__ln.previous) {
              const Qb = bb.nextSibling.__ln.previous;
              Lb.previous = Qb, Lb.next = bb.nextSibling.__ln, bb.nextSibling.__ln.previous = Lb, Qb && (Qb.next = Lb)
            } else this.head && (this.head.previous = Lb), Lb.next = this.head, this.head = Lb;
            null === Lb.next && (this.tail = Lb), this.length++
          }
          removeNode(bb) {
            const Lb = bb.__ln;
            this.head && (Lb.previous ? (Lb.previous.next = Lb.next, Lb.next ? Lb.next.previous = Lb.previous : this.tail = Lb.previous) : (this.head = Lb.next, this.head ? this.head.previous = null : this.tail = null), bb.__ln && delete bb.__ln, this.length--)
          }
        },
        oQ = (bb, Lb) => `${bb}@${Lb}`,
        jQ = class {
          constructor() {
            VL(this, "frozen", !1), VL(this, "locked", !1), VL(this, "texts", []), VL(this, "attributes", []), VL(this, "attributeMap", new WeakMap), VL(this, "generatedAttributes", new WeakMap), VL(this, "removes", []), VL(this, "mapRemoves", new Set), VL(this, "movedMap", {}), VL(this, "addedSet", new Set), VL(this, "movedSet", new Set), VL(this, "droppedSet", new Set), VL(this, "removesSubTreeCache", new Set), VL(this, "mutationCb", void 0), VL(this, "blockClass", void 0), VL(this, "blockSelector", void 0), VL(this, "maskTextClass", void 0), VL(this, "maskTextSelector", void 0), VL(this, "inlineStylesheet", void 0), VL(this, "maskInputOptions", void 0), VL(this, "maskTextFn", void 0), VL(this, "maskInputFn", void 0), VL(this, "maskAllElementAttributes", void 0), VL(this, "maskAttributeFn", void 0), VL(this, "keepIframeSrcFn", void 0), VL(this, "recordCanvas", void 0), VL(this, "canvasMaskingConfigured", void 0), VL(this, "inlineImages", void 0), VL(this, "slimDOMOptions", void 0), VL(this, "dataURLOptions", void 0), VL(this, "doc", void 0), VL(this, "mirror", void 0), VL(this, "iframeManager", void 0), VL(this, "stylesheetManager", void 0), VL(this, "shadowDomManager", void 0), VL(this, "canvasManager", void 0), VL(this, "processedNodeManager", void 0), VL(this, "unattachedDoc", void 0), VL(this, "canvasManagerReleased", !1), VL(this, "processMutations", (bb => {
              bb.forEach(this.processMutation), this.emit()
            })), VL(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const bb = Kb(),
                Lb = jb();
              try {
                this.processBufferedMutations()
              } finally {
                Qb = Kb() - bb, Yb = Lb, Eb > 0 || Ib(Qb, null != Yb ? Yb : pb) || Qb > yb.slowestBatchMs && (yb.slowestBatchMs = Qb)
              }
              var Qb, Yb
            })), VL(this, "processBufferedMutations", (() => {
              const bb = [],
                Lb = new Set,
                Qb = new MQ,
                Yb = bb => {
                  let Lb = bb,
                    Qb = -2;
                  for (; - 2 === Qb;) Lb = Lb && Lb.nextSibling, Qb = Lb && this.mirror.getId(Lb);
                  return Qb
                };
              let Vb;
              const Hb = Hb => {
                var Sb;
                const rb = eb.parentNode(Hb);
                if (!rb || !eQ(Hb) || "TEXTAREA" === rb.tagName) return;
                if (this.isBlockedAtEmission(rb)) return;
                const fb = SL(rb) ? this.mirror.getId(JQ(Hb)) : this.mirror.getId(rb),
                  mb = Yb(Hb);
                if (-1 === fb || -1 === mb) return Qb.addNode(Hb);
                null !== (Sb = Vb) && void 0 !== Sb || (Vb = {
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
                  onSerialize: bb => {
                    xQ(bb, this.mirror) && this.iframeManager.addIframe(bb), zQ(bb, this.mirror) && this.stylesheetManager.trackLinkElement(bb), PQ(bb) && !aQ(bb, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(eb.shadowRoot(bb), this.doc)
                  },
                  onIframeLoad: (bb, Lb) => {
                    this.iframeManager.attachIframe(bb, Lb), this.shadowDomManager.observeAttachShadow(bb)
                  },
                  onIframeListenerRegistered: (bb, Lb) => {
                    this.iframeManager.registerLoadListenerDisposer(bb, Lb)
                  },
                  onStylesheetLoad: (bb, Lb) => {
                    this.stylesheetManager.attachLinkElement(bb, Lb)
                  }
                });
                const Ab = QQ(Hb, Vb);
                Ab && (bb.push({
                  parentId: fb,
                  nextId: mb,
                  node: Ab
                }), Lb.add(Ab.id))
              };
              for (const fb of this.mapRemoves) this.mapRemoves.delete(fb), this.mirror.removeNodeFromMap(fb);
              for (const fb of this.movedSet) EQ(this.removesSubTreeCache, fb) && !this.movedSet.has(eb.parentNode(fb)) || Hb(fb);
              for (const fb of this.addedSet) OQ(this.droppedSet, fb) || EQ(this.removesSubTreeCache, fb) ? OQ(this.movedSet, fb) ? Hb(fb) : this.droppedSet.add(fb) : Hb(fb);
              let Sb = null;
              for (; Qb.length;) {
                let bb = null;
                if (Sb) {
                  const Lb = this.mirror.getId(eb.parentNode(Sb.value)),
                    Qb = Yb(Sb.value); - 1 !== Lb && -1 !== Qb && (bb = Sb)
                }
                if (!bb) {
                  let Lb = Qb.tail;
                  for (; Lb;) {
                    const Qb = Lb;
                    if (Lb = Lb.previous, Qb) {
                      const Lb = this.mirror.getId(eb.parentNode(Qb.value));
                      if (-1 === Yb(Qb.value)) continue;
                      if (-1 !== Lb) {
                        bb = Qb;
                        break
                      } {
                        const Lb = eb.parentNode(Qb.value);
                        if (Lb && Lb.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Yb = eb.host(Lb);
                          if (-1 !== this.mirror.getId(Yb)) {
                            bb = Qb;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!bb) {
                  for (; Qb.head;) Qb.removeNode(Qb.head.value);
                  break
                }
                Sb = bb.previous, Qb.removeNode(bb.value), Hb(bb.value)
              }
              const rb = {
                texts: this.texts.filter((bb => !this.isBlockedAtEmission(bb.node))).map((bb => {
                  const Lb = bb.node,
                    Qb = eb.parentNode(Lb);
                  return Qb && "TEXTAREA" === Qb.tagName && this.genTextAreaValueMutation(Qb), {
                    id: this.mirror.getId(Lb),
                    value: bb.value
                  }
                })).filter((bb => !Lb.has(bb.id))).filter((bb => this.mirror.has(bb.id))),
                attributes: this.attributes.filter((bb => !this.isBlockedAtEmission(bb.node))).map((bb => {
                  const {
                    attributes: Lb
                  } = bb;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Lb.style) {
                    const Qb = JSON.stringify(bb.styleDiff),
                      Yb = JSON.stringify(bb._unchangedStyles);
                    Lb.style.length > Qb.length && (Qb + Yb).split("var(").length === Lb.style.split("var(").length && (Lb.style = bb.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Yb, Vb] of Object.entries(Lb))
                      if ("string" == typeof Vb || null === Vb) {
                        var Qb;
                        Lb[Yb] = xL({
                          element: bb.node,
                          name: Yb,
                          value: Vb,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Qb = this.generatedAttributes.get(bb.node)) || void 0 === Qb ? void 0 : Qb.has(Yb)
                        })
                      } return {
                    id: this.mirror.getId(bb.node),
                    attributes: Lb
                  }
                })).filter((bb => !Lb.has(bb.id))).filter((bb => this.mirror.has(bb.id))),
                removes: this.removes,
                adds: bb
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (rb.texts.length || rb.attributes.length || rb.removes.length || rb.adds.length) && this.mutationCb(rb)
            })), VL(this, "bufferBelongsToIframe", (bb => this.doc === bb.contentDocument)), VL(this, "genTextAreaValueMutation", (bb => {
              let Lb = this.attributeMap.get(bb);
              Lb || (Lb = {
                node: bb,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Lb), this.attributeMap.set(bb, Lb));
              const Qb = Array.from(eb.childNodes(bb), (bb => eb.textContent(bb) || "")).join("");
              Lb.attributes.value = lL({
                element: bb,
                maskInputOptions: this.maskInputOptions,
                tagName: bb.tagName,
                type: PL(bb),
                value: Qb,
                maskInputFn: this.maskInputFn
              })
            })), VL(this, "processMutation", (bb => {
              if (!lQ(bb.target, this.mirror, this.slimDOMOptions)) switch (bb.type) {
                case "characterData": {
                  const Lb = eb.textContent(bb.target);
                  aQ(bb.target, this.blockClass, this.blockSelector, !1) || Lb === bb.oldValue || this.texts.push({
                    value: ZL(bb.target, this.maskTextClass, this.maskTextSelector, !0) && Lb ? this.maskTextFn ? this.maskTextFn(Lb, iQ(bb.target)) : Lb.replace(/[\S]/g, "*") : Lb,
                    node: bb.target
                  });
                  break
                }
                case "attributes": {
                  var Lb;
                  const Yb = bb.target,
                    Vb = NL(Yb.tagName),
                    Hb = bb.attributeName,
                    Sb = null !== (Lb = bb.attributeNamespace) && void 0 !== Lb ? Lb : null;
                  let rb = function(bb, Lb, Qb) {
                      if (!Qb) return Lb;
                      const Yb = bb.getAttributeNodeNS(Qb, Lb);
                      if (Yb) return Yb.name;
                      if ("http://www.w3.org/1999/xlink" === Qb) return `xlink:${Lb}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Qb) return `xml:${Lb}`;
                      if ("http://www.w3.org/2000/xmlns/" === Qb) return "xmlns" === Lb ? Lb : `xmlns:${Lb}`;
                      const Vb = bb.lookupPrefix(Qb);
                      return Vb ? `${Vb}:${Lb}` : Lb
                    }(Yb, Hb, Sb),
                    fb = Sb ? Yb.getAttributeNS(Sb, Hb) : bb.target.getAttribute(Hb);
                  if ("value" === rb) {
                    const bb = Yb,
                      Lb = PL(bb);
                    fb = lL({
                      element: bb,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Yb.tagName,
                      type: Lb,
                      value: fb,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (aQ(bb.target, this.blockClass, this.blockSelector, !1) || fb === bb.oldValue) return;
                  let mb = this.attributeMap.get(bb.target);
                  const Ab = "iframe" === Vb && "src" === rb;
                  if (Ab && !this.keepIframeSrcFn(fb) && Yb.contentDocument) return;
                  if ("type" === rb && "input" === Vb && "password" === (bb.oldValue || "").toLowerCase() && Yb.setAttribute("data-rr-is-password", "true"), !WL(Vb, rb)) {
                    var Qb;
                    mb || (mb = {
                      node: bb.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(mb), this.attributeMap.set(bb.target, mb));
                    const Lb = yL(this.doc, Vb, NL(rb), fb, Yb, this.dataURLOptions);
                    if (Ab && !this.keepIframeSrcFn(fb) && (rb = "rr_src"), mb.attributes[rb] = Lb, null === (Qb = this.generatedAttributes.get(bb.target)) || void 0 === Qb || Qb.delete(rb), "style" === rb) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (bb) {
                        this.unattachedDoc = this.doc
                      }
                      const Lb = this.unattachedDoc.createElement("span"),
                        Qb = Yb.style;
                      bb.oldValue && (Lb.style.cssText = bb.oldValue);
                      for (const bb of Array.from(Qb)) {
                        const Yb = Qb.getPropertyValue(bb),
                          Vb = Qb.getPropertyPriority(bb);
                        Yb !== Lb.style.getPropertyValue(bb) || Vb !== Lb.style.getPropertyPriority(bb) ? mb.styleDiff[bb] = "" === Vb ? Yb : [Yb, Vb] : mb._unchangedStyles[bb] = [Yb, Vb]
                      }
                      for (const bb of Array.from(Lb.style)) "" === Qb.getPropertyValue(bb) && (mb.styleDiff[bb] = !1)
                    } else if ("open" === rb && "dialog" === Vb) {
                      mb.attributes.rr_open_mode = Yb.matches("dialog:modal") ? "modal" : "non-modal";
                      let Lb = this.generatedAttributes.get(bb.target);
                      Lb || (Lb = new Set, this.generatedAttributes.set(bb.target, Lb)), Lb.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (aQ(bb.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === bb.target.tagName) return void this.genTextAreaValueMutation(bb.target);
                  bb.addedNodes.forEach((Lb => this.genAdds(Lb, bb.target))), bb.removedNodes.forEach((Lb => {
                    const Qb = this.mirror.getId(Lb),
                      Yb = SL(bb.target) ? this.mirror.getId(eb.host(bb.target)) : this.mirror.getId(bb.target);
                    aQ(bb.target, this.blockClass, this.blockSelector, !1) || lQ(Lb, this.mirror, this.slimDOMOptions) || ! function(bb, Lb) {
                      return -1 !== Lb.getId(bb)
                    }(Lb, this.mirror) || (this.addedSet.has(Lb) ? (IQ(this.addedSet, Lb), this.droppedSet.add(Lb)) : this.addedSet.has(bb.target) && -1 === Qb || NQ(bb.target, this.mirror) || (this.movedSet.has(Lb) && this.movedMap[oQ(Qb, Yb)] ? IQ(this.movedSet, Lb) : (this.removes.push({
                      parentId: Yb,
                      id: Qb,
                      isShadow: !(!SL(bb.target) || !rL(bb.target)) || void 0
                    }), function(bb, Lb) {
                      const Qb = [bb];
                      for (; Qb.length;) {
                        const bb = Qb.pop();
                        Lb.has(bb) || (Lb.add(bb), eb.childNodes(bb).forEach((bb => Qb.push(bb))))
                      }
                    }(Lb, this.removesSubTreeCache))), this.mapRemoves.add(Lb))
                  }))
              }
            })), VL(this, "genAdds", ((bb, Lb) => {
              if (!this.processedNodeManager.inOtherBuffer(bb, this)) {
                if (this.addedSet.has(bb)) return this.addedSet.delete(bb), void this.addedSet.add(bb);
                if (!this.movedSet.has(bb)) {
                  if (this.mirror.hasNode(bb)) {
                    if (lQ(bb, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(bb);
                    let Qb = null;
                    Lb && this.mirror.hasNode(Lb) && (Qb = this.mirror.getId(Lb)), Qb && -1 !== Qb && (this.movedMap[oQ(this.mirror.getId(bb), Qb)] = !0)
                  } else this.addedSet.add(bb), this.droppedSet.delete(bb);
                  if (!aQ(bb, this.blockClass, this.blockSelector, !1)) {
                    if (bb.nodeType === bb.TEXT_NODE) return;
                    const Lb = eb.childNodes(bb);
                    for (let bb = 0, Qb = Lb.length; Qb > bb; bb++) {
                      const Qb = Lb[bb];
                      Qb && this.genAdds(Qb)
                    }
                    if (PQ(bb)) {
                      const Lb = eb.childNodes(eb.shadowRoot(bb));
                      for (let Qb = 0, Yb = Lb.length; Yb > Qb; Qb++) {
                        const Yb = Lb[Qb];
                        Yb && (this.processedNodeManager.add(Yb, this), this.genAdds(Yb, bb))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(bb) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Lb => {
              this[Lb] = bb[Lb]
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
            for (const bb of this.mapRemoves) this.mapRemoves.delete(bb), this.mirror.removeNodeFromMap(bb)
          }
          isBlockedAtEmission(bb) {
            const Lb = this.blockClass,
              Qb = Lb && "string" != typeof Lb && (Lb.global || Lb.sticky) ? new RegExp(Lb) : null;
            for (; bb;) {
              if (Qb && (Qb.lastIndex = 0), aQ(bb, Qb || Lb, this.blockSelector, !0)) return !0;
              const Yb = "getRootNode" in bb ? eb.getRootNode(bb) : null;
              bb = (null == Yb ? void 0 : Yb.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? eb.host(Yb) : null
            }
            return !1
          }
        };

      function IQ(bb, Lb) {
        const Qb = [Lb];
        for (; Qb.length;) {
          const Lb = Qb.pop();
          if (bb.delete(Lb), Lb.nodeType === Lb.TEXT_NODE) continue;
          const Yb = eb.childNodes(Lb);
          for (let bb = 0, Vb = Yb.length; Vb > bb; bb++) {
            const Lb = Yb[bb];
            Lb && Qb.push(Lb)
          }
        }
      }

      function EQ(bb, Lb, Qb) {
        return 0 !== bb.size && function(bb, Lb) {
          const Qb = eb.parentNode(Lb);
          return !!Qb && bb.has(Qb)
        }(bb, Lb)
      }

      function OQ(bb, Lb) {
        if (0 === bb.size) return !1;
        let Qb = eb.parentNode(Lb);
        for (; Qb;) {
          if (bb.has(Qb)) return !0;
          Qb = eb.parentNode(Qb)
        }
        return !1
      }
      var BQ = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return pQ ? function() {
            try {
              return bb(...arguments)
            } catch (bb) {
              if (pQ && !0 === pQ(bb, Lb)) return;
              throw bb
            }
          } : bb
        },
        hQ = [];

      function tQ(bb) {
        try {
          if ("composedPath" in bb) {
            const Lb = bb.composedPath();
            if (Lb.length) return Lb[0]
          } else if ("path" in bb && bb.path.length) return bb.path[0]
        } catch (bb) {}
        return bb && bb.target
      }

      function CQ(bb, Lb) {
        const Qb = new jQ;
        let Yb;
        Qb.init(bb);
        try {
          Yb = new(gb())(BQ(Qb.processMutations.bind(Qb)));
          const Vb = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return bb.attributeFilter && bb.attributeFilter.length > 0 && (Vb.attributeFilter = bb.attributeFilter), Yb.observe(Lb, Vb), hQ.push(Qb), {
            observer: Yb,
            buffer: Qb
          }
        } catch (bb) {
          try {
            null == Yb || Yb.disconnect(), Qb.destroy(), Qb.reset()
          } catch (bb) {}
          throw bb
        }
      }

      function qQ(bb) {
        let {
          scrollCb: Lb,
          doc: Qb,
          mirror: Yb,
          blockClass: Vb,
          blockSelector: Hb,
          sampling: Sb
        } = bb;
        const rb = new Map,
          fb = bb => {
            const Sb = tQ(bb);
            if (!Sb || aQ(Sb, Vb, Hb, !0)) return;
            const fb = Yb.getId(Sb);
            let mb, Ab;
            if (Sb === Qb && Qb.defaultView) {
              const bb = GQ(Qb.defaultView);
              mb = bb.left, Ab = bb.top
            } else mb = Sb.scrollLeft, Ab = Sb.scrollTop;
            const Fb = `${mb},${Ab}`;
            rb.get(fb) !== Fb && (rb.set(fb, Fb), Lb({
              id: fb,
              x: mb,
              y: Ab
            }))
          },
          mb = [HQ("scroll", BQ(FQ(BQ((bb => fb(bb))), Sb.scroll || 100)), Qb)];
        return "onscrollend" in Qb && mb.push(HQ("scrollend", BQ(fb), Qb)), () => mb.forEach((bb => bb()))
      }

      function uQ(bb, Lb) {
        for (let Qb = hQ.length - 1; Qb >= 0; Qb--) {
          const Yb = hQ[Qb];
          if (!Yb) continue;
          let Vb = Yb.bufferBelongsToIframe(bb);
          !Vb && Lb && Lb.has(Yb.bufferDoc()) && (Vb = !0), Vb && (Yb.reset(), hQ.splice(Qb, 1))
        }
      }
      var cQ = ["INPUT", "TEXTAREA", "SELECT"],
        yQ = new WeakMap;

      function WQ(bb) {
        return function bb(Lb, Qb) {
          if (vQ("CSSGroupingRule") && Lb.parentRule instanceof CSSGroupingRule || vQ("CSSMediaRule") && Lb.parentRule instanceof CSSMediaRule || vQ("CSSSupportsRule") && Lb.parentRule instanceof CSSSupportsRule || vQ("CSSConditionRule") && Lb.parentRule instanceof CSSConditionRule) {
            const Yb = Array.from(Lb.parentRule.cssRules).indexOf(Lb);
            return Qb.unshift(Yb), bb(Lb.parentRule, Qb)
          }
          if (Lb.parentStyleSheet) {
            const bb = Array.from(Lb.parentStyleSheet.cssRules).indexOf(Lb);
            Qb.unshift(bb)
          }
          return Qb
        }(bb, [])
      }

      function DQ(bb, Lb, Qb) {
        let Yb, Vb;
        return bb ? (bb.ownerNode ? Yb = Lb.getId(bb.ownerNode) : Vb = Qb.getId(bb), {
          styleId: Vb,
          id: Yb
        }) : {}
      }

      function UQ(bb, Lb) {
        let {
          mirror: Qb,
          stylesheetManager: Yb
        } = bb;
        var Vb, Hb;
        let Sb = null;
        Sb = Qb.getId("#document" === Lb.nodeName ? Lb : eb.host(Lb));
        const rb = "#document" === Lb.nodeName ? null === (Vb = Lb.defaultView) || void 0 === Vb ? void 0 : Vb.Document : null === (Hb = Lb.ownerDocument) || void 0 === Hb || null === (Hb = Hb.defaultView) || void 0 === Hb ? void 0 : Hb.ShadowRoot,
          fb = (null == rb ? void 0 : rb.prototype) ? Object.getOwnPropertyDescriptor(null == rb ? void 0 : rb.prototype, "adoptedStyleSheets") : void 0;
        return null !== Sb && -1 !== Sb && rb && fb ? (Object.defineProperty(Lb, "adoptedStyleSheets", {
          configurable: fb.configurable,
          enumerable: fb.enumerable,
          get() {
            var bb;
            return null === (bb = fb.get) || void 0 === bb ? void 0 : bb.call(this)
          },
          set(bb) {
            let Lb;
            try {
              var Qb;
              Lb = null === (Qb = fb.set) || void 0 === Qb ? void 0 : Qb.call(this, bb)
            } catch (bb) {
              if (bb && "object" == typeof bb && "NotAllowedError" === bb.name) return;
              throw bb
            }
            if (null !== Sb && -1 !== Sb) try {
              Yb.adoptStyleSheets(bb, Sb)
            } catch (bb) {}
            return Lb
          }
        }), BQ((() => {
          Object.defineProperty(Lb, "adoptedStyleSheets", {
            configurable: fb.configurable,
            enumerable: fb.enumerable,
            get: fb.get,
            set: fb.set
          })
        }))) : () => {}
      }
      var ZQ = new Set;

      function nQ(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qb = bb.doc.defaultView;
        if (!Qb) return () => {};
        let Vb, Hb;
        ! function(bb, Lb) {
          const {
            mutationCb: Qb,
            mousemoveCb: Yb,
            mouseInteractionCb: Vb,
            scrollCb: Hb,
            viewportResizeCb: Sb,
            inputCb: rb,
            mediaInteractionCb: fb,
            styleSheetRuleCb: mb,
            styleDeclarationCb: Ab,
            canvasMutationCb: Fb,
            fontCb: wb,
            selectionCb: Xb,
            customElementCb: Gb
          } = bb;
          bb.mutationCb = function() {
            Lb.mutation && Lb.mutation(...arguments), Qb(...arguments)
          }, bb.mousemoveCb = function() {
            Lb.mousemove && Lb.mousemove(...arguments), Yb(...arguments)
          }, bb.mouseInteractionCb = function() {
            Lb.mouseInteraction && Lb.mouseInteraction(...arguments), Vb(...arguments)
          }, bb.scrollCb = function() {
            Lb.scroll && Lb.scroll(...arguments), Hb(...arguments)
          }, bb.viewportResizeCb = function() {
            Lb.viewportResize && Lb.viewportResize(...arguments), Sb(...arguments)
          }, bb.inputCb = function() {
            Lb.input && Lb.input(...arguments), rb(...arguments)
          }, bb.mediaInteractionCb = function() {
            Lb.mediaInteaction && Lb.mediaInteaction(...arguments), fb(...arguments)
          }, bb.styleSheetRuleCb = function() {
            Lb.styleSheetRule && Lb.styleSheetRule(...arguments), mb(...arguments)
          }, bb.styleDeclarationCb = function() {
            Lb.styleDeclaration && Lb.styleDeclaration(...arguments), Ab(...arguments)
          }, bb.canvasMutationCb = function() {
            Lb.canvasMutation && Lb.canvasMutation(...arguments), Fb(...arguments)
          }, bb.fontCb = function() {
            Lb.font && Lb.font(...arguments), wb(...arguments)
          }, bb.selectionCb = function() {
            Lb.selection && Lb.selection(...arguments), Xb(...arguments)
          }, bb.customElementCb = function() {
            Lb.customElement && Lb.customElement(...arguments), Gb(...arguments)
          }
        }(bb, Lb);
        const Sb = [],
          rb = BQ((() => {
            try {
              if (Hb) try {
                Hb.destroy(), Hb.reset()
              } finally {
                const bb = hQ.indexOf(Hb); - 1 !== bb && hQ.splice(bb, 1)
              }
              bb.shadowDomManager.resetForDoc(bb.doc), null == Vb || Vb.disconnect()
            } finally {
              fQ(Sb)
            }
          })),
          Fb = (bb, Lb) => {
            const Qb = BQ((() => {
              try {
                return Lb()
              } catch (Lb) {
                throw ZQ.add(bb), Lb
              }
            }))();
            "function" == typeof Qb && Sb.push(Qb)
          };
        try {
          if (bb.recordDOM && Fb("mutation", (() => {
              const Lb = CQ(bb, bb.doc);
              Vb = Lb.observer, Hb = Lb.buffer
            })), Fb("move", (() => function(bb) {
              let {
                mousemoveCb: Lb,
                sampling: Qb,
                doc: Yb,
                mirror: Vb
              } = bb;
              if (!1 === Qb.mousemove) return () => {};
              const Hb = "number" == typeof Qb.mousemove ? Qb.mousemove : 50,
                Sb = "number" == typeof Qb.mousemoveCallback ? Qb.mousemoveCallback : 500;
              let rb, mb = [];
              const Ab = FQ(BQ((bb => {
                  const Qb = Date.now() - rb;
                  Lb(mb.map((bb => (bb.timeOffset -= Qb, bb))), bb), mb = [], rb = null
                })), Sb),
                Fb = BQ(FQ(BQ((bb => {
                  const Lb = tQ(bb),
                    {
                      clientX: Qb,
                      clientY: Yb
                    } = sQ(bb) ? bb.changedTouches[0] : bb;
                  rb || (rb = XQ()), mb.push({
                    x: Qb,
                    y: Yb,
                    id: Vb.getId(Lb),
                    timeOffset: XQ() - rb
                  }), Ab("undefined" != typeof DragEvent && bb instanceof DragEvent ? fb.Drag : bb instanceof MouseEvent ? fb.MouseMove : fb.TouchMove)
                })), Hb, {
                  trailing: !1
                })),
                wb = [HQ("mousemove", Fb, Yb), HQ("touchmove", Fb, Yb), HQ("drag", Fb, Yb)];
              return BQ((() => {
                wb.forEach((bb => bb()))
              }))
            }(bb))), Fb("mouseInteraction", (() => function(bb) {
              let {
                mouseInteractionCb: Lb,
                doc: Qb,
                mirror: Vb,
                blockClass: Hb,
                blockSelector: Sb,
                sampling: rb
              } = bb;
              if (!1 === rb.mouseInteraction) return () => {};
              const fb = !0 === rb.mouseInteraction || void 0 === rb.mouseInteraction ? {} : rb.mouseInteraction,
                Fb = [];
              let wb = null;
              return Object.keys(mb).filter((bb => Number.isNaN(Number(bb)) && !bb.endsWith("_Departed") && !1 !== fb[bb])).forEach((bb => {
                let rb = NL(bb);
                const fb = (bb => Qb => {
                  const rb = tQ(Qb);
                  if (aQ(rb, Hb, Sb, !0)) return;
                  let fb = null,
                    Fb = bb;
                  if ("pointerType" in Qb) {
                    switch (Qb.pointerType) {
                      case "mouse":
                        fb = Ab.Mouse;
                        break;
                      case "touch":
                        fb = Ab.Touch;
                        break;
                      case "pen":
                        fb = Ab.Pen
                    }
                    fb === Ab.Touch && (mb[bb] === mb.MouseDown ? Fb = "TouchStart" : mb[bb] === mb.MouseUp && (Fb = "TouchEnd"))
                  } else sQ(Qb) && (fb = Ab.Touch);
                  null !== fb ? (wb = fb, (Fb.startsWith("Touch") && fb === Ab.Touch || Fb.startsWith("Mouse") && fb === Ab.Mouse) && (fb = null)) : mb[bb] === mb.Click && (fb = wb, wb = null);
                  const Xb = sQ(Qb) ? Qb.changedTouches[0] : Qb;
                  if (!Xb) return;
                  const Gb = Vb.getId(rb),
                    {
                      clientX: Tb,
                      clientY: kb
                    } = Xb;
                  BQ(Lb)(Yb({
                    type: mb[Fb],
                    id: Gb,
                    x: Tb,
                    y: kb
                  }, null !== fb && {
                    pointerType: fb
                  }))
                })(bb);
                if (window.PointerEvent) switch (mb[bb]) {
                  case mb.MouseDown:
                  case mb.MouseUp:
                    rb = rb.replace("mouse", "pointer");
                    break;
                  case mb.TouchStart:
                  case mb.TouchEnd:
                    return
                }
                Fb.push(HQ(rb, fb, Qb))
              })), BQ((() => {
                Fb.forEach((bb => bb()))
              }))
            }(bb))), Fb("scroll", (() => qQ(bb))), Fb("viewportResize", (() => function(bb, Lb) {
              let {
                viewportResizeCb: Qb
              } = bb, {
                win: Yb
              } = Lb, Vb = -1, Hb = -1;
              return HQ("resize", BQ(FQ(BQ((() => {
                const bb = TQ(),
                  Lb = kQ();
                Vb === bb && Hb === Lb || (Qb({
                  width: Number(Lb),
                  height: Number(bb)
                }), Vb = bb, Hb = Lb)
              })), 200)), Yb)
            }(bb, {
              win: Qb
            }))), Fb("input", (() => function(bb) {
              let {
                inputCb: Lb,
                doc: Qb,
                mirror: Vb,
                blockClass: Hb,
                blockSelector: Sb,
                ignoreClass: rb,
                ignoreSelector: fb,
                maskInputOptions: mb,
                maskInputFn: Ab,
                sampling: Fb,
                userTriggeredOnInput: wb
              } = bb;

              function Xb(bb) {
                let Lb = tQ(bb);
                const Yb = bb.isTrusted,
                  Vb = Qb.defaultView;
                if (Lb && Vb && !(Lb instanceof Vb.HTMLElement)) return;
                const Fb = Lb && Lb.tagName;
                if (Lb && "OPTION" === Fb && (Lb = eb.parentElement(Lb)), !Lb || !Fb || 0 > cQ.indexOf(Fb) || aQ(Lb, Hb, Sb, !0)) return;
                if (Lb.classList.contains(rb) || fb && Lb.matches(fb)) return;
                let Xb = Lb.value,
                  Tb = !1;
                const kb = PL(Lb) || "";
                "radio" === kb || "checkbox" === kb ? Tb = Lb.checked : (mb[Fb.toLowerCase()] || mb[kb]) && (Xb = lL({
                  element: Lb,
                  maskInputOptions: mb,
                  tagName: Fb,
                  type: kb,
                  value: Xb,
                  maskInputFn: Ab
                })), Gb(Lb, wb ? {
                  text: Xb,
                  isChecked: Tb,
                  userTriggered: Yb
                } : {
                  text: Xb,
                  isChecked: Tb
                });
                const ib = Lb.name;
                "radio" === kb && ib && Tb && Qb.querySelectorAll(`input[type="radio"][name="${ib}"]`).forEach((bb => {
                  if (bb !== Lb) {
                    const Lb = bb.value;
                    Gb(bb, wb ? {
                      text: Lb,
                      isChecked: !Tb,
                      userTriggered: !1
                    } : {
                      text: Lb,
                      isChecked: !Tb
                    })
                  }
                }))
              }

              function Gb(bb, Qb) {
                const Hb = yQ.get(bb);
                if (!Hb || Hb.text !== Qb.text || Hb.isChecked !== Qb.isChecked) {
                  yQ.set(bb, Qb);
                  const Hb = Vb.getId(bb);
                  BQ(Lb)(Yb(Yb({}, Qb), {}, {
                    id: Hb
                  }))
                }
              }
              const Tb = ("last" === Fb.input ? ["change"] : ["input", "change"]).map((bb => HQ(bb, BQ(Xb), Qb))),
                kb = Qb.defaultView;
              if (!kb) return () => {
                Tb.forEach((bb => bb()))
              };
              const ib = kb.Object.getOwnPropertyDescriptor(kb.HTMLInputElement.prototype, "value");
              return ib && ib.set && Tb.push(...[
                [kb.HTMLInputElement.prototype, "value"],
                [kb.HTMLInputElement.prototype, "checked"],
                [kb.HTMLSelectElement.prototype, "value"],
                [kb.HTMLTextAreaElement.prototype, "value"],
                [kb.HTMLSelectElement.prototype, "selectedIndex"],
                [kb.HTMLOptionElement.prototype, "selected"]
              ].map((bb => wQ(bb[0], bb[1], {
                set() {
                  BQ(Xb)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, kb)))), BQ((() => {
                fQ(Tb)
              }))
            }(bb))), Fb("mediaInteraction", (() => function(bb) {
              let {
                mediaInteractionCb: Lb,
                blockClass: Qb,
                blockSelector: Yb,
                mirror: Vb,
                sampling: Hb,
                doc: Sb
              } = bb;
              const rb = BQ((bb => FQ(BQ((Hb => {
                  const Sb = tQ(Hb);
                  if (!Sb || aQ(Sb, Qb, Yb, !0)) return;
                  const {
                    currentTime: rb,
                    volume: fb,
                    muted: mb,
                    playbackRate: Ab,
                    loop: Fb
                  } = Sb;
                  Lb({
                    type: bb,
                    id: Vb.getId(Sb),
                    currentTime: rb,
                    volume: fb,
                    muted: mb,
                    playbackRate: Ab,
                    loop: Fb
                  })
                })), Hb.media || 500))),
                fb = [HQ("play", rb(wb.Play), Sb), HQ("pause", rb(wb.Pause), Sb), HQ("seeked", rb(wb.Seeked), Sb), HQ("volumechange", rb(wb.VolumeChange), Sb), HQ("ratechange", rb(wb.RateChange), Sb)];
              return BQ((() => {
                fb.forEach((bb => bb()))
              }))
            }(bb))), bb.recordDOM) {
            const Lb = function(bb) {
              const Lb = new Map,
                Qb = new Set;
              let Yb = !0;
              const Vb = bb => {
                  if (Yb) try {
                    bb()
                  } catch (bb) {}
                },
                Hb = bb => {
                  var Qb;
                  const Yb = Lb.get(bb);
                  if (Yb) {
                    for (; null === (Qb = Yb[0]) || void 0 === Qb ? void 0 : Qb.ready;) {
                      const bb = Yb.shift();
                      (null == bb ? void 0 : bb.emit) && Vb(bb.emit)
                    }
                    0 === Yb.length && Lb.delete(bb)
                  }
                };
              return {
                queueMutation(bb, Qb) {
                  if (!bb) return void Vb(Qb);
                  const Yb = Lb.get(bb);
                  Yb ? (Yb.push({
                    emit: Qb,
                    ready: !0
                  }), Hb(bb)) : Vb(Qb)
                },
                queuePendingMutation(Sb, rb, fb) {
                  if (!Yb) return () => {};
                  let mb = Lb.get(Sb);
                  mb || (mb = [], Lb.set(Sb, mb));
                  const Ab = {
                    emit: rb,
                    ready: !1
                  };
                  mb.push(Ab);
                  let Fb, wb = !1,
                    Xb = !1;
                  const Gb = () => {
                    wb || Xb || (wb = !0, void 0 !== Fb && Qb.delete(Fb), Ab.ready = !0, Ab.emit = void 0, Hb(Sb))
                  };
                  try {
                    Fb = bb.setTimeout(Gb, 5e3), wb || Xb ? bb.clearTimeout(Fb) : Qb.add(Fb)
                  } catch (bb) {
                    Gb()
                  }
                  return Lb => {
                    !Xb && Yb && (Xb = !0, void 0 !== Fb && (bb.clearTimeout(Fb), Qb.delete(Fb)), wb ? Lb && Vb(fb) : (Ab.ready = !0, Lb || (Ab.emit = void 0), Hb(Sb)))
                  }
                },
                reset() {
                  Yb = !1, Qb.forEach((Lb => bb.clearTimeout(Lb))), Qb.clear(), Lb.clear()
                }
              }
            }(Qb);
            Sb.push(Lb.reset), Fb("styleSheet", (() => function(bb, Lb) {
              let {
                styleSheetRuleCb: Qb,
                mirror: Yb,
                stylesheetManager: Vb
              } = bb, {
                win: Hb,
                mutationQueue: Sb
              } = Lb;
              if (!Hb.CSSStyleSheet || !Hb.CSSStyleSheet.prototype) return () => {};
              const rb = Hb.CSSStyleSheet.prototype.insertRule;
              Hb.CSSStyleSheet.prototype.insertRule = new Proxy(rb, {
                apply: BQ(((bb, Lb, Hb) => {
                  const [rb] = Hb, fb = bb.apply(Lb, Hb);
                  Vb.onCssomSheetMutation(Lb);
                  const {
                    id: mb,
                    styleId: Ab
                  } = DQ(Lb, Yb, Vb.styleMirror);
                  return (mb && -1 !== mb || Ab && -1 !== Ab) && Sb.queueMutation(Lb, (() => Qb({
                    id: mb,
                    styleId: Ab,
                    adds: [{
                      rule: rb,
                      index: fb
                    }]
                  }))), fb
                }), "host")
              }), Hb.CSSStyleSheet.prototype.addRule = function(bb, Lb) {
                let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Hb.CSSStyleSheet.prototype.insertRule.apply(this, [`${bb} { ${Lb} }`, Qb])
              };
              const fb = Hb.CSSStyleSheet.prototype.deleteRule;
              let mb, Ab;
              Hb.CSSStyleSheet.prototype.deleteRule = new Proxy(fb, {
                apply: BQ(((bb, Lb, Hb) => {
                  const [rb] = Hb, fb = bb.apply(Lb, Hb);
                  Vb.onCssomSheetMutation(Lb);
                  const {
                    id: mb,
                    styleId: Ab
                  } = DQ(Lb, Yb, Vb.styleMirror);
                  return (mb && -1 !== mb || Ab && -1 !== Ab) && Sb.queueMutation(Lb, (() => Qb({
                    id: mb,
                    styleId: Ab,
                    removes: [{
                      index: rb
                    }]
                  }))), fb
                }), "host")
              }), Hb.CSSStyleSheet.prototype.removeRule = function(bb) {
                return Hb.CSSStyleSheet.prototype.deleteRule.apply(this, [bb])
              }, Hb.CSSStyleSheet.prototype.replace && (mb = Hb.CSSStyleSheet.prototype.replace, Hb.CSSStyleSheet.prototype.replace = new Proxy(mb, {
                apply: BQ(((bb, Lb, Hb) => {
                  const [rb] = Hb, fb = bb.apply(Lb, Hb);
                  try {
                    const bb = null == fb ? void 0 : fb.then;
                    if (Lb.ownerNode || !fb || "function" != typeof bb) return fb;
                    Vb.onCssomSheetMutation(Lb);
                    const {
                      id: Hb,
                      styleId: mb
                    } = DQ(Lb, Yb, Vb.styleMirror);
                    if (!(Hb && -1 !== Hb || mb && -1 !== mb)) return fb;
                    const Ab = Sb.queuePendingMutation(Lb, (() => Qb({
                      id: Hb,
                      styleId: mb,
                      replace: rb
                    })), (() => {
                      const bb = FL(Lb);
                      null !== bb && Qb({
                        id: Hb,
                        styleId: mb,
                        replace: bb
                      })
                    }));
                    try {
                      bb.call(fb, (() => Ab(!0)), (() => Ab(!1)))
                    } catch (Qb) {
                      Ab(!1)
                    }
                  } catch (Qb) {}
                  return fb
                }), "host")
              })), Hb.CSSStyleSheet.prototype.replaceSync && (Ab = Hb.CSSStyleSheet.prototype.replaceSync, Hb.CSSStyleSheet.prototype.replaceSync = new Proxy(Ab, {
                apply: BQ(((bb, Lb, Hb) => {
                  const [rb] = Hb, fb = bb.apply(Lb, Hb);
                  Vb.onCssomSheetMutation(Lb);
                  const {
                    id: mb,
                    styleId: Ab
                  } = DQ(Lb, Yb, Vb.styleMirror);
                  return (mb && -1 !== mb || Ab && -1 !== Ab) && Sb.queueMutation(Lb, (() => Qb({
                    id: mb,
                    styleId: Ab,
                    replaceSync: rb
                  }))), fb
                }), "host")
              }));
              const Fb = {};
              RQ("CSSGroupingRule") ? Fb.CSSGroupingRule = Hb.CSSGroupingRule : (RQ("CSSMediaRule") && (Fb.CSSMediaRule = Hb.CSSMediaRule), RQ("CSSConditionRule") && (Fb.CSSConditionRule = Hb.CSSConditionRule), RQ("CSSSupportsRule") && (Fb.CSSSupportsRule = Hb.CSSSupportsRule));
              const wb = {};
              return Object.entries(Fb).forEach((bb => {
                let [Lb, Hb] = bb;
                wb[Lb] = {
                  insertRule: Hb.prototype.insertRule,
                  deleteRule: Hb.prototype.deleteRule
                }, Hb.prototype.insertRule = new Proxy(wb[Lb].insertRule, {
                  apply: BQ(((bb, Lb, Hb) => {
                    const [rb] = Hb, fb = bb.apply(Lb, Hb);
                    Vb.onCssomSheetMutation(Lb.parentStyleSheet);
                    const {
                      id: mb,
                      styleId: Ab
                    } = DQ(Lb.parentStyleSheet, Yb, Vb.styleMirror);
                    if (Lb.parentStyleSheet && (mb && -1 !== mb || Ab && -1 !== Ab)) {
                      const bb = [...WQ(Lb), fb];
                      Sb.queueMutation(Lb.parentStyleSheet, (() => Qb({
                        id: mb,
                        styleId: Ab,
                        adds: [{
                          rule: rb,
                          index: bb
                        }]
                      })))
                    }
                    return fb
                  }), "host")
                }), Hb.prototype.deleteRule = new Proxy(wb[Lb].deleteRule, {
                  apply: BQ(((bb, Lb, Hb) => {
                    const [rb] = Hb, fb = bb.apply(Lb, Hb);
                    Vb.onCssomSheetMutation(Lb.parentStyleSheet);
                    const {
                      id: mb,
                      styleId: Ab
                    } = DQ(Lb.parentStyleSheet, Yb, Vb.styleMirror);
                    if (Lb.parentStyleSheet && (mb && -1 !== mb || Ab && -1 !== Ab)) {
                      const bb = [...WQ(Lb), rb];
                      Sb.queueMutation(Lb.parentStyleSheet, (() => Qb({
                        id: mb,
                        styleId: Ab,
                        removes: [{
                          index: bb
                        }]
                      })))
                    }
                    return fb
                  }), "host")
                })
              })), BQ((() => {
                Hb.CSSStyleSheet.prototype.insertRule = rb, Hb.CSSStyleSheet.prototype.deleteRule = fb, mb && (Hb.CSSStyleSheet.prototype.replace = mb), Ab && (Hb.CSSStyleSheet.prototype.replaceSync = Ab), Object.entries(Fb).forEach((bb => {
                  let [Lb, Qb] = bb;
                  Qb.prototype.insertRule = wb[Lb].insertRule, Qb.prototype.deleteRule = wb[Lb].deleteRule
                }))
              }))
            }(bb, {
              win: Qb,
              mutationQueue: Lb
            }))), Fb("adoptedStyleSheet", (() => UQ(bb, bb.doc))), Fb("styleDeclaration", (() => function(bb, Lb) {
              let {
                styleDeclarationCb: Qb,
                mirror: Yb,
                ignoreCSSAttributes: Vb,
                stylesheetManager: Hb
              } = bb, {
                win: Sb,
                mutationQueue: rb
              } = Lb;
              const fb = Sb.CSSStyleDeclaration.prototype.setProperty;
              Sb.CSSStyleDeclaration.prototype.setProperty = new Proxy(fb, {
                apply: BQ(((bb, Lb, Sb) => {
                  var fb;
                  const [mb, Ab, Fb] = Sb, wb = bb.apply(Lb, Sb);
                  if (Vb.has(mb)) return wb;
                  const Xb = null === (fb = Lb.parentRule) || void 0 === fb ? void 0 : fb.parentStyleSheet;
                  Hb.onCssomSheetMutation(Xb);
                  const {
                    id: Gb,
                    styleId: Tb
                  } = DQ(Xb, Yb, Hb.styleMirror);
                  if (Gb && -1 !== Gb || Tb && -1 !== Tb) {
                    const bb = WQ(Lb.parentRule);
                    rb.queueMutation(Xb, (() => Qb({
                      id: Gb,
                      styleId: Tb,
                      set: {
                        property: mb,
                        value: Ab,
                        priority: Fb
                      },
                      index: bb
                    })))
                  }
                  return wb
                }), "host")
              });
              const mb = Sb.CSSStyleDeclaration.prototype.removeProperty;
              return Sb.CSSStyleDeclaration.prototype.removeProperty = new Proxy(mb, {
                apply: BQ(((bb, Lb, Sb) => {
                  var fb;
                  const [mb] = Sb, Ab = bb.apply(Lb, Sb);
                  if (Vb.has(mb)) return Ab;
                  const Fb = null === (fb = Lb.parentRule) || void 0 === fb ? void 0 : fb.parentStyleSheet;
                  Hb.onCssomSheetMutation(Fb);
                  const {
                    id: wb,
                    styleId: Xb
                  } = DQ(Fb, Yb, Hb.styleMirror);
                  if (wb && -1 !== wb || Xb && -1 !== Xb) {
                    const bb = WQ(Lb.parentRule);
                    rb.queueMutation(Fb, (() => Qb({
                      id: wb,
                      styleId: Xb,
                      remove: {
                        property: mb
                      },
                      index: bb
                    })))
                  }
                  return Ab
                }), "host")
              }), BQ((() => {
                Sb.CSSStyleDeclaration.prototype.setProperty = fb, Sb.CSSStyleDeclaration.prototype.removeProperty = mb
              }))
            }(bb, {
              win: Qb,
              mutationQueue: Lb
            }))), bb.collectFonts && Fb("font", (() => function(bb) {
              let {
                fontCb: Lb,
                doc: Qb
              } = bb;
              const Yb = Qb.defaultView;
              if (!Yb) return () => {};
              const Vb = [],
                Hb = new WeakMap,
                Sb = Yb.FontFace;
              Yb.FontFace = function(bb, Lb, Qb) {
                const Yb = new Sb(bb, Lb, Qb);
                return Hb.set(Yb, {
                  family: bb,
                  buffer: "string" != typeof Lb,
                  descriptors: Qb,
                  fontSource: "string" == typeof Lb ? Lb : JSON.stringify(Array.from(new Uint8Array(Lb)))
                }), Yb
              };
              const rb = Jb(Qb.fonts, "add", (function(bb) {
                return function(Qb) {
                  return setTimeout(BQ((() => {
                    const bb = Hb.get(Qb);
                    bb && (Lb(bb), Hb.delete(Qb))
                  })), 0), bb.apply(this, [Qb])
                }
              }));
              return Vb.push((() => {
                Yb.FontFace = Sb
              })), Vb.push(rb), BQ((() => {
                Vb.forEach((bb => bb()))
              }))
            }(bb)))
          }
          Fb("selection", (() => function(bb) {
            const {
              doc: Lb,
              mirror: Qb,
              blockClass: Yb,
              blockSelector: Vb,
              selectionCb: Hb
            } = bb;
            let Sb = !0;
            const rb = BQ((() => {
              const bb = Lb.getSelection();
              if (!bb || Sb && (null == bb ? void 0 : bb.isCollapsed)) return;
              Sb = bb.isCollapsed || !1;
              const rb = [],
                fb = bb.rangeCount || 0;
              for (let Lb = 0; fb > Lb; Lb++) {
                const {
                  startContainer: Hb,
                  startOffset: Sb,
                  endContainer: fb,
                  endOffset: mb
                } = bb.getRangeAt(Lb);
                aQ(Hb, Yb, Vb, !0) || aQ(fb, Yb, Vb, !0) || rb.push({
                  start: Qb.getId(Hb),
                  startOffset: Sb,
                  end: Qb.getId(fb),
                  endOffset: mb
                })
              }
              Hb({
                mk: rb
              })
            }));
            return rb(), HQ("selectionchange", rb)
          }(bb))), Fb("customElement", (() => function(bb) {
            let {
              doc: Lb,
              customElementCb: Qb
            } = bb;
            const Yb = Lb.defaultView;
            return Yb && Yb.customElements ? Jb(Yb.customElements, "define", (function(bb) {
              return function(Lb, Yb, Vb) {
                try {
                  Qb({
                    define: {
                      name: Lb
                    }
                  })
                } catch (bb) {
                  console.warn(`Custom element callback failed for ${Lb}`)
                }
                return bb.apply(this, [Lb, Yb, Vb])
              }
            })) : () => {}
          }(bb)));
          for (const Lb of bb.plugins) Fb(`plugin:${Lb.name}`, (() => Lb.observer(Lb.callback, Qb, Lb.options)))
        } catch (bb) {
          try {
            rb()
          } catch (bb) {}
          throw bb
        }
        return rb
      }

      function vQ(bb) {
        return void 0 !== window[bb]
      }

      function RQ(bb) {
        return Boolean(void 0 !== window[bb] && window[bb].prototype && "insertRule" in window[bb].prototype && "deleteRule" in window[bb].prototype)
      }
      var dQ = class {
          constructor(bb) {
            VL(this, "generateIdFn", void 0), VL(this, "iframeRemoteIdToLocalIdMap", new WeakMap), VL(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = bb
          }
          getId(bb, Lb, Qb, Yb) {
            if (0 > Lb) return Lb;
            const Vb = Qb || this.getRemoteIdToLocalIdMap(bb),
              Hb = Yb || this.getLocalIdToRemoteIdMap(bb);
            let Sb = Vb.get(Lb);
            return void 0 === Sb && (Sb = this.generateIdFn(), Vb.set(Lb, Sb), Hb.set(Sb, Lb)), Sb
          }
          getIds(bb, Lb) {
            const Qb = this.getRemoteIdToLocalIdMap(bb),
              Yb = this.getLocalIdToRemoteIdMap(bb);
            return Lb.map((Lb => this.getId(bb, Lb, Qb, Yb)))
          }
          getRemoteId(bb, Lb, Qb) {
            var Yb;
            return "number" != typeof Lb || 0 > Lb ? Lb : null !== (Yb = (Qb || this.getLocalIdToRemoteIdMap(bb)).get(Lb)) && void 0 !== Yb ? Yb : -1
          }
          getRemoteIds(bb, Lb) {
            const Qb = this.getLocalIdToRemoteIdMap(bb);
            return Lb.map((Lb => this.getRemoteId(bb, Lb, Qb)))
          }
          reset(bb) {
            if (!bb) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(bb), this.iframeLocalIdToRemoteIdMap.delete(bb)
          }
          getRemoteIdToLocalIdMap(bb) {
            let Lb = this.iframeRemoteIdToLocalIdMap.get(bb);
            return Lb || (Lb = new Map, this.iframeRemoteIdToLocalIdMap.set(bb, Lb)), Lb
          }
          getLocalIdToRemoteIdMap(bb) {
            let Lb = this.iframeLocalIdToRemoteIdMap.get(bb);
            return Lb || (Lb = new Map, this.iframeLocalIdToRemoteIdMap.set(bb, Lb)), Lb
          }
        },
        bY = class {
          constructor(bb) {
            VL(this, "iframes", new WeakMap), VL(this, "crossOriginIframeMap", new WeakMap), VL(this, "crossOriginIframeMirror", new dQ(OL)), VL(this, "crossOriginIframeStyleMirror", void 0), VL(this, "crossOriginIframeRootIdMap", new WeakMap), VL(this, "mirror", void 0), VL(this, "mutationCb", void 0), VL(this, "wrappedEmit", void 0), VL(this, "loadListener", void 0), VL(this, "pageHideListener", void 0), VL(this, "stylesheetManager", void 0), VL(this, "recordCrossOriginIframes", void 0), VL(this, "messageHandler", void 0), VL(this, "nestedIframeListeners", new Map), VL(this, "attachedWindows", new WeakMap), VL(this, "attachedDocuments", new WeakMap), VL(this, "attachedIframes", new Map), VL(this, "loadListenerDisposers", new WeakMap), VL(this, "iframeElementsById", new Map), VL(this, "pageHideHandlers", new WeakMap), this.mutationCb = bb.mutationCb, this.wrappedEmit = bb.wrappedEmit, this.stylesheetManager = bb.stylesheetManager, this.recordCrossOriginIframes = bb.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new dQ(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = bb.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(bb) {
            this.iframes.set(bb, !0), bb.contentWindow && this.crossOriginIframeMap.set(bb.contentWindow, bb)
          }
          registerLoadListenerDisposer(bb, Lb) {
            let Qb = this.loadListenerDisposers.get(bb);
            Qb || (Qb = new Set, this.loadListenerDisposers.set(bb, Qb)), Qb.add(Lb);
            const Yb = this.mirror.getId(bb); - 1 !== Yb && this.iframeElementsById.set(Yb, bb)
          }
          getIframeElementById(bb) {
            var Lb, Qb, Yb;
            return null !== (Lb = null !== (Qb = null === (Yb = this.attachedIframes.get(bb)) || void 0 === Yb ? void 0 : Yb.element) && void 0 !== Qb ? Qb : this.iframeElementsById.get(bb)) && void 0 !== Lb ? Lb : null
          }
          forgetIframeId(bb) {
            this.attachedIframes.delete(bb), this.iframeElementsById.delete(bb)
          }
          disposeLoadListeners(bb) {
            const Lb = this.loadListenerDisposers.get(bb);
            Lb && (Lb.forEach((bb => rQ(bb))), this.loadListenerDisposers.delete(bb))
          }
          removePageHideListener(bb) {
            const Lb = this.pageHideHandlers.get(bb);
            Lb && (Lb.forEach((bb => {
              let {
                win: Lb,
                handler: Qb
              } = bb;
              SQ(Lb, "pagehide", Qb)
            })), this.pageHideHandlers.delete(bb))
          }
          addLoadListener(bb) {
            this.loadListener = bb
          }
          addPageHideListener(bb) {
            this.pageHideListener = bb
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(bb, Lb) {
            const Qb = this.mirror.getId(bb);
            return this.attachedIframes.set(Qb, {
              element: bb,
              content: Lb
            }), Qb
          }
          attachIframe(bb, Lb) {
            var Qb;
            const Yb = this.trackIframeContent(bb, Lb);
            if (bb.contentDocument) {
              let Lb = this.attachedDocuments.get(bb);
              Lb || (Lb = new Set, this.attachedDocuments.set(bb, Lb)), Lb.add(bb.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Yb,
                nextId: null,
                node: Lb
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Vb = bb.contentWindow;
            if (this.recordCrossOriginIframes && Vb && !this.nestedIframeListeners.has(Vb)) {
              const Lb = this.handleMessage.bind(this);
              rQ((() => {
                Vb.addEventListener("message", Lb), this.nestedIframeListeners.set(Vb, Lb);
                let Qb = this.attachedWindows.get(bb);
                Qb || (Qb = new Set, this.attachedWindows.set(bb, Qb)), Qb.add(Vb)
              }))
            }
            rQ((() => {
              const Lb = bb.contentWindow;
              if (!Lb) return;
              let Qb = this.pageHideHandlers.get(bb);
              if (Qb)
                for (const bb of Qb)
                  if (bb.win === Lb) return;
              const Yb = () => {
                var Lb;
                null === (Lb = this.pageHideListener) || void 0 === Lb || Lb.call(this, bb), bb.contentDocument && this.mirror.removeNodeFromMap(bb.contentDocument)
              };
              Lb.addEventListener("pagehide", Yb), Qb || (Qb = new Set, this.pageHideHandlers.set(bb, Qb)), Qb.add({
                win: Lb,
                handler: Yb
              })
            })), null === (Qb = this.loadListener) || void 0 === Qb || Qb.call(this, bb), bb.contentDocument && bb.contentDocument.adoptedStyleSheets && bb.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(bb.contentDocument.adoptedStyleSheets, this.mirror.getId(bb.contentDocument))
          }
          handleMessage(bb) {
            const Lb = bb;
            if ("rrweb" !== Lb.data.type || Lb.origin !== Lb.data.origin) return;
            if (!bb.source) return;
            const Qb = this.crossOriginIframeMap.get(bb.source);
            if (!Qb) return;
            const Yb = this.transformCrossOriginEvent(Qb, Lb.data.event);
            Yb && this.wrappedEmit(Yb, Lb.data.isCheckout)
          }
          transformCrossOriginEvent(bb, Lb) {
            switch (Lb.type) {
              case rb.FullSnapshot: {
                this.crossOriginIframeMirror.reset(bb), this.crossOriginIframeStyleMirror.reset(bb), this.replaceIdOnNode(Lb.data.node, bb);
                const Qb = Lb.data.node.id;
                return this.crossOriginIframeRootIdMap.set(bb, Qb), this.patchRootIdOnNode(Lb.data.node, Qb), this.trackIframeContent(bb, Lb.data.node), {
                  timestamp: Lb.timestamp,
                  type: rb.IncrementalSnapshot,
                  data: {
                    source: fb.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(bb),
                      nextId: null,
                      node: Lb.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case rb.Meta:
              case rb.Load:
              case rb.DomContentLoaded:
                return !1;
              case rb.Plugin:
                return Lb;
              case rb.Custom:
                return this.replaceIds(Lb.data.payload, bb, ["id", "parentId", "previousId", "nextId"]), Lb;
              case rb.IncrementalSnapshot:
                switch (Lb.data.source) {
                  case fb.Mutation:
                    return Lb.data.adds.forEach((Lb => {
                      this.replaceIds(Lb, bb, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Lb.node, bb);
                      const Qb = this.crossOriginIframeRootIdMap.get(bb);
                      Qb && this.patchRootIdOnNode(Lb.node, Qb)
                    })), Lb.data.removes.forEach((Lb => {
                      this.replaceIds(Lb, bb, ["parentId", "id"])
                    })), Lb.data.attributes.forEach((Lb => {
                      this.replaceIds(Lb, bb, ["id"])
                    })), Lb.data.texts.forEach((Lb => {
                      this.replaceIds(Lb, bb, ["id"])
                    })), Lb;
                  case fb.Drag:
                  case fb.TouchMove:
                  case fb.MouseMove:
                    return Lb.data.positions.forEach((Lb => {
                      this.replaceIds(Lb, bb, ["id"])
                    })), Lb;
                  case fb.ViewportResize:
                    return !1;
                  case fb.MediaInteraction:
                  case fb.MouseInteraction:
                  case fb.Scroll:
                  case fb.CanvasMutation:
                  case fb.Input:
                    return this.replaceIds(Lb.data, bb, ["id"]), Lb;
                  case fb.StyleSheetRule:
                  case fb.StyleDeclaration:
                    return this.replaceIds(Lb.data, bb, ["id"]), this.replaceStyleIds(Lb.data, bb, ["styleId"]), Lb;
                  case fb.Font:
                    return Lb;
                  case fb.Selection:
                    return Lb.data.mk.forEach((Lb => {
                      this.replaceIds(Lb, bb, ["start", "end"])
                    })), Lb;
                  case fb.AdoptedStyleSheet:
                    var Qb;
                    return this.replaceIds(Lb.data, bb, ["id"]), this.replaceStyleIds(Lb.data, bb, ["styleIds"]), null === (Qb = Lb.data.styles) || void 0 === Qb || Qb.forEach((Lb => {
                      this.replaceStyleIds(Lb, bb, ["styleId"])
                    })), Lb
                }
            }
            return !1
          }
          replace(bb, Lb, Qb, Yb) {
            for (const Vb of Yb)(Array.isArray(Lb[Vb]) || "number" == typeof Lb[Vb]) && (Lb[Vb] = Array.isArray(Lb[Vb]) ? bb.getIds(Qb, Lb[Vb]) : bb.getId(Qb, Lb[Vb]));
            return Lb
          }
          replaceIds(bb, Lb, Qb) {
            return this.replace(this.crossOriginIframeMirror, bb, Lb, Qb)
          }
          replaceStyleIds(bb, Lb, Qb) {
            return this.replace(this.crossOriginIframeStyleMirror, bb, Lb, Qb)
          }
          replaceIdOnNode(bb, Lb) {
            this.replaceIds(bb, Lb, ["id", "rootId"]), "childNodes" in bb && bb.childNodes.forEach((bb => {
              this.replaceIdOnNode(bb, Lb)
            }))
          }
          patchRootIdOnNode(bb, Lb) {
            bb.type === Xb.Document || bb.rootId || (bb.rootId = Lb), "childNodes" in bb && bb.childNodes.forEach((bb => {
              this.patchRootIdOnNode(bb, Lb)
            }))
          }
          removeIframeById(bb) {
            const Lb = this.attachedIframes.get(bb),
              Qb = (null == Lb ? void 0 : Lb.element) || this.iframeElementsById.get(bb) || this.mirror.RSb(bb);
            if (this.iframeElementsById.delete(bb), Qb) {
              const bb = Qb.contentWindow,
                Lb = this.attachedWindows.get(Qb);
              Lb && (Lb.forEach((bb => {
                const Lb = this.nestedIframeListeners.get(bb);
                Lb && (SQ(bb, "message", Lb), this.nestedIframeListeners.delete(bb)), this.crossOriginIframeMap.delete(bb)
              })), this.attachedWindows.delete(Qb)), bb && this.nestedIframeListeners.has(bb) && (SQ(bb, "message", this.nestedIframeListeners.get(bb)), this.nestedIframeListeners.delete(bb)), bb && this.crossOriginIframeMap.delete(bb), this.iframes.delete(Qb), this.disposeLoadListeners(Qb), this.removePageHideListener(Qb);
              const Yb = this.attachedDocuments.get(Qb);
              Yb && (Yb.forEach((bb => {
                rQ((() => this.mirror.removeNodeFromMap(bb)))
              })), rQ((() => uQ(Qb, Yb))), this.attachedDocuments.delete(Qb))
            }
            Lb && this.attachedIframes.delete(bb)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const bb = [];
            this.attachedIframes.forEach(((Lb, Qb) => {
              this.mirror.has(Qb) || bb.push(Qb)
            })), bb.forEach((bb => this.removeIframeById(bb)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((bb, Lb) => {
              let {
                content: Qb
              } = bb;
              this.mirror.has(Lb) ? this.mutationCb({
                adds: [{
                  parentId: Lb,
                  nextId: null,
                  node: Qb
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Lb)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && SQ(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((bb, Lb) => {
              SQ(Lb, "message", bb)
            })), this.nestedIframeListeners.clear();
            const bb = new Set;
            this.iframeElementsById.forEach((Lb => bb.add(Lb))), this.attachedIframes.forEach((Lb => {
              let {
                element: Qb
              } = Lb;
              return bb.add(Qb)
            })), bb.forEach((bb => {
              this.disposeLoadListeners(bb), this.removePageHideListener(bb)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        LY = class {
          constructor(bb) {
            VL(this, "shadowDoms", new WeakSet), VL(this, "mutationCb", void 0), VL(this, "scrollCb", void 0), VL(this, "bypassOptions", void 0), VL(this, "mirror", void 0), VL(this, "restoreHandlers", []), this.mutationCb = bb.mutationCb, this.scrollCb = bb.scrollCb, this.bypassOptions = bb.bypassOptions, this.mirror = bb.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(bb, Lb) {
            var Qb, Vb;
            if (!rL(bb)) return;
            if (this.shadowDoms.has(bb)) return;
            this.shadowDoms.add(bb);
            const Hb = null !== (Qb = null === (Vb = eb.host(bb)) || void 0 === Vb ? void 0 : Vb.ownerDocument) && void 0 !== Qb ? Qb : Lb,
              {
                observer: Sb,
                buffer: rb
              } = CQ(Yb(Yb({}, this.bypassOptions), {}, {
                doc: Hb,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), bb);
            this.restoreHandlers.push({
              doc: Hb,
              handler() {
                Sb.disconnect(), rb.destroy(), rb.releaseCanvasManager();
                const bb = hQ.indexOf(rb); - 1 !== bb && hQ.splice(bb, 1)
              }
            }), this.restoreHandlers.push({
              doc: Hb,
              handler: qQ(Yb(Yb({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: bb,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              bb.adoptedStyleSheets && bb.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(bb.adoptedStyleSheets, this.mirror.getId(eb.host(bb))), this.restoreHandlers.push({
                doc: Hb,
                handler: UQ({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, bb)
              })
            }), 0)
          }
          observeAttachShadow(bb) {
            rQ((() => {
              const Lb = bb.contentWindow,
                Qb = bb.contentDocument;
              Lb && Qb && this.patchAttachShadow(Lb.Element, Qb)
            }))
          }
          patchAttachShadow(bb, Lb) {
            const Qb = this;
            this.restoreHandlers.push({
              doc: Lb,
              handler: Jb(bb.prototype, "attachShadow", (function(bb) {
                return function(Yb) {
                  const Vb = bb.call(this, Yb),
                    Hb = eb.shadowRoot(this);
                  return Hb && eQ(this) && Qb.addShadowRoot(Hb, Lb), Vb
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((bb => {
              let {
                handler: Lb
              } = bb;
              try {
                Lb()
              } catch (Lb) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(bb) {
            const Lb = [];
            for (const Qb of this.restoreHandlers)
              if (Qb.doc === bb) try {
                Qb.handler()
              } catch (bb) {} else Lb.push(Qb);
            this.restoreHandlers = Lb
          }
        },
        QY = "skip-frame";

      function YY(bb) {
        if ("object" != typeof bb || null === bb) return !1;
        const {
          x: Lb,
          y: Qb,
          width: Yb,
          height: Vb
        } = bb;
        return Number.isFinite(Lb) && Number.isFinite(Qb) && Number.isFinite(Yb) && Number.isFinite(Vb) && Yb >= 0 && Vb >= 0
      }
      for (var VY = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", HY = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), SY = 0; 64 > SY; SY++) HY[VY.charCodeAt(SY)] = SY;
      var rY = function(bb) {
          var Lb, Qb = new Uint8Array(bb),
            Yb = Qb.length,
            Vb = "";
          for (Lb = 0; Yb > Lb; Lb += 3) Vb += VY[Qb[Lb] >> 2], Vb += VY[(3 & Qb[Lb]) << 4 | Qb[Lb + 1] >> 4], Vb += VY[(15 & Qb[Lb + 1]) << 2 | Qb[Lb + 2] >> 6], Vb += VY[63 & Qb[Lb + 2]];
          return Yb % 3 == 2 ? Vb = Vb.substring(0, Vb.length - 1) + "=" : Yb % 3 == 1 && (Vb = Vb.substring(0, Vb.length - 2) + "=="), Vb
        },
        fY = !1,
        mY = new Map,
        AY = (bb, Lb, Qb) => {
          if (!bb || !XY(bb, Lb) && "object" != typeof bb) return;
          const Yb = function(bb, Lb) {
            let Qb = mY.get(bb);
            return Qb || (Qb = new Map, mY.set(bb, Qb)), Qb.has(Lb) || Qb.set(Lb, []), Qb.get(Lb)
          }(Qb, bb.constructor.name);
          let Vb = Yb.indexOf(bb);
          return -1 === Vb && (Vb = Yb.length, Yb.push(bb)), Vb
        };

      function FY(bb, Lb, Qb, Yb) {
        if (bb instanceof Array) return bb.map((bb => FY(bb, Lb, Qb, Yb)));
        if (null === bb) return bb;
        if (bb instanceof Float32Array || bb instanceof Float64Array || bb instanceof Int32Array || bb instanceof Uint32Array || bb instanceof Uint8Array || bb instanceof Uint16Array || bb instanceof Int16Array || bb instanceof Int8Array || bb instanceof Uint8ClampedArray) return {
          rr_type: bb.constructor.name,
          args: [Object.values(bb)]
        };
        if (bb instanceof ArrayBuffer) return {
          rr_type: bb.constructor.name,
          base64: rY(bb)
        };
        if (bb instanceof DataView) return {
          rr_type: bb.constructor.name,
          args: [FY(bb.buffer, Lb, Qb, Yb), bb.byteOffset, bb.byteLength]
        };
        if (bb instanceof HTMLImageElement) {
          const Lb = bb.constructor.name,
            {
              src: Qb
            } = bb;
          return {
            rr_type: Lb,
            src: Qb
          }
        }
        if (bb instanceof HTMLCanvasElement) {
          const Lb = "HTMLImageElement";
          let Qb;
          try {
            Qb = bb.toDataURL(Yb.type, Yb.quality)
          } catch (bb) {
            throw function(bb) {
              "SecurityError" === (null == bb ? void 0 : bb.name) ? fY || (fY = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", bb)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", bb)
            }(bb), bb
          }
          return {
            rr_type: Lb,
            src: Qb
          }
        }
        return bb instanceof ImageData ? {
          rr_type: bb.constructor.name,
          args: [FY(bb.data, Lb, Qb, Yb), bb.width, bb.height]
        } : XY(bb, Lb) || "object" == typeof bb ? {
          rr_type: bb.constructor.name,
          index: AY(bb, Lb, Qb)
        } : bb
      }
      var wY = (bb, Lb, Qb, Yb) => bb.map((bb => FY(bb, Lb, Qb, Yb))),
        XY = (bb, Lb) => {
          const Qb = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((bb => "function" == typeof Lb[bb]));
          return Boolean(Qb.find((Qb => bb instanceof Lb[Qb])))
        },
        GY = ["webgl", "webgl2"];

      function TY(bb) {
        return "nodeType" in bb
      }

      function kY(bb, Lb, Qb, Vb) {
        const Hb = [];
        try {
          if (Vb) {
            const Vb = function(bb, Lb, Qb) {
              const Vb = bb.GPUCanvasContext;
              if ((null == Vb ? void 0 : Vb.prototype) && "function" == typeof Vb.prototype.configure) return Jb(Vb.prototype, "configure", (function(Vb) {
                return function(Hb) {
                  const Sb = function(bb) {
                    const {
                      canvas: Lb
                    } = bb;
                    return Lb && "object" == typeof Lb ? Lb : null
                  }(this);
                  if (!Sb || TY(Sb) && aQ(Sb, Lb, Qb, !0)) return Vb.call(this, Hb);
                  TY(Sb) && !("__context" in Sb) && (Sb.__context = "webgpu");
                  const rb = function(bb) {
                    const Lb = bb.GPUTextureUsage;
                    return Lb ? Lb.COPY_SRC | Lb.RENDER_ATTACHMENT : null
                  }(bb);
                  return Vb.call(this, null !== rb && Hb ? Yb(Yb({}, Hb), {}, {
                    usage: "number" == typeof Hb.usage ? Hb.usage | rb : rb
                  }) : Hb)
                }
              }))
            }(bb, Lb, Qb);
            Vb && Hb.push(Vb)
          }
          const Sb = Jb(bb.HTMLCanvasElement.prototype, "getContext", (function(bb) {
            return function(Yb) {
              const Hb = function(bb) {
                return "experimental-webgl" === bb ? "webgl" : bb
              }(Yb);
              for (var Sb = arguments.length, rb = new Array(Sb > 1 ? Sb - 1 : 0), fb = 1; fb < Sb; fb++) rb[fb - 1] = arguments[fb];
              if (!aQ(this, Lb, Qb, !0) && ("__context" in this || (this.__context = Hb), Vb && GY.includes(Hb)))
                if (rb[0] && "object" == typeof rb[0]) {
                  const bb = rb[0];
                  bb.preserveDrawingBuffer || (bb.preserveDrawingBuffer = !0)
                } else rb.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return bb.apply(this, [Yb, ...rb])
            }
          }));
          Hb.push(Sb)
        } catch (bb) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Hb.forEach((bb => bb()))
        }
      }

      function iY(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = [],
          fb = Object.getOwnPropertyNames(bb);
        for (const mb of fb)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(mb)) try {
            if ("function" != typeof bb[mb]) continue;
            const fb = Jb(bb, mb, (function(bb) {
              return function() {
                for (var rb = arguments.length, fb = new Array(rb), Ab = 0; Ab < rb; Ab++) fb[Ab] = arguments[Ab];
                const Fb = bb.apply(this, fb);
                if (AY(Fb, Hb, this), this.canvas && "tagName" in this.canvas && !aQ(this.canvas, Yb, Vb, !0)) {
                  let Yb;
                  try {
                    Yb = wY(fb, Hb, this, Sb)
                  } catch (bb) {}
                  Yb && Qb(this.canvas, {
                    type: Lb,
                    property: mb,
                    args: Yb
                  })
                }
                return Fb
              }
            }));
            rb.push(fb)
          } catch (Hb) {
            const Sb = wQ(bb, mb, {
              set(bb) {
                this.canvas && "tagName" in this.canvas && !aQ(this.canvas, Yb, Vb, !0) && Qb(this.canvas, {
                  type: Lb,
                  property: mb,
                  args: [bb],
                  setter: !0
                })
              }
            });
            rb.push(Sb)
          }
        return rb
      }
      var aY = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        lY = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", aY], {
          type: "text/javascript;charset=utf-8"
        });

      function NY(bb) {
        let Lb;
        try {
          if (Lb = lY && (self.URL || self.webkitURL).createObjectURL(lY), !Lb) throw "";
          const Qb = new Worker(Lb, {
            name: null == bb ? void 0 : bb.name
          });
          return Qb.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Lb)
          })), Qb
        } catch (Lb) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(aY), {
            name: null == bb ? void 0 : bb.name
          })
        }
      }
      var sY = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function xY(bb) {
        for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
        console.warn(`[replay] canvas capture: ${bb}`, ...Qb)
      }
      var zY, PY, gY, JY = class {
          onFullSnapshot() {
            var bb;
            null === (bb = this.resetFrameDedup) || void 0 === bb || bb.call(this)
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
          constructor(bb) {
            VL(this, "pendingCanvasMutations", new Map), VL(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), VL(this, "mirror", void 0), VL(this, "mutationCb", void 0), VL(this, "resetObservers", void 0), VL(this, "frozen", !1), VL(this, "locked", !1), VL(this, "rafIdTimestamp", null), VL(this, "rafIdFlush", null), VL(this, "refCount", 0), VL(this, "torndown", !1), VL(this, "resetFrameDedup", null), VL(this, "processMutation", ((bb, Lb) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(bb) || this.pendingCanvasMutations.set(bb, []), this.pendingCanvasMutations.get(bb).push(Lb)
            }));
            const {
              sampling: Lb = "all",
              win: Qb,
              blockClass: Yb,
              blockSelector: Vb,
              recordCanvas: Hb,
              dataURLOptions: Sb,
              resolutionScale: rb,
              canvasMasking: fb
            } = bb;
            this.mutationCb = bb.mutationCb, this.mirror = bb.mirror, Hb && "all" === Lb && this.initCanvasMutationObserver(Qb, Yb, Vb, Sb), Hb && "number" == typeof Lb && this.initCanvasFPSObserver(Lb, Qb, Yb, Vb, {
              dataURLOptions: Sb,
              resolutionScale: rb,
              canvasMasking: fb
            })
          }
          initCanvasFPSObserver(bb, Lb, Qb, Yb, Vb) {
            var Sb = this;
            if (!("OffscreenCanvas" in Lb)) return void xY("disabled because this browser does not support OffscreenCanvas");
            const rb = "number" == typeof Vb.resolutionScale && Number.isFinite(Vb.resolutionScale) ? Math.min(1, Math.max(.1, Vb.resolutionScale)) : 1,
              fb = kY(Lb, Qb, Yb, !0),
              mb = new Map;
            let Ab;
            try {
              Ab = new NY
            } catch (bb) {
              return xY(`disabled because the encode worker did not start. ${sY}`, bb), void fb()
            }
            let wb = !1;
            Ab.onerror = bb => {
              var Lb;
              wb = !0, xY(`stopped because the encode worker failed. ${sY}`, bb), cancelAnimationFrame(kb), null === (Lb = Ab.terminate) || void 0 === Lb || Lb.call(Ab), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Ab.postMessage({
                resetFrameDedup: !0
              })
            }, Ab.onmessage = bb => {
              const {
                id: Lb
              } = bb.data;
              if (mb.set(Lb, !1), !("base64" in bb.data)) return;
              const {
                base64: Qb,
                type: Yb,
                displayWidth: Vb,
                displayHeight: Hb
              } = bb.data;
              this.mutationCb({
                id: Lb,
                type: Fb["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Vb, Hb]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Qb
                      }],
                      type: Yb
                    }]
                  }, 0, 0, Vb, Hb]
                }],
                displayWidth: Vb,
                displayHeight: Hb
              })
            };
            let Xb = !1,
              Gb = !1;
            const Tb = 1e3 / bb;
            let kb, ib = 0;
            const ab = bb => {
              var fb;
              wb || (ib && Tb > bb - ib || (ib = bb, (() => {
                const bb = [],
                  Vb = Lb => {
                    try {
                      Lb.querySelectorAll("canvas").forEach((Lb => {
                        aQ(Lb, Qb, Yb, !0) || bb.push(Lb)
                      })), Lb.querySelectorAll("*").forEach((bb => {
                        bb.shadowRoot && Vb(bb.shadowRoot)
                      }))
                    } catch (bb) {}
                  };
                return Vb(Lb.document), bb
              })().forEach((fb = Hb((function*(bb) {
                const Lb = Sb.mirror.getId(bb);
                if (-1 !== Lb && !mb.get(Lb) && 0 !== bb.width && 0 !== bb.height) {
                  mb.set(Lb, !0);
                  try {
                    if (["webgl", "webgl2"].includes(bb.__context)) {
                      var Qb, Yb;
                      const Vb = bb.getContext(bb.__context);
                      if (null == Vb || null === (Qb = Vb.isContextLost) || void 0 === Qb ? void 0 : Qb.call(Vb)) return void mb.set(Lb, !1);
                      !1 === (null == Vb || null === (Yb = Vb.getContextAttributes()) || void 0 === Yb ? void 0 : Yb.preserveDrawingBuffer) && Vb.clear(Vb.COLOR_BUFFER_BIT)
                    }
                    const Hb = bb.clientWidth || bb.width,
                      Sb = bb.clientHeight || bb.height,
                      fb = Math.max(1, Math.round(Hb * rb)),
                      Fb = Math.max(1, Math.round(Sb * rb)),
                      wb = function(bb, Lb, Qb, Yb, Vb, Hb) {
                        if (!bb || "function" != typeof bb.regionsFn) return;
                        let Sb;
                        try {
                          Sb = bb.regionsFn(Lb)
                        } catch (bb) {
                          return QY
                        }
                        if (void 0 === Sb) return;
                        if (!Array.isArray(Sb) || !Sb.every(YY)) return QY;
                        const rb = Qb / Vb,
                          fb = Yb / Hb;
                        return Sb.filter((bb => bb.width > 0 && bb.height > 0)).map((bb => {
                          const Lb = Math.floor(bb.x * rb),
                            Qb = Math.floor(bb.y * fb);
                          return {
                            x: Lb,
                            y: Qb,
                            width: Math.ceil((bb.x + bb.width) * rb) - Lb,
                            height: Math.ceil((bb.y + bb.height) * fb) - Qb
                          }
                        }))
                      }(Vb.canvasMasking, bb, fb, Fb, Hb, Sb);
                    if ("skip-frame" === wb) return Xb || (Xb = !0, xY("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void mb.set(Lb, !1);
                    const Gb = yield createImageBitmap(bb, 1 > rb ? {
                      resizeWidth: fb,
                      resizeHeight: Fb,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: fb,
                      resizeHeight: Fb
                    });
                    Ab.postMessage({
                      id: Lb,
                      bitmap: Gb,
                      width: fb,
                      height: Fb,
                      displayWidth: Hb,
                      displayHeight: Sb,
                      dataURLOptions: Vb.dataURLOptions,
                      maskRegions: wb
                    }, [Gb])
                  } catch (bb) {
                    Gb || (Gb = !0, xY("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", bb)), mb.set(Lb, !1)
                  }
                }
              })), function(bb) {
                return fb.apply(this, arguments)
              }))), kb = requestAnimationFrame(ab))
            };
            kb = requestAnimationFrame(ab), this.resetObservers = () => {
              var bb;
              fb(), cancelAnimationFrame(kb), null === (bb = Ab.terminate) || void 0 === bb || bb.call(Ab), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(bb, Lb, Qb, Yb) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Vb = kY(bb, Lb, Qb, !1),
              Hb = function(bb, Lb, Qb, Yb, Vb) {
                const Hb = [],
                  Sb = Object.getOwnPropertyNames(Lb.CanvasRenderingContext2D.prototype);
                for (const rb of Sb) try {
                  if ("function" != typeof Lb.CanvasRenderingContext2D.prototype[rb]) continue;
                  const Sb = Jb(Lb.CanvasRenderingContext2D.prototype, rb, (function(Hb) {
                    return function() {
                      for (var Sb = arguments.length, fb = new Array(Sb), mb = 0; mb < Sb; mb++) fb[mb] = arguments[mb];
                      return aQ(this.canvas, Qb, Yb, !0) || setTimeout((() => {
                        let Qb;
                        try {
                          Qb = wY(fb, Lb, this, Vb)
                        } catch (bb) {
                          return
                        }
                        bb(this.canvas, {
                          type: Fb["2D"],
                          property: rb,
                          args: Qb
                        })
                      }), 0), Hb.apply(this, fb)
                    }
                  }));
                  Hb.push(Sb)
                } catch (Vb) {
                  const Sb = wQ(Lb.CanvasRenderingContext2D.prototype, rb, {
                    set(Lb) {
                      aQ(this.canvas, Qb, Yb, !0) || bb(this.canvas, {
                        type: Fb["2D"],
                        property: rb,
                        args: [Lb],
                        setter: !0
                      })
                    }
                  });
                  Hb.push(Sb)
                }
                return () => {
                  Hb.forEach((bb => bb()))
                }
              }(this.processMutation.bind(this), bb, Lb, Qb, Yb),
              Sb = function(bb, Lb, Qb, Yb, Vb) {
                const Hb = [];
                return void 0 !== Lb.WebGLRenderingContext && Hb.push(...iY(Lb.WebGLRenderingContext.prototype, Fb.WebGL, bb, Qb, Yb, Lb, Vb)), void 0 !== Lb.WebGL2RenderingContext && Hb.push(...iY(Lb.WebGL2RenderingContext.prototype, Fb.WebGL2, bb, Qb, Yb, Lb, Vb)), () => {
                  Hb.forEach((bb => bb()))
                }
              }(this.processMutation.bind(this), bb, Lb, Qb, Yb);
            this.resetObservers = () => {
              Vb(), Hb(), Sb()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const bb = Lb => {
              this.rafStamps.latestId = Lb, this.rafIdTimestamp = requestAnimationFrame(bb)
            };
            this.rafIdTimestamp = requestAnimationFrame(bb)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((bb, Lb) => {
              const Qb = this.mirror.getId(Lb);
              this.flushPendingCanvasMutationFor(Lb, Qb)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(bb, Lb) {
            if (this.frozen || this.locked) return;
            const Qb = this.pendingCanvasMutations.get(bb);
            if (!Qb || -1 === Lb) return;
            const Yb = Qb.map((bb => function(bb, Lb) {
                if (null == bb) return {};
                var Qb, Yb, Vb = function(bb, Lb) {
                  if (null == bb) return {};
                  var Qb = {};
                  for (var Yb in bb)
                    if ({}.hasOwnProperty.call(bb, Yb)) {
                      if (Lb.includes(Yb)) continue;
                      Qb[Yb] = bb[Yb]
                    } return Qb
                }(bb, Lb);
                if (Object.getOwnPropertySymbols) {
                  var Hb = Object.getOwnPropertySymbols(bb);
                  for (Yb = 0; Hb.length > Yb; Yb++) Lb.includes(Qb = Hb[Yb]) || {}.propertyIsEnumerable.call(bb, Qb) && (Vb[Qb] = bb[Qb])
                }
                return Vb
              }(bb, Sb))),
              {
                type: Vb
              } = Qb[0];
            this.mutationCb({
              id: Lb,
              type: Vb,
              commands: Yb
            }), this.pendingCanvasMutations.delete(bb)
          }
        },
        eY = class {
          constructor(bb) {
            var Lb;
            VL(this, "trackedLinkElements", new WeakSet), VL(this, "pendingDeferredSheets", new Set), VL(this, "mutationCb", void 0), VL(this, "adoptedStyleSheetCb", void 0), VL(this, "maskAllElementAttributes", void 0), VL(this, "maskAttributeFn", void 0), VL(this, "styleMirror", new gQ), this.mutationCb = bb.mutationCb, this.adoptedStyleSheetCb = bb.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Lb = bb.maskAllElementAttributes) && void 0 !== Lb && Lb, this.maskAttributeFn = bb.maskAttributeFn
          }
          attachLinkElement(bb, Lb) {
            "_cssText" in Lb.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Lb.id,
                attributes: Lb.attributes
              }]
            }), this.trackLinkElement(bb)
          }
          beginDeferredLinkInlining(bb, Lb) {
            if (-1 === Lb || !bb.isConnected) return null;
            let Qb = null,
              Yb = null;
            try {
              Yb = bb.sheet, Yb && (Qb = function(bb) {
                const Lb = [];
                let Qb = !1,
                  Yb = null;
                const Vb = new Map;

                function Hb(bb) {
                  const Vb = Lb.pop();
                  if ("group" === Vb.kind) {
                    if (null === bb) {
                      for (; Lb.length > 0 && "group" === Lb[Lb.length - 1].kind;) Lb.pop();
                      return void Hb(null)
                    }
                    const Qb = Lb[Lb.length - 1];
                    return Qb.parts.push(bb), void(Qb.index += 1)
                  }
                  if (!Vb.importRule) return Qb = !0, void(Yb = bb);
                  Sb(Lb[Lb.length - 1], Vb.importRule, bb)
                }

                function Sb(bb, Lb, Qb) {
                  try {
                    let Vb;
                    try {
                      Vb = Qb || mL(Lb)
                    } catch (bb) {
                      Vb = Lb.cssText
                    }
                    try {
                      var Yb;
                      Vb && (null === (Yb = Lb.styleSheet) || void 0 === Yb ? void 0 : Yb.href) && (Vb = pL(Vb, Lb.styleSheet.href))
                    } catch (bb) {}
                    Vb && bb.parts.push(Vb), bb.index += 1
                  } catch (bb) {
                    Hb(null)
                  }
                }

                function rb(bb) {
                  const Qb = bb.rules[bb.index];
                  if ("sheet" === bb.kind && GL(Qb)) {
                    const Yb = Vb.get(Qb);
                    return null === Yb ? (bb.parts.push(Qb.cssText), void(bb.index += 1)) : Yb ? void Lb.push({
                      kind: "sheet",
                      sheet: Yb.sheet,
                      rules: Yb.rules,
                      sheetHref: Yb.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Qb
                    }) : void Sb(bb, Qb, null)
                  }
                  if (function(bb, Qb) {
                      try {
                        const Yb = function(bb) {
                          const Lb = bb;
                          if (!Lb.cssRules || 0 === Lb.cssRules.length) return null;
                          if (Lb.media && "string" == typeof Lb.media.mediaText) return `@media ${Lb.media.mediaText} {`;
                          if (TL(bb)) {
                            if ("number" == typeof Lb.type && 1 !== Lb.type) return null;
                            const Qb = Lb.style ? Lb.style.cssText : "";
                            return `${bb.selectorText} {${Qb?" "+Qb:""}`
                          }
                          if ("containerName" in Lb) return "string" != typeof Lb.containerQuery || Lb.containerName && !kL.test(Lb.containerName) ? null : `@container ${Lb.containerName?`${Lb.containerName} `:""}${Lb.containerQuery} {`;
                          if ("string" == typeof Lb.conditionText) {
                            let Yb = "";
                            try {
                              var Qb;
                              Yb = (null === (Qb = bb.constructor) || void 0 === Qb ? void 0 : Qb.name) || ""
                            } catch (bb) {
                              return null
                            }
                            return "" === Yb || "Object" === Yb || "CSSSupportsRule" === Yb ? `@supports ${Lb.conditionText} {` : null
                          }
                          return "string" == typeof Lb.name ? "keyText" in Lb.cssRules[0] ? kL.test(Lb.name) ? `@keyframes ${Lb.name} {` : null : "" === Lb.name ? "@layer {" : iL.test(Lb.name) ? `@layer ${Lb.name} {` : null : null
                        }(bb);
                        if (null === Yb) return !1;
                        const Vb = Qb.sheetHref;
                        return Lb.push({
                          kind: "group",
                          rules: Array.from(bb.cssRules),
                          sheetHref: Vb,
                          index: 0,
                          parts: [],
                          prelude: Vb ? pL(Yb, Vb) : Yb,
                          fixColons: "sheet" === Qb.kind && TL(bb) && bb.selectorText.includes(":")
                        }), !0
                      } catch (bb) {
                        return !1
                      }
                    }(Qb, bb)) return;
                  let Yb = Qb.cssText;
                  "sheet" === bb.kind && TL(Qb) && Qb.selectorText.includes(":") && (Yb = XL(Yb)), bb.parts.push(bb.sheetHref ? pL(Yb, bb.sheetHref) : Yb), bb.index += 1
                }
                return function(bb) {
                  try {
                    const Qb = bb.rules || bb.cssRules;
                    if (!Qb) return !1;
                    nb(Qb);
                    let Yb = bb.href;
                    !Yb && bb.ownerNode && (Yb = bb.ownerNode.baseURI);
                    const Hb = Array.from(Qb);
                    return Lb.push({
                        kind: "sheet",
                        sheet: bb,
                        rules: Hb,
                        sheetHref: Yb,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(bb, Lb) {
                        const Qb = [{
                          sheet: Lb,
                          rules: bb,
                          index: 0
                        }];
                        for (; Qb.length > 0;) {
                          const Lb = Qb[Qb.length - 1];
                          if (Lb.index >= Lb.rules.length) {
                            Qb.pop();
                            continue
                          }
                          const Yb = Lb.rules[Lb.index];
                          if (Lb.index += 1, !GL(Yb) || Vb.has(Yb)) continue;
                          let Hb = null;
                          try {
                            Hb = Yb.styleSheet
                          } catch (bb) {
                            Vb.set(Yb, null);
                            continue
                          }
                          if (Hb && !Qb.some((bb => bb.sheet === Hb))) try {
                            const bb = Hb.rules || Hb.cssRules;
                            if (!bb) continue;
                            nb(bb);
                            let Lb = Hb.href;
                            !Lb && Hb.ownerNode && (Lb = Hb.ownerNode.baseURI);
                            const Sb = Array.from(bb);
                            Vb.set(Yb, {
                              sheet: Hb,
                              rules: Sb,
                              sheetHref: Lb
                            }), Qb.push({
                              sheet: Hb,
                              rules: Sb,
                              index: 0
                            })
                          } catch (bb) {}
                        }
                      }(Hb, bb), !0
                  } catch (bb) {
                    return !1
                  }
                }(bb) || (Qb = !0), {
                  advance(bb) {
                    if (Qb) return !0;
                    const Vb = Kb();
                    let Sb = bb > 0 ? bb : 1;
                    try {
                      for (; !Qb && Sb > 0;) {
                        const Qb = Lb[Lb.length - 1];
                        if (Qb.index >= Qb.rules.length) {
                          let Lb = null;
                          try {
                            if ("group" === Qb.kind) {
                              const bb = Qb.prelude + Qb.parts.join("") + "}";
                              Lb = Qb.fixColons ? XL(bb) : bb
                            } else Lb = fL(Qb.parts.join(""))
                          } catch (bb) {}
                          Hb(Lb)
                        } else {
                          Sb -= 1;
                          try {
                            rb(Qb)
                          } catch (bb) {
                            Hb(null)
                          }
                        }
                      }
                    } catch (bb) {
                      Qb = !0, Yb = null
                    } finally {
                      Rb(Kb() - Vb)
                    }
                    return Qb
                  },
                  text: () => Qb ? Yb : null,
                  remainingRules() {
                    if (Qb) return 0;
                    let bb = 0;
                    for (const Qb of Lb) bb += Qb.rules.length - Qb.index;
                    return bb
                  }
                }
              }(Yb))
            } catch (bb) {}
            if (!Qb || !Yb) return LL(), null;
            const Vb = Qb;
            let Hb = !1;
            const Sb = {
              sheet: Yb,
              invalidate() {
                Hb = !0
              }
            };
            this.pendingDeferredSheets.add(Sb);
            let rb = !1;
            return {
              advance: Qb => {
                if (rb) return !0;
                const fb = Kb(),
                  mb = jb();
                let Ab = !0;
                try {
                  if (Hb) return rb = !0, LL(), !0;
                  if (!Vb.advance(Qb)) return Ab = !1, !1;
                  rb = !0;
                  const Sb = Vb.text();
                  if (!bb.isConnected) return !0;
                  let fb = null;
                  try {
                    fb = bb.sheet
                  } catch (bb) {}
                  return fb !== Yb ? (LL(), !0) : Sb ? (this.emitCssTextMutation(bb, Lb, Sb), !0) : (LL(), !0)
                } finally {
                  Ab && this.pendingDeferredSheets.delete(Sb), Ib(Fb = Kb() - fb, null != (wb = mb) ? wb : pb) || (Wb.totalMs += Fb, Fb > Wb.slowestSliceMs && (Wb.slowestSliceMs = Fb))
                }
                var Fb, wb
              },
              remainingRules: () => Vb.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Sb)
              }
            }
          }
          onCssomSheetMutation(bb) {
            if (bb && 0 !== this.pendingDeferredSheets.size)
              for (const Lb of this.pendingDeferredSheets) Lb.sheet === bb && (this.pendingDeferredSheets.delete(Lb), Lb.invalidate())
          }
          inlineDeferredLinkElement(bb, Lb) {
            var Qb;
            null === (Qb = this.beginDeferredLinkInlining(bb, Lb)) || void 0 === Qb || Qb.advance(1 / 0)
          }
          emitCssTextMutation(bb, Lb, Qb) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Lb,
                attributes: {
                  _cssText: xL({
                    element: bb,
                    name: "_cssText",
                    value: Qb,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(bb) {
            this.trackedLinkElements.has(bb) || (this.trackedLinkElements.add(bb), this.trackStylesheetInLinkElement(bb))
          }
          adoptStyleSheets(bb, Lb) {
            if (0 === bb.length) return;
            const Qb = {
                id: Lb,
                styleIds: []
              },
              Yb = [];
            for (const Vb of bb) {
              let bb;
              if (this.styleMirror.has(Vb)) bb = this.styleMirror.getId(Vb);
              else {
                const Lb = this.styleMirror.add(Vb);
                bb = Lb;
                const Qb = Kb();
                try {
                  vb((() => {
                    try {
                      const bb = Vb.rules || Vb.cssRules;
                      bb && nb(bb)
                    } catch (bb) {}
                    Yb.push({
                      styleId: Lb,
                      rules: Array.from(Vb.rules || CSSRule, ((bb, Lb) => ({
                        rule: wL(bb, Vb.href),
                        index: Lb
                      })))
                    })
                  }))
                } finally {
                  Rb(Kb() - Qb)
                }
              }
              Qb.styleIds.push(bb)
            }
            Yb.length > 0 && (Qb.styles = Yb), this.adoptedStyleSheetCb(Qb)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), vL.forEach((bb => bb.abort())), vL.clear()
          }
          trackStylesheetInLinkElement(bb) {}
        },
        KY = class {
          constructor() {
            VL(this, "nodeMap", new WeakMap), VL(this, "active", !1)
          }
          inOtherBuffer(bb, Lb) {
            const Qb = this.nodeMap.get(bb);
            return Qb && Array.from(Qb).some((bb => bb !== Lb))
          }
          add(bb, Lb) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(bb, (this.nodeMap.get(bb) || new Set).add(Lb))
          }
          destroy() {}
        },
        pY = !1;
      try {
        if (2 !== Array.from([1], (bb => 2 * bb))[0]) {
          var MY;
          const bb = document.createElement("iframe");
          document.body.appendChild(bb), Array.from = (null === (MY = bb.contentWindow) || void 0 === MY ? void 0 : MY.Array.from) || Array.from, document.body.removeChild(bb)
        }
      } catch (bb) {
        console.debug("Unable to override Array.from", bb)
      }
      var oY = new aL,
        jY = new Set([fb.Mutation, fb.MediaInteraction, fb.StyleSheetRule, fb.CanvasMutation, fb.Font, fb.Log, fb.StyleDeclaration, fb.AdoptedStyleSheet]);

      function IY(bb) {
        const Lb = window;
        if ("function" == typeof Lb.requestIdleCallback) {
          const Qb = Lb.requestIdleCallback(bb, {
            timeout: 2e3
          });
          return {
            cancel() {
              var bb;
              return null === (bb = Lb.cancelIdleCallback) || void 0 === bb ? void 0 : bb.call(Lb, Qb)
            }
          }
        }
        const Qb = setTimeout(bb, 250);
        return {
          cancel: () => clearTimeout(Qb)
        }
      }

      function EY() {
        let bb, Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Qb = !1,
          Vb = !1;
        const {
          emit: Hb,
          checkoutEveryNms: Sb,
          checkoutEveryNth: mb,
          blockClass: Ab = "rr-block",
          blockSelector: Fb = null,
          ignoreClass: wb = "rr-ignore",
          ignoreSelector: Xb = null,
          maskTextClass: Gb = "rr-mask",
          maskTextSelector: Tb = null,
          inlineStylesheet: kb = !0,
          inlineStylesheetBudgetRules: ib,
          maskAllInputs: ab,
          maskInputOptions: lb,
          slimDOMOptions: Nb,
          maskInputFn: sb,
          maskTextFn: xb,
          maskAllElementAttributes: zb = !1,
          maskAttributeFn: Pb,
          hooks: gb,
          packFn: Jb,
          sampling: Kb = {},
          dataURLOptions: pb = {},
          canvasResolutionScale: Mb,
          canvasMasking: jb,
          mousemoveWait: Ib,
          recordDOM: Eb = !0,
          recordCanvas: Ob = !1,
          recordCrossOriginIframes: Bb = !1,
          recordAfter: hb = ("DOMContentLoaded" === Lb.recordAfter ? Lb.recordAfter : "load"),
          userTriggeredOnInput: tb = !1,
          collectFonts: Cb = !1,
          inlineImages: qb = !1,
          plugins: ub,
          keepIframeSrcFn: cb = () => !1,
          ignoreCSSAttributes: yb = new Set([]),
          attributeFilter: Wb,
          errorHandler: Zb
        } = Lb;
        ! function(bb) {
          pQ = bb
        }(Zb);
        const nb = Yb({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, pb),
          vb = !Bb || window.parent === window;
        let Rb = !1;
        if (!vb) try {
          window.parent.document && (Rb = !1)
        } catch (Lb) {
          Rb = !0
        }
        if (vb && !Hb) throw new Error("emit function is required");
        if (!vb && !Rb) return () => {};
        void 0 !== Ib && void 0 === Kb.mousemove && (Kb.mousemove = Ib), oY.reset();
        const db = !0 === ab ? {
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
          } : void 0 !== lb ? lb : {
            password: !0
          },
          LL = YQ(void 0 !== Nb && Nb);
        let YL;
        ! function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in bb && !bb.NodeList.prototype.forEach && (bb.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in bb && !bb.DOMTokenList.prototype.forEach && (bb.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let VL = 0;
        const HL = new Map;
        let SL, rL;
        const fL = bb => {
          for (const Lb of ub || []) Lb.eventProcessor && (bb = Lb.eventProcessor(bb));
          return Jb && !Rb && (bb = Jb(bb)), bb
        };
        zY = (bb, Lb) => {
          var Qb;
          const Yb = bb;
          if (Yb.timestamp = XQ(), !(null === (Qb = hQ[0]) || void 0 === Qb ? void 0 : Qb.isFrozen()) || Yb.type === rb.FullSnapshot || Yb.type === rb.IncrementalSnapshot && jY.has(Yb.data.source) || hQ.forEach((bb => bb.unfreeze())), vb) null == Hb || Hb(fL(Yb), Lb);
          else if (Rb) {
            const bb = {
              type: "rrweb",
              event: fL(Yb),
              origin: window.location.origin,
              isCheckout: Lb
            };
            window.parent.postMessage(bb, "*")
          }
          if (Yb.type === rb.FullSnapshot) YL = Yb, VL = 0;
          else if (Yb.type === rb.IncrementalSnapshot) {
            if (Yb.data.source === fb.Mutation && Yb.data.isAttachIframe) return;
            VL++, (mb && VL >= mb || Sb && Yb.timestamp - YL.timestamp > Sb) && PY(!0)
          }
        };
        const mL = bb => {
            if (bb.removes && bb.removes.length > 0) {
              const Lb = bb.adds.length > 0 ? new Set(bb.adds.map((bb => bb.node.id))) : null,
                Qb = new Set;
              if (bb.adds.length > 0)
                for (const Yb of bb.adds) {
                  const bb = oY.RSb(Yb.node.id);
                  bb && "IFRAME" === bb.nodeName && Qb.add(bb)
                }
              bb.removes.forEach((bb => {
                let {
                  id: Yb
                } = bb;
                if (Lb && Lb.has(Yb)) return;
                const Vb = XL.getIframeElementById(Yb);
                Vb && Qb.has(Vb) ? XL.forgetIframeId(Yb) : (null == SL || SL(Yb), XL.removeIframeById(Yb))
              })), null == rL || rL(), XL.cleanupDetachedIframes()
            }
            zY({
              type: rb.IncrementalSnapshot,
              data: Yb({
                source: fb.Mutation
              }, bb)
            })
          },
          AL = bb => zY({
            type: rb.IncrementalSnapshot,
            data: Yb({
              source: fb.Scroll
            }, bb)
          }),
          FL = bb => zY({
            type: rb.IncrementalSnapshot,
            data: Yb({
              source: fb.CanvasMutation
            }, bb)
          }),
          wL = new eY({
            mutationCb: mL,
            adoptedStyleSheetCb: bb => zY({
              type: rb.IncrementalSnapshot,
              data: Yb({
                source: fb.AdoptedStyleSheet
              }, bb)
            }),
            maskAllElementAttributes: zb,
            maskAttributeFn: Pb
          }),
          XL = new bY({
            mirror: oY,
            mutationCb: mL,
            stylesheetManager: wL,
            recordCrossOriginIframes: Bb,
            wrappedEmit: zY
          });
        for (const Yb of ub || []) Yb.getMirror && Yb.getMirror({
          nodeMirror: oY,
          crossOriginIframeMirror: XL.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: XL.crossOriginIframeStyleMirror
        });
        const GL = new KY,
          TL = null == jb ? void 0 : jb.configured;
        gY = new JY({
          recordCanvas: Ob,
          mutationCb: FL,
          win: window,
          blockClass: Ab,
          blockSelector: Fb,
          mirror: oY,
          sampling: Kb.canvas,
          dataURLOptions: nb,
          resolutionScale: Mb,
          canvasMasking: jb
        });
        const kL = new LY({
          mutationCb: mL,
          scrollCb: AL,
          bypassOptions: {
            blockClass: Ab,
            blockSelector: Fb,
            maskTextClass: Gb,
            maskTextSelector: Tb,
            inlineStylesheet: kb,
            maskInputOptions: db,
            dataURLOptions: nb,
            maskTextFn: xb,
            maskInputFn: sb,
            maskAllElementAttributes: zb,
            maskAttributeFn: Pb,
            recordCanvas: Ob,
            canvasMaskingConfigured: TL,
            inlineImages: qb,
            sampling: Kb,
            slimDOMOptions: LL,
            iframeManager: XL,
            stylesheetManager: wL,
            canvasManager: gY,
            keepIframeSrcFn: cb,
            processedNodeManager: GL,
            attributeFilter: Wb
          },
          mirror: oY
        });
        PY = function() {
          let Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Eb) {
            Db(ib);
            try {
              if (zY({
                  type: rb.Meta,
                  data: {
                    href: window.location.href,
                    width: kQ(),
                    height: TQ()
                  }
                }, Lb), Qb) return;
              null == bb || bb.cancel(), bb = void 0, wL.reset(), kL.init(), hQ.forEach((bb => bb.lock()));
              let Yb = null,
                Vb = [];
              try {
                Yb = function(bb, Lb) {
                  const {
                    mirror: Qb = new aL,
                    blockClass: Yb = "rr-block",
                    blockSelector: Vb = null,
                    maskTextClass: Hb = "rr-mask",
                    maskTextSelector: Sb = null,
                    inlineStylesheet: rb = !0,
                    inlineImages: fb = !1,
                    recordCanvas: mb = !1,
                    canvasMaskingConfigured: Ab,
                    maskAllInputs: Fb = !1,
                    maskTextFn: wb,
                    maskInputFn: Xb,
                    maskAllElementAttributes: Gb = !1,
                    maskAttributeFn: Tb,
                    slimDOM: kb = !1,
                    dataURLOptions: ib,
                    preserveWhiteSpace: ab,
                    onSerialize: lb,
                    onIframeLoad: Nb,
                    iframeLoadTimeout: sb,
                    onIframeListenerRegistered: xb,
                    onStylesheetLoad: zb,
                    stylesheetLoadTimeout: Pb,
                    keepIframeSrcFn: gb = () => !1,
                    maxDepth: Jb,
                    inlineStylesheetBudgetRules: eb
                  } = Lb || {}, Kb = !0 === Fb ? {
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
                  } : !1 === Fb ? {
                    password: !0
                  } : Fb, pb = YQ(kb);
                  Db(eb);
                  try {
                    return QQ(bb, {
                      doc: bb,
                      mirror: Qb,
                      blockClass: Yb,
                      blockSelector: Vb,
                      maskTextClass: Hb,
                      maskTextSelector: Sb,
                      skipChild: !1,
                      inlineStylesheet: rb,
                      maskInputOptions: Kb,
                      maskTextFn: wb,
                      maskInputFn: Xb,
                      maskAllElementAttributes: Gb,
                      maskAttributeFn: Tb,
                      slimDOMOptions: pb,
                      dataURLOptions: ib,
                      inlineImages: fb,
                      recordCanvas: mb,
                      canvasMaskingConfigured: Ab,
                      preserveWhiteSpace: ab,
                      onSerialize: lb,
                      onIframeLoad: Nb,
                      iframeLoadTimeout: sb,
                      onIframeListenerRegistered: xb,
                      onStylesheetLoad: zb,
                      stylesheetLoadTimeout: Pb,
                      keepIframeSrcFn: gb,
                      newlyAddedElement: !1,
                      maxDepth: Jb
                    })
                  } finally {
                    Ub()
                  }
                }(document, {
                  mirror: oY,
                  blockClass: Ab,
                  blockSelector: Fb,
                  maskTextClass: Gb,
                  maskTextSelector: Tb,
                  inlineStylesheet: kb,
                  maskAllInputs: db,
                  inlineStylesheetBudgetRules: ib,
                  maskTextFn: xb,
                  maskInputFn: sb,
                  maskAllElementAttributes: zb,
                  maskAttributeFn: Pb,
                  slimDOM: LL,
                  dataURLOptions: nb,
                  recordCanvas: Ob,
                  canvasMaskingConfigured: TL,
                  inlineImages: qb,
                  onSerialize(bb) {
                    xQ(bb, oY) && XL.addIframe(bb), zQ(bb, oY) && wL.trackLinkElement(bb), PQ(bb) && kL.addShadowRoot(eb.shadowRoot(bb), document)
                  },
                  onIframeLoad(bb, Lb) {
                    XL.attachIframe(bb, Lb), kL.observeAttachShadow(bb)
                  },
                  onIframeListenerRegistered(bb, Lb) {
                    XL.registerLoadListenerDisposer(bb, Lb)
                  },
                  onStylesheetLoad(bb, Lb) {
                    wL.attachLinkElement(bb, Lb)
                  },
                  keepIframeSrcFn: cb
                })
              } finally {
                Vb = bL()
              }
              if (Qb) return;
              if (!Yb) return console.warn("Failed to snapshot the document");
              if (zY({
                  type: rb.FullSnapshot,
                  data: {
                    node: Yb,
                    initialOffset: GQ(window)
                  }
                }, Lb), Qb) return;
              if (hQ.forEach((bb => bb.unlock())), gY.onFullSnapshot(), Vb.length) {
                const Lb = function(bb, Lb, Qb) {
                  let Yb = !1,
                    Vb = null,
                    Hb = 0,
                    Sb = null;
                  const rb = () => null !== Sb || bb.length > Hb,
                    fb = () => {
                      const Qb = bb[Hb];
                      bb[Hb] = null, Hb += 1, Qb && rQ((() => {
                        Sb = Lb.beginDeferredLinkInlining(Qb, oY.getId(Qb))
                      }))
                    },
                    mb = () => {
                      if (!Sb) return;
                      const bb = Sb;
                      let Lb = !0;
                      rQ((() => {
                        Lb = bb.advance(200)
                      })), Lb && (Sb = null)
                    },
                    Ab = bb => {
                      if (Vb = null, Yb) return;
                      let Lb = 0;
                      do {
                        try {
                          Sb || fb(), mb()
                        } catch (bb) {
                          null == Sb || Sb.discard(), Sb = null, QL(1)
                        }
                        Lb += 1
                      } while (!Yb && rb() && (bb ? !bb.didTimeout && bb.timeRemaining() > 5 : 10 > Lb));
                      Yb || (rb() ? Vb = IY(Ab) : Qb())
                    };
                  return Vb = IY(Ab), {
                    cancel() {
                      Yb = !0, null == Sb || Sb.discard(), Sb = null, null == Vb || Vb.cancel(), Vb = null
                    },
                    flush() {
                      if (Yb) return;
                      Yb = !0, null == Vb || Vb.cancel(), Vb = null;
                      let Lb = 0,
                        Ab = 0;
                      for (; rb() && 50 > Lb;) {
                        Sb || fb();
                        const Qb = Sb;
                        if (Qb)
                          if (Math.floor(Qb.remainingRules() / 200) + 1 > 50 - Lb) Qb.discard(), Sb = null, Ab += 1;
                          else {
                            try {
                              mb()
                            } catch (bb) {
                              null == Sb || Sb.discard(), Sb = null, Ab += 1
                            }
                            Lb += 1
                          }
                      }
                      if (rb() || Ab > 0) {
                        let Lb = Ab + (null !== Sb ? 1 : 0);
                        for (let Qb = Hb; bb.length > Qb; Qb++) null !== bb[Qb] && (Lb += 1);
                        QL(Lb), null == Sb || Sb.discard(), Sb = null
                      }
                      Qb()
                    }
                  }
                }(Vb, wL, (() => {
                  bb === Lb && (bb = void 0)
                }));
                bb = Lb
              }
              Bb && XL.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && wL.adoptStyleSheets(document.adoptedStyleSheets, oY.getId(document))
            } finally {
              Ub()
            }
          }
        };
        try {
          const Lb = [];
          Lb.push(HQ("pagehide", (() => {
            try {
              null == bb || bb.flush()
            } catch (Lb) {}
            bb = void 0
          }), window));
          for (const bb of ["visibilitychange", "freeze", "resume"]) Lb.push(HQ(bb, ob, document));
          SL = bb => {
            const Qb = HL.get(bb);
            Qb && (Qb.forEach((bb => {
              rQ(bb);
              const Qb = Lb.indexOf(bb); - 1 !== Qb && Lb.splice(Qb, 1)
            })), HL.delete(bb))
          }, rL = () => {
            for (const [Lb] of HL) {
              const Qb = oY.RSb(Lb);
              if (Qb) try {
                Qb.contentDocument && Qb.contentDocument.defaultView || null == SL || SL(Lb)
              } catch (bb) {
                null == SL || SL(Lb)
              } else null == SL || SL(Lb)
            }
          };
          const Hb = bb => {
            var Lb;
            return BQ(nQ)({
              mutationCb: mL,
              mousemoveCb: (bb, Lb) => zY({
                type: rb.IncrementalSnapshot,
                data: {
                  source: Lb,
                  positions: bb
                }
              }),
              mouseInteractionCb: bb => zY({
                type: rb.IncrementalSnapshot,
                data: Yb({
                  source: fb.MouseInteraction
                }, bb)
              }),
              scrollCb: AL,
              viewportResizeCb: bb => zY({
                type: rb.IncrementalSnapshot,
                data: Yb({
                  source: fb.ViewportResize
                }, bb)
              }),
              inputCb: bb => zY({
                type: rb.IncrementalSnapshot,
                data: Yb({
                  source: fb.Input
                }, bb)
              }),
              mediaInteractionCb: bb => zY({
                type: rb.IncrementalSnapshot,
                data: Yb({
                  source: fb.MediaInteraction
                }, bb)
              }),
              styleSheetRuleCb: bb => zY({
                type: rb.IncrementalSnapshot,
                data: Yb({
                  source: fb.StyleSheetRule
                }, bb)
              }),
              styleDeclarationCb: bb => zY({
                type: rb.IncrementalSnapshot,
                data: Yb({
                  source: fb.StyleDeclaration
                }, bb)
              }),
              canvasMutationCb: FL,
              fontCb: bb => zY({
                type: rb.IncrementalSnapshot,
                data: Yb({
                  source: fb.Font
                }, bb)
              }),
              selectionCb(bb) {
                zY({
                  type: rb.IncrementalSnapshot,
                  data: Yb({
                    source: fb.Selection
                  }, bb)
                })
              },
              customElementCb(bb) {
                zY({
                  type: rb.IncrementalSnapshot,
                  data: Yb({
                    source: fb.CustomElement
                  }, bb)
                })
              },
              blockClass: Ab,
              ignoreClass: wb,
              ignoreSelector: Xb,
              maskTextClass: Gb,
              maskTextSelector: Tb,
              maskInputOptions: db,
              inlineStylesheet: kb,
              sampling: Kb,
              recordDOM: Eb,
              recordCanvas: Ob,
              canvasMaskingConfigured: TL,
              inlineImages: qb,
              userTriggeredOnInput: tb,
              collectFonts: Cb,
              doc: bb,
              maskInputFn: sb,
              maskTextFn: xb,
              maskAllElementAttributes: zb,
              maskAttributeFn: Pb,
              keepIframeSrcFn: cb,
              blockSelector: Fb,
              slimDOMOptions: LL,
              dataURLOptions: nb,
              mirror: oY,
              iframeManager: XL,
              stylesheetManager: wL,
              shadowDomManager: kL,
              processedNodeManager: GL,
              canvasManager: gY,
              ignoreCSSAttributes: yb,
              attributeFilter: Wb,
              plugins: (null == ub || null === (Lb = ub.filter((bb => bb.observer))) || void 0 === Lb ? void 0 : Lb.map((bb => ({
                name: bb.name,
                observer: bb.observer,
                options: bb.options,
                callback: Lb => zY({
                  type: rb.Plugin,
                  data: {
                    plugin: bb.name,
                    payload: Lb
                  }
                })
              })))) || []
            }, gb)
          };
          XL.addLoadListener((bb => {
            try {
              const Qb = oY.getId(bb),
                Yb = Hb(bb.contentDocument);
              if ("function" == typeof Yb && (Lb.push(Yb), -1 !== Qb)) {
                let bb = HL.get(Qb);
                bb || (bb = new Set, HL.set(Qb, bb)), bb.add(Yb)
              }
            } catch (Lb) {
              console.warn(Lb)
            }
          })), XL.addPageHideListener((bb => {
            const Lb = oY.getId(bb);
            null == SL || SL(Lb), uQ(bb)
          }));
          let Sb = -1;
          const mb = bb => zY({
              type: rb.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: bb
              }
            }),
            ib = () => {
              var bb, Lb, Qb, Yb;
              const Vb = document,
                Hb = null !== (bb = null !== (Lb = null !== (Qb = null !== (Yb = Vb.fullscreenElement) && void 0 !== Yb ? Yb : Vb.webkitFullscreenElement) && void 0 !== Qb ? Qb : Vb.mozFullScreenElement) && void 0 !== Lb ? Lb : Vb.msFullscreenElement) && void 0 !== bb ? bb : null,
                rb = Hb ? oY.getId(Hb) : -1;
              rb !== Sb && (-1 !== Sb && mb({
                id: Sb,
                enter: !1
              }), Sb = rb, -1 !== rb && mb({
                id: rb,
                enter: !0
              }))
            },
            ab = () => {
              if (Qb || Vb) return;
              if (Vb = !0, PY(), Qb) return;
              const bb = Hb(document);
              Qb ? "function" == typeof bb && fQ([bb]) : ("function" == typeof bb && Lb.push(bb), Lb.push(HQ("fullscreenchange", ib)), Lb.push(HQ("webkitfullscreenchange", ib)), Lb.push(HQ("mozfullscreenchange", ib)), Lb.push(HQ("MSFullscreenChange", ib)), pY = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? ab() : (Lb.push(HQ("DOMContentLoaded", (() => {
            zY({
              type: rb.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === hb && setTimeout(ab, 0)
          }))), Lb.push(HQ("load", (() => {
            zY({
              type: rb.Load,
              data: {}
            }), "load" === hb && ab()
          }), window))), () => {
            Qb = !0;
            try {
              null == bb || bb.flush()
            } catch (Lb) {}
            bb = void 0, fQ(Lb), GL.destroy(), XL.removeLoadListener(), XL.destroy(), HL.clear(), kL.reset(), oY.reset(), pY = !1, pQ = void 0
          }
        } catch (Lb) {
          console.warn(Lb)
        }
      }
      EY.addCustomEvent = (bb, Lb) => {
        if (!pY) throw new Error("please add custom event after start recording");
        zY({
          type: rb.Custom,
          data: {
            tag: bb,
            payload: Lb
          }
        })
      }, EY.freezePage = () => {
        hQ.forEach((bb => bb.freeze()))
      }, EY.takeFullSnapshot = bb => {
        if (!pY) throw new Error("please take full snapshot after start recording");
        PY(bb)
      }, EY.isRecording = () => pY, EY.mirror = oY, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var OY = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${OY.source}`, "i"), new RegExp(OY.source, "gi"), "0".repeat(32), "0".repeat(16);
      var BY = Object.create(null);

      function hY(bb) {
        return hY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
          return typeof bb
        } : function(bb) {
          return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
        }, hY(bb)
      }

      function tY(bb, Lb, Qb) {
        return (Lb = function(bb) {
          var Lb = function(bb) {
            if ("object" != hY(bb) || !bb) return bb;
            var Lb = bb[Symbol.toPrimitive];
            if (void 0 !== Lb) {
              var Qb = Lb.call(bb, "string");
              if ("object" != hY(Qb)) return Qb;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(bb)
          }(bb);
          return "symbol" == hY(Lb) ? Lb : Lb + ""
        }(Lb)) in bb ? Object.defineProperty(bb, Lb, {
          value: Qb,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : bb[Lb] = Qb, bb
      }
      BY.Node = Object.create(null), BY.ShadowRoot = Object.create(null), BY.MutationObserver = Object.create(null), BY.Element = Object.create(null);
      var CY = class {
          constructor(bb) {
            tY(this, "fileName", void 0), tY(this, "functionName", void 0), tY(this, "lineNumber", void 0), tY(this, "columnNumber", void 0), this.fileName = bb.fileName || "", this.functionName = bb.functionName || "", this.lineNumber = bb.lineNumber, this.columnNumber = bb.columnNumber
          }
          toString() {
            const bb = this.lineNumber || "",
              Lb = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${bb}:${Lb})` : `${this.fileName}:${bb}:${Lb}`
          }
        },
        qY = /(^|@)\S+:\d+/,
        uY = /^\s*at .*(\S+:\d+|\(native\))/m,
        cY = /^(eval@)?(\[native code])?$/,
        yY = {
          parse(bb) {
            return bb ? void 0 !== bb.stacktrace || void 0 !== bb["opera#sourceloc"] ? this.parseOpera(bb) : bb.stack && bb.stack.match(uY) ? this.parseV8OrIE(bb) : bb.stack ? this.parseFFOrSafari(bb) : [] : []
          },
          extractLocation(bb) {
            if (-1 === bb.indexOf(":")) return [bb];
            const Lb = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(bb.replace(/[()]/g, ""));
            if (!Lb) throw new Error(`Cannot parse given url: ${bb}`);
            return [Lb[1], Lb[2] || void 0, Lb[3] || void 0]
          },
          parseV8OrIE(bb) {
            return bb.stack.split("\n").filter((function(bb) {
              return !!bb.match(uY)
            }), this).map((function(bb) {
              bb.indexOf("(eval ") > -1 && (bb = bb.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Lb = bb.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Qb = Lb.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Lb = Qb ? Lb.replace(Qb[0], "") : Lb;
              const Yb = Lb.split(/\s+/).slice(1),
                Vb = this.extractLocation(Qb ? Qb[1] : Yb.pop());
              return new CY({
                functionName: Yb.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Vb[0]) > -1 ? void 0 : Vb[0],
                lineNumber: Vb[1],
                columnNumber: Vb[2]
              })
            }), this)
          },
          parseFFOrSafari(bb) {
            return bb.stack.split("\n").filter((function(bb) {
              return !bb.match(cY)
            }), this).map((function(bb) {
              if (bb.indexOf(" > eval") > -1 && (bb = bb.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === bb.indexOf("@") && -1 === bb.indexOf(":")) return new CY({
                functionName: bb
              });
              {
                const Lb = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Qb = bb.match(Lb),
                  Yb = Qb && Qb[1] ? Qb[1] : void 0,
                  Vb = this.extractLocation(bb.replace(Lb, ""));
                return new CY({
                  functionName: Yb,
                  fileName: Vb[0],
                  lineNumber: Vb[1],
                  columnNumber: Vb[2]
                })
              }
            }), this)
          },
          parseOpera(bb) {
            return !bb.stacktrace || bb.message.indexOf("\n") > -1 && bb.message.split("\n").length > bb.stacktrace.split("\n").length ? this.parseOpera9(bb) : bb.stack ? this.parseOpera11(bb) : this.parseOpera10(bb)
          },
          parseOpera9(bb) {
            const Lb = /Line (\d+).*script (?:in )?(\S+)/i,
              Qb = bb.message.split("\n"),
              Yb = [];
            for (let Vb = 2, Hb = Qb.length; Hb > Vb; Vb += 2) {
              const bb = Lb.exec(Qb[Vb]);
              bb && Yb.push(new CY({
                fileName: bb[2],
                lineNumber: parseFloat(bb[1])
              }))
            }
            return Yb
          },
          parseOpera10(bb) {
            const Lb = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Qb = bb.stacktrace.split("\n"),
              Yb = [];
            for (let Vb = 0, Hb = Qb.length; Hb > Vb; Vb += 2) {
              const bb = Lb.exec(Qb[Vb]);
              bb && Yb.push(new CY({
                functionName: bb[3] || void 0,
                fileName: bb[2],
                lineNumber: parseFloat(bb[1])
              }))
            }
            return Yb
          },
          parseOpera11(bb) {
            return bb.stack.split("\n").filter((function(bb) {
              return !!bb.match(qY) && !bb.match(/^Error created at/)
            }), this).map((function(bb) {
              const Lb = bb.split("@"),
                Qb = this.extractLocation(Lb.pop());
              return new CY({
                functionName: (Lb.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Qb[0],
                lineNumber: Qb[1],
                columnNumber: Qb[2]
              })
            }), this)
          }
        };

      function WY(bb) {
        if (!bb || !bb.outerHTML) return "";
        let Lb = "";
        for (; bb.parentElement;) {
          let Qb = bb.localName;
          if (!Qb) break;
          Qb = Qb.toLowerCase();
          const Yb = bb.parentElement,
            Vb = [];
          if (Yb.children && Yb.children.length > 0)
            for (let bb = 0; Yb.children.length > bb; bb++) {
              const Lb = Yb.children[bb];
              Lb.localName && Lb.localName.toLowerCase && Lb.localName.toLowerCase() === Qb && Vb.push(Lb)
            }
          Vb.length > 1 && (Qb += `:eq(${Vb.indexOf(bb)})`), Lb = Qb + (Lb ? ">" + Lb : ""), bb = Yb
        }
        return Lb
      }

      function DY(bb) {
        return Array.isArray(bb)
      }

      function UY(bb) {
        return "object" == typeof bb && null !== bb && !DY(bb)
      }

      function ZY(bb, Lb) {
        if (0 === Lb) return !0;
        const Qb = Object.keys(bb);
        for (const Yb of Qb)
          if (UY(bb[Yb]) && ZY(bb[Yb], Lb - 1)) return !0;
        return !1
      }

      function nY(bb, Lb) {
        const Qb = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Qb, Lb);
        const Yb = [],
          Vb = [];
        return JSON.stringify(bb, (function(bb, Lb) {
          if (Yb.length > 0) {
            const Qb = Yb.indexOf(this);
            ~Qb ? Yb.splice(Qb + 1) : Yb.push(this), ~Qb ? Vb.splice(Qb, 1 / 0, bb) : Vb.push(bb), ~Yb.indexOf(Lb) && (Lb = Yb[0] === Lb ? "[Circular ~]" : "[Circular ~." + Vb.slice(0, Yb.indexOf(Lb)).join(".") + "]")
          } else Yb.push(Lb);
          if (null === Lb) return Lb;
          if (void 0 === Lb) return "undefined";
          if (UY(Hb = Lb) && Object.keys(Hb).length > Qb.numOfKeysLimit || "function" == typeof Hb || UY(Hb) && ZY(Hb, Qb.depthOfLimit)) return function(bb) {
            let Lb = bb.toString();
            return Qb.stringLengthLimit && Lb.length > Qb.stringLengthLimit && (Lb = `${Lb.slice(0,Qb.stringLengthLimit)}...`), Lb
          }(Lb);
          var Hb;
          if ("bigint" == typeof Lb) return Lb.toString() + "n";
          if (Lb instanceof Event) {
            const bb = {};
            for (const Qb in Lb) {
              const Yb = Lb[Qb];
              bb[Qb] = DY(Yb) ? WY(Yb.length ? Yb[0] : null) : Yb
            }
            return bb
          }
          return Lb instanceof Node ? Lb instanceof HTMLElement ? Lb ? Lb.outerHTML : "" : Lb.nodeName : Lb instanceof Error ? Lb.stack ? Lb.stack + "\nEnd of stack for Error object" : Lb.name + ": " + Lb.message : Lb
        }))
      }
      var vY = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function RY(bb, Lb, Qb) {
        const Yb = Qb ? Object.assign({}, vY, Qb) : vY,
          Vb = Yb.logger;
        if (!Vb) return () => {};
        let Hb;
        Hb = "string" == typeof Vb ? Lb[Vb] : Vb;
        let Sb = 0,
          rb = !1,
          fb = !0;
        const mb = [];
        if (Yb.level.includes("error")) {
          const Qb = Lb => {
            const Qb = Lb.message;
            bb({
              level: "error",
              trace: yY.parse(Lb.error).map((bb => bb.toString())),
              payload: [nY(Qb, Yb.stringifyOptions)]
            })
          };
          Lb.addEventListener("error", Qb), mb.push((() => {
            Lb.removeEventListener("error", Qb)
          }));
          const Vb = Lb => {
            let Qb, Vb;
            Lb.reason instanceof Error ? (Qb = Lb.reason, Vb = [nY(`Uncaught (in promise) ${Qb.name}: ${Qb.message}`, Yb.stringifyOptions)]) : (Qb = new Error, Vb = [nY("Uncaught (in promise)", Yb.stringifyOptions), nY(Lb.reason, Yb.stringifyOptions)]), bb({
              level: "error",
              trace: yY.parse(Qb).map((bb => bb.toString())),
              payload: Vb
            })
          };
          Lb.addEventListener("unhandledrejection", Vb), mb.push((() => {
            Lb.removeEventListener("unhandledrejection", Vb)
          }))
        }
        for (const Fb of Yb.level) mb.push(Ab(Hb, Fb));
        return () => {
          fb = !1, mb.forEach((bb => bb()))
        };

        function Ab(Lb, Qb) {
          return Lb[Qb] ? function(Vb, Hb) {
            try {
              if (!(Hb in Vb)) return () => {};
              const mb = Vb[Hb],
                Ab = {
                  next: mb
                },
                Fb = (Vb => function() {
                  for (var Hb = arguments.length, mb = new Array(Hb), Ab = 0; Ab < Hb; Ab++) mb[Ab] = arguments[Ab];
                  if (Vb.apply(Lb, mb), fb && !("assert" === Qb && mb[0] || rb)) {
                    rb = !0;
                    try {
                      const Lb = yY.parse(new Error).map((bb => bb.toString())).splice(1),
                        Vb = ("assert" === Qb ? mb.slice(1) : mb).map((bb => nY(bb, Yb.stringifyOptions)));
                      Sb++, Yb.lengthThreshold > Sb ? bb({
                        level: Qb,
                        trace: Lb,
                        payload: Vb
                      }) : Sb === Yb.lengthThreshold && bb({
                        level: "warn",
                        trace: [],
                        payload: [nY("The number of log records reached the threshold.")]
                      })
                    } catch (bb) {
                      Vb.apply(Lb, ["rrweb logger error:", bb, ...mb])
                    } finally {
                      rb = !1
                    }
                  }
                })((function() {
                  for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
                  return Ab.next.apply(this, Lb)
                }));
              return "function" == typeof Fb && (Fb.prototype = Fb.prototype || {}, Object.defineProperties(Fb, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: mb
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Ab
                }
              })), Vb[Hb] = Fb, () => {
                if (Vb[Hb] === Fb) return void(Vb[Hb] = Ab.next);
                const bb = bb => {
                  var Lb;
                  return "function" == typeof bb ? null !== (Lb = bb.__rrweb_layer__) && void 0 !== Lb ? Lb : bb.__posthog_layer__ : void 0
                };
                let Lb = Vb[Hb],
                  Qb = bb(Lb);
                for (; Qb;) {
                  if (Qb.next === Fb) return void(Qb.next = Ab.next);
                  Lb = Qb.next, Qb = bb(Lb)
                }
              }
            } catch (bb) {
              return () => {}
            }
          }(Lb, Qb) : () => {}
        }
      }
      const dY = "u" > typeof window ? window : void 0,
        bV = "u" > typeof globalThis ? globalThis : dY,
        LV = null == bV ? void 0 : bV.document,
        QV = null == bV ? void 0 : bV.location;
      null != bV && bV.XMLHttpRequest && new bV.XMLHttpRequest;
      const YV = "undefined" != typeof globalThis ? globalThis : dY;
      YV && "undefined" == typeof self && (YV.self = YV), YV && "undefined" == typeof File && (YV.File = function() {});
      const VV = null != dY ? dY : {},
        HV = Object.prototype,
        SV = HV.hasOwnProperty,
        rV = HV.toString,
        fV = Array.isArray || function(bb) {
          return "[object Array]" === rV.call(bb)
        },
        mV = bb => "function" == typeof bb,
        AV = bb => bb === Object(bb) && !fV(bb),
        FV = bb => void 0 === bb,
        wV = bb => "[object String]" == rV.call(bb),
        XV = bb => null === bb,
        GV = bb => FV(bb) || XV(bb),
        TV = bb => "[object Number]" == rV.call(bb) && bb == bb,
        kV = bb => "[object Boolean]" === rV.call(bb),
        iV = bb => bb instanceof FormData;

      function aV(bb, Lb, Qb, Yb, Vb) {
        return Lb > Qb && (Yb.warn("min cannot be greater than max."), Lb = Qb), TV(bb) ? bb > Qb ? (Yb.warn(" cannot be  greater than max: " + Qb + ". Using max value instead."), Qb) : Lb > bb ? (Yb.warn(" cannot be less than min: " + Lb + ". Using min value instead."), Lb) : bb : (Yb.warn(" must be a number. using max or fallback. max: " + Qb + ", fallback: " + Vb), aV(null != Vb ? Vb : Qb, Lb, Qb, Yb))
      }
      var lV = class {
        constructor(bb) {
          this.C = {}, this.I = bb.I, this.R = aV(bb.bucketSize, 0, 100, bb.A), this.$ = aV(bb.refillRate, 0, this.R, bb.A), this.O = aV(bb.refillInterval, 0, 864e5, bb.A)
        }
        F(bb, Lb) {
          const Qb = Math.floor((Lb - bb.lastAccess) / this.O);
          Qb > 0 && (bb.tokens = Math.min(bb.tokens + Qb * this.$, this.R), bb.lastAccess = bb.lastAccess + Qb * this.O)
        }
        consumeRateLimit(bb) {
          var Lb;
          const Qb = Date.now(),
            Yb = String(bb);
          let Vb = this.C[Yb];
          return Vb ? this.F(Vb, Qb) : (Vb = {
            tokens: this.R,
            lastAccess: Qb
          }, this.C[Yb] = Vb), 0 === Vb.tokens || (Vb.tokens--, 0 === Vb.tokens && (null === (Lb = this.I) || void 0 === Lb || Lb.call(this, bb)), 0 === Vb.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function NV(bb) {
        return bb ? bb.split("#")[0] : bb
      }
      const sV = "NativeGzipValidationError";
      let xV;
      const zV = bb => {
          throw function(bb, Lb) {
            const Qb = new Error(Lb);
            try {
              Object.defineProperty(Qb, "name", {
                value: bb,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (bb) {}
            return Qb
          }(sV, `Native gzip produced invalid output: ${bb}`)
        },
        PV = (gV = Hb((function*(bb, Lb) {
          18 > bb.size && zV("too-short");
          const Qb = new Uint8Array(yield bb.slice(0, 10).arrayBuffer());
          var Yb;
          (2 > (Yb = Qb).length || 31 !== Yb[0] || 139 !== Yb[1] || 8 !== Qb[2]) && zV("invalid-header");
          const Vb = new DataView(yield bb.slice(bb.size - 8).arrayBuffer());
          Vb.getUint32(0, !0) !== (bb => {
            const Lb = (() => {
              if (xV) return xV;
              xV = [];
              for (let bb = 0; 256 > bb; bb++) {
                let Lb = bb;
                for (let bb = 0; 8 > bb; bb++) Lb = 1 & Lb ? 3988292384 ^ Lb >>> 1 : Lb >>> 1;
                xV[bb] = Lb >>> 0
              }
              return xV
            })();
            let Qb = 4294967295;
            for (let Yb = 0; bb.length > Yb; Yb++) Qb = Lb[255 & (Qb ^ bb[Yb])] ^ Qb >>> 8;
            return (4294967295 ^ Qb) >>> 0
          })(Lb) && zV("invalid-crc");
          const Hb = Lb.length >>> 0;
          Vb.getUint32(4, !0) !== Hb && zV("invalid-size")
        })), function(bb, Lb) {
          return gV.apply(this, arguments)
        });
      var gV;

      function JV() {
        return JV = Hb((function*(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Lb = (new TextEncoder).encode(bb),
              Qb = new globalThis.CompressionStream("gzip"),
              Vb = Qb.writable.getWriter(),
              Sb = Vb.write(Lb).then((() => Vb.close())).catch((Yb = Hb((function*(bb) {
                try {
                  yield Vb.abort(bb)
                } catch (bb) {}
                throw bb
              })), function(bb) {
                return Yb.apply(this, arguments)
              })),
              rb = new Response(Qb.readable).blob(),
              [fb] = yield Promise.all([rb, Sb]);
            return yield PV(fb, Lb), fb
          } catch (bb) {
            if (null == Qb ? void 0 : Qb.rethrow) throw bb;
            return Lb && console.error("Failed to gzip compress data", bb), null
          }
          var Yb
        })), JV.apply(this, arguments)
      }
      const eV = "0.9.4",
        KV = {
          DEBUG: !1,
          LIB_VERSION: eV,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: eV
        },
        pV = function(bb) {
          let {
            debugEnabled: Lb
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Qb = {
            N(Qb) {
              let Yb;
              try {
                Yb = typeof window > "u" ? void 0 : window
              } catch (bb) {
                return
              }
              for (var Vb = arguments.length, Hb = new Array(Vb > 1 ? Vb - 1 : 0), Sb = 1; Sb < Vb; Sb++) Hb[Sb - 1] = arguments[Sb];
              Yb && (KV.DEBUG || Yb.POSTHOG_DEBUG || Lb) && !FV(Yb.console) && Yb.console && ("__rrweb_original__" in Yb.console[Qb] ? Yb.console[Qb].__rrweb_original__ : Yb.console[Qb])(bb, ...Hb)
            },
            debug() {
              for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
              Qb.N("debug", ...Lb)
            },
            info() {
              for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
              Qb.N("log", ...Lb)
            },
            warn() {
              for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
              Qb.N("warn", ...Lb)
            },
            error() {
              for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
              Qb.N("error", ...Lb)
            },
            critical() {
              for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
              console.error(bb, ...Qb)
            },
            uninitializedWarning(bb) {
              Qb.error(`You must initialize PostHog before calling ${bb}`)
            },
            createLogger: (Lb, Qb) => pV(`${bb} ${Lb}`, Qb)
          };
          return Qb
        },
        MV = pV("[PostHog.js]"),
        oV = MV.createLogger;

      function jV(bb, Lb) {
        if (!GV(bb))
          if (fV(bb)) bb.forEach(Lb);
          else if (iV(bb)) bb.forEach(((bb, Qb) => Lb(bb, Qb)));
        else
          for (const Qb in bb) SV.call(bb, Qb) && Lb(bb[Qb], Qb)
      }

      function IV(bb, Lb, Qb, Yb) {
        const {
          capture: Vb = !1,
          passive: Hb = !0
        } = null != Yb ? Yb : {};
        null == bb || bb.addEventListener(Lb, Qb, {
          capture: Vb,
          passive: Hb
        })
      }
      const EV = ["localhost", "127.0.0.1"],
        OV = bb => {
          const Lb = null == LV ? void 0 : LV.createElement("a");
          return FV(Lb) ? null : (Lb.href = bb, Lb)
        },
        BV = () => {},
        hV = bb => {
          var Lb;
          if (mV(bb)) return null !== (Lb = bb.__posthog_layer__) && void 0 !== Lb ? Lb : bb.__rrweb_layer__
        };

      function tV(bb, Lb, Qb) {
        try {
          if (!(Lb in bb)) return BV;
          const Yb = {
              next: bb[Lb]
            },
            Vb = Qb((function() {
              for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
              return Yb.next.apply(this, Lb)
            }));
          return mV(Vb) && (Vb.prototype = Vb.prototype || {}, Object.defineProperties(Vb, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Yb
            }
          })), bb[Lb] = Vb, () => {
            if (bb[Lb] === Vb) return void(bb[Lb] = Yb.next);
            let Qb = bb[Lb],
              Hb = hV(Qb);
            for (; Hb;) {
              if (Hb.next === Vb) return void(Hb.next = Yb.next);
              Qb = Hb.next, Hb = hV(Qb)
            }
          }
        } catch (bb) {
          return BV
        }
      }

      function CV(bb, Lb) {
        var Qb;
        const Yb = function(bb) {
            try {
              return "string" == typeof bb ? new URL(bb).hostname : "url" in bb ? new URL(bb.url).hostname : bb.hostname
            } catch (bb) {
              return null
            }
          }(bb),
          Vb = {
            hostname: Yb,
            isHostDenied: !1
          };
        if (!(null === (Qb = Lb.payloadHostDenyList) || void 0 === Qb ? void 0 : Qb.length) || !(null == Yb ? void 0 : Yb.trim().length)) return Vb;
        for (const Hb of Lb.payloadHostDenyList)
          if (Yb.endsWith(Hb)) return {
            hostname: Yb,
            isHostDenied: !0
          };
        return Vb
      }

      function qV(bb) {
        var Lb;
        const Qb = null == dY || null === (Lb = dY.location) || void 0 === Lb ? void 0 : Lb.href;
        return FV(Qb) ? void 0 : function(bb, Lb) {
          var Qb;
          const Yb = null == bb || null === (Qb = bb.config) || void 0 === Qb ? void 0 : Qb.get_current_url;
          if (!mV(Yb)) return Lb;
          try {
            const bb = Yb(Lb);
            return wV(bb) && bb ? bb : Lb
          } catch (bb) {
            return MV.error("Error in get_current_url, falling back to window.location.href", bb), Lb
          }
        }(bb, Qb)
      }
      const uV = "$stored_person_properties",
        cV = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        yV = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        WV = [16, 15, 14, 13],
        DV = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        UV = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        ZV = /[0-9A-Za-z_]/;

      function nV(bb) {
        let Lb = 0,
          Qb = !1;
        for (let Yb = bb.length - 1; Yb >= 0; Yb--) {
          let Vb = bb.charCodeAt(Yb) - 48;
          Qb && (Vb *= 2, Vb > 9 && (Vb -= 9)), Lb += Vb, Qb = !Qb
        }
        return Lb % 10 == 0
      }
      const vV = 1e6;

      function RV(bb) {
        var Lb;
        return Math.min(vV, null !== (Lb = bb.payloadSizeLimitBytes) && void 0 !== Lb ? Lb : vV)
      }
      const dV = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: bb => bb,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: vV,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        bH = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        LH = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        QH = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        YH = bb => {
          GV(bb) || jV(Object.keys(bb), (Lb => {
            (bb => {
              const Lb = bb.toLowerCase();
              return bH.includes(Lb) || QH.some((bb => Lb.includes(bb)))
            })(Lb) && (bb[Lb] = "redacted")
          }))
        },
        VH = ["/s/", "/e/", "/i/"];

      function HH(bb, Lb, Qb, Yb) {
        if (GV(bb)) return bb;
        let Vb = (null == Lb ? void 0 : Lb["content-length"]) || function(bb) {
          return new Blob([bb]).size
        }(bb);
        return wV(Vb) && (Vb = parseInt(Vb)), Vb > Qb ? `[SessionRecording] ${Yb} body too large to record (${Vb} bytes)` : bb
      }

      function SH(bb, Lb) {
        if (GV(bb)) return bb;
        let Qb = bb;
        return function(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (GV(bb)) return !1;
          if (wV(bb)) {
            if (bb = bb.trim(), Lb ? cV.test((bb || "").replace(/[- ]/g, "")) : function(bb) {
                let Lb;
                for (yV.lastIndex = 0; Lb = yV.exec(bb);) {
                  const bb = Lb[2];
                  if (!bb) continue;
                  const Qb = bb.replace(/[- ]/g, "");
                  for (let Lb = 0; Qb.length > Lb; Lb++)
                    for (const bb of WV) {
                      const Yb = Lb + bb;
                      if (Qb.length >= Yb) {
                        const bb = Qb.slice(Lb, Yb);
                        if (cV.test(bb) && nV(bb)) return !0
                      }
                    }
                }
                return !1
              }(bb)) return !1;
            if (Lb ? DV.test(bb) : function(bb) {
                let Lb;
                for (UV.lastIndex = 0; Lb = UV.exec(bb);) {
                  const bb = Lb[1],
                    Qb = Lb[3];
                  if (!(bb && Qb && ZV.test(bb) && ZV.test(Qb))) return !0
                }
                return !1
              }(bb)) return !1
          }
          return !0
        }(Qb, !1) || (Qb = "[SessionRecording] " + Lb + " body redacted"), jV(LH, (bb => {
          (null == Qb ? void 0 : Qb.length) && -1 !== (null == Qb ? void 0 : Qb.indexOf(bb)) && (Qb = "[SessionRecording] " + Lb + " body redacted as might contain: " + bb)
        })), Qb
      }
      const rH = new WeakSet,
        fH = oV("[Recorder]"),
        mH = bb => "navigation" === bb.entryType,
        AH = bb => "resource" === bb.entryType,
        FH = () => {};

      function wH(bb, Lb) {
        var Qb;
        return mH(Lb) && "complete" === (null === (Qb = bb.document) || void 0 === Qb ? void 0 : Qb.readyState) && Lb.loadEventEnd > 0
      }

      function XH(bb, Lb) {
        return Lb.recordInitialRequests ? bb.performance.getEntries().filter((Qb => wH(bb, Qb) || AH(Qb) && Lb.initiatorTypes.includes(Qb.initiatorType))) : Lb.performanceEntryTypeToObserve.includes("navigation") ? function(bb) {
          var Lb;
          return "complete" !== (null === (Lb = bb.document) || void 0 === Lb ? void 0 : Lb.readyState) ? [] : bb.performance.getEntriesByType("navigation").filter((Lb => wH(bb, Lb)))
        }(bb) : []
      }

      function GH(bb, Lb) {
        return !!Lb && (kV(Lb) || Lb[bb])
      }

      function TH(bb) {
        if ("undefined" == typeof Request) return !1;
        if (bb instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(bb)
        } catch (bb) {
          return !1
        }
      }
      const kH = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function iH(bb) {
        let {
          type: Lb,
          recordBody: Qb,
          headers: Yb,
          url: Vb
        } = bb;

        function Hb(bb) {
          const Lb = Object.keys(Yb).find((bb => "content-type" === bb.toLowerCase())),
            Qb = Lb && Yb[Lb];
          return bb.some((bb => null == Qb ? void 0 : Qb.toLowerCase().includes(bb)))
        }
        if (!Qb) return !1;
        if (function bb(Lb) {
            try {
              return "string" == typeof Lb ? Lb.startsWith("blob:") : Lb instanceof URL ? "blob:" === Lb.protocol : !!TH(Lb) && bb(Lb.url)
            } catch (bb) {
              return !1
            }
          }(Vb)) return !1;
        if (Hb(kH)) return !1;
        if (kV(Qb)) return !0;
        if (fV(Qb)) return Hb(Qb);
        const Sb = Qb[Lb];
        return kV(Sb) ? Sb : Hb(Sb)
      }

      function aH(bb, Lb, Qb, Yb, Vb) {
        return lH.apply(this, arguments)
      }

      function lH() {
        return lH = Hb((function*(bb, Lb, Qb, Yb, Vb) {
          let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Hb > 10) return fH.warn("Failed to get performance entry for request", {
            url: Qb,
            initiatorType: Lb
          }), null;
          const Sb = function(bb, Lb) {
            for (let Qb = bb.length - 1; Qb >= 0; Qb -= 1)
              if (Lb(bb[Qb])) return bb[Qb]
          }(bb.performance.getEntriesByName(Qb), (bb => AH(bb) && bb.initiatorType === Lb && (FV(Yb) || bb.startTime >= Yb) && (FV(Vb) || Vb >= bb.startTime)));
          return Sb || (yield new Promise((bb => setTimeout(bb, 50 * Hb))), aH(bb, Lb, Qb, Yb, Vb, Hb + 1))
        })), lH.apply(this, arguments)
      }

      function NH(bb) {
        let {
          body: Lb,
          options: Qb,
          url: Yb
        } = bb;
        if (GV(Lb)) return null;
        const {
          hostname: Vb,
          isHostDenied: Hb
        } = CV(Yb, Qb);
        if (Hb) return Vb + " is in deny list";
        if (wV(Lb)) return Lb;
        if ((bb => "u" > typeof Document && bb instanceof Document)(Lb)) return Lb.textContent;
        if (iV(Lb)) return function(bb) {
          let Lb, Qb, Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Vb = [];
          return jV(bb, (function(bb, Yb) {
            FV(bb) || FV(Yb) || "undefined" === Yb || (Lb = encodeURIComponent((bb => bb instanceof File)(bb) ? bb.name : bb.toString()), Qb = encodeURIComponent(Yb), Vb[Vb.length] = Qb + "=" + Lb)
          })), Vb.join(Yb)
        }(Lb);
        if (AV(Lb)) try {
          return JSON.stringify(Lb)
        } catch (Lb) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Lb)
      }

      function sH(bb, Lb) {
        let {
          entry: Qb,
          method: Vb,
          status: Hb,
          networkRequest: Sb,
          isInitial: rb,
          start: fb,
          end: mb,
          url: Ab,
          initiatorType: Fb
        } = Lb;
        fb = Qb ? Qb.startTime : fb, mb = Qb ? Qb.responseEnd : mb;
        const wb = Math.floor(Date.now() - bb.performance.now()),
          Xb = Math.floor(wb + (fb || 0)),
          Gb = [Yb(Yb({}, Qb ? JSON.parse(JSON.stringify(Qb.toJSON())) : {
            name: Ab
          }), {}, {
            startTime: FV(fb) ? void 0 : Math.round(fb),
            endTime: FV(mb) ? void 0 : Math.round(mb),
            timeOrigin: wb,
            timestamp: Xb,
            method: Vb,
            initiatorType: Fb || (Qb ? Qb.initiatorType : void 0),
            status: Hb,
            requestHeaders: Sb.requestHeaders,
            requestBody: Sb.requestBody,
            responseHeaders: Sb.responseHeaders,
            responseBody: Sb.responseBody,
            isInitial: rb
          })];
        if ((bb => !XV(bb) && ("navigation" === bb.entryType || "resource" === bb.entryType))(Qb))
          for (const Yb of Qb.serverTiming || []) Gb.push({
            timeOrigin: wb,
            timestamp: Xb,
            startTime: Math.round(Qb.startTime),
            name: Yb.name,
            duration: Yb.duration,
            entryType: "serverTiming"
          });
        return Gb
      }
      const xH = ["video/", "audio/"];

      function zH(bb) {
        return AV(bb) && mV(bb.getReader) && mV(bb.tee)
      }
      const PH = "[SessionReplay] Timeout while trying to read body",
        gH = "[SessionReplay] Failed to read body";

      function JH(bb) {
        return `${gH}: ${bb}`
      }

      function eH(bb) {
        return `[SessionReplay] Body too large to record (> ${bb} bytes)`
      }

      function KH(bb, Lb) {
        if (!Lb.streamNetworkBody) return function(bb) {
          return new Promise((Lb => {
            const Qb = setTimeout((() => Lb(PH)), 500);
            try {
              bb.clone().text().then((bb => Lb(bb)), (bb => Lb(JH(bb)))).finally((() => clearTimeout(Qb)))
            } catch (bb) {
              clearTimeout(Qb), Lb(gH)
            }
          }))
        }(bb);
        const Qb = RV(Lb);
        return function(bb, Lb) {
          try {
            var Qb, Yb;
            const Vb = null === (Qb = bb.headers) || void 0 === Qb || null === (Yb = Qb.get) || void 0 === Yb ? void 0 : Yb.call(Qb, "content-length");
            if (!Vb) return !1;
            const Hb = parseInt(Vb, 10);
            return Number.isFinite(Hb) && Hb > Lb
          } catch (bb) {
            return !1
          }
        }(bb, Qb) ? Promise.resolve(eH(Qb)) : function(bb, Lb) {
          return new Promise((Qb => {
            let Yb, Vb = !1;

            function Hb() {
              try {
                null == Yb || Yb.cancel().catch((() => {}))
              } catch (bb) {}
            }

            function Sb(bb) {
              Vb || (Vb = !0, clearTimeout(rb), Hb(), Qb(bb))
            }
            const rb = setTimeout((() => Sb(PH)), 500);
            let fb;
            try {
              fb = bb.clone()
            } catch (bb) {
              return void Sb(gH)
            }
            const mb = fb.body;
            if (!zH(mb) || "undefined" == typeof TextDecoder) {
              try {
                fb.text().then((bb => Sb(bb)), (bb => Sb(JH(bb))))
              } catch (bb) {
                Sb(gH)
              }
              return
            }
            try {
              Yb = mb.getReader()
            } catch (bb) {
              return void Sb(gH)
            }
            const Ab = [];
            let Fb = 0;
            ! function bb() {
              Yb.read().then((Qb => {
                let {
                  done: Yb,
                  value: rb
                } = Qb;
                if (Vb) Hb();
                else if (Yb) Sb((new TextDecoder).decode(function(bb, Lb) {
                  const Qb = new Uint8Array(Lb);
                  let Yb = 0;
                  for (const Vb of bb) Qb.set(Vb, Yb), Yb += Vb.byteLength;
                  return Qb
                }(Ab, Fb)));
                else {
                  if (rb) {
                    if (Fb + rb.byteLength > Lb) return void Sb(eH(Lb));
                    Fb += rb.byteLength, Ab.push(rb)
                  }
                  bb()
                }
              }), (bb => Sb(JH(bb))))
            }()
          }))
        }(bb, Qb)
      }

      function pH(bb) {
        return MH.apply(this, arguments)
      }

      function MH() {
        return (MH = Hb((function*(bb) {
          let {
            r: Lb,
            options: Qb,
            url: Yb
          } = bb;
          const {
            hostname: Vb,
            isHostDenied: Hb
          } = CV(Yb, Qb);
          return Hb ? Promise.resolve(Vb + " is in deny list") : KH(Lb, Qb)
        }))).apply(this, arguments)
      }

      function oH(bb) {
        return jH.apply(this, arguments)
      }

      function jH() {
        return (jH = Hb((function*(bb) {
          let {
            r: Lb,
            options: Qb,
            url: Yb
          } = bb;
          const Vb = function(bb) {
            let {
              r: Lb,
              options: Qb,
              url: Yb
            } = bb;
            var Vb;
            if ("chunked" === Lb.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Hb = null === (Vb = Lb.headers.get("Content-Type")) || void 0 === Vb ? void 0 : Vb.toLowerCase(),
              Sb = xH.some((bb => null == Hb ? void 0 : Hb.startsWith(bb)));
            if (Hb && Sb) return `Content-Type ${Hb} is not supported`;
            const {
              hostname: rb,
              isHostDenied: fb
            } = CV(Yb, Qb);
            return fb ? rb + " is in deny list" : null
          }({
            r: Lb,
            options: Qb,
            url: Yb
          });
          return XV(Vb) ? KH(Lb, Qb) : Promise.resolve(Vb)
        }))).apply(this, arguments)
      }
      let IH = null;

      function EH(bb, Lb, Qb) {
        if (!("performance" in Lb)) return () => {};
        if (IH) return fH.warn("Network observer already initialised, doing nothing"), () => {};
        const Vb = Qb ? Object.assign({}, dV, Qb) : dV;
        let Sb = !0,
          rb = !1;
        const fb = Lb => {
            if (!Sb) return;
            const Qb = [];
            let Hb = !1;
            Lb.requests.forEach((bb => {
              const Lb = "serverTiming" === bb.entryType;
              if (Lb && Hb) return;
              let Yb;
              try {
                Yb = Vb.maskRequestFn(bb)
              } catch (bb) {
                return rb || (rb = !0, fH.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Lb || (Hb = !0))
              }
              Lb || (Hb = !Yb || (bb => !!bb && rH.has(bb))(Yb)), Yb && Qb.push(Yb)
            })), Qb.length > 0 && bb(Yb(Yb({}, Lb), {}, {
              requests: Qb
            }))
          },
          mb = function(bb, Lb, Qb) {
            try {
              bb({
                requests: XH(Lb, Qb).flatMap((bb => sH(Lb, {
                  entry: bb,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (bb) {
              fH.error("Failed to capture initial performance entries for network capture", bb)
            }
            const Yb = Lb.PerformanceObserver,
              Vb = null == Yb ? void 0 : Yb.supportedEntryTypes;
            if (!Yb || !fV(Vb)) return;
            const Hb = Vb.filter((bb => Qb.performanceEntryTypeToObserve.includes(bb)));
            if (!Hb.length) return;
            const Sb = new Yb((Yb => {
              bb({
                requests: Yb.getEntries().filter((bb => mH(bb) || AH(bb) && Qb.initiatorTypes.includes(bb.initiatorType) && (bb => !Qb.recordBody && !Qb.recordHeaders || "xmlhttprequest" !== bb.initiatorType && "fetch" !== bb.initiatorType)(bb))).flatMap((bb => sH(Lb, {
                  entry: bb,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Sb.observe({
              entryTypes: Hb
            }), () => {
              Sb.disconnect()
            }
          }(fb, Lb, Vb),
          Ab = Vb.recordHeaders || Vb.recordBody;
        if (!mb && !Ab) return Sb = !1, FH;
        let Fb = () => {},
          wb = () => {};
        return Ab && (Fb = function(bb, Lb, Qb) {
          if (!Qb.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Yb = GH("request", Qb.recordHeaders),
            Vb = GH("response", Qb.recordHeaders),
            Hb = tV(Lb.XMLHttpRequest.prototype, "open", (Hb => function(Sb, rb) {
              let fb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                mb = arguments.length > 3 ? arguments[3] : void 0,
                Ab = arguments.length > 4 ? arguments[4] : void 0;
              const Fb = this;
              try {
                const Hb = new Request(rb),
                  fb = {};
                let mb, Ab;
                const wb = {},
                  Xb = Fb.setRequestHeader.bind(Fb);
                Fb.setRequestHeader = (bb, Lb) => (wb[bb] = Lb, Xb(bb, Lb)), Yb && (fb.requestHeaders = wb);
                const Gb = Fb.send.bind(Fb);
                Fb.send = bb => (iH({
                  type: "request",
                  headers: wb,
                  url: rb,
                  recordBody: Qb.recordBody
                }) && (fb.requestBody = NH({
                  body: bb,
                  options: Qb,
                  url: rb
                })), mb = Lb.performance.now(), Gb(bb));
                const Tb = () => {
                    Fb.removeEventListener("readystatechange", kb), Fb.removeEventListener("error", Tb), Fb.removeEventListener("abort", Tb), Fb.removeEventListener("timeout", Tb)
                  },
                  kb = () => {
                    if (Fb.readyState !== Fb.DONE) return;
                    Tb(), Ab = Lb.performance.now();
                    const Yb = {};
                    Fb.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((bb => {
                      const Lb = bb.split(": "),
                        Qb = Lb.shift(),
                        Vb = Lb.join(": ");
                      Qb && (Yb[Qb] = Vb)
                    })), Vb && (fb.responseHeaders = Yb), iH({
                      type: "response",
                      headers: Yb,
                      url: rb,
                      recordBody: Qb.recordBody
                    }) && (fb.responseBody = NH({
                      body: Fb.response,
                      options: Qb,
                      url: rb
                    })), aH(Lb, "xmlhttprequest", Hb.url, mb, Ab).then((Qb => {
                      bb({
                        requests: sH(Lb, {
                          entry: Qb,
                          method: Sb,
                          status: null == Fb ? void 0 : Fb.status,
                          networkRequest: fb,
                          start: mb,
                          end: Ab,
                          url: rb.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Fb.addEventListener("readystatechange", kb), Fb.addEventListener("error", Tb), Fb.addEventListener("abort", Tb), Fb.addEventListener("timeout", Tb)
              } catch (bb) {
                fH.error("Failed to instrument XHR for network capture", bb)
              }
              Hb.call(Fb, Sb, rb.toString(), fb, mb, Ab)
            }));
          return () => {
            Hb()
          }
        }(fb, Lb, Vb), wb = !0 === Vb.captureFetchSynchronously ? function(bb, Lb, Qb) {
          if (!Qb.initiatorTypes.includes("fetch")) return () => {};
          const Yb = GH("request", Qb.recordHeaders),
            Vb = GH("response", Qb.recordHeaders),
            Sb = tV(Lb, "fetch", (Sb => function(rb, fb) {
              let mb;
              try {
                mb = new Request(rb, fb)
              } catch (bb) {
                fH.error("Failed to instrument fetch for network capture", bb);
                try {
                  return Promise.resolve(Sb(rb, fb))
                } catch (bb) {
                  return new Promise(((Qb, Yb) => Yb(bb)))
                }
              }
              const Ab = {};
              let Fb, wb;
              const Xb = Hb((function*() {
                  try {
                    const bb = {};
                    mb.headers.forEach(((Lb, Qb) => {
                      bb[Qb] = Lb
                    })), Yb && (Ab.requestHeaders = bb), !zH(null == fb ? void 0 : fb.body) && iH({
                      type: "request",
                      headers: bb,
                      url: rb,
                      recordBody: Qb.recordBody
                    }) && (Ab.requestBody = yield pH({
                      r: mb,
                      options: Qb,
                      url: rb
                    }))
                  } catch (bb) {
                    fH.error("Failed to record fetch request for network capture", bb)
                  }
                }))(),
                Gb = (Tb = Hb((function*(bb) {
                  try {
                    const Lb = {};
                    bb.headers.forEach(((bb, Qb) => {
                      Lb[Qb] = bb
                    })), Vb && (Ab.responseHeaders = Lb), iH({
                      type: "response",
                      headers: Lb,
                      url: rb,
                      recordBody: Qb.recordBody
                    }) && (Ab.responseBody = yield oH({
                      r: bb,
                      options: Qb,
                      url: rb
                    }))
                  } catch (bb) {
                    fH.error("Failed to record fetch response for network capture", bb)
                  }
                })), function(bb) {
                  return Tb.apply(this, arguments)
                });
              var Tb;
              try {
                Fb = Lb.performance.now()
              } catch (bb) {}
              let kb;
              try {
                kb = TH(rb) ? Sb(mb) : Sb(rb, fb)
              } catch (bb) {
                kb = new Promise(((Qb, Yb) => Yb(bb)))
              }
              const ib = Promise.resolve(kb).then((bb => {
                try {
                  wb = Lb.performance.now()
                } catch (bb) {}
                return {
                  status: "fulfilled",
                  response: bb
                }
              }), (bb => ({
                status: "rejected",
                error: bb
              })));
              return Hb((function*() {
                let Qb;
                try {
                  yield Xb;
                  const bb = yield ib;
                  if ("rejected" === bb.status) throw bb.error;
                  return Qb = bb.response, yield Gb(Qb), Qb
                } finally {
                  (Yb = Qb, aH(Lb, "fetch", mb.url, Fb, wb).then((Qb => {
                    bb({
                      requests: sH(Lb, {
                        entry: Qb,
                        method: mb.method,
                        status: null == Yb ? void 0 : Yb.status,
                        networkRequest: Ab,
                        start: Fb,
                        end: wb,
                        url: mb.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Yb
              }))()
            }));
          return () => {
            Sb()
          }
        }(fb, Lb, Vb) : function(bb, Lb, Qb) {
          if (!Qb.initiatorTypes.includes("fetch")) return () => {};
          const Yb = GH("request", Qb.recordHeaders),
            Vb = GH("response", Qb.recordHeaders),
            Sb = tV(Lb, "fetch", (Sb => function() {
              var rb = Hb((function*(Hb, rb) {
                let fb, mb;
                try {
                  fb = new Request(Hb, rb)
                } catch (bb) {
                  return fH.error("Failed to instrument fetch for network capture", bb), Sb(Hb, rb)
                }
                const Ab = {};
                let Fb, wb;
                try {
                  try {
                    const bb = {};
                    fb.headers.forEach(((Lb, Qb) => {
                      bb[Qb] = Lb
                    })), Yb && (Ab.requestHeaders = bb), !zH(null == rb ? void 0 : rb.body) && iH({
                      type: "request",
                      headers: bb,
                      url: Hb,
                      recordBody: Qb.recordBody
                    }) && (Ab.requestBody = yield pH({
                      r: fb,
                      options: Qb,
                      url: Hb
                    }))
                  } catch (bb) {
                    fH.error("Failed to record fetch request for network capture", bb)
                  }
                  Fb = Lb.performance.now(), mb = TH(Hb) ? yield Sb(fb): yield Sb(Hb, rb), wb = Lb.performance.now();
                  try {
                    const bb = {};
                    mb.headers.forEach(((Lb, Qb) => {
                      bb[Qb] = Lb
                    })), Vb && (Ab.responseHeaders = bb), iH({
                      type: "response",
                      headers: bb,
                      url: Hb,
                      recordBody: Qb.recordBody
                    }) && (Ab.responseBody = yield oH({
                      r: mb,
                      options: Qb,
                      url: Hb
                    }))
                  } catch (bb) {
                    fH.error("Failed to record fetch response for network capture", bb)
                  }
                  return mb
                } finally {
                  aH(Lb, "fetch", fb.url, Fb, wb).then((Qb => {
                    bb({
                      requests: sH(Lb, {
                        entry: Qb,
                        method: fb.method,
                        status: null == mb ? void 0 : mb.status,
                        networkRequest: Ab,
                        start: Fb,
                        end: wb,
                        url: fb.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(bb, Lb) {
                return rb.apply(this, arguments)
              }
            }()));
          return () => {
            Sb()
          }
        }(fb, Lb, Vb)), IH = () => {
          Sb = !1, null == mb || mb(), Fb(), wb(), IH = null
        }, IH
      }
      const OH = "$replay_override_sampling",
        BH = "$replay_override_linked_flag",
        hH = "$replay_override_url_trigger",
        tH = "$replay_override_event_trigger",
        CH = "$session_is_sampled",
        qH = "$session_recording_url_trigger_activated_session",
        uH = "$session_recording_event_trigger_activated_session",
        cH = "$posthog_sr_group_event_trigger_",
        yH = "$posthog_sr_group_url_trigger_",
        WH = "$sess_rec_flush_size",
        DH = "$sdk_debug_replay_event_trigger_status",
        UH = "$sdk_debug_replay_linked_flag_trigger_status",
        ZH = "$sdk_debug_replay_matched_recording_trigger_groups",
        nH = "$sdk_debug_replay_pending_trigger_conditions",
        vH = "$sdk_debug_replay_remote_trigger_matching_config",
        RH = "$sdk_debug_replay_trigger_groups_count",
        dH = "$sdk_debug_replay_url_trigger_status",
        bS = "$sdk_debug_rrweb_attached",
        LS = "$sdk_debug_rrweb_start_attempted",
        QS = "$session_recording_start_reason",
        YS = "disabled",
        VS = "sampled",
        HS = "active",
        SS = "buffering",
        rS = "paused",
        fS = "rrweb_error",
        mS = "trigger_activated",
        AS = "trigger_pending",
        FS = "trigger_disabled";

      function wS(bb, Lb, Qb, Yb, Vb, Hb) {
        return 0 === Lb ? FS : (null == bb ? void 0 : bb.get_property(Qb ? Yb + Qb : Vb)) === Hb ? mS : AS
      }

      function XS(bb, Lb, Qb) {
        return Lb.some((Lb => {
          var Yb;
          return "regex" === Lb.matching && (null !== (Yb = null == Qb ? void 0 : Qb.get(Lb.url)) && void 0 !== Yb ? Yb : new RegExp(Lb.url)).test(bb)
        }))
      }

      function GS(bb) {
        return bb.includes("trigger_activated") ? mS : bb.includes("trigger_pending") ? AS : FS
      }

      function TS(bb) {
        const Lb = new Set(bb);
        switch (Lb.delete(FS), Lb.size) {
          case 0:
            return FS;
          case 1:
            return Array.from(Lb)[0];
          default:
            return AS
        }
      }
      var kS = class {
          constructor(bb) {
            this.q = bb
          }
          triggerStatus(bb) {
            return GS(this.q.map((Lb => Lb.triggerStatus(bb))))
          }
          triggerStatusNoSideEffects(bb) {
            return GS(this.q.map((Lb => Lb.triggerStatusNoSideEffects(bb))))
          }
          stop() {
            this.q.forEach((bb => bb.stop()))
          }
        },
        iS = class {
          constructor(bb) {
            this.q = bb
          }
          triggerStatus(bb) {
            return TS(this.q.map((Lb => Lb.triggerStatus(bb))))
          }
          triggerStatusNoSideEffects(bb) {
            return TS(this.q.map((Lb => Lb.triggerStatusNoSideEffects(bb))))
          }
          stop() {
            this.q.forEach((bb => bb.stop()))
          }
        },
        aS = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return mS
          }
          stop() {}
        };
      const lS = bb => "sessionRecording" in bb;
      var NS = class {
          constructor(bb, Lb) {
            this._instance = bb, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Lb
          }
          onConfig(bb) {
            var Lb, Qb;
            this.j = (lS(bb) ? AV(bb.sessionRecording) ? null === (Lb = bb.sessionRecording) || void 0 === Lb ? void 0 : Lb.urlTriggers : [] : null == bb ? void 0 : bb.urlTriggers) || [], this.B = (lS(bb) ? AV(bb.sessionRecording) ? null === (Qb = bb.sessionRecording) || void 0 === Qb ? void 0 : Qb.urlBlocklist : [] : null == bb ? void 0 : bb.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const bb of this.j)
              if ("regex" === bb.matching && !this.H.has(bb.url)) try {
                this.H.set(bb.url, new RegExp(bb.url))
              } catch (Lb) {
                MV.error("Invalid URL trigger regex pattern:", bb.url, Lb)
              }
            for (const bb of this.B)
              if ("regex" === bb.matching && !this.U.has(bb.url)) try {
                this.U.set(bb.url, new RegExp(bb.url))
              } catch (Lb) {
                MV.error("Invalid URL blocklist regex pattern:", bb.url, Lb)
              }
          }
          onRemoteConfig(bb) {
            this.onConfig(bb)
          }
          Z(bb) {
            return wS(this._instance, this.j.length, this.V, yH, qH, bb)
          }
          triggerStatus(bb) {
            const Lb = this.triggerStatusNoSideEffects(bb);
            return this._instance.register_for_session({
              [dH]: Lb
            }), Lb
          }
          triggerStatusNoSideEffects(bb) {
            return this.Z(bb)
          }
          isCurrentUrlBlocked() {
            const bb = qV(this._instance);
            if (!bb) return !1;
            try {
              return XS(bb, this.B, this.U)
            } catch (bb) {
              return !0
            }
          }
          checkUrlBlocklist(bb, Lb) {
            const Qb = qV(this._instance);
            if (!Qb) return;
            if (Qb === this.W) return;
            this.W = Qb;
            const Yb = this.urlBlocked,
              Vb = XS(Qb, this.B, this.U);
            Yb && Vb || (Vb && !Yb ? bb() : !Vb && Yb && Lb())
          }
          checkUrlTriggerConditions(bb, Lb, Qb, Yb) {
            const Vb = qV(this._instance);
            if (!Vb) return;
            if (Vb === this.W) return;
            this.W = Vb;
            const Hb = this.urlBlocked,
              Sb = XS(Vb, this.B, this.U);
            Sb && !Hb ? bb() : !Sb && Hb && Lb();
            const rb = this.Z(Yb) === mS,
              fb = XS(Vb, this.j, this.H);
            !rb && fb && Qb("url", Vb)
          }
          stop() {
            this.W = ""
          }
        },
        sS = class {
          constructor(bb) {
            this._instance = bb, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const bb = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [UH]: bb
            }), bb
          }
          triggerStatusNoSideEffects() {
            let bb = AS;
            return GV(this.linkedFlag) && (bb = FS), this.linkedFlagSeen && (bb = mS), bb
          }
          onConfig(bb, Lb) {
            var Qb;
            if (this.linkedFlag = (lS(bb) ? AV(bb.sessionRecording) ? null === (Qb = bb.sessionRecording) || void 0 === Qb ? void 0 : Qb.linkedFlag : null : null == bb ? void 0 : bb.linkedFlag) || null, !GV(this.linkedFlag) && !this.linkedFlagSeen) {
              const bb = wV(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Qb = wV(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Yb, Vb) => {
                let Hb = !1;
                if (AV(Vb) && bb in Vb) {
                  const Lb = Vb[bb];
                  Hb = kV(Lb) ? !0 === Lb : Qb ? Lb === Qb : !!Lb
                }
                const Sb = Hb && !this.linkedFlagSeen;
                this.linkedFlagSeen = Hb, Sb && Lb(bb, Qb)
              }))
            }
          }
          onRemoteConfig(bb, Lb) {
            this.onConfig(bb, Lb)
          }
          stop() {
            this.J()
          }
        },
        xS = class {
          constructor(bb, Lb) {
            this._instance = bb, this.K = [], this.V = Lb
          }
          onConfig(bb) {
            var Lb;
            this.K = (lS(bb) ? AV(bb.sessionRecording) ? null === (Lb = bb.sessionRecording) || void 0 === Lb ? void 0 : Lb.eventTriggers : [] : null == bb ? void 0 : bb.eventTriggers) || []
          }
          onRemoteConfig(bb) {
            this.onConfig(bb)
          }
          X(bb) {
            return wS(this._instance, this.K.length, this.V, cH, uH, bb)
          }
          triggerStatus(bb) {
            const Lb = this.triggerStatusNoSideEffects(bb);
            return this._instance.register_for_session({
              [DH]: Lb
            }), Lb
          }
          triggerStatusNoSideEffects(bb) {
            return this.X(bb)
          }
          checkEventTriggerConditions(bb, Lb, Qb) {
            if (0 === this.K.length) return;
            const Yb = this.X(Qb) === mS,
              Vb = this.K.includes(bb);
            !Yb && Vb && Lb("event", bb)
          }
          stop() {}
        },
        zS = class {
          constructor(bb, Lb, Qb) {
            if (this._instance = bb, this.group = Lb, this.Y = new NS(bb, Lb.id), this.tt = new xS(bb, Lb.id), this.et = new sS(bb), Lb.conditions.events && Lb.conditions.events.length > 0 || Lb.conditions.urls && Lb.conditions.urls.length > 0 || Lb.conditions.flag) {
              const bb = (Lb.conditions.events || []).map((bb => bb.name)),
                Yb = {
                  urlTriggers: Lb.conditions.urls || [],
                  eventTriggers: bb,
                  linkedFlag: Lb.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Yb), this.tt.onConfig(Yb), this.et.onConfig(Yb, Qb);
              const Vb = [this.tt, this.Y, this.et];
              this.nt = "any" === Lb.conditions.matchType ? new kS(Vb) : new iS(Vb)
            } else this.nt = new aS
          }
          triggerStatus(bb) {
            return this.nt.triggerStatus(bb)
          }
          triggerStatusNoSideEffects(bb) {
            return this.nt.triggerStatusNoSideEffects(bb)
          }
          getPendingTriggerConditions(bb) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(bb) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(bb)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(bb)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((bb => {
              let {
                status: Lb
              } = bb;
              return Lb === AS
            })).map((bb => {
              let {
                label: Lb
              } = bb;
              return Lb
            }))
          }
          checkEventTriggerConditions(bb, Lb, Qb) {
            this.tt.checkEventTriggerConditions(bb, Lb, Qb)
          }
          checkUrlTriggerConditions(bb, Lb, Qb, Yb) {
            this.Y.checkUrlTriggerConditions(bb, Lb, Qb, Yb)
          }
          activateTrigger(bb, Lb) {
            var Qb;
            const Yb = "url" === bb ? yH + this.group.id : cH + this.group.id;
            null === (Qb = this._instance.persistence) || void 0 === Qb || Qb.register({
              [Yb]: Lb
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function PS(bb) {
        if (bb.rrwebError) return fS;
        if (!bb.receivedFlags) return SS;
        if (!bb.isRecordingEnabled) return YS;
        if (bb.urlTriggerMatching.urlBlocked) return rS;
        const Lb = !0 === bb.isSampled,
          Qb = new kS([bb.eventTriggerMatching, bb.urlTriggerMatching, bb.linkedFlagMatching]).triggerStatus(bb.sessionId);
        return Lb ? VS : "trigger_activated" === Qb ? HS : "trigger_pending" === Qb ? SS : !1 === bb.isSampled ? YS : HS
      }

      function gS(bb) {
        if (bb.rrwebError) return fS;
        if (!bb.receivedFlags) return SS;
        if (!bb.isRecordingEnabled) return YS;
        if (bb.urlTriggerMatching.urlBlocked) return rS;
        const Lb = new iS([bb.eventTriggerMatching, bb.urlTriggerMatching, bb.linkedFlagMatching]).triggerStatus(bb.sessionId),
          Qb = Lb !== FS,
          Yb = kV(bb.isSampled);
        return Qb && "trigger_pending" === Lb ? SS : Qb && "trigger_disabled" === Lb || Yb && !bb.isSampled ? YS : !0 === bb.isSampled ? VS : HS
      }

      function JS() {
        const bb = [];
        return function(Lb, Qb) {
          if (AV(Qb) || fV(Qb)) {
            for (; bb.length > 0 && bb[bb.length - 1] !== this;) bb.pop();
            return bb.includes(Qb) ? "[Circular]" : (bb.push(Qb), Qb)
          }
          return Qb
        }
      }

      function eS(bb) {
        try {
          const Lb = JSON.stringify(bb, JS());
          return Lb ? new Blob([Lb]).size : 0
        } catch (bb) {
          return -1
        }
      }

      function KS(bb) {
        if (XV(bb)) return 4;
        if (FV(bb)) return 0;
        switch (typeof bb) {
          case "string":
            return bb.length + 2;
          case "number":
            return String(bb).length;
          case "boolean":
            return bb ? 4 : 5;
          case "object": {
            if (fV(bb)) {
              let Lb = 2;
              for (let Qb = 0; bb.length > Qb; Qb++) {
                Qb > 0 && (Lb += 1);
                const Yb = bb[Qb];
                Lb += FV(Yb) || XV(Yb) ? 4 : KS(Yb)
              }
              return Lb
            }
            const Lb = bb;
            let Qb = 2,
              Yb = !0;
            for (const bb in Lb) {
              if (!{}.hasOwnProperty.call(Lb, bb)) continue;
              const Vb = Lb[bb];
              FV(Vb) || (Yb || (Qb += 1), Yb = !1, Qb += bb.length + 3 + KS(Vb))
            }
            return Qb
          }
          default:
            return 0
        }
      }

      function pS(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (bb.size >= Lb && bb.data.length > 1) {
          const Lb = Math.floor(bb.data.length / 2),
            Qb = bb.sizes.slice(0, Lb),
            Yb = bb.sizes.slice(Lb);
          return [pS({
            size: Qb.reduce(((bb, Lb) => bb + Lb), 0),
            data: bb.data.slice(0, Lb),
            sizes: Qb,
            sessionId: bb.sessionId,
            windowId: bb.windowId
          }), pS({
            size: Yb.reduce(((bb, Lb) => bb + Lb), 0),
            data: bb.data.slice(Lb),
            sizes: Yb,
            sessionId: bb.sessionId,
            windowId: bb.windowId
          })].flatMap((bb => bb))
        }
        return [bb]
      }
      var MS = Uint8Array,
        oS = Uint16Array,
        jS = Uint32Array,
        IS = new MS([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        ES = new MS([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        OS = new MS([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        BS = function(bb, Lb) {
          for (var Qb = new oS(31), Yb = 0; 31 > Yb; ++Yb) Qb[Yb] = Lb += 1 << bb[Yb - 1];
          var Vb = new jS(Qb[30]);
          for (Yb = 1; 30 > Yb; ++Yb)
            for (var Hb = Qb[Yb]; Qb[Yb + 1] > Hb; ++Hb) Vb[Hb] = Hb - Qb[Yb] << 5 | Yb;
          return [Qb, Vb]
        },
        hS = BS(IS, 2),
        tS = hS[1];
      hS[0][28] = 258, tS[258] = 28;
      for (var CS = BS(ES, 0)[1], qS = new oS(32768), uS = 0; 32768 > uS; ++uS) {
        var cS = (43690 & uS) >>> 1 | (21845 & uS) << 1;
        qS[uS] = ((65280 & (cS = (61680 & (cS = (52428 & cS) >>> 2 | (13107 & cS) << 2)) >>> 4 | (3855 & cS) << 4)) >>> 8 | (255 & cS) << 8) >>> 1
      }
      var yS = function(bb, Lb, Qb) {
          for (var Yb = bb.length, Vb = 0, Hb = new oS(Lb); Yb > Vb; ++Vb) ++Hb[bb[Vb] - 1];
          var Sb, rb = new oS(Lb);
          for (Vb = 0; Lb > Vb; ++Vb) rb[Vb] = rb[Vb - 1] + Hb[Vb - 1] << 1;
          if (Qb) {
            Sb = new oS(1 << Lb);
            var fb = 15 - Lb;
            for (Vb = 0; Yb > Vb; ++Vb)
              if (bb[Vb])
                for (var mb = Vb << 4 | bb[Vb], Ab = Lb - bb[Vb], Fb = rb[bb[Vb] - 1]++ << Ab, wb = Fb | (1 << Ab) - 1; wb >= Fb; ++Fb) Sb[qS[Fb] >>> fb] = mb
          } else
            for (Sb = new oS(Yb), Vb = 0; Yb > Vb; ++Vb) Sb[Vb] = qS[rb[bb[Vb] - 1]++] >>> 15 - bb[Vb];
          return Sb
        },
        WS = new MS(288);
      for (uS = 0; 144 > uS; ++uS) WS[uS] = 8;
      for (uS = 144; 256 > uS; ++uS) WS[uS] = 9;
      for (uS = 256; 280 > uS; ++uS) WS[uS] = 7;
      for (uS = 280; 288 > uS; ++uS) WS[uS] = 8;
      var DS = new MS(32);
      for (uS = 0; 32 > uS; ++uS) DS[uS] = 5;
      var US = yS(WS, 9, 0),
        ZS = yS(DS, 5, 0),
        nS = function(bb) {
          return (bb / 8 | 0) + (7 & bb && 1)
        },
        vS = function(bb, Lb, Qb) {
          (null == Lb || 0 > Lb) && (Lb = 0), (null == Qb || Qb > bb.length) && (Qb = bb.length);
          var Yb = new(bb instanceof oS ? oS : bb instanceof jS ? jS : MS)(Qb - Lb);
          return Yb.set(bb.subarray(Lb, Qb)), Yb
        },
        RS = function(bb, Lb, Qb) {
          var Yb = Lb / 8 | 0;
          bb[Yb] |= Qb <<= 7 & Lb, bb[Yb + 1] |= Qb >>> 8
        },
        dS = function(bb, Lb, Qb) {
          var Yb = Lb / 8 | 0;
          bb[Yb] |= Qb <<= 7 & Lb, bb[Yb + 1] |= Qb >>> 8, bb[Yb + 2] |= Qb >>> 16
        },
        br = function(bb, Lb) {
          for (var Qb = [], Yb = 0; bb.length > Yb; ++Yb) bb[Yb] && Qb.push({
            s: Yb,
            f: bb[Yb]
          });
          var Vb = Qb.length,
            Hb = Qb.slice();
          if (!Vb) return [new MS(0), 0];
          if (1 == Vb) {
            var Sb = new MS(Qb[0].s + 1);
            return Sb[Qb[0].s] = 1, [Sb, 1]
          }
          Qb.sort((function(bb, Lb) {
            return bb.f - Lb.f
          })), Qb.push({
            s: -1,
            f: 25001
          });
          var rb = Qb[0],
            fb = Qb[1],
            mb = 0,
            Ab = 1,
            Fb = 2;
          for (Qb[0] = {
              s: -1,
              f: rb.f + fb.f,
              l: rb,
              r: fb
            }; Ab != Vb - 1;) rb = Qb[Qb[Fb].f > Qb[mb].f ? mb++ : Fb++], fb = Qb[mb != Ab && Qb[Fb].f > Qb[mb].f ? mb++ : Fb++], Qb[Ab++] = {
            s: -1,
            f: rb.f + fb.f,
            l: rb,
            r: fb
          };
          var wb = Hb[0].s;
          for (Yb = 1; Vb > Yb; ++Yb) Hb[Yb].s > wb && (wb = Hb[Yb].s);
          var Xb = new oS(wb + 1),
            Gb = Lr(Qb[Ab - 1], Xb, 0);
          if (Gb > Lb) {
            Yb = 0;
            var Tb = 0,
              kb = Gb - Lb,
              ib = 1 << kb;
            for (Hb.sort((function(bb, Lb) {
                return Xb[Lb.s] - Xb[bb.s] || bb.f - Lb.f
              })); Vb > Yb; ++Yb) {
              var ab = Hb[Yb].s;
              if (Lb >= Xb[ab]) break;
              Tb += ib - (1 << Gb - Xb[ab]), Xb[ab] = Lb
            }
            for (Tb >>>= kb; Tb > 0;) {
              var lb = Hb[Yb].s;
              Lb > Xb[lb] ? Tb -= 1 << Lb - Xb[lb]++ - 1 : ++Yb
            }
            for (; Yb >= 0 && Tb; --Yb) {
              var Nb = Hb[Yb].s;
              Xb[Nb] == Lb && (--Xb[Nb], ++Tb)
            }
            Gb = Lb
          }
          return [new MS(Xb), Gb]
        },
        Lr = function(bb, Lb, Qb) {
          return -1 == bb.s ? Math.max(Lr(bb.l, Lb, Qb + 1), Lr(bb.r, Lb, Qb + 1)) : Lb[bb.s] = Qb
        },
        Qr = function(bb) {
          for (var Lb = bb.length; Lb && !bb[--Lb];);
          for (var Qb = new oS(++Lb), Yb = 0, Vb = bb[0], Hb = 1, Sb = function(bb) {
              Qb[Yb++] = bb
            }, rb = 1; Lb >= rb; ++rb)
            if (bb[rb] == Vb && rb != Lb) ++Hb;
            else {
              if (!Vb && Hb > 2) {
                for (; Hb > 138; Hb -= 138) Sb(32754);
                Hb > 2 && (Sb(Hb > 10 ? Hb - 11 << 5 | 28690 : Hb - 3 << 5 | 12305), Hb = 0)
              } else if (Hb > 3) {
                for (Sb(Vb), --Hb; Hb > 6; Hb -= 6) Sb(8304);
                Hb > 2 && (Sb(Hb - 3 << 5 | 8208), Hb = 0)
              }
              for (; Hb--;) Sb(Vb);
              Hb = 1, Vb = bb[rb]
            } return [Qb.subarray(0, Yb), Lb]
        },
        Yr = function(bb, Lb) {
          for (var Qb = 0, Yb = 0; Lb.length > Yb; ++Yb) Qb += bb[Yb] * Lb[Yb];
          return Qb
        },
        Vr = function(bb, Lb, Qb) {
          var Yb = Qb.length,
            Vb = nS(Lb + 2);
          bb[Vb] = 255 & Yb, bb[Vb + 1] = Yb >>> 8, bb[Vb + 2] = 255 ^ bb[Vb], bb[Vb + 3] = 255 ^ bb[Vb + 1];
          for (var Hb = 0; Yb > Hb; ++Hb) bb[Vb + Hb + 4] = Qb[Hb];
          return 8 * (Vb + 4 + Yb)
        },
        Hr = function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
          RS(Lb, Ab++, Qb), ++Vb[256];
          for (var Fb = br(Vb, 15), wb = Fb[0], Xb = Fb[1], Gb = br(Hb, 15), Tb = Gb[0], kb = Gb[1], ib = Qr(wb), ab = ib[0], lb = ib[1], Nb = Qr(Tb), sb = Nb[0], xb = Nb[1], zb = new oS(19), Pb = 0; ab.length > Pb; ++Pb) zb[31 & ab[Pb]]++;
          for (Pb = 0; sb.length > Pb; ++Pb) zb[31 & sb[Pb]]++;
          for (var gb = br(zb, 7), Jb = gb[0], eb = gb[1], Kb = 19; Kb > 4 && !Jb[OS[Kb - 1]]; --Kb);
          var pb, Mb, ob, jb, Ib = mb + 5 << 3,
            Eb = Yr(Vb, WS) + Yr(Hb, DS) + Sb,
            Ob = Yr(Vb, wb) + Yr(Hb, Tb) + Sb + 14 + 3 * Kb + Yr(zb, Jb) + (2 * zb[16] + 3 * zb[17] + 7 * zb[18]);
          if (Eb >= Ib && Ob >= Ib) return Vr(Lb, Ab, bb.subarray(fb, fb + mb));
          if (RS(Lb, Ab, 1 + (Eb > Ob)), Ab += 2, Eb > Ob) {
            pb = yS(wb, Xb, 0), Mb = wb, ob = yS(Tb, kb, 0), jb = Tb;
            var Bb = yS(Jb, eb, 0);
            for (RS(Lb, Ab, lb - 257), RS(Lb, Ab + 5, xb - 1), RS(Lb, Ab + 10, Kb - 4), Ab += 14, Pb = 0; Kb > Pb; ++Pb) RS(Lb, Ab + 3 * Pb, Jb[OS[Pb]]);
            Ab += 3 * Kb;
            for (var hb = [ab, sb], tb = 0; 2 > tb; ++tb) {
              var Cb = hb[tb];
              for (Pb = 0; Cb.length > Pb; ++Pb) RS(Lb, Ab, Bb[qb = 31 & Cb[Pb]]), Ab += Jb[qb], qb > 15 && (RS(Lb, Ab, Cb[Pb] >>> 5 & 127), Ab += Cb[Pb] >>> 12)
            }
          } else pb = US, Mb = WS, ob = ZS, jb = DS;
          for (Pb = 0; rb > Pb; ++Pb)
            if (Yb[Pb] > 255) {
              var qb;
              dS(Lb, Ab, pb[257 + (qb = Yb[Pb] >>> 18 & 31)]), Ab += Mb[qb + 257], qb > 7 && (RS(Lb, Ab, Yb[Pb] >>> 23 & 31), Ab += IS[qb]);
              var ub = 31 & Yb[Pb];
              dS(Lb, Ab, ob[ub]), Ab += jb[ub], ub > 3 && (dS(Lb, Ab, Yb[Pb] >>> 5 & 8191), Ab += ES[ub])
            } else dS(Lb, Ab, pb[Yb[Pb]]), Ab += Mb[Yb[Pb]];
          return dS(Lb, Ab, pb[256]), Ab + Mb[256]
        },
        Sr = new jS([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        rr = (new MS(0), function() {
          for (var bb = new jS(256), Lb = 0; 256 > Lb; ++Lb) {
            for (var Qb = Lb, Yb = 9; --Yb;) Qb = (1 & Qb && 3988292384) ^ Qb >>> 1;
            bb[Lb] = Qb
          }
          return bb
        }()),
        fr = function(bb, Lb, Qb) {
          for (; Qb; ++Lb) bb[Lb] = Qb, Qb >>>= 8
        };

      function mr(bb, Lb) {
        var Qb = "";
        if (!Lb && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(bb);
        for (var Yb = 0; bb.length > Yb;) {
          var Vb = bb[Yb++];
          128 > Vb || Lb ? Qb += String.fromCharCode(Vb) : 224 > Vb ? Qb += String.fromCharCode((31 & Vb) << 6 | 63 & bb[Yb++]) : 240 > Vb ? Qb += String.fromCharCode((15 & Vb) << 12 | (63 & bb[Yb++]) << 6 | 63 & bb[Yb++]) : (Vb = ((15 & Vb) << 18 | (63 & bb[Yb++]) << 12 | (63 & bb[Yb++]) << 6 | 63 & bb[Yb++]) - 65536, Qb += String.fromCharCode(55296 | Vb >> 10, 56320 | 1023 & Vb))
        }
        return Qb
      }
      var Ar = class {
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Qb, Yb, Vb, Hb;
          this._rrweb = bb, this.it = Lb, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const bb = Date.now(),
              Lb = bb - this.ot;
            Lb > 0 ? (this.ct = Math.min(this.dt, this.ct + Lb / 1e3 * this.ht), this.ot = bb) : this.ot = bb
          }, this.ft = bb => {
            if (!this.rt[bb]) {
              var Lb, Qb;
              this.rt[bb] = !0;
              const Yb = this.vt(bb);
              null === (Lb = (Qb = this.it).onBlockedNode) || void 0 === Lb || Lb.call(Qb, bb, Yb)
            }
          }, this.yt = bb => {
            const Lb = this.vt(bb);
            if ("svg" !== (null == Lb ? void 0 : Lb.nodeName) && Lb instanceof Element) {
              const bb = Lb.closest("svg");
              if (bb) return [this._rrweb.mirror.getId(bb), bb]
            }
            return [bb, Lb]
          }, this.vt = bb => this._rrweb.mirror.RSb(bb), this.bt = bb => {
            var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb;
            return (null !== (Lb = null === (Qb = bb.removes) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : 0) + (null !== (Yb = null === (Vb = bb.attributes) || void 0 === Vb ? void 0 : Vb.length) && void 0 !== Yb ? Yb : 0) + (null !== (Hb = null === (Sb = bb.texts) || void 0 === Sb ? void 0 : Sb.length) && void 0 !== Hb ? Hb : 0) + (null !== (rb = null === (fb = bb.adds) || void 0 === fb ? void 0 : fb.length) && void 0 !== rb ? rb : 0)
          }, this.throttleMutations = bb => {
            if (3 !== bb.type || 0 !== bb.data.source) return bb;
            const Lb = bb.data,
              Qb = this.bt(Lb);
            if (Lb.attributes) {
              const bb = Lb.attributes.length;
              Lb.attributes = Lb.attributes.filter((bb => {
                const [Lb] = this.yt(bb.id);
                return !this.wt.consumeRateLimit(Lb) && bb
              }));
              const Qb = bb - Lb.attributes.length;
              var Yb, Vb;
              Qb > 0 && (null === (Yb = (Vb = this.it).onDroppedAttributeMutations) || void 0 === Yb || Yb.call(Vb, Qb))
            }
            const Hb = this.bt(Lb);
            if (0 === Hb && Qb !== Hb) return;
            if (this.kt) return bb;
            this.ut();
            const Sb = KS(bb);
            var rb, fb;
            return Sb > this.ct ? (null === (rb = (fb = this.it).onDroppedOversizedMutation) || void 0 === rb || rb.call(fb, Sb), void this._t()) : (this.ct -= Sb, bb)
          }, this._t = () => {
            if (this.St) return;
            const bb = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var bb, Lb;
              this.St = void 0, this.st = Date.now(), null === (bb = (Lb = this.it).requestFullSnapshot) || void 0 === bb || bb.call(Lb)
            }), bb)
          }, this.wt = new lV({
            bucketSize: null !== (Qb = this.it.bucketSize) && void 0 !== Qb ? Qb : 100,
            refillRate: null !== (Yb = this.it.refillRate) && void 0 !== Yb ? Yb : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: MV
          }), this.dt = null !== (Vb = this.it.bytesBucketSize) && void 0 !== Vb ? Vb : 0, this.ht = null !== (Hb = this.it.bytesRefillRate) && void 0 !== Hb ? Hb : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Sb = this.it.resyncIntervalMs;
          this.xt = TV(Sb) && Number.isFinite(Sb) && Sb > 0 ? Sb : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(bb) {
        return 0 > bb ? Math.ceil(bb) : Math.floor(bb)
      }), Number.isInteger || (Number.isInteger = function(bb) {
        return TV(bb) && isFinite(bb) && Math.floor(bb) === bb
      }), dY && !FV(dY.crypto) && crypto;
      let Fr = null;
      const wr = {
        At() {
          if (!XV(Fr)) return Fr;
          if (Fr = !0, FV(dY)) Fr = !1;
          else try {
            const bb = "__support__";
            wr.$t(bb, "xyz"), '"xyz"' !== wr.Ot(bb) && (Fr = !1), wr.Pt(bb)
          } catch (bb) {
            Fr = !1
          }
          return Fr
        },
        Lt(bb) {
          MV.error("sessionStorage error: ", bb)
        },
        Ot(bb) {
          try {
            return null == dY ? void 0 : dY.sessionStorage.getItem(bb)
          } catch (bb) {
            wr.Lt(bb)
          }
          return null
        },
        Dt(bb) {
          try {
            return JSON.parse(wr.Ot(bb)) || null
          } catch (bb) {}
          return null
        },
        $t(bb, Lb) {
          try {
            return null == dY || dY.sessionStorage.setItem(bb, JSON.stringify(Lb)), !0
          } catch (bb) {
            wr.Lt(bb)
          }
          return !1
        },
        Pt(bb) {
          try {
            null == dY || dY.sessionStorage.removeItem(bb)
          } catch (bb) {
            wr.Lt(bb)
          }
        }
      };
      KV.DEBUG = !1, KV.LIB_VERSION = "1.438.7", KV.LIB_NAME = "web";
      var Xr = KV,
        Gr = class {
          constructor(bb) {
            if (!bb.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = bb.get_property.bind(bb), this.Nt = bb.persistence.set_property.bind(bb.persistence)
          }
          trackSize(bb, Lb) {
            this.Nt(WH, {
              sessionId: bb,
              size: this.currentTrackedSize(bb) + Lb
            })
          }
          currentTrackedSize(bb) {
            const Lb = this.Ft(WH);
            return AV(Qb = Lb) && wV(Qb.sessionId) && TV(Qb.size) && Lb.sessionId === bb ? Lb.size : 0;
            var Qb
          }
        };

      function Tr(bb, Lb) {
        return function(bb) {
          let Lb = 0;
          for (let Qb = 0; bb.length > Qb; Qb++) Lb = (Lb << 5) - Lb + bb.charCodeAt(Qb), Lb |= 0;
          return Math.abs(Lb)
        }(bb) % 100 < aV(100 * Lb, 0, 100, MV)
      }
      const kr = (bb, Lb) => {
          if (!(bb => {
              try {
                new RegExp(bb)
              } catch (bb) {
                return !1
              }
              return !0
            })(Lb)) return !1;
          try {
            return new RegExp(Lb).test(bb)
          } catch (bb) {
            return !1
          }
        },
        ir = bb => bb.toLowerCase(),
        ar = {
          exact: (bb, Lb) => Lb.some((Lb => bb.some((bb => Lb === bb)))),
          is_not: (bb, Lb) => Lb.every((Lb => bb.every((bb => Lb !== bb)))),
          regex: (bb, Lb) => Lb.some((Lb => bb.some((bb => kr(Lb, bb))))),
          not_regex: (bb, Lb) => Lb.every((Lb => bb.every((bb => !kr(Lb, bb))))),
          icontains: (bb, Lb) => Lb.map(ir).some((Lb => bb.map(ir).some((bb => Lb.includes(bb))))),
          not_icontains: (bb, Lb) => Lb.map(ir).every((Lb => bb.map(ir).every((bb => !Lb.includes(bb))))),
          gt: (bb, Lb) => Lb.some((Lb => {
            const Qb = parseFloat(Lb);
            return !isNaN(Qb) && bb.some((bb => Qb > parseFloat(bb)))
          })),
          lt: (bb, Lb) => Lb.some((Lb => {
            const Qb = parseFloat(Lb);
            return !isNaN(Qb) && bb.some((bb => Qb < parseFloat(bb)))
          }))
        },
        lr = new Set(["is_not", "not_icontains", "not_regex"]);

      function Nr(bb, Lb, Qb) {
        return !bb || 0 === bb.length || bb.every((bb => {
          const Yb = "person" === bb.type ? Qb : Lb,
            Vb = null == Yb ? void 0 : Yb[bb.key],
            Hb = bb.operator || "exact";
          if (FV(Vb) || XV(Vb)) return lr.has(Hb);
          const Sb = ar[Hb];
          return !!Sb && !FV(bb.value) && !XV(bb.value) && Sb(fV(bb.value) ? bb.value.map(String) : [String(bb.value)], fV(Vb) ? Vb.map(String) : [String(Vb)])
        }))
      }
      const sr = oV("[SessionRecording]");

      function xr(bb, Lb) {
        return Lb ? bb : "!" + bb
      }

      function zr(bb, Lb) {
        return bb === Lb || bb !== "!" + Lb && null
      }
      var Pr = class {
          constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
            this._instance = bb, this.Y = Lb, this.tt = Qb, this.et = Yb, this.qt = Vb, this.jt = Hb, this.Bt = Sb, this.zt = null, this.Ht = gS
          }
          onRemoteConfig(bb) {
            this.zt = TV(bb.sampleRate) ? bb.sampleRate : null, "any" === bb.triggerMatchType ? (this.Ut = new kS([this.tt, this.Y]), this.Ht = PS) : (this.Ut = new iS([this.tt, this.Y]), this.Ht = gS), this._instance.register_for_session({
              [vH]: bb.triggerMatchType
            }), this.Y.onConfig(bb), this.tt.onConfig(bb), this.et.onConfig(bb, ((bb, Lb) => {
              this.qt("linked_flag_matched", {
                flag: bb,
                variant: Lb
              }), this.Bt()
            }))
          }
          getStatus(bb) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: bb.isSampled,
              rrwebError: bb.rrwebError,
              urlTriggerMatching: bb.urlTriggerMatching,
              eventTriggerMatching: bb.eventTriggerMatching,
              linkedFlagMatching: bb.linkedFlagMatching,
              sessionId: bb.sessionId
            })
          }
          getMinimumDuration(bb) {
            const Lb = this._instance.get_property("$session_recording_remote_config"),
              Qb = null == Lb ? void 0 : Lb.minimumDurationMilliseconds;
            return TV(Qb) ? Qb : null
          }
          checkUrlTriggers(bb, Lb, Qb, Yb) {
            this.Y.checkUrlTriggerConditions(Lb, Qb, Yb, bb)
          }
          setupEventTriggerListeners(bb, Lb, Qb) {
            if (0 !== this.tt.K.length && GV(this.Wt)) return this.Wt = bb((bb => {
              try {
                this.tt.checkEventTriggerConditions(bb.event, Qb, Lb)
              } catch (bb) {
                sr.error("Could not activate event trigger", bb)
              }
            })), this.Wt
          }
          makeSamplingDecisions(bb) {
            var Lb;
            const Qb = this.zt;
            var Yb, Vb;
            if (!TV(Qb)) return null === (Yb = this._instance.persistence) || void 0 === Yb || Yb.unregister("$session_is_sampled"), void(null === (Vb = this._instance.persistence) || void 0 === Vb || Vb.unregister("$replay_sample_rate"));
            const Hb = this._instance.get_property(CH),
              Sb = this._instance.get_property("$replay_sample_rate"),
              rb = zr(Hb, bb),
              fb = TV(Sb) && Sb !== Qb,
              mb = FV(Sb) && Hb === bb,
              Ab = fb || mb || !kV(rb),
              Fb = Ab ? Tr(bb, Qb) : rb;
            Ab && (Fb ? this.qt("sampled") : sr.warn(`Sample rate (${Qb}) has determined that this sessionId (${bb}) will not be sent to the server.`)), null === (Lb = this._instance.persistence) || void 0 === Lb || Lb.register({
              $session_is_sampled: xr(bb, Fb),
              $replay_sample_rate: XV(Sb) && Hb === bb ? null : Qb
            })
          }
          ensureSamplingDecision(bb) {
            if (!TV(this.zt)) return;
            const Lb = this._instance.get_property(CH);
            kV(zr(Lb, bb)) || this.makeSamplingDecisions(bb)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var bb, Lb, Qb, Yb, Vb;
            null === (bb = this._instance.persistence) || void 0 === bb || bb.unregister("$session_recording_event_trigger_activated_session"), null === (Lb = this._instance.persistence) || void 0 === Lb || Lb.unregister("$session_recording_url_trigger_activated_session"), null === (Qb = this._instance.persistence) || void 0 === Qb || Qb.unregister("$session_is_sampled"), null === (Yb = this._instance.persistence) || void 0 === Yb || Yb.unregister("$replay_sample_rate"), null === (Vb = this._instance.persistence) || void 0 === Vb || Vb.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(bb) {}
          hasPendingTriggers(bb) {
            var Lb;
            return (null === (Lb = this.Ut) || void 0 === Lb ? void 0 : Lb.triggerStatus(bb)) === AS
          }
          getPendingTriggerConditions(bb) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(bb)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(bb)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((bb => {
              let {
                status: Lb
              } = bb;
              return Lb === AS
            })).map((bb => {
              let {
                label: Lb
              } = bb;
              return Lb
            }))
          }
          stop() {
            var bb;
            null === (bb = this.Wt) || void 0 === bb || bb.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        gr = class {
          constructor(bb, Lb, Qb, Yb, Vb) {
            this._instance = bb, this.Y = Lb, this.qt = Qb, this.Vt = Yb, this.Bt = Vb, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(bb) {
            bb.triggerGroups && 0 !== bb.triggerGroups.length ? (this.Jt(bb.triggerGroups), this._instance.register_for_session({
              [vH]: "v2_trigger_groups",
              [RH]: bb.triggerGroups.length
            }), this.Y.onConfig(bb)) : sr.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(bb) {
            return function(bb) {
              if (bb.rrwebError) return fS;
              if (!bb.receivedFlags) return SS;
              if (!bb.isRecordingEnabled) return YS;
              if (bb.urlTriggerMatching.urlBlocked) return rS;
              const Lb = bb.triggerGroupMatchers,
                Qb = bb.triggerGroupSamplingResults;
              if (0 === Lb.length) return YS;
              let Yb = !1,
                Vb = !1;
              for (const Hb of Lb) {
                const Lb = Hb.triggerStatus(bb.sessionId);
                if ("trigger_activated" === Lb) {
                  const bb = Hb.group.id,
                    Lb = Qb.get(bb);
                  FV(Lb) ? MV.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: bb
                  }) : !0 === Lb && (Vb = !0)
                } else "trigger_pending" === Lb && (Yb = !0)
              }
              return Vb ? VS : Yb ? SS : YS
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: bb.isSampled,
              rrwebError: bb.rrwebError,
              urlTriggerMatching: bb.urlTriggerMatching,
              eventTriggerMatching: bb.eventTriggerMatching,
              linkedFlagMatching: bb.linkedFlagMatching,
              sessionId: bb.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(bb.sessionId)
            })
          }
          getMinimumDuration(bb) {
            let Lb = null;
            for (const Qb of this.Gt)
              if ("trigger_activated" === Qb.triggerStatus(bb)) {
                const bb = Qb.group.minDurationMs;
                TV(bb) && (XV(Lb) || Lb > bb) && (Lb = bb)
              } return Lb
          }
          checkUrlTriggers(bb, Lb, Qb, Yb) {
            this.Y.checkUrlBlocklist(Lb, Qb);
            for (const Vb of this.Gt) Vb.checkUrlTriggerConditions(Lb, Qb, (Lb => {
              this.Kt(Vb, void 0) && (Vb.activateTrigger(Lb, bb), this.updateActiveTriggers(bb), this.Bt(Lb))
            }), bb)
          }
          setupEventTriggerListeners(bb, Lb, Qb) {
            return this.Wt = bb((bb => {
              var Qb;
              if (this.Zt) return sr.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Qb = this.Wt) || void 0 === Qb || Qb.call(this), void(this.Wt = void 0);
              try {
                for (const Qb of this.Gt) Qb.checkEventTriggerConditions(bb.event, (Yb => {
                  if (!this.Kt(Qb, bb.properties)) return;
                  const Vb = (Qb.group.conditions.events || []).filter((Lb => Lb.name === bb.event)),
                    Hb = this._instance.get_property(uV);
                  Vb.some((Lb => !Lb.properties || 0 === Lb.properties.length || Nr(Lb.properties, bb.properties, Hb))) && (Qb.activateTrigger(Yb, Lb), this.updateActiveTriggers(Lb), this.Bt(Yb))
                }), Lb)
              } catch (bb) {
                sr.error("Could not activate event trigger for trigger groups", bb)
              }
            })), this.Wt
          }
          makeSamplingDecisions(bb) {
            for (const Qb of this.Gt) {
              var Lb;
              const Yb = Qb.group,
                Vb = Yb.id,
                Hb = Yb.sampleRate,
                Sb = "$posthog_sr_group_sampling_" + Vb,
                rb = this._instance.get_property(Sb);
              let fb = null,
                mb = !1,
                Ab = !1,
                Fb = !1;
              if (AV(rb)) {
                const Lb = rb.sessionId,
                  Qb = rb.sampleRate,
                  Yb = rb.sampled;
                mb = "string" == typeof Lb && Lb !== bb, Ab = TV(Qb) && Qb !== Hb, fb = Lb === bb && TV(Qb) && Qb === Hb && kV(Yb) ? Yb : null
              } else fb = rb === bb || null, mb = "string" == typeof rb && rb !== bb, Fb = rb === bb;
              const wb = mb || Ab || Fb || !kV(fb),
                Xb = wb ? Tr(bb + Vb, Hb) : fb;
              wb && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Vb,
                group_name: Yb.name,
                sampleRate: Hb,
                isSampled: Xb
              }), this.Qt.set(Vb, Xb), null === (Lb = this._instance.persistence) || void 0 === Lb || Lb.register({
                [Sb]: {
                  sessionId: bb,
                  sampleRate: Hb,
                  sampled: Xb
                }
              })
            }
            this.updateActiveTriggers(bb)
          }
          ensureSamplingDecision(bb) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var bb, Lb, Qb;
            null === (bb = this._instance.persistence) || void 0 === bb || bb.unregister("$session_is_sampled"), null === (Lb = this._instance.persistence) || void 0 === Lb || Lb.unregister("$replay_sample_rate"), null === (Qb = this._instance.persistence) || void 0 === Qb || Qb.unregister("$session_past_minimum_duration");
            for (const Sb of this.Gt) {
              var Yb, Vb, Hb;
              const bb = Sb.group.id;
              null === (Yb = this._instance.persistence) || void 0 === Yb || Yb.unregister("$posthog_sr_group_event_trigger_" + bb), null === (Vb = this._instance.persistence) || void 0 === Vb || Vb.unregister("$posthog_sr_group_url_trigger_" + bb), null === (Hb = this._instance.persistence) || void 0 === Hb || Hb.unregister("$posthog_sr_group_sampling_" + bb)
            }
          }
          updateActiveTriggers(bb) {
            const Lb = [];
            for (const Qb of this.Gt) {
              const Yb = Qb.group,
                Vb = Yb.id,
                Hb = "trigger_activated" === Qb.triggerStatus(bb),
                Sb = !0 === this.Qt.get(Vb);
              Hb && Lb.push({
                id: Vb,
                name: Yb.name,
                matched: !0,
                sampled: Sb
              })
            }
            this._instance.register_for_session({
              [ZH]: Lb
            })
          }
          hasPendingTriggers(bb) {
            for (const Lb of this.Gt)
              if ("trigger_pending" === Lb.triggerStatus(bb)) return !0;
            return !1
          }
          getPendingTriggerConditions(bb) {
            return this.Gt.flatMap((Lb => "trigger_pending" !== Lb.triggerStatusNoSideEffects(bb) ? [] : Lb.getPendingTriggerConditions(bb).map((bb => `trigger group "${Lb.group.name}": ${bb}`))))
          }
          stop() {
            var bb;
            null === (bb = this.Wt) || void 0 === bb || bb.call(this), this.Wt = void 0, this.Gt.forEach((bb => bb.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(bb, Lb) {
            const Qb = bb.group.conditions.properties;
            return !Qb || 0 === Qb.length || Nr(Qb, Lb, this._instance.get_property(uV))
          }
          Jt(bb) {
            this.Gt.forEach((bb => bb.stop())), this.Gt = [], this.Qt.clear();
            for (const Lb of bb) {
              const bb = new zS(this._instance, Lb, ((bb, Qb) => {
                this.qt("linked_flag_matched", {
                  flag: bb,
                  variant: Qb,
                  group_id: Lb.id,
                  group_name: Lb.name
                }), this.Bt()
              }));
              this.Gt.push(bb)
            }
          }
        };
      const Jr = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        er = 1e5,
        Kr = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        pr = [],
        Mr = () => !1,
        or = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        jr = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Ir = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Er = "Accommodation AdministrativeArea Country Place State".split(" "),
        Or = {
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
            potentialAction: jr,
            publisher: Ir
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
            item: pr
          },
          Offer: {
            seller: Ir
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
            manufacturer: Ir,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Ir,
            areaServed: Er,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: pr
          }
        },
        Br = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Or.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Or.Event],
          [Ir, Or.Organization],
          [Er, Or.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Or.Product]
        ];

      function hr(bb, Lb) {
        return SV.call(bb, Lb) ? bb[Lb] : void 0
      }

      function tr(bb) {
        const Lb = typeof bb;
        return XV(bb) || "string" === Lb || "number" === Lb || "boolean" === Lb
      }

      function Cr(bb, Lb) {
        return Lb && function(bb) {
          return wV(bb) && /^(https?:\/\/|\/|\.\.?\/)/i.test(bb.trim())
        }(bb) ? Lb(bb.trim()) || void 0 : bb
      }

      function qr(bb, Lb) {
        return fV(bb) && bb.every(tr) ? bb.map((bb => Cr(bb, Lb))).filter((bb => !FV(bb))) : tr(bb) ? Cr(bb, Lb) : void 0
      }

      function ur(bb, Lb) {
        if ("string" != typeof bb) return;
        const Qb = bb.trim(),
          Yb = Qb.indexOf("#"),
          Vb = 0 > Yb ? Qb : Qb.slice(Yb + 1);
        if (Vb && !(0 > Yb && (/^[a-z][a-z\d+.-]*:/i.test(Qb) || Qb.includes("/") || Qb.includes("?")))) try {
          return Lb(Vb) ? Vb : void 0
        } catch (bb) {
          return
        }
      }

      function cr(bb) {
        if (SV.call(Or, bb)) return Or[bb];
        for (const [Lb, Qb] of Br)
          if (Lb.includes(bb)) return Qb
      }

      function yr(bb, Lb, Qb) {
        Object.defineProperty(bb, Lb, {
          configurable: !0,
          enumerable: !0,
          value: Qb,
          writable: !0
        })
      }

      function Wr(bb, Lb, Qb, Yb) {
        if (fV(bb)) {
          const Vb = bb.map((bb => Wr(bb, Lb, Qb, Yb))).filter((bb => !FV(bb)));
          return Vb.length ? Vb : void 0
        }
        return Dr(bb, Lb, Qb, Yb) || void 0
      }

      function Dr(bb, Lb, Qb, Yb) {
        if (!AV(bb) || ! function(bb) {
            return bb.remainingNodes ? (bb.remainingNodes--, !0) : (bb.exceeded = !0, !1)
          }(Qb)) return null;
        const Vb = hr(bb, "@type"),
          Hb = function(bb) {
            const Lb = new Set,
              Qb = "string" == typeof bb ? [bb] : fV(bb) ? bb : [],
              Yb = [];
            for (const Vb of Qb) {
              if ("string" != typeof Vb) continue;
              const bb = Vb.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= bb.length && Kr.test(bb) && !Lb.has(bb) && (Lb.add(bb), Yb.push(bb), 20 === Yb.length)) break
            }
            return Yb
          }(Vb),
          Sb = Hb.filter((bb => !!cr(bb) && (!Yb || !Yb.length || Yb.includes(bb)))),
          rb = {};
        for (const mb of or) {
          const Yb = "@type" === mb ? Hb.length ? "string" == typeof Vb ? Hb[0] : Hb : void 0 : "@id" === mb ? ur(hr(bb, mb), Lb) : qr(hr(bb, mb), Qb.maskUrl);
          FV(Yb) || yr(rb, mb, Yb)
        }
        for (const mb of Sb) {
          const Yb = cr(mb);
          for (const Vb of Object.keys(Yb)) {
            const Hb = hr(bb, Vb),
              Sb = Yb[Vb];
            if (!0 === Sb) {
              const bb = qr(Hb, Qb.maskUrl);
              FV(bb) || yr(rb, Vb, bb)
            } else {
              const bb = Wr(Hb, Lb, Qb, Sb);
              FV(bb) || yr(rb, Vb, bb)
            }
          }
        }
        const fb = Wr(hr(bb, "@graph"), Lb, Qb);
        return FV(fb) || yr(rb, "@graph", fb), Object.keys(rb).length ? rb : null
      }

      function Ur(bb, Lb, Qb) {
        if (!AV(bb)) return null;
        const Vb = hr(bb, "@context");
        if ("string" != typeof Vb || !/^https?:\/\/schema\.org\/?$/.test(Vb)) return null;
        const Hb = Dr(bb, Lb, Qb);
        return Hb ? Yb({
          "@context": "https://schema.org"
        }, Hb) : null
      }

      function Zr(bb) {
        var Lb;
        return "SCRIPT" === bb.nodeName && "application/ld+json" === (null === (Lb = bb.getAttribute("type")) || void 0 === Lb ? void 0 : Lb.trim().toLowerCase())
      }

      function nr(bb, Lb, Qb) {
        if ("string" == typeof Lb ? bb.classList.contains(Lb) : Lb && Array.from(bb.classList).some((bb => (Lb.lastIndex = 0, Lb.test(bb))))) return !0;
        try {
          return !!Qb && bb.matches(Qb)
        } catch (bb) {
          return !1
        }
      }

      function vr(bb, Lb, Qb) {
        for (let Yb = bb; Yb;) {
          if (nr(Yb, Lb, Qb)) return !0;
          const bb = Yb.parentNode;
          Yb = Yb.parentElement || (bb && bb.nodeType === bb.DOCUMENT_FRAGMENT_NODE ? bb.host : null)
        }
        return !1
      }

      function Rr(bb) {
        return Zr(bb) ? [bb] : bb.nodeType !== bb.ELEMENT_NODE ? [] : Array.from(bb.querySelectorAll("script")).filter(Zr)
      }

      function dr(bb) {
        return AV(bb) ? bb.network_timing : bb
      }
      const bf = oV("[SessionRecording]"),
        Lf = [1, 2, 3, 4, 5, 6, 7, 12],
        Qf = bb => ({
          rrwebMethod: bb,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Yf() {
        var bb;
        return null == VV || null === (bb = VV.__PosthogExtensions__) || void 0 === bb ? void 0 : bb.rrweb
      }

      function Vf() {
        var bb;
        return null === (bb = Yf()) || void 0 === bb ? void 0 : bb.record
      }

      function Hf(bb) {
        try {
          return JSON.stringify(bb)
        } catch (Lb) {
          if (Lb instanceof RangeError) throw Lb;
          return JSON.stringify(bb, JS())
        }
      }

      function Sf(bb) {
        return mr(function(bb, Lb) {
          void 0 === Lb && (Lb = {});
          var Qb = function() {
              var bb = 4294967295;
              return {
                p(Lb) {
                  for (var Qb = bb, Yb = 0; Lb.length > Yb; ++Yb) Qb = rr[255 & Qb ^ Lb[Yb]] ^ Qb >>> 8;
                  bb = Qb
                },
                d: () => 4294967295 ^ bb
              }
            }(),
            Yb = bb.length;
          Qb.p(bb);
          var Vb, Hb, Sb, rb, fb = (rb = 10 + ((Vb = Lb).filename && Vb.filename.length + 1 || 0), function(bb, Lb, Qb, Yb, Vb, Hb) {
              var Sb = bb.length,
                rb = new MS(Yb + Sb + 5 * (1 + Math.floor(Sb / 7e3)) + 8),
                fb = rb.subarray(Yb, rb.length - 8),
                mb = 0;
              if (!Lb || 8 > Sb)
                for (var Ab = 0; Sb >= Ab; Ab += 65535) {
                  var Fb = Ab + 65535;
                  Sb > Fb ? mb = Vr(fb, mb, bb.subarray(Ab, Fb)) : (fb[Ab] = Hb, mb = Vr(fb, mb, bb.subarray(Ab, Sb)))
                } else {
                  for (var wb = Sr[Lb - 1], Xb = wb >>> 13, Gb = 8191 & wb, Tb = (1 << Qb) - 1, kb = new oS(32768), ib = new oS(Tb + 1), ab = Math.ceil(Qb / 3), lb = 2 * ab, Nb = function(Lb) {
                      return (bb[Lb] ^ bb[Lb + 1] << ab ^ bb[Lb + 2] << lb) & Tb
                    }, sb = new jS(25e3), xb = new oS(288), zb = new oS(32), Pb = 0, gb = 0, Jb = (Ab = 0, 0), eb = 0, Kb = 0; Sb > Ab; ++Ab) {
                    var pb = Nb(Ab),
                      Mb = 32767 & Ab,
                      ob = ib[pb];
                    if (kb[Mb] = ob, ib[pb] = Mb, Ab >= eb) {
                      var jb = Sb - Ab;
                      if ((Pb > 7e3 || Jb > 24576) && jb > 423) {
                        mb = Hr(bb, fb, 0, sb, xb, zb, gb, Jb, Kb, Ab - Kb, mb), Jb = Pb = gb = 0, Kb = Ab;
                        for (var Ib = 0; 286 > Ib; ++Ib) xb[Ib] = 0;
                        for (Ib = 0; 30 > Ib; ++Ib) zb[Ib] = 0
                      }
                      var Eb = 2,
                        Ob = 0,
                        Bb = Gb,
                        hb = Mb - ob & 32767;
                      if (jb > 2 && pb == Nb(Ab - hb))
                        for (var tb = Math.min(Xb, jb) - 1, Cb = Math.min(32767, Ab), qb = Math.min(258, jb); Cb >= hb && --Bb && Mb != ob;) {
                          if (bb[Ab + Eb] == bb[Ab + Eb - hb]) {
                            for (var ub = 0; qb > ub && bb[Ab + ub] == bb[Ab + ub - hb]; ++ub);
                            if (ub > Eb) {
                              if (Eb = ub, Ob = hb, ub > tb) break;
                              var cb = Math.min(hb, ub - 2),
                                yb = 0;
                              for (Ib = 0; cb > Ib; ++Ib) {
                                var Wb = Ab - hb + Ib + 32768 & 32767,
                                  Db = Wb - kb[Wb] + 32768 & 32767;
                                Db > yb && (yb = Db, ob = Wb)
                              }
                            }
                          }
                          hb += (Mb = ob) - (ob = kb[Mb]) + 32768 & 32767
                        }
                      if (Ob) {
                        sb[Jb++] = 268435456 | tS[Eb] << 18 | CS[Ob];
                        var Ub = 31 & tS[Eb],
                          Zb = 31 & CS[Ob];
                        gb += IS[Ub] + ES[Zb], ++xb[257 + Ub], ++zb[Zb], eb = Ab + Eb, ++Pb
                      } else sb[Jb++] = bb[Ab], ++xb[bb[Ab]]
                    }
                  }
                  mb = Hr(bb, fb, Hb, sb, xb, zb, gb, Jb, Kb, Ab - Kb, mb)
                }
              return vS(rb, 0, Yb + nS(mb) + 8)
            }(Hb = bb, null == (Sb = Lb).level ? 6 : Sb.level, null == Sb.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Hb.length)))) : 12 + Sb.mem, rb, 0, !0)),
            mb = fb.length;
          return function(bb, Lb) {
            var Qb = Lb.filename;
            if (bb[0] = 31, bb[1] = 139, bb[2] = 8, bb[8] = 2 > Lb.level ? 4 : 9 == Lb.level ? 2 : 0, bb[9] = 3, 0 != Lb.mtime && fr(bb, 4, Math.floor(new Date(Lb.mtime || Date.now()) / 1e3)), Qb) {
              bb[3] = 8;
              for (var Yb = 0; Qb.length >= Yb; ++Yb) bb[Yb + 10] = Qb.charCodeAt(Yb)
            }
          }(fb, Lb), fr(fb, mb - 8, Qb.d()), fr(fb, mb - 4, Yb), fb
        }(function(bb) {
          var Lb = bb.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(bb);
          for (var Qb = new MS(bb.length + (bb.length >>> 1)), Yb = 0, Vb = function(bb) {
              Qb[Yb++] = bb
            }, Hb = 0; Lb > Hb; ++Hb) {
            if (Yb + 5 > Qb.length) {
              var Sb = new MS(Yb + 8 + (Lb - Hb << 1));
              Sb.set(Qb), Qb = Sb
            }
            var rb = bb.charCodeAt(Hb);
            128 > rb ? Vb(rb) : 2048 > rb ? (Vb(192 | rb >>> 6), Vb(128 | 63 & rb)) : rb > 55295 && 57344 > rb ? (Vb(240 | (rb = 65536 + (1047552 & rb) | 1023 & bb.charCodeAt(++Hb)) >>> 18), Vb(128 | rb >>> 12 & 63), Vb(128 | rb >>> 6 & 63), Vb(128 | 63 & rb)) : (Vb(224 | rb >>> 12), Vb(128 | rb >>> 6 & 63), Vb(128 | 63 & rb))
          }
          return vS(Qb, 0, Yb)
        }(Hf(bb))), !0)
      }

      function rf(bb) {
        return ff.apply(this, arguments)
      }

      function ff() {
        return ff = Hb((function*(bb) {
          const Lb = yield function(bb) {
            return JV.apply(this, arguments)
          }(Hf(bb), Xr.DEBUG, {
            rethrow: !0
          });
          return mr(new Uint8Array(yield Lb.arrayBuffer()), !0)
        })), ff.apply(this, arguments)
      }
      let mf, Af;
      const Ff = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let wf = !1;

      function Xf(bb) {
        var Lb;
        return fV(bb) && 0 === bb.length ? (mf = null !== (Lb = mf) && void 0 !== Lb ? Lb : Sf([]), mf) : Sf(bb)
      }

      function Gf(bb) {
        return Tf.apply(this, arguments)
      }

      function Tf() {
        return (Tf = Hb((function*(bb) {
          var Lb;
          return fV(bb) && 0 === bb.length ? mf || (Af = null !== (Lb = Af) && void 0 !== Lb ? Lb : rf([]).then((bb => (mf = bb, bb))).catch((bb => {
            throw mf = void 0, Af = void 0, bb
          })), Af) : rf(bb)
        }))).apply(this, arguments)
      }

      function kf(bb) {
        return Ff && !wf && function(bb) {
          return 2 === bb.type || 3 === bb.type && (0 === bb.data.source || 8 === bb.data.source)
        }(bb)
      }

      function af(bb) {
        return {
          event: bb,
          size: KS(bb)
        }
      }

      function lf(bb, Lb) {
        return Yb(Yb({}, bb), {}, {
          data: Lb,
          cv: "2024-10"
        })
      }

      function Nf(bb, Lb) {
        return Yb(Yb({}, bb), {}, {
          cv: "2024-10",
          data: Yb(Yb({}, bb.data), Lb)
        })
      }

      function sf(bb) {
        try {
          if (2 === bb.type) return af(lf(bb, Sf(bb.data)));
          if (3 === bb.type && 0 === bb.data.source) return af(Nf(bb, {
            texts: Xf(bb.data.texts),
            attributes: Xf(bb.data.attributes),
            removes: Xf(bb.data.removes),
            adds: Xf(bb.data.adds)
          }));
          if (3 === bb.type && 8 === bb.data.source) return af(Nf(bb, {
            adds: bb.data.adds ? Sf(bb.data.adds) : void 0,
            removes: bb.data.removes ? Sf(bb.data.removes) : void 0
          }))
        } catch (bb) {
          bf.warn("could not compress event - will use uncompressed event", bb)
        }
        return {
          event: bb,
          size: eS(bb)
        }
      }

      function xf() {
        return (xf = Hb((function*(bb) {
          try {
            if (2 === bb.type) return af(lf(bb, yield rf(bb.data)));
            if (3 === bb.type && 0 === bb.data.source) {
              const [Lb, Qb, Yb, Vb] = yield Promise.all([Gf(bb.data.texts), Gf(bb.data.attributes), Gf(bb.data.removes), Gf(bb.data.adds)]);
              return af(Nf(bb, {
                texts: Lb,
                attributes: Qb,
                removes: Yb,
                adds: Vb
              }))
            }
            if (3 === bb.type && 8 === bb.data.source) {
              const [Lb, Qb] = yield Promise.all([bb.data.adds ? rf(bb.data.adds) : void 0, bb.data.removes ? rf(bb.data.removes) : void 0]);
              return af(Nf(bb, {
                adds: Lb,
                removes: Qb
              }))
            }
          } catch (Lb) {
            return (bb => {
              if (!bb || "object" != typeof bb) return !1;
              const Lb = "name" in bb ? String(bb.name) : "";
              return (bb => !(!bb || "object" != typeof bb) && "NotReadableError" === ("name" in bb ? String(bb.name) : ""))(bb) || Lb === sV
            })(Lb) && (wf = !0), bf.warn("could not compress event asynchronously - trying synchronous compression", Lb), sf(bb)
          }
          return {
            event: bb,
            size: eS(bb)
          }
        }))).apply(this, arguments)
      }

      function zf(bb, Lb) {
        return 5 === bb.type && bb.data.tag === Lb
      }

      function Pf(bb) {
        return zf(bb, "sessionIdle")
      }

      function gf(bb) {
        return zf(bb, "$session_ending")
      }

      function Jf(bb) {
        return zf(bb, "$session_starting")
      }
      var ef = class {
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
          return zr(this._instance.get_property(CH), this.sessionId)
        }
        get zt() {
          var bb;
          const Lb = null === (bb = this.ne) || void 0 === bb ? void 0 : bb.sampleRate;
          return TV(Lb) ? Lb : null
        }
        get ie() {
          var bb, Lb;
          return null !== (bb = null === (Lb = this.re) || void 0 === Lb ? void 0 : Lb.getMinimumDuration(this.sessionId)) && void 0 !== bb ? bb : null
        }
        constructor(bb, Lb) {
          this._instance = bb, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (bb, Lb, Qb) => {
            var Yb, Vb, Hb, Sb;
            if (!Qb) return;
            if (bb === this.Xt && Lb === this.je) return;
            const rb = !Qb.noSessionId && (Qb.activityTimeout || Qb.sessionPastMaximumLength),
              fb = this.Xt,
              mb = this.je;
            var Ab;
            if (rb && this.Vt("$session_ending", {
                currentSessionId: fb,
                currentWindowId: mb,
                nextSessionId: bb,
                nextWindowId: Lb,
                changeReason: Qb,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Ab = this.Be) || void 0 === Ab ? void 0 : Ab.currentTrackedSize(fb)
              }), null === (Yb = this._instance.persistence) || void 0 === Yb || Yb.unregister("$debug_first_full_snapshot_timestamp"), null === (Vb = Yf()) || void 0 === Vb || null === (Hb = Vb.resetMaxDepthState) || void 0 === Hb || Hb.call(Vb), this.Vt("$session_id_change", {
                sessionId: bb,
                windowId: Lb,
                changeReason: Qb
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === bb && this.je === Lb)) {
              const Lb = this.Xt !== bb && !1 !== this.de;
              this.de = "unknown", this.He(Lb)
            }
            rb && this.Vt("$session_starting", {
              previousSessionId: fb,
              previousWindowId: mb,
              nextSessionId: bb,
              nextWindowId: Lb,
              changeReason: Qb,
              lastActivityTimestamp: this.le
            }), null === (Sb = this.re) || void 0 === Sb || Sb.makeSamplingDecisions(bb)
          }, this.Ue = !1, this.We = () => {
            var bb;
            return (null === (bb = this._instance.persistence) || void 0 === bb ? void 0 : bb.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var bb, Lb;
            if (0 === this.Rt.data.length) return null;
            const Qb = null === (bb = this.Rt.data[0]) || void 0 === bb ? void 0 : bb.timestamp,
              Yb = null === (Lb = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Lb ? void 0 : Lb.timestamp;
            return TV(Qb) && TV(Yb) ? Yb - Qb : null
          }, this.Ge = () => {
            var bb, Lb;
            const Qb = this.ie;
            if (!TV(Qb)) return !1;
            if (null === (bb = null === (Lb = this._instance.config.session_recording) || void 0 === Lb ? void 0 : Lb.strictMinimumDuration) || void 0 === bb || !bb) {
              const bb = this.Qe;
              return TV(bb) && bb >= 0 && Qb > bb
            }
            if (this.We()) return !1;
            const Yb = this.Ve();
            return !!XV(Yb) || Qb > Yb || (null === (Vb = this._instance.persistence) || void 0 === Vb || Vb.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Vb
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == LV ? void 0 : LV.visibilityState) && ("visible" === LV.visibilityState && (this.Je = !0), this.Vt("window " + LV.visibilityState, {}))
          }, this.Je = null == Lb || Lb;
          const {
            sessionId: Qb,
            windowId: Yb,
            sessionStartTimestamp: Vb
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Qb, this.je = Yb, this._sessionStartTimestamp = Vb, this.et = new sS(this._instance), this.Y = new NS(this._instance), this.tt = new xS(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || bf.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Gr(this._instance)
        }
        setDocumentWasEverVisible(bb) {
          bb && (this.Je = !0)
        }
        get ln() {
          var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb;
          const mb = null === (bb = this.ne) || void 0 === bb ? void 0 : bb.masking,
            Ab = {
              maskAllInputs: null === (Lb = this._instance.config.session_recording) || void 0 === Lb ? void 0 : Lb.maskAllInputs,
              maskTextSelector: null === (Qb = this._instance.config.session_recording) || void 0 === Qb ? void 0 : Qb.maskTextSelector,
              blockSelector: null === (Yb = this._instance.config.session_recording) || void 0 === Yb ? void 0 : Yb.blockSelector,
              maskAllElementAttributes: null === (Vb = this._instance.config.session_recording) || void 0 === Vb ? void 0 : Vb.maskAllElementAttributes
            },
            Fb = null !== (Hb = null == Ab ? void 0 : Ab.maskAllInputs) && void 0 !== Hb ? Hb : null == mb ? void 0 : mb.maskAllInputs,
            wb = null !== (Sb = null == Ab ? void 0 : Ab.maskTextSelector) && void 0 !== Sb ? Sb : null == mb ? void 0 : mb.maskTextSelector,
            Xb = null !== (rb = null == Ab ? void 0 : Ab.blockSelector) && void 0 !== rb ? rb : null == mb ? void 0 : mb.blockSelector,
            Gb = null !== (fb = null == Ab ? void 0 : Ab.maskAllElementAttributes) && void 0 !== fb ? fb : null == mb ? void 0 : mb.maskAllElementAttributes;
          return FV(Fb) && FV(wb) && FV(Xb) && FV(Gb) ? void 0 : {
            maskAllInputs: null == Fb || Fb,
            maskTextSelector: wb,
            blockSelector: Xb,
            maskAllElementAttributes: Gb
          }
        }
        un() {
          var bb;
          if (this.xe) return;
          const Lb = null === (bb = this.ne) || void 0 === bb ? void 0 : bb.masking;
          if (GV(Lb)) return;
          const Qb = this._instance.config.session_recording,
            Yb = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((bb => {
              const Yb = null == Qb ? void 0 : Qb[bb],
                Vb = Lb[bb];
              return !FV(Yb) && Yb !== Vb
            }));
          0 !== Yb.length && (this.xe = !0, bf.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Yb.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Qb ? void 0 : Qb.maskAllInputs,
              maskTextSelector: null == Qb ? void 0 : Qb.maskTextSelector,
              blockSelector: null == Qb ? void 0 : Qb.blockSelector,
              maskAllElementAttributes: null == Qb ? void 0 : Qb.maskAllElementAttributes
            },
            project: Lb
          }))
        }
        get cn() {
          var bb;
          return aV(null === (bb = this._instance.config.session_recording.canvasCapture) || void 0 === bb ? void 0 : bb.resolutionScale, .1, 1, oV("canvas recording resolution scale"), 1)
        }
        get dn() {
          var bb, Lb, Qb, Yb, Vb, Hb, Sb;
          const rb = this._instance.config.session_recording.captureCanvas,
            fb = null === (bb = this.ne) || void 0 === bb ? void 0 : bb.canvasRecording,
            mb = null !== (Lb = null !== (Qb = null == rb ? void 0 : rb.recordCanvas) && void 0 !== Qb ? Qb : null == fb ? void 0 : fb.enabled) && void 0 !== Lb && Lb,
            Ab = null !== (Yb = null !== (Vb = null == rb ? void 0 : rb.canvasFps) && void 0 !== Vb ? Vb : null == fb ? void 0 : fb.fps) && void 0 !== Yb ? Yb : 4;
          let Fb = null !== (Hb = null !== (Sb = null == rb ? void 0 : rb.canvasQuality) && void 0 !== Sb ? Sb : null == fb ? void 0 : fb.quality) && void 0 !== Hb ? Hb : .4;
          if ("string" == typeof Fb) {
            const bb = parseFloat(Fb);
            Fb = isNaN(bb) ? .4 : bb
          }
          return {
            enabled: mb,
            fps: aV(Ab, 0, 12, oV("canvas recording fps"), 4),
            quality: aV(Fb, 0, 1, oV("canvas recording quality"), .4)
          }
        }
        get hn() {
          var bb;
          const Lb = !!(null === (bb = this.ne) || void 0 === bb ? void 0 : bb.consoleLogRecordingEnabled),
            Qb = this._instance.config.enable_recording_console_log;
          return null != Qb ? Qb : Lb
        }
        get AF() {
          var bb, Lb, Qb;
          const Yb = null === (bb = this.ne) || void 0 === bb ? void 0 : bb.networkPayloadCapture,
            Vb = {
              recordHeaders: null === (Lb = this._instance.config.session_recording) || void 0 === Lb ? void 0 : Lb.recordHeaders,
              recordBody: null === (Qb = this._instance.config.session_recording) || void 0 === Qb ? void 0 : Qb.recordBody
            },
            Hb = (null == Vb ? void 0 : Vb.recordHeaders) || (null == Yb ? void 0 : Yb.recordHeaders),
            Sb = (null == Vb ? void 0 : Vb.recordBody) || (null == Yb ? void 0 : Yb.recordBody),
            rb = dr(this._instance.config.capture_performance),
            fb = dr(null == Yb ? void 0 : Yb.capturePerformance),
            mb = !!(kV(rb) ? rb : fb);
          return Hb || Sb || mb ? {
            recordHeaders: Hb,
            recordBody: Sb,
            recordPerformance: mb
          } : void 0
        }
        vn() {
          var bb, Lb;
          const Qb = [],
            Vb = null === (bb = VV.__PosthogExtensions__) || void 0 === bb || null === (bb = bb.rrwebPlugins) || void 0 === bb ? void 0 : bb.getRecordConsolePlugin;
          Vb && this.hn && Qb.push(Vb());
          const Hb = null === (Lb = VV.__PosthogExtensions__) || void 0 === Lb || null === (Lb = Lb.rrwebPlugins) || void 0 === Lb ? void 0 : Lb.getRecordNetworkPlugin;
          if (this.AF && mV(Hb))
            if (!EV.includes(QV.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const bb = mV(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Qb.push(Hb(Yb(Yb({}, ((bb, Lb, Qb) => {
                const Vb = {
                    payloadSizeLimitBytes: dV.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...dV.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Lb.payloadHostDenyList || [], ...dV.payloadHostDenyList]
                  },
                  Hb = !1 !== bb.session_recording.recordHeaders && Lb.recordHeaders,
                  Sb = !1 !== bb.session_recording.recordBody && Lb.recordBody,
                  rb = !1 !== bb.capture_performance && Lb.recordPerformance,
                  fb = (bb => {
                    const Lb = RV(bb);
                    return bb => ((null == bb ? void 0 : bb.requestBody) && (bb.requestBody = HH(bb.requestBody, bb.requestHeaders, Lb, "Request")), (null == bb ? void 0 : bb.responseBody) && (bb.responseBody = HH(bb.responseBody, bb.responseHeaders, Lb, "Response")), bb)
                  })(Vb),
                  mb = Lb => {
                    return fb(((bb, Lb, Qb) => {
                      var Yb;
                      if (null == Qb ? void 0 : Qb(bb.name)) return;
                      const Vb = OV(bb.name);
                      let Hb = 0 === Lb.indexOf("http") ? null === (Yb = OV(Lb)) || void 0 === Yb ? void 0 : Yb.pathname : Lb;
                      "/" === Hb && (Hb = "");
                      const Sb = null == Vb ? void 0 : Vb.pathname.replace(Hb || "", "");
                      return Vb && Sb && VH.some((bb => 0 === Sb.indexOf(bb))) ? void 0 : bb
                    })((YH((Yb = Lb).requestHeaders), YH(Yb.responseHeaders), Yb), bb.api_host, Qb));
                    var Yb
                  },
                  Ab = mV(bb.session_recording.maskNetworkRequestFn);
                return Ab && mV(bb.session_recording.maskCapturedNetworkRequestFn) ? MV.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Ab && (bb.session_recording.maskCapturedNetworkRequestFn = Lb => {
                  const Qb = bb.session_recording.maskNetworkRequestFn({
                    url: Lb.name
                  });
                  return !Qb && Lb.isInitial ? Qb : Yb(Yb({}, Lb), {}, {
                    name: null == Qb ? void 0 : Qb.url
                  })
                }), Vb.maskRequestFn = mV(bb.session_recording.maskCapturedNetworkRequestFn) ? Lb => {
                  var Qb, Yb;
                  const Vb = mb(Lb);
                  if (!Vb) return;
                  const Hb = Vb.isInitial ? {
                      name: "",
                      entryType: Vb.entryType,
                      startTime: Vb.startTime,
                      duration: Vb.duration,
                      endTime: Vb.endTime,
                      timeOrigin: Vb.timeOrigin,
                      timestamp: Vb.timestamp,
                      isInitial: !0
                    } : void 0,
                    Sb = null === (Qb = (Yb = bb.session_recording).maskCapturedNetworkRequestFn) || void 0 === Qb ? void 0 : Qb.call(Yb, Vb);
                  return GV(Sb) && Hb ? (rH.add(Hb), Hb) : null != Sb ? Sb : void 0
                } : bb => function(bb) {
                  if (!FV(bb)) return bb.requestBody = SH(bb.requestBody, "Request"), bb.responseBody = SH(bb.responseBody, "Response"), bb
                }(mb(bb)), Yb(Yb(Yb({}, dV), Vb), {}, {
                  recordHeaders: Hb,
                  recordBody: Sb,
                  recordPerformance: rb,
                  recordInitialRequests: rb,
                  streamNetworkBody: !0 === bb.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.AF, bb)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else bf.info("NetworkCapture not started because we are on localhost.");
          return Qb
        }
        pn(bb) {
          return this._instance.config.disable_capture_url_hashes ? NV(bb) : bb
        }
        mn(bb) {
          const Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? NV(bb) : this.pn(bb),
            Qb = this._instance.config.mask_personal_data_properties ? [...Jr, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(bb, Lb) {
            if (!bb || !Lb || !Lb.length) return bb;
            const Qb = bb.split("#"),
              Yb = Qb[1],
              Vb = (Qb[0] || "").split("?"),
              Hb = Vb[1],
              Sb = Vb[0],
              rb = (Hb || "").split("&"),
              fb = [];
            for (let Ab = 0; rb.length > Ab; Ab++) {
              const bb = rb[Ab].split("=");
              fV(bb) && (Lb.includes(bb[0]) ? fb.push(bb[0] + "=<masked>") : fb.push(rb[Ab]))
            }
            let mb = Sb;
            return null != Hb && (mb += "?" + fb.join("&")), null != Yb && (mb += "#" + Yb), mb
          }(Lb, Qb))
        }
        gn(bb) {
          const Lb = this._instance.config.session_recording;
          if (Lb.maskCapturedNetworkRequestFn) {
            var Qb;
            const Yb = Lb.maskCapturedNetworkRequestFn({
              name: bb
            });
            return null !== (Qb = null == Yb ? void 0 : Yb.name) && void 0 !== Qb ? Qb : null == Yb ? void 0 : Yb.url
          }
          if (Lb.maskNetworkRequestFn) {
            const Qb = Lb.maskNetworkRequestFn({
              url: bb
            });
            return null == Qb ? void 0 : Qb.url
          }
          return bb
        }
        yn(bb) {
          try {
            return bb.rrwebMethod(), !0
          } catch (Lb) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: bb.enqueuedAt || Date.now(),
              attempt: bb.attempt + 1,
              rrwebMethod: bb.rrwebMethod
            }) : bf.warn("could not emit queued rrweb event.", Lb, bb), !1
          }
        }
        Vt(bb, Lb) {
          return this.yn(Qf((() => Vf().addCustomEvent(bb, Lb))))
        }
        bn() {
          var bb;
          return this.ae && !0 === (null === (bb = this._instance.config.session_recording) || void 0 === bb ? void 0 : bb.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(bb) {
          if (!this.bn()) return !1;
          try {
            const Lb = Vf();
            return !!Lb && (Lb.addCustomEvent("$json_ld", bb), this.bn())
          } catch (bb) {
            return !1
          }
        }
        kn() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Lb;
            return null === (Lb = this._n) || void 0 === Lb ? void 0 : Lb.scan(bb)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !dY) return;
            const bb = new URL(dY.location.href),
              Lb = this.mn(bb.origin + bb.pathname + bb.search);
            this.xn !== Lb && (this.xn = Lb, this.Vt("$url_changed", {
              href: Lb
            }))
          } catch (bb) {}
        }
        Cn() {
          if (this.ce.length) {
            const bb = [...this.ce];
            this.ce = [], bb.forEach((bb => {
              Date.now() - bb.enqueuedAt > 2e3 || this.yn(bb)
            }))
          }
        }
        jt() {
          return this.yn(Qf((() => Vf().takeFullSnapshot())))
        }
        get In() {
          var bb, Lb, Qb;
          if ((null === (bb = this.re) || void 0 === bb ? void 0 : bb.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Yb;
            const bb = null === (Yb = this._instance.config.session_recording) || void 0 === Yb ? void 0 : Yb.trigger_pending_buffer_interval_millis;
            return TV(bb) && Number.isFinite(bb) && bb >= 1e3 && 36e5 >= bb ? bb : 6e4
          }
          return null !== (Lb = null === (Qb = this._instance.config.session_recording) || void 0 === Qb ? void 0 : Qb.full_snapshot_interval_millis) && void 0 !== Lb ? Lb : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const bb = this.In;
          bb && (this.Tn = setInterval((() => {
            this.jt()
          }), bb))
        }
        Bt(bb) {
          "event" === bb && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var bb;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (bb = this._n) || void 0 === bb || bb.scan(), clearInterval(this.Tn), bf.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var bb;
          this.Y.urlBlocked && (null === (bb = this._n) || void 0 === bb || bb.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), bf.info("recording resumed"))
        }
        $n(bb, Lb) {
          var Qb;
          if ("event" === bb && this.Rn(), !this.ue && (null === (Qb = this.re) || void 0 === Qb ? void 0 : Qb.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Yb, Vb;
              const Qb = "url" === bb ? qH : uH;
              null === (Yb = this._instance.persistence) || void 0 === Yb || Yb.register({
                [Qb]: this.sessionId
              }), null === (Vb = this.re) || void 0 === Vb || Vb.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(bb + "_trigger_matched", {
                ["url" === bb ? "matchedUrl" : "matchedEvent"]: Lb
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
          const bb = this._instance.get_property("$session_recording_remote_config");
          if (!bb) return;
          let Lb;
          try {
            Lb = AV(bb) ? bb : JSON.parse(bb)
          } catch (bb) {
            return void bf.warn("persisted remote config for session recording is invalid and will be ignored", bb)
          }
          if (!this.isStarted && !this.Ue) {
            var Qb;
            const Yb = null !== (Qb = Lb.cache_timestamp) && void 0 !== Qb ? Qb : Date.now();
            if (Date.now() - Yb > 36e5) return void bf.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Yb,
              persistedConfig: bb
            })
          }
          return Lb
        }
        On(bb, Lb, Qb) {
          this._instance.get_property(bb) && (Lb(), Qb())
        }
        start(bb) {
          var Lb, Qb;
          const Yb = this.ne;
          if (!Yb) return void bf.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const bb = !1 !== this.de && !this.we;
            this.Ke(bb ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = bb, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Vb,
            windowId: Hb,
            sessionStartTimestamp: Sb
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Vb, this.je = Hb, this._sessionStartTimestamp = Sb, this.Ln(), null === (Lb = this._instance.persistence) || void 0 === Lb || Lb.unregister("$debug_first_full_snapshot_timestamp"), (null == Yb ? void 0 : Yb.endpoint) && (this.oe = null == Yb ? void 0 : Yb.endpoint), this.re = 2 === (null == Yb ? void 0 : Yb.version) && (null == Yb ? void 0 : Yb.triggerGroups) && Yb.triggerGroups.length > 0 ? new gr(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Pr(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Yb), null === (Qb = this.Wt) || void 0 === Qb || Qb.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((bb, Lb) => this.$n(bb, Lb))), this.On(OH, (() => {
            this.overrideSampling()
          }), (() => {
            var bb;
            return null === (bb = this._instance.persistence) || void 0 === bb ? void 0 : bb.unregister(OH)
          })), this.On(BH, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var bb;
            return null === (bb = this._instance.persistence) || void 0 === bb ? void 0 : bb.unregister(BH)
          })), this.On(tH, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var bb;
            return null === (bb = this._instance.persistence) || void 0 === bb ? void 0 : bb.unregister(tH)
          })), this.On(hH, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var bb;
            return null === (bb = this._instance.persistence) || void 0 === bb ? void 0 : bb.unregister(hH)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (IV(dY, "beforeunload", this.Ze), IV(dY, "pagehide", this.en), IV(dY, "offline", this.nn), IV(dY, "online", this.rn), IV(LV, "visibilitychange", this.sn), !this.De && mV(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && mV(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((bb, Lb, Qb) => {
              var Yb;
              null === (Yb = this.Ne) || void 0 === Yb || Yb.call(this), this.Ne = void 0, this.qe(bb, Lb, Qb)
            }))
          })) : mV(this.Yt.on) || bf.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), GV(this.Le) && (this.Le = this._instance.on("eventCaptured", (bb => {
            try {
              if ("$pageview" === bb.event) {
                const Lb = (null == bb ? void 0 : bb.properties.$current_url) ? this.mn(bb.properties.$current_url) : "";
                if (!Lb) return;
                this.Vt("$pageview", {
                  href: Lb
                })
              }
            } catch (bb) {
              bf.error("Could not add $pageview to rrweb session", bb)
            }
          }))), "active" === this.status && this.qt(bb || "recording_initialized"))
        }
        Fn() {
          var bb, Lb, Qb, Yb, Vb, Hb;
          null == dY || dY.removeEventListener("beforeunload", this.Ze), null == dY || dY.removeEventListener("pagehide", this.en), null == dY || dY.removeEventListener("offline", this.nn), null == dY || dY.removeEventListener("online", this.rn), null == LV || LV.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (bb = this.Le) || void 0 === bb || bb.call(this), this.Le = void 0, null === (Lb = this.Wt) || void 0 === Lb || Lb.call(this), this.Wt = void 0, null === (Qb = this.De) || void 0 === Qb || Qb.call(this), this.De = void 0, null === (Yb = this.Fe) || void 0 === Yb || Yb.call(this), this.Fe = void 0, null === (Vb = this.Ne) || void 0 === Vb || Vb.call(this), this.Ne = void 0, null === (Hb = this.re) || void 0 === Hb || Hb.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var bb, Lb;
          null === (bb = this.Bn) || void 0 === bb || bb.stop(), this.ce = [], null === (Lb = this._n) || void 0 === Lb || Lb.stop(), this._n = void 0, this.ae = !1;
          try {
            var Qb;
            null === (Qb = this.se) || void 0 === Qb || Qb.call(this)
          } catch (bb) {
            bf.warn("could not stop rrweb", bb)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const bb = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            bb === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), bf.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), bf.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), bf.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(bb) {
          this.Ue = !0, this.le = Date.now();
          try {
            var Lb, Qb;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Lb = Yf()) || void 0 === Lb || null === (Qb = Lb.resetSnapshotCostState) || void 0 === Qb || Qb.call(Lb), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(bb ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(bb) {
          let {
            preserveLogDedup: Lb = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !FV(bb), this.Hn = bb, FV(bb)) return void(Lb || (this.Vn = void 0));
          if (this.Ue) return;
          const Qb = `${this.sessionId}:${bb}`;
          Qb !== this.Vn && (this.Vn = Qb, bf.info(`holding buffer: ${bb}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: bb = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, bb && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), bf.info("discarded")
        }
        Qn(bb, Lb, Qb, Yb, Vb) {
          if (-1 === Qb) return this.me += 1, void bf.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Hb = {
            $snapshot_bytes: Qb,
            $snapshot_data: Lb,
            $session_id: Yb,
            $window_id: Vb
          };
          "disabled" !== this.status ? (this.Zn(bb, Yb), this.Jn(Hb)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (bb) {
            this.Se || (this.Se = !0, bf.error("could not track full snapshot cost", bb))
          }
        }
        Xn() {
          var bb, Lb;
          const Qb = null === (bb = Yf()) || void 0 === bb || null === (Lb = bb.getLastSnapshotCost) || void 0 === Lb ? void 0 : Lb.call(bb);
          Qb && Qb !== this.Wn && (this.Wn = Qb, 500 > Qb.durationMs || bf.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Qb.durationMs),
            stylesheetMs: Math.round(Qb.stylesheetMs),
            nodeCount: Qb.nodeCount,
            cssRuleCount: Qb.cssRuleCount,
            nonDeferrableCssRuleCount: Qb.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Qb.deferredStylesheetCount
          }))
        }
        Zn(bb, Lb) {
          2 !== bb.type ? 3 === bb.type && (FV(this.Te) || this.Te === Lb || this.Re === Lb || (this.Re = Lb, bf.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Lb
          }), this.jt())) : this.Te = Lb
        }
        Yn(bb) {
          bb.counted && bb.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), bb.counted = !1, this.Ae = this.Ae.filter((Lb => Lb !== bb))
        }
        ti(bb, Lb, Qb) {
          bb.processed || bb.generation !== this.Oe || (bb.processed = !0, this.Qn(bb.event, Lb, Qb, bb.targetSessionId, bb.targetWindowId))
        }
        ei(bb) {
          try {
            let Lb, Qb = bb.event;
            if (bb.compressionEnabled) try {
              ({
                event: Qb,
                size: Lb
              } = sf(bb.event))
            } catch (bb) {
              bf.warn("could not process queued compression event - will use uncompressed event", bb)
            }
            FV(Lb) && (Lb = eS(bb.event));
            try {
              this.ti(bb, Qb, Lb)
            } catch (bb) {
              bf.warn("could not capture queued compression event", bb)
            }
          } finally {
            this.Yn(bb)
          }
        }
        Xe() {
          [...this.Ae].forEach((bb => {
            try {
              this.ei(bb)
            } catch (bb) {
              bf.warn("could not drain queued compression event", bb)
            }
          }))
        }
        ni(bb, Lb, Qb, Yb) {
          var Vb = this;
          const Sb = {
            event: bb,
            compressionEnabled: Lb,
            targetSessionId: Qb,
            targetWindowId: Yb,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Sb), this.$e += 1;
          const rb = (fb = Hb((function*() {
            try {
              if (Sb.processed) return;
              let Qb, Yb;
              try {
                const Vb = Lb ? kf(bb) ? yield function(bb) {
                  return xf.apply(this, arguments)
                }(bb): sf(bb): {
                  event: bb,
                  size: eS(bb)
                };
                Qb = Vb.event, Yb = Vb.size
              } catch (Lb) {
                bf.warn("could not process queued compression event - will use uncompressed event", Lb), Qb = bb, Yb = eS(bb)
              }
              Vb.ti(Sb, Qb, Yb)
            } finally {
              Vb.Yn(Sb)
            }
          })), function() {
            return fb.apply(this, arguments)
          });
          var fb;
          this.jn = this.jn ? this.jn.catch((() => {})).then(rb) : rb()
        }
        onRRwebEmit(bb) {
          var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !bb || !AV(bb)) return;
          if (4 === bb.type) {
            const Lb = this.mn(bb.data.href);
            if (this.xn = Lb, !Lb) return;
            bb.data.href = Lb
          } else this.Sn();
          if (null === (Lb = this.re) || void 0 === Lb || Lb.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((bb, Lb) => this.$n(bb, Lb))), this.Y.urlBlocked && (5 !== (Ab = bb).type || "recording paused" !== Ab.data.tag)) return;
          2 === bb.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Fb = this.Bn) || void 0 === Fb || Fb.reset(), null === (wb = this._instance.persistence) || void 0 === wb || wb.register_once({
            $debug_first_full_snapshot_timestamp: bb.timestamp
          }, void 0));
          const Xb = 2 === bb.type && (null === (Qb = this.re) || void 0 === Qb ? void 0 : Qb.hasPendingTriggers(this.sessionId));
          Xb && this.ii();
          const Gb = this.Bn ? this.Bn.throttleMutations(bb) : bb;
          if (!Gb) return void(!0 === this.de && this.he++);
          const Tb = function(bb) {
              const Lb = bb;
              if (Lb && AV(Lb) && 6 === Lb.type && AV(Lb.data) && "rrweb/console@1" === Lb.data.plugin) {
                Lb.data.payload.payload.length > 10 && (Lb.data.payload.payload = Lb.data.payload.payload.slice(0, 10), Lb.data.payload.payload.push("...[truncated]"));
                const Qb = [];
                for (let bb = 0; Lb.data.payload.payload.length > bb; bb++) Qb.push(Lb.data.payload.payload[bb] && Lb.data.payload.payload[bb].length > 2e3 ? Lb.data.payload.payload[bb].slice(0, 2e3) + "...[truncated]" : Lb.data.payload.payload[bb]);
                return Lb.data.payload.payload = Qb, bb
              }
              return bb
            }(Gb),
            kb = function(bb) {
              return gf(bb) ? bb.data.payload : null
            }(Tb),
            ib = function(bb) {
              return Jf(bb) ? bb.data.payload : null
            }(Tb),
            ab = function(bb) {
              return Pf(bb) ? bb.data.payload : null
            }(Tb);
          kb || ib ? (null == kb ? void 0 : kb.lastActivityTimestamp) && (Tb.timestamp = kb.lastActivityTimestamp) : (null == ab ? void 0 : ab.sessionId) || this.ri(Tb);
          const lb = null !== (Yb = null !== (Vb = null !== (Hb = null == kb ? void 0 : kb.currentSessionId) && void 0 !== Hb ? Hb : null == ib ? void 0 : ib.nextSessionId) && void 0 !== Vb ? Vb : null == ab ? void 0 : ab.sessionId) && void 0 !== Yb ? Yb : this.Xt,
            Nb = null !== (Sb = null !== (rb = null !== (fb = null == kb ? void 0 : kb.currentWindowId) && void 0 !== fb ? fb : null == ib ? void 0 : ib.nextWindowId) && void 0 !== rb ? rb : null == ab ? void 0 : ab.windowId) && void 0 !== Sb ? Sb : this.je;
          if (!0 === this.de && ! function(bb) {
              return Pf(bb) || gf(bb) || Jf(bb)
            }(Tb)) return void(function(bb) {
            return 2 === bb.type || 4 === bb.type || 3 === bb.type && 9 !== bb.data.source
          }(Tb) && this.he++);
          2 === Tb.type && (this.he = 0), ab && (Tb.timestamp = ab.lastActivityTimestamp + ab.threshold);
          const sb = this.ae;
          this.ae = !0, Xb ? this.kn(!0) : sb || this.kn();
          const xb = null === (mb = this._instance.config.session_recording.compress_events) || void 0 === mb || mb;
          if (5 === Tb.type && "$json_ld" === Tb.data.tag) {
            let Lb;
            try {
              Lb = dY ? this.mn(dY.location.href) : void 0
            } catch (bb) {}
            Tb.data.href = Lb
          }
          if (this.$e > 0 || xb && kf(Tb)) return void this.ni(Tb, xb, lb, Nb);
          const {
            event: zb,
            size: Pb
          } = xb ? sf(Tb) : {
            event: Tb,
            size: eS(Tb)
          };
          this.Qn(Tb, zb, Pb, lb, Nb)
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
          }) : YS
        }
        log(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Qb;
          null === (Qb = this._instance.sessionRecording) || void 0 === Qb || Qb.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Lb,
                trace: [],
                payload: [JSON.stringify(bb)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var bb;
          null === (bb = this._instance.persistence) || void 0 === bb || bb.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(bb) {
          this.$n(bb), this.Rn()
        }
        oi() {
          try {
            var bb;
            const Lb = null == dY || null === (bb = dY.location) || void 0 === bb ? void 0 : bb.href;
            if (!Lb) return;
            const Qb = this.mn(Lb);
            if (!Qb) return;
            return new URL(Qb).hostname || void 0
          } catch (bb) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((bb => 5 === (null == bb ? void 0 : bb.type) && !gf(bb) && !Jf(bb)))
        }
        li() {
          var bb, Lb;
          return null !== (bb = null === (Lb = this.re) || void 0 === Lb ? void 0 : Lb.getPendingTriggerConditions(this.sessionId)) && void 0 !== bb ? bb : []
        }
        ui(bb) {
          if ("buffering" !== bb) return FV(this.ci) || this._instance.register_for_session({
            [nH]: []
          }), void(this.ci = void 0);
          const Lb = this.li();
          if (0 === Lb.length) return FV(this.ci) || this._instance.register_for_session({
            [nH]: []
          }), void(this.ci = void 0);
          const Qb = Lb.join(", "),
            Yb = `${this.sessionId}:${Qb}`;
          Yb !== this.ci && (this.ci = Yb, this._instance.register_for_session({
            [nH]: Lb
          }), bf.info(`buffering: ${Qb}`))
        }
        di() {
          var bb;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (bb = this._instance.persistence) || void 0 === bb ? void 0 : bb.hi) && wr.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, wr.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const bb = wr.Dt(this.an);
          wr.Pt(this.an), AV(bb) && fV(bb.data) && 0 !== bb.data.length && fV(bb.sizes) && bb.sizes.length === bb.data.length && TV(bb.size) && bb.sessionId === this.Xt && bb.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = bb))
        }
        Ye() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Lb;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (bb && this.fi(), this.Rt);
          const Qb = this.Rt;
          null === (Lb = this.re) || void 0 === Lb || Lb.ensureSamplingDecision(this.sessionId);
          const Vb = this.Ge(),
            Hb = this.status;
          if (this.ui(Hb), "buffering" === Hb || "paused" === Hb || "disabled" === Hb || Vb) return !bb || "active" !== Hb && "sampled" !== Hb || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Qb) return this.Rt;
          if (Qb.data.length > 0) {
            var Sb;
            const bb = this.oi();
            pS(Qb).forEach((Lb => {
              try {
                var Qb;
                null === (Qb = this.Be) || void 0 === Qb || Qb.trackSize(Lb.sessionId, Lb.size), this.mi(Yb(Yb(Yb(Yb({
                  $snapshot_bytes: Lb.size,
                  $snapshot_data: Lb.data,
                  $session_id: Lb.sessionId,
                  $window_id: Lb.windowId,
                  $lib: Xr.LIB_NAME,
                  $lib_version: Xr.LIB_VERSION,
                  $snapshot_host: bb
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (bb) {
                bf.warn("could not capture snapshot chunk - skipping it", bb)
              }
            })), FV(this.pi) || (wr.Pt(this.an), this.pi = void 0), null === (Sb = this.re) || void 0 === Sb || Sb.onFlushComplete()
          }
          return this.tn()
        }
        Jn(bb) {
          var Lb;
          const Qb = 2 + ((null === (Lb = this.Rt) || void 0 === Lb ? void 0 : Lb.data.length) || 0),
            Yb = bb.$session_id,
            Vb = this.Rt.sessionId !== Yb;
          if (Vb || !0 !== this.de && !this.ge && this.Rt.size + bb.$snapshot_bytes + Qb > 943718.4) {
            const Lb = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Lb) return;
            Vb && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Yb, this.Rt.windowId = bb.$window_id
          }
          this.ge && (this.be || this.Rt.size + bb.$snapshot_bytes + Qb > 943718.4) ? this.be = !0 : (this.Rt.size += bb.$snapshot_bytes, this.Rt.data.push(bb.$snapshot_data), this.Rt.sizes.push(bb.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(bb) {
          this._instance.capture("$snapshot", bb, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var bb, Lb;
          const Qb = null === (bb = this.Rt) || void 0 === bb ? void 0 : bb.data[(null === (Lb = this.Rt) || void 0 === Lb ? void 0 : Lb.data.length) - 1];
          return Qb ? Qb.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let bb = -1;
          for (let Lb = this.Rt.data.length - 1; Lb >= 0; Lb--)
            if (4 === this.Rt.data[Lb].type) {
              bb = Lb;
              break
            } return 0 > bb ? this.tn() : (this.Rt.data = this.Rt.data.slice(bb), this.Rt.sizes = this.Rt.sizes.slice(bb), this.Rt.size = this.Rt.sizes.reduce(((bb, Lb) => bb + Lb), 0), this.Rt)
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
        qt(bb, Lb) {
          this._instance.register_for_session({
            [QS]: bb
          }), bf.info(bb.replace("_", " "), Lb), "session_id_changed" !== bb && this.Vt("$recording_started", Yb({
            reason: bb
          }, Lb))
        }
        gi(bb) {
          var Lb;
          return 3 === bb.type && -1 !== Lf.indexOf(null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.source)
        }
        ri(bb) {
          const Lb = this.gi(bb);
          Lb || !0 === this.de || bb.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: bb.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Qb,
            sessionId: Yb
          } = this.Yt.checkAndGetSessionAndWindowId(!Lb, bb.timestamp);
          let Vb = !1;
          if (Lb && (this.le = bb.timestamp, this.de)) {
            const Lb = "unknown" === this.de;
            this.de = !1, Lb || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: bb.type
            }), Vb = !0)
          }
          const Hb = this.Xt !== Yb,
            Sb = this.je !== Qb;
          if (this.je = Qb, this.Xt = Yb, Hb || Sb) {
            const bb = Hb && !1 !== this.de;
            bb && (this.de = "unknown"), this.He(bb)
          } else if (Lb && this.Rn(), Vb) {
            var rb;
            const bb = ["sampled", "active"].includes(this.status) || (null === (rb = this.re) || void 0 === rb ? void 0 : rb.hasPendingTriggers(this.sessionId));
            this.he > 0 && bb && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var bb;
          null === (bb = this.re) || void 0 === bb || bb.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var bb;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (bb = this.Be) || void 0 === bb ? void 0 : bb.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [bS]: this.yi,
            [LS]: this._e
          }
        }
        get yi() {
          var bb, Lb, Qb;
          return !!this.se && (null === (bb = null === (Lb = Vf()) || void 0 === Lb || null === (Qb = Lb.isRecording) || void 0 === Qb ? void 0 : Qb.call(Lb)) || void 0 === bb || bb)
        }
        Dn() {
          var bb;
          if (this.se) return;
          this._e = !0;
          const Lb = {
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
            Qb = this._instance.config.session_recording;
          for (const [Ab, Fb] of Object.entries(Qb || {}))
            if (Ab in Lb)
              if ("maskInputOptions" === Ab) Lb.maskInputOptions = Yb({
                password: !0
              }, Fb);
              else if ("sampling" === Ab) {
            const bb = null != Fb ? Fb : {},
              Qb = {};
            FV(bb.mousemove) || (Qb.mousemove = bb.mousemove), FV(bb.mouseInteraction) || (Qb.mouseInteraction = bb.mouseInteraction), Lb.sampling = Qb
          } else Lb[Ab] = Fb;
          var Vb, Hb, Sb, rb;
          !0 === (null == Qb ? void 0 : Qb.captureJsonLd) && !0 !== Lb.slimDOMOptions && "all" !== Lb.slimDOMOptions && (Lb.slimDOMOptions = Yb(Yb({}, Lb.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Lb.recordCanvas = !0, Lb.sampling = Yb(Yb({}, Lb.sampling), {}, {
            canvas: this.dn.fps
          }), Lb.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Lb.canvasResolutionScale = this.cn, Lb.canvasMasking = {
            configured: () => {
              var bb;
              return mV(null === (bb = this._instance.config.session_recording) || void 0 === bb || null === (bb = bb.canvasCapture) || void 0 === bb ? void 0 : bb.maskRegionsFn)
            },
            regionsFn: bb => {
              var Lb;
              const Qb = null === (Lb = this._instance.config.session_recording) || void 0 === Lb || null === (Lb = Lb.canvasCapture) || void 0 === Lb ? void 0 : Lb.maskRegionsFn;
              if (mV(Qb)) try {
                var Yb;
                return null !== (Yb = Qb(bb)) && void 0 !== Yb ? Yb : null
              } catch (bb) {
                return this.Ie || (this.Ie = !0, bf.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", bb)), null
              }
            }
          }), this.ln && (Lb.maskAllInputs = null === (Vb = this.ln.maskAllInputs) || void 0 === Vb || Vb, Lb.maskTextSelector = null !== (Hb = this.ln.maskTextSelector) && void 0 !== Hb ? Hb : void 0, Lb.blockSelector = null !== (Sb = this.ln.blockSelector) && void 0 !== Sb ? Sb : void 0, Lb.maskAllElementAttributes = null !== (rb = this.ln.maskAllElementAttributes) && void 0 !== rb && rb), Lb.maskAllElementAttributes && Lb.maskAttributeFn && (Lb.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, bf.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const fb = Vf();
          if (!fb) return void bf.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (bb = this.Bn) && void 0 !== bb ? bb : new Ar(fb, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (bb, Lb) => {
              const Qb = `Too many mutations on node '${bb}'. Rate limiting. This could be due to SVG animations or something similar`;
              bf.info(Qb, {
                node: Lb
              }), this.log("[SessionRecording] " + Qb, "warn")
            },
            onDroppedAttributeMutations: bb => this.fe += bb,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: bb => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += bb
            },
            requestFullSnapshot: () => this.jt()
          });
          const mb = this.vn();
          if (this.se = fb(Yb(Yb({
              emit: bb => {
                this.onRRwebEmit(bb)
              },
              plugins: mb,
              errorHandler: (bb, Lb) => "rrweb" === Lb && (this.Me || (this.Me = !0, bf.error("rrweb internal error - recording will continue but may be incomplete", bb)), !0)
            }, Lb), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void bf.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Qb ? void 0 : Qb.captureJsonLd) && LV && (null == dY ? void 0 : dY.MutationObserver) && !this._n && (this._n = function(bb, Lb, Qb) {
            const Yb = new WeakMap,
              Vb = Qb.getCaptureState || (() => !0);
            let Hb = er;
            const Sb = function(bb, Lb) {
                const Qb = Lb.attributeFilter;
                return Lb.maskAllElementAttributes || Lb.maskAttributeFn || (null == Qb ? void 0 : Qb.length) && !Qb.includes("id") ? Mr : Qb => {
                  const Yb = bb.getElementById(Qb);
                  return !!Yb && "SCRIPT" !== Yb.nodeName && (!Lb.isRecordedElement || Lb.isRecordedElement(Yb)) && !vr(Yb, Lb.blockClass, Lb.blockSelector)
                }
              }(bb, Qb),
              rb = Lb => {
                try {
                  const rb = Vb();
                  if (!Hb || !1 === rb || !Lb.isConnected || Lb.ownerDocument !== bb || function(bb, Lb) {
                      return vr(bb, Lb.blockClass, Lb.blockSelector) || vr(bb, Lb.maskTextClass, Lb.maskTextSelector)
                    }(Lb, Qb)) return;
                  const fb = function(bb) {
                    let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mr,
                      Qb = arguments.length > 2 ? arguments[2] : void 0;
                    if (!bb || bb.length > er) return null;
                    try {
                      const Yb = JSON.parse(bb),
                        Vb = {
                          maskUrl: Qb,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Hb = fV(Yb) ? Yb.map((bb => Ur(bb, Lb, Vb))) : Ur(Yb, Lb, Vb);
                      if (Vb.exceeded || XV(Hb) || fV(Hb) && (!Hb.length || Hb.some(XV))) return null;
                      const Sb = JSON.stringify(Hb);
                      return Sb.length > 2e4 ? null : [Hb, Sb]
                    } catch (bb) {
                      return null
                    }
                  }(Lb.text, Sb, Qb.maskUrl);
                  if (!fb) return void Yb.delete(Lb);
                  const [mb, Ab] = fb;
                  if (XV(rb)) return void Yb.set(Lb, Ab);
                  if (Yb.get(Lb) !== Ab) {
                    if (Ab.length > Hb) return void(Hb = 0);
                    Qb.emit(mb) && (Yb.set(Lb, Ab), Hb -= Ab.length)
                  }
                } catch (bb) {
                  return
                }
              };
            try {
              const Qb = new Lb((bb => {
                try {
                  if (!Hb || !1 === Vb()) return;
                  const Lb = bb => {
                    for (const Lb of Rr(bb)) rb(Lb)
                  };
                  for (const Qb of bb)
                    if ("childList" === Qb.type) Zr(Qb.target) && rb(Qb.target), Qb.addedNodes.forEach(Lb);
                    else if ("characterData" === Qb.type) {
                    const bb = Qb.target.parentNode;
                    bb && Zr(bb) && rb(bb)
                  } else "attributes" === Qb.type && Zr(Qb.target) && rb(Qb.target)
                } catch (bb) {
                  return
                }
              }));
              return Qb.observe(bb, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Hb && !1 !== Vb() && Rr(bb.documentElement).forEach((bb => {
                    Lb && Yb.delete(bb), rb(bb)
                  }))
                },
                stop: () => Qb.disconnect()
              }
            } catch (bb) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(LV, dY.MutationObserver, {
            maskUrl: bb => this.mn(bb),
            attributeFilter: Lb.attributeFilter,
            blockClass: Lb.blockClass,
            blockSelector: Lb.blockSelector,
            isRecordedElement: bb => fb.mirror.getId(bb) > 0,
            maskAllElementAttributes: Lb.maskAllElementAttributes,
            maskAttributeFn: Lb.maskAttributeFn,
            maskTextClass: Lb.maskTextClass,
            maskTextSelector: Lb.maskTextSelector,
            getCaptureState: () => {
              var bb;
              return !0 !== (null === (bb = this._instance.config.session_recording) || void 0 === bb ? void 0 : bb.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: bb => this.wn(bb)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = kV(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Lb,
            activePlugins: mb.map((bb => null == bb ? void 0 : bb.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(bb, Lb) {
          return this.Vt(bb, Lb)
        }
      };
      VV.__PosthogExtensions__ = VV.__PosthogExtensions__ || {}, VV.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: bb => ({
          name: "rrweb/console@1",
          observer: RY,
          options: bb
        }),
        getRecordNetworkPlugin: bb => ({
          name: "rrweb/network@1",
          observer: EH,
          options: bb
        })
      }, VV.__PosthogExtensions__.rrweb = {
        record: EY,
        version: "v2",
        wasMaxDepthReached: () => LQ,
        resetMaxDepthState() {
          LQ = !1, bQ = !1
        },
        getLastSnapshotCost: () => tb,
        getMutationCost: () => Yb({}, yb),
        getDeferredStylesheetStats: () => Yb({}, Wb),
        getDiscardedDurationSamples: () => Mb,
        getObserverInitFailures: () => ZQ.size ? Array.from(ZQ) : void 0,
        resetSnapshotCostState() {
          Eb = 0, Ob = 0, Bb = 0, pb = 0, Mb = 0, hb = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, tb = null, Cb = null, qb = [], ub = 0, cb = 0, yb = {
            slowestBatchMs: 0
          }, Wb = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, VV.__PosthogExtensions__.initSessionRecording = (bb, Lb) => new ef(bb, Lb)
    }()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);