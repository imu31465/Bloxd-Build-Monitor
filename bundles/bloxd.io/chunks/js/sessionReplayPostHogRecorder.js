export const id = 69;
export const ids = [69];
export const modules = {
  43989: () => {
    ! function() {
      function ee(Qe) {
        return (ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        })(Qe)
      }

      function Qe(Qe, je, le) {
        return (je = function(Qe) {
          var je = function(Qe) {
            if ("object" != ee(Qe) || !Qe) return Qe;
            var je = Qe[Symbol.toPrimitive];
            if (void 0 !== je) {
              var le = je.call(Qe, "string");
              if ("object" != ee(le)) return le;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Qe)
          }(Qe);
          return "symbol" == ee(je) ? je : je + ""
        }(je)) in Qe ? Object.defineProperty(Qe, je, {
          value: le,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Qe[je] = le, Qe
      }

      function je(ee, Qe) {
        var je = Object.keys(ee);
        if (Object.getOwnPropertySymbols) {
          var le = Object.getOwnPropertySymbols(ee);
          Qe && (le = le.filter((function(Qe) {
            return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
          }))), je.push.apply(je, le)
        }
        return je
      }

      function le(ee) {
        for (var le = 1; arguments.length > le; le++) {
          var Me = null != arguments[le] ? arguments[le] : {};
          le % 2 ? je(Object(Me), !0).forEach((function(je) {
            Qe(ee, je, Me[je])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Me)) : je(Object(Me)).forEach((function(Qe) {
            Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(Me, Qe))
          }))
        }
        return ee
      }

      function Me(ee, Qe, je, le, Me, ae, Re) {
        try {
          var ne = ee[ae](Re),
            Ye = ne.value
        } catch (ee) {
          return void je(ee)
        }
        ne.done ? Qe(Ye) : Promise.resolve(Ye).then(le, Me)
      }

      function ae(ee) {
        return function() {
          var Qe = this,
            je = arguments;
          return new Promise((function(le, ae) {
            var Re = ee.apply(Qe, je);

            function ne(ee) {
              Me(Re, le, ae, ne, Ye, "next", ee)
            }

            function Ye(ee) {
              Me(Re, le, ae, ne, Ye, "throw", ee)
            }
            ne(void 0)
          }))
        }
      }
      const Re = ["type"];
      var ne = function(ee) {
          return ee[ee.DomContentLoaded = 0] = "DomContentLoaded", ee[ee.Load = 1] = "Load", ee[ee.FullSnapshot = 2] = "FullSnapshot", ee[ee.IncrementalSnapshot = 3] = "IncrementalSnapshot", ee[ee.Meta = 4] = "Meta", ee[ee.Custom = 5] = "Custom", ee[ee.Plugin = 6] = "Plugin", ee
        }({}),
        Ye = function(ee) {
          return ee[ee.Mutation = 0] = "Mutation", ee[ee.MouseMove = 1] = "MouseMove", ee[ee.MouseInteraction = 2] = "MouseInteraction", ee[ee.Scroll = 3] = "Scroll", ee[ee.ViewportResize = 4] = "ViewportResize", ee[ee.Input = 5] = "Input", ee[ee.TouchMove = 6] = "TouchMove", ee[ee.MediaInteraction = 7] = "MediaInteraction", ee[ee.StyleSheetRule = 8] = "StyleSheetRule", ee[ee.CanvasMutation = 9] = "CanvasMutation", ee[ee.Font = 10] = "Font", ee[ee.Log = 11] = "Log", ee[ee.Drag = 12] = "Drag", ee[ee.StyleDeclaration = 13] = "StyleDeclaration", ee[ee.Selection = 14] = "Selection", ee[ee.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ee[ee.CustomElement = 16] = "CustomElement", ee
        }({}),
        re = function(ee) {
          return ee[ee.MouseUp = 0] = "MouseUp", ee[ee.MouseDown = 1] = "MouseDown", ee[ee.Click = 2] = "Click", ee[ee.ContextMenu = 3] = "ContextMenu", ee[ee.DblClick = 4] = "DblClick", ee[ee.Focus = 5] = "Focus", ee[ee.Blur = 6] = "Blur", ee[ee.TouchStart = 7] = "TouchStart", ee[ee.TouchMove_Departed = 8] = "TouchMove_Departed", ee[ee.TouchEnd = 9] = "TouchEnd", ee[ee.TouchCancel = 10] = "TouchCancel", ee
        }({}),
        oe = function(ee) {
          return ee[ee.Mouse = 0] = "Mouse", ee[ee.Pen = 1] = "Pen", ee[ee.Touch = 2] = "Touch", ee
        }({}),
        Ke = function(ee) {
          return ee[ee["2D"] = 0] = "2D", ee[ee.WebGL = 1] = "WebGL", ee[ee.WebGL2 = 2] = "WebGL2", ee
        }({}),
        ie = function(ee) {
          return ee[ee.Play = 0] = "Play", ee[ee.Pause = 1] = "Pause", ee[ee.Seeked = 2] = "Seeked", ee[ee.VolumeChange = 3] = "VolumeChange", ee[ee.RateChange = 4] = "RateChange", ee
        }({}),
        Ae = function(ee) {
          return ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee
        }({});

      function we(ee, Qe) {
        return -1 !== ee.indexOf(Qe)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var fe = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${fe.source}`, "i"), new RegExp(fe.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Ne = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Pe = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        me = {};

      function pe(ee) {
        if (me[ee]) return me[ee];
        const Qe = function(ee) {
            var Qe, je;
            const le = null === (Qe = globalThis) || void 0 === Qe || null === (Qe = Qe.Zone) || void 0 === Qe || null === (je = Qe.__symbol__) || void 0 === je ? void 0 : je.call(Qe, ee);
            return le && globalThis[le] ? globalThis[le] : void 0
          }(ee) || globalThis[ee],
          je = Qe.prototype,
          le = ee in Ne ? Ne[ee] : void 0,
          Me = Boolean(le && le.every((ee => {
            var Qe;
            return Boolean(null === (Qe = Object.getOwnPropertyDescriptor(je, ee)) || void 0 === Qe || null === (Qe = Qe.get) || void 0 === Qe ? void 0 : Qe.toString().includes("[native code]"))
          }))),
          ae = ee in Pe ? Pe[ee] : void 0,
          Re = Boolean(ae && ae.every((ee => {
            var Qe;
            return "function" == typeof je[ee] && (null === (Qe = je[ee]) || void 0 === Qe ? void 0 : Qe.toString().includes("[native code]"))
          })));
        if (Me && Re) return me[ee] = Qe.prototype, Qe.prototype;
        const ne = document.createElement("iframe");
        ne.style.display = "none";
        let Ye = !1;
        try {
          document.body.appendChild(ne);
          const le = ne.contentWindow;
          if (!le) return Qe.prototype;
          const Me = le[ee].prototype;
          return Me ? (we(re = navigator.userAgent, "AppleWebKit") && !we(re, "Chrome") && (ne.classList.add("rr-block", "ph-no-capture"), ne.setAttribute("__rrwebUntaintedPrototype", ee), Ye = !0), me[ee] = Me) : je
        } catch (ee) {
          return je
        } finally {
          !Ye && ne.parentNode && document.body.removeChild(ne)
        }
        var re
      }
      var ce = Object.create(null);

      function ve(ee, Qe, je) {
        var le;
        const Me = ce[ee],
          ae = Me[je];
        if (ae) return ae.call(Qe);
        const Re = pe(ee),
          ne = null === (le = Object.getOwnPropertyDescriptor(Re, je)) || void 0 === le ? void 0 : le.get;
        return ne ? (Me[je] = ne, ne.call(Qe)) : Qe[je]
      }
      ce.Node = Object.create(null), ce.ShadowRoot = Object.create(null), ce.MutationObserver = Object.create(null), ce.Element = Object.create(null);
      var Se, he = {};

      function Ge(ee, Qe, je) {
        const le = `${ee}.${String(je)}`;
        if (he[le]) return he[le].bind(Qe);
        const Me = pe(ee)[je];
        return "function" != typeof Me ? Qe[je] : (he[le] = Me, Me.bind(Qe))
      }

      function Fe() {
        return pe("MutationObserver").constructor
      }

      function ge(ee, Qe, je) {
        try {
          if (!(Qe in ee)) return () => {};
          const le = ee[Qe],
            Me = {
              next: le
            },
            ae = je((function() {
              for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
              return Me.next.apply(this, Qe)
            }));
          return "function" == typeof ae && (ae.prototype = ae.prototype || {}, Object.defineProperties(ae, {
            __rrweb_original__: {
              enumerable: !1,
              value: le
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Me
            }
          })), ee[Qe] = ae, () => {
            if (ee[Qe] === ae) return void(ee[Qe] = Me.next);
            const je = ee => {
              var Qe;
              return "function" == typeof ee ? null !== (Qe = ee.__rrweb_layer__) && void 0 !== Qe ? Qe : ee.__posthog_layer__ : void 0
            };
            let le = ee[Qe],
              Re = je(le);
            for (; Re;) {
              if (Re.next === ae) return void(Re.next = Me.next);
              le = Re.next, Re = je(le)
            }
          }
        } catch (ee) {
          return () => {}
        }
      }
      var te = {
        childNodes: ee => ve("Node", ee, "childNodes"),
        parentNode: ee => ve("Node", ee, "parentNode"),
        parentElement: ee => ve("Node", ee, "parentElement"),
        textContent: ee => ve("Node", ee, "textContent"),
        isConnected(ee) {
          if (void 0 === Se) {
            var Qe;
            const ee = null === (Qe = Object.getOwnPropertyDescriptor(pe("Node"), "isConnected")) || void 0 === Qe ? void 0 : Qe.get;
            Se = (null == ee ? void 0 : ee.toString().includes("[native code]")) ? ee : null
          }
          return null == Se ? void 0 : Se.call(ee)
        },
        contains: (ee, Qe) => Ge("Node", ee, "contains")(Qe),
        getRootNode: ee => Ge("Node", ee, "getRootNode")(),
        host: ee => ee && "host" in ee ? ve("ShadowRoot", ee, "host") : null,
        styleSheets: ee => ee.styleSheets,
        shadowRoot: ee => ee && "shadowRoot" in ee ? ve("Element", ee, "shadowRoot") : null,
        querySelector: (ee, Qe) => Ge("Element", ee, "querySelector")(Qe),
        querySelectorAll: (ee, Qe) => Ge("Element", ee, "querySelectorAll")(Qe),
        mutationObserver: Fe,
        patch: ge
      };

      function Be() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ee) {}
        return Date.now()
      }
      var ze = 0,
        Le = 0;

      function Te() {
        ze += 1
      }

      function Ue() {
        return ze
      }

      function qe(ee, Qe) {
        return (Qe !== ze || ee > 6e4) && (Le += 1, !0)
      }
      var Je = 0,
        We = 0,
        Ce = 0,
        ye = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Ie = null,
        He = null,
        se = [],
        be = 0,
        de = 0,
        ke = {
          slowestBatchMs: 0
        },
        Oe = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Xe(ee) {
        var Qe;
        (Je += 1) > 1 || (ye = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, se = [], be = 0, He = (Qe = ee) && Qe > 0 ? Qe : null, We = Be(), Ce = ze)
      }

      function xe() {
        return 0 === Je ? Ie || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Je -= 1) > 0 ? ye : (ye.durationMs = Be() - We, ye.deferredStylesheetCount = be, Oe.deferredCount += be, He = null, qe(ye.durationMs, Ce) ? ye : Ie = ye)
      }

      function Ee(ee, Qe, je) {
        let le = ee.length;
        if (je >= 32) return le;
        for (let Me = 0; ee.length > Me; Me++) {
          const ae = ee[Me];
          try {
            const ee = ae.cssRules;
            if (ee && ee.length) le += Ee(ee, Qe, je + 1);
            else if (Qe && ae.styleSheet) {
              const ee = ae.styleSheet;
              if (!Qe.has(ee)) {
                Qe.add(ee);
                const Me = ee.rules || ee.cssRules;
                Me && (le += Ee(Me, Qe, je + 1))
              }
            }
          } catch (ee) {}
        }
        return le
      }

      function Ve(ee) {
        if (0 === Je) return;
        const Qe = Ee(ee, null, 0);
        ye.cssRuleCount += Qe, de > 0 && (ye.nonDeferrableCssRuleCount += Qe)
      }

      function ue(ee) {
        de += 1;
        try {
          return ee()
        } finally {
          de -= 1
        }
      }

      function Ze(ee) {
        Je > 0 && (ye.stylesheetMs += ee)
      }

      function De(ee) {
        if (0 === Je || null === He) return !1;
        const Qe = ye.cssRuleCount - ye.nonDeferrableCssRuleCount;
        return Qe >= He || Qe + function(ee) {
          try {
            const Qe = ee && (ee.rules || ee.cssRules);
            if (!Qe) return 0;
            const je = new WeakSet;
            return je.add(ee), Ee(Qe, je, 0)
          } catch (ee) {
            return 0
          }
        }(ee) > He
      }

      function eQ() {
        const ee = se;
        return se = [], ee
      }

      function QQ() {
        Oe.failedCount += 1
      }

      function jQ(ee) {
        ee > 0 && (Oe.abandonedCount += ee)
      }

      function lQ(ee) {
        return lQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        }, lQ(ee)
      }

      function MQ(ee, Qe, je) {
        return (Qe = function(ee) {
          var Qe = function(ee) {
            if ("object" != lQ(ee) || !ee) return ee;
            var Qe = ee[Symbol.toPrimitive];
            if (void 0 !== Qe) {
              var je = Qe.call(ee, "string");
              if ("object" != lQ(je)) return je;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ee)
          }(ee);
          return "symbol" == lQ(Qe) ? Qe : Qe + ""
        }(Qe)) in ee ? Object.defineProperty(ee, Qe, {
          value: je,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ee[Qe] = je, ee
      }

      function aQ(ee) {
        return ee.nodeType === ee.ELEMENT_NODE
      }

      function RQ(ee) {
        const Qe = ee && "host" in ee && "mode" in ee && te.host(ee) || null;
        return Boolean(Qe && "shadowRoot" in Qe && te.shadowRoot(Qe) === ee)
      }

      function nQ(ee) {
        return "[object ShadowRoot]" === {}.toString.call(ee)
      }

      function YQ(ee) {
        return ee.includes(" background-clip: text;") && !ee.includes(" -webkit-background-clip: text;") && (ee = ee.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ee
      }

      function rQ(ee) {
        const {
          cssText: Qe
        } = ee;
        if (3 > Qe.split('"').length) return Qe;
        const je = ["@import", `url(${JSON.stringify(ee.href)})`];
        return "" === ee.layerName ? je.push("layer") : ee.layerName && je.push(`layer(${ee.layerName})`), ee.supportsText && je.push(`supports(${ee.supportsText})`), ee.media.length && je.push(ee.media.mediaText), je.join(" ") + ";"
      }
      var oQ = 0;

      function KQ(ee) {
        const Qe = 0 === oQ,
          je = Qe ? Be() : 0;
        oQ += 1;
        try {
          const Qe = ee.rules || ee.cssRules;
          if (!Qe) return null;
          Ve(Qe);
          let je = ee.href;
          return !je && ee.ownerNode && (je = ee.ownerNode.baseURI), YQ(Array.from(Qe, (ee => iQ(ee, je))).join(""))
        } catch (ee) {
          return null
        } finally {
          oQ -= 1, Qe && Ze(Be() - je)
        }
      }

      function iQ(ee, Qe) {
        if (wQ(ee)) {
          let Qe;
          try {
            Qe = KQ(ee.styleSheet) || rQ(ee)
          } catch (je) {
            Qe = ee.cssText
          }
          try {
            var je;
            if (Qe && (null === (je = ee.styleSheet) || void 0 === je ? void 0 : je.href)) return zQ(Qe, ee.styleSheet.href)
          } catch (ee) {}
          return Qe
        } {
          let je = ee.cssText;
          return fQ(ee) && ee.selectorText.includes(":") && (je = AQ(je)), Qe ? zQ(je, Qe) : je
        }
      }

      function AQ(ee) {
        return ee.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function wQ(ee) {
        return "styleSheet" in ee
      }

      function fQ(ee) {
        return "selectorText" in ee
      }
      var NQ = /^-?[A-Za-z_][\w-]*$/,
        PQ = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var mQ = class {
        constructor() {
          MQ(this, "idNodeMap", new Map), MQ(this, "nodeMetaMap", new WeakMap)
        }
        getId(ee) {
          var Qe, je;
          return ee && null !== (Qe = null === (je = this.getMeta(ee)) || void 0 === je ? void 0 : je.id) && void 0 !== Qe ? Qe : -1
        }
        wRe(ee) {
          return this.idNodeMap.get(ee) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ee) {
          return this.nodeMetaMap.get(ee) || null
        }
        removeNodeFromMap(ee) {
          const Qe = this.getId(ee);
          if (this.idNodeMap.delete(Qe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee))), aQ(ee)) {
            const Qe = te.shadowRoot(ee);
            Qe && this.removeNodeFromMap(Qe), "IFRAME" === ee.nodeName && ee.contentDocument && this.removeNodeFromMap(ee.contentDocument)
          }
        }
        has(ee) {
          return this.idNodeMap.has(ee)
        }
        hasNode(ee) {
          return this.nodeMetaMap.has(ee)
        }
        add(ee, Qe) {
          this.idNodeMap.set(Qe.id, ee), this.nodeMetaMap.set(ee, Qe)
        }
        replace(ee, Qe) {
          const je = this.wRe(ee);
          if (je) {
            const ee = this.nodeMetaMap.get(je);
            ee && this.nodeMetaMap.set(Qe, ee)
          }
          this.idNodeMap.set(ee, Qe)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function pQ(ee) {
        let {
          element: Qe,
          maskInputOptions: je,
          tagName: le,
          type: Me,
          value: ae,
          maskInputFn: Re
        } = ee, ne = ae || "";
        const Ye = Me && cQ(Me);
        return (je[le.toLowerCase()] || Ye && je[Ye]) && (ne = Re ? Re(ne, Qe) : "*".repeat(ne.length)), ne
      }

      function cQ(ee) {
        return ee.toLowerCase()
      }
      var vQ = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function SQ(ee) {
        let {
          element: Qe,
          name: je,
          value: le,
          maskAllElementAttributes: Me,
          maskAttributeFn: ae,
          isGenerated: Re = !1
        } = ee;
        return le ? Me ? Re && vQ.has(cQ(je)) ? le : "*".repeat(le.length) : ae ? ae(je, le, Qe) : le : le
      }
      var hQ = "__rrweb_original__";

      function GQ(ee) {
        try {
          const Qe = ee.type;
          return ee.hasAttribute("data-rr-is-password") ? "password" : Qe ? cQ(Qe) : null
        } catch (ee) {
          return null
        }
      }
      var FQ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        gQ = /^(?:[a-z+]+:)?\/\//i,
        tQ = /^www\..*/i,
        BQ = /^(data:)([^,]*),(.*)/i;

      function zQ(ee, Qe) {
        return (ee || "").replace(FQ, ((ee, je, le, Me, ae, Re) => {
          const ne = le || ae || Re,
            Ye = je || Me || "";
          if (!ne) return ee;
          if (gQ.test(ne) || tQ.test(ne)) return `url(${Ye}${ne}${Ye})`;
          if (BQ.test(ne)) return `url(${Ye}${ne}${Ye})`;
          if ("/" === ne[0]) return `url(${Ye}${function(ee){let Qe="";return Qe=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Qe=Qe.split("?")[0],Qe}(Qe)+ne}${Ye})`;
          const re = Qe.split("/"),
            oe = ne.split("/");
          re.pop();
          for (const Qe of oe) "." !== Qe && (".." === Qe ? re.pop() : re.push(Qe));
          return `url(${Ye}${re.join("/")}${Ye})`
        }))
      }
      var LQ, TQ, UQ = new Map,
        qQ = 1,
        JQ = new RegExp("[^a-z0-9-_:]");

      function WQ() {
        return qQ++
      }
      var CQ = !1,
        yQ = /^[^ \t\n\r\u000c]+/,
        IQ = /^[, \t\n\r\u000c]+/,
        HQ = new WeakMap;

      function sQ(ee, Qe) {
        return Qe && "" !== Qe.trim() ? bQ(ee, Qe) : Qe
      }

      function bQ(ee, Qe) {
        let je = HQ.get(ee);
        if (je || (je = ee.createElement("a"), HQ.set(ee, je)), Qe) {
          if (Qe.startsWith("blob:") || Qe.startsWith("data:")) return Qe
        } else Qe = "";
        return je.setAttribute("href", Qe), je.href
      }

      function dQ(ee, Qe) {
        return (null == Qe ? void 0 : Qe.maxBase64ImageLength) ? function(ee, Qe) {
          return Qe && ee.length > Qe ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ee
        }(ee, Qe.maxBase64ImageLength) : ee
      }

      function kQ(ee, Qe, je, le, Me, ae) {
        if (!le) return le;
        if ("src" === je || "href" === je && ("use" !== Qe || "#" !== le[0])) {
          if ("link" === Qe && Me) {
            var Re;
            const ee = null === (Re = Me.sheet) || void 0 === Re ? void 0 : Re.href;
            if (ee) return ee
          }
          const je = sQ(ee, le);
          if (je.startsWith("data:")) {
            if ("img" === Qe && Me) {
              let ee = je;
              return ((null == ae ? void 0 : ae.type) || void 0 !== (null == ae ? void 0 : ae.quality)) && (ee = function(ee, Qe, je, le) {
                if (1e5 > Qe.length) return Qe;
                if (!ee.complete || 0 === ee.naturalWidth) return Qe;
                if (ee.naturalWidth > 4096 || ee.naturalHeight > 4096) return Qe;
                const Me = UQ.get(Qe);
                if (Me && Me.type === je && Me.quality === le) return Me.result;
                try {
                  const Me = document.createElement("canvas");
                  Me.width = ee.naturalWidth, Me.height = ee.naturalHeight;
                  const ae = Me.getContext("2d");
                  if (!ae) return Qe;
                  ae.drawImage(ee, 0, 0);
                  const Re = Me.toDataURL(je || "image/webp", null != le ? le : .4),
                    ne = Qe.length > Re.length ? Re : Qe;
                  if (UQ.size >= 10) {
                    const ee = UQ.keys().next().value;
                    void 0 !== ee && UQ.delete(ee)
                  }
                  return UQ.set(Qe, {
                    type: je,
                    quality: le,
                    result: ne
                  }), ne
                } catch (ee) {
                  return Qe
                }
              }(Me, je, ae.type, ae.quality)), dQ(ee, ae)
            }
            if ("image" === Qe) return dQ(je, ae)
          }
          return je
        }
        if ("xlink:href" === je && "#" !== le[0]) {
          const je = sQ(ee, le);
          return "image" === Qe && je.startsWith("data:") ? dQ(je, ae) : je
        }
        return "background" !== je || "table" !== Qe && "td" !== Qe && "th" !== Qe ? "srcset" === je ? function(ee, Qe) {
          if ("" === Qe.trim()) return Qe;
          let je = 0;

          function le(ee) {
            let le;
            const Me = ee.exec(Qe.substring(je));
            return Me ? (le = Me[0], je += le.length, le) : ""
          }
          const Me = [];
          for (; le(IQ), Qe.length > je;) {
            let ae = le(yQ);
            if ("," === ae.slice(-1)) ae = sQ(ee, ae.substring(0, ae.length - 1)), Me.push(ae);
            else {
              let le = "";
              ae = sQ(ee, ae);
              let Re = !1;
              for (;;) {
                const ee = Qe.charAt(je);
                if ("" === ee) {
                  Me.push((ae + le).trim());
                  break
                }
                if (Re) ")" === ee && (Re = !1);
                else {
                  if ("," === ee) {
                    je += 1, Me.push((ae + le).trim());
                    break
                  }
                  "(" === ee && (Re = !0)
                }
                le += ee, je += 1
              }
            }
          }
          return Me.join(", ")
        }(ee, le) : "style" === je ? zQ(le, bQ(ee)) : "object" === Qe && "data" === je ? sQ(ee, le) : le : sQ(ee, le)
      }

      function OQ(ee, Qe, je) {
        return ("video" === ee || "audio" === ee) && "autoplay" === cQ(Qe)
      }

      function XQ(ee) {
        return "string" == typeof ee && cQ(ee).split(/\s+/).includes("stylesheet")
      }

      function xQ(ee, Qe, je) {
        if (!ee) return !1;
        if (ee.nodeType !== ee.ELEMENT_NODE) return !!je && xQ(te.parentNode(ee), Qe, je);
        for (let le = ee.classList.length; le--;)
          if (Qe.test(ee.classList[le])) return !0;
        return !!je && xQ(te.parentNode(ee), Qe, je)
      }

      function EQ(ee, Qe, je, le) {
        let Me;
        if (aQ(ee)) {
          if (Me = ee, !te.childNodes(Me).length) return !1
        } else {
          if (null === te.parentElement(ee)) return !1;
          Me = te.parentElement(ee)
        }
        try {
          if ("string" == typeof Qe) {
            if (le) {
              if (Me.closest(`.${Qe}`)) return !0
            } else if (Me.classList.contains(Qe)) return !0
          } else if (xQ(Me, Qe, le)) return !0;
          if (je)
            if (le) {
              if (Me.closest(je)) return !0
            } else if (Me.matches(je)) return !0
        } catch (ee) {}
        return !1
      }

      function VQ(ee, Qe, je) {
        const le = ee.removeEventListener;
        "function" == typeof le && le.call(ee, Qe, je)
      }
      var uQ = new Map;

      function ZQ(ee, Qe) {
        return Array.from(ee.styleSheets).find((ee => ee.href === Qe))
      }

      function DQ(ee) {
        return null == ee ? "" : ee.toLowerCase()
      }
      var ej = !1,
        Qj = !1;

      function jj(ee, Qe) {
        const {
          doc: je,
          mirror: le,
          blockClass: Me,
          blockSelector: ae,
          maskTextClass: Re,
          maskTextSelector: ne,
          skipChild: Ye = !1,
          inlineStylesheet: re = !0,
          maskInputOptions: oe = {},
          maskTextFn: Ke,
          maskInputFn: ie,
          maskAllElementAttributes: we = !1,
          maskAttributeFn: fe,
          slimDOMOptions: Ne,
          dataURLOptions: Pe = {},
          inlineImages: me = !1,
          recordCanvas: pe = !1,
          canvasMaskingConfigured: ce,
          onSerialize: ve,
          onIframeLoad: Se,
          iframeLoadTimeout: he = 5e3,
          onIframeListenerRegistered: Ge,
          onStylesheetLoad: Fe,
          stylesheetLoadTimeout: ge = 5e3,
          keepIframeSrcFn: Be = () => !1,
          newlyAddedElement: ze = !1,
          depth: Le = 0,
          maxDepth: Te = 50
        } = Qe;
        let {
          needsMask: Ue
        } = Qe, {
          preserveWhiteSpace: qe = !0
        } = Qe;
        if (Le >= Te) return Qj = !0, ej || (ej = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Te}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Ue || (Ue = EQ(ee, Re, ne, void 0 === Ue)), Je > 0 && (ye.nodeCount += 1);
        const We = function(ee, Qe) {
          const {
            doc: je,
            mirror: le,
            blockClass: Me,
            blockSelector: ae,
            needsMask: Re,
            inlineStylesheet: ne,
            maskInputOptions: Ye = {},
            maskTextFn: re,
            maskInputFn: oe,
            maskAllElementAttributes: Ke = !1,
            maskAttributeFn: ie,
            dataURLOptions: we = {},
            inlineImages: fe,
            recordCanvas: Ne,
            canvasMaskingConfigured: Pe,
            keepIframeSrcFn: me,
            newlyAddedElement: pe = !1
          } = Qe, ce = function(ee, Qe) {
            if (!Qe.hasNode(ee)) return;
            const je = Qe.getId(ee);
            return 1 === je ? void 0 : je
          }(je, le);
          switch (ee.nodeType) {
            case ee.DOCUMENT_NODE:
              return "CSS1Compat" !== ee.compatMode ? {
                type: Ae.Document,
                childNodes: [],
                compatMode: ee.compatMode
              } : {
                type: Ae.Document,
                childNodes: []
              };
            case ee.DOCUMENT_TYPE_NODE:
              return {
                type: Ae.DocumentType, name: ee.name, publicId: ee.publicId, systemId: ee.systemId, rootId: ce
              };
            case ee.ELEMENT_NODE:
              return function(ee, Qe) {
                const {
                  doc: je,
                  blockClass: le,
                  blockSelector: Me,
                  inlineStylesheet: ae,
                  maskInputOptions: Re = {},
                  maskInputFn: ne,
                  maskAllElementAttributes: Ye = !1,
                  maskAttributeFn: re,
                  dataURLOptions: oe = {},
                  inlineImages: Ke,
                  recordCanvas: ie,
                  canvasMaskingConfigured: we,
                  keepIframeSrcFn: fe,
                  newlyAddedElement: Ne = !1,
                  rootId: Pe
                } = Qe, me = function(ee, Qe, je) {
                  try {
                    if ("string" == typeof Qe) {
                      if (ee.classList.contains(Qe)) return !0
                    } else
                      for (let je = ee.classList.length; je--;)
                        if (Qe.test(ee.classList[je])) return !0;
                    if (je) return ee.matches(je)
                  } catch (ee) {}
                  return !1
                }(ee, le, Me), pe = function(ee) {
                  if (ee instanceof HTMLFormElement) return "form";
                  const Qe = cQ(ee.tagName);
                  return JQ.test(Qe) ? "div" : Qe
                }(ee), ce = new Set;
                let ve = {};
                const Se = ee.attributes.length;
                for (let Ae = 0; Se > Ae; Ae++) {
                  const Qe = ee.attributes[Ae];
                  OQ(pe, Qe.name) || (ve[Qe.name] = kQ(je, pe, cQ(Qe.name), Qe.value, ee, oe))
                }
                if ("link" === pe && ae && !me && XQ(ve.rel)) {
                  let Qe = ee.sheet;
                  if (!Qe) {
                    const le = function(ee) {
                      return ee.href
                    }(ee);
                    le && (Qe = ZQ(je, le), !Qe && le.includes(".css")) && (Qe = ZQ(je, window.location.origin + "/" + le.replace(window.location.href, "")))
                  }
                  let le = null;
                  Qe && (De(Qe) ? Je > 0 && (se.push(ee), be += 1) : le = KQ(Qe)), le && (delete ve.rel, delete ve.href, ve._cssText = le)
                }
                var he;
                if ("style" === pe && ee.sheet && !(ee.innerText || te.textContent(ee) || "").trim().length) {
                  const Qe = ue((() => KQ(ee.sheet)));
                  Qe && (ve._cssText = Qe)
                }
                if ("input" === pe || "textarea" === pe || "select" === pe) {
                  const Qe = ee.value,
                    je = ee.checked;
                  "radio" !== ve.type && "checkbox" !== ve.type && "submit" !== ve.type && "button" !== ve.type && Qe ? ve.value = pQ({
                    element: ee,
                    type: GQ(ee),
                    tagName: pe,
                    value: Qe,
                    maskInputOptions: Re,
                    maskInputFn: ne
                  }) : je && (ve.checked = je)
                }
                if ("option" === pe && (ee.selected && !Re.select ? ve.selected = !0 : delete ve.selected), "dialog" === pe && ee.open) {
                  try {
                    ve.rr_open_mode = ee.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ee) {
                    ve.rr_open_mode = "modal", ve.ph_rr_could_not_detect_modal = !0
                  }
                  ce.add("rr_open_mode")
                }
                if ("canvas" === pe && ie && !(null == we ? void 0 : we())) try {
                  if ("2d" === ee.__context)(function(ee) {
                    const Qe = ee.getContext("2d");
                    if (!Qe) return !0;
                    for (let je = 0; ee.width > je; je += 50)
                      for (let le = 0; ee.height > le; le += 50) {
                        const Me = Qe.getImageData,
                          ae = hQ in Me ? Me[hQ] : Me;
                        let Re;
                        try {
                          Re = ae.call(Qe, je, le, Math.min(50, ee.width - je), Math.min(50, ee.height - le))
                        } catch (ee) {
                          return !1
                        }
                        if (new Uint32Array(Re.data.buffer).some((ee => 0 !== ee))) return !1
                      }
                    return !0
                  })(ee) || (ve.rr_dataURL = ee.toDataURL(oe.type, oe.quality));
                  else if (!("__context" in ee)) {
                    const Qe = ee.toDataURL(oe.type, oe.quality),
                      le = je.createElement("canvas");
                    le.width = ee.width, le.height = ee.height, Qe !== le.toDataURL(oe.type, oe.quality) && (ve.rr_dataURL = Qe)
                  }
                } catch (ee) {
                  "SecurityError" === (null == (he = ee) ? void 0 : he.name) ? CQ || (CQ = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", he)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", he)
                }
                let Ge, Fe = !1;
                if ("img" === pe && Ke) {
                  LQ || (LQ = je.createElement("canvas"), TQ = LQ.getContext("2d"));
                  const Qe = ee,
                    le = Qe.currentSrc || Qe.getAttribute("src") || "<unknown-src>",
                    Me = Qe.crossOrigin,
                    ae = (Qe, je) => Fe ? SQ({
                      element: ee,
                      name: Qe,
                      value: je,
                      maskAllElementAttributes: Ye,
                      maskAttributeFn: re
                    }) : je,
                    Re = () => {
                      VQ(Qe, "load", Re);
                      try {
                        LQ.width = Qe.naturalWidth, LQ.height = Qe.naturalHeight, TQ.drawImage(Qe, 0, 0);
                        const ee = LQ.toDataURL(oe.type, oe.quality);
                        ve.rr_dataURL = ae("rr_dataURL", ee)
                      } catch (ee) {
                        if ("anonymous" !== Qe.crossOrigin) return Qe.crossOrigin = "anonymous", void(Qe.complete && 0 !== Qe.naturalWidth ? Re() : Qe.addEventListener("load", Re));
                        console.warn(`Cannot inline img src=${le}! Error: ${ee}`)
                      }
                      "anonymous" === Qe.crossOrigin && (Me ? ve.crossOrigin = ae("crossOrigin", Me) : Qe.removeAttribute("crossorigin"))
                    };
                  Qe.complete && 0 !== Qe.naturalWidth ? Re() : Qe.addEventListener("load", Re)
                }
                if ("audio" === pe || "video" === pe) {
                  const Qe = ve;
                  Qe.rr_mediaState = ee.paused ? "paused" : "played", ce.add("rr_mediaState"), Qe.rr_mediaCurrentTime = ee.currentTime, Qe.rr_mediaPlaybackRate = ee.playbackRate, Qe.rr_mediaMuted = ee.muted, Qe.rr_mediaLoop = ee.loop, Qe.rr_mediaVolume = ee.volume
                }
                if (Ne || (ee.scrollLeft && (ve.rr_scrollLeft = ee.scrollLeft), ee.scrollTop && (ve.rr_scrollTop = ee.scrollTop)), me) {
                  var ge, Be, ze;
                  const {
                    width: Qe,
                    height: le,
                    left: Me,
                    top: ae
                  } = ee.getBoundingClientRect(), Re = null === (ge = je.defaultView) || void 0 === ge ? void 0 : ge.getComputedStyle(ee);
                  ve = {
                    class: ve.class,
                    rr_width: `${Qe}px`,
                    rr_height: `${le}px`,
                    rr_left: `${Math.floor(Me+((null===(Be=je.defaultView)||void 0===Be?void 0:Be.scrollX)||0))}px`,
                    rr_top: `${Math.floor(ae+((null===(ze=je.defaultView)||void 0===ze?void 0:ze.scrollY)||0))}px`
                  }, ce.add("rr_width"), ce.add("rr_height"), ce.add("rr_left"), ce.add("rr_top"), Re && (ve.rr_position = Re.position || "static", ce.add("rr_position"), Re.transform && "none" !== Re.transform && (ve.rr_transform = Re.transform, ce.add("rr_transform")), Re.display && Re.display.startsWith("inline") && (ve.rr_display = Re.display, ce.add("rr_display")))
                }
                if ("iframe" !== pe || fe(ve.src) || (ee.contentDocument || (ve.rr_src = ve.src), delete ve.src), Ye || re)
                  for (const [Ae, te] of Object.entries(ve)) "string" != typeof te && null !== te || (ve[Ae] = SQ({
                    element: ee,
                    name: Ae,
                    value: te,
                    maskAllElementAttributes: Ye,
                    maskAttributeFn: re,
                    isGenerated: ce.has(Ae)
                  }));
                Fe = !0;
                try {
                  customElements.get(pe) && (Ge = !0)
                } catch (ee) {}
                return {
                  type: Ae.Element,
                  tagName: pe,
                  attributes: ve,
                  childNodes: [],
                  isSVG: (Le = ee, Boolean("svg" === Le.tagName || Le.ownerSVGElement) || void 0),
                  needBlock: me,
                  rootId: Pe,
                  isCustom: Ge
                };
                var Le
              }(ee, {
                doc: je,
                blockClass: Me,
                blockSelector: ae,
                inlineStylesheet: ne,
                maskInputOptions: Ye,
                maskInputFn: oe,
                maskAllElementAttributes: Ke,
                maskAttributeFn: ie,
                dataURLOptions: we,
                inlineImages: fe,
                recordCanvas: Ne,
                canvasMaskingConfigured: Pe,
                keepIframeSrcFn: me,
                newlyAddedElement: pe,
                rootId: ce
              });
            case ee.TEXT_NODE:
              return function(ee, Qe) {
                const {
                  needsMask: je,
                  maskTextFn: le,
                  rootId: Me
                } = Qe, ae = te.parentNode(ee), Re = ae && ae.tagName;
                let ne = te.textContent(ee);
                const Ye = "STYLE" === Re || void 0,
                  re = "SCRIPT" === Re || void 0;
                if (Ye && ne) {
                  try {
                    var oe;
                    if (ee.nextSibling || ee.previousSibling);
                    else if (De(ae.sheet));
                    else if (null === (oe = ae.sheet) || void 0 === oe ? void 0 : oe.cssRules) {
                      const ee = KQ(ae.sheet);
                      ee && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ee) && (ne = ee)
                    }
                  } catch (Qe) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Qe}`, ee)
                  }
                  ne = zQ(ne, bQ(Qe.doc))
                }
                return re && (ne = "SCRIPT_PLACEHOLDER"), !Ye && !re && ne && je && (ne = le ? le(ne, te.parentElement(ee)) : ne.replace(/[\S]/g, "*")), {
                  type: Ae.Text,
                  textContent: ne || "",
                  isStyle: Ye,
                  rootId: Me
                }
              }(ee, {
                doc: je,
                needsMask: Re,
                maskTextFn: re,
                rootId: ce
              });
            case ee.CDATA_SECTION_NODE:
              return {
                type: Ae.CDATA, textContent: "", rootId: ce
              };
            case ee.COMMENT_NODE:
              return {
                type: Ae.Comment, textContent: te.textContent(ee) || "", rootId: ce
              };
            default:
              return !1
          }
        }(ee, {
          doc: je,
          mirror: le,
          blockClass: Me,
          blockSelector: ae,
          needsMask: Ue,
          inlineStylesheet: re,
          maskInputOptions: oe,
          maskTextFn: Ke,
          maskInputFn: ie,
          maskAllElementAttributes: we,
          maskAttributeFn: fe,
          dataURLOptions: Pe,
          inlineImages: me,
          recordCanvas: pe,
          canvasMaskingConfigured: ce,
          keepIframeSrcFn: Be,
          newlyAddedElement: ze
        });
        if (!We) return console.warn(ee, "not serialized"), null;
        let Ce;
        Ce = le.hasNode(ee) ? le.getId(ee) : function(ee, Qe) {
          if (Qe.comment && ee.type === Ae.Comment) return !0;
          if (ee.type === Ae.Element) {
            if (Qe.script && ("script" === ee.tagName || "link" === ee.tagName && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === ee.tagName && "prefetch" === ee.attributes.rel && "string" == typeof ee.attributes.href && "js" === function(ee) {
                var Qe;
                let je;
                try {
                  je = new URL(ee, window.location.href)
                } catch (ee) {
                  return null
                }
                const le = je.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Qe = null == le ? void 0 : le[1]) && void 0 !== Qe ? Qe : null
              }(ee.attributes.href))) return !0;
            if (Qe.headFavicon && ("link" === ee.tagName && "shortcut icon" === ee.attributes.rel || "meta" === ee.tagName && (DQ(ee.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === DQ(ee.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(DQ(ee.attributes.rel))))) return !0;
            if ("meta" === ee.tagName) {
              if (Qe.headMetaDescKeywords && DQ(ee.attributes.name).match(/^description|keywords$/)) return !0;
              if (Qe.headMetaSocial && (DQ(ee.attributes.property).match(/^(og|twitter|fb):/) || DQ(ee.attributes.name).match(/^(og|twitter):/) || "pinterest" === DQ(ee.attributes.name))) return !0;
              if (Qe.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(DQ(ee.attributes.name))) return !0;
              if (Qe.headMetaHttpEquiv && void 0 !== ee.attributes["http-equiv"]) return !0;
              if (Qe.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(DQ(ee.attributes.name)) || DQ(ee.attributes.property).match(/^article:/) || DQ(ee.attributes.property).match(/^product:/))) return !0;
              if (Qe.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(DQ(ee.attributes.name))) return !0
            }
          }
          return !1
        }(We, Ne) || !qe && We.type === Ae.Text && !We.isStyle && !We.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : WQ();
        const Ie = Object.assign(We, {
          id: Ce
        });
        if (le.add(ee, Ie), -2 === Ce) return null;
        ve && ve(ee);
        let He = !Ye;
        if (Ie.type === Ae.Element) {
          He = He && !Ie.needBlock, delete Ie.needBlock;
          const Qe = te.shadowRoot(ee);
          Qe && nQ(Qe) && (Ie.isShadowHost = !0)
        }
        if ((Ie.type === Ae.Document || Ie.type === Ae.Element) && He) {
          Ne.headWhitespace && Ie.type === Ae.Element && "head" === Ie.tagName && (qe = !1);
          const Qe = {
            doc: je,
            mirror: le,
            blockClass: Me,
            blockSelector: ae,
            needsMask: Ue,
            maskTextClass: Re,
            maskTextSelector: ne,
            skipChild: Ye,
            inlineStylesheet: re,
            maskInputOptions: oe,
            maskTextFn: Ke,
            maskInputFn: ie,
            maskAllElementAttributes: we,
            maskAttributeFn: fe,
            slimDOMOptions: Ne,
            dataURLOptions: Pe,
            inlineImages: me,
            recordCanvas: pe,
            canvasMaskingConfigured: ce,
            preserveWhiteSpace: qe,
            onSerialize: ve,
            onIframeLoad: Se,
            iframeLoadTimeout: he,
            onIframeListenerRegistered: Ge,
            onStylesheetLoad: Fe,
            stylesheetLoadTimeout: ge,
            keepIframeSrcFn: Be,
            depth: Le + 1,
            maxDepth: Te
          };
          if (Ie.type === Ae.Element && "textarea" === Ie.tagName && void 0 !== Ie.attributes.value);
          else
            for (const je of Array.from(te.childNodes(ee))) {
              const ee = jj(je, Qe);
              ee && Ie.childNodes.push(ee)
            }
          let ze = null;
          if (aQ(ee) && (ze = te.shadowRoot(ee)))
            for (const ee of Array.from(te.childNodes(ze))) {
              const je = jj(ee, Qe);
              je && (nQ(ze) && (je.isShadow = !0), Ie.childNodes.push(je))
            }
        }
        const de = te.parentNode(ee);
        if (de && RQ(de) && nQ(de) && (Ie.isShadow = !0), Ie.type === Ae.Element && "iframe" === Ie.tagName) {
          const Qe = function(ee, Qe, je) {
            const le = () => {},
              Me = ee.contentWindow;
            if (!Me) return le;
            let ae;
            try {
              ae = Me.document.readyState
            } catch (ee) {
              return le
            }
            const Re = () => Qe();
            if ("complete" !== ae) {
              let le = !1,
                Me = null;
              const ae = () => {
                  le || (le = !0, null !== Me && (clearTimeout(Me), Me = null), VQ(ee, "load", ne), ee.addEventListener("load", Re), Qe())
                },
                ne = () => ae();
              return Me = setTimeout(ae, je), ee.addEventListener("load", ne), () => {
                null !== Me && (clearTimeout(Me), Me = null), le ? VQ(ee, "load", Re) : (le = !0, VQ(ee, "load", ne))
              }
            }
            const ne = "about:blank";
            let Ye;
            try {
              Ye = Me.location.href
            } catch (ee) {
              return le
            }
            if (Ye !== ne || ee.src === ne || "" === ee.src) {
              const je = setTimeout(Qe, 0);
              return ee.addEventListener("load", Re), () => {
                clearTimeout(je), VQ(ee, "load", Re)
              }
            }
            return ee.addEventListener("load", Re), () => {
              VQ(ee, "load", Re)
            }
          }(ee, (() => {
            const Qe = ee.contentDocument;
            if (Qe && Se) {
              const je = jj(Qe, {
                doc: Qe,
                mirror: le,
                blockClass: Me,
                blockSelector: ae,
                needsMask: Ue,
                maskTextClass: Re,
                maskTextSelector: ne,
                skipChild: !1,
                inlineStylesheet: re,
                maskInputOptions: oe,
                maskTextFn: Ke,
                maskInputFn: ie,
                maskAllElementAttributes: we,
                maskAttributeFn: fe,
                slimDOMOptions: Ne,
                dataURLOptions: Pe,
                inlineImages: me,
                recordCanvas: pe,
                canvasMaskingConfigured: ce,
                preserveWhiteSpace: qe,
                onSerialize: ve,
                onIframeLoad: Se,
                iframeLoadTimeout: he,
                onIframeListenerRegistered: Ge,
                onStylesheetLoad: Fe,
                stylesheetLoadTimeout: ge,
                keepIframeSrcFn: Be,
                depth: Le + 1,
                maxDepth: Te
              });
              je && Se(ee, je)
            }
          }), he);
          null == Ge || Ge(ee, Qe)
        }
        return Ie.type === Ae.Element && "link" === Ie.tagName && XQ(Ie.attributes.rel) && function(Qe, Ye, Ae) {
          if (uQ.has(Qe)) return;
          let Ge;
          try {
            Ge = Qe.sheet
          } catch (ee) {
            return
          }
          if (Ge) return;
          const te = new AbortController;
          let ze = !1;
          const Je = () => {
              if (!ze) {
                ze = !0;
                try {
                  (() => {
                    if (Fe) {
                      const Qe = jj(ee, {
                        doc: je,
                        mirror: le,
                        blockClass: Me,
                        blockSelector: ae,
                        needsMask: Ue,
                        maskTextClass: Re,
                        maskTextSelector: ne,
                        skipChild: !1,
                        inlineStylesheet: re,
                        maskInputOptions: oe,
                        maskTextFn: Ke,
                        maskInputFn: ie,
                        maskAllElementAttributes: we,
                        maskAttributeFn: fe,
                        slimDOMOptions: Ne,
                        dataURLOptions: Pe,
                        inlineImages: me,
                        recordCanvas: pe,
                        canvasMaskingConfigured: ce,
                        preserveWhiteSpace: qe,
                        onSerialize: ve,
                        onIframeLoad: Se,
                        iframeLoadTimeout: he,
                        onStylesheetLoad: Fe,
                        stylesheetLoadTimeout: ge,
                        keepIframeSrcFn: Be,
                        depth: Le,
                        maxDepth: Te
                      });
                      Qe && Fe(ee, Qe)
                    }
                  })()
                } finally {
                  uQ.delete(Qe), te.abort()
                }
              }
            },
            We = setTimeout(Je, Ae);
          te.signal.addEventListener("abort", (() => clearTimeout(We)), {
            once: !0
          }), Qe.addEventListener("load", Je, {
            signal: te.signal,
            once: !0
          }), uQ.set(Qe, te)
        }(ee, 0, ge), Ie
      }

      function lj(ee) {
        return !0 === ee || "all" === ee ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === ee,
          headMetaDescKeywords: "all" === ee,
          headTitleMutations: "all" === ee
        } : !1 === ee ? {} : ee
      }
      var Mj = class ee {
        constructor() {
          MQ(this, "parentElement", null), MQ(this, "parentNode", null), MQ(this, "ownerDocument", void 0), MQ(this, "firstChild", null), MQ(this, "lastChild", null), MQ(this, "previousSibling", null), MQ(this, "nextSibling", null), MQ(this, "ELEMENT_NODE", 1), MQ(this, "TEXT_NODE", 3), MQ(this, "nodeType", void 0), MQ(this, "nodeName", void 0), MQ(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ee = [];
          let Qe = this.firstChild;
          for (; Qe;) ee.push(Qe), Qe = Qe.nextSibling;
          return ee
        }
        contains(Qe) {
          if (!(Qe instanceof ee)) return !1;
          if (Qe.ownerDocument !== this.ownerDocument) return !1;
          if (Qe === this) return !0;
          for (; Qe.parentNode;) {
            if (Qe.parentNode === this) return !0;
            Qe = Qe.parentNode
          }
          return !1
        }
        appendChild(ee) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ee, Qe) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ee) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function aj(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const le = {
          capture: !0,
          passive: !0
        };
        return je.addEventListener(ee, Qe, le), () => Rj(je, ee, Qe, le)
      }

      function Rj(ee, Qe, je, le) {
        nj((() => {
          const Me = ee.removeEventListener;
          "function" == typeof Me && (void 0 !== le ? Me.call(ee, Qe, je, le) : Me.call(ee, Qe, je))
        }))
      }

      function nj(ee) {
        try {
          ee()
        } catch (ee) {
          if (!(ee instanceof DOMException && "SecurityError" === ee.name)) throw ee
        }
      }

      function Yj(ee) {
        ee.forEach((ee => {
          if ("function" == typeof ee) try {
            ee()
          } catch (ee) {}
        }))
      }
      var rj = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        oj = {
          map: {},
          getId: () => (console.warn(rj), -1),
          wRe: () => (console.warn(rj), null),
          removeNodeFromMap() {
            console.warn(rj)
          },
          has: () => (console.warn(rj), !1),
          reset() {
            console.warn(rj)
          }
        };

      function Kj(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          le = null,
          Me = 0;
        return function() {
          for (var ae = arguments.length, Re = new Array(ae), ne = 0; ne < ae; ne++) Re[ne] = arguments[ne];
          const Ye = Date.now();
          Me || !1 !== je.leading || (Me = Ye);
          const re = Qe - (Ye - Me),
            oe = this;
          0 >= re || re > Qe ? (le && (clearTimeout(le), le = null), Me = Ye, ee.apply(oe, Re)) : le || !1 === je.trailing || (le = setTimeout((() => {
            Me = !1 === je.leading ? 0 : Date.now(), le = null, ee.apply(oe, Re)
          }), re))
        }
      }

      function ij(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const ae = Me.Object.getOwnPropertyDescriptor(ee, Qe),
          Re = () => ij(ee, Qe, ae || {}, !0);
        if (le) return Me.Object.defineProperty(ee, Qe, je), Re;
        const ne = function(ee) {
          let Qe = "function" == typeof ee.setTimeout ? ee.setTimeout : void 0;
          try {
            var je, le;
            const Me = null === (je = ee.Zone) || void 0 === je || null === (le = je.__symbol__) || void 0 === le ? void 0 : le.call(je, "setTimeout"),
              ae = Me ? ee[Me] : void 0;
            "function" == typeof ae && (Qe = ae)
          } catch (ee) {}
          if (!Qe) return () => {};
          const Me = Qe;
          return Qe => {
            try {
              Me.call(ee, Qe, 0)
            } catch (ee) {}
          }
        }(Me);
        return Me.Object.defineProperty(ee, Qe, {
          set(ee) {
            if (ne((() => {
                try {
                  je.set.call(this, ee)
                } catch (ee) {}
              })), ae && ae.set) {
              if (ae.get) try {
                ae.get.call(this)
              } catch (ee) {
                return
              }
              ae.set.call(this, ee)
            }
          }
        }), Re
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (oj = new Proxy(oj, {
        get: (ee, Qe, je) => ("map" === Qe && console.warn(rj), Reflect.get(ee, Qe, je))
      }));
      var Aj = Date.now;

      function wj(ee) {
        var Qe, je, le, Me;
        const ae = ee.document;
        return {
          left: ae.scrollingElement ? ae.scrollingElement.scrollLeft : void 0 !== ee.pageXOffset ? ee.pageXOffset : ae.documentElement.scrollLeft || (null == ae ? void 0 : ae.body) && (null === (Qe = te.parentElement(ae.body)) || void 0 === Qe ? void 0 : Qe.scrollLeft) || (null == ae || null === (je = ae.body) || void 0 === je ? void 0 : je.scrollLeft) || 0,
          top: ae.scrollingElement ? ae.scrollingElement.scrollTop : void 0 !== ee.pageYOffset ? ee.pageYOffset : (null == ae ? void 0 : ae.documentElement.scrollTop) || (null == ae ? void 0 : ae.body) && (null === (le = te.parentElement(ae.body)) || void 0 === le ? void 0 : le.scrollTop) || (null == ae || null === (Me = ae.body) || void 0 === Me ? void 0 : Me.scrollTop) || 0
        }
      }

      function fj() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Nj() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Pj(ee) {
        return ee ? ee.nodeType === ee.ELEMENT_NODE ? ee : te.parentElement(ee) : null
      }

      function mj(ee, Qe, je, le) {
        if (!ee) return !1;
        const Me = Pj(ee);
        if (!Me) return !1;
        try {
          if ("string" == typeof Qe) {
            if (Me.classList.contains(Qe)) return !0;
            if (le && null !== Me.closest("." + Qe)) return !0
          } else if (xQ(Me, Qe, le)) return !0
        } catch (ee) {}
        if (je) {
          if (Me.matches(je)) return !0;
          if (le && null !== Me.closest(je)) return !0
        }
        return !1
      }

      function pj(ee, Qe, je) {
        return !("TITLE" !== ee.tagName || !je.headTitleMutations) || -2 === Qe.getId(ee)
      }

      function cj(ee, Qe) {
        if (RQ(ee)) return !1;
        const je = Qe.getId(ee);
        if (!Qe.has(je)) return !0;
        const le = te.parentNode(ee);
        return (!le || le.nodeType !== ee.DOCUMENT_NODE) && (!le || cj(le, Qe))
      }

      function vj(ee) {
        return Boolean(ee.changedTouches)
      }

      function Sj(ee, Qe) {
        return Boolean("IFRAME" === ee.nodeName && Qe.getMeta(ee))
      }

      function hj(ee, Qe) {
        return Boolean("LINK" === ee.nodeName && ee.nodeType === ee.ELEMENT_NODE && ee.getAttribute && "stylesheet" === ee.getAttribute("rel") && Qe.getMeta(ee))
      }

      function Gj(ee) {
        return !!ee && (ee instanceof Mj && "shadowRoot" in ee ? Boolean(ee.shadowRoot) : Boolean(te.shadowRoot(ee)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Aj = () => (new Date).getTime());
      var Fj = class {
        constructor() {
          MQ(this, "id", 1), MQ(this, "styleIDMap", new WeakMap), MQ(this, "idStyleMap", new Map)
        }
        getId(ee) {
          var Qe;
          return null !== (Qe = this.styleIDMap.get(ee)) && void 0 !== Qe ? Qe : -1
        }
        has(ee) {
          return this.styleIDMap.has(ee)
        }
        add(ee, Qe) {
          if (this.has(ee)) return this.getId(ee);
          let je;
          return je = void 0 === Qe ? this.id++ : Qe, this.styleIDMap.set(ee, je), this.idStyleMap.set(je, ee), je
        }
        getStyle(ee) {
          return this.idStyleMap.get(ee) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function gj(ee) {
        var Qe;
        let je = null;
        return "getRootNode" in ee && (null === (Qe = te.getRootNode(ee)) || void 0 === Qe ? void 0 : Qe.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && te.host(te.getRootNode(ee)) && (je = te.host(te.getRootNode(ee))), je
      }

      function tj(ee) {
        const Qe = ee.ownerDocument;
        if (!Qe) return !1;
        if (te.contains(Qe, ee)) return !0;
        const je = te.isConnected(ee);
        return "boolean" == typeof je ? je : function(ee) {
          const Qe = ee.ownerDocument;
          if (!Qe) return !1;
          const je = function(ee) {
            let Qe, je = ee;
            for (; Qe = gj(je);) je = Qe;
            return je
          }(ee);
          return te.contains(Qe, je)
        }(ee)
      }

      function Bj(ee) {
        return "__ln" in ee
      }
      var zj, Lj = class {
          constructor() {
            MQ(this, "length", 0), MQ(this, "head", null), MQ(this, "tail", null)
          }
          get(ee) {
            if (ee >= this.length) throw new Error("Position outside of list range");
            let Qe = this.head;
            for (let je = 0; ee > je; je++) Qe = (null == Qe ? void 0 : Qe.next) || null;
            return Qe
          }
          addNode(ee) {
            const Qe = {
              value: ee,
              previous: null,
              next: null
            };
            if (ee.__ln = Qe, ee.previousSibling && Bj(ee.previousSibling)) {
              const je = ee.previousSibling.__ln.next;
              Qe.next = je, Qe.previous = ee.previousSibling.__ln, ee.previousSibling.__ln.next = Qe, je && (je.previous = Qe)
            } else if (ee.nextSibling && Bj(ee.nextSibling) && ee.nextSibling.__ln.previous) {
              const je = ee.nextSibling.__ln.previous;
              Qe.previous = je, Qe.next = ee.nextSibling.__ln, ee.nextSibling.__ln.previous = Qe, je && (je.next = Qe)
            } else this.head && (this.head.previous = Qe), Qe.next = this.head, this.head = Qe;
            null === Qe.next && (this.tail = Qe), this.length++
          }
          removeNode(ee) {
            const Qe = ee.__ln;
            this.head && (Qe.previous ? (Qe.previous.next = Qe.next, Qe.next ? Qe.next.previous = Qe.previous : this.tail = Qe.previous) : (this.head = Qe.next, this.head ? this.head.previous = null : this.tail = null), ee.__ln && delete ee.__ln, this.length--)
          }
        },
        Tj = (ee, Qe) => `${ee}@${Qe}`,
        Uj = class {
          constructor() {
            MQ(this, "frozen", !1), MQ(this, "locked", !1), MQ(this, "texts", []), MQ(this, "attributes", []), MQ(this, "attributeMap", new WeakMap), MQ(this, "generatedAttributes", new WeakMap), MQ(this, "removes", []), MQ(this, "mapRemoves", new Set), MQ(this, "movedMap", {}), MQ(this, "addedSet", new Set), MQ(this, "movedSet", new Set), MQ(this, "droppedSet", new Set), MQ(this, "removesSubTreeCache", new Set), MQ(this, "mutationCb", void 0), MQ(this, "blockClass", void 0), MQ(this, "blockSelector", void 0), MQ(this, "maskTextClass", void 0), MQ(this, "maskTextSelector", void 0), MQ(this, "inlineStylesheet", void 0), MQ(this, "maskInputOptions", void 0), MQ(this, "maskTextFn", void 0), MQ(this, "maskInputFn", void 0), MQ(this, "maskAllElementAttributes", void 0), MQ(this, "maskAttributeFn", void 0), MQ(this, "keepIframeSrcFn", void 0), MQ(this, "recordCanvas", void 0), MQ(this, "canvasMaskingConfigured", void 0), MQ(this, "inlineImages", void 0), MQ(this, "slimDOMOptions", void 0), MQ(this, "dataURLOptions", void 0), MQ(this, "doc", void 0), MQ(this, "mirror", void 0), MQ(this, "iframeManager", void 0), MQ(this, "stylesheetManager", void 0), MQ(this, "shadowDomManager", void 0), MQ(this, "canvasManager", void 0), MQ(this, "processedNodeManager", void 0), MQ(this, "unattachedDoc", void 0), MQ(this, "canvasManagerReleased", !1), MQ(this, "processMutations", (ee => {
              ee.forEach(this.processMutation), this.emit()
            })), MQ(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ee = Be(),
                Qe = Ue();
              try {
                this.processBufferedMutations()
              } finally {
                je = Be() - ee, le = Qe, Je > 0 || qe(je, null != le ? le : ze) || je > ke.slowestBatchMs && (ke.slowestBatchMs = je)
              }
              var je, le
            })), MQ(this, "processBufferedMutations", (() => {
              const ee = [],
                Qe = new Set,
                je = new Lj,
                le = ee => {
                  let Qe = ee,
                    je = -2;
                  for (; - 2 === je;) Qe = Qe && Qe.nextSibling, je = Qe && this.mirror.getId(Qe);
                  return je
                };
              let Me;
              const ae = ae => {
                var Re;
                const ne = te.parentNode(ae);
                if (!ne || !tj(ae) || "TEXTAREA" === ne.tagName) return;
                if (this.isBlockedAtEmission(ne)) return;
                const Ye = RQ(ne) ? this.mirror.getId(gj(ae)) : this.mirror.getId(ne),
                  re = le(ae);
                if (-1 === Ye || -1 === re) return je.addNode(ae);
                null !== (Re = Me) && void 0 !== Re || (Me = {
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
                  onSerialize: ee => {
                    Sj(ee, this.mirror) && this.iframeManager.addIframe(ee), hj(ee, this.mirror) && this.stylesheetManager.trackLinkElement(ee), Gj(ee) && !mj(ee, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(te.shadowRoot(ee), this.doc)
                  },
                  onIframeLoad: (ee, Qe) => {
                    this.iframeManager.attachIframe(ee, Qe), this.shadowDomManager.observeAttachShadow(ee)
                  },
                  onIframeListenerRegistered: (ee, Qe) => {
                    this.iframeManager.registerLoadListenerDisposer(ee, Qe)
                  },
                  onStylesheetLoad: (ee, Qe) => {
                    this.stylesheetManager.attachLinkElement(ee, Qe)
                  }
                });
                const oe = jj(ae, Me);
                oe && (ee.push({
                  parentId: Ye,
                  nextId: re,
                  node: oe
                }), Qe.add(oe.id))
              };
              for (const Ye of this.mapRemoves) this.mapRemoves.delete(Ye), this.mirror.removeNodeFromMap(Ye);
              for (const Ye of this.movedSet) Jj(this.removesSubTreeCache, Ye) && !this.movedSet.has(te.parentNode(Ye)) || ae(Ye);
              for (const Ye of this.addedSet) Wj(this.droppedSet, Ye) || Jj(this.removesSubTreeCache, Ye) ? Wj(this.movedSet, Ye) ? ae(Ye) : this.droppedSet.add(Ye) : ae(Ye);
              let Re = null;
              for (; je.length;) {
                let ee = null;
                if (Re) {
                  const Qe = this.mirror.getId(te.parentNode(Re.value)),
                    je = le(Re.value); - 1 !== Qe && -1 !== je && (ee = Re)
                }
                if (!ee) {
                  let Qe = je.tail;
                  for (; Qe;) {
                    const je = Qe;
                    if (Qe = Qe.previous, je) {
                      const Qe = this.mirror.getId(te.parentNode(je.value));
                      if (-1 === le(je.value)) continue;
                      if (-1 !== Qe) {
                        ee = je;
                        break
                      } {
                        const Qe = te.parentNode(je.value);
                        if (Qe && Qe.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const le = te.host(Qe);
                          if (-1 !== this.mirror.getId(le)) {
                            ee = je;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ee) {
                  for (; je.head;) je.removeNode(je.head.value);
                  break
                }
                Re = ee.previous, je.removeNode(ee.value), ae(ee.value)
              }
              const ne = {
                texts: this.texts.filter((ee => !this.isBlockedAtEmission(ee.node))).map((ee => {
                  const Qe = ee.node,
                    je = te.parentNode(Qe);
                  return je && "TEXTAREA" === je.tagName && this.genTextAreaValueMutation(je), {
                    id: this.mirror.getId(Qe),
                    value: ee.value
                  }
                })).filter((ee => !Qe.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
                attributes: this.attributes.filter((ee => !this.isBlockedAtEmission(ee.node))).map((ee => {
                  const {
                    attributes: Qe
                  } = ee;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Qe.style) {
                    const je = JSON.stringify(ee.styleDiff),
                      le = JSON.stringify(ee._unchangedStyles);
                    Qe.style.length > je.length && (je + le).split("var(").length === Qe.style.split("var(").length && (Qe.style = ee.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [le, Me] of Object.entries(Qe))
                      if ("string" == typeof Me || null === Me) {
                        var je;
                        Qe[le] = SQ({
                          element: ee.node,
                          name: le,
                          value: Me,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (je = this.generatedAttributes.get(ee.node)) || void 0 === je ? void 0 : je.has(le)
                        })
                      } return {
                    id: this.mirror.getId(ee.node),
                    attributes: Qe
                  }
                })).filter((ee => !Qe.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
                removes: this.removes,
                adds: ee
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (ne.texts.length || ne.attributes.length || ne.removes.length || ne.adds.length) && this.mutationCb(ne)
            })), MQ(this, "bufferBelongsToIframe", (ee => this.doc === ee.contentDocument)), MQ(this, "genTextAreaValueMutation", (ee => {
              let Qe = this.attributeMap.get(ee);
              Qe || (Qe = {
                node: ee,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Qe), this.attributeMap.set(ee, Qe));
              const je = Array.from(te.childNodes(ee), (ee => te.textContent(ee) || "")).join("");
              Qe.attributes.value = pQ({
                element: ee,
                maskInputOptions: this.maskInputOptions,
                tagName: ee.tagName,
                type: GQ(ee),
                value: je,
                maskInputFn: this.maskInputFn
              })
            })), MQ(this, "processMutation", (ee => {
              if (!pj(ee.target, this.mirror, this.slimDOMOptions)) switch (ee.type) {
                case "characterData": {
                  const Qe = te.textContent(ee.target);
                  mj(ee.target, this.blockClass, this.blockSelector, !1) || Qe === ee.oldValue || this.texts.push({
                    value: EQ(ee.target, this.maskTextClass, this.maskTextSelector, !0) && Qe ? this.maskTextFn ? this.maskTextFn(Qe, Pj(ee.target)) : Qe.replace(/[\S]/g, "*") : Qe,
                    node: ee.target
                  });
                  break
                }
                case "attributes": {
                  var Qe;
                  const le = ee.target,
                    Me = cQ(le.tagName),
                    ae = ee.attributeName,
                    Re = null !== (Qe = ee.attributeNamespace) && void 0 !== Qe ? Qe : null;
                  let ne = function(ee, Qe, je) {
                      if (!je) return Qe;
                      const le = ee.getAttributeNodeNS(je, Qe);
                      if (le) return le.name;
                      if ("http://www.w3.org/1999/xlink" === je) return `xlink:${Qe}`;
                      if ("http://www.w3.org/XML/1998/namespace" === je) return `xml:${Qe}`;
                      if ("http://www.w3.org/2000/xmlns/" === je) return "xmlns" === Qe ? Qe : `xmlns:${Qe}`;
                      const Me = ee.lookupPrefix(je);
                      return Me ? `${Me}:${Qe}` : Qe
                    }(le, ae, Re),
                    Ye = Re ? le.getAttributeNS(Re, ae) : ee.target.getAttribute(ae);
                  if ("value" === ne) {
                    const ee = le,
                      Qe = GQ(ee);
                    Ye = pQ({
                      element: ee,
                      maskInputOptions: this.maskInputOptions,
                      tagName: le.tagName,
                      type: Qe,
                      value: Ye,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (mj(ee.target, this.blockClass, this.blockSelector, !1) || Ye === ee.oldValue) return;
                  let re = this.attributeMap.get(ee.target);
                  const oe = "iframe" === Me && "src" === ne;
                  if (oe && !this.keepIframeSrcFn(Ye) && le.contentDocument) return;
                  if ("type" === ne && "input" === Me && "password" === (ee.oldValue || "").toLowerCase() && le.setAttribute("data-rr-is-password", "true"), !OQ(Me, ne)) {
                    var je;
                    re || (re = {
                      node: ee.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(re), this.attributeMap.set(ee.target, re));
                    const Qe = kQ(this.doc, Me, cQ(ne), Ye, le, this.dataURLOptions);
                    if (oe && !this.keepIframeSrcFn(Ye) && (ne = "rr_src"), re.attributes[ne] = Qe, null === (je = this.generatedAttributes.get(ee.target)) || void 0 === je || je.delete(ne), "style" === ne) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ee) {
                        this.unattachedDoc = this.doc
                      }
                      const Qe = this.unattachedDoc.createElement("span"),
                        je = le.style;
                      ee.oldValue && (Qe.style.cssText = ee.oldValue);
                      for (const ee of Array.from(je)) {
                        const le = je.getPropertyValue(ee),
                          Me = je.getPropertyPriority(ee);
                        le !== Qe.style.getPropertyValue(ee) || Me !== Qe.style.getPropertyPriority(ee) ? re.styleDiff[ee] = "" === Me ? le : [le, Me] : re._unchangedStyles[ee] = [le, Me]
                      }
                      for (const ee of Array.from(Qe.style)) "" === je.getPropertyValue(ee) && (re.styleDiff[ee] = !1)
                    } else if ("open" === ne && "dialog" === Me) {
                      re.attributes.rr_open_mode = le.matches("dialog:modal") ? "modal" : "non-modal";
                      let Qe = this.generatedAttributes.get(ee.target);
                      Qe || (Qe = new Set, this.generatedAttributes.set(ee.target, Qe)), Qe.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (mj(ee.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ee.target.tagName) return void this.genTextAreaValueMutation(ee.target);
                  ee.addedNodes.forEach((Qe => this.genAdds(Qe, ee.target))), ee.removedNodes.forEach((Qe => {
                    const je = this.mirror.getId(Qe),
                      le = RQ(ee.target) ? this.mirror.getId(te.host(ee.target)) : this.mirror.getId(ee.target);
                    mj(ee.target, this.blockClass, this.blockSelector, !1) || pj(Qe, this.mirror, this.slimDOMOptions) || ! function(ee, Qe) {
                      return -1 !== Qe.getId(ee)
                    }(Qe, this.mirror) || (this.addedSet.has(Qe) ? (qj(this.addedSet, Qe), this.droppedSet.add(Qe)) : this.addedSet.has(ee.target) && -1 === je || cj(ee.target, this.mirror) || (this.movedSet.has(Qe) && this.movedMap[Tj(je, le)] ? qj(this.movedSet, Qe) : (this.removes.push({
                      parentId: le,
                      id: je,
                      isShadow: !(!RQ(ee.target) || !nQ(ee.target)) || void 0
                    }), function(ee, Qe) {
                      const je = [ee];
                      for (; je.length;) {
                        const ee = je.pop();
                        Qe.has(ee) || (Qe.add(ee), te.childNodes(ee).forEach((ee => je.push(ee))))
                      }
                    }(Qe, this.removesSubTreeCache))), this.mapRemoves.add(Qe))
                  }))
              }
            })), MQ(this, "genAdds", ((ee, Qe) => {
              if (!this.processedNodeManager.inOtherBuffer(ee, this)) {
                if (this.addedSet.has(ee)) return this.addedSet.delete(ee), void this.addedSet.add(ee);
                if (!this.movedSet.has(ee)) {
                  if (this.mirror.hasNode(ee)) {
                    if (pj(ee, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ee);
                    let je = null;
                    Qe && this.mirror.hasNode(Qe) && (je = this.mirror.getId(Qe)), je && -1 !== je && (this.movedMap[Tj(this.mirror.getId(ee), je)] = !0)
                  } else this.addedSet.add(ee), this.droppedSet.delete(ee);
                  if (!mj(ee, this.blockClass, this.blockSelector, !1)) {
                    if (ee.nodeType === ee.TEXT_NODE) return;
                    const Qe = te.childNodes(ee);
                    for (let ee = 0, je = Qe.length; je > ee; ee++) {
                      const je = Qe[ee];
                      je && this.genAdds(je)
                    }
                    if (Gj(ee)) {
                      const Qe = te.childNodes(te.shadowRoot(ee));
                      for (let je = 0, le = Qe.length; le > je; je++) {
                        const le = Qe[je];
                        le && (this.processedNodeManager.add(le, this), this.genAdds(le, ee))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ee) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Qe => {
              this[Qe] = ee[Qe]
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
            for (const ee of this.mapRemoves) this.mapRemoves.delete(ee), this.mirror.removeNodeFromMap(ee)
          }
          isBlockedAtEmission(ee) {
            const Qe = this.blockClass,
              je = Qe && "string" != typeof Qe && (Qe.global || Qe.sticky) ? new RegExp(Qe) : null;
            for (; ee;) {
              if (je && (je.lastIndex = 0), mj(ee, je || Qe, this.blockSelector, !0)) return !0;
              const le = "getRootNode" in ee ? te.getRootNode(ee) : null;
              ee = (null == le ? void 0 : le.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? te.host(le) : null
            }
            return !1
          }
        };

      function qj(ee, Qe) {
        const je = [Qe];
        for (; je.length;) {
          const Qe = je.pop();
          if (ee.delete(Qe), Qe.nodeType === Qe.TEXT_NODE) continue;
          const le = te.childNodes(Qe);
          for (let ee = 0, Me = le.length; Me > ee; ee++) {
            const Qe = le[ee];
            Qe && je.push(Qe)
          }
        }
      }

      function Jj(ee, Qe, je) {
        return 0 !== ee.size && function(ee, Qe) {
          const je = te.parentNode(Qe);
          return !!je && ee.has(je)
        }(ee, Qe)
      }

      function Wj(ee, Qe) {
        if (0 === ee.size) return !1;
        let je = te.parentNode(Qe);
        for (; je;) {
          if (ee.has(je)) return !0;
          je = te.parentNode(je)
        }
        return !1
      }
      var Cj = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return zj ? function() {
            try {
              return ee(...arguments)
            } catch (ee) {
              if (zj && !0 === zj(ee, Qe)) return;
              throw ee
            }
          } : ee
        },
        yj = [];

      function Ij(ee) {
        try {
          if ("composedPath" in ee) {
            const Qe = ee.composedPath();
            if (Qe.length) return Qe[0]
          } else if ("path" in ee && ee.path.length) return ee.path[0]
        } catch (ee) {}
        return ee && ee.target
      }

      function Hj(ee, Qe) {
        const je = new Uj;
        let le;
        je.init(ee);
        try {
          le = new(Fe())(Cj(je.processMutations.bind(je)));
          const Me = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ee.attributeFilter && ee.attributeFilter.length > 0 && (Me.attributeFilter = ee.attributeFilter), le.observe(Qe, Me), yj.push(je), {
            observer: le,
            buffer: je
          }
        } catch (ee) {
          try {
            null == le || le.disconnect(), je.destroy(), je.reset()
          } catch (ee) {}
          throw ee
        }
      }

      function sj(ee) {
        let {
          scrollCb: Qe,
          doc: je,
          mirror: le,
          blockClass: Me,
          blockSelector: ae,
          sampling: Re
        } = ee;
        const ne = new Map,
          Ye = ee => {
            const Re = Ij(ee);
            if (!Re || mj(Re, Me, ae, !0)) return;
            const Ye = le.getId(Re);
            let re, oe;
            if (Re === je && je.defaultView) {
              const ee = wj(je.defaultView);
              re = ee.left, oe = ee.top
            } else re = Re.scrollLeft, oe = Re.scrollTop;
            const Ke = `${re},${oe}`;
            ne.get(Ye) !== Ke && (ne.set(Ye, Ke), Qe({
              id: Ye,
              x: re,
              y: oe
            }))
          },
          re = [aj("scroll", Cj(Kj(Cj((ee => Ye(ee))), Re.scroll || 100)), je)];
        return "onscrollend" in je && re.push(aj("scrollend", Cj(Ye), je)), () => re.forEach((ee => ee()))
      }

      function bj(ee, Qe) {
        for (let je = yj.length - 1; je >= 0; je--) {
          const le = yj[je];
          if (!le) continue;
          let Me = le.bufferBelongsToIframe(ee);
          !Me && Qe && Qe.has(le.bufferDoc()) && (Me = !0), Me && (le.reset(), yj.splice(je, 1))
        }
      }
      var dj = ["INPUT", "TEXTAREA", "SELECT"],
        kj = new WeakMap;

      function Oj(ee) {
        return function ee(Qe, je) {
          if (uj("CSSGroupingRule") && Qe.parentRule instanceof CSSGroupingRule || uj("CSSMediaRule") && Qe.parentRule instanceof CSSMediaRule || uj("CSSSupportsRule") && Qe.parentRule instanceof CSSSupportsRule || uj("CSSConditionRule") && Qe.parentRule instanceof CSSConditionRule) {
            const le = Array.from(Qe.parentRule.cssRules).indexOf(Qe);
            return je.unshift(le), ee(Qe.parentRule, je)
          }
          if (Qe.parentStyleSheet) {
            const ee = Array.from(Qe.parentStyleSheet.cssRules).indexOf(Qe);
            je.unshift(ee)
          }
          return je
        }(ee, [])
      }

      function Xj(ee, Qe, je) {
        let le, Me;
        return ee ? (ee.ownerNode ? le = Qe.getId(ee.ownerNode) : Me = je.getId(ee), {
          styleId: Me,
          id: le
        }) : {}
      }

      function xj(ee, Qe) {
        let {
          mirror: je,
          stylesheetManager: le
        } = ee;
        var Me, ae;
        let Re = null;
        Re = je.getId("#document" === Qe.nodeName ? Qe : te.host(Qe));
        const ne = "#document" === Qe.nodeName ? null === (Me = Qe.defaultView) || void 0 === Me ? void 0 : Me.Document : null === (ae = Qe.ownerDocument) || void 0 === ae || null === (ae = ae.defaultView) || void 0 === ae ? void 0 : ae.ShadowRoot,
          Ye = (null == ne ? void 0 : ne.prototype) ? Object.getOwnPropertyDescriptor(null == ne ? void 0 : ne.prototype, "adoptedStyleSheets") : void 0;
        return null !== Re && -1 !== Re && ne && Ye ? (Object.defineProperty(Qe, "adoptedStyleSheets", {
          configurable: Ye.configurable,
          enumerable: Ye.enumerable,
          get() {
            var ee;
            return null === (ee = Ye.get) || void 0 === ee ? void 0 : ee.call(this)
          },
          set(ee) {
            let Qe;
            try {
              var je;
              Qe = null === (je = Ye.set) || void 0 === je ? void 0 : je.call(this, ee)
            } catch (ee) {
              if (ee && "object" == typeof ee && "NotAllowedError" === ee.name) return;
              throw ee
            }
            if (null !== Re && -1 !== Re) try {
              le.adoptStyleSheets(ee, Re)
            } catch (ee) {}
            return Qe
          }
        }), Cj((() => {
          Object.defineProperty(Qe, "adoptedStyleSheets", {
            configurable: Ye.configurable,
            enumerable: Ye.enumerable,
            get: Ye.get,
            set: Ye.set
          })
        }))) : () => {}
      }
      var Ej = new Set;

      function Vj(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const je = ee.doc.defaultView;
        if (!je) return () => {};
        let Me, ae;
        ! function(ee, Qe) {
          const {
            mutationCb: je,
            mousemoveCb: le,
            mouseInteractionCb: Me,
            scrollCb: ae,
            viewportResizeCb: Re,
            inputCb: ne,
            mediaInteractionCb: Ye,
            styleSheetRuleCb: re,
            styleDeclarationCb: oe,
            canvasMutationCb: Ke,
            fontCb: ie,
            selectionCb: Ae,
            customElementCb: we
          } = ee;
          ee.mutationCb = function() {
            Qe.mutation && Qe.mutation(...arguments), je(...arguments)
          }, ee.mousemoveCb = function() {
            Qe.mousemove && Qe.mousemove(...arguments), le(...arguments)
          }, ee.mouseInteractionCb = function() {
            Qe.mouseInteraction && Qe.mouseInteraction(...arguments), Me(...arguments)
          }, ee.scrollCb = function() {
            Qe.scroll && Qe.scroll(...arguments), ae(...arguments)
          }, ee.viewportResizeCb = function() {
            Qe.viewportResize && Qe.viewportResize(...arguments), Re(...arguments)
          }, ee.inputCb = function() {
            Qe.input && Qe.input(...arguments), ne(...arguments)
          }, ee.mediaInteractionCb = function() {
            Qe.mediaInteaction && Qe.mediaInteaction(...arguments), Ye(...arguments)
          }, ee.styleSheetRuleCb = function() {
            Qe.styleSheetRule && Qe.styleSheetRule(...arguments), re(...arguments)
          }, ee.styleDeclarationCb = function() {
            Qe.styleDeclaration && Qe.styleDeclaration(...arguments), oe(...arguments)
          }, ee.canvasMutationCb = function() {
            Qe.canvasMutation && Qe.canvasMutation(...arguments), Ke(...arguments)
          }, ee.fontCb = function() {
            Qe.font && Qe.font(...arguments), ie(...arguments)
          }, ee.selectionCb = function() {
            Qe.selection && Qe.selection(...arguments), Ae(...arguments)
          }, ee.customElementCb = function() {
            Qe.customElement && Qe.customElement(...arguments), we(...arguments)
          }
        }(ee, Qe);
        const Re = [],
          ne = Cj((() => {
            try {
              if (ae) try {
                ae.destroy(), ae.reset()
              } finally {
                const ee = yj.indexOf(ae); - 1 !== ee && yj.splice(ee, 1)
              }
              ee.shadowDomManager.resetForDoc(ee.doc), null == Me || Me.disconnect()
            } finally {
              Yj(Re)
            }
          })),
          Ke = (ee, Qe) => {
            const je = Cj((() => {
              try {
                return Qe()
              } catch (Qe) {
                throw Ej.add(ee), Qe
              }
            }))();
            "function" == typeof je && Re.push(je)
          };
        try {
          if (ee.recordDOM && Ke("mutation", (() => {
              const Qe = Hj(ee, ee.doc);
              Me = Qe.observer, ae = Qe.buffer
            })), Ke("move", (() => function(ee) {
              let {
                mousemoveCb: Qe,
                sampling: je,
                doc: le,
                mirror: Me
              } = ee;
              if (!1 === je.mousemove) return () => {};
              const ae = "number" == typeof je.mousemove ? je.mousemove : 50,
                Re = "number" == typeof je.mousemoveCallback ? je.mousemoveCallback : 500;
              let ne, re = [];
              const oe = Kj(Cj((ee => {
                  const je = Date.now() - ne;
                  Qe(re.map((ee => (ee.timeOffset -= je, ee))), ee), re = [], ne = null
                })), Re),
                Ke = Cj(Kj(Cj((ee => {
                  const Qe = Ij(ee),
                    {
                      clientX: je,
                      clientY: le
                    } = vj(ee) ? ee.changedTouches[0] : ee;
                  ne || (ne = Aj()), re.push({
                    x: je,
                    y: le,
                    id: Me.getId(Qe),
                    timeOffset: Aj() - ne
                  }), oe("undefined" != typeof DragEvent && ee instanceof DragEvent ? Ye.Drag : ee instanceof MouseEvent ? Ye.MouseMove : Ye.TouchMove)
                })), ae, {
                  trailing: !1
                })),
                ie = [aj("mousemove", Ke, le), aj("touchmove", Ke, le), aj("drag", Ke, le)];
              return Cj((() => {
                ie.forEach((ee => ee()))
              }))
            }(ee))), Ke("mouseInteraction", (() => function(ee) {
              let {
                mouseInteractionCb: Qe,
                doc: je,
                mirror: Me,
                blockClass: ae,
                blockSelector: Re,
                sampling: ne
              } = ee;
              if (!1 === ne.mouseInteraction) return () => {};
              const Ye = !0 === ne.mouseInteraction || void 0 === ne.mouseInteraction ? {} : ne.mouseInteraction,
                Ke = [];
              let ie = null;
              return Object.keys(re).filter((ee => Number.isNaN(Number(ee)) && !ee.endsWith("_Departed") && !1 !== Ye[ee])).forEach((ee => {
                let ne = cQ(ee);
                const Ye = (ee => je => {
                  const ne = Ij(je);
                  if (mj(ne, ae, Re, !0)) return;
                  let Ye = null,
                    Ke = ee;
                  if ("pointerType" in je) {
                    switch (je.pointerType) {
                      case "mouse":
                        Ye = oe.Mouse;
                        break;
                      case "touch":
                        Ye = oe.Touch;
                        break;
                      case "pen":
                        Ye = oe.Pen
                    }
                    Ye === oe.Touch && (re[ee] === re.MouseDown ? Ke = "TouchStart" : re[ee] === re.MouseUp && (Ke = "TouchEnd"))
                  } else vj(je) && (Ye = oe.Touch);
                  null !== Ye ? (ie = Ye, (Ke.startsWith("Touch") && Ye === oe.Touch || Ke.startsWith("Mouse") && Ye === oe.Mouse) && (Ye = null)) : re[ee] === re.Click && (Ye = ie, ie = null);
                  const Ae = vj(je) ? je.changedTouches[0] : je;
                  if (!Ae) return;
                  const we = Me.getId(ne),
                    {
                      clientX: fe,
                      clientY: Ne
                    } = Ae;
                  Cj(Qe)(le({
                    type: re[Ke],
                    id: we,
                    x: fe,
                    y: Ne
                  }, null !== Ye && {
                    pointerType: Ye
                  }))
                })(ee);
                if (window.PointerEvent) switch (re[ee]) {
                  case re.MouseDown:
                  case re.MouseUp:
                    ne = ne.replace("mouse", "pointer");
                    break;
                  case re.TouchStart:
                  case re.TouchEnd:
                    return
                }
                Ke.push(aj(ne, Ye, je))
              })), Cj((() => {
                Ke.forEach((ee => ee()))
              }))
            }(ee))), Ke("scroll", (() => sj(ee))), Ke("viewportResize", (() => function(ee, Qe) {
              let {
                viewportResizeCb: je
              } = ee, {
                win: le
              } = Qe, Me = -1, ae = -1;
              return aj("resize", Cj(Kj(Cj((() => {
                const ee = fj(),
                  Qe = Nj();
                Me === ee && ae === Qe || (je({
                  width: Number(Qe),
                  height: Number(ee)
                }), Me = ee, ae = Qe)
              })), 200)), le)
            }(ee, {
              win: je
            }))), Ke("input", (() => function(ee) {
              let {
                inputCb: Qe,
                doc: je,
                mirror: Me,
                blockClass: ae,
                blockSelector: Re,
                ignoreClass: ne,
                ignoreSelector: Ye,
                maskInputOptions: re,
                maskInputFn: oe,
                sampling: Ke,
                userTriggeredOnInput: ie
              } = ee;

              function Ae(ee) {
                let Qe = Ij(ee);
                const le = ee.isTrusted,
                  Me = je.defaultView;
                if (Qe && Me && !(Qe instanceof Me.HTMLElement)) return;
                const Ke = Qe && Qe.tagName;
                if (Qe && "OPTION" === Ke && (Qe = te.parentElement(Qe)), !Qe || !Ke || 0 > dj.indexOf(Ke) || mj(Qe, ae, Re, !0)) return;
                if (Qe.classList.contains(ne) || Ye && Qe.matches(Ye)) return;
                let Ae = Qe.value,
                  fe = !1;
                const Ne = GQ(Qe) || "";
                "radio" === Ne || "checkbox" === Ne ? fe = Qe.checked : (re[Ke.toLowerCase()] || re[Ne]) && (Ae = pQ({
                  element: Qe,
                  maskInputOptions: re,
                  tagName: Ke,
                  type: Ne,
                  value: Ae,
                  maskInputFn: oe
                })), we(Qe, ie ? {
                  text: Ae,
                  isChecked: fe,
                  userTriggered: le
                } : {
                  text: Ae,
                  isChecked: fe
                });
                const Pe = Qe.name;
                "radio" === Ne && Pe && fe && je.querySelectorAll(`input[type="radio"][name="${Pe}"]`).forEach((ee => {
                  if (ee !== Qe) {
                    const Qe = ee.value;
                    we(ee, ie ? {
                      text: Qe,
                      isChecked: !fe,
                      userTriggered: !1
                    } : {
                      text: Qe,
                      isChecked: !fe
                    })
                  }
                }))
              }

              function we(ee, je) {
                const ae = kj.get(ee);
                if (!ae || ae.text !== je.text || ae.isChecked !== je.isChecked) {
                  kj.set(ee, je);
                  const ae = Me.getId(ee);
                  Cj(Qe)(le(le({}, je), {}, {
                    id: ae
                  }))
                }
              }
              const fe = ("last" === Ke.input ? ["change"] : ["input", "change"]).map((ee => aj(ee, Cj(Ae), je))),
                Ne = je.defaultView;
              if (!Ne) return () => {
                fe.forEach((ee => ee()))
              };
              const Pe = Ne.Object.getOwnPropertyDescriptor(Ne.HTMLInputElement.prototype, "value");
              return Pe && Pe.set && fe.push(...[
                [Ne.HTMLInputElement.prototype, "value"],
                [Ne.HTMLInputElement.prototype, "checked"],
                [Ne.HTMLSelectElement.prototype, "value"],
                [Ne.HTMLTextAreaElement.prototype, "value"],
                [Ne.HTMLSelectElement.prototype, "selectedIndex"],
                [Ne.HTMLOptionElement.prototype, "selected"]
              ].map((ee => ij(ee[0], ee[1], {
                set() {
                  Cj(Ae)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Ne)))), Cj((() => {
                Yj(fe)
              }))
            }(ee))), Ke("mediaInteraction", (() => function(ee) {
              let {
                mediaInteractionCb: Qe,
                blockClass: je,
                blockSelector: le,
                mirror: Me,
                sampling: ae,
                doc: Re
              } = ee;
              const ne = Cj((ee => Kj(Cj((ae => {
                  const Re = Ij(ae);
                  if (!Re || mj(Re, je, le, !0)) return;
                  const {
                    currentTime: ne,
                    volume: Ye,
                    muted: re,
                    playbackRate: oe,
                    loop: Ke
                  } = Re;
                  Qe({
                    type: ee,
                    id: Me.getId(Re),
                    currentTime: ne,
                    volume: Ye,
                    muted: re,
                    playbackRate: oe,
                    loop: Ke
                  })
                })), ae.media || 500))),
                Ye = [aj("play", ne(ie.Play), Re), aj("pause", ne(ie.Pause), Re), aj("seeked", ne(ie.Seeked), Re), aj("volumechange", ne(ie.VolumeChange), Re), aj("ratechange", ne(ie.RateChange), Re)];
              return Cj((() => {
                Ye.forEach((ee => ee()))
              }))
            }(ee))), ee.recordDOM) {
            const Qe = function(ee) {
              const Qe = new Map,
                je = new Set;
              let le = !0;
              const Me = ee => {
                  if (le) try {
                    ee()
                  } catch (ee) {}
                },
                ae = ee => {
                  var je;
                  const le = Qe.get(ee);
                  if (le) {
                    for (; null === (je = le[0]) || void 0 === je ? void 0 : je.ready;) {
                      const ee = le.shift();
                      (null == ee ? void 0 : ee.emit) && Me(ee.emit)
                    }
                    0 === le.length && Qe.delete(ee)
                  }
                };
              return {
                queueMutation(ee, je) {
                  if (!ee) return void Me(je);
                  const le = Qe.get(ee);
                  le ? (le.push({
                    emit: je,
                    ready: !0
                  }), ae(ee)) : Me(je)
                },
                queuePendingMutation(Re, ne, Ye) {
                  if (!le) return () => {};
                  let re = Qe.get(Re);
                  re || (re = [], Qe.set(Re, re));
                  const oe = {
                    emit: ne,
                    ready: !1
                  };
                  re.push(oe);
                  let Ke, ie = !1,
                    Ae = !1;
                  const we = () => {
                    ie || Ae || (ie = !0, void 0 !== Ke && je.delete(Ke), oe.ready = !0, oe.emit = void 0, ae(Re))
                  };
                  try {
                    Ke = ee.setTimeout(we, 5e3), ie || Ae ? ee.clearTimeout(Ke) : je.add(Ke)
                  } catch (ee) {
                    we()
                  }
                  return Qe => {
                    !Ae && le && (Ae = !0, void 0 !== Ke && (ee.clearTimeout(Ke), je.delete(Ke)), ie ? Qe && Me(Ye) : (oe.ready = !0, Qe || (oe.emit = void 0), ae(Re)))
                  }
                },
                reset() {
                  le = !1, je.forEach((Qe => ee.clearTimeout(Qe))), je.clear(), Qe.clear()
                }
              }
            }(je);
            Re.push(Qe.reset), Ke("styleSheet", (() => function(ee, Qe) {
              let {
                styleSheetRuleCb: je,
                mirror: le,
                stylesheetManager: Me
              } = ee, {
                win: ae,
                mutationQueue: Re
              } = Qe;
              if (!ae.CSSStyleSheet || !ae.CSSStyleSheet.prototype) return () => {};
              const ne = ae.CSSStyleSheet.prototype.insertRule;
              ae.CSSStyleSheet.prototype.insertRule = new Proxy(ne, {
                apply: Cj(((ee, Qe, ae) => {
                  const [ne] = ae, Ye = ee.apply(Qe, ae);
                  Me.onCssomSheetMutation(Qe);
                  const {
                    id: re,
                    styleId: oe
                  } = Xj(Qe, le, Me.styleMirror);
                  return (re && -1 !== re || oe && -1 !== oe) && Re.queueMutation(Qe, (() => je({
                    id: re,
                    styleId: oe,
                    adds: [{
                      rule: ne,
                      index: Ye
                    }]
                  }))), Ye
                }), "host")
              }), ae.CSSStyleSheet.prototype.addRule = function(ee, Qe) {
                let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return ae.CSSStyleSheet.prototype.insertRule.apply(this, [`${ee} { ${Qe} }`, je])
              };
              const Ye = ae.CSSStyleSheet.prototype.deleteRule;
              let re, oe;
              ae.CSSStyleSheet.prototype.deleteRule = new Proxy(Ye, {
                apply: Cj(((ee, Qe, ae) => {
                  const [ne] = ae, Ye = ee.apply(Qe, ae);
                  Me.onCssomSheetMutation(Qe);
                  const {
                    id: re,
                    styleId: oe
                  } = Xj(Qe, le, Me.styleMirror);
                  return (re && -1 !== re || oe && -1 !== oe) && Re.queueMutation(Qe, (() => je({
                    id: re,
                    styleId: oe,
                    removes: [{
                      index: ne
                    }]
                  }))), Ye
                }), "host")
              }), ae.CSSStyleSheet.prototype.removeRule = function(ee) {
                return ae.CSSStyleSheet.prototype.deleteRule.apply(this, [ee])
              }, ae.CSSStyleSheet.prototype.replace && (re = ae.CSSStyleSheet.prototype.replace, ae.CSSStyleSheet.prototype.replace = new Proxy(re, {
                apply: Cj(((ee, Qe, ae) => {
                  const [ne] = ae, Ye = ee.apply(Qe, ae);
                  try {
                    const ee = null == Ye ? void 0 : Ye.then;
                    if (Qe.ownerNode || !Ye || "function" != typeof ee) return Ye;
                    Me.onCssomSheetMutation(Qe);
                    const {
                      id: ae,
                      styleId: re
                    } = Xj(Qe, le, Me.styleMirror);
                    if (!(ae && -1 !== ae || re && -1 !== re)) return Ye;
                    const oe = Re.queuePendingMutation(Qe, (() => je({
                      id: ae,
                      styleId: re,
                      replace: ne
                    })), (() => {
                      const ee = KQ(Qe);
                      null !== ee && je({
                        id: ae,
                        styleId: re,
                        replace: ee
                      })
                    }));
                    try {
                      ee.call(Ye, (() => oe(!0)), (() => oe(!1)))
                    } catch (je) {
                      oe(!1)
                    }
                  } catch (je) {}
                  return Ye
                }), "host")
              })), ae.CSSStyleSheet.prototype.replaceSync && (oe = ae.CSSStyleSheet.prototype.replaceSync, ae.CSSStyleSheet.prototype.replaceSync = new Proxy(oe, {
                apply: Cj(((ee, Qe, ae) => {
                  const [ne] = ae, Ye = ee.apply(Qe, ae);
                  Me.onCssomSheetMutation(Qe);
                  const {
                    id: re,
                    styleId: oe
                  } = Xj(Qe, le, Me.styleMirror);
                  return (re && -1 !== re || oe && -1 !== oe) && Re.queueMutation(Qe, (() => je({
                    id: re,
                    styleId: oe,
                    replaceSync: ne
                  }))), Ye
                }), "host")
              }));
              const Ke = {};
              Zj("CSSGroupingRule") ? Ke.CSSGroupingRule = ae.CSSGroupingRule : (Zj("CSSMediaRule") && (Ke.CSSMediaRule = ae.CSSMediaRule), Zj("CSSConditionRule") && (Ke.CSSConditionRule = ae.CSSConditionRule), Zj("CSSSupportsRule") && (Ke.CSSSupportsRule = ae.CSSSupportsRule));
              const ie = {};
              return Object.entries(Ke).forEach((ee => {
                let [Qe, ae] = ee;
                ie[Qe] = {
                  insertRule: ae.prototype.insertRule,
                  deleteRule: ae.prototype.deleteRule
                }, ae.prototype.insertRule = new Proxy(ie[Qe].insertRule, {
                  apply: Cj(((ee, Qe, ae) => {
                    const [ne] = ae, Ye = ee.apply(Qe, ae);
                    Me.onCssomSheetMutation(Qe.parentStyleSheet);
                    const {
                      id: re,
                      styleId: oe
                    } = Xj(Qe.parentStyleSheet, le, Me.styleMirror);
                    if (Qe.parentStyleSheet && (re && -1 !== re || oe && -1 !== oe)) {
                      const ee = [...Oj(Qe), Ye];
                      Re.queueMutation(Qe.parentStyleSheet, (() => je({
                        id: re,
                        styleId: oe,
                        adds: [{
                          rule: ne,
                          index: ee
                        }]
                      })))
                    }
                    return Ye
                  }), "host")
                }), ae.prototype.deleteRule = new Proxy(ie[Qe].deleteRule, {
                  apply: Cj(((ee, Qe, ae) => {
                    const [ne] = ae, Ye = ee.apply(Qe, ae);
                    Me.onCssomSheetMutation(Qe.parentStyleSheet);
                    const {
                      id: re,
                      styleId: oe
                    } = Xj(Qe.parentStyleSheet, le, Me.styleMirror);
                    if (Qe.parentStyleSheet && (re && -1 !== re || oe && -1 !== oe)) {
                      const ee = [...Oj(Qe), ne];
                      Re.queueMutation(Qe.parentStyleSheet, (() => je({
                        id: re,
                        styleId: oe,
                        removes: [{
                          index: ee
                        }]
                      })))
                    }
                    return Ye
                  }), "host")
                })
              })), Cj((() => {
                ae.CSSStyleSheet.prototype.insertRule = ne, ae.CSSStyleSheet.prototype.deleteRule = Ye, re && (ae.CSSStyleSheet.prototype.replace = re), oe && (ae.CSSStyleSheet.prototype.replaceSync = oe), Object.entries(Ke).forEach((ee => {
                  let [Qe, je] = ee;
                  je.prototype.insertRule = ie[Qe].insertRule, je.prototype.deleteRule = ie[Qe].deleteRule
                }))
              }))
            }(ee, {
              win: je,
              mutationQueue: Qe
            }))), Ke("adoptedStyleSheet", (() => xj(ee, ee.doc))), Ke("styleDeclaration", (() => function(ee, Qe) {
              let {
                styleDeclarationCb: je,
                mirror: le,
                ignoreCSSAttributes: Me,
                stylesheetManager: ae
              } = ee, {
                win: Re,
                mutationQueue: ne
              } = Qe;
              const Ye = Re.CSSStyleDeclaration.prototype.setProperty;
              Re.CSSStyleDeclaration.prototype.setProperty = new Proxy(Ye, {
                apply: Cj(((ee, Qe, Re) => {
                  var Ye;
                  const [re, oe, Ke] = Re, ie = ee.apply(Qe, Re);
                  if (Me.has(re)) return ie;
                  const Ae = null === (Ye = Qe.parentRule) || void 0 === Ye ? void 0 : Ye.parentStyleSheet;
                  ae.onCssomSheetMutation(Ae);
                  const {
                    id: we,
                    styleId: fe
                  } = Xj(Ae, le, ae.styleMirror);
                  if (we && -1 !== we || fe && -1 !== fe) {
                    const ee = Oj(Qe.parentRule);
                    ne.queueMutation(Ae, (() => je({
                      id: we,
                      styleId: fe,
                      set: {
                        property: re,
                        value: oe,
                        priority: Ke
                      },
                      index: ee
                    })))
                  }
                  return ie
                }), "host")
              });
              const re = Re.CSSStyleDeclaration.prototype.removeProperty;
              return Re.CSSStyleDeclaration.prototype.removeProperty = new Proxy(re, {
                apply: Cj(((ee, Qe, Re) => {
                  var Ye;
                  const [re] = Re, oe = ee.apply(Qe, Re);
                  if (Me.has(re)) return oe;
                  const Ke = null === (Ye = Qe.parentRule) || void 0 === Ye ? void 0 : Ye.parentStyleSheet;
                  ae.onCssomSheetMutation(Ke);
                  const {
                    id: ie,
                    styleId: Ae
                  } = Xj(Ke, le, ae.styleMirror);
                  if (ie && -1 !== ie || Ae && -1 !== Ae) {
                    const ee = Oj(Qe.parentRule);
                    ne.queueMutation(Ke, (() => je({
                      id: ie,
                      styleId: Ae,
                      remove: {
                        property: re
                      },
                      index: ee
                    })))
                  }
                  return oe
                }), "host")
              }), Cj((() => {
                Re.CSSStyleDeclaration.prototype.setProperty = Ye, Re.CSSStyleDeclaration.prototype.removeProperty = re
              }))
            }(ee, {
              win: je,
              mutationQueue: Qe
            }))), ee.collectFonts && Ke("font", (() => function(ee) {
              let {
                fontCb: Qe,
                doc: je
              } = ee;
              const le = je.defaultView;
              if (!le) return () => {};
              const Me = [],
                ae = new WeakMap,
                Re = le.FontFace;
              le.FontFace = function(ee, Qe, je) {
                const le = new Re(ee, Qe, je);
                return ae.set(le, {
                  family: ee,
                  buffer: "string" != typeof Qe,
                  descriptors: je,
                  fontSource: "string" == typeof Qe ? Qe : JSON.stringify(Array.from(new Uint8Array(Qe)))
                }), le
              };
              const ne = ge(je.fonts, "add", (function(ee) {
                return function(je) {
                  return setTimeout(Cj((() => {
                    const ee = ae.get(je);
                    ee && (Qe(ee), ae.delete(je))
                  })), 0), ee.apply(this, [je])
                }
              }));
              return Me.push((() => {
                le.FontFace = Re
              })), Me.push(ne), Cj((() => {
                Me.forEach((ee => ee()))
              }))
            }(ee)))
          }
          Ke("selection", (() => function(ee) {
            const {
              doc: Qe,
              mirror: je,
              blockClass: le,
              blockSelector: Me,
              selectionCb: ae
            } = ee;
            let Re = !0;
            const ne = Cj((() => {
              const ee = Qe.getSelection();
              if (!ee || Re && (null == ee ? void 0 : ee.isCollapsed)) return;
              Re = ee.isCollapsed || !1;
              const ne = [],
                Ye = ee.rangeCount || 0;
              for (let Qe = 0; Ye > Qe; Qe++) {
                const {
                  startContainer: ae,
                  startOffset: Re,
                  endContainer: Ye,
                  endOffset: re
                } = ee.getRangeAt(Qe);
                mj(ae, le, Me, !0) || mj(Ye, le, Me, !0) || ne.push({
                  start: je.getId(ae),
                  startOffset: Re,
                  end: je.getId(Ye),
                  endOffset: re
                })
              }
              ae({
                tN: ne
              })
            }));
            return ne(), aj("selectionchange", ne)
          }(ee))), Ke("customElement", (() => function(ee) {
            let {
              doc: Qe,
              customElementCb: je
            } = ee;
            const le = Qe.defaultView;
            return le && le.customElements ? ge(le.customElements, "define", (function(ee) {
              return function(Qe, le, Me) {
                try {
                  je({
                    define: {
                      name: Qe
                    }
                  })
                } catch (ee) {
                  console.warn(`Custom element callback failed for ${Qe}`)
                }
                return ee.apply(this, [Qe, le, Me])
              }
            })) : () => {}
          }(ee)));
          for (const Qe of ee.plugins) Ke(`plugin:${Qe.name}`, (() => Qe.observer(Qe.callback, je, Qe.options)))
        } catch (ee) {
          try {
            ne()
          } catch (ee) {}
          throw ee
        }
        return ne
      }

      function uj(ee) {
        return void 0 !== window[ee]
      }

      function Zj(ee) {
        return Boolean(void 0 !== window[ee] && window[ee].prototype && "insertRule" in window[ee].prototype && "deleteRule" in window[ee].prototype)
      }
      var Dj = class {
          constructor(ee) {
            MQ(this, "generateIdFn", void 0), MQ(this, "iframeRemoteIdToLocalIdMap", new WeakMap), MQ(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ee
          }
          getId(ee, Qe, je, le) {
            if (0 > Qe) return Qe;
            const Me = je || this.getRemoteIdToLocalIdMap(ee),
              ae = le || this.getLocalIdToRemoteIdMap(ee);
            let Re = Me.get(Qe);
            return void 0 === Re && (Re = this.generateIdFn(), Me.set(Qe, Re), ae.set(Re, Qe)), Re
          }
          getIds(ee, Qe) {
            const je = this.getRemoteIdToLocalIdMap(ee),
              le = this.getLocalIdToRemoteIdMap(ee);
            return Qe.map((Qe => this.getId(ee, Qe, je, le)))
          }
          getRemoteId(ee, Qe, je) {
            var le;
            return "number" != typeof Qe || 0 > Qe ? Qe : null !== (le = (je || this.getLocalIdToRemoteIdMap(ee)).get(Qe)) && void 0 !== le ? le : -1
          }
          getRemoteIds(ee, Qe) {
            const je = this.getLocalIdToRemoteIdMap(ee);
            return Qe.map((Qe => this.getRemoteId(ee, Qe, je)))
          }
          reset(ee) {
            if (!ee) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ee), this.iframeLocalIdToRemoteIdMap.delete(ee)
          }
          getRemoteIdToLocalIdMap(ee) {
            let Qe = this.iframeRemoteIdToLocalIdMap.get(ee);
            return Qe || (Qe = new Map, this.iframeRemoteIdToLocalIdMap.set(ee, Qe)), Qe
          }
          getLocalIdToRemoteIdMap(ee) {
            let Qe = this.iframeLocalIdToRemoteIdMap.get(ee);
            return Qe || (Qe = new Map, this.iframeLocalIdToRemoteIdMap.set(ee, Qe)), Qe
          }
        },
        el = class {
          constructor(ee) {
            MQ(this, "iframes", new WeakMap), MQ(this, "crossOriginIframeMap", new WeakMap), MQ(this, "crossOriginIframeMirror", new Dj(WQ)), MQ(this, "crossOriginIframeStyleMirror", void 0), MQ(this, "crossOriginIframeRootIdMap", new WeakMap), MQ(this, "mirror", void 0), MQ(this, "mutationCb", void 0), MQ(this, "wrappedEmit", void 0), MQ(this, "loadListener", void 0), MQ(this, "pageHideListener", void 0), MQ(this, "stylesheetManager", void 0), MQ(this, "recordCrossOriginIframes", void 0), MQ(this, "messageHandler", void 0), MQ(this, "nestedIframeListeners", new Map), MQ(this, "attachedWindows", new WeakMap), MQ(this, "attachedDocuments", new WeakMap), MQ(this, "attachedIframes", new Map), MQ(this, "loadListenerDisposers", new WeakMap), MQ(this, "iframeElementsById", new Map), MQ(this, "pageHideHandlers", new WeakMap), this.mutationCb = ee.mutationCb, this.wrappedEmit = ee.wrappedEmit, this.stylesheetManager = ee.stylesheetManager, this.recordCrossOriginIframes = ee.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Dj(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ee.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ee) {
            this.iframes.set(ee, !0), ee.contentWindow && this.crossOriginIframeMap.set(ee.contentWindow, ee)
          }
          registerLoadListenerDisposer(ee, Qe) {
            let je = this.loadListenerDisposers.get(ee);
            je || (je = new Set, this.loadListenerDisposers.set(ee, je)), je.add(Qe);
            const le = this.mirror.getId(ee); - 1 !== le && this.iframeElementsById.set(le, ee)
          }
          getIframeElementById(ee) {
            var Qe, je, le;
            return null !== (Qe = null !== (je = null === (le = this.attachedIframes.get(ee)) || void 0 === le ? void 0 : le.element) && void 0 !== je ? je : this.iframeElementsById.get(ee)) && void 0 !== Qe ? Qe : null
          }
          forgetIframeId(ee) {
            this.attachedIframes.delete(ee), this.iframeElementsById.delete(ee)
          }
          disposeLoadListeners(ee) {
            const Qe = this.loadListenerDisposers.get(ee);
            Qe && (Qe.forEach((ee => nj(ee))), this.loadListenerDisposers.delete(ee))
          }
          removePageHideListener(ee) {
            const Qe = this.pageHideHandlers.get(ee);
            Qe && (Qe.forEach((ee => {
              let {
                win: Qe,
                handler: je
              } = ee;
              Rj(Qe, "pagehide", je)
            })), this.pageHideHandlers.delete(ee))
          }
          addLoadListener(ee) {
            this.loadListener = ee
          }
          addPageHideListener(ee) {
            this.pageHideListener = ee
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(ee, Qe) {
            const je = this.mirror.getId(ee);
            return this.attachedIframes.set(je, {
              element: ee,
              content: Qe
            }), je
          }
          attachIframe(ee, Qe) {
            var je;
            const le = this.trackIframeContent(ee, Qe);
            if (ee.contentDocument) {
              let Qe = this.attachedDocuments.get(ee);
              Qe || (Qe = new Set, this.attachedDocuments.set(ee, Qe)), Qe.add(ee.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: le,
                nextId: null,
                node: Qe
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Me = ee.contentWindow;
            if (this.recordCrossOriginIframes && Me && !this.nestedIframeListeners.has(Me)) {
              const Qe = this.handleMessage.bind(this);
              nj((() => {
                Me.addEventListener("message", Qe), this.nestedIframeListeners.set(Me, Qe);
                let je = this.attachedWindows.get(ee);
                je || (je = new Set, this.attachedWindows.set(ee, je)), je.add(Me)
              }))
            }
            nj((() => {
              const Qe = ee.contentWindow;
              if (!Qe) return;
              let je = this.pageHideHandlers.get(ee);
              if (je)
                for (const ee of je)
                  if (ee.win === Qe) return;
              const le = () => {
                var Qe;
                null === (Qe = this.pageHideListener) || void 0 === Qe || Qe.call(this, ee), ee.contentDocument && this.mirror.removeNodeFromMap(ee.contentDocument)
              };
              Qe.addEventListener("pagehide", le), je || (je = new Set, this.pageHideHandlers.set(ee, je)), je.add({
                win: Qe,
                handler: le
              })
            })), null === (je = this.loadListener) || void 0 === je || je.call(this, ee), ee.contentDocument && ee.contentDocument.adoptedStyleSheets && ee.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ee.contentDocument.adoptedStyleSheets, this.mirror.getId(ee.contentDocument))
          }
          handleMessage(ee) {
            const Qe = ee;
            if ("rrweb" !== Qe.data.type || Qe.origin !== Qe.data.origin) return;
            if (!ee.source) return;
            const je = this.crossOriginIframeMap.get(ee.source);
            if (!je) return;
            const le = this.transformCrossOriginEvent(je, Qe.data.event);
            le && this.wrappedEmit(le, Qe.data.isCheckout)
          }
          transformCrossOriginEvent(ee, Qe) {
            switch (Qe.type) {
              case ne.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ee), this.crossOriginIframeStyleMirror.reset(ee), this.replaceIdOnNode(Qe.data.node, ee);
                const je = Qe.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ee, je), this.patchRootIdOnNode(Qe.data.node, je), this.trackIframeContent(ee, Qe.data.node), {
                  timestamp: Qe.timestamp,
                  type: ne.IncrementalSnapshot,
                  data: {
                    source: Ye.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ee),
                      nextId: null,
                      node: Qe.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case ne.Meta:
              case ne.Load:
              case ne.DomContentLoaded:
                return !1;
              case ne.Plugin:
                return Qe;
              case ne.Custom:
                return this.replaceIds(Qe.data.payload, ee, ["id", "parentId", "previousId", "nextId"]), Qe;
              case ne.IncrementalSnapshot:
                switch (Qe.data.source) {
                  case Ye.Mutation:
                    return Qe.data.adds.forEach((Qe => {
                      this.replaceIds(Qe, ee, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Qe.node, ee);
                      const je = this.crossOriginIframeRootIdMap.get(ee);
                      je && this.patchRootIdOnNode(Qe.node, je)
                    })), Qe.data.removes.forEach((Qe => {
                      this.replaceIds(Qe, ee, ["parentId", "id"])
                    })), Qe.data.attributes.forEach((Qe => {
                      this.replaceIds(Qe, ee, ["id"])
                    })), Qe.data.texts.forEach((Qe => {
                      this.replaceIds(Qe, ee, ["id"])
                    })), Qe;
                  case Ye.Drag:
                  case Ye.TouchMove:
                  case Ye.MouseMove:
                    return Qe.data.positions.forEach((Qe => {
                      this.replaceIds(Qe, ee, ["id"])
                    })), Qe;
                  case Ye.ViewportResize:
                    return !1;
                  case Ye.MediaInteraction:
                  case Ye.MouseInteraction:
                  case Ye.Scroll:
                  case Ye.CanvasMutation:
                  case Ye.Input:
                    return this.replaceIds(Qe.data, ee, ["id"]), Qe;
                  case Ye.StyleSheetRule:
                  case Ye.StyleDeclaration:
                    return this.replaceIds(Qe.data, ee, ["id"]), this.replaceStyleIds(Qe.data, ee, ["styleId"]), Qe;
                  case Ye.Font:
                    return Qe;
                  case Ye.Selection:
                    return Qe.data.tN.forEach((Qe => {
                      this.replaceIds(Qe, ee, ["start", "end"])
                    })), Qe;
                  case Ye.AdoptedStyleSheet:
                    var je;
                    return this.replaceIds(Qe.data, ee, ["id"]), this.replaceStyleIds(Qe.data, ee, ["styleIds"]), null === (je = Qe.data.styles) || void 0 === je || je.forEach((Qe => {
                      this.replaceStyleIds(Qe, ee, ["styleId"])
                    })), Qe
                }
            }
            return !1
          }
          replace(ee, Qe, je, le) {
            for (const Me of le)(Array.isArray(Qe[Me]) || "number" == typeof Qe[Me]) && (Qe[Me] = Array.isArray(Qe[Me]) ? ee.getIds(je, Qe[Me]) : ee.getId(je, Qe[Me]));
            return Qe
          }
          replaceIds(ee, Qe, je) {
            return this.replace(this.crossOriginIframeMirror, ee, Qe, je)
          }
          replaceStyleIds(ee, Qe, je) {
            return this.replace(this.crossOriginIframeStyleMirror, ee, Qe, je)
          }
          replaceIdOnNode(ee, Qe) {
            this.replaceIds(ee, Qe, ["id", "rootId"]), "childNodes" in ee && ee.childNodes.forEach((ee => {
              this.replaceIdOnNode(ee, Qe)
            }))
          }
          patchRootIdOnNode(ee, Qe) {
            ee.type === Ae.Document || ee.rootId || (ee.rootId = Qe), "childNodes" in ee && ee.childNodes.forEach((ee => {
              this.patchRootIdOnNode(ee, Qe)
            }))
          }
          removeIframeById(ee) {
            const Qe = this.attachedIframes.get(ee),
              je = (null == Qe ? void 0 : Qe.element) || this.iframeElementsById.get(ee) || this.mirror.wRe(ee);
            if (this.iframeElementsById.delete(ee), je) {
              const ee = je.contentWindow,
                Qe = this.attachedWindows.get(je);
              Qe && (Qe.forEach((ee => {
                const Qe = this.nestedIframeListeners.get(ee);
                Qe && (Rj(ee, "message", Qe), this.nestedIframeListeners.delete(ee)), this.crossOriginIframeMap.delete(ee)
              })), this.attachedWindows.delete(je)), ee && this.nestedIframeListeners.has(ee) && (Rj(ee, "message", this.nestedIframeListeners.get(ee)), this.nestedIframeListeners.delete(ee)), ee && this.crossOriginIframeMap.delete(ee), this.iframes.delete(je), this.disposeLoadListeners(je), this.removePageHideListener(je);
              const le = this.attachedDocuments.get(je);
              le && (le.forEach((ee => {
                nj((() => this.mirror.removeNodeFromMap(ee)))
              })), nj((() => bj(je, le))), this.attachedDocuments.delete(je))
            }
            Qe && this.attachedIframes.delete(ee)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ee = [];
            this.attachedIframes.forEach(((Qe, je) => {
              this.mirror.has(je) || ee.push(je)
            })), ee.forEach((ee => this.removeIframeById(ee)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ee, Qe) => {
              let {
                content: je
              } = ee;
              this.mirror.has(Qe) ? this.mutationCb({
                adds: [{
                  parentId: Qe,
                  nextId: null,
                  node: je
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Qe)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Rj(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ee, Qe) => {
              Rj(Qe, "message", ee)
            })), this.nestedIframeListeners.clear();
            const ee = new Set;
            this.iframeElementsById.forEach((Qe => ee.add(Qe))), this.attachedIframes.forEach((Qe => {
              let {
                element: je
              } = Qe;
              return ee.add(je)
            })), ee.forEach((ee => {
              this.disposeLoadListeners(ee), this.removePageHideListener(ee)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Ql = class {
          constructor(ee) {
            MQ(this, "shadowDoms", new WeakSet), MQ(this, "mutationCb", void 0), MQ(this, "scrollCb", void 0), MQ(this, "bypassOptions", void 0), MQ(this, "mirror", void 0), MQ(this, "restoreHandlers", []), this.mutationCb = ee.mutationCb, this.scrollCb = ee.scrollCb, this.bypassOptions = ee.bypassOptions, this.mirror = ee.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ee, Qe) {
            var je, Me;
            if (!nQ(ee)) return;
            if (this.shadowDoms.has(ee)) return;
            this.shadowDoms.add(ee);
            const ae = null !== (je = null === (Me = te.host(ee)) || void 0 === Me ? void 0 : Me.ownerDocument) && void 0 !== je ? je : Qe,
              {
                observer: Re,
                buffer: ne
              } = Hj(le(le({}, this.bypassOptions), {}, {
                doc: ae,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ee);
            this.restoreHandlers.push({
              doc: ae,
              handler() {
                Re.disconnect(), ne.destroy(), ne.releaseCanvasManager();
                const ee = yj.indexOf(ne); - 1 !== ee && yj.splice(ee, 1)
              }
            }), this.restoreHandlers.push({
              doc: ae,
              handler: sj(le(le({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ee,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ee.adoptedStyleSheets && ee.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ee.adoptedStyleSheets, this.mirror.getId(te.host(ee))), this.restoreHandlers.push({
                doc: ae,
                handler: xj({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ee)
              })
            }), 0)
          }
          observeAttachShadow(ee) {
            nj((() => {
              const Qe = ee.contentWindow,
                je = ee.contentDocument;
              Qe && je && this.patchAttachShadow(Qe.Element, je)
            }))
          }
          patchAttachShadow(ee, Qe) {
            const je = this;
            this.restoreHandlers.push({
              doc: Qe,
              handler: ge(ee.prototype, "attachShadow", (function(ee) {
                return function(le) {
                  const Me = ee.call(this, le),
                    ae = te.shadowRoot(this);
                  return ae && tj(this) && je.addShadowRoot(ae, Qe), Me
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ee => {
              let {
                handler: Qe
              } = ee;
              try {
                Qe()
              } catch (Qe) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ee) {
            const Qe = [];
            for (const je of this.restoreHandlers)
              if (je.doc === ee) try {
                je.handler()
              } catch (ee) {} else Qe.push(je);
            this.restoreHandlers = Qe
          }
        },
        jl = "skip-frame";

      function ll(ee) {
        if ("object" != typeof ee || null === ee) return !1;
        const {
          x: Qe,
          y: je,
          width: le,
          height: Me
        } = ee;
        return Number.isFinite(Qe) && Number.isFinite(je) && Number.isFinite(le) && Number.isFinite(Me) && le >= 0 && Me >= 0
      }
      for (var Ml = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", al = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Rl = 0; 64 > Rl; Rl++) al[Ml.charCodeAt(Rl)] = Rl;
      var nl = function(ee) {
          var Qe, je = new Uint8Array(ee),
            le = je.length,
            Me = "";
          for (Qe = 0; le > Qe; Qe += 3) Me += Ml[je[Qe] >> 2], Me += Ml[(3 & je[Qe]) << 4 | je[Qe + 1] >> 4], Me += Ml[(15 & je[Qe + 1]) << 2 | je[Qe + 2] >> 6], Me += Ml[63 & je[Qe + 2]];
          return le % 3 == 2 ? Me = Me.substring(0, Me.length - 1) + "=" : le % 3 == 1 && (Me = Me.substring(0, Me.length - 2) + "=="), Me
        },
        Yl = !1,
        rl = new Map,
        ol = (ee, Qe, je) => {
          if (!ee || !Al(ee, Qe) && "object" != typeof ee) return;
          const le = function(ee, Qe) {
            let je = rl.get(ee);
            return je || (je = new Map, rl.set(ee, je)), je.has(Qe) || je.set(Qe, []), je.get(Qe)
          }(je, ee.constructor.name);
          let Me = le.indexOf(ee);
          return -1 === Me && (Me = le.length, le.push(ee)), Me
        };

      function Kl(ee, Qe, je, le) {
        if (ee instanceof Array) return ee.map((ee => Kl(ee, Qe, je, le)));
        if (null === ee) return ee;
        if (ee instanceof Float32Array || ee instanceof Float64Array || ee instanceof Int32Array || ee instanceof Uint32Array || ee instanceof Uint8Array || ee instanceof Uint16Array || ee instanceof Int16Array || ee instanceof Int8Array || ee instanceof Uint8ClampedArray) return {
          rr_type: ee.constructor.name,
          args: [Object.values(ee)]
        };
        if (ee instanceof ArrayBuffer) return {
          rr_type: ee.constructor.name,
          base64: nl(ee)
        };
        if (ee instanceof DataView) return {
          rr_type: ee.constructor.name,
          args: [Kl(ee.buffer, Qe, je, le), ee.byteOffset, ee.byteLength]
        };
        if (ee instanceof HTMLImageElement) {
          const Qe = ee.constructor.name,
            {
              src: je
            } = ee;
          return {
            rr_type: Qe,
            src: je
          }
        }
        if (ee instanceof HTMLCanvasElement) {
          const Qe = "HTMLImageElement";
          let je;
          try {
            je = ee.toDataURL(le.type, le.quality)
          } catch (ee) {
            throw function(ee) {
              "SecurityError" === (null == ee ? void 0 : ee.name) ? Yl || (Yl = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ee)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ee)
            }(ee), ee
          }
          return {
            rr_type: Qe,
            src: je
          }
        }
        return ee instanceof ImageData ? {
          rr_type: ee.constructor.name,
          args: [Kl(ee.data, Qe, je, le), ee.width, ee.height]
        } : Al(ee, Qe) || "object" == typeof ee ? {
          rr_type: ee.constructor.name,
          index: ol(ee, Qe, je)
        } : ee
      }
      var il = (ee, Qe, je, le) => ee.map((ee => Kl(ee, Qe, je, le))),
        Al = (ee, Qe) => {
          const je = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ee => "function" == typeof Qe[ee]));
          return Boolean(je.find((je => ee instanceof Qe[je])))
        },
        wl = ["webgl", "webgl2"];

      function fl(ee) {
        return "nodeType" in ee
      }

      function Nl(ee, Qe, je, Me) {
        const ae = [];
        try {
          if (Me) {
            const Me = function(ee, Qe, je) {
              const Me = ee.GPUCanvasContext;
              if ((null == Me ? void 0 : Me.prototype) && "function" == typeof Me.prototype.configure) return ge(Me.prototype, "configure", (function(Me) {
                return function(ae) {
                  const Re = function(ee) {
                    const {
                      canvas: Qe
                    } = ee;
                    return Qe && "object" == typeof Qe ? Qe : null
                  }(this);
                  if (!Re || fl(Re) && mj(Re, Qe, je, !0)) return Me.call(this, ae);
                  fl(Re) && !("__context" in Re) && (Re.__context = "webgpu");
                  const ne = function(ee) {
                    const Qe = ee.GPUTextureUsage;
                    return Qe ? Qe.COPY_SRC | Qe.RENDER_ATTACHMENT : null
                  }(ee);
                  return Me.call(this, null !== ne && ae ? le(le({}, ae), {}, {
                    usage: "number" == typeof ae.usage ? ae.usage | ne : ne
                  }) : ae)
                }
              }))
            }(ee, Qe, je);
            Me && ae.push(Me)
          }
          const Re = ge(ee.HTMLCanvasElement.prototype, "getContext", (function(ee) {
            return function(le) {
              const ae = function(ee) {
                return "experimental-webgl" === ee ? "webgl" : ee
              }(le);
              for (var Re = arguments.length, ne = new Array(Re > 1 ? Re - 1 : 0), Ye = 1; Ye < Re; Ye++) ne[Ye - 1] = arguments[Ye];
              if (!mj(this, Qe, je, !0) && ("__context" in this || (this.__context = ae), Me && wl.includes(ae)))
                if (ne[0] && "object" == typeof ne[0]) {
                  const ee = ne[0];
                  ee.preserveDrawingBuffer || (ee.preserveDrawingBuffer = !0)
                } else ne.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ee.apply(this, [le, ...ne])
            }
          }));
          ae.push(Re)
        } catch (ee) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          ae.forEach((ee => ee()))
        }
      }

      function Pl(ee, Qe, je, le, Me, ae, Re) {
        const ne = [],
          Ye = Object.getOwnPropertyNames(ee);
        for (const re of Ye)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(re)) try {
            if ("function" != typeof ee[re]) continue;
            const Ye = ge(ee, re, (function(ee) {
              return function() {
                for (var ne = arguments.length, Ye = new Array(ne), oe = 0; oe < ne; oe++) Ye[oe] = arguments[oe];
                const Ke = ee.apply(this, Ye);
                if (ol(Ke, ae, this), this.canvas && "tagName" in this.canvas && !mj(this.canvas, le, Me, !0)) {
                  let le;
                  try {
                    le = il(Ye, ae, this, Re)
                  } catch (ee) {}
                  le && je(this.canvas, {
                    type: Qe,
                    property: re,
                    args: le
                  })
                }
                return Ke
              }
            }));
            ne.push(Ye)
          } catch (ae) {
            const Re = ij(ee, re, {
              set(ee) {
                this.canvas && "tagName" in this.canvas && !mj(this.canvas, le, Me, !0) && je(this.canvas, {
                  type: Qe,
                  property: re,
                  args: [ee],
                  setter: !0
                })
              }
            });
            ne.push(Re)
          }
        return ne
      }
      var ml = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        pl = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", ml], {
          type: "text/javascript;charset=utf-8"
        });

      function cl(ee) {
        let Qe;
        try {
          if (Qe = pl && (self.URL || self.webkitURL).createObjectURL(pl), !Qe) throw "";
          const je = new Worker(Qe, {
            name: null == ee ? void 0 : ee.name
          });
          return je.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Qe)
          })), je
        } catch (Qe) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(ml), {
            name: null == ee ? void 0 : ee.name
          })
        }
      }
      var vl = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Sl(ee) {
        for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
        console.warn(`[replay] canvas capture: ${ee}`, ...je)
      }
      var hl, Gl, Fl, gl = class {
          onFullSnapshot() {
            var ee;
            null === (ee = this.resetFrameDedup) || void 0 === ee || ee.call(this)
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
          constructor(ee) {
            MQ(this, "pendingCanvasMutations", new Map), MQ(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), MQ(this, "mirror", void 0), MQ(this, "mutationCb", void 0), MQ(this, "resetObservers", void 0), MQ(this, "frozen", !1), MQ(this, "locked", !1), MQ(this, "rafIdTimestamp", null), MQ(this, "rafIdFlush", null), MQ(this, "refCount", 0), MQ(this, "torndown", !1), MQ(this, "resetFrameDedup", null), MQ(this, "processMutation", ((ee, Qe) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ee) || this.pendingCanvasMutations.set(ee, []), this.pendingCanvasMutations.get(ee).push(Qe)
            }));
            const {
              sampling: Qe = "all",
              win: je,
              blockClass: le,
              blockSelector: Me,
              recordCanvas: ae,
              dataURLOptions: Re,
              resolutionScale: ne,
              canvasMasking: Ye
            } = ee;
            this.mutationCb = ee.mutationCb, this.mirror = ee.mirror, ae && "all" === Qe && this.initCanvasMutationObserver(je, le, Me, Re), ae && "number" == typeof Qe && this.initCanvasFPSObserver(Qe, je, le, Me, {
              dataURLOptions: Re,
              resolutionScale: ne,
              canvasMasking: Ye
            })
          }
          initCanvasFPSObserver(ee, Qe, je, le, Me) {
            var Re = this;
            if (!("OffscreenCanvas" in Qe)) return void Sl("disabled because this browser does not support OffscreenCanvas");
            const ne = "number" == typeof Me.resolutionScale && Number.isFinite(Me.resolutionScale) ? Math.min(1, Math.max(.1, Me.resolutionScale)) : 1,
              Ye = Nl(Qe, je, le, !0),
              re = new Map;
            let oe;
            try {
              oe = new cl
            } catch (ee) {
              return Sl(`disabled because the encode worker did not start. ${vl}`, ee), void Ye()
            }
            let ie = !1;
            oe.onerror = ee => {
              var Qe;
              ie = !0, Sl(`stopped because the encode worker failed. ${vl}`, ee), cancelAnimationFrame(Ne), null === (Qe = oe.terminate) || void 0 === Qe || Qe.call(oe), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              oe.postMessage({
                resetFrameDedup: !0
              })
            }, oe.onmessage = ee => {
              const {
                id: Qe
              } = ee.data;
              if (re.set(Qe, !1), !("base64" in ee.data)) return;
              const {
                base64: je,
                type: le,
                displayWidth: Me,
                displayHeight: ae
              } = ee.data;
              this.mutationCb({
                id: Qe,
                type: Ke["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Me, ae]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: je
                      }],
                      type: le
                    }]
                  }, 0, 0, Me, ae]
                }],
                displayWidth: Me,
                displayHeight: ae
              })
            };
            let Ae = !1,
              we = !1;
            const fe = 1e3 / ee;
            let Ne, Pe = 0;
            const me = ee => {
              var Ye;
              ie || (Pe && fe > ee - Pe || (Pe = ee, (() => {
                const ee = [],
                  Me = Qe => {
                    try {
                      Qe.querySelectorAll("canvas").forEach((Qe => {
                        mj(Qe, je, le, !0) || ee.push(Qe)
                      })), Qe.querySelectorAll("*").forEach((ee => {
                        ee.shadowRoot && Me(ee.shadowRoot)
                      }))
                    } catch (ee) {}
                  };
                return Me(Qe.document), ee
              })().forEach((Ye = ae((function*(ee) {
                const Qe = Re.mirror.getId(ee);
                if (-1 !== Qe && !re.get(Qe) && 0 !== ee.width && 0 !== ee.height) {
                  re.set(Qe, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ee.__context)) {
                      var je, le;
                      const Me = ee.getContext(ee.__context);
                      if (null == Me || null === (je = Me.isContextLost) || void 0 === je ? void 0 : je.call(Me)) return void re.set(Qe, !1);
                      !1 === (null == Me || null === (le = Me.getContextAttributes()) || void 0 === le ? void 0 : le.preserveDrawingBuffer) && Me.clear(Me.COLOR_BUFFER_BIT)
                    }
                    const ae = ee.clientWidth || ee.width,
                      Re = ee.clientHeight || ee.height,
                      Ye = Math.max(1, Math.round(ae * ne)),
                      Ke = Math.max(1, Math.round(Re * ne)),
                      ie = function(ee, Qe, je, le, Me, ae) {
                        if (!ee || "function" != typeof ee.regionsFn) return;
                        let Re;
                        try {
                          Re = ee.regionsFn(Qe)
                        } catch (ee) {
                          return jl
                        }
                        if (void 0 === Re) return;
                        if (!Array.isArray(Re) || !Re.every(ll)) return jl;
                        const ne = je / Me,
                          Ye = le / ae;
                        return Re.filter((ee => ee.width > 0 && ee.height > 0)).map((ee => {
                          const Qe = Math.floor(ee.x * ne),
                            je = Math.floor(ee.y * Ye);
                          return {
                            x: Qe,
                            y: je,
                            width: Math.ceil((ee.x + ee.width) * ne) - Qe,
                            height: Math.ceil((ee.y + ee.height) * Ye) - je
                          }
                        }))
                      }(Me.canvasMasking, ee, Ye, Ke, ae, Re);
                    if ("skip-frame" === ie) return Ae || (Ae = !0, Sl("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void re.set(Qe, !1);
                    const we = yield createImageBitmap(ee, 1 > ne ? {
                      resizeWidth: Ye,
                      resizeHeight: Ke,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Ye,
                      resizeHeight: Ke
                    });
                    oe.postMessage({
                      id: Qe,
                      bitmap: we,
                      width: Ye,
                      height: Ke,
                      displayWidth: ae,
                      displayHeight: Re,
                      dataURLOptions: Me.dataURLOptions,
                      maskRegions: ie
                    }, [we])
                  } catch (ee) {
                    we || (we = !0, Sl("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ee)), re.set(Qe, !1)
                  }
                }
              })), function(ee) {
                return Ye.apply(this, arguments)
              }))), Ne = requestAnimationFrame(me))
            };
            Ne = requestAnimationFrame(me), this.resetObservers = () => {
              var ee;
              Ye(), cancelAnimationFrame(Ne), null === (ee = oe.terminate) || void 0 === ee || ee.call(oe), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ee, Qe, je, le) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Me = Nl(ee, Qe, je, !1),
              ae = function(ee, Qe, je, le, Me) {
                const ae = [],
                  Re = Object.getOwnPropertyNames(Qe.CanvasRenderingContext2D.prototype);
                for (const ne of Re) try {
                  if ("function" != typeof Qe.CanvasRenderingContext2D.prototype[ne]) continue;
                  const Re = ge(Qe.CanvasRenderingContext2D.prototype, ne, (function(ae) {
                    return function() {
                      for (var Re = arguments.length, Ye = new Array(Re), re = 0; re < Re; re++) Ye[re] = arguments[re];
                      return mj(this.canvas, je, le, !0) || setTimeout((() => {
                        let je;
                        try {
                          je = il(Ye, Qe, this, Me)
                        } catch (ee) {
                          return
                        }
                        ee(this.canvas, {
                          type: Ke["2D"],
                          property: ne,
                          args: je
                        })
                      }), 0), ae.apply(this, Ye)
                    }
                  }));
                  ae.push(Re)
                } catch (Me) {
                  const Re = ij(Qe.CanvasRenderingContext2D.prototype, ne, {
                    set(Qe) {
                      mj(this.canvas, je, le, !0) || ee(this.canvas, {
                        type: Ke["2D"],
                        property: ne,
                        args: [Qe],
                        setter: !0
                      })
                    }
                  });
                  ae.push(Re)
                }
                return () => {
                  ae.forEach((ee => ee()))
                }
              }(this.processMutation.bind(this), ee, Qe, je, le),
              Re = function(ee, Qe, je, le, Me) {
                const ae = [];
                return void 0 !== Qe.WebGLRenderingContext && ae.push(...Pl(Qe.WebGLRenderingContext.prototype, Ke.WebGL, ee, je, le, Qe, Me)), void 0 !== Qe.WebGL2RenderingContext && ae.push(...Pl(Qe.WebGL2RenderingContext.prototype, Ke.WebGL2, ee, je, le, Qe, Me)), () => {
                  ae.forEach((ee => ee()))
                }
              }(this.processMutation.bind(this), ee, Qe, je, le);
            this.resetObservers = () => {
              Me(), ae(), Re()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ee = Qe => {
              this.rafStamps.latestId = Qe, this.rafIdTimestamp = requestAnimationFrame(ee)
            };
            this.rafIdTimestamp = requestAnimationFrame(ee)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ee, Qe) => {
              const je = this.mirror.getId(Qe);
              this.flushPendingCanvasMutationFor(Qe, je)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ee, Qe) {
            if (this.frozen || this.locked) return;
            const je = this.pendingCanvasMutations.get(ee);
            if (!je || -1 === Qe) return;
            const le = je.map((ee => function(ee, Qe) {
                if (null == ee) return {};
                var je, le, Me = function(ee, Qe) {
                  if (null == ee) return {};
                  var je = {};
                  for (var le in ee)
                    if ({}.hasOwnProperty.call(ee, le)) {
                      if (Qe.includes(le)) continue;
                      je[le] = ee[le]
                    } return je
                }(ee, Qe);
                if (Object.getOwnPropertySymbols) {
                  var ae = Object.getOwnPropertySymbols(ee);
                  for (le = 0; ae.length > le; le++) Qe.includes(je = ae[le]) || {}.propertyIsEnumerable.call(ee, je) && (Me[je] = ee[je])
                }
                return Me
              }(ee, Re))),
              {
                type: Me
              } = je[0];
            this.mutationCb({
              id: Qe,
              type: Me,
              commands: le
            }), this.pendingCanvasMutations.delete(ee)
          }
        },
        tl = class {
          constructor(ee) {
            var Qe;
            MQ(this, "trackedLinkElements", new WeakSet), MQ(this, "pendingDeferredSheets", new Set), MQ(this, "mutationCb", void 0), MQ(this, "adoptedStyleSheetCb", void 0), MQ(this, "maskAllElementAttributes", void 0), MQ(this, "maskAttributeFn", void 0), MQ(this, "styleMirror", new Fj), this.mutationCb = ee.mutationCb, this.adoptedStyleSheetCb = ee.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Qe = ee.maskAllElementAttributes) && void 0 !== Qe && Qe, this.maskAttributeFn = ee.maskAttributeFn
          }
          attachLinkElement(ee, Qe) {
            "_cssText" in Qe.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Qe.id,
                attributes: Qe.attributes
              }]
            }), this.trackLinkElement(ee)
          }
          beginDeferredLinkInlining(ee, Qe) {
            if (-1 === Qe || !ee.isConnected) return null;
            let je = null,
              le = null;
            try {
              le = ee.sheet, le && (je = function(ee) {
                const Qe = [];
                let je = !1,
                  le = null;
                const Me = new Map;

                function ae(ee) {
                  const Me = Qe.pop();
                  if ("group" === Me.kind) {
                    if (null === ee) {
                      for (; Qe.length > 0 && "group" === Qe[Qe.length - 1].kind;) Qe.pop();
                      return void ae(null)
                    }
                    const je = Qe[Qe.length - 1];
                    return je.parts.push(ee), void(je.index += 1)
                  }
                  if (!Me.importRule) return je = !0, void(le = ee);
                  Re(Qe[Qe.length - 1], Me.importRule, ee)
                }

                function Re(ee, Qe, je) {
                  try {
                    let Me;
                    try {
                      Me = je || rQ(Qe)
                    } catch (ee) {
                      Me = Qe.cssText
                    }
                    try {
                      var le;
                      Me && (null === (le = Qe.styleSheet) || void 0 === le ? void 0 : le.href) && (Me = zQ(Me, Qe.styleSheet.href))
                    } catch (ee) {}
                    Me && ee.parts.push(Me), ee.index += 1
                  } catch (ee) {
                    ae(null)
                  }
                }

                function ne(ee) {
                  const je = ee.rules[ee.index];
                  if ("sheet" === ee.kind && wQ(je)) {
                    const le = Me.get(je);
                    return null === le ? (ee.parts.push(je.cssText), void(ee.index += 1)) : le ? void Qe.push({
                      kind: "sheet",
                      sheet: le.sheet,
                      rules: le.rules,
                      sheetHref: le.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: je
                    }) : void Re(ee, je, null)
                  }
                  if (function(ee, je) {
                      try {
                        const le = function(ee) {
                          const Qe = ee;
                          if (!Qe.cssRules || 0 === Qe.cssRules.length) return null;
                          if (Qe.media && "string" == typeof Qe.media.mediaText) return `@media ${Qe.media.mediaText} {`;
                          if (fQ(ee)) {
                            if ("number" == typeof Qe.type && 1 !== Qe.type) return null;
                            const je = Qe.style ? Qe.style.cssText : "";
                            return `${ee.selectorText} {${je?" "+je:""}`
                          }
                          if ("containerName" in Qe) return "string" != typeof Qe.containerQuery || Qe.containerName && !NQ.test(Qe.containerName) ? null : `@container ${Qe.containerName?`${Qe.containerName} `:""}${Qe.containerQuery} {`;
                          if ("string" == typeof Qe.conditionText) {
                            let le = "";
                            try {
                              var je;
                              le = (null === (je = ee.constructor) || void 0 === je ? void 0 : je.name) || ""
                            } catch (ee) {
                              return null
                            }
                            return "" === le || "Object" === le || "CSSSupportsRule" === le ? `@supports ${Qe.conditionText} {` : null
                          }
                          return "string" == typeof Qe.name ? "keyText" in Qe.cssRules[0] ? NQ.test(Qe.name) ? `@keyframes ${Qe.name} {` : null : "" === Qe.name ? "@layer {" : PQ.test(Qe.name) ? `@layer ${Qe.name} {` : null : null
                        }(ee);
                        if (null === le) return !1;
                        const Me = je.sheetHref;
                        return Qe.push({
                          kind: "group",
                          rules: Array.from(ee.cssRules),
                          sheetHref: Me,
                          index: 0,
                          parts: [],
                          prelude: Me ? zQ(le, Me) : le,
                          fixColons: "sheet" === je.kind && fQ(ee) && ee.selectorText.includes(":")
                        }), !0
                      } catch (ee) {
                        return !1
                      }
                    }(je, ee)) return;
                  let le = je.cssText;
                  "sheet" === ee.kind && fQ(je) && je.selectorText.includes(":") && (le = AQ(le)), ee.parts.push(ee.sheetHref ? zQ(le, ee.sheetHref) : le), ee.index += 1
                }
                return function(ee) {
                  try {
                    const je = ee.rules || ee.cssRules;
                    if (!je) return !1;
                    Ve(je);
                    let le = ee.href;
                    !le && ee.ownerNode && (le = ee.ownerNode.baseURI);
                    const ae = Array.from(je);
                    return Qe.push({
                        kind: "sheet",
                        sheet: ee,
                        rules: ae,
                        sheetHref: le,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ee, Qe) {
                        const je = [{
                          sheet: Qe,
                          rules: ee,
                          index: 0
                        }];
                        for (; je.length > 0;) {
                          const Qe = je[je.length - 1];
                          if (Qe.index >= Qe.rules.length) {
                            je.pop();
                            continue
                          }
                          const le = Qe.rules[Qe.index];
                          if (Qe.index += 1, !wQ(le) || Me.has(le)) continue;
                          let ae = null;
                          try {
                            ae = le.styleSheet
                          } catch (ee) {
                            Me.set(le, null);
                            continue
                          }
                          if (ae && !je.some((ee => ee.sheet === ae))) try {
                            const ee = ae.rules || ae.cssRules;
                            if (!ee) continue;
                            Ve(ee);
                            let Qe = ae.href;
                            !Qe && ae.ownerNode && (Qe = ae.ownerNode.baseURI);
                            const Re = Array.from(ee);
                            Me.set(le, {
                              sheet: ae,
                              rules: Re,
                              sheetHref: Qe
                            }), je.push({
                              sheet: ae,
                              rules: Re,
                              index: 0
                            })
                          } catch (ee) {}
                        }
                      }(ae, ee), !0
                  } catch (ee) {
                    return !1
                  }
                }(ee) || (je = !0), {
                  advance(ee) {
                    if (je) return !0;
                    const Me = Be();
                    let Re = ee > 0 ? ee : 1;
                    try {
                      for (; !je && Re > 0;) {
                        const je = Qe[Qe.length - 1];
                        if (je.index >= je.rules.length) {
                          let Qe = null;
                          try {
                            if ("group" === je.kind) {
                              const ee = je.prelude + je.parts.join("") + "}";
                              Qe = je.fixColons ? AQ(ee) : ee
                            } else Qe = YQ(je.parts.join(""))
                          } catch (ee) {}
                          ae(Qe)
                        } else {
                          Re -= 1;
                          try {
                            ne(je)
                          } catch (ee) {
                            ae(null)
                          }
                        }
                      }
                    } catch (ee) {
                      je = !0, le = null
                    } finally {
                      Ze(Be() - Me)
                    }
                    return je
                  },
                  text: () => je ? le : null,
                  remainingRules() {
                    if (je) return 0;
                    let ee = 0;
                    for (const je of Qe) ee += je.rules.length - je.index;
                    return ee
                  }
                }
              }(le))
            } catch (ee) {}
            if (!je || !le) return QQ(), null;
            const Me = je;
            let ae = !1;
            const Re = {
              sheet: le,
              invalidate() {
                ae = !0
              }
            };
            this.pendingDeferredSheets.add(Re);
            let ne = !1;
            return {
              advance: je => {
                if (ne) return !0;
                const Ye = Be(),
                  re = Ue();
                let oe = !0;
                try {
                  if (ae) return ne = !0, QQ(), !0;
                  if (!Me.advance(je)) return oe = !1, !1;
                  ne = !0;
                  const Re = Me.text();
                  if (!ee.isConnected) return !0;
                  let Ye = null;
                  try {
                    Ye = ee.sheet
                  } catch (ee) {}
                  return Ye !== le ? (QQ(), !0) : Re ? (this.emitCssTextMutation(ee, Qe, Re), !0) : (QQ(), !0)
                } finally {
                  oe && this.pendingDeferredSheets.delete(Re), qe(Ke = Be() - Ye, null != (ie = re) ? ie : ze) || (Oe.totalMs += Ke, Ke > Oe.slowestSliceMs && (Oe.slowestSliceMs = Ke))
                }
                var Ke, ie
              },
              remainingRules: () => Me.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Re)
              }
            }
          }
          onCssomSheetMutation(ee) {
            if (ee && 0 !== this.pendingDeferredSheets.size)
              for (const Qe of this.pendingDeferredSheets) Qe.sheet === ee && (this.pendingDeferredSheets.delete(Qe), Qe.invalidate())
          }
          inlineDeferredLinkElement(ee, Qe) {
            var je;
            null === (je = this.beginDeferredLinkInlining(ee, Qe)) || void 0 === je || je.advance(1 / 0)
          }
          emitCssTextMutation(ee, Qe, je) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Qe,
                attributes: {
                  _cssText: SQ({
                    element: ee,
                    name: "_cssText",
                    value: je,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(ee) {
            this.trackedLinkElements.has(ee) || (this.trackedLinkElements.add(ee), this.trackStylesheetInLinkElement(ee))
          }
          adoptStyleSheets(ee, Qe) {
            if (0 === ee.length) return;
            const je = {
                id: Qe,
                styleIds: []
              },
              le = [];
            for (const Me of ee) {
              let ee;
              if (this.styleMirror.has(Me)) ee = this.styleMirror.getId(Me);
              else {
                const Qe = this.styleMirror.add(Me);
                ee = Qe;
                const je = Be();
                try {
                  ue((() => {
                    try {
                      const ee = Me.rules || Me.cssRules;
                      ee && Ve(ee)
                    } catch (ee) {}
                    le.push({
                      styleId: Qe,
                      rules: Array.from(Me.rules || CSSRule, ((ee, Qe) => ({
                        rule: iQ(ee, Me.href),
                        index: Qe
                      })))
                    })
                  }))
                } finally {
                  Ze(Be() - je)
                }
              }
              je.styleIds.push(ee)
            }
            le.length > 0 && (je.styles = le), this.adoptedStyleSheetCb(je)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), uQ.forEach((ee => ee.abort())), uQ.clear()
          }
          trackStylesheetInLinkElement(ee) {}
        },
        Bl = class {
          constructor() {
            MQ(this, "nodeMap", new WeakMap), MQ(this, "active", !1)
          }
          inOtherBuffer(ee, Qe) {
            const je = this.nodeMap.get(ee);
            return je && Array.from(je).some((ee => ee !== Qe))
          }
          add(ee, Qe) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ee, (this.nodeMap.get(ee) || new Set).add(Qe))
          }
          destroy() {}
        },
        zl = !1;
      try {
        if (2 !== Array.from([1], (ee => 2 * ee))[0]) {
          var Ll;
          const ee = document.createElement("iframe");
          document.body.appendChild(ee), Array.from = (null === (Ll = ee.contentWindow) || void 0 === Ll ? void 0 : Ll.Array.from) || Array.from, document.body.removeChild(ee)
        }
      } catch (ee) {
        console.debug("Unable to override Array.from", ee)
      }
      var Tl = new mQ,
        Ul = new Set([Ye.Mutation, Ye.MediaInteraction, Ye.StyleSheetRule, Ye.CanvasMutation, Ye.Font, Ye.Log, Ye.StyleDeclaration, Ye.AdoptedStyleSheet]);

      function ql(ee) {
        const Qe = window;
        if ("function" == typeof Qe.requestIdleCallback) {
          const je = Qe.requestIdleCallback(ee, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ee;
              return null === (ee = Qe.cancelIdleCallback) || void 0 === ee ? void 0 : ee.call(Qe, je)
            }
          }
        }
        const je = setTimeout(ee, 250);
        return {
          cancel: () => clearTimeout(je)
        }
      }

      function Jl() {
        let ee, Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          je = !1,
          Me = !1;
        const {
          emit: ae,
          checkoutEveryNms: Re,
          checkoutEveryNth: re,
          blockClass: oe = "rr-block",
          blockSelector: Ke = null,
          ignoreClass: ie = "rr-ignore",
          ignoreSelector: Ae = null,
          maskTextClass: we = "rr-mask",
          maskTextSelector: fe = null,
          inlineStylesheet: Ne = !0,
          inlineStylesheetBudgetRules: Pe,
          maskAllInputs: me,
          maskInputOptions: pe,
          slimDOMOptions: ce,
          maskInputFn: ve,
          maskTextFn: Se,
          maskAllElementAttributes: he = !1,
          maskAttributeFn: Ge,
          hooks: Fe,
          packFn: ge,
          sampling: Be = {},
          dataURLOptions: ze = {},
          canvasResolutionScale: Le,
          canvasMasking: Ue,
          mousemoveWait: qe,
          recordDOM: Je = !0,
          recordCanvas: We = !1,
          recordCrossOriginIframes: Ce = !1,
          recordAfter: ye = ("DOMContentLoaded" === Qe.recordAfter ? Qe.recordAfter : "load"),
          userTriggeredOnInput: Ie = !1,
          collectFonts: He = !1,
          inlineImages: se = !1,
          plugins: be,
          keepIframeSrcFn: de = () => !1,
          ignoreCSSAttributes: ke = new Set([]),
          attributeFilter: Oe,
          errorHandler: Ee
        } = Qe;
        ! function(ee) {
          zj = ee
        }(Ee);
        const Ve = le({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, ze),
          ue = !Ce || window.parent === window;
        let Ze = !1;
        if (!ue) try {
          window.parent.document && (Ze = !1)
        } catch (Qe) {
          Ze = !0
        }
        if (ue && !ae) throw new Error("emit function is required");
        if (!ue && !Ze) return () => {};
        void 0 !== qe && void 0 === Be.mousemove && (Be.mousemove = qe), Tl.reset();
        const De = !0 === me ? {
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
          } : void 0 !== pe ? pe : {
            password: !0
          },
          QQ = lj(void 0 !== ce && ce);
        let lQ;
        ! function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ee && !ee.NodeList.prototype.forEach && (ee.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ee && !ee.DOMTokenList.prototype.forEach && (ee.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let MQ = 0;
        const aQ = new Map;
        let RQ, nQ;
        const YQ = ee => {
          for (const Qe of be || []) Qe.eventProcessor && (ee = Qe.eventProcessor(ee));
          return ge && !Ze && (ee = ge(ee)), ee
        };
        hl = (ee, Qe) => {
          var je;
          const le = ee;
          if (le.timestamp = Aj(), !(null === (je = yj[0]) || void 0 === je ? void 0 : je.isFrozen()) || le.type === ne.FullSnapshot || le.type === ne.IncrementalSnapshot && Ul.has(le.data.source) || yj.forEach((ee => ee.unfreeze())), ue) null == ae || ae(YQ(le), Qe);
          else if (Ze) {
            const ee = {
              type: "rrweb",
              event: YQ(le),
              origin: window.location.origin,
              isCheckout: Qe
            };
            window.parent.postMessage(ee, "*")
          }
          if (le.type === ne.FullSnapshot) lQ = le, MQ = 0;
          else if (le.type === ne.IncrementalSnapshot) {
            if (le.data.source === Ye.Mutation && le.data.isAttachIframe) return;
            MQ++, (re && MQ >= re || Re && le.timestamp - lQ.timestamp > Re) && Gl(!0)
          }
        };
        const rQ = ee => {
            if (ee.removes && ee.removes.length > 0) {
              const Qe = ee.adds.length > 0 ? new Set(ee.adds.map((ee => ee.node.id))) : null,
                je = new Set;
              if (ee.adds.length > 0)
                for (const le of ee.adds) {
                  const ee = Tl.wRe(le.node.id);
                  ee && "IFRAME" === ee.nodeName && je.add(ee)
                }
              ee.removes.forEach((ee => {
                let {
                  id: le
                } = ee;
                if (Qe && Qe.has(le)) return;
                const Me = AQ.getIframeElementById(le);
                Me && je.has(Me) ? AQ.forgetIframeId(le) : (null == RQ || RQ(le), AQ.removeIframeById(le))
              })), null == nQ || nQ(), AQ.cleanupDetachedIframes()
            }
            hl({
              type: ne.IncrementalSnapshot,
              data: le({
                source: Ye.Mutation
              }, ee)
            })
          },
          oQ = ee => hl({
            type: ne.IncrementalSnapshot,
            data: le({
              source: Ye.Scroll
            }, ee)
          }),
          KQ = ee => hl({
            type: ne.IncrementalSnapshot,
            data: le({
              source: Ye.CanvasMutation
            }, ee)
          }),
          iQ = new tl({
            mutationCb: rQ,
            adoptedStyleSheetCb: ee => hl({
              type: ne.IncrementalSnapshot,
              data: le({
                source: Ye.AdoptedStyleSheet
              }, ee)
            }),
            maskAllElementAttributes: he,
            maskAttributeFn: Ge
          }),
          AQ = new el({
            mirror: Tl,
            mutationCb: rQ,
            stylesheetManager: iQ,
            recordCrossOriginIframes: Ce,
            wrappedEmit: hl
          });
        for (const le of be || []) le.getMirror && le.getMirror({
          nodeMirror: Tl,
          crossOriginIframeMirror: AQ.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: AQ.crossOriginIframeStyleMirror
        });
        const wQ = new Bl,
          fQ = null == Ue ? void 0 : Ue.configured;
        Fl = new gl({
          recordCanvas: We,
          mutationCb: KQ,
          win: window,
          blockClass: oe,
          blockSelector: Ke,
          mirror: Tl,
          sampling: Be.canvas,
          dataURLOptions: Ve,
          resolutionScale: Le,
          canvasMasking: Ue
        });
        const NQ = new Ql({
          mutationCb: rQ,
          scrollCb: oQ,
          bypassOptions: {
            blockClass: oe,
            blockSelector: Ke,
            maskTextClass: we,
            maskTextSelector: fe,
            inlineStylesheet: Ne,
            maskInputOptions: De,
            dataURLOptions: Ve,
            maskTextFn: Se,
            maskInputFn: ve,
            maskAllElementAttributes: he,
            maskAttributeFn: Ge,
            recordCanvas: We,
            canvasMaskingConfigured: fQ,
            inlineImages: se,
            sampling: Be,
            slimDOMOptions: QQ,
            iframeManager: AQ,
            stylesheetManager: iQ,
            canvasManager: Fl,
            keepIframeSrcFn: de,
            processedNodeManager: wQ,
            attributeFilter: Oe
          },
          mirror: Tl
        });
        Gl = function() {
          let Qe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Je) {
            Xe(Pe);
            try {
              if (hl({
                  type: ne.Meta,
                  data: {
                    href: window.location.href,
                    width: Nj(),
                    height: fj()
                  }
                }, Qe), je) return;
              null == ee || ee.cancel(), ee = void 0, iQ.reset(), NQ.init(), yj.forEach((ee => ee.lock()));
              let le = null,
                Me = [];
              try {
                le = function(ee, Qe) {
                  const {
                    mirror: je = new mQ,
                    blockClass: le = "rr-block",
                    blockSelector: Me = null,
                    maskTextClass: ae = "rr-mask",
                    maskTextSelector: Re = null,
                    inlineStylesheet: ne = !0,
                    inlineImages: Ye = !1,
                    recordCanvas: re = !1,
                    canvasMaskingConfigured: oe,
                    maskAllInputs: Ke = !1,
                    maskTextFn: ie,
                    maskInputFn: Ae,
                    maskAllElementAttributes: we = !1,
                    maskAttributeFn: fe,
                    slimDOM: Ne = !1,
                    dataURLOptions: Pe,
                    preserveWhiteSpace: me,
                    onSerialize: pe,
                    onIframeLoad: ce,
                    iframeLoadTimeout: ve,
                    onIframeListenerRegistered: Se,
                    onStylesheetLoad: he,
                    stylesheetLoadTimeout: Ge,
                    keepIframeSrcFn: Fe = () => !1,
                    maxDepth: ge,
                    inlineStylesheetBudgetRules: te
                  } = Qe || {}, Be = !0 === Ke ? {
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
                  } : !1 === Ke ? {
                    password: !0
                  } : Ke, ze = lj(Ne);
                  Xe(te);
                  try {
                    return jj(ee, {
                      doc: ee,
                      mirror: je,
                      blockClass: le,
                      blockSelector: Me,
                      maskTextClass: ae,
                      maskTextSelector: Re,
                      skipChild: !1,
                      inlineStylesheet: ne,
                      maskInputOptions: Be,
                      maskTextFn: ie,
                      maskInputFn: Ae,
                      maskAllElementAttributes: we,
                      maskAttributeFn: fe,
                      slimDOMOptions: ze,
                      dataURLOptions: Pe,
                      inlineImages: Ye,
                      recordCanvas: re,
                      canvasMaskingConfigured: oe,
                      preserveWhiteSpace: me,
                      onSerialize: pe,
                      onIframeLoad: ce,
                      iframeLoadTimeout: ve,
                      onIframeListenerRegistered: Se,
                      onStylesheetLoad: he,
                      stylesheetLoadTimeout: Ge,
                      keepIframeSrcFn: Fe,
                      newlyAddedElement: !1,
                      maxDepth: ge
                    })
                  } finally {
                    xe()
                  }
                }(document, {
                  mirror: Tl,
                  blockClass: oe,
                  blockSelector: Ke,
                  maskTextClass: we,
                  maskTextSelector: fe,
                  inlineStylesheet: Ne,
                  maskAllInputs: De,
                  inlineStylesheetBudgetRules: Pe,
                  maskTextFn: Se,
                  maskInputFn: ve,
                  maskAllElementAttributes: he,
                  maskAttributeFn: Ge,
                  slimDOM: QQ,
                  dataURLOptions: Ve,
                  recordCanvas: We,
                  canvasMaskingConfigured: fQ,
                  inlineImages: se,
                  onSerialize(ee) {
                    Sj(ee, Tl) && AQ.addIframe(ee), hj(ee, Tl) && iQ.trackLinkElement(ee), Gj(ee) && NQ.addShadowRoot(te.shadowRoot(ee), document)
                  },
                  onIframeLoad(ee, Qe) {
                    AQ.attachIframe(ee, Qe), NQ.observeAttachShadow(ee)
                  },
                  onIframeListenerRegistered(ee, Qe) {
                    AQ.registerLoadListenerDisposer(ee, Qe)
                  },
                  onStylesheetLoad(ee, Qe) {
                    iQ.attachLinkElement(ee, Qe)
                  },
                  keepIframeSrcFn: de
                })
              } finally {
                Me = eQ()
              }
              if (je) return;
              if (!le) return console.warn("Failed to snapshot the document");
              if (hl({
                  type: ne.FullSnapshot,
                  data: {
                    node: le,
                    initialOffset: wj(window)
                  }
                }, Qe), je) return;
              if (yj.forEach((ee => ee.unlock())), Fl.onFullSnapshot(), Me.length) {
                const Qe = function(ee, Qe, je) {
                  let le = !1,
                    Me = null,
                    ae = 0,
                    Re = null;
                  const ne = () => null !== Re || ee.length > ae,
                    Ye = () => {
                      const je = ee[ae];
                      ee[ae] = null, ae += 1, je && nj((() => {
                        Re = Qe.beginDeferredLinkInlining(je, Tl.getId(je))
                      }))
                    },
                    re = () => {
                      if (!Re) return;
                      const ee = Re;
                      let Qe = !0;
                      nj((() => {
                        Qe = ee.advance(200)
                      })), Qe && (Re = null)
                    },
                    oe = ee => {
                      if (Me = null, le) return;
                      let Qe = 0;
                      do {
                        try {
                          Re || Ye(), re()
                        } catch (ee) {
                          null == Re || Re.discard(), Re = null, jQ(1)
                        }
                        Qe += 1
                      } while (!le && ne() && (ee ? !ee.didTimeout && ee.timeRemaining() > 5 : 10 > Qe));
                      le || (ne() ? Me = ql(oe) : je())
                    };
                  return Me = ql(oe), {
                    cancel() {
                      le = !0, null == Re || Re.discard(), Re = null, null == Me || Me.cancel(), Me = null
                    },
                    flush() {
                      if (le) return;
                      le = !0, null == Me || Me.cancel(), Me = null;
                      let Qe = 0,
                        oe = 0;
                      for (; ne() && 50 > Qe;) {
                        Re || Ye();
                        const je = Re;
                        if (je)
                          if (Math.floor(je.remainingRules() / 200) + 1 > 50 - Qe) je.discard(), Re = null, oe += 1;
                          else {
                            try {
                              re()
                            } catch (ee) {
                              null == Re || Re.discard(), Re = null, oe += 1
                            }
                            Qe += 1
                          }
                      }
                      if (ne() || oe > 0) {
                        let Qe = oe + (null !== Re ? 1 : 0);
                        for (let je = ae; ee.length > je; je++) null !== ee[je] && (Qe += 1);
                        jQ(Qe), null == Re || Re.discard(), Re = null
                      }
                      je()
                    }
                  }
                }(Me, iQ, (() => {
                  ee === Qe && (ee = void 0)
                }));
                ee = Qe
              }
              Ce && AQ.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && iQ.adoptStyleSheets(document.adoptedStyleSheets, Tl.getId(document))
            } finally {
              xe()
            }
          }
        };
        try {
          const Qe = [];
          Qe.push(aj("pagehide", (() => {
            try {
              null == ee || ee.flush()
            } catch (Qe) {}
            ee = void 0
          }), window));
          for (const ee of ["visibilitychange", "freeze", "resume"]) Qe.push(aj(ee, Te, document));
          RQ = ee => {
            const je = aQ.get(ee);
            je && (je.forEach((ee => {
              nj(ee);
              const je = Qe.indexOf(ee); - 1 !== je && Qe.splice(je, 1)
            })), aQ.delete(ee))
          }, nQ = () => {
            for (const [Qe] of aQ) {
              const je = Tl.wRe(Qe);
              if (je) try {
                je.contentDocument && je.contentDocument.defaultView || null == RQ || RQ(Qe)
              } catch (ee) {
                null == RQ || RQ(Qe)
              } else null == RQ || RQ(Qe)
            }
          };
          const ae = ee => {
            var Qe;
            return Cj(Vj)({
              mutationCb: rQ,
              mousemoveCb: (ee, Qe) => hl({
                type: ne.IncrementalSnapshot,
                data: {
                  source: Qe,
                  positions: ee
                }
              }),
              mouseInteractionCb: ee => hl({
                type: ne.IncrementalSnapshot,
                data: le({
                  source: Ye.MouseInteraction
                }, ee)
              }),
              scrollCb: oQ,
              viewportResizeCb: ee => hl({
                type: ne.IncrementalSnapshot,
                data: le({
                  source: Ye.ViewportResize
                }, ee)
              }),
              inputCb: ee => hl({
                type: ne.IncrementalSnapshot,
                data: le({
                  source: Ye.Input
                }, ee)
              }),
              mediaInteractionCb: ee => hl({
                type: ne.IncrementalSnapshot,
                data: le({
                  source: Ye.MediaInteraction
                }, ee)
              }),
              styleSheetRuleCb: ee => hl({
                type: ne.IncrementalSnapshot,
                data: le({
                  source: Ye.StyleSheetRule
                }, ee)
              }),
              styleDeclarationCb: ee => hl({
                type: ne.IncrementalSnapshot,
                data: le({
                  source: Ye.StyleDeclaration
                }, ee)
              }),
              canvasMutationCb: KQ,
              fontCb: ee => hl({
                type: ne.IncrementalSnapshot,
                data: le({
                  source: Ye.Font
                }, ee)
              }),
              selectionCb(ee) {
                hl({
                  type: ne.IncrementalSnapshot,
                  data: le({
                    source: Ye.Selection
                  }, ee)
                })
              },
              customElementCb(ee) {
                hl({
                  type: ne.IncrementalSnapshot,
                  data: le({
                    source: Ye.CustomElement
                  }, ee)
                })
              },
              blockClass: oe,
              ignoreClass: ie,
              ignoreSelector: Ae,
              maskTextClass: we,
              maskTextSelector: fe,
              maskInputOptions: De,
              inlineStylesheet: Ne,
              sampling: Be,
              recordDOM: Je,
              recordCanvas: We,
              canvasMaskingConfigured: fQ,
              inlineImages: se,
              userTriggeredOnInput: Ie,
              collectFonts: He,
              doc: ee,
              maskInputFn: ve,
              maskTextFn: Se,
              maskAllElementAttributes: he,
              maskAttributeFn: Ge,
              keepIframeSrcFn: de,
              blockSelector: Ke,
              slimDOMOptions: QQ,
              dataURLOptions: Ve,
              mirror: Tl,
              iframeManager: AQ,
              stylesheetManager: iQ,
              shadowDomManager: NQ,
              processedNodeManager: wQ,
              canvasManager: Fl,
              ignoreCSSAttributes: ke,
              attributeFilter: Oe,
              plugins: (null == be || null === (Qe = be.filter((ee => ee.observer))) || void 0 === Qe ? void 0 : Qe.map((ee => ({
                name: ee.name,
                observer: ee.observer,
                options: ee.options,
                callback: Qe => hl({
                  type: ne.Plugin,
                  data: {
                    plugin: ee.name,
                    payload: Qe
                  }
                })
              })))) || []
            }, Fe)
          };
          AQ.addLoadListener((ee => {
            try {
              const je = Tl.getId(ee),
                le = ae(ee.contentDocument);
              if ("function" == typeof le && (Qe.push(le), -1 !== je)) {
                let ee = aQ.get(je);
                ee || (ee = new Set, aQ.set(je, ee)), ee.add(le)
              }
            } catch (Qe) {
              console.warn(Qe)
            }
          })), AQ.addPageHideListener((ee => {
            const Qe = Tl.getId(ee);
            null == RQ || RQ(Qe), bj(ee)
          }));
          let Re = -1;
          const re = ee => hl({
              type: ne.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ee
              }
            }),
            Pe = () => {
              var ee, Qe, je, le;
              const Me = document,
                ae = null !== (ee = null !== (Qe = null !== (je = null !== (le = Me.fullscreenElement) && void 0 !== le ? le : Me.webkitFullscreenElement) && void 0 !== je ? je : Me.mozFullScreenElement) && void 0 !== Qe ? Qe : Me.msFullscreenElement) && void 0 !== ee ? ee : null,
                ne = ae ? Tl.getId(ae) : -1;
              ne !== Re && (-1 !== Re && re({
                id: Re,
                enter: !1
              }), Re = ne, -1 !== ne && re({
                id: ne,
                enter: !0
              }))
            },
            me = () => {
              if (je || Me) return;
              if (Me = !0, Gl(), je) return;
              const ee = ae(document);
              je ? "function" == typeof ee && Yj([ee]) : ("function" == typeof ee && Qe.push(ee), Qe.push(aj("fullscreenchange", Pe)), Qe.push(aj("webkitfullscreenchange", Pe)), Qe.push(aj("mozfullscreenchange", Pe)), Qe.push(aj("MSFullscreenChange", Pe)), zl = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? me() : (Qe.push(aj("DOMContentLoaded", (() => {
            hl({
              type: ne.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === ye && setTimeout(me, 0)
          }))), Qe.push(aj("load", (() => {
            hl({
              type: ne.Load,
              data: {}
            }), "load" === ye && me()
          }), window))), () => {
            je = !0;
            try {
              null == ee || ee.flush()
            } catch (Qe) {}
            ee = void 0, Yj(Qe), wQ.destroy(), AQ.removeLoadListener(), AQ.destroy(), aQ.clear(), NQ.reset(), Tl.reset(), zl = !1, zj = void 0
          }
        } catch (Qe) {
          console.warn(Qe)
        }
      }
      Jl.addCustomEvent = (ee, Qe) => {
        if (!zl) throw new Error("please add custom event after start recording");
        hl({
          type: ne.Custom,
          data: {
            tag: ee,
            payload: Qe
          }
        })
      }, Jl.freezePage = () => {
        yj.forEach((ee => ee.freeze()))
      }, Jl.takeFullSnapshot = ee => {
        if (!zl) throw new Error("please take full snapshot after start recording");
        Gl(ee)
      }, Jl.isRecording = () => zl, Jl.mirror = Tl, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Wl = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Wl.source}`, "i"), new RegExp(Wl.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Cl = Object.create(null);

      function yl(ee) {
        return yl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        }, yl(ee)
      }

      function Il(ee, Qe, je) {
        return (Qe = function(ee) {
          var Qe = function(ee) {
            if ("object" != yl(ee) || !ee) return ee;
            var Qe = ee[Symbol.toPrimitive];
            if (void 0 !== Qe) {
              var je = Qe.call(ee, "string");
              if ("object" != yl(je)) return je;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ee)
          }(ee);
          return "symbol" == yl(Qe) ? Qe : Qe + ""
        }(Qe)) in ee ? Object.defineProperty(ee, Qe, {
          value: je,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ee[Qe] = je, ee
      }
      Cl.Node = Object.create(null), Cl.ShadowRoot = Object.create(null), Cl.MutationObserver = Object.create(null), Cl.Element = Object.create(null);
      var Hl = class {
          constructor(ee) {
            Il(this, "fileName", void 0), Il(this, "functionName", void 0), Il(this, "lineNumber", void 0), Il(this, "columnNumber", void 0), this.fileName = ee.fileName || "", this.functionName = ee.functionName || "", this.lineNumber = ee.lineNumber, this.columnNumber = ee.columnNumber
          }
          toString() {
            const ee = this.lineNumber || "",
              Qe = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ee}:${Qe})` : `${this.fileName}:${ee}:${Qe}`
          }
        },
        sl = /(^|@)\S+:\d+/,
        bl = /^\s*at .*(\S+:\d+|\(native\))/m,
        dl = /^(eval@)?(\[native code])?$/,
        kl = {
          parse(ee) {
            return ee ? void 0 !== ee.stacktrace || void 0 !== ee["opera#sourceloc"] ? this.parseOpera(ee) : ee.stack && ee.stack.match(bl) ? this.parseV8OrIE(ee) : ee.stack ? this.parseFFOrSafari(ee) : [] : []
          },
          extractLocation(ee) {
            if (-1 === ee.indexOf(":")) return [ee];
            const Qe = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ee.replace(/[()]/g, ""));
            if (!Qe) throw new Error(`Cannot parse given url: ${ee}`);
            return [Qe[1], Qe[2] || void 0, Qe[3] || void 0]
          },
          parseV8OrIE(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !!ee.match(bl)
            }), this).map((function(ee) {
              ee.indexOf("(eval ") > -1 && (ee = ee.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Qe = ee.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const je = Qe.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Qe = je ? Qe.replace(je[0], "") : Qe;
              const le = Qe.split(/\s+/).slice(1),
                Me = this.extractLocation(je ? je[1] : le.pop());
              return new Hl({
                functionName: le.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Me[0]) > -1 ? void 0 : Me[0],
                lineNumber: Me[1],
                columnNumber: Me[2]
              })
            }), this)
          },
          parseFFOrSafari(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !ee.match(dl)
            }), this).map((function(ee) {
              if (ee.indexOf(" > eval") > -1 && (ee = ee.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ee.indexOf("@") && -1 === ee.indexOf(":")) return new Hl({
                functionName: ee
              });
              {
                const Qe = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  je = ee.match(Qe),
                  le = je && je[1] ? je[1] : void 0,
                  Me = this.extractLocation(ee.replace(Qe, ""));
                return new Hl({
                  functionName: le,
                  fileName: Me[0],
                  lineNumber: Me[1],
                  columnNumber: Me[2]
                })
              }
            }), this)
          },
          parseOpera(ee) {
            return !ee.stacktrace || ee.message.indexOf("\n") > -1 && ee.message.split("\n").length > ee.stacktrace.split("\n").length ? this.parseOpera9(ee) : ee.stack ? this.parseOpera11(ee) : this.parseOpera10(ee)
          },
          parseOpera9(ee) {
            const Qe = /Line (\d+).*script (?:in )?(\S+)/i,
              je = ee.message.split("\n"),
              le = [];
            for (let Me = 2, ae = je.length; ae > Me; Me += 2) {
              const ee = Qe.exec(je[Me]);
              ee && le.push(new Hl({
                fileName: ee[2],
                lineNumber: parseFloat(ee[1])
              }))
            }
            return le
          },
          parseOpera10(ee) {
            const Qe = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              je = ee.stacktrace.split("\n"),
              le = [];
            for (let Me = 0, ae = je.length; ae > Me; Me += 2) {
              const ee = Qe.exec(je[Me]);
              ee && le.push(new Hl({
                functionName: ee[3] || void 0,
                fileName: ee[2],
                lineNumber: parseFloat(ee[1])
              }))
            }
            return le
          },
          parseOpera11(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !!ee.match(sl) && !ee.match(/^Error created at/)
            }), this).map((function(ee) {
              const Qe = ee.split("@"),
                je = this.extractLocation(Qe.pop());
              return new Hl({
                functionName: (Qe.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: je[0],
                lineNumber: je[1],
                columnNumber: je[2]
              })
            }), this)
          }
        };

      function Ol(ee) {
        if (!ee || !ee.outerHTML) return "";
        let Qe = "";
        for (; ee.parentElement;) {
          let je = ee.localName;
          if (!je) break;
          je = je.toLowerCase();
          const le = ee.parentElement,
            Me = [];
          if (le.children && le.children.length > 0)
            for (let ee = 0; le.children.length > ee; ee++) {
              const Qe = le.children[ee];
              Qe.localName && Qe.localName.toLowerCase && Qe.localName.toLowerCase() === je && Me.push(Qe)
            }
          Me.length > 1 && (je += `:eq(${Me.indexOf(ee)})`), Qe = je + (Qe ? ">" + Qe : ""), ee = le
        }
        return Qe
      }

      function Xl(ee) {
        return Array.isArray(ee)
      }

      function xl(ee) {
        return "object" == typeof ee && null !== ee && !Xl(ee)
      }

      function El(ee, Qe) {
        if (0 === Qe) return !0;
        const je = Object.keys(ee);
        for (const le of je)
          if (xl(ee[le]) && El(ee[le], Qe - 1)) return !0;
        return !1
      }

      function Vl(ee, Qe) {
        const je = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(je, Qe);
        const le = [],
          Me = [];
        return JSON.stringify(ee, (function(ee, Qe) {
          if (le.length > 0) {
            const je = le.indexOf(this);
            ~je ? le.splice(je + 1) : le.push(this), ~je ? Me.splice(je, 1 / 0, ee) : Me.push(ee), ~le.indexOf(Qe) && (Qe = le[0] === Qe ? "[Circular ~]" : "[Circular ~." + Me.slice(0, le.indexOf(Qe)).join(".") + "]")
          } else le.push(Qe);
          if (null === Qe) return Qe;
          if (void 0 === Qe) return "undefined";
          if (xl(ae = Qe) && Object.keys(ae).length > je.numOfKeysLimit || "function" == typeof ae || xl(ae) && El(ae, je.depthOfLimit)) return function(ee) {
            let Qe = ee.toString();
            return je.stringLengthLimit && Qe.length > je.stringLengthLimit && (Qe = `${Qe.slice(0,je.stringLengthLimit)}...`), Qe
          }(Qe);
          var ae;
          if ("bigint" == typeof Qe) return Qe.toString() + "n";
          if (Qe instanceof Event) {
            const ee = {};
            for (const je in Qe) {
              const le = Qe[je];
              ee[je] = Xl(le) ? Ol(le.length ? le[0] : null) : le
            }
            return ee
          }
          return Qe instanceof Node ? Qe instanceof HTMLElement ? Qe ? Qe.outerHTML : "" : Qe.nodeName : Qe instanceof Error ? Qe.stack ? Qe.stack + "\nEnd of stack for Error object" : Qe.name + ": " + Qe.message : Qe
        }))
      }
      var ul = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Zl(ee, Qe, je) {
        const le = je ? Object.assign({}, ul, je) : ul,
          Me = le.logger;
        if (!Me) return () => {};
        let ae;
        ae = "string" == typeof Me ? Qe[Me] : Me;
        let Re = 0,
          ne = !1,
          Ye = !0;
        const re = [];
        if (le.level.includes("error")) {
          const je = Qe => {
            const je = Qe.message;
            ee({
              level: "error",
              trace: kl.parse(Qe.error).map((ee => ee.toString())),
              payload: [Vl(je, le.stringifyOptions)]
            })
          };
          Qe.addEventListener("error", je), re.push((() => {
            Qe.removeEventListener("error", je)
          }));
          const Me = Qe => {
            let je, Me;
            Qe.reason instanceof Error ? (je = Qe.reason, Me = [Vl(`Uncaught (in promise) ${je.name}: ${je.message}`, le.stringifyOptions)]) : (je = new Error, Me = [Vl("Uncaught (in promise)", le.stringifyOptions), Vl(Qe.reason, le.stringifyOptions)]), ee({
              level: "error",
              trace: kl.parse(je).map((ee => ee.toString())),
              payload: Me
            })
          };
          Qe.addEventListener("unhandledrejection", Me), re.push((() => {
            Qe.removeEventListener("unhandledrejection", Me)
          }))
        }
        for (const Ke of le.level) re.push(oe(ae, Ke));
        return () => {
          Ye = !1, re.forEach((ee => ee()))
        };

        function oe(Qe, je) {
          return Qe[je] ? function(Me, ae) {
            try {
              if (!(ae in Me)) return () => {};
              const re = Me[ae],
                oe = {
                  next: re
                },
                Ke = (Me => function() {
                  for (var ae = arguments.length, re = new Array(ae), oe = 0; oe < ae; oe++) re[oe] = arguments[oe];
                  if (Me.apply(Qe, re), Ye && !("assert" === je && re[0] || ne)) {
                    ne = !0;
                    try {
                      const Qe = kl.parse(new Error).map((ee => ee.toString())).splice(1),
                        Me = ("assert" === je ? re.slice(1) : re).map((ee => Vl(ee, le.stringifyOptions)));
                      Re++, le.lengthThreshold > Re ? ee({
                        level: je,
                        trace: Qe,
                        payload: Me
                      }) : Re === le.lengthThreshold && ee({
                        level: "warn",
                        trace: [],
                        payload: [Vl("The number of log records reached the threshold.")]
                      })
                    } catch (ee) {
                      Me.apply(Qe, ["rrweb logger error:", ee, ...re])
                    } finally {
                      ne = !1
                    }
                  }
                })((function() {
                  for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
                  return oe.next.apply(this, Qe)
                }));
              return "function" == typeof Ke && (Ke.prototype = Ke.prototype || {}, Object.defineProperties(Ke, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: re
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: oe
                }
              })), Me[ae] = Ke, () => {
                if (Me[ae] === Ke) return void(Me[ae] = oe.next);
                const ee = ee => {
                  var Qe;
                  return "function" == typeof ee ? null !== (Qe = ee.__rrweb_layer__) && void 0 !== Qe ? Qe : ee.__posthog_layer__ : void 0
                };
                let Qe = Me[ae],
                  je = ee(Qe);
                for (; je;) {
                  if (je.next === Ke) return void(je.next = oe.next);
                  Qe = je.next, je = ee(Qe)
                }
              }
            } catch (ee) {
              return () => {}
            }
          }(Qe, je) : () => {}
        }
      }
      const Dl = "u" > typeof window ? window : void 0,
        eM = "u" > typeof globalThis ? globalThis : Dl,
        QM = null == eM ? void 0 : eM.document,
        jM = null == eM ? void 0 : eM.location;
      null != eM && eM.XMLHttpRequest && new eM.XMLHttpRequest;
      const lM = "undefined" != typeof globalThis ? globalThis : Dl;
      lM && "undefined" == typeof self && (lM.self = lM), lM && "undefined" == typeof File && (lM.File = function() {});
      const MM = null != Dl ? Dl : {},
        aM = Object.prototype,
        RM = aM.hasOwnProperty,
        nM = aM.toString,
        YM = Array.isArray || function(ee) {
          return "[object Array]" === nM.call(ee)
        },
        rM = ee => "function" == typeof ee,
        oM = ee => ee === Object(ee) && !YM(ee),
        KM = ee => void 0 === ee,
        iM = ee => "[object String]" == nM.call(ee),
        AM = ee => null === ee,
        wM = ee => KM(ee) || AM(ee),
        fM = ee => "[object Number]" == nM.call(ee) && ee == ee,
        NM = ee => "[object Boolean]" === nM.call(ee),
        PM = ee => ee instanceof FormData;

      function mM(ee, Qe, je, le, Me) {
        return Qe > je && (le.warn("min cannot be greater than max."), Qe = je), fM(ee) ? ee > je ? (le.warn(" cannot be  greater than max: " + je + ". Using max value instead."), je) : Qe > ee ? (le.warn(" cannot be less than min: " + Qe + ". Using min value instead."), Qe) : ee : (le.warn(" must be a number. using max or fallback. max: " + je + ", fallback: " + Me), mM(null != Me ? Me : je, Qe, je, le))
      }
      var pM = class {
        constructor(ee) {
          this.C = {}, this.I = ee.I, this.R = mM(ee.bucketSize, 0, 100, ee.A), this.$ = mM(ee.refillRate, 0, this.R, ee.A), this.O = mM(ee.refillInterval, 0, 864e5, ee.A)
        }
        F(ee, Qe) {
          const je = Math.floor((Qe - ee.lastAccess) / this.O);
          je > 0 && (ee.tokens = Math.min(ee.tokens + je * this.$, this.R), ee.lastAccess = ee.lastAccess + je * this.O)
        }
        consumeRateLimit(ee) {
          var Qe;
          const je = Date.now(),
            le = String(ee);
          let Me = this.C[le];
          return Me ? this.F(Me, je) : (Me = {
            tokens: this.R,
            lastAccess: je
          }, this.C[le] = Me), 0 === Me.tokens || (Me.tokens--, 0 === Me.tokens && (null === (Qe = this.I) || void 0 === Qe || Qe.call(this, ee)), 0 === Me.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function cM(ee) {
        return ee ? ee.split("#")[0] : ee
      }
      const vM = "NativeGzipValidationError";
      let SM;
      const hM = ee => {
          throw function(ee, Qe) {
            const je = new Error(Qe);
            try {
              Object.defineProperty(je, "name", {
                value: ee,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ee) {}
            return je
          }(vM, `Native gzip produced invalid output: ${ee}`)
        },
        GM = (FM = ae((function*(ee, Qe) {
          18 > ee.size && hM("too-short");
          const je = new Uint8Array(yield ee.slice(0, 10).arrayBuffer());
          var le;
          (2 > (le = je).length || 31 !== le[0] || 139 !== le[1] || 8 !== je[2]) && hM("invalid-header");
          const Me = new DataView(yield ee.slice(ee.size - 8).arrayBuffer());
          Me.getUint32(0, !0) !== (ee => {
            const Qe = (() => {
              if (SM) return SM;
              SM = [];
              for (let ee = 0; 256 > ee; ee++) {
                let Qe = ee;
                for (let ee = 0; 8 > ee; ee++) Qe = 1 & Qe ? 3988292384 ^ Qe >>> 1 : Qe >>> 1;
                SM[ee] = Qe >>> 0
              }
              return SM
            })();
            let je = 4294967295;
            for (let le = 0; ee.length > le; le++) je = Qe[255 & (je ^ ee[le])] ^ je >>> 8;
            return (4294967295 ^ je) >>> 0
          })(Qe) && hM("invalid-crc");
          const ae = Qe.length >>> 0;
          Me.getUint32(4, !0) !== ae && hM("invalid-size")
        })), function(ee, Qe) {
          return FM.apply(this, arguments)
        });
      var FM;

      function gM() {
        return gM = ae((function*(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            je = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Qe = (new TextEncoder).encode(ee),
              je = new globalThis.CompressionStream("gzip"),
              Me = je.writable.getWriter(),
              Re = Me.write(Qe).then((() => Me.close())).catch((le = ae((function*(ee) {
                try {
                  yield Me.abort(ee)
                } catch (ee) {}
                throw ee
              })), function(ee) {
                return le.apply(this, arguments)
              })),
              ne = new Response(je.readable).blob(),
              [Ye] = yield Promise.all([ne, Re]);
            return yield GM(Ye, Qe), Ye
          } catch (ee) {
            if (null == je ? void 0 : je.rethrow) throw ee;
            return Qe && console.error("Failed to gzip compress data", ee), null
          }
          var le
        })), gM.apply(this, arguments)
      }
      const tM = "0.9.4",
        BM = {
          DEBUG: !1,
          LIB_VERSION: tM,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: tM
        },
        zM = function(ee) {
          let {
            debugEnabled: Qe
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const je = {
            N(je) {
              let le;
              try {
                le = typeof window > "u" ? void 0 : window
              } catch (ee) {
                return
              }
              for (var Me = arguments.length, ae = new Array(Me > 1 ? Me - 1 : 0), Re = 1; Re < Me; Re++) ae[Re - 1] = arguments[Re];
              le && (BM.DEBUG || le.POSTHOG_DEBUG || Qe) && !KM(le.console) && le.console && ("__rrweb_original__" in le.console[je] ? le.console[je].__rrweb_original__ : le.console[je])(ee, ...ae)
            },
            debug() {
              for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
              je.N("debug", ...Qe)
            },
            info() {
              for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
              je.N("log", ...Qe)
            },
            warn() {
              for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
              je.N("warn", ...Qe)
            },
            error() {
              for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
              je.N("error", ...Qe)
            },
            critical() {
              for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
              console.error(ee, ...je)
            },
            uninitializedWarning(ee) {
              je.error(`You must initialize PostHog before calling ${ee}`)
            },
            createLogger: (Qe, je) => zM(`${ee} ${Qe}`, je)
          };
          return je
        },
        LM = zM("[PostHog.js]"),
        TM = LM.createLogger;

      function UM(ee, Qe) {
        if (!wM(ee))
          if (YM(ee)) ee.forEach(Qe);
          else if (PM(ee)) ee.forEach(((ee, je) => Qe(ee, je)));
        else
          for (const je in ee) RM.call(ee, je) && Qe(ee[je], je)
      }

      function qM(ee, Qe, je, le) {
        const {
          capture: Me = !1,
          passive: ae = !0
        } = null != le ? le : {};
        null == ee || ee.addEventListener(Qe, je, {
          capture: Me,
          passive: ae
        })
      }
      const JM = ["localhost", "127.0.0.1"],
        WM = ee => {
          const Qe = null == QM ? void 0 : QM.createElement("a");
          return KM(Qe) ? null : (Qe.href = ee, Qe)
        },
        CM = () => {},
        yM = ee => {
          var Qe;
          if (rM(ee)) return null !== (Qe = ee.__posthog_layer__) && void 0 !== Qe ? Qe : ee.__rrweb_layer__
        };

      function IM(ee, Qe, je) {
        try {
          if (!(Qe in ee)) return CM;
          const le = {
              next: ee[Qe]
            },
            Me = je((function() {
              for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
              return le.next.apply(this, Qe)
            }));
          return rM(Me) && (Me.prototype = Me.prototype || {}, Object.defineProperties(Me, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: le
            }
          })), ee[Qe] = Me, () => {
            if (ee[Qe] === Me) return void(ee[Qe] = le.next);
            let je = ee[Qe],
              ae = yM(je);
            for (; ae;) {
              if (ae.next === Me) return void(ae.next = le.next);
              je = ae.next, ae = yM(je)
            }
          }
        } catch (ee) {
          return CM
        }
      }

      function HM(ee, Qe) {
        var je;
        const le = function(ee) {
            try {
              return "string" == typeof ee ? new URL(ee).hostname : "url" in ee ? new URL(ee.url).hostname : ee.hostname
            } catch (ee) {
              return null
            }
          }(ee),
          Me = {
            hostname: le,
            isHostDenied: !1
          };
        if (!(null === (je = Qe.payloadHostDenyList) || void 0 === je ? void 0 : je.length) || !(null == le ? void 0 : le.trim().length)) return Me;
        for (const ae of Qe.payloadHostDenyList)
          if (le.endsWith(ae)) return {
            hostname: le,
            isHostDenied: !0
          };
        return Me
      }

      function sM(ee) {
        var Qe;
        const je = null == Dl || null === (Qe = Dl.location) || void 0 === Qe ? void 0 : Qe.href;
        return KM(je) ? void 0 : function(ee, Qe) {
          var je;
          const le = null == ee || null === (je = ee.config) || void 0 === je ? void 0 : je.get_current_url;
          if (!rM(le)) return Qe;
          try {
            const ee = le(Qe);
            return iM(ee) && ee ? ee : Qe
          } catch (ee) {
            return LM.error("Error in get_current_url, falling back to window.location.href", ee), Qe
          }
        }(ee, je)
      }
      const bM = "$stored_person_properties",
        dM = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        kM = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        OM = [16, 15, 14, 13],
        XM = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        xM = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        EM = /[0-9A-Za-z_]/;

      function VM(ee) {
        let Qe = 0,
          je = !1;
        for (let le = ee.length - 1; le >= 0; le--) {
          let Me = ee.charCodeAt(le) - 48;
          je && (Me *= 2, Me > 9 && (Me -= 9)), Qe += Me, je = !je
        }
        return Qe % 10 == 0
      }
      const uM = 1e6;

      function ZM(ee) {
        var Qe;
        return Math.min(uM, null !== (Qe = ee.payloadSizeLimitBytes) && void 0 !== Qe ? Qe : uM)
      }
      const DM = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ee => ee,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: uM,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        ea = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Qa = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        ja = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        la = ee => {
          wM(ee) || UM(Object.keys(ee), (Qe => {
            (ee => {
              const Qe = ee.toLowerCase();
              return ea.includes(Qe) || ja.some((ee => Qe.includes(ee)))
            })(Qe) && (ee[Qe] = "redacted")
          }))
        },
        Ma = ["/s/", "/e/", "/i/"];

      function aa(ee, Qe, je, le) {
        if (wM(ee)) return ee;
        let Me = (null == Qe ? void 0 : Qe["content-length"]) || function(ee) {
          return new Blob([ee]).size
        }(ee);
        return iM(Me) && (Me = parseInt(Me)), Me > je ? `[SessionRecording] ${le} body too large to record (${Me} bytes)` : ee
      }

      function Ra(ee, Qe) {
        if (wM(ee)) return ee;
        let je = ee;
        return function(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (wM(ee)) return !1;
          if (iM(ee)) {
            if (ee = ee.trim(), Qe ? dM.test((ee || "").replace(/[- ]/g, "")) : function(ee) {
                let Qe;
                for (kM.lastIndex = 0; Qe = kM.exec(ee);) {
                  const ee = Qe[2];
                  if (!ee) continue;
                  const je = ee.replace(/[- ]/g, "");
                  for (let Qe = 0; je.length > Qe; Qe++)
                    for (const ee of OM) {
                      const le = Qe + ee;
                      if (je.length >= le) {
                        const ee = je.slice(Qe, le);
                        if (dM.test(ee) && VM(ee)) return !0
                      }
                    }
                }
                return !1
              }(ee)) return !1;
            if (Qe ? XM.test(ee) : function(ee) {
                let Qe;
                for (xM.lastIndex = 0; Qe = xM.exec(ee);) {
                  const ee = Qe[1],
                    je = Qe[3];
                  if (!(ee && je && EM.test(ee) && EM.test(je))) return !0
                }
                return !1
              }(ee)) return !1
          }
          return !0
        }(je, !1) || (je = "[SessionRecording] " + Qe + " body redacted"), UM(Qa, (ee => {
          (null == je ? void 0 : je.length) && -1 !== (null == je ? void 0 : je.indexOf(ee)) && (je = "[SessionRecording] " + Qe + " body redacted as might contain: " + ee)
        })), je
      }
      const na = new WeakSet,
        Ya = TM("[Recorder]"),
        ra = ee => "navigation" === ee.entryType,
        oa = ee => "resource" === ee.entryType,
        Ka = () => {};

      function ia(ee, Qe) {
        var je;
        return ra(Qe) && "complete" === (null === (je = ee.document) || void 0 === je ? void 0 : je.readyState) && Qe.loadEventEnd > 0
      }

      function Aa(ee, Qe) {
        return Qe.recordInitialRequests ? ee.performance.getEntries().filter((je => ia(ee, je) || oa(je) && Qe.initiatorTypes.includes(je.initiatorType))) : Qe.performanceEntryTypeToObserve.includes("navigation") ? function(ee) {
          var Qe;
          return "complete" !== (null === (Qe = ee.document) || void 0 === Qe ? void 0 : Qe.readyState) ? [] : ee.performance.getEntriesByType("navigation").filter((Qe => ia(ee, Qe)))
        }(ee) : []
      }

      function wa(ee, Qe) {
        return !!Qe && (NM(Qe) || Qe[ee])
      }

      function fa(ee) {
        if ("undefined" == typeof Request) return !1;
        if (ee instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ee)
        } catch (ee) {
          return !1
        }
      }
      const Na = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Pa(ee) {
        let {
          type: Qe,
          recordBody: je,
          headers: le,
          url: Me
        } = ee;

        function ae(ee) {
          const Qe = Object.keys(le).find((ee => "content-type" === ee.toLowerCase())),
            je = Qe && le[Qe];
          return ee.some((ee => null == je ? void 0 : je.toLowerCase().includes(ee)))
        }
        if (!je) return !1;
        if (function ee(Qe) {
            try {
              return "string" == typeof Qe ? Qe.startsWith("blob:") : Qe instanceof URL ? "blob:" === Qe.protocol : !!fa(Qe) && ee(Qe.url)
            } catch (ee) {
              return !1
            }
          }(Me)) return !1;
        if (ae(Na)) return !1;
        if (NM(je)) return !0;
        if (YM(je)) return ae(je);
        const Re = je[Qe];
        return NM(Re) ? Re : ae(Re)
      }

      function ma(ee, Qe, je, le, Me) {
        return pa.apply(this, arguments)
      }

      function pa() {
        return pa = ae((function*(ee, Qe, je, le, Me) {
          let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (ae > 10) return Ya.warn("Failed to get performance entry for request", {
            url: je,
            initiatorType: Qe
          }), null;
          const Re = function(ee, Qe) {
            for (let je = ee.length - 1; je >= 0; je -= 1)
              if (Qe(ee[je])) return ee[je]
          }(ee.performance.getEntriesByName(je), (ee => oa(ee) && ee.initiatorType === Qe && (KM(le) || ee.startTime >= le) && (KM(Me) || Me >= ee.startTime)));
          return Re || (yield new Promise((ee => setTimeout(ee, 50 * ae))), ma(ee, Qe, je, le, Me, ae + 1))
        })), pa.apply(this, arguments)
      }

      function ca(ee) {
        let {
          body: Qe,
          options: je,
          url: le
        } = ee;
        if (wM(Qe)) return null;
        const {
          hostname: Me,
          isHostDenied: ae
        } = HM(le, je);
        if (ae) return Me + " is in deny list";
        if (iM(Qe)) return Qe;
        if ((ee => "u" > typeof Document && ee instanceof Document)(Qe)) return Qe.textContent;
        if (PM(Qe)) return function(ee) {
          let Qe, je, le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Me = [];
          return UM(ee, (function(ee, le) {
            KM(ee) || KM(le) || "undefined" === le || (Qe = encodeURIComponent((ee => ee instanceof File)(ee) ? ee.name : ee.toString()), je = encodeURIComponent(le), Me[Me.length] = je + "=" + Qe)
          })), Me.join(le)
        }(Qe);
        if (oM(Qe)) try {
          return JSON.stringify(Qe)
        } catch (Qe) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Qe)
      }

      function va(ee, Qe) {
        let {
          entry: je,
          method: Me,
          status: ae,
          networkRequest: Re,
          isInitial: ne,
          start: Ye,
          end: re,
          url: oe,
          initiatorType: Ke
        } = Qe;
        Ye = je ? je.startTime : Ye, re = je ? je.responseEnd : re;
        const ie = Math.floor(Date.now() - ee.performance.now()),
          Ae = Math.floor(ie + (Ye || 0)),
          we = [le(le({}, je ? JSON.parse(JSON.stringify(je.toJSON())) : {
            name: oe
          }), {}, {
            startTime: KM(Ye) ? void 0 : Math.round(Ye),
            endTime: KM(re) ? void 0 : Math.round(re),
            timeOrigin: ie,
            timestamp: Ae,
            method: Me,
            initiatorType: Ke || (je ? je.initiatorType : void 0),
            status: ae,
            requestHeaders: Re.requestHeaders,
            requestBody: Re.requestBody,
            responseHeaders: Re.responseHeaders,
            responseBody: Re.responseBody,
            isInitial: ne
          })];
        if ((ee => !AM(ee) && ("navigation" === ee.entryType || "resource" === ee.entryType))(je))
          for (const le of je.serverTiming || []) we.push({
            timeOrigin: ie,
            timestamp: Ae,
            startTime: Math.round(je.startTime),
            name: le.name,
            duration: le.duration,
            entryType: "serverTiming"
          });
        return we
      }
      const Sa = ["video/", "audio/"];

      function ha(ee) {
        return oM(ee) && rM(ee.getReader) && rM(ee.tee)
      }
      const Ga = "[SessionReplay] Timeout while trying to read body",
        Fa = "[SessionReplay] Failed to read body";

      function ga(ee) {
        return `${Fa}: ${ee}`
      }

      function ta(ee) {
        return `[SessionReplay] Body too large to record (> ${ee} bytes)`
      }

      function Ba(ee, Qe) {
        if (!Qe.streamNetworkBody) return function(ee) {
          return new Promise((Qe => {
            const je = setTimeout((() => Qe(Ga)), 500);
            try {
              ee.clone().text().then((ee => Qe(ee)), (ee => Qe(ga(ee)))).finally((() => clearTimeout(je)))
            } catch (ee) {
              clearTimeout(je), Qe(Fa)
            }
          }))
        }(ee);
        const je = ZM(Qe);
        return function(ee, Qe) {
          try {
            var je, le;
            const Me = null === (je = ee.headers) || void 0 === je || null === (le = je.get) || void 0 === le ? void 0 : le.call(je, "content-length");
            if (!Me) return !1;
            const ae = parseInt(Me, 10);
            return Number.isFinite(ae) && ae > Qe
          } catch (ee) {
            return !1
          }
        }(ee, je) ? Promise.resolve(ta(je)) : function(ee, Qe) {
          return new Promise((je => {
            let le, Me = !1;

            function ae() {
              try {
                null == le || le.cancel().catch((() => {}))
              } catch (ee) {}
            }

            function Re(ee) {
              Me || (Me = !0, clearTimeout(ne), ae(), je(ee))
            }
            const ne = setTimeout((() => Re(Ga)), 500);
            let Ye;
            try {
              Ye = ee.clone()
            } catch (ee) {
              return void Re(Fa)
            }
            const re = Ye.body;
            if (!ha(re) || "undefined" == typeof TextDecoder) {
              try {
                Ye.text().then((ee => Re(ee)), (ee => Re(ga(ee))))
              } catch (ee) {
                Re(Fa)
              }
              return
            }
            try {
              le = re.getReader()
            } catch (ee) {
              return void Re(Fa)
            }
            const oe = [];
            let Ke = 0;
            ! function ee() {
              le.read().then((je => {
                let {
                  done: le,
                  value: ne
                } = je;
                if (Me) ae();
                else if (le) Re((new TextDecoder).decode(function(ee, Qe) {
                  const je = new Uint8Array(Qe);
                  let le = 0;
                  for (const Me of ee) je.set(Me, le), le += Me.byteLength;
                  return je
                }(oe, Ke)));
                else {
                  if (ne) {
                    if (Ke + ne.byteLength > Qe) return void Re(ta(Qe));
                    Ke += ne.byteLength, oe.push(ne)
                  }
                  ee()
                }
              }), (ee => Re(ga(ee))))
            }()
          }))
        }(ee, je)
      }

      function za(ee) {
        return La.apply(this, arguments)
      }

      function La() {
        return (La = ae((function*(ee) {
          let {
            r: Qe,
            options: je,
            url: le
          } = ee;
          const {
            hostname: Me,
            isHostDenied: ae
          } = HM(le, je);
          return ae ? Promise.resolve(Me + " is in deny list") : Ba(Qe, je)
        }))).apply(this, arguments)
      }

      function Ta(ee) {
        return Ua.apply(this, arguments)
      }

      function Ua() {
        return (Ua = ae((function*(ee) {
          let {
            r: Qe,
            options: je,
            url: le
          } = ee;
          const Me = function(ee) {
            let {
              r: Qe,
              options: je,
              url: le
            } = ee;
            var Me;
            if ("chunked" === Qe.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const ae = null === (Me = Qe.headers.get("Content-Type")) || void 0 === Me ? void 0 : Me.toLowerCase(),
              Re = Sa.some((ee => null == ae ? void 0 : ae.startsWith(ee)));
            if (ae && Re) return `Content-Type ${ae} is not supported`;
            const {
              hostname: ne,
              isHostDenied: Ye
            } = HM(le, je);
            return Ye ? ne + " is in deny list" : null
          }({
            r: Qe,
            options: je,
            url: le
          });
          return AM(Me) ? Ba(Qe, je) : Promise.resolve(Me)
        }))).apply(this, arguments)
      }
      let qa = null;

      function Ja(ee, Qe, je) {
        if (!("performance" in Qe)) return () => {};
        if (qa) return Ya.warn("Network observer already initialised, doing nothing"), () => {};
        const Me = je ? Object.assign({}, DM, je) : DM;
        let Re = !0,
          ne = !1;
        const Ye = Qe => {
            if (!Re) return;
            const je = [];
            let ae = !1;
            Qe.requests.forEach((ee => {
              const Qe = "serverTiming" === ee.entryType;
              if (Qe && ae) return;
              let le;
              try {
                le = Me.maskRequestFn(ee)
              } catch (ee) {
                return ne || (ne = !0, Ya.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Qe || (ae = !0))
              }
              Qe || (ae = !le || (ee => !!ee && na.has(ee))(le)), le && je.push(le)
            })), je.length > 0 && ee(le(le({}, Qe), {}, {
              requests: je
            }))
          },
          re = function(ee, Qe, je) {
            try {
              ee({
                requests: Aa(Qe, je).flatMap((ee => va(Qe, {
                  entry: ee,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ee) {
              Ya.error("Failed to capture initial performance entries for network capture", ee)
            }
            const le = Qe.PerformanceObserver,
              Me = null == le ? void 0 : le.supportedEntryTypes;
            if (!le || !YM(Me)) return;
            const ae = Me.filter((ee => je.performanceEntryTypeToObserve.includes(ee)));
            if (!ae.length) return;
            const Re = new le((le => {
              ee({
                requests: le.getEntries().filter((ee => ra(ee) || oa(ee) && je.initiatorTypes.includes(ee.initiatorType) && (ee => !je.recordBody && !je.recordHeaders || "xmlhttprequest" !== ee.initiatorType && "fetch" !== ee.initiatorType)(ee))).flatMap((ee => va(Qe, {
                  entry: ee,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Re.observe({
              entryTypes: ae
            }), () => {
              Re.disconnect()
            }
          }(Ye, Qe, Me),
          oe = Me.recordHeaders || Me.recordBody;
        if (!re && !oe) return Re = !1, Ka;
        let Ke = () => {},
          ie = () => {};
        return oe && (Ke = function(ee, Qe, je) {
          if (!je.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const le = wa("request", je.recordHeaders),
            Me = wa("response", je.recordHeaders),
            ae = IM(Qe.XMLHttpRequest.prototype, "open", (ae => function(Re, ne) {
              let Ye = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                re = arguments.length > 3 ? arguments[3] : void 0,
                oe = arguments.length > 4 ? arguments[4] : void 0;
              const Ke = this;
              try {
                const ae = new Request(ne),
                  Ye = {};
                let re, oe;
                const ie = {},
                  Ae = Ke.setRequestHeader.bind(Ke);
                Ke.setRequestHeader = (ee, Qe) => (ie[ee] = Qe, Ae(ee, Qe)), le && (Ye.requestHeaders = ie);
                const we = Ke.send.bind(Ke);
                Ke.send = ee => (Pa({
                  type: "request",
                  headers: ie,
                  url: ne,
                  recordBody: je.recordBody
                }) && (Ye.requestBody = ca({
                  body: ee,
                  options: je,
                  url: ne
                })), re = Qe.performance.now(), we(ee));
                const fe = () => {
                    Ke.removeEventListener("readystatechange", Ne), Ke.removeEventListener("error", fe), Ke.removeEventListener("abort", fe), Ke.removeEventListener("timeout", fe)
                  },
                  Ne = () => {
                    if (Ke.readyState !== Ke.DONE) return;
                    fe(), oe = Qe.performance.now();
                    const le = {};
                    Ke.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ee => {
                      const Qe = ee.split(": "),
                        je = Qe.shift(),
                        Me = Qe.join(": ");
                      je && (le[je] = Me)
                    })), Me && (Ye.responseHeaders = le), Pa({
                      type: "response",
                      headers: le,
                      url: ne,
                      recordBody: je.recordBody
                    }) && (Ye.responseBody = ca({
                      body: Ke.response,
                      options: je,
                      url: ne
                    })), ma(Qe, "xmlhttprequest", ae.url, re, oe).then((je => {
                      ee({
                        requests: va(Qe, {
                          entry: je,
                          method: Re,
                          status: null == Ke ? void 0 : Ke.status,
                          networkRequest: Ye,
                          start: re,
                          end: oe,
                          url: ne.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Ke.addEventListener("readystatechange", Ne), Ke.addEventListener("error", fe), Ke.addEventListener("abort", fe), Ke.addEventListener("timeout", fe)
              } catch (ee) {
                Ya.error("Failed to instrument XHR for network capture", ee)
              }
              ae.call(Ke, Re, ne.toString(), Ye, re, oe)
            }));
          return () => {
            ae()
          }
        }(Ye, Qe, Me), ie = !0 === Me.captureFetchSynchronously ? function(ee, Qe, je) {
          if (!je.initiatorTypes.includes("fetch")) return () => {};
          const le = wa("request", je.recordHeaders),
            Me = wa("response", je.recordHeaders),
            Re = IM(Qe, "fetch", (Re => function(ne, Ye) {
              let re;
              try {
                re = new Request(ne, Ye)
              } catch (ee) {
                Ya.error("Failed to instrument fetch for network capture", ee);
                try {
                  return Promise.resolve(Re(ne, Ye))
                } catch (ee) {
                  return new Promise(((je, le) => le(ee)))
                }
              }
              const oe = {};
              let Ke, ie;
              const Ae = ae((function*() {
                  try {
                    const ee = {};
                    re.headers.forEach(((Qe, je) => {
                      ee[je] = Qe
                    })), le && (oe.requestHeaders = ee), !ha(null == Ye ? void 0 : Ye.body) && Pa({
                      type: "request",
                      headers: ee,
                      url: ne,
                      recordBody: je.recordBody
                    }) && (oe.requestBody = yield za({
                      r: re,
                      options: je,
                      url: ne
                    }))
                  } catch (ee) {
                    Ya.error("Failed to record fetch request for network capture", ee)
                  }
                }))(),
                we = (fe = ae((function*(ee) {
                  try {
                    const Qe = {};
                    ee.headers.forEach(((ee, je) => {
                      Qe[je] = ee
                    })), Me && (oe.responseHeaders = Qe), Pa({
                      type: "response",
                      headers: Qe,
                      url: ne,
                      recordBody: je.recordBody
                    }) && (oe.responseBody = yield Ta({
                      r: ee,
                      options: je,
                      url: ne
                    }))
                  } catch (ee) {
                    Ya.error("Failed to record fetch response for network capture", ee)
                  }
                })), function(ee) {
                  return fe.apply(this, arguments)
                });
              var fe;
              try {
                Ke = Qe.performance.now()
              } catch (ee) {}
              let Ne;
              try {
                Ne = fa(ne) ? Re(re) : Re(ne, Ye)
              } catch (ee) {
                Ne = new Promise(((je, le) => le(ee)))
              }
              const Pe = Promise.resolve(Ne).then((ee => {
                try {
                  ie = Qe.performance.now()
                } catch (ee) {}
                return {
                  status: "fulfilled",
                  response: ee
                }
              }), (ee => ({
                status: "rejected",
                error: ee
              })));
              return ae((function*() {
                let je;
                try {
                  yield Ae;
                  const ee = yield Pe;
                  if ("rejected" === ee.status) throw ee.error;
                  return je = ee.response, yield we(je), je
                } finally {
                  (le = je, ma(Qe, "fetch", re.url, Ke, ie).then((je => {
                    ee({
                      requests: va(Qe, {
                        entry: je,
                        method: re.method,
                        status: null == le ? void 0 : le.status,
                        networkRequest: oe,
                        start: Ke,
                        end: ie,
                        url: re.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var le
              }))()
            }));
          return () => {
            Re()
          }
        }(Ye, Qe, Me) : function(ee, Qe, je) {
          if (!je.initiatorTypes.includes("fetch")) return () => {};
          const le = wa("request", je.recordHeaders),
            Me = wa("response", je.recordHeaders),
            Re = IM(Qe, "fetch", (Re => function() {
              var ne = ae((function*(ae, ne) {
                let Ye, re;
                try {
                  Ye = new Request(ae, ne)
                } catch (ee) {
                  return Ya.error("Failed to instrument fetch for network capture", ee), Re(ae, ne)
                }
                const oe = {};
                let Ke, ie;
                try {
                  try {
                    const ee = {};
                    Ye.headers.forEach(((Qe, je) => {
                      ee[je] = Qe
                    })), le && (oe.requestHeaders = ee), !ha(null == ne ? void 0 : ne.body) && Pa({
                      type: "request",
                      headers: ee,
                      url: ae,
                      recordBody: je.recordBody
                    }) && (oe.requestBody = yield za({
                      r: Ye,
                      options: je,
                      url: ae
                    }))
                  } catch (ee) {
                    Ya.error("Failed to record fetch request for network capture", ee)
                  }
                  Ke = Qe.performance.now(), re = fa(ae) ? yield Re(Ye): yield Re(ae, ne), ie = Qe.performance.now();
                  try {
                    const ee = {};
                    re.headers.forEach(((Qe, je) => {
                      ee[je] = Qe
                    })), Me && (oe.responseHeaders = ee), Pa({
                      type: "response",
                      headers: ee,
                      url: ae,
                      recordBody: je.recordBody
                    }) && (oe.responseBody = yield Ta({
                      r: re,
                      options: je,
                      url: ae
                    }))
                  } catch (ee) {
                    Ya.error("Failed to record fetch response for network capture", ee)
                  }
                  return re
                } finally {
                  ma(Qe, "fetch", Ye.url, Ke, ie).then((je => {
                    ee({
                      requests: va(Qe, {
                        entry: je,
                        method: Ye.method,
                        status: null == re ? void 0 : re.status,
                        networkRequest: oe,
                        start: Ke,
                        end: ie,
                        url: Ye.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ee, Qe) {
                return ne.apply(this, arguments)
              }
            }()));
          return () => {
            Re()
          }
        }(Ye, Qe, Me)), qa = () => {
          Re = !1, null == re || re(), Ke(), ie(), qa = null
        }, qa
      }
      const Wa = "$replay_override_sampling",
        Ca = "$replay_override_linked_flag",
        ya = "$replay_override_url_trigger",
        Ia = "$replay_override_event_trigger",
        Ha = "$session_is_sampled",
        sa = "$session_recording_url_trigger_activated_session",
        ba = "$session_recording_event_trigger_activated_session",
        da = "$posthog_sr_group_event_trigger_",
        ka = "$posthog_sr_group_url_trigger_",
        Oa = "$sess_rec_flush_size",
        Xa = "$sdk_debug_replay_event_trigger_status",
        xa = "$sdk_debug_replay_linked_flag_trigger_status",
        Ea = "$sdk_debug_replay_matched_recording_trigger_groups",
        Va = "$sdk_debug_replay_pending_trigger_conditions",
        ua = "$sdk_debug_replay_remote_trigger_matching_config",
        Za = "$sdk_debug_replay_trigger_groups_count",
        Da = "$sdk_debug_replay_url_trigger_status",
        eR = "$sdk_debug_rrweb_attached",
        QR = "$sdk_debug_rrweb_start_attempted",
        jR = "$session_recording_start_reason",
        lR = "disabled",
        MR = "sampled",
        aR = "active",
        RR = "buffering",
        nR = "paused",
        YR = "rrweb_error",
        rR = "trigger_activated",
        oR = "trigger_pending",
        KR = "trigger_disabled";

      function iR(ee, Qe, je, le, Me, ae) {
        return 0 === Qe ? KR : (null == ee ? void 0 : ee.get_property(je ? le + je : Me)) === ae ? rR : oR
      }

      function AR(ee, Qe, je) {
        return Qe.some((Qe => {
          var le;
          return "regex" === Qe.matching && (null !== (le = null == je ? void 0 : je.get(Qe.url)) && void 0 !== le ? le : new RegExp(Qe.url)).test(ee)
        }))
      }

      function wR(ee) {
        return ee.includes("trigger_activated") ? rR : ee.includes("trigger_pending") ? oR : KR
      }

      function fR(ee) {
        const Qe = new Set(ee);
        switch (Qe.delete(KR), Qe.size) {
          case 0:
            return KR;
          case 1:
            return Array.from(Qe)[0];
          default:
            return oR
        }
      }
      var NR = class {
          constructor(ee) {
            this.q = ee
          }
          triggerStatus(ee) {
            return wR(this.q.map((Qe => Qe.triggerStatus(ee))))
          }
          triggerStatusNoSideEffects(ee) {
            return wR(this.q.map((Qe => Qe.triggerStatusNoSideEffects(ee))))
          }
          stop() {
            this.q.forEach((ee => ee.stop()))
          }
        },
        PR = class {
          constructor(ee) {
            this.q = ee
          }
          triggerStatus(ee) {
            return fR(this.q.map((Qe => Qe.triggerStatus(ee))))
          }
          triggerStatusNoSideEffects(ee) {
            return fR(this.q.map((Qe => Qe.triggerStatusNoSideEffects(ee))))
          }
          stop() {
            this.q.forEach((ee => ee.stop()))
          }
        },
        mR = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return rR
          }
          stop() {}
        };
      const pR = ee => "sessionRecording" in ee;
      var cR = class {
          constructor(ee, Qe) {
            this._instance = ee, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Qe
          }
          onConfig(ee) {
            var Qe, je;
            this.j = (pR(ee) ? oM(ee.sessionRecording) ? null === (Qe = ee.sessionRecording) || void 0 === Qe ? void 0 : Qe.urlTriggers : [] : null == ee ? void 0 : ee.urlTriggers) || [], this.B = (pR(ee) ? oM(ee.sessionRecording) ? null === (je = ee.sessionRecording) || void 0 === je ? void 0 : je.urlBlocklist : [] : null == ee ? void 0 : ee.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ee of this.j)
              if ("regex" === ee.matching && !this.H.has(ee.url)) try {
                this.H.set(ee.url, new RegExp(ee.url))
              } catch (Qe) {
                LM.error("Invalid URL trigger regex pattern:", ee.url, Qe)
              }
            for (const ee of this.B)
              if ("regex" === ee.matching && !this.U.has(ee.url)) try {
                this.U.set(ee.url, new RegExp(ee.url))
              } catch (Qe) {
                LM.error("Invalid URL blocklist regex pattern:", ee.url, Qe)
              }
          }
          onRemoteConfig(ee) {
            this.onConfig(ee)
          }
          Z(ee) {
            return iR(this._instance, this.j.length, this.V, ka, sa, ee)
          }
          triggerStatus(ee) {
            const Qe = this.triggerStatusNoSideEffects(ee);
            return this._instance.register_for_session({
              [Da]: Qe
            }), Qe
          }
          triggerStatusNoSideEffects(ee) {
            return this.Z(ee)
          }
          isCurrentUrlBlocked() {
            const ee = sM(this._instance);
            if (!ee) return !1;
            try {
              return AR(ee, this.B, this.U)
            } catch (ee) {
              return !0
            }
          }
          checkUrlBlocklist(ee, Qe) {
            const je = sM(this._instance);
            if (!je) return;
            if (je === this.W) return;
            this.W = je;
            const le = this.urlBlocked,
              Me = AR(je, this.B, this.U);
            le && Me || (Me && !le ? ee() : !Me && le && Qe())
          }
          checkUrlTriggerConditions(ee, Qe, je, le) {
            const Me = sM(this._instance);
            if (!Me) return;
            if (Me === this.W) return;
            this.W = Me;
            const ae = this.urlBlocked,
              Re = AR(Me, this.B, this.U);
            Re && !ae ? ee() : !Re && ae && Qe();
            const ne = this.Z(le) === rR,
              Ye = AR(Me, this.j, this.H);
            !ne && Ye && je("url", Me)
          }
          stop() {
            this.W = ""
          }
        },
        vR = class {
          constructor(ee) {
            this._instance = ee, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ee = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [xa]: ee
            }), ee
          }
          triggerStatusNoSideEffects() {
            let ee = oR;
            return wM(this.linkedFlag) && (ee = KR), this.linkedFlagSeen && (ee = rR), ee
          }
          onConfig(ee, Qe) {
            var je;
            if (this.linkedFlag = (pR(ee) ? oM(ee.sessionRecording) ? null === (je = ee.sessionRecording) || void 0 === je ? void 0 : je.linkedFlag : null : null == ee ? void 0 : ee.linkedFlag) || null, !wM(this.linkedFlag) && !this.linkedFlagSeen) {
              const ee = iM(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                je = iM(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((le, Me) => {
                let ae = !1;
                if (oM(Me) && ee in Me) {
                  const Qe = Me[ee];
                  ae = NM(Qe) ? !0 === Qe : je ? Qe === je : !!Qe
                }
                const Re = ae && !this.linkedFlagSeen;
                this.linkedFlagSeen = ae, Re && Qe(ee, je)
              }))
            }
          }
          onRemoteConfig(ee, Qe) {
            this.onConfig(ee, Qe)
          }
          stop() {
            this.J()
          }
        },
        SR = class {
          constructor(ee, Qe) {
            this._instance = ee, this.K = [], this.V = Qe
          }
          onConfig(ee) {
            var Qe;
            this.K = (pR(ee) ? oM(ee.sessionRecording) ? null === (Qe = ee.sessionRecording) || void 0 === Qe ? void 0 : Qe.eventTriggers : [] : null == ee ? void 0 : ee.eventTriggers) || []
          }
          onRemoteConfig(ee) {
            this.onConfig(ee)
          }
          X(ee) {
            return iR(this._instance, this.K.length, this.V, da, ba, ee)
          }
          triggerStatus(ee) {
            const Qe = this.triggerStatusNoSideEffects(ee);
            return this._instance.register_for_session({
              [Xa]: Qe
            }), Qe
          }
          triggerStatusNoSideEffects(ee) {
            return this.X(ee)
          }
          checkEventTriggerConditions(ee, Qe, je) {
            if (0 === this.K.length) return;
            const le = this.X(je) === rR,
              Me = this.K.includes(ee);
            !le && Me && Qe("event", ee)
          }
          stop() {}
        },
        hR = class {
          constructor(ee, Qe, je) {
            if (this._instance = ee, this.group = Qe, this.Y = new cR(ee, Qe.id), this.tt = new SR(ee, Qe.id), this.et = new vR(ee), Qe.conditions.events && Qe.conditions.events.length > 0 || Qe.conditions.urls && Qe.conditions.urls.length > 0 || Qe.conditions.flag) {
              const ee = (Qe.conditions.events || []).map((ee => ee.name)),
                le = {
                  urlTriggers: Qe.conditions.urls || [],
                  eventTriggers: ee,
                  linkedFlag: Qe.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(le), this.tt.onConfig(le), this.et.onConfig(le, je);
              const Me = [this.tt, this.Y, this.et];
              this.nt = "any" === Qe.conditions.matchType ? new NR(Me) : new PR(Me)
            } else this.nt = new mR
          }
          triggerStatus(ee) {
            return this.nt.triggerStatus(ee)
          }
          triggerStatusNoSideEffects(ee) {
            return this.nt.triggerStatusNoSideEffects(ee)
          }
          getPendingTriggerConditions(ee) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(ee) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ee)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ee)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ee => {
              let {
                status: Qe
              } = ee;
              return Qe === oR
            })).map((ee => {
              let {
                label: Qe
              } = ee;
              return Qe
            }))
          }
          checkEventTriggerConditions(ee, Qe, je) {
            this.tt.checkEventTriggerConditions(ee, Qe, je)
          }
          checkUrlTriggerConditions(ee, Qe, je, le) {
            this.Y.checkUrlTriggerConditions(ee, Qe, je, le)
          }
          activateTrigger(ee, Qe) {
            var je;
            const le = "url" === ee ? ka + this.group.id : da + this.group.id;
            null === (je = this._instance.persistence) || void 0 === je || je.register({
              [le]: Qe
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function GR(ee) {
        if (ee.rrwebError) return YR;
        if (!ee.receivedFlags) return RR;
        if (!ee.isRecordingEnabled) return lR;
        if (ee.urlTriggerMatching.urlBlocked) return nR;
        const Qe = !0 === ee.isSampled,
          je = new NR([ee.eventTriggerMatching, ee.urlTriggerMatching, ee.linkedFlagMatching]).triggerStatus(ee.sessionId);
        return Qe ? MR : "trigger_activated" === je ? aR : "trigger_pending" === je ? RR : !1 === ee.isSampled ? lR : aR
      }

      function FR(ee) {
        if (ee.rrwebError) return YR;
        if (!ee.receivedFlags) return RR;
        if (!ee.isRecordingEnabled) return lR;
        if (ee.urlTriggerMatching.urlBlocked) return nR;
        const Qe = new PR([ee.eventTriggerMatching, ee.urlTriggerMatching, ee.linkedFlagMatching]).triggerStatus(ee.sessionId),
          je = Qe !== KR,
          le = NM(ee.isSampled);
        return je && "trigger_pending" === Qe ? RR : je && "trigger_disabled" === Qe || le && !ee.isSampled ? lR : !0 === ee.isSampled ? MR : aR
      }

      function gR() {
        const ee = [];
        return function(Qe, je) {
          if (oM(je) || YM(je)) {
            for (; ee.length > 0 && ee[ee.length - 1] !== this;) ee.pop();
            return ee.includes(je) ? "[Circular]" : (ee.push(je), je)
          }
          return je
        }
      }

      function tR(ee) {
        try {
          const Qe = JSON.stringify(ee, gR());
          return Qe ? new Blob([Qe]).size : 0
        } catch (ee) {
          return -1
        }
      }

      function BR(ee) {
        if (AM(ee)) return 4;
        if (KM(ee)) return 0;
        switch (typeof ee) {
          case "string":
            return ee.length + 2;
          case "number":
            return String(ee).length;
          case "boolean":
            return ee ? 4 : 5;
          case "object": {
            if (YM(ee)) {
              let Qe = 2;
              for (let je = 0; ee.length > je; je++) {
                je > 0 && (Qe += 1);
                const le = ee[je];
                Qe += KM(le) || AM(le) ? 4 : BR(le)
              }
              return Qe
            }
            const Qe = ee;
            let je = 2,
              le = !0;
            for (const ee in Qe) {
              if (!{}.hasOwnProperty.call(Qe, ee)) continue;
              const Me = Qe[ee];
              KM(Me) || (le || (je += 1), le = !1, je += ee.length + 3 + BR(Me))
            }
            return je
          }
          default:
            return 0
        }
      }

      function zR(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ee.size >= Qe && ee.data.length > 1) {
          const Qe = Math.floor(ee.data.length / 2),
            je = ee.sizes.slice(0, Qe),
            le = ee.sizes.slice(Qe);
          return [zR({
            size: je.reduce(((ee, Qe) => ee + Qe), 0),
            data: ee.data.slice(0, Qe),
            sizes: je,
            sessionId: ee.sessionId,
            windowId: ee.windowId
          }), zR({
            size: le.reduce(((ee, Qe) => ee + Qe), 0),
            data: ee.data.slice(Qe),
            sizes: le,
            sessionId: ee.sessionId,
            windowId: ee.windowId
          })].flatMap((ee => ee))
        }
        return [ee]
      }
      var LR = Uint8Array,
        TR = Uint16Array,
        UR = Uint32Array,
        qR = new LR([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        JR = new LR([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        WR = new LR([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        CR = function(ee, Qe) {
          for (var je = new TR(31), le = 0; 31 > le; ++le) je[le] = Qe += 1 << ee[le - 1];
          var Me = new UR(je[30]);
          for (le = 1; 30 > le; ++le)
            for (var ae = je[le]; je[le + 1] > ae; ++ae) Me[ae] = ae - je[le] << 5 | le;
          return [je, Me]
        },
        yR = CR(qR, 2),
        IR = yR[1];
      yR[0][28] = 258, IR[258] = 28;
      for (var HR = CR(JR, 0)[1], sR = new TR(32768), bR = 0; 32768 > bR; ++bR) {
        var dR = (43690 & bR) >>> 1 | (21845 & bR) << 1;
        sR[bR] = ((65280 & (dR = (61680 & (dR = (52428 & dR) >>> 2 | (13107 & dR) << 2)) >>> 4 | (3855 & dR) << 4)) >>> 8 | (255 & dR) << 8) >>> 1
      }
      var kR = function(ee, Qe, je) {
          for (var le = ee.length, Me = 0, ae = new TR(Qe); le > Me; ++Me) ++ae[ee[Me] - 1];
          var Re, ne = new TR(Qe);
          for (Me = 0; Qe > Me; ++Me) ne[Me] = ne[Me - 1] + ae[Me - 1] << 1;
          if (je) {
            Re = new TR(1 << Qe);
            var Ye = 15 - Qe;
            for (Me = 0; le > Me; ++Me)
              if (ee[Me])
                for (var re = Me << 4 | ee[Me], oe = Qe - ee[Me], Ke = ne[ee[Me] - 1]++ << oe, ie = Ke | (1 << oe) - 1; ie >= Ke; ++Ke) Re[sR[Ke] >>> Ye] = re
          } else
            for (Re = new TR(le), Me = 0; le > Me; ++Me) Re[Me] = sR[ne[ee[Me] - 1]++] >>> 15 - ee[Me];
          return Re
        },
        OR = new LR(288);
      for (bR = 0; 144 > bR; ++bR) OR[bR] = 8;
      for (bR = 144; 256 > bR; ++bR) OR[bR] = 9;
      for (bR = 256; 280 > bR; ++bR) OR[bR] = 7;
      for (bR = 280; 288 > bR; ++bR) OR[bR] = 8;
      var XR = new LR(32);
      for (bR = 0; 32 > bR; ++bR) XR[bR] = 5;
      var xR = kR(OR, 9, 0),
        ER = kR(XR, 5, 0),
        VR = function(ee) {
          return (ee / 8 | 0) + (7 & ee && 1)
        },
        uR = function(ee, Qe, je) {
          (null == Qe || 0 > Qe) && (Qe = 0), (null == je || je > ee.length) && (je = ee.length);
          var le = new(ee instanceof TR ? TR : ee instanceof UR ? UR : LR)(je - Qe);
          return le.set(ee.subarray(Qe, je)), le
        },
        ZR = function(ee, Qe, je) {
          var le = Qe / 8 | 0;
          ee[le] |= je <<= 7 & Qe, ee[le + 1] |= je >>> 8
        },
        DR = function(ee, Qe, je) {
          var le = Qe / 8 | 0;
          ee[le] |= je <<= 7 & Qe, ee[le + 1] |= je >>> 8, ee[le + 2] |= je >>> 16
        },
        en = function(ee, Qe) {
          for (var je = [], le = 0; ee.length > le; ++le) ee[le] && je.push({
            s: le,
            f: ee[le]
          });
          var Me = je.length,
            ae = je.slice();
          if (!Me) return [new LR(0), 0];
          if (1 == Me) {
            var Re = new LR(je[0].s + 1);
            return Re[je[0].s] = 1, [Re, 1]
          }
          je.sort((function(ee, Qe) {
            return ee.f - Qe.f
          })), je.push({
            s: -1,
            f: 25001
          });
          var ne = je[0],
            Ye = je[1],
            re = 0,
            oe = 1,
            Ke = 2;
          for (je[0] = {
              s: -1,
              f: ne.f + Ye.f,
              l: ne,
              r: Ye
            }; oe != Me - 1;) ne = je[je[Ke].f > je[re].f ? re++ : Ke++], Ye = je[re != oe && je[Ke].f > je[re].f ? re++ : Ke++], je[oe++] = {
            s: -1,
            f: ne.f + Ye.f,
            l: ne,
            r: Ye
          };
          var ie = ae[0].s;
          for (le = 1; Me > le; ++le) ae[le].s > ie && (ie = ae[le].s);
          var Ae = new TR(ie + 1),
            we = Qn(je[oe - 1], Ae, 0);
          if (we > Qe) {
            le = 0;
            var fe = 0,
              Ne = we - Qe,
              Pe = 1 << Ne;
            for (ae.sort((function(ee, Qe) {
                return Ae[Qe.s] - Ae[ee.s] || ee.f - Qe.f
              })); Me > le; ++le) {
              var me = ae[le].s;
              if (Qe >= Ae[me]) break;
              fe += Pe - (1 << we - Ae[me]), Ae[me] = Qe
            }
            for (fe >>>= Ne; fe > 0;) {
              var pe = ae[le].s;
              Qe > Ae[pe] ? fe -= 1 << Qe - Ae[pe]++ - 1 : ++le
            }
            for (; le >= 0 && fe; --le) {
              var ce = ae[le].s;
              Ae[ce] == Qe && (--Ae[ce], ++fe)
            }
            we = Qe
          }
          return [new LR(Ae), we]
        },
        Qn = function(ee, Qe, je) {
          return -1 == ee.s ? Math.max(Qn(ee.l, Qe, je + 1), Qn(ee.r, Qe, je + 1)) : Qe[ee.s] = je
        },
        jn = function(ee) {
          for (var Qe = ee.length; Qe && !ee[--Qe];);
          for (var je = new TR(++Qe), le = 0, Me = ee[0], ae = 1, Re = function(ee) {
              je[le++] = ee
            }, ne = 1; Qe >= ne; ++ne)
            if (ee[ne] == Me && ne != Qe) ++ae;
            else {
              if (!Me && ae > 2) {
                for (; ae > 138; ae -= 138) Re(32754);
                ae > 2 && (Re(ae > 10 ? ae - 11 << 5 | 28690 : ae - 3 << 5 | 12305), ae = 0)
              } else if (ae > 3) {
                for (Re(Me), --ae; ae > 6; ae -= 6) Re(8304);
                ae > 2 && (Re(ae - 3 << 5 | 8208), ae = 0)
              }
              for (; ae--;) Re(Me);
              ae = 1, Me = ee[ne]
            } return [je.subarray(0, le), Qe]
        },
        Mn = function(ee, Qe) {
          for (var je = 0, le = 0; Qe.length > le; ++le) je += ee[le] * Qe[le];
          return je
        },
        an = function(ee, Qe, je) {
          var le = je.length,
            Me = VR(Qe + 2);
          ee[Me] = 255 & le, ee[Me + 1] = le >>> 8, ee[Me + 2] = 255 ^ ee[Me], ee[Me + 3] = 255 ^ ee[Me + 1];
          for (var ae = 0; le > ae; ++ae) ee[Me + ae + 4] = je[ae];
          return 8 * (Me + 4 + le)
        },
        Rn = function(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
          ZR(Qe, oe++, je), ++Me[256];
          for (var Ke = en(Me, 15), ie = Ke[0], Ae = Ke[1], we = en(ae, 15), fe = we[0], Ne = we[1], Pe = jn(ie), me = Pe[0], pe = Pe[1], ce = jn(fe), ve = ce[0], Se = ce[1], he = new TR(19), Ge = 0; me.length > Ge; ++Ge) he[31 & me[Ge]]++;
          for (Ge = 0; ve.length > Ge; ++Ge) he[31 & ve[Ge]]++;
          for (var Fe = en(he, 7), ge = Fe[0], te = Fe[1], Be = 19; Be > 4 && !ge[WR[Be - 1]]; --Be);
          var ze, Le, Te, Ue, qe = re + 5 << 3,
            Je = Mn(Me, OR) + Mn(ae, XR) + Re,
            We = Mn(Me, ie) + Mn(ae, fe) + Re + 14 + 3 * Be + Mn(he, ge) + (2 * he[16] + 3 * he[17] + 7 * he[18]);
          if (Je >= qe && We >= qe) return an(Qe, oe, ee.subarray(Ye, Ye + re));
          if (ZR(Qe, oe, 1 + (Je > We)), oe += 2, Je > We) {
            ze = kR(ie, Ae, 0), Le = ie, Te = kR(fe, Ne, 0), Ue = fe;
            var Ce = kR(ge, te, 0);
            for (ZR(Qe, oe, pe - 257), ZR(Qe, oe + 5, Se - 1), ZR(Qe, oe + 10, Be - 4), oe += 14, Ge = 0; Be > Ge; ++Ge) ZR(Qe, oe + 3 * Ge, ge[WR[Ge]]);
            oe += 3 * Be;
            for (var ye = [me, ve], Ie = 0; 2 > Ie; ++Ie) {
              var He = ye[Ie];
              for (Ge = 0; He.length > Ge; ++Ge) ZR(Qe, oe, Ce[se = 31 & He[Ge]]), oe += ge[se], se > 15 && (ZR(Qe, oe, He[Ge] >>> 5 & 127), oe += He[Ge] >>> 12)
            }
          } else ze = xR, Le = OR, Te = ER, Ue = XR;
          for (Ge = 0; ne > Ge; ++Ge)
            if (le[Ge] > 255) {
              var se;
              DR(Qe, oe, ze[257 + (se = le[Ge] >>> 18 & 31)]), oe += Le[se + 257], se > 7 && (ZR(Qe, oe, le[Ge] >>> 23 & 31), oe += qR[se]);
              var be = 31 & le[Ge];
              DR(Qe, oe, Te[be]), oe += Ue[be], be > 3 && (DR(Qe, oe, le[Ge] >>> 5 & 8191), oe += JR[be])
            } else DR(Qe, oe, ze[le[Ge]]), oe += Le[le[Ge]];
          return DR(Qe, oe, ze[256]), oe + Le[256]
        },
        nn = new UR([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Yn = (new LR(0), function() {
          for (var ee = new UR(256), Qe = 0; 256 > Qe; ++Qe) {
            for (var je = Qe, le = 9; --le;) je = (1 & je && 3988292384) ^ je >>> 1;
            ee[Qe] = je
          }
          return ee
        }()),
        rn = function(ee, Qe, je) {
          for (; je; ++Qe) ee[Qe] = je, je >>>= 8
        };

      function Kn(ee, Qe) {
        var je = "";
        if (!Qe && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ee);
        for (var le = 0; ee.length > le;) {
          var Me = ee[le++];
          128 > Me || Qe ? je += String.fromCharCode(Me) : 224 > Me ? je += String.fromCharCode((31 & Me) << 6 | 63 & ee[le++]) : 240 > Me ? je += String.fromCharCode((15 & Me) << 12 | (63 & ee[le++]) << 6 | 63 & ee[le++]) : (Me = ((15 & Me) << 18 | (63 & ee[le++]) << 12 | (63 & ee[le++]) << 6 | 63 & ee[le++]) - 65536, je += String.fromCharCode(55296 | Me >> 10, 56320 | 1023 & Me))
        }
        return je
      }
      var An = class {
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var je, le, Me, ae;
          this._rrweb = ee, this.it = Qe, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ee = Date.now(),
              Qe = ee - this.ot;
            Qe > 0 ? (this.ct = Math.min(this.dt, this.ct + Qe / 1e3 * this.ht), this.ot = ee) : this.ot = ee
          }, this.ft = ee => {
            if (!this.rt[ee]) {
              var Qe, je;
              this.rt[ee] = !0;
              const le = this.vt(ee);
              null === (Qe = (je = this.it).onBlockedNode) || void 0 === Qe || Qe.call(je, ee, le)
            }
          }, this.yt = ee => {
            const Qe = this.vt(ee);
            if ("svg" !== (null == Qe ? void 0 : Qe.nodeName) && Qe instanceof Element) {
              const ee = Qe.closest("svg");
              if (ee) return [this._rrweb.mirror.getId(ee), ee]
            }
            return [ee, Qe]
          }, this.vt = ee => this._rrweb.mirror.wRe(ee), this.bt = ee => {
            var Qe, je, le, Me, ae, Re, ne, Ye;
            return (null !== (Qe = null === (je = ee.removes) || void 0 === je ? void 0 : je.length) && void 0 !== Qe ? Qe : 0) + (null !== (le = null === (Me = ee.attributes) || void 0 === Me ? void 0 : Me.length) && void 0 !== le ? le : 0) + (null !== (ae = null === (Re = ee.texts) || void 0 === Re ? void 0 : Re.length) && void 0 !== ae ? ae : 0) + (null !== (ne = null === (Ye = ee.adds) || void 0 === Ye ? void 0 : Ye.length) && void 0 !== ne ? ne : 0)
          }, this.throttleMutations = ee => {
            if (3 !== ee.type || 0 !== ee.data.source) return ee;
            const Qe = ee.data,
              je = this.bt(Qe);
            if (Qe.attributes) {
              const ee = Qe.attributes.length;
              Qe.attributes = Qe.attributes.filter((ee => {
                const [Qe] = this.yt(ee.id);
                return !this.wt.consumeRateLimit(Qe) && ee
              }));
              const je = ee - Qe.attributes.length;
              var le, Me;
              je > 0 && (null === (le = (Me = this.it).onDroppedAttributeMutations) || void 0 === le || le.call(Me, je))
            }
            const ae = this.bt(Qe);
            if (0 === ae && je !== ae) return;
            if (this.kt) return ee;
            this.ut();
            const Re = BR(ee);
            var ne, Ye;
            return Re > this.ct ? (null === (ne = (Ye = this.it).onDroppedOversizedMutation) || void 0 === ne || ne.call(Ye, Re), void this._t()) : (this.ct -= Re, ee)
          }, this._t = () => {
            if (this.St) return;
            const ee = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ee, Qe;
              this.St = void 0, this.st = Date.now(), null === (ee = (Qe = this.it).requestFullSnapshot) || void 0 === ee || ee.call(Qe)
            }), ee)
          }, this.wt = new pM({
            bucketSize: null !== (je = this.it.bucketSize) && void 0 !== je ? je : 100,
            refillRate: null !== (le = this.it.refillRate) && void 0 !== le ? le : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: LM
          }), this.dt = null !== (Me = this.it.bytesBucketSize) && void 0 !== Me ? Me : 0, this.ht = null !== (ae = this.it.bytesRefillRate) && void 0 !== ae ? ae : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Re = this.it.resyncIntervalMs;
          this.xt = fM(Re) && Number.isFinite(Re) && Re > 0 ? Re : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(ee) {
        return 0 > ee ? Math.ceil(ee) : Math.floor(ee)
      }), Number.isInteger || (Number.isInteger = function(ee) {
        return fM(ee) && isFinite(ee) && Math.floor(ee) === ee
      }), Dl && !KM(Dl.crypto) && crypto;
      let wn = null;
      const fn = {
        At() {
          if (!AM(wn)) return wn;
          if (wn = !0, KM(Dl)) wn = !1;
          else try {
            const ee = "__support__";
            fn.$t(ee, "xyz"), '"xyz"' !== fn.Ot(ee) && (wn = !1), fn.Pt(ee)
          } catch (ee) {
            wn = !1
          }
          return wn
        },
        Lt(ee) {
          LM.error("sessionStorage error: ", ee)
        },
        Ot(ee) {
          try {
            return null == Dl ? void 0 : Dl.sessionStorage.getItem(ee)
          } catch (ee) {
            fn.Lt(ee)
          }
          return null
        },
        Dt(ee) {
          try {
            return JSON.parse(fn.Ot(ee)) || null
          } catch (ee) {}
          return null
        },
        $t(ee, Qe) {
          try {
            return null == Dl || Dl.sessionStorage.setItem(ee, JSON.stringify(Qe)), !0
          } catch (ee) {
            fn.Lt(ee)
          }
          return !1
        },
        Pt(ee) {
          try {
            null == Dl || Dl.sessionStorage.removeItem(ee)
          } catch (ee) {
            fn.Lt(ee)
          }
        }
      };
      BM.DEBUG = !1, BM.LIB_VERSION = "1.438.7", BM.LIB_NAME = "web";
      var Nn = BM,
        Pn = class {
          constructor(ee) {
            if (!ee.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ee.get_property.bind(ee), this.Nt = ee.persistence.set_property.bind(ee.persistence)
          }
          trackSize(ee, Qe) {
            this.Nt(Oa, {
              sessionId: ee,
              size: this.currentTrackedSize(ee) + Qe
            })
          }
          currentTrackedSize(ee) {
            const Qe = this.Ft(Oa);
            return oM(je = Qe) && iM(je.sessionId) && fM(je.size) && Qe.sessionId === ee ? Qe.size : 0;
            var je
          }
        };

      function mn(ee, Qe) {
        return function(ee) {
          let Qe = 0;
          for (let je = 0; ee.length > je; je++) Qe = (Qe << 5) - Qe + ee.charCodeAt(je), Qe |= 0;
          return Math.abs(Qe)
        }(ee) % 100 < mM(100 * Qe, 0, 100, LM)
      }
      const pn = (ee, Qe) => {
          if (!(ee => {
              try {
                new RegExp(ee)
              } catch (ee) {
                return !1
              }
              return !0
            })(Qe)) return !1;
          try {
            return new RegExp(Qe).test(ee)
          } catch (ee) {
            return !1
          }
        },
        cn = ee => ee.toLowerCase(),
        vn = {
          exact: (ee, Qe) => Qe.some((Qe => ee.some((ee => Qe === ee)))),
          is_not: (ee, Qe) => Qe.every((Qe => ee.every((ee => Qe !== ee)))),
          regex: (ee, Qe) => Qe.some((Qe => ee.some((ee => pn(Qe, ee))))),
          not_regex: (ee, Qe) => Qe.every((Qe => ee.every((ee => !pn(Qe, ee))))),
          icontains: (ee, Qe) => Qe.map(cn).some((Qe => ee.map(cn).some((ee => Qe.includes(ee))))),
          not_icontains: (ee, Qe) => Qe.map(cn).every((Qe => ee.map(cn).every((ee => !Qe.includes(ee))))),
          gt: (ee, Qe) => Qe.some((Qe => {
            const je = parseFloat(Qe);
            return !isNaN(je) && ee.some((ee => je > parseFloat(ee)))
          })),
          lt: (ee, Qe) => Qe.some((Qe => {
            const je = parseFloat(Qe);
            return !isNaN(je) && ee.some((ee => je < parseFloat(ee)))
          }))
        },
        Sn = new Set(["is_not", "not_icontains", "not_regex"]);

      function hn(ee, Qe, je) {
        return !ee || 0 === ee.length || ee.every((ee => {
          const le = "person" === ee.type ? je : Qe,
            Me = null == le ? void 0 : le[ee.key],
            ae = ee.operator || "exact";
          if (KM(Me) || AM(Me)) return Sn.has(ae);
          const Re = vn[ae];
          return !!Re && !KM(ee.value) && !AM(ee.value) && Re(YM(ee.value) ? ee.value.map(String) : [String(ee.value)], YM(Me) ? Me.map(String) : [String(Me)])
        }))
      }
      const Gn = TM("[SessionRecording]");

      function Fn(ee, Qe) {
        return Qe ? ee : "!" + ee
      }

      function gn(ee, Qe) {
        return ee === Qe || ee !== "!" + Qe && null
      }
      var tn = class {
          constructor(ee, Qe, je, le, Me, ae, Re) {
            this._instance = ee, this.Y = Qe, this.tt = je, this.et = le, this.qt = Me, this.jt = ae, this.Bt = Re, this.zt = null, this.Ht = FR
          }
          onRemoteConfig(ee) {
            this.zt = fM(ee.sampleRate) ? ee.sampleRate : null, "any" === ee.triggerMatchType ? (this.Ut = new NR([this.tt, this.Y]), this.Ht = GR) : (this.Ut = new PR([this.tt, this.Y]), this.Ht = FR), this._instance.register_for_session({
              [ua]: ee.triggerMatchType
            }), this.Y.onConfig(ee), this.tt.onConfig(ee), this.et.onConfig(ee, ((ee, Qe) => {
              this.qt("linked_flag_matched", {
                flag: ee,
                variant: Qe
              }), this.Bt()
            }))
          }
          getStatus(ee) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ee.isSampled,
              rrwebError: ee.rrwebError,
              urlTriggerMatching: ee.urlTriggerMatching,
              eventTriggerMatching: ee.eventTriggerMatching,
              linkedFlagMatching: ee.linkedFlagMatching,
              sessionId: ee.sessionId
            })
          }
          getMinimumDuration(ee) {
            const Qe = this._instance.get_property("$session_recording_remote_config"),
              je = null == Qe ? void 0 : Qe.minimumDurationMilliseconds;
            return fM(je) ? je : null
          }
          checkUrlTriggers(ee, Qe, je, le) {
            this.Y.checkUrlTriggerConditions(Qe, je, le, ee)
          }
          setupEventTriggerListeners(ee, Qe, je) {
            if (0 !== this.tt.K.length && wM(this.Wt)) return this.Wt = ee((ee => {
              try {
                this.tt.checkEventTriggerConditions(ee.event, je, Qe)
              } catch (ee) {
                Gn.error("Could not activate event trigger", ee)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ee) {
            var Qe;
            const je = this.zt;
            var le, Me;
            if (!fM(je)) return null === (le = this._instance.persistence) || void 0 === le || le.unregister("$session_is_sampled"), void(null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$replay_sample_rate"));
            const ae = this._instance.get_property(Ha),
              Re = this._instance.get_property("$replay_sample_rate"),
              ne = gn(ae, ee),
              Ye = fM(Re) && Re !== je,
              re = KM(Re) && ae === ee,
              oe = Ye || re || !NM(ne),
              Ke = oe ? mn(ee, je) : ne;
            oe && (Ke ? this.qt("sampled") : Gn.warn(`Sample rate (${je}) has determined that this sessionId (${ee}) will not be sent to the server.`)), null === (Qe = this._instance.persistence) || void 0 === Qe || Qe.register({
              $session_is_sampled: Fn(ee, Ke),
              $replay_sample_rate: AM(Re) && ae === ee ? null : je
            })
          }
          ensureSamplingDecision(ee) {
            if (!fM(this.zt)) return;
            const Qe = this._instance.get_property(Ha);
            NM(gn(Qe, ee)) || this.makeSamplingDecisions(ee)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ee, Qe, je, le, Me;
            null === (ee = this._instance.persistence) || void 0 === ee || ee.unregister("$session_recording_event_trigger_activated_session"), null === (Qe = this._instance.persistence) || void 0 === Qe || Qe.unregister("$session_recording_url_trigger_activated_session"), null === (je = this._instance.persistence) || void 0 === je || je.unregister("$session_is_sampled"), null === (le = this._instance.persistence) || void 0 === le || le.unregister("$replay_sample_rate"), null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ee) {}
          hasPendingTriggers(ee) {
            var Qe;
            return (null === (Qe = this.Ut) || void 0 === Qe ? void 0 : Qe.triggerStatus(ee)) === oR
          }
          getPendingTriggerConditions(ee) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ee)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ee)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ee => {
              let {
                status: Qe
              } = ee;
              return Qe === oR
            })).map((ee => {
              let {
                label: Qe
              } = ee;
              return Qe
            }))
          }
          stop() {
            var ee;
            null === (ee = this.Wt) || void 0 === ee || ee.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Bn = class {
          constructor(ee, Qe, je, le, Me) {
            this._instance = ee, this.Y = Qe, this.qt = je, this.Vt = le, this.Bt = Me, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ee) {
            ee.triggerGroups && 0 !== ee.triggerGroups.length ? (this.Jt(ee.triggerGroups), this._instance.register_for_session({
              [ua]: "v2_trigger_groups",
              [Za]: ee.triggerGroups.length
            }), this.Y.onConfig(ee)) : Gn.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ee) {
            return function(ee) {
              if (ee.rrwebError) return YR;
              if (!ee.receivedFlags) return RR;
              if (!ee.isRecordingEnabled) return lR;
              if (ee.urlTriggerMatching.urlBlocked) return nR;
              const Qe = ee.triggerGroupMatchers,
                je = ee.triggerGroupSamplingResults;
              if (0 === Qe.length) return lR;
              let le = !1,
                Me = !1;
              for (const ae of Qe) {
                const Qe = ae.triggerStatus(ee.sessionId);
                if ("trigger_activated" === Qe) {
                  const ee = ae.group.id,
                    Qe = je.get(ee);
                  KM(Qe) ? LM.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ee
                  }) : !0 === Qe && (Me = !0)
                } else "trigger_pending" === Qe && (le = !0)
              }
              return Me ? MR : le ? RR : lR
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ee.isSampled,
              rrwebError: ee.rrwebError,
              urlTriggerMatching: ee.urlTriggerMatching,
              eventTriggerMatching: ee.eventTriggerMatching,
              linkedFlagMatching: ee.linkedFlagMatching,
              sessionId: ee.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(ee.sessionId)
            })
          }
          getMinimumDuration(ee) {
            let Qe = null;
            for (const je of this.Gt)
              if ("trigger_activated" === je.triggerStatus(ee)) {
                const ee = je.group.minDurationMs;
                fM(ee) && (AM(Qe) || Qe > ee) && (Qe = ee)
              } return Qe
          }
          checkUrlTriggers(ee, Qe, je, le) {
            this.Y.checkUrlBlocklist(Qe, je);
            for (const Me of this.Gt) Me.checkUrlTriggerConditions(Qe, je, (Qe => {
              this.Kt(Me, void 0) && (Me.activateTrigger(Qe, ee), this.updateActiveTriggers(ee), this.Bt(Qe))
            }), ee)
          }
          setupEventTriggerListeners(ee, Qe, je) {
            return this.Wt = ee((ee => {
              var je;
              if (this.Zt) return Gn.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (je = this.Wt) || void 0 === je || je.call(this), void(this.Wt = void 0);
              try {
                for (const je of this.Gt) je.checkEventTriggerConditions(ee.event, (le => {
                  if (!this.Kt(je, ee.properties)) return;
                  const Me = (je.group.conditions.events || []).filter((Qe => Qe.name === ee.event)),
                    ae = this._instance.get_property(bM);
                  Me.some((Qe => !Qe.properties || 0 === Qe.properties.length || hn(Qe.properties, ee.properties, ae))) && (je.activateTrigger(le, Qe), this.updateActiveTriggers(Qe), this.Bt(le))
                }), Qe)
              } catch (ee) {
                Gn.error("Could not activate event trigger for trigger groups", ee)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ee) {
            for (const je of this.Gt) {
              var Qe;
              const le = je.group,
                Me = le.id,
                ae = le.sampleRate,
                Re = "$posthog_sr_group_sampling_" + Me,
                ne = this._instance.get_property(Re);
              let Ye = null,
                re = !1,
                oe = !1,
                Ke = !1;
              if (oM(ne)) {
                const Qe = ne.sessionId,
                  je = ne.sampleRate,
                  le = ne.sampled;
                re = "string" == typeof Qe && Qe !== ee, oe = fM(je) && je !== ae, Ye = Qe === ee && fM(je) && je === ae && NM(le) ? le : null
              } else Ye = ne === ee || null, re = "string" == typeof ne && ne !== ee, Ke = ne === ee;
              const ie = re || oe || Ke || !NM(Ye),
                Ae = ie ? mn(ee + Me, ae) : Ye;
              ie && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Me,
                group_name: le.name,
                sampleRate: ae,
                isSampled: Ae
              }), this.Qt.set(Me, Ae), null === (Qe = this._instance.persistence) || void 0 === Qe || Qe.register({
                [Re]: {
                  sessionId: ee,
                  sampleRate: ae,
                  sampled: Ae
                }
              })
            }
            this.updateActiveTriggers(ee)
          }
          ensureSamplingDecision(ee) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var ee, Qe, je;
            null === (ee = this._instance.persistence) || void 0 === ee || ee.unregister("$session_is_sampled"), null === (Qe = this._instance.persistence) || void 0 === Qe || Qe.unregister("$replay_sample_rate"), null === (je = this._instance.persistence) || void 0 === je || je.unregister("$session_past_minimum_duration");
            for (const Re of this.Gt) {
              var le, Me, ae;
              const ee = Re.group.id;
              null === (le = this._instance.persistence) || void 0 === le || le.unregister("$posthog_sr_group_event_trigger_" + ee), null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$posthog_sr_group_url_trigger_" + ee), null === (ae = this._instance.persistence) || void 0 === ae || ae.unregister("$posthog_sr_group_sampling_" + ee)
            }
          }
          updateActiveTriggers(ee) {
            const Qe = [];
            for (const je of this.Gt) {
              const le = je.group,
                Me = le.id,
                ae = "trigger_activated" === je.triggerStatus(ee),
                Re = !0 === this.Qt.get(Me);
              ae && Qe.push({
                id: Me,
                name: le.name,
                matched: !0,
                sampled: Re
              })
            }
            this._instance.register_for_session({
              [Ea]: Qe
            })
          }
          hasPendingTriggers(ee) {
            for (const Qe of this.Gt)
              if ("trigger_pending" === Qe.triggerStatus(ee)) return !0;
            return !1
          }
          getPendingTriggerConditions(ee) {
            return this.Gt.flatMap((Qe => "trigger_pending" !== Qe.triggerStatusNoSideEffects(ee) ? [] : Qe.getPendingTriggerConditions(ee).map((ee => `trigger group "${Qe.group.name}": ${ee}`))))
          }
          stop() {
            var ee;
            null === (ee = this.Wt) || void 0 === ee || ee.call(this), this.Wt = void 0, this.Gt.forEach((ee => ee.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ee, Qe) {
            const je = ee.group.conditions.properties;
            return !je || 0 === je.length || hn(je, Qe, this._instance.get_property(bM))
          }
          Jt(ee) {
            this.Gt.forEach((ee => ee.stop())), this.Gt = [], this.Qt.clear();
            for (const Qe of ee) {
              const ee = new hR(this._instance, Qe, ((ee, je) => {
                this.qt("linked_flag_matched", {
                  flag: ee,
                  variant: je,
                  group_id: Qe.id,
                  group_name: Qe.name
                }), this.Bt()
              }));
              this.Gt.push(ee)
            }
          }
        };
      const zn = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Ln = 1e5,
        Tn = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Un = [],
        qn = () => !1,
        Jn = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Wn = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Cn = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        yn = "Accommodation AdministrativeArea Country Place State".split(" "),
        In = {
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
            potentialAction: Wn,
            publisher: Cn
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
            item: Un
          },
          Offer: {
            seller: Cn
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
            manufacturer: Cn,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Cn,
            areaServed: yn,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Un
          }
        },
        Hn = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), In.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), In.Event],
          [Cn, In.Organization],
          [yn, In.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), In.Product]
        ];

      function sn(ee, Qe) {
        return RM.call(ee, Qe) ? ee[Qe] : void 0
      }

      function bn(ee) {
        const Qe = typeof ee;
        return AM(ee) || "string" === Qe || "number" === Qe || "boolean" === Qe
      }

      function dn(ee, Qe) {
        return Qe && function(ee) {
          return iM(ee) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ee.trim())
        }(ee) ? Qe(ee.trim()) || void 0 : ee
      }

      function kn(ee, Qe) {
        return YM(ee) && ee.every(bn) ? ee.map((ee => dn(ee, Qe))).filter((ee => !KM(ee))) : bn(ee) ? dn(ee, Qe) : void 0
      }

      function On(ee, Qe) {
        if ("string" != typeof ee) return;
        const je = ee.trim(),
          le = je.indexOf("#"),
          Me = 0 > le ? je : je.slice(le + 1);
        if (Me && !(0 > le && (/^[a-z][a-z\d+.-]*:/i.test(je) || je.includes("/") || je.includes("?")))) try {
          return Qe(Me) ? Me : void 0
        } catch (ee) {
          return
        }
      }

      function Xn(ee) {
        if (RM.call(In, ee)) return In[ee];
        for (const [Qe, je] of Hn)
          if (Qe.includes(ee)) return je
      }

      function xn(ee, Qe, je) {
        Object.defineProperty(ee, Qe, {
          configurable: !0,
          enumerable: !0,
          value: je,
          writable: !0
        })
      }

      function En(ee, Qe, je, le) {
        if (YM(ee)) {
          const Me = ee.map((ee => En(ee, Qe, je, le))).filter((ee => !KM(ee)));
          return Me.length ? Me : void 0
        }
        return Vn(ee, Qe, je, le) || void 0
      }

      function Vn(ee, Qe, je, le) {
        if (!oM(ee) || ! function(ee) {
            return ee.remainingNodes ? (ee.remainingNodes--, !0) : (ee.exceeded = !0, !1)
          }(je)) return null;
        const Me = sn(ee, "@type"),
          ae = function(ee) {
            const Qe = new Set,
              je = "string" == typeof ee ? [ee] : YM(ee) ? ee : [],
              le = [];
            for (const Me of je) {
              if ("string" != typeof Me) continue;
              const ee = Me.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ee.length && Tn.test(ee) && !Qe.has(ee) && (Qe.add(ee), le.push(ee), 20 === le.length)) break
            }
            return le
          }(Me),
          Re = ae.filter((ee => !!Xn(ee) && (!le || !le.length || le.includes(ee)))),
          ne = {};
        for (const re of Jn) {
          const le = "@type" === re ? ae.length ? "string" == typeof Me ? ae[0] : ae : void 0 : "@id" === re ? On(sn(ee, re), Qe) : kn(sn(ee, re), je.maskUrl);
          KM(le) || xn(ne, re, le)
        }
        for (const re of Re) {
          const le = Xn(re);
          for (const Me of Object.keys(le)) {
            const ae = sn(ee, Me),
              Re = le[Me];
            if (!0 === Re) {
              const ee = kn(ae, je.maskUrl);
              KM(ee) || xn(ne, Me, ee)
            } else {
              const ee = En(ae, Qe, je, Re);
              KM(ee) || xn(ne, Me, ee)
            }
          }
        }
        const Ye = En(sn(ee, "@graph"), Qe, je);
        return KM(Ye) || xn(ne, "@graph", Ye), Object.keys(ne).length ? ne : null
      }

      function un(ee, Qe, je) {
        if (!oM(ee)) return null;
        const Me = sn(ee, "@context");
        if ("string" != typeof Me || !/^https?:\/\/schema\.org\/?$/.test(Me)) return null;
        const ae = Vn(ee, Qe, je);
        return ae ? le({
          "@context": "https://schema.org"
        }, ae) : null
      }

      function Zn(ee) {
        var Qe;
        return "SCRIPT" === ee.nodeName && "application/ld+json" === (null === (Qe = ee.getAttribute("type")) || void 0 === Qe ? void 0 : Qe.trim().toLowerCase())
      }

      function Dn(ee, Qe, je) {
        if ("string" == typeof Qe ? ee.classList.contains(Qe) : Qe && Array.from(ee.classList).some((ee => (Qe.lastIndex = 0, Qe.test(ee))))) return !0;
        try {
          return !!je && ee.matches(je)
        } catch (ee) {
          return !1
        }
      }

      function eY(ee, Qe, je) {
        for (let le = ee; le;) {
          if (Dn(le, Qe, je)) return !0;
          const ee = le.parentNode;
          le = le.parentElement || (ee && ee.nodeType === ee.DOCUMENT_FRAGMENT_NODE ? ee.host : null)
        }
        return !1
      }

      function QY(ee) {
        return Zn(ee) ? [ee] : ee.nodeType !== ee.ELEMENT_NODE ? [] : Array.from(ee.querySelectorAll("script")).filter(Zn)
      }

      function jY(ee) {
        return oM(ee) ? ee.network_timing : ee
      }
      const lY = TM("[SessionRecording]"),
        MY = [1, 2, 3, 4, 5, 6, 7, 12],
        aY = ee => ({
          rrwebMethod: ee,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function RY() {
        var ee;
        return null == MM || null === (ee = MM.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.rrweb
      }

      function nY() {
        var ee;
        return null === (ee = RY()) || void 0 === ee ? void 0 : ee.record
      }

      function YY(ee) {
        try {
          return JSON.stringify(ee)
        } catch (Qe) {
          if (Qe instanceof RangeError) throw Qe;
          return JSON.stringify(ee, gR())
        }
      }

      function rY(ee) {
        return Kn(function(ee, Qe) {
          void 0 === Qe && (Qe = {});
          var je = function() {
              var ee = 4294967295;
              return {
                p(Qe) {
                  for (var je = ee, le = 0; Qe.length > le; ++le) je = Yn[255 & je ^ Qe[le]] ^ je >>> 8;
                  ee = je
                },
                d: () => 4294967295 ^ ee
              }
            }(),
            le = ee.length;
          je.p(ee);
          var Me, ae, Re, ne, Ye = (ne = 10 + ((Me = Qe).filename && Me.filename.length + 1 || 0), function(ee, Qe, je, le, Me, ae) {
              var Re = ee.length,
                ne = new LR(le + Re + 5 * (1 + Math.floor(Re / 7e3)) + 8),
                Ye = ne.subarray(le, ne.length - 8),
                re = 0;
              if (!Qe || 8 > Re)
                for (var oe = 0; Re >= oe; oe += 65535) {
                  var Ke = oe + 65535;
                  Re > Ke ? re = an(Ye, re, ee.subarray(oe, Ke)) : (Ye[oe] = ae, re = an(Ye, re, ee.subarray(oe, Re)))
                } else {
                  for (var ie = nn[Qe - 1], Ae = ie >>> 13, we = 8191 & ie, fe = (1 << je) - 1, Ne = new TR(32768), Pe = new TR(fe + 1), me = Math.ceil(je / 3), pe = 2 * me, ce = function(Qe) {
                      return (ee[Qe] ^ ee[Qe + 1] << me ^ ee[Qe + 2] << pe) & fe
                    }, ve = new UR(25e3), Se = new TR(288), he = new TR(32), Ge = 0, Fe = 0, ge = (oe = 0, 0), te = 0, Be = 0; Re > oe; ++oe) {
                    var ze = ce(oe),
                      Le = 32767 & oe,
                      Te = Pe[ze];
                    if (Ne[Le] = Te, Pe[ze] = Le, oe >= te) {
                      var Ue = Re - oe;
                      if ((Ge > 7e3 || ge > 24576) && Ue > 423) {
                        re = Rn(ee, Ye, 0, ve, Se, he, Fe, ge, Be, oe - Be, re), ge = Ge = Fe = 0, Be = oe;
                        for (var qe = 0; 286 > qe; ++qe) Se[qe] = 0;
                        for (qe = 0; 30 > qe; ++qe) he[qe] = 0
                      }
                      var Je = 2,
                        We = 0,
                        Ce = we,
                        ye = Le - Te & 32767;
                      if (Ue > 2 && ze == ce(oe - ye))
                        for (var Ie = Math.min(Ae, Ue) - 1, He = Math.min(32767, oe), se = Math.min(258, Ue); He >= ye && --Ce && Le != Te;) {
                          if (ee[oe + Je] == ee[oe + Je - ye]) {
                            for (var be = 0; se > be && ee[oe + be] == ee[oe + be - ye]; ++be);
                            if (be > Je) {
                              if (Je = be, We = ye, be > Ie) break;
                              var de = Math.min(ye, be - 2),
                                ke = 0;
                              for (qe = 0; de > qe; ++qe) {
                                var Oe = oe - ye + qe + 32768 & 32767,
                                  Xe = Oe - Ne[Oe] + 32768 & 32767;
                                Xe > ke && (ke = Xe, Te = Oe)
                              }
                            }
                          }
                          ye += (Le = Te) - (Te = Ne[Le]) + 32768 & 32767
                        }
                      if (We) {
                        ve[ge++] = 268435456 | IR[Je] << 18 | HR[We];
                        var xe = 31 & IR[Je],
                          Ee = 31 & HR[We];
                        Fe += qR[xe] + JR[Ee], ++Se[257 + xe], ++he[Ee], te = oe + Je, ++Ge
                      } else ve[ge++] = ee[oe], ++Se[ee[oe]]
                    }
                  }
                  re = Rn(ee, Ye, ae, ve, Se, he, Fe, ge, Be, oe - Be, re)
                }
              return uR(ne, 0, le + VR(re) + 8)
            }(ae = ee, null == (Re = Qe).level ? 6 : Re.level, null == Re.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(ae.length)))) : 12 + Re.mem, ne, 0, !0)),
            re = Ye.length;
          return function(ee, Qe) {
            var je = Qe.filename;
            if (ee[0] = 31, ee[1] = 139, ee[2] = 8, ee[8] = 2 > Qe.level ? 4 : 9 == Qe.level ? 2 : 0, ee[9] = 3, 0 != Qe.mtime && rn(ee, 4, Math.floor(new Date(Qe.mtime || Date.now()) / 1e3)), je) {
              ee[3] = 8;
              for (var le = 0; je.length >= le; ++le) ee[le + 10] = je.charCodeAt(le)
            }
          }(Ye, Qe), rn(Ye, re - 8, je.d()), rn(Ye, re - 4, le), Ye
        }(function(ee) {
          var Qe = ee.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ee);
          for (var je = new LR(ee.length + (ee.length >>> 1)), le = 0, Me = function(ee) {
              je[le++] = ee
            }, ae = 0; Qe > ae; ++ae) {
            if (le + 5 > je.length) {
              var Re = new LR(le + 8 + (Qe - ae << 1));
              Re.set(je), je = Re
            }
            var ne = ee.charCodeAt(ae);
            128 > ne ? Me(ne) : 2048 > ne ? (Me(192 | ne >>> 6), Me(128 | 63 & ne)) : ne > 55295 && 57344 > ne ? (Me(240 | (ne = 65536 + (1047552 & ne) | 1023 & ee.charCodeAt(++ae)) >>> 18), Me(128 | ne >>> 12 & 63), Me(128 | ne >>> 6 & 63), Me(128 | 63 & ne)) : (Me(224 | ne >>> 12), Me(128 | ne >>> 6 & 63), Me(128 | 63 & ne))
          }
          return uR(je, 0, le)
        }(YY(ee))), !0)
      }

      function oY(ee) {
        return KY.apply(this, arguments)
      }

      function KY() {
        return KY = ae((function*(ee) {
          const Qe = yield function(ee) {
            return gM.apply(this, arguments)
          }(YY(ee), Nn.DEBUG, {
            rethrow: !0
          });
          return Kn(new Uint8Array(yield Qe.arrayBuffer()), !0)
        })), KY.apply(this, arguments)
      }
      let iY, AY;
      const wY = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let fY = !1;

      function NY(ee) {
        var Qe;
        return YM(ee) && 0 === ee.length ? (iY = null !== (Qe = iY) && void 0 !== Qe ? Qe : rY([]), iY) : rY(ee)
      }

      function PY(ee) {
        return mY.apply(this, arguments)
      }

      function mY() {
        return (mY = ae((function*(ee) {
          var Qe;
          return YM(ee) && 0 === ee.length ? iY || (AY = null !== (Qe = AY) && void 0 !== Qe ? Qe : oY([]).then((ee => (iY = ee, ee))).catch((ee => {
            throw iY = void 0, AY = void 0, ee
          })), AY) : oY(ee)
        }))).apply(this, arguments)
      }

      function pY(ee) {
        return wY && !fY && function(ee) {
          return 2 === ee.type || 3 === ee.type && (0 === ee.data.source || 8 === ee.data.source)
        }(ee)
      }

      function cY(ee) {
        return {
          event: ee,
          size: BR(ee)
        }
      }

      function vY(ee, Qe) {
        return le(le({}, ee), {}, {
          data: Qe,
          cv: "2024-10"
        })
      }

      function SY(ee, Qe) {
        return le(le({}, ee), {}, {
          cv: "2024-10",
          data: le(le({}, ee.data), Qe)
        })
      }

      function hY(ee) {
        try {
          if (2 === ee.type) return cY(vY(ee, rY(ee.data)));
          if (3 === ee.type && 0 === ee.data.source) return cY(SY(ee, {
            texts: NY(ee.data.texts),
            attributes: NY(ee.data.attributes),
            removes: NY(ee.data.removes),
            adds: NY(ee.data.adds)
          }));
          if (3 === ee.type && 8 === ee.data.source) return cY(SY(ee, {
            adds: ee.data.adds ? rY(ee.data.adds) : void 0,
            removes: ee.data.removes ? rY(ee.data.removes) : void 0
          }))
        } catch (ee) {
          lY.warn("could not compress event - will use uncompressed event", ee)
        }
        return {
          event: ee,
          size: tR(ee)
        }
      }

      function GY() {
        return (GY = ae((function*(ee) {
          try {
            if (2 === ee.type) return cY(vY(ee, yield oY(ee.data)));
            if (3 === ee.type && 0 === ee.data.source) {
              const [Qe, je, le, Me] = yield Promise.all([PY(ee.data.texts), PY(ee.data.attributes), PY(ee.data.removes), PY(ee.data.adds)]);
              return cY(SY(ee, {
                texts: Qe,
                attributes: je,
                removes: le,
                adds: Me
              }))
            }
            if (3 === ee.type && 8 === ee.data.source) {
              const [Qe, je] = yield Promise.all([ee.data.adds ? oY(ee.data.adds) : void 0, ee.data.removes ? oY(ee.data.removes) : void 0]);
              return cY(SY(ee, {
                adds: Qe,
                removes: je
              }))
            }
          } catch (Qe) {
            return (ee => {
              if (!ee || "object" != typeof ee) return !1;
              const Qe = "name" in ee ? String(ee.name) : "";
              return (ee => !(!ee || "object" != typeof ee) && "NotReadableError" === ("name" in ee ? String(ee.name) : ""))(ee) || Qe === vM
            })(Qe) && (fY = !0), lY.warn("could not compress event asynchronously - trying synchronous compression", Qe), hY(ee)
          }
          return {
            event: ee,
            size: tR(ee)
          }
        }))).apply(this, arguments)
      }

      function FY(ee, Qe) {
        return 5 === ee.type && ee.data.tag === Qe
      }

      function gY(ee) {
        return FY(ee, "sessionIdle")
      }

      function tY(ee) {
        return FY(ee, "$session_ending")
      }

      function BY(ee) {
        return FY(ee, "$session_starting")
      }
      var zY = class {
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
          return gn(this._instance.get_property(Ha), this.sessionId)
        }
        get zt() {
          var ee;
          const Qe = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.sampleRate;
          return fM(Qe) ? Qe : null
        }
        get ie() {
          var ee, Qe;
          return null !== (ee = null === (Qe = this.re) || void 0 === Qe ? void 0 : Qe.getMinimumDuration(this.sessionId)) && void 0 !== ee ? ee : null
        }
        constructor(ee, Qe) {
          this._instance = ee, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ee, Qe, je) => {
            var le, Me, ae, Re;
            if (!je) return;
            if (ee === this.Xt && Qe === this.je) return;
            const ne = !je.noSessionId && (je.activityTimeout || je.sessionPastMaximumLength),
              Ye = this.Xt,
              re = this.je;
            var oe;
            if (ne && this.Vt("$session_ending", {
                currentSessionId: Ye,
                currentWindowId: re,
                nextSessionId: ee,
                nextWindowId: Qe,
                changeReason: je,
                lastActivityTimestamp: this.le,
                flushed_size: null === (oe = this.Be) || void 0 === oe ? void 0 : oe.currentTrackedSize(Ye)
              }), null === (le = this._instance.persistence) || void 0 === le || le.unregister("$debug_first_full_snapshot_timestamp"), null === (Me = RY()) || void 0 === Me || null === (ae = Me.resetMaxDepthState) || void 0 === ae || ae.call(Me), this.Vt("$session_id_change", {
                sessionId: ee,
                windowId: Qe,
                changeReason: je
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ee && this.je === Qe)) {
              const Qe = this.Xt !== ee && !1 !== this.de;
              this.de = "unknown", this.He(Qe)
            }
            ne && this.Vt("$session_starting", {
              previousSessionId: Ye,
              previousWindowId: re,
              nextSessionId: ee,
              nextWindowId: Qe,
              changeReason: je,
              lastActivityTimestamp: this.le
            }), null === (Re = this.re) || void 0 === Re || Re.makeSamplingDecisions(ee)
          }, this.Ue = !1, this.We = () => {
            var ee;
            return (null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ee, Qe;
            if (0 === this.Rt.data.length) return null;
            const je = null === (ee = this.Rt.data[0]) || void 0 === ee ? void 0 : ee.timestamp,
              le = null === (Qe = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Qe ? void 0 : Qe.timestamp;
            return fM(je) && fM(le) ? le - je : null
          }, this.Ge = () => {
            var ee, Qe;
            const je = this.ie;
            if (!fM(je)) return !1;
            if (null === (ee = null === (Qe = this._instance.config.session_recording) || void 0 === Qe ? void 0 : Qe.strictMinimumDuration) || void 0 === ee || !ee) {
              const ee = this.Qe;
              return fM(ee) && ee >= 0 && je > ee
            }
            if (this.We()) return !1;
            const le = this.Ve();
            return !!AM(le) || je > le || (null === (Me = this._instance.persistence) || void 0 === Me || Me.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Me
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == QM ? void 0 : QM.visibilityState) && ("visible" === QM.visibilityState && (this.Je = !0), this.Vt("window " + QM.visibilityState, {}))
          }, this.Je = null == Qe || Qe;
          const {
            sessionId: je,
            windowId: le,
            sessionStartTimestamp: Me
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = je, this.je = le, this._sessionStartTimestamp = Me, this.et = new vR(this._instance), this.Y = new cR(this._instance), this.tt = new SR(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || lY.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Pn(this._instance)
        }
        setDocumentWasEverVisible(ee) {
          ee && (this.Je = !0)
        }
        get ln() {
          var ee, Qe, je, le, Me, ae, Re, ne, Ye;
          const re = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.masking,
            oe = {
              maskAllInputs: null === (Qe = this._instance.config.session_recording) || void 0 === Qe ? void 0 : Qe.maskAllInputs,
              maskTextSelector: null === (je = this._instance.config.session_recording) || void 0 === je ? void 0 : je.maskTextSelector,
              blockSelector: null === (le = this._instance.config.session_recording) || void 0 === le ? void 0 : le.blockSelector,
              maskAllElementAttributes: null === (Me = this._instance.config.session_recording) || void 0 === Me ? void 0 : Me.maskAllElementAttributes
            },
            Ke = null !== (ae = null == oe ? void 0 : oe.maskAllInputs) && void 0 !== ae ? ae : null == re ? void 0 : re.maskAllInputs,
            ie = null !== (Re = null == oe ? void 0 : oe.maskTextSelector) && void 0 !== Re ? Re : null == re ? void 0 : re.maskTextSelector,
            Ae = null !== (ne = null == oe ? void 0 : oe.blockSelector) && void 0 !== ne ? ne : null == re ? void 0 : re.blockSelector,
            we = null !== (Ye = null == oe ? void 0 : oe.maskAllElementAttributes) && void 0 !== Ye ? Ye : null == re ? void 0 : re.maskAllElementAttributes;
          return KM(Ke) && KM(ie) && KM(Ae) && KM(we) ? void 0 : {
            maskAllInputs: null == Ke || Ke,
            maskTextSelector: ie,
            blockSelector: Ae,
            maskAllElementAttributes: we
          }
        }
        un() {
          var ee;
          if (this.xe) return;
          const Qe = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.masking;
          if (wM(Qe)) return;
          const je = this._instance.config.session_recording,
            le = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ee => {
              const le = null == je ? void 0 : je[ee],
                Me = Qe[ee];
              return !KM(le) && le !== Me
            }));
          0 !== le.length && (this.xe = !0, lY.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + le.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == je ? void 0 : je.maskAllInputs,
              maskTextSelector: null == je ? void 0 : je.maskTextSelector,
              blockSelector: null == je ? void 0 : je.blockSelector,
              maskAllElementAttributes: null == je ? void 0 : je.maskAllElementAttributes
            },
            project: Qe
          }))
        }
        get cn() {
          var ee;
          return mM(null === (ee = this._instance.config.session_recording.canvasCapture) || void 0 === ee ? void 0 : ee.resolutionScale, .1, 1, TM("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ee, Qe, je, le, Me, ae, Re;
          const ne = this._instance.config.session_recording.captureCanvas,
            Ye = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.canvasRecording,
            re = null !== (Qe = null !== (je = null == ne ? void 0 : ne.recordCanvas) && void 0 !== je ? je : null == Ye ? void 0 : Ye.enabled) && void 0 !== Qe && Qe,
            oe = null !== (le = null !== (Me = null == ne ? void 0 : ne.canvasFps) && void 0 !== Me ? Me : null == Ye ? void 0 : Ye.fps) && void 0 !== le ? le : 4;
          let Ke = null !== (ae = null !== (Re = null == ne ? void 0 : ne.canvasQuality) && void 0 !== Re ? Re : null == Ye ? void 0 : Ye.quality) && void 0 !== ae ? ae : .4;
          if ("string" == typeof Ke) {
            const ee = parseFloat(Ke);
            Ke = isNaN(ee) ? .4 : ee
          }
          return {
            enabled: re,
            fps: mM(oe, 0, 12, TM("canvas recording fps"), 4),
            quality: mM(Ke, 0, 1, TM("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ee;
          const Qe = !!(null === (ee = this.ne) || void 0 === ee ? void 0 : ee.consoleLogRecordingEnabled),
            je = this._instance.config.enable_recording_console_log;
          return null != je ? je : Qe
        }
        get pK() {
          var ee, Qe, je;
          const le = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.networkPayloadCapture,
            Me = {
              recordHeaders: null === (Qe = this._instance.config.session_recording) || void 0 === Qe ? void 0 : Qe.recordHeaders,
              recordBody: null === (je = this._instance.config.session_recording) || void 0 === je ? void 0 : je.recordBody
            },
            ae = (null == Me ? void 0 : Me.recordHeaders) || (null == le ? void 0 : le.recordHeaders),
            Re = (null == Me ? void 0 : Me.recordBody) || (null == le ? void 0 : le.recordBody),
            ne = jY(this._instance.config.capture_performance),
            Ye = jY(null == le ? void 0 : le.capturePerformance),
            re = !!(NM(ne) ? ne : Ye);
          return ae || Re || re ? {
            recordHeaders: ae,
            recordBody: Re,
            recordPerformance: re
          } : void 0
        }
        vn() {
          var ee, Qe;
          const je = [],
            Me = null === (ee = MM.__PosthogExtensions__) || void 0 === ee || null === (ee = ee.rrwebPlugins) || void 0 === ee ? void 0 : ee.getRecordConsolePlugin;
          Me && this.hn && je.push(Me());
          const ae = null === (Qe = MM.__PosthogExtensions__) || void 0 === Qe || null === (Qe = Qe.rrwebPlugins) || void 0 === Qe ? void 0 : Qe.getRecordNetworkPlugin;
          if (this.pK && rM(ae))
            if (!JM.includes(jM.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ee = rM(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              je.push(ae(le(le({}, ((ee, Qe, je) => {
                const Me = {
                    payloadSizeLimitBytes: DM.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...DM.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Qe.payloadHostDenyList || [], ...DM.payloadHostDenyList]
                  },
                  ae = !1 !== ee.session_recording.recordHeaders && Qe.recordHeaders,
                  Re = !1 !== ee.session_recording.recordBody && Qe.recordBody,
                  ne = !1 !== ee.capture_performance && Qe.recordPerformance,
                  Ye = (ee => {
                    const Qe = ZM(ee);
                    return ee => ((null == ee ? void 0 : ee.requestBody) && (ee.requestBody = aa(ee.requestBody, ee.requestHeaders, Qe, "Request")), (null == ee ? void 0 : ee.responseBody) && (ee.responseBody = aa(ee.responseBody, ee.responseHeaders, Qe, "Response")), ee)
                  })(Me),
                  re = Qe => {
                    return Ye(((ee, Qe, je) => {
                      var le;
                      if (null == je ? void 0 : je(ee.name)) return;
                      const Me = WM(ee.name);
                      let ae = 0 === Qe.indexOf("http") ? null === (le = WM(Qe)) || void 0 === le ? void 0 : le.pathname : Qe;
                      "/" === ae && (ae = "");
                      const Re = null == Me ? void 0 : Me.pathname.replace(ae || "", "");
                      return Me && Re && Ma.some((ee => 0 === Re.indexOf(ee))) ? void 0 : ee
                    })((la((le = Qe).requestHeaders), la(le.responseHeaders), le), ee.api_host, je));
                    var le
                  },
                  oe = rM(ee.session_recording.maskNetworkRequestFn);
                return oe && rM(ee.session_recording.maskCapturedNetworkRequestFn) ? LM.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : oe && (ee.session_recording.maskCapturedNetworkRequestFn = Qe => {
                  const je = ee.session_recording.maskNetworkRequestFn({
                    url: Qe.name
                  });
                  return !je && Qe.isInitial ? je : le(le({}, Qe), {}, {
                    name: null == je ? void 0 : je.url
                  })
                }), Me.maskRequestFn = rM(ee.session_recording.maskCapturedNetworkRequestFn) ? Qe => {
                  var je, le;
                  const Me = re(Qe);
                  if (!Me) return;
                  const ae = Me.isInitial ? {
                      name: "",
                      entryType: Me.entryType,
                      startTime: Me.startTime,
                      duration: Me.duration,
                      endTime: Me.endTime,
                      timeOrigin: Me.timeOrigin,
                      timestamp: Me.timestamp,
                      isInitial: !0
                    } : void 0,
                    Re = null === (je = (le = ee.session_recording).maskCapturedNetworkRequestFn) || void 0 === je ? void 0 : je.call(le, Me);
                  return wM(Re) && ae ? (na.add(ae), ae) : null != Re ? Re : void 0
                } : ee => function(ee) {
                  if (!KM(ee)) return ee.requestBody = Ra(ee.requestBody, "Request"), ee.responseBody = Ra(ee.responseBody, "Response"), ee
                }(re(ee)), le(le(le({}, DM), Me), {}, {
                  recordHeaders: ae,
                  recordBody: Re,
                  recordPerformance: ne,
                  recordInitialRequests: ne,
                  streamNetworkBody: !0 === ee.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.pK, ee)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else lY.info("NetworkCapture not started because we are on localhost.");
          return je
        }
        pn(ee) {
          return this._instance.config.disable_capture_url_hashes ? cM(ee) : ee
        }
        mn(ee) {
          const Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? cM(ee) : this.pn(ee),
            je = this._instance.config.mask_personal_data_properties ? [...zn, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ee, Qe) {
            if (!ee || !Qe || !Qe.length) return ee;
            const je = ee.split("#"),
              le = je[1],
              Me = (je[0] || "").split("?"),
              ae = Me[1],
              Re = Me[0],
              ne = (ae || "").split("&"),
              Ye = [];
            for (let oe = 0; ne.length > oe; oe++) {
              const ee = ne[oe].split("=");
              YM(ee) && (Qe.includes(ee[0]) ? Ye.push(ee[0] + "=<masked>") : Ye.push(ne[oe]))
            }
            let re = Re;
            return null != ae && (re += "?" + Ye.join("&")), null != le && (re += "#" + le), re
          }(Qe, je))
        }
        gn(ee) {
          const Qe = this._instance.config.session_recording;
          if (Qe.maskCapturedNetworkRequestFn) {
            var je;
            const le = Qe.maskCapturedNetworkRequestFn({
              name: ee
            });
            return null !== (je = null == le ? void 0 : le.name) && void 0 !== je ? je : null == le ? void 0 : le.url
          }
          if (Qe.maskNetworkRequestFn) {
            const je = Qe.maskNetworkRequestFn({
              url: ee
            });
            return null == je ? void 0 : je.url
          }
          return ee
        }
        yn(ee) {
          try {
            return ee.rrwebMethod(), !0
          } catch (Qe) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ee.enqueuedAt || Date.now(),
              attempt: ee.attempt + 1,
              rrwebMethod: ee.rrwebMethod
            }) : lY.warn("could not emit queued rrweb event.", Qe, ee), !1
          }
        }
        Vt(ee, Qe) {
          return this.yn(aY((() => nY().addCustomEvent(ee, Qe))))
        }
        bn() {
          var ee;
          return this.ae && !0 === (null === (ee = this._instance.config.session_recording) || void 0 === ee ? void 0 : ee.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ee) {
          if (!this.bn()) return !1;
          try {
            const Qe = nY();
            return !!Qe && (Qe.addCustomEvent("$json_ld", ee), this.bn())
          } catch (ee) {
            return !1
          }
        }
        kn() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Qe;
            return null === (Qe = this._n) || void 0 === Qe ? void 0 : Qe.scan(ee)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Dl) return;
            const ee = new URL(Dl.location.href),
              Qe = this.mn(ee.origin + ee.pathname + ee.search);
            this.xn !== Qe && (this.xn = Qe, this.Vt("$url_changed", {
              href: Qe
            }))
          } catch (ee) {}
        }
        Cn() {
          if (this.ce.length) {
            const ee = [...this.ce];
            this.ce = [], ee.forEach((ee => {
              Date.now() - ee.enqueuedAt > 2e3 || this.yn(ee)
            }))
          }
        }
        jt() {
          return this.yn(aY((() => nY().takeFullSnapshot())))
        }
        get In() {
          var ee, Qe, je;
          if ((null === (ee = this.re) || void 0 === ee ? void 0 : ee.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var le;
            const ee = null === (le = this._instance.config.session_recording) || void 0 === le ? void 0 : le.trigger_pending_buffer_interval_millis;
            return fM(ee) && Number.isFinite(ee) && ee >= 1e3 && 36e5 >= ee ? ee : 6e4
          }
          return null !== (Qe = null === (je = this._instance.config.session_recording) || void 0 === je ? void 0 : je.full_snapshot_interval_millis) && void 0 !== Qe ? Qe : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const ee = this.In;
          ee && (this.Tn = setInterval((() => {
            this.jt()
          }), ee))
        }
        Bt(ee) {
          "event" === ee && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var ee;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ee = this._n) || void 0 === ee || ee.scan(), clearInterval(this.Tn), lY.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ee;
          this.Y.urlBlocked && (null === (ee = this._n) || void 0 === ee || ee.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), lY.info("recording resumed"))
        }
        $n(ee, Qe) {
          var je;
          if ("event" === ee && this.Rn(), !this.ue && (null === (je = this.re) || void 0 === je ? void 0 : je.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var le, Me;
              const je = "url" === ee ? sa : ba;
              null === (le = this._instance.persistence) || void 0 === le || le.register({
                [je]: this.sessionId
              }), null === (Me = this.re) || void 0 === Me || Me.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ee + "_trigger_matched", {
                ["url" === ee ? "matchedUrl" : "matchedEvent"]: Qe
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
          const ee = this._instance.get_property("$session_recording_remote_config");
          if (!ee) return;
          let Qe;
          try {
            Qe = oM(ee) ? ee : JSON.parse(ee)
          } catch (ee) {
            return void lY.warn("persisted remote config for session recording is invalid and will be ignored", ee)
          }
          if (!this.isStarted && !this.Ue) {
            var je;
            const le = null !== (je = Qe.cache_timestamp) && void 0 !== je ? je : Date.now();
            if (Date.now() - le > 36e5) return void lY.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: le,
              persistedConfig: ee
            })
          }
          return Qe
        }
        On(ee, Qe, je) {
          this._instance.get_property(ee) && (Qe(), je())
        }
        start(ee) {
          var Qe, je;
          const le = this.ne;
          if (!le) return void lY.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ee = !1 !== this.de && !this.we;
            this.Ke(ee ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ee, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Me,
            windowId: ae,
            sessionStartTimestamp: Re
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Me, this.je = ae, this._sessionStartTimestamp = Re, this.Ln(), null === (Qe = this._instance.persistence) || void 0 === Qe || Qe.unregister("$debug_first_full_snapshot_timestamp"), (null == le ? void 0 : le.endpoint) && (this.oe = null == le ? void 0 : le.endpoint), this.re = 2 === (null == le ? void 0 : le.version) && (null == le ? void 0 : le.triggerGroups) && le.triggerGroups.length > 0 ? new Bn(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new tn(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(le), null === (je = this.Wt) || void 0 === je || je.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ee, Qe) => this.$n(ee, Qe))), this.On(Wa, (() => {
            this.overrideSampling()
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(Wa)
          })), this.On(Ca, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(Ca)
          })), this.On(Ia, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(Ia)
          })), this.On(ya, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(ya)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (qM(Dl, "beforeunload", this.Ze), qM(Dl, "pagehide", this.en), qM(Dl, "offline", this.nn), qM(Dl, "online", this.rn), qM(QM, "visibilitychange", this.sn), !this.De && rM(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && rM(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ee, Qe, je) => {
              var le;
              null === (le = this.Ne) || void 0 === le || le.call(this), this.Ne = void 0, this.qe(ee, Qe, je)
            }))
          })) : rM(this.Yt.on) || lY.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), wM(this.Le) && (this.Le = this._instance.on("eventCaptured", (ee => {
            try {
              if ("$pageview" === ee.event) {
                const Qe = (null == ee ? void 0 : ee.properties.$current_url) ? this.mn(ee.properties.$current_url) : "";
                if (!Qe) return;
                this.Vt("$pageview", {
                  href: Qe
                })
              }
            } catch (ee) {
              lY.error("Could not add $pageview to rrweb session", ee)
            }
          }))), "active" === this.status && this.qt(ee || "recording_initialized"))
        }
        Fn() {
          var ee, Qe, je, le, Me, ae;
          null == Dl || Dl.removeEventListener("beforeunload", this.Ze), null == Dl || Dl.removeEventListener("pagehide", this.en), null == Dl || Dl.removeEventListener("offline", this.nn), null == Dl || Dl.removeEventListener("online", this.rn), null == QM || QM.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ee = this.Le) || void 0 === ee || ee.call(this), this.Le = void 0, null === (Qe = this.Wt) || void 0 === Qe || Qe.call(this), this.Wt = void 0, null === (je = this.De) || void 0 === je || je.call(this), this.De = void 0, null === (le = this.Fe) || void 0 === le || le.call(this), this.Fe = void 0, null === (Me = this.Ne) || void 0 === Me || Me.call(this), this.Ne = void 0, null === (ae = this.re) || void 0 === ae || ae.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ee, Qe;
          null === (ee = this.Bn) || void 0 === ee || ee.stop(), this.ce = [], null === (Qe = this._n) || void 0 === Qe || Qe.stop(), this._n = void 0, this.ae = !1;
          try {
            var je;
            null === (je = this.se) || void 0 === je || je.call(this)
          } catch (ee) {
            lY.warn("could not stop rrweb", ee)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ee = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ee === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), lY.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), lY.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), lY.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(ee) {
          this.Ue = !0, this.le = Date.now();
          try {
            var Qe, je;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Qe = RY()) || void 0 === Qe || null === (je = Qe.resetSnapshotCostState) || void 0 === je || je.call(Qe), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ee ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ee) {
          let {
            preserveLogDedup: Qe = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !KM(ee), this.Hn = ee, KM(ee)) return void(Qe || (this.Vn = void 0));
          if (this.Ue) return;
          const je = `${this.sessionId}:${ee}`;
          je !== this.Vn && (this.Vn = je, lY.info(`holding buffer: ${ee}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ee = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ee && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), lY.info("discarded")
        }
        Qn(ee, Qe, je, le, Me) {
          if (-1 === je) return this.me += 1, void lY.warn("could not stringify event - dropping it to keep the rest of the recording");
          const ae = {
            $snapshot_bytes: je,
            $snapshot_data: Qe,
            $session_id: le,
            $window_id: Me
          };
          "disabled" !== this.status ? (this.Zn(ee, le), this.Jn(ae)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ee) {
            this.Se || (this.Se = !0, lY.error("could not track full snapshot cost", ee))
          }
        }
        Xn() {
          var ee, Qe;
          const je = null === (ee = RY()) || void 0 === ee || null === (Qe = ee.getLastSnapshotCost) || void 0 === Qe ? void 0 : Qe.call(ee);
          je && je !== this.Wn && (this.Wn = je, 500 > je.durationMs || lY.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(je.durationMs),
            stylesheetMs: Math.round(je.stylesheetMs),
            nodeCount: je.nodeCount,
            cssRuleCount: je.cssRuleCount,
            nonDeferrableCssRuleCount: je.nonDeferrableCssRuleCount,
            deferredStylesheetCount: je.deferredStylesheetCount
          }))
        }
        Zn(ee, Qe) {
          2 !== ee.type ? 3 === ee.type && (KM(this.Te) || this.Te === Qe || this.Re === Qe || (this.Re = Qe, lY.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Qe
          }), this.jt())) : this.Te = Qe
        }
        Yn(ee) {
          ee.counted && ee.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ee.counted = !1, this.Ae = this.Ae.filter((Qe => Qe !== ee))
        }
        ti(ee, Qe, je) {
          ee.processed || ee.generation !== this.Oe || (ee.processed = !0, this.Qn(ee.event, Qe, je, ee.targetSessionId, ee.targetWindowId))
        }
        ei(ee) {
          try {
            let Qe, je = ee.event;
            if (ee.compressionEnabled) try {
              ({
                event: je,
                size: Qe
              } = hY(ee.event))
            } catch (ee) {
              lY.warn("could not process queued compression event - will use uncompressed event", ee)
            }
            KM(Qe) && (Qe = tR(ee.event));
            try {
              this.ti(ee, je, Qe)
            } catch (ee) {
              lY.warn("could not capture queued compression event", ee)
            }
          } finally {
            this.Yn(ee)
          }
        }
        Xe() {
          [...this.Ae].forEach((ee => {
            try {
              this.ei(ee)
            } catch (ee) {
              lY.warn("could not drain queued compression event", ee)
            }
          }))
        }
        ni(ee, Qe, je, le) {
          var Me = this;
          const Re = {
            event: ee,
            compressionEnabled: Qe,
            targetSessionId: je,
            targetWindowId: le,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Re), this.$e += 1;
          const ne = (Ye = ae((function*() {
            try {
              if (Re.processed) return;
              let je, le;
              try {
                const Me = Qe ? pY(ee) ? yield function(ee) {
                  return GY.apply(this, arguments)
                }(ee): hY(ee): {
                  event: ee,
                  size: tR(ee)
                };
                je = Me.event, le = Me.size
              } catch (Qe) {
                lY.warn("could not process queued compression event - will use uncompressed event", Qe), je = ee, le = tR(ee)
              }
              Me.ti(Re, je, le)
            } finally {
              Me.Yn(Re)
            }
          })), function() {
            return Ye.apply(this, arguments)
          });
          var Ye;
          this.jn = this.jn ? this.jn.catch((() => {})).then(ne) : ne()
        }
        onRRwebEmit(ee) {
          var Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ee || !oM(ee)) return;
          if (4 === ee.type) {
            const Qe = this.mn(ee.data.href);
            if (this.xn = Qe, !Qe) return;
            ee.data.href = Qe
          } else this.Sn();
          if (null === (Qe = this.re) || void 0 === Qe || Qe.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ee, Qe) => this.$n(ee, Qe))), this.Y.urlBlocked && (5 !== (oe = ee).type || "recording paused" !== oe.data.tag)) return;
          2 === ee.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Ke = this.Bn) || void 0 === Ke || Ke.reset(), null === (ie = this._instance.persistence) || void 0 === ie || ie.register_once({
            $debug_first_full_snapshot_timestamp: ee.timestamp
          }, void 0));
          const Ae = 2 === ee.type && (null === (je = this.re) || void 0 === je ? void 0 : je.hasPendingTriggers(this.sessionId));
          Ae && this.ii();
          const we = this.Bn ? this.Bn.throttleMutations(ee) : ee;
          if (!we) return void(!0 === this.de && this.he++);
          const fe = function(ee) {
              const Qe = ee;
              if (Qe && oM(Qe) && 6 === Qe.type && oM(Qe.data) && "rrweb/console@1" === Qe.data.plugin) {
                Qe.data.payload.payload.length > 10 && (Qe.data.payload.payload = Qe.data.payload.payload.slice(0, 10), Qe.data.payload.payload.push("...[truncated]"));
                const je = [];
                for (let ee = 0; Qe.data.payload.payload.length > ee; ee++) je.push(Qe.data.payload.payload[ee] && Qe.data.payload.payload[ee].length > 2e3 ? Qe.data.payload.payload[ee].slice(0, 2e3) + "...[truncated]" : Qe.data.payload.payload[ee]);
                return Qe.data.payload.payload = je, ee
              }
              return ee
            }(we),
            Ne = function(ee) {
              return tY(ee) ? ee.data.payload : null
            }(fe),
            Pe = function(ee) {
              return BY(ee) ? ee.data.payload : null
            }(fe),
            me = function(ee) {
              return gY(ee) ? ee.data.payload : null
            }(fe);
          Ne || Pe ? (null == Ne ? void 0 : Ne.lastActivityTimestamp) && (fe.timestamp = Ne.lastActivityTimestamp) : (null == me ? void 0 : me.sessionId) || this.ri(fe);
          const pe = null !== (le = null !== (Me = null !== (ae = null == Ne ? void 0 : Ne.currentSessionId) && void 0 !== ae ? ae : null == Pe ? void 0 : Pe.nextSessionId) && void 0 !== Me ? Me : null == me ? void 0 : me.sessionId) && void 0 !== le ? le : this.Xt,
            ce = null !== (Re = null !== (ne = null !== (Ye = null == Ne ? void 0 : Ne.currentWindowId) && void 0 !== Ye ? Ye : null == Pe ? void 0 : Pe.nextWindowId) && void 0 !== ne ? ne : null == me ? void 0 : me.windowId) && void 0 !== Re ? Re : this.je;
          if (!0 === this.de && ! function(ee) {
              return gY(ee) || tY(ee) || BY(ee)
            }(fe)) return void(function(ee) {
            return 2 === ee.type || 4 === ee.type || 3 === ee.type && 9 !== ee.data.source
          }(fe) && this.he++);
          2 === fe.type && (this.he = 0), me && (fe.timestamp = me.lastActivityTimestamp + me.threshold);
          const ve = this.ae;
          this.ae = !0, Ae ? this.kn(!0) : ve || this.kn();
          const Se = null === (re = this._instance.config.session_recording.compress_events) || void 0 === re || re;
          if (5 === fe.type && "$json_ld" === fe.data.tag) {
            let Qe;
            try {
              Qe = Dl ? this.mn(Dl.location.href) : void 0
            } catch (ee) {}
            fe.data.href = Qe
          }
          if (this.$e > 0 || Se && pY(fe)) return void this.ni(fe, Se, pe, ce);
          const {
            event: he,
            size: Ge
          } = Se ? hY(fe) : {
            event: fe,
            size: tR(fe)
          };
          this.Qn(fe, he, Ge, pe, ce)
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
          }) : lR
        }
        log(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var je;
          null === (je = this._instance.sessionRecording) || void 0 === je || je.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Qe,
                trace: [],
                payload: [JSON.stringify(ee)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var ee;
          null === (ee = this._instance.persistence) || void 0 === ee || ee.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(ee) {
          this.$n(ee), this.Rn()
        }
        oi() {
          try {
            var ee;
            const Qe = null == Dl || null === (ee = Dl.location) || void 0 === ee ? void 0 : ee.href;
            if (!Qe) return;
            const je = this.mn(Qe);
            if (!je) return;
            return new URL(je).hostname || void 0
          } catch (ee) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ee => 5 === (null == ee ? void 0 : ee.type) && !tY(ee) && !BY(ee)))
        }
        li() {
          var ee, Qe;
          return null !== (ee = null === (Qe = this.re) || void 0 === Qe ? void 0 : Qe.getPendingTriggerConditions(this.sessionId)) && void 0 !== ee ? ee : []
        }
        ui(ee) {
          if ("buffering" !== ee) return KM(this.ci) || this._instance.register_for_session({
            [Va]: []
          }), void(this.ci = void 0);
          const Qe = this.li();
          if (0 === Qe.length) return KM(this.ci) || this._instance.register_for_session({
            [Va]: []
          }), void(this.ci = void 0);
          const je = Qe.join(", "),
            le = `${this.sessionId}:${je}`;
          le !== this.ci && (this.ci = le, this._instance.register_for_session({
            [Va]: Qe
          }), lY.info(`buffering: ${je}`))
        }
        di() {
          var ee;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.hi) && fn.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, fn.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ee = fn.Dt(this.an);
          fn.Pt(this.an), oM(ee) && YM(ee.data) && 0 !== ee.data.length && YM(ee.sizes) && ee.sizes.length === ee.data.length && fM(ee.size) && ee.sessionId === this.Xt && ee.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ee))
        }
        Ye() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Qe;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ee && this.fi(), this.Rt);
          const je = this.Rt;
          null === (Qe = this.re) || void 0 === Qe || Qe.ensureSamplingDecision(this.sessionId);
          const Me = this.Ge(),
            ae = this.status;
          if (this.ui(ae), "buffering" === ae || "paused" === ae || "disabled" === ae || Me) return !ee || "active" !== ae && "sampled" !== ae || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== je) return this.Rt;
          if (je.data.length > 0) {
            var Re;
            const ee = this.oi();
            zR(je).forEach((Qe => {
              try {
                var je;
                null === (je = this.Be) || void 0 === je || je.trackSize(Qe.sessionId, Qe.size), this.mi(le(le(le(le({
                  $snapshot_bytes: Qe.size,
                  $snapshot_data: Qe.data,
                  $session_id: Qe.sessionId,
                  $window_id: Qe.windowId,
                  $lib: Nn.LIB_NAME,
                  $lib_version: Nn.LIB_VERSION,
                  $snapshot_host: ee
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (ee) {
                lY.warn("could not capture snapshot chunk - skipping it", ee)
              }
            })), KM(this.pi) || (fn.Pt(this.an), this.pi = void 0), null === (Re = this.re) || void 0 === Re || Re.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ee) {
          var Qe;
          const je = 2 + ((null === (Qe = this.Rt) || void 0 === Qe ? void 0 : Qe.data.length) || 0),
            le = ee.$session_id,
            Me = this.Rt.sessionId !== le;
          if (Me || !0 !== this.de && !this.ge && this.Rt.size + ee.$snapshot_bytes + je > 943718.4) {
            const Qe = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Qe) return;
            Me && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = le, this.Rt.windowId = ee.$window_id
          }
          this.ge && (this.be || this.Rt.size + ee.$snapshot_bytes + je > 943718.4) ? this.be = !0 : (this.Rt.size += ee.$snapshot_bytes, this.Rt.data.push(ee.$snapshot_data), this.Rt.sizes.push(ee.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(ee) {
          this._instance.capture("$snapshot", ee, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var ee, Qe;
          const je = null === (ee = this.Rt) || void 0 === ee ? void 0 : ee.data[(null === (Qe = this.Rt) || void 0 === Qe ? void 0 : Qe.data.length) - 1];
          return je ? je.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ee = -1;
          for (let Qe = this.Rt.data.length - 1; Qe >= 0; Qe--)
            if (4 === this.Rt.data[Qe].type) {
              ee = Qe;
              break
            } return 0 > ee ? this.tn() : (this.Rt.data = this.Rt.data.slice(ee), this.Rt.sizes = this.Rt.sizes.slice(ee), this.Rt.size = this.Rt.sizes.reduce(((ee, Qe) => ee + Qe), 0), this.Rt)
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
        qt(ee, Qe) {
          this._instance.register_for_session({
            [jR]: ee
          }), lY.info(ee.replace("_", " "), Qe), "session_id_changed" !== ee && this.Vt("$recording_started", le({
            reason: ee
          }, Qe))
        }
        gi(ee) {
          var Qe;
          return 3 === ee.type && -1 !== MY.indexOf(null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.source)
        }
        ri(ee) {
          const Qe = this.gi(ee);
          Qe || !0 === this.de || ee.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ee.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: je,
            sessionId: le
          } = this.Yt.checkAndGetSessionAndWindowId(!Qe, ee.timestamp);
          let Me = !1;
          if (Qe && (this.le = ee.timestamp, this.de)) {
            const Qe = "unknown" === this.de;
            this.de = !1, Qe || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ee.type
            }), Me = !0)
          }
          const ae = this.Xt !== le,
            Re = this.je !== je;
          if (this.je = je, this.Xt = le, ae || Re) {
            const ee = ae && !1 !== this.de;
            ee && (this.de = "unknown"), this.He(ee)
          } else if (Qe && this.Rn(), Me) {
            var ne;
            const ee = ["sampled", "active"].includes(this.status) || (null === (ne = this.re) || void 0 === ne ? void 0 : ne.hasPendingTriggers(this.sessionId));
            this.he > 0 && ee && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var ee;
          null === (ee = this.re) || void 0 === ee || ee.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var ee;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (ee = this.Be) || void 0 === ee ? void 0 : ee.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [eR]: this.yi,
            [QR]: this._e
          }
        }
        get yi() {
          var ee, Qe, je;
          return !!this.se && (null === (ee = null === (Qe = nY()) || void 0 === Qe || null === (je = Qe.isRecording) || void 0 === je ? void 0 : je.call(Qe)) || void 0 === ee || ee)
        }
        Dn() {
          var ee;
          if (this.se) return;
          this._e = !0;
          const Qe = {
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
            je = this._instance.config.session_recording;
          for (const [oe, Ke] of Object.entries(je || {}))
            if (oe in Qe)
              if ("maskInputOptions" === oe) Qe.maskInputOptions = le({
                password: !0
              }, Ke);
              else if ("sampling" === oe) {
            const ee = null != Ke ? Ke : {},
              je = {};
            KM(ee.mousemove) || (je.mousemove = ee.mousemove), KM(ee.mouseInteraction) || (je.mouseInteraction = ee.mouseInteraction), Qe.sampling = je
          } else Qe[oe] = Ke;
          var Me, ae, Re, ne;
          !0 === (null == je ? void 0 : je.captureJsonLd) && !0 !== Qe.slimDOMOptions && "all" !== Qe.slimDOMOptions && (Qe.slimDOMOptions = le(le({}, Qe.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Qe.recordCanvas = !0, Qe.sampling = le(le({}, Qe.sampling), {}, {
            canvas: this.dn.fps
          }), Qe.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Qe.canvasResolutionScale = this.cn, Qe.canvasMasking = {
            configured: () => {
              var ee;
              return rM(null === (ee = this._instance.config.session_recording) || void 0 === ee || null === (ee = ee.canvasCapture) || void 0 === ee ? void 0 : ee.maskRegionsFn)
            },
            regionsFn: ee => {
              var Qe;
              const je = null === (Qe = this._instance.config.session_recording) || void 0 === Qe || null === (Qe = Qe.canvasCapture) || void 0 === Qe ? void 0 : Qe.maskRegionsFn;
              if (rM(je)) try {
                var le;
                return null !== (le = je(ee)) && void 0 !== le ? le : null
              } catch (ee) {
                return this.Ie || (this.Ie = !0, lY.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ee)), null
              }
            }
          }), this.ln && (Qe.maskAllInputs = null === (Me = this.ln.maskAllInputs) || void 0 === Me || Me, Qe.maskTextSelector = null !== (ae = this.ln.maskTextSelector) && void 0 !== ae ? ae : void 0, Qe.blockSelector = null !== (Re = this.ln.blockSelector) && void 0 !== Re ? Re : void 0, Qe.maskAllElementAttributes = null !== (ne = this.ln.maskAllElementAttributes) && void 0 !== ne && ne), Qe.maskAllElementAttributes && Qe.maskAttributeFn && (Qe.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, lY.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Ye = nY();
          if (!Ye) return void lY.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ee = this.Bn) && void 0 !== ee ? ee : new An(Ye, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ee, Qe) => {
              const je = `Too many mutations on node '${ee}'. Rate limiting. This could be due to SVG animations or something similar`;
              lY.info(je, {
                node: Qe
              }), this.log("[SessionRecording] " + je, "warn")
            },
            onDroppedAttributeMutations: ee => this.fe += ee,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: ee => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += ee
            },
            requestFullSnapshot: () => this.jt()
          });
          const re = this.vn();
          if (this.se = Ye(le(le({
              emit: ee => {
                this.onRRwebEmit(ee)
              },
              plugins: re,
              errorHandler: (ee, Qe) => "rrweb" === Qe && (this.Me || (this.Me = !0, lY.error("rrweb internal error - recording will continue but may be incomplete", ee)), !0)
            }, Qe), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void lY.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == je ? void 0 : je.captureJsonLd) && QM && (null == Dl ? void 0 : Dl.MutationObserver) && !this._n && (this._n = function(ee, Qe, je) {
            const le = new WeakMap,
              Me = je.getCaptureState || (() => !0);
            let ae = Ln;
            const Re = function(ee, Qe) {
                const je = Qe.attributeFilter;
                return Qe.maskAllElementAttributes || Qe.maskAttributeFn || (null == je ? void 0 : je.length) && !je.includes("id") ? qn : je => {
                  const le = ee.getElementById(je);
                  return !!le && "SCRIPT" !== le.nodeName && (!Qe.isRecordedElement || Qe.isRecordedElement(le)) && !eY(le, Qe.blockClass, Qe.blockSelector)
                }
              }(ee, je),
              ne = Qe => {
                try {
                  const ne = Me();
                  if (!ae || !1 === ne || !Qe.isConnected || Qe.ownerDocument !== ee || function(ee, Qe) {
                      return eY(ee, Qe.blockClass, Qe.blockSelector) || eY(ee, Qe.maskTextClass, Qe.maskTextSelector)
                    }(Qe, je)) return;
                  const Ye = function(ee) {
                    let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qn,
                      je = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ee || ee.length > Ln) return null;
                    try {
                      const le = JSON.parse(ee),
                        Me = {
                          maskUrl: je,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        ae = YM(le) ? le.map((ee => un(ee, Qe, Me))) : un(le, Qe, Me);
                      if (Me.exceeded || AM(ae) || YM(ae) && (!ae.length || ae.some(AM))) return null;
                      const Re = JSON.stringify(ae);
                      return Re.length > 2e4 ? null : [ae, Re]
                    } catch (ee) {
                      return null
                    }
                  }(Qe.text, Re, je.maskUrl);
                  if (!Ye) return void le.delete(Qe);
                  const [re, oe] = Ye;
                  if (AM(ne)) return void le.set(Qe, oe);
                  if (le.get(Qe) !== oe) {
                    if (oe.length > ae) return void(ae = 0);
                    je.emit(re) && (le.set(Qe, oe), ae -= oe.length)
                  }
                } catch (ee) {
                  return
                }
              };
            try {
              const je = new Qe((ee => {
                try {
                  if (!ae || !1 === Me()) return;
                  const Qe = ee => {
                    for (const Qe of QY(ee)) ne(Qe)
                  };
                  for (const je of ee)
                    if ("childList" === je.type) Zn(je.target) && ne(je.target), je.addedNodes.forEach(Qe);
                    else if ("characterData" === je.type) {
                    const ee = je.target.parentNode;
                    ee && Zn(ee) && ne(ee)
                  } else "attributes" === je.type && Zn(je.target) && ne(je.target)
                } catch (ee) {
                  return
                }
              }));
              return je.observe(ee, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Qe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  ae && !1 !== Me() && QY(ee.documentElement).forEach((ee => {
                    Qe && le.delete(ee), ne(ee)
                  }))
                },
                stop: () => je.disconnect()
              }
            } catch (ee) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(QM, Dl.MutationObserver, {
            maskUrl: ee => this.mn(ee),
            attributeFilter: Qe.attributeFilter,
            blockClass: Qe.blockClass,
            blockSelector: Qe.blockSelector,
            isRecordedElement: ee => Ye.mirror.getId(ee) > 0,
            maskAllElementAttributes: Qe.maskAllElementAttributes,
            maskAttributeFn: Qe.maskAttributeFn,
            maskTextClass: Qe.maskTextClass,
            maskTextSelector: Qe.maskTextSelector,
            getCaptureState: () => {
              var ee;
              return !0 !== (null === (ee = this._instance.config.session_recording) || void 0 === ee ? void 0 : ee.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ee => this.wn(ee)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = NM(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Qe,
            activePlugins: re.map((ee => null == ee ? void 0 : ee.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ee, Qe) {
          return this.Vt(ee, Qe)
        }
      };
      MM.__PosthogExtensions__ = MM.__PosthogExtensions__ || {}, MM.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ee => ({
          name: "rrweb/console@1",
          observer: Zl,
          options: ee
        }),
        getRecordNetworkPlugin: ee => ({
          name: "rrweb/network@1",
          observer: Ja,
          options: ee
        })
      }, MM.__PosthogExtensions__.rrweb = {
        record: Jl,
        version: "v2",
        wasMaxDepthReached: () => Qj,
        resetMaxDepthState() {
          Qj = !1, ej = !1
        },
        getLastSnapshotCost: () => Ie,
        getMutationCost: () => le({}, ke),
        getDeferredStylesheetStats: () => le({}, Oe),
        getDiscardedDurationSamples: () => Le,
        getObserverInitFailures: () => Ej.size ? Array.from(Ej) : void 0,
        resetSnapshotCostState() {
          Je = 0, We = 0, Ce = 0, ze = 0, Le = 0, ye = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Ie = null, He = null, se = [], be = 0, de = 0, ke = {
            slowestBatchMs: 0
          }, Oe = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, MM.__PosthogExtensions__.initSessionRecording = (ee, Qe) => new zY(ee, Qe)
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);