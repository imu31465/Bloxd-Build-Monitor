export const id = 70;
export const ids = [70];
export const modules = {
  40939: () => {
    ! function() {
      function ff(tf) {
        return (ff = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
          return typeof ff
        } : function(ff) {
          return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
        })(tf)
      }

      function tf(tf, If, bf) {
        return (If = function(tf) {
          var If = function(tf) {
            if ("object" != ff(tf) || !tf) return tf;
            var If = tf[Symbol.toPrimitive];
            if (void 0 !== If) {
              var bf = If.call(tf, "string");
              if ("object" != ff(bf)) return bf;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(tf)
          }(tf);
          return "symbol" == ff(If) ? If : If + ""
        }(If)) in tf ? Object.defineProperty(tf, If, {
          value: bf,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : tf[If] = bf, tf
      }

      function If(ff, tf) {
        var If = Object.keys(ff);
        if (Object.getOwnPropertySymbols) {
          var bf = Object.getOwnPropertySymbols(ff);
          tf && (bf = bf.filter((function(tf) {
            return Object.getOwnPropertyDescriptor(ff, tf).enumerable
          }))), If.push.apply(If, bf)
        }
        return If
      }

      function bf(ff) {
        for (var bf = 1; arguments.length > bf; bf++) {
          var ef = null != arguments[bf] ? arguments[bf] : {};
          bf % 2 ? If(Object(ef), !0).forEach((function(If) {
            tf(ff, If, ef[If])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(ef)) : If(Object(ef)).forEach((function(tf) {
            Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(ef, tf))
          }))
        }
        return ff
      }

      function ef(ff, tf, If, bf, ef, Lf, nf) {
        try {
          var Ef = ff[Lf](nf),
            af = Ef.value
        } catch (ff) {
          return void If(ff)
        }
        Ef.done ? tf(af) : Promise.resolve(af).then(bf, ef)
      }

      function Lf(ff) {
        return function() {
          var tf = this,
            If = arguments;
          return new Promise((function(bf, Lf) {
            var nf = ff.apply(tf, If);

            function Ef(ff) {
              ef(nf, bf, Lf, Ef, af, "next", ff)
            }

            function af(ff) {
              ef(nf, bf, Lf, Ef, af, "throw", ff)
            }
            Ef(void 0)
          }))
        }
      }
      const nf = ["type"];
      var Ef = function(ff) {
          return ff[ff.DomContentLoaded = 0] = "DomContentLoaded", ff[ff.Load = 1] = "Load", ff[ff.FullSnapshot = 2] = "FullSnapshot", ff[ff.IncrementalSnapshot = 3] = "IncrementalSnapshot", ff[ff.Meta = 4] = "Meta", ff[ff.Custom = 5] = "Custom", ff[ff.Plugin = 6] = "Plugin", ff
        }({}),
        af = function(ff) {
          return ff[ff.Mutation = 0] = "Mutation", ff[ff.MouseMove = 1] = "MouseMove", ff[ff.MouseInteraction = 2] = "MouseInteraction", ff[ff.Scroll = 3] = "Scroll", ff[ff.ViewportResize = 4] = "ViewportResize", ff[ff.Input = 5] = "Input", ff[ff.TouchMove = 6] = "TouchMove", ff[ff.MediaInteraction = 7] = "MediaInteraction", ff[ff.StyleSheetRule = 8] = "StyleSheetRule", ff[ff.CanvasMutation = 9] = "CanvasMutation", ff[ff.Font = 10] = "Font", ff[ff.Log = 11] = "Log", ff[ff.Drag = 12] = "Drag", ff[ff.StyleDeclaration = 13] = "StyleDeclaration", ff[ff.Selection = 14] = "Selection", ff[ff.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ff[ff.CustomElement = 16] = "CustomElement", ff
        }({}),
        df = function(ff) {
          return ff[ff.MouseUp = 0] = "MouseUp", ff[ff.MouseDown = 1] = "MouseDown", ff[ff.Click = 2] = "Click", ff[ff.ContextMenu = 3] = "ContextMenu", ff[ff.DblClick = 4] = "DblClick", ff[ff.Focus = 5] = "Focus", ff[ff.Blur = 6] = "Blur", ff[ff.TouchStart = 7] = "TouchStart", ff[ff.TouchMove_Departed = 8] = "TouchMove_Departed", ff[ff.TouchEnd = 9] = "TouchEnd", ff[ff.TouchCancel = 10] = "TouchCancel", ff
        }({}),
        sf = function(ff) {
          return ff[ff.Mouse = 0] = "Mouse", ff[ff.Pen = 1] = "Pen", ff[ff.Touch = 2] = "Touch", ff
        }({}),
        Df = function(ff) {
          return ff[ff["2D"] = 0] = "2D", ff[ff.WebGL = 1] = "WebGL", ff[ff.WebGL2 = 2] = "WebGL2", ff
        }({}),
        zf = function(ff) {
          return ff[ff.Play = 0] = "Play", ff[ff.Pause = 1] = "Pause", ff[ff.Seeked = 2] = "Seeked", ff[ff.VolumeChange = 3] = "VolumeChange", ff[ff.RateChange = 4] = "RateChange", ff
        }({}),
        uf = function(ff) {
          return ff[ff.Document = 0] = "Document", ff[ff.DocumentType = 1] = "DocumentType", ff[ff.Element = 2] = "Element", ff[ff.Text = 3] = "Text", ff[ff.CDATA = 4] = "CDATA", ff[ff.Comment = 5] = "Comment", ff
        }({});

      function Xf(ff, tf) {
        return -1 !== ff.indexOf(tf)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var of = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${of.source}`, "i"), new RegExp(of.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Cf = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        wf = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Uf = {};

      function Jf(ff) {
        if (Uf[ff]) return Uf[ff];
        const tf = function(ff) {
            var tf, If;
            const bf = null === (tf = globalThis) || void 0 === tf || null === (tf = tf.Zone) || void 0 === tf || null === (If = tf.__symbol__) || void 0 === If ? void 0 : If.call(tf, ff);
            return bf && globalThis[bf] ? globalThis[bf] : void 0
          }(ff) || globalThis[ff],
          If = tf.prototype,
          bf = ff in Cf ? Cf[ff] : void 0,
          ef = Boolean(bf && bf.every((ff => {
            var tf;
            return Boolean(null === (tf = Object.getOwnPropertyDescriptor(If, ff)) || void 0 === tf || null === (tf = tf.get) || void 0 === tf ? void 0 : tf.toString().includes("[native code]"))
          }))),
          Lf = ff in wf ? wf[ff] : void 0,
          nf = Boolean(Lf && Lf.every((ff => {
            var tf;
            return "function" == typeof If[ff] && (null === (tf = If[ff]) || void 0 === tf ? void 0 : tf.toString().includes("[native code]"))
          })));
        if (ef && nf) return Uf[ff] = tf.prototype, tf.prototype;
        const Ef = document.createElement("iframe");
        Ef.style.display = "none";
        let af = !1;
        try {
          document.body.appendChild(Ef);
          const bf = Ef.contentWindow;
          if (!bf) return tf.prototype;
          const ef = bf[ff].prototype;
          return ef ? (Xf(df = navigator.userAgent, "AppleWebKit") && !Xf(df, "Chrome") && (Ef.classList.add("rr-block", "ph-no-capture"), Ef.setAttribute("__rrwebUntaintedPrototype", ff), af = !0), Uf[ff] = ef) : If
        } catch (ff) {
          return If
        } finally {
          !af && Ef.parentNode && document.body.removeChild(Ef)
        }
        var df
      }
      var rf = Object.create(null);

      function Tf(ff, tf, If) {
        var bf;
        const ef = rf[ff],
          Lf = ef[If];
        if (Lf) return Lf.call(tf);
        const nf = Jf(ff),
          Ef = null === (bf = Object.getOwnPropertyDescriptor(nf, If)) || void 0 === bf ? void 0 : bf.get;
        return Ef ? (ef[If] = Ef, Ef.call(tf)) : tf[If]
      }
      rf.Node = Object.create(null), rf.ShadowRoot = Object.create(null), rf.MutationObserver = Object.create(null), rf.Element = Object.create(null);
      var Of, kf = {};

      function Kf(ff, tf, If) {
        const bf = `${ff}.${String(If)}`;
        if (kf[bf]) return kf[bf].bind(tf);
        const ef = Jf(ff)[If];
        return "function" != typeof ef ? tf[If] : (kf[bf] = ef, ef.bind(tf))
      }

      function lf() {
        return Jf("MutationObserver").constructor
      }

      function Bf(ff, tf, If) {
        try {
          if (!(tf in ff)) return () => {};
          const bf = ff[tf],
            ef = {
              next: bf
            },
            Lf = If((function() {
              for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
              return ef.next.apply(this, tf)
            }));
          return "function" == typeof Lf && (Lf.prototype = Lf.prototype || {}, Object.defineProperties(Lf, {
            __rrweb_original__: {
              enumerable: !1,
              value: bf
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: ef
            }
          })), ff[tf] = Lf, () => {
            if (ff[tf] === Lf) return void(ff[tf] = ef.next);
            const If = ff => {
              var tf;
              return "function" == typeof ff ? null !== (tf = ff.__rrweb_layer__) && void 0 !== tf ? tf : ff.__posthog_layer__ : void 0
            };
            let bf = ff[tf],
              nf = If(bf);
            for (; nf;) {
              if (nf.next === Lf) return void(nf.next = ef.next);
              bf = nf.next, nf = If(bf)
            }
          }
        } catch (ff) {
          return () => {}
        }
      }
      var Qf = {
        childNodes: ff => Tf("Node", ff, "childNodes"),
        parentNode: ff => Tf("Node", ff, "parentNode"),
        parentElement: ff => Tf("Node", ff, "parentElement"),
        textContent: ff => Tf("Node", ff, "textContent"),
        isConnected(ff) {
          if (void 0 === Of) {
            var tf;
            const ff = null === (tf = Object.getOwnPropertyDescriptor(Jf("Node"), "isConnected")) || void 0 === tf ? void 0 : tf.get;
            Of = (null == ff ? void 0 : ff.toString().includes("[native code]")) ? ff : null
          }
          return null == Of ? void 0 : Of.call(ff)
        },
        contains: (ff, tf) => Kf("Node", ff, "contains")(tf),
        getRootNode: ff => Kf("Node", ff, "getRootNode")(),
        host: ff => ff && "host" in ff ? Tf("ShadowRoot", ff, "host") : null,
        styleSheets: ff => ff.styleSheets,
        shadowRoot: ff => ff && "shadowRoot" in ff ? Tf("Element", ff, "shadowRoot") : null,
        querySelector: (ff, tf) => Kf("Element", ff, "querySelector")(tf),
        querySelectorAll: (ff, tf) => Kf("Element", ff, "querySelectorAll")(tf),
        mutationObserver: lf,
        patch: Bf
      };

      function Yf() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ff) {}
        return Date.now()
      }
      var Af = 0,
        Sf = 0;

      function Vf() {
        Af += 1
      }

      function jf() {
        return Af
      }

      function Rf(ff, tf) {
        return (tf !== Af || ff > 6e4) && (Sf += 1, !0)
      }
      var Pf = 0,
        yf = 0,
        mf = 0,
        hf = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        vf = null,
        Nf = null,
        Gf = [],
        Zf = 0,
        xf = 0,
        Mf = {
          slowestBatchMs: 0
        },
        Wf = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function qf(ff) {
        var tf;
        (Pf += 1) > 1 || (hf = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Gf = [], Zf = 0, Nf = (tf = ff) && tf > 0 ? tf : null, yf = Yf(), mf = Af)
      }

      function gf() {
        return 0 === Pf ? vf || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Pf -= 1) > 0 ? hf : (hf.durationMs = Yf() - yf, hf.deferredStylesheetCount = Zf, Wf.deferredCount += Zf, Nf = null, Rf(hf.durationMs, mf) ? hf : vf = hf)
      }

      function pf(ff, tf, If) {
        let bf = ff.length;
        if (If >= 32) return bf;
        for (let ef = 0; ff.length > ef; ef++) {
          const Lf = ff[ef];
          try {
            const ff = Lf.cssRules;
            if (ff && ff.length) bf += pf(ff, tf, If + 1);
            else if (tf && Lf.styleSheet) {
              const ff = Lf.styleSheet;
              if (!tf.has(ff)) {
                tf.add(ff);
                const ef = ff.rules || ff.cssRules;
                ef && (bf += pf(ef, tf, If + 1))
              }
            }
          } catch (ff) {}
        }
        return bf
      }

      function Ff(ff) {
        if (0 === Pf) return;
        const tf = pf(ff, null, 0);
        hf.cssRuleCount += tf, xf > 0 && (hf.nonDeferrableCssRuleCount += tf)
      }

      function Hf(ff) {
        xf += 1;
        try {
          return ff()
        } finally {
          xf -= 1
        }
      }

      function ft(ff) {
        Pf > 0 && (hf.stylesheetMs += ff)
      }

      function tt(ff) {
        if (0 === Pf || null === Nf) return !1;
        const tf = hf.cssRuleCount - hf.nonDeferrableCssRuleCount;
        return tf >= Nf || tf + function(ff) {
          try {
            const tf = ff && (ff.rules || ff.cssRules);
            if (!tf) return 0;
            const If = new WeakSet;
            return If.add(ff), pf(tf, If, 0)
          } catch (ff) {
            return 0
          }
        }(ff) > Nf
      }

      function It() {
        const ff = Gf;
        return Gf = [], ff
      }

      function bt() {
        Wf.failedCount += 1
      }

      function et(ff) {
        ff > 0 && (Wf.abandonedCount += ff)
      }

      function Lt(ff) {
        return Lt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
          return typeof ff
        } : function(ff) {
          return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
        }, Lt(ff)
      }

      function nt(ff, tf, If) {
        return (tf = function(ff) {
          var tf = function(ff) {
            if ("object" != Lt(ff) || !ff) return ff;
            var tf = ff[Symbol.toPrimitive];
            if (void 0 !== tf) {
              var If = tf.call(ff, "string");
              if ("object" != Lt(If)) return If;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ff)
          }(ff);
          return "symbol" == Lt(tf) ? tf : tf + ""
        }(tf)) in ff ? Object.defineProperty(ff, tf, {
          value: If,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ff[tf] = If, ff
      }

      function Et(ff) {
        return ff.nodeType === ff.ELEMENT_NODE
      }

      function dt(ff) {
        const tf = ff && "host" in ff && "mode" in ff && Qf.host(ff) || null;
        return Boolean(tf && "shadowRoot" in tf && Qf.shadowRoot(tf) === ff)
      }

      function ct(ff) {
        return "[object ShadowRoot]" === {}.toString.call(ff)
      }

      function st(ff) {
        return ff.includes(" background-clip: text;") && !ff.includes(" -webkit-background-clip: text;") && (ff = ff.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ff
      }

      function Dt(ff) {
        const {
          cssText: tf
        } = ff;
        if (3 > tf.split('"').length) return tf;
        const If = ["@import", `url(${JSON.stringify(ff.href)})`];
        return "" === ff.layerName ? If.push("layer") : ff.layerName && If.push(`layer(${ff.layerName})`), ff.supportsText && If.push(`supports(${ff.supportsText})`), ff.media.length && If.push(ff.media.mediaText), If.join(" ") + ";"
      }
      var zt = 0;

      function ut(ff) {
        const tf = 0 === zt,
          If = tf ? Yf() : 0;
        zt += 1;
        try {
          const tf = ff.rules || ff.cssRules;
          if (!tf) return null;
          Ff(tf);
          let If = ff.href;
          return !If && ff.ownerNode && (If = ff.ownerNode.baseURI), st(Array.from(tf, (ff => Xt(ff, If))).join(""))
        } catch (ff) {
          return null
        } finally {
          zt -= 1, tf && ft(Yf() - If)
        }
      }

      function Xt(ff, tf) {
        if (Ct(ff)) {
          let tf;
          try {
            tf = ut(ff.styleSheet) || Dt(ff)
          } catch (If) {
            tf = ff.cssText
          }
          try {
            var If;
            if (tf && (null === (If = ff.styleSheet) || void 0 === If ? void 0 : If.href)) return Vt(tf, ff.styleSheet.href)
          } catch (ff) {}
          return tf
        } {
          let If = ff.cssText;
          return wt(ff) && ff.selectorText.includes(":") && (If = ot(If)), tf ? Vt(If, tf) : If
        }
      }

      function ot(ff) {
        return ff.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Ct(ff) {
        return "styleSheet" in ff
      }

      function wt(ff) {
        return "selectorText" in ff
      }
      var Ut = /^-?[A-Za-z_][\w-]*$/,
        Jt = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var rt = class {
        constructor() {
          nt(this, "idNodeMap", new Map), nt(this, "nodeMetaMap", new WeakMap)
        }
        getId(ff) {
          var tf, If;
          return ff && null !== (tf = null === (If = this.getMeta(ff)) || void 0 === If ? void 0 : If.id) && void 0 !== tf ? tf : -1
        }
        Ey(ff) {
          return this.idNodeMap.get(ff) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ff) {
          return this.nodeMetaMap.get(ff) || null
        }
        removeNodeFromMap(ff) {
          const tf = this.getId(ff);
          if (this.idNodeMap.delete(tf), ff.childNodes && ff.childNodes.forEach((ff => this.removeNodeFromMap(ff))), Et(ff)) {
            const tf = Qf.shadowRoot(ff);
            tf && this.removeNodeFromMap(tf), "IFRAME" === ff.nodeName && ff.contentDocument && this.removeNodeFromMap(ff.contentDocument)
          }
        }
        has(ff) {
          return this.idNodeMap.has(ff)
        }
        hasNode(ff) {
          return this.nodeMetaMap.has(ff)
        }
        add(ff, tf) {
          this.idNodeMap.set(tf.id, ff), this.nodeMetaMap.set(ff, tf)
        }
        replace(ff, tf) {
          const If = this.Ey(ff);
          if (If) {
            const ff = this.nodeMetaMap.get(If);
            ff && this.nodeMetaMap.set(tf, ff)
          }
          this.idNodeMap.set(ff, tf)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Tt(ff) {
        let {
          element: tf,
          maskInputOptions: If,
          tagName: bf,
          type: ef,
          value: Lf,
          maskInputFn: nf
        } = ff, Ef = Lf || "";
        const af = ef && Ot(ef);
        return (If[bf.toLowerCase()] || af && If[af]) && (Ef = nf ? nf(Ef, tf) : "*".repeat(Ef.length)), Ef
      }

      function Ot(ff) {
        return ff.toLowerCase()
      }
      var kt = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Kt(ff) {
        let {
          element: tf,
          name: If,
          value: bf,
          maskAllElementAttributes: ef,
          maskAttributeFn: Lf,
          isGenerated: nf = !1
        } = ff;
        return bf ? ef ? nf && kt.has(Ot(If)) ? bf : "*".repeat(bf.length) : Lf ? Lf(If, bf, tf) : bf : bf
      }
      var lt = "__rrweb_original__";

      function Bt(ff) {
        try {
          const tf = ff.type;
          return ff.hasAttribute("data-rr-is-password") ? "password" : tf ? Ot(tf) : null
        } catch (ff) {
          return null
        }
      }
      var Qt = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Yt = /^(?:[a-z+]+:)?\/\//i,
        At = /^www\..*/i,
        St = /^(data:)([^,]*),(.*)/i;

      function Vt(ff, tf) {
        return (ff || "").replace(Qt, ((ff, If, bf, ef, Lf, nf) => {
          const Ef = bf || Lf || nf,
            af = If || ef || "";
          if (!Ef) return ff;
          if (Yt.test(Ef) || At.test(Ef)) return `url(${af}${Ef}${af})`;
          if (St.test(Ef)) return `url(${af}${Ef}${af})`;
          if ("/" === Ef[0]) return `url(${af}${function(ff){let tf="";return tf=ff.indexOf("//")>-1?ff.split("/").slice(0,3).join("/"):ff.split("/")[0],tf=tf.split("?")[0],tf}(tf)+Ef}${af})`;
          const df = tf.split("/"),
            sf = Ef.split("/");
          df.pop();
          for (const tf of sf) "." !== tf && (".." === tf ? df.pop() : df.push(tf));
          return `url(${af}${df.join("/")}${af})`
        }))
      }
      var jt, Rt, Pt = new Map,
        yt = 1,
        mt = new RegExp("[^a-z0-9-_:]");

      function ht() {
        return yt++
      }
      var vt = !1,
        Nt = /^[^ \t\n\r\u000c]+/,
        Gt = /^[, \t\n\r\u000c]+/,
        Zt = new WeakMap;

      function xt(ff, tf) {
        return tf && "" !== tf.trim() ? it(ff, tf) : tf
      }

      function it(ff, tf) {
        let If = Zt.get(ff);
        if (If || (If = ff.createElement("a"), Zt.set(ff, If)), tf) {
          if (tf.startsWith("blob:") || tf.startsWith("data:")) return tf
        } else tf = "";
        return If.setAttribute("href", tf), If.href
      }

      function Mt(ff, tf) {
        return (null == tf ? void 0 : tf.maxBase64ImageLength) ? function(ff, tf) {
          return tf && ff.length > tf ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ff
        }(ff, tf.maxBase64ImageLength) : ff
      }

      function Wt(ff, tf, If, bf, ef, Lf) {
        if (!bf) return bf;
        if ("src" === If || "href" === If && ("use" !== tf || "#" !== bf[0])) {
          if ("link" === tf && ef) {
            var nf;
            const ff = null === (nf = ef.sheet) || void 0 === nf ? void 0 : nf.href;
            if (ff) return ff
          }
          const If = xt(ff, bf);
          if (If.startsWith("data:")) {
            if ("img" === tf && ef) {
              let ff = If;
              return ((null == Lf ? void 0 : Lf.type) || void 0 !== (null == Lf ? void 0 : Lf.quality)) && (ff = function(ff, tf, If, bf) {
                if (1e5 > tf.length) return tf;
                if (!ff.complete || 0 === ff.naturalWidth) return tf;
                if (ff.naturalWidth > 4096 || ff.naturalHeight > 4096) return tf;
                const ef = Pt.get(tf);
                if (ef && ef.type === If && ef.quality === bf) return ef.result;
                try {
                  const ef = document.createElement("canvas");
                  ef.width = ff.naturalWidth, ef.height = ff.naturalHeight;
                  const Lf = ef.getContext("2d");
                  if (!Lf) return tf;
                  Lf.drawImage(ff, 0, 0);
                  const nf = ef.toDataURL(If || "image/webp", null != bf ? bf : .4),
                    Ef = tf.length > nf.length ? nf : tf;
                  if (Pt.size >= 10) {
                    const ff = Pt.keys().next().value;
                    void 0 !== ff && Pt.delete(ff)
                  }
                  return Pt.set(tf, {
                    type: If,
                    quality: bf,
                    result: Ef
                  }), Ef
                } catch (ff) {
                  return tf
                }
              }(ef, If, Lf.type, Lf.quality)), Mt(ff, Lf)
            }
            if ("image" === tf) return Mt(If, Lf)
          }
          return If
        }
        if ("xlink:href" === If && "#" !== bf[0]) {
          const If = xt(ff, bf);
          return "image" === tf && If.startsWith("data:") ? Mt(If, Lf) : If
        }
        return "background" !== If || "table" !== tf && "td" !== tf && "th" !== tf ? "srcset" === If ? function(ff, tf) {
          if ("" === tf.trim()) return tf;
          let If = 0;

          function bf(ff) {
            let bf;
            const ef = ff.exec(tf.substring(If));
            return ef ? (bf = ef[0], If += bf.length, bf) : ""
          }
          const ef = [];
          for (; bf(Gt), tf.length > If;) {
            let Lf = bf(Nt);
            if ("," === Lf.slice(-1)) Lf = xt(ff, Lf.substring(0, Lf.length - 1)), ef.push(Lf);
            else {
              let bf = "";
              Lf = xt(ff, Lf);
              let nf = !1;
              for (;;) {
                const ff = tf.charAt(If);
                if ("" === ff) {
                  ef.push((Lf + bf).trim());
                  break
                }
                if (nf) ")" === ff && (nf = !1);
                else {
                  if ("," === ff) {
                    If += 1, ef.push((Lf + bf).trim());
                    break
                  }
                  "(" === ff && (nf = !0)
                }
                bf += ff, If += 1
              }
            }
          }
          return ef.join(", ")
        }(ff, bf) : "style" === If ? Vt(bf, it(ff)) : "object" === tf && "data" === If ? xt(ff, bf) : bf : xt(ff, bf)
      }

      function qt(ff, tf, If) {
        return ("video" === ff || "audio" === ff) && "autoplay" === Ot(tf)
      }

      function gt(ff) {
        return "string" == typeof ff && Ot(ff).split(/\s+/).includes("stylesheet")
      }

      function pt(ff, tf, If) {
        if (!ff) return !1;
        if (ff.nodeType !== ff.ELEMENT_NODE) return !!If && pt(Qf.parentNode(ff), tf, If);
        for (let bf = ff.classList.length; bf--;)
          if (tf.test(ff.classList[bf])) return !0;
        return !!If && pt(Qf.parentNode(ff), tf, If)
      }

      function Ft(ff, tf, If, bf) {
        let ef;
        if (Et(ff)) {
          if (ef = ff, !Qf.childNodes(ef).length) return !1
        } else {
          if (null === Qf.parentElement(ff)) return !1;
          ef = Qf.parentElement(ff)
        }
        try {
          if ("string" == typeof tf) {
            if (bf) {
              if (ef.closest(`.${tf}`)) return !0
            } else if (ef.classList.contains(tf)) return !0
          } else if (pt(ef, tf, bf)) return !0;
          if (If)
            if (bf) {
              if (ef.closest(If)) return !0
            } else if (ef.matches(If)) return !0
        } catch (ff) {}
        return !1
      }

      function Ht(ff, tf, If) {
        const bf = ff.removeEventListener;
        "function" == typeof bf && bf.call(ff, tf, If)
      }
      var fI = new Map;

      function tI(ff, tf) {
        return Array.from(ff.styleSheets).find((ff => ff.href === tf))
      }

      function II(ff) {
        return null == ff ? "" : ff.toLowerCase()
      }
      var bI = !1,
        eI = !1;

      function LI(ff, tf) {
        const {
          doc: If,
          mirror: bf,
          blockClass: ef,
          blockSelector: Lf,
          maskTextClass: nf,
          maskTextSelector: Ef,
          skipChild: af = !1,
          inlineStylesheet: df = !0,
          maskInputOptions: sf = {},
          maskTextFn: Df,
          maskInputFn: zf,
          maskAllElementAttributes: Xf = !1,
          maskAttributeFn: of,
          slimDOMOptions: Cf,
          dataURLOptions: wf = {},
          inlineImages: Uf = !1,
          recordCanvas: Jf = !1,
          canvasMaskingConfigured: rf,
          onSerialize: Tf,
          onIframeLoad: Of,
          iframeLoadTimeout: kf = 5e3,
          onIframeListenerRegistered: Kf,
          onStylesheetLoad: lf,
          stylesheetLoadTimeout: Bf = 5e3,
          keepIframeSrcFn: Yf = () => !1,
          newlyAddedElement: Af = !1,
          depth: Sf = 0,
          maxDepth: Vf = 50
        } = tf;
        let {
          needsMask: jf
        } = tf, {
          preserveWhiteSpace: Rf = !0
        } = tf;
        if (Sf >= Vf) return eI = !0, bI || (bI = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Vf}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        jf || (jf = Ft(ff, nf, Ef, void 0 === jf)), Pf > 0 && (hf.nodeCount += 1);
        const yf = function(ff, tf) {
          const {
            doc: If,
            mirror: bf,
            blockClass: ef,
            blockSelector: Lf,
            needsMask: nf,
            inlineStylesheet: Ef,
            maskInputOptions: af = {},
            maskTextFn: df,
            maskInputFn: sf,
            maskAllElementAttributes: Df = !1,
            maskAttributeFn: zf,
            dataURLOptions: Xf = {},
            inlineImages: of,
            recordCanvas: Cf,
            canvasMaskingConfigured: wf,
            keepIframeSrcFn: Uf,
            newlyAddedElement: Jf = !1
          } = tf, rf = function(ff, tf) {
            if (!tf.hasNode(ff)) return;
            const If = tf.getId(ff);
            return 1 === If ? void 0 : If
          }(If, bf);
          switch (ff.nodeType) {
            case ff.DOCUMENT_NODE:
              return "CSS1Compat" !== ff.compatMode ? {
                type: uf.Document,
                childNodes: [],
                compatMode: ff.compatMode
              } : {
                type: uf.Document,
                childNodes: []
              };
            case ff.DOCUMENT_TYPE_NODE:
              return {
                type: uf.DocumentType, name: ff.name, publicId: ff.publicId, systemId: ff.systemId, rootId: rf
              };
            case ff.ELEMENT_NODE:
              return function(ff, tf) {
                const {
                  doc: If,
                  blockClass: bf,
                  blockSelector: ef,
                  inlineStylesheet: Lf,
                  maskInputOptions: nf = {},
                  maskInputFn: Ef,
                  maskAllElementAttributes: af = !1,
                  maskAttributeFn: df,
                  dataURLOptions: sf = {},
                  inlineImages: Df,
                  recordCanvas: zf,
                  canvasMaskingConfigured: Xf,
                  keepIframeSrcFn: of,
                  newlyAddedElement: Cf = !1,
                  rootId: wf
                } = tf, Uf = function(ff, tf, If) {
                  try {
                    if ("string" == typeof tf) {
                      if (ff.classList.contains(tf)) return !0
                    } else
                      for (let If = ff.classList.length; If--;)
                        if (tf.test(ff.classList[If])) return !0;
                    if (If) return ff.matches(If)
                  } catch (ff) {}
                  return !1
                }(ff, bf, ef), Jf = function(ff) {
                  if (ff instanceof HTMLFormElement) return "form";
                  const tf = Ot(ff.tagName);
                  return mt.test(tf) ? "div" : tf
                }(ff), rf = new Set;
                let Tf = {};
                const Of = ff.attributes.length;
                for (let uf = 0; Of > uf; uf++) {
                  const tf = ff.attributes[uf];
                  qt(Jf, tf.name) || (Tf[tf.name] = Wt(If, Jf, Ot(tf.name), tf.value, ff, sf))
                }
                if ("link" === Jf && Lf && !Uf && gt(Tf.rel)) {
                  let tf = ff.sheet;
                  if (!tf) {
                    const bf = function(ff) {
                      return ff.href
                    }(ff);
                    bf && (tf = tI(If, bf), !tf && bf.includes(".css")) && (tf = tI(If, window.location.origin + "/" + bf.replace(window.location.href, "")))
                  }
                  let bf = null;
                  tf && (tt(tf) ? Pf > 0 && (Gf.push(ff), Zf += 1) : bf = ut(tf)), bf && (delete Tf.rel, delete Tf.href, Tf._cssText = bf)
                }
                var kf;
                if ("style" === Jf && ff.sheet && !(ff.innerText || Qf.textContent(ff) || "").trim().length) {
                  const tf = Hf((() => ut(ff.sheet)));
                  tf && (Tf._cssText = tf)
                }
                if ("input" === Jf || "textarea" === Jf || "select" === Jf) {
                  const tf = ff.value,
                    If = ff.checked;
                  "radio" !== Tf.type && "checkbox" !== Tf.type && "submit" !== Tf.type && "button" !== Tf.type && tf ? Tf.value = Tt({
                    element: ff,
                    type: Bt(ff),
                    tagName: Jf,
                    value: tf,
                    maskInputOptions: nf,
                    maskInputFn: Ef
                  }) : If && (Tf.checked = If)
                }
                if ("option" === Jf && (ff.selected && !nf.select ? Tf.selected = !0 : delete Tf.selected), "dialog" === Jf && ff.open) {
                  try {
                    Tf.rr_open_mode = ff.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ff) {
                    Tf.rr_open_mode = "modal", Tf.ph_rr_could_not_detect_modal = !0
                  }
                  rf.add("rr_open_mode")
                }
                if ("canvas" === Jf && zf && !(null == Xf ? void 0 : Xf())) try {
                  if ("2d" === ff.__context)(function(ff) {
                    const tf = ff.getContext("2d");
                    if (!tf) return !0;
                    for (let If = 0; ff.width > If; If += 50)
                      for (let bf = 0; ff.height > bf; bf += 50) {
                        const ef = tf.getImageData,
                          Lf = lt in ef ? ef[lt] : ef;
                        let nf;
                        try {
                          nf = Lf.call(tf, If, bf, Math.min(50, ff.width - If), Math.min(50, ff.height - bf))
                        } catch (ff) {
                          return !1
                        }
                        if (new Uint32Array(nf.data.buffer).some((ff => 0 !== ff))) return !1
                      }
                    return !0
                  })(ff) || (Tf.rr_dataURL = ff.toDataURL(sf.type, sf.quality));
                  else if (!("__context" in ff)) {
                    const tf = ff.toDataURL(sf.type, sf.quality),
                      bf = If.createElement("canvas");
                    bf.width = ff.width, bf.height = ff.height, tf !== bf.toDataURL(sf.type, sf.quality) && (Tf.rr_dataURL = tf)
                  }
                } catch (ff) {
                  "SecurityError" === (null == (kf = ff) ? void 0 : kf.name) ? vt || (vt = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", kf)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", kf)
                }
                let Kf, lf = !1;
                if ("img" === Jf && Df) {
                  jt || (jt = If.createElement("canvas"), Rt = jt.getContext("2d"));
                  const tf = ff,
                    bf = tf.currentSrc || tf.getAttribute("src") || "<unknown-src>",
                    ef = tf.crossOrigin,
                    Lf = (tf, If) => lf ? Kt({
                      element: ff,
                      name: tf,
                      value: If,
                      maskAllElementAttributes: af,
                      maskAttributeFn: df
                    }) : If,
                    nf = () => {
                      Ht(tf, "load", nf);
                      try {
                        jt.width = tf.naturalWidth, jt.height = tf.naturalHeight, Rt.drawImage(tf, 0, 0);
                        const ff = jt.toDataURL(sf.type, sf.quality);
                        Tf.rr_dataURL = Lf("rr_dataURL", ff)
                      } catch (ff) {
                        if ("anonymous" !== tf.crossOrigin) return tf.crossOrigin = "anonymous", void(tf.complete && 0 !== tf.naturalWidth ? nf() : tf.addEventListener("load", nf));
                        console.warn(`Cannot inline img src=${bf}! Error: ${ff}`)
                      }
                      "anonymous" === tf.crossOrigin && (ef ? Tf.crossOrigin = Lf("crossOrigin", ef) : tf.removeAttribute("crossorigin"))
                    };
                  tf.complete && 0 !== tf.naturalWidth ? nf() : tf.addEventListener("load", nf)
                }
                if ("audio" === Jf || "video" === Jf) {
                  const tf = Tf;
                  tf.rr_mediaState = ff.paused ? "paused" : "played", rf.add("rr_mediaState"), tf.rr_mediaCurrentTime = ff.currentTime, tf.rr_mediaPlaybackRate = ff.playbackRate, tf.rr_mediaMuted = ff.muted, tf.rr_mediaLoop = ff.loop, tf.rr_mediaVolume = ff.volume
                }
                if (Cf || (ff.scrollLeft && (Tf.rr_scrollLeft = ff.scrollLeft), ff.scrollTop && (Tf.rr_scrollTop = ff.scrollTop)), Uf) {
                  var Bf, Yf, Af;
                  const {
                    width: tf,
                    height: bf,
                    left: ef,
                    top: Lf
                  } = ff.getBoundingClientRect(), nf = null === (Bf = If.defaultView) || void 0 === Bf ? void 0 : Bf.getComputedStyle(ff);
                  Tf = {
                    class: Tf.class,
                    rr_width: `${tf}px`,
                    rr_height: `${bf}px`,
                    rr_left: `${Math.floor(ef+((null===(Yf=If.defaultView)||void 0===Yf?void 0:Yf.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Lf+((null===(Af=If.defaultView)||void 0===Af?void 0:Af.scrollY)||0))}px`
                  }, rf.add("rr_width"), rf.add("rr_height"), rf.add("rr_left"), rf.add("rr_top"), nf && (Tf.rr_position = nf.position || "static", rf.add("rr_position"), nf.transform && "none" !== nf.transform && (Tf.rr_transform = nf.transform, rf.add("rr_transform")), nf.display && nf.display.startsWith("inline") && (Tf.rr_display = nf.display, rf.add("rr_display")))
                }
                if ("iframe" !== Jf || of(Tf.src) || (ff.contentDocument || (Tf.rr_src = Tf.src), delete Tf.src), af || df)
                  for (const [uf, Qf] of Object.entries(Tf)) "string" != typeof Qf && null !== Qf || (Tf[uf] = Kt({
                    element: ff,
                    name: uf,
                    value: Qf,
                    maskAllElementAttributes: af,
                    maskAttributeFn: df,
                    isGenerated: rf.has(uf)
                  }));
                lf = !0;
                try {
                  customElements.get(Jf) && (Kf = !0)
                } catch (ff) {}
                return {
                  type: uf.Element,
                  tagName: Jf,
                  attributes: Tf,
                  childNodes: [],
                  isSVG: (Sf = ff, Boolean("svg" === Sf.tagName || Sf.ownerSVGElement) || void 0),
                  needBlock: Uf,
                  rootId: wf,
                  isCustom: Kf
                };
                var Sf
              }(ff, {
                doc: If,
                blockClass: ef,
                blockSelector: Lf,
                inlineStylesheet: Ef,
                maskInputOptions: af,
                maskInputFn: sf,
                maskAllElementAttributes: Df,
                maskAttributeFn: zf,
                dataURLOptions: Xf,
                inlineImages: of,
                recordCanvas: Cf,
                canvasMaskingConfigured: wf,
                keepIframeSrcFn: Uf,
                newlyAddedElement: Jf,
                rootId: rf
              });
            case ff.TEXT_NODE:
              return function(ff, tf) {
                const {
                  needsMask: If,
                  maskTextFn: bf,
                  rootId: ef
                } = tf, Lf = Qf.parentNode(ff), nf = Lf && Lf.tagName;
                let Ef = Qf.textContent(ff);
                const af = "STYLE" === nf || void 0,
                  df = "SCRIPT" === nf || void 0;
                if (af && Ef) {
                  try {
                    var sf;
                    if (ff.nextSibling || ff.previousSibling);
                    else if (tt(Lf.sheet));
                    else if (null === (sf = Lf.sheet) || void 0 === sf ? void 0 : sf.cssRules) {
                      const ff = ut(Lf.sheet);
                      ff && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ff) && (Ef = ff)
                    }
                  } catch (tf) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${tf}`, ff)
                  }
                  Ef = Vt(Ef, it(tf.doc))
                }
                return df && (Ef = "SCRIPT_PLACEHOLDER"), !af && !df && Ef && If && (Ef = bf ? bf(Ef, Qf.parentElement(ff)) : Ef.replace(/[\S]/g, "*")), {
                  type: uf.Text,
                  textContent: Ef || "",
                  isStyle: af,
                  rootId: ef
                }
              }(ff, {
                doc: If,
                needsMask: nf,
                maskTextFn: df,
                rootId: rf
              });
            case ff.CDATA_SECTION_NODE:
              return {
                type: uf.CDATA, textContent: "", rootId: rf
              };
            case ff.COMMENT_NODE:
              return {
                type: uf.Comment, textContent: Qf.textContent(ff) || "", rootId: rf
              };
            default:
              return !1
          }
        }(ff, {
          doc: If,
          mirror: bf,
          blockClass: ef,
          blockSelector: Lf,
          needsMask: jf,
          inlineStylesheet: df,
          maskInputOptions: sf,
          maskTextFn: Df,
          maskInputFn: zf,
          maskAllElementAttributes: Xf,
          maskAttributeFn: of,
          dataURLOptions: wf,
          inlineImages: Uf,
          recordCanvas: Jf,
          canvasMaskingConfigured: rf,
          keepIframeSrcFn: Yf,
          newlyAddedElement: Af
        });
        if (!yf) return console.warn(ff, "not serialized"), null;
        let mf;
        mf = bf.hasNode(ff) ? bf.getId(ff) : function(ff, tf) {
          if (tf.comment && ff.type === uf.Comment) return !0;
          if (ff.type === uf.Element) {
            if (tf.script && ("script" === ff.tagName || "link" === ff.tagName && ("preload" === ff.attributes.rel && "script" === ff.attributes.as || "modulepreload" === ff.attributes.rel) || "link" === ff.tagName && "prefetch" === ff.attributes.rel && "string" == typeof ff.attributes.href && "js" === function(ff) {
                var tf;
                let If;
                try {
                  If = new URL(ff, window.location.href)
                } catch (ff) {
                  return null
                }
                const bf = If.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (tf = null == bf ? void 0 : bf[1]) && void 0 !== tf ? tf : null
              }(ff.attributes.href))) return !0;
            if (tf.headFavicon && ("link" === ff.tagName && "shortcut icon" === ff.attributes.rel || "meta" === ff.tagName && (II(ff.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === II(ff.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(II(ff.attributes.rel))))) return !0;
            if ("meta" === ff.tagName) {
              if (tf.headMetaDescKeywords && II(ff.attributes.name).match(/^description|keywords$/)) return !0;
              if (tf.headMetaSocial && (II(ff.attributes.property).match(/^(og|twitter|fb):/) || II(ff.attributes.name).match(/^(og|twitter):/) || "pinterest" === II(ff.attributes.name))) return !0;
              if (tf.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(II(ff.attributes.name))) return !0;
              if (tf.headMetaHttpEquiv && void 0 !== ff.attributes["http-equiv"]) return !0;
              if (tf.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(II(ff.attributes.name)) || II(ff.attributes.property).match(/^article:/) || II(ff.attributes.property).match(/^product:/))) return !0;
              if (tf.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(II(ff.attributes.name))) return !0
            }
          }
          return !1
        }(yf, Cf) || !Rf && yf.type === uf.Text && !yf.isStyle && !yf.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ht();
        const vf = Object.assign(yf, {
          id: mf
        });
        if (bf.add(ff, vf), -2 === mf) return null;
        Tf && Tf(ff);
        let Nf = !af;
        if (vf.type === uf.Element) {
          Nf = Nf && !vf.needBlock, delete vf.needBlock;
          const tf = Qf.shadowRoot(ff);
          tf && ct(tf) && (vf.isShadowHost = !0)
        }
        if ((vf.type === uf.Document || vf.type === uf.Element) && Nf) {
          Cf.headWhitespace && vf.type === uf.Element && "head" === vf.tagName && (Rf = !1);
          const tf = {
            doc: If,
            mirror: bf,
            blockClass: ef,
            blockSelector: Lf,
            needsMask: jf,
            maskTextClass: nf,
            maskTextSelector: Ef,
            skipChild: af,
            inlineStylesheet: df,
            maskInputOptions: sf,
            maskTextFn: Df,
            maskInputFn: zf,
            maskAllElementAttributes: Xf,
            maskAttributeFn: of,
            slimDOMOptions: Cf,
            dataURLOptions: wf,
            inlineImages: Uf,
            recordCanvas: Jf,
            canvasMaskingConfigured: rf,
            preserveWhiteSpace: Rf,
            onSerialize: Tf,
            onIframeLoad: Of,
            iframeLoadTimeout: kf,
            onIframeListenerRegistered: Kf,
            onStylesheetLoad: lf,
            stylesheetLoadTimeout: Bf,
            keepIframeSrcFn: Yf,
            depth: Sf + 1,
            maxDepth: Vf
          };
          if (vf.type === uf.Element && "textarea" === vf.tagName && void 0 !== vf.attributes.value);
          else
            for (const If of Array.from(Qf.childNodes(ff))) {
              const ff = LI(If, tf);
              ff && vf.childNodes.push(ff)
            }
          let Af = null;
          if (Et(ff) && (Af = Qf.shadowRoot(ff)))
            for (const ff of Array.from(Qf.childNodes(Af))) {
              const If = LI(ff, tf);
              If && (ct(Af) && (If.isShadow = !0), vf.childNodes.push(If))
            }
        }
        const xf = Qf.parentNode(ff);
        if (xf && dt(xf) && ct(xf) && (vf.isShadow = !0), vf.type === uf.Element && "iframe" === vf.tagName) {
          const tf = function(ff, tf, If) {
            const bf = () => {},
              ef = ff.contentWindow;
            if (!ef) return bf;
            let Lf;
            try {
              Lf = ef.document.readyState
            } catch (ff) {
              return bf
            }
            const nf = () => tf();
            if ("complete" !== Lf) {
              let bf = !1,
                ef = null;
              const Lf = () => {
                  bf || (bf = !0, null !== ef && (clearTimeout(ef), ef = null), Ht(ff, "load", Ef), ff.addEventListener("load", nf), tf())
                },
                Ef = () => Lf();
              return ef = setTimeout(Lf, If), ff.addEventListener("load", Ef), () => {
                null !== ef && (clearTimeout(ef), ef = null), bf ? Ht(ff, "load", nf) : (bf = !0, Ht(ff, "load", Ef))
              }
            }
            const Ef = "about:blank";
            let af;
            try {
              af = ef.location.href
            } catch (ff) {
              return bf
            }
            if (af !== Ef || ff.src === Ef || "" === ff.src) {
              const If = setTimeout(tf, 0);
              return ff.addEventListener("load", nf), () => {
                clearTimeout(If), Ht(ff, "load", nf)
              }
            }
            return ff.addEventListener("load", nf), () => {
              Ht(ff, "load", nf)
            }
          }(ff, (() => {
            const tf = ff.contentDocument;
            if (tf && Of) {
              const If = LI(tf, {
                doc: tf,
                mirror: bf,
                blockClass: ef,
                blockSelector: Lf,
                needsMask: jf,
                maskTextClass: nf,
                maskTextSelector: Ef,
                skipChild: !1,
                inlineStylesheet: df,
                maskInputOptions: sf,
                maskTextFn: Df,
                maskInputFn: zf,
                maskAllElementAttributes: Xf,
                maskAttributeFn: of,
                slimDOMOptions: Cf,
                dataURLOptions: wf,
                inlineImages: Uf,
                recordCanvas: Jf,
                canvasMaskingConfigured: rf,
                preserveWhiteSpace: Rf,
                onSerialize: Tf,
                onIframeLoad: Of,
                iframeLoadTimeout: kf,
                onIframeListenerRegistered: Kf,
                onStylesheetLoad: lf,
                stylesheetLoadTimeout: Bf,
                keepIframeSrcFn: Yf,
                depth: Sf + 1,
                maxDepth: Vf
              });
              If && Of(ff, If)
            }
          }), kf);
          null == Kf || Kf(ff, tf)
        }
        return vf.type === uf.Element && "link" === vf.tagName && gt(vf.attributes.rel) && function(tf, af, uf) {
          if (fI.has(tf)) return;
          let Kf;
          try {
            Kf = tf.sheet
          } catch (ff) {
            return
          }
          if (Kf) return;
          const Qf = new AbortController;
          let Af = !1;
          const Pf = () => {
              if (!Af) {
                Af = !0;
                try {
                  (() => {
                    if (lf) {
                      const tf = LI(ff, {
                        doc: If,
                        mirror: bf,
                        blockClass: ef,
                        blockSelector: Lf,
                        needsMask: jf,
                        maskTextClass: nf,
                        maskTextSelector: Ef,
                        skipChild: !1,
                        inlineStylesheet: df,
                        maskInputOptions: sf,
                        maskTextFn: Df,
                        maskInputFn: zf,
                        maskAllElementAttributes: Xf,
                        maskAttributeFn: of,
                        slimDOMOptions: Cf,
                        dataURLOptions: wf,
                        inlineImages: Uf,
                        recordCanvas: Jf,
                        canvasMaskingConfigured: rf,
                        preserveWhiteSpace: Rf,
                        onSerialize: Tf,
                        onIframeLoad: Of,
                        iframeLoadTimeout: kf,
                        onStylesheetLoad: lf,
                        stylesheetLoadTimeout: Bf,
                        keepIframeSrcFn: Yf,
                        depth: Sf,
                        maxDepth: Vf
                      });
                      tf && lf(ff, tf)
                    }
                  })()
                } finally {
                  fI.delete(tf), Qf.abort()
                }
              }
            },
            yf = setTimeout(Pf, uf);
          Qf.signal.addEventListener("abort", (() => clearTimeout(yf)), {
            once: !0
          }), tf.addEventListener("load", Pf, {
            signal: Qf.signal,
            once: !0
          }), fI.set(tf, Qf)
        }(ff, 0, Bf), vf
      }

      function nI(ff) {
        return !0 === ff || "all" === ff ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === ff,
          headMetaDescKeywords: "all" === ff,
          headTitleMutations: "all" === ff
        } : !1 === ff ? {} : ff
      }
      var EI = class ff {
        constructor() {
          nt(this, "parentElement", null), nt(this, "parentNode", null), nt(this, "ownerDocument", void 0), nt(this, "firstChild", null), nt(this, "lastChild", null), nt(this, "previousSibling", null), nt(this, "nextSibling", null), nt(this, "ELEMENT_NODE", 1), nt(this, "TEXT_NODE", 3), nt(this, "nodeType", void 0), nt(this, "nodeName", void 0), nt(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ff = [];
          let tf = this.firstChild;
          for (; tf;) ff.push(tf), tf = tf.nextSibling;
          return ff
        }
        contains(tf) {
          if (!(tf instanceof ff)) return !1;
          if (tf.ownerDocument !== this.ownerDocument) return !1;
          if (tf === this) return !0;
          for (; tf.parentNode;) {
            if (tf.parentNode === this) return !0;
            tf = tf.parentNode
          }
          return !1
        }
        appendChild(ff) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ff, tf) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ff) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function aI(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const bf = {
          capture: !0,
          passive: !0
        };
        return If.addEventListener(ff, tf, bf), () => dI(If, ff, tf, bf)
      }

      function dI(ff, tf, If, bf) {
        cI((() => {
          const ef = ff.removeEventListener;
          "function" == typeof ef && (void 0 !== bf ? ef.call(ff, tf, If, bf) : ef.call(ff, tf, If))
        }))
      }

      function cI(ff) {
        try {
          ff()
        } catch (ff) {
          if (!(ff instanceof DOMException && "SecurityError" === ff.name)) throw ff
        }
      }

      function sI(ff) {
        ff.forEach((ff => {
          if ("function" == typeof ff) try {
            ff()
          } catch (ff) {}
        }))
      }
      var DI = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        zI = {
          map: {},
          getId: () => (console.warn(DI), -1),
          Ey: () => (console.warn(DI), null),
          removeNodeFromMap() {
            console.warn(DI)
          },
          has: () => (console.warn(DI), !1),
          reset() {
            console.warn(DI)
          }
        };

      function uI(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          bf = null,
          ef = 0;
        return function() {
          for (var Lf = arguments.length, nf = new Array(Lf), Ef = 0; Ef < Lf; Ef++) nf[Ef] = arguments[Ef];
          const af = Date.now();
          ef || !1 !== If.leading || (ef = af);
          const df = tf - (af - ef),
            sf = this;
          0 >= df || df > tf ? (bf && (clearTimeout(bf), bf = null), ef = af, ff.apply(sf, nf)) : bf || !1 === If.trailing || (bf = setTimeout((() => {
            ef = !1 === If.leading ? 0 : Date.now(), bf = null, ff.apply(sf, nf)
          }), df))
        }
      }

      function XI(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Lf = ef.Object.getOwnPropertyDescriptor(ff, tf),
          nf = () => XI(ff, tf, Lf || {}, !0);
        if (bf) return ef.Object.defineProperty(ff, tf, If), nf;
        const Ef = function(ff) {
          let tf = "function" == typeof ff.setTimeout ? ff.setTimeout : void 0;
          try {
            var If, bf;
            const ef = null === (If = ff.Zone) || void 0 === If || null === (bf = If.__symbol__) || void 0 === bf ? void 0 : bf.call(If, "setTimeout"),
              Lf = ef ? ff[ef] : void 0;
            "function" == typeof Lf && (tf = Lf)
          } catch (ff) {}
          if (!tf) return () => {};
          const ef = tf;
          return tf => {
            try {
              ef.call(ff, tf, 0)
            } catch (ff) {}
          }
        }(ef);
        return ef.Object.defineProperty(ff, tf, {
          set(ff) {
            if (Ef((() => {
                try {
                  If.set.call(this, ff)
                } catch (ff) {}
              })), Lf && Lf.set) {
              if (Lf.get) try {
                Lf.get.call(this)
              } catch (ff) {
                return
              }
              Lf.set.call(this, ff)
            }
          }
        }), nf
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (zI = new Proxy(zI, {
        get: (ff, tf, If) => ("map" === tf && console.warn(DI), Reflect.get(ff, tf, If))
      }));
      var oI = Date.now;

      function CI(ff) {
        var tf, If, bf, ef;
        const Lf = ff.document;
        return {
          left: Lf.scrollingElement ? Lf.scrollingElement.scrollLeft : void 0 !== ff.pageXOffset ? ff.pageXOffset : Lf.documentElement.scrollLeft || (null == Lf ? void 0 : Lf.body) && (null === (tf = Qf.parentElement(Lf.body)) || void 0 === tf ? void 0 : tf.scrollLeft) || (null == Lf || null === (If = Lf.body) || void 0 === If ? void 0 : If.scrollLeft) || 0,
          top: Lf.scrollingElement ? Lf.scrollingElement.scrollTop : void 0 !== ff.pageYOffset ? ff.pageYOffset : (null == Lf ? void 0 : Lf.documentElement.scrollTop) || (null == Lf ? void 0 : Lf.body) && (null === (bf = Qf.parentElement(Lf.body)) || void 0 === bf ? void 0 : bf.scrollTop) || (null == Lf || null === (ef = Lf.body) || void 0 === ef ? void 0 : ef.scrollTop) || 0
        }
      }

      function wI() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function UI() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function JI(ff) {
        return ff ? ff.nodeType === ff.ELEMENT_NODE ? ff : Qf.parentElement(ff) : null
      }

      function rI(ff, tf, If, bf) {
        if (!ff) return !1;
        const ef = JI(ff);
        if (!ef) return !1;
        try {
          if ("string" == typeof tf) {
            if (ef.classList.contains(tf)) return !0;
            if (bf && null !== ef.closest("." + tf)) return !0
          } else if (pt(ef, tf, bf)) return !0
        } catch (ff) {}
        if (If) {
          if (ef.matches(If)) return !0;
          if (bf && null !== ef.closest(If)) return !0
        }
        return !1
      }

      function TI(ff, tf, If) {
        return !("TITLE" !== ff.tagName || !If.headTitleMutations) || -2 === tf.getId(ff)
      }

      function OI(ff, tf) {
        if (dt(ff)) return !1;
        const If = tf.getId(ff);
        if (!tf.has(If)) return !0;
        const bf = Qf.parentNode(ff);
        return (!bf || bf.nodeType !== ff.DOCUMENT_NODE) && (!bf || OI(bf, tf))
      }

      function kI(ff) {
        return Boolean(ff.changedTouches)
      }

      function KI(ff, tf) {
        return Boolean("IFRAME" === ff.nodeName && tf.getMeta(ff))
      }

      function lI(ff, tf) {
        return Boolean("LINK" === ff.nodeName && ff.nodeType === ff.ELEMENT_NODE && ff.getAttribute && "stylesheet" === ff.getAttribute("rel") && tf.getMeta(ff))
      }

      function BI(ff) {
        return !!ff && (ff instanceof EI && "shadowRoot" in ff ? Boolean(ff.shadowRoot) : Boolean(Qf.shadowRoot(ff)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (oI = () => (new Date).getTime());
      var QI = class {
        constructor() {
          nt(this, "id", 1), nt(this, "styleIDMap", new WeakMap), nt(this, "idStyleMap", new Map)
        }
        getId(ff) {
          var tf;
          return null !== (tf = this.styleIDMap.get(ff)) && void 0 !== tf ? tf : -1
        }
        has(ff) {
          return this.styleIDMap.has(ff)
        }
        add(ff, tf) {
          if (this.has(ff)) return this.getId(ff);
          let If;
          return If = void 0 === tf ? this.id++ : tf, this.styleIDMap.set(ff, If), this.idStyleMap.set(If, ff), If
        }
        getStyle(ff) {
          return this.idStyleMap.get(ff) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function YI(ff) {
        var tf;
        let If = null;
        return "getRootNode" in ff && (null === (tf = Qf.getRootNode(ff)) || void 0 === tf ? void 0 : tf.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Qf.host(Qf.getRootNode(ff)) && (If = Qf.host(Qf.getRootNode(ff))), If
      }

      function AI(ff) {
        const tf = ff.ownerDocument;
        if (!tf) return !1;
        if (Qf.contains(tf, ff)) return !0;
        const If = Qf.isConnected(ff);
        return "boolean" == typeof If ? If : function(ff) {
          const tf = ff.ownerDocument;
          if (!tf) return !1;
          const If = function(ff) {
            let tf, If = ff;
            for (; tf = YI(If);) If = tf;
            return If
          }(ff);
          return Qf.contains(tf, If)
        }(ff)
      }

      function SI(ff) {
        return "__ln" in ff
      }
      var VI, jI = class {
          constructor() {
            nt(this, "length", 0), nt(this, "head", null), nt(this, "tail", null)
          }
          get(ff) {
            if (ff >= this.length) throw new Error("Position outside of list range");
            let tf = this.head;
            for (let If = 0; ff > If; If++) tf = (null == tf ? void 0 : tf.next) || null;
            return tf
          }
          addNode(ff) {
            const tf = {
              value: ff,
              previous: null,
              next: null
            };
            if (ff.__ln = tf, ff.previousSibling && SI(ff.previousSibling)) {
              const If = ff.previousSibling.__ln.next;
              tf.next = If, tf.previous = ff.previousSibling.__ln, ff.previousSibling.__ln.next = tf, If && (If.previous = tf)
            } else if (ff.nextSibling && SI(ff.nextSibling) && ff.nextSibling.__ln.previous) {
              const If = ff.nextSibling.__ln.previous;
              tf.previous = If, tf.next = ff.nextSibling.__ln, ff.nextSibling.__ln.previous = tf, If && (If.next = tf)
            } else this.head && (this.head.previous = tf), tf.next = this.head, this.head = tf;
            null === tf.next && (this.tail = tf), this.length++
          }
          removeNode(ff) {
            const tf = ff.__ln;
            this.head && (tf.previous ? (tf.previous.next = tf.next, tf.next ? tf.next.previous = tf.previous : this.tail = tf.previous) : (this.head = tf.next, this.head ? this.head.previous = null : this.tail = null), ff.__ln && delete ff.__ln, this.length--)
          }
        },
        RI = (ff, tf) => `${ff}@${tf}`,
        PI = class {
          constructor() {
            nt(this, "frozen", !1), nt(this, "locked", !1), nt(this, "texts", []), nt(this, "attributes", []), nt(this, "attributeMap", new WeakMap), nt(this, "generatedAttributes", new WeakMap), nt(this, "removes", []), nt(this, "mapRemoves", new Set), nt(this, "movedMap", {}), nt(this, "addedSet", new Set), nt(this, "movedSet", new Set), nt(this, "droppedSet", new Set), nt(this, "removesSubTreeCache", new Set), nt(this, "mutationCb", void 0), nt(this, "blockClass", void 0), nt(this, "blockSelector", void 0), nt(this, "maskTextClass", void 0), nt(this, "maskTextSelector", void 0), nt(this, "inlineStylesheet", void 0), nt(this, "maskInputOptions", void 0), nt(this, "maskTextFn", void 0), nt(this, "maskInputFn", void 0), nt(this, "maskAllElementAttributes", void 0), nt(this, "maskAttributeFn", void 0), nt(this, "keepIframeSrcFn", void 0), nt(this, "recordCanvas", void 0), nt(this, "canvasMaskingConfigured", void 0), nt(this, "inlineImages", void 0), nt(this, "slimDOMOptions", void 0), nt(this, "dataURLOptions", void 0), nt(this, "doc", void 0), nt(this, "mirror", void 0), nt(this, "iframeManager", void 0), nt(this, "stylesheetManager", void 0), nt(this, "shadowDomManager", void 0), nt(this, "canvasManager", void 0), nt(this, "processedNodeManager", void 0), nt(this, "unattachedDoc", void 0), nt(this, "canvasManagerReleased", !1), nt(this, "processMutations", (ff => {
              ff.forEach(this.processMutation), this.emit()
            })), nt(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ff = Yf(),
                tf = jf();
              try {
                this.processBufferedMutations()
              } finally {
                If = Yf() - ff, bf = tf, Pf > 0 || Rf(If, null != bf ? bf : Af) || If > Mf.slowestBatchMs && (Mf.slowestBatchMs = If)
              }
              var If, bf
            })), nt(this, "processBufferedMutations", (() => {
              const ff = [],
                tf = new Set,
                If = new jI,
                bf = ff => {
                  let tf = ff,
                    If = -2;
                  for (; - 2 === If;) tf = tf && tf.nextSibling, If = tf && this.mirror.getId(tf);
                  return If
                };
              let ef;
              const Lf = Lf => {
                var nf;
                const Ef = Qf.parentNode(Lf);
                if (!Ef || !AI(Lf) || "TEXTAREA" === Ef.tagName) return;
                if (this.isBlockedAtEmission(Ef)) return;
                const af = dt(Ef) ? this.mirror.getId(YI(Lf)) : this.mirror.getId(Ef),
                  df = bf(Lf);
                if (-1 === af || -1 === df) return If.addNode(Lf);
                null !== (nf = ef) && void 0 !== nf || (ef = {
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
                  onSerialize: ff => {
                    KI(ff, this.mirror) && this.iframeManager.addIframe(ff), lI(ff, this.mirror) && this.stylesheetManager.trackLinkElement(ff), BI(ff) && !rI(ff, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Qf.shadowRoot(ff), this.doc)
                  },
                  onIframeLoad: (ff, tf) => {
                    this.iframeManager.attachIframe(ff, tf), this.shadowDomManager.observeAttachShadow(ff)
                  },
                  onIframeListenerRegistered: (ff, tf) => {
                    this.iframeManager.registerLoadListenerDisposer(ff, tf)
                  },
                  onStylesheetLoad: (ff, tf) => {
                    this.stylesheetManager.attachLinkElement(ff, tf)
                  }
                });
                const sf = LI(Lf, ef);
                sf && (ff.push({
                  parentId: af,
                  nextId: df,
                  node: sf
                }), tf.add(sf.id))
              };
              for (const af of this.mapRemoves) this.mapRemoves.delete(af), this.mirror.removeNodeFromMap(af);
              for (const af of this.movedSet) mI(this.removesSubTreeCache, af) && !this.movedSet.has(Qf.parentNode(af)) || Lf(af);
              for (const af of this.addedSet) hI(this.droppedSet, af) || mI(this.removesSubTreeCache, af) ? hI(this.movedSet, af) ? Lf(af) : this.droppedSet.add(af) : Lf(af);
              let nf = null;
              for (; If.length;) {
                let ff = null;
                if (nf) {
                  const tf = this.mirror.getId(Qf.parentNode(nf.value)),
                    If = bf(nf.value); - 1 !== tf && -1 !== If && (ff = nf)
                }
                if (!ff) {
                  let tf = If.tail;
                  for (; tf;) {
                    const If = tf;
                    if (tf = tf.previous, If) {
                      const tf = this.mirror.getId(Qf.parentNode(If.value));
                      if (-1 === bf(If.value)) continue;
                      if (-1 !== tf) {
                        ff = If;
                        break
                      } {
                        const tf = Qf.parentNode(If.value);
                        if (tf && tf.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const bf = Qf.host(tf);
                          if (-1 !== this.mirror.getId(bf)) {
                            ff = If;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ff) {
                  for (; If.head;) If.removeNode(If.head.value);
                  break
                }
                nf = ff.previous, If.removeNode(ff.value), Lf(ff.value)
              }
              const Ef = {
                texts: this.texts.filter((ff => !this.isBlockedAtEmission(ff.node))).map((ff => {
                  const tf = ff.node,
                    If = Qf.parentNode(tf);
                  return If && "TEXTAREA" === If.tagName && this.genTextAreaValueMutation(If), {
                    id: this.mirror.getId(tf),
                    value: ff.value
                  }
                })).filter((ff => !tf.has(ff.id))).filter((ff => this.mirror.has(ff.id))),
                attributes: this.attributes.filter((ff => !this.isBlockedAtEmission(ff.node))).map((ff => {
                  const {
                    attributes: tf
                  } = ff;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof tf.style) {
                    const If = JSON.stringify(ff.styleDiff),
                      bf = JSON.stringify(ff._unchangedStyles);
                    tf.style.length > If.length && (If + bf).split("var(").length === tf.style.split("var(").length && (tf.style = ff.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [bf, ef] of Object.entries(tf))
                      if ("string" == typeof ef || null === ef) {
                        var If;
                        tf[bf] = Kt({
                          element: ff.node,
                          name: bf,
                          value: ef,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (If = this.generatedAttributes.get(ff.node)) || void 0 === If ? void 0 : If.has(bf)
                        })
                      } return {
                    id: this.mirror.getId(ff.node),
                    attributes: tf
                  }
                })).filter((ff => !tf.has(ff.id))).filter((ff => this.mirror.has(ff.id))),
                removes: this.removes,
                adds: ff
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Ef.texts.length || Ef.attributes.length || Ef.removes.length || Ef.adds.length) && this.mutationCb(Ef)
            })), nt(this, "bufferBelongsToIframe", (ff => this.doc === ff.contentDocument)), nt(this, "genTextAreaValueMutation", (ff => {
              let tf = this.attributeMap.get(ff);
              tf || (tf = {
                node: ff,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(tf), this.attributeMap.set(ff, tf));
              const If = Array.from(Qf.childNodes(ff), (ff => Qf.textContent(ff) || "")).join("");
              tf.attributes.value = Tt({
                element: ff,
                maskInputOptions: this.maskInputOptions,
                tagName: ff.tagName,
                type: Bt(ff),
                value: If,
                maskInputFn: this.maskInputFn
              })
            })), nt(this, "processMutation", (ff => {
              if (!TI(ff.target, this.mirror, this.slimDOMOptions)) switch (ff.type) {
                case "characterData": {
                  const tf = Qf.textContent(ff.target);
                  rI(ff.target, this.blockClass, this.blockSelector, !1) || tf === ff.oldValue || this.texts.push({
                    value: Ft(ff.target, this.maskTextClass, this.maskTextSelector, !0) && tf ? this.maskTextFn ? this.maskTextFn(tf, JI(ff.target)) : tf.replace(/[\S]/g, "*") : tf,
                    node: ff.target
                  });
                  break
                }
                case "attributes": {
                  var tf;
                  const bf = ff.target,
                    ef = Ot(bf.tagName),
                    Lf = ff.attributeName,
                    nf = null !== (tf = ff.attributeNamespace) && void 0 !== tf ? tf : null;
                  let Ef = function(ff, tf, If) {
                      if (!If) return tf;
                      const bf = ff.getAttributeNodeNS(If, tf);
                      if (bf) return bf.name;
                      if ("http://www.w3.org/1999/xlink" === If) return `xlink:${tf}`;
                      if ("http://www.w3.org/XML/1998/namespace" === If) return `xml:${tf}`;
                      if ("http://www.w3.org/2000/xmlns/" === If) return "xmlns" === tf ? tf : `xmlns:${tf}`;
                      const ef = ff.lookupPrefix(If);
                      return ef ? `${ef}:${tf}` : tf
                    }(bf, Lf, nf),
                    af = nf ? bf.getAttributeNS(nf, Lf) : ff.target.getAttribute(Lf);
                  if ("value" === Ef) {
                    const ff = bf,
                      tf = Bt(ff);
                    af = Tt({
                      element: ff,
                      maskInputOptions: this.maskInputOptions,
                      tagName: bf.tagName,
                      type: tf,
                      value: af,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (rI(ff.target, this.blockClass, this.blockSelector, !1) || af === ff.oldValue) return;
                  let df = this.attributeMap.get(ff.target);
                  const sf = "iframe" === ef && "src" === Ef;
                  if (sf && !this.keepIframeSrcFn(af) && bf.contentDocument) return;
                  if ("type" === Ef && "input" === ef && "password" === (ff.oldValue || "").toLowerCase() && bf.setAttribute("data-rr-is-password", "true"), !qt(ef, Ef)) {
                    var If;
                    df || (df = {
                      node: ff.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(df), this.attributeMap.set(ff.target, df));
                    const tf = Wt(this.doc, ef, Ot(Ef), af, bf, this.dataURLOptions);
                    if (sf && !this.keepIframeSrcFn(af) && (Ef = "rr_src"), df.attributes[Ef] = tf, null === (If = this.generatedAttributes.get(ff.target)) || void 0 === If || If.delete(Ef), "style" === Ef) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ff) {
                        this.unattachedDoc = this.doc
                      }
                      const tf = this.unattachedDoc.createElement("span"),
                        If = bf.style;
                      ff.oldValue && (tf.style.cssText = ff.oldValue);
                      for (const ff of Array.from(If)) {
                        const bf = If.getPropertyValue(ff),
                          ef = If.getPropertyPriority(ff);
                        bf !== tf.style.getPropertyValue(ff) || ef !== tf.style.getPropertyPriority(ff) ? df.styleDiff[ff] = "" === ef ? bf : [bf, ef] : df._unchangedStyles[ff] = [bf, ef]
                      }
                      for (const ff of Array.from(tf.style)) "" === If.getPropertyValue(ff) && (df.styleDiff[ff] = !1)
                    } else if ("open" === Ef && "dialog" === ef) {
                      df.attributes.rr_open_mode = bf.matches("dialog:modal") ? "modal" : "non-modal";
                      let tf = this.generatedAttributes.get(ff.target);
                      tf || (tf = new Set, this.generatedAttributes.set(ff.target, tf)), tf.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (rI(ff.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ff.target.tagName) return void this.genTextAreaValueMutation(ff.target);
                  ff.addedNodes.forEach((tf => this.genAdds(tf, ff.target))), ff.removedNodes.forEach((tf => {
                    const If = this.mirror.getId(tf),
                      bf = dt(ff.target) ? this.mirror.getId(Qf.host(ff.target)) : this.mirror.getId(ff.target);
                    rI(ff.target, this.blockClass, this.blockSelector, !1) || TI(tf, this.mirror, this.slimDOMOptions) || ! function(ff, tf) {
                      return -1 !== tf.getId(ff)
                    }(tf, this.mirror) || (this.addedSet.has(tf) ? (yI(this.addedSet, tf), this.droppedSet.add(tf)) : this.addedSet.has(ff.target) && -1 === If || OI(ff.target, this.mirror) || (this.movedSet.has(tf) && this.movedMap[RI(If, bf)] ? yI(this.movedSet, tf) : (this.removes.push({
                      parentId: bf,
                      id: If,
                      isShadow: !(!dt(ff.target) || !ct(ff.target)) || void 0
                    }), function(ff, tf) {
                      const If = [ff];
                      for (; If.length;) {
                        const ff = If.pop();
                        tf.has(ff) || (tf.add(ff), Qf.childNodes(ff).forEach((ff => If.push(ff))))
                      }
                    }(tf, this.removesSubTreeCache))), this.mapRemoves.add(tf))
                  }))
              }
            })), nt(this, "genAdds", ((ff, tf) => {
              if (!this.processedNodeManager.inOtherBuffer(ff, this)) {
                if (this.addedSet.has(ff)) return this.addedSet.delete(ff), void this.addedSet.add(ff);
                if (!this.movedSet.has(ff)) {
                  if (this.mirror.hasNode(ff)) {
                    if (TI(ff, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ff);
                    let If = null;
                    tf && this.mirror.hasNode(tf) && (If = this.mirror.getId(tf)), If && -1 !== If && (this.movedMap[RI(this.mirror.getId(ff), If)] = !0)
                  } else this.addedSet.add(ff), this.droppedSet.delete(ff);
                  if (!rI(ff, this.blockClass, this.blockSelector, !1)) {
                    if (ff.nodeType === ff.TEXT_NODE) return;
                    const tf = Qf.childNodes(ff);
                    for (let ff = 0, If = tf.length; If > ff; ff++) {
                      const If = tf[ff];
                      If && this.genAdds(If)
                    }
                    if (BI(ff)) {
                      const tf = Qf.childNodes(Qf.shadowRoot(ff));
                      for (let If = 0, bf = tf.length; bf > If; If++) {
                        const bf = tf[If];
                        bf && (this.processedNodeManager.add(bf, this), this.genAdds(bf, ff))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ff) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((tf => {
              this[tf] = ff[tf]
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
            for (const ff of this.mapRemoves) this.mapRemoves.delete(ff), this.mirror.removeNodeFromMap(ff)
          }
          isBlockedAtEmission(ff) {
            const tf = this.blockClass,
              If = tf && "string" != typeof tf && (tf.global || tf.sticky) ? new RegExp(tf) : null;
            for (; ff;) {
              if (If && (If.lastIndex = 0), rI(ff, If || tf, this.blockSelector, !0)) return !0;
              const bf = "getRootNode" in ff ? Qf.getRootNode(ff) : null;
              ff = (null == bf ? void 0 : bf.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Qf.host(bf) : null
            }
            return !1
          }
        };

      function yI(ff, tf) {
        const If = [tf];
        for (; If.length;) {
          const tf = If.pop();
          if (ff.delete(tf), tf.nodeType === tf.TEXT_NODE) continue;
          const bf = Qf.childNodes(tf);
          for (let ff = 0, ef = bf.length; ef > ff; ff++) {
            const tf = bf[ff];
            tf && If.push(tf)
          }
        }
      }

      function mI(ff, tf, If) {
        return 0 !== ff.size && function(ff, tf) {
          const If = Qf.parentNode(tf);
          return !!If && ff.has(If)
        }(ff, tf)
      }

      function hI(ff, tf) {
        if (0 === ff.size) return !1;
        let If = Qf.parentNode(tf);
        for (; If;) {
          if (ff.has(If)) return !0;
          If = Qf.parentNode(If)
        }
        return !1
      }
      var vI = function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return VI ? function() {
            try {
              return ff(...arguments)
            } catch (ff) {
              if (VI && !0 === VI(ff, tf)) return;
              throw ff
            }
          } : ff
        },
        NI = [];

      function GI(ff) {
        try {
          if ("composedPath" in ff) {
            const tf = ff.composedPath();
            if (tf.length) return tf[0]
          } else if ("path" in ff && ff.path.length) return ff.path[0]
        } catch (ff) {}
        return ff && ff.target
      }

      function ZI(ff, tf) {
        const If = new PI;
        let bf;
        If.init(ff);
        try {
          bf = new(lf())(vI(If.processMutations.bind(If)));
          const ef = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ff.attributeFilter && ff.attributeFilter.length > 0 && (ef.attributeFilter = ff.attributeFilter), bf.observe(tf, ef), NI.push(If), {
            observer: bf,
            buffer: If
          }
        } catch (ff) {
          try {
            null == bf || bf.disconnect(), If.destroy(), If.reset()
          } catch (ff) {}
          throw ff
        }
      }

      function xI(ff) {
        let {
          scrollCb: tf,
          doc: If,
          mirror: bf,
          blockClass: ef,
          blockSelector: Lf,
          sampling: nf
        } = ff;
        const Ef = new Map,
          af = ff => {
            const nf = GI(ff);
            if (!nf || rI(nf, ef, Lf, !0)) return;
            const af = bf.getId(nf);
            let df, sf;
            if (nf === If && If.defaultView) {
              const ff = CI(If.defaultView);
              df = ff.left, sf = ff.top
            } else df = nf.scrollLeft, sf = nf.scrollTop;
            const Df = `${df},${sf}`;
            Ef.get(af) !== Df && (Ef.set(af, Df), tf({
              id: af,
              x: df,
              y: sf
            }))
          },
          df = [aI("scroll", vI(uI(vI((ff => af(ff))), nf.scroll || 100)), If)];
        return "onscrollend" in If && df.push(aI("scrollend", vI(af), If)), () => df.forEach((ff => ff()))
      }

      function iI(ff, tf) {
        for (let If = NI.length - 1; If >= 0; If--) {
          const bf = NI[If];
          if (!bf) continue;
          let ef = bf.bufferBelongsToIframe(ff);
          !ef && tf && tf.has(bf.bufferDoc()) && (ef = !0), ef && (bf.reset(), NI.splice(If, 1))
        }
      }
      var MI = ["INPUT", "TEXTAREA", "SELECT"],
        WI = new WeakMap;

      function qI(ff) {
        return function ff(tf, If) {
          if (fb("CSSGroupingRule") && tf.parentRule instanceof CSSGroupingRule || fb("CSSMediaRule") && tf.parentRule instanceof CSSMediaRule || fb("CSSSupportsRule") && tf.parentRule instanceof CSSSupportsRule || fb("CSSConditionRule") && tf.parentRule instanceof CSSConditionRule) {
            const bf = Array.from(tf.parentRule.cssRules).indexOf(tf);
            return If.unshift(bf), ff(tf.parentRule, If)
          }
          if (tf.parentStyleSheet) {
            const ff = Array.from(tf.parentStyleSheet.cssRules).indexOf(tf);
            If.unshift(ff)
          }
          return If
        }(ff, [])
      }

      function gI(ff, tf, If) {
        let bf, ef;
        return ff ? (ff.ownerNode ? bf = tf.getId(ff.ownerNode) : ef = If.getId(ff), {
          styleId: ef,
          id: bf
        }) : {}
      }

      function pI(ff, tf) {
        let {
          mirror: If,
          stylesheetManager: bf
        } = ff;
        var ef, Lf;
        let nf = null;
        nf = If.getId("#document" === tf.nodeName ? tf : Qf.host(tf));
        const Ef = "#document" === tf.nodeName ? null === (ef = tf.defaultView) || void 0 === ef ? void 0 : ef.Document : null === (Lf = tf.ownerDocument) || void 0 === Lf || null === (Lf = Lf.defaultView) || void 0 === Lf ? void 0 : Lf.ShadowRoot,
          af = (null == Ef ? void 0 : Ef.prototype) ? Object.getOwnPropertyDescriptor(null == Ef ? void 0 : Ef.prototype, "adoptedStyleSheets") : void 0;
        return null !== nf && -1 !== nf && Ef && af ? (Object.defineProperty(tf, "adoptedStyleSheets", {
          configurable: af.configurable,
          enumerable: af.enumerable,
          get() {
            var ff;
            return null === (ff = af.get) || void 0 === ff ? void 0 : ff.call(this)
          },
          set(ff) {
            let tf;
            try {
              var If;
              tf = null === (If = af.set) || void 0 === If ? void 0 : If.call(this, ff)
            } catch (ff) {
              if (ff && "object" == typeof ff && "NotAllowedError" === ff.name) return;
              throw ff
            }
            if (null !== nf && -1 !== nf) try {
              bf.adoptStyleSheets(ff, nf)
            } catch (ff) {}
            return tf
          }
        }), vI((() => {
          Object.defineProperty(tf, "adoptedStyleSheets", {
            configurable: af.configurable,
            enumerable: af.enumerable,
            get: af.get,
            set: af.set
          })
        }))) : () => {}
      }
      var FI = new Set;

      function HI(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const If = ff.doc.defaultView;
        if (!If) return () => {};
        let ef, Lf;
        ! function(ff, tf) {
          const {
            mutationCb: If,
            mousemoveCb: bf,
            mouseInteractionCb: ef,
            scrollCb: Lf,
            viewportResizeCb: nf,
            inputCb: Ef,
            mediaInteractionCb: af,
            styleSheetRuleCb: df,
            styleDeclarationCb: sf,
            canvasMutationCb: Df,
            fontCb: zf,
            selectionCb: uf,
            customElementCb: Xf
          } = ff;
          ff.mutationCb = function() {
            tf.mutation && tf.mutation(...arguments), If(...arguments)
          }, ff.mousemoveCb = function() {
            tf.mousemove && tf.mousemove(...arguments), bf(...arguments)
          }, ff.mouseInteractionCb = function() {
            tf.mouseInteraction && tf.mouseInteraction(...arguments), ef(...arguments)
          }, ff.scrollCb = function() {
            tf.scroll && tf.scroll(...arguments), Lf(...arguments)
          }, ff.viewportResizeCb = function() {
            tf.viewportResize && tf.viewportResize(...arguments), nf(...arguments)
          }, ff.inputCb = function() {
            tf.input && tf.input(...arguments), Ef(...arguments)
          }, ff.mediaInteractionCb = function() {
            tf.mediaInteaction && tf.mediaInteaction(...arguments), af(...arguments)
          }, ff.styleSheetRuleCb = function() {
            tf.styleSheetRule && tf.styleSheetRule(...arguments), df(...arguments)
          }, ff.styleDeclarationCb = function() {
            tf.styleDeclaration && tf.styleDeclaration(...arguments), sf(...arguments)
          }, ff.canvasMutationCb = function() {
            tf.canvasMutation && tf.canvasMutation(...arguments), Df(...arguments)
          }, ff.fontCb = function() {
            tf.font && tf.font(...arguments), zf(...arguments)
          }, ff.selectionCb = function() {
            tf.selection && tf.selection(...arguments), uf(...arguments)
          }, ff.customElementCb = function() {
            tf.customElement && tf.customElement(...arguments), Xf(...arguments)
          }
        }(ff, tf);
        const nf = [],
          Ef = vI((() => {
            try {
              if (Lf) try {
                Lf.destroy(), Lf.reset()
              } finally {
                const ff = NI.indexOf(Lf); - 1 !== ff && NI.splice(ff, 1)
              }
              ff.shadowDomManager.resetForDoc(ff.doc), null == ef || ef.disconnect()
            } finally {
              sI(nf)
            }
          })),
          Df = (ff, tf) => {
            const If = vI((() => {
              try {
                return tf()
              } catch (tf) {
                throw FI.add(ff), tf
              }
            }))();
            "function" == typeof If && nf.push(If)
          };
        try {
          if (ff.recordDOM && Df("mutation", (() => {
              const tf = ZI(ff, ff.doc);
              ef = tf.observer, Lf = tf.buffer
            })), Df("move", (() => function(ff) {
              let {
                mousemoveCb: tf,
                sampling: If,
                doc: bf,
                mirror: ef
              } = ff;
              if (!1 === If.mousemove) return () => {};
              const Lf = "number" == typeof If.mousemove ? If.mousemove : 50,
                nf = "number" == typeof If.mousemoveCallback ? If.mousemoveCallback : 500;
              let Ef, df = [];
              const sf = uI(vI((ff => {
                  const If = Date.now() - Ef;
                  tf(df.map((ff => (ff.timeOffset -= If, ff))), ff), df = [], Ef = null
                })), nf),
                Df = vI(uI(vI((ff => {
                  const tf = GI(ff),
                    {
                      clientX: If,
                      clientY: bf
                    } = kI(ff) ? ff.changedTouches[0] : ff;
                  Ef || (Ef = oI()), df.push({
                    x: If,
                    y: bf,
                    id: ef.getId(tf),
                    timeOffset: oI() - Ef
                  }), sf("undefined" != typeof DragEvent && ff instanceof DragEvent ? af.Drag : ff instanceof MouseEvent ? af.MouseMove : af.TouchMove)
                })), Lf, {
                  trailing: !1
                })),
                zf = [aI("mousemove", Df, bf), aI("touchmove", Df, bf), aI("drag", Df, bf)];
              return vI((() => {
                zf.forEach((ff => ff()))
              }))
            }(ff))), Df("mouseInteraction", (() => function(ff) {
              let {
                mouseInteractionCb: tf,
                doc: If,
                mirror: ef,
                blockClass: Lf,
                blockSelector: nf,
                sampling: Ef
              } = ff;
              if (!1 === Ef.mouseInteraction) return () => {};
              const af = !0 === Ef.mouseInteraction || void 0 === Ef.mouseInteraction ? {} : Ef.mouseInteraction,
                Df = [];
              let zf = null;
              return Object.keys(df).filter((ff => Number.isNaN(Number(ff)) && !ff.endsWith("_Departed") && !1 !== af[ff])).forEach((ff => {
                let Ef = Ot(ff);
                const af = (ff => If => {
                  const Ef = GI(If);
                  if (rI(Ef, Lf, nf, !0)) return;
                  let af = null,
                    Df = ff;
                  if ("pointerType" in If) {
                    switch (If.pointerType) {
                      case "mouse":
                        af = sf.Mouse;
                        break;
                      case "touch":
                        af = sf.Touch;
                        break;
                      case "pen":
                        af = sf.Pen
                    }
                    af === sf.Touch && (df[ff] === df.MouseDown ? Df = "TouchStart" : df[ff] === df.MouseUp && (Df = "TouchEnd"))
                  } else kI(If) && (af = sf.Touch);
                  null !== af ? (zf = af, (Df.startsWith("Touch") && af === sf.Touch || Df.startsWith("Mouse") && af === sf.Mouse) && (af = null)) : df[ff] === df.Click && (af = zf, zf = null);
                  const uf = kI(If) ? If.changedTouches[0] : If;
                  if (!uf) return;
                  const Xf = ef.getId(Ef),
                    {
                      clientX: of,
                      clientY: Cf
                    } = uf;
                  vI(tf)(bf({
                    type: df[Df],
                    id: Xf,
                    x: of,
                    y: Cf
                  }, null !== af && {
                    pointerType: af
                  }))
                })(ff);
                if (window.PointerEvent) switch (df[ff]) {
                  case df.MouseDown:
                  case df.MouseUp:
                    Ef = Ef.replace("mouse", "pointer");
                    break;
                  case df.TouchStart:
                  case df.TouchEnd:
                    return
                }
                Df.push(aI(Ef, af, If))
              })), vI((() => {
                Df.forEach((ff => ff()))
              }))
            }(ff))), Df("scroll", (() => xI(ff))), Df("viewportResize", (() => function(ff, tf) {
              let {
                viewportResizeCb: If
              } = ff, {
                win: bf
              } = tf, ef = -1, Lf = -1;
              return aI("resize", vI(uI(vI((() => {
                const ff = wI(),
                  tf = UI();
                ef === ff && Lf === tf || (If({
                  width: Number(tf),
                  height: Number(ff)
                }), ef = ff, Lf = tf)
              })), 200)), bf)
            }(ff, {
              win: If
            }))), Df("input", (() => function(ff) {
              let {
                inputCb: tf,
                doc: If,
                mirror: ef,
                blockClass: Lf,
                blockSelector: nf,
                ignoreClass: Ef,
                ignoreSelector: af,
                maskInputOptions: df,
                maskInputFn: sf,
                sampling: Df,
                userTriggeredOnInput: zf
              } = ff;

              function uf(ff) {
                let tf = GI(ff);
                const bf = ff.isTrusted,
                  ef = If.defaultView;
                if (tf && ef && !(tf instanceof ef.HTMLElement)) return;
                const Df = tf && tf.tagName;
                if (tf && "OPTION" === Df && (tf = Qf.parentElement(tf)), !tf || !Df || 0 > MI.indexOf(Df) || rI(tf, Lf, nf, !0)) return;
                if (tf.classList.contains(Ef) || af && tf.matches(af)) return;
                let uf = tf.value,
                  of = !1;
                const Cf = Bt(tf) || "";
                "radio" === Cf || "checkbox" === Cf ? of = tf.checked : (df[Df.toLowerCase()] || df[Cf]) && (uf = Tt({
                  element: tf,
                  maskInputOptions: df,
                  tagName: Df,
                  type: Cf,
                  value: uf,
                  maskInputFn: sf
                })), Xf(tf, zf ? {
                  text: uf,
                  isChecked: of,
                  userTriggered: bf
                } : {
                  text: uf,
                  isChecked: of
                });
                const wf = tf.name;
                "radio" === Cf && wf && of && If.querySelectorAll(`input[type="radio"][name="${wf}"]`).forEach((ff => {
                  if (ff !== tf) {
                    const tf = ff.value;
                    Xf(ff, zf ? {
                      text: tf,
                      isChecked: !of,
                      userTriggered: !1
                    } : {
                      text: tf,
                      isChecked: !of
                    })
                  }
                }))
              }

              function Xf(ff, If) {
                const Lf = WI.get(ff);
                if (!Lf || Lf.text !== If.text || Lf.isChecked !== If.isChecked) {
                  WI.set(ff, If);
                  const Lf = ef.getId(ff);
                  vI(tf)(bf(bf({}, If), {}, {
                    id: Lf
                  }))
                }
              }
              const of = ("last" === Df.input ? ["change"] : ["input", "change"]).map((ff => aI(ff, vI(uf), If))), Cf = If.defaultView;
              if (!Cf) return () => {
                of.forEach((ff => ff()))
              };
              const wf = Cf.Object.getOwnPropertyDescriptor(Cf.HTMLInputElement.prototype, "value");
              return wf && wf.set && of.push(...[
                [Cf.HTMLInputElement.prototype, "value"],
                [Cf.HTMLInputElement.prototype, "checked"],
                [Cf.HTMLSelectElement.prototype, "value"],
                [Cf.HTMLTextAreaElement.prototype, "value"],
                [Cf.HTMLSelectElement.prototype, "selectedIndex"],
                [Cf.HTMLOptionElement.prototype, "selected"]
              ].map((ff => XI(ff[0], ff[1], {
                set() {
                  vI(uf)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Cf)))), vI((() => {
                sI(of)
              }))
            }(ff))), Df("mediaInteraction", (() => function(ff) {
              let {
                mediaInteractionCb: tf,
                blockClass: If,
                blockSelector: bf,
                mirror: ef,
                sampling: Lf,
                doc: nf
              } = ff;
              const Ef = vI((ff => uI(vI((Lf => {
                  const nf = GI(Lf);
                  if (!nf || rI(nf, If, bf, !0)) return;
                  const {
                    currentTime: Ef,
                    volume: af,
                    muted: df,
                    playbackRate: sf,
                    loop: Df
                  } = nf;
                  tf({
                    type: ff,
                    id: ef.getId(nf),
                    currentTime: Ef,
                    volume: af,
                    muted: df,
                    playbackRate: sf,
                    loop: Df
                  })
                })), Lf.media || 500))),
                af = [aI("play", Ef(zf.Play), nf), aI("pause", Ef(zf.Pause), nf), aI("seeked", Ef(zf.Seeked), nf), aI("volumechange", Ef(zf.VolumeChange), nf), aI("ratechange", Ef(zf.RateChange), nf)];
              return vI((() => {
                af.forEach((ff => ff()))
              }))
            }(ff))), ff.recordDOM) {
            const tf = function(ff) {
              const tf = new Map,
                If = new Set;
              let bf = !0;
              const ef = ff => {
                  if (bf) try {
                    ff()
                  } catch (ff) {}
                },
                Lf = ff => {
                  var If;
                  const bf = tf.get(ff);
                  if (bf) {
                    for (; null === (If = bf[0]) || void 0 === If ? void 0 : If.ready;) {
                      const ff = bf.shift();
                      (null == ff ? void 0 : ff.emit) && ef(ff.emit)
                    }
                    0 === bf.length && tf.delete(ff)
                  }
                };
              return {
                queueMutation(ff, If) {
                  if (!ff) return void ef(If);
                  const bf = tf.get(ff);
                  bf ? (bf.push({
                    emit: If,
                    ready: !0
                  }), Lf(ff)) : ef(If)
                },
                queuePendingMutation(nf, Ef, af) {
                  if (!bf) return () => {};
                  let df = tf.get(nf);
                  df || (df = [], tf.set(nf, df));
                  const sf = {
                    emit: Ef,
                    ready: !1
                  };
                  df.push(sf);
                  let Df, zf = !1,
                    uf = !1;
                  const Xf = () => {
                    zf || uf || (zf = !0, void 0 !== Df && If.delete(Df), sf.ready = !0, sf.emit = void 0, Lf(nf))
                  };
                  try {
                    Df = ff.setTimeout(Xf, 5e3), zf || uf ? ff.clearTimeout(Df) : If.add(Df)
                  } catch (ff) {
                    Xf()
                  }
                  return tf => {
                    !uf && bf && (uf = !0, void 0 !== Df && (ff.clearTimeout(Df), If.delete(Df)), zf ? tf && ef(af) : (sf.ready = !0, tf || (sf.emit = void 0), Lf(nf)))
                  }
                },
                reset() {
                  bf = !1, If.forEach((tf => ff.clearTimeout(tf))), If.clear(), tf.clear()
                }
              }
            }(If);
            nf.push(tf.reset), Df("styleSheet", (() => function(ff, tf) {
              let {
                styleSheetRuleCb: If,
                mirror: bf,
                stylesheetManager: ef
              } = ff, {
                win: Lf,
                mutationQueue: nf
              } = tf;
              if (!Lf.CSSStyleSheet || !Lf.CSSStyleSheet.prototype) return () => {};
              const Ef = Lf.CSSStyleSheet.prototype.insertRule;
              Lf.CSSStyleSheet.prototype.insertRule = new Proxy(Ef, {
                apply: vI(((ff, tf, Lf) => {
                  const [Ef] = Lf, af = ff.apply(tf, Lf);
                  ef.onCssomSheetMutation(tf);
                  const {
                    id: df,
                    styleId: sf
                  } = gI(tf, bf, ef.styleMirror);
                  return (df && -1 !== df || sf && -1 !== sf) && nf.queueMutation(tf, (() => If({
                    id: df,
                    styleId: sf,
                    adds: [{
                      rule: Ef,
                      index: af
                    }]
                  }))), af
                }), "host")
              }), Lf.CSSStyleSheet.prototype.addRule = function(ff, tf) {
                let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Lf.CSSStyleSheet.prototype.insertRule.apply(this, [`${ff} { ${tf} }`, If])
              };
              const af = Lf.CSSStyleSheet.prototype.deleteRule;
              let df, sf;
              Lf.CSSStyleSheet.prototype.deleteRule = new Proxy(af, {
                apply: vI(((ff, tf, Lf) => {
                  const [Ef] = Lf, af = ff.apply(tf, Lf);
                  ef.onCssomSheetMutation(tf);
                  const {
                    id: df,
                    styleId: sf
                  } = gI(tf, bf, ef.styleMirror);
                  return (df && -1 !== df || sf && -1 !== sf) && nf.queueMutation(tf, (() => If({
                    id: df,
                    styleId: sf,
                    removes: [{
                      index: Ef
                    }]
                  }))), af
                }), "host")
              }), Lf.CSSStyleSheet.prototype.removeRule = function(ff) {
                return Lf.CSSStyleSheet.prototype.deleteRule.apply(this, [ff])
              }, Lf.CSSStyleSheet.prototype.replace && (df = Lf.CSSStyleSheet.prototype.replace, Lf.CSSStyleSheet.prototype.replace = new Proxy(df, {
                apply: vI(((ff, tf, Lf) => {
                  const [Ef] = Lf, af = ff.apply(tf, Lf);
                  try {
                    const ff = null == af ? void 0 : af.then;
                    if (tf.ownerNode || !af || "function" != typeof ff) return af;
                    ef.onCssomSheetMutation(tf);
                    const {
                      id: Lf,
                      styleId: df
                    } = gI(tf, bf, ef.styleMirror);
                    if (!(Lf && -1 !== Lf || df && -1 !== df)) return af;
                    const sf = nf.queuePendingMutation(tf, (() => If({
                      id: Lf,
                      styleId: df,
                      replace: Ef
                    })), (() => {
                      const ff = ut(tf);
                      null !== ff && If({
                        id: Lf,
                        styleId: df,
                        replace: ff
                      })
                    }));
                    try {
                      ff.call(af, (() => sf(!0)), (() => sf(!1)))
                    } catch (If) {
                      sf(!1)
                    }
                  } catch (If) {}
                  return af
                }), "host")
              })), Lf.CSSStyleSheet.prototype.replaceSync && (sf = Lf.CSSStyleSheet.prototype.replaceSync, Lf.CSSStyleSheet.prototype.replaceSync = new Proxy(sf, {
                apply: vI(((ff, tf, Lf) => {
                  const [Ef] = Lf, af = ff.apply(tf, Lf);
                  ef.onCssomSheetMutation(tf);
                  const {
                    id: df,
                    styleId: sf
                  } = gI(tf, bf, ef.styleMirror);
                  return (df && -1 !== df || sf && -1 !== sf) && nf.queueMutation(tf, (() => If({
                    id: df,
                    styleId: sf,
                    replaceSync: Ef
                  }))), af
                }), "host")
              }));
              const Df = {};
              tb("CSSGroupingRule") ? Df.CSSGroupingRule = Lf.CSSGroupingRule : (tb("CSSMediaRule") && (Df.CSSMediaRule = Lf.CSSMediaRule), tb("CSSConditionRule") && (Df.CSSConditionRule = Lf.CSSConditionRule), tb("CSSSupportsRule") && (Df.CSSSupportsRule = Lf.CSSSupportsRule));
              const zf = {};
              return Object.entries(Df).forEach((ff => {
                let [tf, Lf] = ff;
                zf[tf] = {
                  insertRule: Lf.prototype.insertRule,
                  deleteRule: Lf.prototype.deleteRule
                }, Lf.prototype.insertRule = new Proxy(zf[tf].insertRule, {
                  apply: vI(((ff, tf, Lf) => {
                    const [Ef] = Lf, af = ff.apply(tf, Lf);
                    ef.onCssomSheetMutation(tf.parentStyleSheet);
                    const {
                      id: df,
                      styleId: sf
                    } = gI(tf.parentStyleSheet, bf, ef.styleMirror);
                    if (tf.parentStyleSheet && (df && -1 !== df || sf && -1 !== sf)) {
                      const ff = [...qI(tf), af];
                      nf.queueMutation(tf.parentStyleSheet, (() => If({
                        id: df,
                        styleId: sf,
                        adds: [{
                          rule: Ef,
                          index: ff
                        }]
                      })))
                    }
                    return af
                  }), "host")
                }), Lf.prototype.deleteRule = new Proxy(zf[tf].deleteRule, {
                  apply: vI(((ff, tf, Lf) => {
                    const [Ef] = Lf, af = ff.apply(tf, Lf);
                    ef.onCssomSheetMutation(tf.parentStyleSheet);
                    const {
                      id: df,
                      styleId: sf
                    } = gI(tf.parentStyleSheet, bf, ef.styleMirror);
                    if (tf.parentStyleSheet && (df && -1 !== df || sf && -1 !== sf)) {
                      const ff = [...qI(tf), Ef];
                      nf.queueMutation(tf.parentStyleSheet, (() => If({
                        id: df,
                        styleId: sf,
                        removes: [{
                          index: ff
                        }]
                      })))
                    }
                    return af
                  }), "host")
                })
              })), vI((() => {
                Lf.CSSStyleSheet.prototype.insertRule = Ef, Lf.CSSStyleSheet.prototype.deleteRule = af, df && (Lf.CSSStyleSheet.prototype.replace = df), sf && (Lf.CSSStyleSheet.prototype.replaceSync = sf), Object.entries(Df).forEach((ff => {
                  let [tf, If] = ff;
                  If.prototype.insertRule = zf[tf].insertRule, If.prototype.deleteRule = zf[tf].deleteRule
                }))
              }))
            }(ff, {
              win: If,
              mutationQueue: tf
            }))), Df("adoptedStyleSheet", (() => pI(ff, ff.doc))), Df("styleDeclaration", (() => function(ff, tf) {
              let {
                styleDeclarationCb: If,
                mirror: bf,
                ignoreCSSAttributes: ef,
                stylesheetManager: Lf
              } = ff, {
                win: nf,
                mutationQueue: Ef
              } = tf;
              const af = nf.CSSStyleDeclaration.prototype.setProperty;
              nf.CSSStyleDeclaration.prototype.setProperty = new Proxy(af, {
                apply: vI(((ff, tf, nf) => {
                  var af;
                  const [df, sf, Df] = nf, zf = ff.apply(tf, nf);
                  if (ef.has(df)) return zf;
                  const uf = null === (af = tf.parentRule) || void 0 === af ? void 0 : af.parentStyleSheet;
                  Lf.onCssomSheetMutation(uf);
                  const {
                    id: Xf,
                    styleId: of
                  } = gI(uf, bf, Lf.styleMirror);
                  if (Xf && -1 !== Xf || of && -1 !== of) {
                    const ff = qI(tf.parentRule);
                    Ef.queueMutation(uf, (() => If({
                      id: Xf,
                      styleId: of,
                      set: {
                        property: df,
                        value: sf,
                        priority: Df
                      },
                      index: ff
                    })))
                  }
                  return zf
                }), "host")
              });
              const df = nf.CSSStyleDeclaration.prototype.removeProperty;
              return nf.CSSStyleDeclaration.prototype.removeProperty = new Proxy(df, {
                apply: vI(((ff, tf, nf) => {
                  var af;
                  const [df] = nf, sf = ff.apply(tf, nf);
                  if (ef.has(df)) return sf;
                  const Df = null === (af = tf.parentRule) || void 0 === af ? void 0 : af.parentStyleSheet;
                  Lf.onCssomSheetMutation(Df);
                  const {
                    id: zf,
                    styleId: uf
                  } = gI(Df, bf, Lf.styleMirror);
                  if (zf && -1 !== zf || uf && -1 !== uf) {
                    const ff = qI(tf.parentRule);
                    Ef.queueMutation(Df, (() => If({
                      id: zf,
                      styleId: uf,
                      remove: {
                        property: df
                      },
                      index: ff
                    })))
                  }
                  return sf
                }), "host")
              }), vI((() => {
                nf.CSSStyleDeclaration.prototype.setProperty = af, nf.CSSStyleDeclaration.prototype.removeProperty = df
              }))
            }(ff, {
              win: If,
              mutationQueue: tf
            }))), ff.collectFonts && Df("font", (() => function(ff) {
              let {
                fontCb: tf,
                doc: If
              } = ff;
              const bf = If.defaultView;
              if (!bf) return () => {};
              const ef = [],
                Lf = new WeakMap,
                nf = bf.FontFace;
              bf.FontFace = function(ff, tf, If) {
                const bf = new nf(ff, tf, If);
                return Lf.set(bf, {
                  family: ff,
                  buffer: "string" != typeof tf,
                  descriptors: If,
                  fontSource: "string" == typeof tf ? tf : JSON.stringify(Array.from(new Uint8Array(tf)))
                }), bf
              };
              const Ef = Bf(If.fonts, "add", (function(ff) {
                return function(If) {
                  return setTimeout(vI((() => {
                    const ff = Lf.get(If);
                    ff && (tf(ff), Lf.delete(If))
                  })), 0), ff.apply(this, [If])
                }
              }));
              return ef.push((() => {
                bf.FontFace = nf
              })), ef.push(Ef), vI((() => {
                ef.forEach((ff => ff()))
              }))
            }(ff)))
          }
          Df("selection", (() => function(ff) {
            const {
              doc: tf,
              mirror: If,
              blockClass: bf,
              blockSelector: ef,
              selectionCb: Lf
            } = ff;
            let nf = !0;
            const Ef = vI((() => {
              const ff = tf.getSelection();
              if (!ff || nf && (null == ff ? void 0 : ff.isCollapsed)) return;
              nf = ff.isCollapsed || !1;
              const Ef = [],
                af = ff.rangeCount || 0;
              for (let tf = 0; af > tf; tf++) {
                const {
                  startContainer: Lf,
                  startOffset: nf,
                  endContainer: af,
                  endOffset: df
                } = ff.getRangeAt(tf);
                rI(Lf, bf, ef, !0) || rI(af, bf, ef, !0) || Ef.push({
                  start: If.getId(Lf),
                  startOffset: nf,
                  end: If.getId(af),
                  endOffset: df
                })
              }
              Lf({
                zD: Ef
              })
            }));
            return Ef(), aI("selectionchange", Ef)
          }(ff))), Df("customElement", (() => function(ff) {
            let {
              doc: tf,
              customElementCb: If
            } = ff;
            const bf = tf.defaultView;
            return bf && bf.customElements ? Bf(bf.customElements, "define", (function(ff) {
              return function(tf, bf, ef) {
                try {
                  If({
                    define: {
                      name: tf
                    }
                  })
                } catch (ff) {
                  console.warn(`Custom element callback failed for ${tf}`)
                }
                return ff.apply(this, [tf, bf, ef])
              }
            })) : () => {}
          }(ff)));
          for (const tf of ff.plugins) Df(`plugin:${tf.name}`, (() => tf.observer(tf.callback, If, tf.options)))
        } catch (ff) {
          try {
            Ef()
          } catch (ff) {}
          throw ff
        }
        return Ef
      }

      function fb(ff) {
        return void 0 !== window[ff]
      }

      function tb(ff) {
        return Boolean(void 0 !== window[ff] && window[ff].prototype && "insertRule" in window[ff].prototype && "deleteRule" in window[ff].prototype)
      }
      var Ib = class {
          constructor(ff) {
            nt(this, "generateIdFn", void 0), nt(this, "iframeRemoteIdToLocalIdMap", new WeakMap), nt(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ff
          }
          getId(ff, tf, If, bf) {
            if (0 > tf) return tf;
            const ef = If || this.getRemoteIdToLocalIdMap(ff),
              Lf = bf || this.getLocalIdToRemoteIdMap(ff);
            let nf = ef.get(tf);
            return void 0 === nf && (nf = this.generateIdFn(), ef.set(tf, nf), Lf.set(nf, tf)), nf
          }
          getIds(ff, tf) {
            const If = this.getRemoteIdToLocalIdMap(ff),
              bf = this.getLocalIdToRemoteIdMap(ff);
            return tf.map((tf => this.getId(ff, tf, If, bf)))
          }
          getRemoteId(ff, tf, If) {
            var bf;
            return "number" != typeof tf || 0 > tf ? tf : null !== (bf = (If || this.getLocalIdToRemoteIdMap(ff)).get(tf)) && void 0 !== bf ? bf : -1
          }
          getRemoteIds(ff, tf) {
            const If = this.getLocalIdToRemoteIdMap(ff);
            return tf.map((tf => this.getRemoteId(ff, tf, If)))
          }
          reset(ff) {
            if (!ff) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ff), this.iframeLocalIdToRemoteIdMap.delete(ff)
          }
          getRemoteIdToLocalIdMap(ff) {
            let tf = this.iframeRemoteIdToLocalIdMap.get(ff);
            return tf || (tf = new Map, this.iframeRemoteIdToLocalIdMap.set(ff, tf)), tf
          }
          getLocalIdToRemoteIdMap(ff) {
            let tf = this.iframeLocalIdToRemoteIdMap.get(ff);
            return tf || (tf = new Map, this.iframeLocalIdToRemoteIdMap.set(ff, tf)), tf
          }
        },
        bb = class {
          constructor(ff) {
            nt(this, "iframes", new WeakMap), nt(this, "crossOriginIframeMap", new WeakMap), nt(this, "crossOriginIframeMirror", new Ib(ht)), nt(this, "crossOriginIframeStyleMirror", void 0), nt(this, "crossOriginIframeRootIdMap", new WeakMap), nt(this, "mirror", void 0), nt(this, "mutationCb", void 0), nt(this, "wrappedEmit", void 0), nt(this, "loadListener", void 0), nt(this, "pageHideListener", void 0), nt(this, "stylesheetManager", void 0), nt(this, "recordCrossOriginIframes", void 0), nt(this, "messageHandler", void 0), nt(this, "nestedIframeListeners", new Map), nt(this, "attachedWindows", new WeakMap), nt(this, "attachedDocuments", new WeakMap), nt(this, "attachedIframes", new Map), nt(this, "loadListenerDisposers", new WeakMap), nt(this, "iframeElementsById", new Map), nt(this, "pageHideHandlers", new WeakMap), this.mutationCb = ff.mutationCb, this.wrappedEmit = ff.wrappedEmit, this.stylesheetManager = ff.stylesheetManager, this.recordCrossOriginIframes = ff.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Ib(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ff.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ff) {
            this.iframes.set(ff, !0), ff.contentWindow && this.crossOriginIframeMap.set(ff.contentWindow, ff)
          }
          registerLoadListenerDisposer(ff, tf) {
            let If = this.loadListenerDisposers.get(ff);
            If || (If = new Set, this.loadListenerDisposers.set(ff, If)), If.add(tf);
            const bf = this.mirror.getId(ff); - 1 !== bf && this.iframeElementsById.set(bf, ff)
          }
          getIframeElementById(ff) {
            var tf, If, bf;
            return null !== (tf = null !== (If = null === (bf = this.attachedIframes.get(ff)) || void 0 === bf ? void 0 : bf.element) && void 0 !== If ? If : this.iframeElementsById.get(ff)) && void 0 !== tf ? tf : null
          }
          forgetIframeId(ff) {
            this.attachedIframes.delete(ff), this.iframeElementsById.delete(ff)
          }
          disposeLoadListeners(ff) {
            const tf = this.loadListenerDisposers.get(ff);
            tf && (tf.forEach((ff => cI(ff))), this.loadListenerDisposers.delete(ff))
          }
          removePageHideListener(ff) {
            const tf = this.pageHideHandlers.get(ff);
            tf && (tf.forEach((ff => {
              let {
                win: tf,
                handler: If
              } = ff;
              dI(tf, "pagehide", If)
            })), this.pageHideHandlers.delete(ff))
          }
          addLoadListener(ff) {
            this.loadListener = ff
          }
          addPageHideListener(ff) {
            this.pageHideListener = ff
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(ff, tf) {
            const If = this.mirror.getId(ff);
            return this.attachedIframes.set(If, {
              element: ff,
              content: tf
            }), If
          }
          attachIframe(ff, tf) {
            var If;
            const bf = this.trackIframeContent(ff, tf);
            if (ff.contentDocument) {
              let tf = this.attachedDocuments.get(ff);
              tf || (tf = new Set, this.attachedDocuments.set(ff, tf)), tf.add(ff.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: bf,
                nextId: null,
                node: tf
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const ef = ff.contentWindow;
            if (this.recordCrossOriginIframes && ef && !this.nestedIframeListeners.has(ef)) {
              const tf = this.handleMessage.bind(this);
              cI((() => {
                ef.addEventListener("message", tf), this.nestedIframeListeners.set(ef, tf);
                let If = this.attachedWindows.get(ff);
                If || (If = new Set, this.attachedWindows.set(ff, If)), If.add(ef)
              }))
            }
            cI((() => {
              const tf = ff.contentWindow;
              if (!tf) return;
              let If = this.pageHideHandlers.get(ff);
              if (If)
                for (const ff of If)
                  if (ff.win === tf) return;
              const bf = () => {
                var tf;
                null === (tf = this.pageHideListener) || void 0 === tf || tf.call(this, ff), ff.contentDocument && this.mirror.removeNodeFromMap(ff.contentDocument)
              };
              tf.addEventListener("pagehide", bf), If || (If = new Set, this.pageHideHandlers.set(ff, If)), If.add({
                win: tf,
                handler: bf
              })
            })), null === (If = this.loadListener) || void 0 === If || If.call(this, ff), ff.contentDocument && ff.contentDocument.adoptedStyleSheets && ff.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ff.contentDocument.adoptedStyleSheets, this.mirror.getId(ff.contentDocument))
          }
          handleMessage(ff) {
            const tf = ff;
            if ("rrweb" !== tf.data.type || tf.origin !== tf.data.origin) return;
            if (!ff.source) return;
            const If = this.crossOriginIframeMap.get(ff.source);
            if (!If) return;
            const bf = this.transformCrossOriginEvent(If, tf.data.event);
            bf && this.wrappedEmit(bf, tf.data.isCheckout)
          }
          transformCrossOriginEvent(ff, tf) {
            switch (tf.type) {
              case Ef.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ff), this.crossOriginIframeStyleMirror.reset(ff), this.replaceIdOnNode(tf.data.node, ff);
                const If = tf.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ff, If), this.patchRootIdOnNode(tf.data.node, If), this.trackIframeContent(ff, tf.data.node), {
                  timestamp: tf.timestamp,
                  type: Ef.IncrementalSnapshot,
                  data: {
                    source: af.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ff),
                      nextId: null,
                      node: tf.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Ef.Meta:
              case Ef.Load:
              case Ef.DomContentLoaded:
                return !1;
              case Ef.Plugin:
                return tf;
              case Ef.Custom:
                return this.replaceIds(tf.data.payload, ff, ["id", "parentId", "previousId", "nextId"]), tf;
              case Ef.IncrementalSnapshot:
                switch (tf.data.source) {
                  case af.Mutation:
                    return tf.data.adds.forEach((tf => {
                      this.replaceIds(tf, ff, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(tf.node, ff);
                      const If = this.crossOriginIframeRootIdMap.get(ff);
                      If && this.patchRootIdOnNode(tf.node, If)
                    })), tf.data.removes.forEach((tf => {
                      this.replaceIds(tf, ff, ["parentId", "id"])
                    })), tf.data.attributes.forEach((tf => {
                      this.replaceIds(tf, ff, ["id"])
                    })), tf.data.texts.forEach((tf => {
                      this.replaceIds(tf, ff, ["id"])
                    })), tf;
                  case af.Drag:
                  case af.TouchMove:
                  case af.MouseMove:
                    return tf.data.positions.forEach((tf => {
                      this.replaceIds(tf, ff, ["id"])
                    })), tf;
                  case af.ViewportResize:
                    return !1;
                  case af.MediaInteraction:
                  case af.MouseInteraction:
                  case af.Scroll:
                  case af.CanvasMutation:
                  case af.Input:
                    return this.replaceIds(tf.data, ff, ["id"]), tf;
                  case af.StyleSheetRule:
                  case af.StyleDeclaration:
                    return this.replaceIds(tf.data, ff, ["id"]), this.replaceStyleIds(tf.data, ff, ["styleId"]), tf;
                  case af.Font:
                    return tf;
                  case af.Selection:
                    return tf.data.zD.forEach((tf => {
                      this.replaceIds(tf, ff, ["start", "end"])
                    })), tf;
                  case af.AdoptedStyleSheet:
                    var If;
                    return this.replaceIds(tf.data, ff, ["id"]), this.replaceStyleIds(tf.data, ff, ["styleIds"]), null === (If = tf.data.styles) || void 0 === If || If.forEach((tf => {
                      this.replaceStyleIds(tf, ff, ["styleId"])
                    })), tf
                }
            }
            return !1
          }
          replace(ff, tf, If, bf) {
            for (const ef of bf)(Array.isArray(tf[ef]) || "number" == typeof tf[ef]) && (tf[ef] = Array.isArray(tf[ef]) ? ff.getIds(If, tf[ef]) : ff.getId(If, tf[ef]));
            return tf
          }
          replaceIds(ff, tf, If) {
            return this.replace(this.crossOriginIframeMirror, ff, tf, If)
          }
          replaceStyleIds(ff, tf, If) {
            return this.replace(this.crossOriginIframeStyleMirror, ff, tf, If)
          }
          replaceIdOnNode(ff, tf) {
            this.replaceIds(ff, tf, ["id", "rootId"]), "childNodes" in ff && ff.childNodes.forEach((ff => {
              this.replaceIdOnNode(ff, tf)
            }))
          }
          patchRootIdOnNode(ff, tf) {
            ff.type === uf.Document || ff.rootId || (ff.rootId = tf), "childNodes" in ff && ff.childNodes.forEach((ff => {
              this.patchRootIdOnNode(ff, tf)
            }))
          }
          removeIframeById(ff) {
            const tf = this.attachedIframes.get(ff),
              If = (null == tf ? void 0 : tf.element) || this.iframeElementsById.get(ff) || this.mirror.Ey(ff);
            if (this.iframeElementsById.delete(ff), If) {
              const ff = If.contentWindow,
                tf = this.attachedWindows.get(If);
              tf && (tf.forEach((ff => {
                const tf = this.nestedIframeListeners.get(ff);
                tf && (dI(ff, "message", tf), this.nestedIframeListeners.delete(ff)), this.crossOriginIframeMap.delete(ff)
              })), this.attachedWindows.delete(If)), ff && this.nestedIframeListeners.has(ff) && (dI(ff, "message", this.nestedIframeListeners.get(ff)), this.nestedIframeListeners.delete(ff)), ff && this.crossOriginIframeMap.delete(ff), this.iframes.delete(If), this.disposeLoadListeners(If), this.removePageHideListener(If);
              const bf = this.attachedDocuments.get(If);
              bf && (bf.forEach((ff => {
                cI((() => this.mirror.removeNodeFromMap(ff)))
              })), cI((() => iI(If, bf))), this.attachedDocuments.delete(If))
            }
            tf && this.attachedIframes.delete(ff)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ff = [];
            this.attachedIframes.forEach(((tf, If) => {
              this.mirror.has(If) || ff.push(If)
            })), ff.forEach((ff => this.removeIframeById(ff)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ff, tf) => {
              let {
                content: If
              } = ff;
              this.mirror.has(tf) ? this.mutationCb({
                adds: [{
                  parentId: tf,
                  nextId: null,
                  node: If
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(tf)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && dI(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ff, tf) => {
              dI(tf, "message", ff)
            })), this.nestedIframeListeners.clear();
            const ff = new Set;
            this.iframeElementsById.forEach((tf => ff.add(tf))), this.attachedIframes.forEach((tf => {
              let {
                element: If
              } = tf;
              return ff.add(If)
            })), ff.forEach((ff => {
              this.disposeLoadListeners(ff), this.removePageHideListener(ff)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        eb = class {
          constructor(ff) {
            nt(this, "shadowDoms", new WeakSet), nt(this, "mutationCb", void 0), nt(this, "scrollCb", void 0), nt(this, "bypassOptions", void 0), nt(this, "mirror", void 0), nt(this, "restoreHandlers", []), this.mutationCb = ff.mutationCb, this.scrollCb = ff.scrollCb, this.bypassOptions = ff.bypassOptions, this.mirror = ff.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ff, tf) {
            var If, ef;
            if (!ct(ff)) return;
            if (this.shadowDoms.has(ff)) return;
            this.shadowDoms.add(ff);
            const Lf = null !== (If = null === (ef = Qf.host(ff)) || void 0 === ef ? void 0 : ef.ownerDocument) && void 0 !== If ? If : tf,
              {
                observer: nf,
                buffer: Ef
              } = ZI(bf(bf({}, this.bypassOptions), {}, {
                doc: Lf,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ff);
            this.restoreHandlers.push({
              doc: Lf,
              handler() {
                nf.disconnect(), Ef.destroy(), Ef.releaseCanvasManager();
                const ff = NI.indexOf(Ef); - 1 !== ff && NI.splice(ff, 1)
              }
            }), this.restoreHandlers.push({
              doc: Lf,
              handler: xI(bf(bf({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ff,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ff.adoptedStyleSheets && ff.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ff.adoptedStyleSheets, this.mirror.getId(Qf.host(ff))), this.restoreHandlers.push({
                doc: Lf,
                handler: pI({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ff)
              })
            }), 0)
          }
          observeAttachShadow(ff) {
            cI((() => {
              const tf = ff.contentWindow,
                If = ff.contentDocument;
              tf && If && this.patchAttachShadow(tf.Element, If)
            }))
          }
          patchAttachShadow(ff, tf) {
            const If = this;
            this.restoreHandlers.push({
              doc: tf,
              handler: Bf(ff.prototype, "attachShadow", (function(ff) {
                return function(bf) {
                  const ef = ff.call(this, bf),
                    Lf = Qf.shadowRoot(this);
                  return Lf && AI(this) && If.addShadowRoot(Lf, tf), ef
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ff => {
              let {
                handler: tf
              } = ff;
              try {
                tf()
              } catch (tf) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ff) {
            const tf = [];
            for (const If of this.restoreHandlers)
              if (If.doc === ff) try {
                If.handler()
              } catch (ff) {} else tf.push(If);
            this.restoreHandlers = tf
          }
        },
        Lb = "skip-frame";

      function nb(ff) {
        if ("object" != typeof ff || null === ff) return !1;
        const {
          x: tf,
          y: If,
          width: bf,
          height: ef
        } = ff;
        return Number.isFinite(tf) && Number.isFinite(If) && Number.isFinite(bf) && Number.isFinite(ef) && bf >= 0 && ef >= 0
      }
      for (var Eb = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ab = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), db = 0; 64 > db; db++) ab[Eb.charCodeAt(db)] = db;
      var cb = function(ff) {
          var tf, If = new Uint8Array(ff),
            bf = If.length,
            ef = "";
          for (tf = 0; bf > tf; tf += 3) ef += Eb[If[tf] >> 2], ef += Eb[(3 & If[tf]) << 4 | If[tf + 1] >> 4], ef += Eb[(15 & If[tf + 1]) << 2 | If[tf + 2] >> 6], ef += Eb[63 & If[tf + 2]];
          return bf % 3 == 2 ? ef = ef.substring(0, ef.length - 1) + "=" : bf % 3 == 1 && (ef = ef.substring(0, ef.length - 2) + "=="), ef
        },
        sb = !1,
        Db = new Map,
        zb = (ff, tf, If) => {
          if (!ff || !ob(ff, tf) && "object" != typeof ff) return;
          const bf = function(ff, tf) {
            let If = Db.get(ff);
            return If || (If = new Map, Db.set(ff, If)), If.has(tf) || If.set(tf, []), If.get(tf)
          }(If, ff.constructor.name);
          let ef = bf.indexOf(ff);
          return -1 === ef && (ef = bf.length, bf.push(ff)), ef
        };

      function ub(ff, tf, If, bf) {
        if (ff instanceof Array) return ff.map((ff => ub(ff, tf, If, bf)));
        if (null === ff) return ff;
        if (ff instanceof Float32Array || ff instanceof Float64Array || ff instanceof Int32Array || ff instanceof Uint32Array || ff instanceof Uint8Array || ff instanceof Uint16Array || ff instanceof Int16Array || ff instanceof Int8Array || ff instanceof Uint8ClampedArray) return {
          rr_type: ff.constructor.name,
          args: [Object.values(ff)]
        };
        if (ff instanceof ArrayBuffer) return {
          rr_type: ff.constructor.name,
          base64: cb(ff)
        };
        if (ff instanceof DataView) return {
          rr_type: ff.constructor.name,
          args: [ub(ff.buffer, tf, If, bf), ff.byteOffset, ff.byteLength]
        };
        if (ff instanceof HTMLImageElement) {
          const tf = ff.constructor.name,
            {
              src: If
            } = ff;
          return {
            rr_type: tf,
            src: If
          }
        }
        if (ff instanceof HTMLCanvasElement) {
          const tf = "HTMLImageElement";
          let If;
          try {
            If = ff.toDataURL(bf.type, bf.quality)
          } catch (ff) {
            throw function(ff) {
              "SecurityError" === (null == ff ? void 0 : ff.name) ? sb || (sb = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ff)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ff)
            }(ff), ff
          }
          return {
            rr_type: tf,
            src: If
          }
        }
        return ff instanceof ImageData ? {
          rr_type: ff.constructor.name,
          args: [ub(ff.data, tf, If, bf), ff.width, ff.height]
        } : ob(ff, tf) || "object" == typeof ff ? {
          rr_type: ff.constructor.name,
          index: zb(ff, tf, If)
        } : ff
      }
      var Xb = (ff, tf, If, bf) => ff.map((ff => ub(ff, tf, If, bf))),
        ob = (ff, tf) => {
          const If = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ff => "function" == typeof tf[ff]));
          return Boolean(If.find((If => ff instanceof tf[If])))
        },
        Cb = ["webgl", "webgl2"];

      function wb(ff) {
        return "nodeType" in ff
      }

      function Ub(ff, tf, If, ef) {
        const Lf = [];
        try {
          if (ef) {
            const ef = function(ff, tf, If) {
              const ef = ff.GPUCanvasContext;
              if ((null == ef ? void 0 : ef.prototype) && "function" == typeof ef.prototype.configure) return Bf(ef.prototype, "configure", (function(ef) {
                return function(Lf) {
                  const nf = function(ff) {
                    const {
                      canvas: tf
                    } = ff;
                    return tf && "object" == typeof tf ? tf : null
                  }(this);
                  if (!nf || wb(nf) && rI(nf, tf, If, !0)) return ef.call(this, Lf);
                  wb(nf) && !("__context" in nf) && (nf.__context = "webgpu");
                  const Ef = function(ff) {
                    const tf = ff.GPUTextureUsage;
                    return tf ? tf.COPY_SRC | tf.RENDER_ATTACHMENT : null
                  }(ff);
                  return ef.call(this, null !== Ef && Lf ? bf(bf({}, Lf), {}, {
                    usage: "number" == typeof Lf.usage ? Lf.usage | Ef : Ef
                  }) : Lf)
                }
              }))
            }(ff, tf, If);
            ef && Lf.push(ef)
          }
          const nf = Bf(ff.HTMLCanvasElement.prototype, "getContext", (function(ff) {
            return function(bf) {
              const Lf = function(ff) {
                return "experimental-webgl" === ff ? "webgl" : ff
              }(bf);
              for (var nf = arguments.length, Ef = new Array(nf > 1 ? nf - 1 : 0), af = 1; af < nf; af++) Ef[af - 1] = arguments[af];
              if (!rI(this, tf, If, !0) && ("__context" in this || (this.__context = Lf), ef && Cb.includes(Lf)))
                if (Ef[0] && "object" == typeof Ef[0]) {
                  const ff = Ef[0];
                  ff.preserveDrawingBuffer || (ff.preserveDrawingBuffer = !0)
                } else Ef.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ff.apply(this, [bf, ...Ef])
            }
          }));
          Lf.push(nf)
        } catch (ff) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Lf.forEach((ff => ff()))
        }
      }

      function Jb(ff, tf, If, bf, ef, Lf, nf) {
        const Ef = [],
          af = Object.getOwnPropertyNames(ff);
        for (const df of af)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(df)) try {
            if ("function" != typeof ff[df]) continue;
            const af = Bf(ff, df, (function(ff) {
              return function() {
                for (var Ef = arguments.length, af = new Array(Ef), sf = 0; sf < Ef; sf++) af[sf] = arguments[sf];
                const Df = ff.apply(this, af);
                if (zb(Df, Lf, this), this.canvas && "tagName" in this.canvas && !rI(this.canvas, bf, ef, !0)) {
                  let bf;
                  try {
                    bf = Xb(af, Lf, this, nf)
                  } catch (ff) {}
                  bf && If(this.canvas, {
                    type: tf,
                    property: df,
                    args: bf
                  })
                }
                return Df
              }
            }));
            Ef.push(af)
          } catch (Lf) {
            const nf = XI(ff, df, {
              set(ff) {
                this.canvas && "tagName" in this.canvas && !rI(this.canvas, bf, ef, !0) && If(this.canvas, {
                  type: tf,
                  property: df,
                  args: [ff],
                  setter: !0
                })
              }
            });
            Ef.push(nf)
          }
        return Ef
      }
      var rb = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Tb = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", rb], {
          type: "text/javascript;charset=utf-8"
        });

      function Ob(ff) {
        let tf;
        try {
          if (tf = Tb && (self.URL || self.webkitURL).createObjectURL(Tb), !tf) throw "";
          const If = new Worker(tf, {
            name: null == ff ? void 0 : ff.name
          });
          return If.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(tf)
          })), If
        } catch (tf) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(rb), {
            name: null == ff ? void 0 : ff.name
          })
        }
      }
      var kb = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Kb(ff) {
        for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
        console.warn(`[replay] canvas capture: ${ff}`, ...If)
      }
      var lb, Bb, Qb, Yb = class {
          onFullSnapshot() {
            var ff;
            null === (ff = this.resetFrameDedup) || void 0 === ff || ff.call(this)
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
          constructor(ff) {
            nt(this, "pendingCanvasMutations", new Map), nt(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), nt(this, "mirror", void 0), nt(this, "mutationCb", void 0), nt(this, "resetObservers", void 0), nt(this, "frozen", !1), nt(this, "locked", !1), nt(this, "rafIdTimestamp", null), nt(this, "rafIdFlush", null), nt(this, "refCount", 0), nt(this, "torndown", !1), nt(this, "resetFrameDedup", null), nt(this, "processMutation", ((ff, tf) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ff) || this.pendingCanvasMutations.set(ff, []), this.pendingCanvasMutations.get(ff).push(tf)
            }));
            const {
              sampling: tf = "all",
              win: If,
              blockClass: bf,
              blockSelector: ef,
              recordCanvas: Lf,
              dataURLOptions: nf,
              resolutionScale: Ef,
              canvasMasking: af
            } = ff;
            this.mutationCb = ff.mutationCb, this.mirror = ff.mirror, Lf && "all" === tf && this.initCanvasMutationObserver(If, bf, ef, nf), Lf && "number" == typeof tf && this.initCanvasFPSObserver(tf, If, bf, ef, {
              dataURLOptions: nf,
              resolutionScale: Ef,
              canvasMasking: af
            })
          }
          initCanvasFPSObserver(ff, tf, If, bf, ef) {
            var nf = this;
            if (!("OffscreenCanvas" in tf)) return void Kb("disabled because this browser does not support OffscreenCanvas");
            const Ef = "number" == typeof ef.resolutionScale && Number.isFinite(ef.resolutionScale) ? Math.min(1, Math.max(.1, ef.resolutionScale)) : 1,
              af = Ub(tf, If, bf, !0),
              df = new Map;
            let sf;
            try {
              sf = new Ob
            } catch (ff) {
              return Kb(`disabled because the encode worker did not start. ${kb}`, ff), void af()
            }
            let zf = !1;
            sf.onerror = ff => {
              var tf;
              zf = !0, Kb(`stopped because the encode worker failed. ${kb}`, ff), cancelAnimationFrame(Cf), null === (tf = sf.terminate) || void 0 === tf || tf.call(sf), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              sf.postMessage({
                resetFrameDedup: !0
              })
            }, sf.onmessage = ff => {
              const {
                id: tf
              } = ff.data;
              if (df.set(tf, !1), !("base64" in ff.data)) return;
              const {
                base64: If,
                type: bf,
                displayWidth: ef,
                displayHeight: Lf
              } = ff.data;
              this.mutationCb({
                id: tf,
                type: Df["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, ef, Lf]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: If
                      }],
                      type: bf
                    }]
                  }, 0, 0, ef, Lf]
                }],
                displayWidth: ef,
                displayHeight: Lf
              })
            };
            let uf = !1,
              Xf = !1;
            const of = 1e3 / ff;
            let Cf, wf = 0;
            const Uf = ff => {
              var af;
              zf || (wf && of > ff - wf || (wf = ff, (() => {
                const ff = [],
                  ef = tf => {
                    try {
                      tf.querySelectorAll("canvas").forEach((tf => {
                        rI(tf, If, bf, !0) || ff.push(tf)
                      })), tf.querySelectorAll("*").forEach((ff => {
                        ff.shadowRoot && ef(ff.shadowRoot)
                      }))
                    } catch (ff) {}
                  };
                return ef(tf.document), ff
              })().forEach((af = Lf((function*(ff) {
                const tf = nf.mirror.getId(ff);
                if (-1 !== tf && !df.get(tf) && 0 !== ff.width && 0 !== ff.height) {
                  df.set(tf, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ff.__context)) {
                      var If, bf;
                      const ef = ff.getContext(ff.__context);
                      if (null == ef || null === (If = ef.isContextLost) || void 0 === If ? void 0 : If.call(ef)) return void df.set(tf, !1);
                      !1 === (null == ef || null === (bf = ef.getContextAttributes()) || void 0 === bf ? void 0 : bf.preserveDrawingBuffer) && ef.clear(ef.COLOR_BUFFER_BIT)
                    }
                    const Lf = ff.clientWidth || ff.width,
                      nf = ff.clientHeight || ff.height,
                      af = Math.max(1, Math.round(Lf * Ef)),
                      Df = Math.max(1, Math.round(nf * Ef)),
                      zf = function(ff, tf, If, bf, ef, Lf) {
                        if (!ff || "function" != typeof ff.regionsFn) return;
                        let nf;
                        try {
                          nf = ff.regionsFn(tf)
                        } catch (ff) {
                          return Lb
                        }
                        if (void 0 === nf) return;
                        if (!Array.isArray(nf) || !nf.every(nb)) return Lb;
                        const Ef = If / ef,
                          af = bf / Lf;
                        return nf.filter((ff => ff.width > 0 && ff.height > 0)).map((ff => {
                          const tf = Math.floor(ff.x * Ef),
                            If = Math.floor(ff.y * af);
                          return {
                            x: tf,
                            y: If,
                            width: Math.ceil((ff.x + ff.width) * Ef) - tf,
                            height: Math.ceil((ff.y + ff.height) * af) - If
                          }
                        }))
                      }(ef.canvasMasking, ff, af, Df, Lf, nf);
                    if ("skip-frame" === zf) return uf || (uf = !0, Kb("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void df.set(tf, !1);
                    const Xf = yield createImageBitmap(ff, 1 > Ef ? {
                      resizeWidth: af,
                      resizeHeight: Df,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: af,
                      resizeHeight: Df
                    });
                    sf.postMessage({
                      id: tf,
                      bitmap: Xf,
                      width: af,
                      height: Df,
                      displayWidth: Lf,
                      displayHeight: nf,
                      dataURLOptions: ef.dataURLOptions,
                      maskRegions: zf
                    }, [Xf])
                  } catch (ff) {
                    Xf || (Xf = !0, Kb("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ff)), df.set(tf, !1)
                  }
                }
              })), function(ff) {
                return af.apply(this, arguments)
              }))), Cf = requestAnimationFrame(Uf))
            };
            Cf = requestAnimationFrame(Uf), this.resetObservers = () => {
              var ff;
              af(), cancelAnimationFrame(Cf), null === (ff = sf.terminate) || void 0 === ff || ff.call(sf), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ff, tf, If, bf) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const ef = Ub(ff, tf, If, !1),
              Lf = function(ff, tf, If, bf, ef) {
                const Lf = [],
                  nf = Object.getOwnPropertyNames(tf.CanvasRenderingContext2D.prototype);
                for (const Ef of nf) try {
                  if ("function" != typeof tf.CanvasRenderingContext2D.prototype[Ef]) continue;
                  const nf = Bf(tf.CanvasRenderingContext2D.prototype, Ef, (function(Lf) {
                    return function() {
                      for (var nf = arguments.length, af = new Array(nf), df = 0; df < nf; df++) af[df] = arguments[df];
                      return rI(this.canvas, If, bf, !0) || setTimeout((() => {
                        let If;
                        try {
                          If = Xb(af, tf, this, ef)
                        } catch (ff) {
                          return
                        }
                        ff(this.canvas, {
                          type: Df["2D"],
                          property: Ef,
                          args: If
                        })
                      }), 0), Lf.apply(this, af)
                    }
                  }));
                  Lf.push(nf)
                } catch (ef) {
                  const nf = XI(tf.CanvasRenderingContext2D.prototype, Ef, {
                    set(tf) {
                      rI(this.canvas, If, bf, !0) || ff(this.canvas, {
                        type: Df["2D"],
                        property: Ef,
                        args: [tf],
                        setter: !0
                      })
                    }
                  });
                  Lf.push(nf)
                }
                return () => {
                  Lf.forEach((ff => ff()))
                }
              }(this.processMutation.bind(this), ff, tf, If, bf),
              nf = function(ff, tf, If, bf, ef) {
                const Lf = [];
                return void 0 !== tf.WebGLRenderingContext && Lf.push(...Jb(tf.WebGLRenderingContext.prototype, Df.WebGL, ff, If, bf, tf, ef)), void 0 !== tf.WebGL2RenderingContext && Lf.push(...Jb(tf.WebGL2RenderingContext.prototype, Df.WebGL2, ff, If, bf, tf, ef)), () => {
                  Lf.forEach((ff => ff()))
                }
              }(this.processMutation.bind(this), ff, tf, If, bf);
            this.resetObservers = () => {
              ef(), Lf(), nf()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ff = tf => {
              this.rafStamps.latestId = tf, this.rafIdTimestamp = requestAnimationFrame(ff)
            };
            this.rafIdTimestamp = requestAnimationFrame(ff)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ff, tf) => {
              const If = this.mirror.getId(tf);
              this.flushPendingCanvasMutationFor(tf, If)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ff, tf) {
            if (this.frozen || this.locked) return;
            const If = this.pendingCanvasMutations.get(ff);
            if (!If || -1 === tf) return;
            const bf = If.map((ff => function(ff, tf) {
                if (null == ff) return {};
                var If, bf, ef = function(ff, tf) {
                  if (null == ff) return {};
                  var If = {};
                  for (var bf in ff)
                    if ({}.hasOwnProperty.call(ff, bf)) {
                      if (tf.includes(bf)) continue;
                      If[bf] = ff[bf]
                    } return If
                }(ff, tf);
                if (Object.getOwnPropertySymbols) {
                  var Lf = Object.getOwnPropertySymbols(ff);
                  for (bf = 0; Lf.length > bf; bf++) tf.includes(If = Lf[bf]) || {}.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
                }
                return ef
              }(ff, nf))),
              {
                type: ef
              } = If[0];
            this.mutationCb({
              id: tf,
              type: ef,
              commands: bf
            }), this.pendingCanvasMutations.delete(ff)
          }
        },
        Ab = class {
          constructor(ff) {
            var tf;
            nt(this, "trackedLinkElements", new WeakSet), nt(this, "pendingDeferredSheets", new Set), nt(this, "mutationCb", void 0), nt(this, "adoptedStyleSheetCb", void 0), nt(this, "maskAllElementAttributes", void 0), nt(this, "maskAttributeFn", void 0), nt(this, "styleMirror", new QI), this.mutationCb = ff.mutationCb, this.adoptedStyleSheetCb = ff.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (tf = ff.maskAllElementAttributes) && void 0 !== tf && tf, this.maskAttributeFn = ff.maskAttributeFn
          }
          attachLinkElement(ff, tf) {
            "_cssText" in tf.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: tf.id,
                attributes: tf.attributes
              }]
            }), this.trackLinkElement(ff)
          }
          beginDeferredLinkInlining(ff, tf) {
            if (-1 === tf || !ff.isConnected) return null;
            let If = null,
              bf = null;
            try {
              bf = ff.sheet, bf && (If = function(ff) {
                const tf = [];
                let If = !1,
                  bf = null;
                const ef = new Map;

                function Lf(ff) {
                  const ef = tf.pop();
                  if ("group" === ef.kind) {
                    if (null === ff) {
                      for (; tf.length > 0 && "group" === tf[tf.length - 1].kind;) tf.pop();
                      return void Lf(null)
                    }
                    const If = tf[tf.length - 1];
                    return If.parts.push(ff), void(If.index += 1)
                  }
                  if (!ef.importRule) return If = !0, void(bf = ff);
                  nf(tf[tf.length - 1], ef.importRule, ff)
                }

                function nf(ff, tf, If) {
                  try {
                    let ef;
                    try {
                      ef = If || Dt(tf)
                    } catch (ff) {
                      ef = tf.cssText
                    }
                    try {
                      var bf;
                      ef && (null === (bf = tf.styleSheet) || void 0 === bf ? void 0 : bf.href) && (ef = Vt(ef, tf.styleSheet.href))
                    } catch (ff) {}
                    ef && ff.parts.push(ef), ff.index += 1
                  } catch (ff) {
                    Lf(null)
                  }
                }

                function Ef(ff) {
                  const If = ff.rules[ff.index];
                  if ("sheet" === ff.kind && Ct(If)) {
                    const bf = ef.get(If);
                    return null === bf ? (ff.parts.push(If.cssText), void(ff.index += 1)) : bf ? void tf.push({
                      kind: "sheet",
                      sheet: bf.sheet,
                      rules: bf.rules,
                      sheetHref: bf.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: If
                    }) : void nf(ff, If, null)
                  }
                  if (function(ff, If) {
                      try {
                        const bf = function(ff) {
                          const tf = ff;
                          if (!tf.cssRules || 0 === tf.cssRules.length) return null;
                          if (tf.media && "string" == typeof tf.media.mediaText) return `@media ${tf.media.mediaText} {`;
                          if (wt(ff)) {
                            if ("number" == typeof tf.type && 1 !== tf.type) return null;
                            const If = tf.style ? tf.style.cssText : "";
                            return `${ff.selectorText} {${If?" "+If:""}`
                          }
                          if ("containerName" in tf) return "string" != typeof tf.containerQuery || tf.containerName && !Ut.test(tf.containerName) ? null : `@container ${tf.containerName?`${tf.containerName} `:""}${tf.containerQuery} {`;
                          if ("string" == typeof tf.conditionText) {
                            let bf = "";
                            try {
                              var If;
                              bf = (null === (If = ff.constructor) || void 0 === If ? void 0 : If.name) || ""
                            } catch (ff) {
                              return null
                            }
                            return "" === bf || "Object" === bf || "CSSSupportsRule" === bf ? `@supports ${tf.conditionText} {` : null
                          }
                          return "string" == typeof tf.name ? "keyText" in tf.cssRules[0] ? Ut.test(tf.name) ? `@keyframes ${tf.name} {` : null : "" === tf.name ? "@layer {" : Jt.test(tf.name) ? `@layer ${tf.name} {` : null : null
                        }(ff);
                        if (null === bf) return !1;
                        const ef = If.sheetHref;
                        return tf.push({
                          kind: "group",
                          rules: Array.from(ff.cssRules),
                          sheetHref: ef,
                          index: 0,
                          parts: [],
                          prelude: ef ? Vt(bf, ef) : bf,
                          fixColons: "sheet" === If.kind && wt(ff) && ff.selectorText.includes(":")
                        }), !0
                      } catch (ff) {
                        return !1
                      }
                    }(If, ff)) return;
                  let bf = If.cssText;
                  "sheet" === ff.kind && wt(If) && If.selectorText.includes(":") && (bf = ot(bf)), ff.parts.push(ff.sheetHref ? Vt(bf, ff.sheetHref) : bf), ff.index += 1
                }
                return function(ff) {
                  try {
                    const If = ff.rules || ff.cssRules;
                    if (!If) return !1;
                    Ff(If);
                    let bf = ff.href;
                    !bf && ff.ownerNode && (bf = ff.ownerNode.baseURI);
                    const Lf = Array.from(If);
                    return tf.push({
                        kind: "sheet",
                        sheet: ff,
                        rules: Lf,
                        sheetHref: bf,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ff, tf) {
                        const If = [{
                          sheet: tf,
                          rules: ff,
                          index: 0
                        }];
                        for (; If.length > 0;) {
                          const tf = If[If.length - 1];
                          if (tf.index >= tf.rules.length) {
                            If.pop();
                            continue
                          }
                          const bf = tf.rules[tf.index];
                          if (tf.index += 1, !Ct(bf) || ef.has(bf)) continue;
                          let Lf = null;
                          try {
                            Lf = bf.styleSheet
                          } catch (ff) {
                            ef.set(bf, null);
                            continue
                          }
                          if (Lf && !If.some((ff => ff.sheet === Lf))) try {
                            const ff = Lf.rules || Lf.cssRules;
                            if (!ff) continue;
                            Ff(ff);
                            let tf = Lf.href;
                            !tf && Lf.ownerNode && (tf = Lf.ownerNode.baseURI);
                            const nf = Array.from(ff);
                            ef.set(bf, {
                              sheet: Lf,
                              rules: nf,
                              sheetHref: tf
                            }), If.push({
                              sheet: Lf,
                              rules: nf,
                              index: 0
                            })
                          } catch (ff) {}
                        }
                      }(Lf, ff), !0
                  } catch (ff) {
                    return !1
                  }
                }(ff) || (If = !0), {
                  advance(ff) {
                    if (If) return !0;
                    const ef = Yf();
                    let nf = ff > 0 ? ff : 1;
                    try {
                      for (; !If && nf > 0;) {
                        const If = tf[tf.length - 1];
                        if (If.index >= If.rules.length) {
                          let tf = null;
                          try {
                            if ("group" === If.kind) {
                              const ff = If.prelude + If.parts.join("") + "}";
                              tf = If.fixColons ? ot(ff) : ff
                            } else tf = st(If.parts.join(""))
                          } catch (ff) {}
                          Lf(tf)
                        } else {
                          nf -= 1;
                          try {
                            Ef(If)
                          } catch (ff) {
                            Lf(null)
                          }
                        }
                      }
                    } catch (ff) {
                      If = !0, bf = null
                    } finally {
                      ft(Yf() - ef)
                    }
                    return If
                  },
                  text: () => If ? bf : null,
                  remainingRules() {
                    if (If) return 0;
                    let ff = 0;
                    for (const If of tf) ff += If.rules.length - If.index;
                    return ff
                  }
                }
              }(bf))
            } catch (ff) {}
            if (!If || !bf) return bt(), null;
            const ef = If;
            let Lf = !1;
            const nf = {
              sheet: bf,
              invalidate() {
                Lf = !0
              }
            };
            this.pendingDeferredSheets.add(nf);
            let Ef = !1;
            return {
              advance: If => {
                if (Ef) return !0;
                const af = Yf(),
                  df = jf();
                let sf = !0;
                try {
                  if (Lf) return Ef = !0, bt(), !0;
                  if (!ef.advance(If)) return sf = !1, !1;
                  Ef = !0;
                  const nf = ef.text();
                  if (!ff.isConnected) return !0;
                  let af = null;
                  try {
                    af = ff.sheet
                  } catch (ff) {}
                  return af !== bf ? (bt(), !0) : nf ? (this.emitCssTextMutation(ff, tf, nf), !0) : (bt(), !0)
                } finally {
                  sf && this.pendingDeferredSheets.delete(nf), Rf(Df = Yf() - af, null != (zf = df) ? zf : Af) || (Wf.totalMs += Df, Df > Wf.slowestSliceMs && (Wf.slowestSliceMs = Df))
                }
                var Df, zf
              },
              remainingRules: () => ef.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(nf)
              }
            }
          }
          onCssomSheetMutation(ff) {
            if (ff && 0 !== this.pendingDeferredSheets.size)
              for (const tf of this.pendingDeferredSheets) tf.sheet === ff && (this.pendingDeferredSheets.delete(tf), tf.invalidate())
          }
          inlineDeferredLinkElement(ff, tf) {
            var If;
            null === (If = this.beginDeferredLinkInlining(ff, tf)) || void 0 === If || If.advance(1 / 0)
          }
          emitCssTextMutation(ff, tf, If) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: tf,
                attributes: {
                  _cssText: Kt({
                    element: ff,
                    name: "_cssText",
                    value: If,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(ff) {
            this.trackedLinkElements.has(ff) || (this.trackedLinkElements.add(ff), this.trackStylesheetInLinkElement(ff))
          }
          adoptStyleSheets(ff, tf) {
            if (0 === ff.length) return;
            const If = {
                id: tf,
                styleIds: []
              },
              bf = [];
            for (const ef of ff) {
              let ff;
              if (this.styleMirror.has(ef)) ff = this.styleMirror.getId(ef);
              else {
                const tf = this.styleMirror.add(ef);
                ff = tf;
                const If = Yf();
                try {
                  Hf((() => {
                    try {
                      const ff = ef.rules || ef.cssRules;
                      ff && Ff(ff)
                    } catch (ff) {}
                    bf.push({
                      styleId: tf,
                      rules: Array.from(ef.rules || CSSRule, ((ff, tf) => ({
                        rule: Xt(ff, ef.href),
                        index: tf
                      })))
                    })
                  }))
                } finally {
                  ft(Yf() - If)
                }
              }
              If.styleIds.push(ff)
            }
            bf.length > 0 && (If.styles = bf), this.adoptedStyleSheetCb(If)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), fI.forEach((ff => ff.abort())), fI.clear()
          }
          trackStylesheetInLinkElement(ff) {}
        },
        Sb = class {
          constructor() {
            nt(this, "nodeMap", new WeakMap), nt(this, "active", !1)
          }
          inOtherBuffer(ff, tf) {
            const If = this.nodeMap.get(ff);
            return If && Array.from(If).some((ff => ff !== tf))
          }
          add(ff, tf) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ff, (this.nodeMap.get(ff) || new Set).add(tf))
          }
          destroy() {}
        },
        Vb = !1;
      try {
        if (2 !== Array.from([1], (ff => 2 * ff))[0]) {
          var jb;
          const ff = document.createElement("iframe");
          document.body.appendChild(ff), Array.from = (null === (jb = ff.contentWindow) || void 0 === jb ? void 0 : jb.Array.from) || Array.from, document.body.removeChild(ff)
        }
      } catch (ff) {
        console.debug("Unable to override Array.from", ff)
      }
      var Rb = new rt,
        Pb = new Set([af.Mutation, af.MediaInteraction, af.StyleSheetRule, af.CanvasMutation, af.Font, af.Log, af.StyleDeclaration, af.AdoptedStyleSheet]);

      function yb(ff) {
        const tf = window;
        if ("function" == typeof tf.requestIdleCallback) {
          const If = tf.requestIdleCallback(ff, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ff;
              return null === (ff = tf.cancelIdleCallback) || void 0 === ff ? void 0 : ff.call(tf, If)
            }
          }
        }
        const If = setTimeout(ff, 250);
        return {
          cancel: () => clearTimeout(If)
        }
      }

      function mb() {
        let ff, tf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          If = !1,
          ef = !1;
        const {
          emit: Lf,
          checkoutEveryNms: nf,
          checkoutEveryNth: df,
          blockClass: sf = "rr-block",
          blockSelector: Df = null,
          ignoreClass: zf = "rr-ignore",
          ignoreSelector: uf = null,
          maskTextClass: Xf = "rr-mask",
          maskTextSelector: of = null,
          inlineStylesheet: Cf = !0,
          inlineStylesheetBudgetRules: wf,
          maskAllInputs: Uf,
          maskInputOptions: Jf,
          slimDOMOptions: rf,
          maskInputFn: Tf,
          maskTextFn: Of,
          maskAllElementAttributes: kf = !1,
          maskAttributeFn: Kf,
          hooks: lf,
          packFn: Bf,
          sampling: Yf = {},
          dataURLOptions: Af = {},
          canvasResolutionScale: Sf,
          canvasMasking: jf,
          mousemoveWait: Rf,
          recordDOM: Pf = !0,
          recordCanvas: yf = !1,
          recordCrossOriginIframes: mf = !1,
          recordAfter: hf = ("DOMContentLoaded" === tf.recordAfter ? tf.recordAfter : "load"),
          userTriggeredOnInput: vf = !1,
          collectFonts: Nf = !1,
          inlineImages: Gf = !1,
          plugins: Zf,
          keepIframeSrcFn: xf = () => !1,
          ignoreCSSAttributes: Mf = new Set([]),
          attributeFilter: Wf,
          errorHandler: pf
        } = tf;
        ! function(ff) {
          VI = ff
        }(pf);
        const Ff = bf({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Af),
          Hf = !mf || window.parent === window;
        let ft = !1;
        if (!Hf) try {
          window.parent.document && (ft = !1)
        } catch (tf) {
          ft = !0
        }
        if (Hf && !Lf) throw new Error("emit function is required");
        if (!Hf && !ft) return () => {};
        void 0 !== Rf && void 0 === Yf.mousemove && (Yf.mousemove = Rf), Rb.reset();
        const tt = !0 === Uf ? {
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
          } : void 0 !== Jf ? Jf : {
            password: !0
          },
          bt = nI(void 0 !== rf && rf);
        let Lt;
        ! function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ff && !ff.NodeList.prototype.forEach && (ff.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ff && !ff.DOMTokenList.prototype.forEach && (ff.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let nt = 0;
        const Et = new Map;
        let dt, ct;
        const st = ff => {
          for (const tf of Zf || []) tf.eventProcessor && (ff = tf.eventProcessor(ff));
          return Bf && !ft && (ff = Bf(ff)), ff
        };
        lb = (ff, tf) => {
          var If;
          const bf = ff;
          if (bf.timestamp = oI(), !(null === (If = NI[0]) || void 0 === If ? void 0 : If.isFrozen()) || bf.type === Ef.FullSnapshot || bf.type === Ef.IncrementalSnapshot && Pb.has(bf.data.source) || NI.forEach((ff => ff.unfreeze())), Hf) null == Lf || Lf(st(bf), tf);
          else if (ft) {
            const ff = {
              type: "rrweb",
              event: st(bf),
              origin: window.location.origin,
              isCheckout: tf
            };
            window.parent.postMessage(ff, "*")
          }
          if (bf.type === Ef.FullSnapshot) Lt = bf, nt = 0;
          else if (bf.type === Ef.IncrementalSnapshot) {
            if (bf.data.source === af.Mutation && bf.data.isAttachIframe) return;
            nt++, (df && nt >= df || nf && bf.timestamp - Lt.timestamp > nf) && Bb(!0)
          }
        };
        const Dt = ff => {
            if (ff.removes && ff.removes.length > 0) {
              const tf = ff.adds.length > 0 ? new Set(ff.adds.map((ff => ff.node.id))) : null,
                If = new Set;
              if (ff.adds.length > 0)
                for (const bf of ff.adds) {
                  const ff = Rb.Ey(bf.node.id);
                  ff && "IFRAME" === ff.nodeName && If.add(ff)
                }
              ff.removes.forEach((ff => {
                let {
                  id: bf
                } = ff;
                if (tf && tf.has(bf)) return;
                const ef = ot.getIframeElementById(bf);
                ef && If.has(ef) ? ot.forgetIframeId(bf) : (null == dt || dt(bf), ot.removeIframeById(bf))
              })), null == ct || ct(), ot.cleanupDetachedIframes()
            }
            lb({
              type: Ef.IncrementalSnapshot,
              data: bf({
                source: af.Mutation
              }, ff)
            })
          },
          zt = ff => lb({
            type: Ef.IncrementalSnapshot,
            data: bf({
              source: af.Scroll
            }, ff)
          }),
          ut = ff => lb({
            type: Ef.IncrementalSnapshot,
            data: bf({
              source: af.CanvasMutation
            }, ff)
          }),
          Xt = new Ab({
            mutationCb: Dt,
            adoptedStyleSheetCb: ff => lb({
              type: Ef.IncrementalSnapshot,
              data: bf({
                source: af.AdoptedStyleSheet
              }, ff)
            }),
            maskAllElementAttributes: kf,
            maskAttributeFn: Kf
          }),
          ot = new bb({
            mirror: Rb,
            mutationCb: Dt,
            stylesheetManager: Xt,
            recordCrossOriginIframes: mf,
            wrappedEmit: lb
          });
        for (const bf of Zf || []) bf.getMirror && bf.getMirror({
          nodeMirror: Rb,
          crossOriginIframeMirror: ot.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: ot.crossOriginIframeStyleMirror
        });
        const Ct = new Sb,
          wt = null == jf ? void 0 : jf.configured;
        Qb = new Yb({
          recordCanvas: yf,
          mutationCb: ut,
          win: window,
          blockClass: sf,
          blockSelector: Df,
          mirror: Rb,
          sampling: Yf.canvas,
          dataURLOptions: Ff,
          resolutionScale: Sf,
          canvasMasking: jf
        });
        const Ut = new eb({
          mutationCb: Dt,
          scrollCb: zt,
          bypassOptions: {
            blockClass: sf,
            blockSelector: Df,
            maskTextClass: Xf,
            maskTextSelector: of,
            inlineStylesheet: Cf,
            maskInputOptions: tt,
            dataURLOptions: Ff,
            maskTextFn: Of,
            maskInputFn: Tf,
            maskAllElementAttributes: kf,
            maskAttributeFn: Kf,
            recordCanvas: yf,
            canvasMaskingConfigured: wt,
            inlineImages: Gf,
            sampling: Yf,
            slimDOMOptions: bt,
            iframeManager: ot,
            stylesheetManager: Xt,
            canvasManager: Qb,
            keepIframeSrcFn: xf,
            processedNodeManager: Ct,
            attributeFilter: Wf
          },
          mirror: Rb
        });
        Bb = function() {
          let tf = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Pf) {
            qf(wf);
            try {
              if (lb({
                  type: Ef.Meta,
                  data: {
                    href: window.location.href,
                    width: UI(),
                    height: wI()
                  }
                }, tf), If) return;
              null == ff || ff.cancel(), ff = void 0, Xt.reset(), Ut.init(), NI.forEach((ff => ff.lock()));
              let bf = null,
                ef = [];
              try {
                bf = function(ff, tf) {
                  const {
                    mirror: If = new rt,
                    blockClass: bf = "rr-block",
                    blockSelector: ef = null,
                    maskTextClass: Lf = "rr-mask",
                    maskTextSelector: nf = null,
                    inlineStylesheet: Ef = !0,
                    inlineImages: af = !1,
                    recordCanvas: df = !1,
                    canvasMaskingConfigured: sf,
                    maskAllInputs: Df = !1,
                    maskTextFn: zf,
                    maskInputFn: uf,
                    maskAllElementAttributes: Xf = !1,
                    maskAttributeFn: of,
                    slimDOM: Cf = !1,
                    dataURLOptions: wf,
                    preserveWhiteSpace: Uf,
                    onSerialize: Jf,
                    onIframeLoad: rf,
                    iframeLoadTimeout: Tf,
                    onIframeListenerRegistered: Of,
                    onStylesheetLoad: kf,
                    stylesheetLoadTimeout: Kf,
                    keepIframeSrcFn: lf = () => !1,
                    maxDepth: Bf,
                    inlineStylesheetBudgetRules: Qf
                  } = tf || {}, Yf = !0 === Df ? {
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
                  } : !1 === Df ? {
                    password: !0
                  } : Df, Af = nI(Cf);
                  qf(Qf);
                  try {
                    return LI(ff, {
                      doc: ff,
                      mirror: If,
                      blockClass: bf,
                      blockSelector: ef,
                      maskTextClass: Lf,
                      maskTextSelector: nf,
                      skipChild: !1,
                      inlineStylesheet: Ef,
                      maskInputOptions: Yf,
                      maskTextFn: zf,
                      maskInputFn: uf,
                      maskAllElementAttributes: Xf,
                      maskAttributeFn: of,
                      slimDOMOptions: Af,
                      dataURLOptions: wf,
                      inlineImages: af,
                      recordCanvas: df,
                      canvasMaskingConfigured: sf,
                      preserveWhiteSpace: Uf,
                      onSerialize: Jf,
                      onIframeLoad: rf,
                      iframeLoadTimeout: Tf,
                      onIframeListenerRegistered: Of,
                      onStylesheetLoad: kf,
                      stylesheetLoadTimeout: Kf,
                      keepIframeSrcFn: lf,
                      newlyAddedElement: !1,
                      maxDepth: Bf
                    })
                  } finally {
                    gf()
                  }
                }(document, {
                  mirror: Rb,
                  blockClass: sf,
                  blockSelector: Df,
                  maskTextClass: Xf,
                  maskTextSelector: of,
                  inlineStylesheet: Cf,
                  maskAllInputs: tt,
                  inlineStylesheetBudgetRules: wf,
                  maskTextFn: Of,
                  maskInputFn: Tf,
                  maskAllElementAttributes: kf,
                  maskAttributeFn: Kf,
                  slimDOM: bt,
                  dataURLOptions: Ff,
                  recordCanvas: yf,
                  canvasMaskingConfigured: wt,
                  inlineImages: Gf,
                  onSerialize(ff) {
                    KI(ff, Rb) && ot.addIframe(ff), lI(ff, Rb) && Xt.trackLinkElement(ff), BI(ff) && Ut.addShadowRoot(Qf.shadowRoot(ff), document)
                  },
                  onIframeLoad(ff, tf) {
                    ot.attachIframe(ff, tf), Ut.observeAttachShadow(ff)
                  },
                  onIframeListenerRegistered(ff, tf) {
                    ot.registerLoadListenerDisposer(ff, tf)
                  },
                  onStylesheetLoad(ff, tf) {
                    Xt.attachLinkElement(ff, tf)
                  },
                  keepIframeSrcFn: xf
                })
              } finally {
                ef = It()
              }
              if (If) return;
              if (!bf) return console.warn("Failed to snapshot the document");
              if (lb({
                  type: Ef.FullSnapshot,
                  data: {
                    node: bf,
                    initialOffset: CI(window)
                  }
                }, tf), If) return;
              if (NI.forEach((ff => ff.unlock())), Qb.onFullSnapshot(), ef.length) {
                const tf = function(ff, tf, If) {
                  let bf = !1,
                    ef = null,
                    Lf = 0,
                    nf = null;
                  const Ef = () => null !== nf || ff.length > Lf,
                    af = () => {
                      const If = ff[Lf];
                      ff[Lf] = null, Lf += 1, If && cI((() => {
                        nf = tf.beginDeferredLinkInlining(If, Rb.getId(If))
                      }))
                    },
                    df = () => {
                      if (!nf) return;
                      const ff = nf;
                      let tf = !0;
                      cI((() => {
                        tf = ff.advance(200)
                      })), tf && (nf = null)
                    },
                    sf = ff => {
                      if (ef = null, bf) return;
                      let tf = 0;
                      do {
                        try {
                          nf || af(), df()
                        } catch (ff) {
                          null == nf || nf.discard(), nf = null, et(1)
                        }
                        tf += 1
                      } while (!bf && Ef() && (ff ? !ff.didTimeout && ff.timeRemaining() > 5 : 10 > tf));
                      bf || (Ef() ? ef = yb(sf) : If())
                    };
                  return ef = yb(sf), {
                    cancel() {
                      bf = !0, null == nf || nf.discard(), nf = null, null == ef || ef.cancel(), ef = null
                    },
                    flush() {
                      if (bf) return;
                      bf = !0, null == ef || ef.cancel(), ef = null;
                      let tf = 0,
                        sf = 0;
                      for (; Ef() && 50 > tf;) {
                        nf || af();
                        const If = nf;
                        if (If)
                          if (Math.floor(If.remainingRules() / 200) + 1 > 50 - tf) If.discard(), nf = null, sf += 1;
                          else {
                            try {
                              df()
                            } catch (ff) {
                              null == nf || nf.discard(), nf = null, sf += 1
                            }
                            tf += 1
                          }
                      }
                      if (Ef() || sf > 0) {
                        let tf = sf + (null !== nf ? 1 : 0);
                        for (let If = Lf; ff.length > If; If++) null !== ff[If] && (tf += 1);
                        et(tf), null == nf || nf.discard(), nf = null
                      }
                      If()
                    }
                  }
                }(ef, Xt, (() => {
                  ff === tf && (ff = void 0)
                }));
                ff = tf
              }
              mf && ot.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Xt.adoptStyleSheets(document.adoptedStyleSheets, Rb.getId(document))
            } finally {
              gf()
            }
          }
        };
        try {
          const tf = [];
          tf.push(aI("pagehide", (() => {
            try {
              null == ff || ff.flush()
            } catch (tf) {}
            ff = void 0
          }), window));
          for (const ff of ["visibilitychange", "freeze", "resume"]) tf.push(aI(ff, Vf, document));
          dt = ff => {
            const If = Et.get(ff);
            If && (If.forEach((ff => {
              cI(ff);
              const If = tf.indexOf(ff); - 1 !== If && tf.splice(If, 1)
            })), Et.delete(ff))
          }, ct = () => {
            for (const [tf] of Et) {
              const If = Rb.Ey(tf);
              if (If) try {
                If.contentDocument && If.contentDocument.defaultView || null == dt || dt(tf)
              } catch (ff) {
                null == dt || dt(tf)
              } else null == dt || dt(tf)
            }
          };
          const Lf = ff => {
            var tf;
            return vI(HI)({
              mutationCb: Dt,
              mousemoveCb: (ff, tf) => lb({
                type: Ef.IncrementalSnapshot,
                data: {
                  source: tf,
                  positions: ff
                }
              }),
              mouseInteractionCb: ff => lb({
                type: Ef.IncrementalSnapshot,
                data: bf({
                  source: af.MouseInteraction
                }, ff)
              }),
              scrollCb: zt,
              viewportResizeCb: ff => lb({
                type: Ef.IncrementalSnapshot,
                data: bf({
                  source: af.ViewportResize
                }, ff)
              }),
              inputCb: ff => lb({
                type: Ef.IncrementalSnapshot,
                data: bf({
                  source: af.Input
                }, ff)
              }),
              mediaInteractionCb: ff => lb({
                type: Ef.IncrementalSnapshot,
                data: bf({
                  source: af.MediaInteraction
                }, ff)
              }),
              styleSheetRuleCb: ff => lb({
                type: Ef.IncrementalSnapshot,
                data: bf({
                  source: af.StyleSheetRule
                }, ff)
              }),
              styleDeclarationCb: ff => lb({
                type: Ef.IncrementalSnapshot,
                data: bf({
                  source: af.StyleDeclaration
                }, ff)
              }),
              canvasMutationCb: ut,
              fontCb: ff => lb({
                type: Ef.IncrementalSnapshot,
                data: bf({
                  source: af.Font
                }, ff)
              }),
              selectionCb(ff) {
                lb({
                  type: Ef.IncrementalSnapshot,
                  data: bf({
                    source: af.Selection
                  }, ff)
                })
              },
              customElementCb(ff) {
                lb({
                  type: Ef.IncrementalSnapshot,
                  data: bf({
                    source: af.CustomElement
                  }, ff)
                })
              },
              blockClass: sf,
              ignoreClass: zf,
              ignoreSelector: uf,
              maskTextClass: Xf,
              maskTextSelector: of,
              maskInputOptions: tt,
              inlineStylesheet: Cf,
              sampling: Yf,
              recordDOM: Pf,
              recordCanvas: yf,
              canvasMaskingConfigured: wt,
              inlineImages: Gf,
              userTriggeredOnInput: vf,
              collectFonts: Nf,
              doc: ff,
              maskInputFn: Tf,
              maskTextFn: Of,
              maskAllElementAttributes: kf,
              maskAttributeFn: Kf,
              keepIframeSrcFn: xf,
              blockSelector: Df,
              slimDOMOptions: bt,
              dataURLOptions: Ff,
              mirror: Rb,
              iframeManager: ot,
              stylesheetManager: Xt,
              shadowDomManager: Ut,
              processedNodeManager: Ct,
              canvasManager: Qb,
              ignoreCSSAttributes: Mf,
              attributeFilter: Wf,
              plugins: (null == Zf || null === (tf = Zf.filter((ff => ff.observer))) || void 0 === tf ? void 0 : tf.map((ff => ({
                name: ff.name,
                observer: ff.observer,
                options: ff.options,
                callback: tf => lb({
                  type: Ef.Plugin,
                  data: {
                    plugin: ff.name,
                    payload: tf
                  }
                })
              })))) || []
            }, lf)
          };
          ot.addLoadListener((ff => {
            try {
              const If = Rb.getId(ff),
                bf = Lf(ff.contentDocument);
              if ("function" == typeof bf && (tf.push(bf), -1 !== If)) {
                let ff = Et.get(If);
                ff || (ff = new Set, Et.set(If, ff)), ff.add(bf)
              }
            } catch (tf) {
              console.warn(tf)
            }
          })), ot.addPageHideListener((ff => {
            const tf = Rb.getId(ff);
            null == dt || dt(tf), iI(ff)
          }));
          let nf = -1;
          const df = ff => lb({
              type: Ef.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ff
              }
            }),
            wf = () => {
              var ff, tf, If, bf;
              const ef = document,
                Lf = null !== (ff = null !== (tf = null !== (If = null !== (bf = ef.fullscreenElement) && void 0 !== bf ? bf : ef.webkitFullscreenElement) && void 0 !== If ? If : ef.mozFullScreenElement) && void 0 !== tf ? tf : ef.msFullscreenElement) && void 0 !== ff ? ff : null,
                Ef = Lf ? Rb.getId(Lf) : -1;
              Ef !== nf && (-1 !== nf && df({
                id: nf,
                enter: !1
              }), nf = Ef, -1 !== Ef && df({
                id: Ef,
                enter: !0
              }))
            },
            Uf = () => {
              if (If || ef) return;
              if (ef = !0, Bb(), If) return;
              const ff = Lf(document);
              If ? "function" == typeof ff && sI([ff]) : ("function" == typeof ff && tf.push(ff), tf.push(aI("fullscreenchange", wf)), tf.push(aI("webkitfullscreenchange", wf)), tf.push(aI("mozfullscreenchange", wf)), tf.push(aI("MSFullscreenChange", wf)), Vb = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Uf() : (tf.push(aI("DOMContentLoaded", (() => {
            lb({
              type: Ef.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === hf && setTimeout(Uf, 0)
          }))), tf.push(aI("load", (() => {
            lb({
              type: Ef.Load,
              data: {}
            }), "load" === hf && Uf()
          }), window))), () => {
            If = !0;
            try {
              null == ff || ff.flush()
            } catch (tf) {}
            ff = void 0, sI(tf), Ct.destroy(), ot.removeLoadListener(), ot.destroy(), Et.clear(), Ut.reset(), Rb.reset(), Vb = !1, VI = void 0
          }
        } catch (tf) {
          console.warn(tf)
        }
      }
      mb.addCustomEvent = (ff, tf) => {
        if (!Vb) throw new Error("please add custom event after start recording");
        lb({
          type: Ef.Custom,
          data: {
            tag: ff,
            payload: tf
          }
        })
      }, mb.freezePage = () => {
        NI.forEach((ff => ff.freeze()))
      }, mb.takeFullSnapshot = ff => {
        if (!Vb) throw new Error("please take full snapshot after start recording");
        Bb(ff)
      }, mb.isRecording = () => Vb, mb.mirror = Rb, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var hb = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${hb.source}`, "i"), new RegExp(hb.source, "gi"), "0".repeat(32), "0".repeat(16);
      var vb = Object.create(null);

      function Nb(ff) {
        return Nb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
          return typeof ff
        } : function(ff) {
          return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
        }, Nb(ff)
      }

      function Gb(ff, tf, If) {
        return (tf = function(ff) {
          var tf = function(ff) {
            if ("object" != Nb(ff) || !ff) return ff;
            var tf = ff[Symbol.toPrimitive];
            if (void 0 !== tf) {
              var If = tf.call(ff, "string");
              if ("object" != Nb(If)) return If;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ff)
          }(ff);
          return "symbol" == Nb(tf) ? tf : tf + ""
        }(tf)) in ff ? Object.defineProperty(ff, tf, {
          value: If,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ff[tf] = If, ff
      }
      vb.Node = Object.create(null), vb.ShadowRoot = Object.create(null), vb.MutationObserver = Object.create(null), vb.Element = Object.create(null);
      var Zb = class {
          constructor(ff) {
            Gb(this, "fileName", void 0), Gb(this, "functionName", void 0), Gb(this, "lineNumber", void 0), Gb(this, "columnNumber", void 0), this.fileName = ff.fileName || "", this.functionName = ff.functionName || "", this.lineNumber = ff.lineNumber, this.columnNumber = ff.columnNumber
          }
          toString() {
            const ff = this.lineNumber || "",
              tf = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ff}:${tf})` : `${this.fileName}:${ff}:${tf}`
          }
        },
        xb = /(^|@)\S+:\d+/,
        ib = /^\s*at .*(\S+:\d+|\(native\))/m,
        Mb = /^(eval@)?(\[native code])?$/,
        Wb = {
          parse(ff) {
            return ff ? void 0 !== ff.stacktrace || void 0 !== ff["opera#sourceloc"] ? this.parseOpera(ff) : ff.stack && ff.stack.match(ib) ? this.parseV8OrIE(ff) : ff.stack ? this.parseFFOrSafari(ff) : [] : []
          },
          extractLocation(ff) {
            if (-1 === ff.indexOf(":")) return [ff];
            const tf = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ff.replace(/[()]/g, ""));
            if (!tf) throw new Error(`Cannot parse given url: ${ff}`);
            return [tf[1], tf[2] || void 0, tf[3] || void 0]
          },
          parseV8OrIE(ff) {
            return ff.stack.split("\n").filter((function(ff) {
              return !!ff.match(ib)
            }), this).map((function(ff) {
              ff.indexOf("(eval ") > -1 && (ff = ff.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let tf = ff.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const If = tf.match(/ (\((.+):(\d+):(\d+)\)$)/);
              tf = If ? tf.replace(If[0], "") : tf;
              const bf = tf.split(/\s+/).slice(1),
                ef = this.extractLocation(If ? If[1] : bf.pop());
              return new Zb({
                functionName: bf.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(ef[0]) > -1 ? void 0 : ef[0],
                lineNumber: ef[1],
                columnNumber: ef[2]
              })
            }), this)
          },
          parseFFOrSafari(ff) {
            return ff.stack.split("\n").filter((function(ff) {
              return !ff.match(Mb)
            }), this).map((function(ff) {
              if (ff.indexOf(" > eval") > -1 && (ff = ff.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ff.indexOf("@") && -1 === ff.indexOf(":")) return new Zb({
                functionName: ff
              });
              {
                const tf = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  If = ff.match(tf),
                  bf = If && If[1] ? If[1] : void 0,
                  ef = this.extractLocation(ff.replace(tf, ""));
                return new Zb({
                  functionName: bf,
                  fileName: ef[0],
                  lineNumber: ef[1],
                  columnNumber: ef[2]
                })
              }
            }), this)
          },
          parseOpera(ff) {
            return !ff.stacktrace || ff.message.indexOf("\n") > -1 && ff.message.split("\n").length > ff.stacktrace.split("\n").length ? this.parseOpera9(ff) : ff.stack ? this.parseOpera11(ff) : this.parseOpera10(ff)
          },
          parseOpera9(ff) {
            const tf = /Line (\d+).*script (?:in )?(\S+)/i,
              If = ff.message.split("\n"),
              bf = [];
            for (let ef = 2, Lf = If.length; Lf > ef; ef += 2) {
              const ff = tf.exec(If[ef]);
              ff && bf.push(new Zb({
                fileName: ff[2],
                lineNumber: parseFloat(ff[1])
              }))
            }
            return bf
          },
          parseOpera10(ff) {
            const tf = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              If = ff.stacktrace.split("\n"),
              bf = [];
            for (let ef = 0, Lf = If.length; Lf > ef; ef += 2) {
              const ff = tf.exec(If[ef]);
              ff && bf.push(new Zb({
                functionName: ff[3] || void 0,
                fileName: ff[2],
                lineNumber: parseFloat(ff[1])
              }))
            }
            return bf
          },
          parseOpera11(ff) {
            return ff.stack.split("\n").filter((function(ff) {
              return !!ff.match(xb) && !ff.match(/^Error created at/)
            }), this).map((function(ff) {
              const tf = ff.split("@"),
                If = this.extractLocation(tf.pop());
              return new Zb({
                functionName: (tf.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: If[0],
                lineNumber: If[1],
                columnNumber: If[2]
              })
            }), this)
          }
        };

      function qb(ff) {
        if (!ff || !ff.outerHTML) return "";
        let tf = "";
        for (; ff.parentElement;) {
          let If = ff.localName;
          if (!If) break;
          If = If.toLowerCase();
          const bf = ff.parentElement,
            ef = [];
          if (bf.children && bf.children.length > 0)
            for (let ff = 0; bf.children.length > ff; ff++) {
              const tf = bf.children[ff];
              tf.localName && tf.localName.toLowerCase && tf.localName.toLowerCase() === If && ef.push(tf)
            }
          ef.length > 1 && (If += `:eq(${ef.indexOf(ff)})`), tf = If + (tf ? ">" + tf : ""), ff = bf
        }
        return tf
      }

      function gb(ff) {
        return Array.isArray(ff)
      }

      function pb(ff) {
        return "object" == typeof ff && null !== ff && !gb(ff)
      }

      function Fb(ff, tf) {
        if (0 === tf) return !0;
        const If = Object.keys(ff);
        for (const bf of If)
          if (pb(ff[bf]) && Fb(ff[bf], tf - 1)) return !0;
        return !1
      }

      function Hb(ff, tf) {
        const If = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(If, tf);
        const bf = [],
          ef = [];
        return JSON.stringify(ff, (function(ff, tf) {
          if (bf.length > 0) {
            const If = bf.indexOf(this);
            ~If ? bf.splice(If + 1) : bf.push(this), ~If ? ef.splice(If, 1 / 0, ff) : ef.push(ff), ~bf.indexOf(tf) && (tf = bf[0] === tf ? "[Circular ~]" : "[Circular ~." + ef.slice(0, bf.indexOf(tf)).join(".") + "]")
          } else bf.push(tf);
          if (null === tf) return tf;
          if (void 0 === tf) return "undefined";
          if (pb(Lf = tf) && Object.keys(Lf).length > If.numOfKeysLimit || "function" == typeof Lf || pb(Lf) && Fb(Lf, If.depthOfLimit)) return function(ff) {
            let tf = ff.toString();
            return If.stringLengthLimit && tf.length > If.stringLengthLimit && (tf = `${tf.slice(0,If.stringLengthLimit)}...`), tf
          }(tf);
          var Lf;
          if ("bigint" == typeof tf) return tf.toString() + "n";
          if (tf instanceof Event) {
            const ff = {};
            for (const If in tf) {
              const bf = tf[If];
              ff[If] = gb(bf) ? qb(bf.length ? bf[0] : null) : bf
            }
            return ff
          }
          return tf instanceof Node ? tf instanceof HTMLElement ? tf ? tf.outerHTML : "" : tf.nodeName : tf instanceof Error ? tf.stack ? tf.stack + "\nEnd of stack for Error object" : tf.name + ": " + tf.message : tf
        }))
      }
      var fe = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function te(ff, tf, If) {
        const bf = If ? Object.assign({}, fe, If) : fe,
          ef = bf.logger;
        if (!ef) return () => {};
        let Lf;
        Lf = "string" == typeof ef ? tf[ef] : ef;
        let nf = 0,
          Ef = !1,
          af = !0;
        const df = [];
        if (bf.level.includes("error")) {
          const If = tf => {
            const If = tf.message;
            ff({
              level: "error",
              trace: Wb.parse(tf.error).map((ff => ff.toString())),
              payload: [Hb(If, bf.stringifyOptions)]
            })
          };
          tf.addEventListener("error", If), df.push((() => {
            tf.removeEventListener("error", If)
          }));
          const ef = tf => {
            let If, ef;
            tf.reason instanceof Error ? (If = tf.reason, ef = [Hb(`Uncaught (in promise) ${If.name}: ${If.message}`, bf.stringifyOptions)]) : (If = new Error, ef = [Hb("Uncaught (in promise)", bf.stringifyOptions), Hb(tf.reason, bf.stringifyOptions)]), ff({
              level: "error",
              trace: Wb.parse(If).map((ff => ff.toString())),
              payload: ef
            })
          };
          tf.addEventListener("unhandledrejection", ef), df.push((() => {
            tf.removeEventListener("unhandledrejection", ef)
          }))
        }
        for (const Df of bf.level) df.push(sf(Lf, Df));
        return () => {
          af = !1, df.forEach((ff => ff()))
        };

        function sf(tf, If) {
          return tf[If] ? function(ef, Lf) {
            try {
              if (!(Lf in ef)) return () => {};
              const df = ef[Lf],
                sf = {
                  next: df
                },
                Df = (ef => function() {
                  for (var Lf = arguments.length, df = new Array(Lf), sf = 0; sf < Lf; sf++) df[sf] = arguments[sf];
                  if (ef.apply(tf, df), af && !("assert" === If && df[0] || Ef)) {
                    Ef = !0;
                    try {
                      const tf = Wb.parse(new Error).map((ff => ff.toString())).splice(1),
                        ef = ("assert" === If ? df.slice(1) : df).map((ff => Hb(ff, bf.stringifyOptions)));
                      nf++, bf.lengthThreshold > nf ? ff({
                        level: If,
                        trace: tf,
                        payload: ef
                      }) : nf === bf.lengthThreshold && ff({
                        level: "warn",
                        trace: [],
                        payload: [Hb("The number of log records reached the threshold.")]
                      })
                    } catch (ff) {
                      ef.apply(tf, ["rrweb logger error:", ff, ...df])
                    } finally {
                      Ef = !1
                    }
                  }
                })((function() {
                  for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
                  return sf.next.apply(this, tf)
                }));
              return "function" == typeof Df && (Df.prototype = Df.prototype || {}, Object.defineProperties(Df, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: df
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: sf
                }
              })), ef[Lf] = Df, () => {
                if (ef[Lf] === Df) return void(ef[Lf] = sf.next);
                const ff = ff => {
                  var tf;
                  return "function" == typeof ff ? null !== (tf = ff.__rrweb_layer__) && void 0 !== tf ? tf : ff.__posthog_layer__ : void 0
                };
                let tf = ef[Lf],
                  If = ff(tf);
                for (; If;) {
                  if (If.next === Df) return void(If.next = sf.next);
                  tf = If.next, If = ff(tf)
                }
              }
            } catch (ff) {
              return () => {}
            }
          }(tf, If) : () => {}
        }
      }
      const Ie = "u" > typeof window ? window : void 0,
        be = "u" > typeof globalThis ? globalThis : Ie,
        ee = null == be ? void 0 : be.document,
        Le = null == be ? void 0 : be.location;
      null != be && be.XMLHttpRequest && new be.XMLHttpRequest;
      const ne = "undefined" != typeof globalThis ? globalThis : Ie;
      ne && "undefined" == typeof self && (ne.self = ne), ne && "undefined" == typeof File && (ne.File = function() {});
      const Ee = null != Ie ? Ie : {},
        ae = Object.prototype,
        de = ae.hasOwnProperty,
        ce = ae.toString,
        se = Array.isArray || function(ff) {
          return "[object Array]" === ce.call(ff)
        },
        De = ff => "function" == typeof ff,
        ze = ff => ff === Object(ff) && !se(ff),
        ue = ff => void 0 === ff,
        Xe = ff => "[object String]" == ce.call(ff),
        oe = ff => null === ff,
        Ce = ff => ue(ff) || oe(ff),
        we = ff => "[object Number]" == ce.call(ff) && ff == ff,
        Ue = ff => "[object Boolean]" === ce.call(ff),
        Je = ff => ff instanceof FormData;

      function re(ff, tf, If, bf, ef) {
        return tf > If && (bf.warn("min cannot be greater than max."), tf = If), we(ff) ? ff > If ? (bf.warn(" cannot be  greater than max: " + If + ". Using max value instead."), If) : tf > ff ? (bf.warn(" cannot be less than min: " + tf + ". Using min value instead."), tf) : ff : (bf.warn(" must be a number. using max or fallback. max: " + If + ", fallback: " + ef), re(null != ef ? ef : If, tf, If, bf))
      }
      var Te = class {
        constructor(ff) {
          this.C = {}, this.I = ff.I, this.R = re(ff.bucketSize, 0, 100, ff.A), this.$ = re(ff.refillRate, 0, this.R, ff.A), this.O = re(ff.refillInterval, 0, 864e5, ff.A)
        }
        F(ff, tf) {
          const If = Math.floor((tf - ff.lastAccess) / this.O);
          If > 0 && (ff.tokens = Math.min(ff.tokens + If * this.$, this.R), ff.lastAccess = ff.lastAccess + If * this.O)
        }
        consumeRateLimit(ff) {
          var tf;
          const If = Date.now(),
            bf = String(ff);
          let ef = this.C[bf];
          return ef ? this.F(ef, If) : (ef = {
            tokens: this.R,
            lastAccess: If
          }, this.C[bf] = ef), 0 === ef.tokens || (ef.tokens--, 0 === ef.tokens && (null === (tf = this.I) || void 0 === tf || tf.call(this, ff)), 0 === ef.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Oe(ff) {
        return ff ? ff.split("#")[0] : ff
      }
      const ke = "NativeGzipValidationError";
      let Ke;
      const le = ff => {
          throw function(ff, tf) {
            const If = new Error(tf);
            try {
              Object.defineProperty(If, "name", {
                value: ff,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ff) {}
            return If
          }(ke, `Native gzip produced invalid output: ${ff}`)
        },
        Be = (Qe = Lf((function*(ff, tf) {
          18 > ff.size && le("too-short");
          const If = new Uint8Array(yield ff.slice(0, 10).arrayBuffer());
          var bf;
          (2 > (bf = If).length || 31 !== bf[0] || 139 !== bf[1] || 8 !== If[2]) && le("invalid-header");
          const ef = new DataView(yield ff.slice(ff.size - 8).arrayBuffer());
          ef.getUint32(0, !0) !== (ff => {
            const tf = (() => {
              if (Ke) return Ke;
              Ke = [];
              for (let ff = 0; 256 > ff; ff++) {
                let tf = ff;
                for (let ff = 0; 8 > ff; ff++) tf = 1 & tf ? 3988292384 ^ tf >>> 1 : tf >>> 1;
                Ke[ff] = tf >>> 0
              }
              return Ke
            })();
            let If = 4294967295;
            for (let bf = 0; ff.length > bf; bf++) If = tf[255 & (If ^ ff[bf])] ^ If >>> 8;
            return (4294967295 ^ If) >>> 0
          })(tf) && le("invalid-crc");
          const Lf = tf.length >>> 0;
          ef.getUint32(4, !0) !== Lf && le("invalid-size")
        })), function(ff, tf) {
          return Qe.apply(this, arguments)
        });
      var Qe;

      function Ye() {
        return Ye = Lf((function*(ff) {
          let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            If = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const tf = (new TextEncoder).encode(ff),
              If = new globalThis.CompressionStream("gzip"),
              ef = If.writable.getWriter(),
              nf = ef.write(tf).then((() => ef.close())).catch((bf = Lf((function*(ff) {
                try {
                  yield ef.abort(ff)
                } catch (ff) {}
                throw ff
              })), function(ff) {
                return bf.apply(this, arguments)
              })),
              Ef = new Response(If.readable).blob(),
              [af] = yield Promise.all([Ef, nf]);
            return yield Be(af, tf), af
          } catch (ff) {
            if (null == If ? void 0 : If.rethrow) throw ff;
            return tf && console.error("Failed to gzip compress data", ff), null
          }
          var bf
        })), Ye.apply(this, arguments)
      }
      const Ae = "0.9.4",
        Se = {
          DEBUG: !1,
          LIB_VERSION: Ae,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Ae
        },
        Ve = function(ff) {
          let {
            debugEnabled: tf
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const If = {
            N(If) {
              let bf;
              try {
                bf = typeof window > "u" ? void 0 : window
              } catch (ff) {
                return
              }
              for (var ef = arguments.length, Lf = new Array(ef > 1 ? ef - 1 : 0), nf = 1; nf < ef; nf++) Lf[nf - 1] = arguments[nf];
              bf && (Se.DEBUG || bf.POSTHOG_DEBUG || tf) && !ue(bf.console) && bf.console && ("__rrweb_original__" in bf.console[If] ? bf.console[If].__rrweb_original__ : bf.console[If])(ff, ...Lf)
            },
            debug() {
              for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
              If.N("debug", ...tf)
            },
            info() {
              for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
              If.N("log", ...tf)
            },
            warn() {
              for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
              If.N("warn", ...tf)
            },
            error() {
              for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
              If.N("error", ...tf)
            },
            critical() {
              for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
              console.error(ff, ...If)
            },
            uninitializedWarning(ff) {
              If.error(`You must initialize PostHog before calling ${ff}`)
            },
            createLogger: (tf, If) => Ve(`${ff} ${tf}`, If)
          };
          return If
        },
        je = Ve("[PostHog.js]"),
        Re = je.createLogger;

      function Pe(ff, tf) {
        if (!Ce(ff))
          if (se(ff)) ff.forEach(tf);
          else if (Je(ff)) ff.forEach(((ff, If) => tf(ff, If)));
        else
          for (const If in ff) de.call(ff, If) && tf(ff[If], If)
      }

      function ye(ff, tf, If, bf) {
        const {
          capture: ef = !1,
          passive: Lf = !0
        } = null != bf ? bf : {};
        null == ff || ff.addEventListener(tf, If, {
          capture: ef,
          passive: Lf
        })
      }
      const me = ["localhost", "127.0.0.1"],
        he = ff => {
          const tf = null == ee ? void 0 : ee.createElement("a");
          return ue(tf) ? null : (tf.href = ff, tf)
        },
        ve = () => {},
        Ne = ff => {
          var tf;
          if (De(ff)) return null !== (tf = ff.__posthog_layer__) && void 0 !== tf ? tf : ff.__rrweb_layer__
        };

      function Ge(ff, tf, If) {
        try {
          if (!(tf in ff)) return ve;
          const bf = {
              next: ff[tf]
            },
            ef = If((function() {
              for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
              return bf.next.apply(this, tf)
            }));
          return De(ef) && (ef.prototype = ef.prototype || {}, Object.defineProperties(ef, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: bf
            }
          })), ff[tf] = ef, () => {
            if (ff[tf] === ef) return void(ff[tf] = bf.next);
            let If = ff[tf],
              Lf = Ne(If);
            for (; Lf;) {
              if (Lf.next === ef) return void(Lf.next = bf.next);
              If = Lf.next, Lf = Ne(If)
            }
          }
        } catch (ff) {
          return ve
        }
      }

      function Ze(ff, tf) {
        var If;
        const bf = function(ff) {
            try {
              return "string" == typeof ff ? new URL(ff).hostname : "url" in ff ? new URL(ff.url).hostname : ff.hostname
            } catch (ff) {
              return null
            }
          }(ff),
          ef = {
            hostname: bf,
            isHostDenied: !1
          };
        if (!(null === (If = tf.payloadHostDenyList) || void 0 === If ? void 0 : If.length) || !(null == bf ? void 0 : bf.trim().length)) return ef;
        for (const Lf of tf.payloadHostDenyList)
          if (bf.endsWith(Lf)) return {
            hostname: bf,
            isHostDenied: !0
          };
        return ef
      }

      function xe(ff) {
        var tf;
        const If = null == Ie || null === (tf = Ie.location) || void 0 === tf ? void 0 : tf.href;
        return ue(If) ? void 0 : function(ff, tf) {
          var If;
          const bf = null == ff || null === (If = ff.config) || void 0 === If ? void 0 : If.get_current_url;
          if (!De(bf)) return tf;
          try {
            const ff = bf(tf);
            return Xe(ff) && ff ? ff : tf
          } catch (ff) {
            return je.error("Error in get_current_url, falling back to window.location.href", ff), tf
          }
        }(ff, If)
      }
      const ie = "$stored_person_properties",
        Me = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        We = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        qe = [16, 15, 14, 13],
        ge = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        pe = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Fe = /[0-9A-Za-z_]/;

      function He(ff) {
        let tf = 0,
          If = !1;
        for (let bf = ff.length - 1; bf >= 0; bf--) {
          let ef = ff.charCodeAt(bf) - 48;
          If && (ef *= 2, ef > 9 && (ef -= 9)), tf += ef, If = !If
        }
        return tf % 10 == 0
      }
      const fL = 1e6;

      function tL(ff) {
        var tf;
        return Math.min(fL, null !== (tf = ff.payloadSizeLimitBytes) && void 0 !== tf ? tf : fL)
      }
      const IL = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ff => ff,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: fL,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        bL = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        eL = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        LL = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        nL = ff => {
          Ce(ff) || Pe(Object.keys(ff), (tf => {
            (ff => {
              const tf = ff.toLowerCase();
              return bL.includes(tf) || LL.some((ff => tf.includes(ff)))
            })(tf) && (ff[tf] = "redacted")
          }))
        },
        EL = ["/s/", "/e/", "/i/"];

      function aL(ff, tf, If, bf) {
        if (Ce(ff)) return ff;
        let ef = (null == tf ? void 0 : tf["content-length"]) || function(ff) {
          return new Blob([ff]).size
        }(ff);
        return Xe(ef) && (ef = parseInt(ef)), ef > If ? `[SessionRecording] ${bf} body too large to record (${ef} bytes)` : ff
      }

      function dL(ff, tf) {
        if (Ce(ff)) return ff;
        let If = ff;
        return function(ff) {
          let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Ce(ff)) return !1;
          if (Xe(ff)) {
            if (ff = ff.trim(), tf ? Me.test((ff || "").replace(/[- ]/g, "")) : function(ff) {
                let tf;
                for (We.lastIndex = 0; tf = We.exec(ff);) {
                  const ff = tf[2];
                  if (!ff) continue;
                  const If = ff.replace(/[- ]/g, "");
                  for (let tf = 0; If.length > tf; tf++)
                    for (const ff of qe) {
                      const bf = tf + ff;
                      if (If.length >= bf) {
                        const ff = If.slice(tf, bf);
                        if (Me.test(ff) && He(ff)) return !0
                      }
                    }
                }
                return !1
              }(ff)) return !1;
            if (tf ? ge.test(ff) : function(ff) {
                let tf;
                for (pe.lastIndex = 0; tf = pe.exec(ff);) {
                  const ff = tf[1],
                    If = tf[3];
                  if (!(ff && If && Fe.test(ff) && Fe.test(If))) return !0
                }
                return !1
              }(ff)) return !1
          }
          return !0
        }(If, !1) || (If = "[SessionRecording] " + tf + " body redacted"), Pe(eL, (ff => {
          (null == If ? void 0 : If.length) && -1 !== (null == If ? void 0 : If.indexOf(ff)) && (If = "[SessionRecording] " + tf + " body redacted as might contain: " + ff)
        })), If
      }
      const cL = new WeakSet,
        sL = Re("[Recorder]"),
        DL = ff => "navigation" === ff.entryType,
        zL = ff => "resource" === ff.entryType,
        uL = () => {};

      function XL(ff, tf) {
        var If;
        return DL(tf) && "complete" === (null === (If = ff.document) || void 0 === If ? void 0 : If.readyState) && tf.loadEventEnd > 0
      }

      function oL(ff, tf) {
        return tf.recordInitialRequests ? ff.performance.getEntries().filter((If => XL(ff, If) || zL(If) && tf.initiatorTypes.includes(If.initiatorType))) : tf.performanceEntryTypeToObserve.includes("navigation") ? function(ff) {
          var tf;
          return "complete" !== (null === (tf = ff.document) || void 0 === tf ? void 0 : tf.readyState) ? [] : ff.performance.getEntriesByType("navigation").filter((tf => XL(ff, tf)))
        }(ff) : []
      }

      function CL(ff, tf) {
        return !!tf && (Ue(tf) || tf[ff])
      }

      function wL(ff) {
        if ("undefined" == typeof Request) return !1;
        if (ff instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ff)
        } catch (ff) {
          return !1
        }
      }
      const UL = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function JL(ff) {
        let {
          type: tf,
          recordBody: If,
          headers: bf,
          url: ef
        } = ff;

        function Lf(ff) {
          const tf = Object.keys(bf).find((ff => "content-type" === ff.toLowerCase())),
            If = tf && bf[tf];
          return ff.some((ff => null == If ? void 0 : If.toLowerCase().includes(ff)))
        }
        if (!If) return !1;
        if (function ff(tf) {
            try {
              return "string" == typeof tf ? tf.startsWith("blob:") : tf instanceof URL ? "blob:" === tf.protocol : !!wL(tf) && ff(tf.url)
            } catch (ff) {
              return !1
            }
          }(ef)) return !1;
        if (Lf(UL)) return !1;
        if (Ue(If)) return !0;
        if (se(If)) return Lf(If);
        const nf = If[tf];
        return Ue(nf) ? nf : Lf(nf)
      }

      function rL(ff, tf, If, bf, ef) {
        return TL.apply(this, arguments)
      }

      function TL() {
        return TL = Lf((function*(ff, tf, If, bf, ef) {
          let Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Lf > 10) return sL.warn("Failed to get performance entry for request", {
            url: If,
            initiatorType: tf
          }), null;
          const nf = function(ff, tf) {
            for (let If = ff.length - 1; If >= 0; If -= 1)
              if (tf(ff[If])) return ff[If]
          }(ff.performance.getEntriesByName(If), (ff => zL(ff) && ff.initiatorType === tf && (ue(bf) || ff.startTime >= bf) && (ue(ef) || ef >= ff.startTime)));
          return nf || (yield new Promise((ff => setTimeout(ff, 50 * Lf))), rL(ff, tf, If, bf, ef, Lf + 1))
        })), TL.apply(this, arguments)
      }

      function OL(ff) {
        let {
          body: tf,
          options: If,
          url: bf
        } = ff;
        if (Ce(tf)) return null;
        const {
          hostname: ef,
          isHostDenied: Lf
        } = Ze(bf, If);
        if (Lf) return ef + " is in deny list";
        if (Xe(tf)) return tf;
        if ((ff => "u" > typeof Document && ff instanceof Document)(tf)) return tf.textContent;
        if (Je(tf)) return function(ff) {
          let tf, If, bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const ef = [];
          return Pe(ff, (function(ff, bf) {
            ue(ff) || ue(bf) || "undefined" === bf || (tf = encodeURIComponent((ff => ff instanceof File)(ff) ? ff.name : ff.toString()), If = encodeURIComponent(bf), ef[ef.length] = If + "=" + tf)
          })), ef.join(bf)
        }(tf);
        if (ze(tf)) try {
          return JSON.stringify(tf)
        } catch (tf) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(tf)
      }

      function kL(ff, tf) {
        let {
          entry: If,
          method: ef,
          status: Lf,
          networkRequest: nf,
          isInitial: Ef,
          start: af,
          end: df,
          url: sf,
          initiatorType: Df
        } = tf;
        af = If ? If.startTime : af, df = If ? If.responseEnd : df;
        const zf = Math.floor(Date.now() - ff.performance.now()),
          uf = Math.floor(zf + (af || 0)),
          Xf = [bf(bf({}, If ? JSON.parse(JSON.stringify(If.toJSON())) : {
            name: sf
          }), {}, {
            startTime: ue(af) ? void 0 : Math.round(af),
            endTime: ue(df) ? void 0 : Math.round(df),
            timeOrigin: zf,
            timestamp: uf,
            method: ef,
            initiatorType: Df || (If ? If.initiatorType : void 0),
            status: Lf,
            requestHeaders: nf.requestHeaders,
            requestBody: nf.requestBody,
            responseHeaders: nf.responseHeaders,
            responseBody: nf.responseBody,
            isInitial: Ef
          })];
        if ((ff => !oe(ff) && ("navigation" === ff.entryType || "resource" === ff.entryType))(If))
          for (const bf of If.serverTiming || []) Xf.push({
            timeOrigin: zf,
            timestamp: uf,
            startTime: Math.round(If.startTime),
            name: bf.name,
            duration: bf.duration,
            entryType: "serverTiming"
          });
        return Xf
      }
      const KL = ["video/", "audio/"];

      function lL(ff) {
        return ze(ff) && De(ff.getReader) && De(ff.tee)
      }
      const BL = "[SessionReplay] Timeout while trying to read body",
        QL = "[SessionReplay] Failed to read body";

      function YL(ff) {
        return `${QL}: ${ff}`
      }

      function AL(ff) {
        return `[SessionReplay] Body too large to record (> ${ff} bytes)`
      }

      function SL(ff, tf) {
        if (!tf.streamNetworkBody) return function(ff) {
          return new Promise((tf => {
            const If = setTimeout((() => tf(BL)), 500);
            try {
              ff.clone().text().then((ff => tf(ff)), (ff => tf(YL(ff)))).finally((() => clearTimeout(If)))
            } catch (ff) {
              clearTimeout(If), tf(QL)
            }
          }))
        }(ff);
        const If = tL(tf);
        return function(ff, tf) {
          try {
            var If, bf;
            const ef = null === (If = ff.headers) || void 0 === If || null === (bf = If.get) || void 0 === bf ? void 0 : bf.call(If, "content-length");
            if (!ef) return !1;
            const Lf = parseInt(ef, 10);
            return Number.isFinite(Lf) && Lf > tf
          } catch (ff) {
            return !1
          }
        }(ff, If) ? Promise.resolve(AL(If)) : function(ff, tf) {
          return new Promise((If => {
            let bf, ef = !1;

            function Lf() {
              try {
                null == bf || bf.cancel().catch((() => {}))
              } catch (ff) {}
            }

            function nf(ff) {
              ef || (ef = !0, clearTimeout(Ef), Lf(), If(ff))
            }
            const Ef = setTimeout((() => nf(BL)), 500);
            let af;
            try {
              af = ff.clone()
            } catch (ff) {
              return void nf(QL)
            }
            const df = af.body;
            if (!lL(df) || "undefined" == typeof TextDecoder) {
              try {
                af.text().then((ff => nf(ff)), (ff => nf(YL(ff))))
              } catch (ff) {
                nf(QL)
              }
              return
            }
            try {
              bf = df.getReader()
            } catch (ff) {
              return void nf(QL)
            }
            const sf = [];
            let Df = 0;
            ! function ff() {
              bf.read().then((If => {
                let {
                  done: bf,
                  value: Ef
                } = If;
                if (ef) Lf();
                else if (bf) nf((new TextDecoder).decode(function(ff, tf) {
                  const If = new Uint8Array(tf);
                  let bf = 0;
                  for (const ef of ff) If.set(ef, bf), bf += ef.byteLength;
                  return If
                }(sf, Df)));
                else {
                  if (Ef) {
                    if (Df + Ef.byteLength > tf) return void nf(AL(tf));
                    Df += Ef.byteLength, sf.push(Ef)
                  }
                  ff()
                }
              }), (ff => nf(YL(ff))))
            }()
          }))
        }(ff, If)
      }

      function VL(ff) {
        return jL.apply(this, arguments)
      }

      function jL() {
        return (jL = Lf((function*(ff) {
          let {
            r: tf,
            options: If,
            url: bf
          } = ff;
          const {
            hostname: ef,
            isHostDenied: Lf
          } = Ze(bf, If);
          return Lf ? Promise.resolve(ef + " is in deny list") : SL(tf, If)
        }))).apply(this, arguments)
      }

      function RL(ff) {
        return PL.apply(this, arguments)
      }

      function PL() {
        return (PL = Lf((function*(ff) {
          let {
            r: tf,
            options: If,
            url: bf
          } = ff;
          const ef = function(ff) {
            let {
              r: tf,
              options: If,
              url: bf
            } = ff;
            var ef;
            if ("chunked" === tf.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Lf = null === (ef = tf.headers.get("Content-Type")) || void 0 === ef ? void 0 : ef.toLowerCase(),
              nf = KL.some((ff => null == Lf ? void 0 : Lf.startsWith(ff)));
            if (Lf && nf) return `Content-Type ${Lf} is not supported`;
            const {
              hostname: Ef,
              isHostDenied: af
            } = Ze(bf, If);
            return af ? Ef + " is in deny list" : null
          }({
            r: tf,
            options: If,
            url: bf
          });
          return oe(ef) ? SL(tf, If) : Promise.resolve(ef)
        }))).apply(this, arguments)
      }
      let yL = null;

      function mL(ff, tf, If) {
        if (!("performance" in tf)) return () => {};
        if (yL) return sL.warn("Network observer already initialised, doing nothing"), () => {};
        const ef = If ? Object.assign({}, IL, If) : IL;
        let nf = !0,
          Ef = !1;
        const af = tf => {
            if (!nf) return;
            const If = [];
            let Lf = !1;
            tf.requests.forEach((ff => {
              const tf = "serverTiming" === ff.entryType;
              if (tf && Lf) return;
              let bf;
              try {
                bf = ef.maskRequestFn(ff)
              } catch (ff) {
                return Ef || (Ef = !0, sL.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(tf || (Lf = !0))
              }
              tf || (Lf = !bf || (ff => !!ff && cL.has(ff))(bf)), bf && If.push(bf)
            })), If.length > 0 && ff(bf(bf({}, tf), {}, {
              requests: If
            }))
          },
          df = function(ff, tf, If) {
            try {
              ff({
                requests: oL(tf, If).flatMap((ff => kL(tf, {
                  entry: ff,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ff) {
              sL.error("Failed to capture initial performance entries for network capture", ff)
            }
            const bf = tf.PerformanceObserver,
              ef = null == bf ? void 0 : bf.supportedEntryTypes;
            if (!bf || !se(ef)) return;
            const Lf = ef.filter((ff => If.performanceEntryTypeToObserve.includes(ff)));
            if (!Lf.length) return;
            const nf = new bf((bf => {
              ff({
                requests: bf.getEntries().filter((ff => DL(ff) || zL(ff) && If.initiatorTypes.includes(ff.initiatorType) && (ff => !If.recordBody && !If.recordHeaders || "xmlhttprequest" !== ff.initiatorType && "fetch" !== ff.initiatorType)(ff))).flatMap((ff => kL(tf, {
                  entry: ff,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return nf.observe({
              entryTypes: Lf
            }), () => {
              nf.disconnect()
            }
          }(af, tf, ef),
          sf = ef.recordHeaders || ef.recordBody;
        if (!df && !sf) return nf = !1, uL;
        let Df = () => {},
          zf = () => {};
        return sf && (Df = function(ff, tf, If) {
          if (!If.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const bf = CL("request", If.recordHeaders),
            ef = CL("response", If.recordHeaders),
            Lf = Ge(tf.XMLHttpRequest.prototype, "open", (Lf => function(nf, Ef) {
              let af = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                df = arguments.length > 3 ? arguments[3] : void 0,
                sf = arguments.length > 4 ? arguments[4] : void 0;
              const Df = this;
              try {
                const Lf = new Request(Ef),
                  af = {};
                let df, sf;
                const zf = {},
                  uf = Df.setRequestHeader.bind(Df);
                Df.setRequestHeader = (ff, tf) => (zf[ff] = tf, uf(ff, tf)), bf && (af.requestHeaders = zf);
                const Xf = Df.send.bind(Df);
                Df.send = ff => (JL({
                  type: "request",
                  headers: zf,
                  url: Ef,
                  recordBody: If.recordBody
                }) && (af.requestBody = OL({
                  body: ff,
                  options: If,
                  url: Ef
                })), df = tf.performance.now(), Xf(ff));
                const of = () => {
                  Df.removeEventListener("readystatechange", Cf), Df.removeEventListener("error", of), Df.removeEventListener("abort", of), Df.removeEventListener("timeout", of)
                }, Cf = () => {
                  if (Df.readyState !== Df.DONE) return;
                  of(), sf = tf.performance.now();
                  const bf = {};
                  Df.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ff => {
                    const tf = ff.split(": "),
                      If = tf.shift(),
                      ef = tf.join(": ");
                    If && (bf[If] = ef)
                  })), ef && (af.responseHeaders = bf), JL({
                    type: "response",
                    headers: bf,
                    url: Ef,
                    recordBody: If.recordBody
                  }) && (af.responseBody = OL({
                    body: Df.response,
                    options: If,
                    url: Ef
                  })), rL(tf, "xmlhttprequest", Lf.url, df, sf).then((If => {
                    ff({
                      requests: kL(tf, {
                        entry: If,
                        method: nf,
                        status: null == Df ? void 0 : Df.status,
                        networkRequest: af,
                        start: df,
                        end: sf,
                        url: Ef.toString(),
                        initiatorType: "xmlhttprequest"
                      })
                    })
                  })).catch((() => {}))
                };
                Df.addEventListener("readystatechange", Cf), Df.addEventListener("error", of), Df.addEventListener("abort", of), Df.addEventListener("timeout", of)
              } catch (ff) {
                sL.error("Failed to instrument XHR for network capture", ff)
              }
              Lf.call(Df, nf, Ef.toString(), af, df, sf)
            }));
          return () => {
            Lf()
          }
        }(af, tf, ef), zf = !0 === ef.captureFetchSynchronously ? function(ff, tf, If) {
          if (!If.initiatorTypes.includes("fetch")) return () => {};
          const bf = CL("request", If.recordHeaders),
            ef = CL("response", If.recordHeaders),
            nf = Ge(tf, "fetch", (nf => function(Ef, af) {
              let df;
              try {
                df = new Request(Ef, af)
              } catch (ff) {
                sL.error("Failed to instrument fetch for network capture", ff);
                try {
                  return Promise.resolve(nf(Ef, af))
                } catch (ff) {
                  return new Promise(((If, bf) => bf(ff)))
                }
              }
              const sf = {};
              let Df, zf;
              const uf = Lf((function*() {
                  try {
                    const ff = {};
                    df.headers.forEach(((tf, If) => {
                      ff[If] = tf
                    })), bf && (sf.requestHeaders = ff), !lL(null == af ? void 0 : af.body) && JL({
                      type: "request",
                      headers: ff,
                      url: Ef,
                      recordBody: If.recordBody
                    }) && (sf.requestBody = yield VL({
                      r: df,
                      options: If,
                      url: Ef
                    }))
                  } catch (ff) {
                    sL.error("Failed to record fetch request for network capture", ff)
                  }
                }))(),
                Xf = (of = Lf((function*(ff) {
                  try {
                    const tf = {};
                    ff.headers.forEach(((ff, If) => {
                      tf[If] = ff
                    })), ef && (sf.responseHeaders = tf), JL({
                      type: "response",
                      headers: tf,
                      url: Ef,
                      recordBody: If.recordBody
                    }) && (sf.responseBody = yield RL({
                      r: ff,
                      options: If,
                      url: Ef
                    }))
                  } catch (ff) {
                    sL.error("Failed to record fetch response for network capture", ff)
                  }
                })), function(ff) {
                  return of.apply(this, arguments)
                });
              var of;
              try {
                Df = tf.performance.now()
              } catch (ff) {}
              let Cf;
              try {
                Cf = wL(Ef) ? nf(df) : nf(Ef, af)
              } catch (ff) {
                Cf = new Promise(((If, bf) => bf(ff)))
              }
              const wf = Promise.resolve(Cf).then((ff => {
                try {
                  zf = tf.performance.now()
                } catch (ff) {}
                return {
                  status: "fulfilled",
                  response: ff
                }
              }), (ff => ({
                status: "rejected",
                error: ff
              })));
              return Lf((function*() {
                let If;
                try {
                  yield uf;
                  const ff = yield wf;
                  if ("rejected" === ff.status) throw ff.error;
                  return If = ff.response, yield Xf(If), If
                } finally {
                  (bf = If, rL(tf, "fetch", df.url, Df, zf).then((If => {
                    ff({
                      requests: kL(tf, {
                        entry: If,
                        method: df.method,
                        status: null == bf ? void 0 : bf.status,
                        networkRequest: sf,
                        start: Df,
                        end: zf,
                        url: df.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var bf
              }))()
            }));
          return () => {
            nf()
          }
        }(af, tf, ef) : function(ff, tf, If) {
          if (!If.initiatorTypes.includes("fetch")) return () => {};
          const bf = CL("request", If.recordHeaders),
            ef = CL("response", If.recordHeaders),
            nf = Ge(tf, "fetch", (nf => function() {
              var Ef = Lf((function*(Lf, Ef) {
                let af, df;
                try {
                  af = new Request(Lf, Ef)
                } catch (ff) {
                  return sL.error("Failed to instrument fetch for network capture", ff), nf(Lf, Ef)
                }
                const sf = {};
                let Df, zf;
                try {
                  try {
                    const ff = {};
                    af.headers.forEach(((tf, If) => {
                      ff[If] = tf
                    })), bf && (sf.requestHeaders = ff), !lL(null == Ef ? void 0 : Ef.body) && JL({
                      type: "request",
                      headers: ff,
                      url: Lf,
                      recordBody: If.recordBody
                    }) && (sf.requestBody = yield VL({
                      r: af,
                      options: If,
                      url: Lf
                    }))
                  } catch (ff) {
                    sL.error("Failed to record fetch request for network capture", ff)
                  }
                  Df = tf.performance.now(), df = wL(Lf) ? yield nf(af): yield nf(Lf, Ef), zf = tf.performance.now();
                  try {
                    const ff = {};
                    df.headers.forEach(((tf, If) => {
                      ff[If] = tf
                    })), ef && (sf.responseHeaders = ff), JL({
                      type: "response",
                      headers: ff,
                      url: Lf,
                      recordBody: If.recordBody
                    }) && (sf.responseBody = yield RL({
                      r: df,
                      options: If,
                      url: Lf
                    }))
                  } catch (ff) {
                    sL.error("Failed to record fetch response for network capture", ff)
                  }
                  return df
                } finally {
                  rL(tf, "fetch", af.url, Df, zf).then((If => {
                    ff({
                      requests: kL(tf, {
                        entry: If,
                        method: af.method,
                        status: null == df ? void 0 : df.status,
                        networkRequest: sf,
                        start: Df,
                        end: zf,
                        url: af.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ff, tf) {
                return Ef.apply(this, arguments)
              }
            }()));
          return () => {
            nf()
          }
        }(af, tf, ef)), yL = () => {
          nf = !1, null == df || df(), Df(), zf(), yL = null
        }, yL
      }
      const hL = "$replay_override_sampling",
        vL = "$replay_override_linked_flag",
        NL = "$replay_override_url_trigger",
        GL = "$replay_override_event_trigger",
        ZL = "$session_is_sampled",
        xL = "$session_recording_url_trigger_activated_session",
        iL = "$session_recording_event_trigger_activated_session",
        ML = "$posthog_sr_group_event_trigger_",
        WL = "$posthog_sr_group_url_trigger_",
        qL = "$sess_rec_flush_size",
        gL = "$sdk_debug_replay_event_trigger_status",
        pL = "$sdk_debug_replay_linked_flag_trigger_status",
        FL = "$sdk_debug_replay_matched_recording_trigger_groups",
        HL = "$sdk_debug_replay_pending_trigger_conditions",
        fn = "$sdk_debug_replay_remote_trigger_matching_config",
        tn = "$sdk_debug_replay_trigger_groups_count",
        In = "$sdk_debug_replay_url_trigger_status",
        bn = "$sdk_debug_rrweb_attached",
        en = "$sdk_debug_rrweb_start_attempted",
        Ln = "$session_recording_start_reason",
        nn = "disabled",
        En = "sampled",
        an = "active",
        dn = "buffering",
        cn = "paused",
        sn = "rrweb_error",
        Dn = "trigger_activated",
        zn = "trigger_pending",
        un = "trigger_disabled";

      function Xn(ff, tf, If, bf, ef, Lf) {
        return 0 === tf ? un : (null == ff ? void 0 : ff.get_property(If ? bf + If : ef)) === Lf ? Dn : zn
      }

      function Cn(ff, tf, If) {
        return tf.some((tf => {
          var bf;
          return "regex" === tf.matching && (null !== (bf = null == If ? void 0 : If.get(tf.url)) && void 0 !== bf ? bf : new RegExp(tf.url)).test(ff)
        }))
      }

      function wn(ff) {
        return ff.includes("trigger_activated") ? Dn : ff.includes("trigger_pending") ? zn : un
      }

      function Un(ff) {
        const tf = new Set(ff);
        switch (tf.delete(un), tf.size) {
          case 0:
            return un;
          case 1:
            return Array.from(tf)[0];
          default:
            return zn
        }
      }
      var Jn = class {
          constructor(ff) {
            this.q = ff
          }
          triggerStatus(ff) {
            return wn(this.q.map((tf => tf.triggerStatus(ff))))
          }
          triggerStatusNoSideEffects(ff) {
            return wn(this.q.map((tf => tf.triggerStatusNoSideEffects(ff))))
          }
          stop() {
            this.q.forEach((ff => ff.stop()))
          }
        },
        rn = class {
          constructor(ff) {
            this.q = ff
          }
          triggerStatus(ff) {
            return Un(this.q.map((tf => tf.triggerStatus(ff))))
          }
          triggerStatusNoSideEffects(ff) {
            return Un(this.q.map((tf => tf.triggerStatusNoSideEffects(ff))))
          }
          stop() {
            this.q.forEach((ff => ff.stop()))
          }
        },
        Tn = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Dn
          }
          stop() {}
        };
      const On = ff => "sessionRecording" in ff;
      var kn = class {
          constructor(ff, tf) {
            this._instance = ff, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = tf
          }
          onConfig(ff) {
            var tf, If;
            this.j = (On(ff) ? ze(ff.sessionRecording) ? null === (tf = ff.sessionRecording) || void 0 === tf ? void 0 : tf.urlTriggers : [] : null == ff ? void 0 : ff.urlTriggers) || [], this.B = (On(ff) ? ze(ff.sessionRecording) ? null === (If = ff.sessionRecording) || void 0 === If ? void 0 : If.urlBlocklist : [] : null == ff ? void 0 : ff.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ff of this.j)
              if ("regex" === ff.matching && !this.H.has(ff.url)) try {
                this.H.set(ff.url, new RegExp(ff.url))
              } catch (tf) {
                je.error("Invalid URL trigger regex pattern:", ff.url, tf)
              }
            for (const ff of this.B)
              if ("regex" === ff.matching && !this.U.has(ff.url)) try {
                this.U.set(ff.url, new RegExp(ff.url))
              } catch (tf) {
                je.error("Invalid URL blocklist regex pattern:", ff.url, tf)
              }
          }
          onRemoteConfig(ff) {
            this.onConfig(ff)
          }
          Z(ff) {
            return Xn(this._instance, this.j.length, this.V, WL, xL, ff)
          }
          triggerStatus(ff) {
            const tf = this.triggerStatusNoSideEffects(ff);
            return this._instance.register_for_session({
              [In]: tf
            }), tf
          }
          triggerStatusNoSideEffects(ff) {
            return this.Z(ff)
          }
          isCurrentUrlBlocked() {
            const ff = xe(this._instance);
            if (!ff) return !1;
            try {
              return Cn(ff, this.B, this.U)
            } catch (ff) {
              return !0
            }
          }
          checkUrlBlocklist(ff, tf) {
            const If = xe(this._instance);
            if (!If) return;
            if (If === this.W) return;
            this.W = If;
            const bf = this.urlBlocked,
              ef = Cn(If, this.B, this.U);
            bf && ef || (ef && !bf ? ff() : !ef && bf && tf())
          }
          checkUrlTriggerConditions(ff, tf, If, bf) {
            const ef = xe(this._instance);
            if (!ef) return;
            if (ef === this.W) return;
            this.W = ef;
            const Lf = this.urlBlocked,
              nf = Cn(ef, this.B, this.U);
            nf && !Lf ? ff() : !nf && Lf && tf();
            const Ef = this.Z(bf) === Dn,
              af = Cn(ef, this.j, this.H);
            !Ef && af && If("url", ef)
          }
          stop() {
            this.W = ""
          }
        },
        Kn = class {
          constructor(ff) {
            this._instance = ff, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ff = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [pL]: ff
            }), ff
          }
          triggerStatusNoSideEffects() {
            let ff = zn;
            return Ce(this.linkedFlag) && (ff = un), this.linkedFlagSeen && (ff = Dn), ff
          }
          onConfig(ff, tf) {
            var If;
            if (this.linkedFlag = (On(ff) ? ze(ff.sessionRecording) ? null === (If = ff.sessionRecording) || void 0 === If ? void 0 : If.linkedFlag : null : null == ff ? void 0 : ff.linkedFlag) || null, !Ce(this.linkedFlag) && !this.linkedFlagSeen) {
              const ff = Xe(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                If = Xe(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((bf, ef) => {
                let Lf = !1;
                if (ze(ef) && ff in ef) {
                  const tf = ef[ff];
                  Lf = Ue(tf) ? !0 === tf : If ? tf === If : !!tf
                }
                const nf = Lf && !this.linkedFlagSeen;
                this.linkedFlagSeen = Lf, nf && tf(ff, If)
              }))
            }
          }
          onRemoteConfig(ff, tf) {
            this.onConfig(ff, tf)
          }
          stop() {
            this.J()
          }
        },
        Bn = class {
          constructor(ff, tf) {
            this._instance = ff, this.K = [], this.V = tf
          }
          onConfig(ff) {
            var tf;
            this.K = (On(ff) ? ze(ff.sessionRecording) ? null === (tf = ff.sessionRecording) || void 0 === tf ? void 0 : tf.eventTriggers : [] : null == ff ? void 0 : ff.eventTriggers) || []
          }
          onRemoteConfig(ff) {
            this.onConfig(ff)
          }
          X(ff) {
            return Xn(this._instance, this.K.length, this.V, ML, iL, ff)
          }
          triggerStatus(ff) {
            const tf = this.triggerStatusNoSideEffects(ff);
            return this._instance.register_for_session({
              [gL]: tf
            }), tf
          }
          triggerStatusNoSideEffects(ff) {
            return this.X(ff)
          }
          checkEventTriggerConditions(ff, tf, If) {
            if (0 === this.K.length) return;
            const bf = this.X(If) === Dn,
              ef = this.K.includes(ff);
            !bf && ef && tf("event", ff)
          }
          stop() {}
        },
        Qn = class {
          constructor(ff, tf, If) {
            if (this._instance = ff, this.group = tf, this.Y = new kn(ff, tf.id), this.tt = new Bn(ff, tf.id), this.et = new Kn(ff), tf.conditions.events && tf.conditions.events.length > 0 || tf.conditions.urls && tf.conditions.urls.length > 0 || tf.conditions.flag) {
              const ff = (tf.conditions.events || []).map((ff => ff.name)),
                bf = {
                  urlTriggers: tf.conditions.urls || [],
                  eventTriggers: ff,
                  linkedFlag: tf.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(bf), this.tt.onConfig(bf), this.et.onConfig(bf, If);
              const ef = [this.tt, this.Y, this.et];
              this.nt = "any" === tf.conditions.matchType ? new Jn(ef) : new rn(ef)
            } else this.nt = new Tn
          }
          triggerStatus(ff) {
            return this.nt.triggerStatus(ff)
          }
          triggerStatusNoSideEffects(ff) {
            return this.nt.triggerStatusNoSideEffects(ff)
          }
          getPendingTriggerConditions(ff) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(ff) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ff)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ff)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ff => {
              let {
                status: tf
              } = ff;
              return tf === zn
            })).map((ff => {
              let {
                label: tf
              } = ff;
              return tf
            }))
          }
          checkEventTriggerConditions(ff, tf, If) {
            this.tt.checkEventTriggerConditions(ff, tf, If)
          }
          checkUrlTriggerConditions(ff, tf, If, bf) {
            this.Y.checkUrlTriggerConditions(ff, tf, If, bf)
          }
          activateTrigger(ff, tf) {
            var If;
            const bf = "url" === ff ? WL + this.group.id : ML + this.group.id;
            null === (If = this._instance.persistence) || void 0 === If || If.register({
              [bf]: tf
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Yn(ff) {
        if (ff.rrwebError) return sn;
        if (!ff.receivedFlags) return dn;
        if (!ff.isRecordingEnabled) return nn;
        if (ff.urlTriggerMatching.urlBlocked) return cn;
        const tf = !0 === ff.isSampled,
          If = new Jn([ff.eventTriggerMatching, ff.urlTriggerMatching, ff.linkedFlagMatching]).triggerStatus(ff.sessionId);
        return tf ? En : "trigger_activated" === If ? an : "trigger_pending" === If ? dn : !1 === ff.isSampled ? nn : an
      }

      function An(ff) {
        if (ff.rrwebError) return sn;
        if (!ff.receivedFlags) return dn;
        if (!ff.isRecordingEnabled) return nn;
        if (ff.urlTriggerMatching.urlBlocked) return cn;
        const tf = new rn([ff.eventTriggerMatching, ff.urlTriggerMatching, ff.linkedFlagMatching]).triggerStatus(ff.sessionId),
          If = tf !== un,
          bf = Ue(ff.isSampled);
        return If && "trigger_pending" === tf ? dn : If && "trigger_disabled" === tf || bf && !ff.isSampled ? nn : !0 === ff.isSampled ? En : an
      }

      function Sn() {
        const ff = [];
        return function(tf, If) {
          if (ze(If) || se(If)) {
            for (; ff.length > 0 && ff[ff.length - 1] !== this;) ff.pop();
            return ff.includes(If) ? "[Circular]" : (ff.push(If), If)
          }
          return If
        }
      }

      function Vn(ff) {
        try {
          const tf = JSON.stringify(ff, Sn());
          return tf ? new Blob([tf]).size : 0
        } catch (ff) {
          return -1
        }
      }

      function jn(ff) {
        if (oe(ff)) return 4;
        if (ue(ff)) return 0;
        switch (typeof ff) {
          case "string":
            return ff.length + 2;
          case "number":
            return String(ff).length;
          case "boolean":
            return ff ? 4 : 5;
          case "object": {
            if (se(ff)) {
              let tf = 2;
              for (let If = 0; ff.length > If; If++) {
                If > 0 && (tf += 1);
                const bf = ff[If];
                tf += ue(bf) || oe(bf) ? 4 : jn(bf)
              }
              return tf
            }
            const tf = ff;
            let If = 2,
              bf = !0;
            for (const ff in tf) {
              if (!{}.hasOwnProperty.call(tf, ff)) continue;
              const ef = tf[ff];
              ue(ef) || (bf || (If += 1), bf = !1, If += ff.length + 3 + jn(ef))
            }
            return If
          }
          default:
            return 0
        }
      }

      function Rn(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ff.size >= tf && ff.data.length > 1) {
          const tf = Math.floor(ff.data.length / 2),
            If = ff.sizes.slice(0, tf),
            bf = ff.sizes.slice(tf);
          return [Rn({
            size: If.reduce(((ff, tf) => ff + tf), 0),
            data: ff.data.slice(0, tf),
            sizes: If,
            sessionId: ff.sessionId,
            windowId: ff.windowId
          }), Rn({
            size: bf.reduce(((ff, tf) => ff + tf), 0),
            data: ff.data.slice(tf),
            sizes: bf,
            sessionId: ff.sessionId,
            windowId: ff.windowId
          })].flatMap((ff => ff))
        }
        return [ff]
      }
      var Pn = Uint8Array,
        yn = Uint16Array,
        mn = Uint32Array,
        hn = new Pn([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        vn = new Pn([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Nn = new Pn([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Gn = function(ff, tf) {
          for (var If = new yn(31), bf = 0; 31 > bf; ++bf) If[bf] = tf += 1 << ff[bf - 1];
          var ef = new mn(If[30]);
          for (bf = 1; 30 > bf; ++bf)
            for (var Lf = If[bf]; If[bf + 1] > Lf; ++Lf) ef[Lf] = Lf - If[bf] << 5 | bf;
          return [If, ef]
        },
        Zn = Gn(hn, 2),
        xn = Zn[1];
      Zn[0][28] = 258, xn[258] = 28;
      for (var Mn = Gn(vn, 0)[1], Wn = new yn(32768), qn = 0; 32768 > qn; ++qn) {
        var gn = (43690 & qn) >>> 1 | (21845 & qn) << 1;
        Wn[qn] = ((65280 & (gn = (61680 & (gn = (52428 & gn) >>> 2 | (13107 & gn) << 2)) >>> 4 | (3855 & gn) << 4)) >>> 8 | (255 & gn) << 8) >>> 1
      }
      var pn = function(ff, tf, If) {
          for (var bf = ff.length, ef = 0, Lf = new yn(tf); bf > ef; ++ef) ++Lf[ff[ef] - 1];
          var nf, Ef = new yn(tf);
          for (ef = 0; tf > ef; ++ef) Ef[ef] = Ef[ef - 1] + Lf[ef - 1] << 1;
          if (If) {
            nf = new yn(1 << tf);
            var af = 15 - tf;
            for (ef = 0; bf > ef; ++ef)
              if (ff[ef])
                for (var df = ef << 4 | ff[ef], sf = tf - ff[ef], Df = Ef[ff[ef] - 1]++ << sf, zf = Df | (1 << sf) - 1; zf >= Df; ++Df) nf[Wn[Df] >>> af] = df
          } else
            for (nf = new yn(bf), ef = 0; bf > ef; ++ef) nf[ef] = Wn[Ef[ff[ef] - 1]++] >>> 15 - ff[ef];
          return nf
        },
        Fn = new Pn(288);
      for (qn = 0; 144 > qn; ++qn) Fn[qn] = 8;
      for (qn = 144; 256 > qn; ++qn) Fn[qn] = 9;
      for (qn = 256; 280 > qn; ++qn) Fn[qn] = 7;
      for (qn = 280; 288 > qn; ++qn) Fn[qn] = 8;
      var Hn = new Pn(32);
      for (qn = 0; 32 > qn; ++qn) Hn[qn] = 5;
      var fE = pn(Fn, 9, 0),
        tE = pn(Hn, 5, 0),
        IE = function(ff) {
          return (ff / 8 | 0) + (7 & ff && 1)
        },
        bE = function(ff, tf, If) {
          (null == tf || 0 > tf) && (tf = 0), (null == If || If > ff.length) && (If = ff.length);
          var bf = new(ff instanceof yn ? yn : ff instanceof mn ? mn : Pn)(If - tf);
          return bf.set(ff.subarray(tf, If)), bf
        },
        eE = function(ff, tf, If) {
          var bf = tf / 8 | 0;
          ff[bf] |= If <<= 7 & tf, ff[bf + 1] |= If >>> 8
        },
        LE = function(ff, tf, If) {
          var bf = tf / 8 | 0;
          ff[bf] |= If <<= 7 & tf, ff[bf + 1] |= If >>> 8, ff[bf + 2] |= If >>> 16
        },
        nE = function(ff, tf) {
          for (var If = [], bf = 0; ff.length > bf; ++bf) ff[bf] && If.push({
            s: bf,
            f: ff[bf]
          });
          var ef = If.length,
            Lf = If.slice();
          if (!ef) return [new Pn(0), 0];
          if (1 == ef) {
            var nf = new Pn(If[0].s + 1);
            return nf[If[0].s] = 1, [nf, 1]
          }
          If.sort((function(ff, tf) {
            return ff.f - tf.f
          })), If.push({
            s: -1,
            f: 25001
          });
          var Ef = If[0],
            af = If[1],
            df = 0,
            sf = 1,
            Df = 2;
          for (If[0] = {
              s: -1,
              f: Ef.f + af.f,
              l: Ef,
              r: af
            }; sf != ef - 1;) Ef = If[If[Df].f > If[df].f ? df++ : Df++], af = If[df != sf && If[Df].f > If[df].f ? df++ : Df++], If[sf++] = {
            s: -1,
            f: Ef.f + af.f,
            l: Ef,
            r: af
          };
          var zf = Lf[0].s;
          for (bf = 1; ef > bf; ++bf) Lf[bf].s > zf && (zf = Lf[bf].s);
          var uf = new yn(zf + 1),
            Xf = EE(If[sf - 1], uf, 0);
          if (Xf > tf) {
            bf = 0;
            var of = 0, Cf = Xf - tf, wf = 1 << Cf;
            for (Lf.sort((function(ff, tf) {
                return uf[tf.s] - uf[ff.s] || ff.f - tf.f
              })); ef > bf; ++bf) {
              var Uf = Lf[bf].s;
              if (tf >= uf[Uf]) break;
              of += wf - (1 << Xf - uf[Uf]), uf[Uf] = tf
            }
            for (of >>>= Cf; of > 0;) {
              var Jf = Lf[bf].s;
              tf > uf[Jf] ? of -= 1 << tf - uf[Jf]++ - 1 : ++bf
            }
            for (; bf >= 0 && of; --bf) {
              var rf = Lf[bf].s;
              uf[rf] == tf && (--uf[rf], ++of)
            }
            Xf = tf
          }
          return [new Pn(uf), Xf]
        },
        EE = function(ff, tf, If) {
          return -1 == ff.s ? Math.max(EE(ff.l, tf, If + 1), EE(ff.r, tf, If + 1)) : tf[ff.s] = If
        },
        aE = function(ff) {
          for (var tf = ff.length; tf && !ff[--tf];);
          for (var If = new yn(++tf), bf = 0, ef = ff[0], Lf = 1, nf = function(ff) {
              If[bf++] = ff
            }, Ef = 1; tf >= Ef; ++Ef)
            if (ff[Ef] == ef && Ef != tf) ++Lf;
            else {
              if (!ef && Lf > 2) {
                for (; Lf > 138; Lf -= 138) nf(32754);
                Lf > 2 && (nf(Lf > 10 ? Lf - 11 << 5 | 28690 : Lf - 3 << 5 | 12305), Lf = 0)
              } else if (Lf > 3) {
                for (nf(ef), --Lf; Lf > 6; Lf -= 6) nf(8304);
                Lf > 2 && (nf(Lf - 3 << 5 | 8208), Lf = 0)
              }
              for (; Lf--;) nf(ef);
              Lf = 1, ef = ff[Ef]
            } return [If.subarray(0, bf), tf]
        },
        dE = function(ff, tf) {
          for (var If = 0, bf = 0; tf.length > bf; ++bf) If += ff[bf] * tf[bf];
          return If
        },
        cE = function(ff, tf, If) {
          var bf = If.length,
            ef = IE(tf + 2);
          ff[ef] = 255 & bf, ff[ef + 1] = bf >>> 8, ff[ef + 2] = 255 ^ ff[ef], ff[ef + 3] = 255 ^ ff[ef + 1];
          for (var Lf = 0; bf > Lf; ++Lf) ff[ef + Lf + 4] = If[Lf];
          return 8 * (ef + 4 + bf)
        },
        sE = function(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf) {
          eE(tf, sf++, If), ++ef[256];
          for (var Df = nE(ef, 15), zf = Df[0], uf = Df[1], Xf = nE(Lf, 15), of = Xf[0], Cf = Xf[1], wf = aE(zf), Uf = wf[0], Jf = wf[1], rf = aE(of), Tf = rf[0], Of = rf[1], kf = new yn(19), Kf = 0; Uf.length > Kf; ++Kf) kf[31 & Uf[Kf]]++;
          for (Kf = 0; Tf.length > Kf; ++Kf) kf[31 & Tf[Kf]]++;
          for (var lf = nE(kf, 7), Bf = lf[0], Qf = lf[1], Yf = 19; Yf > 4 && !Bf[Nn[Yf - 1]]; --Yf);
          var Af, Sf, Vf, jf, Rf = df + 5 << 3,
            Pf = dE(ef, Fn) + dE(Lf, Hn) + nf,
            yf = dE(ef, zf) + dE(Lf, of) + nf + 14 + 3 * Yf + dE(kf, Bf) + (2 * kf[16] + 3 * kf[17] + 7 * kf[18]);
          if (Pf >= Rf && yf >= Rf) return cE(tf, sf, ff.subarray(af, af + df));
          if (eE(tf, sf, 1 + (Pf > yf)), sf += 2, Pf > yf) {
            Af = pn(zf, uf, 0), Sf = zf, Vf = pn(of, Cf, 0), jf = of;
            var mf = pn(Bf, Qf, 0);
            for (eE(tf, sf, Jf - 257), eE(tf, sf + 5, Of - 1), eE(tf, sf + 10, Yf - 4), sf += 14, Kf = 0; Yf > Kf; ++Kf) eE(tf, sf + 3 * Kf, Bf[Nn[Kf]]);
            sf += 3 * Yf;
            for (var hf = [Uf, Tf], vf = 0; 2 > vf; ++vf) {
              var Nf = hf[vf];
              for (Kf = 0; Nf.length > Kf; ++Kf) eE(tf, sf, mf[Gf = 31 & Nf[Kf]]), sf += Bf[Gf], Gf > 15 && (eE(tf, sf, Nf[Kf] >>> 5 & 127), sf += Nf[Kf] >>> 12)
            }
          } else Af = fE, Sf = Fn, Vf = tE, jf = Hn;
          for (Kf = 0; Ef > Kf; ++Kf)
            if (bf[Kf] > 255) {
              var Gf;
              LE(tf, sf, Af[257 + (Gf = bf[Kf] >>> 18 & 31)]), sf += Sf[Gf + 257], Gf > 7 && (eE(tf, sf, bf[Kf] >>> 23 & 31), sf += hn[Gf]);
              var Zf = 31 & bf[Kf];
              LE(tf, sf, Vf[Zf]), sf += jf[Zf], Zf > 3 && (LE(tf, sf, bf[Kf] >>> 5 & 8191), sf += vn[Zf])
            } else LE(tf, sf, Af[bf[Kf]]), sf += Sf[bf[Kf]];
          return LE(tf, sf, Af[256]), sf + Sf[256]
        },
        DE = new mn([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        zE = (new Pn(0), function() {
          for (var ff = new mn(256), tf = 0; 256 > tf; ++tf) {
            for (var If = tf, bf = 9; --bf;) If = (1 & If && 3988292384) ^ If >>> 1;
            ff[tf] = If
          }
          return ff
        }()),
        uE = function(ff, tf, If) {
          for (; If; ++tf) ff[tf] = If, If >>>= 8
        };

      function XE(ff, tf) {
        var If = "";
        if (!tf && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ff);
        for (var bf = 0; ff.length > bf;) {
          var ef = ff[bf++];
          128 > ef || tf ? If += String.fromCharCode(ef) : 224 > ef ? If += String.fromCharCode((31 & ef) << 6 | 63 & ff[bf++]) : 240 > ef ? If += String.fromCharCode((15 & ef) << 12 | (63 & ff[bf++]) << 6 | 63 & ff[bf++]) : (ef = ((15 & ef) << 18 | (63 & ff[bf++]) << 12 | (63 & ff[bf++]) << 6 | 63 & ff[bf++]) - 65536, If += String.fromCharCode(55296 | ef >> 10, 56320 | 1023 & ef))
        }
        return If
      }
      var oE = class {
        constructor(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var If, bf, ef, Lf;
          this._rrweb = ff, this.it = tf, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ff = Date.now(),
              tf = ff - this.ot;
            tf > 0 ? (this.ct = Math.min(this.dt, this.ct + tf / 1e3 * this.ht), this.ot = ff) : this.ot = ff
          }, this.ft = ff => {
            if (!this.rt[ff]) {
              var tf, If;
              this.rt[ff] = !0;
              const bf = this.vt(ff);
              null === (tf = (If = this.it).onBlockedNode) || void 0 === tf || tf.call(If, ff, bf)
            }
          }, this.yt = ff => {
            const tf = this.vt(ff);
            if ("svg" !== (null == tf ? void 0 : tf.nodeName) && tf instanceof Element) {
              const ff = tf.closest("svg");
              if (ff) return [this._rrweb.mirror.getId(ff), ff]
            }
            return [ff, tf]
          }, this.vt = ff => this._rrweb.mirror.Ey(ff), this.bt = ff => {
            var tf, If, bf, ef, Lf, nf, Ef, af;
            return (null !== (tf = null === (If = ff.removes) || void 0 === If ? void 0 : If.length) && void 0 !== tf ? tf : 0) + (null !== (bf = null === (ef = ff.attributes) || void 0 === ef ? void 0 : ef.length) && void 0 !== bf ? bf : 0) + (null !== (Lf = null === (nf = ff.texts) || void 0 === nf ? void 0 : nf.length) && void 0 !== Lf ? Lf : 0) + (null !== (Ef = null === (af = ff.adds) || void 0 === af ? void 0 : af.length) && void 0 !== Ef ? Ef : 0)
          }, this.throttleMutations = ff => {
            if (3 !== ff.type || 0 !== ff.data.source) return ff;
            const tf = ff.data,
              If = this.bt(tf);
            if (tf.attributes) {
              const ff = tf.attributes.length;
              tf.attributes = tf.attributes.filter((ff => {
                const [tf] = this.yt(ff.id);
                return !this.wt.consumeRateLimit(tf) && ff
              }));
              const If = ff - tf.attributes.length;
              var bf, ef;
              If > 0 && (null === (bf = (ef = this.it).onDroppedAttributeMutations) || void 0 === bf || bf.call(ef, If))
            }
            const Lf = this.bt(tf);
            if (0 === Lf && If !== Lf) return;
            if (this.kt) return ff;
            this.ut();
            const nf = jn(ff);
            var Ef, af;
            return nf > this.ct ? (null === (Ef = (af = this.it).onDroppedOversizedMutation) || void 0 === Ef || Ef.call(af, nf), void this._t()) : (this.ct -= nf, ff)
          }, this._t = () => {
            if (this.St) return;
            const ff = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ff, tf;
              this.St = void 0, this.st = Date.now(), null === (ff = (tf = this.it).requestFullSnapshot) || void 0 === ff || ff.call(tf)
            }), ff)
          }, this.wt = new Te({
            bucketSize: null !== (If = this.it.bucketSize) && void 0 !== If ? If : 100,
            refillRate: null !== (bf = this.it.refillRate) && void 0 !== bf ? bf : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: je
          }), this.dt = null !== (ef = this.it.bytesBucketSize) && void 0 !== ef ? ef : 0, this.ht = null !== (Lf = this.it.bytesRefillRate) && void 0 !== Lf ? Lf : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const nf = this.it.resyncIntervalMs;
          this.xt = we(nf) && Number.isFinite(nf) && nf > 0 ? nf : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(ff) {
        return 0 > ff ? Math.ceil(ff) : Math.floor(ff)
      }), Number.isInteger || (Number.isInteger = function(ff) {
        return we(ff) && isFinite(ff) && Math.floor(ff) === ff
      }), Ie && !ue(Ie.crypto) && crypto;
      let CE = null;
      const wE = {
        At() {
          if (!oe(CE)) return CE;
          if (CE = !0, ue(Ie)) CE = !1;
          else try {
            const ff = "__support__";
            wE.$t(ff, "xyz"), '"xyz"' !== wE.Ot(ff) && (CE = !1), wE.Pt(ff)
          } catch (ff) {
            CE = !1
          }
          return CE
        },
        Lt(ff) {
          je.error("sessionStorage error: ", ff)
        },
        Ot(ff) {
          try {
            return null == Ie ? void 0 : Ie.sessionStorage.getItem(ff)
          } catch (ff) {
            wE.Lt(ff)
          }
          return null
        },
        Dt(ff) {
          try {
            return JSON.parse(wE.Ot(ff)) || null
          } catch (ff) {}
          return null
        },
        $t(ff, tf) {
          try {
            return null == Ie || Ie.sessionStorage.setItem(ff, JSON.stringify(tf)), !0
          } catch (ff) {
            wE.Lt(ff)
          }
          return !1
        },
        Pt(ff) {
          try {
            null == Ie || Ie.sessionStorage.removeItem(ff)
          } catch (ff) {
            wE.Lt(ff)
          }
        }
      };
      Se.DEBUG = !1, Se.LIB_VERSION = "1.438.7", Se.LIB_NAME = "web";
      var UE = Se,
        JE = class {
          constructor(ff) {
            if (!ff.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ff.get_property.bind(ff), this.Nt = ff.persistence.set_property.bind(ff.persistence)
          }
          trackSize(ff, tf) {
            this.Nt(qL, {
              sessionId: ff,
              size: this.currentTrackedSize(ff) + tf
            })
          }
          currentTrackedSize(ff) {
            const tf = this.Ft(qL);
            return ze(If = tf) && Xe(If.sessionId) && we(If.size) && tf.sessionId === ff ? tf.size : 0;
            var If
          }
        };

      function rE(ff, tf) {
        return function(ff) {
          let tf = 0;
          for (let If = 0; ff.length > If; If++) tf = (tf << 5) - tf + ff.charCodeAt(If), tf |= 0;
          return Math.abs(tf)
        }(ff) % 100 < re(100 * tf, 0, 100, je)
      }
      const TE = (ff, tf) => {
          if (!(ff => {
              try {
                new RegExp(ff)
              } catch (ff) {
                return !1
              }
              return !0
            })(tf)) return !1;
          try {
            return new RegExp(tf).test(ff)
          } catch (ff) {
            return !1
          }
        },
        OE = ff => ff.toLowerCase(),
        kE = {
          exact: (ff, tf) => tf.some((tf => ff.some((ff => tf === ff)))),
          is_not: (ff, tf) => tf.every((tf => ff.every((ff => tf !== ff)))),
          regex: (ff, tf) => tf.some((tf => ff.some((ff => TE(tf, ff))))),
          not_regex: (ff, tf) => tf.every((tf => ff.every((ff => !TE(tf, ff))))),
          icontains: (ff, tf) => tf.map(OE).some((tf => ff.map(OE).some((ff => tf.includes(ff))))),
          not_icontains: (ff, tf) => tf.map(OE).every((tf => ff.map(OE).every((ff => !tf.includes(ff))))),
          gt: (ff, tf) => tf.some((tf => {
            const If = parseFloat(tf);
            return !isNaN(If) && ff.some((ff => If > parseFloat(ff)))
          })),
          lt: (ff, tf) => tf.some((tf => {
            const If = parseFloat(tf);
            return !isNaN(If) && ff.some((ff => If < parseFloat(ff)))
          }))
        },
        KE = new Set(["is_not", "not_icontains", "not_regex"]);

      function lE(ff, tf, If) {
        return !ff || 0 === ff.length || ff.every((ff => {
          const bf = "person" === ff.type ? If : tf,
            ef = null == bf ? void 0 : bf[ff.key],
            Lf = ff.operator || "exact";
          if (ue(ef) || oe(ef)) return KE.has(Lf);
          const nf = kE[Lf];
          return !!nf && !ue(ff.value) && !oe(ff.value) && nf(se(ff.value) ? ff.value.map(String) : [String(ff.value)], se(ef) ? ef.map(String) : [String(ef)])
        }))
      }
      const BE = Re("[SessionRecording]");

      function QE(ff, tf) {
        return tf ? ff : "!" + ff
      }

      function YE(ff, tf) {
        return ff === tf || ff !== "!" + tf && null
      }
      var AE = class {
          constructor(ff, tf, If, bf, ef, Lf, nf) {
            this._instance = ff, this.Y = tf, this.tt = If, this.et = bf, this.qt = ef, this.jt = Lf, this.Bt = nf, this.zt = null, this.Ht = An
          }
          onRemoteConfig(ff) {
            this.zt = we(ff.sampleRate) ? ff.sampleRate : null, "any" === ff.triggerMatchType ? (this.Ut = new Jn([this.tt, this.Y]), this.Ht = Yn) : (this.Ut = new rn([this.tt, this.Y]), this.Ht = An), this._instance.register_for_session({
              [fn]: ff.triggerMatchType
            }), this.Y.onConfig(ff), this.tt.onConfig(ff), this.et.onConfig(ff, ((ff, tf) => {
              this.qt("linked_flag_matched", {
                flag: ff,
                variant: tf
              }), this.Bt()
            }))
          }
          getStatus(ff) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ff.isSampled,
              rrwebError: ff.rrwebError,
              urlTriggerMatching: ff.urlTriggerMatching,
              eventTriggerMatching: ff.eventTriggerMatching,
              linkedFlagMatching: ff.linkedFlagMatching,
              sessionId: ff.sessionId
            })
          }
          getMinimumDuration(ff) {
            const tf = this._instance.get_property("$session_recording_remote_config"),
              If = null == tf ? void 0 : tf.minimumDurationMilliseconds;
            return we(If) ? If : null
          }
          checkUrlTriggers(ff, tf, If, bf) {
            this.Y.checkUrlTriggerConditions(tf, If, bf, ff)
          }
          setupEventTriggerListeners(ff, tf, If) {
            if (0 !== this.tt.K.length && Ce(this.Wt)) return this.Wt = ff((ff => {
              try {
                this.tt.checkEventTriggerConditions(ff.event, If, tf)
              } catch (ff) {
                BE.error("Could not activate event trigger", ff)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ff) {
            var tf;
            const If = this.zt;
            var bf, ef;
            if (!we(If)) return null === (bf = this._instance.persistence) || void 0 === bf || bf.unregister("$session_is_sampled"), void(null === (ef = this._instance.persistence) || void 0 === ef || ef.unregister("$replay_sample_rate"));
            const Lf = this._instance.get_property(ZL),
              nf = this._instance.get_property("$replay_sample_rate"),
              Ef = YE(Lf, ff),
              af = we(nf) && nf !== If,
              df = ue(nf) && Lf === ff,
              sf = af || df || !Ue(Ef),
              Df = sf ? rE(ff, If) : Ef;
            sf && (Df ? this.qt("sampled") : BE.warn(`Sample rate (${If}) has determined that this sessionId (${ff}) will not be sent to the server.`)), null === (tf = this._instance.persistence) || void 0 === tf || tf.register({
              $session_is_sampled: QE(ff, Df),
              $replay_sample_rate: oe(nf) && Lf === ff ? null : If
            })
          }
          ensureSamplingDecision(ff) {
            if (!we(this.zt)) return;
            const tf = this._instance.get_property(ZL);
            Ue(YE(tf, ff)) || this.makeSamplingDecisions(ff)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ff, tf, If, bf, ef;
            null === (ff = this._instance.persistence) || void 0 === ff || ff.unregister("$session_recording_event_trigger_activated_session"), null === (tf = this._instance.persistence) || void 0 === tf || tf.unregister("$session_recording_url_trigger_activated_session"), null === (If = this._instance.persistence) || void 0 === If || If.unregister("$session_is_sampled"), null === (bf = this._instance.persistence) || void 0 === bf || bf.unregister("$replay_sample_rate"), null === (ef = this._instance.persistence) || void 0 === ef || ef.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ff) {}
          hasPendingTriggers(ff) {
            var tf;
            return (null === (tf = this.Ut) || void 0 === tf ? void 0 : tf.triggerStatus(ff)) === zn
          }
          getPendingTriggerConditions(ff) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ff)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ff)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ff => {
              let {
                status: tf
              } = ff;
              return tf === zn
            })).map((ff => {
              let {
                label: tf
              } = ff;
              return tf
            }))
          }
          stop() {
            var ff;
            null === (ff = this.Wt) || void 0 === ff || ff.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        SE = class {
          constructor(ff, tf, If, bf, ef) {
            this._instance = ff, this.Y = tf, this.qt = If, this.Vt = bf, this.Bt = ef, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ff) {
            ff.triggerGroups && 0 !== ff.triggerGroups.length ? (this.Jt(ff.triggerGroups), this._instance.register_for_session({
              [fn]: "v2_trigger_groups",
              [tn]: ff.triggerGroups.length
            }), this.Y.onConfig(ff)) : BE.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ff) {
            return function(ff) {
              if (ff.rrwebError) return sn;
              if (!ff.receivedFlags) return dn;
              if (!ff.isRecordingEnabled) return nn;
              if (ff.urlTriggerMatching.urlBlocked) return cn;
              const tf = ff.triggerGroupMatchers,
                If = ff.triggerGroupSamplingResults;
              if (0 === tf.length) return nn;
              let bf = !1,
                ef = !1;
              for (const Lf of tf) {
                const tf = Lf.triggerStatus(ff.sessionId);
                if ("trigger_activated" === tf) {
                  const ff = Lf.group.id,
                    tf = If.get(ff);
                  ue(tf) ? je.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ff
                  }) : !0 === tf && (ef = !0)
                } else "trigger_pending" === tf && (bf = !0)
              }
              return ef ? En : bf ? dn : nn
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ff.isSampled,
              rrwebError: ff.rrwebError,
              urlTriggerMatching: ff.urlTriggerMatching,
              eventTriggerMatching: ff.eventTriggerMatching,
              linkedFlagMatching: ff.linkedFlagMatching,
              sessionId: ff.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(ff.sessionId)
            })
          }
          getMinimumDuration(ff) {
            let tf = null;
            for (const If of this.Gt)
              if ("trigger_activated" === If.triggerStatus(ff)) {
                const ff = If.group.minDurationMs;
                we(ff) && (oe(tf) || tf > ff) && (tf = ff)
              } return tf
          }
          checkUrlTriggers(ff, tf, If, bf) {
            this.Y.checkUrlBlocklist(tf, If);
            for (const ef of this.Gt) ef.checkUrlTriggerConditions(tf, If, (tf => {
              this.Kt(ef, void 0) && (ef.activateTrigger(tf, ff), this.updateActiveTriggers(ff), this.Bt(tf))
            }), ff)
          }
          setupEventTriggerListeners(ff, tf, If) {
            return this.Wt = ff((ff => {
              var If;
              if (this.Zt) return BE.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (If = this.Wt) || void 0 === If || If.call(this), void(this.Wt = void 0);
              try {
                for (const If of this.Gt) If.checkEventTriggerConditions(ff.event, (bf => {
                  if (!this.Kt(If, ff.properties)) return;
                  const ef = (If.group.conditions.events || []).filter((tf => tf.name === ff.event)),
                    Lf = this._instance.get_property(ie);
                  ef.some((tf => !tf.properties || 0 === tf.properties.length || lE(tf.properties, ff.properties, Lf))) && (If.activateTrigger(bf, tf), this.updateActiveTriggers(tf), this.Bt(bf))
                }), tf)
              } catch (ff) {
                BE.error("Could not activate event trigger for trigger groups", ff)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ff) {
            for (const If of this.Gt) {
              var tf;
              const bf = If.group,
                ef = bf.id,
                Lf = bf.sampleRate,
                nf = "$posthog_sr_group_sampling_" + ef,
                Ef = this._instance.get_property(nf);
              let af = null,
                df = !1,
                sf = !1,
                Df = !1;
              if (ze(Ef)) {
                const tf = Ef.sessionId,
                  If = Ef.sampleRate,
                  bf = Ef.sampled;
                df = "string" == typeof tf && tf !== ff, sf = we(If) && If !== Lf, af = tf === ff && we(If) && If === Lf && Ue(bf) ? bf : null
              } else af = Ef === ff || null, df = "string" == typeof Ef && Ef !== ff, Df = Ef === ff;
              const zf = df || sf || Df || !Ue(af),
                uf = zf ? rE(ff + ef, Lf) : af;
              zf && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: ef,
                group_name: bf.name,
                sampleRate: Lf,
                isSampled: uf
              }), this.Qt.set(ef, uf), null === (tf = this._instance.persistence) || void 0 === tf || tf.register({
                [nf]: {
                  sessionId: ff,
                  sampleRate: Lf,
                  sampled: uf
                }
              })
            }
            this.updateActiveTriggers(ff)
          }
          ensureSamplingDecision(ff) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var ff, tf, If;
            null === (ff = this._instance.persistence) || void 0 === ff || ff.unregister("$session_is_sampled"), null === (tf = this._instance.persistence) || void 0 === tf || tf.unregister("$replay_sample_rate"), null === (If = this._instance.persistence) || void 0 === If || If.unregister("$session_past_minimum_duration");
            for (const nf of this.Gt) {
              var bf, ef, Lf;
              const ff = nf.group.id;
              null === (bf = this._instance.persistence) || void 0 === bf || bf.unregister("$posthog_sr_group_event_trigger_" + ff), null === (ef = this._instance.persistence) || void 0 === ef || ef.unregister("$posthog_sr_group_url_trigger_" + ff), null === (Lf = this._instance.persistence) || void 0 === Lf || Lf.unregister("$posthog_sr_group_sampling_" + ff)
            }
          }
          updateActiveTriggers(ff) {
            const tf = [];
            for (const If of this.Gt) {
              const bf = If.group,
                ef = bf.id,
                Lf = "trigger_activated" === If.triggerStatus(ff),
                nf = !0 === this.Qt.get(ef);
              Lf && tf.push({
                id: ef,
                name: bf.name,
                matched: !0,
                sampled: nf
              })
            }
            this._instance.register_for_session({
              [FL]: tf
            })
          }
          hasPendingTriggers(ff) {
            for (const tf of this.Gt)
              if ("trigger_pending" === tf.triggerStatus(ff)) return !0;
            return !1
          }
          getPendingTriggerConditions(ff) {
            return this.Gt.flatMap((tf => "trigger_pending" !== tf.triggerStatusNoSideEffects(ff) ? [] : tf.getPendingTriggerConditions(ff).map((ff => `trigger group "${tf.group.name}": ${ff}`))))
          }
          stop() {
            var ff;
            null === (ff = this.Wt) || void 0 === ff || ff.call(this), this.Wt = void 0, this.Gt.forEach((ff => ff.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ff, tf) {
            const If = ff.group.conditions.properties;
            return !If || 0 === If.length || lE(If, tf, this._instance.get_property(ie))
          }
          Jt(ff) {
            this.Gt.forEach((ff => ff.stop())), this.Gt = [], this.Qt.clear();
            for (const tf of ff) {
              const ff = new Qn(this._instance, tf, ((ff, If) => {
                this.qt("linked_flag_matched", {
                  flag: ff,
                  variant: If,
                  group_id: tf.id,
                  group_name: tf.name
                }), this.Bt()
              }));
              this.Gt.push(ff)
            }
          }
        };
      const VE = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        jE = 1e5,
        RE = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        PE = [],
        yE = () => !1,
        mE = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        hE = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        vE = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        NE = "Accommodation AdministrativeArea Country Place State".split(" "),
        GE = {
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
            potentialAction: hE,
            publisher: vE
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
            item: PE
          },
          Offer: {
            seller: vE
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
            manufacturer: vE,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: vE,
            areaServed: NE,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: PE
          }
        },
        ZE = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), GE.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), GE.Event],
          [vE, GE.Organization],
          [NE, GE.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), GE.Product]
        ];

      function xE(ff, tf) {
        return de.call(ff, tf) ? ff[tf] : void 0
      }

      function iE(ff) {
        const tf = typeof ff;
        return oe(ff) || "string" === tf || "number" === tf || "boolean" === tf
      }

      function ME(ff, tf) {
        return tf && function(ff) {
          return Xe(ff) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ff.trim())
        }(ff) ? tf(ff.trim()) || void 0 : ff
      }

      function WE(ff, tf) {
        return se(ff) && ff.every(iE) ? ff.map((ff => ME(ff, tf))).filter((ff => !ue(ff))) : iE(ff) ? ME(ff, tf) : void 0
      }

      function qE(ff, tf) {
        if ("string" != typeof ff) return;
        const If = ff.trim(),
          bf = If.indexOf("#"),
          ef = 0 > bf ? If : If.slice(bf + 1);
        if (ef && !(0 > bf && (/^[a-z][a-z\d+.-]*:/i.test(If) || If.includes("/") || If.includes("?")))) try {
          return tf(ef) ? ef : void 0
        } catch (ff) {
          return
        }
      }

      function gE(ff) {
        if (de.call(GE, ff)) return GE[ff];
        for (const [tf, If] of ZE)
          if (tf.includes(ff)) return If
      }

      function pE(ff, tf, If) {
        Object.defineProperty(ff, tf, {
          configurable: !0,
          enumerable: !0,
          value: If,
          writable: !0
        })
      }

      function FE(ff, tf, If, bf) {
        if (se(ff)) {
          const ef = ff.map((ff => FE(ff, tf, If, bf))).filter((ff => !ue(ff)));
          return ef.length ? ef : void 0
        }
        return HE(ff, tf, If, bf) || void 0
      }

      function HE(ff, tf, If, bf) {
        if (!ze(ff) || ! function(ff) {
            return ff.remainingNodes ? (ff.remainingNodes--, !0) : (ff.exceeded = !0, !1)
          }(If)) return null;
        const ef = xE(ff, "@type"),
          Lf = function(ff) {
            const tf = new Set,
              If = "string" == typeof ff ? [ff] : se(ff) ? ff : [],
              bf = [];
            for (const ef of If) {
              if ("string" != typeof ef) continue;
              const ff = ef.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ff.length && RE.test(ff) && !tf.has(ff) && (tf.add(ff), bf.push(ff), 20 === bf.length)) break
            }
            return bf
          }(ef),
          nf = Lf.filter((ff => !!gE(ff) && (!bf || !bf.length || bf.includes(ff)))),
          Ef = {};
        for (const df of mE) {
          const bf = "@type" === df ? Lf.length ? "string" == typeof ef ? Lf[0] : Lf : void 0 : "@id" === df ? qE(xE(ff, df), tf) : WE(xE(ff, df), If.maskUrl);
          ue(bf) || pE(Ef, df, bf)
        }
        for (const df of nf) {
          const bf = gE(df);
          for (const ef of Object.keys(bf)) {
            const Lf = xE(ff, ef),
              nf = bf[ef];
            if (!0 === nf) {
              const ff = WE(Lf, If.maskUrl);
              ue(ff) || pE(Ef, ef, ff)
            } else {
              const ff = FE(Lf, tf, If, nf);
              ue(ff) || pE(Ef, ef, ff)
            }
          }
        }
        const af = FE(xE(ff, "@graph"), tf, If);
        return ue(af) || pE(Ef, "@graph", af), Object.keys(Ef).length ? Ef : null
      }

      function fa(ff, tf, If) {
        if (!ze(ff)) return null;
        const ef = xE(ff, "@context");
        if ("string" != typeof ef || !/^https?:\/\/schema\.org\/?$/.test(ef)) return null;
        const Lf = HE(ff, tf, If);
        return Lf ? bf({
          "@context": "https://schema.org"
        }, Lf) : null
      }

      function ta(ff) {
        var tf;
        return "SCRIPT" === ff.nodeName && "application/ld+json" === (null === (tf = ff.getAttribute("type")) || void 0 === tf ? void 0 : tf.trim().toLowerCase())
      }

      function Ia(ff, tf, If) {
        if ("string" == typeof tf ? ff.classList.contains(tf) : tf && Array.from(ff.classList).some((ff => (tf.lastIndex = 0, tf.test(ff))))) return !0;
        try {
          return !!If && ff.matches(If)
        } catch (ff) {
          return !1
        }
      }

      function ba(ff, tf, If) {
        for (let bf = ff; bf;) {
          if (Ia(bf, tf, If)) return !0;
          const ff = bf.parentNode;
          bf = bf.parentElement || (ff && ff.nodeType === ff.DOCUMENT_FRAGMENT_NODE ? ff.host : null)
        }
        return !1
      }

      function ea(ff) {
        return ta(ff) ? [ff] : ff.nodeType !== ff.ELEMENT_NODE ? [] : Array.from(ff.querySelectorAll("script")).filter(ta)
      }

      function La(ff) {
        return ze(ff) ? ff.network_timing : ff
      }
      const na = Re("[SessionRecording]"),
        Ea = [1, 2, 3, 4, 5, 6, 7, 12],
        aa = ff => ({
          rrwebMethod: ff,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function da() {
        var ff;
        return null == Ee || null === (ff = Ee.__PosthogExtensions__) || void 0 === ff ? void 0 : ff.rrweb
      }

      function ca() {
        var ff;
        return null === (ff = da()) || void 0 === ff ? void 0 : ff.record
      }

      function sa(ff) {
        try {
          return JSON.stringify(ff)
        } catch (tf) {
          if (tf instanceof RangeError) throw tf;
          return JSON.stringify(ff, Sn())
        }
      }

      function Da(ff) {
        return XE(function(ff, tf) {
          void 0 === tf && (tf = {});
          var If = function() {
              var ff = 4294967295;
              return {
                p(tf) {
                  for (var If = ff, bf = 0; tf.length > bf; ++bf) If = zE[255 & If ^ tf[bf]] ^ If >>> 8;
                  ff = If
                },
                d: () => 4294967295 ^ ff
              }
            }(),
            bf = ff.length;
          If.p(ff);
          var ef, Lf, nf, Ef, af = (Ef = 10 + ((ef = tf).filename && ef.filename.length + 1 || 0), function(ff, tf, If, bf, ef, Lf) {
              var nf = ff.length,
                Ef = new Pn(bf + nf + 5 * (1 + Math.floor(nf / 7e3)) + 8),
                af = Ef.subarray(bf, Ef.length - 8),
                df = 0;
              if (!tf || 8 > nf)
                for (var sf = 0; nf >= sf; sf += 65535) {
                  var Df = sf + 65535;
                  nf > Df ? df = cE(af, df, ff.subarray(sf, Df)) : (af[sf] = Lf, df = cE(af, df, ff.subarray(sf, nf)))
                } else {
                  for (var zf = DE[tf - 1], uf = zf >>> 13, Xf = 8191 & zf, of = (1 << If) - 1, Cf = new yn(32768), wf = new yn(of + 1), Uf = Math.ceil(If / 3), Jf = 2 * Uf, rf = function(tf) {
                      return (ff[tf] ^ ff[tf + 1] << Uf ^ ff[tf + 2] << Jf) & of
                    }, Tf = new mn(25e3), Of = new yn(288), kf = new yn(32), Kf = 0, lf = 0, Bf = (sf = 0, 0), Qf = 0, Yf = 0; nf > sf; ++sf) {
                    var Af = rf(sf),
                      Sf = 32767 & sf,
                      Vf = wf[Af];
                    if (Cf[Sf] = Vf, wf[Af] = Sf, sf >= Qf) {
                      var jf = nf - sf;
                      if ((Kf > 7e3 || Bf > 24576) && jf > 423) {
                        df = sE(ff, af, 0, Tf, Of, kf, lf, Bf, Yf, sf - Yf, df), Bf = Kf = lf = 0, Yf = sf;
                        for (var Rf = 0; 286 > Rf; ++Rf) Of[Rf] = 0;
                        for (Rf = 0; 30 > Rf; ++Rf) kf[Rf] = 0
                      }
                      var Pf = 2,
                        yf = 0,
                        mf = Xf,
                        hf = Sf - Vf & 32767;
                      if (jf > 2 && Af == rf(sf - hf))
                        for (var vf = Math.min(uf, jf) - 1, Nf = Math.min(32767, sf), Gf = Math.min(258, jf); Nf >= hf && --mf && Sf != Vf;) {
                          if (ff[sf + Pf] == ff[sf + Pf - hf]) {
                            for (var Zf = 0; Gf > Zf && ff[sf + Zf] == ff[sf + Zf - hf]; ++Zf);
                            if (Zf > Pf) {
                              if (Pf = Zf, yf = hf, Zf > vf) break;
                              var xf = Math.min(hf, Zf - 2),
                                Mf = 0;
                              for (Rf = 0; xf > Rf; ++Rf) {
                                var Wf = sf - hf + Rf + 32768 & 32767,
                                  qf = Wf - Cf[Wf] + 32768 & 32767;
                                qf > Mf && (Mf = qf, Vf = Wf)
                              }
                            }
                          }
                          hf += (Sf = Vf) - (Vf = Cf[Sf]) + 32768 & 32767
                        }
                      if (yf) {
                        Tf[Bf++] = 268435456 | xn[Pf] << 18 | Mn[yf];
                        var gf = 31 & xn[Pf],
                          pf = 31 & Mn[yf];
                        lf += hn[gf] + vn[pf], ++Of[257 + gf], ++kf[pf], Qf = sf + Pf, ++Kf
                      } else Tf[Bf++] = ff[sf], ++Of[ff[sf]]
                    }
                  }
                  df = sE(ff, af, Lf, Tf, Of, kf, lf, Bf, Yf, sf - Yf, df)
                }
              return bE(Ef, 0, bf + IE(df) + 8)
            }(Lf = ff, null == (nf = tf).level ? 6 : nf.level, null == nf.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Lf.length)))) : 12 + nf.mem, Ef, 0, !0)),
            df = af.length;
          return function(ff, tf) {
            var If = tf.filename;
            if (ff[0] = 31, ff[1] = 139, ff[2] = 8, ff[8] = 2 > tf.level ? 4 : 9 == tf.level ? 2 : 0, ff[9] = 3, 0 != tf.mtime && uE(ff, 4, Math.floor(new Date(tf.mtime || Date.now()) / 1e3)), If) {
              ff[3] = 8;
              for (var bf = 0; If.length >= bf; ++bf) ff[bf + 10] = If.charCodeAt(bf)
            }
          }(af, tf), uE(af, df - 8, If.d()), uE(af, df - 4, bf), af
        }(function(ff) {
          var tf = ff.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ff);
          for (var If = new Pn(ff.length + (ff.length >>> 1)), bf = 0, ef = function(ff) {
              If[bf++] = ff
            }, Lf = 0; tf > Lf; ++Lf) {
            if (bf + 5 > If.length) {
              var nf = new Pn(bf + 8 + (tf - Lf << 1));
              nf.set(If), If = nf
            }
            var Ef = ff.charCodeAt(Lf);
            128 > Ef ? ef(Ef) : 2048 > Ef ? (ef(192 | Ef >>> 6), ef(128 | 63 & Ef)) : Ef > 55295 && 57344 > Ef ? (ef(240 | (Ef = 65536 + (1047552 & Ef) | 1023 & ff.charCodeAt(++Lf)) >>> 18), ef(128 | Ef >>> 12 & 63), ef(128 | Ef >>> 6 & 63), ef(128 | 63 & Ef)) : (ef(224 | Ef >>> 12), ef(128 | Ef >>> 6 & 63), ef(128 | 63 & Ef))
          }
          return bE(If, 0, bf)
        }(sa(ff))), !0)
      }

      function za(ff) {
        return ua.apply(this, arguments)
      }

      function ua() {
        return ua = Lf((function*(ff) {
          const tf = yield function(ff) {
            return Ye.apply(this, arguments)
          }(sa(ff), UE.DEBUG, {
            rethrow: !0
          });
          return XE(new Uint8Array(yield tf.arrayBuffer()), !0)
        })), ua.apply(this, arguments)
      }
      let Xa, oa;
      const Ca = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let wa = !1;

      function Ua(ff) {
        var tf;
        return se(ff) && 0 === ff.length ? (Xa = null !== (tf = Xa) && void 0 !== tf ? tf : Da([]), Xa) : Da(ff)
      }

      function Ja(ff) {
        return ra.apply(this, arguments)
      }

      function ra() {
        return (ra = Lf((function*(ff) {
          var tf;
          return se(ff) && 0 === ff.length ? Xa || (oa = null !== (tf = oa) && void 0 !== tf ? tf : za([]).then((ff => (Xa = ff, ff))).catch((ff => {
            throw Xa = void 0, oa = void 0, ff
          })), oa) : za(ff)
        }))).apply(this, arguments)
      }

      function Ta(ff) {
        return Ca && !wa && function(ff) {
          return 2 === ff.type || 3 === ff.type && (0 === ff.data.source || 8 === ff.data.source)
        }(ff)
      }

      function Oa(ff) {
        return {
          event: ff,
          size: jn(ff)
        }
      }

      function ka(ff, tf) {
        return bf(bf({}, ff), {}, {
          data: tf,
          cv: "2024-10"
        })
      }

      function Ka(ff, tf) {
        return bf(bf({}, ff), {}, {
          cv: "2024-10",
          data: bf(bf({}, ff.data), tf)
        })
      }

      function la(ff) {
        try {
          if (2 === ff.type) return Oa(ka(ff, Da(ff.data)));
          if (3 === ff.type && 0 === ff.data.source) return Oa(Ka(ff, {
            texts: Ua(ff.data.texts),
            attributes: Ua(ff.data.attributes),
            removes: Ua(ff.data.removes),
            adds: Ua(ff.data.adds)
          }));
          if (3 === ff.type && 8 === ff.data.source) return Oa(Ka(ff, {
            adds: ff.data.adds ? Da(ff.data.adds) : void 0,
            removes: ff.data.removes ? Da(ff.data.removes) : void 0
          }))
        } catch (ff) {
          na.warn("could not compress event - will use uncompressed event", ff)
        }
        return {
          event: ff,
          size: Vn(ff)
        }
      }

      function Ba() {
        return (Ba = Lf((function*(ff) {
          try {
            if (2 === ff.type) return Oa(ka(ff, yield za(ff.data)));
            if (3 === ff.type && 0 === ff.data.source) {
              const [tf, If, bf, ef] = yield Promise.all([Ja(ff.data.texts), Ja(ff.data.attributes), Ja(ff.data.removes), Ja(ff.data.adds)]);
              return Oa(Ka(ff, {
                texts: tf,
                attributes: If,
                removes: bf,
                adds: ef
              }))
            }
            if (3 === ff.type && 8 === ff.data.source) {
              const [tf, If] = yield Promise.all([ff.data.adds ? za(ff.data.adds) : void 0, ff.data.removes ? za(ff.data.removes) : void 0]);
              return Oa(Ka(ff, {
                adds: tf,
                removes: If
              }))
            }
          } catch (tf) {
            return (ff => {
              if (!ff || "object" != typeof ff) return !1;
              const tf = "name" in ff ? String(ff.name) : "";
              return (ff => !(!ff || "object" != typeof ff) && "NotReadableError" === ("name" in ff ? String(ff.name) : ""))(ff) || tf === ke
            })(tf) && (wa = !0), na.warn("could not compress event asynchronously - trying synchronous compression", tf), la(ff)
          }
          return {
            event: ff,
            size: Vn(ff)
          }
        }))).apply(this, arguments)
      }

      function Qa(ff, tf) {
        return 5 === ff.type && ff.data.tag === tf
      }

      function Ya(ff) {
        return Qa(ff, "sessionIdle")
      }

      function Aa(ff) {
        return Qa(ff, "$session_ending")
      }

      function Sa(ff) {
        return Qa(ff, "$session_starting")
      }
      var Va = class {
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
          return YE(this._instance.get_property(ZL), this.sessionId)
        }
        get zt() {
          var ff;
          const tf = null === (ff = this.ne) || void 0 === ff ? void 0 : ff.sampleRate;
          return we(tf) ? tf : null
        }
        get ie() {
          var ff, tf;
          return null !== (ff = null === (tf = this.re) || void 0 === tf ? void 0 : tf.getMinimumDuration(this.sessionId)) && void 0 !== ff ? ff : null
        }
        constructor(ff, tf) {
          this._instance = ff, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ff, tf, If) => {
            var bf, ef, Lf, nf;
            if (!If) return;
            if (ff === this.Xt && tf === this.je) return;
            const Ef = !If.noSessionId && (If.activityTimeout || If.sessionPastMaximumLength),
              af = this.Xt,
              df = this.je;
            var sf;
            if (Ef && this.Vt("$session_ending", {
                currentSessionId: af,
                currentWindowId: df,
                nextSessionId: ff,
                nextWindowId: tf,
                changeReason: If,
                lastActivityTimestamp: this.le,
                flushed_size: null === (sf = this.Be) || void 0 === sf ? void 0 : sf.currentTrackedSize(af)
              }), null === (bf = this._instance.persistence) || void 0 === bf || bf.unregister("$debug_first_full_snapshot_timestamp"), null === (ef = da()) || void 0 === ef || null === (Lf = ef.resetMaxDepthState) || void 0 === Lf || Lf.call(ef), this.Vt("$session_id_change", {
                sessionId: ff,
                windowId: tf,
                changeReason: If
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ff && this.je === tf)) {
              const tf = this.Xt !== ff && !1 !== this.de;
              this.de = "unknown", this.He(tf)
            }
            Ef && this.Vt("$session_starting", {
              previousSessionId: af,
              previousWindowId: df,
              nextSessionId: ff,
              nextWindowId: tf,
              changeReason: If,
              lastActivityTimestamp: this.le
            }), null === (nf = this.re) || void 0 === nf || nf.makeSamplingDecisions(ff)
          }, this.Ue = !1, this.We = () => {
            var ff;
            return (null === (ff = this._instance.persistence) || void 0 === ff ? void 0 : ff.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ff, tf;
            if (0 === this.Rt.data.length) return null;
            const If = null === (ff = this.Rt.data[0]) || void 0 === ff ? void 0 : ff.timestamp,
              bf = null === (tf = this.Rt.data[this.Rt.data.length - 1]) || void 0 === tf ? void 0 : tf.timestamp;
            return we(If) && we(bf) ? bf - If : null
          }, this.Ge = () => {
            var ff, tf;
            const If = this.ie;
            if (!we(If)) return !1;
            if (null === (ff = null === (tf = this._instance.config.session_recording) || void 0 === tf ? void 0 : tf.strictMinimumDuration) || void 0 === ff || !ff) {
              const ff = this.Qe;
              return we(ff) && ff >= 0 && If > ff
            }
            if (this.We()) return !1;
            const bf = this.Ve();
            return !!oe(bf) || If > bf || (null === (ef = this._instance.persistence) || void 0 === ef || ef.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var ef
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == ee ? void 0 : ee.visibilityState) && ("visible" === ee.visibilityState && (this.Je = !0), this.Vt("window " + ee.visibilityState, {}))
          }, this.Je = null == tf || tf;
          const {
            sessionId: If,
            windowId: bf,
            sessionStartTimestamp: ef
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = If, this.je = bf, this._sessionStartTimestamp = ef, this.et = new Kn(this._instance), this.Y = new kn(this._instance), this.tt = new Bn(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || na.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new JE(this._instance)
        }
        setDocumentWasEverVisible(ff) {
          ff && (this.Je = !0)
        }
        get ln() {
          var ff, tf, If, bf, ef, Lf, nf, Ef, af;
          const df = null === (ff = this.ne) || void 0 === ff ? void 0 : ff.masking,
            sf = {
              maskAllInputs: null === (tf = this._instance.config.session_recording) || void 0 === tf ? void 0 : tf.maskAllInputs,
              maskTextSelector: null === (If = this._instance.config.session_recording) || void 0 === If ? void 0 : If.maskTextSelector,
              blockSelector: null === (bf = this._instance.config.session_recording) || void 0 === bf ? void 0 : bf.blockSelector,
              maskAllElementAttributes: null === (ef = this._instance.config.session_recording) || void 0 === ef ? void 0 : ef.maskAllElementAttributes
            },
            Df = null !== (Lf = null == sf ? void 0 : sf.maskAllInputs) && void 0 !== Lf ? Lf : null == df ? void 0 : df.maskAllInputs,
            zf = null !== (nf = null == sf ? void 0 : sf.maskTextSelector) && void 0 !== nf ? nf : null == df ? void 0 : df.maskTextSelector,
            uf = null !== (Ef = null == sf ? void 0 : sf.blockSelector) && void 0 !== Ef ? Ef : null == df ? void 0 : df.blockSelector,
            Xf = null !== (af = null == sf ? void 0 : sf.maskAllElementAttributes) && void 0 !== af ? af : null == df ? void 0 : df.maskAllElementAttributes;
          return ue(Df) && ue(zf) && ue(uf) && ue(Xf) ? void 0 : {
            maskAllInputs: null == Df || Df,
            maskTextSelector: zf,
            blockSelector: uf,
            maskAllElementAttributes: Xf
          }
        }
        un() {
          var ff;
          if (this.xe) return;
          const tf = null === (ff = this.ne) || void 0 === ff ? void 0 : ff.masking;
          if (Ce(tf)) return;
          const If = this._instance.config.session_recording,
            bf = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ff => {
              const bf = null == If ? void 0 : If[ff],
                ef = tf[ff];
              return !ue(bf) && bf !== ef
            }));
          0 !== bf.length && (this.xe = !0, na.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + bf.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == If ? void 0 : If.maskAllInputs,
              maskTextSelector: null == If ? void 0 : If.maskTextSelector,
              blockSelector: null == If ? void 0 : If.blockSelector,
              maskAllElementAttributes: null == If ? void 0 : If.maskAllElementAttributes
            },
            project: tf
          }))
        }
        get cn() {
          var ff;
          return re(null === (ff = this._instance.config.session_recording.canvasCapture) || void 0 === ff ? void 0 : ff.resolutionScale, .1, 1, Re("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ff, tf, If, bf, ef, Lf, nf;
          const Ef = this._instance.config.session_recording.captureCanvas,
            af = null === (ff = this.ne) || void 0 === ff ? void 0 : ff.canvasRecording,
            df = null !== (tf = null !== (If = null == Ef ? void 0 : Ef.recordCanvas) && void 0 !== If ? If : null == af ? void 0 : af.enabled) && void 0 !== tf && tf,
            sf = null !== (bf = null !== (ef = null == Ef ? void 0 : Ef.canvasFps) && void 0 !== ef ? ef : null == af ? void 0 : af.fps) && void 0 !== bf ? bf : 4;
          let Df = null !== (Lf = null !== (nf = null == Ef ? void 0 : Ef.canvasQuality) && void 0 !== nf ? nf : null == af ? void 0 : af.quality) && void 0 !== Lf ? Lf : .4;
          if ("string" == typeof Df) {
            const ff = parseFloat(Df);
            Df = isNaN(ff) ? .4 : ff
          }
          return {
            enabled: df,
            fps: re(sf, 0, 12, Re("canvas recording fps"), 4),
            quality: re(Df, 0, 1, Re("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ff;
          const tf = !!(null === (ff = this.ne) || void 0 === ff ? void 0 : ff.consoleLogRecordingEnabled),
            If = this._instance.config.enable_recording_console_log;
          return null != If ? If : tf
        }
        get Ss() {
          var ff, tf, If;
          const bf = null === (ff = this.ne) || void 0 === ff ? void 0 : ff.networkPayloadCapture,
            ef = {
              recordHeaders: null === (tf = this._instance.config.session_recording) || void 0 === tf ? void 0 : tf.recordHeaders,
              recordBody: null === (If = this._instance.config.session_recording) || void 0 === If ? void 0 : If.recordBody
            },
            Lf = (null == ef ? void 0 : ef.recordHeaders) || (null == bf ? void 0 : bf.recordHeaders),
            nf = (null == ef ? void 0 : ef.recordBody) || (null == bf ? void 0 : bf.recordBody),
            Ef = La(this._instance.config.capture_performance),
            af = La(null == bf ? void 0 : bf.capturePerformance),
            df = !!(Ue(Ef) ? Ef : af);
          return Lf || nf || df ? {
            recordHeaders: Lf,
            recordBody: nf,
            recordPerformance: df
          } : void 0
        }
        vn() {
          var ff, tf;
          const If = [],
            ef = null === (ff = Ee.__PosthogExtensions__) || void 0 === ff || null === (ff = ff.rrwebPlugins) || void 0 === ff ? void 0 : ff.getRecordConsolePlugin;
          ef && this.hn && If.push(ef());
          const Lf = null === (tf = Ee.__PosthogExtensions__) || void 0 === tf || null === (tf = tf.rrwebPlugins) || void 0 === tf ? void 0 : tf.getRecordNetworkPlugin;
          if (this.Ss && De(Lf))
            if (!me.includes(Le.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ff = De(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              If.push(Lf(bf(bf({}, ((ff, tf, If) => {
                const ef = {
                    payloadSizeLimitBytes: IL.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...IL.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...tf.payloadHostDenyList || [], ...IL.payloadHostDenyList]
                  },
                  Lf = !1 !== ff.session_recording.recordHeaders && tf.recordHeaders,
                  nf = !1 !== ff.session_recording.recordBody && tf.recordBody,
                  Ef = !1 !== ff.capture_performance && tf.recordPerformance,
                  af = (ff => {
                    const tf = tL(ff);
                    return ff => ((null == ff ? void 0 : ff.requestBody) && (ff.requestBody = aL(ff.requestBody, ff.requestHeaders, tf, "Request")), (null == ff ? void 0 : ff.responseBody) && (ff.responseBody = aL(ff.responseBody, ff.responseHeaders, tf, "Response")), ff)
                  })(ef),
                  df = tf => {
                    return af(((ff, tf, If) => {
                      var bf;
                      if (null == If ? void 0 : If(ff.name)) return;
                      const ef = he(ff.name);
                      let Lf = 0 === tf.indexOf("http") ? null === (bf = he(tf)) || void 0 === bf ? void 0 : bf.pathname : tf;
                      "/" === Lf && (Lf = "");
                      const nf = null == ef ? void 0 : ef.pathname.replace(Lf || "", "");
                      return ef && nf && EL.some((ff => 0 === nf.indexOf(ff))) ? void 0 : ff
                    })((nL((bf = tf).requestHeaders), nL(bf.responseHeaders), bf), ff.api_host, If));
                    var bf
                  },
                  sf = De(ff.session_recording.maskNetworkRequestFn);
                return sf && De(ff.session_recording.maskCapturedNetworkRequestFn) ? je.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : sf && (ff.session_recording.maskCapturedNetworkRequestFn = tf => {
                  const If = ff.session_recording.maskNetworkRequestFn({
                    url: tf.name
                  });
                  return !If && tf.isInitial ? If : bf(bf({}, tf), {}, {
                    name: null == If ? void 0 : If.url
                  })
                }), ef.maskRequestFn = De(ff.session_recording.maskCapturedNetworkRequestFn) ? tf => {
                  var If, bf;
                  const ef = df(tf);
                  if (!ef) return;
                  const Lf = ef.isInitial ? {
                      name: "",
                      entryType: ef.entryType,
                      startTime: ef.startTime,
                      duration: ef.duration,
                      endTime: ef.endTime,
                      timeOrigin: ef.timeOrigin,
                      timestamp: ef.timestamp,
                      isInitial: !0
                    } : void 0,
                    nf = null === (If = (bf = ff.session_recording).maskCapturedNetworkRequestFn) || void 0 === If ? void 0 : If.call(bf, ef);
                  return Ce(nf) && Lf ? (cL.add(Lf), Lf) : null != nf ? nf : void 0
                } : ff => function(ff) {
                  if (!ue(ff)) return ff.requestBody = dL(ff.requestBody, "Request"), ff.responseBody = dL(ff.responseBody, "Response"), ff
                }(df(ff)), bf(bf(bf({}, IL), ef), {}, {
                  recordHeaders: Lf,
                  recordBody: nf,
                  recordPerformance: Ef,
                  recordInitialRequests: Ef,
                  streamNetworkBody: !0 === ff.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Ss, ff)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else na.info("NetworkCapture not started because we are on localhost.");
          return If
        }
        pn(ff) {
          return this._instance.config.disable_capture_url_hashes ? Oe(ff) : ff
        }
        mn(ff) {
          const tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Oe(ff) : this.pn(ff),
            If = this._instance.config.mask_personal_data_properties ? [...VE, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ff, tf) {
            if (!ff || !tf || !tf.length) return ff;
            const If = ff.split("#"),
              bf = If[1],
              ef = (If[0] || "").split("?"),
              Lf = ef[1],
              nf = ef[0],
              Ef = (Lf || "").split("&"),
              af = [];
            for (let sf = 0; Ef.length > sf; sf++) {
              const ff = Ef[sf].split("=");
              se(ff) && (tf.includes(ff[0]) ? af.push(ff[0] + "=<masked>") : af.push(Ef[sf]))
            }
            let df = nf;
            return null != Lf && (df += "?" + af.join("&")), null != bf && (df += "#" + bf), df
          }(tf, If))
        }
        gn(ff) {
          const tf = this._instance.config.session_recording;
          if (tf.maskCapturedNetworkRequestFn) {
            var If;
            const bf = tf.maskCapturedNetworkRequestFn({
              name: ff
            });
            return null !== (If = null == bf ? void 0 : bf.name) && void 0 !== If ? If : null == bf ? void 0 : bf.url
          }
          if (tf.maskNetworkRequestFn) {
            const If = tf.maskNetworkRequestFn({
              url: ff
            });
            return null == If ? void 0 : If.url
          }
          return ff
        }
        yn(ff) {
          try {
            return ff.rrwebMethod(), !0
          } catch (tf) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ff.enqueuedAt || Date.now(),
              attempt: ff.attempt + 1,
              rrwebMethod: ff.rrwebMethod
            }) : na.warn("could not emit queued rrweb event.", tf, ff), !1
          }
        }
        Vt(ff, tf) {
          return this.yn(aa((() => ca().addCustomEvent(ff, tf))))
        }
        bn() {
          var ff;
          return this.ae && !0 === (null === (ff = this._instance.config.session_recording) || void 0 === ff ? void 0 : ff.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ff) {
          if (!this.bn()) return !1;
          try {
            const tf = ca();
            return !!tf && (tf.addCustomEvent("$json_ld", ff), this.bn())
          } catch (ff) {
            return !1
          }
        }
        kn() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var tf;
            return null === (tf = this._n) || void 0 === tf ? void 0 : tf.scan(ff)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Ie) return;
            const ff = new URL(Ie.location.href),
              tf = this.mn(ff.origin + ff.pathname + ff.search);
            this.xn !== tf && (this.xn = tf, this.Vt("$url_changed", {
              href: tf
            }))
          } catch (ff) {}
        }
        Cn() {
          if (this.ce.length) {
            const ff = [...this.ce];
            this.ce = [], ff.forEach((ff => {
              Date.now() - ff.enqueuedAt > 2e3 || this.yn(ff)
            }))
          }
        }
        jt() {
          return this.yn(aa((() => ca().takeFullSnapshot())))
        }
        get In() {
          var ff, tf, If;
          if ((null === (ff = this.re) || void 0 === ff ? void 0 : ff.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var bf;
            const ff = null === (bf = this._instance.config.session_recording) || void 0 === bf ? void 0 : bf.trigger_pending_buffer_interval_millis;
            return we(ff) && Number.isFinite(ff) && ff >= 1e3 && 36e5 >= ff ? ff : 6e4
          }
          return null !== (tf = null === (If = this._instance.config.session_recording) || void 0 === If ? void 0 : If.full_snapshot_interval_millis) && void 0 !== tf ? tf : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const ff = this.In;
          ff && (this.Tn = setInterval((() => {
            this.jt()
          }), ff))
        }
        Bt(ff) {
          "event" === ff && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var ff;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ff = this._n) || void 0 === ff || ff.scan(), clearInterval(this.Tn), na.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ff;
          this.Y.urlBlocked && (null === (ff = this._n) || void 0 === ff || ff.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), na.info("recording resumed"))
        }
        $n(ff, tf) {
          var If;
          if ("event" === ff && this.Rn(), !this.ue && (null === (If = this.re) || void 0 === If ? void 0 : If.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var bf, ef;
              const If = "url" === ff ? xL : iL;
              null === (bf = this._instance.persistence) || void 0 === bf || bf.register({
                [If]: this.sessionId
              }), null === (ef = this.re) || void 0 === ef || ef.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ff + "_trigger_matched", {
                ["url" === ff ? "matchedUrl" : "matchedEvent"]: tf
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
          const ff = this._instance.get_property("$session_recording_remote_config");
          if (!ff) return;
          let tf;
          try {
            tf = ze(ff) ? ff : JSON.parse(ff)
          } catch (ff) {
            return void na.warn("persisted remote config for session recording is invalid and will be ignored", ff)
          }
          if (!this.isStarted && !this.Ue) {
            var If;
            const bf = null !== (If = tf.cache_timestamp) && void 0 !== If ? If : Date.now();
            if (Date.now() - bf > 36e5) return void na.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: bf,
              persistedConfig: ff
            })
          }
          return tf
        }
        On(ff, tf, If) {
          this._instance.get_property(ff) && (tf(), If())
        }
        start(ff) {
          var tf, If;
          const bf = this.ne;
          if (!bf) return void na.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ff = !1 !== this.de && !this.we;
            this.Ke(ff ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ff, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: ef,
            windowId: Lf,
            sessionStartTimestamp: nf
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = ef, this.je = Lf, this._sessionStartTimestamp = nf, this.Ln(), null === (tf = this._instance.persistence) || void 0 === tf || tf.unregister("$debug_first_full_snapshot_timestamp"), (null == bf ? void 0 : bf.endpoint) && (this.oe = null == bf ? void 0 : bf.endpoint), this.re = 2 === (null == bf ? void 0 : bf.version) && (null == bf ? void 0 : bf.triggerGroups) && bf.triggerGroups.length > 0 ? new SE(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new AE(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(bf), null === (If = this.Wt) || void 0 === If || If.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ff, tf) => this.$n(ff, tf))), this.On(hL, (() => {
            this.overrideSampling()
          }), (() => {
            var ff;
            return null === (ff = this._instance.persistence) || void 0 === ff ? void 0 : ff.unregister(hL)
          })), this.On(vL, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ff;
            return null === (ff = this._instance.persistence) || void 0 === ff ? void 0 : ff.unregister(vL)
          })), this.On(GL, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ff;
            return null === (ff = this._instance.persistence) || void 0 === ff ? void 0 : ff.unregister(GL)
          })), this.On(NL, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ff;
            return null === (ff = this._instance.persistence) || void 0 === ff ? void 0 : ff.unregister(NL)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (ye(Ie, "beforeunload", this.Ze), ye(Ie, "pagehide", this.en), ye(Ie, "offline", this.nn), ye(Ie, "online", this.rn), ye(ee, "visibilitychange", this.sn), !this.De && De(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && De(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ff, tf, If) => {
              var bf;
              null === (bf = this.Ne) || void 0 === bf || bf.call(this), this.Ne = void 0, this.qe(ff, tf, If)
            }))
          })) : De(this.Yt.on) || na.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Ce(this.Le) && (this.Le = this._instance.on("eventCaptured", (ff => {
            try {
              if ("$pageview" === ff.event) {
                const tf = (null == ff ? void 0 : ff.properties.$current_url) ? this.mn(ff.properties.$current_url) : "";
                if (!tf) return;
                this.Vt("$pageview", {
                  href: tf
                })
              }
            } catch (ff) {
              na.error("Could not add $pageview to rrweb session", ff)
            }
          }))), "active" === this.status && this.qt(ff || "recording_initialized"))
        }
        Fn() {
          var ff, tf, If, bf, ef, Lf;
          null == Ie || Ie.removeEventListener("beforeunload", this.Ze), null == Ie || Ie.removeEventListener("pagehide", this.en), null == Ie || Ie.removeEventListener("offline", this.nn), null == Ie || Ie.removeEventListener("online", this.rn), null == ee || ee.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ff = this.Le) || void 0 === ff || ff.call(this), this.Le = void 0, null === (tf = this.Wt) || void 0 === tf || tf.call(this), this.Wt = void 0, null === (If = this.De) || void 0 === If || If.call(this), this.De = void 0, null === (bf = this.Fe) || void 0 === bf || bf.call(this), this.Fe = void 0, null === (ef = this.Ne) || void 0 === ef || ef.call(this), this.Ne = void 0, null === (Lf = this.re) || void 0 === Lf || Lf.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ff, tf;
          null === (ff = this.Bn) || void 0 === ff || ff.stop(), this.ce = [], null === (tf = this._n) || void 0 === tf || tf.stop(), this._n = void 0, this.ae = !1;
          try {
            var If;
            null === (If = this.se) || void 0 === If || If.call(this)
          } catch (ff) {
            na.warn("could not stop rrweb", ff)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ff = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ff === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), na.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), na.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), na.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(ff) {
          this.Ue = !0, this.le = Date.now();
          try {
            var tf, If;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (tf = da()) || void 0 === tf || null === (If = tf.resetSnapshotCostState) || void 0 === If || If.call(tf), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ff ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ff) {
          let {
            preserveLogDedup: tf = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !ue(ff), this.Hn = ff, ue(ff)) return void(tf || (this.Vn = void 0));
          if (this.Ue) return;
          const If = `${this.sessionId}:${ff}`;
          If !== this.Vn && (this.Vn = If, na.info(`holding buffer: ${ff}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ff = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ff && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), na.info("discarded")
        }
        Qn(ff, tf, If, bf, ef) {
          if (-1 === If) return this.me += 1, void na.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Lf = {
            $snapshot_bytes: If,
            $snapshot_data: tf,
            $session_id: bf,
            $window_id: ef
          };
          "disabled" !== this.status ? (this.Zn(ff, bf), this.Jn(Lf)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ff) {
            this.Se || (this.Se = !0, na.error("could not track full snapshot cost", ff))
          }
        }
        Xn() {
          var ff, tf;
          const If = null === (ff = da()) || void 0 === ff || null === (tf = ff.getLastSnapshotCost) || void 0 === tf ? void 0 : tf.call(ff);
          If && If !== this.Wn && (this.Wn = If, 500 > If.durationMs || na.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(If.durationMs),
            stylesheetMs: Math.round(If.stylesheetMs),
            nodeCount: If.nodeCount,
            cssRuleCount: If.cssRuleCount,
            nonDeferrableCssRuleCount: If.nonDeferrableCssRuleCount,
            deferredStylesheetCount: If.deferredStylesheetCount
          }))
        }
        Zn(ff, tf) {
          2 !== ff.type ? 3 === ff.type && (ue(this.Te) || this.Te === tf || this.Re === tf || (this.Re = tf, na.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: tf
          }), this.jt())) : this.Te = tf
        }
        Yn(ff) {
          ff.counted && ff.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ff.counted = !1, this.Ae = this.Ae.filter((tf => tf !== ff))
        }
        ti(ff, tf, If) {
          ff.processed || ff.generation !== this.Oe || (ff.processed = !0, this.Qn(ff.event, tf, If, ff.targetSessionId, ff.targetWindowId))
        }
        ei(ff) {
          try {
            let tf, If = ff.event;
            if (ff.compressionEnabled) try {
              ({
                event: If,
                size: tf
              } = la(ff.event))
            } catch (ff) {
              na.warn("could not process queued compression event - will use uncompressed event", ff)
            }
            ue(tf) && (tf = Vn(ff.event));
            try {
              this.ti(ff, If, tf)
            } catch (ff) {
              na.warn("could not capture queued compression event", ff)
            }
          } finally {
            this.Yn(ff)
          }
        }
        Xe() {
          [...this.Ae].forEach((ff => {
            try {
              this.ei(ff)
            } catch (ff) {
              na.warn("could not drain queued compression event", ff)
            }
          }))
        }
        ni(ff, tf, If, bf) {
          var ef = this;
          const nf = {
            event: ff,
            compressionEnabled: tf,
            targetSessionId: If,
            targetWindowId: bf,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(nf), this.$e += 1;
          const Ef = (af = Lf((function*() {
            try {
              if (nf.processed) return;
              let If, bf;
              try {
                const ef = tf ? Ta(ff) ? yield function(ff) {
                  return Ba.apply(this, arguments)
                }(ff): la(ff): {
                  event: ff,
                  size: Vn(ff)
                };
                If = ef.event, bf = ef.size
              } catch (tf) {
                na.warn("could not process queued compression event - will use uncompressed event", tf), If = ff, bf = Vn(ff)
              }
              ef.ti(nf, If, bf)
            } finally {
              ef.Yn(nf)
            }
          })), function() {
            return af.apply(this, arguments)
          });
          var af;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Ef) : Ef()
        }
        onRRwebEmit(ff) {
          var tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ff || !ze(ff)) return;
          if (4 === ff.type) {
            const tf = this.mn(ff.data.href);
            if (this.xn = tf, !tf) return;
            ff.data.href = tf
          } else this.Sn();
          if (null === (tf = this.re) || void 0 === tf || tf.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ff, tf) => this.$n(ff, tf))), this.Y.urlBlocked && (5 !== (sf = ff).type || "recording paused" !== sf.data.tag)) return;
          2 === ff.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Df = this.Bn) || void 0 === Df || Df.reset(), null === (zf = this._instance.persistence) || void 0 === zf || zf.register_once({
            $debug_first_full_snapshot_timestamp: ff.timestamp
          }, void 0));
          const uf = 2 === ff.type && (null === (If = this.re) || void 0 === If ? void 0 : If.hasPendingTriggers(this.sessionId));
          uf && this.ii();
          const Xf = this.Bn ? this.Bn.throttleMutations(ff) : ff;
          if (!Xf) return void(!0 === this.de && this.he++);
          const of = function(ff) {
            const tf = ff;
            if (tf && ze(tf) && 6 === tf.type && ze(tf.data) && "rrweb/console@1" === tf.data.plugin) {
              tf.data.payload.payload.length > 10 && (tf.data.payload.payload = tf.data.payload.payload.slice(0, 10), tf.data.payload.payload.push("...[truncated]"));
              const If = [];
              for (let ff = 0; tf.data.payload.payload.length > ff; ff++) If.push(tf.data.payload.payload[ff] && tf.data.payload.payload[ff].length > 2e3 ? tf.data.payload.payload[ff].slice(0, 2e3) + "...[truncated]" : tf.data.payload.payload[ff]);
              return tf.data.payload.payload = If, ff
            }
            return ff
          }(Xf), Cf = function(ff) {
            return Aa(ff) ? ff.data.payload : null
          }(of), wf = function(ff) {
            return Sa(ff) ? ff.data.payload : null
          }(of), Uf = function(ff) {
            return Ya(ff) ? ff.data.payload : null
          }(of);
          Cf || wf ? (null == Cf ? void 0 : Cf.lastActivityTimestamp) && (of.timestamp = Cf.lastActivityTimestamp) : (null == Uf ? void 0 : Uf.sessionId) || this.ri(of);
          const Jf = null !== (bf = null !== (ef = null !== (Lf = null == Cf ? void 0 : Cf.currentSessionId) && void 0 !== Lf ? Lf : null == wf ? void 0 : wf.nextSessionId) && void 0 !== ef ? ef : null == Uf ? void 0 : Uf.sessionId) && void 0 !== bf ? bf : this.Xt,
            rf = null !== (nf = null !== (Ef = null !== (af = null == Cf ? void 0 : Cf.currentWindowId) && void 0 !== af ? af : null == wf ? void 0 : wf.nextWindowId) && void 0 !== Ef ? Ef : null == Uf ? void 0 : Uf.windowId) && void 0 !== nf ? nf : this.je;
          if (!0 === this.de && ! function(ff) {
              return Ya(ff) || Aa(ff) || Sa(ff)
            }(of)) return void(function(ff) {
            return 2 === ff.type || 4 === ff.type || 3 === ff.type && 9 !== ff.data.source
          }(of) && this.he++);
          2 === of.type && (this.he = 0), Uf && (of.timestamp = Uf.lastActivityTimestamp + Uf.threshold);
          const Tf = this.ae;
          this.ae = !0, uf ? this.kn(!0) : Tf || this.kn();
          const Of = null === (df = this._instance.config.session_recording.compress_events) || void 0 === df || df;
          if (5 === of.type && "$json_ld" === of.data.tag) {
            let tf;
            try {
              tf = Ie ? this.mn(Ie.location.href) : void 0
            } catch (ff) {}
            of.data.href = tf
          }
          if (this.$e > 0 || Of && Ta(of)) return void this.ni(of, Of, Jf, rf);
          const {
            event: kf,
            size: Kf
          } = Of ? la(of) : {
            event: of,
            size: Vn(of)
          };
          this.Qn(of, kf, Kf, Jf, rf)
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
          }) : nn
        }
        log(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var If;
          null === (If = this._instance.sessionRecording) || void 0 === If || If.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: tf,
                trace: [],
                payload: [JSON.stringify(ff)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var ff;
          null === (ff = this._instance.persistence) || void 0 === ff || ff.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(ff) {
          this.$n(ff), this.Rn()
        }
        oi() {
          try {
            var ff;
            const tf = null == Ie || null === (ff = Ie.location) || void 0 === ff ? void 0 : ff.href;
            if (!tf) return;
            const If = this.mn(tf);
            if (!If) return;
            return new URL(If).hostname || void 0
          } catch (ff) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ff => 5 === (null == ff ? void 0 : ff.type) && !Aa(ff) && !Sa(ff)))
        }
        li() {
          var ff, tf;
          return null !== (ff = null === (tf = this.re) || void 0 === tf ? void 0 : tf.getPendingTriggerConditions(this.sessionId)) && void 0 !== ff ? ff : []
        }
        ui(ff) {
          if ("buffering" !== ff) return ue(this.ci) || this._instance.register_for_session({
            [HL]: []
          }), void(this.ci = void 0);
          const tf = this.li();
          if (0 === tf.length) return ue(this.ci) || this._instance.register_for_session({
            [HL]: []
          }), void(this.ci = void 0);
          const If = tf.join(", "),
            bf = `${this.sessionId}:${If}`;
          bf !== this.ci && (this.ci = bf, this._instance.register_for_session({
            [HL]: tf
          }), na.info(`buffering: ${If}`))
        }
        di() {
          var ff;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ff = this._instance.persistence) || void 0 === ff ? void 0 : ff.hi) && wE.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, wE.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ff = wE.Dt(this.an);
          wE.Pt(this.an), ze(ff) && se(ff.data) && 0 !== ff.data.length && se(ff.sizes) && ff.sizes.length === ff.data.length && we(ff.size) && ff.sessionId === this.Xt && ff.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ff))
        }
        Ye() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var tf;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ff && this.fi(), this.Rt);
          const If = this.Rt;
          null === (tf = this.re) || void 0 === tf || tf.ensureSamplingDecision(this.sessionId);
          const ef = this.Ge(),
            Lf = this.status;
          if (this.ui(Lf), "buffering" === Lf || "paused" === Lf || "disabled" === Lf || ef) return !ff || "active" !== Lf && "sampled" !== Lf || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== If) return this.Rt;
          if (If.data.length > 0) {
            var nf;
            const ff = this.oi();
            Rn(If).forEach((tf => {
              try {
                var If;
                null === (If = this.Be) || void 0 === If || If.trackSize(tf.sessionId, tf.size), this.mi(bf(bf(bf(bf({
                  $snapshot_bytes: tf.size,
                  $snapshot_data: tf.data,
                  $session_id: tf.sessionId,
                  $window_id: tf.windowId,
                  $lib: UE.LIB_NAME,
                  $lib_version: UE.LIB_VERSION,
                  $snapshot_host: ff
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (ff) {
                na.warn("could not capture snapshot chunk - skipping it", ff)
              }
            })), ue(this.pi) || (wE.Pt(this.an), this.pi = void 0), null === (nf = this.re) || void 0 === nf || nf.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ff) {
          var tf;
          const If = 2 + ((null === (tf = this.Rt) || void 0 === tf ? void 0 : tf.data.length) || 0),
            bf = ff.$session_id,
            ef = this.Rt.sessionId !== bf;
          if (ef || !0 !== this.de && !this.ge && this.Rt.size + ff.$snapshot_bytes + If > 943718.4) {
            const tf = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== tf) return;
            ef && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = bf, this.Rt.windowId = ff.$window_id
          }
          this.ge && (this.be || this.Rt.size + ff.$snapshot_bytes + If > 943718.4) ? this.be = !0 : (this.Rt.size += ff.$snapshot_bytes, this.Rt.data.push(ff.$snapshot_data), this.Rt.sizes.push(ff.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(ff) {
          this._instance.capture("$snapshot", ff, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var ff, tf;
          const If = null === (ff = this.Rt) || void 0 === ff ? void 0 : ff.data[(null === (tf = this.Rt) || void 0 === tf ? void 0 : tf.data.length) - 1];
          return If ? If.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ff = -1;
          for (let tf = this.Rt.data.length - 1; tf >= 0; tf--)
            if (4 === this.Rt.data[tf].type) {
              ff = tf;
              break
            } return 0 > ff ? this.tn() : (this.Rt.data = this.Rt.data.slice(ff), this.Rt.sizes = this.Rt.sizes.slice(ff), this.Rt.size = this.Rt.sizes.reduce(((ff, tf) => ff + tf), 0), this.Rt)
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
        qt(ff, tf) {
          this._instance.register_for_session({
            [Ln]: ff
          }), na.info(ff.replace("_", " "), tf), "session_id_changed" !== ff && this.Vt("$recording_started", bf({
            reason: ff
          }, tf))
        }
        gi(ff) {
          var tf;
          return 3 === ff.type && -1 !== Ea.indexOf(null === (tf = ff.data) || void 0 === tf ? void 0 : tf.source)
        }
        ri(ff) {
          const tf = this.gi(ff);
          tf || !0 === this.de || ff.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ff.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: If,
            sessionId: bf
          } = this.Yt.checkAndGetSessionAndWindowId(!tf, ff.timestamp);
          let ef = !1;
          if (tf && (this.le = ff.timestamp, this.de)) {
            const tf = "unknown" === this.de;
            this.de = !1, tf || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ff.type
            }), ef = !0)
          }
          const Lf = this.Xt !== bf,
            nf = this.je !== If;
          if (this.je = If, this.Xt = bf, Lf || nf) {
            const ff = Lf && !1 !== this.de;
            ff && (this.de = "unknown"), this.He(ff)
          } else if (tf && this.Rn(), ef) {
            var Ef;
            const ff = ["sampled", "active"].includes(this.status) || (null === (Ef = this.re) || void 0 === Ef ? void 0 : Ef.hasPendingTriggers(this.sessionId));
            this.he > 0 && ff && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var ff;
          null === (ff = this.re) || void 0 === ff || ff.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var ff;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (ff = this.Be) || void 0 === ff ? void 0 : ff.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [bn]: this.yi,
            [en]: this._e
          }
        }
        get yi() {
          var ff, tf, If;
          return !!this.se && (null === (ff = null === (tf = ca()) || void 0 === tf || null === (If = tf.isRecording) || void 0 === If ? void 0 : If.call(tf)) || void 0 === ff || ff)
        }
        Dn() {
          var ff;
          if (this.se) return;
          this._e = !0;
          const tf = {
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
            If = this._instance.config.session_recording;
          for (const [sf, Df] of Object.entries(If || {}))
            if (sf in tf)
              if ("maskInputOptions" === sf) tf.maskInputOptions = bf({
                password: !0
              }, Df);
              else if ("sampling" === sf) {
            const ff = null != Df ? Df : {},
              If = {};
            ue(ff.mousemove) || (If.mousemove = ff.mousemove), ue(ff.mouseInteraction) || (If.mouseInteraction = ff.mouseInteraction), tf.sampling = If
          } else tf[sf] = Df;
          var ef, Lf, nf, Ef;
          !0 === (null == If ? void 0 : If.captureJsonLd) && !0 !== tf.slimDOMOptions && "all" !== tf.slimDOMOptions && (tf.slimDOMOptions = bf(bf({}, tf.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (tf.recordCanvas = !0, tf.sampling = bf(bf({}, tf.sampling), {}, {
            canvas: this.dn.fps
          }), tf.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, tf.canvasResolutionScale = this.cn, tf.canvasMasking = {
            configured: () => {
              var ff;
              return De(null === (ff = this._instance.config.session_recording) || void 0 === ff || null === (ff = ff.canvasCapture) || void 0 === ff ? void 0 : ff.maskRegionsFn)
            },
            regionsFn: ff => {
              var tf;
              const If = null === (tf = this._instance.config.session_recording) || void 0 === tf || null === (tf = tf.canvasCapture) || void 0 === tf ? void 0 : tf.maskRegionsFn;
              if (De(If)) try {
                var bf;
                return null !== (bf = If(ff)) && void 0 !== bf ? bf : null
              } catch (ff) {
                return this.Ie || (this.Ie = !0, na.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ff)), null
              }
            }
          }), this.ln && (tf.maskAllInputs = null === (ef = this.ln.maskAllInputs) || void 0 === ef || ef, tf.maskTextSelector = null !== (Lf = this.ln.maskTextSelector) && void 0 !== Lf ? Lf : void 0, tf.blockSelector = null !== (nf = this.ln.blockSelector) && void 0 !== nf ? nf : void 0, tf.maskAllElementAttributes = null !== (Ef = this.ln.maskAllElementAttributes) && void 0 !== Ef && Ef), tf.maskAllElementAttributes && tf.maskAttributeFn && (tf.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, na.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const af = ca();
          if (!af) return void na.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ff = this.Bn) && void 0 !== ff ? ff : new oE(af, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ff, tf) => {
              const If = `Too many mutations on node '${ff}'. Rate limiting. This could be due to SVG animations or something similar`;
              na.info(If, {
                node: tf
              }), this.log("[SessionRecording] " + If, "warn")
            },
            onDroppedAttributeMutations: ff => this.fe += ff,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: ff => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += ff
            },
            requestFullSnapshot: () => this.jt()
          });
          const df = this.vn();
          if (this.se = af(bf(bf({
              emit: ff => {
                this.onRRwebEmit(ff)
              },
              plugins: df,
              errorHandler: (ff, tf) => "rrweb" === tf && (this.Me || (this.Me = !0, na.error("rrweb internal error - recording will continue but may be incomplete", ff)), !0)
            }, tf), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void na.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == If ? void 0 : If.captureJsonLd) && ee && (null == Ie ? void 0 : Ie.MutationObserver) && !this._n && (this._n = function(ff, tf, If) {
            const bf = new WeakMap,
              ef = If.getCaptureState || (() => !0);
            let Lf = jE;
            const nf = function(ff, tf) {
                const If = tf.attributeFilter;
                return tf.maskAllElementAttributes || tf.maskAttributeFn || (null == If ? void 0 : If.length) && !If.includes("id") ? yE : If => {
                  const bf = ff.getElementById(If);
                  return !!bf && "SCRIPT" !== bf.nodeName && (!tf.isRecordedElement || tf.isRecordedElement(bf)) && !ba(bf, tf.blockClass, tf.blockSelector)
                }
              }(ff, If),
              Ef = tf => {
                try {
                  const Ef = ef();
                  if (!Lf || !1 === Ef || !tf.isConnected || tf.ownerDocument !== ff || function(ff, tf) {
                      return ba(ff, tf.blockClass, tf.blockSelector) || ba(ff, tf.maskTextClass, tf.maskTextSelector)
                    }(tf, If)) return;
                  const af = function(ff) {
                    let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yE,
                      If = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ff || ff.length > jE) return null;
                    try {
                      const bf = JSON.parse(ff),
                        ef = {
                          maskUrl: If,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Lf = se(bf) ? bf.map((ff => fa(ff, tf, ef))) : fa(bf, tf, ef);
                      if (ef.exceeded || oe(Lf) || se(Lf) && (!Lf.length || Lf.some(oe))) return null;
                      const nf = JSON.stringify(Lf);
                      return nf.length > 2e4 ? null : [Lf, nf]
                    } catch (ff) {
                      return null
                    }
                  }(tf.text, nf, If.maskUrl);
                  if (!af) return void bf.delete(tf);
                  const [df, sf] = af;
                  if (oe(Ef)) return void bf.set(tf, sf);
                  if (bf.get(tf) !== sf) {
                    if (sf.length > Lf) return void(Lf = 0);
                    If.emit(df) && (bf.set(tf, sf), Lf -= sf.length)
                  }
                } catch (ff) {
                  return
                }
              };
            try {
              const If = new tf((ff => {
                try {
                  if (!Lf || !1 === ef()) return;
                  const tf = ff => {
                    for (const tf of ea(ff)) Ef(tf)
                  };
                  for (const If of ff)
                    if ("childList" === If.type) ta(If.target) && Ef(If.target), If.addedNodes.forEach(tf);
                    else if ("characterData" === If.type) {
                    const ff = If.target.parentNode;
                    ff && ta(ff) && Ef(ff)
                  } else "attributes" === If.type && ta(If.target) && Ef(If.target)
                } catch (ff) {
                  return
                }
              }));
              return If.observe(ff, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let tf = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Lf && !1 !== ef() && ea(ff.documentElement).forEach((ff => {
                    tf && bf.delete(ff), Ef(ff)
                  }))
                },
                stop: () => If.disconnect()
              }
            } catch (ff) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(ee, Ie.MutationObserver, {
            maskUrl: ff => this.mn(ff),
            attributeFilter: tf.attributeFilter,
            blockClass: tf.blockClass,
            blockSelector: tf.blockSelector,
            isRecordedElement: ff => af.mirror.getId(ff) > 0,
            maskAllElementAttributes: tf.maskAllElementAttributes,
            maskAttributeFn: tf.maskAttributeFn,
            maskTextClass: tf.maskTextClass,
            maskTextSelector: tf.maskTextSelector,
            getCaptureState: () => {
              var ff;
              return !0 !== (null === (ff = this._instance.config.session_recording) || void 0 === ff ? void 0 : ff.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ff => this.wn(ff)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Ue(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: tf,
            activePlugins: df.map((ff => null == ff ? void 0 : ff.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ff, tf) {
          return this.Vt(ff, tf)
        }
      };
      Ee.__PosthogExtensions__ = Ee.__PosthogExtensions__ || {}, Ee.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ff => ({
          name: "rrweb/console@1",
          observer: te,
          options: ff
        }),
        getRecordNetworkPlugin: ff => ({
          name: "rrweb/network@1",
          observer: mL,
          options: ff
        })
      }, Ee.__PosthogExtensions__.rrweb = {
        record: mb,
        version: "v2",
        wasMaxDepthReached: () => eI,
        resetMaxDepthState() {
          eI = !1, bI = !1
        },
        getLastSnapshotCost: () => vf,
        getMutationCost: () => bf({}, Mf),
        getDeferredStylesheetStats: () => bf({}, Wf),
        getDiscardedDurationSamples: () => Sf,
        getObserverInitFailures: () => FI.size ? Array.from(FI) : void 0,
        resetSnapshotCostState() {
          Pf = 0, yf = 0, mf = 0, Af = 0, Sf = 0, hf = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, vf = null, Nf = null, Gf = [], Zf = 0, xf = 0, Mf = {
            slowestBatchMs: 0
          }, Wf = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Ee.__PosthogExtensions__.initSessionRecording = (ff, tf) => new Va(ff, tf)
    }()
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);