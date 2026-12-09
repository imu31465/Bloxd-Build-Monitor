export const id = 69;
export const ids = [69];
export const modules = {
  44362: () => {
    ! function() {
      function tt(pt) {
        return (tt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        })(pt)
      }

      function pt(pt, ht, Lt) {
        return (ht = function(pt) {
          var ht = function(pt) {
            if ("object" != tt(pt) || !pt) return pt;
            var ht = pt[Symbol.toPrimitive];
            if (void 0 !== ht) {
              var Lt = ht.call(pt, "string");
              if ("object" != tt(Lt)) return Lt;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(pt)
          }(pt);
          return "symbol" == tt(ht) ? ht : ht + ""
        }(ht)) in pt ? Object.defineProperty(pt, ht, {
          value: Lt,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : pt[ht] = Lt, pt
      }

      function ht(tt, pt) {
        var ht = Object.keys(tt);
        if (Object.getOwnPropertySymbols) {
          var Lt = Object.getOwnPropertySymbols(tt);
          pt && (Lt = Lt.filter((function(pt) {
            return Object.getOwnPropertyDescriptor(tt, pt).enumerable
          }))), ht.push.apply(ht, Lt)
        }
        return ht
      }

      function Lt(tt) {
        for (var Lt = 1; arguments.length > Lt; Lt++) {
          var Rt = null != arguments[Lt] ? arguments[Lt] : {};
          Lt % 2 ? ht(Object(Rt), !0).forEach((function(ht) {
            pt(tt, ht, Rt[ht])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Rt)) : ht(Object(Rt)).forEach((function(pt) {
            Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(Rt, pt))
          }))
        }
        return tt
      }

      function Rt(tt, pt, ht, Lt, Rt, At, bt) {
        try {
          var Ut = tt[At](bt),
            Gt = Ut.value
        } catch (tt) {
          return void ht(tt)
        }
        Ut.done ? pt(Gt) : Promise.resolve(Gt).then(Lt, Rt)
      }

      function At(tt) {
        return function() {
          var pt = this,
            ht = arguments;
          return new Promise((function(Lt, At) {
            var bt = tt.apply(pt, ht);

            function Ut(tt) {
              Rt(bt, Lt, At, Ut, Gt, "next", tt)
            }

            function Gt(tt) {
              Rt(bt, Lt, At, Ut, Gt, "throw", tt)
            }
            Ut(void 0)
          }))
        }
      }
      const bt = ["type"];
      var Ut = function(tt) {
          return tt[tt.DomContentLoaded = 0] = "DomContentLoaded", tt[tt.Load = 1] = "Load", tt[tt.FullSnapshot = 2] = "FullSnapshot", tt[tt.IncrementalSnapshot = 3] = "IncrementalSnapshot", tt[tt.Meta = 4] = "Meta", tt[tt.Custom = 5] = "Custom", tt[tt.Plugin = 6] = "Plugin", tt
        }({}),
        Gt = function(tt) {
          return tt[tt.Mutation = 0] = "Mutation", tt[tt.MouseMove = 1] = "MouseMove", tt[tt.MouseInteraction = 2] = "MouseInteraction", tt[tt.Scroll = 3] = "Scroll", tt[tt.ViewportResize = 4] = "ViewportResize", tt[tt.Input = 5] = "Input", tt[tt.TouchMove = 6] = "TouchMove", tt[tt.MediaInteraction = 7] = "MediaInteraction", tt[tt.StyleSheetRule = 8] = "StyleSheetRule", tt[tt.CanvasMutation = 9] = "CanvasMutation", tt[tt.Font = 10] = "Font", tt[tt.Log = 11] = "Log", tt[tt.Drag = 12] = "Drag", tt[tt.StyleDeclaration = 13] = "StyleDeclaration", tt[tt.Selection = 14] = "Selection", tt[tt.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", tt[tt.CustomElement = 16] = "CustomElement", tt
        }({}),
        et = function(tt) {
          return tt[tt.MouseUp = 0] = "MouseUp", tt[tt.MouseDown = 1] = "MouseDown", tt[tt.Click = 2] = "Click", tt[tt.ContextMenu = 3] = "ContextMenu", tt[tt.DblClick = 4] = "DblClick", tt[tt.Focus = 5] = "Focus", tt[tt.Blur = 6] = "Blur", tt[tt.TouchStart = 7] = "TouchStart", tt[tt.TouchMove_Departed = 8] = "TouchMove_Departed", tt[tt.TouchEnd = 9] = "TouchEnd", tt[tt.TouchCancel = 10] = "TouchCancel", tt
        }({}),
        kt = function(tt) {
          return tt[tt.Mouse = 0] = "Mouse", tt[tt.Pen = 1] = "Pen", tt[tt.Touch = 2] = "Touch", tt
        }({}),
        mt = function(tt) {
          return tt[tt["2D"] = 0] = "2D", tt[tt.WebGL = 1] = "WebGL", tt[tt.WebGL2 = 2] = "WebGL2", tt
        }({}),
        Tt = function(tt) {
          return tt[tt.Play = 0] = "Play", tt[tt.Pause = 1] = "Pause", tt[tt.Seeked = 2] = "Seeked", tt[tt.VolumeChange = 3] = "VolumeChange", tt[tt.RateChange = 4] = "RateChange", tt
        }({}),
        Ot = function(tt) {
          return tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt
        }({});

      function rt(tt, pt) {
        return -1 !== tt.indexOf(pt)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var ft = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${ft.source}`, "i"), new RegExp(ft.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Kt = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        it = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        qt = {};

      function ot(tt) {
        if (qt[tt]) return qt[tt];
        const pt = function(tt) {
            var pt, ht;
            const Lt = null === (pt = globalThis) || void 0 === pt || null === (pt = pt.Zone) || void 0 === pt || null === (ht = pt.__symbol__) || void 0 === ht ? void 0 : ht.call(pt, tt);
            return Lt && globalThis[Lt] ? globalThis[Lt] : void 0
          }(tt) || globalThis[tt],
          ht = pt.prototype,
          Lt = tt in Kt ? Kt[tt] : void 0,
          Rt = Boolean(Lt && Lt.every((tt => {
            var pt;
            return Boolean(null === (pt = Object.getOwnPropertyDescriptor(ht, tt)) || void 0 === pt || null === (pt = pt.get) || void 0 === pt ? void 0 : pt.toString().includes("[native code]"))
          }))),
          At = tt in it ? it[tt] : void 0,
          bt = Boolean(At && At.every((tt => {
            var pt;
            return "function" == typeof ht[tt] && (null === (pt = ht[tt]) || void 0 === pt ? void 0 : pt.toString().includes("[native code]"))
          })));
        if (Rt && bt) return qt[tt] = pt.prototype, pt.prototype;
        const Ut = document.createElement("iframe");
        Ut.style.display = "none";
        let Gt = !1;
        try {
          document.body.appendChild(Ut);
          const Lt = Ut.contentWindow;
          if (!Lt) return pt.prototype;
          const Rt = Lt[tt].prototype;
          return Rt ? (rt(et = navigator.userAgent, "AppleWebKit") && !rt(et, "Chrome") && (Ut.classList.add("rr-block", "ph-no-capture"), Ut.setAttribute("__rrwebUntaintedPrototype", tt), Gt = !0), qt[tt] = Rt) : ht
        } catch (tt) {
          return ht
        } finally {
          !Gt && Ut.parentNode && document.body.removeChild(Ut)
        }
        var et
      }
      var It = Object.create(null);

      function Qt(tt, pt, ht) {
        var Lt;
        const Rt = It[tt],
          At = Rt[ht];
        if (At) return At.call(pt);
        const bt = ot(tt),
          Ut = null === (Lt = Object.getOwnPropertyDescriptor(bt, ht)) || void 0 === Lt ? void 0 : Lt.get;
        return Ut ? (Rt[ht] = Ut, Ut.call(pt)) : pt[ht]
      }
      It.Node = Object.create(null), It.ShadowRoot = Object.create(null), It.MutationObserver = Object.create(null), It.Element = Object.create(null);
      var Yt, Bt = {};

      function Dt(tt, pt, ht) {
        const Lt = `${tt}.${String(ht)}`;
        if (Bt[Lt]) return Bt[Lt].bind(pt);
        const Rt = ot(tt)[ht];
        return "function" != typeof Rt ? pt[ht] : (Bt[Lt] = Rt, Rt.bind(pt))
      }

      function Mt() {
        return ot("MutationObserver").constructor
      }

      function Ct(tt, pt, ht) {
        try {
          if (!(pt in tt)) return () => {};
          const Lt = tt[pt],
            Rt = {
              next: Lt
            },
            At = ht((function() {
              for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
              return Rt.next.apply(this, pt)
            }));
          return "function" == typeof At && (At.prototype = At.prototype || {}, Object.defineProperties(At, {
            __rrweb_original__: {
              enumerable: !1,
              value: Lt
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Rt
            }
          })), tt[pt] = At, () => {
            if (tt[pt] === At) return void(tt[pt] = Rt.next);
            const ht = tt => {
              var pt;
              return "function" == typeof tt ? null !== (pt = tt.__rrweb_layer__) && void 0 !== pt ? pt : tt.__posthog_layer__ : void 0
            };
            let Lt = tt[pt],
              bt = ht(Lt);
            for (; bt;) {
              if (bt.next === At) return void(bt.next = Rt.next);
              Lt = bt.next, bt = ht(Lt)
            }
          }
        } catch (tt) {
          return () => {}
        }
      }
      var jt = {
        childNodes: tt => Qt("Node", tt, "childNodes"),
        parentNode: tt => Qt("Node", tt, "parentNode"),
        parentElement: tt => Qt("Node", tt, "parentElement"),
        textContent: tt => Qt("Node", tt, "textContent"),
        isConnected(tt) {
          if (void 0 === Yt) {
            var pt;
            const tt = null === (pt = Object.getOwnPropertyDescriptor(ot("Node"), "isConnected")) || void 0 === pt ? void 0 : pt.get;
            Yt = (null == tt ? void 0 : tt.toString().includes("[native code]")) ? tt : null
          }
          return null == Yt ? void 0 : Yt.call(tt)
        },
        contains: (tt, pt) => Dt("Node", tt, "contains")(pt),
        getRootNode: tt => Dt("Node", tt, "getRootNode")(),
        host: tt => tt && "host" in tt ? Qt("ShadowRoot", tt, "host") : null,
        styleSheets: tt => tt.styleSheets,
        shadowRoot: tt => tt && "shadowRoot" in tt ? Qt("Element", tt, "shadowRoot") : null,
        querySelector: (tt, pt) => Dt("Element", tt, "querySelector")(pt),
        querySelectorAll: (tt, pt) => Dt("Element", tt, "querySelectorAll")(pt),
        mutationObserver: Mt,
        patch: Ct
      };

      function lt() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (tt) {}
        return Date.now()
      }
      var Xt = 0,
        st = 0;

      function dt() {
        Xt += 1
      }

      function Wt() {
        return Xt
      }

      function ut(tt, pt) {
        return (pt !== Xt || tt > 6e4) && (st += 1, !0)
      }
      var Pt = 0,
        gt = 0,
        Ft = 0,
        nt = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        vt = null,
        Zt = null,
        yt = [],
        Nt = 0,
        wt = 0,
        xt = {
          slowestBatchMs: 0
        },
        Ht = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Vt(tt) {
        var pt;
        (Pt += 1) > 1 || (nt = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, yt = [], Nt = 0, Zt = (pt = tt) && pt > 0 ? pt : null, gt = lt(), Ft = Xt)
      }

      function ct() {
        return 0 === Pt ? vt || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Pt -= 1) > 0 ? nt : (nt.durationMs = lt() - gt, nt.deferredStylesheetCount = Nt, Ht.deferredCount += Nt, Zt = null, ut(nt.durationMs, Ft) ? nt : vt = nt)
      }

      function zt(tt, pt, ht) {
        let Lt = tt.length;
        if (ht >= 32) return Lt;
        for (let Rt = 0; tt.length > Rt; Rt++) {
          const At = tt[Rt];
          try {
            const tt = At.cssRules;
            if (tt && tt.length) Lt += zt(tt, pt, ht + 1);
            else if (pt && At.styleSheet) {
              const tt = At.styleSheet;
              if (!pt.has(tt)) {
                pt.add(tt);
                const Rt = tt.rules || tt.cssRules;
                Rt && (Lt += zt(Rt, pt, ht + 1))
              }
            }
          } catch (tt) {}
        }
        return Lt
      }

      function Et(tt) {
        if (0 === Pt) return;
        const pt = zt(tt, null, 0);
        nt.cssRuleCount += pt, wt > 0 && (nt.nonDeferrableCssRuleCount += pt)
      }

      function St(tt) {
        wt += 1;
        try {
          return tt()
        } finally {
          wt -= 1
        }
      }

      function Jt(tt) {
        Pt > 0 && (nt.stylesheetMs += tt)
      }

      function tp(tt) {
        if (0 === Pt || null === Zt) return !1;
        const pt = nt.cssRuleCount - nt.nonDeferrableCssRuleCount;
        return pt >= Zt || pt + function(tt) {
          try {
            const pt = tt && (tt.rules || tt.cssRules);
            if (!pt) return 0;
            const ht = new WeakSet;
            return ht.add(tt), zt(pt, ht, 0)
          } catch (tt) {
            return 0
          }
        }(tt) > Zt
      }

      function pp() {
        const tt = yt;
        return yt = [], tt
      }

      function hp() {
        Ht.failedCount += 1
      }

      function Lp(tt) {
        tt > 0 && (Ht.abandonedCount += tt)
      }

      function Rp(tt) {
        return Rp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        }, Rp(tt)
      }

      function Ap(tt, pt, ht) {
        return (pt = function(tt) {
          var pt = function(tt) {
            if ("object" != Rp(tt) || !tt) return tt;
            var pt = tt[Symbol.toPrimitive];
            if (void 0 !== pt) {
              var ht = pt.call(tt, "string");
              if ("object" != Rp(ht)) return ht;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(tt)
          }(tt);
          return "symbol" == Rp(pt) ? pt : pt + ""
        }(pt)) in tt ? Object.defineProperty(tt, pt, {
          value: ht,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : tt[pt] = ht, tt
      }

      function bp(tt) {
        return tt.nodeType === tt.ELEMENT_NODE
      }

      function Up(tt) {
        const pt = tt && "host" in tt && "mode" in tt && jt.host(tt) || null;
        return Boolean(pt && "shadowRoot" in pt && jt.shadowRoot(pt) === tt)
      }

      function Gp(tt) {
        return "[object ShadowRoot]" === {}.toString.call(tt)
      }

      function ep(tt) {
        return tt.includes(" background-clip: text;") && !tt.includes(" -webkit-background-clip: text;") && (tt = tt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), tt
      }

      function kp(tt) {
        const {
          cssText: pt
        } = tt;
        if (3 > pt.split('"').length) return pt;
        const ht = ["@import", `url(${JSON.stringify(tt.href)})`];
        return "" === tt.layerName ? ht.push("layer") : tt.layerName && ht.push(`layer(${tt.layerName})`), tt.supportsText && ht.push(`supports(${tt.supportsText})`), tt.media.length && ht.push(tt.media.mediaText), ht.join(" ") + ";"
      }
      var mp = 0;

      function Tp(tt) {
        const pt = 0 === mp,
          ht = pt ? lt() : 0;
        mp += 1;
        try {
          const pt = tt.rules || tt.cssRules;
          if (!pt) return null;
          Et(pt);
          let ht = tt.href;
          return !ht && tt.ownerNode && (ht = tt.ownerNode.baseURI), ep(Array.from(pt, (tt => Op(tt, ht))).join(""))
        } catch (tt) {
          return null
        } finally {
          mp -= 1, pt && Jt(lt() - ht)
        }
      }

      function Op(tt, pt) {
        if (fp(tt)) {
          let pt;
          try {
            pt = Tp(tt.styleSheet) || kp(tt)
          } catch (ht) {
            pt = tt.cssText
          }
          try {
            var ht;
            if (pt && (null === (ht = tt.styleSheet) || void 0 === ht ? void 0 : ht.href)) return sp(pt, tt.styleSheet.href)
          } catch (tt) {}
          return pt
        } {
          let ht = tt.cssText;
          return Kp(tt) && tt.selectorText.includes(":") && (ht = rp(ht)), pt ? sp(ht, pt) : ht
        }
      }

      function rp(tt) {
        return tt.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function fp(tt) {
        return "styleSheet" in tt
      }

      function Kp(tt) {
        return "selectorText" in tt
      }
      var ip = /^-?[A-Za-z_][\w-]*$/,
        qp = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var op = class {
        constructor() {
          Ap(this, "idNodeMap", new Map), Ap(this, "nodeMetaMap", new WeakMap)
        }
        getId(tt) {
          var pt, ht;
          return tt && null !== (pt = null === (ht = this.getMeta(tt)) || void 0 === ht ? void 0 : ht.id) && void 0 !== pt ? pt : -1
        }
        Bbt(tt) {
          return this.idNodeMap.get(tt) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(tt) {
          return this.nodeMetaMap.get(tt) || null
        }
        removeNodeFromMap(tt) {
          const pt = this.getId(tt);
          if (this.idNodeMap.delete(pt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt))), bp(tt)) {
            const pt = jt.shadowRoot(tt);
            pt && this.removeNodeFromMap(pt), "IFRAME" === tt.nodeName && tt.contentDocument && this.removeNodeFromMap(tt.contentDocument)
          }
        }
        has(tt) {
          return this.idNodeMap.has(tt)
        }
        hasNode(tt) {
          return this.nodeMetaMap.has(tt)
        }
        add(tt, pt) {
          this.idNodeMap.set(pt.id, tt), this.nodeMetaMap.set(tt, pt)
        }
        replace(tt, pt) {
          const ht = this.Bbt(tt);
          if (ht) {
            const tt = this.nodeMetaMap.get(ht);
            tt && this.nodeMetaMap.set(pt, tt)
          }
          this.idNodeMap.set(tt, pt)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Ip(tt) {
        let {
          element: pt,
          maskInputOptions: ht,
          tagName: Lt,
          type: Rt,
          value: At,
          maskInputFn: bt
        } = tt, Ut = At || "";
        const Gt = Rt && Qp(Rt);
        return (ht[Lt.toLowerCase()] || Gt && ht[Gt]) && (Ut = bt ? bt(Ut, pt) : "*".repeat(Ut.length)), Ut
      }

      function Qp(tt) {
        return tt.toLowerCase()
      }
      var Yp = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Bp(tt) {
        let {
          element: pt,
          name: ht,
          value: Lt,
          maskAllElementAttributes: Rt,
          maskAttributeFn: At,
          isGenerated: bt = !1
        } = tt;
        return Lt ? Rt ? bt && Yp.has(Qp(ht)) ? Lt : "*".repeat(Lt.length) : At ? At(ht, Lt, pt) : Lt : Lt
      }
      var Dp = "__rrweb_original__";

      function Mp(tt) {
        try {
          const pt = tt.type;
          return tt.hasAttribute("data-rr-is-password") ? "password" : pt ? Qp(pt) : null
        } catch (tt) {
          return null
        }
      }
      var Cp = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        jp = /^(?:[a-z+]+:)?\/\//i,
        lp = /^www\..*/i,
        Xp = /^(data:)([^,]*),(.*)/i;

      function sp(tt, pt) {
        return (tt || "").replace(Cp, ((tt, ht, Lt, Rt, At, bt) => {
          const Ut = Lt || At || bt,
            Gt = ht || Rt || "";
          if (!Ut) return tt;
          if (jp.test(Ut) || lp.test(Ut)) return `url(${Gt}${Ut}${Gt})`;
          if (Xp.test(Ut)) return `url(${Gt}${Ut}${Gt})`;
          if ("/" === Ut[0]) return `url(${Gt}${function(tt){let pt="";return pt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],pt=pt.split("?")[0],pt}(pt)+Ut}${Gt})`;
          const et = pt.split("/"),
            kt = Ut.split("/");
          et.pop();
          for (const pt of kt) "." !== pt && (".." === pt ? et.pop() : et.push(pt));
          return `url(${Gt}${et.join("/")}${Gt})`
        }))
      }
      var dp, Wp, Pp = new Map,
        gp = 1,
        Fp = new RegExp("[^a-z0-9-_:]");

      function np() {
        return gp++
      }
      var vp = !1,
        Zp = /^[^ \t\n\r\u000c]+/,
        yp = /^[, \t\n\r\u000c]+/,
        Np = new WeakMap;

      function wp(tt, pt) {
        return pt && "" !== pt.trim() ? xp(tt, pt) : pt
      }

      function xp(tt, pt) {
        let ht = Np.get(tt);
        if (ht || (ht = tt.createElement("a"), Np.set(tt, ht)), pt) {
          if (pt.startsWith("blob:") || pt.startsWith("data:")) return pt
        } else pt = "";
        return ht.setAttribute("href", pt), ht.href
      }

      function Hp(tt, pt) {
        return (null == pt ? void 0 : pt.maxBase64ImageLength) ? function(tt, pt) {
          return pt && tt.length > pt ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : tt
        }(tt, pt.maxBase64ImageLength) : tt
      }

      function Vp(tt, pt, ht, Lt, Rt, At) {
        if (!Lt) return Lt;
        if ("src" === ht || "href" === ht && ("use" !== pt || "#" !== Lt[0])) {
          if ("link" === pt && Rt) {
            var bt;
            const tt = null === (bt = Rt.sheet) || void 0 === bt ? void 0 : bt.href;
            if (tt) return tt
          }
          const ht = wp(tt, Lt);
          if (ht.startsWith("data:")) {
            if ("img" === pt && Rt) {
              let tt = ht;
              return ((null == At ? void 0 : At.type) || void 0 !== (null == At ? void 0 : At.quality)) && (tt = function(tt, pt, ht, Lt) {
                if (1e5 > pt.length) return pt;
                if (!tt.complete || 0 === tt.naturalWidth) return pt;
                if (tt.naturalWidth > 4096 || tt.naturalHeight > 4096) return pt;
                const Rt = Pp.get(pt);
                if (Rt && Rt.type === ht && Rt.quality === Lt) return Rt.result;
                try {
                  const Rt = document.createElement("canvas");
                  Rt.width = tt.naturalWidth, Rt.height = tt.naturalHeight;
                  const At = Rt.getContext("2d");
                  if (!At) return pt;
                  At.drawImage(tt, 0, 0);
                  const bt = Rt.toDataURL(ht || "image/webp", null != Lt ? Lt : .4),
                    Ut = pt.length > bt.length ? bt : pt;
                  if (Pp.size >= 10) {
                    const tt = Pp.keys().next().value;
                    void 0 !== tt && Pp.delete(tt)
                  }
                  return Pp.set(pt, {
                    type: ht,
                    quality: Lt,
                    result: Ut
                  }), Ut
                } catch (tt) {
                  return pt
                }
              }(Rt, ht, At.type, At.quality)), Hp(tt, At)
            }
            if ("image" === pt) return Hp(ht, At)
          }
          return ht
        }
        if ("xlink:href" === ht && "#" !== Lt[0]) {
          const ht = wp(tt, Lt);
          return "image" === pt && ht.startsWith("data:") ? Hp(ht, At) : ht
        }
        return "background" !== ht || "table" !== pt && "td" !== pt && "th" !== pt ? "srcset" === ht ? function(tt, pt) {
          if ("" === pt.trim()) return pt;
          let ht = 0;

          function Lt(tt) {
            let Lt;
            const Rt = tt.exec(pt.substring(ht));
            return Rt ? (Lt = Rt[0], ht += Lt.length, Lt) : ""
          }
          const Rt = [];
          for (; Lt(yp), pt.length > ht;) {
            let At = Lt(Zp);
            if ("," === At.slice(-1)) At = wp(tt, At.substring(0, At.length - 1)), Rt.push(At);
            else {
              let Lt = "";
              At = wp(tt, At);
              let bt = !1;
              for (;;) {
                const tt = pt.charAt(ht);
                if ("" === tt) {
                  Rt.push((At + Lt).trim());
                  break
                }
                if (bt) ")" === tt && (bt = !1);
                else {
                  if ("," === tt) {
                    ht += 1, Rt.push((At + Lt).trim());
                    break
                  }
                  "(" === tt && (bt = !0)
                }
                Lt += tt, ht += 1
              }
            }
          }
          return Rt.join(", ")
        }(tt, Lt) : "style" === ht ? sp(Lt, xp(tt)) : "object" === pt && "data" === ht ? wp(tt, Lt) : Lt : wp(tt, Lt)
      }

      function cp(tt, pt, ht) {
        return ("video" === tt || "audio" === tt) && "autoplay" === Qp(pt)
      }

      function zp(tt) {
        return "string" == typeof tt && Qp(tt).split(/\s+/).includes("stylesheet")
      }

      function ap(tt, pt, ht) {
        if (!tt) return !1;
        if (tt.nodeType !== tt.ELEMENT_NODE) return !!ht && ap(jt.parentNode(tt), pt, ht);
        for (let Lt = tt.classList.length; Lt--;)
          if (pt.test(tt.classList[Lt])) return !0;
        return !!ht && ap(jt.parentNode(tt), pt, ht)
      }

      function Ep(tt, pt, ht, Lt) {
        let Rt;
        if (bp(tt)) {
          if (Rt = tt, !jt.childNodes(Rt).length) return !1
        } else {
          if (null === jt.parentElement(tt)) return !1;
          Rt = jt.parentElement(tt)
        }
        try {
          if ("string" == typeof pt) {
            if (Lt) {
              if (Rt.closest(`.${pt}`)) return !0
            } else if (Rt.classList.contains(pt)) return !0
          } else if (ap(Rt, pt, Lt)) return !0;
          if (ht)
            if (Lt) {
              if (Rt.closest(ht)) return !0
            } else if (Rt.matches(ht)) return !0
        } catch (tt) {}
        return !1
      }

      function Sp(tt, pt, ht) {
        const Lt = tt.removeEventListener;
        "function" == typeof Lt && Lt.call(tt, pt, ht)
      }
      var Jp = new Map;

      function th(tt, pt) {
        return Array.from(tt.styleSheets).find((tt => tt.href === pt))
      }

      function ph(tt) {
        return null == tt ? "" : tt.toLowerCase()
      }
      var hh = !1,
        Lh = !1;

      function Rh(tt, pt) {
        const {
          doc: ht,
          mirror: Lt,
          blockClass: Rt,
          blockSelector: At,
          maskTextClass: bt,
          maskTextSelector: Ut,
          skipChild: Gt = !1,
          inlineStylesheet: et = !0,
          maskInputOptions: kt = {},
          maskTextFn: mt,
          maskInputFn: Tt,
          maskAllElementAttributes: rt = !1,
          maskAttributeFn: ft,
          slimDOMOptions: Kt,
          dataURLOptions: it = {},
          inlineImages: qt = !1,
          recordCanvas: ot = !1,
          canvasMaskingConfigured: It,
          onSerialize: Qt,
          onIframeLoad: Yt,
          iframeLoadTimeout: Bt = 5e3,
          onIframeListenerRegistered: Dt,
          onStylesheetLoad: Mt,
          stylesheetLoadTimeout: Ct = 5e3,
          keepIframeSrcFn: lt = () => !1,
          newlyAddedElement: Xt = !1,
          depth: st = 0,
          maxDepth: dt = 50
        } = pt;
        let {
          needsMask: Wt
        } = pt, {
          preserveWhiteSpace: ut = !0
        } = pt;
        if (st >= dt) return Lh = !0, hh || (hh = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${dt}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Wt || (Wt = Ep(tt, bt, Ut, void 0 === Wt)), Pt > 0 && (nt.nodeCount += 1);
        const gt = function(tt, pt) {
          const {
            doc: ht,
            mirror: Lt,
            blockClass: Rt,
            blockSelector: At,
            needsMask: bt,
            inlineStylesheet: Ut,
            maskInputOptions: Gt = {},
            maskTextFn: et,
            maskInputFn: kt,
            maskAllElementAttributes: mt = !1,
            maskAttributeFn: Tt,
            dataURLOptions: rt = {},
            inlineImages: ft,
            recordCanvas: Kt,
            canvasMaskingConfigured: it,
            keepIframeSrcFn: qt,
            newlyAddedElement: ot = !1
          } = pt, It = function(tt, pt) {
            if (!pt.hasNode(tt)) return;
            const ht = pt.getId(tt);
            return 1 === ht ? void 0 : ht
          }(ht, Lt);
          switch (tt.nodeType) {
            case tt.DOCUMENT_NODE:
              return "CSS1Compat" !== tt.compatMode ? {
                type: Ot.Document,
                childNodes: [],
                compatMode: tt.compatMode
              } : {
                type: Ot.Document,
                childNodes: []
              };
            case tt.DOCUMENT_TYPE_NODE:
              return {
                type: Ot.DocumentType, name: tt.name, publicId: tt.publicId, systemId: tt.systemId, rootId: It
              };
            case tt.ELEMENT_NODE:
              return function(tt, pt) {
                const {
                  doc: ht,
                  blockClass: Lt,
                  blockSelector: Rt,
                  inlineStylesheet: At,
                  maskInputOptions: bt = {},
                  maskInputFn: Ut,
                  maskAllElementAttributes: Gt = !1,
                  maskAttributeFn: et,
                  dataURLOptions: kt = {},
                  inlineImages: mt,
                  recordCanvas: Tt,
                  canvasMaskingConfigured: rt,
                  keepIframeSrcFn: ft,
                  newlyAddedElement: Kt = !1,
                  rootId: it
                } = pt, qt = function(tt, pt, ht) {
                  try {
                    if ("string" == typeof pt) {
                      if (tt.classList.contains(pt)) return !0
                    } else
                      for (let ht = tt.classList.length; ht--;)
                        if (pt.test(tt.classList[ht])) return !0;
                    if (ht) return tt.matches(ht)
                  } catch (tt) {}
                  return !1
                }(tt, Lt, Rt), ot = function(tt) {
                  if (tt instanceof HTMLFormElement) return "form";
                  const pt = Qp(tt.tagName);
                  return Fp.test(pt) ? "div" : pt
                }(tt), It = new Set;
                let Qt = {};
                const Yt = tt.attributes.length;
                for (let Ot = 0; Yt > Ot; Ot++) {
                  const pt = tt.attributes[Ot];
                  cp(ot, pt.name) || (Qt[pt.name] = Vp(ht, ot, Qp(pt.name), pt.value, tt, kt))
                }
                if ("link" === ot && At && !qt && zp(Qt.rel)) {
                  let pt = tt.sheet;
                  if (!pt) {
                    const Lt = function(tt) {
                      return tt.href
                    }(tt);
                    Lt && (pt = th(ht, Lt), !pt && Lt.includes(".css")) && (pt = th(ht, window.location.origin + "/" + Lt.replace(window.location.href, "")))
                  }
                  let Lt = null;
                  pt && (tp(pt) ? Pt > 0 && (yt.push(tt), Nt += 1) : Lt = Tp(pt)), Lt && (delete Qt.rel, delete Qt.href, Qt._cssText = Lt)
                }
                var Bt;
                if ("style" === ot && tt.sheet && !(tt.innerText || jt.textContent(tt) || "").trim().length) {
                  const pt = St((() => Tp(tt.sheet)));
                  pt && (Qt._cssText = pt)
                }
                if ("input" === ot || "textarea" === ot || "select" === ot) {
                  const pt = tt.value,
                    ht = tt.checked;
                  "radio" !== Qt.type && "checkbox" !== Qt.type && "submit" !== Qt.type && "button" !== Qt.type && pt ? Qt.value = Ip({
                    element: tt,
                    type: Mp(tt),
                    tagName: ot,
                    value: pt,
                    maskInputOptions: bt,
                    maskInputFn: Ut
                  }) : ht && (Qt.checked = ht)
                }
                if ("option" === ot && (tt.selected && !bt.select ? Qt.selected = !0 : delete Qt.selected), "dialog" === ot && tt.open) {
                  try {
                    Qt.rr_open_mode = tt.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (tt) {
                    Qt.rr_open_mode = "modal", Qt.ph_rr_could_not_detect_modal = !0
                  }
                  It.add("rr_open_mode")
                }
                if ("canvas" === ot && Tt && !(null == rt ? void 0 : rt())) try {
                  if ("2d" === tt.__context)(function(tt) {
                    const pt = tt.getContext("2d");
                    if (!pt) return !0;
                    for (let ht = 0; tt.width > ht; ht += 50)
                      for (let Lt = 0; tt.height > Lt; Lt += 50) {
                        const Rt = pt.getImageData,
                          At = Dp in Rt ? Rt[Dp] : Rt;
                        let bt;
                        try {
                          bt = At.call(pt, ht, Lt, Math.min(50, tt.width - ht), Math.min(50, tt.height - Lt))
                        } catch (tt) {
                          return !1
                        }
                        if (new Uint32Array(bt.data.buffer).some((tt => 0 !== tt))) return !1
                      }
                    return !0
                  })(tt) || (Qt.rr_dataURL = tt.toDataURL(kt.type, kt.quality));
                  else if (!("__context" in tt)) {
                    const pt = tt.toDataURL(kt.type, kt.quality),
                      Lt = ht.createElement("canvas");
                    Lt.width = tt.width, Lt.height = tt.height, pt !== Lt.toDataURL(kt.type, kt.quality) && (Qt.rr_dataURL = pt)
                  }
                } catch (tt) {
                  "SecurityError" === (null == (Bt = tt) ? void 0 : Bt.name) ? vp || (vp = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Bt)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Bt)
                }
                let Dt, Mt = !1;
                if ("img" === ot && mt) {
                  dp || (dp = ht.createElement("canvas"), Wp = dp.getContext("2d"));
                  const pt = tt,
                    Lt = pt.currentSrc || pt.getAttribute("src") || "<unknown-src>",
                    Rt = pt.crossOrigin,
                    At = (pt, ht) => Mt ? Bp({
                      element: tt,
                      name: pt,
                      value: ht,
                      maskAllElementAttributes: Gt,
                      maskAttributeFn: et
                    }) : ht,
                    bt = () => {
                      Sp(pt, "load", bt);
                      try {
                        dp.width = pt.naturalWidth, dp.height = pt.naturalHeight, Wp.drawImage(pt, 0, 0);
                        const tt = dp.toDataURL(kt.type, kt.quality);
                        Qt.rr_dataURL = At("rr_dataURL", tt)
                      } catch (tt) {
                        if ("anonymous" !== pt.crossOrigin) return pt.crossOrigin = "anonymous", void(pt.complete && 0 !== pt.naturalWidth ? bt() : pt.addEventListener("load", bt));
                        console.warn(`Cannot inline img src=${Lt}! Error: ${tt}`)
                      }
                      "anonymous" === pt.crossOrigin && (Rt ? Qt.crossOrigin = At("crossOrigin", Rt) : pt.removeAttribute("crossorigin"))
                    };
                  pt.complete && 0 !== pt.naturalWidth ? bt() : pt.addEventListener("load", bt)
                }
                if ("audio" === ot || "video" === ot) {
                  const pt = Qt;
                  pt.rr_mediaState = tt.paused ? "paused" : "played", It.add("rr_mediaState"), pt.rr_mediaCurrentTime = tt.currentTime, pt.rr_mediaPlaybackRate = tt.playbackRate, pt.rr_mediaMuted = tt.muted, pt.rr_mediaLoop = tt.loop, pt.rr_mediaVolume = tt.volume
                }
                if (Kt || (tt.scrollLeft && (Qt.rr_scrollLeft = tt.scrollLeft), tt.scrollTop && (Qt.rr_scrollTop = tt.scrollTop)), qt) {
                  var Ct, lt, Xt;
                  const {
                    width: pt,
                    height: Lt,
                    left: Rt,
                    top: At
                  } = tt.getBoundingClientRect(), bt = null === (Ct = ht.defaultView) || void 0 === Ct ? void 0 : Ct.getComputedStyle(tt);
                  Qt = {
                    class: Qt.class,
                    rr_width: `${pt}px`,
                    rr_height: `${Lt}px`,
                    rr_left: `${Math.floor(Rt+((null===(lt=ht.defaultView)||void 0===lt?void 0:lt.scrollX)||0))}px`,
                    rr_top: `${Math.floor(At+((null===(Xt=ht.defaultView)||void 0===Xt?void 0:Xt.scrollY)||0))}px`
                  }, It.add("rr_width"), It.add("rr_height"), It.add("rr_left"), It.add("rr_top"), bt && (Qt.rr_position = bt.position || "static", It.add("rr_position"), bt.transform && "none" !== bt.transform && (Qt.rr_transform = bt.transform, It.add("rr_transform")), bt.display && bt.display.startsWith("inline") && (Qt.rr_display = bt.display, It.add("rr_display")))
                }
                if ("iframe" !== ot || ft(Qt.src) || (tt.contentDocument || (Qt.rr_src = Qt.src), delete Qt.src), Gt || et)
                  for (const [Ot, jt] of Object.entries(Qt)) "string" != typeof jt && null !== jt || (Qt[Ot] = Bp({
                    element: tt,
                    name: Ot,
                    value: jt,
                    maskAllElementAttributes: Gt,
                    maskAttributeFn: et,
                    isGenerated: It.has(Ot)
                  }));
                Mt = !0;
                try {
                  customElements.get(ot) && (Dt = !0)
                } catch (tt) {}
                return {
                  type: Ot.Element,
                  tagName: ot,
                  attributes: Qt,
                  childNodes: [],
                  isSVG: (st = tt, Boolean("svg" === st.tagName || st.ownerSVGElement) || void 0),
                  needBlock: qt,
                  rootId: it,
                  isCustom: Dt
                };
                var st
              }(tt, {
                doc: ht,
                blockClass: Rt,
                blockSelector: At,
                inlineStylesheet: Ut,
                maskInputOptions: Gt,
                maskInputFn: kt,
                maskAllElementAttributes: mt,
                maskAttributeFn: Tt,
                dataURLOptions: rt,
                inlineImages: ft,
                recordCanvas: Kt,
                canvasMaskingConfigured: it,
                keepIframeSrcFn: qt,
                newlyAddedElement: ot,
                rootId: It
              });
            case tt.TEXT_NODE:
              return function(tt, pt) {
                const {
                  needsMask: ht,
                  maskTextFn: Lt,
                  rootId: Rt
                } = pt, At = jt.parentNode(tt), bt = At && At.tagName;
                let Ut = jt.textContent(tt);
                const Gt = "STYLE" === bt || void 0,
                  et = "SCRIPT" === bt || void 0;
                if (Gt && Ut) {
                  try {
                    var kt;
                    if (tt.nextSibling || tt.previousSibling);
                    else if (tp(At.sheet));
                    else if (null === (kt = At.sheet) || void 0 === kt ? void 0 : kt.cssRules) {
                      const tt = Tp(At.sheet);
                      tt && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(tt) && (Ut = tt)
                    }
                  } catch (pt) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${pt}`, tt)
                  }
                  Ut = sp(Ut, xp(pt.doc))
                }
                return et && (Ut = "SCRIPT_PLACEHOLDER"), !Gt && !et && Ut && ht && (Ut = Lt ? Lt(Ut, jt.parentElement(tt)) : Ut.replace(/[\S]/g, "*")), {
                  type: Ot.Text,
                  textContent: Ut || "",
                  isStyle: Gt,
                  rootId: Rt
                }
              }(tt, {
                doc: ht,
                needsMask: bt,
                maskTextFn: et,
                rootId: It
              });
            case tt.CDATA_SECTION_NODE:
              return {
                type: Ot.CDATA, textContent: "", rootId: It
              };
            case tt.COMMENT_NODE:
              return {
                type: Ot.Comment, textContent: jt.textContent(tt) || "", rootId: It
              };
            default:
              return !1
          }
        }(tt, {
          doc: ht,
          mirror: Lt,
          blockClass: Rt,
          blockSelector: At,
          needsMask: Wt,
          inlineStylesheet: et,
          maskInputOptions: kt,
          maskTextFn: mt,
          maskInputFn: Tt,
          maskAllElementAttributes: rt,
          maskAttributeFn: ft,
          dataURLOptions: it,
          inlineImages: qt,
          recordCanvas: ot,
          canvasMaskingConfigured: It,
          keepIframeSrcFn: lt,
          newlyAddedElement: Xt
        });
        if (!gt) return console.warn(tt, "not serialized"), null;
        let Ft;
        Ft = Lt.hasNode(tt) ? Lt.getId(tt) : function(tt, pt) {
          if (pt.comment && tt.type === Ot.Comment) return !0;
          if (tt.type === Ot.Element) {
            if (pt.script && ("script" === tt.tagName || "link" === tt.tagName && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === tt.tagName && "prefetch" === tt.attributes.rel && "string" == typeof tt.attributes.href && "js" === function(tt) {
                var pt;
                let ht;
                try {
                  ht = new URL(tt, window.location.href)
                } catch (tt) {
                  return null
                }
                const Lt = ht.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (pt = null == Lt ? void 0 : Lt[1]) && void 0 !== pt ? pt : null
              }(tt.attributes.href))) return !0;
            if (pt.headFavicon && ("link" === tt.tagName && "shortcut icon" === tt.attributes.rel || "meta" === tt.tagName && (ph(tt.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === ph(tt.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(ph(tt.attributes.rel))))) return !0;
            if ("meta" === tt.tagName) {
              if (pt.headMetaDescKeywords && ph(tt.attributes.name).match(/^description|keywords$/)) return !0;
              if (pt.headMetaSocial && (ph(tt.attributes.property).match(/^(og|twitter|fb):/) || ph(tt.attributes.name).match(/^(og|twitter):/) || "pinterest" === ph(tt.attributes.name))) return !0;
              if (pt.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(ph(tt.attributes.name))) return !0;
              if (pt.headMetaHttpEquiv && void 0 !== tt.attributes["http-equiv"]) return !0;
              if (pt.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(ph(tt.attributes.name)) || ph(tt.attributes.property).match(/^article:/) || ph(tt.attributes.property).match(/^product:/))) return !0;
              if (pt.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(ph(tt.attributes.name))) return !0
            }
          }
          return !1
        }(gt, Kt) || !ut && gt.type === Ot.Text && !gt.isStyle && !gt.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : np();
        const vt = Object.assign(gt, {
          id: Ft
        });
        if (Lt.add(tt, vt), -2 === Ft) return null;
        Qt && Qt(tt);
        let Zt = !Gt;
        if (vt.type === Ot.Element) {
          Zt = Zt && !vt.needBlock, delete vt.needBlock;
          const pt = jt.shadowRoot(tt);
          pt && Gp(pt) && (vt.isShadowHost = !0)
        }
        if ((vt.type === Ot.Document || vt.type === Ot.Element) && Zt) {
          Kt.headWhitespace && vt.type === Ot.Element && "head" === vt.tagName && (ut = !1);
          const pt = {
            doc: ht,
            mirror: Lt,
            blockClass: Rt,
            blockSelector: At,
            needsMask: Wt,
            maskTextClass: bt,
            maskTextSelector: Ut,
            skipChild: Gt,
            inlineStylesheet: et,
            maskInputOptions: kt,
            maskTextFn: mt,
            maskInputFn: Tt,
            maskAllElementAttributes: rt,
            maskAttributeFn: ft,
            slimDOMOptions: Kt,
            dataURLOptions: it,
            inlineImages: qt,
            recordCanvas: ot,
            canvasMaskingConfigured: It,
            preserveWhiteSpace: ut,
            onSerialize: Qt,
            onIframeLoad: Yt,
            iframeLoadTimeout: Bt,
            onIframeListenerRegistered: Dt,
            onStylesheetLoad: Mt,
            stylesheetLoadTimeout: Ct,
            keepIframeSrcFn: lt,
            depth: st + 1,
            maxDepth: dt
          };
          if (vt.type === Ot.Element && "textarea" === vt.tagName && void 0 !== vt.attributes.value);
          else
            for (const ht of Array.from(jt.childNodes(tt))) {
              const tt = Rh(ht, pt);
              tt && vt.childNodes.push(tt)
            }
          let Xt = null;
          if (bp(tt) && (Xt = jt.shadowRoot(tt)))
            for (const tt of Array.from(jt.childNodes(Xt))) {
              const ht = Rh(tt, pt);
              ht && (Gp(Xt) && (ht.isShadow = !0), vt.childNodes.push(ht))
            }
        }
        const wt = jt.parentNode(tt);
        if (wt && Up(wt) && Gp(wt) && (vt.isShadow = !0), vt.type === Ot.Element && "iframe" === vt.tagName) {
          const pt = function(tt, pt, ht) {
            const Lt = () => {},
              Rt = tt.contentWindow;
            if (!Rt) return Lt;
            let At;
            try {
              At = Rt.document.readyState
            } catch (tt) {
              return Lt
            }
            const bt = () => pt();
            if ("complete" !== At) {
              let Lt = !1,
                Rt = null;
              const At = () => {
                  Lt || (Lt = !0, null !== Rt && (clearTimeout(Rt), Rt = null), Sp(tt, "load", Ut), tt.addEventListener("load", bt), pt())
                },
                Ut = () => At();
              return Rt = setTimeout(At, ht), tt.addEventListener("load", Ut), () => {
                null !== Rt && (clearTimeout(Rt), Rt = null), Lt ? Sp(tt, "load", bt) : (Lt = !0, Sp(tt, "load", Ut))
              }
            }
            const Ut = "about:blank";
            let Gt;
            try {
              Gt = Rt.location.href
            } catch (tt) {
              return Lt
            }
            if (Gt !== Ut || tt.src === Ut || "" === tt.src) {
              const ht = setTimeout(pt, 0);
              return tt.addEventListener("load", bt), () => {
                clearTimeout(ht), Sp(tt, "load", bt)
              }
            }
            return tt.addEventListener("load", bt), () => {
              Sp(tt, "load", bt)
            }
          }(tt, (() => {
            const pt = tt.contentDocument;
            if (pt && Yt) {
              const ht = Rh(pt, {
                doc: pt,
                mirror: Lt,
                blockClass: Rt,
                blockSelector: At,
                needsMask: Wt,
                maskTextClass: bt,
                maskTextSelector: Ut,
                skipChild: !1,
                inlineStylesheet: et,
                maskInputOptions: kt,
                maskTextFn: mt,
                maskInputFn: Tt,
                maskAllElementAttributes: rt,
                maskAttributeFn: ft,
                slimDOMOptions: Kt,
                dataURLOptions: it,
                inlineImages: qt,
                recordCanvas: ot,
                canvasMaskingConfigured: It,
                preserveWhiteSpace: ut,
                onSerialize: Qt,
                onIframeLoad: Yt,
                iframeLoadTimeout: Bt,
                onIframeListenerRegistered: Dt,
                onStylesheetLoad: Mt,
                stylesheetLoadTimeout: Ct,
                keepIframeSrcFn: lt,
                depth: st + 1,
                maxDepth: dt
              });
              ht && Yt(tt, ht)
            }
          }), Bt);
          null == Dt || Dt(tt, pt)
        }
        return vt.type === Ot.Element && "link" === vt.tagName && zp(vt.attributes.rel) && function(pt, Gt, Ot) {
          if (Jp.has(pt)) return;
          let Dt;
          try {
            Dt = pt.sheet
          } catch (tt) {
            return
          }
          if (Dt) return;
          const jt = new AbortController;
          let Xt = !1;
          const Pt = () => {
              if (!Xt) {
                Xt = !0;
                try {
                  (() => {
                    if (Mt) {
                      const pt = Rh(tt, {
                        doc: ht,
                        mirror: Lt,
                        blockClass: Rt,
                        blockSelector: At,
                        needsMask: Wt,
                        maskTextClass: bt,
                        maskTextSelector: Ut,
                        skipChild: !1,
                        inlineStylesheet: et,
                        maskInputOptions: kt,
                        maskTextFn: mt,
                        maskInputFn: Tt,
                        maskAllElementAttributes: rt,
                        maskAttributeFn: ft,
                        slimDOMOptions: Kt,
                        dataURLOptions: it,
                        inlineImages: qt,
                        recordCanvas: ot,
                        canvasMaskingConfigured: It,
                        preserveWhiteSpace: ut,
                        onSerialize: Qt,
                        onIframeLoad: Yt,
                        iframeLoadTimeout: Bt,
                        onStylesheetLoad: Mt,
                        stylesheetLoadTimeout: Ct,
                        keepIframeSrcFn: lt,
                        depth: st,
                        maxDepth: dt
                      });
                      pt && Mt(tt, pt)
                    }
                  })()
                } finally {
                  Jp.delete(pt), jt.abort()
                }
              }
            },
            gt = setTimeout(Pt, Ot);
          jt.signal.addEventListener("abort", (() => clearTimeout(gt)), {
            once: !0
          }), pt.addEventListener("load", Pt, {
            signal: jt.signal,
            once: !0
          }), Jp.set(pt, jt)
        }(tt, 0, Ct), vt
      }

      function Ah(tt) {
        return !0 === tt || "all" === tt ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === tt,
          headMetaDescKeywords: "all" === tt,
          headTitleMutations: "all" === tt
        } : !1 === tt ? {} : tt
      }
      var bh = class tt {
        constructor() {
          Ap(this, "parentElement", null), Ap(this, "parentNode", null), Ap(this, "ownerDocument", void 0), Ap(this, "firstChild", null), Ap(this, "lastChild", null), Ap(this, "previousSibling", null), Ap(this, "nextSibling", null), Ap(this, "ELEMENT_NODE", 1), Ap(this, "TEXT_NODE", 3), Ap(this, "nodeType", void 0), Ap(this, "nodeName", void 0), Ap(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const tt = [];
          let pt = this.firstChild;
          for (; pt;) tt.push(pt), pt = pt.nextSibling;
          return tt
        }
        contains(pt) {
          if (!(pt instanceof tt)) return !1;
          if (pt.ownerDocument !== this.ownerDocument) return !1;
          if (pt === this) return !0;
          for (; pt.parentNode;) {
            if (pt.parentNode === this) return !0;
            pt = pt.parentNode
          }
          return !1
        }
        appendChild(tt) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(tt, pt) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(tt) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Uh(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Lt = {
          capture: !0,
          passive: !0
        };
        return ht.addEventListener(tt, pt, Lt), () => Gh(ht, tt, pt, Lt)
      }

      function Gh(tt, pt, ht, Lt) {
        eh((() => {
          const Rt = tt.removeEventListener;
          "function" == typeof Rt && (void 0 !== Lt ? Rt.call(tt, pt, ht, Lt) : Rt.call(tt, pt, ht))
        }))
      }

      function eh(tt) {
        try {
          tt()
        } catch (tt) {
          if (!(tt instanceof DOMException && "SecurityError" === tt.name)) throw tt
        }
      }

      function kh(tt) {
        tt.forEach((tt => {
          if ("function" == typeof tt) try {
            tt()
          } catch (tt) {}
        }))
      }
      var mh = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Th = {
          map: {},
          getId: () => (console.warn(mh), -1),
          Bbt: () => (console.warn(mh), null),
          removeNodeFromMap() {
            console.warn(mh)
          },
          has: () => (console.warn(mh), !1),
          reset() {
            console.warn(mh)
          }
        };

      function Oh(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Lt = null,
          Rt = 0;
        return function() {
          for (var At = arguments.length, bt = new Array(At), Ut = 0; Ut < At; Ut++) bt[Ut] = arguments[Ut];
          const Gt = Date.now();
          Rt || !1 !== ht.leading || (Rt = Gt);
          const et = pt - (Gt - Rt),
            kt = this;
          0 >= et || et > pt ? (Lt && (clearTimeout(Lt), Lt = null), Rt = Gt, tt.apply(kt, bt)) : Lt || !1 === ht.trailing || (Lt = setTimeout((() => {
            Rt = !1 === ht.leading ? 0 : Date.now(), Lt = null, tt.apply(kt, bt)
          }), et))
        }
      }

      function rh(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const At = Rt.Object.getOwnPropertyDescriptor(tt, pt),
          bt = () => rh(tt, pt, At || {}, !0);
        if (Lt) return Rt.Object.defineProperty(tt, pt, ht), bt;
        const Ut = function(tt) {
          let pt = "function" == typeof tt.setTimeout ? tt.setTimeout : void 0;
          try {
            var ht, Lt;
            const Rt = null === (ht = tt.Zone) || void 0 === ht || null === (Lt = ht.__symbol__) || void 0 === Lt ? void 0 : Lt.call(ht, "setTimeout"),
              At = Rt ? tt[Rt] : void 0;
            "function" == typeof At && (pt = At)
          } catch (tt) {}
          if (!pt) return () => {};
          const Rt = pt;
          return pt => {
            try {
              Rt.call(tt, pt, 0)
            } catch (tt) {}
          }
        }(Rt);
        return Rt.Object.defineProperty(tt, pt, {
          set(tt) {
            if (Ut((() => {
                try {
                  ht.set.call(this, tt)
                } catch (tt) {}
              })), At && At.set) {
              if (At.get) try {
                At.get.call(this)
              } catch (tt) {
                return
              }
              At.set.call(this, tt)
            }
          }
        }), bt
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Th = new Proxy(Th, {
        get: (tt, pt, ht) => ("map" === pt && console.warn(mh), Reflect.get(tt, pt, ht))
      }));
      var fh = Date.now;

      function Kh(tt) {
        var pt, ht, Lt, Rt;
        const At = tt.document;
        return {
          left: At.scrollingElement ? At.scrollingElement.scrollLeft : void 0 !== tt.pageXOffset ? tt.pageXOffset : At.documentElement.scrollLeft || (null == At ? void 0 : At.body) && (null === (pt = jt.parentElement(At.body)) || void 0 === pt ? void 0 : pt.scrollLeft) || (null == At || null === (ht = At.body) || void 0 === ht ? void 0 : ht.scrollLeft) || 0,
          top: At.scrollingElement ? At.scrollingElement.scrollTop : void 0 !== tt.pageYOffset ? tt.pageYOffset : (null == At ? void 0 : At.documentElement.scrollTop) || (null == At ? void 0 : At.body) && (null === (Lt = jt.parentElement(At.body)) || void 0 === Lt ? void 0 : Lt.scrollTop) || (null == At || null === (Rt = At.body) || void 0 === Rt ? void 0 : Rt.scrollTop) || 0
        }
      }

      function ih() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function qh() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function oh(tt) {
        return tt ? tt.nodeType === tt.ELEMENT_NODE ? tt : jt.parentElement(tt) : null
      }

      function Ih(tt, pt, ht, Lt) {
        if (!tt) return !1;
        const Rt = oh(tt);
        if (!Rt) return !1;
        try {
          if ("string" == typeof pt) {
            if (Rt.classList.contains(pt)) return !0;
            if (Lt && null !== Rt.closest("." + pt)) return !0
          } else if (ap(Rt, pt, Lt)) return !0
        } catch (tt) {}
        if (ht) {
          if (Rt.matches(ht)) return !0;
          if (Lt && null !== Rt.closest(ht)) return !0
        }
        return !1
      }

      function Qh(tt, pt, ht) {
        return !("TITLE" !== tt.tagName || !ht.headTitleMutations) || -2 === pt.getId(tt)
      }

      function Yh(tt, pt) {
        if (Up(tt)) return !1;
        const ht = pt.getId(tt);
        if (!pt.has(ht)) return !0;
        const Lt = jt.parentNode(tt);
        return (!Lt || Lt.nodeType !== tt.DOCUMENT_NODE) && (!Lt || Yh(Lt, pt))
      }

      function Bh(tt) {
        return Boolean(tt.changedTouches)
      }

      function Dh(tt, pt) {
        return Boolean("IFRAME" === tt.nodeName && pt.getMeta(tt))
      }

      function Mh(tt, pt) {
        return Boolean("LINK" === tt.nodeName && tt.nodeType === tt.ELEMENT_NODE && tt.getAttribute && "stylesheet" === tt.getAttribute("rel") && pt.getMeta(tt))
      }

      function Ch(tt) {
        return !!tt && (tt instanceof bh && "shadowRoot" in tt ? Boolean(tt.shadowRoot) : Boolean(jt.shadowRoot(tt)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (fh = () => (new Date).getTime());
      var jh = class {
        constructor() {
          Ap(this, "id", 1), Ap(this, "styleIDMap", new WeakMap), Ap(this, "idStyleMap", new Map)
        }
        getId(tt) {
          var pt;
          return null !== (pt = this.styleIDMap.get(tt)) && void 0 !== pt ? pt : -1
        }
        has(tt) {
          return this.styleIDMap.has(tt)
        }
        add(tt, pt) {
          if (this.has(tt)) return this.getId(tt);
          let ht;
          return ht = void 0 === pt ? this.id++ : pt, this.styleIDMap.set(tt, ht), this.idStyleMap.set(ht, tt), ht
        }
        getStyle(tt) {
          return this.idStyleMap.get(tt) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function lh(tt) {
        var pt;
        let ht = null;
        return "getRootNode" in tt && (null === (pt = jt.getRootNode(tt)) || void 0 === pt ? void 0 : pt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && jt.host(jt.getRootNode(tt)) && (ht = jt.host(jt.getRootNode(tt))), ht
      }

      function Xh(tt) {
        const pt = tt.ownerDocument;
        if (!pt) return !1;
        if (jt.contains(pt, tt)) return !0;
        const ht = jt.isConnected(tt);
        return "boolean" == typeof ht ? ht : function(tt) {
          const pt = tt.ownerDocument;
          if (!pt) return !1;
          const ht = function(tt) {
            let pt, ht = tt;
            for (; pt = lh(ht);) ht = pt;
            return ht
          }(tt);
          return jt.contains(pt, ht)
        }(tt)
      }

      function sh(tt) {
        return "__ln" in tt
      }
      var dh, Wh = class {
          constructor() {
            Ap(this, "length", 0), Ap(this, "head", null), Ap(this, "tail", null)
          }
          get(tt) {
            if (tt >= this.length) throw new Error("Position outside of list range");
            let pt = this.head;
            for (let ht = 0; tt > ht; ht++) pt = (null == pt ? void 0 : pt.next) || null;
            return pt
          }
          addNode(tt) {
            const pt = {
              value: tt,
              previous: null,
              next: null
            };
            if (tt.__ln = pt, tt.previousSibling && sh(tt.previousSibling)) {
              const ht = tt.previousSibling.__ln.next;
              pt.next = ht, pt.previous = tt.previousSibling.__ln, tt.previousSibling.__ln.next = pt, ht && (ht.previous = pt)
            } else if (tt.nextSibling && sh(tt.nextSibling) && tt.nextSibling.__ln.previous) {
              const ht = tt.nextSibling.__ln.previous;
              pt.previous = ht, pt.next = tt.nextSibling.__ln, tt.nextSibling.__ln.previous = pt, ht && (ht.next = pt)
            } else this.head && (this.head.previous = pt), pt.next = this.head, this.head = pt;
            null === pt.next && (this.tail = pt), this.length++
          }
          removeNode(tt) {
            const pt = tt.__ln;
            this.head && (pt.previous ? (pt.previous.next = pt.next, pt.next ? pt.next.previous = pt.previous : this.tail = pt.previous) : (this.head = pt.next, this.head ? this.head.previous = null : this.tail = null), tt.__ln && delete tt.__ln, this.length--)
          }
        },
        uh = (tt, pt) => `${tt}@${pt}`,
        Ph = class {
          constructor() {
            Ap(this, "frozen", !1), Ap(this, "locked", !1), Ap(this, "texts", []), Ap(this, "attributes", []), Ap(this, "attributeMap", new WeakMap), Ap(this, "generatedAttributes", new WeakMap), Ap(this, "removes", []), Ap(this, "mapRemoves", new Set), Ap(this, "movedMap", {}), Ap(this, "addedSet", new Set), Ap(this, "movedSet", new Set), Ap(this, "droppedSet", new Set), Ap(this, "removesSubTreeCache", new Set), Ap(this, "mutationCb", void 0), Ap(this, "blockClass", void 0), Ap(this, "blockSelector", void 0), Ap(this, "maskTextClass", void 0), Ap(this, "maskTextSelector", void 0), Ap(this, "inlineStylesheet", void 0), Ap(this, "maskInputOptions", void 0), Ap(this, "maskTextFn", void 0), Ap(this, "maskInputFn", void 0), Ap(this, "maskAllElementAttributes", void 0), Ap(this, "maskAttributeFn", void 0), Ap(this, "keepIframeSrcFn", void 0), Ap(this, "recordCanvas", void 0), Ap(this, "canvasMaskingConfigured", void 0), Ap(this, "inlineImages", void 0), Ap(this, "slimDOMOptions", void 0), Ap(this, "dataURLOptions", void 0), Ap(this, "doc", void 0), Ap(this, "mirror", void 0), Ap(this, "iframeManager", void 0), Ap(this, "stylesheetManager", void 0), Ap(this, "shadowDomManager", void 0), Ap(this, "canvasManager", void 0), Ap(this, "processedNodeManager", void 0), Ap(this, "unattachedDoc", void 0), Ap(this, "canvasManagerReleased", !1), Ap(this, "processMutations", (tt => {
              tt.forEach(this.processMutation), this.emit()
            })), Ap(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const tt = lt(),
                pt = Wt();
              try {
                this.processBufferedMutations()
              } finally {
                ht = lt() - tt, Lt = pt, Pt > 0 || ut(ht, null != Lt ? Lt : Xt) || ht > xt.slowestBatchMs && (xt.slowestBatchMs = ht)
              }
              var ht, Lt
            })), Ap(this, "processBufferedMutations", (() => {
              const tt = [],
                pt = new Set,
                ht = new Wh,
                Lt = tt => {
                  let pt = tt,
                    ht = -2;
                  for (; - 2 === ht;) pt = pt && pt.nextSibling, ht = pt && this.mirror.getId(pt);
                  return ht
                };
              let Rt;
              const At = At => {
                var bt;
                const Ut = jt.parentNode(At);
                if (!Ut || !Xh(At) || "TEXTAREA" === Ut.tagName) return;
                if (this.isBlockedAtEmission(Ut)) return;
                const Gt = Up(Ut) ? this.mirror.getId(lh(At)) : this.mirror.getId(Ut),
                  et = Lt(At);
                if (-1 === Gt || -1 === et) return ht.addNode(At);
                null !== (bt = Rt) && void 0 !== bt || (Rt = {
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
                  onSerialize: tt => {
                    Dh(tt, this.mirror) && this.iframeManager.addIframe(tt), Mh(tt, this.mirror) && this.stylesheetManager.trackLinkElement(tt), Ch(tt) && !Ih(tt, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(jt.shadowRoot(tt), this.doc)
                  },
                  onIframeLoad: (tt, pt) => {
                    this.iframeManager.attachIframe(tt, pt), this.shadowDomManager.observeAttachShadow(tt)
                  },
                  onIframeListenerRegistered: (tt, pt) => {
                    this.iframeManager.registerLoadListenerDisposer(tt, pt)
                  },
                  onStylesheetLoad: (tt, pt) => {
                    this.stylesheetManager.attachLinkElement(tt, pt)
                  }
                });
                const kt = Rh(At, Rt);
                kt && (tt.push({
                  parentId: Gt,
                  nextId: et,
                  node: kt
                }), pt.add(kt.id))
              };
              for (const Gt of this.mapRemoves) this.mapRemoves.delete(Gt), this.mirror.removeNodeFromMap(Gt);
              for (const Gt of this.movedSet) Fh(this.removesSubTreeCache, Gt) && !this.movedSet.has(jt.parentNode(Gt)) || At(Gt);
              for (const Gt of this.addedSet) nh(this.droppedSet, Gt) || Fh(this.removesSubTreeCache, Gt) ? nh(this.movedSet, Gt) ? At(Gt) : this.droppedSet.add(Gt) : At(Gt);
              let bt = null;
              for (; ht.length;) {
                let tt = null;
                if (bt) {
                  const pt = this.mirror.getId(jt.parentNode(bt.value)),
                    ht = Lt(bt.value); - 1 !== pt && -1 !== ht && (tt = bt)
                }
                if (!tt) {
                  let pt = ht.tail;
                  for (; pt;) {
                    const ht = pt;
                    if (pt = pt.previous, ht) {
                      const pt = this.mirror.getId(jt.parentNode(ht.value));
                      if (-1 === Lt(ht.value)) continue;
                      if (-1 !== pt) {
                        tt = ht;
                        break
                      } {
                        const pt = jt.parentNode(ht.value);
                        if (pt && pt.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Lt = jt.host(pt);
                          if (-1 !== this.mirror.getId(Lt)) {
                            tt = ht;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!tt) {
                  for (; ht.head;) ht.removeNode(ht.head.value);
                  break
                }
                bt = tt.previous, ht.removeNode(tt.value), At(tt.value)
              }
              const Ut = {
                texts: this.texts.filter((tt => !this.isBlockedAtEmission(tt.node))).map((tt => {
                  const pt = tt.node,
                    ht = jt.parentNode(pt);
                  return ht && "TEXTAREA" === ht.tagName && this.genTextAreaValueMutation(ht), {
                    id: this.mirror.getId(pt),
                    value: tt.value
                  }
                })).filter((tt => !pt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
                attributes: this.attributes.filter((tt => !this.isBlockedAtEmission(tt.node))).map((tt => {
                  const {
                    attributes: pt
                  } = tt;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof pt.style) {
                    const ht = JSON.stringify(tt.styleDiff),
                      Lt = JSON.stringify(tt._unchangedStyles);
                    pt.style.length > ht.length && (ht + Lt).split("var(").length === pt.style.split("var(").length && (pt.style = tt.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Lt, Rt] of Object.entries(pt))
                      if ("string" == typeof Rt || null === Rt) {
                        var ht;
                        pt[Lt] = Bp({
                          element: tt.node,
                          name: Lt,
                          value: Rt,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (ht = this.generatedAttributes.get(tt.node)) || void 0 === ht ? void 0 : ht.has(Lt)
                        })
                      } return {
                    id: this.mirror.getId(tt.node),
                    attributes: pt
                  }
                })).filter((tt => !pt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
                removes: this.removes,
                adds: tt
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Ut.texts.length || Ut.attributes.length || Ut.removes.length || Ut.adds.length) && this.mutationCb(Ut)
            })), Ap(this, "bufferBelongsToIframe", (tt => this.doc === tt.contentDocument)), Ap(this, "genTextAreaValueMutation", (tt => {
              let pt = this.attributeMap.get(tt);
              pt || (pt = {
                node: tt,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(pt), this.attributeMap.set(tt, pt));
              const ht = Array.from(jt.childNodes(tt), (tt => jt.textContent(tt) || "")).join("");
              pt.attributes.value = Ip({
                element: tt,
                maskInputOptions: this.maskInputOptions,
                tagName: tt.tagName,
                type: Mp(tt),
                value: ht,
                maskInputFn: this.maskInputFn
              })
            })), Ap(this, "processMutation", (tt => {
              if (!Qh(tt.target, this.mirror, this.slimDOMOptions)) switch (tt.type) {
                case "characterData": {
                  const pt = jt.textContent(tt.target);
                  Ih(tt.target, this.blockClass, this.blockSelector, !1) || pt === tt.oldValue || this.texts.push({
                    value: Ep(tt.target, this.maskTextClass, this.maskTextSelector, !0) && pt ? this.maskTextFn ? this.maskTextFn(pt, oh(tt.target)) : pt.replace(/[\S]/g, "*") : pt,
                    node: tt.target
                  });
                  break
                }
                case "attributes": {
                  var pt;
                  const Lt = tt.target,
                    Rt = Qp(Lt.tagName),
                    At = tt.attributeName,
                    bt = null !== (pt = tt.attributeNamespace) && void 0 !== pt ? pt : null;
                  let Ut = function(tt, pt, ht) {
                      if (!ht) return pt;
                      const Lt = tt.getAttributeNodeNS(ht, pt);
                      if (Lt) return Lt.name;
                      if ("http://www.w3.org/1999/xlink" === ht) return `xlink:${pt}`;
                      if ("http://www.w3.org/XML/1998/namespace" === ht) return `xml:${pt}`;
                      if ("http://www.w3.org/2000/xmlns/" === ht) return "xmlns" === pt ? pt : `xmlns:${pt}`;
                      const Rt = tt.lookupPrefix(ht);
                      return Rt ? `${Rt}:${pt}` : pt
                    }(Lt, At, bt),
                    Gt = bt ? Lt.getAttributeNS(bt, At) : tt.target.getAttribute(At);
                  if ("value" === Ut) {
                    const tt = Lt,
                      pt = Mp(tt);
                    Gt = Ip({
                      element: tt,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Lt.tagName,
                      type: pt,
                      value: Gt,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Ih(tt.target, this.blockClass, this.blockSelector, !1) || Gt === tt.oldValue) return;
                  let et = this.attributeMap.get(tt.target);
                  const kt = "iframe" === Rt && "src" === Ut;
                  if (kt && !this.keepIframeSrcFn(Gt) && Lt.contentDocument) return;
                  if ("type" === Ut && "input" === Rt && "password" === (tt.oldValue || "").toLowerCase() && Lt.setAttribute("data-rr-is-password", "true"), !cp(Rt, Ut)) {
                    var ht;
                    et || (et = {
                      node: tt.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(et), this.attributeMap.set(tt.target, et));
                    const pt = Vp(this.doc, Rt, Qp(Ut), Gt, Lt, this.dataURLOptions);
                    if (kt && !this.keepIframeSrcFn(Gt) && (Ut = "rr_src"), et.attributes[Ut] = pt, null === (ht = this.generatedAttributes.get(tt.target)) || void 0 === ht || ht.delete(Ut), "style" === Ut) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (tt) {
                        this.unattachedDoc = this.doc
                      }
                      const pt = this.unattachedDoc.createElement("span"),
                        ht = Lt.style;
                      tt.oldValue && (pt.style.cssText = tt.oldValue);
                      for (const tt of Array.from(ht)) {
                        const Lt = ht.getPropertyValue(tt),
                          Rt = ht.getPropertyPriority(tt);
                        Lt !== pt.style.getPropertyValue(tt) || Rt !== pt.style.getPropertyPriority(tt) ? et.styleDiff[tt] = "" === Rt ? Lt : [Lt, Rt] : et._unchangedStyles[tt] = [Lt, Rt]
                      }
                      for (const tt of Array.from(pt.style)) "" === ht.getPropertyValue(tt) && (et.styleDiff[tt] = !1)
                    } else if ("open" === Ut && "dialog" === Rt) {
                      et.attributes.rr_open_mode = Lt.matches("dialog:modal") ? "modal" : "non-modal";
                      let pt = this.generatedAttributes.get(tt.target);
                      pt || (pt = new Set, this.generatedAttributes.set(tt.target, pt)), pt.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Ih(tt.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === tt.target.tagName) return void this.genTextAreaValueMutation(tt.target);
                  tt.addedNodes.forEach((pt => this.genAdds(pt, tt.target))), tt.removedNodes.forEach((pt => {
                    const ht = this.mirror.getId(pt),
                      Lt = Up(tt.target) ? this.mirror.getId(jt.host(tt.target)) : this.mirror.getId(tt.target);
                    Ih(tt.target, this.blockClass, this.blockSelector, !1) || Qh(pt, this.mirror, this.slimDOMOptions) || ! function(tt, pt) {
                      return -1 !== pt.getId(tt)
                    }(pt, this.mirror) || (this.addedSet.has(pt) ? (gh(this.addedSet, pt), this.droppedSet.add(pt)) : this.addedSet.has(tt.target) && -1 === ht || Yh(tt.target, this.mirror) || (this.movedSet.has(pt) && this.movedMap[uh(ht, Lt)] ? gh(this.movedSet, pt) : (this.removes.push({
                      parentId: Lt,
                      id: ht,
                      isShadow: !(!Up(tt.target) || !Gp(tt.target)) || void 0
                    }), function(tt, pt) {
                      const ht = [tt];
                      for (; ht.length;) {
                        const tt = ht.pop();
                        pt.has(tt) || (pt.add(tt), jt.childNodes(tt).forEach((tt => ht.push(tt))))
                      }
                    }(pt, this.removesSubTreeCache))), this.mapRemoves.add(pt))
                  }))
              }
            })), Ap(this, "genAdds", ((tt, pt) => {
              if (!this.processedNodeManager.inOtherBuffer(tt, this)) {
                if (this.addedSet.has(tt)) return this.addedSet.delete(tt), void this.addedSet.add(tt);
                if (!this.movedSet.has(tt)) {
                  if (this.mirror.hasNode(tt)) {
                    if (Qh(tt, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(tt);
                    let ht = null;
                    pt && this.mirror.hasNode(pt) && (ht = this.mirror.getId(pt)), ht && -1 !== ht && (this.movedMap[uh(this.mirror.getId(tt), ht)] = !0)
                  } else this.addedSet.add(tt), this.droppedSet.delete(tt);
                  if (!Ih(tt, this.blockClass, this.blockSelector, !1)) {
                    if (tt.nodeType === tt.TEXT_NODE) return;
                    const pt = jt.childNodes(tt);
                    for (let tt = 0, ht = pt.length; ht > tt; tt++) {
                      const ht = pt[tt];
                      ht && this.genAdds(ht)
                    }
                    if (Ch(tt)) {
                      const pt = jt.childNodes(jt.shadowRoot(tt));
                      for (let ht = 0, Lt = pt.length; Lt > ht; ht++) {
                        const Lt = pt[ht];
                        Lt && (this.processedNodeManager.add(Lt, this), this.genAdds(Lt, tt))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(tt) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((pt => {
              this[pt] = tt[pt]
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
            for (const tt of this.mapRemoves) this.mapRemoves.delete(tt), this.mirror.removeNodeFromMap(tt)
          }
          isBlockedAtEmission(tt) {
            const pt = this.blockClass,
              ht = pt && "string" != typeof pt && (pt.global || pt.sticky) ? new RegExp(pt) : null;
            for (; tt;) {
              if (ht && (ht.lastIndex = 0), Ih(tt, ht || pt, this.blockSelector, !0)) return !0;
              const Lt = "getRootNode" in tt ? jt.getRootNode(tt) : null;
              tt = (null == Lt ? void 0 : Lt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? jt.host(Lt) : null
            }
            return !1
          }
        };

      function gh(tt, pt) {
        const ht = [pt];
        for (; ht.length;) {
          const pt = ht.pop();
          if (tt.delete(pt), pt.nodeType === pt.TEXT_NODE) continue;
          const Lt = jt.childNodes(pt);
          for (let tt = 0, Rt = Lt.length; Rt > tt; tt++) {
            const pt = Lt[tt];
            pt && ht.push(pt)
          }
        }
      }

      function Fh(tt, pt, ht) {
        return 0 !== tt.size && function(tt, pt) {
          const ht = jt.parentNode(pt);
          return !!ht && tt.has(ht)
        }(tt, pt)
      }

      function nh(tt, pt) {
        if (0 === tt.size) return !1;
        let ht = jt.parentNode(pt);
        for (; ht;) {
          if (tt.has(ht)) return !0;
          ht = jt.parentNode(ht)
        }
        return !1
      }
      var vh = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return dh ? function() {
            try {
              return tt(...arguments)
            } catch (tt) {
              if (dh && !0 === dh(tt, pt)) return;
              throw tt
            }
          } : tt
        },
        Zh = [];

      function yh(tt) {
        try {
          if ("composedPath" in tt) {
            const pt = tt.composedPath();
            if (pt.length) return pt[0]
          } else if ("path" in tt && tt.path.length) return tt.path[0]
        } catch (tt) {}
        return tt && tt.target
      }

      function Nh(tt, pt) {
        const ht = new Ph;
        let Lt;
        ht.init(tt);
        try {
          Lt = new(Mt())(vh(ht.processMutations.bind(ht)));
          const Rt = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return tt.attributeFilter && tt.attributeFilter.length > 0 && (Rt.attributeFilter = tt.attributeFilter), Lt.observe(pt, Rt), Zh.push(ht), {
            observer: Lt,
            buffer: ht
          }
        } catch (tt) {
          try {
            null == Lt || Lt.disconnect(), ht.destroy(), ht.reset()
          } catch (tt) {}
          throw tt
        }
      }

      function wh(tt) {
        let {
          scrollCb: pt,
          doc: ht,
          mirror: Lt,
          blockClass: Rt,
          blockSelector: At,
          sampling: bt
        } = tt;
        const Ut = new Map,
          Gt = tt => {
            const bt = yh(tt);
            if (!bt || Ih(bt, Rt, At, !0)) return;
            const Gt = Lt.getId(bt);
            let et, kt;
            if (bt === ht && ht.defaultView) {
              const tt = Kh(ht.defaultView);
              et = tt.left, kt = tt.top
            } else et = bt.scrollLeft, kt = bt.scrollTop;
            const mt = `${et},${kt}`;
            Ut.get(Gt) !== mt && (Ut.set(Gt, mt), pt({
              id: Gt,
              x: et,
              y: kt
            }))
          },
          et = [Uh("scroll", vh(Oh(vh((tt => Gt(tt))), bt.scroll || 100)), ht)];
        return "onscrollend" in ht && et.push(Uh("scrollend", vh(Gt), ht)), () => et.forEach((tt => tt()))
      }

      function xh(tt, pt) {
        for (let ht = Zh.length - 1; ht >= 0; ht--) {
          const Lt = Zh[ht];
          if (!Lt) continue;
          let Rt = Lt.bufferBelongsToIframe(tt);
          !Rt && pt && pt.has(Lt.bufferDoc()) && (Rt = !0), Rt && (Lt.reset(), Zh.splice(ht, 1))
        }
      }
      var Hh = ["INPUT", "TEXTAREA", "SELECT"],
        Vh = new WeakMap;

      function ch(tt) {
        return function tt(pt, ht) {
          if (Jh("CSSGroupingRule") && pt.parentRule instanceof CSSGroupingRule || Jh("CSSMediaRule") && pt.parentRule instanceof CSSMediaRule || Jh("CSSSupportsRule") && pt.parentRule instanceof CSSSupportsRule || Jh("CSSConditionRule") && pt.parentRule instanceof CSSConditionRule) {
            const Lt = Array.from(pt.parentRule.cssRules).indexOf(pt);
            return ht.unshift(Lt), tt(pt.parentRule, ht)
          }
          if (pt.parentStyleSheet) {
            const tt = Array.from(pt.parentStyleSheet.cssRules).indexOf(pt);
            ht.unshift(tt)
          }
          return ht
        }(tt, [])
      }

      function zh(tt, pt, ht) {
        let Lt, Rt;
        return tt ? (tt.ownerNode ? Lt = pt.getId(tt.ownerNode) : Rt = ht.getId(tt), {
          styleId: Rt,
          id: Lt
        }) : {}
      }

      function ah(tt, pt) {
        let {
          mirror: ht,
          stylesheetManager: Lt
        } = tt;
        var Rt, At;
        let bt = null;
        bt = ht.getId("#document" === pt.nodeName ? pt : jt.host(pt));
        const Ut = "#document" === pt.nodeName ? null === (Rt = pt.defaultView) || void 0 === Rt ? void 0 : Rt.Document : null === (At = pt.ownerDocument) || void 0 === At || null === (At = At.defaultView) || void 0 === At ? void 0 : At.ShadowRoot,
          Gt = (null == Ut ? void 0 : Ut.prototype) ? Object.getOwnPropertyDescriptor(null == Ut ? void 0 : Ut.prototype, "adoptedStyleSheets") : void 0;
        return null !== bt && -1 !== bt && Ut && Gt ? (Object.defineProperty(pt, "adoptedStyleSheets", {
          configurable: Gt.configurable,
          enumerable: Gt.enumerable,
          get() {
            var tt;
            return null === (tt = Gt.get) || void 0 === tt ? void 0 : tt.call(this)
          },
          set(tt) {
            let pt;
            try {
              var ht;
              pt = null === (ht = Gt.set) || void 0 === ht ? void 0 : ht.call(this, tt)
            } catch (tt) {
              if (tt && "object" == typeof tt && "NotAllowedError" === tt.name) return;
              throw tt
            }
            if (null !== bt && -1 !== bt) try {
              Lt.adoptStyleSheets(tt, bt)
            } catch (tt) {}
            return pt
          }
        }), vh((() => {
          Object.defineProperty(pt, "adoptedStyleSheets", {
            configurable: Gt.configurable,
            enumerable: Gt.enumerable,
            get: Gt.get,
            set: Gt.set
          })
        }))) : () => {}
      }
      var Eh = new Set;

      function Sh(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ht = tt.doc.defaultView;
        if (!ht) return () => {};
        let Rt, At;
        ! function(tt, pt) {
          const {
            mutationCb: ht,
            mousemoveCb: Lt,
            mouseInteractionCb: Rt,
            scrollCb: At,
            viewportResizeCb: bt,
            inputCb: Ut,
            mediaInteractionCb: Gt,
            styleSheetRuleCb: et,
            styleDeclarationCb: kt,
            canvasMutationCb: mt,
            fontCb: Tt,
            selectionCb: Ot,
            customElementCb: rt
          } = tt;
          tt.mutationCb = function() {
            pt.mutation && pt.mutation(...arguments), ht(...arguments)
          }, tt.mousemoveCb = function() {
            pt.mousemove && pt.mousemove(...arguments), Lt(...arguments)
          }, tt.mouseInteractionCb = function() {
            pt.mouseInteraction && pt.mouseInteraction(...arguments), Rt(...arguments)
          }, tt.scrollCb = function() {
            pt.scroll && pt.scroll(...arguments), At(...arguments)
          }, tt.viewportResizeCb = function() {
            pt.viewportResize && pt.viewportResize(...arguments), bt(...arguments)
          }, tt.inputCb = function() {
            pt.input && pt.input(...arguments), Ut(...arguments)
          }, tt.mediaInteractionCb = function() {
            pt.mediaInteaction && pt.mediaInteaction(...arguments), Gt(...arguments)
          }, tt.styleSheetRuleCb = function() {
            pt.styleSheetRule && pt.styleSheetRule(...arguments), et(...arguments)
          }, tt.styleDeclarationCb = function() {
            pt.styleDeclaration && pt.styleDeclaration(...arguments), kt(...arguments)
          }, tt.canvasMutationCb = function() {
            pt.canvasMutation && pt.canvasMutation(...arguments), mt(...arguments)
          }, tt.fontCb = function() {
            pt.font && pt.font(...arguments), Tt(...arguments)
          }, tt.selectionCb = function() {
            pt.selection && pt.selection(...arguments), Ot(...arguments)
          }, tt.customElementCb = function() {
            pt.customElement && pt.customElement(...arguments), rt(...arguments)
          }
        }(tt, pt);
        const bt = [],
          Ut = vh((() => {
            try {
              if (At) try {
                At.destroy(), At.reset()
              } finally {
                const tt = Zh.indexOf(At); - 1 !== tt && Zh.splice(tt, 1)
              }
              tt.shadowDomManager.resetForDoc(tt.doc), null == Rt || Rt.disconnect()
            } finally {
              kh(bt)
            }
          })),
          mt = (tt, pt) => {
            const ht = vh((() => {
              try {
                return pt()
              } catch (pt) {
                throw Eh.add(tt), pt
              }
            }))();
            "function" == typeof ht && bt.push(ht)
          };
        try {
          if (tt.recordDOM && mt("mutation", (() => {
              const pt = Nh(tt, tt.doc);
              Rt = pt.observer, At = pt.buffer
            })), mt("move", (() => function(tt) {
              let {
                mousemoveCb: pt,
                sampling: ht,
                doc: Lt,
                mirror: Rt
              } = tt;
              if (!1 === ht.mousemove) return () => {};
              const At = "number" == typeof ht.mousemove ? ht.mousemove : 50,
                bt = "number" == typeof ht.mousemoveCallback ? ht.mousemoveCallback : 500;
              let Ut, et = [];
              const kt = Oh(vh((tt => {
                  const ht = Date.now() - Ut;
                  pt(et.map((tt => (tt.timeOffset -= ht, tt))), tt), et = [], Ut = null
                })), bt),
                mt = vh(Oh(vh((tt => {
                  const pt = yh(tt),
                    {
                      clientX: ht,
                      clientY: Lt
                    } = Bh(tt) ? tt.changedTouches[0] : tt;
                  Ut || (Ut = fh()), et.push({
                    x: ht,
                    y: Lt,
                    id: Rt.getId(pt),
                    timeOffset: fh() - Ut
                  }), kt("undefined" != typeof DragEvent && tt instanceof DragEvent ? Gt.Drag : tt instanceof MouseEvent ? Gt.MouseMove : Gt.TouchMove)
                })), At, {
                  trailing: !1
                })),
                Tt = [Uh("mousemove", mt, Lt), Uh("touchmove", mt, Lt), Uh("drag", mt, Lt)];
              return vh((() => {
                Tt.forEach((tt => tt()))
              }))
            }(tt))), mt("mouseInteraction", (() => function(tt) {
              let {
                mouseInteractionCb: pt,
                doc: ht,
                mirror: Rt,
                blockClass: At,
                blockSelector: bt,
                sampling: Ut
              } = tt;
              if (!1 === Ut.mouseInteraction) return () => {};
              const Gt = !0 === Ut.mouseInteraction || void 0 === Ut.mouseInteraction ? {} : Ut.mouseInteraction,
                mt = [];
              let Tt = null;
              return Object.keys(et).filter((tt => Number.isNaN(Number(tt)) && !tt.endsWith("_Departed") && !1 !== Gt[tt])).forEach((tt => {
                let Ut = Qp(tt);
                const Gt = (tt => ht => {
                  const Ut = yh(ht);
                  if (Ih(Ut, At, bt, !0)) return;
                  let Gt = null,
                    mt = tt;
                  if ("pointerType" in ht) {
                    switch (ht.pointerType) {
                      case "mouse":
                        Gt = kt.Mouse;
                        break;
                      case "touch":
                        Gt = kt.Touch;
                        break;
                      case "pen":
                        Gt = kt.Pen
                    }
                    Gt === kt.Touch && (et[tt] === et.MouseDown ? mt = "TouchStart" : et[tt] === et.MouseUp && (mt = "TouchEnd"))
                  } else Bh(ht) && (Gt = kt.Touch);
                  null !== Gt ? (Tt = Gt, (mt.startsWith("Touch") && Gt === kt.Touch || mt.startsWith("Mouse") && Gt === kt.Mouse) && (Gt = null)) : et[tt] === et.Click && (Gt = Tt, Tt = null);
                  const Ot = Bh(ht) ? ht.changedTouches[0] : ht;
                  if (!Ot) return;
                  const rt = Rt.getId(Ut),
                    {
                      clientX: ft,
                      clientY: Kt
                    } = Ot;
                  vh(pt)(Lt({
                    type: et[mt],
                    id: rt,
                    x: ft,
                    y: Kt
                  }, null !== Gt && {
                    pointerType: Gt
                  }))
                })(tt);
                if (window.PointerEvent) switch (et[tt]) {
                  case et.MouseDown:
                  case et.MouseUp:
                    Ut = Ut.replace("mouse", "pointer");
                    break;
                  case et.TouchStart:
                  case et.TouchEnd:
                    return
                }
                mt.push(Uh(Ut, Gt, ht))
              })), vh((() => {
                mt.forEach((tt => tt()))
              }))
            }(tt))), mt("scroll", (() => wh(tt))), mt("viewportResize", (() => function(tt, pt) {
              let {
                viewportResizeCb: ht
              } = tt, {
                win: Lt
              } = pt, Rt = -1, At = -1;
              return Uh("resize", vh(Oh(vh((() => {
                const tt = ih(),
                  pt = qh();
                Rt === tt && At === pt || (ht({
                  width: Number(pt),
                  height: Number(tt)
                }), Rt = tt, At = pt)
              })), 200)), Lt)
            }(tt, {
              win: ht
            }))), mt("input", (() => function(tt) {
              let {
                inputCb: pt,
                doc: ht,
                mirror: Rt,
                blockClass: At,
                blockSelector: bt,
                ignoreClass: Ut,
                ignoreSelector: Gt,
                maskInputOptions: et,
                maskInputFn: kt,
                sampling: mt,
                userTriggeredOnInput: Tt
              } = tt;

              function Ot(tt) {
                let pt = yh(tt);
                const Lt = tt.isTrusted,
                  Rt = ht.defaultView;
                if (pt && Rt && !(pt instanceof Rt.HTMLElement)) return;
                const mt = pt && pt.tagName;
                if (pt && "OPTION" === mt && (pt = jt.parentElement(pt)), !pt || !mt || 0 > Hh.indexOf(mt) || Ih(pt, At, bt, !0)) return;
                if (pt.classList.contains(Ut) || Gt && pt.matches(Gt)) return;
                let Ot = pt.value,
                  ft = !1;
                const Kt = Mp(pt) || "";
                "radio" === Kt || "checkbox" === Kt ? ft = pt.checked : (et[mt.toLowerCase()] || et[Kt]) && (Ot = Ip({
                  element: pt,
                  maskInputOptions: et,
                  tagName: mt,
                  type: Kt,
                  value: Ot,
                  maskInputFn: kt
                })), rt(pt, Tt ? {
                  text: Ot,
                  isChecked: ft,
                  userTriggered: Lt
                } : {
                  text: Ot,
                  isChecked: ft
                });
                const it = pt.name;
                "radio" === Kt && it && ft && ht.querySelectorAll(`input[type="radio"][name="${it}"]`).forEach((tt => {
                  if (tt !== pt) {
                    const pt = tt.value;
                    rt(tt, Tt ? {
                      text: pt,
                      isChecked: !ft,
                      userTriggered: !1
                    } : {
                      text: pt,
                      isChecked: !ft
                    })
                  }
                }))
              }

              function rt(tt, ht) {
                const At = Vh.get(tt);
                if (!At || At.text !== ht.text || At.isChecked !== ht.isChecked) {
                  Vh.set(tt, ht);
                  const At = Rt.getId(tt);
                  vh(pt)(Lt(Lt({}, ht), {}, {
                    id: At
                  }))
                }
              }
              const ft = ("last" === mt.input ? ["change"] : ["input", "change"]).map((tt => Uh(tt, vh(Ot), ht))),
                Kt = ht.defaultView;
              if (!Kt) return () => {
                ft.forEach((tt => tt()))
              };
              const it = Kt.Object.getOwnPropertyDescriptor(Kt.HTMLInputElement.prototype, "value");
              return it && it.set && ft.push(...[
                [Kt.HTMLInputElement.prototype, "value"],
                [Kt.HTMLInputElement.prototype, "checked"],
                [Kt.HTMLSelectElement.prototype, "value"],
                [Kt.HTMLTextAreaElement.prototype, "value"],
                [Kt.HTMLSelectElement.prototype, "selectedIndex"],
                [Kt.HTMLOptionElement.prototype, "selected"]
              ].map((tt => rh(tt[0], tt[1], {
                set() {
                  vh(Ot)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Kt)))), vh((() => {
                kh(ft)
              }))
            }(tt))), mt("mediaInteraction", (() => function(tt) {
              let {
                mediaInteractionCb: pt,
                blockClass: ht,
                blockSelector: Lt,
                mirror: Rt,
                sampling: At,
                doc: bt
              } = tt;
              const Ut = vh((tt => Oh(vh((At => {
                  const bt = yh(At);
                  if (!bt || Ih(bt, ht, Lt, !0)) return;
                  const {
                    currentTime: Ut,
                    volume: Gt,
                    muted: et,
                    playbackRate: kt,
                    loop: mt
                  } = bt;
                  pt({
                    type: tt,
                    id: Rt.getId(bt),
                    currentTime: Ut,
                    volume: Gt,
                    muted: et,
                    playbackRate: kt,
                    loop: mt
                  })
                })), At.media || 500))),
                Gt = [Uh("play", Ut(Tt.Play), bt), Uh("pause", Ut(Tt.Pause), bt), Uh("seeked", Ut(Tt.Seeked), bt), Uh("volumechange", Ut(Tt.VolumeChange), bt), Uh("ratechange", Ut(Tt.RateChange), bt)];
              return vh((() => {
                Gt.forEach((tt => tt()))
              }))
            }(tt))), tt.recordDOM) {
            const pt = function(tt) {
              const pt = new Map,
                ht = new Set;
              let Lt = !0;
              const Rt = tt => {
                  if (Lt) try {
                    tt()
                  } catch (tt) {}
                },
                At = tt => {
                  var ht;
                  const Lt = pt.get(tt);
                  if (Lt) {
                    for (; null === (ht = Lt[0]) || void 0 === ht ? void 0 : ht.ready;) {
                      const tt = Lt.shift();
                      (null == tt ? void 0 : tt.emit) && Rt(tt.emit)
                    }
                    0 === Lt.length && pt.delete(tt)
                  }
                };
              return {
                queueMutation(tt, ht) {
                  if (!tt) return void Rt(ht);
                  const Lt = pt.get(tt);
                  Lt ? (Lt.push({
                    emit: ht,
                    ready: !0
                  }), At(tt)) : Rt(ht)
                },
                queuePendingMutation(bt, Ut, Gt) {
                  if (!Lt) return () => {};
                  let et = pt.get(bt);
                  et || (et = [], pt.set(bt, et));
                  const kt = {
                    emit: Ut,
                    ready: !1
                  };
                  et.push(kt);
                  let mt, Tt = !1,
                    Ot = !1;
                  const rt = () => {
                    Tt || Ot || (Tt = !0, void 0 !== mt && ht.delete(mt), kt.ready = !0, kt.emit = void 0, At(bt))
                  };
                  try {
                    mt = tt.setTimeout(rt, 5e3), Tt || Ot ? tt.clearTimeout(mt) : ht.add(mt)
                  } catch (tt) {
                    rt()
                  }
                  return pt => {
                    !Ot && Lt && (Ot = !0, void 0 !== mt && (tt.clearTimeout(mt), ht.delete(mt)), Tt ? pt && Rt(Gt) : (kt.ready = !0, pt || (kt.emit = void 0), At(bt)))
                  }
                },
                reset() {
                  Lt = !1, ht.forEach((pt => tt.clearTimeout(pt))), ht.clear(), pt.clear()
                }
              }
            }(ht);
            bt.push(pt.reset), mt("styleSheet", (() => function(tt, pt) {
              let {
                styleSheetRuleCb: ht,
                mirror: Lt,
                stylesheetManager: Rt
              } = tt, {
                win: At,
                mutationQueue: bt
              } = pt;
              if (!At.CSSStyleSheet || !At.CSSStyleSheet.prototype) return () => {};
              const Ut = At.CSSStyleSheet.prototype.insertRule;
              At.CSSStyleSheet.prototype.insertRule = new Proxy(Ut, {
                apply: vh(((tt, pt, At) => {
                  const [Ut] = At, Gt = tt.apply(pt, At);
                  Rt.onCssomSheetMutation(pt);
                  const {
                    id: et,
                    styleId: kt
                  } = zh(pt, Lt, Rt.styleMirror);
                  return (et && -1 !== et || kt && -1 !== kt) && bt.queueMutation(pt, (() => ht({
                    id: et,
                    styleId: kt,
                    adds: [{
                      rule: Ut,
                      index: Gt
                    }]
                  }))), Gt
                }), "host")
              }), At.CSSStyleSheet.prototype.addRule = function(tt, pt) {
                let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return At.CSSStyleSheet.prototype.insertRule.apply(this, [`${tt} { ${pt} }`, ht])
              };
              const Gt = At.CSSStyleSheet.prototype.deleteRule;
              let et, kt;
              At.CSSStyleSheet.prototype.deleteRule = new Proxy(Gt, {
                apply: vh(((tt, pt, At) => {
                  const [Ut] = At, Gt = tt.apply(pt, At);
                  Rt.onCssomSheetMutation(pt);
                  const {
                    id: et,
                    styleId: kt
                  } = zh(pt, Lt, Rt.styleMirror);
                  return (et && -1 !== et || kt && -1 !== kt) && bt.queueMutation(pt, (() => ht({
                    id: et,
                    styleId: kt,
                    removes: [{
                      index: Ut
                    }]
                  }))), Gt
                }), "host")
              }), At.CSSStyleSheet.prototype.removeRule = function(tt) {
                return At.CSSStyleSheet.prototype.deleteRule.apply(this, [tt])
              }, At.CSSStyleSheet.prototype.replace && (et = At.CSSStyleSheet.prototype.replace, At.CSSStyleSheet.prototype.replace = new Proxy(et, {
                apply: vh(((tt, pt, At) => {
                  const [Ut] = At, Gt = tt.apply(pt, At);
                  try {
                    const tt = null == Gt ? void 0 : Gt.then;
                    if (pt.ownerNode || !Gt || "function" != typeof tt) return Gt;
                    Rt.onCssomSheetMutation(pt);
                    const {
                      id: At,
                      styleId: et
                    } = zh(pt, Lt, Rt.styleMirror);
                    if (!(At && -1 !== At || et && -1 !== et)) return Gt;
                    const kt = bt.queuePendingMutation(pt, (() => ht({
                      id: At,
                      styleId: et,
                      replace: Ut
                    })), (() => {
                      const tt = Tp(pt);
                      null !== tt && ht({
                        id: At,
                        styleId: et,
                        replace: tt
                      })
                    }));
                    try {
                      tt.call(Gt, (() => kt(!0)), (() => kt(!1)))
                    } catch (ht) {
                      kt(!1)
                    }
                  } catch (ht) {}
                  return Gt
                }), "host")
              })), At.CSSStyleSheet.prototype.replaceSync && (kt = At.CSSStyleSheet.prototype.replaceSync, At.CSSStyleSheet.prototype.replaceSync = new Proxy(kt, {
                apply: vh(((tt, pt, At) => {
                  const [Ut] = At, Gt = tt.apply(pt, At);
                  Rt.onCssomSheetMutation(pt);
                  const {
                    id: et,
                    styleId: kt
                  } = zh(pt, Lt, Rt.styleMirror);
                  return (et && -1 !== et || kt && -1 !== kt) && bt.queueMutation(pt, (() => ht({
                    id: et,
                    styleId: kt,
                    replaceSync: Ut
                  }))), Gt
                }), "host")
              }));
              const mt = {};
              tL("CSSGroupingRule") ? mt.CSSGroupingRule = At.CSSGroupingRule : (tL("CSSMediaRule") && (mt.CSSMediaRule = At.CSSMediaRule), tL("CSSConditionRule") && (mt.CSSConditionRule = At.CSSConditionRule), tL("CSSSupportsRule") && (mt.CSSSupportsRule = At.CSSSupportsRule));
              const Tt = {};
              return Object.entries(mt).forEach((tt => {
                let [pt, At] = tt;
                Tt[pt] = {
                  insertRule: At.prototype.insertRule,
                  deleteRule: At.prototype.deleteRule
                }, At.prototype.insertRule = new Proxy(Tt[pt].insertRule, {
                  apply: vh(((tt, pt, At) => {
                    const [Ut] = At, Gt = tt.apply(pt, At);
                    Rt.onCssomSheetMutation(pt.parentStyleSheet);
                    const {
                      id: et,
                      styleId: kt
                    } = zh(pt.parentStyleSheet, Lt, Rt.styleMirror);
                    if (pt.parentStyleSheet && (et && -1 !== et || kt && -1 !== kt)) {
                      const tt = [...ch(pt), Gt];
                      bt.queueMutation(pt.parentStyleSheet, (() => ht({
                        id: et,
                        styleId: kt,
                        adds: [{
                          rule: Ut,
                          index: tt
                        }]
                      })))
                    }
                    return Gt
                  }), "host")
                }), At.prototype.deleteRule = new Proxy(Tt[pt].deleteRule, {
                  apply: vh(((tt, pt, At) => {
                    const [Ut] = At, Gt = tt.apply(pt, At);
                    Rt.onCssomSheetMutation(pt.parentStyleSheet);
                    const {
                      id: et,
                      styleId: kt
                    } = zh(pt.parentStyleSheet, Lt, Rt.styleMirror);
                    if (pt.parentStyleSheet && (et && -1 !== et || kt && -1 !== kt)) {
                      const tt = [...ch(pt), Ut];
                      bt.queueMutation(pt.parentStyleSheet, (() => ht({
                        id: et,
                        styleId: kt,
                        removes: [{
                          index: tt
                        }]
                      })))
                    }
                    return Gt
                  }), "host")
                })
              })), vh((() => {
                At.CSSStyleSheet.prototype.insertRule = Ut, At.CSSStyleSheet.prototype.deleteRule = Gt, et && (At.CSSStyleSheet.prototype.replace = et), kt && (At.CSSStyleSheet.prototype.replaceSync = kt), Object.entries(mt).forEach((tt => {
                  let [pt, ht] = tt;
                  ht.prototype.insertRule = Tt[pt].insertRule, ht.prototype.deleteRule = Tt[pt].deleteRule
                }))
              }))
            }(tt, {
              win: ht,
              mutationQueue: pt
            }))), mt("adoptedStyleSheet", (() => ah(tt, tt.doc))), mt("styleDeclaration", (() => function(tt, pt) {
              let {
                styleDeclarationCb: ht,
                mirror: Lt,
                ignoreCSSAttributes: Rt,
                stylesheetManager: At
              } = tt, {
                win: bt,
                mutationQueue: Ut
              } = pt;
              const Gt = bt.CSSStyleDeclaration.prototype.setProperty;
              bt.CSSStyleDeclaration.prototype.setProperty = new Proxy(Gt, {
                apply: vh(((tt, pt, bt) => {
                  var Gt;
                  const [et, kt, mt] = bt, Tt = tt.apply(pt, bt);
                  if (Rt.has(et)) return Tt;
                  const Ot = null === (Gt = pt.parentRule) || void 0 === Gt ? void 0 : Gt.parentStyleSheet;
                  At.onCssomSheetMutation(Ot);
                  const {
                    id: rt,
                    styleId: ft
                  } = zh(Ot, Lt, At.styleMirror);
                  if (rt && -1 !== rt || ft && -1 !== ft) {
                    const tt = ch(pt.parentRule);
                    Ut.queueMutation(Ot, (() => ht({
                      id: rt,
                      styleId: ft,
                      set: {
                        property: et,
                        value: kt,
                        priority: mt
                      },
                      index: tt
                    })))
                  }
                  return Tt
                }), "host")
              });
              const et = bt.CSSStyleDeclaration.prototype.removeProperty;
              return bt.CSSStyleDeclaration.prototype.removeProperty = new Proxy(et, {
                apply: vh(((tt, pt, bt) => {
                  var Gt;
                  const [et] = bt, kt = tt.apply(pt, bt);
                  if (Rt.has(et)) return kt;
                  const mt = null === (Gt = pt.parentRule) || void 0 === Gt ? void 0 : Gt.parentStyleSheet;
                  At.onCssomSheetMutation(mt);
                  const {
                    id: Tt,
                    styleId: Ot
                  } = zh(mt, Lt, At.styleMirror);
                  if (Tt && -1 !== Tt || Ot && -1 !== Ot) {
                    const tt = ch(pt.parentRule);
                    Ut.queueMutation(mt, (() => ht({
                      id: Tt,
                      styleId: Ot,
                      remove: {
                        property: et
                      },
                      index: tt
                    })))
                  }
                  return kt
                }), "host")
              }), vh((() => {
                bt.CSSStyleDeclaration.prototype.setProperty = Gt, bt.CSSStyleDeclaration.prototype.removeProperty = et
              }))
            }(tt, {
              win: ht,
              mutationQueue: pt
            }))), tt.collectFonts && mt("font", (() => function(tt) {
              let {
                fontCb: pt,
                doc: ht
              } = tt;
              const Lt = ht.defaultView;
              if (!Lt) return () => {};
              const Rt = [],
                At = new WeakMap,
                bt = Lt.FontFace;
              Lt.FontFace = function(tt, pt, ht) {
                const Lt = new bt(tt, pt, ht);
                return At.set(Lt, {
                  family: tt,
                  buffer: "string" != typeof pt,
                  descriptors: ht,
                  fontSource: "string" == typeof pt ? pt : JSON.stringify(Array.from(new Uint8Array(pt)))
                }), Lt
              };
              const Ut = Ct(ht.fonts, "add", (function(tt) {
                return function(ht) {
                  return setTimeout(vh((() => {
                    const tt = At.get(ht);
                    tt && (pt(tt), At.delete(ht))
                  })), 0), tt.apply(this, [ht])
                }
              }));
              return Rt.push((() => {
                Lt.FontFace = bt
              })), Rt.push(Ut), vh((() => {
                Rt.forEach((tt => tt()))
              }))
            }(tt)))
          }
          mt("selection", (() => function(tt) {
            const {
              doc: pt,
              mirror: ht,
              blockClass: Lt,
              blockSelector: Rt,
              selectionCb: At
            } = tt;
            let bt = !0;
            const Ut = vh((() => {
              const tt = pt.getSelection();
              if (!tt || bt && (null == tt ? void 0 : tt.isCollapsed)) return;
              bt = tt.isCollapsed || !1;
              const Ut = [],
                Gt = tt.rangeCount || 0;
              for (let pt = 0; Gt > pt; pt++) {
                const {
                  startContainer: At,
                  startOffset: bt,
                  endContainer: Gt,
                  endOffset: et
                } = tt.getRangeAt(pt);
                Ih(At, Lt, Rt, !0) || Ih(Gt, Lt, Rt, !0) || Ut.push({
                  start: ht.getId(At),
                  startOffset: bt,
                  end: ht.getId(Gt),
                  endOffset: et
                })
              }
              At({
                CK: Ut
              })
            }));
            return Ut(), Uh("selectionchange", Ut)
          }(tt))), mt("customElement", (() => function(tt) {
            let {
              doc: pt,
              customElementCb: ht
            } = tt;
            const Lt = pt.defaultView;
            return Lt && Lt.customElements ? Ct(Lt.customElements, "define", (function(tt) {
              return function(pt, Lt, Rt) {
                try {
                  ht({
                    define: {
                      name: pt
                    }
                  })
                } catch (tt) {
                  console.warn(`Custom element callback failed for ${pt}`)
                }
                return tt.apply(this, [pt, Lt, Rt])
              }
            })) : () => {}
          }(tt)));
          for (const pt of tt.plugins) mt(`plugin:${pt.name}`, (() => pt.observer(pt.callback, ht, pt.options)))
        } catch (tt) {
          try {
            Ut()
          } catch (tt) {}
          throw tt
        }
        return Ut
      }

      function Jh(tt) {
        return void 0 !== window[tt]
      }

      function tL(tt) {
        return Boolean(void 0 !== window[tt] && window[tt].prototype && "insertRule" in window[tt].prototype && "deleteRule" in window[tt].prototype)
      }
      var pL = class {
          constructor(tt) {
            Ap(this, "generateIdFn", void 0), Ap(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Ap(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = tt
          }
          getId(tt, pt, ht, Lt) {
            if (0 > pt) return pt;
            const Rt = ht || this.getRemoteIdToLocalIdMap(tt),
              At = Lt || this.getLocalIdToRemoteIdMap(tt);
            let bt = Rt.get(pt);
            return void 0 === bt && (bt = this.generateIdFn(), Rt.set(pt, bt), At.set(bt, pt)), bt
          }
          getIds(tt, pt) {
            const ht = this.getRemoteIdToLocalIdMap(tt),
              Lt = this.getLocalIdToRemoteIdMap(tt);
            return pt.map((pt => this.getId(tt, pt, ht, Lt)))
          }
          getRemoteId(tt, pt, ht) {
            var Lt;
            return "number" != typeof pt || 0 > pt ? pt : null !== (Lt = (ht || this.getLocalIdToRemoteIdMap(tt)).get(pt)) && void 0 !== Lt ? Lt : -1
          }
          getRemoteIds(tt, pt) {
            const ht = this.getLocalIdToRemoteIdMap(tt);
            return pt.map((pt => this.getRemoteId(tt, pt, ht)))
          }
          reset(tt) {
            if (!tt) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(tt), this.iframeLocalIdToRemoteIdMap.delete(tt)
          }
          getRemoteIdToLocalIdMap(tt) {
            let pt = this.iframeRemoteIdToLocalIdMap.get(tt);
            return pt || (pt = new Map, this.iframeRemoteIdToLocalIdMap.set(tt, pt)), pt
          }
          getLocalIdToRemoteIdMap(tt) {
            let pt = this.iframeLocalIdToRemoteIdMap.get(tt);
            return pt || (pt = new Map, this.iframeLocalIdToRemoteIdMap.set(tt, pt)), pt
          }
        },
        hL = class {
          constructor(tt) {
            Ap(this, "iframes", new WeakMap), Ap(this, "crossOriginIframeMap", new WeakMap), Ap(this, "crossOriginIframeMirror", new pL(np)), Ap(this, "crossOriginIframeStyleMirror", void 0), Ap(this, "crossOriginIframeRootIdMap", new WeakMap), Ap(this, "mirror", void 0), Ap(this, "mutationCb", void 0), Ap(this, "wrappedEmit", void 0), Ap(this, "loadListener", void 0), Ap(this, "pageHideListener", void 0), Ap(this, "stylesheetManager", void 0), Ap(this, "recordCrossOriginIframes", void 0), Ap(this, "messageHandler", void 0), Ap(this, "nestedIframeListeners", new Map), Ap(this, "attachedWindows", new WeakMap), Ap(this, "attachedDocuments", new WeakMap), Ap(this, "attachedIframes", new Map), Ap(this, "loadListenerDisposers", new WeakMap), Ap(this, "iframeElementsById", new Map), Ap(this, "pageHideHandlers", new WeakMap), this.mutationCb = tt.mutationCb, this.wrappedEmit = tt.wrappedEmit, this.stylesheetManager = tt.stylesheetManager, this.recordCrossOriginIframes = tt.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new pL(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = tt.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(tt) {
            this.iframes.set(tt, !0), tt.contentWindow && this.crossOriginIframeMap.set(tt.contentWindow, tt)
          }
          registerLoadListenerDisposer(tt, pt) {
            let ht = this.loadListenerDisposers.get(tt);
            ht || (ht = new Set, this.loadListenerDisposers.set(tt, ht)), ht.add(pt);
            const Lt = this.mirror.getId(tt); - 1 !== Lt && this.iframeElementsById.set(Lt, tt)
          }
          getIframeElementById(tt) {
            var pt, ht, Lt;
            return null !== (pt = null !== (ht = null === (Lt = this.attachedIframes.get(tt)) || void 0 === Lt ? void 0 : Lt.element) && void 0 !== ht ? ht : this.iframeElementsById.get(tt)) && void 0 !== pt ? pt : null
          }
          forgetIframeId(tt) {
            this.attachedIframes.delete(tt), this.iframeElementsById.delete(tt)
          }
          disposeLoadListeners(tt) {
            const pt = this.loadListenerDisposers.get(tt);
            pt && (pt.forEach((tt => eh(tt))), this.loadListenerDisposers.delete(tt))
          }
          removePageHideListener(tt) {
            const pt = this.pageHideHandlers.get(tt);
            pt && (pt.forEach((tt => {
              let {
                win: pt,
                handler: ht
              } = tt;
              Gh(pt, "pagehide", ht)
            })), this.pageHideHandlers.delete(tt))
          }
          addLoadListener(tt) {
            this.loadListener = tt
          }
          addPageHideListener(tt) {
            this.pageHideListener = tt
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(tt, pt) {
            const ht = this.mirror.getId(tt);
            return this.attachedIframes.set(ht, {
              element: tt,
              content: pt
            }), ht
          }
          attachIframe(tt, pt) {
            var ht;
            const Lt = this.trackIframeContent(tt, pt);
            if (tt.contentDocument) {
              let pt = this.attachedDocuments.get(tt);
              pt || (pt = new Set, this.attachedDocuments.set(tt, pt)), pt.add(tt.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Lt,
                nextId: null,
                node: pt
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Rt = tt.contentWindow;
            if (this.recordCrossOriginIframes && Rt && !this.nestedIframeListeners.has(Rt)) {
              const pt = this.handleMessage.bind(this);
              eh((() => {
                Rt.addEventListener("message", pt), this.nestedIframeListeners.set(Rt, pt);
                let ht = this.attachedWindows.get(tt);
                ht || (ht = new Set, this.attachedWindows.set(tt, ht)), ht.add(Rt)
              }))
            }
            eh((() => {
              const pt = tt.contentWindow;
              if (!pt) return;
              let ht = this.pageHideHandlers.get(tt);
              if (ht)
                for (const tt of ht)
                  if (tt.win === pt) return;
              const Lt = () => {
                var pt;
                null === (pt = this.pageHideListener) || void 0 === pt || pt.call(this, tt), tt.contentDocument && this.mirror.removeNodeFromMap(tt.contentDocument)
              };
              pt.addEventListener("pagehide", Lt), ht || (ht = new Set, this.pageHideHandlers.set(tt, ht)), ht.add({
                win: pt,
                handler: Lt
              })
            })), null === (ht = this.loadListener) || void 0 === ht || ht.call(this, tt), tt.contentDocument && tt.contentDocument.adoptedStyleSheets && tt.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(tt.contentDocument.adoptedStyleSheets, this.mirror.getId(tt.contentDocument))
          }
          handleMessage(tt) {
            const pt = tt;
            if ("rrweb" !== pt.data.type || pt.origin !== pt.data.origin) return;
            if (!tt.source) return;
            const ht = this.crossOriginIframeMap.get(tt.source);
            if (!ht) return;
            const Lt = this.transformCrossOriginEvent(ht, pt.data.event);
            Lt && this.wrappedEmit(Lt, pt.data.isCheckout)
          }
          transformCrossOriginEvent(tt, pt) {
            switch (pt.type) {
              case Ut.FullSnapshot: {
                this.crossOriginIframeMirror.reset(tt), this.crossOriginIframeStyleMirror.reset(tt), this.replaceIdOnNode(pt.data.node, tt);
                const ht = pt.data.node.id;
                return this.crossOriginIframeRootIdMap.set(tt, ht), this.patchRootIdOnNode(pt.data.node, ht), this.trackIframeContent(tt, pt.data.node), {
                  timestamp: pt.timestamp,
                  type: Ut.IncrementalSnapshot,
                  data: {
                    source: Gt.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(tt),
                      nextId: null,
                      node: pt.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Ut.Meta:
              case Ut.Load:
              case Ut.DomContentLoaded:
                return !1;
              case Ut.Plugin:
                return pt;
              case Ut.Custom:
                return this.replaceIds(pt.data.payload, tt, ["id", "parentId", "previousId", "nextId"]), pt;
              case Ut.IncrementalSnapshot:
                switch (pt.data.source) {
                  case Gt.Mutation:
                    return pt.data.adds.forEach((pt => {
                      this.replaceIds(pt, tt, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(pt.node, tt);
                      const ht = this.crossOriginIframeRootIdMap.get(tt);
                      ht && this.patchRootIdOnNode(pt.node, ht)
                    })), pt.data.removes.forEach((pt => {
                      this.replaceIds(pt, tt, ["parentId", "id"])
                    })), pt.data.attributes.forEach((pt => {
                      this.replaceIds(pt, tt, ["id"])
                    })), pt.data.texts.forEach((pt => {
                      this.replaceIds(pt, tt, ["id"])
                    })), pt;
                  case Gt.Drag:
                  case Gt.TouchMove:
                  case Gt.MouseMove:
                    return pt.data.positions.forEach((pt => {
                      this.replaceIds(pt, tt, ["id"])
                    })), pt;
                  case Gt.ViewportResize:
                    return !1;
                  case Gt.MediaInteraction:
                  case Gt.MouseInteraction:
                  case Gt.Scroll:
                  case Gt.CanvasMutation:
                  case Gt.Input:
                    return this.replaceIds(pt.data, tt, ["id"]), pt;
                  case Gt.StyleSheetRule:
                  case Gt.StyleDeclaration:
                    return this.replaceIds(pt.data, tt, ["id"]), this.replaceStyleIds(pt.data, tt, ["styleId"]), pt;
                  case Gt.Font:
                    return pt;
                  case Gt.Selection:
                    return pt.data.CK.forEach((pt => {
                      this.replaceIds(pt, tt, ["start", "end"])
                    })), pt;
                  case Gt.AdoptedStyleSheet:
                    var ht;
                    return this.replaceIds(pt.data, tt, ["id"]), this.replaceStyleIds(pt.data, tt, ["styleIds"]), null === (ht = pt.data.styles) || void 0 === ht || ht.forEach((pt => {
                      this.replaceStyleIds(pt, tt, ["styleId"])
                    })), pt
                }
            }
            return !1
          }
          replace(tt, pt, ht, Lt) {
            for (const Rt of Lt)(Array.isArray(pt[Rt]) || "number" == typeof pt[Rt]) && (pt[Rt] = Array.isArray(pt[Rt]) ? tt.getIds(ht, pt[Rt]) : tt.getId(ht, pt[Rt]));
            return pt
          }
          replaceIds(tt, pt, ht) {
            return this.replace(this.crossOriginIframeMirror, tt, pt, ht)
          }
          replaceStyleIds(tt, pt, ht) {
            return this.replace(this.crossOriginIframeStyleMirror, tt, pt, ht)
          }
          replaceIdOnNode(tt, pt) {
            this.replaceIds(tt, pt, ["id", "rootId"]), "childNodes" in tt && tt.childNodes.forEach((tt => {
              this.replaceIdOnNode(tt, pt)
            }))
          }
          patchRootIdOnNode(tt, pt) {
            tt.type === Ot.Document || tt.rootId || (tt.rootId = pt), "childNodes" in tt && tt.childNodes.forEach((tt => {
              this.patchRootIdOnNode(tt, pt)
            }))
          }
          removeIframeById(tt) {
            const pt = this.attachedIframes.get(tt),
              ht = (null == pt ? void 0 : pt.element) || this.iframeElementsById.get(tt) || this.mirror.Bbt(tt);
            if (this.iframeElementsById.delete(tt), ht) {
              const tt = ht.contentWindow,
                pt = this.attachedWindows.get(ht);
              pt && (pt.forEach((tt => {
                const pt = this.nestedIframeListeners.get(tt);
                pt && (Gh(tt, "message", pt), this.nestedIframeListeners.delete(tt)), this.crossOriginIframeMap.delete(tt)
              })), this.attachedWindows.delete(ht)), tt && this.nestedIframeListeners.has(tt) && (Gh(tt, "message", this.nestedIframeListeners.get(tt)), this.nestedIframeListeners.delete(tt)), tt && this.crossOriginIframeMap.delete(tt), this.iframes.delete(ht), this.disposeLoadListeners(ht), this.removePageHideListener(ht);
              const Lt = this.attachedDocuments.get(ht);
              Lt && (Lt.forEach((tt => {
                eh((() => this.mirror.removeNodeFromMap(tt)))
              })), eh((() => xh(ht, Lt))), this.attachedDocuments.delete(ht))
            }
            pt && this.attachedIframes.delete(tt)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const tt = [];
            this.attachedIframes.forEach(((pt, ht) => {
              this.mirror.has(ht) || tt.push(ht)
            })), tt.forEach((tt => this.removeIframeById(tt)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((tt, pt) => {
              let {
                content: ht
              } = tt;
              this.mirror.has(pt) ? this.mutationCb({
                adds: [{
                  parentId: pt,
                  nextId: null,
                  node: ht
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(pt)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Gh(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((tt, pt) => {
              Gh(pt, "message", tt)
            })), this.nestedIframeListeners.clear();
            const tt = new Set;
            this.iframeElementsById.forEach((pt => tt.add(pt))), this.attachedIframes.forEach((pt => {
              let {
                element: ht
              } = pt;
              return tt.add(ht)
            })), tt.forEach((tt => {
              this.disposeLoadListeners(tt), this.removePageHideListener(tt)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        LL = class {
          constructor(tt) {
            Ap(this, "shadowDoms", new WeakSet), Ap(this, "mutationCb", void 0), Ap(this, "scrollCb", void 0), Ap(this, "bypassOptions", void 0), Ap(this, "mirror", void 0), Ap(this, "restoreHandlers", []), this.mutationCb = tt.mutationCb, this.scrollCb = tt.scrollCb, this.bypassOptions = tt.bypassOptions, this.mirror = tt.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(tt, pt) {
            var ht, Rt;
            if (!Gp(tt)) return;
            if (this.shadowDoms.has(tt)) return;
            this.shadowDoms.add(tt);
            const At = null !== (ht = null === (Rt = jt.host(tt)) || void 0 === Rt ? void 0 : Rt.ownerDocument) && void 0 !== ht ? ht : pt,
              {
                observer: bt,
                buffer: Ut
              } = Nh(Lt(Lt({}, this.bypassOptions), {}, {
                doc: At,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), tt);
            this.restoreHandlers.push({
              doc: At,
              handler() {
                bt.disconnect(), Ut.destroy(), Ut.releaseCanvasManager();
                const tt = Zh.indexOf(Ut); - 1 !== tt && Zh.splice(tt, 1)
              }
            }), this.restoreHandlers.push({
              doc: At,
              handler: wh(Lt(Lt({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: tt,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              tt.adoptedStyleSheets && tt.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(tt.adoptedStyleSheets, this.mirror.getId(jt.host(tt))), this.restoreHandlers.push({
                doc: At,
                handler: ah({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, tt)
              })
            }), 0)
          }
          observeAttachShadow(tt) {
            eh((() => {
              const pt = tt.contentWindow,
                ht = tt.contentDocument;
              pt && ht && this.patchAttachShadow(pt.Element, ht)
            }))
          }
          patchAttachShadow(tt, pt) {
            const ht = this;
            this.restoreHandlers.push({
              doc: pt,
              handler: Ct(tt.prototype, "attachShadow", (function(tt) {
                return function(Lt) {
                  const Rt = tt.call(this, Lt),
                    At = jt.shadowRoot(this);
                  return At && Xh(this) && ht.addShadowRoot(At, pt), Rt
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((tt => {
              let {
                handler: pt
              } = tt;
              try {
                pt()
              } catch (pt) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(tt) {
            const pt = [];
            for (const ht of this.restoreHandlers)
              if (ht.doc === tt) try {
                ht.handler()
              } catch (tt) {} else pt.push(ht);
            this.restoreHandlers = pt
          }
        },
        RL = "skip-frame";

      function AL(tt) {
        if ("object" != typeof tt || null === tt) return !1;
        const {
          x: pt,
          y: ht,
          width: Lt,
          height: Rt
        } = tt;
        return Number.isFinite(pt) && Number.isFinite(ht) && Number.isFinite(Lt) && Number.isFinite(Rt) && Lt >= 0 && Rt >= 0
      }
      for (var bL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", UL = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), GL = 0; 64 > GL; GL++) UL[bL.charCodeAt(GL)] = GL;
      var eL = function(tt) {
          var pt, ht = new Uint8Array(tt),
            Lt = ht.length,
            Rt = "";
          for (pt = 0; Lt > pt; pt += 3) Rt += bL[ht[pt] >> 2], Rt += bL[(3 & ht[pt]) << 4 | ht[pt + 1] >> 4], Rt += bL[(15 & ht[pt + 1]) << 2 | ht[pt + 2] >> 6], Rt += bL[63 & ht[pt + 2]];
          return Lt % 3 == 2 ? Rt = Rt.substring(0, Rt.length - 1) + "=" : Lt % 3 == 1 && (Rt = Rt.substring(0, Rt.length - 2) + "=="), Rt
        },
        kL = !1,
        mL = new Map,
        TL = (tt, pt, ht) => {
          if (!tt || !fL(tt, pt) && "object" != typeof tt) return;
          const Lt = function(tt, pt) {
            let ht = mL.get(tt);
            return ht || (ht = new Map, mL.set(tt, ht)), ht.has(pt) || ht.set(pt, []), ht.get(pt)
          }(ht, tt.constructor.name);
          let Rt = Lt.indexOf(tt);
          return -1 === Rt && (Rt = Lt.length, Lt.push(tt)), Rt
        };

      function OL(tt, pt, ht, Lt) {
        if (tt instanceof Array) return tt.map((tt => OL(tt, pt, ht, Lt)));
        if (null === tt) return tt;
        if (tt instanceof Float32Array || tt instanceof Float64Array || tt instanceof Int32Array || tt instanceof Uint32Array || tt instanceof Uint8Array || tt instanceof Uint16Array || tt instanceof Int16Array || tt instanceof Int8Array || tt instanceof Uint8ClampedArray) return {
          rr_type: tt.constructor.name,
          args: [Object.values(tt)]
        };
        if (tt instanceof ArrayBuffer) return {
          rr_type: tt.constructor.name,
          base64: eL(tt)
        };
        if (tt instanceof DataView) return {
          rr_type: tt.constructor.name,
          args: [OL(tt.buffer, pt, ht, Lt), tt.byteOffset, tt.byteLength]
        };
        if (tt instanceof HTMLImageElement) {
          const pt = tt.constructor.name,
            {
              src: ht
            } = tt;
          return {
            rr_type: pt,
            src: ht
          }
        }
        if (tt instanceof HTMLCanvasElement) {
          const pt = "HTMLImageElement";
          let ht;
          try {
            ht = tt.toDataURL(Lt.type, Lt.quality)
          } catch (tt) {
            throw function(tt) {
              "SecurityError" === (null == tt ? void 0 : tt.name) ? kL || (kL = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", tt)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", tt)
            }(tt), tt
          }
          return {
            rr_type: pt,
            src: ht
          }
        }
        return tt instanceof ImageData ? {
          rr_type: tt.constructor.name,
          args: [OL(tt.data, pt, ht, Lt), tt.width, tt.height]
        } : fL(tt, pt) || "object" == typeof tt ? {
          rr_type: tt.constructor.name,
          index: TL(tt, pt, ht)
        } : tt
      }
      var rL = (tt, pt, ht, Lt) => tt.map((tt => OL(tt, pt, ht, Lt))),
        fL = (tt, pt) => {
          const ht = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((tt => "function" == typeof pt[tt]));
          return Boolean(ht.find((ht => tt instanceof pt[ht])))
        },
        KL = ["webgl", "webgl2"];

      function iL(tt) {
        return "nodeType" in tt
      }

      function qL(tt, pt, ht, Rt) {
        const At = [];
        try {
          if (Rt) {
            const Rt = function(tt, pt, ht) {
              const Rt = tt.GPUCanvasContext;
              if ((null == Rt ? void 0 : Rt.prototype) && "function" == typeof Rt.prototype.configure) return Ct(Rt.prototype, "configure", (function(Rt) {
                return function(At) {
                  const bt = function(tt) {
                    const {
                      canvas: pt
                    } = tt;
                    return pt && "object" == typeof pt ? pt : null
                  }(this);
                  if (!bt || iL(bt) && Ih(bt, pt, ht, !0)) return Rt.call(this, At);
                  iL(bt) && !("__context" in bt) && (bt.__context = "webgpu");
                  const Ut = function(tt) {
                    const pt = tt.GPUTextureUsage;
                    return pt ? pt.COPY_SRC | pt.RENDER_ATTACHMENT : null
                  }(tt);
                  return Rt.call(this, null !== Ut && At ? Lt(Lt({}, At), {}, {
                    usage: "number" == typeof At.usage ? At.usage | Ut : Ut
                  }) : At)
                }
              }))
            }(tt, pt, ht);
            Rt && At.push(Rt)
          }
          const bt = Ct(tt.HTMLCanvasElement.prototype, "getContext", (function(tt) {
            return function(Lt) {
              const At = function(tt) {
                return "experimental-webgl" === tt ? "webgl" : tt
              }(Lt);
              for (var bt = arguments.length, Ut = new Array(bt > 1 ? bt - 1 : 0), Gt = 1; Gt < bt; Gt++) Ut[Gt - 1] = arguments[Gt];
              if (!Ih(this, pt, ht, !0) && ("__context" in this || (this.__context = At), Rt && KL.includes(At)))
                if (Ut[0] && "object" == typeof Ut[0]) {
                  const tt = Ut[0];
                  tt.preserveDrawingBuffer || (tt.preserveDrawingBuffer = !0)
                } else Ut.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return tt.apply(this, [Lt, ...Ut])
            }
          }));
          At.push(bt)
        } catch (tt) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          At.forEach((tt => tt()))
        }
      }

      function oL(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = [],
          Gt = Object.getOwnPropertyNames(tt);
        for (const et of Gt)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(et)) try {
            if ("function" != typeof tt[et]) continue;
            const Gt = Ct(tt, et, (function(tt) {
              return function() {
                for (var Ut = arguments.length, Gt = new Array(Ut), kt = 0; kt < Ut; kt++) Gt[kt] = arguments[kt];
                const mt = tt.apply(this, Gt);
                if (TL(mt, At, this), this.canvas && "tagName" in this.canvas && !Ih(this.canvas, Lt, Rt, !0)) {
                  let Lt;
                  try {
                    Lt = rL(Gt, At, this, bt)
                  } catch (tt) {}
                  Lt && ht(this.canvas, {
                    type: pt,
                    property: et,
                    args: Lt
                  })
                }
                return mt
              }
            }));
            Ut.push(Gt)
          } catch (At) {
            const bt = rh(tt, et, {
              set(tt) {
                this.canvas && "tagName" in this.canvas && !Ih(this.canvas, Lt, Rt, !0) && ht(this.canvas, {
                  type: pt,
                  property: et,
                  args: [tt],
                  setter: !0
                })
              }
            });
            Ut.push(bt)
          }
        return Ut
      }
      var IL = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        QL = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", IL], {
          type: "text/javascript;charset=utf-8"
        });

      function YL(tt) {
        let pt;
        try {
          if (pt = QL && (self.URL || self.webkitURL).createObjectURL(QL), !pt) throw "";
          const ht = new Worker(pt, {
            name: null == tt ? void 0 : tt.name
          });
          return ht.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(pt)
          })), ht
        } catch (pt) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(IL), {
            name: null == tt ? void 0 : tt.name
          })
        }
      }
      var BL = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function DL(tt) {
        for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
        console.warn(`[replay] canvas capture: ${tt}`, ...ht)
      }
      var ML, CL, jL, lL = class {
          onFullSnapshot() {
            var tt;
            null === (tt = this.resetFrameDedup) || void 0 === tt || tt.call(this)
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
          constructor(tt) {
            Ap(this, "pendingCanvasMutations", new Map), Ap(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Ap(this, "mirror", void 0), Ap(this, "mutationCb", void 0), Ap(this, "resetObservers", void 0), Ap(this, "frozen", !1), Ap(this, "locked", !1), Ap(this, "rafIdTimestamp", null), Ap(this, "rafIdFlush", null), Ap(this, "refCount", 0), Ap(this, "torndown", !1), Ap(this, "resetFrameDedup", null), Ap(this, "processMutation", ((tt, pt) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(tt) || this.pendingCanvasMutations.set(tt, []), this.pendingCanvasMutations.get(tt).push(pt)
            }));
            const {
              sampling: pt = "all",
              win: ht,
              blockClass: Lt,
              blockSelector: Rt,
              recordCanvas: At,
              dataURLOptions: bt,
              resolutionScale: Ut,
              canvasMasking: Gt
            } = tt;
            this.mutationCb = tt.mutationCb, this.mirror = tt.mirror, At && "all" === pt && this.initCanvasMutationObserver(ht, Lt, Rt, bt), At && "number" == typeof pt && this.initCanvasFPSObserver(pt, ht, Lt, Rt, {
              dataURLOptions: bt,
              resolutionScale: Ut,
              canvasMasking: Gt
            })
          }
          initCanvasFPSObserver(tt, pt, ht, Lt, Rt) {
            var bt = this;
            if (!("OffscreenCanvas" in pt)) return void DL("disabled because this browser does not support OffscreenCanvas");
            const Ut = "number" == typeof Rt.resolutionScale && Number.isFinite(Rt.resolutionScale) ? Math.min(1, Math.max(.1, Rt.resolutionScale)) : 1,
              Gt = qL(pt, ht, Lt, !0),
              et = new Map;
            let kt;
            try {
              kt = new YL
            } catch (tt) {
              return DL(`disabled because the encode worker did not start. ${BL}`, tt), void Gt()
            }
            let Tt = !1;
            kt.onerror = tt => {
              var pt;
              Tt = !0, DL(`stopped because the encode worker failed. ${BL}`, tt), cancelAnimationFrame(Kt), null === (pt = kt.terminate) || void 0 === pt || pt.call(kt), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              kt.postMessage({
                resetFrameDedup: !0
              })
            }, kt.onmessage = tt => {
              const {
                id: pt
              } = tt.data;
              if (et.set(pt, !1), !("base64" in tt.data)) return;
              const {
                base64: ht,
                type: Lt,
                displayWidth: Rt,
                displayHeight: At
              } = tt.data;
              this.mutationCb({
                id: pt,
                type: mt["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Rt, At]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: ht
                      }],
                      type: Lt
                    }]
                  }, 0, 0, Rt, At]
                }],
                displayWidth: Rt,
                displayHeight: At
              })
            };
            let Ot = !1,
              rt = !1;
            const ft = 1e3 / tt;
            let Kt, it = 0;
            const qt = tt => {
              var Gt;
              Tt || (it && ft > tt - it || (it = tt, (() => {
                const tt = [],
                  Rt = pt => {
                    try {
                      pt.querySelectorAll("canvas").forEach((pt => {
                        Ih(pt, ht, Lt, !0) || tt.push(pt)
                      })), pt.querySelectorAll("*").forEach((tt => {
                        tt.shadowRoot && Rt(tt.shadowRoot)
                      }))
                    } catch (tt) {}
                  };
                return Rt(pt.document), tt
              })().forEach((Gt = At((function*(tt) {
                const pt = bt.mirror.getId(tt);
                if (-1 !== pt && !et.get(pt) && 0 !== tt.width && 0 !== tt.height) {
                  et.set(pt, !0);
                  try {
                    if (["webgl", "webgl2"].includes(tt.__context)) {
                      var ht, Lt;
                      const Rt = tt.getContext(tt.__context);
                      if (null == Rt || null === (ht = Rt.isContextLost) || void 0 === ht ? void 0 : ht.call(Rt)) return void et.set(pt, !1);
                      !1 === (null == Rt || null === (Lt = Rt.getContextAttributes()) || void 0 === Lt ? void 0 : Lt.preserveDrawingBuffer) && Rt.clear(Rt.COLOR_BUFFER_BIT)
                    }
                    const At = tt.clientWidth || tt.width,
                      bt = tt.clientHeight || tt.height,
                      Gt = Math.max(1, Math.round(At * Ut)),
                      mt = Math.max(1, Math.round(bt * Ut)),
                      Tt = function(tt, pt, ht, Lt, Rt, At) {
                        if (!tt || "function" != typeof tt.regionsFn) return;
                        let bt;
                        try {
                          bt = tt.regionsFn(pt)
                        } catch (tt) {
                          return RL
                        }
                        if (void 0 === bt) return;
                        if (!Array.isArray(bt) || !bt.every(AL)) return RL;
                        const Ut = ht / Rt,
                          Gt = Lt / At;
                        return bt.filter((tt => tt.width > 0 && tt.height > 0)).map((tt => {
                          const pt = Math.floor(tt.x * Ut),
                            ht = Math.floor(tt.y * Gt);
                          return {
                            x: pt,
                            y: ht,
                            width: Math.ceil((tt.x + tt.width) * Ut) - pt,
                            height: Math.ceil((tt.y + tt.height) * Gt) - ht
                          }
                        }))
                      }(Rt.canvasMasking, tt, Gt, mt, At, bt);
                    if ("skip-frame" === Tt) return Ot || (Ot = !0, DL("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void et.set(pt, !1);
                    const rt = yield createImageBitmap(tt, 1 > Ut ? {
                      resizeWidth: Gt,
                      resizeHeight: mt,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Gt,
                      resizeHeight: mt
                    });
                    kt.postMessage({
                      id: pt,
                      bitmap: rt,
                      width: Gt,
                      height: mt,
                      displayWidth: At,
                      displayHeight: bt,
                      dataURLOptions: Rt.dataURLOptions,
                      maskRegions: Tt
                    }, [rt])
                  } catch (tt) {
                    rt || (rt = !0, DL("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", tt)), et.set(pt, !1)
                  }
                }
              })), function(tt) {
                return Gt.apply(this, arguments)
              }))), Kt = requestAnimationFrame(qt))
            };
            Kt = requestAnimationFrame(qt), this.resetObservers = () => {
              var tt;
              Gt(), cancelAnimationFrame(Kt), null === (tt = kt.terminate) || void 0 === tt || tt.call(kt), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(tt, pt, ht, Lt) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Rt = qL(tt, pt, ht, !1),
              At = function(tt, pt, ht, Lt, Rt) {
                const At = [],
                  bt = Object.getOwnPropertyNames(pt.CanvasRenderingContext2D.prototype);
                for (const Ut of bt) try {
                  if ("function" != typeof pt.CanvasRenderingContext2D.prototype[Ut]) continue;
                  const bt = Ct(pt.CanvasRenderingContext2D.prototype, Ut, (function(At) {
                    return function() {
                      for (var bt = arguments.length, Gt = new Array(bt), et = 0; et < bt; et++) Gt[et] = arguments[et];
                      return Ih(this.canvas, ht, Lt, !0) || setTimeout((() => {
                        let ht;
                        try {
                          ht = rL(Gt, pt, this, Rt)
                        } catch (tt) {
                          return
                        }
                        tt(this.canvas, {
                          type: mt["2D"],
                          property: Ut,
                          args: ht
                        })
                      }), 0), At.apply(this, Gt)
                    }
                  }));
                  At.push(bt)
                } catch (Rt) {
                  const bt = rh(pt.CanvasRenderingContext2D.prototype, Ut, {
                    set(pt) {
                      Ih(this.canvas, ht, Lt, !0) || tt(this.canvas, {
                        type: mt["2D"],
                        property: Ut,
                        args: [pt],
                        setter: !0
                      })
                    }
                  });
                  At.push(bt)
                }
                return () => {
                  At.forEach((tt => tt()))
                }
              }(this.processMutation.bind(this), tt, pt, ht, Lt),
              bt = function(tt, pt, ht, Lt, Rt) {
                const At = [];
                return void 0 !== pt.WebGLRenderingContext && At.push(...oL(pt.WebGLRenderingContext.prototype, mt.WebGL, tt, ht, Lt, pt, Rt)), void 0 !== pt.WebGL2RenderingContext && At.push(...oL(pt.WebGL2RenderingContext.prototype, mt.WebGL2, tt, ht, Lt, pt, Rt)), () => {
                  At.forEach((tt => tt()))
                }
              }(this.processMutation.bind(this), tt, pt, ht, Lt);
            this.resetObservers = () => {
              Rt(), At(), bt()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const tt = pt => {
              this.rafStamps.latestId = pt, this.rafIdTimestamp = requestAnimationFrame(tt)
            };
            this.rafIdTimestamp = requestAnimationFrame(tt)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((tt, pt) => {
              const ht = this.mirror.getId(pt);
              this.flushPendingCanvasMutationFor(pt, ht)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(tt, pt) {
            if (this.frozen || this.locked) return;
            const ht = this.pendingCanvasMutations.get(tt);
            if (!ht || -1 === pt) return;
            const Lt = ht.map((tt => function(tt, pt) {
                if (null == tt) return {};
                var ht, Lt, Rt = function(tt, pt) {
                  if (null == tt) return {};
                  var ht = {};
                  for (var Lt in tt)
                    if ({}.hasOwnProperty.call(tt, Lt)) {
                      if (pt.includes(Lt)) continue;
                      ht[Lt] = tt[Lt]
                    } return ht
                }(tt, pt);
                if (Object.getOwnPropertySymbols) {
                  var At = Object.getOwnPropertySymbols(tt);
                  for (Lt = 0; At.length > Lt; Lt++) pt.includes(ht = At[Lt]) || {}.propertyIsEnumerable.call(tt, ht) && (Rt[ht] = tt[ht])
                }
                return Rt
              }(tt, bt))),
              {
                type: Rt
              } = ht[0];
            this.mutationCb({
              id: pt,
              type: Rt,
              commands: Lt
            }), this.pendingCanvasMutations.delete(tt)
          }
        },
        XL = class {
          constructor(tt) {
            var pt;
            Ap(this, "trackedLinkElements", new WeakSet), Ap(this, "pendingDeferredSheets", new Set), Ap(this, "mutationCb", void 0), Ap(this, "adoptedStyleSheetCb", void 0), Ap(this, "maskAllElementAttributes", void 0), Ap(this, "maskAttributeFn", void 0), Ap(this, "styleMirror", new jh), this.mutationCb = tt.mutationCb, this.adoptedStyleSheetCb = tt.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (pt = tt.maskAllElementAttributes) && void 0 !== pt && pt, this.maskAttributeFn = tt.maskAttributeFn
          }
          attachLinkElement(tt, pt) {
            "_cssText" in pt.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: pt.id,
                attributes: pt.attributes
              }]
            }), this.trackLinkElement(tt)
          }
          beginDeferredLinkInlining(tt, pt) {
            if (-1 === pt || !tt.isConnected) return null;
            let ht = null,
              Lt = null;
            try {
              Lt = tt.sheet, Lt && (ht = function(tt) {
                const pt = [];
                let ht = !1,
                  Lt = null;
                const Rt = new Map;

                function At(tt) {
                  const Rt = pt.pop();
                  if ("group" === Rt.kind) {
                    if (null === tt) {
                      for (; pt.length > 0 && "group" === pt[pt.length - 1].kind;) pt.pop();
                      return void At(null)
                    }
                    const ht = pt[pt.length - 1];
                    return ht.parts.push(tt), void(ht.index += 1)
                  }
                  if (!Rt.importRule) return ht = !0, void(Lt = tt);
                  bt(pt[pt.length - 1], Rt.importRule, tt)
                }

                function bt(tt, pt, ht) {
                  try {
                    let Rt;
                    try {
                      Rt = ht || kp(pt)
                    } catch (tt) {
                      Rt = pt.cssText
                    }
                    try {
                      var Lt;
                      Rt && (null === (Lt = pt.styleSheet) || void 0 === Lt ? void 0 : Lt.href) && (Rt = sp(Rt, pt.styleSheet.href))
                    } catch (tt) {}
                    Rt && tt.parts.push(Rt), tt.index += 1
                  } catch (tt) {
                    At(null)
                  }
                }

                function Ut(tt) {
                  const ht = tt.rules[tt.index];
                  if ("sheet" === tt.kind && fp(ht)) {
                    const Lt = Rt.get(ht);
                    return null === Lt ? (tt.parts.push(ht.cssText), void(tt.index += 1)) : Lt ? void pt.push({
                      kind: "sheet",
                      sheet: Lt.sheet,
                      rules: Lt.rules,
                      sheetHref: Lt.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: ht
                    }) : void bt(tt, ht, null)
                  }
                  if (function(tt, ht) {
                      try {
                        const Lt = function(tt) {
                          const pt = tt;
                          if (!pt.cssRules || 0 === pt.cssRules.length) return null;
                          if (pt.media && "string" == typeof pt.media.mediaText) return `@media ${pt.media.mediaText} {`;
                          if (Kp(tt)) {
                            if ("number" == typeof pt.type && 1 !== pt.type) return null;
                            const ht = pt.style ? pt.style.cssText : "";
                            return `${tt.selectorText} {${ht?" "+ht:""}`
                          }
                          if ("containerName" in pt) return "string" != typeof pt.containerQuery || pt.containerName && !ip.test(pt.containerName) ? null : `@container ${pt.containerName?`${pt.containerName} `:""}${pt.containerQuery} {`;
                          if ("string" == typeof pt.conditionText) {
                            let Lt = "";
                            try {
                              var ht;
                              Lt = (null === (ht = tt.constructor) || void 0 === ht ? void 0 : ht.name) || ""
                            } catch (tt) {
                              return null
                            }
                            return "" === Lt || "Object" === Lt || "CSSSupportsRule" === Lt ? `@supports ${pt.conditionText} {` : null
                          }
                          return "string" == typeof pt.name ? "keyText" in pt.cssRules[0] ? ip.test(pt.name) ? `@keyframes ${pt.name} {` : null : "" === pt.name ? "@layer {" : qp.test(pt.name) ? `@layer ${pt.name} {` : null : null
                        }(tt);
                        if (null === Lt) return !1;
                        const Rt = ht.sheetHref;
                        return pt.push({
                          kind: "group",
                          rules: Array.from(tt.cssRules),
                          sheetHref: Rt,
                          index: 0,
                          parts: [],
                          prelude: Rt ? sp(Lt, Rt) : Lt,
                          fixColons: "sheet" === ht.kind && Kp(tt) && tt.selectorText.includes(":")
                        }), !0
                      } catch (tt) {
                        return !1
                      }
                    }(ht, tt)) return;
                  let Lt = ht.cssText;
                  "sheet" === tt.kind && Kp(ht) && ht.selectorText.includes(":") && (Lt = rp(Lt)), tt.parts.push(tt.sheetHref ? sp(Lt, tt.sheetHref) : Lt), tt.index += 1
                }
                return function(tt) {
                  try {
                    const ht = tt.rules || tt.cssRules;
                    if (!ht) return !1;
                    Et(ht);
                    let Lt = tt.href;
                    !Lt && tt.ownerNode && (Lt = tt.ownerNode.baseURI);
                    const At = Array.from(ht);
                    return pt.push({
                        kind: "sheet",
                        sheet: tt,
                        rules: At,
                        sheetHref: Lt,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(tt, pt) {
                        const ht = [{
                          sheet: pt,
                          rules: tt,
                          index: 0
                        }];
                        for (; ht.length > 0;) {
                          const pt = ht[ht.length - 1];
                          if (pt.index >= pt.rules.length) {
                            ht.pop();
                            continue
                          }
                          const Lt = pt.rules[pt.index];
                          if (pt.index += 1, !fp(Lt) || Rt.has(Lt)) continue;
                          let At = null;
                          try {
                            At = Lt.styleSheet
                          } catch (tt) {
                            Rt.set(Lt, null);
                            continue
                          }
                          if (At && !ht.some((tt => tt.sheet === At))) try {
                            const tt = At.rules || At.cssRules;
                            if (!tt) continue;
                            Et(tt);
                            let pt = At.href;
                            !pt && At.ownerNode && (pt = At.ownerNode.baseURI);
                            const bt = Array.from(tt);
                            Rt.set(Lt, {
                              sheet: At,
                              rules: bt,
                              sheetHref: pt
                            }), ht.push({
                              sheet: At,
                              rules: bt,
                              index: 0
                            })
                          } catch (tt) {}
                        }
                      }(At, tt), !0
                  } catch (tt) {
                    return !1
                  }
                }(tt) || (ht = !0), {
                  advance(tt) {
                    if (ht) return !0;
                    const Rt = lt();
                    let bt = tt > 0 ? tt : 1;
                    try {
                      for (; !ht && bt > 0;) {
                        const ht = pt[pt.length - 1];
                        if (ht.index >= ht.rules.length) {
                          let pt = null;
                          try {
                            if ("group" === ht.kind) {
                              const tt = ht.prelude + ht.parts.join("") + "}";
                              pt = ht.fixColons ? rp(tt) : tt
                            } else pt = ep(ht.parts.join(""))
                          } catch (tt) {}
                          At(pt)
                        } else {
                          bt -= 1;
                          try {
                            Ut(ht)
                          } catch (tt) {
                            At(null)
                          }
                        }
                      }
                    } catch (tt) {
                      ht = !0, Lt = null
                    } finally {
                      Jt(lt() - Rt)
                    }
                    return ht
                  },
                  text: () => ht ? Lt : null,
                  remainingRules() {
                    if (ht) return 0;
                    let tt = 0;
                    for (const ht of pt) tt += ht.rules.length - ht.index;
                    return tt
                  }
                }
              }(Lt))
            } catch (tt) {}
            if (!ht || !Lt) return hp(), null;
            const Rt = ht;
            let At = !1;
            const bt = {
              sheet: Lt,
              invalidate() {
                At = !0
              }
            };
            this.pendingDeferredSheets.add(bt);
            let Ut = !1;
            return {
              advance: ht => {
                if (Ut) return !0;
                const Gt = lt(),
                  et = Wt();
                let kt = !0;
                try {
                  if (At) return Ut = !0, hp(), !0;
                  if (!Rt.advance(ht)) return kt = !1, !1;
                  Ut = !0;
                  const bt = Rt.text();
                  if (!tt.isConnected) return !0;
                  let Gt = null;
                  try {
                    Gt = tt.sheet
                  } catch (tt) {}
                  return Gt !== Lt ? (hp(), !0) : bt ? (this.emitCssTextMutation(tt, pt, bt), !0) : (hp(), !0)
                } finally {
                  kt && this.pendingDeferredSheets.delete(bt), ut(mt = lt() - Gt, null != (Tt = et) ? Tt : Xt) || (Ht.totalMs += mt, mt > Ht.slowestSliceMs && (Ht.slowestSliceMs = mt))
                }
                var mt, Tt
              },
              remainingRules: () => Rt.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(bt)
              }
            }
          }
          onCssomSheetMutation(tt) {
            if (tt && 0 !== this.pendingDeferredSheets.size)
              for (const pt of this.pendingDeferredSheets) pt.sheet === tt && (this.pendingDeferredSheets.delete(pt), pt.invalidate())
          }
          inlineDeferredLinkElement(tt, pt) {
            var ht;
            null === (ht = this.beginDeferredLinkInlining(tt, pt)) || void 0 === ht || ht.advance(1 / 0)
          }
          emitCssTextMutation(tt, pt, ht) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: pt,
                attributes: {
                  _cssText: Bp({
                    element: tt,
                    name: "_cssText",
                    value: ht,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(tt) {
            this.trackedLinkElements.has(tt) || (this.trackedLinkElements.add(tt), this.trackStylesheetInLinkElement(tt))
          }
          adoptStyleSheets(tt, pt) {
            if (0 === tt.length) return;
            const ht = {
                id: pt,
                styleIds: []
              },
              Lt = [];
            for (const Rt of tt) {
              let tt;
              if (this.styleMirror.has(Rt)) tt = this.styleMirror.getId(Rt);
              else {
                const pt = this.styleMirror.add(Rt);
                tt = pt;
                const ht = lt();
                try {
                  St((() => {
                    try {
                      const tt = Rt.rules || Rt.cssRules;
                      tt && Et(tt)
                    } catch (tt) {}
                    Lt.push({
                      styleId: pt,
                      rules: Array.from(Rt.rules || CSSRule, ((tt, pt) => ({
                        rule: Op(tt, Rt.href),
                        index: pt
                      })))
                    })
                  }))
                } finally {
                  Jt(lt() - ht)
                }
              }
              ht.styleIds.push(tt)
            }
            Lt.length > 0 && (ht.styles = Lt), this.adoptedStyleSheetCb(ht)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Jp.forEach((tt => tt.abort())), Jp.clear()
          }
          trackStylesheetInLinkElement(tt) {}
        },
        sL = class {
          constructor() {
            Ap(this, "nodeMap", new WeakMap), Ap(this, "active", !1)
          }
          inOtherBuffer(tt, pt) {
            const ht = this.nodeMap.get(tt);
            return ht && Array.from(ht).some((tt => tt !== pt))
          }
          add(tt, pt) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(tt, (this.nodeMap.get(tt) || new Set).add(pt))
          }
          destroy() {}
        },
        dL = !1;
      try {
        if (2 !== Array.from([1], (tt => 2 * tt))[0]) {
          var WL;
          const tt = document.createElement("iframe");
          document.body.appendChild(tt), Array.from = (null === (WL = tt.contentWindow) || void 0 === WL ? void 0 : WL.Array.from) || Array.from, document.body.removeChild(tt)
        }
      } catch (tt) {
        console.debug("Unable to override Array.from", tt)
      }
      var uL = new op,
        PL = new Set([Gt.Mutation, Gt.MediaInteraction, Gt.StyleSheetRule, Gt.CanvasMutation, Gt.Font, Gt.Log, Gt.StyleDeclaration, Gt.AdoptedStyleSheet]);

      function gL(tt) {
        const pt = window;
        if ("function" == typeof pt.requestIdleCallback) {
          const ht = pt.requestIdleCallback(tt, {
            timeout: 2e3
          });
          return {
            cancel() {
              var tt;
              return null === (tt = pt.cancelIdleCallback) || void 0 === tt ? void 0 : tt.call(pt, ht)
            }
          }
        }
        const ht = setTimeout(tt, 250);
        return {
          cancel: () => clearTimeout(ht)
        }
      }

      function FL() {
        let tt, pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ht = !1,
          Rt = !1;
        const {
          emit: At,
          checkoutEveryNms: bt,
          checkoutEveryNth: et,
          blockClass: kt = "rr-block",
          blockSelector: mt = null,
          ignoreClass: Tt = "rr-ignore",
          ignoreSelector: Ot = null,
          maskTextClass: rt = "rr-mask",
          maskTextSelector: ft = null,
          inlineStylesheet: Kt = !0,
          inlineStylesheetBudgetRules: it,
          maskAllInputs: qt,
          maskInputOptions: ot,
          slimDOMOptions: It,
          maskInputFn: Qt,
          maskTextFn: Yt,
          maskAllElementAttributes: Bt = !1,
          maskAttributeFn: Dt,
          hooks: Mt,
          packFn: Ct,
          sampling: lt = {},
          dataURLOptions: Xt = {},
          canvasResolutionScale: st,
          canvasMasking: Wt,
          mousemoveWait: ut,
          recordDOM: Pt = !0,
          recordCanvas: gt = !1,
          recordCrossOriginIframes: Ft = !1,
          recordAfter: nt = ("DOMContentLoaded" === pt.recordAfter ? pt.recordAfter : "load"),
          userTriggeredOnInput: vt = !1,
          collectFonts: Zt = !1,
          inlineImages: yt = !1,
          plugins: Nt,
          keepIframeSrcFn: wt = () => !1,
          ignoreCSSAttributes: xt = new Set([]),
          attributeFilter: Ht,
          errorHandler: zt
        } = pt;
        ! function(tt) {
          dh = tt
        }(zt);
        const Et = Lt({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Xt),
          St = !Ft || window.parent === window;
        let Jt = !1;
        if (!St) try {
          window.parent.document && (Jt = !1)
        } catch (pt) {
          Jt = !0
        }
        if (St && !At) throw new Error("emit function is required");
        if (!St && !Jt) return () => {};
        void 0 !== ut && void 0 === lt.mousemove && (lt.mousemove = ut), uL.reset();
        const tp = !0 === qt ? {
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
          } : void 0 !== ot ? ot : {
            password: !0
          },
          hp = Ah(void 0 !== It && It);
        let Rp;
        ! function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in tt && !tt.NodeList.prototype.forEach && (tt.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in tt && !tt.DOMTokenList.prototype.forEach && (tt.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Ap = 0;
        const bp = new Map;
        let Up, Gp;
        const ep = tt => {
          for (const pt of Nt || []) pt.eventProcessor && (tt = pt.eventProcessor(tt));
          return Ct && !Jt && (tt = Ct(tt)), tt
        };
        ML = (tt, pt) => {
          var ht;
          const Lt = tt;
          if (Lt.timestamp = fh(), !(null === (ht = Zh[0]) || void 0 === ht ? void 0 : ht.isFrozen()) || Lt.type === Ut.FullSnapshot || Lt.type === Ut.IncrementalSnapshot && PL.has(Lt.data.source) || Zh.forEach((tt => tt.unfreeze())), St) null == At || At(ep(Lt), pt);
          else if (Jt) {
            const tt = {
              type: "rrweb",
              event: ep(Lt),
              origin: window.location.origin,
              isCheckout: pt
            };
            window.parent.postMessage(tt, "*")
          }
          if (Lt.type === Ut.FullSnapshot) Rp = Lt, Ap = 0;
          else if (Lt.type === Ut.IncrementalSnapshot) {
            if (Lt.data.source === Gt.Mutation && Lt.data.isAttachIframe) return;
            Ap++, (et && Ap >= et || bt && Lt.timestamp - Rp.timestamp > bt) && CL(!0)
          }
        };
        const kp = tt => {
            if (tt.removes && tt.removes.length > 0) {
              const pt = tt.adds.length > 0 ? new Set(tt.adds.map((tt => tt.node.id))) : null,
                ht = new Set;
              if (tt.adds.length > 0)
                for (const Lt of tt.adds) {
                  const tt = uL.Bbt(Lt.node.id);
                  tt && "IFRAME" === tt.nodeName && ht.add(tt)
                }
              tt.removes.forEach((tt => {
                let {
                  id: Lt
                } = tt;
                if (pt && pt.has(Lt)) return;
                const Rt = rp.getIframeElementById(Lt);
                Rt && ht.has(Rt) ? rp.forgetIframeId(Lt) : (null == Up || Up(Lt), rp.removeIframeById(Lt))
              })), null == Gp || Gp(), rp.cleanupDetachedIframes()
            }
            ML({
              type: Ut.IncrementalSnapshot,
              data: Lt({
                source: Gt.Mutation
              }, tt)
            })
          },
          mp = tt => ML({
            type: Ut.IncrementalSnapshot,
            data: Lt({
              source: Gt.Scroll
            }, tt)
          }),
          Tp = tt => ML({
            type: Ut.IncrementalSnapshot,
            data: Lt({
              source: Gt.CanvasMutation
            }, tt)
          }),
          Op = new XL({
            mutationCb: kp,
            adoptedStyleSheetCb: tt => ML({
              type: Ut.IncrementalSnapshot,
              data: Lt({
                source: Gt.AdoptedStyleSheet
              }, tt)
            }),
            maskAllElementAttributes: Bt,
            maskAttributeFn: Dt
          }),
          rp = new hL({
            mirror: uL,
            mutationCb: kp,
            stylesheetManager: Op,
            recordCrossOriginIframes: Ft,
            wrappedEmit: ML
          });
        for (const Lt of Nt || []) Lt.getMirror && Lt.getMirror({
          nodeMirror: uL,
          crossOriginIframeMirror: rp.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: rp.crossOriginIframeStyleMirror
        });
        const fp = new sL,
          Kp = null == Wt ? void 0 : Wt.configured;
        jL = new lL({
          recordCanvas: gt,
          mutationCb: Tp,
          win: window,
          blockClass: kt,
          blockSelector: mt,
          mirror: uL,
          sampling: lt.canvas,
          dataURLOptions: Et,
          resolutionScale: st,
          canvasMasking: Wt
        });
        const ip = new LL({
          mutationCb: kp,
          scrollCb: mp,
          bypassOptions: {
            blockClass: kt,
            blockSelector: mt,
            maskTextClass: rt,
            maskTextSelector: ft,
            inlineStylesheet: Kt,
            maskInputOptions: tp,
            dataURLOptions: Et,
            maskTextFn: Yt,
            maskInputFn: Qt,
            maskAllElementAttributes: Bt,
            maskAttributeFn: Dt,
            recordCanvas: gt,
            canvasMaskingConfigured: Kp,
            inlineImages: yt,
            sampling: lt,
            slimDOMOptions: hp,
            iframeManager: rp,
            stylesheetManager: Op,
            canvasManager: jL,
            keepIframeSrcFn: wt,
            processedNodeManager: fp,
            attributeFilter: Ht
          },
          mirror: uL
        });
        CL = function() {
          let pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Pt) {
            Vt(it);
            try {
              if (ML({
                  type: Ut.Meta,
                  data: {
                    href: window.location.href,
                    width: qh(),
                    height: ih()
                  }
                }, pt), ht) return;
              null == tt || tt.cancel(), tt = void 0, Op.reset(), ip.init(), Zh.forEach((tt => tt.lock()));
              let Lt = null,
                Rt = [];
              try {
                Lt = function(tt, pt) {
                  const {
                    mirror: ht = new op,
                    blockClass: Lt = "rr-block",
                    blockSelector: Rt = null,
                    maskTextClass: At = "rr-mask",
                    maskTextSelector: bt = null,
                    inlineStylesheet: Ut = !0,
                    inlineImages: Gt = !1,
                    recordCanvas: et = !1,
                    canvasMaskingConfigured: kt,
                    maskAllInputs: mt = !1,
                    maskTextFn: Tt,
                    maskInputFn: Ot,
                    maskAllElementAttributes: rt = !1,
                    maskAttributeFn: ft,
                    slimDOM: Kt = !1,
                    dataURLOptions: it,
                    preserveWhiteSpace: qt,
                    onSerialize: ot,
                    onIframeLoad: It,
                    iframeLoadTimeout: Qt,
                    onIframeListenerRegistered: Yt,
                    onStylesheetLoad: Bt,
                    stylesheetLoadTimeout: Dt,
                    keepIframeSrcFn: Mt = () => !1,
                    maxDepth: Ct,
                    inlineStylesheetBudgetRules: jt
                  } = pt || {}, lt = !0 === mt ? {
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
                  } : !1 === mt ? {
                    password: !0
                  } : mt, Xt = Ah(Kt);
                  Vt(jt);
                  try {
                    return Rh(tt, {
                      doc: tt,
                      mirror: ht,
                      blockClass: Lt,
                      blockSelector: Rt,
                      maskTextClass: At,
                      maskTextSelector: bt,
                      skipChild: !1,
                      inlineStylesheet: Ut,
                      maskInputOptions: lt,
                      maskTextFn: Tt,
                      maskInputFn: Ot,
                      maskAllElementAttributes: rt,
                      maskAttributeFn: ft,
                      slimDOMOptions: Xt,
                      dataURLOptions: it,
                      inlineImages: Gt,
                      recordCanvas: et,
                      canvasMaskingConfigured: kt,
                      preserveWhiteSpace: qt,
                      onSerialize: ot,
                      onIframeLoad: It,
                      iframeLoadTimeout: Qt,
                      onIframeListenerRegistered: Yt,
                      onStylesheetLoad: Bt,
                      stylesheetLoadTimeout: Dt,
                      keepIframeSrcFn: Mt,
                      newlyAddedElement: !1,
                      maxDepth: Ct
                    })
                  } finally {
                    ct()
                  }
                }(document, {
                  mirror: uL,
                  blockClass: kt,
                  blockSelector: mt,
                  maskTextClass: rt,
                  maskTextSelector: ft,
                  inlineStylesheet: Kt,
                  maskAllInputs: tp,
                  inlineStylesheetBudgetRules: it,
                  maskTextFn: Yt,
                  maskInputFn: Qt,
                  maskAllElementAttributes: Bt,
                  maskAttributeFn: Dt,
                  slimDOM: hp,
                  dataURLOptions: Et,
                  recordCanvas: gt,
                  canvasMaskingConfigured: Kp,
                  inlineImages: yt,
                  onSerialize(tt) {
                    Dh(tt, uL) && rp.addIframe(tt), Mh(tt, uL) && Op.trackLinkElement(tt), Ch(tt) && ip.addShadowRoot(jt.shadowRoot(tt), document)
                  },
                  onIframeLoad(tt, pt) {
                    rp.attachIframe(tt, pt), ip.observeAttachShadow(tt)
                  },
                  onIframeListenerRegistered(tt, pt) {
                    rp.registerLoadListenerDisposer(tt, pt)
                  },
                  onStylesheetLoad(tt, pt) {
                    Op.attachLinkElement(tt, pt)
                  },
                  keepIframeSrcFn: wt
                })
              } finally {
                Rt = pp()
              }
              if (ht) return;
              if (!Lt) return console.warn("Failed to snapshot the document");
              if (ML({
                  type: Ut.FullSnapshot,
                  data: {
                    node: Lt,
                    initialOffset: Kh(window)
                  }
                }, pt), ht) return;
              if (Zh.forEach((tt => tt.unlock())), jL.onFullSnapshot(), Rt.length) {
                const pt = function(tt, pt, ht) {
                  let Lt = !1,
                    Rt = null,
                    At = 0,
                    bt = null;
                  const Ut = () => null !== bt || tt.length > At,
                    Gt = () => {
                      const ht = tt[At];
                      tt[At] = null, At += 1, ht && eh((() => {
                        bt = pt.beginDeferredLinkInlining(ht, uL.getId(ht))
                      }))
                    },
                    et = () => {
                      if (!bt) return;
                      const tt = bt;
                      let pt = !0;
                      eh((() => {
                        pt = tt.advance(200)
                      })), pt && (bt = null)
                    },
                    kt = tt => {
                      if (Rt = null, Lt) return;
                      let pt = 0;
                      do {
                        try {
                          bt || Gt(), et()
                        } catch (tt) {
                          null == bt || bt.discard(), bt = null, Lp(1)
                        }
                        pt += 1
                      } while (!Lt && Ut() && (tt ? !tt.didTimeout && tt.timeRemaining() > 5 : 10 > pt));
                      Lt || (Ut() ? Rt = gL(kt) : ht())
                    };
                  return Rt = gL(kt), {
                    cancel() {
                      Lt = !0, null == bt || bt.discard(), bt = null, null == Rt || Rt.cancel(), Rt = null
                    },
                    flush() {
                      if (Lt) return;
                      Lt = !0, null == Rt || Rt.cancel(), Rt = null;
                      let pt = 0,
                        kt = 0;
                      for (; Ut() && 50 > pt;) {
                        bt || Gt();
                        const ht = bt;
                        if (ht)
                          if (Math.floor(ht.remainingRules() / 200) + 1 > 50 - pt) ht.discard(), bt = null, kt += 1;
                          else {
                            try {
                              et()
                            } catch (tt) {
                              null == bt || bt.discard(), bt = null, kt += 1
                            }
                            pt += 1
                          }
                      }
                      if (Ut() || kt > 0) {
                        let pt = kt + (null !== bt ? 1 : 0);
                        for (let ht = At; tt.length > ht; ht++) null !== tt[ht] && (pt += 1);
                        Lp(pt), null == bt || bt.discard(), bt = null
                      }
                      ht()
                    }
                  }
                }(Rt, Op, (() => {
                  tt === pt && (tt = void 0)
                }));
                tt = pt
              }
              Ft && rp.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Op.adoptStyleSheets(document.adoptedStyleSheets, uL.getId(document))
            } finally {
              ct()
            }
          }
        };
        try {
          const pt = [];
          pt.push(Uh("pagehide", (() => {
            try {
              null == tt || tt.flush()
            } catch (pt) {}
            tt = void 0
          }), window));
          for (const tt of ["visibilitychange", "freeze", "resume"]) pt.push(Uh(tt, dt, document));
          Up = tt => {
            const ht = bp.get(tt);
            ht && (ht.forEach((tt => {
              eh(tt);
              const ht = pt.indexOf(tt); - 1 !== ht && pt.splice(ht, 1)
            })), bp.delete(tt))
          }, Gp = () => {
            for (const [pt] of bp) {
              const ht = uL.Bbt(pt);
              if (ht) try {
                ht.contentDocument && ht.contentDocument.defaultView || null == Up || Up(pt)
              } catch (tt) {
                null == Up || Up(pt)
              } else null == Up || Up(pt)
            }
          };
          const At = tt => {
            var pt;
            return vh(Sh)({
              mutationCb: kp,
              mousemoveCb: (tt, pt) => ML({
                type: Ut.IncrementalSnapshot,
                data: {
                  source: pt,
                  positions: tt
                }
              }),
              mouseInteractionCb: tt => ML({
                type: Ut.IncrementalSnapshot,
                data: Lt({
                  source: Gt.MouseInteraction
                }, tt)
              }),
              scrollCb: mp,
              viewportResizeCb: tt => ML({
                type: Ut.IncrementalSnapshot,
                data: Lt({
                  source: Gt.ViewportResize
                }, tt)
              }),
              inputCb: tt => ML({
                type: Ut.IncrementalSnapshot,
                data: Lt({
                  source: Gt.Input
                }, tt)
              }),
              mediaInteractionCb: tt => ML({
                type: Ut.IncrementalSnapshot,
                data: Lt({
                  source: Gt.MediaInteraction
                }, tt)
              }),
              styleSheetRuleCb: tt => ML({
                type: Ut.IncrementalSnapshot,
                data: Lt({
                  source: Gt.StyleSheetRule
                }, tt)
              }),
              styleDeclarationCb: tt => ML({
                type: Ut.IncrementalSnapshot,
                data: Lt({
                  source: Gt.StyleDeclaration
                }, tt)
              }),
              canvasMutationCb: Tp,
              fontCb: tt => ML({
                type: Ut.IncrementalSnapshot,
                data: Lt({
                  source: Gt.Font
                }, tt)
              }),
              selectionCb(tt) {
                ML({
                  type: Ut.IncrementalSnapshot,
                  data: Lt({
                    source: Gt.Selection
                  }, tt)
                })
              },
              customElementCb(tt) {
                ML({
                  type: Ut.IncrementalSnapshot,
                  data: Lt({
                    source: Gt.CustomElement
                  }, tt)
                })
              },
              blockClass: kt,
              ignoreClass: Tt,
              ignoreSelector: Ot,
              maskTextClass: rt,
              maskTextSelector: ft,
              maskInputOptions: tp,
              inlineStylesheet: Kt,
              sampling: lt,
              recordDOM: Pt,
              recordCanvas: gt,
              canvasMaskingConfigured: Kp,
              inlineImages: yt,
              userTriggeredOnInput: vt,
              collectFonts: Zt,
              doc: tt,
              maskInputFn: Qt,
              maskTextFn: Yt,
              maskAllElementAttributes: Bt,
              maskAttributeFn: Dt,
              keepIframeSrcFn: wt,
              blockSelector: mt,
              slimDOMOptions: hp,
              dataURLOptions: Et,
              mirror: uL,
              iframeManager: rp,
              stylesheetManager: Op,
              shadowDomManager: ip,
              processedNodeManager: fp,
              canvasManager: jL,
              ignoreCSSAttributes: xt,
              attributeFilter: Ht,
              plugins: (null == Nt || null === (pt = Nt.filter((tt => tt.observer))) || void 0 === pt ? void 0 : pt.map((tt => ({
                name: tt.name,
                observer: tt.observer,
                options: tt.options,
                callback: pt => ML({
                  type: Ut.Plugin,
                  data: {
                    plugin: tt.name,
                    payload: pt
                  }
                })
              })))) || []
            }, Mt)
          };
          rp.addLoadListener((tt => {
            try {
              const ht = uL.getId(tt),
                Lt = At(tt.contentDocument);
              if ("function" == typeof Lt && (pt.push(Lt), -1 !== ht)) {
                let tt = bp.get(ht);
                tt || (tt = new Set, bp.set(ht, tt)), tt.add(Lt)
              }
            } catch (pt) {
              console.warn(pt)
            }
          })), rp.addPageHideListener((tt => {
            const pt = uL.getId(tt);
            null == Up || Up(pt), xh(tt)
          }));
          let bt = -1;
          const et = tt => ML({
              type: Ut.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: tt
              }
            }),
            it = () => {
              var tt, pt, ht, Lt;
              const Rt = document,
                At = null !== (tt = null !== (pt = null !== (ht = null !== (Lt = Rt.fullscreenElement) && void 0 !== Lt ? Lt : Rt.webkitFullscreenElement) && void 0 !== ht ? ht : Rt.mozFullScreenElement) && void 0 !== pt ? pt : Rt.msFullscreenElement) && void 0 !== tt ? tt : null,
                Ut = At ? uL.getId(At) : -1;
              Ut !== bt && (-1 !== bt && et({
                id: bt,
                enter: !1
              }), bt = Ut, -1 !== Ut && et({
                id: Ut,
                enter: !0
              }))
            },
            qt = () => {
              if (ht || Rt) return;
              if (Rt = !0, CL(), ht) return;
              const tt = At(document);
              ht ? "function" == typeof tt && kh([tt]) : ("function" == typeof tt && pt.push(tt), pt.push(Uh("fullscreenchange", it)), pt.push(Uh("webkitfullscreenchange", it)), pt.push(Uh("mozfullscreenchange", it)), pt.push(Uh("MSFullscreenChange", it)), dL = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? qt() : (pt.push(Uh("DOMContentLoaded", (() => {
            ML({
              type: Ut.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === nt && setTimeout(qt, 0)
          }))), pt.push(Uh("load", (() => {
            ML({
              type: Ut.Load,
              data: {}
            }), "load" === nt && qt()
          }), window))), () => {
            ht = !0;
            try {
              null == tt || tt.flush()
            } catch (pt) {}
            tt = void 0, kh(pt), fp.destroy(), rp.removeLoadListener(), rp.destroy(), bp.clear(), ip.reset(), uL.reset(), dL = !1, dh = void 0
          }
        } catch (pt) {
          console.warn(pt)
        }
      }
      FL.addCustomEvent = (tt, pt) => {
        if (!dL) throw new Error("please add custom event after start recording");
        ML({
          type: Ut.Custom,
          data: {
            tag: tt,
            payload: pt
          }
        })
      }, FL.freezePage = () => {
        Zh.forEach((tt => tt.freeze()))
      }, FL.takeFullSnapshot = tt => {
        if (!dL) throw new Error("please take full snapshot after start recording");
        CL(tt)
      }, FL.isRecording = () => dL, FL.mirror = uL, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var nL = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${nL.source}`, "i"), new RegExp(nL.source, "gi"), "0".repeat(32), "0".repeat(16);
      var vL = Object.create(null);

      function ZL(tt) {
        return ZL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        }, ZL(tt)
      }

      function yL(tt, pt, ht) {
        return (pt = function(tt) {
          var pt = function(tt) {
            if ("object" != ZL(tt) || !tt) return tt;
            var pt = tt[Symbol.toPrimitive];
            if (void 0 !== pt) {
              var ht = pt.call(tt, "string");
              if ("object" != ZL(ht)) return ht;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(tt)
          }(tt);
          return "symbol" == ZL(pt) ? pt : pt + ""
        }(pt)) in tt ? Object.defineProperty(tt, pt, {
          value: ht,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : tt[pt] = ht, tt
      }
      vL.Node = Object.create(null), vL.ShadowRoot = Object.create(null), vL.MutationObserver = Object.create(null), vL.Element = Object.create(null);
      var NL = class {
          constructor(tt) {
            yL(this, "fileName", void 0), yL(this, "functionName", void 0), yL(this, "lineNumber", void 0), yL(this, "columnNumber", void 0), this.fileName = tt.fileName || "", this.functionName = tt.functionName || "", this.lineNumber = tt.lineNumber, this.columnNumber = tt.columnNumber
          }
          toString() {
            const tt = this.lineNumber || "",
              pt = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${tt}:${pt})` : `${this.fileName}:${tt}:${pt}`
          }
        },
        wL = /(^|@)\S+:\d+/,
        xL = /^\s*at .*(\S+:\d+|\(native\))/m,
        HL = /^(eval@)?(\[native code])?$/,
        VL = {
          parse(tt) {
            return tt ? void 0 !== tt.stacktrace || void 0 !== tt["opera#sourceloc"] ? this.parseOpera(tt) : tt.stack && tt.stack.match(xL) ? this.parseV8OrIE(tt) : tt.stack ? this.parseFFOrSafari(tt) : [] : []
          },
          extractLocation(tt) {
            if (-1 === tt.indexOf(":")) return [tt];
            const pt = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(tt.replace(/[()]/g, ""));
            if (!pt) throw new Error(`Cannot parse given url: ${tt}`);
            return [pt[1], pt[2] || void 0, pt[3] || void 0]
          },
          parseV8OrIE(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !!tt.match(xL)
            }), this).map((function(tt) {
              tt.indexOf("(eval ") > -1 && (tt = tt.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let pt = tt.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const ht = pt.match(/ (\((.+):(\d+):(\d+)\)$)/);
              pt = ht ? pt.replace(ht[0], "") : pt;
              const Lt = pt.split(/\s+/).slice(1),
                Rt = this.extractLocation(ht ? ht[1] : Lt.pop());
              return new NL({
                functionName: Lt.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Rt[0]) > -1 ? void 0 : Rt[0],
                lineNumber: Rt[1],
                columnNumber: Rt[2]
              })
            }), this)
          },
          parseFFOrSafari(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !tt.match(HL)
            }), this).map((function(tt) {
              if (tt.indexOf(" > eval") > -1 && (tt = tt.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === tt.indexOf("@") && -1 === tt.indexOf(":")) return new NL({
                functionName: tt
              });
              {
                const pt = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  ht = tt.match(pt),
                  Lt = ht && ht[1] ? ht[1] : void 0,
                  Rt = this.extractLocation(tt.replace(pt, ""));
                return new NL({
                  functionName: Lt,
                  fileName: Rt[0],
                  lineNumber: Rt[1],
                  columnNumber: Rt[2]
                })
              }
            }), this)
          },
          parseOpera(tt) {
            return !tt.stacktrace || tt.message.indexOf("\n") > -1 && tt.message.split("\n").length > tt.stacktrace.split("\n").length ? this.parseOpera9(tt) : tt.stack ? this.parseOpera11(tt) : this.parseOpera10(tt)
          },
          parseOpera9(tt) {
            const pt = /Line (\d+).*script (?:in )?(\S+)/i,
              ht = tt.message.split("\n"),
              Lt = [];
            for (let Rt = 2, At = ht.length; At > Rt; Rt += 2) {
              const tt = pt.exec(ht[Rt]);
              tt && Lt.push(new NL({
                fileName: tt[2],
                lineNumber: parseFloat(tt[1])
              }))
            }
            return Lt
          },
          parseOpera10(tt) {
            const pt = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              ht = tt.stacktrace.split("\n"),
              Lt = [];
            for (let Rt = 0, At = ht.length; At > Rt; Rt += 2) {
              const tt = pt.exec(ht[Rt]);
              tt && Lt.push(new NL({
                functionName: tt[3] || void 0,
                fileName: tt[2],
                lineNumber: parseFloat(tt[1])
              }))
            }
            return Lt
          },
          parseOpera11(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !!tt.match(wL) && !tt.match(/^Error created at/)
            }), this).map((function(tt) {
              const pt = tt.split("@"),
                ht = this.extractLocation(pt.pop());
              return new NL({
                functionName: (pt.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: ht[0],
                lineNumber: ht[1],
                columnNumber: ht[2]
              })
            }), this)
          }
        };

      function cL(tt) {
        if (!tt || !tt.outerHTML) return "";
        let pt = "";
        for (; tt.parentElement;) {
          let ht = tt.localName;
          if (!ht) break;
          ht = ht.toLowerCase();
          const Lt = tt.parentElement,
            Rt = [];
          if (Lt.children && Lt.children.length > 0)
            for (let tt = 0; Lt.children.length > tt; tt++) {
              const pt = Lt.children[tt];
              pt.localName && pt.localName.toLowerCase && pt.localName.toLowerCase() === ht && Rt.push(pt)
            }
          Rt.length > 1 && (ht += `:eq(${Rt.indexOf(tt)})`), pt = ht + (pt ? ">" + pt : ""), tt = Lt
        }
        return pt
      }

      function zL(tt) {
        return Array.isArray(tt)
      }

      function aL(tt) {
        return "object" == typeof tt && null !== tt && !zL(tt)
      }

      function EL(tt, pt) {
        if (0 === pt) return !0;
        const ht = Object.keys(tt);
        for (const Lt of ht)
          if (aL(tt[Lt]) && EL(tt[Lt], pt - 1)) return !0;
        return !1
      }

      function SL(tt, pt) {
        const ht = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(ht, pt);
        const Lt = [],
          Rt = [];
        return JSON.stringify(tt, (function(tt, pt) {
          if (Lt.length > 0) {
            const ht = Lt.indexOf(this);
            ~ht ? Lt.splice(ht + 1) : Lt.push(this), ~ht ? Rt.splice(ht, 1 / 0, tt) : Rt.push(tt), ~Lt.indexOf(pt) && (pt = Lt[0] === pt ? "[Circular ~]" : "[Circular ~." + Rt.slice(0, Lt.indexOf(pt)).join(".") + "]")
          } else Lt.push(pt);
          if (null === pt) return pt;
          if (void 0 === pt) return "undefined";
          if (aL(At = pt) && Object.keys(At).length > ht.numOfKeysLimit || "function" == typeof At || aL(At) && EL(At, ht.depthOfLimit)) return function(tt) {
            let pt = tt.toString();
            return ht.stringLengthLimit && pt.length > ht.stringLengthLimit && (pt = `${pt.slice(0,ht.stringLengthLimit)}...`), pt
          }(pt);
          var At;
          if ("bigint" == typeof pt) return pt.toString() + "n";
          if (pt instanceof Event) {
            const tt = {};
            for (const ht in pt) {
              const Lt = pt[ht];
              tt[ht] = zL(Lt) ? cL(Lt.length ? Lt[0] : null) : Lt
            }
            return tt
          }
          return pt instanceof Node ? pt instanceof HTMLElement ? pt ? pt.outerHTML : "" : pt.nodeName : pt instanceof Error ? pt.stack ? pt.stack + "\nEnd of stack for Error object" : pt.name + ": " + pt.message : pt
        }))
      }
      var JL = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function tR(tt, pt, ht) {
        const Lt = ht ? Object.assign({}, JL, ht) : JL,
          Rt = Lt.logger;
        if (!Rt) return () => {};
        let At;
        At = "string" == typeof Rt ? pt[Rt] : Rt;
        let bt = 0,
          Ut = !1,
          Gt = !0;
        const et = [];
        if (Lt.level.includes("error")) {
          const ht = pt => {
            const ht = pt.message;
            tt({
              level: "error",
              trace: VL.parse(pt.error).map((tt => tt.toString())),
              payload: [SL(ht, Lt.stringifyOptions)]
            })
          };
          pt.addEventListener("error", ht), et.push((() => {
            pt.removeEventListener("error", ht)
          }));
          const Rt = pt => {
            let ht, Rt;
            pt.reason instanceof Error ? (ht = pt.reason, Rt = [SL(`Uncaught (in promise) ${ht.name}: ${ht.message}`, Lt.stringifyOptions)]) : (ht = new Error, Rt = [SL("Uncaught (in promise)", Lt.stringifyOptions), SL(pt.reason, Lt.stringifyOptions)]), tt({
              level: "error",
              trace: VL.parse(ht).map((tt => tt.toString())),
              payload: Rt
            })
          };
          pt.addEventListener("unhandledrejection", Rt), et.push((() => {
            pt.removeEventListener("unhandledrejection", Rt)
          }))
        }
        for (const mt of Lt.level) et.push(kt(At, mt));
        return () => {
          Gt = !1, et.forEach((tt => tt()))
        };

        function kt(pt, ht) {
          return pt[ht] ? function(Rt, At) {
            try {
              if (!(At in Rt)) return () => {};
              const et = Rt[At],
                kt = {
                  next: et
                },
                mt = (Rt => function() {
                  for (var At = arguments.length, et = new Array(At), kt = 0; kt < At; kt++) et[kt] = arguments[kt];
                  if (Rt.apply(pt, et), Gt && !("assert" === ht && et[0] || Ut)) {
                    Ut = !0;
                    try {
                      const pt = VL.parse(new Error).map((tt => tt.toString())).splice(1),
                        Rt = ("assert" === ht ? et.slice(1) : et).map((tt => SL(tt, Lt.stringifyOptions)));
                      bt++, Lt.lengthThreshold > bt ? tt({
                        level: ht,
                        trace: pt,
                        payload: Rt
                      }) : bt === Lt.lengthThreshold && tt({
                        level: "warn",
                        trace: [],
                        payload: [SL("The number of log records reached the threshold.")]
                      })
                    } catch (tt) {
                      Rt.apply(pt, ["rrweb logger error:", tt, ...et])
                    } finally {
                      Ut = !1
                    }
                  }
                })((function() {
                  for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
                  return kt.next.apply(this, pt)
                }));
              return "function" == typeof mt && (mt.prototype = mt.prototype || {}, Object.defineProperties(mt, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: et
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: kt
                }
              })), Rt[At] = mt, () => {
                if (Rt[At] === mt) return void(Rt[At] = kt.next);
                const tt = tt => {
                  var pt;
                  return "function" == typeof tt ? null !== (pt = tt.__rrweb_layer__) && void 0 !== pt ? pt : tt.__posthog_layer__ : void 0
                };
                let pt = Rt[At],
                  ht = tt(pt);
                for (; ht;) {
                  if (ht.next === mt) return void(ht.next = kt.next);
                  pt = ht.next, ht = tt(pt)
                }
              }
            } catch (tt) {
              return () => {}
            }
          }(pt, ht) : () => {}
        }
      }
      const pR = "u" > typeof window ? window : void 0,
        hR = "u" > typeof globalThis ? globalThis : pR,
        LR = null == hR ? void 0 : hR.document,
        RR = null == hR ? void 0 : hR.location;
      null != hR && hR.XMLHttpRequest && new hR.XMLHttpRequest;
      const AR = "undefined" != typeof globalThis ? globalThis : pR;
      AR && "undefined" == typeof self && (AR.self = AR), AR && "undefined" == typeof File && (AR.File = function() {});
      const bR = null != pR ? pR : {},
        UR = Object.prototype,
        GR = UR.hasOwnProperty,
        eR = UR.toString,
        kR = Array.isArray || function(tt) {
          return "[object Array]" === eR.call(tt)
        },
        mR = tt => "function" == typeof tt,
        TR = tt => tt === Object(tt) && !kR(tt),
        OR = tt => void 0 === tt,
        rR = tt => "[object String]" == eR.call(tt),
        fR = tt => null === tt,
        KR = tt => OR(tt) || fR(tt),
        iR = tt => "[object Number]" == eR.call(tt) && tt == tt,
        qR = tt => "[object Boolean]" === eR.call(tt),
        oR = tt => tt instanceof FormData;

      function IR(tt, pt, ht, Lt, Rt) {
        return pt > ht && (Lt.warn("min cannot be greater than max."), pt = ht), iR(tt) ? tt > ht ? (Lt.warn(" cannot be  greater than max: " + ht + ". Using max value instead."), ht) : pt > tt ? (Lt.warn(" cannot be less than min: " + pt + ". Using min value instead."), pt) : tt : (Lt.warn(" must be a number. using max or fallback. max: " + ht + ", fallback: " + Rt), IR(null != Rt ? Rt : ht, pt, ht, Lt))
      }
      var QR = class {
        constructor(tt) {
          this.C = {}, this.I = tt.I, this.R = IR(tt.bucketSize, 0, 100, tt.A), this.$ = IR(tt.refillRate, 0, this.R, tt.A), this.O = IR(tt.refillInterval, 0, 864e5, tt.A)
        }
        F(tt, pt) {
          const ht = Math.floor((pt - tt.lastAccess) / this.O);
          ht > 0 && (tt.tokens = Math.min(tt.tokens + ht * this.$, this.R), tt.lastAccess = tt.lastAccess + ht * this.O)
        }
        consumeRateLimit(tt) {
          var pt;
          const ht = Date.now(),
            Lt = String(tt);
          let Rt = this.C[Lt];
          return Rt ? this.F(Rt, ht) : (Rt = {
            tokens: this.R,
            lastAccess: ht
          }, this.C[Lt] = Rt), 0 === Rt.tokens || (Rt.tokens--, 0 === Rt.tokens && (null === (pt = this.I) || void 0 === pt || pt.call(this, tt)), 0 === Rt.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function YR(tt) {
        return tt ? tt.split("#")[0] : tt
      }
      const BR = "NativeGzipValidationError";
      let DR;
      const MR = tt => {
          throw function(tt, pt) {
            const ht = new Error(pt);
            try {
              Object.defineProperty(ht, "name", {
                value: tt,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (tt) {}
            return ht
          }(BR, `Native gzip produced invalid output: ${tt}`)
        },
        CR = (jR = At((function*(tt, pt) {
          18 > tt.size && MR("too-short");
          const ht = new Uint8Array(yield tt.slice(0, 10).arrayBuffer());
          var Lt;
          (2 > (Lt = ht).length || 31 !== Lt[0] || 139 !== Lt[1] || 8 !== ht[2]) && MR("invalid-header");
          const Rt = new DataView(yield tt.slice(tt.size - 8).arrayBuffer());
          Rt.getUint32(0, !0) !== (tt => {
            const pt = (() => {
              if (DR) return DR;
              DR = [];
              for (let tt = 0; 256 > tt; tt++) {
                let pt = tt;
                for (let tt = 0; 8 > tt; tt++) pt = 1 & pt ? 3988292384 ^ pt >>> 1 : pt >>> 1;
                DR[tt] = pt >>> 0
              }
              return DR
            })();
            let ht = 4294967295;
            for (let Lt = 0; tt.length > Lt; Lt++) ht = pt[255 & (ht ^ tt[Lt])] ^ ht >>> 8;
            return (4294967295 ^ ht) >>> 0
          })(pt) && MR("invalid-crc");
          const At = pt.length >>> 0;
          Rt.getUint32(4, !0) !== At && MR("invalid-size")
        })), function(tt, pt) {
          return jR.apply(this, arguments)
        });
      var jR;

      function lR() {
        return lR = At((function*(tt) {
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            ht = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const pt = (new TextEncoder).encode(tt),
              ht = new globalThis.CompressionStream("gzip"),
              Rt = ht.writable.getWriter(),
              bt = Rt.write(pt).then((() => Rt.close())).catch((Lt = At((function*(tt) {
                try {
                  yield Rt.abort(tt)
                } catch (tt) {}
                throw tt
              })), function(tt) {
                return Lt.apply(this, arguments)
              })),
              Ut = new Response(ht.readable).blob(),
              [Gt] = yield Promise.all([Ut, bt]);
            return yield CR(Gt, pt), Gt
          } catch (tt) {
            if (null == ht ? void 0 : ht.rethrow) throw tt;
            return pt && console.error("Failed to gzip compress data", tt), null
          }
          var Lt
        })), lR.apply(this, arguments)
      }
      const XR = "0.9.4",
        sR = {
          DEBUG: !1,
          LIB_VERSION: XR,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: XR
        },
        dR = function(tt) {
          let {
            debugEnabled: pt
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const ht = {
            N(ht) {
              let Lt;
              try {
                Lt = typeof window > "u" ? void 0 : window
              } catch (tt) {
                return
              }
              for (var Rt = arguments.length, At = new Array(Rt > 1 ? Rt - 1 : 0), bt = 1; bt < Rt; bt++) At[bt - 1] = arguments[bt];
              Lt && (sR.DEBUG || Lt.POSTHOG_DEBUG || pt) && !OR(Lt.console) && Lt.console && ("__rrweb_original__" in Lt.console[ht] ? Lt.console[ht].__rrweb_original__ : Lt.console[ht])(tt, ...At)
            },
            debug() {
              for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
              ht.N("debug", ...pt)
            },
            info() {
              for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
              ht.N("log", ...pt)
            },
            warn() {
              for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
              ht.N("warn", ...pt)
            },
            error() {
              for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
              ht.N("error", ...pt)
            },
            critical() {
              for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
              console.error(tt, ...ht)
            },
            uninitializedWarning(tt) {
              ht.error(`You must initialize PostHog before calling ${tt}`)
            },
            createLogger: (pt, ht) => dR(`${tt} ${pt}`, ht)
          };
          return ht
        },
        WR = dR("[PostHog.js]"),
        uR = WR.createLogger;

      function PR(tt, pt) {
        if (!KR(tt))
          if (kR(tt)) tt.forEach(pt);
          else if (oR(tt)) tt.forEach(((tt, ht) => pt(tt, ht)));
        else
          for (const ht in tt) GR.call(tt, ht) && pt(tt[ht], ht)
      }

      function gR(tt, pt, ht, Lt) {
        const {
          capture: Rt = !1,
          passive: At = !0
        } = null != Lt ? Lt : {};
        null == tt || tt.addEventListener(pt, ht, {
          capture: Rt,
          passive: At
        })
      }
      const FR = ["localhost", "127.0.0.1"],
        nR = tt => {
          const pt = null == LR ? void 0 : LR.createElement("a");
          return OR(pt) ? null : (pt.href = tt, pt)
        },
        vR = () => {},
        ZR = tt => {
          var pt;
          if (mR(tt)) return null !== (pt = tt.__posthog_layer__) && void 0 !== pt ? pt : tt.__rrweb_layer__
        };

      function yR(tt, pt, ht) {
        try {
          if (!(pt in tt)) return vR;
          const Lt = {
              next: tt[pt]
            },
            Rt = ht((function() {
              for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
              return Lt.next.apply(this, pt)
            }));
          return mR(Rt) && (Rt.prototype = Rt.prototype || {}, Object.defineProperties(Rt, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Lt
            }
          })), tt[pt] = Rt, () => {
            if (tt[pt] === Rt) return void(tt[pt] = Lt.next);
            let ht = tt[pt],
              At = ZR(ht);
            for (; At;) {
              if (At.next === Rt) return void(At.next = Lt.next);
              ht = At.next, At = ZR(ht)
            }
          }
        } catch (tt) {
          return vR
        }
      }

      function NR(tt, pt) {
        var ht;
        const Lt = function(tt) {
            try {
              return "string" == typeof tt ? new URL(tt).hostname : "url" in tt ? new URL(tt.url).hostname : tt.hostname
            } catch (tt) {
              return null
            }
          }(tt),
          Rt = {
            hostname: Lt,
            isHostDenied: !1
          };
        if (!(null === (ht = pt.payloadHostDenyList) || void 0 === ht ? void 0 : ht.length) || !(null == Lt ? void 0 : Lt.trim().length)) return Rt;
        for (const At of pt.payloadHostDenyList)
          if (Lt.endsWith(At)) return {
            hostname: Lt,
            isHostDenied: !0
          };
        return Rt
      }

      function wR(tt) {
        var pt;
        const ht = null == pR || null === (pt = pR.location) || void 0 === pt ? void 0 : pt.href;
        return OR(ht) ? void 0 : function(tt, pt) {
          var ht;
          const Lt = null == tt || null === (ht = tt.config) || void 0 === ht ? void 0 : ht.get_current_url;
          if (!mR(Lt)) return pt;
          try {
            const tt = Lt(pt);
            return rR(tt) && tt ? tt : pt
          } catch (tt) {
            return WR.error("Error in get_current_url, falling back to window.location.href", tt), pt
          }
        }(tt, ht)
      }
      const xR = "$stored_person_properties",
        HR = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        VR = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        cR = [16, 15, 14, 13],
        zR = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        aR = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        ER = /[0-9A-Za-z_]/;

      function SR(tt) {
        let pt = 0,
          ht = !1;
        for (let Lt = tt.length - 1; Lt >= 0; Lt--) {
          let Rt = tt.charCodeAt(Lt) - 48;
          ht && (Rt *= 2, Rt > 9 && (Rt -= 9)), pt += Rt, ht = !ht
        }
        return pt % 10 == 0
      }
      const JR = 1e6;

      function tA(tt) {
        var pt;
        return Math.min(JR, null !== (pt = tt.payloadSizeLimitBytes) && void 0 !== pt ? pt : JR)
      }
      const pA = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: tt => tt,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: JR,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        hA = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        LA = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        RA = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        AA = tt => {
          KR(tt) || PR(Object.keys(tt), (pt => {
            (tt => {
              const pt = tt.toLowerCase();
              return hA.includes(pt) || RA.some((tt => pt.includes(tt)))
            })(pt) && (tt[pt] = "redacted")
          }))
        },
        bA = ["/s/", "/e/", "/i/"];

      function UA(tt, pt, ht, Lt) {
        if (KR(tt)) return tt;
        let Rt = (null == pt ? void 0 : pt["content-length"]) || function(tt) {
          return new Blob([tt]).size
        }(tt);
        return rR(Rt) && (Rt = parseInt(Rt)), Rt > ht ? `[SessionRecording] ${Lt} body too large to record (${Rt} bytes)` : tt
      }

      function GA(tt, pt) {
        if (KR(tt)) return tt;
        let ht = tt;
        return function(tt) {
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (KR(tt)) return !1;
          if (rR(tt)) {
            if (tt = tt.trim(), pt ? HR.test((tt || "").replace(/[- ]/g, "")) : function(tt) {
                let pt;
                for (VR.lastIndex = 0; pt = VR.exec(tt);) {
                  const tt = pt[2];
                  if (!tt) continue;
                  const ht = tt.replace(/[- ]/g, "");
                  for (let pt = 0; ht.length > pt; pt++)
                    for (const tt of cR) {
                      const Lt = pt + tt;
                      if (ht.length >= Lt) {
                        const tt = ht.slice(pt, Lt);
                        if (HR.test(tt) && SR(tt)) return !0
                      }
                    }
                }
                return !1
              }(tt)) return !1;
            if (pt ? zR.test(tt) : function(tt) {
                let pt;
                for (aR.lastIndex = 0; pt = aR.exec(tt);) {
                  const tt = pt[1],
                    ht = pt[3];
                  if (!(tt && ht && ER.test(tt) && ER.test(ht))) return !0
                }
                return !1
              }(tt)) return !1
          }
          return !0
        }(ht, !1) || (ht = "[SessionRecording] " + pt + " body redacted"), PR(LA, (tt => {
          (null == ht ? void 0 : ht.length) && -1 !== (null == ht ? void 0 : ht.indexOf(tt)) && (ht = "[SessionRecording] " + pt + " body redacted as might contain: " + tt)
        })), ht
      }
      const eA = new WeakSet,
        kA = uR("[Recorder]"),
        mA = tt => "navigation" === tt.entryType,
        TA = tt => "resource" === tt.entryType,
        OA = () => {};

      function rA(tt, pt) {
        var ht;
        return mA(pt) && "complete" === (null === (ht = tt.document) || void 0 === ht ? void 0 : ht.readyState) && pt.loadEventEnd > 0
      }

      function fA(tt, pt) {
        return pt.recordInitialRequests ? tt.performance.getEntries().filter((ht => rA(tt, ht) || TA(ht) && pt.initiatorTypes.includes(ht.initiatorType))) : pt.performanceEntryTypeToObserve.includes("navigation") ? function(tt) {
          var pt;
          return "complete" !== (null === (pt = tt.document) || void 0 === pt ? void 0 : pt.readyState) ? [] : tt.performance.getEntriesByType("navigation").filter((pt => rA(tt, pt)))
        }(tt) : []
      }

      function KA(tt, pt) {
        return !!pt && (qR(pt) || pt[tt])
      }

      function iA(tt) {
        if ("undefined" == typeof Request) return !1;
        if (tt instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(tt)
        } catch (tt) {
          return !1
        }
      }
      const qA = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function oA(tt) {
        let {
          type: pt,
          recordBody: ht,
          headers: Lt,
          url: Rt
        } = tt;

        function At(tt) {
          const pt = Object.keys(Lt).find((tt => "content-type" === tt.toLowerCase())),
            ht = pt && Lt[pt];
          return tt.some((tt => null == ht ? void 0 : ht.toLowerCase().includes(tt)))
        }
        if (!ht) return !1;
        if (function tt(pt) {
            try {
              return "string" == typeof pt ? pt.startsWith("blob:") : pt instanceof URL ? "blob:" === pt.protocol : !!iA(pt) && tt(pt.url)
            } catch (tt) {
              return !1
            }
          }(Rt)) return !1;
        if (At(qA)) return !1;
        if (qR(ht)) return !0;
        if (kR(ht)) return At(ht);
        const bt = ht[pt];
        return qR(bt) ? bt : At(bt)
      }

      function IA(tt, pt, ht, Lt, Rt) {
        return QA.apply(this, arguments)
      }

      function QA() {
        return QA = At((function*(tt, pt, ht, Lt, Rt) {
          let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (At > 10) return kA.warn("Failed to get performance entry for request", {
            url: ht,
            initiatorType: pt
          }), null;
          const bt = function(tt, pt) {
            for (let ht = tt.length - 1; ht >= 0; ht -= 1)
              if (pt(tt[ht])) return tt[ht]
          }(tt.performance.getEntriesByName(ht), (tt => TA(tt) && tt.initiatorType === pt && (OR(Lt) || tt.startTime >= Lt) && (OR(Rt) || Rt >= tt.startTime)));
          return bt || (yield new Promise((tt => setTimeout(tt, 50 * At))), IA(tt, pt, ht, Lt, Rt, At + 1))
        })), QA.apply(this, arguments)
      }

      function YA(tt) {
        let {
          body: pt,
          options: ht,
          url: Lt
        } = tt;
        if (KR(pt)) return null;
        const {
          hostname: Rt,
          isHostDenied: At
        } = NR(Lt, ht);
        if (At) return Rt + " is in deny list";
        if (rR(pt)) return pt;
        if ((tt => "u" > typeof Document && tt instanceof Document)(pt)) return pt.textContent;
        if (oR(pt)) return function(tt) {
          let pt, ht, Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Rt = [];
          return PR(tt, (function(tt, Lt) {
            OR(tt) || OR(Lt) || "undefined" === Lt || (pt = encodeURIComponent((tt => tt instanceof File)(tt) ? tt.name : tt.toString()), ht = encodeURIComponent(Lt), Rt[Rt.length] = ht + "=" + pt)
          })), Rt.join(Lt)
        }(pt);
        if (TR(pt)) try {
          return JSON.stringify(pt)
        } catch (pt) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(pt)
      }

      function BA(tt, pt) {
        let {
          entry: ht,
          method: Rt,
          status: At,
          networkRequest: bt,
          isInitial: Ut,
          start: Gt,
          end: et,
          url: kt,
          initiatorType: mt
        } = pt;
        Gt = ht ? ht.startTime : Gt, et = ht ? ht.responseEnd : et;
        const Tt = Math.floor(Date.now() - tt.performance.now()),
          Ot = Math.floor(Tt + (Gt || 0)),
          rt = [Lt(Lt({}, ht ? JSON.parse(JSON.stringify(ht.toJSON())) : {
            name: kt
          }), {}, {
            startTime: OR(Gt) ? void 0 : Math.round(Gt),
            endTime: OR(et) ? void 0 : Math.round(et),
            timeOrigin: Tt,
            timestamp: Ot,
            method: Rt,
            initiatorType: mt || (ht ? ht.initiatorType : void 0),
            status: At,
            requestHeaders: bt.requestHeaders,
            requestBody: bt.requestBody,
            responseHeaders: bt.responseHeaders,
            responseBody: bt.responseBody,
            isInitial: Ut
          })];
        if ((tt => !fR(tt) && ("navigation" === tt.entryType || "resource" === tt.entryType))(ht))
          for (const Lt of ht.serverTiming || []) rt.push({
            timeOrigin: Tt,
            timestamp: Ot,
            startTime: Math.round(ht.startTime),
            name: Lt.name,
            duration: Lt.duration,
            entryType: "serverTiming"
          });
        return rt
      }
      const DA = ["video/", "audio/"];

      function MA(tt) {
        return TR(tt) && mR(tt.getReader) && mR(tt.tee)
      }
      const CA = "[SessionReplay] Timeout while trying to read body",
        jA = "[SessionReplay] Failed to read body";

      function lA(tt) {
        return `${jA}: ${tt}`
      }

      function XA(tt) {
        return `[SessionReplay] Body too large to record (> ${tt} bytes)`
      }

      function sA(tt, pt) {
        if (!pt.streamNetworkBody) return function(tt) {
          return new Promise((pt => {
            const ht = setTimeout((() => pt(CA)), 500);
            try {
              tt.clone().text().then((tt => pt(tt)), (tt => pt(lA(tt)))).finally((() => clearTimeout(ht)))
            } catch (tt) {
              clearTimeout(ht), pt(jA)
            }
          }))
        }(tt);
        const ht = tA(pt);
        return function(tt, pt) {
          try {
            var ht, Lt;
            const Rt = null === (ht = tt.headers) || void 0 === ht || null === (Lt = ht.get) || void 0 === Lt ? void 0 : Lt.call(ht, "content-length");
            if (!Rt) return !1;
            const At = parseInt(Rt, 10);
            return Number.isFinite(At) && At > pt
          } catch (tt) {
            return !1
          }
        }(tt, ht) ? Promise.resolve(XA(ht)) : function(tt, pt) {
          return new Promise((ht => {
            let Lt, Rt = !1;

            function At() {
              try {
                null == Lt || Lt.cancel().catch((() => {}))
              } catch (tt) {}
            }

            function bt(tt) {
              Rt || (Rt = !0, clearTimeout(Ut), At(), ht(tt))
            }
            const Ut = setTimeout((() => bt(CA)), 500);
            let Gt;
            try {
              Gt = tt.clone()
            } catch (tt) {
              return void bt(jA)
            }
            const et = Gt.body;
            if (!MA(et) || "undefined" == typeof TextDecoder) {
              try {
                Gt.text().then((tt => bt(tt)), (tt => bt(lA(tt))))
              } catch (tt) {
                bt(jA)
              }
              return
            }
            try {
              Lt = et.getReader()
            } catch (tt) {
              return void bt(jA)
            }
            const kt = [];
            let mt = 0;
            ! function tt() {
              Lt.read().then((ht => {
                let {
                  done: Lt,
                  value: Ut
                } = ht;
                if (Rt) At();
                else if (Lt) bt((new TextDecoder).decode(function(tt, pt) {
                  const ht = new Uint8Array(pt);
                  let Lt = 0;
                  for (const Rt of tt) ht.set(Rt, Lt), Lt += Rt.byteLength;
                  return ht
                }(kt, mt)));
                else {
                  if (Ut) {
                    if (mt + Ut.byteLength > pt) return void bt(XA(pt));
                    mt += Ut.byteLength, kt.push(Ut)
                  }
                  tt()
                }
              }), (tt => bt(lA(tt))))
            }()
          }))
        }(tt, ht)
      }

      function dA(tt) {
        return WA.apply(this, arguments)
      }

      function WA() {
        return (WA = At((function*(tt) {
          let {
            r: pt,
            options: ht,
            url: Lt
          } = tt;
          const {
            hostname: Rt,
            isHostDenied: At
          } = NR(Lt, ht);
          return At ? Promise.resolve(Rt + " is in deny list") : sA(pt, ht)
        }))).apply(this, arguments)
      }

      function uA(tt) {
        return PA.apply(this, arguments)
      }

      function PA() {
        return (PA = At((function*(tt) {
          let {
            r: pt,
            options: ht,
            url: Lt
          } = tt;
          const Rt = function(tt) {
            let {
              r: pt,
              options: ht,
              url: Lt
            } = tt;
            var Rt;
            if ("chunked" === pt.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const At = null === (Rt = pt.headers.get("Content-Type")) || void 0 === Rt ? void 0 : Rt.toLowerCase(),
              bt = DA.some((tt => null == At ? void 0 : At.startsWith(tt)));
            if (At && bt) return `Content-Type ${At} is not supported`;
            const {
              hostname: Ut,
              isHostDenied: Gt
            } = NR(Lt, ht);
            return Gt ? Ut + " is in deny list" : null
          }({
            r: pt,
            options: ht,
            url: Lt
          });
          return fR(Rt) ? sA(pt, ht) : Promise.resolve(Rt)
        }))).apply(this, arguments)
      }
      let gA = null;

      function FA(tt, pt, ht) {
        if (!("performance" in pt)) return () => {};
        if (gA) return kA.warn("Network observer already initialised, doing nothing"), () => {};
        const Rt = ht ? Object.assign({}, pA, ht) : pA;
        let bt = !0,
          Ut = !1;
        const Gt = pt => {
            if (!bt) return;
            const ht = [];
            let At = !1;
            pt.requests.forEach((tt => {
              const pt = "serverTiming" === tt.entryType;
              if (pt && At) return;
              let Lt;
              try {
                Lt = Rt.maskRequestFn(tt)
              } catch (tt) {
                return Ut || (Ut = !0, kA.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(pt || (At = !0))
              }
              pt || (At = !Lt || (tt => !!tt && eA.has(tt))(Lt)), Lt && ht.push(Lt)
            })), ht.length > 0 && tt(Lt(Lt({}, pt), {}, {
              requests: ht
            }))
          },
          et = function(tt, pt, ht) {
            try {
              tt({
                requests: fA(pt, ht).flatMap((tt => BA(pt, {
                  entry: tt,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (tt) {
              kA.error("Failed to capture initial performance entries for network capture", tt)
            }
            const Lt = pt.PerformanceObserver,
              Rt = null == Lt ? void 0 : Lt.supportedEntryTypes;
            if (!Lt || !kR(Rt)) return;
            const At = Rt.filter((tt => ht.performanceEntryTypeToObserve.includes(tt)));
            if (!At.length) return;
            const bt = new Lt((Lt => {
              tt({
                requests: Lt.getEntries().filter((tt => mA(tt) || TA(tt) && ht.initiatorTypes.includes(tt.initiatorType) && (tt => !ht.recordBody && !ht.recordHeaders || "xmlhttprequest" !== tt.initiatorType && "fetch" !== tt.initiatorType)(tt))).flatMap((tt => BA(pt, {
                  entry: tt,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return bt.observe({
              entryTypes: At
            }), () => {
              bt.disconnect()
            }
          }(Gt, pt, Rt),
          kt = Rt.recordHeaders || Rt.recordBody;
        if (!et && !kt) return bt = !1, OA;
        let mt = () => {},
          Tt = () => {};
        return kt && (mt = function(tt, pt, ht) {
          if (!ht.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Lt = KA("request", ht.recordHeaders),
            Rt = KA("response", ht.recordHeaders),
            At = yR(pt.XMLHttpRequest.prototype, "open", (At => function(bt, Ut) {
              let Gt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                et = arguments.length > 3 ? arguments[3] : void 0,
                kt = arguments.length > 4 ? arguments[4] : void 0;
              const mt = this;
              try {
                const At = new Request(Ut),
                  Gt = {};
                let et, kt;
                const Tt = {},
                  Ot = mt.setRequestHeader.bind(mt);
                mt.setRequestHeader = (tt, pt) => (Tt[tt] = pt, Ot(tt, pt)), Lt && (Gt.requestHeaders = Tt);
                const rt = mt.send.bind(mt);
                mt.send = tt => (oA({
                  type: "request",
                  headers: Tt,
                  url: Ut,
                  recordBody: ht.recordBody
                }) && (Gt.requestBody = YA({
                  body: tt,
                  options: ht,
                  url: Ut
                })), et = pt.performance.now(), rt(tt));
                const ft = () => {
                    mt.removeEventListener("readystatechange", Kt), mt.removeEventListener("error", ft), mt.removeEventListener("abort", ft), mt.removeEventListener("timeout", ft)
                  },
                  Kt = () => {
                    if (mt.readyState !== mt.DONE) return;
                    ft(), kt = pt.performance.now();
                    const Lt = {};
                    mt.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((tt => {
                      const pt = tt.split(": "),
                        ht = pt.shift(),
                        Rt = pt.join(": ");
                      ht && (Lt[ht] = Rt)
                    })), Rt && (Gt.responseHeaders = Lt), oA({
                      type: "response",
                      headers: Lt,
                      url: Ut,
                      recordBody: ht.recordBody
                    }) && (Gt.responseBody = YA({
                      body: mt.response,
                      options: ht,
                      url: Ut
                    })), IA(pt, "xmlhttprequest", At.url, et, kt).then((ht => {
                      tt({
                        requests: BA(pt, {
                          entry: ht,
                          method: bt,
                          status: null == mt ? void 0 : mt.status,
                          networkRequest: Gt,
                          start: et,
                          end: kt,
                          url: Ut.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                mt.addEventListener("readystatechange", Kt), mt.addEventListener("error", ft), mt.addEventListener("abort", ft), mt.addEventListener("timeout", ft)
              } catch (tt) {
                kA.error("Failed to instrument XHR for network capture", tt)
              }
              At.call(mt, bt, Ut.toString(), Gt, et, kt)
            }));
          return () => {
            At()
          }
        }(Gt, pt, Rt), Tt = !0 === Rt.captureFetchSynchronously ? function(tt, pt, ht) {
          if (!ht.initiatorTypes.includes("fetch")) return () => {};
          const Lt = KA("request", ht.recordHeaders),
            Rt = KA("response", ht.recordHeaders),
            bt = yR(pt, "fetch", (bt => function(Ut, Gt) {
              let et;
              try {
                et = new Request(Ut, Gt)
              } catch (tt) {
                kA.error("Failed to instrument fetch for network capture", tt);
                try {
                  return Promise.resolve(bt(Ut, Gt))
                } catch (tt) {
                  return new Promise(((ht, Lt) => Lt(tt)))
                }
              }
              const kt = {};
              let mt, Tt;
              const Ot = At((function*() {
                  try {
                    const tt = {};
                    et.headers.forEach(((pt, ht) => {
                      tt[ht] = pt
                    })), Lt && (kt.requestHeaders = tt), !MA(null == Gt ? void 0 : Gt.body) && oA({
                      type: "request",
                      headers: tt,
                      url: Ut,
                      recordBody: ht.recordBody
                    }) && (kt.requestBody = yield dA({
                      r: et,
                      options: ht,
                      url: Ut
                    }))
                  } catch (tt) {
                    kA.error("Failed to record fetch request for network capture", tt)
                  }
                }))(),
                rt = (ft = At((function*(tt) {
                  try {
                    const pt = {};
                    tt.headers.forEach(((tt, ht) => {
                      pt[ht] = tt
                    })), Rt && (kt.responseHeaders = pt), oA({
                      type: "response",
                      headers: pt,
                      url: Ut,
                      recordBody: ht.recordBody
                    }) && (kt.responseBody = yield uA({
                      r: tt,
                      options: ht,
                      url: Ut
                    }))
                  } catch (tt) {
                    kA.error("Failed to record fetch response for network capture", tt)
                  }
                })), function(tt) {
                  return ft.apply(this, arguments)
                });
              var ft;
              try {
                mt = pt.performance.now()
              } catch (tt) {}
              let Kt;
              try {
                Kt = iA(Ut) ? bt(et) : bt(Ut, Gt)
              } catch (tt) {
                Kt = new Promise(((ht, Lt) => Lt(tt)))
              }
              const it = Promise.resolve(Kt).then((tt => {
                try {
                  Tt = pt.performance.now()
                } catch (tt) {}
                return {
                  status: "fulfilled",
                  response: tt
                }
              }), (tt => ({
                status: "rejected",
                error: tt
              })));
              return At((function*() {
                let ht;
                try {
                  yield Ot;
                  const tt = yield it;
                  if ("rejected" === tt.status) throw tt.error;
                  return ht = tt.response, yield rt(ht), ht
                } finally {
                  (Lt = ht, IA(pt, "fetch", et.url, mt, Tt).then((ht => {
                    tt({
                      requests: BA(pt, {
                        entry: ht,
                        method: et.method,
                        status: null == Lt ? void 0 : Lt.status,
                        networkRequest: kt,
                        start: mt,
                        end: Tt,
                        url: et.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Lt
              }))()
            }));
          return () => {
            bt()
          }
        }(Gt, pt, Rt) : function(tt, pt, ht) {
          if (!ht.initiatorTypes.includes("fetch")) return () => {};
          const Lt = KA("request", ht.recordHeaders),
            Rt = KA("response", ht.recordHeaders),
            bt = yR(pt, "fetch", (bt => function() {
              var Ut = At((function*(At, Ut) {
                let Gt, et;
                try {
                  Gt = new Request(At, Ut)
                } catch (tt) {
                  return kA.error("Failed to instrument fetch for network capture", tt), bt(At, Ut)
                }
                const kt = {};
                let mt, Tt;
                try {
                  try {
                    const tt = {};
                    Gt.headers.forEach(((pt, ht) => {
                      tt[ht] = pt
                    })), Lt && (kt.requestHeaders = tt), !MA(null == Ut ? void 0 : Ut.body) && oA({
                      type: "request",
                      headers: tt,
                      url: At,
                      recordBody: ht.recordBody
                    }) && (kt.requestBody = yield dA({
                      r: Gt,
                      options: ht,
                      url: At
                    }))
                  } catch (tt) {
                    kA.error("Failed to record fetch request for network capture", tt)
                  }
                  mt = pt.performance.now(), et = iA(At) ? yield bt(Gt): yield bt(At, Ut), Tt = pt.performance.now();
                  try {
                    const tt = {};
                    et.headers.forEach(((pt, ht) => {
                      tt[ht] = pt
                    })), Rt && (kt.responseHeaders = tt), oA({
                      type: "response",
                      headers: tt,
                      url: At,
                      recordBody: ht.recordBody
                    }) && (kt.responseBody = yield uA({
                      r: et,
                      options: ht,
                      url: At
                    }))
                  } catch (tt) {
                    kA.error("Failed to record fetch response for network capture", tt)
                  }
                  return et
                } finally {
                  IA(pt, "fetch", Gt.url, mt, Tt).then((ht => {
                    tt({
                      requests: BA(pt, {
                        entry: ht,
                        method: Gt.method,
                        status: null == et ? void 0 : et.status,
                        networkRequest: kt,
                        start: mt,
                        end: Tt,
                        url: Gt.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(tt, pt) {
                return Ut.apply(this, arguments)
              }
            }()));
          return () => {
            bt()
          }
        }(Gt, pt, Rt)), gA = () => {
          bt = !1, null == et || et(), mt(), Tt(), gA = null
        }, gA
      }
      const nA = "$replay_override_sampling",
        vA = "$replay_override_linked_flag",
        ZA = "$replay_override_url_trigger",
        yA = "$replay_override_event_trigger",
        NA = "$session_is_sampled",
        wA = "$session_recording_url_trigger_activated_session",
        xA = "$session_recording_event_trigger_activated_session",
        HA = "$posthog_sr_group_event_trigger_",
        VA = "$posthog_sr_group_url_trigger_",
        cA = "$sess_rec_flush_size",
        zA = "$sdk_debug_replay_event_trigger_status",
        aA = "$sdk_debug_replay_linked_flag_trigger_status",
        EA = "$sdk_debug_replay_matched_recording_trigger_groups",
        SA = "$sdk_debug_replay_pending_trigger_conditions",
        JA = "$sdk_debug_replay_remote_trigger_matching_config",
        tb = "$sdk_debug_replay_trigger_groups_count",
        pb = "$sdk_debug_replay_url_trigger_status",
        hb = "$sdk_debug_rrweb_attached",
        Lb = "$sdk_debug_rrweb_start_attempted",
        Rb = "$session_recording_start_reason",
        Ab = "disabled",
        bb = "sampled",
        Ub = "active",
        Gb = "buffering",
        eb = "paused",
        kb = "rrweb_error",
        mb = "trigger_activated",
        Tb = "trigger_pending",
        Ob = "trigger_disabled";

      function rb(tt, pt, ht, Lt, Rt, At) {
        return 0 === pt ? Ob : (null == tt ? void 0 : tt.get_property(ht ? Lt + ht : Rt)) === At ? mb : Tb
      }

      function fb(tt, pt, ht) {
        return pt.some((pt => {
          var Lt;
          return "regex" === pt.matching && (null !== (Lt = null == ht ? void 0 : ht.get(pt.url)) && void 0 !== Lt ? Lt : new RegExp(pt.url)).test(tt)
        }))
      }

      function Kb(tt) {
        return tt.includes("trigger_activated") ? mb : tt.includes("trigger_pending") ? Tb : Ob
      }

      function ib(tt) {
        const pt = new Set(tt);
        switch (pt.delete(Ob), pt.size) {
          case 0:
            return Ob;
          case 1:
            return Array.from(pt)[0];
          default:
            return Tb
        }
      }
      var qb = class {
          constructor(tt) {
            this.q = tt
          }
          triggerStatus(tt) {
            return Kb(this.q.map((pt => pt.triggerStatus(tt))))
          }
          triggerStatusNoSideEffects(tt) {
            return Kb(this.q.map((pt => pt.triggerStatusNoSideEffects(tt))))
          }
          stop() {
            this.q.forEach((tt => tt.stop()))
          }
        },
        ob = class {
          constructor(tt) {
            this.q = tt
          }
          triggerStatus(tt) {
            return ib(this.q.map((pt => pt.triggerStatus(tt))))
          }
          triggerStatusNoSideEffects(tt) {
            return ib(this.q.map((pt => pt.triggerStatusNoSideEffects(tt))))
          }
          stop() {
            this.q.forEach((tt => tt.stop()))
          }
        },
        Ib = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return mb
          }
          stop() {}
        };
      const Qb = tt => "sessionRecording" in tt;
      var Yb = class {
          constructor(tt, pt) {
            this._instance = tt, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = pt
          }
          onConfig(tt) {
            var pt, ht;
            this.j = (Qb(tt) ? TR(tt.sessionRecording) ? null === (pt = tt.sessionRecording) || void 0 === pt ? void 0 : pt.urlTriggers : [] : null == tt ? void 0 : tt.urlTriggers) || [], this.B = (Qb(tt) ? TR(tt.sessionRecording) ? null === (ht = tt.sessionRecording) || void 0 === ht ? void 0 : ht.urlBlocklist : [] : null == tt ? void 0 : tt.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const tt of this.j)
              if ("regex" === tt.matching && !this.H.has(tt.url)) try {
                this.H.set(tt.url, new RegExp(tt.url))
              } catch (pt) {
                WR.error("Invalid URL trigger regex pattern:", tt.url, pt)
              }
            for (const tt of this.B)
              if ("regex" === tt.matching && !this.U.has(tt.url)) try {
                this.U.set(tt.url, new RegExp(tt.url))
              } catch (pt) {
                WR.error("Invalid URL blocklist regex pattern:", tt.url, pt)
              }
          }
          onRemoteConfig(tt) {
            this.onConfig(tt)
          }
          Z(tt) {
            return rb(this._instance, this.j.length, this.V, VA, wA, tt)
          }
          triggerStatus(tt) {
            const pt = this.triggerStatusNoSideEffects(tt);
            return this._instance.register_for_session({
              [pb]: pt
            }), pt
          }
          triggerStatusNoSideEffects(tt) {
            return this.Z(tt)
          }
          isCurrentUrlBlocked() {
            const tt = wR(this._instance);
            if (!tt) return !1;
            try {
              return fb(tt, this.B, this.U)
            } catch (tt) {
              return !0
            }
          }
          checkUrlBlocklist(tt, pt) {
            const ht = wR(this._instance);
            if (!ht) return;
            if (ht === this.W) return;
            this.W = ht;
            const Lt = this.urlBlocked,
              Rt = fb(ht, this.B, this.U);
            Lt && Rt || (Rt && !Lt ? tt() : !Rt && Lt && pt())
          }
          checkUrlTriggerConditions(tt, pt, ht, Lt) {
            const Rt = wR(this._instance);
            if (!Rt) return;
            if (Rt === this.W) return;
            this.W = Rt;
            const At = this.urlBlocked,
              bt = fb(Rt, this.B, this.U);
            bt && !At ? tt() : !bt && At && pt();
            const Ut = this.Z(Lt) === mb,
              Gt = fb(Rt, this.j, this.H);
            !Ut && Gt && ht("url", Rt)
          }
          stop() {
            this.W = ""
          }
        },
        Bb = class {
          constructor(tt) {
            this._instance = tt, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const tt = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [aA]: tt
            }), tt
          }
          triggerStatusNoSideEffects() {
            let tt = Tb;
            return KR(this.linkedFlag) && (tt = Ob), this.linkedFlagSeen && (tt = mb), tt
          }
          onConfig(tt, pt) {
            var ht;
            if (this.linkedFlag = (Qb(tt) ? TR(tt.sessionRecording) ? null === (ht = tt.sessionRecording) || void 0 === ht ? void 0 : ht.linkedFlag : null : null == tt ? void 0 : tt.linkedFlag) || null, !KR(this.linkedFlag) && !this.linkedFlagSeen) {
              const tt = rR(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                ht = rR(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Lt, Rt) => {
                let At = !1;
                if (TR(Rt) && tt in Rt) {
                  const pt = Rt[tt];
                  At = qR(pt) ? !0 === pt : ht ? pt === ht : !!pt
                }
                const bt = At && !this.linkedFlagSeen;
                this.linkedFlagSeen = At, bt && pt(tt, ht)
              }))
            }
          }
          onRemoteConfig(tt, pt) {
            this.onConfig(tt, pt)
          }
          stop() {
            this.J()
          }
        },
        Db = class {
          constructor(tt, pt) {
            this._instance = tt, this.K = [], this.V = pt
          }
          onConfig(tt) {
            var pt;
            this.K = (Qb(tt) ? TR(tt.sessionRecording) ? null === (pt = tt.sessionRecording) || void 0 === pt ? void 0 : pt.eventTriggers : [] : null == tt ? void 0 : tt.eventTriggers) || []
          }
          onRemoteConfig(tt) {
            this.onConfig(tt)
          }
          X(tt) {
            return rb(this._instance, this.K.length, this.V, HA, xA, tt)
          }
          triggerStatus(tt) {
            const pt = this.triggerStatusNoSideEffects(tt);
            return this._instance.register_for_session({
              [zA]: pt
            }), pt
          }
          triggerStatusNoSideEffects(tt) {
            return this.X(tt)
          }
          checkEventTriggerConditions(tt, pt, ht) {
            if (0 === this.K.length) return;
            const Lt = this.X(ht) === mb,
              Rt = this.K.includes(tt);
            !Lt && Rt && pt("event", tt)
          }
          stop() {}
        },
        Mb = class {
          constructor(tt, pt, ht) {
            if (this._instance = tt, this.group = pt, this.Y = new Yb(tt, pt.id), this.tt = new Db(tt, pt.id), this.et = new Bb(tt), pt.conditions.events && pt.conditions.events.length > 0 || pt.conditions.urls && pt.conditions.urls.length > 0 || pt.conditions.flag) {
              const tt = (pt.conditions.events || []).map((tt => tt.name)),
                Lt = {
                  urlTriggers: pt.conditions.urls || [],
                  eventTriggers: tt,
                  linkedFlag: pt.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Lt), this.tt.onConfig(Lt), this.et.onConfig(Lt, ht);
              const Rt = [this.tt, this.Y, this.et];
              this.nt = "any" === pt.conditions.matchType ? new qb(Rt) : new ob(Rt)
            } else this.nt = new Ib
          }
          triggerStatus(tt) {
            return this.nt.triggerStatus(tt)
          }
          triggerStatusNoSideEffects(tt) {
            return this.nt.triggerStatusNoSideEffects(tt)
          }
          getPendingTriggerConditions(tt) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(tt) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(tt)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(tt)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((tt => {
              let {
                status: pt
              } = tt;
              return pt === Tb
            })).map((tt => {
              let {
                label: pt
              } = tt;
              return pt
            }))
          }
          checkEventTriggerConditions(tt, pt, ht) {
            this.tt.checkEventTriggerConditions(tt, pt, ht)
          }
          checkUrlTriggerConditions(tt, pt, ht, Lt) {
            this.Y.checkUrlTriggerConditions(tt, pt, ht, Lt)
          }
          activateTrigger(tt, pt) {
            var ht;
            const Lt = "url" === tt ? VA + this.group.id : HA + this.group.id;
            null === (ht = this._instance.persistence) || void 0 === ht || ht.register({
              [Lt]: pt
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Cb(tt) {
        if (tt.rrwebError) return kb;
        if (!tt.receivedFlags) return Gb;
        if (!tt.isRecordingEnabled) return Ab;
        if (tt.urlTriggerMatching.urlBlocked) return eb;
        const pt = !0 === tt.isSampled,
          ht = new qb([tt.eventTriggerMatching, tt.urlTriggerMatching, tt.linkedFlagMatching]).triggerStatus(tt.sessionId);
        return pt ? bb : "trigger_activated" === ht ? Ub : "trigger_pending" === ht ? Gb : !1 === tt.isSampled ? Ab : Ub
      }

      function jb(tt) {
        if (tt.rrwebError) return kb;
        if (!tt.receivedFlags) return Gb;
        if (!tt.isRecordingEnabled) return Ab;
        if (tt.urlTriggerMatching.urlBlocked) return eb;
        const pt = new ob([tt.eventTriggerMatching, tt.urlTriggerMatching, tt.linkedFlagMatching]).triggerStatus(tt.sessionId),
          ht = pt !== Ob,
          Lt = qR(tt.isSampled);
        return ht && "trigger_pending" === pt ? Gb : ht && "trigger_disabled" === pt || Lt && !tt.isSampled ? Ab : !0 === tt.isSampled ? bb : Ub
      }

      function lb() {
        const tt = [];
        return function(pt, ht) {
          if (TR(ht) || kR(ht)) {
            for (; tt.length > 0 && tt[tt.length - 1] !== this;) tt.pop();
            return tt.includes(ht) ? "[Circular]" : (tt.push(ht), ht)
          }
          return ht
        }
      }

      function Xb(tt) {
        try {
          const pt = JSON.stringify(tt, lb());
          return pt ? new Blob([pt]).size : 0
        } catch (tt) {
          return -1
        }
      }

      function sb(tt) {
        if (fR(tt)) return 4;
        if (OR(tt)) return 0;
        switch (typeof tt) {
          case "string":
            return tt.length + 2;
          case "number":
            return String(tt).length;
          case "boolean":
            return tt ? 4 : 5;
          case "object": {
            if (kR(tt)) {
              let pt = 2;
              for (let ht = 0; tt.length > ht; ht++) {
                ht > 0 && (pt += 1);
                const Lt = tt[ht];
                pt += OR(Lt) || fR(Lt) ? 4 : sb(Lt)
              }
              return pt
            }
            const pt = tt;
            let ht = 2,
              Lt = !0;
            for (const tt in pt) {
              if (!{}.hasOwnProperty.call(pt, tt)) continue;
              const Rt = pt[tt];
              OR(Rt) || (Lt || (ht += 1), Lt = !1, ht += tt.length + 3 + sb(Rt))
            }
            return ht
          }
          default:
            return 0
        }
      }

      function db(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (tt.size >= pt && tt.data.length > 1) {
          const pt = Math.floor(tt.data.length / 2),
            ht = tt.sizes.slice(0, pt),
            Lt = tt.sizes.slice(pt);
          return [db({
            size: ht.reduce(((tt, pt) => tt + pt), 0),
            data: tt.data.slice(0, pt),
            sizes: ht,
            sessionId: tt.sessionId,
            windowId: tt.windowId
          }), db({
            size: Lt.reduce(((tt, pt) => tt + pt), 0),
            data: tt.data.slice(pt),
            sizes: Lt,
            sessionId: tt.sessionId,
            windowId: tt.windowId
          })].flatMap((tt => tt))
        }
        return [tt]
      }
      var Wb = Uint8Array,
        ub = Uint16Array,
        Pb = Uint32Array,
        gb = new Wb([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Fb = new Wb([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        nb = new Wb([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        vb = function(tt, pt) {
          for (var ht = new ub(31), Lt = 0; 31 > Lt; ++Lt) ht[Lt] = pt += 1 << tt[Lt - 1];
          var Rt = new Pb(ht[30]);
          for (Lt = 1; 30 > Lt; ++Lt)
            for (var At = ht[Lt]; ht[Lt + 1] > At; ++At) Rt[At] = At - ht[Lt] << 5 | Lt;
          return [ht, Rt]
        },
        Zb = vb(gb, 2),
        yb = Zb[1];
      Zb[0][28] = 258, yb[258] = 28;
      for (var Nb = vb(Fb, 0)[1], wb = new ub(32768), xb = 0; 32768 > xb; ++xb) {
        var Hb = (43690 & xb) >>> 1 | (21845 & xb) << 1;
        wb[xb] = ((65280 & (Hb = (61680 & (Hb = (52428 & Hb) >>> 2 | (13107 & Hb) << 2)) >>> 4 | (3855 & Hb) << 4)) >>> 8 | (255 & Hb) << 8) >>> 1
      }
      var Vb = function(tt, pt, ht) {
          for (var Lt = tt.length, Rt = 0, At = new ub(pt); Lt > Rt; ++Rt) ++At[tt[Rt] - 1];
          var bt, Ut = new ub(pt);
          for (Rt = 0; pt > Rt; ++Rt) Ut[Rt] = Ut[Rt - 1] + At[Rt - 1] << 1;
          if (ht) {
            bt = new ub(1 << pt);
            var Gt = 15 - pt;
            for (Rt = 0; Lt > Rt; ++Rt)
              if (tt[Rt])
                for (var et = Rt << 4 | tt[Rt], kt = pt - tt[Rt], mt = Ut[tt[Rt] - 1]++ << kt, Tt = mt | (1 << kt) - 1; Tt >= mt; ++mt) bt[wb[mt] >>> Gt] = et
          } else
            for (bt = new ub(Lt), Rt = 0; Lt > Rt; ++Rt) bt[Rt] = wb[Ut[tt[Rt] - 1]++] >>> 15 - tt[Rt];
          return bt
        },
        cb = new Wb(288);
      for (xb = 0; 144 > xb; ++xb) cb[xb] = 8;
      for (xb = 144; 256 > xb; ++xb) cb[xb] = 9;
      for (xb = 256; 280 > xb; ++xb) cb[xb] = 7;
      for (xb = 280; 288 > xb; ++xb) cb[xb] = 8;
      var zb = new Wb(32);
      for (xb = 0; 32 > xb; ++xb) zb[xb] = 5;
      var ab = Vb(cb, 9, 0),
        Eb = Vb(zb, 5, 0),
        Sb = function(tt) {
          return (tt / 8 | 0) + (7 & tt && 1)
        },
        Jb = function(tt, pt, ht) {
          (null == pt || 0 > pt) && (pt = 0), (null == ht || ht > tt.length) && (ht = tt.length);
          var Lt = new(tt instanceof ub ? ub : tt instanceof Pb ? Pb : Wb)(ht - pt);
          return Lt.set(tt.subarray(pt, ht)), Lt
        },
        tU = function(tt, pt, ht) {
          var Lt = pt / 8 | 0;
          tt[Lt] |= ht <<= 7 & pt, tt[Lt + 1] |= ht >>> 8
        },
        pU = function(tt, pt, ht) {
          var Lt = pt / 8 | 0;
          tt[Lt] |= ht <<= 7 & pt, tt[Lt + 1] |= ht >>> 8, tt[Lt + 2] |= ht >>> 16
        },
        hU = function(tt, pt) {
          for (var ht = [], Lt = 0; tt.length > Lt; ++Lt) tt[Lt] && ht.push({
            s: Lt,
            f: tt[Lt]
          });
          var Rt = ht.length,
            At = ht.slice();
          if (!Rt) return [new Wb(0), 0];
          if (1 == Rt) {
            var bt = new Wb(ht[0].s + 1);
            return bt[ht[0].s] = 1, [bt, 1]
          }
          ht.sort((function(tt, pt) {
            return tt.f - pt.f
          })), ht.push({
            s: -1,
            f: 25001
          });
          var Ut = ht[0],
            Gt = ht[1],
            et = 0,
            kt = 1,
            mt = 2;
          for (ht[0] = {
              s: -1,
              f: Ut.f + Gt.f,
              l: Ut,
              r: Gt
            }; kt != Rt - 1;) Ut = ht[ht[mt].f > ht[et].f ? et++ : mt++], Gt = ht[et != kt && ht[mt].f > ht[et].f ? et++ : mt++], ht[kt++] = {
            s: -1,
            f: Ut.f + Gt.f,
            l: Ut,
            r: Gt
          };
          var Tt = At[0].s;
          for (Lt = 1; Rt > Lt; ++Lt) At[Lt].s > Tt && (Tt = At[Lt].s);
          var Ot = new ub(Tt + 1),
            rt = LU(ht[kt - 1], Ot, 0);
          if (rt > pt) {
            Lt = 0;
            var ft = 0,
              Kt = rt - pt,
              it = 1 << Kt;
            for (At.sort((function(tt, pt) {
                return Ot[pt.s] - Ot[tt.s] || tt.f - pt.f
              })); Rt > Lt; ++Lt) {
              var qt = At[Lt].s;
              if (pt >= Ot[qt]) break;
              ft += it - (1 << rt - Ot[qt]), Ot[qt] = pt
            }
            for (ft >>>= Kt; ft > 0;) {
              var ot = At[Lt].s;
              pt > Ot[ot] ? ft -= 1 << pt - Ot[ot]++ - 1 : ++Lt
            }
            for (; Lt >= 0 && ft; --Lt) {
              var It = At[Lt].s;
              Ot[It] == pt && (--Ot[It], ++ft)
            }
            rt = pt
          }
          return [new Wb(Ot), rt]
        },
        LU = function(tt, pt, ht) {
          return -1 == tt.s ? Math.max(LU(tt.l, pt, ht + 1), LU(tt.r, pt, ht + 1)) : pt[tt.s] = ht
        },
        RU = function(tt) {
          for (var pt = tt.length; pt && !tt[--pt];);
          for (var ht = new ub(++pt), Lt = 0, Rt = tt[0], At = 1, bt = function(tt) {
              ht[Lt++] = tt
            }, Ut = 1; pt >= Ut; ++Ut)
            if (tt[Ut] == Rt && Ut != pt) ++At;
            else {
              if (!Rt && At > 2) {
                for (; At > 138; At -= 138) bt(32754);
                At > 2 && (bt(At > 10 ? At - 11 << 5 | 28690 : At - 3 << 5 | 12305), At = 0)
              } else if (At > 3) {
                for (bt(Rt), --At; At > 6; At -= 6) bt(8304);
                At > 2 && (bt(At - 3 << 5 | 8208), At = 0)
              }
              for (; At--;) bt(Rt);
              At = 1, Rt = tt[Ut]
            } return [ht.subarray(0, Lt), pt]
        },
        AU = function(tt, pt) {
          for (var ht = 0, Lt = 0; pt.length > Lt; ++Lt) ht += tt[Lt] * pt[Lt];
          return ht
        },
        bU = function(tt, pt, ht) {
          var Lt = ht.length,
            Rt = Sb(pt + 2);
          tt[Rt] = 255 & Lt, tt[Rt + 1] = Lt >>> 8, tt[Rt + 2] = 255 ^ tt[Rt], tt[Rt + 3] = 255 ^ tt[Rt + 1];
          for (var At = 0; Lt > At; ++At) tt[Rt + At + 4] = ht[At];
          return 8 * (Rt + 4 + Lt)
        },
        UU = function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
          tU(pt, kt++, ht), ++Rt[256];
          for (var mt = hU(Rt, 15), Tt = mt[0], Ot = mt[1], rt = hU(At, 15), ft = rt[0], Kt = rt[1], it = RU(Tt), qt = it[0], ot = it[1], It = RU(ft), Qt = It[0], Yt = It[1], Bt = new ub(19), Dt = 0; qt.length > Dt; ++Dt) Bt[31 & qt[Dt]]++;
          for (Dt = 0; Qt.length > Dt; ++Dt) Bt[31 & Qt[Dt]]++;
          for (var Mt = hU(Bt, 7), Ct = Mt[0], jt = Mt[1], lt = 19; lt > 4 && !Ct[nb[lt - 1]]; --lt);
          var Xt, st, dt, Wt, ut = et + 5 << 3,
            Pt = AU(Rt, cb) + AU(At, zb) + bt,
            gt = AU(Rt, Tt) + AU(At, ft) + bt + 14 + 3 * lt + AU(Bt, Ct) + (2 * Bt[16] + 3 * Bt[17] + 7 * Bt[18]);
          if (Pt >= ut && gt >= ut) return bU(pt, kt, tt.subarray(Gt, Gt + et));
          if (tU(pt, kt, 1 + (Pt > gt)), kt += 2, Pt > gt) {
            Xt = Vb(Tt, Ot, 0), st = Tt, dt = Vb(ft, Kt, 0), Wt = ft;
            var Ft = Vb(Ct, jt, 0);
            for (tU(pt, kt, ot - 257), tU(pt, kt + 5, Yt - 1), tU(pt, kt + 10, lt - 4), kt += 14, Dt = 0; lt > Dt; ++Dt) tU(pt, kt + 3 * Dt, Ct[nb[Dt]]);
            kt += 3 * lt;
            for (var nt = [qt, Qt], vt = 0; 2 > vt; ++vt) {
              var Zt = nt[vt];
              for (Dt = 0; Zt.length > Dt; ++Dt) tU(pt, kt, Ft[yt = 31 & Zt[Dt]]), kt += Ct[yt], yt > 15 && (tU(pt, kt, Zt[Dt] >>> 5 & 127), kt += Zt[Dt] >>> 12)
            }
          } else Xt = ab, st = cb, dt = Eb, Wt = zb;
          for (Dt = 0; Ut > Dt; ++Dt)
            if (Lt[Dt] > 255) {
              var yt;
              pU(pt, kt, Xt[257 + (yt = Lt[Dt] >>> 18 & 31)]), kt += st[yt + 257], yt > 7 && (tU(pt, kt, Lt[Dt] >>> 23 & 31), kt += gb[yt]);
              var Nt = 31 & Lt[Dt];
              pU(pt, kt, dt[Nt]), kt += Wt[Nt], Nt > 3 && (pU(pt, kt, Lt[Dt] >>> 5 & 8191), kt += Fb[Nt])
            } else pU(pt, kt, Xt[Lt[Dt]]), kt += st[Lt[Dt]];
          return pU(pt, kt, Xt[256]), kt + st[256]
        },
        GU = new Pb([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        eU = (new Wb(0), function() {
          for (var tt = new Pb(256), pt = 0; 256 > pt; ++pt) {
            for (var ht = pt, Lt = 9; --Lt;) ht = (1 & ht && 3988292384) ^ ht >>> 1;
            tt[pt] = ht
          }
          return tt
        }()),
        kU = function(tt, pt, ht) {
          for (; ht; ++pt) tt[pt] = ht, ht >>>= 8
        };

      function mU(tt, pt) {
        var ht = "";
        if (!pt && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(tt);
        for (var Lt = 0; tt.length > Lt;) {
          var Rt = tt[Lt++];
          128 > Rt || pt ? ht += String.fromCharCode(Rt) : 224 > Rt ? ht += String.fromCharCode((31 & Rt) << 6 | 63 & tt[Lt++]) : 240 > Rt ? ht += String.fromCharCode((15 & Rt) << 12 | (63 & tt[Lt++]) << 6 | 63 & tt[Lt++]) : (Rt = ((15 & Rt) << 18 | (63 & tt[Lt++]) << 12 | (63 & tt[Lt++]) << 6 | 63 & tt[Lt++]) - 65536, ht += String.fromCharCode(55296 | Rt >> 10, 56320 | 1023 & Rt))
        }
        return ht
      }
      var TU = class {
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var ht, Lt, Rt, At;
          this._rrweb = tt, this.it = pt, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const tt = Date.now(),
              pt = tt - this.ot;
            pt > 0 ? (this.ct = Math.min(this.dt, this.ct + pt / 1e3 * this.ht), this.ot = tt) : this.ot = tt
          }, this.ft = tt => {
            if (!this.rt[tt]) {
              var pt, ht;
              this.rt[tt] = !0;
              const Lt = this.vt(tt);
              null === (pt = (ht = this.it).onBlockedNode) || void 0 === pt || pt.call(ht, tt, Lt)
            }
          }, this.yt = tt => {
            const pt = this.vt(tt);
            if ("svg" !== (null == pt ? void 0 : pt.nodeName) && pt instanceof Element) {
              const tt = pt.closest("svg");
              if (tt) return [this._rrweb.mirror.getId(tt), tt]
            }
            return [tt, pt]
          }, this.vt = tt => this._rrweb.mirror.Bbt(tt), this.bt = tt => {
            var pt, ht, Lt, Rt, At, bt, Ut, Gt;
            return (null !== (pt = null === (ht = tt.removes) || void 0 === ht ? void 0 : ht.length) && void 0 !== pt ? pt : 0) + (null !== (Lt = null === (Rt = tt.attributes) || void 0 === Rt ? void 0 : Rt.length) && void 0 !== Lt ? Lt : 0) + (null !== (At = null === (bt = tt.texts) || void 0 === bt ? void 0 : bt.length) && void 0 !== At ? At : 0) + (null !== (Ut = null === (Gt = tt.adds) || void 0 === Gt ? void 0 : Gt.length) && void 0 !== Ut ? Ut : 0)
          }, this.throttleMutations = tt => {
            if (3 !== tt.type || 0 !== tt.data.source) return tt;
            const pt = tt.data,
              ht = this.bt(pt);
            if (pt.attributes) {
              const tt = pt.attributes.length;
              pt.attributes = pt.attributes.filter((tt => {
                const [pt] = this.yt(tt.id);
                return !this.wt.consumeRateLimit(pt) && tt
              }));
              const ht = tt - pt.attributes.length;
              var Lt, Rt;
              ht > 0 && (null === (Lt = (Rt = this.it).onDroppedAttributeMutations) || void 0 === Lt || Lt.call(Rt, ht))
            }
            const At = this.bt(pt);
            if (0 === At && ht !== At) return;
            if (this.kt) return tt;
            this.ut();
            const bt = sb(tt);
            var Ut, Gt;
            return bt > this.ct ? (null === (Ut = (Gt = this.it).onDroppedOversizedMutation) || void 0 === Ut || Ut.call(Gt, bt), void this._t()) : (this.ct -= bt, tt)
          }, this._t = () => {
            if (this.St) return;
            const tt = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var tt, pt;
              this.St = void 0, this.st = Date.now(), null === (tt = (pt = this.it).requestFullSnapshot) || void 0 === tt || tt.call(pt)
            }), tt)
          }, this.wt = new QR({
            bucketSize: null !== (ht = this.it.bucketSize) && void 0 !== ht ? ht : 100,
            refillRate: null !== (Lt = this.it.refillRate) && void 0 !== Lt ? Lt : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: WR
          }), this.dt = null !== (Rt = this.it.bytesBucketSize) && void 0 !== Rt ? Rt : 0, this.ht = null !== (At = this.it.bytesRefillRate) && void 0 !== At ? At : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const bt = this.it.resyncIntervalMs;
          this.xt = iR(bt) && Number.isFinite(bt) && bt > 0 ? bt : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(tt) {
        return 0 > tt ? Math.ceil(tt) : Math.floor(tt)
      }), Number.isInteger || (Number.isInteger = function(tt) {
        return iR(tt) && isFinite(tt) && Math.floor(tt) === tt
      }), pR && !OR(pR.crypto) && crypto;
      let OU = null;
      const rU = {
        At() {
          if (!fR(OU)) return OU;
          if (OU = !0, OR(pR)) OU = !1;
          else try {
            const tt = "__support__";
            rU.$t(tt, "xyz"), '"xyz"' !== rU.Ot(tt) && (OU = !1), rU.Pt(tt)
          } catch (tt) {
            OU = !1
          }
          return OU
        },
        Lt(tt) {
          WR.error("sessionStorage error: ", tt)
        },
        Ot(tt) {
          try {
            return null == pR ? void 0 : pR.sessionStorage.getItem(tt)
          } catch (tt) {
            rU.Lt(tt)
          }
          return null
        },
        Dt(tt) {
          try {
            return JSON.parse(rU.Ot(tt)) || null
          } catch (tt) {}
          return null
        },
        $t(tt, pt) {
          try {
            return null == pR || pR.sessionStorage.setItem(tt, JSON.stringify(pt)), !0
          } catch (tt) {
            rU.Lt(tt)
          }
          return !1
        },
        Pt(tt) {
          try {
            null == pR || pR.sessionStorage.removeItem(tt)
          } catch (tt) {
            rU.Lt(tt)
          }
        }
      };
      sR.DEBUG = !1, sR.LIB_VERSION = "1.438.7", sR.LIB_NAME = "web";
      var fU = sR,
        KU = class {
          constructor(tt) {
            if (!tt.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = tt.get_property.bind(tt), this.Nt = tt.persistence.set_property.bind(tt.persistence)
          }
          trackSize(tt, pt) {
            this.Nt(cA, {
              sessionId: tt,
              size: this.currentTrackedSize(tt) + pt
            })
          }
          currentTrackedSize(tt) {
            const pt = this.Ft(cA);
            return TR(ht = pt) && rR(ht.sessionId) && iR(ht.size) && pt.sessionId === tt ? pt.size : 0;
            var ht
          }
        };

      function iU(tt, pt) {
        return function(tt) {
          let pt = 0;
          for (let ht = 0; tt.length > ht; ht++) pt = (pt << 5) - pt + tt.charCodeAt(ht), pt |= 0;
          return Math.abs(pt)
        }(tt) % 100 < IR(100 * pt, 0, 100, WR)
      }
      const qU = (tt, pt) => {
          if (!(tt => {
              try {
                new RegExp(tt)
              } catch (tt) {
                return !1
              }
              return !0
            })(pt)) return !1;
          try {
            return new RegExp(pt).test(tt)
          } catch (tt) {
            return !1
          }
        },
        oU = tt => tt.toLowerCase(),
        IU = {
          exact: (tt, pt) => pt.some((pt => tt.some((tt => pt === tt)))),
          is_not: (tt, pt) => pt.every((pt => tt.every((tt => pt !== tt)))),
          regex: (tt, pt) => pt.some((pt => tt.some((tt => qU(pt, tt))))),
          not_regex: (tt, pt) => pt.every((pt => tt.every((tt => !qU(pt, tt))))),
          icontains: (tt, pt) => pt.map(oU).some((pt => tt.map(oU).some((tt => pt.includes(tt))))),
          not_icontains: (tt, pt) => pt.map(oU).every((pt => tt.map(oU).every((tt => !pt.includes(tt))))),
          gt: (tt, pt) => pt.some((pt => {
            const ht = parseFloat(pt);
            return !isNaN(ht) && tt.some((tt => ht > parseFloat(tt)))
          })),
          lt: (tt, pt) => pt.some((pt => {
            const ht = parseFloat(pt);
            return !isNaN(ht) && tt.some((tt => ht < parseFloat(tt)))
          }))
        },
        QU = new Set(["is_not", "not_icontains", "not_regex"]);

      function YU(tt, pt, ht) {
        return !tt || 0 === tt.length || tt.every((tt => {
          const Lt = "person" === tt.type ? ht : pt,
            Rt = null == Lt ? void 0 : Lt[tt.key],
            At = tt.operator || "exact";
          if (OR(Rt) || fR(Rt)) return QU.has(At);
          const bt = IU[At];
          return !!bt && !OR(tt.value) && !fR(tt.value) && bt(kR(tt.value) ? tt.value.map(String) : [String(tt.value)], kR(Rt) ? Rt.map(String) : [String(Rt)])
        }))
      }
      const BU = uR("[SessionRecording]");

      function DU(tt, pt) {
        return pt ? tt : "!" + tt
      }

      function MU(tt, pt) {
        return tt === pt || tt !== "!" + pt && null
      }
      var CU = class {
          constructor(tt, pt, ht, Lt, Rt, At, bt) {
            this._instance = tt, this.Y = pt, this.tt = ht, this.et = Lt, this.qt = Rt, this.jt = At, this.Bt = bt, this.zt = null, this.Ht = jb
          }
          onRemoteConfig(tt) {
            this.zt = iR(tt.sampleRate) ? tt.sampleRate : null, "any" === tt.triggerMatchType ? (this.Ut = new qb([this.tt, this.Y]), this.Ht = Cb) : (this.Ut = new ob([this.tt, this.Y]), this.Ht = jb), this._instance.register_for_session({
              [JA]: tt.triggerMatchType
            }), this.Y.onConfig(tt), this.tt.onConfig(tt), this.et.onConfig(tt, ((tt, pt) => {
              this.qt("linked_flag_matched", {
                flag: tt,
                variant: pt
              }), this.Bt()
            }))
          }
          getStatus(tt) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: tt.isSampled,
              rrwebError: tt.rrwebError,
              urlTriggerMatching: tt.urlTriggerMatching,
              eventTriggerMatching: tt.eventTriggerMatching,
              linkedFlagMatching: tt.linkedFlagMatching,
              sessionId: tt.sessionId
            })
          }
          getMinimumDuration(tt) {
            const pt = this._instance.get_property("$session_recording_remote_config"),
              ht = null == pt ? void 0 : pt.minimumDurationMilliseconds;
            return iR(ht) ? ht : null
          }
          checkUrlTriggers(tt, pt, ht, Lt) {
            this.Y.checkUrlTriggerConditions(pt, ht, Lt, tt)
          }
          setupEventTriggerListeners(tt, pt, ht) {
            if (0 !== this.tt.K.length && KR(this.Wt)) return this.Wt = tt((tt => {
              try {
                this.tt.checkEventTriggerConditions(tt.event, ht, pt)
              } catch (tt) {
                BU.error("Could not activate event trigger", tt)
              }
            })), this.Wt
          }
          makeSamplingDecisions(tt) {
            var pt;
            const ht = this.zt;
            var Lt, Rt;
            if (!iR(ht)) return null === (Lt = this._instance.persistence) || void 0 === Lt || Lt.unregister("$session_is_sampled"), void(null === (Rt = this._instance.persistence) || void 0 === Rt || Rt.unregister("$replay_sample_rate"));
            const At = this._instance.get_property(NA),
              bt = this._instance.get_property("$replay_sample_rate"),
              Ut = MU(At, tt),
              Gt = iR(bt) && bt !== ht,
              et = OR(bt) && At === tt,
              kt = Gt || et || !qR(Ut),
              mt = kt ? iU(tt, ht) : Ut;
            kt && (mt ? this.qt("sampled") : BU.warn(`Sample rate (${ht}) has determined that this sessionId (${tt}) will not be sent to the server.`)), null === (pt = this._instance.persistence) || void 0 === pt || pt.register({
              $session_is_sampled: DU(tt, mt),
              $replay_sample_rate: fR(bt) && At === tt ? null : ht
            })
          }
          ensureSamplingDecision(tt) {
            if (!iR(this.zt)) return;
            const pt = this._instance.get_property(NA);
            qR(MU(pt, tt)) || this.makeSamplingDecisions(tt)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var tt, pt, ht, Lt, Rt;
            null === (tt = this._instance.persistence) || void 0 === tt || tt.unregister("$session_recording_event_trigger_activated_session"), null === (pt = this._instance.persistence) || void 0 === pt || pt.unregister("$session_recording_url_trigger_activated_session"), null === (ht = this._instance.persistence) || void 0 === ht || ht.unregister("$session_is_sampled"), null === (Lt = this._instance.persistence) || void 0 === Lt || Lt.unregister("$replay_sample_rate"), null === (Rt = this._instance.persistence) || void 0 === Rt || Rt.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(tt) {}
          hasPendingTriggers(tt) {
            var pt;
            return (null === (pt = this.Ut) || void 0 === pt ? void 0 : pt.triggerStatus(tt)) === Tb
          }
          getPendingTriggerConditions(tt) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(tt)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(tt)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((tt => {
              let {
                status: pt
              } = tt;
              return pt === Tb
            })).map((tt => {
              let {
                label: pt
              } = tt;
              return pt
            }))
          }
          stop() {
            var tt;
            null === (tt = this.Wt) || void 0 === tt || tt.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        jU = class {
          constructor(tt, pt, ht, Lt, Rt) {
            this._instance = tt, this.Y = pt, this.qt = ht, this.Vt = Lt, this.Bt = Rt, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(tt) {
            tt.triggerGroups && 0 !== tt.triggerGroups.length ? (this.Jt(tt.triggerGroups), this._instance.register_for_session({
              [JA]: "v2_trigger_groups",
              [tb]: tt.triggerGroups.length
            }), this.Y.onConfig(tt)) : BU.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(tt) {
            return function(tt) {
              if (tt.rrwebError) return kb;
              if (!tt.receivedFlags) return Gb;
              if (!tt.isRecordingEnabled) return Ab;
              if (tt.urlTriggerMatching.urlBlocked) return eb;
              const pt = tt.triggerGroupMatchers,
                ht = tt.triggerGroupSamplingResults;
              if (0 === pt.length) return Ab;
              let Lt = !1,
                Rt = !1;
              for (const At of pt) {
                const pt = At.triggerStatus(tt.sessionId);
                if ("trigger_activated" === pt) {
                  const tt = At.group.id,
                    pt = ht.get(tt);
                  OR(pt) ? WR.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: tt
                  }) : !0 === pt && (Rt = !0)
                } else "trigger_pending" === pt && (Lt = !0)
              }
              return Rt ? bb : Lt ? Gb : Ab
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: tt.isSampled,
              rrwebError: tt.rrwebError,
              urlTriggerMatching: tt.urlTriggerMatching,
              eventTriggerMatching: tt.eventTriggerMatching,
              linkedFlagMatching: tt.linkedFlagMatching,
              sessionId: tt.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(tt.sessionId)
            })
          }
          getMinimumDuration(tt) {
            let pt = null;
            for (const ht of this.Gt)
              if ("trigger_activated" === ht.triggerStatus(tt)) {
                const tt = ht.group.minDurationMs;
                iR(tt) && (fR(pt) || pt > tt) && (pt = tt)
              } return pt
          }
          checkUrlTriggers(tt, pt, ht, Lt) {
            this.Y.checkUrlBlocklist(pt, ht);
            for (const Rt of this.Gt) Rt.checkUrlTriggerConditions(pt, ht, (pt => {
              this.Kt(Rt, void 0) && (Rt.activateTrigger(pt, tt), this.updateActiveTriggers(tt), this.Bt(pt))
            }), tt)
          }
          setupEventTriggerListeners(tt, pt, ht) {
            return this.Wt = tt((tt => {
              var ht;
              if (this.Zt) return BU.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (ht = this.Wt) || void 0 === ht || ht.call(this), void(this.Wt = void 0);
              try {
                for (const ht of this.Gt) ht.checkEventTriggerConditions(tt.event, (Lt => {
                  if (!this.Kt(ht, tt.properties)) return;
                  const Rt = (ht.group.conditions.events || []).filter((pt => pt.name === tt.event)),
                    At = this._instance.get_property(xR);
                  Rt.some((pt => !pt.properties || 0 === pt.properties.length || YU(pt.properties, tt.properties, At))) && (ht.activateTrigger(Lt, pt), this.updateActiveTriggers(pt), this.Bt(Lt))
                }), pt)
              } catch (tt) {
                BU.error("Could not activate event trigger for trigger groups", tt)
              }
            })), this.Wt
          }
          makeSamplingDecisions(tt) {
            for (const ht of this.Gt) {
              var pt;
              const Lt = ht.group,
                Rt = Lt.id,
                At = Lt.sampleRate,
                bt = "$posthog_sr_group_sampling_" + Rt,
                Ut = this._instance.get_property(bt);
              let Gt = null,
                et = !1,
                kt = !1,
                mt = !1;
              if (TR(Ut)) {
                const pt = Ut.sessionId,
                  ht = Ut.sampleRate,
                  Lt = Ut.sampled;
                et = "string" == typeof pt && pt !== tt, kt = iR(ht) && ht !== At, Gt = pt === tt && iR(ht) && ht === At && qR(Lt) ? Lt : null
              } else Gt = Ut === tt || null, et = "string" == typeof Ut && Ut !== tt, mt = Ut === tt;
              const Tt = et || kt || mt || !qR(Gt),
                Ot = Tt ? iU(tt + Rt, At) : Gt;
              Tt && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Rt,
                group_name: Lt.name,
                sampleRate: At,
                isSampled: Ot
              }), this.Qt.set(Rt, Ot), null === (pt = this._instance.persistence) || void 0 === pt || pt.register({
                [bt]: {
                  sessionId: tt,
                  sampleRate: At,
                  sampled: Ot
                }
              })
            }
            this.updateActiveTriggers(tt)
          }
          ensureSamplingDecision(tt) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var tt, pt, ht;
            null === (tt = this._instance.persistence) || void 0 === tt || tt.unregister("$session_is_sampled"), null === (pt = this._instance.persistence) || void 0 === pt || pt.unregister("$replay_sample_rate"), null === (ht = this._instance.persistence) || void 0 === ht || ht.unregister("$session_past_minimum_duration");
            for (const bt of this.Gt) {
              var Lt, Rt, At;
              const tt = bt.group.id;
              null === (Lt = this._instance.persistence) || void 0 === Lt || Lt.unregister("$posthog_sr_group_event_trigger_" + tt), null === (Rt = this._instance.persistence) || void 0 === Rt || Rt.unregister("$posthog_sr_group_url_trigger_" + tt), null === (At = this._instance.persistence) || void 0 === At || At.unregister("$posthog_sr_group_sampling_" + tt)
            }
          }
          updateActiveTriggers(tt) {
            const pt = [];
            for (const ht of this.Gt) {
              const Lt = ht.group,
                Rt = Lt.id,
                At = "trigger_activated" === ht.triggerStatus(tt),
                bt = !0 === this.Qt.get(Rt);
              At && pt.push({
                id: Rt,
                name: Lt.name,
                matched: !0,
                sampled: bt
              })
            }
            this._instance.register_for_session({
              [EA]: pt
            })
          }
          hasPendingTriggers(tt) {
            for (const pt of this.Gt)
              if ("trigger_pending" === pt.triggerStatus(tt)) return !0;
            return !1
          }
          getPendingTriggerConditions(tt) {
            return this.Gt.flatMap((pt => "trigger_pending" !== pt.triggerStatusNoSideEffects(tt) ? [] : pt.getPendingTriggerConditions(tt).map((tt => `trigger group "${pt.group.name}": ${tt}`))))
          }
          stop() {
            var tt;
            null === (tt = this.Wt) || void 0 === tt || tt.call(this), this.Wt = void 0, this.Gt.forEach((tt => tt.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(tt, pt) {
            const ht = tt.group.conditions.properties;
            return !ht || 0 === ht.length || YU(ht, pt, this._instance.get_property(xR))
          }
          Jt(tt) {
            this.Gt.forEach((tt => tt.stop())), this.Gt = [], this.Qt.clear();
            for (const pt of tt) {
              const tt = new Mb(this._instance, pt, ((tt, ht) => {
                this.qt("linked_flag_matched", {
                  flag: tt,
                  variant: ht,
                  group_id: pt.id,
                  group_name: pt.name
                }), this.Bt()
              }));
              this.Gt.push(tt)
            }
          }
        };
      const lU = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        XU = 1e5,
        sU = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        dU = [],
        WU = () => !1,
        uU = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        PU = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        gU = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        FU = "Accommodation AdministrativeArea Country Place State".split(" "),
        nU = {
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
            potentialAction: PU,
            publisher: gU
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
            item: dU
          },
          Offer: {
            seller: gU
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
            manufacturer: gU,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: gU,
            areaServed: FU,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: dU
          }
        },
        vU = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), nU.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), nU.Event],
          [gU, nU.Organization],
          [FU, nU.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), nU.Product]
        ];

      function ZU(tt, pt) {
        return GR.call(tt, pt) ? tt[pt] : void 0
      }

      function yU(tt) {
        const pt = typeof tt;
        return fR(tt) || "string" === pt || "number" === pt || "boolean" === pt
      }

      function NU(tt, pt) {
        return pt && function(tt) {
          return rR(tt) && /^(https?:\/\/|\/|\.\.?\/)/i.test(tt.trim())
        }(tt) ? pt(tt.trim()) || void 0 : tt
      }

      function wU(tt, pt) {
        return kR(tt) && tt.every(yU) ? tt.map((tt => NU(tt, pt))).filter((tt => !OR(tt))) : yU(tt) ? NU(tt, pt) : void 0
      }

      function xU(tt, pt) {
        if ("string" != typeof tt) return;
        const ht = tt.trim(),
          Lt = ht.indexOf("#"),
          Rt = 0 > Lt ? ht : ht.slice(Lt + 1);
        if (Rt && !(0 > Lt && (/^[a-z][a-z\d+.-]*:/i.test(ht) || ht.includes("/") || ht.includes("?")))) try {
          return pt(Rt) ? Rt : void 0
        } catch (tt) {
          return
        }
      }

      function HU(tt) {
        if (GR.call(nU, tt)) return nU[tt];
        for (const [pt, ht] of vU)
          if (pt.includes(tt)) return ht
      }

      function VU(tt, pt, ht) {
        Object.defineProperty(tt, pt, {
          configurable: !0,
          enumerable: !0,
          value: ht,
          writable: !0
        })
      }

      function cU(tt, pt, ht, Lt) {
        if (kR(tt)) {
          const Rt = tt.map((tt => cU(tt, pt, ht, Lt))).filter((tt => !OR(tt)));
          return Rt.length ? Rt : void 0
        }
        return zU(tt, pt, ht, Lt) || void 0
      }

      function zU(tt, pt, ht, Lt) {
        if (!TR(tt) || ! function(tt) {
            return tt.remainingNodes ? (tt.remainingNodes--, !0) : (tt.exceeded = !0, !1)
          }(ht)) return null;
        const Rt = ZU(tt, "@type"),
          At = function(tt) {
            const pt = new Set,
              ht = "string" == typeof tt ? [tt] : kR(tt) ? tt : [],
              Lt = [];
            for (const Rt of ht) {
              if ("string" != typeof Rt) continue;
              const tt = Rt.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= tt.length && sU.test(tt) && !pt.has(tt) && (pt.add(tt), Lt.push(tt), 20 === Lt.length)) break
            }
            return Lt
          }(Rt),
          bt = At.filter((tt => !!HU(tt) && (!Lt || !Lt.length || Lt.includes(tt)))),
          Ut = {};
        for (const et of uU) {
          const Lt = "@type" === et ? At.length ? "string" == typeof Rt ? At[0] : At : void 0 : "@id" === et ? xU(ZU(tt, et), pt) : wU(ZU(tt, et), ht.maskUrl);
          OR(Lt) || VU(Ut, et, Lt)
        }
        for (const et of bt) {
          const Lt = HU(et);
          for (const Rt of Object.keys(Lt)) {
            const At = ZU(tt, Rt),
              bt = Lt[Rt];
            if (!0 === bt) {
              const tt = wU(At, ht.maskUrl);
              OR(tt) || VU(Ut, Rt, tt)
            } else {
              const tt = cU(At, pt, ht, bt);
              OR(tt) || VU(Ut, Rt, tt)
            }
          }
        }
        const Gt = cU(ZU(tt, "@graph"), pt, ht);
        return OR(Gt) || VU(Ut, "@graph", Gt), Object.keys(Ut).length ? Ut : null
      }

      function aU(tt, pt, ht) {
        if (!TR(tt)) return null;
        const Rt = ZU(tt, "@context");
        if ("string" != typeof Rt || !/^https?:\/\/schema\.org\/?$/.test(Rt)) return null;
        const At = zU(tt, pt, ht);
        return At ? Lt({
          "@context": "https://schema.org"
        }, At) : null
      }

      function EU(tt) {
        var pt;
        return "SCRIPT" === tt.nodeName && "application/ld+json" === (null === (pt = tt.getAttribute("type")) || void 0 === pt ? void 0 : pt.trim().toLowerCase())
      }

      function SU(tt, pt, ht) {
        if ("string" == typeof pt ? tt.classList.contains(pt) : pt && Array.from(tt.classList).some((tt => (pt.lastIndex = 0, pt.test(tt))))) return !0;
        try {
          return !!ht && tt.matches(ht)
        } catch (tt) {
          return !1
        }
      }

      function JU(tt, pt, ht) {
        for (let Lt = tt; Lt;) {
          if (SU(Lt, pt, ht)) return !0;
          const tt = Lt.parentNode;
          Lt = Lt.parentElement || (tt && tt.nodeType === tt.DOCUMENT_FRAGMENT_NODE ? tt.host : null)
        }
        return !1
      }

      function tG(tt) {
        return EU(tt) ? [tt] : tt.nodeType !== tt.ELEMENT_NODE ? [] : Array.from(tt.querySelectorAll("script")).filter(EU)
      }

      function pG(tt) {
        return TR(tt) ? tt.network_timing : tt
      }
      const hG = uR("[SessionRecording]"),
        LG = [1, 2, 3, 4, 5, 6, 7, 12],
        RG = tt => ({
          rrwebMethod: tt,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function AG() {
        var tt;
        return null == bR || null === (tt = bR.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.rrweb
      }

      function bG() {
        var tt;
        return null === (tt = AG()) || void 0 === tt ? void 0 : tt.record
      }

      function UG(tt) {
        try {
          return JSON.stringify(tt)
        } catch (pt) {
          if (pt instanceof RangeError) throw pt;
          return JSON.stringify(tt, lb())
        }
      }

      function GG(tt) {
        return mU(function(tt, pt) {
          void 0 === pt && (pt = {});
          var ht = function() {
              var tt = 4294967295;
              return {
                p(pt) {
                  for (var ht = tt, Lt = 0; pt.length > Lt; ++Lt) ht = eU[255 & ht ^ pt[Lt]] ^ ht >>> 8;
                  tt = ht
                },
                d: () => 4294967295 ^ tt
              }
            }(),
            Lt = tt.length;
          ht.p(tt);
          var Rt, At, bt, Ut, Gt = (Ut = 10 + ((Rt = pt).filename && Rt.filename.length + 1 || 0), function(tt, pt, ht, Lt, Rt, At) {
              var bt = tt.length,
                Ut = new Wb(Lt + bt + 5 * (1 + Math.floor(bt / 7e3)) + 8),
                Gt = Ut.subarray(Lt, Ut.length - 8),
                et = 0;
              if (!pt || 8 > bt)
                for (var kt = 0; bt >= kt; kt += 65535) {
                  var mt = kt + 65535;
                  bt > mt ? et = bU(Gt, et, tt.subarray(kt, mt)) : (Gt[kt] = At, et = bU(Gt, et, tt.subarray(kt, bt)))
                } else {
                  for (var Tt = GU[pt - 1], Ot = Tt >>> 13, rt = 8191 & Tt, ft = (1 << ht) - 1, Kt = new ub(32768), it = new ub(ft + 1), qt = Math.ceil(ht / 3), ot = 2 * qt, It = function(pt) {
                      return (tt[pt] ^ tt[pt + 1] << qt ^ tt[pt + 2] << ot) & ft
                    }, Qt = new Pb(25e3), Yt = new ub(288), Bt = new ub(32), Dt = 0, Mt = 0, Ct = (kt = 0, 0), jt = 0, lt = 0; bt > kt; ++kt) {
                    var Xt = It(kt),
                      st = 32767 & kt,
                      dt = it[Xt];
                    if (Kt[st] = dt, it[Xt] = st, kt >= jt) {
                      var Wt = bt - kt;
                      if ((Dt > 7e3 || Ct > 24576) && Wt > 423) {
                        et = UU(tt, Gt, 0, Qt, Yt, Bt, Mt, Ct, lt, kt - lt, et), Ct = Dt = Mt = 0, lt = kt;
                        for (var ut = 0; 286 > ut; ++ut) Yt[ut] = 0;
                        for (ut = 0; 30 > ut; ++ut) Bt[ut] = 0
                      }
                      var Pt = 2,
                        gt = 0,
                        Ft = rt,
                        nt = st - dt & 32767;
                      if (Wt > 2 && Xt == It(kt - nt))
                        for (var vt = Math.min(Ot, Wt) - 1, Zt = Math.min(32767, kt), yt = Math.min(258, Wt); Zt >= nt && --Ft && st != dt;) {
                          if (tt[kt + Pt] == tt[kt + Pt - nt]) {
                            for (var Nt = 0; yt > Nt && tt[kt + Nt] == tt[kt + Nt - nt]; ++Nt);
                            if (Nt > Pt) {
                              if (Pt = Nt, gt = nt, Nt > vt) break;
                              var wt = Math.min(nt, Nt - 2),
                                xt = 0;
                              for (ut = 0; wt > ut; ++ut) {
                                var Ht = kt - nt + ut + 32768 & 32767,
                                  Vt = Ht - Kt[Ht] + 32768 & 32767;
                                Vt > xt && (xt = Vt, dt = Ht)
                              }
                            }
                          }
                          nt += (st = dt) - (dt = Kt[st]) + 32768 & 32767
                        }
                      if (gt) {
                        Qt[Ct++] = 268435456 | yb[Pt] << 18 | Nb[gt];
                        var ct = 31 & yb[Pt],
                          zt = 31 & Nb[gt];
                        Mt += gb[ct] + Fb[zt], ++Yt[257 + ct], ++Bt[zt], jt = kt + Pt, ++Dt
                      } else Qt[Ct++] = tt[kt], ++Yt[tt[kt]]
                    }
                  }
                  et = UU(tt, Gt, At, Qt, Yt, Bt, Mt, Ct, lt, kt - lt, et)
                }
              return Jb(Ut, 0, Lt + Sb(et) + 8)
            }(At = tt, null == (bt = pt).level ? 6 : bt.level, null == bt.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(At.length)))) : 12 + bt.mem, Ut, 0, !0)),
            et = Gt.length;
          return function(tt, pt) {
            var ht = pt.filename;
            if (tt[0] = 31, tt[1] = 139, tt[2] = 8, tt[8] = 2 > pt.level ? 4 : 9 == pt.level ? 2 : 0, tt[9] = 3, 0 != pt.mtime && kU(tt, 4, Math.floor(new Date(pt.mtime || Date.now()) / 1e3)), ht) {
              tt[3] = 8;
              for (var Lt = 0; ht.length >= Lt; ++Lt) tt[Lt + 10] = ht.charCodeAt(Lt)
            }
          }(Gt, pt), kU(Gt, et - 8, ht.d()), kU(Gt, et - 4, Lt), Gt
        }(function(tt) {
          var pt = tt.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(tt);
          for (var ht = new Wb(tt.length + (tt.length >>> 1)), Lt = 0, Rt = function(tt) {
              ht[Lt++] = tt
            }, At = 0; pt > At; ++At) {
            if (Lt + 5 > ht.length) {
              var bt = new Wb(Lt + 8 + (pt - At << 1));
              bt.set(ht), ht = bt
            }
            var Ut = tt.charCodeAt(At);
            128 > Ut ? Rt(Ut) : 2048 > Ut ? (Rt(192 | Ut >>> 6), Rt(128 | 63 & Ut)) : Ut > 55295 && 57344 > Ut ? (Rt(240 | (Ut = 65536 + (1047552 & Ut) | 1023 & tt.charCodeAt(++At)) >>> 18), Rt(128 | Ut >>> 12 & 63), Rt(128 | Ut >>> 6 & 63), Rt(128 | 63 & Ut)) : (Rt(224 | Ut >>> 12), Rt(128 | Ut >>> 6 & 63), Rt(128 | 63 & Ut))
          }
          return Jb(ht, 0, Lt)
        }(UG(tt))), !0)
      }

      function eG(tt) {
        return kG.apply(this, arguments)
      }

      function kG() {
        return kG = At((function*(tt) {
          const pt = yield function(tt) {
            return lR.apply(this, arguments)
          }(UG(tt), fU.DEBUG, {
            rethrow: !0
          });
          return mU(new Uint8Array(yield pt.arrayBuffer()), !0)
        })), kG.apply(this, arguments)
      }
      let mG, TG;
      const OG = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let rG = !1;

      function fG(tt) {
        var pt;
        return kR(tt) && 0 === tt.length ? (mG = null !== (pt = mG) && void 0 !== pt ? pt : GG([]), mG) : GG(tt)
      }

      function KG(tt) {
        return iG.apply(this, arguments)
      }

      function iG() {
        return (iG = At((function*(tt) {
          var pt;
          return kR(tt) && 0 === tt.length ? mG || (TG = null !== (pt = TG) && void 0 !== pt ? pt : eG([]).then((tt => (mG = tt, tt))).catch((tt => {
            throw mG = void 0, TG = void 0, tt
          })), TG) : eG(tt)
        }))).apply(this, arguments)
      }

      function qG(tt) {
        return OG && !rG && function(tt) {
          return 2 === tt.type || 3 === tt.type && (0 === tt.data.source || 8 === tt.data.source)
        }(tt)
      }

      function oG(tt) {
        return {
          event: tt,
          size: sb(tt)
        }
      }

      function IG(tt, pt) {
        return Lt(Lt({}, tt), {}, {
          data: pt,
          cv: "2024-10"
        })
      }

      function QG(tt, pt) {
        return Lt(Lt({}, tt), {}, {
          cv: "2024-10",
          data: Lt(Lt({}, tt.data), pt)
        })
      }

      function YG(tt) {
        try {
          if (2 === tt.type) return oG(IG(tt, GG(tt.data)));
          if (3 === tt.type && 0 === tt.data.source) return oG(QG(tt, {
            texts: fG(tt.data.texts),
            attributes: fG(tt.data.attributes),
            removes: fG(tt.data.removes),
            adds: fG(tt.data.adds)
          }));
          if (3 === tt.type && 8 === tt.data.source) return oG(QG(tt, {
            adds: tt.data.adds ? GG(tt.data.adds) : void 0,
            removes: tt.data.removes ? GG(tt.data.removes) : void 0
          }))
        } catch (tt) {
          hG.warn("could not compress event - will use uncompressed event", tt)
        }
        return {
          event: tt,
          size: Xb(tt)
        }
      }

      function BG() {
        return (BG = At((function*(tt) {
          try {
            if (2 === tt.type) return oG(IG(tt, yield eG(tt.data)));
            if (3 === tt.type && 0 === tt.data.source) {
              const [pt, ht, Lt, Rt] = yield Promise.all([KG(tt.data.texts), KG(tt.data.attributes), KG(tt.data.removes), KG(tt.data.adds)]);
              return oG(QG(tt, {
                texts: pt,
                attributes: ht,
                removes: Lt,
                adds: Rt
              }))
            }
            if (3 === tt.type && 8 === tt.data.source) {
              const [pt, ht] = yield Promise.all([tt.data.adds ? eG(tt.data.adds) : void 0, tt.data.removes ? eG(tt.data.removes) : void 0]);
              return oG(QG(tt, {
                adds: pt,
                removes: ht
              }))
            }
          } catch (pt) {
            return (tt => {
              if (!tt || "object" != typeof tt) return !1;
              const pt = "name" in tt ? String(tt.name) : "";
              return (tt => !(!tt || "object" != typeof tt) && "NotReadableError" === ("name" in tt ? String(tt.name) : ""))(tt) || pt === BR
            })(pt) && (rG = !0), hG.warn("could not compress event asynchronously - trying synchronous compression", pt), YG(tt)
          }
          return {
            event: tt,
            size: Xb(tt)
          }
        }))).apply(this, arguments)
      }

      function DG(tt, pt) {
        return 5 === tt.type && tt.data.tag === pt
      }

      function MG(tt) {
        return DG(tt, "sessionIdle")
      }

      function CG(tt) {
        return DG(tt, "$session_ending")
      }

      function jG(tt) {
        return DG(tt, "$session_starting")
      }
      var lG = class {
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
          return MU(this._instance.get_property(NA), this.sessionId)
        }
        get zt() {
          var tt;
          const pt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.sampleRate;
          return iR(pt) ? pt : null
        }
        get ie() {
          var tt, pt;
          return null !== (tt = null === (pt = this.re) || void 0 === pt ? void 0 : pt.getMinimumDuration(this.sessionId)) && void 0 !== tt ? tt : null
        }
        constructor(tt, pt) {
          this._instance = tt, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (tt, pt, ht) => {
            var Lt, Rt, At, bt;
            if (!ht) return;
            if (tt === this.Xt && pt === this.je) return;
            const Ut = !ht.noSessionId && (ht.activityTimeout || ht.sessionPastMaximumLength),
              Gt = this.Xt,
              et = this.je;
            var kt;
            if (Ut && this.Vt("$session_ending", {
                currentSessionId: Gt,
                currentWindowId: et,
                nextSessionId: tt,
                nextWindowId: pt,
                changeReason: ht,
                lastActivityTimestamp: this.le,
                flushed_size: null === (kt = this.Be) || void 0 === kt ? void 0 : kt.currentTrackedSize(Gt)
              }), null === (Lt = this._instance.persistence) || void 0 === Lt || Lt.unregister("$debug_first_full_snapshot_timestamp"), null === (Rt = AG()) || void 0 === Rt || null === (At = Rt.resetMaxDepthState) || void 0 === At || At.call(Rt), this.Vt("$session_id_change", {
                sessionId: tt,
                windowId: pt,
                changeReason: ht
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === tt && this.je === pt)) {
              const pt = this.Xt !== tt && !1 !== this.de;
              this.de = "unknown", this.He(pt)
            }
            Ut && this.Vt("$session_starting", {
              previousSessionId: Gt,
              previousWindowId: et,
              nextSessionId: tt,
              nextWindowId: pt,
              changeReason: ht,
              lastActivityTimestamp: this.le
            }), null === (bt = this.re) || void 0 === bt || bt.makeSamplingDecisions(tt)
          }, this.Ue = !1, this.We = () => {
            var tt;
            return (null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var tt, pt;
            if (0 === this.Rt.data.length) return null;
            const ht = null === (tt = this.Rt.data[0]) || void 0 === tt ? void 0 : tt.timestamp,
              Lt = null === (pt = this.Rt.data[this.Rt.data.length - 1]) || void 0 === pt ? void 0 : pt.timestamp;
            return iR(ht) && iR(Lt) ? Lt - ht : null
          }, this.Ge = () => {
            var tt, pt;
            const ht = this.ie;
            if (!iR(ht)) return !1;
            if (null === (tt = null === (pt = this._instance.config.session_recording) || void 0 === pt ? void 0 : pt.strictMinimumDuration) || void 0 === tt || !tt) {
              const tt = this.Qe;
              return iR(tt) && tt >= 0 && ht > tt
            }
            if (this.We()) return !1;
            const Lt = this.Ve();
            return !!fR(Lt) || ht > Lt || (null === (Rt = this._instance.persistence) || void 0 === Rt || Rt.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Rt
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == LR ? void 0 : LR.visibilityState) && ("visible" === LR.visibilityState && (this.Je = !0), this.Vt("window " + LR.visibilityState, {}))
          }, this.Je = null == pt || pt;
          const {
            sessionId: ht,
            windowId: Lt,
            sessionStartTimestamp: Rt
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = ht, this.je = Lt, this._sessionStartTimestamp = Rt, this.et = new Bb(this._instance), this.Y = new Yb(this._instance), this.tt = new Db(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || hG.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new KU(this._instance)
        }
        setDocumentWasEverVisible(tt) {
          tt && (this.Je = !0)
        }
        get ln() {
          var tt, pt, ht, Lt, Rt, At, bt, Ut, Gt;
          const et = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.masking,
            kt = {
              maskAllInputs: null === (pt = this._instance.config.session_recording) || void 0 === pt ? void 0 : pt.maskAllInputs,
              maskTextSelector: null === (ht = this._instance.config.session_recording) || void 0 === ht ? void 0 : ht.maskTextSelector,
              blockSelector: null === (Lt = this._instance.config.session_recording) || void 0 === Lt ? void 0 : Lt.blockSelector,
              maskAllElementAttributes: null === (Rt = this._instance.config.session_recording) || void 0 === Rt ? void 0 : Rt.maskAllElementAttributes
            },
            mt = null !== (At = null == kt ? void 0 : kt.maskAllInputs) && void 0 !== At ? At : null == et ? void 0 : et.maskAllInputs,
            Tt = null !== (bt = null == kt ? void 0 : kt.maskTextSelector) && void 0 !== bt ? bt : null == et ? void 0 : et.maskTextSelector,
            Ot = null !== (Ut = null == kt ? void 0 : kt.blockSelector) && void 0 !== Ut ? Ut : null == et ? void 0 : et.blockSelector,
            rt = null !== (Gt = null == kt ? void 0 : kt.maskAllElementAttributes) && void 0 !== Gt ? Gt : null == et ? void 0 : et.maskAllElementAttributes;
          return OR(mt) && OR(Tt) && OR(Ot) && OR(rt) ? void 0 : {
            maskAllInputs: null == mt || mt,
            maskTextSelector: Tt,
            blockSelector: Ot,
            maskAllElementAttributes: rt
          }
        }
        un() {
          var tt;
          if (this.xe) return;
          const pt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.masking;
          if (KR(pt)) return;
          const ht = this._instance.config.session_recording,
            Lt = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((tt => {
              const Lt = null == ht ? void 0 : ht[tt],
                Rt = pt[tt];
              return !OR(Lt) && Lt !== Rt
            }));
          0 !== Lt.length && (this.xe = !0, hG.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Lt.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == ht ? void 0 : ht.maskAllInputs,
              maskTextSelector: null == ht ? void 0 : ht.maskTextSelector,
              blockSelector: null == ht ? void 0 : ht.blockSelector,
              maskAllElementAttributes: null == ht ? void 0 : ht.maskAllElementAttributes
            },
            project: pt
          }))
        }
        get cn() {
          var tt;
          return IR(null === (tt = this._instance.config.session_recording.canvasCapture) || void 0 === tt ? void 0 : tt.resolutionScale, .1, 1, uR("canvas recording resolution scale"), 1)
        }
        get dn() {
          var tt, pt, ht, Lt, Rt, At, bt;
          const Ut = this._instance.config.session_recording.captureCanvas,
            Gt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.canvasRecording,
            et = null !== (pt = null !== (ht = null == Ut ? void 0 : Ut.recordCanvas) && void 0 !== ht ? ht : null == Gt ? void 0 : Gt.enabled) && void 0 !== pt && pt,
            kt = null !== (Lt = null !== (Rt = null == Ut ? void 0 : Ut.canvasFps) && void 0 !== Rt ? Rt : null == Gt ? void 0 : Gt.fps) && void 0 !== Lt ? Lt : 4;
          let mt = null !== (At = null !== (bt = null == Ut ? void 0 : Ut.canvasQuality) && void 0 !== bt ? bt : null == Gt ? void 0 : Gt.quality) && void 0 !== At ? At : .4;
          if ("string" == typeof mt) {
            const tt = parseFloat(mt);
            mt = isNaN(tt) ? .4 : tt
          }
          return {
            enabled: et,
            fps: IR(kt, 0, 12, uR("canvas recording fps"), 4),
            quality: IR(mt, 0, 1, uR("canvas recording quality"), .4)
          }
        }
        get hn() {
          var tt;
          const pt = !!(null === (tt = this.ne) || void 0 === tt ? void 0 : tt.consoleLogRecordingEnabled),
            ht = this._instance.config.enable_recording_console_log;
          return null != ht ? ht : pt
        }
        get fm() {
          var tt, pt, ht;
          const Lt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.networkPayloadCapture,
            Rt = {
              recordHeaders: null === (pt = this._instance.config.session_recording) || void 0 === pt ? void 0 : pt.recordHeaders,
              recordBody: null === (ht = this._instance.config.session_recording) || void 0 === ht ? void 0 : ht.recordBody
            },
            At = (null == Rt ? void 0 : Rt.recordHeaders) || (null == Lt ? void 0 : Lt.recordHeaders),
            bt = (null == Rt ? void 0 : Rt.recordBody) || (null == Lt ? void 0 : Lt.recordBody),
            Ut = pG(this._instance.config.capture_performance),
            Gt = pG(null == Lt ? void 0 : Lt.capturePerformance),
            et = !!(qR(Ut) ? Ut : Gt);
          return At || bt || et ? {
            recordHeaders: At,
            recordBody: bt,
            recordPerformance: et
          } : void 0
        }
        vn() {
          var tt, pt;
          const ht = [],
            Rt = null === (tt = bR.__PosthogExtensions__) || void 0 === tt || null === (tt = tt.rrwebPlugins) || void 0 === tt ? void 0 : tt.getRecordConsolePlugin;
          Rt && this.hn && ht.push(Rt());
          const At = null === (pt = bR.__PosthogExtensions__) || void 0 === pt || null === (pt = pt.rrwebPlugins) || void 0 === pt ? void 0 : pt.getRecordNetworkPlugin;
          if (this.fm && mR(At))
            if (!FR.includes(RR.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const tt = mR(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              ht.push(At(Lt(Lt({}, ((tt, pt, ht) => {
                const Rt = {
                    payloadSizeLimitBytes: pA.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...pA.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...pt.payloadHostDenyList || [], ...pA.payloadHostDenyList]
                  },
                  At = !1 !== tt.session_recording.recordHeaders && pt.recordHeaders,
                  bt = !1 !== tt.session_recording.recordBody && pt.recordBody,
                  Ut = !1 !== tt.capture_performance && pt.recordPerformance,
                  Gt = (tt => {
                    const pt = tA(tt);
                    return tt => ((null == tt ? void 0 : tt.requestBody) && (tt.requestBody = UA(tt.requestBody, tt.requestHeaders, pt, "Request")), (null == tt ? void 0 : tt.responseBody) && (tt.responseBody = UA(tt.responseBody, tt.responseHeaders, pt, "Response")), tt)
                  })(Rt),
                  et = pt => {
                    return Gt(((tt, pt, ht) => {
                      var Lt;
                      if (null == ht ? void 0 : ht(tt.name)) return;
                      const Rt = nR(tt.name);
                      let At = 0 === pt.indexOf("http") ? null === (Lt = nR(pt)) || void 0 === Lt ? void 0 : Lt.pathname : pt;
                      "/" === At && (At = "");
                      const bt = null == Rt ? void 0 : Rt.pathname.replace(At || "", "");
                      return Rt && bt && bA.some((tt => 0 === bt.indexOf(tt))) ? void 0 : tt
                    })((AA((Lt = pt).requestHeaders), AA(Lt.responseHeaders), Lt), tt.api_host, ht));
                    var Lt
                  },
                  kt = mR(tt.session_recording.maskNetworkRequestFn);
                return kt && mR(tt.session_recording.maskCapturedNetworkRequestFn) ? WR.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : kt && (tt.session_recording.maskCapturedNetworkRequestFn = pt => {
                  const ht = tt.session_recording.maskNetworkRequestFn({
                    url: pt.name
                  });
                  return !ht && pt.isInitial ? ht : Lt(Lt({}, pt), {}, {
                    name: null == ht ? void 0 : ht.url
                  })
                }), Rt.maskRequestFn = mR(tt.session_recording.maskCapturedNetworkRequestFn) ? pt => {
                  var ht, Lt;
                  const Rt = et(pt);
                  if (!Rt) return;
                  const At = Rt.isInitial ? {
                      name: "",
                      entryType: Rt.entryType,
                      startTime: Rt.startTime,
                      duration: Rt.duration,
                      endTime: Rt.endTime,
                      timeOrigin: Rt.timeOrigin,
                      timestamp: Rt.timestamp,
                      isInitial: !0
                    } : void 0,
                    bt = null === (ht = (Lt = tt.session_recording).maskCapturedNetworkRequestFn) || void 0 === ht ? void 0 : ht.call(Lt, Rt);
                  return KR(bt) && At ? (eA.add(At), At) : null != bt ? bt : void 0
                } : tt => function(tt) {
                  if (!OR(tt)) return tt.requestBody = GA(tt.requestBody, "Request"), tt.responseBody = GA(tt.responseBody, "Response"), tt
                }(et(tt)), Lt(Lt(Lt({}, pA), Rt), {}, {
                  recordHeaders: At,
                  recordBody: bt,
                  recordPerformance: Ut,
                  recordInitialRequests: Ut,
                  streamNetworkBody: !0 === tt.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fm, tt)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else hG.info("NetworkCapture not started because we are on localhost.");
          return ht
        }
        pn(tt) {
          return this._instance.config.disable_capture_url_hashes ? YR(tt) : tt
        }
        mn(tt) {
          const pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? YR(tt) : this.pn(tt),
            ht = this._instance.config.mask_personal_data_properties ? [...lU, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(tt, pt) {
            if (!tt || !pt || !pt.length) return tt;
            const ht = tt.split("#"),
              Lt = ht[1],
              Rt = (ht[0] || "").split("?"),
              At = Rt[1],
              bt = Rt[0],
              Ut = (At || "").split("&"),
              Gt = [];
            for (let kt = 0; Ut.length > kt; kt++) {
              const tt = Ut[kt].split("=");
              kR(tt) && (pt.includes(tt[0]) ? Gt.push(tt[0] + "=<masked>") : Gt.push(Ut[kt]))
            }
            let et = bt;
            return null != At && (et += "?" + Gt.join("&")), null != Lt && (et += "#" + Lt), et
          }(pt, ht))
        }
        gn(tt) {
          const pt = this._instance.config.session_recording;
          if (pt.maskCapturedNetworkRequestFn) {
            var ht;
            const Lt = pt.maskCapturedNetworkRequestFn({
              name: tt
            });
            return null !== (ht = null == Lt ? void 0 : Lt.name) && void 0 !== ht ? ht : null == Lt ? void 0 : Lt.url
          }
          if (pt.maskNetworkRequestFn) {
            const ht = pt.maskNetworkRequestFn({
              url: tt
            });
            return null == ht ? void 0 : ht.url
          }
          return tt
        }
        yn(tt) {
          try {
            return tt.rrwebMethod(), !0
          } catch (pt) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: tt.enqueuedAt || Date.now(),
              attempt: tt.attempt + 1,
              rrwebMethod: tt.rrwebMethod
            }) : hG.warn("could not emit queued rrweb event.", pt, tt), !1
          }
        }
        Vt(tt, pt) {
          return this.yn(RG((() => bG().addCustomEvent(tt, pt))))
        }
        bn() {
          var tt;
          return this.ae && !0 === (null === (tt = this._instance.config.session_recording) || void 0 === tt ? void 0 : tt.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(tt) {
          if (!this.bn()) return !1;
          try {
            const pt = bG();
            return !!pt && (pt.addCustomEvent("$json_ld", tt), this.bn())
          } catch (tt) {
            return !1
          }
        }
        kn() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var pt;
            return null === (pt = this._n) || void 0 === pt ? void 0 : pt.scan(tt)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !pR) return;
            const tt = new URL(pR.location.href),
              pt = this.mn(tt.origin + tt.pathname + tt.search);
            this.xn !== pt && (this.xn = pt, this.Vt("$url_changed", {
              href: pt
            }))
          } catch (tt) {}
        }
        Cn() {
          if (this.ce.length) {
            const tt = [...this.ce];
            this.ce = [], tt.forEach((tt => {
              Date.now() - tt.enqueuedAt > 2e3 || this.yn(tt)
            }))
          }
        }
        jt() {
          return this.yn(RG((() => bG().takeFullSnapshot())))
        }
        get In() {
          var tt, pt, ht;
          if ((null === (tt = this.re) || void 0 === tt ? void 0 : tt.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Lt;
            const tt = null === (Lt = this._instance.config.session_recording) || void 0 === Lt ? void 0 : Lt.trigger_pending_buffer_interval_millis;
            return iR(tt) && Number.isFinite(tt) && tt >= 1e3 && 36e5 >= tt ? tt : 6e4
          }
          return null !== (pt = null === (ht = this._instance.config.session_recording) || void 0 === ht ? void 0 : ht.full_snapshot_interval_millis) && void 0 !== pt ? pt : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const tt = this.In;
          tt && (this.Tn = setInterval((() => {
            this.jt()
          }), tt))
        }
        Bt(tt) {
          "event" === tt && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var tt;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (tt = this._n) || void 0 === tt || tt.scan(), clearInterval(this.Tn), hG.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var tt;
          this.Y.urlBlocked && (null === (tt = this._n) || void 0 === tt || tt.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), hG.info("recording resumed"))
        }
        $n(tt, pt) {
          var ht;
          if ("event" === tt && this.Rn(), !this.ue && (null === (ht = this.re) || void 0 === ht ? void 0 : ht.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Lt, Rt;
              const ht = "url" === tt ? wA : xA;
              null === (Lt = this._instance.persistence) || void 0 === Lt || Lt.register({
                [ht]: this.sessionId
              }), null === (Rt = this.re) || void 0 === Rt || Rt.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(tt + "_trigger_matched", {
                ["url" === tt ? "matchedUrl" : "matchedEvent"]: pt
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
          const tt = this._instance.get_property("$session_recording_remote_config");
          if (!tt) return;
          let pt;
          try {
            pt = TR(tt) ? tt : JSON.parse(tt)
          } catch (tt) {
            return void hG.warn("persisted remote config for session recording is invalid and will be ignored", tt)
          }
          if (!this.isStarted && !this.Ue) {
            var ht;
            const Lt = null !== (ht = pt.cache_timestamp) && void 0 !== ht ? ht : Date.now();
            if (Date.now() - Lt > 36e5) return void hG.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Lt,
              persistedConfig: tt
            })
          }
          return pt
        }
        On(tt, pt, ht) {
          this._instance.get_property(tt) && (pt(), ht())
        }
        start(tt) {
          var pt, ht;
          const Lt = this.ne;
          if (!Lt) return void hG.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const tt = !1 !== this.de && !this.we;
            this.Ke(tt ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = tt, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Rt,
            windowId: At,
            sessionStartTimestamp: bt
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Rt, this.je = At, this._sessionStartTimestamp = bt, this.Ln(), null === (pt = this._instance.persistence) || void 0 === pt || pt.unregister("$debug_first_full_snapshot_timestamp"), (null == Lt ? void 0 : Lt.endpoint) && (this.oe = null == Lt ? void 0 : Lt.endpoint), this.re = 2 === (null == Lt ? void 0 : Lt.version) && (null == Lt ? void 0 : Lt.triggerGroups) && Lt.triggerGroups.length > 0 ? new jU(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new CU(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Lt), null === (ht = this.Wt) || void 0 === ht || ht.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((tt, pt) => this.$n(tt, pt))), this.On(nA, (() => {
            this.overrideSampling()
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(nA)
          })), this.On(vA, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(vA)
          })), this.On(yA, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(yA)
          })), this.On(ZA, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(ZA)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (gR(pR, "beforeunload", this.Ze), gR(pR, "pagehide", this.en), gR(pR, "offline", this.nn), gR(pR, "online", this.rn), gR(LR, "visibilitychange", this.sn), !this.De && mR(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && mR(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((tt, pt, ht) => {
              var Lt;
              null === (Lt = this.Ne) || void 0 === Lt || Lt.call(this), this.Ne = void 0, this.qe(tt, pt, ht)
            }))
          })) : mR(this.Yt.on) || hG.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), KR(this.Le) && (this.Le = this._instance.on("eventCaptured", (tt => {
            try {
              if ("$pageview" === tt.event) {
                const pt = (null == tt ? void 0 : tt.properties.$current_url) ? this.mn(tt.properties.$current_url) : "";
                if (!pt) return;
                this.Vt("$pageview", {
                  href: pt
                })
              }
            } catch (tt) {
              hG.error("Could not add $pageview to rrweb session", tt)
            }
          }))), "active" === this.status && this.qt(tt || "recording_initialized"))
        }
        Fn() {
          var tt, pt, ht, Lt, Rt, At;
          null == pR || pR.removeEventListener("beforeunload", this.Ze), null == pR || pR.removeEventListener("pagehide", this.en), null == pR || pR.removeEventListener("offline", this.nn), null == pR || pR.removeEventListener("online", this.rn), null == LR || LR.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (tt = this.Le) || void 0 === tt || tt.call(this), this.Le = void 0, null === (pt = this.Wt) || void 0 === pt || pt.call(this), this.Wt = void 0, null === (ht = this.De) || void 0 === ht || ht.call(this), this.De = void 0, null === (Lt = this.Fe) || void 0 === Lt || Lt.call(this), this.Fe = void 0, null === (Rt = this.Ne) || void 0 === Rt || Rt.call(this), this.Ne = void 0, null === (At = this.re) || void 0 === At || At.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var tt, pt;
          null === (tt = this.Bn) || void 0 === tt || tt.stop(), this.ce = [], null === (pt = this._n) || void 0 === pt || pt.stop(), this._n = void 0, this.ae = !1;
          try {
            var ht;
            null === (ht = this.se) || void 0 === ht || ht.call(this)
          } catch (tt) {
            hG.warn("could not stop rrweb", tt)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const tt = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            tt === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), hG.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), hG.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), hG.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(tt) {
          this.Ue = !0, this.le = Date.now();
          try {
            var pt, ht;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (pt = AG()) || void 0 === pt || null === (ht = pt.resetSnapshotCostState) || void 0 === ht || ht.call(pt), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(tt ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(tt) {
          let {
            preserveLogDedup: pt = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !OR(tt), this.Hn = tt, OR(tt)) return void(pt || (this.Vn = void 0));
          if (this.Ue) return;
          const ht = `${this.sessionId}:${tt}`;
          ht !== this.Vn && (this.Vn = ht, hG.info(`holding buffer: ${tt}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: tt = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, tt && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), hG.info("discarded")
        }
        Qn(tt, pt, ht, Lt, Rt) {
          if (-1 === ht) return this.me += 1, void hG.warn("could not stringify event - dropping it to keep the rest of the recording");
          const At = {
            $snapshot_bytes: ht,
            $snapshot_data: pt,
            $session_id: Lt,
            $window_id: Rt
          };
          "disabled" !== this.status ? (this.Zn(tt, Lt), this.Jn(At)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (tt) {
            this.Se || (this.Se = !0, hG.error("could not track full snapshot cost", tt))
          }
        }
        Xn() {
          var tt, pt;
          const ht = null === (tt = AG()) || void 0 === tt || null === (pt = tt.getLastSnapshotCost) || void 0 === pt ? void 0 : pt.call(tt);
          ht && ht !== this.Wn && (this.Wn = ht, 500 > ht.durationMs || hG.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(ht.durationMs),
            stylesheetMs: Math.round(ht.stylesheetMs),
            nodeCount: ht.nodeCount,
            cssRuleCount: ht.cssRuleCount,
            nonDeferrableCssRuleCount: ht.nonDeferrableCssRuleCount,
            deferredStylesheetCount: ht.deferredStylesheetCount
          }))
        }
        Zn(tt, pt) {
          2 !== tt.type ? 3 === tt.type && (OR(this.Te) || this.Te === pt || this.Re === pt || (this.Re = pt, hG.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: pt
          }), this.jt())) : this.Te = pt
        }
        Yn(tt) {
          tt.counted && tt.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), tt.counted = !1, this.Ae = this.Ae.filter((pt => pt !== tt))
        }
        ti(tt, pt, ht) {
          tt.processed || tt.generation !== this.Oe || (tt.processed = !0, this.Qn(tt.event, pt, ht, tt.targetSessionId, tt.targetWindowId))
        }
        ei(tt) {
          try {
            let pt, ht = tt.event;
            if (tt.compressionEnabled) try {
              ({
                event: ht,
                size: pt
              } = YG(tt.event))
            } catch (tt) {
              hG.warn("could not process queued compression event - will use uncompressed event", tt)
            }
            OR(pt) && (pt = Xb(tt.event));
            try {
              this.ti(tt, ht, pt)
            } catch (tt) {
              hG.warn("could not capture queued compression event", tt)
            }
          } finally {
            this.Yn(tt)
          }
        }
        Xe() {
          [...this.Ae].forEach((tt => {
            try {
              this.ei(tt)
            } catch (tt) {
              hG.warn("could not drain queued compression event", tt)
            }
          }))
        }
        ni(tt, pt, ht, Lt) {
          var Rt = this;
          const bt = {
            event: tt,
            compressionEnabled: pt,
            targetSessionId: ht,
            targetWindowId: Lt,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(bt), this.$e += 1;
          const Ut = (Gt = At((function*() {
            try {
              if (bt.processed) return;
              let ht, Lt;
              try {
                const Rt = pt ? qG(tt) ? yield function(tt) {
                  return BG.apply(this, arguments)
                }(tt): YG(tt): {
                  event: tt,
                  size: Xb(tt)
                };
                ht = Rt.event, Lt = Rt.size
              } catch (pt) {
                hG.warn("could not process queued compression event - will use uncompressed event", pt), ht = tt, Lt = Xb(tt)
              }
              Rt.ti(bt, ht, Lt)
            } finally {
              Rt.Yn(bt)
            }
          })), function() {
            return Gt.apply(this, arguments)
          });
          var Gt;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Ut) : Ut()
        }
        onRRwebEmit(tt) {
          var pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !tt || !TR(tt)) return;
          if (4 === tt.type) {
            const pt = this.mn(tt.data.href);
            if (this.xn = pt, !pt) return;
            tt.data.href = pt
          } else this.Sn();
          if (null === (pt = this.re) || void 0 === pt || pt.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((tt, pt) => this.$n(tt, pt))), this.Y.urlBlocked && (5 !== (kt = tt).type || "recording paused" !== kt.data.tag)) return;
          2 === tt.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (mt = this.Bn) || void 0 === mt || mt.reset(), null === (Tt = this._instance.persistence) || void 0 === Tt || Tt.register_once({
            $debug_first_full_snapshot_timestamp: tt.timestamp
          }, void 0));
          const Ot = 2 === tt.type && (null === (ht = this.re) || void 0 === ht ? void 0 : ht.hasPendingTriggers(this.sessionId));
          Ot && this.ii();
          const rt = this.Bn ? this.Bn.throttleMutations(tt) : tt;
          if (!rt) return void(!0 === this.de && this.he++);
          const ft = function(tt) {
              const pt = tt;
              if (pt && TR(pt) && 6 === pt.type && TR(pt.data) && "rrweb/console@1" === pt.data.plugin) {
                pt.data.payload.payload.length > 10 && (pt.data.payload.payload = pt.data.payload.payload.slice(0, 10), pt.data.payload.payload.push("...[truncated]"));
                const ht = [];
                for (let tt = 0; pt.data.payload.payload.length > tt; tt++) ht.push(pt.data.payload.payload[tt] && pt.data.payload.payload[tt].length > 2e3 ? pt.data.payload.payload[tt].slice(0, 2e3) + "...[truncated]" : pt.data.payload.payload[tt]);
                return pt.data.payload.payload = ht, tt
              }
              return tt
            }(rt),
            Kt = function(tt) {
              return CG(tt) ? tt.data.payload : null
            }(ft),
            it = function(tt) {
              return jG(tt) ? tt.data.payload : null
            }(ft),
            qt = function(tt) {
              return MG(tt) ? tt.data.payload : null
            }(ft);
          Kt || it ? (null == Kt ? void 0 : Kt.lastActivityTimestamp) && (ft.timestamp = Kt.lastActivityTimestamp) : (null == qt ? void 0 : qt.sessionId) || this.ri(ft);
          const ot = null !== (Lt = null !== (Rt = null !== (At = null == Kt ? void 0 : Kt.currentSessionId) && void 0 !== At ? At : null == it ? void 0 : it.nextSessionId) && void 0 !== Rt ? Rt : null == qt ? void 0 : qt.sessionId) && void 0 !== Lt ? Lt : this.Xt,
            It = null !== (bt = null !== (Ut = null !== (Gt = null == Kt ? void 0 : Kt.currentWindowId) && void 0 !== Gt ? Gt : null == it ? void 0 : it.nextWindowId) && void 0 !== Ut ? Ut : null == qt ? void 0 : qt.windowId) && void 0 !== bt ? bt : this.je;
          if (!0 === this.de && ! function(tt) {
              return MG(tt) || CG(tt) || jG(tt)
            }(ft)) return void(function(tt) {
            return 2 === tt.type || 4 === tt.type || 3 === tt.type && 9 !== tt.data.source
          }(ft) && this.he++);
          2 === ft.type && (this.he = 0), qt && (ft.timestamp = qt.lastActivityTimestamp + qt.threshold);
          const Qt = this.ae;
          this.ae = !0, Ot ? this.kn(!0) : Qt || this.kn();
          const Yt = null === (et = this._instance.config.session_recording.compress_events) || void 0 === et || et;
          if (5 === ft.type && "$json_ld" === ft.data.tag) {
            let pt;
            try {
              pt = pR ? this.mn(pR.location.href) : void 0
            } catch (tt) {}
            ft.data.href = pt
          }
          if (this.$e > 0 || Yt && qG(ft)) return void this.ni(ft, Yt, ot, It);
          const {
            event: Bt,
            size: Dt
          } = Yt ? YG(ft) : {
            event: ft,
            size: Xb(ft)
          };
          this.Qn(ft, Bt, Dt, ot, It)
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
          }) : Ab
        }
        log(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var ht;
          null === (ht = this._instance.sessionRecording) || void 0 === ht || ht.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: pt,
                trace: [],
                payload: [JSON.stringify(tt)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var tt;
          null === (tt = this._instance.persistence) || void 0 === tt || tt.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(tt) {
          this.$n(tt), this.Rn()
        }
        oi() {
          try {
            var tt;
            const pt = null == pR || null === (tt = pR.location) || void 0 === tt ? void 0 : tt.href;
            if (!pt) return;
            const ht = this.mn(pt);
            if (!ht) return;
            return new URL(ht).hostname || void 0
          } catch (tt) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((tt => 5 === (null == tt ? void 0 : tt.type) && !CG(tt) && !jG(tt)))
        }
        li() {
          var tt, pt;
          return null !== (tt = null === (pt = this.re) || void 0 === pt ? void 0 : pt.getPendingTriggerConditions(this.sessionId)) && void 0 !== tt ? tt : []
        }
        ui(tt) {
          if ("buffering" !== tt) return OR(this.ci) || this._instance.register_for_session({
            [SA]: []
          }), void(this.ci = void 0);
          const pt = this.li();
          if (0 === pt.length) return OR(this.ci) || this._instance.register_for_session({
            [SA]: []
          }), void(this.ci = void 0);
          const ht = pt.join(", "),
            Lt = `${this.sessionId}:${ht}`;
          Lt !== this.ci && (this.ci = Lt, this._instance.register_for_session({
            [SA]: pt
          }), hG.info(`buffering: ${ht}`))
        }
        di() {
          var tt;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.hi) && rU.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, rU.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const tt = rU.Dt(this.an);
          rU.Pt(this.an), TR(tt) && kR(tt.data) && 0 !== tt.data.length && kR(tt.sizes) && tt.sizes.length === tt.data.length && iR(tt.size) && tt.sessionId === this.Xt && tt.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = tt))
        }
        Ye() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var pt;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (tt && this.fi(), this.Rt);
          const ht = this.Rt;
          null === (pt = this.re) || void 0 === pt || pt.ensureSamplingDecision(this.sessionId);
          const Rt = this.Ge(),
            At = this.status;
          if (this.ui(At), "buffering" === At || "paused" === At || "disabled" === At || Rt) return !tt || "active" !== At && "sampled" !== At || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== ht) return this.Rt;
          if (ht.data.length > 0) {
            var bt;
            const tt = this.oi();
            db(ht).forEach((pt => {
              try {
                var ht;
                null === (ht = this.Be) || void 0 === ht || ht.trackSize(pt.sessionId, pt.size), this.mi(Lt(Lt(Lt(Lt({
                  $snapshot_bytes: pt.size,
                  $snapshot_data: pt.data,
                  $session_id: pt.sessionId,
                  $window_id: pt.windowId,
                  $lib: fU.LIB_NAME,
                  $lib_version: fU.LIB_VERSION,
                  $snapshot_host: tt
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (tt) {
                hG.warn("could not capture snapshot chunk - skipping it", tt)
              }
            })), OR(this.pi) || (rU.Pt(this.an), this.pi = void 0), null === (bt = this.re) || void 0 === bt || bt.onFlushComplete()
          }
          return this.tn()
        }
        Jn(tt) {
          var pt;
          const ht = 2 + ((null === (pt = this.Rt) || void 0 === pt ? void 0 : pt.data.length) || 0),
            Lt = tt.$session_id,
            Rt = this.Rt.sessionId !== Lt;
          if (Rt || !0 !== this.de && !this.ge && this.Rt.size + tt.$snapshot_bytes + ht > 943718.4) {
            const pt = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== pt) return;
            Rt && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Lt, this.Rt.windowId = tt.$window_id
          }
          this.ge && (this.be || this.Rt.size + tt.$snapshot_bytes + ht > 943718.4) ? this.be = !0 : (this.Rt.size += tt.$snapshot_bytes, this.Rt.data.push(tt.$snapshot_data), this.Rt.sizes.push(tt.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(tt) {
          this._instance.capture("$snapshot", tt, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var tt, pt;
          const ht = null === (tt = this.Rt) || void 0 === tt ? void 0 : tt.data[(null === (pt = this.Rt) || void 0 === pt ? void 0 : pt.data.length) - 1];
          return ht ? ht.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let tt = -1;
          for (let pt = this.Rt.data.length - 1; pt >= 0; pt--)
            if (4 === this.Rt.data[pt].type) {
              tt = pt;
              break
            } return 0 > tt ? this.tn() : (this.Rt.data = this.Rt.data.slice(tt), this.Rt.sizes = this.Rt.sizes.slice(tt), this.Rt.size = this.Rt.sizes.reduce(((tt, pt) => tt + pt), 0), this.Rt)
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
        qt(tt, pt) {
          this._instance.register_for_session({
            [Rb]: tt
          }), hG.info(tt.replace("_", " "), pt), "session_id_changed" !== tt && this.Vt("$recording_started", Lt({
            reason: tt
          }, pt))
        }
        gi(tt) {
          var pt;
          return 3 === tt.type && -1 !== LG.indexOf(null === (pt = tt.data) || void 0 === pt ? void 0 : pt.source)
        }
        ri(tt) {
          const pt = this.gi(tt);
          pt || !0 === this.de || tt.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: tt.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: ht,
            sessionId: Lt
          } = this.Yt.checkAndGetSessionAndWindowId(!pt, tt.timestamp);
          let Rt = !1;
          if (pt && (this.le = tt.timestamp, this.de)) {
            const pt = "unknown" === this.de;
            this.de = !1, pt || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: tt.type
            }), Rt = !0)
          }
          const At = this.Xt !== Lt,
            bt = this.je !== ht;
          if (this.je = ht, this.Xt = Lt, At || bt) {
            const tt = At && !1 !== this.de;
            tt && (this.de = "unknown"), this.He(tt)
          } else if (pt && this.Rn(), Rt) {
            var Ut;
            const tt = ["sampled", "active"].includes(this.status) || (null === (Ut = this.re) || void 0 === Ut ? void 0 : Ut.hasPendingTriggers(this.sessionId));
            this.he > 0 && tt && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var tt;
          null === (tt = this.re) || void 0 === tt || tt.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var tt;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (tt = this.Be) || void 0 === tt ? void 0 : tt.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [hb]: this.yi,
            [Lb]: this._e
          }
        }
        get yi() {
          var tt, pt, ht;
          return !!this.se && (null === (tt = null === (pt = bG()) || void 0 === pt || null === (ht = pt.isRecording) || void 0 === ht ? void 0 : ht.call(pt)) || void 0 === tt || tt)
        }
        Dn() {
          var tt;
          if (this.se) return;
          this._e = !0;
          const pt = {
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
            ht = this._instance.config.session_recording;
          for (const [kt, mt] of Object.entries(ht || {}))
            if (kt in pt)
              if ("maskInputOptions" === kt) pt.maskInputOptions = Lt({
                password: !0
              }, mt);
              else if ("sampling" === kt) {
            const tt = null != mt ? mt : {},
              ht = {};
            OR(tt.mousemove) || (ht.mousemove = tt.mousemove), OR(tt.mouseInteraction) || (ht.mouseInteraction = tt.mouseInteraction), pt.sampling = ht
          } else pt[kt] = mt;
          var Rt, At, bt, Ut;
          !0 === (null == ht ? void 0 : ht.captureJsonLd) && !0 !== pt.slimDOMOptions && "all" !== pt.slimDOMOptions && (pt.slimDOMOptions = Lt(Lt({}, pt.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (pt.recordCanvas = !0, pt.sampling = Lt(Lt({}, pt.sampling), {}, {
            canvas: this.dn.fps
          }), pt.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, pt.canvasResolutionScale = this.cn, pt.canvasMasking = {
            configured: () => {
              var tt;
              return mR(null === (tt = this._instance.config.session_recording) || void 0 === tt || null === (tt = tt.canvasCapture) || void 0 === tt ? void 0 : tt.maskRegionsFn)
            },
            regionsFn: tt => {
              var pt;
              const ht = null === (pt = this._instance.config.session_recording) || void 0 === pt || null === (pt = pt.canvasCapture) || void 0 === pt ? void 0 : pt.maskRegionsFn;
              if (mR(ht)) try {
                var Lt;
                return null !== (Lt = ht(tt)) && void 0 !== Lt ? Lt : null
              } catch (tt) {
                return this.Ie || (this.Ie = !0, hG.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", tt)), null
              }
            }
          }), this.ln && (pt.maskAllInputs = null === (Rt = this.ln.maskAllInputs) || void 0 === Rt || Rt, pt.maskTextSelector = null !== (At = this.ln.maskTextSelector) && void 0 !== At ? At : void 0, pt.blockSelector = null !== (bt = this.ln.blockSelector) && void 0 !== bt ? bt : void 0, pt.maskAllElementAttributes = null !== (Ut = this.ln.maskAllElementAttributes) && void 0 !== Ut && Ut), pt.maskAllElementAttributes && pt.maskAttributeFn && (pt.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, hG.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Gt = bG();
          if (!Gt) return void hG.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (tt = this.Bn) && void 0 !== tt ? tt : new TU(Gt, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (tt, pt) => {
              const ht = `Too many mutations on node '${tt}'. Rate limiting. This could be due to SVG animations or something similar`;
              hG.info(ht, {
                node: pt
              }), this.log("[SessionRecording] " + ht, "warn")
            },
            onDroppedAttributeMutations: tt => this.fe += tt,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: tt => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += tt
            },
            requestFullSnapshot: () => this.jt()
          });
          const et = this.vn();
          if (this.se = Gt(Lt(Lt({
              emit: tt => {
                this.onRRwebEmit(tt)
              },
              plugins: et,
              errorHandler: (tt, pt) => "rrweb" === pt && (this.Me || (this.Me = !0, hG.error("rrweb internal error - recording will continue but may be incomplete", tt)), !0)
            }, pt), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void hG.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == ht ? void 0 : ht.captureJsonLd) && LR && (null == pR ? void 0 : pR.MutationObserver) && !this._n && (this._n = function(tt, pt, ht) {
            const Lt = new WeakMap,
              Rt = ht.getCaptureState || (() => !0);
            let At = XU;
            const bt = function(tt, pt) {
                const ht = pt.attributeFilter;
                return pt.maskAllElementAttributes || pt.maskAttributeFn || (null == ht ? void 0 : ht.length) && !ht.includes("id") ? WU : ht => {
                  const Lt = tt.getElementById(ht);
                  return !!Lt && "SCRIPT" !== Lt.nodeName && (!pt.isRecordedElement || pt.isRecordedElement(Lt)) && !JU(Lt, pt.blockClass, pt.blockSelector)
                }
              }(tt, ht),
              Ut = pt => {
                try {
                  const Ut = Rt();
                  if (!At || !1 === Ut || !pt.isConnected || pt.ownerDocument !== tt || function(tt, pt) {
                      return JU(tt, pt.blockClass, pt.blockSelector) || JU(tt, pt.maskTextClass, pt.maskTextSelector)
                    }(pt, ht)) return;
                  const Gt = function(tt) {
                    let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU,
                      ht = arguments.length > 2 ? arguments[2] : void 0;
                    if (!tt || tt.length > XU) return null;
                    try {
                      const Lt = JSON.parse(tt),
                        Rt = {
                          maskUrl: ht,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        At = kR(Lt) ? Lt.map((tt => aU(tt, pt, Rt))) : aU(Lt, pt, Rt);
                      if (Rt.exceeded || fR(At) || kR(At) && (!At.length || At.some(fR))) return null;
                      const bt = JSON.stringify(At);
                      return bt.length > 2e4 ? null : [At, bt]
                    } catch (tt) {
                      return null
                    }
                  }(pt.text, bt, ht.maskUrl);
                  if (!Gt) return void Lt.delete(pt);
                  const [et, kt] = Gt;
                  if (fR(Ut)) return void Lt.set(pt, kt);
                  if (Lt.get(pt) !== kt) {
                    if (kt.length > At) return void(At = 0);
                    ht.emit(et) && (Lt.set(pt, kt), At -= kt.length)
                  }
                } catch (tt) {
                  return
                }
              };
            try {
              const ht = new pt((tt => {
                try {
                  if (!At || !1 === Rt()) return;
                  const pt = tt => {
                    for (const pt of tG(tt)) Ut(pt)
                  };
                  for (const ht of tt)
                    if ("childList" === ht.type) EU(ht.target) && Ut(ht.target), ht.addedNodes.forEach(pt);
                    else if ("characterData" === ht.type) {
                    const tt = ht.target.parentNode;
                    tt && EU(tt) && Ut(tt)
                  } else "attributes" === ht.type && EU(ht.target) && Ut(ht.target)
                } catch (tt) {
                  return
                }
              }));
              return ht.observe(tt, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  At && !1 !== Rt() && tG(tt.documentElement).forEach((tt => {
                    pt && Lt.delete(tt), Ut(tt)
                  }))
                },
                stop: () => ht.disconnect()
              }
            } catch (tt) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(LR, pR.MutationObserver, {
            maskUrl: tt => this.mn(tt),
            attributeFilter: pt.attributeFilter,
            blockClass: pt.blockClass,
            blockSelector: pt.blockSelector,
            isRecordedElement: tt => Gt.mirror.getId(tt) > 0,
            maskAllElementAttributes: pt.maskAllElementAttributes,
            maskAttributeFn: pt.maskAttributeFn,
            maskTextClass: pt.maskTextClass,
            maskTextSelector: pt.maskTextSelector,
            getCaptureState: () => {
              var tt;
              return !0 !== (null === (tt = this._instance.config.session_recording) || void 0 === tt ? void 0 : tt.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: tt => this.wn(tt)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = qR(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: pt,
            activePlugins: et.map((tt => null == tt ? void 0 : tt.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(tt, pt) {
          return this.Vt(tt, pt)
        }
      };
      bR.__PosthogExtensions__ = bR.__PosthogExtensions__ || {}, bR.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: tt => ({
          name: "rrweb/console@1",
          observer: tR,
          options: tt
        }),
        getRecordNetworkPlugin: tt => ({
          name: "rrweb/network@1",
          observer: FA,
          options: tt
        })
      }, bR.__PosthogExtensions__.rrweb = {
        record: FL,
        version: "v2",
        wasMaxDepthReached: () => Lh,
        resetMaxDepthState() {
          Lh = !1, hh = !1
        },
        getLastSnapshotCost: () => vt,
        getMutationCost: () => Lt({}, xt),
        getDeferredStylesheetStats: () => Lt({}, Ht),
        getDiscardedDurationSamples: () => st,
        getObserverInitFailures: () => Eh.size ? Array.from(Eh) : void 0,
        resetSnapshotCostState() {
          Pt = 0, gt = 0, Ft = 0, Xt = 0, st = 0, nt = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, vt = null, Zt = null, yt = [], Nt = 0, wt = 0, xt = {
            slowestBatchMs: 0
          }, Ht = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, bR.__PosthogExtensions__.initSessionRecording = (tt, pt) => new lG(tt, pt)
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);