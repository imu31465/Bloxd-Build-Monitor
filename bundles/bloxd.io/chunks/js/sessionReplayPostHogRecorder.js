export const id = 63;
export const ids = [63];
export const modules = {
  41343: () => {
    ! function() {
      function tt(jt) {
        return (tt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        })(jt)
      }

      function jt(jt, bt, dt) {
        return (bt = function(jt) {
          var bt = function(jt) {
            if ("object" != tt(jt) || !jt) return jt;
            var bt = jt[Symbol.toPrimitive];
            if (void 0 !== bt) {
              var dt = bt.call(jt, "string");
              if ("object" != tt(dt)) return dt;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(jt)
          }(jt);
          return "symbol" == tt(bt) ? bt : bt + ""
        }(bt)) in jt ? Object.defineProperty(jt, bt, {
          value: dt,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : jt[bt] = dt, jt
      }

      function bt(tt, jt) {
        var bt = Object.keys(tt);
        if (Object.getOwnPropertySymbols) {
          var dt = Object.getOwnPropertySymbols(tt);
          jt && (dt = dt.filter((function(jt) {
            return Object.getOwnPropertyDescriptor(tt, jt).enumerable
          }))), bt.push.apply(bt, dt)
        }
        return bt
      }

      function dt(tt) {
        for (var dt = 1; arguments.length > dt; dt++) {
          var qt = null != arguments[dt] ? arguments[dt] : {};
          dt % 2 ? bt(Object(qt), !0).forEach((function(bt) {
            jt(tt, bt, qt[bt])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(qt)) : bt(Object(qt)).forEach((function(jt) {
            Object.defineProperty(tt, jt, Object.getOwnPropertyDescriptor(qt, jt))
          }))
        }
        return tt
      }

      function qt(tt, jt, bt, dt, qt, Kt, Wt) {
        try {
          var Dt = tt[Kt](Wt),
            Qt = Dt.value
        } catch (tt) {
          return void bt(tt)
        }
        Dt.done ? jt(Qt) : Promise.resolve(Qt).then(dt, qt)
      }

      function Kt(tt) {
        return function() {
          var jt = this,
            bt = arguments;
          return new Promise((function(dt, Kt) {
            var Wt = tt.apply(jt, bt);

            function Dt(tt) {
              qt(Wt, dt, Kt, Dt, Qt, "next", tt)
            }

            function Qt(tt) {
              qt(Wt, dt, Kt, Dt, Qt, "throw", tt)
            }
            Dt(void 0)
          }))
        }
      }
      const Wt = ["type"];
      var Dt = function(tt) {
          return tt[tt.DomContentLoaded = 0] = "DomContentLoaded", tt[tt.Load = 1] = "Load", tt[tt.FullSnapshot = 2] = "FullSnapshot", tt[tt.IncrementalSnapshot = 3] = "IncrementalSnapshot", tt[tt.Meta = 4] = "Meta", tt[tt.Custom = 5] = "Custom", tt[tt.Plugin = 6] = "Plugin", tt
        }({}),
        Qt = function(tt) {
          return tt[tt.Mutation = 0] = "Mutation", tt[tt.MouseMove = 1] = "MouseMove", tt[tt.MouseInteraction = 2] = "MouseInteraction", tt[tt.Scroll = 3] = "Scroll", tt[tt.ViewportResize = 4] = "ViewportResize", tt[tt.Input = 5] = "Input", tt[tt.TouchMove = 6] = "TouchMove", tt[tt.MediaInteraction = 7] = "MediaInteraction", tt[tt.StyleSheetRule = 8] = "StyleSheetRule", tt[tt.CanvasMutation = 9] = "CanvasMutation", tt[tt.Font = 10] = "Font", tt[tt.Log = 11] = "Log", tt[tt.Drag = 12] = "Drag", tt[tt.StyleDeclaration = 13] = "StyleDeclaration", tt[tt.Selection = 14] = "Selection", tt[tt.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", tt[tt.CustomElement = 16] = "CustomElement", tt
        }({}),
        Ct = function(tt) {
          return tt[tt.MouseUp = 0] = "MouseUp", tt[tt.MouseDown = 1] = "MouseDown", tt[tt.Click = 2] = "Click", tt[tt.ContextMenu = 3] = "ContextMenu", tt[tt.DblClick = 4] = "DblClick", tt[tt.Focus = 5] = "Focus", tt[tt.Blur = 6] = "Blur", tt[tt.TouchStart = 7] = "TouchStart", tt[tt.TouchMove_Departed = 8] = "TouchMove_Departed", tt[tt.TouchEnd = 9] = "TouchEnd", tt[tt.TouchCancel = 10] = "TouchCancel", tt
        }({}),
        Jt = function(tt) {
          return tt[tt.Mouse = 0] = "Mouse", tt[tt.Pen = 1] = "Pen", tt[tt.Touch = 2] = "Touch", tt
        }({}),
        Vt = function(tt) {
          return tt[tt["2D"] = 0] = "2D", tt[tt.WebGL = 1] = "WebGL", tt[tt.WebGL2 = 2] = "WebGL2", tt
        }({}),
        pt = function(tt) {
          return tt[tt.Play = 0] = "Play", tt[tt.Pause = 1] = "Pause", tt[tt.Seeked = 2] = "Seeked", tt[tt.VolumeChange = 3] = "VolumeChange", tt[tt.RateChange = 4] = "RateChange", tt
        }({}),
        It = function(tt) {
          return tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt
        }({});

      function Tt(tt, jt) {
        return -1 !== tt.indexOf(jt)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var nt = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${nt.source}`, "i"), new RegExp(nt.source, "gi"), "0".repeat(32), "0".repeat(16);
      var ot = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        rt = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        it = {};

      function Rt(tt) {
        if (it[tt]) return it[tt];
        const jt = function(tt) {
            var jt, bt;
            const dt = null === (jt = globalThis) || void 0 === jt || null === (jt = jt.Zone) || void 0 === jt || null === (bt = jt.__symbol__) || void 0 === bt ? void 0 : bt.call(jt, tt);
            return dt && globalThis[dt] ? globalThis[dt] : void 0
          }(tt) || globalThis[tt],
          bt = jt.prototype,
          dt = tt in ot ? ot[tt] : void 0,
          qt = Boolean(dt && dt.every((tt => {
            var jt;
            return Boolean(null === (jt = Object.getOwnPropertyDescriptor(bt, tt)) || void 0 === jt || null === (jt = jt.get) || void 0 === jt ? void 0 : jt.toString().includes("[native code]"))
          }))),
          Kt = tt in rt ? rt[tt] : void 0,
          Wt = Boolean(Kt && Kt.every((tt => {
            var jt;
            return "function" == typeof bt[tt] && (null === (jt = bt[tt]) || void 0 === jt ? void 0 : jt.toString().includes("[native code]"))
          })));
        if (qt && Wt) return it[tt] = jt.prototype, jt.prototype;
        const Dt = document.createElement("iframe");
        Dt.style.display = "none";
        let Qt = !1;
        try {
          document.body.appendChild(Dt);
          const dt = Dt.contentWindow;
          if (!dt) return jt.prototype;
          const qt = dt[tt].prototype;
          return qt ? (Tt(Ct = navigator.userAgent, "AppleWebKit") && !Tt(Ct, "Chrome") && (Dt.classList.add("rr-block", "ph-no-capture"), Dt.setAttribute("__rrwebUntaintedPrototype", tt), Qt = !0), it[tt] = qt) : bt
        } catch (tt) {
          return bt
        } finally {
          !Qt && Dt.parentNode && document.body.removeChild(Dt)
        }
        var Ct
      }
      var zt = Object.create(null);

      function lt(tt, jt, bt) {
        var dt;
        const qt = zt[tt],
          Kt = qt[bt];
        if (Kt) return Kt.call(jt);
        const Wt = Rt(tt),
          Dt = null === (dt = Object.getOwnPropertyDescriptor(Wt, bt)) || void 0 === dt ? void 0 : dt.get;
        return Dt ? (qt[bt] = Dt, Dt.call(jt)) : jt[bt]
      }
      zt.Node = Object.create(null), zt.ShadowRoot = Object.create(null), zt.MutationObserver = Object.create(null), zt.Element = Object.create(null);
      var Bt, Yt = {};

      function Nt(tt, jt, bt) {
        const dt = `${tt}.${String(bt)}`;
        if (Yt[dt]) return Yt[dt].bind(jt);
        const qt = Rt(tt)[bt];
        return "function" != typeof qt ? jt[bt] : (Yt[dt] = qt, qt.bind(jt))
      }

      function vt() {
        return Rt("MutationObserver").constructor
      }

      function Ot(tt, jt, bt) {
        try {
          if (!(jt in tt)) return () => {};
          const dt = tt[jt],
            qt = {
              next: dt
            },
            Kt = bt((function() {
              for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
              return qt.next.apply(this, jt)
            }));
          return "function" == typeof Kt && (Kt.prototype = Kt.prototype || {}, Object.defineProperties(Kt, {
            __rrweb_original__: {
              enumerable: !1,
              value: dt
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: qt
            }
          })), tt[jt] = Kt, () => {
            if (tt[jt] === Kt) return void(tt[jt] = qt.next);
            const bt = tt => {
              var jt;
              return "function" == typeof tt ? null !== (jt = tt.__rrweb_layer__) && void 0 !== jt ? jt : tt.__posthog_layer__ : void 0
            };
            let dt = tt[jt],
              Wt = bt(dt);
            for (; Wt;) {
              if (Wt.next === Kt) return void(Wt.next = qt.next);
              dt = Wt.next, Wt = bt(dt)
            }
          }
        } catch (tt) {
          return () => {}
        }
      }
      var St = {
        childNodes: tt => lt("Node", tt, "childNodes"),
        parentNode: tt => lt("Node", tt, "parentNode"),
        parentElement: tt => lt("Node", tt, "parentElement"),
        textContent: tt => lt("Node", tt, "textContent"),
        isConnected(tt) {
          if (void 0 === Bt) {
            var jt;
            const tt = null === (jt = Object.getOwnPropertyDescriptor(Rt("Node"), "isConnected")) || void 0 === jt ? void 0 : jt.get;
            Bt = (null == tt ? void 0 : tt.toString().includes("[native code]")) ? tt : null
          }
          return null == Bt ? void 0 : Bt.call(tt)
        },
        contains: (tt, jt) => Nt("Node", tt, "contains")(jt),
        getRootNode: tt => Nt("Node", tt, "getRootNode")(),
        host: tt => tt && "host" in tt ? lt("ShadowRoot", tt, "host") : null,
        styleSheets: tt => tt.styleSheets,
        shadowRoot: tt => tt && "shadowRoot" in tt ? lt("Element", tt, "shadowRoot") : null,
        querySelector: (tt, jt) => Nt("Element", tt, "querySelector")(jt),
        querySelectorAll: (tt, jt) => Nt("Element", tt, "querySelectorAll")(jt),
        mutationObserver: vt,
        patch: Ot
      };

      function Mt() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (tt) {}
        return Date.now()
      }
      var Ht = 0,
        ct = 0;

      function st() {
        Ht += 1
      }

      function mt() {
        return Ht
      }

      function et(tt, jt) {
        return (jt !== Ht || tt > 6e4) && (ct += 1, !0)
      }
      var Ut = 0,
        Gt = 0,
        xt = 0,
        ht = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Zt = null,
        Pt = null,
        ut = [],
        gt = 0,
        Xt = 0,
        Et = {
          slowestBatchMs: 0
        },
        Ft = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function yt(tt) {
        var jt;
        (Ut += 1) > 1 || (ht = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, ut = [], gt = 0, Pt = (jt = tt) && jt > 0 ? jt : null, Gt = Mt(), xt = Ht)
      }

      function Lt() {
        return 0 === Ut ? Zt || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Ut -= 1) > 0 ? ht : (ht.durationMs = Mt() - Gt, ht.deferredStylesheetCount = gt, Ft.deferredCount += gt, Pt = null, et(ht.durationMs, xt) ? ht : Zt = ht)
      }

      function kt(tt, jt, bt) {
        let dt = tt.length;
        if (bt >= 32) return dt;
        for (let qt = 0; tt.length > qt; qt++) {
          const Kt = tt[qt];
          try {
            const tt = Kt.cssRules;
            if (tt && tt.length) dt += kt(tt, jt, bt + 1);
            else if (jt && Kt.styleSheet) {
              const tt = Kt.styleSheet;
              if (!jt.has(tt)) {
                jt.add(tt);
                const qt = tt.rules || tt.cssRules;
                qt && (dt += kt(qt, jt, bt + 1))
              }
            }
          } catch (tt) {}
        }
        return dt
      }

      function ft(tt) {
        if (0 === Ut) return;
        const jt = kt(tt, null, 0);
        ht.cssRuleCount += jt, Xt > 0 && (ht.nonDeferrableCssRuleCount += jt)
      }

      function wt(tt) {
        Xt += 1;
        try {
          return tt()
        } finally {
          Xt -= 1
        }
      }

      function At(tt) {
        Ut > 0 && (ht.stylesheetMs += tt)
      }

      function tj(tt) {
        if (0 === Ut || null === Pt) return !1;
        const jt = ht.cssRuleCount - ht.nonDeferrableCssRuleCount;
        return jt >= Pt || jt + function(tt) {
          try {
            const jt = tt && (tt.rules || tt.cssRules);
            if (!jt) return 0;
            const bt = new WeakSet;
            return bt.add(tt), kt(jt, bt, 0)
          } catch (tt) {
            return 0
          }
        }(tt) > Pt
      }

      function jj() {
        const tt = ut;
        return ut = [], tt
      }

      function bj() {
        Ft.failedCount += 1
      }

      function dj(tt) {
        tt > 0 && (Ft.abandonedCount += tt)
      }

      function qj(tt) {
        return qj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        }, qj(tt)
      }

      function Kj(tt, jt, bt) {
        return (jt = function(tt) {
          var jt = function(tt) {
            if ("object" != qj(tt) || !tt) return tt;
            var jt = tt[Symbol.toPrimitive];
            if (void 0 !== jt) {
              var bt = jt.call(tt, "string");
              if ("object" != qj(bt)) return bt;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(tt)
          }(tt);
          return "symbol" == qj(jt) ? jt : jt + ""
        }(jt)) in tt ? Object.defineProperty(tt, jt, {
          value: bt,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : tt[jt] = bt, tt
      }

      function Wj(tt) {
        return tt.nodeType === tt.ELEMENT_NODE
      }

      function Dj(tt) {
        const jt = tt && "host" in tt && "mode" in tt && St.host(tt) || null;
        return Boolean(jt && "shadowRoot" in jt && St.shadowRoot(jt) === tt)
      }

      function aj(tt) {
        return "[object ShadowRoot]" === {}.toString.call(tt)
      }

      function Qj(tt) {
        return tt.includes(" background-clip: text;") && !tt.includes(" -webkit-background-clip: text;") && (tt = tt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), tt
      }

      function Cj(tt) {
        const {
          cssText: jt
        } = tt;
        if (3 > jt.split('"').length) return jt;
        const bt = ["@import", `url(${JSON.stringify(tt.href)})`];
        return "" === tt.layerName ? bt.push("layer") : tt.layerName && bt.push(`layer(${tt.layerName})`), tt.supportsText && bt.push(`supports(${tt.supportsText})`), tt.media.length && bt.push(tt.media.mediaText), bt.join(" ") + ";"
      }
      var Jj = 0;

      function Vj(tt) {
        const jt = 0 === Jj,
          bt = jt ? Mt() : 0;
        Jj += 1;
        try {
          const jt = tt.rules || tt.cssRules;
          if (!jt) return null;
          ft(jt);
          let bt = tt.href;
          return !bt && tt.ownerNode && (bt = tt.ownerNode.baseURI), Qj(Array.from(jt, (tt => pj(tt, bt))).join(""))
        } catch (tt) {
          return null
        } finally {
          Jj -= 1, jt && At(Mt() - bt)
        }
      }

      function pj(tt, jt) {
        if (Tj(tt)) {
          let jt;
          try {
            jt = Vj(tt.styleSheet) || Cj(tt)
          } catch (bt) {
            jt = tt.cssText
          }
          try {
            var bt;
            if (jt && (null === (bt = tt.styleSheet) || void 0 === bt ? void 0 : bt.href)) return Hj(jt, tt.styleSheet.href)
          } catch (tt) {}
          return jt
        } {
          let bt = tt.cssText;
          return nj(tt) && tt.selectorText.includes(":") && (bt = Ij(bt)), jt ? Hj(bt, jt) : bt
        }
      }

      function Ij(tt) {
        return tt.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Tj(tt) {
        return "styleSheet" in tt
      }

      function nj(tt) {
        return "selectorText" in tt
      }
      var oj = /^-?[A-Za-z_][\w-]*$/,
        rj = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var ij = class {
        constructor() {
          Kj(this, "idNodeMap", new Map), Kj(this, "nodeMetaMap", new WeakMap)
        }
        getId(tt) {
          var jt, bt;
          return tt && null !== (jt = null === (bt = this.getMeta(tt)) || void 0 === bt ? void 0 : bt.id) && void 0 !== jt ? jt : -1
        }
        Nqt(tt) {
          return this.idNodeMap.get(tt) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(tt) {
          return this.nodeMetaMap.get(tt) || null
        }
        removeNodeFromMap(tt) {
          const jt = this.getId(tt);
          if (this.idNodeMap.delete(jt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt))), Wj(tt)) {
            const jt = St.shadowRoot(tt);
            jt && this.removeNodeFromMap(jt), "IFRAME" === tt.nodeName && tt.contentDocument && this.removeNodeFromMap(tt.contentDocument)
          }
        }
        has(tt) {
          return this.idNodeMap.has(tt)
        }
        hasNode(tt) {
          return this.nodeMetaMap.has(tt)
        }
        add(tt, jt) {
          this.idNodeMap.set(jt.id, tt), this.nodeMetaMap.set(tt, jt)
        }
        replace(tt, jt) {
          const bt = this.Nqt(tt);
          if (bt) {
            const tt = this.nodeMetaMap.get(bt);
            tt && this.nodeMetaMap.set(jt, tt)
          }
          this.idNodeMap.set(tt, jt)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Rj(tt) {
        let {
          element: jt,
          maskInputOptions: bt,
          tagName: dt,
          type: qt,
          value: Kt,
          maskInputFn: Wt
        } = tt, Dt = Kt || "";
        const Qt = qt && zj(qt);
        return (bt[dt.toLowerCase()] || Qt && bt[Qt]) && (Dt = Wt ? Wt(Dt, jt) : "*".repeat(Dt.length)), Dt
      }

      function zj(tt) {
        return tt.toLowerCase()
      }
      var lj = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Bj(tt) {
        let {
          element: jt,
          name: bt,
          value: dt,
          maskAllElementAttributes: qt,
          maskAttributeFn: Kt,
          isGenerated: Wt = !1
        } = tt;
        return dt ? qt ? Wt && lj.has(zj(bt)) ? dt : "*".repeat(dt.length) : Kt ? Kt(bt, dt, jt) : dt : dt
      }
      var Yj = "__rrweb_original__";

      function Nj(tt) {
        try {
          const jt = tt.type;
          return tt.hasAttribute("data-rr-is-password") ? "password" : jt ? zj(jt) : null
        } catch (tt) {
          return null
        }
      }
      var vj = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Oj = /^(?:[a-z+]+:)?\/\//i,
        Sj = /^www\..*/i,
        Mj = /^(data:)([^,]*),(.*)/i;

      function Hj(tt, jt) {
        return (tt || "").replace(vj, ((tt, bt, dt, qt, Kt, Wt) => {
          const Dt = dt || Kt || Wt,
            Qt = bt || qt || "";
          if (!Dt) return tt;
          if (Oj.test(Dt) || Sj.test(Dt)) return `url(${Qt}${Dt}${Qt})`;
          if (Mj.test(Dt)) return `url(${Qt}${Dt}${Qt})`;
          if ("/" === Dt[0]) return `url(${Qt}${function(tt){let jt="";return jt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],jt=jt.split("?")[0],jt}(jt)+Dt}${Qt})`;
          const Ct = jt.split("/"),
            Jt = Dt.split("/");
          Ct.pop();
          for (const jt of Jt) "." !== jt && (".." === jt ? Ct.pop() : Ct.push(jt));
          return `url(${Qt}${Ct.join("/")}${Qt})`
        }))
      }
      var cj, sj, mj = new Map,
        ej = 1,
        Uj = new RegExp("[^a-z0-9-_:]");

      function Gj() {
        return ej++
      }
      var xj = !1,
        hj = /^[^ \t\n\r\u000c]+/,
        Zj = /^[, \t\n\r\u000c]+/,
        Pj = new WeakMap;

      function uj(tt, jt) {
        return jt && "" !== jt.trim() ? gj(tt, jt) : jt
      }

      function gj(tt, jt) {
        let bt = Pj.get(tt);
        if (bt || (bt = tt.createElement("a"), Pj.set(tt, bt)), jt) {
          if (jt.startsWith("blob:") || jt.startsWith("data:")) return jt
        } else jt = "";
        return bt.setAttribute("href", jt), bt.href
      }

      function Xj(tt, jt) {
        return (null == jt ? void 0 : jt.maxBase64ImageLength) ? function(tt, jt) {
          return jt && tt.length > jt ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : tt
        }(tt, jt.maxBase64ImageLength) : tt
      }

      function Ej(tt, jt, bt, dt, qt, Kt) {
        if (!dt) return dt;
        if ("src" === bt || "href" === bt && ("use" !== jt || "#" !== dt[0])) {
          if ("link" === jt && qt) {
            var Wt;
            const tt = null === (Wt = qt.sheet) || void 0 === Wt ? void 0 : Wt.href;
            if (tt) return tt
          }
          const bt = uj(tt, dt);
          if (bt.startsWith("data:")) {
            if ("img" === jt && qt) {
              let tt = bt;
              return ((null == Kt ? void 0 : Kt.type) || void 0 !== (null == Kt ? void 0 : Kt.quality)) && (tt = function(tt, jt, bt, dt) {
                if (1e5 > jt.length) return jt;
                if (!tt.complete || 0 === tt.naturalWidth) return jt;
                if (tt.naturalWidth > 4096 || tt.naturalHeight > 4096) return jt;
                const qt = mj.get(jt);
                if (qt && qt.type === bt && qt.quality === dt) return qt.result;
                try {
                  const qt = document.createElement("canvas");
                  qt.width = tt.naturalWidth, qt.height = tt.naturalHeight;
                  const Kt = qt.getContext("2d");
                  if (!Kt) return jt;
                  Kt.drawImage(tt, 0, 0);
                  const Wt = qt.toDataURL(bt || "image/webp", null != dt ? dt : .4),
                    Dt = jt.length > Wt.length ? Wt : jt;
                  if (mj.size >= 10) {
                    const tt = mj.keys().next().value;
                    void 0 !== tt && mj.delete(tt)
                  }
                  return mj.set(jt, {
                    type: bt,
                    quality: dt,
                    result: Dt
                  }), Dt
                } catch (tt) {
                  return jt
                }
              }(qt, bt, Kt.type, Kt.quality)), Xj(tt, Kt)
            }
            if ("image" === jt) return Xj(bt, Kt)
          }
          return bt
        }
        if ("xlink:href" === bt && "#" !== dt[0]) {
          const bt = uj(tt, dt);
          return "image" === jt && bt.startsWith("data:") ? Xj(bt, Kt) : bt
        }
        return "background" !== bt || "table" !== jt && "td" !== jt && "th" !== jt ? "srcset" === bt ? function(tt, jt) {
          if ("" === jt.trim()) return jt;
          let bt = 0;

          function dt(tt) {
            let dt;
            const qt = tt.exec(jt.substring(bt));
            return qt ? (dt = qt[0], bt += dt.length, dt) : ""
          }
          const qt = [];
          for (; dt(Zj), jt.length > bt;) {
            let Kt = dt(hj);
            if ("," === Kt.slice(-1)) Kt = uj(tt, Kt.substring(0, Kt.length - 1)), qt.push(Kt);
            else {
              let dt = "";
              Kt = uj(tt, Kt);
              let Wt = !1;
              for (;;) {
                const tt = jt.charAt(bt);
                if ("" === tt) {
                  qt.push((Kt + dt).trim());
                  break
                }
                if (Wt) ")" === tt && (Wt = !1);
                else {
                  if ("," === tt) {
                    bt += 1, qt.push((Kt + dt).trim());
                    break
                  }
                  "(" === tt && (Wt = !0)
                }
                dt += tt, bt += 1
              }
            }
          }
          return qt.join(", ")
        }(tt, dt) : "style" === bt ? Hj(dt, gj(tt)) : "object" === jt && "data" === bt ? uj(tt, dt) : dt : uj(tt, dt)
      }

      function Fj(tt, jt, bt) {
        return ("video" === tt || "audio" === tt) && "autoplay" === zj(jt)
      }

      function yj(tt) {
        return "string" == typeof tt && zj(tt).split(/\s+/).includes("stylesheet")
      }

      function Lj(tt, jt, bt) {
        if (!tt) return !1;
        if (tt.nodeType !== tt.ELEMENT_NODE) return !!bt && Lj(St.parentNode(tt), jt, bt);
        for (let dt = tt.classList.length; dt--;)
          if (jt.test(tt.classList[dt])) return !0;
        return !!bt && Lj(St.parentNode(tt), jt, bt)
      }

      function kj(tt, jt, bt, dt) {
        let qt;
        if (Wj(tt)) {
          if (qt = tt, !St.childNodes(qt).length) return !1
        } else {
          if (null === St.parentElement(tt)) return !1;
          qt = St.parentElement(tt)
        }
        try {
          if ("string" == typeof jt) {
            if (dt) {
              if (qt.closest(`.${jt}`)) return !0
            } else if (qt.classList.contains(jt)) return !0
          } else if (Lj(qt, jt, dt)) return !0;
          if (bt)
            if (dt) {
              if (qt.closest(bt)) return !0
            } else if (qt.matches(bt)) return !0
        } catch (tt) {}
        return !1
      }

      function fj(tt, jt, bt) {
        const dt = tt.removeEventListener;
        "function" == typeof dt && dt.call(tt, jt, bt)
      }
      var wj = new Map;

      function Aj(tt, jt) {
        return Array.from(tt.styleSheets).find((tt => tt.href === jt))
      }

      function tb(tt) {
        return null == tt ? "" : tt.toLowerCase()
      }
      var jb = !1,
        bb = !1;

      function db(tt, jt) {
        const {
          doc: bt,
          mirror: dt,
          blockClass: qt,
          blockSelector: Kt,
          maskTextClass: Wt,
          maskTextSelector: Dt,
          skipChild: Qt = !1,
          inlineStylesheet: Ct = !0,
          maskInputOptions: Jt = {},
          maskTextFn: Vt,
          maskInputFn: pt,
          maskAllElementAttributes: Tt = !1,
          maskAttributeFn: nt,
          slimDOMOptions: ot,
          dataURLOptions: rt = {},
          inlineImages: it = !1,
          recordCanvas: Rt = !1,
          canvasMaskingConfigured: zt,
          onSerialize: lt,
          onIframeLoad: Bt,
          iframeLoadTimeout: Yt = 5e3,
          onIframeListenerRegistered: Nt,
          onStylesheetLoad: vt,
          stylesheetLoadTimeout: Ot = 5e3,
          keepIframeSrcFn: Mt = () => !1,
          newlyAddedElement: Ht = !1,
          depth: ct = 0,
          maxDepth: st = 50
        } = jt;
        let {
          needsMask: mt
        } = jt, {
          preserveWhiteSpace: et = !0
        } = jt;
        if (ct >= st) return bb = !0, jb || (jb = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${st}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        mt || (mt = kj(tt, Wt, Dt, void 0 === mt)), Ut > 0 && (ht.nodeCount += 1);
        const Gt = function(tt, jt) {
          const {
            doc: bt,
            mirror: dt,
            blockClass: qt,
            blockSelector: Kt,
            needsMask: Wt,
            inlineStylesheet: Dt,
            maskInputOptions: Qt = {},
            maskTextFn: Ct,
            maskInputFn: Jt,
            maskAllElementAttributes: Vt = !1,
            maskAttributeFn: pt,
            dataURLOptions: Tt = {},
            inlineImages: nt,
            recordCanvas: ot,
            canvasMaskingConfigured: rt,
            keepIframeSrcFn: it,
            newlyAddedElement: Rt = !1
          } = jt, zt = function(tt, jt) {
            if (!jt.hasNode(tt)) return;
            const bt = jt.getId(tt);
            return 1 === bt ? void 0 : bt
          }(bt, dt);
          switch (tt.nodeType) {
            case tt.DOCUMENT_NODE:
              return "CSS1Compat" !== tt.compatMode ? {
                type: It.Document,
                childNodes: [],
                compatMode: tt.compatMode
              } : {
                type: It.Document,
                childNodes: []
              };
            case tt.DOCUMENT_TYPE_NODE:
              return {
                type: It.DocumentType, name: tt.name, publicId: tt.publicId, systemId: tt.systemId, rootId: zt
              };
            case tt.ELEMENT_NODE:
              return function(tt, jt) {
                const {
                  doc: bt,
                  blockClass: dt,
                  blockSelector: qt,
                  inlineStylesheet: Kt,
                  maskInputOptions: Wt = {},
                  maskInputFn: Dt,
                  maskAllElementAttributes: Qt = !1,
                  maskAttributeFn: Ct,
                  dataURLOptions: Jt = {},
                  inlineImages: Vt,
                  recordCanvas: pt,
                  canvasMaskingConfigured: Tt,
                  keepIframeSrcFn: nt,
                  newlyAddedElement: ot = !1,
                  rootId: rt
                } = jt, it = function(tt, jt, bt) {
                  try {
                    if ("string" == typeof jt) {
                      if (tt.classList.contains(jt)) return !0
                    } else
                      for (let bt = tt.classList.length; bt--;)
                        if (jt.test(tt.classList[bt])) return !0;
                    if (bt) return tt.matches(bt)
                  } catch (tt) {}
                  return !1
                }(tt, dt, qt), Rt = function(tt) {
                  if (tt instanceof HTMLFormElement) return "form";
                  const jt = zj(tt.tagName);
                  return Uj.test(jt) ? "div" : jt
                }(tt), zt = new Set;
                let lt = {};
                const Bt = tt.attributes.length;
                for (let It = 0; Bt > It; It++) {
                  const jt = tt.attributes[It];
                  Fj(Rt, jt.name) || (lt[jt.name] = Ej(bt, Rt, zj(jt.name), jt.value, tt, Jt))
                }
                if ("link" === Rt && Kt && !it && yj(lt.rel)) {
                  let jt = tt.sheet;
                  if (!jt) {
                    const dt = function(tt) {
                      return tt.href
                    }(tt);
                    dt && (jt = Aj(bt, dt), !jt && dt.includes(".css")) && (jt = Aj(bt, window.location.origin + "/" + dt.replace(window.location.href, "")))
                  }
                  let dt = null;
                  jt && (tj(jt) ? Ut > 0 && (ut.push(tt), gt += 1) : dt = Vj(jt)), dt && (delete lt.rel, delete lt.href, lt._cssText = dt)
                }
                var Yt;
                if ("style" === Rt && tt.sheet && !(tt.innerText || St.textContent(tt) || "").trim().length) {
                  const jt = wt((() => Vj(tt.sheet)));
                  jt && (lt._cssText = jt)
                }
                if ("input" === Rt || "textarea" === Rt || "select" === Rt) {
                  const jt = tt.value,
                    bt = tt.checked;
                  "radio" !== lt.type && "checkbox" !== lt.type && "submit" !== lt.type && "button" !== lt.type && jt ? lt.value = Rj({
                    element: tt,
                    type: Nj(tt),
                    tagName: Rt,
                    value: jt,
                    maskInputOptions: Wt,
                    maskInputFn: Dt
                  }) : bt && (lt.checked = bt)
                }
                if ("option" === Rt && (tt.selected && !Wt.select ? lt.selected = !0 : delete lt.selected), "dialog" === Rt && tt.open) {
                  try {
                    lt.rr_open_mode = tt.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (tt) {
                    lt.rr_open_mode = "modal", lt.ph_rr_could_not_detect_modal = !0
                  }
                  zt.add("rr_open_mode")
                }
                if ("canvas" === Rt && pt && !(null == Tt ? void 0 : Tt())) try {
                  if ("2d" === tt.__context)(function(tt) {
                    const jt = tt.getContext("2d");
                    if (!jt) return !0;
                    for (let bt = 0; tt.width > bt; bt += 50)
                      for (let dt = 0; tt.height > dt; dt += 50) {
                        const qt = jt.getImageData,
                          Kt = Yj in qt ? qt[Yj] : qt;
                        let Wt;
                        try {
                          Wt = Kt.call(jt, bt, dt, Math.min(50, tt.width - bt), Math.min(50, tt.height - dt))
                        } catch (tt) {
                          return !1
                        }
                        if (new Uint32Array(Wt.data.buffer).some((tt => 0 !== tt))) return !1
                      }
                    return !0
                  })(tt) || (lt.rr_dataURL = tt.toDataURL(Jt.type, Jt.quality));
                  else if (!("__context" in tt)) {
                    const jt = tt.toDataURL(Jt.type, Jt.quality),
                      dt = bt.createElement("canvas");
                    dt.width = tt.width, dt.height = tt.height, jt !== dt.toDataURL(Jt.type, Jt.quality) && (lt.rr_dataURL = jt)
                  }
                } catch (tt) {
                  "SecurityError" === (null == (Yt = tt) ? void 0 : Yt.name) ? xj || (xj = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Yt)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Yt)
                }
                let Nt, vt = !1;
                if ("img" === Rt && Vt) {
                  cj || (cj = bt.createElement("canvas"), sj = cj.getContext("2d"));
                  const jt = tt,
                    dt = jt.currentSrc || jt.getAttribute("src") || "<unknown-src>",
                    qt = jt.crossOrigin,
                    Kt = (jt, bt) => vt ? Bj({
                      element: tt,
                      name: jt,
                      value: bt,
                      maskAllElementAttributes: Qt,
                      maskAttributeFn: Ct
                    }) : bt,
                    Wt = () => {
                      fj(jt, "load", Wt);
                      try {
                        cj.width = jt.naturalWidth, cj.height = jt.naturalHeight, sj.drawImage(jt, 0, 0);
                        const tt = cj.toDataURL(Jt.type, Jt.quality);
                        lt.rr_dataURL = Kt("rr_dataURL", tt)
                      } catch (tt) {
                        if ("anonymous" !== jt.crossOrigin) return jt.crossOrigin = "anonymous", void(jt.complete && 0 !== jt.naturalWidth ? Wt() : jt.addEventListener("load", Wt));
                        console.warn(`Cannot inline img src=${dt}! Error: ${tt}`)
                      }
                      "anonymous" === jt.crossOrigin && (qt ? lt.crossOrigin = Kt("crossOrigin", qt) : jt.removeAttribute("crossorigin"))
                    };
                  jt.complete && 0 !== jt.naturalWidth ? Wt() : jt.addEventListener("load", Wt)
                }
                if ("audio" === Rt || "video" === Rt) {
                  const jt = lt;
                  jt.rr_mediaState = tt.paused ? "paused" : "played", zt.add("rr_mediaState"), jt.rr_mediaCurrentTime = tt.currentTime, jt.rr_mediaPlaybackRate = tt.playbackRate, jt.rr_mediaMuted = tt.muted, jt.rr_mediaLoop = tt.loop, jt.rr_mediaVolume = tt.volume
                }
                if (ot || (tt.scrollLeft && (lt.rr_scrollLeft = tt.scrollLeft), tt.scrollTop && (lt.rr_scrollTop = tt.scrollTop)), it) {
                  var Ot, Mt, Ht;
                  const {
                    width: jt,
                    height: dt,
                    left: qt,
                    top: Kt
                  } = tt.getBoundingClientRect(), Wt = null === (Ot = bt.defaultView) || void 0 === Ot ? void 0 : Ot.getComputedStyle(tt);
                  lt = {
                    class: lt.class,
                    rr_width: `${jt}px`,
                    rr_height: `${dt}px`,
                    rr_left: `${Math.floor(qt+((null===(Mt=bt.defaultView)||void 0===Mt?void 0:Mt.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Kt+((null===(Ht=bt.defaultView)||void 0===Ht?void 0:Ht.scrollY)||0))}px`
                  }, zt.add("rr_width"), zt.add("rr_height"), zt.add("rr_left"), zt.add("rr_top"), Wt && (lt.rr_position = Wt.position || "static", zt.add("rr_position"), Wt.transform && "none" !== Wt.transform && (lt.rr_transform = Wt.transform, zt.add("rr_transform")), Wt.display && Wt.display.startsWith("inline") && (lt.rr_display = Wt.display, zt.add("rr_display")))
                }
                if ("iframe" !== Rt || nt(lt.src) || (tt.contentDocument || (lt.rr_src = lt.src), delete lt.src), Qt || Ct)
                  for (const [It, St] of Object.entries(lt)) "string" != typeof St && null !== St || (lt[It] = Bj({
                    element: tt,
                    name: It,
                    value: St,
                    maskAllElementAttributes: Qt,
                    maskAttributeFn: Ct,
                    isGenerated: zt.has(It)
                  }));
                vt = !0;
                try {
                  customElements.get(Rt) && (Nt = !0)
                } catch (tt) {}
                return {
                  type: It.Element,
                  tagName: Rt,
                  attributes: lt,
                  childNodes: [],
                  isSVG: (ct = tt, Boolean("svg" === ct.tagName || ct.ownerSVGElement) || void 0),
                  needBlock: it,
                  rootId: rt,
                  isCustom: Nt
                };
                var ct
              }(tt, {
                doc: bt,
                blockClass: qt,
                blockSelector: Kt,
                inlineStylesheet: Dt,
                maskInputOptions: Qt,
                maskInputFn: Jt,
                maskAllElementAttributes: Vt,
                maskAttributeFn: pt,
                dataURLOptions: Tt,
                inlineImages: nt,
                recordCanvas: ot,
                canvasMaskingConfigured: rt,
                keepIframeSrcFn: it,
                newlyAddedElement: Rt,
                rootId: zt
              });
            case tt.TEXT_NODE:
              return function(tt, jt) {
                const {
                  needsMask: bt,
                  maskTextFn: dt,
                  rootId: qt
                } = jt, Kt = St.parentNode(tt), Wt = Kt && Kt.tagName;
                let Dt = St.textContent(tt);
                const Qt = "STYLE" === Wt || void 0,
                  Ct = "SCRIPT" === Wt || void 0;
                if (Qt && Dt) {
                  try {
                    var Jt;
                    if (tt.nextSibling || tt.previousSibling);
                    else if (tj(Kt.sheet));
                    else if (null === (Jt = Kt.sheet) || void 0 === Jt ? void 0 : Jt.cssRules) {
                      const tt = Vj(Kt.sheet);
                      tt && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(tt) && (Dt = tt)
                    }
                  } catch (jt) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${jt}`, tt)
                  }
                  Dt = Hj(Dt, gj(jt.doc))
                }
                return Ct && (Dt = "SCRIPT_PLACEHOLDER"), !Qt && !Ct && Dt && bt && (Dt = dt ? dt(Dt, St.parentElement(tt)) : Dt.replace(/[\S]/g, "*")), {
                  type: It.Text,
                  textContent: Dt || "",
                  isStyle: Qt,
                  rootId: qt
                }
              }(tt, {
                doc: bt,
                needsMask: Wt,
                maskTextFn: Ct,
                rootId: zt
              });
            case tt.CDATA_SECTION_NODE:
              return {
                type: It.CDATA, textContent: "", rootId: zt
              };
            case tt.COMMENT_NODE:
              return {
                type: It.Comment, textContent: St.textContent(tt) || "", rootId: zt
              };
            default:
              return !1
          }
        }(tt, {
          doc: bt,
          mirror: dt,
          blockClass: qt,
          blockSelector: Kt,
          needsMask: mt,
          inlineStylesheet: Ct,
          maskInputOptions: Jt,
          maskTextFn: Vt,
          maskInputFn: pt,
          maskAllElementAttributes: Tt,
          maskAttributeFn: nt,
          dataURLOptions: rt,
          inlineImages: it,
          recordCanvas: Rt,
          canvasMaskingConfigured: zt,
          keepIframeSrcFn: Mt,
          newlyAddedElement: Ht
        });
        if (!Gt) return console.warn(tt, "not serialized"), null;
        let xt;
        xt = dt.hasNode(tt) ? dt.getId(tt) : function(tt, jt) {
          if (jt.comment && tt.type === It.Comment) return !0;
          if (tt.type === It.Element) {
            if (jt.script && ("script" === tt.tagName || "link" === tt.tagName && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === tt.tagName && "prefetch" === tt.attributes.rel && "string" == typeof tt.attributes.href && "js" === function(tt) {
                var jt;
                let bt;
                try {
                  bt = new URL(tt, window.location.href)
                } catch (tt) {
                  return null
                }
                const dt = bt.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (jt = null == dt ? void 0 : dt[1]) && void 0 !== jt ? jt : null
              }(tt.attributes.href))) return !0;
            if (jt.headFavicon && ("link" === tt.tagName && "shortcut icon" === tt.attributes.rel || "meta" === tt.tagName && (tb(tt.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === tb(tt.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(tb(tt.attributes.rel))))) return !0;
            if ("meta" === tt.tagName) {
              if (jt.headMetaDescKeywords && tb(tt.attributes.name).match(/^description|keywords$/)) return !0;
              if (jt.headMetaSocial && (tb(tt.attributes.property).match(/^(og|twitter|fb):/) || tb(tt.attributes.name).match(/^(og|twitter):/) || "pinterest" === tb(tt.attributes.name))) return !0;
              if (jt.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(tb(tt.attributes.name))) return !0;
              if (jt.headMetaHttpEquiv && void 0 !== tt.attributes["http-equiv"]) return !0;
              if (jt.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(tb(tt.attributes.name)) || tb(tt.attributes.property).match(/^article:/) || tb(tt.attributes.property).match(/^product:/))) return !0;
              if (jt.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(tb(tt.attributes.name))) return !0
            }
          }
          return !1
        }(Gt, ot) || !et && Gt.type === It.Text && !Gt.isStyle && !Gt.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Gj();
        const Zt = Object.assign(Gt, {
          id: xt
        });
        if (dt.add(tt, Zt), -2 === xt) return null;
        lt && lt(tt);
        let Pt = !Qt;
        if (Zt.type === It.Element) {
          Pt = Pt && !Zt.needBlock, delete Zt.needBlock;
          const jt = St.shadowRoot(tt);
          jt && aj(jt) && (Zt.isShadowHost = !0)
        }
        if ((Zt.type === It.Document || Zt.type === It.Element) && Pt) {
          ot.headWhitespace && Zt.type === It.Element && "head" === Zt.tagName && (et = !1);
          const jt = {
            doc: bt,
            mirror: dt,
            blockClass: qt,
            blockSelector: Kt,
            needsMask: mt,
            maskTextClass: Wt,
            maskTextSelector: Dt,
            skipChild: Qt,
            inlineStylesheet: Ct,
            maskInputOptions: Jt,
            maskTextFn: Vt,
            maskInputFn: pt,
            maskAllElementAttributes: Tt,
            maskAttributeFn: nt,
            slimDOMOptions: ot,
            dataURLOptions: rt,
            inlineImages: it,
            recordCanvas: Rt,
            canvasMaskingConfigured: zt,
            preserveWhiteSpace: et,
            onSerialize: lt,
            onIframeLoad: Bt,
            iframeLoadTimeout: Yt,
            onIframeListenerRegistered: Nt,
            onStylesheetLoad: vt,
            stylesheetLoadTimeout: Ot,
            keepIframeSrcFn: Mt,
            depth: ct + 1,
            maxDepth: st
          };
          if (Zt.type === It.Element && "textarea" === Zt.tagName && void 0 !== Zt.attributes.value);
          else
            for (const bt of Array.from(St.childNodes(tt))) {
              const tt = db(bt, jt);
              tt && Zt.childNodes.push(tt)
            }
          let Ht = null;
          if (Wj(tt) && (Ht = St.shadowRoot(tt)))
            for (const tt of Array.from(St.childNodes(Ht))) {
              const bt = db(tt, jt);
              bt && (aj(Ht) && (bt.isShadow = !0), Zt.childNodes.push(bt))
            }
        }
        const Xt = St.parentNode(tt);
        if (Xt && Dj(Xt) && aj(Xt) && (Zt.isShadow = !0), Zt.type === It.Element && "iframe" === Zt.tagName) {
          const jt = function(tt, jt, bt) {
            const dt = () => {},
              qt = tt.contentWindow;
            if (!qt) return dt;
            let Kt;
            try {
              Kt = qt.document.readyState
            } catch (tt) {
              return dt
            }
            const Wt = () => jt();
            if ("complete" !== Kt) {
              let dt = !1,
                qt = null;
              const Kt = () => {
                  dt || (dt = !0, null !== qt && (clearTimeout(qt), qt = null), fj(tt, "load", Dt), tt.addEventListener("load", Wt), jt())
                },
                Dt = () => Kt();
              return qt = setTimeout(Kt, bt), tt.addEventListener("load", Dt), () => {
                null !== qt && (clearTimeout(qt), qt = null), dt ? fj(tt, "load", Wt) : (dt = !0, fj(tt, "load", Dt))
              }
            }
            const Dt = "about:blank";
            let Qt;
            try {
              Qt = qt.location.href
            } catch (tt) {
              return dt
            }
            if (Qt !== Dt || tt.src === Dt || "" === tt.src) {
              const bt = setTimeout(jt, 0);
              return tt.addEventListener("load", Wt), () => {
                clearTimeout(bt), fj(tt, "load", Wt)
              }
            }
            return tt.addEventListener("load", Wt), () => {
              fj(tt, "load", Wt)
            }
          }(tt, (() => {
            const jt = tt.contentDocument;
            if (jt && Bt) {
              const bt = db(jt, {
                doc: jt,
                mirror: dt,
                blockClass: qt,
                blockSelector: Kt,
                needsMask: mt,
                maskTextClass: Wt,
                maskTextSelector: Dt,
                skipChild: !1,
                inlineStylesheet: Ct,
                maskInputOptions: Jt,
                maskTextFn: Vt,
                maskInputFn: pt,
                maskAllElementAttributes: Tt,
                maskAttributeFn: nt,
                slimDOMOptions: ot,
                dataURLOptions: rt,
                inlineImages: it,
                recordCanvas: Rt,
                canvasMaskingConfigured: zt,
                preserveWhiteSpace: et,
                onSerialize: lt,
                onIframeLoad: Bt,
                iframeLoadTimeout: Yt,
                onIframeListenerRegistered: Nt,
                onStylesheetLoad: vt,
                stylesheetLoadTimeout: Ot,
                keepIframeSrcFn: Mt,
                depth: ct + 1,
                maxDepth: st
              });
              bt && Bt(tt, bt)
            }
          }), Yt);
          null == Nt || Nt(tt, jt)
        }
        return Zt.type === It.Element && "link" === Zt.tagName && yj(Zt.attributes.rel) && function(jt, Qt, It) {
          if (wj.has(jt)) return;
          let Nt;
          try {
            Nt = jt.sheet
          } catch (tt) {
            return
          }
          if (Nt) return;
          const St = new AbortController;
          let Ht = !1;
          const Ut = () => {
              if (!Ht) {
                Ht = !0;
                try {
                  (() => {
                    if (vt) {
                      const jt = db(tt, {
                        doc: bt,
                        mirror: dt,
                        blockClass: qt,
                        blockSelector: Kt,
                        needsMask: mt,
                        maskTextClass: Wt,
                        maskTextSelector: Dt,
                        skipChild: !1,
                        inlineStylesheet: Ct,
                        maskInputOptions: Jt,
                        maskTextFn: Vt,
                        maskInputFn: pt,
                        maskAllElementAttributes: Tt,
                        maskAttributeFn: nt,
                        slimDOMOptions: ot,
                        dataURLOptions: rt,
                        inlineImages: it,
                        recordCanvas: Rt,
                        canvasMaskingConfigured: zt,
                        preserveWhiteSpace: et,
                        onSerialize: lt,
                        onIframeLoad: Bt,
                        iframeLoadTimeout: Yt,
                        onStylesheetLoad: vt,
                        stylesheetLoadTimeout: Ot,
                        keepIframeSrcFn: Mt,
                        depth: ct,
                        maxDepth: st
                      });
                      jt && vt(tt, jt)
                    }
                  })()
                } finally {
                  wj.delete(jt), St.abort()
                }
              }
            },
            Gt = setTimeout(Ut, It);
          St.signal.addEventListener("abort", (() => clearTimeout(Gt)), {
            once: !0
          }), jt.addEventListener("load", Ut, {
            signal: St.signal,
            once: !0
          }), wj.set(jt, St)
        }(tt, 0, Ot), Zt
      }

      function qb(tt) {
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
      var Kb = class tt {
        constructor() {
          Kj(this, "parentElement", null), Kj(this, "parentNode", null), Kj(this, "ownerDocument", void 0), Kj(this, "firstChild", null), Kj(this, "lastChild", null), Kj(this, "previousSibling", null), Kj(this, "nextSibling", null), Kj(this, "ELEMENT_NODE", 1), Kj(this, "TEXT_NODE", 3), Kj(this, "nodeType", void 0), Kj(this, "nodeName", void 0), Kj(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const tt = [];
          let jt = this.firstChild;
          for (; jt;) tt.push(jt), jt = jt.nextSibling;
          return tt
        }
        contains(jt) {
          if (!(jt instanceof tt)) return !1;
          if (jt.ownerDocument !== this.ownerDocument) return !1;
          if (jt === this) return !0;
          for (; jt.parentNode;) {
            if (jt.parentNode === this) return !0;
            jt = jt.parentNode
          }
          return !1
        }
        appendChild(tt) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(tt, jt) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(tt) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Wb(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const dt = {
          capture: !0,
          passive: !0
        };
        return bt.addEventListener(tt, jt, dt), () => Db(bt, tt, jt, dt)
      }

      function Db(tt, jt, bt, dt) {
        ab((() => {
          const qt = tt.removeEventListener;
          "function" == typeof qt && (void 0 !== dt ? qt.call(tt, jt, bt, dt) : qt.call(tt, jt, bt))
        }))
      }

      function ab(tt) {
        try {
          tt()
        } catch (tt) {
          if (!(tt instanceof DOMException && "SecurityError" === tt.name)) throw tt
        }
      }

      function Qb(tt) {
        tt.forEach((tt => {
          if ("function" == typeof tt) try {
            tt()
          } catch (tt) {}
        }))
      }
      var Cb = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Jb = {
          map: {},
          getId: () => (console.warn(Cb), -1),
          Nqt: () => (console.warn(Cb), null),
          removeNodeFromMap() {
            console.warn(Cb)
          },
          has: () => (console.warn(Cb), !1),
          reset() {
            console.warn(Cb)
          }
        };

      function Vb(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          dt = null,
          qt = 0;
        return function() {
          for (var Kt = arguments.length, Wt = new Array(Kt), Dt = 0; Dt < Kt; Dt++) Wt[Dt] = arguments[Dt];
          const Qt = Date.now();
          qt || !1 !== bt.leading || (qt = Qt);
          const Ct = jt - (Qt - qt),
            Jt = this;
          0 >= Ct || Ct > jt ? (dt && (clearTimeout(dt), dt = null), qt = Qt, tt.apply(Jt, Wt)) : dt || !1 === bt.trailing || (dt = setTimeout((() => {
            qt = !1 === bt.leading ? 0 : Date.now(), dt = null, tt.apply(Jt, Wt)
          }), Ct))
        }
      }

      function pb(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Kt = qt.Object.getOwnPropertyDescriptor(tt, jt),
          Wt = () => pb(tt, jt, Kt || {}, !0);
        if (dt) return qt.Object.defineProperty(tt, jt, bt), Wt;
        const Dt = function(tt) {
          let jt = "function" == typeof tt.setTimeout ? tt.setTimeout : void 0;
          try {
            var bt, dt;
            const qt = null === (bt = tt.Zone) || void 0 === bt || null === (dt = bt.__symbol__) || void 0 === dt ? void 0 : dt.call(bt, "setTimeout"),
              Kt = qt ? tt[qt] : void 0;
            "function" == typeof Kt && (jt = Kt)
          } catch (tt) {}
          if (!jt) return () => {};
          const qt = jt;
          return jt => {
            try {
              qt.call(tt, jt, 0)
            } catch (tt) {}
          }
        }(qt);
        return qt.Object.defineProperty(tt, jt, {
          set(tt) {
            if (Dt((() => {
                try {
                  bt.set.call(this, tt)
                } catch (tt) {}
              })), Kt && Kt.set) {
              if (Kt.get) try {
                Kt.get.call(this)
              } catch (tt) {
                return
              }
              Kt.set.call(this, tt)
            }
          }
        }), Wt
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Jb = new Proxy(Jb, {
        get: (tt, jt, bt) => ("map" === jt && console.warn(Cb), Reflect.get(tt, jt, bt))
      }));
      var Ib = Date.now;

      function Tb(tt) {
        var jt, bt, dt, qt;
        const Kt = tt.document;
        return {
          left: Kt.scrollingElement ? Kt.scrollingElement.scrollLeft : void 0 !== tt.pageXOffset ? tt.pageXOffset : Kt.documentElement.scrollLeft || (null == Kt ? void 0 : Kt.body) && (null === (jt = St.parentElement(Kt.body)) || void 0 === jt ? void 0 : jt.scrollLeft) || (null == Kt || null === (bt = Kt.body) || void 0 === bt ? void 0 : bt.scrollLeft) || 0,
          top: Kt.scrollingElement ? Kt.scrollingElement.scrollTop : void 0 !== tt.pageYOffset ? tt.pageYOffset : (null == Kt ? void 0 : Kt.documentElement.scrollTop) || (null == Kt ? void 0 : Kt.body) && (null === (dt = St.parentElement(Kt.body)) || void 0 === dt ? void 0 : dt.scrollTop) || (null == Kt || null === (qt = Kt.body) || void 0 === qt ? void 0 : qt.scrollTop) || 0
        }
      }

      function nb() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function ob() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function rb(tt) {
        return tt ? tt.nodeType === tt.ELEMENT_NODE ? tt : St.parentElement(tt) : null
      }

      function ib(tt, jt, bt, dt) {
        if (!tt) return !1;
        const qt = rb(tt);
        if (!qt) return !1;
        try {
          if ("string" == typeof jt) {
            if (qt.classList.contains(jt)) return !0;
            if (dt && null !== qt.closest("." + jt)) return !0
          } else if (Lj(qt, jt, dt)) return !0
        } catch (tt) {}
        if (bt) {
          if (qt.matches(bt)) return !0;
          if (dt && null !== qt.closest(bt)) return !0
        }
        return !1
      }

      function Rb(tt, jt, bt) {
        return !("TITLE" !== tt.tagName || !bt.headTitleMutations) || -2 === jt.getId(tt)
      }

      function zb(tt, jt) {
        if (Dj(tt)) return !1;
        const bt = jt.getId(tt);
        if (!jt.has(bt)) return !0;
        const dt = St.parentNode(tt);
        return (!dt || dt.nodeType !== tt.DOCUMENT_NODE) && (!dt || zb(dt, jt))
      }

      function lb(tt) {
        return Boolean(tt.changedTouches)
      }

      function Bb(tt, jt) {
        return Boolean("IFRAME" === tt.nodeName && jt.getMeta(tt))
      }

      function Yb(tt, jt) {
        return Boolean("LINK" === tt.nodeName && tt.nodeType === tt.ELEMENT_NODE && tt.getAttribute && "stylesheet" === tt.getAttribute("rel") && jt.getMeta(tt))
      }

      function Nb(tt) {
        return !!tt && (tt instanceof Kb && "shadowRoot" in tt ? Boolean(tt.shadowRoot) : Boolean(St.shadowRoot(tt)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ib = () => (new Date).getTime());
      var vb = class {
        constructor() {
          Kj(this, "id", 1), Kj(this, "styleIDMap", new WeakMap), Kj(this, "idStyleMap", new Map)
        }
        getId(tt) {
          var jt;
          return null !== (jt = this.styleIDMap.get(tt)) && void 0 !== jt ? jt : -1
        }
        has(tt) {
          return this.styleIDMap.has(tt)
        }
        add(tt, jt) {
          if (this.has(tt)) return this.getId(tt);
          let bt;
          return bt = void 0 === jt ? this.id++ : jt, this.styleIDMap.set(tt, bt), this.idStyleMap.set(bt, tt), bt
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

      function Ob(tt) {
        var jt;
        let bt = null;
        return "getRootNode" in tt && (null === (jt = St.getRootNode(tt)) || void 0 === jt ? void 0 : jt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && St.host(St.getRootNode(tt)) && (bt = St.host(St.getRootNode(tt))), bt
      }

      function Sb(tt) {
        const jt = tt.ownerDocument;
        if (!jt) return !1;
        if (St.contains(jt, tt)) return !0;
        const bt = St.isConnected(tt);
        return "boolean" == typeof bt ? bt : function(tt) {
          const jt = tt.ownerDocument;
          if (!jt) return !1;
          const bt = function(tt) {
            let jt, bt = tt;
            for (; jt = Ob(bt);) bt = jt;
            return bt
          }(tt);
          return St.contains(jt, bt)
        }(tt)
      }

      function Mb(tt) {
        return "__ln" in tt
      }
      var Hb, cb = class {
          constructor() {
            Kj(this, "length", 0), Kj(this, "head", null), Kj(this, "tail", null)
          }
          get(tt) {
            if (tt >= this.length) throw new Error("Position outside of list range");
            let jt = this.head;
            for (let bt = 0; tt > bt; bt++) jt = (null == jt ? void 0 : jt.next) || null;
            return jt
          }
          addNode(tt) {
            const jt = {
              value: tt,
              previous: null,
              next: null
            };
            if (tt.__ln = jt, tt.previousSibling && Mb(tt.previousSibling)) {
              const bt = tt.previousSibling.__ln.next;
              jt.next = bt, jt.previous = tt.previousSibling.__ln, tt.previousSibling.__ln.next = jt, bt && (bt.previous = jt)
            } else if (tt.nextSibling && Mb(tt.nextSibling) && tt.nextSibling.__ln.previous) {
              const bt = tt.nextSibling.__ln.previous;
              jt.previous = bt, jt.next = tt.nextSibling.__ln, tt.nextSibling.__ln.previous = jt, bt && (bt.next = jt)
            } else this.head && (this.head.previous = jt), jt.next = this.head, this.head = jt;
            null === jt.next && (this.tail = jt), this.length++
          }
          removeNode(tt) {
            const jt = tt.__ln;
            this.head && (jt.previous ? (jt.previous.next = jt.next, jt.next ? jt.next.previous = jt.previous : this.tail = jt.previous) : (this.head = jt.next, this.head ? this.head.previous = null : this.tail = null), tt.__ln && delete tt.__ln, this.length--)
          }
        },
        sb = (tt, jt) => `${tt}@${jt}`,
        mb = class {
          constructor() {
            Kj(this, "frozen", !1), Kj(this, "locked", !1), Kj(this, "texts", []), Kj(this, "attributes", []), Kj(this, "attributeMap", new WeakMap), Kj(this, "generatedAttributes", new WeakMap), Kj(this, "removes", []), Kj(this, "mapRemoves", new Set), Kj(this, "movedMap", {}), Kj(this, "addedSet", new Set), Kj(this, "movedSet", new Set), Kj(this, "droppedSet", new Set), Kj(this, "removesSubTreeCache", new Set), Kj(this, "mutationCb", void 0), Kj(this, "blockClass", void 0), Kj(this, "blockSelector", void 0), Kj(this, "maskTextClass", void 0), Kj(this, "maskTextSelector", void 0), Kj(this, "inlineStylesheet", void 0), Kj(this, "maskInputOptions", void 0), Kj(this, "maskTextFn", void 0), Kj(this, "maskInputFn", void 0), Kj(this, "maskAllElementAttributes", void 0), Kj(this, "maskAttributeFn", void 0), Kj(this, "keepIframeSrcFn", void 0), Kj(this, "recordCanvas", void 0), Kj(this, "canvasMaskingConfigured", void 0), Kj(this, "inlineImages", void 0), Kj(this, "slimDOMOptions", void 0), Kj(this, "dataURLOptions", void 0), Kj(this, "doc", void 0), Kj(this, "mirror", void 0), Kj(this, "iframeManager", void 0), Kj(this, "stylesheetManager", void 0), Kj(this, "shadowDomManager", void 0), Kj(this, "canvasManager", void 0), Kj(this, "processedNodeManager", void 0), Kj(this, "unattachedDoc", void 0), Kj(this, "canvasManagerReleased", !1), Kj(this, "processMutations", (tt => {
              tt.forEach(this.processMutation), this.emit()
            })), Kj(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const tt = Mt(),
                jt = mt();
              try {
                this.processBufferedMutations()
              } finally {
                bt = Mt() - tt, dt = jt, Ut > 0 || et(bt, null != dt ? dt : Ht) || bt > Et.slowestBatchMs && (Et.slowestBatchMs = bt)
              }
              var bt, dt
            })), Kj(this, "processBufferedMutations", (() => {
              const tt = [],
                jt = new Set,
                bt = new cb,
                dt = tt => {
                  let jt = tt,
                    bt = -2;
                  for (; - 2 === bt;) jt = jt && jt.nextSibling, bt = jt && this.mirror.getId(jt);
                  return bt
                };
              let qt;
              const Kt = Kt => {
                var Wt;
                const Dt = St.parentNode(Kt);
                if (!Dt || !Sb(Kt) || "TEXTAREA" === Dt.tagName) return;
                if (this.isBlockedAtEmission(Dt)) return;
                const Qt = Dj(Dt) ? this.mirror.getId(Ob(Kt)) : this.mirror.getId(Dt),
                  Ct = dt(Kt);
                if (-1 === Qt || -1 === Ct) return bt.addNode(Kt);
                null !== (Wt = qt) && void 0 !== Wt || (qt = {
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
                    Bb(tt, this.mirror) && this.iframeManager.addIframe(tt), Yb(tt, this.mirror) && this.stylesheetManager.trackLinkElement(tt), Nb(tt) && !ib(tt, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(St.shadowRoot(tt), this.doc)
                  },
                  onIframeLoad: (tt, jt) => {
                    this.iframeManager.attachIframe(tt, jt), this.shadowDomManager.observeAttachShadow(tt)
                  },
                  onIframeListenerRegistered: (tt, jt) => {
                    this.iframeManager.registerLoadListenerDisposer(tt, jt)
                  },
                  onStylesheetLoad: (tt, jt) => {
                    this.stylesheetManager.attachLinkElement(tt, jt)
                  }
                });
                const Jt = db(Kt, qt);
                Jt && (tt.push({
                  parentId: Qt,
                  nextId: Ct,
                  node: Jt
                }), jt.add(Jt.id))
              };
              for (const Qt of this.mapRemoves) this.mapRemoves.delete(Qt), this.mirror.removeNodeFromMap(Qt);
              for (const Qt of this.movedSet) Ub(this.removesSubTreeCache, Qt) && !this.movedSet.has(St.parentNode(Qt)) || Kt(Qt);
              for (const Qt of this.addedSet) Gb(this.droppedSet, Qt) || Ub(this.removesSubTreeCache, Qt) ? Gb(this.movedSet, Qt) ? Kt(Qt) : this.droppedSet.add(Qt) : Kt(Qt);
              let Wt = null;
              for (; bt.length;) {
                let tt = null;
                if (Wt) {
                  const jt = this.mirror.getId(St.parentNode(Wt.value)),
                    bt = dt(Wt.value); - 1 !== jt && -1 !== bt && (tt = Wt)
                }
                if (!tt) {
                  let jt = bt.tail;
                  for (; jt;) {
                    const bt = jt;
                    if (jt = jt.previous, bt) {
                      const jt = this.mirror.getId(St.parentNode(bt.value));
                      if (-1 === dt(bt.value)) continue;
                      if (-1 !== jt) {
                        tt = bt;
                        break
                      } {
                        const jt = St.parentNode(bt.value);
                        if (jt && jt.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const dt = St.host(jt);
                          if (-1 !== this.mirror.getId(dt)) {
                            tt = bt;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!tt) {
                  for (; bt.head;) bt.removeNode(bt.head.value);
                  break
                }
                Wt = tt.previous, bt.removeNode(tt.value), Kt(tt.value)
              }
              const Dt = {
                texts: this.texts.filter((tt => !this.isBlockedAtEmission(tt.node))).map((tt => {
                  const jt = tt.node,
                    bt = St.parentNode(jt);
                  return bt && "TEXTAREA" === bt.tagName && this.genTextAreaValueMutation(bt), {
                    id: this.mirror.getId(jt),
                    value: tt.value
                  }
                })).filter((tt => !jt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
                attributes: this.attributes.filter((tt => !this.isBlockedAtEmission(tt.node))).map((tt => {
                  const {
                    attributes: jt
                  } = tt;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof jt.style) {
                    const bt = JSON.stringify(tt.styleDiff),
                      dt = JSON.stringify(tt._unchangedStyles);
                    jt.style.length > bt.length && (bt + dt).split("var(").length === jt.style.split("var(").length && (jt.style = tt.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [dt, qt] of Object.entries(jt))
                      if ("string" == typeof qt || null === qt) {
                        var bt;
                        jt[dt] = Bj({
                          element: tt.node,
                          name: dt,
                          value: qt,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (bt = this.generatedAttributes.get(tt.node)) || void 0 === bt ? void 0 : bt.has(dt)
                        })
                      } return {
                    id: this.mirror.getId(tt.node),
                    attributes: jt
                  }
                })).filter((tt => !jt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
                removes: this.removes,
                adds: tt
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Dt.texts.length || Dt.attributes.length || Dt.removes.length || Dt.adds.length) && this.mutationCb(Dt)
            })), Kj(this, "bufferBelongsToIframe", (tt => this.doc === tt.contentDocument)), Kj(this, "genTextAreaValueMutation", (tt => {
              let jt = this.attributeMap.get(tt);
              jt || (jt = {
                node: tt,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(jt), this.attributeMap.set(tt, jt));
              const bt = Array.from(St.childNodes(tt), (tt => St.textContent(tt) || "")).join("");
              jt.attributes.value = Rj({
                element: tt,
                maskInputOptions: this.maskInputOptions,
                tagName: tt.tagName,
                type: Nj(tt),
                value: bt,
                maskInputFn: this.maskInputFn
              })
            })), Kj(this, "processMutation", (tt => {
              if (!Rb(tt.target, this.mirror, this.slimDOMOptions)) switch (tt.type) {
                case "characterData": {
                  const jt = St.textContent(tt.target);
                  ib(tt.target, this.blockClass, this.blockSelector, !1) || jt === tt.oldValue || this.texts.push({
                    value: kj(tt.target, this.maskTextClass, this.maskTextSelector, !0) && jt ? this.maskTextFn ? this.maskTextFn(jt, rb(tt.target)) : jt.replace(/[\S]/g, "*") : jt,
                    node: tt.target
                  });
                  break
                }
                case "attributes": {
                  var jt;
                  const dt = tt.target,
                    qt = zj(dt.tagName),
                    Kt = tt.attributeName,
                    Wt = null !== (jt = tt.attributeNamespace) && void 0 !== jt ? jt : null;
                  let Dt = function(tt, jt, bt) {
                      if (!bt) return jt;
                      const dt = tt.getAttributeNodeNS(bt, jt);
                      if (dt) return dt.name;
                      if ("http://www.w3.org/1999/xlink" === bt) return `xlink:${jt}`;
                      if ("http://www.w3.org/XML/1998/namespace" === bt) return `xml:${jt}`;
                      if ("http://www.w3.org/2000/xmlns/" === bt) return "xmlns" === jt ? jt : `xmlns:${jt}`;
                      const qt = tt.lookupPrefix(bt);
                      return qt ? `${qt}:${jt}` : jt
                    }(dt, Kt, Wt),
                    Qt = Wt ? dt.getAttributeNS(Wt, Kt) : tt.target.getAttribute(Kt);
                  if ("value" === Dt) {
                    const tt = dt,
                      jt = Nj(tt);
                    Qt = Rj({
                      element: tt,
                      maskInputOptions: this.maskInputOptions,
                      tagName: dt.tagName,
                      type: jt,
                      value: Qt,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (ib(tt.target, this.blockClass, this.blockSelector, !1) || Qt === tt.oldValue) return;
                  let Ct = this.attributeMap.get(tt.target);
                  const Jt = "iframe" === qt && "src" === Dt;
                  if (Jt && !this.keepIframeSrcFn(Qt) && dt.contentDocument) return;
                  if ("type" === Dt && "input" === qt && "password" === (tt.oldValue || "").toLowerCase() && dt.setAttribute("data-rr-is-password", "true"), !Fj(qt, Dt)) {
                    var bt;
                    Ct || (Ct = {
                      node: tt.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Ct), this.attributeMap.set(tt.target, Ct));
                    const jt = Ej(this.doc, qt, zj(Dt), Qt, dt, this.dataURLOptions);
                    if (Jt && !this.keepIframeSrcFn(Qt) && (Dt = "rr_src"), Ct.attributes[Dt] = jt, null === (bt = this.generatedAttributes.get(tt.target)) || void 0 === bt || bt.delete(Dt), "style" === Dt) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (tt) {
                        this.unattachedDoc = this.doc
                      }
                      const jt = this.unattachedDoc.createElement("span"),
                        bt = dt.style;
                      tt.oldValue && (jt.style.cssText = tt.oldValue);
                      for (const tt of Array.from(bt)) {
                        const dt = bt.getPropertyValue(tt),
                          qt = bt.getPropertyPriority(tt);
                        dt !== jt.style.getPropertyValue(tt) || qt !== jt.style.getPropertyPriority(tt) ? Ct.styleDiff[tt] = "" === qt ? dt : [dt, qt] : Ct._unchangedStyles[tt] = [dt, qt]
                      }
                      for (const tt of Array.from(jt.style)) "" === bt.getPropertyValue(tt) && (Ct.styleDiff[tt] = !1)
                    } else if ("open" === Dt && "dialog" === qt) {
                      Ct.attributes.rr_open_mode = dt.matches("dialog:modal") ? "modal" : "non-modal";
                      let jt = this.generatedAttributes.get(tt.target);
                      jt || (jt = new Set, this.generatedAttributes.set(tt.target, jt)), jt.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (ib(tt.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === tt.target.tagName) return void this.genTextAreaValueMutation(tt.target);
                  tt.addedNodes.forEach((jt => this.genAdds(jt, tt.target))), tt.removedNodes.forEach((jt => {
                    const bt = this.mirror.getId(jt),
                      dt = Dj(tt.target) ? this.mirror.getId(St.host(tt.target)) : this.mirror.getId(tt.target);
                    ib(tt.target, this.blockClass, this.blockSelector, !1) || Rb(jt, this.mirror, this.slimDOMOptions) || ! function(tt, jt) {
                      return -1 !== jt.getId(tt)
                    }(jt, this.mirror) || (this.addedSet.has(jt) ? (eb(this.addedSet, jt), this.droppedSet.add(jt)) : this.addedSet.has(tt.target) && -1 === bt || zb(tt.target, this.mirror) || (this.movedSet.has(jt) && this.movedMap[sb(bt, dt)] ? eb(this.movedSet, jt) : (this.removes.push({
                      parentId: dt,
                      id: bt,
                      isShadow: !(!Dj(tt.target) || !aj(tt.target)) || void 0
                    }), function(tt, jt) {
                      const bt = [tt];
                      for (; bt.length;) {
                        const tt = bt.pop();
                        jt.has(tt) || (jt.add(tt), St.childNodes(tt).forEach((tt => bt.push(tt))))
                      }
                    }(jt, this.removesSubTreeCache))), this.mapRemoves.add(jt))
                  }))
              }
            })), Kj(this, "genAdds", ((tt, jt) => {
              if (!this.processedNodeManager.inOtherBuffer(tt, this)) {
                if (this.addedSet.has(tt)) return this.addedSet.delete(tt), void this.addedSet.add(tt);
                if (!this.movedSet.has(tt)) {
                  if (this.mirror.hasNode(tt)) {
                    if (Rb(tt, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(tt);
                    let bt = null;
                    jt && this.mirror.hasNode(jt) && (bt = this.mirror.getId(jt)), bt && -1 !== bt && (this.movedMap[sb(this.mirror.getId(tt), bt)] = !0)
                  } else this.addedSet.add(tt), this.droppedSet.delete(tt);
                  if (!ib(tt, this.blockClass, this.blockSelector, !1)) {
                    if (tt.nodeType === tt.TEXT_NODE) return;
                    const jt = St.childNodes(tt);
                    for (let tt = 0, bt = jt.length; bt > tt; tt++) {
                      const bt = jt[tt];
                      bt && this.genAdds(bt)
                    }
                    if (Nb(tt)) {
                      const jt = St.childNodes(St.shadowRoot(tt));
                      for (let bt = 0, dt = jt.length; dt > bt; bt++) {
                        const dt = jt[bt];
                        dt && (this.processedNodeManager.add(dt, this), this.genAdds(dt, tt))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(tt) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((jt => {
              this[jt] = tt[jt]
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
            const jt = this.blockClass,
              bt = jt && "string" != typeof jt && (jt.global || jt.sticky) ? new RegExp(jt) : null;
            for (; tt;) {
              if (bt && (bt.lastIndex = 0), ib(tt, bt || jt, this.blockSelector, !0)) return !0;
              const dt = "getRootNode" in tt ? St.getRootNode(tt) : null;
              tt = (null == dt ? void 0 : dt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? St.host(dt) : null
            }
            return !1
          }
        };

      function eb(tt, jt) {
        const bt = [jt];
        for (; bt.length;) {
          const jt = bt.pop();
          if (tt.delete(jt), jt.nodeType === jt.TEXT_NODE) continue;
          const dt = St.childNodes(jt);
          for (let tt = 0, qt = dt.length; qt > tt; tt++) {
            const jt = dt[tt];
            jt && bt.push(jt)
          }
        }
      }

      function Ub(tt, jt, bt) {
        return 0 !== tt.size && function(tt, jt) {
          const bt = St.parentNode(jt);
          return !!bt && tt.has(bt)
        }(tt, jt)
      }

      function Gb(tt, jt) {
        if (0 === tt.size) return !1;
        let bt = St.parentNode(jt);
        for (; bt;) {
          if (tt.has(bt)) return !0;
          bt = St.parentNode(bt)
        }
        return !1
      }
      var xb = function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Hb ? function() {
            try {
              return tt(...arguments)
            } catch (tt) {
              if (Hb && !0 === Hb(tt, jt)) return;
              throw tt
            }
          } : tt
        },
        hb = [];

      function Zb(tt) {
        try {
          if ("composedPath" in tt) {
            const jt = tt.composedPath();
            if (jt.length) return jt[0]
          } else if ("path" in tt && tt.path.length) return tt.path[0]
        } catch (tt) {}
        return tt && tt.target
      }

      function Pb(tt, jt) {
        const bt = new mb;
        let dt;
        bt.init(tt);
        try {
          dt = new(vt())(xb(bt.processMutations.bind(bt)));
          const qt = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return tt.attributeFilter && tt.attributeFilter.length > 0 && (qt.attributeFilter = tt.attributeFilter), dt.observe(jt, qt), hb.push(bt), {
            observer: dt,
            buffer: bt
          }
        } catch (tt) {
          try {
            null == dt || dt.disconnect(), bt.destroy(), bt.reset()
          } catch (tt) {}
          throw tt
        }
      }

      function ub(tt) {
        let {
          scrollCb: jt,
          doc: bt,
          mirror: dt,
          blockClass: qt,
          blockSelector: Kt,
          sampling: Wt
        } = tt;
        const Dt = new Map,
          Qt = tt => {
            const Wt = Zb(tt);
            if (!Wt || ib(Wt, qt, Kt, !0)) return;
            const Qt = dt.getId(Wt);
            let Ct, Jt;
            if (Wt === bt && bt.defaultView) {
              const tt = Tb(bt.defaultView);
              Ct = tt.left, Jt = tt.top
            } else Ct = Wt.scrollLeft, Jt = Wt.scrollTop;
            const Vt = `${Ct},${Jt}`;
            Dt.get(Qt) !== Vt && (Dt.set(Qt, Vt), jt({
              id: Qt,
              x: Ct,
              y: Jt
            }))
          },
          Ct = [Wb("scroll", xb(Vb(xb((tt => Qt(tt))), Wt.scroll || 100)), bt)];
        return "onscrollend" in bt && Ct.push(Wb("scrollend", xb(Qt), bt)), () => Ct.forEach((tt => tt()))
      }

      function gb(tt, jt) {
        for (let bt = hb.length - 1; bt >= 0; bt--) {
          const dt = hb[bt];
          if (!dt) continue;
          let qt = dt.bufferBelongsToIframe(tt);
          !qt && jt && jt.has(dt.bufferDoc()) && (qt = !0), qt && (dt.reset(), hb.splice(bt, 1))
        }
      }
      var Xb = ["INPUT", "TEXTAREA", "SELECT"],
        Eb = new WeakMap;

      function Fb(tt) {
        return function tt(jt, bt) {
          if (wb("CSSGroupingRule") && jt.parentRule instanceof CSSGroupingRule || wb("CSSMediaRule") && jt.parentRule instanceof CSSMediaRule || wb("CSSSupportsRule") && jt.parentRule instanceof CSSSupportsRule || wb("CSSConditionRule") && jt.parentRule instanceof CSSConditionRule) {
            const dt = Array.from(jt.parentRule.cssRules).indexOf(jt);
            return bt.unshift(dt), tt(jt.parentRule, bt)
          }
          if (jt.parentStyleSheet) {
            const tt = Array.from(jt.parentStyleSheet.cssRules).indexOf(jt);
            bt.unshift(tt)
          }
          return bt
        }(tt, [])
      }

      function yb(tt, jt, bt) {
        let dt, qt;
        return tt ? (tt.ownerNode ? dt = jt.getId(tt.ownerNode) : qt = bt.getId(tt), {
          styleId: qt,
          id: dt
        }) : {}
      }

      function Lb(tt, jt) {
        let {
          mirror: bt,
          stylesheetManager: dt
        } = tt;
        var qt, Kt;
        let Wt = null;
        Wt = bt.getId("#document" === jt.nodeName ? jt : St.host(jt));
        const Dt = "#document" === jt.nodeName ? null === (qt = jt.defaultView) || void 0 === qt ? void 0 : qt.Document : null === (Kt = jt.ownerDocument) || void 0 === Kt || null === (Kt = Kt.defaultView) || void 0 === Kt ? void 0 : Kt.ShadowRoot,
          Qt = (null == Dt ? void 0 : Dt.prototype) ? Object.getOwnPropertyDescriptor(null == Dt ? void 0 : Dt.prototype, "adoptedStyleSheets") : void 0;
        return null !== Wt && -1 !== Wt && Dt && Qt ? (Object.defineProperty(jt, "adoptedStyleSheets", {
          configurable: Qt.configurable,
          enumerable: Qt.enumerable,
          get() {
            var tt;
            return null === (tt = Qt.get) || void 0 === tt ? void 0 : tt.call(this)
          },
          set(tt) {
            let jt;
            try {
              var bt;
              jt = null === (bt = Qt.set) || void 0 === bt ? void 0 : bt.call(this, tt)
            } catch (tt) {
              if (tt && "object" == typeof tt && "NotAllowedError" === tt.name) return;
              throw tt
            }
            if (null !== Wt && -1 !== Wt) try {
              dt.adoptStyleSheets(tt, Wt)
            } catch (tt) {}
            return jt
          }
        }), xb((() => {
          Object.defineProperty(jt, "adoptedStyleSheets", {
            configurable: Qt.configurable,
            enumerable: Qt.enumerable,
            get: Qt.get,
            set: Qt.set
          })
        }))) : () => {}
      }
      var kb = new Set;

      function fb(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bt = tt.doc.defaultView;
        if (!bt) return () => {};
        let qt, Kt;
        ! function(tt, jt) {
          const {
            mutationCb: bt,
            mousemoveCb: dt,
            mouseInteractionCb: qt,
            scrollCb: Kt,
            viewportResizeCb: Wt,
            inputCb: Dt,
            mediaInteractionCb: Qt,
            styleSheetRuleCb: Ct,
            styleDeclarationCb: Jt,
            canvasMutationCb: Vt,
            fontCb: pt,
            selectionCb: It,
            customElementCb: Tt
          } = tt;
          tt.mutationCb = function() {
            jt.mutation && jt.mutation(...arguments), bt(...arguments)
          }, tt.mousemoveCb = function() {
            jt.mousemove && jt.mousemove(...arguments), dt(...arguments)
          }, tt.mouseInteractionCb = function() {
            jt.mouseInteraction && jt.mouseInteraction(...arguments), qt(...arguments)
          }, tt.scrollCb = function() {
            jt.scroll && jt.scroll(...arguments), Kt(...arguments)
          }, tt.viewportResizeCb = function() {
            jt.viewportResize && jt.viewportResize(...arguments), Wt(...arguments)
          }, tt.inputCb = function() {
            jt.input && jt.input(...arguments), Dt(...arguments)
          }, tt.mediaInteractionCb = function() {
            jt.mediaInteaction && jt.mediaInteaction(...arguments), Qt(...arguments)
          }, tt.styleSheetRuleCb = function() {
            jt.styleSheetRule && jt.styleSheetRule(...arguments), Ct(...arguments)
          }, tt.styleDeclarationCb = function() {
            jt.styleDeclaration && jt.styleDeclaration(...arguments), Jt(...arguments)
          }, tt.canvasMutationCb = function() {
            jt.canvasMutation && jt.canvasMutation(...arguments), Vt(...arguments)
          }, tt.fontCb = function() {
            jt.font && jt.font(...arguments), pt(...arguments)
          }, tt.selectionCb = function() {
            jt.selection && jt.selection(...arguments), It(...arguments)
          }, tt.customElementCb = function() {
            jt.customElement && jt.customElement(...arguments), Tt(...arguments)
          }
        }(tt, jt);
        const Wt = [],
          Dt = xb((() => {
            try {
              if (Kt) try {
                Kt.destroy(), Kt.reset()
              } finally {
                const tt = hb.indexOf(Kt); - 1 !== tt && hb.splice(tt, 1)
              }
              tt.shadowDomManager.resetForDoc(tt.doc), null == qt || qt.disconnect()
            } finally {
              Qb(Wt)
            }
          })),
          Vt = (tt, jt) => {
            const bt = xb((() => {
              try {
                return jt()
              } catch (jt) {
                throw kb.add(tt), jt
              }
            }))();
            "function" == typeof bt && Wt.push(bt)
          };
        try {
          if (tt.recordDOM && Vt("mutation", (() => {
              const jt = Pb(tt, tt.doc);
              qt = jt.observer, Kt = jt.buffer
            })), Vt("move", (() => function(tt) {
              let {
                mousemoveCb: jt,
                sampling: bt,
                doc: dt,
                mirror: qt
              } = tt;
              if (!1 === bt.mousemove) return () => {};
              const Kt = "number" == typeof bt.mousemove ? bt.mousemove : 50,
                Wt = "number" == typeof bt.mousemoveCallback ? bt.mousemoveCallback : 500;
              let Dt, Ct = [];
              const Jt = Vb(xb((tt => {
                  const bt = Date.now() - Dt;
                  jt(Ct.map((tt => (tt.timeOffset -= bt, tt))), tt), Ct = [], Dt = null
                })), Wt),
                Vt = xb(Vb(xb((tt => {
                  const jt = Zb(tt),
                    {
                      clientX: bt,
                      clientY: dt
                    } = lb(tt) ? tt.changedTouches[0] : tt;
                  Dt || (Dt = Ib()), Ct.push({
                    x: bt,
                    y: dt,
                    id: qt.getId(jt),
                    timeOffset: Ib() - Dt
                  }), Jt("undefined" != typeof DragEvent && tt instanceof DragEvent ? Qt.Drag : tt instanceof MouseEvent ? Qt.MouseMove : Qt.TouchMove)
                })), Kt, {
                  trailing: !1
                })),
                pt = [Wb("mousemove", Vt, dt), Wb("touchmove", Vt, dt), Wb("drag", Vt, dt)];
              return xb((() => {
                pt.forEach((tt => tt()))
              }))
            }(tt))), Vt("mouseInteraction", (() => function(tt) {
              let {
                mouseInteractionCb: jt,
                doc: bt,
                mirror: qt,
                blockClass: Kt,
                blockSelector: Wt,
                sampling: Dt
              } = tt;
              if (!1 === Dt.mouseInteraction) return () => {};
              const Qt = !0 === Dt.mouseInteraction || void 0 === Dt.mouseInteraction ? {} : Dt.mouseInteraction,
                Vt = [];
              let pt = null;
              return Object.keys(Ct).filter((tt => Number.isNaN(Number(tt)) && !tt.endsWith("_Departed") && !1 !== Qt[tt])).forEach((tt => {
                let Dt = zj(tt);
                const Qt = (tt => bt => {
                  const Dt = Zb(bt);
                  if (ib(Dt, Kt, Wt, !0)) return;
                  let Qt = null,
                    Vt = tt;
                  if ("pointerType" in bt) {
                    switch (bt.pointerType) {
                      case "mouse":
                        Qt = Jt.Mouse;
                        break;
                      case "touch":
                        Qt = Jt.Touch;
                        break;
                      case "pen":
                        Qt = Jt.Pen
                    }
                    Qt === Jt.Touch && (Ct[tt] === Ct.MouseDown ? Vt = "TouchStart" : Ct[tt] === Ct.MouseUp && (Vt = "TouchEnd"))
                  } else lb(bt) && (Qt = Jt.Touch);
                  null !== Qt ? (pt = Qt, (Vt.startsWith("Touch") && Qt === Jt.Touch || Vt.startsWith("Mouse") && Qt === Jt.Mouse) && (Qt = null)) : Ct[tt] === Ct.Click && (Qt = pt, pt = null);
                  const It = lb(bt) ? bt.changedTouches[0] : bt;
                  if (!It) return;
                  const Tt = qt.getId(Dt),
                    {
                      clientX: nt,
                      clientY: ot
                    } = It;
                  xb(jt)(dt({
                    type: Ct[Vt],
                    id: Tt,
                    x: nt,
                    y: ot
                  }, null !== Qt && {
                    pointerType: Qt
                  }))
                })(tt);
                if (window.PointerEvent) switch (Ct[tt]) {
                  case Ct.MouseDown:
                  case Ct.MouseUp:
                    Dt = Dt.replace("mouse", "pointer");
                    break;
                  case Ct.TouchStart:
                  case Ct.TouchEnd:
                    return
                }
                Vt.push(Wb(Dt, Qt, bt))
              })), xb((() => {
                Vt.forEach((tt => tt()))
              }))
            }(tt))), Vt("scroll", (() => ub(tt))), Vt("viewportResize", (() => function(tt, jt) {
              let {
                viewportResizeCb: bt
              } = tt, {
                win: dt
              } = jt, qt = -1, Kt = -1;
              return Wb("resize", xb(Vb(xb((() => {
                const tt = nb(),
                  jt = ob();
                qt === tt && Kt === jt || (bt({
                  width: Number(jt),
                  height: Number(tt)
                }), qt = tt, Kt = jt)
              })), 200)), dt)
            }(tt, {
              win: bt
            }))), Vt("input", (() => function(tt) {
              let {
                inputCb: jt,
                doc: bt,
                mirror: qt,
                blockClass: Kt,
                blockSelector: Wt,
                ignoreClass: Dt,
                ignoreSelector: Qt,
                maskInputOptions: Ct,
                maskInputFn: Jt,
                sampling: Vt,
                userTriggeredOnInput: pt
              } = tt;

              function It(tt) {
                let jt = Zb(tt);
                const dt = tt.isTrusted,
                  qt = bt.defaultView;
                if (jt && qt && !(jt instanceof qt.HTMLElement)) return;
                const Vt = jt && jt.tagName;
                if (jt && "OPTION" === Vt && (jt = St.parentElement(jt)), !jt || !Vt || 0 > Xb.indexOf(Vt) || ib(jt, Kt, Wt, !0)) return;
                if (jt.classList.contains(Dt) || Qt && jt.matches(Qt)) return;
                let It = jt.value,
                  nt = !1;
                const ot = Nj(jt) || "";
                "radio" === ot || "checkbox" === ot ? nt = jt.checked : (Ct[Vt.toLowerCase()] || Ct[ot]) && (It = Rj({
                  element: jt,
                  maskInputOptions: Ct,
                  tagName: Vt,
                  type: ot,
                  value: It,
                  maskInputFn: Jt
                })), Tt(jt, pt ? {
                  text: It,
                  isChecked: nt,
                  userTriggered: dt
                } : {
                  text: It,
                  isChecked: nt
                });
                const rt = jt.name;
                "radio" === ot && rt && nt && bt.querySelectorAll(`input[type="radio"][name="${rt}"]`).forEach((tt => {
                  if (tt !== jt) {
                    const jt = tt.value;
                    Tt(tt, pt ? {
                      text: jt,
                      isChecked: !nt,
                      userTriggered: !1
                    } : {
                      text: jt,
                      isChecked: !nt
                    })
                  }
                }))
              }

              function Tt(tt, bt) {
                const Kt = Eb.get(tt);
                if (!Kt || Kt.text !== bt.text || Kt.isChecked !== bt.isChecked) {
                  Eb.set(tt, bt);
                  const Kt = qt.getId(tt);
                  xb(jt)(dt(dt({}, bt), {}, {
                    id: Kt
                  }))
                }
              }
              const nt = ("last" === Vt.input ? ["change"] : ["input", "change"]).map((tt => Wb(tt, xb(It), bt))),
                ot = bt.defaultView;
              if (!ot) return () => {
                nt.forEach((tt => tt()))
              };
              const rt = ot.Object.getOwnPropertyDescriptor(ot.HTMLInputElement.prototype, "value");
              return rt && rt.set && nt.push(...[
                [ot.HTMLInputElement.prototype, "value"],
                [ot.HTMLInputElement.prototype, "checked"],
                [ot.HTMLSelectElement.prototype, "value"],
                [ot.HTMLTextAreaElement.prototype, "value"],
                [ot.HTMLSelectElement.prototype, "selectedIndex"],
                [ot.HTMLOptionElement.prototype, "selected"]
              ].map((tt => pb(tt[0], tt[1], {
                set() {
                  xb(It)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, ot)))), xb((() => {
                Qb(nt)
              }))
            }(tt))), Vt("mediaInteraction", (() => function(tt) {
              let {
                mediaInteractionCb: jt,
                blockClass: bt,
                blockSelector: dt,
                mirror: qt,
                sampling: Kt,
                doc: Wt
              } = tt;
              const Dt = xb((tt => Vb(xb((Kt => {
                  const Wt = Zb(Kt);
                  if (!Wt || ib(Wt, bt, dt, !0)) return;
                  const {
                    currentTime: Dt,
                    volume: Qt,
                    muted: Ct,
                    playbackRate: Jt,
                    loop: Vt
                  } = Wt;
                  jt({
                    type: tt,
                    id: qt.getId(Wt),
                    currentTime: Dt,
                    volume: Qt,
                    muted: Ct,
                    playbackRate: Jt,
                    loop: Vt
                  })
                })), Kt.media || 500))),
                Qt = [Wb("play", Dt(pt.Play), Wt), Wb("pause", Dt(pt.Pause), Wt), Wb("seeked", Dt(pt.Seeked), Wt), Wb("volumechange", Dt(pt.VolumeChange), Wt), Wb("ratechange", Dt(pt.RateChange), Wt)];
              return xb((() => {
                Qt.forEach((tt => tt()))
              }))
            }(tt))), tt.recordDOM) {
            const jt = function(tt) {
              const jt = new Map,
                bt = new Set;
              let dt = !0;
              const qt = tt => {
                  if (dt) try {
                    tt()
                  } catch (tt) {}
                },
                Kt = tt => {
                  var bt;
                  const dt = jt.get(tt);
                  if (dt) {
                    for (; null === (bt = dt[0]) || void 0 === bt ? void 0 : bt.ready;) {
                      const tt = dt.shift();
                      (null == tt ? void 0 : tt.emit) && qt(tt.emit)
                    }
                    0 === dt.length && jt.delete(tt)
                  }
                };
              return {
                queueMutation(tt, bt) {
                  if (!tt) return void qt(bt);
                  const dt = jt.get(tt);
                  dt ? (dt.push({
                    emit: bt,
                    ready: !0
                  }), Kt(tt)) : qt(bt)
                },
                queuePendingMutation(Wt, Dt, Qt) {
                  if (!dt) return () => {};
                  let Ct = jt.get(Wt);
                  Ct || (Ct = [], jt.set(Wt, Ct));
                  const Jt = {
                    emit: Dt,
                    ready: !1
                  };
                  Ct.push(Jt);
                  let Vt, pt = !1,
                    It = !1;
                  const Tt = () => {
                    pt || It || (pt = !0, void 0 !== Vt && bt.delete(Vt), Jt.ready = !0, Jt.emit = void 0, Kt(Wt))
                  };
                  try {
                    Vt = tt.setTimeout(Tt, 5e3), pt || It ? tt.clearTimeout(Vt) : bt.add(Vt)
                  } catch (tt) {
                    Tt()
                  }
                  return jt => {
                    !It && dt && (It = !0, void 0 !== Vt && (tt.clearTimeout(Vt), bt.delete(Vt)), pt ? jt && qt(Qt) : (Jt.ready = !0, jt || (Jt.emit = void 0), Kt(Wt)))
                  }
                },
                reset() {
                  dt = !1, bt.forEach((jt => tt.clearTimeout(jt))), bt.clear(), jt.clear()
                }
              }
            }(bt);
            Wt.push(jt.reset), Vt("styleSheet", (() => function(tt, jt) {
              let {
                styleSheetRuleCb: bt,
                mirror: dt,
                stylesheetManager: qt
              } = tt, {
                win: Kt,
                mutationQueue: Wt
              } = jt;
              if (!Kt.CSSStyleSheet || !Kt.CSSStyleSheet.prototype) return () => {};
              const Dt = Kt.CSSStyleSheet.prototype.insertRule;
              Kt.CSSStyleSheet.prototype.insertRule = new Proxy(Dt, {
                apply: xb(((tt, jt, Kt) => {
                  const [Dt] = Kt, Qt = tt.apply(jt, Kt);
                  qt.onCssomSheetMutation(jt);
                  const {
                    id: Ct,
                    styleId: Jt
                  } = yb(jt, dt, qt.styleMirror);
                  return (Ct && -1 !== Ct || Jt && -1 !== Jt) && Wt.queueMutation(jt, (() => bt({
                    id: Ct,
                    styleId: Jt,
                    adds: [{
                      rule: Dt,
                      index: Qt
                    }]
                  }))), Qt
                }), "host")
              }), Kt.CSSStyleSheet.prototype.addRule = function(tt, jt) {
                let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Kt.CSSStyleSheet.prototype.insertRule.apply(this, [`${tt} { ${jt} }`, bt])
              };
              const Qt = Kt.CSSStyleSheet.prototype.deleteRule;
              let Ct, Jt;
              Kt.CSSStyleSheet.prototype.deleteRule = new Proxy(Qt, {
                apply: xb(((tt, jt, Kt) => {
                  const [Dt] = Kt, Qt = tt.apply(jt, Kt);
                  qt.onCssomSheetMutation(jt);
                  const {
                    id: Ct,
                    styleId: Jt
                  } = yb(jt, dt, qt.styleMirror);
                  return (Ct && -1 !== Ct || Jt && -1 !== Jt) && Wt.queueMutation(jt, (() => bt({
                    id: Ct,
                    styleId: Jt,
                    removes: [{
                      index: Dt
                    }]
                  }))), Qt
                }), "host")
              }), Kt.CSSStyleSheet.prototype.removeRule = function(tt) {
                return Kt.CSSStyleSheet.prototype.deleteRule.apply(this, [tt])
              }, Kt.CSSStyleSheet.prototype.replace && (Ct = Kt.CSSStyleSheet.prototype.replace, Kt.CSSStyleSheet.prototype.replace = new Proxy(Ct, {
                apply: xb(((tt, jt, Kt) => {
                  const [Dt] = Kt, Qt = tt.apply(jt, Kt);
                  try {
                    const tt = null == Qt ? void 0 : Qt.then;
                    if (jt.ownerNode || !Qt || "function" != typeof tt) return Qt;
                    qt.onCssomSheetMutation(jt);
                    const {
                      id: Kt,
                      styleId: Ct
                    } = yb(jt, dt, qt.styleMirror);
                    if (!(Kt && -1 !== Kt || Ct && -1 !== Ct)) return Qt;
                    const Jt = Wt.queuePendingMutation(jt, (() => bt({
                      id: Kt,
                      styleId: Ct,
                      replace: Dt
                    })), (() => {
                      const tt = Vj(jt);
                      null !== tt && bt({
                        id: Kt,
                        styleId: Ct,
                        replace: tt
                      })
                    }));
                    try {
                      tt.call(Qt, (() => Jt(!0)), (() => Jt(!1)))
                    } catch (bt) {
                      Jt(!1)
                    }
                  } catch (bt) {}
                  return Qt
                }), "host")
              })), Kt.CSSStyleSheet.prototype.replaceSync && (Jt = Kt.CSSStyleSheet.prototype.replaceSync, Kt.CSSStyleSheet.prototype.replaceSync = new Proxy(Jt, {
                apply: xb(((tt, jt, Kt) => {
                  const [Dt] = Kt, Qt = tt.apply(jt, Kt);
                  qt.onCssomSheetMutation(jt);
                  const {
                    id: Ct,
                    styleId: Jt
                  } = yb(jt, dt, qt.styleMirror);
                  return (Ct && -1 !== Ct || Jt && -1 !== Jt) && Wt.queueMutation(jt, (() => bt({
                    id: Ct,
                    styleId: Jt,
                    replaceSync: Dt
                  }))), Qt
                }), "host")
              }));
              const Vt = {};
              Ab("CSSGroupingRule") ? Vt.CSSGroupingRule = Kt.CSSGroupingRule : (Ab("CSSMediaRule") && (Vt.CSSMediaRule = Kt.CSSMediaRule), Ab("CSSConditionRule") && (Vt.CSSConditionRule = Kt.CSSConditionRule), Ab("CSSSupportsRule") && (Vt.CSSSupportsRule = Kt.CSSSupportsRule));
              const pt = {};
              return Object.entries(Vt).forEach((tt => {
                let [jt, Kt] = tt;
                pt[jt] = {
                  insertRule: Kt.prototype.insertRule,
                  deleteRule: Kt.prototype.deleteRule
                }, Kt.prototype.insertRule = new Proxy(pt[jt].insertRule, {
                  apply: xb(((tt, jt, Kt) => {
                    const [Dt] = Kt, Qt = tt.apply(jt, Kt);
                    qt.onCssomSheetMutation(jt.parentStyleSheet);
                    const {
                      id: Ct,
                      styleId: Jt
                    } = yb(jt.parentStyleSheet, dt, qt.styleMirror);
                    if (jt.parentStyleSheet && (Ct && -1 !== Ct || Jt && -1 !== Jt)) {
                      const tt = [...Fb(jt), Qt];
                      Wt.queueMutation(jt.parentStyleSheet, (() => bt({
                        id: Ct,
                        styleId: Jt,
                        adds: [{
                          rule: Dt,
                          index: tt
                        }]
                      })))
                    }
                    return Qt
                  }), "host")
                }), Kt.prototype.deleteRule = new Proxy(pt[jt].deleteRule, {
                  apply: xb(((tt, jt, Kt) => {
                    const [Dt] = Kt, Qt = tt.apply(jt, Kt);
                    qt.onCssomSheetMutation(jt.parentStyleSheet);
                    const {
                      id: Ct,
                      styleId: Jt
                    } = yb(jt.parentStyleSheet, dt, qt.styleMirror);
                    if (jt.parentStyleSheet && (Ct && -1 !== Ct || Jt && -1 !== Jt)) {
                      const tt = [...Fb(jt), Dt];
                      Wt.queueMutation(jt.parentStyleSheet, (() => bt({
                        id: Ct,
                        styleId: Jt,
                        removes: [{
                          index: tt
                        }]
                      })))
                    }
                    return Qt
                  }), "host")
                })
              })), xb((() => {
                Kt.CSSStyleSheet.prototype.insertRule = Dt, Kt.CSSStyleSheet.prototype.deleteRule = Qt, Ct && (Kt.CSSStyleSheet.prototype.replace = Ct), Jt && (Kt.CSSStyleSheet.prototype.replaceSync = Jt), Object.entries(Vt).forEach((tt => {
                  let [jt, bt] = tt;
                  bt.prototype.insertRule = pt[jt].insertRule, bt.prototype.deleteRule = pt[jt].deleteRule
                }))
              }))
            }(tt, {
              win: bt,
              mutationQueue: jt
            }))), Vt("adoptedStyleSheet", (() => Lb(tt, tt.doc))), Vt("styleDeclaration", (() => function(tt, jt) {
              let {
                styleDeclarationCb: bt,
                mirror: dt,
                ignoreCSSAttributes: qt,
                stylesheetManager: Kt
              } = tt, {
                win: Wt,
                mutationQueue: Dt
              } = jt;
              const Qt = Wt.CSSStyleDeclaration.prototype.setProperty;
              Wt.CSSStyleDeclaration.prototype.setProperty = new Proxy(Qt, {
                apply: xb(((tt, jt, Wt) => {
                  var Qt;
                  const [Ct, Jt, Vt] = Wt, pt = tt.apply(jt, Wt);
                  if (qt.has(Ct)) return pt;
                  const It = null === (Qt = jt.parentRule) || void 0 === Qt ? void 0 : Qt.parentStyleSheet;
                  Kt.onCssomSheetMutation(It);
                  const {
                    id: Tt,
                    styleId: nt
                  } = yb(It, dt, Kt.styleMirror);
                  if (Tt && -1 !== Tt || nt && -1 !== nt) {
                    const tt = Fb(jt.parentRule);
                    Dt.queueMutation(It, (() => bt({
                      id: Tt,
                      styleId: nt,
                      set: {
                        property: Ct,
                        value: Jt,
                        priority: Vt
                      },
                      index: tt
                    })))
                  }
                  return pt
                }), "host")
              });
              const Ct = Wt.CSSStyleDeclaration.prototype.removeProperty;
              return Wt.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Ct, {
                apply: xb(((tt, jt, Wt) => {
                  var Qt;
                  const [Ct] = Wt, Jt = tt.apply(jt, Wt);
                  if (qt.has(Ct)) return Jt;
                  const Vt = null === (Qt = jt.parentRule) || void 0 === Qt ? void 0 : Qt.parentStyleSheet;
                  Kt.onCssomSheetMutation(Vt);
                  const {
                    id: pt,
                    styleId: It
                  } = yb(Vt, dt, Kt.styleMirror);
                  if (pt && -1 !== pt || It && -1 !== It) {
                    const tt = Fb(jt.parentRule);
                    Dt.queueMutation(Vt, (() => bt({
                      id: pt,
                      styleId: It,
                      remove: {
                        property: Ct
                      },
                      index: tt
                    })))
                  }
                  return Jt
                }), "host")
              }), xb((() => {
                Wt.CSSStyleDeclaration.prototype.setProperty = Qt, Wt.CSSStyleDeclaration.prototype.removeProperty = Ct
              }))
            }(tt, {
              win: bt,
              mutationQueue: jt
            }))), tt.collectFonts && Vt("font", (() => function(tt) {
              let {
                fontCb: jt,
                doc: bt
              } = tt;
              const dt = bt.defaultView;
              if (!dt) return () => {};
              const qt = [],
                Kt = new WeakMap,
                Wt = dt.FontFace;
              dt.FontFace = function(tt, jt, bt) {
                const dt = new Wt(tt, jt, bt);
                return Kt.set(dt, {
                  family: tt,
                  buffer: "string" != typeof jt,
                  descriptors: bt,
                  fontSource: "string" == typeof jt ? jt : JSON.stringify(Array.from(new Uint8Array(jt)))
                }), dt
              };
              const Dt = Ot(bt.fonts, "add", (function(tt) {
                return function(bt) {
                  return setTimeout(xb((() => {
                    const tt = Kt.get(bt);
                    tt && (jt(tt), Kt.delete(bt))
                  })), 0), tt.apply(this, [bt])
                }
              }));
              return qt.push((() => {
                dt.FontFace = Wt
              })), qt.push(Dt), xb((() => {
                qt.forEach((tt => tt()))
              }))
            }(tt)))
          }
          Vt("selection", (() => function(tt) {
            const {
              doc: jt,
              mirror: bt,
              blockClass: dt,
              blockSelector: qt,
              selectionCb: Kt
            } = tt;
            let Wt = !0;
            const Dt = xb((() => {
              const tt = jt.getSelection();
              if (!tt || Wt && (null == tt ? void 0 : tt.isCollapsed)) return;
              Wt = tt.isCollapsed || !1;
              const Dt = [],
                Qt = tt.rangeCount || 0;
              for (let jt = 0; Qt > jt; jt++) {
                const {
                  startContainer: Kt,
                  startOffset: Wt,
                  endContainer: Qt,
                  endOffset: Ct
                } = tt.getRangeAt(jt);
                ib(Kt, dt, qt, !0) || ib(Qt, dt, qt, !0) || Dt.push({
                  start: bt.getId(Kt),
                  startOffset: Wt,
                  end: bt.getId(Qt),
                  endOffset: Ct
                })
              }
              Kt({
                Dn: Dt
              })
            }));
            return Dt(), Wb("selectionchange", Dt)
          }(tt))), Vt("customElement", (() => function(tt) {
            let {
              doc: jt,
              customElementCb: bt
            } = tt;
            const dt = jt.defaultView;
            return dt && dt.customElements ? Ot(dt.customElements, "define", (function(tt) {
              return function(jt, dt, qt) {
                try {
                  bt({
                    define: {
                      name: jt
                    }
                  })
                } catch (tt) {
                  console.warn(`Custom element callback failed for ${jt}`)
                }
                return tt.apply(this, [jt, dt, qt])
              }
            })) : () => {}
          }(tt)));
          for (const jt of tt.plugins) Vt(`plugin:${jt.name}`, (() => jt.observer(jt.callback, bt, jt.options)))
        } catch (tt) {
          try {
            Dt()
          } catch (tt) {}
          throw tt
        }
        return Dt
      }

      function wb(tt) {
        return void 0 !== window[tt]
      }

      function Ab(tt) {
        return Boolean(void 0 !== window[tt] && window[tt].prototype && "insertRule" in window[tt].prototype && "deleteRule" in window[tt].prototype)
      }
      var td = class {
          constructor(tt) {
            Kj(this, "generateIdFn", void 0), Kj(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Kj(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = tt
          }
          getId(tt, jt, bt, dt) {
            if (0 > jt) return jt;
            const qt = bt || this.getRemoteIdToLocalIdMap(tt),
              Kt = dt || this.getLocalIdToRemoteIdMap(tt);
            let Wt = qt.get(jt);
            return void 0 === Wt && (Wt = this.generateIdFn(), qt.set(jt, Wt), Kt.set(Wt, jt)), Wt
          }
          getIds(tt, jt) {
            const bt = this.getRemoteIdToLocalIdMap(tt),
              dt = this.getLocalIdToRemoteIdMap(tt);
            return jt.map((jt => this.getId(tt, jt, bt, dt)))
          }
          getRemoteId(tt, jt, bt) {
            var dt;
            return "number" != typeof jt || 0 > jt ? jt : null !== (dt = (bt || this.getLocalIdToRemoteIdMap(tt)).get(jt)) && void 0 !== dt ? dt : -1
          }
          getRemoteIds(tt, jt) {
            const bt = this.getLocalIdToRemoteIdMap(tt);
            return jt.map((jt => this.getRemoteId(tt, jt, bt)))
          }
          reset(tt) {
            if (!tt) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(tt), this.iframeLocalIdToRemoteIdMap.delete(tt)
          }
          getRemoteIdToLocalIdMap(tt) {
            let jt = this.iframeRemoteIdToLocalIdMap.get(tt);
            return jt || (jt = new Map, this.iframeRemoteIdToLocalIdMap.set(tt, jt)), jt
          }
          getLocalIdToRemoteIdMap(tt) {
            let jt = this.iframeLocalIdToRemoteIdMap.get(tt);
            return jt || (jt = new Map, this.iframeLocalIdToRemoteIdMap.set(tt, jt)), jt
          }
        },
        jd = class {
          constructor(tt) {
            Kj(this, "iframes", new WeakMap), Kj(this, "crossOriginIframeMap", new WeakMap), Kj(this, "crossOriginIframeMirror", new td(Gj)), Kj(this, "crossOriginIframeStyleMirror", void 0), Kj(this, "crossOriginIframeRootIdMap", new WeakMap), Kj(this, "mirror", void 0), Kj(this, "mutationCb", void 0), Kj(this, "wrappedEmit", void 0), Kj(this, "loadListener", void 0), Kj(this, "pageHideListener", void 0), Kj(this, "stylesheetManager", void 0), Kj(this, "recordCrossOriginIframes", void 0), Kj(this, "messageHandler", void 0), Kj(this, "nestedIframeListeners", new Map), Kj(this, "attachedWindows", new WeakMap), Kj(this, "attachedDocuments", new WeakMap), Kj(this, "attachedIframes", new Map), Kj(this, "loadListenerDisposers", new WeakMap), Kj(this, "iframeElementsById", new Map), Kj(this, "pageHideHandlers", new WeakMap), this.mutationCb = tt.mutationCb, this.wrappedEmit = tt.wrappedEmit, this.stylesheetManager = tt.stylesheetManager, this.recordCrossOriginIframes = tt.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new td(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = tt.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(tt) {
            this.iframes.set(tt, !0), tt.contentWindow && this.crossOriginIframeMap.set(tt.contentWindow, tt)
          }
          registerLoadListenerDisposer(tt, jt) {
            let bt = this.loadListenerDisposers.get(tt);
            bt || (bt = new Set, this.loadListenerDisposers.set(tt, bt)), bt.add(jt);
            const dt = this.mirror.getId(tt); - 1 !== dt && this.iframeElementsById.set(dt, tt)
          }
          getIframeElementById(tt) {
            var jt, bt, dt;
            return null !== (jt = null !== (bt = null === (dt = this.attachedIframes.get(tt)) || void 0 === dt ? void 0 : dt.element) && void 0 !== bt ? bt : this.iframeElementsById.get(tt)) && void 0 !== jt ? jt : null
          }
          forgetIframeId(tt) {
            this.attachedIframes.delete(tt), this.iframeElementsById.delete(tt)
          }
          disposeLoadListeners(tt) {
            const jt = this.loadListenerDisposers.get(tt);
            jt && (jt.forEach((tt => ab(tt))), this.loadListenerDisposers.delete(tt))
          }
          removePageHideListener(tt) {
            const jt = this.pageHideHandlers.get(tt);
            jt && (jt.forEach((tt => {
              let {
                win: jt,
                handler: bt
              } = tt;
              Db(jt, "pagehide", bt)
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
          trackIframeContent(tt, jt) {
            const bt = this.mirror.getId(tt);
            return this.attachedIframes.set(bt, {
              element: tt,
              content: jt
            }), bt
          }
          attachIframe(tt, jt) {
            var bt;
            const dt = this.trackIframeContent(tt, jt);
            if (tt.contentDocument) {
              let jt = this.attachedDocuments.get(tt);
              jt || (jt = new Set, this.attachedDocuments.set(tt, jt)), jt.add(tt.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: dt,
                nextId: null,
                node: jt
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const qt = tt.contentWindow;
            if (this.recordCrossOriginIframes && qt && !this.nestedIframeListeners.has(qt)) {
              const jt = this.handleMessage.bind(this);
              ab((() => {
                qt.addEventListener("message", jt), this.nestedIframeListeners.set(qt, jt);
                let bt = this.attachedWindows.get(tt);
                bt || (bt = new Set, this.attachedWindows.set(tt, bt)), bt.add(qt)
              }))
            }
            ab((() => {
              const jt = tt.contentWindow;
              if (!jt) return;
              let bt = this.pageHideHandlers.get(tt);
              if (bt)
                for (const tt of bt)
                  if (tt.win === jt) return;
              const dt = () => {
                var jt;
                null === (jt = this.pageHideListener) || void 0 === jt || jt.call(this, tt), tt.contentDocument && this.mirror.removeNodeFromMap(tt.contentDocument)
              };
              jt.addEventListener("pagehide", dt), bt || (bt = new Set, this.pageHideHandlers.set(tt, bt)), bt.add({
                win: jt,
                handler: dt
              })
            })), null === (bt = this.loadListener) || void 0 === bt || bt.call(this, tt), tt.contentDocument && tt.contentDocument.adoptedStyleSheets && tt.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(tt.contentDocument.adoptedStyleSheets, this.mirror.getId(tt.contentDocument))
          }
          handleMessage(tt) {
            const jt = tt;
            if ("rrweb" !== jt.data.type || jt.origin !== jt.data.origin) return;
            if (!tt.source) return;
            const bt = this.crossOriginIframeMap.get(tt.source);
            if (!bt) return;
            const dt = this.transformCrossOriginEvent(bt, jt.data.event);
            dt && this.wrappedEmit(dt, jt.data.isCheckout)
          }
          transformCrossOriginEvent(tt, jt) {
            switch (jt.type) {
              case Dt.FullSnapshot: {
                this.crossOriginIframeMirror.reset(tt), this.crossOriginIframeStyleMirror.reset(tt), this.replaceIdOnNode(jt.data.node, tt);
                const bt = jt.data.node.id;
                return this.crossOriginIframeRootIdMap.set(tt, bt), this.patchRootIdOnNode(jt.data.node, bt), this.trackIframeContent(tt, jt.data.node), {
                  timestamp: jt.timestamp,
                  type: Dt.IncrementalSnapshot,
                  data: {
                    source: Qt.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(tt),
                      nextId: null,
                      node: jt.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Dt.Meta:
              case Dt.Load:
              case Dt.DomContentLoaded:
                return !1;
              case Dt.Plugin:
                return jt;
              case Dt.Custom:
                return this.replaceIds(jt.data.payload, tt, ["id", "parentId", "previousId", "nextId"]), jt;
              case Dt.IncrementalSnapshot:
                switch (jt.data.source) {
                  case Qt.Mutation:
                    return jt.data.adds.forEach((jt => {
                      this.replaceIds(jt, tt, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(jt.node, tt);
                      const bt = this.crossOriginIframeRootIdMap.get(tt);
                      bt && this.patchRootIdOnNode(jt.node, bt)
                    })), jt.data.removes.forEach((jt => {
                      this.replaceIds(jt, tt, ["parentId", "id"])
                    })), jt.data.attributes.forEach((jt => {
                      this.replaceIds(jt, tt, ["id"])
                    })), jt.data.texts.forEach((jt => {
                      this.replaceIds(jt, tt, ["id"])
                    })), jt;
                  case Qt.Drag:
                  case Qt.TouchMove:
                  case Qt.MouseMove:
                    return jt.data.positions.forEach((jt => {
                      this.replaceIds(jt, tt, ["id"])
                    })), jt;
                  case Qt.ViewportResize:
                    return !1;
                  case Qt.MediaInteraction:
                  case Qt.MouseInteraction:
                  case Qt.Scroll:
                  case Qt.CanvasMutation:
                  case Qt.Input:
                    return this.replaceIds(jt.data, tt, ["id"]), jt;
                  case Qt.StyleSheetRule:
                  case Qt.StyleDeclaration:
                    return this.replaceIds(jt.data, tt, ["id"]), this.replaceStyleIds(jt.data, tt, ["styleId"]), jt;
                  case Qt.Font:
                    return jt;
                  case Qt.Selection:
                    return jt.data.Dn.forEach((jt => {
                      this.replaceIds(jt, tt, ["start", "end"])
                    })), jt;
                  case Qt.AdoptedStyleSheet:
                    var bt;
                    return this.replaceIds(jt.data, tt, ["id"]), this.replaceStyleIds(jt.data, tt, ["styleIds"]), null === (bt = jt.data.styles) || void 0 === bt || bt.forEach((jt => {
                      this.replaceStyleIds(jt, tt, ["styleId"])
                    })), jt
                }
            }
            return !1
          }
          replace(tt, jt, bt, dt) {
            for (const qt of dt)(Array.isArray(jt[qt]) || "number" == typeof jt[qt]) && (jt[qt] = Array.isArray(jt[qt]) ? tt.getIds(bt, jt[qt]) : tt.getId(bt, jt[qt]));
            return jt
          }
          replaceIds(tt, jt, bt) {
            return this.replace(this.crossOriginIframeMirror, tt, jt, bt)
          }
          replaceStyleIds(tt, jt, bt) {
            return this.replace(this.crossOriginIframeStyleMirror, tt, jt, bt)
          }
          replaceIdOnNode(tt, jt) {
            this.replaceIds(tt, jt, ["id", "rootId"]), "childNodes" in tt && tt.childNodes.forEach((tt => {
              this.replaceIdOnNode(tt, jt)
            }))
          }
          patchRootIdOnNode(tt, jt) {
            tt.type === It.Document || tt.rootId || (tt.rootId = jt), "childNodes" in tt && tt.childNodes.forEach((tt => {
              this.patchRootIdOnNode(tt, jt)
            }))
          }
          removeIframeById(tt) {
            const jt = this.attachedIframes.get(tt),
              bt = (null == jt ? void 0 : jt.element) || this.iframeElementsById.get(tt) || this.mirror.Nqt(tt);
            if (this.iframeElementsById.delete(tt), bt) {
              const tt = bt.contentWindow,
                jt = this.attachedWindows.get(bt);
              jt && (jt.forEach((tt => {
                const jt = this.nestedIframeListeners.get(tt);
                jt && (Db(tt, "message", jt), this.nestedIframeListeners.delete(tt)), this.crossOriginIframeMap.delete(tt)
              })), this.attachedWindows.delete(bt)), tt && this.nestedIframeListeners.has(tt) && (Db(tt, "message", this.nestedIframeListeners.get(tt)), this.nestedIframeListeners.delete(tt)), tt && this.crossOriginIframeMap.delete(tt), this.iframes.delete(bt), this.disposeLoadListeners(bt), this.removePageHideListener(bt);
              const dt = this.attachedDocuments.get(bt);
              dt && (dt.forEach((tt => {
                ab((() => this.mirror.removeNodeFromMap(tt)))
              })), ab((() => gb(bt, dt))), this.attachedDocuments.delete(bt))
            }
            jt && this.attachedIframes.delete(tt)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const tt = [];
            this.attachedIframes.forEach(((jt, bt) => {
              this.mirror.has(bt) || tt.push(bt)
            })), tt.forEach((tt => this.removeIframeById(tt)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((tt, jt) => {
              let {
                content: bt
              } = tt;
              this.mirror.has(jt) ? this.mutationCb({
                adds: [{
                  parentId: jt,
                  nextId: null,
                  node: bt
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(jt)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Db(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((tt, jt) => {
              Db(jt, "message", tt)
            })), this.nestedIframeListeners.clear();
            const tt = new Set;
            this.iframeElementsById.forEach((jt => tt.add(jt))), this.attachedIframes.forEach((jt => {
              let {
                element: bt
              } = jt;
              return tt.add(bt)
            })), tt.forEach((tt => {
              this.disposeLoadListeners(tt), this.removePageHideListener(tt)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        bd = class {
          constructor(tt) {
            Kj(this, "shadowDoms", new WeakSet), Kj(this, "mutationCb", void 0), Kj(this, "scrollCb", void 0), Kj(this, "bypassOptions", void 0), Kj(this, "mirror", void 0), Kj(this, "restoreHandlers", []), this.mutationCb = tt.mutationCb, this.scrollCb = tt.scrollCb, this.bypassOptions = tt.bypassOptions, this.mirror = tt.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(tt, jt) {
            var bt, qt;
            if (!aj(tt)) return;
            if (this.shadowDoms.has(tt)) return;
            this.shadowDoms.add(tt);
            const Kt = null !== (bt = null === (qt = St.host(tt)) || void 0 === qt ? void 0 : qt.ownerDocument) && void 0 !== bt ? bt : jt,
              {
                observer: Wt,
                buffer: Dt
              } = Pb(dt(dt({}, this.bypassOptions), {}, {
                doc: Kt,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), tt);
            this.restoreHandlers.push({
              doc: Kt,
              handler() {
                Wt.disconnect(), Dt.destroy(), Dt.releaseCanvasManager();
                const tt = hb.indexOf(Dt); - 1 !== tt && hb.splice(tt, 1)
              }
            }), this.restoreHandlers.push({
              doc: Kt,
              handler: ub(dt(dt({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: tt,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              tt.adoptedStyleSheets && tt.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(tt.adoptedStyleSheets, this.mirror.getId(St.host(tt))), this.restoreHandlers.push({
                doc: Kt,
                handler: Lb({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, tt)
              })
            }), 0)
          }
          observeAttachShadow(tt) {
            ab((() => {
              const jt = tt.contentWindow,
                bt = tt.contentDocument;
              jt && bt && this.patchAttachShadow(jt.Element, bt)
            }))
          }
          patchAttachShadow(tt, jt) {
            const bt = this;
            this.restoreHandlers.push({
              doc: jt,
              handler: Ot(tt.prototype, "attachShadow", (function(tt) {
                return function(dt) {
                  const qt = tt.call(this, dt),
                    Kt = St.shadowRoot(this);
                  return Kt && Sb(this) && bt.addShadowRoot(Kt, jt), qt
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((tt => {
              let {
                handler: jt
              } = tt;
              try {
                jt()
              } catch (jt) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(tt) {
            const jt = [];
            for (const bt of this.restoreHandlers)
              if (bt.doc === tt) try {
                bt.handler()
              } catch (tt) {} else jt.push(bt);
            this.restoreHandlers = jt
          }
        },
        dd = "skip-frame";

      function qd(tt) {
        if ("object" != typeof tt || null === tt) return !1;
        const {
          x: jt,
          y: bt,
          width: dt,
          height: qt
        } = tt;
        return Number.isFinite(jt) && Number.isFinite(bt) && Number.isFinite(dt) && Number.isFinite(qt) && dt >= 0 && qt >= 0
      }
      for (var Kd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Wd = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Dd = 0; 64 > Dd; Dd++) Wd[Kd.charCodeAt(Dd)] = Dd;
      var Qd = function(tt) {
          var jt, bt = new Uint8Array(tt),
            dt = bt.length,
            qt = "";
          for (jt = 0; dt > jt; jt += 3) qt += Kd[bt[jt] >> 2], qt += Kd[(3 & bt[jt]) << 4 | bt[jt + 1] >> 4], qt += Kd[(15 & bt[jt + 1]) << 2 | bt[jt + 2] >> 6], qt += Kd[63 & bt[jt + 2]];
          return dt % 3 == 2 ? qt = qt.substring(0, qt.length - 1) + "=" : dt % 3 == 1 && (qt = qt.substring(0, qt.length - 2) + "=="), qt
        },
        Cd = !1,
        Jd = new Map,
        Vd = (tt, jt, bt) => {
          if (!tt || !Td(tt, jt) && "object" != typeof tt) return;
          const dt = function(tt, jt) {
            let bt = Jd.get(tt);
            return bt || (bt = new Map, Jd.set(tt, bt)), bt.has(jt) || bt.set(jt, []), bt.get(jt)
          }(bt, tt.constructor.name);
          let qt = dt.indexOf(tt);
          return -1 === qt && (qt = dt.length, dt.push(tt)), qt
        };

      function pd(tt, jt, bt, dt) {
        if (tt instanceof Array) return tt.map((tt => pd(tt, jt, bt, dt)));
        if (null === tt) return tt;
        if (tt instanceof Float32Array || tt instanceof Float64Array || tt instanceof Int32Array || tt instanceof Uint32Array || tt instanceof Uint8Array || tt instanceof Uint16Array || tt instanceof Int16Array || tt instanceof Int8Array || tt instanceof Uint8ClampedArray) return {
          rr_type: tt.constructor.name,
          args: [Object.values(tt)]
        };
        if (tt instanceof ArrayBuffer) return {
          rr_type: tt.constructor.name,
          base64: Qd(tt)
        };
        if (tt instanceof DataView) return {
          rr_type: tt.constructor.name,
          args: [pd(tt.buffer, jt, bt, dt), tt.byteOffset, tt.byteLength]
        };
        if (tt instanceof HTMLImageElement) {
          const jt = tt.constructor.name,
            {
              src: bt
            } = tt;
          return {
            rr_type: jt,
            src: bt
          }
        }
        if (tt instanceof HTMLCanvasElement) {
          const jt = "HTMLImageElement";
          let bt;
          try {
            bt = tt.toDataURL(dt.type, dt.quality)
          } catch (tt) {
            throw function(tt) {
              "SecurityError" === (null == tt ? void 0 : tt.name) ? Cd || (Cd = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", tt)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", tt)
            }(tt), tt
          }
          return {
            rr_type: jt,
            src: bt
          }
        }
        return tt instanceof ImageData ? {
          rr_type: tt.constructor.name,
          args: [pd(tt.data, jt, bt, dt), tt.width, tt.height]
        } : Td(tt, jt) || "object" == typeof tt ? {
          rr_type: tt.constructor.name,
          index: Vd(tt, jt, bt)
        } : tt
      }
      var Id = (tt, jt, bt, dt) => tt.map((tt => pd(tt, jt, bt, dt))),
        Td = (tt, jt) => {
          const bt = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((tt => "function" == typeof jt[tt]));
          return Boolean(bt.find((bt => tt instanceof jt[bt])))
        },
        nd = ["webgl", "webgl2"];

      function od(tt) {
        return "nodeType" in tt
      }

      function rd(tt, jt, bt, qt) {
        const Kt = [];
        try {
          if (qt) {
            const qt = function(tt, jt, bt) {
              const qt = tt.GPUCanvasContext;
              if ((null == qt ? void 0 : qt.prototype) && "function" == typeof qt.prototype.configure) return Ot(qt.prototype, "configure", (function(qt) {
                return function(Kt) {
                  const Wt = function(tt) {
                    const {
                      canvas: jt
                    } = tt;
                    return jt && "object" == typeof jt ? jt : null
                  }(this);
                  if (!Wt || od(Wt) && ib(Wt, jt, bt, !0)) return qt.call(this, Kt);
                  od(Wt) && !("__context" in Wt) && (Wt.__context = "webgpu");
                  const Dt = function(tt) {
                    const jt = tt.GPUTextureUsage;
                    return jt ? jt.COPY_SRC | jt.RENDER_ATTACHMENT : null
                  }(tt);
                  return qt.call(this, null !== Dt && Kt ? dt(dt({}, Kt), {}, {
                    usage: "number" == typeof Kt.usage ? Kt.usage | Dt : Dt
                  }) : Kt)
                }
              }))
            }(tt, jt, bt);
            qt && Kt.push(qt)
          }
          const Wt = Ot(tt.HTMLCanvasElement.prototype, "getContext", (function(tt) {
            return function(dt) {
              const Kt = function(tt) {
                return "experimental-webgl" === tt ? "webgl" : tt
              }(dt);
              for (var Wt = arguments.length, Dt = new Array(Wt > 1 ? Wt - 1 : 0), Qt = 1; Qt < Wt; Qt++) Dt[Qt - 1] = arguments[Qt];
              if (!ib(this, jt, bt, !0) && ("__context" in this || (this.__context = Kt), qt && nd.includes(Kt)))
                if (Dt[0] && "object" == typeof Dt[0]) {
                  const tt = Dt[0];
                  tt.preserveDrawingBuffer || (tt.preserveDrawingBuffer = !0)
                } else Dt.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return tt.apply(this, [dt, ...Dt])
            }
          }));
          Kt.push(Wt)
        } catch (tt) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Kt.forEach((tt => tt()))
        }
      }

      function Rd(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = [],
          Qt = Object.getOwnPropertyNames(tt);
        for (const Ct of Qt)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Ct)) try {
            if ("function" != typeof tt[Ct]) continue;
            const Qt = Ot(tt, Ct, (function(tt) {
              return function() {
                for (var Dt = arguments.length, Qt = new Array(Dt), Jt = 0; Jt < Dt; Jt++) Qt[Jt] = arguments[Jt];
                const Vt = tt.apply(this, Qt);
                if (Vd(Vt, Kt, this), this.canvas && "tagName" in this.canvas && !ib(this.canvas, dt, qt, !0)) {
                  let dt;
                  try {
                    dt = Id(Qt, Kt, this, Wt)
                  } catch (tt) {}
                  dt && bt(this.canvas, {
                    type: jt,
                    property: Ct,
                    args: dt
                  })
                }
                return Vt
              }
            }));
            Dt.push(Qt)
          } catch (Kt) {
            const Wt = pb(tt, Ct, {
              set(tt) {
                this.canvas && "tagName" in this.canvas && !ib(this.canvas, dt, qt, !0) && bt(this.canvas, {
                  type: jt,
                  property: Ct,
                  args: [tt],
                  setter: !0
                })
              }
            });
            Dt.push(Wt)
          }
        return Dt
      }
      var zd = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        ld = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", zd], {
          type: "text/javascript;charset=utf-8"
        });

      function Bd(tt) {
        let jt;
        try {
          if (jt = ld && (self.URL || self.webkitURL).createObjectURL(ld), !jt) throw "";
          const bt = new Worker(jt, {
            name: null == tt ? void 0 : tt.name
          });
          return bt.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(jt)
          })), bt
        } catch (jt) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(zd), {
            name: null == tt ? void 0 : tt.name
          })
        }
      }
      var Yd = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Nd(tt) {
        for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
        console.warn(`[replay] canvas capture: ${tt}`, ...bt)
      }
      var vd, Od, Sd, Md = class {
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
            Kj(this, "pendingCanvasMutations", new Map), Kj(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Kj(this, "mirror", void 0), Kj(this, "mutationCb", void 0), Kj(this, "resetObservers", void 0), Kj(this, "frozen", !1), Kj(this, "locked", !1), Kj(this, "rafIdTimestamp", null), Kj(this, "rafIdFlush", null), Kj(this, "refCount", 0), Kj(this, "torndown", !1), Kj(this, "resetFrameDedup", null), Kj(this, "processMutation", ((tt, jt) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(tt) || this.pendingCanvasMutations.set(tt, []), this.pendingCanvasMutations.get(tt).push(jt)
            }));
            const {
              sampling: jt = "all",
              win: bt,
              blockClass: dt,
              blockSelector: qt,
              recordCanvas: Kt,
              dataURLOptions: Wt,
              resolutionScale: Dt,
              canvasMasking: Qt
            } = tt;
            this.mutationCb = tt.mutationCb, this.mirror = tt.mirror, Kt && "all" === jt && this.initCanvasMutationObserver(bt, dt, qt, Wt), Kt && "number" == typeof jt && this.initCanvasFPSObserver(jt, bt, dt, qt, {
              dataURLOptions: Wt,
              resolutionScale: Dt,
              canvasMasking: Qt
            })
          }
          initCanvasFPSObserver(tt, jt, bt, dt, qt) {
            var Wt = this;
            if (!("OffscreenCanvas" in jt)) return void Nd("disabled because this browser does not support OffscreenCanvas");
            const Dt = "number" == typeof qt.resolutionScale && Number.isFinite(qt.resolutionScale) ? Math.min(1, Math.max(.1, qt.resolutionScale)) : 1,
              Qt = rd(jt, bt, dt, !0),
              Ct = new Map;
            let Jt;
            try {
              Jt = new Bd
            } catch (tt) {
              return Nd(`disabled because the encode worker did not start. ${Yd}`, tt), void Qt()
            }
            let pt = !1;
            Jt.onerror = tt => {
              var jt;
              pt = !0, Nd(`stopped because the encode worker failed. ${Yd}`, tt), cancelAnimationFrame(ot), null === (jt = Jt.terminate) || void 0 === jt || jt.call(Jt), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Jt.postMessage({
                resetFrameDedup: !0
              })
            }, Jt.onmessage = tt => {
              const {
                id: jt
              } = tt.data;
              if (Ct.set(jt, !1), !("base64" in tt.data)) return;
              const {
                base64: bt,
                type: dt,
                displayWidth: qt,
                displayHeight: Kt
              } = tt.data;
              this.mutationCb({
                id: jt,
                type: Vt["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, qt, Kt]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: bt
                      }],
                      type: dt
                    }]
                  }, 0, 0, qt, Kt]
                }],
                displayWidth: qt,
                displayHeight: Kt
              })
            };
            let It = !1,
              Tt = !1;
            const nt = 1e3 / tt;
            let ot, rt = 0;
            const it = tt => {
              var Qt;
              pt || (rt && nt > tt - rt || (rt = tt, (() => {
                const tt = [],
                  qt = jt => {
                    try {
                      jt.querySelectorAll("canvas").forEach((jt => {
                        ib(jt, bt, dt, !0) || tt.push(jt)
                      })), jt.querySelectorAll("*").forEach((tt => {
                        tt.shadowRoot && qt(tt.shadowRoot)
                      }))
                    } catch (tt) {}
                  };
                return qt(jt.document), tt
              })().forEach((Qt = Kt((function*(tt) {
                const jt = Wt.mirror.getId(tt);
                if (-1 !== jt && !Ct.get(jt) && 0 !== tt.width && 0 !== tt.height) {
                  Ct.set(jt, !0);
                  try {
                    if (["webgl", "webgl2"].includes(tt.__context)) {
                      var bt, dt;
                      const qt = tt.getContext(tt.__context);
                      if (null == qt || null === (bt = qt.isContextLost) || void 0 === bt ? void 0 : bt.call(qt)) return void Ct.set(jt, !1);
                      !1 === (null == qt || null === (dt = qt.getContextAttributes()) || void 0 === dt ? void 0 : dt.preserveDrawingBuffer) && qt.clear(qt.COLOR_BUFFER_BIT)
                    }
                    const Kt = tt.clientWidth || tt.width,
                      Wt = tt.clientHeight || tt.height,
                      Qt = Math.max(1, Math.round(Kt * Dt)),
                      Vt = Math.max(1, Math.round(Wt * Dt)),
                      pt = function(tt, jt, bt, dt, qt, Kt) {
                        if (!tt || "function" != typeof tt.regionsFn) return;
                        let Wt;
                        try {
                          Wt = tt.regionsFn(jt)
                        } catch (tt) {
                          return dd
                        }
                        if (void 0 === Wt) return;
                        if (!Array.isArray(Wt) || !Wt.every(qd)) return dd;
                        const Dt = bt / qt,
                          Qt = dt / Kt;
                        return Wt.filter((tt => tt.width > 0 && tt.height > 0)).map((tt => {
                          const jt = Math.floor(tt.x * Dt),
                            bt = Math.floor(tt.y * Qt);
                          return {
                            x: jt,
                            y: bt,
                            width: Math.ceil((tt.x + tt.width) * Dt) - jt,
                            height: Math.ceil((tt.y + tt.height) * Qt) - bt
                          }
                        }))
                      }(qt.canvasMasking, tt, Qt, Vt, Kt, Wt);
                    if ("skip-frame" === pt) return It || (It = !0, Nd("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Ct.set(jt, !1);
                    const Tt = yield createImageBitmap(tt, 1 > Dt ? {
                      resizeWidth: Qt,
                      resizeHeight: Vt,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Qt,
                      resizeHeight: Vt
                    });
                    Jt.postMessage({
                      id: jt,
                      bitmap: Tt,
                      width: Qt,
                      height: Vt,
                      displayWidth: Kt,
                      displayHeight: Wt,
                      dataURLOptions: qt.dataURLOptions,
                      maskRegions: pt
                    }, [Tt])
                  } catch (tt) {
                    Tt || (Tt = !0, Nd("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", tt)), Ct.set(jt, !1)
                  }
                }
              })), function(tt) {
                return Qt.apply(this, arguments)
              }))), ot = requestAnimationFrame(it))
            };
            ot = requestAnimationFrame(it), this.resetObservers = () => {
              var tt;
              Qt(), cancelAnimationFrame(ot), null === (tt = Jt.terminate) || void 0 === tt || tt.call(Jt), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(tt, jt, bt, dt) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const qt = rd(tt, jt, bt, !1),
              Kt = function(tt, jt, bt, dt, qt) {
                const Kt = [],
                  Wt = Object.getOwnPropertyNames(jt.CanvasRenderingContext2D.prototype);
                for (const Dt of Wt) try {
                  if ("function" != typeof jt.CanvasRenderingContext2D.prototype[Dt]) continue;
                  const Wt = Ot(jt.CanvasRenderingContext2D.prototype, Dt, (function(Kt) {
                    return function() {
                      for (var Wt = arguments.length, Qt = new Array(Wt), Ct = 0; Ct < Wt; Ct++) Qt[Ct] = arguments[Ct];
                      return ib(this.canvas, bt, dt, !0) || setTimeout((() => {
                        let bt;
                        try {
                          bt = Id(Qt, jt, this, qt)
                        } catch (tt) {
                          return
                        }
                        tt(this.canvas, {
                          type: Vt["2D"],
                          property: Dt,
                          args: bt
                        })
                      }), 0), Kt.apply(this, Qt)
                    }
                  }));
                  Kt.push(Wt)
                } catch (qt) {
                  const Wt = pb(jt.CanvasRenderingContext2D.prototype, Dt, {
                    set(jt) {
                      ib(this.canvas, bt, dt, !0) || tt(this.canvas, {
                        type: Vt["2D"],
                        property: Dt,
                        args: [jt],
                        setter: !0
                      })
                    }
                  });
                  Kt.push(Wt)
                }
                return () => {
                  Kt.forEach((tt => tt()))
                }
              }(this.processMutation.bind(this), tt, jt, bt, dt),
              Wt = function(tt, jt, bt, dt, qt) {
                const Kt = [];
                return void 0 !== jt.WebGLRenderingContext && Kt.push(...Rd(jt.WebGLRenderingContext.prototype, Vt.WebGL, tt, bt, dt, jt, qt)), void 0 !== jt.WebGL2RenderingContext && Kt.push(...Rd(jt.WebGL2RenderingContext.prototype, Vt.WebGL2, tt, bt, dt, jt, qt)), () => {
                  Kt.forEach((tt => tt()))
                }
              }(this.processMutation.bind(this), tt, jt, bt, dt);
            this.resetObservers = () => {
              qt(), Kt(), Wt()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const tt = jt => {
              this.rafStamps.latestId = jt, this.rafIdTimestamp = requestAnimationFrame(tt)
            };
            this.rafIdTimestamp = requestAnimationFrame(tt)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((tt, jt) => {
              const bt = this.mirror.getId(jt);
              this.flushPendingCanvasMutationFor(jt, bt)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(tt, jt) {
            if (this.frozen || this.locked) return;
            const bt = this.pendingCanvasMutations.get(tt);
            if (!bt || -1 === jt) return;
            const dt = bt.map((tt => function(tt, jt) {
                if (null == tt) return {};
                var bt, dt, qt = function(tt, jt) {
                  if (null == tt) return {};
                  var bt = {};
                  for (var dt in tt)
                    if ({}.hasOwnProperty.call(tt, dt)) {
                      if (jt.includes(dt)) continue;
                      bt[dt] = tt[dt]
                    } return bt
                }(tt, jt);
                if (Object.getOwnPropertySymbols) {
                  var Kt = Object.getOwnPropertySymbols(tt);
                  for (dt = 0; Kt.length > dt; dt++) jt.includes(bt = Kt[dt]) || {}.propertyIsEnumerable.call(tt, bt) && (qt[bt] = tt[bt])
                }
                return qt
              }(tt, Wt))),
              {
                type: qt
              } = bt[0];
            this.mutationCb({
              id: jt,
              type: qt,
              commands: dt
            }), this.pendingCanvasMutations.delete(tt)
          }
        },
        Hd = class {
          constructor(tt) {
            var jt;
            Kj(this, "trackedLinkElements", new WeakSet), Kj(this, "pendingDeferredSheets", new Set), Kj(this, "mutationCb", void 0), Kj(this, "adoptedStyleSheetCb", void 0), Kj(this, "maskAllElementAttributes", void 0), Kj(this, "maskAttributeFn", void 0), Kj(this, "styleMirror", new vb), this.mutationCb = tt.mutationCb, this.adoptedStyleSheetCb = tt.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (jt = tt.maskAllElementAttributes) && void 0 !== jt && jt, this.maskAttributeFn = tt.maskAttributeFn
          }
          attachLinkElement(tt, jt) {
            "_cssText" in jt.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: jt.id,
                attributes: jt.attributes
              }]
            }), this.trackLinkElement(tt)
          }
          beginDeferredLinkInlining(tt, jt) {
            if (-1 === jt || !tt.isConnected) return null;
            let bt = null,
              dt = null;
            try {
              dt = tt.sheet, dt && (bt = function(tt) {
                const jt = [];
                let bt = !1,
                  dt = null;
                const qt = new Map;

                function Kt(tt) {
                  const qt = jt.pop();
                  if ("group" === qt.kind) {
                    if (null === tt) {
                      for (; jt.length > 0 && "group" === jt[jt.length - 1].kind;) jt.pop();
                      return void Kt(null)
                    }
                    const bt = jt[jt.length - 1];
                    return bt.parts.push(tt), void(bt.index += 1)
                  }
                  if (!qt.importRule) return bt = !0, void(dt = tt);
                  Wt(jt[jt.length - 1], qt.importRule, tt)
                }

                function Wt(tt, jt, bt) {
                  try {
                    let qt;
                    try {
                      qt = bt || Cj(jt)
                    } catch (tt) {
                      qt = jt.cssText
                    }
                    try {
                      var dt;
                      qt && (null === (dt = jt.styleSheet) || void 0 === dt ? void 0 : dt.href) && (qt = Hj(qt, jt.styleSheet.href))
                    } catch (tt) {}
                    qt && tt.parts.push(qt), tt.index += 1
                  } catch (tt) {
                    Kt(null)
                  }
                }

                function Dt(tt) {
                  const bt = tt.rules[tt.index];
                  if ("sheet" === tt.kind && Tj(bt)) {
                    const dt = qt.get(bt);
                    return null === dt ? (tt.parts.push(bt.cssText), void(tt.index += 1)) : dt ? void jt.push({
                      kind: "sheet",
                      sheet: dt.sheet,
                      rules: dt.rules,
                      sheetHref: dt.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: bt
                    }) : void Wt(tt, bt, null)
                  }
                  if (function(tt, bt) {
                      try {
                        const dt = function(tt) {
                          const jt = tt;
                          if (!jt.cssRules || 0 === jt.cssRules.length) return null;
                          if (jt.media && "string" == typeof jt.media.mediaText) return `@media ${jt.media.mediaText} {`;
                          if (nj(tt)) {
                            if ("number" == typeof jt.type && 1 !== jt.type) return null;
                            const bt = jt.style ? jt.style.cssText : "";
                            return `${tt.selectorText} {${bt?" "+bt:""}`
                          }
                          if ("containerName" in jt) return "string" != typeof jt.containerQuery || jt.containerName && !oj.test(jt.containerName) ? null : `@container ${jt.containerName?`${jt.containerName} `:""}${jt.containerQuery} {`;
                          if ("string" == typeof jt.conditionText) {
                            let dt = "";
                            try {
                              var bt;
                              dt = (null === (bt = tt.constructor) || void 0 === bt ? void 0 : bt.name) || ""
                            } catch (tt) {
                              return null
                            }
                            return "" === dt || "Object" === dt || "CSSSupportsRule" === dt ? `@supports ${jt.conditionText} {` : null
                          }
                          return "string" == typeof jt.name ? "keyText" in jt.cssRules[0] ? oj.test(jt.name) ? `@keyframes ${jt.name} {` : null : "" === jt.name ? "@layer {" : rj.test(jt.name) ? `@layer ${jt.name} {` : null : null
                        }(tt);
                        if (null === dt) return !1;
                        const qt = bt.sheetHref;
                        return jt.push({
                          kind: "group",
                          rules: Array.from(tt.cssRules),
                          sheetHref: qt,
                          index: 0,
                          parts: [],
                          prelude: qt ? Hj(dt, qt) : dt,
                          fixColons: "sheet" === bt.kind && nj(tt) && tt.selectorText.includes(":")
                        }), !0
                      } catch (tt) {
                        return !1
                      }
                    }(bt, tt)) return;
                  let dt = bt.cssText;
                  "sheet" === tt.kind && nj(bt) && bt.selectorText.includes(":") && (dt = Ij(dt)), tt.parts.push(tt.sheetHref ? Hj(dt, tt.sheetHref) : dt), tt.index += 1
                }
                return function(tt) {
                  try {
                    const bt = tt.rules || tt.cssRules;
                    if (!bt) return !1;
                    ft(bt);
                    let dt = tt.href;
                    !dt && tt.ownerNode && (dt = tt.ownerNode.baseURI);
                    const Kt = Array.from(bt);
                    return jt.push({
                        kind: "sheet",
                        sheet: tt,
                        rules: Kt,
                        sheetHref: dt,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(tt, jt) {
                        const bt = [{
                          sheet: jt,
                          rules: tt,
                          index: 0
                        }];
                        for (; bt.length > 0;) {
                          const jt = bt[bt.length - 1];
                          if (jt.index >= jt.rules.length) {
                            bt.pop();
                            continue
                          }
                          const dt = jt.rules[jt.index];
                          if (jt.index += 1, !Tj(dt) || qt.has(dt)) continue;
                          let Kt = null;
                          try {
                            Kt = dt.styleSheet
                          } catch (tt) {
                            qt.set(dt, null);
                            continue
                          }
                          if (Kt && !bt.some((tt => tt.sheet === Kt))) try {
                            const tt = Kt.rules || Kt.cssRules;
                            if (!tt) continue;
                            ft(tt);
                            let jt = Kt.href;
                            !jt && Kt.ownerNode && (jt = Kt.ownerNode.baseURI);
                            const Wt = Array.from(tt);
                            qt.set(dt, {
                              sheet: Kt,
                              rules: Wt,
                              sheetHref: jt
                            }), bt.push({
                              sheet: Kt,
                              rules: Wt,
                              index: 0
                            })
                          } catch (tt) {}
                        }
                      }(Kt, tt), !0
                  } catch (tt) {
                    return !1
                  }
                }(tt) || (bt = !0), {
                  advance(tt) {
                    if (bt) return !0;
                    const qt = Mt();
                    let Wt = tt > 0 ? tt : 1;
                    try {
                      for (; !bt && Wt > 0;) {
                        const bt = jt[jt.length - 1];
                        if (bt.index >= bt.rules.length) {
                          let jt = null;
                          try {
                            if ("group" === bt.kind) {
                              const tt = bt.prelude + bt.parts.join("") + "}";
                              jt = bt.fixColons ? Ij(tt) : tt
                            } else jt = Qj(bt.parts.join(""))
                          } catch (tt) {}
                          Kt(jt)
                        } else {
                          Wt -= 1;
                          try {
                            Dt(bt)
                          } catch (tt) {
                            Kt(null)
                          }
                        }
                      }
                    } catch (tt) {
                      bt = !0, dt = null
                    } finally {
                      At(Mt() - qt)
                    }
                    return bt
                  },
                  text: () => bt ? dt : null,
                  remainingRules() {
                    if (bt) return 0;
                    let tt = 0;
                    for (const bt of jt) tt += bt.rules.length - bt.index;
                    return tt
                  }
                }
              }(dt))
            } catch (tt) {}
            if (!bt || !dt) return bj(), null;
            const qt = bt;
            let Kt = !1;
            const Wt = {
              sheet: dt,
              invalidate() {
                Kt = !0
              }
            };
            this.pendingDeferredSheets.add(Wt);
            let Dt = !1;
            return {
              advance: bt => {
                if (Dt) return !0;
                const Qt = Mt(),
                  Ct = mt();
                let Jt = !0;
                try {
                  if (Kt) return Dt = !0, bj(), !0;
                  if (!qt.advance(bt)) return Jt = !1, !1;
                  Dt = !0;
                  const Wt = qt.text();
                  if (!tt.isConnected) return !0;
                  let Qt = null;
                  try {
                    Qt = tt.sheet
                  } catch (tt) {}
                  return Qt !== dt ? (bj(), !0) : Wt ? (this.emitCssTextMutation(tt, jt, Wt), !0) : (bj(), !0)
                } finally {
                  Jt && this.pendingDeferredSheets.delete(Wt), et(Vt = Mt() - Qt, null != (pt = Ct) ? pt : Ht) || (Ft.totalMs += Vt, Vt > Ft.slowestSliceMs && (Ft.slowestSliceMs = Vt))
                }
                var Vt, pt
              },
              remainingRules: () => qt.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Wt)
              }
            }
          }
          onCssomSheetMutation(tt) {
            if (tt && 0 !== this.pendingDeferredSheets.size)
              for (const jt of this.pendingDeferredSheets) jt.sheet === tt && (this.pendingDeferredSheets.delete(jt), jt.invalidate())
          }
          inlineDeferredLinkElement(tt, jt) {
            var bt;
            null === (bt = this.beginDeferredLinkInlining(tt, jt)) || void 0 === bt || bt.advance(1 / 0)
          }
          emitCssTextMutation(tt, jt, bt) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: jt,
                attributes: {
                  _cssText: Bj({
                    element: tt,
                    name: "_cssText",
                    value: bt,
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
          adoptStyleSheets(tt, jt) {
            if (0 === tt.length) return;
            const bt = {
                id: jt,
                styleIds: []
              },
              dt = [];
            for (const qt of tt) {
              let tt;
              if (this.styleMirror.has(qt)) tt = this.styleMirror.getId(qt);
              else {
                const jt = this.styleMirror.add(qt);
                tt = jt;
                const bt = Mt();
                try {
                  wt((() => {
                    try {
                      const tt = qt.rules || qt.cssRules;
                      tt && ft(tt)
                    } catch (tt) {}
                    dt.push({
                      styleId: jt,
                      rules: Array.from(qt.rules || CSSRule, ((tt, jt) => ({
                        rule: pj(tt, qt.href),
                        index: jt
                      })))
                    })
                  }))
                } finally {
                  At(Mt() - bt)
                }
              }
              bt.styleIds.push(tt)
            }
            dt.length > 0 && (bt.styles = dt), this.adoptedStyleSheetCb(bt)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), wj.forEach((tt => tt.abort())), wj.clear()
          }
          trackStylesheetInLinkElement(tt) {}
        },
        cd = class {
          constructor() {
            Kj(this, "nodeMap", new WeakMap), Kj(this, "active", !1)
          }
          inOtherBuffer(tt, jt) {
            const bt = this.nodeMap.get(tt);
            return bt && Array.from(bt).some((tt => tt !== jt))
          }
          add(tt, jt) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(tt, (this.nodeMap.get(tt) || new Set).add(jt))
          }
          destroy() {}
        },
        sd = !1;
      try {
        if (2 !== Array.from([1], (tt => 2 * tt))[0]) {
          var md;
          const tt = document.createElement("iframe");
          document.body.appendChild(tt), Array.from = (null === (md = tt.contentWindow) || void 0 === md ? void 0 : md.Array.from) || Array.from, document.body.removeChild(tt)
        }
      } catch (tt) {
        console.debug("Unable to override Array.from", tt)
      }
      var ed = new ij,
        Ud = new Set([Qt.Mutation, Qt.MediaInteraction, Qt.StyleSheetRule, Qt.CanvasMutation, Qt.Font, Qt.Log, Qt.StyleDeclaration, Qt.AdoptedStyleSheet]);

      function Gd(tt) {
        const jt = window;
        if ("function" == typeof jt.requestIdleCallback) {
          const bt = jt.requestIdleCallback(tt, {
            timeout: 2e3
          });
          return {
            cancel() {
              var tt;
              return null === (tt = jt.cancelIdleCallback) || void 0 === tt ? void 0 : tt.call(jt, bt)
            }
          }
        }
        const bt = setTimeout(tt, 250);
        return {
          cancel: () => clearTimeout(bt)
        }
      }

      function xd() {
        let tt, jt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          bt = !1,
          qt = !1;
        const {
          emit: Kt,
          checkoutEveryNms: Wt,
          checkoutEveryNth: Ct,
          blockClass: Jt = "rr-block",
          blockSelector: Vt = null,
          ignoreClass: pt = "rr-ignore",
          ignoreSelector: It = null,
          maskTextClass: Tt = "rr-mask",
          maskTextSelector: nt = null,
          inlineStylesheet: ot = !0,
          inlineStylesheetBudgetRules: rt,
          maskAllInputs: it,
          maskInputOptions: Rt,
          slimDOMOptions: zt,
          maskInputFn: lt,
          maskTextFn: Bt,
          maskAllElementAttributes: Yt = !1,
          maskAttributeFn: Nt,
          hooks: vt,
          packFn: Ot,
          sampling: Mt = {},
          dataURLOptions: Ht = {},
          canvasResolutionScale: ct,
          canvasMasking: mt,
          mousemoveWait: et,
          recordDOM: Ut = !0,
          recordCanvas: Gt = !1,
          recordCrossOriginIframes: xt = !1,
          recordAfter: ht = ("DOMContentLoaded" === jt.recordAfter ? jt.recordAfter : "load"),
          userTriggeredOnInput: Zt = !1,
          collectFonts: Pt = !1,
          inlineImages: ut = !1,
          plugins: gt,
          keepIframeSrcFn: Xt = () => !1,
          ignoreCSSAttributes: Et = new Set([]),
          attributeFilter: Ft,
          errorHandler: kt
        } = jt;
        ! function(tt) {
          Hb = tt
        }(kt);
        const ft = dt({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Ht),
          wt = !xt || window.parent === window;
        let At = !1;
        if (!wt) try {
          window.parent.document && (At = !1)
        } catch (jt) {
          At = !0
        }
        if (wt && !Kt) throw new Error("emit function is required");
        if (!wt && !At) return () => {};
        void 0 !== et && void 0 === Mt.mousemove && (Mt.mousemove = et), ed.reset();
        const tj = !0 === it ? {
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
          } : void 0 !== Rt ? Rt : {
            password: !0
          },
          bj = qb(void 0 !== zt && zt);
        let qj;
        ! function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in tt && !tt.NodeList.prototype.forEach && (tt.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in tt && !tt.DOMTokenList.prototype.forEach && (tt.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Kj = 0;
        const Wj = new Map;
        let Dj, aj;
        const Qj = tt => {
          for (const jt of gt || []) jt.eventProcessor && (tt = jt.eventProcessor(tt));
          return Ot && !At && (tt = Ot(tt)), tt
        };
        vd = (tt, jt) => {
          var bt;
          const dt = tt;
          if (dt.timestamp = Ib(), !(null === (bt = hb[0]) || void 0 === bt ? void 0 : bt.isFrozen()) || dt.type === Dt.FullSnapshot || dt.type === Dt.IncrementalSnapshot && Ud.has(dt.data.source) || hb.forEach((tt => tt.unfreeze())), wt) null == Kt || Kt(Qj(dt), jt);
          else if (At) {
            const tt = {
              type: "rrweb",
              event: Qj(dt),
              origin: window.location.origin,
              isCheckout: jt
            };
            window.parent.postMessage(tt, "*")
          }
          if (dt.type === Dt.FullSnapshot) qj = dt, Kj = 0;
          else if (dt.type === Dt.IncrementalSnapshot) {
            if (dt.data.source === Qt.Mutation && dt.data.isAttachIframe) return;
            Kj++, (Ct && Kj >= Ct || Wt && dt.timestamp - qj.timestamp > Wt) && Od(!0)
          }
        };
        const Cj = tt => {
            if (tt.removes && tt.removes.length > 0) {
              const jt = tt.adds.length > 0 ? new Set(tt.adds.map((tt => tt.node.id))) : null,
                bt = new Set;
              if (tt.adds.length > 0)
                for (const dt of tt.adds) {
                  const tt = ed.Nqt(dt.node.id);
                  tt && "IFRAME" === tt.nodeName && bt.add(tt)
                }
              tt.removes.forEach((tt => {
                let {
                  id: dt
                } = tt;
                if (jt && jt.has(dt)) return;
                const qt = Ij.getIframeElementById(dt);
                qt && bt.has(qt) ? Ij.forgetIframeId(dt) : (null == Dj || Dj(dt), Ij.removeIframeById(dt))
              })), null == aj || aj(), Ij.cleanupDetachedIframes()
            }
            vd({
              type: Dt.IncrementalSnapshot,
              data: dt({
                source: Qt.Mutation
              }, tt)
            })
          },
          Jj = tt => vd({
            type: Dt.IncrementalSnapshot,
            data: dt({
              source: Qt.Scroll
            }, tt)
          }),
          Vj = tt => vd({
            type: Dt.IncrementalSnapshot,
            data: dt({
              source: Qt.CanvasMutation
            }, tt)
          }),
          pj = new Hd({
            mutationCb: Cj,
            adoptedStyleSheetCb: tt => vd({
              type: Dt.IncrementalSnapshot,
              data: dt({
                source: Qt.AdoptedStyleSheet
              }, tt)
            }),
            maskAllElementAttributes: Yt,
            maskAttributeFn: Nt
          }),
          Ij = new jd({
            mirror: ed,
            mutationCb: Cj,
            stylesheetManager: pj,
            recordCrossOriginIframes: xt,
            wrappedEmit: vd
          });
        for (const dt of gt || []) dt.getMirror && dt.getMirror({
          nodeMirror: ed,
          crossOriginIframeMirror: Ij.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Ij.crossOriginIframeStyleMirror
        });
        const Tj = new cd,
          nj = null == mt ? void 0 : mt.configured;
        Sd = new Md({
          recordCanvas: Gt,
          mutationCb: Vj,
          win: window,
          blockClass: Jt,
          blockSelector: Vt,
          mirror: ed,
          sampling: Mt.canvas,
          dataURLOptions: ft,
          resolutionScale: ct,
          canvasMasking: mt
        });
        const oj = new bd({
          mutationCb: Cj,
          scrollCb: Jj,
          bypassOptions: {
            blockClass: Jt,
            blockSelector: Vt,
            maskTextClass: Tt,
            maskTextSelector: nt,
            inlineStylesheet: ot,
            maskInputOptions: tj,
            dataURLOptions: ft,
            maskTextFn: Bt,
            maskInputFn: lt,
            maskAllElementAttributes: Yt,
            maskAttributeFn: Nt,
            recordCanvas: Gt,
            canvasMaskingConfigured: nj,
            inlineImages: ut,
            sampling: Mt,
            slimDOMOptions: bj,
            iframeManager: Ij,
            stylesheetManager: pj,
            canvasManager: Sd,
            keepIframeSrcFn: Xt,
            processedNodeManager: Tj,
            attributeFilter: Ft
          },
          mirror: ed
        });
        Od = function() {
          let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Ut) {
            yt(rt);
            try {
              if (vd({
                  type: Dt.Meta,
                  data: {
                    href: window.location.href,
                    width: ob(),
                    height: nb()
                  }
                }, jt), bt) return;
              null == tt || tt.cancel(), tt = void 0, pj.reset(), oj.init(), hb.forEach((tt => tt.lock()));
              let dt = null,
                qt = [];
              try {
                dt = function(tt, jt) {
                  const {
                    mirror: bt = new ij,
                    blockClass: dt = "rr-block",
                    blockSelector: qt = null,
                    maskTextClass: Kt = "rr-mask",
                    maskTextSelector: Wt = null,
                    inlineStylesheet: Dt = !0,
                    inlineImages: Qt = !1,
                    recordCanvas: Ct = !1,
                    canvasMaskingConfigured: Jt,
                    maskAllInputs: Vt = !1,
                    maskTextFn: pt,
                    maskInputFn: It,
                    maskAllElementAttributes: Tt = !1,
                    maskAttributeFn: nt,
                    slimDOM: ot = !1,
                    dataURLOptions: rt,
                    preserveWhiteSpace: it,
                    onSerialize: Rt,
                    onIframeLoad: zt,
                    iframeLoadTimeout: lt,
                    onIframeListenerRegistered: Bt,
                    onStylesheetLoad: Yt,
                    stylesheetLoadTimeout: Nt,
                    keepIframeSrcFn: vt = () => !1,
                    maxDepth: Ot,
                    inlineStylesheetBudgetRules: St
                  } = jt || {}, Mt = !0 === Vt ? {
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
                  } : !1 === Vt ? {
                    password: !0
                  } : Vt, Ht = qb(ot);
                  yt(St);
                  try {
                    return db(tt, {
                      doc: tt,
                      mirror: bt,
                      blockClass: dt,
                      blockSelector: qt,
                      maskTextClass: Kt,
                      maskTextSelector: Wt,
                      skipChild: !1,
                      inlineStylesheet: Dt,
                      maskInputOptions: Mt,
                      maskTextFn: pt,
                      maskInputFn: It,
                      maskAllElementAttributes: Tt,
                      maskAttributeFn: nt,
                      slimDOMOptions: Ht,
                      dataURLOptions: rt,
                      inlineImages: Qt,
                      recordCanvas: Ct,
                      canvasMaskingConfigured: Jt,
                      preserveWhiteSpace: it,
                      onSerialize: Rt,
                      onIframeLoad: zt,
                      iframeLoadTimeout: lt,
                      onIframeListenerRegistered: Bt,
                      onStylesheetLoad: Yt,
                      stylesheetLoadTimeout: Nt,
                      keepIframeSrcFn: vt,
                      newlyAddedElement: !1,
                      maxDepth: Ot
                    })
                  } finally {
                    Lt()
                  }
                }(document, {
                  mirror: ed,
                  blockClass: Jt,
                  blockSelector: Vt,
                  maskTextClass: Tt,
                  maskTextSelector: nt,
                  inlineStylesheet: ot,
                  maskAllInputs: tj,
                  inlineStylesheetBudgetRules: rt,
                  maskTextFn: Bt,
                  maskInputFn: lt,
                  maskAllElementAttributes: Yt,
                  maskAttributeFn: Nt,
                  slimDOM: bj,
                  dataURLOptions: ft,
                  recordCanvas: Gt,
                  canvasMaskingConfigured: nj,
                  inlineImages: ut,
                  onSerialize(tt) {
                    Bb(tt, ed) && Ij.addIframe(tt), Yb(tt, ed) && pj.trackLinkElement(tt), Nb(tt) && oj.addShadowRoot(St.shadowRoot(tt), document)
                  },
                  onIframeLoad(tt, jt) {
                    Ij.attachIframe(tt, jt), oj.observeAttachShadow(tt)
                  },
                  onIframeListenerRegistered(tt, jt) {
                    Ij.registerLoadListenerDisposer(tt, jt)
                  },
                  onStylesheetLoad(tt, jt) {
                    pj.attachLinkElement(tt, jt)
                  },
                  keepIframeSrcFn: Xt
                })
              } finally {
                qt = jj()
              }
              if (bt) return;
              if (!dt) return console.warn("Failed to snapshot the document");
              if (vd({
                  type: Dt.FullSnapshot,
                  data: {
                    node: dt,
                    initialOffset: Tb(window)
                  }
                }, jt), bt) return;
              if (hb.forEach((tt => tt.unlock())), Sd.onFullSnapshot(), qt.length) {
                const jt = function(tt, jt, bt) {
                  let dt = !1,
                    qt = null,
                    Kt = 0,
                    Wt = null;
                  const Dt = () => null !== Wt || tt.length > Kt,
                    Qt = () => {
                      const bt = tt[Kt];
                      tt[Kt] = null, Kt += 1, bt && ab((() => {
                        Wt = jt.beginDeferredLinkInlining(bt, ed.getId(bt))
                      }))
                    },
                    Ct = () => {
                      if (!Wt) return;
                      const tt = Wt;
                      let jt = !0;
                      ab((() => {
                        jt = tt.advance(200)
                      })), jt && (Wt = null)
                    },
                    Jt = tt => {
                      if (qt = null, dt) return;
                      let jt = 0;
                      do {
                        try {
                          Wt || Qt(), Ct()
                        } catch (tt) {
                          null == Wt || Wt.discard(), Wt = null, dj(1)
                        }
                        jt += 1
                      } while (!dt && Dt() && (tt ? !tt.didTimeout && tt.timeRemaining() > 5 : 10 > jt));
                      dt || (Dt() ? qt = Gd(Jt) : bt())
                    };
                  return qt = Gd(Jt), {
                    cancel() {
                      dt = !0, null == Wt || Wt.discard(), Wt = null, null == qt || qt.cancel(), qt = null
                    },
                    flush() {
                      if (dt) return;
                      dt = !0, null == qt || qt.cancel(), qt = null;
                      let jt = 0,
                        Jt = 0;
                      for (; Dt() && 50 > jt;) {
                        Wt || Qt();
                        const bt = Wt;
                        if (bt)
                          if (Math.floor(bt.remainingRules() / 200) + 1 > 50 - jt) bt.discard(), Wt = null, Jt += 1;
                          else {
                            try {
                              Ct()
                            } catch (tt) {
                              null == Wt || Wt.discard(), Wt = null, Jt += 1
                            }
                            jt += 1
                          }
                      }
                      if (Dt() || Jt > 0) {
                        let jt = Jt + (null !== Wt ? 1 : 0);
                        for (let bt = Kt; tt.length > bt; bt++) null !== tt[bt] && (jt += 1);
                        dj(jt), null == Wt || Wt.discard(), Wt = null
                      }
                      bt()
                    }
                  }
                }(qt, pj, (() => {
                  tt === jt && (tt = void 0)
                }));
                tt = jt
              }
              xt && Ij.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && pj.adoptStyleSheets(document.adoptedStyleSheets, ed.getId(document))
            } finally {
              Lt()
            }
          }
        };
        try {
          const jt = [];
          jt.push(Wb("pagehide", (() => {
            try {
              null == tt || tt.flush()
            } catch (jt) {}
            tt = void 0
          }), window));
          for (const tt of ["visibilitychange", "freeze", "resume"]) jt.push(Wb(tt, st, document));
          Dj = tt => {
            const bt = Wj.get(tt);
            bt && (bt.forEach((tt => {
              ab(tt);
              const bt = jt.indexOf(tt); - 1 !== bt && jt.splice(bt, 1)
            })), Wj.delete(tt))
          }, aj = () => {
            for (const [jt] of Wj) {
              const bt = ed.Nqt(jt);
              if (bt) try {
                bt.contentDocument && bt.contentDocument.defaultView || null == Dj || Dj(jt)
              } catch (tt) {
                null == Dj || Dj(jt)
              } else null == Dj || Dj(jt)
            }
          };
          const Kt = tt => {
            var jt;
            return xb(fb)({
              mutationCb: Cj,
              mousemoveCb: (tt, jt) => vd({
                type: Dt.IncrementalSnapshot,
                data: {
                  source: jt,
                  positions: tt
                }
              }),
              mouseInteractionCb: tt => vd({
                type: Dt.IncrementalSnapshot,
                data: dt({
                  source: Qt.MouseInteraction
                }, tt)
              }),
              scrollCb: Jj,
              viewportResizeCb: tt => vd({
                type: Dt.IncrementalSnapshot,
                data: dt({
                  source: Qt.ViewportResize
                }, tt)
              }),
              inputCb: tt => vd({
                type: Dt.IncrementalSnapshot,
                data: dt({
                  source: Qt.Input
                }, tt)
              }),
              mediaInteractionCb: tt => vd({
                type: Dt.IncrementalSnapshot,
                data: dt({
                  source: Qt.MediaInteraction
                }, tt)
              }),
              styleSheetRuleCb: tt => vd({
                type: Dt.IncrementalSnapshot,
                data: dt({
                  source: Qt.StyleSheetRule
                }, tt)
              }),
              styleDeclarationCb: tt => vd({
                type: Dt.IncrementalSnapshot,
                data: dt({
                  source: Qt.StyleDeclaration
                }, tt)
              }),
              canvasMutationCb: Vj,
              fontCb: tt => vd({
                type: Dt.IncrementalSnapshot,
                data: dt({
                  source: Qt.Font
                }, tt)
              }),
              selectionCb(tt) {
                vd({
                  type: Dt.IncrementalSnapshot,
                  data: dt({
                    source: Qt.Selection
                  }, tt)
                })
              },
              customElementCb(tt) {
                vd({
                  type: Dt.IncrementalSnapshot,
                  data: dt({
                    source: Qt.CustomElement
                  }, tt)
                })
              },
              blockClass: Jt,
              ignoreClass: pt,
              ignoreSelector: It,
              maskTextClass: Tt,
              maskTextSelector: nt,
              maskInputOptions: tj,
              inlineStylesheet: ot,
              sampling: Mt,
              recordDOM: Ut,
              recordCanvas: Gt,
              canvasMaskingConfigured: nj,
              inlineImages: ut,
              userTriggeredOnInput: Zt,
              collectFonts: Pt,
              doc: tt,
              maskInputFn: lt,
              maskTextFn: Bt,
              maskAllElementAttributes: Yt,
              maskAttributeFn: Nt,
              keepIframeSrcFn: Xt,
              blockSelector: Vt,
              slimDOMOptions: bj,
              dataURLOptions: ft,
              mirror: ed,
              iframeManager: Ij,
              stylesheetManager: pj,
              shadowDomManager: oj,
              processedNodeManager: Tj,
              canvasManager: Sd,
              ignoreCSSAttributes: Et,
              attributeFilter: Ft,
              plugins: (null == gt || null === (jt = gt.filter((tt => tt.observer))) || void 0 === jt ? void 0 : jt.map((tt => ({
                name: tt.name,
                observer: tt.observer,
                options: tt.options,
                callback: jt => vd({
                  type: Dt.Plugin,
                  data: {
                    plugin: tt.name,
                    payload: jt
                  }
                })
              })))) || []
            }, vt)
          };
          Ij.addLoadListener((tt => {
            try {
              const bt = ed.getId(tt),
                dt = Kt(tt.contentDocument);
              if ("function" == typeof dt && (jt.push(dt), -1 !== bt)) {
                let tt = Wj.get(bt);
                tt || (tt = new Set, Wj.set(bt, tt)), tt.add(dt)
              }
            } catch (jt) {
              console.warn(jt)
            }
          })), Ij.addPageHideListener((tt => {
            const jt = ed.getId(tt);
            null == Dj || Dj(jt), gb(tt)
          }));
          let Wt = -1;
          const Ct = tt => vd({
              type: Dt.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: tt
              }
            }),
            rt = () => {
              var tt, jt, bt, dt;
              const qt = document,
                Kt = null !== (tt = null !== (jt = null !== (bt = null !== (dt = qt.fullscreenElement) && void 0 !== dt ? dt : qt.webkitFullscreenElement) && void 0 !== bt ? bt : qt.mozFullScreenElement) && void 0 !== jt ? jt : qt.msFullscreenElement) && void 0 !== tt ? tt : null,
                Dt = Kt ? ed.getId(Kt) : -1;
              Dt !== Wt && (-1 !== Wt && Ct({
                id: Wt,
                enter: !1
              }), Wt = Dt, -1 !== Dt && Ct({
                id: Dt,
                enter: !0
              }))
            },
            it = () => {
              if (bt || qt) return;
              if (qt = !0, Od(), bt) return;
              const tt = Kt(document);
              bt ? "function" == typeof tt && Qb([tt]) : ("function" == typeof tt && jt.push(tt), jt.push(Wb("fullscreenchange", rt)), jt.push(Wb("webkitfullscreenchange", rt)), jt.push(Wb("mozfullscreenchange", rt)), jt.push(Wb("MSFullscreenChange", rt)), sd = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? it() : (jt.push(Wb("DOMContentLoaded", (() => {
            vd({
              type: Dt.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === ht && setTimeout(it, 0)
          }))), jt.push(Wb("load", (() => {
            vd({
              type: Dt.Load,
              data: {}
            }), "load" === ht && it()
          }), window))), () => {
            bt = !0;
            try {
              null == tt || tt.flush()
            } catch (jt) {}
            tt = void 0, Qb(jt), Tj.destroy(), Ij.removeLoadListener(), Ij.destroy(), Wj.clear(), oj.reset(), ed.reset(), sd = !1, Hb = void 0
          }
        } catch (jt) {
          console.warn(jt)
        }
      }
      xd.addCustomEvent = (tt, jt) => {
        if (!sd) throw new Error("please add custom event after start recording");
        vd({
          type: Dt.Custom,
          data: {
            tag: tt,
            payload: jt
          }
        })
      }, xd.freezePage = () => {
        hb.forEach((tt => tt.freeze()))
      }, xd.takeFullSnapshot = tt => {
        if (!sd) throw new Error("please take full snapshot after start recording");
        Od(tt)
      }, xd.isRecording = () => sd, xd.mirror = ed, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var hd = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${hd.source}`, "i"), new RegExp(hd.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Zd = Object.create(null);

      function Pd(tt) {
        return Pd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        }, Pd(tt)
      }

      function ud(tt, jt, bt) {
        return (jt = function(tt) {
          var jt = function(tt) {
            if ("object" != Pd(tt) || !tt) return tt;
            var jt = tt[Symbol.toPrimitive];
            if (void 0 !== jt) {
              var bt = jt.call(tt, "string");
              if ("object" != Pd(bt)) return bt;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(tt)
          }(tt);
          return "symbol" == Pd(jt) ? jt : jt + ""
        }(jt)) in tt ? Object.defineProperty(tt, jt, {
          value: bt,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : tt[jt] = bt, tt
      }
      Zd.Node = Object.create(null), Zd.ShadowRoot = Object.create(null), Zd.MutationObserver = Object.create(null), Zd.Element = Object.create(null);
      var gd = class {
          constructor(tt) {
            ud(this, "fileName", void 0), ud(this, "functionName", void 0), ud(this, "lineNumber", void 0), ud(this, "columnNumber", void 0), this.fileName = tt.fileName || "", this.functionName = tt.functionName || "", this.lineNumber = tt.lineNumber, this.columnNumber = tt.columnNumber
          }
          toString() {
            const tt = this.lineNumber || "",
              jt = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${tt}:${jt})` : `${this.fileName}:${tt}:${jt}`
          }
        },
        Xd = /(^|@)\S+:\d+/,
        Ed = /^\s*at .*(\S+:\d+|\(native\))/m,
        Fd = /^(eval@)?(\[native code])?$/,
        yd = {
          parse(tt) {
            return tt ? void 0 !== tt.stacktrace || void 0 !== tt["opera#sourceloc"] ? this.parseOpera(tt) : tt.stack && tt.stack.match(Ed) ? this.parseV8OrIE(tt) : tt.stack ? this.parseFFOrSafari(tt) : [] : []
          },
          extractLocation(tt) {
            if (-1 === tt.indexOf(":")) return [tt];
            const jt = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(tt.replace(/[()]/g, ""));
            if (!jt) throw new Error(`Cannot parse given url: ${tt}`);
            return [jt[1], jt[2] || void 0, jt[3] || void 0]
          },
          parseV8OrIE(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !!tt.match(Ed)
            }), this).map((function(tt) {
              tt.indexOf("(eval ") > -1 && (tt = tt.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let jt = tt.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const bt = jt.match(/ (\((.+):(\d+):(\d+)\)$)/);
              jt = bt ? jt.replace(bt[0], "") : jt;
              const dt = jt.split(/\s+/).slice(1),
                qt = this.extractLocation(bt ? bt[1] : dt.pop());
              return new gd({
                functionName: dt.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(qt[0]) > -1 ? void 0 : qt[0],
                lineNumber: qt[1],
                columnNumber: qt[2]
              })
            }), this)
          },
          parseFFOrSafari(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !tt.match(Fd)
            }), this).map((function(tt) {
              if (tt.indexOf(" > eval") > -1 && (tt = tt.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === tt.indexOf("@") && -1 === tt.indexOf(":")) return new gd({
                functionName: tt
              });
              {
                const jt = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  bt = tt.match(jt),
                  dt = bt && bt[1] ? bt[1] : void 0,
                  qt = this.extractLocation(tt.replace(jt, ""));
                return new gd({
                  functionName: dt,
                  fileName: qt[0],
                  lineNumber: qt[1],
                  columnNumber: qt[2]
                })
              }
            }), this)
          },
          parseOpera(tt) {
            return !tt.stacktrace || tt.message.indexOf("\n") > -1 && tt.message.split("\n").length > tt.stacktrace.split("\n").length ? this.parseOpera9(tt) : tt.stack ? this.parseOpera11(tt) : this.parseOpera10(tt)
          },
          parseOpera9(tt) {
            const jt = /Line (\d+).*script (?:in )?(\S+)/i,
              bt = tt.message.split("\n"),
              dt = [];
            for (let qt = 2, Kt = bt.length; Kt > qt; qt += 2) {
              const tt = jt.exec(bt[qt]);
              tt && dt.push(new gd({
                fileName: tt[2],
                lineNumber: parseFloat(tt[1])
              }))
            }
            return dt
          },
          parseOpera10(tt) {
            const jt = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              bt = tt.stacktrace.split("\n"),
              dt = [];
            for (let qt = 0, Kt = bt.length; Kt > qt; qt += 2) {
              const tt = jt.exec(bt[qt]);
              tt && dt.push(new gd({
                functionName: tt[3] || void 0,
                fileName: tt[2],
                lineNumber: parseFloat(tt[1])
              }))
            }
            return dt
          },
          parseOpera11(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !!tt.match(Xd) && !tt.match(/^Error created at/)
            }), this).map((function(tt) {
              const jt = tt.split("@"),
                bt = this.extractLocation(jt.pop());
              return new gd({
                functionName: (jt.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: bt[0],
                lineNumber: bt[1],
                columnNumber: bt[2]
              })
            }), this)
          }
        };

      function Ld(tt) {
        if (!tt || !tt.outerHTML) return "";
        let jt = "";
        for (; tt.parentElement;) {
          let bt = tt.localName;
          if (!bt) break;
          bt = bt.toLowerCase();
          const dt = tt.parentElement,
            qt = [];
          if (dt.children && dt.children.length > 0)
            for (let tt = 0; dt.children.length > tt; tt++) {
              const jt = dt.children[tt];
              jt.localName && jt.localName.toLowerCase && jt.localName.toLowerCase() === bt && qt.push(jt)
            }
          qt.length > 1 && (bt += `:eq(${qt.indexOf(tt)})`), jt = bt + (jt ? ">" + jt : ""), tt = dt
        }
        return jt
      }

      function kd(tt) {
        return Array.isArray(tt)
      }

      function fd(tt) {
        return "object" == typeof tt && null !== tt && !kd(tt)
      }

      function wd(tt, jt) {
        if (0 === jt) return !0;
        const bt = Object.keys(tt);
        for (const dt of bt)
          if (fd(tt[dt]) && wd(tt[dt], jt - 1)) return !0;
        return !1
      }

      function Ad(tt, jt) {
        const bt = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(bt, jt);
        const dt = [],
          qt = [];
        return JSON.stringify(tt, (function(tt, jt) {
          if (dt.length > 0) {
            const bt = dt.indexOf(this);
            ~bt ? dt.splice(bt + 1) : dt.push(this), ~bt ? qt.splice(bt, 1 / 0, tt) : qt.push(tt), ~dt.indexOf(jt) && (jt = dt[0] === jt ? "[Circular ~]" : "[Circular ~." + qt.slice(0, dt.indexOf(jt)).join(".") + "]")
          } else dt.push(jt);
          if (null === jt) return jt;
          if (void 0 === jt) return "undefined";
          if (fd(Kt = jt) && Object.keys(Kt).length > bt.numOfKeysLimit || "function" == typeof Kt || fd(Kt) && wd(Kt, bt.depthOfLimit)) return function(tt) {
            let jt = tt.toString();
            return bt.stringLengthLimit && jt.length > bt.stringLengthLimit && (jt = `${jt.slice(0,bt.stringLengthLimit)}...`), jt
          }(jt);
          var Kt;
          if ("bigint" == typeof jt) return jt.toString() + "n";
          if (jt instanceof Event) {
            const tt = {};
            for (const bt in jt) {
              const dt = jt[bt];
              tt[bt] = kd(dt) ? Ld(dt.length ? dt[0] : null) : dt
            }
            return tt
          }
          return jt instanceof Node ? jt instanceof HTMLElement ? jt ? jt.outerHTML : "" : jt.nodeName : jt instanceof Error ? jt.stack ? jt.stack + "\nEnd of stack for Error object" : jt.name + ": " + jt.message : jt
        }))
      }
      var tq = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function jq(tt, jt, bt) {
        const dt = bt ? Object.assign({}, tq, bt) : tq,
          qt = dt.logger;
        if (!qt) return () => {};
        let Kt;
        Kt = "string" == typeof qt ? jt[qt] : qt;
        let Wt = 0,
          Dt = !1,
          Qt = !0;
        const Ct = [];
        if (dt.level.includes("error")) {
          const bt = jt => {
            const bt = jt.message;
            tt({
              level: "error",
              trace: yd.parse(jt.error).map((tt => tt.toString())),
              payload: [Ad(bt, dt.stringifyOptions)]
            })
          };
          jt.addEventListener("error", bt), Ct.push((() => {
            jt.removeEventListener("error", bt)
          }));
          const qt = jt => {
            let bt, qt;
            jt.reason instanceof Error ? (bt = jt.reason, qt = [Ad(`Uncaught (in promise) ${bt.name}: ${bt.message}`, dt.stringifyOptions)]) : (bt = new Error, qt = [Ad("Uncaught (in promise)", dt.stringifyOptions), Ad(jt.reason, dt.stringifyOptions)]), tt({
              level: "error",
              trace: yd.parse(bt).map((tt => tt.toString())),
              payload: qt
            })
          };
          jt.addEventListener("unhandledrejection", qt), Ct.push((() => {
            jt.removeEventListener("unhandledrejection", qt)
          }))
        }
        for (const Vt of dt.level) Ct.push(Jt(Kt, Vt));
        return () => {
          Qt = !1, Ct.forEach((tt => tt()))
        };

        function Jt(jt, bt) {
          return jt[bt] ? function(qt, Kt) {
            try {
              if (!(Kt in qt)) return () => {};
              const Ct = qt[Kt],
                Jt = {
                  next: Ct
                },
                Vt = (qt => function() {
                  for (var Kt = arguments.length, Ct = new Array(Kt), Jt = 0; Jt < Kt; Jt++) Ct[Jt] = arguments[Jt];
                  if (qt.apply(jt, Ct), Qt && !("assert" === bt && Ct[0] || Dt)) {
                    Dt = !0;
                    try {
                      const jt = yd.parse(new Error).map((tt => tt.toString())).splice(1),
                        qt = ("assert" === bt ? Ct.slice(1) : Ct).map((tt => Ad(tt, dt.stringifyOptions)));
                      Wt++, dt.lengthThreshold > Wt ? tt({
                        level: bt,
                        trace: jt,
                        payload: qt
                      }) : Wt === dt.lengthThreshold && tt({
                        level: "warn",
                        trace: [],
                        payload: [Ad("The number of log records reached the threshold.")]
                      })
                    } catch (tt) {
                      qt.apply(jt, ["rrweb logger error:", tt, ...Ct])
                    } finally {
                      Dt = !1
                    }
                  }
                })((function() {
                  for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
                  return Jt.next.apply(this, jt)
                }));
              return "function" == typeof Vt && (Vt.prototype = Vt.prototype || {}, Object.defineProperties(Vt, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Ct
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Jt
                }
              })), qt[Kt] = Vt, () => {
                if (qt[Kt] === Vt) return void(qt[Kt] = Jt.next);
                const tt = tt => {
                  var jt;
                  return "function" == typeof tt ? null !== (jt = tt.__rrweb_layer__) && void 0 !== jt ? jt : tt.__posthog_layer__ : void 0
                };
                let jt = qt[Kt],
                  bt = tt(jt);
                for (; bt;) {
                  if (bt.next === Vt) return void(bt.next = Jt.next);
                  jt = bt.next, bt = tt(jt)
                }
              }
            } catch (tt) {
              return () => {}
            }
          }(jt, bt) : () => {}
        }
      }
      const bq = "u" > typeof window ? window : void 0,
        dq = "u" > typeof globalThis ? globalThis : bq,
        qq = null == dq ? void 0 : dq.document,
        Kq = null == dq ? void 0 : dq.location;
      null != dq && dq.XMLHttpRequest && new dq.XMLHttpRequest;
      const Wq = "undefined" != typeof globalThis ? globalThis : bq;
      Wq && "undefined" == typeof self && (Wq.self = Wq), Wq && "undefined" == typeof File && (Wq.File = function() {});
      const Dq = null != bq ? bq : {},
        aq = Object.prototype,
        Qq = aq.hasOwnProperty,
        Cq = aq.toString,
        Jq = Array.isArray || function(tt) {
          return "[object Array]" === Cq.call(tt)
        },
        Vq = tt => "function" == typeof tt,
        pq = tt => tt === Object(tt) && !Jq(tt),
        Iq = tt => void 0 === tt,
        Tq = tt => "[object String]" == Cq.call(tt),
        nq = tt => null === tt,
        oq = tt => Iq(tt) || nq(tt),
        rq = tt => "[object Number]" == Cq.call(tt) && tt == tt,
        iq = tt => "[object Boolean]" === Cq.call(tt),
        Rq = tt => tt instanceof FormData;

      function zq(tt, jt, bt, dt, qt) {
        return jt > bt && (dt.warn("min cannot be greater than max."), jt = bt), rq(tt) ? tt > bt ? (dt.warn(" cannot be  greater than max: " + bt + ". Using max value instead."), bt) : jt > tt ? (dt.warn(" cannot be less than min: " + jt + ". Using min value instead."), jt) : tt : (dt.warn(" must be a number. using max or fallback. max: " + bt + ", fallback: " + qt), zq(null != qt ? qt : bt, jt, bt, dt))
      }
      var lq = class {
        constructor(tt) {
          this.C = {}, this.I = tt.I, this.R = zq(tt.bucketSize, 0, 100, tt.A), this.$ = zq(tt.refillRate, 0, this.R, tt.A), this.O = zq(tt.refillInterval, 0, 864e5, tt.A)
        }
        F(tt, jt) {
          const bt = Math.floor((jt - tt.lastAccess) / this.O);
          bt > 0 && (tt.tokens = Math.min(tt.tokens + bt * this.$, this.R), tt.lastAccess = tt.lastAccess + bt * this.O)
        }
        consumeRateLimit(tt) {
          var jt;
          const bt = Date.now(),
            dt = String(tt);
          let qt = this.C[dt];
          return qt ? this.F(qt, bt) : (qt = {
            tokens: this.R,
            lastAccess: bt
          }, this.C[dt] = qt), 0 === qt.tokens || (qt.tokens--, 0 === qt.tokens && (null === (jt = this.I) || void 0 === jt || jt.call(this, tt)), 0 === qt.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Bq(tt) {
        return tt ? tt.split("#")[0] : tt
      }
      const Yq = "NativeGzipValidationError";
      let Nq;
      const vq = tt => {
          throw function(tt, jt) {
            const bt = new Error(jt);
            try {
              Object.defineProperty(bt, "name", {
                value: tt,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (tt) {}
            return bt
          }(Yq, `Native gzip produced invalid output: ${tt}`)
        },
        Oq = (Sq = Kt((function*(tt, jt) {
          18 > tt.size && vq("too-short");
          const bt = new Uint8Array(yield tt.slice(0, 10).arrayBuffer());
          var dt;
          (2 > (dt = bt).length || 31 !== dt[0] || 139 !== dt[1] || 8 !== bt[2]) && vq("invalid-header");
          const qt = new DataView(yield tt.slice(tt.size - 8).arrayBuffer());
          qt.getUint32(0, !0) !== (tt => {
            const jt = (() => {
              if (Nq) return Nq;
              Nq = [];
              for (let tt = 0; 256 > tt; tt++) {
                let jt = tt;
                for (let tt = 0; 8 > tt; tt++) jt = 1 & jt ? 3988292384 ^ jt >>> 1 : jt >>> 1;
                Nq[tt] = jt >>> 0
              }
              return Nq
            })();
            let bt = 4294967295;
            for (let dt = 0; tt.length > dt; dt++) bt = jt[255 & (bt ^ tt[dt])] ^ bt >>> 8;
            return (4294967295 ^ bt) >>> 0
          })(jt) && vq("invalid-crc");
          const Kt = jt.length >>> 0;
          qt.getUint32(4, !0) !== Kt && vq("invalid-size")
        })), function(tt, jt) {
          return Sq.apply(this, arguments)
        });
      var Sq;

      function Mq() {
        return Mq = Kt((function*(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            bt = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const jt = (new TextEncoder).encode(tt),
              bt = new globalThis.CompressionStream("gzip"),
              qt = bt.writable.getWriter(),
              Wt = qt.write(jt).then((() => qt.close())).catch((dt = Kt((function*(tt) {
                try {
                  yield qt.abort(tt)
                } catch (tt) {}
                throw tt
              })), function(tt) {
                return dt.apply(this, arguments)
              })),
              Dt = new Response(bt.readable).blob(),
              [Qt] = yield Promise.all([Dt, Wt]);
            return yield Oq(Qt, jt), Qt
          } catch (tt) {
            if (null == bt ? void 0 : bt.rethrow) throw tt;
            return jt && console.error("Failed to gzip compress data", tt), null
          }
          var dt
        })), Mq.apply(this, arguments)
      }
      const Hq = "0.9.4",
        cq = {
          DEBUG: !1,
          LIB_VERSION: Hq,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Hq
        },
        sq = function(tt) {
          let {
            debugEnabled: jt
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const bt = {
            N(bt) {
              let dt;
              try {
                dt = typeof window > "u" ? void 0 : window
              } catch (tt) {
                return
              }
              for (var qt = arguments.length, Kt = new Array(qt > 1 ? qt - 1 : 0), Wt = 1; Wt < qt; Wt++) Kt[Wt - 1] = arguments[Wt];
              dt && (cq.DEBUG || dt.POSTHOG_DEBUG || jt) && !Iq(dt.console) && dt.console && ("__rrweb_original__" in dt.console[bt] ? dt.console[bt].__rrweb_original__ : dt.console[bt])(tt, ...Kt)
            },
            debug() {
              for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
              bt.N("debug", ...jt)
            },
            info() {
              for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
              bt.N("log", ...jt)
            },
            warn() {
              for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
              bt.N("warn", ...jt)
            },
            error() {
              for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
              bt.N("error", ...jt)
            },
            critical() {
              for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
              console.error(tt, ...bt)
            },
            uninitializedWarning(tt) {
              bt.error(`You must initialize PostHog before calling ${tt}`)
            },
            createLogger: (jt, bt) => sq(`${tt} ${jt}`, bt)
          };
          return bt
        },
        mq = sq("[PostHog.js]"),
        eq = mq.createLogger;

      function Uq(tt, jt) {
        if (!oq(tt))
          if (Jq(tt)) tt.forEach(jt);
          else if (Rq(tt)) tt.forEach(((tt, bt) => jt(tt, bt)));
        else
          for (const bt in tt) Qq.call(tt, bt) && jt(tt[bt], bt)
      }

      function Gq(tt, jt, bt, dt) {
        const {
          capture: qt = !1,
          passive: Kt = !0
        } = null != dt ? dt : {};
        null == tt || tt.addEventListener(jt, bt, {
          capture: qt,
          passive: Kt
        })
      }
      const xq = ["localhost", "127.0.0.1"],
        hq = tt => {
          const jt = null == qq ? void 0 : qq.createElement("a");
          return Iq(jt) ? null : (jt.href = tt, jt)
        },
        Zq = () => {},
        Pq = tt => {
          var jt;
          if (Vq(tt)) return null !== (jt = tt.__posthog_layer__) && void 0 !== jt ? jt : tt.__rrweb_layer__
        };

      function uq(tt, jt, bt) {
        try {
          if (!(jt in tt)) return Zq;
          const dt = {
              next: tt[jt]
            },
            qt = bt((function() {
              for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
              return dt.next.apply(this, jt)
            }));
          return Vq(qt) && (qt.prototype = qt.prototype || {}, Object.defineProperties(qt, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: dt
            }
          })), tt[jt] = qt, () => {
            if (tt[jt] === qt) return void(tt[jt] = dt.next);
            let bt = tt[jt],
              Kt = Pq(bt);
            for (; Kt;) {
              if (Kt.next === qt) return void(Kt.next = dt.next);
              bt = Kt.next, Kt = Pq(bt)
            }
          }
        } catch (tt) {
          return Zq
        }
      }

      function gq(tt, jt) {
        var bt;
        const dt = function(tt) {
            try {
              return "string" == typeof tt ? new URL(tt).hostname : "url" in tt ? new URL(tt.url).hostname : tt.hostname
            } catch (tt) {
              return null
            }
          }(tt),
          qt = {
            hostname: dt,
            isHostDenied: !1
          };
        if (!(null === (bt = jt.payloadHostDenyList) || void 0 === bt ? void 0 : bt.length) || !(null == dt ? void 0 : dt.trim().length)) return qt;
        for (const Kt of jt.payloadHostDenyList)
          if (dt.endsWith(Kt)) return {
            hostname: dt,
            isHostDenied: !0
          };
        return qt
      }

      function Xq(tt) {
        var jt;
        const bt = null == bq || null === (jt = bq.location) || void 0 === jt ? void 0 : jt.href;
        return Iq(bt) ? void 0 : function(tt, jt) {
          var bt;
          const dt = null == tt || null === (bt = tt.config) || void 0 === bt ? void 0 : bt.get_current_url;
          if (!Vq(dt)) return jt;
          try {
            const tt = dt(jt);
            return Tq(tt) && tt ? tt : jt
          } catch (tt) {
            return mq.error("Error in get_current_url, falling back to window.location.href", tt), jt
          }
        }(tt, bt)
      }
      const Eq = "$stored_person_properties",
        Fq = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        yq = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Lq = [16, 15, 14, 13],
        kq = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        fq = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        wq = /[0-9A-Za-z_]/;

      function Aq(tt) {
        let jt = 0,
          bt = !1;
        for (let dt = tt.length - 1; dt >= 0; dt--) {
          let qt = tt.charCodeAt(dt) - 48;
          bt && (qt *= 2, qt > 9 && (qt -= 9)), jt += qt, bt = !bt
        }
        return jt % 10 == 0
      }
      const tK = 1e6;

      function jK(tt) {
        var jt;
        return Math.min(tK, null !== (jt = tt.payloadSizeLimitBytes) && void 0 !== jt ? jt : tK)
      }
      const bK = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: tt => tt,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: tK,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        dK = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        qK = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        KK = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        WK = tt => {
          oq(tt) || Uq(Object.keys(tt), (jt => {
            (tt => {
              const jt = tt.toLowerCase();
              return dK.includes(jt) || KK.some((tt => jt.includes(tt)))
            })(jt) && (tt[jt] = "redacted")
          }))
        },
        DK = ["/s/", "/e/", "/i/"];

      function aK(tt, jt, bt, dt) {
        if (oq(tt)) return tt;
        let qt = (null == jt ? void 0 : jt["content-length"]) || function(tt) {
          return new Blob([tt]).size
        }(tt);
        return Tq(qt) && (qt = parseInt(qt)), qt > bt ? `[SessionRecording] ${dt} body too large to record (${qt} bytes)` : tt
      }

      function QK(tt, jt) {
        if (oq(tt)) return tt;
        let bt = tt;
        return function(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (oq(tt)) return !1;
          if (Tq(tt)) {
            if (tt = tt.trim(), jt ? Fq.test((tt || "").replace(/[- ]/g, "")) : function(tt) {
                let jt;
                for (yq.lastIndex = 0; jt = yq.exec(tt);) {
                  const tt = jt[2];
                  if (!tt) continue;
                  const bt = tt.replace(/[- ]/g, "");
                  for (let jt = 0; bt.length > jt; jt++)
                    for (const tt of Lq) {
                      const dt = jt + tt;
                      if (bt.length >= dt) {
                        const tt = bt.slice(jt, dt);
                        if (Fq.test(tt) && Aq(tt)) return !0
                      }
                    }
                }
                return !1
              }(tt)) return !1;
            if (jt ? kq.test(tt) : function(tt) {
                let jt;
                for (fq.lastIndex = 0; jt = fq.exec(tt);) {
                  const tt = jt[1],
                    bt = jt[3];
                  if (!(tt && bt && wq.test(tt) && wq.test(bt))) return !0
                }
                return !1
              }(tt)) return !1
          }
          return !0
        }(bt, !1) || (bt = "[SessionRecording] " + jt + " body redacted"), Uq(qK, (tt => {
          (null == bt ? void 0 : bt.length) && -1 !== (null == bt ? void 0 : bt.indexOf(tt)) && (bt = "[SessionRecording] " + jt + " body redacted as might contain: " + tt)
        })), bt
      }
      const CK = new WeakSet,
        JK = eq("[Recorder]"),
        VK = tt => "navigation" === tt.entryType,
        pK = tt => "resource" === tt.entryType,
        IK = () => {};

      function TK(tt, jt) {
        var bt;
        return VK(jt) && "complete" === (null === (bt = tt.document) || void 0 === bt ? void 0 : bt.readyState) && jt.loadEventEnd > 0
      }

      function nK(tt, jt) {
        return jt.recordInitialRequests ? tt.performance.getEntries().filter((bt => TK(tt, bt) || pK(bt) && jt.initiatorTypes.includes(bt.initiatorType))) : jt.performanceEntryTypeToObserve.includes("navigation") ? function(tt) {
          var jt;
          return "complete" !== (null === (jt = tt.document) || void 0 === jt ? void 0 : jt.readyState) ? [] : tt.performance.getEntriesByType("navigation").filter((jt => TK(tt, jt)))
        }(tt) : []
      }

      function oK(tt, jt) {
        return !!jt && (iq(jt) || jt[tt])
      }

      function rK(tt) {
        if ("undefined" == typeof Request) return !1;
        if (tt instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(tt)
        } catch (tt) {
          return !1
        }
      }
      const iK = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function RK(tt) {
        let {
          type: jt,
          recordBody: bt,
          headers: dt,
          url: qt
        } = tt;

        function Kt(tt) {
          const jt = Object.keys(dt).find((tt => "content-type" === tt.toLowerCase())),
            bt = jt && dt[jt];
          return tt.some((tt => null == bt ? void 0 : bt.toLowerCase().includes(tt)))
        }
        if (!bt) return !1;
        if (function tt(jt) {
            try {
              return "string" == typeof jt ? jt.startsWith("blob:") : jt instanceof URL ? "blob:" === jt.protocol : !!rK(jt) && tt(jt.url)
            } catch (tt) {
              return !1
            }
          }(qt)) return !1;
        if (Kt(iK)) return !1;
        if (iq(bt)) return !0;
        if (Jq(bt)) return Kt(bt);
        const Wt = bt[jt];
        return iq(Wt) ? Wt : Kt(Wt)
      }

      function zK(tt, jt, bt, dt, qt) {
        return lK.apply(this, arguments)
      }

      function lK() {
        return lK = Kt((function*(tt, jt, bt, dt, qt) {
          let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Kt > 10) return JK.warn("Failed to get performance entry for request", {
            url: bt,
            initiatorType: jt
          }), null;
          const Wt = function(tt, jt) {
            for (let bt = tt.length - 1; bt >= 0; bt -= 1)
              if (jt(tt[bt])) return tt[bt]
          }(tt.performance.getEntriesByName(bt), (tt => pK(tt) && tt.initiatorType === jt && (Iq(dt) || tt.startTime >= dt) && (Iq(qt) || qt >= tt.startTime)));
          return Wt || (yield new Promise((tt => setTimeout(tt, 50 * Kt))), zK(tt, jt, bt, dt, qt, Kt + 1))
        })), lK.apply(this, arguments)
      }

      function BK(tt) {
        let {
          body: jt,
          options: bt,
          url: dt
        } = tt;
        if (oq(jt)) return null;
        const {
          hostname: qt,
          isHostDenied: Kt
        } = gq(dt, bt);
        if (Kt) return qt + " is in deny list";
        if (Tq(jt)) return jt;
        if ((tt => "u" > typeof Document && tt instanceof Document)(jt)) return jt.textContent;
        if (Rq(jt)) return function(tt) {
          let jt, bt, dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const qt = [];
          return Uq(tt, (function(tt, dt) {
            Iq(tt) || Iq(dt) || "undefined" === dt || (jt = encodeURIComponent((tt => tt instanceof File)(tt) ? tt.name : tt.toString()), bt = encodeURIComponent(dt), qt[qt.length] = bt + "=" + jt)
          })), qt.join(dt)
        }(jt);
        if (pq(jt)) try {
          return JSON.stringify(jt)
        } catch (jt) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(jt)
      }

      function YK(tt, jt) {
        let {
          entry: bt,
          method: qt,
          status: Kt,
          networkRequest: Wt,
          isInitial: Dt,
          start: Qt,
          end: Ct,
          url: Jt,
          initiatorType: Vt
        } = jt;
        Qt = bt ? bt.startTime : Qt, Ct = bt ? bt.responseEnd : Ct;
        const pt = Math.floor(Date.now() - tt.performance.now()),
          It = Math.floor(pt + (Qt || 0)),
          Tt = [dt(dt({}, bt ? JSON.parse(JSON.stringify(bt.toJSON())) : {
            name: Jt
          }), {}, {
            startTime: Iq(Qt) ? void 0 : Math.round(Qt),
            endTime: Iq(Ct) ? void 0 : Math.round(Ct),
            timeOrigin: pt,
            timestamp: It,
            method: qt,
            initiatorType: Vt || (bt ? bt.initiatorType : void 0),
            status: Kt,
            requestHeaders: Wt.requestHeaders,
            requestBody: Wt.requestBody,
            responseHeaders: Wt.responseHeaders,
            responseBody: Wt.responseBody,
            isInitial: Dt
          })];
        if ((tt => !nq(tt) && ("navigation" === tt.entryType || "resource" === tt.entryType))(bt))
          for (const dt of bt.serverTiming || []) Tt.push({
            timeOrigin: pt,
            timestamp: It,
            startTime: Math.round(bt.startTime),
            name: dt.name,
            duration: dt.duration,
            entryType: "serverTiming"
          });
        return Tt
      }
      const NK = ["video/", "audio/"];

      function vK(tt) {
        return pq(tt) && Vq(tt.getReader) && Vq(tt.tee)
      }
      const OK = "[SessionReplay] Timeout while trying to read body",
        SK = "[SessionReplay] Failed to read body";

      function MK(tt) {
        return `${SK}: ${tt}`
      }

      function HK(tt) {
        return `[SessionReplay] Body too large to record (> ${tt} bytes)`
      }

      function cK(tt, jt) {
        if (!jt.streamNetworkBody) return function(tt) {
          return new Promise((jt => {
            const bt = setTimeout((() => jt(OK)), 500);
            try {
              tt.clone().text().then((tt => jt(tt)), (tt => jt(MK(tt)))).finally((() => clearTimeout(bt)))
            } catch (tt) {
              clearTimeout(bt), jt(SK)
            }
          }))
        }(tt);
        const bt = jK(jt);
        return function(tt, jt) {
          try {
            var bt, dt;
            const qt = null === (bt = tt.headers) || void 0 === bt || null === (dt = bt.get) || void 0 === dt ? void 0 : dt.call(bt, "content-length");
            if (!qt) return !1;
            const Kt = parseInt(qt, 10);
            return Number.isFinite(Kt) && Kt > jt
          } catch (tt) {
            return !1
          }
        }(tt, bt) ? Promise.resolve(HK(bt)) : function(tt, jt) {
          return new Promise((bt => {
            let dt, qt = !1;

            function Kt() {
              try {
                null == dt || dt.cancel().catch((() => {}))
              } catch (tt) {}
            }

            function Wt(tt) {
              qt || (qt = !0, clearTimeout(Dt), Kt(), bt(tt))
            }
            const Dt = setTimeout((() => Wt(OK)), 500);
            let Qt;
            try {
              Qt = tt.clone()
            } catch (tt) {
              return void Wt(SK)
            }
            const Ct = Qt.body;
            if (!vK(Ct) || "undefined" == typeof TextDecoder) {
              try {
                Qt.text().then((tt => Wt(tt)), (tt => Wt(MK(tt))))
              } catch (tt) {
                Wt(SK)
              }
              return
            }
            try {
              dt = Ct.getReader()
            } catch (tt) {
              return void Wt(SK)
            }
            const Jt = [];
            let Vt = 0;
            ! function tt() {
              dt.read().then((bt => {
                let {
                  done: dt,
                  value: Dt
                } = bt;
                if (qt) Kt();
                else if (dt) Wt((new TextDecoder).decode(function(tt, jt) {
                  const bt = new Uint8Array(jt);
                  let dt = 0;
                  for (const qt of tt) bt.set(qt, dt), dt += qt.byteLength;
                  return bt
                }(Jt, Vt)));
                else {
                  if (Dt) {
                    if (Vt + Dt.byteLength > jt) return void Wt(HK(jt));
                    Vt += Dt.byteLength, Jt.push(Dt)
                  }
                  tt()
                }
              }), (tt => Wt(MK(tt))))
            }()
          }))
        }(tt, bt)
      }

      function sK(tt) {
        return mK.apply(this, arguments)
      }

      function mK() {
        return (mK = Kt((function*(tt) {
          let {
            r: jt,
            options: bt,
            url: dt
          } = tt;
          const {
            hostname: qt,
            isHostDenied: Kt
          } = gq(dt, bt);
          return Kt ? Promise.resolve(qt + " is in deny list") : cK(jt, bt)
        }))).apply(this, arguments)
      }

      function eK(tt) {
        return UK.apply(this, arguments)
      }

      function UK() {
        return (UK = Kt((function*(tt) {
          let {
            r: jt,
            options: bt,
            url: dt
          } = tt;
          const qt = function(tt) {
            let {
              r: jt,
              options: bt,
              url: dt
            } = tt;
            var qt;
            if ("chunked" === jt.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Kt = null === (qt = jt.headers.get("Content-Type")) || void 0 === qt ? void 0 : qt.toLowerCase(),
              Wt = NK.some((tt => null == Kt ? void 0 : Kt.startsWith(tt)));
            if (Kt && Wt) return `Content-Type ${Kt} is not supported`;
            const {
              hostname: Dt,
              isHostDenied: Qt
            } = gq(dt, bt);
            return Qt ? Dt + " is in deny list" : null
          }({
            r: jt,
            options: bt,
            url: dt
          });
          return nq(qt) ? cK(jt, bt) : Promise.resolve(qt)
        }))).apply(this, arguments)
      }
      let GK = null;

      function xK(tt, jt, bt) {
        if (!("performance" in jt)) return () => {};
        if (GK) return JK.warn("Network observer already initialised, doing nothing"), () => {};
        const qt = bt ? Object.assign({}, bK, bt) : bK;
        let Wt = !0,
          Dt = !1;
        const Qt = jt => {
            if (!Wt) return;
            const bt = [];
            let Kt = !1;
            jt.requests.forEach((tt => {
              const jt = "serverTiming" === tt.entryType;
              if (jt && Kt) return;
              let dt;
              try {
                dt = qt.maskRequestFn(tt)
              } catch (tt) {
                return Dt || (Dt = !0, JK.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(jt || (Kt = !0))
              }
              jt || (Kt = !dt || (tt => !!tt && CK.has(tt))(dt)), dt && bt.push(dt)
            })), bt.length > 0 && tt(dt(dt({}, jt), {}, {
              requests: bt
            }))
          },
          Ct = function(tt, jt, bt) {
            try {
              tt({
                requests: nK(jt, bt).flatMap((tt => YK(jt, {
                  entry: tt,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (tt) {
              JK.error("Failed to capture initial performance entries for network capture", tt)
            }
            const dt = jt.PerformanceObserver,
              qt = null == dt ? void 0 : dt.supportedEntryTypes;
            if (!dt || !Jq(qt)) return;
            const Kt = qt.filter((tt => bt.performanceEntryTypeToObserve.includes(tt)));
            if (!Kt.length) return;
            const Wt = new dt((dt => {
              tt({
                requests: dt.getEntries().filter((tt => VK(tt) || pK(tt) && bt.initiatorTypes.includes(tt.initiatorType) && (tt => !bt.recordBody && !bt.recordHeaders || "xmlhttprequest" !== tt.initiatorType && "fetch" !== tt.initiatorType)(tt))).flatMap((tt => YK(jt, {
                  entry: tt,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Wt.observe({
              entryTypes: Kt
            }), () => {
              Wt.disconnect()
            }
          }(Qt, jt, qt),
          Jt = qt.recordHeaders || qt.recordBody;
        if (!Ct && !Jt) return Wt = !1, IK;
        let Vt = () => {},
          pt = () => {};
        return Jt && (Vt = function(tt, jt, bt) {
          if (!bt.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const dt = oK("request", bt.recordHeaders),
            qt = oK("response", bt.recordHeaders),
            Kt = uq(jt.XMLHttpRequest.prototype, "open", (Kt => function(Wt, Dt) {
              let Qt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Ct = arguments.length > 3 ? arguments[3] : void 0,
                Jt = arguments.length > 4 ? arguments[4] : void 0;
              const Vt = this;
              try {
                const Kt = new Request(Dt),
                  Qt = {};
                let Ct, Jt;
                const pt = {},
                  It = Vt.setRequestHeader.bind(Vt);
                Vt.setRequestHeader = (tt, jt) => (pt[tt] = jt, It(tt, jt)), dt && (Qt.requestHeaders = pt);
                const Tt = Vt.send.bind(Vt);
                Vt.send = tt => (RK({
                  type: "request",
                  headers: pt,
                  url: Dt,
                  recordBody: bt.recordBody
                }) && (Qt.requestBody = BK({
                  body: tt,
                  options: bt,
                  url: Dt
                })), Ct = jt.performance.now(), Tt(tt));
                const nt = () => {
                    Vt.removeEventListener("readystatechange", ot), Vt.removeEventListener("error", nt), Vt.removeEventListener("abort", nt), Vt.removeEventListener("timeout", nt)
                  },
                  ot = () => {
                    if (Vt.readyState !== Vt.DONE) return;
                    nt(), Jt = jt.performance.now();
                    const dt = {};
                    Vt.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((tt => {
                      const jt = tt.split(": "),
                        bt = jt.shift(),
                        qt = jt.join(": ");
                      bt && (dt[bt] = qt)
                    })), qt && (Qt.responseHeaders = dt), RK({
                      type: "response",
                      headers: dt,
                      url: Dt,
                      recordBody: bt.recordBody
                    }) && (Qt.responseBody = BK({
                      body: Vt.response,
                      options: bt,
                      url: Dt
                    })), zK(jt, "xmlhttprequest", Kt.url, Ct, Jt).then((bt => {
                      tt({
                        requests: YK(jt, {
                          entry: bt,
                          method: Wt,
                          status: null == Vt ? void 0 : Vt.status,
                          networkRequest: Qt,
                          start: Ct,
                          end: Jt,
                          url: Dt.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Vt.addEventListener("readystatechange", ot), Vt.addEventListener("error", nt), Vt.addEventListener("abort", nt), Vt.addEventListener("timeout", nt)
              } catch (tt) {
                JK.error("Failed to instrument XHR for network capture", tt)
              }
              Kt.call(Vt, Wt, Dt.toString(), Qt, Ct, Jt)
            }));
          return () => {
            Kt()
          }
        }(Qt, jt, qt), pt = !0 === qt.captureFetchSynchronously ? function(tt, jt, bt) {
          if (!bt.initiatorTypes.includes("fetch")) return () => {};
          const dt = oK("request", bt.recordHeaders),
            qt = oK("response", bt.recordHeaders),
            Wt = uq(jt, "fetch", (Wt => function(Dt, Qt) {
              let Ct;
              try {
                Ct = new Request(Dt, Qt)
              } catch (tt) {
                JK.error("Failed to instrument fetch for network capture", tt);
                try {
                  return Promise.resolve(Wt(Dt, Qt))
                } catch (tt) {
                  return new Promise(((bt, dt) => dt(tt)))
                }
              }
              const Jt = {};
              let Vt, pt;
              const It = Kt((function*() {
                  try {
                    const tt = {};
                    Ct.headers.forEach(((jt, bt) => {
                      tt[bt] = jt
                    })), dt && (Jt.requestHeaders = tt), !vK(null == Qt ? void 0 : Qt.body) && RK({
                      type: "request",
                      headers: tt,
                      url: Dt,
                      recordBody: bt.recordBody
                    }) && (Jt.requestBody = yield sK({
                      r: Ct,
                      options: bt,
                      url: Dt
                    }))
                  } catch (tt) {
                    JK.error("Failed to record fetch request for network capture", tt)
                  }
                }))(),
                Tt = (nt = Kt((function*(tt) {
                  try {
                    const jt = {};
                    tt.headers.forEach(((tt, bt) => {
                      jt[bt] = tt
                    })), qt && (Jt.responseHeaders = jt), RK({
                      type: "response",
                      headers: jt,
                      url: Dt,
                      recordBody: bt.recordBody
                    }) && (Jt.responseBody = yield eK({
                      r: tt,
                      options: bt,
                      url: Dt
                    }))
                  } catch (tt) {
                    JK.error("Failed to record fetch response for network capture", tt)
                  }
                })), function(tt) {
                  return nt.apply(this, arguments)
                });
              var nt;
              try {
                Vt = jt.performance.now()
              } catch (tt) {}
              let ot;
              try {
                ot = rK(Dt) ? Wt(Ct) : Wt(Dt, Qt)
              } catch (tt) {
                ot = new Promise(((bt, dt) => dt(tt)))
              }
              const rt = Promise.resolve(ot).then((tt => {
                try {
                  pt = jt.performance.now()
                } catch (tt) {}
                return {
                  status: "fulfilled",
                  response: tt
                }
              }), (tt => ({
                status: "rejected",
                error: tt
              })));
              return Kt((function*() {
                let bt;
                try {
                  yield It;
                  const tt = yield rt;
                  if ("rejected" === tt.status) throw tt.error;
                  return bt = tt.response, yield Tt(bt), bt
                } finally {
                  (dt = bt, zK(jt, "fetch", Ct.url, Vt, pt).then((bt => {
                    tt({
                      requests: YK(jt, {
                        entry: bt,
                        method: Ct.method,
                        status: null == dt ? void 0 : dt.status,
                        networkRequest: Jt,
                        start: Vt,
                        end: pt,
                        url: Ct.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var dt
              }))()
            }));
          return () => {
            Wt()
          }
        }(Qt, jt, qt) : function(tt, jt, bt) {
          if (!bt.initiatorTypes.includes("fetch")) return () => {};
          const dt = oK("request", bt.recordHeaders),
            qt = oK("response", bt.recordHeaders),
            Wt = uq(jt, "fetch", (Wt => function() {
              var Dt = Kt((function*(Kt, Dt) {
                let Qt, Ct;
                try {
                  Qt = new Request(Kt, Dt)
                } catch (tt) {
                  return JK.error("Failed to instrument fetch for network capture", tt), Wt(Kt, Dt)
                }
                const Jt = {};
                let Vt, pt;
                try {
                  try {
                    const tt = {};
                    Qt.headers.forEach(((jt, bt) => {
                      tt[bt] = jt
                    })), dt && (Jt.requestHeaders = tt), !vK(null == Dt ? void 0 : Dt.body) && RK({
                      type: "request",
                      headers: tt,
                      url: Kt,
                      recordBody: bt.recordBody
                    }) && (Jt.requestBody = yield sK({
                      r: Qt,
                      options: bt,
                      url: Kt
                    }))
                  } catch (tt) {
                    JK.error("Failed to record fetch request for network capture", tt)
                  }
                  Vt = jt.performance.now(), Ct = rK(Kt) ? yield Wt(Qt): yield Wt(Kt, Dt), pt = jt.performance.now();
                  try {
                    const tt = {};
                    Ct.headers.forEach(((jt, bt) => {
                      tt[bt] = jt
                    })), qt && (Jt.responseHeaders = tt), RK({
                      type: "response",
                      headers: tt,
                      url: Kt,
                      recordBody: bt.recordBody
                    }) && (Jt.responseBody = yield eK({
                      r: Ct,
                      options: bt,
                      url: Kt
                    }))
                  } catch (tt) {
                    JK.error("Failed to record fetch response for network capture", tt)
                  }
                  return Ct
                } finally {
                  zK(jt, "fetch", Qt.url, Vt, pt).then((bt => {
                    tt({
                      requests: YK(jt, {
                        entry: bt,
                        method: Qt.method,
                        status: null == Ct ? void 0 : Ct.status,
                        networkRequest: Jt,
                        start: Vt,
                        end: pt,
                        url: Qt.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(tt, jt) {
                return Dt.apply(this, arguments)
              }
            }()));
          return () => {
            Wt()
          }
        }(Qt, jt, qt)), GK = () => {
          Wt = !1, null == Ct || Ct(), Vt(), pt(), GK = null
        }, GK
      }
      const hK = "$replay_override_sampling",
        ZK = "$replay_override_linked_flag",
        PK = "$replay_override_url_trigger",
        uK = "$replay_override_event_trigger",
        gK = "$session_is_sampled",
        XK = "$session_recording_url_trigger_activated_session",
        EK = "$session_recording_event_trigger_activated_session",
        FK = "$posthog_sr_group_event_trigger_",
        yK = "$posthog_sr_group_url_trigger_",
        LK = "$sess_rec_flush_size",
        kK = "$sdk_debug_replay_event_trigger_status",
        fK = "$sdk_debug_replay_linked_flag_trigger_status",
        wK = "$sdk_debug_replay_matched_recording_trigger_groups",
        AK = "$sdk_debug_replay_pending_trigger_conditions",
        tW = "$sdk_debug_replay_remote_trigger_matching_config",
        jW = "$sdk_debug_replay_trigger_groups_count",
        bW = "$sdk_debug_replay_url_trigger_status",
        dW = "$sdk_debug_rrweb_attached",
        qW = "$sdk_debug_rrweb_start_attempted",
        KW = "$session_recording_start_reason",
        WW = "disabled",
        DW = "sampled",
        aW = "active",
        QW = "buffering",
        CW = "paused",
        JW = "rrweb_error",
        VW = "trigger_activated",
        pW = "trigger_pending",
        IW = "trigger_disabled";

      function TW(tt, jt, bt, dt, qt, Kt) {
        return 0 === jt ? IW : (null == tt ? void 0 : tt.get_property(bt ? dt + bt : qt)) === Kt ? VW : pW
      }

      function nW(tt, jt, bt) {
        return jt.some((jt => {
          var dt;
          return "regex" === jt.matching && (null !== (dt = null == bt ? void 0 : bt.get(jt.url)) && void 0 !== dt ? dt : new RegExp(jt.url)).test(tt)
        }))
      }

      function oW(tt) {
        return tt.includes("trigger_activated") ? VW : tt.includes("trigger_pending") ? pW : IW
      }

      function rW(tt) {
        const jt = new Set(tt);
        switch (jt.delete(IW), jt.size) {
          case 0:
            return IW;
          case 1:
            return Array.from(jt)[0];
          default:
            return pW
        }
      }
      var iW = class {
          constructor(tt) {
            this.q = tt
          }
          triggerStatus(tt) {
            return oW(this.q.map((jt => jt.triggerStatus(tt))))
          }
          triggerStatusNoSideEffects(tt) {
            return oW(this.q.map((jt => jt.triggerStatusNoSideEffects(tt))))
          }
          stop() {
            this.q.forEach((tt => tt.stop()))
          }
        },
        RW = class {
          constructor(tt) {
            this.q = tt
          }
          triggerStatus(tt) {
            return rW(this.q.map((jt => jt.triggerStatus(tt))))
          }
          triggerStatusNoSideEffects(tt) {
            return rW(this.q.map((jt => jt.triggerStatusNoSideEffects(tt))))
          }
          stop() {
            this.q.forEach((tt => tt.stop()))
          }
        },
        zW = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return VW
          }
          stop() {}
        };
      const lW = tt => "sessionRecording" in tt;
      var BW = class {
          constructor(tt, jt) {
            this._instance = tt, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = jt
          }
          onConfig(tt) {
            var jt, bt;
            this.j = (lW(tt) ? pq(tt.sessionRecording) ? null === (jt = tt.sessionRecording) || void 0 === jt ? void 0 : jt.urlTriggers : [] : null == tt ? void 0 : tt.urlTriggers) || [], this.B = (lW(tt) ? pq(tt.sessionRecording) ? null === (bt = tt.sessionRecording) || void 0 === bt ? void 0 : bt.urlBlocklist : [] : null == tt ? void 0 : tt.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const tt of this.j)
              if ("regex" === tt.matching && !this.H.has(tt.url)) try {
                this.H.set(tt.url, new RegExp(tt.url))
              } catch (jt) {
                mq.error("Invalid URL trigger regex pattern:", tt.url, jt)
              }
            for (const tt of this.B)
              if ("regex" === tt.matching && !this.U.has(tt.url)) try {
                this.U.set(tt.url, new RegExp(tt.url))
              } catch (jt) {
                mq.error("Invalid URL blocklist regex pattern:", tt.url, jt)
              }
          }
          onRemoteConfig(tt) {
            this.onConfig(tt)
          }
          Z(tt) {
            return TW(this._instance, this.j.length, this.V, yK, XK, tt)
          }
          triggerStatus(tt) {
            const jt = this.triggerStatusNoSideEffects(tt);
            return this._instance.register_for_session({
              [bW]: jt
            }), jt
          }
          triggerStatusNoSideEffects(tt) {
            return this.Z(tt)
          }
          isCurrentUrlBlocked() {
            const tt = Xq(this._instance);
            if (!tt) return !1;
            try {
              return nW(tt, this.B, this.U)
            } catch (tt) {
              return !0
            }
          }
          checkUrlBlocklist(tt, jt) {
            const bt = Xq(this._instance);
            if (!bt) return;
            if (bt === this.W) return;
            this.W = bt;
            const dt = this.urlBlocked,
              qt = nW(bt, this.B, this.U);
            dt && qt || (qt && !dt ? tt() : !qt && dt && jt())
          }
          checkUrlTriggerConditions(tt, jt, bt, dt) {
            const qt = Xq(this._instance);
            if (!qt) return;
            if (qt === this.W) return;
            this.W = qt;
            const Kt = this.urlBlocked,
              Wt = nW(qt, this.B, this.U);
            Wt && !Kt ? tt() : !Wt && Kt && jt();
            const Dt = this.Z(dt) === VW,
              Qt = nW(qt, this.j, this.H);
            !Dt && Qt && bt("url", qt)
          }
          stop() {
            this.W = ""
          }
        },
        YW = class {
          constructor(tt) {
            this._instance = tt, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const tt = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [fK]: tt
            }), tt
          }
          triggerStatusNoSideEffects() {
            let tt = pW;
            return oq(this.linkedFlag) && (tt = IW), this.linkedFlagSeen && (tt = VW), tt
          }
          onConfig(tt, jt) {
            var bt;
            if (this.linkedFlag = (lW(tt) ? pq(tt.sessionRecording) ? null === (bt = tt.sessionRecording) || void 0 === bt ? void 0 : bt.linkedFlag : null : null == tt ? void 0 : tt.linkedFlag) || null, !oq(this.linkedFlag) && !this.linkedFlagSeen) {
              const tt = Tq(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                bt = Tq(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((dt, qt) => {
                let Kt = !1;
                if (pq(qt) && tt in qt) {
                  const jt = qt[tt];
                  Kt = iq(jt) ? !0 === jt : bt ? jt === bt : !!jt
                }
                const Wt = Kt && !this.linkedFlagSeen;
                this.linkedFlagSeen = Kt, Wt && jt(tt, bt)
              }))
            }
          }
          onRemoteConfig(tt, jt) {
            this.onConfig(tt, jt)
          }
          stop() {
            this.J()
          }
        },
        NW = class {
          constructor(tt, jt) {
            this._instance = tt, this.K = [], this.V = jt
          }
          onConfig(tt) {
            var jt;
            this.K = (lW(tt) ? pq(tt.sessionRecording) ? null === (jt = tt.sessionRecording) || void 0 === jt ? void 0 : jt.eventTriggers : [] : null == tt ? void 0 : tt.eventTriggers) || []
          }
          onRemoteConfig(tt) {
            this.onConfig(tt)
          }
          X(tt) {
            return TW(this._instance, this.K.length, this.V, FK, EK, tt)
          }
          triggerStatus(tt) {
            const jt = this.triggerStatusNoSideEffects(tt);
            return this._instance.register_for_session({
              [kK]: jt
            }), jt
          }
          triggerStatusNoSideEffects(tt) {
            return this.X(tt)
          }
          checkEventTriggerConditions(tt, jt, bt) {
            if (0 === this.K.length) return;
            const dt = this.X(bt) === VW,
              qt = this.K.includes(tt);
            !dt && qt && jt("event", tt)
          }
          stop() {}
        },
        vW = class {
          constructor(tt, jt, bt) {
            if (this._instance = tt, this.group = jt, this.Y = new BW(tt, jt.id), this.tt = new NW(tt, jt.id), this.et = new YW(tt), jt.conditions.events && jt.conditions.events.length > 0 || jt.conditions.urls && jt.conditions.urls.length > 0 || jt.conditions.flag) {
              const tt = (jt.conditions.events || []).map((tt => tt.name)),
                dt = {
                  urlTriggers: jt.conditions.urls || [],
                  eventTriggers: tt,
                  linkedFlag: jt.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(dt), this.tt.onConfig(dt), this.et.onConfig(dt, bt);
              const qt = [this.tt, this.Y, this.et];
              this.nt = "any" === jt.conditions.matchType ? new iW(qt) : new RW(qt)
            } else this.nt = new zW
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
                status: jt
              } = tt;
              return jt === pW
            })).map((tt => {
              let {
                label: jt
              } = tt;
              return jt
            }))
          }
          checkEventTriggerConditions(tt, jt, bt) {
            this.tt.checkEventTriggerConditions(tt, jt, bt)
          }
          checkUrlTriggerConditions(tt, jt, bt, dt) {
            this.Y.checkUrlTriggerConditions(tt, jt, bt, dt)
          }
          activateTrigger(tt, jt) {
            var bt;
            const dt = "url" === tt ? yK + this.group.id : FK + this.group.id;
            null === (bt = this._instance.persistence) || void 0 === bt || bt.register({
              [dt]: jt
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function OW(tt) {
        if (tt.rrwebError) return JW;
        if (!tt.receivedFlags) return QW;
        if (!tt.isRecordingEnabled) return WW;
        if (tt.urlTriggerMatching.urlBlocked) return CW;
        const jt = !0 === tt.isSampled,
          bt = new iW([tt.eventTriggerMatching, tt.urlTriggerMatching, tt.linkedFlagMatching]).triggerStatus(tt.sessionId);
        return jt ? DW : "trigger_activated" === bt ? aW : "trigger_pending" === bt ? QW : !1 === tt.isSampled ? WW : aW
      }

      function SW(tt) {
        if (tt.rrwebError) return JW;
        if (!tt.receivedFlags) return QW;
        if (!tt.isRecordingEnabled) return WW;
        if (tt.urlTriggerMatching.urlBlocked) return CW;
        const jt = new RW([tt.eventTriggerMatching, tt.urlTriggerMatching, tt.linkedFlagMatching]).triggerStatus(tt.sessionId),
          bt = jt !== IW,
          dt = iq(tt.isSampled);
        return bt && "trigger_pending" === jt ? QW : bt && "trigger_disabled" === jt || dt && !tt.isSampled ? WW : !0 === tt.isSampled ? DW : aW
      }

      function MW() {
        const tt = [];
        return function(jt, bt) {
          if (pq(bt) || Jq(bt)) {
            for (; tt.length > 0 && tt[tt.length - 1] !== this;) tt.pop();
            return tt.includes(bt) ? "[Circular]" : (tt.push(bt), bt)
          }
          return bt
        }
      }

      function HW(tt) {
        try {
          const jt = JSON.stringify(tt, MW());
          return jt ? new Blob([jt]).size : 0
        } catch (tt) {
          return -1
        }
      }

      function cW(tt) {
        if (nq(tt)) return 4;
        if (Iq(tt)) return 0;
        switch (typeof tt) {
          case "string":
            return tt.length + 2;
          case "number":
            return String(tt).length;
          case "boolean":
            return tt ? 4 : 5;
          case "object": {
            if (Jq(tt)) {
              let jt = 2;
              for (let bt = 0; tt.length > bt; bt++) {
                bt > 0 && (jt += 1);
                const dt = tt[bt];
                jt += Iq(dt) || nq(dt) ? 4 : cW(dt)
              }
              return jt
            }
            const jt = tt;
            let bt = 2,
              dt = !0;
            for (const tt in jt) {
              if (!{}.hasOwnProperty.call(jt, tt)) continue;
              const qt = jt[tt];
              Iq(qt) || (dt || (bt += 1), dt = !1, bt += tt.length + 3 + cW(qt))
            }
            return bt
          }
          default:
            return 0
        }
      }

      function sW(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (tt.size >= jt && tt.data.length > 1) {
          const jt = Math.floor(tt.data.length / 2),
            bt = tt.sizes.slice(0, jt),
            dt = tt.sizes.slice(jt);
          return [sW({
            size: bt.reduce(((tt, jt) => tt + jt), 0),
            data: tt.data.slice(0, jt),
            sizes: bt,
            sessionId: tt.sessionId,
            windowId: tt.windowId
          }), sW({
            size: dt.reduce(((tt, jt) => tt + jt), 0),
            data: tt.data.slice(jt),
            sizes: dt,
            sessionId: tt.sessionId,
            windowId: tt.windowId
          })].flatMap((tt => tt))
        }
        return [tt]
      }
      var mW = Uint8Array,
        eW = Uint16Array,
        UW = Uint32Array,
        GW = new mW([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        xW = new mW([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        hW = new mW([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        ZW = function(tt, jt) {
          for (var bt = new eW(31), dt = 0; 31 > dt; ++dt) bt[dt] = jt += 1 << tt[dt - 1];
          var qt = new UW(bt[30]);
          for (dt = 1; 30 > dt; ++dt)
            for (var Kt = bt[dt]; bt[dt + 1] > Kt; ++Kt) qt[Kt] = Kt - bt[dt] << 5 | dt;
          return [bt, qt]
        },
        PW = ZW(GW, 2),
        uW = PW[1];
      PW[0][28] = 258, uW[258] = 28;
      for (var gW = ZW(xW, 0)[1], XW = new eW(32768), EW = 0; 32768 > EW; ++EW) {
        var FW = (43690 & EW) >>> 1 | (21845 & EW) << 1;
        XW[EW] = ((65280 & (FW = (61680 & (FW = (52428 & FW) >>> 2 | (13107 & FW) << 2)) >>> 4 | (3855 & FW) << 4)) >>> 8 | (255 & FW) << 8) >>> 1
      }
      var yW = function(tt, jt, bt) {
          for (var dt = tt.length, qt = 0, Kt = new eW(jt); dt > qt; ++qt) ++Kt[tt[qt] - 1];
          var Wt, Dt = new eW(jt);
          for (qt = 0; jt > qt; ++qt) Dt[qt] = Dt[qt - 1] + Kt[qt - 1] << 1;
          if (bt) {
            Wt = new eW(1 << jt);
            var Qt = 15 - jt;
            for (qt = 0; dt > qt; ++qt)
              if (tt[qt])
                for (var Ct = qt << 4 | tt[qt], Jt = jt - tt[qt], Vt = Dt[tt[qt] - 1]++ << Jt, pt = Vt | (1 << Jt) - 1; pt >= Vt; ++Vt) Wt[XW[Vt] >>> Qt] = Ct
          } else
            for (Wt = new eW(dt), qt = 0; dt > qt; ++qt) Wt[qt] = XW[Dt[tt[qt] - 1]++] >>> 15 - tt[qt];
          return Wt
        },
        LW = new mW(288);
      for (EW = 0; 144 > EW; ++EW) LW[EW] = 8;
      for (EW = 144; 256 > EW; ++EW) LW[EW] = 9;
      for (EW = 256; 280 > EW; ++EW) LW[EW] = 7;
      for (EW = 280; 288 > EW; ++EW) LW[EW] = 8;
      var kW = new mW(32);
      for (EW = 0; 32 > EW; ++EW) kW[EW] = 5;
      var fW = yW(LW, 9, 0),
        wW = yW(kW, 5, 0),
        AW = function(tt) {
          return (tt / 8 | 0) + (7 & tt && 1)
        },
        tD = function(tt, jt, bt) {
          (null == jt || 0 > jt) && (jt = 0), (null == bt || bt > tt.length) && (bt = tt.length);
          var dt = new(tt instanceof eW ? eW : tt instanceof UW ? UW : mW)(bt - jt);
          return dt.set(tt.subarray(jt, bt)), dt
        },
        jD = function(tt, jt, bt) {
          var dt = jt / 8 | 0;
          tt[dt] |= bt <<= 7 & jt, tt[dt + 1] |= bt >>> 8
        },
        bD = function(tt, jt, bt) {
          var dt = jt / 8 | 0;
          tt[dt] |= bt <<= 7 & jt, tt[dt + 1] |= bt >>> 8, tt[dt + 2] |= bt >>> 16
        },
        dD = function(tt, jt) {
          for (var bt = [], dt = 0; tt.length > dt; ++dt) tt[dt] && bt.push({
            s: dt,
            f: tt[dt]
          });
          var qt = bt.length,
            Kt = bt.slice();
          if (!qt) return [new mW(0), 0];
          if (1 == qt) {
            var Wt = new mW(bt[0].s + 1);
            return Wt[bt[0].s] = 1, [Wt, 1]
          }
          bt.sort((function(tt, jt) {
            return tt.f - jt.f
          })), bt.push({
            s: -1,
            f: 25001
          });
          var Dt = bt[0],
            Qt = bt[1],
            Ct = 0,
            Jt = 1,
            Vt = 2;
          for (bt[0] = {
              s: -1,
              f: Dt.f + Qt.f,
              l: Dt,
              r: Qt
            }; Jt != qt - 1;) Dt = bt[bt[Vt].f > bt[Ct].f ? Ct++ : Vt++], Qt = bt[Ct != Jt && bt[Vt].f > bt[Ct].f ? Ct++ : Vt++], bt[Jt++] = {
            s: -1,
            f: Dt.f + Qt.f,
            l: Dt,
            r: Qt
          };
          var pt = Kt[0].s;
          for (dt = 1; qt > dt; ++dt) Kt[dt].s > pt && (pt = Kt[dt].s);
          var It = new eW(pt + 1),
            Tt = qD(bt[Jt - 1], It, 0);
          if (Tt > jt) {
            dt = 0;
            var nt = 0,
              ot = Tt - jt,
              rt = 1 << ot;
            for (Kt.sort((function(tt, jt) {
                return It[jt.s] - It[tt.s] || tt.f - jt.f
              })); qt > dt; ++dt) {
              var it = Kt[dt].s;
              if (jt >= It[it]) break;
              nt += rt - (1 << Tt - It[it]), It[it] = jt
            }
            for (nt >>>= ot; nt > 0;) {
              var Rt = Kt[dt].s;
              jt > It[Rt] ? nt -= 1 << jt - It[Rt]++ - 1 : ++dt
            }
            for (; dt >= 0 && nt; --dt) {
              var zt = Kt[dt].s;
              It[zt] == jt && (--It[zt], ++nt)
            }
            Tt = jt
          }
          return [new mW(It), Tt]
        },
        qD = function(tt, jt, bt) {
          return -1 == tt.s ? Math.max(qD(tt.l, jt, bt + 1), qD(tt.r, jt, bt + 1)) : jt[tt.s] = bt
        },
        KD = function(tt) {
          for (var jt = tt.length; jt && !tt[--jt];);
          for (var bt = new eW(++jt), dt = 0, qt = tt[0], Kt = 1, Wt = function(tt) {
              bt[dt++] = tt
            }, Dt = 1; jt >= Dt; ++Dt)
            if (tt[Dt] == qt && Dt != jt) ++Kt;
            else {
              if (!qt && Kt > 2) {
                for (; Kt > 138; Kt -= 138) Wt(32754);
                Kt > 2 && (Wt(Kt > 10 ? Kt - 11 << 5 | 28690 : Kt - 3 << 5 | 12305), Kt = 0)
              } else if (Kt > 3) {
                for (Wt(qt), --Kt; Kt > 6; Kt -= 6) Wt(8304);
                Kt > 2 && (Wt(Kt - 3 << 5 | 8208), Kt = 0)
              }
              for (; Kt--;) Wt(qt);
              Kt = 1, qt = tt[Dt]
            } return [bt.subarray(0, dt), jt]
        },
        WD = function(tt, jt) {
          for (var bt = 0, dt = 0; jt.length > dt; ++dt) bt += tt[dt] * jt[dt];
          return bt
        },
        DD = function(tt, jt, bt) {
          var dt = bt.length,
            qt = AW(jt + 2);
          tt[qt] = 255 & dt, tt[qt + 1] = dt >>> 8, tt[qt + 2] = 255 ^ tt[qt], tt[qt + 3] = 255 ^ tt[qt + 1];
          for (var Kt = 0; dt > Kt; ++Kt) tt[qt + Kt + 4] = bt[Kt];
          return 8 * (qt + 4 + dt)
        },
        aD = function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
          jD(jt, Jt++, bt), ++qt[256];
          for (var Vt = dD(qt, 15), pt = Vt[0], It = Vt[1], Tt = dD(Kt, 15), nt = Tt[0], ot = Tt[1], rt = KD(pt), it = rt[0], Rt = rt[1], zt = KD(nt), lt = zt[0], Bt = zt[1], Yt = new eW(19), Nt = 0; it.length > Nt; ++Nt) Yt[31 & it[Nt]]++;
          for (Nt = 0; lt.length > Nt; ++Nt) Yt[31 & lt[Nt]]++;
          for (var vt = dD(Yt, 7), Ot = vt[0], St = vt[1], Mt = 19; Mt > 4 && !Ot[hW[Mt - 1]]; --Mt);
          var Ht, ct, st, mt, et = Ct + 5 << 3,
            Ut = WD(qt, LW) + WD(Kt, kW) + Wt,
            Gt = WD(qt, pt) + WD(Kt, nt) + Wt + 14 + 3 * Mt + WD(Yt, Ot) + (2 * Yt[16] + 3 * Yt[17] + 7 * Yt[18]);
          if (Ut >= et && Gt >= et) return DD(jt, Jt, tt.subarray(Qt, Qt + Ct));
          if (jD(jt, Jt, 1 + (Ut > Gt)), Jt += 2, Ut > Gt) {
            Ht = yW(pt, It, 0), ct = pt, st = yW(nt, ot, 0), mt = nt;
            var xt = yW(Ot, St, 0);
            for (jD(jt, Jt, Rt - 257), jD(jt, Jt + 5, Bt - 1), jD(jt, Jt + 10, Mt - 4), Jt += 14, Nt = 0; Mt > Nt; ++Nt) jD(jt, Jt + 3 * Nt, Ot[hW[Nt]]);
            Jt += 3 * Mt;
            for (var ht = [it, lt], Zt = 0; 2 > Zt; ++Zt) {
              var Pt = ht[Zt];
              for (Nt = 0; Pt.length > Nt; ++Nt) jD(jt, Jt, xt[ut = 31 & Pt[Nt]]), Jt += Ot[ut], ut > 15 && (jD(jt, Jt, Pt[Nt] >>> 5 & 127), Jt += Pt[Nt] >>> 12)
            }
          } else Ht = fW, ct = LW, st = wW, mt = kW;
          for (Nt = 0; Dt > Nt; ++Nt)
            if (dt[Nt] > 255) {
              var ut;
              bD(jt, Jt, Ht[257 + (ut = dt[Nt] >>> 18 & 31)]), Jt += ct[ut + 257], ut > 7 && (jD(jt, Jt, dt[Nt] >>> 23 & 31), Jt += GW[ut]);
              var gt = 31 & dt[Nt];
              bD(jt, Jt, st[gt]), Jt += mt[gt], gt > 3 && (bD(jt, Jt, dt[Nt] >>> 5 & 8191), Jt += xW[gt])
            } else bD(jt, Jt, Ht[dt[Nt]]), Jt += ct[dt[Nt]];
          return bD(jt, Jt, Ht[256]), Jt + ct[256]
        },
        QD = new UW([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        CD = (new mW(0), function() {
          for (var tt = new UW(256), jt = 0; 256 > jt; ++jt) {
            for (var bt = jt, dt = 9; --dt;) bt = (1 & bt && 3988292384) ^ bt >>> 1;
            tt[jt] = bt
          }
          return tt
        }()),
        JD = function(tt, jt, bt) {
          for (; bt; ++jt) tt[jt] = bt, bt >>>= 8
        };

      function VD(tt, jt) {
        var bt = "";
        if (!jt && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(tt);
        for (var dt = 0; tt.length > dt;) {
          var qt = tt[dt++];
          128 > qt || jt ? bt += String.fromCharCode(qt) : 224 > qt ? bt += String.fromCharCode((31 & qt) << 6 | 63 & tt[dt++]) : 240 > qt ? bt += String.fromCharCode((15 & qt) << 12 | (63 & tt[dt++]) << 6 | 63 & tt[dt++]) : (qt = ((15 & qt) << 18 | (63 & tt[dt++]) << 12 | (63 & tt[dt++]) << 6 | 63 & tt[dt++]) - 65536, bt += String.fromCharCode(55296 | qt >> 10, 56320 | 1023 & qt))
        }
        return bt
      }
      var pD = class {
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var bt, dt, qt, Kt;
          this._rrweb = tt, this.it = jt, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const tt = Date.now(),
              jt = tt - this.ot;
            jt > 0 ? (this.ct = Math.min(this.dt, this.ct + jt / 1e3 * this.ht), this.ot = tt) : this.ot = tt
          }, this.ft = tt => {
            if (!this.rt[tt]) {
              var jt, bt;
              this.rt[tt] = !0;
              const dt = this.vt(tt);
              null === (jt = (bt = this.it).onBlockedNode) || void 0 === jt || jt.call(bt, tt, dt)
            }
          }, this.yt = tt => {
            const jt = this.vt(tt);
            if ("svg" !== (null == jt ? void 0 : jt.nodeName) && jt instanceof Element) {
              const tt = jt.closest("svg");
              if (tt) return [this._rrweb.mirror.getId(tt), tt]
            }
            return [tt, jt]
          }, this.vt = tt => this._rrweb.mirror.Nqt(tt), this.bt = tt => {
            var jt, bt, dt, qt, Kt, Wt, Dt, Qt;
            return (null !== (jt = null === (bt = tt.removes) || void 0 === bt ? void 0 : bt.length) && void 0 !== jt ? jt : 0) + (null !== (dt = null === (qt = tt.attributes) || void 0 === qt ? void 0 : qt.length) && void 0 !== dt ? dt : 0) + (null !== (Kt = null === (Wt = tt.texts) || void 0 === Wt ? void 0 : Wt.length) && void 0 !== Kt ? Kt : 0) + (null !== (Dt = null === (Qt = tt.adds) || void 0 === Qt ? void 0 : Qt.length) && void 0 !== Dt ? Dt : 0)
          }, this.throttleMutations = tt => {
            if (3 !== tt.type || 0 !== tt.data.source) return tt;
            const jt = tt.data,
              bt = this.bt(jt);
            if (jt.attributes) {
              const tt = jt.attributes.length;
              jt.attributes = jt.attributes.filter((tt => {
                const [jt] = this.yt(tt.id);
                return !this.wt.consumeRateLimit(jt) && tt
              }));
              const bt = tt - jt.attributes.length;
              var dt, qt;
              bt > 0 && (null === (dt = (qt = this.it).onDroppedAttributeMutations) || void 0 === dt || dt.call(qt, bt))
            }
            const Kt = this.bt(jt);
            if (0 === Kt && bt !== Kt) return;
            if (this.kt) return tt;
            this.ut();
            const Wt = cW(tt);
            var Dt, Qt;
            return Wt > this.ct ? (null === (Dt = (Qt = this.it).onDroppedOversizedMutation) || void 0 === Dt || Dt.call(Qt, Wt), void this._t()) : (this.ct -= Wt, tt)
          }, this._t = () => {
            if (this.St) return;
            const tt = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var tt, jt;
              this.St = void 0, this.st = Date.now(), null === (tt = (jt = this.it).requestFullSnapshot) || void 0 === tt || tt.call(jt)
            }), tt)
          }, this.wt = new lq({
            bucketSize: null !== (bt = this.it.bucketSize) && void 0 !== bt ? bt : 100,
            refillRate: null !== (dt = this.it.refillRate) && void 0 !== dt ? dt : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: mq
          }), this.dt = null !== (qt = this.it.bytesBucketSize) && void 0 !== qt ? qt : 0, this.ht = null !== (Kt = this.it.bytesRefillRate) && void 0 !== Kt ? Kt : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Wt = this.it.resyncIntervalMs;
          this.xt = rq(Wt) && Number.isFinite(Wt) && Wt > 0 ? Wt : 3e5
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
        return rq(tt) && isFinite(tt) && Math.floor(tt) === tt
      }), bq && !Iq(bq.crypto) && crypto;
      let ID = null;
      const TD = {
        At() {
          if (!nq(ID)) return ID;
          if (ID = !0, Iq(bq)) ID = !1;
          else try {
            const tt = "__support__";
            TD.$t(tt, "xyz"), '"xyz"' !== TD.Ot(tt) && (ID = !1), TD.Pt(tt)
          } catch (tt) {
            ID = !1
          }
          return ID
        },
        Lt(tt) {
          mq.error("sessionStorage error: ", tt)
        },
        Ot(tt) {
          try {
            return null == bq ? void 0 : bq.sessionStorage.getItem(tt)
          } catch (tt) {
            TD.Lt(tt)
          }
          return null
        },
        Dt(tt) {
          try {
            return JSON.parse(TD.Ot(tt)) || null
          } catch (tt) {}
          return null
        },
        $t(tt, jt) {
          try {
            return null == bq || bq.sessionStorage.setItem(tt, JSON.stringify(jt)), !0
          } catch (tt) {
            TD.Lt(tt)
          }
          return !1
        },
        Pt(tt) {
          try {
            null == bq || bq.sessionStorage.removeItem(tt)
          } catch (tt) {
            TD.Lt(tt)
          }
        }
      };
      cq.DEBUG = !1, cq.LIB_VERSION = "1.438.7", cq.LIB_NAME = "web";
      var nD = cq,
        oD = class {
          constructor(tt) {
            if (!tt.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = tt.get_property.bind(tt), this.Nt = tt.persistence.set_property.bind(tt.persistence)
          }
          trackSize(tt, jt) {
            this.Nt(LK, {
              sessionId: tt,
              size: this.currentTrackedSize(tt) + jt
            })
          }
          currentTrackedSize(tt) {
            const jt = this.Ft(LK);
            return pq(bt = jt) && Tq(bt.sessionId) && rq(bt.size) && jt.sessionId === tt ? jt.size : 0;
            var bt
          }
        };

      function rD(tt, jt) {
        return function(tt) {
          let jt = 0;
          for (let bt = 0; tt.length > bt; bt++) jt = (jt << 5) - jt + tt.charCodeAt(bt), jt |= 0;
          return Math.abs(jt)
        }(tt) % 100 < zq(100 * jt, 0, 100, mq)
      }
      const iD = (tt, jt) => {
          if (!(tt => {
              try {
                new RegExp(tt)
              } catch (tt) {
                return !1
              }
              return !0
            })(jt)) return !1;
          try {
            return new RegExp(jt).test(tt)
          } catch (tt) {
            return !1
          }
        },
        RD = tt => tt.toLowerCase(),
        zD = {
          exact: (tt, jt) => jt.some((jt => tt.some((tt => jt === tt)))),
          is_not: (tt, jt) => jt.every((jt => tt.every((tt => jt !== tt)))),
          regex: (tt, jt) => jt.some((jt => tt.some((tt => iD(jt, tt))))),
          not_regex: (tt, jt) => jt.every((jt => tt.every((tt => !iD(jt, tt))))),
          icontains: (tt, jt) => jt.map(RD).some((jt => tt.map(RD).some((tt => jt.includes(tt))))),
          not_icontains: (tt, jt) => jt.map(RD).every((jt => tt.map(RD).every((tt => !jt.includes(tt))))),
          gt: (tt, jt) => jt.some((jt => {
            const bt = parseFloat(jt);
            return !isNaN(bt) && tt.some((tt => bt > parseFloat(tt)))
          })),
          lt: (tt, jt) => jt.some((jt => {
            const bt = parseFloat(jt);
            return !isNaN(bt) && tt.some((tt => bt < parseFloat(tt)))
          }))
        },
        lD = new Set(["is_not", "not_icontains", "not_regex"]);

      function BD(tt, jt, bt) {
        return !tt || 0 === tt.length || tt.every((tt => {
          const dt = "person" === tt.type ? bt : jt,
            qt = null == dt ? void 0 : dt[tt.key],
            Kt = tt.operator || "exact";
          if (Iq(qt) || nq(qt)) return lD.has(Kt);
          const Wt = zD[Kt];
          return !!Wt && !Iq(tt.value) && !nq(tt.value) && Wt(Jq(tt.value) ? tt.value.map(String) : [String(tt.value)], Jq(qt) ? qt.map(String) : [String(qt)])
        }))
      }
      const YD = eq("[SessionRecording]");

      function ND(tt, jt) {
        return jt ? tt : "!" + tt
      }

      function vD(tt, jt) {
        return tt === jt || tt !== "!" + jt && null
      }
      var OD = class {
          constructor(tt, jt, bt, dt, qt, Kt, Wt) {
            this._instance = tt, this.Y = jt, this.tt = bt, this.et = dt, this.qt = qt, this.jt = Kt, this.Bt = Wt, this.zt = null, this.Ht = SW
          }
          onRemoteConfig(tt) {
            this.zt = rq(tt.sampleRate) ? tt.sampleRate : null, "any" === tt.triggerMatchType ? (this.Ut = new iW([this.tt, this.Y]), this.Ht = OW) : (this.Ut = new RW([this.tt, this.Y]), this.Ht = SW), this._instance.register_for_session({
              [tW]: tt.triggerMatchType
            }), this.Y.onConfig(tt), this.tt.onConfig(tt), this.et.onConfig(tt, ((tt, jt) => {
              this.qt("linked_flag_matched", {
                flag: tt,
                variant: jt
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
            const jt = this._instance.get_property("$session_recording_remote_config"),
              bt = null == jt ? void 0 : jt.minimumDurationMilliseconds;
            return rq(bt) ? bt : null
          }
          checkUrlTriggers(tt, jt, bt, dt) {
            this.Y.checkUrlTriggerConditions(jt, bt, dt, tt)
          }
          setupEventTriggerListeners(tt, jt, bt) {
            if (0 !== this.tt.K.length && oq(this.Wt)) return this.Wt = tt((tt => {
              try {
                this.tt.checkEventTriggerConditions(tt.event, bt, jt)
              } catch (tt) {
                YD.error("Could not activate event trigger", tt)
              }
            })), this.Wt
          }
          makeSamplingDecisions(tt) {
            var jt;
            const bt = this.zt;
            var dt, qt;
            if (!rq(bt)) return null === (dt = this._instance.persistence) || void 0 === dt || dt.unregister("$session_is_sampled"), void(null === (qt = this._instance.persistence) || void 0 === qt || qt.unregister("$replay_sample_rate"));
            const Kt = this._instance.get_property(gK),
              Wt = this._instance.get_property("$replay_sample_rate"),
              Dt = vD(Kt, tt),
              Qt = rq(Wt) && Wt !== bt,
              Ct = Iq(Wt) && Kt === tt,
              Jt = Qt || Ct || !iq(Dt),
              Vt = Jt ? rD(tt, bt) : Dt;
            Jt && (Vt ? this.qt("sampled") : YD.warn(`Sample rate (${bt}) has determined that this sessionId (${tt}) will not be sent to the server.`)), null === (jt = this._instance.persistence) || void 0 === jt || jt.register({
              $session_is_sampled: ND(tt, Vt),
              $replay_sample_rate: nq(Wt) && Kt === tt ? null : bt
            })
          }
          ensureSamplingDecision(tt) {
            if (!rq(this.zt)) return;
            const jt = this._instance.get_property(gK);
            iq(vD(jt, tt)) || this.makeSamplingDecisions(tt)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var tt, jt, bt, dt, qt;
            null === (tt = this._instance.persistence) || void 0 === tt || tt.unregister("$session_recording_event_trigger_activated_session"), null === (jt = this._instance.persistence) || void 0 === jt || jt.unregister("$session_recording_url_trigger_activated_session"), null === (bt = this._instance.persistence) || void 0 === bt || bt.unregister("$session_is_sampled"), null === (dt = this._instance.persistence) || void 0 === dt || dt.unregister("$replay_sample_rate"), null === (qt = this._instance.persistence) || void 0 === qt || qt.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(tt) {}
          hasPendingTriggers(tt) {
            var jt;
            return (null === (jt = this.Ut) || void 0 === jt ? void 0 : jt.triggerStatus(tt)) === pW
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
                status: jt
              } = tt;
              return jt === pW
            })).map((tt => {
              let {
                label: jt
              } = tt;
              return jt
            }))
          }
          stop() {
            var tt;
            null === (tt = this.Wt) || void 0 === tt || tt.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        SD = class {
          constructor(tt, jt, bt, dt, qt) {
            this._instance = tt, this.Y = jt, this.qt = bt, this.Vt = dt, this.Bt = qt, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(tt) {
            tt.triggerGroups && 0 !== tt.triggerGroups.length ? (this.Jt(tt.triggerGroups), this._instance.register_for_session({
              [tW]: "v2_trigger_groups",
              [jW]: tt.triggerGroups.length
            }), this.Y.onConfig(tt)) : YD.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(tt) {
            return function(tt) {
              if (tt.rrwebError) return JW;
              if (!tt.receivedFlags) return QW;
              if (!tt.isRecordingEnabled) return WW;
              if (tt.urlTriggerMatching.urlBlocked) return CW;
              const jt = tt.triggerGroupMatchers,
                bt = tt.triggerGroupSamplingResults;
              if (0 === jt.length) return WW;
              let dt = !1,
                qt = !1;
              for (const Kt of jt) {
                const jt = Kt.triggerStatus(tt.sessionId);
                if ("trigger_activated" === jt) {
                  const tt = Kt.group.id,
                    jt = bt.get(tt);
                  Iq(jt) ? mq.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: tt
                  }) : !0 === jt && (qt = !0)
                } else "trigger_pending" === jt && (dt = !0)
              }
              return qt ? DW : dt ? QW : WW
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
            let jt = null;
            for (const bt of this.Gt)
              if ("trigger_activated" === bt.triggerStatus(tt)) {
                const tt = bt.group.minDurationMs;
                rq(tt) && (nq(jt) || jt > tt) && (jt = tt)
              } return jt
          }
          checkUrlTriggers(tt, jt, bt, dt) {
            this.Y.checkUrlBlocklist(jt, bt);
            for (const qt of this.Gt) qt.checkUrlTriggerConditions(jt, bt, (jt => {
              this.Kt(qt, void 0) && (qt.activateTrigger(jt, tt), this.updateActiveTriggers(tt), this.Bt(jt))
            }), tt)
          }
          setupEventTriggerListeners(tt, jt, bt) {
            return this.Wt = tt((tt => {
              var bt;
              if (this.Zt) return YD.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (bt = this.Wt) || void 0 === bt || bt.call(this), void(this.Wt = void 0);
              try {
                for (const bt of this.Gt) bt.checkEventTriggerConditions(tt.event, (dt => {
                  if (!this.Kt(bt, tt.properties)) return;
                  const qt = (bt.group.conditions.events || []).filter((jt => jt.name === tt.event)),
                    Kt = this._instance.get_property(Eq);
                  qt.some((jt => !jt.properties || 0 === jt.properties.length || BD(jt.properties, tt.properties, Kt))) && (bt.activateTrigger(dt, jt), this.updateActiveTriggers(jt), this.Bt(dt))
                }), jt)
              } catch (tt) {
                YD.error("Could not activate event trigger for trigger groups", tt)
              }
            })), this.Wt
          }
          makeSamplingDecisions(tt) {
            for (const bt of this.Gt) {
              var jt;
              const dt = bt.group,
                qt = dt.id,
                Kt = dt.sampleRate,
                Wt = "$posthog_sr_group_sampling_" + qt,
                Dt = this._instance.get_property(Wt);
              let Qt = null,
                Ct = !1,
                Jt = !1,
                Vt = !1;
              if (pq(Dt)) {
                const jt = Dt.sessionId,
                  bt = Dt.sampleRate,
                  dt = Dt.sampled;
                Ct = "string" == typeof jt && jt !== tt, Jt = rq(bt) && bt !== Kt, Qt = jt === tt && rq(bt) && bt === Kt && iq(dt) ? dt : null
              } else Qt = Dt === tt || null, Ct = "string" == typeof Dt && Dt !== tt, Vt = Dt === tt;
              const pt = Ct || Jt || Vt || !iq(Qt),
                It = pt ? rD(tt + qt, Kt) : Qt;
              pt && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: qt,
                group_name: dt.name,
                sampleRate: Kt,
                isSampled: It
              }), this.Qt.set(qt, It), null === (jt = this._instance.persistence) || void 0 === jt || jt.register({
                [Wt]: {
                  sessionId: tt,
                  sampleRate: Kt,
                  sampled: It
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
            var tt, jt, bt;
            null === (tt = this._instance.persistence) || void 0 === tt || tt.unregister("$session_is_sampled"), null === (jt = this._instance.persistence) || void 0 === jt || jt.unregister("$replay_sample_rate"), null === (bt = this._instance.persistence) || void 0 === bt || bt.unregister("$session_past_minimum_duration");
            for (const Wt of this.Gt) {
              var dt, qt, Kt;
              const tt = Wt.group.id;
              null === (dt = this._instance.persistence) || void 0 === dt || dt.unregister("$posthog_sr_group_event_trigger_" + tt), null === (qt = this._instance.persistence) || void 0 === qt || qt.unregister("$posthog_sr_group_url_trigger_" + tt), null === (Kt = this._instance.persistence) || void 0 === Kt || Kt.unregister("$posthog_sr_group_sampling_" + tt)
            }
          }
          updateActiveTriggers(tt) {
            const jt = [];
            for (const bt of this.Gt) {
              const dt = bt.group,
                qt = dt.id,
                Kt = "trigger_activated" === bt.triggerStatus(tt),
                Wt = !0 === this.Qt.get(qt);
              Kt && jt.push({
                id: qt,
                name: dt.name,
                matched: !0,
                sampled: Wt
              })
            }
            this._instance.register_for_session({
              [wK]: jt
            })
          }
          hasPendingTriggers(tt) {
            for (const jt of this.Gt)
              if ("trigger_pending" === jt.triggerStatus(tt)) return !0;
            return !1
          }
          getPendingTriggerConditions(tt) {
            return this.Gt.flatMap((jt => "trigger_pending" !== jt.triggerStatusNoSideEffects(tt) ? [] : jt.getPendingTriggerConditions(tt).map((tt => `trigger group "${jt.group.name}": ${tt}`))))
          }
          stop() {
            var tt;
            null === (tt = this.Wt) || void 0 === tt || tt.call(this), this.Wt = void 0, this.Gt.forEach((tt => tt.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(tt, jt) {
            const bt = tt.group.conditions.properties;
            return !bt || 0 === bt.length || BD(bt, jt, this._instance.get_property(Eq))
          }
          Jt(tt) {
            this.Gt.forEach((tt => tt.stop())), this.Gt = [], this.Qt.clear();
            for (const jt of tt) {
              const tt = new vW(this._instance, jt, ((tt, bt) => {
                this.qt("linked_flag_matched", {
                  flag: tt,
                  variant: bt,
                  group_id: jt.id,
                  group_name: jt.name
                }), this.Bt()
              }));
              this.Gt.push(tt)
            }
          }
        };
      const MD = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        HD = 1e5,
        cD = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        sD = [],
        mD = () => !1,
        eD = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        UD = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        GD = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        xD = "Accommodation AdministrativeArea Country Place State".split(" "),
        hD = {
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
            potentialAction: UD,
            publisher: GD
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
            item: sD
          },
          Offer: {
            seller: GD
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
            manufacturer: GD,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: GD,
            areaServed: xD,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: sD
          }
        },
        ZD = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), hD.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), hD.Event],
          [GD, hD.Organization],
          [xD, hD.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), hD.Product]
        ];

      function PD(tt, jt) {
        return Qq.call(tt, jt) ? tt[jt] : void 0
      }

      function uD(tt) {
        const jt = typeof tt;
        return nq(tt) || "string" === jt || "number" === jt || "boolean" === jt
      }

      function gD(tt, jt) {
        return jt && function(tt) {
          return Tq(tt) && /^(https?:\/\/|\/|\.\.?\/)/i.test(tt.trim())
        }(tt) ? jt(tt.trim()) || void 0 : tt
      }

      function XD(tt, jt) {
        return Jq(tt) && tt.every(uD) ? tt.map((tt => gD(tt, jt))).filter((tt => !Iq(tt))) : uD(tt) ? gD(tt, jt) : void 0
      }

      function ED(tt, jt) {
        if ("string" != typeof tt) return;
        const bt = tt.trim(),
          dt = bt.indexOf("#"),
          qt = 0 > dt ? bt : bt.slice(dt + 1);
        if (qt && !(0 > dt && (/^[a-z][a-z\d+.-]*:/i.test(bt) || bt.includes("/") || bt.includes("?")))) try {
          return jt(qt) ? qt : void 0
        } catch (tt) {
          return
        }
      }

      function FD(tt) {
        if (Qq.call(hD, tt)) return hD[tt];
        for (const [jt, bt] of ZD)
          if (jt.includes(tt)) return bt
      }

      function yD(tt, jt, bt) {
        Object.defineProperty(tt, jt, {
          configurable: !0,
          enumerable: !0,
          value: bt,
          writable: !0
        })
      }

      function LD(tt, jt, bt, dt) {
        if (Jq(tt)) {
          const qt = tt.map((tt => LD(tt, jt, bt, dt))).filter((tt => !Iq(tt)));
          return qt.length ? qt : void 0
        }
        return kD(tt, jt, bt, dt) || void 0
      }

      function kD(tt, jt, bt, dt) {
        if (!pq(tt) || ! function(tt) {
            return tt.remainingNodes ? (tt.remainingNodes--, !0) : (tt.exceeded = !0, !1)
          }(bt)) return null;
        const qt = PD(tt, "@type"),
          Kt = function(tt) {
            const jt = new Set,
              bt = "string" == typeof tt ? [tt] : Jq(tt) ? tt : [],
              dt = [];
            for (const qt of bt) {
              if ("string" != typeof qt) continue;
              const tt = qt.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= tt.length && cD.test(tt) && !jt.has(tt) && (jt.add(tt), dt.push(tt), 20 === dt.length)) break
            }
            return dt
          }(qt),
          Wt = Kt.filter((tt => !!FD(tt) && (!dt || !dt.length || dt.includes(tt)))),
          Dt = {};
        for (const Ct of eD) {
          const dt = "@type" === Ct ? Kt.length ? "string" == typeof qt ? Kt[0] : Kt : void 0 : "@id" === Ct ? ED(PD(tt, Ct), jt) : XD(PD(tt, Ct), bt.maskUrl);
          Iq(dt) || yD(Dt, Ct, dt)
        }
        for (const Ct of Wt) {
          const dt = FD(Ct);
          for (const qt of Object.keys(dt)) {
            const Kt = PD(tt, qt),
              Wt = dt[qt];
            if (!0 === Wt) {
              const tt = XD(Kt, bt.maskUrl);
              Iq(tt) || yD(Dt, qt, tt)
            } else {
              const tt = LD(Kt, jt, bt, Wt);
              Iq(tt) || yD(Dt, qt, tt)
            }
          }
        }
        const Qt = LD(PD(tt, "@graph"), jt, bt);
        return Iq(Qt) || yD(Dt, "@graph", Qt), Object.keys(Dt).length ? Dt : null
      }

      function fD(tt, jt, bt) {
        if (!pq(tt)) return null;
        const qt = PD(tt, "@context");
        if ("string" != typeof qt || !/^https?:\/\/schema\.org\/?$/.test(qt)) return null;
        const Kt = kD(tt, jt, bt);
        return Kt ? dt({
          "@context": "https://schema.org"
        }, Kt) : null
      }

      function wD(tt) {
        var jt;
        return "SCRIPT" === tt.nodeName && "application/ld+json" === (null === (jt = tt.getAttribute("type")) || void 0 === jt ? void 0 : jt.trim().toLowerCase())
      }

      function AD(tt, jt, bt) {
        if ("string" == typeof jt ? tt.classList.contains(jt) : jt && Array.from(tt.classList).some((tt => (jt.lastIndex = 0, jt.test(tt))))) return !0;
        try {
          return !!bt && tt.matches(bt)
        } catch (tt) {
          return !1
        }
      }

      function ta(tt, jt, bt) {
        for (let dt = tt; dt;) {
          if (AD(dt, jt, bt)) return !0;
          const tt = dt.parentNode;
          dt = dt.parentElement || (tt && tt.nodeType === tt.DOCUMENT_FRAGMENT_NODE ? tt.host : null)
        }
        return !1
      }

      function ja(tt) {
        return wD(tt) ? [tt] : tt.nodeType !== tt.ELEMENT_NODE ? [] : Array.from(tt.querySelectorAll("script")).filter(wD)
      }

      function ba(tt) {
        return pq(tt) ? tt.network_timing : tt
      }
      const da = eq("[SessionRecording]"),
        qa = [1, 2, 3, 4, 5, 6, 7, 12],
        Ka = tt => ({
          rrwebMethod: tt,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Wa() {
        var tt;
        return null == Dq || null === (tt = Dq.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.rrweb
      }

      function Da() {
        var tt;
        return null === (tt = Wa()) || void 0 === tt ? void 0 : tt.record
      }

      function aa(tt) {
        try {
          return JSON.stringify(tt)
        } catch (jt) {
          if (jt instanceof RangeError) throw jt;
          return JSON.stringify(tt, MW())
        }
      }

      function Qa(tt) {
        return VD(function(tt, jt) {
          void 0 === jt && (jt = {});
          var bt = function() {
              var tt = 4294967295;
              return {
                p(jt) {
                  for (var bt = tt, dt = 0; jt.length > dt; ++dt) bt = CD[255 & bt ^ jt[dt]] ^ bt >>> 8;
                  tt = bt
                },
                d: () => 4294967295 ^ tt
              }
            }(),
            dt = tt.length;
          bt.p(tt);
          var qt, Kt, Wt, Dt, Qt = (Dt = 10 + ((qt = jt).filename && qt.filename.length + 1 || 0), function(tt, jt, bt, dt, qt, Kt) {
              var Wt = tt.length,
                Dt = new mW(dt + Wt + 5 * (1 + Math.floor(Wt / 7e3)) + 8),
                Qt = Dt.subarray(dt, Dt.length - 8),
                Ct = 0;
              if (!jt || 8 > Wt)
                for (var Jt = 0; Wt >= Jt; Jt += 65535) {
                  var Vt = Jt + 65535;
                  Wt > Vt ? Ct = DD(Qt, Ct, tt.subarray(Jt, Vt)) : (Qt[Jt] = Kt, Ct = DD(Qt, Ct, tt.subarray(Jt, Wt)))
                } else {
                  for (var pt = QD[jt - 1], It = pt >>> 13, Tt = 8191 & pt, nt = (1 << bt) - 1, ot = new eW(32768), rt = new eW(nt + 1), it = Math.ceil(bt / 3), Rt = 2 * it, zt = function(jt) {
                      return (tt[jt] ^ tt[jt + 1] << it ^ tt[jt + 2] << Rt) & nt
                    }, lt = new UW(25e3), Bt = new eW(288), Yt = new eW(32), Nt = 0, vt = 0, Ot = (Jt = 0, 0), St = 0, Mt = 0; Wt > Jt; ++Jt) {
                    var Ht = zt(Jt),
                      ct = 32767 & Jt,
                      st = rt[Ht];
                    if (ot[ct] = st, rt[Ht] = ct, Jt >= St) {
                      var mt = Wt - Jt;
                      if ((Nt > 7e3 || Ot > 24576) && mt > 423) {
                        Ct = aD(tt, Qt, 0, lt, Bt, Yt, vt, Ot, Mt, Jt - Mt, Ct), Ot = Nt = vt = 0, Mt = Jt;
                        for (var et = 0; 286 > et; ++et) Bt[et] = 0;
                        for (et = 0; 30 > et; ++et) Yt[et] = 0
                      }
                      var Ut = 2,
                        Gt = 0,
                        xt = Tt,
                        ht = ct - st & 32767;
                      if (mt > 2 && Ht == zt(Jt - ht))
                        for (var Zt = Math.min(It, mt) - 1, Pt = Math.min(32767, Jt), ut = Math.min(258, mt); Pt >= ht && --xt && ct != st;) {
                          if (tt[Jt + Ut] == tt[Jt + Ut - ht]) {
                            for (var gt = 0; ut > gt && tt[Jt + gt] == tt[Jt + gt - ht]; ++gt);
                            if (gt > Ut) {
                              if (Ut = gt, Gt = ht, gt > Zt) break;
                              var Xt = Math.min(ht, gt - 2),
                                Et = 0;
                              for (et = 0; Xt > et; ++et) {
                                var Ft = Jt - ht + et + 32768 & 32767,
                                  yt = Ft - ot[Ft] + 32768 & 32767;
                                yt > Et && (Et = yt, st = Ft)
                              }
                            }
                          }
                          ht += (ct = st) - (st = ot[ct]) + 32768 & 32767
                        }
                      if (Gt) {
                        lt[Ot++] = 268435456 | uW[Ut] << 18 | gW[Gt];
                        var Lt = 31 & uW[Ut],
                          kt = 31 & gW[Gt];
                        vt += GW[Lt] + xW[kt], ++Bt[257 + Lt], ++Yt[kt], St = Jt + Ut, ++Nt
                      } else lt[Ot++] = tt[Jt], ++Bt[tt[Jt]]
                    }
                  }
                  Ct = aD(tt, Qt, Kt, lt, Bt, Yt, vt, Ot, Mt, Jt - Mt, Ct)
                }
              return tD(Dt, 0, dt + AW(Ct) + 8)
            }(Kt = tt, null == (Wt = jt).level ? 6 : Wt.level, null == Wt.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Kt.length)))) : 12 + Wt.mem, Dt, 0, !0)),
            Ct = Qt.length;
          return function(tt, jt) {
            var bt = jt.filename;
            if (tt[0] = 31, tt[1] = 139, tt[2] = 8, tt[8] = 2 > jt.level ? 4 : 9 == jt.level ? 2 : 0, tt[9] = 3, 0 != jt.mtime && JD(tt, 4, Math.floor(new Date(jt.mtime || Date.now()) / 1e3)), bt) {
              tt[3] = 8;
              for (var dt = 0; bt.length >= dt; ++dt) tt[dt + 10] = bt.charCodeAt(dt)
            }
          }(Qt, jt), JD(Qt, Ct - 8, bt.d()), JD(Qt, Ct - 4, dt), Qt
        }(function(tt) {
          var jt = tt.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(tt);
          for (var bt = new mW(tt.length + (tt.length >>> 1)), dt = 0, qt = function(tt) {
              bt[dt++] = tt
            }, Kt = 0; jt > Kt; ++Kt) {
            if (dt + 5 > bt.length) {
              var Wt = new mW(dt + 8 + (jt - Kt << 1));
              Wt.set(bt), bt = Wt
            }
            var Dt = tt.charCodeAt(Kt);
            128 > Dt ? qt(Dt) : 2048 > Dt ? (qt(192 | Dt >>> 6), qt(128 | 63 & Dt)) : Dt > 55295 && 57344 > Dt ? (qt(240 | (Dt = 65536 + (1047552 & Dt) | 1023 & tt.charCodeAt(++Kt)) >>> 18), qt(128 | Dt >>> 12 & 63), qt(128 | Dt >>> 6 & 63), qt(128 | 63 & Dt)) : (qt(224 | Dt >>> 12), qt(128 | Dt >>> 6 & 63), qt(128 | 63 & Dt))
          }
          return tD(bt, 0, dt)
        }(aa(tt))), !0)
      }

      function Ca(tt) {
        return Ja.apply(this, arguments)
      }

      function Ja() {
        return Ja = Kt((function*(tt) {
          const jt = yield function(tt) {
            return Mq.apply(this, arguments)
          }(aa(tt), nD.DEBUG, {
            rethrow: !0
          });
          return VD(new Uint8Array(yield jt.arrayBuffer()), !0)
        })), Ja.apply(this, arguments)
      }
      let Va, pa;
      const Ia = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Ta = !1;

      function na(tt) {
        var jt;
        return Jq(tt) && 0 === tt.length ? (Va = null !== (jt = Va) && void 0 !== jt ? jt : Qa([]), Va) : Qa(tt)
      }

      function oa(tt) {
        return ra.apply(this, arguments)
      }

      function ra() {
        return (ra = Kt((function*(tt) {
          var jt;
          return Jq(tt) && 0 === tt.length ? Va || (pa = null !== (jt = pa) && void 0 !== jt ? jt : Ca([]).then((tt => (Va = tt, tt))).catch((tt => {
            throw Va = void 0, pa = void 0, tt
          })), pa) : Ca(tt)
        }))).apply(this, arguments)
      }

      function ia(tt) {
        return Ia && !Ta && function(tt) {
          return 2 === tt.type || 3 === tt.type && (0 === tt.data.source || 8 === tt.data.source)
        }(tt)
      }

      function Ra(tt) {
        return {
          event: tt,
          size: cW(tt)
        }
      }

      function za(tt, jt) {
        return dt(dt({}, tt), {}, {
          data: jt,
          cv: "2024-10"
        })
      }

      function la(tt, jt) {
        return dt(dt({}, tt), {}, {
          cv: "2024-10",
          data: dt(dt({}, tt.data), jt)
        })
      }

      function Ba(tt) {
        try {
          if (2 === tt.type) return Ra(za(tt, Qa(tt.data)));
          if (3 === tt.type && 0 === tt.data.source) return Ra(la(tt, {
            texts: na(tt.data.texts),
            attributes: na(tt.data.attributes),
            removes: na(tt.data.removes),
            adds: na(tt.data.adds)
          }));
          if (3 === tt.type && 8 === tt.data.source) return Ra(la(tt, {
            adds: tt.data.adds ? Qa(tt.data.adds) : void 0,
            removes: tt.data.removes ? Qa(tt.data.removes) : void 0
          }))
        } catch (tt) {
          da.warn("could not compress event - will use uncompressed event", tt)
        }
        return {
          event: tt,
          size: HW(tt)
        }
      }

      function Ya() {
        return (Ya = Kt((function*(tt) {
          try {
            if (2 === tt.type) return Ra(za(tt, yield Ca(tt.data)));
            if (3 === tt.type && 0 === tt.data.source) {
              const [jt, bt, dt, qt] = yield Promise.all([oa(tt.data.texts), oa(tt.data.attributes), oa(tt.data.removes), oa(tt.data.adds)]);
              return Ra(la(tt, {
                texts: jt,
                attributes: bt,
                removes: dt,
                adds: qt
              }))
            }
            if (3 === tt.type && 8 === tt.data.source) {
              const [jt, bt] = yield Promise.all([tt.data.adds ? Ca(tt.data.adds) : void 0, tt.data.removes ? Ca(tt.data.removes) : void 0]);
              return Ra(la(tt, {
                adds: jt,
                removes: bt
              }))
            }
          } catch (jt) {
            return (tt => {
              if (!tt || "object" != typeof tt) return !1;
              const jt = "name" in tt ? String(tt.name) : "";
              return (tt => !(!tt || "object" != typeof tt) && "NotReadableError" === ("name" in tt ? String(tt.name) : ""))(tt) || jt === Yq
            })(jt) && (Ta = !0), da.warn("could not compress event asynchronously - trying synchronous compression", jt), Ba(tt)
          }
          return {
            event: tt,
            size: HW(tt)
          }
        }))).apply(this, arguments)
      }

      function Na(tt, jt) {
        return 5 === tt.type && tt.data.tag === jt
      }

      function va(tt) {
        return Na(tt, "sessionIdle")
      }

      function Oa(tt) {
        return Na(tt, "$session_ending")
      }

      function Sa(tt) {
        return Na(tt, "$session_starting")
      }
      var Ma = class {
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
          return vD(this._instance.get_property(gK), this.sessionId)
        }
        get zt() {
          var tt;
          const jt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.sampleRate;
          return rq(jt) ? jt : null
        }
        get ie() {
          var tt, jt;
          return null !== (tt = null === (jt = this.re) || void 0 === jt ? void 0 : jt.getMinimumDuration(this.sessionId)) && void 0 !== tt ? tt : null
        }
        constructor(tt, jt) {
          this._instance = tt, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (tt, jt, bt) => {
            var dt, qt, Kt, Wt;
            if (!bt) return;
            if (tt === this.Xt && jt === this.je) return;
            const Dt = !bt.noSessionId && (bt.activityTimeout || bt.sessionPastMaximumLength),
              Qt = this.Xt,
              Ct = this.je;
            var Jt;
            if (Dt && this.Vt("$session_ending", {
                currentSessionId: Qt,
                currentWindowId: Ct,
                nextSessionId: tt,
                nextWindowId: jt,
                changeReason: bt,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Jt = this.Be) || void 0 === Jt ? void 0 : Jt.currentTrackedSize(Qt)
              }), null === (dt = this._instance.persistence) || void 0 === dt || dt.unregister("$debug_first_full_snapshot_timestamp"), null === (qt = Wa()) || void 0 === qt || null === (Kt = qt.resetMaxDepthState) || void 0 === Kt || Kt.call(qt), this.Vt("$session_id_change", {
                sessionId: tt,
                windowId: jt,
                changeReason: bt
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === tt && this.je === jt)) {
              const jt = this.Xt !== tt && !1 !== this.de;
              this.de = "unknown", this.He(jt)
            }
            Dt && this.Vt("$session_starting", {
              previousSessionId: Qt,
              previousWindowId: Ct,
              nextSessionId: tt,
              nextWindowId: jt,
              changeReason: bt,
              lastActivityTimestamp: this.le
            }), null === (Wt = this.re) || void 0 === Wt || Wt.makeSamplingDecisions(tt)
          }, this.Ue = !1, this.We = () => {
            var tt;
            return (null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var tt, jt;
            if (0 === this.Rt.data.length) return null;
            const bt = null === (tt = this.Rt.data[0]) || void 0 === tt ? void 0 : tt.timestamp,
              dt = null === (jt = this.Rt.data[this.Rt.data.length - 1]) || void 0 === jt ? void 0 : jt.timestamp;
            return rq(bt) && rq(dt) ? dt - bt : null
          }, this.Ge = () => {
            var tt, jt;
            const bt = this.ie;
            if (!rq(bt)) return !1;
            if (null === (tt = null === (jt = this._instance.config.session_recording) || void 0 === jt ? void 0 : jt.strictMinimumDuration) || void 0 === tt || !tt) {
              const tt = this.Qe;
              return rq(tt) && tt >= 0 && bt > tt
            }
            if (this.We()) return !1;
            const dt = this.Ve();
            return !!nq(dt) || bt > dt || (null === (qt = this._instance.persistence) || void 0 === qt || qt.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var qt
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == qq ? void 0 : qq.visibilityState) && ("visible" === qq.visibilityState && (this.Je = !0), this.Vt("window " + qq.visibilityState, {}))
          }, this.Je = null == jt || jt;
          const {
            sessionId: bt,
            windowId: dt,
            sessionStartTimestamp: qt
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = bt, this.je = dt, this._sessionStartTimestamp = qt, this.et = new YW(this._instance), this.Y = new BW(this._instance), this.tt = new NW(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || da.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new oD(this._instance)
        }
        setDocumentWasEverVisible(tt) {
          tt && (this.Je = !0)
        }
        get ln() {
          var tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt;
          const Ct = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.masking,
            Jt = {
              maskAllInputs: null === (jt = this._instance.config.session_recording) || void 0 === jt ? void 0 : jt.maskAllInputs,
              maskTextSelector: null === (bt = this._instance.config.session_recording) || void 0 === bt ? void 0 : bt.maskTextSelector,
              blockSelector: null === (dt = this._instance.config.session_recording) || void 0 === dt ? void 0 : dt.blockSelector,
              maskAllElementAttributes: null === (qt = this._instance.config.session_recording) || void 0 === qt ? void 0 : qt.maskAllElementAttributes
            },
            Vt = null !== (Kt = null == Jt ? void 0 : Jt.maskAllInputs) && void 0 !== Kt ? Kt : null == Ct ? void 0 : Ct.maskAllInputs,
            pt = null !== (Wt = null == Jt ? void 0 : Jt.maskTextSelector) && void 0 !== Wt ? Wt : null == Ct ? void 0 : Ct.maskTextSelector,
            It = null !== (Dt = null == Jt ? void 0 : Jt.blockSelector) && void 0 !== Dt ? Dt : null == Ct ? void 0 : Ct.blockSelector,
            Tt = null !== (Qt = null == Jt ? void 0 : Jt.maskAllElementAttributes) && void 0 !== Qt ? Qt : null == Ct ? void 0 : Ct.maskAllElementAttributes;
          return Iq(Vt) && Iq(pt) && Iq(It) && Iq(Tt) ? void 0 : {
            maskAllInputs: null == Vt || Vt,
            maskTextSelector: pt,
            blockSelector: It,
            maskAllElementAttributes: Tt
          }
        }
        un() {
          var tt;
          if (this.xe) return;
          const jt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.masking;
          if (oq(jt)) return;
          const bt = this._instance.config.session_recording,
            dt = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((tt => {
              const dt = null == bt ? void 0 : bt[tt],
                qt = jt[tt];
              return !Iq(dt) && dt !== qt
            }));
          0 !== dt.length && (this.xe = !0, da.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + dt.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == bt ? void 0 : bt.maskAllInputs,
              maskTextSelector: null == bt ? void 0 : bt.maskTextSelector,
              blockSelector: null == bt ? void 0 : bt.blockSelector,
              maskAllElementAttributes: null == bt ? void 0 : bt.maskAllElementAttributes
            },
            project: jt
          }))
        }
        get cn() {
          var tt;
          return zq(null === (tt = this._instance.config.session_recording.canvasCapture) || void 0 === tt ? void 0 : tt.resolutionScale, .1, 1, eq("canvas recording resolution scale"), 1)
        }
        get dn() {
          var tt, jt, bt, dt, qt, Kt, Wt;
          const Dt = this._instance.config.session_recording.captureCanvas,
            Qt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.canvasRecording,
            Ct = null !== (jt = null !== (bt = null == Dt ? void 0 : Dt.recordCanvas) && void 0 !== bt ? bt : null == Qt ? void 0 : Qt.enabled) && void 0 !== jt && jt,
            Jt = null !== (dt = null !== (qt = null == Dt ? void 0 : Dt.canvasFps) && void 0 !== qt ? qt : null == Qt ? void 0 : Qt.fps) && void 0 !== dt ? dt : 4;
          let Vt = null !== (Kt = null !== (Wt = null == Dt ? void 0 : Dt.canvasQuality) && void 0 !== Wt ? Wt : null == Qt ? void 0 : Qt.quality) && void 0 !== Kt ? Kt : .4;
          if ("string" == typeof Vt) {
            const tt = parseFloat(Vt);
            Vt = isNaN(tt) ? .4 : tt
          }
          return {
            enabled: Ct,
            fps: zq(Jt, 0, 12, eq("canvas recording fps"), 4),
            quality: zq(Vt, 0, 1, eq("canvas recording quality"), .4)
          }
        }
        get hn() {
          var tt;
          const jt = !!(null === (tt = this.ne) || void 0 === tt ? void 0 : tt.consoleLogRecordingEnabled),
            bt = this._instance.config.enable_recording_console_log;
          return null != bt ? bt : jt
        }
        get qJ() {
          var tt, jt, bt;
          const dt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.networkPayloadCapture,
            qt = {
              recordHeaders: null === (jt = this._instance.config.session_recording) || void 0 === jt ? void 0 : jt.recordHeaders,
              recordBody: null === (bt = this._instance.config.session_recording) || void 0 === bt ? void 0 : bt.recordBody
            },
            Kt = (null == qt ? void 0 : qt.recordHeaders) || (null == dt ? void 0 : dt.recordHeaders),
            Wt = (null == qt ? void 0 : qt.recordBody) || (null == dt ? void 0 : dt.recordBody),
            Dt = ba(this._instance.config.capture_performance),
            Qt = ba(null == dt ? void 0 : dt.capturePerformance),
            Ct = !!(iq(Dt) ? Dt : Qt);
          return Kt || Wt || Ct ? {
            recordHeaders: Kt,
            recordBody: Wt,
            recordPerformance: Ct
          } : void 0
        }
        vn() {
          var tt, jt;
          const bt = [],
            qt = null === (tt = Dq.__PosthogExtensions__) || void 0 === tt || null === (tt = tt.rrwebPlugins) || void 0 === tt ? void 0 : tt.getRecordConsolePlugin;
          qt && this.hn && bt.push(qt());
          const Kt = null === (jt = Dq.__PosthogExtensions__) || void 0 === jt || null === (jt = jt.rrwebPlugins) || void 0 === jt ? void 0 : jt.getRecordNetworkPlugin;
          if (this.qJ && Vq(Kt))
            if (!xq.includes(Kq.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const tt = Vq(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              bt.push(Kt(dt(dt({}, ((tt, jt, bt) => {
                const qt = {
                    payloadSizeLimitBytes: bK.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...bK.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...jt.payloadHostDenyList || [], ...bK.payloadHostDenyList]
                  },
                  Kt = !1 !== tt.session_recording.recordHeaders && jt.recordHeaders,
                  Wt = !1 !== tt.session_recording.recordBody && jt.recordBody,
                  Dt = !1 !== tt.capture_performance && jt.recordPerformance,
                  Qt = (tt => {
                    const jt = jK(tt);
                    return tt => ((null == tt ? void 0 : tt.requestBody) && (tt.requestBody = aK(tt.requestBody, tt.requestHeaders, jt, "Request")), (null == tt ? void 0 : tt.responseBody) && (tt.responseBody = aK(tt.responseBody, tt.responseHeaders, jt, "Response")), tt)
                  })(qt),
                  Ct = jt => {
                    return Qt(((tt, jt, bt) => {
                      var dt;
                      if (null == bt ? void 0 : bt(tt.name)) return;
                      const qt = hq(tt.name);
                      let Kt = 0 === jt.indexOf("http") ? null === (dt = hq(jt)) || void 0 === dt ? void 0 : dt.pathname : jt;
                      "/" === Kt && (Kt = "");
                      const Wt = null == qt ? void 0 : qt.pathname.replace(Kt || "", "");
                      return qt && Wt && DK.some((tt => 0 === Wt.indexOf(tt))) ? void 0 : tt
                    })((WK((dt = jt).requestHeaders), WK(dt.responseHeaders), dt), tt.api_host, bt));
                    var dt
                  },
                  Jt = Vq(tt.session_recording.maskNetworkRequestFn);
                return Jt && Vq(tt.session_recording.maskCapturedNetworkRequestFn) ? mq.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Jt && (tt.session_recording.maskCapturedNetworkRequestFn = jt => {
                  const bt = tt.session_recording.maskNetworkRequestFn({
                    url: jt.name
                  });
                  return !bt && jt.isInitial ? bt : dt(dt({}, jt), {}, {
                    name: null == bt ? void 0 : bt.url
                  })
                }), qt.maskRequestFn = Vq(tt.session_recording.maskCapturedNetworkRequestFn) ? jt => {
                  var bt, dt;
                  const qt = Ct(jt);
                  if (!qt) return;
                  const Kt = qt.isInitial ? {
                      name: "",
                      entryType: qt.entryType,
                      startTime: qt.startTime,
                      duration: qt.duration,
                      endTime: qt.endTime,
                      timeOrigin: qt.timeOrigin,
                      timestamp: qt.timestamp,
                      isInitial: !0
                    } : void 0,
                    Wt = null === (bt = (dt = tt.session_recording).maskCapturedNetworkRequestFn) || void 0 === bt ? void 0 : bt.call(dt, qt);
                  return oq(Wt) && Kt ? (CK.add(Kt), Kt) : null != Wt ? Wt : void 0
                } : tt => function(tt) {
                  if (!Iq(tt)) return tt.requestBody = QK(tt.requestBody, "Request"), tt.responseBody = QK(tt.responseBody, "Response"), tt
                }(Ct(tt)), dt(dt(dt({}, bK), qt), {}, {
                  recordHeaders: Kt,
                  recordBody: Wt,
                  recordPerformance: Dt,
                  recordInitialRequests: Dt,
                  streamNetworkBody: !0 === tt.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.qJ, tt)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else da.info("NetworkCapture not started because we are on localhost.");
          return bt
        }
        pn(tt) {
          return this._instance.config.disable_capture_url_hashes ? Bq(tt) : tt
        }
        mn(tt) {
          const jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Bq(tt) : this.pn(tt),
            bt = this._instance.config.mask_personal_data_properties ? [...MD, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(tt, jt) {
            if (!tt || !jt || !jt.length) return tt;
            const bt = tt.split("#"),
              dt = bt[1],
              qt = (bt[0] || "").split("?"),
              Kt = qt[1],
              Wt = qt[0],
              Dt = (Kt || "").split("&"),
              Qt = [];
            for (let Jt = 0; Dt.length > Jt; Jt++) {
              const tt = Dt[Jt].split("=");
              Jq(tt) && (jt.includes(tt[0]) ? Qt.push(tt[0] + "=<masked>") : Qt.push(Dt[Jt]))
            }
            let Ct = Wt;
            return null != Kt && (Ct += "?" + Qt.join("&")), null != dt && (Ct += "#" + dt), Ct
          }(jt, bt))
        }
        gn(tt) {
          const jt = this._instance.config.session_recording;
          if (jt.maskCapturedNetworkRequestFn) {
            var bt;
            const dt = jt.maskCapturedNetworkRequestFn({
              name: tt
            });
            return null !== (bt = null == dt ? void 0 : dt.name) && void 0 !== bt ? bt : null == dt ? void 0 : dt.url
          }
          if (jt.maskNetworkRequestFn) {
            const bt = jt.maskNetworkRequestFn({
              url: tt
            });
            return null == bt ? void 0 : bt.url
          }
          return tt
        }
        yn(tt) {
          try {
            return tt.rrwebMethod(), !0
          } catch (jt) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: tt.enqueuedAt || Date.now(),
              attempt: tt.attempt + 1,
              rrwebMethod: tt.rrwebMethod
            }) : da.warn("could not emit queued rrweb event.", jt, tt), !1
          }
        }
        Vt(tt, jt) {
          return this.yn(Ka((() => Da().addCustomEvent(tt, jt))))
        }
        bn() {
          var tt;
          return this.ae && !0 === (null === (tt = this._instance.config.session_recording) || void 0 === tt ? void 0 : tt.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(tt) {
          if (!this.bn()) return !1;
          try {
            const jt = Da();
            return !!jt && (jt.addCustomEvent("$json_ld", tt), this.bn())
          } catch (tt) {
            return !1
          }
        }
        kn() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var jt;
            return null === (jt = this._n) || void 0 === jt ? void 0 : jt.scan(tt)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !bq) return;
            const tt = new URL(bq.location.href),
              jt = this.mn(tt.origin + tt.pathname + tt.search);
            this.xn !== jt && (this.xn = jt, this.Vt("$url_changed", {
              href: jt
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
          return this.yn(Ka((() => Da().takeFullSnapshot())))
        }
        get In() {
          var tt, jt, bt;
          if ((null === (tt = this.re) || void 0 === tt ? void 0 : tt.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var dt;
            const tt = null === (dt = this._instance.config.session_recording) || void 0 === dt ? void 0 : dt.trigger_pending_buffer_interval_millis;
            return rq(tt) && Number.isFinite(tt) && tt >= 1e3 && 36e5 >= tt ? tt : 6e4
          }
          return null !== (jt = null === (bt = this._instance.config.session_recording) || void 0 === bt ? void 0 : bt.full_snapshot_interval_millis) && void 0 !== jt ? jt : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (tt = this._n) || void 0 === tt || tt.scan(), clearInterval(this.Tn), da.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var tt;
          this.Y.urlBlocked && (null === (tt = this._n) || void 0 === tt || tt.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), da.info("recording resumed"))
        }
        $n(tt, jt) {
          var bt;
          if ("event" === tt && this.Rn(), !this.ue && (null === (bt = this.re) || void 0 === bt ? void 0 : bt.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var dt, qt;
              const bt = "url" === tt ? XK : EK;
              null === (dt = this._instance.persistence) || void 0 === dt || dt.register({
                [bt]: this.sessionId
              }), null === (qt = this.re) || void 0 === qt || qt.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(tt + "_trigger_matched", {
                ["url" === tt ? "matchedUrl" : "matchedEvent"]: jt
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
          let jt;
          try {
            jt = pq(tt) ? tt : JSON.parse(tt)
          } catch (tt) {
            return void da.warn("persisted remote config for session recording is invalid and will be ignored", tt)
          }
          if (!this.isStarted && !this.Ue) {
            var bt;
            const dt = null !== (bt = jt.cache_timestamp) && void 0 !== bt ? bt : Date.now();
            if (Date.now() - dt > 36e5) return void da.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: dt,
              persistedConfig: tt
            })
          }
          return jt
        }
        On(tt, jt, bt) {
          this._instance.get_property(tt) && (jt(), bt())
        }
        start(tt) {
          var jt, bt;
          const dt = this.ne;
          if (!dt) return void da.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const tt = !1 !== this.de && !this.we;
            this.Ke(tt ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = tt, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: qt,
            windowId: Kt,
            sessionStartTimestamp: Wt
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = qt, this.je = Kt, this._sessionStartTimestamp = Wt, this.Ln(), null === (jt = this._instance.persistence) || void 0 === jt || jt.unregister("$debug_first_full_snapshot_timestamp"), (null == dt ? void 0 : dt.endpoint) && (this.oe = null == dt ? void 0 : dt.endpoint), this.re = 2 === (null == dt ? void 0 : dt.version) && (null == dt ? void 0 : dt.triggerGroups) && dt.triggerGroups.length > 0 ? new SD(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new OD(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(dt), null === (bt = this.Wt) || void 0 === bt || bt.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((tt, jt) => this.$n(tt, jt))), this.On(hK, (() => {
            this.overrideSampling()
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(hK)
          })), this.On(ZK, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(ZK)
          })), this.On(uK, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(uK)
          })), this.On(PK, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(PK)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Gq(bq, "beforeunload", this.Ze), Gq(bq, "pagehide", this.en), Gq(bq, "offline", this.nn), Gq(bq, "online", this.rn), Gq(qq, "visibilitychange", this.sn), !this.De && Vq(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Vq(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((tt, jt, bt) => {
              var dt;
              null === (dt = this.Ne) || void 0 === dt || dt.call(this), this.Ne = void 0, this.qe(tt, jt, bt)
            }))
          })) : Vq(this.Yt.on) || da.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), oq(this.Le) && (this.Le = this._instance.on("eventCaptured", (tt => {
            try {
              if ("$pageview" === tt.event) {
                const jt = (null == tt ? void 0 : tt.properties.$current_url) ? this.mn(tt.properties.$current_url) : "";
                if (!jt) return;
                this.Vt("$pageview", {
                  href: jt
                })
              }
            } catch (tt) {
              da.error("Could not add $pageview to rrweb session", tt)
            }
          }))), "active" === this.status && this.qt(tt || "recording_initialized"))
        }
        Fn() {
          var tt, jt, bt, dt, qt, Kt;
          null == bq || bq.removeEventListener("beforeunload", this.Ze), null == bq || bq.removeEventListener("pagehide", this.en), null == bq || bq.removeEventListener("offline", this.nn), null == bq || bq.removeEventListener("online", this.rn), null == qq || qq.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (tt = this.Le) || void 0 === tt || tt.call(this), this.Le = void 0, null === (jt = this.Wt) || void 0 === jt || jt.call(this), this.Wt = void 0, null === (bt = this.De) || void 0 === bt || bt.call(this), this.De = void 0, null === (dt = this.Fe) || void 0 === dt || dt.call(this), this.Fe = void 0, null === (qt = this.Ne) || void 0 === qt || qt.call(this), this.Ne = void 0, null === (Kt = this.re) || void 0 === Kt || Kt.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var tt, jt;
          null === (tt = this.Bn) || void 0 === tt || tt.stop(), this.ce = [], null === (jt = this._n) || void 0 === jt || jt.stop(), this._n = void 0, this.ae = !1;
          try {
            var bt;
            null === (bt = this.se) || void 0 === bt || bt.call(this)
          } catch (tt) {
            da.warn("could not stop rrweb", tt)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const tt = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            tt === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), da.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), da.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), da.info("stopped")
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
            var jt, bt;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (jt = Wa()) || void 0 === jt || null === (bt = jt.resetSnapshotCostState) || void 0 === bt || bt.call(jt), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(tt ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(tt) {
          let {
            preserveLogDedup: jt = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Iq(tt), this.Hn = tt, Iq(tt)) return void(jt || (this.Vn = void 0));
          if (this.Ue) return;
          const bt = `${this.sessionId}:${tt}`;
          bt !== this.Vn && (this.Vn = bt, da.info(`holding buffer: ${tt}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: tt = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, tt && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), da.info("discarded")
        }
        Qn(tt, jt, bt, dt, qt) {
          if (-1 === bt) return this.me += 1, void da.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Kt = {
            $snapshot_bytes: bt,
            $snapshot_data: jt,
            $session_id: dt,
            $window_id: qt
          };
          "disabled" !== this.status ? (this.Zn(tt, dt), this.Jn(Kt)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (tt) {
            this.Se || (this.Se = !0, da.error("could not track full snapshot cost", tt))
          }
        }
        Xn() {
          var tt, jt;
          const bt = null === (tt = Wa()) || void 0 === tt || null === (jt = tt.getLastSnapshotCost) || void 0 === jt ? void 0 : jt.call(tt);
          bt && bt !== this.Wn && (this.Wn = bt, 500 > bt.durationMs || da.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(bt.durationMs),
            stylesheetMs: Math.round(bt.stylesheetMs),
            nodeCount: bt.nodeCount,
            cssRuleCount: bt.cssRuleCount,
            nonDeferrableCssRuleCount: bt.nonDeferrableCssRuleCount,
            deferredStylesheetCount: bt.deferredStylesheetCount
          }))
        }
        Zn(tt, jt) {
          2 !== tt.type ? 3 === tt.type && (Iq(this.Te) || this.Te === jt || this.Re === jt || (this.Re = jt, da.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: jt
          }), this.jt())) : this.Te = jt
        }
        Yn(tt) {
          tt.counted && tt.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), tt.counted = !1, this.Ae = this.Ae.filter((jt => jt !== tt))
        }
        ti(tt, jt, bt) {
          tt.processed || tt.generation !== this.Oe || (tt.processed = !0, this.Qn(tt.event, jt, bt, tt.targetSessionId, tt.targetWindowId))
        }
        ei(tt) {
          try {
            let jt, bt = tt.event;
            if (tt.compressionEnabled) try {
              ({
                event: bt,
                size: jt
              } = Ba(tt.event))
            } catch (tt) {
              da.warn("could not process queued compression event - will use uncompressed event", tt)
            }
            Iq(jt) && (jt = HW(tt.event));
            try {
              this.ti(tt, bt, jt)
            } catch (tt) {
              da.warn("could not capture queued compression event", tt)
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
              da.warn("could not drain queued compression event", tt)
            }
          }))
        }
        ni(tt, jt, bt, dt) {
          var qt = this;
          const Wt = {
            event: tt,
            compressionEnabled: jt,
            targetSessionId: bt,
            targetWindowId: dt,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Wt), this.$e += 1;
          const Dt = (Qt = Kt((function*() {
            try {
              if (Wt.processed) return;
              let bt, dt;
              try {
                const qt = jt ? ia(tt) ? yield function(tt) {
                  return Ya.apply(this, arguments)
                }(tt): Ba(tt): {
                  event: tt,
                  size: HW(tt)
                };
                bt = qt.event, dt = qt.size
              } catch (jt) {
                da.warn("could not process queued compression event - will use uncompressed event", jt), bt = tt, dt = HW(tt)
              }
              qt.ti(Wt, bt, dt)
            } finally {
              qt.Yn(Wt)
            }
          })), function() {
            return Qt.apply(this, arguments)
          });
          var Qt;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Dt) : Dt()
        }
        onRRwebEmit(tt) {
          var jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !tt || !pq(tt)) return;
          if (4 === tt.type) {
            const jt = this.mn(tt.data.href);
            if (this.xn = jt, !jt) return;
            tt.data.href = jt
          } else this.Sn();
          if (null === (jt = this.re) || void 0 === jt || jt.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((tt, jt) => this.$n(tt, jt))), this.Y.urlBlocked && (5 !== (Jt = tt).type || "recording paused" !== Jt.data.tag)) return;
          2 === tt.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Vt = this.Bn) || void 0 === Vt || Vt.reset(), null === (pt = this._instance.persistence) || void 0 === pt || pt.register_once({
            $debug_first_full_snapshot_timestamp: tt.timestamp
          }, void 0));
          const It = 2 === tt.type && (null === (bt = this.re) || void 0 === bt ? void 0 : bt.hasPendingTriggers(this.sessionId));
          It && this.ii();
          const Tt = this.Bn ? this.Bn.throttleMutations(tt) : tt;
          if (!Tt) return void(!0 === this.de && this.he++);
          const nt = function(tt) {
              const jt = tt;
              if (jt && pq(jt) && 6 === jt.type && pq(jt.data) && "rrweb/console@1" === jt.data.plugin) {
                jt.data.payload.payload.length > 10 && (jt.data.payload.payload = jt.data.payload.payload.slice(0, 10), jt.data.payload.payload.push("...[truncated]"));
                const bt = [];
                for (let tt = 0; jt.data.payload.payload.length > tt; tt++) bt.push(jt.data.payload.payload[tt] && jt.data.payload.payload[tt].length > 2e3 ? jt.data.payload.payload[tt].slice(0, 2e3) + "...[truncated]" : jt.data.payload.payload[tt]);
                return jt.data.payload.payload = bt, tt
              }
              return tt
            }(Tt),
            ot = function(tt) {
              return Oa(tt) ? tt.data.payload : null
            }(nt),
            rt = function(tt) {
              return Sa(tt) ? tt.data.payload : null
            }(nt),
            it = function(tt) {
              return va(tt) ? tt.data.payload : null
            }(nt);
          ot || rt ? (null == ot ? void 0 : ot.lastActivityTimestamp) && (nt.timestamp = ot.lastActivityTimestamp) : (null == it ? void 0 : it.sessionId) || this.ri(nt);
          const Rt = null !== (dt = null !== (qt = null !== (Kt = null == ot ? void 0 : ot.currentSessionId) && void 0 !== Kt ? Kt : null == rt ? void 0 : rt.nextSessionId) && void 0 !== qt ? qt : null == it ? void 0 : it.sessionId) && void 0 !== dt ? dt : this.Xt,
            zt = null !== (Wt = null !== (Dt = null !== (Qt = null == ot ? void 0 : ot.currentWindowId) && void 0 !== Qt ? Qt : null == rt ? void 0 : rt.nextWindowId) && void 0 !== Dt ? Dt : null == it ? void 0 : it.windowId) && void 0 !== Wt ? Wt : this.je;
          if (!0 === this.de && ! function(tt) {
              return va(tt) || Oa(tt) || Sa(tt)
            }(nt)) return void(function(tt) {
            return 2 === tt.type || 4 === tt.type || 3 === tt.type && 9 !== tt.data.source
          }(nt) && this.he++);
          2 === nt.type && (this.he = 0), it && (nt.timestamp = it.lastActivityTimestamp + it.threshold);
          const lt = this.ae;
          this.ae = !0, It ? this.kn(!0) : lt || this.kn();
          const Bt = null === (Ct = this._instance.config.session_recording.compress_events) || void 0 === Ct || Ct;
          if (5 === nt.type && "$json_ld" === nt.data.tag) {
            let jt;
            try {
              jt = bq ? this.mn(bq.location.href) : void 0
            } catch (tt) {}
            nt.data.href = jt
          }
          if (this.$e > 0 || Bt && ia(nt)) return void this.ni(nt, Bt, Rt, zt);
          const {
            event: Yt,
            size: Nt
          } = Bt ? Ba(nt) : {
            event: nt,
            size: HW(nt)
          };
          this.Qn(nt, Yt, Nt, Rt, zt)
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
          }) : WW
        }
        log(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var bt;
          null === (bt = this._instance.sessionRecording) || void 0 === bt || bt.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: jt,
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
            const jt = null == bq || null === (tt = bq.location) || void 0 === tt ? void 0 : tt.href;
            if (!jt) return;
            const bt = this.mn(jt);
            if (!bt) return;
            return new URL(bt).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((tt => 5 === (null == tt ? void 0 : tt.type) && !Oa(tt) && !Sa(tt)))
        }
        li() {
          var tt, jt;
          return null !== (tt = null === (jt = this.re) || void 0 === jt ? void 0 : jt.getPendingTriggerConditions(this.sessionId)) && void 0 !== tt ? tt : []
        }
        ui(tt) {
          if ("buffering" !== tt) return Iq(this.ci) || this._instance.register_for_session({
            [AK]: []
          }), void(this.ci = void 0);
          const jt = this.li();
          if (0 === jt.length) return Iq(this.ci) || this._instance.register_for_session({
            [AK]: []
          }), void(this.ci = void 0);
          const bt = jt.join(", "),
            dt = `${this.sessionId}:${bt}`;
          dt !== this.ci && (this.ci = dt, this._instance.register_for_session({
            [AK]: jt
          }), da.info(`buffering: ${bt}`))
        }
        di() {
          var tt;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.hi) && TD.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, TD.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const tt = TD.Dt(this.an);
          TD.Pt(this.an), pq(tt) && Jq(tt.data) && 0 !== tt.data.length && Jq(tt.sizes) && tt.sizes.length === tt.data.length && rq(tt.size) && tt.sessionId === this.Xt && tt.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = tt))
        }
        Ye() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var jt;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (tt && this.fi(), this.Rt);
          const bt = this.Rt;
          null === (jt = this.re) || void 0 === jt || jt.ensureSamplingDecision(this.sessionId);
          const qt = this.Ge(),
            Kt = this.status;
          if (this.ui(Kt), "buffering" === Kt || "paused" === Kt || "disabled" === Kt || qt) return !tt || "active" !== Kt && "sampled" !== Kt || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== bt) return this.Rt;
          if (bt.data.length > 0) {
            var Wt;
            const tt = this.oi();
            sW(bt).forEach((jt => {
              try {
                var bt;
                null === (bt = this.Be) || void 0 === bt || bt.trackSize(jt.sessionId, jt.size), this.mi(dt(dt(dt(dt({
                  $snapshot_bytes: jt.size,
                  $snapshot_data: jt.data,
                  $session_id: jt.sessionId,
                  $window_id: jt.windowId,
                  $lib: nD.LIB_NAME,
                  $lib_version: nD.LIB_VERSION,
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
                da.warn("could not capture snapshot chunk - skipping it", tt)
              }
            })), Iq(this.pi) || (TD.Pt(this.an), this.pi = void 0), null === (Wt = this.re) || void 0 === Wt || Wt.onFlushComplete()
          }
          return this.tn()
        }
        Jn(tt) {
          var jt;
          const bt = 2 + ((null === (jt = this.Rt) || void 0 === jt ? void 0 : jt.data.length) || 0),
            dt = tt.$session_id,
            qt = this.Rt.sessionId !== dt;
          if (qt || !0 !== this.de && !this.ge && this.Rt.size + tt.$snapshot_bytes + bt > 943718.4) {
            const jt = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== jt) return;
            qt && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = dt, this.Rt.windowId = tt.$window_id
          }
          this.ge && (this.be || this.Rt.size + tt.$snapshot_bytes + bt > 943718.4) ? this.be = !0 : (this.Rt.size += tt.$snapshot_bytes, this.Rt.data.push(tt.$snapshot_data), this.Rt.sizes.push(tt.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var tt, jt;
          const bt = null === (tt = this.Rt) || void 0 === tt ? void 0 : tt.data[(null === (jt = this.Rt) || void 0 === jt ? void 0 : jt.data.length) - 1];
          return bt ? bt.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let tt = -1;
          for (let jt = this.Rt.data.length - 1; jt >= 0; jt--)
            if (4 === this.Rt.data[jt].type) {
              tt = jt;
              break
            } return 0 > tt ? this.tn() : (this.Rt.data = this.Rt.data.slice(tt), this.Rt.sizes = this.Rt.sizes.slice(tt), this.Rt.size = this.Rt.sizes.reduce(((tt, jt) => tt + jt), 0), this.Rt)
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
        qt(tt, jt) {
          this._instance.register_for_session({
            [KW]: tt
          }), da.info(tt.replace("_", " "), jt), "session_id_changed" !== tt && this.Vt("$recording_started", dt({
            reason: tt
          }, jt))
        }
        gi(tt) {
          var jt;
          return 3 === tt.type && -1 !== qa.indexOf(null === (jt = tt.data) || void 0 === jt ? void 0 : jt.source)
        }
        ri(tt) {
          const jt = this.gi(tt);
          jt || !0 === this.de || tt.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: tt.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: bt,
            sessionId: dt
          } = this.Yt.checkAndGetSessionAndWindowId(!jt, tt.timestamp);
          let qt = !1;
          if (jt && (this.le = tt.timestamp, this.de)) {
            const jt = "unknown" === this.de;
            this.de = !1, jt || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: tt.type
            }), qt = !0)
          }
          const Kt = this.Xt !== dt,
            Wt = this.je !== bt;
          if (this.je = bt, this.Xt = dt, Kt || Wt) {
            const tt = Kt && !1 !== this.de;
            tt && (this.de = "unknown"), this.He(tt)
          } else if (jt && this.Rn(), qt) {
            var Dt;
            const tt = ["sampled", "active"].includes(this.status) || (null === (Dt = this.re) || void 0 === Dt ? void 0 : Dt.hasPendingTriggers(this.sessionId));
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
            [dW]: this.yi,
            [qW]: this._e
          }
        }
        get yi() {
          var tt, jt, bt;
          return !!this.se && (null === (tt = null === (jt = Da()) || void 0 === jt || null === (bt = jt.isRecording) || void 0 === bt ? void 0 : bt.call(jt)) || void 0 === tt || tt)
        }
        Dn() {
          var tt;
          if (this.se) return;
          this._e = !0;
          const jt = {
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
            bt = this._instance.config.session_recording;
          for (const [Jt, Vt] of Object.entries(bt || {}))
            if (Jt in jt)
              if ("maskInputOptions" === Jt) jt.maskInputOptions = dt({
                password: !0
              }, Vt);
              else if ("sampling" === Jt) {
            const tt = null != Vt ? Vt : {},
              bt = {};
            Iq(tt.mousemove) || (bt.mousemove = tt.mousemove), Iq(tt.mouseInteraction) || (bt.mouseInteraction = tt.mouseInteraction), jt.sampling = bt
          } else jt[Jt] = Vt;
          var qt, Kt, Wt, Dt;
          !0 === (null == bt ? void 0 : bt.captureJsonLd) && !0 !== jt.slimDOMOptions && "all" !== jt.slimDOMOptions && (jt.slimDOMOptions = dt(dt({}, jt.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (jt.recordCanvas = !0, jt.sampling = dt(dt({}, jt.sampling), {}, {
            canvas: this.dn.fps
          }), jt.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, jt.canvasResolutionScale = this.cn, jt.canvasMasking = {
            configured: () => {
              var tt;
              return Vq(null === (tt = this._instance.config.session_recording) || void 0 === tt || null === (tt = tt.canvasCapture) || void 0 === tt ? void 0 : tt.maskRegionsFn)
            },
            regionsFn: tt => {
              var jt;
              const bt = null === (jt = this._instance.config.session_recording) || void 0 === jt || null === (jt = jt.canvasCapture) || void 0 === jt ? void 0 : jt.maskRegionsFn;
              if (Vq(bt)) try {
                var dt;
                return null !== (dt = bt(tt)) && void 0 !== dt ? dt : null
              } catch (tt) {
                return this.Ie || (this.Ie = !0, da.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", tt)), null
              }
            }
          }), this.ln && (jt.maskAllInputs = null === (qt = this.ln.maskAllInputs) || void 0 === qt || qt, jt.maskTextSelector = null !== (Kt = this.ln.maskTextSelector) && void 0 !== Kt ? Kt : void 0, jt.blockSelector = null !== (Wt = this.ln.blockSelector) && void 0 !== Wt ? Wt : void 0, jt.maskAllElementAttributes = null !== (Dt = this.ln.maskAllElementAttributes) && void 0 !== Dt && Dt), jt.maskAllElementAttributes && jt.maskAttributeFn && (jt.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, da.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Qt = Da();
          if (!Qt) return void da.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (tt = this.Bn) && void 0 !== tt ? tt : new pD(Qt, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (tt, jt) => {
              const bt = `Too many mutations on node '${tt}'. Rate limiting. This could be due to SVG animations or something similar`;
              da.info(bt, {
                node: jt
              }), this.log("[SessionRecording] " + bt, "warn")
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
          const Ct = this.vn();
          if (this.se = Qt(dt(dt({
              emit: tt => {
                this.onRRwebEmit(tt)
              },
              plugins: Ct,
              errorHandler: (tt, jt) => "rrweb" === jt && (this.Me || (this.Me = !0, da.error("rrweb internal error - recording will continue but may be incomplete", tt)), !0)
            }, jt), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void da.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == bt ? void 0 : bt.captureJsonLd) && qq && (null == bq ? void 0 : bq.MutationObserver) && !this._n && (this._n = function(tt, jt, bt) {
            const dt = new WeakMap,
              qt = bt.getCaptureState || (() => !0);
            let Kt = HD;
            const Wt = function(tt, jt) {
                const bt = jt.attributeFilter;
                return jt.maskAllElementAttributes || jt.maskAttributeFn || (null == bt ? void 0 : bt.length) && !bt.includes("id") ? mD : bt => {
                  const dt = tt.getElementById(bt);
                  return !!dt && "SCRIPT" !== dt.nodeName && (!jt.isRecordedElement || jt.isRecordedElement(dt)) && !ta(dt, jt.blockClass, jt.blockSelector)
                }
              }(tt, bt),
              Dt = jt => {
                try {
                  const Dt = qt();
                  if (!Kt || !1 === Dt || !jt.isConnected || jt.ownerDocument !== tt || function(tt, jt) {
                      return ta(tt, jt.blockClass, jt.blockSelector) || ta(tt, jt.maskTextClass, jt.maskTextSelector)
                    }(jt, bt)) return;
                  const Qt = function(tt) {
                    let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD,
                      bt = arguments.length > 2 ? arguments[2] : void 0;
                    if (!tt || tt.length > HD) return null;
                    try {
                      const dt = JSON.parse(tt),
                        qt = {
                          maskUrl: bt,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Kt = Jq(dt) ? dt.map((tt => fD(tt, jt, qt))) : fD(dt, jt, qt);
                      if (qt.exceeded || nq(Kt) || Jq(Kt) && (!Kt.length || Kt.some(nq))) return null;
                      const Wt = JSON.stringify(Kt);
                      return Wt.length > 2e4 ? null : [Kt, Wt]
                    } catch (tt) {
                      return null
                    }
                  }(jt.text, Wt, bt.maskUrl);
                  if (!Qt) return void dt.delete(jt);
                  const [Ct, Jt] = Qt;
                  if (nq(Dt)) return void dt.set(jt, Jt);
                  if (dt.get(jt) !== Jt) {
                    if (Jt.length > Kt) return void(Kt = 0);
                    bt.emit(Ct) && (dt.set(jt, Jt), Kt -= Jt.length)
                  }
                } catch (tt) {
                  return
                }
              };
            try {
              const bt = new jt((tt => {
                try {
                  if (!Kt || !1 === qt()) return;
                  const jt = tt => {
                    for (const jt of ja(tt)) Dt(jt)
                  };
                  for (const bt of tt)
                    if ("childList" === bt.type) wD(bt.target) && Dt(bt.target), bt.addedNodes.forEach(jt);
                    else if ("characterData" === bt.type) {
                    const tt = bt.target.parentNode;
                    tt && wD(tt) && Dt(tt)
                  } else "attributes" === bt.type && wD(bt.target) && Dt(bt.target)
                } catch (tt) {
                  return
                }
              }));
              return bt.observe(tt, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Kt && !1 !== qt() && ja(tt.documentElement).forEach((tt => {
                    jt && dt.delete(tt), Dt(tt)
                  }))
                },
                stop: () => bt.disconnect()
              }
            } catch (tt) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(qq, bq.MutationObserver, {
            maskUrl: tt => this.mn(tt),
            attributeFilter: jt.attributeFilter,
            blockClass: jt.blockClass,
            blockSelector: jt.blockSelector,
            isRecordedElement: tt => Qt.mirror.getId(tt) > 0,
            maskAllElementAttributes: jt.maskAllElementAttributes,
            maskAttributeFn: jt.maskAttributeFn,
            maskTextClass: jt.maskTextClass,
            maskTextSelector: jt.maskTextSelector,
            getCaptureState: () => {
              var tt;
              return !0 !== (null === (tt = this._instance.config.session_recording) || void 0 === tt ? void 0 : tt.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: tt => this.wn(tt)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = iq(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: jt,
            activePlugins: Ct.map((tt => null == tt ? void 0 : tt.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(tt, jt) {
          return this.Vt(tt, jt)
        }
      };
      Dq.__PosthogExtensions__ = Dq.__PosthogExtensions__ || {}, Dq.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: tt => ({
          name: "rrweb/console@1",
          observer: jq,
          options: tt
        }),
        getRecordNetworkPlugin: tt => ({
          name: "rrweb/network@1",
          observer: xK,
          options: tt
        })
      }, Dq.__PosthogExtensions__.rrweb = {
        record: xd,
        version: "v2",
        wasMaxDepthReached: () => bb,
        resetMaxDepthState() {
          bb = !1, jb = !1
        },
        getLastSnapshotCost: () => Zt,
        getMutationCost: () => dt({}, Et),
        getDeferredStylesheetStats: () => dt({}, Ft),
        getDiscardedDurationSamples: () => ct,
        getObserverInitFailures: () => kb.size ? Array.from(kb) : void 0,
        resetSnapshotCostState() {
          Ut = 0, Gt = 0, xt = 0, Ht = 0, ct = 0, ht = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Zt = null, Pt = null, ut = [], gt = 0, Xt = 0, Et = {
            slowestBatchMs: 0
          }, Ft = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Dq.__PosthogExtensions__.initSessionRecording = (tt, jt) => new Ma(tt, jt)
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);