export const id = 70;
export const ids = [70];
export const modules = {
  40957: () => {
    ! function() {
      function rr(Wr) {
        return (rr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
          return typeof rr
        } : function(rr) {
          return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
        })(Wr)
      }

      function Wr(Wr, or, mr) {
        return (or = function(Wr) {
          var or = function(Wr) {
            if ("object" != rr(Wr) || !Wr) return Wr;
            var or = Wr[Symbol.toPrimitive];
            if (void 0 !== or) {
              var mr = or.call(Wr, "string");
              if ("object" != rr(mr)) return mr;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Wr)
          }(Wr);
          return "symbol" == rr(or) ? or : or + ""
        }(or)) in Wr ? Object.defineProperty(Wr, or, {
          value: mr,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Wr[or] = mr, Wr
      }

      function or(rr, Wr) {
        var or = Object.keys(rr);
        if (Object.getOwnPropertySymbols) {
          var mr = Object.getOwnPropertySymbols(rr);
          Wr && (mr = mr.filter((function(Wr) {
            return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
          }))), or.push.apply(or, mr)
        }
        return or
      }

      function mr(rr) {
        for (var mr = 1; arguments.length > mr; mr++) {
          var xr = null != arguments[mr] ? arguments[mr] : {};
          mr % 2 ? or(Object(xr), !0).forEach((function(or) {
            Wr(rr, or, xr[or])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(xr)) : or(Object(xr)).forEach((function(Wr) {
            Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(xr, Wr))
          }))
        }
        return rr
      }

      function xr(rr, Wr, or, mr, xr, Vr, Zr) {
        try {
          var dr = rr[Vr](Zr),
            Rr = dr.value
        } catch (rr) {
          return void or(rr)
        }
        dr.done ? Wr(Rr) : Promise.resolve(Rr).then(mr, xr)
      }

      function Vr(rr) {
        return function() {
          var Wr = this,
            or = arguments;
          return new Promise((function(mr, Vr) {
            var Zr = rr.apply(Wr, or);

            function dr(rr) {
              xr(Zr, mr, Vr, dr, Rr, "next", rr)
            }

            function Rr(rr) {
              xr(Zr, mr, Vr, dr, Rr, "throw", rr)
            }
            dr(void 0)
          }))
        }
      }
      const Zr = ["type"];
      var dr = function(rr) {
          return rr[rr.DomContentLoaded = 0] = "DomContentLoaded", rr[rr.Load = 1] = "Load", rr[rr.FullSnapshot = 2] = "FullSnapshot", rr[rr.IncrementalSnapshot = 3] = "IncrementalSnapshot", rr[rr.Meta = 4] = "Meta", rr[rr.Custom = 5] = "Custom", rr[rr.Plugin = 6] = "Plugin", rr
        }({}),
        Rr = function(rr) {
          return rr[rr.Mutation = 0] = "Mutation", rr[rr.MouseMove = 1] = "MouseMove", rr[rr.MouseInteraction = 2] = "MouseInteraction", rr[rr.Scroll = 3] = "Scroll", rr[rr.ViewportResize = 4] = "ViewportResize", rr[rr.Input = 5] = "Input", rr[rr.TouchMove = 6] = "TouchMove", rr[rr.MediaInteraction = 7] = "MediaInteraction", rr[rr.StyleSheetRule = 8] = "StyleSheetRule", rr[rr.CanvasMutation = 9] = "CanvasMutation", rr[rr.Font = 10] = "Font", rr[rr.Log = 11] = "Log", rr[rr.Drag = 12] = "Drag", rr[rr.StyleDeclaration = 13] = "StyleDeclaration", rr[rr.Selection = 14] = "Selection", rr[rr.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", rr[rr.CustomElement = 16] = "CustomElement", rr
        }({}),
        gr = function(rr) {
          return rr[rr.MouseUp = 0] = "MouseUp", rr[rr.MouseDown = 1] = "MouseDown", rr[rr.Click = 2] = "Click", rr[rr.ContextMenu = 3] = "ContextMenu", rr[rr.DblClick = 4] = "DblClick", rr[rr.Focus = 5] = "Focus", rr[rr.Blur = 6] = "Blur", rr[rr.TouchStart = 7] = "TouchStart", rr[rr.TouchMove_Departed = 8] = "TouchMove_Departed", rr[rr.TouchEnd = 9] = "TouchEnd", rr[rr.TouchCancel = 10] = "TouchCancel", rr
        }({}),
        Xr = function(rr) {
          return rr[rr.Mouse = 0] = "Mouse", rr[rr.Pen = 1] = "Pen", rr[rr.Touch = 2] = "Touch", rr
        }({}),
        nr = function(rr) {
          return rr[rr["2D"] = 0] = "2D", rr[rr.WebGL = 1] = "WebGL", rr[rr.WebGL2 = 2] = "WebGL2", rr
        }({}),
        Sr = function(rr) {
          return rr[rr.Play = 0] = "Play", rr[rr.Pause = 1] = "Pause", rr[rr.Seeked = 2] = "Seeked", rr[rr.VolumeChange = 3] = "VolumeChange", rr[rr.RateChange = 4] = "RateChange", rr
        }({}),
        Er = function(rr) {
          return rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr
        }({});

      function Br(rr, Wr) {
        return -1 !== rr.indexOf(Wr)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Nr = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Nr.source}`, "i"), new RegExp(Nr.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Ur = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        zr = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Dr = {};

      function pr(rr) {
        if (Dr[rr]) return Dr[rr];
        const Wr = function(rr) {
            var Wr, or;
            const mr = null === (Wr = globalThis) || void 0 === Wr || null === (Wr = Wr.Zone) || void 0 === Wr || null === (or = Wr.__symbol__) || void 0 === or ? void 0 : or.call(Wr, rr);
            return mr && globalThis[mr] ? globalThis[mr] : void 0
          }(rr) || globalThis[rr],
          or = Wr.prototype,
          mr = rr in Ur ? Ur[rr] : void 0,
          xr = Boolean(mr && mr.every((rr => {
            var Wr;
            return Boolean(null === (Wr = Object.getOwnPropertyDescriptor(or, rr)) || void 0 === Wr || null === (Wr = Wr.get) || void 0 === Wr ? void 0 : Wr.toString().includes("[native code]"))
          }))),
          Vr = rr in zr ? zr[rr] : void 0,
          Zr = Boolean(Vr && Vr.every((rr => {
            var Wr;
            return "function" == typeof or[rr] && (null === (Wr = or[rr]) || void 0 === Wr ? void 0 : Wr.toString().includes("[native code]"))
          })));
        if (xr && Zr) return Dr[rr] = Wr.prototype, Wr.prototype;
        const dr = document.createElement("iframe");
        dr.style.display = "none";
        let Rr = !1;
        try {
          document.body.appendChild(dr);
          const mr = dr.contentWindow;
          if (!mr) return Wr.prototype;
          const xr = mr[rr].prototype;
          return xr ? (Br(gr = navigator.userAgent, "AppleWebKit") && !Br(gr, "Chrome") && (dr.classList.add("rr-block", "ph-no-capture"), dr.setAttribute("__rrwebUntaintedPrototype", rr), Rr = !0), Dr[rr] = xr) : or
        } catch (rr) {
          return or
        } finally {
          !Rr && dr.parentNode && document.body.removeChild(dr)
        }
        var gr
      }
      var Kr = Object.create(null);

      function Lr(rr, Wr, or) {
        var mr;
        const xr = Kr[rr],
          Vr = xr[or];
        if (Vr) return Vr.call(Wr);
        const Zr = pr(rr),
          dr = null === (mr = Object.getOwnPropertyDescriptor(Zr, or)) || void 0 === mr ? void 0 : mr.get;
        return dr ? (xr[or] = dr, dr.call(Wr)) : Wr[or]
      }
      Kr.Node = Object.create(null), Kr.ShadowRoot = Object.create(null), Kr.MutationObserver = Object.create(null), Kr.Element = Object.create(null);
      var lr, Qr = {};

      function Fr(rr, Wr, or) {
        const mr = `${rr}.${String(or)}`;
        if (Qr[mr]) return Qr[mr].bind(Wr);
        const xr = pr(rr)[or];
        return "function" != typeof xr ? Wr[or] : (Qr[mr] = xr, xr.bind(Wr))
      }

      function ar() {
        return pr("MutationObserver").constructor
      }

      function Cr(rr, Wr, or) {
        try {
          if (!(Wr in rr)) return () => {};
          const mr = rr[Wr],
            xr = {
              next: mr
            },
            Vr = or((function() {
              for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
              return xr.next.apply(this, Wr)
            }));
          return "function" == typeof Vr && (Vr.prototype = Vr.prototype || {}, Object.defineProperties(Vr, {
            __rrweb_original__: {
              enumerable: !1,
              value: mr
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: xr
            }
          })), rr[Wr] = Vr, () => {
            if (rr[Wr] === Vr) return void(rr[Wr] = xr.next);
            const or = rr => {
              var Wr;
              return "function" == typeof rr ? null !== (Wr = rr.__rrweb_layer__) && void 0 !== Wr ? Wr : rr.__posthog_layer__ : void 0
            };
            let mr = rr[Wr],
              Zr = or(mr);
            for (; Zr;) {
              if (Zr.next === Vr) return void(Zr.next = xr.next);
              mr = Zr.next, Zr = or(mr)
            }
          }
        } catch (rr) {
          return () => {}
        }
      }
      var Ar = {
        childNodes: rr => Lr("Node", rr, "childNodes"),
        parentNode: rr => Lr("Node", rr, "parentNode"),
        parentElement: rr => Lr("Node", rr, "parentElement"),
        textContent: rr => Lr("Node", rr, "textContent"),
        isConnected(rr) {
          if (void 0 === lr) {
            var Wr;
            const rr = null === (Wr = Object.getOwnPropertyDescriptor(pr("Node"), "isConnected")) || void 0 === Wr ? void 0 : Wr.get;
            lr = (null == rr ? void 0 : rr.toString().includes("[native code]")) ? rr : null
          }
          return null == lr ? void 0 : lr.call(rr)
        },
        contains: (rr, Wr) => Fr("Node", rr, "contains")(Wr),
        getRootNode: rr => Fr("Node", rr, "getRootNode")(),
        host: rr => rr && "host" in rr ? Lr("ShadowRoot", rr, "host") : null,
        styleSheets: rr => rr.styleSheets,
        shadowRoot: rr => rr && "shadowRoot" in rr ? Lr("Element", rr, "shadowRoot") : null,
        querySelector: (rr, Wr) => Fr("Element", rr, "querySelector")(Wr),
        querySelectorAll: (rr, Wr) => Fr("Element", rr, "querySelectorAll")(Wr),
        mutationObserver: ar,
        patch: Cr
      };

      function fr() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (rr) {}
        return Date.now()
      }
      var wr = 0,
        Or = 0;

      function kr() {
        wr += 1
      }

      function hr() {
        return wr
      }

      function cr(rr, Wr) {
        return (Wr !== wr || rr > 6e4) && (Or += 1, !0)
      }
      var br = 0,
        Gr = 0,
        tr = 0,
        er = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Ir = null,
        vr = null,
        Mr = [],
        Jr = 0,
        qr = 0,
        Hr = {
          slowestBatchMs: 0
        },
        ur = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Tr(rr) {
        var Wr;
        (br += 1) > 1 || (er = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Mr = [], Jr = 0, vr = (Wr = rr) && Wr > 0 ? Wr : null, Gr = fr(), tr = wr)
      }

      function Yr() {
        return 0 === br ? Ir || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (br -= 1) > 0 ? er : (er.durationMs = fr() - Gr, er.deferredStylesheetCount = Jr, ur.deferredCount += Jr, vr = null, cr(er.durationMs, tr) ? er : Ir = er)
      }

      function sr(rr, Wr, or) {
        let mr = rr.length;
        if (or >= 32) return mr;
        for (let xr = 0; rr.length > xr; xr++) {
          const Vr = rr[xr];
          try {
            const rr = Vr.cssRules;
            if (rr && rr.length) mr += sr(rr, Wr, or + 1);
            else if (Wr && Vr.styleSheet) {
              const rr = Vr.styleSheet;
              if (!Wr.has(rr)) {
                Wr.add(rr);
                const xr = rr.rules || rr.cssRules;
                xr && (mr += sr(xr, Wr, or + 1))
              }
            }
          } catch (rr) {}
        }
        return mr
      }

      function yr(rr) {
        if (0 === br) return;
        const Wr = sr(rr, null, 0);
        er.cssRuleCount += Wr, qr > 0 && (er.nonDeferrableCssRuleCount += Wr)
      }

      function ir(rr) {
        qr += 1;
        try {
          return rr()
        } finally {
          qr -= 1
        }
      }

      function Pr(rr) {
        br > 0 && (er.stylesheetMs += rr)
      }

      function jr(rr) {
        if (0 === br || null === vr) return !1;
        const Wr = er.cssRuleCount - er.nonDeferrableCssRuleCount;
        return Wr >= vr || Wr + function(rr) {
          try {
            const Wr = rr && (rr.rules || rr.cssRules);
            if (!Wr) return 0;
            const or = new WeakSet;
            return or.add(rr), sr(Wr, or, 0)
          } catch (rr) {
            return 0
          }
        }(rr) > vr
      }

      function rW() {
        const rr = Mr;
        return Mr = [], rr
      }

      function WW() {
        ur.failedCount += 1
      }

      function oW(rr) {
        rr > 0 && (ur.abandonedCount += rr)
      }

      function mW(rr) {
        return mW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
          return typeof rr
        } : function(rr) {
          return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
        }, mW(rr)
      }

      function xW(rr, Wr, or) {
        return (Wr = function(rr) {
          var Wr = function(rr) {
            if ("object" != mW(rr) || !rr) return rr;
            var Wr = rr[Symbol.toPrimitive];
            if (void 0 !== Wr) {
              var or = Wr.call(rr, "string");
              if ("object" != mW(or)) return or;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(rr)
          }(rr);
          return "symbol" == mW(Wr) ? Wr : Wr + ""
        }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
          value: or,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : rr[Wr] = or, rr
      }

      function VW(rr) {
        return rr.nodeType === rr.ELEMENT_NODE
      }

      function ZW(rr) {
        const Wr = rr && "host" in rr && "mode" in rr && Ar.host(rr) || null;
        return Boolean(Wr && "shadowRoot" in Wr && Ar.shadowRoot(Wr) === rr)
      }

      function dW(rr) {
        return "[object ShadowRoot]" === {}.toString.call(rr)
      }

      function RW(rr) {
        return rr.includes(" background-clip: text;") && !rr.includes(" -webkit-background-clip: text;") && (rr = rr.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), rr
      }

      function gW(rr) {
        const {
          cssText: Wr
        } = rr;
        if (3 > Wr.split('"').length) return Wr;
        const or = ["@import", `url(${JSON.stringify(rr.href)})`];
        return "" === rr.layerName ? or.push("layer") : rr.layerName && or.push(`layer(${rr.layerName})`), rr.supportsText && or.push(`supports(${rr.supportsText})`), rr.media.length && or.push(rr.media.mediaText), or.join(" ") + ";"
      }
      var XW = 0;

      function nW(rr) {
        const Wr = 0 === XW,
          or = Wr ? fr() : 0;
        XW += 1;
        try {
          const Wr = rr.rules || rr.cssRules;
          if (!Wr) return null;
          yr(Wr);
          let or = rr.href;
          return !or && rr.ownerNode && (or = rr.ownerNode.baseURI), RW(Array.from(Wr, (rr => SW(rr, or))).join(""))
        } catch (rr) {
          return null
        } finally {
          XW -= 1, Wr && Pr(fr() - or)
        }
      }

      function SW(rr, Wr) {
        if (BW(rr)) {
          let Wr;
          try {
            Wr = nW(rr.styleSheet) || gW(rr)
          } catch (or) {
            Wr = rr.cssText
          }
          try {
            var or;
            if (Wr && (null === (or = rr.styleSheet) || void 0 === or ? void 0 : or.href)) return wW(Wr, rr.styleSheet.href)
          } catch (rr) {}
          return Wr
        } {
          let or = rr.cssText;
          return NW(rr) && rr.selectorText.includes(":") && (or = EW(or)), Wr ? wW(or, Wr) : or
        }
      }

      function EW(rr) {
        return rr.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function BW(rr) {
        return "styleSheet" in rr
      }

      function NW(rr) {
        return "selectorText" in rr
      }
      var UW = /^-?[A-Za-z_][\w-]*$/,
        zW = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var DW = class {
        constructor() {
          xW(this, "idNodeMap", new Map), xW(this, "nodeMetaMap", new WeakMap)
        }
        getId(rr) {
          var Wr, or;
          return rr && null !== (Wr = null === (or = this.getMeta(rr)) || void 0 === or ? void 0 : or.id) && void 0 !== Wr ? Wr : -1
        }
        RH(rr) {
          return this.idNodeMap.get(rr) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(rr) {
          return this.nodeMetaMap.get(rr) || null
        }
        removeNodeFromMap(rr) {
          const Wr = this.getId(rr);
          if (this.idNodeMap.delete(Wr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr))), VW(rr)) {
            const Wr = Ar.shadowRoot(rr);
            Wr && this.removeNodeFromMap(Wr), "IFRAME" === rr.nodeName && rr.contentDocument && this.removeNodeFromMap(rr.contentDocument)
          }
        }
        has(rr) {
          return this.idNodeMap.has(rr)
        }
        hasNode(rr) {
          return this.nodeMetaMap.has(rr)
        }
        add(rr, Wr) {
          this.idNodeMap.set(Wr.id, rr), this.nodeMetaMap.set(rr, Wr)
        }
        replace(rr, Wr) {
          const or = this.RH(rr);
          if (or) {
            const rr = this.nodeMetaMap.get(or);
            rr && this.nodeMetaMap.set(Wr, rr)
          }
          this.idNodeMap.set(rr, Wr)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function pW(rr) {
        let {
          element: Wr,
          maskInputOptions: or,
          tagName: mr,
          type: xr,
          value: Vr,
          maskInputFn: Zr
        } = rr, dr = Vr || "";
        const Rr = xr && KW(xr);
        return (or[mr.toLowerCase()] || Rr && or[Rr]) && (dr = Zr ? Zr(dr, Wr) : "*".repeat(dr.length)), dr
      }

      function KW(rr) {
        return rr.toLowerCase()
      }
      var LW = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function lW(rr) {
        let {
          element: Wr,
          name: or,
          value: mr,
          maskAllElementAttributes: xr,
          maskAttributeFn: Vr,
          isGenerated: Zr = !1
        } = rr;
        return mr ? xr ? Zr && LW.has(KW(or)) ? mr : "*".repeat(mr.length) : Vr ? Vr(or, mr, Wr) : mr : mr
      }
      var QW = "__rrweb_original__";

      function FW(rr) {
        try {
          const Wr = rr.type;
          return rr.hasAttribute("data-rr-is-password") ? "password" : Wr ? KW(Wr) : null
        } catch (rr) {
          return null
        }
      }
      var aW = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        CW = /^(?:[a-z+]+:)?\/\//i,
        AW = /^www\..*/i,
        fW = /^(data:)([^,]*),(.*)/i;

      function wW(rr, Wr) {
        return (rr || "").replace(aW, ((rr, or, mr, xr, Vr, Zr) => {
          const dr = mr || Vr || Zr,
            Rr = or || xr || "";
          if (!dr) return rr;
          if (CW.test(dr) || AW.test(dr)) return `url(${Rr}${dr}${Rr})`;
          if (fW.test(dr)) return `url(${Rr}${dr}${Rr})`;
          if ("/" === dr[0]) return `url(${Rr}${function(rr){let Wr="";return Wr=rr.indexOf("//")>-1?rr.split("/").slice(0,3).join("/"):rr.split("/")[0],Wr=Wr.split("?")[0],Wr}(Wr)+dr}${Rr})`;
          const gr = Wr.split("/"),
            Xr = dr.split("/");
          gr.pop();
          for (const Wr of Xr) "." !== Wr && (".." === Wr ? gr.pop() : gr.push(Wr));
          return `url(${Rr}${gr.join("/")}${Rr})`
        }))
      }
      var OW, kW, hW = new Map,
        cW = 1,
        bW = new RegExp("[^a-z0-9-_:]");

      function GW() {
        return cW++
      }
      var tW = !1,
        eW = /^[^ \t\n\r\u000c]+/,
        IW = /^[, \t\n\r\u000c]+/,
        vW = new WeakMap;

      function MW(rr, Wr) {
        return Wr && "" !== Wr.trim() ? JW(rr, Wr) : Wr
      }

      function JW(rr, Wr) {
        let or = vW.get(rr);
        if (or || (or = rr.createElement("a"), vW.set(rr, or)), Wr) {
          if (Wr.startsWith("blob:") || Wr.startsWith("data:")) return Wr
        } else Wr = "";
        return or.setAttribute("href", Wr), or.href
      }

      function qW(rr, Wr) {
        return (null == Wr ? void 0 : Wr.maxBase64ImageLength) ? function(rr, Wr) {
          return Wr && rr.length > Wr ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : rr
        }(rr, Wr.maxBase64ImageLength) : rr
      }

      function HW(rr, Wr, or, mr, xr, Vr) {
        if (!mr) return mr;
        if ("src" === or || "href" === or && ("use" !== Wr || "#" !== mr[0])) {
          if ("link" === Wr && xr) {
            var Zr;
            const rr = null === (Zr = xr.sheet) || void 0 === Zr ? void 0 : Zr.href;
            if (rr) return rr
          }
          const or = MW(rr, mr);
          if (or.startsWith("data:")) {
            if ("img" === Wr && xr) {
              let rr = or;
              return ((null == Vr ? void 0 : Vr.type) || void 0 !== (null == Vr ? void 0 : Vr.quality)) && (rr = function(rr, Wr, or, mr) {
                if (1e5 > Wr.length) return Wr;
                if (!rr.complete || 0 === rr.naturalWidth) return Wr;
                if (rr.naturalWidth > 4096 || rr.naturalHeight > 4096) return Wr;
                const xr = hW.get(Wr);
                if (xr && xr.type === or && xr.quality === mr) return xr.result;
                try {
                  const xr = document.createElement("canvas");
                  xr.width = rr.naturalWidth, xr.height = rr.naturalHeight;
                  const Vr = xr.getContext("2d");
                  if (!Vr) return Wr;
                  Vr.drawImage(rr, 0, 0);
                  const Zr = xr.toDataURL(or || "image/webp", null != mr ? mr : .4),
                    dr = Wr.length > Zr.length ? Zr : Wr;
                  if (hW.size >= 10) {
                    const rr = hW.keys().next().value;
                    void 0 !== rr && hW.delete(rr)
                  }
                  return hW.set(Wr, {
                    type: or,
                    quality: mr,
                    result: dr
                  }), dr
                } catch (rr) {
                  return Wr
                }
              }(xr, or, Vr.type, Vr.quality)), qW(rr, Vr)
            }
            if ("image" === Wr) return qW(or, Vr)
          }
          return or
        }
        if ("xlink:href" === or && "#" !== mr[0]) {
          const or = MW(rr, mr);
          return "image" === Wr && or.startsWith("data:") ? qW(or, Vr) : or
        }
        return "background" !== or || "table" !== Wr && "td" !== Wr && "th" !== Wr ? "srcset" === or ? function(rr, Wr) {
          if ("" === Wr.trim()) return Wr;
          let or = 0;

          function mr(rr) {
            let mr;
            const xr = rr.exec(Wr.substring(or));
            return xr ? (mr = xr[0], or += mr.length, mr) : ""
          }
          const xr = [];
          for (; mr(IW), Wr.length > or;) {
            let Vr = mr(eW);
            if ("," === Vr.slice(-1)) Vr = MW(rr, Vr.substring(0, Vr.length - 1)), xr.push(Vr);
            else {
              let mr = "";
              Vr = MW(rr, Vr);
              let Zr = !1;
              for (;;) {
                const rr = Wr.charAt(or);
                if ("" === rr) {
                  xr.push((Vr + mr).trim());
                  break
                }
                if (Zr) ")" === rr && (Zr = !1);
                else {
                  if ("," === rr) {
                    or += 1, xr.push((Vr + mr).trim());
                    break
                  }
                  "(" === rr && (Zr = !0)
                }
                mr += rr, or += 1
              }
            }
          }
          return xr.join(", ")
        }(rr, mr) : "style" === or ? wW(mr, JW(rr)) : "object" === Wr && "data" === or ? MW(rr, mr) : mr : MW(rr, mr)
      }

      function uW(rr, Wr, or) {
        return ("video" === rr || "audio" === rr) && "autoplay" === KW(Wr)
      }

      function TW(rr) {
        return "string" == typeof rr && KW(rr).split(/\s+/).includes("stylesheet")
      }

      function YW(rr, Wr, or) {
        if (!rr) return !1;
        if (rr.nodeType !== rr.ELEMENT_NODE) return !!or && YW(Ar.parentNode(rr), Wr, or);
        for (let mr = rr.classList.length; mr--;)
          if (Wr.test(rr.classList[mr])) return !0;
        return !!or && YW(Ar.parentNode(rr), Wr, or)
      }

      function sW(rr, Wr, or, mr) {
        let xr;
        if (VW(rr)) {
          if (xr = rr, !Ar.childNodes(xr).length) return !1
        } else {
          if (null === Ar.parentElement(rr)) return !1;
          xr = Ar.parentElement(rr)
        }
        try {
          if ("string" == typeof Wr) {
            if (mr) {
              if (xr.closest(`.${Wr}`)) return !0
            } else if (xr.classList.contains(Wr)) return !0
          } else if (YW(xr, Wr, mr)) return !0;
          if (or)
            if (mr) {
              if (xr.closest(or)) return !0
            } else if (xr.matches(or)) return !0
        } catch (rr) {}
        return !1
      }

      function yW(rr, Wr, or) {
        const mr = rr.removeEventListener;
        "function" == typeof mr && mr.call(rr, Wr, or)
      }
      var iW = new Map;

      function PW(rr, Wr) {
        return Array.from(rr.styleSheets).find((rr => rr.href === Wr))
      }

      function jW(rr) {
        return null == rr ? "" : rr.toLowerCase()
      }
      var ro = !1,
        Wo = !1;

      function oo(rr, Wr) {
        const {
          doc: or,
          mirror: mr,
          blockClass: xr,
          blockSelector: Vr,
          maskTextClass: Zr,
          maskTextSelector: dr,
          skipChild: Rr = !1,
          inlineStylesheet: gr = !0,
          maskInputOptions: Xr = {},
          maskTextFn: nr,
          maskInputFn: Sr,
          maskAllElementAttributes: Br = !1,
          maskAttributeFn: Nr,
          slimDOMOptions: Ur,
          dataURLOptions: zr = {},
          inlineImages: Dr = !1,
          recordCanvas: pr = !1,
          canvasMaskingConfigured: Kr,
          onSerialize: Lr,
          onIframeLoad: lr,
          iframeLoadTimeout: Qr = 5e3,
          onIframeListenerRegistered: Fr,
          onStylesheetLoad: ar,
          stylesheetLoadTimeout: Cr = 5e3,
          keepIframeSrcFn: fr = () => !1,
          newlyAddedElement: wr = !1,
          depth: Or = 0,
          maxDepth: kr = 50
        } = Wr;
        let {
          needsMask: hr
        } = Wr, {
          preserveWhiteSpace: cr = !0
        } = Wr;
        if (Or >= kr) return Wo = !0, ro || (ro = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${kr}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        hr || (hr = sW(rr, Zr, dr, void 0 === hr)), br > 0 && (er.nodeCount += 1);
        const Gr = function(rr, Wr) {
          const {
            doc: or,
            mirror: mr,
            blockClass: xr,
            blockSelector: Vr,
            needsMask: Zr,
            inlineStylesheet: dr,
            maskInputOptions: Rr = {},
            maskTextFn: gr,
            maskInputFn: Xr,
            maskAllElementAttributes: nr = !1,
            maskAttributeFn: Sr,
            dataURLOptions: Br = {},
            inlineImages: Nr,
            recordCanvas: Ur,
            canvasMaskingConfigured: zr,
            keepIframeSrcFn: Dr,
            newlyAddedElement: pr = !1
          } = Wr, Kr = function(rr, Wr) {
            if (!Wr.hasNode(rr)) return;
            const or = Wr.getId(rr);
            return 1 === or ? void 0 : or
          }(or, mr);
          switch (rr.nodeType) {
            case rr.DOCUMENT_NODE:
              return "CSS1Compat" !== rr.compatMode ? {
                type: Er.Document,
                childNodes: [],
                compatMode: rr.compatMode
              } : {
                type: Er.Document,
                childNodes: []
              };
            case rr.DOCUMENT_TYPE_NODE:
              return {
                type: Er.DocumentType, name: rr.name, publicId: rr.publicId, systemId: rr.systemId, rootId: Kr
              };
            case rr.ELEMENT_NODE:
              return function(rr, Wr) {
                const {
                  doc: or,
                  blockClass: mr,
                  blockSelector: xr,
                  inlineStylesheet: Vr,
                  maskInputOptions: Zr = {},
                  maskInputFn: dr,
                  maskAllElementAttributes: Rr = !1,
                  maskAttributeFn: gr,
                  dataURLOptions: Xr = {},
                  inlineImages: nr,
                  recordCanvas: Sr,
                  canvasMaskingConfigured: Br,
                  keepIframeSrcFn: Nr,
                  newlyAddedElement: Ur = !1,
                  rootId: zr
                } = Wr, Dr = function(rr, Wr, or) {
                  try {
                    if ("string" == typeof Wr) {
                      if (rr.classList.contains(Wr)) return !0
                    } else
                      for (let or = rr.classList.length; or--;)
                        if (Wr.test(rr.classList[or])) return !0;
                    if (or) return rr.matches(or)
                  } catch (rr) {}
                  return !1
                }(rr, mr, xr), pr = function(rr) {
                  if (rr instanceof HTMLFormElement) return "form";
                  const Wr = KW(rr.tagName);
                  return bW.test(Wr) ? "div" : Wr
                }(rr), Kr = new Set;
                let Lr = {};
                const lr = rr.attributes.length;
                for (let Er = 0; lr > Er; Er++) {
                  const Wr = rr.attributes[Er];
                  uW(pr, Wr.name) || (Lr[Wr.name] = HW(or, pr, KW(Wr.name), Wr.value, rr, Xr))
                }
                if ("link" === pr && Vr && !Dr && TW(Lr.rel)) {
                  let Wr = rr.sheet;
                  if (!Wr) {
                    const mr = function(rr) {
                      return rr.href
                    }(rr);
                    mr && (Wr = PW(or, mr), !Wr && mr.includes(".css")) && (Wr = PW(or, window.location.origin + "/" + mr.replace(window.location.href, "")))
                  }
                  let mr = null;
                  Wr && (jr(Wr) ? br > 0 && (Mr.push(rr), Jr += 1) : mr = nW(Wr)), mr && (delete Lr.rel, delete Lr.href, Lr._cssText = mr)
                }
                var Qr;
                if ("style" === pr && rr.sheet && !(rr.innerText || Ar.textContent(rr) || "").trim().length) {
                  const Wr = ir((() => nW(rr.sheet)));
                  Wr && (Lr._cssText = Wr)
                }
                if ("input" === pr || "textarea" === pr || "select" === pr) {
                  const Wr = rr.value,
                    or = rr.checked;
                  "radio" !== Lr.type && "checkbox" !== Lr.type && "submit" !== Lr.type && "button" !== Lr.type && Wr ? Lr.value = pW({
                    element: rr,
                    type: FW(rr),
                    tagName: pr,
                    value: Wr,
                    maskInputOptions: Zr,
                    maskInputFn: dr
                  }) : or && (Lr.checked = or)
                }
                if ("option" === pr && (rr.selected && !Zr.select ? Lr.selected = !0 : delete Lr.selected), "dialog" === pr && rr.open) {
                  try {
                    Lr.rr_open_mode = rr.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (rr) {
                    Lr.rr_open_mode = "modal", Lr.ph_rr_could_not_detect_modal = !0
                  }
                  Kr.add("rr_open_mode")
                }
                if ("canvas" === pr && Sr && !(null == Br ? void 0 : Br())) try {
                  if ("2d" === rr.__context)(function(rr) {
                    const Wr = rr.getContext("2d");
                    if (!Wr) return !0;
                    for (let or = 0; rr.width > or; or += 50)
                      for (let mr = 0; rr.height > mr; mr += 50) {
                        const xr = Wr.getImageData,
                          Vr = QW in xr ? xr[QW] : xr;
                        let Zr;
                        try {
                          Zr = Vr.call(Wr, or, mr, Math.min(50, rr.width - or), Math.min(50, rr.height - mr))
                        } catch (rr) {
                          return !1
                        }
                        if (new Uint32Array(Zr.data.buffer).some((rr => 0 !== rr))) return !1
                      }
                    return !0
                  })(rr) || (Lr.rr_dataURL = rr.toDataURL(Xr.type, Xr.quality));
                  else if (!("__context" in rr)) {
                    const Wr = rr.toDataURL(Xr.type, Xr.quality),
                      mr = or.createElement("canvas");
                    mr.width = rr.width, mr.height = rr.height, Wr !== mr.toDataURL(Xr.type, Xr.quality) && (Lr.rr_dataURL = Wr)
                  }
                } catch (rr) {
                  "SecurityError" === (null == (Qr = rr) ? void 0 : Qr.name) ? tW || (tW = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Qr)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Qr)
                }
                let Fr, ar = !1;
                if ("img" === pr && nr) {
                  OW || (OW = or.createElement("canvas"), kW = OW.getContext("2d"));
                  const Wr = rr,
                    mr = Wr.currentSrc || Wr.getAttribute("src") || "<unknown-src>",
                    xr = Wr.crossOrigin,
                    Vr = (Wr, or) => ar ? lW({
                      element: rr,
                      name: Wr,
                      value: or,
                      maskAllElementAttributes: Rr,
                      maskAttributeFn: gr
                    }) : or,
                    Zr = () => {
                      yW(Wr, "load", Zr);
                      try {
                        OW.width = Wr.naturalWidth, OW.height = Wr.naturalHeight, kW.drawImage(Wr, 0, 0);
                        const rr = OW.toDataURL(Xr.type, Xr.quality);
                        Lr.rr_dataURL = Vr("rr_dataURL", rr)
                      } catch (rr) {
                        if ("anonymous" !== Wr.crossOrigin) return Wr.crossOrigin = "anonymous", void(Wr.complete && 0 !== Wr.naturalWidth ? Zr() : Wr.addEventListener("load", Zr));
                        console.warn(`Cannot inline img src=${mr}! Error: ${rr}`)
                      }
                      "anonymous" === Wr.crossOrigin && (xr ? Lr.crossOrigin = Vr("crossOrigin", xr) : Wr.removeAttribute("crossorigin"))
                    };
                  Wr.complete && 0 !== Wr.naturalWidth ? Zr() : Wr.addEventListener("load", Zr)
                }
                if ("audio" === pr || "video" === pr) {
                  const Wr = Lr;
                  Wr.rr_mediaState = rr.paused ? "paused" : "played", Kr.add("rr_mediaState"), Wr.rr_mediaCurrentTime = rr.currentTime, Wr.rr_mediaPlaybackRate = rr.playbackRate, Wr.rr_mediaMuted = rr.muted, Wr.rr_mediaLoop = rr.loop, Wr.rr_mediaVolume = rr.volume
                }
                if (Ur || (rr.scrollLeft && (Lr.rr_scrollLeft = rr.scrollLeft), rr.scrollTop && (Lr.rr_scrollTop = rr.scrollTop)), Dr) {
                  var Cr, fr, wr;
                  const {
                    width: Wr,
                    height: mr,
                    left: xr,
                    top: Vr
                  } = rr.getBoundingClientRect(), Zr = null === (Cr = or.defaultView) || void 0 === Cr ? void 0 : Cr.getComputedStyle(rr);
                  Lr = {
                    class: Lr.class,
                    rr_width: `${Wr}px`,
                    rr_height: `${mr}px`,
                    rr_left: `${Math.floor(xr+((null===(fr=or.defaultView)||void 0===fr?void 0:fr.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Vr+((null===(wr=or.defaultView)||void 0===wr?void 0:wr.scrollY)||0))}px`
                  }, Kr.add("rr_width"), Kr.add("rr_height"), Kr.add("rr_left"), Kr.add("rr_top"), Zr && (Lr.rr_position = Zr.position || "static", Kr.add("rr_position"), Zr.transform && "none" !== Zr.transform && (Lr.rr_transform = Zr.transform, Kr.add("rr_transform")), Zr.display && Zr.display.startsWith("inline") && (Lr.rr_display = Zr.display, Kr.add("rr_display")))
                }
                if ("iframe" !== pr || Nr(Lr.src) || (rr.contentDocument || (Lr.rr_src = Lr.src), delete Lr.src), Rr || gr)
                  for (const [Er, Ar] of Object.entries(Lr)) "string" != typeof Ar && null !== Ar || (Lr[Er] = lW({
                    element: rr,
                    name: Er,
                    value: Ar,
                    maskAllElementAttributes: Rr,
                    maskAttributeFn: gr,
                    isGenerated: Kr.has(Er)
                  }));
                ar = !0;
                try {
                  customElements.get(pr) && (Fr = !0)
                } catch (rr) {}
                return {
                  type: Er.Element,
                  tagName: pr,
                  attributes: Lr,
                  childNodes: [],
                  isSVG: (Or = rr, Boolean("svg" === Or.tagName || Or.ownerSVGElement) || void 0),
                  needBlock: Dr,
                  rootId: zr,
                  isCustom: Fr
                };
                var Or
              }(rr, {
                doc: or,
                blockClass: xr,
                blockSelector: Vr,
                inlineStylesheet: dr,
                maskInputOptions: Rr,
                maskInputFn: Xr,
                maskAllElementAttributes: nr,
                maskAttributeFn: Sr,
                dataURLOptions: Br,
                inlineImages: Nr,
                recordCanvas: Ur,
                canvasMaskingConfigured: zr,
                keepIframeSrcFn: Dr,
                newlyAddedElement: pr,
                rootId: Kr
              });
            case rr.TEXT_NODE:
              return function(rr, Wr) {
                const {
                  needsMask: or,
                  maskTextFn: mr,
                  rootId: xr
                } = Wr, Vr = Ar.parentNode(rr), Zr = Vr && Vr.tagName;
                let dr = Ar.textContent(rr);
                const Rr = "STYLE" === Zr || void 0,
                  gr = "SCRIPT" === Zr || void 0;
                if (Rr && dr) {
                  try {
                    var Xr;
                    if (rr.nextSibling || rr.previousSibling);
                    else if (jr(Vr.sheet));
                    else if (null === (Xr = Vr.sheet) || void 0 === Xr ? void 0 : Xr.cssRules) {
                      const rr = nW(Vr.sheet);
                      rr && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(rr) && (dr = rr)
                    }
                  } catch (Wr) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Wr}`, rr)
                  }
                  dr = wW(dr, JW(Wr.doc))
                }
                return gr && (dr = "SCRIPT_PLACEHOLDER"), !Rr && !gr && dr && or && (dr = mr ? mr(dr, Ar.parentElement(rr)) : dr.replace(/[\S]/g, "*")), {
                  type: Er.Text,
                  textContent: dr || "",
                  isStyle: Rr,
                  rootId: xr
                }
              }(rr, {
                doc: or,
                needsMask: Zr,
                maskTextFn: gr,
                rootId: Kr
              });
            case rr.CDATA_SECTION_NODE:
              return {
                type: Er.CDATA, textContent: "", rootId: Kr
              };
            case rr.COMMENT_NODE:
              return {
                type: Er.Comment, textContent: Ar.textContent(rr) || "", rootId: Kr
              };
            default:
              return !1
          }
        }(rr, {
          doc: or,
          mirror: mr,
          blockClass: xr,
          blockSelector: Vr,
          needsMask: hr,
          inlineStylesheet: gr,
          maskInputOptions: Xr,
          maskTextFn: nr,
          maskInputFn: Sr,
          maskAllElementAttributes: Br,
          maskAttributeFn: Nr,
          dataURLOptions: zr,
          inlineImages: Dr,
          recordCanvas: pr,
          canvasMaskingConfigured: Kr,
          keepIframeSrcFn: fr,
          newlyAddedElement: wr
        });
        if (!Gr) return console.warn(rr, "not serialized"), null;
        let tr;
        tr = mr.hasNode(rr) ? mr.getId(rr) : function(rr, Wr) {
          if (Wr.comment && rr.type === Er.Comment) return !0;
          if (rr.type === Er.Element) {
            if (Wr.script && ("script" === rr.tagName || "link" === rr.tagName && ("preload" === rr.attributes.rel && "script" === rr.attributes.as || "modulepreload" === rr.attributes.rel) || "link" === rr.tagName && "prefetch" === rr.attributes.rel && "string" == typeof rr.attributes.href && "js" === function(rr) {
                var Wr;
                let or;
                try {
                  or = new URL(rr, window.location.href)
                } catch (rr) {
                  return null
                }
                const mr = or.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Wr = null == mr ? void 0 : mr[1]) && void 0 !== Wr ? Wr : null
              }(rr.attributes.href))) return !0;
            if (Wr.headFavicon && ("link" === rr.tagName && "shortcut icon" === rr.attributes.rel || "meta" === rr.tagName && (jW(rr.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === jW(rr.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(jW(rr.attributes.rel))))) return !0;
            if ("meta" === rr.tagName) {
              if (Wr.headMetaDescKeywords && jW(rr.attributes.name).match(/^description|keywords$/)) return !0;
              if (Wr.headMetaSocial && (jW(rr.attributes.property).match(/^(og|twitter|fb):/) || jW(rr.attributes.name).match(/^(og|twitter):/) || "pinterest" === jW(rr.attributes.name))) return !0;
              if (Wr.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(jW(rr.attributes.name))) return !0;
              if (Wr.headMetaHttpEquiv && void 0 !== rr.attributes["http-equiv"]) return !0;
              if (Wr.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(jW(rr.attributes.name)) || jW(rr.attributes.property).match(/^article:/) || jW(rr.attributes.property).match(/^product:/))) return !0;
              if (Wr.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(jW(rr.attributes.name))) return !0
            }
          }
          return !1
        }(Gr, Ur) || !cr && Gr.type === Er.Text && !Gr.isStyle && !Gr.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : GW();
        const Ir = Object.assign(Gr, {
          id: tr
        });
        if (mr.add(rr, Ir), -2 === tr) return null;
        Lr && Lr(rr);
        let vr = !Rr;
        if (Ir.type === Er.Element) {
          vr = vr && !Ir.needBlock, delete Ir.needBlock;
          const Wr = Ar.shadowRoot(rr);
          Wr && dW(Wr) && (Ir.isShadowHost = !0)
        }
        if ((Ir.type === Er.Document || Ir.type === Er.Element) && vr) {
          Ur.headWhitespace && Ir.type === Er.Element && "head" === Ir.tagName && (cr = !1);
          const Wr = {
            doc: or,
            mirror: mr,
            blockClass: xr,
            blockSelector: Vr,
            needsMask: hr,
            maskTextClass: Zr,
            maskTextSelector: dr,
            skipChild: Rr,
            inlineStylesheet: gr,
            maskInputOptions: Xr,
            maskTextFn: nr,
            maskInputFn: Sr,
            maskAllElementAttributes: Br,
            maskAttributeFn: Nr,
            slimDOMOptions: Ur,
            dataURLOptions: zr,
            inlineImages: Dr,
            recordCanvas: pr,
            canvasMaskingConfigured: Kr,
            preserveWhiteSpace: cr,
            onSerialize: Lr,
            onIframeLoad: lr,
            iframeLoadTimeout: Qr,
            onIframeListenerRegistered: Fr,
            onStylesheetLoad: ar,
            stylesheetLoadTimeout: Cr,
            keepIframeSrcFn: fr,
            depth: Or + 1,
            maxDepth: kr
          };
          if (Ir.type === Er.Element && "textarea" === Ir.tagName && void 0 !== Ir.attributes.value);
          else
            for (const or of Array.from(Ar.childNodes(rr))) {
              const rr = oo(or, Wr);
              rr && Ir.childNodes.push(rr)
            }
          let wr = null;
          if (VW(rr) && (wr = Ar.shadowRoot(rr)))
            for (const rr of Array.from(Ar.childNodes(wr))) {
              const or = oo(rr, Wr);
              or && (dW(wr) && (or.isShadow = !0), Ir.childNodes.push(or))
            }
        }
        const qr = Ar.parentNode(rr);
        if (qr && ZW(qr) && dW(qr) && (Ir.isShadow = !0), Ir.type === Er.Element && "iframe" === Ir.tagName) {
          const Wr = function(rr, Wr, or) {
            const mr = () => {},
              xr = rr.contentWindow;
            if (!xr) return mr;
            let Vr;
            try {
              Vr = xr.document.readyState
            } catch (rr) {
              return mr
            }
            const Zr = () => Wr();
            if ("complete" !== Vr) {
              let mr = !1,
                xr = null;
              const Vr = () => {
                  mr || (mr = !0, null !== xr && (clearTimeout(xr), xr = null), yW(rr, "load", dr), rr.addEventListener("load", Zr), Wr())
                },
                dr = () => Vr();
              return xr = setTimeout(Vr, or), rr.addEventListener("load", dr), () => {
                null !== xr && (clearTimeout(xr), xr = null), mr ? yW(rr, "load", Zr) : (mr = !0, yW(rr, "load", dr))
              }
            }
            const dr = "about:blank";
            let Rr;
            try {
              Rr = xr.location.href
            } catch (rr) {
              return mr
            }
            if (Rr !== dr || rr.src === dr || "" === rr.src) {
              const or = setTimeout(Wr, 0);
              return rr.addEventListener("load", Zr), () => {
                clearTimeout(or), yW(rr, "load", Zr)
              }
            }
            return rr.addEventListener("load", Zr), () => {
              yW(rr, "load", Zr)
            }
          }(rr, (() => {
            const Wr = rr.contentDocument;
            if (Wr && lr) {
              const or = oo(Wr, {
                doc: Wr,
                mirror: mr,
                blockClass: xr,
                blockSelector: Vr,
                needsMask: hr,
                maskTextClass: Zr,
                maskTextSelector: dr,
                skipChild: !1,
                inlineStylesheet: gr,
                maskInputOptions: Xr,
                maskTextFn: nr,
                maskInputFn: Sr,
                maskAllElementAttributes: Br,
                maskAttributeFn: Nr,
                slimDOMOptions: Ur,
                dataURLOptions: zr,
                inlineImages: Dr,
                recordCanvas: pr,
                canvasMaskingConfigured: Kr,
                preserveWhiteSpace: cr,
                onSerialize: Lr,
                onIframeLoad: lr,
                iframeLoadTimeout: Qr,
                onIframeListenerRegistered: Fr,
                onStylesheetLoad: ar,
                stylesheetLoadTimeout: Cr,
                keepIframeSrcFn: fr,
                depth: Or + 1,
                maxDepth: kr
              });
              or && lr(rr, or)
            }
          }), Qr);
          null == Fr || Fr(rr, Wr)
        }
        return Ir.type === Er.Element && "link" === Ir.tagName && TW(Ir.attributes.rel) && function(Wr, Rr, Er) {
          if (iW.has(Wr)) return;
          let Fr;
          try {
            Fr = Wr.sheet
          } catch (rr) {
            return
          }
          if (Fr) return;
          const Ar = new AbortController;
          let wr = !1;
          const br = () => {
              if (!wr) {
                wr = !0;
                try {
                  (() => {
                    if (ar) {
                      const Wr = oo(rr, {
                        doc: or,
                        mirror: mr,
                        blockClass: xr,
                        blockSelector: Vr,
                        needsMask: hr,
                        maskTextClass: Zr,
                        maskTextSelector: dr,
                        skipChild: !1,
                        inlineStylesheet: gr,
                        maskInputOptions: Xr,
                        maskTextFn: nr,
                        maskInputFn: Sr,
                        maskAllElementAttributes: Br,
                        maskAttributeFn: Nr,
                        slimDOMOptions: Ur,
                        dataURLOptions: zr,
                        inlineImages: Dr,
                        recordCanvas: pr,
                        canvasMaskingConfigured: Kr,
                        preserveWhiteSpace: cr,
                        onSerialize: Lr,
                        onIframeLoad: lr,
                        iframeLoadTimeout: Qr,
                        onStylesheetLoad: ar,
                        stylesheetLoadTimeout: Cr,
                        keepIframeSrcFn: fr,
                        depth: Or,
                        maxDepth: kr
                      });
                      Wr && ar(rr, Wr)
                    }
                  })()
                } finally {
                  iW.delete(Wr), Ar.abort()
                }
              }
            },
            Gr = setTimeout(br, Er);
          Ar.signal.addEventListener("abort", (() => clearTimeout(Gr)), {
            once: !0
          }), Wr.addEventListener("load", br, {
            signal: Ar.signal,
            once: !0
          }), iW.set(Wr, Ar)
        }(rr, 0, Cr), Ir
      }

      function mo(rr) {
        return !0 === rr || "all" === rr ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === rr,
          headMetaDescKeywords: "all" === rr,
          headTitleMutations: "all" === rr
        } : !1 === rr ? {} : rr
      }
      var xo = class rr {
        constructor() {
          xW(this, "parentElement", null), xW(this, "parentNode", null), xW(this, "ownerDocument", void 0), xW(this, "firstChild", null), xW(this, "lastChild", null), xW(this, "previousSibling", null), xW(this, "nextSibling", null), xW(this, "ELEMENT_NODE", 1), xW(this, "TEXT_NODE", 3), xW(this, "nodeType", void 0), xW(this, "nodeName", void 0), xW(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const rr = [];
          let Wr = this.firstChild;
          for (; Wr;) rr.push(Wr), Wr = Wr.nextSibling;
          return rr
        }
        contains(Wr) {
          if (!(Wr instanceof rr)) return !1;
          if (Wr.ownerDocument !== this.ownerDocument) return !1;
          if (Wr === this) return !0;
          for (; Wr.parentNode;) {
            if (Wr.parentNode === this) return !0;
            Wr = Wr.parentNode
          }
          return !1
        }
        appendChild(rr) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(rr, Wr) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(rr) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Vo(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const mr = {
          capture: !0,
          passive: !0
        };
        return or.addEventListener(rr, Wr, mr), () => Zo(or, rr, Wr, mr)
      }

      function Zo(rr, Wr, or, mr) {
        Ro((() => {
          const xr = rr.removeEventListener;
          "function" == typeof xr && (void 0 !== mr ? xr.call(rr, Wr, or, mr) : xr.call(rr, Wr, or))
        }))
      }

      function Ro(rr) {
        try {
          rr()
        } catch (rr) {
          if (!(rr instanceof DOMException && "SecurityError" === rr.name)) throw rr
        }
      }

      function go(rr) {
        rr.forEach((rr => {
          if ("function" == typeof rr) try {
            rr()
          } catch (rr) {}
        }))
      }
      var Xo = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        no = {
          map: {},
          getId: () => (console.warn(Xo), -1),
          RH: () => (console.warn(Xo), null),
          removeNodeFromMap() {
            console.warn(Xo)
          },
          has: () => (console.warn(Xo), !1),
          reset() {
            console.warn(Xo)
          }
        };

      function So(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          mr = null,
          xr = 0;
        return function() {
          for (var Vr = arguments.length, Zr = new Array(Vr), dr = 0; dr < Vr; dr++) Zr[dr] = arguments[dr];
          const Rr = Date.now();
          xr || !1 !== or.leading || (xr = Rr);
          const gr = Wr - (Rr - xr),
            Xr = this;
          0 >= gr || gr > Wr ? (mr && (clearTimeout(mr), mr = null), xr = Rr, rr.apply(Xr, Zr)) : mr || !1 === or.trailing || (mr = setTimeout((() => {
            xr = !1 === or.leading ? 0 : Date.now(), mr = null, rr.apply(Xr, Zr)
          }), gr))
        }
      }

      function Eo(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Vr = xr.Object.getOwnPropertyDescriptor(rr, Wr),
          Zr = () => Eo(rr, Wr, Vr || {}, !0);
        if (mr) return xr.Object.defineProperty(rr, Wr, or), Zr;
        const dr = function(rr) {
          let Wr = "function" == typeof rr.setTimeout ? rr.setTimeout : void 0;
          try {
            var or, mr;
            const xr = null === (or = rr.Zone) || void 0 === or || null === (mr = or.__symbol__) || void 0 === mr ? void 0 : mr.call(or, "setTimeout"),
              Vr = xr ? rr[xr] : void 0;
            "function" == typeof Vr && (Wr = Vr)
          } catch (rr) {}
          if (!Wr) return () => {};
          const xr = Wr;
          return Wr => {
            try {
              xr.call(rr, Wr, 0)
            } catch (rr) {}
          }
        }(xr);
        return xr.Object.defineProperty(rr, Wr, {
          set(rr) {
            if (dr((() => {
                try {
                  or.set.call(this, rr)
                } catch (rr) {}
              })), Vr && Vr.set) {
              if (Vr.get) try {
                Vr.get.call(this)
              } catch (rr) {
                return
              }
              Vr.set.call(this, rr)
            }
          }
        }), Zr
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (no = new Proxy(no, {
        get: (rr, Wr, or) => ("map" === Wr && console.warn(Xo), Reflect.get(rr, Wr, or))
      }));
      var Bo = Date.now;

      function No(rr) {
        var Wr, or, mr, xr;
        const Vr = rr.document;
        return {
          left: Vr.scrollingElement ? Vr.scrollingElement.scrollLeft : void 0 !== rr.pageXOffset ? rr.pageXOffset : Vr.documentElement.scrollLeft || (null == Vr ? void 0 : Vr.body) && (null === (Wr = Ar.parentElement(Vr.body)) || void 0 === Wr ? void 0 : Wr.scrollLeft) || (null == Vr || null === (or = Vr.body) || void 0 === or ? void 0 : or.scrollLeft) || 0,
          top: Vr.scrollingElement ? Vr.scrollingElement.scrollTop : void 0 !== rr.pageYOffset ? rr.pageYOffset : (null == Vr ? void 0 : Vr.documentElement.scrollTop) || (null == Vr ? void 0 : Vr.body) && (null === (mr = Ar.parentElement(Vr.body)) || void 0 === mr ? void 0 : mr.scrollTop) || (null == Vr || null === (xr = Vr.body) || void 0 === xr ? void 0 : xr.scrollTop) || 0
        }
      }

      function Uo() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function zo() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Do(rr) {
        return rr ? rr.nodeType === rr.ELEMENT_NODE ? rr : Ar.parentElement(rr) : null
      }

      function po(rr, Wr, or, mr) {
        if (!rr) return !1;
        const xr = Do(rr);
        if (!xr) return !1;
        try {
          if ("string" == typeof Wr) {
            if (xr.classList.contains(Wr)) return !0;
            if (mr && null !== xr.closest("." + Wr)) return !0
          } else if (YW(xr, Wr, mr)) return !0
        } catch (rr) {}
        if (or) {
          if (xr.matches(or)) return !0;
          if (mr && null !== xr.closest(or)) return !0
        }
        return !1
      }

      function Ko(rr, Wr, or) {
        return !("TITLE" !== rr.tagName || !or.headTitleMutations) || -2 === Wr.getId(rr)
      }

      function Lo(rr, Wr) {
        if (ZW(rr)) return !1;
        const or = Wr.getId(rr);
        if (!Wr.has(or)) return !0;
        const mr = Ar.parentNode(rr);
        return (!mr || mr.nodeType !== rr.DOCUMENT_NODE) && (!mr || Lo(mr, Wr))
      }

      function Qo(rr) {
        return Boolean(rr.changedTouches)
      }

      function Fo(rr, Wr) {
        return Boolean("IFRAME" === rr.nodeName && Wr.getMeta(rr))
      }

      function ao(rr, Wr) {
        return Boolean("LINK" === rr.nodeName && rr.nodeType === rr.ELEMENT_NODE && rr.getAttribute && "stylesheet" === rr.getAttribute("rel") && Wr.getMeta(rr))
      }

      function Co(rr) {
        return !!rr && (rr instanceof xo && "shadowRoot" in rr ? Boolean(rr.shadowRoot) : Boolean(Ar.shadowRoot(rr)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Bo = () => (new Date).getTime());
      var Ao = class {
        constructor() {
          xW(this, "id", 1), xW(this, "styleIDMap", new WeakMap), xW(this, "idStyleMap", new Map)
        }
        getId(rr) {
          var Wr;
          return null !== (Wr = this.styleIDMap.get(rr)) && void 0 !== Wr ? Wr : -1
        }
        has(rr) {
          return this.styleIDMap.has(rr)
        }
        add(rr, Wr) {
          if (this.has(rr)) return this.getId(rr);
          let or;
          return or = void 0 === Wr ? this.id++ : Wr, this.styleIDMap.set(rr, or), this.idStyleMap.set(or, rr), or
        }
        getStyle(rr) {
          return this.idStyleMap.get(rr) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function fo(rr) {
        var Wr;
        let or = null;
        return "getRootNode" in rr && (null === (Wr = Ar.getRootNode(rr)) || void 0 === Wr ? void 0 : Wr.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Ar.host(Ar.getRootNode(rr)) && (or = Ar.host(Ar.getRootNode(rr))), or
      }

      function wo(rr) {
        const Wr = rr.ownerDocument;
        if (!Wr) return !1;
        if (Ar.contains(Wr, rr)) return !0;
        const or = Ar.isConnected(rr);
        return "boolean" == typeof or ? or : function(rr) {
          const Wr = rr.ownerDocument;
          if (!Wr) return !1;
          const or = function(rr) {
            let Wr, or = rr;
            for (; Wr = fo(or);) or = Wr;
            return or
          }(rr);
          return Ar.contains(Wr, or)
        }(rr)
      }

      function Oo(rr) {
        return "__ln" in rr
      }
      var ko, ho = class {
          constructor() {
            xW(this, "length", 0), xW(this, "head", null), xW(this, "tail", null)
          }
          get(rr) {
            if (rr >= this.length) throw new Error("Position outside of list range");
            let Wr = this.head;
            for (let or = 0; rr > or; or++) Wr = (null == Wr ? void 0 : Wr.next) || null;
            return Wr
          }
          addNode(rr) {
            const Wr = {
              value: rr,
              previous: null,
              next: null
            };
            if (rr.__ln = Wr, rr.previousSibling && Oo(rr.previousSibling)) {
              const or = rr.previousSibling.__ln.next;
              Wr.next = or, Wr.previous = rr.previousSibling.__ln, rr.previousSibling.__ln.next = Wr, or && (or.previous = Wr)
            } else if (rr.nextSibling && Oo(rr.nextSibling) && rr.nextSibling.__ln.previous) {
              const or = rr.nextSibling.__ln.previous;
              Wr.previous = or, Wr.next = rr.nextSibling.__ln, rr.nextSibling.__ln.previous = Wr, or && (or.next = Wr)
            } else this.head && (this.head.previous = Wr), Wr.next = this.head, this.head = Wr;
            null === Wr.next && (this.tail = Wr), this.length++
          }
          removeNode(rr) {
            const Wr = rr.__ln;
            this.head && (Wr.previous ? (Wr.previous.next = Wr.next, Wr.next ? Wr.next.previous = Wr.previous : this.tail = Wr.previous) : (this.head = Wr.next, this.head ? this.head.previous = null : this.tail = null), rr.__ln && delete rr.__ln, this.length--)
          }
        },
        co = (rr, Wr) => `${rr}@${Wr}`,
        bo = class {
          constructor() {
            xW(this, "frozen", !1), xW(this, "locked", !1), xW(this, "texts", []), xW(this, "attributes", []), xW(this, "attributeMap", new WeakMap), xW(this, "generatedAttributes", new WeakMap), xW(this, "removes", []), xW(this, "mapRemoves", new Set), xW(this, "movedMap", {}), xW(this, "addedSet", new Set), xW(this, "movedSet", new Set), xW(this, "droppedSet", new Set), xW(this, "removesSubTreeCache", new Set), xW(this, "mutationCb", void 0), xW(this, "blockClass", void 0), xW(this, "blockSelector", void 0), xW(this, "maskTextClass", void 0), xW(this, "maskTextSelector", void 0), xW(this, "inlineStylesheet", void 0), xW(this, "maskInputOptions", void 0), xW(this, "maskTextFn", void 0), xW(this, "maskInputFn", void 0), xW(this, "maskAllElementAttributes", void 0), xW(this, "maskAttributeFn", void 0), xW(this, "keepIframeSrcFn", void 0), xW(this, "recordCanvas", void 0), xW(this, "canvasMaskingConfigured", void 0), xW(this, "inlineImages", void 0), xW(this, "slimDOMOptions", void 0), xW(this, "dataURLOptions", void 0), xW(this, "doc", void 0), xW(this, "mirror", void 0), xW(this, "iframeManager", void 0), xW(this, "stylesheetManager", void 0), xW(this, "shadowDomManager", void 0), xW(this, "canvasManager", void 0), xW(this, "processedNodeManager", void 0), xW(this, "unattachedDoc", void 0), xW(this, "canvasManagerReleased", !1), xW(this, "processMutations", (rr => {
              rr.forEach(this.processMutation), this.emit()
            })), xW(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const rr = fr(),
                Wr = hr();
              try {
                this.processBufferedMutations()
              } finally {
                or = fr() - rr, mr = Wr, br > 0 || cr(or, null != mr ? mr : wr) || or > Hr.slowestBatchMs && (Hr.slowestBatchMs = or)
              }
              var or, mr
            })), xW(this, "processBufferedMutations", (() => {
              const rr = [],
                Wr = new Set,
                or = new ho,
                mr = rr => {
                  let Wr = rr,
                    or = -2;
                  for (; - 2 === or;) Wr = Wr && Wr.nextSibling, or = Wr && this.mirror.getId(Wr);
                  return or
                };
              let xr;
              const Vr = Vr => {
                var Zr;
                const dr = Ar.parentNode(Vr);
                if (!dr || !wo(Vr) || "TEXTAREA" === dr.tagName) return;
                if (this.isBlockedAtEmission(dr)) return;
                const Rr = ZW(dr) ? this.mirror.getId(fo(Vr)) : this.mirror.getId(dr),
                  gr = mr(Vr);
                if (-1 === Rr || -1 === gr) return or.addNode(Vr);
                null !== (Zr = xr) && void 0 !== Zr || (xr = {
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
                  onSerialize: rr => {
                    Fo(rr, this.mirror) && this.iframeManager.addIframe(rr), ao(rr, this.mirror) && this.stylesheetManager.trackLinkElement(rr), Co(rr) && !po(rr, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Ar.shadowRoot(rr), this.doc)
                  },
                  onIframeLoad: (rr, Wr) => {
                    this.iframeManager.attachIframe(rr, Wr), this.shadowDomManager.observeAttachShadow(rr)
                  },
                  onIframeListenerRegistered: (rr, Wr) => {
                    this.iframeManager.registerLoadListenerDisposer(rr, Wr)
                  },
                  onStylesheetLoad: (rr, Wr) => {
                    this.stylesheetManager.attachLinkElement(rr, Wr)
                  }
                });
                const Xr = oo(Vr, xr);
                Xr && (rr.push({
                  parentId: Rr,
                  nextId: gr,
                  node: Xr
                }), Wr.add(Xr.id))
              };
              for (const Rr of this.mapRemoves) this.mapRemoves.delete(Rr), this.mirror.removeNodeFromMap(Rr);
              for (const Rr of this.movedSet) to(this.removesSubTreeCache, Rr) && !this.movedSet.has(Ar.parentNode(Rr)) || Vr(Rr);
              for (const Rr of this.addedSet) eo(this.droppedSet, Rr) || to(this.removesSubTreeCache, Rr) ? eo(this.movedSet, Rr) ? Vr(Rr) : this.droppedSet.add(Rr) : Vr(Rr);
              let Zr = null;
              for (; or.length;) {
                let rr = null;
                if (Zr) {
                  const Wr = this.mirror.getId(Ar.parentNode(Zr.value)),
                    or = mr(Zr.value); - 1 !== Wr && -1 !== or && (rr = Zr)
                }
                if (!rr) {
                  let Wr = or.tail;
                  for (; Wr;) {
                    const or = Wr;
                    if (Wr = Wr.previous, or) {
                      const Wr = this.mirror.getId(Ar.parentNode(or.value));
                      if (-1 === mr(or.value)) continue;
                      if (-1 !== Wr) {
                        rr = or;
                        break
                      } {
                        const Wr = Ar.parentNode(or.value);
                        if (Wr && Wr.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const mr = Ar.host(Wr);
                          if (-1 !== this.mirror.getId(mr)) {
                            rr = or;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!rr) {
                  for (; or.head;) or.removeNode(or.head.value);
                  break
                }
                Zr = rr.previous, or.removeNode(rr.value), Vr(rr.value)
              }
              const dr = {
                texts: this.texts.filter((rr => !this.isBlockedAtEmission(rr.node))).map((rr => {
                  const Wr = rr.node,
                    or = Ar.parentNode(Wr);
                  return or && "TEXTAREA" === or.tagName && this.genTextAreaValueMutation(or), {
                    id: this.mirror.getId(Wr),
                    value: rr.value
                  }
                })).filter((rr => !Wr.has(rr.id))).filter((rr => this.mirror.has(rr.id))),
                attributes: this.attributes.filter((rr => !this.isBlockedAtEmission(rr.node))).map((rr => {
                  const {
                    attributes: Wr
                  } = rr;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Wr.style) {
                    const or = JSON.stringify(rr.styleDiff),
                      mr = JSON.stringify(rr._unchangedStyles);
                    Wr.style.length > or.length && (or + mr).split("var(").length === Wr.style.split("var(").length && (Wr.style = rr.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [mr, xr] of Object.entries(Wr))
                      if ("string" == typeof xr || null === xr) {
                        var or;
                        Wr[mr] = lW({
                          element: rr.node,
                          name: mr,
                          value: xr,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (or = this.generatedAttributes.get(rr.node)) || void 0 === or ? void 0 : or.has(mr)
                        })
                      } return {
                    id: this.mirror.getId(rr.node),
                    attributes: Wr
                  }
                })).filter((rr => !Wr.has(rr.id))).filter((rr => this.mirror.has(rr.id))),
                removes: this.removes,
                adds: rr
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (dr.texts.length || dr.attributes.length || dr.removes.length || dr.adds.length) && this.mutationCb(dr)
            })), xW(this, "bufferBelongsToIframe", (rr => this.doc === rr.contentDocument)), xW(this, "genTextAreaValueMutation", (rr => {
              let Wr = this.attributeMap.get(rr);
              Wr || (Wr = {
                node: rr,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Wr), this.attributeMap.set(rr, Wr));
              const or = Array.from(Ar.childNodes(rr), (rr => Ar.textContent(rr) || "")).join("");
              Wr.attributes.value = pW({
                element: rr,
                maskInputOptions: this.maskInputOptions,
                tagName: rr.tagName,
                type: FW(rr),
                value: or,
                maskInputFn: this.maskInputFn
              })
            })), xW(this, "processMutation", (rr => {
              if (!Ko(rr.target, this.mirror, this.slimDOMOptions)) switch (rr.type) {
                case "characterData": {
                  const Wr = Ar.textContent(rr.target);
                  po(rr.target, this.blockClass, this.blockSelector, !1) || Wr === rr.oldValue || this.texts.push({
                    value: sW(rr.target, this.maskTextClass, this.maskTextSelector, !0) && Wr ? this.maskTextFn ? this.maskTextFn(Wr, Do(rr.target)) : Wr.replace(/[\S]/g, "*") : Wr,
                    node: rr.target
                  });
                  break
                }
                case "attributes": {
                  var Wr;
                  const mr = rr.target,
                    xr = KW(mr.tagName),
                    Vr = rr.attributeName,
                    Zr = null !== (Wr = rr.attributeNamespace) && void 0 !== Wr ? Wr : null;
                  let dr = function(rr, Wr, or) {
                      if (!or) return Wr;
                      const mr = rr.getAttributeNodeNS(or, Wr);
                      if (mr) return mr.name;
                      if ("http://www.w3.org/1999/xlink" === or) return `xlink:${Wr}`;
                      if ("http://www.w3.org/XML/1998/namespace" === or) return `xml:${Wr}`;
                      if ("http://www.w3.org/2000/xmlns/" === or) return "xmlns" === Wr ? Wr : `xmlns:${Wr}`;
                      const xr = rr.lookupPrefix(or);
                      return xr ? `${xr}:${Wr}` : Wr
                    }(mr, Vr, Zr),
                    Rr = Zr ? mr.getAttributeNS(Zr, Vr) : rr.target.getAttribute(Vr);
                  if ("value" === dr) {
                    const rr = mr,
                      Wr = FW(rr);
                    Rr = pW({
                      element: rr,
                      maskInputOptions: this.maskInputOptions,
                      tagName: mr.tagName,
                      type: Wr,
                      value: Rr,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (po(rr.target, this.blockClass, this.blockSelector, !1) || Rr === rr.oldValue) return;
                  let gr = this.attributeMap.get(rr.target);
                  const Xr = "iframe" === xr && "src" === dr;
                  if (Xr && !this.keepIframeSrcFn(Rr) && mr.contentDocument) return;
                  if ("type" === dr && "input" === xr && "password" === (rr.oldValue || "").toLowerCase() && mr.setAttribute("data-rr-is-password", "true"), !uW(xr, dr)) {
                    var or;
                    gr || (gr = {
                      node: rr.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(gr), this.attributeMap.set(rr.target, gr));
                    const Wr = HW(this.doc, xr, KW(dr), Rr, mr, this.dataURLOptions);
                    if (Xr && !this.keepIframeSrcFn(Rr) && (dr = "rr_src"), gr.attributes[dr] = Wr, null === (or = this.generatedAttributes.get(rr.target)) || void 0 === or || or.delete(dr), "style" === dr) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (rr) {
                        this.unattachedDoc = this.doc
                      }
                      const Wr = this.unattachedDoc.createElement("span"),
                        or = mr.style;
                      rr.oldValue && (Wr.style.cssText = rr.oldValue);
                      for (const rr of Array.from(or)) {
                        const mr = or.getPropertyValue(rr),
                          xr = or.getPropertyPriority(rr);
                        mr !== Wr.style.getPropertyValue(rr) || xr !== Wr.style.getPropertyPriority(rr) ? gr.styleDiff[rr] = "" === xr ? mr : [mr, xr] : gr._unchangedStyles[rr] = [mr, xr]
                      }
                      for (const rr of Array.from(Wr.style)) "" === or.getPropertyValue(rr) && (gr.styleDiff[rr] = !1)
                    } else if ("open" === dr && "dialog" === xr) {
                      gr.attributes.rr_open_mode = mr.matches("dialog:modal") ? "modal" : "non-modal";
                      let Wr = this.generatedAttributes.get(rr.target);
                      Wr || (Wr = new Set, this.generatedAttributes.set(rr.target, Wr)), Wr.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (po(rr.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === rr.target.tagName) return void this.genTextAreaValueMutation(rr.target);
                  rr.addedNodes.forEach((Wr => this.genAdds(Wr, rr.target))), rr.removedNodes.forEach((Wr => {
                    const or = this.mirror.getId(Wr),
                      mr = ZW(rr.target) ? this.mirror.getId(Ar.host(rr.target)) : this.mirror.getId(rr.target);
                    po(rr.target, this.blockClass, this.blockSelector, !1) || Ko(Wr, this.mirror, this.slimDOMOptions) || ! function(rr, Wr) {
                      return -1 !== Wr.getId(rr)
                    }(Wr, this.mirror) || (this.addedSet.has(Wr) ? (Go(this.addedSet, Wr), this.droppedSet.add(Wr)) : this.addedSet.has(rr.target) && -1 === or || Lo(rr.target, this.mirror) || (this.movedSet.has(Wr) && this.movedMap[co(or, mr)] ? Go(this.movedSet, Wr) : (this.removes.push({
                      parentId: mr,
                      id: or,
                      isShadow: !(!ZW(rr.target) || !dW(rr.target)) || void 0
                    }), function(rr, Wr) {
                      const or = [rr];
                      for (; or.length;) {
                        const rr = or.pop();
                        Wr.has(rr) || (Wr.add(rr), Ar.childNodes(rr).forEach((rr => or.push(rr))))
                      }
                    }(Wr, this.removesSubTreeCache))), this.mapRemoves.add(Wr))
                  }))
              }
            })), xW(this, "genAdds", ((rr, Wr) => {
              if (!this.processedNodeManager.inOtherBuffer(rr, this)) {
                if (this.addedSet.has(rr)) return this.addedSet.delete(rr), void this.addedSet.add(rr);
                if (!this.movedSet.has(rr)) {
                  if (this.mirror.hasNode(rr)) {
                    if (Ko(rr, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(rr);
                    let or = null;
                    Wr && this.mirror.hasNode(Wr) && (or = this.mirror.getId(Wr)), or && -1 !== or && (this.movedMap[co(this.mirror.getId(rr), or)] = !0)
                  } else this.addedSet.add(rr), this.droppedSet.delete(rr);
                  if (!po(rr, this.blockClass, this.blockSelector, !1)) {
                    if (rr.nodeType === rr.TEXT_NODE) return;
                    const Wr = Ar.childNodes(rr);
                    for (let rr = 0, or = Wr.length; or > rr; rr++) {
                      const or = Wr[rr];
                      or && this.genAdds(or)
                    }
                    if (Co(rr)) {
                      const Wr = Ar.childNodes(Ar.shadowRoot(rr));
                      for (let or = 0, mr = Wr.length; mr > or; or++) {
                        const mr = Wr[or];
                        mr && (this.processedNodeManager.add(mr, this), this.genAdds(mr, rr))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(rr) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Wr => {
              this[Wr] = rr[Wr]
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
            for (const rr of this.mapRemoves) this.mapRemoves.delete(rr), this.mirror.removeNodeFromMap(rr)
          }
          isBlockedAtEmission(rr) {
            const Wr = this.blockClass,
              or = Wr && "string" != typeof Wr && (Wr.global || Wr.sticky) ? new RegExp(Wr) : null;
            for (; rr;) {
              if (or && (or.lastIndex = 0), po(rr, or || Wr, this.blockSelector, !0)) return !0;
              const mr = "getRootNode" in rr ? Ar.getRootNode(rr) : null;
              rr = (null == mr ? void 0 : mr.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Ar.host(mr) : null
            }
            return !1
          }
        };

      function Go(rr, Wr) {
        const or = [Wr];
        for (; or.length;) {
          const Wr = or.pop();
          if (rr.delete(Wr), Wr.nodeType === Wr.TEXT_NODE) continue;
          const mr = Ar.childNodes(Wr);
          for (let rr = 0, xr = mr.length; xr > rr; rr++) {
            const Wr = mr[rr];
            Wr && or.push(Wr)
          }
        }
      }

      function to(rr, Wr, or) {
        return 0 !== rr.size && function(rr, Wr) {
          const or = Ar.parentNode(Wr);
          return !!or && rr.has(or)
        }(rr, Wr)
      }

      function eo(rr, Wr) {
        if (0 === rr.size) return !1;
        let or = Ar.parentNode(Wr);
        for (; or;) {
          if (rr.has(or)) return !0;
          or = Ar.parentNode(or)
        }
        return !1
      }
      var Io = function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return ko ? function() {
            try {
              return rr(...arguments)
            } catch (rr) {
              if (ko && !0 === ko(rr, Wr)) return;
              throw rr
            }
          } : rr
        },
        vo = [];

      function Mo(rr) {
        try {
          if ("composedPath" in rr) {
            const Wr = rr.composedPath();
            if (Wr.length) return Wr[0]
          } else if ("path" in rr && rr.path.length) return rr.path[0]
        } catch (rr) {}
        return rr && rr.target
      }

      function Jo(rr, Wr) {
        const or = new bo;
        let mr;
        or.init(rr);
        try {
          mr = new(ar())(Io(or.processMutations.bind(or)));
          const xr = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return rr.attributeFilter && rr.attributeFilter.length > 0 && (xr.attributeFilter = rr.attributeFilter), mr.observe(Wr, xr), vo.push(or), {
            observer: mr,
            buffer: or
          }
        } catch (rr) {
          try {
            null == mr || mr.disconnect(), or.destroy(), or.reset()
          } catch (rr) {}
          throw rr
        }
      }

      function qo(rr) {
        let {
          scrollCb: Wr,
          doc: or,
          mirror: mr,
          blockClass: xr,
          blockSelector: Vr,
          sampling: Zr
        } = rr;
        const dr = new Map,
          Rr = rr => {
            const Zr = Mo(rr);
            if (!Zr || po(Zr, xr, Vr, !0)) return;
            const Rr = mr.getId(Zr);
            let gr, Xr;
            if (Zr === or && or.defaultView) {
              const rr = No(or.defaultView);
              gr = rr.left, Xr = rr.top
            } else gr = Zr.scrollLeft, Xr = Zr.scrollTop;
            const nr = `${gr},${Xr}`;
            dr.get(Rr) !== nr && (dr.set(Rr, nr), Wr({
              id: Rr,
              x: gr,
              y: Xr
            }))
          },
          gr = [Vo("scroll", Io(So(Io((rr => Rr(rr))), Zr.scroll || 100)), or)];
        return "onscrollend" in or && gr.push(Vo("scrollend", Io(Rr), or)), () => gr.forEach((rr => rr()))
      }

      function Ho(rr, Wr) {
        for (let or = vo.length - 1; or >= 0; or--) {
          const mr = vo[or];
          if (!mr) continue;
          let xr = mr.bufferBelongsToIframe(rr);
          !xr && Wr && Wr.has(mr.bufferDoc()) && (xr = !0), xr && (mr.reset(), vo.splice(or, 1))
        }
      }
      var uo = ["INPUT", "TEXTAREA", "SELECT"],
        To = new WeakMap;

      function Yo(rr) {
        return function rr(Wr, or) {
          if (jo("CSSGroupingRule") && Wr.parentRule instanceof CSSGroupingRule || jo("CSSMediaRule") && Wr.parentRule instanceof CSSMediaRule || jo("CSSSupportsRule") && Wr.parentRule instanceof CSSSupportsRule || jo("CSSConditionRule") && Wr.parentRule instanceof CSSConditionRule) {
            const mr = Array.from(Wr.parentRule.cssRules).indexOf(Wr);
            return or.unshift(mr), rr(Wr.parentRule, or)
          }
          if (Wr.parentStyleSheet) {
            const rr = Array.from(Wr.parentStyleSheet.cssRules).indexOf(Wr);
            or.unshift(rr)
          }
          return or
        }(rr, [])
      }

      function so(rr, Wr, or) {
        let mr, xr;
        return rr ? (rr.ownerNode ? mr = Wr.getId(rr.ownerNode) : xr = or.getId(rr), {
          styleId: xr,
          id: mr
        }) : {}
      }

      function yo(rr, Wr) {
        let {
          mirror: or,
          stylesheetManager: mr
        } = rr;
        var xr, Vr;
        let Zr = null;
        Zr = or.getId("#document" === Wr.nodeName ? Wr : Ar.host(Wr));
        const dr = "#document" === Wr.nodeName ? null === (xr = Wr.defaultView) || void 0 === xr ? void 0 : xr.Document : null === (Vr = Wr.ownerDocument) || void 0 === Vr || null === (Vr = Vr.defaultView) || void 0 === Vr ? void 0 : Vr.ShadowRoot,
          Rr = (null == dr ? void 0 : dr.prototype) ? Object.getOwnPropertyDescriptor(null == dr ? void 0 : dr.prototype, "adoptedStyleSheets") : void 0;
        return null !== Zr && -1 !== Zr && dr && Rr ? (Object.defineProperty(Wr, "adoptedStyleSheets", {
          configurable: Rr.configurable,
          enumerable: Rr.enumerable,
          get() {
            var rr;
            return null === (rr = Rr.get) || void 0 === rr ? void 0 : rr.call(this)
          },
          set(rr) {
            let Wr;
            try {
              var or;
              Wr = null === (or = Rr.set) || void 0 === or ? void 0 : or.call(this, rr)
            } catch (rr) {
              if (rr && "object" == typeof rr && "NotAllowedError" === rr.name) return;
              throw rr
            }
            if (null !== Zr && -1 !== Zr) try {
              mr.adoptStyleSheets(rr, Zr)
            } catch (rr) {}
            return Wr
          }
        }), Io((() => {
          Object.defineProperty(Wr, "adoptedStyleSheets", {
            configurable: Rr.configurable,
            enumerable: Rr.enumerable,
            get: Rr.get,
            set: Rr.set
          })
        }))) : () => {}
      }
      var io = new Set;

      function Po(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const or = rr.doc.defaultView;
        if (!or) return () => {};
        let xr, Vr;
        ! function(rr, Wr) {
          const {
            mutationCb: or,
            mousemoveCb: mr,
            mouseInteractionCb: xr,
            scrollCb: Vr,
            viewportResizeCb: Zr,
            inputCb: dr,
            mediaInteractionCb: Rr,
            styleSheetRuleCb: gr,
            styleDeclarationCb: Xr,
            canvasMutationCb: nr,
            fontCb: Sr,
            selectionCb: Er,
            customElementCb: Br
          } = rr;
          rr.mutationCb = function() {
            Wr.mutation && Wr.mutation(...arguments), or(...arguments)
          }, rr.mousemoveCb = function() {
            Wr.mousemove && Wr.mousemove(...arguments), mr(...arguments)
          }, rr.mouseInteractionCb = function() {
            Wr.mouseInteraction && Wr.mouseInteraction(...arguments), xr(...arguments)
          }, rr.scrollCb = function() {
            Wr.scroll && Wr.scroll(...arguments), Vr(...arguments)
          }, rr.viewportResizeCb = function() {
            Wr.viewportResize && Wr.viewportResize(...arguments), Zr(...arguments)
          }, rr.inputCb = function() {
            Wr.input && Wr.input(...arguments), dr(...arguments)
          }, rr.mediaInteractionCb = function() {
            Wr.mediaInteaction && Wr.mediaInteaction(...arguments), Rr(...arguments)
          }, rr.styleSheetRuleCb = function() {
            Wr.styleSheetRule && Wr.styleSheetRule(...arguments), gr(...arguments)
          }, rr.styleDeclarationCb = function() {
            Wr.styleDeclaration && Wr.styleDeclaration(...arguments), Xr(...arguments)
          }, rr.canvasMutationCb = function() {
            Wr.canvasMutation && Wr.canvasMutation(...arguments), nr(...arguments)
          }, rr.fontCb = function() {
            Wr.font && Wr.font(...arguments), Sr(...arguments)
          }, rr.selectionCb = function() {
            Wr.selection && Wr.selection(...arguments), Er(...arguments)
          }, rr.customElementCb = function() {
            Wr.customElement && Wr.customElement(...arguments), Br(...arguments)
          }
        }(rr, Wr);
        const Zr = [],
          dr = Io((() => {
            try {
              if (Vr) try {
                Vr.destroy(), Vr.reset()
              } finally {
                const rr = vo.indexOf(Vr); - 1 !== rr && vo.splice(rr, 1)
              }
              rr.shadowDomManager.resetForDoc(rr.doc), null == xr || xr.disconnect()
            } finally {
              go(Zr)
            }
          })),
          nr = (rr, Wr) => {
            const or = Io((() => {
              try {
                return Wr()
              } catch (Wr) {
                throw io.add(rr), Wr
              }
            }))();
            "function" == typeof or && Zr.push(or)
          };
        try {
          if (rr.recordDOM && nr("mutation", (() => {
              const Wr = Jo(rr, rr.doc);
              xr = Wr.observer, Vr = Wr.buffer
            })), nr("move", (() => function(rr) {
              let {
                mousemoveCb: Wr,
                sampling: or,
                doc: mr,
                mirror: xr
              } = rr;
              if (!1 === or.mousemove) return () => {};
              const Vr = "number" == typeof or.mousemove ? or.mousemove : 50,
                Zr = "number" == typeof or.mousemoveCallback ? or.mousemoveCallback : 500;
              let dr, gr = [];
              const Xr = So(Io((rr => {
                  const or = Date.now() - dr;
                  Wr(gr.map((rr => (rr.timeOffset -= or, rr))), rr), gr = [], dr = null
                })), Zr),
                nr = Io(So(Io((rr => {
                  const Wr = Mo(rr),
                    {
                      clientX: or,
                      clientY: mr
                    } = Qo(rr) ? rr.changedTouches[0] : rr;
                  dr || (dr = Bo()), gr.push({
                    x: or,
                    y: mr,
                    id: xr.getId(Wr),
                    timeOffset: Bo() - dr
                  }), Xr("undefined" != typeof DragEvent && rr instanceof DragEvent ? Rr.Drag : rr instanceof MouseEvent ? Rr.MouseMove : Rr.TouchMove)
                })), Vr, {
                  trailing: !1
                })),
                Sr = [Vo("mousemove", nr, mr), Vo("touchmove", nr, mr), Vo("drag", nr, mr)];
              return Io((() => {
                Sr.forEach((rr => rr()))
              }))
            }(rr))), nr("mouseInteraction", (() => function(rr) {
              let {
                mouseInteractionCb: Wr,
                doc: or,
                mirror: xr,
                blockClass: Vr,
                blockSelector: Zr,
                sampling: dr
              } = rr;
              if (!1 === dr.mouseInteraction) return () => {};
              const Rr = !0 === dr.mouseInteraction || void 0 === dr.mouseInteraction ? {} : dr.mouseInteraction,
                nr = [];
              let Sr = null;
              return Object.keys(gr).filter((rr => Number.isNaN(Number(rr)) && !rr.endsWith("_Departed") && !1 !== Rr[rr])).forEach((rr => {
                let dr = KW(rr);
                const Rr = (rr => or => {
                  const dr = Mo(or);
                  if (po(dr, Vr, Zr, !0)) return;
                  let Rr = null,
                    nr = rr;
                  if ("pointerType" in or) {
                    switch (or.pointerType) {
                      case "mouse":
                        Rr = Xr.Mouse;
                        break;
                      case "touch":
                        Rr = Xr.Touch;
                        break;
                      case "pen":
                        Rr = Xr.Pen
                    }
                    Rr === Xr.Touch && (gr[rr] === gr.MouseDown ? nr = "TouchStart" : gr[rr] === gr.MouseUp && (nr = "TouchEnd"))
                  } else Qo(or) && (Rr = Xr.Touch);
                  null !== Rr ? (Sr = Rr, (nr.startsWith("Touch") && Rr === Xr.Touch || nr.startsWith("Mouse") && Rr === Xr.Mouse) && (Rr = null)) : gr[rr] === gr.Click && (Rr = Sr, Sr = null);
                  const Er = Qo(or) ? or.changedTouches[0] : or;
                  if (!Er) return;
                  const Br = xr.getId(dr),
                    {
                      clientX: Nr,
                      clientY: Ur
                    } = Er;
                  Io(Wr)(mr({
                    type: gr[nr],
                    id: Br,
                    x: Nr,
                    y: Ur
                  }, null !== Rr && {
                    pointerType: Rr
                  }))
                })(rr);
                if (window.PointerEvent) switch (gr[rr]) {
                  case gr.MouseDown:
                  case gr.MouseUp:
                    dr = dr.replace("mouse", "pointer");
                    break;
                  case gr.TouchStart:
                  case gr.TouchEnd:
                    return
                }
                nr.push(Vo(dr, Rr, or))
              })), Io((() => {
                nr.forEach((rr => rr()))
              }))
            }(rr))), nr("scroll", (() => qo(rr))), nr("viewportResize", (() => function(rr, Wr) {
              let {
                viewportResizeCb: or
              } = rr, {
                win: mr
              } = Wr, xr = -1, Vr = -1;
              return Vo("resize", Io(So(Io((() => {
                const rr = Uo(),
                  Wr = zo();
                xr === rr && Vr === Wr || (or({
                  width: Number(Wr),
                  height: Number(rr)
                }), xr = rr, Vr = Wr)
              })), 200)), mr)
            }(rr, {
              win: or
            }))), nr("input", (() => function(rr) {
              let {
                inputCb: Wr,
                doc: or,
                mirror: xr,
                blockClass: Vr,
                blockSelector: Zr,
                ignoreClass: dr,
                ignoreSelector: Rr,
                maskInputOptions: gr,
                maskInputFn: Xr,
                sampling: nr,
                userTriggeredOnInput: Sr
              } = rr;

              function Er(rr) {
                let Wr = Mo(rr);
                const mr = rr.isTrusted,
                  xr = or.defaultView;
                if (Wr && xr && !(Wr instanceof xr.HTMLElement)) return;
                const nr = Wr && Wr.tagName;
                if (Wr && "OPTION" === nr && (Wr = Ar.parentElement(Wr)), !Wr || !nr || 0 > uo.indexOf(nr) || po(Wr, Vr, Zr, !0)) return;
                if (Wr.classList.contains(dr) || Rr && Wr.matches(Rr)) return;
                let Er = Wr.value,
                  Nr = !1;
                const Ur = FW(Wr) || "";
                "radio" === Ur || "checkbox" === Ur ? Nr = Wr.checked : (gr[nr.toLowerCase()] || gr[Ur]) && (Er = pW({
                  element: Wr,
                  maskInputOptions: gr,
                  tagName: nr,
                  type: Ur,
                  value: Er,
                  maskInputFn: Xr
                })), Br(Wr, Sr ? {
                  text: Er,
                  isChecked: Nr,
                  userTriggered: mr
                } : {
                  text: Er,
                  isChecked: Nr
                });
                const zr = Wr.name;
                "radio" === Ur && zr && Nr && or.querySelectorAll(`input[type="radio"][name="${zr}"]`).forEach((rr => {
                  if (rr !== Wr) {
                    const Wr = rr.value;
                    Br(rr, Sr ? {
                      text: Wr,
                      isChecked: !Nr,
                      userTriggered: !1
                    } : {
                      text: Wr,
                      isChecked: !Nr
                    })
                  }
                }))
              }

              function Br(rr, or) {
                const Vr = To.get(rr);
                if (!Vr || Vr.text !== or.text || Vr.isChecked !== or.isChecked) {
                  To.set(rr, or);
                  const Vr = xr.getId(rr);
                  Io(Wr)(mr(mr({}, or), {}, {
                    id: Vr
                  }))
                }
              }
              const Nr = ("last" === nr.input ? ["change"] : ["input", "change"]).map((rr => Vo(rr, Io(Er), or))),
                Ur = or.defaultView;
              if (!Ur) return () => {
                Nr.forEach((rr => rr()))
              };
              const zr = Ur.Object.getOwnPropertyDescriptor(Ur.HTMLInputElement.prototype, "value");
              return zr && zr.set && Nr.push(...[
                [Ur.HTMLInputElement.prototype, "value"],
                [Ur.HTMLInputElement.prototype, "checked"],
                [Ur.HTMLSelectElement.prototype, "value"],
                [Ur.HTMLTextAreaElement.prototype, "value"],
                [Ur.HTMLSelectElement.prototype, "selectedIndex"],
                [Ur.HTMLOptionElement.prototype, "selected"]
              ].map((rr => Eo(rr[0], rr[1], {
                set() {
                  Io(Er)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Ur)))), Io((() => {
                go(Nr)
              }))
            }(rr))), nr("mediaInteraction", (() => function(rr) {
              let {
                mediaInteractionCb: Wr,
                blockClass: or,
                blockSelector: mr,
                mirror: xr,
                sampling: Vr,
                doc: Zr
              } = rr;
              const dr = Io((rr => So(Io((Vr => {
                  const Zr = Mo(Vr);
                  if (!Zr || po(Zr, or, mr, !0)) return;
                  const {
                    currentTime: dr,
                    volume: Rr,
                    muted: gr,
                    playbackRate: Xr,
                    loop: nr
                  } = Zr;
                  Wr({
                    type: rr,
                    id: xr.getId(Zr),
                    currentTime: dr,
                    volume: Rr,
                    muted: gr,
                    playbackRate: Xr,
                    loop: nr
                  })
                })), Vr.media || 500))),
                Rr = [Vo("play", dr(Sr.Play), Zr), Vo("pause", dr(Sr.Pause), Zr), Vo("seeked", dr(Sr.Seeked), Zr), Vo("volumechange", dr(Sr.VolumeChange), Zr), Vo("ratechange", dr(Sr.RateChange), Zr)];
              return Io((() => {
                Rr.forEach((rr => rr()))
              }))
            }(rr))), rr.recordDOM) {
            const Wr = function(rr) {
              const Wr = new Map,
                or = new Set;
              let mr = !0;
              const xr = rr => {
                  if (mr) try {
                    rr()
                  } catch (rr) {}
                },
                Vr = rr => {
                  var or;
                  const mr = Wr.get(rr);
                  if (mr) {
                    for (; null === (or = mr[0]) || void 0 === or ? void 0 : or.ready;) {
                      const rr = mr.shift();
                      (null == rr ? void 0 : rr.emit) && xr(rr.emit)
                    }
                    0 === mr.length && Wr.delete(rr)
                  }
                };
              return {
                queueMutation(rr, or) {
                  if (!rr) return void xr(or);
                  const mr = Wr.get(rr);
                  mr ? (mr.push({
                    emit: or,
                    ready: !0
                  }), Vr(rr)) : xr(or)
                },
                queuePendingMutation(Zr, dr, Rr) {
                  if (!mr) return () => {};
                  let gr = Wr.get(Zr);
                  gr || (gr = [], Wr.set(Zr, gr));
                  const Xr = {
                    emit: dr,
                    ready: !1
                  };
                  gr.push(Xr);
                  let nr, Sr = !1,
                    Er = !1;
                  const Br = () => {
                    Sr || Er || (Sr = !0, void 0 !== nr && or.delete(nr), Xr.ready = !0, Xr.emit = void 0, Vr(Zr))
                  };
                  try {
                    nr = rr.setTimeout(Br, 5e3), Sr || Er ? rr.clearTimeout(nr) : or.add(nr)
                  } catch (rr) {
                    Br()
                  }
                  return Wr => {
                    !Er && mr && (Er = !0, void 0 !== nr && (rr.clearTimeout(nr), or.delete(nr)), Sr ? Wr && xr(Rr) : (Xr.ready = !0, Wr || (Xr.emit = void 0), Vr(Zr)))
                  }
                },
                reset() {
                  mr = !1, or.forEach((Wr => rr.clearTimeout(Wr))), or.clear(), Wr.clear()
                }
              }
            }(or);
            Zr.push(Wr.reset), nr("styleSheet", (() => function(rr, Wr) {
              let {
                styleSheetRuleCb: or,
                mirror: mr,
                stylesheetManager: xr
              } = rr, {
                win: Vr,
                mutationQueue: Zr
              } = Wr;
              if (!Vr.CSSStyleSheet || !Vr.CSSStyleSheet.prototype) return () => {};
              const dr = Vr.CSSStyleSheet.prototype.insertRule;
              Vr.CSSStyleSheet.prototype.insertRule = new Proxy(dr, {
                apply: Io(((rr, Wr, Vr) => {
                  const [dr] = Vr, Rr = rr.apply(Wr, Vr);
                  xr.onCssomSheetMutation(Wr);
                  const {
                    id: gr,
                    styleId: Xr
                  } = so(Wr, mr, xr.styleMirror);
                  return (gr && -1 !== gr || Xr && -1 !== Xr) && Zr.queueMutation(Wr, (() => or({
                    id: gr,
                    styleId: Xr,
                    adds: [{
                      rule: dr,
                      index: Rr
                    }]
                  }))), Rr
                }), "host")
              }), Vr.CSSStyleSheet.prototype.addRule = function(rr, Wr) {
                let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Vr.CSSStyleSheet.prototype.insertRule.apply(this, [`${rr} { ${Wr} }`, or])
              };
              const Rr = Vr.CSSStyleSheet.prototype.deleteRule;
              let gr, Xr;
              Vr.CSSStyleSheet.prototype.deleteRule = new Proxy(Rr, {
                apply: Io(((rr, Wr, Vr) => {
                  const [dr] = Vr, Rr = rr.apply(Wr, Vr);
                  xr.onCssomSheetMutation(Wr);
                  const {
                    id: gr,
                    styleId: Xr
                  } = so(Wr, mr, xr.styleMirror);
                  return (gr && -1 !== gr || Xr && -1 !== Xr) && Zr.queueMutation(Wr, (() => or({
                    id: gr,
                    styleId: Xr,
                    removes: [{
                      index: dr
                    }]
                  }))), Rr
                }), "host")
              }), Vr.CSSStyleSheet.prototype.removeRule = function(rr) {
                return Vr.CSSStyleSheet.prototype.deleteRule.apply(this, [rr])
              }, Vr.CSSStyleSheet.prototype.replace && (gr = Vr.CSSStyleSheet.prototype.replace, Vr.CSSStyleSheet.prototype.replace = new Proxy(gr, {
                apply: Io(((rr, Wr, Vr) => {
                  const [dr] = Vr, Rr = rr.apply(Wr, Vr);
                  try {
                    const rr = null == Rr ? void 0 : Rr.then;
                    if (Wr.ownerNode || !Rr || "function" != typeof rr) return Rr;
                    xr.onCssomSheetMutation(Wr);
                    const {
                      id: Vr,
                      styleId: gr
                    } = so(Wr, mr, xr.styleMirror);
                    if (!(Vr && -1 !== Vr || gr && -1 !== gr)) return Rr;
                    const Xr = Zr.queuePendingMutation(Wr, (() => or({
                      id: Vr,
                      styleId: gr,
                      replace: dr
                    })), (() => {
                      const rr = nW(Wr);
                      null !== rr && or({
                        id: Vr,
                        styleId: gr,
                        replace: rr
                      })
                    }));
                    try {
                      rr.call(Rr, (() => Xr(!0)), (() => Xr(!1)))
                    } catch (or) {
                      Xr(!1)
                    }
                  } catch (or) {}
                  return Rr
                }), "host")
              })), Vr.CSSStyleSheet.prototype.replaceSync && (Xr = Vr.CSSStyleSheet.prototype.replaceSync, Vr.CSSStyleSheet.prototype.replaceSync = new Proxy(Xr, {
                apply: Io(((rr, Wr, Vr) => {
                  const [dr] = Vr, Rr = rr.apply(Wr, Vr);
                  xr.onCssomSheetMutation(Wr);
                  const {
                    id: gr,
                    styleId: Xr
                  } = so(Wr, mr, xr.styleMirror);
                  return (gr && -1 !== gr || Xr && -1 !== Xr) && Zr.queueMutation(Wr, (() => or({
                    id: gr,
                    styleId: Xr,
                    replaceSync: dr
                  }))), Rr
                }), "host")
              }));
              const nr = {};
              rm("CSSGroupingRule") ? nr.CSSGroupingRule = Vr.CSSGroupingRule : (rm("CSSMediaRule") && (nr.CSSMediaRule = Vr.CSSMediaRule), rm("CSSConditionRule") && (nr.CSSConditionRule = Vr.CSSConditionRule), rm("CSSSupportsRule") && (nr.CSSSupportsRule = Vr.CSSSupportsRule));
              const Sr = {};
              return Object.entries(nr).forEach((rr => {
                let [Wr, Vr] = rr;
                Sr[Wr] = {
                  insertRule: Vr.prototype.insertRule,
                  deleteRule: Vr.prototype.deleteRule
                }, Vr.prototype.insertRule = new Proxy(Sr[Wr].insertRule, {
                  apply: Io(((rr, Wr, Vr) => {
                    const [dr] = Vr, Rr = rr.apply(Wr, Vr);
                    xr.onCssomSheetMutation(Wr.parentStyleSheet);
                    const {
                      id: gr,
                      styleId: Xr
                    } = so(Wr.parentStyleSheet, mr, xr.styleMirror);
                    if (Wr.parentStyleSheet && (gr && -1 !== gr || Xr && -1 !== Xr)) {
                      const rr = [...Yo(Wr), Rr];
                      Zr.queueMutation(Wr.parentStyleSheet, (() => or({
                        id: gr,
                        styleId: Xr,
                        adds: [{
                          rule: dr,
                          index: rr
                        }]
                      })))
                    }
                    return Rr
                  }), "host")
                }), Vr.prototype.deleteRule = new Proxy(Sr[Wr].deleteRule, {
                  apply: Io(((rr, Wr, Vr) => {
                    const [dr] = Vr, Rr = rr.apply(Wr, Vr);
                    xr.onCssomSheetMutation(Wr.parentStyleSheet);
                    const {
                      id: gr,
                      styleId: Xr
                    } = so(Wr.parentStyleSheet, mr, xr.styleMirror);
                    if (Wr.parentStyleSheet && (gr && -1 !== gr || Xr && -1 !== Xr)) {
                      const rr = [...Yo(Wr), dr];
                      Zr.queueMutation(Wr.parentStyleSheet, (() => or({
                        id: gr,
                        styleId: Xr,
                        removes: [{
                          index: rr
                        }]
                      })))
                    }
                    return Rr
                  }), "host")
                })
              })), Io((() => {
                Vr.CSSStyleSheet.prototype.insertRule = dr, Vr.CSSStyleSheet.prototype.deleteRule = Rr, gr && (Vr.CSSStyleSheet.prototype.replace = gr), Xr && (Vr.CSSStyleSheet.prototype.replaceSync = Xr), Object.entries(nr).forEach((rr => {
                  let [Wr, or] = rr;
                  or.prototype.insertRule = Sr[Wr].insertRule, or.prototype.deleteRule = Sr[Wr].deleteRule
                }))
              }))
            }(rr, {
              win: or,
              mutationQueue: Wr
            }))), nr("adoptedStyleSheet", (() => yo(rr, rr.doc))), nr("styleDeclaration", (() => function(rr, Wr) {
              let {
                styleDeclarationCb: or,
                mirror: mr,
                ignoreCSSAttributes: xr,
                stylesheetManager: Vr
              } = rr, {
                win: Zr,
                mutationQueue: dr
              } = Wr;
              const Rr = Zr.CSSStyleDeclaration.prototype.setProperty;
              Zr.CSSStyleDeclaration.prototype.setProperty = new Proxy(Rr, {
                apply: Io(((rr, Wr, Zr) => {
                  var Rr;
                  const [gr, Xr, nr] = Zr, Sr = rr.apply(Wr, Zr);
                  if (xr.has(gr)) return Sr;
                  const Er = null === (Rr = Wr.parentRule) || void 0 === Rr ? void 0 : Rr.parentStyleSheet;
                  Vr.onCssomSheetMutation(Er);
                  const {
                    id: Br,
                    styleId: Nr
                  } = so(Er, mr, Vr.styleMirror);
                  if (Br && -1 !== Br || Nr && -1 !== Nr) {
                    const rr = Yo(Wr.parentRule);
                    dr.queueMutation(Er, (() => or({
                      id: Br,
                      styleId: Nr,
                      set: {
                        property: gr,
                        value: Xr,
                        priority: nr
                      },
                      index: rr
                    })))
                  }
                  return Sr
                }), "host")
              });
              const gr = Zr.CSSStyleDeclaration.prototype.removeProperty;
              return Zr.CSSStyleDeclaration.prototype.removeProperty = new Proxy(gr, {
                apply: Io(((rr, Wr, Zr) => {
                  var Rr;
                  const [gr] = Zr, Xr = rr.apply(Wr, Zr);
                  if (xr.has(gr)) return Xr;
                  const nr = null === (Rr = Wr.parentRule) || void 0 === Rr ? void 0 : Rr.parentStyleSheet;
                  Vr.onCssomSheetMutation(nr);
                  const {
                    id: Sr,
                    styleId: Er
                  } = so(nr, mr, Vr.styleMirror);
                  if (Sr && -1 !== Sr || Er && -1 !== Er) {
                    const rr = Yo(Wr.parentRule);
                    dr.queueMutation(nr, (() => or({
                      id: Sr,
                      styleId: Er,
                      remove: {
                        property: gr
                      },
                      index: rr
                    })))
                  }
                  return Xr
                }), "host")
              }), Io((() => {
                Zr.CSSStyleDeclaration.prototype.setProperty = Rr, Zr.CSSStyleDeclaration.prototype.removeProperty = gr
              }))
            }(rr, {
              win: or,
              mutationQueue: Wr
            }))), rr.collectFonts && nr("font", (() => function(rr) {
              let {
                fontCb: Wr,
                doc: or
              } = rr;
              const mr = or.defaultView;
              if (!mr) return () => {};
              const xr = [],
                Vr = new WeakMap,
                Zr = mr.FontFace;
              mr.FontFace = function(rr, Wr, or) {
                const mr = new Zr(rr, Wr, or);
                return Vr.set(mr, {
                  family: rr,
                  buffer: "string" != typeof Wr,
                  descriptors: or,
                  fontSource: "string" == typeof Wr ? Wr : JSON.stringify(Array.from(new Uint8Array(Wr)))
                }), mr
              };
              const dr = Cr(or.fonts, "add", (function(rr) {
                return function(or) {
                  return setTimeout(Io((() => {
                    const rr = Vr.get(or);
                    rr && (Wr(rr), Vr.delete(or))
                  })), 0), rr.apply(this, [or])
                }
              }));
              return xr.push((() => {
                mr.FontFace = Zr
              })), xr.push(dr), Io((() => {
                xr.forEach((rr => rr()))
              }))
            }(rr)))
          }
          nr("selection", (() => function(rr) {
            const {
              doc: Wr,
              mirror: or,
              blockClass: mr,
              blockSelector: xr,
              selectionCb: Vr
            } = rr;
            let Zr = !0;
            const dr = Io((() => {
              const rr = Wr.getSelection();
              if (!rr || Zr && (null == rr ? void 0 : rr.isCollapsed)) return;
              Zr = rr.isCollapsed || !1;
              const dr = [],
                Rr = rr.rangeCount || 0;
              for (let Wr = 0; Rr > Wr; Wr++) {
                const {
                  startContainer: Vr,
                  startOffset: Zr,
                  endContainer: Rr,
                  endOffset: gr
                } = rr.getRangeAt(Wr);
                po(Vr, mr, xr, !0) || po(Rr, mr, xr, !0) || dr.push({
                  start: or.getId(Vr),
                  startOffset: Zr,
                  end: or.getId(Rr),
                  endOffset: gr
                })
              }
              Vr({
                zS: dr
              })
            }));
            return dr(), Vo("selectionchange", dr)
          }(rr))), nr("customElement", (() => function(rr) {
            let {
              doc: Wr,
              customElementCb: or
            } = rr;
            const mr = Wr.defaultView;
            return mr && mr.customElements ? Cr(mr.customElements, "define", (function(rr) {
              return function(Wr, mr, xr) {
                try {
                  or({
                    define: {
                      name: Wr
                    }
                  })
                } catch (rr) {
                  console.warn(`Custom element callback failed for ${Wr}`)
                }
                return rr.apply(this, [Wr, mr, xr])
              }
            })) : () => {}
          }(rr)));
          for (const Wr of rr.plugins) nr(`plugin:${Wr.name}`, (() => Wr.observer(Wr.callback, or, Wr.options)))
        } catch (rr) {
          try {
            dr()
          } catch (rr) {}
          throw rr
        }
        return dr
      }

      function jo(rr) {
        return void 0 !== window[rr]
      }

      function rm(rr) {
        return Boolean(void 0 !== window[rr] && window[rr].prototype && "insertRule" in window[rr].prototype && "deleteRule" in window[rr].prototype)
      }
      var Wm = class {
          constructor(rr) {
            xW(this, "generateIdFn", void 0), xW(this, "iframeRemoteIdToLocalIdMap", new WeakMap), xW(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = rr
          }
          getId(rr, Wr, or, mr) {
            if (0 > Wr) return Wr;
            const xr = or || this.getRemoteIdToLocalIdMap(rr),
              Vr = mr || this.getLocalIdToRemoteIdMap(rr);
            let Zr = xr.get(Wr);
            return void 0 === Zr && (Zr = this.generateIdFn(), xr.set(Wr, Zr), Vr.set(Zr, Wr)), Zr
          }
          getIds(rr, Wr) {
            const or = this.getRemoteIdToLocalIdMap(rr),
              mr = this.getLocalIdToRemoteIdMap(rr);
            return Wr.map((Wr => this.getId(rr, Wr, or, mr)))
          }
          getRemoteId(rr, Wr, or) {
            var mr;
            return "number" != typeof Wr || 0 > Wr ? Wr : null !== (mr = (or || this.getLocalIdToRemoteIdMap(rr)).get(Wr)) && void 0 !== mr ? mr : -1
          }
          getRemoteIds(rr, Wr) {
            const or = this.getLocalIdToRemoteIdMap(rr);
            return Wr.map((Wr => this.getRemoteId(rr, Wr, or)))
          }
          reset(rr) {
            if (!rr) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(rr), this.iframeLocalIdToRemoteIdMap.delete(rr)
          }
          getRemoteIdToLocalIdMap(rr) {
            let Wr = this.iframeRemoteIdToLocalIdMap.get(rr);
            return Wr || (Wr = new Map, this.iframeRemoteIdToLocalIdMap.set(rr, Wr)), Wr
          }
          getLocalIdToRemoteIdMap(rr) {
            let Wr = this.iframeLocalIdToRemoteIdMap.get(rr);
            return Wr || (Wr = new Map, this.iframeLocalIdToRemoteIdMap.set(rr, Wr)), Wr
          }
        },
        om = class {
          constructor(rr) {
            xW(this, "iframes", new WeakMap), xW(this, "crossOriginIframeMap", new WeakMap), xW(this, "crossOriginIframeMirror", new Wm(GW)), xW(this, "crossOriginIframeStyleMirror", void 0), xW(this, "crossOriginIframeRootIdMap", new WeakMap), xW(this, "mirror", void 0), xW(this, "mutationCb", void 0), xW(this, "wrappedEmit", void 0), xW(this, "loadListener", void 0), xW(this, "pageHideListener", void 0), xW(this, "stylesheetManager", void 0), xW(this, "recordCrossOriginIframes", void 0), xW(this, "messageHandler", void 0), xW(this, "nestedIframeListeners", new Map), xW(this, "attachedWindows", new WeakMap), xW(this, "attachedDocuments", new WeakMap), xW(this, "attachedIframes", new Map), xW(this, "loadListenerDisposers", new WeakMap), xW(this, "iframeElementsById", new Map), xW(this, "pageHideHandlers", new WeakMap), this.mutationCb = rr.mutationCb, this.wrappedEmit = rr.wrappedEmit, this.stylesheetManager = rr.stylesheetManager, this.recordCrossOriginIframes = rr.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Wm(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = rr.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(rr) {
            this.iframes.set(rr, !0), rr.contentWindow && this.crossOriginIframeMap.set(rr.contentWindow, rr)
          }
          registerLoadListenerDisposer(rr, Wr) {
            let or = this.loadListenerDisposers.get(rr);
            or || (or = new Set, this.loadListenerDisposers.set(rr, or)), or.add(Wr);
            const mr = this.mirror.getId(rr); - 1 !== mr && this.iframeElementsById.set(mr, rr)
          }
          getIframeElementById(rr) {
            var Wr, or, mr;
            return null !== (Wr = null !== (or = null === (mr = this.attachedIframes.get(rr)) || void 0 === mr ? void 0 : mr.element) && void 0 !== or ? or : this.iframeElementsById.get(rr)) && void 0 !== Wr ? Wr : null
          }
          forgetIframeId(rr) {
            this.attachedIframes.delete(rr), this.iframeElementsById.delete(rr)
          }
          disposeLoadListeners(rr) {
            const Wr = this.loadListenerDisposers.get(rr);
            Wr && (Wr.forEach((rr => Ro(rr))), this.loadListenerDisposers.delete(rr))
          }
          removePageHideListener(rr) {
            const Wr = this.pageHideHandlers.get(rr);
            Wr && (Wr.forEach((rr => {
              let {
                win: Wr,
                handler: or
              } = rr;
              Zo(Wr, "pagehide", or)
            })), this.pageHideHandlers.delete(rr))
          }
          addLoadListener(rr) {
            this.loadListener = rr
          }
          addPageHideListener(rr) {
            this.pageHideListener = rr
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(rr, Wr) {
            const or = this.mirror.getId(rr);
            return this.attachedIframes.set(or, {
              element: rr,
              content: Wr
            }), or
          }
          attachIframe(rr, Wr) {
            var or;
            const mr = this.trackIframeContent(rr, Wr);
            if (rr.contentDocument) {
              let Wr = this.attachedDocuments.get(rr);
              Wr || (Wr = new Set, this.attachedDocuments.set(rr, Wr)), Wr.add(rr.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: mr,
                nextId: null,
                node: Wr
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const xr = rr.contentWindow;
            if (this.recordCrossOriginIframes && xr && !this.nestedIframeListeners.has(xr)) {
              const Wr = this.handleMessage.bind(this);
              Ro((() => {
                xr.addEventListener("message", Wr), this.nestedIframeListeners.set(xr, Wr);
                let or = this.attachedWindows.get(rr);
                or || (or = new Set, this.attachedWindows.set(rr, or)), or.add(xr)
              }))
            }
            Ro((() => {
              const Wr = rr.contentWindow;
              if (!Wr) return;
              let or = this.pageHideHandlers.get(rr);
              if (or)
                for (const rr of or)
                  if (rr.win === Wr) return;
              const mr = () => {
                var Wr;
                null === (Wr = this.pageHideListener) || void 0 === Wr || Wr.call(this, rr), rr.contentDocument && this.mirror.removeNodeFromMap(rr.contentDocument)
              };
              Wr.addEventListener("pagehide", mr), or || (or = new Set, this.pageHideHandlers.set(rr, or)), or.add({
                win: Wr,
                handler: mr
              })
            })), null === (or = this.loadListener) || void 0 === or || or.call(this, rr), rr.contentDocument && rr.contentDocument.adoptedStyleSheets && rr.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(rr.contentDocument.adoptedStyleSheets, this.mirror.getId(rr.contentDocument))
          }
          handleMessage(rr) {
            const Wr = rr;
            if ("rrweb" !== Wr.data.type || Wr.origin !== Wr.data.origin) return;
            if (!rr.source) return;
            const or = this.crossOriginIframeMap.get(rr.source);
            if (!or) return;
            const mr = this.transformCrossOriginEvent(or, Wr.data.event);
            mr && this.wrappedEmit(mr, Wr.data.isCheckout)
          }
          transformCrossOriginEvent(rr, Wr) {
            switch (Wr.type) {
              case dr.FullSnapshot: {
                this.crossOriginIframeMirror.reset(rr), this.crossOriginIframeStyleMirror.reset(rr), this.replaceIdOnNode(Wr.data.node, rr);
                const or = Wr.data.node.id;
                return this.crossOriginIframeRootIdMap.set(rr, or), this.patchRootIdOnNode(Wr.data.node, or), this.trackIframeContent(rr, Wr.data.node), {
                  timestamp: Wr.timestamp,
                  type: dr.IncrementalSnapshot,
                  data: {
                    source: Rr.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(rr),
                      nextId: null,
                      node: Wr.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case dr.Meta:
              case dr.Load:
              case dr.DomContentLoaded:
                return !1;
              case dr.Plugin:
                return Wr;
              case dr.Custom:
                return this.replaceIds(Wr.data.payload, rr, ["id", "parentId", "previousId", "nextId"]), Wr;
              case dr.IncrementalSnapshot:
                switch (Wr.data.source) {
                  case Rr.Mutation:
                    return Wr.data.adds.forEach((Wr => {
                      this.replaceIds(Wr, rr, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Wr.node, rr);
                      const or = this.crossOriginIframeRootIdMap.get(rr);
                      or && this.patchRootIdOnNode(Wr.node, or)
                    })), Wr.data.removes.forEach((Wr => {
                      this.replaceIds(Wr, rr, ["parentId", "id"])
                    })), Wr.data.attributes.forEach((Wr => {
                      this.replaceIds(Wr, rr, ["id"])
                    })), Wr.data.texts.forEach((Wr => {
                      this.replaceIds(Wr, rr, ["id"])
                    })), Wr;
                  case Rr.Drag:
                  case Rr.TouchMove:
                  case Rr.MouseMove:
                    return Wr.data.positions.forEach((Wr => {
                      this.replaceIds(Wr, rr, ["id"])
                    })), Wr;
                  case Rr.ViewportResize:
                    return !1;
                  case Rr.MediaInteraction:
                  case Rr.MouseInteraction:
                  case Rr.Scroll:
                  case Rr.CanvasMutation:
                  case Rr.Input:
                    return this.replaceIds(Wr.data, rr, ["id"]), Wr;
                  case Rr.StyleSheetRule:
                  case Rr.StyleDeclaration:
                    return this.replaceIds(Wr.data, rr, ["id"]), this.replaceStyleIds(Wr.data, rr, ["styleId"]), Wr;
                  case Rr.Font:
                    return Wr;
                  case Rr.Selection:
                    return Wr.data.zS.forEach((Wr => {
                      this.replaceIds(Wr, rr, ["start", "end"])
                    })), Wr;
                  case Rr.AdoptedStyleSheet:
                    var or;
                    return this.replaceIds(Wr.data, rr, ["id"]), this.replaceStyleIds(Wr.data, rr, ["styleIds"]), null === (or = Wr.data.styles) || void 0 === or || or.forEach((Wr => {
                      this.replaceStyleIds(Wr, rr, ["styleId"])
                    })), Wr
                }
            }
            return !1
          }
          replace(rr, Wr, or, mr) {
            for (const xr of mr)(Array.isArray(Wr[xr]) || "number" == typeof Wr[xr]) && (Wr[xr] = Array.isArray(Wr[xr]) ? rr.getIds(or, Wr[xr]) : rr.getId(or, Wr[xr]));
            return Wr
          }
          replaceIds(rr, Wr, or) {
            return this.replace(this.crossOriginIframeMirror, rr, Wr, or)
          }
          replaceStyleIds(rr, Wr, or) {
            return this.replace(this.crossOriginIframeStyleMirror, rr, Wr, or)
          }
          replaceIdOnNode(rr, Wr) {
            this.replaceIds(rr, Wr, ["id", "rootId"]), "childNodes" in rr && rr.childNodes.forEach((rr => {
              this.replaceIdOnNode(rr, Wr)
            }))
          }
          patchRootIdOnNode(rr, Wr) {
            rr.type === Er.Document || rr.rootId || (rr.rootId = Wr), "childNodes" in rr && rr.childNodes.forEach((rr => {
              this.patchRootIdOnNode(rr, Wr)
            }))
          }
          removeIframeById(rr) {
            const Wr = this.attachedIframes.get(rr),
              or = (null == Wr ? void 0 : Wr.element) || this.iframeElementsById.get(rr) || this.mirror.RH(rr);
            if (this.iframeElementsById.delete(rr), or) {
              const rr = or.contentWindow,
                Wr = this.attachedWindows.get(or);
              Wr && (Wr.forEach((rr => {
                const Wr = this.nestedIframeListeners.get(rr);
                Wr && (Zo(rr, "message", Wr), this.nestedIframeListeners.delete(rr)), this.crossOriginIframeMap.delete(rr)
              })), this.attachedWindows.delete(or)), rr && this.nestedIframeListeners.has(rr) && (Zo(rr, "message", this.nestedIframeListeners.get(rr)), this.nestedIframeListeners.delete(rr)), rr && this.crossOriginIframeMap.delete(rr), this.iframes.delete(or), this.disposeLoadListeners(or), this.removePageHideListener(or);
              const mr = this.attachedDocuments.get(or);
              mr && (mr.forEach((rr => {
                Ro((() => this.mirror.removeNodeFromMap(rr)))
              })), Ro((() => Ho(or, mr))), this.attachedDocuments.delete(or))
            }
            Wr && this.attachedIframes.delete(rr)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const rr = [];
            this.attachedIframes.forEach(((Wr, or) => {
              this.mirror.has(or) || rr.push(or)
            })), rr.forEach((rr => this.removeIframeById(rr)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((rr, Wr) => {
              let {
                content: or
              } = rr;
              this.mirror.has(Wr) ? this.mutationCb({
                adds: [{
                  parentId: Wr,
                  nextId: null,
                  node: or
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Wr)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Zo(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((rr, Wr) => {
              Zo(Wr, "message", rr)
            })), this.nestedIframeListeners.clear();
            const rr = new Set;
            this.iframeElementsById.forEach((Wr => rr.add(Wr))), this.attachedIframes.forEach((Wr => {
              let {
                element: or
              } = Wr;
              return rr.add(or)
            })), rr.forEach((rr => {
              this.disposeLoadListeners(rr), this.removePageHideListener(rr)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        mm = class {
          constructor(rr) {
            xW(this, "shadowDoms", new WeakSet), xW(this, "mutationCb", void 0), xW(this, "scrollCb", void 0), xW(this, "bypassOptions", void 0), xW(this, "mirror", void 0), xW(this, "restoreHandlers", []), this.mutationCb = rr.mutationCb, this.scrollCb = rr.scrollCb, this.bypassOptions = rr.bypassOptions, this.mirror = rr.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(rr, Wr) {
            var or, xr;
            if (!dW(rr)) return;
            if (this.shadowDoms.has(rr)) return;
            this.shadowDoms.add(rr);
            const Vr = null !== (or = null === (xr = Ar.host(rr)) || void 0 === xr ? void 0 : xr.ownerDocument) && void 0 !== or ? or : Wr,
              {
                observer: Zr,
                buffer: dr
              } = Jo(mr(mr({}, this.bypassOptions), {}, {
                doc: Vr,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), rr);
            this.restoreHandlers.push({
              doc: Vr,
              handler() {
                Zr.disconnect(), dr.destroy(), dr.releaseCanvasManager();
                const rr = vo.indexOf(dr); - 1 !== rr && vo.splice(rr, 1)
              }
            }), this.restoreHandlers.push({
              doc: Vr,
              handler: qo(mr(mr({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: rr,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              rr.adoptedStyleSheets && rr.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(rr.adoptedStyleSheets, this.mirror.getId(Ar.host(rr))), this.restoreHandlers.push({
                doc: Vr,
                handler: yo({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, rr)
              })
            }), 0)
          }
          observeAttachShadow(rr) {
            Ro((() => {
              const Wr = rr.contentWindow,
                or = rr.contentDocument;
              Wr && or && this.patchAttachShadow(Wr.Element, or)
            }))
          }
          patchAttachShadow(rr, Wr) {
            const or = this;
            this.restoreHandlers.push({
              doc: Wr,
              handler: Cr(rr.prototype, "attachShadow", (function(rr) {
                return function(mr) {
                  const xr = rr.call(this, mr),
                    Vr = Ar.shadowRoot(this);
                  return Vr && wo(this) && or.addShadowRoot(Vr, Wr), xr
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((rr => {
              let {
                handler: Wr
              } = rr;
              try {
                Wr()
              } catch (Wr) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(rr) {
            const Wr = [];
            for (const or of this.restoreHandlers)
              if (or.doc === rr) try {
                or.handler()
              } catch (rr) {} else Wr.push(or);
            this.restoreHandlers = Wr
          }
        },
        xm = "skip-frame";

      function Vm(rr) {
        if ("object" != typeof rr || null === rr) return !1;
        const {
          x: Wr,
          y: or,
          width: mr,
          height: xr
        } = rr;
        return Number.isFinite(Wr) && Number.isFinite(or) && Number.isFinite(mr) && Number.isFinite(xr) && mr >= 0 && xr >= 0
      }
      for (var Zm = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", dm = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Rm = 0; 64 > Rm; Rm++) dm[Zm.charCodeAt(Rm)] = Rm;
      var gm = function(rr) {
          var Wr, or = new Uint8Array(rr),
            mr = or.length,
            xr = "";
          for (Wr = 0; mr > Wr; Wr += 3) xr += Zm[or[Wr] >> 2], xr += Zm[(3 & or[Wr]) << 4 | or[Wr + 1] >> 4], xr += Zm[(15 & or[Wr + 1]) << 2 | or[Wr + 2] >> 6], xr += Zm[63 & or[Wr + 2]];
          return mr % 3 == 2 ? xr = xr.substring(0, xr.length - 1) + "=" : mr % 3 == 1 && (xr = xr.substring(0, xr.length - 2) + "=="), xr
        },
        Xm = !1,
        nm = new Map,
        Sm = (rr, Wr, or) => {
          if (!rr || !Nm(rr, Wr) && "object" != typeof rr) return;
          const mr = function(rr, Wr) {
            let or = nm.get(rr);
            return or || (or = new Map, nm.set(rr, or)), or.has(Wr) || or.set(Wr, []), or.get(Wr)
          }(or, rr.constructor.name);
          let xr = mr.indexOf(rr);
          return -1 === xr && (xr = mr.length, mr.push(rr)), xr
        };

      function Em(rr, Wr, or, mr) {
        if (rr instanceof Array) return rr.map((rr => Em(rr, Wr, or, mr)));
        if (null === rr) return rr;
        if (rr instanceof Float32Array || rr instanceof Float64Array || rr instanceof Int32Array || rr instanceof Uint32Array || rr instanceof Uint8Array || rr instanceof Uint16Array || rr instanceof Int16Array || rr instanceof Int8Array || rr instanceof Uint8ClampedArray) return {
          rr_type: rr.constructor.name,
          args: [Object.values(rr)]
        };
        if (rr instanceof ArrayBuffer) return {
          rr_type: rr.constructor.name,
          base64: gm(rr)
        };
        if (rr instanceof DataView) return {
          rr_type: rr.constructor.name,
          args: [Em(rr.buffer, Wr, or, mr), rr.byteOffset, rr.byteLength]
        };
        if (rr instanceof HTMLImageElement) {
          const Wr = rr.constructor.name,
            {
              src: or
            } = rr;
          return {
            rr_type: Wr,
            src: or
          }
        }
        if (rr instanceof HTMLCanvasElement) {
          const Wr = "HTMLImageElement";
          let or;
          try {
            or = rr.toDataURL(mr.type, mr.quality)
          } catch (rr) {
            throw function(rr) {
              "SecurityError" === (null == rr ? void 0 : rr.name) ? Xm || (Xm = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", rr)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", rr)
            }(rr), rr
          }
          return {
            rr_type: Wr,
            src: or
          }
        }
        return rr instanceof ImageData ? {
          rr_type: rr.constructor.name,
          args: [Em(rr.data, Wr, or, mr), rr.width, rr.height]
        } : Nm(rr, Wr) || "object" == typeof rr ? {
          rr_type: rr.constructor.name,
          index: Sm(rr, Wr, or)
        } : rr
      }
      var Bm = (rr, Wr, or, mr) => rr.map((rr => Em(rr, Wr, or, mr))),
        Nm = (rr, Wr) => {
          const or = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((rr => "function" == typeof Wr[rr]));
          return Boolean(or.find((or => rr instanceof Wr[or])))
        },
        Um = ["webgl", "webgl2"];

      function zm(rr) {
        return "nodeType" in rr
      }

      function Dm(rr, Wr, or, xr) {
        const Vr = [];
        try {
          if (xr) {
            const xr = function(rr, Wr, or) {
              const xr = rr.GPUCanvasContext;
              if ((null == xr ? void 0 : xr.prototype) && "function" == typeof xr.prototype.configure) return Cr(xr.prototype, "configure", (function(xr) {
                return function(Vr) {
                  const Zr = function(rr) {
                    const {
                      canvas: Wr
                    } = rr;
                    return Wr && "object" == typeof Wr ? Wr : null
                  }(this);
                  if (!Zr || zm(Zr) && po(Zr, Wr, or, !0)) return xr.call(this, Vr);
                  zm(Zr) && !("__context" in Zr) && (Zr.__context = "webgpu");
                  const dr = function(rr) {
                    const Wr = rr.GPUTextureUsage;
                    return Wr ? Wr.COPY_SRC | Wr.RENDER_ATTACHMENT : null
                  }(rr);
                  return xr.call(this, null !== dr && Vr ? mr(mr({}, Vr), {}, {
                    usage: "number" == typeof Vr.usage ? Vr.usage | dr : dr
                  }) : Vr)
                }
              }))
            }(rr, Wr, or);
            xr && Vr.push(xr)
          }
          const Zr = Cr(rr.HTMLCanvasElement.prototype, "getContext", (function(rr) {
            return function(mr) {
              const Vr = function(rr) {
                return "experimental-webgl" === rr ? "webgl" : rr
              }(mr);
              for (var Zr = arguments.length, dr = new Array(Zr > 1 ? Zr - 1 : 0), Rr = 1; Rr < Zr; Rr++) dr[Rr - 1] = arguments[Rr];
              if (!po(this, Wr, or, !0) && ("__context" in this || (this.__context = Vr), xr && Um.includes(Vr)))
                if (dr[0] && "object" == typeof dr[0]) {
                  const rr = dr[0];
                  rr.preserveDrawingBuffer || (rr.preserveDrawingBuffer = !0)
                } else dr.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return rr.apply(this, [mr, ...dr])
            }
          }));
          Vr.push(Zr)
        } catch (rr) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Vr.forEach((rr => rr()))
        }
      }

      function pm(rr, Wr, or, mr, xr, Vr, Zr) {
        const dr = [],
          Rr = Object.getOwnPropertyNames(rr);
        for (const gr of Rr)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(gr)) try {
            if ("function" != typeof rr[gr]) continue;
            const Rr = Cr(rr, gr, (function(rr) {
              return function() {
                for (var dr = arguments.length, Rr = new Array(dr), Xr = 0; Xr < dr; Xr++) Rr[Xr] = arguments[Xr];
                const nr = rr.apply(this, Rr);
                if (Sm(nr, Vr, this), this.canvas && "tagName" in this.canvas && !po(this.canvas, mr, xr, !0)) {
                  let mr;
                  try {
                    mr = Bm(Rr, Vr, this, Zr)
                  } catch (rr) {}
                  mr && or(this.canvas, {
                    type: Wr,
                    property: gr,
                    args: mr
                  })
                }
                return nr
              }
            }));
            dr.push(Rr)
          } catch (Vr) {
            const Zr = Eo(rr, gr, {
              set(rr) {
                this.canvas && "tagName" in this.canvas && !po(this.canvas, mr, xr, !0) && or(this.canvas, {
                  type: Wr,
                  property: gr,
                  args: [rr],
                  setter: !0
                })
              }
            });
            dr.push(Zr)
          }
        return dr
      }
      var Km = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Lm = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Km], {
          type: "text/javascript;charset=utf-8"
        });

      function lm(rr) {
        let Wr;
        try {
          if (Wr = Lm && (self.URL || self.webkitURL).createObjectURL(Lm), !Wr) throw "";
          const or = new Worker(Wr, {
            name: null == rr ? void 0 : rr.name
          });
          return or.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Wr)
          })), or
        } catch (Wr) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Km), {
            name: null == rr ? void 0 : rr.name
          })
        }
      }
      var Qm = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Fm(rr) {
        for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
        console.warn(`[replay] canvas capture: ${rr}`, ...or)
      }
      var am, Cm, Am, fm = class {
          onFullSnapshot() {
            var rr;
            null === (rr = this.resetFrameDedup) || void 0 === rr || rr.call(this)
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
          constructor(rr) {
            xW(this, "pendingCanvasMutations", new Map), xW(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), xW(this, "mirror", void 0), xW(this, "mutationCb", void 0), xW(this, "resetObservers", void 0), xW(this, "frozen", !1), xW(this, "locked", !1), xW(this, "rafIdTimestamp", null), xW(this, "rafIdFlush", null), xW(this, "refCount", 0), xW(this, "torndown", !1), xW(this, "resetFrameDedup", null), xW(this, "processMutation", ((rr, Wr) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(rr) || this.pendingCanvasMutations.set(rr, []), this.pendingCanvasMutations.get(rr).push(Wr)
            }));
            const {
              sampling: Wr = "all",
              win: or,
              blockClass: mr,
              blockSelector: xr,
              recordCanvas: Vr,
              dataURLOptions: Zr,
              resolutionScale: dr,
              canvasMasking: Rr
            } = rr;
            this.mutationCb = rr.mutationCb, this.mirror = rr.mirror, Vr && "all" === Wr && this.initCanvasMutationObserver(or, mr, xr, Zr), Vr && "number" == typeof Wr && this.initCanvasFPSObserver(Wr, or, mr, xr, {
              dataURLOptions: Zr,
              resolutionScale: dr,
              canvasMasking: Rr
            })
          }
          initCanvasFPSObserver(rr, Wr, or, mr, xr) {
            var Zr = this;
            if (!("OffscreenCanvas" in Wr)) return void Fm("disabled because this browser does not support OffscreenCanvas");
            const dr = "number" == typeof xr.resolutionScale && Number.isFinite(xr.resolutionScale) ? Math.min(1, Math.max(.1, xr.resolutionScale)) : 1,
              Rr = Dm(Wr, or, mr, !0),
              gr = new Map;
            let Xr;
            try {
              Xr = new lm
            } catch (rr) {
              return Fm(`disabled because the encode worker did not start. ${Qm}`, rr), void Rr()
            }
            let Sr = !1;
            Xr.onerror = rr => {
              var Wr;
              Sr = !0, Fm(`stopped because the encode worker failed. ${Qm}`, rr), cancelAnimationFrame(Ur), null === (Wr = Xr.terminate) || void 0 === Wr || Wr.call(Xr), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Xr.postMessage({
                resetFrameDedup: !0
              })
            }, Xr.onmessage = rr => {
              const {
                id: Wr
              } = rr.data;
              if (gr.set(Wr, !1), !("base64" in rr.data)) return;
              const {
                base64: or,
                type: mr,
                displayWidth: xr,
                displayHeight: Vr
              } = rr.data;
              this.mutationCb({
                id: Wr,
                type: nr["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, xr, Vr]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: or
                      }],
                      type: mr
                    }]
                  }, 0, 0, xr, Vr]
                }],
                displayWidth: xr,
                displayHeight: Vr
              })
            };
            let Er = !1,
              Br = !1;
            const Nr = 1e3 / rr;
            let Ur, zr = 0;
            const Dr = rr => {
              var Rr;
              Sr || (zr && Nr > rr - zr || (zr = rr, (() => {
                const rr = [],
                  xr = Wr => {
                    try {
                      Wr.querySelectorAll("canvas").forEach((Wr => {
                        po(Wr, or, mr, !0) || rr.push(Wr)
                      })), Wr.querySelectorAll("*").forEach((rr => {
                        rr.shadowRoot && xr(rr.shadowRoot)
                      }))
                    } catch (rr) {}
                  };
                return xr(Wr.document), rr
              })().forEach((Rr = Vr((function*(rr) {
                const Wr = Zr.mirror.getId(rr);
                if (-1 !== Wr && !gr.get(Wr) && 0 !== rr.width && 0 !== rr.height) {
                  gr.set(Wr, !0);
                  try {
                    if (["webgl", "webgl2"].includes(rr.__context)) {
                      var or, mr;
                      const xr = rr.getContext(rr.__context);
                      if (null == xr || null === (or = xr.isContextLost) || void 0 === or ? void 0 : or.call(xr)) return void gr.set(Wr, !1);
                      !1 === (null == xr || null === (mr = xr.getContextAttributes()) || void 0 === mr ? void 0 : mr.preserveDrawingBuffer) && xr.clear(xr.COLOR_BUFFER_BIT)
                    }
                    const Vr = rr.clientWidth || rr.width,
                      Zr = rr.clientHeight || rr.height,
                      Rr = Math.max(1, Math.round(Vr * dr)),
                      nr = Math.max(1, Math.round(Zr * dr)),
                      Sr = function(rr, Wr, or, mr, xr, Vr) {
                        if (!rr || "function" != typeof rr.regionsFn) return;
                        let Zr;
                        try {
                          Zr = rr.regionsFn(Wr)
                        } catch (rr) {
                          return xm
                        }
                        if (void 0 === Zr) return;
                        if (!Array.isArray(Zr) || !Zr.every(Vm)) return xm;
                        const dr = or / xr,
                          Rr = mr / Vr;
                        return Zr.filter((rr => rr.width > 0 && rr.height > 0)).map((rr => {
                          const Wr = Math.floor(rr.x * dr),
                            or = Math.floor(rr.y * Rr);
                          return {
                            x: Wr,
                            y: or,
                            width: Math.ceil((rr.x + rr.width) * dr) - Wr,
                            height: Math.ceil((rr.y + rr.height) * Rr) - or
                          }
                        }))
                      }(xr.canvasMasking, rr, Rr, nr, Vr, Zr);
                    if ("skip-frame" === Sr) return Er || (Er = !0, Fm("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void gr.set(Wr, !1);
                    const Br = yield createImageBitmap(rr, 1 > dr ? {
                      resizeWidth: Rr,
                      resizeHeight: nr,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Rr,
                      resizeHeight: nr
                    });
                    Xr.postMessage({
                      id: Wr,
                      bitmap: Br,
                      width: Rr,
                      height: nr,
                      displayWidth: Vr,
                      displayHeight: Zr,
                      dataURLOptions: xr.dataURLOptions,
                      maskRegions: Sr
                    }, [Br])
                  } catch (rr) {
                    Br || (Br = !0, Fm("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", rr)), gr.set(Wr, !1)
                  }
                }
              })), function(rr) {
                return Rr.apply(this, arguments)
              }))), Ur = requestAnimationFrame(Dr))
            };
            Ur = requestAnimationFrame(Dr), this.resetObservers = () => {
              var rr;
              Rr(), cancelAnimationFrame(Ur), null === (rr = Xr.terminate) || void 0 === rr || rr.call(Xr), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(rr, Wr, or, mr) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const xr = Dm(rr, Wr, or, !1),
              Vr = function(rr, Wr, or, mr, xr) {
                const Vr = [],
                  Zr = Object.getOwnPropertyNames(Wr.CanvasRenderingContext2D.prototype);
                for (const dr of Zr) try {
                  if ("function" != typeof Wr.CanvasRenderingContext2D.prototype[dr]) continue;
                  const Zr = Cr(Wr.CanvasRenderingContext2D.prototype, dr, (function(Vr) {
                    return function() {
                      for (var Zr = arguments.length, Rr = new Array(Zr), gr = 0; gr < Zr; gr++) Rr[gr] = arguments[gr];
                      return po(this.canvas, or, mr, !0) || setTimeout((() => {
                        let or;
                        try {
                          or = Bm(Rr, Wr, this, xr)
                        } catch (rr) {
                          return
                        }
                        rr(this.canvas, {
                          type: nr["2D"],
                          property: dr,
                          args: or
                        })
                      }), 0), Vr.apply(this, Rr)
                    }
                  }));
                  Vr.push(Zr)
                } catch (xr) {
                  const Zr = Eo(Wr.CanvasRenderingContext2D.prototype, dr, {
                    set(Wr) {
                      po(this.canvas, or, mr, !0) || rr(this.canvas, {
                        type: nr["2D"],
                        property: dr,
                        args: [Wr],
                        setter: !0
                      })
                    }
                  });
                  Vr.push(Zr)
                }
                return () => {
                  Vr.forEach((rr => rr()))
                }
              }(this.processMutation.bind(this), rr, Wr, or, mr),
              Zr = function(rr, Wr, or, mr, xr) {
                const Vr = [];
                return void 0 !== Wr.WebGLRenderingContext && Vr.push(...pm(Wr.WebGLRenderingContext.prototype, nr.WebGL, rr, or, mr, Wr, xr)), void 0 !== Wr.WebGL2RenderingContext && Vr.push(...pm(Wr.WebGL2RenderingContext.prototype, nr.WebGL2, rr, or, mr, Wr, xr)), () => {
                  Vr.forEach((rr => rr()))
                }
              }(this.processMutation.bind(this), rr, Wr, or, mr);
            this.resetObservers = () => {
              xr(), Vr(), Zr()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const rr = Wr => {
              this.rafStamps.latestId = Wr, this.rafIdTimestamp = requestAnimationFrame(rr)
            };
            this.rafIdTimestamp = requestAnimationFrame(rr)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((rr, Wr) => {
              const or = this.mirror.getId(Wr);
              this.flushPendingCanvasMutationFor(Wr, or)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(rr, Wr) {
            if (this.frozen || this.locked) return;
            const or = this.pendingCanvasMutations.get(rr);
            if (!or || -1 === Wr) return;
            const mr = or.map((rr => function(rr, Wr) {
                if (null == rr) return {};
                var or, mr, xr = function(rr, Wr) {
                  if (null == rr) return {};
                  var or = {};
                  for (var mr in rr)
                    if ({}.hasOwnProperty.call(rr, mr)) {
                      if (Wr.includes(mr)) continue;
                      or[mr] = rr[mr]
                    } return or
                }(rr, Wr);
                if (Object.getOwnPropertySymbols) {
                  var Vr = Object.getOwnPropertySymbols(rr);
                  for (mr = 0; Vr.length > mr; mr++) Wr.includes(or = Vr[mr]) || {}.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
                }
                return xr
              }(rr, Zr))),
              {
                type: xr
              } = or[0];
            this.mutationCb({
              id: Wr,
              type: xr,
              commands: mr
            }), this.pendingCanvasMutations.delete(rr)
          }
        },
        wm = class {
          constructor(rr) {
            var Wr;
            xW(this, "trackedLinkElements", new WeakSet), xW(this, "pendingDeferredSheets", new Set), xW(this, "mutationCb", void 0), xW(this, "adoptedStyleSheetCb", void 0), xW(this, "maskAllElementAttributes", void 0), xW(this, "maskAttributeFn", void 0), xW(this, "styleMirror", new Ao), this.mutationCb = rr.mutationCb, this.adoptedStyleSheetCb = rr.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Wr = rr.maskAllElementAttributes) && void 0 !== Wr && Wr, this.maskAttributeFn = rr.maskAttributeFn
          }
          attachLinkElement(rr, Wr) {
            "_cssText" in Wr.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Wr.id,
                attributes: Wr.attributes
              }]
            }), this.trackLinkElement(rr)
          }
          beginDeferredLinkInlining(rr, Wr) {
            if (-1 === Wr || !rr.isConnected) return null;
            let or = null,
              mr = null;
            try {
              mr = rr.sheet, mr && (or = function(rr) {
                const Wr = [];
                let or = !1,
                  mr = null;
                const xr = new Map;

                function Vr(rr) {
                  const xr = Wr.pop();
                  if ("group" === xr.kind) {
                    if (null === rr) {
                      for (; Wr.length > 0 && "group" === Wr[Wr.length - 1].kind;) Wr.pop();
                      return void Vr(null)
                    }
                    const or = Wr[Wr.length - 1];
                    return or.parts.push(rr), void(or.index += 1)
                  }
                  if (!xr.importRule) return or = !0, void(mr = rr);
                  Zr(Wr[Wr.length - 1], xr.importRule, rr)
                }

                function Zr(rr, Wr, or) {
                  try {
                    let xr;
                    try {
                      xr = or || gW(Wr)
                    } catch (rr) {
                      xr = Wr.cssText
                    }
                    try {
                      var mr;
                      xr && (null === (mr = Wr.styleSheet) || void 0 === mr ? void 0 : mr.href) && (xr = wW(xr, Wr.styleSheet.href))
                    } catch (rr) {}
                    xr && rr.parts.push(xr), rr.index += 1
                  } catch (rr) {
                    Vr(null)
                  }
                }

                function dr(rr) {
                  const or = rr.rules[rr.index];
                  if ("sheet" === rr.kind && BW(or)) {
                    const mr = xr.get(or);
                    return null === mr ? (rr.parts.push(or.cssText), void(rr.index += 1)) : mr ? void Wr.push({
                      kind: "sheet",
                      sheet: mr.sheet,
                      rules: mr.rules,
                      sheetHref: mr.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: or
                    }) : void Zr(rr, or, null)
                  }
                  if (function(rr, or) {
                      try {
                        const mr = function(rr) {
                          const Wr = rr;
                          if (!Wr.cssRules || 0 === Wr.cssRules.length) return null;
                          if (Wr.media && "string" == typeof Wr.media.mediaText) return `@media ${Wr.media.mediaText} {`;
                          if (NW(rr)) {
                            if ("number" == typeof Wr.type && 1 !== Wr.type) return null;
                            const or = Wr.style ? Wr.style.cssText : "";
                            return `${rr.selectorText} {${or?" "+or:""}`
                          }
                          if ("containerName" in Wr) return "string" != typeof Wr.containerQuery || Wr.containerName && !UW.test(Wr.containerName) ? null : `@container ${Wr.containerName?`${Wr.containerName} `:""}${Wr.containerQuery} {`;
                          if ("string" == typeof Wr.conditionText) {
                            let mr = "";
                            try {
                              var or;
                              mr = (null === (or = rr.constructor) || void 0 === or ? void 0 : or.name) || ""
                            } catch (rr) {
                              return null
                            }
                            return "" === mr || "Object" === mr || "CSSSupportsRule" === mr ? `@supports ${Wr.conditionText} {` : null
                          }
                          return "string" == typeof Wr.name ? "keyText" in Wr.cssRules[0] ? UW.test(Wr.name) ? `@keyframes ${Wr.name} {` : null : "" === Wr.name ? "@layer {" : zW.test(Wr.name) ? `@layer ${Wr.name} {` : null : null
                        }(rr);
                        if (null === mr) return !1;
                        const xr = or.sheetHref;
                        return Wr.push({
                          kind: "group",
                          rules: Array.from(rr.cssRules),
                          sheetHref: xr,
                          index: 0,
                          parts: [],
                          prelude: xr ? wW(mr, xr) : mr,
                          fixColons: "sheet" === or.kind && NW(rr) && rr.selectorText.includes(":")
                        }), !0
                      } catch (rr) {
                        return !1
                      }
                    }(or, rr)) return;
                  let mr = or.cssText;
                  "sheet" === rr.kind && NW(or) && or.selectorText.includes(":") && (mr = EW(mr)), rr.parts.push(rr.sheetHref ? wW(mr, rr.sheetHref) : mr), rr.index += 1
                }
                return function(rr) {
                  try {
                    const or = rr.rules || rr.cssRules;
                    if (!or) return !1;
                    yr(or);
                    let mr = rr.href;
                    !mr && rr.ownerNode && (mr = rr.ownerNode.baseURI);
                    const Vr = Array.from(or);
                    return Wr.push({
                        kind: "sheet",
                        sheet: rr,
                        rules: Vr,
                        sheetHref: mr,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(rr, Wr) {
                        const or = [{
                          sheet: Wr,
                          rules: rr,
                          index: 0
                        }];
                        for (; or.length > 0;) {
                          const Wr = or[or.length - 1];
                          if (Wr.index >= Wr.rules.length) {
                            or.pop();
                            continue
                          }
                          const mr = Wr.rules[Wr.index];
                          if (Wr.index += 1, !BW(mr) || xr.has(mr)) continue;
                          let Vr = null;
                          try {
                            Vr = mr.styleSheet
                          } catch (rr) {
                            xr.set(mr, null);
                            continue
                          }
                          if (Vr && !or.some((rr => rr.sheet === Vr))) try {
                            const rr = Vr.rules || Vr.cssRules;
                            if (!rr) continue;
                            yr(rr);
                            let Wr = Vr.href;
                            !Wr && Vr.ownerNode && (Wr = Vr.ownerNode.baseURI);
                            const Zr = Array.from(rr);
                            xr.set(mr, {
                              sheet: Vr,
                              rules: Zr,
                              sheetHref: Wr
                            }), or.push({
                              sheet: Vr,
                              rules: Zr,
                              index: 0
                            })
                          } catch (rr) {}
                        }
                      }(Vr, rr), !0
                  } catch (rr) {
                    return !1
                  }
                }(rr) || (or = !0), {
                  advance(rr) {
                    if (or) return !0;
                    const xr = fr();
                    let Zr = rr > 0 ? rr : 1;
                    try {
                      for (; !or && Zr > 0;) {
                        const or = Wr[Wr.length - 1];
                        if (or.index >= or.rules.length) {
                          let Wr = null;
                          try {
                            if ("group" === or.kind) {
                              const rr = or.prelude + or.parts.join("") + "}";
                              Wr = or.fixColons ? EW(rr) : rr
                            } else Wr = RW(or.parts.join(""))
                          } catch (rr) {}
                          Vr(Wr)
                        } else {
                          Zr -= 1;
                          try {
                            dr(or)
                          } catch (rr) {
                            Vr(null)
                          }
                        }
                      }
                    } catch (rr) {
                      or = !0, mr = null
                    } finally {
                      Pr(fr() - xr)
                    }
                    return or
                  },
                  text: () => or ? mr : null,
                  remainingRules() {
                    if (or) return 0;
                    let rr = 0;
                    for (const or of Wr) rr += or.rules.length - or.index;
                    return rr
                  }
                }
              }(mr))
            } catch (rr) {}
            if (!or || !mr) return WW(), null;
            const xr = or;
            let Vr = !1;
            const Zr = {
              sheet: mr,
              invalidate() {
                Vr = !0
              }
            };
            this.pendingDeferredSheets.add(Zr);
            let dr = !1;
            return {
              advance: or => {
                if (dr) return !0;
                const Rr = fr(),
                  gr = hr();
                let Xr = !0;
                try {
                  if (Vr) return dr = !0, WW(), !0;
                  if (!xr.advance(or)) return Xr = !1, !1;
                  dr = !0;
                  const Zr = xr.text();
                  if (!rr.isConnected) return !0;
                  let Rr = null;
                  try {
                    Rr = rr.sheet
                  } catch (rr) {}
                  return Rr !== mr ? (WW(), !0) : Zr ? (this.emitCssTextMutation(rr, Wr, Zr), !0) : (WW(), !0)
                } finally {
                  Xr && this.pendingDeferredSheets.delete(Zr), cr(nr = fr() - Rr, null != (Sr = gr) ? Sr : wr) || (ur.totalMs += nr, nr > ur.slowestSliceMs && (ur.slowestSliceMs = nr))
                }
                var nr, Sr
              },
              remainingRules: () => xr.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Zr)
              }
            }
          }
          onCssomSheetMutation(rr) {
            if (rr && 0 !== this.pendingDeferredSheets.size)
              for (const Wr of this.pendingDeferredSheets) Wr.sheet === rr && (this.pendingDeferredSheets.delete(Wr), Wr.invalidate())
          }
          inlineDeferredLinkElement(rr, Wr) {
            var or;
            null === (or = this.beginDeferredLinkInlining(rr, Wr)) || void 0 === or || or.advance(1 / 0)
          }
          emitCssTextMutation(rr, Wr, or) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Wr,
                attributes: {
                  _cssText: lW({
                    element: rr,
                    name: "_cssText",
                    value: or,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(rr) {
            this.trackedLinkElements.has(rr) || (this.trackedLinkElements.add(rr), this.trackStylesheetInLinkElement(rr))
          }
          adoptStyleSheets(rr, Wr) {
            if (0 === rr.length) return;
            const or = {
                id: Wr,
                styleIds: []
              },
              mr = [];
            for (const xr of rr) {
              let rr;
              if (this.styleMirror.has(xr)) rr = this.styleMirror.getId(xr);
              else {
                const Wr = this.styleMirror.add(xr);
                rr = Wr;
                const or = fr();
                try {
                  ir((() => {
                    try {
                      const rr = xr.rules || xr.cssRules;
                      rr && yr(rr)
                    } catch (rr) {}
                    mr.push({
                      styleId: Wr,
                      rules: Array.from(xr.rules || CSSRule, ((rr, Wr) => ({
                        rule: SW(rr, xr.href),
                        index: Wr
                      })))
                    })
                  }))
                } finally {
                  Pr(fr() - or)
                }
              }
              or.styleIds.push(rr)
            }
            mr.length > 0 && (or.styles = mr), this.adoptedStyleSheetCb(or)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), iW.forEach((rr => rr.abort())), iW.clear()
          }
          trackStylesheetInLinkElement(rr) {}
        },
        Om = class {
          constructor() {
            xW(this, "nodeMap", new WeakMap), xW(this, "active", !1)
          }
          inOtherBuffer(rr, Wr) {
            const or = this.nodeMap.get(rr);
            return or && Array.from(or).some((rr => rr !== Wr))
          }
          add(rr, Wr) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(rr, (this.nodeMap.get(rr) || new Set).add(Wr))
          }
          destroy() {}
        },
        km = !1;
      try {
        if (2 !== Array.from([1], (rr => 2 * rr))[0]) {
          var hm;
          const rr = document.createElement("iframe");
          document.body.appendChild(rr), Array.from = (null === (hm = rr.contentWindow) || void 0 === hm ? void 0 : hm.Array.from) || Array.from, document.body.removeChild(rr)
        }
      } catch (rr) {
        console.debug("Unable to override Array.from", rr)
      }
      var cm = new DW,
        bm = new Set([Rr.Mutation, Rr.MediaInteraction, Rr.StyleSheetRule, Rr.CanvasMutation, Rr.Font, Rr.Log, Rr.StyleDeclaration, Rr.AdoptedStyleSheet]);

      function Gm(rr) {
        const Wr = window;
        if ("function" == typeof Wr.requestIdleCallback) {
          const or = Wr.requestIdleCallback(rr, {
            timeout: 2e3
          });
          return {
            cancel() {
              var rr;
              return null === (rr = Wr.cancelIdleCallback) || void 0 === rr ? void 0 : rr.call(Wr, or)
            }
          }
        }
        const or = setTimeout(rr, 250);
        return {
          cancel: () => clearTimeout(or)
        }
      }

      function tm() {
        let rr, Wr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          or = !1,
          xr = !1;
        const {
          emit: Vr,
          checkoutEveryNms: Zr,
          checkoutEveryNth: gr,
          blockClass: Xr = "rr-block",
          blockSelector: nr = null,
          ignoreClass: Sr = "rr-ignore",
          ignoreSelector: Er = null,
          maskTextClass: Br = "rr-mask",
          maskTextSelector: Nr = null,
          inlineStylesheet: Ur = !0,
          inlineStylesheetBudgetRules: zr,
          maskAllInputs: Dr,
          maskInputOptions: pr,
          slimDOMOptions: Kr,
          maskInputFn: Lr,
          maskTextFn: lr,
          maskAllElementAttributes: Qr = !1,
          maskAttributeFn: Fr,
          hooks: ar,
          packFn: Cr,
          sampling: fr = {},
          dataURLOptions: wr = {},
          canvasResolutionScale: Or,
          canvasMasking: hr,
          mousemoveWait: cr,
          recordDOM: br = !0,
          recordCanvas: Gr = !1,
          recordCrossOriginIframes: tr = !1,
          recordAfter: er = ("DOMContentLoaded" === Wr.recordAfter ? Wr.recordAfter : "load"),
          userTriggeredOnInput: Ir = !1,
          collectFonts: vr = !1,
          inlineImages: Mr = !1,
          plugins: Jr,
          keepIframeSrcFn: qr = () => !1,
          ignoreCSSAttributes: Hr = new Set([]),
          attributeFilter: ur,
          errorHandler: sr
        } = Wr;
        ! function(rr) {
          ko = rr
        }(sr);
        const yr = mr({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, wr),
          ir = !tr || window.parent === window;
        let Pr = !1;
        if (!ir) try {
          window.parent.document && (Pr = !1)
        } catch (Wr) {
          Pr = !0
        }
        if (ir && !Vr) throw new Error("emit function is required");
        if (!ir && !Pr) return () => {};
        void 0 !== cr && void 0 === fr.mousemove && (fr.mousemove = cr), cm.reset();
        const jr = !0 === Dr ? {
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
          } : void 0 !== pr ? pr : {
            password: !0
          },
          WW = mo(void 0 !== Kr && Kr);
        let mW;
        ! function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in rr && !rr.NodeList.prototype.forEach && (rr.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in rr && !rr.DOMTokenList.prototype.forEach && (rr.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let xW = 0;
        const VW = new Map;
        let ZW, dW;
        const RW = rr => {
          for (const Wr of Jr || []) Wr.eventProcessor && (rr = Wr.eventProcessor(rr));
          return Cr && !Pr && (rr = Cr(rr)), rr
        };
        am = (rr, Wr) => {
          var or;
          const mr = rr;
          if (mr.timestamp = Bo(), !(null === (or = vo[0]) || void 0 === or ? void 0 : or.isFrozen()) || mr.type === dr.FullSnapshot || mr.type === dr.IncrementalSnapshot && bm.has(mr.data.source) || vo.forEach((rr => rr.unfreeze())), ir) null == Vr || Vr(RW(mr), Wr);
          else if (Pr) {
            const rr = {
              type: "rrweb",
              event: RW(mr),
              origin: window.location.origin,
              isCheckout: Wr
            };
            window.parent.postMessage(rr, "*")
          }
          if (mr.type === dr.FullSnapshot) mW = mr, xW = 0;
          else if (mr.type === dr.IncrementalSnapshot) {
            if (mr.data.source === Rr.Mutation && mr.data.isAttachIframe) return;
            xW++, (gr && xW >= gr || Zr && mr.timestamp - mW.timestamp > Zr) && Cm(!0)
          }
        };
        const gW = rr => {
            if (rr.removes && rr.removes.length > 0) {
              const Wr = rr.adds.length > 0 ? new Set(rr.adds.map((rr => rr.node.id))) : null,
                or = new Set;
              if (rr.adds.length > 0)
                for (const mr of rr.adds) {
                  const rr = cm.RH(mr.node.id);
                  rr && "IFRAME" === rr.nodeName && or.add(rr)
                }
              rr.removes.forEach((rr => {
                let {
                  id: mr
                } = rr;
                if (Wr && Wr.has(mr)) return;
                const xr = EW.getIframeElementById(mr);
                xr && or.has(xr) ? EW.forgetIframeId(mr) : (null == ZW || ZW(mr), EW.removeIframeById(mr))
              })), null == dW || dW(), EW.cleanupDetachedIframes()
            }
            am({
              type: dr.IncrementalSnapshot,
              data: mr({
                source: Rr.Mutation
              }, rr)
            })
          },
          XW = rr => am({
            type: dr.IncrementalSnapshot,
            data: mr({
              source: Rr.Scroll
            }, rr)
          }),
          nW = rr => am({
            type: dr.IncrementalSnapshot,
            data: mr({
              source: Rr.CanvasMutation
            }, rr)
          }),
          SW = new wm({
            mutationCb: gW,
            adoptedStyleSheetCb: rr => am({
              type: dr.IncrementalSnapshot,
              data: mr({
                source: Rr.AdoptedStyleSheet
              }, rr)
            }),
            maskAllElementAttributes: Qr,
            maskAttributeFn: Fr
          }),
          EW = new om({
            mirror: cm,
            mutationCb: gW,
            stylesheetManager: SW,
            recordCrossOriginIframes: tr,
            wrappedEmit: am
          });
        for (const mr of Jr || []) mr.getMirror && mr.getMirror({
          nodeMirror: cm,
          crossOriginIframeMirror: EW.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: EW.crossOriginIframeStyleMirror
        });
        const BW = new Om,
          NW = null == hr ? void 0 : hr.configured;
        Am = new fm({
          recordCanvas: Gr,
          mutationCb: nW,
          win: window,
          blockClass: Xr,
          blockSelector: nr,
          mirror: cm,
          sampling: fr.canvas,
          dataURLOptions: yr,
          resolutionScale: Or,
          canvasMasking: hr
        });
        const UW = new mm({
          mutationCb: gW,
          scrollCb: XW,
          bypassOptions: {
            blockClass: Xr,
            blockSelector: nr,
            maskTextClass: Br,
            maskTextSelector: Nr,
            inlineStylesheet: Ur,
            maskInputOptions: jr,
            dataURLOptions: yr,
            maskTextFn: lr,
            maskInputFn: Lr,
            maskAllElementAttributes: Qr,
            maskAttributeFn: Fr,
            recordCanvas: Gr,
            canvasMaskingConfigured: NW,
            inlineImages: Mr,
            sampling: fr,
            slimDOMOptions: WW,
            iframeManager: EW,
            stylesheetManager: SW,
            canvasManager: Am,
            keepIframeSrcFn: qr,
            processedNodeManager: BW,
            attributeFilter: ur
          },
          mirror: cm
        });
        Cm = function() {
          let Wr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (br) {
            Tr(zr);
            try {
              if (am({
                  type: dr.Meta,
                  data: {
                    href: window.location.href,
                    width: zo(),
                    height: Uo()
                  }
                }, Wr), or) return;
              null == rr || rr.cancel(), rr = void 0, SW.reset(), UW.init(), vo.forEach((rr => rr.lock()));
              let mr = null,
                xr = [];
              try {
                mr = function(rr, Wr) {
                  const {
                    mirror: or = new DW,
                    blockClass: mr = "rr-block",
                    blockSelector: xr = null,
                    maskTextClass: Vr = "rr-mask",
                    maskTextSelector: Zr = null,
                    inlineStylesheet: dr = !0,
                    inlineImages: Rr = !1,
                    recordCanvas: gr = !1,
                    canvasMaskingConfigured: Xr,
                    maskAllInputs: nr = !1,
                    maskTextFn: Sr,
                    maskInputFn: Er,
                    maskAllElementAttributes: Br = !1,
                    maskAttributeFn: Nr,
                    slimDOM: Ur = !1,
                    dataURLOptions: zr,
                    preserveWhiteSpace: Dr,
                    onSerialize: pr,
                    onIframeLoad: Kr,
                    iframeLoadTimeout: Lr,
                    onIframeListenerRegistered: lr,
                    onStylesheetLoad: Qr,
                    stylesheetLoadTimeout: Fr,
                    keepIframeSrcFn: ar = () => !1,
                    maxDepth: Cr,
                    inlineStylesheetBudgetRules: Ar
                  } = Wr || {}, fr = !0 === nr ? {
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
                  } : !1 === nr ? {
                    password: !0
                  } : nr, wr = mo(Ur);
                  Tr(Ar);
                  try {
                    return oo(rr, {
                      doc: rr,
                      mirror: or,
                      blockClass: mr,
                      blockSelector: xr,
                      maskTextClass: Vr,
                      maskTextSelector: Zr,
                      skipChild: !1,
                      inlineStylesheet: dr,
                      maskInputOptions: fr,
                      maskTextFn: Sr,
                      maskInputFn: Er,
                      maskAllElementAttributes: Br,
                      maskAttributeFn: Nr,
                      slimDOMOptions: wr,
                      dataURLOptions: zr,
                      inlineImages: Rr,
                      recordCanvas: gr,
                      canvasMaskingConfigured: Xr,
                      preserveWhiteSpace: Dr,
                      onSerialize: pr,
                      onIframeLoad: Kr,
                      iframeLoadTimeout: Lr,
                      onIframeListenerRegistered: lr,
                      onStylesheetLoad: Qr,
                      stylesheetLoadTimeout: Fr,
                      keepIframeSrcFn: ar,
                      newlyAddedElement: !1,
                      maxDepth: Cr
                    })
                  } finally {
                    Yr()
                  }
                }(document, {
                  mirror: cm,
                  blockClass: Xr,
                  blockSelector: nr,
                  maskTextClass: Br,
                  maskTextSelector: Nr,
                  inlineStylesheet: Ur,
                  maskAllInputs: jr,
                  inlineStylesheetBudgetRules: zr,
                  maskTextFn: lr,
                  maskInputFn: Lr,
                  maskAllElementAttributes: Qr,
                  maskAttributeFn: Fr,
                  slimDOM: WW,
                  dataURLOptions: yr,
                  recordCanvas: Gr,
                  canvasMaskingConfigured: NW,
                  inlineImages: Mr,
                  onSerialize(rr) {
                    Fo(rr, cm) && EW.addIframe(rr), ao(rr, cm) && SW.trackLinkElement(rr), Co(rr) && UW.addShadowRoot(Ar.shadowRoot(rr), document)
                  },
                  onIframeLoad(rr, Wr) {
                    EW.attachIframe(rr, Wr), UW.observeAttachShadow(rr)
                  },
                  onIframeListenerRegistered(rr, Wr) {
                    EW.registerLoadListenerDisposer(rr, Wr)
                  },
                  onStylesheetLoad(rr, Wr) {
                    SW.attachLinkElement(rr, Wr)
                  },
                  keepIframeSrcFn: qr
                })
              } finally {
                xr = rW()
              }
              if (or) return;
              if (!mr) return console.warn("Failed to snapshot the document");
              if (am({
                  type: dr.FullSnapshot,
                  data: {
                    node: mr,
                    initialOffset: No(window)
                  }
                }, Wr), or) return;
              if (vo.forEach((rr => rr.unlock())), Am.onFullSnapshot(), xr.length) {
                const Wr = function(rr, Wr, or) {
                  let mr = !1,
                    xr = null,
                    Vr = 0,
                    Zr = null;
                  const dr = () => null !== Zr || rr.length > Vr,
                    Rr = () => {
                      const or = rr[Vr];
                      rr[Vr] = null, Vr += 1, or && Ro((() => {
                        Zr = Wr.beginDeferredLinkInlining(or, cm.getId(or))
                      }))
                    },
                    gr = () => {
                      if (!Zr) return;
                      const rr = Zr;
                      let Wr = !0;
                      Ro((() => {
                        Wr = rr.advance(200)
                      })), Wr && (Zr = null)
                    },
                    Xr = rr => {
                      if (xr = null, mr) return;
                      let Wr = 0;
                      do {
                        try {
                          Zr || Rr(), gr()
                        } catch (rr) {
                          null == Zr || Zr.discard(), Zr = null, oW(1)
                        }
                        Wr += 1
                      } while (!mr && dr() && (rr ? !rr.didTimeout && rr.timeRemaining() > 5 : 10 > Wr));
                      mr || (dr() ? xr = Gm(Xr) : or())
                    };
                  return xr = Gm(Xr), {
                    cancel() {
                      mr = !0, null == Zr || Zr.discard(), Zr = null, null == xr || xr.cancel(), xr = null
                    },
                    flush() {
                      if (mr) return;
                      mr = !0, null == xr || xr.cancel(), xr = null;
                      let Wr = 0,
                        Xr = 0;
                      for (; dr() && 50 > Wr;) {
                        Zr || Rr();
                        const or = Zr;
                        if (or)
                          if (Math.floor(or.remainingRules() / 200) + 1 > 50 - Wr) or.discard(), Zr = null, Xr += 1;
                          else {
                            try {
                              gr()
                            } catch (rr) {
                              null == Zr || Zr.discard(), Zr = null, Xr += 1
                            }
                            Wr += 1
                          }
                      }
                      if (dr() || Xr > 0) {
                        let Wr = Xr + (null !== Zr ? 1 : 0);
                        for (let or = Vr; rr.length > or; or++) null !== rr[or] && (Wr += 1);
                        oW(Wr), null == Zr || Zr.discard(), Zr = null
                      }
                      or()
                    }
                  }
                }(xr, SW, (() => {
                  rr === Wr && (rr = void 0)
                }));
                rr = Wr
              }
              tr && EW.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && SW.adoptStyleSheets(document.adoptedStyleSheets, cm.getId(document))
            } finally {
              Yr()
            }
          }
        };
        try {
          const Wr = [];
          Wr.push(Vo("pagehide", (() => {
            try {
              null == rr || rr.flush()
            } catch (Wr) {}
            rr = void 0
          }), window));
          for (const rr of ["visibilitychange", "freeze", "resume"]) Wr.push(Vo(rr, kr, document));
          ZW = rr => {
            const or = VW.get(rr);
            or && (or.forEach((rr => {
              Ro(rr);
              const or = Wr.indexOf(rr); - 1 !== or && Wr.splice(or, 1)
            })), VW.delete(rr))
          }, dW = () => {
            for (const [Wr] of VW) {
              const or = cm.RH(Wr);
              if (or) try {
                or.contentDocument && or.contentDocument.defaultView || null == ZW || ZW(Wr)
              } catch (rr) {
                null == ZW || ZW(Wr)
              } else null == ZW || ZW(Wr)
            }
          };
          const Vr = rr => {
            var Wr;
            return Io(Po)({
              mutationCb: gW,
              mousemoveCb: (rr, Wr) => am({
                type: dr.IncrementalSnapshot,
                data: {
                  source: Wr,
                  positions: rr
                }
              }),
              mouseInteractionCb: rr => am({
                type: dr.IncrementalSnapshot,
                data: mr({
                  source: Rr.MouseInteraction
                }, rr)
              }),
              scrollCb: XW,
              viewportResizeCb: rr => am({
                type: dr.IncrementalSnapshot,
                data: mr({
                  source: Rr.ViewportResize
                }, rr)
              }),
              inputCb: rr => am({
                type: dr.IncrementalSnapshot,
                data: mr({
                  source: Rr.Input
                }, rr)
              }),
              mediaInteractionCb: rr => am({
                type: dr.IncrementalSnapshot,
                data: mr({
                  source: Rr.MediaInteraction
                }, rr)
              }),
              styleSheetRuleCb: rr => am({
                type: dr.IncrementalSnapshot,
                data: mr({
                  source: Rr.StyleSheetRule
                }, rr)
              }),
              styleDeclarationCb: rr => am({
                type: dr.IncrementalSnapshot,
                data: mr({
                  source: Rr.StyleDeclaration
                }, rr)
              }),
              canvasMutationCb: nW,
              fontCb: rr => am({
                type: dr.IncrementalSnapshot,
                data: mr({
                  source: Rr.Font
                }, rr)
              }),
              selectionCb(rr) {
                am({
                  type: dr.IncrementalSnapshot,
                  data: mr({
                    source: Rr.Selection
                  }, rr)
                })
              },
              customElementCb(rr) {
                am({
                  type: dr.IncrementalSnapshot,
                  data: mr({
                    source: Rr.CustomElement
                  }, rr)
                })
              },
              blockClass: Xr,
              ignoreClass: Sr,
              ignoreSelector: Er,
              maskTextClass: Br,
              maskTextSelector: Nr,
              maskInputOptions: jr,
              inlineStylesheet: Ur,
              sampling: fr,
              recordDOM: br,
              recordCanvas: Gr,
              canvasMaskingConfigured: NW,
              inlineImages: Mr,
              userTriggeredOnInput: Ir,
              collectFonts: vr,
              doc: rr,
              maskInputFn: Lr,
              maskTextFn: lr,
              maskAllElementAttributes: Qr,
              maskAttributeFn: Fr,
              keepIframeSrcFn: qr,
              blockSelector: nr,
              slimDOMOptions: WW,
              dataURLOptions: yr,
              mirror: cm,
              iframeManager: EW,
              stylesheetManager: SW,
              shadowDomManager: UW,
              processedNodeManager: BW,
              canvasManager: Am,
              ignoreCSSAttributes: Hr,
              attributeFilter: ur,
              plugins: (null == Jr || null === (Wr = Jr.filter((rr => rr.observer))) || void 0 === Wr ? void 0 : Wr.map((rr => ({
                name: rr.name,
                observer: rr.observer,
                options: rr.options,
                callback: Wr => am({
                  type: dr.Plugin,
                  data: {
                    plugin: rr.name,
                    payload: Wr
                  }
                })
              })))) || []
            }, ar)
          };
          EW.addLoadListener((rr => {
            try {
              const or = cm.getId(rr),
                mr = Vr(rr.contentDocument);
              if ("function" == typeof mr && (Wr.push(mr), -1 !== or)) {
                let rr = VW.get(or);
                rr || (rr = new Set, VW.set(or, rr)), rr.add(mr)
              }
            } catch (Wr) {
              console.warn(Wr)
            }
          })), EW.addPageHideListener((rr => {
            const Wr = cm.getId(rr);
            null == ZW || ZW(Wr), Ho(rr)
          }));
          let Zr = -1;
          const gr = rr => am({
              type: dr.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: rr
              }
            }),
            zr = () => {
              var rr, Wr, or, mr;
              const xr = document,
                Vr = null !== (rr = null !== (Wr = null !== (or = null !== (mr = xr.fullscreenElement) && void 0 !== mr ? mr : xr.webkitFullscreenElement) && void 0 !== or ? or : xr.mozFullScreenElement) && void 0 !== Wr ? Wr : xr.msFullscreenElement) && void 0 !== rr ? rr : null,
                dr = Vr ? cm.getId(Vr) : -1;
              dr !== Zr && (-1 !== Zr && gr({
                id: Zr,
                enter: !1
              }), Zr = dr, -1 !== dr && gr({
                id: dr,
                enter: !0
              }))
            },
            Dr = () => {
              if (or || xr) return;
              if (xr = !0, Cm(), or) return;
              const rr = Vr(document);
              or ? "function" == typeof rr && go([rr]) : ("function" == typeof rr && Wr.push(rr), Wr.push(Vo("fullscreenchange", zr)), Wr.push(Vo("webkitfullscreenchange", zr)), Wr.push(Vo("mozfullscreenchange", zr)), Wr.push(Vo("MSFullscreenChange", zr)), km = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Dr() : (Wr.push(Vo("DOMContentLoaded", (() => {
            am({
              type: dr.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === er && setTimeout(Dr, 0)
          }))), Wr.push(Vo("load", (() => {
            am({
              type: dr.Load,
              data: {}
            }), "load" === er && Dr()
          }), window))), () => {
            or = !0;
            try {
              null == rr || rr.flush()
            } catch (Wr) {}
            rr = void 0, go(Wr), BW.destroy(), EW.removeLoadListener(), EW.destroy(), VW.clear(), UW.reset(), cm.reset(), km = !1, ko = void 0
          }
        } catch (Wr) {
          console.warn(Wr)
        }
      }
      tm.addCustomEvent = (rr, Wr) => {
        if (!km) throw new Error("please add custom event after start recording");
        am({
          type: dr.Custom,
          data: {
            tag: rr,
            payload: Wr
          }
        })
      }, tm.freezePage = () => {
        vo.forEach((rr => rr.freeze()))
      }, tm.takeFullSnapshot = rr => {
        if (!km) throw new Error("please take full snapshot after start recording");
        Cm(rr)
      }, tm.isRecording = () => km, tm.mirror = cm, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var em = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${em.source}`, "i"), new RegExp(em.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Im = Object.create(null);

      function Mm(rr) {
        return Mm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
          return typeof rr
        } : function(rr) {
          return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
        }, Mm(rr)
      }

      function Jm(rr, Wr, or) {
        return (Wr = function(rr) {
          var Wr = function(rr) {
            if ("object" != Mm(rr) || !rr) return rr;
            var Wr = rr[Symbol.toPrimitive];
            if (void 0 !== Wr) {
              var or = Wr.call(rr, "string");
              if ("object" != Mm(or)) return or;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(rr)
          }(rr);
          return "symbol" == Mm(Wr) ? Wr : Wr + ""
        }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
          value: or,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : rr[Wr] = or, rr
      }
      Im.Node = Object.create(null), Im.ShadowRoot = Object.create(null), Im.MutationObserver = Object.create(null), Im.Element = Object.create(null);
      var qm = class {
          constructor(rr) {
            Jm(this, "fileName", void 0), Jm(this, "functionName", void 0), Jm(this, "lineNumber", void 0), Jm(this, "columnNumber", void 0), this.fileName = rr.fileName || "", this.functionName = rr.functionName || "", this.lineNumber = rr.lineNumber, this.columnNumber = rr.columnNumber
          }
          toString() {
            const rr = this.lineNumber || "",
              Wr = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${rr}:${Wr})` : `${this.fileName}:${rr}:${Wr}`
          }
        },
        Hm = /(^|@)\S+:\d+/,
        um = /^\s*at .*(\S+:\d+|\(native\))/m,
        Tm = /^(eval@)?(\[native code])?$/,
        Ym = {
          parse(rr) {
            return rr ? void 0 !== rr.stacktrace || void 0 !== rr["opera#sourceloc"] ? this.parseOpera(rr) : rr.stack && rr.stack.match(um) ? this.parseV8OrIE(rr) : rr.stack ? this.parseFFOrSafari(rr) : [] : []
          },
          extractLocation(rr) {
            if (-1 === rr.indexOf(":")) return [rr];
            const Wr = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(rr.replace(/[()]/g, ""));
            if (!Wr) throw new Error(`Cannot parse given url: ${rr}`);
            return [Wr[1], Wr[2] || void 0, Wr[3] || void 0]
          },
          parseV8OrIE(rr) {
            return rr.stack.split("\n").filter((function(rr) {
              return !!rr.match(um)
            }), this).map((function(rr) {
              rr.indexOf("(eval ") > -1 && (rr = rr.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Wr = rr.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const or = Wr.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Wr = or ? Wr.replace(or[0], "") : Wr;
              const mr = Wr.split(/\s+/).slice(1),
                xr = this.extractLocation(or ? or[1] : mr.pop());
              return new qm({
                functionName: mr.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(xr[0]) > -1 ? void 0 : xr[0],
                lineNumber: xr[1],
                columnNumber: xr[2]
              })
            }), this)
          },
          parseFFOrSafari(rr) {
            return rr.stack.split("\n").filter((function(rr) {
              return !rr.match(Tm)
            }), this).map((function(rr) {
              if (rr.indexOf(" > eval") > -1 && (rr = rr.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === rr.indexOf("@") && -1 === rr.indexOf(":")) return new qm({
                functionName: rr
              });
              {
                const Wr = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  or = rr.match(Wr),
                  mr = or && or[1] ? or[1] : void 0,
                  xr = this.extractLocation(rr.replace(Wr, ""));
                return new qm({
                  functionName: mr,
                  fileName: xr[0],
                  lineNumber: xr[1],
                  columnNumber: xr[2]
                })
              }
            }), this)
          },
          parseOpera(rr) {
            return !rr.stacktrace || rr.message.indexOf("\n") > -1 && rr.message.split("\n").length > rr.stacktrace.split("\n").length ? this.parseOpera9(rr) : rr.stack ? this.parseOpera11(rr) : this.parseOpera10(rr)
          },
          parseOpera9(rr) {
            const Wr = /Line (\d+).*script (?:in )?(\S+)/i,
              or = rr.message.split("\n"),
              mr = [];
            for (let xr = 2, Vr = or.length; Vr > xr; xr += 2) {
              const rr = Wr.exec(or[xr]);
              rr && mr.push(new qm({
                fileName: rr[2],
                lineNumber: parseFloat(rr[1])
              }))
            }
            return mr
          },
          parseOpera10(rr) {
            const Wr = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              or = rr.stacktrace.split("\n"),
              mr = [];
            for (let xr = 0, Vr = or.length; Vr > xr; xr += 2) {
              const rr = Wr.exec(or[xr]);
              rr && mr.push(new qm({
                functionName: rr[3] || void 0,
                fileName: rr[2],
                lineNumber: parseFloat(rr[1])
              }))
            }
            return mr
          },
          parseOpera11(rr) {
            return rr.stack.split("\n").filter((function(rr) {
              return !!rr.match(Hm) && !rr.match(/^Error created at/)
            }), this).map((function(rr) {
              const Wr = rr.split("@"),
                or = this.extractLocation(Wr.pop());
              return new qm({
                functionName: (Wr.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: or[0],
                lineNumber: or[1],
                columnNumber: or[2]
              })
            }), this)
          }
        };

      function sm(rr) {
        if (!rr || !rr.outerHTML) return "";
        let Wr = "";
        for (; rr.parentElement;) {
          let or = rr.localName;
          if (!or) break;
          or = or.toLowerCase();
          const mr = rr.parentElement,
            xr = [];
          if (mr.children && mr.children.length > 0)
            for (let rr = 0; mr.children.length > rr; rr++) {
              const Wr = mr.children[rr];
              Wr.localName && Wr.localName.toLowerCase && Wr.localName.toLowerCase() === or && xr.push(Wr)
            }
          xr.length > 1 && (or += `:eq(${xr.indexOf(rr)})`), Wr = or + (Wr ? ">" + Wr : ""), rr = mr
        }
        return Wr
      }

      function ym(rr) {
        return Array.isArray(rr)
      }

      function im(rr) {
        return "object" == typeof rr && null !== rr && !ym(rr)
      }

      function Pm(rr, Wr) {
        if (0 === Wr) return !0;
        const or = Object.keys(rr);
        for (const mr of or)
          if (im(rr[mr]) && Pm(rr[mr], Wr - 1)) return !0;
        return !1
      }

      function jm(rr, Wr) {
        const or = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(or, Wr);
        const mr = [],
          xr = [];
        return JSON.stringify(rr, (function(rr, Wr) {
          if (mr.length > 0) {
            const or = mr.indexOf(this);
            ~or ? mr.splice(or + 1) : mr.push(this), ~or ? xr.splice(or, 1 / 0, rr) : xr.push(rr), ~mr.indexOf(Wr) && (Wr = mr[0] === Wr ? "[Circular ~]" : "[Circular ~." + xr.slice(0, mr.indexOf(Wr)).join(".") + "]")
          } else mr.push(Wr);
          if (null === Wr) return Wr;
          if (void 0 === Wr) return "undefined";
          if (im(Vr = Wr) && Object.keys(Vr).length > or.numOfKeysLimit || "function" == typeof Vr || im(Vr) && Pm(Vr, or.depthOfLimit)) return function(rr) {
            let Wr = rr.toString();
            return or.stringLengthLimit && Wr.length > or.stringLengthLimit && (Wr = `${Wr.slice(0,or.stringLengthLimit)}...`), Wr
          }(Wr);
          var Vr;
          if ("bigint" == typeof Wr) return Wr.toString() + "n";
          if (Wr instanceof Event) {
            const rr = {};
            for (const or in Wr) {
              const mr = Wr[or];
              rr[or] = ym(mr) ? sm(mr.length ? mr[0] : null) : mr
            }
            return rr
          }
          return Wr instanceof Node ? Wr instanceof HTMLElement ? Wr ? Wr.outerHTML : "" : Wr.nodeName : Wr instanceof Error ? Wr.stack ? Wr.stack + "\nEnd of stack for Error object" : Wr.name + ": " + Wr.message : Wr
        }))
      }
      var rx = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Wx(rr, Wr, or) {
        const mr = or ? Object.assign({}, rx, or) : rx,
          xr = mr.logger;
        if (!xr) return () => {};
        let Vr;
        Vr = "string" == typeof xr ? Wr[xr] : xr;
        let Zr = 0,
          dr = !1,
          Rr = !0;
        const gr = [];
        if (mr.level.includes("error")) {
          const or = Wr => {
            const or = Wr.message;
            rr({
              level: "error",
              trace: Ym.parse(Wr.error).map((rr => rr.toString())),
              payload: [jm(or, mr.stringifyOptions)]
            })
          };
          Wr.addEventListener("error", or), gr.push((() => {
            Wr.removeEventListener("error", or)
          }));
          const xr = Wr => {
            let or, xr;
            Wr.reason instanceof Error ? (or = Wr.reason, xr = [jm(`Uncaught (in promise) ${or.name}: ${or.message}`, mr.stringifyOptions)]) : (or = new Error, xr = [jm("Uncaught (in promise)", mr.stringifyOptions), jm(Wr.reason, mr.stringifyOptions)]), rr({
              level: "error",
              trace: Ym.parse(or).map((rr => rr.toString())),
              payload: xr
            })
          };
          Wr.addEventListener("unhandledrejection", xr), gr.push((() => {
            Wr.removeEventListener("unhandledrejection", xr)
          }))
        }
        for (const nr of mr.level) gr.push(Xr(Vr, nr));
        return () => {
          Rr = !1, gr.forEach((rr => rr()))
        };

        function Xr(Wr, or) {
          return Wr[or] ? function(xr, Vr) {
            try {
              if (!(Vr in xr)) return () => {};
              const gr = xr[Vr],
                Xr = {
                  next: gr
                },
                nr = (xr => function() {
                  for (var Vr = arguments.length, gr = new Array(Vr), Xr = 0; Xr < Vr; Xr++) gr[Xr] = arguments[Xr];
                  if (xr.apply(Wr, gr), Rr && !("assert" === or && gr[0] || dr)) {
                    dr = !0;
                    try {
                      const Wr = Ym.parse(new Error).map((rr => rr.toString())).splice(1),
                        xr = ("assert" === or ? gr.slice(1) : gr).map((rr => jm(rr, mr.stringifyOptions)));
                      Zr++, mr.lengthThreshold > Zr ? rr({
                        level: or,
                        trace: Wr,
                        payload: xr
                      }) : Zr === mr.lengthThreshold && rr({
                        level: "warn",
                        trace: [],
                        payload: [jm("The number of log records reached the threshold.")]
                      })
                    } catch (rr) {
                      xr.apply(Wr, ["rrweb logger error:", rr, ...gr])
                    } finally {
                      dr = !1
                    }
                  }
                })((function() {
                  for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
                  return Xr.next.apply(this, Wr)
                }));
              return "function" == typeof nr && (nr.prototype = nr.prototype || {}, Object.defineProperties(nr, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: gr
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Xr
                }
              })), xr[Vr] = nr, () => {
                if (xr[Vr] === nr) return void(xr[Vr] = Xr.next);
                const rr = rr => {
                  var Wr;
                  return "function" == typeof rr ? null !== (Wr = rr.__rrweb_layer__) && void 0 !== Wr ? Wr : rr.__posthog_layer__ : void 0
                };
                let Wr = xr[Vr],
                  or = rr(Wr);
                for (; or;) {
                  if (or.next === nr) return void(or.next = Xr.next);
                  Wr = or.next, or = rr(Wr)
                }
              }
            } catch (rr) {
              return () => {}
            }
          }(Wr, or) : () => {}
        }
      }
      const ox = "u" > typeof window ? window : void 0,
        mx = "u" > typeof globalThis ? globalThis : ox,
        xx = null == mx ? void 0 : mx.document,
        Vx = null == mx ? void 0 : mx.location;
      null != mx && mx.XMLHttpRequest && new mx.XMLHttpRequest;
      const Zx = "undefined" != typeof globalThis ? globalThis : ox;
      Zx && "undefined" == typeof self && (Zx.self = Zx), Zx && "undefined" == typeof File && (Zx.File = function() {});
      const dx = null != ox ? ox : {},
        Rx = Object.prototype,
        gx = Rx.hasOwnProperty,
        Xx = Rx.toString,
        nx = Array.isArray || function(rr) {
          return "[object Array]" === Xx.call(rr)
        },
        Sx = rr => "function" == typeof rr,
        Ex = rr => rr === Object(rr) && !nx(rr),
        Bx = rr => void 0 === rr,
        Nx = rr => "[object String]" == Xx.call(rr),
        Ux = rr => null === rr,
        zx = rr => Bx(rr) || Ux(rr),
        Dx = rr => "[object Number]" == Xx.call(rr) && rr == rr,
        px = rr => "[object Boolean]" === Xx.call(rr),
        Kx = rr => rr instanceof FormData;

      function Lx(rr, Wr, or, mr, xr) {
        return Wr > or && (mr.warn("min cannot be greater than max."), Wr = or), Dx(rr) ? rr > or ? (mr.warn(" cannot be  greater than max: " + or + ". Using max value instead."), or) : Wr > rr ? (mr.warn(" cannot be less than min: " + Wr + ". Using min value instead."), Wr) : rr : (mr.warn(" must be a number. using max or fallback. max: " + or + ", fallback: " + xr), Lx(null != xr ? xr : or, Wr, or, mr))
      }
      var lx = class {
        constructor(rr) {
          this.C = {}, this.I = rr.I, this.R = Lx(rr.bucketSize, 0, 100, rr.A), this.$ = Lx(rr.refillRate, 0, this.R, rr.A), this.O = Lx(rr.refillInterval, 0, 864e5, rr.A)
        }
        F(rr, Wr) {
          const or = Math.floor((Wr - rr.lastAccess) / this.O);
          or > 0 && (rr.tokens = Math.min(rr.tokens + or * this.$, this.R), rr.lastAccess = rr.lastAccess + or * this.O)
        }
        consumeRateLimit(rr) {
          var Wr;
          const or = Date.now(),
            mr = String(rr);
          let xr = this.C[mr];
          return xr ? this.F(xr, or) : (xr = {
            tokens: this.R,
            lastAccess: or
          }, this.C[mr] = xr), 0 === xr.tokens || (xr.tokens--, 0 === xr.tokens && (null === (Wr = this.I) || void 0 === Wr || Wr.call(this, rr)), 0 === xr.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Qx(rr) {
        return rr ? rr.split("#")[0] : rr
      }
      const Fx = "NativeGzipValidationError";
      let ax;
      const Cx = rr => {
          throw function(rr, Wr) {
            const or = new Error(Wr);
            try {
              Object.defineProperty(or, "name", {
                value: rr,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (rr) {}
            return or
          }(Fx, `Native gzip produced invalid output: ${rr}`)
        },
        Ax = (fx = Vr((function*(rr, Wr) {
          18 > rr.size && Cx("too-short");
          const or = new Uint8Array(yield rr.slice(0, 10).arrayBuffer());
          var mr;
          (2 > (mr = or).length || 31 !== mr[0] || 139 !== mr[1] || 8 !== or[2]) && Cx("invalid-header");
          const xr = new DataView(yield rr.slice(rr.size - 8).arrayBuffer());
          xr.getUint32(0, !0) !== (rr => {
            const Wr = (() => {
              if (ax) return ax;
              ax = [];
              for (let rr = 0; 256 > rr; rr++) {
                let Wr = rr;
                for (let rr = 0; 8 > rr; rr++) Wr = 1 & Wr ? 3988292384 ^ Wr >>> 1 : Wr >>> 1;
                ax[rr] = Wr >>> 0
              }
              return ax
            })();
            let or = 4294967295;
            for (let mr = 0; rr.length > mr; mr++) or = Wr[255 & (or ^ rr[mr])] ^ or >>> 8;
            return (4294967295 ^ or) >>> 0
          })(Wr) && Cx("invalid-crc");
          const Vr = Wr.length >>> 0;
          xr.getUint32(4, !0) !== Vr && Cx("invalid-size")
        })), function(rr, Wr) {
          return fx.apply(this, arguments)
        });
      var fx;

      function wx() {
        return wx = Vr((function*(rr) {
          let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            or = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Wr = (new TextEncoder).encode(rr),
              or = new globalThis.CompressionStream("gzip"),
              xr = or.writable.getWriter(),
              Zr = xr.write(Wr).then((() => xr.close())).catch((mr = Vr((function*(rr) {
                try {
                  yield xr.abort(rr)
                } catch (rr) {}
                throw rr
              })), function(rr) {
                return mr.apply(this, arguments)
              })),
              dr = new Response(or.readable).blob(),
              [Rr] = yield Promise.all([dr, Zr]);
            return yield Ax(Rr, Wr), Rr
          } catch (rr) {
            if (null == or ? void 0 : or.rethrow) throw rr;
            return Wr && console.error("Failed to gzip compress data", rr), null
          }
          var mr
        })), wx.apply(this, arguments)
      }
      const Ox = "0.9.4",
        kx = {
          DEBUG: !1,
          LIB_VERSION: Ox,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Ox
        },
        hx = function(rr) {
          let {
            debugEnabled: Wr
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const or = {
            N(or) {
              let mr;
              try {
                mr = typeof window > "u" ? void 0 : window
              } catch (rr) {
                return
              }
              for (var xr = arguments.length, Vr = new Array(xr > 1 ? xr - 1 : 0), Zr = 1; Zr < xr; Zr++) Vr[Zr - 1] = arguments[Zr];
              mr && (kx.DEBUG || mr.POSTHOG_DEBUG || Wr) && !Bx(mr.console) && mr.console && ("__rrweb_original__" in mr.console[or] ? mr.console[or].__rrweb_original__ : mr.console[or])(rr, ...Vr)
            },
            debug() {
              for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
              or.N("debug", ...Wr)
            },
            info() {
              for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
              or.N("log", ...Wr)
            },
            warn() {
              for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
              or.N("warn", ...Wr)
            },
            error() {
              for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
              or.N("error", ...Wr)
            },
            critical() {
              for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
              console.error(rr, ...or)
            },
            uninitializedWarning(rr) {
              or.error(`You must initialize PostHog before calling ${rr}`)
            },
            createLogger: (Wr, or) => hx(`${rr} ${Wr}`, or)
          };
          return or
        },
        cx = hx("[PostHog.js]"),
        bx = cx.createLogger;

      function Gx(rr, Wr) {
        if (!zx(rr))
          if (nx(rr)) rr.forEach(Wr);
          else if (Kx(rr)) rr.forEach(((rr, or) => Wr(rr, or)));
        else
          for (const or in rr) gx.call(rr, or) && Wr(rr[or], or)
      }

      function tx(rr, Wr, or, mr) {
        const {
          capture: xr = !1,
          passive: Vr = !0
        } = null != mr ? mr : {};
        null == rr || rr.addEventListener(Wr, or, {
          capture: xr,
          passive: Vr
        })
      }
      const ex = ["localhost", "127.0.0.1"],
        Ix = rr => {
          const Wr = null == xx ? void 0 : xx.createElement("a");
          return Bx(Wr) ? null : (Wr.href = rr, Wr)
        },
        vx = () => {},
        Mx = rr => {
          var Wr;
          if (Sx(rr)) return null !== (Wr = rr.__posthog_layer__) && void 0 !== Wr ? Wr : rr.__rrweb_layer__
        };

      function Jx(rr, Wr, or) {
        try {
          if (!(Wr in rr)) return vx;
          const mr = {
              next: rr[Wr]
            },
            xr = or((function() {
              for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
              return mr.next.apply(this, Wr)
            }));
          return Sx(xr) && (xr.prototype = xr.prototype || {}, Object.defineProperties(xr, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: mr
            }
          })), rr[Wr] = xr, () => {
            if (rr[Wr] === xr) return void(rr[Wr] = mr.next);
            let or = rr[Wr],
              Vr = Mx(or);
            for (; Vr;) {
              if (Vr.next === xr) return void(Vr.next = mr.next);
              or = Vr.next, Vr = Mx(or)
            }
          }
        } catch (rr) {
          return vx
        }
      }

      function qx(rr, Wr) {
        var or;
        const mr = function(rr) {
            try {
              return "string" == typeof rr ? new URL(rr).hostname : "url" in rr ? new URL(rr.url).hostname : rr.hostname
            } catch (rr) {
              return null
            }
          }(rr),
          xr = {
            hostname: mr,
            isHostDenied: !1
          };
        if (!(null === (or = Wr.payloadHostDenyList) || void 0 === or ? void 0 : or.length) || !(null == mr ? void 0 : mr.trim().length)) return xr;
        for (const Vr of Wr.payloadHostDenyList)
          if (mr.endsWith(Vr)) return {
            hostname: mr,
            isHostDenied: !0
          };
        return xr
      }

      function Hx(rr) {
        var Wr;
        const or = null == ox || null === (Wr = ox.location) || void 0 === Wr ? void 0 : Wr.href;
        return Bx(or) ? void 0 : function(rr, Wr) {
          var or;
          const mr = null == rr || null === (or = rr.config) || void 0 === or ? void 0 : or.get_current_url;
          if (!Sx(mr)) return Wr;
          try {
            const rr = mr(Wr);
            return Nx(rr) && rr ? rr : Wr
          } catch (rr) {
            return cx.error("Error in get_current_url, falling back to window.location.href", rr), Wr
          }
        }(rr, or)
      }
      const ux = "$stored_person_properties",
        Tx = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Yx = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        sx = [16, 15, 14, 13],
        yx = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        ix = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Px = /[0-9A-Za-z_]/;

      function jx(rr) {
        let Wr = 0,
          or = !1;
        for (let mr = rr.length - 1; mr >= 0; mr--) {
          let xr = rr.charCodeAt(mr) - 48;
          or && (xr *= 2, xr > 9 && (xr -= 9)), Wr += xr, or = !or
        }
        return Wr % 10 == 0
      }
      const rV = 1e6;

      function WV(rr) {
        var Wr;
        return Math.min(rV, null !== (Wr = rr.payloadSizeLimitBytes) && void 0 !== Wr ? Wr : rV)
      }
      const oV = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: rr => rr,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: rV,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        mV = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        xV = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        VV = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        ZV = rr => {
          zx(rr) || Gx(Object.keys(rr), (Wr => {
            (rr => {
              const Wr = rr.toLowerCase();
              return mV.includes(Wr) || VV.some((rr => Wr.includes(rr)))
            })(Wr) && (rr[Wr] = "redacted")
          }))
        },
        dV = ["/s/", "/e/", "/i/"];

      function RV(rr, Wr, or, mr) {
        if (zx(rr)) return rr;
        let xr = (null == Wr ? void 0 : Wr["content-length"]) || function(rr) {
          return new Blob([rr]).size
        }(rr);
        return Nx(xr) && (xr = parseInt(xr)), xr > or ? `[SessionRecording] ${mr} body too large to record (${xr} bytes)` : rr
      }

      function gV(rr, Wr) {
        if (zx(rr)) return rr;
        let or = rr;
        return function(rr) {
          let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (zx(rr)) return !1;
          if (Nx(rr)) {
            if (rr = rr.trim(), Wr ? Tx.test((rr || "").replace(/[- ]/g, "")) : function(rr) {
                let Wr;
                for (Yx.lastIndex = 0; Wr = Yx.exec(rr);) {
                  const rr = Wr[2];
                  if (!rr) continue;
                  const or = rr.replace(/[- ]/g, "");
                  for (let Wr = 0; or.length > Wr; Wr++)
                    for (const rr of sx) {
                      const mr = Wr + rr;
                      if (or.length >= mr) {
                        const rr = or.slice(Wr, mr);
                        if (Tx.test(rr) && jx(rr)) return !0
                      }
                    }
                }
                return !1
              }(rr)) return !1;
            if (Wr ? yx.test(rr) : function(rr) {
                let Wr;
                for (ix.lastIndex = 0; Wr = ix.exec(rr);) {
                  const rr = Wr[1],
                    or = Wr[3];
                  if (!(rr && or && Px.test(rr) && Px.test(or))) return !0
                }
                return !1
              }(rr)) return !1
          }
          return !0
        }(or, !1) || (or = "[SessionRecording] " + Wr + " body redacted"), Gx(xV, (rr => {
          (null == or ? void 0 : or.length) && -1 !== (null == or ? void 0 : or.indexOf(rr)) && (or = "[SessionRecording] " + Wr + " body redacted as might contain: " + rr)
        })), or
      }
      const XV = new WeakSet,
        nV = bx("[Recorder]"),
        SV = rr => "navigation" === rr.entryType,
        EV = rr => "resource" === rr.entryType,
        BV = () => {};

      function NV(rr, Wr) {
        var or;
        return SV(Wr) && "complete" === (null === (or = rr.document) || void 0 === or ? void 0 : or.readyState) && Wr.loadEventEnd > 0
      }

      function UV(rr, Wr) {
        return Wr.recordInitialRequests ? rr.performance.getEntries().filter((or => NV(rr, or) || EV(or) && Wr.initiatorTypes.includes(or.initiatorType))) : Wr.performanceEntryTypeToObserve.includes("navigation") ? function(rr) {
          var Wr;
          return "complete" !== (null === (Wr = rr.document) || void 0 === Wr ? void 0 : Wr.readyState) ? [] : rr.performance.getEntriesByType("navigation").filter((Wr => NV(rr, Wr)))
        }(rr) : []
      }

      function zV(rr, Wr) {
        return !!Wr && (px(Wr) || Wr[rr])
      }

      function DV(rr) {
        if ("undefined" == typeof Request) return !1;
        if (rr instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(rr)
        } catch (rr) {
          return !1
        }
      }
      const pV = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function KV(rr) {
        let {
          type: Wr,
          recordBody: or,
          headers: mr,
          url: xr
        } = rr;

        function Vr(rr) {
          const Wr = Object.keys(mr).find((rr => "content-type" === rr.toLowerCase())),
            or = Wr && mr[Wr];
          return rr.some((rr => null == or ? void 0 : or.toLowerCase().includes(rr)))
        }
        if (!or) return !1;
        if (function rr(Wr) {
            try {
              return "string" == typeof Wr ? Wr.startsWith("blob:") : Wr instanceof URL ? "blob:" === Wr.protocol : !!DV(Wr) && rr(Wr.url)
            } catch (rr) {
              return !1
            }
          }(xr)) return !1;
        if (Vr(pV)) return !1;
        if (px(or)) return !0;
        if (nx(or)) return Vr(or);
        const Zr = or[Wr];
        return px(Zr) ? Zr : Vr(Zr)
      }

      function LV(rr, Wr, or, mr, xr) {
        return lV.apply(this, arguments)
      }

      function lV() {
        return lV = Vr((function*(rr, Wr, or, mr, xr) {
          let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Vr > 10) return nV.warn("Failed to get performance entry for request", {
            url: or,
            initiatorType: Wr
          }), null;
          const Zr = function(rr, Wr) {
            for (let or = rr.length - 1; or >= 0; or -= 1)
              if (Wr(rr[or])) return rr[or]
          }(rr.performance.getEntriesByName(or), (rr => EV(rr) && rr.initiatorType === Wr && (Bx(mr) || rr.startTime >= mr) && (Bx(xr) || xr >= rr.startTime)));
          return Zr || (yield new Promise((rr => setTimeout(rr, 50 * Vr))), LV(rr, Wr, or, mr, xr, Vr + 1))
        })), lV.apply(this, arguments)
      }

      function QV(rr) {
        let {
          body: Wr,
          options: or,
          url: mr
        } = rr;
        if (zx(Wr)) return null;
        const {
          hostname: xr,
          isHostDenied: Vr
        } = qx(mr, or);
        if (Vr) return xr + " is in deny list";
        if (Nx(Wr)) return Wr;
        if ((rr => "u" > typeof Document && rr instanceof Document)(Wr)) return Wr.textContent;
        if (Kx(Wr)) return function(rr) {
          let Wr, or, mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const xr = [];
          return Gx(rr, (function(rr, mr) {
            Bx(rr) || Bx(mr) || "undefined" === mr || (Wr = encodeURIComponent((rr => rr instanceof File)(rr) ? rr.name : rr.toString()), or = encodeURIComponent(mr), xr[xr.length] = or + "=" + Wr)
          })), xr.join(mr)
        }(Wr);
        if (Ex(Wr)) try {
          return JSON.stringify(Wr)
        } catch (Wr) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Wr)
      }

      function FV(rr, Wr) {
        let {
          entry: or,
          method: xr,
          status: Vr,
          networkRequest: Zr,
          isInitial: dr,
          start: Rr,
          end: gr,
          url: Xr,
          initiatorType: nr
        } = Wr;
        Rr = or ? or.startTime : Rr, gr = or ? or.responseEnd : gr;
        const Sr = Math.floor(Date.now() - rr.performance.now()),
          Er = Math.floor(Sr + (Rr || 0)),
          Br = [mr(mr({}, or ? JSON.parse(JSON.stringify(or.toJSON())) : {
            name: Xr
          }), {}, {
            startTime: Bx(Rr) ? void 0 : Math.round(Rr),
            endTime: Bx(gr) ? void 0 : Math.round(gr),
            timeOrigin: Sr,
            timestamp: Er,
            method: xr,
            initiatorType: nr || (or ? or.initiatorType : void 0),
            status: Vr,
            requestHeaders: Zr.requestHeaders,
            requestBody: Zr.requestBody,
            responseHeaders: Zr.responseHeaders,
            responseBody: Zr.responseBody,
            isInitial: dr
          })];
        if ((rr => !Ux(rr) && ("navigation" === rr.entryType || "resource" === rr.entryType))(or))
          for (const mr of or.serverTiming || []) Br.push({
            timeOrigin: Sr,
            timestamp: Er,
            startTime: Math.round(or.startTime),
            name: mr.name,
            duration: mr.duration,
            entryType: "serverTiming"
          });
        return Br
      }
      const aV = ["video/", "audio/"];

      function CV(rr) {
        return Ex(rr) && Sx(rr.getReader) && Sx(rr.tee)
      }
      const AV = "[SessionReplay] Timeout while trying to read body",
        fV = "[SessionReplay] Failed to read body";

      function wV(rr) {
        return `${fV}: ${rr}`
      }

      function OV(rr) {
        return `[SessionReplay] Body too large to record (> ${rr} bytes)`
      }

      function kV(rr, Wr) {
        if (!Wr.streamNetworkBody) return function(rr) {
          return new Promise((Wr => {
            const or = setTimeout((() => Wr(AV)), 500);
            try {
              rr.clone().text().then((rr => Wr(rr)), (rr => Wr(wV(rr)))).finally((() => clearTimeout(or)))
            } catch (rr) {
              clearTimeout(or), Wr(fV)
            }
          }))
        }(rr);
        const or = WV(Wr);
        return function(rr, Wr) {
          try {
            var or, mr;
            const xr = null === (or = rr.headers) || void 0 === or || null === (mr = or.get) || void 0 === mr ? void 0 : mr.call(or, "content-length");
            if (!xr) return !1;
            const Vr = parseInt(xr, 10);
            return Number.isFinite(Vr) && Vr > Wr
          } catch (rr) {
            return !1
          }
        }(rr, or) ? Promise.resolve(OV(or)) : function(rr, Wr) {
          return new Promise((or => {
            let mr, xr = !1;

            function Vr() {
              try {
                null == mr || mr.cancel().catch((() => {}))
              } catch (rr) {}
            }

            function Zr(rr) {
              xr || (xr = !0, clearTimeout(dr), Vr(), or(rr))
            }
            const dr = setTimeout((() => Zr(AV)), 500);
            let Rr;
            try {
              Rr = rr.clone()
            } catch (rr) {
              return void Zr(fV)
            }
            const gr = Rr.body;
            if (!CV(gr) || "undefined" == typeof TextDecoder) {
              try {
                Rr.text().then((rr => Zr(rr)), (rr => Zr(wV(rr))))
              } catch (rr) {
                Zr(fV)
              }
              return
            }
            try {
              mr = gr.getReader()
            } catch (rr) {
              return void Zr(fV)
            }
            const Xr = [];
            let nr = 0;
            ! function rr() {
              mr.read().then((or => {
                let {
                  done: mr,
                  value: dr
                } = or;
                if (xr) Vr();
                else if (mr) Zr((new TextDecoder).decode(function(rr, Wr) {
                  const or = new Uint8Array(Wr);
                  let mr = 0;
                  for (const xr of rr) or.set(xr, mr), mr += xr.byteLength;
                  return or
                }(Xr, nr)));
                else {
                  if (dr) {
                    if (nr + dr.byteLength > Wr) return void Zr(OV(Wr));
                    nr += dr.byteLength, Xr.push(dr)
                  }
                  rr()
                }
              }), (rr => Zr(wV(rr))))
            }()
          }))
        }(rr, or)
      }

      function hV(rr) {
        return cV.apply(this, arguments)
      }

      function cV() {
        return (cV = Vr((function*(rr) {
          let {
            r: Wr,
            options: or,
            url: mr
          } = rr;
          const {
            hostname: xr,
            isHostDenied: Vr
          } = qx(mr, or);
          return Vr ? Promise.resolve(xr + " is in deny list") : kV(Wr, or)
        }))).apply(this, arguments)
      }

      function bV(rr) {
        return GV.apply(this, arguments)
      }

      function GV() {
        return (GV = Vr((function*(rr) {
          let {
            r: Wr,
            options: or,
            url: mr
          } = rr;
          const xr = function(rr) {
            let {
              r: Wr,
              options: or,
              url: mr
            } = rr;
            var xr;
            if ("chunked" === Wr.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Vr = null === (xr = Wr.headers.get("Content-Type")) || void 0 === xr ? void 0 : xr.toLowerCase(),
              Zr = aV.some((rr => null == Vr ? void 0 : Vr.startsWith(rr)));
            if (Vr && Zr) return `Content-Type ${Vr} is not supported`;
            const {
              hostname: dr,
              isHostDenied: Rr
            } = qx(mr, or);
            return Rr ? dr + " is in deny list" : null
          }({
            r: Wr,
            options: or,
            url: mr
          });
          return Ux(xr) ? kV(Wr, or) : Promise.resolve(xr)
        }))).apply(this, arguments)
      }
      let tV = null;

      function eV(rr, Wr, or) {
        if (!("performance" in Wr)) return () => {};
        if (tV) return nV.warn("Network observer already initialised, doing nothing"), () => {};
        const xr = or ? Object.assign({}, oV, or) : oV;
        let Zr = !0,
          dr = !1;
        const Rr = Wr => {
            if (!Zr) return;
            const or = [];
            let Vr = !1;
            Wr.requests.forEach((rr => {
              const Wr = "serverTiming" === rr.entryType;
              if (Wr && Vr) return;
              let mr;
              try {
                mr = xr.maskRequestFn(rr)
              } catch (rr) {
                return dr || (dr = !0, nV.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Wr || (Vr = !0))
              }
              Wr || (Vr = !mr || (rr => !!rr && XV.has(rr))(mr)), mr && or.push(mr)
            })), or.length > 0 && rr(mr(mr({}, Wr), {}, {
              requests: or
            }))
          },
          gr = function(rr, Wr, or) {
            try {
              rr({
                requests: UV(Wr, or).flatMap((rr => FV(Wr, {
                  entry: rr,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (rr) {
              nV.error("Failed to capture initial performance entries for network capture", rr)
            }
            const mr = Wr.PerformanceObserver,
              xr = null == mr ? void 0 : mr.supportedEntryTypes;
            if (!mr || !nx(xr)) return;
            const Vr = xr.filter((rr => or.performanceEntryTypeToObserve.includes(rr)));
            if (!Vr.length) return;
            const Zr = new mr((mr => {
              rr({
                requests: mr.getEntries().filter((rr => SV(rr) || EV(rr) && or.initiatorTypes.includes(rr.initiatorType) && (rr => !or.recordBody && !or.recordHeaders || "xmlhttprequest" !== rr.initiatorType && "fetch" !== rr.initiatorType)(rr))).flatMap((rr => FV(Wr, {
                  entry: rr,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Zr.observe({
              entryTypes: Vr
            }), () => {
              Zr.disconnect()
            }
          }(Rr, Wr, xr),
          Xr = xr.recordHeaders || xr.recordBody;
        if (!gr && !Xr) return Zr = !1, BV;
        let nr = () => {},
          Sr = () => {};
        return Xr && (nr = function(rr, Wr, or) {
          if (!or.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const mr = zV("request", or.recordHeaders),
            xr = zV("response", or.recordHeaders),
            Vr = Jx(Wr.XMLHttpRequest.prototype, "open", (Vr => function(Zr, dr) {
              let Rr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                gr = arguments.length > 3 ? arguments[3] : void 0,
                Xr = arguments.length > 4 ? arguments[4] : void 0;
              const nr = this;
              try {
                const Vr = new Request(dr),
                  Rr = {};
                let gr, Xr;
                const Sr = {},
                  Er = nr.setRequestHeader.bind(nr);
                nr.setRequestHeader = (rr, Wr) => (Sr[rr] = Wr, Er(rr, Wr)), mr && (Rr.requestHeaders = Sr);
                const Br = nr.send.bind(nr);
                nr.send = rr => (KV({
                  type: "request",
                  headers: Sr,
                  url: dr,
                  recordBody: or.recordBody
                }) && (Rr.requestBody = QV({
                  body: rr,
                  options: or,
                  url: dr
                })), gr = Wr.performance.now(), Br(rr));
                const Nr = () => {
                    nr.removeEventListener("readystatechange", Ur), nr.removeEventListener("error", Nr), nr.removeEventListener("abort", Nr), nr.removeEventListener("timeout", Nr)
                  },
                  Ur = () => {
                    if (nr.readyState !== nr.DONE) return;
                    Nr(), Xr = Wr.performance.now();
                    const mr = {};
                    nr.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((rr => {
                      const Wr = rr.split(": "),
                        or = Wr.shift(),
                        xr = Wr.join(": ");
                      or && (mr[or] = xr)
                    })), xr && (Rr.responseHeaders = mr), KV({
                      type: "response",
                      headers: mr,
                      url: dr,
                      recordBody: or.recordBody
                    }) && (Rr.responseBody = QV({
                      body: nr.response,
                      options: or,
                      url: dr
                    })), LV(Wr, "xmlhttprequest", Vr.url, gr, Xr).then((or => {
                      rr({
                        requests: FV(Wr, {
                          entry: or,
                          method: Zr,
                          status: null == nr ? void 0 : nr.status,
                          networkRequest: Rr,
                          start: gr,
                          end: Xr,
                          url: dr.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                nr.addEventListener("readystatechange", Ur), nr.addEventListener("error", Nr), nr.addEventListener("abort", Nr), nr.addEventListener("timeout", Nr)
              } catch (rr) {
                nV.error("Failed to instrument XHR for network capture", rr)
              }
              Vr.call(nr, Zr, dr.toString(), Rr, gr, Xr)
            }));
          return () => {
            Vr()
          }
        }(Rr, Wr, xr), Sr = !0 === xr.captureFetchSynchronously ? function(rr, Wr, or) {
          if (!or.initiatorTypes.includes("fetch")) return () => {};
          const mr = zV("request", or.recordHeaders),
            xr = zV("response", or.recordHeaders),
            Zr = Jx(Wr, "fetch", (Zr => function(dr, Rr) {
              let gr;
              try {
                gr = new Request(dr, Rr)
              } catch (rr) {
                nV.error("Failed to instrument fetch for network capture", rr);
                try {
                  return Promise.resolve(Zr(dr, Rr))
                } catch (rr) {
                  return new Promise(((or, mr) => mr(rr)))
                }
              }
              const Xr = {};
              let nr, Sr;
              const Er = Vr((function*() {
                  try {
                    const rr = {};
                    gr.headers.forEach(((Wr, or) => {
                      rr[or] = Wr
                    })), mr && (Xr.requestHeaders = rr), !CV(null == Rr ? void 0 : Rr.body) && KV({
                      type: "request",
                      headers: rr,
                      url: dr,
                      recordBody: or.recordBody
                    }) && (Xr.requestBody = yield hV({
                      r: gr,
                      options: or,
                      url: dr
                    }))
                  } catch (rr) {
                    nV.error("Failed to record fetch request for network capture", rr)
                  }
                }))(),
                Br = (Nr = Vr((function*(rr) {
                  try {
                    const Wr = {};
                    rr.headers.forEach(((rr, or) => {
                      Wr[or] = rr
                    })), xr && (Xr.responseHeaders = Wr), KV({
                      type: "response",
                      headers: Wr,
                      url: dr,
                      recordBody: or.recordBody
                    }) && (Xr.responseBody = yield bV({
                      r: rr,
                      options: or,
                      url: dr
                    }))
                  } catch (rr) {
                    nV.error("Failed to record fetch response for network capture", rr)
                  }
                })), function(rr) {
                  return Nr.apply(this, arguments)
                });
              var Nr;
              try {
                nr = Wr.performance.now()
              } catch (rr) {}
              let Ur;
              try {
                Ur = DV(dr) ? Zr(gr) : Zr(dr, Rr)
              } catch (rr) {
                Ur = new Promise(((or, mr) => mr(rr)))
              }
              const zr = Promise.resolve(Ur).then((rr => {
                try {
                  Sr = Wr.performance.now()
                } catch (rr) {}
                return {
                  status: "fulfilled",
                  response: rr
                }
              }), (rr => ({
                status: "rejected",
                error: rr
              })));
              return Vr((function*() {
                let or;
                try {
                  yield Er;
                  const rr = yield zr;
                  if ("rejected" === rr.status) throw rr.error;
                  return or = rr.response, yield Br(or), or
                } finally {
                  (mr = or, LV(Wr, "fetch", gr.url, nr, Sr).then((or => {
                    rr({
                      requests: FV(Wr, {
                        entry: or,
                        method: gr.method,
                        status: null == mr ? void 0 : mr.status,
                        networkRequest: Xr,
                        start: nr,
                        end: Sr,
                        url: gr.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var mr
              }))()
            }));
          return () => {
            Zr()
          }
        }(Rr, Wr, xr) : function(rr, Wr, or) {
          if (!or.initiatorTypes.includes("fetch")) return () => {};
          const mr = zV("request", or.recordHeaders),
            xr = zV("response", or.recordHeaders),
            Zr = Jx(Wr, "fetch", (Zr => function() {
              var dr = Vr((function*(Vr, dr) {
                let Rr, gr;
                try {
                  Rr = new Request(Vr, dr)
                } catch (rr) {
                  return nV.error("Failed to instrument fetch for network capture", rr), Zr(Vr, dr)
                }
                const Xr = {};
                let nr, Sr;
                try {
                  try {
                    const rr = {};
                    Rr.headers.forEach(((Wr, or) => {
                      rr[or] = Wr
                    })), mr && (Xr.requestHeaders = rr), !CV(null == dr ? void 0 : dr.body) && KV({
                      type: "request",
                      headers: rr,
                      url: Vr,
                      recordBody: or.recordBody
                    }) && (Xr.requestBody = yield hV({
                      r: Rr,
                      options: or,
                      url: Vr
                    }))
                  } catch (rr) {
                    nV.error("Failed to record fetch request for network capture", rr)
                  }
                  nr = Wr.performance.now(), gr = DV(Vr) ? yield Zr(Rr): yield Zr(Vr, dr), Sr = Wr.performance.now();
                  try {
                    const rr = {};
                    gr.headers.forEach(((Wr, or) => {
                      rr[or] = Wr
                    })), xr && (Xr.responseHeaders = rr), KV({
                      type: "response",
                      headers: rr,
                      url: Vr,
                      recordBody: or.recordBody
                    }) && (Xr.responseBody = yield bV({
                      r: gr,
                      options: or,
                      url: Vr
                    }))
                  } catch (rr) {
                    nV.error("Failed to record fetch response for network capture", rr)
                  }
                  return gr
                } finally {
                  LV(Wr, "fetch", Rr.url, nr, Sr).then((or => {
                    rr({
                      requests: FV(Wr, {
                        entry: or,
                        method: Rr.method,
                        status: null == gr ? void 0 : gr.status,
                        networkRequest: Xr,
                        start: nr,
                        end: Sr,
                        url: Rr.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(rr, Wr) {
                return dr.apply(this, arguments)
              }
            }()));
          return () => {
            Zr()
          }
        }(Rr, Wr, xr)), tV = () => {
          Zr = !1, null == gr || gr(), nr(), Sr(), tV = null
        }, tV
      }
      const IV = "$replay_override_sampling",
        vV = "$replay_override_linked_flag",
        MV = "$replay_override_url_trigger",
        JV = "$replay_override_event_trigger",
        qV = "$session_is_sampled",
        HV = "$session_recording_url_trigger_activated_session",
        uV = "$session_recording_event_trigger_activated_session",
        TV = "$posthog_sr_group_event_trigger_",
        YV = "$posthog_sr_group_url_trigger_",
        sV = "$sess_rec_flush_size",
        yV = "$sdk_debug_replay_event_trigger_status",
        iV = "$sdk_debug_replay_linked_flag_trigger_status",
        PV = "$sdk_debug_replay_matched_recording_trigger_groups",
        jV = "$sdk_debug_replay_pending_trigger_conditions",
        rZ = "$sdk_debug_replay_remote_trigger_matching_config",
        WZ = "$sdk_debug_replay_trigger_groups_count",
        oZ = "$sdk_debug_replay_url_trigger_status",
        mZ = "$sdk_debug_rrweb_attached",
        xZ = "$sdk_debug_rrweb_start_attempted",
        VZ = "$session_recording_start_reason",
        ZZ = "disabled",
        dZ = "sampled",
        RZ = "active",
        gZ = "buffering",
        XZ = "paused",
        nZ = "rrweb_error",
        SZ = "trigger_activated",
        EZ = "trigger_pending",
        BZ = "trigger_disabled";

      function NZ(rr, Wr, or, mr, xr, Vr) {
        return 0 === Wr ? BZ : (null == rr ? void 0 : rr.get_property(or ? mr + or : xr)) === Vr ? SZ : EZ
      }

      function UZ(rr, Wr, or) {
        return Wr.some((Wr => {
          var mr;
          return "regex" === Wr.matching && (null !== (mr = null == or ? void 0 : or.get(Wr.url)) && void 0 !== mr ? mr : new RegExp(Wr.url)).test(rr)
        }))
      }

      function zZ(rr) {
        return rr.includes("trigger_activated") ? SZ : rr.includes("trigger_pending") ? EZ : BZ
      }

      function DZ(rr) {
        const Wr = new Set(rr);
        switch (Wr.delete(BZ), Wr.size) {
          case 0:
            return BZ;
          case 1:
            return Array.from(Wr)[0];
          default:
            return EZ
        }
      }
      var pZ = class {
          constructor(rr) {
            this.q = rr
          }
          triggerStatus(rr) {
            return zZ(this.q.map((Wr => Wr.triggerStatus(rr))))
          }
          triggerStatusNoSideEffects(rr) {
            return zZ(this.q.map((Wr => Wr.triggerStatusNoSideEffects(rr))))
          }
          stop() {
            this.q.forEach((rr => rr.stop()))
          }
        },
        KZ = class {
          constructor(rr) {
            this.q = rr
          }
          triggerStatus(rr) {
            return DZ(this.q.map((Wr => Wr.triggerStatus(rr))))
          }
          triggerStatusNoSideEffects(rr) {
            return DZ(this.q.map((Wr => Wr.triggerStatusNoSideEffects(rr))))
          }
          stop() {
            this.q.forEach((rr => rr.stop()))
          }
        },
        LZ = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return SZ
          }
          stop() {}
        };
      const lZ = rr => "sessionRecording" in rr;
      var QZ = class {
          constructor(rr, Wr) {
            this._instance = rr, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Wr
          }
          onConfig(rr) {
            var Wr, or;
            this.j = (lZ(rr) ? Ex(rr.sessionRecording) ? null === (Wr = rr.sessionRecording) || void 0 === Wr ? void 0 : Wr.urlTriggers : [] : null == rr ? void 0 : rr.urlTriggers) || [], this.B = (lZ(rr) ? Ex(rr.sessionRecording) ? null === (or = rr.sessionRecording) || void 0 === or ? void 0 : or.urlBlocklist : [] : null == rr ? void 0 : rr.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const rr of this.j)
              if ("regex" === rr.matching && !this.H.has(rr.url)) try {
                this.H.set(rr.url, new RegExp(rr.url))
              } catch (Wr) {
                cx.error("Invalid URL trigger regex pattern:", rr.url, Wr)
              }
            for (const rr of this.B)
              if ("regex" === rr.matching && !this.U.has(rr.url)) try {
                this.U.set(rr.url, new RegExp(rr.url))
              } catch (Wr) {
                cx.error("Invalid URL blocklist regex pattern:", rr.url, Wr)
              }
          }
          onRemoteConfig(rr) {
            this.onConfig(rr)
          }
          Z(rr) {
            return NZ(this._instance, this.j.length, this.V, YV, HV, rr)
          }
          triggerStatus(rr) {
            const Wr = this.triggerStatusNoSideEffects(rr);
            return this._instance.register_for_session({
              [oZ]: Wr
            }), Wr
          }
          triggerStatusNoSideEffects(rr) {
            return this.Z(rr)
          }
          isCurrentUrlBlocked() {
            const rr = Hx(this._instance);
            if (!rr) return !1;
            try {
              return UZ(rr, this.B, this.U)
            } catch (rr) {
              return !0
            }
          }
          checkUrlBlocklist(rr, Wr) {
            const or = Hx(this._instance);
            if (!or) return;
            if (or === this.W) return;
            this.W = or;
            const mr = this.urlBlocked,
              xr = UZ(or, this.B, this.U);
            mr && xr || (xr && !mr ? rr() : !xr && mr && Wr())
          }
          checkUrlTriggerConditions(rr, Wr, or, mr) {
            const xr = Hx(this._instance);
            if (!xr) return;
            if (xr === this.W) return;
            this.W = xr;
            const Vr = this.urlBlocked,
              Zr = UZ(xr, this.B, this.U);
            Zr && !Vr ? rr() : !Zr && Vr && Wr();
            const dr = this.Z(mr) === SZ,
              Rr = UZ(xr, this.j, this.H);
            !dr && Rr && or("url", xr)
          }
          stop() {
            this.W = ""
          }
        },
        FZ = class {
          constructor(rr) {
            this._instance = rr, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const rr = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [iV]: rr
            }), rr
          }
          triggerStatusNoSideEffects() {
            let rr = EZ;
            return zx(this.linkedFlag) && (rr = BZ), this.linkedFlagSeen && (rr = SZ), rr
          }
          onConfig(rr, Wr) {
            var or;
            if (this.linkedFlag = (lZ(rr) ? Ex(rr.sessionRecording) ? null === (or = rr.sessionRecording) || void 0 === or ? void 0 : or.linkedFlag : null : null == rr ? void 0 : rr.linkedFlag) || null, !zx(this.linkedFlag) && !this.linkedFlagSeen) {
              const rr = Nx(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                or = Nx(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((mr, xr) => {
                let Vr = !1;
                if (Ex(xr) && rr in xr) {
                  const Wr = xr[rr];
                  Vr = px(Wr) ? !0 === Wr : or ? Wr === or : !!Wr
                }
                const Zr = Vr && !this.linkedFlagSeen;
                this.linkedFlagSeen = Vr, Zr && Wr(rr, or)
              }))
            }
          }
          onRemoteConfig(rr, Wr) {
            this.onConfig(rr, Wr)
          }
          stop() {
            this.J()
          }
        },
        aZ = class {
          constructor(rr, Wr) {
            this._instance = rr, this.K = [], this.V = Wr
          }
          onConfig(rr) {
            var Wr;
            this.K = (lZ(rr) ? Ex(rr.sessionRecording) ? null === (Wr = rr.sessionRecording) || void 0 === Wr ? void 0 : Wr.eventTriggers : [] : null == rr ? void 0 : rr.eventTriggers) || []
          }
          onRemoteConfig(rr) {
            this.onConfig(rr)
          }
          X(rr) {
            return NZ(this._instance, this.K.length, this.V, TV, uV, rr)
          }
          triggerStatus(rr) {
            const Wr = this.triggerStatusNoSideEffects(rr);
            return this._instance.register_for_session({
              [yV]: Wr
            }), Wr
          }
          triggerStatusNoSideEffects(rr) {
            return this.X(rr)
          }
          checkEventTriggerConditions(rr, Wr, or) {
            if (0 === this.K.length) return;
            const mr = this.X(or) === SZ,
              xr = this.K.includes(rr);
            !mr && xr && Wr("event", rr)
          }
          stop() {}
        },
        CZ = class {
          constructor(rr, Wr, or) {
            if (this._instance = rr, this.group = Wr, this.Y = new QZ(rr, Wr.id), this.tt = new aZ(rr, Wr.id), this.et = new FZ(rr), Wr.conditions.events && Wr.conditions.events.length > 0 || Wr.conditions.urls && Wr.conditions.urls.length > 0 || Wr.conditions.flag) {
              const rr = (Wr.conditions.events || []).map((rr => rr.name)),
                mr = {
                  urlTriggers: Wr.conditions.urls || [],
                  eventTriggers: rr,
                  linkedFlag: Wr.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(mr), this.tt.onConfig(mr), this.et.onConfig(mr, or);
              const xr = [this.tt, this.Y, this.et];
              this.nt = "any" === Wr.conditions.matchType ? new pZ(xr) : new KZ(xr)
            } else this.nt = new LZ
          }
          triggerStatus(rr) {
            return this.nt.triggerStatus(rr)
          }
          triggerStatusNoSideEffects(rr) {
            return this.nt.triggerStatusNoSideEffects(rr)
          }
          getPendingTriggerConditions(rr) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(rr) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(rr)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(rr)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((rr => {
              let {
                status: Wr
              } = rr;
              return Wr === EZ
            })).map((rr => {
              let {
                label: Wr
              } = rr;
              return Wr
            }))
          }
          checkEventTriggerConditions(rr, Wr, or) {
            this.tt.checkEventTriggerConditions(rr, Wr, or)
          }
          checkUrlTriggerConditions(rr, Wr, or, mr) {
            this.Y.checkUrlTriggerConditions(rr, Wr, or, mr)
          }
          activateTrigger(rr, Wr) {
            var or;
            const mr = "url" === rr ? YV + this.group.id : TV + this.group.id;
            null === (or = this._instance.persistence) || void 0 === or || or.register({
              [mr]: Wr
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function AZ(rr) {
        if (rr.rrwebError) return nZ;
        if (!rr.receivedFlags) return gZ;
        if (!rr.isRecordingEnabled) return ZZ;
        if (rr.urlTriggerMatching.urlBlocked) return XZ;
        const Wr = !0 === rr.isSampled,
          or = new pZ([rr.eventTriggerMatching, rr.urlTriggerMatching, rr.linkedFlagMatching]).triggerStatus(rr.sessionId);
        return Wr ? dZ : "trigger_activated" === or ? RZ : "trigger_pending" === or ? gZ : !1 === rr.isSampled ? ZZ : RZ
      }

      function fZ(rr) {
        if (rr.rrwebError) return nZ;
        if (!rr.receivedFlags) return gZ;
        if (!rr.isRecordingEnabled) return ZZ;
        if (rr.urlTriggerMatching.urlBlocked) return XZ;
        const Wr = new KZ([rr.eventTriggerMatching, rr.urlTriggerMatching, rr.linkedFlagMatching]).triggerStatus(rr.sessionId),
          or = Wr !== BZ,
          mr = px(rr.isSampled);
        return or && "trigger_pending" === Wr ? gZ : or && "trigger_disabled" === Wr || mr && !rr.isSampled ? ZZ : !0 === rr.isSampled ? dZ : RZ
      }

      function wZ() {
        const rr = [];
        return function(Wr, or) {
          if (Ex(or) || nx(or)) {
            for (; rr.length > 0 && rr[rr.length - 1] !== this;) rr.pop();
            return rr.includes(or) ? "[Circular]" : (rr.push(or), or)
          }
          return or
        }
      }

      function OZ(rr) {
        try {
          const Wr = JSON.stringify(rr, wZ());
          return Wr ? new Blob([Wr]).size : 0
        } catch (rr) {
          return -1
        }
      }

      function kZ(rr) {
        if (Ux(rr)) return 4;
        if (Bx(rr)) return 0;
        switch (typeof rr) {
          case "string":
            return rr.length + 2;
          case "number":
            return String(rr).length;
          case "boolean":
            return rr ? 4 : 5;
          case "object": {
            if (nx(rr)) {
              let Wr = 2;
              for (let or = 0; rr.length > or; or++) {
                or > 0 && (Wr += 1);
                const mr = rr[or];
                Wr += Bx(mr) || Ux(mr) ? 4 : kZ(mr)
              }
              return Wr
            }
            const Wr = rr;
            let or = 2,
              mr = !0;
            for (const rr in Wr) {
              if (!{}.hasOwnProperty.call(Wr, rr)) continue;
              const xr = Wr[rr];
              Bx(xr) || (mr || (or += 1), mr = !1, or += rr.length + 3 + kZ(xr))
            }
            return or
          }
          default:
            return 0
        }
      }

      function hZ(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (rr.size >= Wr && rr.data.length > 1) {
          const Wr = Math.floor(rr.data.length / 2),
            or = rr.sizes.slice(0, Wr),
            mr = rr.sizes.slice(Wr);
          return [hZ({
            size: or.reduce(((rr, Wr) => rr + Wr), 0),
            data: rr.data.slice(0, Wr),
            sizes: or,
            sessionId: rr.sessionId,
            windowId: rr.windowId
          }), hZ({
            size: mr.reduce(((rr, Wr) => rr + Wr), 0),
            data: rr.data.slice(Wr),
            sizes: mr,
            sessionId: rr.sessionId,
            windowId: rr.windowId
          })].flatMap((rr => rr))
        }
        return [rr]
      }
      var cZ = Uint8Array,
        bZ = Uint16Array,
        GZ = Uint32Array,
        tZ = new cZ([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        eZ = new cZ([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        IZ = new cZ([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        vZ = function(rr, Wr) {
          for (var or = new bZ(31), mr = 0; 31 > mr; ++mr) or[mr] = Wr += 1 << rr[mr - 1];
          var xr = new GZ(or[30]);
          for (mr = 1; 30 > mr; ++mr)
            for (var Vr = or[mr]; or[mr + 1] > Vr; ++Vr) xr[Vr] = Vr - or[mr] << 5 | mr;
          return [or, xr]
        },
        MZ = vZ(tZ, 2),
        JZ = MZ[1];
      MZ[0][28] = 258, JZ[258] = 28;
      for (var qZ = vZ(eZ, 0)[1], HZ = new bZ(32768), uZ = 0; 32768 > uZ; ++uZ) {
        var TZ = (43690 & uZ) >>> 1 | (21845 & uZ) << 1;
        HZ[uZ] = ((65280 & (TZ = (61680 & (TZ = (52428 & TZ) >>> 2 | (13107 & TZ) << 2)) >>> 4 | (3855 & TZ) << 4)) >>> 8 | (255 & TZ) << 8) >>> 1
      }
      var YZ = function(rr, Wr, or) {
          for (var mr = rr.length, xr = 0, Vr = new bZ(Wr); mr > xr; ++xr) ++Vr[rr[xr] - 1];
          var Zr, dr = new bZ(Wr);
          for (xr = 0; Wr > xr; ++xr) dr[xr] = dr[xr - 1] + Vr[xr - 1] << 1;
          if (or) {
            Zr = new bZ(1 << Wr);
            var Rr = 15 - Wr;
            for (xr = 0; mr > xr; ++xr)
              if (rr[xr])
                for (var gr = xr << 4 | rr[xr], Xr = Wr - rr[xr], nr = dr[rr[xr] - 1]++ << Xr, Sr = nr | (1 << Xr) - 1; Sr >= nr; ++nr) Zr[HZ[nr] >>> Rr] = gr
          } else
            for (Zr = new bZ(mr), xr = 0; mr > xr; ++xr) Zr[xr] = HZ[dr[rr[xr] - 1]++] >>> 15 - rr[xr];
          return Zr
        },
        sZ = new cZ(288);
      for (uZ = 0; 144 > uZ; ++uZ) sZ[uZ] = 8;
      for (uZ = 144; 256 > uZ; ++uZ) sZ[uZ] = 9;
      for (uZ = 256; 280 > uZ; ++uZ) sZ[uZ] = 7;
      for (uZ = 280; 288 > uZ; ++uZ) sZ[uZ] = 8;
      var yZ = new cZ(32);
      for (uZ = 0; 32 > uZ; ++uZ) yZ[uZ] = 5;
      var iZ = YZ(sZ, 9, 0),
        PZ = YZ(yZ, 5, 0),
        jZ = function(rr) {
          return (rr / 8 | 0) + (7 & rr && 1)
        },
        rd = function(rr, Wr, or) {
          (null == Wr || 0 > Wr) && (Wr = 0), (null == or || or > rr.length) && (or = rr.length);
          var mr = new(rr instanceof bZ ? bZ : rr instanceof GZ ? GZ : cZ)(or - Wr);
          return mr.set(rr.subarray(Wr, or)), mr
        },
        Wd = function(rr, Wr, or) {
          var mr = Wr / 8 | 0;
          rr[mr] |= or <<= 7 & Wr, rr[mr + 1] |= or >>> 8
        },
        od = function(rr, Wr, or) {
          var mr = Wr / 8 | 0;
          rr[mr] |= or <<= 7 & Wr, rr[mr + 1] |= or >>> 8, rr[mr + 2] |= or >>> 16
        },
        md = function(rr, Wr) {
          for (var or = [], mr = 0; rr.length > mr; ++mr) rr[mr] && or.push({
            s: mr,
            f: rr[mr]
          });
          var xr = or.length,
            Vr = or.slice();
          if (!xr) return [new cZ(0), 0];
          if (1 == xr) {
            var Zr = new cZ(or[0].s + 1);
            return Zr[or[0].s] = 1, [Zr, 1]
          }
          or.sort((function(rr, Wr) {
            return rr.f - Wr.f
          })), or.push({
            s: -1,
            f: 25001
          });
          var dr = or[0],
            Rr = or[1],
            gr = 0,
            Xr = 1,
            nr = 2;
          for (or[0] = {
              s: -1,
              f: dr.f + Rr.f,
              l: dr,
              r: Rr
            }; Xr != xr - 1;) dr = or[or[nr].f > or[gr].f ? gr++ : nr++], Rr = or[gr != Xr && or[nr].f > or[gr].f ? gr++ : nr++], or[Xr++] = {
            s: -1,
            f: dr.f + Rr.f,
            l: dr,
            r: Rr
          };
          var Sr = Vr[0].s;
          for (mr = 1; xr > mr; ++mr) Vr[mr].s > Sr && (Sr = Vr[mr].s);
          var Er = new bZ(Sr + 1),
            Br = xd(or[Xr - 1], Er, 0);
          if (Br > Wr) {
            mr = 0;
            var Nr = 0,
              Ur = Br - Wr,
              zr = 1 << Ur;
            for (Vr.sort((function(rr, Wr) {
                return Er[Wr.s] - Er[rr.s] || rr.f - Wr.f
              })); xr > mr; ++mr) {
              var Dr = Vr[mr].s;
              if (Wr >= Er[Dr]) break;
              Nr += zr - (1 << Br - Er[Dr]), Er[Dr] = Wr
            }
            for (Nr >>>= Ur; Nr > 0;) {
              var pr = Vr[mr].s;
              Wr > Er[pr] ? Nr -= 1 << Wr - Er[pr]++ - 1 : ++mr
            }
            for (; mr >= 0 && Nr; --mr) {
              var Kr = Vr[mr].s;
              Er[Kr] == Wr && (--Er[Kr], ++Nr)
            }
            Br = Wr
          }
          return [new cZ(Er), Br]
        },
        xd = function(rr, Wr, or) {
          return -1 == rr.s ? Math.max(xd(rr.l, Wr, or + 1), xd(rr.r, Wr, or + 1)) : Wr[rr.s] = or
        },
        Vd = function(rr) {
          for (var Wr = rr.length; Wr && !rr[--Wr];);
          for (var or = new bZ(++Wr), mr = 0, xr = rr[0], Vr = 1, Zr = function(rr) {
              or[mr++] = rr
            }, dr = 1; Wr >= dr; ++dr)
            if (rr[dr] == xr && dr != Wr) ++Vr;
            else {
              if (!xr && Vr > 2) {
                for (; Vr > 138; Vr -= 138) Zr(32754);
                Vr > 2 && (Zr(Vr > 10 ? Vr - 11 << 5 | 28690 : Vr - 3 << 5 | 12305), Vr = 0)
              } else if (Vr > 3) {
                for (Zr(xr), --Vr; Vr > 6; Vr -= 6) Zr(8304);
                Vr > 2 && (Zr(Vr - 3 << 5 | 8208), Vr = 0)
              }
              for (; Vr--;) Zr(xr);
              Vr = 1, xr = rr[dr]
            } return [or.subarray(0, mr), Wr]
        },
        Zd = function(rr, Wr) {
          for (var or = 0, mr = 0; Wr.length > mr; ++mr) or += rr[mr] * Wr[mr];
          return or
        },
        dd = function(rr, Wr, or) {
          var mr = or.length,
            xr = jZ(Wr + 2);
          rr[xr] = 255 & mr, rr[xr + 1] = mr >>> 8, rr[xr + 2] = 255 ^ rr[xr], rr[xr + 3] = 255 ^ rr[xr + 1];
          for (var Vr = 0; mr > Vr; ++Vr) rr[xr + Vr + 4] = or[Vr];
          return 8 * (xr + 4 + mr)
        },
        Rd = function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
          Wd(Wr, Xr++, or), ++xr[256];
          for (var nr = md(xr, 15), Sr = nr[0], Er = nr[1], Br = md(Vr, 15), Nr = Br[0], Ur = Br[1], zr = Vd(Sr), Dr = zr[0], pr = zr[1], Kr = Vd(Nr), Lr = Kr[0], lr = Kr[1], Qr = new bZ(19), Fr = 0; Dr.length > Fr; ++Fr) Qr[31 & Dr[Fr]]++;
          for (Fr = 0; Lr.length > Fr; ++Fr) Qr[31 & Lr[Fr]]++;
          for (var ar = md(Qr, 7), Cr = ar[0], Ar = ar[1], fr = 19; fr > 4 && !Cr[IZ[fr - 1]]; --fr);
          var wr, Or, kr, hr, cr = gr + 5 << 3,
            br = Zd(xr, sZ) + Zd(Vr, yZ) + Zr,
            Gr = Zd(xr, Sr) + Zd(Vr, Nr) + Zr + 14 + 3 * fr + Zd(Qr, Cr) + (2 * Qr[16] + 3 * Qr[17] + 7 * Qr[18]);
          if (br >= cr && Gr >= cr) return dd(Wr, Xr, rr.subarray(Rr, Rr + gr));
          if (Wd(Wr, Xr, 1 + (br > Gr)), Xr += 2, br > Gr) {
            wr = YZ(Sr, Er, 0), Or = Sr, kr = YZ(Nr, Ur, 0), hr = Nr;
            var tr = YZ(Cr, Ar, 0);
            for (Wd(Wr, Xr, pr - 257), Wd(Wr, Xr + 5, lr - 1), Wd(Wr, Xr + 10, fr - 4), Xr += 14, Fr = 0; fr > Fr; ++Fr) Wd(Wr, Xr + 3 * Fr, Cr[IZ[Fr]]);
            Xr += 3 * fr;
            for (var er = [Dr, Lr], Ir = 0; 2 > Ir; ++Ir) {
              var vr = er[Ir];
              for (Fr = 0; vr.length > Fr; ++Fr) Wd(Wr, Xr, tr[Mr = 31 & vr[Fr]]), Xr += Cr[Mr], Mr > 15 && (Wd(Wr, Xr, vr[Fr] >>> 5 & 127), Xr += vr[Fr] >>> 12)
            }
          } else wr = iZ, Or = sZ, kr = PZ, hr = yZ;
          for (Fr = 0; dr > Fr; ++Fr)
            if (mr[Fr] > 255) {
              var Mr;
              od(Wr, Xr, wr[257 + (Mr = mr[Fr] >>> 18 & 31)]), Xr += Or[Mr + 257], Mr > 7 && (Wd(Wr, Xr, mr[Fr] >>> 23 & 31), Xr += tZ[Mr]);
              var Jr = 31 & mr[Fr];
              od(Wr, Xr, kr[Jr]), Xr += hr[Jr], Jr > 3 && (od(Wr, Xr, mr[Fr] >>> 5 & 8191), Xr += eZ[Jr])
            } else od(Wr, Xr, wr[mr[Fr]]), Xr += Or[mr[Fr]];
          return od(Wr, Xr, wr[256]), Xr + Or[256]
        },
        gd = new GZ([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Xd = (new cZ(0), function() {
          for (var rr = new GZ(256), Wr = 0; 256 > Wr; ++Wr) {
            for (var or = Wr, mr = 9; --mr;) or = (1 & or && 3988292384) ^ or >>> 1;
            rr[Wr] = or
          }
          return rr
        }()),
        nd = function(rr, Wr, or) {
          for (; or; ++Wr) rr[Wr] = or, or >>>= 8
        };

      function Sd(rr, Wr) {
        var or = "";
        if (!Wr && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(rr);
        for (var mr = 0; rr.length > mr;) {
          var xr = rr[mr++];
          128 > xr || Wr ? or += String.fromCharCode(xr) : 224 > xr ? or += String.fromCharCode((31 & xr) << 6 | 63 & rr[mr++]) : 240 > xr ? or += String.fromCharCode((15 & xr) << 12 | (63 & rr[mr++]) << 6 | 63 & rr[mr++]) : (xr = ((15 & xr) << 18 | (63 & rr[mr++]) << 12 | (63 & rr[mr++]) << 6 | 63 & rr[mr++]) - 65536, or += String.fromCharCode(55296 | xr >> 10, 56320 | 1023 & xr))
        }
        return or
      }
      var Ed = class {
        constructor(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var or, mr, xr, Vr;
          this._rrweb = rr, this.it = Wr, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const rr = Date.now(),
              Wr = rr - this.ot;
            Wr > 0 ? (this.ct = Math.min(this.dt, this.ct + Wr / 1e3 * this.ht), this.ot = rr) : this.ot = rr
          }, this.ft = rr => {
            if (!this.rt[rr]) {
              var Wr, or;
              this.rt[rr] = !0;
              const mr = this.vt(rr);
              null === (Wr = (or = this.it).onBlockedNode) || void 0 === Wr || Wr.call(or, rr, mr)
            }
          }, this.yt = rr => {
            const Wr = this.vt(rr);
            if ("svg" !== (null == Wr ? void 0 : Wr.nodeName) && Wr instanceof Element) {
              const rr = Wr.closest("svg");
              if (rr) return [this._rrweb.mirror.getId(rr), rr]
            }
            return [rr, Wr]
          }, this.vt = rr => this._rrweb.mirror.RH(rr), this.bt = rr => {
            var Wr, or, mr, xr, Vr, Zr, dr, Rr;
            return (null !== (Wr = null === (or = rr.removes) || void 0 === or ? void 0 : or.length) && void 0 !== Wr ? Wr : 0) + (null !== (mr = null === (xr = rr.attributes) || void 0 === xr ? void 0 : xr.length) && void 0 !== mr ? mr : 0) + (null !== (Vr = null === (Zr = rr.texts) || void 0 === Zr ? void 0 : Zr.length) && void 0 !== Vr ? Vr : 0) + (null !== (dr = null === (Rr = rr.adds) || void 0 === Rr ? void 0 : Rr.length) && void 0 !== dr ? dr : 0)
          }, this.throttleMutations = rr => {
            if (3 !== rr.type || 0 !== rr.data.source) return rr;
            const Wr = rr.data,
              or = this.bt(Wr);
            if (Wr.attributes) {
              const rr = Wr.attributes.length;
              Wr.attributes = Wr.attributes.filter((rr => {
                const [Wr] = this.yt(rr.id);
                return !this.wt.consumeRateLimit(Wr) && rr
              }));
              const or = rr - Wr.attributes.length;
              var mr, xr;
              or > 0 && (null === (mr = (xr = this.it).onDroppedAttributeMutations) || void 0 === mr || mr.call(xr, or))
            }
            const Vr = this.bt(Wr);
            if (0 === Vr && or !== Vr) return;
            if (this.kt) return rr;
            this.ut();
            const Zr = kZ(rr);
            var dr, Rr;
            return Zr > this.ct ? (null === (dr = (Rr = this.it).onDroppedOversizedMutation) || void 0 === dr || dr.call(Rr, Zr), void this._t()) : (this.ct -= Zr, rr)
          }, this._t = () => {
            if (this.St) return;
            const rr = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var rr, Wr;
              this.St = void 0, this.st = Date.now(), null === (rr = (Wr = this.it).requestFullSnapshot) || void 0 === rr || rr.call(Wr)
            }), rr)
          }, this.wt = new lx({
            bucketSize: null !== (or = this.it.bucketSize) && void 0 !== or ? or : 100,
            refillRate: null !== (mr = this.it.refillRate) && void 0 !== mr ? mr : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: cx
          }), this.dt = null !== (xr = this.it.bytesBucketSize) && void 0 !== xr ? xr : 0, this.ht = null !== (Vr = this.it.bytesRefillRate) && void 0 !== Vr ? Vr : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Zr = this.it.resyncIntervalMs;
          this.xt = Dx(Zr) && Number.isFinite(Zr) && Zr > 0 ? Zr : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(rr) {
        return 0 > rr ? Math.ceil(rr) : Math.floor(rr)
      }), Number.isInteger || (Number.isInteger = function(rr) {
        return Dx(rr) && isFinite(rr) && Math.floor(rr) === rr
      }), ox && !Bx(ox.crypto) && crypto;
      let Bd = null;
      const Nd = {
        At() {
          if (!Ux(Bd)) return Bd;
          if (Bd = !0, Bx(ox)) Bd = !1;
          else try {
            const rr = "__support__";
            Nd.$t(rr, "xyz"), '"xyz"' !== Nd.Ot(rr) && (Bd = !1), Nd.Pt(rr)
          } catch (rr) {
            Bd = !1
          }
          return Bd
        },
        Lt(rr) {
          cx.error("sessionStorage error: ", rr)
        },
        Ot(rr) {
          try {
            return null == ox ? void 0 : ox.sessionStorage.getItem(rr)
          } catch (rr) {
            Nd.Lt(rr)
          }
          return null
        },
        Dt(rr) {
          try {
            return JSON.parse(Nd.Ot(rr)) || null
          } catch (rr) {}
          return null
        },
        $t(rr, Wr) {
          try {
            return null == ox || ox.sessionStorage.setItem(rr, JSON.stringify(Wr)), !0
          } catch (rr) {
            Nd.Lt(rr)
          }
          return !1
        },
        Pt(rr) {
          try {
            null == ox || ox.sessionStorage.removeItem(rr)
          } catch (rr) {
            Nd.Lt(rr)
          }
        }
      };
      kx.DEBUG = !1, kx.LIB_VERSION = "1.438.7", kx.LIB_NAME = "web";
      var Ud = kx,
        zd = class {
          constructor(rr) {
            if (!rr.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = rr.get_property.bind(rr), this.Nt = rr.persistence.set_property.bind(rr.persistence)
          }
          trackSize(rr, Wr) {
            this.Nt(sV, {
              sessionId: rr,
              size: this.currentTrackedSize(rr) + Wr
            })
          }
          currentTrackedSize(rr) {
            const Wr = this.Ft(sV);
            return Ex(or = Wr) && Nx(or.sessionId) && Dx(or.size) && Wr.sessionId === rr ? Wr.size : 0;
            var or
          }
        };

      function Dd(rr, Wr) {
        return function(rr) {
          let Wr = 0;
          for (let or = 0; rr.length > or; or++) Wr = (Wr << 5) - Wr + rr.charCodeAt(or), Wr |= 0;
          return Math.abs(Wr)
        }(rr) % 100 < Lx(100 * Wr, 0, 100, cx)
      }
      const pd = (rr, Wr) => {
          if (!(rr => {
              try {
                new RegExp(rr)
              } catch (rr) {
                return !1
              }
              return !0
            })(Wr)) return !1;
          try {
            return new RegExp(Wr).test(rr)
          } catch (rr) {
            return !1
          }
        },
        Kd = rr => rr.toLowerCase(),
        Ld = {
          exact: (rr, Wr) => Wr.some((Wr => rr.some((rr => Wr === rr)))),
          is_not: (rr, Wr) => Wr.every((Wr => rr.every((rr => Wr !== rr)))),
          regex: (rr, Wr) => Wr.some((Wr => rr.some((rr => pd(Wr, rr))))),
          not_regex: (rr, Wr) => Wr.every((Wr => rr.every((rr => !pd(Wr, rr))))),
          icontains: (rr, Wr) => Wr.map(Kd).some((Wr => rr.map(Kd).some((rr => Wr.includes(rr))))),
          not_icontains: (rr, Wr) => Wr.map(Kd).every((Wr => rr.map(Kd).every((rr => !Wr.includes(rr))))),
          gt: (rr, Wr) => Wr.some((Wr => {
            const or = parseFloat(Wr);
            return !isNaN(or) && rr.some((rr => or > parseFloat(rr)))
          })),
          lt: (rr, Wr) => Wr.some((Wr => {
            const or = parseFloat(Wr);
            return !isNaN(or) && rr.some((rr => or < parseFloat(rr)))
          }))
        },
        ld = new Set(["is_not", "not_icontains", "not_regex"]);

      function Qd(rr, Wr, or) {
        return !rr || 0 === rr.length || rr.every((rr => {
          const mr = "person" === rr.type ? or : Wr,
            xr = null == mr ? void 0 : mr[rr.key],
            Vr = rr.operator || "exact";
          if (Bx(xr) || Ux(xr)) return ld.has(Vr);
          const Zr = Ld[Vr];
          return !!Zr && !Bx(rr.value) && !Ux(rr.value) && Zr(nx(rr.value) ? rr.value.map(String) : [String(rr.value)], nx(xr) ? xr.map(String) : [String(xr)])
        }))
      }
      const Fd = bx("[SessionRecording]");

      function Cd(rr, Wr) {
        return Wr ? rr : "!" + rr
      }

      function Ad(rr, Wr) {
        return rr === Wr || rr !== "!" + Wr && null
      }
      var fd = class {
          constructor(rr, Wr, or, mr, xr, Vr, Zr) {
            this._instance = rr, this.Y = Wr, this.tt = or, this.et = mr, this.qt = xr, this.jt = Vr, this.Bt = Zr, this.zt = null, this.Ht = fZ
          }
          onRemoteConfig(rr) {
            this.zt = Dx(rr.sampleRate) ? rr.sampleRate : null, "any" === rr.triggerMatchType ? (this.Ut = new pZ([this.tt, this.Y]), this.Ht = AZ) : (this.Ut = new KZ([this.tt, this.Y]), this.Ht = fZ), this._instance.register_for_session({
              [rZ]: rr.triggerMatchType
            }), this.Y.onConfig(rr), this.tt.onConfig(rr), this.et.onConfig(rr, ((rr, Wr) => {
              this.qt("linked_flag_matched", {
                flag: rr,
                variant: Wr
              }), this.Bt()
            }))
          }
          getStatus(rr) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: rr.isSampled,
              rrwebError: rr.rrwebError,
              urlTriggerMatching: rr.urlTriggerMatching,
              eventTriggerMatching: rr.eventTriggerMatching,
              linkedFlagMatching: rr.linkedFlagMatching,
              sessionId: rr.sessionId
            })
          }
          getMinimumDuration(rr) {
            const Wr = this._instance.get_property("$session_recording_remote_config"),
              or = null == Wr ? void 0 : Wr.minimumDurationMilliseconds;
            return Dx(or) ? or : null
          }
          checkUrlTriggers(rr, Wr, or, mr) {
            this.Y.checkUrlTriggerConditions(Wr, or, mr, rr)
          }
          setupEventTriggerListeners(rr, Wr, or) {
            if (0 !== this.tt.K.length && zx(this.Wt)) return this.Wt = rr((rr => {
              try {
                this.tt.checkEventTriggerConditions(rr.event, or, Wr)
              } catch (rr) {
                Fd.error("Could not activate event trigger", rr)
              }
            })), this.Wt
          }
          makeSamplingDecisions(rr) {
            var Wr;
            const or = this.zt;
            var mr, xr;
            if (!Dx(or)) return null === (mr = this._instance.persistence) || void 0 === mr || mr.unregister("$session_is_sampled"), void(null === (xr = this._instance.persistence) || void 0 === xr || xr.unregister("$replay_sample_rate"));
            const Vr = this._instance.get_property(qV),
              Zr = this._instance.get_property("$replay_sample_rate"),
              dr = Ad(Vr, rr),
              Rr = Dx(Zr) && Zr !== or,
              gr = Bx(Zr) && Vr === rr,
              Xr = Rr || gr || !px(dr),
              nr = Xr ? Dd(rr, or) : dr;
            Xr && (nr ? this.qt("sampled") : Fd.warn(`Sample rate (${or}) has determined that this sessionId (${rr}) will not be sent to the server.`)), null === (Wr = this._instance.persistence) || void 0 === Wr || Wr.register({
              $session_is_sampled: Cd(rr, nr),
              $replay_sample_rate: Ux(Zr) && Vr === rr ? null : or
            })
          }
          ensureSamplingDecision(rr) {
            if (!Dx(this.zt)) return;
            const Wr = this._instance.get_property(qV);
            px(Ad(Wr, rr)) || this.makeSamplingDecisions(rr)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var rr, Wr, or, mr, xr;
            null === (rr = this._instance.persistence) || void 0 === rr || rr.unregister("$session_recording_event_trigger_activated_session"), null === (Wr = this._instance.persistence) || void 0 === Wr || Wr.unregister("$session_recording_url_trigger_activated_session"), null === (or = this._instance.persistence) || void 0 === or || or.unregister("$session_is_sampled"), null === (mr = this._instance.persistence) || void 0 === mr || mr.unregister("$replay_sample_rate"), null === (xr = this._instance.persistence) || void 0 === xr || xr.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(rr) {}
          hasPendingTriggers(rr) {
            var Wr;
            return (null === (Wr = this.Ut) || void 0 === Wr ? void 0 : Wr.triggerStatus(rr)) === EZ
          }
          getPendingTriggerConditions(rr) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(rr)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(rr)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((rr => {
              let {
                status: Wr
              } = rr;
              return Wr === EZ
            })).map((rr => {
              let {
                label: Wr
              } = rr;
              return Wr
            }))
          }
          stop() {
            var rr;
            null === (rr = this.Wt) || void 0 === rr || rr.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        wd = class {
          constructor(rr, Wr, or, mr, xr) {
            this._instance = rr, this.Y = Wr, this.qt = or, this.Vt = mr, this.Bt = xr, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(rr) {
            rr.triggerGroups && 0 !== rr.triggerGroups.length ? (this.Jt(rr.triggerGroups), this._instance.register_for_session({
              [rZ]: "v2_trigger_groups",
              [WZ]: rr.triggerGroups.length
            }), this.Y.onConfig(rr)) : Fd.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(rr) {
            return function(rr) {
              if (rr.rrwebError) return nZ;
              if (!rr.receivedFlags) return gZ;
              if (!rr.isRecordingEnabled) return ZZ;
              if (rr.urlTriggerMatching.urlBlocked) return XZ;
              const Wr = rr.triggerGroupMatchers,
                or = rr.triggerGroupSamplingResults;
              if (0 === Wr.length) return ZZ;
              let mr = !1,
                xr = !1;
              for (const Vr of Wr) {
                const Wr = Vr.triggerStatus(rr.sessionId);
                if ("trigger_activated" === Wr) {
                  const rr = Vr.group.id,
                    Wr = or.get(rr);
                  Bx(Wr) ? cx.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: rr
                  }) : !0 === Wr && (xr = !0)
                } else "trigger_pending" === Wr && (mr = !0)
              }
              return xr ? dZ : mr ? gZ : ZZ
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: rr.isSampled,
              rrwebError: rr.rrwebError,
              urlTriggerMatching: rr.urlTriggerMatching,
              eventTriggerMatching: rr.eventTriggerMatching,
              linkedFlagMatching: rr.linkedFlagMatching,
              sessionId: rr.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(rr.sessionId)
            })
          }
          getMinimumDuration(rr) {
            let Wr = null;
            for (const or of this.Gt)
              if ("trigger_activated" === or.triggerStatus(rr)) {
                const rr = or.group.minDurationMs;
                Dx(rr) && (Ux(Wr) || Wr > rr) && (Wr = rr)
              } return Wr
          }
          checkUrlTriggers(rr, Wr, or, mr) {
            this.Y.checkUrlBlocklist(Wr, or);
            for (const xr of this.Gt) xr.checkUrlTriggerConditions(Wr, or, (Wr => {
              this.Kt(xr, void 0) && (xr.activateTrigger(Wr, rr), this.updateActiveTriggers(rr), this.Bt(Wr))
            }), rr)
          }
          setupEventTriggerListeners(rr, Wr, or) {
            return this.Wt = rr((rr => {
              var or;
              if (this.Zt) return Fd.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (or = this.Wt) || void 0 === or || or.call(this), void(this.Wt = void 0);
              try {
                for (const or of this.Gt) or.checkEventTriggerConditions(rr.event, (mr => {
                  if (!this.Kt(or, rr.properties)) return;
                  const xr = (or.group.conditions.events || []).filter((Wr => Wr.name === rr.event)),
                    Vr = this._instance.get_property(ux);
                  xr.some((Wr => !Wr.properties || 0 === Wr.properties.length || Qd(Wr.properties, rr.properties, Vr))) && (or.activateTrigger(mr, Wr), this.updateActiveTriggers(Wr), this.Bt(mr))
                }), Wr)
              } catch (rr) {
                Fd.error("Could not activate event trigger for trigger groups", rr)
              }
            })), this.Wt
          }
          makeSamplingDecisions(rr) {
            for (const or of this.Gt) {
              var Wr;
              const mr = or.group,
                xr = mr.id,
                Vr = mr.sampleRate,
                Zr = "$posthog_sr_group_sampling_" + xr,
                dr = this._instance.get_property(Zr);
              let Rr = null,
                gr = !1,
                Xr = !1,
                nr = !1;
              if (Ex(dr)) {
                const Wr = dr.sessionId,
                  or = dr.sampleRate,
                  mr = dr.sampled;
                gr = "string" == typeof Wr && Wr !== rr, Xr = Dx(or) && or !== Vr, Rr = Wr === rr && Dx(or) && or === Vr && px(mr) ? mr : null
              } else Rr = dr === rr || null, gr = "string" == typeof dr && dr !== rr, nr = dr === rr;
              const Sr = gr || Xr || nr || !px(Rr),
                Er = Sr ? Dd(rr + xr, Vr) : Rr;
              Sr && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: xr,
                group_name: mr.name,
                sampleRate: Vr,
                isSampled: Er
              }), this.Qt.set(xr, Er), null === (Wr = this._instance.persistence) || void 0 === Wr || Wr.register({
                [Zr]: {
                  sessionId: rr,
                  sampleRate: Vr,
                  sampled: Er
                }
              })
            }
            this.updateActiveTriggers(rr)
          }
          ensureSamplingDecision(rr) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var rr, Wr, or;
            null === (rr = this._instance.persistence) || void 0 === rr || rr.unregister("$session_is_sampled"), null === (Wr = this._instance.persistence) || void 0 === Wr || Wr.unregister("$replay_sample_rate"), null === (or = this._instance.persistence) || void 0 === or || or.unregister("$session_past_minimum_duration");
            for (const Zr of this.Gt) {
              var mr, xr, Vr;
              const rr = Zr.group.id;
              null === (mr = this._instance.persistence) || void 0 === mr || mr.unregister("$posthog_sr_group_event_trigger_" + rr), null === (xr = this._instance.persistence) || void 0 === xr || xr.unregister("$posthog_sr_group_url_trigger_" + rr), null === (Vr = this._instance.persistence) || void 0 === Vr || Vr.unregister("$posthog_sr_group_sampling_" + rr)
            }
          }
          updateActiveTriggers(rr) {
            const Wr = [];
            for (const or of this.Gt) {
              const mr = or.group,
                xr = mr.id,
                Vr = "trigger_activated" === or.triggerStatus(rr),
                Zr = !0 === this.Qt.get(xr);
              Vr && Wr.push({
                id: xr,
                name: mr.name,
                matched: !0,
                sampled: Zr
              })
            }
            this._instance.register_for_session({
              [PV]: Wr
            })
          }
          hasPendingTriggers(rr) {
            for (const Wr of this.Gt)
              if ("trigger_pending" === Wr.triggerStatus(rr)) return !0;
            return !1
          }
          getPendingTriggerConditions(rr) {
            return this.Gt.flatMap((Wr => "trigger_pending" !== Wr.triggerStatusNoSideEffects(rr) ? [] : Wr.getPendingTriggerConditions(rr).map((rr => `trigger group "${Wr.group.name}": ${rr}`))))
          }
          stop() {
            var rr;
            null === (rr = this.Wt) || void 0 === rr || rr.call(this), this.Wt = void 0, this.Gt.forEach((rr => rr.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(rr, Wr) {
            const or = rr.group.conditions.properties;
            return !or || 0 === or.length || Qd(or, Wr, this._instance.get_property(ux))
          }
          Jt(rr) {
            this.Gt.forEach((rr => rr.stop())), this.Gt = [], this.Qt.clear();
            for (const Wr of rr) {
              const rr = new CZ(this._instance, Wr, ((rr, or) => {
                this.qt("linked_flag_matched", {
                  flag: rr,
                  variant: or,
                  group_id: Wr.id,
                  group_name: Wr.name
                }), this.Bt()
              }));
              this.Gt.push(rr)
            }
          }
        };
      const Od = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        kd = 1e5,
        hd = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        cd = [],
        bd = () => !1,
        Gd = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        td = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        ed = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Id = "Accommodation AdministrativeArea Country Place State".split(" "),
        vd = {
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
            potentialAction: td,
            publisher: ed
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
            item: cd
          },
          Offer: {
            seller: ed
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
            manufacturer: ed,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: ed,
            areaServed: Id,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: cd
          }
        },
        Md = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), vd.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), vd.Event],
          [ed, vd.Organization],
          [Id, vd.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), vd.Product]
        ];

      function Jd(rr, Wr) {
        return gx.call(rr, Wr) ? rr[Wr] : void 0
      }

      function qd(rr) {
        const Wr = typeof rr;
        return Ux(rr) || "string" === Wr || "number" === Wr || "boolean" === Wr
      }

      function Hd(rr, Wr) {
        return Wr && function(rr) {
          return Nx(rr) && /^(https?:\/\/|\/|\.\.?\/)/i.test(rr.trim())
        }(rr) ? Wr(rr.trim()) || void 0 : rr
      }

      function ud(rr, Wr) {
        return nx(rr) && rr.every(qd) ? rr.map((rr => Hd(rr, Wr))).filter((rr => !Bx(rr))) : qd(rr) ? Hd(rr, Wr) : void 0
      }

      function Td(rr, Wr) {
        if ("string" != typeof rr) return;
        const or = rr.trim(),
          mr = or.indexOf("#"),
          xr = 0 > mr ? or : or.slice(mr + 1);
        if (xr && !(0 > mr && (/^[a-z][a-z\d+.-]*:/i.test(or) || or.includes("/") || or.includes("?")))) try {
          return Wr(xr) ? xr : void 0
        } catch (rr) {
          return
        }
      }

      function Yd(rr) {
        if (gx.call(vd, rr)) return vd[rr];
        for (const [Wr, or] of Md)
          if (Wr.includes(rr)) return or
      }

      function sd(rr, Wr, or) {
        Object.defineProperty(rr, Wr, {
          configurable: !0,
          enumerable: !0,
          value: or,
          writable: !0
        })
      }

      function yd(rr, Wr, or, mr) {
        if (nx(rr)) {
          const xr = rr.map((rr => yd(rr, Wr, or, mr))).filter((rr => !Bx(rr)));
          return xr.length ? xr : void 0
        }
        return Pd(rr, Wr, or, mr) || void 0
      }

      function Pd(rr, Wr, or, mr) {
        if (!Ex(rr) || ! function(rr) {
            return rr.remainingNodes ? (rr.remainingNodes--, !0) : (rr.exceeded = !0, !1)
          }(or)) return null;
        const xr = Jd(rr, "@type"),
          Vr = function(rr) {
            const Wr = new Set,
              or = "string" == typeof rr ? [rr] : nx(rr) ? rr : [],
              mr = [];
            for (const xr of or) {
              if ("string" != typeof xr) continue;
              const rr = xr.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= rr.length && hd.test(rr) && !Wr.has(rr) && (Wr.add(rr), mr.push(rr), 20 === mr.length)) break
            }
            return mr
          }(xr),
          Zr = Vr.filter((rr => !!Yd(rr) && (!mr || !mr.length || mr.includes(rr)))),
          dr = {};
        for (const gr of Gd) {
          const mr = "@type" === gr ? Vr.length ? "string" == typeof xr ? Vr[0] : Vr : void 0 : "@id" === gr ? Td(Jd(rr, gr), Wr) : ud(Jd(rr, gr), or.maskUrl);
          Bx(mr) || sd(dr, gr, mr)
        }
        for (const gr of Zr) {
          const mr = Yd(gr);
          for (const xr of Object.keys(mr)) {
            const Vr = Jd(rr, xr),
              Zr = mr[xr];
            if (!0 === Zr) {
              const rr = ud(Vr, or.maskUrl);
              Bx(rr) || sd(dr, xr, rr)
            } else {
              const rr = yd(Vr, Wr, or, Zr);
              Bx(rr) || sd(dr, xr, rr)
            }
          }
        }
        const Rr = yd(Jd(rr, "@graph"), Wr, or);
        return Bx(Rr) || sd(dr, "@graph", Rr), Object.keys(dr).length ? dr : null
      }

      function jd(rr, Wr, or) {
        if (!Ex(rr)) return null;
        const xr = Jd(rr, "@context");
        if ("string" != typeof xr || !/^https?:\/\/schema\.org\/?$/.test(xr)) return null;
        const Vr = Pd(rr, Wr, or);
        return Vr ? mr({
          "@context": "https://schema.org"
        }, Vr) : null
      }

      function rR(rr) {
        var Wr;
        return "SCRIPT" === rr.nodeName && "application/ld+json" === (null === (Wr = rr.getAttribute("type")) || void 0 === Wr ? void 0 : Wr.trim().toLowerCase())
      }

      function WR(rr, Wr, or) {
        if ("string" == typeof Wr ? rr.classList.contains(Wr) : Wr && Array.from(rr.classList).some((rr => (Wr.lastIndex = 0, Wr.test(rr))))) return !0;
        try {
          return !!or && rr.matches(or)
        } catch (rr) {
          return !1
        }
      }

      function oR(rr, Wr, or) {
        for (let mr = rr; mr;) {
          if (WR(mr, Wr, or)) return !0;
          const rr = mr.parentNode;
          mr = mr.parentElement || (rr && rr.nodeType === rr.DOCUMENT_FRAGMENT_NODE ? rr.host : null)
        }
        return !1
      }

      function mR(rr) {
        return rR(rr) ? [rr] : rr.nodeType !== rr.ELEMENT_NODE ? [] : Array.from(rr.querySelectorAll("script")).filter(rR)
      }

      function xR(rr) {
        return Ex(rr) ? rr.network_timing : rr
      }
      const VR = bx("[SessionRecording]"),
        ZR = [1, 2, 3, 4, 5, 6, 7, 12],
        dR = rr => ({
          rrwebMethod: rr,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function RR() {
        var rr;
        return null == dx || null === (rr = dx.__PosthogExtensions__) || void 0 === rr ? void 0 : rr.rrweb
      }

      function gR() {
        var rr;
        return null === (rr = RR()) || void 0 === rr ? void 0 : rr.record
      }

      function XR(rr) {
        try {
          return JSON.stringify(rr)
        } catch (Wr) {
          if (Wr instanceof RangeError) throw Wr;
          return JSON.stringify(rr, wZ())
        }
      }

      function nR(rr) {
        return Sd(function(rr, Wr) {
          void 0 === Wr && (Wr = {});
          var or = function() {
              var rr = 4294967295;
              return {
                p(Wr) {
                  for (var or = rr, mr = 0; Wr.length > mr; ++mr) or = Xd[255 & or ^ Wr[mr]] ^ or >>> 8;
                  rr = or
                },
                d: () => 4294967295 ^ rr
              }
            }(),
            mr = rr.length;
          or.p(rr);
          var xr, Vr, Zr, dr, Rr = (dr = 10 + ((xr = Wr).filename && xr.filename.length + 1 || 0), function(rr, Wr, or, mr, xr, Vr) {
              var Zr = rr.length,
                dr = new cZ(mr + Zr + 5 * (1 + Math.floor(Zr / 7e3)) + 8),
                Rr = dr.subarray(mr, dr.length - 8),
                gr = 0;
              if (!Wr || 8 > Zr)
                for (var Xr = 0; Zr >= Xr; Xr += 65535) {
                  var nr = Xr + 65535;
                  Zr > nr ? gr = dd(Rr, gr, rr.subarray(Xr, nr)) : (Rr[Xr] = Vr, gr = dd(Rr, gr, rr.subarray(Xr, Zr)))
                } else {
                  for (var Sr = gd[Wr - 1], Er = Sr >>> 13, Br = 8191 & Sr, Nr = (1 << or) - 1, Ur = new bZ(32768), zr = new bZ(Nr + 1), Dr = Math.ceil(or / 3), pr = 2 * Dr, Kr = function(Wr) {
                      return (rr[Wr] ^ rr[Wr + 1] << Dr ^ rr[Wr + 2] << pr) & Nr
                    }, Lr = new GZ(25e3), lr = new bZ(288), Qr = new bZ(32), Fr = 0, ar = 0, Cr = (Xr = 0, 0), Ar = 0, fr = 0; Zr > Xr; ++Xr) {
                    var wr = Kr(Xr),
                      Or = 32767 & Xr,
                      kr = zr[wr];
                    if (Ur[Or] = kr, zr[wr] = Or, Xr >= Ar) {
                      var hr = Zr - Xr;
                      if ((Fr > 7e3 || Cr > 24576) && hr > 423) {
                        gr = Rd(rr, Rr, 0, Lr, lr, Qr, ar, Cr, fr, Xr - fr, gr), Cr = Fr = ar = 0, fr = Xr;
                        for (var cr = 0; 286 > cr; ++cr) lr[cr] = 0;
                        for (cr = 0; 30 > cr; ++cr) Qr[cr] = 0
                      }
                      var br = 2,
                        Gr = 0,
                        tr = Br,
                        er = Or - kr & 32767;
                      if (hr > 2 && wr == Kr(Xr - er))
                        for (var Ir = Math.min(Er, hr) - 1, vr = Math.min(32767, Xr), Mr = Math.min(258, hr); vr >= er && --tr && Or != kr;) {
                          if (rr[Xr + br] == rr[Xr + br - er]) {
                            for (var Jr = 0; Mr > Jr && rr[Xr + Jr] == rr[Xr + Jr - er]; ++Jr);
                            if (Jr > br) {
                              if (br = Jr, Gr = er, Jr > Ir) break;
                              var qr = Math.min(er, Jr - 2),
                                Hr = 0;
                              for (cr = 0; qr > cr; ++cr) {
                                var ur = Xr - er + cr + 32768 & 32767,
                                  Tr = ur - Ur[ur] + 32768 & 32767;
                                Tr > Hr && (Hr = Tr, kr = ur)
                              }
                            }
                          }
                          er += (Or = kr) - (kr = Ur[Or]) + 32768 & 32767
                        }
                      if (Gr) {
                        Lr[Cr++] = 268435456 | JZ[br] << 18 | qZ[Gr];
                        var Yr = 31 & JZ[br],
                          sr = 31 & qZ[Gr];
                        ar += tZ[Yr] + eZ[sr], ++lr[257 + Yr], ++Qr[sr], Ar = Xr + br, ++Fr
                      } else Lr[Cr++] = rr[Xr], ++lr[rr[Xr]]
                    }
                  }
                  gr = Rd(rr, Rr, Vr, Lr, lr, Qr, ar, Cr, fr, Xr - fr, gr)
                }
              return rd(dr, 0, mr + jZ(gr) + 8)
            }(Vr = rr, null == (Zr = Wr).level ? 6 : Zr.level, null == Zr.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Vr.length)))) : 12 + Zr.mem, dr, 0, !0)),
            gr = Rr.length;
          return function(rr, Wr) {
            var or = Wr.filename;
            if (rr[0] = 31, rr[1] = 139, rr[2] = 8, rr[8] = 2 > Wr.level ? 4 : 9 == Wr.level ? 2 : 0, rr[9] = 3, 0 != Wr.mtime && nd(rr, 4, Math.floor(new Date(Wr.mtime || Date.now()) / 1e3)), or) {
              rr[3] = 8;
              for (var mr = 0; or.length >= mr; ++mr) rr[mr + 10] = or.charCodeAt(mr)
            }
          }(Rr, Wr), nd(Rr, gr - 8, or.d()), nd(Rr, gr - 4, mr), Rr
        }(function(rr) {
          var Wr = rr.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(rr);
          for (var or = new cZ(rr.length + (rr.length >>> 1)), mr = 0, xr = function(rr) {
              or[mr++] = rr
            }, Vr = 0; Wr > Vr; ++Vr) {
            if (mr + 5 > or.length) {
              var Zr = new cZ(mr + 8 + (Wr - Vr << 1));
              Zr.set(or), or = Zr
            }
            var dr = rr.charCodeAt(Vr);
            128 > dr ? xr(dr) : 2048 > dr ? (xr(192 | dr >>> 6), xr(128 | 63 & dr)) : dr > 55295 && 57344 > dr ? (xr(240 | (dr = 65536 + (1047552 & dr) | 1023 & rr.charCodeAt(++Vr)) >>> 18), xr(128 | dr >>> 12 & 63), xr(128 | dr >>> 6 & 63), xr(128 | 63 & dr)) : (xr(224 | dr >>> 12), xr(128 | dr >>> 6 & 63), xr(128 | 63 & dr))
          }
          return rd(or, 0, mr)
        }(XR(rr))), !0)
      }

      function SR(rr) {
        return ER.apply(this, arguments)
      }

      function ER() {
        return ER = Vr((function*(rr) {
          const Wr = yield function(rr) {
            return wx.apply(this, arguments)
          }(XR(rr), Ud.DEBUG, {
            rethrow: !0
          });
          return Sd(new Uint8Array(yield Wr.arrayBuffer()), !0)
        })), ER.apply(this, arguments)
      }
      let BR, NR;
      const UR = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let zR = !1;

      function DR(rr) {
        var Wr;
        return nx(rr) && 0 === rr.length ? (BR = null !== (Wr = BR) && void 0 !== Wr ? Wr : nR([]), BR) : nR(rr)
      }

      function pR(rr) {
        return KR.apply(this, arguments)
      }

      function KR() {
        return (KR = Vr((function*(rr) {
          var Wr;
          return nx(rr) && 0 === rr.length ? BR || (NR = null !== (Wr = NR) && void 0 !== Wr ? Wr : SR([]).then((rr => (BR = rr, rr))).catch((rr => {
            throw BR = void 0, NR = void 0, rr
          })), NR) : SR(rr)
        }))).apply(this, arguments)
      }

      function LR(rr) {
        return UR && !zR && function(rr) {
          return 2 === rr.type || 3 === rr.type && (0 === rr.data.source || 8 === rr.data.source)
        }(rr)
      }

      function lR(rr) {
        return {
          event: rr,
          size: kZ(rr)
        }
      }

      function QR(rr, Wr) {
        return mr(mr({}, rr), {}, {
          data: Wr,
          cv: "2024-10"
        })
      }

      function FR(rr, Wr) {
        return mr(mr({}, rr), {}, {
          cv: "2024-10",
          data: mr(mr({}, rr.data), Wr)
        })
      }

      function aR(rr) {
        try {
          if (2 === rr.type) return lR(QR(rr, nR(rr.data)));
          if (3 === rr.type && 0 === rr.data.source) return lR(FR(rr, {
            texts: DR(rr.data.texts),
            attributes: DR(rr.data.attributes),
            removes: DR(rr.data.removes),
            adds: DR(rr.data.adds)
          }));
          if (3 === rr.type && 8 === rr.data.source) return lR(FR(rr, {
            adds: rr.data.adds ? nR(rr.data.adds) : void 0,
            removes: rr.data.removes ? nR(rr.data.removes) : void 0
          }))
        } catch (rr) {
          VR.warn("could not compress event - will use uncompressed event", rr)
        }
        return {
          event: rr,
          size: OZ(rr)
        }
      }

      function CR() {
        return (CR = Vr((function*(rr) {
          try {
            if (2 === rr.type) return lR(QR(rr, yield SR(rr.data)));
            if (3 === rr.type && 0 === rr.data.source) {
              const [Wr, or, mr, xr] = yield Promise.all([pR(rr.data.texts), pR(rr.data.attributes), pR(rr.data.removes), pR(rr.data.adds)]);
              return lR(FR(rr, {
                texts: Wr,
                attributes: or,
                removes: mr,
                adds: xr
              }))
            }
            if (3 === rr.type && 8 === rr.data.source) {
              const [Wr, or] = yield Promise.all([rr.data.adds ? SR(rr.data.adds) : void 0, rr.data.removes ? SR(rr.data.removes) : void 0]);
              return lR(FR(rr, {
                adds: Wr,
                removes: or
              }))
            }
          } catch (Wr) {
            return (rr => {
              if (!rr || "object" != typeof rr) return !1;
              const Wr = "name" in rr ? String(rr.name) : "";
              return (rr => !(!rr || "object" != typeof rr) && "NotReadableError" === ("name" in rr ? String(rr.name) : ""))(rr) || Wr === Fx
            })(Wr) && (zR = !0), VR.warn("could not compress event asynchronously - trying synchronous compression", Wr), aR(rr)
          }
          return {
            event: rr,
            size: OZ(rr)
          }
        }))).apply(this, arguments)
      }

      function AR(rr, Wr) {
        return 5 === rr.type && rr.data.tag === Wr
      }

      function fR(rr) {
        return AR(rr, "sessionIdle")
      }

      function wR(rr) {
        return AR(rr, "$session_ending")
      }

      function OR(rr) {
        return AR(rr, "$session_starting")
      }
      var kR = class {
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
          return Ad(this._instance.get_property(qV), this.sessionId)
        }
        get zt() {
          var rr;
          const Wr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.sampleRate;
          return Dx(Wr) ? Wr : null
        }
        get ie() {
          var rr, Wr;
          return null !== (rr = null === (Wr = this.re) || void 0 === Wr ? void 0 : Wr.getMinimumDuration(this.sessionId)) && void 0 !== rr ? rr : null
        }
        constructor(rr, Wr) {
          this._instance = rr, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (rr, Wr, or) => {
            var mr, xr, Vr, Zr;
            if (!or) return;
            if (rr === this.Xt && Wr === this.je) return;
            const dr = !or.noSessionId && (or.activityTimeout || or.sessionPastMaximumLength),
              Rr = this.Xt,
              gr = this.je;
            var Xr;
            if (dr && this.Vt("$session_ending", {
                currentSessionId: Rr,
                currentWindowId: gr,
                nextSessionId: rr,
                nextWindowId: Wr,
                changeReason: or,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Xr = this.Be) || void 0 === Xr ? void 0 : Xr.currentTrackedSize(Rr)
              }), null === (mr = this._instance.persistence) || void 0 === mr || mr.unregister("$debug_first_full_snapshot_timestamp"), null === (xr = RR()) || void 0 === xr || null === (Vr = xr.resetMaxDepthState) || void 0 === Vr || Vr.call(xr), this.Vt("$session_id_change", {
                sessionId: rr,
                windowId: Wr,
                changeReason: or
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === rr && this.je === Wr)) {
              const Wr = this.Xt !== rr && !1 !== this.de;
              this.de = "unknown", this.He(Wr)
            }
            dr && this.Vt("$session_starting", {
              previousSessionId: Rr,
              previousWindowId: gr,
              nextSessionId: rr,
              nextWindowId: Wr,
              changeReason: or,
              lastActivityTimestamp: this.le
            }), null === (Zr = this.re) || void 0 === Zr || Zr.makeSamplingDecisions(rr)
          }, this.Ue = !1, this.We = () => {
            var rr;
            return (null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var rr, Wr;
            if (0 === this.Rt.data.length) return null;
            const or = null === (rr = this.Rt.data[0]) || void 0 === rr ? void 0 : rr.timestamp,
              mr = null === (Wr = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Wr ? void 0 : Wr.timestamp;
            return Dx(or) && Dx(mr) ? mr - or : null
          }, this.Ge = () => {
            var rr, Wr;
            const or = this.ie;
            if (!Dx(or)) return !1;
            if (null === (rr = null === (Wr = this._instance.config.session_recording) || void 0 === Wr ? void 0 : Wr.strictMinimumDuration) || void 0 === rr || !rr) {
              const rr = this.Qe;
              return Dx(rr) && rr >= 0 && or > rr
            }
            if (this.We()) return !1;
            const mr = this.Ve();
            return !!Ux(mr) || or > mr || (null === (xr = this._instance.persistence) || void 0 === xr || xr.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var xr
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == xx ? void 0 : xx.visibilityState) && ("visible" === xx.visibilityState && (this.Je = !0), this.Vt("window " + xx.visibilityState, {}))
          }, this.Je = null == Wr || Wr;
          const {
            sessionId: or,
            windowId: mr,
            sessionStartTimestamp: xr
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = or, this.je = mr, this._sessionStartTimestamp = xr, this.et = new FZ(this._instance), this.Y = new QZ(this._instance), this.tt = new aZ(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || VR.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new zd(this._instance)
        }
        setDocumentWasEverVisible(rr) {
          rr && (this.Je = !0)
        }
        get ln() {
          var rr, Wr, or, mr, xr, Vr, Zr, dr, Rr;
          const gr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.masking,
            Xr = {
              maskAllInputs: null === (Wr = this._instance.config.session_recording) || void 0 === Wr ? void 0 : Wr.maskAllInputs,
              maskTextSelector: null === (or = this._instance.config.session_recording) || void 0 === or ? void 0 : or.maskTextSelector,
              blockSelector: null === (mr = this._instance.config.session_recording) || void 0 === mr ? void 0 : mr.blockSelector,
              maskAllElementAttributes: null === (xr = this._instance.config.session_recording) || void 0 === xr ? void 0 : xr.maskAllElementAttributes
            },
            nr = null !== (Vr = null == Xr ? void 0 : Xr.maskAllInputs) && void 0 !== Vr ? Vr : null == gr ? void 0 : gr.maskAllInputs,
            Sr = null !== (Zr = null == Xr ? void 0 : Xr.maskTextSelector) && void 0 !== Zr ? Zr : null == gr ? void 0 : gr.maskTextSelector,
            Er = null !== (dr = null == Xr ? void 0 : Xr.blockSelector) && void 0 !== dr ? dr : null == gr ? void 0 : gr.blockSelector,
            Br = null !== (Rr = null == Xr ? void 0 : Xr.maskAllElementAttributes) && void 0 !== Rr ? Rr : null == gr ? void 0 : gr.maskAllElementAttributes;
          return Bx(nr) && Bx(Sr) && Bx(Er) && Bx(Br) ? void 0 : {
            maskAllInputs: null == nr || nr,
            maskTextSelector: Sr,
            blockSelector: Er,
            maskAllElementAttributes: Br
          }
        }
        un() {
          var rr;
          if (this.xe) return;
          const Wr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.masking;
          if (zx(Wr)) return;
          const or = this._instance.config.session_recording,
            mr = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((rr => {
              const mr = null == or ? void 0 : or[rr],
                xr = Wr[rr];
              return !Bx(mr) && mr !== xr
            }));
          0 !== mr.length && (this.xe = !0, VR.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + mr.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == or ? void 0 : or.maskAllInputs,
              maskTextSelector: null == or ? void 0 : or.maskTextSelector,
              blockSelector: null == or ? void 0 : or.blockSelector,
              maskAllElementAttributes: null == or ? void 0 : or.maskAllElementAttributes
            },
            project: Wr
          }))
        }
        get cn() {
          var rr;
          return Lx(null === (rr = this._instance.config.session_recording.canvasCapture) || void 0 === rr ? void 0 : rr.resolutionScale, .1, 1, bx("canvas recording resolution scale"), 1)
        }
        get dn() {
          var rr, Wr, or, mr, xr, Vr, Zr;
          const dr = this._instance.config.session_recording.captureCanvas,
            Rr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.canvasRecording,
            gr = null !== (Wr = null !== (or = null == dr ? void 0 : dr.recordCanvas) && void 0 !== or ? or : null == Rr ? void 0 : Rr.enabled) && void 0 !== Wr && Wr,
            Xr = null !== (mr = null !== (xr = null == dr ? void 0 : dr.canvasFps) && void 0 !== xr ? xr : null == Rr ? void 0 : Rr.fps) && void 0 !== mr ? mr : 4;
          let nr = null !== (Vr = null !== (Zr = null == dr ? void 0 : dr.canvasQuality) && void 0 !== Zr ? Zr : null == Rr ? void 0 : Rr.quality) && void 0 !== Vr ? Vr : .4;
          if ("string" == typeof nr) {
            const rr = parseFloat(nr);
            nr = isNaN(rr) ? .4 : rr
          }
          return {
            enabled: gr,
            fps: Lx(Xr, 0, 12, bx("canvas recording fps"), 4),
            quality: Lx(nr, 0, 1, bx("canvas recording quality"), .4)
          }
        }
        get hn() {
          var rr;
          const Wr = !!(null === (rr = this.ne) || void 0 === rr ? void 0 : rr.consoleLogRecordingEnabled),
            or = this._instance.config.enable_recording_console_log;
          return null != or ? or : Wr
        }
        get Fn() {
          var rr, Wr, or;
          const mr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.networkPayloadCapture,
            xr = {
              recordHeaders: null === (Wr = this._instance.config.session_recording) || void 0 === Wr ? void 0 : Wr.recordHeaders,
              recordBody: null === (or = this._instance.config.session_recording) || void 0 === or ? void 0 : or.recordBody
            },
            Vr = (null == xr ? void 0 : xr.recordHeaders) || (null == mr ? void 0 : mr.recordHeaders),
            Zr = (null == xr ? void 0 : xr.recordBody) || (null == mr ? void 0 : mr.recordBody),
            dr = xR(this._instance.config.capture_performance),
            Rr = xR(null == mr ? void 0 : mr.capturePerformance),
            gr = !!(px(dr) ? dr : Rr);
          return Vr || Zr || gr ? {
            recordHeaders: Vr,
            recordBody: Zr,
            recordPerformance: gr
          } : void 0
        }
        vn() {
          var rr, Wr;
          const or = [],
            xr = null === (rr = dx.__PosthogExtensions__) || void 0 === rr || null === (rr = rr.rrwebPlugins) || void 0 === rr ? void 0 : rr.getRecordConsolePlugin;
          xr && this.hn && or.push(xr());
          const Vr = null === (Wr = dx.__PosthogExtensions__) || void 0 === Wr || null === (Wr = Wr.rrwebPlugins) || void 0 === Wr ? void 0 : Wr.getRecordNetworkPlugin;
          if (this.Fn && Sx(Vr))
            if (!ex.includes(Vx.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const rr = Sx(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              or.push(Vr(mr(mr({}, ((rr, Wr, or) => {
                const xr = {
                    payloadSizeLimitBytes: oV.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...oV.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Wr.payloadHostDenyList || [], ...oV.payloadHostDenyList]
                  },
                  Vr = !1 !== rr.session_recording.recordHeaders && Wr.recordHeaders,
                  Zr = !1 !== rr.session_recording.recordBody && Wr.recordBody,
                  dr = !1 !== rr.capture_performance && Wr.recordPerformance,
                  Rr = (rr => {
                    const Wr = WV(rr);
                    return rr => ((null == rr ? void 0 : rr.requestBody) && (rr.requestBody = RV(rr.requestBody, rr.requestHeaders, Wr, "Request")), (null == rr ? void 0 : rr.responseBody) && (rr.responseBody = RV(rr.responseBody, rr.responseHeaders, Wr, "Response")), rr)
                  })(xr),
                  gr = Wr => {
                    return Rr(((rr, Wr, or) => {
                      var mr;
                      if (null == or ? void 0 : or(rr.name)) return;
                      const xr = Ix(rr.name);
                      let Vr = 0 === Wr.indexOf("http") ? null === (mr = Ix(Wr)) || void 0 === mr ? void 0 : mr.pathname : Wr;
                      "/" === Vr && (Vr = "");
                      const Zr = null == xr ? void 0 : xr.pathname.replace(Vr || "", "");
                      return xr && Zr && dV.some((rr => 0 === Zr.indexOf(rr))) ? void 0 : rr
                    })((ZV((mr = Wr).requestHeaders), ZV(mr.responseHeaders), mr), rr.api_host, or));
                    var mr
                  },
                  Xr = Sx(rr.session_recording.maskNetworkRequestFn);
                return Xr && Sx(rr.session_recording.maskCapturedNetworkRequestFn) ? cx.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Xr && (rr.session_recording.maskCapturedNetworkRequestFn = Wr => {
                  const or = rr.session_recording.maskNetworkRequestFn({
                    url: Wr.name
                  });
                  return !or && Wr.isInitial ? or : mr(mr({}, Wr), {}, {
                    name: null == or ? void 0 : or.url
                  })
                }), xr.maskRequestFn = Sx(rr.session_recording.maskCapturedNetworkRequestFn) ? Wr => {
                  var or, mr;
                  const xr = gr(Wr);
                  if (!xr) return;
                  const Vr = xr.isInitial ? {
                      name: "",
                      entryType: xr.entryType,
                      startTime: xr.startTime,
                      duration: xr.duration,
                      endTime: xr.endTime,
                      timeOrigin: xr.timeOrigin,
                      timestamp: xr.timestamp,
                      isInitial: !0
                    } : void 0,
                    Zr = null === (or = (mr = rr.session_recording).maskCapturedNetworkRequestFn) || void 0 === or ? void 0 : or.call(mr, xr);
                  return zx(Zr) && Vr ? (XV.add(Vr), Vr) : null != Zr ? Zr : void 0
                } : rr => function(rr) {
                  if (!Bx(rr)) return rr.requestBody = gV(rr.requestBody, "Request"), rr.responseBody = gV(rr.responseBody, "Response"), rr
                }(gr(rr)), mr(mr(mr({}, oV), xr), {}, {
                  recordHeaders: Vr,
                  recordBody: Zr,
                  recordPerformance: dr,
                  recordInitialRequests: dr,
                  streamNetworkBody: !0 === rr.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Fn, rr)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else VR.info("NetworkCapture not started because we are on localhost.");
          return or
        }
        pn(rr) {
          return this._instance.config.disable_capture_url_hashes ? Qx(rr) : rr
        }
        mn(rr) {
          const Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Qx(rr) : this.pn(rr),
            or = this._instance.config.mask_personal_data_properties ? [...Od, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(rr, Wr) {
            if (!rr || !Wr || !Wr.length) return rr;
            const or = rr.split("#"),
              mr = or[1],
              xr = (or[0] || "").split("?"),
              Vr = xr[1],
              Zr = xr[0],
              dr = (Vr || "").split("&"),
              Rr = [];
            for (let Xr = 0; dr.length > Xr; Xr++) {
              const rr = dr[Xr].split("=");
              nx(rr) && (Wr.includes(rr[0]) ? Rr.push(rr[0] + "=<masked>") : Rr.push(dr[Xr]))
            }
            let gr = Zr;
            return null != Vr && (gr += "?" + Rr.join("&")), null != mr && (gr += "#" + mr), gr
          }(Wr, or))
        }
        gn(rr) {
          const Wr = this._instance.config.session_recording;
          if (Wr.maskCapturedNetworkRequestFn) {
            var or;
            const mr = Wr.maskCapturedNetworkRequestFn({
              name: rr
            });
            return null !== (or = null == mr ? void 0 : mr.name) && void 0 !== or ? or : null == mr ? void 0 : mr.url
          }
          if (Wr.maskNetworkRequestFn) {
            const or = Wr.maskNetworkRequestFn({
              url: rr
            });
            return null == or ? void 0 : or.url
          }
          return rr
        }
        yn(rr) {
          try {
            return rr.rrwebMethod(), !0
          } catch (Wr) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: rr.enqueuedAt || Date.now(),
              attempt: rr.attempt + 1,
              rrwebMethod: rr.rrwebMethod
            }) : VR.warn("could not emit queued rrweb event.", Wr, rr), !1
          }
        }
        Vt(rr, Wr) {
          return this.yn(dR((() => gR().addCustomEvent(rr, Wr))))
        }
        bn() {
          var rr;
          return this.ae && !0 === (null === (rr = this._instance.config.session_recording) || void 0 === rr ? void 0 : rr.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(rr) {
          if (!this.bn()) return !1;
          try {
            const Wr = gR();
            return !!Wr && (Wr.addCustomEvent("$json_ld", rr), this.bn())
          } catch (rr) {
            return !1
          }
        }
        kn() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Wr;
            return null === (Wr = this._n) || void 0 === Wr ? void 0 : Wr.scan(rr)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !ox) return;
            const rr = new URL(ox.location.href),
              Wr = this.mn(rr.origin + rr.pathname + rr.search);
            this.xn !== Wr && (this.xn = Wr, this.Vt("$url_changed", {
              href: Wr
            }))
          } catch (rr) {}
        }
        Cn() {
          if (this.ce.length) {
            const rr = [...this.ce];
            this.ce = [], rr.forEach((rr => {
              Date.now() - rr.enqueuedAt > 2e3 || this.yn(rr)
            }))
          }
        }
        jt() {
          return this.yn(dR((() => gR().takeFullSnapshot())))
        }
        get In() {
          var rr, Wr, or;
          if ((null === (rr = this.re) || void 0 === rr ? void 0 : rr.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var mr;
            const rr = null === (mr = this._instance.config.session_recording) || void 0 === mr ? void 0 : mr.trigger_pending_buffer_interval_millis;
            return Dx(rr) && Number.isFinite(rr) && rr >= 1e3 && 36e5 >= rr ? rr : 6e4
          }
          return null !== (Wr = null === (or = this._instance.config.session_recording) || void 0 === or ? void 0 : or.full_snapshot_interval_millis) && void 0 !== Wr ? Wr : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const rr = this.In;
          rr && (this.Tn = setInterval((() => {
            this.jt()
          }), rr))
        }
        Bt(rr) {
          "event" === rr && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var rr;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (rr = this._n) || void 0 === rr || rr.scan(), clearInterval(this.Tn), VR.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var rr;
          this.Y.urlBlocked && (null === (rr = this._n) || void 0 === rr || rr.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), VR.info("recording resumed"))
        }
        $n(rr, Wr) {
          var or;
          if ("event" === rr && this.Rn(), !this.ue && (null === (or = this.re) || void 0 === or ? void 0 : or.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var mr, xr;
              const or = "url" === rr ? HV : uV;
              null === (mr = this._instance.persistence) || void 0 === mr || mr.register({
                [or]: this.sessionId
              }), null === (xr = this.re) || void 0 === xr || xr.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(rr + "_trigger_matched", {
                ["url" === rr ? "matchedUrl" : "matchedEvent"]: Wr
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
          const rr = this._instance.get_property("$session_recording_remote_config");
          if (!rr) return;
          let Wr;
          try {
            Wr = Ex(rr) ? rr : JSON.parse(rr)
          } catch (rr) {
            return void VR.warn("persisted remote config for session recording is invalid and will be ignored", rr)
          }
          if (!this.isStarted && !this.Ue) {
            var or;
            const mr = null !== (or = Wr.cache_timestamp) && void 0 !== or ? or : Date.now();
            if (Date.now() - mr > 36e5) return void VR.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: mr,
              persistedConfig: rr
            })
          }
          return Wr
        }
        On(rr, Wr, or) {
          this._instance.get_property(rr) && (Wr(), or())
        }
        start(rr) {
          var Wr, or;
          const mr = this.ne;
          if (!mr) return void VR.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const rr = !1 !== this.de && !this.we;
            this.Ke(rr ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = rr, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: xr,
            windowId: Vr,
            sessionStartTimestamp: Zr
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = xr, this.je = Vr, this._sessionStartTimestamp = Zr, this.Ln(), null === (Wr = this._instance.persistence) || void 0 === Wr || Wr.unregister("$debug_first_full_snapshot_timestamp"), (null == mr ? void 0 : mr.endpoint) && (this.oe = null == mr ? void 0 : mr.endpoint), this.re = 2 === (null == mr ? void 0 : mr.version) && (null == mr ? void 0 : mr.triggerGroups) && mr.triggerGroups.length > 0 ? new wd(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new fd(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(mr), null === (or = this.Wt) || void 0 === or || or.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((rr, Wr) => this.$n(rr, Wr))), this.On(IV, (() => {
            this.overrideSampling()
          }), (() => {
            var rr;
            return null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.unregister(IV)
          })), this.On(vV, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var rr;
            return null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.unregister(vV)
          })), this.On(JV, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var rr;
            return null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.unregister(JV)
          })), this.On(MV, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var rr;
            return null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.unregister(MV)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (tx(ox, "beforeunload", this.Ze), tx(ox, "pagehide", this.en), tx(ox, "offline", this.nn), tx(ox, "online", this.rn), tx(xx, "visibilitychange", this.sn), !this.De && Sx(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Sx(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((rr, Wr, or) => {
              var mr;
              null === (mr = this.Ne) || void 0 === mr || mr.call(this), this.Ne = void 0, this.qe(rr, Wr, or)
            }))
          })) : Sx(this.Yt.on) || VR.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), zx(this.Le) && (this.Le = this._instance.on("eventCaptured", (rr => {
            try {
              if ("$pageview" === rr.event) {
                const Wr = (null == rr ? void 0 : rr.properties.$current_url) ? this.mn(rr.properties.$current_url) : "";
                if (!Wr) return;
                this.Vt("$pageview", {
                  href: Wr
                })
              }
            } catch (rr) {
              VR.error("Could not add $pageview to rrweb session", rr)
            }
          }))), "active" === this.status && this.qt(rr || "recording_initialized"))
        }
        Fn() {
          var rr, Wr, or, mr, xr, Vr;
          null == ox || ox.removeEventListener("beforeunload", this.Ze), null == ox || ox.removeEventListener("pagehide", this.en), null == ox || ox.removeEventListener("offline", this.nn), null == ox || ox.removeEventListener("online", this.rn), null == xx || xx.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (rr = this.Le) || void 0 === rr || rr.call(this), this.Le = void 0, null === (Wr = this.Wt) || void 0 === Wr || Wr.call(this), this.Wt = void 0, null === (or = this.De) || void 0 === or || or.call(this), this.De = void 0, null === (mr = this.Fe) || void 0 === mr || mr.call(this), this.Fe = void 0, null === (xr = this.Ne) || void 0 === xr || xr.call(this), this.Ne = void 0, null === (Vr = this.re) || void 0 === Vr || Vr.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var rr, Wr;
          null === (rr = this.Bn) || void 0 === rr || rr.stop(), this.ce = [], null === (Wr = this._n) || void 0 === Wr || Wr.stop(), this._n = void 0, this.ae = !1;
          try {
            var or;
            null === (or = this.se) || void 0 === or || or.call(this)
          } catch (rr) {
            VR.warn("could not stop rrweb", rr)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const rr = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            rr === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), VR.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), VR.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), VR.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(rr) {
          this.Ue = !0, this.le = Date.now();
          try {
            var Wr, or;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Wr = RR()) || void 0 === Wr || null === (or = Wr.resetSnapshotCostState) || void 0 === or || or.call(Wr), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(rr ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(rr) {
          let {
            preserveLogDedup: Wr = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Bx(rr), this.Hn = rr, Bx(rr)) return void(Wr || (this.Vn = void 0));
          if (this.Ue) return;
          const or = `${this.sessionId}:${rr}`;
          or !== this.Vn && (this.Vn = or, VR.info(`holding buffer: ${rr}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: rr = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, rr && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), VR.info("discarded")
        }
        Qn(rr, Wr, or, mr, xr) {
          if (-1 === or) return this.me += 1, void VR.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Vr = {
            $snapshot_bytes: or,
            $snapshot_data: Wr,
            $session_id: mr,
            $window_id: xr
          };
          "disabled" !== this.status ? (this.Zn(rr, mr), this.Jn(Vr)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (rr) {
            this.Se || (this.Se = !0, VR.error("could not track full snapshot cost", rr))
          }
        }
        Xn() {
          var rr, Wr;
          const or = null === (rr = RR()) || void 0 === rr || null === (Wr = rr.getLastSnapshotCost) || void 0 === Wr ? void 0 : Wr.call(rr);
          or && or !== this.Wn && (this.Wn = or, 500 > or.durationMs || VR.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(or.durationMs),
            stylesheetMs: Math.round(or.stylesheetMs),
            nodeCount: or.nodeCount,
            cssRuleCount: or.cssRuleCount,
            nonDeferrableCssRuleCount: or.nonDeferrableCssRuleCount,
            deferredStylesheetCount: or.deferredStylesheetCount
          }))
        }
        Zn(rr, Wr) {
          2 !== rr.type ? 3 === rr.type && (Bx(this.Te) || this.Te === Wr || this.Re === Wr || (this.Re = Wr, VR.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Wr
          }), this.jt())) : this.Te = Wr
        }
        Yn(rr) {
          rr.counted && rr.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), rr.counted = !1, this.Ae = this.Ae.filter((Wr => Wr !== rr))
        }
        ti(rr, Wr, or) {
          rr.processed || rr.generation !== this.Oe || (rr.processed = !0, this.Qn(rr.event, Wr, or, rr.targetSessionId, rr.targetWindowId))
        }
        ei(rr) {
          try {
            let Wr, or = rr.event;
            if (rr.compressionEnabled) try {
              ({
                event: or,
                size: Wr
              } = aR(rr.event))
            } catch (rr) {
              VR.warn("could not process queued compression event - will use uncompressed event", rr)
            }
            Bx(Wr) && (Wr = OZ(rr.event));
            try {
              this.ti(rr, or, Wr)
            } catch (rr) {
              VR.warn("could not capture queued compression event", rr)
            }
          } finally {
            this.Yn(rr)
          }
        }
        Xe() {
          [...this.Ae].forEach((rr => {
            try {
              this.ei(rr)
            } catch (rr) {
              VR.warn("could not drain queued compression event", rr)
            }
          }))
        }
        ni(rr, Wr, or, mr) {
          var xr = this;
          const Zr = {
            event: rr,
            compressionEnabled: Wr,
            targetSessionId: or,
            targetWindowId: mr,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Zr), this.$e += 1;
          const dr = (Rr = Vr((function*() {
            try {
              if (Zr.processed) return;
              let or, mr;
              try {
                const xr = Wr ? LR(rr) ? yield function(rr) {
                  return CR.apply(this, arguments)
                }(rr): aR(rr): {
                  event: rr,
                  size: OZ(rr)
                };
                or = xr.event, mr = xr.size
              } catch (Wr) {
                VR.warn("could not process queued compression event - will use uncompressed event", Wr), or = rr, mr = OZ(rr)
              }
              xr.ti(Zr, or, mr)
            } finally {
              xr.Yn(Zr)
            }
          })), function() {
            return Rr.apply(this, arguments)
          });
          var Rr;
          this.jn = this.jn ? this.jn.catch((() => {})).then(dr) : dr()
        }
        onRRwebEmit(rr) {
          var Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !rr || !Ex(rr)) return;
          if (4 === rr.type) {
            const Wr = this.mn(rr.data.href);
            if (this.xn = Wr, !Wr) return;
            rr.data.href = Wr
          } else this.Sn();
          if (null === (Wr = this.re) || void 0 === Wr || Wr.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((rr, Wr) => this.$n(rr, Wr))), this.Y.urlBlocked && (5 !== (Xr = rr).type || "recording paused" !== Xr.data.tag)) return;
          2 === rr.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (nr = this.Bn) || void 0 === nr || nr.reset(), null === (Sr = this._instance.persistence) || void 0 === Sr || Sr.register_once({
            $debug_first_full_snapshot_timestamp: rr.timestamp
          }, void 0));
          const Er = 2 === rr.type && (null === (or = this.re) || void 0 === or ? void 0 : or.hasPendingTriggers(this.sessionId));
          Er && this.ii();
          const Br = this.Bn ? this.Bn.throttleMutations(rr) : rr;
          if (!Br) return void(!0 === this.de && this.he++);
          const Nr = function(rr) {
              const Wr = rr;
              if (Wr && Ex(Wr) && 6 === Wr.type && Ex(Wr.data) && "rrweb/console@1" === Wr.data.plugin) {
                Wr.data.payload.payload.length > 10 && (Wr.data.payload.payload = Wr.data.payload.payload.slice(0, 10), Wr.data.payload.payload.push("...[truncated]"));
                const or = [];
                for (let rr = 0; Wr.data.payload.payload.length > rr; rr++) or.push(Wr.data.payload.payload[rr] && Wr.data.payload.payload[rr].length > 2e3 ? Wr.data.payload.payload[rr].slice(0, 2e3) + "...[truncated]" : Wr.data.payload.payload[rr]);
                return Wr.data.payload.payload = or, rr
              }
              return rr
            }(Br),
            Ur = function(rr) {
              return wR(rr) ? rr.data.payload : null
            }(Nr),
            zr = function(rr) {
              return OR(rr) ? rr.data.payload : null
            }(Nr),
            Dr = function(rr) {
              return fR(rr) ? rr.data.payload : null
            }(Nr);
          Ur || zr ? (null == Ur ? void 0 : Ur.lastActivityTimestamp) && (Nr.timestamp = Ur.lastActivityTimestamp) : (null == Dr ? void 0 : Dr.sessionId) || this.ri(Nr);
          const pr = null !== (mr = null !== (xr = null !== (Vr = null == Ur ? void 0 : Ur.currentSessionId) && void 0 !== Vr ? Vr : null == zr ? void 0 : zr.nextSessionId) && void 0 !== xr ? xr : null == Dr ? void 0 : Dr.sessionId) && void 0 !== mr ? mr : this.Xt,
            Kr = null !== (Zr = null !== (dr = null !== (Rr = null == Ur ? void 0 : Ur.currentWindowId) && void 0 !== Rr ? Rr : null == zr ? void 0 : zr.nextWindowId) && void 0 !== dr ? dr : null == Dr ? void 0 : Dr.windowId) && void 0 !== Zr ? Zr : this.je;
          if (!0 === this.de && ! function(rr) {
              return fR(rr) || wR(rr) || OR(rr)
            }(Nr)) return void(function(rr) {
            return 2 === rr.type || 4 === rr.type || 3 === rr.type && 9 !== rr.data.source
          }(Nr) && this.he++);
          2 === Nr.type && (this.he = 0), Dr && (Nr.timestamp = Dr.lastActivityTimestamp + Dr.threshold);
          const Lr = this.ae;
          this.ae = !0, Er ? this.kn(!0) : Lr || this.kn();
          const lr = null === (gr = this._instance.config.session_recording.compress_events) || void 0 === gr || gr;
          if (5 === Nr.type && "$json_ld" === Nr.data.tag) {
            let Wr;
            try {
              Wr = ox ? this.mn(ox.location.href) : void 0
            } catch (rr) {}
            Nr.data.href = Wr
          }
          if (this.$e > 0 || lr && LR(Nr)) return void this.ni(Nr, lr, pr, Kr);
          const {
            event: Qr,
            size: Fr
          } = lr ? aR(Nr) : {
            event: Nr,
            size: OZ(Nr)
          };
          this.Qn(Nr, Qr, Fr, pr, Kr)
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
          }) : ZZ
        }
        log(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var or;
          null === (or = this._instance.sessionRecording) || void 0 === or || or.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Wr,
                trace: [],
                payload: [JSON.stringify(rr)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var rr;
          null === (rr = this._instance.persistence) || void 0 === rr || rr.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(rr) {
          this.$n(rr), this.Rn()
        }
        oi() {
          try {
            var rr;
            const Wr = null == ox || null === (rr = ox.location) || void 0 === rr ? void 0 : rr.href;
            if (!Wr) return;
            const or = this.mn(Wr);
            if (!or) return;
            return new URL(or).hostname || void 0
          } catch (rr) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((rr => 5 === (null == rr ? void 0 : rr.type) && !wR(rr) && !OR(rr)))
        }
        li() {
          var rr, Wr;
          return null !== (rr = null === (Wr = this.re) || void 0 === Wr ? void 0 : Wr.getPendingTriggerConditions(this.sessionId)) && void 0 !== rr ? rr : []
        }
        ui(rr) {
          if ("buffering" !== rr) return Bx(this.ci) || this._instance.register_for_session({
            [jV]: []
          }), void(this.ci = void 0);
          const Wr = this.li();
          if (0 === Wr.length) return Bx(this.ci) || this._instance.register_for_session({
            [jV]: []
          }), void(this.ci = void 0);
          const or = Wr.join(", "),
            mr = `${this.sessionId}:${or}`;
          mr !== this.ci && (this.ci = mr, this._instance.register_for_session({
            [jV]: Wr
          }), VR.info(`buffering: ${or}`))
        }
        di() {
          var rr;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.hi) && Nd.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Nd.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const rr = Nd.Dt(this.an);
          Nd.Pt(this.an), Ex(rr) && nx(rr.data) && 0 !== rr.data.length && nx(rr.sizes) && rr.sizes.length === rr.data.length && Dx(rr.size) && rr.sessionId === this.Xt && rr.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = rr))
        }
        Ye() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Wr;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (rr && this.fi(), this.Rt);
          const or = this.Rt;
          null === (Wr = this.re) || void 0 === Wr || Wr.ensureSamplingDecision(this.sessionId);
          const xr = this.Ge(),
            Vr = this.status;
          if (this.ui(Vr), "buffering" === Vr || "paused" === Vr || "disabled" === Vr || xr) return !rr || "active" !== Vr && "sampled" !== Vr || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== or) return this.Rt;
          if (or.data.length > 0) {
            var Zr;
            const rr = this.oi();
            hZ(or).forEach((Wr => {
              try {
                var or;
                null === (or = this.Be) || void 0 === or || or.trackSize(Wr.sessionId, Wr.size), this.mi(mr(mr(mr(mr({
                  $snapshot_bytes: Wr.size,
                  $snapshot_data: Wr.data,
                  $session_id: Wr.sessionId,
                  $window_id: Wr.windowId,
                  $lib: Ud.LIB_NAME,
                  $lib_version: Ud.LIB_VERSION,
                  $snapshot_host: rr
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (rr) {
                VR.warn("could not capture snapshot chunk - skipping it", rr)
              }
            })), Bx(this.pi) || (Nd.Pt(this.an), this.pi = void 0), null === (Zr = this.re) || void 0 === Zr || Zr.onFlushComplete()
          }
          return this.tn()
        }
        Jn(rr) {
          var Wr;
          const or = 2 + ((null === (Wr = this.Rt) || void 0 === Wr ? void 0 : Wr.data.length) || 0),
            mr = rr.$session_id,
            xr = this.Rt.sessionId !== mr;
          if (xr || !0 !== this.de && !this.ge && this.Rt.size + rr.$snapshot_bytes + or > 943718.4) {
            const Wr = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Wr) return;
            xr && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = mr, this.Rt.windowId = rr.$window_id
          }
          this.ge && (this.be || this.Rt.size + rr.$snapshot_bytes + or > 943718.4) ? this.be = !0 : (this.Rt.size += rr.$snapshot_bytes, this.Rt.data.push(rr.$snapshot_data), this.Rt.sizes.push(rr.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(rr) {
          this._instance.capture("$snapshot", rr, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var rr, Wr;
          const or = null === (rr = this.Rt) || void 0 === rr ? void 0 : rr.data[(null === (Wr = this.Rt) || void 0 === Wr ? void 0 : Wr.data.length) - 1];
          return or ? or.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let rr = -1;
          for (let Wr = this.Rt.data.length - 1; Wr >= 0; Wr--)
            if (4 === this.Rt.data[Wr].type) {
              rr = Wr;
              break
            } return 0 > rr ? this.tn() : (this.Rt.data = this.Rt.data.slice(rr), this.Rt.sizes = this.Rt.sizes.slice(rr), this.Rt.size = this.Rt.sizes.reduce(((rr, Wr) => rr + Wr), 0), this.Rt)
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
        qt(rr, Wr) {
          this._instance.register_for_session({
            [VZ]: rr
          }), VR.info(rr.replace("_", " "), Wr), "session_id_changed" !== rr && this.Vt("$recording_started", mr({
            reason: rr
          }, Wr))
        }
        gi(rr) {
          var Wr;
          return 3 === rr.type && -1 !== ZR.indexOf(null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.source)
        }
        ri(rr) {
          const Wr = this.gi(rr);
          Wr || !0 === this.de || rr.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: rr.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: or,
            sessionId: mr
          } = this.Yt.checkAndGetSessionAndWindowId(!Wr, rr.timestamp);
          let xr = !1;
          if (Wr && (this.le = rr.timestamp, this.de)) {
            const Wr = "unknown" === this.de;
            this.de = !1, Wr || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: rr.type
            }), xr = !0)
          }
          const Vr = this.Xt !== mr,
            Zr = this.je !== or;
          if (this.je = or, this.Xt = mr, Vr || Zr) {
            const rr = Vr && !1 !== this.de;
            rr && (this.de = "unknown"), this.He(rr)
          } else if (Wr && this.Rn(), xr) {
            var dr;
            const rr = ["sampled", "active"].includes(this.status) || (null === (dr = this.re) || void 0 === dr ? void 0 : dr.hasPendingTriggers(this.sessionId));
            this.he > 0 && rr && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var rr;
          null === (rr = this.re) || void 0 === rr || rr.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var rr;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (rr = this.Be) || void 0 === rr ? void 0 : rr.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [mZ]: this.yi,
            [xZ]: this._e
          }
        }
        get yi() {
          var rr, Wr, or;
          return !!this.se && (null === (rr = null === (Wr = gR()) || void 0 === Wr || null === (or = Wr.isRecording) || void 0 === or ? void 0 : or.call(Wr)) || void 0 === rr || rr)
        }
        Dn() {
          var rr;
          if (this.se) return;
          this._e = !0;
          const Wr = {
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
            or = this._instance.config.session_recording;
          for (const [Xr, nr] of Object.entries(or || {}))
            if (Xr in Wr)
              if ("maskInputOptions" === Xr) Wr.maskInputOptions = mr({
                password: !0
              }, nr);
              else if ("sampling" === Xr) {
            const rr = null != nr ? nr : {},
              or = {};
            Bx(rr.mousemove) || (or.mousemove = rr.mousemove), Bx(rr.mouseInteraction) || (or.mouseInteraction = rr.mouseInteraction), Wr.sampling = or
          } else Wr[Xr] = nr;
          var xr, Vr, Zr, dr;
          !0 === (null == or ? void 0 : or.captureJsonLd) && !0 !== Wr.slimDOMOptions && "all" !== Wr.slimDOMOptions && (Wr.slimDOMOptions = mr(mr({}, Wr.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Wr.recordCanvas = !0, Wr.sampling = mr(mr({}, Wr.sampling), {}, {
            canvas: this.dn.fps
          }), Wr.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Wr.canvasResolutionScale = this.cn, Wr.canvasMasking = {
            configured: () => {
              var rr;
              return Sx(null === (rr = this._instance.config.session_recording) || void 0 === rr || null === (rr = rr.canvasCapture) || void 0 === rr ? void 0 : rr.maskRegionsFn)
            },
            regionsFn: rr => {
              var Wr;
              const or = null === (Wr = this._instance.config.session_recording) || void 0 === Wr || null === (Wr = Wr.canvasCapture) || void 0 === Wr ? void 0 : Wr.maskRegionsFn;
              if (Sx(or)) try {
                var mr;
                return null !== (mr = or(rr)) && void 0 !== mr ? mr : null
              } catch (rr) {
                return this.Ie || (this.Ie = !0, VR.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", rr)), null
              }
            }
          }), this.ln && (Wr.maskAllInputs = null === (xr = this.ln.maskAllInputs) || void 0 === xr || xr, Wr.maskTextSelector = null !== (Vr = this.ln.maskTextSelector) && void 0 !== Vr ? Vr : void 0, Wr.blockSelector = null !== (Zr = this.ln.blockSelector) && void 0 !== Zr ? Zr : void 0, Wr.maskAllElementAttributes = null !== (dr = this.ln.maskAllElementAttributes) && void 0 !== dr && dr), Wr.maskAllElementAttributes && Wr.maskAttributeFn && (Wr.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, VR.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Rr = gR();
          if (!Rr) return void VR.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (rr = this.Bn) && void 0 !== rr ? rr : new Ed(Rr, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (rr, Wr) => {
              const or = `Too many mutations on node '${rr}'. Rate limiting. This could be due to SVG animations or something similar`;
              VR.info(or, {
                node: Wr
              }), this.log("[SessionRecording] " + or, "warn")
            },
            onDroppedAttributeMutations: rr => this.fe += rr,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: rr => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += rr
            },
            requestFullSnapshot: () => this.jt()
          });
          const gr = this.vn();
          if (this.se = Rr(mr(mr({
              emit: rr => {
                this.onRRwebEmit(rr)
              },
              plugins: gr,
              errorHandler: (rr, Wr) => "rrweb" === Wr && (this.Me || (this.Me = !0, VR.error("rrweb internal error - recording will continue but may be incomplete", rr)), !0)
            }, Wr), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void VR.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == or ? void 0 : or.captureJsonLd) && xx && (null == ox ? void 0 : ox.MutationObserver) && !this._n && (this._n = function(rr, Wr, or) {
            const mr = new WeakMap,
              xr = or.getCaptureState || (() => !0);
            let Vr = kd;
            const Zr = function(rr, Wr) {
                const or = Wr.attributeFilter;
                return Wr.maskAllElementAttributes || Wr.maskAttributeFn || (null == or ? void 0 : or.length) && !or.includes("id") ? bd : or => {
                  const mr = rr.getElementById(or);
                  return !!mr && "SCRIPT" !== mr.nodeName && (!Wr.isRecordedElement || Wr.isRecordedElement(mr)) && !oR(mr, Wr.blockClass, Wr.blockSelector)
                }
              }(rr, or),
              dr = Wr => {
                try {
                  const dr = xr();
                  if (!Vr || !1 === dr || !Wr.isConnected || Wr.ownerDocument !== rr || function(rr, Wr) {
                      return oR(rr, Wr.blockClass, Wr.blockSelector) || oR(rr, Wr.maskTextClass, Wr.maskTextSelector)
                    }(Wr, or)) return;
                  const Rr = function(rr) {
                    let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bd,
                      or = arguments.length > 2 ? arguments[2] : void 0;
                    if (!rr || rr.length > kd) return null;
                    try {
                      const mr = JSON.parse(rr),
                        xr = {
                          maskUrl: or,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Vr = nx(mr) ? mr.map((rr => jd(rr, Wr, xr))) : jd(mr, Wr, xr);
                      if (xr.exceeded || Ux(Vr) || nx(Vr) && (!Vr.length || Vr.some(Ux))) return null;
                      const Zr = JSON.stringify(Vr);
                      return Zr.length > 2e4 ? null : [Vr, Zr]
                    } catch (rr) {
                      return null
                    }
                  }(Wr.text, Zr, or.maskUrl);
                  if (!Rr) return void mr.delete(Wr);
                  const [gr, Xr] = Rr;
                  if (Ux(dr)) return void mr.set(Wr, Xr);
                  if (mr.get(Wr) !== Xr) {
                    if (Xr.length > Vr) return void(Vr = 0);
                    or.emit(gr) && (mr.set(Wr, Xr), Vr -= Xr.length)
                  }
                } catch (rr) {
                  return
                }
              };
            try {
              const or = new Wr((rr => {
                try {
                  if (!Vr || !1 === xr()) return;
                  const Wr = rr => {
                    for (const Wr of mR(rr)) dr(Wr)
                  };
                  for (const or of rr)
                    if ("childList" === or.type) rR(or.target) && dr(or.target), or.addedNodes.forEach(Wr);
                    else if ("characterData" === or.type) {
                    const rr = or.target.parentNode;
                    rr && rR(rr) && dr(rr)
                  } else "attributes" === or.type && rR(or.target) && dr(or.target)
                } catch (rr) {
                  return
                }
              }));
              return or.observe(rr, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Wr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Vr && !1 !== xr() && mR(rr.documentElement).forEach((rr => {
                    Wr && mr.delete(rr), dr(rr)
                  }))
                },
                stop: () => or.disconnect()
              }
            } catch (rr) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(xx, ox.MutationObserver, {
            maskUrl: rr => this.mn(rr),
            attributeFilter: Wr.attributeFilter,
            blockClass: Wr.blockClass,
            blockSelector: Wr.blockSelector,
            isRecordedElement: rr => Rr.mirror.getId(rr) > 0,
            maskAllElementAttributes: Wr.maskAllElementAttributes,
            maskAttributeFn: Wr.maskAttributeFn,
            maskTextClass: Wr.maskTextClass,
            maskTextSelector: Wr.maskTextSelector,
            getCaptureState: () => {
              var rr;
              return !0 !== (null === (rr = this._instance.config.session_recording) || void 0 === rr ? void 0 : rr.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: rr => this.wn(rr)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = px(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Wr,
            activePlugins: gr.map((rr => null == rr ? void 0 : rr.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(rr, Wr) {
          return this.Vt(rr, Wr)
        }
      };
      dx.__PosthogExtensions__ = dx.__PosthogExtensions__ || {}, dx.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: rr => ({
          name: "rrweb/console@1",
          observer: Wx,
          options: rr
        }),
        getRecordNetworkPlugin: rr => ({
          name: "rrweb/network@1",
          observer: eV,
          options: rr
        })
      }, dx.__PosthogExtensions__.rrweb = {
        record: tm,
        version: "v2",
        wasMaxDepthReached: () => Wo,
        resetMaxDepthState() {
          Wo = !1, ro = !1
        },
        getLastSnapshotCost: () => Ir,
        getMutationCost: () => mr({}, Hr),
        getDeferredStylesheetStats: () => mr({}, ur),
        getDiscardedDurationSamples: () => Or,
        getObserverInitFailures: () => io.size ? Array.from(io) : void 0,
        resetSnapshotCostState() {
          br = 0, Gr = 0, tr = 0, wr = 0, Or = 0, er = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Ir = null, vr = null, Mr = [], Jr = 0, qr = 0, Hr = {
            slowestBatchMs: 0
          }, ur = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, dx.__PosthogExtensions__.initSessionRecording = (rr, Wr) => new kR(rr, Wr)
    }()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);