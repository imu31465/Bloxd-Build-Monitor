export const id = 75;
export const ids = [75];
export const modules = {
  42518: () => {
    ! function() {
      function ee(Pe) {
        return (ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        })(Pe)
      }

      function Pe(Pe, Ne, Me) {
        return (Ne = function(Pe) {
          var Ne = function(Pe) {
            if ("object" != ee(Pe) || !Pe) return Pe;
            var Ne = Pe[Symbol.toPrimitive];
            if (void 0 !== Ne) {
              var Me = Ne.call(Pe, "string");
              if ("object" != ee(Me)) return Me;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Pe)
          }(Pe);
          return "symbol" == ee(Ne) ? Ne : Ne + ""
        }(Ne)) in Pe ? Object.defineProperty(Pe, Ne, {
          value: Me,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Pe[Ne] = Me, Pe
      }

      function Ne(ee, Pe) {
        var Ne = Object.keys(ee);
        if (Object.getOwnPropertySymbols) {
          var Me = Object.getOwnPropertySymbols(ee);
          Pe && (Me = Me.filter((function(Pe) {
            return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
          }))), Ne.push.apply(Ne, Me)
        }
        return Ne
      }

      function Me(ee) {
        for (var Me = 1; arguments.length > Me; Me++) {
          var qe = null != arguments[Me] ? arguments[Me] : {};
          Me % 2 ? Ne(Object(qe), !0).forEach((function(Ne) {
            Pe(ee, Ne, qe[Ne])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(qe)) : Ne(Object(qe)).forEach((function(Pe) {
            Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(qe, Pe))
          }))
        }
        return ee
      }

      function qe(ee, Pe, Ne, Me, qe, ye, Ye) {
        try {
          var te = ee[ye](Ye),
            le = te.value
        } catch (ee) {
          return void Ne(ee)
        }
        te.done ? Pe(le) : Promise.resolve(le).then(Me, qe)
      }

      function ye(ee) {
        return function() {
          var Pe = this,
            Ne = arguments;
          return new Promise((function(Me, ye) {
            var Ye = ee.apply(Pe, Ne);

            function te(ee) {
              qe(Ye, Me, ye, te, le, "next", ee)
            }

            function le(ee) {
              qe(Ye, Me, ye, te, le, "throw", ee)
            }
            te(void 0)
          }))
        }
      }
      const Ye = ["type"];
      var te = function(ee) {
          return ee[ee.DomContentLoaded = 0] = "DomContentLoaded", ee[ee.Load = 1] = "Load", ee[ee.FullSnapshot = 2] = "FullSnapshot", ee[ee.IncrementalSnapshot = 3] = "IncrementalSnapshot", ee[ee.Meta = 4] = "Meta", ee[ee.Custom = 5] = "Custom", ee[ee.Plugin = 6] = "Plugin", ee
        }({}),
        le = function(ee) {
          return ee[ee.Mutation = 0] = "Mutation", ee[ee.MouseMove = 1] = "MouseMove", ee[ee.MouseInteraction = 2] = "MouseInteraction", ee[ee.Scroll = 3] = "Scroll", ee[ee.ViewportResize = 4] = "ViewportResize", ee[ee.Input = 5] = "Input", ee[ee.TouchMove = 6] = "TouchMove", ee[ee.MediaInteraction = 7] = "MediaInteraction", ee[ee.StyleSheetRule = 8] = "StyleSheetRule", ee[ee.CanvasMutation = 9] = "CanvasMutation", ee[ee.Font = 10] = "Font", ee[ee.Log = 11] = "Log", ee[ee.Drag = 12] = "Drag", ee[ee.StyleDeclaration = 13] = "StyleDeclaration", ee[ee.Selection = 14] = "Selection", ee[ee.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ee[ee.CustomElement = 16] = "CustomElement", ee
        }({}),
        se = function(ee) {
          return ee[ee.MouseUp = 0] = "MouseUp", ee[ee.MouseDown = 1] = "MouseDown", ee[ee.Click = 2] = "Click", ee[ee.ContextMenu = 3] = "ContextMenu", ee[ee.DblClick = 4] = "DblClick", ee[ee.Focus = 5] = "Focus", ee[ee.Blur = 6] = "Blur", ee[ee.TouchStart = 7] = "TouchStart", ee[ee.TouchMove_Departed = 8] = "TouchMove_Departed", ee[ee.TouchEnd = 9] = "TouchEnd", ee[ee.TouchCancel = 10] = "TouchCancel", ee
        }({}),
        Qe = function(ee) {
          return ee[ee.Mouse = 0] = "Mouse", ee[ee.Pen = 1] = "Pen", ee[ee.Touch = 2] = "Touch", ee
        }({}),
        xe = function(ee) {
          return ee[ee["2D"] = 0] = "2D", ee[ee.WebGL = 1] = "WebGL", ee[ee.WebGL2 = 2] = "WebGL2", ee
        }({}),
        Re = function(ee) {
          return ee[ee.Play = 0] = "Play", ee[ee.Pause = 1] = "Pause", ee[ee.Seeked = 2] = "Seeked", ee[ee.VolumeChange = 3] = "VolumeChange", ee[ee.RateChange = 4] = "RateChange", ee
        }({}),
        Le = function(ee) {
          return ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee
        }({});

      function me(ee, Pe) {
        return -1 !== ee.indexOf(Pe)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var he = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${he.source}`, "i"), new RegExp(he.source, "gi"), "0".repeat(32), "0".repeat(16);
      var ue = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        He = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Xe = {};

      function de(ee) {
        if (Xe[ee]) return Xe[ee];
        const Pe = function(ee) {
            var Pe, Ne;
            const Me = null === (Pe = globalThis) || void 0 === Pe || null === (Pe = Pe.Zone) || void 0 === Pe || null === (Ne = Pe.__symbol__) || void 0 === Ne ? void 0 : Ne.call(Pe, ee);
            return Me && globalThis[Me] ? globalThis[Me] : void 0
          }(ee) || globalThis[ee],
          Ne = Pe.prototype,
          Me = ee in ue ? ue[ee] : void 0,
          qe = Boolean(Me && Me.every((ee => {
            var Pe;
            return Boolean(null === (Pe = Object.getOwnPropertyDescriptor(Ne, ee)) || void 0 === Pe || null === (Pe = Pe.get) || void 0 === Pe ? void 0 : Pe.toString().includes("[native code]"))
          }))),
          ye = ee in He ? He[ee] : void 0,
          Ye = Boolean(ye && ye.every((ee => {
            var Pe;
            return "function" == typeof Ne[ee] && (null === (Pe = Ne[ee]) || void 0 === Pe ? void 0 : Pe.toString().includes("[native code]"))
          })));
        if (qe && Ye) return Xe[ee] = Pe.prototype, Pe.prototype;
        const te = document.createElement("iframe");
        te.style.display = "none";
        let le = !1;
        try {
          document.body.appendChild(te);
          const Me = te.contentWindow;
          if (!Me) return Pe.prototype;
          const qe = Me[ee].prototype;
          return qe ? (me(se = navigator.userAgent, "AppleWebKit") && !me(se, "Chrome") && (te.classList.add("rr-block", "ph-no-capture"), te.setAttribute("__rrwebUntaintedPrototype", ee), le = !0), Xe[ee] = qe) : Ne
        } catch (ee) {
          return Ne
        } finally {
          !le && te.parentNode && document.body.removeChild(te)
        }
        var se
      }
      var Ve = Object.create(null);

      function Fe(ee, Pe, Ne) {
        var Me;
        const qe = Ve[ee],
          ye = qe[Ne];
        if (ye) return ye.call(Pe);
        const Ye = de(ee),
          te = null === (Me = Object.getOwnPropertyDescriptor(Ye, Ne)) || void 0 === Me ? void 0 : Me.get;
        return te ? (qe[Ne] = te, te.call(Pe)) : Pe[Ne]
      }
      Ve.Node = Object.create(null), Ve.ShadowRoot = Object.create(null), Ve.MutationObserver = Object.create(null), Ve.Element = Object.create(null);
      var Se, Ze = {};

      function je(ee, Pe, Ne) {
        const Me = `${ee}.${String(Ne)}`;
        if (Ze[Me]) return Ze[Me].bind(Pe);
        const qe = de(ee)[Ne];
        return "function" != typeof qe ? Pe[Ne] : (Ze[Me] = qe, qe.bind(Pe))
      }

      function Ke() {
        return de("MutationObserver").constructor
      }

      function ze(ee, Pe, Ne) {
        try {
          if (!(Pe in ee)) return () => {};
          const Me = ee[Pe],
            qe = {
              next: Me
            },
            ye = Ne((function() {
              for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
              return qe.next.apply(this, Pe)
            }));
          return "function" == typeof ye && (ye.prototype = ye.prototype || {}, Object.defineProperties(ye, {
            __rrweb_original__: {
              enumerable: !1,
              value: Me
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: qe
            }
          })), ee[Pe] = ye, () => {
            if (ee[Pe] === ye) return void(ee[Pe] = qe.next);
            const Ne = ee => {
              var Pe;
              return "function" == typeof ee ? null !== (Pe = ee.__rrweb_layer__) && void 0 !== Pe ? Pe : ee.__posthog_layer__ : void 0
            };
            let Me = ee[Pe],
              Ye = Ne(Me);
            for (; Ye;) {
              if (Ye.next === ye) return void(Ye.next = qe.next);
              Me = Ye.next, Ye = Ne(Me)
            }
          }
        } catch (ee) {
          return () => {}
        }
      }
      var We = {
        childNodes: ee => Fe("Node", ee, "childNodes"),
        parentNode: ee => Fe("Node", ee, "parentNode"),
        parentElement: ee => Fe("Node", ee, "parentElement"),
        textContent: ee => Fe("Node", ee, "textContent"),
        isConnected(ee) {
          if (void 0 === Se) {
            var Pe;
            const ee = null === (Pe = Object.getOwnPropertyDescriptor(de("Node"), "isConnected")) || void 0 === Pe ? void 0 : Pe.get;
            Se = (null == ee ? void 0 : ee.toString().includes("[native code]")) ? ee : null
          }
          return null == Se ? void 0 : Se.call(ee)
        },
        contains: (ee, Pe) => je("Node", ee, "contains")(Pe),
        getRootNode: ee => je("Node", ee, "getRootNode")(),
        host: ee => ee && "host" in ee ? Fe("ShadowRoot", ee, "host") : null,
        styleSheets: ee => ee.styleSheets,
        shadowRoot: ee => ee && "shadowRoot" in ee ? Fe("Element", ee, "shadowRoot") : null,
        querySelector: (ee, Pe) => je("Element", ee, "querySelector")(Pe),
        querySelectorAll: (ee, Pe) => je("Element", ee, "querySelectorAll")(Pe),
        mutationObserver: Ke,
        patch: ze
      };

      function ke() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ee) {}
        return Date.now()
      }
      var De = 0,
        Je = 0;

      function ve() {
        De += 1
      }

      function pe() {
        return De
      }

      function Ae(ee, Pe) {
        return (Pe !== De || ee > 6e4) && (Je += 1, !0)
      }
      var ne = 0,
        Ue = 0,
        we = 0,
        Ee = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Te = null,
        oe = null,
        ge = [],
        Ge = 0,
        re = 0,
        Be = {
          slowestBatchMs: 0
        },
        Ce = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function fe(ee) {
        var Pe;
        (ne += 1) > 1 || (Ee = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, ge = [], Ge = 0, oe = (Pe = ee) && Pe > 0 ? Pe : null, Ue = ke(), we = De)
      }

      function Ie() {
        return 0 === ne ? Te || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (ne -= 1) > 0 ? Ee : (Ee.durationMs = ke() - Ue, Ee.deferredStylesheetCount = Ge, Ce.deferredCount += Ge, oe = null, Ae(Ee.durationMs, we) ? Ee : Te = Ee)
      }

      function ie(ee, Pe, Ne) {
        let Me = ee.length;
        if (Ne >= 32) return Me;
        for (let qe = 0; ee.length > qe; qe++) {
          const ye = ee[qe];
          try {
            const ee = ye.cssRules;
            if (ee && ee.length) Me += ie(ee, Pe, Ne + 1);
            else if (Pe && ye.styleSheet) {
              const ee = ye.styleSheet;
              if (!Pe.has(ee)) {
                Pe.add(ee);
                const qe = ee.rules || ee.cssRules;
                qe && (Me += ie(qe, Pe, Ne + 1))
              }
            }
          } catch (ee) {}
        }
        return Me
      }

      function Oe(ee) {
        if (0 === ne) return;
        const Pe = ie(ee, null, 0);
        Ee.cssRuleCount += Pe, re > 0 && (Ee.nonDeferrableCssRuleCount += Pe)
      }

      function ce(ee) {
        re += 1;
        try {
          return ee()
        } finally {
          re -= 1
        }
      }

      function ae(ee) {
        ne > 0 && (Ee.stylesheetMs += ee)
      }

      function be(ee) {
        if (0 === ne || null === oe) return !1;
        const Pe = Ee.cssRuleCount - Ee.nonDeferrableCssRuleCount;
        return Pe >= oe || Pe + function(ee) {
          try {
            const Pe = ee && (ee.rules || ee.cssRules);
            if (!Pe) return 0;
            const Ne = new WeakSet;
            return Ne.add(ee), ie(Pe, Ne, 0)
          } catch (ee) {
            return 0
          }
        }(ee) > oe
      }

      function eP() {
        const ee = ge;
        return ge = [], ee
      }

      function PP() {
        Ce.failedCount += 1
      }

      function NP(ee) {
        ee > 0 && (Ce.abandonedCount += ee)
      }

      function MP(ee) {
        return MP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        }, MP(ee)
      }

      function qP(ee, Pe, Ne) {
        return (Pe = function(ee) {
          var Pe = function(ee) {
            if ("object" != MP(ee) || !ee) return ee;
            var Pe = ee[Symbol.toPrimitive];
            if (void 0 !== Pe) {
              var Ne = Pe.call(ee, "string");
              if ("object" != MP(Ne)) return Ne;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ee)
          }(ee);
          return "symbol" == MP(Pe) ? Pe : Pe + ""
        }(Pe)) in ee ? Object.defineProperty(ee, Pe, {
          value: Ne,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ee[Pe] = Ne, ee
      }

      function yP(ee) {
        return ee.nodeType === ee.ELEMENT_NODE
      }

      function YP(ee) {
        const Pe = ee && "host" in ee && "mode" in ee && We.host(ee) || null;
        return Boolean(Pe && "shadowRoot" in Pe && We.shadowRoot(Pe) === ee)
      }

      function tP(ee) {
        return "[object ShadowRoot]" === {}.toString.call(ee)
      }

      function lP(ee) {
        return ee.includes(" background-clip: text;") && !ee.includes(" -webkit-background-clip: text;") && (ee = ee.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ee
      }

      function sP(ee) {
        const {
          cssText: Pe
        } = ee;
        if (3 > Pe.split('"').length) return Pe;
        const Ne = ["@import", `url(${JSON.stringify(ee.href)})`];
        return "" === ee.layerName ? Ne.push("layer") : ee.layerName && Ne.push(`layer(${ee.layerName})`), ee.supportsText && Ne.push(`supports(${ee.supportsText})`), ee.media.length && Ne.push(ee.media.mediaText), Ne.join(" ") + ";"
      }
      var QP = 0;

      function xP(ee) {
        const Pe = 0 === QP,
          Ne = Pe ? ke() : 0;
        QP += 1;
        try {
          const Pe = ee.rules || ee.cssRules;
          if (!Pe) return null;
          Oe(Pe);
          let Ne = ee.href;
          return !Ne && ee.ownerNode && (Ne = ee.ownerNode.baseURI), lP(Array.from(Pe, (ee => RP(ee, Ne))).join(""))
        } catch (ee) {
          return null
        } finally {
          QP -= 1, Pe && ae(ke() - Ne)
        }
      }

      function RP(ee, Pe) {
        if (mP(ee)) {
          let Pe;
          try {
            Pe = xP(ee.styleSheet) || sP(ee)
          } catch (Ne) {
            Pe = ee.cssText
          }
          try {
            var Ne;
            if (Pe && (null === (Ne = ee.styleSheet) || void 0 === Ne ? void 0 : Ne.href)) return DP(Pe, ee.styleSheet.href)
          } catch (ee) {}
          return Pe
        } {
          let Ne = ee.cssText;
          return hP(ee) && ee.selectorText.includes(":") && (Ne = LP(Ne)), Pe ? DP(Ne, Pe) : Ne
        }
      }

      function LP(ee) {
        return ee.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function mP(ee) {
        return "styleSheet" in ee
      }

      function hP(ee) {
        return "selectorText" in ee
      }
      var uP = /^-?[A-Za-z_][\w-]*$/,
        HP = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var XP = class {
        constructor() {
          qP(this, "idNodeMap", new Map), qP(this, "nodeMetaMap", new WeakMap)
        }
        getId(ee) {
          var Pe, Ne;
          return ee && null !== (Pe = null === (Ne = this.getMeta(ee)) || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : -1
        }
        WU(ee) {
          return this.idNodeMap.get(ee) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ee) {
          return this.nodeMetaMap.get(ee) || null
        }
        removeNodeFromMap(ee) {
          const Pe = this.getId(ee);
          if (this.idNodeMap.delete(Pe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee))), yP(ee)) {
            const Pe = We.shadowRoot(ee);
            Pe && this.removeNodeFromMap(Pe), "IFRAME" === ee.nodeName && ee.contentDocument && this.removeNodeFromMap(ee.contentDocument)
          }
        }
        has(ee) {
          return this.idNodeMap.has(ee)
        }
        hasNode(ee) {
          return this.nodeMetaMap.has(ee)
        }
        add(ee, Pe) {
          this.idNodeMap.set(Pe.id, ee), this.nodeMetaMap.set(ee, Pe)
        }
        replace(ee, Pe) {
          const Ne = this.WU(ee);
          if (Ne) {
            const ee = this.nodeMetaMap.get(Ne);
            ee && this.nodeMetaMap.set(Pe, ee)
          }
          this.idNodeMap.set(ee, Pe)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function dP(ee) {
        let {
          element: Pe,
          maskInputOptions: Ne,
          tagName: Me,
          type: qe,
          value: ye,
          maskInputFn: Ye
        } = ee, te = ye || "";
        const le = qe && VP(qe);
        return (Ne[Me.toLowerCase()] || le && Ne[le]) && (te = Ye ? Ye(te, Pe) : "*".repeat(te.length)), te
      }

      function VP(ee) {
        return ee.toLowerCase()
      }
      var FP = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function SP(ee) {
        let {
          element: Pe,
          name: Ne,
          value: Me,
          maskAllElementAttributes: qe,
          maskAttributeFn: ye,
          isGenerated: Ye = !1
        } = ee;
        return Me ? qe ? Ye && FP.has(VP(Ne)) ? Me : "*".repeat(Me.length) : ye ? ye(Ne, Me, Pe) : Me : Me
      }
      var ZP = "__rrweb_original__";

      function jP(ee) {
        try {
          const Pe = ee.type;
          return ee.hasAttribute("data-rr-is-password") ? "password" : Pe ? VP(Pe) : null
        } catch (ee) {
          return null
        }
      }
      var KP = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        zP = /^(?:[a-z+]+:)?\/\//i,
        WP = /^www\..*/i,
        kP = /^(data:)([^,]*),(.*)/i;

      function DP(ee, Pe) {
        return (ee || "").replace(KP, ((ee, Ne, Me, qe, ye, Ye) => {
          const te = Me || ye || Ye,
            le = Ne || qe || "";
          if (!te) return ee;
          if (zP.test(te) || WP.test(te)) return `url(${le}${te}${le})`;
          if (kP.test(te)) return `url(${le}${te}${le})`;
          if ("/" === te[0]) return `url(${le}${function(ee){let Pe="";return Pe=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Pe=Pe.split("?")[0],Pe}(Pe)+te}${le})`;
          const se = Pe.split("/"),
            Qe = te.split("/");
          se.pop();
          for (const Pe of Qe) "." !== Pe && (".." === Pe ? se.pop() : se.push(Pe));
          return `url(${le}${se.join("/")}${le})`
        }))
      }
      var JP, vP, pP = new Map,
        AP = 1,
        nP = new RegExp("[^a-z0-9-_:]");

      function UP() {
        return AP++
      }
      var wP = !1,
        EP = /^[^ \t\n\r\u000c]+/,
        TP = /^[, \t\n\r\u000c]+/,
        oP = new WeakMap;

      function gP(ee, Pe) {
        return Pe && "" !== Pe.trim() ? GP(ee, Pe) : Pe
      }

      function GP(ee, Pe) {
        let Ne = oP.get(ee);
        if (Ne || (Ne = ee.createElement("a"), oP.set(ee, Ne)), Pe) {
          if (Pe.startsWith("blob:") || Pe.startsWith("data:")) return Pe
        } else Pe = "";
        return Ne.setAttribute("href", Pe), Ne.href
      }

      function rP(ee, Pe) {
        return (null == Pe ? void 0 : Pe.maxBase64ImageLength) ? function(ee, Pe) {
          return Pe && ee.length > Pe ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ee
        }(ee, Pe.maxBase64ImageLength) : ee
      }

      function BP(ee, Pe, Ne, Me, qe, ye) {
        if (!Me) return Me;
        if ("src" === Ne || "href" === Ne && ("use" !== Pe || "#" !== Me[0])) {
          if ("link" === Pe && qe) {
            var Ye;
            const ee = null === (Ye = qe.sheet) || void 0 === Ye ? void 0 : Ye.href;
            if (ee) return ee
          }
          const Ne = gP(ee, Me);
          if (Ne.startsWith("data:")) {
            if ("img" === Pe && qe) {
              let ee = Ne;
              return ((null == ye ? void 0 : ye.type) || void 0 !== (null == ye ? void 0 : ye.quality)) && (ee = function(ee, Pe, Ne, Me) {
                if (1e5 > Pe.length) return Pe;
                if (!ee.complete || 0 === ee.naturalWidth) return Pe;
                if (ee.naturalWidth > 4096 || ee.naturalHeight > 4096) return Pe;
                const qe = pP.get(Pe);
                if (qe && qe.type === Ne && qe.quality === Me) return qe.result;
                try {
                  const qe = document.createElement("canvas");
                  qe.width = ee.naturalWidth, qe.height = ee.naturalHeight;
                  const ye = qe.getContext("2d");
                  if (!ye) return Pe;
                  ye.drawImage(ee, 0, 0);
                  const Ye = qe.toDataURL(Ne || "image/webp", null != Me ? Me : .4),
                    te = Pe.length > Ye.length ? Ye : Pe;
                  if (pP.size >= 10) {
                    const ee = pP.keys().next().value;
                    void 0 !== ee && pP.delete(ee)
                  }
                  return pP.set(Pe, {
                    type: Ne,
                    quality: Me,
                    result: te
                  }), te
                } catch (ee) {
                  return Pe
                }
              }(qe, Ne, ye.type, ye.quality)), rP(ee, ye)
            }
            if ("image" === Pe) return rP(Ne, ye)
          }
          return Ne
        }
        if ("xlink:href" === Ne && "#" !== Me[0]) {
          const Ne = gP(ee, Me);
          return "image" === Pe && Ne.startsWith("data:") ? rP(Ne, ye) : Ne
        }
        return "background" !== Ne || "table" !== Pe && "td" !== Pe && "th" !== Pe ? "srcset" === Ne ? function(ee, Pe) {
          if ("" === Pe.trim()) return Pe;
          let Ne = 0;

          function Me(ee) {
            let Me;
            const qe = ee.exec(Pe.substring(Ne));
            return qe ? (Me = qe[0], Ne += Me.length, Me) : ""
          }
          const qe = [];
          for (; Me(TP), Pe.length > Ne;) {
            let ye = Me(EP);
            if ("," === ye.slice(-1)) ye = gP(ee, ye.substring(0, ye.length - 1)), qe.push(ye);
            else {
              let Me = "";
              ye = gP(ee, ye);
              let Ye = !1;
              for (;;) {
                const ee = Pe.charAt(Ne);
                if ("" === ee) {
                  qe.push((ye + Me).trim());
                  break
                }
                if (Ye) ")" === ee && (Ye = !1);
                else {
                  if ("," === ee) {
                    Ne += 1, qe.push((ye + Me).trim());
                    break
                  }
                  "(" === ee && (Ye = !0)
                }
                Me += ee, Ne += 1
              }
            }
          }
          return qe.join(", ")
        }(ee, Me) : "style" === Ne ? DP(Me, GP(ee)) : "object" === Pe && "data" === Ne ? gP(ee, Me) : Me : gP(ee, Me)
      }

      function CP(ee, Pe, Ne) {
        return ("video" === ee || "audio" === ee) && "autoplay" === VP(Pe)
      }

      function fP(ee) {
        return "string" == typeof ee && VP(ee).split(/\s+/).includes("stylesheet")
      }

      function IP(ee, Pe, Ne) {
        if (!ee) return !1;
        if (ee.nodeType !== ee.ELEMENT_NODE) return !!Ne && IP(We.parentNode(ee), Pe, Ne);
        for (let Me = ee.classList.length; Me--;)
          if (Pe.test(ee.classList[Me])) return !0;
        return !!Ne && IP(We.parentNode(ee), Pe, Ne)
      }

      function iP(ee, Pe, Ne, Me) {
        let qe;
        if (yP(ee)) {
          if (qe = ee, !We.childNodes(qe).length) return !1
        } else {
          if (null === We.parentElement(ee)) return !1;
          qe = We.parentElement(ee)
        }
        try {
          if ("string" == typeof Pe) {
            if (Me) {
              if (qe.closest(`.${Pe}`)) return !0
            } else if (qe.classList.contains(Pe)) return !0
          } else if (IP(qe, Pe, Me)) return !0;
          if (Ne)
            if (Me) {
              if (qe.closest(Ne)) return !0
            } else if (qe.matches(Ne)) return !0
        } catch (ee) {}
        return !1
      }

      function OP(ee, Pe, Ne) {
        const Me = ee.removeEventListener;
        "function" == typeof Me && Me.call(ee, Pe, Ne)
      }
      var cP = new Map;

      function aP(ee, Pe) {
        return Array.from(ee.styleSheets).find((ee => ee.href === Pe))
      }

      function bP(ee) {
        return null == ee ? "" : ee.toLowerCase()
      }
      var eN = !1,
        PN = !1;

      function NN(ee, Pe) {
        const {
          doc: Ne,
          mirror: Me,
          blockClass: qe,
          blockSelector: ye,
          maskTextClass: Ye,
          maskTextSelector: te,
          skipChild: le = !1,
          inlineStylesheet: se = !0,
          maskInputOptions: Qe = {},
          maskTextFn: xe,
          maskInputFn: Re,
          maskAllElementAttributes: me = !1,
          maskAttributeFn: he,
          slimDOMOptions: ue,
          dataURLOptions: He = {},
          inlineImages: Xe = !1,
          recordCanvas: de = !1,
          canvasMaskingConfigured: Ve,
          onSerialize: Fe,
          onIframeLoad: Se,
          iframeLoadTimeout: Ze = 5e3,
          onIframeListenerRegistered: je,
          onStylesheetLoad: Ke,
          stylesheetLoadTimeout: ze = 5e3,
          keepIframeSrcFn: ke = () => !1,
          newlyAddedElement: De = !1,
          depth: Je = 0,
          maxDepth: ve = 50
        } = Pe;
        let {
          needsMask: pe
        } = Pe, {
          preserveWhiteSpace: Ae = !0
        } = Pe;
        if (Je >= ve) return PN = !0, eN || (eN = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${ve}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        pe || (pe = iP(ee, Ye, te, void 0 === pe)), ne > 0 && (Ee.nodeCount += 1);
        const Ue = function(ee, Pe) {
          const {
            doc: Ne,
            mirror: Me,
            blockClass: qe,
            blockSelector: ye,
            needsMask: Ye,
            inlineStylesheet: te,
            maskInputOptions: le = {},
            maskTextFn: se,
            maskInputFn: Qe,
            maskAllElementAttributes: xe = !1,
            maskAttributeFn: Re,
            dataURLOptions: me = {},
            inlineImages: he,
            recordCanvas: ue,
            canvasMaskingConfigured: He,
            keepIframeSrcFn: Xe,
            newlyAddedElement: de = !1
          } = Pe, Ve = function(ee, Pe) {
            if (!Pe.hasNode(ee)) return;
            const Ne = Pe.getId(ee);
            return 1 === Ne ? void 0 : Ne
          }(Ne, Me);
          switch (ee.nodeType) {
            case ee.DOCUMENT_NODE:
              return "CSS1Compat" !== ee.compatMode ? {
                type: Le.Document,
                childNodes: [],
                compatMode: ee.compatMode
              } : {
                type: Le.Document,
                childNodes: []
              };
            case ee.DOCUMENT_TYPE_NODE:
              return {
                type: Le.DocumentType, name: ee.name, publicId: ee.publicId, systemId: ee.systemId, rootId: Ve
              };
            case ee.ELEMENT_NODE:
              return function(ee, Pe) {
                const {
                  doc: Ne,
                  blockClass: Me,
                  blockSelector: qe,
                  inlineStylesheet: ye,
                  maskInputOptions: Ye = {},
                  maskInputFn: te,
                  maskAllElementAttributes: le = !1,
                  maskAttributeFn: se,
                  dataURLOptions: Qe = {},
                  inlineImages: xe,
                  recordCanvas: Re,
                  canvasMaskingConfigured: me,
                  keepIframeSrcFn: he,
                  newlyAddedElement: ue = !1,
                  rootId: He
                } = Pe, Xe = function(ee, Pe, Ne) {
                  try {
                    if ("string" == typeof Pe) {
                      if (ee.classList.contains(Pe)) return !0
                    } else
                      for (let Ne = ee.classList.length; Ne--;)
                        if (Pe.test(ee.classList[Ne])) return !0;
                    if (Ne) return ee.matches(Ne)
                  } catch (ee) {}
                  return !1
                }(ee, Me, qe), de = function(ee) {
                  if (ee instanceof HTMLFormElement) return "form";
                  const Pe = VP(ee.tagName);
                  return nP.test(Pe) ? "div" : Pe
                }(ee), Ve = new Set;
                let Fe = {};
                const Se = ee.attributes.length;
                for (let Le = 0; Se > Le; Le++) {
                  const Pe = ee.attributes[Le];
                  CP(de, Pe.name) || (Fe[Pe.name] = BP(Ne, de, VP(Pe.name), Pe.value, ee, Qe))
                }
                if ("link" === de && ye && !Xe && fP(Fe.rel)) {
                  let Pe = ee.sheet;
                  if (!Pe) {
                    const Me = function(ee) {
                      return ee.href
                    }(ee);
                    Me && (Pe = aP(Ne, Me), !Pe && Me.includes(".css")) && (Pe = aP(Ne, window.location.origin + "/" + Me.replace(window.location.href, "")))
                  }
                  let Me = null;
                  Pe && (be(Pe) ? ne > 0 && (ge.push(ee), Ge += 1) : Me = xP(Pe)), Me && (delete Fe.rel, delete Fe.href, Fe._cssText = Me)
                }
                var Ze;
                if ("style" === de && ee.sheet && !(ee.innerText || We.textContent(ee) || "").trim().length) {
                  const Pe = ce((() => xP(ee.sheet)));
                  Pe && (Fe._cssText = Pe)
                }
                if ("input" === de || "textarea" === de || "select" === de) {
                  const Pe = ee.value,
                    Ne = ee.checked;
                  "radio" !== Fe.type && "checkbox" !== Fe.type && "submit" !== Fe.type && "button" !== Fe.type && Pe ? Fe.value = dP({
                    element: ee,
                    type: jP(ee),
                    tagName: de,
                    value: Pe,
                    maskInputOptions: Ye,
                    maskInputFn: te
                  }) : Ne && (Fe.checked = Ne)
                }
                if ("option" === de && (ee.selected && !Ye.select ? Fe.selected = !0 : delete Fe.selected), "dialog" === de && ee.open) {
                  try {
                    Fe.rr_open_mode = ee.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ee) {
                    Fe.rr_open_mode = "modal", Fe.ph_rr_could_not_detect_modal = !0
                  }
                  Ve.add("rr_open_mode")
                }
                if ("canvas" === de && Re && !(null == me ? void 0 : me())) try {
                  if ("2d" === ee.__context)(function(ee) {
                    const Pe = ee.getContext("2d");
                    if (!Pe) return !0;
                    for (let Ne = 0; ee.width > Ne; Ne += 50)
                      for (let Me = 0; ee.height > Me; Me += 50) {
                        const qe = Pe.getImageData,
                          ye = ZP in qe ? qe[ZP] : qe;
                        let Ye;
                        try {
                          Ye = ye.call(Pe, Ne, Me, Math.min(50, ee.width - Ne), Math.min(50, ee.height - Me))
                        } catch (ee) {
                          return !1
                        }
                        if (new Uint32Array(Ye.data.buffer).some((ee => 0 !== ee))) return !1
                      }
                    return !0
                  })(ee) || (Fe.rr_dataURL = ee.toDataURL(Qe.type, Qe.quality));
                  else if (!("__context" in ee)) {
                    const Pe = ee.toDataURL(Qe.type, Qe.quality),
                      Me = Ne.createElement("canvas");
                    Me.width = ee.width, Me.height = ee.height, Pe !== Me.toDataURL(Qe.type, Qe.quality) && (Fe.rr_dataURL = Pe)
                  }
                } catch (ee) {
                  "SecurityError" === (null == (Ze = ee) ? void 0 : Ze.name) ? wP || (wP = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Ze)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Ze)
                }
                let je, Ke = !1;
                if ("img" === de && xe) {
                  JP || (JP = Ne.createElement("canvas"), vP = JP.getContext("2d"));
                  const Pe = ee,
                    Me = Pe.currentSrc || Pe.getAttribute("src") || "<unknown-src>",
                    qe = Pe.crossOrigin,
                    ye = (Pe, Ne) => Ke ? SP({
                      element: ee,
                      name: Pe,
                      value: Ne,
                      maskAllElementAttributes: le,
                      maskAttributeFn: se
                    }) : Ne,
                    Ye = () => {
                      OP(Pe, "load", Ye);
                      try {
                        JP.width = Pe.naturalWidth, JP.height = Pe.naturalHeight, vP.drawImage(Pe, 0, 0);
                        const ee = JP.toDataURL(Qe.type, Qe.quality);
                        Fe.rr_dataURL = ye("rr_dataURL", ee)
                      } catch (ee) {
                        if ("anonymous" !== Pe.crossOrigin) return Pe.crossOrigin = "anonymous", void(Pe.complete && 0 !== Pe.naturalWidth ? Ye() : Pe.addEventListener("load", Ye));
                        console.warn(`Cannot inline img src=${Me}! Error: ${ee}`)
                      }
                      "anonymous" === Pe.crossOrigin && (qe ? Fe.crossOrigin = ye("crossOrigin", qe) : Pe.removeAttribute("crossorigin"))
                    };
                  Pe.complete && 0 !== Pe.naturalWidth ? Ye() : Pe.addEventListener("load", Ye)
                }
                if ("audio" === de || "video" === de) {
                  const Pe = Fe;
                  Pe.rr_mediaState = ee.paused ? "paused" : "played", Ve.add("rr_mediaState"), Pe.rr_mediaCurrentTime = ee.currentTime, Pe.rr_mediaPlaybackRate = ee.playbackRate, Pe.rr_mediaMuted = ee.muted, Pe.rr_mediaLoop = ee.loop, Pe.rr_mediaVolume = ee.volume
                }
                if (ue || (ee.scrollLeft && (Fe.rr_scrollLeft = ee.scrollLeft), ee.scrollTop && (Fe.rr_scrollTop = ee.scrollTop)), Xe) {
                  var ze, ke, De;
                  const {
                    width: Pe,
                    height: Me,
                    left: qe,
                    top: ye
                  } = ee.getBoundingClientRect(), Ye = null === (ze = Ne.defaultView) || void 0 === ze ? void 0 : ze.getComputedStyle(ee);
                  Fe = {
                    class: Fe.class,
                    rr_width: `${Pe}px`,
                    rr_height: `${Me}px`,
                    rr_left: `${Math.floor(qe+((null===(ke=Ne.defaultView)||void 0===ke?void 0:ke.scrollX)||0))}px`,
                    rr_top: `${Math.floor(ye+((null===(De=Ne.defaultView)||void 0===De?void 0:De.scrollY)||0))}px`
                  }, Ve.add("rr_width"), Ve.add("rr_height"), Ve.add("rr_left"), Ve.add("rr_top"), Ye && (Fe.rr_position = Ye.position || "static", Ve.add("rr_position"), Ye.transform && "none" !== Ye.transform && (Fe.rr_transform = Ye.transform, Ve.add("rr_transform")), Ye.display && Ye.display.startsWith("inline") && (Fe.rr_display = Ye.display, Ve.add("rr_display")))
                }
                if ("iframe" !== de || he(Fe.src) || (ee.contentDocument || (Fe.rr_src = Fe.src), delete Fe.src), le || se)
                  for (const [Le, We] of Object.entries(Fe)) "string" != typeof We && null !== We || (Fe[Le] = SP({
                    element: ee,
                    name: Le,
                    value: We,
                    maskAllElementAttributes: le,
                    maskAttributeFn: se,
                    isGenerated: Ve.has(Le)
                  }));
                Ke = !0;
                try {
                  customElements.get(de) && (je = !0)
                } catch (ee) {}
                return {
                  type: Le.Element,
                  tagName: de,
                  attributes: Fe,
                  childNodes: [],
                  isSVG: (Je = ee, Boolean("svg" === Je.tagName || Je.ownerSVGElement) || void 0),
                  needBlock: Xe,
                  rootId: He,
                  isCustom: je
                };
                var Je
              }(ee, {
                doc: Ne,
                blockClass: qe,
                blockSelector: ye,
                inlineStylesheet: te,
                maskInputOptions: le,
                maskInputFn: Qe,
                maskAllElementAttributes: xe,
                maskAttributeFn: Re,
                dataURLOptions: me,
                inlineImages: he,
                recordCanvas: ue,
                canvasMaskingConfigured: He,
                keepIframeSrcFn: Xe,
                newlyAddedElement: de,
                rootId: Ve
              });
            case ee.TEXT_NODE:
              return function(ee, Pe) {
                const {
                  needsMask: Ne,
                  maskTextFn: Me,
                  rootId: qe
                } = Pe, ye = We.parentNode(ee), Ye = ye && ye.tagName;
                let te = We.textContent(ee);
                const le = "STYLE" === Ye || void 0,
                  se = "SCRIPT" === Ye || void 0;
                if (le && te) {
                  try {
                    var Qe;
                    if (ee.nextSibling || ee.previousSibling);
                    else if (be(ye.sheet));
                    else if (null === (Qe = ye.sheet) || void 0 === Qe ? void 0 : Qe.cssRules) {
                      const ee = xP(ye.sheet);
                      ee && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ee) && (te = ee)
                    }
                  } catch (Pe) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Pe}`, ee)
                  }
                  te = DP(te, GP(Pe.doc))
                }
                return se && (te = "SCRIPT_PLACEHOLDER"), !le && !se && te && Ne && (te = Me ? Me(te, We.parentElement(ee)) : te.replace(/[\S]/g, "*")), {
                  type: Le.Text,
                  textContent: te || "",
                  isStyle: le,
                  rootId: qe
                }
              }(ee, {
                doc: Ne,
                needsMask: Ye,
                maskTextFn: se,
                rootId: Ve
              });
            case ee.CDATA_SECTION_NODE:
              return {
                type: Le.CDATA, textContent: "", rootId: Ve
              };
            case ee.COMMENT_NODE:
              return {
                type: Le.Comment, textContent: We.textContent(ee) || "", rootId: Ve
              };
            default:
              return !1
          }
        }(ee, {
          doc: Ne,
          mirror: Me,
          blockClass: qe,
          blockSelector: ye,
          needsMask: pe,
          inlineStylesheet: se,
          maskInputOptions: Qe,
          maskTextFn: xe,
          maskInputFn: Re,
          maskAllElementAttributes: me,
          maskAttributeFn: he,
          dataURLOptions: He,
          inlineImages: Xe,
          recordCanvas: de,
          canvasMaskingConfigured: Ve,
          keepIframeSrcFn: ke,
          newlyAddedElement: De
        });
        if (!Ue) return console.warn(ee, "not serialized"), null;
        let we;
        we = Me.hasNode(ee) ? Me.getId(ee) : function(ee, Pe) {
          if (Pe.comment && ee.type === Le.Comment) return !0;
          if (ee.type === Le.Element) {
            if (Pe.script && ("script" === ee.tagName || "link" === ee.tagName && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === ee.tagName && "prefetch" === ee.attributes.rel && "string" == typeof ee.attributes.href && "js" === function(ee) {
                var Pe;
                let Ne;
                try {
                  Ne = new URL(ee, window.location.href)
                } catch (ee) {
                  return null
                }
                const Me = Ne.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Pe = null == Me ? void 0 : Me[1]) && void 0 !== Pe ? Pe : null
              }(ee.attributes.href))) return !0;
            if (Pe.headFavicon && ("link" === ee.tagName && "shortcut icon" === ee.attributes.rel || "meta" === ee.tagName && (bP(ee.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === bP(ee.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(bP(ee.attributes.rel))))) return !0;
            if ("meta" === ee.tagName) {
              if (Pe.headMetaDescKeywords && bP(ee.attributes.name).match(/^description|keywords$/)) return !0;
              if (Pe.headMetaSocial && (bP(ee.attributes.property).match(/^(og|twitter|fb):/) || bP(ee.attributes.name).match(/^(og|twitter):/) || "pinterest" === bP(ee.attributes.name))) return !0;
              if (Pe.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(bP(ee.attributes.name))) return !0;
              if (Pe.headMetaHttpEquiv && void 0 !== ee.attributes["http-equiv"]) return !0;
              if (Pe.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(bP(ee.attributes.name)) || bP(ee.attributes.property).match(/^article:/) || bP(ee.attributes.property).match(/^product:/))) return !0;
              if (Pe.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(bP(ee.attributes.name))) return !0
            }
          }
          return !1
        }(Ue, ue) || !Ae && Ue.type === Le.Text && !Ue.isStyle && !Ue.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : UP();
        const Te = Object.assign(Ue, {
          id: we
        });
        if (Me.add(ee, Te), -2 === we) return null;
        Fe && Fe(ee);
        let oe = !le;
        if (Te.type === Le.Element) {
          oe = oe && !Te.needBlock, delete Te.needBlock;
          const Pe = We.shadowRoot(ee);
          Pe && tP(Pe) && (Te.isShadowHost = !0)
        }
        if ((Te.type === Le.Document || Te.type === Le.Element) && oe) {
          ue.headWhitespace && Te.type === Le.Element && "head" === Te.tagName && (Ae = !1);
          const Pe = {
            doc: Ne,
            mirror: Me,
            blockClass: qe,
            blockSelector: ye,
            needsMask: pe,
            maskTextClass: Ye,
            maskTextSelector: te,
            skipChild: le,
            inlineStylesheet: se,
            maskInputOptions: Qe,
            maskTextFn: xe,
            maskInputFn: Re,
            maskAllElementAttributes: me,
            maskAttributeFn: he,
            slimDOMOptions: ue,
            dataURLOptions: He,
            inlineImages: Xe,
            recordCanvas: de,
            canvasMaskingConfigured: Ve,
            preserveWhiteSpace: Ae,
            onSerialize: Fe,
            onIframeLoad: Se,
            iframeLoadTimeout: Ze,
            onIframeListenerRegistered: je,
            onStylesheetLoad: Ke,
            stylesheetLoadTimeout: ze,
            keepIframeSrcFn: ke,
            depth: Je + 1,
            maxDepth: ve
          };
          if (Te.type === Le.Element && "textarea" === Te.tagName && void 0 !== Te.attributes.value);
          else
            for (const Ne of Array.from(We.childNodes(ee))) {
              const ee = NN(Ne, Pe);
              ee && Te.childNodes.push(ee)
            }
          let De = null;
          if (yP(ee) && (De = We.shadowRoot(ee)))
            for (const ee of Array.from(We.childNodes(De))) {
              const Ne = NN(ee, Pe);
              Ne && (tP(De) && (Ne.isShadow = !0), Te.childNodes.push(Ne))
            }
        }
        const re = We.parentNode(ee);
        if (re && YP(re) && tP(re) && (Te.isShadow = !0), Te.type === Le.Element && "iframe" === Te.tagName) {
          const Pe = function(ee, Pe, Ne) {
            const Me = () => {},
              qe = ee.contentWindow;
            if (!qe) return Me;
            let ye;
            try {
              ye = qe.document.readyState
            } catch (ee) {
              return Me
            }
            const Ye = () => Pe();
            if ("complete" !== ye) {
              let Me = !1,
                qe = null;
              const ye = () => {
                  Me || (Me = !0, null !== qe && (clearTimeout(qe), qe = null), OP(ee, "load", te), ee.addEventListener("load", Ye), Pe())
                },
                te = () => ye();
              return qe = setTimeout(ye, Ne), ee.addEventListener("load", te), () => {
                null !== qe && (clearTimeout(qe), qe = null), Me ? OP(ee, "load", Ye) : (Me = !0, OP(ee, "load", te))
              }
            }
            const te = "about:blank";
            let le;
            try {
              le = qe.location.href
            } catch (ee) {
              return Me
            }
            if (le !== te || ee.src === te || "" === ee.src) {
              const Ne = setTimeout(Pe, 0);
              return ee.addEventListener("load", Ye), () => {
                clearTimeout(Ne), OP(ee, "load", Ye)
              }
            }
            return ee.addEventListener("load", Ye), () => {
              OP(ee, "load", Ye)
            }
          }(ee, (() => {
            const Pe = ee.contentDocument;
            if (Pe && Se) {
              const Ne = NN(Pe, {
                doc: Pe,
                mirror: Me,
                blockClass: qe,
                blockSelector: ye,
                needsMask: pe,
                maskTextClass: Ye,
                maskTextSelector: te,
                skipChild: !1,
                inlineStylesheet: se,
                maskInputOptions: Qe,
                maskTextFn: xe,
                maskInputFn: Re,
                maskAllElementAttributes: me,
                maskAttributeFn: he,
                slimDOMOptions: ue,
                dataURLOptions: He,
                inlineImages: Xe,
                recordCanvas: de,
                canvasMaskingConfigured: Ve,
                preserveWhiteSpace: Ae,
                onSerialize: Fe,
                onIframeLoad: Se,
                iframeLoadTimeout: Ze,
                onIframeListenerRegistered: je,
                onStylesheetLoad: Ke,
                stylesheetLoadTimeout: ze,
                keepIframeSrcFn: ke,
                depth: Je + 1,
                maxDepth: ve
              });
              Ne && Se(ee, Ne)
            }
          }), Ze);
          null == je || je(ee, Pe)
        }
        return Te.type === Le.Element && "link" === Te.tagName && fP(Te.attributes.rel) && function(Pe, le, Le) {
          if (cP.has(Pe)) return;
          let je;
          try {
            je = Pe.sheet
          } catch (ee) {
            return
          }
          if (je) return;
          const We = new AbortController;
          let De = !1;
          const ne = () => {
              if (!De) {
                De = !0;
                try {
                  (() => {
                    if (Ke) {
                      const Pe = NN(ee, {
                        doc: Ne,
                        mirror: Me,
                        blockClass: qe,
                        blockSelector: ye,
                        needsMask: pe,
                        maskTextClass: Ye,
                        maskTextSelector: te,
                        skipChild: !1,
                        inlineStylesheet: se,
                        maskInputOptions: Qe,
                        maskTextFn: xe,
                        maskInputFn: Re,
                        maskAllElementAttributes: me,
                        maskAttributeFn: he,
                        slimDOMOptions: ue,
                        dataURLOptions: He,
                        inlineImages: Xe,
                        recordCanvas: de,
                        canvasMaskingConfigured: Ve,
                        preserveWhiteSpace: Ae,
                        onSerialize: Fe,
                        onIframeLoad: Se,
                        iframeLoadTimeout: Ze,
                        onStylesheetLoad: Ke,
                        stylesheetLoadTimeout: ze,
                        keepIframeSrcFn: ke,
                        depth: Je,
                        maxDepth: ve
                      });
                      Pe && Ke(ee, Pe)
                    }
                  })()
                } finally {
                  cP.delete(Pe), We.abort()
                }
              }
            },
            Ue = setTimeout(ne, Le);
          We.signal.addEventListener("abort", (() => clearTimeout(Ue)), {
            once: !0
          }), Pe.addEventListener("load", ne, {
            signal: We.signal,
            once: !0
          }), cP.set(Pe, We)
        }(ee, 0, ze), Te
      }

      function MN(ee) {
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
      var qN = class ee {
        constructor() {
          qP(this, "parentElement", null), qP(this, "parentNode", null), qP(this, "ownerDocument", void 0), qP(this, "firstChild", null), qP(this, "lastChild", null), qP(this, "previousSibling", null), qP(this, "nextSibling", null), qP(this, "ELEMENT_NODE", 1), qP(this, "TEXT_NODE", 3), qP(this, "nodeType", void 0), qP(this, "nodeName", void 0), qP(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ee = [];
          let Pe = this.firstChild;
          for (; Pe;) ee.push(Pe), Pe = Pe.nextSibling;
          return ee
        }
        contains(Pe) {
          if (!(Pe instanceof ee)) return !1;
          if (Pe.ownerDocument !== this.ownerDocument) return !1;
          if (Pe === this) return !0;
          for (; Pe.parentNode;) {
            if (Pe.parentNode === this) return !0;
            Pe = Pe.parentNode
          }
          return !1
        }
        appendChild(ee) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ee, Pe) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ee) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function yN(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Me = {
          capture: !0,
          passive: !0
        };
        return Ne.addEventListener(ee, Pe, Me), () => YN(Ne, ee, Pe, Me)
      }

      function YN(ee, Pe, Ne, Me) {
        tN((() => {
          const qe = ee.removeEventListener;
          "function" == typeof qe && (void 0 !== Me ? qe.call(ee, Pe, Ne, Me) : qe.call(ee, Pe, Ne))
        }))
      }

      function tN(ee) {
        try {
          ee()
        } catch (ee) {
          if (!(ee instanceof DOMException && "SecurityError" === ee.name)) throw ee
        }
      }

      function lN(ee) {
        ee.forEach((ee => {
          if ("function" == typeof ee) try {
            ee()
          } catch (ee) {}
        }))
      }
      var sN = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        QN = {
          map: {},
          getId: () => (console.warn(sN), -1),
          WU: () => (console.warn(sN), null),
          removeNodeFromMap() {
            console.warn(sN)
          },
          has: () => (console.warn(sN), !1),
          reset() {
            console.warn(sN)
          }
        };

      function xN(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Me = null,
          qe = 0;
        return function() {
          for (var ye = arguments.length, Ye = new Array(ye), te = 0; te < ye; te++) Ye[te] = arguments[te];
          const le = Date.now();
          qe || !1 !== Ne.leading || (qe = le);
          const se = Pe - (le - qe),
            Qe = this;
          0 >= se || se > Pe ? (Me && (clearTimeout(Me), Me = null), qe = le, ee.apply(Qe, Ye)) : Me || !1 === Ne.trailing || (Me = setTimeout((() => {
            qe = !1 === Ne.leading ? 0 : Date.now(), Me = null, ee.apply(Qe, Ye)
          }), se))
        }
      }

      function RN(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const ye = qe.Object.getOwnPropertyDescriptor(ee, Pe),
          Ye = () => RN(ee, Pe, ye || {}, !0);
        if (Me) return qe.Object.defineProperty(ee, Pe, Ne), Ye;
        const te = function(ee) {
          let Pe = "function" == typeof ee.setTimeout ? ee.setTimeout : void 0;
          try {
            var Ne, Me;
            const qe = null === (Ne = ee.Zone) || void 0 === Ne || null === (Me = Ne.__symbol__) || void 0 === Me ? void 0 : Me.call(Ne, "setTimeout"),
              ye = qe ? ee[qe] : void 0;
            "function" == typeof ye && (Pe = ye)
          } catch (ee) {}
          if (!Pe) return () => {};
          const qe = Pe;
          return Pe => {
            try {
              qe.call(ee, Pe, 0)
            } catch (ee) {}
          }
        }(qe);
        return qe.Object.defineProperty(ee, Pe, {
          set(ee) {
            if (te((() => {
                try {
                  Ne.set.call(this, ee)
                } catch (ee) {}
              })), ye && ye.set) {
              if (ye.get) try {
                ye.get.call(this)
              } catch (ee) {
                return
              }
              ye.set.call(this, ee)
            }
          }
        }), Ye
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (QN = new Proxy(QN, {
        get: (ee, Pe, Ne) => ("map" === Pe && console.warn(sN), Reflect.get(ee, Pe, Ne))
      }));
      var LN = Date.now;

      function mN(ee) {
        var Pe, Ne, Me, qe;
        const ye = ee.document;
        return {
          left: ye.scrollingElement ? ye.scrollingElement.scrollLeft : void 0 !== ee.pageXOffset ? ee.pageXOffset : ye.documentElement.scrollLeft || (null == ye ? void 0 : ye.body) && (null === (Pe = We.parentElement(ye.body)) || void 0 === Pe ? void 0 : Pe.scrollLeft) || (null == ye || null === (Ne = ye.body) || void 0 === Ne ? void 0 : Ne.scrollLeft) || 0,
          top: ye.scrollingElement ? ye.scrollingElement.scrollTop : void 0 !== ee.pageYOffset ? ee.pageYOffset : (null == ye ? void 0 : ye.documentElement.scrollTop) || (null == ye ? void 0 : ye.body) && (null === (Me = We.parentElement(ye.body)) || void 0 === Me ? void 0 : Me.scrollTop) || (null == ye || null === (qe = ye.body) || void 0 === qe ? void 0 : qe.scrollTop) || 0
        }
      }

      function hN() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function uN() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function HN(ee) {
        return ee ? ee.nodeType === ee.ELEMENT_NODE ? ee : We.parentElement(ee) : null
      }

      function XN(ee, Pe, Ne, Me) {
        if (!ee) return !1;
        const qe = HN(ee);
        if (!qe) return !1;
        try {
          if ("string" == typeof Pe) {
            if (qe.classList.contains(Pe)) return !0;
            if (Me && null !== qe.closest("." + Pe)) return !0
          } else if (IP(qe, Pe, Me)) return !0
        } catch (ee) {}
        if (Ne) {
          if (qe.matches(Ne)) return !0;
          if (Me && null !== qe.closest(Ne)) return !0
        }
        return !1
      }

      function dN(ee, Pe, Ne) {
        return !("TITLE" !== ee.tagName || !Ne.headTitleMutations) || -2 === Pe.getId(ee)
      }

      function VN(ee, Pe) {
        if (YP(ee)) return !1;
        const Ne = Pe.getId(ee);
        if (!Pe.has(Ne)) return !0;
        const Me = We.parentNode(ee);
        return (!Me || Me.nodeType !== ee.DOCUMENT_NODE) && (!Me || VN(Me, Pe))
      }

      function FN(ee) {
        return Boolean(ee.changedTouches)
      }

      function SN(ee, Pe) {
        return Boolean("IFRAME" === ee.nodeName && Pe.getMeta(ee))
      }

      function ZN(ee, Pe) {
        return Boolean("LINK" === ee.nodeName && ee.nodeType === ee.ELEMENT_NODE && ee.getAttribute && "stylesheet" === ee.getAttribute("rel") && Pe.getMeta(ee))
      }

      function jN(ee) {
        return !!ee && (ee instanceof qN && "shadowRoot" in ee ? Boolean(ee.shadowRoot) : Boolean(We.shadowRoot(ee)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (LN = () => (new Date).getTime());
      var KN = class {
        constructor() {
          qP(this, "id", 1), qP(this, "styleIDMap", new WeakMap), qP(this, "idStyleMap", new Map)
        }
        getId(ee) {
          var Pe;
          return null !== (Pe = this.styleIDMap.get(ee)) && void 0 !== Pe ? Pe : -1
        }
        has(ee) {
          return this.styleIDMap.has(ee)
        }
        add(ee, Pe) {
          if (this.has(ee)) return this.getId(ee);
          let Ne;
          return Ne = void 0 === Pe ? this.id++ : Pe, this.styleIDMap.set(ee, Ne), this.idStyleMap.set(Ne, ee), Ne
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

      function zN(ee) {
        var Pe;
        let Ne = null;
        return "getRootNode" in ee && (null === (Pe = We.getRootNode(ee)) || void 0 === Pe ? void 0 : Pe.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && We.host(We.getRootNode(ee)) && (Ne = We.host(We.getRootNode(ee))), Ne
      }

      function WN(ee) {
        const Pe = ee.ownerDocument;
        if (!Pe) return !1;
        if (We.contains(Pe, ee)) return !0;
        const Ne = We.isConnected(ee);
        return "boolean" == typeof Ne ? Ne : function(ee) {
          const Pe = ee.ownerDocument;
          if (!Pe) return !1;
          const Ne = function(ee) {
            let Pe, Ne = ee;
            for (; Pe = zN(Ne);) Ne = Pe;
            return Ne
          }(ee);
          return We.contains(Pe, Ne)
        }(ee)
      }

      function kN(ee) {
        return "__ln" in ee
      }
      var DN, JN = class {
          constructor() {
            qP(this, "length", 0), qP(this, "head", null), qP(this, "tail", null)
          }
          get(ee) {
            if (ee >= this.length) throw new Error("Position outside of list range");
            let Pe = this.head;
            for (let Ne = 0; ee > Ne; Ne++) Pe = (null == Pe ? void 0 : Pe.next) || null;
            return Pe
          }
          addNode(ee) {
            const Pe = {
              value: ee,
              previous: null,
              next: null
            };
            if (ee.__ln = Pe, ee.previousSibling && kN(ee.previousSibling)) {
              const Ne = ee.previousSibling.__ln.next;
              Pe.next = Ne, Pe.previous = ee.previousSibling.__ln, ee.previousSibling.__ln.next = Pe, Ne && (Ne.previous = Pe)
            } else if (ee.nextSibling && kN(ee.nextSibling) && ee.nextSibling.__ln.previous) {
              const Ne = ee.nextSibling.__ln.previous;
              Pe.previous = Ne, Pe.next = ee.nextSibling.__ln, ee.nextSibling.__ln.previous = Pe, Ne && (Ne.next = Pe)
            } else this.head && (this.head.previous = Pe), Pe.next = this.head, this.head = Pe;
            null === Pe.next && (this.tail = Pe), this.length++
          }
          removeNode(ee) {
            const Pe = ee.__ln;
            this.head && (Pe.previous ? (Pe.previous.next = Pe.next, Pe.next ? Pe.next.previous = Pe.previous : this.tail = Pe.previous) : (this.head = Pe.next, this.head ? this.head.previous = null : this.tail = null), ee.__ln && delete ee.__ln, this.length--)
          }
        },
        vN = (ee, Pe) => `${ee}@${Pe}`,
        pN = class {
          constructor() {
            qP(this, "frozen", !1), qP(this, "locked", !1), qP(this, "texts", []), qP(this, "attributes", []), qP(this, "attributeMap", new WeakMap), qP(this, "generatedAttributes", new WeakMap), qP(this, "removes", []), qP(this, "mapRemoves", new Set), qP(this, "movedMap", {}), qP(this, "addedSet", new Set), qP(this, "movedSet", new Set), qP(this, "droppedSet", new Set), qP(this, "removesSubTreeCache", new Set), qP(this, "mutationCb", void 0), qP(this, "blockClass", void 0), qP(this, "blockSelector", void 0), qP(this, "maskTextClass", void 0), qP(this, "maskTextSelector", void 0), qP(this, "inlineStylesheet", void 0), qP(this, "maskInputOptions", void 0), qP(this, "maskTextFn", void 0), qP(this, "maskInputFn", void 0), qP(this, "maskAllElementAttributes", void 0), qP(this, "maskAttributeFn", void 0), qP(this, "keepIframeSrcFn", void 0), qP(this, "recordCanvas", void 0), qP(this, "canvasMaskingConfigured", void 0), qP(this, "inlineImages", void 0), qP(this, "slimDOMOptions", void 0), qP(this, "dataURLOptions", void 0), qP(this, "doc", void 0), qP(this, "mirror", void 0), qP(this, "iframeManager", void 0), qP(this, "stylesheetManager", void 0), qP(this, "shadowDomManager", void 0), qP(this, "canvasManager", void 0), qP(this, "processedNodeManager", void 0), qP(this, "unattachedDoc", void 0), qP(this, "canvasManagerReleased", !1), qP(this, "processMutations", (ee => {
              ee.forEach(this.processMutation), this.emit()
            })), qP(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ee = ke(),
                Pe = pe();
              try {
                this.processBufferedMutations()
              } finally {
                Ne = ke() - ee, Me = Pe, ne > 0 || Ae(Ne, null != Me ? Me : De) || Ne > Be.slowestBatchMs && (Be.slowestBatchMs = Ne)
              }
              var Ne, Me
            })), qP(this, "processBufferedMutations", (() => {
              const ee = [],
                Pe = new Set,
                Ne = new JN,
                Me = ee => {
                  let Pe = ee,
                    Ne = -2;
                  for (; - 2 === Ne;) Pe = Pe && Pe.nextSibling, Ne = Pe && this.mirror.getId(Pe);
                  return Ne
                };
              let qe;
              const ye = ye => {
                var Ye;
                const te = We.parentNode(ye);
                if (!te || !WN(ye) || "TEXTAREA" === te.tagName) return;
                if (this.isBlockedAtEmission(te)) return;
                const le = YP(te) ? this.mirror.getId(zN(ye)) : this.mirror.getId(te),
                  se = Me(ye);
                if (-1 === le || -1 === se) return Ne.addNode(ye);
                null !== (Ye = qe) && void 0 !== Ye || (qe = {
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
                    SN(ee, this.mirror) && this.iframeManager.addIframe(ee), ZN(ee, this.mirror) && this.stylesheetManager.trackLinkElement(ee), jN(ee) && !XN(ee, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(We.shadowRoot(ee), this.doc)
                  },
                  onIframeLoad: (ee, Pe) => {
                    this.iframeManager.attachIframe(ee, Pe), this.shadowDomManager.observeAttachShadow(ee)
                  },
                  onIframeListenerRegistered: (ee, Pe) => {
                    this.iframeManager.registerLoadListenerDisposer(ee, Pe)
                  },
                  onStylesheetLoad: (ee, Pe) => {
                    this.stylesheetManager.attachLinkElement(ee, Pe)
                  }
                });
                const Qe = NN(ye, qe);
                Qe && (ee.push({
                  parentId: le,
                  nextId: se,
                  node: Qe
                }), Pe.add(Qe.id))
              };
              for (const le of this.mapRemoves) this.mapRemoves.delete(le), this.mirror.removeNodeFromMap(le);
              for (const le of this.movedSet) nN(this.removesSubTreeCache, le) && !this.movedSet.has(We.parentNode(le)) || ye(le);
              for (const le of this.addedSet) UN(this.droppedSet, le) || nN(this.removesSubTreeCache, le) ? UN(this.movedSet, le) ? ye(le) : this.droppedSet.add(le) : ye(le);
              let Ye = null;
              for (; Ne.length;) {
                let ee = null;
                if (Ye) {
                  const Pe = this.mirror.getId(We.parentNode(Ye.value)),
                    Ne = Me(Ye.value); - 1 !== Pe && -1 !== Ne && (ee = Ye)
                }
                if (!ee) {
                  let Pe = Ne.tail;
                  for (; Pe;) {
                    const Ne = Pe;
                    if (Pe = Pe.previous, Ne) {
                      const Pe = this.mirror.getId(We.parentNode(Ne.value));
                      if (-1 === Me(Ne.value)) continue;
                      if (-1 !== Pe) {
                        ee = Ne;
                        break
                      } {
                        const Pe = We.parentNode(Ne.value);
                        if (Pe && Pe.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Me = We.host(Pe);
                          if (-1 !== this.mirror.getId(Me)) {
                            ee = Ne;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ee) {
                  for (; Ne.head;) Ne.removeNode(Ne.head.value);
                  break
                }
                Ye = ee.previous, Ne.removeNode(ee.value), ye(ee.value)
              }
              const te = {
                texts: this.texts.filter((ee => !this.isBlockedAtEmission(ee.node))).map((ee => {
                  const Pe = ee.node,
                    Ne = We.parentNode(Pe);
                  return Ne && "TEXTAREA" === Ne.tagName && this.genTextAreaValueMutation(Ne), {
                    id: this.mirror.getId(Pe),
                    value: ee.value
                  }
                })).filter((ee => !Pe.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
                attributes: this.attributes.filter((ee => !this.isBlockedAtEmission(ee.node))).map((ee => {
                  const {
                    attributes: Pe
                  } = ee;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Pe.style) {
                    const Ne = JSON.stringify(ee.styleDiff),
                      Me = JSON.stringify(ee._unchangedStyles);
                    Pe.style.length > Ne.length && (Ne + Me).split("var(").length === Pe.style.split("var(").length && (Pe.style = ee.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Me, qe] of Object.entries(Pe))
                      if ("string" == typeof qe || null === qe) {
                        var Ne;
                        Pe[Me] = SP({
                          element: ee.node,
                          name: Me,
                          value: qe,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Ne = this.generatedAttributes.get(ee.node)) || void 0 === Ne ? void 0 : Ne.has(Me)
                        })
                      } return {
                    id: this.mirror.getId(ee.node),
                    attributes: Pe
                  }
                })).filter((ee => !Pe.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
                removes: this.removes,
                adds: ee
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (te.texts.length || te.attributes.length || te.removes.length || te.adds.length) && this.mutationCb(te)
            })), qP(this, "bufferBelongsToIframe", (ee => this.doc === ee.contentDocument)), qP(this, "genTextAreaValueMutation", (ee => {
              let Pe = this.attributeMap.get(ee);
              Pe || (Pe = {
                node: ee,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Pe), this.attributeMap.set(ee, Pe));
              const Ne = Array.from(We.childNodes(ee), (ee => We.textContent(ee) || "")).join("");
              Pe.attributes.value = dP({
                element: ee,
                maskInputOptions: this.maskInputOptions,
                tagName: ee.tagName,
                type: jP(ee),
                value: Ne,
                maskInputFn: this.maskInputFn
              })
            })), qP(this, "processMutation", (ee => {
              if (!dN(ee.target, this.mirror, this.slimDOMOptions)) switch (ee.type) {
                case "characterData": {
                  const Pe = We.textContent(ee.target);
                  XN(ee.target, this.blockClass, this.blockSelector, !1) || Pe === ee.oldValue || this.texts.push({
                    value: iP(ee.target, this.maskTextClass, this.maskTextSelector, !0) && Pe ? this.maskTextFn ? this.maskTextFn(Pe, HN(ee.target)) : Pe.replace(/[\S]/g, "*") : Pe,
                    node: ee.target
                  });
                  break
                }
                case "attributes": {
                  var Pe;
                  const Me = ee.target,
                    qe = VP(Me.tagName),
                    ye = ee.attributeName,
                    Ye = null !== (Pe = ee.attributeNamespace) && void 0 !== Pe ? Pe : null;
                  let te = function(ee, Pe, Ne) {
                      if (!Ne) return Pe;
                      const Me = ee.getAttributeNodeNS(Ne, Pe);
                      if (Me) return Me.name;
                      if ("http://www.w3.org/1999/xlink" === Ne) return `xlink:${Pe}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Ne) return `xml:${Pe}`;
                      if ("http://www.w3.org/2000/xmlns/" === Ne) return "xmlns" === Pe ? Pe : `xmlns:${Pe}`;
                      const qe = ee.lookupPrefix(Ne);
                      return qe ? `${qe}:${Pe}` : Pe
                    }(Me, ye, Ye),
                    le = Ye ? Me.getAttributeNS(Ye, ye) : ee.target.getAttribute(ye);
                  if ("value" === te) {
                    const ee = Me,
                      Pe = jP(ee);
                    le = dP({
                      element: ee,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Me.tagName,
                      type: Pe,
                      value: le,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (XN(ee.target, this.blockClass, this.blockSelector, !1) || le === ee.oldValue) return;
                  let se = this.attributeMap.get(ee.target);
                  const Qe = "iframe" === qe && "src" === te;
                  if (Qe && !this.keepIframeSrcFn(le) && Me.contentDocument) return;
                  if ("type" === te && "input" === qe && "password" === (ee.oldValue || "").toLowerCase() && Me.setAttribute("data-rr-is-password", "true"), !CP(qe, te)) {
                    var Ne;
                    se || (se = {
                      node: ee.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(se), this.attributeMap.set(ee.target, se));
                    const Pe = BP(this.doc, qe, VP(te), le, Me, this.dataURLOptions);
                    if (Qe && !this.keepIframeSrcFn(le) && (te = "rr_src"), se.attributes[te] = Pe, null === (Ne = this.generatedAttributes.get(ee.target)) || void 0 === Ne || Ne.delete(te), "style" === te) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ee) {
                        this.unattachedDoc = this.doc
                      }
                      const Pe = this.unattachedDoc.createElement("span"),
                        Ne = Me.style;
                      ee.oldValue && (Pe.style.cssText = ee.oldValue);
                      for (const ee of Array.from(Ne)) {
                        const Me = Ne.getPropertyValue(ee),
                          qe = Ne.getPropertyPriority(ee);
                        Me !== Pe.style.getPropertyValue(ee) || qe !== Pe.style.getPropertyPriority(ee) ? se.styleDiff[ee] = "" === qe ? Me : [Me, qe] : se._unchangedStyles[ee] = [Me, qe]
                      }
                      for (const ee of Array.from(Pe.style)) "" === Ne.getPropertyValue(ee) && (se.styleDiff[ee] = !1)
                    } else if ("open" === te && "dialog" === qe) {
                      se.attributes.rr_open_mode = Me.matches("dialog:modal") ? "modal" : "non-modal";
                      let Pe = this.generatedAttributes.get(ee.target);
                      Pe || (Pe = new Set, this.generatedAttributes.set(ee.target, Pe)), Pe.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (XN(ee.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ee.target.tagName) return void this.genTextAreaValueMutation(ee.target);
                  ee.addedNodes.forEach((Pe => this.genAdds(Pe, ee.target))), ee.removedNodes.forEach((Pe => {
                    const Ne = this.mirror.getId(Pe),
                      Me = YP(ee.target) ? this.mirror.getId(We.host(ee.target)) : this.mirror.getId(ee.target);
                    XN(ee.target, this.blockClass, this.blockSelector, !1) || dN(Pe, this.mirror, this.slimDOMOptions) || ! function(ee, Pe) {
                      return -1 !== Pe.getId(ee)
                    }(Pe, this.mirror) || (this.addedSet.has(Pe) ? (AN(this.addedSet, Pe), this.droppedSet.add(Pe)) : this.addedSet.has(ee.target) && -1 === Ne || VN(ee.target, this.mirror) || (this.movedSet.has(Pe) && this.movedMap[vN(Ne, Me)] ? AN(this.movedSet, Pe) : (this.removes.push({
                      parentId: Me,
                      id: Ne,
                      isShadow: !(!YP(ee.target) || !tP(ee.target)) || void 0
                    }), function(ee, Pe) {
                      const Ne = [ee];
                      for (; Ne.length;) {
                        const ee = Ne.pop();
                        Pe.has(ee) || (Pe.add(ee), We.childNodes(ee).forEach((ee => Ne.push(ee))))
                      }
                    }(Pe, this.removesSubTreeCache))), this.mapRemoves.add(Pe))
                  }))
              }
            })), qP(this, "genAdds", ((ee, Pe) => {
              if (!this.processedNodeManager.inOtherBuffer(ee, this)) {
                if (this.addedSet.has(ee)) return this.addedSet.delete(ee), void this.addedSet.add(ee);
                if (!this.movedSet.has(ee)) {
                  if (this.mirror.hasNode(ee)) {
                    if (dN(ee, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ee);
                    let Ne = null;
                    Pe && this.mirror.hasNode(Pe) && (Ne = this.mirror.getId(Pe)), Ne && -1 !== Ne && (this.movedMap[vN(this.mirror.getId(ee), Ne)] = !0)
                  } else this.addedSet.add(ee), this.droppedSet.delete(ee);
                  if (!XN(ee, this.blockClass, this.blockSelector, !1)) {
                    if (ee.nodeType === ee.TEXT_NODE) return;
                    const Pe = We.childNodes(ee);
                    for (let ee = 0, Ne = Pe.length; Ne > ee; ee++) {
                      const Ne = Pe[ee];
                      Ne && this.genAdds(Ne)
                    }
                    if (jN(ee)) {
                      const Pe = We.childNodes(We.shadowRoot(ee));
                      for (let Ne = 0, Me = Pe.length; Me > Ne; Ne++) {
                        const Me = Pe[Ne];
                        Me && (this.processedNodeManager.add(Me, this), this.genAdds(Me, ee))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ee) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Pe => {
              this[Pe] = ee[Pe]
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
            const Pe = this.blockClass,
              Ne = Pe && "string" != typeof Pe && (Pe.global || Pe.sticky) ? new RegExp(Pe) : null;
            for (; ee;) {
              if (Ne && (Ne.lastIndex = 0), XN(ee, Ne || Pe, this.blockSelector, !0)) return !0;
              const Me = "getRootNode" in ee ? We.getRootNode(ee) : null;
              ee = (null == Me ? void 0 : Me.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? We.host(Me) : null
            }
            return !1
          }
        };

      function AN(ee, Pe) {
        const Ne = [Pe];
        for (; Ne.length;) {
          const Pe = Ne.pop();
          if (ee.delete(Pe), Pe.nodeType === Pe.TEXT_NODE) continue;
          const Me = We.childNodes(Pe);
          for (let ee = 0, qe = Me.length; qe > ee; ee++) {
            const Pe = Me[ee];
            Pe && Ne.push(Pe)
          }
        }
      }

      function nN(ee, Pe, Ne) {
        return 0 !== ee.size && function(ee, Pe) {
          const Ne = We.parentNode(Pe);
          return !!Ne && ee.has(Ne)
        }(ee, Pe)
      }

      function UN(ee, Pe) {
        if (0 === ee.size) return !1;
        let Ne = We.parentNode(Pe);
        for (; Ne;) {
          if (ee.has(Ne)) return !0;
          Ne = We.parentNode(Ne)
        }
        return !1
      }
      var wN = function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return DN ? function() {
            try {
              return ee(...arguments)
            } catch (ee) {
              if (DN && !0 === DN(ee, Pe)) return;
              throw ee
            }
          } : ee
        },
        EN = [];

      function TN(ee) {
        try {
          if ("composedPath" in ee) {
            const Pe = ee.composedPath();
            if (Pe.length) return Pe[0]
          } else if ("path" in ee && ee.path.length) return ee.path[0]
        } catch (ee) {}
        return ee && ee.target
      }

      function oN(ee, Pe) {
        const Ne = new pN;
        let Me;
        Ne.init(ee);
        try {
          Me = new(Ke())(wN(Ne.processMutations.bind(Ne)));
          const qe = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ee.attributeFilter && ee.attributeFilter.length > 0 && (qe.attributeFilter = ee.attributeFilter), Me.observe(Pe, qe), EN.push(Ne), {
            observer: Me,
            buffer: Ne
          }
        } catch (ee) {
          try {
            null == Me || Me.disconnect(), Ne.destroy(), Ne.reset()
          } catch (ee) {}
          throw ee
        }
      }

      function gN(ee) {
        let {
          scrollCb: Pe,
          doc: Ne,
          mirror: Me,
          blockClass: qe,
          blockSelector: ye,
          sampling: Ye
        } = ee;
        const te = new Map,
          le = ee => {
            const Ye = TN(ee);
            if (!Ye || XN(Ye, qe, ye, !0)) return;
            const le = Me.getId(Ye);
            let se, Qe;
            if (Ye === Ne && Ne.defaultView) {
              const ee = mN(Ne.defaultView);
              se = ee.left, Qe = ee.top
            } else se = Ye.scrollLeft, Qe = Ye.scrollTop;
            const xe = `${se},${Qe}`;
            te.get(le) !== xe && (te.set(le, xe), Pe({
              id: le,
              x: se,
              y: Qe
            }))
          },
          se = [yN("scroll", wN(xN(wN((ee => le(ee))), Ye.scroll || 100)), Ne)];
        return "onscrollend" in Ne && se.push(yN("scrollend", wN(le), Ne)), () => se.forEach((ee => ee()))
      }

      function GN(ee, Pe) {
        for (let Ne = EN.length - 1; Ne >= 0; Ne--) {
          const Me = EN[Ne];
          if (!Me) continue;
          let qe = Me.bufferBelongsToIframe(ee);
          !qe && Pe && Pe.has(Me.bufferDoc()) && (qe = !0), qe && (Me.reset(), EN.splice(Ne, 1))
        }
      }
      var rN = ["INPUT", "TEXTAREA", "SELECT"],
        BN = new WeakMap;

      function CN(ee) {
        return function ee(Pe, Ne) {
          if (cN("CSSGroupingRule") && Pe.parentRule instanceof CSSGroupingRule || cN("CSSMediaRule") && Pe.parentRule instanceof CSSMediaRule || cN("CSSSupportsRule") && Pe.parentRule instanceof CSSSupportsRule || cN("CSSConditionRule") && Pe.parentRule instanceof CSSConditionRule) {
            const Me = Array.from(Pe.parentRule.cssRules).indexOf(Pe);
            return Ne.unshift(Me), ee(Pe.parentRule, Ne)
          }
          if (Pe.parentStyleSheet) {
            const ee = Array.from(Pe.parentStyleSheet.cssRules).indexOf(Pe);
            Ne.unshift(ee)
          }
          return Ne
        }(ee, [])
      }

      function fN(ee, Pe, Ne) {
        let Me, qe;
        return ee ? (ee.ownerNode ? Me = Pe.getId(ee.ownerNode) : qe = Ne.getId(ee), {
          styleId: qe,
          id: Me
        }) : {}
      }

      function IN(ee, Pe) {
        let {
          mirror: Ne,
          stylesheetManager: Me
        } = ee;
        var qe, ye;
        let Ye = null;
        Ye = Ne.getId("#document" === Pe.nodeName ? Pe : We.host(Pe));
        const te = "#document" === Pe.nodeName ? null === (qe = Pe.defaultView) || void 0 === qe ? void 0 : qe.Document : null === (ye = Pe.ownerDocument) || void 0 === ye || null === (ye = ye.defaultView) || void 0 === ye ? void 0 : ye.ShadowRoot,
          le = (null == te ? void 0 : te.prototype) ? Object.getOwnPropertyDescriptor(null == te ? void 0 : te.prototype, "adoptedStyleSheets") : void 0;
        return null !== Ye && -1 !== Ye && te && le ? (Object.defineProperty(Pe, "adoptedStyleSheets", {
          configurable: le.configurable,
          enumerable: le.enumerable,
          get() {
            var ee;
            return null === (ee = le.get) || void 0 === ee ? void 0 : ee.call(this)
          },
          set(ee) {
            let Pe;
            try {
              var Ne;
              Pe = null === (Ne = le.set) || void 0 === Ne ? void 0 : Ne.call(this, ee)
            } catch (ee) {
              if (ee && "object" == typeof ee && "NotAllowedError" === ee.name) return;
              throw ee
            }
            if (null !== Ye && -1 !== Ye) try {
              Me.adoptStyleSheets(ee, Ye)
            } catch (ee) {}
            return Pe
          }
        }), wN((() => {
          Object.defineProperty(Pe, "adoptedStyleSheets", {
            configurable: le.configurable,
            enumerable: le.enumerable,
            get: le.get,
            set: le.set
          })
        }))) : () => {}
      }
      var iN = new Set;

      function ON(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ne = ee.doc.defaultView;
        if (!Ne) return () => {};
        let qe, ye;
        ! function(ee, Pe) {
          const {
            mutationCb: Ne,
            mousemoveCb: Me,
            mouseInteractionCb: qe,
            scrollCb: ye,
            viewportResizeCb: Ye,
            inputCb: te,
            mediaInteractionCb: le,
            styleSheetRuleCb: se,
            styleDeclarationCb: Qe,
            canvasMutationCb: xe,
            fontCb: Re,
            selectionCb: Le,
            customElementCb: me
          } = ee;
          ee.mutationCb = function() {
            Pe.mutation && Pe.mutation(...arguments), Ne(...arguments)
          }, ee.mousemoveCb = function() {
            Pe.mousemove && Pe.mousemove(...arguments), Me(...arguments)
          }, ee.mouseInteractionCb = function() {
            Pe.mouseInteraction && Pe.mouseInteraction(...arguments), qe(...arguments)
          }, ee.scrollCb = function() {
            Pe.scroll && Pe.scroll(...arguments), ye(...arguments)
          }, ee.viewportResizeCb = function() {
            Pe.viewportResize && Pe.viewportResize(...arguments), Ye(...arguments)
          }, ee.inputCb = function() {
            Pe.input && Pe.input(...arguments), te(...arguments)
          }, ee.mediaInteractionCb = function() {
            Pe.mediaInteaction && Pe.mediaInteaction(...arguments), le(...arguments)
          }, ee.styleSheetRuleCb = function() {
            Pe.styleSheetRule && Pe.styleSheetRule(...arguments), se(...arguments)
          }, ee.styleDeclarationCb = function() {
            Pe.styleDeclaration && Pe.styleDeclaration(...arguments), Qe(...arguments)
          }, ee.canvasMutationCb = function() {
            Pe.canvasMutation && Pe.canvasMutation(...arguments), xe(...arguments)
          }, ee.fontCb = function() {
            Pe.font && Pe.font(...arguments), Re(...arguments)
          }, ee.selectionCb = function() {
            Pe.selection && Pe.selection(...arguments), Le(...arguments)
          }, ee.customElementCb = function() {
            Pe.customElement && Pe.customElement(...arguments), me(...arguments)
          }
        }(ee, Pe);
        const Ye = [],
          te = wN((() => {
            try {
              if (ye) try {
                ye.destroy(), ye.reset()
              } finally {
                const ee = EN.indexOf(ye); - 1 !== ee && EN.splice(ee, 1)
              }
              ee.shadowDomManager.resetForDoc(ee.doc), null == qe || qe.disconnect()
            } finally {
              lN(Ye)
            }
          })),
          xe = (ee, Pe) => {
            const Ne = wN((() => {
              try {
                return Pe()
              } catch (Pe) {
                throw iN.add(ee), Pe
              }
            }))();
            "function" == typeof Ne && Ye.push(Ne)
          };
        try {
          if (ee.recordDOM && xe("mutation", (() => {
              const Pe = oN(ee, ee.doc);
              qe = Pe.observer, ye = Pe.buffer
            })), xe("move", (() => function(ee) {
              let {
                mousemoveCb: Pe,
                sampling: Ne,
                doc: Me,
                mirror: qe
              } = ee;
              if (!1 === Ne.mousemove) return () => {};
              const ye = "number" == typeof Ne.mousemove ? Ne.mousemove : 50,
                Ye = "number" == typeof Ne.mousemoveCallback ? Ne.mousemoveCallback : 500;
              let te, se = [];
              const Qe = xN(wN((ee => {
                  const Ne = Date.now() - te;
                  Pe(se.map((ee => (ee.timeOffset -= Ne, ee))), ee), se = [], te = null
                })), Ye),
                xe = wN(xN(wN((ee => {
                  const Pe = TN(ee),
                    {
                      clientX: Ne,
                      clientY: Me
                    } = FN(ee) ? ee.changedTouches[0] : ee;
                  te || (te = LN()), se.push({
                    x: Ne,
                    y: Me,
                    id: qe.getId(Pe),
                    timeOffset: LN() - te
                  }), Qe("undefined" != typeof DragEvent && ee instanceof DragEvent ? le.Drag : ee instanceof MouseEvent ? le.MouseMove : le.TouchMove)
                })), ye, {
                  trailing: !1
                })),
                Re = [yN("mousemove", xe, Me), yN("touchmove", xe, Me), yN("drag", xe, Me)];
              return wN((() => {
                Re.forEach((ee => ee()))
              }))
            }(ee))), xe("mouseInteraction", (() => function(ee) {
              let {
                mouseInteractionCb: Pe,
                doc: Ne,
                mirror: qe,
                blockClass: ye,
                blockSelector: Ye,
                sampling: te
              } = ee;
              if (!1 === te.mouseInteraction) return () => {};
              const le = !0 === te.mouseInteraction || void 0 === te.mouseInteraction ? {} : te.mouseInteraction,
                xe = [];
              let Re = null;
              return Object.keys(se).filter((ee => Number.isNaN(Number(ee)) && !ee.endsWith("_Departed") && !1 !== le[ee])).forEach((ee => {
                let te = VP(ee);
                const le = (ee => Ne => {
                  const te = TN(Ne);
                  if (XN(te, ye, Ye, !0)) return;
                  let le = null,
                    xe = ee;
                  if ("pointerType" in Ne) {
                    switch (Ne.pointerType) {
                      case "mouse":
                        le = Qe.Mouse;
                        break;
                      case "touch":
                        le = Qe.Touch;
                        break;
                      case "pen":
                        le = Qe.Pen
                    }
                    le === Qe.Touch && (se[ee] === se.MouseDown ? xe = "TouchStart" : se[ee] === se.MouseUp && (xe = "TouchEnd"))
                  } else FN(Ne) && (le = Qe.Touch);
                  null !== le ? (Re = le, (xe.startsWith("Touch") && le === Qe.Touch || xe.startsWith("Mouse") && le === Qe.Mouse) && (le = null)) : se[ee] === se.Click && (le = Re, Re = null);
                  const Le = FN(Ne) ? Ne.changedTouches[0] : Ne;
                  if (!Le) return;
                  const me = qe.getId(te),
                    {
                      clientX: he,
                      clientY: ue
                    } = Le;
                  wN(Pe)(Me({
                    type: se[xe],
                    id: me,
                    x: he,
                    y: ue
                  }, null !== le && {
                    pointerType: le
                  }))
                })(ee);
                if (window.PointerEvent) switch (se[ee]) {
                  case se.MouseDown:
                  case se.MouseUp:
                    te = te.replace("mouse", "pointer");
                    break;
                  case se.TouchStart:
                  case se.TouchEnd:
                    return
                }
                xe.push(yN(te, le, Ne))
              })), wN((() => {
                xe.forEach((ee => ee()))
              }))
            }(ee))), xe("scroll", (() => gN(ee))), xe("viewportResize", (() => function(ee, Pe) {
              let {
                viewportResizeCb: Ne
              } = ee, {
                win: Me
              } = Pe, qe = -1, ye = -1;
              return yN("resize", wN(xN(wN((() => {
                const ee = hN(),
                  Pe = uN();
                qe === ee && ye === Pe || (Ne({
                  width: Number(Pe),
                  height: Number(ee)
                }), qe = ee, ye = Pe)
              })), 200)), Me)
            }(ee, {
              win: Ne
            }))), xe("input", (() => function(ee) {
              let {
                inputCb: Pe,
                doc: Ne,
                mirror: qe,
                blockClass: ye,
                blockSelector: Ye,
                ignoreClass: te,
                ignoreSelector: le,
                maskInputOptions: se,
                maskInputFn: Qe,
                sampling: xe,
                userTriggeredOnInput: Re
              } = ee;

              function Le(ee) {
                let Pe = TN(ee);
                const Me = ee.isTrusted,
                  qe = Ne.defaultView;
                if (Pe && qe && !(Pe instanceof qe.HTMLElement)) return;
                const xe = Pe && Pe.tagName;
                if (Pe && "OPTION" === xe && (Pe = We.parentElement(Pe)), !Pe || !xe || 0 > rN.indexOf(xe) || XN(Pe, ye, Ye, !0)) return;
                if (Pe.classList.contains(te) || le && Pe.matches(le)) return;
                let Le = Pe.value,
                  he = !1;
                const ue = jP(Pe) || "";
                "radio" === ue || "checkbox" === ue ? he = Pe.checked : (se[xe.toLowerCase()] || se[ue]) && (Le = dP({
                  element: Pe,
                  maskInputOptions: se,
                  tagName: xe,
                  type: ue,
                  value: Le,
                  maskInputFn: Qe
                })), me(Pe, Re ? {
                  text: Le,
                  isChecked: he,
                  userTriggered: Me
                } : {
                  text: Le,
                  isChecked: he
                });
                const He = Pe.name;
                "radio" === ue && He && he && Ne.querySelectorAll(`input[type="radio"][name="${He}"]`).forEach((ee => {
                  if (ee !== Pe) {
                    const Pe = ee.value;
                    me(ee, Re ? {
                      text: Pe,
                      isChecked: !he,
                      userTriggered: !1
                    } : {
                      text: Pe,
                      isChecked: !he
                    })
                  }
                }))
              }

              function me(ee, Ne) {
                const ye = BN.get(ee);
                if (!ye || ye.text !== Ne.text || ye.isChecked !== Ne.isChecked) {
                  BN.set(ee, Ne);
                  const ye = qe.getId(ee);
                  wN(Pe)(Me(Me({}, Ne), {}, {
                    id: ye
                  }))
                }
              }
              const he = ("last" === xe.input ? ["change"] : ["input", "change"]).map((ee => yN(ee, wN(Le), Ne))),
                ue = Ne.defaultView;
              if (!ue) return () => {
                he.forEach((ee => ee()))
              };
              const He = ue.Object.getOwnPropertyDescriptor(ue.HTMLInputElement.prototype, "value");
              return He && He.set && he.push(...[
                [ue.HTMLInputElement.prototype, "value"],
                [ue.HTMLInputElement.prototype, "checked"],
                [ue.HTMLSelectElement.prototype, "value"],
                [ue.HTMLTextAreaElement.prototype, "value"],
                [ue.HTMLSelectElement.prototype, "selectedIndex"],
                [ue.HTMLOptionElement.prototype, "selected"]
              ].map((ee => RN(ee[0], ee[1], {
                set() {
                  wN(Le)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, ue)))), wN((() => {
                lN(he)
              }))
            }(ee))), xe("mediaInteraction", (() => function(ee) {
              let {
                mediaInteractionCb: Pe,
                blockClass: Ne,
                blockSelector: Me,
                mirror: qe,
                sampling: ye,
                doc: Ye
              } = ee;
              const te = wN((ee => xN(wN((ye => {
                  const Ye = TN(ye);
                  if (!Ye || XN(Ye, Ne, Me, !0)) return;
                  const {
                    currentTime: te,
                    volume: le,
                    muted: se,
                    playbackRate: Qe,
                    loop: xe
                  } = Ye;
                  Pe({
                    type: ee,
                    id: qe.getId(Ye),
                    currentTime: te,
                    volume: le,
                    muted: se,
                    playbackRate: Qe,
                    loop: xe
                  })
                })), ye.media || 500))),
                le = [yN("play", te(Re.Play), Ye), yN("pause", te(Re.Pause), Ye), yN("seeked", te(Re.Seeked), Ye), yN("volumechange", te(Re.VolumeChange), Ye), yN("ratechange", te(Re.RateChange), Ye)];
              return wN((() => {
                le.forEach((ee => ee()))
              }))
            }(ee))), ee.recordDOM) {
            const Pe = function(ee) {
              const Pe = new Map,
                Ne = new Set;
              let Me = !0;
              const qe = ee => {
                  if (Me) try {
                    ee()
                  } catch (ee) {}
                },
                ye = ee => {
                  var Ne;
                  const Me = Pe.get(ee);
                  if (Me) {
                    for (; null === (Ne = Me[0]) || void 0 === Ne ? void 0 : Ne.ready;) {
                      const ee = Me.shift();
                      (null == ee ? void 0 : ee.emit) && qe(ee.emit)
                    }
                    0 === Me.length && Pe.delete(ee)
                  }
                };
              return {
                queueMutation(ee, Ne) {
                  if (!ee) return void qe(Ne);
                  const Me = Pe.get(ee);
                  Me ? (Me.push({
                    emit: Ne,
                    ready: !0
                  }), ye(ee)) : qe(Ne)
                },
                queuePendingMutation(Ye, te, le) {
                  if (!Me) return () => {};
                  let se = Pe.get(Ye);
                  se || (se = [], Pe.set(Ye, se));
                  const Qe = {
                    emit: te,
                    ready: !1
                  };
                  se.push(Qe);
                  let xe, Re = !1,
                    Le = !1;
                  const me = () => {
                    Re || Le || (Re = !0, void 0 !== xe && Ne.delete(xe), Qe.ready = !0, Qe.emit = void 0, ye(Ye))
                  };
                  try {
                    xe = ee.setTimeout(me, 5e3), Re || Le ? ee.clearTimeout(xe) : Ne.add(xe)
                  } catch (ee) {
                    me()
                  }
                  return Pe => {
                    !Le && Me && (Le = !0, void 0 !== xe && (ee.clearTimeout(xe), Ne.delete(xe)), Re ? Pe && qe(le) : (Qe.ready = !0, Pe || (Qe.emit = void 0), ye(Ye)))
                  }
                },
                reset() {
                  Me = !1, Ne.forEach((Pe => ee.clearTimeout(Pe))), Ne.clear(), Pe.clear()
                }
              }
            }(Ne);
            Ye.push(Pe.reset), xe("styleSheet", (() => function(ee, Pe) {
              let {
                styleSheetRuleCb: Ne,
                mirror: Me,
                stylesheetManager: qe
              } = ee, {
                win: ye,
                mutationQueue: Ye
              } = Pe;
              if (!ye.CSSStyleSheet || !ye.CSSStyleSheet.prototype) return () => {};
              const te = ye.CSSStyleSheet.prototype.insertRule;
              ye.CSSStyleSheet.prototype.insertRule = new Proxy(te, {
                apply: wN(((ee, Pe, ye) => {
                  const [te] = ye, le = ee.apply(Pe, ye);
                  qe.onCssomSheetMutation(Pe);
                  const {
                    id: se,
                    styleId: Qe
                  } = fN(Pe, Me, qe.styleMirror);
                  return (se && -1 !== se || Qe && -1 !== Qe) && Ye.queueMutation(Pe, (() => Ne({
                    id: se,
                    styleId: Qe,
                    adds: [{
                      rule: te,
                      index: le
                    }]
                  }))), le
                }), "host")
              }), ye.CSSStyleSheet.prototype.addRule = function(ee, Pe) {
                let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return ye.CSSStyleSheet.prototype.insertRule.apply(this, [`${ee} { ${Pe} }`, Ne])
              };
              const le = ye.CSSStyleSheet.prototype.deleteRule;
              let se, Qe;
              ye.CSSStyleSheet.prototype.deleteRule = new Proxy(le, {
                apply: wN(((ee, Pe, ye) => {
                  const [te] = ye, le = ee.apply(Pe, ye);
                  qe.onCssomSheetMutation(Pe);
                  const {
                    id: se,
                    styleId: Qe
                  } = fN(Pe, Me, qe.styleMirror);
                  return (se && -1 !== se || Qe && -1 !== Qe) && Ye.queueMutation(Pe, (() => Ne({
                    id: se,
                    styleId: Qe,
                    removes: [{
                      index: te
                    }]
                  }))), le
                }), "host")
              }), ye.CSSStyleSheet.prototype.removeRule = function(ee) {
                return ye.CSSStyleSheet.prototype.deleteRule.apply(this, [ee])
              }, ye.CSSStyleSheet.prototype.replace && (se = ye.CSSStyleSheet.prototype.replace, ye.CSSStyleSheet.prototype.replace = new Proxy(se, {
                apply: wN(((ee, Pe, ye) => {
                  const [te] = ye, le = ee.apply(Pe, ye);
                  try {
                    const ee = null == le ? void 0 : le.then;
                    if (Pe.ownerNode || !le || "function" != typeof ee) return le;
                    qe.onCssomSheetMutation(Pe);
                    const {
                      id: ye,
                      styleId: se
                    } = fN(Pe, Me, qe.styleMirror);
                    if (!(ye && -1 !== ye || se && -1 !== se)) return le;
                    const Qe = Ye.queuePendingMutation(Pe, (() => Ne({
                      id: ye,
                      styleId: se,
                      replace: te
                    })), (() => {
                      const ee = xP(Pe);
                      null !== ee && Ne({
                        id: ye,
                        styleId: se,
                        replace: ee
                      })
                    }));
                    try {
                      ee.call(le, (() => Qe(!0)), (() => Qe(!1)))
                    } catch (Ne) {
                      Qe(!1)
                    }
                  } catch (Ne) {}
                  return le
                }), "host")
              })), ye.CSSStyleSheet.prototype.replaceSync && (Qe = ye.CSSStyleSheet.prototype.replaceSync, ye.CSSStyleSheet.prototype.replaceSync = new Proxy(Qe, {
                apply: wN(((ee, Pe, ye) => {
                  const [te] = ye, le = ee.apply(Pe, ye);
                  qe.onCssomSheetMutation(Pe);
                  const {
                    id: se,
                    styleId: Qe
                  } = fN(Pe, Me, qe.styleMirror);
                  return (se && -1 !== se || Qe && -1 !== Qe) && Ye.queueMutation(Pe, (() => Ne({
                    id: se,
                    styleId: Qe,
                    replaceSync: te
                  }))), le
                }), "host")
              }));
              const xe = {};
              aN("CSSGroupingRule") ? xe.CSSGroupingRule = ye.CSSGroupingRule : (aN("CSSMediaRule") && (xe.CSSMediaRule = ye.CSSMediaRule), aN("CSSConditionRule") && (xe.CSSConditionRule = ye.CSSConditionRule), aN("CSSSupportsRule") && (xe.CSSSupportsRule = ye.CSSSupportsRule));
              const Re = {};
              return Object.entries(xe).forEach((ee => {
                let [Pe, ye] = ee;
                Re[Pe] = {
                  insertRule: ye.prototype.insertRule,
                  deleteRule: ye.prototype.deleteRule
                }, ye.prototype.insertRule = new Proxy(Re[Pe].insertRule, {
                  apply: wN(((ee, Pe, ye) => {
                    const [te] = ye, le = ee.apply(Pe, ye);
                    qe.onCssomSheetMutation(Pe.parentStyleSheet);
                    const {
                      id: se,
                      styleId: Qe
                    } = fN(Pe.parentStyleSheet, Me, qe.styleMirror);
                    if (Pe.parentStyleSheet && (se && -1 !== se || Qe && -1 !== Qe)) {
                      const ee = [...CN(Pe), le];
                      Ye.queueMutation(Pe.parentStyleSheet, (() => Ne({
                        id: se,
                        styleId: Qe,
                        adds: [{
                          rule: te,
                          index: ee
                        }]
                      })))
                    }
                    return le
                  }), "host")
                }), ye.prototype.deleteRule = new Proxy(Re[Pe].deleteRule, {
                  apply: wN(((ee, Pe, ye) => {
                    const [te] = ye, le = ee.apply(Pe, ye);
                    qe.onCssomSheetMutation(Pe.parentStyleSheet);
                    const {
                      id: se,
                      styleId: Qe
                    } = fN(Pe.parentStyleSheet, Me, qe.styleMirror);
                    if (Pe.parentStyleSheet && (se && -1 !== se || Qe && -1 !== Qe)) {
                      const ee = [...CN(Pe), te];
                      Ye.queueMutation(Pe.parentStyleSheet, (() => Ne({
                        id: se,
                        styleId: Qe,
                        removes: [{
                          index: ee
                        }]
                      })))
                    }
                    return le
                  }), "host")
                })
              })), wN((() => {
                ye.CSSStyleSheet.prototype.insertRule = te, ye.CSSStyleSheet.prototype.deleteRule = le, se && (ye.CSSStyleSheet.prototype.replace = se), Qe && (ye.CSSStyleSheet.prototype.replaceSync = Qe), Object.entries(xe).forEach((ee => {
                  let [Pe, Ne] = ee;
                  Ne.prototype.insertRule = Re[Pe].insertRule, Ne.prototype.deleteRule = Re[Pe].deleteRule
                }))
              }))
            }(ee, {
              win: Ne,
              mutationQueue: Pe
            }))), xe("adoptedStyleSheet", (() => IN(ee, ee.doc))), xe("styleDeclaration", (() => function(ee, Pe) {
              let {
                styleDeclarationCb: Ne,
                mirror: Me,
                ignoreCSSAttributes: qe,
                stylesheetManager: ye
              } = ee, {
                win: Ye,
                mutationQueue: te
              } = Pe;
              const le = Ye.CSSStyleDeclaration.prototype.setProperty;
              Ye.CSSStyleDeclaration.prototype.setProperty = new Proxy(le, {
                apply: wN(((ee, Pe, Ye) => {
                  var le;
                  const [se, Qe, xe] = Ye, Re = ee.apply(Pe, Ye);
                  if (qe.has(se)) return Re;
                  const Le = null === (le = Pe.parentRule) || void 0 === le ? void 0 : le.parentStyleSheet;
                  ye.onCssomSheetMutation(Le);
                  const {
                    id: me,
                    styleId: he
                  } = fN(Le, Me, ye.styleMirror);
                  if (me && -1 !== me || he && -1 !== he) {
                    const ee = CN(Pe.parentRule);
                    te.queueMutation(Le, (() => Ne({
                      id: me,
                      styleId: he,
                      set: {
                        property: se,
                        value: Qe,
                        priority: xe
                      },
                      index: ee
                    })))
                  }
                  return Re
                }), "host")
              });
              const se = Ye.CSSStyleDeclaration.prototype.removeProperty;
              return Ye.CSSStyleDeclaration.prototype.removeProperty = new Proxy(se, {
                apply: wN(((ee, Pe, Ye) => {
                  var le;
                  const [se] = Ye, Qe = ee.apply(Pe, Ye);
                  if (qe.has(se)) return Qe;
                  const xe = null === (le = Pe.parentRule) || void 0 === le ? void 0 : le.parentStyleSheet;
                  ye.onCssomSheetMutation(xe);
                  const {
                    id: Re,
                    styleId: Le
                  } = fN(xe, Me, ye.styleMirror);
                  if (Re && -1 !== Re || Le && -1 !== Le) {
                    const ee = CN(Pe.parentRule);
                    te.queueMutation(xe, (() => Ne({
                      id: Re,
                      styleId: Le,
                      remove: {
                        property: se
                      },
                      index: ee
                    })))
                  }
                  return Qe
                }), "host")
              }), wN((() => {
                Ye.CSSStyleDeclaration.prototype.setProperty = le, Ye.CSSStyleDeclaration.prototype.removeProperty = se
              }))
            }(ee, {
              win: Ne,
              mutationQueue: Pe
            }))), ee.collectFonts && xe("font", (() => function(ee) {
              let {
                fontCb: Pe,
                doc: Ne
              } = ee;
              const Me = Ne.defaultView;
              if (!Me) return () => {};
              const qe = [],
                ye = new WeakMap,
                Ye = Me.FontFace;
              Me.FontFace = function(ee, Pe, Ne) {
                const Me = new Ye(ee, Pe, Ne);
                return ye.set(Me, {
                  family: ee,
                  buffer: "string" != typeof Pe,
                  descriptors: Ne,
                  fontSource: "string" == typeof Pe ? Pe : JSON.stringify(Array.from(new Uint8Array(Pe)))
                }), Me
              };
              const te = ze(Ne.fonts, "add", (function(ee) {
                return function(Ne) {
                  return setTimeout(wN((() => {
                    const ee = ye.get(Ne);
                    ee && (Pe(ee), ye.delete(Ne))
                  })), 0), ee.apply(this, [Ne])
                }
              }));
              return qe.push((() => {
                Me.FontFace = Ye
              })), qe.push(te), wN((() => {
                qe.forEach((ee => ee()))
              }))
            }(ee)))
          }
          xe("selection", (() => function(ee) {
            const {
              doc: Pe,
              mirror: Ne,
              blockClass: Me,
              blockSelector: qe,
              selectionCb: ye
            } = ee;
            let Ye = !0;
            const te = wN((() => {
              const ee = Pe.getSelection();
              if (!ee || Ye && (null == ee ? void 0 : ee.isCollapsed)) return;
              Ye = ee.isCollapsed || !1;
              const te = [],
                le = ee.rangeCount || 0;
              for (let Pe = 0; le > Pe; Pe++) {
                const {
                  startContainer: ye,
                  startOffset: Ye,
                  endContainer: le,
                  endOffset: se
                } = ee.getRangeAt(Pe);
                XN(ye, Me, qe, !0) || XN(le, Me, qe, !0) || te.push({
                  start: Ne.getId(ye),
                  startOffset: Ye,
                  end: Ne.getId(le),
                  endOffset: se
                })
              }
              ye({
                FR: te
              })
            }));
            return te(), yN("selectionchange", te)
          }(ee))), xe("customElement", (() => function(ee) {
            let {
              doc: Pe,
              customElementCb: Ne
            } = ee;
            const Me = Pe.defaultView;
            return Me && Me.customElements ? ze(Me.customElements, "define", (function(ee) {
              return function(Pe, Me, qe) {
                try {
                  Ne({
                    define: {
                      name: Pe
                    }
                  })
                } catch (ee) {
                  console.warn(`Custom element callback failed for ${Pe}`)
                }
                return ee.apply(this, [Pe, Me, qe])
              }
            })) : () => {}
          }(ee)));
          for (const Pe of ee.plugins) xe(`plugin:${Pe.name}`, (() => Pe.observer(Pe.callback, Ne, Pe.options)))
        } catch (ee) {
          try {
            te()
          } catch (ee) {}
          throw ee
        }
        return te
      }

      function cN(ee) {
        return void 0 !== window[ee]
      }

      function aN(ee) {
        return Boolean(void 0 !== window[ee] && window[ee].prototype && "insertRule" in window[ee].prototype && "deleteRule" in window[ee].prototype)
      }
      var bN = class {
          constructor(ee) {
            qP(this, "generateIdFn", void 0), qP(this, "iframeRemoteIdToLocalIdMap", new WeakMap), qP(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ee
          }
          getId(ee, Pe, Ne, Me) {
            if (0 > Pe) return Pe;
            const qe = Ne || this.getRemoteIdToLocalIdMap(ee),
              ye = Me || this.getLocalIdToRemoteIdMap(ee);
            let Ye = qe.get(Pe);
            return void 0 === Ye && (Ye = this.generateIdFn(), qe.set(Pe, Ye), ye.set(Ye, Pe)), Ye
          }
          getIds(ee, Pe) {
            const Ne = this.getRemoteIdToLocalIdMap(ee),
              Me = this.getLocalIdToRemoteIdMap(ee);
            return Pe.map((Pe => this.getId(ee, Pe, Ne, Me)))
          }
          getRemoteId(ee, Pe, Ne) {
            var Me;
            return "number" != typeof Pe || 0 > Pe ? Pe : null !== (Me = (Ne || this.getLocalIdToRemoteIdMap(ee)).get(Pe)) && void 0 !== Me ? Me : -1
          }
          getRemoteIds(ee, Pe) {
            const Ne = this.getLocalIdToRemoteIdMap(ee);
            return Pe.map((Pe => this.getRemoteId(ee, Pe, Ne)))
          }
          reset(ee) {
            if (!ee) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ee), this.iframeLocalIdToRemoteIdMap.delete(ee)
          }
          getRemoteIdToLocalIdMap(ee) {
            let Pe = this.iframeRemoteIdToLocalIdMap.get(ee);
            return Pe || (Pe = new Map, this.iframeRemoteIdToLocalIdMap.set(ee, Pe)), Pe
          }
          getLocalIdToRemoteIdMap(ee) {
            let Pe = this.iframeLocalIdToRemoteIdMap.get(ee);
            return Pe || (Pe = new Map, this.iframeLocalIdToRemoteIdMap.set(ee, Pe)), Pe
          }
        },
        eM = class {
          constructor(ee) {
            qP(this, "iframes", new WeakMap), qP(this, "crossOriginIframeMap", new WeakMap), qP(this, "crossOriginIframeMirror", new bN(UP)), qP(this, "crossOriginIframeStyleMirror", void 0), qP(this, "crossOriginIframeRootIdMap", new WeakMap), qP(this, "mirror", void 0), qP(this, "mutationCb", void 0), qP(this, "wrappedEmit", void 0), qP(this, "loadListener", void 0), qP(this, "pageHideListener", void 0), qP(this, "stylesheetManager", void 0), qP(this, "recordCrossOriginIframes", void 0), qP(this, "messageHandler", void 0), qP(this, "nestedIframeListeners", new Map), qP(this, "attachedWindows", new WeakMap), qP(this, "attachedDocuments", new WeakMap), qP(this, "attachedIframes", new Map), qP(this, "loadListenerDisposers", new WeakMap), qP(this, "iframeElementsById", new Map), qP(this, "pageHideHandlers", new WeakMap), this.mutationCb = ee.mutationCb, this.wrappedEmit = ee.wrappedEmit, this.stylesheetManager = ee.stylesheetManager, this.recordCrossOriginIframes = ee.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new bN(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ee.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ee) {
            this.iframes.set(ee, !0), ee.contentWindow && this.crossOriginIframeMap.set(ee.contentWindow, ee)
          }
          registerLoadListenerDisposer(ee, Pe) {
            let Ne = this.loadListenerDisposers.get(ee);
            Ne || (Ne = new Set, this.loadListenerDisposers.set(ee, Ne)), Ne.add(Pe);
            const Me = this.mirror.getId(ee); - 1 !== Me && this.iframeElementsById.set(Me, ee)
          }
          getIframeElementById(ee) {
            var Pe, Ne, Me;
            return null !== (Pe = null !== (Ne = null === (Me = this.attachedIframes.get(ee)) || void 0 === Me ? void 0 : Me.element) && void 0 !== Ne ? Ne : this.iframeElementsById.get(ee)) && void 0 !== Pe ? Pe : null
          }
          forgetIframeId(ee) {
            this.attachedIframes.delete(ee), this.iframeElementsById.delete(ee)
          }
          disposeLoadListeners(ee) {
            const Pe = this.loadListenerDisposers.get(ee);
            Pe && (Pe.forEach((ee => tN(ee))), this.loadListenerDisposers.delete(ee))
          }
          removePageHideListener(ee) {
            const Pe = this.pageHideHandlers.get(ee);
            Pe && (Pe.forEach((ee => {
              let {
                win: Pe,
                handler: Ne
              } = ee;
              YN(Pe, "pagehide", Ne)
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
          trackIframeContent(ee, Pe) {
            const Ne = this.mirror.getId(ee);
            return this.attachedIframes.set(Ne, {
              element: ee,
              content: Pe
            }), Ne
          }
          attachIframe(ee, Pe) {
            var Ne;
            const Me = this.trackIframeContent(ee, Pe);
            if (ee.contentDocument) {
              let Pe = this.attachedDocuments.get(ee);
              Pe || (Pe = new Set, this.attachedDocuments.set(ee, Pe)), Pe.add(ee.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Me,
                nextId: null,
                node: Pe
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const qe = ee.contentWindow;
            if (this.recordCrossOriginIframes && qe && !this.nestedIframeListeners.has(qe)) {
              const Pe = this.handleMessage.bind(this);
              tN((() => {
                qe.addEventListener("message", Pe), this.nestedIframeListeners.set(qe, Pe);
                let Ne = this.attachedWindows.get(ee);
                Ne || (Ne = new Set, this.attachedWindows.set(ee, Ne)), Ne.add(qe)
              }))
            }
            tN((() => {
              const Pe = ee.contentWindow;
              if (!Pe) return;
              let Ne = this.pageHideHandlers.get(ee);
              if (Ne)
                for (const ee of Ne)
                  if (ee.win === Pe) return;
              const Me = () => {
                var Pe;
                null === (Pe = this.pageHideListener) || void 0 === Pe || Pe.call(this, ee), ee.contentDocument && this.mirror.removeNodeFromMap(ee.contentDocument)
              };
              Pe.addEventListener("pagehide", Me), Ne || (Ne = new Set, this.pageHideHandlers.set(ee, Ne)), Ne.add({
                win: Pe,
                handler: Me
              })
            })), null === (Ne = this.loadListener) || void 0 === Ne || Ne.call(this, ee), ee.contentDocument && ee.contentDocument.adoptedStyleSheets && ee.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ee.contentDocument.adoptedStyleSheets, this.mirror.getId(ee.contentDocument))
          }
          handleMessage(ee) {
            const Pe = ee;
            if ("rrweb" !== Pe.data.type || Pe.origin !== Pe.data.origin) return;
            if (!ee.source) return;
            const Ne = this.crossOriginIframeMap.get(ee.source);
            if (!Ne) return;
            const Me = this.transformCrossOriginEvent(Ne, Pe.data.event);
            Me && this.wrappedEmit(Me, Pe.data.isCheckout)
          }
          transformCrossOriginEvent(ee, Pe) {
            switch (Pe.type) {
              case te.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ee), this.crossOriginIframeStyleMirror.reset(ee), this.replaceIdOnNode(Pe.data.node, ee);
                const Ne = Pe.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ee, Ne), this.patchRootIdOnNode(Pe.data.node, Ne), this.trackIframeContent(ee, Pe.data.node), {
                  timestamp: Pe.timestamp,
                  type: te.IncrementalSnapshot,
                  data: {
                    source: le.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ee),
                      nextId: null,
                      node: Pe.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case te.Meta:
              case te.Load:
              case te.DomContentLoaded:
                return !1;
              case te.Plugin:
                return Pe;
              case te.Custom:
                return this.replaceIds(Pe.data.payload, ee, ["id", "parentId", "previousId", "nextId"]), Pe;
              case te.IncrementalSnapshot:
                switch (Pe.data.source) {
                  case le.Mutation:
                    return Pe.data.adds.forEach((Pe => {
                      this.replaceIds(Pe, ee, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Pe.node, ee);
                      const Ne = this.crossOriginIframeRootIdMap.get(ee);
                      Ne && this.patchRootIdOnNode(Pe.node, Ne)
                    })), Pe.data.removes.forEach((Pe => {
                      this.replaceIds(Pe, ee, ["parentId", "id"])
                    })), Pe.data.attributes.forEach((Pe => {
                      this.replaceIds(Pe, ee, ["id"])
                    })), Pe.data.texts.forEach((Pe => {
                      this.replaceIds(Pe, ee, ["id"])
                    })), Pe;
                  case le.Drag:
                  case le.TouchMove:
                  case le.MouseMove:
                    return Pe.data.positions.forEach((Pe => {
                      this.replaceIds(Pe, ee, ["id"])
                    })), Pe;
                  case le.ViewportResize:
                    return !1;
                  case le.MediaInteraction:
                  case le.MouseInteraction:
                  case le.Scroll:
                  case le.CanvasMutation:
                  case le.Input:
                    return this.replaceIds(Pe.data, ee, ["id"]), Pe;
                  case le.StyleSheetRule:
                  case le.StyleDeclaration:
                    return this.replaceIds(Pe.data, ee, ["id"]), this.replaceStyleIds(Pe.data, ee, ["styleId"]), Pe;
                  case le.Font:
                    return Pe;
                  case le.Selection:
                    return Pe.data.FR.forEach((Pe => {
                      this.replaceIds(Pe, ee, ["start", "end"])
                    })), Pe;
                  case le.AdoptedStyleSheet:
                    var Ne;
                    return this.replaceIds(Pe.data, ee, ["id"]), this.replaceStyleIds(Pe.data, ee, ["styleIds"]), null === (Ne = Pe.data.styles) || void 0 === Ne || Ne.forEach((Pe => {
                      this.replaceStyleIds(Pe, ee, ["styleId"])
                    })), Pe
                }
            }
            return !1
          }
          replace(ee, Pe, Ne, Me) {
            for (const qe of Me)(Array.isArray(Pe[qe]) || "number" == typeof Pe[qe]) && (Pe[qe] = Array.isArray(Pe[qe]) ? ee.getIds(Ne, Pe[qe]) : ee.getId(Ne, Pe[qe]));
            return Pe
          }
          replaceIds(ee, Pe, Ne) {
            return this.replace(this.crossOriginIframeMirror, ee, Pe, Ne)
          }
          replaceStyleIds(ee, Pe, Ne) {
            return this.replace(this.crossOriginIframeStyleMirror, ee, Pe, Ne)
          }
          replaceIdOnNode(ee, Pe) {
            this.replaceIds(ee, Pe, ["id", "rootId"]), "childNodes" in ee && ee.childNodes.forEach((ee => {
              this.replaceIdOnNode(ee, Pe)
            }))
          }
          patchRootIdOnNode(ee, Pe) {
            ee.type === Le.Document || ee.rootId || (ee.rootId = Pe), "childNodes" in ee && ee.childNodes.forEach((ee => {
              this.patchRootIdOnNode(ee, Pe)
            }))
          }
          removeIframeById(ee) {
            const Pe = this.attachedIframes.get(ee),
              Ne = (null == Pe ? void 0 : Pe.element) || this.iframeElementsById.get(ee) || this.mirror.WU(ee);
            if (this.iframeElementsById.delete(ee), Ne) {
              const ee = Ne.contentWindow,
                Pe = this.attachedWindows.get(Ne);
              Pe && (Pe.forEach((ee => {
                const Pe = this.nestedIframeListeners.get(ee);
                Pe && (YN(ee, "message", Pe), this.nestedIframeListeners.delete(ee)), this.crossOriginIframeMap.delete(ee)
              })), this.attachedWindows.delete(Ne)), ee && this.nestedIframeListeners.has(ee) && (YN(ee, "message", this.nestedIframeListeners.get(ee)), this.nestedIframeListeners.delete(ee)), ee && this.crossOriginIframeMap.delete(ee), this.iframes.delete(Ne), this.disposeLoadListeners(Ne), this.removePageHideListener(Ne);
              const Me = this.attachedDocuments.get(Ne);
              Me && (Me.forEach((ee => {
                tN((() => this.mirror.removeNodeFromMap(ee)))
              })), tN((() => GN(Ne, Me))), this.attachedDocuments.delete(Ne))
            }
            Pe && this.attachedIframes.delete(ee)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ee = [];
            this.attachedIframes.forEach(((Pe, Ne) => {
              this.mirror.has(Ne) || ee.push(Ne)
            })), ee.forEach((ee => this.removeIframeById(ee)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ee, Pe) => {
              let {
                content: Ne
              } = ee;
              this.mirror.has(Pe) ? this.mutationCb({
                adds: [{
                  parentId: Pe,
                  nextId: null,
                  node: Ne
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Pe)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && YN(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ee, Pe) => {
              YN(Pe, "message", ee)
            })), this.nestedIframeListeners.clear();
            const ee = new Set;
            this.iframeElementsById.forEach((Pe => ee.add(Pe))), this.attachedIframes.forEach((Pe => {
              let {
                element: Ne
              } = Pe;
              return ee.add(Ne)
            })), ee.forEach((ee => {
              this.disposeLoadListeners(ee), this.removePageHideListener(ee)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        PM = class {
          constructor(ee) {
            qP(this, "shadowDoms", new WeakSet), qP(this, "mutationCb", void 0), qP(this, "scrollCb", void 0), qP(this, "bypassOptions", void 0), qP(this, "mirror", void 0), qP(this, "restoreHandlers", []), this.mutationCb = ee.mutationCb, this.scrollCb = ee.scrollCb, this.bypassOptions = ee.bypassOptions, this.mirror = ee.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ee, Pe) {
            var Ne, qe;
            if (!tP(ee)) return;
            if (this.shadowDoms.has(ee)) return;
            this.shadowDoms.add(ee);
            const ye = null !== (Ne = null === (qe = We.host(ee)) || void 0 === qe ? void 0 : qe.ownerDocument) && void 0 !== Ne ? Ne : Pe,
              {
                observer: Ye,
                buffer: te
              } = oN(Me(Me({}, this.bypassOptions), {}, {
                doc: ye,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ee);
            this.restoreHandlers.push({
              doc: ye,
              handler() {
                Ye.disconnect(), te.destroy(), te.releaseCanvasManager();
                const ee = EN.indexOf(te); - 1 !== ee && EN.splice(ee, 1)
              }
            }), this.restoreHandlers.push({
              doc: ye,
              handler: gN(Me(Me({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ee,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ee.adoptedStyleSheets && ee.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ee.adoptedStyleSheets, this.mirror.getId(We.host(ee))), this.restoreHandlers.push({
                doc: ye,
                handler: IN({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ee)
              })
            }), 0)
          }
          observeAttachShadow(ee) {
            tN((() => {
              const Pe = ee.contentWindow,
                Ne = ee.contentDocument;
              Pe && Ne && this.patchAttachShadow(Pe.Element, Ne)
            }))
          }
          patchAttachShadow(ee, Pe) {
            const Ne = this;
            this.restoreHandlers.push({
              doc: Pe,
              handler: ze(ee.prototype, "attachShadow", (function(ee) {
                return function(Me) {
                  const qe = ee.call(this, Me),
                    ye = We.shadowRoot(this);
                  return ye && WN(this) && Ne.addShadowRoot(ye, Pe), qe
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ee => {
              let {
                handler: Pe
              } = ee;
              try {
                Pe()
              } catch (Pe) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ee) {
            const Pe = [];
            for (const Ne of this.restoreHandlers)
              if (Ne.doc === ee) try {
                Ne.handler()
              } catch (ee) {} else Pe.push(Ne);
            this.restoreHandlers = Pe
          }
        },
        NM = "skip-frame";

      function MM(ee) {
        if ("object" != typeof ee || null === ee) return !1;
        const {
          x: Pe,
          y: Ne,
          width: Me,
          height: qe
        } = ee;
        return Number.isFinite(Pe) && Number.isFinite(Ne) && Number.isFinite(Me) && Number.isFinite(qe) && Me >= 0 && qe >= 0
      }
      for (var qM = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", yM = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), YM = 0; 64 > YM; YM++) yM[qM.charCodeAt(YM)] = YM;
      var tM = function(ee) {
          var Pe, Ne = new Uint8Array(ee),
            Me = Ne.length,
            qe = "";
          for (Pe = 0; Me > Pe; Pe += 3) qe += qM[Ne[Pe] >> 2], qe += qM[(3 & Ne[Pe]) << 4 | Ne[Pe + 1] >> 4], qe += qM[(15 & Ne[Pe + 1]) << 2 | Ne[Pe + 2] >> 6], qe += qM[63 & Ne[Pe + 2]];
          return Me % 3 == 2 ? qe = qe.substring(0, qe.length - 1) + "=" : Me % 3 == 1 && (qe = qe.substring(0, qe.length - 2) + "=="), qe
        },
        lM = !1,
        sM = new Map,
        QM = (ee, Pe, Ne) => {
          if (!ee || !LM(ee, Pe) && "object" != typeof ee) return;
          const Me = function(ee, Pe) {
            let Ne = sM.get(ee);
            return Ne || (Ne = new Map, sM.set(ee, Ne)), Ne.has(Pe) || Ne.set(Pe, []), Ne.get(Pe)
          }(Ne, ee.constructor.name);
          let qe = Me.indexOf(ee);
          return -1 === qe && (qe = Me.length, Me.push(ee)), qe
        };

      function xM(ee, Pe, Ne, Me) {
        if (ee instanceof Array) return ee.map((ee => xM(ee, Pe, Ne, Me)));
        if (null === ee) return ee;
        if (ee instanceof Float32Array || ee instanceof Float64Array || ee instanceof Int32Array || ee instanceof Uint32Array || ee instanceof Uint8Array || ee instanceof Uint16Array || ee instanceof Int16Array || ee instanceof Int8Array || ee instanceof Uint8ClampedArray) return {
          rr_type: ee.constructor.name,
          args: [Object.values(ee)]
        };
        if (ee instanceof ArrayBuffer) return {
          rr_type: ee.constructor.name,
          base64: tM(ee)
        };
        if (ee instanceof DataView) return {
          rr_type: ee.constructor.name,
          args: [xM(ee.buffer, Pe, Ne, Me), ee.byteOffset, ee.byteLength]
        };
        if (ee instanceof HTMLImageElement) {
          const Pe = ee.constructor.name,
            {
              src: Ne
            } = ee;
          return {
            rr_type: Pe,
            src: Ne
          }
        }
        if (ee instanceof HTMLCanvasElement) {
          const Pe = "HTMLImageElement";
          let Ne;
          try {
            Ne = ee.toDataURL(Me.type, Me.quality)
          } catch (ee) {
            throw function(ee) {
              "SecurityError" === (null == ee ? void 0 : ee.name) ? lM || (lM = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ee)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ee)
            }(ee), ee
          }
          return {
            rr_type: Pe,
            src: Ne
          }
        }
        return ee instanceof ImageData ? {
          rr_type: ee.constructor.name,
          args: [xM(ee.data, Pe, Ne, Me), ee.width, ee.height]
        } : LM(ee, Pe) || "object" == typeof ee ? {
          rr_type: ee.constructor.name,
          index: QM(ee, Pe, Ne)
        } : ee
      }
      var RM = (ee, Pe, Ne, Me) => ee.map((ee => xM(ee, Pe, Ne, Me))),
        LM = (ee, Pe) => {
          const Ne = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ee => "function" == typeof Pe[ee]));
          return Boolean(Ne.find((Ne => ee instanceof Pe[Ne])))
        },
        mM = ["webgl", "webgl2"];

      function hM(ee) {
        return "nodeType" in ee
      }

      function uM(ee, Pe, Ne, qe) {
        const ye = [];
        try {
          if (qe) {
            const qe = function(ee, Pe, Ne) {
              const qe = ee.GPUCanvasContext;
              if ((null == qe ? void 0 : qe.prototype) && "function" == typeof qe.prototype.configure) return ze(qe.prototype, "configure", (function(qe) {
                return function(ye) {
                  const Ye = function(ee) {
                    const {
                      canvas: Pe
                    } = ee;
                    return Pe && "object" == typeof Pe ? Pe : null
                  }(this);
                  if (!Ye || hM(Ye) && XN(Ye, Pe, Ne, !0)) return qe.call(this, ye);
                  hM(Ye) && !("__context" in Ye) && (Ye.__context = "webgpu");
                  const te = function(ee) {
                    const Pe = ee.GPUTextureUsage;
                    return Pe ? Pe.COPY_SRC | Pe.RENDER_ATTACHMENT : null
                  }(ee);
                  return qe.call(this, null !== te && ye ? Me(Me({}, ye), {}, {
                    usage: "number" == typeof ye.usage ? ye.usage | te : te
                  }) : ye)
                }
              }))
            }(ee, Pe, Ne);
            qe && ye.push(qe)
          }
          const Ye = ze(ee.HTMLCanvasElement.prototype, "getContext", (function(ee) {
            return function(Me) {
              const ye = function(ee) {
                return "experimental-webgl" === ee ? "webgl" : ee
              }(Me);
              for (var Ye = arguments.length, te = new Array(Ye > 1 ? Ye - 1 : 0), le = 1; le < Ye; le++) te[le - 1] = arguments[le];
              if (!XN(this, Pe, Ne, !0) && ("__context" in this || (this.__context = ye), qe && mM.includes(ye)))
                if (te[0] && "object" == typeof te[0]) {
                  const ee = te[0];
                  ee.preserveDrawingBuffer || (ee.preserveDrawingBuffer = !0)
                } else te.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ee.apply(this, [Me, ...te])
            }
          }));
          ye.push(Ye)
        } catch (ee) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          ye.forEach((ee => ee()))
        }
      }

      function HM(ee, Pe, Ne, Me, qe, ye, Ye) {
        const te = [],
          le = Object.getOwnPropertyNames(ee);
        for (const se of le)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(se)) try {
            if ("function" != typeof ee[se]) continue;
            const le = ze(ee, se, (function(ee) {
              return function() {
                for (var te = arguments.length, le = new Array(te), Qe = 0; Qe < te; Qe++) le[Qe] = arguments[Qe];
                const xe = ee.apply(this, le);
                if (QM(xe, ye, this), this.canvas && "tagName" in this.canvas && !XN(this.canvas, Me, qe, !0)) {
                  let Me;
                  try {
                    Me = RM(le, ye, this, Ye)
                  } catch (ee) {}
                  Me && Ne(this.canvas, {
                    type: Pe,
                    property: se,
                    args: Me
                  })
                }
                return xe
              }
            }));
            te.push(le)
          } catch (ye) {
            const Ye = RN(ee, se, {
              set(ee) {
                this.canvas && "tagName" in this.canvas && !XN(this.canvas, Me, qe, !0) && Ne(this.canvas, {
                  type: Pe,
                  property: se,
                  args: [ee],
                  setter: !0
                })
              }
            });
            te.push(Ye)
          }
        return te
      }
      var XM = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        dM = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", XM], {
          type: "text/javascript;charset=utf-8"
        });

      function VM(ee) {
        let Pe;
        try {
          if (Pe = dM && (self.URL || self.webkitURL).createObjectURL(dM), !Pe) throw "";
          const Ne = new Worker(Pe, {
            name: null == ee ? void 0 : ee.name
          });
          return Ne.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Pe)
          })), Ne
        } catch (Pe) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(XM), {
            name: null == ee ? void 0 : ee.name
          })
        }
      }
      var FM = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function SM(ee) {
        for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
        console.warn(`[replay] canvas capture: ${ee}`, ...Ne)
      }
      var ZM, jM, KM, zM = class {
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
            qP(this, "pendingCanvasMutations", new Map), qP(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), qP(this, "mirror", void 0), qP(this, "mutationCb", void 0), qP(this, "resetObservers", void 0), qP(this, "frozen", !1), qP(this, "locked", !1), qP(this, "rafIdTimestamp", null), qP(this, "rafIdFlush", null), qP(this, "refCount", 0), qP(this, "torndown", !1), qP(this, "resetFrameDedup", null), qP(this, "processMutation", ((ee, Pe) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ee) || this.pendingCanvasMutations.set(ee, []), this.pendingCanvasMutations.get(ee).push(Pe)
            }));
            const {
              sampling: Pe = "all",
              win: Ne,
              blockClass: Me,
              blockSelector: qe,
              recordCanvas: ye,
              dataURLOptions: Ye,
              resolutionScale: te,
              canvasMasking: le
            } = ee;
            this.mutationCb = ee.mutationCb, this.mirror = ee.mirror, ye && "all" === Pe && this.initCanvasMutationObserver(Ne, Me, qe, Ye), ye && "number" == typeof Pe && this.initCanvasFPSObserver(Pe, Ne, Me, qe, {
              dataURLOptions: Ye,
              resolutionScale: te,
              canvasMasking: le
            })
          }
          initCanvasFPSObserver(ee, Pe, Ne, Me, qe) {
            var Ye = this;
            if (!("OffscreenCanvas" in Pe)) return void SM("disabled because this browser does not support OffscreenCanvas");
            const te = "number" == typeof qe.resolutionScale && Number.isFinite(qe.resolutionScale) ? Math.min(1, Math.max(.1, qe.resolutionScale)) : 1,
              le = uM(Pe, Ne, Me, !0),
              se = new Map;
            let Qe;
            try {
              Qe = new VM
            } catch (ee) {
              return SM(`disabled because the encode worker did not start. ${FM}`, ee), void le()
            }
            let Re = !1;
            Qe.onerror = ee => {
              var Pe;
              Re = !0, SM(`stopped because the encode worker failed. ${FM}`, ee), cancelAnimationFrame(ue), null === (Pe = Qe.terminate) || void 0 === Pe || Pe.call(Qe), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Qe.postMessage({
                resetFrameDedup: !0
              })
            }, Qe.onmessage = ee => {
              const {
                id: Pe
              } = ee.data;
              if (se.set(Pe, !1), !("base64" in ee.data)) return;
              const {
                base64: Ne,
                type: Me,
                displayWidth: qe,
                displayHeight: ye
              } = ee.data;
              this.mutationCb({
                id: Pe,
                type: xe["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, qe, ye]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Ne
                      }],
                      type: Me
                    }]
                  }, 0, 0, qe, ye]
                }],
                displayWidth: qe,
                displayHeight: ye
              })
            };
            let Le = !1,
              me = !1;
            const he = 1e3 / ee;
            let ue, He = 0;
            const Xe = ee => {
              var le;
              Re || (He && he > ee - He || (He = ee, (() => {
                const ee = [],
                  qe = Pe => {
                    try {
                      Pe.querySelectorAll("canvas").forEach((Pe => {
                        XN(Pe, Ne, Me, !0) || ee.push(Pe)
                      })), Pe.querySelectorAll("*").forEach((ee => {
                        ee.shadowRoot && qe(ee.shadowRoot)
                      }))
                    } catch (ee) {}
                  };
                return qe(Pe.document), ee
              })().forEach((le = ye((function*(ee) {
                const Pe = Ye.mirror.getId(ee);
                if (-1 !== Pe && !se.get(Pe) && 0 !== ee.width && 0 !== ee.height) {
                  se.set(Pe, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ee.__context)) {
                      var Ne, Me;
                      const qe = ee.getContext(ee.__context);
                      if (null == qe || null === (Ne = qe.isContextLost) || void 0 === Ne ? void 0 : Ne.call(qe)) return void se.set(Pe, !1);
                      !1 === (null == qe || null === (Me = qe.getContextAttributes()) || void 0 === Me ? void 0 : Me.preserveDrawingBuffer) && qe.clear(qe.COLOR_BUFFER_BIT)
                    }
                    const ye = ee.clientWidth || ee.width,
                      Ye = ee.clientHeight || ee.height,
                      le = Math.max(1, Math.round(ye * te)),
                      xe = Math.max(1, Math.round(Ye * te)),
                      Re = function(ee, Pe, Ne, Me, qe, ye) {
                        if (!ee || "function" != typeof ee.regionsFn) return;
                        let Ye;
                        try {
                          Ye = ee.regionsFn(Pe)
                        } catch (ee) {
                          return NM
                        }
                        if (void 0 === Ye) return;
                        if (!Array.isArray(Ye) || !Ye.every(MM)) return NM;
                        const te = Ne / qe,
                          le = Me / ye;
                        return Ye.filter((ee => ee.width > 0 && ee.height > 0)).map((ee => {
                          const Pe = Math.floor(ee.x * te),
                            Ne = Math.floor(ee.y * le);
                          return {
                            x: Pe,
                            y: Ne,
                            width: Math.ceil((ee.x + ee.width) * te) - Pe,
                            height: Math.ceil((ee.y + ee.height) * le) - Ne
                          }
                        }))
                      }(qe.canvasMasking, ee, le, xe, ye, Ye);
                    if ("skip-frame" === Re) return Le || (Le = !0, SM("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void se.set(Pe, !1);
                    const me = yield createImageBitmap(ee, 1 > te ? {
                      resizeWidth: le,
                      resizeHeight: xe,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: le,
                      resizeHeight: xe
                    });
                    Qe.postMessage({
                      id: Pe,
                      bitmap: me,
                      width: le,
                      height: xe,
                      displayWidth: ye,
                      displayHeight: Ye,
                      dataURLOptions: qe.dataURLOptions,
                      maskRegions: Re
                    }, [me])
                  } catch (ee) {
                    me || (me = !0, SM("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ee)), se.set(Pe, !1)
                  }
                }
              })), function(ee) {
                return le.apply(this, arguments)
              }))), ue = requestAnimationFrame(Xe))
            };
            ue = requestAnimationFrame(Xe), this.resetObservers = () => {
              var ee;
              le(), cancelAnimationFrame(ue), null === (ee = Qe.terminate) || void 0 === ee || ee.call(Qe), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ee, Pe, Ne, Me) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const qe = uM(ee, Pe, Ne, !1),
              ye = function(ee, Pe, Ne, Me, qe) {
                const ye = [],
                  Ye = Object.getOwnPropertyNames(Pe.CanvasRenderingContext2D.prototype);
                for (const te of Ye) try {
                  if ("function" != typeof Pe.CanvasRenderingContext2D.prototype[te]) continue;
                  const Ye = ze(Pe.CanvasRenderingContext2D.prototype, te, (function(ye) {
                    return function() {
                      for (var Ye = arguments.length, le = new Array(Ye), se = 0; se < Ye; se++) le[se] = arguments[se];
                      return XN(this.canvas, Ne, Me, !0) || setTimeout((() => {
                        let Ne;
                        try {
                          Ne = RM(le, Pe, this, qe)
                        } catch (ee) {
                          return
                        }
                        ee(this.canvas, {
                          type: xe["2D"],
                          property: te,
                          args: Ne
                        })
                      }), 0), ye.apply(this, le)
                    }
                  }));
                  ye.push(Ye)
                } catch (qe) {
                  const Ye = RN(Pe.CanvasRenderingContext2D.prototype, te, {
                    set(Pe) {
                      XN(this.canvas, Ne, Me, !0) || ee(this.canvas, {
                        type: xe["2D"],
                        property: te,
                        args: [Pe],
                        setter: !0
                      })
                    }
                  });
                  ye.push(Ye)
                }
                return () => {
                  ye.forEach((ee => ee()))
                }
              }(this.processMutation.bind(this), ee, Pe, Ne, Me),
              Ye = function(ee, Pe, Ne, Me, qe) {
                const ye = [];
                return void 0 !== Pe.WebGLRenderingContext && ye.push(...HM(Pe.WebGLRenderingContext.prototype, xe.WebGL, ee, Ne, Me, Pe, qe)), void 0 !== Pe.WebGL2RenderingContext && ye.push(...HM(Pe.WebGL2RenderingContext.prototype, xe.WebGL2, ee, Ne, Me, Pe, qe)), () => {
                  ye.forEach((ee => ee()))
                }
              }(this.processMutation.bind(this), ee, Pe, Ne, Me);
            this.resetObservers = () => {
              qe(), ye(), Ye()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ee = Pe => {
              this.rafStamps.latestId = Pe, this.rafIdTimestamp = requestAnimationFrame(ee)
            };
            this.rafIdTimestamp = requestAnimationFrame(ee)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ee, Pe) => {
              const Ne = this.mirror.getId(Pe);
              this.flushPendingCanvasMutationFor(Pe, Ne)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ee, Pe) {
            if (this.frozen || this.locked) return;
            const Ne = this.pendingCanvasMutations.get(ee);
            if (!Ne || -1 === Pe) return;
            const Me = Ne.map((ee => function(ee, Pe) {
                if (null == ee) return {};
                var Ne, Me, qe = function(ee, Pe) {
                  if (null == ee) return {};
                  var Ne = {};
                  for (var Me in ee)
                    if ({}.hasOwnProperty.call(ee, Me)) {
                      if (Pe.includes(Me)) continue;
                      Ne[Me] = ee[Me]
                    } return Ne
                }(ee, Pe);
                if (Object.getOwnPropertySymbols) {
                  var ye = Object.getOwnPropertySymbols(ee);
                  for (Me = 0; ye.length > Me; Me++) Pe.includes(Ne = ye[Me]) || {}.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
                }
                return qe
              }(ee, Ye))),
              {
                type: qe
              } = Ne[0];
            this.mutationCb({
              id: Pe,
              type: qe,
              commands: Me
            }), this.pendingCanvasMutations.delete(ee)
          }
        },
        WM = class {
          constructor(ee) {
            var Pe;
            qP(this, "trackedLinkElements", new WeakSet), qP(this, "pendingDeferredSheets", new Set), qP(this, "mutationCb", void 0), qP(this, "adoptedStyleSheetCb", void 0), qP(this, "maskAllElementAttributes", void 0), qP(this, "maskAttributeFn", void 0), qP(this, "styleMirror", new KN), this.mutationCb = ee.mutationCb, this.adoptedStyleSheetCb = ee.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Pe = ee.maskAllElementAttributes) && void 0 !== Pe && Pe, this.maskAttributeFn = ee.maskAttributeFn
          }
          attachLinkElement(ee, Pe) {
            "_cssText" in Pe.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Pe.id,
                attributes: Pe.attributes
              }]
            }), this.trackLinkElement(ee)
          }
          beginDeferredLinkInlining(ee, Pe) {
            if (-1 === Pe || !ee.isConnected) return null;
            let Ne = null,
              Me = null;
            try {
              Me = ee.sheet, Me && (Ne = function(ee) {
                const Pe = [];
                let Ne = !1,
                  Me = null;
                const qe = new Map;

                function ye(ee) {
                  const qe = Pe.pop();
                  if ("group" === qe.kind) {
                    if (null === ee) {
                      for (; Pe.length > 0 && "group" === Pe[Pe.length - 1].kind;) Pe.pop();
                      return void ye(null)
                    }
                    const Ne = Pe[Pe.length - 1];
                    return Ne.parts.push(ee), void(Ne.index += 1)
                  }
                  if (!qe.importRule) return Ne = !0, void(Me = ee);
                  Ye(Pe[Pe.length - 1], qe.importRule, ee)
                }

                function Ye(ee, Pe, Ne) {
                  try {
                    let qe;
                    try {
                      qe = Ne || sP(Pe)
                    } catch (ee) {
                      qe = Pe.cssText
                    }
                    try {
                      var Me;
                      qe && (null === (Me = Pe.styleSheet) || void 0 === Me ? void 0 : Me.href) && (qe = DP(qe, Pe.styleSheet.href))
                    } catch (ee) {}
                    qe && ee.parts.push(qe), ee.index += 1
                  } catch (ee) {
                    ye(null)
                  }
                }

                function te(ee) {
                  const Ne = ee.rules[ee.index];
                  if ("sheet" === ee.kind && mP(Ne)) {
                    const Me = qe.get(Ne);
                    return null === Me ? (ee.parts.push(Ne.cssText), void(ee.index += 1)) : Me ? void Pe.push({
                      kind: "sheet",
                      sheet: Me.sheet,
                      rules: Me.rules,
                      sheetHref: Me.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Ne
                    }) : void Ye(ee, Ne, null)
                  }
                  if (function(ee, Ne) {
                      try {
                        const Me = function(ee) {
                          const Pe = ee;
                          if (!Pe.cssRules || 0 === Pe.cssRules.length) return null;
                          if (Pe.media && "string" == typeof Pe.media.mediaText) return `@media ${Pe.media.mediaText} {`;
                          if (hP(ee)) {
                            if ("number" == typeof Pe.type && 1 !== Pe.type) return null;
                            const Ne = Pe.style ? Pe.style.cssText : "";
                            return `${ee.selectorText} {${Ne?" "+Ne:""}`
                          }
                          if ("containerName" in Pe) return "string" != typeof Pe.containerQuery || Pe.containerName && !uP.test(Pe.containerName) ? null : `@container ${Pe.containerName?`${Pe.containerName} `:""}${Pe.containerQuery} {`;
                          if ("string" == typeof Pe.conditionText) {
                            let Me = "";
                            try {
                              var Ne;
                              Me = (null === (Ne = ee.constructor) || void 0 === Ne ? void 0 : Ne.name) || ""
                            } catch (ee) {
                              return null
                            }
                            return "" === Me || "Object" === Me || "CSSSupportsRule" === Me ? `@supports ${Pe.conditionText} {` : null
                          }
                          return "string" == typeof Pe.name ? "keyText" in Pe.cssRules[0] ? uP.test(Pe.name) ? `@keyframes ${Pe.name} {` : null : "" === Pe.name ? "@layer {" : HP.test(Pe.name) ? `@layer ${Pe.name} {` : null : null
                        }(ee);
                        if (null === Me) return !1;
                        const qe = Ne.sheetHref;
                        return Pe.push({
                          kind: "group",
                          rules: Array.from(ee.cssRules),
                          sheetHref: qe,
                          index: 0,
                          parts: [],
                          prelude: qe ? DP(Me, qe) : Me,
                          fixColons: "sheet" === Ne.kind && hP(ee) && ee.selectorText.includes(":")
                        }), !0
                      } catch (ee) {
                        return !1
                      }
                    }(Ne, ee)) return;
                  let Me = Ne.cssText;
                  "sheet" === ee.kind && hP(Ne) && Ne.selectorText.includes(":") && (Me = LP(Me)), ee.parts.push(ee.sheetHref ? DP(Me, ee.sheetHref) : Me), ee.index += 1
                }
                return function(ee) {
                  try {
                    const Ne = ee.rules || ee.cssRules;
                    if (!Ne) return !1;
                    Oe(Ne);
                    let Me = ee.href;
                    !Me && ee.ownerNode && (Me = ee.ownerNode.baseURI);
                    const ye = Array.from(Ne);
                    return Pe.push({
                        kind: "sheet",
                        sheet: ee,
                        rules: ye,
                        sheetHref: Me,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ee, Pe) {
                        const Ne = [{
                          sheet: Pe,
                          rules: ee,
                          index: 0
                        }];
                        for (; Ne.length > 0;) {
                          const Pe = Ne[Ne.length - 1];
                          if (Pe.index >= Pe.rules.length) {
                            Ne.pop();
                            continue
                          }
                          const Me = Pe.rules[Pe.index];
                          if (Pe.index += 1, !mP(Me) || qe.has(Me)) continue;
                          let ye = null;
                          try {
                            ye = Me.styleSheet
                          } catch (ee) {
                            qe.set(Me, null);
                            continue
                          }
                          if (ye && !Ne.some((ee => ee.sheet === ye))) try {
                            const ee = ye.rules || ye.cssRules;
                            if (!ee) continue;
                            Oe(ee);
                            let Pe = ye.href;
                            !Pe && ye.ownerNode && (Pe = ye.ownerNode.baseURI);
                            const Ye = Array.from(ee);
                            qe.set(Me, {
                              sheet: ye,
                              rules: Ye,
                              sheetHref: Pe
                            }), Ne.push({
                              sheet: ye,
                              rules: Ye,
                              index: 0
                            })
                          } catch (ee) {}
                        }
                      }(ye, ee), !0
                  } catch (ee) {
                    return !1
                  }
                }(ee) || (Ne = !0), {
                  advance(ee) {
                    if (Ne) return !0;
                    const qe = ke();
                    let Ye = ee > 0 ? ee : 1;
                    try {
                      for (; !Ne && Ye > 0;) {
                        const Ne = Pe[Pe.length - 1];
                        if (Ne.index >= Ne.rules.length) {
                          let Pe = null;
                          try {
                            if ("group" === Ne.kind) {
                              const ee = Ne.prelude + Ne.parts.join("") + "}";
                              Pe = Ne.fixColons ? LP(ee) : ee
                            } else Pe = lP(Ne.parts.join(""))
                          } catch (ee) {}
                          ye(Pe)
                        } else {
                          Ye -= 1;
                          try {
                            te(Ne)
                          } catch (ee) {
                            ye(null)
                          }
                        }
                      }
                    } catch (ee) {
                      Ne = !0, Me = null
                    } finally {
                      ae(ke() - qe)
                    }
                    return Ne
                  },
                  text: () => Ne ? Me : null,
                  remainingRules() {
                    if (Ne) return 0;
                    let ee = 0;
                    for (const Ne of Pe) ee += Ne.rules.length - Ne.index;
                    return ee
                  }
                }
              }(Me))
            } catch (ee) {}
            if (!Ne || !Me) return PP(), null;
            const qe = Ne;
            let ye = !1;
            const Ye = {
              sheet: Me,
              invalidate() {
                ye = !0
              }
            };
            this.pendingDeferredSheets.add(Ye);
            let te = !1;
            return {
              advance: Ne => {
                if (te) return !0;
                const le = ke(),
                  se = pe();
                let Qe = !0;
                try {
                  if (ye) return te = !0, PP(), !0;
                  if (!qe.advance(Ne)) return Qe = !1, !1;
                  te = !0;
                  const Ye = qe.text();
                  if (!ee.isConnected) return !0;
                  let le = null;
                  try {
                    le = ee.sheet
                  } catch (ee) {}
                  return le !== Me ? (PP(), !0) : Ye ? (this.emitCssTextMutation(ee, Pe, Ye), !0) : (PP(), !0)
                } finally {
                  Qe && this.pendingDeferredSheets.delete(Ye), Ae(xe = ke() - le, null != (Re = se) ? Re : De) || (Ce.totalMs += xe, xe > Ce.slowestSliceMs && (Ce.slowestSliceMs = xe))
                }
                var xe, Re
              },
              remainingRules: () => qe.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Ye)
              }
            }
          }
          onCssomSheetMutation(ee) {
            if (ee && 0 !== this.pendingDeferredSheets.size)
              for (const Pe of this.pendingDeferredSheets) Pe.sheet === ee && (this.pendingDeferredSheets.delete(Pe), Pe.invalidate())
          }
          inlineDeferredLinkElement(ee, Pe) {
            var Ne;
            null === (Ne = this.beginDeferredLinkInlining(ee, Pe)) || void 0 === Ne || Ne.advance(1 / 0)
          }
          emitCssTextMutation(ee, Pe, Ne) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Pe,
                attributes: {
                  _cssText: SP({
                    element: ee,
                    name: "_cssText",
                    value: Ne,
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
          adoptStyleSheets(ee, Pe) {
            if (0 === ee.length) return;
            const Ne = {
                id: Pe,
                styleIds: []
              },
              Me = [];
            for (const qe of ee) {
              let ee;
              if (this.styleMirror.has(qe)) ee = this.styleMirror.getId(qe);
              else {
                const Pe = this.styleMirror.add(qe);
                ee = Pe;
                const Ne = ke();
                try {
                  ce((() => {
                    try {
                      const ee = qe.rules || qe.cssRules;
                      ee && Oe(ee)
                    } catch (ee) {}
                    Me.push({
                      styleId: Pe,
                      rules: Array.from(qe.rules || CSSRule, ((ee, Pe) => ({
                        rule: RP(ee, qe.href),
                        index: Pe
                      })))
                    })
                  }))
                } finally {
                  ae(ke() - Ne)
                }
              }
              Ne.styleIds.push(ee)
            }
            Me.length > 0 && (Ne.styles = Me), this.adoptedStyleSheetCb(Ne)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), cP.forEach((ee => ee.abort())), cP.clear()
          }
          trackStylesheetInLinkElement(ee) {}
        },
        kM = class {
          constructor() {
            qP(this, "nodeMap", new WeakMap), qP(this, "active", !1)
          }
          inOtherBuffer(ee, Pe) {
            const Ne = this.nodeMap.get(ee);
            return Ne && Array.from(Ne).some((ee => ee !== Pe))
          }
          add(ee, Pe) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ee, (this.nodeMap.get(ee) || new Set).add(Pe))
          }
          destroy() {}
        },
        DM = !1;
      try {
        if (2 !== Array.from([1], (ee => 2 * ee))[0]) {
          var JM;
          const ee = document.createElement("iframe");
          document.body.appendChild(ee), Array.from = (null === (JM = ee.contentWindow) || void 0 === JM ? void 0 : JM.Array.from) || Array.from, document.body.removeChild(ee)
        }
      } catch (ee) {
        console.debug("Unable to override Array.from", ee)
      }
      var vM = new XP,
        pM = new Set([le.Mutation, le.MediaInteraction, le.StyleSheetRule, le.CanvasMutation, le.Font, le.Log, le.StyleDeclaration, le.AdoptedStyleSheet]);

      function AM(ee) {
        const Pe = window;
        if ("function" == typeof Pe.requestIdleCallback) {
          const Ne = Pe.requestIdleCallback(ee, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ee;
              return null === (ee = Pe.cancelIdleCallback) || void 0 === ee ? void 0 : ee.call(Pe, Ne)
            }
          }
        }
        const Ne = setTimeout(ee, 250);
        return {
          cancel: () => clearTimeout(Ne)
        }
      }

      function nM() {
        let ee, Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Ne = !1,
          qe = !1;
        const {
          emit: ye,
          checkoutEveryNms: Ye,
          checkoutEveryNth: se,
          blockClass: Qe = "rr-block",
          blockSelector: xe = null,
          ignoreClass: Re = "rr-ignore",
          ignoreSelector: Le = null,
          maskTextClass: me = "rr-mask",
          maskTextSelector: he = null,
          inlineStylesheet: ue = !0,
          inlineStylesheetBudgetRules: He,
          maskAllInputs: Xe,
          maskInputOptions: de,
          slimDOMOptions: Ve,
          maskInputFn: Fe,
          maskTextFn: Se,
          maskAllElementAttributes: Ze = !1,
          maskAttributeFn: je,
          hooks: Ke,
          packFn: ze,
          sampling: ke = {},
          dataURLOptions: De = {},
          canvasResolutionScale: Je,
          canvasMasking: pe,
          mousemoveWait: Ae,
          recordDOM: ne = !0,
          recordCanvas: Ue = !1,
          recordCrossOriginIframes: we = !1,
          recordAfter: Ee = ("DOMContentLoaded" === Pe.recordAfter ? Pe.recordAfter : "load"),
          userTriggeredOnInput: Te = !1,
          collectFonts: oe = !1,
          inlineImages: ge = !1,
          plugins: Ge,
          keepIframeSrcFn: re = () => !1,
          ignoreCSSAttributes: Be = new Set([]),
          attributeFilter: Ce,
          errorHandler: ie
        } = Pe;
        ! function(ee) {
          DN = ee
        }(ie);
        const Oe = Me({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, De),
          ce = !we || window.parent === window;
        let ae = !1;
        if (!ce) try {
          window.parent.document && (ae = !1)
        } catch (Pe) {
          ae = !0
        }
        if (ce && !ye) throw new Error("emit function is required");
        if (!ce && !ae) return () => {};
        void 0 !== Ae && void 0 === ke.mousemove && (ke.mousemove = Ae), vM.reset();
        const be = !0 === Xe ? {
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
          } : void 0 !== de ? de : {
            password: !0
          },
          PP = MN(void 0 !== Ve && Ve);
        let MP;
        ! function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ee && !ee.NodeList.prototype.forEach && (ee.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ee && !ee.DOMTokenList.prototype.forEach && (ee.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let qP = 0;
        const yP = new Map;
        let YP, tP;
        const lP = ee => {
          for (const Pe of Ge || []) Pe.eventProcessor && (ee = Pe.eventProcessor(ee));
          return ze && !ae && (ee = ze(ee)), ee
        };
        ZM = (ee, Pe) => {
          var Ne;
          const Me = ee;
          if (Me.timestamp = LN(), !(null === (Ne = EN[0]) || void 0 === Ne ? void 0 : Ne.isFrozen()) || Me.type === te.FullSnapshot || Me.type === te.IncrementalSnapshot && pM.has(Me.data.source) || EN.forEach((ee => ee.unfreeze())), ce) null == ye || ye(lP(Me), Pe);
          else if (ae) {
            const ee = {
              type: "rrweb",
              event: lP(Me),
              origin: window.location.origin,
              isCheckout: Pe
            };
            window.parent.postMessage(ee, "*")
          }
          if (Me.type === te.FullSnapshot) MP = Me, qP = 0;
          else if (Me.type === te.IncrementalSnapshot) {
            if (Me.data.source === le.Mutation && Me.data.isAttachIframe) return;
            qP++, (se && qP >= se || Ye && Me.timestamp - MP.timestamp > Ye) && jM(!0)
          }
        };
        const sP = ee => {
            if (ee.removes && ee.removes.length > 0) {
              const Pe = ee.adds.length > 0 ? new Set(ee.adds.map((ee => ee.node.id))) : null,
                Ne = new Set;
              if (ee.adds.length > 0)
                for (const Me of ee.adds) {
                  const ee = vM.WU(Me.node.id);
                  ee && "IFRAME" === ee.nodeName && Ne.add(ee)
                }
              ee.removes.forEach((ee => {
                let {
                  id: Me
                } = ee;
                if (Pe && Pe.has(Me)) return;
                const qe = LP.getIframeElementById(Me);
                qe && Ne.has(qe) ? LP.forgetIframeId(Me) : (null == YP || YP(Me), LP.removeIframeById(Me))
              })), null == tP || tP(), LP.cleanupDetachedIframes()
            }
            ZM({
              type: te.IncrementalSnapshot,
              data: Me({
                source: le.Mutation
              }, ee)
            })
          },
          QP = ee => ZM({
            type: te.IncrementalSnapshot,
            data: Me({
              source: le.Scroll
            }, ee)
          }),
          xP = ee => ZM({
            type: te.IncrementalSnapshot,
            data: Me({
              source: le.CanvasMutation
            }, ee)
          }),
          RP = new WM({
            mutationCb: sP,
            adoptedStyleSheetCb: ee => ZM({
              type: te.IncrementalSnapshot,
              data: Me({
                source: le.AdoptedStyleSheet
              }, ee)
            }),
            maskAllElementAttributes: Ze,
            maskAttributeFn: je
          }),
          LP = new eM({
            mirror: vM,
            mutationCb: sP,
            stylesheetManager: RP,
            recordCrossOriginIframes: we,
            wrappedEmit: ZM
          });
        for (const Me of Ge || []) Me.getMirror && Me.getMirror({
          nodeMirror: vM,
          crossOriginIframeMirror: LP.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: LP.crossOriginIframeStyleMirror
        });
        const mP = new kM,
          hP = null == pe ? void 0 : pe.configured;
        KM = new zM({
          recordCanvas: Ue,
          mutationCb: xP,
          win: window,
          blockClass: Qe,
          blockSelector: xe,
          mirror: vM,
          sampling: ke.canvas,
          dataURLOptions: Oe,
          resolutionScale: Je,
          canvasMasking: pe
        });
        const uP = new PM({
          mutationCb: sP,
          scrollCb: QP,
          bypassOptions: {
            blockClass: Qe,
            blockSelector: xe,
            maskTextClass: me,
            maskTextSelector: he,
            inlineStylesheet: ue,
            maskInputOptions: be,
            dataURLOptions: Oe,
            maskTextFn: Se,
            maskInputFn: Fe,
            maskAllElementAttributes: Ze,
            maskAttributeFn: je,
            recordCanvas: Ue,
            canvasMaskingConfigured: hP,
            inlineImages: ge,
            sampling: ke,
            slimDOMOptions: PP,
            iframeManager: LP,
            stylesheetManager: RP,
            canvasManager: KM,
            keepIframeSrcFn: re,
            processedNodeManager: mP,
            attributeFilter: Ce
          },
          mirror: vM
        });
        jM = function() {
          let Pe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (ne) {
            fe(He);
            try {
              if (ZM({
                  type: te.Meta,
                  data: {
                    href: window.location.href,
                    width: uN(),
                    height: hN()
                  }
                }, Pe), Ne) return;
              null == ee || ee.cancel(), ee = void 0, RP.reset(), uP.init(), EN.forEach((ee => ee.lock()));
              let Me = null,
                qe = [];
              try {
                Me = function(ee, Pe) {
                  const {
                    mirror: Ne = new XP,
                    blockClass: Me = "rr-block",
                    blockSelector: qe = null,
                    maskTextClass: ye = "rr-mask",
                    maskTextSelector: Ye = null,
                    inlineStylesheet: te = !0,
                    inlineImages: le = !1,
                    recordCanvas: se = !1,
                    canvasMaskingConfigured: Qe,
                    maskAllInputs: xe = !1,
                    maskTextFn: Re,
                    maskInputFn: Le,
                    maskAllElementAttributes: me = !1,
                    maskAttributeFn: he,
                    slimDOM: ue = !1,
                    dataURLOptions: He,
                    preserveWhiteSpace: Xe,
                    onSerialize: de,
                    onIframeLoad: Ve,
                    iframeLoadTimeout: Fe,
                    onIframeListenerRegistered: Se,
                    onStylesheetLoad: Ze,
                    stylesheetLoadTimeout: je,
                    keepIframeSrcFn: Ke = () => !1,
                    maxDepth: ze,
                    inlineStylesheetBudgetRules: We
                  } = Pe || {}, ke = !0 === xe ? {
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
                  } : !1 === xe ? {
                    password: !0
                  } : xe, De = MN(ue);
                  fe(We);
                  try {
                    return NN(ee, {
                      doc: ee,
                      mirror: Ne,
                      blockClass: Me,
                      blockSelector: qe,
                      maskTextClass: ye,
                      maskTextSelector: Ye,
                      skipChild: !1,
                      inlineStylesheet: te,
                      maskInputOptions: ke,
                      maskTextFn: Re,
                      maskInputFn: Le,
                      maskAllElementAttributes: me,
                      maskAttributeFn: he,
                      slimDOMOptions: De,
                      dataURLOptions: He,
                      inlineImages: le,
                      recordCanvas: se,
                      canvasMaskingConfigured: Qe,
                      preserveWhiteSpace: Xe,
                      onSerialize: de,
                      onIframeLoad: Ve,
                      iframeLoadTimeout: Fe,
                      onIframeListenerRegistered: Se,
                      onStylesheetLoad: Ze,
                      stylesheetLoadTimeout: je,
                      keepIframeSrcFn: Ke,
                      newlyAddedElement: !1,
                      maxDepth: ze
                    })
                  } finally {
                    Ie()
                  }
                }(document, {
                  mirror: vM,
                  blockClass: Qe,
                  blockSelector: xe,
                  maskTextClass: me,
                  maskTextSelector: he,
                  inlineStylesheet: ue,
                  maskAllInputs: be,
                  inlineStylesheetBudgetRules: He,
                  maskTextFn: Se,
                  maskInputFn: Fe,
                  maskAllElementAttributes: Ze,
                  maskAttributeFn: je,
                  slimDOM: PP,
                  dataURLOptions: Oe,
                  recordCanvas: Ue,
                  canvasMaskingConfigured: hP,
                  inlineImages: ge,
                  onSerialize(ee) {
                    SN(ee, vM) && LP.addIframe(ee), ZN(ee, vM) && RP.trackLinkElement(ee), jN(ee) && uP.addShadowRoot(We.shadowRoot(ee), document)
                  },
                  onIframeLoad(ee, Pe) {
                    LP.attachIframe(ee, Pe), uP.observeAttachShadow(ee)
                  },
                  onIframeListenerRegistered(ee, Pe) {
                    LP.registerLoadListenerDisposer(ee, Pe)
                  },
                  onStylesheetLoad(ee, Pe) {
                    RP.attachLinkElement(ee, Pe)
                  },
                  keepIframeSrcFn: re
                })
              } finally {
                qe = eP()
              }
              if (Ne) return;
              if (!Me) return console.warn("Failed to snapshot the document");
              if (ZM({
                  type: te.FullSnapshot,
                  data: {
                    node: Me,
                    initialOffset: mN(window)
                  }
                }, Pe), Ne) return;
              if (EN.forEach((ee => ee.unlock())), KM.onFullSnapshot(), qe.length) {
                const Pe = function(ee, Pe, Ne) {
                  let Me = !1,
                    qe = null,
                    ye = 0,
                    Ye = null;
                  const te = () => null !== Ye || ee.length > ye,
                    le = () => {
                      const Ne = ee[ye];
                      ee[ye] = null, ye += 1, Ne && tN((() => {
                        Ye = Pe.beginDeferredLinkInlining(Ne, vM.getId(Ne))
                      }))
                    },
                    se = () => {
                      if (!Ye) return;
                      const ee = Ye;
                      let Pe = !0;
                      tN((() => {
                        Pe = ee.advance(200)
                      })), Pe && (Ye = null)
                    },
                    Qe = ee => {
                      if (qe = null, Me) return;
                      let Pe = 0;
                      do {
                        try {
                          Ye || le(), se()
                        } catch (ee) {
                          null == Ye || Ye.discard(), Ye = null, NP(1)
                        }
                        Pe += 1
                      } while (!Me && te() && (ee ? !ee.didTimeout && ee.timeRemaining() > 5 : 10 > Pe));
                      Me || (te() ? qe = AM(Qe) : Ne())
                    };
                  return qe = AM(Qe), {
                    cancel() {
                      Me = !0, null == Ye || Ye.discard(), Ye = null, null == qe || qe.cancel(), qe = null
                    },
                    flush() {
                      if (Me) return;
                      Me = !0, null == qe || qe.cancel(), qe = null;
                      let Pe = 0,
                        Qe = 0;
                      for (; te() && 50 > Pe;) {
                        Ye || le();
                        const Ne = Ye;
                        if (Ne)
                          if (Math.floor(Ne.remainingRules() / 200) + 1 > 50 - Pe) Ne.discard(), Ye = null, Qe += 1;
                          else {
                            try {
                              se()
                            } catch (ee) {
                              null == Ye || Ye.discard(), Ye = null, Qe += 1
                            }
                            Pe += 1
                          }
                      }
                      if (te() || Qe > 0) {
                        let Pe = Qe + (null !== Ye ? 1 : 0);
                        for (let Ne = ye; ee.length > Ne; Ne++) null !== ee[Ne] && (Pe += 1);
                        NP(Pe), null == Ye || Ye.discard(), Ye = null
                      }
                      Ne()
                    }
                  }
                }(qe, RP, (() => {
                  ee === Pe && (ee = void 0)
                }));
                ee = Pe
              }
              we && LP.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && RP.adoptStyleSheets(document.adoptedStyleSheets, vM.getId(document))
            } finally {
              Ie()
            }
          }
        };
        try {
          const Pe = [];
          Pe.push(yN("pagehide", (() => {
            try {
              null == ee || ee.flush()
            } catch (Pe) {}
            ee = void 0
          }), window));
          for (const ee of ["visibilitychange", "freeze", "resume"]) Pe.push(yN(ee, ve, document));
          YP = ee => {
            const Ne = yP.get(ee);
            Ne && (Ne.forEach((ee => {
              tN(ee);
              const Ne = Pe.indexOf(ee); - 1 !== Ne && Pe.splice(Ne, 1)
            })), yP.delete(ee))
          }, tP = () => {
            for (const [Pe] of yP) {
              const Ne = vM.WU(Pe);
              if (Ne) try {
                Ne.contentDocument && Ne.contentDocument.defaultView || null == YP || YP(Pe)
              } catch (ee) {
                null == YP || YP(Pe)
              } else null == YP || YP(Pe)
            }
          };
          const ye = ee => {
            var Pe;
            return wN(ON)({
              mutationCb: sP,
              mousemoveCb: (ee, Pe) => ZM({
                type: te.IncrementalSnapshot,
                data: {
                  source: Pe,
                  positions: ee
                }
              }),
              mouseInteractionCb: ee => ZM({
                type: te.IncrementalSnapshot,
                data: Me({
                  source: le.MouseInteraction
                }, ee)
              }),
              scrollCb: QP,
              viewportResizeCb: ee => ZM({
                type: te.IncrementalSnapshot,
                data: Me({
                  source: le.ViewportResize
                }, ee)
              }),
              inputCb: ee => ZM({
                type: te.IncrementalSnapshot,
                data: Me({
                  source: le.Input
                }, ee)
              }),
              mediaInteractionCb: ee => ZM({
                type: te.IncrementalSnapshot,
                data: Me({
                  source: le.MediaInteraction
                }, ee)
              }),
              styleSheetRuleCb: ee => ZM({
                type: te.IncrementalSnapshot,
                data: Me({
                  source: le.StyleSheetRule
                }, ee)
              }),
              styleDeclarationCb: ee => ZM({
                type: te.IncrementalSnapshot,
                data: Me({
                  source: le.StyleDeclaration
                }, ee)
              }),
              canvasMutationCb: xP,
              fontCb: ee => ZM({
                type: te.IncrementalSnapshot,
                data: Me({
                  source: le.Font
                }, ee)
              }),
              selectionCb(ee) {
                ZM({
                  type: te.IncrementalSnapshot,
                  data: Me({
                    source: le.Selection
                  }, ee)
                })
              },
              customElementCb(ee) {
                ZM({
                  type: te.IncrementalSnapshot,
                  data: Me({
                    source: le.CustomElement
                  }, ee)
                })
              },
              blockClass: Qe,
              ignoreClass: Re,
              ignoreSelector: Le,
              maskTextClass: me,
              maskTextSelector: he,
              maskInputOptions: be,
              inlineStylesheet: ue,
              sampling: ke,
              recordDOM: ne,
              recordCanvas: Ue,
              canvasMaskingConfigured: hP,
              inlineImages: ge,
              userTriggeredOnInput: Te,
              collectFonts: oe,
              doc: ee,
              maskInputFn: Fe,
              maskTextFn: Se,
              maskAllElementAttributes: Ze,
              maskAttributeFn: je,
              keepIframeSrcFn: re,
              blockSelector: xe,
              slimDOMOptions: PP,
              dataURLOptions: Oe,
              mirror: vM,
              iframeManager: LP,
              stylesheetManager: RP,
              shadowDomManager: uP,
              processedNodeManager: mP,
              canvasManager: KM,
              ignoreCSSAttributes: Be,
              attributeFilter: Ce,
              plugins: (null == Ge || null === (Pe = Ge.filter((ee => ee.observer))) || void 0 === Pe ? void 0 : Pe.map((ee => ({
                name: ee.name,
                observer: ee.observer,
                options: ee.options,
                callback: Pe => ZM({
                  type: te.Plugin,
                  data: {
                    plugin: ee.name,
                    payload: Pe
                  }
                })
              })))) || []
            }, Ke)
          };
          LP.addLoadListener((ee => {
            try {
              const Ne = vM.getId(ee),
                Me = ye(ee.contentDocument);
              if ("function" == typeof Me && (Pe.push(Me), -1 !== Ne)) {
                let ee = yP.get(Ne);
                ee || (ee = new Set, yP.set(Ne, ee)), ee.add(Me)
              }
            } catch (Pe) {
              console.warn(Pe)
            }
          })), LP.addPageHideListener((ee => {
            const Pe = vM.getId(ee);
            null == YP || YP(Pe), GN(ee)
          }));
          let Ye = -1;
          const se = ee => ZM({
              type: te.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ee
              }
            }),
            He = () => {
              var ee, Pe, Ne, Me;
              const qe = document,
                ye = null !== (ee = null !== (Pe = null !== (Ne = null !== (Me = qe.fullscreenElement) && void 0 !== Me ? Me : qe.webkitFullscreenElement) && void 0 !== Ne ? Ne : qe.mozFullScreenElement) && void 0 !== Pe ? Pe : qe.msFullscreenElement) && void 0 !== ee ? ee : null,
                te = ye ? vM.getId(ye) : -1;
              te !== Ye && (-1 !== Ye && se({
                id: Ye,
                enter: !1
              }), Ye = te, -1 !== te && se({
                id: te,
                enter: !0
              }))
            },
            Xe = () => {
              if (Ne || qe) return;
              if (qe = !0, jM(), Ne) return;
              const ee = ye(document);
              Ne ? "function" == typeof ee && lN([ee]) : ("function" == typeof ee && Pe.push(ee), Pe.push(yN("fullscreenchange", He)), Pe.push(yN("webkitfullscreenchange", He)), Pe.push(yN("mozfullscreenchange", He)), Pe.push(yN("MSFullscreenChange", He)), DM = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Xe() : (Pe.push(yN("DOMContentLoaded", (() => {
            ZM({
              type: te.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Ee && setTimeout(Xe, 0)
          }))), Pe.push(yN("load", (() => {
            ZM({
              type: te.Load,
              data: {}
            }), "load" === Ee && Xe()
          }), window))), () => {
            Ne = !0;
            try {
              null == ee || ee.flush()
            } catch (Pe) {}
            ee = void 0, lN(Pe), mP.destroy(), LP.removeLoadListener(), LP.destroy(), yP.clear(), uP.reset(), vM.reset(), DM = !1, DN = void 0
          }
        } catch (Pe) {
          console.warn(Pe)
        }
      }
      nM.addCustomEvent = (ee, Pe) => {
        if (!DM) throw new Error("please add custom event after start recording");
        ZM({
          type: te.Custom,
          data: {
            tag: ee,
            payload: Pe
          }
        })
      }, nM.freezePage = () => {
        EN.forEach((ee => ee.freeze()))
      }, nM.takeFullSnapshot = ee => {
        if (!DM) throw new Error("please take full snapshot after start recording");
        jM(ee)
      }, nM.isRecording = () => DM, nM.mirror = vM, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var UM = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${UM.source}`, "i"), new RegExp(UM.source, "gi"), "0".repeat(32), "0".repeat(16);
      var wM = Object.create(null);

      function EM(ee) {
        return EM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        }, EM(ee)
      }

      function TM(ee, Pe, Ne) {
        return (Pe = function(ee) {
          var Pe = function(ee) {
            if ("object" != EM(ee) || !ee) return ee;
            var Pe = ee[Symbol.toPrimitive];
            if (void 0 !== Pe) {
              var Ne = Pe.call(ee, "string");
              if ("object" != EM(Ne)) return Ne;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ee)
          }(ee);
          return "symbol" == EM(Pe) ? Pe : Pe + ""
        }(Pe)) in ee ? Object.defineProperty(ee, Pe, {
          value: Ne,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ee[Pe] = Ne, ee
      }
      wM.Node = Object.create(null), wM.ShadowRoot = Object.create(null), wM.MutationObserver = Object.create(null), wM.Element = Object.create(null);
      var oM = class {
          constructor(ee) {
            TM(this, "fileName", void 0), TM(this, "functionName", void 0), TM(this, "lineNumber", void 0), TM(this, "columnNumber", void 0), this.fileName = ee.fileName || "", this.functionName = ee.functionName || "", this.lineNumber = ee.lineNumber, this.columnNumber = ee.columnNumber
          }
          toString() {
            const ee = this.lineNumber || "",
              Pe = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ee}:${Pe})` : `${this.fileName}:${ee}:${Pe}`
          }
        },
        gM = /(^|@)\S+:\d+/,
        GM = /^\s*at .*(\S+:\d+|\(native\))/m,
        rM = /^(eval@)?(\[native code])?$/,
        BM = {
          parse(ee) {
            return ee ? void 0 !== ee.stacktrace || void 0 !== ee["opera#sourceloc"] ? this.parseOpera(ee) : ee.stack && ee.stack.match(GM) ? this.parseV8OrIE(ee) : ee.stack ? this.parseFFOrSafari(ee) : [] : []
          },
          extractLocation(ee) {
            if (-1 === ee.indexOf(":")) return [ee];
            const Pe = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ee.replace(/[()]/g, ""));
            if (!Pe) throw new Error(`Cannot parse given url: ${ee}`);
            return [Pe[1], Pe[2] || void 0, Pe[3] || void 0]
          },
          parseV8OrIE(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !!ee.match(GM)
            }), this).map((function(ee) {
              ee.indexOf("(eval ") > -1 && (ee = ee.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Pe = ee.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Ne = Pe.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Pe = Ne ? Pe.replace(Ne[0], "") : Pe;
              const Me = Pe.split(/\s+/).slice(1),
                qe = this.extractLocation(Ne ? Ne[1] : Me.pop());
              return new oM({
                functionName: Me.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(qe[0]) > -1 ? void 0 : qe[0],
                lineNumber: qe[1],
                columnNumber: qe[2]
              })
            }), this)
          },
          parseFFOrSafari(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !ee.match(rM)
            }), this).map((function(ee) {
              if (ee.indexOf(" > eval") > -1 && (ee = ee.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ee.indexOf("@") && -1 === ee.indexOf(":")) return new oM({
                functionName: ee
              });
              {
                const Pe = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Ne = ee.match(Pe),
                  Me = Ne && Ne[1] ? Ne[1] : void 0,
                  qe = this.extractLocation(ee.replace(Pe, ""));
                return new oM({
                  functionName: Me,
                  fileName: qe[0],
                  lineNumber: qe[1],
                  columnNumber: qe[2]
                })
              }
            }), this)
          },
          parseOpera(ee) {
            return !ee.stacktrace || ee.message.indexOf("\n") > -1 && ee.message.split("\n").length > ee.stacktrace.split("\n").length ? this.parseOpera9(ee) : ee.stack ? this.parseOpera11(ee) : this.parseOpera10(ee)
          },
          parseOpera9(ee) {
            const Pe = /Line (\d+).*script (?:in )?(\S+)/i,
              Ne = ee.message.split("\n"),
              Me = [];
            for (let qe = 2, ye = Ne.length; ye > qe; qe += 2) {
              const ee = Pe.exec(Ne[qe]);
              ee && Me.push(new oM({
                fileName: ee[2],
                lineNumber: parseFloat(ee[1])
              }))
            }
            return Me
          },
          parseOpera10(ee) {
            const Pe = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Ne = ee.stacktrace.split("\n"),
              Me = [];
            for (let qe = 0, ye = Ne.length; ye > qe; qe += 2) {
              const ee = Pe.exec(Ne[qe]);
              ee && Me.push(new oM({
                functionName: ee[3] || void 0,
                fileName: ee[2],
                lineNumber: parseFloat(ee[1])
              }))
            }
            return Me
          },
          parseOpera11(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !!ee.match(gM) && !ee.match(/^Error created at/)
            }), this).map((function(ee) {
              const Pe = ee.split("@"),
                Ne = this.extractLocation(Pe.pop());
              return new oM({
                functionName: (Pe.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Ne[0],
                lineNumber: Ne[1],
                columnNumber: Ne[2]
              })
            }), this)
          }
        };

      function CM(ee) {
        if (!ee || !ee.outerHTML) return "";
        let Pe = "";
        for (; ee.parentElement;) {
          let Ne = ee.localName;
          if (!Ne) break;
          Ne = Ne.toLowerCase();
          const Me = ee.parentElement,
            qe = [];
          if (Me.children && Me.children.length > 0)
            for (let ee = 0; Me.children.length > ee; ee++) {
              const Pe = Me.children[ee];
              Pe.localName && Pe.localName.toLowerCase && Pe.localName.toLowerCase() === Ne && qe.push(Pe)
            }
          qe.length > 1 && (Ne += `:eq(${qe.indexOf(ee)})`), Pe = Ne + (Pe ? ">" + Pe : ""), ee = Me
        }
        return Pe
      }

      function fM(ee) {
        return Array.isArray(ee)
      }

      function IM(ee) {
        return "object" == typeof ee && null !== ee && !fM(ee)
      }

      function iM(ee, Pe) {
        if (0 === Pe) return !0;
        const Ne = Object.keys(ee);
        for (const Me of Ne)
          if (IM(ee[Me]) && iM(ee[Me], Pe - 1)) return !0;
        return !1
      }

      function OM(ee, Pe) {
        const Ne = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Ne, Pe);
        const Me = [],
          qe = [];
        return JSON.stringify(ee, (function(ee, Pe) {
          if (Me.length > 0) {
            const Ne = Me.indexOf(this);
            ~Ne ? Me.splice(Ne + 1) : Me.push(this), ~Ne ? qe.splice(Ne, 1 / 0, ee) : qe.push(ee), ~Me.indexOf(Pe) && (Pe = Me[0] === Pe ? "[Circular ~]" : "[Circular ~." + qe.slice(0, Me.indexOf(Pe)).join(".") + "]")
          } else Me.push(Pe);
          if (null === Pe) return Pe;
          if (void 0 === Pe) return "undefined";
          if (IM(ye = Pe) && Object.keys(ye).length > Ne.numOfKeysLimit || "function" == typeof ye || IM(ye) && iM(ye, Ne.depthOfLimit)) return function(ee) {
            let Pe = ee.toString();
            return Ne.stringLengthLimit && Pe.length > Ne.stringLengthLimit && (Pe = `${Pe.slice(0,Ne.stringLengthLimit)}...`), Pe
          }(Pe);
          var ye;
          if ("bigint" == typeof Pe) return Pe.toString() + "n";
          if (Pe instanceof Event) {
            const ee = {};
            for (const Ne in Pe) {
              const Me = Pe[Ne];
              ee[Ne] = fM(Me) ? CM(Me.length ? Me[0] : null) : Me
            }
            return ee
          }
          return Pe instanceof Node ? Pe instanceof HTMLElement ? Pe ? Pe.outerHTML : "" : Pe.nodeName : Pe instanceof Error ? Pe.stack ? Pe.stack + "\nEnd of stack for Error object" : Pe.name + ": " + Pe.message : Pe
        }))
      }
      var cM = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function aM(ee, Pe, Ne) {
        const Me = Ne ? Object.assign({}, cM, Ne) : cM,
          qe = Me.logger;
        if (!qe) return () => {};
        let ye;
        ye = "string" == typeof qe ? Pe[qe] : qe;
        let Ye = 0,
          te = !1,
          le = !0;
        const se = [];
        if (Me.level.includes("error")) {
          const Ne = Pe => {
            const Ne = Pe.message;
            ee({
              level: "error",
              trace: BM.parse(Pe.error).map((ee => ee.toString())),
              payload: [OM(Ne, Me.stringifyOptions)]
            })
          };
          Pe.addEventListener("error", Ne), se.push((() => {
            Pe.removeEventListener("error", Ne)
          }));
          const qe = Pe => {
            let Ne, qe;
            Pe.reason instanceof Error ? (Ne = Pe.reason, qe = [OM(`Uncaught (in promise) ${Ne.name}: ${Ne.message}`, Me.stringifyOptions)]) : (Ne = new Error, qe = [OM("Uncaught (in promise)", Me.stringifyOptions), OM(Pe.reason, Me.stringifyOptions)]), ee({
              level: "error",
              trace: BM.parse(Ne).map((ee => ee.toString())),
              payload: qe
            })
          };
          Pe.addEventListener("unhandledrejection", qe), se.push((() => {
            Pe.removeEventListener("unhandledrejection", qe)
          }))
        }
        for (const xe of Me.level) se.push(Qe(ye, xe));
        return () => {
          le = !1, se.forEach((ee => ee()))
        };

        function Qe(Pe, Ne) {
          return Pe[Ne] ? function(qe, ye) {
            try {
              if (!(ye in qe)) return () => {};
              const se = qe[ye],
                Qe = {
                  next: se
                },
                xe = (qe => function() {
                  for (var ye = arguments.length, se = new Array(ye), Qe = 0; Qe < ye; Qe++) se[Qe] = arguments[Qe];
                  if (qe.apply(Pe, se), le && !("assert" === Ne && se[0] || te)) {
                    te = !0;
                    try {
                      const Pe = BM.parse(new Error).map((ee => ee.toString())).splice(1),
                        qe = ("assert" === Ne ? se.slice(1) : se).map((ee => OM(ee, Me.stringifyOptions)));
                      Ye++, Me.lengthThreshold > Ye ? ee({
                        level: Ne,
                        trace: Pe,
                        payload: qe
                      }) : Ye === Me.lengthThreshold && ee({
                        level: "warn",
                        trace: [],
                        payload: [OM("The number of log records reached the threshold.")]
                      })
                    } catch (ee) {
                      qe.apply(Pe, ["rrweb logger error:", ee, ...se])
                    } finally {
                      te = !1
                    }
                  }
                })((function() {
                  for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
                  return Qe.next.apply(this, Pe)
                }));
              return "function" == typeof xe && (xe.prototype = xe.prototype || {}, Object.defineProperties(xe, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: se
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Qe
                }
              })), qe[ye] = xe, () => {
                if (qe[ye] === xe) return void(qe[ye] = Qe.next);
                const ee = ee => {
                  var Pe;
                  return "function" == typeof ee ? null !== (Pe = ee.__rrweb_layer__) && void 0 !== Pe ? Pe : ee.__posthog_layer__ : void 0
                };
                let Pe = qe[ye],
                  Ne = ee(Pe);
                for (; Ne;) {
                  if (Ne.next === xe) return void(Ne.next = Qe.next);
                  Pe = Ne.next, Ne = ee(Pe)
                }
              }
            } catch (ee) {
              return () => {}
            }
          }(Pe, Ne) : () => {}
        }
      }
      const bM = "u" > typeof window ? window : void 0,
        eq = "u" > typeof globalThis ? globalThis : bM,
        Pq = null == eq ? void 0 : eq.document,
        Nq = null == eq ? void 0 : eq.location;
      null != eq && eq.XMLHttpRequest && new eq.XMLHttpRequest;
      const Mq = "undefined" != typeof globalThis ? globalThis : bM;
      Mq && "undefined" == typeof self && (Mq.self = Mq), Mq && "undefined" == typeof File && (Mq.File = function() {});
      const qq = null != bM ? bM : {},
        yq = Object.prototype,
        Yq = yq.hasOwnProperty,
        tq = yq.toString,
        lq = Array.isArray || function(ee) {
          return "[object Array]" === tq.call(ee)
        },
        sq = ee => "function" == typeof ee,
        Qq = ee => ee === Object(ee) && !lq(ee),
        xq = ee => void 0 === ee,
        Rq = ee => "[object String]" == tq.call(ee),
        Lq = ee => null === ee,
        mq = ee => xq(ee) || Lq(ee),
        hq = ee => "[object Number]" == tq.call(ee) && ee == ee,
        uq = ee => "[object Boolean]" === tq.call(ee),
        Hq = ee => ee instanceof FormData;

      function Xq(ee, Pe, Ne, Me, qe) {
        return Pe > Ne && (Me.warn("min cannot be greater than max."), Pe = Ne), hq(ee) ? ee > Ne ? (Me.warn(" cannot be  greater than max: " + Ne + ". Using max value instead."), Ne) : Pe > ee ? (Me.warn(" cannot be less than min: " + Pe + ". Using min value instead."), Pe) : ee : (Me.warn(" must be a number. using max or fallback. max: " + Ne + ", fallback: " + qe), Xq(null != qe ? qe : Ne, Pe, Ne, Me))
      }
      var dq = class {
        constructor(ee) {
          this.C = {}, this.I = ee.I, this.R = Xq(ee.bucketSize, 0, 100, ee.A), this.$ = Xq(ee.refillRate, 0, this.R, ee.A), this.O = Xq(ee.refillInterval, 0, 864e5, ee.A)
        }
        F(ee, Pe) {
          const Ne = Math.floor((Pe - ee.lastAccess) / this.O);
          Ne > 0 && (ee.tokens = Math.min(ee.tokens + Ne * this.$, this.R), ee.lastAccess = ee.lastAccess + Ne * this.O)
        }
        consumeRateLimit(ee) {
          var Pe;
          const Ne = Date.now(),
            Me = String(ee);
          let qe = this.C[Me];
          return qe ? this.F(qe, Ne) : (qe = {
            tokens: this.R,
            lastAccess: Ne
          }, this.C[Me] = qe), 0 === qe.tokens || (qe.tokens--, 0 === qe.tokens && (null === (Pe = this.I) || void 0 === Pe || Pe.call(this, ee)), 0 === qe.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Vq(ee) {
        return ee ? ee.split("#")[0] : ee
      }
      const Fq = "NativeGzipValidationError";
      let Sq;
      const Zq = ee => {
          throw function(ee, Pe) {
            const Ne = new Error(Pe);
            try {
              Object.defineProperty(Ne, "name", {
                value: ee,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ee) {}
            return Ne
          }(Fq, `Native gzip produced invalid output: ${ee}`)
        },
        jq = (Kq = ye((function*(ee, Pe) {
          18 > ee.size && Zq("too-short");
          const Ne = new Uint8Array(yield ee.slice(0, 10).arrayBuffer());
          var Me;
          (2 > (Me = Ne).length || 31 !== Me[0] || 139 !== Me[1] || 8 !== Ne[2]) && Zq("invalid-header");
          const qe = new DataView(yield ee.slice(ee.size - 8).arrayBuffer());
          qe.getUint32(0, !0) !== (ee => {
            const Pe = (() => {
              if (Sq) return Sq;
              Sq = [];
              for (let ee = 0; 256 > ee; ee++) {
                let Pe = ee;
                for (let ee = 0; 8 > ee; ee++) Pe = 1 & Pe ? 3988292384 ^ Pe >>> 1 : Pe >>> 1;
                Sq[ee] = Pe >>> 0
              }
              return Sq
            })();
            let Ne = 4294967295;
            for (let Me = 0; ee.length > Me; Me++) Ne = Pe[255 & (Ne ^ ee[Me])] ^ Ne >>> 8;
            return (4294967295 ^ Ne) >>> 0
          })(Pe) && Zq("invalid-crc");
          const ye = Pe.length >>> 0;
          qe.getUint32(4, !0) !== ye && Zq("invalid-size")
        })), function(ee, Pe) {
          return Kq.apply(this, arguments)
        });
      var Kq;

      function zq() {
        return zq = ye((function*(ee) {
          let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Pe = (new TextEncoder).encode(ee),
              Ne = new globalThis.CompressionStream("gzip"),
              qe = Ne.writable.getWriter(),
              Ye = qe.write(Pe).then((() => qe.close())).catch((Me = ye((function*(ee) {
                try {
                  yield qe.abort(ee)
                } catch (ee) {}
                throw ee
              })), function(ee) {
                return Me.apply(this, arguments)
              })),
              te = new Response(Ne.readable).blob(),
              [le] = yield Promise.all([te, Ye]);
            return yield jq(le, Pe), le
          } catch (ee) {
            if (null == Ne ? void 0 : Ne.rethrow) throw ee;
            return Pe && console.error("Failed to gzip compress data", ee), null
          }
          var Me
        })), zq.apply(this, arguments)
      }
      const Wq = "0.9.4",
        kq = {
          DEBUG: !1,
          LIB_VERSION: Wq,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Wq
        },
        Dq = function(ee) {
          let {
            debugEnabled: Pe
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Ne = {
            N(Ne) {
              let Me;
              try {
                Me = typeof window > "u" ? void 0 : window
              } catch (ee) {
                return
              }
              for (var qe = arguments.length, ye = new Array(qe > 1 ? qe - 1 : 0), Ye = 1; Ye < qe; Ye++) ye[Ye - 1] = arguments[Ye];
              Me && (kq.DEBUG || Me.POSTHOG_DEBUG || Pe) && !xq(Me.console) && Me.console && ("__rrweb_original__" in Me.console[Ne] ? Me.console[Ne].__rrweb_original__ : Me.console[Ne])(ee, ...ye)
            },
            debug() {
              for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
              Ne.N("debug", ...Pe)
            },
            info() {
              for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
              Ne.N("log", ...Pe)
            },
            warn() {
              for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
              Ne.N("warn", ...Pe)
            },
            error() {
              for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
              Ne.N("error", ...Pe)
            },
            critical() {
              for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
              console.error(ee, ...Ne)
            },
            uninitializedWarning(ee) {
              Ne.error(`You must initialize PostHog before calling ${ee}`)
            },
            createLogger: (Pe, Ne) => Dq(`${ee} ${Pe}`, Ne)
          };
          return Ne
        },
        Jq = Dq("[PostHog.js]"),
        vq = Jq.createLogger;

      function pq(ee, Pe) {
        if (!mq(ee))
          if (lq(ee)) ee.forEach(Pe);
          else if (Hq(ee)) ee.forEach(((ee, Ne) => Pe(ee, Ne)));
        else
          for (const Ne in ee) Yq.call(ee, Ne) && Pe(ee[Ne], Ne)
      }

      function Aq(ee, Pe, Ne, Me) {
        const {
          capture: qe = !1,
          passive: ye = !0
        } = null != Me ? Me : {};
        null == ee || ee.addEventListener(Pe, Ne, {
          capture: qe,
          passive: ye
        })
      }
      const nq = ["localhost", "127.0.0.1"],
        Uq = ee => {
          const Pe = null == Pq ? void 0 : Pq.createElement("a");
          return xq(Pe) ? null : (Pe.href = ee, Pe)
        },
        wq = () => {},
        Eq = ee => {
          var Pe;
          if (sq(ee)) return null !== (Pe = ee.__posthog_layer__) && void 0 !== Pe ? Pe : ee.__rrweb_layer__
        };

      function Tq(ee, Pe, Ne) {
        try {
          if (!(Pe in ee)) return wq;
          const Me = {
              next: ee[Pe]
            },
            qe = Ne((function() {
              for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
              return Me.next.apply(this, Pe)
            }));
          return sq(qe) && (qe.prototype = qe.prototype || {}, Object.defineProperties(qe, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Me
            }
          })), ee[Pe] = qe, () => {
            if (ee[Pe] === qe) return void(ee[Pe] = Me.next);
            let Ne = ee[Pe],
              ye = Eq(Ne);
            for (; ye;) {
              if (ye.next === qe) return void(ye.next = Me.next);
              Ne = ye.next, ye = Eq(Ne)
            }
          }
        } catch (ee) {
          return wq
        }
      }

      function oq(ee, Pe) {
        var Ne;
        const Me = function(ee) {
            try {
              return "string" == typeof ee ? new URL(ee).hostname : "url" in ee ? new URL(ee.url).hostname : ee.hostname
            } catch (ee) {
              return null
            }
          }(ee),
          qe = {
            hostname: Me,
            isHostDenied: !1
          };
        if (!(null === (Ne = Pe.payloadHostDenyList) || void 0 === Ne ? void 0 : Ne.length) || !(null == Me ? void 0 : Me.trim().length)) return qe;
        for (const ye of Pe.payloadHostDenyList)
          if (Me.endsWith(ye)) return {
            hostname: Me,
            isHostDenied: !0
          };
        return qe
      }

      function gq(ee) {
        var Pe;
        const Ne = null == bM || null === (Pe = bM.location) || void 0 === Pe ? void 0 : Pe.href;
        return xq(Ne) ? void 0 : function(ee, Pe) {
          var Ne;
          const Me = null == ee || null === (Ne = ee.config) || void 0 === Ne ? void 0 : Ne.get_current_url;
          if (!sq(Me)) return Pe;
          try {
            const ee = Me(Pe);
            return Rq(ee) && ee ? ee : Pe
          } catch (ee) {
            return Jq.error("Error in get_current_url, falling back to window.location.href", ee), Pe
          }
        }(ee, Ne)
      }
      const Gq = "$stored_person_properties",
        rq = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Bq = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Cq = [16, 15, 14, 13],
        fq = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        Iq = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        iq = /[0-9A-Za-z_]/;

      function Oq(ee) {
        let Pe = 0,
          Ne = !1;
        for (let Me = ee.length - 1; Me >= 0; Me--) {
          let qe = ee.charCodeAt(Me) - 48;
          Ne && (qe *= 2, qe > 9 && (qe -= 9)), Pe += qe, Ne = !Ne
        }
        return Pe % 10 == 0
      }
      const cq = 1e6;

      function aq(ee) {
        var Pe;
        return Math.min(cq, null !== (Pe = ee.payloadSizeLimitBytes) && void 0 !== Pe ? Pe : cq)
      }
      const bq = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ee => ee,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: cq,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        ey = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Py = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Ny = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        My = ee => {
          mq(ee) || pq(Object.keys(ee), (Pe => {
            (ee => {
              const Pe = ee.toLowerCase();
              return ey.includes(Pe) || Ny.some((ee => Pe.includes(ee)))
            })(Pe) && (ee[Pe] = "redacted")
          }))
        },
        qy = ["/s/", "/e/", "/i/"];

      function yy(ee, Pe, Ne, Me) {
        if (mq(ee)) return ee;
        let qe = (null == Pe ? void 0 : Pe["content-length"]) || function(ee) {
          return new Blob([ee]).size
        }(ee);
        return Rq(qe) && (qe = parseInt(qe)), qe > Ne ? `[SessionRecording] ${Me} body too large to record (${qe} bytes)` : ee
      }

      function Yy(ee, Pe) {
        if (mq(ee)) return ee;
        let Ne = ee;
        return function(ee) {
          let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (mq(ee)) return !1;
          if (Rq(ee)) {
            if (ee = ee.trim(), Pe ? rq.test((ee || "").replace(/[- ]/g, "")) : function(ee) {
                let Pe;
                for (Bq.lastIndex = 0; Pe = Bq.exec(ee);) {
                  const ee = Pe[2];
                  if (!ee) continue;
                  const Ne = ee.replace(/[- ]/g, "");
                  for (let Pe = 0; Ne.length > Pe; Pe++)
                    for (const ee of Cq) {
                      const Me = Pe + ee;
                      if (Ne.length >= Me) {
                        const ee = Ne.slice(Pe, Me);
                        if (rq.test(ee) && Oq(ee)) return !0
                      }
                    }
                }
                return !1
              }(ee)) return !1;
            if (Pe ? fq.test(ee) : function(ee) {
                let Pe;
                for (Iq.lastIndex = 0; Pe = Iq.exec(ee);) {
                  const ee = Pe[1],
                    Ne = Pe[3];
                  if (!(ee && Ne && iq.test(ee) && iq.test(Ne))) return !0
                }
                return !1
              }(ee)) return !1
          }
          return !0
        }(Ne, !1) || (Ne = "[SessionRecording] " + Pe + " body redacted"), pq(Py, (ee => {
          (null == Ne ? void 0 : Ne.length) && -1 !== (null == Ne ? void 0 : Ne.indexOf(ee)) && (Ne = "[SessionRecording] " + Pe + " body redacted as might contain: " + ee)
        })), Ne
      }
      const ty = new WeakSet,
        ly = vq("[Recorder]"),
        sy = ee => "navigation" === ee.entryType,
        Qy = ee => "resource" === ee.entryType,
        xy = () => {};

      function Ry(ee, Pe) {
        var Ne;
        return sy(Pe) && "complete" === (null === (Ne = ee.document) || void 0 === Ne ? void 0 : Ne.readyState) && Pe.loadEventEnd > 0
      }

      function Ly(ee, Pe) {
        return Pe.recordInitialRequests ? ee.performance.getEntries().filter((Ne => Ry(ee, Ne) || Qy(Ne) && Pe.initiatorTypes.includes(Ne.initiatorType))) : Pe.performanceEntryTypeToObserve.includes("navigation") ? function(ee) {
          var Pe;
          return "complete" !== (null === (Pe = ee.document) || void 0 === Pe ? void 0 : Pe.readyState) ? [] : ee.performance.getEntriesByType("navigation").filter((Pe => Ry(ee, Pe)))
        }(ee) : []
      }

      function my(ee, Pe) {
        return !!Pe && (uq(Pe) || Pe[ee])
      }

      function hy(ee) {
        if ("undefined" == typeof Request) return !1;
        if (ee instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ee)
        } catch (ee) {
          return !1
        }
      }
      const uy = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Hy(ee) {
        let {
          type: Pe,
          recordBody: Ne,
          headers: Me,
          url: qe
        } = ee;

        function ye(ee) {
          const Pe = Object.keys(Me).find((ee => "content-type" === ee.toLowerCase())),
            Ne = Pe && Me[Pe];
          return ee.some((ee => null == Ne ? void 0 : Ne.toLowerCase().includes(ee)))
        }
        if (!Ne) return !1;
        if (function ee(Pe) {
            try {
              return "string" == typeof Pe ? Pe.startsWith("blob:") : Pe instanceof URL ? "blob:" === Pe.protocol : !!hy(Pe) && ee(Pe.url)
            } catch (ee) {
              return !1
            }
          }(qe)) return !1;
        if (ye(uy)) return !1;
        if (uq(Ne)) return !0;
        if (lq(Ne)) return ye(Ne);
        const Ye = Ne[Pe];
        return uq(Ye) ? Ye : ye(Ye)
      }

      function Xy(ee, Pe, Ne, Me, qe) {
        return dy.apply(this, arguments)
      }

      function dy() {
        return dy = ye((function*(ee, Pe, Ne, Me, qe) {
          let ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (ye > 10) return ly.warn("Failed to get performance entry for request", {
            url: Ne,
            initiatorType: Pe
          }), null;
          const Ye = function(ee, Pe) {
            for (let Ne = ee.length - 1; Ne >= 0; Ne -= 1)
              if (Pe(ee[Ne])) return ee[Ne]
          }(ee.performance.getEntriesByName(Ne), (ee => Qy(ee) && ee.initiatorType === Pe && (xq(Me) || ee.startTime >= Me) && (xq(qe) || qe >= ee.startTime)));
          return Ye || (yield new Promise((ee => setTimeout(ee, 50 * ye))), Xy(ee, Pe, Ne, Me, qe, ye + 1))
        })), dy.apply(this, arguments)
      }

      function Vy(ee) {
        let {
          body: Pe,
          options: Ne,
          url: Me
        } = ee;
        if (mq(Pe)) return null;
        const {
          hostname: qe,
          isHostDenied: ye
        } = oq(Me, Ne);
        if (ye) return qe + " is in deny list";
        if (Rq(Pe)) return Pe;
        if ((ee => "u" > typeof Document && ee instanceof Document)(Pe)) return Pe.textContent;
        if (Hq(Pe)) return function(ee) {
          let Pe, Ne, Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const qe = [];
          return pq(ee, (function(ee, Me) {
            xq(ee) || xq(Me) || "undefined" === Me || (Pe = encodeURIComponent((ee => ee instanceof File)(ee) ? ee.name : ee.toString()), Ne = encodeURIComponent(Me), qe[qe.length] = Ne + "=" + Pe)
          })), qe.join(Me)
        }(Pe);
        if (Qq(Pe)) try {
          return JSON.stringify(Pe)
        } catch (Pe) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Pe)
      }

      function Fy(ee, Pe) {
        let {
          entry: Ne,
          method: qe,
          status: ye,
          networkRequest: Ye,
          isInitial: te,
          start: le,
          end: se,
          url: Qe,
          initiatorType: xe
        } = Pe;
        le = Ne ? Ne.startTime : le, se = Ne ? Ne.responseEnd : se;
        const Re = Math.floor(Date.now() - ee.performance.now()),
          Le = Math.floor(Re + (le || 0)),
          me = [Me(Me({}, Ne ? JSON.parse(JSON.stringify(Ne.toJSON())) : {
            name: Qe
          }), {}, {
            startTime: xq(le) ? void 0 : Math.round(le),
            endTime: xq(se) ? void 0 : Math.round(se),
            timeOrigin: Re,
            timestamp: Le,
            method: qe,
            initiatorType: xe || (Ne ? Ne.initiatorType : void 0),
            status: ye,
            requestHeaders: Ye.requestHeaders,
            requestBody: Ye.requestBody,
            responseHeaders: Ye.responseHeaders,
            responseBody: Ye.responseBody,
            isInitial: te
          })];
        if ((ee => !Lq(ee) && ("navigation" === ee.entryType || "resource" === ee.entryType))(Ne))
          for (const Me of Ne.serverTiming || []) me.push({
            timeOrigin: Re,
            timestamp: Le,
            startTime: Math.round(Ne.startTime),
            name: Me.name,
            duration: Me.duration,
            entryType: "serverTiming"
          });
        return me
      }
      const Sy = ["video/", "audio/"];

      function Zy(ee) {
        return Qq(ee) && sq(ee.getReader) && sq(ee.tee)
      }
      const jy = "[SessionReplay] Timeout while trying to read body",
        Ky = "[SessionReplay] Failed to read body";

      function zy(ee) {
        return `${Ky}: ${ee}`
      }

      function Wy(ee) {
        return `[SessionReplay] Body too large to record (> ${ee} bytes)`
      }

      function ky(ee, Pe) {
        if (!Pe.streamNetworkBody) return function(ee) {
          return new Promise((Pe => {
            const Ne = setTimeout((() => Pe(jy)), 500);
            try {
              ee.clone().text().then((ee => Pe(ee)), (ee => Pe(zy(ee)))).finally((() => clearTimeout(Ne)))
            } catch (ee) {
              clearTimeout(Ne), Pe(Ky)
            }
          }))
        }(ee);
        const Ne = aq(Pe);
        return function(ee, Pe) {
          try {
            var Ne, Me;
            const qe = null === (Ne = ee.headers) || void 0 === Ne || null === (Me = Ne.get) || void 0 === Me ? void 0 : Me.call(Ne, "content-length");
            if (!qe) return !1;
            const ye = parseInt(qe, 10);
            return Number.isFinite(ye) && ye > Pe
          } catch (ee) {
            return !1
          }
        }(ee, Ne) ? Promise.resolve(Wy(Ne)) : function(ee, Pe) {
          return new Promise((Ne => {
            let Me, qe = !1;

            function ye() {
              try {
                null == Me || Me.cancel().catch((() => {}))
              } catch (ee) {}
            }

            function Ye(ee) {
              qe || (qe = !0, clearTimeout(te), ye(), Ne(ee))
            }
            const te = setTimeout((() => Ye(jy)), 500);
            let le;
            try {
              le = ee.clone()
            } catch (ee) {
              return void Ye(Ky)
            }
            const se = le.body;
            if (!Zy(se) || "undefined" == typeof TextDecoder) {
              try {
                le.text().then((ee => Ye(ee)), (ee => Ye(zy(ee))))
              } catch (ee) {
                Ye(Ky)
              }
              return
            }
            try {
              Me = se.getReader()
            } catch (ee) {
              return void Ye(Ky)
            }
            const Qe = [];
            let xe = 0;
            ! function ee() {
              Me.read().then((Ne => {
                let {
                  done: Me,
                  value: te
                } = Ne;
                if (qe) ye();
                else if (Me) Ye((new TextDecoder).decode(function(ee, Pe) {
                  const Ne = new Uint8Array(Pe);
                  let Me = 0;
                  for (const qe of ee) Ne.set(qe, Me), Me += qe.byteLength;
                  return Ne
                }(Qe, xe)));
                else {
                  if (te) {
                    if (xe + te.byteLength > Pe) return void Ye(Wy(Pe));
                    xe += te.byteLength, Qe.push(te)
                  }
                  ee()
                }
              }), (ee => Ye(zy(ee))))
            }()
          }))
        }(ee, Ne)
      }

      function Dy(ee) {
        return Jy.apply(this, arguments)
      }

      function Jy() {
        return (Jy = ye((function*(ee) {
          let {
            r: Pe,
            options: Ne,
            url: Me
          } = ee;
          const {
            hostname: qe,
            isHostDenied: ye
          } = oq(Me, Ne);
          return ye ? Promise.resolve(qe + " is in deny list") : ky(Pe, Ne)
        }))).apply(this, arguments)
      }

      function vy(ee) {
        return py.apply(this, arguments)
      }

      function py() {
        return (py = ye((function*(ee) {
          let {
            r: Pe,
            options: Ne,
            url: Me
          } = ee;
          const qe = function(ee) {
            let {
              r: Pe,
              options: Ne,
              url: Me
            } = ee;
            var qe;
            if ("chunked" === Pe.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const ye = null === (qe = Pe.headers.get("Content-Type")) || void 0 === qe ? void 0 : qe.toLowerCase(),
              Ye = Sy.some((ee => null == ye ? void 0 : ye.startsWith(ee)));
            if (ye && Ye) return `Content-Type ${ye} is not supported`;
            const {
              hostname: te,
              isHostDenied: le
            } = oq(Me, Ne);
            return le ? te + " is in deny list" : null
          }({
            r: Pe,
            options: Ne,
            url: Me
          });
          return Lq(qe) ? ky(Pe, Ne) : Promise.resolve(qe)
        }))).apply(this, arguments)
      }
      let Ay = null;

      function ny(ee, Pe, Ne) {
        if (!("performance" in Pe)) return () => {};
        if (Ay) return ly.warn("Network observer already initialised, doing nothing"), () => {};
        const qe = Ne ? Object.assign({}, bq, Ne) : bq;
        let Ye = !0,
          te = !1;
        const le = Pe => {
            if (!Ye) return;
            const Ne = [];
            let ye = !1;
            Pe.requests.forEach((ee => {
              const Pe = "serverTiming" === ee.entryType;
              if (Pe && ye) return;
              let Me;
              try {
                Me = qe.maskRequestFn(ee)
              } catch (ee) {
                return te || (te = !0, ly.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Pe || (ye = !0))
              }
              Pe || (ye = !Me || (ee => !!ee && ty.has(ee))(Me)), Me && Ne.push(Me)
            })), Ne.length > 0 && ee(Me(Me({}, Pe), {}, {
              requests: Ne
            }))
          },
          se = function(ee, Pe, Ne) {
            try {
              ee({
                requests: Ly(Pe, Ne).flatMap((ee => Fy(Pe, {
                  entry: ee,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ee) {
              ly.error("Failed to capture initial performance entries for network capture", ee)
            }
            const Me = Pe.PerformanceObserver,
              qe = null == Me ? void 0 : Me.supportedEntryTypes;
            if (!Me || !lq(qe)) return;
            const ye = qe.filter((ee => Ne.performanceEntryTypeToObserve.includes(ee)));
            if (!ye.length) return;
            const Ye = new Me((Me => {
              ee({
                requests: Me.getEntries().filter((ee => sy(ee) || Qy(ee) && Ne.initiatorTypes.includes(ee.initiatorType) && (ee => !Ne.recordBody && !Ne.recordHeaders || "xmlhttprequest" !== ee.initiatorType && "fetch" !== ee.initiatorType)(ee))).flatMap((ee => Fy(Pe, {
                  entry: ee,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Ye.observe({
              entryTypes: ye
            }), () => {
              Ye.disconnect()
            }
          }(le, Pe, qe),
          Qe = qe.recordHeaders || qe.recordBody;
        if (!se && !Qe) return Ye = !1, xy;
        let xe = () => {},
          Re = () => {};
        return Qe && (xe = function(ee, Pe, Ne) {
          if (!Ne.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Me = my("request", Ne.recordHeaders),
            qe = my("response", Ne.recordHeaders),
            ye = Tq(Pe.XMLHttpRequest.prototype, "open", (ye => function(Ye, te) {
              let le = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                se = arguments.length > 3 ? arguments[3] : void 0,
                Qe = arguments.length > 4 ? arguments[4] : void 0;
              const xe = this;
              try {
                const ye = new Request(te),
                  le = {};
                let se, Qe;
                const Re = {},
                  Le = xe.setRequestHeader.bind(xe);
                xe.setRequestHeader = (ee, Pe) => (Re[ee] = Pe, Le(ee, Pe)), Me && (le.requestHeaders = Re);
                const me = xe.send.bind(xe);
                xe.send = ee => (Hy({
                  type: "request",
                  headers: Re,
                  url: te,
                  recordBody: Ne.recordBody
                }) && (le.requestBody = Vy({
                  body: ee,
                  options: Ne,
                  url: te
                })), se = Pe.performance.now(), me(ee));
                const he = () => {
                    xe.removeEventListener("readystatechange", ue), xe.removeEventListener("error", he), xe.removeEventListener("abort", he), xe.removeEventListener("timeout", he)
                  },
                  ue = () => {
                    if (xe.readyState !== xe.DONE) return;
                    he(), Qe = Pe.performance.now();
                    const Me = {};
                    xe.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ee => {
                      const Pe = ee.split(": "),
                        Ne = Pe.shift(),
                        qe = Pe.join(": ");
                      Ne && (Me[Ne] = qe)
                    })), qe && (le.responseHeaders = Me), Hy({
                      type: "response",
                      headers: Me,
                      url: te,
                      recordBody: Ne.recordBody
                    }) && (le.responseBody = Vy({
                      body: xe.response,
                      options: Ne,
                      url: te
                    })), Xy(Pe, "xmlhttprequest", ye.url, se, Qe).then((Ne => {
                      ee({
                        requests: Fy(Pe, {
                          entry: Ne,
                          method: Ye,
                          status: null == xe ? void 0 : xe.status,
                          networkRequest: le,
                          start: se,
                          end: Qe,
                          url: te.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                xe.addEventListener("readystatechange", ue), xe.addEventListener("error", he), xe.addEventListener("abort", he), xe.addEventListener("timeout", he)
              } catch (ee) {
                ly.error("Failed to instrument XHR for network capture", ee)
              }
              ye.call(xe, Ye, te.toString(), le, se, Qe)
            }));
          return () => {
            ye()
          }
        }(le, Pe, qe), Re = !0 === qe.captureFetchSynchronously ? function(ee, Pe, Ne) {
          if (!Ne.initiatorTypes.includes("fetch")) return () => {};
          const Me = my("request", Ne.recordHeaders),
            qe = my("response", Ne.recordHeaders),
            Ye = Tq(Pe, "fetch", (Ye => function(te, le) {
              let se;
              try {
                se = new Request(te, le)
              } catch (ee) {
                ly.error("Failed to instrument fetch for network capture", ee);
                try {
                  return Promise.resolve(Ye(te, le))
                } catch (ee) {
                  return new Promise(((Ne, Me) => Me(ee)))
                }
              }
              const Qe = {};
              let xe, Re;
              const Le = ye((function*() {
                  try {
                    const ee = {};
                    se.headers.forEach(((Pe, Ne) => {
                      ee[Ne] = Pe
                    })), Me && (Qe.requestHeaders = ee), !Zy(null == le ? void 0 : le.body) && Hy({
                      type: "request",
                      headers: ee,
                      url: te,
                      recordBody: Ne.recordBody
                    }) && (Qe.requestBody = yield Dy({
                      r: se,
                      options: Ne,
                      url: te
                    }))
                  } catch (ee) {
                    ly.error("Failed to record fetch request for network capture", ee)
                  }
                }))(),
                me = (he = ye((function*(ee) {
                  try {
                    const Pe = {};
                    ee.headers.forEach(((ee, Ne) => {
                      Pe[Ne] = ee
                    })), qe && (Qe.responseHeaders = Pe), Hy({
                      type: "response",
                      headers: Pe,
                      url: te,
                      recordBody: Ne.recordBody
                    }) && (Qe.responseBody = yield vy({
                      r: ee,
                      options: Ne,
                      url: te
                    }))
                  } catch (ee) {
                    ly.error("Failed to record fetch response for network capture", ee)
                  }
                })), function(ee) {
                  return he.apply(this, arguments)
                });
              var he;
              try {
                xe = Pe.performance.now()
              } catch (ee) {}
              let ue;
              try {
                ue = hy(te) ? Ye(se) : Ye(te, le)
              } catch (ee) {
                ue = new Promise(((Ne, Me) => Me(ee)))
              }
              const He = Promise.resolve(ue).then((ee => {
                try {
                  Re = Pe.performance.now()
                } catch (ee) {}
                return {
                  status: "fulfilled",
                  response: ee
                }
              }), (ee => ({
                status: "rejected",
                error: ee
              })));
              return ye((function*() {
                let Ne;
                try {
                  yield Le;
                  const ee = yield He;
                  if ("rejected" === ee.status) throw ee.error;
                  return Ne = ee.response, yield me(Ne), Ne
                } finally {
                  (Me = Ne, Xy(Pe, "fetch", se.url, xe, Re).then((Ne => {
                    ee({
                      requests: Fy(Pe, {
                        entry: Ne,
                        method: se.method,
                        status: null == Me ? void 0 : Me.status,
                        networkRequest: Qe,
                        start: xe,
                        end: Re,
                        url: se.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Me
              }))()
            }));
          return () => {
            Ye()
          }
        }(le, Pe, qe) : function(ee, Pe, Ne) {
          if (!Ne.initiatorTypes.includes("fetch")) return () => {};
          const Me = my("request", Ne.recordHeaders),
            qe = my("response", Ne.recordHeaders),
            Ye = Tq(Pe, "fetch", (Ye => function() {
              var te = ye((function*(ye, te) {
                let le, se;
                try {
                  le = new Request(ye, te)
                } catch (ee) {
                  return ly.error("Failed to instrument fetch for network capture", ee), Ye(ye, te)
                }
                const Qe = {};
                let xe, Re;
                try {
                  try {
                    const ee = {};
                    le.headers.forEach(((Pe, Ne) => {
                      ee[Ne] = Pe
                    })), Me && (Qe.requestHeaders = ee), !Zy(null == te ? void 0 : te.body) && Hy({
                      type: "request",
                      headers: ee,
                      url: ye,
                      recordBody: Ne.recordBody
                    }) && (Qe.requestBody = yield Dy({
                      r: le,
                      options: Ne,
                      url: ye
                    }))
                  } catch (ee) {
                    ly.error("Failed to record fetch request for network capture", ee)
                  }
                  xe = Pe.performance.now(), se = hy(ye) ? yield Ye(le): yield Ye(ye, te), Re = Pe.performance.now();
                  try {
                    const ee = {};
                    se.headers.forEach(((Pe, Ne) => {
                      ee[Ne] = Pe
                    })), qe && (Qe.responseHeaders = ee), Hy({
                      type: "response",
                      headers: ee,
                      url: ye,
                      recordBody: Ne.recordBody
                    }) && (Qe.responseBody = yield vy({
                      r: se,
                      options: Ne,
                      url: ye
                    }))
                  } catch (ee) {
                    ly.error("Failed to record fetch response for network capture", ee)
                  }
                  return se
                } finally {
                  Xy(Pe, "fetch", le.url, xe, Re).then((Ne => {
                    ee({
                      requests: Fy(Pe, {
                        entry: Ne,
                        method: le.method,
                        status: null == se ? void 0 : se.status,
                        networkRequest: Qe,
                        start: xe,
                        end: Re,
                        url: le.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ee, Pe) {
                return te.apply(this, arguments)
              }
            }()));
          return () => {
            Ye()
          }
        }(le, Pe, qe)), Ay = () => {
          Ye = !1, null == se || se(), xe(), Re(), Ay = null
        }, Ay
      }
      const Uy = "$replay_override_sampling",
        wy = "$replay_override_linked_flag",
        Ey = "$replay_override_url_trigger",
        Ty = "$replay_override_event_trigger",
        oy = "$session_is_sampled",
        gy = "$session_recording_url_trigger_activated_session",
        Gy = "$session_recording_event_trigger_activated_session",
        ry = "$posthog_sr_group_event_trigger_",
        By = "$posthog_sr_group_url_trigger_",
        Cy = "$sess_rec_flush_size",
        fy = "$sdk_debug_replay_event_trigger_status",
        Iy = "$sdk_debug_replay_linked_flag_trigger_status",
        iy = "$sdk_debug_replay_matched_recording_trigger_groups",
        Oy = "$sdk_debug_replay_pending_trigger_conditions",
        cy = "$sdk_debug_replay_remote_trigger_matching_config",
        ay = "$sdk_debug_replay_trigger_groups_count",
        by = "$sdk_debug_replay_url_trigger_status",
        eY = "$sdk_debug_rrweb_attached",
        PY = "$sdk_debug_rrweb_start_attempted",
        NY = "$session_recording_start_reason",
        MY = "disabled",
        qY = "sampled",
        yY = "active",
        YY = "buffering",
        tY = "paused",
        lY = "rrweb_error",
        sY = "trigger_activated",
        QY = "trigger_pending",
        xY = "trigger_disabled";

      function RY(ee, Pe, Ne, Me, qe, ye) {
        return 0 === Pe ? xY : (null == ee ? void 0 : ee.get_property(Ne ? Me + Ne : qe)) === ye ? sY : QY
      }

      function LY(ee, Pe, Ne) {
        return Pe.some((Pe => {
          var Me;
          return "regex" === Pe.matching && (null !== (Me = null == Ne ? void 0 : Ne.get(Pe.url)) && void 0 !== Me ? Me : new RegExp(Pe.url)).test(ee)
        }))
      }

      function mY(ee) {
        return ee.includes("trigger_activated") ? sY : ee.includes("trigger_pending") ? QY : xY
      }

      function hY(ee) {
        const Pe = new Set(ee);
        switch (Pe.delete(xY), Pe.size) {
          case 0:
            return xY;
          case 1:
            return Array.from(Pe)[0];
          default:
            return QY
        }
      }
      var uY = class {
          constructor(ee) {
            this.q = ee
          }
          triggerStatus(ee) {
            return mY(this.q.map((Pe => Pe.triggerStatus(ee))))
          }
          triggerStatusNoSideEffects(ee) {
            return mY(this.q.map((Pe => Pe.triggerStatusNoSideEffects(ee))))
          }
          stop() {
            this.q.forEach((ee => ee.stop()))
          }
        },
        HY = class {
          constructor(ee) {
            this.q = ee
          }
          triggerStatus(ee) {
            return hY(this.q.map((Pe => Pe.triggerStatus(ee))))
          }
          triggerStatusNoSideEffects(ee) {
            return hY(this.q.map((Pe => Pe.triggerStatusNoSideEffects(ee))))
          }
          stop() {
            this.q.forEach((ee => ee.stop()))
          }
        },
        XY = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return sY
          }
          stop() {}
        };
      const dY = ee => "sessionRecording" in ee;
      var VY = class {
          constructor(ee, Pe) {
            this._instance = ee, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Pe
          }
          onConfig(ee) {
            var Pe, Ne;
            this.j = (dY(ee) ? Qq(ee.sessionRecording) ? null === (Pe = ee.sessionRecording) || void 0 === Pe ? void 0 : Pe.urlTriggers : [] : null == ee ? void 0 : ee.urlTriggers) || [], this.B = (dY(ee) ? Qq(ee.sessionRecording) ? null === (Ne = ee.sessionRecording) || void 0 === Ne ? void 0 : Ne.urlBlocklist : [] : null == ee ? void 0 : ee.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ee of this.j)
              if ("regex" === ee.matching && !this.H.has(ee.url)) try {
                this.H.set(ee.url, new RegExp(ee.url))
              } catch (Pe) {
                Jq.error("Invalid URL trigger regex pattern:", ee.url, Pe)
              }
            for (const ee of this.B)
              if ("regex" === ee.matching && !this.U.has(ee.url)) try {
                this.U.set(ee.url, new RegExp(ee.url))
              } catch (Pe) {
                Jq.error("Invalid URL blocklist regex pattern:", ee.url, Pe)
              }
          }
          onRemoteConfig(ee) {
            this.onConfig(ee)
          }
          Z(ee) {
            return RY(this._instance, this.j.length, this.V, By, gy, ee)
          }
          triggerStatus(ee) {
            const Pe = this.triggerStatusNoSideEffects(ee);
            return this._instance.register_for_session({
              [by]: Pe
            }), Pe
          }
          triggerStatusNoSideEffects(ee) {
            return this.Z(ee)
          }
          isCurrentUrlBlocked() {
            const ee = gq(this._instance);
            if (!ee) return !1;
            try {
              return LY(ee, this.B, this.U)
            } catch (ee) {
              return !0
            }
          }
          checkUrlBlocklist(ee, Pe) {
            const Ne = gq(this._instance);
            if (!Ne) return;
            if (Ne === this.W) return;
            this.W = Ne;
            const Me = this.urlBlocked,
              qe = LY(Ne, this.B, this.U);
            Me && qe || (qe && !Me ? ee() : !qe && Me && Pe())
          }
          checkUrlTriggerConditions(ee, Pe, Ne, Me) {
            const qe = gq(this._instance);
            if (!qe) return;
            if (qe === this.W) return;
            this.W = qe;
            const ye = this.urlBlocked,
              Ye = LY(qe, this.B, this.U);
            Ye && !ye ? ee() : !Ye && ye && Pe();
            const te = this.Z(Me) === sY,
              le = LY(qe, this.j, this.H);
            !te && le && Ne("url", qe)
          }
          stop() {
            this.W = ""
          }
        },
        FY = class {
          constructor(ee) {
            this._instance = ee, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ee = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Iy]: ee
            }), ee
          }
          triggerStatusNoSideEffects() {
            let ee = QY;
            return mq(this.linkedFlag) && (ee = xY), this.linkedFlagSeen && (ee = sY), ee
          }
          onConfig(ee, Pe) {
            var Ne;
            if (this.linkedFlag = (dY(ee) ? Qq(ee.sessionRecording) ? null === (Ne = ee.sessionRecording) || void 0 === Ne ? void 0 : Ne.linkedFlag : null : null == ee ? void 0 : ee.linkedFlag) || null, !mq(this.linkedFlag) && !this.linkedFlagSeen) {
              const ee = Rq(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Ne = Rq(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Me, qe) => {
                let ye = !1;
                if (Qq(qe) && ee in qe) {
                  const Pe = qe[ee];
                  ye = uq(Pe) ? !0 === Pe : Ne ? Pe === Ne : !!Pe
                }
                const Ye = ye && !this.linkedFlagSeen;
                this.linkedFlagSeen = ye, Ye && Pe(ee, Ne)
              }))
            }
          }
          onRemoteConfig(ee, Pe) {
            this.onConfig(ee, Pe)
          }
          stop() {
            this.J()
          }
        },
        SY = class {
          constructor(ee, Pe) {
            this._instance = ee, this.K = [], this.V = Pe
          }
          onConfig(ee) {
            var Pe;
            this.K = (dY(ee) ? Qq(ee.sessionRecording) ? null === (Pe = ee.sessionRecording) || void 0 === Pe ? void 0 : Pe.eventTriggers : [] : null == ee ? void 0 : ee.eventTriggers) || []
          }
          onRemoteConfig(ee) {
            this.onConfig(ee)
          }
          X(ee) {
            return RY(this._instance, this.K.length, this.V, ry, Gy, ee)
          }
          triggerStatus(ee) {
            const Pe = this.triggerStatusNoSideEffects(ee);
            return this._instance.register_for_session({
              [fy]: Pe
            }), Pe
          }
          triggerStatusNoSideEffects(ee) {
            return this.X(ee)
          }
          checkEventTriggerConditions(ee, Pe, Ne) {
            if (0 === this.K.length) return;
            const Me = this.X(Ne) === sY,
              qe = this.K.includes(ee);
            !Me && qe && Pe("event", ee)
          }
          stop() {}
        },
        ZY = class {
          constructor(ee, Pe, Ne) {
            if (this._instance = ee, this.group = Pe, this.Y = new VY(ee, Pe.id), this.tt = new SY(ee, Pe.id), this.et = new FY(ee), Pe.conditions.events && Pe.conditions.events.length > 0 || Pe.conditions.urls && Pe.conditions.urls.length > 0 || Pe.conditions.flag) {
              const ee = (Pe.conditions.events || []).map((ee => ee.name)),
                Me = {
                  urlTriggers: Pe.conditions.urls || [],
                  eventTriggers: ee,
                  linkedFlag: Pe.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Me), this.tt.onConfig(Me), this.et.onConfig(Me, Ne);
              const qe = [this.tt, this.Y, this.et];
              this.nt = "any" === Pe.conditions.matchType ? new uY(qe) : new HY(qe)
            } else this.nt = new XY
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
                status: Pe
              } = ee;
              return Pe === QY
            })).map((ee => {
              let {
                label: Pe
              } = ee;
              return Pe
            }))
          }
          checkEventTriggerConditions(ee, Pe, Ne) {
            this.tt.checkEventTriggerConditions(ee, Pe, Ne)
          }
          checkUrlTriggerConditions(ee, Pe, Ne, Me) {
            this.Y.checkUrlTriggerConditions(ee, Pe, Ne, Me)
          }
          activateTrigger(ee, Pe) {
            var Ne;
            const Me = "url" === ee ? By + this.group.id : ry + this.group.id;
            null === (Ne = this._instance.persistence) || void 0 === Ne || Ne.register({
              [Me]: Pe
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function jY(ee) {
        if (ee.rrwebError) return lY;
        if (!ee.receivedFlags) return YY;
        if (!ee.isRecordingEnabled) return MY;
        if (ee.urlTriggerMatching.urlBlocked) return tY;
        const Pe = !0 === ee.isSampled,
          Ne = new uY([ee.eventTriggerMatching, ee.urlTriggerMatching, ee.linkedFlagMatching]).triggerStatus(ee.sessionId);
        return Pe ? qY : "trigger_activated" === Ne ? yY : "trigger_pending" === Ne ? YY : !1 === ee.isSampled ? MY : yY
      }

      function KY(ee) {
        if (ee.rrwebError) return lY;
        if (!ee.receivedFlags) return YY;
        if (!ee.isRecordingEnabled) return MY;
        if (ee.urlTriggerMatching.urlBlocked) return tY;
        const Pe = new HY([ee.eventTriggerMatching, ee.urlTriggerMatching, ee.linkedFlagMatching]).triggerStatus(ee.sessionId),
          Ne = Pe !== xY,
          Me = uq(ee.isSampled);
        return Ne && "trigger_pending" === Pe ? YY : Ne && "trigger_disabled" === Pe || Me && !ee.isSampled ? MY : !0 === ee.isSampled ? qY : yY
      }

      function zY() {
        const ee = [];
        return function(Pe, Ne) {
          if (Qq(Ne) || lq(Ne)) {
            for (; ee.length > 0 && ee[ee.length - 1] !== this;) ee.pop();
            return ee.includes(Ne) ? "[Circular]" : (ee.push(Ne), Ne)
          }
          return Ne
        }
      }

      function WY(ee) {
        try {
          const Pe = JSON.stringify(ee, zY());
          return Pe ? new Blob([Pe]).size : 0
        } catch (ee) {
          return -1
        }
      }

      function kY(ee) {
        if (Lq(ee)) return 4;
        if (xq(ee)) return 0;
        switch (typeof ee) {
          case "string":
            return ee.length + 2;
          case "number":
            return String(ee).length;
          case "boolean":
            return ee ? 4 : 5;
          case "object": {
            if (lq(ee)) {
              let Pe = 2;
              for (let Ne = 0; ee.length > Ne; Ne++) {
                Ne > 0 && (Pe += 1);
                const Me = ee[Ne];
                Pe += xq(Me) || Lq(Me) ? 4 : kY(Me)
              }
              return Pe
            }
            const Pe = ee;
            let Ne = 2,
              Me = !0;
            for (const ee in Pe) {
              if (!{}.hasOwnProperty.call(Pe, ee)) continue;
              const qe = Pe[ee];
              xq(qe) || (Me || (Ne += 1), Me = !1, Ne += ee.length + 3 + kY(qe))
            }
            return Ne
          }
          default:
            return 0
        }
      }

      function DY(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ee.size >= Pe && ee.data.length > 1) {
          const Pe = Math.floor(ee.data.length / 2),
            Ne = ee.sizes.slice(0, Pe),
            Me = ee.sizes.slice(Pe);
          return [DY({
            size: Ne.reduce(((ee, Pe) => ee + Pe), 0),
            data: ee.data.slice(0, Pe),
            sizes: Ne,
            sessionId: ee.sessionId,
            windowId: ee.windowId
          }), DY({
            size: Me.reduce(((ee, Pe) => ee + Pe), 0),
            data: ee.data.slice(Pe),
            sizes: Me,
            sessionId: ee.sessionId,
            windowId: ee.windowId
          })].flatMap((ee => ee))
        }
        return [ee]
      }
      var JY = Uint8Array,
        vY = Uint16Array,
        pY = Uint32Array,
        AY = new JY([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        nY = new JY([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        UY = new JY([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        wY = function(ee, Pe) {
          for (var Ne = new vY(31), Me = 0; 31 > Me; ++Me) Ne[Me] = Pe += 1 << ee[Me - 1];
          var qe = new pY(Ne[30]);
          for (Me = 1; 30 > Me; ++Me)
            for (var ye = Ne[Me]; Ne[Me + 1] > ye; ++ye) qe[ye] = ye - Ne[Me] << 5 | Me;
          return [Ne, qe]
        },
        EY = wY(AY, 2),
        TY = EY[1];
      EY[0][28] = 258, TY[258] = 28;
      for (var oY = wY(nY, 0)[1], gY = new vY(32768), GY = 0; 32768 > GY; ++GY) {
        var rY = (43690 & GY) >>> 1 | (21845 & GY) << 1;
        gY[GY] = ((65280 & (rY = (61680 & (rY = (52428 & rY) >>> 2 | (13107 & rY) << 2)) >>> 4 | (3855 & rY) << 4)) >>> 8 | (255 & rY) << 8) >>> 1
      }
      var BY = function(ee, Pe, Ne) {
          for (var Me = ee.length, qe = 0, ye = new vY(Pe); Me > qe; ++qe) ++ye[ee[qe] - 1];
          var Ye, te = new vY(Pe);
          for (qe = 0; Pe > qe; ++qe) te[qe] = te[qe - 1] + ye[qe - 1] << 1;
          if (Ne) {
            Ye = new vY(1 << Pe);
            var le = 15 - Pe;
            for (qe = 0; Me > qe; ++qe)
              if (ee[qe])
                for (var se = qe << 4 | ee[qe], Qe = Pe - ee[qe], xe = te[ee[qe] - 1]++ << Qe, Re = xe | (1 << Qe) - 1; Re >= xe; ++xe) Ye[gY[xe] >>> le] = se
          } else
            for (Ye = new vY(Me), qe = 0; Me > qe; ++qe) Ye[qe] = gY[te[ee[qe] - 1]++] >>> 15 - ee[qe];
          return Ye
        },
        CY = new JY(288);
      for (GY = 0; 144 > GY; ++GY) CY[GY] = 8;
      for (GY = 144; 256 > GY; ++GY) CY[GY] = 9;
      for (GY = 256; 280 > GY; ++GY) CY[GY] = 7;
      for (GY = 280; 288 > GY; ++GY) CY[GY] = 8;
      var fY = new JY(32);
      for (GY = 0; 32 > GY; ++GY) fY[GY] = 5;
      var IY = BY(CY, 9, 0),
        iY = BY(fY, 5, 0),
        OY = function(ee) {
          return (ee / 8 | 0) + (7 & ee && 1)
        },
        cY = function(ee, Pe, Ne) {
          (null == Pe || 0 > Pe) && (Pe = 0), (null == Ne || Ne > ee.length) && (Ne = ee.length);
          var Me = new(ee instanceof vY ? vY : ee instanceof pY ? pY : JY)(Ne - Pe);
          return Me.set(ee.subarray(Pe, Ne)), Me
        },
        aY = function(ee, Pe, Ne) {
          var Me = Pe / 8 | 0;
          ee[Me] |= Ne <<= 7 & Pe, ee[Me + 1] |= Ne >>> 8
        },
        bY = function(ee, Pe, Ne) {
          var Me = Pe / 8 | 0;
          ee[Me] |= Ne <<= 7 & Pe, ee[Me + 1] |= Ne >>> 8, ee[Me + 2] |= Ne >>> 16
        },
        et = function(ee, Pe) {
          for (var Ne = [], Me = 0; ee.length > Me; ++Me) ee[Me] && Ne.push({
            s: Me,
            f: ee[Me]
          });
          var qe = Ne.length,
            ye = Ne.slice();
          if (!qe) return [new JY(0), 0];
          if (1 == qe) {
            var Ye = new JY(Ne[0].s + 1);
            return Ye[Ne[0].s] = 1, [Ye, 1]
          }
          Ne.sort((function(ee, Pe) {
            return ee.f - Pe.f
          })), Ne.push({
            s: -1,
            f: 25001
          });
          var te = Ne[0],
            le = Ne[1],
            se = 0,
            Qe = 1,
            xe = 2;
          for (Ne[0] = {
              s: -1,
              f: te.f + le.f,
              l: te,
              r: le
            }; Qe != qe - 1;) te = Ne[Ne[xe].f > Ne[se].f ? se++ : xe++], le = Ne[se != Qe && Ne[xe].f > Ne[se].f ? se++ : xe++], Ne[Qe++] = {
            s: -1,
            f: te.f + le.f,
            l: te,
            r: le
          };
          var Re = ye[0].s;
          for (Me = 1; qe > Me; ++Me) ye[Me].s > Re && (Re = ye[Me].s);
          var Le = new vY(Re + 1),
            me = Pt(Ne[Qe - 1], Le, 0);
          if (me > Pe) {
            Me = 0;
            var he = 0,
              ue = me - Pe,
              He = 1 << ue;
            for (ye.sort((function(ee, Pe) {
                return Le[Pe.s] - Le[ee.s] || ee.f - Pe.f
              })); qe > Me; ++Me) {
              var Xe = ye[Me].s;
              if (Pe >= Le[Xe]) break;
              he += He - (1 << me - Le[Xe]), Le[Xe] = Pe
            }
            for (he >>>= ue; he > 0;) {
              var de = ye[Me].s;
              Pe > Le[de] ? he -= 1 << Pe - Le[de]++ - 1 : ++Me
            }
            for (; Me >= 0 && he; --Me) {
              var Ve = ye[Me].s;
              Le[Ve] == Pe && (--Le[Ve], ++he)
            }
            me = Pe
          }
          return [new JY(Le), me]
        },
        Pt = function(ee, Pe, Ne) {
          return -1 == ee.s ? Math.max(Pt(ee.l, Pe, Ne + 1), Pt(ee.r, Pe, Ne + 1)) : Pe[ee.s] = Ne
        },
        Nt = function(ee) {
          for (var Pe = ee.length; Pe && !ee[--Pe];);
          for (var Ne = new vY(++Pe), Me = 0, qe = ee[0], ye = 1, Ye = function(ee) {
              Ne[Me++] = ee
            }, te = 1; Pe >= te; ++te)
            if (ee[te] == qe && te != Pe) ++ye;
            else {
              if (!qe && ye > 2) {
                for (; ye > 138; ye -= 138) Ye(32754);
                ye > 2 && (Ye(ye > 10 ? ye - 11 << 5 | 28690 : ye - 3 << 5 | 12305), ye = 0)
              } else if (ye > 3) {
                for (Ye(qe), --ye; ye > 6; ye -= 6) Ye(8304);
                ye > 2 && (Ye(ye - 3 << 5 | 8208), ye = 0)
              }
              for (; ye--;) Ye(qe);
              ye = 1, qe = ee[te]
            } return [Ne.subarray(0, Me), Pe]
        },
        Mt = function(ee, Pe) {
          for (var Ne = 0, Me = 0; Pe.length > Me; ++Me) Ne += ee[Me] * Pe[Me];
          return Ne
        },
        qt = function(ee, Pe, Ne) {
          var Me = Ne.length,
            qe = OY(Pe + 2);
          ee[qe] = 255 & Me, ee[qe + 1] = Me >>> 8, ee[qe + 2] = 255 ^ ee[qe], ee[qe + 3] = 255 ^ ee[qe + 1];
          for (var ye = 0; Me > ye; ++ye) ee[qe + ye + 4] = Ne[ye];
          return 8 * (qe + 4 + Me)
        },
        yt = function(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe) {
          aY(Pe, Qe++, Ne), ++qe[256];
          for (var xe = et(qe, 15), Re = xe[0], Le = xe[1], me = et(ye, 15), he = me[0], ue = me[1], He = Nt(Re), Xe = He[0], de = He[1], Ve = Nt(he), Fe = Ve[0], Se = Ve[1], Ze = new vY(19), je = 0; Xe.length > je; ++je) Ze[31 & Xe[je]]++;
          for (je = 0; Fe.length > je; ++je) Ze[31 & Fe[je]]++;
          for (var Ke = et(Ze, 7), ze = Ke[0], We = Ke[1], ke = 19; ke > 4 && !ze[UY[ke - 1]]; --ke);
          var De, Je, ve, pe, Ae = se + 5 << 3,
            ne = Mt(qe, CY) + Mt(ye, fY) + Ye,
            Ue = Mt(qe, Re) + Mt(ye, he) + Ye + 14 + 3 * ke + Mt(Ze, ze) + (2 * Ze[16] + 3 * Ze[17] + 7 * Ze[18]);
          if (ne >= Ae && Ue >= Ae) return qt(Pe, Qe, ee.subarray(le, le + se));
          if (aY(Pe, Qe, 1 + (ne > Ue)), Qe += 2, ne > Ue) {
            De = BY(Re, Le, 0), Je = Re, ve = BY(he, ue, 0), pe = he;
            var we = BY(ze, We, 0);
            for (aY(Pe, Qe, de - 257), aY(Pe, Qe + 5, Se - 1), aY(Pe, Qe + 10, ke - 4), Qe += 14, je = 0; ke > je; ++je) aY(Pe, Qe + 3 * je, ze[UY[je]]);
            Qe += 3 * ke;
            for (var Ee = [Xe, Fe], Te = 0; 2 > Te; ++Te) {
              var oe = Ee[Te];
              for (je = 0; oe.length > je; ++je) aY(Pe, Qe, we[ge = 31 & oe[je]]), Qe += ze[ge], ge > 15 && (aY(Pe, Qe, oe[je] >>> 5 & 127), Qe += oe[je] >>> 12)
            }
          } else De = IY, Je = CY, ve = iY, pe = fY;
          for (je = 0; te > je; ++je)
            if (Me[je] > 255) {
              var ge;
              bY(Pe, Qe, De[257 + (ge = Me[je] >>> 18 & 31)]), Qe += Je[ge + 257], ge > 7 && (aY(Pe, Qe, Me[je] >>> 23 & 31), Qe += AY[ge]);
              var Ge = 31 & Me[je];
              bY(Pe, Qe, ve[Ge]), Qe += pe[Ge], Ge > 3 && (bY(Pe, Qe, Me[je] >>> 5 & 8191), Qe += nY[Ge])
            } else bY(Pe, Qe, De[Me[je]]), Qe += Je[Me[je]];
          return bY(Pe, Qe, De[256]), Qe + Je[256]
        },
        Yt = new pY([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        tt = (new JY(0), function() {
          for (var ee = new pY(256), Pe = 0; 256 > Pe; ++Pe) {
            for (var Ne = Pe, Me = 9; --Me;) Ne = (1 & Ne && 3988292384) ^ Ne >>> 1;
            ee[Pe] = Ne
          }
          return ee
        }()),
        lt = function(ee, Pe, Ne) {
          for (; Ne; ++Pe) ee[Pe] = Ne, Ne >>>= 8
        };

      function st(ee, Pe) {
        var Ne = "";
        if (!Pe && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ee);
        for (var Me = 0; ee.length > Me;) {
          var qe = ee[Me++];
          128 > qe || Pe ? Ne += String.fromCharCode(qe) : 224 > qe ? Ne += String.fromCharCode((31 & qe) << 6 | 63 & ee[Me++]) : 240 > qe ? Ne += String.fromCharCode((15 & qe) << 12 | (63 & ee[Me++]) << 6 | 63 & ee[Me++]) : (qe = ((15 & qe) << 18 | (63 & ee[Me++]) << 12 | (63 & ee[Me++]) << 6 | 63 & ee[Me++]) - 65536, Ne += String.fromCharCode(55296 | qe >> 10, 56320 | 1023 & qe))
        }
        return Ne
      }
      var Qt = class {
        constructor(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Ne, Me, qe, ye;
          this._rrweb = ee, this.it = Pe, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ee = Date.now(),
              Pe = ee - this.ot;
            Pe > 0 ? (this.ct = Math.min(this.dt, this.ct + Pe / 1e3 * this.ht), this.ot = ee) : this.ot = ee
          }, this.ft = ee => {
            if (!this.rt[ee]) {
              var Pe, Ne;
              this.rt[ee] = !0;
              const Me = this.vt(ee);
              null === (Pe = (Ne = this.it).onBlockedNode) || void 0 === Pe || Pe.call(Ne, ee, Me)
            }
          }, this.yt = ee => {
            const Pe = this.vt(ee);
            if ("svg" !== (null == Pe ? void 0 : Pe.nodeName) && Pe instanceof Element) {
              const ee = Pe.closest("svg");
              if (ee) return [this._rrweb.mirror.getId(ee), ee]
            }
            return [ee, Pe]
          }, this.vt = ee => this._rrweb.mirror.WU(ee), this.bt = ee => {
            var Pe, Ne, Me, qe, ye, Ye, te, le;
            return (null !== (Pe = null === (Ne = ee.removes) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Pe ? Pe : 0) + (null !== (Me = null === (qe = ee.attributes) || void 0 === qe ? void 0 : qe.length) && void 0 !== Me ? Me : 0) + (null !== (ye = null === (Ye = ee.texts) || void 0 === Ye ? void 0 : Ye.length) && void 0 !== ye ? ye : 0) + (null !== (te = null === (le = ee.adds) || void 0 === le ? void 0 : le.length) && void 0 !== te ? te : 0)
          }, this.throttleMutations = ee => {
            if (3 !== ee.type || 0 !== ee.data.source) return ee;
            const Pe = ee.data,
              Ne = this.bt(Pe);
            if (Pe.attributes) {
              const ee = Pe.attributes.length;
              Pe.attributes = Pe.attributes.filter((ee => {
                const [Pe] = this.yt(ee.id);
                return !this.wt.consumeRateLimit(Pe) && ee
              }));
              const Ne = ee - Pe.attributes.length;
              var Me, qe;
              Ne > 0 && (null === (Me = (qe = this.it).onDroppedAttributeMutations) || void 0 === Me || Me.call(qe, Ne))
            }
            const ye = this.bt(Pe);
            if (0 === ye && Ne !== ye) return;
            if (this.kt) return ee;
            this.ut();
            const Ye = kY(ee);
            var te, le;
            return Ye > this.ct ? (null === (te = (le = this.it).onDroppedOversizedMutation) || void 0 === te || te.call(le, Ye), void this._t()) : (this.ct -= Ye, ee)
          }, this._t = () => {
            if (this.St) return;
            const ee = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ee, Pe;
              this.St = void 0, this.st = Date.now(), null === (ee = (Pe = this.it).requestFullSnapshot) || void 0 === ee || ee.call(Pe)
            }), ee)
          }, this.wt = new dq({
            bucketSize: null !== (Ne = this.it.bucketSize) && void 0 !== Ne ? Ne : 100,
            refillRate: null !== (Me = this.it.refillRate) && void 0 !== Me ? Me : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Jq
          }), this.dt = null !== (qe = this.it.bytesBucketSize) && void 0 !== qe ? qe : 0, this.ht = null !== (ye = this.it.bytesRefillRate) && void 0 !== ye ? ye : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Ye = this.it.resyncIntervalMs;
          this.xt = hq(Ye) && Number.isFinite(Ye) && Ye > 0 ? Ye : 3e5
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
        return hq(ee) && isFinite(ee) && Math.floor(ee) === ee
      }), bM && !xq(bM.crypto) && crypto;
      let xt = null;
      const Rt = {
        At() {
          if (!Lq(xt)) return xt;
          if (xt = !0, xq(bM)) xt = !1;
          else try {
            const ee = "__support__";
            Rt.$t(ee, "xyz"), '"xyz"' !== Rt.Ot(ee) && (xt = !1), Rt.Pt(ee)
          } catch (ee) {
            xt = !1
          }
          return xt
        },
        Lt(ee) {
          Jq.error("sessionStorage error: ", ee)
        },
        Ot(ee) {
          try {
            return null == bM ? void 0 : bM.sessionStorage.getItem(ee)
          } catch (ee) {
            Rt.Lt(ee)
          }
          return null
        },
        Dt(ee) {
          try {
            return JSON.parse(Rt.Ot(ee)) || null
          } catch (ee) {}
          return null
        },
        $t(ee, Pe) {
          try {
            return null == bM || bM.sessionStorage.setItem(ee, JSON.stringify(Pe)), !0
          } catch (ee) {
            Rt.Lt(ee)
          }
          return !1
        },
        Pt(ee) {
          try {
            null == bM || bM.sessionStorage.removeItem(ee)
          } catch (ee) {
            Rt.Lt(ee)
          }
        }
      };
      kq.DEBUG = !1, kq.LIB_VERSION = "1.438.7", kq.LIB_NAME = "web";
      var Lt = kq,
        mt = class {
          constructor(ee) {
            if (!ee.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ee.get_property.bind(ee), this.Nt = ee.persistence.set_property.bind(ee.persistence)
          }
          trackSize(ee, Pe) {
            this.Nt(Cy, {
              sessionId: ee,
              size: this.currentTrackedSize(ee) + Pe
            })
          }
          currentTrackedSize(ee) {
            const Pe = this.Ft(Cy);
            return Qq(Ne = Pe) && Rq(Ne.sessionId) && hq(Ne.size) && Pe.sessionId === ee ? Pe.size : 0;
            var Ne
          }
        };

      function ht(ee, Pe) {
        return function(ee) {
          let Pe = 0;
          for (let Ne = 0; ee.length > Ne; Ne++) Pe = (Pe << 5) - Pe + ee.charCodeAt(Ne), Pe |= 0;
          return Math.abs(Pe)
        }(ee) % 100 < Xq(100 * Pe, 0, 100, Jq)
      }
      const ut = (ee, Pe) => {
          if (!(ee => {
              try {
                new RegExp(ee)
              } catch (ee) {
                return !1
              }
              return !0
            })(Pe)) return !1;
          try {
            return new RegExp(Pe).test(ee)
          } catch (ee) {
            return !1
          }
        },
        Ht = ee => ee.toLowerCase(),
        Xt = {
          exact: (ee, Pe) => Pe.some((Pe => ee.some((ee => Pe === ee)))),
          is_not: (ee, Pe) => Pe.every((Pe => ee.every((ee => Pe !== ee)))),
          regex: (ee, Pe) => Pe.some((Pe => ee.some((ee => ut(Pe, ee))))),
          not_regex: (ee, Pe) => Pe.every((Pe => ee.every((ee => !ut(Pe, ee))))),
          icontains: (ee, Pe) => Pe.map(Ht).some((Pe => ee.map(Ht).some((ee => Pe.includes(ee))))),
          not_icontains: (ee, Pe) => Pe.map(Ht).every((Pe => ee.map(Ht).every((ee => !Pe.includes(ee))))),
          gt: (ee, Pe) => Pe.some((Pe => {
            const Ne = parseFloat(Pe);
            return !isNaN(Ne) && ee.some((ee => Ne > parseFloat(ee)))
          })),
          lt: (ee, Pe) => Pe.some((Pe => {
            const Ne = parseFloat(Pe);
            return !isNaN(Ne) && ee.some((ee => Ne < parseFloat(ee)))
          }))
        },
        dt = new Set(["is_not", "not_icontains", "not_regex"]);

      function Vt(ee, Pe, Ne) {
        return !ee || 0 === ee.length || ee.every((ee => {
          const Me = "person" === ee.type ? Ne : Pe,
            qe = null == Me ? void 0 : Me[ee.key],
            ye = ee.operator || "exact";
          if (xq(qe) || Lq(qe)) return dt.has(ye);
          const Ye = Xt[ye];
          return !!Ye && !xq(ee.value) && !Lq(ee.value) && Ye(lq(ee.value) ? ee.value.map(String) : [String(ee.value)], lq(qe) ? qe.map(String) : [String(qe)])
        }))
      }
      const Ft = vq("[SessionRecording]");

      function St(ee, Pe) {
        return Pe ? ee : "!" + ee
      }

      function Zt(ee, Pe) {
        return ee === Pe || ee !== "!" + Pe && null
      }
      var jt = class {
          constructor(ee, Pe, Ne, Me, qe, ye, Ye) {
            this._instance = ee, this.Y = Pe, this.tt = Ne, this.et = Me, this.qt = qe, this.jt = ye, this.Bt = Ye, this.zt = null, this.Ht = KY
          }
          onRemoteConfig(ee) {
            this.zt = hq(ee.sampleRate) ? ee.sampleRate : null, "any" === ee.triggerMatchType ? (this.Ut = new uY([this.tt, this.Y]), this.Ht = jY) : (this.Ut = new HY([this.tt, this.Y]), this.Ht = KY), this._instance.register_for_session({
              [cy]: ee.triggerMatchType
            }), this.Y.onConfig(ee), this.tt.onConfig(ee), this.et.onConfig(ee, ((ee, Pe) => {
              this.qt("linked_flag_matched", {
                flag: ee,
                variant: Pe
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
            const Pe = this._instance.get_property("$session_recording_remote_config"),
              Ne = null == Pe ? void 0 : Pe.minimumDurationMilliseconds;
            return hq(Ne) ? Ne : null
          }
          checkUrlTriggers(ee, Pe, Ne, Me) {
            this.Y.checkUrlTriggerConditions(Pe, Ne, Me, ee)
          }
          setupEventTriggerListeners(ee, Pe, Ne) {
            if (0 !== this.tt.K.length && mq(this.Wt)) return this.Wt = ee((ee => {
              try {
                this.tt.checkEventTriggerConditions(ee.event, Ne, Pe)
              } catch (ee) {
                Ft.error("Could not activate event trigger", ee)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ee) {
            var Pe;
            const Ne = this.zt;
            var Me, qe;
            if (!hq(Ne)) return null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$session_is_sampled"), void(null === (qe = this._instance.persistence) || void 0 === qe || qe.unregister("$replay_sample_rate"));
            const ye = this._instance.get_property(oy),
              Ye = this._instance.get_property("$replay_sample_rate"),
              te = Zt(ye, ee),
              le = hq(Ye) && Ye !== Ne,
              se = xq(Ye) && ye === ee,
              Qe = le || se || !uq(te),
              xe = Qe ? ht(ee, Ne) : te;
            Qe && (xe ? this.qt("sampled") : Ft.warn(`Sample rate (${Ne}) has determined that this sessionId (${ee}) will not be sent to the server.`)), null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.register({
              $session_is_sampled: St(ee, xe),
              $replay_sample_rate: Lq(Ye) && ye === ee ? null : Ne
            })
          }
          ensureSamplingDecision(ee) {
            if (!hq(this.zt)) return;
            const Pe = this._instance.get_property(oy);
            uq(Zt(Pe, ee)) || this.makeSamplingDecisions(ee)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ee, Pe, Ne, Me, qe;
            null === (ee = this._instance.persistence) || void 0 === ee || ee.unregister("$session_recording_event_trigger_activated_session"), null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.unregister("$session_recording_url_trigger_activated_session"), null === (Ne = this._instance.persistence) || void 0 === Ne || Ne.unregister("$session_is_sampled"), null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$replay_sample_rate"), null === (qe = this._instance.persistence) || void 0 === qe || qe.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ee) {}
          hasPendingTriggers(ee) {
            var Pe;
            return (null === (Pe = this.Ut) || void 0 === Pe ? void 0 : Pe.triggerStatus(ee)) === QY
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
                status: Pe
              } = ee;
              return Pe === QY
            })).map((ee => {
              let {
                label: Pe
              } = ee;
              return Pe
            }))
          }
          stop() {
            var ee;
            null === (ee = this.Wt) || void 0 === ee || ee.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Kt = class {
          constructor(ee, Pe, Ne, Me, qe) {
            this._instance = ee, this.Y = Pe, this.qt = Ne, this.Vt = Me, this.Bt = qe, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ee) {
            ee.triggerGroups && 0 !== ee.triggerGroups.length ? (this.Jt(ee.triggerGroups), this._instance.register_for_session({
              [cy]: "v2_trigger_groups",
              [ay]: ee.triggerGroups.length
            }), this.Y.onConfig(ee)) : Ft.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ee) {
            return function(ee) {
              if (ee.rrwebError) return lY;
              if (!ee.receivedFlags) return YY;
              if (!ee.isRecordingEnabled) return MY;
              if (ee.urlTriggerMatching.urlBlocked) return tY;
              const Pe = ee.triggerGroupMatchers,
                Ne = ee.triggerGroupSamplingResults;
              if (0 === Pe.length) return MY;
              let Me = !1,
                qe = !1;
              for (const ye of Pe) {
                const Pe = ye.triggerStatus(ee.sessionId);
                if ("trigger_activated" === Pe) {
                  const ee = ye.group.id,
                    Pe = Ne.get(ee);
                  xq(Pe) ? Jq.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ee
                  }) : !0 === Pe && (qe = !0)
                } else "trigger_pending" === Pe && (Me = !0)
              }
              return qe ? qY : Me ? YY : MY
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
            let Pe = null;
            for (const Ne of this.Gt)
              if ("trigger_activated" === Ne.triggerStatus(ee)) {
                const ee = Ne.group.minDurationMs;
                hq(ee) && (Lq(Pe) || Pe > ee) && (Pe = ee)
              } return Pe
          }
          checkUrlTriggers(ee, Pe, Ne, Me) {
            this.Y.checkUrlBlocklist(Pe, Ne);
            for (const qe of this.Gt) qe.checkUrlTriggerConditions(Pe, Ne, (Pe => {
              this.Kt(qe, void 0) && (qe.activateTrigger(Pe, ee), this.updateActiveTriggers(ee), this.Bt(Pe))
            }), ee)
          }
          setupEventTriggerListeners(ee, Pe, Ne) {
            return this.Wt = ee((ee => {
              var Ne;
              if (this.Zt) return Ft.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Ne = this.Wt) || void 0 === Ne || Ne.call(this), void(this.Wt = void 0);
              try {
                for (const Ne of this.Gt) Ne.checkEventTriggerConditions(ee.event, (Me => {
                  if (!this.Kt(Ne, ee.properties)) return;
                  const qe = (Ne.group.conditions.events || []).filter((Pe => Pe.name === ee.event)),
                    ye = this._instance.get_property(Gq);
                  qe.some((Pe => !Pe.properties || 0 === Pe.properties.length || Vt(Pe.properties, ee.properties, ye))) && (Ne.activateTrigger(Me, Pe), this.updateActiveTriggers(Pe), this.Bt(Me))
                }), Pe)
              } catch (ee) {
                Ft.error("Could not activate event trigger for trigger groups", ee)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ee) {
            for (const Ne of this.Gt) {
              var Pe;
              const Me = Ne.group,
                qe = Me.id,
                ye = Me.sampleRate,
                Ye = "$posthog_sr_group_sampling_" + qe,
                te = this._instance.get_property(Ye);
              let le = null,
                se = !1,
                Qe = !1,
                xe = !1;
              if (Qq(te)) {
                const Pe = te.sessionId,
                  Ne = te.sampleRate,
                  Me = te.sampled;
                se = "string" == typeof Pe && Pe !== ee, Qe = hq(Ne) && Ne !== ye, le = Pe === ee && hq(Ne) && Ne === ye && uq(Me) ? Me : null
              } else le = te === ee || null, se = "string" == typeof te && te !== ee, xe = te === ee;
              const Re = se || Qe || xe || !uq(le),
                Le = Re ? ht(ee + qe, ye) : le;
              Re && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: qe,
                group_name: Me.name,
                sampleRate: ye,
                isSampled: Le
              }), this.Qt.set(qe, Le), null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.register({
                [Ye]: {
                  sessionId: ee,
                  sampleRate: ye,
                  sampled: Le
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
            var ee, Pe, Ne;
            null === (ee = this._instance.persistence) || void 0 === ee || ee.unregister("$session_is_sampled"), null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.unregister("$replay_sample_rate"), null === (Ne = this._instance.persistence) || void 0 === Ne || Ne.unregister("$session_past_minimum_duration");
            for (const Ye of this.Gt) {
              var Me, qe, ye;
              const ee = Ye.group.id;
              null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$posthog_sr_group_event_trigger_" + ee), null === (qe = this._instance.persistence) || void 0 === qe || qe.unregister("$posthog_sr_group_url_trigger_" + ee), null === (ye = this._instance.persistence) || void 0 === ye || ye.unregister("$posthog_sr_group_sampling_" + ee)
            }
          }
          updateActiveTriggers(ee) {
            const Pe = [];
            for (const Ne of this.Gt) {
              const Me = Ne.group,
                qe = Me.id,
                ye = "trigger_activated" === Ne.triggerStatus(ee),
                Ye = !0 === this.Qt.get(qe);
              ye && Pe.push({
                id: qe,
                name: Me.name,
                matched: !0,
                sampled: Ye
              })
            }
            this._instance.register_for_session({
              [iy]: Pe
            })
          }
          hasPendingTriggers(ee) {
            for (const Pe of this.Gt)
              if ("trigger_pending" === Pe.triggerStatus(ee)) return !0;
            return !1
          }
          getPendingTriggerConditions(ee) {
            return this.Gt.flatMap((Pe => "trigger_pending" !== Pe.triggerStatusNoSideEffects(ee) ? [] : Pe.getPendingTriggerConditions(ee).map((ee => `trigger group "${Pe.group.name}": ${ee}`))))
          }
          stop() {
            var ee;
            null === (ee = this.Wt) || void 0 === ee || ee.call(this), this.Wt = void 0, this.Gt.forEach((ee => ee.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ee, Pe) {
            const Ne = ee.group.conditions.properties;
            return !Ne || 0 === Ne.length || Vt(Ne, Pe, this._instance.get_property(Gq))
          }
          Jt(ee) {
            this.Gt.forEach((ee => ee.stop())), this.Gt = [], this.Qt.clear();
            for (const Pe of ee) {
              const ee = new ZY(this._instance, Pe, ((ee, Ne) => {
                this.qt("linked_flag_matched", {
                  flag: ee,
                  variant: Ne,
                  group_id: Pe.id,
                  group_name: Pe.name
                }), this.Bt()
              }));
              this.Gt.push(ee)
            }
          }
        };
      const zt = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Wt = 1e5,
        kt = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Dt = [],
        Jt = () => !1,
        vt = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        pt = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        At = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        nt = "Accommodation AdministrativeArea Country Place State".split(" "),
        Ut = {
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
            potentialAction: pt,
            publisher: At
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
            item: Dt
          },
          Offer: {
            seller: At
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
            manufacturer: At,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: At,
            areaServed: nt,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Dt
          }
        },
        wt = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Ut.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Ut.Event],
          [At, Ut.Organization],
          [nt, Ut.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Ut.Product]
        ];

      function Et(ee, Pe) {
        return Yq.call(ee, Pe) ? ee[Pe] : void 0
      }

      function Tt(ee) {
        const Pe = typeof ee;
        return Lq(ee) || "string" === Pe || "number" === Pe || "boolean" === Pe
      }

      function ot(ee, Pe) {
        return Pe && function(ee) {
          return Rq(ee) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ee.trim())
        }(ee) ? Pe(ee.trim()) || void 0 : ee
      }

      function gt(ee, Pe) {
        return lq(ee) && ee.every(Tt) ? ee.map((ee => ot(ee, Pe))).filter((ee => !xq(ee))) : Tt(ee) ? ot(ee, Pe) : void 0
      }

      function Gt(ee, Pe) {
        if ("string" != typeof ee) return;
        const Ne = ee.trim(),
          Me = Ne.indexOf("#"),
          qe = 0 > Me ? Ne : Ne.slice(Me + 1);
        if (qe && !(0 > Me && (/^[a-z][a-z\d+.-]*:/i.test(Ne) || Ne.includes("/") || Ne.includes("?")))) try {
          return Pe(qe) ? qe : void 0
        } catch (ee) {
          return
        }
      }

      function rt(ee) {
        if (Yq.call(Ut, ee)) return Ut[ee];
        for (const [Pe, Ne] of wt)
          if (Pe.includes(ee)) return Ne
      }

      function Bt(ee, Pe, Ne) {
        Object.defineProperty(ee, Pe, {
          configurable: !0,
          enumerable: !0,
          value: Ne,
          writable: !0
        })
      }

      function Ct(ee, Pe, Ne, Me) {
        if (lq(ee)) {
          const qe = ee.map((ee => Ct(ee, Pe, Ne, Me))).filter((ee => !xq(ee)));
          return qe.length ? qe : void 0
        }
        return ft(ee, Pe, Ne, Me) || void 0
      }

      function ft(ee, Pe, Ne, Me) {
        if (!Qq(ee) || ! function(ee) {
            return ee.remainingNodes ? (ee.remainingNodes--, !0) : (ee.exceeded = !0, !1)
          }(Ne)) return null;
        const qe = Et(ee, "@type"),
          ye = function(ee) {
            const Pe = new Set,
              Ne = "string" == typeof ee ? [ee] : lq(ee) ? ee : [],
              Me = [];
            for (const qe of Ne) {
              if ("string" != typeof qe) continue;
              const ee = qe.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ee.length && kt.test(ee) && !Pe.has(ee) && (Pe.add(ee), Me.push(ee), 20 === Me.length)) break
            }
            return Me
          }(qe),
          Ye = ye.filter((ee => !!rt(ee) && (!Me || !Me.length || Me.includes(ee)))),
          te = {};
        for (const se of vt) {
          const Me = "@type" === se ? ye.length ? "string" == typeof qe ? ye[0] : ye : void 0 : "@id" === se ? Gt(Et(ee, se), Pe) : gt(Et(ee, se), Ne.maskUrl);
          xq(Me) || Bt(te, se, Me)
        }
        for (const se of Ye) {
          const Me = rt(se);
          for (const qe of Object.keys(Me)) {
            const ye = Et(ee, qe),
              Ye = Me[qe];
            if (!0 === Ye) {
              const ee = gt(ye, Ne.maskUrl);
              xq(ee) || Bt(te, qe, ee)
            } else {
              const ee = Ct(ye, Pe, Ne, Ye);
              xq(ee) || Bt(te, qe, ee)
            }
          }
        }
        const le = Ct(Et(ee, "@graph"), Pe, Ne);
        return xq(le) || Bt(te, "@graph", le), Object.keys(te).length ? te : null
      }

      function It(ee, Pe, Ne) {
        if (!Qq(ee)) return null;
        const qe = Et(ee, "@context");
        if ("string" != typeof qe || !/^https?:\/\/schema\.org\/?$/.test(qe)) return null;
        const ye = ft(ee, Pe, Ne);
        return ye ? Me({
          "@context": "https://schema.org"
        }, ye) : null
      }

      function it(ee) {
        var Pe;
        return "SCRIPT" === ee.nodeName && "application/ld+json" === (null === (Pe = ee.getAttribute("type")) || void 0 === Pe ? void 0 : Pe.trim().toLowerCase())
      }

      function Ot(ee, Pe, Ne) {
        if ("string" == typeof Pe ? ee.classList.contains(Pe) : Pe && Array.from(ee.classList).some((ee => (Pe.lastIndex = 0, Pe.test(ee))))) return !0;
        try {
          return !!Ne && ee.matches(Ne)
        } catch (ee) {
          return !1
        }
      }

      function ct(ee, Pe, Ne) {
        for (let Me = ee; Me;) {
          if (Ot(Me, Pe, Ne)) return !0;
          const ee = Me.parentNode;
          Me = Me.parentElement || (ee && ee.nodeType === ee.DOCUMENT_FRAGMENT_NODE ? ee.host : null)
        }
        return !1
      }

      function bt(ee) {
        return it(ee) ? [ee] : ee.nodeType !== ee.ELEMENT_NODE ? [] : Array.from(ee.querySelectorAll("script")).filter(it)
      }

      function el(ee) {
        return Qq(ee) ? ee.network_timing : ee
      }
      const Pl = vq("[SessionRecording]"),
        Nl = [1, 2, 3, 4, 5, 6, 7, 12],
        Ml = ee => ({
          rrwebMethod: ee,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function ql() {
        var ee;
        return null == qq || null === (ee = qq.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.rrweb
      }

      function yl() {
        var ee;
        return null === (ee = ql()) || void 0 === ee ? void 0 : ee.record
      }

      function Yl(ee) {
        try {
          return JSON.stringify(ee)
        } catch (Pe) {
          if (Pe instanceof RangeError) throw Pe;
          return JSON.stringify(ee, zY())
        }
      }

      function tl(ee) {
        return st(function(ee, Pe) {
          void 0 === Pe && (Pe = {});
          var Ne = function() {
              var ee = 4294967295;
              return {
                p(Pe) {
                  for (var Ne = ee, Me = 0; Pe.length > Me; ++Me) Ne = tt[255 & Ne ^ Pe[Me]] ^ Ne >>> 8;
                  ee = Ne
                },
                d: () => 4294967295 ^ ee
              }
            }(),
            Me = ee.length;
          Ne.p(ee);
          var qe, ye, Ye, te, le = (te = 10 + ((qe = Pe).filename && qe.filename.length + 1 || 0), function(ee, Pe, Ne, Me, qe, ye) {
              var Ye = ee.length,
                te = new JY(Me + Ye + 5 * (1 + Math.floor(Ye / 7e3)) + 8),
                le = te.subarray(Me, te.length - 8),
                se = 0;
              if (!Pe || 8 > Ye)
                for (var Qe = 0; Ye >= Qe; Qe += 65535) {
                  var xe = Qe + 65535;
                  Ye > xe ? se = qt(le, se, ee.subarray(Qe, xe)) : (le[Qe] = ye, se = qt(le, se, ee.subarray(Qe, Ye)))
                } else {
                  for (var Re = Yt[Pe - 1], Le = Re >>> 13, me = 8191 & Re, he = (1 << Ne) - 1, ue = new vY(32768), He = new vY(he + 1), Xe = Math.ceil(Ne / 3), de = 2 * Xe, Ve = function(Pe) {
                      return (ee[Pe] ^ ee[Pe + 1] << Xe ^ ee[Pe + 2] << de) & he
                    }, Fe = new pY(25e3), Se = new vY(288), Ze = new vY(32), je = 0, Ke = 0, ze = (Qe = 0, 0), We = 0, ke = 0; Ye > Qe; ++Qe) {
                    var De = Ve(Qe),
                      Je = 32767 & Qe,
                      ve = He[De];
                    if (ue[Je] = ve, He[De] = Je, Qe >= We) {
                      var pe = Ye - Qe;
                      if ((je > 7e3 || ze > 24576) && pe > 423) {
                        se = yt(ee, le, 0, Fe, Se, Ze, Ke, ze, ke, Qe - ke, se), ze = je = Ke = 0, ke = Qe;
                        for (var Ae = 0; 286 > Ae; ++Ae) Se[Ae] = 0;
                        for (Ae = 0; 30 > Ae; ++Ae) Ze[Ae] = 0
                      }
                      var ne = 2,
                        Ue = 0,
                        we = me,
                        Ee = Je - ve & 32767;
                      if (pe > 2 && De == Ve(Qe - Ee))
                        for (var Te = Math.min(Le, pe) - 1, oe = Math.min(32767, Qe), ge = Math.min(258, pe); oe >= Ee && --we && Je != ve;) {
                          if (ee[Qe + ne] == ee[Qe + ne - Ee]) {
                            for (var Ge = 0; ge > Ge && ee[Qe + Ge] == ee[Qe + Ge - Ee]; ++Ge);
                            if (Ge > ne) {
                              if (ne = Ge, Ue = Ee, Ge > Te) break;
                              var re = Math.min(Ee, Ge - 2),
                                Be = 0;
                              for (Ae = 0; re > Ae; ++Ae) {
                                var Ce = Qe - Ee + Ae + 32768 & 32767,
                                  fe = Ce - ue[Ce] + 32768 & 32767;
                                fe > Be && (Be = fe, ve = Ce)
                              }
                            }
                          }
                          Ee += (Je = ve) - (ve = ue[Je]) + 32768 & 32767
                        }
                      if (Ue) {
                        Fe[ze++] = 268435456 | TY[ne] << 18 | oY[Ue];
                        var Ie = 31 & TY[ne],
                          ie = 31 & oY[Ue];
                        Ke += AY[Ie] + nY[ie], ++Se[257 + Ie], ++Ze[ie], We = Qe + ne, ++je
                      } else Fe[ze++] = ee[Qe], ++Se[ee[Qe]]
                    }
                  }
                  se = yt(ee, le, ye, Fe, Se, Ze, Ke, ze, ke, Qe - ke, se)
                }
              return cY(te, 0, Me + OY(se) + 8)
            }(ye = ee, null == (Ye = Pe).level ? 6 : Ye.level, null == Ye.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(ye.length)))) : 12 + Ye.mem, te, 0, !0)),
            se = le.length;
          return function(ee, Pe) {
            var Ne = Pe.filename;
            if (ee[0] = 31, ee[1] = 139, ee[2] = 8, ee[8] = 2 > Pe.level ? 4 : 9 == Pe.level ? 2 : 0, ee[9] = 3, 0 != Pe.mtime && lt(ee, 4, Math.floor(new Date(Pe.mtime || Date.now()) / 1e3)), Ne) {
              ee[3] = 8;
              for (var Me = 0; Ne.length >= Me; ++Me) ee[Me + 10] = Ne.charCodeAt(Me)
            }
          }(le, Pe), lt(le, se - 8, Ne.d()), lt(le, se - 4, Me), le
        }(function(ee) {
          var Pe = ee.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ee);
          for (var Ne = new JY(ee.length + (ee.length >>> 1)), Me = 0, qe = function(ee) {
              Ne[Me++] = ee
            }, ye = 0; Pe > ye; ++ye) {
            if (Me + 5 > Ne.length) {
              var Ye = new JY(Me + 8 + (Pe - ye << 1));
              Ye.set(Ne), Ne = Ye
            }
            var te = ee.charCodeAt(ye);
            128 > te ? qe(te) : 2048 > te ? (qe(192 | te >>> 6), qe(128 | 63 & te)) : te > 55295 && 57344 > te ? (qe(240 | (te = 65536 + (1047552 & te) | 1023 & ee.charCodeAt(++ye)) >>> 18), qe(128 | te >>> 12 & 63), qe(128 | te >>> 6 & 63), qe(128 | 63 & te)) : (qe(224 | te >>> 12), qe(128 | te >>> 6 & 63), qe(128 | 63 & te))
          }
          return cY(Ne, 0, Me)
        }(Yl(ee))), !0)
      }

      function ll(ee) {
        return sl.apply(this, arguments)
      }

      function sl() {
        return sl = ye((function*(ee) {
          const Pe = yield function(ee) {
            return zq.apply(this, arguments)
          }(Yl(ee), Lt.DEBUG, {
            rethrow: !0
          });
          return st(new Uint8Array(yield Pe.arrayBuffer()), !0)
        })), sl.apply(this, arguments)
      }
      let Ql, xl;
      const Rl = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Ll = !1;

      function ml(ee) {
        var Pe;
        return lq(ee) && 0 === ee.length ? (Ql = null !== (Pe = Ql) && void 0 !== Pe ? Pe : tl([]), Ql) : tl(ee)
      }

      function hl(ee) {
        return ul.apply(this, arguments)
      }

      function ul() {
        return (ul = ye((function*(ee) {
          var Pe;
          return lq(ee) && 0 === ee.length ? Ql || (xl = null !== (Pe = xl) && void 0 !== Pe ? Pe : ll([]).then((ee => (Ql = ee, ee))).catch((ee => {
            throw Ql = void 0, xl = void 0, ee
          })), xl) : ll(ee)
        }))).apply(this, arguments)
      }

      function Hl(ee) {
        return Rl && !Ll && function(ee) {
          return 2 === ee.type || 3 === ee.type && (0 === ee.data.source || 8 === ee.data.source)
        }(ee)
      }

      function Xl(ee) {
        return {
          event: ee,
          size: kY(ee)
        }
      }

      function dl(ee, Pe) {
        return Me(Me({}, ee), {}, {
          data: Pe,
          cv: "2024-10"
        })
      }

      function Vl(ee, Pe) {
        return Me(Me({}, ee), {}, {
          cv: "2024-10",
          data: Me(Me({}, ee.data), Pe)
        })
      }

      function Fl(ee) {
        try {
          if (2 === ee.type) return Xl(dl(ee, tl(ee.data)));
          if (3 === ee.type && 0 === ee.data.source) return Xl(Vl(ee, {
            texts: ml(ee.data.texts),
            attributes: ml(ee.data.attributes),
            removes: ml(ee.data.removes),
            adds: ml(ee.data.adds)
          }));
          if (3 === ee.type && 8 === ee.data.source) return Xl(Vl(ee, {
            adds: ee.data.adds ? tl(ee.data.adds) : void 0,
            removes: ee.data.removes ? tl(ee.data.removes) : void 0
          }))
        } catch (ee) {
          Pl.warn("could not compress event - will use uncompressed event", ee)
        }
        return {
          event: ee,
          size: WY(ee)
        }
      }

      function Sl() {
        return (Sl = ye((function*(ee) {
          try {
            if (2 === ee.type) return Xl(dl(ee, yield ll(ee.data)));
            if (3 === ee.type && 0 === ee.data.source) {
              const [Pe, Ne, Me, qe] = yield Promise.all([hl(ee.data.texts), hl(ee.data.attributes), hl(ee.data.removes), hl(ee.data.adds)]);
              return Xl(Vl(ee, {
                texts: Pe,
                attributes: Ne,
                removes: Me,
                adds: qe
              }))
            }
            if (3 === ee.type && 8 === ee.data.source) {
              const [Pe, Ne] = yield Promise.all([ee.data.adds ? ll(ee.data.adds) : void 0, ee.data.removes ? ll(ee.data.removes) : void 0]);
              return Xl(Vl(ee, {
                adds: Pe,
                removes: Ne
              }))
            }
          } catch (Pe) {
            return (ee => {
              if (!ee || "object" != typeof ee) return !1;
              const Pe = "name" in ee ? String(ee.name) : "";
              return (ee => !(!ee || "object" != typeof ee) && "NotReadableError" === ("name" in ee ? String(ee.name) : ""))(ee) || Pe === Fq
            })(Pe) && (Ll = !0), Pl.warn("could not compress event asynchronously - trying synchronous compression", Pe), Fl(ee)
          }
          return {
            event: ee,
            size: WY(ee)
          }
        }))).apply(this, arguments)
      }

      function Zl(ee, Pe) {
        return 5 === ee.type && ee.data.tag === Pe
      }

      function jl(ee) {
        return Zl(ee, "sessionIdle")
      }

      function Kl(ee) {
        return Zl(ee, "$session_ending")
      }

      function zl(ee) {
        return Zl(ee, "$session_starting")
      }
      var Wl = class {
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
          return Zt(this._instance.get_property(oy), this.sessionId)
        }
        get zt() {
          var ee;
          const Pe = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.sampleRate;
          return hq(Pe) ? Pe : null
        }
        get ie() {
          var ee, Pe;
          return null !== (ee = null === (Pe = this.re) || void 0 === Pe ? void 0 : Pe.getMinimumDuration(this.sessionId)) && void 0 !== ee ? ee : null
        }
        constructor(ee, Pe) {
          this._instance = ee, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ee, Pe, Ne) => {
            var Me, qe, ye, Ye;
            if (!Ne) return;
            if (ee === this.Xt && Pe === this.je) return;
            const te = !Ne.noSessionId && (Ne.activityTimeout || Ne.sessionPastMaximumLength),
              le = this.Xt,
              se = this.je;
            var Qe;
            if (te && this.Vt("$session_ending", {
                currentSessionId: le,
                currentWindowId: se,
                nextSessionId: ee,
                nextWindowId: Pe,
                changeReason: Ne,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Qe = this.Be) || void 0 === Qe ? void 0 : Qe.currentTrackedSize(le)
              }), null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$debug_first_full_snapshot_timestamp"), null === (qe = ql()) || void 0 === qe || null === (ye = qe.resetMaxDepthState) || void 0 === ye || ye.call(qe), this.Vt("$session_id_change", {
                sessionId: ee,
                windowId: Pe,
                changeReason: Ne
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ee && this.je === Pe)) {
              const Pe = this.Xt !== ee && !1 !== this.de;
              this.de = "unknown", this.He(Pe)
            }
            te && this.Vt("$session_starting", {
              previousSessionId: le,
              previousWindowId: se,
              nextSessionId: ee,
              nextWindowId: Pe,
              changeReason: Ne,
              lastActivityTimestamp: this.le
            }), null === (Ye = this.re) || void 0 === Ye || Ye.makeSamplingDecisions(ee)
          }, this.Ue = !1, this.We = () => {
            var ee;
            return (null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ee, Pe;
            if (0 === this.Rt.data.length) return null;
            const Ne = null === (ee = this.Rt.data[0]) || void 0 === ee ? void 0 : ee.timestamp,
              Me = null === (Pe = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Pe ? void 0 : Pe.timestamp;
            return hq(Ne) && hq(Me) ? Me - Ne : null
          }, this.Ge = () => {
            var ee, Pe;
            const Ne = this.ie;
            if (!hq(Ne)) return !1;
            if (null === (ee = null === (Pe = this._instance.config.session_recording) || void 0 === Pe ? void 0 : Pe.strictMinimumDuration) || void 0 === ee || !ee) {
              const ee = this.Qe;
              return hq(ee) && ee >= 0 && Ne > ee
            }
            if (this.We()) return !1;
            const Me = this.Ve();
            return !!Lq(Me) || Ne > Me || (null === (qe = this._instance.persistence) || void 0 === qe || qe.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var qe
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Pq ? void 0 : Pq.visibilityState) && ("visible" === Pq.visibilityState && (this.Je = !0), this.Vt("window " + Pq.visibilityState, {}))
          }, this.Je = null == Pe || Pe;
          const {
            sessionId: Ne,
            windowId: Me,
            sessionStartTimestamp: qe
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Ne, this.je = Me, this._sessionStartTimestamp = qe, this.et = new FY(this._instance), this.Y = new VY(this._instance), this.tt = new SY(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Pl.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new mt(this._instance)
        }
        setDocumentWasEverVisible(ee) {
          ee && (this.Je = !0)
        }
        get ln() {
          var ee, Pe, Ne, Me, qe, ye, Ye, te, le;
          const se = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.masking,
            Qe = {
              maskAllInputs: null === (Pe = this._instance.config.session_recording) || void 0 === Pe ? void 0 : Pe.maskAllInputs,
              maskTextSelector: null === (Ne = this._instance.config.session_recording) || void 0 === Ne ? void 0 : Ne.maskTextSelector,
              blockSelector: null === (Me = this._instance.config.session_recording) || void 0 === Me ? void 0 : Me.blockSelector,
              maskAllElementAttributes: null === (qe = this._instance.config.session_recording) || void 0 === qe ? void 0 : qe.maskAllElementAttributes
            },
            xe = null !== (ye = null == Qe ? void 0 : Qe.maskAllInputs) && void 0 !== ye ? ye : null == se ? void 0 : se.maskAllInputs,
            Re = null !== (Ye = null == Qe ? void 0 : Qe.maskTextSelector) && void 0 !== Ye ? Ye : null == se ? void 0 : se.maskTextSelector,
            Le = null !== (te = null == Qe ? void 0 : Qe.blockSelector) && void 0 !== te ? te : null == se ? void 0 : se.blockSelector,
            me = null !== (le = null == Qe ? void 0 : Qe.maskAllElementAttributes) && void 0 !== le ? le : null == se ? void 0 : se.maskAllElementAttributes;
          return xq(xe) && xq(Re) && xq(Le) && xq(me) ? void 0 : {
            maskAllInputs: null == xe || xe,
            maskTextSelector: Re,
            blockSelector: Le,
            maskAllElementAttributes: me
          }
        }
        un() {
          var ee;
          if (this.xe) return;
          const Pe = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.masking;
          if (mq(Pe)) return;
          const Ne = this._instance.config.session_recording,
            Me = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ee => {
              const Me = null == Ne ? void 0 : Ne[ee],
                qe = Pe[ee];
              return !xq(Me) && Me !== qe
            }));
          0 !== Me.length && (this.xe = !0, Pl.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Me.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Ne ? void 0 : Ne.maskAllInputs,
              maskTextSelector: null == Ne ? void 0 : Ne.maskTextSelector,
              blockSelector: null == Ne ? void 0 : Ne.blockSelector,
              maskAllElementAttributes: null == Ne ? void 0 : Ne.maskAllElementAttributes
            },
            project: Pe
          }))
        }
        get cn() {
          var ee;
          return Xq(null === (ee = this._instance.config.session_recording.canvasCapture) || void 0 === ee ? void 0 : ee.resolutionScale, .1, 1, vq("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ee, Pe, Ne, Me, qe, ye, Ye;
          const te = this._instance.config.session_recording.captureCanvas,
            le = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.canvasRecording,
            se = null !== (Pe = null !== (Ne = null == te ? void 0 : te.recordCanvas) && void 0 !== Ne ? Ne : null == le ? void 0 : le.enabled) && void 0 !== Pe && Pe,
            Qe = null !== (Me = null !== (qe = null == te ? void 0 : te.canvasFps) && void 0 !== qe ? qe : null == le ? void 0 : le.fps) && void 0 !== Me ? Me : 4;
          let xe = null !== (ye = null !== (Ye = null == te ? void 0 : te.canvasQuality) && void 0 !== Ye ? Ye : null == le ? void 0 : le.quality) && void 0 !== ye ? ye : .4;
          if ("string" == typeof xe) {
            const ee = parseFloat(xe);
            xe = isNaN(ee) ? .4 : ee
          }
          return {
            enabled: se,
            fps: Xq(Qe, 0, 12, vq("canvas recording fps"), 4),
            quality: Xq(xe, 0, 1, vq("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ee;
          const Pe = !!(null === (ee = this.ne) || void 0 === ee ? void 0 : ee.consoleLogRecordingEnabled),
            Ne = this._instance.config.enable_recording_console_log;
          return null != Ne ? Ne : Pe
        }
        get Ex() {
          var ee, Pe, Ne;
          const Me = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.networkPayloadCapture,
            qe = {
              recordHeaders: null === (Pe = this._instance.config.session_recording) || void 0 === Pe ? void 0 : Pe.recordHeaders,
              recordBody: null === (Ne = this._instance.config.session_recording) || void 0 === Ne ? void 0 : Ne.recordBody
            },
            ye = (null == qe ? void 0 : qe.recordHeaders) || (null == Me ? void 0 : Me.recordHeaders),
            Ye = (null == qe ? void 0 : qe.recordBody) || (null == Me ? void 0 : Me.recordBody),
            te = el(this._instance.config.capture_performance),
            le = el(null == Me ? void 0 : Me.capturePerformance),
            se = !!(uq(te) ? te : le);
          return ye || Ye || se ? {
            recordHeaders: ye,
            recordBody: Ye,
            recordPerformance: se
          } : void 0
        }
        vn() {
          var ee, Pe;
          const Ne = [],
            qe = null === (ee = qq.__PosthogExtensions__) || void 0 === ee || null === (ee = ee.rrwebPlugins) || void 0 === ee ? void 0 : ee.getRecordConsolePlugin;
          qe && this.hn && Ne.push(qe());
          const ye = null === (Pe = qq.__PosthogExtensions__) || void 0 === Pe || null === (Pe = Pe.rrwebPlugins) || void 0 === Pe ? void 0 : Pe.getRecordNetworkPlugin;
          if (this.Ex && sq(ye))
            if (!nq.includes(Nq.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ee = sq(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Ne.push(ye(Me(Me({}, ((ee, Pe, Ne) => {
                const qe = {
                    payloadSizeLimitBytes: bq.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...bq.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Pe.payloadHostDenyList || [], ...bq.payloadHostDenyList]
                  },
                  ye = !1 !== ee.session_recording.recordHeaders && Pe.recordHeaders,
                  Ye = !1 !== ee.session_recording.recordBody && Pe.recordBody,
                  te = !1 !== ee.capture_performance && Pe.recordPerformance,
                  le = (ee => {
                    const Pe = aq(ee);
                    return ee => ((null == ee ? void 0 : ee.requestBody) && (ee.requestBody = yy(ee.requestBody, ee.requestHeaders, Pe, "Request")), (null == ee ? void 0 : ee.responseBody) && (ee.responseBody = yy(ee.responseBody, ee.responseHeaders, Pe, "Response")), ee)
                  })(qe),
                  se = Pe => {
                    return le(((ee, Pe, Ne) => {
                      var Me;
                      if (null == Ne ? void 0 : Ne(ee.name)) return;
                      const qe = Uq(ee.name);
                      let ye = 0 === Pe.indexOf("http") ? null === (Me = Uq(Pe)) || void 0 === Me ? void 0 : Me.pathname : Pe;
                      "/" === ye && (ye = "");
                      const Ye = null == qe ? void 0 : qe.pathname.replace(ye || "", "");
                      return qe && Ye && qy.some((ee => 0 === Ye.indexOf(ee))) ? void 0 : ee
                    })((My((Me = Pe).requestHeaders), My(Me.responseHeaders), Me), ee.api_host, Ne));
                    var Me
                  },
                  Qe = sq(ee.session_recording.maskNetworkRequestFn);
                return Qe && sq(ee.session_recording.maskCapturedNetworkRequestFn) ? Jq.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Qe && (ee.session_recording.maskCapturedNetworkRequestFn = Pe => {
                  const Ne = ee.session_recording.maskNetworkRequestFn({
                    url: Pe.name
                  });
                  return !Ne && Pe.isInitial ? Ne : Me(Me({}, Pe), {}, {
                    name: null == Ne ? void 0 : Ne.url
                  })
                }), qe.maskRequestFn = sq(ee.session_recording.maskCapturedNetworkRequestFn) ? Pe => {
                  var Ne, Me;
                  const qe = se(Pe);
                  if (!qe) return;
                  const ye = qe.isInitial ? {
                      name: "",
                      entryType: qe.entryType,
                      startTime: qe.startTime,
                      duration: qe.duration,
                      endTime: qe.endTime,
                      timeOrigin: qe.timeOrigin,
                      timestamp: qe.timestamp,
                      isInitial: !0
                    } : void 0,
                    Ye = null === (Ne = (Me = ee.session_recording).maskCapturedNetworkRequestFn) || void 0 === Ne ? void 0 : Ne.call(Me, qe);
                  return mq(Ye) && ye ? (ty.add(ye), ye) : null != Ye ? Ye : void 0
                } : ee => function(ee) {
                  if (!xq(ee)) return ee.requestBody = Yy(ee.requestBody, "Request"), ee.responseBody = Yy(ee.responseBody, "Response"), ee
                }(se(ee)), Me(Me(Me({}, bq), qe), {}, {
                  recordHeaders: ye,
                  recordBody: Ye,
                  recordPerformance: te,
                  recordInitialRequests: te,
                  streamNetworkBody: !0 === ee.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Ex, ee)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Pl.info("NetworkCapture not started because we are on localhost.");
          return Ne
        }
        pn(ee) {
          return this._instance.config.disable_capture_url_hashes ? Vq(ee) : ee
        }
        mn(ee) {
          const Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Vq(ee) : this.pn(ee),
            Ne = this._instance.config.mask_personal_data_properties ? [...zt, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ee, Pe) {
            if (!ee || !Pe || !Pe.length) return ee;
            const Ne = ee.split("#"),
              Me = Ne[1],
              qe = (Ne[0] || "").split("?"),
              ye = qe[1],
              Ye = qe[0],
              te = (ye || "").split("&"),
              le = [];
            for (let Qe = 0; te.length > Qe; Qe++) {
              const ee = te[Qe].split("=");
              lq(ee) && (Pe.includes(ee[0]) ? le.push(ee[0] + "=<masked>") : le.push(te[Qe]))
            }
            let se = Ye;
            return null != ye && (se += "?" + le.join("&")), null != Me && (se += "#" + Me), se
          }(Pe, Ne))
        }
        gn(ee) {
          const Pe = this._instance.config.session_recording;
          if (Pe.maskCapturedNetworkRequestFn) {
            var Ne;
            const Me = Pe.maskCapturedNetworkRequestFn({
              name: ee
            });
            return null !== (Ne = null == Me ? void 0 : Me.name) && void 0 !== Ne ? Ne : null == Me ? void 0 : Me.url
          }
          if (Pe.maskNetworkRequestFn) {
            const Ne = Pe.maskNetworkRequestFn({
              url: ee
            });
            return null == Ne ? void 0 : Ne.url
          }
          return ee
        }
        yn(ee) {
          try {
            return ee.rrwebMethod(), !0
          } catch (Pe) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ee.enqueuedAt || Date.now(),
              attempt: ee.attempt + 1,
              rrwebMethod: ee.rrwebMethod
            }) : Pl.warn("could not emit queued rrweb event.", Pe, ee), !1
          }
        }
        Vt(ee, Pe) {
          return this.yn(Ml((() => yl().addCustomEvent(ee, Pe))))
        }
        bn() {
          var ee;
          return this.ae && !0 === (null === (ee = this._instance.config.session_recording) || void 0 === ee ? void 0 : ee.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ee) {
          if (!this.bn()) return !1;
          try {
            const Pe = yl();
            return !!Pe && (Pe.addCustomEvent("$json_ld", ee), this.bn())
          } catch (ee) {
            return !1
          }
        }
        kn() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Pe;
            return null === (Pe = this._n) || void 0 === Pe ? void 0 : Pe.scan(ee)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !bM) return;
            const ee = new URL(bM.location.href),
              Pe = this.mn(ee.origin + ee.pathname + ee.search);
            this.xn !== Pe && (this.xn = Pe, this.Vt("$url_changed", {
              href: Pe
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
          return this.yn(Ml((() => yl().takeFullSnapshot())))
        }
        get In() {
          var ee, Pe, Ne;
          if ((null === (ee = this.re) || void 0 === ee ? void 0 : ee.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Me;
            const ee = null === (Me = this._instance.config.session_recording) || void 0 === Me ? void 0 : Me.trigger_pending_buffer_interval_millis;
            return hq(ee) && Number.isFinite(ee) && ee >= 1e3 && 36e5 >= ee ? ee : 6e4
          }
          return null !== (Pe = null === (Ne = this._instance.config.session_recording) || void 0 === Ne ? void 0 : Ne.full_snapshot_interval_millis) && void 0 !== Pe ? Pe : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ee = this._n) || void 0 === ee || ee.scan(), clearInterval(this.Tn), Pl.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ee;
          this.Y.urlBlocked && (null === (ee = this._n) || void 0 === ee || ee.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Pl.info("recording resumed"))
        }
        $n(ee, Pe) {
          var Ne;
          if ("event" === ee && this.Rn(), !this.ue && (null === (Ne = this.re) || void 0 === Ne ? void 0 : Ne.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Me, qe;
              const Ne = "url" === ee ? gy : Gy;
              null === (Me = this._instance.persistence) || void 0 === Me || Me.register({
                [Ne]: this.sessionId
              }), null === (qe = this.re) || void 0 === qe || qe.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ee + "_trigger_matched", {
                ["url" === ee ? "matchedUrl" : "matchedEvent"]: Pe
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
          let Pe;
          try {
            Pe = Qq(ee) ? ee : JSON.parse(ee)
          } catch (ee) {
            return void Pl.warn("persisted remote config for session recording is invalid and will be ignored", ee)
          }
          if (!this.isStarted && !this.Ue) {
            var Ne;
            const Me = null !== (Ne = Pe.cache_timestamp) && void 0 !== Ne ? Ne : Date.now();
            if (Date.now() - Me > 36e5) return void Pl.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Me,
              persistedConfig: ee
            })
          }
          return Pe
        }
        On(ee, Pe, Ne) {
          this._instance.get_property(ee) && (Pe(), Ne())
        }
        start(ee) {
          var Pe, Ne;
          const Me = this.ne;
          if (!Me) return void Pl.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ee = !1 !== this.de && !this.we;
            this.Ke(ee ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ee, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: qe,
            windowId: ye,
            sessionStartTimestamp: Ye
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = qe, this.je = ye, this._sessionStartTimestamp = Ye, this.Ln(), null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.unregister("$debug_first_full_snapshot_timestamp"), (null == Me ? void 0 : Me.endpoint) && (this.oe = null == Me ? void 0 : Me.endpoint), this.re = 2 === (null == Me ? void 0 : Me.version) && (null == Me ? void 0 : Me.triggerGroups) && Me.triggerGroups.length > 0 ? new Kt(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new jt(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Me), null === (Ne = this.Wt) || void 0 === Ne || Ne.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ee, Pe) => this.$n(ee, Pe))), this.On(Uy, (() => {
            this.overrideSampling()
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(Uy)
          })), this.On(wy, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(wy)
          })), this.On(Ty, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(Ty)
          })), this.On(Ey, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(Ey)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Aq(bM, "beforeunload", this.Ze), Aq(bM, "pagehide", this.en), Aq(bM, "offline", this.nn), Aq(bM, "online", this.rn), Aq(Pq, "visibilitychange", this.sn), !this.De && sq(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && sq(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ee, Pe, Ne) => {
              var Me;
              null === (Me = this.Ne) || void 0 === Me || Me.call(this), this.Ne = void 0, this.qe(ee, Pe, Ne)
            }))
          })) : sq(this.Yt.on) || Pl.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), mq(this.Le) && (this.Le = this._instance.on("eventCaptured", (ee => {
            try {
              if ("$pageview" === ee.event) {
                const Pe = (null == ee ? void 0 : ee.properties.$current_url) ? this.mn(ee.properties.$current_url) : "";
                if (!Pe) return;
                this.Vt("$pageview", {
                  href: Pe
                })
              }
            } catch (ee) {
              Pl.error("Could not add $pageview to rrweb session", ee)
            }
          }))), "active" === this.status && this.qt(ee || "recording_initialized"))
        }
        Fn() {
          var ee, Pe, Ne, Me, qe, ye;
          null == bM || bM.removeEventListener("beforeunload", this.Ze), null == bM || bM.removeEventListener("pagehide", this.en), null == bM || bM.removeEventListener("offline", this.nn), null == bM || bM.removeEventListener("online", this.rn), null == Pq || Pq.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ee = this.Le) || void 0 === ee || ee.call(this), this.Le = void 0, null === (Pe = this.Wt) || void 0 === Pe || Pe.call(this), this.Wt = void 0, null === (Ne = this.De) || void 0 === Ne || Ne.call(this), this.De = void 0, null === (Me = this.Fe) || void 0 === Me || Me.call(this), this.Fe = void 0, null === (qe = this.Ne) || void 0 === qe || qe.call(this), this.Ne = void 0, null === (ye = this.re) || void 0 === ye || ye.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ee, Pe;
          null === (ee = this.Bn) || void 0 === ee || ee.stop(), this.ce = [], null === (Pe = this._n) || void 0 === Pe || Pe.stop(), this._n = void 0, this.ae = !1;
          try {
            var Ne;
            null === (Ne = this.se) || void 0 === Ne || Ne.call(this)
          } catch (ee) {
            Pl.warn("could not stop rrweb", ee)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ee = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ee === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Pl.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Pl.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Pl.info("stopped")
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
            var Pe, Ne;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Pe = ql()) || void 0 === Pe || null === (Ne = Pe.resetSnapshotCostState) || void 0 === Ne || Ne.call(Pe), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ee ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ee) {
          let {
            preserveLogDedup: Pe = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !xq(ee), this.Hn = ee, xq(ee)) return void(Pe || (this.Vn = void 0));
          if (this.Ue) return;
          const Ne = `${this.sessionId}:${ee}`;
          Ne !== this.Vn && (this.Vn = Ne, Pl.info(`holding buffer: ${ee}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ee = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ee && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Pl.info("discarded")
        }
        Qn(ee, Pe, Ne, Me, qe) {
          if (-1 === Ne) return this.me += 1, void Pl.warn("could not stringify event - dropping it to keep the rest of the recording");
          const ye = {
            $snapshot_bytes: Ne,
            $snapshot_data: Pe,
            $session_id: Me,
            $window_id: qe
          };
          "disabled" !== this.status ? (this.Zn(ee, Me), this.Jn(ye)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ee) {
            this.Se || (this.Se = !0, Pl.error("could not track full snapshot cost", ee))
          }
        }
        Xn() {
          var ee, Pe;
          const Ne = null === (ee = ql()) || void 0 === ee || null === (Pe = ee.getLastSnapshotCost) || void 0 === Pe ? void 0 : Pe.call(ee);
          Ne && Ne !== this.Wn && (this.Wn = Ne, 500 > Ne.durationMs || Pl.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Ne.durationMs),
            stylesheetMs: Math.round(Ne.stylesheetMs),
            nodeCount: Ne.nodeCount,
            cssRuleCount: Ne.cssRuleCount,
            nonDeferrableCssRuleCount: Ne.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Ne.deferredStylesheetCount
          }))
        }
        Zn(ee, Pe) {
          2 !== ee.type ? 3 === ee.type && (xq(this.Te) || this.Te === Pe || this.Re === Pe || (this.Re = Pe, Pl.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Pe
          }), this.jt())) : this.Te = Pe
        }
        Yn(ee) {
          ee.counted && ee.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ee.counted = !1, this.Ae = this.Ae.filter((Pe => Pe !== ee))
        }
        ti(ee, Pe, Ne) {
          ee.processed || ee.generation !== this.Oe || (ee.processed = !0, this.Qn(ee.event, Pe, Ne, ee.targetSessionId, ee.targetWindowId))
        }
        ei(ee) {
          try {
            let Pe, Ne = ee.event;
            if (ee.compressionEnabled) try {
              ({
                event: Ne,
                size: Pe
              } = Fl(ee.event))
            } catch (ee) {
              Pl.warn("could not process queued compression event - will use uncompressed event", ee)
            }
            xq(Pe) && (Pe = WY(ee.event));
            try {
              this.ti(ee, Ne, Pe)
            } catch (ee) {
              Pl.warn("could not capture queued compression event", ee)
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
              Pl.warn("could not drain queued compression event", ee)
            }
          }))
        }
        ni(ee, Pe, Ne, Me) {
          var qe = this;
          const Ye = {
            event: ee,
            compressionEnabled: Pe,
            targetSessionId: Ne,
            targetWindowId: Me,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Ye), this.$e += 1;
          const te = (le = ye((function*() {
            try {
              if (Ye.processed) return;
              let Ne, Me;
              try {
                const qe = Pe ? Hl(ee) ? yield function(ee) {
                  return Sl.apply(this, arguments)
                }(ee): Fl(ee): {
                  event: ee,
                  size: WY(ee)
                };
                Ne = qe.event, Me = qe.size
              } catch (Pe) {
                Pl.warn("could not process queued compression event - will use uncompressed event", Pe), Ne = ee, Me = WY(ee)
              }
              qe.ti(Ye, Ne, Me)
            } finally {
              qe.Yn(Ye)
            }
          })), function() {
            return le.apply(this, arguments)
          });
          var le;
          this.jn = this.jn ? this.jn.catch((() => {})).then(te) : te()
        }
        onRRwebEmit(ee) {
          var Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ee || !Qq(ee)) return;
          if (4 === ee.type) {
            const Pe = this.mn(ee.data.href);
            if (this.xn = Pe, !Pe) return;
            ee.data.href = Pe
          } else this.Sn();
          if (null === (Pe = this.re) || void 0 === Pe || Pe.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ee, Pe) => this.$n(ee, Pe))), this.Y.urlBlocked && (5 !== (Qe = ee).type || "recording paused" !== Qe.data.tag)) return;
          2 === ee.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (xe = this.Bn) || void 0 === xe || xe.reset(), null === (Re = this._instance.persistence) || void 0 === Re || Re.register_once({
            $debug_first_full_snapshot_timestamp: ee.timestamp
          }, void 0));
          const Le = 2 === ee.type && (null === (Ne = this.re) || void 0 === Ne ? void 0 : Ne.hasPendingTriggers(this.sessionId));
          Le && this.ii();
          const me = this.Bn ? this.Bn.throttleMutations(ee) : ee;
          if (!me) return void(!0 === this.de && this.he++);
          const he = function(ee) {
              const Pe = ee;
              if (Pe && Qq(Pe) && 6 === Pe.type && Qq(Pe.data) && "rrweb/console@1" === Pe.data.plugin) {
                Pe.data.payload.payload.length > 10 && (Pe.data.payload.payload = Pe.data.payload.payload.slice(0, 10), Pe.data.payload.payload.push("...[truncated]"));
                const Ne = [];
                for (let ee = 0; Pe.data.payload.payload.length > ee; ee++) Ne.push(Pe.data.payload.payload[ee] && Pe.data.payload.payload[ee].length > 2e3 ? Pe.data.payload.payload[ee].slice(0, 2e3) + "...[truncated]" : Pe.data.payload.payload[ee]);
                return Pe.data.payload.payload = Ne, ee
              }
              return ee
            }(me),
            ue = function(ee) {
              return Kl(ee) ? ee.data.payload : null
            }(he),
            He = function(ee) {
              return zl(ee) ? ee.data.payload : null
            }(he),
            Xe = function(ee) {
              return jl(ee) ? ee.data.payload : null
            }(he);
          ue || He ? (null == ue ? void 0 : ue.lastActivityTimestamp) && (he.timestamp = ue.lastActivityTimestamp) : (null == Xe ? void 0 : Xe.sessionId) || this.ri(he);
          const de = null !== (Me = null !== (qe = null !== (ye = null == ue ? void 0 : ue.currentSessionId) && void 0 !== ye ? ye : null == He ? void 0 : He.nextSessionId) && void 0 !== qe ? qe : null == Xe ? void 0 : Xe.sessionId) && void 0 !== Me ? Me : this.Xt,
            Ve = null !== (Ye = null !== (te = null !== (le = null == ue ? void 0 : ue.currentWindowId) && void 0 !== le ? le : null == He ? void 0 : He.nextWindowId) && void 0 !== te ? te : null == Xe ? void 0 : Xe.windowId) && void 0 !== Ye ? Ye : this.je;
          if (!0 === this.de && ! function(ee) {
              return jl(ee) || Kl(ee) || zl(ee)
            }(he)) return void(function(ee) {
            return 2 === ee.type || 4 === ee.type || 3 === ee.type && 9 !== ee.data.source
          }(he) && this.he++);
          2 === he.type && (this.he = 0), Xe && (he.timestamp = Xe.lastActivityTimestamp + Xe.threshold);
          const Fe = this.ae;
          this.ae = !0, Le ? this.kn(!0) : Fe || this.kn();
          const Se = null === (se = this._instance.config.session_recording.compress_events) || void 0 === se || se;
          if (5 === he.type && "$json_ld" === he.data.tag) {
            let Pe;
            try {
              Pe = bM ? this.mn(bM.location.href) : void 0
            } catch (ee) {}
            he.data.href = Pe
          }
          if (this.$e > 0 || Se && Hl(he)) return void this.ni(he, Se, de, Ve);
          const {
            event: Ze,
            size: je
          } = Se ? Fl(he) : {
            event: he,
            size: WY(he)
          };
          this.Qn(he, Ze, je, de, Ve)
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
          }) : MY
        }
        log(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Ne;
          null === (Ne = this._instance.sessionRecording) || void 0 === Ne || Ne.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Pe,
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
            const Pe = null == bM || null === (ee = bM.location) || void 0 === ee ? void 0 : ee.href;
            if (!Pe) return;
            const Ne = this.mn(Pe);
            if (!Ne) return;
            return new URL(Ne).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ee => 5 === (null == ee ? void 0 : ee.type) && !Kl(ee) && !zl(ee)))
        }
        li() {
          var ee, Pe;
          return null !== (ee = null === (Pe = this.re) || void 0 === Pe ? void 0 : Pe.getPendingTriggerConditions(this.sessionId)) && void 0 !== ee ? ee : []
        }
        ui(ee) {
          if ("buffering" !== ee) return xq(this.ci) || this._instance.register_for_session({
            [Oy]: []
          }), void(this.ci = void 0);
          const Pe = this.li();
          if (0 === Pe.length) return xq(this.ci) || this._instance.register_for_session({
            [Oy]: []
          }), void(this.ci = void 0);
          const Ne = Pe.join(", "),
            Me = `${this.sessionId}:${Ne}`;
          Me !== this.ci && (this.ci = Me, this._instance.register_for_session({
            [Oy]: Pe
          }), Pl.info(`buffering: ${Ne}`))
        }
        di() {
          var ee;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.hi) && Rt.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Rt.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ee = Rt.Dt(this.an);
          Rt.Pt(this.an), Qq(ee) && lq(ee.data) && 0 !== ee.data.length && lq(ee.sizes) && ee.sizes.length === ee.data.length && hq(ee.size) && ee.sessionId === this.Xt && ee.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ee))
        }
        Ye() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Pe;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ee && this.fi(), this.Rt);
          const Ne = this.Rt;
          null === (Pe = this.re) || void 0 === Pe || Pe.ensureSamplingDecision(this.sessionId);
          const qe = this.Ge(),
            ye = this.status;
          if (this.ui(ye), "buffering" === ye || "paused" === ye || "disabled" === ye || qe) return !ee || "active" !== ye && "sampled" !== ye || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Ne) return this.Rt;
          if (Ne.data.length > 0) {
            var Ye;
            const ee = this.oi();
            DY(Ne).forEach((Pe => {
              try {
                var Ne;
                null === (Ne = this.Be) || void 0 === Ne || Ne.trackSize(Pe.sessionId, Pe.size), this.mi(Me(Me(Me(Me({
                  $snapshot_bytes: Pe.size,
                  $snapshot_data: Pe.data,
                  $session_id: Pe.sessionId,
                  $window_id: Pe.windowId,
                  $lib: Lt.LIB_NAME,
                  $lib_version: Lt.LIB_VERSION,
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
                Pl.warn("could not capture snapshot chunk - skipping it", ee)
              }
            })), xq(this.pi) || (Rt.Pt(this.an), this.pi = void 0), null === (Ye = this.re) || void 0 === Ye || Ye.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ee) {
          var Pe;
          const Ne = 2 + ((null === (Pe = this.Rt) || void 0 === Pe ? void 0 : Pe.data.length) || 0),
            Me = ee.$session_id,
            qe = this.Rt.sessionId !== Me;
          if (qe || !0 !== this.de && !this.ge && this.Rt.size + ee.$snapshot_bytes + Ne > 943718.4) {
            const Pe = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Pe) return;
            qe && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Me, this.Rt.windowId = ee.$window_id
          }
          this.ge && (this.be || this.Rt.size + ee.$snapshot_bytes + Ne > 943718.4) ? this.be = !0 : (this.Rt.size += ee.$snapshot_bytes, this.Rt.data.push(ee.$snapshot_data), this.Rt.sizes.push(ee.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var ee, Pe;
          const Ne = null === (ee = this.Rt) || void 0 === ee ? void 0 : ee.data[(null === (Pe = this.Rt) || void 0 === Pe ? void 0 : Pe.data.length) - 1];
          return Ne ? Ne.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ee = -1;
          for (let Pe = this.Rt.data.length - 1; Pe >= 0; Pe--)
            if (4 === this.Rt.data[Pe].type) {
              ee = Pe;
              break
            } return 0 > ee ? this.tn() : (this.Rt.data = this.Rt.data.slice(ee), this.Rt.sizes = this.Rt.sizes.slice(ee), this.Rt.size = this.Rt.sizes.reduce(((ee, Pe) => ee + Pe), 0), this.Rt)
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
        qt(ee, Pe) {
          this._instance.register_for_session({
            [NY]: ee
          }), Pl.info(ee.replace("_", " "), Pe), "session_id_changed" !== ee && this.Vt("$recording_started", Me({
            reason: ee
          }, Pe))
        }
        gi(ee) {
          var Pe;
          return 3 === ee.type && -1 !== Nl.indexOf(null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.source)
        }
        ri(ee) {
          const Pe = this.gi(ee);
          Pe || !0 === this.de || ee.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ee.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Ne,
            sessionId: Me
          } = this.Yt.checkAndGetSessionAndWindowId(!Pe, ee.timestamp);
          let qe = !1;
          if (Pe && (this.le = ee.timestamp, this.de)) {
            const Pe = "unknown" === this.de;
            this.de = !1, Pe || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ee.type
            }), qe = !0)
          }
          const ye = this.Xt !== Me,
            Ye = this.je !== Ne;
          if (this.je = Ne, this.Xt = Me, ye || Ye) {
            const ee = ye && !1 !== this.de;
            ee && (this.de = "unknown"), this.He(ee)
          } else if (Pe && this.Rn(), qe) {
            var te;
            const ee = ["sampled", "active"].includes(this.status) || (null === (te = this.re) || void 0 === te ? void 0 : te.hasPendingTriggers(this.sessionId));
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
            [eY]: this.yi,
            [PY]: this._e
          }
        }
        get yi() {
          var ee, Pe, Ne;
          return !!this.se && (null === (ee = null === (Pe = yl()) || void 0 === Pe || null === (Ne = Pe.isRecording) || void 0 === Ne ? void 0 : Ne.call(Pe)) || void 0 === ee || ee)
        }
        Dn() {
          var ee;
          if (this.se) return;
          this._e = !0;
          const Pe = {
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
            Ne = this._instance.config.session_recording;
          for (const [Qe, xe] of Object.entries(Ne || {}))
            if (Qe in Pe)
              if ("maskInputOptions" === Qe) Pe.maskInputOptions = Me({
                password: !0
              }, xe);
              else if ("sampling" === Qe) {
            const ee = null != xe ? xe : {},
              Ne = {};
            xq(ee.mousemove) || (Ne.mousemove = ee.mousemove), xq(ee.mouseInteraction) || (Ne.mouseInteraction = ee.mouseInteraction), Pe.sampling = Ne
          } else Pe[Qe] = xe;
          var qe, ye, Ye, te;
          !0 === (null == Ne ? void 0 : Ne.captureJsonLd) && !0 !== Pe.slimDOMOptions && "all" !== Pe.slimDOMOptions && (Pe.slimDOMOptions = Me(Me({}, Pe.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Pe.recordCanvas = !0, Pe.sampling = Me(Me({}, Pe.sampling), {}, {
            canvas: this.dn.fps
          }), Pe.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Pe.canvasResolutionScale = this.cn, Pe.canvasMasking = {
            configured: () => {
              var ee;
              return sq(null === (ee = this._instance.config.session_recording) || void 0 === ee || null === (ee = ee.canvasCapture) || void 0 === ee ? void 0 : ee.maskRegionsFn)
            },
            regionsFn: ee => {
              var Pe;
              const Ne = null === (Pe = this._instance.config.session_recording) || void 0 === Pe || null === (Pe = Pe.canvasCapture) || void 0 === Pe ? void 0 : Pe.maskRegionsFn;
              if (sq(Ne)) try {
                var Me;
                return null !== (Me = Ne(ee)) && void 0 !== Me ? Me : null
              } catch (ee) {
                return this.Ie || (this.Ie = !0, Pl.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ee)), null
              }
            }
          }), this.ln && (Pe.maskAllInputs = null === (qe = this.ln.maskAllInputs) || void 0 === qe || qe, Pe.maskTextSelector = null !== (ye = this.ln.maskTextSelector) && void 0 !== ye ? ye : void 0, Pe.blockSelector = null !== (Ye = this.ln.blockSelector) && void 0 !== Ye ? Ye : void 0, Pe.maskAllElementAttributes = null !== (te = this.ln.maskAllElementAttributes) && void 0 !== te && te), Pe.maskAllElementAttributes && Pe.maskAttributeFn && (Pe.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Pl.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const le = yl();
          if (!le) return void Pl.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ee = this.Bn) && void 0 !== ee ? ee : new Qt(le, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ee, Pe) => {
              const Ne = `Too many mutations on node '${ee}'. Rate limiting. This could be due to SVG animations or something similar`;
              Pl.info(Ne, {
                node: Pe
              }), this.log("[SessionRecording] " + Ne, "warn")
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
          const se = this.vn();
          if (this.se = le(Me(Me({
              emit: ee => {
                this.onRRwebEmit(ee)
              },
              plugins: se,
              errorHandler: (ee, Pe) => "rrweb" === Pe && (this.Me || (this.Me = !0, Pl.error("rrweb internal error - recording will continue but may be incomplete", ee)), !0)
            }, Pe), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Pl.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Ne ? void 0 : Ne.captureJsonLd) && Pq && (null == bM ? void 0 : bM.MutationObserver) && !this._n && (this._n = function(ee, Pe, Ne) {
            const Me = new WeakMap,
              qe = Ne.getCaptureState || (() => !0);
            let ye = Wt;
            const Ye = function(ee, Pe) {
                const Ne = Pe.attributeFilter;
                return Pe.maskAllElementAttributes || Pe.maskAttributeFn || (null == Ne ? void 0 : Ne.length) && !Ne.includes("id") ? Jt : Ne => {
                  const Me = ee.getElementById(Ne);
                  return !!Me && "SCRIPT" !== Me.nodeName && (!Pe.isRecordedElement || Pe.isRecordedElement(Me)) && !ct(Me, Pe.blockClass, Pe.blockSelector)
                }
              }(ee, Ne),
              te = Pe => {
                try {
                  const te = qe();
                  if (!ye || !1 === te || !Pe.isConnected || Pe.ownerDocument !== ee || function(ee, Pe) {
                      return ct(ee, Pe.blockClass, Pe.blockSelector) || ct(ee, Pe.maskTextClass, Pe.maskTextSelector)
                    }(Pe, Ne)) return;
                  const le = function(ee) {
                    let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jt,
                      Ne = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ee || ee.length > Wt) return null;
                    try {
                      const Me = JSON.parse(ee),
                        qe = {
                          maskUrl: Ne,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        ye = lq(Me) ? Me.map((ee => It(ee, Pe, qe))) : It(Me, Pe, qe);
                      if (qe.exceeded || Lq(ye) || lq(ye) && (!ye.length || ye.some(Lq))) return null;
                      const Ye = JSON.stringify(ye);
                      return Ye.length > 2e4 ? null : [ye, Ye]
                    } catch (ee) {
                      return null
                    }
                  }(Pe.text, Ye, Ne.maskUrl);
                  if (!le) return void Me.delete(Pe);
                  const [se, Qe] = le;
                  if (Lq(te)) return void Me.set(Pe, Qe);
                  if (Me.get(Pe) !== Qe) {
                    if (Qe.length > ye) return void(ye = 0);
                    Ne.emit(se) && (Me.set(Pe, Qe), ye -= Qe.length)
                  }
                } catch (ee) {
                  return
                }
              };
            try {
              const Ne = new Pe((ee => {
                try {
                  if (!ye || !1 === qe()) return;
                  const Pe = ee => {
                    for (const Pe of bt(ee)) te(Pe)
                  };
                  for (const Ne of ee)
                    if ("childList" === Ne.type) it(Ne.target) && te(Ne.target), Ne.addedNodes.forEach(Pe);
                    else if ("characterData" === Ne.type) {
                    const ee = Ne.target.parentNode;
                    ee && it(ee) && te(ee)
                  } else "attributes" === Ne.type && it(Ne.target) && te(Ne.target)
                } catch (ee) {
                  return
                }
              }));
              return Ne.observe(ee, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Pe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  ye && !1 !== qe() && bt(ee.documentElement).forEach((ee => {
                    Pe && Me.delete(ee), te(ee)
                  }))
                },
                stop: () => Ne.disconnect()
              }
            } catch (ee) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Pq, bM.MutationObserver, {
            maskUrl: ee => this.mn(ee),
            attributeFilter: Pe.attributeFilter,
            blockClass: Pe.blockClass,
            blockSelector: Pe.blockSelector,
            isRecordedElement: ee => le.mirror.getId(ee) > 0,
            maskAllElementAttributes: Pe.maskAllElementAttributes,
            maskAttributeFn: Pe.maskAttributeFn,
            maskTextClass: Pe.maskTextClass,
            maskTextSelector: Pe.maskTextSelector,
            getCaptureState: () => {
              var ee;
              return !0 !== (null === (ee = this._instance.config.session_recording) || void 0 === ee ? void 0 : ee.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ee => this.wn(ee)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = uq(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Pe,
            activePlugins: se.map((ee => null == ee ? void 0 : ee.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ee, Pe) {
          return this.Vt(ee, Pe)
        }
      };
      qq.__PosthogExtensions__ = qq.__PosthogExtensions__ || {}, qq.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ee => ({
          name: "rrweb/console@1",
          observer: aM,
          options: ee
        }),
        getRecordNetworkPlugin: ee => ({
          name: "rrweb/network@1",
          observer: ny,
          options: ee
        })
      }, qq.__PosthogExtensions__.rrweb = {
        record: nM,
        version: "v2",
        wasMaxDepthReached: () => PN,
        resetMaxDepthState() {
          PN = !1, eN = !1
        },
        getLastSnapshotCost: () => Te,
        getMutationCost: () => Me({}, Be),
        getDeferredStylesheetStats: () => Me({}, Ce),
        getDiscardedDurationSamples: () => Je,
        getObserverInitFailures: () => iN.size ? Array.from(iN) : void 0,
        resetSnapshotCostState() {
          ne = 0, Ue = 0, we = 0, De = 0, Je = 0, Ee = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Te = null, oe = null, ge = [], Ge = 0, re = 0, Be = {
            slowestBatchMs: 0
          }, Ce = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, qq.__PosthogExtensions__.initSessionRecording = (ee, Pe) => new Wl(ee, Pe)
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);