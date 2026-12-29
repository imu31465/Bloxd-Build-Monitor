export const id = 73;
export const ids = [73];
export const modules = {
  43576: () => {
    ! function() {
      function kk(ek) {
        return (kk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        })(ek)
      }

      function ek(ek, Ck, Xk) {
        return (Ck = function(ek) {
          var Ck = function(ek) {
            if ("object" != kk(ek) || !ek) return ek;
            var Ck = ek[Symbol.toPrimitive];
            if (void 0 !== Ck) {
              var Xk = Ck.call(ek, "string");
              if ("object" != kk(Xk)) return Xk;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ek)
          }(ek);
          return "symbol" == kk(Ck) ? Ck : Ck + ""
        }(Ck)) in ek ? Object.defineProperty(ek, Ck, {
          value: Xk,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ek[Ck] = Xk, ek
      }

      function Ck(kk, ek) {
        var Ck = Object.keys(kk);
        if (Object.getOwnPropertySymbols) {
          var Xk = Object.getOwnPropertySymbols(kk);
          ek && (Xk = Xk.filter((function(ek) {
            return Object.getOwnPropertyDescriptor(kk, ek).enumerable
          }))), Ck.push.apply(Ck, Xk)
        }
        return Ck
      }

      function Xk(kk) {
        for (var Xk = 1; arguments.length > Xk; Xk++) {
          var Sk = null != arguments[Xk] ? arguments[Xk] : {};
          Xk % 2 ? Ck(Object(Sk), !0).forEach((function(Ck) {
            ek(kk, Ck, Sk[Ck])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Sk)) : Ck(Object(Sk)).forEach((function(ek) {
            Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Sk, ek))
          }))
        }
        return kk
      }

      function Sk(kk, ek, Ck, Xk, Sk, Tk, wk) {
        try {
          var ik = kk[Tk](wk),
            Gk = ik.value
        } catch (kk) {
          return void Ck(kk)
        }
        ik.done ? ek(Gk) : Promise.resolve(Gk).then(Xk, Sk)
      }

      function Tk(kk) {
        return function() {
          var ek = this,
            Ck = arguments;
          return new Promise((function(Xk, Tk) {
            var wk = kk.apply(ek, Ck);

            function ik(kk) {
              Sk(wk, Xk, Tk, ik, Gk, "next", kk)
            }

            function Gk(kk) {
              Sk(wk, Xk, Tk, ik, Gk, "throw", kk)
            }
            ik(void 0)
          }))
        }
      }
      const wk = ["type"];
      var ik = function(kk) {
          return kk[kk.DomContentLoaded = 0] = "DomContentLoaded", kk[kk.Load = 1] = "Load", kk[kk.FullSnapshot = 2] = "FullSnapshot", kk[kk.IncrementalSnapshot = 3] = "IncrementalSnapshot", kk[kk.Meta = 4] = "Meta", kk[kk.Custom = 5] = "Custom", kk[kk.Plugin = 6] = "Plugin", kk
        }({}),
        Gk = function(kk) {
          return kk[kk.Mutation = 0] = "Mutation", kk[kk.MouseMove = 1] = "MouseMove", kk[kk.MouseInteraction = 2] = "MouseInteraction", kk[kk.Scroll = 3] = "Scroll", kk[kk.ViewportResize = 4] = "ViewportResize", kk[kk.Input = 5] = "Input", kk[kk.TouchMove = 6] = "TouchMove", kk[kk.MediaInteraction = 7] = "MediaInteraction", kk[kk.StyleSheetRule = 8] = "StyleSheetRule", kk[kk.CanvasMutation = 9] = "CanvasMutation", kk[kk.Font = 10] = "Font", kk[kk.Log = 11] = "Log", kk[kk.Drag = 12] = "Drag", kk[kk.StyleDeclaration = 13] = "StyleDeclaration", kk[kk.Selection = 14] = "Selection", kk[kk.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", kk[kk.CustomElement = 16] = "CustomElement", kk
        }({}),
        Vk = function(kk) {
          return kk[kk.MouseUp = 0] = "MouseUp", kk[kk.MouseDown = 1] = "MouseDown", kk[kk.Click = 2] = "Click", kk[kk.ContextMenu = 3] = "ContextMenu", kk[kk.DblClick = 4] = "DblClick", kk[kk.Focus = 5] = "Focus", kk[kk.Blur = 6] = "Blur", kk[kk.TouchStart = 7] = "TouchStart", kk[kk.TouchMove_Departed = 8] = "TouchMove_Departed", kk[kk.TouchEnd = 9] = "TouchEnd", kk[kk.TouchCancel = 10] = "TouchCancel", kk
        }({}),
        Yk = function(kk) {
          return kk[kk.Mouse = 0] = "Mouse", kk[kk.Pen = 1] = "Pen", kk[kk.Touch = 2] = "Touch", kk
        }({}),
        dk = function(kk) {
          return kk[kk["2D"] = 0] = "2D", kk[kk.WebGL = 1] = "WebGL", kk[kk.WebGL2 = 2] = "WebGL2", kk
        }({}),
        uk = function(kk) {
          return kk[kk.Play = 0] = "Play", kk[kk.Pause = 1] = "Pause", kk[kk.Seeked = 2] = "Seeked", kk[kk.VolumeChange = 3] = "VolumeChange", kk[kk.RateChange = 4] = "RateChange", kk
        }({}),
        Kk = function(kk) {
          return kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk
        }({});

      function Qk(kk, ek) {
        return -1 !== kk.indexOf(ek)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Jk = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Jk.source}`, "i"), new RegExp(Jk.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Pk = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        xk = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        ck = {};

      function Ak(kk) {
        if (ck[kk]) return ck[kk];
        const ek = function(kk) {
            var ek, Ck;
            const Xk = null === (ek = globalThis) || void 0 === ek || null === (ek = ek.Zone) || void 0 === ek || null === (Ck = ek.__symbol__) || void 0 === Ck ? void 0 : Ck.call(ek, kk);
            return Xk && globalThis[Xk] ? globalThis[Xk] : void 0
          }(kk) || globalThis[kk],
          Ck = ek.prototype,
          Xk = kk in Pk ? Pk[kk] : void 0,
          Sk = Boolean(Xk && Xk.every((kk => {
            var ek;
            return Boolean(null === (ek = Object.getOwnPropertyDescriptor(Ck, kk)) || void 0 === ek || null === (ek = ek.get) || void 0 === ek ? void 0 : ek.toString().includes("[native code]"))
          }))),
          Tk = kk in xk ? xk[kk] : void 0,
          wk = Boolean(Tk && Tk.every((kk => {
            var ek;
            return "function" == typeof Ck[kk] && (null === (ek = Ck[kk]) || void 0 === ek ? void 0 : ek.toString().includes("[native code]"))
          })));
        if (Sk && wk) return ck[kk] = ek.prototype, ek.prototype;
        const ik = document.createElement("iframe");
        ik.style.display = "none";
        let Gk = !1;
        try {
          document.body.appendChild(ik);
          const Xk = ik.contentWindow;
          if (!Xk) return ek.prototype;
          const Sk = Xk[kk].prototype;
          return Sk ? (Qk(Vk = navigator.userAgent, "AppleWebKit") && !Qk(Vk, "Chrome") && (ik.classList.add("rr-block", "ph-no-capture"), ik.setAttribute("__rrwebUntaintedPrototype", kk), Gk = !0), ck[kk] = Sk) : Ck
        } catch (kk) {
          return Ck
        } finally {
          !Gk && ik.parentNode && document.body.removeChild(ik)
        }
        var Vk
      }
      var yk = Object.create(null);

      function Uk(kk, ek, Ck) {
        var Xk;
        const Sk = yk[kk],
          Tk = Sk[Ck];
        if (Tk) return Tk.call(ek);
        const wk = Ak(kk),
          ik = null === (Xk = Object.getOwnPropertyDescriptor(wk, Ck)) || void 0 === Xk ? void 0 : Xk.get;
        return ik ? (Sk[Ck] = ik, ik.call(ek)) : ek[Ck]
      }
      yk.Node = Object.create(null), yk.ShadowRoot = Object.create(null), yk.MutationObserver = Object.create(null), yk.Element = Object.create(null);
      var Rk, lk = {};

      function pk(kk, ek, Ck) {
        const Xk = `${kk}.${String(Ck)}`;
        if (lk[Xk]) return lk[Xk].bind(ek);
        const Sk = Ak(kk)[Ck];
        return "function" != typeof Sk ? ek[Ck] : (lk[Xk] = Sk, Sk.bind(ek))
      }

      function nk() {
        return Ak("MutationObserver").constructor
      }

      function fk(kk, ek, Ck) {
        try {
          if (!(ek in kk)) return () => {};
          const Xk = kk[ek],
            Sk = {
              next: Xk
            },
            Tk = Ck((function() {
              for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
              return Sk.next.apply(this, ek)
            }));
          return "function" == typeof Tk && (Tk.prototype = Tk.prototype || {}, Object.defineProperties(Tk, {
            __rrweb_original__: {
              enumerable: !1,
              value: Xk
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Sk
            }
          })), kk[ek] = Tk, () => {
            if (kk[ek] === Tk) return void(kk[ek] = Sk.next);
            const Ck = kk => {
              var ek;
              return "function" == typeof kk ? null !== (ek = kk.__rrweb_layer__) && void 0 !== ek ? ek : kk.__posthog_layer__ : void 0
            };
            let Xk = kk[ek],
              wk = Ck(Xk);
            for (; wk;) {
              if (wk.next === Tk) return void(wk.next = Sk.next);
              Xk = wk.next, wk = Ck(Xk)
            }
          }
        } catch (kk) {
          return () => {}
        }
      }
      var Zk = {
        childNodes: kk => Uk("Node", kk, "childNodes"),
        parentNode: kk => Uk("Node", kk, "parentNode"),
        parentElement: kk => Uk("Node", kk, "parentElement"),
        textContent: kk => Uk("Node", kk, "textContent"),
        isConnected(kk) {
          if (void 0 === Rk) {
            var ek;
            const kk = null === (ek = Object.getOwnPropertyDescriptor(Ak("Node"), "isConnected")) || void 0 === ek ? void 0 : ek.get;
            Rk = (null == kk ? void 0 : kk.toString().includes("[native code]")) ? kk : null
          }
          return null == Rk ? void 0 : Rk.call(kk)
        },
        contains: (kk, ek) => pk("Node", kk, "contains")(ek),
        getRootNode: kk => pk("Node", kk, "getRootNode")(),
        host: kk => kk && "host" in kk ? Uk("ShadowRoot", kk, "host") : null,
        styleSheets: kk => kk.styleSheets,
        shadowRoot: kk => kk && "shadowRoot" in kk ? Uk("Element", kk, "shadowRoot") : null,
        querySelector: (kk, ek) => pk("Element", kk, "querySelector")(ek),
        querySelectorAll: (kk, ek) => pk("Element", kk, "querySelectorAll")(ek),
        mutationObserver: nk,
        patch: fk
      };

      function ak() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (kk) {}
        return Date.now()
      }
      var qk = 0,
        bk = 0;

      function rk() {
        qk += 1
      }

      function Mk() {
        return qk
      }

      function jk(kk, ek) {
        return (ek !== qk || kk > 6e4) && (bk += 1, !0)
      }
      var Lk = 0,
        zk = 0,
        hk = 0,
        Dk = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Ek = null,
        sk = null,
        Ik = [],
        tk = 0,
        Wk = 0,
        Hk = {
          slowestBatchMs: 0
        },
        vk = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function mk(kk) {
        var ek;
        (Lk += 1) > 1 || (Dk = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Ik = [], tk = 0, sk = (ek = kk) && ek > 0 ? ek : null, zk = ak(), hk = qk)
      }

      function Ok() {
        return 0 === Lk ? Ek || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Lk -= 1) > 0 ? Dk : (Dk.durationMs = ak() - zk, Dk.deferredStylesheetCount = tk, vk.deferredCount += tk, sk = null, jk(Dk.durationMs, hk) ? Dk : Ek = Dk)
      }

      function gk(kk, ek, Ck) {
        let Xk = kk.length;
        if (Ck >= 32) return Xk;
        for (let Sk = 0; kk.length > Sk; Sk++) {
          const Tk = kk[Sk];
          try {
            const kk = Tk.cssRules;
            if (kk && kk.length) Xk += gk(kk, ek, Ck + 1);
            else if (ek && Tk.styleSheet) {
              const kk = Tk.styleSheet;
              if (!ek.has(kk)) {
                ek.add(kk);
                const Sk = kk.rules || kk.cssRules;
                Sk && (Xk += gk(Sk, ek, Ck + 1))
              }
            }
          } catch (kk) {}
        }
        return Xk
      }

      function Nk(kk) {
        if (0 === Lk) return;
        const ek = gk(kk, null, 0);
        Dk.cssRuleCount += ek, Wk > 0 && (Dk.nonDeferrableCssRuleCount += ek)
      }

      function Bk(kk) {
        Wk += 1;
        try {
          return kk()
        } finally {
          Wk -= 1
        }
      }

      function Fk(kk) {
        Lk > 0 && (Dk.stylesheetMs += kk)
      }

      function ke(kk) {
        if (0 === Lk || null === sk) return !1;
        const ek = Dk.cssRuleCount - Dk.nonDeferrableCssRuleCount;
        return ek >= sk || ek + function(kk) {
          try {
            const ek = kk && (kk.rules || kk.cssRules);
            if (!ek) return 0;
            const Ck = new WeakSet;
            return Ck.add(kk), gk(ek, Ck, 0)
          } catch (kk) {
            return 0
          }
        }(kk) > sk
      }

      function ee() {
        const kk = Ik;
        return Ik = [], kk
      }

      function Ce() {
        vk.failedCount += 1
      }

      function Xe(kk) {
        kk > 0 && (vk.abandonedCount += kk)
      }

      function Se(kk) {
        return Se = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        }, Se(kk)
      }

      function oe(kk, ek, Ck) {
        return (ek = function(kk) {
          var ek = function(kk) {
            if ("object" != Se(kk) || !kk) return kk;
            var ek = kk[Symbol.toPrimitive];
            if (void 0 !== ek) {
              var Ck = ek.call(kk, "string");
              if ("object" != Se(Ck)) return Ck;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(kk)
          }(kk);
          return "symbol" == Se(ek) ? ek : ek + ""
        }(ek)) in kk ? Object.defineProperty(kk, ek, {
          value: Ck,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : kk[ek] = Ck, kk
      }

      function Te(kk) {
        return kk.nodeType === kk.ELEMENT_NODE
      }

      function we(kk) {
        const ek = kk && "host" in kk && "mode" in kk && Zk.host(kk) || null;
        return Boolean(ek && "shadowRoot" in ek && Zk.shadowRoot(ek) === kk)
      }

      function ie(kk) {
        return "[object ShadowRoot]" === {}.toString.call(kk)
      }

      function Ge(kk) {
        return kk.includes(" background-clip: text;") && !kk.includes(" -webkit-background-clip: text;") && (kk = kk.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), kk
      }

      function Ve(kk) {
        const {
          cssText: ek
        } = kk;
        if (3 > ek.split('"').length) return ek;
        const Ck = ["@import", `url(${JSON.stringify(kk.href)})`];
        return "" === kk.layerName ? Ck.push("layer") : kk.layerName && Ck.push(`layer(${kk.layerName})`), kk.supportsText && Ck.push(`supports(${kk.supportsText})`), kk.media.length && Ck.push(kk.media.mediaText), Ck.join(" ") + ";"
      }
      var Ye = 0;

      function de(kk) {
        const ek = 0 === Ye,
          Ck = ek ? ak() : 0;
        Ye += 1;
        try {
          const ek = kk.rules || kk.cssRules;
          if (!ek) return null;
          Nk(ek);
          let Ck = kk.href;
          return !Ck && kk.ownerNode && (Ck = kk.ownerNode.baseURI), Ge(Array.from(ek, (kk => ue(kk, Ck))).join(""))
        } catch (kk) {
          return null
        } finally {
          Ye -= 1, ek && Fk(ak() - Ck)
        }
      }

      function ue(kk, ek) {
        if (Qe(kk)) {
          let ek;
          try {
            ek = de(kk.styleSheet) || Ve(kk)
          } catch (Ck) {
            ek = kk.cssText
          }
          try {
            var Ck;
            if (ek && (null === (Ck = kk.styleSheet) || void 0 === Ck ? void 0 : Ck.href)) return qe(ek, kk.styleSheet.href)
          } catch (kk) {}
          return ek
        } {
          let Ck = kk.cssText;
          return Je(kk) && kk.selectorText.includes(":") && (Ck = Ke(Ck)), ek ? qe(Ck, ek) : Ck
        }
      }

      function Ke(kk) {
        return kk.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Qe(kk) {
        return "styleSheet" in kk
      }

      function Je(kk) {
        return "selectorText" in kk
      }
      var Pe = /^-?[A-Za-z_][\w-]*$/,
        xe = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var ce = class {
        constructor() {
          oe(this, "idNodeMap", new Map), oe(this, "nodeMetaMap", new WeakMap)
        }
        getId(kk) {
          var ek, Ck;
          return kk && null !== (ek = null === (Ck = this.getMeta(kk)) || void 0 === Ck ? void 0 : Ck.id) && void 0 !== ek ? ek : -1
        }
        getNode(kk) {
          return this.idNodeMap.get(kk) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(kk) {
          return this.nodeMetaMap.get(kk) || null
        }
        removeNodeFromMap(kk) {
          const ek = this.getId(kk);
          if (this.idNodeMap.delete(ek), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk))), Te(kk)) {
            const ek = Zk.shadowRoot(kk);
            ek && this.removeNodeFromMap(ek), "IFRAME" === kk.nodeName && kk.contentDocument && this.removeNodeFromMap(kk.contentDocument)
          }
        }
        has(kk) {
          return this.idNodeMap.has(kk)
        }
        hasNode(kk) {
          return this.nodeMetaMap.has(kk)
        }
        add(kk, ek) {
          this.idNodeMap.set(ek.id, kk), this.nodeMetaMap.set(kk, ek)
        }
        replace(kk, ek) {
          const Ck = this.getNode(kk);
          if (Ck) {
            const kk = this.nodeMetaMap.get(Ck);
            kk && this.nodeMetaMap.set(ek, kk)
          }
          this.idNodeMap.set(kk, ek)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Ae(kk) {
        let {
          element: ek,
          maskInputOptions: Ck,
          tagName: Xk,
          type: Sk,
          value: Tk,
          maskInputFn: wk
        } = kk, ik = Tk || "";
        const Gk = Sk && ye(Sk);
        return (Ck[Xk.toLowerCase()] || Gk && Ck[Gk]) && (ik = wk ? wk(ik, ek) : "*".repeat(ik.length)), ik
      }

      function ye(kk) {
        return kk.toLowerCase()
      }
      var Ue = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Re(kk) {
        let {
          element: ek,
          name: Ck,
          value: Xk,
          maskAllElementAttributes: Sk,
          maskAttributeFn: Tk,
          isGenerated: wk = !1
        } = kk;
        return Xk ? Sk ? wk && Ue.has(ye(Ck)) ? Xk : "*".repeat(Xk.length) : Tk ? Tk(Ck, Xk, ek) : Xk : Xk
      }
      var le = "__rrweb_original__";

      function pe(kk) {
        try {
          const ek = kk.type;
          return kk.hasAttribute("data-rr-is-password") ? "password" : ek ? ye(ek) : null
        } catch (kk) {
          return null
        }
      }
      var ne = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        fe = /^(?:[a-z+]+:)?\/\//i,
        Ze = /^www\..*/i,
        ae = /^(data:)([^,]*),(.*)/i;

      function qe(kk, ek) {
        return (kk || "").replace(ne, ((kk, Ck, Xk, Sk, Tk, wk) => {
          const ik = Xk || Tk || wk,
            Gk = Ck || Sk || "";
          if (!ik) return kk;
          if (fe.test(ik) || Ze.test(ik)) return `url(${Gk}${ik}${Gk})`;
          if (ae.test(ik)) return `url(${Gk}${ik}${Gk})`;
          if ("/" === ik[0]) return `url(${Gk}${function(kk){let ek="";return ek=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],ek=ek.split("?")[0],ek}(ek)+ik}${Gk})`;
          const Vk = ek.split("/"),
            Yk = ik.split("/");
          Vk.pop();
          for (const ek of Yk) "." !== ek && (".." === ek ? Vk.pop() : Vk.push(ek));
          return `url(${Gk}${Vk.join("/")}${Gk})`
        }))
      }
      var be, re, Me = new Map,
        je = 1,
        Le = new RegExp("[^a-z0-9-_:]");

      function ze() {
        return je++
      }
      var he = !1,
        De = /^[^ \t\n\r\u000c]+/,
        Ee = /^[, \t\n\r\u000c]+/,
        se = new WeakMap;

      function Ie(kk, ek) {
        return ek && "" !== ek.trim() ? te(kk, ek) : ek
      }

      function te(kk, ek) {
        let Ck = se.get(kk);
        if (Ck || (Ck = kk.createElement("a"), se.set(kk, Ck)), ek) {
          if (ek.startsWith("blob:") || ek.startsWith("data:")) return ek
        } else ek = "";
        return Ck.setAttribute("href", ek), Ck.href
      }

      function We(kk, ek) {
        return (null == ek ? void 0 : ek.maxBase64ImageLength) ? function(kk, ek) {
          return ek && kk.length > ek ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : kk
        }(kk, ek.maxBase64ImageLength) : kk
      }

      function He(kk, ek, Ck, Xk, Sk, Tk) {
        if (!Xk) return Xk;
        if ("src" === Ck || "href" === Ck && ("use" !== ek || "#" !== Xk[0])) {
          if ("link" === ek && Sk) {
            var wk;
            const kk = null === (wk = Sk.sheet) || void 0 === wk ? void 0 : wk.href;
            if (kk) return kk
          }
          const Ck = Ie(kk, Xk);
          if (Ck.startsWith("data:")) {
            if ("img" === ek && Sk) {
              let kk = Ck;
              return ((null == Tk ? void 0 : Tk.type) || void 0 !== (null == Tk ? void 0 : Tk.quality)) && (kk = function(kk, ek, Ck, Xk) {
                if (1e5 > ek.length) return ek;
                if (!kk.complete || 0 === kk.naturalWidth) return ek;
                if (kk.naturalWidth > 4096 || kk.naturalHeight > 4096) return ek;
                const Sk = Me.get(ek);
                if (Sk && Sk.type === Ck && Sk.quality === Xk) return Sk.result;
                try {
                  const Sk = document.createElement("canvas");
                  Sk.width = kk.naturalWidth, Sk.height = kk.naturalHeight;
                  const Tk = Sk.getContext("2d");
                  if (!Tk) return ek;
                  Tk.drawImage(kk, 0, 0);
                  const wk = Sk.toDataURL(Ck || "image/webp", null != Xk ? Xk : .4),
                    ik = ek.length > wk.length ? wk : ek;
                  if (Me.size >= 10) {
                    const kk = Me.keys().next().value;
                    void 0 !== kk && Me.delete(kk)
                  }
                  return Me.set(ek, {
                    type: Ck,
                    quality: Xk,
                    result: ik
                  }), ik
                } catch (kk) {
                  return ek
                }
              }(Sk, Ck, Tk.type, Tk.quality)), We(kk, Tk)
            }
            if ("image" === ek) return We(Ck, Tk)
          }
          return Ck
        }
        if ("xlink:href" === Ck && "#" !== Xk[0]) {
          const Ck = Ie(kk, Xk);
          return "image" === ek && Ck.startsWith("data:") ? We(Ck, Tk) : Ck
        }
        return "background" !== Ck || "table" !== ek && "td" !== ek && "th" !== ek ? "srcset" === Ck ? function(kk, ek) {
          if ("" === ek.trim()) return ek;
          let Ck = 0;

          function Xk(kk) {
            let Xk;
            const Sk = kk.exec(ek.substring(Ck));
            return Sk ? (Xk = Sk[0], Ck += Xk.length, Xk) : ""
          }
          const Sk = [];
          for (; Xk(Ee), ek.length > Ck;) {
            let Tk = Xk(De);
            if ("," === Tk.slice(-1)) Tk = Ie(kk, Tk.substring(0, Tk.length - 1)), Sk.push(Tk);
            else {
              let Xk = "";
              Tk = Ie(kk, Tk);
              let wk = !1;
              for (;;) {
                const kk = ek.charAt(Ck);
                if ("" === kk) {
                  Sk.push((Tk + Xk).trim());
                  break
                }
                if (wk) ")" === kk && (wk = !1);
                else {
                  if ("," === kk) {
                    Ck += 1, Sk.push((Tk + Xk).trim());
                    break
                  }
                  "(" === kk && (wk = !0)
                }
                Xk += kk, Ck += 1
              }
            }
          }
          return Sk.join(", ")
        }(kk, Xk) : "style" === Ck ? qe(Xk, te(kk)) : "object" === ek && "data" === Ck ? Ie(kk, Xk) : Xk : Ie(kk, Xk)
      }

      function ve(kk, ek, Ck) {
        return ("video" === kk || "audio" === kk) && "autoplay" === ye(ek)
      }

      function me(kk) {
        return "string" == typeof kk && ye(kk).split(/\s+/).includes("stylesheet")
      }

      function Oe(kk, ek, Ck) {
        if (!kk) return !1;
        if (kk.nodeType !== kk.ELEMENT_NODE) return !!Ck && Oe(Zk.parentNode(kk), ek, Ck);
        for (let Xk = kk.classList.length; Xk--;)
          if (ek.test(kk.classList[Xk])) return !0;
        return !!Ck && Oe(Zk.parentNode(kk), ek, Ck)
      }

      function ge(kk, ek, Ck, Xk) {
        let Sk;
        if (Te(kk)) {
          if (Sk = kk, !Zk.childNodes(Sk).length) return !1
        } else {
          if (null === Zk.parentElement(kk)) return !1;
          Sk = Zk.parentElement(kk)
        }
        try {
          if ("string" == typeof ek) {
            if (Xk) {
              if (Sk.closest(`.${ek}`)) return !0
            } else if (Sk.classList.contains(ek)) return !0
          } else if (Oe(Sk, ek, Xk)) return !0;
          if (Ck)
            if (Xk) {
              if (Sk.closest(Ck)) return !0
            } else if (Sk.matches(Ck)) return !0
        } catch (kk) {}
        return !1
      }

      function Ne(kk, ek, Ck) {
        const Xk = kk.removeEventListener;
        "function" == typeof Xk && Xk.call(kk, ek, Ck)
      }
      var Be = new Map;

      function Fe(kk, ek) {
        return Array.from(kk.styleSheets).find((kk => kk.href === ek))
      }

      function kC(kk) {
        return null == kk ? "" : kk.toLowerCase()
      }
      var eC = !1,
        CC = !1;

      function XC(kk, ek) {
        const {
          doc: Ck,
          mirror: Xk,
          blockClass: Sk,
          blockSelector: Tk,
          maskTextClass: wk,
          maskTextSelector: ik,
          skipChild: Gk = !1,
          inlineStylesheet: Vk = !0,
          maskInputOptions: Yk = {},
          maskTextFn: dk,
          maskInputFn: uk,
          maskAllElementAttributes: Qk = !1,
          maskAttributeFn: Jk,
          slimDOMOptions: Pk,
          dataURLOptions: xk = {},
          inlineImages: ck = !1,
          recordCanvas: Ak = !1,
          canvasMaskingConfigured: yk,
          onSerialize: Uk,
          onIframeLoad: Rk,
          iframeLoadTimeout: lk = 5e3,
          onIframeListenerRegistered: pk,
          onStylesheetLoad: nk,
          stylesheetLoadTimeout: fk = 5e3,
          keepIframeSrcFn: ak = () => !1,
          newlyAddedElement: qk = !1,
          depth: bk = 0,
          maxDepth: rk = 50
        } = ek;
        let {
          needsMask: Mk
        } = ek, {
          preserveWhiteSpace: jk = !0
        } = ek;
        if (bk >= rk) return CC = !0, eC || (eC = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${rk}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Mk || (Mk = ge(kk, wk, ik, void 0 === Mk)), Lk > 0 && (Dk.nodeCount += 1);
        const zk = function(kk, ek) {
          const {
            doc: Ck,
            mirror: Xk,
            blockClass: Sk,
            blockSelector: Tk,
            needsMask: wk,
            inlineStylesheet: ik,
            maskInputOptions: Gk = {},
            maskTextFn: Vk,
            maskInputFn: Yk,
            maskAllElementAttributes: dk = !1,
            maskAttributeFn: uk,
            dataURLOptions: Qk = {},
            inlineImages: Jk,
            recordCanvas: Pk,
            canvasMaskingConfigured: xk,
            keepIframeSrcFn: ck,
            newlyAddedElement: Ak = !1
          } = ek, yk = function(kk, ek) {
            if (!ek.hasNode(kk)) return;
            const Ck = ek.getId(kk);
            return 1 === Ck ? void 0 : Ck
          }(Ck, Xk);
          switch (kk.nodeType) {
            case kk.DOCUMENT_NODE:
              return "CSS1Compat" !== kk.compatMode ? {
                type: Kk.Document,
                childNodes: [],
                compatMode: kk.compatMode
              } : {
                type: Kk.Document,
                childNodes: []
              };
            case kk.DOCUMENT_TYPE_NODE:
              return {
                type: Kk.DocumentType, name: kk.name, publicId: kk.publicId, systemId: kk.systemId, rootId: yk
              };
            case kk.ELEMENT_NODE:
              return function(kk, ek) {
                const {
                  doc: Ck,
                  blockClass: Xk,
                  blockSelector: Sk,
                  inlineStylesheet: Tk,
                  maskInputOptions: wk = {},
                  maskInputFn: ik,
                  maskAllElementAttributes: Gk = !1,
                  maskAttributeFn: Vk,
                  dataURLOptions: Yk = {},
                  inlineImages: dk,
                  recordCanvas: uk,
                  canvasMaskingConfigured: Qk,
                  keepIframeSrcFn: Jk,
                  newlyAddedElement: Pk = !1,
                  rootId: xk
                } = ek, ck = function(kk, ek, Ck) {
                  try {
                    if ("string" == typeof ek) {
                      if (kk.classList.contains(ek)) return !0
                    } else
                      for (let Ck = kk.classList.length; Ck--;)
                        if (ek.test(kk.classList[Ck])) return !0;
                    if (Ck) return kk.matches(Ck)
                  } catch (kk) {}
                  return !1
                }(kk, Xk, Sk), Ak = function(kk) {
                  if (kk instanceof HTMLFormElement) return "form";
                  const ek = ye(kk.tagName);
                  return Le.test(ek) ? "div" : ek
                }(kk), yk = new Set;
                let Uk = {};
                const Rk = kk.attributes.length;
                for (let Kk = 0; Rk > Kk; Kk++) {
                  const ek = kk.attributes[Kk];
                  ve(Ak, ek.name) || (Uk[ek.name] = He(Ck, Ak, ye(ek.name), ek.value, kk, Yk))
                }
                if ("link" === Ak && Tk && !ck && me(Uk.rel)) {
                  let ek = kk.sheet;
                  if (!ek) {
                    const Xk = function(kk) {
                      return kk.href
                    }(kk);
                    Xk && (ek = Fe(Ck, Xk), !ek && Xk.includes(".css")) && (ek = Fe(Ck, window.location.origin + "/" + Xk.replace(window.location.href, "")))
                  }
                  let Xk = null;
                  ek && (ke(ek) ? Lk > 0 && (Ik.push(kk), tk += 1) : Xk = de(ek)), Xk && (delete Uk.rel, delete Uk.href, Uk._cssText = Xk)
                }
                var lk;
                if ("style" === Ak && kk.sheet && !(kk.innerText || Zk.textContent(kk) || "").trim().length) {
                  const ek = Bk((() => de(kk.sheet)));
                  ek && (Uk._cssText = ek)
                }
                if ("input" === Ak || "textarea" === Ak || "select" === Ak) {
                  const ek = kk.value,
                    Ck = kk.checked;
                  "radio" !== Uk.type && "checkbox" !== Uk.type && "submit" !== Uk.type && "button" !== Uk.type && ek ? Uk.value = Ae({
                    element: kk,
                    type: pe(kk),
                    tagName: Ak,
                    value: ek,
                    maskInputOptions: wk,
                    maskInputFn: ik
                  }) : Ck && (Uk.checked = Ck)
                }
                if ("option" === Ak && (kk.selected && !wk.select ? Uk.selected = !0 : delete Uk.selected), "dialog" === Ak && kk.open) {
                  try {
                    Uk.rr_open_mode = kk.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (kk) {
                    Uk.rr_open_mode = "modal", Uk.ph_rr_could_not_detect_modal = !0
                  }
                  yk.add("rr_open_mode")
                }
                if ("canvas" === Ak && uk && !(null == Qk ? void 0 : Qk())) try {
                  if ("2d" === kk.__context)(function(kk) {
                    const ek = kk.getContext("2d");
                    if (!ek) return !0;
                    for (let Ck = 0; kk.width > Ck; Ck += 50)
                      for (let Xk = 0; kk.height > Xk; Xk += 50) {
                        const Sk = ek.getImageData,
                          Tk = le in Sk ? Sk[le] : Sk;
                        let wk;
                        try {
                          wk = Tk.call(ek, Ck, Xk, Math.min(50, kk.width - Ck), Math.min(50, kk.height - Xk))
                        } catch (kk) {
                          return !1
                        }
                        if (new Uint32Array(wk.data.buffer).some((kk => 0 !== kk))) return !1
                      }
                    return !0
                  })(kk) || (Uk.rr_dataURL = kk.toDataURL(Yk.type, Yk.quality));
                  else if (!("__context" in kk)) {
                    const ek = kk.toDataURL(Yk.type, Yk.quality),
                      Xk = Ck.createElement("canvas");
                    Xk.width = kk.width, Xk.height = kk.height, ek !== Xk.toDataURL(Yk.type, Yk.quality) && (Uk.rr_dataURL = ek)
                  }
                } catch (kk) {
                  "SecurityError" === (null == (lk = kk) ? void 0 : lk.name) ? he || (he = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", lk)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", lk)
                }
                let pk, nk = !1;
                if ("img" === Ak && dk) {
                  be || (be = Ck.createElement("canvas"), re = be.getContext("2d"));
                  const ek = kk,
                    Xk = ek.currentSrc || ek.getAttribute("src") || "<unknown-src>",
                    Sk = ek.crossOrigin,
                    Tk = (ek, Ck) => nk ? Re({
                      element: kk,
                      name: ek,
                      value: Ck,
                      maskAllElementAttributes: Gk,
                      maskAttributeFn: Vk
                    }) : Ck,
                    wk = () => {
                      Ne(ek, "load", wk);
                      try {
                        be.width = ek.naturalWidth, be.height = ek.naturalHeight, re.drawImage(ek, 0, 0);
                        const kk = be.toDataURL(Yk.type, Yk.quality);
                        Uk.rr_dataURL = Tk("rr_dataURL", kk)
                      } catch (kk) {
                        if ("anonymous" !== ek.crossOrigin) return ek.crossOrigin = "anonymous", void(ek.complete && 0 !== ek.naturalWidth ? wk() : ek.addEventListener("load", wk));
                        console.warn(`Cannot inline img src=${Xk}! Error: ${kk}`)
                      }
                      "anonymous" === ek.crossOrigin && (Sk ? Uk.crossOrigin = Tk("crossOrigin", Sk) : ek.removeAttribute("crossorigin"))
                    };
                  ek.complete && 0 !== ek.naturalWidth ? wk() : ek.addEventListener("load", wk)
                }
                if ("audio" === Ak || "video" === Ak) {
                  const ek = Uk;
                  ek.rr_mediaState = kk.paused ? "paused" : "played", yk.add("rr_mediaState"), ek.rr_mediaCurrentTime = kk.currentTime, ek.rr_mediaPlaybackRate = kk.playbackRate, ek.rr_mediaMuted = kk.muted, ek.rr_mediaLoop = kk.loop, ek.rr_mediaVolume = kk.volume
                }
                if (Pk || (kk.scrollLeft && (Uk.rr_scrollLeft = kk.scrollLeft), kk.scrollTop && (Uk.rr_scrollTop = kk.scrollTop)), ck) {
                  var fk, ak, qk;
                  const {
                    width: ek,
                    height: Xk,
                    left: Sk,
                    top: Tk
                  } = kk.getBoundingClientRect(), wk = null === (fk = Ck.defaultView) || void 0 === fk ? void 0 : fk.getComputedStyle(kk);
                  Uk = {
                    class: Uk.class,
                    rr_width: `${ek}px`,
                    rr_height: `${Xk}px`,
                    rr_left: `${Math.floor(Sk+((null===(ak=Ck.defaultView)||void 0===ak?void 0:ak.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Tk+((null===(qk=Ck.defaultView)||void 0===qk?void 0:qk.scrollY)||0))}px`
                  }, yk.add("rr_width"), yk.add("rr_height"), yk.add("rr_left"), yk.add("rr_top"), wk && (Uk.rr_position = wk.position || "static", yk.add("rr_position"), wk.transform && "none" !== wk.transform && (Uk.rr_transform = wk.transform, yk.add("rr_transform")), wk.display && wk.display.startsWith("inline") && (Uk.rr_display = wk.display, yk.add("rr_display")))
                }
                if ("iframe" !== Ak || Jk(Uk.src) || (kk.contentDocument || (Uk.rr_src = Uk.src), delete Uk.src), Gk || Vk)
                  for (const [Kk, Zk] of Object.entries(Uk)) "string" != typeof Zk && null !== Zk || (Uk[Kk] = Re({
                    element: kk,
                    name: Kk,
                    value: Zk,
                    maskAllElementAttributes: Gk,
                    maskAttributeFn: Vk,
                    isGenerated: yk.has(Kk)
                  }));
                nk = !0;
                try {
                  customElements.get(Ak) && (pk = !0)
                } catch (kk) {}
                return {
                  type: Kk.Element,
                  tagName: Ak,
                  attributes: Uk,
                  childNodes: [],
                  isSVG: (bk = kk, Boolean("svg" === bk.tagName || bk.ownerSVGElement) || void 0),
                  needBlock: ck,
                  rootId: xk,
                  isCustom: pk
                };
                var bk
              }(kk, {
                doc: Ck,
                blockClass: Sk,
                blockSelector: Tk,
                inlineStylesheet: ik,
                maskInputOptions: Gk,
                maskInputFn: Yk,
                maskAllElementAttributes: dk,
                maskAttributeFn: uk,
                dataURLOptions: Qk,
                inlineImages: Jk,
                recordCanvas: Pk,
                canvasMaskingConfigured: xk,
                keepIframeSrcFn: ck,
                newlyAddedElement: Ak,
                rootId: yk
              });
            case kk.TEXT_NODE:
              return function(kk, ek) {
                const {
                  needsMask: Ck,
                  maskTextFn: Xk,
                  rootId: Sk
                } = ek, Tk = Zk.parentNode(kk), wk = Tk && Tk.tagName;
                let ik = Zk.textContent(kk);
                const Gk = "STYLE" === wk || void 0,
                  Vk = "SCRIPT" === wk || void 0;
                if (Gk && ik) {
                  try {
                    var Yk;
                    if (kk.nextSibling || kk.previousSibling);
                    else if (ke(Tk.sheet));
                    else if (null === (Yk = Tk.sheet) || void 0 === Yk ? void 0 : Yk.cssRules) {
                      const kk = de(Tk.sheet);
                      kk && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(kk) && (ik = kk)
                    }
                  } catch (ek) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ek}`, kk)
                  }
                  ik = qe(ik, te(ek.doc))
                }
                return Vk && (ik = "SCRIPT_PLACEHOLDER"), !Gk && !Vk && ik && Ck && (ik = Xk ? Xk(ik, Zk.parentElement(kk)) : ik.replace(/[\S]/g, "*")), {
                  type: Kk.Text,
                  textContent: ik || "",
                  isStyle: Gk,
                  rootId: Sk
                }
              }(kk, {
                doc: Ck,
                needsMask: wk,
                maskTextFn: Vk,
                rootId: yk
              });
            case kk.CDATA_SECTION_NODE:
              return {
                type: Kk.CDATA, textContent: "", rootId: yk
              };
            case kk.COMMENT_NODE:
              return {
                type: Kk.Comment, textContent: Zk.textContent(kk) || "", rootId: yk
              };
            default:
              return !1
          }
        }(kk, {
          doc: Ck,
          mirror: Xk,
          blockClass: Sk,
          blockSelector: Tk,
          needsMask: Mk,
          inlineStylesheet: Vk,
          maskInputOptions: Yk,
          maskTextFn: dk,
          maskInputFn: uk,
          maskAllElementAttributes: Qk,
          maskAttributeFn: Jk,
          dataURLOptions: xk,
          inlineImages: ck,
          recordCanvas: Ak,
          canvasMaskingConfigured: yk,
          keepIframeSrcFn: ak,
          newlyAddedElement: qk
        });
        if (!zk) return console.warn(kk, "not serialized"), null;
        let hk;
        hk = Xk.hasNode(kk) ? Xk.getId(kk) : function(kk, ek) {
          if (ek.comment && kk.type === Kk.Comment) return !0;
          if (kk.type === Kk.Element) {
            if (ek.script && ("script" === kk.tagName || "link" === kk.tagName && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === kk.tagName && "prefetch" === kk.attributes.rel && "string" == typeof kk.attributes.href && "js" === function(kk) {
                var ek;
                let Ck;
                try {
                  Ck = new URL(kk, window.location.href)
                } catch (kk) {
                  return null
                }
                const Xk = Ck.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (ek = null == Xk ? void 0 : Xk[1]) && void 0 !== ek ? ek : null
              }(kk.attributes.href))) return !0;
            if (ek.headFavicon && ("link" === kk.tagName && "shortcut icon" === kk.attributes.rel || "meta" === kk.tagName && (kC(kk.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === kC(kk.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(kC(kk.attributes.rel))))) return !0;
            if ("meta" === kk.tagName) {
              if (ek.headMetaDescKeywords && kC(kk.attributes.name).match(/^description|keywords$/)) return !0;
              if (ek.headMetaSocial && (kC(kk.attributes.property).match(/^(og|twitter|fb):/) || kC(kk.attributes.name).match(/^(og|twitter):/) || "pinterest" === kC(kk.attributes.name))) return !0;
              if (ek.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(kC(kk.attributes.name))) return !0;
              if (ek.headMetaHttpEquiv && void 0 !== kk.attributes["http-equiv"]) return !0;
              if (ek.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(kC(kk.attributes.name)) || kC(kk.attributes.property).match(/^article:/) || kC(kk.attributes.property).match(/^product:/))) return !0;
              if (ek.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(kC(kk.attributes.name))) return !0
            }
          }
          return !1
        }(zk, Pk) || !jk && zk.type === Kk.Text && !zk.isStyle && !zk.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ze();
        const Ek = Object.assign(zk, {
          id: hk
        });
        if (Xk.add(kk, Ek), -2 === hk) return null;
        Uk && Uk(kk);
        let sk = !Gk;
        if (Ek.type === Kk.Element) {
          sk = sk && !Ek.needBlock, delete Ek.needBlock;
          const ek = Zk.shadowRoot(kk);
          ek && ie(ek) && (Ek.isShadowHost = !0)
        }
        if ((Ek.type === Kk.Document || Ek.type === Kk.Element) && sk) {
          Pk.headWhitespace && Ek.type === Kk.Element && "head" === Ek.tagName && (jk = !1);
          const ek = {
            doc: Ck,
            mirror: Xk,
            blockClass: Sk,
            blockSelector: Tk,
            needsMask: Mk,
            maskTextClass: wk,
            maskTextSelector: ik,
            skipChild: Gk,
            inlineStylesheet: Vk,
            maskInputOptions: Yk,
            maskTextFn: dk,
            maskInputFn: uk,
            maskAllElementAttributes: Qk,
            maskAttributeFn: Jk,
            slimDOMOptions: Pk,
            dataURLOptions: xk,
            inlineImages: ck,
            recordCanvas: Ak,
            canvasMaskingConfigured: yk,
            preserveWhiteSpace: jk,
            onSerialize: Uk,
            onIframeLoad: Rk,
            iframeLoadTimeout: lk,
            onIframeListenerRegistered: pk,
            onStylesheetLoad: nk,
            stylesheetLoadTimeout: fk,
            keepIframeSrcFn: ak,
            depth: bk + 1,
            maxDepth: rk
          };
          if (Ek.type === Kk.Element && "textarea" === Ek.tagName && void 0 !== Ek.attributes.value);
          else
            for (const Ck of Array.from(Zk.childNodes(kk))) {
              const kk = XC(Ck, ek);
              kk && Ek.childNodes.push(kk)
            }
          let qk = null;
          if (Te(kk) && (qk = Zk.shadowRoot(kk)))
            for (const kk of Array.from(Zk.childNodes(qk))) {
              const Ck = XC(kk, ek);
              Ck && (ie(qk) && (Ck.isShadow = !0), Ek.childNodes.push(Ck))
            }
        }
        const Wk = Zk.parentNode(kk);
        if (Wk && we(Wk) && ie(Wk) && (Ek.isShadow = !0), Ek.type === Kk.Element && "iframe" === Ek.tagName) {
          const ek = function(kk, ek, Ck) {
            const Xk = () => {},
              Sk = kk.contentWindow;
            if (!Sk) return Xk;
            let Tk;
            try {
              Tk = Sk.document.readyState
            } catch (kk) {
              return Xk
            }
            const wk = () => ek();
            if ("complete" !== Tk) {
              let Xk = !1,
                Sk = null;
              const Tk = () => {
                  Xk || (Xk = !0, null !== Sk && (clearTimeout(Sk), Sk = null), Ne(kk, "load", ik), kk.addEventListener("load", wk), ek())
                },
                ik = () => Tk();
              return Sk = setTimeout(Tk, Ck), kk.addEventListener("load", ik), () => {
                null !== Sk && (clearTimeout(Sk), Sk = null), Xk ? Ne(kk, "load", wk) : (Xk = !0, Ne(kk, "load", ik))
              }
            }
            const ik = "about:blank";
            let Gk;
            try {
              Gk = Sk.location.href
            } catch (kk) {
              return Xk
            }
            if (Gk !== ik || kk.src === ik || "" === kk.src) {
              const Ck = setTimeout(ek, 0);
              return kk.addEventListener("load", wk), () => {
                clearTimeout(Ck), Ne(kk, "load", wk)
              }
            }
            return kk.addEventListener("load", wk), () => {
              Ne(kk, "load", wk)
            }
          }(kk, (() => {
            const ek = kk.contentDocument;
            if (ek && Rk) {
              const Ck = XC(ek, {
                doc: ek,
                mirror: Xk,
                blockClass: Sk,
                blockSelector: Tk,
                needsMask: Mk,
                maskTextClass: wk,
                maskTextSelector: ik,
                skipChild: !1,
                inlineStylesheet: Vk,
                maskInputOptions: Yk,
                maskTextFn: dk,
                maskInputFn: uk,
                maskAllElementAttributes: Qk,
                maskAttributeFn: Jk,
                slimDOMOptions: Pk,
                dataURLOptions: xk,
                inlineImages: ck,
                recordCanvas: Ak,
                canvasMaskingConfigured: yk,
                preserveWhiteSpace: jk,
                onSerialize: Uk,
                onIframeLoad: Rk,
                iframeLoadTimeout: lk,
                onIframeListenerRegistered: pk,
                onStylesheetLoad: nk,
                stylesheetLoadTimeout: fk,
                keepIframeSrcFn: ak,
                depth: bk + 1,
                maxDepth: rk
              });
              Ck && Rk(kk, Ck)
            }
          }), lk);
          null == pk || pk(kk, ek)
        }
        return Ek.type === Kk.Element && "link" === Ek.tagName && me(Ek.attributes.rel) && function(ek, Gk, Kk) {
          if (Be.has(ek)) return;
          let pk;
          try {
            pk = ek.sheet
          } catch (kk) {
            return
          }
          if (pk) return;
          const Zk = new AbortController;
          let qk = !1;
          const Lk = () => {
              if (!qk) {
                qk = !0;
                try {
                  (() => {
                    if (nk) {
                      const ek = XC(kk, {
                        doc: Ck,
                        mirror: Xk,
                        blockClass: Sk,
                        blockSelector: Tk,
                        needsMask: Mk,
                        maskTextClass: wk,
                        maskTextSelector: ik,
                        skipChild: !1,
                        inlineStylesheet: Vk,
                        maskInputOptions: Yk,
                        maskTextFn: dk,
                        maskInputFn: uk,
                        maskAllElementAttributes: Qk,
                        maskAttributeFn: Jk,
                        slimDOMOptions: Pk,
                        dataURLOptions: xk,
                        inlineImages: ck,
                        recordCanvas: Ak,
                        canvasMaskingConfigured: yk,
                        preserveWhiteSpace: jk,
                        onSerialize: Uk,
                        onIframeLoad: Rk,
                        iframeLoadTimeout: lk,
                        onStylesheetLoad: nk,
                        stylesheetLoadTimeout: fk,
                        keepIframeSrcFn: ak,
                        depth: bk,
                        maxDepth: rk
                      });
                      ek && nk(kk, ek)
                    }
                  })()
                } finally {
                  Be.delete(ek), Zk.abort()
                }
              }
            },
            zk = setTimeout(Lk, Kk);
          Zk.signal.addEventListener("abort", (() => clearTimeout(zk)), {
            once: !0
          }), ek.addEventListener("load", Lk, {
            signal: Zk.signal,
            once: !0
          }), Be.set(ek, Zk)
        }(kk, 0, fk), Ek
      }

      function SC(kk) {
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
      var oC = class kk {
        constructor() {
          oe(this, "parentElement", null), oe(this, "parentNode", null), oe(this, "ownerDocument", void 0), oe(this, "firstChild", null), oe(this, "lastChild", null), oe(this, "previousSibling", null), oe(this, "nextSibling", null), oe(this, "ELEMENT_NODE", 1), oe(this, "TEXT_NODE", 3), oe(this, "nodeType", void 0), oe(this, "nodeName", void 0), oe(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const kk = [];
          let ek = this.firstChild;
          for (; ek;) kk.push(ek), ek = ek.nextSibling;
          return kk
        }
        contains(ek) {
          if (!(ek instanceof kk)) return !1;
          if (ek.ownerDocument !== this.ownerDocument) return !1;
          if (ek === this) return !0;
          for (; ek.parentNode;) {
            if (ek.parentNode === this) return !0;
            ek = ek.parentNode
          }
          return !1
        }
        appendChild(kk) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(kk, ek) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(kk) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function TC(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Xk = {
          capture: !0,
          passive: !0
        };
        return Ck.addEventListener(kk, ek, Xk), () => wC(Ck, kk, ek, Xk)
      }

      function wC(kk, ek, Ck, Xk) {
        iC((() => {
          const Sk = kk.removeEventListener;
          "function" == typeof Sk && (void 0 !== Xk ? Sk.call(kk, ek, Ck, Xk) : Sk.call(kk, ek, Ck))
        }))
      }

      function iC(kk) {
        try {
          kk()
        } catch (kk) {
          if (!(kk instanceof DOMException && "SecurityError" === kk.name)) throw kk
        }
      }

      function GC(kk) {
        kk.forEach((kk => {
          if ("function" == typeof kk) try {
            kk()
          } catch (kk) {}
        }))
      }
      var VC = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        YC = {
          map: {},
          getId: () => (console.warn(VC), -1),
          getNode: () => (console.warn(VC), null),
          removeNodeFromMap() {
            console.warn(VC)
          },
          has: () => (console.warn(VC), !1),
          reset() {
            console.warn(VC)
          }
        };

      function dC(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Xk = null,
          Sk = 0;
        return function() {
          for (var Tk = arguments.length, wk = new Array(Tk), ik = 0; ik < Tk; ik++) wk[ik] = arguments[ik];
          const Gk = Date.now();
          Sk || !1 !== Ck.leading || (Sk = Gk);
          const Vk = ek - (Gk - Sk),
            Yk = this;
          0 >= Vk || Vk > ek ? (Xk && (clearTimeout(Xk), Xk = null), Sk = Gk, kk.apply(Yk, wk)) : Xk || !1 === Ck.trailing || (Xk = setTimeout((() => {
            Sk = !1 === Ck.leading ? 0 : Date.now(), Xk = null, kk.apply(Yk, wk)
          }), Vk))
        }
      }

      function uC(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Tk = Sk.Object.getOwnPropertyDescriptor(kk, ek),
          wk = () => uC(kk, ek, Tk || {}, !0);
        if (Xk) return Sk.Object.defineProperty(kk, ek, Ck), wk;
        const ik = function(kk) {
          let ek = "function" == typeof kk.setTimeout ? kk.setTimeout : void 0;
          try {
            var Ck, Xk;
            const Sk = null === (Ck = kk.Zone) || void 0 === Ck || null === (Xk = Ck.__symbol__) || void 0 === Xk ? void 0 : Xk.call(Ck, "setTimeout"),
              Tk = Sk ? kk[Sk] : void 0;
            "function" == typeof Tk && (ek = Tk)
          } catch (kk) {}
          if (!ek) return () => {};
          const Sk = ek;
          return ek => {
            try {
              Sk.call(kk, ek, 0)
            } catch (kk) {}
          }
        }(Sk);
        return Sk.Object.defineProperty(kk, ek, {
          set(kk) {
            if (ik((() => {
                try {
                  Ck.set.call(this, kk)
                } catch (kk) {}
              })), Tk && Tk.set) {
              if (Tk.get) try {
                Tk.get.call(this)
              } catch (kk) {
                return
              }
              Tk.set.call(this, kk)
            }
          }
        }), wk
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (YC = new Proxy(YC, {
        get: (kk, ek, Ck) => ("map" === ek && console.warn(VC), Reflect.get(kk, ek, Ck))
      }));
      var KC = Date.now;

      function QC(kk) {
        var ek, Ck, Xk, Sk;
        const Tk = kk.document;
        return {
          left: Tk.scrollingElement ? Tk.scrollingElement.scrollLeft : void 0 !== kk.pageXOffset ? kk.pageXOffset : Tk.documentElement.scrollLeft || (null == Tk ? void 0 : Tk.body) && (null === (ek = Zk.parentElement(Tk.body)) || void 0 === ek ? void 0 : ek.scrollLeft) || (null == Tk || null === (Ck = Tk.body) || void 0 === Ck ? void 0 : Ck.scrollLeft) || 0,
          top: Tk.scrollingElement ? Tk.scrollingElement.scrollTop : void 0 !== kk.pageYOffset ? kk.pageYOffset : (null == Tk ? void 0 : Tk.documentElement.scrollTop) || (null == Tk ? void 0 : Tk.body) && (null === (Xk = Zk.parentElement(Tk.body)) || void 0 === Xk ? void 0 : Xk.scrollTop) || (null == Tk || null === (Sk = Tk.body) || void 0 === Sk ? void 0 : Sk.scrollTop) || 0
        }
      }

      function JC() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function PC() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function xC(kk) {
        return kk ? kk.nodeType === kk.ELEMENT_NODE ? kk : Zk.parentElement(kk) : null
      }

      function cC(kk, ek, Ck, Xk) {
        if (!kk) return !1;
        const Sk = xC(kk);
        if (!Sk) return !1;
        try {
          if ("string" == typeof ek) {
            if (Sk.classList.contains(ek)) return !0;
            if (Xk && null !== Sk.closest("." + ek)) return !0
          } else if (Oe(Sk, ek, Xk)) return !0
        } catch (kk) {}
        if (Ck) {
          if (Sk.matches(Ck)) return !0;
          if (Xk && null !== Sk.closest(Ck)) return !0
        }
        return !1
      }

      function AC(kk, ek, Ck) {
        return !("TITLE" !== kk.tagName || !Ck.headTitleMutations) || -2 === ek.getId(kk)
      }

      function yC(kk, ek) {
        if (we(kk)) return !1;
        const Ck = ek.getId(kk);
        if (!ek.has(Ck)) return !0;
        const Xk = Zk.parentNode(kk);
        return (!Xk || Xk.nodeType !== kk.DOCUMENT_NODE) && (!Xk || yC(Xk, ek))
      }

      function UC(kk) {
        return Boolean(kk.changedTouches)
      }

      function RC(kk, ek) {
        return Boolean("IFRAME" === kk.nodeName && ek.getMeta(kk))
      }

      function lC(kk, ek) {
        return Boolean("LINK" === kk.nodeName && kk.nodeType === kk.ELEMENT_NODE && kk.getAttribute && "stylesheet" === kk.getAttribute("rel") && ek.getMeta(kk))
      }

      function pC(kk) {
        return !!kk && (kk instanceof oC && "shadowRoot" in kk ? Boolean(kk.shadowRoot) : Boolean(Zk.shadowRoot(kk)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (KC = () => (new Date).getTime());
      var nC = class {
        constructor() {
          oe(this, "id", 1), oe(this, "styleIDMap", new WeakMap), oe(this, "idStyleMap", new Map)
        }
        getId(kk) {
          var ek;
          return null !== (ek = this.styleIDMap.get(kk)) && void 0 !== ek ? ek : -1
        }
        has(kk) {
          return this.styleIDMap.has(kk)
        }
        add(kk, ek) {
          if (this.has(kk)) return this.getId(kk);
          let Ck;
          return Ck = void 0 === ek ? this.id++ : ek, this.styleIDMap.set(kk, Ck), this.idStyleMap.set(Ck, kk), Ck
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

      function fC(kk) {
        var ek;
        let Ck = null;
        return "getRootNode" in kk && (null === (ek = Zk.getRootNode(kk)) || void 0 === ek ? void 0 : ek.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Zk.host(Zk.getRootNode(kk)) && (Ck = Zk.host(Zk.getRootNode(kk))), Ck
      }

      function ZC(kk) {
        const ek = kk.ownerDocument;
        if (!ek) return !1;
        if (Zk.contains(ek, kk)) return !0;
        const Ck = Zk.isConnected(kk);
        return "boolean" == typeof Ck ? Ck : function(kk) {
          const ek = kk.ownerDocument;
          if (!ek) return !1;
          const Ck = function(kk) {
            let ek, Ck = kk;
            for (; ek = fC(Ck);) Ck = ek;
            return Ck
          }(kk);
          return Zk.contains(ek, Ck)
        }(kk)
      }

      function aC(kk) {
        return "__ln" in kk
      }
      var qC, bC = class {
          constructor() {
            oe(this, "length", 0), oe(this, "head", null), oe(this, "tail", null)
          }
          get(kk) {
            if (kk >= this.length) throw new Error("Position outside of list range");
            let ek = this.head;
            for (let Ck = 0; kk > Ck; Ck++) ek = (null == ek ? void 0 : ek.next) || null;
            return ek
          }
          addNode(kk) {
            const ek = {
              value: kk,
              previous: null,
              next: null
            };
            if (kk.__ln = ek, kk.previousSibling && aC(kk.previousSibling)) {
              const Ck = kk.previousSibling.__ln.next;
              ek.next = Ck, ek.previous = kk.previousSibling.__ln, kk.previousSibling.__ln.next = ek, Ck && (Ck.previous = ek)
            } else if (kk.nextSibling && aC(kk.nextSibling) && kk.nextSibling.__ln.previous) {
              const Ck = kk.nextSibling.__ln.previous;
              ek.previous = Ck, ek.next = kk.nextSibling.__ln, kk.nextSibling.__ln.previous = ek, Ck && (Ck.next = ek)
            } else this.head && (this.head.previous = ek), ek.next = this.head, this.head = ek;
            null === ek.next && (this.tail = ek), this.length++
          }
          removeNode(kk) {
            const ek = kk.__ln;
            this.head && (ek.previous ? (ek.previous.next = ek.next, ek.next ? ek.next.previous = ek.previous : this.tail = ek.previous) : (this.head = ek.next, this.head ? this.head.previous = null : this.tail = null), kk.__ln && delete kk.__ln, this.length--)
          }
        },
        rC = (kk, ek) => `${kk}@${ek}`,
        MC = class {
          constructor() {
            oe(this, "frozen", !1), oe(this, "locked", !1), oe(this, "texts", []), oe(this, "attributes", []), oe(this, "attributeMap", new WeakMap), oe(this, "generatedAttributes", new WeakMap), oe(this, "removes", []), oe(this, "mapRemoves", new Set), oe(this, "movedMap", {}), oe(this, "addedSet", new Set), oe(this, "movedSet", new Set), oe(this, "droppedSet", new Set), oe(this, "removesSubTreeCache", new Set), oe(this, "mutationCb", void 0), oe(this, "blockClass", void 0), oe(this, "blockSelector", void 0), oe(this, "maskTextClass", void 0), oe(this, "maskTextSelector", void 0), oe(this, "inlineStylesheet", void 0), oe(this, "maskInputOptions", void 0), oe(this, "maskTextFn", void 0), oe(this, "maskInputFn", void 0), oe(this, "maskAllElementAttributes", void 0), oe(this, "maskAttributeFn", void 0), oe(this, "keepIframeSrcFn", void 0), oe(this, "recordCanvas", void 0), oe(this, "canvasMaskingConfigured", void 0), oe(this, "inlineImages", void 0), oe(this, "slimDOMOptions", void 0), oe(this, "dataURLOptions", void 0), oe(this, "doc", void 0), oe(this, "mirror", void 0), oe(this, "iframeManager", void 0), oe(this, "stylesheetManager", void 0), oe(this, "shadowDomManager", void 0), oe(this, "canvasManager", void 0), oe(this, "processedNodeManager", void 0), oe(this, "unattachedDoc", void 0), oe(this, "canvasManagerReleased", !1), oe(this, "processMutations", (kk => {
              kk.forEach(this.processMutation), this.emit()
            })), oe(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const kk = ak(),
                ek = Mk();
              try {
                this.processBufferedMutations()
              } finally {
                Ck = ak() - kk, Xk = ek, Lk > 0 || jk(Ck, null != Xk ? Xk : qk) || Ck > Hk.slowestBatchMs && (Hk.slowestBatchMs = Ck)
              }
              var Ck, Xk
            })), oe(this, "processBufferedMutations", (() => {
              const kk = [],
                ek = new Set,
                Ck = new bC,
                Xk = kk => {
                  let ek = kk,
                    Ck = -2;
                  for (; - 2 === Ck;) ek = ek && ek.nextSibling, Ck = ek && this.mirror.getId(ek);
                  return Ck
                };
              let Sk;
              const Tk = Tk => {
                var wk;
                const ik = Zk.parentNode(Tk);
                if (!ik || !ZC(Tk) || "TEXTAREA" === ik.tagName) return;
                if (this.isBlockedAtEmission(ik)) return;
                const Gk = we(ik) ? this.mirror.getId(fC(Tk)) : this.mirror.getId(ik),
                  Vk = Xk(Tk);
                if (-1 === Gk || -1 === Vk) return Ck.addNode(Tk);
                null !== (wk = Sk) && void 0 !== wk || (Sk = {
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
                    RC(kk, this.mirror) && this.iframeManager.addIframe(kk), lC(kk, this.mirror) && this.stylesheetManager.trackLinkElement(kk), pC(kk) && !cC(kk, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Zk.shadowRoot(kk), this.doc)
                  },
                  onIframeLoad: (kk, ek) => {
                    this.iframeManager.attachIframe(kk, ek), this.shadowDomManager.observeAttachShadow(kk)
                  },
                  onIframeListenerRegistered: (kk, ek) => {
                    this.iframeManager.registerLoadListenerDisposer(kk, ek)
                  },
                  onStylesheetLoad: (kk, ek) => {
                    this.stylesheetManager.attachLinkElement(kk, ek)
                  }
                });
                const Yk = XC(Tk, Sk);
                Yk && (kk.push({
                  parentId: Gk,
                  nextId: Vk,
                  node: Yk
                }), ek.add(Yk.id))
              };
              for (const Gk of this.mapRemoves) this.mapRemoves.delete(Gk), this.mirror.removeNodeFromMap(Gk);
              for (const Gk of this.movedSet) LC(this.removesSubTreeCache, Gk) && !this.movedSet.has(Zk.parentNode(Gk)) || Tk(Gk);
              for (const Gk of this.addedSet) zC(this.droppedSet, Gk) || LC(this.removesSubTreeCache, Gk) ? zC(this.movedSet, Gk) ? Tk(Gk) : this.droppedSet.add(Gk) : Tk(Gk);
              let wk = null;
              for (; Ck.length;) {
                let kk = null;
                if (wk) {
                  const ek = this.mirror.getId(Zk.parentNode(wk.value)),
                    Ck = Xk(wk.value); - 1 !== ek && -1 !== Ck && (kk = wk)
                }
                if (!kk) {
                  let ek = Ck.tail;
                  for (; ek;) {
                    const Ck = ek;
                    if (ek = ek.previous, Ck) {
                      const ek = this.mirror.getId(Zk.parentNode(Ck.value));
                      if (-1 === Xk(Ck.value)) continue;
                      if (-1 !== ek) {
                        kk = Ck;
                        break
                      } {
                        const ek = Zk.parentNode(Ck.value);
                        if (ek && ek.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Xk = Zk.host(ek);
                          if (-1 !== this.mirror.getId(Xk)) {
                            kk = Ck;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!kk) {
                  for (; Ck.head;) Ck.removeNode(Ck.head.value);
                  break
                }
                wk = kk.previous, Ck.removeNode(kk.value), Tk(kk.value)
              }
              const ik = {
                texts: this.texts.filter((kk => !this.isBlockedAtEmission(kk.node))).map((kk => {
                  const ek = kk.node,
                    Ck = Zk.parentNode(ek);
                  return Ck && "TEXTAREA" === Ck.tagName && this.genTextAreaValueMutation(Ck), {
                    id: this.mirror.getId(ek),
                    value: kk.value
                  }
                })).filter((kk => !ek.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
                attributes: this.attributes.filter((kk => !this.isBlockedAtEmission(kk.node))).map((kk => {
                  const {
                    attributes: ek
                  } = kk;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof ek.style) {
                    const Ck = JSON.stringify(kk.styleDiff),
                      Xk = JSON.stringify(kk._unchangedStyles);
                    ek.style.length > Ck.length && (Ck + Xk).split("var(").length === ek.style.split("var(").length && (ek.style = kk.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Xk, Sk] of Object.entries(ek))
                      if ("string" == typeof Sk || null === Sk) {
                        var Ck;
                        ek[Xk] = Re({
                          element: kk.node,
                          name: Xk,
                          value: Sk,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Ck = this.generatedAttributes.get(kk.node)) || void 0 === Ck ? void 0 : Ck.has(Xk)
                        })
                      } return {
                    id: this.mirror.getId(kk.node),
                    attributes: ek
                  }
                })).filter((kk => !ek.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
                removes: this.removes,
                adds: kk
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (ik.texts.length || ik.attributes.length || ik.removes.length || ik.adds.length) && this.mutationCb(ik)
            })), oe(this, "bufferBelongsToIframe", (kk => this.doc === kk.contentDocument)), oe(this, "genTextAreaValueMutation", (kk => {
              let ek = this.attributeMap.get(kk);
              ek || (ek = {
                node: kk,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(ek), this.attributeMap.set(kk, ek));
              const Ck = Array.from(Zk.childNodes(kk), (kk => Zk.textContent(kk) || "")).join("");
              ek.attributes.value = Ae({
                element: kk,
                maskInputOptions: this.maskInputOptions,
                tagName: kk.tagName,
                type: pe(kk),
                value: Ck,
                maskInputFn: this.maskInputFn
              })
            })), oe(this, "processMutation", (kk => {
              if (!AC(kk.target, this.mirror, this.slimDOMOptions)) switch (kk.type) {
                case "characterData": {
                  const ek = Zk.textContent(kk.target);
                  cC(kk.target, this.blockClass, this.blockSelector, !1) || ek === kk.oldValue || this.texts.push({
                    value: ge(kk.target, this.maskTextClass, this.maskTextSelector, !0) && ek ? this.maskTextFn ? this.maskTextFn(ek, xC(kk.target)) : ek.replace(/[\S]/g, "*") : ek,
                    node: kk.target
                  });
                  break
                }
                case "attributes": {
                  var ek;
                  const Xk = kk.target,
                    Sk = ye(Xk.tagName),
                    Tk = kk.attributeName,
                    wk = null !== (ek = kk.attributeNamespace) && void 0 !== ek ? ek : null;
                  let ik = function(kk, ek, Ck) {
                      if (!Ck) return ek;
                      const Xk = kk.getAttributeNodeNS(Ck, ek);
                      if (Xk) return Xk.name;
                      if ("http://www.w3.org/1999/xlink" === Ck) return `xlink:${ek}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Ck) return `xml:${ek}`;
                      if ("http://www.w3.org/2000/xmlns/" === Ck) return "xmlns" === ek ? ek : `xmlns:${ek}`;
                      const Sk = kk.lookupPrefix(Ck);
                      return Sk ? `${Sk}:${ek}` : ek
                    }(Xk, Tk, wk),
                    Gk = wk ? Xk.getAttributeNS(wk, Tk) : kk.target.getAttribute(Tk);
                  if ("value" === ik) {
                    const kk = Xk,
                      ek = pe(kk);
                    Gk = Ae({
                      element: kk,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Xk.tagName,
                      type: ek,
                      value: Gk,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (cC(kk.target, this.blockClass, this.blockSelector, !1) || Gk === kk.oldValue) return;
                  let Vk = this.attributeMap.get(kk.target);
                  const Yk = "iframe" === Sk && "src" === ik;
                  if (Yk && !this.keepIframeSrcFn(Gk) && Xk.contentDocument) return;
                  if ("type" === ik && "input" === Sk && "password" === (kk.oldValue || "").toLowerCase() && Xk.setAttribute("data-rr-is-password", "true"), !ve(Sk, ik)) {
                    var Ck;
                    Vk || (Vk = {
                      node: kk.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Vk), this.attributeMap.set(kk.target, Vk));
                    const ek = He(this.doc, Sk, ye(ik), Gk, Xk, this.dataURLOptions);
                    if (Yk && !this.keepIframeSrcFn(Gk) && (ik = "rr_src"), Vk.attributes[ik] = ek, null === (Ck = this.generatedAttributes.get(kk.target)) || void 0 === Ck || Ck.delete(ik), "style" === ik) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (kk) {
                        this.unattachedDoc = this.doc
                      }
                      const ek = this.unattachedDoc.createElement("span"),
                        Ck = Xk.style;
                      kk.oldValue && (ek.style.cssText = kk.oldValue);
                      for (const kk of Array.from(Ck)) {
                        const Xk = Ck.getPropertyValue(kk),
                          Sk = Ck.getPropertyPriority(kk);
                        Xk !== ek.style.getPropertyValue(kk) || Sk !== ek.style.getPropertyPriority(kk) ? Vk.styleDiff[kk] = "" === Sk ? Xk : [Xk, Sk] : Vk._unchangedStyles[kk] = [Xk, Sk]
                      }
                      for (const kk of Array.from(ek.style)) "" === Ck.getPropertyValue(kk) && (Vk.styleDiff[kk] = !1)
                    } else if ("open" === ik && "dialog" === Sk) {
                      Vk.attributes.rr_open_mode = Xk.matches("dialog:modal") ? "modal" : "non-modal";
                      let ek = this.generatedAttributes.get(kk.target);
                      ek || (ek = new Set, this.generatedAttributes.set(kk.target, ek)), ek.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (cC(kk.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === kk.target.tagName) return void this.genTextAreaValueMutation(kk.target);
                  kk.addedNodes.forEach((ek => this.genAdds(ek, kk.target))), kk.removedNodes.forEach((ek => {
                    const Ck = this.mirror.getId(ek),
                      Xk = we(kk.target) ? this.mirror.getId(Zk.host(kk.target)) : this.mirror.getId(kk.target);
                    cC(kk.target, this.blockClass, this.blockSelector, !1) || AC(ek, this.mirror, this.slimDOMOptions) || ! function(kk, ek) {
                      return -1 !== ek.getId(kk)
                    }(ek, this.mirror) || (this.addedSet.has(ek) ? (jC(this.addedSet, ek), this.droppedSet.add(ek)) : this.addedSet.has(kk.target) && -1 === Ck || yC(kk.target, this.mirror) || (this.movedSet.has(ek) && this.movedMap[rC(Ck, Xk)] ? jC(this.movedSet, ek) : (this.removes.push({
                      parentId: Xk,
                      id: Ck,
                      isShadow: !(!we(kk.target) || !ie(kk.target)) || void 0
                    }), function(kk, ek) {
                      const Ck = [kk];
                      for (; Ck.length;) {
                        const kk = Ck.pop();
                        ek.has(kk) || (ek.add(kk), Zk.childNodes(kk).forEach((kk => Ck.push(kk))))
                      }
                    }(ek, this.removesSubTreeCache))), this.mapRemoves.add(ek))
                  }))
              }
            })), oe(this, "genAdds", ((kk, ek) => {
              if (!this.processedNodeManager.inOtherBuffer(kk, this)) {
                if (this.addedSet.has(kk)) return this.addedSet.delete(kk), void this.addedSet.add(kk);
                if (!this.movedSet.has(kk)) {
                  if (this.mirror.hasNode(kk)) {
                    if (AC(kk, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(kk);
                    let Ck = null;
                    ek && this.mirror.hasNode(ek) && (Ck = this.mirror.getId(ek)), Ck && -1 !== Ck && (this.movedMap[rC(this.mirror.getId(kk), Ck)] = !0)
                  } else this.addedSet.add(kk), this.droppedSet.delete(kk);
                  if (!cC(kk, this.blockClass, this.blockSelector, !1)) {
                    if (kk.nodeType === kk.TEXT_NODE) return;
                    const ek = Zk.childNodes(kk);
                    for (let kk = 0, Ck = ek.length; Ck > kk; kk++) {
                      const Ck = ek[kk];
                      Ck && this.genAdds(Ck)
                    }
                    if (pC(kk)) {
                      const ek = Zk.childNodes(Zk.shadowRoot(kk));
                      for (let Ck = 0, Xk = ek.length; Xk > Ck; Ck++) {
                        const Xk = ek[Ck];
                        Xk && (this.processedNodeManager.add(Xk, this), this.genAdds(Xk, kk))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(kk) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ek => {
              this[ek] = kk[ek]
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
            const ek = this.blockClass,
              Ck = ek && "string" != typeof ek && (ek.global || ek.sticky) ? new RegExp(ek) : null;
            for (; kk;) {
              if (Ck && (Ck.lastIndex = 0), cC(kk, Ck || ek, this.blockSelector, !0)) return !0;
              const Xk = "getRootNode" in kk ? Zk.getRootNode(kk) : null;
              kk = (null == Xk ? void 0 : Xk.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Zk.host(Xk) : null
            }
            return !1
          }
        };

      function jC(kk, ek) {
        const Ck = [ek];
        for (; Ck.length;) {
          const ek = Ck.pop();
          if (kk.delete(ek), ek.nodeType === ek.TEXT_NODE) continue;
          const Xk = Zk.childNodes(ek);
          for (let kk = 0, Sk = Xk.length; Sk > kk; kk++) {
            const ek = Xk[kk];
            ek && Ck.push(ek)
          }
        }
      }

      function LC(kk, ek, Ck) {
        return 0 !== kk.size && function(kk, ek) {
          const Ck = Zk.parentNode(ek);
          return !!Ck && kk.has(Ck)
        }(kk, ek)
      }

      function zC(kk, ek) {
        if (0 === kk.size) return !1;
        let Ck = Zk.parentNode(ek);
        for (; Ck;) {
          if (kk.has(Ck)) return !0;
          Ck = Zk.parentNode(Ck)
        }
        return !1
      }
      var hC = function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return qC ? function() {
            try {
              return kk(...arguments)
            } catch (kk) {
              if (qC && !0 === qC(kk, ek)) return;
              throw kk
            }
          } : kk
        },
        DC = [];

      function EC(kk) {
        try {
          if ("composedPath" in kk) {
            const ek = kk.composedPath();
            if (ek.length) return ek[0]
          } else if ("path" in kk && kk.path.length) return kk.path[0]
        } catch (kk) {}
        return kk && kk.target
      }

      function sC(kk, ek) {
        const Ck = new MC;
        let Xk;
        Ck.init(kk);
        try {
          Xk = new(nk())(hC(Ck.processMutations.bind(Ck)));
          const Sk = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return kk.attributeFilter && kk.attributeFilter.length > 0 && (Sk.attributeFilter = kk.attributeFilter), Xk.observe(ek, Sk), DC.push(Ck), {
            observer: Xk,
            buffer: Ck
          }
        } catch (kk) {
          try {
            null == Xk || Xk.disconnect(), Ck.destroy(), Ck.reset()
          } catch (kk) {}
          throw kk
        }
      }

      function IC(kk) {
        let {
          scrollCb: ek,
          doc: Ck,
          mirror: Xk,
          blockClass: Sk,
          blockSelector: Tk,
          sampling: wk
        } = kk;
        const ik = new Map,
          Gk = kk => {
            const wk = EC(kk);
            if (!wk || cC(wk, Sk, Tk, !0)) return;
            const Gk = Xk.getId(wk);
            let Vk, Yk;
            if (wk === Ck && Ck.defaultView) {
              const kk = QC(Ck.defaultView);
              Vk = kk.left, Yk = kk.top
            } else Vk = wk.scrollLeft, Yk = wk.scrollTop;
            const dk = `${Vk},${Yk}`;
            ik.get(Gk) !== dk && (ik.set(Gk, dk), ek({
              id: Gk,
              x: Vk,
              y: Yk
            }))
          },
          Vk = [TC("scroll", hC(dC(hC((kk => Gk(kk))), wk.scroll || 100)), Ck)];
        return "onscrollend" in Ck && Vk.push(TC("scrollend", hC(Gk), Ck)), () => Vk.forEach((kk => kk()))
      }

      function tC(kk, ek) {
        for (let Ck = DC.length - 1; Ck >= 0; Ck--) {
          const Xk = DC[Ck];
          if (!Xk) continue;
          let Sk = Xk.bufferBelongsToIframe(kk);
          !Sk && ek && ek.has(Xk.bufferDoc()) && (Sk = !0), Sk && (Xk.reset(), DC.splice(Ck, 1))
        }
      }
      var WC = ["INPUT", "TEXTAREA", "SELECT"],
        HC = new WeakMap;

      function vC(kk) {
        return function kk(ek, Ck) {
          if (BC("CSSGroupingRule") && ek.parentRule instanceof CSSGroupingRule || BC("CSSMediaRule") && ek.parentRule instanceof CSSMediaRule || BC("CSSSupportsRule") && ek.parentRule instanceof CSSSupportsRule || BC("CSSConditionRule") && ek.parentRule instanceof CSSConditionRule) {
            const Xk = Array.from(ek.parentRule.cssRules).indexOf(ek);
            return Ck.unshift(Xk), kk(ek.parentRule, Ck)
          }
          if (ek.parentStyleSheet) {
            const kk = Array.from(ek.parentStyleSheet.cssRules).indexOf(ek);
            Ck.unshift(kk)
          }
          return Ck
        }(kk, [])
      }

      function mC(kk, ek, Ck) {
        let Xk, Sk;
        return kk ? (kk.ownerNode ? Xk = ek.getId(kk.ownerNode) : Sk = Ck.getId(kk), {
          styleId: Sk,
          id: Xk
        }) : {}
      }

      function OC(kk, ek) {
        let {
          mirror: Ck,
          stylesheetManager: Xk
        } = kk;
        var Sk, Tk;
        let wk = null;
        wk = Ck.getId("#document" === ek.nodeName ? ek : Zk.host(ek));
        const ik = "#document" === ek.nodeName ? null === (Sk = ek.defaultView) || void 0 === Sk ? void 0 : Sk.Document : null === (Tk = ek.ownerDocument) || void 0 === Tk || null === (Tk = Tk.defaultView) || void 0 === Tk ? void 0 : Tk.ShadowRoot,
          Gk = (null == ik ? void 0 : ik.prototype) ? Object.getOwnPropertyDescriptor(null == ik ? void 0 : ik.prototype, "adoptedStyleSheets") : void 0;
        return null !== wk && -1 !== wk && ik && Gk ? (Object.defineProperty(ek, "adoptedStyleSheets", {
          configurable: Gk.configurable,
          enumerable: Gk.enumerable,
          get() {
            var kk;
            return null === (kk = Gk.get) || void 0 === kk ? void 0 : kk.call(this)
          },
          set(kk) {
            let ek;
            try {
              var Ck;
              ek = null === (Ck = Gk.set) || void 0 === Ck ? void 0 : Ck.call(this, kk)
            } catch (kk) {
              if (kk && "object" == typeof kk && "NotAllowedError" === kk.name) return;
              throw kk
            }
            if (null !== wk && -1 !== wk) try {
              Xk.adoptStyleSheets(kk, wk)
            } catch (kk) {}
            return ek
          }
        }), hC((() => {
          Object.defineProperty(ek, "adoptedStyleSheets", {
            configurable: Gk.configurable,
            enumerable: Gk.enumerable,
            get: Gk.get,
            set: Gk.set
          })
        }))) : () => {}
      }
      var gC = new Set;

      function NC(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ck = kk.doc.defaultView;
        if (!Ck) return () => {};
        let Sk, Tk;
        ! function(kk, ek) {
          const {
            mutationCb: Ck,
            mousemoveCb: Xk,
            mouseInteractionCb: Sk,
            scrollCb: Tk,
            viewportResizeCb: wk,
            inputCb: ik,
            mediaInteractionCb: Gk,
            styleSheetRuleCb: Vk,
            styleDeclarationCb: Yk,
            canvasMutationCb: dk,
            fontCb: uk,
            selectionCb: Kk,
            customElementCb: Qk
          } = kk;
          kk.mutationCb = function() {
            ek.mutation && ek.mutation(...arguments), Ck(...arguments)
          }, kk.mousemoveCb = function() {
            ek.mousemove && ek.mousemove(...arguments), Xk(...arguments)
          }, kk.mouseInteractionCb = function() {
            ek.mouseInteraction && ek.mouseInteraction(...arguments), Sk(...arguments)
          }, kk.scrollCb = function() {
            ek.scroll && ek.scroll(...arguments), Tk(...arguments)
          }, kk.viewportResizeCb = function() {
            ek.viewportResize && ek.viewportResize(...arguments), wk(...arguments)
          }, kk.inputCb = function() {
            ek.input && ek.input(...arguments), ik(...arguments)
          }, kk.mediaInteractionCb = function() {
            ek.mediaInteaction && ek.mediaInteaction(...arguments), Gk(...arguments)
          }, kk.styleSheetRuleCb = function() {
            ek.styleSheetRule && ek.styleSheetRule(...arguments), Vk(...arguments)
          }, kk.styleDeclarationCb = function() {
            ek.styleDeclaration && ek.styleDeclaration(...arguments), Yk(...arguments)
          }, kk.canvasMutationCb = function() {
            ek.canvasMutation && ek.canvasMutation(...arguments), dk(...arguments)
          }, kk.fontCb = function() {
            ek.font && ek.font(...arguments), uk(...arguments)
          }, kk.selectionCb = function() {
            ek.selection && ek.selection(...arguments), Kk(...arguments)
          }, kk.customElementCb = function() {
            ek.customElement && ek.customElement(...arguments), Qk(...arguments)
          }
        }(kk, ek);
        const wk = [],
          ik = hC((() => {
            try {
              if (Tk) try {
                Tk.destroy(), Tk.reset()
              } finally {
                const kk = DC.indexOf(Tk); - 1 !== kk && DC.splice(kk, 1)
              }
              kk.shadowDomManager.resetForDoc(kk.doc), null == Sk || Sk.disconnect()
            } finally {
              GC(wk)
            }
          })),
          dk = (kk, ek) => {
            const Ck = hC((() => {
              try {
                return ek()
              } catch (ek) {
                throw gC.add(kk), ek
              }
            }))();
            "function" == typeof Ck && wk.push(Ck)
          };
        try {
          if (kk.recordDOM && dk("mutation", (() => {
              const ek = sC(kk, kk.doc);
              Sk = ek.observer, Tk = ek.buffer
            })), dk("move", (() => function(kk) {
              let {
                mousemoveCb: ek,
                sampling: Ck,
                doc: Xk,
                mirror: Sk
              } = kk;
              if (!1 === Ck.mousemove) return () => {};
              const Tk = "number" == typeof Ck.mousemove ? Ck.mousemove : 50,
                wk = "number" == typeof Ck.mousemoveCallback ? Ck.mousemoveCallback : 500;
              let ik, Vk = [];
              const Yk = dC(hC((kk => {
                  const Ck = Date.now() - ik;
                  ek(Vk.map((kk => (kk.timeOffset -= Ck, kk))), kk), Vk = [], ik = null
                })), wk),
                dk = hC(dC(hC((kk => {
                  const ek = EC(kk),
                    {
                      clientX: Ck,
                      clientY: Xk
                    } = UC(kk) ? kk.changedTouches[0] : kk;
                  ik || (ik = KC()), Vk.push({
                    x: Ck,
                    y: Xk,
                    id: Sk.getId(ek),
                    timeOffset: KC() - ik
                  }), Yk("undefined" != typeof DragEvent && kk instanceof DragEvent ? Gk.Drag : kk instanceof MouseEvent ? Gk.MouseMove : Gk.TouchMove)
                })), Tk, {
                  trailing: !1
                })),
                uk = [TC("mousemove", dk, Xk), TC("touchmove", dk, Xk), TC("drag", dk, Xk)];
              return hC((() => {
                uk.forEach((kk => kk()))
              }))
            }(kk))), dk("mouseInteraction", (() => function(kk) {
              let {
                mouseInteractionCb: ek,
                doc: Ck,
                mirror: Sk,
                blockClass: Tk,
                blockSelector: wk,
                sampling: ik
              } = kk;
              if (!1 === ik.mouseInteraction) return () => {};
              const Gk = !0 === ik.mouseInteraction || void 0 === ik.mouseInteraction ? {} : ik.mouseInteraction,
                dk = [];
              let uk = null;
              return Object.keys(Vk).filter((kk => Number.isNaN(Number(kk)) && !kk.endsWith("_Departed") && !1 !== Gk[kk])).forEach((kk => {
                let ik = ye(kk);
                const Gk = (kk => Ck => {
                  const ik = EC(Ck);
                  if (cC(ik, Tk, wk, !0)) return;
                  let Gk = null,
                    dk = kk;
                  if ("pointerType" in Ck) {
                    switch (Ck.pointerType) {
                      case "mouse":
                        Gk = Yk.Mouse;
                        break;
                      case "touch":
                        Gk = Yk.Touch;
                        break;
                      case "pen":
                        Gk = Yk.Pen
                    }
                    Gk === Yk.Touch && (Vk[kk] === Vk.MouseDown ? dk = "TouchStart" : Vk[kk] === Vk.MouseUp && (dk = "TouchEnd"))
                  } else UC(Ck) && (Gk = Yk.Touch);
                  null !== Gk ? (uk = Gk, (dk.startsWith("Touch") && Gk === Yk.Touch || dk.startsWith("Mouse") && Gk === Yk.Mouse) && (Gk = null)) : Vk[kk] === Vk.Click && (Gk = uk, uk = null);
                  const Kk = UC(Ck) ? Ck.changedTouches[0] : Ck;
                  if (!Kk) return;
                  const Qk = Sk.getId(ik),
                    {
                      clientX: Jk,
                      clientY: Pk
                    } = Kk;
                  hC(ek)(Xk({
                    type: Vk[dk],
                    id: Qk,
                    x: Jk,
                    y: Pk
                  }, null !== Gk && {
                    pointerType: Gk
                  }))
                })(kk);
                if (window.PointerEvent) switch (Vk[kk]) {
                  case Vk.MouseDown:
                  case Vk.MouseUp:
                    ik = ik.replace("mouse", "pointer");
                    break;
                  case Vk.TouchStart:
                  case Vk.TouchEnd:
                    return
                }
                dk.push(TC(ik, Gk, Ck))
              })), hC((() => {
                dk.forEach((kk => kk()))
              }))
            }(kk))), dk("scroll", (() => IC(kk))), dk("viewportResize", (() => function(kk, ek) {
              let {
                viewportResizeCb: Ck
              } = kk, {
                win: Xk
              } = ek, Sk = -1, Tk = -1;
              return TC("resize", hC(dC(hC((() => {
                const kk = JC(),
                  ek = PC();
                Sk === kk && Tk === ek || (Ck({
                  width: Number(ek),
                  height: Number(kk)
                }), Sk = kk, Tk = ek)
              })), 200)), Xk)
            }(kk, {
              win: Ck
            }))), dk("input", (() => function(kk) {
              let {
                inputCb: ek,
                doc: Ck,
                mirror: Sk,
                blockClass: Tk,
                blockSelector: wk,
                ignoreClass: ik,
                ignoreSelector: Gk,
                maskInputOptions: Vk,
                maskInputFn: Yk,
                sampling: dk,
                userTriggeredOnInput: uk
              } = kk;

              function Kk(kk) {
                let ek = EC(kk);
                const Xk = kk.isTrusted,
                  Sk = Ck.defaultView;
                if (ek && Sk && !(ek instanceof Sk.HTMLElement)) return;
                const dk = ek && ek.tagName;
                if (ek && "OPTION" === dk && (ek = Zk.parentElement(ek)), !ek || !dk || 0 > WC.indexOf(dk) || cC(ek, Tk, wk, !0)) return;
                if (ek.classList.contains(ik) || Gk && ek.matches(Gk)) return;
                let Kk = ek.value,
                  Jk = !1;
                const Pk = pe(ek) || "";
                "radio" === Pk || "checkbox" === Pk ? Jk = ek.checked : (Vk[dk.toLowerCase()] || Vk[Pk]) && (Kk = Ae({
                  element: ek,
                  maskInputOptions: Vk,
                  tagName: dk,
                  type: Pk,
                  value: Kk,
                  maskInputFn: Yk
                })), Qk(ek, uk ? {
                  text: Kk,
                  isChecked: Jk,
                  userTriggered: Xk
                } : {
                  text: Kk,
                  isChecked: Jk
                });
                const xk = ek.name;
                "radio" === Pk && xk && Jk && Ck.querySelectorAll(`input[type="radio"][name="${xk}"]`).forEach((kk => {
                  if (kk !== ek) {
                    const ek = kk.value;
                    Qk(kk, uk ? {
                      text: ek,
                      isChecked: !Jk,
                      userTriggered: !1
                    } : {
                      text: ek,
                      isChecked: !Jk
                    })
                  }
                }))
              }

              function Qk(kk, Ck) {
                const Tk = HC.get(kk);
                if (!Tk || Tk.text !== Ck.text || Tk.isChecked !== Ck.isChecked) {
                  HC.set(kk, Ck);
                  const Tk = Sk.getId(kk);
                  hC(ek)(Xk(Xk({}, Ck), {}, {
                    id: Tk
                  }))
                }
              }
              const Jk = ("last" === dk.input ? ["change"] : ["input", "change"]).map((kk => TC(kk, hC(Kk), Ck))),
                Pk = Ck.defaultView;
              if (!Pk) return () => {
                Jk.forEach((kk => kk()))
              };
              const xk = Pk.Object.getOwnPropertyDescriptor(Pk.HTMLInputElement.prototype, "value");
              return xk && xk.set && Jk.push(...[
                [Pk.HTMLInputElement.prototype, "value"],
                [Pk.HTMLInputElement.prototype, "checked"],
                [Pk.HTMLSelectElement.prototype, "value"],
                [Pk.HTMLTextAreaElement.prototype, "value"],
                [Pk.HTMLSelectElement.prototype, "selectedIndex"],
                [Pk.HTMLOptionElement.prototype, "selected"]
              ].map((kk => uC(kk[0], kk[1], {
                set() {
                  hC(Kk)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Pk)))), hC((() => {
                GC(Jk)
              }))
            }(kk))), dk("mediaInteraction", (() => function(kk) {
              let {
                mediaInteractionCb: ek,
                blockClass: Ck,
                blockSelector: Xk,
                mirror: Sk,
                sampling: Tk,
                doc: wk
              } = kk;
              const ik = hC((kk => dC(hC((Tk => {
                  const wk = EC(Tk);
                  if (!wk || cC(wk, Ck, Xk, !0)) return;
                  const {
                    currentTime: ik,
                    volume: Gk,
                    muted: Vk,
                    playbackRate: Yk,
                    loop: dk
                  } = wk;
                  ek({
                    type: kk,
                    id: Sk.getId(wk),
                    currentTime: ik,
                    volume: Gk,
                    muted: Vk,
                    playbackRate: Yk,
                    loop: dk
                  })
                })), Tk.media || 500))),
                Gk = [TC("play", ik(uk.Play), wk), TC("pause", ik(uk.Pause), wk), TC("seeked", ik(uk.Seeked), wk), TC("volumechange", ik(uk.VolumeChange), wk), TC("ratechange", ik(uk.RateChange), wk)];
              return hC((() => {
                Gk.forEach((kk => kk()))
              }))
            }(kk))), kk.recordDOM) {
            const ek = function(kk) {
              const ek = new Map,
                Ck = new Set;
              let Xk = !0;
              const Sk = kk => {
                  if (Xk) try {
                    kk()
                  } catch (kk) {}
                },
                Tk = kk => {
                  var Ck;
                  const Xk = ek.get(kk);
                  if (Xk) {
                    for (; null === (Ck = Xk[0]) || void 0 === Ck ? void 0 : Ck.ready;) {
                      const kk = Xk.shift();
                      (null == kk ? void 0 : kk.emit) && Sk(kk.emit)
                    }
                    0 === Xk.length && ek.delete(kk)
                  }
                };
              return {
                queueMutation(kk, Ck) {
                  if (!kk) return void Sk(Ck);
                  const Xk = ek.get(kk);
                  Xk ? (Xk.push({
                    emit: Ck,
                    ready: !0
                  }), Tk(kk)) : Sk(Ck)
                },
                queuePendingMutation(wk, ik, Gk) {
                  if (!Xk) return () => {};
                  let Vk = ek.get(wk);
                  Vk || (Vk = [], ek.set(wk, Vk));
                  const Yk = {
                    emit: ik,
                    ready: !1
                  };
                  Vk.push(Yk);
                  let dk, uk = !1,
                    Kk = !1;
                  const Qk = () => {
                    uk || Kk || (uk = !0, void 0 !== dk && Ck.delete(dk), Yk.ready = !0, Yk.emit = void 0, Tk(wk))
                  };
                  try {
                    dk = kk.setTimeout(Qk, 5e3), uk || Kk ? kk.clearTimeout(dk) : Ck.add(dk)
                  } catch (kk) {
                    Qk()
                  }
                  return ek => {
                    !Kk && Xk && (Kk = !0, void 0 !== dk && (kk.clearTimeout(dk), Ck.delete(dk)), uk ? ek && Sk(Gk) : (Yk.ready = !0, ek || (Yk.emit = void 0), Tk(wk)))
                  }
                },
                reset() {
                  Xk = !1, Ck.forEach((ek => kk.clearTimeout(ek))), Ck.clear(), ek.clear()
                }
              }
            }(Ck);
            wk.push(ek.reset), dk("styleSheet", (() => function(kk, ek) {
              let {
                styleSheetRuleCb: Ck,
                mirror: Xk,
                stylesheetManager: Sk
              } = kk, {
                win: Tk,
                mutationQueue: wk
              } = ek;
              if (!Tk.CSSStyleSheet || !Tk.CSSStyleSheet.prototype) return () => {};
              const ik = Tk.CSSStyleSheet.prototype.insertRule;
              Tk.CSSStyleSheet.prototype.insertRule = new Proxy(ik, {
                apply: hC(((kk, ek, Tk) => {
                  const [ik] = Tk, Gk = kk.apply(ek, Tk);
                  Sk.onCssomSheetMutation(ek);
                  const {
                    id: Vk,
                    styleId: Yk
                  } = mC(ek, Xk, Sk.styleMirror);
                  return (Vk && -1 !== Vk || Yk && -1 !== Yk) && wk.queueMutation(ek, (() => Ck({
                    id: Vk,
                    styleId: Yk,
                    adds: [{
                      rule: ik,
                      index: Gk
                    }]
                  }))), Gk
                }), "host")
              }), Tk.CSSStyleSheet.prototype.addRule = function(kk, ek) {
                let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Tk.CSSStyleSheet.prototype.insertRule.apply(this, [`${kk} { ${ek} }`, Ck])
              };
              const Gk = Tk.CSSStyleSheet.prototype.deleteRule;
              let Vk, Yk;
              Tk.CSSStyleSheet.prototype.deleteRule = new Proxy(Gk, {
                apply: hC(((kk, ek, Tk) => {
                  const [ik] = Tk, Gk = kk.apply(ek, Tk);
                  Sk.onCssomSheetMutation(ek);
                  const {
                    id: Vk,
                    styleId: Yk
                  } = mC(ek, Xk, Sk.styleMirror);
                  return (Vk && -1 !== Vk || Yk && -1 !== Yk) && wk.queueMutation(ek, (() => Ck({
                    id: Vk,
                    styleId: Yk,
                    removes: [{
                      index: ik
                    }]
                  }))), Gk
                }), "host")
              }), Tk.CSSStyleSheet.prototype.removeRule = function(kk) {
                return Tk.CSSStyleSheet.prototype.deleteRule.apply(this, [kk])
              }, Tk.CSSStyleSheet.prototype.replace && (Vk = Tk.CSSStyleSheet.prototype.replace, Tk.CSSStyleSheet.prototype.replace = new Proxy(Vk, {
                apply: hC(((kk, ek, Tk) => {
                  const [ik] = Tk, Gk = kk.apply(ek, Tk);
                  try {
                    const kk = null == Gk ? void 0 : Gk.then;
                    if (ek.ownerNode || !Gk || "function" != typeof kk) return Gk;
                    Sk.onCssomSheetMutation(ek);
                    const {
                      id: Tk,
                      styleId: Vk
                    } = mC(ek, Xk, Sk.styleMirror);
                    if (!(Tk && -1 !== Tk || Vk && -1 !== Vk)) return Gk;
                    const Yk = wk.queuePendingMutation(ek, (() => Ck({
                      id: Tk,
                      styleId: Vk,
                      replace: ik
                    })), (() => {
                      const kk = de(ek);
                      null !== kk && Ck({
                        id: Tk,
                        styleId: Vk,
                        replace: kk
                      })
                    }));
                    try {
                      kk.call(Gk, (() => Yk(!0)), (() => Yk(!1)))
                    } catch (Ck) {
                      Yk(!1)
                    }
                  } catch (Ck) {}
                  return Gk
                }), "host")
              })), Tk.CSSStyleSheet.prototype.replaceSync && (Yk = Tk.CSSStyleSheet.prototype.replaceSync, Tk.CSSStyleSheet.prototype.replaceSync = new Proxy(Yk, {
                apply: hC(((kk, ek, Tk) => {
                  const [ik] = Tk, Gk = kk.apply(ek, Tk);
                  Sk.onCssomSheetMutation(ek);
                  const {
                    id: Vk,
                    styleId: Yk
                  } = mC(ek, Xk, Sk.styleMirror);
                  return (Vk && -1 !== Vk || Yk && -1 !== Yk) && wk.queueMutation(ek, (() => Ck({
                    id: Vk,
                    styleId: Yk,
                    replaceSync: ik
                  }))), Gk
                }), "host")
              }));
              const dk = {};
              FC("CSSGroupingRule") ? dk.CSSGroupingRule = Tk.CSSGroupingRule : (FC("CSSMediaRule") && (dk.CSSMediaRule = Tk.CSSMediaRule), FC("CSSConditionRule") && (dk.CSSConditionRule = Tk.CSSConditionRule), FC("CSSSupportsRule") && (dk.CSSSupportsRule = Tk.CSSSupportsRule));
              const uk = {};
              return Object.entries(dk).forEach((kk => {
                let [ek, Tk] = kk;
                uk[ek] = {
                  insertRule: Tk.prototype.insertRule,
                  deleteRule: Tk.prototype.deleteRule
                }, Tk.prototype.insertRule = new Proxy(uk[ek].insertRule, {
                  apply: hC(((kk, ek, Tk) => {
                    const [ik] = Tk, Gk = kk.apply(ek, Tk);
                    Sk.onCssomSheetMutation(ek.parentStyleSheet);
                    const {
                      id: Vk,
                      styleId: Yk
                    } = mC(ek.parentStyleSheet, Xk, Sk.styleMirror);
                    if (ek.parentStyleSheet && (Vk && -1 !== Vk || Yk && -1 !== Yk)) {
                      const kk = [...vC(ek), Gk];
                      wk.queueMutation(ek.parentStyleSheet, (() => Ck({
                        id: Vk,
                        styleId: Yk,
                        adds: [{
                          rule: ik,
                          index: kk
                        }]
                      })))
                    }
                    return Gk
                  }), "host")
                }), Tk.prototype.deleteRule = new Proxy(uk[ek].deleteRule, {
                  apply: hC(((kk, ek, Tk) => {
                    const [ik] = Tk, Gk = kk.apply(ek, Tk);
                    Sk.onCssomSheetMutation(ek.parentStyleSheet);
                    const {
                      id: Vk,
                      styleId: Yk
                    } = mC(ek.parentStyleSheet, Xk, Sk.styleMirror);
                    if (ek.parentStyleSheet && (Vk && -1 !== Vk || Yk && -1 !== Yk)) {
                      const kk = [...vC(ek), ik];
                      wk.queueMutation(ek.parentStyleSheet, (() => Ck({
                        id: Vk,
                        styleId: Yk,
                        removes: [{
                          index: kk
                        }]
                      })))
                    }
                    return Gk
                  }), "host")
                })
              })), hC((() => {
                Tk.CSSStyleSheet.prototype.insertRule = ik, Tk.CSSStyleSheet.prototype.deleteRule = Gk, Vk && (Tk.CSSStyleSheet.prototype.replace = Vk), Yk && (Tk.CSSStyleSheet.prototype.replaceSync = Yk), Object.entries(dk).forEach((kk => {
                  let [ek, Ck] = kk;
                  Ck.prototype.insertRule = uk[ek].insertRule, Ck.prototype.deleteRule = uk[ek].deleteRule
                }))
              }))
            }(kk, {
              win: Ck,
              mutationQueue: ek
            }))), dk("adoptedStyleSheet", (() => OC(kk, kk.doc))), dk("styleDeclaration", (() => function(kk, ek) {
              let {
                styleDeclarationCb: Ck,
                mirror: Xk,
                ignoreCSSAttributes: Sk,
                stylesheetManager: Tk
              } = kk, {
                win: wk,
                mutationQueue: ik
              } = ek;
              const Gk = wk.CSSStyleDeclaration.prototype.setProperty;
              wk.CSSStyleDeclaration.prototype.setProperty = new Proxy(Gk, {
                apply: hC(((kk, ek, wk) => {
                  var Gk;
                  const [Vk, Yk, dk] = wk, uk = kk.apply(ek, wk);
                  if (Sk.has(Vk)) return uk;
                  const Kk = null === (Gk = ek.parentRule) || void 0 === Gk ? void 0 : Gk.parentStyleSheet;
                  Tk.onCssomSheetMutation(Kk);
                  const {
                    id: Qk,
                    styleId: Jk
                  } = mC(Kk, Xk, Tk.styleMirror);
                  if (Qk && -1 !== Qk || Jk && -1 !== Jk) {
                    const kk = vC(ek.parentRule);
                    ik.queueMutation(Kk, (() => Ck({
                      id: Qk,
                      styleId: Jk,
                      set: {
                        property: Vk,
                        value: Yk,
                        priority: dk
                      },
                      index: kk
                    })))
                  }
                  return uk
                }), "host")
              });
              const Vk = wk.CSSStyleDeclaration.prototype.removeProperty;
              return wk.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Vk, {
                apply: hC(((kk, ek, wk) => {
                  var Gk;
                  const [Vk] = wk, Yk = kk.apply(ek, wk);
                  if (Sk.has(Vk)) return Yk;
                  const dk = null === (Gk = ek.parentRule) || void 0 === Gk ? void 0 : Gk.parentStyleSheet;
                  Tk.onCssomSheetMutation(dk);
                  const {
                    id: uk,
                    styleId: Kk
                  } = mC(dk, Xk, Tk.styleMirror);
                  if (uk && -1 !== uk || Kk && -1 !== Kk) {
                    const kk = vC(ek.parentRule);
                    ik.queueMutation(dk, (() => Ck({
                      id: uk,
                      styleId: Kk,
                      remove: {
                        property: Vk
                      },
                      index: kk
                    })))
                  }
                  return Yk
                }), "host")
              }), hC((() => {
                wk.CSSStyleDeclaration.prototype.setProperty = Gk, wk.CSSStyleDeclaration.prototype.removeProperty = Vk
              }))
            }(kk, {
              win: Ck,
              mutationQueue: ek
            }))), kk.collectFonts && dk("font", (() => function(kk) {
              let {
                fontCb: ek,
                doc: Ck
              } = kk;
              const Xk = Ck.defaultView;
              if (!Xk) return () => {};
              const Sk = [],
                Tk = new WeakMap,
                wk = Xk.FontFace;
              Xk.FontFace = function(kk, ek, Ck) {
                const Xk = new wk(kk, ek, Ck);
                return Tk.set(Xk, {
                  family: kk,
                  buffer: "string" != typeof ek,
                  descriptors: Ck,
                  fontSource: "string" == typeof ek ? ek : JSON.stringify(Array.from(new Uint8Array(ek)))
                }), Xk
              };
              const ik = fk(Ck.fonts, "add", (function(kk) {
                return function(Ck) {
                  return setTimeout(hC((() => {
                    const kk = Tk.get(Ck);
                    kk && (ek(kk), Tk.delete(Ck))
                  })), 0), kk.apply(this, [Ck])
                }
              }));
              return Sk.push((() => {
                Xk.FontFace = wk
              })), Sk.push(ik), hC((() => {
                Sk.forEach((kk => kk()))
              }))
            }(kk)))
          }
          dk("selection", (() => function(kk) {
            const {
              doc: ek,
              mirror: Ck,
              blockClass: Xk,
              blockSelector: Sk,
              selectionCb: Tk
            } = kk;
            let wk = !0;
            const ik = hC((() => {
              const kk = ek.getSelection();
              if (!kk || wk && (null == kk ? void 0 : kk.isCollapsed)) return;
              wk = kk.isCollapsed || !1;
              const ik = [],
                Gk = kk.rangeCount || 0;
              for (let ek = 0; Gk > ek; ek++) {
                const {
                  startContainer: Tk,
                  startOffset: wk,
                  endContainer: Gk,
                  endOffset: Vk
                } = kk.getRangeAt(ek);
                cC(Tk, Xk, Sk, !0) || cC(Gk, Xk, Sk, !0) || ik.push({
                  start: Ck.getId(Tk),
                  startOffset: wk,
                  end: Ck.getId(Gk),
                  endOffset: Vk
                })
              }
              Tk({
                Ld: ik
              })
            }));
            return ik(), TC("selectionchange", ik)
          }(kk))), dk("customElement", (() => function(kk) {
            let {
              doc: ek,
              customElementCb: Ck
            } = kk;
            const Xk = ek.defaultView;
            return Xk && Xk.customElements ? fk(Xk.customElements, "define", (function(kk) {
              return function(ek, Xk, Sk) {
                try {
                  Ck({
                    define: {
                      name: ek
                    }
                  })
                } catch (kk) {
                  console.warn(`Custom element callback failed for ${ek}`)
                }
                return kk.apply(this, [ek, Xk, Sk])
              }
            })) : () => {}
          }(kk)));
          for (const ek of kk.plugins) dk(`plugin:${ek.name}`, (() => ek.observer(ek.callback, Ck, ek.options)))
        } catch (kk) {
          try {
            ik()
          } catch (kk) {}
          throw kk
        }
        return ik
      }

      function BC(kk) {
        return void 0 !== window[kk]
      }

      function FC(kk) {
        return Boolean(void 0 !== window[kk] && window[kk].prototype && "insertRule" in window[kk].prototype && "deleteRule" in window[kk].prototype)
      }
      var kX = class {
          constructor(kk) {
            oe(this, "generateIdFn", void 0), oe(this, "iframeRemoteIdToLocalIdMap", new WeakMap), oe(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = kk
          }
          getId(kk, ek, Ck, Xk) {
            if (0 > ek) return ek;
            const Sk = Ck || this.getRemoteIdToLocalIdMap(kk),
              Tk = Xk || this.getLocalIdToRemoteIdMap(kk);
            let wk = Sk.get(ek);
            return void 0 === wk && (wk = this.generateIdFn(), Sk.set(ek, wk), Tk.set(wk, ek)), wk
          }
          getIds(kk, ek) {
            const Ck = this.getRemoteIdToLocalIdMap(kk),
              Xk = this.getLocalIdToRemoteIdMap(kk);
            return ek.map((ek => this.getId(kk, ek, Ck, Xk)))
          }
          getRemoteId(kk, ek, Ck) {
            var Xk;
            return "number" != typeof ek || 0 > ek ? ek : null !== (Xk = (Ck || this.getLocalIdToRemoteIdMap(kk)).get(ek)) && void 0 !== Xk ? Xk : -1
          }
          getRemoteIds(kk, ek) {
            const Ck = this.getLocalIdToRemoteIdMap(kk);
            return ek.map((ek => this.getRemoteId(kk, ek, Ck)))
          }
          reset(kk) {
            if (!kk) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(kk), this.iframeLocalIdToRemoteIdMap.delete(kk)
          }
          getRemoteIdToLocalIdMap(kk) {
            let ek = this.iframeRemoteIdToLocalIdMap.get(kk);
            return ek || (ek = new Map, this.iframeRemoteIdToLocalIdMap.set(kk, ek)), ek
          }
          getLocalIdToRemoteIdMap(kk) {
            let ek = this.iframeLocalIdToRemoteIdMap.get(kk);
            return ek || (ek = new Map, this.iframeLocalIdToRemoteIdMap.set(kk, ek)), ek
          }
        },
        eX = class {
          constructor(kk) {
            oe(this, "iframes", new WeakMap), oe(this, "crossOriginIframeMap", new WeakMap), oe(this, "crossOriginIframeMirror", new kX(ze)), oe(this, "crossOriginIframeStyleMirror", void 0), oe(this, "crossOriginIframeRootIdMap", new WeakMap), oe(this, "mirror", void 0), oe(this, "mutationCb", void 0), oe(this, "wrappedEmit", void 0), oe(this, "loadListener", void 0), oe(this, "pageHideListener", void 0), oe(this, "stylesheetManager", void 0), oe(this, "recordCrossOriginIframes", void 0), oe(this, "messageHandler", void 0), oe(this, "nestedIframeListeners", new Map), oe(this, "attachedWindows", new WeakMap), oe(this, "attachedDocuments", new WeakMap), oe(this, "attachedIframes", new Map), oe(this, "loadListenerDisposers", new WeakMap), oe(this, "iframeElementsById", new Map), oe(this, "pageHideHandlers", new WeakMap), this.mutationCb = kk.mutationCb, this.wrappedEmit = kk.wrappedEmit, this.stylesheetManager = kk.stylesheetManager, this.recordCrossOriginIframes = kk.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new kX(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = kk.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(kk) {
            this.iframes.set(kk, !0), kk.contentWindow && this.crossOriginIframeMap.set(kk.contentWindow, kk)
          }
          registerLoadListenerDisposer(kk, ek) {
            let Ck = this.loadListenerDisposers.get(kk);
            Ck || (Ck = new Set, this.loadListenerDisposers.set(kk, Ck)), Ck.add(ek);
            const Xk = this.mirror.getId(kk); - 1 !== Xk && this.iframeElementsById.set(Xk, kk)
          }
          getIframeElementById(kk) {
            var ek, Ck, Xk;
            return null !== (ek = null !== (Ck = null === (Xk = this.attachedIframes.get(kk)) || void 0 === Xk ? void 0 : Xk.element) && void 0 !== Ck ? Ck : this.iframeElementsById.get(kk)) && void 0 !== ek ? ek : null
          }
          forgetIframeId(kk) {
            this.attachedIframes.delete(kk), this.iframeElementsById.delete(kk)
          }
          disposeLoadListeners(kk) {
            const ek = this.loadListenerDisposers.get(kk);
            ek && (ek.forEach((kk => iC(kk))), this.loadListenerDisposers.delete(kk))
          }
          removePageHideListener(kk) {
            const ek = this.pageHideHandlers.get(kk);
            ek && (ek.forEach((kk => {
              let {
                win: ek,
                handler: Ck
              } = kk;
              wC(ek, "pagehide", Ck)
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
          trackIframeContent(kk, ek) {
            const Ck = this.mirror.getId(kk);
            return this.attachedIframes.set(Ck, {
              element: kk,
              content: ek
            }), Ck
          }
          attachIframe(kk, ek) {
            var Ck;
            const Xk = this.trackIframeContent(kk, ek);
            if (kk.contentDocument) {
              let ek = this.attachedDocuments.get(kk);
              ek || (ek = new Set, this.attachedDocuments.set(kk, ek)), ek.add(kk.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Xk,
                nextId: null,
                node: ek
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Sk = kk.contentWindow;
            if (this.recordCrossOriginIframes && Sk && !this.nestedIframeListeners.has(Sk)) {
              const ek = this.handleMessage.bind(this);
              iC((() => {
                Sk.addEventListener("message", ek), this.nestedIframeListeners.set(Sk, ek);
                let Ck = this.attachedWindows.get(kk);
                Ck || (Ck = new Set, this.attachedWindows.set(kk, Ck)), Ck.add(Sk)
              }))
            }
            iC((() => {
              const ek = kk.contentWindow;
              if (!ek) return;
              let Ck = this.pageHideHandlers.get(kk);
              if (Ck)
                for (const kk of Ck)
                  if (kk.win === ek) return;
              const Xk = () => {
                var ek;
                null === (ek = this.pageHideListener) || void 0 === ek || ek.call(this, kk), kk.contentDocument && this.mirror.removeNodeFromMap(kk.contentDocument)
              };
              ek.addEventListener("pagehide", Xk), Ck || (Ck = new Set, this.pageHideHandlers.set(kk, Ck)), Ck.add({
                win: ek,
                handler: Xk
              })
            })), null === (Ck = this.loadListener) || void 0 === Ck || Ck.call(this, kk), kk.contentDocument && kk.contentDocument.adoptedStyleSheets && kk.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(kk.contentDocument.adoptedStyleSheets, this.mirror.getId(kk.contentDocument))
          }
          handleMessage(kk) {
            const ek = kk;
            if ("rrweb" !== ek.data.type || ek.origin !== ek.data.origin) return;
            if (!kk.source) return;
            const Ck = this.crossOriginIframeMap.get(kk.source);
            if (!Ck) return;
            const Xk = this.transformCrossOriginEvent(Ck, ek.data.event);
            Xk && this.wrappedEmit(Xk, ek.data.isCheckout)
          }
          transformCrossOriginEvent(kk, ek) {
            switch (ek.type) {
              case ik.FullSnapshot: {
                this.crossOriginIframeMirror.reset(kk), this.crossOriginIframeStyleMirror.reset(kk), this.replaceIdOnNode(ek.data.node, kk);
                const Ck = ek.data.node.id;
                return this.crossOriginIframeRootIdMap.set(kk, Ck), this.patchRootIdOnNode(ek.data.node, Ck), this.trackIframeContent(kk, ek.data.node), {
                  timestamp: ek.timestamp,
                  type: ik.IncrementalSnapshot,
                  data: {
                    source: Gk.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(kk),
                      nextId: null,
                      node: ek.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case ik.Meta:
              case ik.Load:
              case ik.DomContentLoaded:
                return !1;
              case ik.Plugin:
                return ek;
              case ik.Custom:
                return this.replaceIds(ek.data.payload, kk, ["id", "parentId", "previousId", "nextId"]), ek;
              case ik.IncrementalSnapshot:
                switch (ek.data.source) {
                  case Gk.Mutation:
                    return ek.data.adds.forEach((ek => {
                      this.replaceIds(ek, kk, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ek.node, kk);
                      const Ck = this.crossOriginIframeRootIdMap.get(kk);
                      Ck && this.patchRootIdOnNode(ek.node, Ck)
                    })), ek.data.removes.forEach((ek => {
                      this.replaceIds(ek, kk, ["parentId", "id"])
                    })), ek.data.attributes.forEach((ek => {
                      this.replaceIds(ek, kk, ["id"])
                    })), ek.data.texts.forEach((ek => {
                      this.replaceIds(ek, kk, ["id"])
                    })), ek;
                  case Gk.Drag:
                  case Gk.TouchMove:
                  case Gk.MouseMove:
                    return ek.data.positions.forEach((ek => {
                      this.replaceIds(ek, kk, ["id"])
                    })), ek;
                  case Gk.ViewportResize:
                    return !1;
                  case Gk.MediaInteraction:
                  case Gk.MouseInteraction:
                  case Gk.Scroll:
                  case Gk.CanvasMutation:
                  case Gk.Input:
                    return this.replaceIds(ek.data, kk, ["id"]), ek;
                  case Gk.StyleSheetRule:
                  case Gk.StyleDeclaration:
                    return this.replaceIds(ek.data, kk, ["id"]), this.replaceStyleIds(ek.data, kk, ["styleId"]), ek;
                  case Gk.Font:
                    return ek;
                  case Gk.Selection:
                    return ek.data.Ld.forEach((ek => {
                      this.replaceIds(ek, kk, ["start", "end"])
                    })), ek;
                  case Gk.AdoptedStyleSheet:
                    var Ck;
                    return this.replaceIds(ek.data, kk, ["id"]), this.replaceStyleIds(ek.data, kk, ["styleIds"]), null === (Ck = ek.data.styles) || void 0 === Ck || Ck.forEach((ek => {
                      this.replaceStyleIds(ek, kk, ["styleId"])
                    })), ek
                }
            }
            return !1
          }
          replace(kk, ek, Ck, Xk) {
            for (const Sk of Xk)(Array.isArray(ek[Sk]) || "number" == typeof ek[Sk]) && (ek[Sk] = Array.isArray(ek[Sk]) ? kk.getIds(Ck, ek[Sk]) : kk.getId(Ck, ek[Sk]));
            return ek
          }
          replaceIds(kk, ek, Ck) {
            return this.replace(this.crossOriginIframeMirror, kk, ek, Ck)
          }
          replaceStyleIds(kk, ek, Ck) {
            return this.replace(this.crossOriginIframeStyleMirror, kk, ek, Ck)
          }
          replaceIdOnNode(kk, ek) {
            this.replaceIds(kk, ek, ["id", "rootId"]), "childNodes" in kk && kk.childNodes.forEach((kk => {
              this.replaceIdOnNode(kk, ek)
            }))
          }
          patchRootIdOnNode(kk, ek) {
            kk.type === Kk.Document || kk.rootId || (kk.rootId = ek), "childNodes" in kk && kk.childNodes.forEach((kk => {
              this.patchRootIdOnNode(kk, ek)
            }))
          }
          removeIframeById(kk) {
            const ek = this.attachedIframes.get(kk),
              Ck = (null == ek ? void 0 : ek.element) || this.iframeElementsById.get(kk) || this.mirror.getNode(kk);
            if (this.iframeElementsById.delete(kk), Ck) {
              const kk = Ck.contentWindow,
                ek = this.attachedWindows.get(Ck);
              ek && (ek.forEach((kk => {
                const ek = this.nestedIframeListeners.get(kk);
                ek && (wC(kk, "message", ek), this.nestedIframeListeners.delete(kk)), this.crossOriginIframeMap.delete(kk)
              })), this.attachedWindows.delete(Ck)), kk && this.nestedIframeListeners.has(kk) && (wC(kk, "message", this.nestedIframeListeners.get(kk)), this.nestedIframeListeners.delete(kk)), kk && this.crossOriginIframeMap.delete(kk), this.iframes.delete(Ck), this.disposeLoadListeners(Ck), this.removePageHideListener(Ck);
              const Xk = this.attachedDocuments.get(Ck);
              Xk && (Xk.forEach((kk => {
                iC((() => this.mirror.removeNodeFromMap(kk)))
              })), iC((() => tC(Ck, Xk))), this.attachedDocuments.delete(Ck))
            }
            ek && this.attachedIframes.delete(kk)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const kk = [];
            this.attachedIframes.forEach(((ek, Ck) => {
              this.mirror.has(Ck) || kk.push(Ck)
            })), kk.forEach((kk => this.removeIframeById(kk)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((kk, ek) => {
              let {
                content: Ck
              } = kk;
              this.mirror.has(ek) ? this.mutationCb({
                adds: [{
                  parentId: ek,
                  nextId: null,
                  node: Ck
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(ek)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && wC(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((kk, ek) => {
              wC(ek, "message", kk)
            })), this.nestedIframeListeners.clear();
            const kk = new Set;
            this.iframeElementsById.forEach((ek => kk.add(ek))), this.attachedIframes.forEach((ek => {
              let {
                element: Ck
              } = ek;
              return kk.add(Ck)
            })), kk.forEach((kk => {
              this.disposeLoadListeners(kk), this.removePageHideListener(kk)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        CX = class {
          constructor(kk) {
            oe(this, "shadowDoms", new WeakSet), oe(this, "mutationCb", void 0), oe(this, "scrollCb", void 0), oe(this, "bypassOptions", void 0), oe(this, "mirror", void 0), oe(this, "restoreHandlers", []), this.mutationCb = kk.mutationCb, this.scrollCb = kk.scrollCb, this.bypassOptions = kk.bypassOptions, this.mirror = kk.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(kk, ek) {
            var Ck, Sk;
            if (!ie(kk)) return;
            if (this.shadowDoms.has(kk)) return;
            this.shadowDoms.add(kk);
            const Tk = null !== (Ck = null === (Sk = Zk.host(kk)) || void 0 === Sk ? void 0 : Sk.ownerDocument) && void 0 !== Ck ? Ck : ek,
              {
                observer: wk,
                buffer: ik
              } = sC(Xk(Xk({}, this.bypassOptions), {}, {
                doc: Tk,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), kk);
            this.restoreHandlers.push({
              doc: Tk,
              handler() {
                wk.disconnect(), ik.destroy(), ik.releaseCanvasManager();
                const kk = DC.indexOf(ik); - 1 !== kk && DC.splice(kk, 1)
              }
            }), this.restoreHandlers.push({
              doc: Tk,
              handler: IC(Xk(Xk({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: kk,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              kk.adoptedStyleSheets && kk.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(kk.adoptedStyleSheets, this.mirror.getId(Zk.host(kk))), this.restoreHandlers.push({
                doc: Tk,
                handler: OC({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, kk)
              })
            }), 0)
          }
          observeAttachShadow(kk) {
            iC((() => {
              const ek = kk.contentWindow,
                Ck = kk.contentDocument;
              ek && Ck && this.patchAttachShadow(ek.Element, Ck)
            }))
          }
          patchAttachShadow(kk, ek) {
            const Ck = this;
            this.restoreHandlers.push({
              doc: ek,
              handler: fk(kk.prototype, "attachShadow", (function(kk) {
                return function(Xk) {
                  const Sk = kk.call(this, Xk),
                    Tk = Zk.shadowRoot(this);
                  return Tk && ZC(this) && Ck.addShadowRoot(Tk, ek), Sk
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((kk => {
              let {
                handler: ek
              } = kk;
              try {
                ek()
              } catch (ek) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(kk) {
            const ek = [];
            for (const Ck of this.restoreHandlers)
              if (Ck.doc === kk) try {
                Ck.handler()
              } catch (kk) {} else ek.push(Ck);
            this.restoreHandlers = ek
          }
        },
        XX = "skip-frame";

      function SX(kk) {
        if ("object" != typeof kk || null === kk) return !1;
        const {
          x: ek,
          y: Ck,
          width: Xk,
          height: Sk
        } = kk;
        return Number.isFinite(ek) && Number.isFinite(Ck) && Number.isFinite(Xk) && Number.isFinite(Sk) && Xk >= 0 && Sk >= 0
      }
      for (var oX = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", TX = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), wX = 0; 64 > wX; wX++) TX[oX.charCodeAt(wX)] = wX;
      var iX = function(kk) {
          var ek, Ck = new Uint8Array(kk),
            Xk = Ck.length,
            Sk = "";
          for (ek = 0; Xk > ek; ek += 3) Sk += oX[Ck[ek] >> 2], Sk += oX[(3 & Ck[ek]) << 4 | Ck[ek + 1] >> 4], Sk += oX[(15 & Ck[ek + 1]) << 2 | Ck[ek + 2] >> 6], Sk += oX[63 & Ck[ek + 2]];
          return Xk % 3 == 2 ? Sk = Sk.substring(0, Sk.length - 1) + "=" : Xk % 3 == 1 && (Sk = Sk.substring(0, Sk.length - 2) + "=="), Sk
        },
        GX = !1,
        VX = new Map,
        YX = (kk, ek, Ck) => {
          if (!kk || !KX(kk, ek) && "object" != typeof kk) return;
          const Xk = function(kk, ek) {
            let Ck = VX.get(kk);
            return Ck || (Ck = new Map, VX.set(kk, Ck)), Ck.has(ek) || Ck.set(ek, []), Ck.get(ek)
          }(Ck, kk.constructor.name);
          let Sk = Xk.indexOf(kk);
          return -1 === Sk && (Sk = Xk.length, Xk.push(kk)), Sk
        };

      function dX(kk, ek, Ck, Xk) {
        if (kk instanceof Array) return kk.map((kk => dX(kk, ek, Ck, Xk)));
        if (null === kk) return kk;
        if (kk instanceof Float32Array || kk instanceof Float64Array || kk instanceof Int32Array || kk instanceof Uint32Array || kk instanceof Uint8Array || kk instanceof Uint16Array || kk instanceof Int16Array || kk instanceof Int8Array || kk instanceof Uint8ClampedArray) return {
          rr_type: kk.constructor.name,
          args: [Object.values(kk)]
        };
        if (kk instanceof ArrayBuffer) return {
          rr_type: kk.constructor.name,
          base64: iX(kk)
        };
        if (kk instanceof DataView) return {
          rr_type: kk.constructor.name,
          args: [dX(kk.buffer, ek, Ck, Xk), kk.byteOffset, kk.byteLength]
        };
        if (kk instanceof HTMLImageElement) {
          const ek = kk.constructor.name,
            {
              src: Ck
            } = kk;
          return {
            rr_type: ek,
            src: Ck
          }
        }
        if (kk instanceof HTMLCanvasElement) {
          const ek = "HTMLImageElement";
          let Ck;
          try {
            Ck = kk.toDataURL(Xk.type, Xk.quality)
          } catch (kk) {
            throw function(kk) {
              "SecurityError" === (null == kk ? void 0 : kk.name) ? GX || (GX = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", kk)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", kk)
            }(kk), kk
          }
          return {
            rr_type: ek,
            src: Ck
          }
        }
        return kk instanceof ImageData ? {
          rr_type: kk.constructor.name,
          args: [dX(kk.data, ek, Ck, Xk), kk.width, kk.height]
        } : KX(kk, ek) || "object" == typeof kk ? {
          rr_type: kk.constructor.name,
          index: YX(kk, ek, Ck)
        } : kk
      }
      var uX = (kk, ek, Ck, Xk) => kk.map((kk => dX(kk, ek, Ck, Xk))),
        KX = (kk, ek) => {
          const Ck = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((kk => "function" == typeof ek[kk]));
          return Boolean(Ck.find((Ck => kk instanceof ek[Ck])))
        },
        QX = ["webgl", "webgl2"];

      function JX(kk) {
        return "nodeType" in kk
      }

      function PX(kk, ek, Ck, Sk) {
        const Tk = [];
        try {
          if (Sk) {
            const Sk = function(kk, ek, Ck) {
              const Sk = kk.GPUCanvasContext;
              if ((null == Sk ? void 0 : Sk.prototype) && "function" == typeof Sk.prototype.configure) return fk(Sk.prototype, "configure", (function(Sk) {
                return function(Tk) {
                  const wk = function(kk) {
                    const {
                      canvas: ek
                    } = kk;
                    return ek && "object" == typeof ek ? ek : null
                  }(this);
                  if (!wk || JX(wk) && cC(wk, ek, Ck, !0)) return Sk.call(this, Tk);
                  JX(wk) && !("__context" in wk) && (wk.__context = "webgpu");
                  const ik = function(kk) {
                    const ek = kk.GPUTextureUsage;
                    return ek ? ek.COPY_SRC | ek.RENDER_ATTACHMENT : null
                  }(kk);
                  return Sk.call(this, null !== ik && Tk ? Xk(Xk({}, Tk), {}, {
                    usage: "number" == typeof Tk.usage ? Tk.usage | ik : ik
                  }) : Tk)
                }
              }))
            }(kk, ek, Ck);
            Sk && Tk.push(Sk)
          }
          const wk = fk(kk.HTMLCanvasElement.prototype, "getContext", (function(kk) {
            return function(Xk) {
              const Tk = function(kk) {
                return "experimental-webgl" === kk ? "webgl" : kk
              }(Xk);
              for (var wk = arguments.length, ik = new Array(wk > 1 ? wk - 1 : 0), Gk = 1; Gk < wk; Gk++) ik[Gk - 1] = arguments[Gk];
              if (!cC(this, ek, Ck, !0) && ("__context" in this || (this.__context = Tk), Sk && QX.includes(Tk)))
                if (ik[0] && "object" == typeof ik[0]) {
                  const kk = ik[0];
                  kk.preserveDrawingBuffer || (kk.preserveDrawingBuffer = !0)
                } else ik.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return kk.apply(this, [Xk, ...ik])
            }
          }));
          Tk.push(wk)
        } catch (kk) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Tk.forEach((kk => kk()))
        }
      }

      function xX(kk, ek, Ck, Xk, Sk, Tk, wk) {
        const ik = [],
          Gk = Object.getOwnPropertyNames(kk);
        for (const Vk of Gk)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Vk)) try {
            if ("function" != typeof kk[Vk]) continue;
            const Gk = fk(kk, Vk, (function(kk) {
              return function() {
                for (var ik = arguments.length, Gk = new Array(ik), Yk = 0; Yk < ik; Yk++) Gk[Yk] = arguments[Yk];
                const dk = kk.apply(this, Gk);
                if (YX(dk, Tk, this), this.canvas && "tagName" in this.canvas && !cC(this.canvas, Xk, Sk, !0)) {
                  let Xk;
                  try {
                    Xk = uX(Gk, Tk, this, wk)
                  } catch (kk) {}
                  Xk && Ck(this.canvas, {
                    type: ek,
                    property: Vk,
                    args: Xk
                  })
                }
                return dk
              }
            }));
            ik.push(Gk)
          } catch (Tk) {
            const wk = uC(kk, Vk, {
              set(kk) {
                this.canvas && "tagName" in this.canvas && !cC(this.canvas, Xk, Sk, !0) && Ck(this.canvas, {
                  type: ek,
                  property: Vk,
                  args: [kk],
                  setter: !0
                })
              }
            });
            ik.push(wk)
          }
        return ik
      }
      var cX = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        AX = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", cX], {
          type: "text/javascript;charset=utf-8"
        });

      function yX(kk) {
        let ek;
        try {
          if (ek = AX && (self.URL || self.webkitURL).createObjectURL(AX), !ek) throw "";
          const Ck = new Worker(ek, {
            name: null == kk ? void 0 : kk.name
          });
          return Ck.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(ek)
          })), Ck
        } catch (ek) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(cX), {
            name: null == kk ? void 0 : kk.name
          })
        }
      }
      var UX = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function RX(kk) {
        for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
        console.warn(`[replay] canvas capture: ${kk}`, ...Ck)
      }
      var lX, pX, nX, fX = class {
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
            oe(this, "pendingCanvasMutations", new Map), oe(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), oe(this, "mirror", void 0), oe(this, "mutationCb", void 0), oe(this, "resetObservers", void 0), oe(this, "frozen", !1), oe(this, "locked", !1), oe(this, "rafIdTimestamp", null), oe(this, "rafIdFlush", null), oe(this, "refCount", 0), oe(this, "torndown", !1), oe(this, "resetFrameDedup", null), oe(this, "processMutation", ((kk, ek) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(kk) || this.pendingCanvasMutations.set(kk, []), this.pendingCanvasMutations.get(kk).push(ek)
            }));
            const {
              sampling: ek = "all",
              win: Ck,
              blockClass: Xk,
              blockSelector: Sk,
              recordCanvas: Tk,
              dataURLOptions: wk,
              resolutionScale: ik,
              canvasMasking: Gk
            } = kk;
            this.mutationCb = kk.mutationCb, this.mirror = kk.mirror, Tk && "all" === ek && this.initCanvasMutationObserver(Ck, Xk, Sk, wk), Tk && "number" == typeof ek && this.initCanvasFPSObserver(ek, Ck, Xk, Sk, {
              dataURLOptions: wk,
              resolutionScale: ik,
              canvasMasking: Gk
            })
          }
          initCanvasFPSObserver(kk, ek, Ck, Xk, Sk) {
            var wk = this;
            if (!("OffscreenCanvas" in ek)) return void RX("disabled because this browser does not support OffscreenCanvas");
            const ik = "number" == typeof Sk.resolutionScale && Number.isFinite(Sk.resolutionScale) ? Math.min(1, Math.max(.1, Sk.resolutionScale)) : 1,
              Gk = PX(ek, Ck, Xk, !0),
              Vk = new Map;
            let Yk;
            try {
              Yk = new yX
            } catch (kk) {
              return RX(`disabled because the encode worker did not start. ${UX}`, kk), void Gk()
            }
            let uk = !1;
            Yk.onerror = kk => {
              var ek;
              uk = !0, RX(`stopped because the encode worker failed. ${UX}`, kk), cancelAnimationFrame(Pk), null === (ek = Yk.terminate) || void 0 === ek || ek.call(Yk), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Yk.postMessage({
                resetFrameDedup: !0
              })
            }, Yk.onmessage = kk => {
              const {
                id: ek
              } = kk.data;
              if (Vk.set(ek, !1), !("base64" in kk.data)) return;
              const {
                base64: Ck,
                type: Xk,
                displayWidth: Sk,
                displayHeight: Tk
              } = kk.data;
              this.mutationCb({
                id: ek,
                type: dk["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Sk, Tk]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Ck
                      }],
                      type: Xk
                    }]
                  }, 0, 0, Sk, Tk]
                }],
                displayWidth: Sk,
                displayHeight: Tk
              })
            };
            let Kk = !1,
              Qk = !1;
            const Jk = 1e3 / kk;
            let Pk, xk = 0;
            const ck = kk => {
              var Gk;
              uk || (xk && Jk > kk - xk || (xk = kk, (() => {
                const kk = [],
                  Sk = ek => {
                    try {
                      ek.querySelectorAll("canvas").forEach((ek => {
                        cC(ek, Ck, Xk, !0) || kk.push(ek)
                      })), ek.querySelectorAll("*").forEach((kk => {
                        kk.shadowRoot && Sk(kk.shadowRoot)
                      }))
                    } catch (kk) {}
                  };
                return Sk(ek.document), kk
              })().forEach((Gk = Tk((function*(kk) {
                const ek = wk.mirror.getId(kk);
                if (-1 !== ek && !Vk.get(ek) && 0 !== kk.width && 0 !== kk.height) {
                  Vk.set(ek, !0);
                  try {
                    if (["webgl", "webgl2"].includes(kk.__context)) {
                      var Ck, Xk;
                      const Sk = kk.getContext(kk.__context);
                      if (null == Sk || null === (Ck = Sk.isContextLost) || void 0 === Ck ? void 0 : Ck.call(Sk)) return void Vk.set(ek, !1);
                      !1 === (null == Sk || null === (Xk = Sk.getContextAttributes()) || void 0 === Xk ? void 0 : Xk.preserveDrawingBuffer) && Sk.clear(Sk.COLOR_BUFFER_BIT)
                    }
                    const Tk = kk.clientWidth || kk.width,
                      wk = kk.clientHeight || kk.height,
                      Gk = Math.max(1, Math.round(Tk * ik)),
                      dk = Math.max(1, Math.round(wk * ik)),
                      uk = function(kk, ek, Ck, Xk, Sk, Tk) {
                        if (!kk || "function" != typeof kk.regionsFn) return;
                        let wk;
                        try {
                          wk = kk.regionsFn(ek)
                        } catch (kk) {
                          return XX
                        }
                        if (void 0 === wk) return;
                        if (!Array.isArray(wk) || !wk.every(SX)) return XX;
                        const ik = Ck / Sk,
                          Gk = Xk / Tk;
                        return wk.filter((kk => kk.width > 0 && kk.height > 0)).map((kk => {
                          const ek = Math.floor(kk.x * ik),
                            Ck = Math.floor(kk.y * Gk);
                          return {
                            x: ek,
                            y: Ck,
                            width: Math.ceil((kk.x + kk.width) * ik) - ek,
                            height: Math.ceil((kk.y + kk.height) * Gk) - Ck
                          }
                        }))
                      }(Sk.canvasMasking, kk, Gk, dk, Tk, wk);
                    if ("skip-frame" === uk) return Kk || (Kk = !0, RX("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Vk.set(ek, !1);
                    const Qk = yield createImageBitmap(kk, 1 > ik ? {
                      resizeWidth: Gk,
                      resizeHeight: dk,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Gk,
                      resizeHeight: dk
                    });
                    Yk.postMessage({
                      id: ek,
                      bitmap: Qk,
                      width: Gk,
                      height: dk,
                      displayWidth: Tk,
                      displayHeight: wk,
                      dataURLOptions: Sk.dataURLOptions,
                      maskRegions: uk
                    }, [Qk])
                  } catch (kk) {
                    Qk || (Qk = !0, RX("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", kk)), Vk.set(ek, !1)
                  }
                }
              })), function(kk) {
                return Gk.apply(this, arguments)
              }))), Pk = requestAnimationFrame(ck))
            };
            Pk = requestAnimationFrame(ck), this.resetObservers = () => {
              var kk;
              Gk(), cancelAnimationFrame(Pk), null === (kk = Yk.terminate) || void 0 === kk || kk.call(Yk), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(kk, ek, Ck, Xk) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Sk = PX(kk, ek, Ck, !1),
              Tk = function(kk, ek, Ck, Xk, Sk) {
                const Tk = [],
                  wk = Object.getOwnPropertyNames(ek.CanvasRenderingContext2D.prototype);
                for (const ik of wk) try {
                  if ("function" != typeof ek.CanvasRenderingContext2D.prototype[ik]) continue;
                  const wk = fk(ek.CanvasRenderingContext2D.prototype, ik, (function(Tk) {
                    return function() {
                      for (var wk = arguments.length, Gk = new Array(wk), Vk = 0; Vk < wk; Vk++) Gk[Vk] = arguments[Vk];
                      return cC(this.canvas, Ck, Xk, !0) || setTimeout((() => {
                        let Ck;
                        try {
                          Ck = uX(Gk, ek, this, Sk)
                        } catch (kk) {
                          return
                        }
                        kk(this.canvas, {
                          type: dk["2D"],
                          property: ik,
                          args: Ck
                        })
                      }), 0), Tk.apply(this, Gk)
                    }
                  }));
                  Tk.push(wk)
                } catch (Sk) {
                  const wk = uC(ek.CanvasRenderingContext2D.prototype, ik, {
                    set(ek) {
                      cC(this.canvas, Ck, Xk, !0) || kk(this.canvas, {
                        type: dk["2D"],
                        property: ik,
                        args: [ek],
                        setter: !0
                      })
                    }
                  });
                  Tk.push(wk)
                }
                return () => {
                  Tk.forEach((kk => kk()))
                }
              }(this.processMutation.bind(this), kk, ek, Ck, Xk),
              wk = function(kk, ek, Ck, Xk, Sk) {
                const Tk = [];
                return void 0 !== ek.WebGLRenderingContext && Tk.push(...xX(ek.WebGLRenderingContext.prototype, dk.WebGL, kk, Ck, Xk, ek, Sk)), void 0 !== ek.WebGL2RenderingContext && Tk.push(...xX(ek.WebGL2RenderingContext.prototype, dk.WebGL2, kk, Ck, Xk, ek, Sk)), () => {
                  Tk.forEach((kk => kk()))
                }
              }(this.processMutation.bind(this), kk, ek, Ck, Xk);
            this.resetObservers = () => {
              Sk(), Tk(), wk()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const kk = ek => {
              this.rafStamps.latestId = ek, this.rafIdTimestamp = requestAnimationFrame(kk)
            };
            this.rafIdTimestamp = requestAnimationFrame(kk)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((kk, ek) => {
              const Ck = this.mirror.getId(ek);
              this.flushPendingCanvasMutationFor(ek, Ck)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(kk, ek) {
            if (this.frozen || this.locked) return;
            const Ck = this.pendingCanvasMutations.get(kk);
            if (!Ck || -1 === ek) return;
            const Xk = Ck.map((kk => function(kk, ek) {
                if (null == kk) return {};
                var Ck, Xk, Sk = function(kk, ek) {
                  if (null == kk) return {};
                  var Ck = {};
                  for (var Xk in kk)
                    if ({}.hasOwnProperty.call(kk, Xk)) {
                      if (ek.includes(Xk)) continue;
                      Ck[Xk] = kk[Xk]
                    } return Ck
                }(kk, ek);
                if (Object.getOwnPropertySymbols) {
                  var Tk = Object.getOwnPropertySymbols(kk);
                  for (Xk = 0; Tk.length > Xk; Xk++) ek.includes(Ck = Tk[Xk]) || {}.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
                }
                return Sk
              }(kk, wk))),
              {
                type: Sk
              } = Ck[0];
            this.mutationCb({
              id: ek,
              type: Sk,
              commands: Xk
            }), this.pendingCanvasMutations.delete(kk)
          }
        },
        ZX = class {
          constructor(kk) {
            var ek;
            oe(this, "trackedLinkElements", new WeakSet), oe(this, "pendingDeferredSheets", new Set), oe(this, "mutationCb", void 0), oe(this, "adoptedStyleSheetCb", void 0), oe(this, "maskAllElementAttributes", void 0), oe(this, "maskAttributeFn", void 0), oe(this, "styleMirror", new nC), this.mutationCb = kk.mutationCb, this.adoptedStyleSheetCb = kk.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (ek = kk.maskAllElementAttributes) && void 0 !== ek && ek, this.maskAttributeFn = kk.maskAttributeFn
          }
          attachLinkElement(kk, ek) {
            "_cssText" in ek.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ek.id,
                attributes: ek.attributes
              }]
            }), this.trackLinkElement(kk)
          }
          beginDeferredLinkInlining(kk, ek) {
            if (-1 === ek || !kk.isConnected) return null;
            let Ck = null,
              Xk = null;
            try {
              Xk = kk.sheet, Xk && (Ck = function(kk) {
                const ek = [];
                let Ck = !1,
                  Xk = null;
                const Sk = new Map;

                function Tk(kk) {
                  const Sk = ek.pop();
                  if ("group" === Sk.kind) {
                    if (null === kk) {
                      for (; ek.length > 0 && "group" === ek[ek.length - 1].kind;) ek.pop();
                      return void Tk(null)
                    }
                    const Ck = ek[ek.length - 1];
                    return Ck.parts.push(kk), void(Ck.index += 1)
                  }
                  if (!Sk.importRule) return Ck = !0, void(Xk = kk);
                  wk(ek[ek.length - 1], Sk.importRule, kk)
                }

                function wk(kk, ek, Ck) {
                  try {
                    let Sk;
                    try {
                      Sk = Ck || Ve(ek)
                    } catch (kk) {
                      Sk = ek.cssText
                    }
                    try {
                      var Xk;
                      Sk && (null === (Xk = ek.styleSheet) || void 0 === Xk ? void 0 : Xk.href) && (Sk = qe(Sk, ek.styleSheet.href))
                    } catch (kk) {}
                    Sk && kk.parts.push(Sk), kk.index += 1
                  } catch (kk) {
                    Tk(null)
                  }
                }

                function ik(kk) {
                  const Ck = kk.rules[kk.index];
                  if ("sheet" === kk.kind && Qe(Ck)) {
                    const Xk = Sk.get(Ck);
                    return null === Xk ? (kk.parts.push(Ck.cssText), void(kk.index += 1)) : Xk ? void ek.push({
                      kind: "sheet",
                      sheet: Xk.sheet,
                      rules: Xk.rules,
                      sheetHref: Xk.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Ck
                    }) : void wk(kk, Ck, null)
                  }
                  if (function(kk, Ck) {
                      try {
                        const Xk = function(kk) {
                          const ek = kk;
                          if (!ek.cssRules || 0 === ek.cssRules.length) return null;
                          if (ek.media && "string" == typeof ek.media.mediaText) return `@media ${ek.media.mediaText} {`;
                          if (Je(kk)) {
                            if ("number" == typeof ek.type && 1 !== ek.type) return null;
                            const Ck = ek.style ? ek.style.cssText : "";
                            return `${kk.selectorText} {${Ck?" "+Ck:""}`
                          }
                          if ("containerName" in ek) return "string" != typeof ek.containerQuery || ek.containerName && !Pe.test(ek.containerName) ? null : `@container ${ek.containerName?`${ek.containerName} `:""}${ek.containerQuery} {`;
                          if ("string" == typeof ek.conditionText) {
                            let Xk = "";
                            try {
                              var Ck;
                              Xk = (null === (Ck = kk.constructor) || void 0 === Ck ? void 0 : Ck.name) || ""
                            } catch (kk) {
                              return null
                            }
                            return "" === Xk || "Object" === Xk || "CSSSupportsRule" === Xk ? `@supports ${ek.conditionText} {` : null
                          }
                          return "string" == typeof ek.name ? "keyText" in ek.cssRules[0] ? Pe.test(ek.name) ? `@keyframes ${ek.name} {` : null : "" === ek.name ? "@layer {" : xe.test(ek.name) ? `@layer ${ek.name} {` : null : null
                        }(kk);
                        if (null === Xk) return !1;
                        const Sk = Ck.sheetHref;
                        return ek.push({
                          kind: "group",
                          rules: Array.from(kk.cssRules),
                          sheetHref: Sk,
                          index: 0,
                          parts: [],
                          prelude: Sk ? qe(Xk, Sk) : Xk,
                          fixColons: "sheet" === Ck.kind && Je(kk) && kk.selectorText.includes(":")
                        }), !0
                      } catch (kk) {
                        return !1
                      }
                    }(Ck, kk)) return;
                  let Xk = Ck.cssText;
                  "sheet" === kk.kind && Je(Ck) && Ck.selectorText.includes(":") && (Xk = Ke(Xk)), kk.parts.push(kk.sheetHref ? qe(Xk, kk.sheetHref) : Xk), kk.index += 1
                }
                return function(kk) {
                  try {
                    const Ck = kk.rules || kk.cssRules;
                    if (!Ck) return !1;
                    Nk(Ck);
                    let Xk = kk.href;
                    !Xk && kk.ownerNode && (Xk = kk.ownerNode.baseURI);
                    const Tk = Array.from(Ck);
                    return ek.push({
                        kind: "sheet",
                        sheet: kk,
                        rules: Tk,
                        sheetHref: Xk,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(kk, ek) {
                        const Ck = [{
                          sheet: ek,
                          rules: kk,
                          index: 0
                        }];
                        for (; Ck.length > 0;) {
                          const ek = Ck[Ck.length - 1];
                          if (ek.index >= ek.rules.length) {
                            Ck.pop();
                            continue
                          }
                          const Xk = ek.rules[ek.index];
                          if (ek.index += 1, !Qe(Xk) || Sk.has(Xk)) continue;
                          let Tk = null;
                          try {
                            Tk = Xk.styleSheet
                          } catch (kk) {
                            Sk.set(Xk, null);
                            continue
                          }
                          if (Tk && !Ck.some((kk => kk.sheet === Tk))) try {
                            const kk = Tk.rules || Tk.cssRules;
                            if (!kk) continue;
                            Nk(kk);
                            let ek = Tk.href;
                            !ek && Tk.ownerNode && (ek = Tk.ownerNode.baseURI);
                            const wk = Array.from(kk);
                            Sk.set(Xk, {
                              sheet: Tk,
                              rules: wk,
                              sheetHref: ek
                            }), Ck.push({
                              sheet: Tk,
                              rules: wk,
                              index: 0
                            })
                          } catch (kk) {}
                        }
                      }(Tk, kk), !0
                  } catch (kk) {
                    return !1
                  }
                }(kk) || (Ck = !0), {
                  advance(kk) {
                    if (Ck) return !0;
                    const Sk = ak();
                    let wk = kk > 0 ? kk : 1;
                    try {
                      for (; !Ck && wk > 0;) {
                        const Ck = ek[ek.length - 1];
                        if (Ck.index >= Ck.rules.length) {
                          let ek = null;
                          try {
                            if ("group" === Ck.kind) {
                              const kk = Ck.prelude + Ck.parts.join("") + "}";
                              ek = Ck.fixColons ? Ke(kk) : kk
                            } else ek = Ge(Ck.parts.join(""))
                          } catch (kk) {}
                          Tk(ek)
                        } else {
                          wk -= 1;
                          try {
                            ik(Ck)
                          } catch (kk) {
                            Tk(null)
                          }
                        }
                      }
                    } catch (kk) {
                      Ck = !0, Xk = null
                    } finally {
                      Fk(ak() - Sk)
                    }
                    return Ck
                  },
                  text: () => Ck ? Xk : null,
                  remainingRules() {
                    if (Ck) return 0;
                    let kk = 0;
                    for (const Ck of ek) kk += Ck.rules.length - Ck.index;
                    return kk
                  }
                }
              }(Xk))
            } catch (kk) {}
            if (!Ck || !Xk) return Ce(), null;
            const Sk = Ck;
            let Tk = !1;
            const wk = {
              sheet: Xk,
              invalidate() {
                Tk = !0
              }
            };
            this.pendingDeferredSheets.add(wk);
            let ik = !1;
            return {
              advance: Ck => {
                if (ik) return !0;
                const Gk = ak(),
                  Vk = Mk();
                let Yk = !0;
                try {
                  if (Tk) return ik = !0, Ce(), !0;
                  if (!Sk.advance(Ck)) return Yk = !1, !1;
                  ik = !0;
                  const wk = Sk.text();
                  if (!kk.isConnected) return !0;
                  let Gk = null;
                  try {
                    Gk = kk.sheet
                  } catch (kk) {}
                  return Gk !== Xk ? (Ce(), !0) : wk ? (this.emitCssTextMutation(kk, ek, wk), !0) : (Ce(), !0)
                } finally {
                  Yk && this.pendingDeferredSheets.delete(wk), jk(dk = ak() - Gk, null != (uk = Vk) ? uk : qk) || (vk.totalMs += dk, dk > vk.slowestSliceMs && (vk.slowestSliceMs = dk))
                }
                var dk, uk
              },
              remainingRules: () => Sk.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(wk)
              }
            }
          }
          onCssomSheetMutation(kk) {
            if (kk && 0 !== this.pendingDeferredSheets.size)
              for (const ek of this.pendingDeferredSheets) ek.sheet === kk && (this.pendingDeferredSheets.delete(ek), ek.invalidate())
          }
          inlineDeferredLinkElement(kk, ek) {
            var Ck;
            null === (Ck = this.beginDeferredLinkInlining(kk, ek)) || void 0 === Ck || Ck.advance(1 / 0)
          }
          emitCssTextMutation(kk, ek, Ck) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ek,
                attributes: {
                  _cssText: Re({
                    element: kk,
                    name: "_cssText",
                    value: Ck,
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
          adoptStyleSheets(kk, ek) {
            if (0 === kk.length) return;
            const Ck = {
                id: ek,
                styleIds: []
              },
              Xk = [];
            for (const Sk of kk) {
              let kk;
              if (this.styleMirror.has(Sk)) kk = this.styleMirror.getId(Sk);
              else {
                const ek = this.styleMirror.add(Sk);
                kk = ek;
                const Ck = ak();
                try {
                  Bk((() => {
                    try {
                      const kk = Sk.rules || Sk.cssRules;
                      kk && Nk(kk)
                    } catch (kk) {}
                    Xk.push({
                      styleId: ek,
                      rules: Array.from(Sk.rules || CSSRule, ((kk, ek) => ({
                        rule: ue(kk, Sk.href),
                        index: ek
                      })))
                    })
                  }))
                } finally {
                  Fk(ak() - Ck)
                }
              }
              Ck.styleIds.push(kk)
            }
            Xk.length > 0 && (Ck.styles = Xk), this.adoptedStyleSheetCb(Ck)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Be.forEach((kk => kk.abort())), Be.clear()
          }
          trackStylesheetInLinkElement(kk) {}
        },
        aX = class {
          constructor() {
            oe(this, "nodeMap", new WeakMap), oe(this, "active", !1)
          }
          inOtherBuffer(kk, ek) {
            const Ck = this.nodeMap.get(kk);
            return Ck && Array.from(Ck).some((kk => kk !== ek))
          }
          add(kk, ek) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(kk, (this.nodeMap.get(kk) || new Set).add(ek))
          }
          destroy() {}
        },
        qX = !1;
      try {
        if (2 !== Array.from([1], (kk => 2 * kk))[0]) {
          var bX;
          const kk = document.createElement("iframe");
          document.body.appendChild(kk), Array.from = (null === (bX = kk.contentWindow) || void 0 === bX ? void 0 : bX.Array.from) || Array.from, document.body.removeChild(kk)
        }
      } catch (kk) {
        console.debug("Unable to override Array.from", kk)
      }
      var rX = new ce,
        MX = new Set([Gk.Mutation, Gk.MediaInteraction, Gk.StyleSheetRule, Gk.CanvasMutation, Gk.Font, Gk.Log, Gk.StyleDeclaration, Gk.AdoptedStyleSheet]);

      function jX(kk) {
        const ek = window;
        if ("function" == typeof ek.requestIdleCallback) {
          const Ck = ek.requestIdleCallback(kk, {
            timeout: 2e3
          });
          return {
            cancel() {
              var kk;
              return null === (kk = ek.cancelIdleCallback) || void 0 === kk ? void 0 : kk.call(ek, Ck)
            }
          }
        }
        const Ck = setTimeout(kk, 250);
        return {
          cancel: () => clearTimeout(Ck)
        }
      }

      function LX() {
        let kk, ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Ck = !1,
          Sk = !1;
        const {
          emit: Tk,
          checkoutEveryNms: wk,
          checkoutEveryNth: Vk,
          blockClass: Yk = "rr-block",
          blockSelector: dk = null,
          ignoreClass: uk = "rr-ignore",
          ignoreSelector: Kk = null,
          maskTextClass: Qk = "rr-mask",
          maskTextSelector: Jk = null,
          inlineStylesheet: Pk = !0,
          inlineStylesheetBudgetRules: xk,
          maskAllInputs: ck,
          maskInputOptions: Ak,
          slimDOMOptions: yk,
          maskInputFn: Uk,
          maskTextFn: Rk,
          maskAllElementAttributes: lk = !1,
          maskAttributeFn: pk,
          hooks: nk,
          packFn: fk,
          sampling: ak = {},
          dataURLOptions: qk = {},
          canvasResolutionScale: bk,
          canvasMasking: Mk,
          mousemoveWait: jk,
          recordDOM: Lk = !0,
          recordCanvas: zk = !1,
          recordCrossOriginIframes: hk = !1,
          recordAfter: Dk = ("DOMContentLoaded" === ek.recordAfter ? ek.recordAfter : "load"),
          userTriggeredOnInput: Ek = !1,
          collectFonts: sk = !1,
          inlineImages: Ik = !1,
          plugins: tk,
          keepIframeSrcFn: Wk = () => !1,
          ignoreCSSAttributes: Hk = new Set([]),
          attributeFilter: vk,
          errorHandler: gk
        } = ek;
        ! function(kk) {
          qC = kk
        }(gk);
        const Nk = Xk({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, qk),
          Bk = !hk || window.parent === window;
        let Fk = !1;
        if (!Bk) try {
          window.parent.document && (Fk = !1)
        } catch (ek) {
          Fk = !0
        }
        if (Bk && !Tk) throw new Error("emit function is required");
        if (!Bk && !Fk) return () => {};
        void 0 !== jk && void 0 === ak.mousemove && (ak.mousemove = jk), rX.reset();
        const ke = !0 === ck ? {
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
          } : void 0 !== Ak ? Ak : {
            password: !0
          },
          Ce = SC(void 0 !== yk && yk);
        let Se;
        ! function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in kk && !kk.NodeList.prototype.forEach && (kk.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in kk && !kk.DOMTokenList.prototype.forEach && (kk.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let oe = 0;
        const Te = new Map;
        let we, ie;
        const Ge = kk => {
          for (const ek of tk || []) ek.eventProcessor && (kk = ek.eventProcessor(kk));
          return fk && !Fk && (kk = fk(kk)), kk
        };
        lX = (kk, ek) => {
          var Ck;
          const Xk = kk;
          if (Xk.timestamp = KC(), !(null === (Ck = DC[0]) || void 0 === Ck ? void 0 : Ck.isFrozen()) || Xk.type === ik.FullSnapshot || Xk.type === ik.IncrementalSnapshot && MX.has(Xk.data.source) || DC.forEach((kk => kk.unfreeze())), Bk) null == Tk || Tk(Ge(Xk), ek);
          else if (Fk) {
            const kk = {
              type: "rrweb",
              event: Ge(Xk),
              origin: window.location.origin,
              isCheckout: ek
            };
            window.parent.postMessage(kk, "*")
          }
          if (Xk.type === ik.FullSnapshot) Se = Xk, oe = 0;
          else if (Xk.type === ik.IncrementalSnapshot) {
            if (Xk.data.source === Gk.Mutation && Xk.data.isAttachIframe) return;
            oe++, (Vk && oe >= Vk || wk && Xk.timestamp - Se.timestamp > wk) && pX(!0)
          }
        };
        const Ve = kk => {
            if (kk.removes && kk.removes.length > 0) {
              const ek = kk.adds.length > 0 ? new Set(kk.adds.map((kk => kk.node.id))) : null,
                Ck = new Set;
              if (kk.adds.length > 0)
                for (const Xk of kk.adds) {
                  const kk = rX.getNode(Xk.node.id);
                  kk && "IFRAME" === kk.nodeName && Ck.add(kk)
                }
              kk.removes.forEach((kk => {
                let {
                  id: Xk
                } = kk;
                if (ek && ek.has(Xk)) return;
                const Sk = Ke.getIframeElementById(Xk);
                Sk && Ck.has(Sk) ? Ke.forgetIframeId(Xk) : (null == we || we(Xk), Ke.removeIframeById(Xk))
              })), null == ie || ie(), Ke.cleanupDetachedIframes()
            }
            lX({
              type: ik.IncrementalSnapshot,
              data: Xk({
                source: Gk.Mutation
              }, kk)
            })
          },
          Ye = kk => lX({
            type: ik.IncrementalSnapshot,
            data: Xk({
              source: Gk.Scroll
            }, kk)
          }),
          de = kk => lX({
            type: ik.IncrementalSnapshot,
            data: Xk({
              source: Gk.CanvasMutation
            }, kk)
          }),
          ue = new ZX({
            mutationCb: Ve,
            adoptedStyleSheetCb: kk => lX({
              type: ik.IncrementalSnapshot,
              data: Xk({
                source: Gk.AdoptedStyleSheet
              }, kk)
            }),
            maskAllElementAttributes: lk,
            maskAttributeFn: pk
          }),
          Ke = new eX({
            mirror: rX,
            mutationCb: Ve,
            stylesheetManager: ue,
            recordCrossOriginIframes: hk,
            wrappedEmit: lX
          });
        for (const Xk of tk || []) Xk.getMirror && Xk.getMirror({
          nodeMirror: rX,
          crossOriginIframeMirror: Ke.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Ke.crossOriginIframeStyleMirror
        });
        const Qe = new aX,
          Je = null == Mk ? void 0 : Mk.configured;
        nX = new fX({
          recordCanvas: zk,
          mutationCb: de,
          win: window,
          blockClass: Yk,
          blockSelector: dk,
          mirror: rX,
          sampling: ak.canvas,
          dataURLOptions: Nk,
          resolutionScale: bk,
          canvasMasking: Mk
        });
        const Pe = new CX({
          mutationCb: Ve,
          scrollCb: Ye,
          bypassOptions: {
            blockClass: Yk,
            blockSelector: dk,
            maskTextClass: Qk,
            maskTextSelector: Jk,
            inlineStylesheet: Pk,
            maskInputOptions: ke,
            dataURLOptions: Nk,
            maskTextFn: Rk,
            maskInputFn: Uk,
            maskAllElementAttributes: lk,
            maskAttributeFn: pk,
            recordCanvas: zk,
            canvasMaskingConfigured: Je,
            inlineImages: Ik,
            sampling: ak,
            slimDOMOptions: Ce,
            iframeManager: Ke,
            stylesheetManager: ue,
            canvasManager: nX,
            keepIframeSrcFn: Wk,
            processedNodeManager: Qe,
            attributeFilter: vk
          },
          mirror: rX
        });
        pX = function() {
          let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Lk) {
            mk(xk);
            try {
              if (lX({
                  type: ik.Meta,
                  data: {
                    href: window.location.href,
                    width: PC(),
                    height: JC()
                  }
                }, ek), Ck) return;
              null == kk || kk.cancel(), kk = void 0, ue.reset(), Pe.init(), DC.forEach((kk => kk.lock()));
              let Xk = null,
                Sk = [];
              try {
                Xk = function(kk, ek) {
                  const {
                    mirror: Ck = new ce,
                    blockClass: Xk = "rr-block",
                    blockSelector: Sk = null,
                    maskTextClass: Tk = "rr-mask",
                    maskTextSelector: wk = null,
                    inlineStylesheet: ik = !0,
                    inlineImages: Gk = !1,
                    recordCanvas: Vk = !1,
                    canvasMaskingConfigured: Yk,
                    maskAllInputs: dk = !1,
                    maskTextFn: uk,
                    maskInputFn: Kk,
                    maskAllElementAttributes: Qk = !1,
                    maskAttributeFn: Jk,
                    slimDOM: Pk = !1,
                    dataURLOptions: xk,
                    preserveWhiteSpace: ck,
                    onSerialize: Ak,
                    onIframeLoad: yk,
                    iframeLoadTimeout: Uk,
                    onIframeListenerRegistered: Rk,
                    onStylesheetLoad: lk,
                    stylesheetLoadTimeout: pk,
                    keepIframeSrcFn: nk = () => !1,
                    maxDepth: fk,
                    inlineStylesheetBudgetRules: Zk
                  } = ek || {}, ak = !0 === dk ? {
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
                  } : !1 === dk ? {
                    password: !0
                  } : dk, qk = SC(Pk);
                  mk(Zk);
                  try {
                    return XC(kk, {
                      doc: kk,
                      mirror: Ck,
                      blockClass: Xk,
                      blockSelector: Sk,
                      maskTextClass: Tk,
                      maskTextSelector: wk,
                      skipChild: !1,
                      inlineStylesheet: ik,
                      maskInputOptions: ak,
                      maskTextFn: uk,
                      maskInputFn: Kk,
                      maskAllElementAttributes: Qk,
                      maskAttributeFn: Jk,
                      slimDOMOptions: qk,
                      dataURLOptions: xk,
                      inlineImages: Gk,
                      recordCanvas: Vk,
                      canvasMaskingConfigured: Yk,
                      preserveWhiteSpace: ck,
                      onSerialize: Ak,
                      onIframeLoad: yk,
                      iframeLoadTimeout: Uk,
                      onIframeListenerRegistered: Rk,
                      onStylesheetLoad: lk,
                      stylesheetLoadTimeout: pk,
                      keepIframeSrcFn: nk,
                      newlyAddedElement: !1,
                      maxDepth: fk
                    })
                  } finally {
                    Ok()
                  }
                }(document, {
                  mirror: rX,
                  blockClass: Yk,
                  blockSelector: dk,
                  maskTextClass: Qk,
                  maskTextSelector: Jk,
                  inlineStylesheet: Pk,
                  maskAllInputs: ke,
                  inlineStylesheetBudgetRules: xk,
                  maskTextFn: Rk,
                  maskInputFn: Uk,
                  maskAllElementAttributes: lk,
                  maskAttributeFn: pk,
                  slimDOM: Ce,
                  dataURLOptions: Nk,
                  recordCanvas: zk,
                  canvasMaskingConfigured: Je,
                  inlineImages: Ik,
                  onSerialize(kk) {
                    RC(kk, rX) && Ke.addIframe(kk), lC(kk, rX) && ue.trackLinkElement(kk), pC(kk) && Pe.addShadowRoot(Zk.shadowRoot(kk), document)
                  },
                  onIframeLoad(kk, ek) {
                    Ke.attachIframe(kk, ek), Pe.observeAttachShadow(kk)
                  },
                  onIframeListenerRegistered(kk, ek) {
                    Ke.registerLoadListenerDisposer(kk, ek)
                  },
                  onStylesheetLoad(kk, ek) {
                    ue.attachLinkElement(kk, ek)
                  },
                  keepIframeSrcFn: Wk
                })
              } finally {
                Sk = ee()
              }
              if (Ck) return;
              if (!Xk) return console.warn("Failed to snapshot the document");
              if (lX({
                  type: ik.FullSnapshot,
                  data: {
                    node: Xk,
                    initialOffset: QC(window)
                  }
                }, ek), Ck) return;
              if (DC.forEach((kk => kk.unlock())), nX.onFullSnapshot(), Sk.length) {
                const ek = function(kk, ek, Ck) {
                  let Xk = !1,
                    Sk = null,
                    Tk = 0,
                    wk = null;
                  const ik = () => null !== wk || kk.length > Tk,
                    Gk = () => {
                      const Ck = kk[Tk];
                      kk[Tk] = null, Tk += 1, Ck && iC((() => {
                        wk = ek.beginDeferredLinkInlining(Ck, rX.getId(Ck))
                      }))
                    },
                    Vk = () => {
                      if (!wk) return;
                      const kk = wk;
                      let ek = !0;
                      iC((() => {
                        ek = kk.advance(200)
                      })), ek && (wk = null)
                    },
                    Yk = kk => {
                      if (Sk = null, Xk) return;
                      let ek = 0;
                      do {
                        try {
                          wk || Gk(), Vk()
                        } catch (kk) {
                          null == wk || wk.discard(), wk = null, Xe(1)
                        }
                        ek += 1
                      } while (!Xk && ik() && (kk ? !kk.didTimeout && kk.timeRemaining() > 5 : 10 > ek));
                      Xk || (ik() ? Sk = jX(Yk) : Ck())
                    };
                  return Sk = jX(Yk), {
                    cancel() {
                      Xk = !0, null == wk || wk.discard(), wk = null, null == Sk || Sk.cancel(), Sk = null
                    },
                    flush() {
                      if (Xk) return;
                      Xk = !0, null == Sk || Sk.cancel(), Sk = null;
                      let ek = 0,
                        Yk = 0;
                      for (; ik() && 50 > ek;) {
                        wk || Gk();
                        const Ck = wk;
                        if (Ck)
                          if (Math.floor(Ck.remainingRules() / 200) + 1 > 50 - ek) Ck.discard(), wk = null, Yk += 1;
                          else {
                            try {
                              Vk()
                            } catch (kk) {
                              null == wk || wk.discard(), wk = null, Yk += 1
                            }
                            ek += 1
                          }
                      }
                      if (ik() || Yk > 0) {
                        let ek = Yk + (null !== wk ? 1 : 0);
                        for (let Ck = Tk; kk.length > Ck; Ck++) null !== kk[Ck] && (ek += 1);
                        Xe(ek), null == wk || wk.discard(), wk = null
                      }
                      Ck()
                    }
                  }
                }(Sk, ue, (() => {
                  kk === ek && (kk = void 0)
                }));
                kk = ek
              }
              hk && Ke.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ue.adoptStyleSheets(document.adoptedStyleSheets, rX.getId(document))
            } finally {
              Ok()
            }
          }
        };
        try {
          const ek = [];
          ek.push(TC("pagehide", (() => {
            try {
              null == kk || kk.flush()
            } catch (ek) {}
            kk = void 0
          }), window));
          for (const kk of ["visibilitychange", "freeze", "resume"]) ek.push(TC(kk, rk, document));
          we = kk => {
            const Ck = Te.get(kk);
            Ck && (Ck.forEach((kk => {
              iC(kk);
              const Ck = ek.indexOf(kk); - 1 !== Ck && ek.splice(Ck, 1)
            })), Te.delete(kk))
          }, ie = () => {
            for (const [ek] of Te) {
              const Ck = rX.getNode(ek);
              if (Ck) try {
                Ck.contentDocument && Ck.contentDocument.defaultView || null == we || we(ek)
              } catch (kk) {
                null == we || we(ek)
              } else null == we || we(ek)
            }
          };
          const Tk = kk => {
            var ek;
            return hC(NC)({
              mutationCb: Ve,
              mousemoveCb: (kk, ek) => lX({
                type: ik.IncrementalSnapshot,
                data: {
                  source: ek,
                  positions: kk
                }
              }),
              mouseInteractionCb: kk => lX({
                type: ik.IncrementalSnapshot,
                data: Xk({
                  source: Gk.MouseInteraction
                }, kk)
              }),
              scrollCb: Ye,
              viewportResizeCb: kk => lX({
                type: ik.IncrementalSnapshot,
                data: Xk({
                  source: Gk.ViewportResize
                }, kk)
              }),
              inputCb: kk => lX({
                type: ik.IncrementalSnapshot,
                data: Xk({
                  source: Gk.Input
                }, kk)
              }),
              mediaInteractionCb: kk => lX({
                type: ik.IncrementalSnapshot,
                data: Xk({
                  source: Gk.MediaInteraction
                }, kk)
              }),
              styleSheetRuleCb: kk => lX({
                type: ik.IncrementalSnapshot,
                data: Xk({
                  source: Gk.StyleSheetRule
                }, kk)
              }),
              styleDeclarationCb: kk => lX({
                type: ik.IncrementalSnapshot,
                data: Xk({
                  source: Gk.StyleDeclaration
                }, kk)
              }),
              canvasMutationCb: de,
              fontCb: kk => lX({
                type: ik.IncrementalSnapshot,
                data: Xk({
                  source: Gk.Font
                }, kk)
              }),
              selectionCb(kk) {
                lX({
                  type: ik.IncrementalSnapshot,
                  data: Xk({
                    source: Gk.Selection
                  }, kk)
                })
              },
              customElementCb(kk) {
                lX({
                  type: ik.IncrementalSnapshot,
                  data: Xk({
                    source: Gk.CustomElement
                  }, kk)
                })
              },
              blockClass: Yk,
              ignoreClass: uk,
              ignoreSelector: Kk,
              maskTextClass: Qk,
              maskTextSelector: Jk,
              maskInputOptions: ke,
              inlineStylesheet: Pk,
              sampling: ak,
              recordDOM: Lk,
              recordCanvas: zk,
              canvasMaskingConfigured: Je,
              inlineImages: Ik,
              userTriggeredOnInput: Ek,
              collectFonts: sk,
              doc: kk,
              maskInputFn: Uk,
              maskTextFn: Rk,
              maskAllElementAttributes: lk,
              maskAttributeFn: pk,
              keepIframeSrcFn: Wk,
              blockSelector: dk,
              slimDOMOptions: Ce,
              dataURLOptions: Nk,
              mirror: rX,
              iframeManager: Ke,
              stylesheetManager: ue,
              shadowDomManager: Pe,
              processedNodeManager: Qe,
              canvasManager: nX,
              ignoreCSSAttributes: Hk,
              attributeFilter: vk,
              plugins: (null == tk || null === (ek = tk.filter((kk => kk.observer))) || void 0 === ek ? void 0 : ek.map((kk => ({
                name: kk.name,
                observer: kk.observer,
                options: kk.options,
                callback: ek => lX({
                  type: ik.Plugin,
                  data: {
                    plugin: kk.name,
                    payload: ek
                  }
                })
              })))) || []
            }, nk)
          };
          Ke.addLoadListener((kk => {
            try {
              const Ck = rX.getId(kk),
                Xk = Tk(kk.contentDocument);
              if ("function" == typeof Xk && (ek.push(Xk), -1 !== Ck)) {
                let kk = Te.get(Ck);
                kk || (kk = new Set, Te.set(Ck, kk)), kk.add(Xk)
              }
            } catch (ek) {
              console.warn(ek)
            }
          })), Ke.addPageHideListener((kk => {
            const ek = rX.getId(kk);
            null == we || we(ek), tC(kk)
          }));
          let wk = -1;
          const Vk = kk => lX({
              type: ik.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: kk
              }
            }),
            xk = () => {
              var kk, ek, Ck, Xk;
              const Sk = document,
                Tk = null !== (kk = null !== (ek = null !== (Ck = null !== (Xk = Sk.fullscreenElement) && void 0 !== Xk ? Xk : Sk.webkitFullscreenElement) && void 0 !== Ck ? Ck : Sk.mozFullScreenElement) && void 0 !== ek ? ek : Sk.msFullscreenElement) && void 0 !== kk ? kk : null,
                ik = Tk ? rX.getId(Tk) : -1;
              ik !== wk && (-1 !== wk && Vk({
                id: wk,
                enter: !1
              }), wk = ik, -1 !== ik && Vk({
                id: ik,
                enter: !0
              }))
            },
            ck = () => {
              if (Ck || Sk) return;
              if (Sk = !0, pX(), Ck) return;
              const kk = Tk(document);
              Ck ? "function" == typeof kk && GC([kk]) : ("function" == typeof kk && ek.push(kk), ek.push(TC("fullscreenchange", xk)), ek.push(TC("webkitfullscreenchange", xk)), ek.push(TC("mozfullscreenchange", xk)), ek.push(TC("MSFullscreenChange", xk)), qX = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? ck() : (ek.push(TC("DOMContentLoaded", (() => {
            lX({
              type: ik.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Dk && setTimeout(ck, 0)
          }))), ek.push(TC("load", (() => {
            lX({
              type: ik.Load,
              data: {}
            }), "load" === Dk && ck()
          }), window))), () => {
            Ck = !0;
            try {
              null == kk || kk.flush()
            } catch (ek) {}
            kk = void 0, GC(ek), Qe.destroy(), Ke.removeLoadListener(), Ke.destroy(), Te.clear(), Pe.reset(), rX.reset(), qX = !1, qC = void 0
          }
        } catch (ek) {
          console.warn(ek)
        }
      }
      LX.addCustomEvent = (kk, ek) => {
        if (!qX) throw new Error("please add custom event after start recording");
        lX({
          type: ik.Custom,
          data: {
            tag: kk,
            payload: ek
          }
        })
      }, LX.freezePage = () => {
        DC.forEach((kk => kk.freeze()))
      }, LX.takeFullSnapshot = kk => {
        if (!qX) throw new Error("please take full snapshot after start recording");
        pX(kk)
      }, LX.isRecording = () => qX, LX.mirror = rX, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var zX = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${zX.source}`, "i"), new RegExp(zX.source, "gi"), "0".repeat(32), "0".repeat(16);
      var hX = Object.create(null);

      function DX(kk) {
        return DX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        }, DX(kk)
      }

      function EX(kk, ek, Ck) {
        return (ek = function(kk) {
          var ek = function(kk) {
            if ("object" != DX(kk) || !kk) return kk;
            var ek = kk[Symbol.toPrimitive];
            if (void 0 !== ek) {
              var Ck = ek.call(kk, "string");
              if ("object" != DX(Ck)) return Ck;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(kk)
          }(kk);
          return "symbol" == DX(ek) ? ek : ek + ""
        }(ek)) in kk ? Object.defineProperty(kk, ek, {
          value: Ck,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : kk[ek] = Ck, kk
      }
      hX.Node = Object.create(null), hX.ShadowRoot = Object.create(null), hX.MutationObserver = Object.create(null), hX.Element = Object.create(null);
      var sX = class {
          constructor(kk) {
            EX(this, "fileName", void 0), EX(this, "functionName", void 0), EX(this, "lineNumber", void 0), EX(this, "columnNumber", void 0), this.fileName = kk.fileName || "", this.functionName = kk.functionName || "", this.lineNumber = kk.lineNumber, this.columnNumber = kk.columnNumber
          }
          toString() {
            const kk = this.lineNumber || "",
              ek = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${kk}:${ek})` : `${this.fileName}:${kk}:${ek}`
          }
        },
        IX = /(^|@)\S+:\d+/,
        tX = /^\s*at .*(\S+:\d+|\(native\))/m,
        WX = /^(eval@)?(\[native code])?$/,
        HX = {
          parse(kk) {
            return kk ? void 0 !== kk.stacktrace || void 0 !== kk["opera#sourceloc"] ? this.parseOpera(kk) : kk.stack && kk.stack.match(tX) ? this.parseV8OrIE(kk) : kk.stack ? this.parseFFOrSafari(kk) : [] : []
          },
          extractLocation(kk) {
            if (-1 === kk.indexOf(":")) return [kk];
            const ek = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(kk.replace(/[()]/g, ""));
            if (!ek) throw new Error(`Cannot parse given url: ${kk}`);
            return [ek[1], ek[2] || void 0, ek[3] || void 0]
          },
          parseV8OrIE(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !!kk.match(tX)
            }), this).map((function(kk) {
              kk.indexOf("(eval ") > -1 && (kk = kk.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let ek = kk.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Ck = ek.match(/ (\((.+):(\d+):(\d+)\)$)/);
              ek = Ck ? ek.replace(Ck[0], "") : ek;
              const Xk = ek.split(/\s+/).slice(1),
                Sk = this.extractLocation(Ck ? Ck[1] : Xk.pop());
              return new sX({
                functionName: Xk.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Sk[0]) > -1 ? void 0 : Sk[0],
                lineNumber: Sk[1],
                columnNumber: Sk[2]
              })
            }), this)
          },
          parseFFOrSafari(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !kk.match(WX)
            }), this).map((function(kk) {
              if (kk.indexOf(" > eval") > -1 && (kk = kk.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === kk.indexOf("@") && -1 === kk.indexOf(":")) return new sX({
                functionName: kk
              });
              {
                const ek = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Ck = kk.match(ek),
                  Xk = Ck && Ck[1] ? Ck[1] : void 0,
                  Sk = this.extractLocation(kk.replace(ek, ""));
                return new sX({
                  functionName: Xk,
                  fileName: Sk[0],
                  lineNumber: Sk[1],
                  columnNumber: Sk[2]
                })
              }
            }), this)
          },
          parseOpera(kk) {
            return !kk.stacktrace || kk.message.indexOf("\n") > -1 && kk.message.split("\n").length > kk.stacktrace.split("\n").length ? this.parseOpera9(kk) : kk.stack ? this.parseOpera11(kk) : this.parseOpera10(kk)
          },
          parseOpera9(kk) {
            const ek = /Line (\d+).*script (?:in )?(\S+)/i,
              Ck = kk.message.split("\n"),
              Xk = [];
            for (let Sk = 2, Tk = Ck.length; Tk > Sk; Sk += 2) {
              const kk = ek.exec(Ck[Sk]);
              kk && Xk.push(new sX({
                fileName: kk[2],
                lineNumber: parseFloat(kk[1])
              }))
            }
            return Xk
          },
          parseOpera10(kk) {
            const ek = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Ck = kk.stacktrace.split("\n"),
              Xk = [];
            for (let Sk = 0, Tk = Ck.length; Tk > Sk; Sk += 2) {
              const kk = ek.exec(Ck[Sk]);
              kk && Xk.push(new sX({
                functionName: kk[3] || void 0,
                fileName: kk[2],
                lineNumber: parseFloat(kk[1])
              }))
            }
            return Xk
          },
          parseOpera11(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !!kk.match(IX) && !kk.match(/^Error created at/)
            }), this).map((function(kk) {
              const ek = kk.split("@"),
                Ck = this.extractLocation(ek.pop());
              return new sX({
                functionName: (ek.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Ck[0],
                lineNumber: Ck[1],
                columnNumber: Ck[2]
              })
            }), this)
          }
        };

      function vX(kk) {
        if (!kk || !kk.outerHTML) return "";
        let ek = "";
        for (; kk.parentElement;) {
          let Ck = kk.localName;
          if (!Ck) break;
          Ck = Ck.toLowerCase();
          const Xk = kk.parentElement,
            Sk = [];
          if (Xk.children && Xk.children.length > 0)
            for (let kk = 0; Xk.children.length > kk; kk++) {
              const ek = Xk.children[kk];
              ek.localName && ek.localName.toLowerCase && ek.localName.toLowerCase() === Ck && Sk.push(ek)
            }
          Sk.length > 1 && (Ck += `:eq(${Sk.indexOf(kk)})`), ek = Ck + (ek ? ">" + ek : ""), kk = Xk
        }
        return ek
      }

      function mX(kk) {
        return Array.isArray(kk)
      }

      function OX(kk) {
        return "object" == typeof kk && null !== kk && !mX(kk)
      }

      function gX(kk, ek) {
        if (0 === ek) return !0;
        const Ck = Object.keys(kk);
        for (const Xk of Ck)
          if (OX(kk[Xk]) && gX(kk[Xk], ek - 1)) return !0;
        return !1
      }

      function NX(kk, ek) {
        const Ck = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Ck, ek);
        const Xk = [],
          Sk = [];
        return JSON.stringify(kk, (function(kk, ek) {
          if (Xk.length > 0) {
            const Ck = Xk.indexOf(this);
            ~Ck ? Xk.splice(Ck + 1) : Xk.push(this), ~Ck ? Sk.splice(Ck, 1 / 0, kk) : Sk.push(kk), ~Xk.indexOf(ek) && (ek = Xk[0] === ek ? "[Circular ~]" : "[Circular ~." + Sk.slice(0, Xk.indexOf(ek)).join(".") + "]")
          } else Xk.push(ek);
          if (null === ek) return ek;
          if (void 0 === ek) return "undefined";
          if (OX(Tk = ek) && Object.keys(Tk).length > Ck.numOfKeysLimit || "function" == typeof Tk || OX(Tk) && gX(Tk, Ck.depthOfLimit)) return function(kk) {
            let ek = kk.toString();
            return Ck.stringLengthLimit && ek.length > Ck.stringLengthLimit && (ek = `${ek.slice(0,Ck.stringLengthLimit)}...`), ek
          }(ek);
          var Tk;
          if ("bigint" == typeof ek) return ek.toString() + "n";
          if (ek instanceof Event) {
            const kk = {};
            for (const Ck in ek) {
              const Xk = ek[Ck];
              kk[Ck] = mX(Xk) ? vX(Xk.length ? Xk[0] : null) : Xk
            }
            return kk
          }
          return ek instanceof Node ? ek instanceof HTMLElement ? ek ? ek.outerHTML : "" : ek.nodeName : ek instanceof Error ? ek.stack ? ek.stack + "\nEnd of stack for Error object" : ek.name + ": " + ek.message : ek
        }))
      }
      var BX = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function FX(kk, ek, Ck) {
        const Xk = Ck ? Object.assign({}, BX, Ck) : BX,
          Sk = Xk.logger;
        if (!Sk) return () => {};
        let Tk;
        Tk = "string" == typeof Sk ? ek[Sk] : Sk;
        let wk = 0,
          ik = !1,
          Gk = !0;
        const Vk = [];
        if (Xk.level.includes("error")) {
          const Ck = ek => {
            const Ck = ek.message;
            kk({
              level: "error",
              trace: HX.parse(ek.error).map((kk => kk.toString())),
              payload: [NX(Ck, Xk.stringifyOptions)]
            })
          };
          ek.addEventListener("error", Ck), Vk.push((() => {
            ek.removeEventListener("error", Ck)
          }));
          const Sk = ek => {
            let Ck, Sk;
            ek.reason instanceof Error ? (Ck = ek.reason, Sk = [NX(`Uncaught (in promise) ${Ck.name}: ${Ck.message}`, Xk.stringifyOptions)]) : (Ck = new Error, Sk = [NX("Uncaught (in promise)", Xk.stringifyOptions), NX(ek.reason, Xk.stringifyOptions)]), kk({
              level: "error",
              trace: HX.parse(Ck).map((kk => kk.toString())),
              payload: Sk
            })
          };
          ek.addEventListener("unhandledrejection", Sk), Vk.push((() => {
            ek.removeEventListener("unhandledrejection", Sk)
          }))
        }
        for (const dk of Xk.level) Vk.push(Yk(Tk, dk));
        return () => {
          Gk = !1, Vk.forEach((kk => kk()))
        };

        function Yk(ek, Ck) {
          return ek[Ck] ? function(Sk, Tk) {
            try {
              if (!(Tk in Sk)) return () => {};
              const Vk = Sk[Tk],
                Yk = {
                  next: Vk
                },
                dk = (Sk => function() {
                  for (var Tk = arguments.length, Vk = new Array(Tk), Yk = 0; Yk < Tk; Yk++) Vk[Yk] = arguments[Yk];
                  if (Sk.apply(ek, Vk), Gk && !("assert" === Ck && Vk[0] || ik)) {
                    ik = !0;
                    try {
                      const ek = HX.parse(new Error).map((kk => kk.toString())).splice(1),
                        Sk = ("assert" === Ck ? Vk.slice(1) : Vk).map((kk => NX(kk, Xk.stringifyOptions)));
                      wk++, Xk.lengthThreshold > wk ? kk({
                        level: Ck,
                        trace: ek,
                        payload: Sk
                      }) : wk === Xk.lengthThreshold && kk({
                        level: "warn",
                        trace: [],
                        payload: [NX("The number of log records reached the threshold.")]
                      })
                    } catch (kk) {
                      Sk.apply(ek, ["rrweb logger error:", kk, ...Vk])
                    } finally {
                      ik = !1
                    }
                  }
                })((function() {
                  for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
                  return Yk.next.apply(this, ek)
                }));
              return "function" == typeof dk && (dk.prototype = dk.prototype || {}, Object.defineProperties(dk, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Vk
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Yk
                }
              })), Sk[Tk] = dk, () => {
                if (Sk[Tk] === dk) return void(Sk[Tk] = Yk.next);
                const kk = kk => {
                  var ek;
                  return "function" == typeof kk ? null !== (ek = kk.__rrweb_layer__) && void 0 !== ek ? ek : kk.__posthog_layer__ : void 0
                };
                let ek = Sk[Tk],
                  Ck = kk(ek);
                for (; Ck;) {
                  if (Ck.next === dk) return void(Ck.next = Yk.next);
                  ek = Ck.next, Ck = kk(ek)
                }
              }
            } catch (kk) {
              return () => {}
            }
          }(ek, Ck) : () => {}
        }
      }
      const kS = "u" > typeof window ? window : void 0,
        eS = "u" > typeof globalThis ? globalThis : kS,
        CS = null == eS ? void 0 : eS.document,
        XS = null == eS ? void 0 : eS.location;
      null != eS && eS.XMLHttpRequest && new eS.XMLHttpRequest;
      const SS = "undefined" != typeof globalThis ? globalThis : kS;
      SS && "undefined" == typeof self && (SS.self = SS), SS && "undefined" == typeof File && (SS.File = function() {});
      const oS = null != kS ? kS : {},
        TS = Object.prototype,
        wS = TS.hasOwnProperty,
        iS = TS.toString,
        GS = Array.isArray || function(kk) {
          return "[object Array]" === iS.call(kk)
        },
        VS = kk => "function" == typeof kk,
        YS = kk => kk === Object(kk) && !GS(kk),
        dS = kk => void 0 === kk,
        uS = kk => "[object String]" == iS.call(kk),
        KS = kk => null === kk,
        QS = kk => dS(kk) || KS(kk),
        JS = kk => "[object Number]" == iS.call(kk) && kk == kk,
        PS = kk => "[object Boolean]" === iS.call(kk),
        xS = kk => kk instanceof FormData;

      function cS(kk, ek, Ck, Xk, Sk) {
        return ek > Ck && (Xk.warn("min cannot be greater than max."), ek = Ck), JS(kk) ? kk > Ck ? (Xk.warn(" cannot be  greater than max: " + Ck + ". Using max value instead."), Ck) : ek > kk ? (Xk.warn(" cannot be less than min: " + ek + ". Using min value instead."), ek) : kk : (Xk.warn(" must be a number. using max or fallback. max: " + Ck + ", fallback: " + Sk), cS(null != Sk ? Sk : Ck, ek, Ck, Xk))
      }
      var AS = class {
        constructor(kk) {
          this.C = {}, this.I = kk.I, this.R = cS(kk.bucketSize, 0, 100, kk.A), this.$ = cS(kk.refillRate, 0, this.R, kk.A), this.O = cS(kk.refillInterval, 0, 864e5, kk.A)
        }
        F(kk, ek) {
          const Ck = Math.floor((ek - kk.lastAccess) / this.O);
          Ck > 0 && (kk.tokens = Math.min(kk.tokens + Ck * this.$, this.R), kk.lastAccess = kk.lastAccess + Ck * this.O)
        }
        consumeRateLimit(kk) {
          var ek;
          const Ck = Date.now(),
            Xk = String(kk);
          let Sk = this.C[Xk];
          return Sk ? this.F(Sk, Ck) : (Sk = {
            tokens: this.R,
            lastAccess: Ck
          }, this.C[Xk] = Sk), 0 === Sk.tokens || (Sk.tokens--, 0 === Sk.tokens && (null === (ek = this.I) || void 0 === ek || ek.call(this, kk)), 0 === Sk.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function yS(kk) {
        return kk ? kk.split("#")[0] : kk
      }
      const US = "NativeGzipValidationError";
      let RS;
      const lS = kk => {
          throw function(kk, ek) {
            const Ck = new Error(ek);
            try {
              Object.defineProperty(Ck, "name", {
                value: kk,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (kk) {}
            return Ck
          }(US, `Native gzip produced invalid output: ${kk}`)
        },
        pS = (nS = Tk((function*(kk, ek) {
          18 > kk.size && lS("too-short");
          const Ck = new Uint8Array(yield kk.slice(0, 10).arrayBuffer());
          var Xk;
          (2 > (Xk = Ck).length || 31 !== Xk[0] || 139 !== Xk[1] || 8 !== Ck[2]) && lS("invalid-header");
          const Sk = new DataView(yield kk.slice(kk.size - 8).arrayBuffer());
          Sk.getUint32(0, !0) !== (kk => {
            const ek = (() => {
              if (RS) return RS;
              RS = [];
              for (let kk = 0; 256 > kk; kk++) {
                let ek = kk;
                for (let kk = 0; 8 > kk; kk++) ek = 1 & ek ? 3988292384 ^ ek >>> 1 : ek >>> 1;
                RS[kk] = ek >>> 0
              }
              return RS
            })();
            let Ck = 4294967295;
            for (let Xk = 0; kk.length > Xk; Xk++) Ck = ek[255 & (Ck ^ kk[Xk])] ^ Ck >>> 8;
            return (4294967295 ^ Ck) >>> 0
          })(ek) && lS("invalid-crc");
          const Tk = ek.length >>> 0;
          Sk.getUint32(4, !0) !== Tk && lS("invalid-size")
        })), function(kk, ek) {
          return nS.apply(this, arguments)
        });
      var nS;

      function fS() {
        return fS = Tk((function*(kk) {
          let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const ek = (new TextEncoder).encode(kk),
              Ck = new globalThis.CompressionStream("gzip"),
              Sk = Ck.writable.getWriter(),
              wk = Sk.write(ek).then((() => Sk.close())).catch((Xk = Tk((function*(kk) {
                try {
                  yield Sk.abort(kk)
                } catch (kk) {}
                throw kk
              })), function(kk) {
                return Xk.apply(this, arguments)
              })),
              ik = new Response(Ck.readable).blob(),
              [Gk] = yield Promise.all([ik, wk]);
            return yield pS(Gk, ek), Gk
          } catch (kk) {
            if (null == Ck ? void 0 : Ck.rethrow) throw kk;
            return ek && console.error("Failed to gzip compress data", kk), null
          }
          var Xk
        })), fS.apply(this, arguments)
      }
      const ZS = "0.9.4",
        aS = {
          DEBUG: !1,
          LIB_VERSION: ZS,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: ZS
        },
        qS = function(kk) {
          let {
            debugEnabled: ek
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Ck = {
            N(Ck) {
              let Xk;
              try {
                Xk = typeof window > "u" ? void 0 : window
              } catch (kk) {
                return
              }
              for (var Sk = arguments.length, Tk = new Array(Sk > 1 ? Sk - 1 : 0), wk = 1; wk < Sk; wk++) Tk[wk - 1] = arguments[wk];
              Xk && (aS.DEBUG || Xk.POSTHOG_DEBUG || ek) && !dS(Xk.console) && Xk.console && ("__rrweb_original__" in Xk.console[Ck] ? Xk.console[Ck].__rrweb_original__ : Xk.console[Ck])(kk, ...Tk)
            },
            debug() {
              for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
              Ck.N("debug", ...ek)
            },
            info() {
              for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
              Ck.N("log", ...ek)
            },
            warn() {
              for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
              Ck.N("warn", ...ek)
            },
            error() {
              for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
              Ck.N("error", ...ek)
            },
            critical() {
              for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
              console.error(kk, ...Ck)
            },
            uninitializedWarning(kk) {
              Ck.error(`You must initialize PostHog before calling ${kk}`)
            },
            createLogger: (ek, Ck) => qS(`${kk} ${ek}`, Ck)
          };
          return Ck
        },
        bS = qS("[PostHog.js]"),
        rS = bS.createLogger;

      function MS(kk, ek) {
        if (!QS(kk))
          if (GS(kk)) kk.forEach(ek);
          else if (xS(kk)) kk.forEach(((kk, Ck) => ek(kk, Ck)));
        else
          for (const Ck in kk) wS.call(kk, Ck) && ek(kk[Ck], Ck)
      }

      function jS(kk, ek, Ck, Xk) {
        const {
          capture: Sk = !1,
          passive: Tk = !0
        } = null != Xk ? Xk : {};
        null == kk || kk.addEventListener(ek, Ck, {
          capture: Sk,
          passive: Tk
        })
      }
      const LS = ["localhost", "127.0.0.1"],
        zS = kk => {
          const ek = null == CS ? void 0 : CS.createElement("a");
          return dS(ek) ? null : (ek.href = kk, ek)
        },
        hS = () => {},
        DS = kk => {
          var ek;
          if (VS(kk)) return null !== (ek = kk.__posthog_layer__) && void 0 !== ek ? ek : kk.__rrweb_layer__
        };

      function ES(kk, ek, Ck) {
        try {
          if (!(ek in kk)) return hS;
          const Xk = {
              next: kk[ek]
            },
            Sk = Ck((function() {
              for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
              return Xk.next.apply(this, ek)
            }));
          return VS(Sk) && (Sk.prototype = Sk.prototype || {}, Object.defineProperties(Sk, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Xk
            }
          })), kk[ek] = Sk, () => {
            if (kk[ek] === Sk) return void(kk[ek] = Xk.next);
            let Ck = kk[ek],
              Tk = DS(Ck);
            for (; Tk;) {
              if (Tk.next === Sk) return void(Tk.next = Xk.next);
              Ck = Tk.next, Tk = DS(Ck)
            }
          }
        } catch (kk) {
          return hS
        }
      }

      function sS(kk, ek) {
        var Ck;
        const Xk = function(kk) {
            try {
              return "string" == typeof kk ? new URL(kk).hostname : "url" in kk ? new URL(kk.url).hostname : kk.hostname
            } catch (kk) {
              return null
            }
          }(kk),
          Sk = {
            hostname: Xk,
            isHostDenied: !1
          };
        if (!(null === (Ck = ek.payloadHostDenyList) || void 0 === Ck ? void 0 : Ck.length) || !(null == Xk ? void 0 : Xk.trim().length)) return Sk;
        for (const Tk of ek.payloadHostDenyList)
          if (Xk.endsWith(Tk)) return {
            hostname: Xk,
            isHostDenied: !0
          };
        return Sk
      }

      function IS(kk) {
        var ek;
        const Ck = null == kS || null === (ek = kS.location) || void 0 === ek ? void 0 : ek.href;
        return dS(Ck) ? void 0 : function(kk, ek) {
          var Ck;
          const Xk = null == kk || null === (Ck = kk.config) || void 0 === Ck ? void 0 : Ck.get_current_url;
          if (!VS(Xk)) return ek;
          try {
            const kk = Xk(ek);
            return uS(kk) && kk ? kk : ek
          } catch (kk) {
            return bS.error("Error in get_current_url, falling back to window.location.href", kk), ek
          }
        }(kk, Ck)
      }
      const tS = "$stored_person_properties",
        WS = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        HS = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        vS = [16, 15, 14, 13],
        mS = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        OS = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        gS = /[0-9A-Za-z_]/;

      function NS(kk) {
        let ek = 0,
          Ck = !1;
        for (let Xk = kk.length - 1; Xk >= 0; Xk--) {
          let Sk = kk.charCodeAt(Xk) - 48;
          Ck && (Sk *= 2, Sk > 9 && (Sk -= 9)), ek += Sk, Ck = !Ck
        }
        return ek % 10 == 0
      }
      const BS = 1e6;

      function FS(kk) {
        var ek;
        return Math.min(BS, null !== (ek = kk.payloadSizeLimitBytes) && void 0 !== ek ? ek : BS)
      }
      const ko = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: kk => kk,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: BS,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        eo = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Co = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Xo = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        So = kk => {
          QS(kk) || MS(Object.keys(kk), (ek => {
            (kk => {
              const ek = kk.toLowerCase();
              return eo.includes(ek) || Xo.some((kk => ek.includes(kk)))
            })(ek) && (kk[ek] = "redacted")
          }))
        },
        oo = ["/s/", "/e/", "/i/"];

      function To(kk, ek, Ck, Xk) {
        if (QS(kk)) return kk;
        let Sk = (null == ek ? void 0 : ek["content-length"]) || function(kk) {
          return new Blob([kk]).size
        }(kk);
        return uS(Sk) && (Sk = parseInt(Sk)), Sk > Ck ? `[SessionRecording] ${Xk} body too large to record (${Sk} bytes)` : kk
      }

      function wo(kk, ek) {
        if (QS(kk)) return kk;
        let Ck = kk;
        return function(kk) {
          let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (QS(kk)) return !1;
          if (uS(kk)) {
            if (kk = kk.trim(), ek ? WS.test((kk || "").replace(/[- ]/g, "")) : function(kk) {
                let ek;
                for (HS.lastIndex = 0; ek = HS.exec(kk);) {
                  const kk = ek[2];
                  if (!kk) continue;
                  const Ck = kk.replace(/[- ]/g, "");
                  for (let ek = 0; Ck.length > ek; ek++)
                    for (const kk of vS) {
                      const Xk = ek + kk;
                      if (Ck.length >= Xk) {
                        const kk = Ck.slice(ek, Xk);
                        if (WS.test(kk) && NS(kk)) return !0
                      }
                    }
                }
                return !1
              }(kk)) return !1;
            if (ek ? mS.test(kk) : function(kk) {
                let ek;
                for (OS.lastIndex = 0; ek = OS.exec(kk);) {
                  const kk = ek[1],
                    Ck = ek[3];
                  if (!(kk && Ck && gS.test(kk) && gS.test(Ck))) return !0
                }
                return !1
              }(kk)) return !1
          }
          return !0
        }(Ck, !1) || (Ck = "[SessionRecording] " + ek + " body redacted"), MS(Co, (kk => {
          (null == Ck ? void 0 : Ck.length) && -1 !== (null == Ck ? void 0 : Ck.indexOf(kk)) && (Ck = "[SessionRecording] " + ek + " body redacted as might contain: " + kk)
        })), Ck
      }
      const io = new WeakSet,
        Go = rS("[Recorder]"),
        Vo = kk => "navigation" === kk.entryType,
        Yo = kk => "resource" === kk.entryType,
        uo = () => {};

      function Ko(kk, ek) {
        var Ck;
        return Vo(ek) && "complete" === (null === (Ck = kk.document) || void 0 === Ck ? void 0 : Ck.readyState) && ek.loadEventEnd > 0
      }

      function Qo(kk, ek) {
        return ek.recordInitialRequests ? kk.performance.getEntries().filter((Ck => Ko(kk, Ck) || Yo(Ck) && ek.initiatorTypes.includes(Ck.initiatorType))) : ek.performanceEntryTypeToObserve.includes("navigation") ? function(kk) {
          var ek;
          return "complete" !== (null === (ek = kk.document) || void 0 === ek ? void 0 : ek.readyState) ? [] : kk.performance.getEntriesByType("navigation").filter((ek => Ko(kk, ek)))
        }(kk) : []
      }

      function Jo(kk, ek) {
        return !!ek && (PS(ek) || ek[kk])
      }

      function Po(kk) {
        if ("undefined" == typeof Request) return !1;
        if (kk instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(kk)
        } catch (kk) {
          return !1
        }
      }
      const xo = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function co(kk) {
        let {
          type: ek,
          recordBody: Ck,
          headers: Xk,
          url: Sk
        } = kk;

        function Tk(kk) {
          const ek = Object.keys(Xk).find((kk => "content-type" === kk.toLowerCase())),
            Ck = ek && Xk[ek];
          return kk.some((kk => null == Ck ? void 0 : Ck.toLowerCase().includes(kk)))
        }
        if (!Ck) return !1;
        if (function kk(ek) {
            try {
              return "string" == typeof ek ? ek.startsWith("blob:") : ek instanceof URL ? "blob:" === ek.protocol : !!Po(ek) && kk(ek.url)
            } catch (kk) {
              return !1
            }
          }(Sk)) return !1;
        if (Tk(xo)) return !1;
        if (PS(Ck)) return !0;
        if (GS(Ck)) return Tk(Ck);
        const wk = Ck[ek];
        return PS(wk) ? wk : Tk(wk)
      }

      function Ao(kk, ek, Ck, Xk, Sk) {
        return yo.apply(this, arguments)
      }

      function yo() {
        return yo = Tk((function*(kk, ek, Ck, Xk, Sk) {
          let Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Tk > 10) return Go.warn("Failed to get performance entry for request", {
            url: Ck,
            initiatorType: ek
          }), null;
          const wk = function(kk, ek) {
            for (let Ck = kk.length - 1; Ck >= 0; Ck -= 1)
              if (ek(kk[Ck])) return kk[Ck]
          }(kk.performance.getEntriesByName(Ck), (kk => Yo(kk) && kk.initiatorType === ek && (dS(Xk) || kk.startTime >= Xk) && (dS(Sk) || Sk >= kk.startTime)));
          return wk || (yield new Promise((kk => setTimeout(kk, 50 * Tk))), Ao(kk, ek, Ck, Xk, Sk, Tk + 1))
        })), yo.apply(this, arguments)
      }

      function Uo(kk) {
        let {
          body: ek,
          options: Ck,
          url: Xk
        } = kk;
        if (QS(ek)) return null;
        const {
          hostname: Sk,
          isHostDenied: Tk
        } = sS(Xk, Ck);
        if (Tk) return Sk + " is in deny list";
        if (uS(ek)) return ek;
        if ((kk => "u" > typeof Document && kk instanceof Document)(ek)) return ek.textContent;
        if (xS(ek)) return function(kk) {
          let ek, Ck, Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Sk = [];
          return MS(kk, (function(kk, Xk) {
            dS(kk) || dS(Xk) || "undefined" === Xk || (ek = encodeURIComponent((kk => kk instanceof File)(kk) ? kk.name : kk.toString()), Ck = encodeURIComponent(Xk), Sk[Sk.length] = Ck + "=" + ek)
          })), Sk.join(Xk)
        }(ek);
        if (YS(ek)) try {
          return JSON.stringify(ek)
        } catch (ek) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(ek)
      }

      function Ro(kk, ek) {
        let {
          entry: Ck,
          method: Sk,
          status: Tk,
          networkRequest: wk,
          isInitial: ik,
          start: Gk,
          end: Vk,
          url: Yk,
          initiatorType: dk
        } = ek;
        Gk = Ck ? Ck.startTime : Gk, Vk = Ck ? Ck.responseEnd : Vk;
        const uk = Math.floor(Date.now() - kk.performance.now()),
          Kk = Math.floor(uk + (Gk || 0)),
          Qk = [Xk(Xk({}, Ck ? JSON.parse(JSON.stringify(Ck.toJSON())) : {
            name: Yk
          }), {}, {
            startTime: dS(Gk) ? void 0 : Math.round(Gk),
            endTime: dS(Vk) ? void 0 : Math.round(Vk),
            timeOrigin: uk,
            timestamp: Kk,
            method: Sk,
            initiatorType: dk || (Ck ? Ck.initiatorType : void 0),
            status: Tk,
            requestHeaders: wk.requestHeaders,
            requestBody: wk.requestBody,
            responseHeaders: wk.responseHeaders,
            responseBody: wk.responseBody,
            isInitial: ik
          })];
        if ((kk => !KS(kk) && ("navigation" === kk.entryType || "resource" === kk.entryType))(Ck))
          for (const Xk of Ck.serverTiming || []) Qk.push({
            timeOrigin: uk,
            timestamp: Kk,
            startTime: Math.round(Ck.startTime),
            name: Xk.name,
            duration: Xk.duration,
            entryType: "serverTiming"
          });
        return Qk
      }
      const po = ["video/", "audio/"];

      function no(kk) {
        return YS(kk) && VS(kk.getReader) && VS(kk.tee)
      }
      const fo = "[SessionReplay] Timeout while trying to read body",
        Zo = "[SessionReplay] Failed to read body";

      function ao(kk) {
        return `${Zo}: ${kk}`
      }

      function qo(kk) {
        return `[SessionReplay] Body too large to record (> ${kk} bytes)`
      }

      function bo(kk, ek) {
        if (!ek.streamNetworkBody) return function(kk) {
          return new Promise((ek => {
            const Ck = setTimeout((() => ek(fo)), 500);
            try {
              kk.clone().text().then((kk => ek(kk)), (kk => ek(ao(kk)))).finally((() => clearTimeout(Ck)))
            } catch (kk) {
              clearTimeout(Ck), ek(Zo)
            }
          }))
        }(kk);
        const Ck = FS(ek);
        return function(kk, ek) {
          try {
            var Ck, Xk;
            const Sk = null === (Ck = kk.headers) || void 0 === Ck || null === (Xk = Ck.get) || void 0 === Xk ? void 0 : Xk.call(Ck, "content-length");
            if (!Sk) return !1;
            const Tk = parseInt(Sk, 10);
            return Number.isFinite(Tk) && Tk > ek
          } catch (kk) {
            return !1
          }
        }(kk, Ck) ? Promise.resolve(qo(Ck)) : function(kk, ek) {
          return new Promise((Ck => {
            let Xk, Sk = !1;

            function Tk() {
              try {
                null == Xk || Xk.cancel().catch((() => {}))
              } catch (kk) {}
            }

            function wk(kk) {
              Sk || (Sk = !0, clearTimeout(ik), Tk(), Ck(kk))
            }
            const ik = setTimeout((() => wk(fo)), 500);
            let Gk;
            try {
              Gk = kk.clone()
            } catch (kk) {
              return void wk(Zo)
            }
            const Vk = Gk.body;
            if (!no(Vk) || "undefined" == typeof TextDecoder) {
              try {
                Gk.text().then((kk => wk(kk)), (kk => wk(ao(kk))))
              } catch (kk) {
                wk(Zo)
              }
              return
            }
            try {
              Xk = Vk.getReader()
            } catch (kk) {
              return void wk(Zo)
            }
            const Yk = [];
            let dk = 0;
            ! function kk() {
              Xk.read().then((Ck => {
                let {
                  done: Xk,
                  value: ik
                } = Ck;
                if (Sk) Tk();
                else if (Xk) wk((new TextDecoder).decode(function(kk, ek) {
                  const Ck = new Uint8Array(ek);
                  let Xk = 0;
                  for (const Sk of kk) Ck.set(Sk, Xk), Xk += Sk.byteLength;
                  return Ck
                }(Yk, dk)));
                else {
                  if (ik) {
                    if (dk + ik.byteLength > ek) return void wk(qo(ek));
                    dk += ik.byteLength, Yk.push(ik)
                  }
                  kk()
                }
              }), (kk => wk(ao(kk))))
            }()
          }))
        }(kk, Ck)
      }

      function ro(kk) {
        return Mo.apply(this, arguments)
      }

      function Mo() {
        return (Mo = Tk((function*(kk) {
          let {
            r: ek,
            options: Ck,
            url: Xk
          } = kk;
          const {
            hostname: Sk,
            isHostDenied: Tk
          } = sS(Xk, Ck);
          return Tk ? Promise.resolve(Sk + " is in deny list") : bo(ek, Ck)
        }))).apply(this, arguments)
      }

      function jo(kk) {
        return Lo.apply(this, arguments)
      }

      function Lo() {
        return (Lo = Tk((function*(kk) {
          let {
            r: ek,
            options: Ck,
            url: Xk
          } = kk;
          const Sk = function(kk) {
            let {
              r: ek,
              options: Ck,
              url: Xk
            } = kk;
            var Sk;
            if ("chunked" === ek.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Tk = null === (Sk = ek.headers.get("Content-Type")) || void 0 === Sk ? void 0 : Sk.toLowerCase(),
              wk = po.some((kk => null == Tk ? void 0 : Tk.startsWith(kk)));
            if (Tk && wk) return `Content-Type ${Tk} is not supported`;
            const {
              hostname: ik,
              isHostDenied: Gk
            } = sS(Xk, Ck);
            return Gk ? ik + " is in deny list" : null
          }({
            r: ek,
            options: Ck,
            url: Xk
          });
          return KS(Sk) ? bo(ek, Ck) : Promise.resolve(Sk)
        }))).apply(this, arguments)
      }
      let zo = null;

      function ho(kk, ek, Ck) {
        if (!("performance" in ek)) return () => {};
        if (zo) return Go.warn("Network observer already initialised, doing nothing"), () => {};
        const Sk = Ck ? Object.assign({}, ko, Ck) : ko;
        let wk = !0,
          ik = !1;
        const Gk = ek => {
            if (!wk) return;
            const Ck = [];
            let Tk = !1;
            ek.requests.forEach((kk => {
              const ek = "serverTiming" === kk.entryType;
              if (ek && Tk) return;
              let Xk;
              try {
                Xk = Sk.maskRequestFn(kk)
              } catch (kk) {
                return ik || (ik = !0, Go.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(ek || (Tk = !0))
              }
              ek || (Tk = !Xk || (kk => !!kk && io.has(kk))(Xk)), Xk && Ck.push(Xk)
            })), Ck.length > 0 && kk(Xk(Xk({}, ek), {}, {
              requests: Ck
            }))
          },
          Vk = function(kk, ek, Ck) {
            try {
              kk({
                requests: Qo(ek, Ck).flatMap((kk => Ro(ek, {
                  entry: kk,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (kk) {
              Go.error("Failed to capture initial performance entries for network capture", kk)
            }
            const Xk = ek.PerformanceObserver,
              Sk = null == Xk ? void 0 : Xk.supportedEntryTypes;
            if (!Xk || !GS(Sk)) return;
            const Tk = Sk.filter((kk => Ck.performanceEntryTypeToObserve.includes(kk)));
            if (!Tk.length) return;
            const wk = new Xk((Xk => {
              kk({
                requests: Xk.getEntries().filter((kk => Vo(kk) || Yo(kk) && Ck.initiatorTypes.includes(kk.initiatorType) && (kk => !Ck.recordBody && !Ck.recordHeaders || "xmlhttprequest" !== kk.initiatorType && "fetch" !== kk.initiatorType)(kk))).flatMap((kk => Ro(ek, {
                  entry: kk,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return wk.observe({
              entryTypes: Tk
            }), () => {
              wk.disconnect()
            }
          }(Gk, ek, Sk),
          Yk = Sk.recordHeaders || Sk.recordBody;
        if (!Vk && !Yk) return wk = !1, uo;
        let dk = () => {},
          uk = () => {};
        return Yk && (dk = function(kk, ek, Ck) {
          if (!Ck.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Xk = Jo("request", Ck.recordHeaders),
            Sk = Jo("response", Ck.recordHeaders),
            Tk = ES(ek.XMLHttpRequest.prototype, "open", (Tk => function(wk, ik) {
              let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Vk = arguments.length > 3 ? arguments[3] : void 0,
                Yk = arguments.length > 4 ? arguments[4] : void 0;
              const dk = this;
              try {
                const Tk = new Request(ik),
                  Gk = {};
                let Vk, Yk;
                const uk = {},
                  Kk = dk.setRequestHeader.bind(dk);
                dk.setRequestHeader = (kk, ek) => (uk[kk] = ek, Kk(kk, ek)), Xk && (Gk.requestHeaders = uk);
                const Qk = dk.send.bind(dk);
                dk.send = kk => (co({
                  type: "request",
                  headers: uk,
                  url: ik,
                  recordBody: Ck.recordBody
                }) && (Gk.requestBody = Uo({
                  body: kk,
                  options: Ck,
                  url: ik
                })), Vk = ek.performance.now(), Qk(kk));
                const Jk = () => {
                    dk.removeEventListener("readystatechange", Pk), dk.removeEventListener("error", Jk), dk.removeEventListener("abort", Jk), dk.removeEventListener("timeout", Jk)
                  },
                  Pk = () => {
                    if (dk.readyState !== dk.DONE) return;
                    Jk(), Yk = ek.performance.now();
                    const Xk = {};
                    dk.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((kk => {
                      const ek = kk.split(": "),
                        Ck = ek.shift(),
                        Sk = ek.join(": ");
                      Ck && (Xk[Ck] = Sk)
                    })), Sk && (Gk.responseHeaders = Xk), co({
                      type: "response",
                      headers: Xk,
                      url: ik,
                      recordBody: Ck.recordBody
                    }) && (Gk.responseBody = Uo({
                      body: dk.response,
                      options: Ck,
                      url: ik
                    })), Ao(ek, "xmlhttprequest", Tk.url, Vk, Yk).then((Ck => {
                      kk({
                        requests: Ro(ek, {
                          entry: Ck,
                          method: wk,
                          status: null == dk ? void 0 : dk.status,
                          networkRequest: Gk,
                          start: Vk,
                          end: Yk,
                          url: ik.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                dk.addEventListener("readystatechange", Pk), dk.addEventListener("error", Jk), dk.addEventListener("abort", Jk), dk.addEventListener("timeout", Jk)
              } catch (kk) {
                Go.error("Failed to instrument XHR for network capture", kk)
              }
              Tk.call(dk, wk, ik.toString(), Gk, Vk, Yk)
            }));
          return () => {
            Tk()
          }
        }(Gk, ek, Sk), uk = !0 === Sk.captureFetchSynchronously ? function(kk, ek, Ck) {
          if (!Ck.initiatorTypes.includes("fetch")) return () => {};
          const Xk = Jo("request", Ck.recordHeaders),
            Sk = Jo("response", Ck.recordHeaders),
            wk = ES(ek, "fetch", (wk => function(ik, Gk) {
              let Vk;
              try {
                Vk = new Request(ik, Gk)
              } catch (kk) {
                Go.error("Failed to instrument fetch for network capture", kk);
                try {
                  return Promise.resolve(wk(ik, Gk))
                } catch (kk) {
                  return new Promise(((Ck, Xk) => Xk(kk)))
                }
              }
              const Yk = {};
              let dk, uk;
              const Kk = Tk((function*() {
                  try {
                    const kk = {};
                    Vk.headers.forEach(((ek, Ck) => {
                      kk[Ck] = ek
                    })), Xk && (Yk.requestHeaders = kk), !no(null == Gk ? void 0 : Gk.body) && co({
                      type: "request",
                      headers: kk,
                      url: ik,
                      recordBody: Ck.recordBody
                    }) && (Yk.requestBody = yield ro({
                      r: Vk,
                      options: Ck,
                      url: ik
                    }))
                  } catch (kk) {
                    Go.error("Failed to record fetch request for network capture", kk)
                  }
                }))(),
                Qk = (Jk = Tk((function*(kk) {
                  try {
                    const ek = {};
                    kk.headers.forEach(((kk, Ck) => {
                      ek[Ck] = kk
                    })), Sk && (Yk.responseHeaders = ek), co({
                      type: "response",
                      headers: ek,
                      url: ik,
                      recordBody: Ck.recordBody
                    }) && (Yk.responseBody = yield jo({
                      r: kk,
                      options: Ck,
                      url: ik
                    }))
                  } catch (kk) {
                    Go.error("Failed to record fetch response for network capture", kk)
                  }
                })), function(kk) {
                  return Jk.apply(this, arguments)
                });
              var Jk;
              try {
                dk = ek.performance.now()
              } catch (kk) {}
              let Pk;
              try {
                Pk = Po(ik) ? wk(Vk) : wk(ik, Gk)
              } catch (kk) {
                Pk = new Promise(((Ck, Xk) => Xk(kk)))
              }
              const xk = Promise.resolve(Pk).then((kk => {
                try {
                  uk = ek.performance.now()
                } catch (kk) {}
                return {
                  status: "fulfilled",
                  response: kk
                }
              }), (kk => ({
                status: "rejected",
                error: kk
              })));
              return Tk((function*() {
                let Ck;
                try {
                  yield Kk;
                  const kk = yield xk;
                  if ("rejected" === kk.status) throw kk.error;
                  return Ck = kk.response, yield Qk(Ck), Ck
                } finally {
                  (Xk = Ck, Ao(ek, "fetch", Vk.url, dk, uk).then((Ck => {
                    kk({
                      requests: Ro(ek, {
                        entry: Ck,
                        method: Vk.method,
                        status: null == Xk ? void 0 : Xk.status,
                        networkRequest: Yk,
                        start: dk,
                        end: uk,
                        url: Vk.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Xk
              }))()
            }));
          return () => {
            wk()
          }
        }(Gk, ek, Sk) : function(kk, ek, Ck) {
          if (!Ck.initiatorTypes.includes("fetch")) return () => {};
          const Xk = Jo("request", Ck.recordHeaders),
            Sk = Jo("response", Ck.recordHeaders),
            wk = ES(ek, "fetch", (wk => function() {
              var ik = Tk((function*(Tk, ik) {
                let Gk, Vk;
                try {
                  Gk = new Request(Tk, ik)
                } catch (kk) {
                  return Go.error("Failed to instrument fetch for network capture", kk), wk(Tk, ik)
                }
                const Yk = {};
                let dk, uk;
                try {
                  try {
                    const kk = {};
                    Gk.headers.forEach(((ek, Ck) => {
                      kk[Ck] = ek
                    })), Xk && (Yk.requestHeaders = kk), !no(null == ik ? void 0 : ik.body) && co({
                      type: "request",
                      headers: kk,
                      url: Tk,
                      recordBody: Ck.recordBody
                    }) && (Yk.requestBody = yield ro({
                      r: Gk,
                      options: Ck,
                      url: Tk
                    }))
                  } catch (kk) {
                    Go.error("Failed to record fetch request for network capture", kk)
                  }
                  dk = ek.performance.now(), Vk = Po(Tk) ? yield wk(Gk): yield wk(Tk, ik), uk = ek.performance.now();
                  try {
                    const kk = {};
                    Vk.headers.forEach(((ek, Ck) => {
                      kk[Ck] = ek
                    })), Sk && (Yk.responseHeaders = kk), co({
                      type: "response",
                      headers: kk,
                      url: Tk,
                      recordBody: Ck.recordBody
                    }) && (Yk.responseBody = yield jo({
                      r: Vk,
                      options: Ck,
                      url: Tk
                    }))
                  } catch (kk) {
                    Go.error("Failed to record fetch response for network capture", kk)
                  }
                  return Vk
                } finally {
                  Ao(ek, "fetch", Gk.url, dk, uk).then((Ck => {
                    kk({
                      requests: Ro(ek, {
                        entry: Ck,
                        method: Gk.method,
                        status: null == Vk ? void 0 : Vk.status,
                        networkRequest: Yk,
                        start: dk,
                        end: uk,
                        url: Gk.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(kk, ek) {
                return ik.apply(this, arguments)
              }
            }()));
          return () => {
            wk()
          }
        }(Gk, ek, Sk)), zo = () => {
          wk = !1, null == Vk || Vk(), dk(), uk(), zo = null
        }, zo
      }
      const Do = "$replay_override_sampling",
        Eo = "$replay_override_linked_flag",
        so = "$replay_override_url_trigger",
        Io = "$replay_override_event_trigger",
        to = "$session_is_sampled",
        Wo = "$session_recording_url_trigger_activated_session",
        Ho = "$session_recording_event_trigger_activated_session",
        vo = "$posthog_sr_group_event_trigger_",
        mo = "$posthog_sr_group_url_trigger_",
        Oo = "$sess_rec_flush_size",
        go = "$sdk_debug_replay_event_trigger_status",
        No = "$sdk_debug_replay_linked_flag_trigger_status",
        Bo = "$sdk_debug_replay_matched_recording_trigger_groups",
        Fo = "$sdk_debug_replay_pending_trigger_conditions",
        kT = "$sdk_debug_replay_remote_trigger_matching_config",
        eT = "$sdk_debug_replay_trigger_groups_count",
        CT = "$sdk_debug_replay_url_trigger_status",
        XT = "$sdk_debug_rrweb_attached",
        ST = "$sdk_debug_rrweb_start_attempted",
        oT = "$session_recording_start_reason",
        TT = "disabled",
        wT = "sampled",
        iT = "active",
        GT = "buffering",
        VT = "paused",
        YT = "rrweb_error",
        dT = "trigger_activated",
        uT = "trigger_pending",
        KT = "trigger_disabled";

      function QT(kk, ek, Ck, Xk, Sk, Tk) {
        return 0 === ek ? KT : (null == kk ? void 0 : kk.get_property(Ck ? Xk + Ck : Sk)) === Tk ? dT : uT
      }

      function JT(kk, ek, Ck) {
        return ek.some((ek => {
          var Xk;
          return "regex" === ek.matching && (null !== (Xk = null == Ck ? void 0 : Ck.get(ek.url)) && void 0 !== Xk ? Xk : new RegExp(ek.url)).test(kk)
        }))
      }

      function PT(kk) {
        return kk.includes("trigger_activated") ? dT : kk.includes("trigger_pending") ? uT : KT
      }

      function xT(kk) {
        const ek = new Set(kk);
        switch (ek.delete(KT), ek.size) {
          case 0:
            return KT;
          case 1:
            return Array.from(ek)[0];
          default:
            return uT
        }
      }
      var cT = class {
          constructor(kk) {
            this.q = kk
          }
          triggerStatus(kk) {
            return PT(this.q.map((ek => ek.triggerStatus(kk))))
          }
          triggerStatusNoSideEffects(kk) {
            return PT(this.q.map((ek => ek.triggerStatusNoSideEffects(kk))))
          }
          stop() {
            this.q.forEach((kk => kk.stop()))
          }
        },
        AT = class {
          constructor(kk) {
            this.q = kk
          }
          triggerStatus(kk) {
            return xT(this.q.map((ek => ek.triggerStatus(kk))))
          }
          triggerStatusNoSideEffects(kk) {
            return xT(this.q.map((ek => ek.triggerStatusNoSideEffects(kk))))
          }
          stop() {
            this.q.forEach((kk => kk.stop()))
          }
        },
        yT = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return dT
          }
          stop() {}
        };
      const UT = kk => "sessionRecording" in kk;
      var RT = class {
          constructor(kk, ek) {
            this._instance = kk, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = ek
          }
          onConfig(kk) {
            var ek, Ck;
            this.j = (UT(kk) ? YS(kk.sessionRecording) ? null === (ek = kk.sessionRecording) || void 0 === ek ? void 0 : ek.urlTriggers : [] : null == kk ? void 0 : kk.urlTriggers) || [], this.B = (UT(kk) ? YS(kk.sessionRecording) ? null === (Ck = kk.sessionRecording) || void 0 === Ck ? void 0 : Ck.urlBlocklist : [] : null == kk ? void 0 : kk.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const kk of this.j)
              if ("regex" === kk.matching && !this.H.has(kk.url)) try {
                this.H.set(kk.url, new RegExp(kk.url))
              } catch (ek) {
                bS.error("Invalid URL trigger regex pattern:", kk.url, ek)
              }
            for (const kk of this.B)
              if ("regex" === kk.matching && !this.U.has(kk.url)) try {
                this.U.set(kk.url, new RegExp(kk.url))
              } catch (ek) {
                bS.error("Invalid URL blocklist regex pattern:", kk.url, ek)
              }
          }
          onRemoteConfig(kk) {
            this.onConfig(kk)
          }
          Z(kk) {
            return QT(this._instance, this.j.length, this.V, mo, Wo, kk)
          }
          triggerStatus(kk) {
            const ek = this.triggerStatusNoSideEffects(kk);
            return this._instance.register_for_session({
              [CT]: ek
            }), ek
          }
          triggerStatusNoSideEffects(kk) {
            return this.Z(kk)
          }
          isCurrentUrlBlocked() {
            const kk = IS(this._instance);
            if (!kk) return !1;
            try {
              return JT(kk, this.B, this.U)
            } catch (kk) {
              return !0
            }
          }
          checkUrlBlocklist(kk, ek) {
            const Ck = IS(this._instance);
            if (!Ck) return;
            if (Ck === this.W) return;
            this.W = Ck;
            const Xk = this.urlBlocked,
              Sk = JT(Ck, this.B, this.U);
            Xk && Sk || (Sk && !Xk ? kk() : !Sk && Xk && ek())
          }
          checkUrlTriggerConditions(kk, ek, Ck, Xk) {
            const Sk = IS(this._instance);
            if (!Sk) return;
            if (Sk === this.W) return;
            this.W = Sk;
            const Tk = this.urlBlocked,
              wk = JT(Sk, this.B, this.U);
            wk && !Tk ? kk() : !wk && Tk && ek();
            const ik = this.Z(Xk) === dT,
              Gk = JT(Sk, this.j, this.H);
            !ik && Gk && Ck("url", Sk)
          }
          stop() {
            this.W = ""
          }
        },
        lT = class {
          constructor(kk) {
            this._instance = kk, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const kk = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [No]: kk
            }), kk
          }
          triggerStatusNoSideEffects() {
            let kk = uT;
            return QS(this.linkedFlag) && (kk = KT), this.linkedFlagSeen && (kk = dT), kk
          }
          onConfig(kk, ek) {
            var Ck;
            if (this.linkedFlag = (UT(kk) ? YS(kk.sessionRecording) ? null === (Ck = kk.sessionRecording) || void 0 === Ck ? void 0 : Ck.linkedFlag : null : null == kk ? void 0 : kk.linkedFlag) || null, !QS(this.linkedFlag) && !this.linkedFlagSeen) {
              const kk = uS(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Ck = uS(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Xk, Sk) => {
                let Tk = !1;
                if (YS(Sk) && kk in Sk) {
                  const ek = Sk[kk];
                  Tk = PS(ek) ? !0 === ek : Ck ? ek === Ck : !!ek
                }
                const wk = Tk && !this.linkedFlagSeen;
                this.linkedFlagSeen = Tk, wk && ek(kk, Ck)
              }))
            }
          }
          onRemoteConfig(kk, ek) {
            this.onConfig(kk, ek)
          }
          stop() {
            this.J()
          }
        },
        pT = class {
          constructor(kk, ek) {
            this._instance = kk, this.K = [], this.V = ek
          }
          onConfig(kk) {
            var ek;
            this.K = (UT(kk) ? YS(kk.sessionRecording) ? null === (ek = kk.sessionRecording) || void 0 === ek ? void 0 : ek.eventTriggers : [] : null == kk ? void 0 : kk.eventTriggers) || []
          }
          onRemoteConfig(kk) {
            this.onConfig(kk)
          }
          X(kk) {
            return QT(this._instance, this.K.length, this.V, vo, Ho, kk)
          }
          triggerStatus(kk) {
            const ek = this.triggerStatusNoSideEffects(kk);
            return this._instance.register_for_session({
              [go]: ek
            }), ek
          }
          triggerStatusNoSideEffects(kk) {
            return this.X(kk)
          }
          checkEventTriggerConditions(kk, ek, Ck) {
            if (0 === this.K.length) return;
            const Xk = this.X(Ck) === dT,
              Sk = this.K.includes(kk);
            !Xk && Sk && ek("event", kk)
          }
          stop() {}
        },
        nT = class {
          constructor(kk, ek, Ck) {
            if (this._instance = kk, this.group = ek, this.Y = new RT(kk, ek.id), this.tt = new pT(kk, ek.id), this.et = new lT(kk), ek.conditions.events && ek.conditions.events.length > 0 || ek.conditions.urls && ek.conditions.urls.length > 0 || ek.conditions.flag) {
              const kk = (ek.conditions.events || []).map((kk => kk.name)),
                Xk = {
                  urlTriggers: ek.conditions.urls || [],
                  eventTriggers: kk,
                  linkedFlag: ek.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Xk), this.tt.onConfig(Xk), this.et.onConfig(Xk, Ck);
              const Sk = [this.tt, this.Y, this.et];
              this.nt = "any" === ek.conditions.matchType ? new cT(Sk) : new AT(Sk)
            } else this.nt = new yT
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
                status: ek
              } = kk;
              return ek === uT
            })).map((kk => {
              let {
                label: ek
              } = kk;
              return ek
            }))
          }
          checkEventTriggerConditions(kk, ek, Ck) {
            this.tt.checkEventTriggerConditions(kk, ek, Ck)
          }
          checkUrlTriggerConditions(kk, ek, Ck, Xk) {
            this.Y.checkUrlTriggerConditions(kk, ek, Ck, Xk)
          }
          activateTrigger(kk, ek) {
            var Ck;
            const Xk = "url" === kk ? mo + this.group.id : vo + this.group.id;
            null === (Ck = this._instance.persistence) || void 0 === Ck || Ck.register({
              [Xk]: ek
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function fT(kk) {
        if (kk.rrwebError) return YT;
        if (!kk.receivedFlags) return GT;
        if (!kk.isRecordingEnabled) return TT;
        if (kk.urlTriggerMatching.urlBlocked) return VT;
        const ek = !0 === kk.isSampled,
          Ck = new cT([kk.eventTriggerMatching, kk.urlTriggerMatching, kk.linkedFlagMatching]).triggerStatus(kk.sessionId);
        return ek ? wT : "trigger_activated" === Ck ? iT : "trigger_pending" === Ck ? GT : !1 === kk.isSampled ? TT : iT
      }

      function ZT(kk) {
        if (kk.rrwebError) return YT;
        if (!kk.receivedFlags) return GT;
        if (!kk.isRecordingEnabled) return TT;
        if (kk.urlTriggerMatching.urlBlocked) return VT;
        const ek = new AT([kk.eventTriggerMatching, kk.urlTriggerMatching, kk.linkedFlagMatching]).triggerStatus(kk.sessionId),
          Ck = ek !== KT,
          Xk = PS(kk.isSampled);
        return Ck && "trigger_pending" === ek ? GT : Ck && "trigger_disabled" === ek || Xk && !kk.isSampled ? TT : !0 === kk.isSampled ? wT : iT
      }

      function aT() {
        const kk = [];
        return function(ek, Ck) {
          if (YS(Ck) || GS(Ck)) {
            for (; kk.length > 0 && kk[kk.length - 1] !== this;) kk.pop();
            return kk.includes(Ck) ? "[Circular]" : (kk.push(Ck), Ck)
          }
          return Ck
        }
      }

      function qT(kk) {
        try {
          const ek = JSON.stringify(kk, aT());
          return ek ? new Blob([ek]).size : 0
        } catch (kk) {
          return -1
        }
      }

      function bT(kk) {
        if (KS(kk)) return 4;
        if (dS(kk)) return 0;
        switch (typeof kk) {
          case "string":
            return kk.length + 2;
          case "number":
            return String(kk).length;
          case "boolean":
            return kk ? 4 : 5;
          case "object": {
            if (GS(kk)) {
              let ek = 2;
              for (let Ck = 0; kk.length > Ck; Ck++) {
                Ck > 0 && (ek += 1);
                const Xk = kk[Ck];
                ek += dS(Xk) || KS(Xk) ? 4 : bT(Xk)
              }
              return ek
            }
            const ek = kk;
            let Ck = 2,
              Xk = !0;
            for (const kk in ek) {
              if (!{}.hasOwnProperty.call(ek, kk)) continue;
              const Sk = ek[kk];
              dS(Sk) || (Xk || (Ck += 1), Xk = !1, Ck += kk.length + 3 + bT(Sk))
            }
            return Ck
          }
          default:
            return 0
        }
      }

      function rT(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (kk.size >= ek && kk.data.length > 1) {
          const ek = Math.floor(kk.data.length / 2),
            Ck = kk.sizes.slice(0, ek),
            Xk = kk.sizes.slice(ek);
          return [rT({
            size: Ck.reduce(((kk, ek) => kk + ek), 0),
            data: kk.data.slice(0, ek),
            sizes: Ck,
            sessionId: kk.sessionId,
            windowId: kk.windowId
          }), rT({
            size: Xk.reduce(((kk, ek) => kk + ek), 0),
            data: kk.data.slice(ek),
            sizes: Xk,
            sessionId: kk.sessionId,
            windowId: kk.windowId
          })].flatMap((kk => kk))
        }
        return [kk]
      }
      var MT = Uint8Array,
        jT = Uint16Array,
        LT = Uint32Array,
        zT = new MT([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        hT = new MT([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        DT = new MT([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        ET = function(kk, ek) {
          for (var Ck = new jT(31), Xk = 0; 31 > Xk; ++Xk) Ck[Xk] = ek += 1 << kk[Xk - 1];
          var Sk = new LT(Ck[30]);
          for (Xk = 1; 30 > Xk; ++Xk)
            for (var Tk = Ck[Xk]; Ck[Xk + 1] > Tk; ++Tk) Sk[Tk] = Tk - Ck[Xk] << 5 | Xk;
          return [Ck, Sk]
        },
        sT = ET(zT, 2),
        IT = sT[1];
      sT[0][28] = 258, IT[258] = 28;
      for (var tT = ET(hT, 0)[1], WT = new jT(32768), HT = 0; 32768 > HT; ++HT) {
        var vT = (43690 & HT) >>> 1 | (21845 & HT) << 1;
        WT[HT] = ((65280 & (vT = (61680 & (vT = (52428 & vT) >>> 2 | (13107 & vT) << 2)) >>> 4 | (3855 & vT) << 4)) >>> 8 | (255 & vT) << 8) >>> 1
      }
      var mT = function(kk, ek, Ck) {
          for (var Xk = kk.length, Sk = 0, Tk = new jT(ek); Xk > Sk; ++Sk) ++Tk[kk[Sk] - 1];
          var wk, ik = new jT(ek);
          for (Sk = 0; ek > Sk; ++Sk) ik[Sk] = ik[Sk - 1] + Tk[Sk - 1] << 1;
          if (Ck) {
            wk = new jT(1 << ek);
            var Gk = 15 - ek;
            for (Sk = 0; Xk > Sk; ++Sk)
              if (kk[Sk])
                for (var Vk = Sk << 4 | kk[Sk], Yk = ek - kk[Sk], dk = ik[kk[Sk] - 1]++ << Yk, uk = dk | (1 << Yk) - 1; uk >= dk; ++dk) wk[WT[dk] >>> Gk] = Vk
          } else
            for (wk = new jT(Xk), Sk = 0; Xk > Sk; ++Sk) wk[Sk] = WT[ik[kk[Sk] - 1]++] >>> 15 - kk[Sk];
          return wk
        },
        OT = new MT(288);
      for (HT = 0; 144 > HT; ++HT) OT[HT] = 8;
      for (HT = 144; 256 > HT; ++HT) OT[HT] = 9;
      for (HT = 256; 280 > HT; ++HT) OT[HT] = 7;
      for (HT = 280; 288 > HT; ++HT) OT[HT] = 8;
      var gT = new MT(32);
      for (HT = 0; 32 > HT; ++HT) gT[HT] = 5;
      var NT = mT(OT, 9, 0),
        BT = mT(gT, 5, 0),
        FT = function(kk) {
          return (kk / 8 | 0) + (7 & kk && 1)
        },
        kw = function(kk, ek, Ck) {
          (null == ek || 0 > ek) && (ek = 0), (null == Ck || Ck > kk.length) && (Ck = kk.length);
          var Xk = new(kk instanceof jT ? jT : kk instanceof LT ? LT : MT)(Ck - ek);
          return Xk.set(kk.subarray(ek, Ck)), Xk
        },
        ew = function(kk, ek, Ck) {
          var Xk = ek / 8 | 0;
          kk[Xk] |= Ck <<= 7 & ek, kk[Xk + 1] |= Ck >>> 8
        },
        Cw = function(kk, ek, Ck) {
          var Xk = ek / 8 | 0;
          kk[Xk] |= Ck <<= 7 & ek, kk[Xk + 1] |= Ck >>> 8, kk[Xk + 2] |= Ck >>> 16
        },
        Xw = function(kk, ek) {
          for (var Ck = [], Xk = 0; kk.length > Xk; ++Xk) kk[Xk] && Ck.push({
            s: Xk,
            f: kk[Xk]
          });
          var Sk = Ck.length,
            Tk = Ck.slice();
          if (!Sk) return [new MT(0), 0];
          if (1 == Sk) {
            var wk = new MT(Ck[0].s + 1);
            return wk[Ck[0].s] = 1, [wk, 1]
          }
          Ck.sort((function(kk, ek) {
            return kk.f - ek.f
          })), Ck.push({
            s: -1,
            f: 25001
          });
          var ik = Ck[0],
            Gk = Ck[1],
            Vk = 0,
            Yk = 1,
            dk = 2;
          for (Ck[0] = {
              s: -1,
              f: ik.f + Gk.f,
              l: ik,
              r: Gk
            }; Yk != Sk - 1;) ik = Ck[Ck[dk].f > Ck[Vk].f ? Vk++ : dk++], Gk = Ck[Vk != Yk && Ck[dk].f > Ck[Vk].f ? Vk++ : dk++], Ck[Yk++] = {
            s: -1,
            f: ik.f + Gk.f,
            l: ik,
            r: Gk
          };
          var uk = Tk[0].s;
          for (Xk = 1; Sk > Xk; ++Xk) Tk[Xk].s > uk && (uk = Tk[Xk].s);
          var Kk = new jT(uk + 1),
            Qk = Sw(Ck[Yk - 1], Kk, 0);
          if (Qk > ek) {
            Xk = 0;
            var Jk = 0,
              Pk = Qk - ek,
              xk = 1 << Pk;
            for (Tk.sort((function(kk, ek) {
                return Kk[ek.s] - Kk[kk.s] || kk.f - ek.f
              })); Sk > Xk; ++Xk) {
              var ck = Tk[Xk].s;
              if (ek >= Kk[ck]) break;
              Jk += xk - (1 << Qk - Kk[ck]), Kk[ck] = ek
            }
            for (Jk >>>= Pk; Jk > 0;) {
              var Ak = Tk[Xk].s;
              ek > Kk[Ak] ? Jk -= 1 << ek - Kk[Ak]++ - 1 : ++Xk
            }
            for (; Xk >= 0 && Jk; --Xk) {
              var yk = Tk[Xk].s;
              Kk[yk] == ek && (--Kk[yk], ++Jk)
            }
            Qk = ek
          }
          return [new MT(Kk), Qk]
        },
        Sw = function(kk, ek, Ck) {
          return -1 == kk.s ? Math.max(Sw(kk.l, ek, Ck + 1), Sw(kk.r, ek, Ck + 1)) : ek[kk.s] = Ck
        },
        ow = function(kk) {
          for (var ek = kk.length; ek && !kk[--ek];);
          for (var Ck = new jT(++ek), Xk = 0, Sk = kk[0], Tk = 1, wk = function(kk) {
              Ck[Xk++] = kk
            }, ik = 1; ek >= ik; ++ik)
            if (kk[ik] == Sk && ik != ek) ++Tk;
            else {
              if (!Sk && Tk > 2) {
                for (; Tk > 138; Tk -= 138) wk(32754);
                Tk > 2 && (wk(Tk > 10 ? Tk - 11 << 5 | 28690 : Tk - 3 << 5 | 12305), Tk = 0)
              } else if (Tk > 3) {
                for (wk(Sk), --Tk; Tk > 6; Tk -= 6) wk(8304);
                Tk > 2 && (wk(Tk - 3 << 5 | 8208), Tk = 0)
              }
              for (; Tk--;) wk(Sk);
              Tk = 1, Sk = kk[ik]
            } return [Ck.subarray(0, Xk), ek]
        },
        Tw = function(kk, ek) {
          for (var Ck = 0, Xk = 0; ek.length > Xk; ++Xk) Ck += kk[Xk] * ek[Xk];
          return Ck
        },
        ww = function(kk, ek, Ck) {
          var Xk = Ck.length,
            Sk = FT(ek + 2);
          kk[Sk] = 255 & Xk, kk[Sk + 1] = Xk >>> 8, kk[Sk + 2] = 255 ^ kk[Sk], kk[Sk + 3] = 255 ^ kk[Sk + 1];
          for (var Tk = 0; Xk > Tk; ++Tk) kk[Sk + Tk + 4] = Ck[Tk];
          return 8 * (Sk + 4 + Xk)
        },
        iw = function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk) {
          ew(ek, Yk++, Ck), ++Sk[256];
          for (var dk = Xw(Sk, 15), uk = dk[0], Kk = dk[1], Qk = Xw(Tk, 15), Jk = Qk[0], Pk = Qk[1], xk = ow(uk), ck = xk[0], Ak = xk[1], yk = ow(Jk), Uk = yk[0], Rk = yk[1], lk = new jT(19), pk = 0; ck.length > pk; ++pk) lk[31 & ck[pk]]++;
          for (pk = 0; Uk.length > pk; ++pk) lk[31 & Uk[pk]]++;
          for (var nk = Xw(lk, 7), fk = nk[0], Zk = nk[1], ak = 19; ak > 4 && !fk[DT[ak - 1]]; --ak);
          var qk, bk, rk, Mk, jk = Vk + 5 << 3,
            Lk = Tw(Sk, OT) + Tw(Tk, gT) + wk,
            zk = Tw(Sk, uk) + Tw(Tk, Jk) + wk + 14 + 3 * ak + Tw(lk, fk) + (2 * lk[16] + 3 * lk[17] + 7 * lk[18]);
          if (Lk >= jk && zk >= jk) return ww(ek, Yk, kk.subarray(Gk, Gk + Vk));
          if (ew(ek, Yk, 1 + (Lk > zk)), Yk += 2, Lk > zk) {
            qk = mT(uk, Kk, 0), bk = uk, rk = mT(Jk, Pk, 0), Mk = Jk;
            var hk = mT(fk, Zk, 0);
            for (ew(ek, Yk, Ak - 257), ew(ek, Yk + 5, Rk - 1), ew(ek, Yk + 10, ak - 4), Yk += 14, pk = 0; ak > pk; ++pk) ew(ek, Yk + 3 * pk, fk[DT[pk]]);
            Yk += 3 * ak;
            for (var Dk = [ck, Uk], Ek = 0; 2 > Ek; ++Ek) {
              var sk = Dk[Ek];
              for (pk = 0; sk.length > pk; ++pk) ew(ek, Yk, hk[Ik = 31 & sk[pk]]), Yk += fk[Ik], Ik > 15 && (ew(ek, Yk, sk[pk] >>> 5 & 127), Yk += sk[pk] >>> 12)
            }
          } else qk = NT, bk = OT, rk = BT, Mk = gT;
          for (pk = 0; ik > pk; ++pk)
            if (Xk[pk] > 255) {
              var Ik;
              Cw(ek, Yk, qk[257 + (Ik = Xk[pk] >>> 18 & 31)]), Yk += bk[Ik + 257], Ik > 7 && (ew(ek, Yk, Xk[pk] >>> 23 & 31), Yk += zT[Ik]);
              var tk = 31 & Xk[pk];
              Cw(ek, Yk, rk[tk]), Yk += Mk[tk], tk > 3 && (Cw(ek, Yk, Xk[pk] >>> 5 & 8191), Yk += hT[tk])
            } else Cw(ek, Yk, qk[Xk[pk]]), Yk += bk[Xk[pk]];
          return Cw(ek, Yk, qk[256]), Yk + bk[256]
        },
        Gw = new LT([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Vw = (new MT(0), function() {
          for (var kk = new LT(256), ek = 0; 256 > ek; ++ek) {
            for (var Ck = ek, Xk = 9; --Xk;) Ck = (1 & Ck && 3988292384) ^ Ck >>> 1;
            kk[ek] = Ck
          }
          return kk
        }()),
        Yw = function(kk, ek, Ck) {
          for (; Ck; ++ek) kk[ek] = Ck, Ck >>>= 8
        };

      function dw(kk, ek) {
        var Ck = "";
        if (!ek && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(kk);
        for (var Xk = 0; kk.length > Xk;) {
          var Sk = kk[Xk++];
          128 > Sk || ek ? Ck += String.fromCharCode(Sk) : 224 > Sk ? Ck += String.fromCharCode((31 & Sk) << 6 | 63 & kk[Xk++]) : 240 > Sk ? Ck += String.fromCharCode((15 & Sk) << 12 | (63 & kk[Xk++]) << 6 | 63 & kk[Xk++]) : (Sk = ((15 & Sk) << 18 | (63 & kk[Xk++]) << 12 | (63 & kk[Xk++]) << 6 | 63 & kk[Xk++]) - 65536, Ck += String.fromCharCode(55296 | Sk >> 10, 56320 | 1023 & Sk))
        }
        return Ck
      }
      var uw = class {
        constructor(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Ck, Xk, Sk, Tk;
          this._rrweb = kk, this.it = ek, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const kk = Date.now(),
              ek = kk - this.ot;
            ek > 0 ? (this.ct = Math.min(this.dt, this.ct + ek / 1e3 * this.ht), this.ot = kk) : this.ot = kk
          }, this.ft = kk => {
            if (!this.rt[kk]) {
              var ek, Ck;
              this.rt[kk] = !0;
              const Xk = this.vt(kk);
              null === (ek = (Ck = this.it).onBlockedNode) || void 0 === ek || ek.call(Ck, kk, Xk)
            }
          }, this.yt = kk => {
            const ek = this.vt(kk);
            if ("svg" !== (null == ek ? void 0 : ek.nodeName) && ek instanceof Element) {
              const kk = ek.closest("svg");
              if (kk) return [this._rrweb.mirror.getId(kk), kk]
            }
            return [kk, ek]
          }, this.vt = kk => this._rrweb.mirror.getNode(kk), this.bt = kk => {
            var ek, Ck, Xk, Sk, Tk, wk, ik, Gk;
            return (null !== (ek = null === (Ck = kk.removes) || void 0 === Ck ? void 0 : Ck.length) && void 0 !== ek ? ek : 0) + (null !== (Xk = null === (Sk = kk.attributes) || void 0 === Sk ? void 0 : Sk.length) && void 0 !== Xk ? Xk : 0) + (null !== (Tk = null === (wk = kk.texts) || void 0 === wk ? void 0 : wk.length) && void 0 !== Tk ? Tk : 0) + (null !== (ik = null === (Gk = kk.adds) || void 0 === Gk ? void 0 : Gk.length) && void 0 !== ik ? ik : 0)
          }, this.throttleMutations = kk => {
            if (3 !== kk.type || 0 !== kk.data.source) return kk;
            const ek = kk.data,
              Ck = this.bt(ek);
            if (ek.attributes) {
              const kk = ek.attributes.length;
              ek.attributes = ek.attributes.filter((kk => {
                const [ek] = this.yt(kk.id);
                return !this.wt.consumeRateLimit(ek) && kk
              }));
              const Ck = kk - ek.attributes.length;
              var Xk, Sk;
              Ck > 0 && (null === (Xk = (Sk = this.it).onDroppedAttributeMutations) || void 0 === Xk || Xk.call(Sk, Ck))
            }
            const Tk = this.bt(ek);
            if (0 === Tk && Ck !== Tk) return;
            if (this.kt) return kk;
            this.ut();
            const wk = bT(kk);
            var ik, Gk;
            return wk > this.ct ? (null === (ik = (Gk = this.it).onDroppedOversizedMutation) || void 0 === ik || ik.call(Gk, wk), void this._t()) : (this.ct -= wk, kk)
          }, this._t = () => {
            if (this.St) return;
            const kk = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var kk, ek;
              this.St = void 0, this.st = Date.now(), null === (kk = (ek = this.it).requestFullSnapshot) || void 0 === kk || kk.call(ek)
            }), kk)
          }, this.wt = new AS({
            bucketSize: null !== (Ck = this.it.bucketSize) && void 0 !== Ck ? Ck : 100,
            refillRate: null !== (Xk = this.it.refillRate) && void 0 !== Xk ? Xk : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: bS
          }), this.dt = null !== (Sk = this.it.bytesBucketSize) && void 0 !== Sk ? Sk : 0, this.ht = null !== (Tk = this.it.bytesRefillRate) && void 0 !== Tk ? Tk : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const wk = this.it.resyncIntervalMs;
          this.xt = JS(wk) && Number.isFinite(wk) && wk > 0 ? wk : 3e5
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
        return JS(kk) && isFinite(kk) && Math.floor(kk) === kk
      }), kS && !dS(kS.crypto) && crypto;
      let Kw = null;
      const Qw = {
        At() {
          if (!KS(Kw)) return Kw;
          if (Kw = !0, dS(kS)) Kw = !1;
          else try {
            const kk = "__support__";
            Qw.$t(kk, "xyz"), '"xyz"' !== Qw.Ot(kk) && (Kw = !1), Qw.Pt(kk)
          } catch (kk) {
            Kw = !1
          }
          return Kw
        },
        Lt(kk) {
          bS.error("sessionStorage error: ", kk)
        },
        Ot(kk) {
          try {
            return null == kS ? void 0 : kS.sessionStorage.getItem(kk)
          } catch (kk) {
            Qw.Lt(kk)
          }
          return null
        },
        Dt(kk) {
          try {
            return JSON.parse(Qw.Ot(kk)) || null
          } catch (kk) {}
          return null
        },
        $t(kk, ek) {
          try {
            return null == kS || kS.sessionStorage.setItem(kk, JSON.stringify(ek)), !0
          } catch (kk) {
            Qw.Lt(kk)
          }
          return !1
        },
        Pt(kk) {
          try {
            null == kS || kS.sessionStorage.removeItem(kk)
          } catch (kk) {
            Qw.Lt(kk)
          }
        }
      };
      aS.DEBUG = !1, aS.LIB_VERSION = "1.438.7", aS.LIB_NAME = "web";
      var Jw = aS,
        Pw = class {
          constructor(kk) {
            if (!kk.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = kk.get_property.bind(kk), this.Nt = kk.persistence.set_property.bind(kk.persistence)
          }
          trackSize(kk, ek) {
            this.Nt(Oo, {
              sessionId: kk,
              size: this.currentTrackedSize(kk) + ek
            })
          }
          currentTrackedSize(kk) {
            const ek = this.Ft(Oo);
            return YS(Ck = ek) && uS(Ck.sessionId) && JS(Ck.size) && ek.sessionId === kk ? ek.size : 0;
            var Ck
          }
        };

      function xw(kk, ek) {
        return function(kk) {
          let ek = 0;
          for (let Ck = 0; kk.length > Ck; Ck++) ek = (ek << 5) - ek + kk.charCodeAt(Ck), ek |= 0;
          return Math.abs(ek)
        }(kk) % 100 < cS(100 * ek, 0, 100, bS)
      }
      const Aw = (kk, ek) => {
          if (!(kk => {
              try {
                new RegExp(kk)
              } catch (kk) {
                return !1
              }
              return !0
            })(ek)) return !1;
          try {
            return new RegExp(ek).test(kk)
          } catch (kk) {
            return !1
          }
        },
        yw = kk => kk.toLowerCase(),
        Uw = {
          exact: (kk, ek) => ek.some((ek => kk.some((kk => ek === kk)))),
          is_not: (kk, ek) => ek.every((ek => kk.every((kk => ek !== kk)))),
          regex: (kk, ek) => ek.some((ek => kk.some((kk => Aw(ek, kk))))),
          not_regex: (kk, ek) => ek.every((ek => kk.every((kk => !Aw(ek, kk))))),
          icontains: (kk, ek) => ek.map(yw).some((ek => kk.map(yw).some((kk => ek.includes(kk))))),
          not_icontains: (kk, ek) => ek.map(yw).every((ek => kk.map(yw).every((kk => !ek.includes(kk))))),
          gt: (kk, ek) => ek.some((ek => {
            const Ck = parseFloat(ek);
            return !isNaN(Ck) && kk.some((kk => Ck > parseFloat(kk)))
          })),
          lt: (kk, ek) => ek.some((ek => {
            const Ck = parseFloat(ek);
            return !isNaN(Ck) && kk.some((kk => Ck < parseFloat(kk)))
          }))
        },
        Rw = new Set(["is_not", "not_icontains", "not_regex"]);

      function lw(kk, ek, Ck) {
        return !kk || 0 === kk.length || kk.every((kk => {
          const Xk = "person" === kk.type ? Ck : ek,
            Sk = null == Xk ? void 0 : Xk[kk.key],
            Tk = kk.operator || "exact";
          if (dS(Sk) || KS(Sk)) return Rw.has(Tk);
          const wk = Uw[Tk];
          return !!wk && !dS(kk.value) && !KS(kk.value) && wk(GS(kk.value) ? kk.value.map(String) : [String(kk.value)], GS(Sk) ? Sk.map(String) : [String(Sk)])
        }))
      }
      const pw = rS("[SessionRecording]");

      function nw(kk, ek) {
        return ek ? kk : "!" + kk
      }

      function fw(kk, ek) {
        return kk === ek || kk !== "!" + ek && null
      }
      var Zw = class {
          constructor(kk, ek, Ck, Xk, Sk, Tk, wk) {
            this._instance = kk, this.Y = ek, this.tt = Ck, this.et = Xk, this.qt = Sk, this.jt = Tk, this.Bt = wk, this.zt = null, this.Ht = ZT
          }
          onRemoteConfig(kk) {
            this.zt = JS(kk.sampleRate) ? kk.sampleRate : null, "any" === kk.triggerMatchType ? (this.Ut = new cT([this.tt, this.Y]), this.Ht = fT) : (this.Ut = new AT([this.tt, this.Y]), this.Ht = ZT), this._instance.register_for_session({
              [kT]: kk.triggerMatchType
            }), this.Y.onConfig(kk), this.tt.onConfig(kk), this.et.onConfig(kk, ((kk, ek) => {
              this.qt("linked_flag_matched", {
                flag: kk,
                variant: ek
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
            const ek = this._instance.get_property("$session_recording_remote_config"),
              Ck = null == ek ? void 0 : ek.minimumDurationMilliseconds;
            return JS(Ck) ? Ck : null
          }
          checkUrlTriggers(kk, ek, Ck, Xk) {
            this.Y.checkUrlTriggerConditions(ek, Ck, Xk, kk)
          }
          setupEventTriggerListeners(kk, ek, Ck) {
            if (0 !== this.tt.K.length && QS(this.Wt)) return this.Wt = kk((kk => {
              try {
                this.tt.checkEventTriggerConditions(kk.event, Ck, ek)
              } catch (kk) {
                pw.error("Could not activate event trigger", kk)
              }
            })), this.Wt
          }
          makeSamplingDecisions(kk) {
            var ek;
            const Ck = this.zt;
            var Xk, Sk;
            if (!JS(Ck)) return null === (Xk = this._instance.persistence) || void 0 === Xk || Xk.unregister("$session_is_sampled"), void(null === (Sk = this._instance.persistence) || void 0 === Sk || Sk.unregister("$replay_sample_rate"));
            const Tk = this._instance.get_property(to),
              wk = this._instance.get_property("$replay_sample_rate"),
              ik = fw(Tk, kk),
              Gk = JS(wk) && wk !== Ck,
              Vk = dS(wk) && Tk === kk,
              Yk = Gk || Vk || !PS(ik),
              dk = Yk ? xw(kk, Ck) : ik;
            Yk && (dk ? this.qt("sampled") : pw.warn(`Sample rate (${Ck}) has determined that this sessionId (${kk}) will not be sent to the server.`)), null === (ek = this._instance.persistence) || void 0 === ek || ek.register({
              $session_is_sampled: nw(kk, dk),
              $replay_sample_rate: KS(wk) && Tk === kk ? null : Ck
            })
          }
          ensureSamplingDecision(kk) {
            if (!JS(this.zt)) return;
            const ek = this._instance.get_property(to);
            PS(fw(ek, kk)) || this.makeSamplingDecisions(kk)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var kk, ek, Ck, Xk, Sk;
            null === (kk = this._instance.persistence) || void 0 === kk || kk.unregister("$session_recording_event_trigger_activated_session"), null === (ek = this._instance.persistence) || void 0 === ek || ek.unregister("$session_recording_url_trigger_activated_session"), null === (Ck = this._instance.persistence) || void 0 === Ck || Ck.unregister("$session_is_sampled"), null === (Xk = this._instance.persistence) || void 0 === Xk || Xk.unregister("$replay_sample_rate"), null === (Sk = this._instance.persistence) || void 0 === Sk || Sk.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(kk) {}
          hasPendingTriggers(kk) {
            var ek;
            return (null === (ek = this.Ut) || void 0 === ek ? void 0 : ek.triggerStatus(kk)) === uT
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
                status: ek
              } = kk;
              return ek === uT
            })).map((kk => {
              let {
                label: ek
              } = kk;
              return ek
            }))
          }
          stop() {
            var kk;
            null === (kk = this.Wt) || void 0 === kk || kk.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        aw = class {
          constructor(kk, ek, Ck, Xk, Sk) {
            this._instance = kk, this.Y = ek, this.qt = Ck, this.Vt = Xk, this.Bt = Sk, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(kk) {
            kk.triggerGroups && 0 !== kk.triggerGroups.length ? (this.Jt(kk.triggerGroups), this._instance.register_for_session({
              [kT]: "v2_trigger_groups",
              [eT]: kk.triggerGroups.length
            }), this.Y.onConfig(kk)) : pw.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(kk) {
            return function(kk) {
              if (kk.rrwebError) return YT;
              if (!kk.receivedFlags) return GT;
              if (!kk.isRecordingEnabled) return TT;
              if (kk.urlTriggerMatching.urlBlocked) return VT;
              const ek = kk.triggerGroupMatchers,
                Ck = kk.triggerGroupSamplingResults;
              if (0 === ek.length) return TT;
              let Xk = !1,
                Sk = !1;
              for (const Tk of ek) {
                const ek = Tk.triggerStatus(kk.sessionId);
                if ("trigger_activated" === ek) {
                  const kk = Tk.group.id,
                    ek = Ck.get(kk);
                  dS(ek) ? bS.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: kk
                  }) : !0 === ek && (Sk = !0)
                } else "trigger_pending" === ek && (Xk = !0)
              }
              return Sk ? wT : Xk ? GT : TT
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
            let ek = null;
            for (const Ck of this.Gt)
              if ("trigger_activated" === Ck.triggerStatus(kk)) {
                const kk = Ck.group.minDurationMs;
                JS(kk) && (KS(ek) || ek > kk) && (ek = kk)
              } return ek
          }
          checkUrlTriggers(kk, ek, Ck, Xk) {
            this.Y.checkUrlBlocklist(ek, Ck);
            for (const Sk of this.Gt) Sk.checkUrlTriggerConditions(ek, Ck, (ek => {
              this.Kt(Sk, void 0) && (Sk.activateTrigger(ek, kk), this.updateActiveTriggers(kk), this.Bt(ek))
            }), kk)
          }
          setupEventTriggerListeners(kk, ek, Ck) {
            return this.Wt = kk((kk => {
              var Ck;
              if (this.Zt) return pw.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Ck = this.Wt) || void 0 === Ck || Ck.call(this), void(this.Wt = void 0);
              try {
                for (const Ck of this.Gt) Ck.checkEventTriggerConditions(kk.event, (Xk => {
                  if (!this.Kt(Ck, kk.properties)) return;
                  const Sk = (Ck.group.conditions.events || []).filter((ek => ek.name === kk.event)),
                    Tk = this._instance.get_property(tS);
                  Sk.some((ek => !ek.properties || 0 === ek.properties.length || lw(ek.properties, kk.properties, Tk))) && (Ck.activateTrigger(Xk, ek), this.updateActiveTriggers(ek), this.Bt(Xk))
                }), ek)
              } catch (kk) {
                pw.error("Could not activate event trigger for trigger groups", kk)
              }
            })), this.Wt
          }
          makeSamplingDecisions(kk) {
            for (const Ck of this.Gt) {
              var ek;
              const Xk = Ck.group,
                Sk = Xk.id,
                Tk = Xk.sampleRate,
                wk = "$posthog_sr_group_sampling_" + Sk,
                ik = this._instance.get_property(wk);
              let Gk = null,
                Vk = !1,
                Yk = !1,
                dk = !1;
              if (YS(ik)) {
                const ek = ik.sessionId,
                  Ck = ik.sampleRate,
                  Xk = ik.sampled;
                Vk = "string" == typeof ek && ek !== kk, Yk = JS(Ck) && Ck !== Tk, Gk = ek === kk && JS(Ck) && Ck === Tk && PS(Xk) ? Xk : null
              } else Gk = ik === kk || null, Vk = "string" == typeof ik && ik !== kk, dk = ik === kk;
              const uk = Vk || Yk || dk || !PS(Gk),
                Kk = uk ? xw(kk + Sk, Tk) : Gk;
              uk && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Sk,
                group_name: Xk.name,
                sampleRate: Tk,
                isSampled: Kk
              }), this.Qt.set(Sk, Kk), null === (ek = this._instance.persistence) || void 0 === ek || ek.register({
                [wk]: {
                  sessionId: kk,
                  sampleRate: Tk,
                  sampled: Kk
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
            var kk, ek, Ck;
            null === (kk = this._instance.persistence) || void 0 === kk || kk.unregister("$session_is_sampled"), null === (ek = this._instance.persistence) || void 0 === ek || ek.unregister("$replay_sample_rate"), null === (Ck = this._instance.persistence) || void 0 === Ck || Ck.unregister("$session_past_minimum_duration");
            for (const wk of this.Gt) {
              var Xk, Sk, Tk;
              const kk = wk.group.id;
              null === (Xk = this._instance.persistence) || void 0 === Xk || Xk.unregister("$posthog_sr_group_event_trigger_" + kk), null === (Sk = this._instance.persistence) || void 0 === Sk || Sk.unregister("$posthog_sr_group_url_trigger_" + kk), null === (Tk = this._instance.persistence) || void 0 === Tk || Tk.unregister("$posthog_sr_group_sampling_" + kk)
            }
          }
          updateActiveTriggers(kk) {
            const ek = [];
            for (const Ck of this.Gt) {
              const Xk = Ck.group,
                Sk = Xk.id,
                Tk = "trigger_activated" === Ck.triggerStatus(kk),
                wk = !0 === this.Qt.get(Sk);
              Tk && ek.push({
                id: Sk,
                name: Xk.name,
                matched: !0,
                sampled: wk
              })
            }
            this._instance.register_for_session({
              [Bo]: ek
            })
          }
          hasPendingTriggers(kk) {
            for (const ek of this.Gt)
              if ("trigger_pending" === ek.triggerStatus(kk)) return !0;
            return !1
          }
          getPendingTriggerConditions(kk) {
            return this.Gt.flatMap((ek => "trigger_pending" !== ek.triggerStatusNoSideEffects(kk) ? [] : ek.getPendingTriggerConditions(kk).map((kk => `trigger group "${ek.group.name}": ${kk}`))))
          }
          stop() {
            var kk;
            null === (kk = this.Wt) || void 0 === kk || kk.call(this), this.Wt = void 0, this.Gt.forEach((kk => kk.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(kk, ek) {
            const Ck = kk.group.conditions.properties;
            return !Ck || 0 === Ck.length || lw(Ck, ek, this._instance.get_property(tS))
          }
          Jt(kk) {
            this.Gt.forEach((kk => kk.stop())), this.Gt = [], this.Qt.clear();
            for (const ek of kk) {
              const kk = new nT(this._instance, ek, ((kk, Ck) => {
                this.qt("linked_flag_matched", {
                  flag: kk,
                  variant: Ck,
                  group_id: ek.id,
                  group_name: ek.name
                }), this.Bt()
              }));
              this.Gt.push(kk)
            }
          }
        };
      const qw = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        bw = 1e5,
        rw = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Mw = [],
        jw = () => !1,
        Lw = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        zw = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        hw = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Dw = "Accommodation AdministrativeArea Country Place State".split(" "),
        Ew = {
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
            potentialAction: zw,
            publisher: hw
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
            item: Mw
          },
          Offer: {
            seller: hw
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
            manufacturer: hw,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: hw,
            areaServed: Dw,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Mw
          }
        },
        sw = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Ew.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Ew.Event],
          [hw, Ew.Organization],
          [Dw, Ew.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Ew.Product]
        ];

      function Iw(kk, ek) {
        return wS.call(kk, ek) ? kk[ek] : void 0
      }

      function tw(kk) {
        const ek = typeof kk;
        return KS(kk) || "string" === ek || "number" === ek || "boolean" === ek
      }

      function Ww(kk, ek) {
        return ek && function(kk) {
          return uS(kk) && /^(https?:\/\/|\/|\.\.?\/)/i.test(kk.trim())
        }(kk) ? ek(kk.trim()) || void 0 : kk
      }

      function Hw(kk, ek) {
        return GS(kk) && kk.every(tw) ? kk.map((kk => Ww(kk, ek))).filter((kk => !dS(kk))) : tw(kk) ? Ww(kk, ek) : void 0
      }

      function vw(kk, ek) {
        if ("string" != typeof kk) return;
        const Ck = kk.trim(),
          Xk = Ck.indexOf("#"),
          Sk = 0 > Xk ? Ck : Ck.slice(Xk + 1);
        if (Sk && !(0 > Xk && (/^[a-z][a-z\d+.-]*:/i.test(Ck) || Ck.includes("/") || Ck.includes("?")))) try {
          return ek(Sk) ? Sk : void 0
        } catch (kk) {
          return
        }
      }

      function mw(kk) {
        if (wS.call(Ew, kk)) return Ew[kk];
        for (const [ek, Ck] of sw)
          if (ek.includes(kk)) return Ck
      }

      function Ow(kk, ek, Ck) {
        Object.defineProperty(kk, ek, {
          configurable: !0,
          enumerable: !0,
          value: Ck,
          writable: !0
        })
      }

      function gw(kk, ek, Ck, Xk) {
        if (GS(kk)) {
          const Sk = kk.map((kk => gw(kk, ek, Ck, Xk))).filter((kk => !dS(kk)));
          return Sk.length ? Sk : void 0
        }
        return Nw(kk, ek, Ck, Xk) || void 0
      }

      function Nw(kk, ek, Ck, Xk) {
        if (!YS(kk) || ! function(kk) {
            return kk.remainingNodes ? (kk.remainingNodes--, !0) : (kk.exceeded = !0, !1)
          }(Ck)) return null;
        const Sk = Iw(kk, "@type"),
          Tk = function(kk) {
            const ek = new Set,
              Ck = "string" == typeof kk ? [kk] : GS(kk) ? kk : [],
              Xk = [];
            for (const Sk of Ck) {
              if ("string" != typeof Sk) continue;
              const kk = Sk.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= kk.length && rw.test(kk) && !ek.has(kk) && (ek.add(kk), Xk.push(kk), 20 === Xk.length)) break
            }
            return Xk
          }(Sk),
          wk = Tk.filter((kk => !!mw(kk) && (!Xk || !Xk.length || Xk.includes(kk)))),
          ik = {};
        for (const Vk of Lw) {
          const Xk = "@type" === Vk ? Tk.length ? "string" == typeof Sk ? Tk[0] : Tk : void 0 : "@id" === Vk ? vw(Iw(kk, Vk), ek) : Hw(Iw(kk, Vk), Ck.maskUrl);
          dS(Xk) || Ow(ik, Vk, Xk)
        }
        for (const Vk of wk) {
          const Xk = mw(Vk);
          for (const Sk of Object.keys(Xk)) {
            const Tk = Iw(kk, Sk),
              wk = Xk[Sk];
            if (!0 === wk) {
              const kk = Hw(Tk, Ck.maskUrl);
              dS(kk) || Ow(ik, Sk, kk)
            } else {
              const kk = gw(Tk, ek, Ck, wk);
              dS(kk) || Ow(ik, Sk, kk)
            }
          }
        }
        const Gk = gw(Iw(kk, "@graph"), ek, Ck);
        return dS(Gk) || Ow(ik, "@graph", Gk), Object.keys(ik).length ? ik : null
      }

      function Bw(kk, ek, Ck) {
        if (!YS(kk)) return null;
        const Sk = Iw(kk, "@context");
        if ("string" != typeof Sk || !/^https?:\/\/schema\.org\/?$/.test(Sk)) return null;
        const Tk = Nw(kk, ek, Ck);
        return Tk ? Xk({
          "@context": "https://schema.org"
        }, Tk) : null
      }

      function Fw(kk) {
        var ek;
        return "SCRIPT" === kk.nodeName && "application/ld+json" === (null === (ek = kk.getAttribute("type")) || void 0 === ek ? void 0 : ek.trim().toLowerCase())
      }

      function ki(kk, ek, Ck) {
        if ("string" == typeof ek ? kk.classList.contains(ek) : ek && Array.from(kk.classList).some((kk => (ek.lastIndex = 0, ek.test(kk))))) return !0;
        try {
          return !!Ck && kk.matches(Ck)
        } catch (kk) {
          return !1
        }
      }

      function ei(kk, ek, Ck) {
        for (let Xk = kk; Xk;) {
          if (ki(Xk, ek, Ck)) return !0;
          const kk = Xk.parentNode;
          Xk = Xk.parentElement || (kk && kk.nodeType === kk.DOCUMENT_FRAGMENT_NODE ? kk.host : null)
        }
        return !1
      }

      function Ci(kk) {
        return Fw(kk) ? [kk] : kk.nodeType !== kk.ELEMENT_NODE ? [] : Array.from(kk.querySelectorAll("script")).filter(Fw)
      }

      function Xi(kk) {
        return YS(kk) ? kk.network_timing : kk
      }
      const Si = rS("[SessionRecording]"),
        oi = [1, 2, 3, 4, 5, 6, 7, 12],
        Ti = kk => ({
          rrwebMethod: kk,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function wi() {
        var kk;
        return null == oS || null === (kk = oS.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.rrweb
      }

      function ii() {
        var kk;
        return null === (kk = wi()) || void 0 === kk ? void 0 : kk.record
      }

      function Gi(kk) {
        try {
          return JSON.stringify(kk)
        } catch (ek) {
          if (ek instanceof RangeError) throw ek;
          return JSON.stringify(kk, aT())
        }
      }

      function Vi(kk) {
        return dw(function(kk, ek) {
          void 0 === ek && (ek = {});
          var Ck = function() {
              var kk = 4294967295;
              return {
                p(ek) {
                  for (var Ck = kk, Xk = 0; ek.length > Xk; ++Xk) Ck = Vw[255 & Ck ^ ek[Xk]] ^ Ck >>> 8;
                  kk = Ck
                },
                d: () => 4294967295 ^ kk
              }
            }(),
            Xk = kk.length;
          Ck.p(kk);
          var Sk, Tk, wk, ik, Gk = (ik = 10 + ((Sk = ek).filename && Sk.filename.length + 1 || 0), function(kk, ek, Ck, Xk, Sk, Tk) {
              var wk = kk.length,
                ik = new MT(Xk + wk + 5 * (1 + Math.floor(wk / 7e3)) + 8),
                Gk = ik.subarray(Xk, ik.length - 8),
                Vk = 0;
              if (!ek || 8 > wk)
                for (var Yk = 0; wk >= Yk; Yk += 65535) {
                  var dk = Yk + 65535;
                  wk > dk ? Vk = ww(Gk, Vk, kk.subarray(Yk, dk)) : (Gk[Yk] = Tk, Vk = ww(Gk, Vk, kk.subarray(Yk, wk)))
                } else {
                  for (var uk = Gw[ek - 1], Kk = uk >>> 13, Qk = 8191 & uk, Jk = (1 << Ck) - 1, Pk = new jT(32768), xk = new jT(Jk + 1), ck = Math.ceil(Ck / 3), Ak = 2 * ck, yk = function(ek) {
                      return (kk[ek] ^ kk[ek + 1] << ck ^ kk[ek + 2] << Ak) & Jk
                    }, Uk = new LT(25e3), Rk = new jT(288), lk = new jT(32), pk = 0, nk = 0, fk = (Yk = 0, 0), Zk = 0, ak = 0; wk > Yk; ++Yk) {
                    var qk = yk(Yk),
                      bk = 32767 & Yk,
                      rk = xk[qk];
                    if (Pk[bk] = rk, xk[qk] = bk, Yk >= Zk) {
                      var Mk = wk - Yk;
                      if ((pk > 7e3 || fk > 24576) && Mk > 423) {
                        Vk = iw(kk, Gk, 0, Uk, Rk, lk, nk, fk, ak, Yk - ak, Vk), fk = pk = nk = 0, ak = Yk;
                        for (var jk = 0; 286 > jk; ++jk) Rk[jk] = 0;
                        for (jk = 0; 30 > jk; ++jk) lk[jk] = 0
                      }
                      var Lk = 2,
                        zk = 0,
                        hk = Qk,
                        Dk = bk - rk & 32767;
                      if (Mk > 2 && qk == yk(Yk - Dk))
                        for (var Ek = Math.min(Kk, Mk) - 1, sk = Math.min(32767, Yk), Ik = Math.min(258, Mk); sk >= Dk && --hk && bk != rk;) {
                          if (kk[Yk + Lk] == kk[Yk + Lk - Dk]) {
                            for (var tk = 0; Ik > tk && kk[Yk + tk] == kk[Yk + tk - Dk]; ++tk);
                            if (tk > Lk) {
                              if (Lk = tk, zk = Dk, tk > Ek) break;
                              var Wk = Math.min(Dk, tk - 2),
                                Hk = 0;
                              for (jk = 0; Wk > jk; ++jk) {
                                var vk = Yk - Dk + jk + 32768 & 32767,
                                  mk = vk - Pk[vk] + 32768 & 32767;
                                mk > Hk && (Hk = mk, rk = vk)
                              }
                            }
                          }
                          Dk += (bk = rk) - (rk = Pk[bk]) + 32768 & 32767
                        }
                      if (zk) {
                        Uk[fk++] = 268435456 | IT[Lk] << 18 | tT[zk];
                        var Ok = 31 & IT[Lk],
                          gk = 31 & tT[zk];
                        nk += zT[Ok] + hT[gk], ++Rk[257 + Ok], ++lk[gk], Zk = Yk + Lk, ++pk
                      } else Uk[fk++] = kk[Yk], ++Rk[kk[Yk]]
                    }
                  }
                  Vk = iw(kk, Gk, Tk, Uk, Rk, lk, nk, fk, ak, Yk - ak, Vk)
                }
              return kw(ik, 0, Xk + FT(Vk) + 8)
            }(Tk = kk, null == (wk = ek).level ? 6 : wk.level, null == wk.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Tk.length)))) : 12 + wk.mem, ik, 0, !0)),
            Vk = Gk.length;
          return function(kk, ek) {
            var Ck = ek.filename;
            if (kk[0] = 31, kk[1] = 139, kk[2] = 8, kk[8] = 2 > ek.level ? 4 : 9 == ek.level ? 2 : 0, kk[9] = 3, 0 != ek.mtime && Yw(kk, 4, Math.floor(new Date(ek.mtime || Date.now()) / 1e3)), Ck) {
              kk[3] = 8;
              for (var Xk = 0; Ck.length >= Xk; ++Xk) kk[Xk + 10] = Ck.charCodeAt(Xk)
            }
          }(Gk, ek), Yw(Gk, Vk - 8, Ck.d()), Yw(Gk, Vk - 4, Xk), Gk
        }(function(kk) {
          var ek = kk.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(kk);
          for (var Ck = new MT(kk.length + (kk.length >>> 1)), Xk = 0, Sk = function(kk) {
              Ck[Xk++] = kk
            }, Tk = 0; ek > Tk; ++Tk) {
            if (Xk + 5 > Ck.length) {
              var wk = new MT(Xk + 8 + (ek - Tk << 1));
              wk.set(Ck), Ck = wk
            }
            var ik = kk.charCodeAt(Tk);
            128 > ik ? Sk(ik) : 2048 > ik ? (Sk(192 | ik >>> 6), Sk(128 | 63 & ik)) : ik > 55295 && 57344 > ik ? (Sk(240 | (ik = 65536 + (1047552 & ik) | 1023 & kk.charCodeAt(++Tk)) >>> 18), Sk(128 | ik >>> 12 & 63), Sk(128 | ik >>> 6 & 63), Sk(128 | 63 & ik)) : (Sk(224 | ik >>> 12), Sk(128 | ik >>> 6 & 63), Sk(128 | 63 & ik))
          }
          return kw(Ck, 0, Xk)
        }(Gi(kk))), !0)
      }

      function Yi(kk) {
        return di.apply(this, arguments)
      }

      function di() {
        return di = Tk((function*(kk) {
          const ek = yield function(kk) {
            return fS.apply(this, arguments)
          }(Gi(kk), Jw.DEBUG, {
            rethrow: !0
          });
          return dw(new Uint8Array(yield ek.arrayBuffer()), !0)
        })), di.apply(this, arguments)
      }
      let ui, Ki;
      const Qi = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Ji = !1;

      function Pi(kk) {
        var ek;
        return GS(kk) && 0 === kk.length ? (ui = null !== (ek = ui) && void 0 !== ek ? ek : Vi([]), ui) : Vi(kk)
      }

      function xi(kk) {
        return ci.apply(this, arguments)
      }

      function ci() {
        return (ci = Tk((function*(kk) {
          var ek;
          return GS(kk) && 0 === kk.length ? ui || (Ki = null !== (ek = Ki) && void 0 !== ek ? ek : Yi([]).then((kk => (ui = kk, kk))).catch((kk => {
            throw ui = void 0, Ki = void 0, kk
          })), Ki) : Yi(kk)
        }))).apply(this, arguments)
      }

      function Ai(kk) {
        return Qi && !Ji && function(kk) {
          return 2 === kk.type || 3 === kk.type && (0 === kk.data.source || 8 === kk.data.source)
        }(kk)
      }

      function yi(kk) {
        return {
          event: kk,
          size: bT(kk)
        }
      }

      function Ui(kk, ek) {
        return Xk(Xk({}, kk), {}, {
          data: ek,
          cv: "2024-10"
        })
      }

      function Ri(kk, ek) {
        return Xk(Xk({}, kk), {}, {
          cv: "2024-10",
          data: Xk(Xk({}, kk.data), ek)
        })
      }

      function li(kk) {
        try {
          if (2 === kk.type) return yi(Ui(kk, Vi(kk.data)));
          if (3 === kk.type && 0 === kk.data.source) return yi(Ri(kk, {
            texts: Pi(kk.data.texts),
            attributes: Pi(kk.data.attributes),
            removes: Pi(kk.data.removes),
            adds: Pi(kk.data.adds)
          }));
          if (3 === kk.type && 8 === kk.data.source) return yi(Ri(kk, {
            adds: kk.data.adds ? Vi(kk.data.adds) : void 0,
            removes: kk.data.removes ? Vi(kk.data.removes) : void 0
          }))
        } catch (kk) {
          Si.warn("could not compress event - will use uncompressed event", kk)
        }
        return {
          event: kk,
          size: qT(kk)
        }
      }

      function ni() {
        return (ni = Tk((function*(kk) {
          try {
            if (2 === kk.type) return yi(Ui(kk, yield Yi(kk.data)));
            if (3 === kk.type && 0 === kk.data.source) {
              const [ek, Ck, Xk, Sk] = yield Promise.all([xi(kk.data.texts), xi(kk.data.attributes), xi(kk.data.removes), xi(kk.data.adds)]);
              return yi(Ri(kk, {
                texts: ek,
                attributes: Ck,
                removes: Xk,
                adds: Sk
              }))
            }
            if (3 === kk.type && 8 === kk.data.source) {
              const [ek, Ck] = yield Promise.all([kk.data.adds ? Yi(kk.data.adds) : void 0, kk.data.removes ? Yi(kk.data.removes) : void 0]);
              return yi(Ri(kk, {
                adds: ek,
                removes: Ck
              }))
            }
          } catch (ek) {
            return (kk => {
              if (!kk || "object" != typeof kk) return !1;
              const ek = "name" in kk ? String(kk.name) : "";
              return (kk => !(!kk || "object" != typeof kk) && "NotReadableError" === ("name" in kk ? String(kk.name) : ""))(kk) || ek === US
            })(ek) && (Ji = !0), Si.warn("could not compress event asynchronously - trying synchronous compression", ek), li(kk)
          }
          return {
            event: kk,
            size: qT(kk)
          }
        }))).apply(this, arguments)
      }

      function fi(kk, ek) {
        return 5 === kk.type && kk.data.tag === ek
      }

      function Zi(kk) {
        return fi(kk, "sessionIdle")
      }

      function ai(kk) {
        return fi(kk, "$session_ending")
      }

      function qi(kk) {
        return fi(kk, "$session_starting")
      }
      var bi = class {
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
          return fw(this._instance.get_property(to), this.sessionId)
        }
        get zt() {
          var kk;
          const ek = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.sampleRate;
          return JS(ek) ? ek : null
        }
        get ie() {
          var kk, ek;
          return null !== (kk = null === (ek = this.re) || void 0 === ek ? void 0 : ek.getMinimumDuration(this.sessionId)) && void 0 !== kk ? kk : null
        }
        constructor(kk, ek) {
          this._instance = kk, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (kk, ek, Ck) => {
            var Xk, Sk, Tk, wk;
            if (!Ck) return;
            if (kk === this.Xt && ek === this.je) return;
            const ik = !Ck.noSessionId && (Ck.activityTimeout || Ck.sessionPastMaximumLength),
              Gk = this.Xt,
              Vk = this.je;
            var Yk;
            if (ik && this.Vt("$session_ending", {
                currentSessionId: Gk,
                currentWindowId: Vk,
                nextSessionId: kk,
                nextWindowId: ek,
                changeReason: Ck,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Yk = this.Be) || void 0 === Yk ? void 0 : Yk.currentTrackedSize(Gk)
              }), null === (Xk = this._instance.persistence) || void 0 === Xk || Xk.unregister("$debug_first_full_snapshot_timestamp"), null === (Sk = wi()) || void 0 === Sk || null === (Tk = Sk.resetMaxDepthState) || void 0 === Tk || Tk.call(Sk), this.Vt("$session_id_change", {
                sessionId: kk,
                windowId: ek,
                changeReason: Ck
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === kk && this.je === ek)) {
              const ek = this.Xt !== kk && !1 !== this.de;
              this.de = "unknown", this.He(ek)
            }
            ik && this.Vt("$session_starting", {
              previousSessionId: Gk,
              previousWindowId: Vk,
              nextSessionId: kk,
              nextWindowId: ek,
              changeReason: Ck,
              lastActivityTimestamp: this.le
            }), null === (wk = this.re) || void 0 === wk || wk.makeSamplingDecisions(kk)
          }, this.Ue = !1, this.We = () => {
            var kk;
            return (null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var kk, ek;
            if (0 === this.Rt.data.length) return null;
            const Ck = null === (kk = this.Rt.data[0]) || void 0 === kk ? void 0 : kk.timestamp,
              Xk = null === (ek = this.Rt.data[this.Rt.data.length - 1]) || void 0 === ek ? void 0 : ek.timestamp;
            return JS(Ck) && JS(Xk) ? Xk - Ck : null
          }, this.Ge = () => {
            var kk, ek;
            const Ck = this.ie;
            if (!JS(Ck)) return !1;
            if (null === (kk = null === (ek = this._instance.config.session_recording) || void 0 === ek ? void 0 : ek.strictMinimumDuration) || void 0 === kk || !kk) {
              const kk = this.Qe;
              return JS(kk) && kk >= 0 && Ck > kk
            }
            if (this.We()) return !1;
            const Xk = this.Ve();
            return !!KS(Xk) || Ck > Xk || (null === (Sk = this._instance.persistence) || void 0 === Sk || Sk.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Sk
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == CS ? void 0 : CS.visibilityState) && ("visible" === CS.visibilityState && (this.Je = !0), this.Vt("window " + CS.visibilityState, {}))
          }, this.Je = null == ek || ek;
          const {
            sessionId: Ck,
            windowId: Xk,
            sessionStartTimestamp: Sk
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Ck, this.je = Xk, this._sessionStartTimestamp = Sk, this.et = new lT(this._instance), this.Y = new RT(this._instance), this.tt = new pT(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Si.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Pw(this._instance)
        }
        setDocumentWasEverVisible(kk) {
          kk && (this.Je = !0)
        }
        get ln() {
          var kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk;
          const Vk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.masking,
            Yk = {
              maskAllInputs: null === (ek = this._instance.config.session_recording) || void 0 === ek ? void 0 : ek.maskAllInputs,
              maskTextSelector: null === (Ck = this._instance.config.session_recording) || void 0 === Ck ? void 0 : Ck.maskTextSelector,
              blockSelector: null === (Xk = this._instance.config.session_recording) || void 0 === Xk ? void 0 : Xk.blockSelector,
              maskAllElementAttributes: null === (Sk = this._instance.config.session_recording) || void 0 === Sk ? void 0 : Sk.maskAllElementAttributes
            },
            dk = null !== (Tk = null == Yk ? void 0 : Yk.maskAllInputs) && void 0 !== Tk ? Tk : null == Vk ? void 0 : Vk.maskAllInputs,
            uk = null !== (wk = null == Yk ? void 0 : Yk.maskTextSelector) && void 0 !== wk ? wk : null == Vk ? void 0 : Vk.maskTextSelector,
            Kk = null !== (ik = null == Yk ? void 0 : Yk.blockSelector) && void 0 !== ik ? ik : null == Vk ? void 0 : Vk.blockSelector,
            Qk = null !== (Gk = null == Yk ? void 0 : Yk.maskAllElementAttributes) && void 0 !== Gk ? Gk : null == Vk ? void 0 : Vk.maskAllElementAttributes;
          return dS(dk) && dS(uk) && dS(Kk) && dS(Qk) ? void 0 : {
            maskAllInputs: null == dk || dk,
            maskTextSelector: uk,
            blockSelector: Kk,
            maskAllElementAttributes: Qk
          }
        }
        un() {
          var kk;
          if (this.xe) return;
          const ek = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.masking;
          if (QS(ek)) return;
          const Ck = this._instance.config.session_recording,
            Xk = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((kk => {
              const Xk = null == Ck ? void 0 : Ck[kk],
                Sk = ek[kk];
              return !dS(Xk) && Xk !== Sk
            }));
          0 !== Xk.length && (this.xe = !0, Si.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Xk.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Ck ? void 0 : Ck.maskAllInputs,
              maskTextSelector: null == Ck ? void 0 : Ck.maskTextSelector,
              blockSelector: null == Ck ? void 0 : Ck.blockSelector,
              maskAllElementAttributes: null == Ck ? void 0 : Ck.maskAllElementAttributes
            },
            project: ek
          }))
        }
        get cn() {
          var kk;
          return cS(null === (kk = this._instance.config.session_recording.canvasCapture) || void 0 === kk ? void 0 : kk.resolutionScale, .1, 1, rS("canvas recording resolution scale"), 1)
        }
        get dn() {
          var kk, ek, Ck, Xk, Sk, Tk, wk;
          const ik = this._instance.config.session_recording.captureCanvas,
            Gk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.canvasRecording,
            Vk = null !== (ek = null !== (Ck = null == ik ? void 0 : ik.recordCanvas) && void 0 !== Ck ? Ck : null == Gk ? void 0 : Gk.enabled) && void 0 !== ek && ek,
            Yk = null !== (Xk = null !== (Sk = null == ik ? void 0 : ik.canvasFps) && void 0 !== Sk ? Sk : null == Gk ? void 0 : Gk.fps) && void 0 !== Xk ? Xk : 4;
          let dk = null !== (Tk = null !== (wk = null == ik ? void 0 : ik.canvasQuality) && void 0 !== wk ? wk : null == Gk ? void 0 : Gk.quality) && void 0 !== Tk ? Tk : .4;
          if ("string" == typeof dk) {
            const kk = parseFloat(dk);
            dk = isNaN(kk) ? .4 : kk
          }
          return {
            enabled: Vk,
            fps: cS(Yk, 0, 12, rS("canvas recording fps"), 4),
            quality: cS(dk, 0, 1, rS("canvas recording quality"), .4)
          }
        }
        get hn() {
          var kk;
          const ek = !!(null === (kk = this.ne) || void 0 === kk ? void 0 : kk.consoleLogRecordingEnabled),
            Ck = this._instance.config.enable_recording_console_log;
          return null != Ck ? Ck : ek
        }
        get fn() {
          var kk, ek, Ck;
          const Xk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.networkPayloadCapture,
            Sk = {
              recordHeaders: null === (ek = this._instance.config.session_recording) || void 0 === ek ? void 0 : ek.recordHeaders,
              recordBody: null === (Ck = this._instance.config.session_recording) || void 0 === Ck ? void 0 : Ck.recordBody
            },
            Tk = (null == Sk ? void 0 : Sk.recordHeaders) || (null == Xk ? void 0 : Xk.recordHeaders),
            wk = (null == Sk ? void 0 : Sk.recordBody) || (null == Xk ? void 0 : Xk.recordBody),
            ik = Xi(this._instance.config.capture_performance),
            Gk = Xi(null == Xk ? void 0 : Xk.capturePerformance),
            Vk = !!(PS(ik) ? ik : Gk);
          return Tk || wk || Vk ? {
            recordHeaders: Tk,
            recordBody: wk,
            recordPerformance: Vk
          } : void 0
        }
        vn() {
          var kk, ek;
          const Ck = [],
            Sk = null === (kk = oS.__PosthogExtensions__) || void 0 === kk || null === (kk = kk.rrwebPlugins) || void 0 === kk ? void 0 : kk.getRecordConsolePlugin;
          Sk && this.hn && Ck.push(Sk());
          const Tk = null === (ek = oS.__PosthogExtensions__) || void 0 === ek || null === (ek = ek.rrwebPlugins) || void 0 === ek ? void 0 : ek.getRecordNetworkPlugin;
          if (this.fn && VS(Tk))
            if (!LS.includes(XS.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const kk = VS(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Ck.push(Tk(Xk(Xk({}, ((kk, ek, Ck) => {
                const Sk = {
                    payloadSizeLimitBytes: ko.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...ko.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...ek.payloadHostDenyList || [], ...ko.payloadHostDenyList]
                  },
                  Tk = !1 !== kk.session_recording.recordHeaders && ek.recordHeaders,
                  wk = !1 !== kk.session_recording.recordBody && ek.recordBody,
                  ik = !1 !== kk.capture_performance && ek.recordPerformance,
                  Gk = (kk => {
                    const ek = FS(kk);
                    return kk => ((null == kk ? void 0 : kk.requestBody) && (kk.requestBody = To(kk.requestBody, kk.requestHeaders, ek, "Request")), (null == kk ? void 0 : kk.responseBody) && (kk.responseBody = To(kk.responseBody, kk.responseHeaders, ek, "Response")), kk)
                  })(Sk),
                  Vk = ek => {
                    return Gk(((kk, ek, Ck) => {
                      var Xk;
                      if (null == Ck ? void 0 : Ck(kk.name)) return;
                      const Sk = zS(kk.name);
                      let Tk = 0 === ek.indexOf("http") ? null === (Xk = zS(ek)) || void 0 === Xk ? void 0 : Xk.pathname : ek;
                      "/" === Tk && (Tk = "");
                      const wk = null == Sk ? void 0 : Sk.pathname.replace(Tk || "", "");
                      return Sk && wk && oo.some((kk => 0 === wk.indexOf(kk))) ? void 0 : kk
                    })((So((Xk = ek).requestHeaders), So(Xk.responseHeaders), Xk), kk.api_host, Ck));
                    var Xk
                  },
                  Yk = VS(kk.session_recording.maskNetworkRequestFn);
                return Yk && VS(kk.session_recording.maskCapturedNetworkRequestFn) ? bS.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Yk && (kk.session_recording.maskCapturedNetworkRequestFn = ek => {
                  const Ck = kk.session_recording.maskNetworkRequestFn({
                    url: ek.name
                  });
                  return !Ck && ek.isInitial ? Ck : Xk(Xk({}, ek), {}, {
                    name: null == Ck ? void 0 : Ck.url
                  })
                }), Sk.maskRequestFn = VS(kk.session_recording.maskCapturedNetworkRequestFn) ? ek => {
                  var Ck, Xk;
                  const Sk = Vk(ek);
                  if (!Sk) return;
                  const Tk = Sk.isInitial ? {
                      name: "",
                      entryType: Sk.entryType,
                      startTime: Sk.startTime,
                      duration: Sk.duration,
                      endTime: Sk.endTime,
                      timeOrigin: Sk.timeOrigin,
                      timestamp: Sk.timestamp,
                      isInitial: !0
                    } : void 0,
                    wk = null === (Ck = (Xk = kk.session_recording).maskCapturedNetworkRequestFn) || void 0 === Ck ? void 0 : Ck.call(Xk, Sk);
                  return QS(wk) && Tk ? (io.add(Tk), Tk) : null != wk ? wk : void 0
                } : kk => function(kk) {
                  if (!dS(kk)) return kk.requestBody = wo(kk.requestBody, "Request"), kk.responseBody = wo(kk.responseBody, "Response"), kk
                }(Vk(kk)), Xk(Xk(Xk({}, ko), Sk), {}, {
                  recordHeaders: Tk,
                  recordBody: wk,
                  recordPerformance: ik,
                  recordInitialRequests: ik,
                  streamNetworkBody: !0 === kk.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, kk)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Si.info("NetworkCapture not started because we are on localhost.");
          return Ck
        }
        pn(kk) {
          return this._instance.config.disable_capture_url_hashes ? yS(kk) : kk
        }
        mn(kk) {
          const ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? yS(kk) : this.pn(kk),
            Ck = this._instance.config.mask_personal_data_properties ? [...qw, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(kk, ek) {
            if (!kk || !ek || !ek.length) return kk;
            const Ck = kk.split("#"),
              Xk = Ck[1],
              Sk = (Ck[0] || "").split("?"),
              Tk = Sk[1],
              wk = Sk[0],
              ik = (Tk || "").split("&"),
              Gk = [];
            for (let Yk = 0; ik.length > Yk; Yk++) {
              const kk = ik[Yk].split("=");
              GS(kk) && (ek.includes(kk[0]) ? Gk.push(kk[0] + "=<masked>") : Gk.push(ik[Yk]))
            }
            let Vk = wk;
            return null != Tk && (Vk += "?" + Gk.join("&")), null != Xk && (Vk += "#" + Xk), Vk
          }(ek, Ck))
        }
        gn(kk) {
          const ek = this._instance.config.session_recording;
          if (ek.maskCapturedNetworkRequestFn) {
            var Ck;
            const Xk = ek.maskCapturedNetworkRequestFn({
              name: kk
            });
            return null !== (Ck = null == Xk ? void 0 : Xk.name) && void 0 !== Ck ? Ck : null == Xk ? void 0 : Xk.url
          }
          if (ek.maskNetworkRequestFn) {
            const Ck = ek.maskNetworkRequestFn({
              url: kk
            });
            return null == Ck ? void 0 : Ck.url
          }
          return kk
        }
        yn(kk) {
          try {
            return kk.rrwebMethod(), !0
          } catch (ek) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: kk.enqueuedAt || Date.now(),
              attempt: kk.attempt + 1,
              rrwebMethod: kk.rrwebMethod
            }) : Si.warn("could not emit queued rrweb event.", ek, kk), !1
          }
        }
        Vt(kk, ek) {
          return this.yn(Ti((() => ii().addCustomEvent(kk, ek))))
        }
        bn() {
          var kk;
          return this.ae && !0 === (null === (kk = this._instance.config.session_recording) || void 0 === kk ? void 0 : kk.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(kk) {
          if (!this.bn()) return !1;
          try {
            const ek = ii();
            return !!ek && (ek.addCustomEvent("$json_ld", kk), this.bn())
          } catch (kk) {
            return !1
          }
        }
        kn() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var ek;
            return null === (ek = this._n) || void 0 === ek ? void 0 : ek.scan(kk)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !kS) return;
            const kk = new URL(kS.location.href),
              ek = this.mn(kk.origin + kk.pathname + kk.search);
            this.xn !== ek && (this.xn = ek, this.Vt("$url_changed", {
              href: ek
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
          return this.yn(Ti((() => ii().takeFullSnapshot())))
        }
        get In() {
          var kk, ek, Ck;
          if ((null === (kk = this.re) || void 0 === kk ? void 0 : kk.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Xk;
            const kk = null === (Xk = this._instance.config.session_recording) || void 0 === Xk ? void 0 : Xk.trigger_pending_buffer_interval_millis;
            return JS(kk) && Number.isFinite(kk) && kk >= 1e3 && 36e5 >= kk ? kk : 6e4
          }
          return null !== (ek = null === (Ck = this._instance.config.session_recording) || void 0 === Ck ? void 0 : Ck.full_snapshot_interval_millis) && void 0 !== ek ? ek : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (kk = this._n) || void 0 === kk || kk.scan(), clearInterval(this.Tn), Si.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var kk;
          this.Y.urlBlocked && (null === (kk = this._n) || void 0 === kk || kk.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Si.info("recording resumed"))
        }
        $n(kk, ek) {
          var Ck;
          if ("event" === kk && this.Rn(), !this.ue && (null === (Ck = this.re) || void 0 === Ck ? void 0 : Ck.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Xk, Sk;
              const Ck = "url" === kk ? Wo : Ho;
              null === (Xk = this._instance.persistence) || void 0 === Xk || Xk.register({
                [Ck]: this.sessionId
              }), null === (Sk = this.re) || void 0 === Sk || Sk.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(kk + "_trigger_matched", {
                ["url" === kk ? "matchedUrl" : "matchedEvent"]: ek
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
          let ek;
          try {
            ek = YS(kk) ? kk : JSON.parse(kk)
          } catch (kk) {
            return void Si.warn("persisted remote config for session recording is invalid and will be ignored", kk)
          }
          if (!this.isStarted && !this.Ue) {
            var Ck;
            const Xk = null !== (Ck = ek.cache_timestamp) && void 0 !== Ck ? Ck : Date.now();
            if (Date.now() - Xk > 36e5) return void Si.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Xk,
              persistedConfig: kk
            })
          }
          return ek
        }
        On(kk, ek, Ck) {
          this._instance.get_property(kk) && (ek(), Ck())
        }
        start(kk) {
          var ek, Ck;
          const Xk = this.ne;
          if (!Xk) return void Si.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const kk = !1 !== this.de && !this.we;
            this.Ke(kk ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = kk, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Sk,
            windowId: Tk,
            sessionStartTimestamp: wk
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Sk, this.je = Tk, this._sessionStartTimestamp = wk, this.Ln(), null === (ek = this._instance.persistence) || void 0 === ek || ek.unregister("$debug_first_full_snapshot_timestamp"), (null == Xk ? void 0 : Xk.endpoint) && (this.oe = null == Xk ? void 0 : Xk.endpoint), this.re = 2 === (null == Xk ? void 0 : Xk.version) && (null == Xk ? void 0 : Xk.triggerGroups) && Xk.triggerGroups.length > 0 ? new aw(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Zw(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Xk), null === (Ck = this.Wt) || void 0 === Ck || Ck.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((kk, ek) => this.$n(kk, ek))), this.On(Do, (() => {
            this.overrideSampling()
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(Do)
          })), this.On(Eo, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(Eo)
          })), this.On(Io, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(Io)
          })), this.On(so, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(so)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (jS(kS, "beforeunload", this.Ze), jS(kS, "pagehide", this.en), jS(kS, "offline", this.nn), jS(kS, "online", this.rn), jS(CS, "visibilitychange", this.sn), !this.De && VS(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && VS(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((kk, ek, Ck) => {
              var Xk;
              null === (Xk = this.Ne) || void 0 === Xk || Xk.call(this), this.Ne = void 0, this.qe(kk, ek, Ck)
            }))
          })) : VS(this.Yt.on) || Si.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), QS(this.Le) && (this.Le = this._instance.on("eventCaptured", (kk => {
            try {
              if ("$pageview" === kk.event) {
                const ek = (null == kk ? void 0 : kk.properties.$current_url) ? this.mn(kk.properties.$current_url) : "";
                if (!ek) return;
                this.Vt("$pageview", {
                  href: ek
                })
              }
            } catch (kk) {
              Si.error("Could not add $pageview to rrweb session", kk)
            }
          }))), "active" === this.status && this.qt(kk || "recording_initialized"))
        }
        Fn() {
          var kk, ek, Ck, Xk, Sk, Tk;
          null == kS || kS.removeEventListener("beforeunload", this.Ze), null == kS || kS.removeEventListener("pagehide", this.en), null == kS || kS.removeEventListener("offline", this.nn), null == kS || kS.removeEventListener("online", this.rn), null == CS || CS.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (kk = this.Le) || void 0 === kk || kk.call(this), this.Le = void 0, null === (ek = this.Wt) || void 0 === ek || ek.call(this), this.Wt = void 0, null === (Ck = this.De) || void 0 === Ck || Ck.call(this), this.De = void 0, null === (Xk = this.Fe) || void 0 === Xk || Xk.call(this), this.Fe = void 0, null === (Sk = this.Ne) || void 0 === Sk || Sk.call(this), this.Ne = void 0, null === (Tk = this.re) || void 0 === Tk || Tk.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var kk, ek;
          null === (kk = this.Bn) || void 0 === kk || kk.stop(), this.ce = [], null === (ek = this._n) || void 0 === ek || ek.stop(), this._n = void 0, this.ae = !1;
          try {
            var Ck;
            null === (Ck = this.se) || void 0 === Ck || Ck.call(this)
          } catch (kk) {
            Si.warn("could not stop rrweb", kk)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const kk = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            kk === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Si.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Si.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Si.info("stopped")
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
            var ek, Ck;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (ek = wi()) || void 0 === ek || null === (Ck = ek.resetSnapshotCostState) || void 0 === Ck || Ck.call(ek), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(kk ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(kk) {
          let {
            preserveLogDedup: ek = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !dS(kk), this.Hn = kk, dS(kk)) return void(ek || (this.Vn = void 0));
          if (this.Ue) return;
          const Ck = `${this.sessionId}:${kk}`;
          Ck !== this.Vn && (this.Vn = Ck, Si.info(`holding buffer: ${kk}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: kk = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, kk && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Si.info("discarded")
        }
        Qn(kk, ek, Ck, Xk, Sk) {
          if (-1 === Ck) return this.me += 1, void Si.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Tk = {
            $snapshot_bytes: Ck,
            $snapshot_data: ek,
            $session_id: Xk,
            $window_id: Sk
          };
          "disabled" !== this.status ? (this.Zn(kk, Xk), this.Jn(Tk)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (kk) {
            this.Se || (this.Se = !0, Si.error("could not track full snapshot cost", kk))
          }
        }
        Xn() {
          var kk, ek;
          const Ck = null === (kk = wi()) || void 0 === kk || null === (ek = kk.getLastSnapshotCost) || void 0 === ek ? void 0 : ek.call(kk);
          Ck && Ck !== this.Wn && (this.Wn = Ck, 500 > Ck.durationMs || Si.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Ck.durationMs),
            stylesheetMs: Math.round(Ck.stylesheetMs),
            nodeCount: Ck.nodeCount,
            cssRuleCount: Ck.cssRuleCount,
            nonDeferrableCssRuleCount: Ck.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Ck.deferredStylesheetCount
          }))
        }
        Zn(kk, ek) {
          2 !== kk.type ? 3 === kk.type && (dS(this.Te) || this.Te === ek || this.Re === ek || (this.Re = ek, Si.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: ek
          }), this.jt())) : this.Te = ek
        }
        Yn(kk) {
          kk.counted && kk.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), kk.counted = !1, this.Ae = this.Ae.filter((ek => ek !== kk))
        }
        ti(kk, ek, Ck) {
          kk.processed || kk.generation !== this.Oe || (kk.processed = !0, this.Qn(kk.event, ek, Ck, kk.targetSessionId, kk.targetWindowId))
        }
        ei(kk) {
          try {
            let ek, Ck = kk.event;
            if (kk.compressionEnabled) try {
              ({
                event: Ck,
                size: ek
              } = li(kk.event))
            } catch (kk) {
              Si.warn("could not process queued compression event - will use uncompressed event", kk)
            }
            dS(ek) && (ek = qT(kk.event));
            try {
              this.ti(kk, Ck, ek)
            } catch (kk) {
              Si.warn("could not capture queued compression event", kk)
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
              Si.warn("could not drain queued compression event", kk)
            }
          }))
        }
        ni(kk, ek, Ck, Xk) {
          var Sk = this;
          const wk = {
            event: kk,
            compressionEnabled: ek,
            targetSessionId: Ck,
            targetWindowId: Xk,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(wk), this.$e += 1;
          const ik = (Gk = Tk((function*() {
            try {
              if (wk.processed) return;
              let Ck, Xk;
              try {
                const Sk = ek ? Ai(kk) ? yield function(kk) {
                  return ni.apply(this, arguments)
                }(kk): li(kk): {
                  event: kk,
                  size: qT(kk)
                };
                Ck = Sk.event, Xk = Sk.size
              } catch (ek) {
                Si.warn("could not process queued compression event - will use uncompressed event", ek), Ck = kk, Xk = qT(kk)
              }
              Sk.ti(wk, Ck, Xk)
            } finally {
              Sk.Yn(wk)
            }
          })), function() {
            return Gk.apply(this, arguments)
          });
          var Gk;
          this.jn = this.jn ? this.jn.catch((() => {})).then(ik) : ik()
        }
        onRRwebEmit(kk) {
          var ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !kk || !YS(kk)) return;
          if (4 === kk.type) {
            const ek = this.mn(kk.data.href);
            if (this.xn = ek, !ek) return;
            kk.data.href = ek
          } else this.Sn();
          if (null === (ek = this.re) || void 0 === ek || ek.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((kk, ek) => this.$n(kk, ek))), this.Y.urlBlocked && (5 !== (Yk = kk).type || "recording paused" !== Yk.data.tag)) return;
          2 === kk.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (dk = this.Bn) || void 0 === dk || dk.reset(), null === (uk = this._instance.persistence) || void 0 === uk || uk.register_once({
            $debug_first_full_snapshot_timestamp: kk.timestamp
          }, void 0));
          const Kk = 2 === kk.type && (null === (Ck = this.re) || void 0 === Ck ? void 0 : Ck.hasPendingTriggers(this.sessionId));
          Kk && this.ii();
          const Qk = this.Bn ? this.Bn.throttleMutations(kk) : kk;
          if (!Qk) return void(!0 === this.de && this.he++);
          const Jk = function(kk) {
              const ek = kk;
              if (ek && YS(ek) && 6 === ek.type && YS(ek.data) && "rrweb/console@1" === ek.data.plugin) {
                ek.data.payload.payload.length > 10 && (ek.data.payload.payload = ek.data.payload.payload.slice(0, 10), ek.data.payload.payload.push("...[truncated]"));
                const Ck = [];
                for (let kk = 0; ek.data.payload.payload.length > kk; kk++) Ck.push(ek.data.payload.payload[kk] && ek.data.payload.payload[kk].length > 2e3 ? ek.data.payload.payload[kk].slice(0, 2e3) + "...[truncated]" : ek.data.payload.payload[kk]);
                return ek.data.payload.payload = Ck, kk
              }
              return kk
            }(Qk),
            Pk = function(kk) {
              return ai(kk) ? kk.data.payload : null
            }(Jk),
            xk = function(kk) {
              return qi(kk) ? kk.data.payload : null
            }(Jk),
            ck = function(kk) {
              return Zi(kk) ? kk.data.payload : null
            }(Jk);
          Pk || xk ? (null == Pk ? void 0 : Pk.lastActivityTimestamp) && (Jk.timestamp = Pk.lastActivityTimestamp) : (null == ck ? void 0 : ck.sessionId) || this.ri(Jk);
          const Ak = null !== (Xk = null !== (Sk = null !== (Tk = null == Pk ? void 0 : Pk.currentSessionId) && void 0 !== Tk ? Tk : null == xk ? void 0 : xk.nextSessionId) && void 0 !== Sk ? Sk : null == ck ? void 0 : ck.sessionId) && void 0 !== Xk ? Xk : this.Xt,
            yk = null !== (wk = null !== (ik = null !== (Gk = null == Pk ? void 0 : Pk.currentWindowId) && void 0 !== Gk ? Gk : null == xk ? void 0 : xk.nextWindowId) && void 0 !== ik ? ik : null == ck ? void 0 : ck.windowId) && void 0 !== wk ? wk : this.je;
          if (!0 === this.de && ! function(kk) {
              return Zi(kk) || ai(kk) || qi(kk)
            }(Jk)) return void(function(kk) {
            return 2 === kk.type || 4 === kk.type || 3 === kk.type && 9 !== kk.data.source
          }(Jk) && this.he++);
          2 === Jk.type && (this.he = 0), ck && (Jk.timestamp = ck.lastActivityTimestamp + ck.threshold);
          const Uk = this.ae;
          this.ae = !0, Kk ? this.kn(!0) : Uk || this.kn();
          const Rk = null === (Vk = this._instance.config.session_recording.compress_events) || void 0 === Vk || Vk;
          if (5 === Jk.type && "$json_ld" === Jk.data.tag) {
            let ek;
            try {
              ek = kS ? this.mn(kS.location.href) : void 0
            } catch (kk) {}
            Jk.data.href = ek
          }
          if (this.$e > 0 || Rk && Ai(Jk)) return void this.ni(Jk, Rk, Ak, yk);
          const {
            event: lk,
            size: pk
          } = Rk ? li(Jk) : {
            event: Jk,
            size: qT(Jk)
          };
          this.Qn(Jk, lk, pk, Ak, yk)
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
          }) : TT
        }
        log(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Ck;
          null === (Ck = this._instance.sessionRecording) || void 0 === Ck || Ck.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: ek,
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
            const ek = null == kS || null === (kk = kS.location) || void 0 === kk ? void 0 : kk.href;
            if (!ek) return;
            const Ck = this.mn(ek);
            if (!Ck) return;
            return new URL(Ck).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((kk => 5 === (null == kk ? void 0 : kk.type) && !ai(kk) && !qi(kk)))
        }
        li() {
          var kk, ek;
          return null !== (kk = null === (ek = this.re) || void 0 === ek ? void 0 : ek.getPendingTriggerConditions(this.sessionId)) && void 0 !== kk ? kk : []
        }
        ui(kk) {
          if ("buffering" !== kk) return dS(this.ci) || this._instance.register_for_session({
            [Fo]: []
          }), void(this.ci = void 0);
          const ek = this.li();
          if (0 === ek.length) return dS(this.ci) || this._instance.register_for_session({
            [Fo]: []
          }), void(this.ci = void 0);
          const Ck = ek.join(", "),
            Xk = `${this.sessionId}:${Ck}`;
          Xk !== this.ci && (this.ci = Xk, this._instance.register_for_session({
            [Fo]: ek
          }), Si.info(`buffering: ${Ck}`))
        }
        di() {
          var kk;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.hi) && Qw.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Qw.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const kk = Qw.Dt(this.an);
          Qw.Pt(this.an), YS(kk) && GS(kk.data) && 0 !== kk.data.length && GS(kk.sizes) && kk.sizes.length === kk.data.length && JS(kk.size) && kk.sessionId === this.Xt && kk.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = kk))
        }
        Ye() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var ek;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (kk && this.fi(), this.Rt);
          const Ck = this.Rt;
          null === (ek = this.re) || void 0 === ek || ek.ensureSamplingDecision(this.sessionId);
          const Sk = this.Ge(),
            Tk = this.status;
          if (this.ui(Tk), "buffering" === Tk || "paused" === Tk || "disabled" === Tk || Sk) return !kk || "active" !== Tk && "sampled" !== Tk || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Ck) return this.Rt;
          if (Ck.data.length > 0) {
            var wk;
            const kk = this.oi();
            rT(Ck).forEach((ek => {
              try {
                var Ck;
                null === (Ck = this.Be) || void 0 === Ck || Ck.trackSize(ek.sessionId, ek.size), this.mi(Xk(Xk(Xk(Xk({
                  $snapshot_bytes: ek.size,
                  $snapshot_data: ek.data,
                  $session_id: ek.sessionId,
                  $window_id: ek.windowId,
                  $lib: Jw.LIB_NAME,
                  $lib_version: Jw.LIB_VERSION,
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
                Si.warn("could not capture snapshot chunk - skipping it", kk)
              }
            })), dS(this.pi) || (Qw.Pt(this.an), this.pi = void 0), null === (wk = this.re) || void 0 === wk || wk.onFlushComplete()
          }
          return this.tn()
        }
        Jn(kk) {
          var ek;
          const Ck = 2 + ((null === (ek = this.Rt) || void 0 === ek ? void 0 : ek.data.length) || 0),
            Xk = kk.$session_id,
            Sk = this.Rt.sessionId !== Xk;
          if (Sk || !0 !== this.de && !this.ge && this.Rt.size + kk.$snapshot_bytes + Ck > 943718.4) {
            const ek = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== ek) return;
            Sk && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Xk, this.Rt.windowId = kk.$window_id
          }
          this.ge && (this.be || this.Rt.size + kk.$snapshot_bytes + Ck > 943718.4) ? this.be = !0 : (this.Rt.size += kk.$snapshot_bytes, this.Rt.data.push(kk.$snapshot_data), this.Rt.sizes.push(kk.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var kk, ek;
          const Ck = null === (kk = this.Rt) || void 0 === kk ? void 0 : kk.data[(null === (ek = this.Rt) || void 0 === ek ? void 0 : ek.data.length) - 1];
          return Ck ? Ck.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let kk = -1;
          for (let ek = this.Rt.data.length - 1; ek >= 0; ek--)
            if (4 === this.Rt.data[ek].type) {
              kk = ek;
              break
            } return 0 > kk ? this.tn() : (this.Rt.data = this.Rt.data.slice(kk), this.Rt.sizes = this.Rt.sizes.slice(kk), this.Rt.size = this.Rt.sizes.reduce(((kk, ek) => kk + ek), 0), this.Rt)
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
        qt(kk, ek) {
          this._instance.register_for_session({
            [oT]: kk
          }), Si.info(kk.replace("_", " "), ek), "session_id_changed" !== kk && this.Vt("$recording_started", Xk({
            reason: kk
          }, ek))
        }
        gi(kk) {
          var ek;
          return 3 === kk.type && -1 !== oi.indexOf(null === (ek = kk.data) || void 0 === ek ? void 0 : ek.source)
        }
        ri(kk) {
          const ek = this.gi(kk);
          ek || !0 === this.de || kk.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: kk.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Ck,
            sessionId: Xk
          } = this.Yt.checkAndGetSessionAndWindowId(!ek, kk.timestamp);
          let Sk = !1;
          if (ek && (this.le = kk.timestamp, this.de)) {
            const ek = "unknown" === this.de;
            this.de = !1, ek || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: kk.type
            }), Sk = !0)
          }
          const Tk = this.Xt !== Xk,
            wk = this.je !== Ck;
          if (this.je = Ck, this.Xt = Xk, Tk || wk) {
            const kk = Tk && !1 !== this.de;
            kk && (this.de = "unknown"), this.He(kk)
          } else if (ek && this.Rn(), Sk) {
            var ik;
            const kk = ["sampled", "active"].includes(this.status) || (null === (ik = this.re) || void 0 === ik ? void 0 : ik.hasPendingTriggers(this.sessionId));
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
            [XT]: this.yi,
            [ST]: this._e
          }
        }
        get yi() {
          var kk, ek, Ck;
          return !!this.se && (null === (kk = null === (ek = ii()) || void 0 === ek || null === (Ck = ek.isRecording) || void 0 === Ck ? void 0 : Ck.call(ek)) || void 0 === kk || kk)
        }
        Dn() {
          var kk;
          if (this.se) return;
          this._e = !0;
          const ek = {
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
            Ck = this._instance.config.session_recording;
          for (const [Yk, dk] of Object.entries(Ck || {}))
            if (Yk in ek)
              if ("maskInputOptions" === Yk) ek.maskInputOptions = Xk({
                password: !0
              }, dk);
              else if ("sampling" === Yk) {
            const kk = null != dk ? dk : {},
              Ck = {};
            dS(kk.mousemove) || (Ck.mousemove = kk.mousemove), dS(kk.mouseInteraction) || (Ck.mouseInteraction = kk.mouseInteraction), ek.sampling = Ck
          } else ek[Yk] = dk;
          var Sk, Tk, wk, ik;
          !0 === (null == Ck ? void 0 : Ck.captureJsonLd) && !0 !== ek.slimDOMOptions && "all" !== ek.slimDOMOptions && (ek.slimDOMOptions = Xk(Xk({}, ek.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (ek.recordCanvas = !0, ek.sampling = Xk(Xk({}, ek.sampling), {}, {
            canvas: this.dn.fps
          }), ek.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, ek.canvasResolutionScale = this.cn, ek.canvasMasking = {
            configured: () => {
              var kk;
              return VS(null === (kk = this._instance.config.session_recording) || void 0 === kk || null === (kk = kk.canvasCapture) || void 0 === kk ? void 0 : kk.maskRegionsFn)
            },
            regionsFn: kk => {
              var ek;
              const Ck = null === (ek = this._instance.config.session_recording) || void 0 === ek || null === (ek = ek.canvasCapture) || void 0 === ek ? void 0 : ek.maskRegionsFn;
              if (VS(Ck)) try {
                var Xk;
                return null !== (Xk = Ck(kk)) && void 0 !== Xk ? Xk : null
              } catch (kk) {
                return this.Ie || (this.Ie = !0, Si.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", kk)), null
              }
            }
          }), this.ln && (ek.maskAllInputs = null === (Sk = this.ln.maskAllInputs) || void 0 === Sk || Sk, ek.maskTextSelector = null !== (Tk = this.ln.maskTextSelector) && void 0 !== Tk ? Tk : void 0, ek.blockSelector = null !== (wk = this.ln.blockSelector) && void 0 !== wk ? wk : void 0, ek.maskAllElementAttributes = null !== (ik = this.ln.maskAllElementAttributes) && void 0 !== ik && ik), ek.maskAllElementAttributes && ek.maskAttributeFn && (ek.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Si.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Gk = ii();
          if (!Gk) return void Si.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (kk = this.Bn) && void 0 !== kk ? kk : new uw(Gk, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (kk, ek) => {
              const Ck = `Too many mutations on node '${kk}'. Rate limiting. This could be due to SVG animations or something similar`;
              Si.info(Ck, {
                node: ek
              }), this.log("[SessionRecording] " + Ck, "warn")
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
          const Vk = this.vn();
          if (this.se = Gk(Xk(Xk({
              emit: kk => {
                this.onRRwebEmit(kk)
              },
              plugins: Vk,
              errorHandler: (kk, ek) => "rrweb" === ek && (this.Me || (this.Me = !0, Si.error("rrweb internal error - recording will continue but may be incomplete", kk)), !0)
            }, ek), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Si.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Ck ? void 0 : Ck.captureJsonLd) && CS && (null == kS ? void 0 : kS.MutationObserver) && !this._n && (this._n = function(kk, ek, Ck) {
            const Xk = new WeakMap,
              Sk = Ck.getCaptureState || (() => !0);
            let Tk = bw;
            const wk = function(kk, ek) {
                const Ck = ek.attributeFilter;
                return ek.maskAllElementAttributes || ek.maskAttributeFn || (null == Ck ? void 0 : Ck.length) && !Ck.includes("id") ? jw : Ck => {
                  const Xk = kk.getElementById(Ck);
                  return !!Xk && "SCRIPT" !== Xk.nodeName && (!ek.isRecordedElement || ek.isRecordedElement(Xk)) && !ei(Xk, ek.blockClass, ek.blockSelector)
                }
              }(kk, Ck),
              ik = ek => {
                try {
                  const ik = Sk();
                  if (!Tk || !1 === ik || !ek.isConnected || ek.ownerDocument !== kk || function(kk, ek) {
                      return ei(kk, ek.blockClass, ek.blockSelector) || ei(kk, ek.maskTextClass, ek.maskTextSelector)
                    }(ek, Ck)) return;
                  const Gk = function(kk) {
                    let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw,
                      Ck = arguments.length > 2 ? arguments[2] : void 0;
                    if (!kk || kk.length > bw) return null;
                    try {
                      const Xk = JSON.parse(kk),
                        Sk = {
                          maskUrl: Ck,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Tk = GS(Xk) ? Xk.map((kk => Bw(kk, ek, Sk))) : Bw(Xk, ek, Sk);
                      if (Sk.exceeded || KS(Tk) || GS(Tk) && (!Tk.length || Tk.some(KS))) return null;
                      const wk = JSON.stringify(Tk);
                      return wk.length > 2e4 ? null : [Tk, wk]
                    } catch (kk) {
                      return null
                    }
                  }(ek.text, wk, Ck.maskUrl);
                  if (!Gk) return void Xk.delete(ek);
                  const [Vk, Yk] = Gk;
                  if (KS(ik)) return void Xk.set(ek, Yk);
                  if (Xk.get(ek) !== Yk) {
                    if (Yk.length > Tk) return void(Tk = 0);
                    Ck.emit(Vk) && (Xk.set(ek, Yk), Tk -= Yk.length)
                  }
                } catch (kk) {
                  return
                }
              };
            try {
              const Ck = new ek((kk => {
                try {
                  if (!Tk || !1 === Sk()) return;
                  const ek = kk => {
                    for (const ek of Ci(kk)) ik(ek)
                  };
                  for (const Ck of kk)
                    if ("childList" === Ck.type) Fw(Ck.target) && ik(Ck.target), Ck.addedNodes.forEach(ek);
                    else if ("characterData" === Ck.type) {
                    const kk = Ck.target.parentNode;
                    kk && Fw(kk) && ik(kk)
                  } else "attributes" === Ck.type && Fw(Ck.target) && ik(Ck.target)
                } catch (kk) {
                  return
                }
              }));
              return Ck.observe(kk, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Tk && !1 !== Sk() && Ci(kk.documentElement).forEach((kk => {
                    ek && Xk.delete(kk), ik(kk)
                  }))
                },
                stop: () => Ck.disconnect()
              }
            } catch (kk) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(CS, kS.MutationObserver, {
            maskUrl: kk => this.mn(kk),
            attributeFilter: ek.attributeFilter,
            blockClass: ek.blockClass,
            blockSelector: ek.blockSelector,
            isRecordedElement: kk => Gk.mirror.getId(kk) > 0,
            maskAllElementAttributes: ek.maskAllElementAttributes,
            maskAttributeFn: ek.maskAttributeFn,
            maskTextClass: ek.maskTextClass,
            maskTextSelector: ek.maskTextSelector,
            getCaptureState: () => {
              var kk;
              return !0 !== (null === (kk = this._instance.config.session_recording) || void 0 === kk ? void 0 : kk.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: kk => this.wn(kk)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = PS(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: ek,
            activePlugins: Vk.map((kk => null == kk ? void 0 : kk.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(kk, ek) {
          return this.Vt(kk, ek)
        }
      };
      oS.__PosthogExtensions__ = oS.__PosthogExtensions__ || {}, oS.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: kk => ({
          name: "rrweb/console@1",
          observer: FX,
          options: kk
        }),
        getRecordNetworkPlugin: kk => ({
          name: "rrweb/network@1",
          observer: ho,
          options: kk
        })
      }, oS.__PosthogExtensions__.rrweb = {
        record: LX,
        version: "v2",
        wasMaxDepthReached: () => CC,
        resetMaxDepthState() {
          CC = !1, eC = !1
        },
        getLastSnapshotCost: () => Ek,
        getMutationCost: () => Xk({}, Hk),
        getDeferredStylesheetStats: () => Xk({}, vk),
        getDiscardedDurationSamples: () => bk,
        getObserverInitFailures: () => gC.size ? Array.from(gC) : void 0,
        resetSnapshotCostState() {
          Lk = 0, zk = 0, hk = 0, qk = 0, bk = 0, Dk = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Ek = null, sk = null, Ik = [], tk = 0, Wk = 0, Hk = {
            slowestBatchMs: 0
          }, vk = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, oS.__PosthogExtensions__.initSessionRecording = (kk, ek) => new bi(kk, ek)
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);