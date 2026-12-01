export const id = 66;
export const ids = [66];
export const modules = {
  42539: () => {
    ! function() {
      function ee(Me) {
        return (ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        })(Me)
      }

      function Me(Me, Pe, Be) {
        return (Pe = function(Me) {
          var Pe = function(Me) {
            if ("object" != ee(Me) || !Me) return Me;
            var Pe = Me[Symbol.toPrimitive];
            if (void 0 !== Pe) {
              var Be = Pe.call(Me, "string");
              if ("object" != ee(Be)) return Be;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Me)
          }(Me);
          return "symbol" == ee(Pe) ? Pe : Pe + ""
        }(Pe)) in Me ? Object.defineProperty(Me, Pe, {
          value: Be,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Me[Pe] = Be, Me
      }

      function Pe(ee, Me) {
        var Pe = Object.keys(ee);
        if (Object.getOwnPropertySymbols) {
          var Be = Object.getOwnPropertySymbols(ee);
          Me && (Be = Be.filter((function(Me) {
            return Object.getOwnPropertyDescriptor(ee, Me).enumerable
          }))), Pe.push.apply(Pe, Be)
        }
        return Pe
      }

      function Be(ee) {
        for (var Be = 1; arguments.length > Be; Be++) {
          var fe = null != arguments[Be] ? arguments[Be] : {};
          Be % 2 ? Pe(Object(fe), !0).forEach((function(Pe) {
            Me(ee, Pe, fe[Pe])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(fe)) : Pe(Object(fe)).forEach((function(Me) {
            Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(fe, Me))
          }))
        }
        return ee
      }

      function fe(ee, Me, Pe, Be, fe, Ee, Ne) {
        try {
          var Qe = ee[Ee](Ne),
            Fe = Qe.value
        } catch (ee) {
          return void Pe(ee)
        }
        Qe.done ? Me(Fe) : Promise.resolve(Fe).then(Be, fe)
      }

      function Ee(ee) {
        return function() {
          var Me = this,
            Pe = arguments;
          return new Promise((function(Be, Ee) {
            var Ne = ee.apply(Me, Pe);

            function Qe(ee) {
              fe(Ne, Be, Ee, Qe, Fe, "next", ee)
            }

            function Fe(ee) {
              fe(Ne, Be, Ee, Qe, Fe, "throw", ee)
            }
            Qe(void 0)
          }))
        }
      }
      const Ne = ["type"];
      var Qe = function(ee) {
          return ee[ee.DomContentLoaded = 0] = "DomContentLoaded", ee[ee.Load = 1] = "Load", ee[ee.FullSnapshot = 2] = "FullSnapshot", ee[ee.IncrementalSnapshot = 3] = "IncrementalSnapshot", ee[ee.Meta = 4] = "Meta", ee[ee.Custom = 5] = "Custom", ee[ee.Plugin = 6] = "Plugin", ee
        }({}),
        Fe = function(ee) {
          return ee[ee.Mutation = 0] = "Mutation", ee[ee.MouseMove = 1] = "MouseMove", ee[ee.MouseInteraction = 2] = "MouseInteraction", ee[ee.Scroll = 3] = "Scroll", ee[ee.ViewportResize = 4] = "ViewportResize", ee[ee.Input = 5] = "Input", ee[ee.TouchMove = 6] = "TouchMove", ee[ee.MediaInteraction = 7] = "MediaInteraction", ee[ee.StyleSheetRule = 8] = "StyleSheetRule", ee[ee.CanvasMutation = 9] = "CanvasMutation", ee[ee.Font = 10] = "Font", ee[ee.Log = 11] = "Log", ee[ee.Drag = 12] = "Drag", ee[ee.StyleDeclaration = 13] = "StyleDeclaration", ee[ee.Selection = 14] = "Selection", ee[ee.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ee[ee.CustomElement = 16] = "CustomElement", ee
        }({}),
        ge = function(ee) {
          return ee[ee.MouseUp = 0] = "MouseUp", ee[ee.MouseDown = 1] = "MouseDown", ee[ee.Click = 2] = "Click", ee[ee.ContextMenu = 3] = "ContextMenu", ee[ee.DblClick = 4] = "DblClick", ee[ee.Focus = 5] = "Focus", ee[ee.Blur = 6] = "Blur", ee[ee.TouchStart = 7] = "TouchStart", ee[ee.TouchMove_Departed = 8] = "TouchMove_Departed", ee[ee.TouchEnd = 9] = "TouchEnd", ee[ee.TouchCancel = 10] = "TouchCancel", ee
        }({}),
        Ue = function(ee) {
          return ee[ee.Mouse = 0] = "Mouse", ee[ee.Pen = 1] = "Pen", ee[ee.Touch = 2] = "Touch", ee
        }({}),
        Ke = function(ee) {
          return ee[ee["2D"] = 0] = "2D", ee[ee.WebGL = 1] = "WebGL", ee[ee.WebGL2 = 2] = "WebGL2", ee
        }({}),
        ke = function(ee) {
          return ee[ee.Play = 0] = "Play", ee[ee.Pause = 1] = "Pause", ee[ee.Seeked = 2] = "Seeked", ee[ee.VolumeChange = 3] = "VolumeChange", ee[ee.RateChange = 4] = "RateChange", ee
        }({}),
        ie = function(ee) {
          return ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee
        }({});

      function de(ee, Me) {
        return -1 !== ee.indexOf(Me)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var me = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${me.source}`, "i"), new RegExp(me.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Oe = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Re = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        ue = {};

      function Ze(ee) {
        if (ue[ee]) return ue[ee];
        const Me = function(ee) {
            var Me, Pe;
            const Be = null === (Me = globalThis) || void 0 === Me || null === (Me = Me.Zone) || void 0 === Me || null === (Pe = Me.__symbol__) || void 0 === Pe ? void 0 : Pe.call(Me, ee);
            return Be && globalThis[Be] ? globalThis[Be] : void 0
          }(ee) || globalThis[ee],
          Pe = Me.prototype,
          Be = ee in Oe ? Oe[ee] : void 0,
          fe = Boolean(Be && Be.every((ee => {
            var Me;
            return Boolean(null === (Me = Object.getOwnPropertyDescriptor(Pe, ee)) || void 0 === Me || null === (Me = Me.get) || void 0 === Me ? void 0 : Me.toString().includes("[native code]"))
          }))),
          Ee = ee in Re ? Re[ee] : void 0,
          Ne = Boolean(Ee && Ee.every((ee => {
            var Me;
            return "function" == typeof Pe[ee] && (null === (Me = Pe[ee]) || void 0 === Me ? void 0 : Me.toString().includes("[native code]"))
          })));
        if (fe && Ne) return ue[ee] = Me.prototype, Me.prototype;
        const Qe = document.createElement("iframe");
        Qe.style.display = "none";
        let Fe = !1;
        try {
          document.body.appendChild(Qe);
          const Be = Qe.contentWindow;
          if (!Be) return Me.prototype;
          const fe = Be[ee].prototype;
          return fe ? (de(ge = navigator.userAgent, "AppleWebKit") && !de(ge, "Chrome") && (Qe.classList.add("rr-block", "ph-no-capture"), Qe.setAttribute("__rrwebUntaintedPrototype", ee), Fe = !0), ue[ee] = fe) : Pe
        } catch (ee) {
          return Pe
        } finally {
          !Fe && Qe.parentNode && document.body.removeChild(Qe)
        }
        var ge
      }
      var Se = Object.create(null);

      function re(ee, Me, Pe) {
        var Be;
        const fe = Se[ee],
          Ee = fe[Pe];
        if (Ee) return Ee.call(Me);
        const Ne = Ze(ee),
          Qe = null === (Be = Object.getOwnPropertyDescriptor(Ne, Pe)) || void 0 === Be ? void 0 : Be.get;
        return Qe ? (fe[Pe] = Qe, Qe.call(Me)) : Me[Pe]
      }
      Se.Node = Object.create(null), Se.ShadowRoot = Object.create(null), Se.MutationObserver = Object.create(null), Se.Element = Object.create(null);
      var Ie, De = {};

      function be(ee, Me, Pe) {
        const Be = `${ee}.${String(Pe)}`;
        if (De[Be]) return De[Be].bind(Me);
        const fe = Ze(ee)[Pe];
        return "function" != typeof fe ? Me[Pe] : (De[Be] = fe, fe.bind(Me))
      }

      function ve() {
        return Ze("MutationObserver").constructor
      }

      function ne(ee, Me, Pe) {
        try {
          if (!(Me in ee)) return () => {};
          const Be = ee[Me],
            fe = {
              next: Be
            },
            Ee = Pe((function() {
              for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
              return fe.next.apply(this, Me)
            }));
          return "function" == typeof Ee && (Ee.prototype = Ee.prototype || {}, Object.defineProperties(Ee, {
            __rrweb_original__: {
              enumerable: !1,
              value: Be
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: fe
            }
          })), ee[Me] = Ee, () => {
            if (ee[Me] === Ee) return void(ee[Me] = fe.next);
            const Pe = ee => {
              var Me;
              return "function" == typeof ee ? null !== (Me = ee.__rrweb_layer__) && void 0 !== Me ? Me : ee.__posthog_layer__ : void 0
            };
            let Be = ee[Me],
              Ne = Pe(Be);
            for (; Ne;) {
              if (Ne.next === Ee) return void(Ne.next = fe.next);
              Be = Ne.next, Ne = Pe(Be)
            }
          }
        } catch (ee) {
          return () => {}
        }
      }
      var Ae = {
        childNodes: ee => re("Node", ee, "childNodes"),
        parentNode: ee => re("Node", ee, "parentNode"),
        parentElement: ee => re("Node", ee, "parentElement"),
        textContent: ee => re("Node", ee, "textContent"),
        isConnected(ee) {
          if (void 0 === Ie) {
            var Me;
            const ee = null === (Me = Object.getOwnPropertyDescriptor(Ze("Node"), "isConnected")) || void 0 === Me ? void 0 : Me.get;
            Ie = (null == ee ? void 0 : ee.toString().includes("[native code]")) ? ee : null
          }
          return null == Ie ? void 0 : Ie.call(ee)
        },
        contains: (ee, Me) => be("Node", ee, "contains")(Me),
        getRootNode: ee => be("Node", ee, "getRootNode")(),
        host: ee => ee && "host" in ee ? re("ShadowRoot", ee, "host") : null,
        styleSheets: ee => ee.styleSheets,
        shadowRoot: ee => ee && "shadowRoot" in ee ? re("Element", ee, "shadowRoot") : null,
        querySelector: (ee, Me) => be("Element", ee, "querySelector")(Me),
        querySelectorAll: (ee, Me) => be("Element", ee, "querySelectorAll")(Me),
        mutationObserver: ve,
        patch: ne
      };

      function ae() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ee) {}
        return Date.now()
      }
      var oe = 0,
        we = 0;

      function Je() {
        oe += 1
      }

      function Xe() {
        return oe
      }

      function le(ee, Me) {
        return (Me !== oe || ee > 6e4) && (we += 1, !0)
      }
      var Ge = 0,
        Ve = 0,
        ye = 0,
        Le = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Ce = null,
        We = null,
        Ye = [],
        Te = 0,
        xe = 0,
        He = {
          slowestBatchMs: 0
        },
        qe = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function ze(ee) {
        var Me;
        (Ge += 1) > 1 || (Le = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Ye = [], Te = 0, We = (Me = ee) && Me > 0 ? Me : null, Ve = ae(), ye = oe)
      }

      function pe() {
        return 0 === Ge ? Ce || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Ge -= 1) > 0 ? Le : (Le.durationMs = ae() - Ve, Le.deferredStylesheetCount = Te, qe.deferredCount += Te, We = null, le(Le.durationMs, ye) ? Le : Ce = Le)
      }

      function ce(ee, Me, Pe) {
        let Be = ee.length;
        if (Pe >= 32) return Be;
        for (let fe = 0; ee.length > fe; fe++) {
          const Ee = ee[fe];
          try {
            const ee = Ee.cssRules;
            if (ee && ee.length) Be += ce(ee, Me, Pe + 1);
            else if (Me && Ee.styleSheet) {
              const ee = Ee.styleSheet;
              if (!Me.has(ee)) {
                Me.add(ee);
                const fe = ee.rules || ee.cssRules;
                fe && (Be += ce(fe, Me, Pe + 1))
              }
            }
          } catch (ee) {}
        }
        return Be
      }

      function je(ee) {
        if (0 === Ge) return;
        const Me = ce(ee, null, 0);
        Le.cssRuleCount += Me, xe > 0 && (Le.nonDeferrableCssRuleCount += Me)
      }

      function se(ee) {
        xe += 1;
        try {
          return ee()
        } finally {
          xe -= 1
        }
      }

      function he(ee) {
        Ge > 0 && (Le.stylesheetMs += ee)
      }

      function te(ee) {
        if (0 === Ge || null === We) return !1;
        const Me = Le.cssRuleCount - Le.nonDeferrableCssRuleCount;
        return Me >= We || Me + function(ee) {
          try {
            const Me = ee && (ee.rules || ee.cssRules);
            if (!Me) return 0;
            const Pe = new WeakSet;
            return Pe.add(ee), ce(Me, Pe, 0)
          } catch (ee) {
            return 0
          }
        }(ee) > We
      }

      function eM() {
        const ee = Ye;
        return Ye = [], ee
      }

      function MM() {
        qe.failedCount += 1
      }

      function PM(ee) {
        ee > 0 && (qe.abandonedCount += ee)
      }

      function BM(ee) {
        return BM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        }, BM(ee)
      }

      function fM(ee, Me, Pe) {
        return (Me = function(ee) {
          var Me = function(ee) {
            if ("object" != BM(ee) || !ee) return ee;
            var Me = ee[Symbol.toPrimitive];
            if (void 0 !== Me) {
              var Pe = Me.call(ee, "string");
              if ("object" != BM(Pe)) return Pe;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ee)
          }(ee);
          return "symbol" == BM(Me) ? Me : Me + ""
        }(Me)) in ee ? Object.defineProperty(ee, Me, {
          value: Pe,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ee[Me] = Pe, ee
      }

      function EM(ee) {
        return ee.nodeType === ee.ELEMENT_NODE
      }

      function NM(ee) {
        const Me = ee && "host" in ee && "mode" in ee && Ae.host(ee) || null;
        return Boolean(Me && "shadowRoot" in Me && Ae.shadowRoot(Me) === ee)
      }

      function QM(ee) {
        return "[object ShadowRoot]" === {}.toString.call(ee)
      }

      function FM(ee) {
        return ee.includes(" background-clip: text;") && !ee.includes(" -webkit-background-clip: text;") && (ee = ee.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ee
      }

      function gM(ee) {
        const {
          cssText: Me
        } = ee;
        if (3 > Me.split('"').length) return Me;
        const Pe = ["@import", `url(${JSON.stringify(ee.href)})`];
        return "" === ee.layerName ? Pe.push("layer") : ee.layerName && Pe.push(`layer(${ee.layerName})`), ee.supportsText && Pe.push(`supports(${ee.supportsText})`), ee.media.length && Pe.push(ee.media.mediaText), Pe.join(" ") + ";"
      }
      var UM = 0;

      function KM(ee) {
        const Me = 0 === UM,
          Pe = Me ? ae() : 0;
        UM += 1;
        try {
          const Me = ee.rules || ee.cssRules;
          if (!Me) return null;
          je(Me);
          let Pe = ee.href;
          return !Pe && ee.ownerNode && (Pe = ee.ownerNode.baseURI), FM(Array.from(Me, (ee => kM(ee, Pe))).join(""))
        } catch (ee) {
          return null
        } finally {
          UM -= 1, Me && he(ae() - Pe)
        }
      }

      function kM(ee, Me) {
        if (dM(ee)) {
          let Me;
          try {
            Me = KM(ee.styleSheet) || gM(ee)
          } catch (Pe) {
            Me = ee.cssText
          }
          try {
            var Pe;
            if (Me && (null === (Pe = ee.styleSheet) || void 0 === Pe ? void 0 : Pe.href)) return oM(Me, ee.styleSheet.href)
          } catch (ee) {}
          return Me
        } {
          let Pe = ee.cssText;
          return mM(ee) && ee.selectorText.includes(":") && (Pe = iM(Pe)), Me ? oM(Pe, Me) : Pe
        }
      }

      function iM(ee) {
        return ee.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function dM(ee) {
        return "styleSheet" in ee
      }

      function mM(ee) {
        return "selectorText" in ee
      }
      var OM = /^-?[A-Za-z_][\w-]*$/,
        RM = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var uM = class {
        constructor() {
          fM(this, "idNodeMap", new Map), fM(this, "nodeMetaMap", new WeakMap)
        }
        getId(ee) {
          var Me, Pe;
          return ee && null !== (Me = null === (Pe = this.getMeta(ee)) || void 0 === Pe ? void 0 : Pe.id) && void 0 !== Me ? Me : -1
        }
        EEe(ee) {
          return this.idNodeMap.get(ee) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ee) {
          return this.nodeMetaMap.get(ee) || null
        }
        removeNodeFromMap(ee) {
          const Me = this.getId(ee);
          if (this.idNodeMap.delete(Me), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee))), EM(ee)) {
            const Me = Ae.shadowRoot(ee);
            Me && this.removeNodeFromMap(Me), "IFRAME" === ee.nodeName && ee.contentDocument && this.removeNodeFromMap(ee.contentDocument)
          }
        }
        has(ee) {
          return this.idNodeMap.has(ee)
        }
        hasNode(ee) {
          return this.nodeMetaMap.has(ee)
        }
        add(ee, Me) {
          this.idNodeMap.set(Me.id, ee), this.nodeMetaMap.set(ee, Me)
        }
        replace(ee, Me) {
          const Pe = this.EEe(ee);
          if (Pe) {
            const ee = this.nodeMetaMap.get(Pe);
            ee && this.nodeMetaMap.set(Me, ee)
          }
          this.idNodeMap.set(ee, Me)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function ZM(ee) {
        let {
          element: Me,
          maskInputOptions: Pe,
          tagName: Be,
          type: fe,
          value: Ee,
          maskInputFn: Ne
        } = ee, Qe = Ee || "";
        const Fe = fe && SM(fe);
        return (Pe[Be.toLowerCase()] || Fe && Pe[Fe]) && (Qe = Ne ? Ne(Qe, Me) : "*".repeat(Qe.length)), Qe
      }

      function SM(ee) {
        return ee.toLowerCase()
      }
      var rM = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function IM(ee) {
        let {
          element: Me,
          name: Pe,
          value: Be,
          maskAllElementAttributes: fe,
          maskAttributeFn: Ee,
          isGenerated: Ne = !1
        } = ee;
        return Be ? fe ? Ne && rM.has(SM(Pe)) ? Be : "*".repeat(Be.length) : Ee ? Ee(Pe, Be, Me) : Be : Be
      }
      var DM = "__rrweb_original__";

      function bM(ee) {
        try {
          const Me = ee.type;
          return ee.hasAttribute("data-rr-is-password") ? "password" : Me ? SM(Me) : null
        } catch (ee) {
          return null
        }
      }
      var vM = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        nM = /^(?:[a-z+]+:)?\/\//i,
        AM = /^www\..*/i,
        aM = /^(data:)([^,]*),(.*)/i;

      function oM(ee, Me) {
        return (ee || "").replace(vM, ((ee, Pe, Be, fe, Ee, Ne) => {
          const Qe = Be || Ee || Ne,
            Fe = Pe || fe || "";
          if (!Qe) return ee;
          if (nM.test(Qe) || AM.test(Qe)) return `url(${Fe}${Qe}${Fe})`;
          if (aM.test(Qe)) return `url(${Fe}${Qe}${Fe})`;
          if ("/" === Qe[0]) return `url(${Fe}${function(ee){let Me="";return Me=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Me=Me.split("?")[0],Me}(Me)+Qe}${Fe})`;
          const ge = Me.split("/"),
            Ue = Qe.split("/");
          ge.pop();
          for (const Me of Ue) "." !== Me && (".." === Me ? ge.pop() : ge.push(Me));
          return `url(${Fe}${ge.join("/")}${Fe})`
        }))
      }
      var wM, JM, XM = new Map,
        lM = 1,
        GM = new RegExp("[^a-z0-9-_:]");

      function VM() {
        return lM++
      }
      var yM = !1,
        LM = /^[^ \t\n\r\u000c]+/,
        CM = /^[, \t\n\r\u000c]+/,
        WM = new WeakMap;

      function YM(ee, Me) {
        return Me && "" !== Me.trim() ? TM(ee, Me) : Me
      }

      function TM(ee, Me) {
        let Pe = WM.get(ee);
        if (Pe || (Pe = ee.createElement("a"), WM.set(ee, Pe)), Me) {
          if (Me.startsWith("blob:") || Me.startsWith("data:")) return Me
        } else Me = "";
        return Pe.setAttribute("href", Me), Pe.href
      }

      function xM(ee, Me) {
        return (null == Me ? void 0 : Me.maxBase64ImageLength) ? function(ee, Me) {
          return Me && ee.length > Me ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ee
        }(ee, Me.maxBase64ImageLength) : ee
      }

      function HM(ee, Me, Pe, Be, fe, Ee) {
        if (!Be) return Be;
        if ("src" === Pe || "href" === Pe && ("use" !== Me || "#" !== Be[0])) {
          if ("link" === Me && fe) {
            var Ne;
            const ee = null === (Ne = fe.sheet) || void 0 === Ne ? void 0 : Ne.href;
            if (ee) return ee
          }
          const Pe = YM(ee, Be);
          if (Pe.startsWith("data:")) {
            if ("img" === Me && fe) {
              let ee = Pe;
              return ((null == Ee ? void 0 : Ee.type) || void 0 !== (null == Ee ? void 0 : Ee.quality)) && (ee = function(ee, Me, Pe, Be) {
                if (1e5 > Me.length) return Me;
                if (!ee.complete || 0 === ee.naturalWidth) return Me;
                if (ee.naturalWidth > 4096 || ee.naturalHeight > 4096) return Me;
                const fe = XM.get(Me);
                if (fe && fe.type === Pe && fe.quality === Be) return fe.result;
                try {
                  const fe = document.createElement("canvas");
                  fe.width = ee.naturalWidth, fe.height = ee.naturalHeight;
                  const Ee = fe.getContext("2d");
                  if (!Ee) return Me;
                  Ee.drawImage(ee, 0, 0);
                  const Ne = fe.toDataURL(Pe || "image/webp", null != Be ? Be : .4),
                    Qe = Me.length > Ne.length ? Ne : Me;
                  if (XM.size >= 10) {
                    const ee = XM.keys().next().value;
                    void 0 !== ee && XM.delete(ee)
                  }
                  return XM.set(Me, {
                    type: Pe,
                    quality: Be,
                    result: Qe
                  }), Qe
                } catch (ee) {
                  return Me
                }
              }(fe, Pe, Ee.type, Ee.quality)), xM(ee, Ee)
            }
            if ("image" === Me) return xM(Pe, Ee)
          }
          return Pe
        }
        if ("xlink:href" === Pe && "#" !== Be[0]) {
          const Pe = YM(ee, Be);
          return "image" === Me && Pe.startsWith("data:") ? xM(Pe, Ee) : Pe
        }
        return "background" !== Pe || "table" !== Me && "td" !== Me && "th" !== Me ? "srcset" === Pe ? function(ee, Me) {
          if ("" === Me.trim()) return Me;
          let Pe = 0;

          function Be(ee) {
            let Be;
            const fe = ee.exec(Me.substring(Pe));
            return fe ? (Be = fe[0], Pe += Be.length, Be) : ""
          }
          const fe = [];
          for (; Be(CM), Me.length > Pe;) {
            let Ee = Be(LM);
            if ("," === Ee.slice(-1)) Ee = YM(ee, Ee.substring(0, Ee.length - 1)), fe.push(Ee);
            else {
              let Be = "";
              Ee = YM(ee, Ee);
              let Ne = !1;
              for (;;) {
                const ee = Me.charAt(Pe);
                if ("" === ee) {
                  fe.push((Ee + Be).trim());
                  break
                }
                if (Ne) ")" === ee && (Ne = !1);
                else {
                  if ("," === ee) {
                    Pe += 1, fe.push((Ee + Be).trim());
                    break
                  }
                  "(" === ee && (Ne = !0)
                }
                Be += ee, Pe += 1
              }
            }
          }
          return fe.join(", ")
        }(ee, Be) : "style" === Pe ? oM(Be, TM(ee)) : "object" === Me && "data" === Pe ? YM(ee, Be) : Be : YM(ee, Be)
      }

      function qM(ee, Me, Pe) {
        return ("video" === ee || "audio" === ee) && "autoplay" === SM(Me)
      }

      function zM(ee) {
        return "string" == typeof ee && SM(ee).split(/\s+/).includes("stylesheet")
      }

      function pM(ee, Me, Pe) {
        if (!ee) return !1;
        if (ee.nodeType !== ee.ELEMENT_NODE) return !!Pe && pM(Ae.parentNode(ee), Me, Pe);
        for (let Be = ee.classList.length; Be--;)
          if (Me.test(ee.classList[Be])) return !0;
        return !!Pe && pM(Ae.parentNode(ee), Me, Pe)
      }

      function cM(ee, Me, Pe, Be) {
        let fe;
        if (EM(ee)) {
          if (fe = ee, !Ae.childNodes(fe).length) return !1
        } else {
          if (null === Ae.parentElement(ee)) return !1;
          fe = Ae.parentElement(ee)
        }
        try {
          if ("string" == typeof Me) {
            if (Be) {
              if (fe.closest(`.${Me}`)) return !0
            } else if (fe.classList.contains(Me)) return !0
          } else if (pM(fe, Me, Be)) return !0;
          if (Pe)
            if (Be) {
              if (fe.closest(Pe)) return !0
            } else if (fe.matches(Pe)) return !0
        } catch (ee) {}
        return !1
      }

      function jM(ee, Me, Pe) {
        const Be = ee.removeEventListener;
        "function" == typeof Be && Be.call(ee, Me, Pe)
      }
      var sM = new Map;

      function hM(ee, Me) {
        return Array.from(ee.styleSheets).find((ee => ee.href === Me))
      }

      function tM(ee) {
        return null == ee ? "" : ee.toLowerCase()
      }
      var eP = !1,
        MP = !1;

      function PP(ee, Me) {
        const {
          doc: Pe,
          mirror: Be,
          blockClass: fe,
          blockSelector: Ee,
          maskTextClass: Ne,
          maskTextSelector: Qe,
          skipChild: Fe = !1,
          inlineStylesheet: ge = !0,
          maskInputOptions: Ue = {},
          maskTextFn: Ke,
          maskInputFn: ke,
          maskAllElementAttributes: de = !1,
          maskAttributeFn: me,
          slimDOMOptions: Oe,
          dataURLOptions: Re = {},
          inlineImages: ue = !1,
          recordCanvas: Ze = !1,
          canvasMaskingConfigured: Se,
          onSerialize: re,
          onIframeLoad: Ie,
          iframeLoadTimeout: De = 5e3,
          onIframeListenerRegistered: be,
          onStylesheetLoad: ve,
          stylesheetLoadTimeout: ne = 5e3,
          keepIframeSrcFn: ae = () => !1,
          newlyAddedElement: oe = !1,
          depth: we = 0,
          maxDepth: Je = 50
        } = Me;
        let {
          needsMask: Xe
        } = Me, {
          preserveWhiteSpace: le = !0
        } = Me;
        if (we >= Je) return MP = !0, eP || (eP = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Je}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Xe || (Xe = cM(ee, Ne, Qe, void 0 === Xe)), Ge > 0 && (Le.nodeCount += 1);
        const Ve = function(ee, Me) {
          const {
            doc: Pe,
            mirror: Be,
            blockClass: fe,
            blockSelector: Ee,
            needsMask: Ne,
            inlineStylesheet: Qe,
            maskInputOptions: Fe = {},
            maskTextFn: ge,
            maskInputFn: Ue,
            maskAllElementAttributes: Ke = !1,
            maskAttributeFn: ke,
            dataURLOptions: de = {},
            inlineImages: me,
            recordCanvas: Oe,
            canvasMaskingConfigured: Re,
            keepIframeSrcFn: ue,
            newlyAddedElement: Ze = !1
          } = Me, Se = function(ee, Me) {
            if (!Me.hasNode(ee)) return;
            const Pe = Me.getId(ee);
            return 1 === Pe ? void 0 : Pe
          }(Pe, Be);
          switch (ee.nodeType) {
            case ee.DOCUMENT_NODE:
              return "CSS1Compat" !== ee.compatMode ? {
                type: ie.Document,
                childNodes: [],
                compatMode: ee.compatMode
              } : {
                type: ie.Document,
                childNodes: []
              };
            case ee.DOCUMENT_TYPE_NODE:
              return {
                type: ie.DocumentType, name: ee.name, publicId: ee.publicId, systemId: ee.systemId, rootId: Se
              };
            case ee.ELEMENT_NODE:
              return function(ee, Me) {
                const {
                  doc: Pe,
                  blockClass: Be,
                  blockSelector: fe,
                  inlineStylesheet: Ee,
                  maskInputOptions: Ne = {},
                  maskInputFn: Qe,
                  maskAllElementAttributes: Fe = !1,
                  maskAttributeFn: ge,
                  dataURLOptions: Ue = {},
                  inlineImages: Ke,
                  recordCanvas: ke,
                  canvasMaskingConfigured: de,
                  keepIframeSrcFn: me,
                  newlyAddedElement: Oe = !1,
                  rootId: Re
                } = Me, ue = function(ee, Me, Pe) {
                  try {
                    if ("string" == typeof Me) {
                      if (ee.classList.contains(Me)) return !0
                    } else
                      for (let Pe = ee.classList.length; Pe--;)
                        if (Me.test(ee.classList[Pe])) return !0;
                    if (Pe) return ee.matches(Pe)
                  } catch (ee) {}
                  return !1
                }(ee, Be, fe), Ze = function(ee) {
                  if (ee instanceof HTMLFormElement) return "form";
                  const Me = SM(ee.tagName);
                  return GM.test(Me) ? "div" : Me
                }(ee), Se = new Set;
                let re = {};
                const Ie = ee.attributes.length;
                for (let ie = 0; Ie > ie; ie++) {
                  const Me = ee.attributes[ie];
                  qM(Ze, Me.name) || (re[Me.name] = HM(Pe, Ze, SM(Me.name), Me.value, ee, Ue))
                }
                if ("link" === Ze && Ee && !ue && zM(re.rel)) {
                  let Me = ee.sheet;
                  if (!Me) {
                    const Be = function(ee) {
                      return ee.href
                    }(ee);
                    Be && (Me = hM(Pe, Be), !Me && Be.includes(".css")) && (Me = hM(Pe, window.location.origin + "/" + Be.replace(window.location.href, "")))
                  }
                  let Be = null;
                  Me && (te(Me) ? Ge > 0 && (Ye.push(ee), Te += 1) : Be = KM(Me)), Be && (delete re.rel, delete re.href, re._cssText = Be)
                }
                var De;
                if ("style" === Ze && ee.sheet && !(ee.innerText || Ae.textContent(ee) || "").trim().length) {
                  const Me = se((() => KM(ee.sheet)));
                  Me && (re._cssText = Me)
                }
                if ("input" === Ze || "textarea" === Ze || "select" === Ze) {
                  const Me = ee.value,
                    Pe = ee.checked;
                  "radio" !== re.type && "checkbox" !== re.type && "submit" !== re.type && "button" !== re.type && Me ? re.value = ZM({
                    element: ee,
                    type: bM(ee),
                    tagName: Ze,
                    value: Me,
                    maskInputOptions: Ne,
                    maskInputFn: Qe
                  }) : Pe && (re.checked = Pe)
                }
                if ("option" === Ze && (ee.selected && !Ne.select ? re.selected = !0 : delete re.selected), "dialog" === Ze && ee.open) {
                  try {
                    re.rr_open_mode = ee.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ee) {
                    re.rr_open_mode = "modal", re.ph_rr_could_not_detect_modal = !0
                  }
                  Se.add("rr_open_mode")
                }
                if ("canvas" === Ze && ke && !(null == de ? void 0 : de())) try {
                  if ("2d" === ee.__context)(function(ee) {
                    const Me = ee.getContext("2d");
                    if (!Me) return !0;
                    for (let Pe = 0; ee.width > Pe; Pe += 50)
                      for (let Be = 0; ee.height > Be; Be += 50) {
                        const fe = Me.getImageData,
                          Ee = DM in fe ? fe[DM] : fe;
                        let Ne;
                        try {
                          Ne = Ee.call(Me, Pe, Be, Math.min(50, ee.width - Pe), Math.min(50, ee.height - Be))
                        } catch (ee) {
                          return !1
                        }
                        if (new Uint32Array(Ne.data.buffer).some((ee => 0 !== ee))) return !1
                      }
                    return !0
                  })(ee) || (re.rr_dataURL = ee.toDataURL(Ue.type, Ue.quality));
                  else if (!("__context" in ee)) {
                    const Me = ee.toDataURL(Ue.type, Ue.quality),
                      Be = Pe.createElement("canvas");
                    Be.width = ee.width, Be.height = ee.height, Me !== Be.toDataURL(Ue.type, Ue.quality) && (re.rr_dataURL = Me)
                  }
                } catch (ee) {
                  "SecurityError" === (null == (De = ee) ? void 0 : De.name) ? yM || (yM = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", De)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", De)
                }
                let be, ve = !1;
                if ("img" === Ze && Ke) {
                  wM || (wM = Pe.createElement("canvas"), JM = wM.getContext("2d"));
                  const Me = ee,
                    Be = Me.currentSrc || Me.getAttribute("src") || "<unknown-src>",
                    fe = Me.crossOrigin,
                    Ee = (Me, Pe) => ve ? IM({
                      element: ee,
                      name: Me,
                      value: Pe,
                      maskAllElementAttributes: Fe,
                      maskAttributeFn: ge
                    }) : Pe,
                    Ne = () => {
                      jM(Me, "load", Ne);
                      try {
                        wM.width = Me.naturalWidth, wM.height = Me.naturalHeight, JM.drawImage(Me, 0, 0);
                        const ee = wM.toDataURL(Ue.type, Ue.quality);
                        re.rr_dataURL = Ee("rr_dataURL", ee)
                      } catch (ee) {
                        if ("anonymous" !== Me.crossOrigin) return Me.crossOrigin = "anonymous", void(Me.complete && 0 !== Me.naturalWidth ? Ne() : Me.addEventListener("load", Ne));
                        console.warn(`Cannot inline img src=${Be}! Error: ${ee}`)
                      }
                      "anonymous" === Me.crossOrigin && (fe ? re.crossOrigin = Ee("crossOrigin", fe) : Me.removeAttribute("crossorigin"))
                    };
                  Me.complete && 0 !== Me.naturalWidth ? Ne() : Me.addEventListener("load", Ne)
                }
                if ("audio" === Ze || "video" === Ze) {
                  const Me = re;
                  Me.rr_mediaState = ee.paused ? "paused" : "played", Se.add("rr_mediaState"), Me.rr_mediaCurrentTime = ee.currentTime, Me.rr_mediaPlaybackRate = ee.playbackRate, Me.rr_mediaMuted = ee.muted, Me.rr_mediaLoop = ee.loop, Me.rr_mediaVolume = ee.volume
                }
                if (Oe || (ee.scrollLeft && (re.rr_scrollLeft = ee.scrollLeft), ee.scrollTop && (re.rr_scrollTop = ee.scrollTop)), ue) {
                  var ne, ae, oe;
                  const {
                    width: Me,
                    height: Be,
                    left: fe,
                    top: Ee
                  } = ee.getBoundingClientRect(), Ne = null === (ne = Pe.defaultView) || void 0 === ne ? void 0 : ne.getComputedStyle(ee);
                  re = {
                    class: re.class,
                    rr_width: `${Me}px`,
                    rr_height: `${Be}px`,
                    rr_left: `${Math.floor(fe+((null===(ae=Pe.defaultView)||void 0===ae?void 0:ae.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Ee+((null===(oe=Pe.defaultView)||void 0===oe?void 0:oe.scrollY)||0))}px`
                  }, Se.add("rr_width"), Se.add("rr_height"), Se.add("rr_left"), Se.add("rr_top"), Ne && (re.rr_position = Ne.position || "static", Se.add("rr_position"), Ne.transform && "none" !== Ne.transform && (re.rr_transform = Ne.transform, Se.add("rr_transform")), Ne.display && Ne.display.startsWith("inline") && (re.rr_display = Ne.display, Se.add("rr_display")))
                }
                if ("iframe" !== Ze || me(re.src) || (ee.contentDocument || (re.rr_src = re.src), delete re.src), Fe || ge)
                  for (const [ie, Ae] of Object.entries(re)) "string" != typeof Ae && null !== Ae || (re[ie] = IM({
                    element: ee,
                    name: ie,
                    value: Ae,
                    maskAllElementAttributes: Fe,
                    maskAttributeFn: ge,
                    isGenerated: Se.has(ie)
                  }));
                ve = !0;
                try {
                  customElements.get(Ze) && (be = !0)
                } catch (ee) {}
                return {
                  type: ie.Element,
                  tagName: Ze,
                  attributes: re,
                  childNodes: [],
                  isSVG: (we = ee, Boolean("svg" === we.tagName || we.ownerSVGElement) || void 0),
                  needBlock: ue,
                  rootId: Re,
                  isCustom: be
                };
                var we
              }(ee, {
                doc: Pe,
                blockClass: fe,
                blockSelector: Ee,
                inlineStylesheet: Qe,
                maskInputOptions: Fe,
                maskInputFn: Ue,
                maskAllElementAttributes: Ke,
                maskAttributeFn: ke,
                dataURLOptions: de,
                inlineImages: me,
                recordCanvas: Oe,
                canvasMaskingConfigured: Re,
                keepIframeSrcFn: ue,
                newlyAddedElement: Ze,
                rootId: Se
              });
            case ee.TEXT_NODE:
              return function(ee, Me) {
                const {
                  needsMask: Pe,
                  maskTextFn: Be,
                  rootId: fe
                } = Me, Ee = Ae.parentNode(ee), Ne = Ee && Ee.tagName;
                let Qe = Ae.textContent(ee);
                const Fe = "STYLE" === Ne || void 0,
                  ge = "SCRIPT" === Ne || void 0;
                if (Fe && Qe) {
                  try {
                    var Ue;
                    if (ee.nextSibling || ee.previousSibling);
                    else if (te(Ee.sheet));
                    else if (null === (Ue = Ee.sheet) || void 0 === Ue ? void 0 : Ue.cssRules) {
                      const ee = KM(Ee.sheet);
                      ee && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ee) && (Qe = ee)
                    }
                  } catch (Me) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Me}`, ee)
                  }
                  Qe = oM(Qe, TM(Me.doc))
                }
                return ge && (Qe = "SCRIPT_PLACEHOLDER"), !Fe && !ge && Qe && Pe && (Qe = Be ? Be(Qe, Ae.parentElement(ee)) : Qe.replace(/[\S]/g, "*")), {
                  type: ie.Text,
                  textContent: Qe || "",
                  isStyle: Fe,
                  rootId: fe
                }
              }(ee, {
                doc: Pe,
                needsMask: Ne,
                maskTextFn: ge,
                rootId: Se
              });
            case ee.CDATA_SECTION_NODE:
              return {
                type: ie.CDATA, textContent: "", rootId: Se
              };
            case ee.COMMENT_NODE:
              return {
                type: ie.Comment, textContent: Ae.textContent(ee) || "", rootId: Se
              };
            default:
              return !1
          }
        }(ee, {
          doc: Pe,
          mirror: Be,
          blockClass: fe,
          blockSelector: Ee,
          needsMask: Xe,
          inlineStylesheet: ge,
          maskInputOptions: Ue,
          maskTextFn: Ke,
          maskInputFn: ke,
          maskAllElementAttributes: de,
          maskAttributeFn: me,
          dataURLOptions: Re,
          inlineImages: ue,
          recordCanvas: Ze,
          canvasMaskingConfigured: Se,
          keepIframeSrcFn: ae,
          newlyAddedElement: oe
        });
        if (!Ve) return console.warn(ee, "not serialized"), null;
        let ye;
        ye = Be.hasNode(ee) ? Be.getId(ee) : function(ee, Me) {
          if (Me.comment && ee.type === ie.Comment) return !0;
          if (ee.type === ie.Element) {
            if (Me.script && ("script" === ee.tagName || "link" === ee.tagName && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === ee.tagName && "prefetch" === ee.attributes.rel && "string" == typeof ee.attributes.href && "js" === function(ee) {
                var Me;
                let Pe;
                try {
                  Pe = new URL(ee, window.location.href)
                } catch (ee) {
                  return null
                }
                const Be = Pe.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Me = null == Be ? void 0 : Be[1]) && void 0 !== Me ? Me : null
              }(ee.attributes.href))) return !0;
            if (Me.headFavicon && ("link" === ee.tagName && "shortcut icon" === ee.attributes.rel || "meta" === ee.tagName && (tM(ee.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === tM(ee.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(tM(ee.attributes.rel))))) return !0;
            if ("meta" === ee.tagName) {
              if (Me.headMetaDescKeywords && tM(ee.attributes.name).match(/^description|keywords$/)) return !0;
              if (Me.headMetaSocial && (tM(ee.attributes.property).match(/^(og|twitter|fb):/) || tM(ee.attributes.name).match(/^(og|twitter):/) || "pinterest" === tM(ee.attributes.name))) return !0;
              if (Me.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(tM(ee.attributes.name))) return !0;
              if (Me.headMetaHttpEquiv && void 0 !== ee.attributes["http-equiv"]) return !0;
              if (Me.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(tM(ee.attributes.name)) || tM(ee.attributes.property).match(/^article:/) || tM(ee.attributes.property).match(/^product:/))) return !0;
              if (Me.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(tM(ee.attributes.name))) return !0
            }
          }
          return !1
        }(Ve, Oe) || !le && Ve.type === ie.Text && !Ve.isStyle && !Ve.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : VM();
        const Ce = Object.assign(Ve, {
          id: ye
        });
        if (Be.add(ee, Ce), -2 === ye) return null;
        re && re(ee);
        let We = !Fe;
        if (Ce.type === ie.Element) {
          We = We && !Ce.needBlock, delete Ce.needBlock;
          const Me = Ae.shadowRoot(ee);
          Me && QM(Me) && (Ce.isShadowHost = !0)
        }
        if ((Ce.type === ie.Document || Ce.type === ie.Element) && We) {
          Oe.headWhitespace && Ce.type === ie.Element && "head" === Ce.tagName && (le = !1);
          const Me = {
            doc: Pe,
            mirror: Be,
            blockClass: fe,
            blockSelector: Ee,
            needsMask: Xe,
            maskTextClass: Ne,
            maskTextSelector: Qe,
            skipChild: Fe,
            inlineStylesheet: ge,
            maskInputOptions: Ue,
            maskTextFn: Ke,
            maskInputFn: ke,
            maskAllElementAttributes: de,
            maskAttributeFn: me,
            slimDOMOptions: Oe,
            dataURLOptions: Re,
            inlineImages: ue,
            recordCanvas: Ze,
            canvasMaskingConfigured: Se,
            preserveWhiteSpace: le,
            onSerialize: re,
            onIframeLoad: Ie,
            iframeLoadTimeout: De,
            onIframeListenerRegistered: be,
            onStylesheetLoad: ve,
            stylesheetLoadTimeout: ne,
            keepIframeSrcFn: ae,
            depth: we + 1,
            maxDepth: Je
          };
          if (Ce.type === ie.Element && "textarea" === Ce.tagName && void 0 !== Ce.attributes.value);
          else
            for (const Pe of Array.from(Ae.childNodes(ee))) {
              const ee = PP(Pe, Me);
              ee && Ce.childNodes.push(ee)
            }
          let oe = null;
          if (EM(ee) && (oe = Ae.shadowRoot(ee)))
            for (const ee of Array.from(Ae.childNodes(oe))) {
              const Pe = PP(ee, Me);
              Pe && (QM(oe) && (Pe.isShadow = !0), Ce.childNodes.push(Pe))
            }
        }
        const xe = Ae.parentNode(ee);
        if (xe && NM(xe) && QM(xe) && (Ce.isShadow = !0), Ce.type === ie.Element && "iframe" === Ce.tagName) {
          const Me = function(ee, Me, Pe) {
            const Be = () => {},
              fe = ee.contentWindow;
            if (!fe) return Be;
            let Ee;
            try {
              Ee = fe.document.readyState
            } catch (ee) {
              return Be
            }
            const Ne = () => Me();
            if ("complete" !== Ee) {
              let Be = !1,
                fe = null;
              const Ee = () => {
                  Be || (Be = !0, null !== fe && (clearTimeout(fe), fe = null), jM(ee, "load", Qe), ee.addEventListener("load", Ne), Me())
                },
                Qe = () => Ee();
              return fe = setTimeout(Ee, Pe), ee.addEventListener("load", Qe), () => {
                null !== fe && (clearTimeout(fe), fe = null), Be ? jM(ee, "load", Ne) : (Be = !0, jM(ee, "load", Qe))
              }
            }
            const Qe = "about:blank";
            let Fe;
            try {
              Fe = fe.location.href
            } catch (ee) {
              return Be
            }
            if (Fe !== Qe || ee.src === Qe || "" === ee.src) {
              const Pe = setTimeout(Me, 0);
              return ee.addEventListener("load", Ne), () => {
                clearTimeout(Pe), jM(ee, "load", Ne)
              }
            }
            return ee.addEventListener("load", Ne), () => {
              jM(ee, "load", Ne)
            }
          }(ee, (() => {
            const Me = ee.contentDocument;
            if (Me && Ie) {
              const Pe = PP(Me, {
                doc: Me,
                mirror: Be,
                blockClass: fe,
                blockSelector: Ee,
                needsMask: Xe,
                maskTextClass: Ne,
                maskTextSelector: Qe,
                skipChild: !1,
                inlineStylesheet: ge,
                maskInputOptions: Ue,
                maskTextFn: Ke,
                maskInputFn: ke,
                maskAllElementAttributes: de,
                maskAttributeFn: me,
                slimDOMOptions: Oe,
                dataURLOptions: Re,
                inlineImages: ue,
                recordCanvas: Ze,
                canvasMaskingConfigured: Se,
                preserveWhiteSpace: le,
                onSerialize: re,
                onIframeLoad: Ie,
                iframeLoadTimeout: De,
                onIframeListenerRegistered: be,
                onStylesheetLoad: ve,
                stylesheetLoadTimeout: ne,
                keepIframeSrcFn: ae,
                depth: we + 1,
                maxDepth: Je
              });
              Pe && Ie(ee, Pe)
            }
          }), De);
          null == be || be(ee, Me)
        }
        return Ce.type === ie.Element && "link" === Ce.tagName && zM(Ce.attributes.rel) && function(Me, Fe, ie) {
          if (sM.has(Me)) return;
          let be;
          try {
            be = Me.sheet
          } catch (ee) {
            return
          }
          if (be) return;
          const Ae = new AbortController;
          let oe = !1;
          const Ge = () => {
              if (!oe) {
                oe = !0;
                try {
                  (() => {
                    if (ve) {
                      const Me = PP(ee, {
                        doc: Pe,
                        mirror: Be,
                        blockClass: fe,
                        blockSelector: Ee,
                        needsMask: Xe,
                        maskTextClass: Ne,
                        maskTextSelector: Qe,
                        skipChild: !1,
                        inlineStylesheet: ge,
                        maskInputOptions: Ue,
                        maskTextFn: Ke,
                        maskInputFn: ke,
                        maskAllElementAttributes: de,
                        maskAttributeFn: me,
                        slimDOMOptions: Oe,
                        dataURLOptions: Re,
                        inlineImages: ue,
                        recordCanvas: Ze,
                        canvasMaskingConfigured: Se,
                        preserveWhiteSpace: le,
                        onSerialize: re,
                        onIframeLoad: Ie,
                        iframeLoadTimeout: De,
                        onStylesheetLoad: ve,
                        stylesheetLoadTimeout: ne,
                        keepIframeSrcFn: ae,
                        depth: we,
                        maxDepth: Je
                      });
                      Me && ve(ee, Me)
                    }
                  })()
                } finally {
                  sM.delete(Me), Ae.abort()
                }
              }
            },
            Ve = setTimeout(Ge, ie);
          Ae.signal.addEventListener("abort", (() => clearTimeout(Ve)), {
            once: !0
          }), Me.addEventListener("load", Ge, {
            signal: Ae.signal,
            once: !0
          }), sM.set(Me, Ae)
        }(ee, 0, ne), Ce
      }

      function BP(ee) {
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
      var fP = class ee {
        constructor() {
          fM(this, "parentElement", null), fM(this, "parentNode", null), fM(this, "ownerDocument", void 0), fM(this, "firstChild", null), fM(this, "lastChild", null), fM(this, "previousSibling", null), fM(this, "nextSibling", null), fM(this, "ELEMENT_NODE", 1), fM(this, "TEXT_NODE", 3), fM(this, "nodeType", void 0), fM(this, "nodeName", void 0), fM(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ee = [];
          let Me = this.firstChild;
          for (; Me;) ee.push(Me), Me = Me.nextSibling;
          return ee
        }
        contains(Me) {
          if (!(Me instanceof ee)) return !1;
          if (Me.ownerDocument !== this.ownerDocument) return !1;
          if (Me === this) return !0;
          for (; Me.parentNode;) {
            if (Me.parentNode === this) return !0;
            Me = Me.parentNode
          }
          return !1
        }
        appendChild(ee) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ee, Me) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ee) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function EP(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Be = {
          capture: !0,
          passive: !0
        };
        return Pe.addEventListener(ee, Me, Be), () => NP(Pe, ee, Me, Be)
      }

      function NP(ee, Me, Pe, Be) {
        QP((() => {
          const fe = ee.removeEventListener;
          "function" == typeof fe && (void 0 !== Be ? fe.call(ee, Me, Pe, Be) : fe.call(ee, Me, Pe))
        }))
      }

      function QP(ee) {
        try {
          ee()
        } catch (ee) {
          if (!(ee instanceof DOMException && "SecurityError" === ee.name)) throw ee
        }
      }

      function FP(ee) {
        ee.forEach((ee => {
          if ("function" == typeof ee) try {
            ee()
          } catch (ee) {}
        }))
      }
      var gP = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        UP = {
          map: {},
          getId: () => (console.warn(gP), -1),
          EEe: () => (console.warn(gP), null),
          removeNodeFromMap() {
            console.warn(gP)
          },
          has: () => (console.warn(gP), !1),
          reset() {
            console.warn(gP)
          }
        };

      function KP(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Be = null,
          fe = 0;
        return function() {
          for (var Ee = arguments.length, Ne = new Array(Ee), Qe = 0; Qe < Ee; Qe++) Ne[Qe] = arguments[Qe];
          const Fe = Date.now();
          fe || !1 !== Pe.leading || (fe = Fe);
          const ge = Me - (Fe - fe),
            Ue = this;
          0 >= ge || ge > Me ? (Be && (clearTimeout(Be), Be = null), fe = Fe, ee.apply(Ue, Ne)) : Be || !1 === Pe.trailing || (Be = setTimeout((() => {
            fe = !1 === Pe.leading ? 0 : Date.now(), Be = null, ee.apply(Ue, Ne)
          }), ge))
        }
      }

      function kP(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Ee = fe.Object.getOwnPropertyDescriptor(ee, Me),
          Ne = () => kP(ee, Me, Ee || {}, !0);
        if (Be) return fe.Object.defineProperty(ee, Me, Pe), Ne;
        const Qe = function(ee) {
          let Me = "function" == typeof ee.setTimeout ? ee.setTimeout : void 0;
          try {
            var Pe, Be;
            const fe = null === (Pe = ee.Zone) || void 0 === Pe || null === (Be = Pe.__symbol__) || void 0 === Be ? void 0 : Be.call(Pe, "setTimeout"),
              Ee = fe ? ee[fe] : void 0;
            "function" == typeof Ee && (Me = Ee)
          } catch (ee) {}
          if (!Me) return () => {};
          const fe = Me;
          return Me => {
            try {
              fe.call(ee, Me, 0)
            } catch (ee) {}
          }
        }(fe);
        return fe.Object.defineProperty(ee, Me, {
          set(ee) {
            if (Qe((() => {
                try {
                  Pe.set.call(this, ee)
                } catch (ee) {}
              })), Ee && Ee.set) {
              if (Ee.get) try {
                Ee.get.call(this)
              } catch (ee) {
                return
              }
              Ee.set.call(this, ee)
            }
          }
        }), Ne
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (UP = new Proxy(UP, {
        get: (ee, Me, Pe) => ("map" === Me && console.warn(gP), Reflect.get(ee, Me, Pe))
      }));
      var iP = Date.now;

      function dP(ee) {
        var Me, Pe, Be, fe;
        const Ee = ee.document;
        return {
          left: Ee.scrollingElement ? Ee.scrollingElement.scrollLeft : void 0 !== ee.pageXOffset ? ee.pageXOffset : Ee.documentElement.scrollLeft || (null == Ee ? void 0 : Ee.body) && (null === (Me = Ae.parentElement(Ee.body)) || void 0 === Me ? void 0 : Me.scrollLeft) || (null == Ee || null === (Pe = Ee.body) || void 0 === Pe ? void 0 : Pe.scrollLeft) || 0,
          top: Ee.scrollingElement ? Ee.scrollingElement.scrollTop : void 0 !== ee.pageYOffset ? ee.pageYOffset : (null == Ee ? void 0 : Ee.documentElement.scrollTop) || (null == Ee ? void 0 : Ee.body) && (null === (Be = Ae.parentElement(Ee.body)) || void 0 === Be ? void 0 : Be.scrollTop) || (null == Ee || null === (fe = Ee.body) || void 0 === fe ? void 0 : fe.scrollTop) || 0
        }
      }

      function mP() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function OP() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function RP(ee) {
        return ee ? ee.nodeType === ee.ELEMENT_NODE ? ee : Ae.parentElement(ee) : null
      }

      function uP(ee, Me, Pe, Be) {
        if (!ee) return !1;
        const fe = RP(ee);
        if (!fe) return !1;
        try {
          if ("string" == typeof Me) {
            if (fe.classList.contains(Me)) return !0;
            if (Be && null !== fe.closest("." + Me)) return !0
          } else if (pM(fe, Me, Be)) return !0
        } catch (ee) {}
        if (Pe) {
          if (fe.matches(Pe)) return !0;
          if (Be && null !== fe.closest(Pe)) return !0
        }
        return !1
      }

      function ZP(ee, Me, Pe) {
        return !("TITLE" !== ee.tagName || !Pe.headTitleMutations) || -2 === Me.getId(ee)
      }

      function SP(ee, Me) {
        if (NM(ee)) return !1;
        const Pe = Me.getId(ee);
        if (!Me.has(Pe)) return !0;
        const Be = Ae.parentNode(ee);
        return (!Be || Be.nodeType !== ee.DOCUMENT_NODE) && (!Be || SP(Be, Me))
      }

      function rP(ee) {
        return Boolean(ee.changedTouches)
      }

      function IP(ee, Me) {
        return Boolean("IFRAME" === ee.nodeName && Me.getMeta(ee))
      }

      function DP(ee, Me) {
        return Boolean("LINK" === ee.nodeName && ee.nodeType === ee.ELEMENT_NODE && ee.getAttribute && "stylesheet" === ee.getAttribute("rel") && Me.getMeta(ee))
      }

      function bP(ee) {
        return !!ee && (ee instanceof fP && "shadowRoot" in ee ? Boolean(ee.shadowRoot) : Boolean(Ae.shadowRoot(ee)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (iP = () => (new Date).getTime());
      var vP = class {
        constructor() {
          fM(this, "id", 1), fM(this, "styleIDMap", new WeakMap), fM(this, "idStyleMap", new Map)
        }
        getId(ee) {
          var Me;
          return null !== (Me = this.styleIDMap.get(ee)) && void 0 !== Me ? Me : -1
        }
        has(ee) {
          return this.styleIDMap.has(ee)
        }
        add(ee, Me) {
          if (this.has(ee)) return this.getId(ee);
          let Pe;
          return Pe = void 0 === Me ? this.id++ : Me, this.styleIDMap.set(ee, Pe), this.idStyleMap.set(Pe, ee), Pe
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

      function nP(ee) {
        var Me;
        let Pe = null;
        return "getRootNode" in ee && (null === (Me = Ae.getRootNode(ee)) || void 0 === Me ? void 0 : Me.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Ae.host(Ae.getRootNode(ee)) && (Pe = Ae.host(Ae.getRootNode(ee))), Pe
      }

      function AP(ee) {
        const Me = ee.ownerDocument;
        if (!Me) return !1;
        if (Ae.contains(Me, ee)) return !0;
        const Pe = Ae.isConnected(ee);
        return "boolean" == typeof Pe ? Pe : function(ee) {
          const Me = ee.ownerDocument;
          if (!Me) return !1;
          const Pe = function(ee) {
            let Me, Pe = ee;
            for (; Me = nP(Pe);) Pe = Me;
            return Pe
          }(ee);
          return Ae.contains(Me, Pe)
        }(ee)
      }

      function aP(ee) {
        return "__ln" in ee
      }
      var oP, wP = class {
          constructor() {
            fM(this, "length", 0), fM(this, "head", null), fM(this, "tail", null)
          }
          get(ee) {
            if (ee >= this.length) throw new Error("Position outside of list range");
            let Me = this.head;
            for (let Pe = 0; ee > Pe; Pe++) Me = (null == Me ? void 0 : Me.next) || null;
            return Me
          }
          addNode(ee) {
            const Me = {
              value: ee,
              previous: null,
              next: null
            };
            if (ee.__ln = Me, ee.previousSibling && aP(ee.previousSibling)) {
              const Pe = ee.previousSibling.__ln.next;
              Me.next = Pe, Me.previous = ee.previousSibling.__ln, ee.previousSibling.__ln.next = Me, Pe && (Pe.previous = Me)
            } else if (ee.nextSibling && aP(ee.nextSibling) && ee.nextSibling.__ln.previous) {
              const Pe = ee.nextSibling.__ln.previous;
              Me.previous = Pe, Me.next = ee.nextSibling.__ln, ee.nextSibling.__ln.previous = Me, Pe && (Pe.next = Me)
            } else this.head && (this.head.previous = Me), Me.next = this.head, this.head = Me;
            null === Me.next && (this.tail = Me), this.length++
          }
          removeNode(ee) {
            const Me = ee.__ln;
            this.head && (Me.previous ? (Me.previous.next = Me.next, Me.next ? Me.next.previous = Me.previous : this.tail = Me.previous) : (this.head = Me.next, this.head ? this.head.previous = null : this.tail = null), ee.__ln && delete ee.__ln, this.length--)
          }
        },
        JP = (ee, Me) => `${ee}@${Me}`,
        XP = class {
          constructor() {
            fM(this, "frozen", !1), fM(this, "locked", !1), fM(this, "texts", []), fM(this, "attributes", []), fM(this, "attributeMap", new WeakMap), fM(this, "generatedAttributes", new WeakMap), fM(this, "removes", []), fM(this, "mapRemoves", new Set), fM(this, "movedMap", {}), fM(this, "addedSet", new Set), fM(this, "movedSet", new Set), fM(this, "droppedSet", new Set), fM(this, "removesSubTreeCache", new Set), fM(this, "mutationCb", void 0), fM(this, "blockClass", void 0), fM(this, "blockSelector", void 0), fM(this, "maskTextClass", void 0), fM(this, "maskTextSelector", void 0), fM(this, "inlineStylesheet", void 0), fM(this, "maskInputOptions", void 0), fM(this, "maskTextFn", void 0), fM(this, "maskInputFn", void 0), fM(this, "maskAllElementAttributes", void 0), fM(this, "maskAttributeFn", void 0), fM(this, "keepIframeSrcFn", void 0), fM(this, "recordCanvas", void 0), fM(this, "canvasMaskingConfigured", void 0), fM(this, "inlineImages", void 0), fM(this, "slimDOMOptions", void 0), fM(this, "dataURLOptions", void 0), fM(this, "doc", void 0), fM(this, "mirror", void 0), fM(this, "iframeManager", void 0), fM(this, "stylesheetManager", void 0), fM(this, "shadowDomManager", void 0), fM(this, "canvasManager", void 0), fM(this, "processedNodeManager", void 0), fM(this, "unattachedDoc", void 0), fM(this, "canvasManagerReleased", !1), fM(this, "processMutations", (ee => {
              ee.forEach(this.processMutation), this.emit()
            })), fM(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ee = ae(),
                Me = Xe();
              try {
                this.processBufferedMutations()
              } finally {
                Pe = ae() - ee, Be = Me, Ge > 0 || le(Pe, null != Be ? Be : oe) || Pe > He.slowestBatchMs && (He.slowestBatchMs = Pe)
              }
              var Pe, Be
            })), fM(this, "processBufferedMutations", (() => {
              const ee = [],
                Me = new Set,
                Pe = new wP,
                Be = ee => {
                  let Me = ee,
                    Pe = -2;
                  for (; - 2 === Pe;) Me = Me && Me.nextSibling, Pe = Me && this.mirror.getId(Me);
                  return Pe
                };
              let fe;
              const Ee = Ee => {
                var Ne;
                const Qe = Ae.parentNode(Ee);
                if (!Qe || !AP(Ee) || "TEXTAREA" === Qe.tagName) return;
                if (this.isBlockedAtEmission(Qe)) return;
                const Fe = NM(Qe) ? this.mirror.getId(nP(Ee)) : this.mirror.getId(Qe),
                  ge = Be(Ee);
                if (-1 === Fe || -1 === ge) return Pe.addNode(Ee);
                null !== (Ne = fe) && void 0 !== Ne || (fe = {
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
                    IP(ee, this.mirror) && this.iframeManager.addIframe(ee), DP(ee, this.mirror) && this.stylesheetManager.trackLinkElement(ee), bP(ee) && !uP(ee, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Ae.shadowRoot(ee), this.doc)
                  },
                  onIframeLoad: (ee, Me) => {
                    this.iframeManager.attachIframe(ee, Me), this.shadowDomManager.observeAttachShadow(ee)
                  },
                  onIframeListenerRegistered: (ee, Me) => {
                    this.iframeManager.registerLoadListenerDisposer(ee, Me)
                  },
                  onStylesheetLoad: (ee, Me) => {
                    this.stylesheetManager.attachLinkElement(ee, Me)
                  }
                });
                const Ue = PP(Ee, fe);
                Ue && (ee.push({
                  parentId: Fe,
                  nextId: ge,
                  node: Ue
                }), Me.add(Ue.id))
              };
              for (const Fe of this.mapRemoves) this.mapRemoves.delete(Fe), this.mirror.removeNodeFromMap(Fe);
              for (const Fe of this.movedSet) GP(this.removesSubTreeCache, Fe) && !this.movedSet.has(Ae.parentNode(Fe)) || Ee(Fe);
              for (const Fe of this.addedSet) VP(this.droppedSet, Fe) || GP(this.removesSubTreeCache, Fe) ? VP(this.movedSet, Fe) ? Ee(Fe) : this.droppedSet.add(Fe) : Ee(Fe);
              let Ne = null;
              for (; Pe.length;) {
                let ee = null;
                if (Ne) {
                  const Me = this.mirror.getId(Ae.parentNode(Ne.value)),
                    Pe = Be(Ne.value); - 1 !== Me && -1 !== Pe && (ee = Ne)
                }
                if (!ee) {
                  let Me = Pe.tail;
                  for (; Me;) {
                    const Pe = Me;
                    if (Me = Me.previous, Pe) {
                      const Me = this.mirror.getId(Ae.parentNode(Pe.value));
                      if (-1 === Be(Pe.value)) continue;
                      if (-1 !== Me) {
                        ee = Pe;
                        break
                      } {
                        const Me = Ae.parentNode(Pe.value);
                        if (Me && Me.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Be = Ae.host(Me);
                          if (-1 !== this.mirror.getId(Be)) {
                            ee = Pe;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ee) {
                  for (; Pe.head;) Pe.removeNode(Pe.head.value);
                  break
                }
                Ne = ee.previous, Pe.removeNode(ee.value), Ee(ee.value)
              }
              const Qe = {
                texts: this.texts.filter((ee => !this.isBlockedAtEmission(ee.node))).map((ee => {
                  const Me = ee.node,
                    Pe = Ae.parentNode(Me);
                  return Pe && "TEXTAREA" === Pe.tagName && this.genTextAreaValueMutation(Pe), {
                    id: this.mirror.getId(Me),
                    value: ee.value
                  }
                })).filter((ee => !Me.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
                attributes: this.attributes.filter((ee => !this.isBlockedAtEmission(ee.node))).map((ee => {
                  const {
                    attributes: Me
                  } = ee;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Me.style) {
                    const Pe = JSON.stringify(ee.styleDiff),
                      Be = JSON.stringify(ee._unchangedStyles);
                    Me.style.length > Pe.length && (Pe + Be).split("var(").length === Me.style.split("var(").length && (Me.style = ee.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Be, fe] of Object.entries(Me))
                      if ("string" == typeof fe || null === fe) {
                        var Pe;
                        Me[Be] = IM({
                          element: ee.node,
                          name: Be,
                          value: fe,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Pe = this.generatedAttributes.get(ee.node)) || void 0 === Pe ? void 0 : Pe.has(Be)
                        })
                      } return {
                    id: this.mirror.getId(ee.node),
                    attributes: Me
                  }
                })).filter((ee => !Me.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
                removes: this.removes,
                adds: ee
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Qe.texts.length || Qe.attributes.length || Qe.removes.length || Qe.adds.length) && this.mutationCb(Qe)
            })), fM(this, "bufferBelongsToIframe", (ee => this.doc === ee.contentDocument)), fM(this, "genTextAreaValueMutation", (ee => {
              let Me = this.attributeMap.get(ee);
              Me || (Me = {
                node: ee,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Me), this.attributeMap.set(ee, Me));
              const Pe = Array.from(Ae.childNodes(ee), (ee => Ae.textContent(ee) || "")).join("");
              Me.attributes.value = ZM({
                element: ee,
                maskInputOptions: this.maskInputOptions,
                tagName: ee.tagName,
                type: bM(ee),
                value: Pe,
                maskInputFn: this.maskInputFn
              })
            })), fM(this, "processMutation", (ee => {
              if (!ZP(ee.target, this.mirror, this.slimDOMOptions)) switch (ee.type) {
                case "characterData": {
                  const Me = Ae.textContent(ee.target);
                  uP(ee.target, this.blockClass, this.blockSelector, !1) || Me === ee.oldValue || this.texts.push({
                    value: cM(ee.target, this.maskTextClass, this.maskTextSelector, !0) && Me ? this.maskTextFn ? this.maskTextFn(Me, RP(ee.target)) : Me.replace(/[\S]/g, "*") : Me,
                    node: ee.target
                  });
                  break
                }
                case "attributes": {
                  var Me;
                  const Be = ee.target,
                    fe = SM(Be.tagName),
                    Ee = ee.attributeName,
                    Ne = null !== (Me = ee.attributeNamespace) && void 0 !== Me ? Me : null;
                  let Qe = function(ee, Me, Pe) {
                      if (!Pe) return Me;
                      const Be = ee.getAttributeNodeNS(Pe, Me);
                      if (Be) return Be.name;
                      if ("http://www.w3.org/1999/xlink" === Pe) return `xlink:${Me}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Pe) return `xml:${Me}`;
                      if ("http://www.w3.org/2000/xmlns/" === Pe) return "xmlns" === Me ? Me : `xmlns:${Me}`;
                      const fe = ee.lookupPrefix(Pe);
                      return fe ? `${fe}:${Me}` : Me
                    }(Be, Ee, Ne),
                    Fe = Ne ? Be.getAttributeNS(Ne, Ee) : ee.target.getAttribute(Ee);
                  if ("value" === Qe) {
                    const ee = Be,
                      Me = bM(ee);
                    Fe = ZM({
                      element: ee,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Be.tagName,
                      type: Me,
                      value: Fe,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (uP(ee.target, this.blockClass, this.blockSelector, !1) || Fe === ee.oldValue) return;
                  let ge = this.attributeMap.get(ee.target);
                  const Ue = "iframe" === fe && "src" === Qe;
                  if (Ue && !this.keepIframeSrcFn(Fe) && Be.contentDocument) return;
                  if ("type" === Qe && "input" === fe && "password" === (ee.oldValue || "").toLowerCase() && Be.setAttribute("data-rr-is-password", "true"), !qM(fe, Qe)) {
                    var Pe;
                    ge || (ge = {
                      node: ee.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(ge), this.attributeMap.set(ee.target, ge));
                    const Me = HM(this.doc, fe, SM(Qe), Fe, Be, this.dataURLOptions);
                    if (Ue && !this.keepIframeSrcFn(Fe) && (Qe = "rr_src"), ge.attributes[Qe] = Me, null === (Pe = this.generatedAttributes.get(ee.target)) || void 0 === Pe || Pe.delete(Qe), "style" === Qe) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ee) {
                        this.unattachedDoc = this.doc
                      }
                      const Me = this.unattachedDoc.createElement("span"),
                        Pe = Be.style;
                      ee.oldValue && (Me.style.cssText = ee.oldValue);
                      for (const ee of Array.from(Pe)) {
                        const Be = Pe.getPropertyValue(ee),
                          fe = Pe.getPropertyPriority(ee);
                        Be !== Me.style.getPropertyValue(ee) || fe !== Me.style.getPropertyPriority(ee) ? ge.styleDiff[ee] = "" === fe ? Be : [Be, fe] : ge._unchangedStyles[ee] = [Be, fe]
                      }
                      for (const ee of Array.from(Me.style)) "" === Pe.getPropertyValue(ee) && (ge.styleDiff[ee] = !1)
                    } else if ("open" === Qe && "dialog" === fe) {
                      ge.attributes.rr_open_mode = Be.matches("dialog:modal") ? "modal" : "non-modal";
                      let Me = this.generatedAttributes.get(ee.target);
                      Me || (Me = new Set, this.generatedAttributes.set(ee.target, Me)), Me.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (uP(ee.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ee.target.tagName) return void this.genTextAreaValueMutation(ee.target);
                  ee.addedNodes.forEach((Me => this.genAdds(Me, ee.target))), ee.removedNodes.forEach((Me => {
                    const Pe = this.mirror.getId(Me),
                      Be = NM(ee.target) ? this.mirror.getId(Ae.host(ee.target)) : this.mirror.getId(ee.target);
                    uP(ee.target, this.blockClass, this.blockSelector, !1) || ZP(Me, this.mirror, this.slimDOMOptions) || ! function(ee, Me) {
                      return -1 !== Me.getId(ee)
                    }(Me, this.mirror) || (this.addedSet.has(Me) ? (lP(this.addedSet, Me), this.droppedSet.add(Me)) : this.addedSet.has(ee.target) && -1 === Pe || SP(ee.target, this.mirror) || (this.movedSet.has(Me) && this.movedMap[JP(Pe, Be)] ? lP(this.movedSet, Me) : (this.removes.push({
                      parentId: Be,
                      id: Pe,
                      isShadow: !(!NM(ee.target) || !QM(ee.target)) || void 0
                    }), function(ee, Me) {
                      const Pe = [ee];
                      for (; Pe.length;) {
                        const ee = Pe.pop();
                        Me.has(ee) || (Me.add(ee), Ae.childNodes(ee).forEach((ee => Pe.push(ee))))
                      }
                    }(Me, this.removesSubTreeCache))), this.mapRemoves.add(Me))
                  }))
              }
            })), fM(this, "genAdds", ((ee, Me) => {
              if (!this.processedNodeManager.inOtherBuffer(ee, this)) {
                if (this.addedSet.has(ee)) return this.addedSet.delete(ee), void this.addedSet.add(ee);
                if (!this.movedSet.has(ee)) {
                  if (this.mirror.hasNode(ee)) {
                    if (ZP(ee, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ee);
                    let Pe = null;
                    Me && this.mirror.hasNode(Me) && (Pe = this.mirror.getId(Me)), Pe && -1 !== Pe && (this.movedMap[JP(this.mirror.getId(ee), Pe)] = !0)
                  } else this.addedSet.add(ee), this.droppedSet.delete(ee);
                  if (!uP(ee, this.blockClass, this.blockSelector, !1)) {
                    if (ee.nodeType === ee.TEXT_NODE) return;
                    const Me = Ae.childNodes(ee);
                    for (let ee = 0, Pe = Me.length; Pe > ee; ee++) {
                      const Pe = Me[ee];
                      Pe && this.genAdds(Pe)
                    }
                    if (bP(ee)) {
                      const Me = Ae.childNodes(Ae.shadowRoot(ee));
                      for (let Pe = 0, Be = Me.length; Be > Pe; Pe++) {
                        const Be = Me[Pe];
                        Be && (this.processedNodeManager.add(Be, this), this.genAdds(Be, ee))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ee) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Me => {
              this[Me] = ee[Me]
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
            const Me = this.blockClass,
              Pe = Me && "string" != typeof Me && (Me.global || Me.sticky) ? new RegExp(Me) : null;
            for (; ee;) {
              if (Pe && (Pe.lastIndex = 0), uP(ee, Pe || Me, this.blockSelector, !0)) return !0;
              const Be = "getRootNode" in ee ? Ae.getRootNode(ee) : null;
              ee = (null == Be ? void 0 : Be.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Ae.host(Be) : null
            }
            return !1
          }
        };

      function lP(ee, Me) {
        const Pe = [Me];
        for (; Pe.length;) {
          const Me = Pe.pop();
          if (ee.delete(Me), Me.nodeType === Me.TEXT_NODE) continue;
          const Be = Ae.childNodes(Me);
          for (let ee = 0, fe = Be.length; fe > ee; ee++) {
            const Me = Be[ee];
            Me && Pe.push(Me)
          }
        }
      }

      function GP(ee, Me, Pe) {
        return 0 !== ee.size && function(ee, Me) {
          const Pe = Ae.parentNode(Me);
          return !!Pe && ee.has(Pe)
        }(ee, Me)
      }

      function VP(ee, Me) {
        if (0 === ee.size) return !1;
        let Pe = Ae.parentNode(Me);
        for (; Pe;) {
          if (ee.has(Pe)) return !0;
          Pe = Ae.parentNode(Pe)
        }
        return !1
      }
      var yP = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return oP ? function() {
            try {
              return ee(...arguments)
            } catch (ee) {
              if (oP && !0 === oP(ee, Me)) return;
              throw ee
            }
          } : ee
        },
        LP = [];

      function CP(ee) {
        try {
          if ("composedPath" in ee) {
            const Me = ee.composedPath();
            if (Me.length) return Me[0]
          } else if ("path" in ee && ee.path.length) return ee.path[0]
        } catch (ee) {}
        return ee && ee.target
      }

      function WP(ee, Me) {
        const Pe = new XP;
        let Be;
        Pe.init(ee);
        try {
          Be = new(ve())(yP(Pe.processMutations.bind(Pe)));
          const fe = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ee.attributeFilter && ee.attributeFilter.length > 0 && (fe.attributeFilter = ee.attributeFilter), Be.observe(Me, fe), LP.push(Pe), {
            observer: Be,
            buffer: Pe
          }
        } catch (ee) {
          try {
            null == Be || Be.disconnect(), Pe.destroy(), Pe.reset()
          } catch (ee) {}
          throw ee
        }
      }

      function YP(ee) {
        let {
          scrollCb: Me,
          doc: Pe,
          mirror: Be,
          blockClass: fe,
          blockSelector: Ee,
          sampling: Ne
        } = ee;
        const Qe = new Map,
          Fe = ee => {
            const Ne = CP(ee);
            if (!Ne || uP(Ne, fe, Ee, !0)) return;
            const Fe = Be.getId(Ne);
            let ge, Ue;
            if (Ne === Pe && Pe.defaultView) {
              const ee = dP(Pe.defaultView);
              ge = ee.left, Ue = ee.top
            } else ge = Ne.scrollLeft, Ue = Ne.scrollTop;
            const Ke = `${ge},${Ue}`;
            Qe.get(Fe) !== Ke && (Qe.set(Fe, Ke), Me({
              id: Fe,
              x: ge,
              y: Ue
            }))
          },
          ge = [EP("scroll", yP(KP(yP((ee => Fe(ee))), Ne.scroll || 100)), Pe)];
        return "onscrollend" in Pe && ge.push(EP("scrollend", yP(Fe), Pe)), () => ge.forEach((ee => ee()))
      }

      function TP(ee, Me) {
        for (let Pe = LP.length - 1; Pe >= 0; Pe--) {
          const Be = LP[Pe];
          if (!Be) continue;
          let fe = Be.bufferBelongsToIframe(ee);
          !fe && Me && Me.has(Be.bufferDoc()) && (fe = !0), fe && (Be.reset(), LP.splice(Pe, 1))
        }
      }
      var xP = ["INPUT", "TEXTAREA", "SELECT"],
        HP = new WeakMap;

      function qP(ee) {
        return function ee(Me, Pe) {
          if (sP("CSSGroupingRule") && Me.parentRule instanceof CSSGroupingRule || sP("CSSMediaRule") && Me.parentRule instanceof CSSMediaRule || sP("CSSSupportsRule") && Me.parentRule instanceof CSSSupportsRule || sP("CSSConditionRule") && Me.parentRule instanceof CSSConditionRule) {
            const Be = Array.from(Me.parentRule.cssRules).indexOf(Me);
            return Pe.unshift(Be), ee(Me.parentRule, Pe)
          }
          if (Me.parentStyleSheet) {
            const ee = Array.from(Me.parentStyleSheet.cssRules).indexOf(Me);
            Pe.unshift(ee)
          }
          return Pe
        }(ee, [])
      }

      function zP(ee, Me, Pe) {
        let Be, fe;
        return ee ? (ee.ownerNode ? Be = Me.getId(ee.ownerNode) : fe = Pe.getId(ee), {
          styleId: fe,
          id: Be
        }) : {}
      }

      function pP(ee, Me) {
        let {
          mirror: Pe,
          stylesheetManager: Be
        } = ee;
        var fe, Ee;
        let Ne = null;
        Ne = Pe.getId("#document" === Me.nodeName ? Me : Ae.host(Me));
        const Qe = "#document" === Me.nodeName ? null === (fe = Me.defaultView) || void 0 === fe ? void 0 : fe.Document : null === (Ee = Me.ownerDocument) || void 0 === Ee || null === (Ee = Ee.defaultView) || void 0 === Ee ? void 0 : Ee.ShadowRoot,
          Fe = (null == Qe ? void 0 : Qe.prototype) ? Object.getOwnPropertyDescriptor(null == Qe ? void 0 : Qe.prototype, "adoptedStyleSheets") : void 0;
        return null !== Ne && -1 !== Ne && Qe && Fe ? (Object.defineProperty(Me, "adoptedStyleSheets", {
          configurable: Fe.configurable,
          enumerable: Fe.enumerable,
          get() {
            var ee;
            return null === (ee = Fe.get) || void 0 === ee ? void 0 : ee.call(this)
          },
          set(ee) {
            let Me;
            try {
              var Pe;
              Me = null === (Pe = Fe.set) || void 0 === Pe ? void 0 : Pe.call(this, ee)
            } catch (ee) {
              if (ee && "object" == typeof ee && "NotAllowedError" === ee.name) return;
              throw ee
            }
            if (null !== Ne && -1 !== Ne) try {
              Be.adoptStyleSheets(ee, Ne)
            } catch (ee) {}
            return Me
          }
        }), yP((() => {
          Object.defineProperty(Me, "adoptedStyleSheets", {
            configurable: Fe.configurable,
            enumerable: Fe.enumerable,
            get: Fe.get,
            set: Fe.set
          })
        }))) : () => {}
      }
      var cP = new Set;

      function jP(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Pe = ee.doc.defaultView;
        if (!Pe) return () => {};
        let fe, Ee;
        ! function(ee, Me) {
          const {
            mutationCb: Pe,
            mousemoveCb: Be,
            mouseInteractionCb: fe,
            scrollCb: Ee,
            viewportResizeCb: Ne,
            inputCb: Qe,
            mediaInteractionCb: Fe,
            styleSheetRuleCb: ge,
            styleDeclarationCb: Ue,
            canvasMutationCb: Ke,
            fontCb: ke,
            selectionCb: ie,
            customElementCb: de
          } = ee;
          ee.mutationCb = function() {
            Me.mutation && Me.mutation(...arguments), Pe(...arguments)
          }, ee.mousemoveCb = function() {
            Me.mousemove && Me.mousemove(...arguments), Be(...arguments)
          }, ee.mouseInteractionCb = function() {
            Me.mouseInteraction && Me.mouseInteraction(...arguments), fe(...arguments)
          }, ee.scrollCb = function() {
            Me.scroll && Me.scroll(...arguments), Ee(...arguments)
          }, ee.viewportResizeCb = function() {
            Me.viewportResize && Me.viewportResize(...arguments), Ne(...arguments)
          }, ee.inputCb = function() {
            Me.input && Me.input(...arguments), Qe(...arguments)
          }, ee.mediaInteractionCb = function() {
            Me.mediaInteaction && Me.mediaInteaction(...arguments), Fe(...arguments)
          }, ee.styleSheetRuleCb = function() {
            Me.styleSheetRule && Me.styleSheetRule(...arguments), ge(...arguments)
          }, ee.styleDeclarationCb = function() {
            Me.styleDeclaration && Me.styleDeclaration(...arguments), Ue(...arguments)
          }, ee.canvasMutationCb = function() {
            Me.canvasMutation && Me.canvasMutation(...arguments), Ke(...arguments)
          }, ee.fontCb = function() {
            Me.font && Me.font(...arguments), ke(...arguments)
          }, ee.selectionCb = function() {
            Me.selection && Me.selection(...arguments), ie(...arguments)
          }, ee.customElementCb = function() {
            Me.customElement && Me.customElement(...arguments), de(...arguments)
          }
        }(ee, Me);
        const Ne = [],
          Qe = yP((() => {
            try {
              if (Ee) try {
                Ee.destroy(), Ee.reset()
              } finally {
                const ee = LP.indexOf(Ee); - 1 !== ee && LP.splice(ee, 1)
              }
              ee.shadowDomManager.resetForDoc(ee.doc), null == fe || fe.disconnect()
            } finally {
              FP(Ne)
            }
          })),
          Ke = (ee, Me) => {
            const Pe = yP((() => {
              try {
                return Me()
              } catch (Me) {
                throw cP.add(ee), Me
              }
            }))();
            "function" == typeof Pe && Ne.push(Pe)
          };
        try {
          if (ee.recordDOM && Ke("mutation", (() => {
              const Me = WP(ee, ee.doc);
              fe = Me.observer, Ee = Me.buffer
            })), Ke("move", (() => function(ee) {
              let {
                mousemoveCb: Me,
                sampling: Pe,
                doc: Be,
                mirror: fe
              } = ee;
              if (!1 === Pe.mousemove) return () => {};
              const Ee = "number" == typeof Pe.mousemove ? Pe.mousemove : 50,
                Ne = "number" == typeof Pe.mousemoveCallback ? Pe.mousemoveCallback : 500;
              let Qe, ge = [];
              const Ue = KP(yP((ee => {
                  const Pe = Date.now() - Qe;
                  Me(ge.map((ee => (ee.timeOffset -= Pe, ee))), ee), ge = [], Qe = null
                })), Ne),
                Ke = yP(KP(yP((ee => {
                  const Me = CP(ee),
                    {
                      clientX: Pe,
                      clientY: Be
                    } = rP(ee) ? ee.changedTouches[0] : ee;
                  Qe || (Qe = iP()), ge.push({
                    x: Pe,
                    y: Be,
                    id: fe.getId(Me),
                    timeOffset: iP() - Qe
                  }), Ue("undefined" != typeof DragEvent && ee instanceof DragEvent ? Fe.Drag : ee instanceof MouseEvent ? Fe.MouseMove : Fe.TouchMove)
                })), Ee, {
                  trailing: !1
                })),
                ke = [EP("mousemove", Ke, Be), EP("touchmove", Ke, Be), EP("drag", Ke, Be)];
              return yP((() => {
                ke.forEach((ee => ee()))
              }))
            }(ee))), Ke("mouseInteraction", (() => function(ee) {
              let {
                mouseInteractionCb: Me,
                doc: Pe,
                mirror: fe,
                blockClass: Ee,
                blockSelector: Ne,
                sampling: Qe
              } = ee;
              if (!1 === Qe.mouseInteraction) return () => {};
              const Fe = !0 === Qe.mouseInteraction || void 0 === Qe.mouseInteraction ? {} : Qe.mouseInteraction,
                Ke = [];
              let ke = null;
              return Object.keys(ge).filter((ee => Number.isNaN(Number(ee)) && !ee.endsWith("_Departed") && !1 !== Fe[ee])).forEach((ee => {
                let Qe = SM(ee);
                const Fe = (ee => Pe => {
                  const Qe = CP(Pe);
                  if (uP(Qe, Ee, Ne, !0)) return;
                  let Fe = null,
                    Ke = ee;
                  if ("pointerType" in Pe) {
                    switch (Pe.pointerType) {
                      case "mouse":
                        Fe = Ue.Mouse;
                        break;
                      case "touch":
                        Fe = Ue.Touch;
                        break;
                      case "pen":
                        Fe = Ue.Pen
                    }
                    Fe === Ue.Touch && (ge[ee] === ge.MouseDown ? Ke = "TouchStart" : ge[ee] === ge.MouseUp && (Ke = "TouchEnd"))
                  } else rP(Pe) && (Fe = Ue.Touch);
                  null !== Fe ? (ke = Fe, (Ke.startsWith("Touch") && Fe === Ue.Touch || Ke.startsWith("Mouse") && Fe === Ue.Mouse) && (Fe = null)) : ge[ee] === ge.Click && (Fe = ke, ke = null);
                  const ie = rP(Pe) ? Pe.changedTouches[0] : Pe;
                  if (!ie) return;
                  const de = fe.getId(Qe),
                    {
                      clientX: me,
                      clientY: Oe
                    } = ie;
                  yP(Me)(Be({
                    type: ge[Ke],
                    id: de,
                    x: me,
                    y: Oe
                  }, null !== Fe && {
                    pointerType: Fe
                  }))
                })(ee);
                if (window.PointerEvent) switch (ge[ee]) {
                  case ge.MouseDown:
                  case ge.MouseUp:
                    Qe = Qe.replace("mouse", "pointer");
                    break;
                  case ge.TouchStart:
                  case ge.TouchEnd:
                    return
                }
                Ke.push(EP(Qe, Fe, Pe))
              })), yP((() => {
                Ke.forEach((ee => ee()))
              }))
            }(ee))), Ke("scroll", (() => YP(ee))), Ke("viewportResize", (() => function(ee, Me) {
              let {
                viewportResizeCb: Pe
              } = ee, {
                win: Be
              } = Me, fe = -1, Ee = -1;
              return EP("resize", yP(KP(yP((() => {
                const ee = mP(),
                  Me = OP();
                fe === ee && Ee === Me || (Pe({
                  width: Number(Me),
                  height: Number(ee)
                }), fe = ee, Ee = Me)
              })), 200)), Be)
            }(ee, {
              win: Pe
            }))), Ke("input", (() => function(ee) {
              let {
                inputCb: Me,
                doc: Pe,
                mirror: fe,
                blockClass: Ee,
                blockSelector: Ne,
                ignoreClass: Qe,
                ignoreSelector: Fe,
                maskInputOptions: ge,
                maskInputFn: Ue,
                sampling: Ke,
                userTriggeredOnInput: ke
              } = ee;

              function ie(ee) {
                let Me = CP(ee);
                const Be = ee.isTrusted,
                  fe = Pe.defaultView;
                if (Me && fe && !(Me instanceof fe.HTMLElement)) return;
                const Ke = Me && Me.tagName;
                if (Me && "OPTION" === Ke && (Me = Ae.parentElement(Me)), !Me || !Ke || 0 > xP.indexOf(Ke) || uP(Me, Ee, Ne, !0)) return;
                if (Me.classList.contains(Qe) || Fe && Me.matches(Fe)) return;
                let ie = Me.value,
                  me = !1;
                const Oe = bM(Me) || "";
                "radio" === Oe || "checkbox" === Oe ? me = Me.checked : (ge[Ke.toLowerCase()] || ge[Oe]) && (ie = ZM({
                  element: Me,
                  maskInputOptions: ge,
                  tagName: Ke,
                  type: Oe,
                  value: ie,
                  maskInputFn: Ue
                })), de(Me, ke ? {
                  text: ie,
                  isChecked: me,
                  userTriggered: Be
                } : {
                  text: ie,
                  isChecked: me
                });
                const Re = Me.name;
                "radio" === Oe && Re && me && Pe.querySelectorAll(`input[type="radio"][name="${Re}"]`).forEach((ee => {
                  if (ee !== Me) {
                    const Me = ee.value;
                    de(ee, ke ? {
                      text: Me,
                      isChecked: !me,
                      userTriggered: !1
                    } : {
                      text: Me,
                      isChecked: !me
                    })
                  }
                }))
              }

              function de(ee, Pe) {
                const Ee = HP.get(ee);
                if (!Ee || Ee.text !== Pe.text || Ee.isChecked !== Pe.isChecked) {
                  HP.set(ee, Pe);
                  const Ee = fe.getId(ee);
                  yP(Me)(Be(Be({}, Pe), {}, {
                    id: Ee
                  }))
                }
              }
              const me = ("last" === Ke.input ? ["change"] : ["input", "change"]).map((ee => EP(ee, yP(ie), Pe))),
                Oe = Pe.defaultView;
              if (!Oe) return () => {
                me.forEach((ee => ee()))
              };
              const Re = Oe.Object.getOwnPropertyDescriptor(Oe.HTMLInputElement.prototype, "value");
              return Re && Re.set && me.push(...[
                [Oe.HTMLInputElement.prototype, "value"],
                [Oe.HTMLInputElement.prototype, "checked"],
                [Oe.HTMLSelectElement.prototype, "value"],
                [Oe.HTMLTextAreaElement.prototype, "value"],
                [Oe.HTMLSelectElement.prototype, "selectedIndex"],
                [Oe.HTMLOptionElement.prototype, "selected"]
              ].map((ee => kP(ee[0], ee[1], {
                set() {
                  yP(ie)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Oe)))), yP((() => {
                FP(me)
              }))
            }(ee))), Ke("mediaInteraction", (() => function(ee) {
              let {
                mediaInteractionCb: Me,
                blockClass: Pe,
                blockSelector: Be,
                mirror: fe,
                sampling: Ee,
                doc: Ne
              } = ee;
              const Qe = yP((ee => KP(yP((Ee => {
                  const Ne = CP(Ee);
                  if (!Ne || uP(Ne, Pe, Be, !0)) return;
                  const {
                    currentTime: Qe,
                    volume: Fe,
                    muted: ge,
                    playbackRate: Ue,
                    loop: Ke
                  } = Ne;
                  Me({
                    type: ee,
                    id: fe.getId(Ne),
                    currentTime: Qe,
                    volume: Fe,
                    muted: ge,
                    playbackRate: Ue,
                    loop: Ke
                  })
                })), Ee.media || 500))),
                Fe = [EP("play", Qe(ke.Play), Ne), EP("pause", Qe(ke.Pause), Ne), EP("seeked", Qe(ke.Seeked), Ne), EP("volumechange", Qe(ke.VolumeChange), Ne), EP("ratechange", Qe(ke.RateChange), Ne)];
              return yP((() => {
                Fe.forEach((ee => ee()))
              }))
            }(ee))), ee.recordDOM) {
            const Me = function(ee) {
              const Me = new Map,
                Pe = new Set;
              let Be = !0;
              const fe = ee => {
                  if (Be) try {
                    ee()
                  } catch (ee) {}
                },
                Ee = ee => {
                  var Pe;
                  const Be = Me.get(ee);
                  if (Be) {
                    for (; null === (Pe = Be[0]) || void 0 === Pe ? void 0 : Pe.ready;) {
                      const ee = Be.shift();
                      (null == ee ? void 0 : ee.emit) && fe(ee.emit)
                    }
                    0 === Be.length && Me.delete(ee)
                  }
                };
              return {
                queueMutation(ee, Pe) {
                  if (!ee) return void fe(Pe);
                  const Be = Me.get(ee);
                  Be ? (Be.push({
                    emit: Pe,
                    ready: !0
                  }), Ee(ee)) : fe(Pe)
                },
                queuePendingMutation(Ne, Qe, Fe) {
                  if (!Be) return () => {};
                  let ge = Me.get(Ne);
                  ge || (ge = [], Me.set(Ne, ge));
                  const Ue = {
                    emit: Qe,
                    ready: !1
                  };
                  ge.push(Ue);
                  let Ke, ke = !1,
                    ie = !1;
                  const de = () => {
                    ke || ie || (ke = !0, void 0 !== Ke && Pe.delete(Ke), Ue.ready = !0, Ue.emit = void 0, Ee(Ne))
                  };
                  try {
                    Ke = ee.setTimeout(de, 5e3), ke || ie ? ee.clearTimeout(Ke) : Pe.add(Ke)
                  } catch (ee) {
                    de()
                  }
                  return Me => {
                    !ie && Be && (ie = !0, void 0 !== Ke && (ee.clearTimeout(Ke), Pe.delete(Ke)), ke ? Me && fe(Fe) : (Ue.ready = !0, Me || (Ue.emit = void 0), Ee(Ne)))
                  }
                },
                reset() {
                  Be = !1, Pe.forEach((Me => ee.clearTimeout(Me))), Pe.clear(), Me.clear()
                }
              }
            }(Pe);
            Ne.push(Me.reset), Ke("styleSheet", (() => function(ee, Me) {
              let {
                styleSheetRuleCb: Pe,
                mirror: Be,
                stylesheetManager: fe
              } = ee, {
                win: Ee,
                mutationQueue: Ne
              } = Me;
              if (!Ee.CSSStyleSheet || !Ee.CSSStyleSheet.prototype) return () => {};
              const Qe = Ee.CSSStyleSheet.prototype.insertRule;
              Ee.CSSStyleSheet.prototype.insertRule = new Proxy(Qe, {
                apply: yP(((ee, Me, Ee) => {
                  const [Qe] = Ee, Fe = ee.apply(Me, Ee);
                  fe.onCssomSheetMutation(Me);
                  const {
                    id: ge,
                    styleId: Ue
                  } = zP(Me, Be, fe.styleMirror);
                  return (ge && -1 !== ge || Ue && -1 !== Ue) && Ne.queueMutation(Me, (() => Pe({
                    id: ge,
                    styleId: Ue,
                    adds: [{
                      rule: Qe,
                      index: Fe
                    }]
                  }))), Fe
                }), "host")
              }), Ee.CSSStyleSheet.prototype.addRule = function(ee, Me) {
                let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Ee.CSSStyleSheet.prototype.insertRule.apply(this, [`${ee} { ${Me} }`, Pe])
              };
              const Fe = Ee.CSSStyleSheet.prototype.deleteRule;
              let ge, Ue;
              Ee.CSSStyleSheet.prototype.deleteRule = new Proxy(Fe, {
                apply: yP(((ee, Me, Ee) => {
                  const [Qe] = Ee, Fe = ee.apply(Me, Ee);
                  fe.onCssomSheetMutation(Me);
                  const {
                    id: ge,
                    styleId: Ue
                  } = zP(Me, Be, fe.styleMirror);
                  return (ge && -1 !== ge || Ue && -1 !== Ue) && Ne.queueMutation(Me, (() => Pe({
                    id: ge,
                    styleId: Ue,
                    removes: [{
                      index: Qe
                    }]
                  }))), Fe
                }), "host")
              }), Ee.CSSStyleSheet.prototype.removeRule = function(ee) {
                return Ee.CSSStyleSheet.prototype.deleteRule.apply(this, [ee])
              }, Ee.CSSStyleSheet.prototype.replace && (ge = Ee.CSSStyleSheet.prototype.replace, Ee.CSSStyleSheet.prototype.replace = new Proxy(ge, {
                apply: yP(((ee, Me, Ee) => {
                  const [Qe] = Ee, Fe = ee.apply(Me, Ee);
                  try {
                    const ee = null == Fe ? void 0 : Fe.then;
                    if (Me.ownerNode || !Fe || "function" != typeof ee) return Fe;
                    fe.onCssomSheetMutation(Me);
                    const {
                      id: Ee,
                      styleId: ge
                    } = zP(Me, Be, fe.styleMirror);
                    if (!(Ee && -1 !== Ee || ge && -1 !== ge)) return Fe;
                    const Ue = Ne.queuePendingMutation(Me, (() => Pe({
                      id: Ee,
                      styleId: ge,
                      replace: Qe
                    })), (() => {
                      const ee = KM(Me);
                      null !== ee && Pe({
                        id: Ee,
                        styleId: ge,
                        replace: ee
                      })
                    }));
                    try {
                      ee.call(Fe, (() => Ue(!0)), (() => Ue(!1)))
                    } catch (Pe) {
                      Ue(!1)
                    }
                  } catch (Pe) {}
                  return Fe
                }), "host")
              })), Ee.CSSStyleSheet.prototype.replaceSync && (Ue = Ee.CSSStyleSheet.prototype.replaceSync, Ee.CSSStyleSheet.prototype.replaceSync = new Proxy(Ue, {
                apply: yP(((ee, Me, Ee) => {
                  const [Qe] = Ee, Fe = ee.apply(Me, Ee);
                  fe.onCssomSheetMutation(Me);
                  const {
                    id: ge,
                    styleId: Ue
                  } = zP(Me, Be, fe.styleMirror);
                  return (ge && -1 !== ge || Ue && -1 !== Ue) && Ne.queueMutation(Me, (() => Pe({
                    id: ge,
                    styleId: Ue,
                    replaceSync: Qe
                  }))), Fe
                }), "host")
              }));
              const Ke = {};
              hP("CSSGroupingRule") ? Ke.CSSGroupingRule = Ee.CSSGroupingRule : (hP("CSSMediaRule") && (Ke.CSSMediaRule = Ee.CSSMediaRule), hP("CSSConditionRule") && (Ke.CSSConditionRule = Ee.CSSConditionRule), hP("CSSSupportsRule") && (Ke.CSSSupportsRule = Ee.CSSSupportsRule));
              const ke = {};
              return Object.entries(Ke).forEach((ee => {
                let [Me, Ee] = ee;
                ke[Me] = {
                  insertRule: Ee.prototype.insertRule,
                  deleteRule: Ee.prototype.deleteRule
                }, Ee.prototype.insertRule = new Proxy(ke[Me].insertRule, {
                  apply: yP(((ee, Me, Ee) => {
                    const [Qe] = Ee, Fe = ee.apply(Me, Ee);
                    fe.onCssomSheetMutation(Me.parentStyleSheet);
                    const {
                      id: ge,
                      styleId: Ue
                    } = zP(Me.parentStyleSheet, Be, fe.styleMirror);
                    if (Me.parentStyleSheet && (ge && -1 !== ge || Ue && -1 !== Ue)) {
                      const ee = [...qP(Me), Fe];
                      Ne.queueMutation(Me.parentStyleSheet, (() => Pe({
                        id: ge,
                        styleId: Ue,
                        adds: [{
                          rule: Qe,
                          index: ee
                        }]
                      })))
                    }
                    return Fe
                  }), "host")
                }), Ee.prototype.deleteRule = new Proxy(ke[Me].deleteRule, {
                  apply: yP(((ee, Me, Ee) => {
                    const [Qe] = Ee, Fe = ee.apply(Me, Ee);
                    fe.onCssomSheetMutation(Me.parentStyleSheet);
                    const {
                      id: ge,
                      styleId: Ue
                    } = zP(Me.parentStyleSheet, Be, fe.styleMirror);
                    if (Me.parentStyleSheet && (ge && -1 !== ge || Ue && -1 !== Ue)) {
                      const ee = [...qP(Me), Qe];
                      Ne.queueMutation(Me.parentStyleSheet, (() => Pe({
                        id: ge,
                        styleId: Ue,
                        removes: [{
                          index: ee
                        }]
                      })))
                    }
                    return Fe
                  }), "host")
                })
              })), yP((() => {
                Ee.CSSStyleSheet.prototype.insertRule = Qe, Ee.CSSStyleSheet.prototype.deleteRule = Fe, ge && (Ee.CSSStyleSheet.prototype.replace = ge), Ue && (Ee.CSSStyleSheet.prototype.replaceSync = Ue), Object.entries(Ke).forEach((ee => {
                  let [Me, Pe] = ee;
                  Pe.prototype.insertRule = ke[Me].insertRule, Pe.prototype.deleteRule = ke[Me].deleteRule
                }))
              }))
            }(ee, {
              win: Pe,
              mutationQueue: Me
            }))), Ke("adoptedStyleSheet", (() => pP(ee, ee.doc))), Ke("styleDeclaration", (() => function(ee, Me) {
              let {
                styleDeclarationCb: Pe,
                mirror: Be,
                ignoreCSSAttributes: fe,
                stylesheetManager: Ee
              } = ee, {
                win: Ne,
                mutationQueue: Qe
              } = Me;
              const Fe = Ne.CSSStyleDeclaration.prototype.setProperty;
              Ne.CSSStyleDeclaration.prototype.setProperty = new Proxy(Fe, {
                apply: yP(((ee, Me, Ne) => {
                  var Fe;
                  const [ge, Ue, Ke] = Ne, ke = ee.apply(Me, Ne);
                  if (fe.has(ge)) return ke;
                  const ie = null === (Fe = Me.parentRule) || void 0 === Fe ? void 0 : Fe.parentStyleSheet;
                  Ee.onCssomSheetMutation(ie);
                  const {
                    id: de,
                    styleId: me
                  } = zP(ie, Be, Ee.styleMirror);
                  if (de && -1 !== de || me && -1 !== me) {
                    const ee = qP(Me.parentRule);
                    Qe.queueMutation(ie, (() => Pe({
                      id: de,
                      styleId: me,
                      set: {
                        property: ge,
                        value: Ue,
                        priority: Ke
                      },
                      index: ee
                    })))
                  }
                  return ke
                }), "host")
              });
              const ge = Ne.CSSStyleDeclaration.prototype.removeProperty;
              return Ne.CSSStyleDeclaration.prototype.removeProperty = new Proxy(ge, {
                apply: yP(((ee, Me, Ne) => {
                  var Fe;
                  const [ge] = Ne, Ue = ee.apply(Me, Ne);
                  if (fe.has(ge)) return Ue;
                  const Ke = null === (Fe = Me.parentRule) || void 0 === Fe ? void 0 : Fe.parentStyleSheet;
                  Ee.onCssomSheetMutation(Ke);
                  const {
                    id: ke,
                    styleId: ie
                  } = zP(Ke, Be, Ee.styleMirror);
                  if (ke && -1 !== ke || ie && -1 !== ie) {
                    const ee = qP(Me.parentRule);
                    Qe.queueMutation(Ke, (() => Pe({
                      id: ke,
                      styleId: ie,
                      remove: {
                        property: ge
                      },
                      index: ee
                    })))
                  }
                  return Ue
                }), "host")
              }), yP((() => {
                Ne.CSSStyleDeclaration.prototype.setProperty = Fe, Ne.CSSStyleDeclaration.prototype.removeProperty = ge
              }))
            }(ee, {
              win: Pe,
              mutationQueue: Me
            }))), ee.collectFonts && Ke("font", (() => function(ee) {
              let {
                fontCb: Me,
                doc: Pe
              } = ee;
              const Be = Pe.defaultView;
              if (!Be) return () => {};
              const fe = [],
                Ee = new WeakMap,
                Ne = Be.FontFace;
              Be.FontFace = function(ee, Me, Pe) {
                const Be = new Ne(ee, Me, Pe);
                return Ee.set(Be, {
                  family: ee,
                  buffer: "string" != typeof Me,
                  descriptors: Pe,
                  fontSource: "string" == typeof Me ? Me : JSON.stringify(Array.from(new Uint8Array(Me)))
                }), Be
              };
              const Qe = ne(Pe.fonts, "add", (function(ee) {
                return function(Pe) {
                  return setTimeout(yP((() => {
                    const ee = Ee.get(Pe);
                    ee && (Me(ee), Ee.delete(Pe))
                  })), 0), ee.apply(this, [Pe])
                }
              }));
              return fe.push((() => {
                Be.FontFace = Ne
              })), fe.push(Qe), yP((() => {
                fe.forEach((ee => ee()))
              }))
            }(ee)))
          }
          Ke("selection", (() => function(ee) {
            const {
              doc: Me,
              mirror: Pe,
              blockClass: Be,
              blockSelector: fe,
              selectionCb: Ee
            } = ee;
            let Ne = !0;
            const Qe = yP((() => {
              const ee = Me.getSelection();
              if (!ee || Ne && (null == ee ? void 0 : ee.isCollapsed)) return;
              Ne = ee.isCollapsed || !1;
              const Qe = [],
                Fe = ee.rangeCount || 0;
              for (let Me = 0; Fe > Me; Me++) {
                const {
                  startContainer: Ee,
                  startOffset: Ne,
                  endContainer: Fe,
                  endOffset: ge
                } = ee.getRangeAt(Me);
                uP(Ee, Be, fe, !0) || uP(Fe, Be, fe, !0) || Qe.push({
                  start: Pe.getId(Ee),
                  startOffset: Ne,
                  end: Pe.getId(Fe),
                  endOffset: ge
                })
              }
              Ee({
                OO: Qe
              })
            }));
            return Qe(), EP("selectionchange", Qe)
          }(ee))), Ke("customElement", (() => function(ee) {
            let {
              doc: Me,
              customElementCb: Pe
            } = ee;
            const Be = Me.defaultView;
            return Be && Be.customElements ? ne(Be.customElements, "define", (function(ee) {
              return function(Me, Be, fe) {
                try {
                  Pe({
                    define: {
                      name: Me
                    }
                  })
                } catch (ee) {
                  console.warn(`Custom element callback failed for ${Me}`)
                }
                return ee.apply(this, [Me, Be, fe])
              }
            })) : () => {}
          }(ee)));
          for (const Me of ee.plugins) Ke(`plugin:${Me.name}`, (() => Me.observer(Me.callback, Pe, Me.options)))
        } catch (ee) {
          try {
            Qe()
          } catch (ee) {}
          throw ee
        }
        return Qe
      }

      function sP(ee) {
        return void 0 !== window[ee]
      }

      function hP(ee) {
        return Boolean(void 0 !== window[ee] && window[ee].prototype && "insertRule" in window[ee].prototype && "deleteRule" in window[ee].prototype)
      }
      var tP = class {
          constructor(ee) {
            fM(this, "generateIdFn", void 0), fM(this, "iframeRemoteIdToLocalIdMap", new WeakMap), fM(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ee
          }
          getId(ee, Me, Pe, Be) {
            if (0 > Me) return Me;
            const fe = Pe || this.getRemoteIdToLocalIdMap(ee),
              Ee = Be || this.getLocalIdToRemoteIdMap(ee);
            let Ne = fe.get(Me);
            return void 0 === Ne && (Ne = this.generateIdFn(), fe.set(Me, Ne), Ee.set(Ne, Me)), Ne
          }
          getIds(ee, Me) {
            const Pe = this.getRemoteIdToLocalIdMap(ee),
              Be = this.getLocalIdToRemoteIdMap(ee);
            return Me.map((Me => this.getId(ee, Me, Pe, Be)))
          }
          getRemoteId(ee, Me, Pe) {
            var Be;
            return "number" != typeof Me || 0 > Me ? Me : null !== (Be = (Pe || this.getLocalIdToRemoteIdMap(ee)).get(Me)) && void 0 !== Be ? Be : -1
          }
          getRemoteIds(ee, Me) {
            const Pe = this.getLocalIdToRemoteIdMap(ee);
            return Me.map((Me => this.getRemoteId(ee, Me, Pe)))
          }
          reset(ee) {
            if (!ee) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ee), this.iframeLocalIdToRemoteIdMap.delete(ee)
          }
          getRemoteIdToLocalIdMap(ee) {
            let Me = this.iframeRemoteIdToLocalIdMap.get(ee);
            return Me || (Me = new Map, this.iframeRemoteIdToLocalIdMap.set(ee, Me)), Me
          }
          getLocalIdToRemoteIdMap(ee) {
            let Me = this.iframeLocalIdToRemoteIdMap.get(ee);
            return Me || (Me = new Map, this.iframeLocalIdToRemoteIdMap.set(ee, Me)), Me
          }
        },
        eB = class {
          constructor(ee) {
            fM(this, "iframes", new WeakMap), fM(this, "crossOriginIframeMap", new WeakMap), fM(this, "crossOriginIframeMirror", new tP(VM)), fM(this, "crossOriginIframeStyleMirror", void 0), fM(this, "crossOriginIframeRootIdMap", new WeakMap), fM(this, "mirror", void 0), fM(this, "mutationCb", void 0), fM(this, "wrappedEmit", void 0), fM(this, "loadListener", void 0), fM(this, "pageHideListener", void 0), fM(this, "stylesheetManager", void 0), fM(this, "recordCrossOriginIframes", void 0), fM(this, "messageHandler", void 0), fM(this, "nestedIframeListeners", new Map), fM(this, "attachedWindows", new WeakMap), fM(this, "attachedDocuments", new WeakMap), fM(this, "attachedIframes", new Map), fM(this, "loadListenerDisposers", new WeakMap), fM(this, "iframeElementsById", new Map), fM(this, "pageHideHandlers", new WeakMap), this.mutationCb = ee.mutationCb, this.wrappedEmit = ee.wrappedEmit, this.stylesheetManager = ee.stylesheetManager, this.recordCrossOriginIframes = ee.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new tP(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ee.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ee) {
            this.iframes.set(ee, !0), ee.contentWindow && this.crossOriginIframeMap.set(ee.contentWindow, ee)
          }
          registerLoadListenerDisposer(ee, Me) {
            let Pe = this.loadListenerDisposers.get(ee);
            Pe || (Pe = new Set, this.loadListenerDisposers.set(ee, Pe)), Pe.add(Me);
            const Be = this.mirror.getId(ee); - 1 !== Be && this.iframeElementsById.set(Be, ee)
          }
          getIframeElementById(ee) {
            var Me, Pe, Be;
            return null !== (Me = null !== (Pe = null === (Be = this.attachedIframes.get(ee)) || void 0 === Be ? void 0 : Be.element) && void 0 !== Pe ? Pe : this.iframeElementsById.get(ee)) && void 0 !== Me ? Me : null
          }
          forgetIframeId(ee) {
            this.attachedIframes.delete(ee), this.iframeElementsById.delete(ee)
          }
          disposeLoadListeners(ee) {
            const Me = this.loadListenerDisposers.get(ee);
            Me && (Me.forEach((ee => QP(ee))), this.loadListenerDisposers.delete(ee))
          }
          removePageHideListener(ee) {
            const Me = this.pageHideHandlers.get(ee);
            Me && (Me.forEach((ee => {
              let {
                win: Me,
                handler: Pe
              } = ee;
              NP(Me, "pagehide", Pe)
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
          trackIframeContent(ee, Me) {
            const Pe = this.mirror.getId(ee);
            return this.attachedIframes.set(Pe, {
              element: ee,
              content: Me
            }), Pe
          }
          attachIframe(ee, Me) {
            var Pe;
            const Be = this.trackIframeContent(ee, Me);
            if (ee.contentDocument) {
              let Me = this.attachedDocuments.get(ee);
              Me || (Me = new Set, this.attachedDocuments.set(ee, Me)), Me.add(ee.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Be,
                nextId: null,
                node: Me
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const fe = ee.contentWindow;
            if (this.recordCrossOriginIframes && fe && !this.nestedIframeListeners.has(fe)) {
              const Me = this.handleMessage.bind(this);
              QP((() => {
                fe.addEventListener("message", Me), this.nestedIframeListeners.set(fe, Me);
                let Pe = this.attachedWindows.get(ee);
                Pe || (Pe = new Set, this.attachedWindows.set(ee, Pe)), Pe.add(fe)
              }))
            }
            QP((() => {
              const Me = ee.contentWindow;
              if (!Me) return;
              let Pe = this.pageHideHandlers.get(ee);
              if (Pe)
                for (const ee of Pe)
                  if (ee.win === Me) return;
              const Be = () => {
                var Me;
                null === (Me = this.pageHideListener) || void 0 === Me || Me.call(this, ee), ee.contentDocument && this.mirror.removeNodeFromMap(ee.contentDocument)
              };
              Me.addEventListener("pagehide", Be), Pe || (Pe = new Set, this.pageHideHandlers.set(ee, Pe)), Pe.add({
                win: Me,
                handler: Be
              })
            })), null === (Pe = this.loadListener) || void 0 === Pe || Pe.call(this, ee), ee.contentDocument && ee.contentDocument.adoptedStyleSheets && ee.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ee.contentDocument.adoptedStyleSheets, this.mirror.getId(ee.contentDocument))
          }
          handleMessage(ee) {
            const Me = ee;
            if ("rrweb" !== Me.data.type || Me.origin !== Me.data.origin) return;
            if (!ee.source) return;
            const Pe = this.crossOriginIframeMap.get(ee.source);
            if (!Pe) return;
            const Be = this.transformCrossOriginEvent(Pe, Me.data.event);
            Be && this.wrappedEmit(Be, Me.data.isCheckout)
          }
          transformCrossOriginEvent(ee, Me) {
            switch (Me.type) {
              case Qe.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ee), this.crossOriginIframeStyleMirror.reset(ee), this.replaceIdOnNode(Me.data.node, ee);
                const Pe = Me.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ee, Pe), this.patchRootIdOnNode(Me.data.node, Pe), this.trackIframeContent(ee, Me.data.node), {
                  timestamp: Me.timestamp,
                  type: Qe.IncrementalSnapshot,
                  data: {
                    source: Fe.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ee),
                      nextId: null,
                      node: Me.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Qe.Meta:
              case Qe.Load:
              case Qe.DomContentLoaded:
                return !1;
              case Qe.Plugin:
                return Me;
              case Qe.Custom:
                return this.replaceIds(Me.data.payload, ee, ["id", "parentId", "previousId", "nextId"]), Me;
              case Qe.IncrementalSnapshot:
                switch (Me.data.source) {
                  case Fe.Mutation:
                    return Me.data.adds.forEach((Me => {
                      this.replaceIds(Me, ee, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Me.node, ee);
                      const Pe = this.crossOriginIframeRootIdMap.get(ee);
                      Pe && this.patchRootIdOnNode(Me.node, Pe)
                    })), Me.data.removes.forEach((Me => {
                      this.replaceIds(Me, ee, ["parentId", "id"])
                    })), Me.data.attributes.forEach((Me => {
                      this.replaceIds(Me, ee, ["id"])
                    })), Me.data.texts.forEach((Me => {
                      this.replaceIds(Me, ee, ["id"])
                    })), Me;
                  case Fe.Drag:
                  case Fe.TouchMove:
                  case Fe.MouseMove:
                    return Me.data.positions.forEach((Me => {
                      this.replaceIds(Me, ee, ["id"])
                    })), Me;
                  case Fe.ViewportResize:
                    return !1;
                  case Fe.MediaInteraction:
                  case Fe.MouseInteraction:
                  case Fe.Scroll:
                  case Fe.CanvasMutation:
                  case Fe.Input:
                    return this.replaceIds(Me.data, ee, ["id"]), Me;
                  case Fe.StyleSheetRule:
                  case Fe.StyleDeclaration:
                    return this.replaceIds(Me.data, ee, ["id"]), this.replaceStyleIds(Me.data, ee, ["styleId"]), Me;
                  case Fe.Font:
                    return Me;
                  case Fe.Selection:
                    return Me.data.OO.forEach((Me => {
                      this.replaceIds(Me, ee, ["start", "end"])
                    })), Me;
                  case Fe.AdoptedStyleSheet:
                    var Pe;
                    return this.replaceIds(Me.data, ee, ["id"]), this.replaceStyleIds(Me.data, ee, ["styleIds"]), null === (Pe = Me.data.styles) || void 0 === Pe || Pe.forEach((Me => {
                      this.replaceStyleIds(Me, ee, ["styleId"])
                    })), Me
                }
            }
            return !1
          }
          replace(ee, Me, Pe, Be) {
            for (const fe of Be)(Array.isArray(Me[fe]) || "number" == typeof Me[fe]) && (Me[fe] = Array.isArray(Me[fe]) ? ee.getIds(Pe, Me[fe]) : ee.getId(Pe, Me[fe]));
            return Me
          }
          replaceIds(ee, Me, Pe) {
            return this.replace(this.crossOriginIframeMirror, ee, Me, Pe)
          }
          replaceStyleIds(ee, Me, Pe) {
            return this.replace(this.crossOriginIframeStyleMirror, ee, Me, Pe)
          }
          replaceIdOnNode(ee, Me) {
            this.replaceIds(ee, Me, ["id", "rootId"]), "childNodes" in ee && ee.childNodes.forEach((ee => {
              this.replaceIdOnNode(ee, Me)
            }))
          }
          patchRootIdOnNode(ee, Me) {
            ee.type === ie.Document || ee.rootId || (ee.rootId = Me), "childNodes" in ee && ee.childNodes.forEach((ee => {
              this.patchRootIdOnNode(ee, Me)
            }))
          }
          removeIframeById(ee) {
            const Me = this.attachedIframes.get(ee),
              Pe = (null == Me ? void 0 : Me.element) || this.iframeElementsById.get(ee) || this.mirror.EEe(ee);
            if (this.iframeElementsById.delete(ee), Pe) {
              const ee = Pe.contentWindow,
                Me = this.attachedWindows.get(Pe);
              Me && (Me.forEach((ee => {
                const Me = this.nestedIframeListeners.get(ee);
                Me && (NP(ee, "message", Me), this.nestedIframeListeners.delete(ee)), this.crossOriginIframeMap.delete(ee)
              })), this.attachedWindows.delete(Pe)), ee && this.nestedIframeListeners.has(ee) && (NP(ee, "message", this.nestedIframeListeners.get(ee)), this.nestedIframeListeners.delete(ee)), ee && this.crossOriginIframeMap.delete(ee), this.iframes.delete(Pe), this.disposeLoadListeners(Pe), this.removePageHideListener(Pe);
              const Be = this.attachedDocuments.get(Pe);
              Be && (Be.forEach((ee => {
                QP((() => this.mirror.removeNodeFromMap(ee)))
              })), QP((() => TP(Pe, Be))), this.attachedDocuments.delete(Pe))
            }
            Me && this.attachedIframes.delete(ee)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ee = [];
            this.attachedIframes.forEach(((Me, Pe) => {
              this.mirror.has(Pe) || ee.push(Pe)
            })), ee.forEach((ee => this.removeIframeById(ee)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ee, Me) => {
              let {
                content: Pe
              } = ee;
              this.mirror.has(Me) ? this.mutationCb({
                adds: [{
                  parentId: Me,
                  nextId: null,
                  node: Pe
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Me)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && NP(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ee, Me) => {
              NP(Me, "message", ee)
            })), this.nestedIframeListeners.clear();
            const ee = new Set;
            this.iframeElementsById.forEach((Me => ee.add(Me))), this.attachedIframes.forEach((Me => {
              let {
                element: Pe
              } = Me;
              return ee.add(Pe)
            })), ee.forEach((ee => {
              this.disposeLoadListeners(ee), this.removePageHideListener(ee)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        MB = class {
          constructor(ee) {
            fM(this, "shadowDoms", new WeakSet), fM(this, "mutationCb", void 0), fM(this, "scrollCb", void 0), fM(this, "bypassOptions", void 0), fM(this, "mirror", void 0), fM(this, "restoreHandlers", []), this.mutationCb = ee.mutationCb, this.scrollCb = ee.scrollCb, this.bypassOptions = ee.bypassOptions, this.mirror = ee.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ee, Me) {
            var Pe, fe;
            if (!QM(ee)) return;
            if (this.shadowDoms.has(ee)) return;
            this.shadowDoms.add(ee);
            const Ee = null !== (Pe = null === (fe = Ae.host(ee)) || void 0 === fe ? void 0 : fe.ownerDocument) && void 0 !== Pe ? Pe : Me,
              {
                observer: Ne,
                buffer: Qe
              } = WP(Be(Be({}, this.bypassOptions), {}, {
                doc: Ee,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ee);
            this.restoreHandlers.push({
              doc: Ee,
              handler() {
                Ne.disconnect(), Qe.destroy(), Qe.releaseCanvasManager();
                const ee = LP.indexOf(Qe); - 1 !== ee && LP.splice(ee, 1)
              }
            }), this.restoreHandlers.push({
              doc: Ee,
              handler: YP(Be(Be({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ee,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ee.adoptedStyleSheets && ee.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ee.adoptedStyleSheets, this.mirror.getId(Ae.host(ee))), this.restoreHandlers.push({
                doc: Ee,
                handler: pP({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ee)
              })
            }), 0)
          }
          observeAttachShadow(ee) {
            QP((() => {
              const Me = ee.contentWindow,
                Pe = ee.contentDocument;
              Me && Pe && this.patchAttachShadow(Me.Element, Pe)
            }))
          }
          patchAttachShadow(ee, Me) {
            const Pe = this;
            this.restoreHandlers.push({
              doc: Me,
              handler: ne(ee.prototype, "attachShadow", (function(ee) {
                return function(Be) {
                  const fe = ee.call(this, Be),
                    Ee = Ae.shadowRoot(this);
                  return Ee && AP(this) && Pe.addShadowRoot(Ee, Me), fe
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ee => {
              let {
                handler: Me
              } = ee;
              try {
                Me()
              } catch (Me) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ee) {
            const Me = [];
            for (const Pe of this.restoreHandlers)
              if (Pe.doc === ee) try {
                Pe.handler()
              } catch (ee) {} else Me.push(Pe);
            this.restoreHandlers = Me
          }
        },
        PB = "skip-frame";

      function BB(ee) {
        if ("object" != typeof ee || null === ee) return !1;
        const {
          x: Me,
          y: Pe,
          width: Be,
          height: fe
        } = ee;
        return Number.isFinite(Me) && Number.isFinite(Pe) && Number.isFinite(Be) && Number.isFinite(fe) && Be >= 0 && fe >= 0
      }
      for (var fB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", EB = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), NB = 0; 64 > NB; NB++) EB[fB.charCodeAt(NB)] = NB;
      var QB = function(ee) {
          var Me, Pe = new Uint8Array(ee),
            Be = Pe.length,
            fe = "";
          for (Me = 0; Be > Me; Me += 3) fe += fB[Pe[Me] >> 2], fe += fB[(3 & Pe[Me]) << 4 | Pe[Me + 1] >> 4], fe += fB[(15 & Pe[Me + 1]) << 2 | Pe[Me + 2] >> 6], fe += fB[63 & Pe[Me + 2]];
          return Be % 3 == 2 ? fe = fe.substring(0, fe.length - 1) + "=" : Be % 3 == 1 && (fe = fe.substring(0, fe.length - 2) + "=="), fe
        },
        FB = !1,
        gB = new Map,
        UB = (ee, Me, Pe) => {
          if (!ee || !iB(ee, Me) && "object" != typeof ee) return;
          const Be = function(ee, Me) {
            let Pe = gB.get(ee);
            return Pe || (Pe = new Map, gB.set(ee, Pe)), Pe.has(Me) || Pe.set(Me, []), Pe.get(Me)
          }(Pe, ee.constructor.name);
          let fe = Be.indexOf(ee);
          return -1 === fe && (fe = Be.length, Be.push(ee)), fe
        };

      function KB(ee, Me, Pe, Be) {
        if (ee instanceof Array) return ee.map((ee => KB(ee, Me, Pe, Be)));
        if (null === ee) return ee;
        if (ee instanceof Float32Array || ee instanceof Float64Array || ee instanceof Int32Array || ee instanceof Uint32Array || ee instanceof Uint8Array || ee instanceof Uint16Array || ee instanceof Int16Array || ee instanceof Int8Array || ee instanceof Uint8ClampedArray) return {
          rr_type: ee.constructor.name,
          args: [Object.values(ee)]
        };
        if (ee instanceof ArrayBuffer) return {
          rr_type: ee.constructor.name,
          base64: QB(ee)
        };
        if (ee instanceof DataView) return {
          rr_type: ee.constructor.name,
          args: [KB(ee.buffer, Me, Pe, Be), ee.byteOffset, ee.byteLength]
        };
        if (ee instanceof HTMLImageElement) {
          const Me = ee.constructor.name,
            {
              src: Pe
            } = ee;
          return {
            rr_type: Me,
            src: Pe
          }
        }
        if (ee instanceof HTMLCanvasElement) {
          const Me = "HTMLImageElement";
          let Pe;
          try {
            Pe = ee.toDataURL(Be.type, Be.quality)
          } catch (ee) {
            throw function(ee) {
              "SecurityError" === (null == ee ? void 0 : ee.name) ? FB || (FB = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ee)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ee)
            }(ee), ee
          }
          return {
            rr_type: Me,
            src: Pe
          }
        }
        return ee instanceof ImageData ? {
          rr_type: ee.constructor.name,
          args: [KB(ee.data, Me, Pe, Be), ee.width, ee.height]
        } : iB(ee, Me) || "object" == typeof ee ? {
          rr_type: ee.constructor.name,
          index: UB(ee, Me, Pe)
        } : ee
      }
      var kB = (ee, Me, Pe, Be) => ee.map((ee => KB(ee, Me, Pe, Be))),
        iB = (ee, Me) => {
          const Pe = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ee => "function" == typeof Me[ee]));
          return Boolean(Pe.find((Pe => ee instanceof Me[Pe])))
        },
        dB = ["webgl", "webgl2"];

      function mB(ee) {
        return "nodeType" in ee
      }

      function OB(ee, Me, Pe, fe) {
        const Ee = [];
        try {
          if (fe) {
            const fe = function(ee, Me, Pe) {
              const fe = ee.GPUCanvasContext;
              if ((null == fe ? void 0 : fe.prototype) && "function" == typeof fe.prototype.configure) return ne(fe.prototype, "configure", (function(fe) {
                return function(Ee) {
                  const Ne = function(ee) {
                    const {
                      canvas: Me
                    } = ee;
                    return Me && "object" == typeof Me ? Me : null
                  }(this);
                  if (!Ne || mB(Ne) && uP(Ne, Me, Pe, !0)) return fe.call(this, Ee);
                  mB(Ne) && !("__context" in Ne) && (Ne.__context = "webgpu");
                  const Qe = function(ee) {
                    const Me = ee.GPUTextureUsage;
                    return Me ? Me.COPY_SRC | Me.RENDER_ATTACHMENT : null
                  }(ee);
                  return fe.call(this, null !== Qe && Ee ? Be(Be({}, Ee), {}, {
                    usage: "number" == typeof Ee.usage ? Ee.usage | Qe : Qe
                  }) : Ee)
                }
              }))
            }(ee, Me, Pe);
            fe && Ee.push(fe)
          }
          const Ne = ne(ee.HTMLCanvasElement.prototype, "getContext", (function(ee) {
            return function(Be) {
              const Ee = function(ee) {
                return "experimental-webgl" === ee ? "webgl" : ee
              }(Be);
              for (var Ne = arguments.length, Qe = new Array(Ne > 1 ? Ne - 1 : 0), Fe = 1; Fe < Ne; Fe++) Qe[Fe - 1] = arguments[Fe];
              if (!uP(this, Me, Pe, !0) && ("__context" in this || (this.__context = Ee), fe && dB.includes(Ee)))
                if (Qe[0] && "object" == typeof Qe[0]) {
                  const ee = Qe[0];
                  ee.preserveDrawingBuffer || (ee.preserveDrawingBuffer = !0)
                } else Qe.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ee.apply(this, [Be, ...Qe])
            }
          }));
          Ee.push(Ne)
        } catch (ee) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Ee.forEach((ee => ee()))
        }
      }

      function RB(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = [],
          Fe = Object.getOwnPropertyNames(ee);
        for (const ge of Fe)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(ge)) try {
            if ("function" != typeof ee[ge]) continue;
            const Fe = ne(ee, ge, (function(ee) {
              return function() {
                for (var Qe = arguments.length, Fe = new Array(Qe), Ue = 0; Ue < Qe; Ue++) Fe[Ue] = arguments[Ue];
                const Ke = ee.apply(this, Fe);
                if (UB(Ke, Ee, this), this.canvas && "tagName" in this.canvas && !uP(this.canvas, Be, fe, !0)) {
                  let Be;
                  try {
                    Be = kB(Fe, Ee, this, Ne)
                  } catch (ee) {}
                  Be && Pe(this.canvas, {
                    type: Me,
                    property: ge,
                    args: Be
                  })
                }
                return Ke
              }
            }));
            Qe.push(Fe)
          } catch (Ee) {
            const Ne = kP(ee, ge, {
              set(ee) {
                this.canvas && "tagName" in this.canvas && !uP(this.canvas, Be, fe, !0) && Pe(this.canvas, {
                  type: Me,
                  property: ge,
                  args: [ee],
                  setter: !0
                })
              }
            });
            Qe.push(Ne)
          }
        return Qe
      }
      var uB = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        ZB = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", uB], {
          type: "text/javascript;charset=utf-8"
        });

      function SB(ee) {
        let Me;
        try {
          if (Me = ZB && (self.URL || self.webkitURL).createObjectURL(ZB), !Me) throw "";
          const Pe = new Worker(Me, {
            name: null == ee ? void 0 : ee.name
          });
          return Pe.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Me)
          })), Pe
        } catch (Me) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(uB), {
            name: null == ee ? void 0 : ee.name
          })
        }
      }
      var rB = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function IB(ee) {
        for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
        console.warn(`[replay] canvas capture: ${ee}`, ...Pe)
      }
      var DB, bB, vB, nB = class {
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
            fM(this, "pendingCanvasMutations", new Map), fM(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), fM(this, "mirror", void 0), fM(this, "mutationCb", void 0), fM(this, "resetObservers", void 0), fM(this, "frozen", !1), fM(this, "locked", !1), fM(this, "rafIdTimestamp", null), fM(this, "rafIdFlush", null), fM(this, "refCount", 0), fM(this, "torndown", !1), fM(this, "resetFrameDedup", null), fM(this, "processMutation", ((ee, Me) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ee) || this.pendingCanvasMutations.set(ee, []), this.pendingCanvasMutations.get(ee).push(Me)
            }));
            const {
              sampling: Me = "all",
              win: Pe,
              blockClass: Be,
              blockSelector: fe,
              recordCanvas: Ee,
              dataURLOptions: Ne,
              resolutionScale: Qe,
              canvasMasking: Fe
            } = ee;
            this.mutationCb = ee.mutationCb, this.mirror = ee.mirror, Ee && "all" === Me && this.initCanvasMutationObserver(Pe, Be, fe, Ne), Ee && "number" == typeof Me && this.initCanvasFPSObserver(Me, Pe, Be, fe, {
              dataURLOptions: Ne,
              resolutionScale: Qe,
              canvasMasking: Fe
            })
          }
          initCanvasFPSObserver(ee, Me, Pe, Be, fe) {
            var Ne = this;
            if (!("OffscreenCanvas" in Me)) return void IB("disabled because this browser does not support OffscreenCanvas");
            const Qe = "number" == typeof fe.resolutionScale && Number.isFinite(fe.resolutionScale) ? Math.min(1, Math.max(.1, fe.resolutionScale)) : 1,
              Fe = OB(Me, Pe, Be, !0),
              ge = new Map;
            let Ue;
            try {
              Ue = new SB
            } catch (ee) {
              return IB(`disabled because the encode worker did not start. ${rB}`, ee), void Fe()
            }
            let ke = !1;
            Ue.onerror = ee => {
              var Me;
              ke = !0, IB(`stopped because the encode worker failed. ${rB}`, ee), cancelAnimationFrame(Oe), null === (Me = Ue.terminate) || void 0 === Me || Me.call(Ue), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Ue.postMessage({
                resetFrameDedup: !0
              })
            }, Ue.onmessage = ee => {
              const {
                id: Me
              } = ee.data;
              if (ge.set(Me, !1), !("base64" in ee.data)) return;
              const {
                base64: Pe,
                type: Be,
                displayWidth: fe,
                displayHeight: Ee
              } = ee.data;
              this.mutationCb({
                id: Me,
                type: Ke["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, fe, Ee]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Pe
                      }],
                      type: Be
                    }]
                  }, 0, 0, fe, Ee]
                }],
                displayWidth: fe,
                displayHeight: Ee
              })
            };
            let ie = !1,
              de = !1;
            const me = 1e3 / ee;
            let Oe, Re = 0;
            const ue = ee => {
              var Fe;
              ke || (Re && me > ee - Re || (Re = ee, (() => {
                const ee = [],
                  fe = Me => {
                    try {
                      Me.querySelectorAll("canvas").forEach((Me => {
                        uP(Me, Pe, Be, !0) || ee.push(Me)
                      })), Me.querySelectorAll("*").forEach((ee => {
                        ee.shadowRoot && fe(ee.shadowRoot)
                      }))
                    } catch (ee) {}
                  };
                return fe(Me.document), ee
              })().forEach((Fe = Ee((function*(ee) {
                const Me = Ne.mirror.getId(ee);
                if (-1 !== Me && !ge.get(Me) && 0 !== ee.width && 0 !== ee.height) {
                  ge.set(Me, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ee.__context)) {
                      var Pe, Be;
                      const fe = ee.getContext(ee.__context);
                      if (null == fe || null === (Pe = fe.isContextLost) || void 0 === Pe ? void 0 : Pe.call(fe)) return void ge.set(Me, !1);
                      !1 === (null == fe || null === (Be = fe.getContextAttributes()) || void 0 === Be ? void 0 : Be.preserveDrawingBuffer) && fe.clear(fe.COLOR_BUFFER_BIT)
                    }
                    const Ee = ee.clientWidth || ee.width,
                      Ne = ee.clientHeight || ee.height,
                      Fe = Math.max(1, Math.round(Ee * Qe)),
                      Ke = Math.max(1, Math.round(Ne * Qe)),
                      ke = function(ee, Me, Pe, Be, fe, Ee) {
                        if (!ee || "function" != typeof ee.regionsFn) return;
                        let Ne;
                        try {
                          Ne = ee.regionsFn(Me)
                        } catch (ee) {
                          return PB
                        }
                        if (void 0 === Ne) return;
                        if (!Array.isArray(Ne) || !Ne.every(BB)) return PB;
                        const Qe = Pe / fe,
                          Fe = Be / Ee;
                        return Ne.filter((ee => ee.width > 0 && ee.height > 0)).map((ee => {
                          const Me = Math.floor(ee.x * Qe),
                            Pe = Math.floor(ee.y * Fe);
                          return {
                            x: Me,
                            y: Pe,
                            width: Math.ceil((ee.x + ee.width) * Qe) - Me,
                            height: Math.ceil((ee.y + ee.height) * Fe) - Pe
                          }
                        }))
                      }(fe.canvasMasking, ee, Fe, Ke, Ee, Ne);
                    if ("skip-frame" === ke) return ie || (ie = !0, IB("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void ge.set(Me, !1);
                    const de = yield createImageBitmap(ee, 1 > Qe ? {
                      resizeWidth: Fe,
                      resizeHeight: Ke,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Fe,
                      resizeHeight: Ke
                    });
                    Ue.postMessage({
                      id: Me,
                      bitmap: de,
                      width: Fe,
                      height: Ke,
                      displayWidth: Ee,
                      displayHeight: Ne,
                      dataURLOptions: fe.dataURLOptions,
                      maskRegions: ke
                    }, [de])
                  } catch (ee) {
                    de || (de = !0, IB("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ee)), ge.set(Me, !1)
                  }
                }
              })), function(ee) {
                return Fe.apply(this, arguments)
              }))), Oe = requestAnimationFrame(ue))
            };
            Oe = requestAnimationFrame(ue), this.resetObservers = () => {
              var ee;
              Fe(), cancelAnimationFrame(Oe), null === (ee = Ue.terminate) || void 0 === ee || ee.call(Ue), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ee, Me, Pe, Be) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const fe = OB(ee, Me, Pe, !1),
              Ee = function(ee, Me, Pe, Be, fe) {
                const Ee = [],
                  Ne = Object.getOwnPropertyNames(Me.CanvasRenderingContext2D.prototype);
                for (const Qe of Ne) try {
                  if ("function" != typeof Me.CanvasRenderingContext2D.prototype[Qe]) continue;
                  const Ne = ne(Me.CanvasRenderingContext2D.prototype, Qe, (function(Ee) {
                    return function() {
                      for (var Ne = arguments.length, Fe = new Array(Ne), ge = 0; ge < Ne; ge++) Fe[ge] = arguments[ge];
                      return uP(this.canvas, Pe, Be, !0) || setTimeout((() => {
                        let Pe;
                        try {
                          Pe = kB(Fe, Me, this, fe)
                        } catch (ee) {
                          return
                        }
                        ee(this.canvas, {
                          type: Ke["2D"],
                          property: Qe,
                          args: Pe
                        })
                      }), 0), Ee.apply(this, Fe)
                    }
                  }));
                  Ee.push(Ne)
                } catch (fe) {
                  const Ne = kP(Me.CanvasRenderingContext2D.prototype, Qe, {
                    set(Me) {
                      uP(this.canvas, Pe, Be, !0) || ee(this.canvas, {
                        type: Ke["2D"],
                        property: Qe,
                        args: [Me],
                        setter: !0
                      })
                    }
                  });
                  Ee.push(Ne)
                }
                return () => {
                  Ee.forEach((ee => ee()))
                }
              }(this.processMutation.bind(this), ee, Me, Pe, Be),
              Ne = function(ee, Me, Pe, Be, fe) {
                const Ee = [];
                return void 0 !== Me.WebGLRenderingContext && Ee.push(...RB(Me.WebGLRenderingContext.prototype, Ke.WebGL, ee, Pe, Be, Me, fe)), void 0 !== Me.WebGL2RenderingContext && Ee.push(...RB(Me.WebGL2RenderingContext.prototype, Ke.WebGL2, ee, Pe, Be, Me, fe)), () => {
                  Ee.forEach((ee => ee()))
                }
              }(this.processMutation.bind(this), ee, Me, Pe, Be);
            this.resetObservers = () => {
              fe(), Ee(), Ne()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ee = Me => {
              this.rafStamps.latestId = Me, this.rafIdTimestamp = requestAnimationFrame(ee)
            };
            this.rafIdTimestamp = requestAnimationFrame(ee)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ee, Me) => {
              const Pe = this.mirror.getId(Me);
              this.flushPendingCanvasMutationFor(Me, Pe)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ee, Me) {
            if (this.frozen || this.locked) return;
            const Pe = this.pendingCanvasMutations.get(ee);
            if (!Pe || -1 === Me) return;
            const Be = Pe.map((ee => function(ee, Me) {
                if (null == ee) return {};
                var Pe, Be, fe = function(ee, Me) {
                  if (null == ee) return {};
                  var Pe = {};
                  for (var Be in ee)
                    if ({}.hasOwnProperty.call(ee, Be)) {
                      if (Me.includes(Be)) continue;
                      Pe[Be] = ee[Be]
                    } return Pe
                }(ee, Me);
                if (Object.getOwnPropertySymbols) {
                  var Ee = Object.getOwnPropertySymbols(ee);
                  for (Be = 0; Ee.length > Be; Be++) Me.includes(Pe = Ee[Be]) || {}.propertyIsEnumerable.call(ee, Pe) && (fe[Pe] = ee[Pe])
                }
                return fe
              }(ee, Ne))),
              {
                type: fe
              } = Pe[0];
            this.mutationCb({
              id: Me,
              type: fe,
              commands: Be
            }), this.pendingCanvasMutations.delete(ee)
          }
        },
        AB = class {
          constructor(ee) {
            var Me;
            fM(this, "trackedLinkElements", new WeakSet), fM(this, "pendingDeferredSheets", new Set), fM(this, "mutationCb", void 0), fM(this, "adoptedStyleSheetCb", void 0), fM(this, "maskAllElementAttributes", void 0), fM(this, "maskAttributeFn", void 0), fM(this, "styleMirror", new vP), this.mutationCb = ee.mutationCb, this.adoptedStyleSheetCb = ee.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Me = ee.maskAllElementAttributes) && void 0 !== Me && Me, this.maskAttributeFn = ee.maskAttributeFn
          }
          attachLinkElement(ee, Me) {
            "_cssText" in Me.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Me.id,
                attributes: Me.attributes
              }]
            }), this.trackLinkElement(ee)
          }
          beginDeferredLinkInlining(ee, Me) {
            if (-1 === Me || !ee.isConnected) return null;
            let Pe = null,
              Be = null;
            try {
              Be = ee.sheet, Be && (Pe = function(ee) {
                const Me = [];
                let Pe = !1,
                  Be = null;
                const fe = new Map;

                function Ee(ee) {
                  const fe = Me.pop();
                  if ("group" === fe.kind) {
                    if (null === ee) {
                      for (; Me.length > 0 && "group" === Me[Me.length - 1].kind;) Me.pop();
                      return void Ee(null)
                    }
                    const Pe = Me[Me.length - 1];
                    return Pe.parts.push(ee), void(Pe.index += 1)
                  }
                  if (!fe.importRule) return Pe = !0, void(Be = ee);
                  Ne(Me[Me.length - 1], fe.importRule, ee)
                }

                function Ne(ee, Me, Pe) {
                  try {
                    let fe;
                    try {
                      fe = Pe || gM(Me)
                    } catch (ee) {
                      fe = Me.cssText
                    }
                    try {
                      var Be;
                      fe && (null === (Be = Me.styleSheet) || void 0 === Be ? void 0 : Be.href) && (fe = oM(fe, Me.styleSheet.href))
                    } catch (ee) {}
                    fe && ee.parts.push(fe), ee.index += 1
                  } catch (ee) {
                    Ee(null)
                  }
                }

                function Qe(ee) {
                  const Pe = ee.rules[ee.index];
                  if ("sheet" === ee.kind && dM(Pe)) {
                    const Be = fe.get(Pe);
                    return null === Be ? (ee.parts.push(Pe.cssText), void(ee.index += 1)) : Be ? void Me.push({
                      kind: "sheet",
                      sheet: Be.sheet,
                      rules: Be.rules,
                      sheetHref: Be.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Pe
                    }) : void Ne(ee, Pe, null)
                  }
                  if (function(ee, Pe) {
                      try {
                        const Be = function(ee) {
                          const Me = ee;
                          if (!Me.cssRules || 0 === Me.cssRules.length) return null;
                          if (Me.media && "string" == typeof Me.media.mediaText) return `@media ${Me.media.mediaText} {`;
                          if (mM(ee)) {
                            if ("number" == typeof Me.type && 1 !== Me.type) return null;
                            const Pe = Me.style ? Me.style.cssText : "";
                            return `${ee.selectorText} {${Pe?" "+Pe:""}`
                          }
                          if ("containerName" in Me) return "string" != typeof Me.containerQuery || Me.containerName && !OM.test(Me.containerName) ? null : `@container ${Me.containerName?`${Me.containerName} `:""}${Me.containerQuery} {`;
                          if ("string" == typeof Me.conditionText) {
                            let Be = "";
                            try {
                              var Pe;
                              Be = (null === (Pe = ee.constructor) || void 0 === Pe ? void 0 : Pe.name) || ""
                            } catch (ee) {
                              return null
                            }
                            return "" === Be || "Object" === Be || "CSSSupportsRule" === Be ? `@supports ${Me.conditionText} {` : null
                          }
                          return "string" == typeof Me.name ? "keyText" in Me.cssRules[0] ? OM.test(Me.name) ? `@keyframes ${Me.name} {` : null : "" === Me.name ? "@layer {" : RM.test(Me.name) ? `@layer ${Me.name} {` : null : null
                        }(ee);
                        if (null === Be) return !1;
                        const fe = Pe.sheetHref;
                        return Me.push({
                          kind: "group",
                          rules: Array.from(ee.cssRules),
                          sheetHref: fe,
                          index: 0,
                          parts: [],
                          prelude: fe ? oM(Be, fe) : Be,
                          fixColons: "sheet" === Pe.kind && mM(ee) && ee.selectorText.includes(":")
                        }), !0
                      } catch (ee) {
                        return !1
                      }
                    }(Pe, ee)) return;
                  let Be = Pe.cssText;
                  "sheet" === ee.kind && mM(Pe) && Pe.selectorText.includes(":") && (Be = iM(Be)), ee.parts.push(ee.sheetHref ? oM(Be, ee.sheetHref) : Be), ee.index += 1
                }
                return function(ee) {
                  try {
                    const Pe = ee.rules || ee.cssRules;
                    if (!Pe) return !1;
                    je(Pe);
                    let Be = ee.href;
                    !Be && ee.ownerNode && (Be = ee.ownerNode.baseURI);
                    const Ee = Array.from(Pe);
                    return Me.push({
                        kind: "sheet",
                        sheet: ee,
                        rules: Ee,
                        sheetHref: Be,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ee, Me) {
                        const Pe = [{
                          sheet: Me,
                          rules: ee,
                          index: 0
                        }];
                        for (; Pe.length > 0;) {
                          const Me = Pe[Pe.length - 1];
                          if (Me.index >= Me.rules.length) {
                            Pe.pop();
                            continue
                          }
                          const Be = Me.rules[Me.index];
                          if (Me.index += 1, !dM(Be) || fe.has(Be)) continue;
                          let Ee = null;
                          try {
                            Ee = Be.styleSheet
                          } catch (ee) {
                            fe.set(Be, null);
                            continue
                          }
                          if (Ee && !Pe.some((ee => ee.sheet === Ee))) try {
                            const ee = Ee.rules || Ee.cssRules;
                            if (!ee) continue;
                            je(ee);
                            let Me = Ee.href;
                            !Me && Ee.ownerNode && (Me = Ee.ownerNode.baseURI);
                            const Ne = Array.from(ee);
                            fe.set(Be, {
                              sheet: Ee,
                              rules: Ne,
                              sheetHref: Me
                            }), Pe.push({
                              sheet: Ee,
                              rules: Ne,
                              index: 0
                            })
                          } catch (ee) {}
                        }
                      }(Ee, ee), !0
                  } catch (ee) {
                    return !1
                  }
                }(ee) || (Pe = !0), {
                  advance(ee) {
                    if (Pe) return !0;
                    const fe = ae();
                    let Ne = ee > 0 ? ee : 1;
                    try {
                      for (; !Pe && Ne > 0;) {
                        const Pe = Me[Me.length - 1];
                        if (Pe.index >= Pe.rules.length) {
                          let Me = null;
                          try {
                            if ("group" === Pe.kind) {
                              const ee = Pe.prelude + Pe.parts.join("") + "}";
                              Me = Pe.fixColons ? iM(ee) : ee
                            } else Me = FM(Pe.parts.join(""))
                          } catch (ee) {}
                          Ee(Me)
                        } else {
                          Ne -= 1;
                          try {
                            Qe(Pe)
                          } catch (ee) {
                            Ee(null)
                          }
                        }
                      }
                    } catch (ee) {
                      Pe = !0, Be = null
                    } finally {
                      he(ae() - fe)
                    }
                    return Pe
                  },
                  text: () => Pe ? Be : null,
                  remainingRules() {
                    if (Pe) return 0;
                    let ee = 0;
                    for (const Pe of Me) ee += Pe.rules.length - Pe.index;
                    return ee
                  }
                }
              }(Be))
            } catch (ee) {}
            if (!Pe || !Be) return MM(), null;
            const fe = Pe;
            let Ee = !1;
            const Ne = {
              sheet: Be,
              invalidate() {
                Ee = !0
              }
            };
            this.pendingDeferredSheets.add(Ne);
            let Qe = !1;
            return {
              advance: Pe => {
                if (Qe) return !0;
                const Fe = ae(),
                  ge = Xe();
                let Ue = !0;
                try {
                  if (Ee) return Qe = !0, MM(), !0;
                  if (!fe.advance(Pe)) return Ue = !1, !1;
                  Qe = !0;
                  const Ne = fe.text();
                  if (!ee.isConnected) return !0;
                  let Fe = null;
                  try {
                    Fe = ee.sheet
                  } catch (ee) {}
                  return Fe !== Be ? (MM(), !0) : Ne ? (this.emitCssTextMutation(ee, Me, Ne), !0) : (MM(), !0)
                } finally {
                  Ue && this.pendingDeferredSheets.delete(Ne), le(Ke = ae() - Fe, null != (ke = ge) ? ke : oe) || (qe.totalMs += Ke, Ke > qe.slowestSliceMs && (qe.slowestSliceMs = Ke))
                }
                var Ke, ke
              },
              remainingRules: () => fe.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Ne)
              }
            }
          }
          onCssomSheetMutation(ee) {
            if (ee && 0 !== this.pendingDeferredSheets.size)
              for (const Me of this.pendingDeferredSheets) Me.sheet === ee && (this.pendingDeferredSheets.delete(Me), Me.invalidate())
          }
          inlineDeferredLinkElement(ee, Me) {
            var Pe;
            null === (Pe = this.beginDeferredLinkInlining(ee, Me)) || void 0 === Pe || Pe.advance(1 / 0)
          }
          emitCssTextMutation(ee, Me, Pe) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Me,
                attributes: {
                  _cssText: IM({
                    element: ee,
                    name: "_cssText",
                    value: Pe,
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
          adoptStyleSheets(ee, Me) {
            if (0 === ee.length) return;
            const Pe = {
                id: Me,
                styleIds: []
              },
              Be = [];
            for (const fe of ee) {
              let ee;
              if (this.styleMirror.has(fe)) ee = this.styleMirror.getId(fe);
              else {
                const Me = this.styleMirror.add(fe);
                ee = Me;
                const Pe = ae();
                try {
                  se((() => {
                    try {
                      const ee = fe.rules || fe.cssRules;
                      ee && je(ee)
                    } catch (ee) {}
                    Be.push({
                      styleId: Me,
                      rules: Array.from(fe.rules || CSSRule, ((ee, Me) => ({
                        rule: kM(ee, fe.href),
                        index: Me
                      })))
                    })
                  }))
                } finally {
                  he(ae() - Pe)
                }
              }
              Pe.styleIds.push(ee)
            }
            Be.length > 0 && (Pe.styles = Be), this.adoptedStyleSheetCb(Pe)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), sM.forEach((ee => ee.abort())), sM.clear()
          }
          trackStylesheetInLinkElement(ee) {}
        },
        aB = class {
          constructor() {
            fM(this, "nodeMap", new WeakMap), fM(this, "active", !1)
          }
          inOtherBuffer(ee, Me) {
            const Pe = this.nodeMap.get(ee);
            return Pe && Array.from(Pe).some((ee => ee !== Me))
          }
          add(ee, Me) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ee, (this.nodeMap.get(ee) || new Set).add(Me))
          }
          destroy() {}
        },
        oB = !1;
      try {
        if (2 !== Array.from([1], (ee => 2 * ee))[0]) {
          var wB;
          const ee = document.createElement("iframe");
          document.body.appendChild(ee), Array.from = (null === (wB = ee.contentWindow) || void 0 === wB ? void 0 : wB.Array.from) || Array.from, document.body.removeChild(ee)
        }
      } catch (ee) {
        console.debug("Unable to override Array.from", ee)
      }
      var JB = new uM,
        XB = new Set([Fe.Mutation, Fe.MediaInteraction, Fe.StyleSheetRule, Fe.CanvasMutation, Fe.Font, Fe.Log, Fe.StyleDeclaration, Fe.AdoptedStyleSheet]);

      function lB(ee) {
        const Me = window;
        if ("function" == typeof Me.requestIdleCallback) {
          const Pe = Me.requestIdleCallback(ee, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ee;
              return null === (ee = Me.cancelIdleCallback) || void 0 === ee ? void 0 : ee.call(Me, Pe)
            }
          }
        }
        const Pe = setTimeout(ee, 250);
        return {
          cancel: () => clearTimeout(Pe)
        }
      }

      function GB() {
        let ee, Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Pe = !1,
          fe = !1;
        const {
          emit: Ee,
          checkoutEveryNms: Ne,
          checkoutEveryNth: ge,
          blockClass: Ue = "rr-block",
          blockSelector: Ke = null,
          ignoreClass: ke = "rr-ignore",
          ignoreSelector: ie = null,
          maskTextClass: de = "rr-mask",
          maskTextSelector: me = null,
          inlineStylesheet: Oe = !0,
          inlineStylesheetBudgetRules: Re,
          maskAllInputs: ue,
          maskInputOptions: Ze,
          slimDOMOptions: Se,
          maskInputFn: re,
          maskTextFn: Ie,
          maskAllElementAttributes: De = !1,
          maskAttributeFn: be,
          hooks: ve,
          packFn: ne,
          sampling: ae = {},
          dataURLOptions: oe = {},
          canvasResolutionScale: we,
          canvasMasking: Xe,
          mousemoveWait: le,
          recordDOM: Ge = !0,
          recordCanvas: Ve = !1,
          recordCrossOriginIframes: ye = !1,
          recordAfter: Le = ("DOMContentLoaded" === Me.recordAfter ? Me.recordAfter : "load"),
          userTriggeredOnInput: Ce = !1,
          collectFonts: We = !1,
          inlineImages: Ye = !1,
          plugins: Te,
          keepIframeSrcFn: xe = () => !1,
          ignoreCSSAttributes: He = new Set([]),
          attributeFilter: qe,
          errorHandler: ce
        } = Me;
        ! function(ee) {
          oP = ee
        }(ce);
        const je = Be({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, oe),
          se = !ye || window.parent === window;
        let he = !1;
        if (!se) try {
          window.parent.document && (he = !1)
        } catch (Me) {
          he = !0
        }
        if (se && !Ee) throw new Error("emit function is required");
        if (!se && !he) return () => {};
        void 0 !== le && void 0 === ae.mousemove && (ae.mousemove = le), JB.reset();
        const te = !0 === ue ? {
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
          } : void 0 !== Ze ? Ze : {
            password: !0
          },
          MM = BP(void 0 !== Se && Se);
        let BM;
        ! function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ee && !ee.NodeList.prototype.forEach && (ee.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ee && !ee.DOMTokenList.prototype.forEach && (ee.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let fM = 0;
        const EM = new Map;
        let NM, QM;
        const FM = ee => {
          for (const Me of Te || []) Me.eventProcessor && (ee = Me.eventProcessor(ee));
          return ne && !he && (ee = ne(ee)), ee
        };
        DB = (ee, Me) => {
          var Pe;
          const Be = ee;
          if (Be.timestamp = iP(), !(null === (Pe = LP[0]) || void 0 === Pe ? void 0 : Pe.isFrozen()) || Be.type === Qe.FullSnapshot || Be.type === Qe.IncrementalSnapshot && XB.has(Be.data.source) || LP.forEach((ee => ee.unfreeze())), se) null == Ee || Ee(FM(Be), Me);
          else if (he) {
            const ee = {
              type: "rrweb",
              event: FM(Be),
              origin: window.location.origin,
              isCheckout: Me
            };
            window.parent.postMessage(ee, "*")
          }
          if (Be.type === Qe.FullSnapshot) BM = Be, fM = 0;
          else if (Be.type === Qe.IncrementalSnapshot) {
            if (Be.data.source === Fe.Mutation && Be.data.isAttachIframe) return;
            fM++, (ge && fM >= ge || Ne && Be.timestamp - BM.timestamp > Ne) && bB(!0)
          }
        };
        const gM = ee => {
            if (ee.removes && ee.removes.length > 0) {
              const Me = ee.adds.length > 0 ? new Set(ee.adds.map((ee => ee.node.id))) : null,
                Pe = new Set;
              if (ee.adds.length > 0)
                for (const Be of ee.adds) {
                  const ee = JB.EEe(Be.node.id);
                  ee && "IFRAME" === ee.nodeName && Pe.add(ee)
                }
              ee.removes.forEach((ee => {
                let {
                  id: Be
                } = ee;
                if (Me && Me.has(Be)) return;
                const fe = iM.getIframeElementById(Be);
                fe && Pe.has(fe) ? iM.forgetIframeId(Be) : (null == NM || NM(Be), iM.removeIframeById(Be))
              })), null == QM || QM(), iM.cleanupDetachedIframes()
            }
            DB({
              type: Qe.IncrementalSnapshot,
              data: Be({
                source: Fe.Mutation
              }, ee)
            })
          },
          UM = ee => DB({
            type: Qe.IncrementalSnapshot,
            data: Be({
              source: Fe.Scroll
            }, ee)
          }),
          KM = ee => DB({
            type: Qe.IncrementalSnapshot,
            data: Be({
              source: Fe.CanvasMutation
            }, ee)
          }),
          kM = new AB({
            mutationCb: gM,
            adoptedStyleSheetCb: ee => DB({
              type: Qe.IncrementalSnapshot,
              data: Be({
                source: Fe.AdoptedStyleSheet
              }, ee)
            }),
            maskAllElementAttributes: De,
            maskAttributeFn: be
          }),
          iM = new eB({
            mirror: JB,
            mutationCb: gM,
            stylesheetManager: kM,
            recordCrossOriginIframes: ye,
            wrappedEmit: DB
          });
        for (const Be of Te || []) Be.getMirror && Be.getMirror({
          nodeMirror: JB,
          crossOriginIframeMirror: iM.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: iM.crossOriginIframeStyleMirror
        });
        const dM = new aB,
          mM = null == Xe ? void 0 : Xe.configured;
        vB = new nB({
          recordCanvas: Ve,
          mutationCb: KM,
          win: window,
          blockClass: Ue,
          blockSelector: Ke,
          mirror: JB,
          sampling: ae.canvas,
          dataURLOptions: je,
          resolutionScale: we,
          canvasMasking: Xe
        });
        const OM = new MB({
          mutationCb: gM,
          scrollCb: UM,
          bypassOptions: {
            blockClass: Ue,
            blockSelector: Ke,
            maskTextClass: de,
            maskTextSelector: me,
            inlineStylesheet: Oe,
            maskInputOptions: te,
            dataURLOptions: je,
            maskTextFn: Ie,
            maskInputFn: re,
            maskAllElementAttributes: De,
            maskAttributeFn: be,
            recordCanvas: Ve,
            canvasMaskingConfigured: mM,
            inlineImages: Ye,
            sampling: ae,
            slimDOMOptions: MM,
            iframeManager: iM,
            stylesheetManager: kM,
            canvasManager: vB,
            keepIframeSrcFn: xe,
            processedNodeManager: dM,
            attributeFilter: qe
          },
          mirror: JB
        });
        bB = function() {
          let Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Ge) {
            ze(Re);
            try {
              if (DB({
                  type: Qe.Meta,
                  data: {
                    href: window.location.href,
                    width: OP(),
                    height: mP()
                  }
                }, Me), Pe) return;
              null == ee || ee.cancel(), ee = void 0, kM.reset(), OM.init(), LP.forEach((ee => ee.lock()));
              let Be = null,
                fe = [];
              try {
                Be = function(ee, Me) {
                  const {
                    mirror: Pe = new uM,
                    blockClass: Be = "rr-block",
                    blockSelector: fe = null,
                    maskTextClass: Ee = "rr-mask",
                    maskTextSelector: Ne = null,
                    inlineStylesheet: Qe = !0,
                    inlineImages: Fe = !1,
                    recordCanvas: ge = !1,
                    canvasMaskingConfigured: Ue,
                    maskAllInputs: Ke = !1,
                    maskTextFn: ke,
                    maskInputFn: ie,
                    maskAllElementAttributes: de = !1,
                    maskAttributeFn: me,
                    slimDOM: Oe = !1,
                    dataURLOptions: Re,
                    preserveWhiteSpace: ue,
                    onSerialize: Ze,
                    onIframeLoad: Se,
                    iframeLoadTimeout: re,
                    onIframeListenerRegistered: Ie,
                    onStylesheetLoad: De,
                    stylesheetLoadTimeout: be,
                    keepIframeSrcFn: ve = () => !1,
                    maxDepth: ne,
                    inlineStylesheetBudgetRules: Ae
                  } = Me || {}, ae = !0 === Ke ? {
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
                  } : Ke, oe = BP(Oe);
                  ze(Ae);
                  try {
                    return PP(ee, {
                      doc: ee,
                      mirror: Pe,
                      blockClass: Be,
                      blockSelector: fe,
                      maskTextClass: Ee,
                      maskTextSelector: Ne,
                      skipChild: !1,
                      inlineStylesheet: Qe,
                      maskInputOptions: ae,
                      maskTextFn: ke,
                      maskInputFn: ie,
                      maskAllElementAttributes: de,
                      maskAttributeFn: me,
                      slimDOMOptions: oe,
                      dataURLOptions: Re,
                      inlineImages: Fe,
                      recordCanvas: ge,
                      canvasMaskingConfigured: Ue,
                      preserveWhiteSpace: ue,
                      onSerialize: Ze,
                      onIframeLoad: Se,
                      iframeLoadTimeout: re,
                      onIframeListenerRegistered: Ie,
                      onStylesheetLoad: De,
                      stylesheetLoadTimeout: be,
                      keepIframeSrcFn: ve,
                      newlyAddedElement: !1,
                      maxDepth: ne
                    })
                  } finally {
                    pe()
                  }
                }(document, {
                  mirror: JB,
                  blockClass: Ue,
                  blockSelector: Ke,
                  maskTextClass: de,
                  maskTextSelector: me,
                  inlineStylesheet: Oe,
                  maskAllInputs: te,
                  inlineStylesheetBudgetRules: Re,
                  maskTextFn: Ie,
                  maskInputFn: re,
                  maskAllElementAttributes: De,
                  maskAttributeFn: be,
                  slimDOM: MM,
                  dataURLOptions: je,
                  recordCanvas: Ve,
                  canvasMaskingConfigured: mM,
                  inlineImages: Ye,
                  onSerialize(ee) {
                    IP(ee, JB) && iM.addIframe(ee), DP(ee, JB) && kM.trackLinkElement(ee), bP(ee) && OM.addShadowRoot(Ae.shadowRoot(ee), document)
                  },
                  onIframeLoad(ee, Me) {
                    iM.attachIframe(ee, Me), OM.observeAttachShadow(ee)
                  },
                  onIframeListenerRegistered(ee, Me) {
                    iM.registerLoadListenerDisposer(ee, Me)
                  },
                  onStylesheetLoad(ee, Me) {
                    kM.attachLinkElement(ee, Me)
                  },
                  keepIframeSrcFn: xe
                })
              } finally {
                fe = eM()
              }
              if (Pe) return;
              if (!Be) return console.warn("Failed to snapshot the document");
              if (DB({
                  type: Qe.FullSnapshot,
                  data: {
                    node: Be,
                    initialOffset: dP(window)
                  }
                }, Me), Pe) return;
              if (LP.forEach((ee => ee.unlock())), vB.onFullSnapshot(), fe.length) {
                const Me = function(ee, Me, Pe) {
                  let Be = !1,
                    fe = null,
                    Ee = 0,
                    Ne = null;
                  const Qe = () => null !== Ne || ee.length > Ee,
                    Fe = () => {
                      const Pe = ee[Ee];
                      ee[Ee] = null, Ee += 1, Pe && QP((() => {
                        Ne = Me.beginDeferredLinkInlining(Pe, JB.getId(Pe))
                      }))
                    },
                    ge = () => {
                      if (!Ne) return;
                      const ee = Ne;
                      let Me = !0;
                      QP((() => {
                        Me = ee.advance(200)
                      })), Me && (Ne = null)
                    },
                    Ue = ee => {
                      if (fe = null, Be) return;
                      let Me = 0;
                      do {
                        try {
                          Ne || Fe(), ge()
                        } catch (ee) {
                          null == Ne || Ne.discard(), Ne = null, PM(1)
                        }
                        Me += 1
                      } while (!Be && Qe() && (ee ? !ee.didTimeout && ee.timeRemaining() > 5 : 10 > Me));
                      Be || (Qe() ? fe = lB(Ue) : Pe())
                    };
                  return fe = lB(Ue), {
                    cancel() {
                      Be = !0, null == Ne || Ne.discard(), Ne = null, null == fe || fe.cancel(), fe = null
                    },
                    flush() {
                      if (Be) return;
                      Be = !0, null == fe || fe.cancel(), fe = null;
                      let Me = 0,
                        Ue = 0;
                      for (; Qe() && 50 > Me;) {
                        Ne || Fe();
                        const Pe = Ne;
                        if (Pe)
                          if (Math.floor(Pe.remainingRules() / 200) + 1 > 50 - Me) Pe.discard(), Ne = null, Ue += 1;
                          else {
                            try {
                              ge()
                            } catch (ee) {
                              null == Ne || Ne.discard(), Ne = null, Ue += 1
                            }
                            Me += 1
                          }
                      }
                      if (Qe() || Ue > 0) {
                        let Me = Ue + (null !== Ne ? 1 : 0);
                        for (let Pe = Ee; ee.length > Pe; Pe++) null !== ee[Pe] && (Me += 1);
                        PM(Me), null == Ne || Ne.discard(), Ne = null
                      }
                      Pe()
                    }
                  }
                }(fe, kM, (() => {
                  ee === Me && (ee = void 0)
                }));
                ee = Me
              }
              ye && iM.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && kM.adoptStyleSheets(document.adoptedStyleSheets, JB.getId(document))
            } finally {
              pe()
            }
          }
        };
        try {
          const Me = [];
          Me.push(EP("pagehide", (() => {
            try {
              null == ee || ee.flush()
            } catch (Me) {}
            ee = void 0
          }), window));
          for (const ee of ["visibilitychange", "freeze", "resume"]) Me.push(EP(ee, Je, document));
          NM = ee => {
            const Pe = EM.get(ee);
            Pe && (Pe.forEach((ee => {
              QP(ee);
              const Pe = Me.indexOf(ee); - 1 !== Pe && Me.splice(Pe, 1)
            })), EM.delete(ee))
          }, QM = () => {
            for (const [Me] of EM) {
              const Pe = JB.EEe(Me);
              if (Pe) try {
                Pe.contentDocument && Pe.contentDocument.defaultView || null == NM || NM(Me)
              } catch (ee) {
                null == NM || NM(Me)
              } else null == NM || NM(Me)
            }
          };
          const Ee = ee => {
            var Me;
            return yP(jP)({
              mutationCb: gM,
              mousemoveCb: (ee, Me) => DB({
                type: Qe.IncrementalSnapshot,
                data: {
                  source: Me,
                  positions: ee
                }
              }),
              mouseInteractionCb: ee => DB({
                type: Qe.IncrementalSnapshot,
                data: Be({
                  source: Fe.MouseInteraction
                }, ee)
              }),
              scrollCb: UM,
              viewportResizeCb: ee => DB({
                type: Qe.IncrementalSnapshot,
                data: Be({
                  source: Fe.ViewportResize
                }, ee)
              }),
              inputCb: ee => DB({
                type: Qe.IncrementalSnapshot,
                data: Be({
                  source: Fe.Input
                }, ee)
              }),
              mediaInteractionCb: ee => DB({
                type: Qe.IncrementalSnapshot,
                data: Be({
                  source: Fe.MediaInteraction
                }, ee)
              }),
              styleSheetRuleCb: ee => DB({
                type: Qe.IncrementalSnapshot,
                data: Be({
                  source: Fe.StyleSheetRule
                }, ee)
              }),
              styleDeclarationCb: ee => DB({
                type: Qe.IncrementalSnapshot,
                data: Be({
                  source: Fe.StyleDeclaration
                }, ee)
              }),
              canvasMutationCb: KM,
              fontCb: ee => DB({
                type: Qe.IncrementalSnapshot,
                data: Be({
                  source: Fe.Font
                }, ee)
              }),
              selectionCb(ee) {
                DB({
                  type: Qe.IncrementalSnapshot,
                  data: Be({
                    source: Fe.Selection
                  }, ee)
                })
              },
              customElementCb(ee) {
                DB({
                  type: Qe.IncrementalSnapshot,
                  data: Be({
                    source: Fe.CustomElement
                  }, ee)
                })
              },
              blockClass: Ue,
              ignoreClass: ke,
              ignoreSelector: ie,
              maskTextClass: de,
              maskTextSelector: me,
              maskInputOptions: te,
              inlineStylesheet: Oe,
              sampling: ae,
              recordDOM: Ge,
              recordCanvas: Ve,
              canvasMaskingConfigured: mM,
              inlineImages: Ye,
              userTriggeredOnInput: Ce,
              collectFonts: We,
              doc: ee,
              maskInputFn: re,
              maskTextFn: Ie,
              maskAllElementAttributes: De,
              maskAttributeFn: be,
              keepIframeSrcFn: xe,
              blockSelector: Ke,
              slimDOMOptions: MM,
              dataURLOptions: je,
              mirror: JB,
              iframeManager: iM,
              stylesheetManager: kM,
              shadowDomManager: OM,
              processedNodeManager: dM,
              canvasManager: vB,
              ignoreCSSAttributes: He,
              attributeFilter: qe,
              plugins: (null == Te || null === (Me = Te.filter((ee => ee.observer))) || void 0 === Me ? void 0 : Me.map((ee => ({
                name: ee.name,
                observer: ee.observer,
                options: ee.options,
                callback: Me => DB({
                  type: Qe.Plugin,
                  data: {
                    plugin: ee.name,
                    payload: Me
                  }
                })
              })))) || []
            }, ve)
          };
          iM.addLoadListener((ee => {
            try {
              const Pe = JB.getId(ee),
                Be = Ee(ee.contentDocument);
              if ("function" == typeof Be && (Me.push(Be), -1 !== Pe)) {
                let ee = EM.get(Pe);
                ee || (ee = new Set, EM.set(Pe, ee)), ee.add(Be)
              }
            } catch (Me) {
              console.warn(Me)
            }
          })), iM.addPageHideListener((ee => {
            const Me = JB.getId(ee);
            null == NM || NM(Me), TP(ee)
          }));
          let Ne = -1;
          const ge = ee => DB({
              type: Qe.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ee
              }
            }),
            Re = () => {
              var ee, Me, Pe, Be;
              const fe = document,
                Ee = null !== (ee = null !== (Me = null !== (Pe = null !== (Be = fe.fullscreenElement) && void 0 !== Be ? Be : fe.webkitFullscreenElement) && void 0 !== Pe ? Pe : fe.mozFullScreenElement) && void 0 !== Me ? Me : fe.msFullscreenElement) && void 0 !== ee ? ee : null,
                Qe = Ee ? JB.getId(Ee) : -1;
              Qe !== Ne && (-1 !== Ne && ge({
                id: Ne,
                enter: !1
              }), Ne = Qe, -1 !== Qe && ge({
                id: Qe,
                enter: !0
              }))
            },
            ue = () => {
              if (Pe || fe) return;
              if (fe = !0, bB(), Pe) return;
              const ee = Ee(document);
              Pe ? "function" == typeof ee && FP([ee]) : ("function" == typeof ee && Me.push(ee), Me.push(EP("fullscreenchange", Re)), Me.push(EP("webkitfullscreenchange", Re)), Me.push(EP("mozfullscreenchange", Re)), Me.push(EP("MSFullscreenChange", Re)), oB = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? ue() : (Me.push(EP("DOMContentLoaded", (() => {
            DB({
              type: Qe.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Le && setTimeout(ue, 0)
          }))), Me.push(EP("load", (() => {
            DB({
              type: Qe.Load,
              data: {}
            }), "load" === Le && ue()
          }), window))), () => {
            Pe = !0;
            try {
              null == ee || ee.flush()
            } catch (Me) {}
            ee = void 0, FP(Me), dM.destroy(), iM.removeLoadListener(), iM.destroy(), EM.clear(), OM.reset(), JB.reset(), oB = !1, oP = void 0
          }
        } catch (Me) {
          console.warn(Me)
        }
      }
      GB.addCustomEvent = (ee, Me) => {
        if (!oB) throw new Error("please add custom event after start recording");
        DB({
          type: Qe.Custom,
          data: {
            tag: ee,
            payload: Me
          }
        })
      }, GB.freezePage = () => {
        LP.forEach((ee => ee.freeze()))
      }, GB.takeFullSnapshot = ee => {
        if (!oB) throw new Error("please take full snapshot after start recording");
        bB(ee)
      }, GB.isRecording = () => oB, GB.mirror = JB, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var VB = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${VB.source}`, "i"), new RegExp(VB.source, "gi"), "0".repeat(32), "0".repeat(16);
      var yB = Object.create(null);

      function LB(ee) {
        return LB = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
          return typeof ee
        } : function(ee) {
          return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
        }, LB(ee)
      }

      function CB(ee, Me, Pe) {
        return (Me = function(ee) {
          var Me = function(ee) {
            if ("object" != LB(ee) || !ee) return ee;
            var Me = ee[Symbol.toPrimitive];
            if (void 0 !== Me) {
              var Pe = Me.call(ee, "string");
              if ("object" != LB(Pe)) return Pe;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ee)
          }(ee);
          return "symbol" == LB(Me) ? Me : Me + ""
        }(Me)) in ee ? Object.defineProperty(ee, Me, {
          value: Pe,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ee[Me] = Pe, ee
      }
      yB.Node = Object.create(null), yB.ShadowRoot = Object.create(null), yB.MutationObserver = Object.create(null), yB.Element = Object.create(null);
      var WB = class {
          constructor(ee) {
            CB(this, "fileName", void 0), CB(this, "functionName", void 0), CB(this, "lineNumber", void 0), CB(this, "columnNumber", void 0), this.fileName = ee.fileName || "", this.functionName = ee.functionName || "", this.lineNumber = ee.lineNumber, this.columnNumber = ee.columnNumber
          }
          toString() {
            const ee = this.lineNumber || "",
              Me = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ee}:${Me})` : `${this.fileName}:${ee}:${Me}`
          }
        },
        YB = /(^|@)\S+:\d+/,
        TB = /^\s*at .*(\S+:\d+|\(native\))/m,
        xB = /^(eval@)?(\[native code])?$/,
        HB = {
          parse(ee) {
            return ee ? void 0 !== ee.stacktrace || void 0 !== ee["opera#sourceloc"] ? this.parseOpera(ee) : ee.stack && ee.stack.match(TB) ? this.parseV8OrIE(ee) : ee.stack ? this.parseFFOrSafari(ee) : [] : []
          },
          extractLocation(ee) {
            if (-1 === ee.indexOf(":")) return [ee];
            const Me = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ee.replace(/[()]/g, ""));
            if (!Me) throw new Error(`Cannot parse given url: ${ee}`);
            return [Me[1], Me[2] || void 0, Me[3] || void 0]
          },
          parseV8OrIE(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !!ee.match(TB)
            }), this).map((function(ee) {
              ee.indexOf("(eval ") > -1 && (ee = ee.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Me = ee.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Pe = Me.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Me = Pe ? Me.replace(Pe[0], "") : Me;
              const Be = Me.split(/\s+/).slice(1),
                fe = this.extractLocation(Pe ? Pe[1] : Be.pop());
              return new WB({
                functionName: Be.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(fe[0]) > -1 ? void 0 : fe[0],
                lineNumber: fe[1],
                columnNumber: fe[2]
              })
            }), this)
          },
          parseFFOrSafari(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !ee.match(xB)
            }), this).map((function(ee) {
              if (ee.indexOf(" > eval") > -1 && (ee = ee.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ee.indexOf("@") && -1 === ee.indexOf(":")) return new WB({
                functionName: ee
              });
              {
                const Me = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Pe = ee.match(Me),
                  Be = Pe && Pe[1] ? Pe[1] : void 0,
                  fe = this.extractLocation(ee.replace(Me, ""));
                return new WB({
                  functionName: Be,
                  fileName: fe[0],
                  lineNumber: fe[1],
                  columnNumber: fe[2]
                })
              }
            }), this)
          },
          parseOpera(ee) {
            return !ee.stacktrace || ee.message.indexOf("\n") > -1 && ee.message.split("\n").length > ee.stacktrace.split("\n").length ? this.parseOpera9(ee) : ee.stack ? this.parseOpera11(ee) : this.parseOpera10(ee)
          },
          parseOpera9(ee) {
            const Me = /Line (\d+).*script (?:in )?(\S+)/i,
              Pe = ee.message.split("\n"),
              Be = [];
            for (let fe = 2, Ee = Pe.length; Ee > fe; fe += 2) {
              const ee = Me.exec(Pe[fe]);
              ee && Be.push(new WB({
                fileName: ee[2],
                lineNumber: parseFloat(ee[1])
              }))
            }
            return Be
          },
          parseOpera10(ee) {
            const Me = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Pe = ee.stacktrace.split("\n"),
              Be = [];
            for (let fe = 0, Ee = Pe.length; Ee > fe; fe += 2) {
              const ee = Me.exec(Pe[fe]);
              ee && Be.push(new WB({
                functionName: ee[3] || void 0,
                fileName: ee[2],
                lineNumber: parseFloat(ee[1])
              }))
            }
            return Be
          },
          parseOpera11(ee) {
            return ee.stack.split("\n").filter((function(ee) {
              return !!ee.match(YB) && !ee.match(/^Error created at/)
            }), this).map((function(ee) {
              const Me = ee.split("@"),
                Pe = this.extractLocation(Me.pop());
              return new WB({
                functionName: (Me.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Pe[0],
                lineNumber: Pe[1],
                columnNumber: Pe[2]
              })
            }), this)
          }
        };

      function qB(ee) {
        if (!ee || !ee.outerHTML) return "";
        let Me = "";
        for (; ee.parentElement;) {
          let Pe = ee.localName;
          if (!Pe) break;
          Pe = Pe.toLowerCase();
          const Be = ee.parentElement,
            fe = [];
          if (Be.children && Be.children.length > 0)
            for (let ee = 0; Be.children.length > ee; ee++) {
              const Me = Be.children[ee];
              Me.localName && Me.localName.toLowerCase && Me.localName.toLowerCase() === Pe && fe.push(Me)
            }
          fe.length > 1 && (Pe += `:eq(${fe.indexOf(ee)})`), Me = Pe + (Me ? ">" + Me : ""), ee = Be
        }
        return Me
      }

      function zB(ee) {
        return Array.isArray(ee)
      }

      function pB(ee) {
        return "object" == typeof ee && null !== ee && !zB(ee)
      }

      function cB(ee, Me) {
        if (0 === Me) return !0;
        const Pe = Object.keys(ee);
        for (const Be of Pe)
          if (pB(ee[Be]) && cB(ee[Be], Me - 1)) return !0;
        return !1
      }

      function jB(ee, Me) {
        const Pe = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Pe, Me);
        const Be = [],
          fe = [];
        return JSON.stringify(ee, (function(ee, Me) {
          if (Be.length > 0) {
            const Pe = Be.indexOf(this);
            ~Pe ? Be.splice(Pe + 1) : Be.push(this), ~Pe ? fe.splice(Pe, 1 / 0, ee) : fe.push(ee), ~Be.indexOf(Me) && (Me = Be[0] === Me ? "[Circular ~]" : "[Circular ~." + fe.slice(0, Be.indexOf(Me)).join(".") + "]")
          } else Be.push(Me);
          if (null === Me) return Me;
          if (void 0 === Me) return "undefined";
          if (pB(Ee = Me) && Object.keys(Ee).length > Pe.numOfKeysLimit || "function" == typeof Ee || pB(Ee) && cB(Ee, Pe.depthOfLimit)) return function(ee) {
            let Me = ee.toString();
            return Pe.stringLengthLimit && Me.length > Pe.stringLengthLimit && (Me = `${Me.slice(0,Pe.stringLengthLimit)}...`), Me
          }(Me);
          var Ee;
          if ("bigint" == typeof Me) return Me.toString() + "n";
          if (Me instanceof Event) {
            const ee = {};
            for (const Pe in Me) {
              const Be = Me[Pe];
              ee[Pe] = zB(Be) ? qB(Be.length ? Be[0] : null) : Be
            }
            return ee
          }
          return Me instanceof Node ? Me instanceof HTMLElement ? Me ? Me.outerHTML : "" : Me.nodeName : Me instanceof Error ? Me.stack ? Me.stack + "\nEnd of stack for Error object" : Me.name + ": " + Me.message : Me
        }))
      }
      var sB = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function hB(ee, Me, Pe) {
        const Be = Pe ? Object.assign({}, sB, Pe) : sB,
          fe = Be.logger;
        if (!fe) return () => {};
        let Ee;
        Ee = "string" == typeof fe ? Me[fe] : fe;
        let Ne = 0,
          Qe = !1,
          Fe = !0;
        const ge = [];
        if (Be.level.includes("error")) {
          const Pe = Me => {
            const Pe = Me.message;
            ee({
              level: "error",
              trace: HB.parse(Me.error).map((ee => ee.toString())),
              payload: [jB(Pe, Be.stringifyOptions)]
            })
          };
          Me.addEventListener("error", Pe), ge.push((() => {
            Me.removeEventListener("error", Pe)
          }));
          const fe = Me => {
            let Pe, fe;
            Me.reason instanceof Error ? (Pe = Me.reason, fe = [jB(`Uncaught (in promise) ${Pe.name}: ${Pe.message}`, Be.stringifyOptions)]) : (Pe = new Error, fe = [jB("Uncaught (in promise)", Be.stringifyOptions), jB(Me.reason, Be.stringifyOptions)]), ee({
              level: "error",
              trace: HB.parse(Pe).map((ee => ee.toString())),
              payload: fe
            })
          };
          Me.addEventListener("unhandledrejection", fe), ge.push((() => {
            Me.removeEventListener("unhandledrejection", fe)
          }))
        }
        for (const Ke of Be.level) ge.push(Ue(Ee, Ke));
        return () => {
          Fe = !1, ge.forEach((ee => ee()))
        };

        function Ue(Me, Pe) {
          return Me[Pe] ? function(fe, Ee) {
            try {
              if (!(Ee in fe)) return () => {};
              const ge = fe[Ee],
                Ue = {
                  next: ge
                },
                Ke = (fe => function() {
                  for (var Ee = arguments.length, ge = new Array(Ee), Ue = 0; Ue < Ee; Ue++) ge[Ue] = arguments[Ue];
                  if (fe.apply(Me, ge), Fe && !("assert" === Pe && ge[0] || Qe)) {
                    Qe = !0;
                    try {
                      const Me = HB.parse(new Error).map((ee => ee.toString())).splice(1),
                        fe = ("assert" === Pe ? ge.slice(1) : ge).map((ee => jB(ee, Be.stringifyOptions)));
                      Ne++, Be.lengthThreshold > Ne ? ee({
                        level: Pe,
                        trace: Me,
                        payload: fe
                      }) : Ne === Be.lengthThreshold && ee({
                        level: "warn",
                        trace: [],
                        payload: [jB("The number of log records reached the threshold.")]
                      })
                    } catch (ee) {
                      fe.apply(Me, ["rrweb logger error:", ee, ...ge])
                    } finally {
                      Qe = !1
                    }
                  }
                })((function() {
                  for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
                  return Ue.next.apply(this, Me)
                }));
              return "function" == typeof Ke && (Ke.prototype = Ke.prototype || {}, Object.defineProperties(Ke, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: ge
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Ue
                }
              })), fe[Ee] = Ke, () => {
                if (fe[Ee] === Ke) return void(fe[Ee] = Ue.next);
                const ee = ee => {
                  var Me;
                  return "function" == typeof ee ? null !== (Me = ee.__rrweb_layer__) && void 0 !== Me ? Me : ee.__posthog_layer__ : void 0
                };
                let Me = fe[Ee],
                  Pe = ee(Me);
                for (; Pe;) {
                  if (Pe.next === Ke) return void(Pe.next = Ue.next);
                  Me = Pe.next, Pe = ee(Me)
                }
              }
            } catch (ee) {
              return () => {}
            }
          }(Me, Pe) : () => {}
        }
      }
      const tB = "u" > typeof window ? window : void 0,
        ef = "u" > typeof globalThis ? globalThis : tB,
        Mf = null == ef ? void 0 : ef.document,
        Pf = null == ef ? void 0 : ef.location;
      null != ef && ef.XMLHttpRequest && new ef.XMLHttpRequest;
      const Bf = "undefined" != typeof globalThis ? globalThis : tB;
      Bf && "undefined" == typeof self && (Bf.self = Bf), Bf && "undefined" == typeof File && (Bf.File = function() {});
      const ff = null != tB ? tB : {},
        Ef = Object.prototype,
        Nf = Ef.hasOwnProperty,
        Qf = Ef.toString,
        Ff = Array.isArray || function(ee) {
          return "[object Array]" === Qf.call(ee)
        },
        gf = ee => "function" == typeof ee,
        Uf = ee => ee === Object(ee) && !Ff(ee),
        Kf = ee => void 0 === ee,
        kf = ee => "[object String]" == Qf.call(ee),
        df = ee => null === ee,
        mf = ee => Kf(ee) || df(ee),
        Of = ee => "[object Number]" == Qf.call(ee) && ee == ee,
        Rf = ee => "[object Boolean]" === Qf.call(ee),
        uf = ee => ee instanceof FormData;

      function Zf(ee, Me, Pe, Be, fe) {
        return Me > Pe && (Be.warn("min cannot be greater than max."), Me = Pe), Of(ee) ? ee > Pe ? (Be.warn(" cannot be  greater than max: " + Pe + ". Using max value instead."), Pe) : Me > ee ? (Be.warn(" cannot be less than min: " + Me + ". Using min value instead."), Me) : ee : (Be.warn(" must be a number. using max or fallback. max: " + Pe + ", fallback: " + fe), Zf(null != fe ? fe : Pe, Me, Pe, Be))
      }
      var Sf = class {
        constructor(ee) {
          this.C = {}, this.I = ee.I, this.R = Zf(ee.bucketSize, 0, 100, ee.A), this.$ = Zf(ee.refillRate, 0, this.R, ee.A), this.O = Zf(ee.refillInterval, 0, 864e5, ee.A)
        }
        F(ee, Me) {
          const Pe = Math.floor((Me - ee.lastAccess) / this.O);
          Pe > 0 && (ee.tokens = Math.min(ee.tokens + Pe * this.$, this.R), ee.lastAccess = ee.lastAccess + Pe * this.O)
        }
        consumeRateLimit(ee) {
          var Me;
          const Pe = Date.now(),
            Be = String(ee);
          let fe = this.C[Be];
          return fe ? this.F(fe, Pe) : (fe = {
            tokens: this.R,
            lastAccess: Pe
          }, this.C[Be] = fe), 0 === fe.tokens || (fe.tokens--, 0 === fe.tokens && (null === (Me = this.I) || void 0 === Me || Me.call(this, ee)), 0 === fe.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function rf(ee) {
        return ee ? ee.split("#")[0] : ee
      }
      const If = "NativeGzipValidationError";
      let Df;
      const bf = ee => {
          throw function(ee, Me) {
            const Pe = new Error(Me);
            try {
              Object.defineProperty(Pe, "name", {
                value: ee,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ee) {}
            return Pe
          }(If, `Native gzip produced invalid output: ${ee}`)
        },
        vf = (nf = Ee((function*(ee, Me) {
          18 > ee.size && bf("too-short");
          const Pe = new Uint8Array(yield ee.slice(0, 10).arrayBuffer());
          var Be;
          (2 > (Be = Pe).length || 31 !== Be[0] || 139 !== Be[1] || 8 !== Pe[2]) && bf("invalid-header");
          const fe = new DataView(yield ee.slice(ee.size - 8).arrayBuffer());
          fe.getUint32(0, !0) !== (ee => {
            const Me = (() => {
              if (Df) return Df;
              Df = [];
              for (let ee = 0; 256 > ee; ee++) {
                let Me = ee;
                for (let ee = 0; 8 > ee; ee++) Me = 1 & Me ? 3988292384 ^ Me >>> 1 : Me >>> 1;
                Df[ee] = Me >>> 0
              }
              return Df
            })();
            let Pe = 4294967295;
            for (let Be = 0; ee.length > Be; Be++) Pe = Me[255 & (Pe ^ ee[Be])] ^ Pe >>> 8;
            return (4294967295 ^ Pe) >>> 0
          })(Me) && bf("invalid-crc");
          const Ee = Me.length >>> 0;
          fe.getUint32(4, !0) !== Ee && bf("invalid-size")
        })), function(ee, Me) {
          return nf.apply(this, arguments)
        });
      var nf;

      function Af() {
        return Af = Ee((function*(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Me = (new TextEncoder).encode(ee),
              Pe = new globalThis.CompressionStream("gzip"),
              fe = Pe.writable.getWriter(),
              Ne = fe.write(Me).then((() => fe.close())).catch((Be = Ee((function*(ee) {
                try {
                  yield fe.abort(ee)
                } catch (ee) {}
                throw ee
              })), function(ee) {
                return Be.apply(this, arguments)
              })),
              Qe = new Response(Pe.readable).blob(),
              [Fe] = yield Promise.all([Qe, Ne]);
            return yield vf(Fe, Me), Fe
          } catch (ee) {
            if (null == Pe ? void 0 : Pe.rethrow) throw ee;
            return Me && console.error("Failed to gzip compress data", ee), null
          }
          var Be
        })), Af.apply(this, arguments)
      }
      const af = "0.9.4",
        of = {
          DEBUG: !1,
          LIB_VERSION: af,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: af
        },
        wf = function(ee) {
          let {
            debugEnabled: Me
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Pe = {
            N(Pe) {
              let Be;
              try {
                Be = typeof window > "u" ? void 0 : window
              } catch (ee) {
                return
              }
              for (var fe = arguments.length, Ee = new Array(fe > 1 ? fe - 1 : 0), Ne = 1; Ne < fe; Ne++) Ee[Ne - 1] = arguments[Ne];
              Be && (of.DEBUG || Be.POSTHOG_DEBUG || Me) && !Kf(Be.console) && Be.console && ("__rrweb_original__" in Be.console[Pe] ? Be.console[Pe].__rrweb_original__ : Be.console[Pe])(ee, ...Ee)
            },
            debug() {
              for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
              Pe.N("debug", ...Me)
            },
            info() {
              for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
              Pe.N("log", ...Me)
            },
            warn() {
              for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
              Pe.N("warn", ...Me)
            },
            error() {
              for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
              Pe.N("error", ...Me)
            },
            critical() {
              for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
              console.error(ee, ...Pe)
            },
            uninitializedWarning(ee) {
              Pe.error(`You must initialize PostHog before calling ${ee}`)
            },
            createLogger: (Me, Pe) => wf(`${ee} ${Me}`, Pe)
          };
          return Pe
        },
        Jf = wf("[PostHog.js]"),
        Xf = Jf.createLogger;

      function lf(ee, Me) {
        if (!mf(ee))
          if (Ff(ee)) ee.forEach(Me);
          else if (uf(ee)) ee.forEach(((ee, Pe) => Me(ee, Pe)));
        else
          for (const Pe in ee) Nf.call(ee, Pe) && Me(ee[Pe], Pe)
      }

      function Gf(ee, Me, Pe, Be) {
        const {
          capture: fe = !1,
          passive: Ee = !0
        } = null != Be ? Be : {};
        null == ee || ee.addEventListener(Me, Pe, {
          capture: fe,
          passive: Ee
        })
      }
      const Vf = ["localhost", "127.0.0.1"],
        yf = ee => {
          const Me = null == Mf ? void 0 : Mf.createElement("a");
          return Kf(Me) ? null : (Me.href = ee, Me)
        },
        Lf = () => {},
        Cf = ee => {
          var Me;
          if (gf(ee)) return null !== (Me = ee.__posthog_layer__) && void 0 !== Me ? Me : ee.__rrweb_layer__
        };

      function Wf(ee, Me, Pe) {
        try {
          if (!(Me in ee)) return Lf;
          const Be = {
              next: ee[Me]
            },
            fe = Pe((function() {
              for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
              return Be.next.apply(this, Me)
            }));
          return gf(fe) && (fe.prototype = fe.prototype || {}, Object.defineProperties(fe, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Be
            }
          })), ee[Me] = fe, () => {
            if (ee[Me] === fe) return void(ee[Me] = Be.next);
            let Pe = ee[Me],
              Ee = Cf(Pe);
            for (; Ee;) {
              if (Ee.next === fe) return void(Ee.next = Be.next);
              Pe = Ee.next, Ee = Cf(Pe)
            }
          }
        } catch (ee) {
          return Lf
        }
      }

      function Yf(ee, Me) {
        var Pe;
        const Be = function(ee) {
            try {
              return "string" == typeof ee ? new URL(ee).hostname : "url" in ee ? new URL(ee.url).hostname : ee.hostname
            } catch (ee) {
              return null
            }
          }(ee),
          fe = {
            hostname: Be,
            isHostDenied: !1
          };
        if (!(null === (Pe = Me.payloadHostDenyList) || void 0 === Pe ? void 0 : Pe.length) || !(null == Be ? void 0 : Be.trim().length)) return fe;
        for (const Ee of Me.payloadHostDenyList)
          if (Be.endsWith(Ee)) return {
            hostname: Be,
            isHostDenied: !0
          };
        return fe
      }

      function Tf(ee) {
        var Me;
        const Pe = null == tB || null === (Me = tB.location) || void 0 === Me ? void 0 : Me.href;
        return Kf(Pe) ? void 0 : function(ee, Me) {
          var Pe;
          const Be = null == ee || null === (Pe = ee.config) || void 0 === Pe ? void 0 : Pe.get_current_url;
          if (!gf(Be)) return Me;
          try {
            const ee = Be(Me);
            return kf(ee) && ee ? ee : Me
          } catch (ee) {
            return Jf.error("Error in get_current_url, falling back to window.location.href", ee), Me
          }
        }(ee, Pe)
      }
      const xf = "$stored_person_properties",
        Hf = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        qf = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        zf = [16, 15, 14, 13],
        pf = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        jf = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        sf = /[0-9A-Za-z_]/;

      function hf(ee) {
        let Me = 0,
          Pe = !1;
        for (let Be = ee.length - 1; Be >= 0; Be--) {
          let fe = ee.charCodeAt(Be) - 48;
          Pe && (fe *= 2, fe > 9 && (fe -= 9)), Me += fe, Pe = !Pe
        }
        return Me % 10 == 0
      }
      const tf = 1e6;

      function eE(ee) {
        var Me;
        return Math.min(tf, null !== (Me = ee.payloadSizeLimitBytes) && void 0 !== Me ? Me : tf)
      }
      const ME = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ee => ee,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: tf,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        PE = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        BE = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        fE = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        EE = ee => {
          mf(ee) || lf(Object.keys(ee), (Me => {
            (ee => {
              const Me = ee.toLowerCase();
              return PE.includes(Me) || fE.some((ee => Me.includes(ee)))
            })(Me) && (ee[Me] = "redacted")
          }))
        },
        NE = ["/s/", "/e/", "/i/"];

      function QE(ee, Me, Pe, Be) {
        if (mf(ee)) return ee;
        let fe = (null == Me ? void 0 : Me["content-length"]) || function(ee) {
          return new Blob([ee]).size
        }(ee);
        return kf(fe) && (fe = parseInt(fe)), fe > Pe ? `[SessionRecording] ${Be} body too large to record (${fe} bytes)` : ee
      }

      function FE(ee, Me) {
        if (mf(ee)) return ee;
        let Pe = ee;
        return function(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (mf(ee)) return !1;
          if (kf(ee)) {
            if (ee = ee.trim(), Me ? Hf.test((ee || "").replace(/[- ]/g, "")) : function(ee) {
                let Me;
                for (qf.lastIndex = 0; Me = qf.exec(ee);) {
                  const ee = Me[2];
                  if (!ee) continue;
                  const Pe = ee.replace(/[- ]/g, "");
                  for (let Me = 0; Pe.length > Me; Me++)
                    for (const ee of zf) {
                      const Be = Me + ee;
                      if (Pe.length >= Be) {
                        const ee = Pe.slice(Me, Be);
                        if (Hf.test(ee) && hf(ee)) return !0
                      }
                    }
                }
                return !1
              }(ee)) return !1;
            if (Me ? pf.test(ee) : function(ee) {
                let Me;
                for (jf.lastIndex = 0; Me = jf.exec(ee);) {
                  const ee = Me[1],
                    Pe = Me[3];
                  if (!(ee && Pe && sf.test(ee) && sf.test(Pe))) return !0
                }
                return !1
              }(ee)) return !1
          }
          return !0
        }(Pe, !1) || (Pe = "[SessionRecording] " + Me + " body redacted"), lf(BE, (ee => {
          (null == Pe ? void 0 : Pe.length) && -1 !== (null == Pe ? void 0 : Pe.indexOf(ee)) && (Pe = "[SessionRecording] " + Me + " body redacted as might contain: " + ee)
        })), Pe
      }
      const gE = new WeakSet,
        UE = Xf("[Recorder]"),
        KE = ee => "navigation" === ee.entryType,
        kE = ee => "resource" === ee.entryType,
        iE = () => {};

      function dE(ee, Me) {
        var Pe;
        return KE(Me) && "complete" === (null === (Pe = ee.document) || void 0 === Pe ? void 0 : Pe.readyState) && Me.loadEventEnd > 0
      }

      function mE(ee, Me) {
        return Me.recordInitialRequests ? ee.performance.getEntries().filter((Pe => dE(ee, Pe) || kE(Pe) && Me.initiatorTypes.includes(Pe.initiatorType))) : Me.performanceEntryTypeToObserve.includes("navigation") ? function(ee) {
          var Me;
          return "complete" !== (null === (Me = ee.document) || void 0 === Me ? void 0 : Me.readyState) ? [] : ee.performance.getEntriesByType("navigation").filter((Me => dE(ee, Me)))
        }(ee) : []
      }

      function OE(ee, Me) {
        return !!Me && (Rf(Me) || Me[ee])
      }

      function RE(ee) {
        if ("undefined" == typeof Request) return !1;
        if (ee instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ee)
        } catch (ee) {
          return !1
        }
      }
      const uE = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function ZE(ee) {
        let {
          type: Me,
          recordBody: Pe,
          headers: Be,
          url: fe
        } = ee;

        function Ee(ee) {
          const Me = Object.keys(Be).find((ee => "content-type" === ee.toLowerCase())),
            Pe = Me && Be[Me];
          return ee.some((ee => null == Pe ? void 0 : Pe.toLowerCase().includes(ee)))
        }
        if (!Pe) return !1;
        if (function ee(Me) {
            try {
              return "string" == typeof Me ? Me.startsWith("blob:") : Me instanceof URL ? "blob:" === Me.protocol : !!RE(Me) && ee(Me.url)
            } catch (ee) {
              return !1
            }
          }(fe)) return !1;
        if (Ee(uE)) return !1;
        if (Rf(Pe)) return !0;
        if (Ff(Pe)) return Ee(Pe);
        const Ne = Pe[Me];
        return Rf(Ne) ? Ne : Ee(Ne)
      }

      function SE(ee, Me, Pe, Be, fe) {
        return rE.apply(this, arguments)
      }

      function rE() {
        return rE = Ee((function*(ee, Me, Pe, Be, fe) {
          let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Ee > 10) return UE.warn("Failed to get performance entry for request", {
            url: Pe,
            initiatorType: Me
          }), null;
          const Ne = function(ee, Me) {
            for (let Pe = ee.length - 1; Pe >= 0; Pe -= 1)
              if (Me(ee[Pe])) return ee[Pe]
          }(ee.performance.getEntriesByName(Pe), (ee => kE(ee) && ee.initiatorType === Me && (Kf(Be) || ee.startTime >= Be) && (Kf(fe) || fe >= ee.startTime)));
          return Ne || (yield new Promise((ee => setTimeout(ee, 50 * Ee))), SE(ee, Me, Pe, Be, fe, Ee + 1))
        })), rE.apply(this, arguments)
      }

      function IE(ee) {
        let {
          body: Me,
          options: Pe,
          url: Be
        } = ee;
        if (mf(Me)) return null;
        const {
          hostname: fe,
          isHostDenied: Ee
        } = Yf(Be, Pe);
        if (Ee) return fe + " is in deny list";
        if (kf(Me)) return Me;
        if ((ee => "u" > typeof Document && ee instanceof Document)(Me)) return Me.textContent;
        if (uf(Me)) return function(ee) {
          let Me, Pe, Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const fe = [];
          return lf(ee, (function(ee, Be) {
            Kf(ee) || Kf(Be) || "undefined" === Be || (Me = encodeURIComponent((ee => ee instanceof File)(ee) ? ee.name : ee.toString()), Pe = encodeURIComponent(Be), fe[fe.length] = Pe + "=" + Me)
          })), fe.join(Be)
        }(Me);
        if (Uf(Me)) try {
          return JSON.stringify(Me)
        } catch (Me) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Me)
      }

      function DE(ee, Me) {
        let {
          entry: Pe,
          method: fe,
          status: Ee,
          networkRequest: Ne,
          isInitial: Qe,
          start: Fe,
          end: ge,
          url: Ue,
          initiatorType: Ke
        } = Me;
        Fe = Pe ? Pe.startTime : Fe, ge = Pe ? Pe.responseEnd : ge;
        const ke = Math.floor(Date.now() - ee.performance.now()),
          ie = Math.floor(ke + (Fe || 0)),
          de = [Be(Be({}, Pe ? JSON.parse(JSON.stringify(Pe.toJSON())) : {
            name: Ue
          }), {}, {
            startTime: Kf(Fe) ? void 0 : Math.round(Fe),
            endTime: Kf(ge) ? void 0 : Math.round(ge),
            timeOrigin: ke,
            timestamp: ie,
            method: fe,
            initiatorType: Ke || (Pe ? Pe.initiatorType : void 0),
            status: Ee,
            requestHeaders: Ne.requestHeaders,
            requestBody: Ne.requestBody,
            responseHeaders: Ne.responseHeaders,
            responseBody: Ne.responseBody,
            isInitial: Qe
          })];
        if ((ee => !df(ee) && ("navigation" === ee.entryType || "resource" === ee.entryType))(Pe))
          for (const Be of Pe.serverTiming || []) de.push({
            timeOrigin: ke,
            timestamp: ie,
            startTime: Math.round(Pe.startTime),
            name: Be.name,
            duration: Be.duration,
            entryType: "serverTiming"
          });
        return de
      }
      const bE = ["video/", "audio/"];

      function vE(ee) {
        return Uf(ee) && gf(ee.getReader) && gf(ee.tee)
      }
      const nE = "[SessionReplay] Timeout while trying to read body",
        AE = "[SessionReplay] Failed to read body";

      function aE(ee) {
        return `${AE}: ${ee}`
      }

      function oE(ee) {
        return `[SessionReplay] Body too large to record (> ${ee} bytes)`
      }

      function wE(ee, Me) {
        if (!Me.streamNetworkBody) return function(ee) {
          return new Promise((Me => {
            const Pe = setTimeout((() => Me(nE)), 500);
            try {
              ee.clone().text().then((ee => Me(ee)), (ee => Me(aE(ee)))).finally((() => clearTimeout(Pe)))
            } catch (ee) {
              clearTimeout(Pe), Me(AE)
            }
          }))
        }(ee);
        const Pe = eE(Me);
        return function(ee, Me) {
          try {
            var Pe, Be;
            const fe = null === (Pe = ee.headers) || void 0 === Pe || null === (Be = Pe.get) || void 0 === Be ? void 0 : Be.call(Pe, "content-length");
            if (!fe) return !1;
            const Ee = parseInt(fe, 10);
            return Number.isFinite(Ee) && Ee > Me
          } catch (ee) {
            return !1
          }
        }(ee, Pe) ? Promise.resolve(oE(Pe)) : function(ee, Me) {
          return new Promise((Pe => {
            let Be, fe = !1;

            function Ee() {
              try {
                null == Be || Be.cancel().catch((() => {}))
              } catch (ee) {}
            }

            function Ne(ee) {
              fe || (fe = !0, clearTimeout(Qe), Ee(), Pe(ee))
            }
            const Qe = setTimeout((() => Ne(nE)), 500);
            let Fe;
            try {
              Fe = ee.clone()
            } catch (ee) {
              return void Ne(AE)
            }
            const ge = Fe.body;
            if (!vE(ge) || "undefined" == typeof TextDecoder) {
              try {
                Fe.text().then((ee => Ne(ee)), (ee => Ne(aE(ee))))
              } catch (ee) {
                Ne(AE)
              }
              return
            }
            try {
              Be = ge.getReader()
            } catch (ee) {
              return void Ne(AE)
            }
            const Ue = [];
            let Ke = 0;
            ! function ee() {
              Be.read().then((Pe => {
                let {
                  done: Be,
                  value: Qe
                } = Pe;
                if (fe) Ee();
                else if (Be) Ne((new TextDecoder).decode(function(ee, Me) {
                  const Pe = new Uint8Array(Me);
                  let Be = 0;
                  for (const fe of ee) Pe.set(fe, Be), Be += fe.byteLength;
                  return Pe
                }(Ue, Ke)));
                else {
                  if (Qe) {
                    if (Ke + Qe.byteLength > Me) return void Ne(oE(Me));
                    Ke += Qe.byteLength, Ue.push(Qe)
                  }
                  ee()
                }
              }), (ee => Ne(aE(ee))))
            }()
          }))
        }(ee, Pe)
      }

      function JE(ee) {
        return XE.apply(this, arguments)
      }

      function XE() {
        return (XE = Ee((function*(ee) {
          let {
            r: Me,
            options: Pe,
            url: Be
          } = ee;
          const {
            hostname: fe,
            isHostDenied: Ee
          } = Yf(Be, Pe);
          return Ee ? Promise.resolve(fe + " is in deny list") : wE(Me, Pe)
        }))).apply(this, arguments)
      }

      function lE(ee) {
        return GE.apply(this, arguments)
      }

      function GE() {
        return (GE = Ee((function*(ee) {
          let {
            r: Me,
            options: Pe,
            url: Be
          } = ee;
          const fe = function(ee) {
            let {
              r: Me,
              options: Pe,
              url: Be
            } = ee;
            var fe;
            if ("chunked" === Me.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Ee = null === (fe = Me.headers.get("Content-Type")) || void 0 === fe ? void 0 : fe.toLowerCase(),
              Ne = bE.some((ee => null == Ee ? void 0 : Ee.startsWith(ee)));
            if (Ee && Ne) return `Content-Type ${Ee} is not supported`;
            const {
              hostname: Qe,
              isHostDenied: Fe
            } = Yf(Be, Pe);
            return Fe ? Qe + " is in deny list" : null
          }({
            r: Me,
            options: Pe,
            url: Be
          });
          return df(fe) ? wE(Me, Pe) : Promise.resolve(fe)
        }))).apply(this, arguments)
      }
      let VE = null;

      function yE(ee, Me, Pe) {
        if (!("performance" in Me)) return () => {};
        if (VE) return UE.warn("Network observer already initialised, doing nothing"), () => {};
        const fe = Pe ? Object.assign({}, ME, Pe) : ME;
        let Ne = !0,
          Qe = !1;
        const Fe = Me => {
            if (!Ne) return;
            const Pe = [];
            let Ee = !1;
            Me.requests.forEach((ee => {
              const Me = "serverTiming" === ee.entryType;
              if (Me && Ee) return;
              let Be;
              try {
                Be = fe.maskRequestFn(ee)
              } catch (ee) {
                return Qe || (Qe = !0, UE.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Me || (Ee = !0))
              }
              Me || (Ee = !Be || (ee => !!ee && gE.has(ee))(Be)), Be && Pe.push(Be)
            })), Pe.length > 0 && ee(Be(Be({}, Me), {}, {
              requests: Pe
            }))
          },
          ge = function(ee, Me, Pe) {
            try {
              ee({
                requests: mE(Me, Pe).flatMap((ee => DE(Me, {
                  entry: ee,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ee) {
              UE.error("Failed to capture initial performance entries for network capture", ee)
            }
            const Be = Me.PerformanceObserver,
              fe = null == Be ? void 0 : Be.supportedEntryTypes;
            if (!Be || !Ff(fe)) return;
            const Ee = fe.filter((ee => Pe.performanceEntryTypeToObserve.includes(ee)));
            if (!Ee.length) return;
            const Ne = new Be((Be => {
              ee({
                requests: Be.getEntries().filter((ee => KE(ee) || kE(ee) && Pe.initiatorTypes.includes(ee.initiatorType) && (ee => !Pe.recordBody && !Pe.recordHeaders || "xmlhttprequest" !== ee.initiatorType && "fetch" !== ee.initiatorType)(ee))).flatMap((ee => DE(Me, {
                  entry: ee,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Ne.observe({
              entryTypes: Ee
            }), () => {
              Ne.disconnect()
            }
          }(Fe, Me, fe),
          Ue = fe.recordHeaders || fe.recordBody;
        if (!ge && !Ue) return Ne = !1, iE;
        let Ke = () => {},
          ke = () => {};
        return Ue && (Ke = function(ee, Me, Pe) {
          if (!Pe.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Be = OE("request", Pe.recordHeaders),
            fe = OE("response", Pe.recordHeaders),
            Ee = Wf(Me.XMLHttpRequest.prototype, "open", (Ee => function(Ne, Qe) {
              let Fe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                ge = arguments.length > 3 ? arguments[3] : void 0,
                Ue = arguments.length > 4 ? arguments[4] : void 0;
              const Ke = this;
              try {
                const Ee = new Request(Qe),
                  Fe = {};
                let ge, Ue;
                const ke = {},
                  ie = Ke.setRequestHeader.bind(Ke);
                Ke.setRequestHeader = (ee, Me) => (ke[ee] = Me, ie(ee, Me)), Be && (Fe.requestHeaders = ke);
                const de = Ke.send.bind(Ke);
                Ke.send = ee => (ZE({
                  type: "request",
                  headers: ke,
                  url: Qe,
                  recordBody: Pe.recordBody
                }) && (Fe.requestBody = IE({
                  body: ee,
                  options: Pe,
                  url: Qe
                })), ge = Me.performance.now(), de(ee));
                const me = () => {
                    Ke.removeEventListener("readystatechange", Oe), Ke.removeEventListener("error", me), Ke.removeEventListener("abort", me), Ke.removeEventListener("timeout", me)
                  },
                  Oe = () => {
                    if (Ke.readyState !== Ke.DONE) return;
                    me(), Ue = Me.performance.now();
                    const Be = {};
                    Ke.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ee => {
                      const Me = ee.split(": "),
                        Pe = Me.shift(),
                        fe = Me.join(": ");
                      Pe && (Be[Pe] = fe)
                    })), fe && (Fe.responseHeaders = Be), ZE({
                      type: "response",
                      headers: Be,
                      url: Qe,
                      recordBody: Pe.recordBody
                    }) && (Fe.responseBody = IE({
                      body: Ke.response,
                      options: Pe,
                      url: Qe
                    })), SE(Me, "xmlhttprequest", Ee.url, ge, Ue).then((Pe => {
                      ee({
                        requests: DE(Me, {
                          entry: Pe,
                          method: Ne,
                          status: null == Ke ? void 0 : Ke.status,
                          networkRequest: Fe,
                          start: ge,
                          end: Ue,
                          url: Qe.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Ke.addEventListener("readystatechange", Oe), Ke.addEventListener("error", me), Ke.addEventListener("abort", me), Ke.addEventListener("timeout", me)
              } catch (ee) {
                UE.error("Failed to instrument XHR for network capture", ee)
              }
              Ee.call(Ke, Ne, Qe.toString(), Fe, ge, Ue)
            }));
          return () => {
            Ee()
          }
        }(Fe, Me, fe), ke = !0 === fe.captureFetchSynchronously ? function(ee, Me, Pe) {
          if (!Pe.initiatorTypes.includes("fetch")) return () => {};
          const Be = OE("request", Pe.recordHeaders),
            fe = OE("response", Pe.recordHeaders),
            Ne = Wf(Me, "fetch", (Ne => function(Qe, Fe) {
              let ge;
              try {
                ge = new Request(Qe, Fe)
              } catch (ee) {
                UE.error("Failed to instrument fetch for network capture", ee);
                try {
                  return Promise.resolve(Ne(Qe, Fe))
                } catch (ee) {
                  return new Promise(((Pe, Be) => Be(ee)))
                }
              }
              const Ue = {};
              let Ke, ke;
              const ie = Ee((function*() {
                  try {
                    const ee = {};
                    ge.headers.forEach(((Me, Pe) => {
                      ee[Pe] = Me
                    })), Be && (Ue.requestHeaders = ee), !vE(null == Fe ? void 0 : Fe.body) && ZE({
                      type: "request",
                      headers: ee,
                      url: Qe,
                      recordBody: Pe.recordBody
                    }) && (Ue.requestBody = yield JE({
                      r: ge,
                      options: Pe,
                      url: Qe
                    }))
                  } catch (ee) {
                    UE.error("Failed to record fetch request for network capture", ee)
                  }
                }))(),
                de = (me = Ee((function*(ee) {
                  try {
                    const Me = {};
                    ee.headers.forEach(((ee, Pe) => {
                      Me[Pe] = ee
                    })), fe && (Ue.responseHeaders = Me), ZE({
                      type: "response",
                      headers: Me,
                      url: Qe,
                      recordBody: Pe.recordBody
                    }) && (Ue.responseBody = yield lE({
                      r: ee,
                      options: Pe,
                      url: Qe
                    }))
                  } catch (ee) {
                    UE.error("Failed to record fetch response for network capture", ee)
                  }
                })), function(ee) {
                  return me.apply(this, arguments)
                });
              var me;
              try {
                Ke = Me.performance.now()
              } catch (ee) {}
              let Oe;
              try {
                Oe = RE(Qe) ? Ne(ge) : Ne(Qe, Fe)
              } catch (ee) {
                Oe = new Promise(((Pe, Be) => Be(ee)))
              }
              const Re = Promise.resolve(Oe).then((ee => {
                try {
                  ke = Me.performance.now()
                } catch (ee) {}
                return {
                  status: "fulfilled",
                  response: ee
                }
              }), (ee => ({
                status: "rejected",
                error: ee
              })));
              return Ee((function*() {
                let Pe;
                try {
                  yield ie;
                  const ee = yield Re;
                  if ("rejected" === ee.status) throw ee.error;
                  return Pe = ee.response, yield de(Pe), Pe
                } finally {
                  (Be = Pe, SE(Me, "fetch", ge.url, Ke, ke).then((Pe => {
                    ee({
                      requests: DE(Me, {
                        entry: Pe,
                        method: ge.method,
                        status: null == Be ? void 0 : Be.status,
                        networkRequest: Ue,
                        start: Ke,
                        end: ke,
                        url: ge.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Be
              }))()
            }));
          return () => {
            Ne()
          }
        }(Fe, Me, fe) : function(ee, Me, Pe) {
          if (!Pe.initiatorTypes.includes("fetch")) return () => {};
          const Be = OE("request", Pe.recordHeaders),
            fe = OE("response", Pe.recordHeaders),
            Ne = Wf(Me, "fetch", (Ne => function() {
              var Qe = Ee((function*(Ee, Qe) {
                let Fe, ge;
                try {
                  Fe = new Request(Ee, Qe)
                } catch (ee) {
                  return UE.error("Failed to instrument fetch for network capture", ee), Ne(Ee, Qe)
                }
                const Ue = {};
                let Ke, ke;
                try {
                  try {
                    const ee = {};
                    Fe.headers.forEach(((Me, Pe) => {
                      ee[Pe] = Me
                    })), Be && (Ue.requestHeaders = ee), !vE(null == Qe ? void 0 : Qe.body) && ZE({
                      type: "request",
                      headers: ee,
                      url: Ee,
                      recordBody: Pe.recordBody
                    }) && (Ue.requestBody = yield JE({
                      r: Fe,
                      options: Pe,
                      url: Ee
                    }))
                  } catch (ee) {
                    UE.error("Failed to record fetch request for network capture", ee)
                  }
                  Ke = Me.performance.now(), ge = RE(Ee) ? yield Ne(Fe): yield Ne(Ee, Qe), ke = Me.performance.now();
                  try {
                    const ee = {};
                    ge.headers.forEach(((Me, Pe) => {
                      ee[Pe] = Me
                    })), fe && (Ue.responseHeaders = ee), ZE({
                      type: "response",
                      headers: ee,
                      url: Ee,
                      recordBody: Pe.recordBody
                    }) && (Ue.responseBody = yield lE({
                      r: ge,
                      options: Pe,
                      url: Ee
                    }))
                  } catch (ee) {
                    UE.error("Failed to record fetch response for network capture", ee)
                  }
                  return ge
                } finally {
                  SE(Me, "fetch", Fe.url, Ke, ke).then((Pe => {
                    ee({
                      requests: DE(Me, {
                        entry: Pe,
                        method: Fe.method,
                        status: null == ge ? void 0 : ge.status,
                        networkRequest: Ue,
                        start: Ke,
                        end: ke,
                        url: Fe.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ee, Me) {
                return Qe.apply(this, arguments)
              }
            }()));
          return () => {
            Ne()
          }
        }(Fe, Me, fe)), VE = () => {
          Ne = !1, null == ge || ge(), Ke(), ke(), VE = null
        }, VE
      }
      const LE = "$replay_override_sampling",
        CE = "$replay_override_linked_flag",
        WE = "$replay_override_url_trigger",
        YE = "$replay_override_event_trigger",
        TE = "$session_is_sampled",
        xE = "$session_recording_url_trigger_activated_session",
        HE = "$session_recording_event_trigger_activated_session",
        qE = "$posthog_sr_group_event_trigger_",
        zE = "$posthog_sr_group_url_trigger_",
        pE = "$sess_rec_flush_size",
        cE = "$sdk_debug_replay_event_trigger_status",
        jE = "$sdk_debug_replay_linked_flag_trigger_status",
        sE = "$sdk_debug_replay_matched_recording_trigger_groups",
        hE = "$sdk_debug_replay_pending_trigger_conditions",
        tE = "$sdk_debug_replay_remote_trigger_matching_config",
        eN = "$sdk_debug_replay_trigger_groups_count",
        MN = "$sdk_debug_replay_url_trigger_status",
        PN = "$sdk_debug_rrweb_attached",
        BN = "$sdk_debug_rrweb_start_attempted",
        fN = "$session_recording_start_reason",
        EN = "disabled",
        NN = "sampled",
        QN = "active",
        FN = "buffering",
        gN = "paused",
        UN = "rrweb_error",
        KN = "trigger_activated",
        kN = "trigger_pending",
        iN = "trigger_disabled";

      function dN(ee, Me, Pe, Be, fe, Ee) {
        return 0 === Me ? iN : (null == ee ? void 0 : ee.get_property(Pe ? Be + Pe : fe)) === Ee ? KN : kN
      }

      function mN(ee, Me, Pe) {
        return Me.some((Me => {
          var Be;
          return "regex" === Me.matching && (null !== (Be = null == Pe ? void 0 : Pe.get(Me.url)) && void 0 !== Be ? Be : new RegExp(Me.url)).test(ee)
        }))
      }

      function ON(ee) {
        return ee.includes("trigger_activated") ? KN : ee.includes("trigger_pending") ? kN : iN
      }

      function RN(ee) {
        const Me = new Set(ee);
        switch (Me.delete(iN), Me.size) {
          case 0:
            return iN;
          case 1:
            return Array.from(Me)[0];
          default:
            return kN
        }
      }
      var uN = class {
          constructor(ee) {
            this.q = ee
          }
          triggerStatus(ee) {
            return ON(this.q.map((Me => Me.triggerStatus(ee))))
          }
          triggerStatusNoSideEffects(ee) {
            return ON(this.q.map((Me => Me.triggerStatusNoSideEffects(ee))))
          }
          stop() {
            this.q.forEach((ee => ee.stop()))
          }
        },
        ZN = class {
          constructor(ee) {
            this.q = ee
          }
          triggerStatus(ee) {
            return RN(this.q.map((Me => Me.triggerStatus(ee))))
          }
          triggerStatusNoSideEffects(ee) {
            return RN(this.q.map((Me => Me.triggerStatusNoSideEffects(ee))))
          }
          stop() {
            this.q.forEach((ee => ee.stop()))
          }
        },
        SN = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return KN
          }
          stop() {}
        };
      const rN = ee => "sessionRecording" in ee;
      var IN = class {
          constructor(ee, Me) {
            this._instance = ee, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Me
          }
          onConfig(ee) {
            var Me, Pe;
            this.j = (rN(ee) ? Uf(ee.sessionRecording) ? null === (Me = ee.sessionRecording) || void 0 === Me ? void 0 : Me.urlTriggers : [] : null == ee ? void 0 : ee.urlTriggers) || [], this.B = (rN(ee) ? Uf(ee.sessionRecording) ? null === (Pe = ee.sessionRecording) || void 0 === Pe ? void 0 : Pe.urlBlocklist : [] : null == ee ? void 0 : ee.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ee of this.j)
              if ("regex" === ee.matching && !this.H.has(ee.url)) try {
                this.H.set(ee.url, new RegExp(ee.url))
              } catch (Me) {
                Jf.error("Invalid URL trigger regex pattern:", ee.url, Me)
              }
            for (const ee of this.B)
              if ("regex" === ee.matching && !this.U.has(ee.url)) try {
                this.U.set(ee.url, new RegExp(ee.url))
              } catch (Me) {
                Jf.error("Invalid URL blocklist regex pattern:", ee.url, Me)
              }
          }
          onRemoteConfig(ee) {
            this.onConfig(ee)
          }
          Z(ee) {
            return dN(this._instance, this.j.length, this.V, zE, xE, ee)
          }
          triggerStatus(ee) {
            const Me = this.triggerStatusNoSideEffects(ee);
            return this._instance.register_for_session({
              [MN]: Me
            }), Me
          }
          triggerStatusNoSideEffects(ee) {
            return this.Z(ee)
          }
          isCurrentUrlBlocked() {
            const ee = Tf(this._instance);
            if (!ee) return !1;
            try {
              return mN(ee, this.B, this.U)
            } catch (ee) {
              return !0
            }
          }
          checkUrlBlocklist(ee, Me) {
            const Pe = Tf(this._instance);
            if (!Pe) return;
            if (Pe === this.W) return;
            this.W = Pe;
            const Be = this.urlBlocked,
              fe = mN(Pe, this.B, this.U);
            Be && fe || (fe && !Be ? ee() : !fe && Be && Me())
          }
          checkUrlTriggerConditions(ee, Me, Pe, Be) {
            const fe = Tf(this._instance);
            if (!fe) return;
            if (fe === this.W) return;
            this.W = fe;
            const Ee = this.urlBlocked,
              Ne = mN(fe, this.B, this.U);
            Ne && !Ee ? ee() : !Ne && Ee && Me();
            const Qe = this.Z(Be) === KN,
              Fe = mN(fe, this.j, this.H);
            !Qe && Fe && Pe("url", fe)
          }
          stop() {
            this.W = ""
          }
        },
        DN = class {
          constructor(ee) {
            this._instance = ee, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ee = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [jE]: ee
            }), ee
          }
          triggerStatusNoSideEffects() {
            let ee = kN;
            return mf(this.linkedFlag) && (ee = iN), this.linkedFlagSeen && (ee = KN), ee
          }
          onConfig(ee, Me) {
            var Pe;
            if (this.linkedFlag = (rN(ee) ? Uf(ee.sessionRecording) ? null === (Pe = ee.sessionRecording) || void 0 === Pe ? void 0 : Pe.linkedFlag : null : null == ee ? void 0 : ee.linkedFlag) || null, !mf(this.linkedFlag) && !this.linkedFlagSeen) {
              const ee = kf(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Pe = kf(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Be, fe) => {
                let Ee = !1;
                if (Uf(fe) && ee in fe) {
                  const Me = fe[ee];
                  Ee = Rf(Me) ? !0 === Me : Pe ? Me === Pe : !!Me
                }
                const Ne = Ee && !this.linkedFlagSeen;
                this.linkedFlagSeen = Ee, Ne && Me(ee, Pe)
              }))
            }
          }
          onRemoteConfig(ee, Me) {
            this.onConfig(ee, Me)
          }
          stop() {
            this.J()
          }
        },
        bN = class {
          constructor(ee, Me) {
            this._instance = ee, this.K = [], this.V = Me
          }
          onConfig(ee) {
            var Me;
            this.K = (rN(ee) ? Uf(ee.sessionRecording) ? null === (Me = ee.sessionRecording) || void 0 === Me ? void 0 : Me.eventTriggers : [] : null == ee ? void 0 : ee.eventTriggers) || []
          }
          onRemoteConfig(ee) {
            this.onConfig(ee)
          }
          X(ee) {
            return dN(this._instance, this.K.length, this.V, qE, HE, ee)
          }
          triggerStatus(ee) {
            const Me = this.triggerStatusNoSideEffects(ee);
            return this._instance.register_for_session({
              [cE]: Me
            }), Me
          }
          triggerStatusNoSideEffects(ee) {
            return this.X(ee)
          }
          checkEventTriggerConditions(ee, Me, Pe) {
            if (0 === this.K.length) return;
            const Be = this.X(Pe) === KN,
              fe = this.K.includes(ee);
            !Be && fe && Me("event", ee)
          }
          stop() {}
        },
        vN = class {
          constructor(ee, Me, Pe) {
            if (this._instance = ee, this.group = Me, this.Y = new IN(ee, Me.id), this.tt = new bN(ee, Me.id), this.et = new DN(ee), Me.conditions.events && Me.conditions.events.length > 0 || Me.conditions.urls && Me.conditions.urls.length > 0 || Me.conditions.flag) {
              const ee = (Me.conditions.events || []).map((ee => ee.name)),
                Be = {
                  urlTriggers: Me.conditions.urls || [],
                  eventTriggers: ee,
                  linkedFlag: Me.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Be), this.tt.onConfig(Be), this.et.onConfig(Be, Pe);
              const fe = [this.tt, this.Y, this.et];
              this.nt = "any" === Me.conditions.matchType ? new uN(fe) : new ZN(fe)
            } else this.nt = new SN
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
                status: Me
              } = ee;
              return Me === kN
            })).map((ee => {
              let {
                label: Me
              } = ee;
              return Me
            }))
          }
          checkEventTriggerConditions(ee, Me, Pe) {
            this.tt.checkEventTriggerConditions(ee, Me, Pe)
          }
          checkUrlTriggerConditions(ee, Me, Pe, Be) {
            this.Y.checkUrlTriggerConditions(ee, Me, Pe, Be)
          }
          activateTrigger(ee, Me) {
            var Pe;
            const Be = "url" === ee ? zE + this.group.id : qE + this.group.id;
            null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.register({
              [Be]: Me
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function nN(ee) {
        if (ee.rrwebError) return UN;
        if (!ee.receivedFlags) return FN;
        if (!ee.isRecordingEnabled) return EN;
        if (ee.urlTriggerMatching.urlBlocked) return gN;
        const Me = !0 === ee.isSampled,
          Pe = new uN([ee.eventTriggerMatching, ee.urlTriggerMatching, ee.linkedFlagMatching]).triggerStatus(ee.sessionId);
        return Me ? NN : "trigger_activated" === Pe ? QN : "trigger_pending" === Pe ? FN : !1 === ee.isSampled ? EN : QN
      }

      function AN(ee) {
        if (ee.rrwebError) return UN;
        if (!ee.receivedFlags) return FN;
        if (!ee.isRecordingEnabled) return EN;
        if (ee.urlTriggerMatching.urlBlocked) return gN;
        const Me = new ZN([ee.eventTriggerMatching, ee.urlTriggerMatching, ee.linkedFlagMatching]).triggerStatus(ee.sessionId),
          Pe = Me !== iN,
          Be = Rf(ee.isSampled);
        return Pe && "trigger_pending" === Me ? FN : Pe && "trigger_disabled" === Me || Be && !ee.isSampled ? EN : !0 === ee.isSampled ? NN : QN
      }

      function aN() {
        const ee = [];
        return function(Me, Pe) {
          if (Uf(Pe) || Ff(Pe)) {
            for (; ee.length > 0 && ee[ee.length - 1] !== this;) ee.pop();
            return ee.includes(Pe) ? "[Circular]" : (ee.push(Pe), Pe)
          }
          return Pe
        }
      }

      function oN(ee) {
        try {
          const Me = JSON.stringify(ee, aN());
          return Me ? new Blob([Me]).size : 0
        } catch (ee) {
          return -1
        }
      }

      function wN(ee) {
        if (df(ee)) return 4;
        if (Kf(ee)) return 0;
        switch (typeof ee) {
          case "string":
            return ee.length + 2;
          case "number":
            return String(ee).length;
          case "boolean":
            return ee ? 4 : 5;
          case "object": {
            if (Ff(ee)) {
              let Me = 2;
              for (let Pe = 0; ee.length > Pe; Pe++) {
                Pe > 0 && (Me += 1);
                const Be = ee[Pe];
                Me += Kf(Be) || df(Be) ? 4 : wN(Be)
              }
              return Me
            }
            const Me = ee;
            let Pe = 2,
              Be = !0;
            for (const ee in Me) {
              if (!{}.hasOwnProperty.call(Me, ee)) continue;
              const fe = Me[ee];
              Kf(fe) || (Be || (Pe += 1), Be = !1, Pe += ee.length + 3 + wN(fe))
            }
            return Pe
          }
          default:
            return 0
        }
      }

      function JN(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ee.size >= Me && ee.data.length > 1) {
          const Me = Math.floor(ee.data.length / 2),
            Pe = ee.sizes.slice(0, Me),
            Be = ee.sizes.slice(Me);
          return [JN({
            size: Pe.reduce(((ee, Me) => ee + Me), 0),
            data: ee.data.slice(0, Me),
            sizes: Pe,
            sessionId: ee.sessionId,
            windowId: ee.windowId
          }), JN({
            size: Be.reduce(((ee, Me) => ee + Me), 0),
            data: ee.data.slice(Me),
            sizes: Be,
            sessionId: ee.sessionId,
            windowId: ee.windowId
          })].flatMap((ee => ee))
        }
        return [ee]
      }
      var XN = Uint8Array,
        lN = Uint16Array,
        GN = Uint32Array,
        VN = new XN([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        yN = new XN([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        LN = new XN([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        CN = function(ee, Me) {
          for (var Pe = new lN(31), Be = 0; 31 > Be; ++Be) Pe[Be] = Me += 1 << ee[Be - 1];
          var fe = new GN(Pe[30]);
          for (Be = 1; 30 > Be; ++Be)
            for (var Ee = Pe[Be]; Pe[Be + 1] > Ee; ++Ee) fe[Ee] = Ee - Pe[Be] << 5 | Be;
          return [Pe, fe]
        },
        WN = CN(VN, 2),
        YN = WN[1];
      WN[0][28] = 258, YN[258] = 28;
      for (var TN = CN(yN, 0)[1], xN = new lN(32768), HN = 0; 32768 > HN; ++HN) {
        var qN = (43690 & HN) >>> 1 | (21845 & HN) << 1;
        xN[HN] = ((65280 & (qN = (61680 & (qN = (52428 & qN) >>> 2 | (13107 & qN) << 2)) >>> 4 | (3855 & qN) << 4)) >>> 8 | (255 & qN) << 8) >>> 1
      }
      var zN = function(ee, Me, Pe) {
          for (var Be = ee.length, fe = 0, Ee = new lN(Me); Be > fe; ++fe) ++Ee[ee[fe] - 1];
          var Ne, Qe = new lN(Me);
          for (fe = 0; Me > fe; ++fe) Qe[fe] = Qe[fe - 1] + Ee[fe - 1] << 1;
          if (Pe) {
            Ne = new lN(1 << Me);
            var Fe = 15 - Me;
            for (fe = 0; Be > fe; ++fe)
              if (ee[fe])
                for (var ge = fe << 4 | ee[fe], Ue = Me - ee[fe], Ke = Qe[ee[fe] - 1]++ << Ue, ke = Ke | (1 << Ue) - 1; ke >= Ke; ++Ke) Ne[xN[Ke] >>> Fe] = ge
          } else
            for (Ne = new lN(Be), fe = 0; Be > fe; ++fe) Ne[fe] = xN[Qe[ee[fe] - 1]++] >>> 15 - ee[fe];
          return Ne
        },
        pN = new XN(288);
      for (HN = 0; 144 > HN; ++HN) pN[HN] = 8;
      for (HN = 144; 256 > HN; ++HN) pN[HN] = 9;
      for (HN = 256; 280 > HN; ++HN) pN[HN] = 7;
      for (HN = 280; 288 > HN; ++HN) pN[HN] = 8;
      var cN = new XN(32);
      for (HN = 0; 32 > HN; ++HN) cN[HN] = 5;
      var jN = zN(pN, 9, 0),
        sN = zN(cN, 5, 0),
        hN = function(ee) {
          return (ee / 8 | 0) + (7 & ee && 1)
        },
        tN = function(ee, Me, Pe) {
          (null == Me || 0 > Me) && (Me = 0), (null == Pe || Pe > ee.length) && (Pe = ee.length);
          var Be = new(ee instanceof lN ? lN : ee instanceof GN ? GN : XN)(Pe - Me);
          return Be.set(ee.subarray(Me, Pe)), Be
        },
        eQ = function(ee, Me, Pe) {
          var Be = Me / 8 | 0;
          ee[Be] |= Pe <<= 7 & Me, ee[Be + 1] |= Pe >>> 8
        },
        MQ = function(ee, Me, Pe) {
          var Be = Me / 8 | 0;
          ee[Be] |= Pe <<= 7 & Me, ee[Be + 1] |= Pe >>> 8, ee[Be + 2] |= Pe >>> 16
        },
        PQ = function(ee, Me) {
          for (var Pe = [], Be = 0; ee.length > Be; ++Be) ee[Be] && Pe.push({
            s: Be,
            f: ee[Be]
          });
          var fe = Pe.length,
            Ee = Pe.slice();
          if (!fe) return [new XN(0), 0];
          if (1 == fe) {
            var Ne = new XN(Pe[0].s + 1);
            return Ne[Pe[0].s] = 1, [Ne, 1]
          }
          Pe.sort((function(ee, Me) {
            return ee.f - Me.f
          })), Pe.push({
            s: -1,
            f: 25001
          });
          var Qe = Pe[0],
            Fe = Pe[1],
            ge = 0,
            Ue = 1,
            Ke = 2;
          for (Pe[0] = {
              s: -1,
              f: Qe.f + Fe.f,
              l: Qe,
              r: Fe
            }; Ue != fe - 1;) Qe = Pe[Pe[Ke].f > Pe[ge].f ? ge++ : Ke++], Fe = Pe[ge != Ue && Pe[Ke].f > Pe[ge].f ? ge++ : Ke++], Pe[Ue++] = {
            s: -1,
            f: Qe.f + Fe.f,
            l: Qe,
            r: Fe
          };
          var ke = Ee[0].s;
          for (Be = 1; fe > Be; ++Be) Ee[Be].s > ke && (ke = Ee[Be].s);
          var ie = new lN(ke + 1),
            de = BQ(Pe[Ue - 1], ie, 0);
          if (de > Me) {
            Be = 0;
            var me = 0,
              Oe = de - Me,
              Re = 1 << Oe;
            for (Ee.sort((function(ee, Me) {
                return ie[Me.s] - ie[ee.s] || ee.f - Me.f
              })); fe > Be; ++Be) {
              var ue = Ee[Be].s;
              if (Me >= ie[ue]) break;
              me += Re - (1 << de - ie[ue]), ie[ue] = Me
            }
            for (me >>>= Oe; me > 0;) {
              var Ze = Ee[Be].s;
              Me > ie[Ze] ? me -= 1 << Me - ie[Ze]++ - 1 : ++Be
            }
            for (; Be >= 0 && me; --Be) {
              var Se = Ee[Be].s;
              ie[Se] == Me && (--ie[Se], ++me)
            }
            de = Me
          }
          return [new XN(ie), de]
        },
        BQ = function(ee, Me, Pe) {
          return -1 == ee.s ? Math.max(BQ(ee.l, Me, Pe + 1), BQ(ee.r, Me, Pe + 1)) : Me[ee.s] = Pe
        },
        fQ = function(ee) {
          for (var Me = ee.length; Me && !ee[--Me];);
          for (var Pe = new lN(++Me), Be = 0, fe = ee[0], Ee = 1, Ne = function(ee) {
              Pe[Be++] = ee
            }, Qe = 1; Me >= Qe; ++Qe)
            if (ee[Qe] == fe && Qe != Me) ++Ee;
            else {
              if (!fe && Ee > 2) {
                for (; Ee > 138; Ee -= 138) Ne(32754);
                Ee > 2 && (Ne(Ee > 10 ? Ee - 11 << 5 | 28690 : Ee - 3 << 5 | 12305), Ee = 0)
              } else if (Ee > 3) {
                for (Ne(fe), --Ee; Ee > 6; Ee -= 6) Ne(8304);
                Ee > 2 && (Ne(Ee - 3 << 5 | 8208), Ee = 0)
              }
              for (; Ee--;) Ne(fe);
              Ee = 1, fe = ee[Qe]
            } return [Pe.subarray(0, Be), Me]
        },
        EQ = function(ee, Me) {
          for (var Pe = 0, Be = 0; Me.length > Be; ++Be) Pe += ee[Be] * Me[Be];
          return Pe
        },
        NQ = function(ee, Me, Pe) {
          var Be = Pe.length,
            fe = hN(Me + 2);
          ee[fe] = 255 & Be, ee[fe + 1] = Be >>> 8, ee[fe + 2] = 255 ^ ee[fe], ee[fe + 3] = 255 ^ ee[fe + 1];
          for (var Ee = 0; Be > Ee; ++Ee) ee[fe + Ee + 4] = Pe[Ee];
          return 8 * (fe + 4 + Be)
        },
        QQ = function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
          eQ(Me, Ue++, Pe), ++fe[256];
          for (var Ke = PQ(fe, 15), ke = Ke[0], ie = Ke[1], de = PQ(Ee, 15), me = de[0], Oe = de[1], Re = fQ(ke), ue = Re[0], Ze = Re[1], Se = fQ(me), re = Se[0], Ie = Se[1], De = new lN(19), be = 0; ue.length > be; ++be) De[31 & ue[be]]++;
          for (be = 0; re.length > be; ++be) De[31 & re[be]]++;
          for (var ve = PQ(De, 7), ne = ve[0], Ae = ve[1], ae = 19; ae > 4 && !ne[LN[ae - 1]]; --ae);
          var oe, we, Je, Xe, le = ge + 5 << 3,
            Ge = EQ(fe, pN) + EQ(Ee, cN) + Ne,
            Ve = EQ(fe, ke) + EQ(Ee, me) + Ne + 14 + 3 * ae + EQ(De, ne) + (2 * De[16] + 3 * De[17] + 7 * De[18]);
          if (Ge >= le && Ve >= le) return NQ(Me, Ue, ee.subarray(Fe, Fe + ge));
          if (eQ(Me, Ue, 1 + (Ge > Ve)), Ue += 2, Ge > Ve) {
            oe = zN(ke, ie, 0), we = ke, Je = zN(me, Oe, 0), Xe = me;
            var ye = zN(ne, Ae, 0);
            for (eQ(Me, Ue, Ze - 257), eQ(Me, Ue + 5, Ie - 1), eQ(Me, Ue + 10, ae - 4), Ue += 14, be = 0; ae > be; ++be) eQ(Me, Ue + 3 * be, ne[LN[be]]);
            Ue += 3 * ae;
            for (var Le = [ue, re], Ce = 0; 2 > Ce; ++Ce) {
              var We = Le[Ce];
              for (be = 0; We.length > be; ++be) eQ(Me, Ue, ye[Ye = 31 & We[be]]), Ue += ne[Ye], Ye > 15 && (eQ(Me, Ue, We[be] >>> 5 & 127), Ue += We[be] >>> 12)
            }
          } else oe = jN, we = pN, Je = sN, Xe = cN;
          for (be = 0; Qe > be; ++be)
            if (Be[be] > 255) {
              var Ye;
              MQ(Me, Ue, oe[257 + (Ye = Be[be] >>> 18 & 31)]), Ue += we[Ye + 257], Ye > 7 && (eQ(Me, Ue, Be[be] >>> 23 & 31), Ue += VN[Ye]);
              var Te = 31 & Be[be];
              MQ(Me, Ue, Je[Te]), Ue += Xe[Te], Te > 3 && (MQ(Me, Ue, Be[be] >>> 5 & 8191), Ue += yN[Te])
            } else MQ(Me, Ue, oe[Be[be]]), Ue += we[Be[be]];
          return MQ(Me, Ue, oe[256]), Ue + we[256]
        },
        FQ = new GN([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        gQ = (new XN(0), function() {
          for (var ee = new GN(256), Me = 0; 256 > Me; ++Me) {
            for (var Pe = Me, Be = 9; --Be;) Pe = (1 & Pe && 3988292384) ^ Pe >>> 1;
            ee[Me] = Pe
          }
          return ee
        }()),
        UQ = function(ee, Me, Pe) {
          for (; Pe; ++Me) ee[Me] = Pe, Pe >>>= 8
        };

      function KQ(ee, Me) {
        var Pe = "";
        if (!Me && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ee);
        for (var Be = 0; ee.length > Be;) {
          var fe = ee[Be++];
          128 > fe || Me ? Pe += String.fromCharCode(fe) : 224 > fe ? Pe += String.fromCharCode((31 & fe) << 6 | 63 & ee[Be++]) : 240 > fe ? Pe += String.fromCharCode((15 & fe) << 12 | (63 & ee[Be++]) << 6 | 63 & ee[Be++]) : (fe = ((15 & fe) << 18 | (63 & ee[Be++]) << 12 | (63 & ee[Be++]) << 6 | 63 & ee[Be++]) - 65536, Pe += String.fromCharCode(55296 | fe >> 10, 56320 | 1023 & fe))
        }
        return Pe
      }
      var kQ = class {
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Pe, Be, fe, Ee;
          this._rrweb = ee, this.it = Me, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ee = Date.now(),
              Me = ee - this.ot;
            Me > 0 ? (this.ct = Math.min(this.dt, this.ct + Me / 1e3 * this.ht), this.ot = ee) : this.ot = ee
          }, this.ft = ee => {
            if (!this.rt[ee]) {
              var Me, Pe;
              this.rt[ee] = !0;
              const Be = this.vt(ee);
              null === (Me = (Pe = this.it).onBlockedNode) || void 0 === Me || Me.call(Pe, ee, Be)
            }
          }, this.yt = ee => {
            const Me = this.vt(ee);
            if ("svg" !== (null == Me ? void 0 : Me.nodeName) && Me instanceof Element) {
              const ee = Me.closest("svg");
              if (ee) return [this._rrweb.mirror.getId(ee), ee]
            }
            return [ee, Me]
          }, this.vt = ee => this._rrweb.mirror.EEe(ee), this.bt = ee => {
            var Me, Pe, Be, fe, Ee, Ne, Qe, Fe;
            return (null !== (Me = null === (Pe = ee.removes) || void 0 === Pe ? void 0 : Pe.length) && void 0 !== Me ? Me : 0) + (null !== (Be = null === (fe = ee.attributes) || void 0 === fe ? void 0 : fe.length) && void 0 !== Be ? Be : 0) + (null !== (Ee = null === (Ne = ee.texts) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Ee ? Ee : 0) + (null !== (Qe = null === (Fe = ee.adds) || void 0 === Fe ? void 0 : Fe.length) && void 0 !== Qe ? Qe : 0)
          }, this.throttleMutations = ee => {
            if (3 !== ee.type || 0 !== ee.data.source) return ee;
            const Me = ee.data,
              Pe = this.bt(Me);
            if (Me.attributes) {
              const ee = Me.attributes.length;
              Me.attributes = Me.attributes.filter((ee => {
                const [Me] = this.yt(ee.id);
                return !this.wt.consumeRateLimit(Me) && ee
              }));
              const Pe = ee - Me.attributes.length;
              var Be, fe;
              Pe > 0 && (null === (Be = (fe = this.it).onDroppedAttributeMutations) || void 0 === Be || Be.call(fe, Pe))
            }
            const Ee = this.bt(Me);
            if (0 === Ee && Pe !== Ee) return;
            if (this.kt) return ee;
            this.ut();
            const Ne = wN(ee);
            var Qe, Fe;
            return Ne > this.ct ? (null === (Qe = (Fe = this.it).onDroppedOversizedMutation) || void 0 === Qe || Qe.call(Fe, Ne), void this._t()) : (this.ct -= Ne, ee)
          }, this._t = () => {
            if (this.St) return;
            const ee = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ee, Me;
              this.St = void 0, this.st = Date.now(), null === (ee = (Me = this.it).requestFullSnapshot) || void 0 === ee || ee.call(Me)
            }), ee)
          }, this.wt = new Sf({
            bucketSize: null !== (Pe = this.it.bucketSize) && void 0 !== Pe ? Pe : 100,
            refillRate: null !== (Be = this.it.refillRate) && void 0 !== Be ? Be : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Jf
          }), this.dt = null !== (fe = this.it.bytesBucketSize) && void 0 !== fe ? fe : 0, this.ht = null !== (Ee = this.it.bytesRefillRate) && void 0 !== Ee ? Ee : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Ne = this.it.resyncIntervalMs;
          this.xt = Of(Ne) && Number.isFinite(Ne) && Ne > 0 ? Ne : 3e5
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
        return Of(ee) && isFinite(ee) && Math.floor(ee) === ee
      }), tB && !Kf(tB.crypto) && crypto;
      let iQ = null;
      const dQ = {
        At() {
          if (!df(iQ)) return iQ;
          if (iQ = !0, Kf(tB)) iQ = !1;
          else try {
            const ee = "__support__";
            dQ.$t(ee, "xyz"), '"xyz"' !== dQ.Ot(ee) && (iQ = !1), dQ.Pt(ee)
          } catch (ee) {
            iQ = !1
          }
          return iQ
        },
        Lt(ee) {
          Jf.error("sessionStorage error: ", ee)
        },
        Ot(ee) {
          try {
            return null == tB ? void 0 : tB.sessionStorage.getItem(ee)
          } catch (ee) {
            dQ.Lt(ee)
          }
          return null
        },
        Dt(ee) {
          try {
            return JSON.parse(dQ.Ot(ee)) || null
          } catch (ee) {}
          return null
        },
        $t(ee, Me) {
          try {
            return null == tB || tB.sessionStorage.setItem(ee, JSON.stringify(Me)), !0
          } catch (ee) {
            dQ.Lt(ee)
          }
          return !1
        },
        Pt(ee) {
          try {
            null == tB || tB.sessionStorage.removeItem(ee)
          } catch (ee) {
            dQ.Lt(ee)
          }
        }
      };
      of.DEBUG = !1, of.LIB_VERSION = "1.438.7", of.LIB_NAME = "web";
      var mQ = of,
        OQ = class {
          constructor(ee) {
            if (!ee.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ee.get_property.bind(ee), this.Nt = ee.persistence.set_property.bind(ee.persistence)
          }
          trackSize(ee, Me) {
            this.Nt(pE, {
              sessionId: ee,
              size: this.currentTrackedSize(ee) + Me
            })
          }
          currentTrackedSize(ee) {
            const Me = this.Ft(pE);
            return Uf(Pe = Me) && kf(Pe.sessionId) && Of(Pe.size) && Me.sessionId === ee ? Me.size : 0;
            var Pe
          }
        };

      function RQ(ee, Me) {
        return function(ee) {
          let Me = 0;
          for (let Pe = 0; ee.length > Pe; Pe++) Me = (Me << 5) - Me + ee.charCodeAt(Pe), Me |= 0;
          return Math.abs(Me)
        }(ee) % 100 < Zf(100 * Me, 0, 100, Jf)
      }
      const uQ = (ee, Me) => {
          if (!(ee => {
              try {
                new RegExp(ee)
              } catch (ee) {
                return !1
              }
              return !0
            })(Me)) return !1;
          try {
            return new RegExp(Me).test(ee)
          } catch (ee) {
            return !1
          }
        },
        ZQ = ee => ee.toLowerCase(),
        SQ = {
          exact: (ee, Me) => Me.some((Me => ee.some((ee => Me === ee)))),
          is_not: (ee, Me) => Me.every((Me => ee.every((ee => Me !== ee)))),
          regex: (ee, Me) => Me.some((Me => ee.some((ee => uQ(Me, ee))))),
          not_regex: (ee, Me) => Me.every((Me => ee.every((ee => !uQ(Me, ee))))),
          icontains: (ee, Me) => Me.map(ZQ).some((Me => ee.map(ZQ).some((ee => Me.includes(ee))))),
          not_icontains: (ee, Me) => Me.map(ZQ).every((Me => ee.map(ZQ).every((ee => !Me.includes(ee))))),
          gt: (ee, Me) => Me.some((Me => {
            const Pe = parseFloat(Me);
            return !isNaN(Pe) && ee.some((ee => Pe > parseFloat(ee)))
          })),
          lt: (ee, Me) => Me.some((Me => {
            const Pe = parseFloat(Me);
            return !isNaN(Pe) && ee.some((ee => Pe < parseFloat(ee)))
          }))
        },
        rQ = new Set(["is_not", "not_icontains", "not_regex"]);

      function IQ(ee, Me, Pe) {
        return !ee || 0 === ee.length || ee.every((ee => {
          const Be = "person" === ee.type ? Pe : Me,
            fe = null == Be ? void 0 : Be[ee.key],
            Ee = ee.operator || "exact";
          if (Kf(fe) || df(fe)) return rQ.has(Ee);
          const Ne = SQ[Ee];
          return !!Ne && !Kf(ee.value) && !df(ee.value) && Ne(Ff(ee.value) ? ee.value.map(String) : [String(ee.value)], Ff(fe) ? fe.map(String) : [String(fe)])
        }))
      }
      const DQ = Xf("[SessionRecording]");

      function bQ(ee, Me) {
        return Me ? ee : "!" + ee
      }

      function vQ(ee, Me) {
        return ee === Me || ee !== "!" + Me && null
      }
      var nQ = class {
          constructor(ee, Me, Pe, Be, fe, Ee, Ne) {
            this._instance = ee, this.Y = Me, this.tt = Pe, this.et = Be, this.qt = fe, this.jt = Ee, this.Bt = Ne, this.zt = null, this.Ht = AN
          }
          onRemoteConfig(ee) {
            this.zt = Of(ee.sampleRate) ? ee.sampleRate : null, "any" === ee.triggerMatchType ? (this.Ut = new uN([this.tt, this.Y]), this.Ht = nN) : (this.Ut = new ZN([this.tt, this.Y]), this.Ht = AN), this._instance.register_for_session({
              [tE]: ee.triggerMatchType
            }), this.Y.onConfig(ee), this.tt.onConfig(ee), this.et.onConfig(ee, ((ee, Me) => {
              this.qt("linked_flag_matched", {
                flag: ee,
                variant: Me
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
            const Me = this._instance.get_property("$session_recording_remote_config"),
              Pe = null == Me ? void 0 : Me.minimumDurationMilliseconds;
            return Of(Pe) ? Pe : null
          }
          checkUrlTriggers(ee, Me, Pe, Be) {
            this.Y.checkUrlTriggerConditions(Me, Pe, Be, ee)
          }
          setupEventTriggerListeners(ee, Me, Pe) {
            if (0 !== this.tt.K.length && mf(this.Wt)) return this.Wt = ee((ee => {
              try {
                this.tt.checkEventTriggerConditions(ee.event, Pe, Me)
              } catch (ee) {
                DQ.error("Could not activate event trigger", ee)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ee) {
            var Me;
            const Pe = this.zt;
            var Be, fe;
            if (!Of(Pe)) return null === (Be = this._instance.persistence) || void 0 === Be || Be.unregister("$session_is_sampled"), void(null === (fe = this._instance.persistence) || void 0 === fe || fe.unregister("$replay_sample_rate"));
            const Ee = this._instance.get_property(TE),
              Ne = this._instance.get_property("$replay_sample_rate"),
              Qe = vQ(Ee, ee),
              Fe = Of(Ne) && Ne !== Pe,
              ge = Kf(Ne) && Ee === ee,
              Ue = Fe || ge || !Rf(Qe),
              Ke = Ue ? RQ(ee, Pe) : Qe;
            Ue && (Ke ? this.qt("sampled") : DQ.warn(`Sample rate (${Pe}) has determined that this sessionId (${ee}) will not be sent to the server.`)), null === (Me = this._instance.persistence) || void 0 === Me || Me.register({
              $session_is_sampled: bQ(ee, Ke),
              $replay_sample_rate: df(Ne) && Ee === ee ? null : Pe
            })
          }
          ensureSamplingDecision(ee) {
            if (!Of(this.zt)) return;
            const Me = this._instance.get_property(TE);
            Rf(vQ(Me, ee)) || this.makeSamplingDecisions(ee)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ee, Me, Pe, Be, fe;
            null === (ee = this._instance.persistence) || void 0 === ee || ee.unregister("$session_recording_event_trigger_activated_session"), null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$session_recording_url_trigger_activated_session"), null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.unregister("$session_is_sampled"), null === (Be = this._instance.persistence) || void 0 === Be || Be.unregister("$replay_sample_rate"), null === (fe = this._instance.persistence) || void 0 === fe || fe.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ee) {}
          hasPendingTriggers(ee) {
            var Me;
            return (null === (Me = this.Ut) || void 0 === Me ? void 0 : Me.triggerStatus(ee)) === kN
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
                status: Me
              } = ee;
              return Me === kN
            })).map((ee => {
              let {
                label: Me
              } = ee;
              return Me
            }))
          }
          stop() {
            var ee;
            null === (ee = this.Wt) || void 0 === ee || ee.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        AQ = class {
          constructor(ee, Me, Pe, Be, fe) {
            this._instance = ee, this.Y = Me, this.qt = Pe, this.Vt = Be, this.Bt = fe, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ee) {
            ee.triggerGroups && 0 !== ee.triggerGroups.length ? (this.Jt(ee.triggerGroups), this._instance.register_for_session({
              [tE]: "v2_trigger_groups",
              [eN]: ee.triggerGroups.length
            }), this.Y.onConfig(ee)) : DQ.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ee) {
            return function(ee) {
              if (ee.rrwebError) return UN;
              if (!ee.receivedFlags) return FN;
              if (!ee.isRecordingEnabled) return EN;
              if (ee.urlTriggerMatching.urlBlocked) return gN;
              const Me = ee.triggerGroupMatchers,
                Pe = ee.triggerGroupSamplingResults;
              if (0 === Me.length) return EN;
              let Be = !1,
                fe = !1;
              for (const Ee of Me) {
                const Me = Ee.triggerStatus(ee.sessionId);
                if ("trigger_activated" === Me) {
                  const ee = Ee.group.id,
                    Me = Pe.get(ee);
                  Kf(Me) ? Jf.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ee
                  }) : !0 === Me && (fe = !0)
                } else "trigger_pending" === Me && (Be = !0)
              }
              return fe ? NN : Be ? FN : EN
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
            let Me = null;
            for (const Pe of this.Gt)
              if ("trigger_activated" === Pe.triggerStatus(ee)) {
                const ee = Pe.group.minDurationMs;
                Of(ee) && (df(Me) || Me > ee) && (Me = ee)
              } return Me
          }
          checkUrlTriggers(ee, Me, Pe, Be) {
            this.Y.checkUrlBlocklist(Me, Pe);
            for (const fe of this.Gt) fe.checkUrlTriggerConditions(Me, Pe, (Me => {
              this.Kt(fe, void 0) && (fe.activateTrigger(Me, ee), this.updateActiveTriggers(ee), this.Bt(Me))
            }), ee)
          }
          setupEventTriggerListeners(ee, Me, Pe) {
            return this.Wt = ee((ee => {
              var Pe;
              if (this.Zt) return DQ.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Pe = this.Wt) || void 0 === Pe || Pe.call(this), void(this.Wt = void 0);
              try {
                for (const Pe of this.Gt) Pe.checkEventTriggerConditions(ee.event, (Be => {
                  if (!this.Kt(Pe, ee.properties)) return;
                  const fe = (Pe.group.conditions.events || []).filter((Me => Me.name === ee.event)),
                    Ee = this._instance.get_property(xf);
                  fe.some((Me => !Me.properties || 0 === Me.properties.length || IQ(Me.properties, ee.properties, Ee))) && (Pe.activateTrigger(Be, Me), this.updateActiveTriggers(Me), this.Bt(Be))
                }), Me)
              } catch (ee) {
                DQ.error("Could not activate event trigger for trigger groups", ee)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ee) {
            for (const Pe of this.Gt) {
              var Me;
              const Be = Pe.group,
                fe = Be.id,
                Ee = Be.sampleRate,
                Ne = "$posthog_sr_group_sampling_" + fe,
                Qe = this._instance.get_property(Ne);
              let Fe = null,
                ge = !1,
                Ue = !1,
                Ke = !1;
              if (Uf(Qe)) {
                const Me = Qe.sessionId,
                  Pe = Qe.sampleRate,
                  Be = Qe.sampled;
                ge = "string" == typeof Me && Me !== ee, Ue = Of(Pe) && Pe !== Ee, Fe = Me === ee && Of(Pe) && Pe === Ee && Rf(Be) ? Be : null
              } else Fe = Qe === ee || null, ge = "string" == typeof Qe && Qe !== ee, Ke = Qe === ee;
              const ke = ge || Ue || Ke || !Rf(Fe),
                ie = ke ? RQ(ee + fe, Ee) : Fe;
              ke && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: fe,
                group_name: Be.name,
                sampleRate: Ee,
                isSampled: ie
              }), this.Qt.set(fe, ie), null === (Me = this._instance.persistence) || void 0 === Me || Me.register({
                [Ne]: {
                  sessionId: ee,
                  sampleRate: Ee,
                  sampled: ie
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
            var ee, Me, Pe;
            null === (ee = this._instance.persistence) || void 0 === ee || ee.unregister("$session_is_sampled"), null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$replay_sample_rate"), null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.unregister("$session_past_minimum_duration");
            for (const Ne of this.Gt) {
              var Be, fe, Ee;
              const ee = Ne.group.id;
              null === (Be = this._instance.persistence) || void 0 === Be || Be.unregister("$posthog_sr_group_event_trigger_" + ee), null === (fe = this._instance.persistence) || void 0 === fe || fe.unregister("$posthog_sr_group_url_trigger_" + ee), null === (Ee = this._instance.persistence) || void 0 === Ee || Ee.unregister("$posthog_sr_group_sampling_" + ee)
            }
          }
          updateActiveTriggers(ee) {
            const Me = [];
            for (const Pe of this.Gt) {
              const Be = Pe.group,
                fe = Be.id,
                Ee = "trigger_activated" === Pe.triggerStatus(ee),
                Ne = !0 === this.Qt.get(fe);
              Ee && Me.push({
                id: fe,
                name: Be.name,
                matched: !0,
                sampled: Ne
              })
            }
            this._instance.register_for_session({
              [sE]: Me
            })
          }
          hasPendingTriggers(ee) {
            for (const Me of this.Gt)
              if ("trigger_pending" === Me.triggerStatus(ee)) return !0;
            return !1
          }
          getPendingTriggerConditions(ee) {
            return this.Gt.flatMap((Me => "trigger_pending" !== Me.triggerStatusNoSideEffects(ee) ? [] : Me.getPendingTriggerConditions(ee).map((ee => `trigger group "${Me.group.name}": ${ee}`))))
          }
          stop() {
            var ee;
            null === (ee = this.Wt) || void 0 === ee || ee.call(this), this.Wt = void 0, this.Gt.forEach((ee => ee.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ee, Me) {
            const Pe = ee.group.conditions.properties;
            return !Pe || 0 === Pe.length || IQ(Pe, Me, this._instance.get_property(xf))
          }
          Jt(ee) {
            this.Gt.forEach((ee => ee.stop())), this.Gt = [], this.Qt.clear();
            for (const Me of ee) {
              const ee = new vN(this._instance, Me, ((ee, Pe) => {
                this.qt("linked_flag_matched", {
                  flag: ee,
                  variant: Pe,
                  group_id: Me.id,
                  group_name: Me.name
                }), this.Bt()
              }));
              this.Gt.push(ee)
            }
          }
        };
      const aQ = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        oQ = 1e5,
        wQ = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        JQ = [],
        XQ = () => !1,
        lQ = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        GQ = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        VQ = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        yQ = "Accommodation AdministrativeArea Country Place State".split(" "),
        LQ = {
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
            potentialAction: GQ,
            publisher: VQ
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
            item: JQ
          },
          Offer: {
            seller: VQ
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
            manufacturer: VQ,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: VQ,
            areaServed: yQ,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: JQ
          }
        },
        CQ = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), LQ.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), LQ.Event],
          [VQ, LQ.Organization],
          [yQ, LQ.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), LQ.Product]
        ];

      function WQ(ee, Me) {
        return Nf.call(ee, Me) ? ee[Me] : void 0
      }

      function YQ(ee) {
        const Me = typeof ee;
        return df(ee) || "string" === Me || "number" === Me || "boolean" === Me
      }

      function TQ(ee, Me) {
        return Me && function(ee) {
          return kf(ee) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ee.trim())
        }(ee) ? Me(ee.trim()) || void 0 : ee
      }

      function xQ(ee, Me) {
        return Ff(ee) && ee.every(YQ) ? ee.map((ee => TQ(ee, Me))).filter((ee => !Kf(ee))) : YQ(ee) ? TQ(ee, Me) : void 0
      }

      function HQ(ee, Me) {
        if ("string" != typeof ee) return;
        const Pe = ee.trim(),
          Be = Pe.indexOf("#"),
          fe = 0 > Be ? Pe : Pe.slice(Be + 1);
        if (fe && !(0 > Be && (/^[a-z][a-z\d+.-]*:/i.test(Pe) || Pe.includes("/") || Pe.includes("?")))) try {
          return Me(fe) ? fe : void 0
        } catch (ee) {
          return
        }
      }

      function qQ(ee) {
        if (Nf.call(LQ, ee)) return LQ[ee];
        for (const [Me, Pe] of CQ)
          if (Me.includes(ee)) return Pe
      }

      function zQ(ee, Me, Pe) {
        Object.defineProperty(ee, Me, {
          configurable: !0,
          enumerable: !0,
          value: Pe,
          writable: !0
        })
      }

      function pQ(ee, Me, Pe, Be) {
        if (Ff(ee)) {
          const fe = ee.map((ee => pQ(ee, Me, Pe, Be))).filter((ee => !Kf(ee)));
          return fe.length ? fe : void 0
        }
        return cQ(ee, Me, Pe, Be) || void 0
      }

      function cQ(ee, Me, Pe, Be) {
        if (!Uf(ee) || ! function(ee) {
            return ee.remainingNodes ? (ee.remainingNodes--, !0) : (ee.exceeded = !0, !1)
          }(Pe)) return null;
        const fe = WQ(ee, "@type"),
          Ee = function(ee) {
            const Me = new Set,
              Pe = "string" == typeof ee ? [ee] : Ff(ee) ? ee : [],
              Be = [];
            for (const fe of Pe) {
              if ("string" != typeof fe) continue;
              const ee = fe.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ee.length && wQ.test(ee) && !Me.has(ee) && (Me.add(ee), Be.push(ee), 20 === Be.length)) break
            }
            return Be
          }(fe),
          Ne = Ee.filter((ee => !!qQ(ee) && (!Be || !Be.length || Be.includes(ee)))),
          Qe = {};
        for (const ge of lQ) {
          const Be = "@type" === ge ? Ee.length ? "string" == typeof fe ? Ee[0] : Ee : void 0 : "@id" === ge ? HQ(WQ(ee, ge), Me) : xQ(WQ(ee, ge), Pe.maskUrl);
          Kf(Be) || zQ(Qe, ge, Be)
        }
        for (const ge of Ne) {
          const Be = qQ(ge);
          for (const fe of Object.keys(Be)) {
            const Ee = WQ(ee, fe),
              Ne = Be[fe];
            if (!0 === Ne) {
              const ee = xQ(Ee, Pe.maskUrl);
              Kf(ee) || zQ(Qe, fe, ee)
            } else {
              const ee = pQ(Ee, Me, Pe, Ne);
              Kf(ee) || zQ(Qe, fe, ee)
            }
          }
        }
        const Fe = pQ(WQ(ee, "@graph"), Me, Pe);
        return Kf(Fe) || zQ(Qe, "@graph", Fe), Object.keys(Qe).length ? Qe : null
      }

      function jQ(ee, Me, Pe) {
        if (!Uf(ee)) return null;
        const fe = WQ(ee, "@context");
        if ("string" != typeof fe || !/^https?:\/\/schema\.org\/?$/.test(fe)) return null;
        const Ee = cQ(ee, Me, Pe);
        return Ee ? Be({
          "@context": "https://schema.org"
        }, Ee) : null
      }

      function sQ(ee) {
        var Me;
        return "SCRIPT" === ee.nodeName && "application/ld+json" === (null === (Me = ee.getAttribute("type")) || void 0 === Me ? void 0 : Me.trim().toLowerCase())
      }

      function hQ(ee, Me, Pe) {
        if ("string" == typeof Me ? ee.classList.contains(Me) : Me && Array.from(ee.classList).some((ee => (Me.lastIndex = 0, Me.test(ee))))) return !0;
        try {
          return !!Pe && ee.matches(Pe)
        } catch (ee) {
          return !1
        }
      }

      function tQ(ee, Me, Pe) {
        for (let Be = ee; Be;) {
          if (hQ(Be, Me, Pe)) return !0;
          const ee = Be.parentNode;
          Be = Be.parentElement || (ee && ee.nodeType === ee.DOCUMENT_FRAGMENT_NODE ? ee.host : null)
        }
        return !1
      }

      function eF(ee) {
        return sQ(ee) ? [ee] : ee.nodeType !== ee.ELEMENT_NODE ? [] : Array.from(ee.querySelectorAll("script")).filter(sQ)
      }

      function MF(ee) {
        return Uf(ee) ? ee.network_timing : ee
      }
      const PF = Xf("[SessionRecording]"),
        BF = [1, 2, 3, 4, 5, 6, 7, 12],
        fF = ee => ({
          rrwebMethod: ee,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function EF() {
        var ee;
        return null == ff || null === (ee = ff.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.rrweb
      }

      function NF() {
        var ee;
        return null === (ee = EF()) || void 0 === ee ? void 0 : ee.record
      }

      function QF(ee) {
        try {
          return JSON.stringify(ee)
        } catch (Me) {
          if (Me instanceof RangeError) throw Me;
          return JSON.stringify(ee, aN())
        }
      }

      function FF(ee) {
        return KQ(function(ee, Me) {
          void 0 === Me && (Me = {});
          var Pe = function() {
              var ee = 4294967295;
              return {
                p(Me) {
                  for (var Pe = ee, Be = 0; Me.length > Be; ++Be) Pe = gQ[255 & Pe ^ Me[Be]] ^ Pe >>> 8;
                  ee = Pe
                },
                d: () => 4294967295 ^ ee
              }
            }(),
            Be = ee.length;
          Pe.p(ee);
          var fe, Ee, Ne, Qe, Fe = (Qe = 10 + ((fe = Me).filename && fe.filename.length + 1 || 0), function(ee, Me, Pe, Be, fe, Ee) {
              var Ne = ee.length,
                Qe = new XN(Be + Ne + 5 * (1 + Math.floor(Ne / 7e3)) + 8),
                Fe = Qe.subarray(Be, Qe.length - 8),
                ge = 0;
              if (!Me || 8 > Ne)
                for (var Ue = 0; Ne >= Ue; Ue += 65535) {
                  var Ke = Ue + 65535;
                  Ne > Ke ? ge = NQ(Fe, ge, ee.subarray(Ue, Ke)) : (Fe[Ue] = Ee, ge = NQ(Fe, ge, ee.subarray(Ue, Ne)))
                } else {
                  for (var ke = FQ[Me - 1], ie = ke >>> 13, de = 8191 & ke, me = (1 << Pe) - 1, Oe = new lN(32768), Re = new lN(me + 1), ue = Math.ceil(Pe / 3), Ze = 2 * ue, Se = function(Me) {
                      return (ee[Me] ^ ee[Me + 1] << ue ^ ee[Me + 2] << Ze) & me
                    }, re = new GN(25e3), Ie = new lN(288), De = new lN(32), be = 0, ve = 0, ne = (Ue = 0, 0), Ae = 0, ae = 0; Ne > Ue; ++Ue) {
                    var oe = Se(Ue),
                      we = 32767 & Ue,
                      Je = Re[oe];
                    if (Oe[we] = Je, Re[oe] = we, Ue >= Ae) {
                      var Xe = Ne - Ue;
                      if ((be > 7e3 || ne > 24576) && Xe > 423) {
                        ge = QQ(ee, Fe, 0, re, Ie, De, ve, ne, ae, Ue - ae, ge), ne = be = ve = 0, ae = Ue;
                        for (var le = 0; 286 > le; ++le) Ie[le] = 0;
                        for (le = 0; 30 > le; ++le) De[le] = 0
                      }
                      var Ge = 2,
                        Ve = 0,
                        ye = de,
                        Le = we - Je & 32767;
                      if (Xe > 2 && oe == Se(Ue - Le))
                        for (var Ce = Math.min(ie, Xe) - 1, We = Math.min(32767, Ue), Ye = Math.min(258, Xe); We >= Le && --ye && we != Je;) {
                          if (ee[Ue + Ge] == ee[Ue + Ge - Le]) {
                            for (var Te = 0; Ye > Te && ee[Ue + Te] == ee[Ue + Te - Le]; ++Te);
                            if (Te > Ge) {
                              if (Ge = Te, Ve = Le, Te > Ce) break;
                              var xe = Math.min(Le, Te - 2),
                                He = 0;
                              for (le = 0; xe > le; ++le) {
                                var qe = Ue - Le + le + 32768 & 32767,
                                  ze = qe - Oe[qe] + 32768 & 32767;
                                ze > He && (He = ze, Je = qe)
                              }
                            }
                          }
                          Le += (we = Je) - (Je = Oe[we]) + 32768 & 32767
                        }
                      if (Ve) {
                        re[ne++] = 268435456 | YN[Ge] << 18 | TN[Ve];
                        var pe = 31 & YN[Ge],
                          ce = 31 & TN[Ve];
                        ve += VN[pe] + yN[ce], ++Ie[257 + pe], ++De[ce], Ae = Ue + Ge, ++be
                      } else re[ne++] = ee[Ue], ++Ie[ee[Ue]]
                    }
                  }
                  ge = QQ(ee, Fe, Ee, re, Ie, De, ve, ne, ae, Ue - ae, ge)
                }
              return tN(Qe, 0, Be + hN(ge) + 8)
            }(Ee = ee, null == (Ne = Me).level ? 6 : Ne.level, null == Ne.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Ee.length)))) : 12 + Ne.mem, Qe, 0, !0)),
            ge = Fe.length;
          return function(ee, Me) {
            var Pe = Me.filename;
            if (ee[0] = 31, ee[1] = 139, ee[2] = 8, ee[8] = 2 > Me.level ? 4 : 9 == Me.level ? 2 : 0, ee[9] = 3, 0 != Me.mtime && UQ(ee, 4, Math.floor(new Date(Me.mtime || Date.now()) / 1e3)), Pe) {
              ee[3] = 8;
              for (var Be = 0; Pe.length >= Be; ++Be) ee[Be + 10] = Pe.charCodeAt(Be)
            }
          }(Fe, Me), UQ(Fe, ge - 8, Pe.d()), UQ(Fe, ge - 4, Be), Fe
        }(function(ee) {
          var Me = ee.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ee);
          for (var Pe = new XN(ee.length + (ee.length >>> 1)), Be = 0, fe = function(ee) {
              Pe[Be++] = ee
            }, Ee = 0; Me > Ee; ++Ee) {
            if (Be + 5 > Pe.length) {
              var Ne = new XN(Be + 8 + (Me - Ee << 1));
              Ne.set(Pe), Pe = Ne
            }
            var Qe = ee.charCodeAt(Ee);
            128 > Qe ? fe(Qe) : 2048 > Qe ? (fe(192 | Qe >>> 6), fe(128 | 63 & Qe)) : Qe > 55295 && 57344 > Qe ? (fe(240 | (Qe = 65536 + (1047552 & Qe) | 1023 & ee.charCodeAt(++Ee)) >>> 18), fe(128 | Qe >>> 12 & 63), fe(128 | Qe >>> 6 & 63), fe(128 | 63 & Qe)) : (fe(224 | Qe >>> 12), fe(128 | Qe >>> 6 & 63), fe(128 | 63 & Qe))
          }
          return tN(Pe, 0, Be)
        }(QF(ee))), !0)
      }

      function gF(ee) {
        return UF.apply(this, arguments)
      }

      function UF() {
        return UF = Ee((function*(ee) {
          const Me = yield function(ee) {
            return Af.apply(this, arguments)
          }(QF(ee), mQ.DEBUG, {
            rethrow: !0
          });
          return KQ(new Uint8Array(yield Me.arrayBuffer()), !0)
        })), UF.apply(this, arguments)
      }
      let KF, kF;
      const iF = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let dF = !1;

      function mF(ee) {
        var Me;
        return Ff(ee) && 0 === ee.length ? (KF = null !== (Me = KF) && void 0 !== Me ? Me : FF([]), KF) : FF(ee)
      }

      function OF(ee) {
        return RF.apply(this, arguments)
      }

      function RF() {
        return (RF = Ee((function*(ee) {
          var Me;
          return Ff(ee) && 0 === ee.length ? KF || (kF = null !== (Me = kF) && void 0 !== Me ? Me : gF([]).then((ee => (KF = ee, ee))).catch((ee => {
            throw KF = void 0, kF = void 0, ee
          })), kF) : gF(ee)
        }))).apply(this, arguments)
      }

      function uF(ee) {
        return iF && !dF && function(ee) {
          return 2 === ee.type || 3 === ee.type && (0 === ee.data.source || 8 === ee.data.source)
        }(ee)
      }

      function ZF(ee) {
        return {
          event: ee,
          size: wN(ee)
        }
      }

      function SF(ee, Me) {
        return Be(Be({}, ee), {}, {
          data: Me,
          cv: "2024-10"
        })
      }

      function rF(ee, Me) {
        return Be(Be({}, ee), {}, {
          cv: "2024-10",
          data: Be(Be({}, ee.data), Me)
        })
      }

      function IF(ee) {
        try {
          if (2 === ee.type) return ZF(SF(ee, FF(ee.data)));
          if (3 === ee.type && 0 === ee.data.source) return ZF(rF(ee, {
            texts: mF(ee.data.texts),
            attributes: mF(ee.data.attributes),
            removes: mF(ee.data.removes),
            adds: mF(ee.data.adds)
          }));
          if (3 === ee.type && 8 === ee.data.source) return ZF(rF(ee, {
            adds: ee.data.adds ? FF(ee.data.adds) : void 0,
            removes: ee.data.removes ? FF(ee.data.removes) : void 0
          }))
        } catch (ee) {
          PF.warn("could not compress event - will use uncompressed event", ee)
        }
        return {
          event: ee,
          size: oN(ee)
        }
      }

      function DF() {
        return (DF = Ee((function*(ee) {
          try {
            if (2 === ee.type) return ZF(SF(ee, yield gF(ee.data)));
            if (3 === ee.type && 0 === ee.data.source) {
              const [Me, Pe, Be, fe] = yield Promise.all([OF(ee.data.texts), OF(ee.data.attributes), OF(ee.data.removes), OF(ee.data.adds)]);
              return ZF(rF(ee, {
                texts: Me,
                attributes: Pe,
                removes: Be,
                adds: fe
              }))
            }
            if (3 === ee.type && 8 === ee.data.source) {
              const [Me, Pe] = yield Promise.all([ee.data.adds ? gF(ee.data.adds) : void 0, ee.data.removes ? gF(ee.data.removes) : void 0]);
              return ZF(rF(ee, {
                adds: Me,
                removes: Pe
              }))
            }
          } catch (Me) {
            return (ee => {
              if (!ee || "object" != typeof ee) return !1;
              const Me = "name" in ee ? String(ee.name) : "";
              return (ee => !(!ee || "object" != typeof ee) && "NotReadableError" === ("name" in ee ? String(ee.name) : ""))(ee) || Me === If
            })(Me) && (dF = !0), PF.warn("could not compress event asynchronously - trying synchronous compression", Me), IF(ee)
          }
          return {
            event: ee,
            size: oN(ee)
          }
        }))).apply(this, arguments)
      }

      function bF(ee, Me) {
        return 5 === ee.type && ee.data.tag === Me
      }

      function vF(ee) {
        return bF(ee, "sessionIdle")
      }

      function nF(ee) {
        return bF(ee, "$session_ending")
      }

      function AF(ee) {
        return bF(ee, "$session_starting")
      }
      var aF = class {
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
          return vQ(this._instance.get_property(TE), this.sessionId)
        }
        get zt() {
          var ee;
          const Me = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.sampleRate;
          return Of(Me) ? Me : null
        }
        get ie() {
          var ee, Me;
          return null !== (ee = null === (Me = this.re) || void 0 === Me ? void 0 : Me.getMinimumDuration(this.sessionId)) && void 0 !== ee ? ee : null
        }
        constructor(ee, Me) {
          this._instance = ee, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ee, Me, Pe) => {
            var Be, fe, Ee, Ne;
            if (!Pe) return;
            if (ee === this.Xt && Me === this.je) return;
            const Qe = !Pe.noSessionId && (Pe.activityTimeout || Pe.sessionPastMaximumLength),
              Fe = this.Xt,
              ge = this.je;
            var Ue;
            if (Qe && this.Vt("$session_ending", {
                currentSessionId: Fe,
                currentWindowId: ge,
                nextSessionId: ee,
                nextWindowId: Me,
                changeReason: Pe,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Ue = this.Be) || void 0 === Ue ? void 0 : Ue.currentTrackedSize(Fe)
              }), null === (Be = this._instance.persistence) || void 0 === Be || Be.unregister("$debug_first_full_snapshot_timestamp"), null === (fe = EF()) || void 0 === fe || null === (Ee = fe.resetMaxDepthState) || void 0 === Ee || Ee.call(fe), this.Vt("$session_id_change", {
                sessionId: ee,
                windowId: Me,
                changeReason: Pe
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ee && this.je === Me)) {
              const Me = this.Xt !== ee && !1 !== this.de;
              this.de = "unknown", this.He(Me)
            }
            Qe && this.Vt("$session_starting", {
              previousSessionId: Fe,
              previousWindowId: ge,
              nextSessionId: ee,
              nextWindowId: Me,
              changeReason: Pe,
              lastActivityTimestamp: this.le
            }), null === (Ne = this.re) || void 0 === Ne || Ne.makeSamplingDecisions(ee)
          }, this.Ue = !1, this.We = () => {
            var ee;
            return (null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ee, Me;
            if (0 === this.Rt.data.length) return null;
            const Pe = null === (ee = this.Rt.data[0]) || void 0 === ee ? void 0 : ee.timestamp,
              Be = null === (Me = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Me ? void 0 : Me.timestamp;
            return Of(Pe) && Of(Be) ? Be - Pe : null
          }, this.Ge = () => {
            var ee, Me;
            const Pe = this.ie;
            if (!Of(Pe)) return !1;
            if (null === (ee = null === (Me = this._instance.config.session_recording) || void 0 === Me ? void 0 : Me.strictMinimumDuration) || void 0 === ee || !ee) {
              const ee = this.Qe;
              return Of(ee) && ee >= 0 && Pe > ee
            }
            if (this.We()) return !1;
            const Be = this.Ve();
            return !!df(Be) || Pe > Be || (null === (fe = this._instance.persistence) || void 0 === fe || fe.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var fe
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Mf ? void 0 : Mf.visibilityState) && ("visible" === Mf.visibilityState && (this.Je = !0), this.Vt("window " + Mf.visibilityState, {}))
          }, this.Je = null == Me || Me;
          const {
            sessionId: Pe,
            windowId: Be,
            sessionStartTimestamp: fe
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Pe, this.je = Be, this._sessionStartTimestamp = fe, this.et = new DN(this._instance), this.Y = new IN(this._instance), this.tt = new bN(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || PF.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new OQ(this._instance)
        }
        setDocumentWasEverVisible(ee) {
          ee && (this.Je = !0)
        }
        get ln() {
          var ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe;
          const ge = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.masking,
            Ue = {
              maskAllInputs: null === (Me = this._instance.config.session_recording) || void 0 === Me ? void 0 : Me.maskAllInputs,
              maskTextSelector: null === (Pe = this._instance.config.session_recording) || void 0 === Pe ? void 0 : Pe.maskTextSelector,
              blockSelector: null === (Be = this._instance.config.session_recording) || void 0 === Be ? void 0 : Be.blockSelector,
              maskAllElementAttributes: null === (fe = this._instance.config.session_recording) || void 0 === fe ? void 0 : fe.maskAllElementAttributes
            },
            Ke = null !== (Ee = null == Ue ? void 0 : Ue.maskAllInputs) && void 0 !== Ee ? Ee : null == ge ? void 0 : ge.maskAllInputs,
            ke = null !== (Ne = null == Ue ? void 0 : Ue.maskTextSelector) && void 0 !== Ne ? Ne : null == ge ? void 0 : ge.maskTextSelector,
            ie = null !== (Qe = null == Ue ? void 0 : Ue.blockSelector) && void 0 !== Qe ? Qe : null == ge ? void 0 : ge.blockSelector,
            de = null !== (Fe = null == Ue ? void 0 : Ue.maskAllElementAttributes) && void 0 !== Fe ? Fe : null == ge ? void 0 : ge.maskAllElementAttributes;
          return Kf(Ke) && Kf(ke) && Kf(ie) && Kf(de) ? void 0 : {
            maskAllInputs: null == Ke || Ke,
            maskTextSelector: ke,
            blockSelector: ie,
            maskAllElementAttributes: de
          }
        }
        un() {
          var ee;
          if (this.xe) return;
          const Me = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.masking;
          if (mf(Me)) return;
          const Pe = this._instance.config.session_recording,
            Be = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ee => {
              const Be = null == Pe ? void 0 : Pe[ee],
                fe = Me[ee];
              return !Kf(Be) && Be !== fe
            }));
          0 !== Be.length && (this.xe = !0, PF.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Be.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Pe ? void 0 : Pe.maskAllInputs,
              maskTextSelector: null == Pe ? void 0 : Pe.maskTextSelector,
              blockSelector: null == Pe ? void 0 : Pe.blockSelector,
              maskAllElementAttributes: null == Pe ? void 0 : Pe.maskAllElementAttributes
            },
            project: Me
          }))
        }
        get cn() {
          var ee;
          return Zf(null === (ee = this._instance.config.session_recording.canvasCapture) || void 0 === ee ? void 0 : ee.resolutionScale, .1, 1, Xf("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ee, Me, Pe, Be, fe, Ee, Ne;
          const Qe = this._instance.config.session_recording.captureCanvas,
            Fe = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.canvasRecording,
            ge = null !== (Me = null !== (Pe = null == Qe ? void 0 : Qe.recordCanvas) && void 0 !== Pe ? Pe : null == Fe ? void 0 : Fe.enabled) && void 0 !== Me && Me,
            Ue = null !== (Be = null !== (fe = null == Qe ? void 0 : Qe.canvasFps) && void 0 !== fe ? fe : null == Fe ? void 0 : Fe.fps) && void 0 !== Be ? Be : 4;
          let Ke = null !== (Ee = null !== (Ne = null == Qe ? void 0 : Qe.canvasQuality) && void 0 !== Ne ? Ne : null == Fe ? void 0 : Fe.quality) && void 0 !== Ee ? Ee : .4;
          if ("string" == typeof Ke) {
            const ee = parseFloat(Ke);
            Ke = isNaN(ee) ? .4 : ee
          }
          return {
            enabled: ge,
            fps: Zf(Ue, 0, 12, Xf("canvas recording fps"), 4),
            quality: Zf(Ke, 0, 1, Xf("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ee;
          const Me = !!(null === (ee = this.ne) || void 0 === ee ? void 0 : ee.consoleLogRecordingEnabled),
            Pe = this._instance.config.enable_recording_console_log;
          return null != Pe ? Pe : Me
        }
        get PK() {
          var ee, Me, Pe;
          const Be = null === (ee = this.ne) || void 0 === ee ? void 0 : ee.networkPayloadCapture,
            fe = {
              recordHeaders: null === (Me = this._instance.config.session_recording) || void 0 === Me ? void 0 : Me.recordHeaders,
              recordBody: null === (Pe = this._instance.config.session_recording) || void 0 === Pe ? void 0 : Pe.recordBody
            },
            Ee = (null == fe ? void 0 : fe.recordHeaders) || (null == Be ? void 0 : Be.recordHeaders),
            Ne = (null == fe ? void 0 : fe.recordBody) || (null == Be ? void 0 : Be.recordBody),
            Qe = MF(this._instance.config.capture_performance),
            Fe = MF(null == Be ? void 0 : Be.capturePerformance),
            ge = !!(Rf(Qe) ? Qe : Fe);
          return Ee || Ne || ge ? {
            recordHeaders: Ee,
            recordBody: Ne,
            recordPerformance: ge
          } : void 0
        }
        vn() {
          var ee, Me;
          const Pe = [],
            fe = null === (ee = ff.__PosthogExtensions__) || void 0 === ee || null === (ee = ee.rrwebPlugins) || void 0 === ee ? void 0 : ee.getRecordConsolePlugin;
          fe && this.hn && Pe.push(fe());
          const Ee = null === (Me = ff.__PosthogExtensions__) || void 0 === Me || null === (Me = Me.rrwebPlugins) || void 0 === Me ? void 0 : Me.getRecordNetworkPlugin;
          if (this.PK && gf(Ee))
            if (!Vf.includes(Pf.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ee = gf(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Pe.push(Ee(Be(Be({}, ((ee, Me, Pe) => {
                const fe = {
                    payloadSizeLimitBytes: ME.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...ME.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Me.payloadHostDenyList || [], ...ME.payloadHostDenyList]
                  },
                  Ee = !1 !== ee.session_recording.recordHeaders && Me.recordHeaders,
                  Ne = !1 !== ee.session_recording.recordBody && Me.recordBody,
                  Qe = !1 !== ee.capture_performance && Me.recordPerformance,
                  Fe = (ee => {
                    const Me = eE(ee);
                    return ee => ((null == ee ? void 0 : ee.requestBody) && (ee.requestBody = QE(ee.requestBody, ee.requestHeaders, Me, "Request")), (null == ee ? void 0 : ee.responseBody) && (ee.responseBody = QE(ee.responseBody, ee.responseHeaders, Me, "Response")), ee)
                  })(fe),
                  ge = Me => {
                    return Fe(((ee, Me, Pe) => {
                      var Be;
                      if (null == Pe ? void 0 : Pe(ee.name)) return;
                      const fe = yf(ee.name);
                      let Ee = 0 === Me.indexOf("http") ? null === (Be = yf(Me)) || void 0 === Be ? void 0 : Be.pathname : Me;
                      "/" === Ee && (Ee = "");
                      const Ne = null == fe ? void 0 : fe.pathname.replace(Ee || "", "");
                      return fe && Ne && NE.some((ee => 0 === Ne.indexOf(ee))) ? void 0 : ee
                    })((EE((Be = Me).requestHeaders), EE(Be.responseHeaders), Be), ee.api_host, Pe));
                    var Be
                  },
                  Ue = gf(ee.session_recording.maskNetworkRequestFn);
                return Ue && gf(ee.session_recording.maskCapturedNetworkRequestFn) ? Jf.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Ue && (ee.session_recording.maskCapturedNetworkRequestFn = Me => {
                  const Pe = ee.session_recording.maskNetworkRequestFn({
                    url: Me.name
                  });
                  return !Pe && Me.isInitial ? Pe : Be(Be({}, Me), {}, {
                    name: null == Pe ? void 0 : Pe.url
                  })
                }), fe.maskRequestFn = gf(ee.session_recording.maskCapturedNetworkRequestFn) ? Me => {
                  var Pe, Be;
                  const fe = ge(Me);
                  if (!fe) return;
                  const Ee = fe.isInitial ? {
                      name: "",
                      entryType: fe.entryType,
                      startTime: fe.startTime,
                      duration: fe.duration,
                      endTime: fe.endTime,
                      timeOrigin: fe.timeOrigin,
                      timestamp: fe.timestamp,
                      isInitial: !0
                    } : void 0,
                    Ne = null === (Pe = (Be = ee.session_recording).maskCapturedNetworkRequestFn) || void 0 === Pe ? void 0 : Pe.call(Be, fe);
                  return mf(Ne) && Ee ? (gE.add(Ee), Ee) : null != Ne ? Ne : void 0
                } : ee => function(ee) {
                  if (!Kf(ee)) return ee.requestBody = FE(ee.requestBody, "Request"), ee.responseBody = FE(ee.responseBody, "Response"), ee
                }(ge(ee)), Be(Be(Be({}, ME), fe), {}, {
                  recordHeaders: Ee,
                  recordBody: Ne,
                  recordPerformance: Qe,
                  recordInitialRequests: Qe,
                  streamNetworkBody: !0 === ee.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.PK, ee)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else PF.info("NetworkCapture not started because we are on localhost.");
          return Pe
        }
        pn(ee) {
          return this._instance.config.disable_capture_url_hashes ? rf(ee) : ee
        }
        mn(ee) {
          const Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? rf(ee) : this.pn(ee),
            Pe = this._instance.config.mask_personal_data_properties ? [...aQ, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ee, Me) {
            if (!ee || !Me || !Me.length) return ee;
            const Pe = ee.split("#"),
              Be = Pe[1],
              fe = (Pe[0] || "").split("?"),
              Ee = fe[1],
              Ne = fe[0],
              Qe = (Ee || "").split("&"),
              Fe = [];
            for (let Ue = 0; Qe.length > Ue; Ue++) {
              const ee = Qe[Ue].split("=");
              Ff(ee) && (Me.includes(ee[0]) ? Fe.push(ee[0] + "=<masked>") : Fe.push(Qe[Ue]))
            }
            let ge = Ne;
            return null != Ee && (ge += "?" + Fe.join("&")), null != Be && (ge += "#" + Be), ge
          }(Me, Pe))
        }
        gn(ee) {
          const Me = this._instance.config.session_recording;
          if (Me.maskCapturedNetworkRequestFn) {
            var Pe;
            const Be = Me.maskCapturedNetworkRequestFn({
              name: ee
            });
            return null !== (Pe = null == Be ? void 0 : Be.name) && void 0 !== Pe ? Pe : null == Be ? void 0 : Be.url
          }
          if (Me.maskNetworkRequestFn) {
            const Pe = Me.maskNetworkRequestFn({
              url: ee
            });
            return null == Pe ? void 0 : Pe.url
          }
          return ee
        }
        yn(ee) {
          try {
            return ee.rrwebMethod(), !0
          } catch (Me) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ee.enqueuedAt || Date.now(),
              attempt: ee.attempt + 1,
              rrwebMethod: ee.rrwebMethod
            }) : PF.warn("could not emit queued rrweb event.", Me, ee), !1
          }
        }
        Vt(ee, Me) {
          return this.yn(fF((() => NF().addCustomEvent(ee, Me))))
        }
        bn() {
          var ee;
          return this.ae && !0 === (null === (ee = this._instance.config.session_recording) || void 0 === ee ? void 0 : ee.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ee) {
          if (!this.bn()) return !1;
          try {
            const Me = NF();
            return !!Me && (Me.addCustomEvent("$json_ld", ee), this.bn())
          } catch (ee) {
            return !1
          }
        }
        kn() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Me;
            return null === (Me = this._n) || void 0 === Me ? void 0 : Me.scan(ee)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !tB) return;
            const ee = new URL(tB.location.href),
              Me = this.mn(ee.origin + ee.pathname + ee.search);
            this.xn !== Me && (this.xn = Me, this.Vt("$url_changed", {
              href: Me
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
          return this.yn(fF((() => NF().takeFullSnapshot())))
        }
        get In() {
          var ee, Me, Pe;
          if ((null === (ee = this.re) || void 0 === ee ? void 0 : ee.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Be;
            const ee = null === (Be = this._instance.config.session_recording) || void 0 === Be ? void 0 : Be.trigger_pending_buffer_interval_millis;
            return Of(ee) && Number.isFinite(ee) && ee >= 1e3 && 36e5 >= ee ? ee : 6e4
          }
          return null !== (Me = null === (Pe = this._instance.config.session_recording) || void 0 === Pe ? void 0 : Pe.full_snapshot_interval_millis) && void 0 !== Me ? Me : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ee = this._n) || void 0 === ee || ee.scan(), clearInterval(this.Tn), PF.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ee;
          this.Y.urlBlocked && (null === (ee = this._n) || void 0 === ee || ee.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), PF.info("recording resumed"))
        }
        $n(ee, Me) {
          var Pe;
          if ("event" === ee && this.Rn(), !this.ue && (null === (Pe = this.re) || void 0 === Pe ? void 0 : Pe.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Be, fe;
              const Pe = "url" === ee ? xE : HE;
              null === (Be = this._instance.persistence) || void 0 === Be || Be.register({
                [Pe]: this.sessionId
              }), null === (fe = this.re) || void 0 === fe || fe.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ee + "_trigger_matched", {
                ["url" === ee ? "matchedUrl" : "matchedEvent"]: Me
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
          let Me;
          try {
            Me = Uf(ee) ? ee : JSON.parse(ee)
          } catch (ee) {
            return void PF.warn("persisted remote config for session recording is invalid and will be ignored", ee)
          }
          if (!this.isStarted && !this.Ue) {
            var Pe;
            const Be = null !== (Pe = Me.cache_timestamp) && void 0 !== Pe ? Pe : Date.now();
            if (Date.now() - Be > 36e5) return void PF.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Be,
              persistedConfig: ee
            })
          }
          return Me
        }
        On(ee, Me, Pe) {
          this._instance.get_property(ee) && (Me(), Pe())
        }
        start(ee) {
          var Me, Pe;
          const Be = this.ne;
          if (!Be) return void PF.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ee = !1 !== this.de && !this.we;
            this.Ke(ee ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ee, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: fe,
            windowId: Ee,
            sessionStartTimestamp: Ne
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = fe, this.je = Ee, this._sessionStartTimestamp = Ne, this.Ln(), null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister("$debug_first_full_snapshot_timestamp"), (null == Be ? void 0 : Be.endpoint) && (this.oe = null == Be ? void 0 : Be.endpoint), this.re = 2 === (null == Be ? void 0 : Be.version) && (null == Be ? void 0 : Be.triggerGroups) && Be.triggerGroups.length > 0 ? new AQ(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new nQ(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Be), null === (Pe = this.Wt) || void 0 === Pe || Pe.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ee, Me) => this.$n(ee, Me))), this.On(LE, (() => {
            this.overrideSampling()
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(LE)
          })), this.On(CE, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(CE)
          })), this.On(YE, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(YE)
          })), this.On(WE, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ee;
            return null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.unregister(WE)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Gf(tB, "beforeunload", this.Ze), Gf(tB, "pagehide", this.en), Gf(tB, "offline", this.nn), Gf(tB, "online", this.rn), Gf(Mf, "visibilitychange", this.sn), !this.De && gf(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && gf(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ee, Me, Pe) => {
              var Be;
              null === (Be = this.Ne) || void 0 === Be || Be.call(this), this.Ne = void 0, this.qe(ee, Me, Pe)
            }))
          })) : gf(this.Yt.on) || PF.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), mf(this.Le) && (this.Le = this._instance.on("eventCaptured", (ee => {
            try {
              if ("$pageview" === ee.event) {
                const Me = (null == ee ? void 0 : ee.properties.$current_url) ? this.mn(ee.properties.$current_url) : "";
                if (!Me) return;
                this.Vt("$pageview", {
                  href: Me
                })
              }
            } catch (ee) {
              PF.error("Could not add $pageview to rrweb session", ee)
            }
          }))), "active" === this.status && this.qt(ee || "recording_initialized"))
        }
        Fn() {
          var ee, Me, Pe, Be, fe, Ee;
          null == tB || tB.removeEventListener("beforeunload", this.Ze), null == tB || tB.removeEventListener("pagehide", this.en), null == tB || tB.removeEventListener("offline", this.nn), null == tB || tB.removeEventListener("online", this.rn), null == Mf || Mf.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ee = this.Le) || void 0 === ee || ee.call(this), this.Le = void 0, null === (Me = this.Wt) || void 0 === Me || Me.call(this), this.Wt = void 0, null === (Pe = this.De) || void 0 === Pe || Pe.call(this), this.De = void 0, null === (Be = this.Fe) || void 0 === Be || Be.call(this), this.Fe = void 0, null === (fe = this.Ne) || void 0 === fe || fe.call(this), this.Ne = void 0, null === (Ee = this.re) || void 0 === Ee || Ee.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ee, Me;
          null === (ee = this.Bn) || void 0 === ee || ee.stop(), this.ce = [], null === (Me = this._n) || void 0 === Me || Me.stop(), this._n = void 0, this.ae = !1;
          try {
            var Pe;
            null === (Pe = this.se) || void 0 === Pe || Pe.call(this)
          } catch (ee) {
            PF.warn("could not stop rrweb", ee)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ee = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ee === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), PF.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), PF.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), PF.info("stopped")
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
            var Me, Pe;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Me = EF()) || void 0 === Me || null === (Pe = Me.resetSnapshotCostState) || void 0 === Pe || Pe.call(Me), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ee ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ee) {
          let {
            preserveLogDedup: Me = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Kf(ee), this.Hn = ee, Kf(ee)) return void(Me || (this.Vn = void 0));
          if (this.Ue) return;
          const Pe = `${this.sessionId}:${ee}`;
          Pe !== this.Vn && (this.Vn = Pe, PF.info(`holding buffer: ${ee}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ee = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ee && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), PF.info("discarded")
        }
        Qn(ee, Me, Pe, Be, fe) {
          if (-1 === Pe) return this.me += 1, void PF.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Ee = {
            $snapshot_bytes: Pe,
            $snapshot_data: Me,
            $session_id: Be,
            $window_id: fe
          };
          "disabled" !== this.status ? (this.Zn(ee, Be), this.Jn(Ee)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ee) {
            this.Se || (this.Se = !0, PF.error("could not track full snapshot cost", ee))
          }
        }
        Xn() {
          var ee, Me;
          const Pe = null === (ee = EF()) || void 0 === ee || null === (Me = ee.getLastSnapshotCost) || void 0 === Me ? void 0 : Me.call(ee);
          Pe && Pe !== this.Wn && (this.Wn = Pe, 500 > Pe.durationMs || PF.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Pe.durationMs),
            stylesheetMs: Math.round(Pe.stylesheetMs),
            nodeCount: Pe.nodeCount,
            cssRuleCount: Pe.cssRuleCount,
            nonDeferrableCssRuleCount: Pe.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Pe.deferredStylesheetCount
          }))
        }
        Zn(ee, Me) {
          2 !== ee.type ? 3 === ee.type && (Kf(this.Te) || this.Te === Me || this.Re === Me || (this.Re = Me, PF.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Me
          }), this.jt())) : this.Te = Me
        }
        Yn(ee) {
          ee.counted && ee.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ee.counted = !1, this.Ae = this.Ae.filter((Me => Me !== ee))
        }
        ti(ee, Me, Pe) {
          ee.processed || ee.generation !== this.Oe || (ee.processed = !0, this.Qn(ee.event, Me, Pe, ee.targetSessionId, ee.targetWindowId))
        }
        ei(ee) {
          try {
            let Me, Pe = ee.event;
            if (ee.compressionEnabled) try {
              ({
                event: Pe,
                size: Me
              } = IF(ee.event))
            } catch (ee) {
              PF.warn("could not process queued compression event - will use uncompressed event", ee)
            }
            Kf(Me) && (Me = oN(ee.event));
            try {
              this.ti(ee, Pe, Me)
            } catch (ee) {
              PF.warn("could not capture queued compression event", ee)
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
              PF.warn("could not drain queued compression event", ee)
            }
          }))
        }
        ni(ee, Me, Pe, Be) {
          var fe = this;
          const Ne = {
            event: ee,
            compressionEnabled: Me,
            targetSessionId: Pe,
            targetWindowId: Be,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Ne), this.$e += 1;
          const Qe = (Fe = Ee((function*() {
            try {
              if (Ne.processed) return;
              let Pe, Be;
              try {
                const fe = Me ? uF(ee) ? yield function(ee) {
                  return DF.apply(this, arguments)
                }(ee): IF(ee): {
                  event: ee,
                  size: oN(ee)
                };
                Pe = fe.event, Be = fe.size
              } catch (Me) {
                PF.warn("could not process queued compression event - will use uncompressed event", Me), Pe = ee, Be = oN(ee)
              }
              fe.ti(Ne, Pe, Be)
            } finally {
              fe.Yn(Ne)
            }
          })), function() {
            return Fe.apply(this, arguments)
          });
          var Fe;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Qe) : Qe()
        }
        onRRwebEmit(ee) {
          var Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ee || !Uf(ee)) return;
          if (4 === ee.type) {
            const Me = this.mn(ee.data.href);
            if (this.xn = Me, !Me) return;
            ee.data.href = Me
          } else this.Sn();
          if (null === (Me = this.re) || void 0 === Me || Me.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ee, Me) => this.$n(ee, Me))), this.Y.urlBlocked && (5 !== (Ue = ee).type || "recording paused" !== Ue.data.tag)) return;
          2 === ee.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Ke = this.Bn) || void 0 === Ke || Ke.reset(), null === (ke = this._instance.persistence) || void 0 === ke || ke.register_once({
            $debug_first_full_snapshot_timestamp: ee.timestamp
          }, void 0));
          const ie = 2 === ee.type && (null === (Pe = this.re) || void 0 === Pe ? void 0 : Pe.hasPendingTriggers(this.sessionId));
          ie && this.ii();
          const de = this.Bn ? this.Bn.throttleMutations(ee) : ee;
          if (!de) return void(!0 === this.de && this.he++);
          const me = function(ee) {
              const Me = ee;
              if (Me && Uf(Me) && 6 === Me.type && Uf(Me.data) && "rrweb/console@1" === Me.data.plugin) {
                Me.data.payload.payload.length > 10 && (Me.data.payload.payload = Me.data.payload.payload.slice(0, 10), Me.data.payload.payload.push("...[truncated]"));
                const Pe = [];
                for (let ee = 0; Me.data.payload.payload.length > ee; ee++) Pe.push(Me.data.payload.payload[ee] && Me.data.payload.payload[ee].length > 2e3 ? Me.data.payload.payload[ee].slice(0, 2e3) + "...[truncated]" : Me.data.payload.payload[ee]);
                return Me.data.payload.payload = Pe, ee
              }
              return ee
            }(de),
            Oe = function(ee) {
              return nF(ee) ? ee.data.payload : null
            }(me),
            Re = function(ee) {
              return AF(ee) ? ee.data.payload : null
            }(me),
            ue = function(ee) {
              return vF(ee) ? ee.data.payload : null
            }(me);
          Oe || Re ? (null == Oe ? void 0 : Oe.lastActivityTimestamp) && (me.timestamp = Oe.lastActivityTimestamp) : (null == ue ? void 0 : ue.sessionId) || this.ri(me);
          const Ze = null !== (Be = null !== (fe = null !== (Ee = null == Oe ? void 0 : Oe.currentSessionId) && void 0 !== Ee ? Ee : null == Re ? void 0 : Re.nextSessionId) && void 0 !== fe ? fe : null == ue ? void 0 : ue.sessionId) && void 0 !== Be ? Be : this.Xt,
            Se = null !== (Ne = null !== (Qe = null !== (Fe = null == Oe ? void 0 : Oe.currentWindowId) && void 0 !== Fe ? Fe : null == Re ? void 0 : Re.nextWindowId) && void 0 !== Qe ? Qe : null == ue ? void 0 : ue.windowId) && void 0 !== Ne ? Ne : this.je;
          if (!0 === this.de && ! function(ee) {
              return vF(ee) || nF(ee) || AF(ee)
            }(me)) return void(function(ee) {
            return 2 === ee.type || 4 === ee.type || 3 === ee.type && 9 !== ee.data.source
          }(me) && this.he++);
          2 === me.type && (this.he = 0), ue && (me.timestamp = ue.lastActivityTimestamp + ue.threshold);
          const re = this.ae;
          this.ae = !0, ie ? this.kn(!0) : re || this.kn();
          const Ie = null === (ge = this._instance.config.session_recording.compress_events) || void 0 === ge || ge;
          if (5 === me.type && "$json_ld" === me.data.tag) {
            let Me;
            try {
              Me = tB ? this.mn(tB.location.href) : void 0
            } catch (ee) {}
            me.data.href = Me
          }
          if (this.$e > 0 || Ie && uF(me)) return void this.ni(me, Ie, Ze, Se);
          const {
            event: De,
            size: be
          } = Ie ? IF(me) : {
            event: me,
            size: oN(me)
          };
          this.Qn(me, De, be, Ze, Se)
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
          }) : EN
        }
        log(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Pe;
          null === (Pe = this._instance.sessionRecording) || void 0 === Pe || Pe.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Me,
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
            const Me = null == tB || null === (ee = tB.location) || void 0 === ee ? void 0 : ee.href;
            if (!Me) return;
            const Pe = this.mn(Me);
            if (!Pe) return;
            return new URL(Pe).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ee => 5 === (null == ee ? void 0 : ee.type) && !nF(ee) && !AF(ee)))
        }
        li() {
          var ee, Me;
          return null !== (ee = null === (Me = this.re) || void 0 === Me ? void 0 : Me.getPendingTriggerConditions(this.sessionId)) && void 0 !== ee ? ee : []
        }
        ui(ee) {
          if ("buffering" !== ee) return Kf(this.ci) || this._instance.register_for_session({
            [hE]: []
          }), void(this.ci = void 0);
          const Me = this.li();
          if (0 === Me.length) return Kf(this.ci) || this._instance.register_for_session({
            [hE]: []
          }), void(this.ci = void 0);
          const Pe = Me.join(", "),
            Be = `${this.sessionId}:${Pe}`;
          Be !== this.ci && (this.ci = Be, this._instance.register_for_session({
            [hE]: Me
          }), PF.info(`buffering: ${Pe}`))
        }
        di() {
          var ee;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ee = this._instance.persistence) || void 0 === ee ? void 0 : ee.hi) && dQ.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, dQ.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ee = dQ.Dt(this.an);
          dQ.Pt(this.an), Uf(ee) && Ff(ee.data) && 0 !== ee.data.length && Ff(ee.sizes) && ee.sizes.length === ee.data.length && Of(ee.size) && ee.sessionId === this.Xt && ee.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ee))
        }
        Ye() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Me;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ee && this.fi(), this.Rt);
          const Pe = this.Rt;
          null === (Me = this.re) || void 0 === Me || Me.ensureSamplingDecision(this.sessionId);
          const fe = this.Ge(),
            Ee = this.status;
          if (this.ui(Ee), "buffering" === Ee || "paused" === Ee || "disabled" === Ee || fe) return !ee || "active" !== Ee && "sampled" !== Ee || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Pe) return this.Rt;
          if (Pe.data.length > 0) {
            var Ne;
            const ee = this.oi();
            JN(Pe).forEach((Me => {
              try {
                var Pe;
                null === (Pe = this.Be) || void 0 === Pe || Pe.trackSize(Me.sessionId, Me.size), this.mi(Be(Be(Be(Be({
                  $snapshot_bytes: Me.size,
                  $snapshot_data: Me.data,
                  $session_id: Me.sessionId,
                  $window_id: Me.windowId,
                  $lib: mQ.LIB_NAME,
                  $lib_version: mQ.LIB_VERSION,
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
                PF.warn("could not capture snapshot chunk - skipping it", ee)
              }
            })), Kf(this.pi) || (dQ.Pt(this.an), this.pi = void 0), null === (Ne = this.re) || void 0 === Ne || Ne.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ee) {
          var Me;
          const Pe = 2 + ((null === (Me = this.Rt) || void 0 === Me ? void 0 : Me.data.length) || 0),
            Be = ee.$session_id,
            fe = this.Rt.sessionId !== Be;
          if (fe || !0 !== this.de && !this.ge && this.Rt.size + ee.$snapshot_bytes + Pe > 943718.4) {
            const Me = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Me) return;
            fe && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Be, this.Rt.windowId = ee.$window_id
          }
          this.ge && (this.be || this.Rt.size + ee.$snapshot_bytes + Pe > 943718.4) ? this.be = !0 : (this.Rt.size += ee.$snapshot_bytes, this.Rt.data.push(ee.$snapshot_data), this.Rt.sizes.push(ee.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var ee, Me;
          const Pe = null === (ee = this.Rt) || void 0 === ee ? void 0 : ee.data[(null === (Me = this.Rt) || void 0 === Me ? void 0 : Me.data.length) - 1];
          return Pe ? Pe.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ee = -1;
          for (let Me = this.Rt.data.length - 1; Me >= 0; Me--)
            if (4 === this.Rt.data[Me].type) {
              ee = Me;
              break
            } return 0 > ee ? this.tn() : (this.Rt.data = this.Rt.data.slice(ee), this.Rt.sizes = this.Rt.sizes.slice(ee), this.Rt.size = this.Rt.sizes.reduce(((ee, Me) => ee + Me), 0), this.Rt)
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
        qt(ee, Me) {
          this._instance.register_for_session({
            [fN]: ee
          }), PF.info(ee.replace("_", " "), Me), "session_id_changed" !== ee && this.Vt("$recording_started", Be({
            reason: ee
          }, Me))
        }
        gi(ee) {
          var Me;
          return 3 === ee.type && -1 !== BF.indexOf(null === (Me = ee.data) || void 0 === Me ? void 0 : Me.source)
        }
        ri(ee) {
          const Me = this.gi(ee);
          Me || !0 === this.de || ee.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ee.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Pe,
            sessionId: Be
          } = this.Yt.checkAndGetSessionAndWindowId(!Me, ee.timestamp);
          let fe = !1;
          if (Me && (this.le = ee.timestamp, this.de)) {
            const Me = "unknown" === this.de;
            this.de = !1, Me || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ee.type
            }), fe = !0)
          }
          const Ee = this.Xt !== Be,
            Ne = this.je !== Pe;
          if (this.je = Pe, this.Xt = Be, Ee || Ne) {
            const ee = Ee && !1 !== this.de;
            ee && (this.de = "unknown"), this.He(ee)
          } else if (Me && this.Rn(), fe) {
            var Qe;
            const ee = ["sampled", "active"].includes(this.status) || (null === (Qe = this.re) || void 0 === Qe ? void 0 : Qe.hasPendingTriggers(this.sessionId));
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
            [PN]: this.yi,
            [BN]: this._e
          }
        }
        get yi() {
          var ee, Me, Pe;
          return !!this.se && (null === (ee = null === (Me = NF()) || void 0 === Me || null === (Pe = Me.isRecording) || void 0 === Pe ? void 0 : Pe.call(Me)) || void 0 === ee || ee)
        }
        Dn() {
          var ee;
          if (this.se) return;
          this._e = !0;
          const Me = {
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
            Pe = this._instance.config.session_recording;
          for (const [Ue, Ke] of Object.entries(Pe || {}))
            if (Ue in Me)
              if ("maskInputOptions" === Ue) Me.maskInputOptions = Be({
                password: !0
              }, Ke);
              else if ("sampling" === Ue) {
            const ee = null != Ke ? Ke : {},
              Pe = {};
            Kf(ee.mousemove) || (Pe.mousemove = ee.mousemove), Kf(ee.mouseInteraction) || (Pe.mouseInteraction = ee.mouseInteraction), Me.sampling = Pe
          } else Me[Ue] = Ke;
          var fe, Ee, Ne, Qe;
          !0 === (null == Pe ? void 0 : Pe.captureJsonLd) && !0 !== Me.slimDOMOptions && "all" !== Me.slimDOMOptions && (Me.slimDOMOptions = Be(Be({}, Me.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Me.recordCanvas = !0, Me.sampling = Be(Be({}, Me.sampling), {}, {
            canvas: this.dn.fps
          }), Me.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Me.canvasResolutionScale = this.cn, Me.canvasMasking = {
            configured: () => {
              var ee;
              return gf(null === (ee = this._instance.config.session_recording) || void 0 === ee || null === (ee = ee.canvasCapture) || void 0 === ee ? void 0 : ee.maskRegionsFn)
            },
            regionsFn: ee => {
              var Me;
              const Pe = null === (Me = this._instance.config.session_recording) || void 0 === Me || null === (Me = Me.canvasCapture) || void 0 === Me ? void 0 : Me.maskRegionsFn;
              if (gf(Pe)) try {
                var Be;
                return null !== (Be = Pe(ee)) && void 0 !== Be ? Be : null
              } catch (ee) {
                return this.Ie || (this.Ie = !0, PF.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ee)), null
              }
            }
          }), this.ln && (Me.maskAllInputs = null === (fe = this.ln.maskAllInputs) || void 0 === fe || fe, Me.maskTextSelector = null !== (Ee = this.ln.maskTextSelector) && void 0 !== Ee ? Ee : void 0, Me.blockSelector = null !== (Ne = this.ln.blockSelector) && void 0 !== Ne ? Ne : void 0, Me.maskAllElementAttributes = null !== (Qe = this.ln.maskAllElementAttributes) && void 0 !== Qe && Qe), Me.maskAllElementAttributes && Me.maskAttributeFn && (Me.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, PF.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Fe = NF();
          if (!Fe) return void PF.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ee = this.Bn) && void 0 !== ee ? ee : new kQ(Fe, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ee, Me) => {
              const Pe = `Too many mutations on node '${ee}'. Rate limiting. This could be due to SVG animations or something similar`;
              PF.info(Pe, {
                node: Me
              }), this.log("[SessionRecording] " + Pe, "warn")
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
          const ge = this.vn();
          if (this.se = Fe(Be(Be({
              emit: ee => {
                this.onRRwebEmit(ee)
              },
              plugins: ge,
              errorHandler: (ee, Me) => "rrweb" === Me && (this.Me || (this.Me = !0, PF.error("rrweb internal error - recording will continue but may be incomplete", ee)), !0)
            }, Me), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void PF.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Pe ? void 0 : Pe.captureJsonLd) && Mf && (null == tB ? void 0 : tB.MutationObserver) && !this._n && (this._n = function(ee, Me, Pe) {
            const Be = new WeakMap,
              fe = Pe.getCaptureState || (() => !0);
            let Ee = oQ;
            const Ne = function(ee, Me) {
                const Pe = Me.attributeFilter;
                return Me.maskAllElementAttributes || Me.maskAttributeFn || (null == Pe ? void 0 : Pe.length) && !Pe.includes("id") ? XQ : Pe => {
                  const Be = ee.getElementById(Pe);
                  return !!Be && "SCRIPT" !== Be.nodeName && (!Me.isRecordedElement || Me.isRecordedElement(Be)) && !tQ(Be, Me.blockClass, Me.blockSelector)
                }
              }(ee, Pe),
              Qe = Me => {
                try {
                  const Qe = fe();
                  if (!Ee || !1 === Qe || !Me.isConnected || Me.ownerDocument !== ee || function(ee, Me) {
                      return tQ(ee, Me.blockClass, Me.blockSelector) || tQ(ee, Me.maskTextClass, Me.maskTextSelector)
                    }(Me, Pe)) return;
                  const Fe = function(ee) {
                    let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XQ,
                      Pe = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ee || ee.length > oQ) return null;
                    try {
                      const Be = JSON.parse(ee),
                        fe = {
                          maskUrl: Pe,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Ee = Ff(Be) ? Be.map((ee => jQ(ee, Me, fe))) : jQ(Be, Me, fe);
                      if (fe.exceeded || df(Ee) || Ff(Ee) && (!Ee.length || Ee.some(df))) return null;
                      const Ne = JSON.stringify(Ee);
                      return Ne.length > 2e4 ? null : [Ee, Ne]
                    } catch (ee) {
                      return null
                    }
                  }(Me.text, Ne, Pe.maskUrl);
                  if (!Fe) return void Be.delete(Me);
                  const [ge, Ue] = Fe;
                  if (df(Qe)) return void Be.set(Me, Ue);
                  if (Be.get(Me) !== Ue) {
                    if (Ue.length > Ee) return void(Ee = 0);
                    Pe.emit(ge) && (Be.set(Me, Ue), Ee -= Ue.length)
                  }
                } catch (ee) {
                  return
                }
              };
            try {
              const Pe = new Me((ee => {
                try {
                  if (!Ee || !1 === fe()) return;
                  const Me = ee => {
                    for (const Me of eF(ee)) Qe(Me)
                  };
                  for (const Pe of ee)
                    if ("childList" === Pe.type) sQ(Pe.target) && Qe(Pe.target), Pe.addedNodes.forEach(Me);
                    else if ("characterData" === Pe.type) {
                    const ee = Pe.target.parentNode;
                    ee && sQ(ee) && Qe(ee)
                  } else "attributes" === Pe.type && sQ(Pe.target) && Qe(Pe.target)
                } catch (ee) {
                  return
                }
              }));
              return Pe.observe(ee, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Ee && !1 !== fe() && eF(ee.documentElement).forEach((ee => {
                    Me && Be.delete(ee), Qe(ee)
                  }))
                },
                stop: () => Pe.disconnect()
              }
            } catch (ee) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Mf, tB.MutationObserver, {
            maskUrl: ee => this.mn(ee),
            attributeFilter: Me.attributeFilter,
            blockClass: Me.blockClass,
            blockSelector: Me.blockSelector,
            isRecordedElement: ee => Fe.mirror.getId(ee) > 0,
            maskAllElementAttributes: Me.maskAllElementAttributes,
            maskAttributeFn: Me.maskAttributeFn,
            maskTextClass: Me.maskTextClass,
            maskTextSelector: Me.maskTextSelector,
            getCaptureState: () => {
              var ee;
              return !0 !== (null === (ee = this._instance.config.session_recording) || void 0 === ee ? void 0 : ee.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ee => this.wn(ee)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Rf(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Me,
            activePlugins: ge.map((ee => null == ee ? void 0 : ee.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ee, Me) {
          return this.Vt(ee, Me)
        }
      };
      ff.__PosthogExtensions__ = ff.__PosthogExtensions__ || {}, ff.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ee => ({
          name: "rrweb/console@1",
          observer: hB,
          options: ee
        }),
        getRecordNetworkPlugin: ee => ({
          name: "rrweb/network@1",
          observer: yE,
          options: ee
        })
      }, ff.__PosthogExtensions__.rrweb = {
        record: GB,
        version: "v2",
        wasMaxDepthReached: () => MP,
        resetMaxDepthState() {
          MP = !1, eP = !1
        },
        getLastSnapshotCost: () => Ce,
        getMutationCost: () => Be({}, He),
        getDeferredStylesheetStats: () => Be({}, qe),
        getDiscardedDurationSamples: () => we,
        getObserverInitFailures: () => cP.size ? Array.from(cP) : void 0,
        resetSnapshotCostState() {
          Ge = 0, Ve = 0, ye = 0, oe = 0, we = 0, Le = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Ce = null, We = null, Ye = [], Te = 0, xe = 0, He = {
            slowestBatchMs: 0
          }, qe = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, ff.__PosthogExtensions__.initSessionRecording = (ee, Me) => new aF(ee, Me)
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);