export const id = 66;
export const ids = [66];
export const modules = {
  42318: () => {
    ! function() {
      function rr(Lr) {
        return (rr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
          return typeof rr
        } : function(rr) {
          return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
        })(Lr)
      }

      function Lr(Lr, tr, pr) {
        return (tr = function(Lr) {
          var tr = function(Lr) {
            if ("object" != rr(Lr) || !Lr) return Lr;
            var tr = Lr[Symbol.toPrimitive];
            if (void 0 !== tr) {
              var pr = tr.call(Lr, "string");
              if ("object" != rr(pr)) return pr;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Lr)
          }(Lr);
          return "symbol" == rr(tr) ? tr : tr + ""
        }(tr)) in Lr ? Object.defineProperty(Lr, tr, {
          value: pr,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Lr[tr] = pr, Lr
      }

      function tr(rr, Lr) {
        var tr = Object.keys(rr);
        if (Object.getOwnPropertySymbols) {
          var pr = Object.getOwnPropertySymbols(rr);
          Lr && (pr = pr.filter((function(Lr) {
            return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
          }))), tr.push.apply(tr, pr)
        }
        return tr
      }

      function pr(rr) {
        for (var pr = 1; arguments.length > pr; pr++) {
          var sr = null != arguments[pr] ? arguments[pr] : {};
          pr % 2 ? tr(Object(sr), !0).forEach((function(tr) {
            Lr(rr, tr, sr[tr])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(sr)) : tr(Object(sr)).forEach((function(Lr) {
            Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(sr, Lr))
          }))
        }
        return rr
      }

      function sr(rr, Lr, tr, pr, sr, Kr, Cr) {
        try {
          var br = rr[Kr](Cr),
            kr = br.value
        } catch (rr) {
          return void tr(rr)
        }
        br.done ? Lr(kr) : Promise.resolve(kr).then(pr, sr)
      }

      function Kr(rr) {
        return function() {
          var Lr = this,
            tr = arguments;
          return new Promise((function(pr, Kr) {
            var Cr = rr.apply(Lr, tr);

            function br(rr) {
              sr(Cr, pr, Kr, br, kr, "next", rr)
            }

            function kr(rr) {
              sr(Cr, pr, Kr, br, kr, "throw", rr)
            }
            br(void 0)
          }))
        }
      }
      const Cr = ["type"];
      var br = function(rr) {
          return rr[rr.DomContentLoaded = 0] = "DomContentLoaded", rr[rr.Load = 1] = "Load", rr[rr.FullSnapshot = 2] = "FullSnapshot", rr[rr.IncrementalSnapshot = 3] = "IncrementalSnapshot", rr[rr.Meta = 4] = "Meta", rr[rr.Custom = 5] = "Custom", rr[rr.Plugin = 6] = "Plugin", rr
        }({}),
        kr = function(rr) {
          return rr[rr.Mutation = 0] = "Mutation", rr[rr.MouseMove = 1] = "MouseMove", rr[rr.MouseInteraction = 2] = "MouseInteraction", rr[rr.Scroll = 3] = "Scroll", rr[rr.ViewportResize = 4] = "ViewportResize", rr[rr.Input = 5] = "Input", rr[rr.TouchMove = 6] = "TouchMove", rr[rr.MediaInteraction = 7] = "MediaInteraction", rr[rr.StyleSheetRule = 8] = "StyleSheetRule", rr[rr.CanvasMutation = 9] = "CanvasMutation", rr[rr.Font = 10] = "Font", rr[rr.Log = 11] = "Log", rr[rr.Drag = 12] = "Drag", rr[rr.StyleDeclaration = 13] = "StyleDeclaration", rr[rr.Selection = 14] = "Selection", rr[rr.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", rr[rr.CustomElement = 16] = "CustomElement", rr
        }({}),
        Sr = function(rr) {
          return rr[rr.MouseUp = 0] = "MouseUp", rr[rr.MouseDown = 1] = "MouseDown", rr[rr.Click = 2] = "Click", rr[rr.ContextMenu = 3] = "ContextMenu", rr[rr.DblClick = 4] = "DblClick", rr[rr.Focus = 5] = "Focus", rr[rr.Blur = 6] = "Blur", rr[rr.TouchStart = 7] = "TouchStart", rr[rr.TouchMove_Departed = 8] = "TouchMove_Departed", rr[rr.TouchEnd = 9] = "TouchEnd", rr[rr.TouchCancel = 10] = "TouchCancel", rr
        }({}),
        Rr = function(rr) {
          return rr[rr.Mouse = 0] = "Mouse", rr[rr.Pen = 1] = "Pen", rr[rr.Touch = 2] = "Touch", rr
        }({}),
        Nr = function(rr) {
          return rr[rr["2D"] = 0] = "2D", rr[rr.WebGL = 1] = "WebGL", rr[rr.WebGL2 = 2] = "WebGL2", rr
        }({}),
        yr = function(rr) {
          return rr[rr.Play = 0] = "Play", rr[rr.Pause = 1] = "Pause", rr[rr.Seeked = 2] = "Seeked", rr[rr.VolumeChange = 3] = "VolumeChange", rr[rr.RateChange = 4] = "RateChange", rr
        }({}),
        qr = function(rr) {
          return rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr
        }({});

      function Br(rr, Lr) {
        return -1 !== rr.indexOf(Lr)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var ar = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${ar.source}`, "i"), new RegExp(ar.source, "gi"), "0".repeat(32), "0".repeat(16);
      var er = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Zr = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        vr = {};

      function wr(rr) {
        if (vr[rr]) return vr[rr];
        const Lr = function(rr) {
            var Lr, tr;
            const pr = null === (Lr = globalThis) || void 0 === Lr || null === (Lr = Lr.Zone) || void 0 === Lr || null === (tr = Lr.__symbol__) || void 0 === tr ? void 0 : tr.call(Lr, rr);
            return pr && globalThis[pr] ? globalThis[pr] : void 0
          }(rr) || globalThis[rr],
          tr = Lr.prototype,
          pr = rr in er ? er[rr] : void 0,
          sr = Boolean(pr && pr.every((rr => {
            var Lr;
            return Boolean(null === (Lr = Object.getOwnPropertyDescriptor(tr, rr)) || void 0 === Lr || null === (Lr = Lr.get) || void 0 === Lr ? void 0 : Lr.toString().includes("[native code]"))
          }))),
          Kr = rr in Zr ? Zr[rr] : void 0,
          Cr = Boolean(Kr && Kr.every((rr => {
            var Lr;
            return "function" == typeof tr[rr] && (null === (Lr = tr[rr]) || void 0 === Lr ? void 0 : Lr.toString().includes("[native code]"))
          })));
        if (sr && Cr) return vr[rr] = Lr.prototype, Lr.prototype;
        const br = document.createElement("iframe");
        br.style.display = "none";
        let kr = !1;
        try {
          document.body.appendChild(br);
          const pr = br.contentWindow;
          if (!pr) return Lr.prototype;
          const sr = pr[rr].prototype;
          return sr ? (Br(Sr = navigator.userAgent, "AppleWebKit") && !Br(Sr, "Chrome") && (br.classList.add("rr-block", "ph-no-capture"), br.setAttribute("__rrwebUntaintedPrototype", rr), kr = !0), vr[rr] = sr) : tr
        } catch (rr) {
          return tr
        } finally {
          !kr && br.parentNode && document.body.removeChild(br)
        }
        var Sr
      }
      var xr = Object.create(null);

      function jr(rr, Lr, tr) {
        var pr;
        const sr = xr[rr],
          Kr = sr[tr];
        if (Kr) return Kr.call(Lr);
        const Cr = wr(rr),
          br = null === (pr = Object.getOwnPropertyDescriptor(Cr, tr)) || void 0 === pr ? void 0 : pr.get;
        return br ? (sr[tr] = br, br.call(Lr)) : Lr[tr]
      }
      xr.Node = Object.create(null), xr.ShadowRoot = Object.create(null), xr.MutationObserver = Object.create(null), xr.Element = Object.create(null);
      var gr, cr = {};

      function lr(rr, Lr, tr) {
        const pr = `${rr}.${String(tr)}`;
        if (cr[pr]) return cr[pr].bind(Lr);
        const sr = wr(rr)[tr];
        return "function" != typeof sr ? Lr[tr] : (cr[pr] = sr, sr.bind(Lr))
      }

      function fr() {
        return wr("MutationObserver").constructor
      }

      function ur(rr, Lr, tr) {
        try {
          if (!(Lr in rr)) return () => {};
          const pr = rr[Lr],
            sr = {
              next: pr
            },
            Kr = tr((function() {
              for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
              return sr.next.apply(this, Lr)
            }));
          return "function" == typeof Kr && (Kr.prototype = Kr.prototype || {}, Object.defineProperties(Kr, {
            __rrweb_original__: {
              enumerable: !1,
              value: pr
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: sr
            }
          })), rr[Lr] = Kr, () => {
            if (rr[Lr] === Kr) return void(rr[Lr] = sr.next);
            const tr = rr => {
              var Lr;
              return "function" == typeof rr ? null !== (Lr = rr.__rrweb_layer__) && void 0 !== Lr ? Lr : rr.__posthog_layer__ : void 0
            };
            let pr = rr[Lr],
              Cr = tr(pr);
            for (; Cr;) {
              if (Cr.next === Kr) return void(Cr.next = sr.next);
              pr = Cr.next, Cr = tr(pr)
            }
          }
        } catch (rr) {
          return () => {}
        }
      }
      var Hr = {
        childNodes: rr => jr("Node", rr, "childNodes"),
        parentNode: rr => jr("Node", rr, "parentNode"),
        parentElement: rr => jr("Node", rr, "parentElement"),
        textContent: rr => jr("Node", rr, "textContent"),
        isConnected(rr) {
          if (void 0 === gr) {
            var Lr;
            const rr = null === (Lr = Object.getOwnPropertyDescriptor(wr("Node"), "isConnected")) || void 0 === Lr ? void 0 : Lr.get;
            gr = (null == rr ? void 0 : rr.toString().includes("[native code]")) ? rr : null
          }
          return null == gr ? void 0 : gr.call(rr)
        },
        contains: (rr, Lr) => lr("Node", rr, "contains")(Lr),
        getRootNode: rr => lr("Node", rr, "getRootNode")(),
        host: rr => rr && "host" in rr ? jr("ShadowRoot", rr, "host") : null,
        styleSheets: rr => rr.styleSheets,
        shadowRoot: rr => rr && "shadowRoot" in rr ? jr("Element", rr, "shadowRoot") : null,
        querySelector: (rr, Lr) => lr("Element", rr, "querySelector")(Lr),
        querySelectorAll: (rr, Lr) => lr("Element", rr, "querySelectorAll")(Lr),
        mutationObserver: fr,
        patch: ur
      };

      function Er() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (rr) {}
        return Date.now()
      }
      var Yr = 0,
        Fr = 0;

      function ir() {
        Yr += 1
      }

      function nr() {
        return Yr
      }

      function Dr(rr, Lr) {
        return (Lr !== Yr || rr > 6e4) && (Fr += 1, !0)
      }
      var Tr = 0,
        Jr = 0,
        Wr = 0,
        Pr = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        or = null,
        Or = null,
        Ar = [],
        dr = 0,
        Ir = 0,
        Xr = {
          slowestBatchMs: 0
        },
        Mr = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function hr(rr) {
        var Lr;
        (Tr += 1) > 1 || (Pr = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Ar = [], dr = 0, Or = (Lr = rr) && Lr > 0 ? Lr : null, Jr = Er(), Wr = Yr)
      }

      function mr() {
        return 0 === Tr ? or || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Tr -= 1) > 0 ? Pr : (Pr.durationMs = Er() - Jr, Pr.deferredStylesheetCount = dr, Mr.deferredCount += dr, Or = null, Dr(Pr.durationMs, Wr) ? Pr : or = Pr)
      }

      function Gr(rr, Lr, tr) {
        let pr = rr.length;
        if (tr >= 32) return pr;
        for (let sr = 0; rr.length > sr; sr++) {
          const Kr = rr[sr];
          try {
            const rr = Kr.cssRules;
            if (rr && rr.length) pr += Gr(rr, Lr, tr + 1);
            else if (Lr && Kr.styleSheet) {
              const rr = Kr.styleSheet;
              if (!Lr.has(rr)) {
                Lr.add(rr);
                const sr = rr.rules || rr.cssRules;
                sr && (pr += Gr(sr, Lr, tr + 1))
              }
            }
          } catch (rr) {}
        }
        return pr
      }

      function Qr(rr) {
        if (0 === Tr) return;
        const Lr = Gr(rr, null, 0);
        Pr.cssRuleCount += Lr, Ir > 0 && (Pr.nonDeferrableCssRuleCount += Lr)
      }

      function Vr(rr) {
        Ir += 1;
        try {
          return rr()
        } finally {
          Ir -= 1
        }
      }

      function zr(rr) {
        Tr > 0 && (Pr.stylesheetMs += rr)
      }

      function Ur(rr) {
        if (0 === Tr || null === Or) return !1;
        const Lr = Pr.cssRuleCount - Pr.nonDeferrableCssRuleCount;
        return Lr >= Or || Lr + function(rr) {
          try {
            const Lr = rr && (rr.rules || rr.cssRules);
            if (!Lr) return 0;
            const tr = new WeakSet;
            return tr.add(rr), Gr(Lr, tr, 0)
          } catch (rr) {
            return 0
          }
        }(rr) > Or
      }

      function rL() {
        const rr = Ar;
        return Ar = [], rr
      }

      function LL() {
        Mr.failedCount += 1
      }

      function tL(rr) {
        rr > 0 && (Mr.abandonedCount += rr)
      }

      function pL(rr) {
        return pL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
          return typeof rr
        } : function(rr) {
          return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
        }, pL(rr)
      }

      function sL(rr, Lr, tr) {
        return (Lr = function(rr) {
          var Lr = function(rr) {
            if ("object" != pL(rr) || !rr) return rr;
            var Lr = rr[Symbol.toPrimitive];
            if (void 0 !== Lr) {
              var tr = Lr.call(rr, "string");
              if ("object" != pL(tr)) return tr;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(rr)
          }(rr);
          return "symbol" == pL(Lr) ? Lr : Lr + ""
        }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
          value: tr,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : rr[Lr] = tr, rr
      }

      function KL(rr) {
        return rr.nodeType === rr.ELEMENT_NODE
      }

      function CL(rr) {
        const Lr = rr && "host" in rr && "mode" in rr && Hr.host(rr) || null;
        return Boolean(Lr && "shadowRoot" in Lr && Hr.shadowRoot(Lr) === rr)
      }

      function bL(rr) {
        return "[object ShadowRoot]" === {}.toString.call(rr)
      }

      function kL(rr) {
        return rr.includes(" background-clip: text;") && !rr.includes(" -webkit-background-clip: text;") && (rr = rr.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), rr
      }

      function SL(rr) {
        const {
          cssText: Lr
        } = rr;
        if (3 > Lr.split('"').length) return Lr;
        const tr = ["@import", `url(${JSON.stringify(rr.href)})`];
        return "" === rr.layerName ? tr.push("layer") : rr.layerName && tr.push(`layer(${rr.layerName})`), rr.supportsText && tr.push(`supports(${rr.supportsText})`), rr.media.length && tr.push(rr.media.mediaText), tr.join(" ") + ";"
      }
      var RL = 0;

      function NL(rr) {
        const Lr = 0 === RL,
          tr = Lr ? Er() : 0;
        RL += 1;
        try {
          const Lr = rr.rules || rr.cssRules;
          if (!Lr) return null;
          Qr(Lr);
          let tr = rr.href;
          return !tr && rr.ownerNode && (tr = rr.ownerNode.baseURI), kL(Array.from(Lr, (rr => yL(rr, tr))).join(""))
        } catch (rr) {
          return null
        } finally {
          RL -= 1, Lr && zr(Er() - tr)
        }
      }

      function yL(rr, Lr) {
        if (BL(rr)) {
          let Lr;
          try {
            Lr = NL(rr.styleSheet) || SL(rr)
          } catch (tr) {
            Lr = rr.cssText
          }
          try {
            var tr;
            if (Lr && (null === (tr = rr.styleSheet) || void 0 === tr ? void 0 : tr.href)) return YL(Lr, rr.styleSheet.href)
          } catch (rr) {}
          return Lr
        } {
          let tr = rr.cssText;
          return aL(rr) && rr.selectorText.includes(":") && (tr = qL(tr)), Lr ? YL(tr, Lr) : tr
        }
      }

      function qL(rr) {
        return rr.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function BL(rr) {
        return "styleSheet" in rr
      }

      function aL(rr) {
        return "selectorText" in rr
      }
      var eL = /^-?[A-Za-z_][\w-]*$/,
        ZL = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var vL = class {
        constructor() {
          sL(this, "idNodeMap", new Map), sL(this, "nodeMetaMap", new WeakMap)
        }
        getId(rr) {
          var Lr, tr;
          return rr && null !== (Lr = null === (tr = this.getMeta(rr)) || void 0 === tr ? void 0 : tr.id) && void 0 !== Lr ? Lr : -1
        }
        cKr(rr) {
          return this.idNodeMap.get(rr) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(rr) {
          return this.nodeMetaMap.get(rr) || null
        }
        removeNodeFromMap(rr) {
          const Lr = this.getId(rr);
          if (this.idNodeMap.delete(Lr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr))), KL(rr)) {
            const Lr = Hr.shadowRoot(rr);
            Lr && this.removeNodeFromMap(Lr), "IFRAME" === rr.nodeName && rr.contentDocument && this.removeNodeFromMap(rr.contentDocument)
          }
        }
        has(rr) {
          return this.idNodeMap.has(rr)
        }
        hasNode(rr) {
          return this.nodeMetaMap.has(rr)
        }
        add(rr, Lr) {
          this.idNodeMap.set(Lr.id, rr), this.nodeMetaMap.set(rr, Lr)
        }
        replace(rr, Lr) {
          const tr = this.cKr(rr);
          if (tr) {
            const rr = this.nodeMetaMap.get(tr);
            rr && this.nodeMetaMap.set(Lr, rr)
          }
          this.idNodeMap.set(rr, Lr)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function wL(rr) {
        let {
          element: Lr,
          maskInputOptions: tr,
          tagName: pr,
          type: sr,
          value: Kr,
          maskInputFn: Cr
        } = rr, br = Kr || "";
        const kr = sr && xL(sr);
        return (tr[pr.toLowerCase()] || kr && tr[kr]) && (br = Cr ? Cr(br, Lr) : "*".repeat(br.length)), br
      }

      function xL(rr) {
        return rr.toLowerCase()
      }
      var jL = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function gL(rr) {
        let {
          element: Lr,
          name: tr,
          value: pr,
          maskAllElementAttributes: sr,
          maskAttributeFn: Kr,
          isGenerated: Cr = !1
        } = rr;
        return pr ? sr ? Cr && jL.has(xL(tr)) ? pr : "*".repeat(pr.length) : Kr ? Kr(tr, pr, Lr) : pr : pr
      }
      var cL = "__rrweb_original__";

      function lL(rr) {
        try {
          const Lr = rr.type;
          return rr.hasAttribute("data-rr-is-password") ? "password" : Lr ? xL(Lr) : null
        } catch (rr) {
          return null
        }
      }
      var fL = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        uL = /^(?:[a-z+]+:)?\/\//i,
        HL = /^www\..*/i,
        EL = /^(data:)([^,]*),(.*)/i;

      function YL(rr, Lr) {
        return (rr || "").replace(fL, ((rr, tr, pr, sr, Kr, Cr) => {
          const br = pr || Kr || Cr,
            kr = tr || sr || "";
          if (!br) return rr;
          if (uL.test(br) || HL.test(br)) return `url(${kr}${br}${kr})`;
          if (EL.test(br)) return `url(${kr}${br}${kr})`;
          if ("/" === br[0]) return `url(${kr}${function(rr){let Lr="";return Lr=rr.indexOf("//")>-1?rr.split("/").slice(0,3).join("/"):rr.split("/")[0],Lr=Lr.split("?")[0],Lr}(Lr)+br}${kr})`;
          const Sr = Lr.split("/"),
            Rr = br.split("/");
          Sr.pop();
          for (const Lr of Rr) "." !== Lr && (".." === Lr ? Sr.pop() : Sr.push(Lr));
          return `url(${kr}${Sr.join("/")}${kr})`
        }))
      }
      var FL, iL, nL = new Map,
        DL = 1,
        TL = new RegExp("[^a-z0-9-_:]");

      function JL() {
        return DL++
      }
      var WL = !1,
        PL = /^[^ \t\n\r\u000c]+/,
        oL = /^[, \t\n\r\u000c]+/,
        OL = new WeakMap;

      function AL(rr, Lr) {
        return Lr && "" !== Lr.trim() ? dL(rr, Lr) : Lr
      }

      function dL(rr, Lr) {
        let tr = OL.get(rr);
        if (tr || (tr = rr.createElement("a"), OL.set(rr, tr)), Lr) {
          if (Lr.startsWith("blob:") || Lr.startsWith("data:")) return Lr
        } else Lr = "";
        return tr.setAttribute("href", Lr), tr.href
      }

      function IL(rr, Lr) {
        return (null == Lr ? void 0 : Lr.maxBase64ImageLength) ? function(rr, Lr) {
          return Lr && rr.length > Lr ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : rr
        }(rr, Lr.maxBase64ImageLength) : rr
      }

      function XL(rr, Lr, tr, pr, sr, Kr) {
        if (!pr) return pr;
        if ("src" === tr || "href" === tr && ("use" !== Lr || "#" !== pr[0])) {
          if ("link" === Lr && sr) {
            var Cr;
            const rr = null === (Cr = sr.sheet) || void 0 === Cr ? void 0 : Cr.href;
            if (rr) return rr
          }
          const tr = AL(rr, pr);
          if (tr.startsWith("data:")) {
            if ("img" === Lr && sr) {
              let rr = tr;
              return ((null == Kr ? void 0 : Kr.type) || void 0 !== (null == Kr ? void 0 : Kr.quality)) && (rr = function(rr, Lr, tr, pr) {
                if (1e5 > Lr.length) return Lr;
                if (!rr.complete || 0 === rr.naturalWidth) return Lr;
                if (rr.naturalWidth > 4096 || rr.naturalHeight > 4096) return Lr;
                const sr = nL.get(Lr);
                if (sr && sr.type === tr && sr.quality === pr) return sr.result;
                try {
                  const sr = document.createElement("canvas");
                  sr.width = rr.naturalWidth, sr.height = rr.naturalHeight;
                  const Kr = sr.getContext("2d");
                  if (!Kr) return Lr;
                  Kr.drawImage(rr, 0, 0);
                  const Cr = sr.toDataURL(tr || "image/webp", null != pr ? pr : .4),
                    br = Lr.length > Cr.length ? Cr : Lr;
                  if (nL.size >= 10) {
                    const rr = nL.keys().next().value;
                    void 0 !== rr && nL.delete(rr)
                  }
                  return nL.set(Lr, {
                    type: tr,
                    quality: pr,
                    result: br
                  }), br
                } catch (rr) {
                  return Lr
                }
              }(sr, tr, Kr.type, Kr.quality)), IL(rr, Kr)
            }
            if ("image" === Lr) return IL(tr, Kr)
          }
          return tr
        }
        if ("xlink:href" === tr && "#" !== pr[0]) {
          const tr = AL(rr, pr);
          return "image" === Lr && tr.startsWith("data:") ? IL(tr, Kr) : tr
        }
        return "background" !== tr || "table" !== Lr && "td" !== Lr && "th" !== Lr ? "srcset" === tr ? function(rr, Lr) {
          if ("" === Lr.trim()) return Lr;
          let tr = 0;

          function pr(rr) {
            let pr;
            const sr = rr.exec(Lr.substring(tr));
            return sr ? (pr = sr[0], tr += pr.length, pr) : ""
          }
          const sr = [];
          for (; pr(oL), Lr.length > tr;) {
            let Kr = pr(PL);
            if ("," === Kr.slice(-1)) Kr = AL(rr, Kr.substring(0, Kr.length - 1)), sr.push(Kr);
            else {
              let pr = "";
              Kr = AL(rr, Kr);
              let Cr = !1;
              for (;;) {
                const rr = Lr.charAt(tr);
                if ("" === rr) {
                  sr.push((Kr + pr).trim());
                  break
                }
                if (Cr) ")" === rr && (Cr = !1);
                else {
                  if ("," === rr) {
                    tr += 1, sr.push((Kr + pr).trim());
                    break
                  }
                  "(" === rr && (Cr = !0)
                }
                pr += rr, tr += 1
              }
            }
          }
          return sr.join(", ")
        }(rr, pr) : "style" === tr ? YL(pr, dL(rr)) : "object" === Lr && "data" === tr ? AL(rr, pr) : pr : AL(rr, pr)
      }

      function ML(rr, Lr, tr) {
        return ("video" === rr || "audio" === rr) && "autoplay" === xL(Lr)
      }

      function hL(rr) {
        return "string" == typeof rr && xL(rr).split(/\s+/).includes("stylesheet")
      }

      function mL(rr, Lr, tr) {
        if (!rr) return !1;
        if (rr.nodeType !== rr.ELEMENT_NODE) return !!tr && mL(Hr.parentNode(rr), Lr, tr);
        for (let pr = rr.classList.length; pr--;)
          if (Lr.test(rr.classList[pr])) return !0;
        return !!tr && mL(Hr.parentNode(rr), Lr, tr)
      }

      function GL(rr, Lr, tr, pr) {
        let sr;
        if (KL(rr)) {
          if (sr = rr, !Hr.childNodes(sr).length) return !1
        } else {
          if (null === Hr.parentElement(rr)) return !1;
          sr = Hr.parentElement(rr)
        }
        try {
          if ("string" == typeof Lr) {
            if (pr) {
              if (sr.closest(`.${Lr}`)) return !0
            } else if (sr.classList.contains(Lr)) return !0
          } else if (mL(sr, Lr, pr)) return !0;
          if (tr)
            if (pr) {
              if (sr.closest(tr)) return !0
            } else if (sr.matches(tr)) return !0
        } catch (rr) {}
        return !1
      }

      function QL(rr, Lr, tr) {
        const pr = rr.removeEventListener;
        "function" == typeof pr && pr.call(rr, Lr, tr)
      }
      var VL = new Map;

      function zL(rr, Lr) {
        return Array.from(rr.styleSheets).find((rr => rr.href === Lr))
      }

      function UL(rr) {
        return null == rr ? "" : rr.toLowerCase()
      }
      var rt = !1,
        Lt = !1;

      function tt(rr, Lr) {
        const {
          doc: tr,
          mirror: pr,
          blockClass: sr,
          blockSelector: Kr,
          maskTextClass: Cr,
          maskTextSelector: br,
          skipChild: kr = !1,
          inlineStylesheet: Sr = !0,
          maskInputOptions: Rr = {},
          maskTextFn: Nr,
          maskInputFn: yr,
          maskAllElementAttributes: Br = !1,
          maskAttributeFn: ar,
          slimDOMOptions: er,
          dataURLOptions: Zr = {},
          inlineImages: vr = !1,
          recordCanvas: wr = !1,
          canvasMaskingConfigured: xr,
          onSerialize: jr,
          onIframeLoad: gr,
          iframeLoadTimeout: cr = 5e3,
          onIframeListenerRegistered: lr,
          onStylesheetLoad: fr,
          stylesheetLoadTimeout: ur = 5e3,
          keepIframeSrcFn: Er = () => !1,
          newlyAddedElement: Yr = !1,
          depth: Fr = 0,
          maxDepth: ir = 50
        } = Lr;
        let {
          needsMask: nr
        } = Lr, {
          preserveWhiteSpace: Dr = !0
        } = Lr;
        if (Fr >= ir) return Lt = !0, rt || (rt = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${ir}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        nr || (nr = GL(rr, Cr, br, void 0 === nr)), Tr > 0 && (Pr.nodeCount += 1);
        const Jr = function(rr, Lr) {
          const {
            doc: tr,
            mirror: pr,
            blockClass: sr,
            blockSelector: Kr,
            needsMask: Cr,
            inlineStylesheet: br,
            maskInputOptions: kr = {},
            maskTextFn: Sr,
            maskInputFn: Rr,
            maskAllElementAttributes: Nr = !1,
            maskAttributeFn: yr,
            dataURLOptions: Br = {},
            inlineImages: ar,
            recordCanvas: er,
            canvasMaskingConfigured: Zr,
            keepIframeSrcFn: vr,
            newlyAddedElement: wr = !1
          } = Lr, xr = function(rr, Lr) {
            if (!Lr.hasNode(rr)) return;
            const tr = Lr.getId(rr);
            return 1 === tr ? void 0 : tr
          }(tr, pr);
          switch (rr.nodeType) {
            case rr.DOCUMENT_NODE:
              return "CSS1Compat" !== rr.compatMode ? {
                type: qr.Document,
                childNodes: [],
                compatMode: rr.compatMode
              } : {
                type: qr.Document,
                childNodes: []
              };
            case rr.DOCUMENT_TYPE_NODE:
              return {
                type: qr.DocumentType, name: rr.name, publicId: rr.publicId, systemId: rr.systemId, rootId: xr
              };
            case rr.ELEMENT_NODE:
              return function(rr, Lr) {
                const {
                  doc: tr,
                  blockClass: pr,
                  blockSelector: sr,
                  inlineStylesheet: Kr,
                  maskInputOptions: Cr = {},
                  maskInputFn: br,
                  maskAllElementAttributes: kr = !1,
                  maskAttributeFn: Sr,
                  dataURLOptions: Rr = {},
                  inlineImages: Nr,
                  recordCanvas: yr,
                  canvasMaskingConfigured: Br,
                  keepIframeSrcFn: ar,
                  newlyAddedElement: er = !1,
                  rootId: Zr
                } = Lr, vr = function(rr, Lr, tr) {
                  try {
                    if ("string" == typeof Lr) {
                      if (rr.classList.contains(Lr)) return !0
                    } else
                      for (let tr = rr.classList.length; tr--;)
                        if (Lr.test(rr.classList[tr])) return !0;
                    if (tr) return rr.matches(tr)
                  } catch (rr) {}
                  return !1
                }(rr, pr, sr), wr = function(rr) {
                  if (rr instanceof HTMLFormElement) return "form";
                  const Lr = xL(rr.tagName);
                  return TL.test(Lr) ? "div" : Lr
                }(rr), xr = new Set;
                let jr = {};
                const gr = rr.attributes.length;
                for (let qr = 0; gr > qr; qr++) {
                  const Lr = rr.attributes[qr];
                  ML(wr, Lr.name) || (jr[Lr.name] = XL(tr, wr, xL(Lr.name), Lr.value, rr, Rr))
                }
                if ("link" === wr && Kr && !vr && hL(jr.rel)) {
                  let Lr = rr.sheet;
                  if (!Lr) {
                    const pr = function(rr) {
                      return rr.href
                    }(rr);
                    pr && (Lr = zL(tr, pr), !Lr && pr.includes(".css")) && (Lr = zL(tr, window.location.origin + "/" + pr.replace(window.location.href, "")))
                  }
                  let pr = null;
                  Lr && (Ur(Lr) ? Tr > 0 && (Ar.push(rr), dr += 1) : pr = NL(Lr)), pr && (delete jr.rel, delete jr.href, jr._cssText = pr)
                }
                var cr;
                if ("style" === wr && rr.sheet && !(rr.innerText || Hr.textContent(rr) || "").trim().length) {
                  const Lr = Vr((() => NL(rr.sheet)));
                  Lr && (jr._cssText = Lr)
                }
                if ("input" === wr || "textarea" === wr || "select" === wr) {
                  const Lr = rr.value,
                    tr = rr.checked;
                  "radio" !== jr.type && "checkbox" !== jr.type && "submit" !== jr.type && "button" !== jr.type && Lr ? jr.value = wL({
                    element: rr,
                    type: lL(rr),
                    tagName: wr,
                    value: Lr,
                    maskInputOptions: Cr,
                    maskInputFn: br
                  }) : tr && (jr.checked = tr)
                }
                if ("option" === wr && (rr.selected && !Cr.select ? jr.selected = !0 : delete jr.selected), "dialog" === wr && rr.open) {
                  try {
                    jr.rr_open_mode = rr.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (rr) {
                    jr.rr_open_mode = "modal", jr.ph_rr_could_not_detect_modal = !0
                  }
                  xr.add("rr_open_mode")
                }
                if ("canvas" === wr && yr && !(null == Br ? void 0 : Br())) try {
                  if ("2d" === rr.__context)(function(rr) {
                    const Lr = rr.getContext("2d");
                    if (!Lr) return !0;
                    for (let tr = 0; rr.width > tr; tr += 50)
                      for (let pr = 0; rr.height > pr; pr += 50) {
                        const sr = Lr.getImageData,
                          Kr = cL in sr ? sr[cL] : sr;
                        let Cr;
                        try {
                          Cr = Kr.call(Lr, tr, pr, Math.min(50, rr.width - tr), Math.min(50, rr.height - pr))
                        } catch (rr) {
                          return !1
                        }
                        if (new Uint32Array(Cr.data.buffer).some((rr => 0 !== rr))) return !1
                      }
                    return !0
                  })(rr) || (jr.rr_dataURL = rr.toDataURL(Rr.type, Rr.quality));
                  else if (!("__context" in rr)) {
                    const Lr = rr.toDataURL(Rr.type, Rr.quality),
                      pr = tr.createElement("canvas");
                    pr.width = rr.width, pr.height = rr.height, Lr !== pr.toDataURL(Rr.type, Rr.quality) && (jr.rr_dataURL = Lr)
                  }
                } catch (rr) {
                  "SecurityError" === (null == (cr = rr) ? void 0 : cr.name) ? WL || (WL = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", cr)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", cr)
                }
                let lr, fr = !1;
                if ("img" === wr && Nr) {
                  FL || (FL = tr.createElement("canvas"), iL = FL.getContext("2d"));
                  const Lr = rr,
                    pr = Lr.currentSrc || Lr.getAttribute("src") || "<unknown-src>",
                    sr = Lr.crossOrigin,
                    Kr = (Lr, tr) => fr ? gL({
                      element: rr,
                      name: Lr,
                      value: tr,
                      maskAllElementAttributes: kr,
                      maskAttributeFn: Sr
                    }) : tr,
                    Cr = () => {
                      QL(Lr, "load", Cr);
                      try {
                        FL.width = Lr.naturalWidth, FL.height = Lr.naturalHeight, iL.drawImage(Lr, 0, 0);
                        const rr = FL.toDataURL(Rr.type, Rr.quality);
                        jr.rr_dataURL = Kr("rr_dataURL", rr)
                      } catch (rr) {
                        if ("anonymous" !== Lr.crossOrigin) return Lr.crossOrigin = "anonymous", void(Lr.complete && 0 !== Lr.naturalWidth ? Cr() : Lr.addEventListener("load", Cr));
                        console.warn(`Cannot inline img src=${pr}! Error: ${rr}`)
                      }
                      "anonymous" === Lr.crossOrigin && (sr ? jr.crossOrigin = Kr("crossOrigin", sr) : Lr.removeAttribute("crossorigin"))
                    };
                  Lr.complete && 0 !== Lr.naturalWidth ? Cr() : Lr.addEventListener("load", Cr)
                }
                if ("audio" === wr || "video" === wr) {
                  const Lr = jr;
                  Lr.rr_mediaState = rr.paused ? "paused" : "played", xr.add("rr_mediaState"), Lr.rr_mediaCurrentTime = rr.currentTime, Lr.rr_mediaPlaybackRate = rr.playbackRate, Lr.rr_mediaMuted = rr.muted, Lr.rr_mediaLoop = rr.loop, Lr.rr_mediaVolume = rr.volume
                }
                if (er || (rr.scrollLeft && (jr.rr_scrollLeft = rr.scrollLeft), rr.scrollTop && (jr.rr_scrollTop = rr.scrollTop)), vr) {
                  var ur, Er, Yr;
                  const {
                    width: Lr,
                    height: pr,
                    left: sr,
                    top: Kr
                  } = rr.getBoundingClientRect(), Cr = null === (ur = tr.defaultView) || void 0 === ur ? void 0 : ur.getComputedStyle(rr);
                  jr = {
                    class: jr.class,
                    rr_width: `${Lr}px`,
                    rr_height: `${pr}px`,
                    rr_left: `${Math.floor(sr+((null===(Er=tr.defaultView)||void 0===Er?void 0:Er.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Kr+((null===(Yr=tr.defaultView)||void 0===Yr?void 0:Yr.scrollY)||0))}px`
                  }, xr.add("rr_width"), xr.add("rr_height"), xr.add("rr_left"), xr.add("rr_top"), Cr && (jr.rr_position = Cr.position || "static", xr.add("rr_position"), Cr.transform && "none" !== Cr.transform && (jr.rr_transform = Cr.transform, xr.add("rr_transform")), Cr.display && Cr.display.startsWith("inline") && (jr.rr_display = Cr.display, xr.add("rr_display")))
                }
                if ("iframe" !== wr || ar(jr.src) || (rr.contentDocument || (jr.rr_src = jr.src), delete jr.src), kr || Sr)
                  for (const [qr, Hr] of Object.entries(jr)) "string" != typeof Hr && null !== Hr || (jr[qr] = gL({
                    element: rr,
                    name: qr,
                    value: Hr,
                    maskAllElementAttributes: kr,
                    maskAttributeFn: Sr,
                    isGenerated: xr.has(qr)
                  }));
                fr = !0;
                try {
                  customElements.get(wr) && (lr = !0)
                } catch (rr) {}
                return {
                  type: qr.Element,
                  tagName: wr,
                  attributes: jr,
                  childNodes: [],
                  isSVG: (Fr = rr, Boolean("svg" === Fr.tagName || Fr.ownerSVGElement) || void 0),
                  needBlock: vr,
                  rootId: Zr,
                  isCustom: lr
                };
                var Fr
              }(rr, {
                doc: tr,
                blockClass: sr,
                blockSelector: Kr,
                inlineStylesheet: br,
                maskInputOptions: kr,
                maskInputFn: Rr,
                maskAllElementAttributes: Nr,
                maskAttributeFn: yr,
                dataURLOptions: Br,
                inlineImages: ar,
                recordCanvas: er,
                canvasMaskingConfigured: Zr,
                keepIframeSrcFn: vr,
                newlyAddedElement: wr,
                rootId: xr
              });
            case rr.TEXT_NODE:
              return function(rr, Lr) {
                const {
                  needsMask: tr,
                  maskTextFn: pr,
                  rootId: sr
                } = Lr, Kr = Hr.parentNode(rr), Cr = Kr && Kr.tagName;
                let br = Hr.textContent(rr);
                const kr = "STYLE" === Cr || void 0,
                  Sr = "SCRIPT" === Cr || void 0;
                if (kr && br) {
                  try {
                    var Rr;
                    if (rr.nextSibling || rr.previousSibling);
                    else if (Ur(Kr.sheet));
                    else if (null === (Rr = Kr.sheet) || void 0 === Rr ? void 0 : Rr.cssRules) {
                      const rr = NL(Kr.sheet);
                      rr && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(rr) && (br = rr)
                    }
                  } catch (Lr) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Lr}`, rr)
                  }
                  br = YL(br, dL(Lr.doc))
                }
                return Sr && (br = "SCRIPT_PLACEHOLDER"), !kr && !Sr && br && tr && (br = pr ? pr(br, Hr.parentElement(rr)) : br.replace(/[\S]/g, "*")), {
                  type: qr.Text,
                  textContent: br || "",
                  isStyle: kr,
                  rootId: sr
                }
              }(rr, {
                doc: tr,
                needsMask: Cr,
                maskTextFn: Sr,
                rootId: xr
              });
            case rr.CDATA_SECTION_NODE:
              return {
                type: qr.CDATA, textContent: "", rootId: xr
              };
            case rr.COMMENT_NODE:
              return {
                type: qr.Comment, textContent: Hr.textContent(rr) || "", rootId: xr
              };
            default:
              return !1
          }
        }(rr, {
          doc: tr,
          mirror: pr,
          blockClass: sr,
          blockSelector: Kr,
          needsMask: nr,
          inlineStylesheet: Sr,
          maskInputOptions: Rr,
          maskTextFn: Nr,
          maskInputFn: yr,
          maskAllElementAttributes: Br,
          maskAttributeFn: ar,
          dataURLOptions: Zr,
          inlineImages: vr,
          recordCanvas: wr,
          canvasMaskingConfigured: xr,
          keepIframeSrcFn: Er,
          newlyAddedElement: Yr
        });
        if (!Jr) return console.warn(rr, "not serialized"), null;
        let Wr;
        Wr = pr.hasNode(rr) ? pr.getId(rr) : function(rr, Lr) {
          if (Lr.comment && rr.type === qr.Comment) return !0;
          if (rr.type === qr.Element) {
            if (Lr.script && ("script" === rr.tagName || "link" === rr.tagName && ("preload" === rr.attributes.rel && "script" === rr.attributes.as || "modulepreload" === rr.attributes.rel) || "link" === rr.tagName && "prefetch" === rr.attributes.rel && "string" == typeof rr.attributes.href && "js" === function(rr) {
                var Lr;
                let tr;
                try {
                  tr = new URL(rr, window.location.href)
                } catch (rr) {
                  return null
                }
                const pr = tr.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Lr = null == pr ? void 0 : pr[1]) && void 0 !== Lr ? Lr : null
              }(rr.attributes.href))) return !0;
            if (Lr.headFavicon && ("link" === rr.tagName && "shortcut icon" === rr.attributes.rel || "meta" === rr.tagName && (UL(rr.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === UL(rr.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(UL(rr.attributes.rel))))) return !0;
            if ("meta" === rr.tagName) {
              if (Lr.headMetaDescKeywords && UL(rr.attributes.name).match(/^description|keywords$/)) return !0;
              if (Lr.headMetaSocial && (UL(rr.attributes.property).match(/^(og|twitter|fb):/) || UL(rr.attributes.name).match(/^(og|twitter):/) || "pinterest" === UL(rr.attributes.name))) return !0;
              if (Lr.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(UL(rr.attributes.name))) return !0;
              if (Lr.headMetaHttpEquiv && void 0 !== rr.attributes["http-equiv"]) return !0;
              if (Lr.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(UL(rr.attributes.name)) || UL(rr.attributes.property).match(/^article:/) || UL(rr.attributes.property).match(/^product:/))) return !0;
              if (Lr.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(UL(rr.attributes.name))) return !0
            }
          }
          return !1
        }(Jr, er) || !Dr && Jr.type === qr.Text && !Jr.isStyle && !Jr.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : JL();
        const or = Object.assign(Jr, {
          id: Wr
        });
        if (pr.add(rr, or), -2 === Wr) return null;
        jr && jr(rr);
        let Or = !kr;
        if (or.type === qr.Element) {
          Or = Or && !or.needBlock, delete or.needBlock;
          const Lr = Hr.shadowRoot(rr);
          Lr && bL(Lr) && (or.isShadowHost = !0)
        }
        if ((or.type === qr.Document || or.type === qr.Element) && Or) {
          er.headWhitespace && or.type === qr.Element && "head" === or.tagName && (Dr = !1);
          const Lr = {
            doc: tr,
            mirror: pr,
            blockClass: sr,
            blockSelector: Kr,
            needsMask: nr,
            maskTextClass: Cr,
            maskTextSelector: br,
            skipChild: kr,
            inlineStylesheet: Sr,
            maskInputOptions: Rr,
            maskTextFn: Nr,
            maskInputFn: yr,
            maskAllElementAttributes: Br,
            maskAttributeFn: ar,
            slimDOMOptions: er,
            dataURLOptions: Zr,
            inlineImages: vr,
            recordCanvas: wr,
            canvasMaskingConfigured: xr,
            preserveWhiteSpace: Dr,
            onSerialize: jr,
            onIframeLoad: gr,
            iframeLoadTimeout: cr,
            onIframeListenerRegistered: lr,
            onStylesheetLoad: fr,
            stylesheetLoadTimeout: ur,
            keepIframeSrcFn: Er,
            depth: Fr + 1,
            maxDepth: ir
          };
          if (or.type === qr.Element && "textarea" === or.tagName && void 0 !== or.attributes.value);
          else
            for (const tr of Array.from(Hr.childNodes(rr))) {
              const rr = tt(tr, Lr);
              rr && or.childNodes.push(rr)
            }
          let Yr = null;
          if (KL(rr) && (Yr = Hr.shadowRoot(rr)))
            for (const rr of Array.from(Hr.childNodes(Yr))) {
              const tr = tt(rr, Lr);
              tr && (bL(Yr) && (tr.isShadow = !0), or.childNodes.push(tr))
            }
        }
        const Ir = Hr.parentNode(rr);
        if (Ir && CL(Ir) && bL(Ir) && (or.isShadow = !0), or.type === qr.Element && "iframe" === or.tagName) {
          const Lr = function(rr, Lr, tr) {
            const pr = () => {},
              sr = rr.contentWindow;
            if (!sr) return pr;
            let Kr;
            try {
              Kr = sr.document.readyState
            } catch (rr) {
              return pr
            }
            const Cr = () => Lr();
            if ("complete" !== Kr) {
              let pr = !1,
                sr = null;
              const Kr = () => {
                  pr || (pr = !0, null !== sr && (clearTimeout(sr), sr = null), QL(rr, "load", br), rr.addEventListener("load", Cr), Lr())
                },
                br = () => Kr();
              return sr = setTimeout(Kr, tr), rr.addEventListener("load", br), () => {
                null !== sr && (clearTimeout(sr), sr = null), pr ? QL(rr, "load", Cr) : (pr = !0, QL(rr, "load", br))
              }
            }
            const br = "about:blank";
            let kr;
            try {
              kr = sr.location.href
            } catch (rr) {
              return pr
            }
            if (kr !== br || rr.src === br || "" === rr.src) {
              const tr = setTimeout(Lr, 0);
              return rr.addEventListener("load", Cr), () => {
                clearTimeout(tr), QL(rr, "load", Cr)
              }
            }
            return rr.addEventListener("load", Cr), () => {
              QL(rr, "load", Cr)
            }
          }(rr, (() => {
            const Lr = rr.contentDocument;
            if (Lr && gr) {
              const tr = tt(Lr, {
                doc: Lr,
                mirror: pr,
                blockClass: sr,
                blockSelector: Kr,
                needsMask: nr,
                maskTextClass: Cr,
                maskTextSelector: br,
                skipChild: !1,
                inlineStylesheet: Sr,
                maskInputOptions: Rr,
                maskTextFn: Nr,
                maskInputFn: yr,
                maskAllElementAttributes: Br,
                maskAttributeFn: ar,
                slimDOMOptions: er,
                dataURLOptions: Zr,
                inlineImages: vr,
                recordCanvas: wr,
                canvasMaskingConfigured: xr,
                preserveWhiteSpace: Dr,
                onSerialize: jr,
                onIframeLoad: gr,
                iframeLoadTimeout: cr,
                onIframeListenerRegistered: lr,
                onStylesheetLoad: fr,
                stylesheetLoadTimeout: ur,
                keepIframeSrcFn: Er,
                depth: Fr + 1,
                maxDepth: ir
              });
              tr && gr(rr, tr)
            }
          }), cr);
          null == lr || lr(rr, Lr)
        }
        return or.type === qr.Element && "link" === or.tagName && hL(or.attributes.rel) && function(Lr, kr, qr) {
          if (VL.has(Lr)) return;
          let lr;
          try {
            lr = Lr.sheet
          } catch (rr) {
            return
          }
          if (lr) return;
          const Hr = new AbortController;
          let Yr = !1;
          const Tr = () => {
              if (!Yr) {
                Yr = !0;
                try {
                  (() => {
                    if (fr) {
                      const Lr = tt(rr, {
                        doc: tr,
                        mirror: pr,
                        blockClass: sr,
                        blockSelector: Kr,
                        needsMask: nr,
                        maskTextClass: Cr,
                        maskTextSelector: br,
                        skipChild: !1,
                        inlineStylesheet: Sr,
                        maskInputOptions: Rr,
                        maskTextFn: Nr,
                        maskInputFn: yr,
                        maskAllElementAttributes: Br,
                        maskAttributeFn: ar,
                        slimDOMOptions: er,
                        dataURLOptions: Zr,
                        inlineImages: vr,
                        recordCanvas: wr,
                        canvasMaskingConfigured: xr,
                        preserveWhiteSpace: Dr,
                        onSerialize: jr,
                        onIframeLoad: gr,
                        iframeLoadTimeout: cr,
                        onStylesheetLoad: fr,
                        stylesheetLoadTimeout: ur,
                        keepIframeSrcFn: Er,
                        depth: Fr,
                        maxDepth: ir
                      });
                      Lr && fr(rr, Lr)
                    }
                  })()
                } finally {
                  VL.delete(Lr), Hr.abort()
                }
              }
            },
            Jr = setTimeout(Tr, qr);
          Hr.signal.addEventListener("abort", (() => clearTimeout(Jr)), {
            once: !0
          }), Lr.addEventListener("load", Tr, {
            signal: Hr.signal,
            once: !0
          }), VL.set(Lr, Hr)
        }(rr, 0, ur), or
      }

      function pt(rr) {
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
      var st = class rr {
        constructor() {
          sL(this, "parentElement", null), sL(this, "parentNode", null), sL(this, "ownerDocument", void 0), sL(this, "firstChild", null), sL(this, "lastChild", null), sL(this, "previousSibling", null), sL(this, "nextSibling", null), sL(this, "ELEMENT_NODE", 1), sL(this, "TEXT_NODE", 3), sL(this, "nodeType", void 0), sL(this, "nodeName", void 0), sL(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const rr = [];
          let Lr = this.firstChild;
          for (; Lr;) rr.push(Lr), Lr = Lr.nextSibling;
          return rr
        }
        contains(Lr) {
          if (!(Lr instanceof rr)) return !1;
          if (Lr.ownerDocument !== this.ownerDocument) return !1;
          if (Lr === this) return !0;
          for (; Lr.parentNode;) {
            if (Lr.parentNode === this) return !0;
            Lr = Lr.parentNode
          }
          return !1
        }
        appendChild(rr) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(rr, Lr) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(rr) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Kt(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const pr = {
          capture: !0,
          passive: !0
        };
        return tr.addEventListener(rr, Lr, pr), () => Ct(tr, rr, Lr, pr)
      }

      function Ct(rr, Lr, tr, pr) {
        bt((() => {
          const sr = rr.removeEventListener;
          "function" == typeof sr && (void 0 !== pr ? sr.call(rr, Lr, tr, pr) : sr.call(rr, Lr, tr))
        }))
      }

      function bt(rr) {
        try {
          rr()
        } catch (rr) {
          if (!(rr instanceof DOMException && "SecurityError" === rr.name)) throw rr
        }
      }

      function kt(rr) {
        rr.forEach((rr => {
          if ("function" == typeof rr) try {
            rr()
          } catch (rr) {}
        }))
      }
      var St = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Rt = {
          map: {},
          getId: () => (console.warn(St), -1),
          cKr: () => (console.warn(St), null),
          removeNodeFromMap() {
            console.warn(St)
          },
          has: () => (console.warn(St), !1),
          reset() {
            console.warn(St)
          }
        };

      function Nt(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          pr = null,
          sr = 0;
        return function() {
          for (var Kr = arguments.length, Cr = new Array(Kr), br = 0; br < Kr; br++) Cr[br] = arguments[br];
          const kr = Date.now();
          sr || !1 !== tr.leading || (sr = kr);
          const Sr = Lr - (kr - sr),
            Rr = this;
          0 >= Sr || Sr > Lr ? (pr && (clearTimeout(pr), pr = null), sr = kr, rr.apply(Rr, Cr)) : pr || !1 === tr.trailing || (pr = setTimeout((() => {
            sr = !1 === tr.leading ? 0 : Date.now(), pr = null, rr.apply(Rr, Cr)
          }), Sr))
        }
      }

      function yt(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Kr = sr.Object.getOwnPropertyDescriptor(rr, Lr),
          Cr = () => yt(rr, Lr, Kr || {}, !0);
        if (pr) return sr.Object.defineProperty(rr, Lr, tr), Cr;
        const br = function(rr) {
          let Lr = "function" == typeof rr.setTimeout ? rr.setTimeout : void 0;
          try {
            var tr, pr;
            const sr = null === (tr = rr.Zone) || void 0 === tr || null === (pr = tr.__symbol__) || void 0 === pr ? void 0 : pr.call(tr, "setTimeout"),
              Kr = sr ? rr[sr] : void 0;
            "function" == typeof Kr && (Lr = Kr)
          } catch (rr) {}
          if (!Lr) return () => {};
          const sr = Lr;
          return Lr => {
            try {
              sr.call(rr, Lr, 0)
            } catch (rr) {}
          }
        }(sr);
        return sr.Object.defineProperty(rr, Lr, {
          set(rr) {
            if (br((() => {
                try {
                  tr.set.call(this, rr)
                } catch (rr) {}
              })), Kr && Kr.set) {
              if (Kr.get) try {
                Kr.get.call(this)
              } catch (rr) {
                return
              }
              Kr.set.call(this, rr)
            }
          }
        }), Cr
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Rt = new Proxy(Rt, {
        get: (rr, Lr, tr) => ("map" === Lr && console.warn(St), Reflect.get(rr, Lr, tr))
      }));
      var qt = Date.now;

      function Bt(rr) {
        var Lr, tr, pr, sr;
        const Kr = rr.document;
        return {
          left: Kr.scrollingElement ? Kr.scrollingElement.scrollLeft : void 0 !== rr.pageXOffset ? rr.pageXOffset : Kr.documentElement.scrollLeft || (null == Kr ? void 0 : Kr.body) && (null === (Lr = Hr.parentElement(Kr.body)) || void 0 === Lr ? void 0 : Lr.scrollLeft) || (null == Kr || null === (tr = Kr.body) || void 0 === tr ? void 0 : tr.scrollLeft) || 0,
          top: Kr.scrollingElement ? Kr.scrollingElement.scrollTop : void 0 !== rr.pageYOffset ? rr.pageYOffset : (null == Kr ? void 0 : Kr.documentElement.scrollTop) || (null == Kr ? void 0 : Kr.body) && (null === (pr = Hr.parentElement(Kr.body)) || void 0 === pr ? void 0 : pr.scrollTop) || (null == Kr || null === (sr = Kr.body) || void 0 === sr ? void 0 : sr.scrollTop) || 0
        }
      }

      function et() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Zt() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function vt(rr) {
        return rr ? rr.nodeType === rr.ELEMENT_NODE ? rr : Hr.parentElement(rr) : null
      }

      function wt(rr, Lr, tr, pr) {
        if (!rr) return !1;
        const sr = vt(rr);
        if (!sr) return !1;
        try {
          if ("string" == typeof Lr) {
            if (sr.classList.contains(Lr)) return !0;
            if (pr && null !== sr.closest("." + Lr)) return !0
          } else if (mL(sr, Lr, pr)) return !0
        } catch (rr) {}
        if (tr) {
          if (sr.matches(tr)) return !0;
          if (pr && null !== sr.closest(tr)) return !0
        }
        return !1
      }

      function xt(rr, Lr, tr) {
        return !("TITLE" !== rr.tagName || !tr.headTitleMutations) || -2 === Lr.getId(rr)
      }

      function jt(rr, Lr) {
        if (CL(rr)) return !1;
        const tr = Lr.getId(rr);
        if (!Lr.has(tr)) return !0;
        const pr = Hr.parentNode(rr);
        return (!pr || pr.nodeType !== rr.DOCUMENT_NODE) && (!pr || jt(pr, Lr))
      }

      function gt(rr) {
        return Boolean(rr.changedTouches)
      }

      function ct(rr, Lr) {
        return Boolean("IFRAME" === rr.nodeName && Lr.getMeta(rr))
      }

      function lt(rr, Lr) {
        return Boolean("LINK" === rr.nodeName && rr.nodeType === rr.ELEMENT_NODE && rr.getAttribute && "stylesheet" === rr.getAttribute("rel") && Lr.getMeta(rr))
      }

      function ft(rr) {
        return !!rr && (rr instanceof st && "shadowRoot" in rr ? Boolean(rr.shadowRoot) : Boolean(Hr.shadowRoot(rr)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (qt = () => (new Date).getTime());
      var ut = class {
        constructor() {
          sL(this, "id", 1), sL(this, "styleIDMap", new WeakMap), sL(this, "idStyleMap", new Map)
        }
        getId(rr) {
          var Lr;
          return null !== (Lr = this.styleIDMap.get(rr)) && void 0 !== Lr ? Lr : -1
        }
        has(rr) {
          return this.styleIDMap.has(rr)
        }
        add(rr, Lr) {
          if (this.has(rr)) return this.getId(rr);
          let tr;
          return tr = void 0 === Lr ? this.id++ : Lr, this.styleIDMap.set(rr, tr), this.idStyleMap.set(tr, rr), tr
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

      function Ht(rr) {
        var Lr;
        let tr = null;
        return "getRootNode" in rr && (null === (Lr = Hr.getRootNode(rr)) || void 0 === Lr ? void 0 : Lr.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Hr.host(Hr.getRootNode(rr)) && (tr = Hr.host(Hr.getRootNode(rr))), tr
      }

      function Et(rr) {
        const Lr = rr.ownerDocument;
        if (!Lr) return !1;
        if (Hr.contains(Lr, rr)) return !0;
        const tr = Hr.isConnected(rr);
        return "boolean" == typeof tr ? tr : function(rr) {
          const Lr = rr.ownerDocument;
          if (!Lr) return !1;
          const tr = function(rr) {
            let Lr, tr = rr;
            for (; Lr = Ht(tr);) tr = Lr;
            return tr
          }(rr);
          return Hr.contains(Lr, tr)
        }(rr)
      }

      function Yt(rr) {
        return "__ln" in rr
      }
      var Ft, it = class {
          constructor() {
            sL(this, "length", 0), sL(this, "head", null), sL(this, "tail", null)
          }
          get(rr) {
            if (rr >= this.length) throw new Error("Position outside of list range");
            let Lr = this.head;
            for (let tr = 0; rr > tr; tr++) Lr = (null == Lr ? void 0 : Lr.next) || null;
            return Lr
          }
          addNode(rr) {
            const Lr = {
              value: rr,
              previous: null,
              next: null
            };
            if (rr.__ln = Lr, rr.previousSibling && Yt(rr.previousSibling)) {
              const tr = rr.previousSibling.__ln.next;
              Lr.next = tr, Lr.previous = rr.previousSibling.__ln, rr.previousSibling.__ln.next = Lr, tr && (tr.previous = Lr)
            } else if (rr.nextSibling && Yt(rr.nextSibling) && rr.nextSibling.__ln.previous) {
              const tr = rr.nextSibling.__ln.previous;
              Lr.previous = tr, Lr.next = rr.nextSibling.__ln, rr.nextSibling.__ln.previous = Lr, tr && (tr.next = Lr)
            } else this.head && (this.head.previous = Lr), Lr.next = this.head, this.head = Lr;
            null === Lr.next && (this.tail = Lr), this.length++
          }
          removeNode(rr) {
            const Lr = rr.__ln;
            this.head && (Lr.previous ? (Lr.previous.next = Lr.next, Lr.next ? Lr.next.previous = Lr.previous : this.tail = Lr.previous) : (this.head = Lr.next, this.head ? this.head.previous = null : this.tail = null), rr.__ln && delete rr.__ln, this.length--)
          }
        },
        nt = (rr, Lr) => `${rr}@${Lr}`,
        Dt = class {
          constructor() {
            sL(this, "frozen", !1), sL(this, "locked", !1), sL(this, "texts", []), sL(this, "attributes", []), sL(this, "attributeMap", new WeakMap), sL(this, "generatedAttributes", new WeakMap), sL(this, "removes", []), sL(this, "mapRemoves", new Set), sL(this, "movedMap", {}), sL(this, "addedSet", new Set), sL(this, "movedSet", new Set), sL(this, "droppedSet", new Set), sL(this, "removesSubTreeCache", new Set), sL(this, "mutationCb", void 0), sL(this, "blockClass", void 0), sL(this, "blockSelector", void 0), sL(this, "maskTextClass", void 0), sL(this, "maskTextSelector", void 0), sL(this, "inlineStylesheet", void 0), sL(this, "maskInputOptions", void 0), sL(this, "maskTextFn", void 0), sL(this, "maskInputFn", void 0), sL(this, "maskAllElementAttributes", void 0), sL(this, "maskAttributeFn", void 0), sL(this, "keepIframeSrcFn", void 0), sL(this, "recordCanvas", void 0), sL(this, "canvasMaskingConfigured", void 0), sL(this, "inlineImages", void 0), sL(this, "slimDOMOptions", void 0), sL(this, "dataURLOptions", void 0), sL(this, "doc", void 0), sL(this, "mirror", void 0), sL(this, "iframeManager", void 0), sL(this, "stylesheetManager", void 0), sL(this, "shadowDomManager", void 0), sL(this, "canvasManager", void 0), sL(this, "processedNodeManager", void 0), sL(this, "unattachedDoc", void 0), sL(this, "canvasManagerReleased", !1), sL(this, "processMutations", (rr => {
              rr.forEach(this.processMutation), this.emit()
            })), sL(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const rr = Er(),
                Lr = nr();
              try {
                this.processBufferedMutations()
              } finally {
                tr = Er() - rr, pr = Lr, Tr > 0 || Dr(tr, null != pr ? pr : Yr) || tr > Xr.slowestBatchMs && (Xr.slowestBatchMs = tr)
              }
              var tr, pr
            })), sL(this, "processBufferedMutations", (() => {
              const rr = [],
                Lr = new Set,
                tr = new it,
                pr = rr => {
                  let Lr = rr,
                    tr = -2;
                  for (; - 2 === tr;) Lr = Lr && Lr.nextSibling, tr = Lr && this.mirror.getId(Lr);
                  return tr
                };
              let sr;
              const Kr = Kr => {
                var Cr;
                const br = Hr.parentNode(Kr);
                if (!br || !Et(Kr) || "TEXTAREA" === br.tagName) return;
                if (this.isBlockedAtEmission(br)) return;
                const kr = CL(br) ? this.mirror.getId(Ht(Kr)) : this.mirror.getId(br),
                  Sr = pr(Kr);
                if (-1 === kr || -1 === Sr) return tr.addNode(Kr);
                null !== (Cr = sr) && void 0 !== Cr || (sr = {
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
                    ct(rr, this.mirror) && this.iframeManager.addIframe(rr), lt(rr, this.mirror) && this.stylesheetManager.trackLinkElement(rr), ft(rr) && !wt(rr, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Hr.shadowRoot(rr), this.doc)
                  },
                  onIframeLoad: (rr, Lr) => {
                    this.iframeManager.attachIframe(rr, Lr), this.shadowDomManager.observeAttachShadow(rr)
                  },
                  onIframeListenerRegistered: (rr, Lr) => {
                    this.iframeManager.registerLoadListenerDisposer(rr, Lr)
                  },
                  onStylesheetLoad: (rr, Lr) => {
                    this.stylesheetManager.attachLinkElement(rr, Lr)
                  }
                });
                const Rr = tt(Kr, sr);
                Rr && (rr.push({
                  parentId: kr,
                  nextId: Sr,
                  node: Rr
                }), Lr.add(Rr.id))
              };
              for (const kr of this.mapRemoves) this.mapRemoves.delete(kr), this.mirror.removeNodeFromMap(kr);
              for (const kr of this.movedSet) Jt(this.removesSubTreeCache, kr) && !this.movedSet.has(Hr.parentNode(kr)) || Kr(kr);
              for (const kr of this.addedSet) Wt(this.droppedSet, kr) || Jt(this.removesSubTreeCache, kr) ? Wt(this.movedSet, kr) ? Kr(kr) : this.droppedSet.add(kr) : Kr(kr);
              let Cr = null;
              for (; tr.length;) {
                let rr = null;
                if (Cr) {
                  const Lr = this.mirror.getId(Hr.parentNode(Cr.value)),
                    tr = pr(Cr.value); - 1 !== Lr && -1 !== tr && (rr = Cr)
                }
                if (!rr) {
                  let Lr = tr.tail;
                  for (; Lr;) {
                    const tr = Lr;
                    if (Lr = Lr.previous, tr) {
                      const Lr = this.mirror.getId(Hr.parentNode(tr.value));
                      if (-1 === pr(tr.value)) continue;
                      if (-1 !== Lr) {
                        rr = tr;
                        break
                      } {
                        const Lr = Hr.parentNode(tr.value);
                        if (Lr && Lr.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const pr = Hr.host(Lr);
                          if (-1 !== this.mirror.getId(pr)) {
                            rr = tr;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!rr) {
                  for (; tr.head;) tr.removeNode(tr.head.value);
                  break
                }
                Cr = rr.previous, tr.removeNode(rr.value), Kr(rr.value)
              }
              const br = {
                texts: this.texts.filter((rr => !this.isBlockedAtEmission(rr.node))).map((rr => {
                  const Lr = rr.node,
                    tr = Hr.parentNode(Lr);
                  return tr && "TEXTAREA" === tr.tagName && this.genTextAreaValueMutation(tr), {
                    id: this.mirror.getId(Lr),
                    value: rr.value
                  }
                })).filter((rr => !Lr.has(rr.id))).filter((rr => this.mirror.has(rr.id))),
                attributes: this.attributes.filter((rr => !this.isBlockedAtEmission(rr.node))).map((rr => {
                  const {
                    attributes: Lr
                  } = rr;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Lr.style) {
                    const tr = JSON.stringify(rr.styleDiff),
                      pr = JSON.stringify(rr._unchangedStyles);
                    Lr.style.length > tr.length && (tr + pr).split("var(").length === Lr.style.split("var(").length && (Lr.style = rr.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [pr, sr] of Object.entries(Lr))
                      if ("string" == typeof sr || null === sr) {
                        var tr;
                        Lr[pr] = gL({
                          element: rr.node,
                          name: pr,
                          value: sr,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (tr = this.generatedAttributes.get(rr.node)) || void 0 === tr ? void 0 : tr.has(pr)
                        })
                      } return {
                    id: this.mirror.getId(rr.node),
                    attributes: Lr
                  }
                })).filter((rr => !Lr.has(rr.id))).filter((rr => this.mirror.has(rr.id))),
                removes: this.removes,
                adds: rr
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (br.texts.length || br.attributes.length || br.removes.length || br.adds.length) && this.mutationCb(br)
            })), sL(this, "bufferBelongsToIframe", (rr => this.doc === rr.contentDocument)), sL(this, "genTextAreaValueMutation", (rr => {
              let Lr = this.attributeMap.get(rr);
              Lr || (Lr = {
                node: rr,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Lr), this.attributeMap.set(rr, Lr));
              const tr = Array.from(Hr.childNodes(rr), (rr => Hr.textContent(rr) || "")).join("");
              Lr.attributes.value = wL({
                element: rr,
                maskInputOptions: this.maskInputOptions,
                tagName: rr.tagName,
                type: lL(rr),
                value: tr,
                maskInputFn: this.maskInputFn
              })
            })), sL(this, "processMutation", (rr => {
              if (!xt(rr.target, this.mirror, this.slimDOMOptions)) switch (rr.type) {
                case "characterData": {
                  const Lr = Hr.textContent(rr.target);
                  wt(rr.target, this.blockClass, this.blockSelector, !1) || Lr === rr.oldValue || this.texts.push({
                    value: GL(rr.target, this.maskTextClass, this.maskTextSelector, !0) && Lr ? this.maskTextFn ? this.maskTextFn(Lr, vt(rr.target)) : Lr.replace(/[\S]/g, "*") : Lr,
                    node: rr.target
                  });
                  break
                }
                case "attributes": {
                  var Lr;
                  const pr = rr.target,
                    sr = xL(pr.tagName),
                    Kr = rr.attributeName,
                    Cr = null !== (Lr = rr.attributeNamespace) && void 0 !== Lr ? Lr : null;
                  let br = function(rr, Lr, tr) {
                      if (!tr) return Lr;
                      const pr = rr.getAttributeNodeNS(tr, Lr);
                      if (pr) return pr.name;
                      if ("http://www.w3.org/1999/xlink" === tr) return `xlink:${Lr}`;
                      if ("http://www.w3.org/XML/1998/namespace" === tr) return `xml:${Lr}`;
                      if ("http://www.w3.org/2000/xmlns/" === tr) return "xmlns" === Lr ? Lr : `xmlns:${Lr}`;
                      const sr = rr.lookupPrefix(tr);
                      return sr ? `${sr}:${Lr}` : Lr
                    }(pr, Kr, Cr),
                    kr = Cr ? pr.getAttributeNS(Cr, Kr) : rr.target.getAttribute(Kr);
                  if ("value" === br) {
                    const rr = pr,
                      Lr = lL(rr);
                    kr = wL({
                      element: rr,
                      maskInputOptions: this.maskInputOptions,
                      tagName: pr.tagName,
                      type: Lr,
                      value: kr,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (wt(rr.target, this.blockClass, this.blockSelector, !1) || kr === rr.oldValue) return;
                  let Sr = this.attributeMap.get(rr.target);
                  const Rr = "iframe" === sr && "src" === br;
                  if (Rr && !this.keepIframeSrcFn(kr) && pr.contentDocument) return;
                  if ("type" === br && "input" === sr && "password" === (rr.oldValue || "").toLowerCase() && pr.setAttribute("data-rr-is-password", "true"), !ML(sr, br)) {
                    var tr;
                    Sr || (Sr = {
                      node: rr.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Sr), this.attributeMap.set(rr.target, Sr));
                    const Lr = XL(this.doc, sr, xL(br), kr, pr, this.dataURLOptions);
                    if (Rr && !this.keepIframeSrcFn(kr) && (br = "rr_src"), Sr.attributes[br] = Lr, null === (tr = this.generatedAttributes.get(rr.target)) || void 0 === tr || tr.delete(br), "style" === br) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (rr) {
                        this.unattachedDoc = this.doc
                      }
                      const Lr = this.unattachedDoc.createElement("span"),
                        tr = pr.style;
                      rr.oldValue && (Lr.style.cssText = rr.oldValue);
                      for (const rr of Array.from(tr)) {
                        const pr = tr.getPropertyValue(rr),
                          sr = tr.getPropertyPriority(rr);
                        pr !== Lr.style.getPropertyValue(rr) || sr !== Lr.style.getPropertyPriority(rr) ? Sr.styleDiff[rr] = "" === sr ? pr : [pr, sr] : Sr._unchangedStyles[rr] = [pr, sr]
                      }
                      for (const rr of Array.from(Lr.style)) "" === tr.getPropertyValue(rr) && (Sr.styleDiff[rr] = !1)
                    } else if ("open" === br && "dialog" === sr) {
                      Sr.attributes.rr_open_mode = pr.matches("dialog:modal") ? "modal" : "non-modal";
                      let Lr = this.generatedAttributes.get(rr.target);
                      Lr || (Lr = new Set, this.generatedAttributes.set(rr.target, Lr)), Lr.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (wt(rr.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === rr.target.tagName) return void this.genTextAreaValueMutation(rr.target);
                  rr.addedNodes.forEach((Lr => this.genAdds(Lr, rr.target))), rr.removedNodes.forEach((Lr => {
                    const tr = this.mirror.getId(Lr),
                      pr = CL(rr.target) ? this.mirror.getId(Hr.host(rr.target)) : this.mirror.getId(rr.target);
                    wt(rr.target, this.blockClass, this.blockSelector, !1) || xt(Lr, this.mirror, this.slimDOMOptions) || ! function(rr, Lr) {
                      return -1 !== Lr.getId(rr)
                    }(Lr, this.mirror) || (this.addedSet.has(Lr) ? (Tt(this.addedSet, Lr), this.droppedSet.add(Lr)) : this.addedSet.has(rr.target) && -1 === tr || jt(rr.target, this.mirror) || (this.movedSet.has(Lr) && this.movedMap[nt(tr, pr)] ? Tt(this.movedSet, Lr) : (this.removes.push({
                      parentId: pr,
                      id: tr,
                      isShadow: !(!CL(rr.target) || !bL(rr.target)) || void 0
                    }), function(rr, Lr) {
                      const tr = [rr];
                      for (; tr.length;) {
                        const rr = tr.pop();
                        Lr.has(rr) || (Lr.add(rr), Hr.childNodes(rr).forEach((rr => tr.push(rr))))
                      }
                    }(Lr, this.removesSubTreeCache))), this.mapRemoves.add(Lr))
                  }))
              }
            })), sL(this, "genAdds", ((rr, Lr) => {
              if (!this.processedNodeManager.inOtherBuffer(rr, this)) {
                if (this.addedSet.has(rr)) return this.addedSet.delete(rr), void this.addedSet.add(rr);
                if (!this.movedSet.has(rr)) {
                  if (this.mirror.hasNode(rr)) {
                    if (xt(rr, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(rr);
                    let tr = null;
                    Lr && this.mirror.hasNode(Lr) && (tr = this.mirror.getId(Lr)), tr && -1 !== tr && (this.movedMap[nt(this.mirror.getId(rr), tr)] = !0)
                  } else this.addedSet.add(rr), this.droppedSet.delete(rr);
                  if (!wt(rr, this.blockClass, this.blockSelector, !1)) {
                    if (rr.nodeType === rr.TEXT_NODE) return;
                    const Lr = Hr.childNodes(rr);
                    for (let rr = 0, tr = Lr.length; tr > rr; rr++) {
                      const tr = Lr[rr];
                      tr && this.genAdds(tr)
                    }
                    if (ft(rr)) {
                      const Lr = Hr.childNodes(Hr.shadowRoot(rr));
                      for (let tr = 0, pr = Lr.length; pr > tr; tr++) {
                        const pr = Lr[tr];
                        pr && (this.processedNodeManager.add(pr, this), this.genAdds(pr, rr))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(rr) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Lr => {
              this[Lr] = rr[Lr]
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
            const Lr = this.blockClass,
              tr = Lr && "string" != typeof Lr && (Lr.global || Lr.sticky) ? new RegExp(Lr) : null;
            for (; rr;) {
              if (tr && (tr.lastIndex = 0), wt(rr, tr || Lr, this.blockSelector, !0)) return !0;
              const pr = "getRootNode" in rr ? Hr.getRootNode(rr) : null;
              rr = (null == pr ? void 0 : pr.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Hr.host(pr) : null
            }
            return !1
          }
        };

      function Tt(rr, Lr) {
        const tr = [Lr];
        for (; tr.length;) {
          const Lr = tr.pop();
          if (rr.delete(Lr), Lr.nodeType === Lr.TEXT_NODE) continue;
          const pr = Hr.childNodes(Lr);
          for (let rr = 0, sr = pr.length; sr > rr; rr++) {
            const Lr = pr[rr];
            Lr && tr.push(Lr)
          }
        }
      }

      function Jt(rr, Lr, tr) {
        return 0 !== rr.size && function(rr, Lr) {
          const tr = Hr.parentNode(Lr);
          return !!tr && rr.has(tr)
        }(rr, Lr)
      }

      function Wt(rr, Lr) {
        if (0 === rr.size) return !1;
        let tr = Hr.parentNode(Lr);
        for (; tr;) {
          if (rr.has(tr)) return !0;
          tr = Hr.parentNode(tr)
        }
        return !1
      }
      var Pt = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Ft ? function() {
            try {
              return rr(...arguments)
            } catch (rr) {
              if (Ft && !0 === Ft(rr, Lr)) return;
              throw rr
            }
          } : rr
        },
        ot = [];

      function Ot(rr) {
        try {
          if ("composedPath" in rr) {
            const Lr = rr.composedPath();
            if (Lr.length) return Lr[0]
          } else if ("path" in rr && rr.path.length) return rr.path[0]
        } catch (rr) {}
        return rr && rr.target
      }

      function At(rr, Lr) {
        const tr = new Dt;
        let pr;
        tr.init(rr);
        try {
          pr = new(fr())(Pt(tr.processMutations.bind(tr)));
          const sr = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return rr.attributeFilter && rr.attributeFilter.length > 0 && (sr.attributeFilter = rr.attributeFilter), pr.observe(Lr, sr), ot.push(tr), {
            observer: pr,
            buffer: tr
          }
        } catch (rr) {
          try {
            null == pr || pr.disconnect(), tr.destroy(), tr.reset()
          } catch (rr) {}
          throw rr
        }
      }

      function dt(rr) {
        let {
          scrollCb: Lr,
          doc: tr,
          mirror: pr,
          blockClass: sr,
          blockSelector: Kr,
          sampling: Cr
        } = rr;
        const br = new Map,
          kr = rr => {
            const Cr = Ot(rr);
            if (!Cr || wt(Cr, sr, Kr, !0)) return;
            const kr = pr.getId(Cr);
            let Sr, Rr;
            if (Cr === tr && tr.defaultView) {
              const rr = Bt(tr.defaultView);
              Sr = rr.left, Rr = rr.top
            } else Sr = Cr.scrollLeft, Rr = Cr.scrollTop;
            const Nr = `${Sr},${Rr}`;
            br.get(kr) !== Nr && (br.set(kr, Nr), Lr({
              id: kr,
              x: Sr,
              y: Rr
            }))
          },
          Sr = [Kt("scroll", Pt(Nt(Pt((rr => kr(rr))), Cr.scroll || 100)), tr)];
        return "onscrollend" in tr && Sr.push(Kt("scrollend", Pt(kr), tr)), () => Sr.forEach((rr => rr()))
      }

      function It(rr, Lr) {
        for (let tr = ot.length - 1; tr >= 0; tr--) {
          const pr = ot[tr];
          if (!pr) continue;
          let sr = pr.bufferBelongsToIframe(rr);
          !sr && Lr && Lr.has(pr.bufferDoc()) && (sr = !0), sr && (pr.reset(), ot.splice(tr, 1))
        }
      }
      var Xt = ["INPUT", "TEXTAREA", "SELECT"],
        Mt = new WeakMap;

      function ht(rr) {
        return function rr(Lr, tr) {
          if (zt("CSSGroupingRule") && Lr.parentRule instanceof CSSGroupingRule || zt("CSSMediaRule") && Lr.parentRule instanceof CSSMediaRule || zt("CSSSupportsRule") && Lr.parentRule instanceof CSSSupportsRule || zt("CSSConditionRule") && Lr.parentRule instanceof CSSConditionRule) {
            const pr = Array.from(Lr.parentRule.cssRules).indexOf(Lr);
            return tr.unshift(pr), rr(Lr.parentRule, tr)
          }
          if (Lr.parentStyleSheet) {
            const rr = Array.from(Lr.parentStyleSheet.cssRules).indexOf(Lr);
            tr.unshift(rr)
          }
          return tr
        }(rr, [])
      }

      function mt(rr, Lr, tr) {
        let pr, sr;
        return rr ? (rr.ownerNode ? pr = Lr.getId(rr.ownerNode) : sr = tr.getId(rr), {
          styleId: sr,
          id: pr
        }) : {}
      }

      function Gt(rr, Lr) {
        let {
          mirror: tr,
          stylesheetManager: pr
        } = rr;
        var sr, Kr;
        let Cr = null;
        Cr = tr.getId("#document" === Lr.nodeName ? Lr : Hr.host(Lr));
        const br = "#document" === Lr.nodeName ? null === (sr = Lr.defaultView) || void 0 === sr ? void 0 : sr.Document : null === (Kr = Lr.ownerDocument) || void 0 === Kr || null === (Kr = Kr.defaultView) || void 0 === Kr ? void 0 : Kr.ShadowRoot,
          kr = (null == br ? void 0 : br.prototype) ? Object.getOwnPropertyDescriptor(null == br ? void 0 : br.prototype, "adoptedStyleSheets") : void 0;
        return null !== Cr && -1 !== Cr && br && kr ? (Object.defineProperty(Lr, "adoptedStyleSheets", {
          configurable: kr.configurable,
          enumerable: kr.enumerable,
          get() {
            var rr;
            return null === (rr = kr.get) || void 0 === rr ? void 0 : rr.call(this)
          },
          set(rr) {
            let Lr;
            try {
              var tr;
              Lr = null === (tr = kr.set) || void 0 === tr ? void 0 : tr.call(this, rr)
            } catch (rr) {
              if (rr && "object" == typeof rr && "NotAllowedError" === rr.name) return;
              throw rr
            }
            if (null !== Cr && -1 !== Cr) try {
              pr.adoptStyleSheets(rr, Cr)
            } catch (rr) {}
            return Lr
          }
        }), Pt((() => {
          Object.defineProperty(Lr, "adoptedStyleSheets", {
            configurable: kr.configurable,
            enumerable: kr.enumerable,
            get: kr.get,
            set: kr.set
          })
        }))) : () => {}
      }
      var Qt = new Set;

      function Vt(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tr = rr.doc.defaultView;
        if (!tr) return () => {};
        let sr, Kr;
        ! function(rr, Lr) {
          const {
            mutationCb: tr,
            mousemoveCb: pr,
            mouseInteractionCb: sr,
            scrollCb: Kr,
            viewportResizeCb: Cr,
            inputCb: br,
            mediaInteractionCb: kr,
            styleSheetRuleCb: Sr,
            styleDeclarationCb: Rr,
            canvasMutationCb: Nr,
            fontCb: yr,
            selectionCb: qr,
            customElementCb: Br
          } = rr;
          rr.mutationCb = function() {
            Lr.mutation && Lr.mutation(...arguments), tr(...arguments)
          }, rr.mousemoveCb = function() {
            Lr.mousemove && Lr.mousemove(...arguments), pr(...arguments)
          }, rr.mouseInteractionCb = function() {
            Lr.mouseInteraction && Lr.mouseInteraction(...arguments), sr(...arguments)
          }, rr.scrollCb = function() {
            Lr.scroll && Lr.scroll(...arguments), Kr(...arguments)
          }, rr.viewportResizeCb = function() {
            Lr.viewportResize && Lr.viewportResize(...arguments), Cr(...arguments)
          }, rr.inputCb = function() {
            Lr.input && Lr.input(...arguments), br(...arguments)
          }, rr.mediaInteractionCb = function() {
            Lr.mediaInteaction && Lr.mediaInteaction(...arguments), kr(...arguments)
          }, rr.styleSheetRuleCb = function() {
            Lr.styleSheetRule && Lr.styleSheetRule(...arguments), Sr(...arguments)
          }, rr.styleDeclarationCb = function() {
            Lr.styleDeclaration && Lr.styleDeclaration(...arguments), Rr(...arguments)
          }, rr.canvasMutationCb = function() {
            Lr.canvasMutation && Lr.canvasMutation(...arguments), Nr(...arguments)
          }, rr.fontCb = function() {
            Lr.font && Lr.font(...arguments), yr(...arguments)
          }, rr.selectionCb = function() {
            Lr.selection && Lr.selection(...arguments), qr(...arguments)
          }, rr.customElementCb = function() {
            Lr.customElement && Lr.customElement(...arguments), Br(...arguments)
          }
        }(rr, Lr);
        const Cr = [],
          br = Pt((() => {
            try {
              if (Kr) try {
                Kr.destroy(), Kr.reset()
              } finally {
                const rr = ot.indexOf(Kr); - 1 !== rr && ot.splice(rr, 1)
              }
              rr.shadowDomManager.resetForDoc(rr.doc), null == sr || sr.disconnect()
            } finally {
              kt(Cr)
            }
          })),
          Nr = (rr, Lr) => {
            const tr = Pt((() => {
              try {
                return Lr()
              } catch (Lr) {
                throw Qt.add(rr), Lr
              }
            }))();
            "function" == typeof tr && Cr.push(tr)
          };
        try {
          if (rr.recordDOM && Nr("mutation", (() => {
              const Lr = At(rr, rr.doc);
              sr = Lr.observer, Kr = Lr.buffer
            })), Nr("move", (() => function(rr) {
              let {
                mousemoveCb: Lr,
                sampling: tr,
                doc: pr,
                mirror: sr
              } = rr;
              if (!1 === tr.mousemove) return () => {};
              const Kr = "number" == typeof tr.mousemove ? tr.mousemove : 50,
                Cr = "number" == typeof tr.mousemoveCallback ? tr.mousemoveCallback : 500;
              let br, Sr = [];
              const Rr = Nt(Pt((rr => {
                  const tr = Date.now() - br;
                  Lr(Sr.map((rr => (rr.timeOffset -= tr, rr))), rr), Sr = [], br = null
                })), Cr),
                Nr = Pt(Nt(Pt((rr => {
                  const Lr = Ot(rr),
                    {
                      clientX: tr,
                      clientY: pr
                    } = gt(rr) ? rr.changedTouches[0] : rr;
                  br || (br = qt()), Sr.push({
                    x: tr,
                    y: pr,
                    id: sr.getId(Lr),
                    timeOffset: qt() - br
                  }), Rr("undefined" != typeof DragEvent && rr instanceof DragEvent ? kr.Drag : rr instanceof MouseEvent ? kr.MouseMove : kr.TouchMove)
                })), Kr, {
                  trailing: !1
                })),
                yr = [Kt("mousemove", Nr, pr), Kt("touchmove", Nr, pr), Kt("drag", Nr, pr)];
              return Pt((() => {
                yr.forEach((rr => rr()))
              }))
            }(rr))), Nr("mouseInteraction", (() => function(rr) {
              let {
                mouseInteractionCb: Lr,
                doc: tr,
                mirror: sr,
                blockClass: Kr,
                blockSelector: Cr,
                sampling: br
              } = rr;
              if (!1 === br.mouseInteraction) return () => {};
              const kr = !0 === br.mouseInteraction || void 0 === br.mouseInteraction ? {} : br.mouseInteraction,
                Nr = [];
              let yr = null;
              return Object.keys(Sr).filter((rr => Number.isNaN(Number(rr)) && !rr.endsWith("_Departed") && !1 !== kr[rr])).forEach((rr => {
                let br = xL(rr);
                const kr = (rr => tr => {
                  const br = Ot(tr);
                  if (wt(br, Kr, Cr, !0)) return;
                  let kr = null,
                    Nr = rr;
                  if ("pointerType" in tr) {
                    switch (tr.pointerType) {
                      case "mouse":
                        kr = Rr.Mouse;
                        break;
                      case "touch":
                        kr = Rr.Touch;
                        break;
                      case "pen":
                        kr = Rr.Pen
                    }
                    kr === Rr.Touch && (Sr[rr] === Sr.MouseDown ? Nr = "TouchStart" : Sr[rr] === Sr.MouseUp && (Nr = "TouchEnd"))
                  } else gt(tr) && (kr = Rr.Touch);
                  null !== kr ? (yr = kr, (Nr.startsWith("Touch") && kr === Rr.Touch || Nr.startsWith("Mouse") && kr === Rr.Mouse) && (kr = null)) : Sr[rr] === Sr.Click && (kr = yr, yr = null);
                  const qr = gt(tr) ? tr.changedTouches[0] : tr;
                  if (!qr) return;
                  const Br = sr.getId(br),
                    {
                      clientX: ar,
                      clientY: er
                    } = qr;
                  Pt(Lr)(pr({
                    type: Sr[Nr],
                    id: Br,
                    x: ar,
                    y: er
                  }, null !== kr && {
                    pointerType: kr
                  }))
                })(rr);
                if (window.PointerEvent) switch (Sr[rr]) {
                  case Sr.MouseDown:
                  case Sr.MouseUp:
                    br = br.replace("mouse", "pointer");
                    break;
                  case Sr.TouchStart:
                  case Sr.TouchEnd:
                    return
                }
                Nr.push(Kt(br, kr, tr))
              })), Pt((() => {
                Nr.forEach((rr => rr()))
              }))
            }(rr))), Nr("scroll", (() => dt(rr))), Nr("viewportResize", (() => function(rr, Lr) {
              let {
                viewportResizeCb: tr
              } = rr, {
                win: pr
              } = Lr, sr = -1, Kr = -1;
              return Kt("resize", Pt(Nt(Pt((() => {
                const rr = et(),
                  Lr = Zt();
                sr === rr && Kr === Lr || (tr({
                  width: Number(Lr),
                  height: Number(rr)
                }), sr = rr, Kr = Lr)
              })), 200)), pr)
            }(rr, {
              win: tr
            }))), Nr("input", (() => function(rr) {
              let {
                inputCb: Lr,
                doc: tr,
                mirror: sr,
                blockClass: Kr,
                blockSelector: Cr,
                ignoreClass: br,
                ignoreSelector: kr,
                maskInputOptions: Sr,
                maskInputFn: Rr,
                sampling: Nr,
                userTriggeredOnInput: yr
              } = rr;

              function qr(rr) {
                let Lr = Ot(rr);
                const pr = rr.isTrusted,
                  sr = tr.defaultView;
                if (Lr && sr && !(Lr instanceof sr.HTMLElement)) return;
                const Nr = Lr && Lr.tagName;
                if (Lr && "OPTION" === Nr && (Lr = Hr.parentElement(Lr)), !Lr || !Nr || 0 > Xt.indexOf(Nr) || wt(Lr, Kr, Cr, !0)) return;
                if (Lr.classList.contains(br) || kr && Lr.matches(kr)) return;
                let qr = Lr.value,
                  ar = !1;
                const er = lL(Lr) || "";
                "radio" === er || "checkbox" === er ? ar = Lr.checked : (Sr[Nr.toLowerCase()] || Sr[er]) && (qr = wL({
                  element: Lr,
                  maskInputOptions: Sr,
                  tagName: Nr,
                  type: er,
                  value: qr,
                  maskInputFn: Rr
                })), Br(Lr, yr ? {
                  text: qr,
                  isChecked: ar,
                  userTriggered: pr
                } : {
                  text: qr,
                  isChecked: ar
                });
                const Zr = Lr.name;
                "radio" === er && Zr && ar && tr.querySelectorAll(`input[type="radio"][name="${Zr}"]`).forEach((rr => {
                  if (rr !== Lr) {
                    const Lr = rr.value;
                    Br(rr, yr ? {
                      text: Lr,
                      isChecked: !ar,
                      userTriggered: !1
                    } : {
                      text: Lr,
                      isChecked: !ar
                    })
                  }
                }))
              }

              function Br(rr, tr) {
                const Kr = Mt.get(rr);
                if (!Kr || Kr.text !== tr.text || Kr.isChecked !== tr.isChecked) {
                  Mt.set(rr, tr);
                  const Kr = sr.getId(rr);
                  Pt(Lr)(pr(pr({}, tr), {}, {
                    id: Kr
                  }))
                }
              }
              const ar = ("last" === Nr.input ? ["change"] : ["input", "change"]).map((rr => Kt(rr, Pt(qr), tr))),
                er = tr.defaultView;
              if (!er) return () => {
                ar.forEach((rr => rr()))
              };
              const Zr = er.Object.getOwnPropertyDescriptor(er.HTMLInputElement.prototype, "value");
              return Zr && Zr.set && ar.push(...[
                [er.HTMLInputElement.prototype, "value"],
                [er.HTMLInputElement.prototype, "checked"],
                [er.HTMLSelectElement.prototype, "value"],
                [er.HTMLTextAreaElement.prototype, "value"],
                [er.HTMLSelectElement.prototype, "selectedIndex"],
                [er.HTMLOptionElement.prototype, "selected"]
              ].map((rr => yt(rr[0], rr[1], {
                set() {
                  Pt(qr)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, er)))), Pt((() => {
                kt(ar)
              }))
            }(rr))), Nr("mediaInteraction", (() => function(rr) {
              let {
                mediaInteractionCb: Lr,
                blockClass: tr,
                blockSelector: pr,
                mirror: sr,
                sampling: Kr,
                doc: Cr
              } = rr;
              const br = Pt((rr => Nt(Pt((Kr => {
                  const Cr = Ot(Kr);
                  if (!Cr || wt(Cr, tr, pr, !0)) return;
                  const {
                    currentTime: br,
                    volume: kr,
                    muted: Sr,
                    playbackRate: Rr,
                    loop: Nr
                  } = Cr;
                  Lr({
                    type: rr,
                    id: sr.getId(Cr),
                    currentTime: br,
                    volume: kr,
                    muted: Sr,
                    playbackRate: Rr,
                    loop: Nr
                  })
                })), Kr.media || 500))),
                kr = [Kt("play", br(yr.Play), Cr), Kt("pause", br(yr.Pause), Cr), Kt("seeked", br(yr.Seeked), Cr), Kt("volumechange", br(yr.VolumeChange), Cr), Kt("ratechange", br(yr.RateChange), Cr)];
              return Pt((() => {
                kr.forEach((rr => rr()))
              }))
            }(rr))), rr.recordDOM) {
            const Lr = function(rr) {
              const Lr = new Map,
                tr = new Set;
              let pr = !0;
              const sr = rr => {
                  if (pr) try {
                    rr()
                  } catch (rr) {}
                },
                Kr = rr => {
                  var tr;
                  const pr = Lr.get(rr);
                  if (pr) {
                    for (; null === (tr = pr[0]) || void 0 === tr ? void 0 : tr.ready;) {
                      const rr = pr.shift();
                      (null == rr ? void 0 : rr.emit) && sr(rr.emit)
                    }
                    0 === pr.length && Lr.delete(rr)
                  }
                };
              return {
                queueMutation(rr, tr) {
                  if (!rr) return void sr(tr);
                  const pr = Lr.get(rr);
                  pr ? (pr.push({
                    emit: tr,
                    ready: !0
                  }), Kr(rr)) : sr(tr)
                },
                queuePendingMutation(Cr, br, kr) {
                  if (!pr) return () => {};
                  let Sr = Lr.get(Cr);
                  Sr || (Sr = [], Lr.set(Cr, Sr));
                  const Rr = {
                    emit: br,
                    ready: !1
                  };
                  Sr.push(Rr);
                  let Nr, yr = !1,
                    qr = !1;
                  const Br = () => {
                    yr || qr || (yr = !0, void 0 !== Nr && tr.delete(Nr), Rr.ready = !0, Rr.emit = void 0, Kr(Cr))
                  };
                  try {
                    Nr = rr.setTimeout(Br, 5e3), yr || qr ? rr.clearTimeout(Nr) : tr.add(Nr)
                  } catch (rr) {
                    Br()
                  }
                  return Lr => {
                    !qr && pr && (qr = !0, void 0 !== Nr && (rr.clearTimeout(Nr), tr.delete(Nr)), yr ? Lr && sr(kr) : (Rr.ready = !0, Lr || (Rr.emit = void 0), Kr(Cr)))
                  }
                },
                reset() {
                  pr = !1, tr.forEach((Lr => rr.clearTimeout(Lr))), tr.clear(), Lr.clear()
                }
              }
            }(tr);
            Cr.push(Lr.reset), Nr("styleSheet", (() => function(rr, Lr) {
              let {
                styleSheetRuleCb: tr,
                mirror: pr,
                stylesheetManager: sr
              } = rr, {
                win: Kr,
                mutationQueue: Cr
              } = Lr;
              if (!Kr.CSSStyleSheet || !Kr.CSSStyleSheet.prototype) return () => {};
              const br = Kr.CSSStyleSheet.prototype.insertRule;
              Kr.CSSStyleSheet.prototype.insertRule = new Proxy(br, {
                apply: Pt(((rr, Lr, Kr) => {
                  const [br] = Kr, kr = rr.apply(Lr, Kr);
                  sr.onCssomSheetMutation(Lr);
                  const {
                    id: Sr,
                    styleId: Rr
                  } = mt(Lr, pr, sr.styleMirror);
                  return (Sr && -1 !== Sr || Rr && -1 !== Rr) && Cr.queueMutation(Lr, (() => tr({
                    id: Sr,
                    styleId: Rr,
                    adds: [{
                      rule: br,
                      index: kr
                    }]
                  }))), kr
                }), "host")
              }), Kr.CSSStyleSheet.prototype.addRule = function(rr, Lr) {
                let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Kr.CSSStyleSheet.prototype.insertRule.apply(this, [`${rr} { ${Lr} }`, tr])
              };
              const kr = Kr.CSSStyleSheet.prototype.deleteRule;
              let Sr, Rr;
              Kr.CSSStyleSheet.prototype.deleteRule = new Proxy(kr, {
                apply: Pt(((rr, Lr, Kr) => {
                  const [br] = Kr, kr = rr.apply(Lr, Kr);
                  sr.onCssomSheetMutation(Lr);
                  const {
                    id: Sr,
                    styleId: Rr
                  } = mt(Lr, pr, sr.styleMirror);
                  return (Sr && -1 !== Sr || Rr && -1 !== Rr) && Cr.queueMutation(Lr, (() => tr({
                    id: Sr,
                    styleId: Rr,
                    removes: [{
                      index: br
                    }]
                  }))), kr
                }), "host")
              }), Kr.CSSStyleSheet.prototype.removeRule = function(rr) {
                return Kr.CSSStyleSheet.prototype.deleteRule.apply(this, [rr])
              }, Kr.CSSStyleSheet.prototype.replace && (Sr = Kr.CSSStyleSheet.prototype.replace, Kr.CSSStyleSheet.prototype.replace = new Proxy(Sr, {
                apply: Pt(((rr, Lr, Kr) => {
                  const [br] = Kr, kr = rr.apply(Lr, Kr);
                  try {
                    const rr = null == kr ? void 0 : kr.then;
                    if (Lr.ownerNode || !kr || "function" != typeof rr) return kr;
                    sr.onCssomSheetMutation(Lr);
                    const {
                      id: Kr,
                      styleId: Sr
                    } = mt(Lr, pr, sr.styleMirror);
                    if (!(Kr && -1 !== Kr || Sr && -1 !== Sr)) return kr;
                    const Rr = Cr.queuePendingMutation(Lr, (() => tr({
                      id: Kr,
                      styleId: Sr,
                      replace: br
                    })), (() => {
                      const rr = NL(Lr);
                      null !== rr && tr({
                        id: Kr,
                        styleId: Sr,
                        replace: rr
                      })
                    }));
                    try {
                      rr.call(kr, (() => Rr(!0)), (() => Rr(!1)))
                    } catch (tr) {
                      Rr(!1)
                    }
                  } catch (tr) {}
                  return kr
                }), "host")
              })), Kr.CSSStyleSheet.prototype.replaceSync && (Rr = Kr.CSSStyleSheet.prototype.replaceSync, Kr.CSSStyleSheet.prototype.replaceSync = new Proxy(Rr, {
                apply: Pt(((rr, Lr, Kr) => {
                  const [br] = Kr, kr = rr.apply(Lr, Kr);
                  sr.onCssomSheetMutation(Lr);
                  const {
                    id: Sr,
                    styleId: Rr
                  } = mt(Lr, pr, sr.styleMirror);
                  return (Sr && -1 !== Sr || Rr && -1 !== Rr) && Cr.queueMutation(Lr, (() => tr({
                    id: Sr,
                    styleId: Rr,
                    replaceSync: br
                  }))), kr
                }), "host")
              }));
              const Nr = {};
              Ut("CSSGroupingRule") ? Nr.CSSGroupingRule = Kr.CSSGroupingRule : (Ut("CSSMediaRule") && (Nr.CSSMediaRule = Kr.CSSMediaRule), Ut("CSSConditionRule") && (Nr.CSSConditionRule = Kr.CSSConditionRule), Ut("CSSSupportsRule") && (Nr.CSSSupportsRule = Kr.CSSSupportsRule));
              const yr = {};
              return Object.entries(Nr).forEach((rr => {
                let [Lr, Kr] = rr;
                yr[Lr] = {
                  insertRule: Kr.prototype.insertRule,
                  deleteRule: Kr.prototype.deleteRule
                }, Kr.prototype.insertRule = new Proxy(yr[Lr].insertRule, {
                  apply: Pt(((rr, Lr, Kr) => {
                    const [br] = Kr, kr = rr.apply(Lr, Kr);
                    sr.onCssomSheetMutation(Lr.parentStyleSheet);
                    const {
                      id: Sr,
                      styleId: Rr
                    } = mt(Lr.parentStyleSheet, pr, sr.styleMirror);
                    if (Lr.parentStyleSheet && (Sr && -1 !== Sr || Rr && -1 !== Rr)) {
                      const rr = [...ht(Lr), kr];
                      Cr.queueMutation(Lr.parentStyleSheet, (() => tr({
                        id: Sr,
                        styleId: Rr,
                        adds: [{
                          rule: br,
                          index: rr
                        }]
                      })))
                    }
                    return kr
                  }), "host")
                }), Kr.prototype.deleteRule = new Proxy(yr[Lr].deleteRule, {
                  apply: Pt(((rr, Lr, Kr) => {
                    const [br] = Kr, kr = rr.apply(Lr, Kr);
                    sr.onCssomSheetMutation(Lr.parentStyleSheet);
                    const {
                      id: Sr,
                      styleId: Rr
                    } = mt(Lr.parentStyleSheet, pr, sr.styleMirror);
                    if (Lr.parentStyleSheet && (Sr && -1 !== Sr || Rr && -1 !== Rr)) {
                      const rr = [...ht(Lr), br];
                      Cr.queueMutation(Lr.parentStyleSheet, (() => tr({
                        id: Sr,
                        styleId: Rr,
                        removes: [{
                          index: rr
                        }]
                      })))
                    }
                    return kr
                  }), "host")
                })
              })), Pt((() => {
                Kr.CSSStyleSheet.prototype.insertRule = br, Kr.CSSStyleSheet.prototype.deleteRule = kr, Sr && (Kr.CSSStyleSheet.prototype.replace = Sr), Rr && (Kr.CSSStyleSheet.prototype.replaceSync = Rr), Object.entries(Nr).forEach((rr => {
                  let [Lr, tr] = rr;
                  tr.prototype.insertRule = yr[Lr].insertRule, tr.prototype.deleteRule = yr[Lr].deleteRule
                }))
              }))
            }(rr, {
              win: tr,
              mutationQueue: Lr
            }))), Nr("adoptedStyleSheet", (() => Gt(rr, rr.doc))), Nr("styleDeclaration", (() => function(rr, Lr) {
              let {
                styleDeclarationCb: tr,
                mirror: pr,
                ignoreCSSAttributes: sr,
                stylesheetManager: Kr
              } = rr, {
                win: Cr,
                mutationQueue: br
              } = Lr;
              const kr = Cr.CSSStyleDeclaration.prototype.setProperty;
              Cr.CSSStyleDeclaration.prototype.setProperty = new Proxy(kr, {
                apply: Pt(((rr, Lr, Cr) => {
                  var kr;
                  const [Sr, Rr, Nr] = Cr, yr = rr.apply(Lr, Cr);
                  if (sr.has(Sr)) return yr;
                  const qr = null === (kr = Lr.parentRule) || void 0 === kr ? void 0 : kr.parentStyleSheet;
                  Kr.onCssomSheetMutation(qr);
                  const {
                    id: Br,
                    styleId: ar
                  } = mt(qr, pr, Kr.styleMirror);
                  if (Br && -1 !== Br || ar && -1 !== ar) {
                    const rr = ht(Lr.parentRule);
                    br.queueMutation(qr, (() => tr({
                      id: Br,
                      styleId: ar,
                      set: {
                        property: Sr,
                        value: Rr,
                        priority: Nr
                      },
                      index: rr
                    })))
                  }
                  return yr
                }), "host")
              });
              const Sr = Cr.CSSStyleDeclaration.prototype.removeProperty;
              return Cr.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Sr, {
                apply: Pt(((rr, Lr, Cr) => {
                  var kr;
                  const [Sr] = Cr, Rr = rr.apply(Lr, Cr);
                  if (sr.has(Sr)) return Rr;
                  const Nr = null === (kr = Lr.parentRule) || void 0 === kr ? void 0 : kr.parentStyleSheet;
                  Kr.onCssomSheetMutation(Nr);
                  const {
                    id: yr,
                    styleId: qr
                  } = mt(Nr, pr, Kr.styleMirror);
                  if (yr && -1 !== yr || qr && -1 !== qr) {
                    const rr = ht(Lr.parentRule);
                    br.queueMutation(Nr, (() => tr({
                      id: yr,
                      styleId: qr,
                      remove: {
                        property: Sr
                      },
                      index: rr
                    })))
                  }
                  return Rr
                }), "host")
              }), Pt((() => {
                Cr.CSSStyleDeclaration.prototype.setProperty = kr, Cr.CSSStyleDeclaration.prototype.removeProperty = Sr
              }))
            }(rr, {
              win: tr,
              mutationQueue: Lr
            }))), rr.collectFonts && Nr("font", (() => function(rr) {
              let {
                fontCb: Lr,
                doc: tr
              } = rr;
              const pr = tr.defaultView;
              if (!pr) return () => {};
              const sr = [],
                Kr = new WeakMap,
                Cr = pr.FontFace;
              pr.FontFace = function(rr, Lr, tr) {
                const pr = new Cr(rr, Lr, tr);
                return Kr.set(pr, {
                  family: rr,
                  buffer: "string" != typeof Lr,
                  descriptors: tr,
                  fontSource: "string" == typeof Lr ? Lr : JSON.stringify(Array.from(new Uint8Array(Lr)))
                }), pr
              };
              const br = ur(tr.fonts, "add", (function(rr) {
                return function(tr) {
                  return setTimeout(Pt((() => {
                    const rr = Kr.get(tr);
                    rr && (Lr(rr), Kr.delete(tr))
                  })), 0), rr.apply(this, [tr])
                }
              }));
              return sr.push((() => {
                pr.FontFace = Cr
              })), sr.push(br), Pt((() => {
                sr.forEach((rr => rr()))
              }))
            }(rr)))
          }
          Nr("selection", (() => function(rr) {
            const {
              doc: Lr,
              mirror: tr,
              blockClass: pr,
              blockSelector: sr,
              selectionCb: Kr
            } = rr;
            let Cr = !0;
            const br = Pt((() => {
              const rr = Lr.getSelection();
              if (!rr || Cr && (null == rr ? void 0 : rr.isCollapsed)) return;
              Cr = rr.isCollapsed || !1;
              const br = [],
                kr = rr.rangeCount || 0;
              for (let Lr = 0; kr > Lr; Lr++) {
                const {
                  startContainer: Kr,
                  startOffset: Cr,
                  endContainer: kr,
                  endOffset: Sr
                } = rr.getRangeAt(Lr);
                wt(Kr, pr, sr, !0) || wt(kr, pr, sr, !0) || br.push({
                  start: tr.getId(Kr),
                  startOffset: Cr,
                  end: tr.getId(kr),
                  endOffset: Sr
                })
              }
              Kr({
                Ye: br
              })
            }));
            return br(), Kt("selectionchange", br)
          }(rr))), Nr("customElement", (() => function(rr) {
            let {
              doc: Lr,
              customElementCb: tr
            } = rr;
            const pr = Lr.defaultView;
            return pr && pr.customElements ? ur(pr.customElements, "define", (function(rr) {
              return function(Lr, pr, sr) {
                try {
                  tr({
                    define: {
                      name: Lr
                    }
                  })
                } catch (rr) {
                  console.warn(`Custom element callback failed for ${Lr}`)
                }
                return rr.apply(this, [Lr, pr, sr])
              }
            })) : () => {}
          }(rr)));
          for (const Lr of rr.plugins) Nr(`plugin:${Lr.name}`, (() => Lr.observer(Lr.callback, tr, Lr.options)))
        } catch (rr) {
          try {
            br()
          } catch (rr) {}
          throw rr
        }
        return br
      }

      function zt(rr) {
        return void 0 !== window[rr]
      }

      function Ut(rr) {
        return Boolean(void 0 !== window[rr] && window[rr].prototype && "insertRule" in window[rr].prototype && "deleteRule" in window[rr].prototype)
      }
      var rp = class {
          constructor(rr) {
            sL(this, "generateIdFn", void 0), sL(this, "iframeRemoteIdToLocalIdMap", new WeakMap), sL(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = rr
          }
          getId(rr, Lr, tr, pr) {
            if (0 > Lr) return Lr;
            const sr = tr || this.getRemoteIdToLocalIdMap(rr),
              Kr = pr || this.getLocalIdToRemoteIdMap(rr);
            let Cr = sr.get(Lr);
            return void 0 === Cr && (Cr = this.generateIdFn(), sr.set(Lr, Cr), Kr.set(Cr, Lr)), Cr
          }
          getIds(rr, Lr) {
            const tr = this.getRemoteIdToLocalIdMap(rr),
              pr = this.getLocalIdToRemoteIdMap(rr);
            return Lr.map((Lr => this.getId(rr, Lr, tr, pr)))
          }
          getRemoteId(rr, Lr, tr) {
            var pr;
            return "number" != typeof Lr || 0 > Lr ? Lr : null !== (pr = (tr || this.getLocalIdToRemoteIdMap(rr)).get(Lr)) && void 0 !== pr ? pr : -1
          }
          getRemoteIds(rr, Lr) {
            const tr = this.getLocalIdToRemoteIdMap(rr);
            return Lr.map((Lr => this.getRemoteId(rr, Lr, tr)))
          }
          reset(rr) {
            if (!rr) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(rr), this.iframeLocalIdToRemoteIdMap.delete(rr)
          }
          getRemoteIdToLocalIdMap(rr) {
            let Lr = this.iframeRemoteIdToLocalIdMap.get(rr);
            return Lr || (Lr = new Map, this.iframeRemoteIdToLocalIdMap.set(rr, Lr)), Lr
          }
          getLocalIdToRemoteIdMap(rr) {
            let Lr = this.iframeLocalIdToRemoteIdMap.get(rr);
            return Lr || (Lr = new Map, this.iframeLocalIdToRemoteIdMap.set(rr, Lr)), Lr
          }
        },
        Lp = class {
          constructor(rr) {
            sL(this, "iframes", new WeakMap), sL(this, "crossOriginIframeMap", new WeakMap), sL(this, "crossOriginIframeMirror", new rp(JL)), sL(this, "crossOriginIframeStyleMirror", void 0), sL(this, "crossOriginIframeRootIdMap", new WeakMap), sL(this, "mirror", void 0), sL(this, "mutationCb", void 0), sL(this, "wrappedEmit", void 0), sL(this, "loadListener", void 0), sL(this, "pageHideListener", void 0), sL(this, "stylesheetManager", void 0), sL(this, "recordCrossOriginIframes", void 0), sL(this, "messageHandler", void 0), sL(this, "nestedIframeListeners", new Map), sL(this, "attachedWindows", new WeakMap), sL(this, "attachedDocuments", new WeakMap), sL(this, "attachedIframes", new Map), sL(this, "loadListenerDisposers", new WeakMap), sL(this, "iframeElementsById", new Map), sL(this, "pageHideHandlers", new WeakMap), this.mutationCb = rr.mutationCb, this.wrappedEmit = rr.wrappedEmit, this.stylesheetManager = rr.stylesheetManager, this.recordCrossOriginIframes = rr.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new rp(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = rr.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(rr) {
            this.iframes.set(rr, !0), rr.contentWindow && this.crossOriginIframeMap.set(rr.contentWindow, rr)
          }
          registerLoadListenerDisposer(rr, Lr) {
            let tr = this.loadListenerDisposers.get(rr);
            tr || (tr = new Set, this.loadListenerDisposers.set(rr, tr)), tr.add(Lr);
            const pr = this.mirror.getId(rr); - 1 !== pr && this.iframeElementsById.set(pr, rr)
          }
          getIframeElementById(rr) {
            var Lr, tr, pr;
            return null !== (Lr = null !== (tr = null === (pr = this.attachedIframes.get(rr)) || void 0 === pr ? void 0 : pr.element) && void 0 !== tr ? tr : this.iframeElementsById.get(rr)) && void 0 !== Lr ? Lr : null
          }
          forgetIframeId(rr) {
            this.attachedIframes.delete(rr), this.iframeElementsById.delete(rr)
          }
          disposeLoadListeners(rr) {
            const Lr = this.loadListenerDisposers.get(rr);
            Lr && (Lr.forEach((rr => bt(rr))), this.loadListenerDisposers.delete(rr))
          }
          removePageHideListener(rr) {
            const Lr = this.pageHideHandlers.get(rr);
            Lr && (Lr.forEach((rr => {
              let {
                win: Lr,
                handler: tr
              } = rr;
              Ct(Lr, "pagehide", tr)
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
          trackIframeContent(rr, Lr) {
            const tr = this.mirror.getId(rr);
            return this.attachedIframes.set(tr, {
              element: rr,
              content: Lr
            }), tr
          }
          attachIframe(rr, Lr) {
            var tr;
            const pr = this.trackIframeContent(rr, Lr);
            if (rr.contentDocument) {
              let Lr = this.attachedDocuments.get(rr);
              Lr || (Lr = new Set, this.attachedDocuments.set(rr, Lr)), Lr.add(rr.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: pr,
                nextId: null,
                node: Lr
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const sr = rr.contentWindow;
            if (this.recordCrossOriginIframes && sr && !this.nestedIframeListeners.has(sr)) {
              const Lr = this.handleMessage.bind(this);
              bt((() => {
                sr.addEventListener("message", Lr), this.nestedIframeListeners.set(sr, Lr);
                let tr = this.attachedWindows.get(rr);
                tr || (tr = new Set, this.attachedWindows.set(rr, tr)), tr.add(sr)
              }))
            }
            bt((() => {
              const Lr = rr.contentWindow;
              if (!Lr) return;
              let tr = this.pageHideHandlers.get(rr);
              if (tr)
                for (const rr of tr)
                  if (rr.win === Lr) return;
              const pr = () => {
                var Lr;
                null === (Lr = this.pageHideListener) || void 0 === Lr || Lr.call(this, rr), rr.contentDocument && this.mirror.removeNodeFromMap(rr.contentDocument)
              };
              Lr.addEventListener("pagehide", pr), tr || (tr = new Set, this.pageHideHandlers.set(rr, tr)), tr.add({
                win: Lr,
                handler: pr
              })
            })), null === (tr = this.loadListener) || void 0 === tr || tr.call(this, rr), rr.contentDocument && rr.contentDocument.adoptedStyleSheets && rr.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(rr.contentDocument.adoptedStyleSheets, this.mirror.getId(rr.contentDocument))
          }
          handleMessage(rr) {
            const Lr = rr;
            if ("rrweb" !== Lr.data.type || Lr.origin !== Lr.data.origin) return;
            if (!rr.source) return;
            const tr = this.crossOriginIframeMap.get(rr.source);
            if (!tr) return;
            const pr = this.transformCrossOriginEvent(tr, Lr.data.event);
            pr && this.wrappedEmit(pr, Lr.data.isCheckout)
          }
          transformCrossOriginEvent(rr, Lr) {
            switch (Lr.type) {
              case br.FullSnapshot: {
                this.crossOriginIframeMirror.reset(rr), this.crossOriginIframeStyleMirror.reset(rr), this.replaceIdOnNode(Lr.data.node, rr);
                const tr = Lr.data.node.id;
                return this.crossOriginIframeRootIdMap.set(rr, tr), this.patchRootIdOnNode(Lr.data.node, tr), this.trackIframeContent(rr, Lr.data.node), {
                  timestamp: Lr.timestamp,
                  type: br.IncrementalSnapshot,
                  data: {
                    source: kr.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(rr),
                      nextId: null,
                      node: Lr.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case br.Meta:
              case br.Load:
              case br.DomContentLoaded:
                return !1;
              case br.Plugin:
                return Lr;
              case br.Custom:
                return this.replaceIds(Lr.data.payload, rr, ["id", "parentId", "previousId", "nextId"]), Lr;
              case br.IncrementalSnapshot:
                switch (Lr.data.source) {
                  case kr.Mutation:
                    return Lr.data.adds.forEach((Lr => {
                      this.replaceIds(Lr, rr, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Lr.node, rr);
                      const tr = this.crossOriginIframeRootIdMap.get(rr);
                      tr && this.patchRootIdOnNode(Lr.node, tr)
                    })), Lr.data.removes.forEach((Lr => {
                      this.replaceIds(Lr, rr, ["parentId", "id"])
                    })), Lr.data.attributes.forEach((Lr => {
                      this.replaceIds(Lr, rr, ["id"])
                    })), Lr.data.texts.forEach((Lr => {
                      this.replaceIds(Lr, rr, ["id"])
                    })), Lr;
                  case kr.Drag:
                  case kr.TouchMove:
                  case kr.MouseMove:
                    return Lr.data.positions.forEach((Lr => {
                      this.replaceIds(Lr, rr, ["id"])
                    })), Lr;
                  case kr.ViewportResize:
                    return !1;
                  case kr.MediaInteraction:
                  case kr.MouseInteraction:
                  case kr.Scroll:
                  case kr.CanvasMutation:
                  case kr.Input:
                    return this.replaceIds(Lr.data, rr, ["id"]), Lr;
                  case kr.StyleSheetRule:
                  case kr.StyleDeclaration:
                    return this.replaceIds(Lr.data, rr, ["id"]), this.replaceStyleIds(Lr.data, rr, ["styleId"]), Lr;
                  case kr.Font:
                    return Lr;
                  case kr.Selection:
                    return Lr.data.Ye.forEach((Lr => {
                      this.replaceIds(Lr, rr, ["start", "end"])
                    })), Lr;
                  case kr.AdoptedStyleSheet:
                    var tr;
                    return this.replaceIds(Lr.data, rr, ["id"]), this.replaceStyleIds(Lr.data, rr, ["styleIds"]), null === (tr = Lr.data.styles) || void 0 === tr || tr.forEach((Lr => {
                      this.replaceStyleIds(Lr, rr, ["styleId"])
                    })), Lr
                }
            }
            return !1
          }
          replace(rr, Lr, tr, pr) {
            for (const sr of pr)(Array.isArray(Lr[sr]) || "number" == typeof Lr[sr]) && (Lr[sr] = Array.isArray(Lr[sr]) ? rr.getIds(tr, Lr[sr]) : rr.getId(tr, Lr[sr]));
            return Lr
          }
          replaceIds(rr, Lr, tr) {
            return this.replace(this.crossOriginIframeMirror, rr, Lr, tr)
          }
          replaceStyleIds(rr, Lr, tr) {
            return this.replace(this.crossOriginIframeStyleMirror, rr, Lr, tr)
          }
          replaceIdOnNode(rr, Lr) {
            this.replaceIds(rr, Lr, ["id", "rootId"]), "childNodes" in rr && rr.childNodes.forEach((rr => {
              this.replaceIdOnNode(rr, Lr)
            }))
          }
          patchRootIdOnNode(rr, Lr) {
            rr.type === qr.Document || rr.rootId || (rr.rootId = Lr), "childNodes" in rr && rr.childNodes.forEach((rr => {
              this.patchRootIdOnNode(rr, Lr)
            }))
          }
          removeIframeById(rr) {
            const Lr = this.attachedIframes.get(rr),
              tr = (null == Lr ? void 0 : Lr.element) || this.iframeElementsById.get(rr) || this.mirror.cKr(rr);
            if (this.iframeElementsById.delete(rr), tr) {
              const rr = tr.contentWindow,
                Lr = this.attachedWindows.get(tr);
              Lr && (Lr.forEach((rr => {
                const Lr = this.nestedIframeListeners.get(rr);
                Lr && (Ct(rr, "message", Lr), this.nestedIframeListeners.delete(rr)), this.crossOriginIframeMap.delete(rr)
              })), this.attachedWindows.delete(tr)), rr && this.nestedIframeListeners.has(rr) && (Ct(rr, "message", this.nestedIframeListeners.get(rr)), this.nestedIframeListeners.delete(rr)), rr && this.crossOriginIframeMap.delete(rr), this.iframes.delete(tr), this.disposeLoadListeners(tr), this.removePageHideListener(tr);
              const pr = this.attachedDocuments.get(tr);
              pr && (pr.forEach((rr => {
                bt((() => this.mirror.removeNodeFromMap(rr)))
              })), bt((() => It(tr, pr))), this.attachedDocuments.delete(tr))
            }
            Lr && this.attachedIframes.delete(rr)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const rr = [];
            this.attachedIframes.forEach(((Lr, tr) => {
              this.mirror.has(tr) || rr.push(tr)
            })), rr.forEach((rr => this.removeIframeById(rr)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((rr, Lr) => {
              let {
                content: tr
              } = rr;
              this.mirror.has(Lr) ? this.mutationCb({
                adds: [{
                  parentId: Lr,
                  nextId: null,
                  node: tr
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Lr)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Ct(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((rr, Lr) => {
              Ct(Lr, "message", rr)
            })), this.nestedIframeListeners.clear();
            const rr = new Set;
            this.iframeElementsById.forEach((Lr => rr.add(Lr))), this.attachedIframes.forEach((Lr => {
              let {
                element: tr
              } = Lr;
              return rr.add(tr)
            })), rr.forEach((rr => {
              this.disposeLoadListeners(rr), this.removePageHideListener(rr)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        tp = class {
          constructor(rr) {
            sL(this, "shadowDoms", new WeakSet), sL(this, "mutationCb", void 0), sL(this, "scrollCb", void 0), sL(this, "bypassOptions", void 0), sL(this, "mirror", void 0), sL(this, "restoreHandlers", []), this.mutationCb = rr.mutationCb, this.scrollCb = rr.scrollCb, this.bypassOptions = rr.bypassOptions, this.mirror = rr.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(rr, Lr) {
            var tr, sr;
            if (!bL(rr)) return;
            if (this.shadowDoms.has(rr)) return;
            this.shadowDoms.add(rr);
            const Kr = null !== (tr = null === (sr = Hr.host(rr)) || void 0 === sr ? void 0 : sr.ownerDocument) && void 0 !== tr ? tr : Lr,
              {
                observer: Cr,
                buffer: br
              } = At(pr(pr({}, this.bypassOptions), {}, {
                doc: Kr,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), rr);
            this.restoreHandlers.push({
              doc: Kr,
              handler() {
                Cr.disconnect(), br.destroy(), br.releaseCanvasManager();
                const rr = ot.indexOf(br); - 1 !== rr && ot.splice(rr, 1)
              }
            }), this.restoreHandlers.push({
              doc: Kr,
              handler: dt(pr(pr({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: rr,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              rr.adoptedStyleSheets && rr.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(rr.adoptedStyleSheets, this.mirror.getId(Hr.host(rr))), this.restoreHandlers.push({
                doc: Kr,
                handler: Gt({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, rr)
              })
            }), 0)
          }
          observeAttachShadow(rr) {
            bt((() => {
              const Lr = rr.contentWindow,
                tr = rr.contentDocument;
              Lr && tr && this.patchAttachShadow(Lr.Element, tr)
            }))
          }
          patchAttachShadow(rr, Lr) {
            const tr = this;
            this.restoreHandlers.push({
              doc: Lr,
              handler: ur(rr.prototype, "attachShadow", (function(rr) {
                return function(pr) {
                  const sr = rr.call(this, pr),
                    Kr = Hr.shadowRoot(this);
                  return Kr && Et(this) && tr.addShadowRoot(Kr, Lr), sr
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((rr => {
              let {
                handler: Lr
              } = rr;
              try {
                Lr()
              } catch (Lr) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(rr) {
            const Lr = [];
            for (const tr of this.restoreHandlers)
              if (tr.doc === rr) try {
                tr.handler()
              } catch (rr) {} else Lr.push(tr);
            this.restoreHandlers = Lr
          }
        },
        pp = "skip-frame";

      function sp(rr) {
        if ("object" != typeof rr || null === rr) return !1;
        const {
          x: Lr,
          y: tr,
          width: pr,
          height: sr
        } = rr;
        return Number.isFinite(Lr) && Number.isFinite(tr) && Number.isFinite(pr) && Number.isFinite(sr) && pr >= 0 && sr >= 0
      }
      for (var Kp = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Cp = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), bp = 0; 64 > bp; bp++) Cp[Kp.charCodeAt(bp)] = bp;
      var kp = function(rr) {
          var Lr, tr = new Uint8Array(rr),
            pr = tr.length,
            sr = "";
          for (Lr = 0; pr > Lr; Lr += 3) sr += Kp[tr[Lr] >> 2], sr += Kp[(3 & tr[Lr]) << 4 | tr[Lr + 1] >> 4], sr += Kp[(15 & tr[Lr + 1]) << 2 | tr[Lr + 2] >> 6], sr += Kp[63 & tr[Lr + 2]];
          return pr % 3 == 2 ? sr = sr.substring(0, sr.length - 1) + "=" : pr % 3 == 1 && (sr = sr.substring(0, sr.length - 2) + "=="), sr
        },
        Sp = !1,
        Rp = new Map,
        Np = (rr, Lr, tr) => {
          if (!rr || !Bp(rr, Lr) && "object" != typeof rr) return;
          const pr = function(rr, Lr) {
            let tr = Rp.get(rr);
            return tr || (tr = new Map, Rp.set(rr, tr)), tr.has(Lr) || tr.set(Lr, []), tr.get(Lr)
          }(tr, rr.constructor.name);
          let sr = pr.indexOf(rr);
          return -1 === sr && (sr = pr.length, pr.push(rr)), sr
        };

      function yp(rr, Lr, tr, pr) {
        if (rr instanceof Array) return rr.map((rr => yp(rr, Lr, tr, pr)));
        if (null === rr) return rr;
        if (rr instanceof Float32Array || rr instanceof Float64Array || rr instanceof Int32Array || rr instanceof Uint32Array || rr instanceof Uint8Array || rr instanceof Uint16Array || rr instanceof Int16Array || rr instanceof Int8Array || rr instanceof Uint8ClampedArray) return {
          rr_type: rr.constructor.name,
          args: [Object.values(rr)]
        };
        if (rr instanceof ArrayBuffer) return {
          rr_type: rr.constructor.name,
          base64: kp(rr)
        };
        if (rr instanceof DataView) return {
          rr_type: rr.constructor.name,
          args: [yp(rr.buffer, Lr, tr, pr), rr.byteOffset, rr.byteLength]
        };
        if (rr instanceof HTMLImageElement) {
          const Lr = rr.constructor.name,
            {
              src: tr
            } = rr;
          return {
            rr_type: Lr,
            src: tr
          }
        }
        if (rr instanceof HTMLCanvasElement) {
          const Lr = "HTMLImageElement";
          let tr;
          try {
            tr = rr.toDataURL(pr.type, pr.quality)
          } catch (rr) {
            throw function(rr) {
              "SecurityError" === (null == rr ? void 0 : rr.name) ? Sp || (Sp = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", rr)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", rr)
            }(rr), rr
          }
          return {
            rr_type: Lr,
            src: tr
          }
        }
        return rr instanceof ImageData ? {
          rr_type: rr.constructor.name,
          args: [yp(rr.data, Lr, tr, pr), rr.width, rr.height]
        } : Bp(rr, Lr) || "object" == typeof rr ? {
          rr_type: rr.constructor.name,
          index: Np(rr, Lr, tr)
        } : rr
      }
      var qp = (rr, Lr, tr, pr) => rr.map((rr => yp(rr, Lr, tr, pr))),
        Bp = (rr, Lr) => {
          const tr = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((rr => "function" == typeof Lr[rr]));
          return Boolean(tr.find((tr => rr instanceof Lr[tr])))
        },
        ap = ["webgl", "webgl2"];

      function ep(rr) {
        return "nodeType" in rr
      }

      function Zp(rr, Lr, tr, sr) {
        const Kr = [];
        try {
          if (sr) {
            const sr = function(rr, Lr, tr) {
              const sr = rr.GPUCanvasContext;
              if ((null == sr ? void 0 : sr.prototype) && "function" == typeof sr.prototype.configure) return ur(sr.prototype, "configure", (function(sr) {
                return function(Kr) {
                  const Cr = function(rr) {
                    const {
                      canvas: Lr
                    } = rr;
                    return Lr && "object" == typeof Lr ? Lr : null
                  }(this);
                  if (!Cr || ep(Cr) && wt(Cr, Lr, tr, !0)) return sr.call(this, Kr);
                  ep(Cr) && !("__context" in Cr) && (Cr.__context = "webgpu");
                  const br = function(rr) {
                    const Lr = rr.GPUTextureUsage;
                    return Lr ? Lr.COPY_SRC | Lr.RENDER_ATTACHMENT : null
                  }(rr);
                  return sr.call(this, null !== br && Kr ? pr(pr({}, Kr), {}, {
                    usage: "number" == typeof Kr.usage ? Kr.usage | br : br
                  }) : Kr)
                }
              }))
            }(rr, Lr, tr);
            sr && Kr.push(sr)
          }
          const Cr = ur(rr.HTMLCanvasElement.prototype, "getContext", (function(rr) {
            return function(pr) {
              const Kr = function(rr) {
                return "experimental-webgl" === rr ? "webgl" : rr
              }(pr);
              for (var Cr = arguments.length, br = new Array(Cr > 1 ? Cr - 1 : 0), kr = 1; kr < Cr; kr++) br[kr - 1] = arguments[kr];
              if (!wt(this, Lr, tr, !0) && ("__context" in this || (this.__context = Kr), sr && ap.includes(Kr)))
                if (br[0] && "object" == typeof br[0]) {
                  const rr = br[0];
                  rr.preserveDrawingBuffer || (rr.preserveDrawingBuffer = !0)
                } else br.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return rr.apply(this, [pr, ...br])
            }
          }));
          Kr.push(Cr)
        } catch (rr) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Kr.forEach((rr => rr()))
        }
      }

      function vp(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = [],
          kr = Object.getOwnPropertyNames(rr);
        for (const Sr of kr)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Sr)) try {
            if ("function" != typeof rr[Sr]) continue;
            const kr = ur(rr, Sr, (function(rr) {
              return function() {
                for (var br = arguments.length, kr = new Array(br), Rr = 0; Rr < br; Rr++) kr[Rr] = arguments[Rr];
                const Nr = rr.apply(this, kr);
                if (Np(Nr, Kr, this), this.canvas && "tagName" in this.canvas && !wt(this.canvas, pr, sr, !0)) {
                  let pr;
                  try {
                    pr = qp(kr, Kr, this, Cr)
                  } catch (rr) {}
                  pr && tr(this.canvas, {
                    type: Lr,
                    property: Sr,
                    args: pr
                  })
                }
                return Nr
              }
            }));
            br.push(kr)
          } catch (Kr) {
            const Cr = yt(rr, Sr, {
              set(rr) {
                this.canvas && "tagName" in this.canvas && !wt(this.canvas, pr, sr, !0) && tr(this.canvas, {
                  type: Lr,
                  property: Sr,
                  args: [rr],
                  setter: !0
                })
              }
            });
            br.push(Cr)
          }
        return br
      }
      var wp = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        xp = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", wp], {
          type: "text/javascript;charset=utf-8"
        });

      function jp(rr) {
        let Lr;
        try {
          if (Lr = xp && (self.URL || self.webkitURL).createObjectURL(xp), !Lr) throw "";
          const tr = new Worker(Lr, {
            name: null == rr ? void 0 : rr.name
          });
          return tr.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Lr)
          })), tr
        } catch (Lr) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(wp), {
            name: null == rr ? void 0 : rr.name
          })
        }
      }
      var gp = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function cp(rr) {
        for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
        console.warn(`[replay] canvas capture: ${rr}`, ...tr)
      }
      var lp, fp, Hp, Ep = class {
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
            sL(this, "pendingCanvasMutations", new Map), sL(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), sL(this, "mirror", void 0), sL(this, "mutationCb", void 0), sL(this, "resetObservers", void 0), sL(this, "frozen", !1), sL(this, "locked", !1), sL(this, "rafIdTimestamp", null), sL(this, "rafIdFlush", null), sL(this, "refCount", 0), sL(this, "torndown", !1), sL(this, "resetFrameDedup", null), sL(this, "processMutation", ((rr, Lr) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(rr) || this.pendingCanvasMutations.set(rr, []), this.pendingCanvasMutations.get(rr).push(Lr)
            }));
            const {
              sampling: Lr = "all",
              win: tr,
              blockClass: pr,
              blockSelector: sr,
              recordCanvas: Kr,
              dataURLOptions: Cr,
              resolutionScale: br,
              canvasMasking: kr
            } = rr;
            this.mutationCb = rr.mutationCb, this.mirror = rr.mirror, Kr && "all" === Lr && this.initCanvasMutationObserver(tr, pr, sr, Cr), Kr && "number" == typeof Lr && this.initCanvasFPSObserver(Lr, tr, pr, sr, {
              dataURLOptions: Cr,
              resolutionScale: br,
              canvasMasking: kr
            })
          }
          initCanvasFPSObserver(rr, Lr, tr, pr, sr) {
            var Cr = this;
            if (!("OffscreenCanvas" in Lr)) return void cp("disabled because this browser does not support OffscreenCanvas");
            const br = "number" == typeof sr.resolutionScale && Number.isFinite(sr.resolutionScale) ? Math.min(1, Math.max(.1, sr.resolutionScale)) : 1,
              kr = Zp(Lr, tr, pr, !0),
              Sr = new Map;
            let Rr;
            try {
              Rr = new jp
            } catch (rr) {
              return cp(`disabled because the encode worker did not start. ${gp}`, rr), void kr()
            }
            let yr = !1;
            Rr.onerror = rr => {
              var Lr;
              yr = !0, cp(`stopped because the encode worker failed. ${gp}`, rr), cancelAnimationFrame(er), null === (Lr = Rr.terminate) || void 0 === Lr || Lr.call(Rr), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Rr.postMessage({
                resetFrameDedup: !0
              })
            }, Rr.onmessage = rr => {
              const {
                id: Lr
              } = rr.data;
              if (Sr.set(Lr, !1), !("base64" in rr.data)) return;
              const {
                base64: tr,
                type: pr,
                displayWidth: sr,
                displayHeight: Kr
              } = rr.data;
              this.mutationCb({
                id: Lr,
                type: Nr["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, sr, Kr]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: tr
                      }],
                      type: pr
                    }]
                  }, 0, 0, sr, Kr]
                }],
                displayWidth: sr,
                displayHeight: Kr
              })
            };
            let qr = !1,
              Br = !1;
            const ar = 1e3 / rr;
            let er, Zr = 0;
            const vr = rr => {
              var kr;
              yr || (Zr && ar > rr - Zr || (Zr = rr, (() => {
                const rr = [],
                  sr = Lr => {
                    try {
                      Lr.querySelectorAll("canvas").forEach((Lr => {
                        wt(Lr, tr, pr, !0) || rr.push(Lr)
                      })), Lr.querySelectorAll("*").forEach((rr => {
                        rr.shadowRoot && sr(rr.shadowRoot)
                      }))
                    } catch (rr) {}
                  };
                return sr(Lr.document), rr
              })().forEach((kr = Kr((function*(rr) {
                const Lr = Cr.mirror.getId(rr);
                if (-1 !== Lr && !Sr.get(Lr) && 0 !== rr.width && 0 !== rr.height) {
                  Sr.set(Lr, !0);
                  try {
                    if (["webgl", "webgl2"].includes(rr.__context)) {
                      var tr, pr;
                      const sr = rr.getContext(rr.__context);
                      if (null == sr || null === (tr = sr.isContextLost) || void 0 === tr ? void 0 : tr.call(sr)) return void Sr.set(Lr, !1);
                      !1 === (null == sr || null === (pr = sr.getContextAttributes()) || void 0 === pr ? void 0 : pr.preserveDrawingBuffer) && sr.clear(sr.COLOR_BUFFER_BIT)
                    }
                    const Kr = rr.clientWidth || rr.width,
                      Cr = rr.clientHeight || rr.height,
                      kr = Math.max(1, Math.round(Kr * br)),
                      Nr = Math.max(1, Math.round(Cr * br)),
                      yr = function(rr, Lr, tr, pr, sr, Kr) {
                        if (!rr || "function" != typeof rr.regionsFn) return;
                        let Cr;
                        try {
                          Cr = rr.regionsFn(Lr)
                        } catch (rr) {
                          return pp
                        }
                        if (void 0 === Cr) return;
                        if (!Array.isArray(Cr) || !Cr.every(sp)) return pp;
                        const br = tr / sr,
                          kr = pr / Kr;
                        return Cr.filter((rr => rr.width > 0 && rr.height > 0)).map((rr => {
                          const Lr = Math.floor(rr.x * br),
                            tr = Math.floor(rr.y * kr);
                          return {
                            x: Lr,
                            y: tr,
                            width: Math.ceil((rr.x + rr.width) * br) - Lr,
                            height: Math.ceil((rr.y + rr.height) * kr) - tr
                          }
                        }))
                      }(sr.canvasMasking, rr, kr, Nr, Kr, Cr);
                    if ("skip-frame" === yr) return qr || (qr = !0, cp("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Sr.set(Lr, !1);
                    const Br = yield createImageBitmap(rr, 1 > br ? {
                      resizeWidth: kr,
                      resizeHeight: Nr,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: kr,
                      resizeHeight: Nr
                    });
                    Rr.postMessage({
                      id: Lr,
                      bitmap: Br,
                      width: kr,
                      height: Nr,
                      displayWidth: Kr,
                      displayHeight: Cr,
                      dataURLOptions: sr.dataURLOptions,
                      maskRegions: yr
                    }, [Br])
                  } catch (rr) {
                    Br || (Br = !0, cp("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", rr)), Sr.set(Lr, !1)
                  }
                }
              })), function(rr) {
                return kr.apply(this, arguments)
              }))), er = requestAnimationFrame(vr))
            };
            er = requestAnimationFrame(vr), this.resetObservers = () => {
              var rr;
              kr(), cancelAnimationFrame(er), null === (rr = Rr.terminate) || void 0 === rr || rr.call(Rr), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(rr, Lr, tr, pr) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const sr = Zp(rr, Lr, tr, !1),
              Kr = function(rr, Lr, tr, pr, sr) {
                const Kr = [],
                  Cr = Object.getOwnPropertyNames(Lr.CanvasRenderingContext2D.prototype);
                for (const br of Cr) try {
                  if ("function" != typeof Lr.CanvasRenderingContext2D.prototype[br]) continue;
                  const Cr = ur(Lr.CanvasRenderingContext2D.prototype, br, (function(Kr) {
                    return function() {
                      for (var Cr = arguments.length, kr = new Array(Cr), Sr = 0; Sr < Cr; Sr++) kr[Sr] = arguments[Sr];
                      return wt(this.canvas, tr, pr, !0) || setTimeout((() => {
                        let tr;
                        try {
                          tr = qp(kr, Lr, this, sr)
                        } catch (rr) {
                          return
                        }
                        rr(this.canvas, {
                          type: Nr["2D"],
                          property: br,
                          args: tr
                        })
                      }), 0), Kr.apply(this, kr)
                    }
                  }));
                  Kr.push(Cr)
                } catch (sr) {
                  const Cr = yt(Lr.CanvasRenderingContext2D.prototype, br, {
                    set(Lr) {
                      wt(this.canvas, tr, pr, !0) || rr(this.canvas, {
                        type: Nr["2D"],
                        property: br,
                        args: [Lr],
                        setter: !0
                      })
                    }
                  });
                  Kr.push(Cr)
                }
                return () => {
                  Kr.forEach((rr => rr()))
                }
              }(this.processMutation.bind(this), rr, Lr, tr, pr),
              Cr = function(rr, Lr, tr, pr, sr) {
                const Kr = [];
                return void 0 !== Lr.WebGLRenderingContext && Kr.push(...vp(Lr.WebGLRenderingContext.prototype, Nr.WebGL, rr, tr, pr, Lr, sr)), void 0 !== Lr.WebGL2RenderingContext && Kr.push(...vp(Lr.WebGL2RenderingContext.prototype, Nr.WebGL2, rr, tr, pr, Lr, sr)), () => {
                  Kr.forEach((rr => rr()))
                }
              }(this.processMutation.bind(this), rr, Lr, tr, pr);
            this.resetObservers = () => {
              sr(), Kr(), Cr()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const rr = Lr => {
              this.rafStamps.latestId = Lr, this.rafIdTimestamp = requestAnimationFrame(rr)
            };
            this.rafIdTimestamp = requestAnimationFrame(rr)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((rr, Lr) => {
              const tr = this.mirror.getId(Lr);
              this.flushPendingCanvasMutationFor(Lr, tr)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(rr, Lr) {
            if (this.frozen || this.locked) return;
            const tr = this.pendingCanvasMutations.get(rr);
            if (!tr || -1 === Lr) return;
            const pr = tr.map((rr => function(rr, Lr) {
                if (null == rr) return {};
                var tr, pr, sr = function(rr, Lr) {
                  if (null == rr) return {};
                  var tr = {};
                  for (var pr in rr)
                    if ({}.hasOwnProperty.call(rr, pr)) {
                      if (Lr.includes(pr)) continue;
                      tr[pr] = rr[pr]
                    } return tr
                }(rr, Lr);
                if (Object.getOwnPropertySymbols) {
                  var Kr = Object.getOwnPropertySymbols(rr);
                  for (pr = 0; Kr.length > pr; pr++) Lr.includes(tr = Kr[pr]) || {}.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
                }
                return sr
              }(rr, Cr))),
              {
                type: sr
              } = tr[0];
            this.mutationCb({
              id: Lr,
              type: sr,
              commands: pr
            }), this.pendingCanvasMutations.delete(rr)
          }
        },
        Yp = class {
          constructor(rr) {
            var Lr;
            sL(this, "trackedLinkElements", new WeakSet), sL(this, "pendingDeferredSheets", new Set), sL(this, "mutationCb", void 0), sL(this, "adoptedStyleSheetCb", void 0), sL(this, "maskAllElementAttributes", void 0), sL(this, "maskAttributeFn", void 0), sL(this, "styleMirror", new ut), this.mutationCb = rr.mutationCb, this.adoptedStyleSheetCb = rr.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Lr = rr.maskAllElementAttributes) && void 0 !== Lr && Lr, this.maskAttributeFn = rr.maskAttributeFn
          }
          attachLinkElement(rr, Lr) {
            "_cssText" in Lr.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Lr.id,
                attributes: Lr.attributes
              }]
            }), this.trackLinkElement(rr)
          }
          beginDeferredLinkInlining(rr, Lr) {
            if (-1 === Lr || !rr.isConnected) return null;
            let tr = null,
              pr = null;
            try {
              pr = rr.sheet, pr && (tr = function(rr) {
                const Lr = [];
                let tr = !1,
                  pr = null;
                const sr = new Map;

                function Kr(rr) {
                  const sr = Lr.pop();
                  if ("group" === sr.kind) {
                    if (null === rr) {
                      for (; Lr.length > 0 && "group" === Lr[Lr.length - 1].kind;) Lr.pop();
                      return void Kr(null)
                    }
                    const tr = Lr[Lr.length - 1];
                    return tr.parts.push(rr), void(tr.index += 1)
                  }
                  if (!sr.importRule) return tr = !0, void(pr = rr);
                  Cr(Lr[Lr.length - 1], sr.importRule, rr)
                }

                function Cr(rr, Lr, tr) {
                  try {
                    let sr;
                    try {
                      sr = tr || SL(Lr)
                    } catch (rr) {
                      sr = Lr.cssText
                    }
                    try {
                      var pr;
                      sr && (null === (pr = Lr.styleSheet) || void 0 === pr ? void 0 : pr.href) && (sr = YL(sr, Lr.styleSheet.href))
                    } catch (rr) {}
                    sr && rr.parts.push(sr), rr.index += 1
                  } catch (rr) {
                    Kr(null)
                  }
                }

                function br(rr) {
                  const tr = rr.rules[rr.index];
                  if ("sheet" === rr.kind && BL(tr)) {
                    const pr = sr.get(tr);
                    return null === pr ? (rr.parts.push(tr.cssText), void(rr.index += 1)) : pr ? void Lr.push({
                      kind: "sheet",
                      sheet: pr.sheet,
                      rules: pr.rules,
                      sheetHref: pr.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: tr
                    }) : void Cr(rr, tr, null)
                  }
                  if (function(rr, tr) {
                      try {
                        const pr = function(rr) {
                          const Lr = rr;
                          if (!Lr.cssRules || 0 === Lr.cssRules.length) return null;
                          if (Lr.media && "string" == typeof Lr.media.mediaText) return `@media ${Lr.media.mediaText} {`;
                          if (aL(rr)) {
                            if ("number" == typeof Lr.type && 1 !== Lr.type) return null;
                            const tr = Lr.style ? Lr.style.cssText : "";
                            return `${rr.selectorText} {${tr?" "+tr:""}`
                          }
                          if ("containerName" in Lr) return "string" != typeof Lr.containerQuery || Lr.containerName && !eL.test(Lr.containerName) ? null : `@container ${Lr.containerName?`${Lr.containerName} `:""}${Lr.containerQuery} {`;
                          if ("string" == typeof Lr.conditionText) {
                            let pr = "";
                            try {
                              var tr;
                              pr = (null === (tr = rr.constructor) || void 0 === tr ? void 0 : tr.name) || ""
                            } catch (rr) {
                              return null
                            }
                            return "" === pr || "Object" === pr || "CSSSupportsRule" === pr ? `@supports ${Lr.conditionText} {` : null
                          }
                          return "string" == typeof Lr.name ? "keyText" in Lr.cssRules[0] ? eL.test(Lr.name) ? `@keyframes ${Lr.name} {` : null : "" === Lr.name ? "@layer {" : ZL.test(Lr.name) ? `@layer ${Lr.name} {` : null : null
                        }(rr);
                        if (null === pr) return !1;
                        const sr = tr.sheetHref;
                        return Lr.push({
                          kind: "group",
                          rules: Array.from(rr.cssRules),
                          sheetHref: sr,
                          index: 0,
                          parts: [],
                          prelude: sr ? YL(pr, sr) : pr,
                          fixColons: "sheet" === tr.kind && aL(rr) && rr.selectorText.includes(":")
                        }), !0
                      } catch (rr) {
                        return !1
                      }
                    }(tr, rr)) return;
                  let pr = tr.cssText;
                  "sheet" === rr.kind && aL(tr) && tr.selectorText.includes(":") && (pr = qL(pr)), rr.parts.push(rr.sheetHref ? YL(pr, rr.sheetHref) : pr), rr.index += 1
                }
                return function(rr) {
                  try {
                    const tr = rr.rules || rr.cssRules;
                    if (!tr) return !1;
                    Qr(tr);
                    let pr = rr.href;
                    !pr && rr.ownerNode && (pr = rr.ownerNode.baseURI);
                    const Kr = Array.from(tr);
                    return Lr.push({
                        kind: "sheet",
                        sheet: rr,
                        rules: Kr,
                        sheetHref: pr,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(rr, Lr) {
                        const tr = [{
                          sheet: Lr,
                          rules: rr,
                          index: 0
                        }];
                        for (; tr.length > 0;) {
                          const Lr = tr[tr.length - 1];
                          if (Lr.index >= Lr.rules.length) {
                            tr.pop();
                            continue
                          }
                          const pr = Lr.rules[Lr.index];
                          if (Lr.index += 1, !BL(pr) || sr.has(pr)) continue;
                          let Kr = null;
                          try {
                            Kr = pr.styleSheet
                          } catch (rr) {
                            sr.set(pr, null);
                            continue
                          }
                          if (Kr && !tr.some((rr => rr.sheet === Kr))) try {
                            const rr = Kr.rules || Kr.cssRules;
                            if (!rr) continue;
                            Qr(rr);
                            let Lr = Kr.href;
                            !Lr && Kr.ownerNode && (Lr = Kr.ownerNode.baseURI);
                            const Cr = Array.from(rr);
                            sr.set(pr, {
                              sheet: Kr,
                              rules: Cr,
                              sheetHref: Lr
                            }), tr.push({
                              sheet: Kr,
                              rules: Cr,
                              index: 0
                            })
                          } catch (rr) {}
                        }
                      }(Kr, rr), !0
                  } catch (rr) {
                    return !1
                  }
                }(rr) || (tr = !0), {
                  advance(rr) {
                    if (tr) return !0;
                    const sr = Er();
                    let Cr = rr > 0 ? rr : 1;
                    try {
                      for (; !tr && Cr > 0;) {
                        const tr = Lr[Lr.length - 1];
                        if (tr.index >= tr.rules.length) {
                          let Lr = null;
                          try {
                            if ("group" === tr.kind) {
                              const rr = tr.prelude + tr.parts.join("") + "}";
                              Lr = tr.fixColons ? qL(rr) : rr
                            } else Lr = kL(tr.parts.join(""))
                          } catch (rr) {}
                          Kr(Lr)
                        } else {
                          Cr -= 1;
                          try {
                            br(tr)
                          } catch (rr) {
                            Kr(null)
                          }
                        }
                      }
                    } catch (rr) {
                      tr = !0, pr = null
                    } finally {
                      zr(Er() - sr)
                    }
                    return tr
                  },
                  text: () => tr ? pr : null,
                  remainingRules() {
                    if (tr) return 0;
                    let rr = 0;
                    for (const tr of Lr) rr += tr.rules.length - tr.index;
                    return rr
                  }
                }
              }(pr))
            } catch (rr) {}
            if (!tr || !pr) return LL(), null;
            const sr = tr;
            let Kr = !1;
            const Cr = {
              sheet: pr,
              invalidate() {
                Kr = !0
              }
            };
            this.pendingDeferredSheets.add(Cr);
            let br = !1;
            return {
              advance: tr => {
                if (br) return !0;
                const kr = Er(),
                  Sr = nr();
                let Rr = !0;
                try {
                  if (Kr) return br = !0, LL(), !0;
                  if (!sr.advance(tr)) return Rr = !1, !1;
                  br = !0;
                  const Cr = sr.text();
                  if (!rr.isConnected) return !0;
                  let kr = null;
                  try {
                    kr = rr.sheet
                  } catch (rr) {}
                  return kr !== pr ? (LL(), !0) : Cr ? (this.emitCssTextMutation(rr, Lr, Cr), !0) : (LL(), !0)
                } finally {
                  Rr && this.pendingDeferredSheets.delete(Cr), Dr(Nr = Er() - kr, null != (yr = Sr) ? yr : Yr) || (Mr.totalMs += Nr, Nr > Mr.slowestSliceMs && (Mr.slowestSliceMs = Nr))
                }
                var Nr, yr
              },
              remainingRules: () => sr.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Cr)
              }
            }
          }
          onCssomSheetMutation(rr) {
            if (rr && 0 !== this.pendingDeferredSheets.size)
              for (const Lr of this.pendingDeferredSheets) Lr.sheet === rr && (this.pendingDeferredSheets.delete(Lr), Lr.invalidate())
          }
          inlineDeferredLinkElement(rr, Lr) {
            var tr;
            null === (tr = this.beginDeferredLinkInlining(rr, Lr)) || void 0 === tr || tr.advance(1 / 0)
          }
          emitCssTextMutation(rr, Lr, tr) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Lr,
                attributes: {
                  _cssText: gL({
                    element: rr,
                    name: "_cssText",
                    value: tr,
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
          adoptStyleSheets(rr, Lr) {
            if (0 === rr.length) return;
            const tr = {
                id: Lr,
                styleIds: []
              },
              pr = [];
            for (const sr of rr) {
              let rr;
              if (this.styleMirror.has(sr)) rr = this.styleMirror.getId(sr);
              else {
                const Lr = this.styleMirror.add(sr);
                rr = Lr;
                const tr = Er();
                try {
                  Vr((() => {
                    try {
                      const rr = sr.rules || sr.cssRules;
                      rr && Qr(rr)
                    } catch (rr) {}
                    pr.push({
                      styleId: Lr,
                      rules: Array.from(sr.rules || CSSRule, ((rr, Lr) => ({
                        rule: yL(rr, sr.href),
                        index: Lr
                      })))
                    })
                  }))
                } finally {
                  zr(Er() - tr)
                }
              }
              tr.styleIds.push(rr)
            }
            pr.length > 0 && (tr.styles = pr), this.adoptedStyleSheetCb(tr)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), VL.forEach((rr => rr.abort())), VL.clear()
          }
          trackStylesheetInLinkElement(rr) {}
        },
        Fp = class {
          constructor() {
            sL(this, "nodeMap", new WeakMap), sL(this, "active", !1)
          }
          inOtherBuffer(rr, Lr) {
            const tr = this.nodeMap.get(rr);
            return tr && Array.from(tr).some((rr => rr !== Lr))
          }
          add(rr, Lr) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(rr, (this.nodeMap.get(rr) || new Set).add(Lr))
          }
          destroy() {}
        },
        ip = !1;
      try {
        if (2 !== Array.from([1], (rr => 2 * rr))[0]) {
          var np;
          const rr = document.createElement("iframe");
          document.body.appendChild(rr), Array.from = (null === (np = rr.contentWindow) || void 0 === np ? void 0 : np.Array.from) || Array.from, document.body.removeChild(rr)
        }
      } catch (rr) {
        console.debug("Unable to override Array.from", rr)
      }
      var Dp = new vL,
        Tp = new Set([kr.Mutation, kr.MediaInteraction, kr.StyleSheetRule, kr.CanvasMutation, kr.Font, kr.Log, kr.StyleDeclaration, kr.AdoptedStyleSheet]);

      function Jp(rr) {
        const Lr = window;
        if ("function" == typeof Lr.requestIdleCallback) {
          const tr = Lr.requestIdleCallback(rr, {
            timeout: 2e3
          });
          return {
            cancel() {
              var rr;
              return null === (rr = Lr.cancelIdleCallback) || void 0 === rr ? void 0 : rr.call(Lr, tr)
            }
          }
        }
        const tr = setTimeout(rr, 250);
        return {
          cancel: () => clearTimeout(tr)
        }
      }

      function Wp() {
        let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          tr = !1,
          sr = !1;
        const {
          emit: Kr,
          checkoutEveryNms: Cr,
          checkoutEveryNth: Sr,
          blockClass: Rr = "rr-block",
          blockSelector: Nr = null,
          ignoreClass: yr = "rr-ignore",
          ignoreSelector: qr = null,
          maskTextClass: Br = "rr-mask",
          maskTextSelector: ar = null,
          inlineStylesheet: er = !0,
          inlineStylesheetBudgetRules: Zr,
          maskAllInputs: vr,
          maskInputOptions: wr,
          slimDOMOptions: xr,
          maskInputFn: jr,
          maskTextFn: gr,
          maskAllElementAttributes: cr = !1,
          maskAttributeFn: lr,
          hooks: fr,
          packFn: ur,
          sampling: Er = {},
          dataURLOptions: Yr = {},
          canvasResolutionScale: Fr,
          canvasMasking: nr,
          mousemoveWait: Dr,
          recordDOM: Tr = !0,
          recordCanvas: Jr = !1,
          recordCrossOriginIframes: Wr = !1,
          recordAfter: Pr = ("DOMContentLoaded" === Lr.recordAfter ? Lr.recordAfter : "load"),
          userTriggeredOnInput: or = !1,
          collectFonts: Or = !1,
          inlineImages: Ar = !1,
          plugins: dr,
          keepIframeSrcFn: Ir = () => !1,
          ignoreCSSAttributes: Xr = new Set([]),
          attributeFilter: Mr,
          errorHandler: Gr
        } = Lr;
        ! function(rr) {
          Ft = rr
        }(Gr);
        const Qr = pr({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Yr),
          Vr = !Wr || window.parent === window;
        let zr = !1;
        if (!Vr) try {
          window.parent.document && (zr = !1)
        } catch (Lr) {
          zr = !0
        }
        if (Vr && !Kr) throw new Error("emit function is required");
        if (!Vr && !zr) return () => {};
        void 0 !== Dr && void 0 === Er.mousemove && (Er.mousemove = Dr), Dp.reset();
        const Ur = !0 === vr ? {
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
          } : void 0 !== wr ? wr : {
            password: !0
          },
          LL = pt(void 0 !== xr && xr);
        let pL;
        ! function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in rr && !rr.NodeList.prototype.forEach && (rr.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in rr && !rr.DOMTokenList.prototype.forEach && (rr.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let sL = 0;
        const KL = new Map;
        let CL, bL;
        const kL = rr => {
          for (const Lr of dr || []) Lr.eventProcessor && (rr = Lr.eventProcessor(rr));
          return ur && !zr && (rr = ur(rr)), rr
        };
        lp = (rr, Lr) => {
          var tr;
          const pr = rr;
          if (pr.timestamp = qt(), !(null === (tr = ot[0]) || void 0 === tr ? void 0 : tr.isFrozen()) || pr.type === br.FullSnapshot || pr.type === br.IncrementalSnapshot && Tp.has(pr.data.source) || ot.forEach((rr => rr.unfreeze())), Vr) null == Kr || Kr(kL(pr), Lr);
          else if (zr) {
            const rr = {
              type: "rrweb",
              event: kL(pr),
              origin: window.location.origin,
              isCheckout: Lr
            };
            window.parent.postMessage(rr, "*")
          }
          if (pr.type === br.FullSnapshot) pL = pr, sL = 0;
          else if (pr.type === br.IncrementalSnapshot) {
            if (pr.data.source === kr.Mutation && pr.data.isAttachIframe) return;
            sL++, (Sr && sL >= Sr || Cr && pr.timestamp - pL.timestamp > Cr) && fp(!0)
          }
        };
        const SL = rr => {
            if (rr.removes && rr.removes.length > 0) {
              const Lr = rr.adds.length > 0 ? new Set(rr.adds.map((rr => rr.node.id))) : null,
                tr = new Set;
              if (rr.adds.length > 0)
                for (const pr of rr.adds) {
                  const rr = Dp.cKr(pr.node.id);
                  rr && "IFRAME" === rr.nodeName && tr.add(rr)
                }
              rr.removes.forEach((rr => {
                let {
                  id: pr
                } = rr;
                if (Lr && Lr.has(pr)) return;
                const sr = qL.getIframeElementById(pr);
                sr && tr.has(sr) ? qL.forgetIframeId(pr) : (null == CL || CL(pr), qL.removeIframeById(pr))
              })), null == bL || bL(), qL.cleanupDetachedIframes()
            }
            lp({
              type: br.IncrementalSnapshot,
              data: pr({
                source: kr.Mutation
              }, rr)
            })
          },
          RL = rr => lp({
            type: br.IncrementalSnapshot,
            data: pr({
              source: kr.Scroll
            }, rr)
          }),
          NL = rr => lp({
            type: br.IncrementalSnapshot,
            data: pr({
              source: kr.CanvasMutation
            }, rr)
          }),
          yL = new Yp({
            mutationCb: SL,
            adoptedStyleSheetCb: rr => lp({
              type: br.IncrementalSnapshot,
              data: pr({
                source: kr.AdoptedStyleSheet
              }, rr)
            }),
            maskAllElementAttributes: cr,
            maskAttributeFn: lr
          }),
          qL = new Lp({
            mirror: Dp,
            mutationCb: SL,
            stylesheetManager: yL,
            recordCrossOriginIframes: Wr,
            wrappedEmit: lp
          });
        for (const pr of dr || []) pr.getMirror && pr.getMirror({
          nodeMirror: Dp,
          crossOriginIframeMirror: qL.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: qL.crossOriginIframeStyleMirror
        });
        const BL = new Fp,
          aL = null == nr ? void 0 : nr.configured;
        Hp = new Ep({
          recordCanvas: Jr,
          mutationCb: NL,
          win: window,
          blockClass: Rr,
          blockSelector: Nr,
          mirror: Dp,
          sampling: Er.canvas,
          dataURLOptions: Qr,
          resolutionScale: Fr,
          canvasMasking: nr
        });
        const eL = new tp({
          mutationCb: SL,
          scrollCb: RL,
          bypassOptions: {
            blockClass: Rr,
            blockSelector: Nr,
            maskTextClass: Br,
            maskTextSelector: ar,
            inlineStylesheet: er,
            maskInputOptions: Ur,
            dataURLOptions: Qr,
            maskTextFn: gr,
            maskInputFn: jr,
            maskAllElementAttributes: cr,
            maskAttributeFn: lr,
            recordCanvas: Jr,
            canvasMaskingConfigured: aL,
            inlineImages: Ar,
            sampling: Er,
            slimDOMOptions: LL,
            iframeManager: qL,
            stylesheetManager: yL,
            canvasManager: Hp,
            keepIframeSrcFn: Ir,
            processedNodeManager: BL,
            attributeFilter: Mr
          },
          mirror: Dp
        });
        fp = function() {
          let Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Tr) {
            hr(Zr);
            try {
              if (lp({
                  type: br.Meta,
                  data: {
                    href: window.location.href,
                    width: Zt(),
                    height: et()
                  }
                }, Lr), tr) return;
              null == rr || rr.cancel(), rr = void 0, yL.reset(), eL.init(), ot.forEach((rr => rr.lock()));
              let pr = null,
                sr = [];
              try {
                pr = function(rr, Lr) {
                  const {
                    mirror: tr = new vL,
                    blockClass: pr = "rr-block",
                    blockSelector: sr = null,
                    maskTextClass: Kr = "rr-mask",
                    maskTextSelector: Cr = null,
                    inlineStylesheet: br = !0,
                    inlineImages: kr = !1,
                    recordCanvas: Sr = !1,
                    canvasMaskingConfigured: Rr,
                    maskAllInputs: Nr = !1,
                    maskTextFn: yr,
                    maskInputFn: qr,
                    maskAllElementAttributes: Br = !1,
                    maskAttributeFn: ar,
                    slimDOM: er = !1,
                    dataURLOptions: Zr,
                    preserveWhiteSpace: vr,
                    onSerialize: wr,
                    onIframeLoad: xr,
                    iframeLoadTimeout: jr,
                    onIframeListenerRegistered: gr,
                    onStylesheetLoad: cr,
                    stylesheetLoadTimeout: lr,
                    keepIframeSrcFn: fr = () => !1,
                    maxDepth: ur,
                    inlineStylesheetBudgetRules: Hr
                  } = Lr || {}, Er = !0 === Nr ? {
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
                  } : !1 === Nr ? {
                    password: !0
                  } : Nr, Yr = pt(er);
                  hr(Hr);
                  try {
                    return tt(rr, {
                      doc: rr,
                      mirror: tr,
                      blockClass: pr,
                      blockSelector: sr,
                      maskTextClass: Kr,
                      maskTextSelector: Cr,
                      skipChild: !1,
                      inlineStylesheet: br,
                      maskInputOptions: Er,
                      maskTextFn: yr,
                      maskInputFn: qr,
                      maskAllElementAttributes: Br,
                      maskAttributeFn: ar,
                      slimDOMOptions: Yr,
                      dataURLOptions: Zr,
                      inlineImages: kr,
                      recordCanvas: Sr,
                      canvasMaskingConfigured: Rr,
                      preserveWhiteSpace: vr,
                      onSerialize: wr,
                      onIframeLoad: xr,
                      iframeLoadTimeout: jr,
                      onIframeListenerRegistered: gr,
                      onStylesheetLoad: cr,
                      stylesheetLoadTimeout: lr,
                      keepIframeSrcFn: fr,
                      newlyAddedElement: !1,
                      maxDepth: ur
                    })
                  } finally {
                    mr()
                  }
                }(document, {
                  mirror: Dp,
                  blockClass: Rr,
                  blockSelector: Nr,
                  maskTextClass: Br,
                  maskTextSelector: ar,
                  inlineStylesheet: er,
                  maskAllInputs: Ur,
                  inlineStylesheetBudgetRules: Zr,
                  maskTextFn: gr,
                  maskInputFn: jr,
                  maskAllElementAttributes: cr,
                  maskAttributeFn: lr,
                  slimDOM: LL,
                  dataURLOptions: Qr,
                  recordCanvas: Jr,
                  canvasMaskingConfigured: aL,
                  inlineImages: Ar,
                  onSerialize(rr) {
                    ct(rr, Dp) && qL.addIframe(rr), lt(rr, Dp) && yL.trackLinkElement(rr), ft(rr) && eL.addShadowRoot(Hr.shadowRoot(rr), document)
                  },
                  onIframeLoad(rr, Lr) {
                    qL.attachIframe(rr, Lr), eL.observeAttachShadow(rr)
                  },
                  onIframeListenerRegistered(rr, Lr) {
                    qL.registerLoadListenerDisposer(rr, Lr)
                  },
                  onStylesheetLoad(rr, Lr) {
                    yL.attachLinkElement(rr, Lr)
                  },
                  keepIframeSrcFn: Ir
                })
              } finally {
                sr = rL()
              }
              if (tr) return;
              if (!pr) return console.warn("Failed to snapshot the document");
              if (lp({
                  type: br.FullSnapshot,
                  data: {
                    node: pr,
                    initialOffset: Bt(window)
                  }
                }, Lr), tr) return;
              if (ot.forEach((rr => rr.unlock())), Hp.onFullSnapshot(), sr.length) {
                const Lr = function(rr, Lr, tr) {
                  let pr = !1,
                    sr = null,
                    Kr = 0,
                    Cr = null;
                  const br = () => null !== Cr || rr.length > Kr,
                    kr = () => {
                      const tr = rr[Kr];
                      rr[Kr] = null, Kr += 1, tr && bt((() => {
                        Cr = Lr.beginDeferredLinkInlining(tr, Dp.getId(tr))
                      }))
                    },
                    Sr = () => {
                      if (!Cr) return;
                      const rr = Cr;
                      let Lr = !0;
                      bt((() => {
                        Lr = rr.advance(200)
                      })), Lr && (Cr = null)
                    },
                    Rr = rr => {
                      if (sr = null, pr) return;
                      let Lr = 0;
                      do {
                        try {
                          Cr || kr(), Sr()
                        } catch (rr) {
                          null == Cr || Cr.discard(), Cr = null, tL(1)
                        }
                        Lr += 1
                      } while (!pr && br() && (rr ? !rr.didTimeout && rr.timeRemaining() > 5 : 10 > Lr));
                      pr || (br() ? sr = Jp(Rr) : tr())
                    };
                  return sr = Jp(Rr), {
                    cancel() {
                      pr = !0, null == Cr || Cr.discard(), Cr = null, null == sr || sr.cancel(), sr = null
                    },
                    flush() {
                      if (pr) return;
                      pr = !0, null == sr || sr.cancel(), sr = null;
                      let Lr = 0,
                        Rr = 0;
                      for (; br() && 50 > Lr;) {
                        Cr || kr();
                        const tr = Cr;
                        if (tr)
                          if (Math.floor(tr.remainingRules() / 200) + 1 > 50 - Lr) tr.discard(), Cr = null, Rr += 1;
                          else {
                            try {
                              Sr()
                            } catch (rr) {
                              null == Cr || Cr.discard(), Cr = null, Rr += 1
                            }
                            Lr += 1
                          }
                      }
                      if (br() || Rr > 0) {
                        let Lr = Rr + (null !== Cr ? 1 : 0);
                        for (let tr = Kr; rr.length > tr; tr++) null !== rr[tr] && (Lr += 1);
                        tL(Lr), null == Cr || Cr.discard(), Cr = null
                      }
                      tr()
                    }
                  }
                }(sr, yL, (() => {
                  rr === Lr && (rr = void 0)
                }));
                rr = Lr
              }
              Wr && qL.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && yL.adoptStyleSheets(document.adoptedStyleSheets, Dp.getId(document))
            } finally {
              mr()
            }
          }
        };
        try {
          const Lr = [];
          Lr.push(Kt("pagehide", (() => {
            try {
              null == rr || rr.flush()
            } catch (Lr) {}
            rr = void 0
          }), window));
          for (const rr of ["visibilitychange", "freeze", "resume"]) Lr.push(Kt(rr, ir, document));
          CL = rr => {
            const tr = KL.get(rr);
            tr && (tr.forEach((rr => {
              bt(rr);
              const tr = Lr.indexOf(rr); - 1 !== tr && Lr.splice(tr, 1)
            })), KL.delete(rr))
          }, bL = () => {
            for (const [Lr] of KL) {
              const tr = Dp.cKr(Lr);
              if (tr) try {
                tr.contentDocument && tr.contentDocument.defaultView || null == CL || CL(Lr)
              } catch (rr) {
                null == CL || CL(Lr)
              } else null == CL || CL(Lr)
            }
          };
          const Kr = rr => {
            var Lr;
            return Pt(Vt)({
              mutationCb: SL,
              mousemoveCb: (rr, Lr) => lp({
                type: br.IncrementalSnapshot,
                data: {
                  source: Lr,
                  positions: rr
                }
              }),
              mouseInteractionCb: rr => lp({
                type: br.IncrementalSnapshot,
                data: pr({
                  source: kr.MouseInteraction
                }, rr)
              }),
              scrollCb: RL,
              viewportResizeCb: rr => lp({
                type: br.IncrementalSnapshot,
                data: pr({
                  source: kr.ViewportResize
                }, rr)
              }),
              inputCb: rr => lp({
                type: br.IncrementalSnapshot,
                data: pr({
                  source: kr.Input
                }, rr)
              }),
              mediaInteractionCb: rr => lp({
                type: br.IncrementalSnapshot,
                data: pr({
                  source: kr.MediaInteraction
                }, rr)
              }),
              styleSheetRuleCb: rr => lp({
                type: br.IncrementalSnapshot,
                data: pr({
                  source: kr.StyleSheetRule
                }, rr)
              }),
              styleDeclarationCb: rr => lp({
                type: br.IncrementalSnapshot,
                data: pr({
                  source: kr.StyleDeclaration
                }, rr)
              }),
              canvasMutationCb: NL,
              fontCb: rr => lp({
                type: br.IncrementalSnapshot,
                data: pr({
                  source: kr.Font
                }, rr)
              }),
              selectionCb(rr) {
                lp({
                  type: br.IncrementalSnapshot,
                  data: pr({
                    source: kr.Selection
                  }, rr)
                })
              },
              customElementCb(rr) {
                lp({
                  type: br.IncrementalSnapshot,
                  data: pr({
                    source: kr.CustomElement
                  }, rr)
                })
              },
              blockClass: Rr,
              ignoreClass: yr,
              ignoreSelector: qr,
              maskTextClass: Br,
              maskTextSelector: ar,
              maskInputOptions: Ur,
              inlineStylesheet: er,
              sampling: Er,
              recordDOM: Tr,
              recordCanvas: Jr,
              canvasMaskingConfigured: aL,
              inlineImages: Ar,
              userTriggeredOnInput: or,
              collectFonts: Or,
              doc: rr,
              maskInputFn: jr,
              maskTextFn: gr,
              maskAllElementAttributes: cr,
              maskAttributeFn: lr,
              keepIframeSrcFn: Ir,
              blockSelector: Nr,
              slimDOMOptions: LL,
              dataURLOptions: Qr,
              mirror: Dp,
              iframeManager: qL,
              stylesheetManager: yL,
              shadowDomManager: eL,
              processedNodeManager: BL,
              canvasManager: Hp,
              ignoreCSSAttributes: Xr,
              attributeFilter: Mr,
              plugins: (null == dr || null === (Lr = dr.filter((rr => rr.observer))) || void 0 === Lr ? void 0 : Lr.map((rr => ({
                name: rr.name,
                observer: rr.observer,
                options: rr.options,
                callback: Lr => lp({
                  type: br.Plugin,
                  data: {
                    plugin: rr.name,
                    payload: Lr
                  }
                })
              })))) || []
            }, fr)
          };
          qL.addLoadListener((rr => {
            try {
              const tr = Dp.getId(rr),
                pr = Kr(rr.contentDocument);
              if ("function" == typeof pr && (Lr.push(pr), -1 !== tr)) {
                let rr = KL.get(tr);
                rr || (rr = new Set, KL.set(tr, rr)), rr.add(pr)
              }
            } catch (Lr) {
              console.warn(Lr)
            }
          })), qL.addPageHideListener((rr => {
            const Lr = Dp.getId(rr);
            null == CL || CL(Lr), It(rr)
          }));
          let Cr = -1;
          const Sr = rr => lp({
              type: br.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: rr
              }
            }),
            Zr = () => {
              var rr, Lr, tr, pr;
              const sr = document,
                Kr = null !== (rr = null !== (Lr = null !== (tr = null !== (pr = sr.fullscreenElement) && void 0 !== pr ? pr : sr.webkitFullscreenElement) && void 0 !== tr ? tr : sr.mozFullScreenElement) && void 0 !== Lr ? Lr : sr.msFullscreenElement) && void 0 !== rr ? rr : null,
                br = Kr ? Dp.getId(Kr) : -1;
              br !== Cr && (-1 !== Cr && Sr({
                id: Cr,
                enter: !1
              }), Cr = br, -1 !== br && Sr({
                id: br,
                enter: !0
              }))
            },
            vr = () => {
              if (tr || sr) return;
              if (sr = !0, fp(), tr) return;
              const rr = Kr(document);
              tr ? "function" == typeof rr && kt([rr]) : ("function" == typeof rr && Lr.push(rr), Lr.push(Kt("fullscreenchange", Zr)), Lr.push(Kt("webkitfullscreenchange", Zr)), Lr.push(Kt("mozfullscreenchange", Zr)), Lr.push(Kt("MSFullscreenChange", Zr)), ip = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? vr() : (Lr.push(Kt("DOMContentLoaded", (() => {
            lp({
              type: br.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Pr && setTimeout(vr, 0)
          }))), Lr.push(Kt("load", (() => {
            lp({
              type: br.Load,
              data: {}
            }), "load" === Pr && vr()
          }), window))), () => {
            tr = !0;
            try {
              null == rr || rr.flush()
            } catch (Lr) {}
            rr = void 0, kt(Lr), BL.destroy(), qL.removeLoadListener(), qL.destroy(), KL.clear(), eL.reset(), Dp.reset(), ip = !1, Ft = void 0
          }
        } catch (Lr) {
          console.warn(Lr)
        }
      }
      Wp.addCustomEvent = (rr, Lr) => {
        if (!ip) throw new Error("please add custom event after start recording");
        lp({
          type: br.Custom,
          data: {
            tag: rr,
            payload: Lr
          }
        })
      }, Wp.freezePage = () => {
        ot.forEach((rr => rr.freeze()))
      }, Wp.takeFullSnapshot = rr => {
        if (!ip) throw new Error("please take full snapshot after start recording");
        fp(rr)
      }, Wp.isRecording = () => ip, Wp.mirror = Dp, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Pp = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Pp.source}`, "i"), new RegExp(Pp.source, "gi"), "0".repeat(32), "0".repeat(16);
      var op = Object.create(null);

      function Op(rr) {
        return Op = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
          return typeof rr
        } : function(rr) {
          return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
        }, Op(rr)
      }

      function Ap(rr, Lr, tr) {
        return (Lr = function(rr) {
          var Lr = function(rr) {
            if ("object" != Op(rr) || !rr) return rr;
            var Lr = rr[Symbol.toPrimitive];
            if (void 0 !== Lr) {
              var tr = Lr.call(rr, "string");
              if ("object" != Op(tr)) return tr;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(rr)
          }(rr);
          return "symbol" == Op(Lr) ? Lr : Lr + ""
        }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
          value: tr,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : rr[Lr] = tr, rr
      }
      op.Node = Object.create(null), op.ShadowRoot = Object.create(null), op.MutationObserver = Object.create(null), op.Element = Object.create(null);
      var dp = class {
          constructor(rr) {
            Ap(this, "fileName", void 0), Ap(this, "functionName", void 0), Ap(this, "lineNumber", void 0), Ap(this, "columnNumber", void 0), this.fileName = rr.fileName || "", this.functionName = rr.functionName || "", this.lineNumber = rr.lineNumber, this.columnNumber = rr.columnNumber
          }
          toString() {
            const rr = this.lineNumber || "",
              Lr = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${rr}:${Lr})` : `${this.fileName}:${rr}:${Lr}`
          }
        },
        Ip = /(^|@)\S+:\d+/,
        Xp = /^\s*at .*(\S+:\d+|\(native\))/m,
        Mp = /^(eval@)?(\[native code])?$/,
        hp = {
          parse(rr) {
            return rr ? void 0 !== rr.stacktrace || void 0 !== rr["opera#sourceloc"] ? this.parseOpera(rr) : rr.stack && rr.stack.match(Xp) ? this.parseV8OrIE(rr) : rr.stack ? this.parseFFOrSafari(rr) : [] : []
          },
          extractLocation(rr) {
            if (-1 === rr.indexOf(":")) return [rr];
            const Lr = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(rr.replace(/[()]/g, ""));
            if (!Lr) throw new Error(`Cannot parse given url: ${rr}`);
            return [Lr[1], Lr[2] || void 0, Lr[3] || void 0]
          },
          parseV8OrIE(rr) {
            return rr.stack.split("\n").filter((function(rr) {
              return !!rr.match(Xp)
            }), this).map((function(rr) {
              rr.indexOf("(eval ") > -1 && (rr = rr.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Lr = rr.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const tr = Lr.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Lr = tr ? Lr.replace(tr[0], "") : Lr;
              const pr = Lr.split(/\s+/).slice(1),
                sr = this.extractLocation(tr ? tr[1] : pr.pop());
              return new dp({
                functionName: pr.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(sr[0]) > -1 ? void 0 : sr[0],
                lineNumber: sr[1],
                columnNumber: sr[2]
              })
            }), this)
          },
          parseFFOrSafari(rr) {
            return rr.stack.split("\n").filter((function(rr) {
              return !rr.match(Mp)
            }), this).map((function(rr) {
              if (rr.indexOf(" > eval") > -1 && (rr = rr.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === rr.indexOf("@") && -1 === rr.indexOf(":")) return new dp({
                functionName: rr
              });
              {
                const Lr = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  tr = rr.match(Lr),
                  pr = tr && tr[1] ? tr[1] : void 0,
                  sr = this.extractLocation(rr.replace(Lr, ""));
                return new dp({
                  functionName: pr,
                  fileName: sr[0],
                  lineNumber: sr[1],
                  columnNumber: sr[2]
                })
              }
            }), this)
          },
          parseOpera(rr) {
            return !rr.stacktrace || rr.message.indexOf("\n") > -1 && rr.message.split("\n").length > rr.stacktrace.split("\n").length ? this.parseOpera9(rr) : rr.stack ? this.parseOpera11(rr) : this.parseOpera10(rr)
          },
          parseOpera9(rr) {
            const Lr = /Line (\d+).*script (?:in )?(\S+)/i,
              tr = rr.message.split("\n"),
              pr = [];
            for (let sr = 2, Kr = tr.length; Kr > sr; sr += 2) {
              const rr = Lr.exec(tr[sr]);
              rr && pr.push(new dp({
                fileName: rr[2],
                lineNumber: parseFloat(rr[1])
              }))
            }
            return pr
          },
          parseOpera10(rr) {
            const Lr = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              tr = rr.stacktrace.split("\n"),
              pr = [];
            for (let sr = 0, Kr = tr.length; Kr > sr; sr += 2) {
              const rr = Lr.exec(tr[sr]);
              rr && pr.push(new dp({
                functionName: rr[3] || void 0,
                fileName: rr[2],
                lineNumber: parseFloat(rr[1])
              }))
            }
            return pr
          },
          parseOpera11(rr) {
            return rr.stack.split("\n").filter((function(rr) {
              return !!rr.match(Ip) && !rr.match(/^Error created at/)
            }), this).map((function(rr) {
              const Lr = rr.split("@"),
                tr = this.extractLocation(Lr.pop());
              return new dp({
                functionName: (Lr.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: tr[0],
                lineNumber: tr[1],
                columnNumber: tr[2]
              })
            }), this)
          }
        };

      function mp(rr) {
        if (!rr || !rr.outerHTML) return "";
        let Lr = "";
        for (; rr.parentElement;) {
          let tr = rr.localName;
          if (!tr) break;
          tr = tr.toLowerCase();
          const pr = rr.parentElement,
            sr = [];
          if (pr.children && pr.children.length > 0)
            for (let rr = 0; pr.children.length > rr; rr++) {
              const Lr = pr.children[rr];
              Lr.localName && Lr.localName.toLowerCase && Lr.localName.toLowerCase() === tr && sr.push(Lr)
            }
          sr.length > 1 && (tr += `:eq(${sr.indexOf(rr)})`), Lr = tr + (Lr ? ">" + Lr : ""), rr = pr
        }
        return Lr
      }

      function Gp(rr) {
        return Array.isArray(rr)
      }

      function Qp(rr) {
        return "object" == typeof rr && null !== rr && !Gp(rr)
      }

      function Vp(rr, Lr) {
        if (0 === Lr) return !0;
        const tr = Object.keys(rr);
        for (const pr of tr)
          if (Qp(rr[pr]) && Vp(rr[pr], Lr - 1)) return !0;
        return !1
      }

      function zp(rr, Lr) {
        const tr = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(tr, Lr);
        const pr = [],
          sr = [];
        return JSON.stringify(rr, (function(rr, Lr) {
          if (pr.length > 0) {
            const tr = pr.indexOf(this);
            ~tr ? pr.splice(tr + 1) : pr.push(this), ~tr ? sr.splice(tr, 1 / 0, rr) : sr.push(rr), ~pr.indexOf(Lr) && (Lr = pr[0] === Lr ? "[Circular ~]" : "[Circular ~." + sr.slice(0, pr.indexOf(Lr)).join(".") + "]")
          } else pr.push(Lr);
          if (null === Lr) return Lr;
          if (void 0 === Lr) return "undefined";
          if (Qp(Kr = Lr) && Object.keys(Kr).length > tr.numOfKeysLimit || "function" == typeof Kr || Qp(Kr) && Vp(Kr, tr.depthOfLimit)) return function(rr) {
            let Lr = rr.toString();
            return tr.stringLengthLimit && Lr.length > tr.stringLengthLimit && (Lr = `${Lr.slice(0,tr.stringLengthLimit)}...`), Lr
          }(Lr);
          var Kr;
          if ("bigint" == typeof Lr) return Lr.toString() + "n";
          if (Lr instanceof Event) {
            const rr = {};
            for (const tr in Lr) {
              const pr = Lr[tr];
              rr[tr] = Gp(pr) ? mp(pr.length ? pr[0] : null) : pr
            }
            return rr
          }
          return Lr instanceof Node ? Lr instanceof HTMLElement ? Lr ? Lr.outerHTML : "" : Lr.nodeName : Lr instanceof Error ? Lr.stack ? Lr.stack + "\nEnd of stack for Error object" : Lr.name + ": " + Lr.message : Lr
        }))
      }
      var Up = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function rs(rr, Lr, tr) {
        const pr = tr ? Object.assign({}, Up, tr) : Up,
          sr = pr.logger;
        if (!sr) return () => {};
        let Kr;
        Kr = "string" == typeof sr ? Lr[sr] : sr;
        let Cr = 0,
          br = !1,
          kr = !0;
        const Sr = [];
        if (pr.level.includes("error")) {
          const tr = Lr => {
            const tr = Lr.message;
            rr({
              level: "error",
              trace: hp.parse(Lr.error).map((rr => rr.toString())),
              payload: [zp(tr, pr.stringifyOptions)]
            })
          };
          Lr.addEventListener("error", tr), Sr.push((() => {
            Lr.removeEventListener("error", tr)
          }));
          const sr = Lr => {
            let tr, sr;
            Lr.reason instanceof Error ? (tr = Lr.reason, sr = [zp(`Uncaught (in promise) ${tr.name}: ${tr.message}`, pr.stringifyOptions)]) : (tr = new Error, sr = [zp("Uncaught (in promise)", pr.stringifyOptions), zp(Lr.reason, pr.stringifyOptions)]), rr({
              level: "error",
              trace: hp.parse(tr).map((rr => rr.toString())),
              payload: sr
            })
          };
          Lr.addEventListener("unhandledrejection", sr), Sr.push((() => {
            Lr.removeEventListener("unhandledrejection", sr)
          }))
        }
        for (const Nr of pr.level) Sr.push(Rr(Kr, Nr));
        return () => {
          kr = !1, Sr.forEach((rr => rr()))
        };

        function Rr(Lr, tr) {
          return Lr[tr] ? function(sr, Kr) {
            try {
              if (!(Kr in sr)) return () => {};
              const Sr = sr[Kr],
                Rr = {
                  next: Sr
                },
                Nr = (sr => function() {
                  for (var Kr = arguments.length, Sr = new Array(Kr), Rr = 0; Rr < Kr; Rr++) Sr[Rr] = arguments[Rr];
                  if (sr.apply(Lr, Sr), kr && !("assert" === tr && Sr[0] || br)) {
                    br = !0;
                    try {
                      const Lr = hp.parse(new Error).map((rr => rr.toString())).splice(1),
                        sr = ("assert" === tr ? Sr.slice(1) : Sr).map((rr => zp(rr, pr.stringifyOptions)));
                      Cr++, pr.lengthThreshold > Cr ? rr({
                        level: tr,
                        trace: Lr,
                        payload: sr
                      }) : Cr === pr.lengthThreshold && rr({
                        level: "warn",
                        trace: [],
                        payload: [zp("The number of log records reached the threshold.")]
                      })
                    } catch (rr) {
                      sr.apply(Lr, ["rrweb logger error:", rr, ...Sr])
                    } finally {
                      br = !1
                    }
                  }
                })((function() {
                  for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
                  return Rr.next.apply(this, Lr)
                }));
              return "function" == typeof Nr && (Nr.prototype = Nr.prototype || {}, Object.defineProperties(Nr, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Sr
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Rr
                }
              })), sr[Kr] = Nr, () => {
                if (sr[Kr] === Nr) return void(sr[Kr] = Rr.next);
                const rr = rr => {
                  var Lr;
                  return "function" == typeof rr ? null !== (Lr = rr.__rrweb_layer__) && void 0 !== Lr ? Lr : rr.__posthog_layer__ : void 0
                };
                let Lr = sr[Kr],
                  tr = rr(Lr);
                for (; tr;) {
                  if (tr.next === Nr) return void(tr.next = Rr.next);
                  Lr = tr.next, tr = rr(Lr)
                }
              }
            } catch (rr) {
              return () => {}
            }
          }(Lr, tr) : () => {}
        }
      }
      const Ls = "u" > typeof window ? window : void 0,
        ts = "u" > typeof globalThis ? globalThis : Ls,
        ps = null == ts ? void 0 : ts.document,
        ss = null == ts ? void 0 : ts.location;
      null != ts && ts.XMLHttpRequest && new ts.XMLHttpRequest;
      const Ks = "undefined" != typeof globalThis ? globalThis : Ls;
      Ks && "undefined" == typeof self && (Ks.self = Ks), Ks && "undefined" == typeof File && (Ks.File = function() {});
      const Cs = null != Ls ? Ls : {},
        bs = Object.prototype,
        ks = bs.hasOwnProperty,
        Ss = bs.toString,
        Rs = Array.isArray || function(rr) {
          return "[object Array]" === Ss.call(rr)
        },
        Ns = rr => "function" == typeof rr,
        ys = rr => rr === Object(rr) && !Rs(rr),
        qs = rr => void 0 === rr,
        Bs = rr => "[object String]" == Ss.call(rr),
        as = rr => null === rr,
        es = rr => qs(rr) || as(rr),
        Zs = rr => "[object Number]" == Ss.call(rr) && rr == rr,
        vs = rr => "[object Boolean]" === Ss.call(rr),
        ws = rr => rr instanceof FormData;

      function xs(rr, Lr, tr, pr, sr) {
        return Lr > tr && (pr.warn("min cannot be greater than max."), Lr = tr), Zs(rr) ? rr > tr ? (pr.warn(" cannot be  greater than max: " + tr + ". Using max value instead."), tr) : Lr > rr ? (pr.warn(" cannot be less than min: " + Lr + ". Using min value instead."), Lr) : rr : (pr.warn(" must be a number. using max or fallback. max: " + tr + ", fallback: " + sr), xs(null != sr ? sr : tr, Lr, tr, pr))
      }
      var gs = class {
        constructor(rr) {
          this.C = {}, this.I = rr.I, this.R = xs(rr.bucketSize, 0, 100, rr.A), this.$ = xs(rr.refillRate, 0, this.R, rr.A), this.O = xs(rr.refillInterval, 0, 864e5, rr.A)
        }
        F(rr, Lr) {
          const tr = Math.floor((Lr - rr.lastAccess) / this.O);
          tr > 0 && (rr.tokens = Math.min(rr.tokens + tr * this.$, this.R), rr.lastAccess = rr.lastAccess + tr * this.O)
        }
        consumeRateLimit(rr) {
          var Lr;
          const tr = Date.now(),
            pr = String(rr);
          let sr = this.C[pr];
          return sr ? this.F(sr, tr) : (sr = {
            tokens: this.R,
            lastAccess: tr
          }, this.C[pr] = sr), 0 === sr.tokens || (sr.tokens--, 0 === sr.tokens && (null === (Lr = this.I) || void 0 === Lr || Lr.call(this, rr)), 0 === sr.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function cs(rr) {
        return rr ? rr.split("#")[0] : rr
      }
      const ls = "NativeGzipValidationError";
      let fs;
      const us = rr => {
          throw function(rr, Lr) {
            const tr = new Error(Lr);
            try {
              Object.defineProperty(tr, "name", {
                value: rr,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (rr) {}
            return tr
          }(ls, `Native gzip produced invalid output: ${rr}`)
        },
        Hs = (Es = Kr((function*(rr, Lr) {
          18 > rr.size && us("too-short");
          const tr = new Uint8Array(yield rr.slice(0, 10).arrayBuffer());
          var pr;
          (2 > (pr = tr).length || 31 !== pr[0] || 139 !== pr[1] || 8 !== tr[2]) && us("invalid-header");
          const sr = new DataView(yield rr.slice(rr.size - 8).arrayBuffer());
          sr.getUint32(0, !0) !== (rr => {
            const Lr = (() => {
              if (fs) return fs;
              fs = [];
              for (let rr = 0; 256 > rr; rr++) {
                let Lr = rr;
                for (let rr = 0; 8 > rr; rr++) Lr = 1 & Lr ? 3988292384 ^ Lr >>> 1 : Lr >>> 1;
                fs[rr] = Lr >>> 0
              }
              return fs
            })();
            let tr = 4294967295;
            for (let pr = 0; rr.length > pr; pr++) tr = Lr[255 & (tr ^ rr[pr])] ^ tr >>> 8;
            return (4294967295 ^ tr) >>> 0
          })(Lr) && us("invalid-crc");
          const Kr = Lr.length >>> 0;
          sr.getUint32(4, !0) !== Kr && us("invalid-size")
        })), function(rr, Lr) {
          return Es.apply(this, arguments)
        });
      var Es;

      function Ys() {
        return Ys = Kr((function*(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            tr = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Lr = (new TextEncoder).encode(rr),
              tr = new globalThis.CompressionStream("gzip"),
              sr = tr.writable.getWriter(),
              Cr = sr.write(Lr).then((() => sr.close())).catch((pr = Kr((function*(rr) {
                try {
                  yield sr.abort(rr)
                } catch (rr) {}
                throw rr
              })), function(rr) {
                return pr.apply(this, arguments)
              })),
              br = new Response(tr.readable).blob(),
              [kr] = yield Promise.all([br, Cr]);
            return yield Hs(kr, Lr), kr
          } catch (rr) {
            if (null == tr ? void 0 : tr.rethrow) throw rr;
            return Lr && console.error("Failed to gzip compress data", rr), null
          }
          var pr
        })), Ys.apply(this, arguments)
      }
      const Fs = "0.9.4",
        is = {
          DEBUG: !1,
          LIB_VERSION: Fs,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Fs
        },
        ns = function(rr) {
          let {
            debugEnabled: Lr
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const tr = {
            N(tr) {
              let pr;
              try {
                pr = typeof window > "u" ? void 0 : window
              } catch (rr) {
                return
              }
              for (var sr = arguments.length, Kr = new Array(sr > 1 ? sr - 1 : 0), Cr = 1; Cr < sr; Cr++) Kr[Cr - 1] = arguments[Cr];
              pr && (is.DEBUG || pr.POSTHOG_DEBUG || Lr) && !qs(pr.console) && pr.console && ("__rrweb_original__" in pr.console[tr] ? pr.console[tr].__rrweb_original__ : pr.console[tr])(rr, ...Kr)
            },
            debug() {
              for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
              tr.N("debug", ...Lr)
            },
            info() {
              for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
              tr.N("log", ...Lr)
            },
            warn() {
              for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
              tr.N("warn", ...Lr)
            },
            error() {
              for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
              tr.N("error", ...Lr)
            },
            critical() {
              for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
              console.error(rr, ...tr)
            },
            uninitializedWarning(rr) {
              tr.error(`You must initialize PostHog before calling ${rr}`)
            },
            createLogger: (Lr, tr) => ns(`${rr} ${Lr}`, tr)
          };
          return tr
        },
        Ds = ns("[PostHog.js]"),
        Ts = Ds.createLogger;

      function Ws(rr, Lr) {
        if (!es(rr))
          if (Rs(rr)) rr.forEach(Lr);
          else if (ws(rr)) rr.forEach(((rr, tr) => Lr(rr, tr)));
        else
          for (const tr in rr) ks.call(rr, tr) && Lr(rr[tr], tr)
      }

      function Ps(rr, Lr, tr, pr) {
        const {
          capture: sr = !1,
          passive: Kr = !0
        } = null != pr ? pr : {};
        null == rr || rr.addEventListener(Lr, tr, {
          capture: sr,
          passive: Kr
        })
      }
      const os = ["localhost", "127.0.0.1"],
        Os = rr => {
          const Lr = null == ps ? void 0 : ps.createElement("a");
          return qs(Lr) ? null : (Lr.href = rr, Lr)
        },
        As = () => {},
        ds = rr => {
          var Lr;
          if (Ns(rr)) return null !== (Lr = rr.__posthog_layer__) && void 0 !== Lr ? Lr : rr.__rrweb_layer__
        };

      function Is(rr, Lr, tr) {
        try {
          if (!(Lr in rr)) return As;
          const pr = {
              next: rr[Lr]
            },
            sr = tr((function() {
              for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
              return pr.next.apply(this, Lr)
            }));
          return Ns(sr) && (sr.prototype = sr.prototype || {}, Object.defineProperties(sr, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: pr
            }
          })), rr[Lr] = sr, () => {
            if (rr[Lr] === sr) return void(rr[Lr] = pr.next);
            let tr = rr[Lr],
              Kr = ds(tr);
            for (; Kr;) {
              if (Kr.next === sr) return void(Kr.next = pr.next);
              tr = Kr.next, Kr = ds(tr)
            }
          }
        } catch (rr) {
          return As
        }
      }

      function Xs(rr, Lr) {
        var tr;
        const pr = function(rr) {
            try {
              return "string" == typeof rr ? new URL(rr).hostname : "url" in rr ? new URL(rr.url).hostname : rr.hostname
            } catch (rr) {
              return null
            }
          }(rr),
          sr = {
            hostname: pr,
            isHostDenied: !1
          };
        if (!(null === (tr = Lr.payloadHostDenyList) || void 0 === tr ? void 0 : tr.length) || !(null == pr ? void 0 : pr.trim().length)) return sr;
        for (const Kr of Lr.payloadHostDenyList)
          if (pr.endsWith(Kr)) return {
            hostname: pr,
            isHostDenied: !0
          };
        return sr
      }

      function Ms(rr) {
        var Lr;
        const tr = null == Ls || null === (Lr = Ls.location) || void 0 === Lr ? void 0 : Lr.href;
        return qs(tr) ? void 0 : function(rr, Lr) {
          var tr;
          const pr = null == rr || null === (tr = rr.config) || void 0 === tr ? void 0 : tr.get_current_url;
          if (!Ns(pr)) return Lr;
          try {
            const rr = pr(Lr);
            return Bs(rr) && rr ? rr : Lr
          } catch (rr) {
            return Ds.error("Error in get_current_url, falling back to window.location.href", rr), Lr
          }
        }(rr, tr)
      }
      const hs = "$stored_person_properties",
        ms = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Gs = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Qs = [16, 15, 14, 13],
        Vs = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        zs = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Us = /[0-9A-Za-z_]/;

      function rK(rr) {
        let Lr = 0,
          tr = !1;
        for (let pr = rr.length - 1; pr >= 0; pr--) {
          let sr = rr.charCodeAt(pr) - 48;
          tr && (sr *= 2, sr > 9 && (sr -= 9)), Lr += sr, tr = !tr
        }
        return Lr % 10 == 0
      }
      const LK = 1e6;

      function tK(rr) {
        var Lr;
        return Math.min(LK, null !== (Lr = rr.payloadSizeLimitBytes) && void 0 !== Lr ? Lr : LK)
      }
      const pK = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: rr => rr,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: LK,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        sK = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        KK = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        CK = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        bK = rr => {
          es(rr) || Ws(Object.keys(rr), (Lr => {
            (rr => {
              const Lr = rr.toLowerCase();
              return sK.includes(Lr) || CK.some((rr => Lr.includes(rr)))
            })(Lr) && (rr[Lr] = "redacted")
          }))
        },
        kK = ["/s/", "/e/", "/i/"];

      function SK(rr, Lr, tr, pr) {
        if (es(rr)) return rr;
        let sr = (null == Lr ? void 0 : Lr["content-length"]) || function(rr) {
          return new Blob([rr]).size
        }(rr);
        return Bs(sr) && (sr = parseInt(sr)), sr > tr ? `[SessionRecording] ${pr} body too large to record (${sr} bytes)` : rr
      }

      function RK(rr, Lr) {
        if (es(rr)) return rr;
        let tr = rr;
        return function(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (es(rr)) return !1;
          if (Bs(rr)) {
            if (rr = rr.trim(), Lr ? ms.test((rr || "").replace(/[- ]/g, "")) : function(rr) {
                let Lr;
                for (Gs.lastIndex = 0; Lr = Gs.exec(rr);) {
                  const rr = Lr[2];
                  if (!rr) continue;
                  const tr = rr.replace(/[- ]/g, "");
                  for (let Lr = 0; tr.length > Lr; Lr++)
                    for (const rr of Qs) {
                      const pr = Lr + rr;
                      if (tr.length >= pr) {
                        const rr = tr.slice(Lr, pr);
                        if (ms.test(rr) && rK(rr)) return !0
                      }
                    }
                }
                return !1
              }(rr)) return !1;
            if (Lr ? Vs.test(rr) : function(rr) {
                let Lr;
                for (zs.lastIndex = 0; Lr = zs.exec(rr);) {
                  const rr = Lr[1],
                    tr = Lr[3];
                  if (!(rr && tr && Us.test(rr) && Us.test(tr))) return !0
                }
                return !1
              }(rr)) return !1
          }
          return !0
        }(tr, !1) || (tr = "[SessionRecording] " + Lr + " body redacted"), Ws(KK, (rr => {
          (null == tr ? void 0 : tr.length) && -1 !== (null == tr ? void 0 : tr.indexOf(rr)) && (tr = "[SessionRecording] " + Lr + " body redacted as might contain: " + rr)
        })), tr
      }
      const NK = new WeakSet,
        yK = Ts("[Recorder]"),
        qK = rr => "navigation" === rr.entryType,
        BK = rr => "resource" === rr.entryType,
        aK = () => {};

      function eK(rr, Lr) {
        var tr;
        return qK(Lr) && "complete" === (null === (tr = rr.document) || void 0 === tr ? void 0 : tr.readyState) && Lr.loadEventEnd > 0
      }

      function ZK(rr, Lr) {
        return Lr.recordInitialRequests ? rr.performance.getEntries().filter((tr => eK(rr, tr) || BK(tr) && Lr.initiatorTypes.includes(tr.initiatorType))) : Lr.performanceEntryTypeToObserve.includes("navigation") ? function(rr) {
          var Lr;
          return "complete" !== (null === (Lr = rr.document) || void 0 === Lr ? void 0 : Lr.readyState) ? [] : rr.performance.getEntriesByType("navigation").filter((Lr => eK(rr, Lr)))
        }(rr) : []
      }

      function vK(rr, Lr) {
        return !!Lr && (vs(Lr) || Lr[rr])
      }

      function wK(rr) {
        if ("undefined" == typeof Request) return !1;
        if (rr instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(rr)
        } catch (rr) {
          return !1
        }
      }
      const xK = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function jK(rr) {
        let {
          type: Lr,
          recordBody: tr,
          headers: pr,
          url: sr
        } = rr;

        function Kr(rr) {
          const Lr = Object.keys(pr).find((rr => "content-type" === rr.toLowerCase())),
            tr = Lr && pr[Lr];
          return rr.some((rr => null == tr ? void 0 : tr.toLowerCase().includes(rr)))
        }
        if (!tr) return !1;
        if (function rr(Lr) {
            try {
              return "string" == typeof Lr ? Lr.startsWith("blob:") : Lr instanceof URL ? "blob:" === Lr.protocol : !!wK(Lr) && rr(Lr.url)
            } catch (rr) {
              return !1
            }
          }(sr)) return !1;
        if (Kr(xK)) return !1;
        if (vs(tr)) return !0;
        if (Rs(tr)) return Kr(tr);
        const Cr = tr[Lr];
        return vs(Cr) ? Cr : Kr(Cr)
      }

      function gK(rr, Lr, tr, pr, sr) {
        return cK.apply(this, arguments)
      }

      function cK() {
        return cK = Kr((function*(rr, Lr, tr, pr, sr) {
          let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Kr > 10) return yK.warn("Failed to get performance entry for request", {
            url: tr,
            initiatorType: Lr
          }), null;
          const Cr = function(rr, Lr) {
            for (let tr = rr.length - 1; tr >= 0; tr -= 1)
              if (Lr(rr[tr])) return rr[tr]
          }(rr.performance.getEntriesByName(tr), (rr => BK(rr) && rr.initiatorType === Lr && (qs(pr) || rr.startTime >= pr) && (qs(sr) || sr >= rr.startTime)));
          return Cr || (yield new Promise((rr => setTimeout(rr, 50 * Kr))), gK(rr, Lr, tr, pr, sr, Kr + 1))
        })), cK.apply(this, arguments)
      }

      function lK(rr) {
        let {
          body: Lr,
          options: tr,
          url: pr
        } = rr;
        if (es(Lr)) return null;
        const {
          hostname: sr,
          isHostDenied: Kr
        } = Xs(pr, tr);
        if (Kr) return sr + " is in deny list";
        if (Bs(Lr)) return Lr;
        if ((rr => "u" > typeof Document && rr instanceof Document)(Lr)) return Lr.textContent;
        if (ws(Lr)) return function(rr) {
          let Lr, tr, pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sr = [];
          return Ws(rr, (function(rr, pr) {
            qs(rr) || qs(pr) || "undefined" === pr || (Lr = encodeURIComponent((rr => rr instanceof File)(rr) ? rr.name : rr.toString()), tr = encodeURIComponent(pr), sr[sr.length] = tr + "=" + Lr)
          })), sr.join(pr)
        }(Lr);
        if (ys(Lr)) try {
          return JSON.stringify(Lr)
        } catch (Lr) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Lr)
      }

      function fK(rr, Lr) {
        let {
          entry: tr,
          method: sr,
          status: Kr,
          networkRequest: Cr,
          isInitial: br,
          start: kr,
          end: Sr,
          url: Rr,
          initiatorType: Nr
        } = Lr;
        kr = tr ? tr.startTime : kr, Sr = tr ? tr.responseEnd : Sr;
        const yr = Math.floor(Date.now() - rr.performance.now()),
          qr = Math.floor(yr + (kr || 0)),
          Br = [pr(pr({}, tr ? JSON.parse(JSON.stringify(tr.toJSON())) : {
            name: Rr
          }), {}, {
            startTime: qs(kr) ? void 0 : Math.round(kr),
            endTime: qs(Sr) ? void 0 : Math.round(Sr),
            timeOrigin: yr,
            timestamp: qr,
            method: sr,
            initiatorType: Nr || (tr ? tr.initiatorType : void 0),
            status: Kr,
            requestHeaders: Cr.requestHeaders,
            requestBody: Cr.requestBody,
            responseHeaders: Cr.responseHeaders,
            responseBody: Cr.responseBody,
            isInitial: br
          })];
        if ((rr => !as(rr) && ("navigation" === rr.entryType || "resource" === rr.entryType))(tr))
          for (const pr of tr.serverTiming || []) Br.push({
            timeOrigin: yr,
            timestamp: qr,
            startTime: Math.round(tr.startTime),
            name: pr.name,
            duration: pr.duration,
            entryType: "serverTiming"
          });
        return Br
      }
      const uK = ["video/", "audio/"];

      function HK(rr) {
        return ys(rr) && Ns(rr.getReader) && Ns(rr.tee)
      }
      const EK = "[SessionReplay] Timeout while trying to read body",
        YK = "[SessionReplay] Failed to read body";

      function FK(rr) {
        return `${YK}: ${rr}`
      }

      function iK(rr) {
        return `[SessionReplay] Body too large to record (> ${rr} bytes)`
      }

      function nK(rr, Lr) {
        if (!Lr.streamNetworkBody) return function(rr) {
          return new Promise((Lr => {
            const tr = setTimeout((() => Lr(EK)), 500);
            try {
              rr.clone().text().then((rr => Lr(rr)), (rr => Lr(FK(rr)))).finally((() => clearTimeout(tr)))
            } catch (rr) {
              clearTimeout(tr), Lr(YK)
            }
          }))
        }(rr);
        const tr = tK(Lr);
        return function(rr, Lr) {
          try {
            var tr, pr;
            const sr = null === (tr = rr.headers) || void 0 === tr || null === (pr = tr.get) || void 0 === pr ? void 0 : pr.call(tr, "content-length");
            if (!sr) return !1;
            const Kr = parseInt(sr, 10);
            return Number.isFinite(Kr) && Kr > Lr
          } catch (rr) {
            return !1
          }
        }(rr, tr) ? Promise.resolve(iK(tr)) : function(rr, Lr) {
          return new Promise((tr => {
            let pr, sr = !1;

            function Kr() {
              try {
                null == pr || pr.cancel().catch((() => {}))
              } catch (rr) {}
            }

            function Cr(rr) {
              sr || (sr = !0, clearTimeout(br), Kr(), tr(rr))
            }
            const br = setTimeout((() => Cr(EK)), 500);
            let kr;
            try {
              kr = rr.clone()
            } catch (rr) {
              return void Cr(YK)
            }
            const Sr = kr.body;
            if (!HK(Sr) || "undefined" == typeof TextDecoder) {
              try {
                kr.text().then((rr => Cr(rr)), (rr => Cr(FK(rr))))
              } catch (rr) {
                Cr(YK)
              }
              return
            }
            try {
              pr = Sr.getReader()
            } catch (rr) {
              return void Cr(YK)
            }
            const Rr = [];
            let Nr = 0;
            ! function rr() {
              pr.read().then((tr => {
                let {
                  done: pr,
                  value: br
                } = tr;
                if (sr) Kr();
                else if (pr) Cr((new TextDecoder).decode(function(rr, Lr) {
                  const tr = new Uint8Array(Lr);
                  let pr = 0;
                  for (const sr of rr) tr.set(sr, pr), pr += sr.byteLength;
                  return tr
                }(Rr, Nr)));
                else {
                  if (br) {
                    if (Nr + br.byteLength > Lr) return void Cr(iK(Lr));
                    Nr += br.byteLength, Rr.push(br)
                  }
                  rr()
                }
              }), (rr => Cr(FK(rr))))
            }()
          }))
        }(rr, tr)
      }

      function DK(rr) {
        return TK.apply(this, arguments)
      }

      function TK() {
        return (TK = Kr((function*(rr) {
          let {
            r: Lr,
            options: tr,
            url: pr
          } = rr;
          const {
            hostname: sr,
            isHostDenied: Kr
          } = Xs(pr, tr);
          return Kr ? Promise.resolve(sr + " is in deny list") : nK(Lr, tr)
        }))).apply(this, arguments)
      }

      function JK(rr) {
        return WK.apply(this, arguments)
      }

      function WK() {
        return (WK = Kr((function*(rr) {
          let {
            r: Lr,
            options: tr,
            url: pr
          } = rr;
          const sr = function(rr) {
            let {
              r: Lr,
              options: tr,
              url: pr
            } = rr;
            var sr;
            if ("chunked" === Lr.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Kr = null === (sr = Lr.headers.get("Content-Type")) || void 0 === sr ? void 0 : sr.toLowerCase(),
              Cr = uK.some((rr => null == Kr ? void 0 : Kr.startsWith(rr)));
            if (Kr && Cr) return `Content-Type ${Kr} is not supported`;
            const {
              hostname: br,
              isHostDenied: kr
            } = Xs(pr, tr);
            return kr ? br + " is in deny list" : null
          }({
            r: Lr,
            options: tr,
            url: pr
          });
          return as(sr) ? nK(Lr, tr) : Promise.resolve(sr)
        }))).apply(this, arguments)
      }
      let PK = null;

      function oK(rr, Lr, tr) {
        if (!("performance" in Lr)) return () => {};
        if (PK) return yK.warn("Network observer already initialised, doing nothing"), () => {};
        const sr = tr ? Object.assign({}, pK, tr) : pK;
        let Cr = !0,
          br = !1;
        const kr = Lr => {
            if (!Cr) return;
            const tr = [];
            let Kr = !1;
            Lr.requests.forEach((rr => {
              const Lr = "serverTiming" === rr.entryType;
              if (Lr && Kr) return;
              let pr;
              try {
                pr = sr.maskRequestFn(rr)
              } catch (rr) {
                return br || (br = !0, yK.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Lr || (Kr = !0))
              }
              Lr || (Kr = !pr || (rr => !!rr && NK.has(rr))(pr)), pr && tr.push(pr)
            })), tr.length > 0 && rr(pr(pr({}, Lr), {}, {
              requests: tr
            }))
          },
          Sr = function(rr, Lr, tr) {
            try {
              rr({
                requests: ZK(Lr, tr).flatMap((rr => fK(Lr, {
                  entry: rr,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (rr) {
              yK.error("Failed to capture initial performance entries for network capture", rr)
            }
            const pr = Lr.PerformanceObserver,
              sr = null == pr ? void 0 : pr.supportedEntryTypes;
            if (!pr || !Rs(sr)) return;
            const Kr = sr.filter((rr => tr.performanceEntryTypeToObserve.includes(rr)));
            if (!Kr.length) return;
            const Cr = new pr((pr => {
              rr({
                requests: pr.getEntries().filter((rr => qK(rr) || BK(rr) && tr.initiatorTypes.includes(rr.initiatorType) && (rr => !tr.recordBody && !tr.recordHeaders || "xmlhttprequest" !== rr.initiatorType && "fetch" !== rr.initiatorType)(rr))).flatMap((rr => fK(Lr, {
                  entry: rr,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Cr.observe({
              entryTypes: Kr
            }), () => {
              Cr.disconnect()
            }
          }(kr, Lr, sr),
          Rr = sr.recordHeaders || sr.recordBody;
        if (!Sr && !Rr) return Cr = !1, aK;
        let Nr = () => {},
          yr = () => {};
        return Rr && (Nr = function(rr, Lr, tr) {
          if (!tr.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const pr = vK("request", tr.recordHeaders),
            sr = vK("response", tr.recordHeaders),
            Kr = Is(Lr.XMLHttpRequest.prototype, "open", (Kr => function(Cr, br) {
              let kr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Sr = arguments.length > 3 ? arguments[3] : void 0,
                Rr = arguments.length > 4 ? arguments[4] : void 0;
              const Nr = this;
              try {
                const Kr = new Request(br),
                  kr = {};
                let Sr, Rr;
                const yr = {},
                  qr = Nr.setRequestHeader.bind(Nr);
                Nr.setRequestHeader = (rr, Lr) => (yr[rr] = Lr, qr(rr, Lr)), pr && (kr.requestHeaders = yr);
                const Br = Nr.send.bind(Nr);
                Nr.send = rr => (jK({
                  type: "request",
                  headers: yr,
                  url: br,
                  recordBody: tr.recordBody
                }) && (kr.requestBody = lK({
                  body: rr,
                  options: tr,
                  url: br
                })), Sr = Lr.performance.now(), Br(rr));
                const ar = () => {
                    Nr.removeEventListener("readystatechange", er), Nr.removeEventListener("error", ar), Nr.removeEventListener("abort", ar), Nr.removeEventListener("timeout", ar)
                  },
                  er = () => {
                    if (Nr.readyState !== Nr.DONE) return;
                    ar(), Rr = Lr.performance.now();
                    const pr = {};
                    Nr.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((rr => {
                      const Lr = rr.split(": "),
                        tr = Lr.shift(),
                        sr = Lr.join(": ");
                      tr && (pr[tr] = sr)
                    })), sr && (kr.responseHeaders = pr), jK({
                      type: "response",
                      headers: pr,
                      url: br,
                      recordBody: tr.recordBody
                    }) && (kr.responseBody = lK({
                      body: Nr.response,
                      options: tr,
                      url: br
                    })), gK(Lr, "xmlhttprequest", Kr.url, Sr, Rr).then((tr => {
                      rr({
                        requests: fK(Lr, {
                          entry: tr,
                          method: Cr,
                          status: null == Nr ? void 0 : Nr.status,
                          networkRequest: kr,
                          start: Sr,
                          end: Rr,
                          url: br.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Nr.addEventListener("readystatechange", er), Nr.addEventListener("error", ar), Nr.addEventListener("abort", ar), Nr.addEventListener("timeout", ar)
              } catch (rr) {
                yK.error("Failed to instrument XHR for network capture", rr)
              }
              Kr.call(Nr, Cr, br.toString(), kr, Sr, Rr)
            }));
          return () => {
            Kr()
          }
        }(kr, Lr, sr), yr = !0 === sr.captureFetchSynchronously ? function(rr, Lr, tr) {
          if (!tr.initiatorTypes.includes("fetch")) return () => {};
          const pr = vK("request", tr.recordHeaders),
            sr = vK("response", tr.recordHeaders),
            Cr = Is(Lr, "fetch", (Cr => function(br, kr) {
              let Sr;
              try {
                Sr = new Request(br, kr)
              } catch (rr) {
                yK.error("Failed to instrument fetch for network capture", rr);
                try {
                  return Promise.resolve(Cr(br, kr))
                } catch (rr) {
                  return new Promise(((tr, pr) => pr(rr)))
                }
              }
              const Rr = {};
              let Nr, yr;
              const qr = Kr((function*() {
                  try {
                    const rr = {};
                    Sr.headers.forEach(((Lr, tr) => {
                      rr[tr] = Lr
                    })), pr && (Rr.requestHeaders = rr), !HK(null == kr ? void 0 : kr.body) && jK({
                      type: "request",
                      headers: rr,
                      url: br,
                      recordBody: tr.recordBody
                    }) && (Rr.requestBody = yield DK({
                      r: Sr,
                      options: tr,
                      url: br
                    }))
                  } catch (rr) {
                    yK.error("Failed to record fetch request for network capture", rr)
                  }
                }))(),
                Br = (ar = Kr((function*(rr) {
                  try {
                    const Lr = {};
                    rr.headers.forEach(((rr, tr) => {
                      Lr[tr] = rr
                    })), sr && (Rr.responseHeaders = Lr), jK({
                      type: "response",
                      headers: Lr,
                      url: br,
                      recordBody: tr.recordBody
                    }) && (Rr.responseBody = yield JK({
                      r: rr,
                      options: tr,
                      url: br
                    }))
                  } catch (rr) {
                    yK.error("Failed to record fetch response for network capture", rr)
                  }
                })), function(rr) {
                  return ar.apply(this, arguments)
                });
              var ar;
              try {
                Nr = Lr.performance.now()
              } catch (rr) {}
              let er;
              try {
                er = wK(br) ? Cr(Sr) : Cr(br, kr)
              } catch (rr) {
                er = new Promise(((tr, pr) => pr(rr)))
              }
              const Zr = Promise.resolve(er).then((rr => {
                try {
                  yr = Lr.performance.now()
                } catch (rr) {}
                return {
                  status: "fulfilled",
                  response: rr
                }
              }), (rr => ({
                status: "rejected",
                error: rr
              })));
              return Kr((function*() {
                let tr;
                try {
                  yield qr;
                  const rr = yield Zr;
                  if ("rejected" === rr.status) throw rr.error;
                  return tr = rr.response, yield Br(tr), tr
                } finally {
                  (pr = tr, gK(Lr, "fetch", Sr.url, Nr, yr).then((tr => {
                    rr({
                      requests: fK(Lr, {
                        entry: tr,
                        method: Sr.method,
                        status: null == pr ? void 0 : pr.status,
                        networkRequest: Rr,
                        start: Nr,
                        end: yr,
                        url: Sr.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var pr
              }))()
            }));
          return () => {
            Cr()
          }
        }(kr, Lr, sr) : function(rr, Lr, tr) {
          if (!tr.initiatorTypes.includes("fetch")) return () => {};
          const pr = vK("request", tr.recordHeaders),
            sr = vK("response", tr.recordHeaders),
            Cr = Is(Lr, "fetch", (Cr => function() {
              var br = Kr((function*(Kr, br) {
                let kr, Sr;
                try {
                  kr = new Request(Kr, br)
                } catch (rr) {
                  return yK.error("Failed to instrument fetch for network capture", rr), Cr(Kr, br)
                }
                const Rr = {};
                let Nr, yr;
                try {
                  try {
                    const rr = {};
                    kr.headers.forEach(((Lr, tr) => {
                      rr[tr] = Lr
                    })), pr && (Rr.requestHeaders = rr), !HK(null == br ? void 0 : br.body) && jK({
                      type: "request",
                      headers: rr,
                      url: Kr,
                      recordBody: tr.recordBody
                    }) && (Rr.requestBody = yield DK({
                      r: kr,
                      options: tr,
                      url: Kr
                    }))
                  } catch (rr) {
                    yK.error("Failed to record fetch request for network capture", rr)
                  }
                  Nr = Lr.performance.now(), Sr = wK(Kr) ? yield Cr(kr): yield Cr(Kr, br), yr = Lr.performance.now();
                  try {
                    const rr = {};
                    Sr.headers.forEach(((Lr, tr) => {
                      rr[tr] = Lr
                    })), sr && (Rr.responseHeaders = rr), jK({
                      type: "response",
                      headers: rr,
                      url: Kr,
                      recordBody: tr.recordBody
                    }) && (Rr.responseBody = yield JK({
                      r: Sr,
                      options: tr,
                      url: Kr
                    }))
                  } catch (rr) {
                    yK.error("Failed to record fetch response for network capture", rr)
                  }
                  return Sr
                } finally {
                  gK(Lr, "fetch", kr.url, Nr, yr).then((tr => {
                    rr({
                      requests: fK(Lr, {
                        entry: tr,
                        method: kr.method,
                        status: null == Sr ? void 0 : Sr.status,
                        networkRequest: Rr,
                        start: Nr,
                        end: yr,
                        url: kr.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(rr, Lr) {
                return br.apply(this, arguments)
              }
            }()));
          return () => {
            Cr()
          }
        }(kr, Lr, sr)), PK = () => {
          Cr = !1, null == Sr || Sr(), Nr(), yr(), PK = null
        }, PK
      }
      const OK = "$replay_override_sampling",
        AK = "$replay_override_linked_flag",
        dK = "$replay_override_url_trigger",
        IK = "$replay_override_event_trigger",
        XK = "$session_is_sampled",
        MK = "$session_recording_url_trigger_activated_session",
        hK = "$session_recording_event_trigger_activated_session",
        mK = "$posthog_sr_group_event_trigger_",
        GK = "$posthog_sr_group_url_trigger_",
        QK = "$sess_rec_flush_size",
        VK = "$sdk_debug_replay_event_trigger_status",
        zK = "$sdk_debug_replay_linked_flag_trigger_status",
        UK = "$sdk_debug_replay_matched_recording_trigger_groups",
        rC = "$sdk_debug_replay_pending_trigger_conditions",
        LC = "$sdk_debug_replay_remote_trigger_matching_config",
        tC = "$sdk_debug_replay_trigger_groups_count",
        pC = "$sdk_debug_replay_url_trigger_status",
        sC = "$sdk_debug_rrweb_attached",
        KC = "$sdk_debug_rrweb_start_attempted",
        CC = "$session_recording_start_reason",
        bC = "disabled",
        kC = "sampled",
        SC = "active",
        RC = "buffering",
        NC = "paused",
        yC = "rrweb_error",
        qC = "trigger_activated",
        BC = "trigger_pending",
        aC = "trigger_disabled";

      function eC(rr, Lr, tr, pr, sr, Kr) {
        return 0 === Lr ? aC : (null == rr ? void 0 : rr.get_property(tr ? pr + tr : sr)) === Kr ? qC : BC
      }

      function ZC(rr, Lr, tr) {
        return Lr.some((Lr => {
          var pr;
          return "regex" === Lr.matching && (null !== (pr = null == tr ? void 0 : tr.get(Lr.url)) && void 0 !== pr ? pr : new RegExp(Lr.url)).test(rr)
        }))
      }

      function vC(rr) {
        return rr.includes("trigger_activated") ? qC : rr.includes("trigger_pending") ? BC : aC
      }

      function wC(rr) {
        const Lr = new Set(rr);
        switch (Lr.delete(aC), Lr.size) {
          case 0:
            return aC;
          case 1:
            return Array.from(Lr)[0];
          default:
            return BC
        }
      }
      var xC = class {
          constructor(rr) {
            this.q = rr
          }
          triggerStatus(rr) {
            return vC(this.q.map((Lr => Lr.triggerStatus(rr))))
          }
          triggerStatusNoSideEffects(rr) {
            return vC(this.q.map((Lr => Lr.triggerStatusNoSideEffects(rr))))
          }
          stop() {
            this.q.forEach((rr => rr.stop()))
          }
        },
        jC = class {
          constructor(rr) {
            this.q = rr
          }
          triggerStatus(rr) {
            return wC(this.q.map((Lr => Lr.triggerStatus(rr))))
          }
          triggerStatusNoSideEffects(rr) {
            return wC(this.q.map((Lr => Lr.triggerStatusNoSideEffects(rr))))
          }
          stop() {
            this.q.forEach((rr => rr.stop()))
          }
        },
        gC = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return qC
          }
          stop() {}
        };
      const cC = rr => "sessionRecording" in rr;
      var lC = class {
          constructor(rr, Lr) {
            this._instance = rr, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Lr
          }
          onConfig(rr) {
            var Lr, tr;
            this.j = (cC(rr) ? ys(rr.sessionRecording) ? null === (Lr = rr.sessionRecording) || void 0 === Lr ? void 0 : Lr.urlTriggers : [] : null == rr ? void 0 : rr.urlTriggers) || [], this.B = (cC(rr) ? ys(rr.sessionRecording) ? null === (tr = rr.sessionRecording) || void 0 === tr ? void 0 : tr.urlBlocklist : [] : null == rr ? void 0 : rr.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const rr of this.j)
              if ("regex" === rr.matching && !this.H.has(rr.url)) try {
                this.H.set(rr.url, new RegExp(rr.url))
              } catch (Lr) {
                Ds.error("Invalid URL trigger regex pattern:", rr.url, Lr)
              }
            for (const rr of this.B)
              if ("regex" === rr.matching && !this.U.has(rr.url)) try {
                this.U.set(rr.url, new RegExp(rr.url))
              } catch (Lr) {
                Ds.error("Invalid URL blocklist regex pattern:", rr.url, Lr)
              }
          }
          onRemoteConfig(rr) {
            this.onConfig(rr)
          }
          Z(rr) {
            return eC(this._instance, this.j.length, this.V, GK, MK, rr)
          }
          triggerStatus(rr) {
            const Lr = this.triggerStatusNoSideEffects(rr);
            return this._instance.register_for_session({
              [pC]: Lr
            }), Lr
          }
          triggerStatusNoSideEffects(rr) {
            return this.Z(rr)
          }
          isCurrentUrlBlocked() {
            const rr = Ms(this._instance);
            if (!rr) return !1;
            try {
              return ZC(rr, this.B, this.U)
            } catch (rr) {
              return !0
            }
          }
          checkUrlBlocklist(rr, Lr) {
            const tr = Ms(this._instance);
            if (!tr) return;
            if (tr === this.W) return;
            this.W = tr;
            const pr = this.urlBlocked,
              sr = ZC(tr, this.B, this.U);
            pr && sr || (sr && !pr ? rr() : !sr && pr && Lr())
          }
          checkUrlTriggerConditions(rr, Lr, tr, pr) {
            const sr = Ms(this._instance);
            if (!sr) return;
            if (sr === this.W) return;
            this.W = sr;
            const Kr = this.urlBlocked,
              Cr = ZC(sr, this.B, this.U);
            Cr && !Kr ? rr() : !Cr && Kr && Lr();
            const br = this.Z(pr) === qC,
              kr = ZC(sr, this.j, this.H);
            !br && kr && tr("url", sr)
          }
          stop() {
            this.W = ""
          }
        },
        fC = class {
          constructor(rr) {
            this._instance = rr, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const rr = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [zK]: rr
            }), rr
          }
          triggerStatusNoSideEffects() {
            let rr = BC;
            return es(this.linkedFlag) && (rr = aC), this.linkedFlagSeen && (rr = qC), rr
          }
          onConfig(rr, Lr) {
            var tr;
            if (this.linkedFlag = (cC(rr) ? ys(rr.sessionRecording) ? null === (tr = rr.sessionRecording) || void 0 === tr ? void 0 : tr.linkedFlag : null : null == rr ? void 0 : rr.linkedFlag) || null, !es(this.linkedFlag) && !this.linkedFlagSeen) {
              const rr = Bs(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                tr = Bs(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((pr, sr) => {
                let Kr = !1;
                if (ys(sr) && rr in sr) {
                  const Lr = sr[rr];
                  Kr = vs(Lr) ? !0 === Lr : tr ? Lr === tr : !!Lr
                }
                const Cr = Kr && !this.linkedFlagSeen;
                this.linkedFlagSeen = Kr, Cr && Lr(rr, tr)
              }))
            }
          }
          onRemoteConfig(rr, Lr) {
            this.onConfig(rr, Lr)
          }
          stop() {
            this.J()
          }
        },
        uC = class {
          constructor(rr, Lr) {
            this._instance = rr, this.K = [], this.V = Lr
          }
          onConfig(rr) {
            var Lr;
            this.K = (cC(rr) ? ys(rr.sessionRecording) ? null === (Lr = rr.sessionRecording) || void 0 === Lr ? void 0 : Lr.eventTriggers : [] : null == rr ? void 0 : rr.eventTriggers) || []
          }
          onRemoteConfig(rr) {
            this.onConfig(rr)
          }
          X(rr) {
            return eC(this._instance, this.K.length, this.V, mK, hK, rr)
          }
          triggerStatus(rr) {
            const Lr = this.triggerStatusNoSideEffects(rr);
            return this._instance.register_for_session({
              [VK]: Lr
            }), Lr
          }
          triggerStatusNoSideEffects(rr) {
            return this.X(rr)
          }
          checkEventTriggerConditions(rr, Lr, tr) {
            if (0 === this.K.length) return;
            const pr = this.X(tr) === qC,
              sr = this.K.includes(rr);
            !pr && sr && Lr("event", rr)
          }
          stop() {}
        },
        HC = class {
          constructor(rr, Lr, tr) {
            if (this._instance = rr, this.group = Lr, this.Y = new lC(rr, Lr.id), this.tt = new uC(rr, Lr.id), this.et = new fC(rr), Lr.conditions.events && Lr.conditions.events.length > 0 || Lr.conditions.urls && Lr.conditions.urls.length > 0 || Lr.conditions.flag) {
              const rr = (Lr.conditions.events || []).map((rr => rr.name)),
                pr = {
                  urlTriggers: Lr.conditions.urls || [],
                  eventTriggers: rr,
                  linkedFlag: Lr.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(pr), this.tt.onConfig(pr), this.et.onConfig(pr, tr);
              const sr = [this.tt, this.Y, this.et];
              this.nt = "any" === Lr.conditions.matchType ? new xC(sr) : new jC(sr)
            } else this.nt = new gC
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
                status: Lr
              } = rr;
              return Lr === BC
            })).map((rr => {
              let {
                label: Lr
              } = rr;
              return Lr
            }))
          }
          checkEventTriggerConditions(rr, Lr, tr) {
            this.tt.checkEventTriggerConditions(rr, Lr, tr)
          }
          checkUrlTriggerConditions(rr, Lr, tr, pr) {
            this.Y.checkUrlTriggerConditions(rr, Lr, tr, pr)
          }
          activateTrigger(rr, Lr) {
            var tr;
            const pr = "url" === rr ? GK + this.group.id : mK + this.group.id;
            null === (tr = this._instance.persistence) || void 0 === tr || tr.register({
              [pr]: Lr
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function EC(rr) {
        if (rr.rrwebError) return yC;
        if (!rr.receivedFlags) return RC;
        if (!rr.isRecordingEnabled) return bC;
        if (rr.urlTriggerMatching.urlBlocked) return NC;
        const Lr = !0 === rr.isSampled,
          tr = new xC([rr.eventTriggerMatching, rr.urlTriggerMatching, rr.linkedFlagMatching]).triggerStatus(rr.sessionId);
        return Lr ? kC : "trigger_activated" === tr ? SC : "trigger_pending" === tr ? RC : !1 === rr.isSampled ? bC : SC
      }

      function YC(rr) {
        if (rr.rrwebError) return yC;
        if (!rr.receivedFlags) return RC;
        if (!rr.isRecordingEnabled) return bC;
        if (rr.urlTriggerMatching.urlBlocked) return NC;
        const Lr = new jC([rr.eventTriggerMatching, rr.urlTriggerMatching, rr.linkedFlagMatching]).triggerStatus(rr.sessionId),
          tr = Lr !== aC,
          pr = vs(rr.isSampled);
        return tr && "trigger_pending" === Lr ? RC : tr && "trigger_disabled" === Lr || pr && !rr.isSampled ? bC : !0 === rr.isSampled ? kC : SC
      }

      function FC() {
        const rr = [];
        return function(Lr, tr) {
          if (ys(tr) || Rs(tr)) {
            for (; rr.length > 0 && rr[rr.length - 1] !== this;) rr.pop();
            return rr.includes(tr) ? "[Circular]" : (rr.push(tr), tr)
          }
          return tr
        }
      }

      function iC(rr) {
        try {
          const Lr = JSON.stringify(rr, FC());
          return Lr ? new Blob([Lr]).size : 0
        } catch (rr) {
          return -1
        }
      }

      function nC(rr) {
        if (as(rr)) return 4;
        if (qs(rr)) return 0;
        switch (typeof rr) {
          case "string":
            return rr.length + 2;
          case "number":
            return String(rr).length;
          case "boolean":
            return rr ? 4 : 5;
          case "object": {
            if (Rs(rr)) {
              let Lr = 2;
              for (let tr = 0; rr.length > tr; tr++) {
                tr > 0 && (Lr += 1);
                const pr = rr[tr];
                Lr += qs(pr) || as(pr) ? 4 : nC(pr)
              }
              return Lr
            }
            const Lr = rr;
            let tr = 2,
              pr = !0;
            for (const rr in Lr) {
              if (!{}.hasOwnProperty.call(Lr, rr)) continue;
              const sr = Lr[rr];
              qs(sr) || (pr || (tr += 1), pr = !1, tr += rr.length + 3 + nC(sr))
            }
            return tr
          }
          default:
            return 0
        }
      }

      function DC(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (rr.size >= Lr && rr.data.length > 1) {
          const Lr = Math.floor(rr.data.length / 2),
            tr = rr.sizes.slice(0, Lr),
            pr = rr.sizes.slice(Lr);
          return [DC({
            size: tr.reduce(((rr, Lr) => rr + Lr), 0),
            data: rr.data.slice(0, Lr),
            sizes: tr,
            sessionId: rr.sessionId,
            windowId: rr.windowId
          }), DC({
            size: pr.reduce(((rr, Lr) => rr + Lr), 0),
            data: rr.data.slice(Lr),
            sizes: pr,
            sessionId: rr.sessionId,
            windowId: rr.windowId
          })].flatMap((rr => rr))
        }
        return [rr]
      }
      var TC = Uint8Array,
        JC = Uint16Array,
        WC = Uint32Array,
        PC = new TC([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        oC = new TC([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        OC = new TC([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        AC = function(rr, Lr) {
          for (var tr = new JC(31), pr = 0; 31 > pr; ++pr) tr[pr] = Lr += 1 << rr[pr - 1];
          var sr = new WC(tr[30]);
          for (pr = 1; 30 > pr; ++pr)
            for (var Kr = tr[pr]; tr[pr + 1] > Kr; ++Kr) sr[Kr] = Kr - tr[pr] << 5 | pr;
          return [tr, sr]
        },
        dC = AC(PC, 2),
        IC = dC[1];
      dC[0][28] = 258, IC[258] = 28;
      for (var XC = AC(oC, 0)[1], MC = new JC(32768), hC = 0; 32768 > hC; ++hC) {
        var mC = (43690 & hC) >>> 1 | (21845 & hC) << 1;
        MC[hC] = ((65280 & (mC = (61680 & (mC = (52428 & mC) >>> 2 | (13107 & mC) << 2)) >>> 4 | (3855 & mC) << 4)) >>> 8 | (255 & mC) << 8) >>> 1
      }
      var GC = function(rr, Lr, tr) {
          for (var pr = rr.length, sr = 0, Kr = new JC(Lr); pr > sr; ++sr) ++Kr[rr[sr] - 1];
          var Cr, br = new JC(Lr);
          for (sr = 0; Lr > sr; ++sr) br[sr] = br[sr - 1] + Kr[sr - 1] << 1;
          if (tr) {
            Cr = new JC(1 << Lr);
            var kr = 15 - Lr;
            for (sr = 0; pr > sr; ++sr)
              if (rr[sr])
                for (var Sr = sr << 4 | rr[sr], Rr = Lr - rr[sr], Nr = br[rr[sr] - 1]++ << Rr, yr = Nr | (1 << Rr) - 1; yr >= Nr; ++Nr) Cr[MC[Nr] >>> kr] = Sr
          } else
            for (Cr = new JC(pr), sr = 0; pr > sr; ++sr) Cr[sr] = MC[br[rr[sr] - 1]++] >>> 15 - rr[sr];
          return Cr
        },
        QC = new TC(288);
      for (hC = 0; 144 > hC; ++hC) QC[hC] = 8;
      for (hC = 144; 256 > hC; ++hC) QC[hC] = 9;
      for (hC = 256; 280 > hC; ++hC) QC[hC] = 7;
      for (hC = 280; 288 > hC; ++hC) QC[hC] = 8;
      var VC = new TC(32);
      for (hC = 0; 32 > hC; ++hC) VC[hC] = 5;
      var zC = GC(QC, 9, 0),
        UC = GC(VC, 5, 0),
        rb = function(rr) {
          return (rr / 8 | 0) + (7 & rr && 1)
        },
        Lb = function(rr, Lr, tr) {
          (null == Lr || 0 > Lr) && (Lr = 0), (null == tr || tr > rr.length) && (tr = rr.length);
          var pr = new(rr instanceof JC ? JC : rr instanceof WC ? WC : TC)(tr - Lr);
          return pr.set(rr.subarray(Lr, tr)), pr
        },
        tb = function(rr, Lr, tr) {
          var pr = Lr / 8 | 0;
          rr[pr] |= tr <<= 7 & Lr, rr[pr + 1] |= tr >>> 8
        },
        pb = function(rr, Lr, tr) {
          var pr = Lr / 8 | 0;
          rr[pr] |= tr <<= 7 & Lr, rr[pr + 1] |= tr >>> 8, rr[pr + 2] |= tr >>> 16
        },
        sb = function(rr, Lr) {
          for (var tr = [], pr = 0; rr.length > pr; ++pr) rr[pr] && tr.push({
            s: pr,
            f: rr[pr]
          });
          var sr = tr.length,
            Kr = tr.slice();
          if (!sr) return [new TC(0), 0];
          if (1 == sr) {
            var Cr = new TC(tr[0].s + 1);
            return Cr[tr[0].s] = 1, [Cr, 1]
          }
          tr.sort((function(rr, Lr) {
            return rr.f - Lr.f
          })), tr.push({
            s: -1,
            f: 25001
          });
          var br = tr[0],
            kr = tr[1],
            Sr = 0,
            Rr = 1,
            Nr = 2;
          for (tr[0] = {
              s: -1,
              f: br.f + kr.f,
              l: br,
              r: kr
            }; Rr != sr - 1;) br = tr[tr[Nr].f > tr[Sr].f ? Sr++ : Nr++], kr = tr[Sr != Rr && tr[Nr].f > tr[Sr].f ? Sr++ : Nr++], tr[Rr++] = {
            s: -1,
            f: br.f + kr.f,
            l: br,
            r: kr
          };
          var yr = Kr[0].s;
          for (pr = 1; sr > pr; ++pr) Kr[pr].s > yr && (yr = Kr[pr].s);
          var qr = new JC(yr + 1),
            Br = Kb(tr[Rr - 1], qr, 0);
          if (Br > Lr) {
            pr = 0;
            var ar = 0,
              er = Br - Lr,
              Zr = 1 << er;
            for (Kr.sort((function(rr, Lr) {
                return qr[Lr.s] - qr[rr.s] || rr.f - Lr.f
              })); sr > pr; ++pr) {
              var vr = Kr[pr].s;
              if (Lr >= qr[vr]) break;
              ar += Zr - (1 << Br - qr[vr]), qr[vr] = Lr
            }
            for (ar >>>= er; ar > 0;) {
              var wr = Kr[pr].s;
              Lr > qr[wr] ? ar -= 1 << Lr - qr[wr]++ - 1 : ++pr
            }
            for (; pr >= 0 && ar; --pr) {
              var xr = Kr[pr].s;
              qr[xr] == Lr && (--qr[xr], ++ar)
            }
            Br = Lr
          }
          return [new TC(qr), Br]
        },
        Kb = function(rr, Lr, tr) {
          return -1 == rr.s ? Math.max(Kb(rr.l, Lr, tr + 1), Kb(rr.r, Lr, tr + 1)) : Lr[rr.s] = tr
        },
        Cb = function(rr) {
          for (var Lr = rr.length; Lr && !rr[--Lr];);
          for (var tr = new JC(++Lr), pr = 0, sr = rr[0], Kr = 1, Cr = function(rr) {
              tr[pr++] = rr
            }, br = 1; Lr >= br; ++br)
            if (rr[br] == sr && br != Lr) ++Kr;
            else {
              if (!sr && Kr > 2) {
                for (; Kr > 138; Kr -= 138) Cr(32754);
                Kr > 2 && (Cr(Kr > 10 ? Kr - 11 << 5 | 28690 : Kr - 3 << 5 | 12305), Kr = 0)
              } else if (Kr > 3) {
                for (Cr(sr), --Kr; Kr > 6; Kr -= 6) Cr(8304);
                Kr > 2 && (Cr(Kr - 3 << 5 | 8208), Kr = 0)
              }
              for (; Kr--;) Cr(sr);
              Kr = 1, sr = rr[br]
            } return [tr.subarray(0, pr), Lr]
        },
        bb = function(rr, Lr) {
          for (var tr = 0, pr = 0; Lr.length > pr; ++pr) tr += rr[pr] * Lr[pr];
          return tr
        },
        kb = function(rr, Lr, tr) {
          var pr = tr.length,
            sr = rb(Lr + 2);
          rr[sr] = 255 & pr, rr[sr + 1] = pr >>> 8, rr[sr + 2] = 255 ^ rr[sr], rr[sr + 3] = 255 ^ rr[sr + 1];
          for (var Kr = 0; pr > Kr; ++Kr) rr[sr + Kr + 4] = tr[Kr];
          return 8 * (sr + 4 + pr)
        },
        Sb = function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
          tb(Lr, Rr++, tr), ++sr[256];
          for (var Nr = sb(sr, 15), yr = Nr[0], qr = Nr[1], Br = sb(Kr, 15), ar = Br[0], er = Br[1], Zr = Cb(yr), vr = Zr[0], wr = Zr[1], xr = Cb(ar), jr = xr[0], gr = xr[1], cr = new JC(19), lr = 0; vr.length > lr; ++lr) cr[31 & vr[lr]]++;
          for (lr = 0; jr.length > lr; ++lr) cr[31 & jr[lr]]++;
          for (var fr = sb(cr, 7), ur = fr[0], Hr = fr[1], Er = 19; Er > 4 && !ur[OC[Er - 1]]; --Er);
          var Yr, Fr, ir, nr, Dr = Sr + 5 << 3,
            Tr = bb(sr, QC) + bb(Kr, VC) + Cr,
            Jr = bb(sr, yr) + bb(Kr, ar) + Cr + 14 + 3 * Er + bb(cr, ur) + (2 * cr[16] + 3 * cr[17] + 7 * cr[18]);
          if (Tr >= Dr && Jr >= Dr) return kb(Lr, Rr, rr.subarray(kr, kr + Sr));
          if (tb(Lr, Rr, 1 + (Tr > Jr)), Rr += 2, Tr > Jr) {
            Yr = GC(yr, qr, 0), Fr = yr, ir = GC(ar, er, 0), nr = ar;
            var Wr = GC(ur, Hr, 0);
            for (tb(Lr, Rr, wr - 257), tb(Lr, Rr + 5, gr - 1), tb(Lr, Rr + 10, Er - 4), Rr += 14, lr = 0; Er > lr; ++lr) tb(Lr, Rr + 3 * lr, ur[OC[lr]]);
            Rr += 3 * Er;
            for (var Pr = [vr, jr], or = 0; 2 > or; ++or) {
              var Or = Pr[or];
              for (lr = 0; Or.length > lr; ++lr) tb(Lr, Rr, Wr[Ar = 31 & Or[lr]]), Rr += ur[Ar], Ar > 15 && (tb(Lr, Rr, Or[lr] >>> 5 & 127), Rr += Or[lr] >>> 12)
            }
          } else Yr = zC, Fr = QC, ir = UC, nr = VC;
          for (lr = 0; br > lr; ++lr)
            if (pr[lr] > 255) {
              var Ar;
              pb(Lr, Rr, Yr[257 + (Ar = pr[lr] >>> 18 & 31)]), Rr += Fr[Ar + 257], Ar > 7 && (tb(Lr, Rr, pr[lr] >>> 23 & 31), Rr += PC[Ar]);
              var dr = 31 & pr[lr];
              pb(Lr, Rr, ir[dr]), Rr += nr[dr], dr > 3 && (pb(Lr, Rr, pr[lr] >>> 5 & 8191), Rr += oC[dr])
            } else pb(Lr, Rr, Yr[pr[lr]]), Rr += Fr[pr[lr]];
          return pb(Lr, Rr, Yr[256]), Rr + Fr[256]
        },
        Rb = new WC([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Nb = (new TC(0), function() {
          for (var rr = new WC(256), Lr = 0; 256 > Lr; ++Lr) {
            for (var tr = Lr, pr = 9; --pr;) tr = (1 & tr && 3988292384) ^ tr >>> 1;
            rr[Lr] = tr
          }
          return rr
        }()),
        yb = function(rr, Lr, tr) {
          for (; tr; ++Lr) rr[Lr] = tr, tr >>>= 8
        };

      function qb(rr, Lr) {
        var tr = "";
        if (!Lr && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(rr);
        for (var pr = 0; rr.length > pr;) {
          var sr = rr[pr++];
          128 > sr || Lr ? tr += String.fromCharCode(sr) : 224 > sr ? tr += String.fromCharCode((31 & sr) << 6 | 63 & rr[pr++]) : 240 > sr ? tr += String.fromCharCode((15 & sr) << 12 | (63 & rr[pr++]) << 6 | 63 & rr[pr++]) : (sr = ((15 & sr) << 18 | (63 & rr[pr++]) << 12 | (63 & rr[pr++]) << 6 | 63 & rr[pr++]) - 65536, tr += String.fromCharCode(55296 | sr >> 10, 56320 | 1023 & sr))
        }
        return tr
      }
      var Bb = class {
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var tr, pr, sr, Kr;
          this._rrweb = rr, this.it = Lr, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const rr = Date.now(),
              Lr = rr - this.ot;
            Lr > 0 ? (this.ct = Math.min(this.dt, this.ct + Lr / 1e3 * this.ht), this.ot = rr) : this.ot = rr
          }, this.ft = rr => {
            if (!this.rt[rr]) {
              var Lr, tr;
              this.rt[rr] = !0;
              const pr = this.vt(rr);
              null === (Lr = (tr = this.it).onBlockedNode) || void 0 === Lr || Lr.call(tr, rr, pr)
            }
          }, this.yt = rr => {
            const Lr = this.vt(rr);
            if ("svg" !== (null == Lr ? void 0 : Lr.nodeName) && Lr instanceof Element) {
              const rr = Lr.closest("svg");
              if (rr) return [this._rrweb.mirror.getId(rr), rr]
            }
            return [rr, Lr]
          }, this.vt = rr => this._rrweb.mirror.cKr(rr), this.bt = rr => {
            var Lr, tr, pr, sr, Kr, Cr, br, kr;
            return (null !== (Lr = null === (tr = rr.removes) || void 0 === tr ? void 0 : tr.length) && void 0 !== Lr ? Lr : 0) + (null !== (pr = null === (sr = rr.attributes) || void 0 === sr ? void 0 : sr.length) && void 0 !== pr ? pr : 0) + (null !== (Kr = null === (Cr = rr.texts) || void 0 === Cr ? void 0 : Cr.length) && void 0 !== Kr ? Kr : 0) + (null !== (br = null === (kr = rr.adds) || void 0 === kr ? void 0 : kr.length) && void 0 !== br ? br : 0)
          }, this.throttleMutations = rr => {
            if (3 !== rr.type || 0 !== rr.data.source) return rr;
            const Lr = rr.data,
              tr = this.bt(Lr);
            if (Lr.attributes) {
              const rr = Lr.attributes.length;
              Lr.attributes = Lr.attributes.filter((rr => {
                const [Lr] = this.yt(rr.id);
                return !this.wt.consumeRateLimit(Lr) && rr
              }));
              const tr = rr - Lr.attributes.length;
              var pr, sr;
              tr > 0 && (null === (pr = (sr = this.it).onDroppedAttributeMutations) || void 0 === pr || pr.call(sr, tr))
            }
            const Kr = this.bt(Lr);
            if (0 === Kr && tr !== Kr) return;
            if (this.kt) return rr;
            this.ut();
            const Cr = nC(rr);
            var br, kr;
            return Cr > this.ct ? (null === (br = (kr = this.it).onDroppedOversizedMutation) || void 0 === br || br.call(kr, Cr), void this._t()) : (this.ct -= Cr, rr)
          }, this._t = () => {
            if (this.St) return;
            const rr = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var rr, Lr;
              this.St = void 0, this.st = Date.now(), null === (rr = (Lr = this.it).requestFullSnapshot) || void 0 === rr || rr.call(Lr)
            }), rr)
          }, this.wt = new gs({
            bucketSize: null !== (tr = this.it.bucketSize) && void 0 !== tr ? tr : 100,
            refillRate: null !== (pr = this.it.refillRate) && void 0 !== pr ? pr : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Ds
          }), this.dt = null !== (sr = this.it.bytesBucketSize) && void 0 !== sr ? sr : 0, this.ht = null !== (Kr = this.it.bytesRefillRate) && void 0 !== Kr ? Kr : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Cr = this.it.resyncIntervalMs;
          this.xt = Zs(Cr) && Number.isFinite(Cr) && Cr > 0 ? Cr : 3e5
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
        return Zs(rr) && isFinite(rr) && Math.floor(rr) === rr
      }), Ls && !qs(Ls.crypto) && crypto;
      let ab = null;
      const eb = {
        At() {
          if (!as(ab)) return ab;
          if (ab = !0, qs(Ls)) ab = !1;
          else try {
            const rr = "__support__";
            eb.$t(rr, "xyz"), '"xyz"' !== eb.Ot(rr) && (ab = !1), eb.Pt(rr)
          } catch (rr) {
            ab = !1
          }
          return ab
        },
        Lt(rr) {
          Ds.error("sessionStorage error: ", rr)
        },
        Ot(rr) {
          try {
            return null == Ls ? void 0 : Ls.sessionStorage.getItem(rr)
          } catch (rr) {
            eb.Lt(rr)
          }
          return null
        },
        Dt(rr) {
          try {
            return JSON.parse(eb.Ot(rr)) || null
          } catch (rr) {}
          return null
        },
        $t(rr, Lr) {
          try {
            return null == Ls || Ls.sessionStorage.setItem(rr, JSON.stringify(Lr)), !0
          } catch (rr) {
            eb.Lt(rr)
          }
          return !1
        },
        Pt(rr) {
          try {
            null == Ls || Ls.sessionStorage.removeItem(rr)
          } catch (rr) {
            eb.Lt(rr)
          }
        }
      };
      is.DEBUG = !1, is.LIB_VERSION = "1.438.7", is.LIB_NAME = "web";
      var Zb = is,
        vb = class {
          constructor(rr) {
            if (!rr.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = rr.get_property.bind(rr), this.Nt = rr.persistence.set_property.bind(rr.persistence)
          }
          trackSize(rr, Lr) {
            this.Nt(QK, {
              sessionId: rr,
              size: this.currentTrackedSize(rr) + Lr
            })
          }
          currentTrackedSize(rr) {
            const Lr = this.Ft(QK);
            return ys(tr = Lr) && Bs(tr.sessionId) && Zs(tr.size) && Lr.sessionId === rr ? Lr.size : 0;
            var tr
          }
        };

      function wb(rr, Lr) {
        return function(rr) {
          let Lr = 0;
          for (let tr = 0; rr.length > tr; tr++) Lr = (Lr << 5) - Lr + rr.charCodeAt(tr), Lr |= 0;
          return Math.abs(Lr)
        }(rr) % 100 < xs(100 * Lr, 0, 100, Ds)
      }
      const xb = (rr, Lr) => {
          if (!(rr => {
              try {
                new RegExp(rr)
              } catch (rr) {
                return !1
              }
              return !0
            })(Lr)) return !1;
          try {
            return new RegExp(Lr).test(rr)
          } catch (rr) {
            return !1
          }
        },
        jb = rr => rr.toLowerCase(),
        gb = {
          exact: (rr, Lr) => Lr.some((Lr => rr.some((rr => Lr === rr)))),
          is_not: (rr, Lr) => Lr.every((Lr => rr.every((rr => Lr !== rr)))),
          regex: (rr, Lr) => Lr.some((Lr => rr.some((rr => xb(Lr, rr))))),
          not_regex: (rr, Lr) => Lr.every((Lr => rr.every((rr => !xb(Lr, rr))))),
          icontains: (rr, Lr) => Lr.map(jb).some((Lr => rr.map(jb).some((rr => Lr.includes(rr))))),
          not_icontains: (rr, Lr) => Lr.map(jb).every((Lr => rr.map(jb).every((rr => !Lr.includes(rr))))),
          gt: (rr, Lr) => Lr.some((Lr => {
            const tr = parseFloat(Lr);
            return !isNaN(tr) && rr.some((rr => tr > parseFloat(rr)))
          })),
          lt: (rr, Lr) => Lr.some((Lr => {
            const tr = parseFloat(Lr);
            return !isNaN(tr) && rr.some((rr => tr < parseFloat(rr)))
          }))
        },
        cb = new Set(["is_not", "not_icontains", "not_regex"]);

      function lb(rr, Lr, tr) {
        return !rr || 0 === rr.length || rr.every((rr => {
          const pr = "person" === rr.type ? tr : Lr,
            sr = null == pr ? void 0 : pr[rr.key],
            Kr = rr.operator || "exact";
          if (qs(sr) || as(sr)) return cb.has(Kr);
          const Cr = gb[Kr];
          return !!Cr && !qs(rr.value) && !as(rr.value) && Cr(Rs(rr.value) ? rr.value.map(String) : [String(rr.value)], Rs(sr) ? sr.map(String) : [String(sr)])
        }))
      }
      const fb = Ts("[SessionRecording]");

      function ub(rr, Lr) {
        return Lr ? rr : "!" + rr
      }

      function Hb(rr, Lr) {
        return rr === Lr || rr !== "!" + Lr && null
      }
      var Eb = class {
          constructor(rr, Lr, tr, pr, sr, Kr, Cr) {
            this._instance = rr, this.Y = Lr, this.tt = tr, this.et = pr, this.qt = sr, this.jt = Kr, this.Bt = Cr, this.zt = null, this.Ht = YC
          }
          onRemoteConfig(rr) {
            this.zt = Zs(rr.sampleRate) ? rr.sampleRate : null, "any" === rr.triggerMatchType ? (this.Ut = new xC([this.tt, this.Y]), this.Ht = EC) : (this.Ut = new jC([this.tt, this.Y]), this.Ht = YC), this._instance.register_for_session({
              [LC]: rr.triggerMatchType
            }), this.Y.onConfig(rr), this.tt.onConfig(rr), this.et.onConfig(rr, ((rr, Lr) => {
              this.qt("linked_flag_matched", {
                flag: rr,
                variant: Lr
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
            const Lr = this._instance.get_property("$session_recording_remote_config"),
              tr = null == Lr ? void 0 : Lr.minimumDurationMilliseconds;
            return Zs(tr) ? tr : null
          }
          checkUrlTriggers(rr, Lr, tr, pr) {
            this.Y.checkUrlTriggerConditions(Lr, tr, pr, rr)
          }
          setupEventTriggerListeners(rr, Lr, tr) {
            if (0 !== this.tt.K.length && es(this.Wt)) return this.Wt = rr((rr => {
              try {
                this.tt.checkEventTriggerConditions(rr.event, tr, Lr)
              } catch (rr) {
                fb.error("Could not activate event trigger", rr)
              }
            })), this.Wt
          }
          makeSamplingDecisions(rr) {
            var Lr;
            const tr = this.zt;
            var pr, sr;
            if (!Zs(tr)) return null === (pr = this._instance.persistence) || void 0 === pr || pr.unregister("$session_is_sampled"), void(null === (sr = this._instance.persistence) || void 0 === sr || sr.unregister("$replay_sample_rate"));
            const Kr = this._instance.get_property(XK),
              Cr = this._instance.get_property("$replay_sample_rate"),
              br = Hb(Kr, rr),
              kr = Zs(Cr) && Cr !== tr,
              Sr = qs(Cr) && Kr === rr,
              Rr = kr || Sr || !vs(br),
              Nr = Rr ? wb(rr, tr) : br;
            Rr && (Nr ? this.qt("sampled") : fb.warn(`Sample rate (${tr}) has determined that this sessionId (${rr}) will not be sent to the server.`)), null === (Lr = this._instance.persistence) || void 0 === Lr || Lr.register({
              $session_is_sampled: ub(rr, Nr),
              $replay_sample_rate: as(Cr) && Kr === rr ? null : tr
            })
          }
          ensureSamplingDecision(rr) {
            if (!Zs(this.zt)) return;
            const Lr = this._instance.get_property(XK);
            vs(Hb(Lr, rr)) || this.makeSamplingDecisions(rr)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var rr, Lr, tr, pr, sr;
            null === (rr = this._instance.persistence) || void 0 === rr || rr.unregister("$session_recording_event_trigger_activated_session"), null === (Lr = this._instance.persistence) || void 0 === Lr || Lr.unregister("$session_recording_url_trigger_activated_session"), null === (tr = this._instance.persistence) || void 0 === tr || tr.unregister("$session_is_sampled"), null === (pr = this._instance.persistence) || void 0 === pr || pr.unregister("$replay_sample_rate"), null === (sr = this._instance.persistence) || void 0 === sr || sr.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(rr) {}
          hasPendingTriggers(rr) {
            var Lr;
            return (null === (Lr = this.Ut) || void 0 === Lr ? void 0 : Lr.triggerStatus(rr)) === BC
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
                status: Lr
              } = rr;
              return Lr === BC
            })).map((rr => {
              let {
                label: Lr
              } = rr;
              return Lr
            }))
          }
          stop() {
            var rr;
            null === (rr = this.Wt) || void 0 === rr || rr.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Yb = class {
          constructor(rr, Lr, tr, pr, sr) {
            this._instance = rr, this.Y = Lr, this.qt = tr, this.Vt = pr, this.Bt = sr, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(rr) {
            rr.triggerGroups && 0 !== rr.triggerGroups.length ? (this.Jt(rr.triggerGroups), this._instance.register_for_session({
              [LC]: "v2_trigger_groups",
              [tC]: rr.triggerGroups.length
            }), this.Y.onConfig(rr)) : fb.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(rr) {
            return function(rr) {
              if (rr.rrwebError) return yC;
              if (!rr.receivedFlags) return RC;
              if (!rr.isRecordingEnabled) return bC;
              if (rr.urlTriggerMatching.urlBlocked) return NC;
              const Lr = rr.triggerGroupMatchers,
                tr = rr.triggerGroupSamplingResults;
              if (0 === Lr.length) return bC;
              let pr = !1,
                sr = !1;
              for (const Kr of Lr) {
                const Lr = Kr.triggerStatus(rr.sessionId);
                if ("trigger_activated" === Lr) {
                  const rr = Kr.group.id,
                    Lr = tr.get(rr);
                  qs(Lr) ? Ds.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: rr
                  }) : !0 === Lr && (sr = !0)
                } else "trigger_pending" === Lr && (pr = !0)
              }
              return sr ? kC : pr ? RC : bC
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
            let Lr = null;
            for (const tr of this.Gt)
              if ("trigger_activated" === tr.triggerStatus(rr)) {
                const rr = tr.group.minDurationMs;
                Zs(rr) && (as(Lr) || Lr > rr) && (Lr = rr)
              } return Lr
          }
          checkUrlTriggers(rr, Lr, tr, pr) {
            this.Y.checkUrlBlocklist(Lr, tr);
            for (const sr of this.Gt) sr.checkUrlTriggerConditions(Lr, tr, (Lr => {
              this.Kt(sr, void 0) && (sr.activateTrigger(Lr, rr), this.updateActiveTriggers(rr), this.Bt(Lr))
            }), rr)
          }
          setupEventTriggerListeners(rr, Lr, tr) {
            return this.Wt = rr((rr => {
              var tr;
              if (this.Zt) return fb.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (tr = this.Wt) || void 0 === tr || tr.call(this), void(this.Wt = void 0);
              try {
                for (const tr of this.Gt) tr.checkEventTriggerConditions(rr.event, (pr => {
                  if (!this.Kt(tr, rr.properties)) return;
                  const sr = (tr.group.conditions.events || []).filter((Lr => Lr.name === rr.event)),
                    Kr = this._instance.get_property(hs);
                  sr.some((Lr => !Lr.properties || 0 === Lr.properties.length || lb(Lr.properties, rr.properties, Kr))) && (tr.activateTrigger(pr, Lr), this.updateActiveTriggers(Lr), this.Bt(pr))
                }), Lr)
              } catch (rr) {
                fb.error("Could not activate event trigger for trigger groups", rr)
              }
            })), this.Wt
          }
          makeSamplingDecisions(rr) {
            for (const tr of this.Gt) {
              var Lr;
              const pr = tr.group,
                sr = pr.id,
                Kr = pr.sampleRate,
                Cr = "$posthog_sr_group_sampling_" + sr,
                br = this._instance.get_property(Cr);
              let kr = null,
                Sr = !1,
                Rr = !1,
                Nr = !1;
              if (ys(br)) {
                const Lr = br.sessionId,
                  tr = br.sampleRate,
                  pr = br.sampled;
                Sr = "string" == typeof Lr && Lr !== rr, Rr = Zs(tr) && tr !== Kr, kr = Lr === rr && Zs(tr) && tr === Kr && vs(pr) ? pr : null
              } else kr = br === rr || null, Sr = "string" == typeof br && br !== rr, Nr = br === rr;
              const yr = Sr || Rr || Nr || !vs(kr),
                qr = yr ? wb(rr + sr, Kr) : kr;
              yr && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: sr,
                group_name: pr.name,
                sampleRate: Kr,
                isSampled: qr
              }), this.Qt.set(sr, qr), null === (Lr = this._instance.persistence) || void 0 === Lr || Lr.register({
                [Cr]: {
                  sessionId: rr,
                  sampleRate: Kr,
                  sampled: qr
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
            var rr, Lr, tr;
            null === (rr = this._instance.persistence) || void 0 === rr || rr.unregister("$session_is_sampled"), null === (Lr = this._instance.persistence) || void 0 === Lr || Lr.unregister("$replay_sample_rate"), null === (tr = this._instance.persistence) || void 0 === tr || tr.unregister("$session_past_minimum_duration");
            for (const Cr of this.Gt) {
              var pr, sr, Kr;
              const rr = Cr.group.id;
              null === (pr = this._instance.persistence) || void 0 === pr || pr.unregister("$posthog_sr_group_event_trigger_" + rr), null === (sr = this._instance.persistence) || void 0 === sr || sr.unregister("$posthog_sr_group_url_trigger_" + rr), null === (Kr = this._instance.persistence) || void 0 === Kr || Kr.unregister("$posthog_sr_group_sampling_" + rr)
            }
          }
          updateActiveTriggers(rr) {
            const Lr = [];
            for (const tr of this.Gt) {
              const pr = tr.group,
                sr = pr.id,
                Kr = "trigger_activated" === tr.triggerStatus(rr),
                Cr = !0 === this.Qt.get(sr);
              Kr && Lr.push({
                id: sr,
                name: pr.name,
                matched: !0,
                sampled: Cr
              })
            }
            this._instance.register_for_session({
              [UK]: Lr
            })
          }
          hasPendingTriggers(rr) {
            for (const Lr of this.Gt)
              if ("trigger_pending" === Lr.triggerStatus(rr)) return !0;
            return !1
          }
          getPendingTriggerConditions(rr) {
            return this.Gt.flatMap((Lr => "trigger_pending" !== Lr.triggerStatusNoSideEffects(rr) ? [] : Lr.getPendingTriggerConditions(rr).map((rr => `trigger group "${Lr.group.name}": ${rr}`))))
          }
          stop() {
            var rr;
            null === (rr = this.Wt) || void 0 === rr || rr.call(this), this.Wt = void 0, this.Gt.forEach((rr => rr.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(rr, Lr) {
            const tr = rr.group.conditions.properties;
            return !tr || 0 === tr.length || lb(tr, Lr, this._instance.get_property(hs))
          }
          Jt(rr) {
            this.Gt.forEach((rr => rr.stop())), this.Gt = [], this.Qt.clear();
            for (const Lr of rr) {
              const rr = new HC(this._instance, Lr, ((rr, tr) => {
                this.qt("linked_flag_matched", {
                  flag: rr,
                  variant: tr,
                  group_id: Lr.id,
                  group_name: Lr.name
                }), this.Bt()
              }));
              this.Gt.push(rr)
            }
          }
        };
      const Fb = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        ib = 1e5,
        nb = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Db = [],
        Tb = () => !1,
        Jb = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Wb = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Pb = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        ob = "Accommodation AdministrativeArea Country Place State".split(" "),
        Ob = {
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
            potentialAction: Wb,
            publisher: Pb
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
            item: Db
          },
          Offer: {
            seller: Pb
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
            manufacturer: Pb,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Pb,
            areaServed: ob,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Db
          }
        },
        Ab = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Ob.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Ob.Event],
          [Pb, Ob.Organization],
          [ob, Ob.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Ob.Product]
        ];

      function db(rr, Lr) {
        return ks.call(rr, Lr) ? rr[Lr] : void 0
      }

      function Ib(rr) {
        const Lr = typeof rr;
        return as(rr) || "string" === Lr || "number" === Lr || "boolean" === Lr
      }

      function Xb(rr, Lr) {
        return Lr && function(rr) {
          return Bs(rr) && /^(https?:\/\/|\/|\.\.?\/)/i.test(rr.trim())
        }(rr) ? Lr(rr.trim()) || void 0 : rr
      }

      function Mb(rr, Lr) {
        return Rs(rr) && rr.every(Ib) ? rr.map((rr => Xb(rr, Lr))).filter((rr => !qs(rr))) : Ib(rr) ? Xb(rr, Lr) : void 0
      }

      function hb(rr, Lr) {
        if ("string" != typeof rr) return;
        const tr = rr.trim(),
          pr = tr.indexOf("#"),
          sr = 0 > pr ? tr : tr.slice(pr + 1);
        if (sr && !(0 > pr && (/^[a-z][a-z\d+.-]*:/i.test(tr) || tr.includes("/") || tr.includes("?")))) try {
          return Lr(sr) ? sr : void 0
        } catch (rr) {
          return
        }
      }

      function mb(rr) {
        if (ks.call(Ob, rr)) return Ob[rr];
        for (const [Lr, tr] of Ab)
          if (Lr.includes(rr)) return tr
      }

      function Gb(rr, Lr, tr) {
        Object.defineProperty(rr, Lr, {
          configurable: !0,
          enumerable: !0,
          value: tr,
          writable: !0
        })
      }

      function Qb(rr, Lr, tr, pr) {
        if (Rs(rr)) {
          const sr = rr.map((rr => Qb(rr, Lr, tr, pr))).filter((rr => !qs(rr)));
          return sr.length ? sr : void 0
        }
        return Vb(rr, Lr, tr, pr) || void 0
      }

      function Vb(rr, Lr, tr, pr) {
        if (!ys(rr) || ! function(rr) {
            return rr.remainingNodes ? (rr.remainingNodes--, !0) : (rr.exceeded = !0, !1)
          }(tr)) return null;
        const sr = db(rr, "@type"),
          Kr = function(rr) {
            const Lr = new Set,
              tr = "string" == typeof rr ? [rr] : Rs(rr) ? rr : [],
              pr = [];
            for (const sr of tr) {
              if ("string" != typeof sr) continue;
              const rr = sr.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= rr.length && nb.test(rr) && !Lr.has(rr) && (Lr.add(rr), pr.push(rr), 20 === pr.length)) break
            }
            return pr
          }(sr),
          Cr = Kr.filter((rr => !!mb(rr) && (!pr || !pr.length || pr.includes(rr)))),
          br = {};
        for (const Sr of Jb) {
          const pr = "@type" === Sr ? Kr.length ? "string" == typeof sr ? Kr[0] : Kr : void 0 : "@id" === Sr ? hb(db(rr, Sr), Lr) : Mb(db(rr, Sr), tr.maskUrl);
          qs(pr) || Gb(br, Sr, pr)
        }
        for (const Sr of Cr) {
          const pr = mb(Sr);
          for (const sr of Object.keys(pr)) {
            const Kr = db(rr, sr),
              Cr = pr[sr];
            if (!0 === Cr) {
              const rr = Mb(Kr, tr.maskUrl);
              qs(rr) || Gb(br, sr, rr)
            } else {
              const rr = Qb(Kr, Lr, tr, Cr);
              qs(rr) || Gb(br, sr, rr)
            }
          }
        }
        const kr = Qb(db(rr, "@graph"), Lr, tr);
        return qs(kr) || Gb(br, "@graph", kr), Object.keys(br).length ? br : null
      }

      function zb(rr, Lr, tr) {
        if (!ys(rr)) return null;
        const sr = db(rr, "@context");
        if ("string" != typeof sr || !/^https?:\/\/schema\.org\/?$/.test(sr)) return null;
        const Kr = Vb(rr, Lr, tr);
        return Kr ? pr({
          "@context": "https://schema.org"
        }, Kr) : null
      }

      function Ub(rr) {
        var Lr;
        return "SCRIPT" === rr.nodeName && "application/ld+json" === (null === (Lr = rr.getAttribute("type")) || void 0 === Lr ? void 0 : Lr.trim().toLowerCase())
      }

      function rk(rr, Lr, tr) {
        if ("string" == typeof Lr ? rr.classList.contains(Lr) : Lr && Array.from(rr.classList).some((rr => (Lr.lastIndex = 0, Lr.test(rr))))) return !0;
        try {
          return !!tr && rr.matches(tr)
        } catch (rr) {
          return !1
        }
      }

      function Lk(rr, Lr, tr) {
        for (let pr = rr; pr;) {
          if (rk(pr, Lr, tr)) return !0;
          const rr = pr.parentNode;
          pr = pr.parentElement || (rr && rr.nodeType === rr.DOCUMENT_FRAGMENT_NODE ? rr.host : null)
        }
        return !1
      }

      function tk(rr) {
        return Ub(rr) ? [rr] : rr.nodeType !== rr.ELEMENT_NODE ? [] : Array.from(rr.querySelectorAll("script")).filter(Ub)
      }

      function pk(rr) {
        return ys(rr) ? rr.network_timing : rr
      }
      const sk = Ts("[SessionRecording]"),
        Kk = [1, 2, 3, 4, 5, 6, 7, 12],
        Ck = rr => ({
          rrwebMethod: rr,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function bk() {
        var rr;
        return null == Cs || null === (rr = Cs.__PosthogExtensions__) || void 0 === rr ? void 0 : rr.rrweb
      }

      function kk() {
        var rr;
        return null === (rr = bk()) || void 0 === rr ? void 0 : rr.record
      }

      function Sk(rr) {
        try {
          return JSON.stringify(rr)
        } catch (Lr) {
          if (Lr instanceof RangeError) throw Lr;
          return JSON.stringify(rr, FC())
        }
      }

      function Rk(rr) {
        return qb(function(rr, Lr) {
          void 0 === Lr && (Lr = {});
          var tr = function() {
              var rr = 4294967295;
              return {
                p(Lr) {
                  for (var tr = rr, pr = 0; Lr.length > pr; ++pr) tr = Nb[255 & tr ^ Lr[pr]] ^ tr >>> 8;
                  rr = tr
                },
                d: () => 4294967295 ^ rr
              }
            }(),
            pr = rr.length;
          tr.p(rr);
          var sr, Kr, Cr, br, kr = (br = 10 + ((sr = Lr).filename && sr.filename.length + 1 || 0), function(rr, Lr, tr, pr, sr, Kr) {
              var Cr = rr.length,
                br = new TC(pr + Cr + 5 * (1 + Math.floor(Cr / 7e3)) + 8),
                kr = br.subarray(pr, br.length - 8),
                Sr = 0;
              if (!Lr || 8 > Cr)
                for (var Rr = 0; Cr >= Rr; Rr += 65535) {
                  var Nr = Rr + 65535;
                  Cr > Nr ? Sr = kb(kr, Sr, rr.subarray(Rr, Nr)) : (kr[Rr] = Kr, Sr = kb(kr, Sr, rr.subarray(Rr, Cr)))
                } else {
                  for (var yr = Rb[Lr - 1], qr = yr >>> 13, Br = 8191 & yr, ar = (1 << tr) - 1, er = new JC(32768), Zr = new JC(ar + 1), vr = Math.ceil(tr / 3), wr = 2 * vr, xr = function(Lr) {
                      return (rr[Lr] ^ rr[Lr + 1] << vr ^ rr[Lr + 2] << wr) & ar
                    }, jr = new WC(25e3), gr = new JC(288), cr = new JC(32), lr = 0, fr = 0, ur = (Rr = 0, 0), Hr = 0, Er = 0; Cr > Rr; ++Rr) {
                    var Yr = xr(Rr),
                      Fr = 32767 & Rr,
                      ir = Zr[Yr];
                    if (er[Fr] = ir, Zr[Yr] = Fr, Rr >= Hr) {
                      var nr = Cr - Rr;
                      if ((lr > 7e3 || ur > 24576) && nr > 423) {
                        Sr = Sb(rr, kr, 0, jr, gr, cr, fr, ur, Er, Rr - Er, Sr), ur = lr = fr = 0, Er = Rr;
                        for (var Dr = 0; 286 > Dr; ++Dr) gr[Dr] = 0;
                        for (Dr = 0; 30 > Dr; ++Dr) cr[Dr] = 0
                      }
                      var Tr = 2,
                        Jr = 0,
                        Wr = Br,
                        Pr = Fr - ir & 32767;
                      if (nr > 2 && Yr == xr(Rr - Pr))
                        for (var or = Math.min(qr, nr) - 1, Or = Math.min(32767, Rr), Ar = Math.min(258, nr); Or >= Pr && --Wr && Fr != ir;) {
                          if (rr[Rr + Tr] == rr[Rr + Tr - Pr]) {
                            for (var dr = 0; Ar > dr && rr[Rr + dr] == rr[Rr + dr - Pr]; ++dr);
                            if (dr > Tr) {
                              if (Tr = dr, Jr = Pr, dr > or) break;
                              var Ir = Math.min(Pr, dr - 2),
                                Xr = 0;
                              for (Dr = 0; Ir > Dr; ++Dr) {
                                var Mr = Rr - Pr + Dr + 32768 & 32767,
                                  hr = Mr - er[Mr] + 32768 & 32767;
                                hr > Xr && (Xr = hr, ir = Mr)
                              }
                            }
                          }
                          Pr += (Fr = ir) - (ir = er[Fr]) + 32768 & 32767
                        }
                      if (Jr) {
                        jr[ur++] = 268435456 | IC[Tr] << 18 | XC[Jr];
                        var mr = 31 & IC[Tr],
                          Gr = 31 & XC[Jr];
                        fr += PC[mr] + oC[Gr], ++gr[257 + mr], ++cr[Gr], Hr = Rr + Tr, ++lr
                      } else jr[ur++] = rr[Rr], ++gr[rr[Rr]]
                    }
                  }
                  Sr = Sb(rr, kr, Kr, jr, gr, cr, fr, ur, Er, Rr - Er, Sr)
                }
              return Lb(br, 0, pr + rb(Sr) + 8)
            }(Kr = rr, null == (Cr = Lr).level ? 6 : Cr.level, null == Cr.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Kr.length)))) : 12 + Cr.mem, br, 0, !0)),
            Sr = kr.length;
          return function(rr, Lr) {
            var tr = Lr.filename;
            if (rr[0] = 31, rr[1] = 139, rr[2] = 8, rr[8] = 2 > Lr.level ? 4 : 9 == Lr.level ? 2 : 0, rr[9] = 3, 0 != Lr.mtime && yb(rr, 4, Math.floor(new Date(Lr.mtime || Date.now()) / 1e3)), tr) {
              rr[3] = 8;
              for (var pr = 0; tr.length >= pr; ++pr) rr[pr + 10] = tr.charCodeAt(pr)
            }
          }(kr, Lr), yb(kr, Sr - 8, tr.d()), yb(kr, Sr - 4, pr), kr
        }(function(rr) {
          var Lr = rr.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(rr);
          for (var tr = new TC(rr.length + (rr.length >>> 1)), pr = 0, sr = function(rr) {
              tr[pr++] = rr
            }, Kr = 0; Lr > Kr; ++Kr) {
            if (pr + 5 > tr.length) {
              var Cr = new TC(pr + 8 + (Lr - Kr << 1));
              Cr.set(tr), tr = Cr
            }
            var br = rr.charCodeAt(Kr);
            128 > br ? sr(br) : 2048 > br ? (sr(192 | br >>> 6), sr(128 | 63 & br)) : br > 55295 && 57344 > br ? (sr(240 | (br = 65536 + (1047552 & br) | 1023 & rr.charCodeAt(++Kr)) >>> 18), sr(128 | br >>> 12 & 63), sr(128 | br >>> 6 & 63), sr(128 | 63 & br)) : (sr(224 | br >>> 12), sr(128 | br >>> 6 & 63), sr(128 | 63 & br))
          }
          return Lb(tr, 0, pr)
        }(Sk(rr))), !0)
      }

      function Nk(rr) {
        return yk.apply(this, arguments)
      }

      function yk() {
        return yk = Kr((function*(rr) {
          const Lr = yield function(rr) {
            return Ys.apply(this, arguments)
          }(Sk(rr), Zb.DEBUG, {
            rethrow: !0
          });
          return qb(new Uint8Array(yield Lr.arrayBuffer()), !0)
        })), yk.apply(this, arguments)
      }
      let qk, Bk;
      const ak = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let ek = !1;

      function Zk(rr) {
        var Lr;
        return Rs(rr) && 0 === rr.length ? (qk = null !== (Lr = qk) && void 0 !== Lr ? Lr : Rk([]), qk) : Rk(rr)
      }

      function vk(rr) {
        return wk.apply(this, arguments)
      }

      function wk() {
        return (wk = Kr((function*(rr) {
          var Lr;
          return Rs(rr) && 0 === rr.length ? qk || (Bk = null !== (Lr = Bk) && void 0 !== Lr ? Lr : Nk([]).then((rr => (qk = rr, rr))).catch((rr => {
            throw qk = void 0, Bk = void 0, rr
          })), Bk) : Nk(rr)
        }))).apply(this, arguments)
      }

      function xk(rr) {
        return ak && !ek && function(rr) {
          return 2 === rr.type || 3 === rr.type && (0 === rr.data.source || 8 === rr.data.source)
        }(rr)
      }

      function jk(rr) {
        return {
          event: rr,
          size: nC(rr)
        }
      }

      function gk(rr, Lr) {
        return pr(pr({}, rr), {}, {
          data: Lr,
          cv: "2024-10"
        })
      }

      function ck(rr, Lr) {
        return pr(pr({}, rr), {}, {
          cv: "2024-10",
          data: pr(pr({}, rr.data), Lr)
        })
      }

      function lk(rr) {
        try {
          if (2 === rr.type) return jk(gk(rr, Rk(rr.data)));
          if (3 === rr.type && 0 === rr.data.source) return jk(ck(rr, {
            texts: Zk(rr.data.texts),
            attributes: Zk(rr.data.attributes),
            removes: Zk(rr.data.removes),
            adds: Zk(rr.data.adds)
          }));
          if (3 === rr.type && 8 === rr.data.source) return jk(ck(rr, {
            adds: rr.data.adds ? Rk(rr.data.adds) : void 0,
            removes: rr.data.removes ? Rk(rr.data.removes) : void 0
          }))
        } catch (rr) {
          sk.warn("could not compress event - will use uncompressed event", rr)
        }
        return {
          event: rr,
          size: iC(rr)
        }
      }

      function fk() {
        return (fk = Kr((function*(rr) {
          try {
            if (2 === rr.type) return jk(gk(rr, yield Nk(rr.data)));
            if (3 === rr.type && 0 === rr.data.source) {
              const [Lr, tr, pr, sr] = yield Promise.all([vk(rr.data.texts), vk(rr.data.attributes), vk(rr.data.removes), vk(rr.data.adds)]);
              return jk(ck(rr, {
                texts: Lr,
                attributes: tr,
                removes: pr,
                adds: sr
              }))
            }
            if (3 === rr.type && 8 === rr.data.source) {
              const [Lr, tr] = yield Promise.all([rr.data.adds ? Nk(rr.data.adds) : void 0, rr.data.removes ? Nk(rr.data.removes) : void 0]);
              return jk(ck(rr, {
                adds: Lr,
                removes: tr
              }))
            }
          } catch (Lr) {
            return (rr => {
              if (!rr || "object" != typeof rr) return !1;
              const Lr = "name" in rr ? String(rr.name) : "";
              return (rr => !(!rr || "object" != typeof rr) && "NotReadableError" === ("name" in rr ? String(rr.name) : ""))(rr) || Lr === ls
            })(Lr) && (ek = !0), sk.warn("could not compress event asynchronously - trying synchronous compression", Lr), lk(rr)
          }
          return {
            event: rr,
            size: iC(rr)
          }
        }))).apply(this, arguments)
      }

      function uk(rr, Lr) {
        return 5 === rr.type && rr.data.tag === Lr
      }

      function Hk(rr) {
        return uk(rr, "sessionIdle")
      }

      function Ek(rr) {
        return uk(rr, "$session_ending")
      }

      function Yk(rr) {
        return uk(rr, "$session_starting")
      }
      var Fk = class {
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
          return Hb(this._instance.get_property(XK), this.sessionId)
        }
        get zt() {
          var rr;
          const Lr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.sampleRate;
          return Zs(Lr) ? Lr : null
        }
        get ie() {
          var rr, Lr;
          return null !== (rr = null === (Lr = this.re) || void 0 === Lr ? void 0 : Lr.getMinimumDuration(this.sessionId)) && void 0 !== rr ? rr : null
        }
        constructor(rr, Lr) {
          this._instance = rr, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (rr, Lr, tr) => {
            var pr, sr, Kr, Cr;
            if (!tr) return;
            if (rr === this.Xt && Lr === this.je) return;
            const br = !tr.noSessionId && (tr.activityTimeout || tr.sessionPastMaximumLength),
              kr = this.Xt,
              Sr = this.je;
            var Rr;
            if (br && this.Vt("$session_ending", {
                currentSessionId: kr,
                currentWindowId: Sr,
                nextSessionId: rr,
                nextWindowId: Lr,
                changeReason: tr,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Rr = this.Be) || void 0 === Rr ? void 0 : Rr.currentTrackedSize(kr)
              }), null === (pr = this._instance.persistence) || void 0 === pr || pr.unregister("$debug_first_full_snapshot_timestamp"), null === (sr = bk()) || void 0 === sr || null === (Kr = sr.resetMaxDepthState) || void 0 === Kr || Kr.call(sr), this.Vt("$session_id_change", {
                sessionId: rr,
                windowId: Lr,
                changeReason: tr
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === rr && this.je === Lr)) {
              const Lr = this.Xt !== rr && !1 !== this.de;
              this.de = "unknown", this.He(Lr)
            }
            br && this.Vt("$session_starting", {
              previousSessionId: kr,
              previousWindowId: Sr,
              nextSessionId: rr,
              nextWindowId: Lr,
              changeReason: tr,
              lastActivityTimestamp: this.le
            }), null === (Cr = this.re) || void 0 === Cr || Cr.makeSamplingDecisions(rr)
          }, this.Ue = !1, this.We = () => {
            var rr;
            return (null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var rr, Lr;
            if (0 === this.Rt.data.length) return null;
            const tr = null === (rr = this.Rt.data[0]) || void 0 === rr ? void 0 : rr.timestamp,
              pr = null === (Lr = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Lr ? void 0 : Lr.timestamp;
            return Zs(tr) && Zs(pr) ? pr - tr : null
          }, this.Ge = () => {
            var rr, Lr;
            const tr = this.ie;
            if (!Zs(tr)) return !1;
            if (null === (rr = null === (Lr = this._instance.config.session_recording) || void 0 === Lr ? void 0 : Lr.strictMinimumDuration) || void 0 === rr || !rr) {
              const rr = this.Qe;
              return Zs(rr) && rr >= 0 && tr > rr
            }
            if (this.We()) return !1;
            const pr = this.Ve();
            return !!as(pr) || tr > pr || (null === (sr = this._instance.persistence) || void 0 === sr || sr.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var sr
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == ps ? void 0 : ps.visibilityState) && ("visible" === ps.visibilityState && (this.Je = !0), this.Vt("window " + ps.visibilityState, {}))
          }, this.Je = null == Lr || Lr;
          const {
            sessionId: tr,
            windowId: pr,
            sessionStartTimestamp: sr
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = tr, this.je = pr, this._sessionStartTimestamp = sr, this.et = new fC(this._instance), this.Y = new lC(this._instance), this.tt = new uC(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || sk.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new vb(this._instance)
        }
        setDocumentWasEverVisible(rr) {
          rr && (this.Je = !0)
        }
        get ln() {
          var rr, Lr, tr, pr, sr, Kr, Cr, br, kr;
          const Sr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.masking,
            Rr = {
              maskAllInputs: null === (Lr = this._instance.config.session_recording) || void 0 === Lr ? void 0 : Lr.maskAllInputs,
              maskTextSelector: null === (tr = this._instance.config.session_recording) || void 0 === tr ? void 0 : tr.maskTextSelector,
              blockSelector: null === (pr = this._instance.config.session_recording) || void 0 === pr ? void 0 : pr.blockSelector,
              maskAllElementAttributes: null === (sr = this._instance.config.session_recording) || void 0 === sr ? void 0 : sr.maskAllElementAttributes
            },
            Nr = null !== (Kr = null == Rr ? void 0 : Rr.maskAllInputs) && void 0 !== Kr ? Kr : null == Sr ? void 0 : Sr.maskAllInputs,
            yr = null !== (Cr = null == Rr ? void 0 : Rr.maskTextSelector) && void 0 !== Cr ? Cr : null == Sr ? void 0 : Sr.maskTextSelector,
            qr = null !== (br = null == Rr ? void 0 : Rr.blockSelector) && void 0 !== br ? br : null == Sr ? void 0 : Sr.blockSelector,
            Br = null !== (kr = null == Rr ? void 0 : Rr.maskAllElementAttributes) && void 0 !== kr ? kr : null == Sr ? void 0 : Sr.maskAllElementAttributes;
          return qs(Nr) && qs(yr) && qs(qr) && qs(Br) ? void 0 : {
            maskAllInputs: null == Nr || Nr,
            maskTextSelector: yr,
            blockSelector: qr,
            maskAllElementAttributes: Br
          }
        }
        un() {
          var rr;
          if (this.xe) return;
          const Lr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.masking;
          if (es(Lr)) return;
          const tr = this._instance.config.session_recording,
            pr = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((rr => {
              const pr = null == tr ? void 0 : tr[rr],
                sr = Lr[rr];
              return !qs(pr) && pr !== sr
            }));
          0 !== pr.length && (this.xe = !0, sk.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + pr.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == tr ? void 0 : tr.maskAllInputs,
              maskTextSelector: null == tr ? void 0 : tr.maskTextSelector,
              blockSelector: null == tr ? void 0 : tr.blockSelector,
              maskAllElementAttributes: null == tr ? void 0 : tr.maskAllElementAttributes
            },
            project: Lr
          }))
        }
        get cn() {
          var rr;
          return xs(null === (rr = this._instance.config.session_recording.canvasCapture) || void 0 === rr ? void 0 : rr.resolutionScale, .1, 1, Ts("canvas recording resolution scale"), 1)
        }
        get dn() {
          var rr, Lr, tr, pr, sr, Kr, Cr;
          const br = this._instance.config.session_recording.captureCanvas,
            kr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.canvasRecording,
            Sr = null !== (Lr = null !== (tr = null == br ? void 0 : br.recordCanvas) && void 0 !== tr ? tr : null == kr ? void 0 : kr.enabled) && void 0 !== Lr && Lr,
            Rr = null !== (pr = null !== (sr = null == br ? void 0 : br.canvasFps) && void 0 !== sr ? sr : null == kr ? void 0 : kr.fps) && void 0 !== pr ? pr : 4;
          let Nr = null !== (Kr = null !== (Cr = null == br ? void 0 : br.canvasQuality) && void 0 !== Cr ? Cr : null == kr ? void 0 : kr.quality) && void 0 !== Kr ? Kr : .4;
          if ("string" == typeof Nr) {
            const rr = parseFloat(Nr);
            Nr = isNaN(rr) ? .4 : rr
          }
          return {
            enabled: Sr,
            fps: xs(Rr, 0, 12, Ts("canvas recording fps"), 4),
            quality: xs(Nr, 0, 1, Ts("canvas recording quality"), .4)
          }
        }
        get hn() {
          var rr;
          const Lr = !!(null === (rr = this.ne) || void 0 === rr ? void 0 : rr.consoleLogRecordingEnabled),
            tr = this._instance.config.enable_recording_console_log;
          return null != tr ? tr : Lr
        }
        get xN() {
          var rr, Lr, tr;
          const pr = null === (rr = this.ne) || void 0 === rr ? void 0 : rr.networkPayloadCapture,
            sr = {
              recordHeaders: null === (Lr = this._instance.config.session_recording) || void 0 === Lr ? void 0 : Lr.recordHeaders,
              recordBody: null === (tr = this._instance.config.session_recording) || void 0 === tr ? void 0 : tr.recordBody
            },
            Kr = (null == sr ? void 0 : sr.recordHeaders) || (null == pr ? void 0 : pr.recordHeaders),
            Cr = (null == sr ? void 0 : sr.recordBody) || (null == pr ? void 0 : pr.recordBody),
            br = pk(this._instance.config.capture_performance),
            kr = pk(null == pr ? void 0 : pr.capturePerformance),
            Sr = !!(vs(br) ? br : kr);
          return Kr || Cr || Sr ? {
            recordHeaders: Kr,
            recordBody: Cr,
            recordPerformance: Sr
          } : void 0
        }
        vn() {
          var rr, Lr;
          const tr = [],
            sr = null === (rr = Cs.__PosthogExtensions__) || void 0 === rr || null === (rr = rr.rrwebPlugins) || void 0 === rr ? void 0 : rr.getRecordConsolePlugin;
          sr && this.hn && tr.push(sr());
          const Kr = null === (Lr = Cs.__PosthogExtensions__) || void 0 === Lr || null === (Lr = Lr.rrwebPlugins) || void 0 === Lr ? void 0 : Lr.getRecordNetworkPlugin;
          if (this.xN && Ns(Kr))
            if (!os.includes(ss.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const rr = Ns(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              tr.push(Kr(pr(pr({}, ((rr, Lr, tr) => {
                const sr = {
                    payloadSizeLimitBytes: pK.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...pK.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Lr.payloadHostDenyList || [], ...pK.payloadHostDenyList]
                  },
                  Kr = !1 !== rr.session_recording.recordHeaders && Lr.recordHeaders,
                  Cr = !1 !== rr.session_recording.recordBody && Lr.recordBody,
                  br = !1 !== rr.capture_performance && Lr.recordPerformance,
                  kr = (rr => {
                    const Lr = tK(rr);
                    return rr => ((null == rr ? void 0 : rr.requestBody) && (rr.requestBody = SK(rr.requestBody, rr.requestHeaders, Lr, "Request")), (null == rr ? void 0 : rr.responseBody) && (rr.responseBody = SK(rr.responseBody, rr.responseHeaders, Lr, "Response")), rr)
                  })(sr),
                  Sr = Lr => {
                    return kr(((rr, Lr, tr) => {
                      var pr;
                      if (null == tr ? void 0 : tr(rr.name)) return;
                      const sr = Os(rr.name);
                      let Kr = 0 === Lr.indexOf("http") ? null === (pr = Os(Lr)) || void 0 === pr ? void 0 : pr.pathname : Lr;
                      "/" === Kr && (Kr = "");
                      const Cr = null == sr ? void 0 : sr.pathname.replace(Kr || "", "");
                      return sr && Cr && kK.some((rr => 0 === Cr.indexOf(rr))) ? void 0 : rr
                    })((bK((pr = Lr).requestHeaders), bK(pr.responseHeaders), pr), rr.api_host, tr));
                    var pr
                  },
                  Rr = Ns(rr.session_recording.maskNetworkRequestFn);
                return Rr && Ns(rr.session_recording.maskCapturedNetworkRequestFn) ? Ds.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Rr && (rr.session_recording.maskCapturedNetworkRequestFn = Lr => {
                  const tr = rr.session_recording.maskNetworkRequestFn({
                    url: Lr.name
                  });
                  return !tr && Lr.isInitial ? tr : pr(pr({}, Lr), {}, {
                    name: null == tr ? void 0 : tr.url
                  })
                }), sr.maskRequestFn = Ns(rr.session_recording.maskCapturedNetworkRequestFn) ? Lr => {
                  var tr, pr;
                  const sr = Sr(Lr);
                  if (!sr) return;
                  const Kr = sr.isInitial ? {
                      name: "",
                      entryType: sr.entryType,
                      startTime: sr.startTime,
                      duration: sr.duration,
                      endTime: sr.endTime,
                      timeOrigin: sr.timeOrigin,
                      timestamp: sr.timestamp,
                      isInitial: !0
                    } : void 0,
                    Cr = null === (tr = (pr = rr.session_recording).maskCapturedNetworkRequestFn) || void 0 === tr ? void 0 : tr.call(pr, sr);
                  return es(Cr) && Kr ? (NK.add(Kr), Kr) : null != Cr ? Cr : void 0
                } : rr => function(rr) {
                  if (!qs(rr)) return rr.requestBody = RK(rr.requestBody, "Request"), rr.responseBody = RK(rr.responseBody, "Response"), rr
                }(Sr(rr)), pr(pr(pr({}, pK), sr), {}, {
                  recordHeaders: Kr,
                  recordBody: Cr,
                  recordPerformance: br,
                  recordInitialRequests: br,
                  streamNetworkBody: !0 === rr.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.xN, rr)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else sk.info("NetworkCapture not started because we are on localhost.");
          return tr
        }
        pn(rr) {
          return this._instance.config.disable_capture_url_hashes ? cs(rr) : rr
        }
        mn(rr) {
          const Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? cs(rr) : this.pn(rr),
            tr = this._instance.config.mask_personal_data_properties ? [...Fb, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(rr, Lr) {
            if (!rr || !Lr || !Lr.length) return rr;
            const tr = rr.split("#"),
              pr = tr[1],
              sr = (tr[0] || "").split("?"),
              Kr = sr[1],
              Cr = sr[0],
              br = (Kr || "").split("&"),
              kr = [];
            for (let Rr = 0; br.length > Rr; Rr++) {
              const rr = br[Rr].split("=");
              Rs(rr) && (Lr.includes(rr[0]) ? kr.push(rr[0] + "=<masked>") : kr.push(br[Rr]))
            }
            let Sr = Cr;
            return null != Kr && (Sr += "?" + kr.join("&")), null != pr && (Sr += "#" + pr), Sr
          }(Lr, tr))
        }
        gn(rr) {
          const Lr = this._instance.config.session_recording;
          if (Lr.maskCapturedNetworkRequestFn) {
            var tr;
            const pr = Lr.maskCapturedNetworkRequestFn({
              name: rr
            });
            return null !== (tr = null == pr ? void 0 : pr.name) && void 0 !== tr ? tr : null == pr ? void 0 : pr.url
          }
          if (Lr.maskNetworkRequestFn) {
            const tr = Lr.maskNetworkRequestFn({
              url: rr
            });
            return null == tr ? void 0 : tr.url
          }
          return rr
        }
        yn(rr) {
          try {
            return rr.rrwebMethod(), !0
          } catch (Lr) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: rr.enqueuedAt || Date.now(),
              attempt: rr.attempt + 1,
              rrwebMethod: rr.rrwebMethod
            }) : sk.warn("could not emit queued rrweb event.", Lr, rr), !1
          }
        }
        Vt(rr, Lr) {
          return this.yn(Ck((() => kk().addCustomEvent(rr, Lr))))
        }
        bn() {
          var rr;
          return this.ae && !0 === (null === (rr = this._instance.config.session_recording) || void 0 === rr ? void 0 : rr.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(rr) {
          if (!this.bn()) return !1;
          try {
            const Lr = kk();
            return !!Lr && (Lr.addCustomEvent("$json_ld", rr), this.bn())
          } catch (rr) {
            return !1
          }
        }
        kn() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Lr;
            return null === (Lr = this._n) || void 0 === Lr ? void 0 : Lr.scan(rr)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Ls) return;
            const rr = new URL(Ls.location.href),
              Lr = this.mn(rr.origin + rr.pathname + rr.search);
            this.xn !== Lr && (this.xn = Lr, this.Vt("$url_changed", {
              href: Lr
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
          return this.yn(Ck((() => kk().takeFullSnapshot())))
        }
        get In() {
          var rr, Lr, tr;
          if ((null === (rr = this.re) || void 0 === rr ? void 0 : rr.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var pr;
            const rr = null === (pr = this._instance.config.session_recording) || void 0 === pr ? void 0 : pr.trigger_pending_buffer_interval_millis;
            return Zs(rr) && Number.isFinite(rr) && rr >= 1e3 && 36e5 >= rr ? rr : 6e4
          }
          return null !== (Lr = null === (tr = this._instance.config.session_recording) || void 0 === tr ? void 0 : tr.full_snapshot_interval_millis) && void 0 !== Lr ? Lr : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (rr = this._n) || void 0 === rr || rr.scan(), clearInterval(this.Tn), sk.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var rr;
          this.Y.urlBlocked && (null === (rr = this._n) || void 0 === rr || rr.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), sk.info("recording resumed"))
        }
        $n(rr, Lr) {
          var tr;
          if ("event" === rr && this.Rn(), !this.ue && (null === (tr = this.re) || void 0 === tr ? void 0 : tr.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var pr, sr;
              const tr = "url" === rr ? MK : hK;
              null === (pr = this._instance.persistence) || void 0 === pr || pr.register({
                [tr]: this.sessionId
              }), null === (sr = this.re) || void 0 === sr || sr.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(rr + "_trigger_matched", {
                ["url" === rr ? "matchedUrl" : "matchedEvent"]: Lr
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
          let Lr;
          try {
            Lr = ys(rr) ? rr : JSON.parse(rr)
          } catch (rr) {
            return void sk.warn("persisted remote config for session recording is invalid and will be ignored", rr)
          }
          if (!this.isStarted && !this.Ue) {
            var tr;
            const pr = null !== (tr = Lr.cache_timestamp) && void 0 !== tr ? tr : Date.now();
            if (Date.now() - pr > 36e5) return void sk.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: pr,
              persistedConfig: rr
            })
          }
          return Lr
        }
        On(rr, Lr, tr) {
          this._instance.get_property(rr) && (Lr(), tr())
        }
        start(rr) {
          var Lr, tr;
          const pr = this.ne;
          if (!pr) return void sk.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const rr = !1 !== this.de && !this.we;
            this.Ke(rr ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = rr, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: sr,
            windowId: Kr,
            sessionStartTimestamp: Cr
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = sr, this.je = Kr, this._sessionStartTimestamp = Cr, this.Ln(), null === (Lr = this._instance.persistence) || void 0 === Lr || Lr.unregister("$debug_first_full_snapshot_timestamp"), (null == pr ? void 0 : pr.endpoint) && (this.oe = null == pr ? void 0 : pr.endpoint), this.re = 2 === (null == pr ? void 0 : pr.version) && (null == pr ? void 0 : pr.triggerGroups) && pr.triggerGroups.length > 0 ? new Yb(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Eb(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(pr), null === (tr = this.Wt) || void 0 === tr || tr.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((rr, Lr) => this.$n(rr, Lr))), this.On(OK, (() => {
            this.overrideSampling()
          }), (() => {
            var rr;
            return null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.unregister(OK)
          })), this.On(AK, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var rr;
            return null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.unregister(AK)
          })), this.On(IK, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var rr;
            return null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.unregister(IK)
          })), this.On(dK, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var rr;
            return null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.unregister(dK)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Ps(Ls, "beforeunload", this.Ze), Ps(Ls, "pagehide", this.en), Ps(Ls, "offline", this.nn), Ps(Ls, "online", this.rn), Ps(ps, "visibilitychange", this.sn), !this.De && Ns(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Ns(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((rr, Lr, tr) => {
              var pr;
              null === (pr = this.Ne) || void 0 === pr || pr.call(this), this.Ne = void 0, this.qe(rr, Lr, tr)
            }))
          })) : Ns(this.Yt.on) || sk.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), es(this.Le) && (this.Le = this._instance.on("eventCaptured", (rr => {
            try {
              if ("$pageview" === rr.event) {
                const Lr = (null == rr ? void 0 : rr.properties.$current_url) ? this.mn(rr.properties.$current_url) : "";
                if (!Lr) return;
                this.Vt("$pageview", {
                  href: Lr
                })
              }
            } catch (rr) {
              sk.error("Could not add $pageview to rrweb session", rr)
            }
          }))), "active" === this.status && this.qt(rr || "recording_initialized"))
        }
        Fn() {
          var rr, Lr, tr, pr, sr, Kr;
          null == Ls || Ls.removeEventListener("beforeunload", this.Ze), null == Ls || Ls.removeEventListener("pagehide", this.en), null == Ls || Ls.removeEventListener("offline", this.nn), null == Ls || Ls.removeEventListener("online", this.rn), null == ps || ps.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (rr = this.Le) || void 0 === rr || rr.call(this), this.Le = void 0, null === (Lr = this.Wt) || void 0 === Lr || Lr.call(this), this.Wt = void 0, null === (tr = this.De) || void 0 === tr || tr.call(this), this.De = void 0, null === (pr = this.Fe) || void 0 === pr || pr.call(this), this.Fe = void 0, null === (sr = this.Ne) || void 0 === sr || sr.call(this), this.Ne = void 0, null === (Kr = this.re) || void 0 === Kr || Kr.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var rr, Lr;
          null === (rr = this.Bn) || void 0 === rr || rr.stop(), this.ce = [], null === (Lr = this._n) || void 0 === Lr || Lr.stop(), this._n = void 0, this.ae = !1;
          try {
            var tr;
            null === (tr = this.se) || void 0 === tr || tr.call(this)
          } catch (rr) {
            sk.warn("could not stop rrweb", rr)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const rr = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            rr === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), sk.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), sk.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), sk.info("stopped")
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
            var Lr, tr;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Lr = bk()) || void 0 === Lr || null === (tr = Lr.resetSnapshotCostState) || void 0 === tr || tr.call(Lr), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(rr ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(rr) {
          let {
            preserveLogDedup: Lr = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !qs(rr), this.Hn = rr, qs(rr)) return void(Lr || (this.Vn = void 0));
          if (this.Ue) return;
          const tr = `${this.sessionId}:${rr}`;
          tr !== this.Vn && (this.Vn = tr, sk.info(`holding buffer: ${rr}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: rr = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, rr && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), sk.info("discarded")
        }
        Qn(rr, Lr, tr, pr, sr) {
          if (-1 === tr) return this.me += 1, void sk.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Kr = {
            $snapshot_bytes: tr,
            $snapshot_data: Lr,
            $session_id: pr,
            $window_id: sr
          };
          "disabled" !== this.status ? (this.Zn(rr, pr), this.Jn(Kr)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (rr) {
            this.Se || (this.Se = !0, sk.error("could not track full snapshot cost", rr))
          }
        }
        Xn() {
          var rr, Lr;
          const tr = null === (rr = bk()) || void 0 === rr || null === (Lr = rr.getLastSnapshotCost) || void 0 === Lr ? void 0 : Lr.call(rr);
          tr && tr !== this.Wn && (this.Wn = tr, 500 > tr.durationMs || sk.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(tr.durationMs),
            stylesheetMs: Math.round(tr.stylesheetMs),
            nodeCount: tr.nodeCount,
            cssRuleCount: tr.cssRuleCount,
            nonDeferrableCssRuleCount: tr.nonDeferrableCssRuleCount,
            deferredStylesheetCount: tr.deferredStylesheetCount
          }))
        }
        Zn(rr, Lr) {
          2 !== rr.type ? 3 === rr.type && (qs(this.Te) || this.Te === Lr || this.Re === Lr || (this.Re = Lr, sk.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Lr
          }), this.jt())) : this.Te = Lr
        }
        Yn(rr) {
          rr.counted && rr.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), rr.counted = !1, this.Ae = this.Ae.filter((Lr => Lr !== rr))
        }
        ti(rr, Lr, tr) {
          rr.processed || rr.generation !== this.Oe || (rr.processed = !0, this.Qn(rr.event, Lr, tr, rr.targetSessionId, rr.targetWindowId))
        }
        ei(rr) {
          try {
            let Lr, tr = rr.event;
            if (rr.compressionEnabled) try {
              ({
                event: tr,
                size: Lr
              } = lk(rr.event))
            } catch (rr) {
              sk.warn("could not process queued compression event - will use uncompressed event", rr)
            }
            qs(Lr) && (Lr = iC(rr.event));
            try {
              this.ti(rr, tr, Lr)
            } catch (rr) {
              sk.warn("could not capture queued compression event", rr)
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
              sk.warn("could not drain queued compression event", rr)
            }
          }))
        }
        ni(rr, Lr, tr, pr) {
          var sr = this;
          const Cr = {
            event: rr,
            compressionEnabled: Lr,
            targetSessionId: tr,
            targetWindowId: pr,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Cr), this.$e += 1;
          const br = (kr = Kr((function*() {
            try {
              if (Cr.processed) return;
              let tr, pr;
              try {
                const sr = Lr ? xk(rr) ? yield function(rr) {
                  return fk.apply(this, arguments)
                }(rr): lk(rr): {
                  event: rr,
                  size: iC(rr)
                };
                tr = sr.event, pr = sr.size
              } catch (Lr) {
                sk.warn("could not process queued compression event - will use uncompressed event", Lr), tr = rr, pr = iC(rr)
              }
              sr.ti(Cr, tr, pr)
            } finally {
              sr.Yn(Cr)
            }
          })), function() {
            return kr.apply(this, arguments)
          });
          var kr;
          this.jn = this.jn ? this.jn.catch((() => {})).then(br) : br()
        }
        onRRwebEmit(rr) {
          var Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !rr || !ys(rr)) return;
          if (4 === rr.type) {
            const Lr = this.mn(rr.data.href);
            if (this.xn = Lr, !Lr) return;
            rr.data.href = Lr
          } else this.Sn();
          if (null === (Lr = this.re) || void 0 === Lr || Lr.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((rr, Lr) => this.$n(rr, Lr))), this.Y.urlBlocked && (5 !== (Rr = rr).type || "recording paused" !== Rr.data.tag)) return;
          2 === rr.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Nr = this.Bn) || void 0 === Nr || Nr.reset(), null === (yr = this._instance.persistence) || void 0 === yr || yr.register_once({
            $debug_first_full_snapshot_timestamp: rr.timestamp
          }, void 0));
          const qr = 2 === rr.type && (null === (tr = this.re) || void 0 === tr ? void 0 : tr.hasPendingTriggers(this.sessionId));
          qr && this.ii();
          const Br = this.Bn ? this.Bn.throttleMutations(rr) : rr;
          if (!Br) return void(!0 === this.de && this.he++);
          const ar = function(rr) {
              const Lr = rr;
              if (Lr && ys(Lr) && 6 === Lr.type && ys(Lr.data) && "rrweb/console@1" === Lr.data.plugin) {
                Lr.data.payload.payload.length > 10 && (Lr.data.payload.payload = Lr.data.payload.payload.slice(0, 10), Lr.data.payload.payload.push("...[truncated]"));
                const tr = [];
                for (let rr = 0; Lr.data.payload.payload.length > rr; rr++) tr.push(Lr.data.payload.payload[rr] && Lr.data.payload.payload[rr].length > 2e3 ? Lr.data.payload.payload[rr].slice(0, 2e3) + "...[truncated]" : Lr.data.payload.payload[rr]);
                return Lr.data.payload.payload = tr, rr
              }
              return rr
            }(Br),
            er = function(rr) {
              return Ek(rr) ? rr.data.payload : null
            }(ar),
            Zr = function(rr) {
              return Yk(rr) ? rr.data.payload : null
            }(ar),
            vr = function(rr) {
              return Hk(rr) ? rr.data.payload : null
            }(ar);
          er || Zr ? (null == er ? void 0 : er.lastActivityTimestamp) && (ar.timestamp = er.lastActivityTimestamp) : (null == vr ? void 0 : vr.sessionId) || this.ri(ar);
          const wr = null !== (pr = null !== (sr = null !== (Kr = null == er ? void 0 : er.currentSessionId) && void 0 !== Kr ? Kr : null == Zr ? void 0 : Zr.nextSessionId) && void 0 !== sr ? sr : null == vr ? void 0 : vr.sessionId) && void 0 !== pr ? pr : this.Xt,
            xr = null !== (Cr = null !== (br = null !== (kr = null == er ? void 0 : er.currentWindowId) && void 0 !== kr ? kr : null == Zr ? void 0 : Zr.nextWindowId) && void 0 !== br ? br : null == vr ? void 0 : vr.windowId) && void 0 !== Cr ? Cr : this.je;
          if (!0 === this.de && ! function(rr) {
              return Hk(rr) || Ek(rr) || Yk(rr)
            }(ar)) return void(function(rr) {
            return 2 === rr.type || 4 === rr.type || 3 === rr.type && 9 !== rr.data.source
          }(ar) && this.he++);
          2 === ar.type && (this.he = 0), vr && (ar.timestamp = vr.lastActivityTimestamp + vr.threshold);
          const jr = this.ae;
          this.ae = !0, qr ? this.kn(!0) : jr || this.kn();
          const gr = null === (Sr = this._instance.config.session_recording.compress_events) || void 0 === Sr || Sr;
          if (5 === ar.type && "$json_ld" === ar.data.tag) {
            let Lr;
            try {
              Lr = Ls ? this.mn(Ls.location.href) : void 0
            } catch (rr) {}
            ar.data.href = Lr
          }
          if (this.$e > 0 || gr && xk(ar)) return void this.ni(ar, gr, wr, xr);
          const {
            event: cr,
            size: lr
          } = gr ? lk(ar) : {
            event: ar,
            size: iC(ar)
          };
          this.Qn(ar, cr, lr, wr, xr)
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
          }) : bC
        }
        log(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var tr;
          null === (tr = this._instance.sessionRecording) || void 0 === tr || tr.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Lr,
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
            const Lr = null == Ls || null === (rr = Ls.location) || void 0 === rr ? void 0 : rr.href;
            if (!Lr) return;
            const tr = this.mn(Lr);
            if (!tr) return;
            return new URL(tr).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((rr => 5 === (null == rr ? void 0 : rr.type) && !Ek(rr) && !Yk(rr)))
        }
        li() {
          var rr, Lr;
          return null !== (rr = null === (Lr = this.re) || void 0 === Lr ? void 0 : Lr.getPendingTriggerConditions(this.sessionId)) && void 0 !== rr ? rr : []
        }
        ui(rr) {
          if ("buffering" !== rr) return qs(this.ci) || this._instance.register_for_session({
            [rC]: []
          }), void(this.ci = void 0);
          const Lr = this.li();
          if (0 === Lr.length) return qs(this.ci) || this._instance.register_for_session({
            [rC]: []
          }), void(this.ci = void 0);
          const tr = Lr.join(", "),
            pr = `${this.sessionId}:${tr}`;
          pr !== this.ci && (this.ci = pr, this._instance.register_for_session({
            [rC]: Lr
          }), sk.info(`buffering: ${tr}`))
        }
        di() {
          var rr;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (rr = this._instance.persistence) || void 0 === rr ? void 0 : rr.hi) && eb.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, eb.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const rr = eb.Dt(this.an);
          eb.Pt(this.an), ys(rr) && Rs(rr.data) && 0 !== rr.data.length && Rs(rr.sizes) && rr.sizes.length === rr.data.length && Zs(rr.size) && rr.sessionId === this.Xt && rr.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = rr))
        }
        Ye() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Lr;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (rr && this.fi(), this.Rt);
          const tr = this.Rt;
          null === (Lr = this.re) || void 0 === Lr || Lr.ensureSamplingDecision(this.sessionId);
          const sr = this.Ge(),
            Kr = this.status;
          if (this.ui(Kr), "buffering" === Kr || "paused" === Kr || "disabled" === Kr || sr) return !rr || "active" !== Kr && "sampled" !== Kr || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== tr) return this.Rt;
          if (tr.data.length > 0) {
            var Cr;
            const rr = this.oi();
            DC(tr).forEach((Lr => {
              try {
                var tr;
                null === (tr = this.Be) || void 0 === tr || tr.trackSize(Lr.sessionId, Lr.size), this.mi(pr(pr(pr(pr({
                  $snapshot_bytes: Lr.size,
                  $snapshot_data: Lr.data,
                  $session_id: Lr.sessionId,
                  $window_id: Lr.windowId,
                  $lib: Zb.LIB_NAME,
                  $lib_version: Zb.LIB_VERSION,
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
                sk.warn("could not capture snapshot chunk - skipping it", rr)
              }
            })), qs(this.pi) || (eb.Pt(this.an), this.pi = void 0), null === (Cr = this.re) || void 0 === Cr || Cr.onFlushComplete()
          }
          return this.tn()
        }
        Jn(rr) {
          var Lr;
          const tr = 2 + ((null === (Lr = this.Rt) || void 0 === Lr ? void 0 : Lr.data.length) || 0),
            pr = rr.$session_id,
            sr = this.Rt.sessionId !== pr;
          if (sr || !0 !== this.de && !this.ge && this.Rt.size + rr.$snapshot_bytes + tr > 943718.4) {
            const Lr = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Lr) return;
            sr && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = pr, this.Rt.windowId = rr.$window_id
          }
          this.ge && (this.be || this.Rt.size + rr.$snapshot_bytes + tr > 943718.4) ? this.be = !0 : (this.Rt.size += rr.$snapshot_bytes, this.Rt.data.push(rr.$snapshot_data), this.Rt.sizes.push(rr.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var rr, Lr;
          const tr = null === (rr = this.Rt) || void 0 === rr ? void 0 : rr.data[(null === (Lr = this.Rt) || void 0 === Lr ? void 0 : Lr.data.length) - 1];
          return tr ? tr.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let rr = -1;
          for (let Lr = this.Rt.data.length - 1; Lr >= 0; Lr--)
            if (4 === this.Rt.data[Lr].type) {
              rr = Lr;
              break
            } return 0 > rr ? this.tn() : (this.Rt.data = this.Rt.data.slice(rr), this.Rt.sizes = this.Rt.sizes.slice(rr), this.Rt.size = this.Rt.sizes.reduce(((rr, Lr) => rr + Lr), 0), this.Rt)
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
        qt(rr, Lr) {
          this._instance.register_for_session({
            [CC]: rr
          }), sk.info(rr.replace("_", " "), Lr), "session_id_changed" !== rr && this.Vt("$recording_started", pr({
            reason: rr
          }, Lr))
        }
        gi(rr) {
          var Lr;
          return 3 === rr.type && -1 !== Kk.indexOf(null === (Lr = rr.data) || void 0 === Lr ? void 0 : Lr.source)
        }
        ri(rr) {
          const Lr = this.gi(rr);
          Lr || !0 === this.de || rr.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: rr.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: tr,
            sessionId: pr
          } = this.Yt.checkAndGetSessionAndWindowId(!Lr, rr.timestamp);
          let sr = !1;
          if (Lr && (this.le = rr.timestamp, this.de)) {
            const Lr = "unknown" === this.de;
            this.de = !1, Lr || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: rr.type
            }), sr = !0)
          }
          const Kr = this.Xt !== pr,
            Cr = this.je !== tr;
          if (this.je = tr, this.Xt = pr, Kr || Cr) {
            const rr = Kr && !1 !== this.de;
            rr && (this.de = "unknown"), this.He(rr)
          } else if (Lr && this.Rn(), sr) {
            var br;
            const rr = ["sampled", "active"].includes(this.status) || (null === (br = this.re) || void 0 === br ? void 0 : br.hasPendingTriggers(this.sessionId));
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
            [sC]: this.yi,
            [KC]: this._e
          }
        }
        get yi() {
          var rr, Lr, tr;
          return !!this.se && (null === (rr = null === (Lr = kk()) || void 0 === Lr || null === (tr = Lr.isRecording) || void 0 === tr ? void 0 : tr.call(Lr)) || void 0 === rr || rr)
        }
        Dn() {
          var rr;
          if (this.se) return;
          this._e = !0;
          const Lr = {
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
            tr = this._instance.config.session_recording;
          for (const [Rr, Nr] of Object.entries(tr || {}))
            if (Rr in Lr)
              if ("maskInputOptions" === Rr) Lr.maskInputOptions = pr({
                password: !0
              }, Nr);
              else if ("sampling" === Rr) {
            const rr = null != Nr ? Nr : {},
              tr = {};
            qs(rr.mousemove) || (tr.mousemove = rr.mousemove), qs(rr.mouseInteraction) || (tr.mouseInteraction = rr.mouseInteraction), Lr.sampling = tr
          } else Lr[Rr] = Nr;
          var sr, Kr, Cr, br;
          !0 === (null == tr ? void 0 : tr.captureJsonLd) && !0 !== Lr.slimDOMOptions && "all" !== Lr.slimDOMOptions && (Lr.slimDOMOptions = pr(pr({}, Lr.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Lr.recordCanvas = !0, Lr.sampling = pr(pr({}, Lr.sampling), {}, {
            canvas: this.dn.fps
          }), Lr.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Lr.canvasResolutionScale = this.cn, Lr.canvasMasking = {
            configured: () => {
              var rr;
              return Ns(null === (rr = this._instance.config.session_recording) || void 0 === rr || null === (rr = rr.canvasCapture) || void 0 === rr ? void 0 : rr.maskRegionsFn)
            },
            regionsFn: rr => {
              var Lr;
              const tr = null === (Lr = this._instance.config.session_recording) || void 0 === Lr || null === (Lr = Lr.canvasCapture) || void 0 === Lr ? void 0 : Lr.maskRegionsFn;
              if (Ns(tr)) try {
                var pr;
                return null !== (pr = tr(rr)) && void 0 !== pr ? pr : null
              } catch (rr) {
                return this.Ie || (this.Ie = !0, sk.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", rr)), null
              }
            }
          }), this.ln && (Lr.maskAllInputs = null === (sr = this.ln.maskAllInputs) || void 0 === sr || sr, Lr.maskTextSelector = null !== (Kr = this.ln.maskTextSelector) && void 0 !== Kr ? Kr : void 0, Lr.blockSelector = null !== (Cr = this.ln.blockSelector) && void 0 !== Cr ? Cr : void 0, Lr.maskAllElementAttributes = null !== (br = this.ln.maskAllElementAttributes) && void 0 !== br && br), Lr.maskAllElementAttributes && Lr.maskAttributeFn && (Lr.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, sk.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const kr = kk();
          if (!kr) return void sk.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (rr = this.Bn) && void 0 !== rr ? rr : new Bb(kr, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (rr, Lr) => {
              const tr = `Too many mutations on node '${rr}'. Rate limiting. This could be due to SVG animations or something similar`;
              sk.info(tr, {
                node: Lr
              }), this.log("[SessionRecording] " + tr, "warn")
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
          const Sr = this.vn();
          if (this.se = kr(pr(pr({
              emit: rr => {
                this.onRRwebEmit(rr)
              },
              plugins: Sr,
              errorHandler: (rr, Lr) => "rrweb" === Lr && (this.Me || (this.Me = !0, sk.error("rrweb internal error - recording will continue but may be incomplete", rr)), !0)
            }, Lr), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void sk.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == tr ? void 0 : tr.captureJsonLd) && ps && (null == Ls ? void 0 : Ls.MutationObserver) && !this._n && (this._n = function(rr, Lr, tr) {
            const pr = new WeakMap,
              sr = tr.getCaptureState || (() => !0);
            let Kr = ib;
            const Cr = function(rr, Lr) {
                const tr = Lr.attributeFilter;
                return Lr.maskAllElementAttributes || Lr.maskAttributeFn || (null == tr ? void 0 : tr.length) && !tr.includes("id") ? Tb : tr => {
                  const pr = rr.getElementById(tr);
                  return !!pr && "SCRIPT" !== pr.nodeName && (!Lr.isRecordedElement || Lr.isRecordedElement(pr)) && !Lk(pr, Lr.blockClass, Lr.blockSelector)
                }
              }(rr, tr),
              br = Lr => {
                try {
                  const br = sr();
                  if (!Kr || !1 === br || !Lr.isConnected || Lr.ownerDocument !== rr || function(rr, Lr) {
                      return Lk(rr, Lr.blockClass, Lr.blockSelector) || Lk(rr, Lr.maskTextClass, Lr.maskTextSelector)
                    }(Lr, tr)) return;
                  const kr = function(rr) {
                    let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tb,
                      tr = arguments.length > 2 ? arguments[2] : void 0;
                    if (!rr || rr.length > ib) return null;
                    try {
                      const pr = JSON.parse(rr),
                        sr = {
                          maskUrl: tr,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Kr = Rs(pr) ? pr.map((rr => zb(rr, Lr, sr))) : zb(pr, Lr, sr);
                      if (sr.exceeded || as(Kr) || Rs(Kr) && (!Kr.length || Kr.some(as))) return null;
                      const Cr = JSON.stringify(Kr);
                      return Cr.length > 2e4 ? null : [Kr, Cr]
                    } catch (rr) {
                      return null
                    }
                  }(Lr.text, Cr, tr.maskUrl);
                  if (!kr) return void pr.delete(Lr);
                  const [Sr, Rr] = kr;
                  if (as(br)) return void pr.set(Lr, Rr);
                  if (pr.get(Lr) !== Rr) {
                    if (Rr.length > Kr) return void(Kr = 0);
                    tr.emit(Sr) && (pr.set(Lr, Rr), Kr -= Rr.length)
                  }
                } catch (rr) {
                  return
                }
              };
            try {
              const tr = new Lr((rr => {
                try {
                  if (!Kr || !1 === sr()) return;
                  const Lr = rr => {
                    for (const Lr of tk(rr)) br(Lr)
                  };
                  for (const tr of rr)
                    if ("childList" === tr.type) Ub(tr.target) && br(tr.target), tr.addedNodes.forEach(Lr);
                    else if ("characterData" === tr.type) {
                    const rr = tr.target.parentNode;
                    rr && Ub(rr) && br(rr)
                  } else "attributes" === tr.type && Ub(tr.target) && br(tr.target)
                } catch (rr) {
                  return
                }
              }));
              return tr.observe(rr, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Kr && !1 !== sr() && tk(rr.documentElement).forEach((rr => {
                    Lr && pr.delete(rr), br(rr)
                  }))
                },
                stop: () => tr.disconnect()
              }
            } catch (rr) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(ps, Ls.MutationObserver, {
            maskUrl: rr => this.mn(rr),
            attributeFilter: Lr.attributeFilter,
            blockClass: Lr.blockClass,
            blockSelector: Lr.blockSelector,
            isRecordedElement: rr => kr.mirror.getId(rr) > 0,
            maskAllElementAttributes: Lr.maskAllElementAttributes,
            maskAttributeFn: Lr.maskAttributeFn,
            maskTextClass: Lr.maskTextClass,
            maskTextSelector: Lr.maskTextSelector,
            getCaptureState: () => {
              var rr;
              return !0 !== (null === (rr = this._instance.config.session_recording) || void 0 === rr ? void 0 : rr.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: rr => this.wn(rr)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = vs(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Lr,
            activePlugins: Sr.map((rr => null == rr ? void 0 : rr.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(rr, Lr) {
          return this.Vt(rr, Lr)
        }
      };
      Cs.__PosthogExtensions__ = Cs.__PosthogExtensions__ || {}, Cs.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: rr => ({
          name: "rrweb/console@1",
          observer: rs,
          options: rr
        }),
        getRecordNetworkPlugin: rr => ({
          name: "rrweb/network@1",
          observer: oK,
          options: rr
        })
      }, Cs.__PosthogExtensions__.rrweb = {
        record: Wp,
        version: "v2",
        wasMaxDepthReached: () => Lt,
        resetMaxDepthState() {
          Lt = !1, rt = !1
        },
        getLastSnapshotCost: () => or,
        getMutationCost: () => pr({}, Xr),
        getDeferredStylesheetStats: () => pr({}, Mr),
        getDiscardedDurationSamples: () => Fr,
        getObserverInitFailures: () => Qt.size ? Array.from(Qt) : void 0,
        resetSnapshotCostState() {
          Tr = 0, Jr = 0, Wr = 0, Yr = 0, Fr = 0, Pr = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, or = null, Or = null, Ar = [], dr = 0, Ir = 0, Xr = {
            slowestBatchMs: 0
          }, Mr = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Cs.__PosthogExtensions__.initSessionRecording = (rr, Lr) => new Fk(rr, Lr)
    }()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);