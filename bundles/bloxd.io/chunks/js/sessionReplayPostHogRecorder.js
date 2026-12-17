export const id = 75;
export const ids = [75];
export const modules = {
  42571: () => {
    ! function() {
      function OO(DO) {
        return (OO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
          return typeof OO
        } : function(OO) {
          return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
        })(DO)
      }

      function DO(DO, MO, TO) {
        return (MO = function(DO) {
          var MO = function(DO) {
            if ("object" != OO(DO) || !DO) return DO;
            var MO = DO[Symbol.toPrimitive];
            if (void 0 !== MO) {
              var TO = MO.call(DO, "string");
              if ("object" != OO(TO)) return TO;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(DO)
          }(DO);
          return "symbol" == OO(MO) ? MO : MO + ""
        }(MO)) in DO ? Object.defineProperty(DO, MO, {
          value: TO,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : DO[MO] = TO, DO
      }

      function MO(OO, DO) {
        var MO = Object.keys(OO);
        if (Object.getOwnPropertySymbols) {
          var TO = Object.getOwnPropertySymbols(OO);
          DO && (TO = TO.filter((function(DO) {
            return Object.getOwnPropertyDescriptor(OO, DO).enumerable
          }))), MO.push.apply(MO, TO)
        }
        return MO
      }

      function TO(OO) {
        for (var TO = 1; arguments.length > TO; TO++) {
          var SO = null != arguments[TO] ? arguments[TO] : {};
          TO % 2 ? MO(Object(SO), !0).forEach((function(MO) {
            DO(OO, MO, SO[MO])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(SO)) : MO(Object(SO)).forEach((function(DO) {
            Object.defineProperty(OO, DO, Object.getOwnPropertyDescriptor(SO, DO))
          }))
        }
        return OO
      }

      function SO(OO, DO, MO, TO, SO, HO, IO) {
        try {
          var uO = OO[HO](IO),
            kO = uO.value
        } catch (OO) {
          return void MO(OO)
        }
        uO.done ? DO(kO) : Promise.resolve(kO).then(TO, SO)
      }

      function HO(OO) {
        return function() {
          var DO = this,
            MO = arguments;
          return new Promise((function(TO, HO) {
            var IO = OO.apply(DO, MO);

            function uO(OO) {
              SO(IO, TO, HO, uO, kO, "next", OO)
            }

            function kO(OO) {
              SO(IO, TO, HO, uO, kO, "throw", OO)
            }
            uO(void 0)
          }))
        }
      }
      const IO = ["type"];
      var uO = function(OO) {
          return OO[OO.DomContentLoaded = 0] = "DomContentLoaded", OO[OO.Load = 1] = "Load", OO[OO.FullSnapshot = 2] = "FullSnapshot", OO[OO.IncrementalSnapshot = 3] = "IncrementalSnapshot", OO[OO.Meta = 4] = "Meta", OO[OO.Custom = 5] = "Custom", OO[OO.Plugin = 6] = "Plugin", OO
        }({}),
        kO = function(OO) {
          return OO[OO.Mutation = 0] = "Mutation", OO[OO.MouseMove = 1] = "MouseMove", OO[OO.MouseInteraction = 2] = "MouseInteraction", OO[OO.Scroll = 3] = "Scroll", OO[OO.ViewportResize = 4] = "ViewportResize", OO[OO.Input = 5] = "Input", OO[OO.TouchMove = 6] = "TouchMove", OO[OO.MediaInteraction = 7] = "MediaInteraction", OO[OO.StyleSheetRule = 8] = "StyleSheetRule", OO[OO.CanvasMutation = 9] = "CanvasMutation", OO[OO.Font = 10] = "Font", OO[OO.Log = 11] = "Log", OO[OO.Drag = 12] = "Drag", OO[OO.StyleDeclaration = 13] = "StyleDeclaration", OO[OO.Selection = 14] = "Selection", OO[OO.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", OO[OO.CustomElement = 16] = "CustomElement", OO
        }({}),
        aO = function(OO) {
          return OO[OO.MouseUp = 0] = "MouseUp", OO[OO.MouseDown = 1] = "MouseDown", OO[OO.Click = 2] = "Click", OO[OO.ContextMenu = 3] = "ContextMenu", OO[OO.DblClick = 4] = "DblClick", OO[OO.Focus = 5] = "Focus", OO[OO.Blur = 6] = "Blur", OO[OO.TouchStart = 7] = "TouchStart", OO[OO.TouchMove_Departed = 8] = "TouchMove_Departed", OO[OO.TouchEnd = 9] = "TouchEnd", OO[OO.TouchCancel = 10] = "TouchCancel", OO
        }({}),
        QO = function(OO) {
          return OO[OO.Mouse = 0] = "Mouse", OO[OO.Pen = 1] = "Pen", OO[OO.Touch = 2] = "Touch", OO
        }({}),
        LO = function(OO) {
          return OO[OO["2D"] = 0] = "2D", OO[OO.WebGL = 1] = "WebGL", OO[OO.WebGL2 = 2] = "WebGL2", OO
        }({}),
        gO = function(OO) {
          return OO[OO.Play = 0] = "Play", OO[OO.Pause = 1] = "Pause", OO[OO.Seeked = 2] = "Seeked", OO[OO.VolumeChange = 3] = "VolumeChange", OO[OO.RateChange = 4] = "RateChange", OO
        }({}),
        zO = function(OO) {
          return OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO
        }({});

      function EO(OO, DO) {
        return -1 !== OO.indexOf(DO)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var PO = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${PO.source}`, "i"), new RegExp(PO.source, "gi"), "0".repeat(32), "0".repeat(16);
      var xO = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        XO = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        pO = {};

      function wO(OO) {
        if (pO[OO]) return pO[OO];
        const DO = function(OO) {
            var DO, MO;
            const TO = null === (DO = globalThis) || void 0 === DO || null === (DO = DO.Zone) || void 0 === DO || null === (MO = DO.__symbol__) || void 0 === MO ? void 0 : MO.call(DO, OO);
            return TO && globalThis[TO] ? globalThis[TO] : void 0
          }(OO) || globalThis[OO],
          MO = DO.prototype,
          TO = OO in xO ? xO[OO] : void 0,
          SO = Boolean(TO && TO.every((OO => {
            var DO;
            return Boolean(null === (DO = Object.getOwnPropertyDescriptor(MO, OO)) || void 0 === DO || null === (DO = DO.get) || void 0 === DO ? void 0 : DO.toString().includes("[native code]"))
          }))),
          HO = OO in XO ? XO[OO] : void 0,
          IO = Boolean(HO && HO.every((OO => {
            var DO;
            return "function" == typeof MO[OO] && (null === (DO = MO[OO]) || void 0 === DO ? void 0 : DO.toString().includes("[native code]"))
          })));
        if (SO && IO) return pO[OO] = DO.prototype, DO.prototype;
        const uO = document.createElement("iframe");
        uO.style.display = "none";
        let kO = !1;
        try {
          document.body.appendChild(uO);
          const TO = uO.contentWindow;
          if (!TO) return DO.prototype;
          const SO = TO[OO].prototype;
          return SO ? (EO(aO = navigator.userAgent, "AppleWebKit") && !EO(aO, "Chrome") && (uO.classList.add("rr-block", "ph-no-capture"), uO.setAttribute("__rrwebUntaintedPrototype", OO), kO = !0), pO[OO] = SO) : MO
        } catch (OO) {
          return MO
        } finally {
          !kO && uO.parentNode && document.body.removeChild(uO)
        }
        var aO
      }
      var CO = Object.create(null);

      function ZO(OO, DO, MO) {
        var TO;
        const SO = CO[OO],
          HO = SO[MO];
        if (HO) return HO.call(DO);
        const IO = wO(OO),
          uO = null === (TO = Object.getOwnPropertyDescriptor(IO, MO)) || void 0 === TO ? void 0 : TO.get;
        return uO ? (SO[MO] = uO, uO.call(DO)) : DO[MO]
      }
      CO.Node = Object.create(null), CO.ShadowRoot = Object.create(null), CO.MutationObserver = Object.create(null), CO.Element = Object.create(null);
      var KO, UO = {};

      function sO(OO, DO, MO) {
        const TO = `${OO}.${String(MO)}`;
        if (UO[TO]) return UO[TO].bind(DO);
        const SO = wO(OO)[MO];
        return "function" != typeof SO ? DO[MO] : (UO[TO] = SO, SO.bind(DO))
      }

      function AO() {
        return wO("MutationObserver").constructor
      }

      function RO(OO, DO, MO) {
        try {
          if (!(DO in OO)) return () => {};
          const TO = OO[DO],
            SO = {
              next: TO
            },
            HO = MO((function() {
              for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
              return SO.next.apply(this, DO)
            }));
          return "function" == typeof HO && (HO.prototype = HO.prototype || {}, Object.defineProperties(HO, {
            __rrweb_original__: {
              enumerable: !1,
              value: TO
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: SO
            }
          })), OO[DO] = HO, () => {
            if (OO[DO] === HO) return void(OO[DO] = SO.next);
            const MO = OO => {
              var DO;
              return "function" == typeof OO ? null !== (DO = OO.__rrweb_layer__) && void 0 !== DO ? DO : OO.__posthog_layer__ : void 0
            };
            let TO = OO[DO],
              IO = MO(TO);
            for (; IO;) {
              if (IO.next === HO) return void(IO.next = SO.next);
              TO = IO.next, IO = MO(TO)
            }
          }
        } catch (OO) {
          return () => {}
        }
      }
      var jO = {
        childNodes: OO => ZO("Node", OO, "childNodes"),
        parentNode: OO => ZO("Node", OO, "parentNode"),
        parentElement: OO => ZO("Node", OO, "parentElement"),
        textContent: OO => ZO("Node", OO, "textContent"),
        isConnected(OO) {
          if (void 0 === KO) {
            var DO;
            const OO = null === (DO = Object.getOwnPropertyDescriptor(wO("Node"), "isConnected")) || void 0 === DO ? void 0 : DO.get;
            KO = (null == OO ? void 0 : OO.toString().includes("[native code]")) ? OO : null
          }
          return null == KO ? void 0 : KO.call(OO)
        },
        contains: (OO, DO) => sO("Node", OO, "contains")(DO),
        getRootNode: OO => sO("Node", OO, "getRootNode")(),
        host: OO => OO && "host" in OO ? ZO("ShadowRoot", OO, "host") : null,
        styleSheets: OO => OO.styleSheets,
        shadowRoot: OO => OO && "shadowRoot" in OO ? ZO("Element", OO, "shadowRoot") : null,
        querySelector: (OO, DO) => sO("Element", OO, "querySelector")(DO),
        querySelectorAll: (OO, DO) => sO("Element", OO, "querySelectorAll")(DO),
        mutationObserver: AO,
        patch: RO
      };

      function eO() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (OO) {}
        return Date.now()
      }
      var yO = 0,
        iO = 0;

      function YO() {
        yO += 1
      }

      function WO() {
        return yO
      }

      function fO(OO, DO) {
        return (DO !== yO || OO > 6e4) && (iO += 1, !0)
      }
      var NO = 0,
        lO = 0,
        dO = 0,
        qO = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        hO = null,
        rO = null,
        cO = [],
        JO = 0,
        BO = 0,
        mO = {
          slowestBatchMs: 0
        },
        FO = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function tO(OO) {
        var DO;
        (NO += 1) > 1 || (qO = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, cO = [], JO = 0, rO = (DO = OO) && DO > 0 ? DO : null, lO = eO(), dO = yO)
      }

      function oO() {
        return 0 === NO ? hO || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (NO -= 1) > 0 ? qO : (qO.durationMs = eO() - lO, qO.deferredStylesheetCount = JO, FO.deferredCount += JO, rO = null, fO(qO.durationMs, dO) ? qO : hO = qO)
      }

      function vO(OO, DO, MO) {
        let TO = OO.length;
        if (MO >= 32) return TO;
        for (let SO = 0; OO.length > SO; SO++) {
          const HO = OO[SO];
          try {
            const OO = HO.cssRules;
            if (OO && OO.length) TO += vO(OO, DO, MO + 1);
            else if (DO && HO.styleSheet) {
              const OO = HO.styleSheet;
              if (!DO.has(OO)) {
                DO.add(OO);
                const SO = OO.rules || OO.cssRules;
                SO && (TO += vO(SO, DO, MO + 1))
              }
            }
          } catch (OO) {}
        }
        return TO
      }

      function VO(OO) {
        if (0 === NO) return;
        const DO = vO(OO, null, 0);
        qO.cssRuleCount += DO, BO > 0 && (qO.nonDeferrableCssRuleCount += DO)
      }

      function bO(OO) {
        BO += 1;
        try {
          return OO()
        } finally {
          BO -= 1
        }
      }

      function GO(OO) {
        NO > 0 && (qO.stylesheetMs += OO)
      }

      function nO(OO) {
        if (0 === NO || null === rO) return !1;
        const DO = qO.cssRuleCount - qO.nonDeferrableCssRuleCount;
        return DO >= rO || DO + function(OO) {
          try {
            const DO = OO && (OO.rules || OO.cssRules);
            if (!DO) return 0;
            const MO = new WeakSet;
            return MO.add(OO), vO(DO, MO, 0)
          } catch (OO) {
            return 0
          }
        }(OO) > rO
      }

      function OD() {
        const OO = cO;
        return cO = [], OO
      }

      function DD() {
        FO.failedCount += 1
      }

      function MD(OO) {
        OO > 0 && (FO.abandonedCount += OO)
      }

      function TD(OO) {
        return TD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
          return typeof OO
        } : function(OO) {
          return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
        }, TD(OO)
      }

      function SD(OO, DO, MO) {
        return (DO = function(OO) {
          var DO = function(OO) {
            if ("object" != TD(OO) || !OO) return OO;
            var DO = OO[Symbol.toPrimitive];
            if (void 0 !== DO) {
              var MO = DO.call(OO, "string");
              if ("object" != TD(MO)) return MO;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(OO)
          }(OO);
          return "symbol" == TD(DO) ? DO : DO + ""
        }(DO)) in OO ? Object.defineProperty(OO, DO, {
          value: MO,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : OO[DO] = MO, OO
      }

      function HD(OO) {
        return OO.nodeType === OO.ELEMENT_NODE
      }

      function ID(OO) {
        const DO = OO && "host" in OO && "mode" in OO && jO.host(OO) || null;
        return Boolean(DO && "shadowRoot" in DO && jO.shadowRoot(DO) === OO)
      }

      function uD(OO) {
        return "[object ShadowRoot]" === {}.toString.call(OO)
      }

      function kD(OO) {
        return OO.includes(" background-clip: text;") && !OO.includes(" -webkit-background-clip: text;") && (OO = OO.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), OO
      }

      function aD(OO) {
        const {
          cssText: DO
        } = OO;
        if (3 > DO.split('"').length) return DO;
        const MO = ["@import", `url(${JSON.stringify(OO.href)})`];
        return "" === OO.layerName ? MO.push("layer") : OO.layerName && MO.push(`layer(${OO.layerName})`), OO.supportsText && MO.push(`supports(${OO.supportsText})`), OO.media.length && MO.push(OO.media.mediaText), MO.join(" ") + ";"
      }
      var QD = 0;

      function LD(OO) {
        const DO = 0 === QD,
          MO = DO ? eO() : 0;
        QD += 1;
        try {
          const DO = OO.rules || OO.cssRules;
          if (!DO) return null;
          VO(DO);
          let MO = OO.href;
          return !MO && OO.ownerNode && (MO = OO.ownerNode.baseURI), kD(Array.from(DO, (OO => gD(OO, MO))).join(""))
        } catch (OO) {
          return null
        } finally {
          QD -= 1, DO && GO(eO() - MO)
        }
      }

      function gD(OO, DO) {
        if (ED(OO)) {
          let DO;
          try {
            DO = LD(OO.styleSheet) || aD(OO)
          } catch (MO) {
            DO = OO.cssText
          }
          try {
            var MO;
            if (DO && (null === (MO = OO.styleSheet) || void 0 === MO ? void 0 : MO.href)) return yD(DO, OO.styleSheet.href)
          } catch (OO) {}
          return DO
        } {
          let MO = OO.cssText;
          return PD(OO) && OO.selectorText.includes(":") && (MO = zD(MO)), DO ? yD(MO, DO) : MO
        }
      }

      function zD(OO) {
        return OO.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function ED(OO) {
        return "styleSheet" in OO
      }

      function PD(OO) {
        return "selectorText" in OO
      }
      var xD = /^-?[A-Za-z_][\w-]*$/,
        XD = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var pD = class {
        constructor() {
          SD(this, "idNodeMap", new Map), SD(this, "nodeMetaMap", new WeakMap)
        }
        getId(OO) {
          var DO, MO;
          return OO && null !== (DO = null === (MO = this.getMeta(OO)) || void 0 === MO ? void 0 : MO.id) && void 0 !== DO ? DO : -1
        }
        fW(OO) {
          return this.idNodeMap.get(OO) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(OO) {
          return this.nodeMetaMap.get(OO) || null
        }
        removeNodeFromMap(OO) {
          const DO = this.getId(OO);
          if (this.idNodeMap.delete(DO), OO.childNodes && OO.childNodes.forEach((OO => this.removeNodeFromMap(OO))), HD(OO)) {
            const DO = jO.shadowRoot(OO);
            DO && this.removeNodeFromMap(DO), "IFRAME" === OO.nodeName && OO.contentDocument && this.removeNodeFromMap(OO.contentDocument)
          }
        }
        has(OO) {
          return this.idNodeMap.has(OO)
        }
        hasNode(OO) {
          return this.nodeMetaMap.has(OO)
        }
        add(OO, DO) {
          this.idNodeMap.set(DO.id, OO), this.nodeMetaMap.set(OO, DO)
        }
        replace(OO, DO) {
          const MO = this.fW(OO);
          if (MO) {
            const OO = this.nodeMetaMap.get(MO);
            OO && this.nodeMetaMap.set(DO, OO)
          }
          this.idNodeMap.set(OO, DO)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function wD(OO) {
        let {
          element: DO,
          maskInputOptions: MO,
          tagName: TO,
          type: SO,
          value: HO,
          maskInputFn: IO
        } = OO, uO = HO || "";
        const kO = SO && CD(SO);
        return (MO[TO.toLowerCase()] || kO && MO[kO]) && (uO = IO ? IO(uO, DO) : "*".repeat(uO.length)), uO
      }

      function CD(OO) {
        return OO.toLowerCase()
      }
      var ZD = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function KD(OO) {
        let {
          element: DO,
          name: MO,
          value: TO,
          maskAllElementAttributes: SO,
          maskAttributeFn: HO,
          isGenerated: IO = !1
        } = OO;
        return TO ? SO ? IO && ZD.has(CD(MO)) ? TO : "*".repeat(TO.length) : HO ? HO(MO, TO, DO) : TO : TO
      }
      var UD = "__rrweb_original__";

      function sD(OO) {
        try {
          const DO = OO.type;
          return OO.hasAttribute("data-rr-is-password") ? "password" : DO ? CD(DO) : null
        } catch (OO) {
          return null
        }
      }
      var AD = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        RD = /^(?:[a-z+]+:)?\/\//i,
        jD = /^www\..*/i,
        eD = /^(data:)([^,]*),(.*)/i;

      function yD(OO, DO) {
        return (OO || "").replace(AD, ((OO, MO, TO, SO, HO, IO) => {
          const uO = TO || HO || IO,
            kO = MO || SO || "";
          if (!uO) return OO;
          if (RD.test(uO) || jD.test(uO)) return `url(${kO}${uO}${kO})`;
          if (eD.test(uO)) return `url(${kO}${uO}${kO})`;
          if ("/" === uO[0]) return `url(${kO}${function(OO){let DO="";return DO=OO.indexOf("//")>-1?OO.split("/").slice(0,3).join("/"):OO.split("/")[0],DO=DO.split("?")[0],DO}(DO)+uO}${kO})`;
          const aO = DO.split("/"),
            QO = uO.split("/");
          aO.pop();
          for (const DO of QO) "." !== DO && (".." === DO ? aO.pop() : aO.push(DO));
          return `url(${kO}${aO.join("/")}${kO})`
        }))
      }
      var iD, YD, WD = new Map,
        fD = 1,
        ND = new RegExp("[^a-z0-9-_:]");

      function lD() {
        return fD++
      }
      var dD = !1,
        qD = /^[^ \t\n\r\u000c]+/,
        hD = /^[, \t\n\r\u000c]+/,
        rD = new WeakMap;

      function cD(OO, DO) {
        return DO && "" !== DO.trim() ? JD(OO, DO) : DO
      }

      function JD(OO, DO) {
        let MO = rD.get(OO);
        if (MO || (MO = OO.createElement("a"), rD.set(OO, MO)), DO) {
          if (DO.startsWith("blob:") || DO.startsWith("data:")) return DO
        } else DO = "";
        return MO.setAttribute("href", DO), MO.href
      }

      function BD(OO, DO) {
        return (null == DO ? void 0 : DO.maxBase64ImageLength) ? function(OO, DO) {
          return DO && OO.length > DO ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : OO
        }(OO, DO.maxBase64ImageLength) : OO
      }

      function mD(OO, DO, MO, TO, SO, HO) {
        if (!TO) return TO;
        if ("src" === MO || "href" === MO && ("use" !== DO || "#" !== TO[0])) {
          if ("link" === DO && SO) {
            var IO;
            const OO = null === (IO = SO.sheet) || void 0 === IO ? void 0 : IO.href;
            if (OO) return OO
          }
          const MO = cD(OO, TO);
          if (MO.startsWith("data:")) {
            if ("img" === DO && SO) {
              let OO = MO;
              return ((null == HO ? void 0 : HO.type) || void 0 !== (null == HO ? void 0 : HO.quality)) && (OO = function(OO, DO, MO, TO) {
                if (1e5 > DO.length) return DO;
                if (!OO.complete || 0 === OO.naturalWidth) return DO;
                if (OO.naturalWidth > 4096 || OO.naturalHeight > 4096) return DO;
                const SO = WD.get(DO);
                if (SO && SO.type === MO && SO.quality === TO) return SO.result;
                try {
                  const SO = document.createElement("canvas");
                  SO.width = OO.naturalWidth, SO.height = OO.naturalHeight;
                  const HO = SO.getContext("2d");
                  if (!HO) return DO;
                  HO.drawImage(OO, 0, 0);
                  const IO = SO.toDataURL(MO || "image/webp", null != TO ? TO : .4),
                    uO = DO.length > IO.length ? IO : DO;
                  if (WD.size >= 10) {
                    const OO = WD.keys().next().value;
                    void 0 !== OO && WD.delete(OO)
                  }
                  return WD.set(DO, {
                    type: MO,
                    quality: TO,
                    result: uO
                  }), uO
                } catch (OO) {
                  return DO
                }
              }(SO, MO, HO.type, HO.quality)), BD(OO, HO)
            }
            if ("image" === DO) return BD(MO, HO)
          }
          return MO
        }
        if ("xlink:href" === MO && "#" !== TO[0]) {
          const MO = cD(OO, TO);
          return "image" === DO && MO.startsWith("data:") ? BD(MO, HO) : MO
        }
        return "background" !== MO || "table" !== DO && "td" !== DO && "th" !== DO ? "srcset" === MO ? function(OO, DO) {
          if ("" === DO.trim()) return DO;
          let MO = 0;

          function TO(OO) {
            let TO;
            const SO = OO.exec(DO.substring(MO));
            return SO ? (TO = SO[0], MO += TO.length, TO) : ""
          }
          const SO = [];
          for (; TO(hD), DO.length > MO;) {
            let HO = TO(qD);
            if ("," === HO.slice(-1)) HO = cD(OO, HO.substring(0, HO.length - 1)), SO.push(HO);
            else {
              let TO = "";
              HO = cD(OO, HO);
              let IO = !1;
              for (;;) {
                const OO = DO.charAt(MO);
                if ("" === OO) {
                  SO.push((HO + TO).trim());
                  break
                }
                if (IO) ")" === OO && (IO = !1);
                else {
                  if ("," === OO) {
                    MO += 1, SO.push((HO + TO).trim());
                    break
                  }
                  "(" === OO && (IO = !0)
                }
                TO += OO, MO += 1
              }
            }
          }
          return SO.join(", ")
        }(OO, TO) : "style" === MO ? yD(TO, JD(OO)) : "object" === DO && "data" === MO ? cD(OO, TO) : TO : cD(OO, TO)
      }

      function FD(OO, DO, MO) {
        return ("video" === OO || "audio" === OO) && "autoplay" === CD(DO)
      }

      function tD(OO) {
        return "string" == typeof OO && CD(OO).split(/\s+/).includes("stylesheet")
      }

      function oD(OO, DO, MO) {
        if (!OO) return !1;
        if (OO.nodeType !== OO.ELEMENT_NODE) return !!MO && oD(jO.parentNode(OO), DO, MO);
        for (let TO = OO.classList.length; TO--;)
          if (DO.test(OO.classList[TO])) return !0;
        return !!MO && oD(jO.parentNode(OO), DO, MO)
      }

      function vD(OO, DO, MO, TO) {
        let SO;
        if (HD(OO)) {
          if (SO = OO, !jO.childNodes(SO).length) return !1
        } else {
          if (null === jO.parentElement(OO)) return !1;
          SO = jO.parentElement(OO)
        }
        try {
          if ("string" == typeof DO) {
            if (TO) {
              if (SO.closest(`.${DO}`)) return !0
            } else if (SO.classList.contains(DO)) return !0
          } else if (oD(SO, DO, TO)) return !0;
          if (MO)
            if (TO) {
              if (SO.closest(MO)) return !0
            } else if (SO.matches(MO)) return !0
        } catch (OO) {}
        return !1
      }

      function VD(OO, DO, MO) {
        const TO = OO.removeEventListener;
        "function" == typeof TO && TO.call(OO, DO, MO)
      }
      var bD = new Map;

      function GD(OO, DO) {
        return Array.from(OO.styleSheets).find((OO => OO.href === DO))
      }

      function nD(OO) {
        return null == OO ? "" : OO.toLowerCase()
      }
      var OM = !1,
        DM = !1;

      function MM(OO, DO) {
        const {
          doc: MO,
          mirror: TO,
          blockClass: SO,
          blockSelector: HO,
          maskTextClass: IO,
          maskTextSelector: uO,
          skipChild: kO = !1,
          inlineStylesheet: aO = !0,
          maskInputOptions: QO = {},
          maskTextFn: LO,
          maskInputFn: gO,
          maskAllElementAttributes: EO = !1,
          maskAttributeFn: PO,
          slimDOMOptions: xO,
          dataURLOptions: XO = {},
          inlineImages: pO = !1,
          recordCanvas: wO = !1,
          canvasMaskingConfigured: CO,
          onSerialize: ZO,
          onIframeLoad: KO,
          iframeLoadTimeout: UO = 5e3,
          onIframeListenerRegistered: sO,
          onStylesheetLoad: AO,
          stylesheetLoadTimeout: RO = 5e3,
          keepIframeSrcFn: eO = () => !1,
          newlyAddedElement: yO = !1,
          depth: iO = 0,
          maxDepth: YO = 50
        } = DO;
        let {
          needsMask: WO
        } = DO, {
          preserveWhiteSpace: fO = !0
        } = DO;
        if (iO >= YO) return DM = !0, OM || (OM = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${YO}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        WO || (WO = vD(OO, IO, uO, void 0 === WO)), NO > 0 && (qO.nodeCount += 1);
        const lO = function(OO, DO) {
          const {
            doc: MO,
            mirror: TO,
            blockClass: SO,
            blockSelector: HO,
            needsMask: IO,
            inlineStylesheet: uO,
            maskInputOptions: kO = {},
            maskTextFn: aO,
            maskInputFn: QO,
            maskAllElementAttributes: LO = !1,
            maskAttributeFn: gO,
            dataURLOptions: EO = {},
            inlineImages: PO,
            recordCanvas: xO,
            canvasMaskingConfigured: XO,
            keepIframeSrcFn: pO,
            newlyAddedElement: wO = !1
          } = DO, CO = function(OO, DO) {
            if (!DO.hasNode(OO)) return;
            const MO = DO.getId(OO);
            return 1 === MO ? void 0 : MO
          }(MO, TO);
          switch (OO.nodeType) {
            case OO.DOCUMENT_NODE:
              return "CSS1Compat" !== OO.compatMode ? {
                type: zO.Document,
                childNodes: [],
                compatMode: OO.compatMode
              } : {
                type: zO.Document,
                childNodes: []
              };
            case OO.DOCUMENT_TYPE_NODE:
              return {
                type: zO.DocumentType, name: OO.name, publicId: OO.publicId, systemId: OO.systemId, rootId: CO
              };
            case OO.ELEMENT_NODE:
              return function(OO, DO) {
                const {
                  doc: MO,
                  blockClass: TO,
                  blockSelector: SO,
                  inlineStylesheet: HO,
                  maskInputOptions: IO = {},
                  maskInputFn: uO,
                  maskAllElementAttributes: kO = !1,
                  maskAttributeFn: aO,
                  dataURLOptions: QO = {},
                  inlineImages: LO,
                  recordCanvas: gO,
                  canvasMaskingConfigured: EO,
                  keepIframeSrcFn: PO,
                  newlyAddedElement: xO = !1,
                  rootId: XO
                } = DO, pO = function(OO, DO, MO) {
                  try {
                    if ("string" == typeof DO) {
                      if (OO.classList.contains(DO)) return !0
                    } else
                      for (let MO = OO.classList.length; MO--;)
                        if (DO.test(OO.classList[MO])) return !0;
                    if (MO) return OO.matches(MO)
                  } catch (OO) {}
                  return !1
                }(OO, TO, SO), wO = function(OO) {
                  if (OO instanceof HTMLFormElement) return "form";
                  const DO = CD(OO.tagName);
                  return ND.test(DO) ? "div" : DO
                }(OO), CO = new Set;
                let ZO = {};
                const KO = OO.attributes.length;
                for (let zO = 0; KO > zO; zO++) {
                  const DO = OO.attributes[zO];
                  FD(wO, DO.name) || (ZO[DO.name] = mD(MO, wO, CD(DO.name), DO.value, OO, QO))
                }
                if ("link" === wO && HO && !pO && tD(ZO.rel)) {
                  let DO = OO.sheet;
                  if (!DO) {
                    const TO = function(OO) {
                      return OO.href
                    }(OO);
                    TO && (DO = GD(MO, TO), !DO && TO.includes(".css")) && (DO = GD(MO, window.location.origin + "/" + TO.replace(window.location.href, "")))
                  }
                  let TO = null;
                  DO && (nO(DO) ? NO > 0 && (cO.push(OO), JO += 1) : TO = LD(DO)), TO && (delete ZO.rel, delete ZO.href, ZO._cssText = TO)
                }
                var UO;
                if ("style" === wO && OO.sheet && !(OO.innerText || jO.textContent(OO) || "").trim().length) {
                  const DO = bO((() => LD(OO.sheet)));
                  DO && (ZO._cssText = DO)
                }
                if ("input" === wO || "textarea" === wO || "select" === wO) {
                  const DO = OO.value,
                    MO = OO.checked;
                  "radio" !== ZO.type && "checkbox" !== ZO.type && "submit" !== ZO.type && "button" !== ZO.type && DO ? ZO.value = wD({
                    element: OO,
                    type: sD(OO),
                    tagName: wO,
                    value: DO,
                    maskInputOptions: IO,
                    maskInputFn: uO
                  }) : MO && (ZO.checked = MO)
                }
                if ("option" === wO && (OO.selected && !IO.select ? ZO.selected = !0 : delete ZO.selected), "dialog" === wO && OO.open) {
                  try {
                    ZO.rr_open_mode = OO.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (OO) {
                    ZO.rr_open_mode = "modal", ZO.ph_rr_could_not_detect_modal = !0
                  }
                  CO.add("rr_open_mode")
                }
                if ("canvas" === wO && gO && !(null == EO ? void 0 : EO())) try {
                  if ("2d" === OO.__context)(function(OO) {
                    const DO = OO.getContext("2d");
                    if (!DO) return !0;
                    for (let MO = 0; OO.width > MO; MO += 50)
                      for (let TO = 0; OO.height > TO; TO += 50) {
                        const SO = DO.getImageData,
                          HO = UD in SO ? SO[UD] : SO;
                        let IO;
                        try {
                          IO = HO.call(DO, MO, TO, Math.min(50, OO.width - MO), Math.min(50, OO.height - TO))
                        } catch (OO) {
                          return !1
                        }
                        if (new Uint32Array(IO.data.buffer).some((OO => 0 !== OO))) return !1
                      }
                    return !0
                  })(OO) || (ZO.rr_dataURL = OO.toDataURL(QO.type, QO.quality));
                  else if (!("__context" in OO)) {
                    const DO = OO.toDataURL(QO.type, QO.quality),
                      TO = MO.createElement("canvas");
                    TO.width = OO.width, TO.height = OO.height, DO !== TO.toDataURL(QO.type, QO.quality) && (ZO.rr_dataURL = DO)
                  }
                } catch (OO) {
                  "SecurityError" === (null == (UO = OO) ? void 0 : UO.name) ? dD || (dD = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", UO)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", UO)
                }
                let sO, AO = !1;
                if ("img" === wO && LO) {
                  iD || (iD = MO.createElement("canvas"), YD = iD.getContext("2d"));
                  const DO = OO,
                    TO = DO.currentSrc || DO.getAttribute("src") || "<unknown-src>",
                    SO = DO.crossOrigin,
                    HO = (DO, MO) => AO ? KD({
                      element: OO,
                      name: DO,
                      value: MO,
                      maskAllElementAttributes: kO,
                      maskAttributeFn: aO
                    }) : MO,
                    IO = () => {
                      VD(DO, "load", IO);
                      try {
                        iD.width = DO.naturalWidth, iD.height = DO.naturalHeight, YD.drawImage(DO, 0, 0);
                        const OO = iD.toDataURL(QO.type, QO.quality);
                        ZO.rr_dataURL = HO("rr_dataURL", OO)
                      } catch (OO) {
                        if ("anonymous" !== DO.crossOrigin) return DO.crossOrigin = "anonymous", void(DO.complete && 0 !== DO.naturalWidth ? IO() : DO.addEventListener("load", IO));
                        console.warn(`Cannot inline img src=${TO}! Error: ${OO}`)
                      }
                      "anonymous" === DO.crossOrigin && (SO ? ZO.crossOrigin = HO("crossOrigin", SO) : DO.removeAttribute("crossorigin"))
                    };
                  DO.complete && 0 !== DO.naturalWidth ? IO() : DO.addEventListener("load", IO)
                }
                if ("audio" === wO || "video" === wO) {
                  const DO = ZO;
                  DO.rr_mediaState = OO.paused ? "paused" : "played", CO.add("rr_mediaState"), DO.rr_mediaCurrentTime = OO.currentTime, DO.rr_mediaPlaybackRate = OO.playbackRate, DO.rr_mediaMuted = OO.muted, DO.rr_mediaLoop = OO.loop, DO.rr_mediaVolume = OO.volume
                }
                if (xO || (OO.scrollLeft && (ZO.rr_scrollLeft = OO.scrollLeft), OO.scrollTop && (ZO.rr_scrollTop = OO.scrollTop)), pO) {
                  var RO, eO, yO;
                  const {
                    width: DO,
                    height: TO,
                    left: SO,
                    top: HO
                  } = OO.getBoundingClientRect(), IO = null === (RO = MO.defaultView) || void 0 === RO ? void 0 : RO.getComputedStyle(OO);
                  ZO = {
                    class: ZO.class,
                    rr_width: `${DO}px`,
                    rr_height: `${TO}px`,
                    rr_left: `${Math.floor(SO+((null===(eO=MO.defaultView)||void 0===eO?void 0:eO.scrollX)||0))}px`,
                    rr_top: `${Math.floor(HO+((null===(yO=MO.defaultView)||void 0===yO?void 0:yO.scrollY)||0))}px`
                  }, CO.add("rr_width"), CO.add("rr_height"), CO.add("rr_left"), CO.add("rr_top"), IO && (ZO.rr_position = IO.position || "static", CO.add("rr_position"), IO.transform && "none" !== IO.transform && (ZO.rr_transform = IO.transform, CO.add("rr_transform")), IO.display && IO.display.startsWith("inline") && (ZO.rr_display = IO.display, CO.add("rr_display")))
                }
                if ("iframe" !== wO || PO(ZO.src) || (OO.contentDocument || (ZO.rr_src = ZO.src), delete ZO.src), kO || aO)
                  for (const [zO, jO] of Object.entries(ZO)) "string" != typeof jO && null !== jO || (ZO[zO] = KD({
                    element: OO,
                    name: zO,
                    value: jO,
                    maskAllElementAttributes: kO,
                    maskAttributeFn: aO,
                    isGenerated: CO.has(zO)
                  }));
                AO = !0;
                try {
                  customElements.get(wO) && (sO = !0)
                } catch (OO) {}
                return {
                  type: zO.Element,
                  tagName: wO,
                  attributes: ZO,
                  childNodes: [],
                  isSVG: (iO = OO, Boolean("svg" === iO.tagName || iO.ownerSVGElement) || void 0),
                  needBlock: pO,
                  rootId: XO,
                  isCustom: sO
                };
                var iO
              }(OO, {
                doc: MO,
                blockClass: SO,
                blockSelector: HO,
                inlineStylesheet: uO,
                maskInputOptions: kO,
                maskInputFn: QO,
                maskAllElementAttributes: LO,
                maskAttributeFn: gO,
                dataURLOptions: EO,
                inlineImages: PO,
                recordCanvas: xO,
                canvasMaskingConfigured: XO,
                keepIframeSrcFn: pO,
                newlyAddedElement: wO,
                rootId: CO
              });
            case OO.TEXT_NODE:
              return function(OO, DO) {
                const {
                  needsMask: MO,
                  maskTextFn: TO,
                  rootId: SO
                } = DO, HO = jO.parentNode(OO), IO = HO && HO.tagName;
                let uO = jO.textContent(OO);
                const kO = "STYLE" === IO || void 0,
                  aO = "SCRIPT" === IO || void 0;
                if (kO && uO) {
                  try {
                    var QO;
                    if (OO.nextSibling || OO.previousSibling);
                    else if (nO(HO.sheet));
                    else if (null === (QO = HO.sheet) || void 0 === QO ? void 0 : QO.cssRules) {
                      const OO = LD(HO.sheet);
                      OO && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(OO) && (uO = OO)
                    }
                  } catch (DO) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${DO}`, OO)
                  }
                  uO = yD(uO, JD(DO.doc))
                }
                return aO && (uO = "SCRIPT_PLACEHOLDER"), !kO && !aO && uO && MO && (uO = TO ? TO(uO, jO.parentElement(OO)) : uO.replace(/[\S]/g, "*")), {
                  type: zO.Text,
                  textContent: uO || "",
                  isStyle: kO,
                  rootId: SO
                }
              }(OO, {
                doc: MO,
                needsMask: IO,
                maskTextFn: aO,
                rootId: CO
              });
            case OO.CDATA_SECTION_NODE:
              return {
                type: zO.CDATA, textContent: "", rootId: CO
              };
            case OO.COMMENT_NODE:
              return {
                type: zO.Comment, textContent: jO.textContent(OO) || "", rootId: CO
              };
            default:
              return !1
          }
        }(OO, {
          doc: MO,
          mirror: TO,
          blockClass: SO,
          blockSelector: HO,
          needsMask: WO,
          inlineStylesheet: aO,
          maskInputOptions: QO,
          maskTextFn: LO,
          maskInputFn: gO,
          maskAllElementAttributes: EO,
          maskAttributeFn: PO,
          dataURLOptions: XO,
          inlineImages: pO,
          recordCanvas: wO,
          canvasMaskingConfigured: CO,
          keepIframeSrcFn: eO,
          newlyAddedElement: yO
        });
        if (!lO) return console.warn(OO, "not serialized"), null;
        let dO;
        dO = TO.hasNode(OO) ? TO.getId(OO) : function(OO, DO) {
          if (DO.comment && OO.type === zO.Comment) return !0;
          if (OO.type === zO.Element) {
            if (DO.script && ("script" === OO.tagName || "link" === OO.tagName && ("preload" === OO.attributes.rel && "script" === OO.attributes.as || "modulepreload" === OO.attributes.rel) || "link" === OO.tagName && "prefetch" === OO.attributes.rel && "string" == typeof OO.attributes.href && "js" === function(OO) {
                var DO;
                let MO;
                try {
                  MO = new URL(OO, window.location.href)
                } catch (OO) {
                  return null
                }
                const TO = MO.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (DO = null == TO ? void 0 : TO[1]) && void 0 !== DO ? DO : null
              }(OO.attributes.href))) return !0;
            if (DO.headFavicon && ("link" === OO.tagName && "shortcut icon" === OO.attributes.rel || "meta" === OO.tagName && (nD(OO.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === nD(OO.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(nD(OO.attributes.rel))))) return !0;
            if ("meta" === OO.tagName) {
              if (DO.headMetaDescKeywords && nD(OO.attributes.name).match(/^description|keywords$/)) return !0;
              if (DO.headMetaSocial && (nD(OO.attributes.property).match(/^(og|twitter|fb):/) || nD(OO.attributes.name).match(/^(og|twitter):/) || "pinterest" === nD(OO.attributes.name))) return !0;
              if (DO.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(nD(OO.attributes.name))) return !0;
              if (DO.headMetaHttpEquiv && void 0 !== OO.attributes["http-equiv"]) return !0;
              if (DO.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(nD(OO.attributes.name)) || nD(OO.attributes.property).match(/^article:/) || nD(OO.attributes.property).match(/^product:/))) return !0;
              if (DO.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(nD(OO.attributes.name))) return !0
            }
          }
          return !1
        }(lO, xO) || !fO && lO.type === zO.Text && !lO.isStyle && !lO.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : lD();
        const hO = Object.assign(lO, {
          id: dO
        });
        if (TO.add(OO, hO), -2 === dO) return null;
        ZO && ZO(OO);
        let rO = !kO;
        if (hO.type === zO.Element) {
          rO = rO && !hO.needBlock, delete hO.needBlock;
          const DO = jO.shadowRoot(OO);
          DO && uD(DO) && (hO.isShadowHost = !0)
        }
        if ((hO.type === zO.Document || hO.type === zO.Element) && rO) {
          xO.headWhitespace && hO.type === zO.Element && "head" === hO.tagName && (fO = !1);
          const DO = {
            doc: MO,
            mirror: TO,
            blockClass: SO,
            blockSelector: HO,
            needsMask: WO,
            maskTextClass: IO,
            maskTextSelector: uO,
            skipChild: kO,
            inlineStylesheet: aO,
            maskInputOptions: QO,
            maskTextFn: LO,
            maskInputFn: gO,
            maskAllElementAttributes: EO,
            maskAttributeFn: PO,
            slimDOMOptions: xO,
            dataURLOptions: XO,
            inlineImages: pO,
            recordCanvas: wO,
            canvasMaskingConfigured: CO,
            preserveWhiteSpace: fO,
            onSerialize: ZO,
            onIframeLoad: KO,
            iframeLoadTimeout: UO,
            onIframeListenerRegistered: sO,
            onStylesheetLoad: AO,
            stylesheetLoadTimeout: RO,
            keepIframeSrcFn: eO,
            depth: iO + 1,
            maxDepth: YO
          };
          if (hO.type === zO.Element && "textarea" === hO.tagName && void 0 !== hO.attributes.value);
          else
            for (const MO of Array.from(jO.childNodes(OO))) {
              const OO = MM(MO, DO);
              OO && hO.childNodes.push(OO)
            }
          let yO = null;
          if (HD(OO) && (yO = jO.shadowRoot(OO)))
            for (const OO of Array.from(jO.childNodes(yO))) {
              const MO = MM(OO, DO);
              MO && (uD(yO) && (MO.isShadow = !0), hO.childNodes.push(MO))
            }
        }
        const BO = jO.parentNode(OO);
        if (BO && ID(BO) && uD(BO) && (hO.isShadow = !0), hO.type === zO.Element && "iframe" === hO.tagName) {
          const DO = function(OO, DO, MO) {
            const TO = () => {},
              SO = OO.contentWindow;
            if (!SO) return TO;
            let HO;
            try {
              HO = SO.document.readyState
            } catch (OO) {
              return TO
            }
            const IO = () => DO();
            if ("complete" !== HO) {
              let TO = !1,
                SO = null;
              const HO = () => {
                  TO || (TO = !0, null !== SO && (clearTimeout(SO), SO = null), VD(OO, "load", uO), OO.addEventListener("load", IO), DO())
                },
                uO = () => HO();
              return SO = setTimeout(HO, MO), OO.addEventListener("load", uO), () => {
                null !== SO && (clearTimeout(SO), SO = null), TO ? VD(OO, "load", IO) : (TO = !0, VD(OO, "load", uO))
              }
            }
            const uO = "about:blank";
            let kO;
            try {
              kO = SO.location.href
            } catch (OO) {
              return TO
            }
            if (kO !== uO || OO.src === uO || "" === OO.src) {
              const MO = setTimeout(DO, 0);
              return OO.addEventListener("load", IO), () => {
                clearTimeout(MO), VD(OO, "load", IO)
              }
            }
            return OO.addEventListener("load", IO), () => {
              VD(OO, "load", IO)
            }
          }(OO, (() => {
            const DO = OO.contentDocument;
            if (DO && KO) {
              const MO = MM(DO, {
                doc: DO,
                mirror: TO,
                blockClass: SO,
                blockSelector: HO,
                needsMask: WO,
                maskTextClass: IO,
                maskTextSelector: uO,
                skipChild: !1,
                inlineStylesheet: aO,
                maskInputOptions: QO,
                maskTextFn: LO,
                maskInputFn: gO,
                maskAllElementAttributes: EO,
                maskAttributeFn: PO,
                slimDOMOptions: xO,
                dataURLOptions: XO,
                inlineImages: pO,
                recordCanvas: wO,
                canvasMaskingConfigured: CO,
                preserveWhiteSpace: fO,
                onSerialize: ZO,
                onIframeLoad: KO,
                iframeLoadTimeout: UO,
                onIframeListenerRegistered: sO,
                onStylesheetLoad: AO,
                stylesheetLoadTimeout: RO,
                keepIframeSrcFn: eO,
                depth: iO + 1,
                maxDepth: YO
              });
              MO && KO(OO, MO)
            }
          }), UO);
          null == sO || sO(OO, DO)
        }
        return hO.type === zO.Element && "link" === hO.tagName && tD(hO.attributes.rel) && function(DO, kO, zO) {
          if (bD.has(DO)) return;
          let sO;
          try {
            sO = DO.sheet
          } catch (OO) {
            return
          }
          if (sO) return;
          const jO = new AbortController;
          let yO = !1;
          const NO = () => {
              if (!yO) {
                yO = !0;
                try {
                  (() => {
                    if (AO) {
                      const DO = MM(OO, {
                        doc: MO,
                        mirror: TO,
                        blockClass: SO,
                        blockSelector: HO,
                        needsMask: WO,
                        maskTextClass: IO,
                        maskTextSelector: uO,
                        skipChild: !1,
                        inlineStylesheet: aO,
                        maskInputOptions: QO,
                        maskTextFn: LO,
                        maskInputFn: gO,
                        maskAllElementAttributes: EO,
                        maskAttributeFn: PO,
                        slimDOMOptions: xO,
                        dataURLOptions: XO,
                        inlineImages: pO,
                        recordCanvas: wO,
                        canvasMaskingConfigured: CO,
                        preserveWhiteSpace: fO,
                        onSerialize: ZO,
                        onIframeLoad: KO,
                        iframeLoadTimeout: UO,
                        onStylesheetLoad: AO,
                        stylesheetLoadTimeout: RO,
                        keepIframeSrcFn: eO,
                        depth: iO,
                        maxDepth: YO
                      });
                      DO && AO(OO, DO)
                    }
                  })()
                } finally {
                  bD.delete(DO), jO.abort()
                }
              }
            },
            lO = setTimeout(NO, zO);
          jO.signal.addEventListener("abort", (() => clearTimeout(lO)), {
            once: !0
          }), DO.addEventListener("load", NO, {
            signal: jO.signal,
            once: !0
          }), bD.set(DO, jO)
        }(OO, 0, RO), hO
      }

      function TM(OO) {
        return !0 === OO || "all" === OO ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === OO,
          headMetaDescKeywords: "all" === OO,
          headTitleMutations: "all" === OO
        } : !1 === OO ? {} : OO
      }
      var SM = class OO {
        constructor() {
          SD(this, "parentElement", null), SD(this, "parentNode", null), SD(this, "ownerDocument", void 0), SD(this, "firstChild", null), SD(this, "lastChild", null), SD(this, "previousSibling", null), SD(this, "nextSibling", null), SD(this, "ELEMENT_NODE", 1), SD(this, "TEXT_NODE", 3), SD(this, "nodeType", void 0), SD(this, "nodeName", void 0), SD(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const OO = [];
          let DO = this.firstChild;
          for (; DO;) OO.push(DO), DO = DO.nextSibling;
          return OO
        }
        contains(DO) {
          if (!(DO instanceof OO)) return !1;
          if (DO.ownerDocument !== this.ownerDocument) return !1;
          if (DO === this) return !0;
          for (; DO.parentNode;) {
            if (DO.parentNode === this) return !0;
            DO = DO.parentNode
          }
          return !1
        }
        appendChild(OO) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(OO, DO) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(OO) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function HM(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const TO = {
          capture: !0,
          passive: !0
        };
        return MO.addEventListener(OO, DO, TO), () => IM(MO, OO, DO, TO)
      }

      function IM(OO, DO, MO, TO) {
        uM((() => {
          const SO = OO.removeEventListener;
          "function" == typeof SO && (void 0 !== TO ? SO.call(OO, DO, MO, TO) : SO.call(OO, DO, MO))
        }))
      }

      function uM(OO) {
        try {
          OO()
        } catch (OO) {
          if (!(OO instanceof DOMException && "SecurityError" === OO.name)) throw OO
        }
      }

      function kM(OO) {
        OO.forEach((OO => {
          if ("function" == typeof OO) try {
            OO()
          } catch (OO) {}
        }))
      }
      var aM = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        QM = {
          map: {},
          getId: () => (console.warn(aM), -1),
          fW: () => (console.warn(aM), null),
          removeNodeFromMap() {
            console.warn(aM)
          },
          has: () => (console.warn(aM), !1),
          reset() {
            console.warn(aM)
          }
        };

      function LM(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          TO = null,
          SO = 0;
        return function() {
          for (var HO = arguments.length, IO = new Array(HO), uO = 0; uO < HO; uO++) IO[uO] = arguments[uO];
          const kO = Date.now();
          SO || !1 !== MO.leading || (SO = kO);
          const aO = DO - (kO - SO),
            QO = this;
          0 >= aO || aO > DO ? (TO && (clearTimeout(TO), TO = null), SO = kO, OO.apply(QO, IO)) : TO || !1 === MO.trailing || (TO = setTimeout((() => {
            SO = !1 === MO.leading ? 0 : Date.now(), TO = null, OO.apply(QO, IO)
          }), aO))
        }
      }

      function gM(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const HO = SO.Object.getOwnPropertyDescriptor(OO, DO),
          IO = () => gM(OO, DO, HO || {}, !0);
        if (TO) return SO.Object.defineProperty(OO, DO, MO), IO;
        const uO = function(OO) {
          let DO = "function" == typeof OO.setTimeout ? OO.setTimeout : void 0;
          try {
            var MO, TO;
            const SO = null === (MO = OO.Zone) || void 0 === MO || null === (TO = MO.__symbol__) || void 0 === TO ? void 0 : TO.call(MO, "setTimeout"),
              HO = SO ? OO[SO] : void 0;
            "function" == typeof HO && (DO = HO)
          } catch (OO) {}
          if (!DO) return () => {};
          const SO = DO;
          return DO => {
            try {
              SO.call(OO, DO, 0)
            } catch (OO) {}
          }
        }(SO);
        return SO.Object.defineProperty(OO, DO, {
          set(OO) {
            if (uO((() => {
                try {
                  MO.set.call(this, OO)
                } catch (OO) {}
              })), HO && HO.set) {
              if (HO.get) try {
                HO.get.call(this)
              } catch (OO) {
                return
              }
              HO.set.call(this, OO)
            }
          }
        }), IO
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (QM = new Proxy(QM, {
        get: (OO, DO, MO) => ("map" === DO && console.warn(aM), Reflect.get(OO, DO, MO))
      }));
      var zM = Date.now;

      function EM(OO) {
        var DO, MO, TO, SO;
        const HO = OO.document;
        return {
          left: HO.scrollingElement ? HO.scrollingElement.scrollLeft : void 0 !== OO.pageXOffset ? OO.pageXOffset : HO.documentElement.scrollLeft || (null == HO ? void 0 : HO.body) && (null === (DO = jO.parentElement(HO.body)) || void 0 === DO ? void 0 : DO.scrollLeft) || (null == HO || null === (MO = HO.body) || void 0 === MO ? void 0 : MO.scrollLeft) || 0,
          top: HO.scrollingElement ? HO.scrollingElement.scrollTop : void 0 !== OO.pageYOffset ? OO.pageYOffset : (null == HO ? void 0 : HO.documentElement.scrollTop) || (null == HO ? void 0 : HO.body) && (null === (TO = jO.parentElement(HO.body)) || void 0 === TO ? void 0 : TO.scrollTop) || (null == HO || null === (SO = HO.body) || void 0 === SO ? void 0 : SO.scrollTop) || 0
        }
      }

      function PM() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function xM() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function XM(OO) {
        return OO ? OO.nodeType === OO.ELEMENT_NODE ? OO : jO.parentElement(OO) : null
      }

      function pM(OO, DO, MO, TO) {
        if (!OO) return !1;
        const SO = XM(OO);
        if (!SO) return !1;
        try {
          if ("string" == typeof DO) {
            if (SO.classList.contains(DO)) return !0;
            if (TO && null !== SO.closest("." + DO)) return !0
          } else if (oD(SO, DO, TO)) return !0
        } catch (OO) {}
        if (MO) {
          if (SO.matches(MO)) return !0;
          if (TO && null !== SO.closest(MO)) return !0
        }
        return !1
      }

      function wM(OO, DO, MO) {
        return !("TITLE" !== OO.tagName || !MO.headTitleMutations) || -2 === DO.getId(OO)
      }

      function CM(OO, DO) {
        if (ID(OO)) return !1;
        const MO = DO.getId(OO);
        if (!DO.has(MO)) return !0;
        const TO = jO.parentNode(OO);
        return (!TO || TO.nodeType !== OO.DOCUMENT_NODE) && (!TO || CM(TO, DO))
      }

      function ZM(OO) {
        return Boolean(OO.changedTouches)
      }

      function KM(OO, DO) {
        return Boolean("IFRAME" === OO.nodeName && DO.getMeta(OO))
      }

      function UM(OO, DO) {
        return Boolean("LINK" === OO.nodeName && OO.nodeType === OO.ELEMENT_NODE && OO.getAttribute && "stylesheet" === OO.getAttribute("rel") && DO.getMeta(OO))
      }

      function sM(OO) {
        return !!OO && (OO instanceof SM && "shadowRoot" in OO ? Boolean(OO.shadowRoot) : Boolean(jO.shadowRoot(OO)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (zM = () => (new Date).getTime());
      var AM = class {
        constructor() {
          SD(this, "id", 1), SD(this, "styleIDMap", new WeakMap), SD(this, "idStyleMap", new Map)
        }
        getId(OO) {
          var DO;
          return null !== (DO = this.styleIDMap.get(OO)) && void 0 !== DO ? DO : -1
        }
        has(OO) {
          return this.styleIDMap.has(OO)
        }
        add(OO, DO) {
          if (this.has(OO)) return this.getId(OO);
          let MO;
          return MO = void 0 === DO ? this.id++ : DO, this.styleIDMap.set(OO, MO), this.idStyleMap.set(MO, OO), MO
        }
        getStyle(OO) {
          return this.idStyleMap.get(OO) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function RM(OO) {
        var DO;
        let MO = null;
        return "getRootNode" in OO && (null === (DO = jO.getRootNode(OO)) || void 0 === DO ? void 0 : DO.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && jO.host(jO.getRootNode(OO)) && (MO = jO.host(jO.getRootNode(OO))), MO
      }

      function jM(OO) {
        const DO = OO.ownerDocument;
        if (!DO) return !1;
        if (jO.contains(DO, OO)) return !0;
        const MO = jO.isConnected(OO);
        return "boolean" == typeof MO ? MO : function(OO) {
          const DO = OO.ownerDocument;
          if (!DO) return !1;
          const MO = function(OO) {
            let DO, MO = OO;
            for (; DO = RM(MO);) MO = DO;
            return MO
          }(OO);
          return jO.contains(DO, MO)
        }(OO)
      }

      function eM(OO) {
        return "__ln" in OO
      }
      var yM, iM = class {
          constructor() {
            SD(this, "length", 0), SD(this, "head", null), SD(this, "tail", null)
          }
          get(OO) {
            if (OO >= this.length) throw new Error("Position outside of list range");
            let DO = this.head;
            for (let MO = 0; OO > MO; MO++) DO = (null == DO ? void 0 : DO.next) || null;
            return DO
          }
          addNode(OO) {
            const DO = {
              value: OO,
              previous: null,
              next: null
            };
            if (OO.__ln = DO, OO.previousSibling && eM(OO.previousSibling)) {
              const MO = OO.previousSibling.__ln.next;
              DO.next = MO, DO.previous = OO.previousSibling.__ln, OO.previousSibling.__ln.next = DO, MO && (MO.previous = DO)
            } else if (OO.nextSibling && eM(OO.nextSibling) && OO.nextSibling.__ln.previous) {
              const MO = OO.nextSibling.__ln.previous;
              DO.previous = MO, DO.next = OO.nextSibling.__ln, OO.nextSibling.__ln.previous = DO, MO && (MO.next = DO)
            } else this.head && (this.head.previous = DO), DO.next = this.head, this.head = DO;
            null === DO.next && (this.tail = DO), this.length++
          }
          removeNode(OO) {
            const DO = OO.__ln;
            this.head && (DO.previous ? (DO.previous.next = DO.next, DO.next ? DO.next.previous = DO.previous : this.tail = DO.previous) : (this.head = DO.next, this.head ? this.head.previous = null : this.tail = null), OO.__ln && delete OO.__ln, this.length--)
          }
        },
        YM = (OO, DO) => `${OO}@${DO}`,
        WM = class {
          constructor() {
            SD(this, "frozen", !1), SD(this, "locked", !1), SD(this, "texts", []), SD(this, "attributes", []), SD(this, "attributeMap", new WeakMap), SD(this, "generatedAttributes", new WeakMap), SD(this, "removes", []), SD(this, "mapRemoves", new Set), SD(this, "movedMap", {}), SD(this, "addedSet", new Set), SD(this, "movedSet", new Set), SD(this, "droppedSet", new Set), SD(this, "removesSubTreeCache", new Set), SD(this, "mutationCb", void 0), SD(this, "blockClass", void 0), SD(this, "blockSelector", void 0), SD(this, "maskTextClass", void 0), SD(this, "maskTextSelector", void 0), SD(this, "inlineStylesheet", void 0), SD(this, "maskInputOptions", void 0), SD(this, "maskTextFn", void 0), SD(this, "maskInputFn", void 0), SD(this, "maskAllElementAttributes", void 0), SD(this, "maskAttributeFn", void 0), SD(this, "keepIframeSrcFn", void 0), SD(this, "recordCanvas", void 0), SD(this, "canvasMaskingConfigured", void 0), SD(this, "inlineImages", void 0), SD(this, "slimDOMOptions", void 0), SD(this, "dataURLOptions", void 0), SD(this, "doc", void 0), SD(this, "mirror", void 0), SD(this, "iframeManager", void 0), SD(this, "stylesheetManager", void 0), SD(this, "shadowDomManager", void 0), SD(this, "canvasManager", void 0), SD(this, "processedNodeManager", void 0), SD(this, "unattachedDoc", void 0), SD(this, "canvasManagerReleased", !1), SD(this, "processMutations", (OO => {
              OO.forEach(this.processMutation), this.emit()
            })), SD(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const OO = eO(),
                DO = WO();
              try {
                this.processBufferedMutations()
              } finally {
                MO = eO() - OO, TO = DO, NO > 0 || fO(MO, null != TO ? TO : yO) || MO > mO.slowestBatchMs && (mO.slowestBatchMs = MO)
              }
              var MO, TO
            })), SD(this, "processBufferedMutations", (() => {
              const OO = [],
                DO = new Set,
                MO = new iM,
                TO = OO => {
                  let DO = OO,
                    MO = -2;
                  for (; - 2 === MO;) DO = DO && DO.nextSibling, MO = DO && this.mirror.getId(DO);
                  return MO
                };
              let SO;
              const HO = HO => {
                var IO;
                const uO = jO.parentNode(HO);
                if (!uO || !jM(HO) || "TEXTAREA" === uO.tagName) return;
                if (this.isBlockedAtEmission(uO)) return;
                const kO = ID(uO) ? this.mirror.getId(RM(HO)) : this.mirror.getId(uO),
                  aO = TO(HO);
                if (-1 === kO || -1 === aO) return MO.addNode(HO);
                null !== (IO = SO) && void 0 !== IO || (SO = {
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
                  onSerialize: OO => {
                    KM(OO, this.mirror) && this.iframeManager.addIframe(OO), UM(OO, this.mirror) && this.stylesheetManager.trackLinkElement(OO), sM(OO) && !pM(OO, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(jO.shadowRoot(OO), this.doc)
                  },
                  onIframeLoad: (OO, DO) => {
                    this.iframeManager.attachIframe(OO, DO), this.shadowDomManager.observeAttachShadow(OO)
                  },
                  onIframeListenerRegistered: (OO, DO) => {
                    this.iframeManager.registerLoadListenerDisposer(OO, DO)
                  },
                  onStylesheetLoad: (OO, DO) => {
                    this.stylesheetManager.attachLinkElement(OO, DO)
                  }
                });
                const QO = MM(HO, SO);
                QO && (OO.push({
                  parentId: kO,
                  nextId: aO,
                  node: QO
                }), DO.add(QO.id))
              };
              for (const kO of this.mapRemoves) this.mapRemoves.delete(kO), this.mirror.removeNodeFromMap(kO);
              for (const kO of this.movedSet) NM(this.removesSubTreeCache, kO) && !this.movedSet.has(jO.parentNode(kO)) || HO(kO);
              for (const kO of this.addedSet) lM(this.droppedSet, kO) || NM(this.removesSubTreeCache, kO) ? lM(this.movedSet, kO) ? HO(kO) : this.droppedSet.add(kO) : HO(kO);
              let IO = null;
              for (; MO.length;) {
                let OO = null;
                if (IO) {
                  const DO = this.mirror.getId(jO.parentNode(IO.value)),
                    MO = TO(IO.value); - 1 !== DO && -1 !== MO && (OO = IO)
                }
                if (!OO) {
                  let DO = MO.tail;
                  for (; DO;) {
                    const MO = DO;
                    if (DO = DO.previous, MO) {
                      const DO = this.mirror.getId(jO.parentNode(MO.value));
                      if (-1 === TO(MO.value)) continue;
                      if (-1 !== DO) {
                        OO = MO;
                        break
                      } {
                        const DO = jO.parentNode(MO.value);
                        if (DO && DO.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const TO = jO.host(DO);
                          if (-1 !== this.mirror.getId(TO)) {
                            OO = MO;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!OO) {
                  for (; MO.head;) MO.removeNode(MO.head.value);
                  break
                }
                IO = OO.previous, MO.removeNode(OO.value), HO(OO.value)
              }
              const uO = {
                texts: this.texts.filter((OO => !this.isBlockedAtEmission(OO.node))).map((OO => {
                  const DO = OO.node,
                    MO = jO.parentNode(DO);
                  return MO && "TEXTAREA" === MO.tagName && this.genTextAreaValueMutation(MO), {
                    id: this.mirror.getId(DO),
                    value: OO.value
                  }
                })).filter((OO => !DO.has(OO.id))).filter((OO => this.mirror.has(OO.id))),
                attributes: this.attributes.filter((OO => !this.isBlockedAtEmission(OO.node))).map((OO => {
                  const {
                    attributes: DO
                  } = OO;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof DO.style) {
                    const MO = JSON.stringify(OO.styleDiff),
                      TO = JSON.stringify(OO._unchangedStyles);
                    DO.style.length > MO.length && (MO + TO).split("var(").length === DO.style.split("var(").length && (DO.style = OO.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [TO, SO] of Object.entries(DO))
                      if ("string" == typeof SO || null === SO) {
                        var MO;
                        DO[TO] = KD({
                          element: OO.node,
                          name: TO,
                          value: SO,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (MO = this.generatedAttributes.get(OO.node)) || void 0 === MO ? void 0 : MO.has(TO)
                        })
                      } return {
                    id: this.mirror.getId(OO.node),
                    attributes: DO
                  }
                })).filter((OO => !DO.has(OO.id))).filter((OO => this.mirror.has(OO.id))),
                removes: this.removes,
                adds: OO
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (uO.texts.length || uO.attributes.length || uO.removes.length || uO.adds.length) && this.mutationCb(uO)
            })), SD(this, "bufferBelongsToIframe", (OO => this.doc === OO.contentDocument)), SD(this, "genTextAreaValueMutation", (OO => {
              let DO = this.attributeMap.get(OO);
              DO || (DO = {
                node: OO,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(DO), this.attributeMap.set(OO, DO));
              const MO = Array.from(jO.childNodes(OO), (OO => jO.textContent(OO) || "")).join("");
              DO.attributes.value = wD({
                element: OO,
                maskInputOptions: this.maskInputOptions,
                tagName: OO.tagName,
                type: sD(OO),
                value: MO,
                maskInputFn: this.maskInputFn
              })
            })), SD(this, "processMutation", (OO => {
              if (!wM(OO.target, this.mirror, this.slimDOMOptions)) switch (OO.type) {
                case "characterData": {
                  const DO = jO.textContent(OO.target);
                  pM(OO.target, this.blockClass, this.blockSelector, !1) || DO === OO.oldValue || this.texts.push({
                    value: vD(OO.target, this.maskTextClass, this.maskTextSelector, !0) && DO ? this.maskTextFn ? this.maskTextFn(DO, XM(OO.target)) : DO.replace(/[\S]/g, "*") : DO,
                    node: OO.target
                  });
                  break
                }
                case "attributes": {
                  var DO;
                  const TO = OO.target,
                    SO = CD(TO.tagName),
                    HO = OO.attributeName,
                    IO = null !== (DO = OO.attributeNamespace) && void 0 !== DO ? DO : null;
                  let uO = function(OO, DO, MO) {
                      if (!MO) return DO;
                      const TO = OO.getAttributeNodeNS(MO, DO);
                      if (TO) return TO.name;
                      if ("http://www.w3.org/1999/xlink" === MO) return `xlink:${DO}`;
                      if ("http://www.w3.org/XML/1998/namespace" === MO) return `xml:${DO}`;
                      if ("http://www.w3.org/2000/xmlns/" === MO) return "xmlns" === DO ? DO : `xmlns:${DO}`;
                      const SO = OO.lookupPrefix(MO);
                      return SO ? `${SO}:${DO}` : DO
                    }(TO, HO, IO),
                    kO = IO ? TO.getAttributeNS(IO, HO) : OO.target.getAttribute(HO);
                  if ("value" === uO) {
                    const OO = TO,
                      DO = sD(OO);
                    kO = wD({
                      element: OO,
                      maskInputOptions: this.maskInputOptions,
                      tagName: TO.tagName,
                      type: DO,
                      value: kO,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (pM(OO.target, this.blockClass, this.blockSelector, !1) || kO === OO.oldValue) return;
                  let aO = this.attributeMap.get(OO.target);
                  const QO = "iframe" === SO && "src" === uO;
                  if (QO && !this.keepIframeSrcFn(kO) && TO.contentDocument) return;
                  if ("type" === uO && "input" === SO && "password" === (OO.oldValue || "").toLowerCase() && TO.setAttribute("data-rr-is-password", "true"), !FD(SO, uO)) {
                    var MO;
                    aO || (aO = {
                      node: OO.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(aO), this.attributeMap.set(OO.target, aO));
                    const DO = mD(this.doc, SO, CD(uO), kO, TO, this.dataURLOptions);
                    if (QO && !this.keepIframeSrcFn(kO) && (uO = "rr_src"), aO.attributes[uO] = DO, null === (MO = this.generatedAttributes.get(OO.target)) || void 0 === MO || MO.delete(uO), "style" === uO) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (OO) {
                        this.unattachedDoc = this.doc
                      }
                      const DO = this.unattachedDoc.createElement("span"),
                        MO = TO.style;
                      OO.oldValue && (DO.style.cssText = OO.oldValue);
                      for (const OO of Array.from(MO)) {
                        const TO = MO.getPropertyValue(OO),
                          SO = MO.getPropertyPriority(OO);
                        TO !== DO.style.getPropertyValue(OO) || SO !== DO.style.getPropertyPriority(OO) ? aO.styleDiff[OO] = "" === SO ? TO : [TO, SO] : aO._unchangedStyles[OO] = [TO, SO]
                      }
                      for (const OO of Array.from(DO.style)) "" === MO.getPropertyValue(OO) && (aO.styleDiff[OO] = !1)
                    } else if ("open" === uO && "dialog" === SO) {
                      aO.attributes.rr_open_mode = TO.matches("dialog:modal") ? "modal" : "non-modal";
                      let DO = this.generatedAttributes.get(OO.target);
                      DO || (DO = new Set, this.generatedAttributes.set(OO.target, DO)), DO.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (pM(OO.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === OO.target.tagName) return void this.genTextAreaValueMutation(OO.target);
                  OO.addedNodes.forEach((DO => this.genAdds(DO, OO.target))), OO.removedNodes.forEach((DO => {
                    const MO = this.mirror.getId(DO),
                      TO = ID(OO.target) ? this.mirror.getId(jO.host(OO.target)) : this.mirror.getId(OO.target);
                    pM(OO.target, this.blockClass, this.blockSelector, !1) || wM(DO, this.mirror, this.slimDOMOptions) || ! function(OO, DO) {
                      return -1 !== DO.getId(OO)
                    }(DO, this.mirror) || (this.addedSet.has(DO) ? (fM(this.addedSet, DO), this.droppedSet.add(DO)) : this.addedSet.has(OO.target) && -1 === MO || CM(OO.target, this.mirror) || (this.movedSet.has(DO) && this.movedMap[YM(MO, TO)] ? fM(this.movedSet, DO) : (this.removes.push({
                      parentId: TO,
                      id: MO,
                      isShadow: !(!ID(OO.target) || !uD(OO.target)) || void 0
                    }), function(OO, DO) {
                      const MO = [OO];
                      for (; MO.length;) {
                        const OO = MO.pop();
                        DO.has(OO) || (DO.add(OO), jO.childNodes(OO).forEach((OO => MO.push(OO))))
                      }
                    }(DO, this.removesSubTreeCache))), this.mapRemoves.add(DO))
                  }))
              }
            })), SD(this, "genAdds", ((OO, DO) => {
              if (!this.processedNodeManager.inOtherBuffer(OO, this)) {
                if (this.addedSet.has(OO)) return this.addedSet.delete(OO), void this.addedSet.add(OO);
                if (!this.movedSet.has(OO)) {
                  if (this.mirror.hasNode(OO)) {
                    if (wM(OO, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(OO);
                    let MO = null;
                    DO && this.mirror.hasNode(DO) && (MO = this.mirror.getId(DO)), MO && -1 !== MO && (this.movedMap[YM(this.mirror.getId(OO), MO)] = !0)
                  } else this.addedSet.add(OO), this.droppedSet.delete(OO);
                  if (!pM(OO, this.blockClass, this.blockSelector, !1)) {
                    if (OO.nodeType === OO.TEXT_NODE) return;
                    const DO = jO.childNodes(OO);
                    for (let OO = 0, MO = DO.length; MO > OO; OO++) {
                      const MO = DO[OO];
                      MO && this.genAdds(MO)
                    }
                    if (sM(OO)) {
                      const DO = jO.childNodes(jO.shadowRoot(OO));
                      for (let MO = 0, TO = DO.length; TO > MO; MO++) {
                        const TO = DO[MO];
                        TO && (this.processedNodeManager.add(TO, this), this.genAdds(TO, OO))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(OO) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((DO => {
              this[DO] = OO[DO]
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
            for (const OO of this.mapRemoves) this.mapRemoves.delete(OO), this.mirror.removeNodeFromMap(OO)
          }
          isBlockedAtEmission(OO) {
            const DO = this.blockClass,
              MO = DO && "string" != typeof DO && (DO.global || DO.sticky) ? new RegExp(DO) : null;
            for (; OO;) {
              if (MO && (MO.lastIndex = 0), pM(OO, MO || DO, this.blockSelector, !0)) return !0;
              const TO = "getRootNode" in OO ? jO.getRootNode(OO) : null;
              OO = (null == TO ? void 0 : TO.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? jO.host(TO) : null
            }
            return !1
          }
        };

      function fM(OO, DO) {
        const MO = [DO];
        for (; MO.length;) {
          const DO = MO.pop();
          if (OO.delete(DO), DO.nodeType === DO.TEXT_NODE) continue;
          const TO = jO.childNodes(DO);
          for (let OO = 0, SO = TO.length; SO > OO; OO++) {
            const DO = TO[OO];
            DO && MO.push(DO)
          }
        }
      }

      function NM(OO, DO, MO) {
        return 0 !== OO.size && function(OO, DO) {
          const MO = jO.parentNode(DO);
          return !!MO && OO.has(MO)
        }(OO, DO)
      }

      function lM(OO, DO) {
        if (0 === OO.size) return !1;
        let MO = jO.parentNode(DO);
        for (; MO;) {
          if (OO.has(MO)) return !0;
          MO = jO.parentNode(MO)
        }
        return !1
      }
      var dM = function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return yM ? function() {
            try {
              return OO(...arguments)
            } catch (OO) {
              if (yM && !0 === yM(OO, DO)) return;
              throw OO
            }
          } : OO
        },
        qM = [];

      function hM(OO) {
        try {
          if ("composedPath" in OO) {
            const DO = OO.composedPath();
            if (DO.length) return DO[0]
          } else if ("path" in OO && OO.path.length) return OO.path[0]
        } catch (OO) {}
        return OO && OO.target
      }

      function rM(OO, DO) {
        const MO = new WM;
        let TO;
        MO.init(OO);
        try {
          TO = new(AO())(dM(MO.processMutations.bind(MO)));
          const SO = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return OO.attributeFilter && OO.attributeFilter.length > 0 && (SO.attributeFilter = OO.attributeFilter), TO.observe(DO, SO), qM.push(MO), {
            observer: TO,
            buffer: MO
          }
        } catch (OO) {
          try {
            null == TO || TO.disconnect(), MO.destroy(), MO.reset()
          } catch (OO) {}
          throw OO
        }
      }

      function cM(OO) {
        let {
          scrollCb: DO,
          doc: MO,
          mirror: TO,
          blockClass: SO,
          blockSelector: HO,
          sampling: IO
        } = OO;
        const uO = new Map,
          kO = OO => {
            const IO = hM(OO);
            if (!IO || pM(IO, SO, HO, !0)) return;
            const kO = TO.getId(IO);
            let aO, QO;
            if (IO === MO && MO.defaultView) {
              const OO = EM(MO.defaultView);
              aO = OO.left, QO = OO.top
            } else aO = IO.scrollLeft, QO = IO.scrollTop;
            const LO = `${aO},${QO}`;
            uO.get(kO) !== LO && (uO.set(kO, LO), DO({
              id: kO,
              x: aO,
              y: QO
            }))
          },
          aO = [HM("scroll", dM(LM(dM((OO => kO(OO))), IO.scroll || 100)), MO)];
        return "onscrollend" in MO && aO.push(HM("scrollend", dM(kO), MO)), () => aO.forEach((OO => OO()))
      }

      function JM(OO, DO) {
        for (let MO = qM.length - 1; MO >= 0; MO--) {
          const TO = qM[MO];
          if (!TO) continue;
          let SO = TO.bufferBelongsToIframe(OO);
          !SO && DO && DO.has(TO.bufferDoc()) && (SO = !0), SO && (TO.reset(), qM.splice(MO, 1))
        }
      }
      var BM = ["INPUT", "TEXTAREA", "SELECT"],
        mM = new WeakMap;

      function FM(OO) {
        return function OO(DO, MO) {
          if (bM("CSSGroupingRule") && DO.parentRule instanceof CSSGroupingRule || bM("CSSMediaRule") && DO.parentRule instanceof CSSMediaRule || bM("CSSSupportsRule") && DO.parentRule instanceof CSSSupportsRule || bM("CSSConditionRule") && DO.parentRule instanceof CSSConditionRule) {
            const TO = Array.from(DO.parentRule.cssRules).indexOf(DO);
            return MO.unshift(TO), OO(DO.parentRule, MO)
          }
          if (DO.parentStyleSheet) {
            const OO = Array.from(DO.parentStyleSheet.cssRules).indexOf(DO);
            MO.unshift(OO)
          }
          return MO
        }(OO, [])
      }

      function tM(OO, DO, MO) {
        let TO, SO;
        return OO ? (OO.ownerNode ? TO = DO.getId(OO.ownerNode) : SO = MO.getId(OO), {
          styleId: SO,
          id: TO
        }) : {}
      }

      function oM(OO, DO) {
        let {
          mirror: MO,
          stylesheetManager: TO
        } = OO;
        var SO, HO;
        let IO = null;
        IO = MO.getId("#document" === DO.nodeName ? DO : jO.host(DO));
        const uO = "#document" === DO.nodeName ? null === (SO = DO.defaultView) || void 0 === SO ? void 0 : SO.Document : null === (HO = DO.ownerDocument) || void 0 === HO || null === (HO = HO.defaultView) || void 0 === HO ? void 0 : HO.ShadowRoot,
          kO = (null == uO ? void 0 : uO.prototype) ? Object.getOwnPropertyDescriptor(null == uO ? void 0 : uO.prototype, "adoptedStyleSheets") : void 0;
        return null !== IO && -1 !== IO && uO && kO ? (Object.defineProperty(DO, "adoptedStyleSheets", {
          configurable: kO.configurable,
          enumerable: kO.enumerable,
          get() {
            var OO;
            return null === (OO = kO.get) || void 0 === OO ? void 0 : OO.call(this)
          },
          set(OO) {
            let DO;
            try {
              var MO;
              DO = null === (MO = kO.set) || void 0 === MO ? void 0 : MO.call(this, OO)
            } catch (OO) {
              if (OO && "object" == typeof OO && "NotAllowedError" === OO.name) return;
              throw OO
            }
            if (null !== IO && -1 !== IO) try {
              TO.adoptStyleSheets(OO, IO)
            } catch (OO) {}
            return DO
          }
        }), dM((() => {
          Object.defineProperty(DO, "adoptedStyleSheets", {
            configurable: kO.configurable,
            enumerable: kO.enumerable,
            get: kO.get,
            set: kO.set
          })
        }))) : () => {}
      }
      var vM = new Set;

      function VM(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const MO = OO.doc.defaultView;
        if (!MO) return () => {};
        let SO, HO;
        ! function(OO, DO) {
          const {
            mutationCb: MO,
            mousemoveCb: TO,
            mouseInteractionCb: SO,
            scrollCb: HO,
            viewportResizeCb: IO,
            inputCb: uO,
            mediaInteractionCb: kO,
            styleSheetRuleCb: aO,
            styleDeclarationCb: QO,
            canvasMutationCb: LO,
            fontCb: gO,
            selectionCb: zO,
            customElementCb: EO
          } = OO;
          OO.mutationCb = function() {
            DO.mutation && DO.mutation(...arguments), MO(...arguments)
          }, OO.mousemoveCb = function() {
            DO.mousemove && DO.mousemove(...arguments), TO(...arguments)
          }, OO.mouseInteractionCb = function() {
            DO.mouseInteraction && DO.mouseInteraction(...arguments), SO(...arguments)
          }, OO.scrollCb = function() {
            DO.scroll && DO.scroll(...arguments), HO(...arguments)
          }, OO.viewportResizeCb = function() {
            DO.viewportResize && DO.viewportResize(...arguments), IO(...arguments)
          }, OO.inputCb = function() {
            DO.input && DO.input(...arguments), uO(...arguments)
          }, OO.mediaInteractionCb = function() {
            DO.mediaInteaction && DO.mediaInteaction(...arguments), kO(...arguments)
          }, OO.styleSheetRuleCb = function() {
            DO.styleSheetRule && DO.styleSheetRule(...arguments), aO(...arguments)
          }, OO.styleDeclarationCb = function() {
            DO.styleDeclaration && DO.styleDeclaration(...arguments), QO(...arguments)
          }, OO.canvasMutationCb = function() {
            DO.canvasMutation && DO.canvasMutation(...arguments), LO(...arguments)
          }, OO.fontCb = function() {
            DO.font && DO.font(...arguments), gO(...arguments)
          }, OO.selectionCb = function() {
            DO.selection && DO.selection(...arguments), zO(...arguments)
          }, OO.customElementCb = function() {
            DO.customElement && DO.customElement(...arguments), EO(...arguments)
          }
        }(OO, DO);
        const IO = [],
          uO = dM((() => {
            try {
              if (HO) try {
                HO.destroy(), HO.reset()
              } finally {
                const OO = qM.indexOf(HO); - 1 !== OO && qM.splice(OO, 1)
              }
              OO.shadowDomManager.resetForDoc(OO.doc), null == SO || SO.disconnect()
            } finally {
              kM(IO)
            }
          })),
          LO = (OO, DO) => {
            const MO = dM((() => {
              try {
                return DO()
              } catch (DO) {
                throw vM.add(OO), DO
              }
            }))();
            "function" == typeof MO && IO.push(MO)
          };
        try {
          if (OO.recordDOM && LO("mutation", (() => {
              const DO = rM(OO, OO.doc);
              SO = DO.observer, HO = DO.buffer
            })), LO("move", (() => function(OO) {
              let {
                mousemoveCb: DO,
                sampling: MO,
                doc: TO,
                mirror: SO
              } = OO;
              if (!1 === MO.mousemove) return () => {};
              const HO = "number" == typeof MO.mousemove ? MO.mousemove : 50,
                IO = "number" == typeof MO.mousemoveCallback ? MO.mousemoveCallback : 500;
              let uO, aO = [];
              const QO = LM(dM((OO => {
                  const MO = Date.now() - uO;
                  DO(aO.map((OO => (OO.timeOffset -= MO, OO))), OO), aO = [], uO = null
                })), IO),
                LO = dM(LM(dM((OO => {
                  const DO = hM(OO),
                    {
                      clientX: MO,
                      clientY: TO
                    } = ZM(OO) ? OO.changedTouches[0] : OO;
                  uO || (uO = zM()), aO.push({
                    x: MO,
                    y: TO,
                    id: SO.getId(DO),
                    timeOffset: zM() - uO
                  }), QO("undefined" != typeof DragEvent && OO instanceof DragEvent ? kO.Drag : OO instanceof MouseEvent ? kO.MouseMove : kO.TouchMove)
                })), HO, {
                  trailing: !1
                })),
                gO = [HM("mousemove", LO, TO), HM("touchmove", LO, TO), HM("drag", LO, TO)];
              return dM((() => {
                gO.forEach((OO => OO()))
              }))
            }(OO))), LO("mouseInteraction", (() => function(OO) {
              let {
                mouseInteractionCb: DO,
                doc: MO,
                mirror: SO,
                blockClass: HO,
                blockSelector: IO,
                sampling: uO
              } = OO;
              if (!1 === uO.mouseInteraction) return () => {};
              const kO = !0 === uO.mouseInteraction || void 0 === uO.mouseInteraction ? {} : uO.mouseInteraction,
                LO = [];
              let gO = null;
              return Object.keys(aO).filter((OO => Number.isNaN(Number(OO)) && !OO.endsWith("_Departed") && !1 !== kO[OO])).forEach((OO => {
                let uO = CD(OO);
                const kO = (OO => MO => {
                  const uO = hM(MO);
                  if (pM(uO, HO, IO, !0)) return;
                  let kO = null,
                    LO = OO;
                  if ("pointerType" in MO) {
                    switch (MO.pointerType) {
                      case "mouse":
                        kO = QO.Mouse;
                        break;
                      case "touch":
                        kO = QO.Touch;
                        break;
                      case "pen":
                        kO = QO.Pen
                    }
                    kO === QO.Touch && (aO[OO] === aO.MouseDown ? LO = "TouchStart" : aO[OO] === aO.MouseUp && (LO = "TouchEnd"))
                  } else ZM(MO) && (kO = QO.Touch);
                  null !== kO ? (gO = kO, (LO.startsWith("Touch") && kO === QO.Touch || LO.startsWith("Mouse") && kO === QO.Mouse) && (kO = null)) : aO[OO] === aO.Click && (kO = gO, gO = null);
                  const zO = ZM(MO) ? MO.changedTouches[0] : MO;
                  if (!zO) return;
                  const EO = SO.getId(uO),
                    {
                      clientX: PO,
                      clientY: xO
                    } = zO;
                  dM(DO)(TO({
                    type: aO[LO],
                    id: EO,
                    x: PO,
                    y: xO
                  }, null !== kO && {
                    pointerType: kO
                  }))
                })(OO);
                if (window.PointerEvent) switch (aO[OO]) {
                  case aO.MouseDown:
                  case aO.MouseUp:
                    uO = uO.replace("mouse", "pointer");
                    break;
                  case aO.TouchStart:
                  case aO.TouchEnd:
                    return
                }
                LO.push(HM(uO, kO, MO))
              })), dM((() => {
                LO.forEach((OO => OO()))
              }))
            }(OO))), LO("scroll", (() => cM(OO))), LO("viewportResize", (() => function(OO, DO) {
              let {
                viewportResizeCb: MO
              } = OO, {
                win: TO
              } = DO, SO = -1, HO = -1;
              return HM("resize", dM(LM(dM((() => {
                const OO = PM(),
                  DO = xM();
                SO === OO && HO === DO || (MO({
                  width: Number(DO),
                  height: Number(OO)
                }), SO = OO, HO = DO)
              })), 200)), TO)
            }(OO, {
              win: MO
            }))), LO("input", (() => function(OO) {
              let {
                inputCb: DO,
                doc: MO,
                mirror: SO,
                blockClass: HO,
                blockSelector: IO,
                ignoreClass: uO,
                ignoreSelector: kO,
                maskInputOptions: aO,
                maskInputFn: QO,
                sampling: LO,
                userTriggeredOnInput: gO
              } = OO;

              function zO(OO) {
                let DO = hM(OO);
                const TO = OO.isTrusted,
                  SO = MO.defaultView;
                if (DO && SO && !(DO instanceof SO.HTMLElement)) return;
                const LO = DO && DO.tagName;
                if (DO && "OPTION" === LO && (DO = jO.parentElement(DO)), !DO || !LO || 0 > BM.indexOf(LO) || pM(DO, HO, IO, !0)) return;
                if (DO.classList.contains(uO) || kO && DO.matches(kO)) return;
                let zO = DO.value,
                  PO = !1;
                const xO = sD(DO) || "";
                "radio" === xO || "checkbox" === xO ? PO = DO.checked : (aO[LO.toLowerCase()] || aO[xO]) && (zO = wD({
                  element: DO,
                  maskInputOptions: aO,
                  tagName: LO,
                  type: xO,
                  value: zO,
                  maskInputFn: QO
                })), EO(DO, gO ? {
                  text: zO,
                  isChecked: PO,
                  userTriggered: TO
                } : {
                  text: zO,
                  isChecked: PO
                });
                const XO = DO.name;
                "radio" === xO && XO && PO && MO.querySelectorAll(`input[type="radio"][name="${XO}"]`).forEach((OO => {
                  if (OO !== DO) {
                    const DO = OO.value;
                    EO(OO, gO ? {
                      text: DO,
                      isChecked: !PO,
                      userTriggered: !1
                    } : {
                      text: DO,
                      isChecked: !PO
                    })
                  }
                }))
              }

              function EO(OO, MO) {
                const HO = mM.get(OO);
                if (!HO || HO.text !== MO.text || HO.isChecked !== MO.isChecked) {
                  mM.set(OO, MO);
                  const HO = SO.getId(OO);
                  dM(DO)(TO(TO({}, MO), {}, {
                    id: HO
                  }))
                }
              }
              const PO = ("last" === LO.input ? ["change"] : ["input", "change"]).map((OO => HM(OO, dM(zO), MO))),
                xO = MO.defaultView;
              if (!xO) return () => {
                PO.forEach((OO => OO()))
              };
              const XO = xO.Object.getOwnPropertyDescriptor(xO.HTMLInputElement.prototype, "value");
              return XO && XO.set && PO.push(...[
                [xO.HTMLInputElement.prototype, "value"],
                [xO.HTMLInputElement.prototype, "checked"],
                [xO.HTMLSelectElement.prototype, "value"],
                [xO.HTMLTextAreaElement.prototype, "value"],
                [xO.HTMLSelectElement.prototype, "selectedIndex"],
                [xO.HTMLOptionElement.prototype, "selected"]
              ].map((OO => gM(OO[0], OO[1], {
                set() {
                  dM(zO)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, xO)))), dM((() => {
                kM(PO)
              }))
            }(OO))), LO("mediaInteraction", (() => function(OO) {
              let {
                mediaInteractionCb: DO,
                blockClass: MO,
                blockSelector: TO,
                mirror: SO,
                sampling: HO,
                doc: IO
              } = OO;
              const uO = dM((OO => LM(dM((HO => {
                  const IO = hM(HO);
                  if (!IO || pM(IO, MO, TO, !0)) return;
                  const {
                    currentTime: uO,
                    volume: kO,
                    muted: aO,
                    playbackRate: QO,
                    loop: LO
                  } = IO;
                  DO({
                    type: OO,
                    id: SO.getId(IO),
                    currentTime: uO,
                    volume: kO,
                    muted: aO,
                    playbackRate: QO,
                    loop: LO
                  })
                })), HO.media || 500))),
                kO = [HM("play", uO(gO.Play), IO), HM("pause", uO(gO.Pause), IO), HM("seeked", uO(gO.Seeked), IO), HM("volumechange", uO(gO.VolumeChange), IO), HM("ratechange", uO(gO.RateChange), IO)];
              return dM((() => {
                kO.forEach((OO => OO()))
              }))
            }(OO))), OO.recordDOM) {
            const DO = function(OO) {
              const DO = new Map,
                MO = new Set;
              let TO = !0;
              const SO = OO => {
                  if (TO) try {
                    OO()
                  } catch (OO) {}
                },
                HO = OO => {
                  var MO;
                  const TO = DO.get(OO);
                  if (TO) {
                    for (; null === (MO = TO[0]) || void 0 === MO ? void 0 : MO.ready;) {
                      const OO = TO.shift();
                      (null == OO ? void 0 : OO.emit) && SO(OO.emit)
                    }
                    0 === TO.length && DO.delete(OO)
                  }
                };
              return {
                queueMutation(OO, MO) {
                  if (!OO) return void SO(MO);
                  const TO = DO.get(OO);
                  TO ? (TO.push({
                    emit: MO,
                    ready: !0
                  }), HO(OO)) : SO(MO)
                },
                queuePendingMutation(IO, uO, kO) {
                  if (!TO) return () => {};
                  let aO = DO.get(IO);
                  aO || (aO = [], DO.set(IO, aO));
                  const QO = {
                    emit: uO,
                    ready: !1
                  };
                  aO.push(QO);
                  let LO, gO = !1,
                    zO = !1;
                  const EO = () => {
                    gO || zO || (gO = !0, void 0 !== LO && MO.delete(LO), QO.ready = !0, QO.emit = void 0, HO(IO))
                  };
                  try {
                    LO = OO.setTimeout(EO, 5e3), gO || zO ? OO.clearTimeout(LO) : MO.add(LO)
                  } catch (OO) {
                    EO()
                  }
                  return DO => {
                    !zO && TO && (zO = !0, void 0 !== LO && (OO.clearTimeout(LO), MO.delete(LO)), gO ? DO && SO(kO) : (QO.ready = !0, DO || (QO.emit = void 0), HO(IO)))
                  }
                },
                reset() {
                  TO = !1, MO.forEach((DO => OO.clearTimeout(DO))), MO.clear(), DO.clear()
                }
              }
            }(MO);
            IO.push(DO.reset), LO("styleSheet", (() => function(OO, DO) {
              let {
                styleSheetRuleCb: MO,
                mirror: TO,
                stylesheetManager: SO
              } = OO, {
                win: HO,
                mutationQueue: IO
              } = DO;
              if (!HO.CSSStyleSheet || !HO.CSSStyleSheet.prototype) return () => {};
              const uO = HO.CSSStyleSheet.prototype.insertRule;
              HO.CSSStyleSheet.prototype.insertRule = new Proxy(uO, {
                apply: dM(((OO, DO, HO) => {
                  const [uO] = HO, kO = OO.apply(DO, HO);
                  SO.onCssomSheetMutation(DO);
                  const {
                    id: aO,
                    styleId: QO
                  } = tM(DO, TO, SO.styleMirror);
                  return (aO && -1 !== aO || QO && -1 !== QO) && IO.queueMutation(DO, (() => MO({
                    id: aO,
                    styleId: QO,
                    adds: [{
                      rule: uO,
                      index: kO
                    }]
                  }))), kO
                }), "host")
              }), HO.CSSStyleSheet.prototype.addRule = function(OO, DO) {
                let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return HO.CSSStyleSheet.prototype.insertRule.apply(this, [`${OO} { ${DO} }`, MO])
              };
              const kO = HO.CSSStyleSheet.prototype.deleteRule;
              let aO, QO;
              HO.CSSStyleSheet.prototype.deleteRule = new Proxy(kO, {
                apply: dM(((OO, DO, HO) => {
                  const [uO] = HO, kO = OO.apply(DO, HO);
                  SO.onCssomSheetMutation(DO);
                  const {
                    id: aO,
                    styleId: QO
                  } = tM(DO, TO, SO.styleMirror);
                  return (aO && -1 !== aO || QO && -1 !== QO) && IO.queueMutation(DO, (() => MO({
                    id: aO,
                    styleId: QO,
                    removes: [{
                      index: uO
                    }]
                  }))), kO
                }), "host")
              }), HO.CSSStyleSheet.prototype.removeRule = function(OO) {
                return HO.CSSStyleSheet.prototype.deleteRule.apply(this, [OO])
              }, HO.CSSStyleSheet.prototype.replace && (aO = HO.CSSStyleSheet.prototype.replace, HO.CSSStyleSheet.prototype.replace = new Proxy(aO, {
                apply: dM(((OO, DO, HO) => {
                  const [uO] = HO, kO = OO.apply(DO, HO);
                  try {
                    const OO = null == kO ? void 0 : kO.then;
                    if (DO.ownerNode || !kO || "function" != typeof OO) return kO;
                    SO.onCssomSheetMutation(DO);
                    const {
                      id: HO,
                      styleId: aO
                    } = tM(DO, TO, SO.styleMirror);
                    if (!(HO && -1 !== HO || aO && -1 !== aO)) return kO;
                    const QO = IO.queuePendingMutation(DO, (() => MO({
                      id: HO,
                      styleId: aO,
                      replace: uO
                    })), (() => {
                      const OO = LD(DO);
                      null !== OO && MO({
                        id: HO,
                        styleId: aO,
                        replace: OO
                      })
                    }));
                    try {
                      OO.call(kO, (() => QO(!0)), (() => QO(!1)))
                    } catch (MO) {
                      QO(!1)
                    }
                  } catch (MO) {}
                  return kO
                }), "host")
              })), HO.CSSStyleSheet.prototype.replaceSync && (QO = HO.CSSStyleSheet.prototype.replaceSync, HO.CSSStyleSheet.prototype.replaceSync = new Proxy(QO, {
                apply: dM(((OO, DO, HO) => {
                  const [uO] = HO, kO = OO.apply(DO, HO);
                  SO.onCssomSheetMutation(DO);
                  const {
                    id: aO,
                    styleId: QO
                  } = tM(DO, TO, SO.styleMirror);
                  return (aO && -1 !== aO || QO && -1 !== QO) && IO.queueMutation(DO, (() => MO({
                    id: aO,
                    styleId: QO,
                    replaceSync: uO
                  }))), kO
                }), "host")
              }));
              const LO = {};
              GM("CSSGroupingRule") ? LO.CSSGroupingRule = HO.CSSGroupingRule : (GM("CSSMediaRule") && (LO.CSSMediaRule = HO.CSSMediaRule), GM("CSSConditionRule") && (LO.CSSConditionRule = HO.CSSConditionRule), GM("CSSSupportsRule") && (LO.CSSSupportsRule = HO.CSSSupportsRule));
              const gO = {};
              return Object.entries(LO).forEach((OO => {
                let [DO, HO] = OO;
                gO[DO] = {
                  insertRule: HO.prototype.insertRule,
                  deleteRule: HO.prototype.deleteRule
                }, HO.prototype.insertRule = new Proxy(gO[DO].insertRule, {
                  apply: dM(((OO, DO, HO) => {
                    const [uO] = HO, kO = OO.apply(DO, HO);
                    SO.onCssomSheetMutation(DO.parentStyleSheet);
                    const {
                      id: aO,
                      styleId: QO
                    } = tM(DO.parentStyleSheet, TO, SO.styleMirror);
                    if (DO.parentStyleSheet && (aO && -1 !== aO || QO && -1 !== QO)) {
                      const OO = [...FM(DO), kO];
                      IO.queueMutation(DO.parentStyleSheet, (() => MO({
                        id: aO,
                        styleId: QO,
                        adds: [{
                          rule: uO,
                          index: OO
                        }]
                      })))
                    }
                    return kO
                  }), "host")
                }), HO.prototype.deleteRule = new Proxy(gO[DO].deleteRule, {
                  apply: dM(((OO, DO, HO) => {
                    const [uO] = HO, kO = OO.apply(DO, HO);
                    SO.onCssomSheetMutation(DO.parentStyleSheet);
                    const {
                      id: aO,
                      styleId: QO
                    } = tM(DO.parentStyleSheet, TO, SO.styleMirror);
                    if (DO.parentStyleSheet && (aO && -1 !== aO || QO && -1 !== QO)) {
                      const OO = [...FM(DO), uO];
                      IO.queueMutation(DO.parentStyleSheet, (() => MO({
                        id: aO,
                        styleId: QO,
                        removes: [{
                          index: OO
                        }]
                      })))
                    }
                    return kO
                  }), "host")
                })
              })), dM((() => {
                HO.CSSStyleSheet.prototype.insertRule = uO, HO.CSSStyleSheet.prototype.deleteRule = kO, aO && (HO.CSSStyleSheet.prototype.replace = aO), QO && (HO.CSSStyleSheet.prototype.replaceSync = QO), Object.entries(LO).forEach((OO => {
                  let [DO, MO] = OO;
                  MO.prototype.insertRule = gO[DO].insertRule, MO.prototype.deleteRule = gO[DO].deleteRule
                }))
              }))
            }(OO, {
              win: MO,
              mutationQueue: DO
            }))), LO("adoptedStyleSheet", (() => oM(OO, OO.doc))), LO("styleDeclaration", (() => function(OO, DO) {
              let {
                styleDeclarationCb: MO,
                mirror: TO,
                ignoreCSSAttributes: SO,
                stylesheetManager: HO
              } = OO, {
                win: IO,
                mutationQueue: uO
              } = DO;
              const kO = IO.CSSStyleDeclaration.prototype.setProperty;
              IO.CSSStyleDeclaration.prototype.setProperty = new Proxy(kO, {
                apply: dM(((OO, DO, IO) => {
                  var kO;
                  const [aO, QO, LO] = IO, gO = OO.apply(DO, IO);
                  if (SO.has(aO)) return gO;
                  const zO = null === (kO = DO.parentRule) || void 0 === kO ? void 0 : kO.parentStyleSheet;
                  HO.onCssomSheetMutation(zO);
                  const {
                    id: EO,
                    styleId: PO
                  } = tM(zO, TO, HO.styleMirror);
                  if (EO && -1 !== EO || PO && -1 !== PO) {
                    const OO = FM(DO.parentRule);
                    uO.queueMutation(zO, (() => MO({
                      id: EO,
                      styleId: PO,
                      set: {
                        property: aO,
                        value: QO,
                        priority: LO
                      },
                      index: OO
                    })))
                  }
                  return gO
                }), "host")
              });
              const aO = IO.CSSStyleDeclaration.prototype.removeProperty;
              return IO.CSSStyleDeclaration.prototype.removeProperty = new Proxy(aO, {
                apply: dM(((OO, DO, IO) => {
                  var kO;
                  const [aO] = IO, QO = OO.apply(DO, IO);
                  if (SO.has(aO)) return QO;
                  const LO = null === (kO = DO.parentRule) || void 0 === kO ? void 0 : kO.parentStyleSheet;
                  HO.onCssomSheetMutation(LO);
                  const {
                    id: gO,
                    styleId: zO
                  } = tM(LO, TO, HO.styleMirror);
                  if (gO && -1 !== gO || zO && -1 !== zO) {
                    const OO = FM(DO.parentRule);
                    uO.queueMutation(LO, (() => MO({
                      id: gO,
                      styleId: zO,
                      remove: {
                        property: aO
                      },
                      index: OO
                    })))
                  }
                  return QO
                }), "host")
              }), dM((() => {
                IO.CSSStyleDeclaration.prototype.setProperty = kO, IO.CSSStyleDeclaration.prototype.removeProperty = aO
              }))
            }(OO, {
              win: MO,
              mutationQueue: DO
            }))), OO.collectFonts && LO("font", (() => function(OO) {
              let {
                fontCb: DO,
                doc: MO
              } = OO;
              const TO = MO.defaultView;
              if (!TO) return () => {};
              const SO = [],
                HO = new WeakMap,
                IO = TO.FontFace;
              TO.FontFace = function(OO, DO, MO) {
                const TO = new IO(OO, DO, MO);
                return HO.set(TO, {
                  family: OO,
                  buffer: "string" != typeof DO,
                  descriptors: MO,
                  fontSource: "string" == typeof DO ? DO : JSON.stringify(Array.from(new Uint8Array(DO)))
                }), TO
              };
              const uO = RO(MO.fonts, "add", (function(OO) {
                return function(MO) {
                  return setTimeout(dM((() => {
                    const OO = HO.get(MO);
                    OO && (DO(OO), HO.delete(MO))
                  })), 0), OO.apply(this, [MO])
                }
              }));
              return SO.push((() => {
                TO.FontFace = IO
              })), SO.push(uO), dM((() => {
                SO.forEach((OO => OO()))
              }))
            }(OO)))
          }
          LO("selection", (() => function(OO) {
            const {
              doc: DO,
              mirror: MO,
              blockClass: TO,
              blockSelector: SO,
              selectionCb: HO
            } = OO;
            let IO = !0;
            const uO = dM((() => {
              const OO = DO.getSelection();
              if (!OO || IO && (null == OO ? void 0 : OO.isCollapsed)) return;
              IO = OO.isCollapsed || !1;
              const uO = [],
                kO = OO.rangeCount || 0;
              for (let DO = 0; kO > DO; DO++) {
                const {
                  startContainer: HO,
                  startOffset: IO,
                  endContainer: kO,
                  endOffset: aO
                } = OO.getRangeAt(DO);
                pM(HO, TO, SO, !0) || pM(kO, TO, SO, !0) || uO.push({
                  start: MO.getId(HO),
                  startOffset: IO,
                  end: MO.getId(kO),
                  endOffset: aO
                })
              }
              HO({
                nL: uO
              })
            }));
            return uO(), HM("selectionchange", uO)
          }(OO))), LO("customElement", (() => function(OO) {
            let {
              doc: DO,
              customElementCb: MO
            } = OO;
            const TO = DO.defaultView;
            return TO && TO.customElements ? RO(TO.customElements, "define", (function(OO) {
              return function(DO, TO, SO) {
                try {
                  MO({
                    define: {
                      name: DO
                    }
                  })
                } catch (OO) {
                  console.warn(`Custom element callback failed for ${DO}`)
                }
                return OO.apply(this, [DO, TO, SO])
              }
            })) : () => {}
          }(OO)));
          for (const DO of OO.plugins) LO(`plugin:${DO.name}`, (() => DO.observer(DO.callback, MO, DO.options)))
        } catch (OO) {
          try {
            uO()
          } catch (OO) {}
          throw OO
        }
        return uO
      }

      function bM(OO) {
        return void 0 !== window[OO]
      }

      function GM(OO) {
        return Boolean(void 0 !== window[OO] && window[OO].prototype && "insertRule" in window[OO].prototype && "deleteRule" in window[OO].prototype)
      }
      var nM = class {
          constructor(OO) {
            SD(this, "generateIdFn", void 0), SD(this, "iframeRemoteIdToLocalIdMap", new WeakMap), SD(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = OO
          }
          getId(OO, DO, MO, TO) {
            if (0 > DO) return DO;
            const SO = MO || this.getRemoteIdToLocalIdMap(OO),
              HO = TO || this.getLocalIdToRemoteIdMap(OO);
            let IO = SO.get(DO);
            return void 0 === IO && (IO = this.generateIdFn(), SO.set(DO, IO), HO.set(IO, DO)), IO
          }
          getIds(OO, DO) {
            const MO = this.getRemoteIdToLocalIdMap(OO),
              TO = this.getLocalIdToRemoteIdMap(OO);
            return DO.map((DO => this.getId(OO, DO, MO, TO)))
          }
          getRemoteId(OO, DO, MO) {
            var TO;
            return "number" != typeof DO || 0 > DO ? DO : null !== (TO = (MO || this.getLocalIdToRemoteIdMap(OO)).get(DO)) && void 0 !== TO ? TO : -1
          }
          getRemoteIds(OO, DO) {
            const MO = this.getLocalIdToRemoteIdMap(OO);
            return DO.map((DO => this.getRemoteId(OO, DO, MO)))
          }
          reset(OO) {
            if (!OO) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(OO), this.iframeLocalIdToRemoteIdMap.delete(OO)
          }
          getRemoteIdToLocalIdMap(OO) {
            let DO = this.iframeRemoteIdToLocalIdMap.get(OO);
            return DO || (DO = new Map, this.iframeRemoteIdToLocalIdMap.set(OO, DO)), DO
          }
          getLocalIdToRemoteIdMap(OO) {
            let DO = this.iframeLocalIdToRemoteIdMap.get(OO);
            return DO || (DO = new Map, this.iframeLocalIdToRemoteIdMap.set(OO, DO)), DO
          }
        },
        OT = class {
          constructor(OO) {
            SD(this, "iframes", new WeakMap), SD(this, "crossOriginIframeMap", new WeakMap), SD(this, "crossOriginIframeMirror", new nM(lD)), SD(this, "crossOriginIframeStyleMirror", void 0), SD(this, "crossOriginIframeRootIdMap", new WeakMap), SD(this, "mirror", void 0), SD(this, "mutationCb", void 0), SD(this, "wrappedEmit", void 0), SD(this, "loadListener", void 0), SD(this, "pageHideListener", void 0), SD(this, "stylesheetManager", void 0), SD(this, "recordCrossOriginIframes", void 0), SD(this, "messageHandler", void 0), SD(this, "nestedIframeListeners", new Map), SD(this, "attachedWindows", new WeakMap), SD(this, "attachedDocuments", new WeakMap), SD(this, "attachedIframes", new Map), SD(this, "loadListenerDisposers", new WeakMap), SD(this, "iframeElementsById", new Map), SD(this, "pageHideHandlers", new WeakMap), this.mutationCb = OO.mutationCb, this.wrappedEmit = OO.wrappedEmit, this.stylesheetManager = OO.stylesheetManager, this.recordCrossOriginIframes = OO.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new nM(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = OO.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(OO) {
            this.iframes.set(OO, !0), OO.contentWindow && this.crossOriginIframeMap.set(OO.contentWindow, OO)
          }
          registerLoadListenerDisposer(OO, DO) {
            let MO = this.loadListenerDisposers.get(OO);
            MO || (MO = new Set, this.loadListenerDisposers.set(OO, MO)), MO.add(DO);
            const TO = this.mirror.getId(OO); - 1 !== TO && this.iframeElementsById.set(TO, OO)
          }
          getIframeElementById(OO) {
            var DO, MO, TO;
            return null !== (DO = null !== (MO = null === (TO = this.attachedIframes.get(OO)) || void 0 === TO ? void 0 : TO.element) && void 0 !== MO ? MO : this.iframeElementsById.get(OO)) && void 0 !== DO ? DO : null
          }
          forgetIframeId(OO) {
            this.attachedIframes.delete(OO), this.iframeElementsById.delete(OO)
          }
          disposeLoadListeners(OO) {
            const DO = this.loadListenerDisposers.get(OO);
            DO && (DO.forEach((OO => uM(OO))), this.loadListenerDisposers.delete(OO))
          }
          removePageHideListener(OO) {
            const DO = this.pageHideHandlers.get(OO);
            DO && (DO.forEach((OO => {
              let {
                win: DO,
                handler: MO
              } = OO;
              IM(DO, "pagehide", MO)
            })), this.pageHideHandlers.delete(OO))
          }
          addLoadListener(OO) {
            this.loadListener = OO
          }
          addPageHideListener(OO) {
            this.pageHideListener = OO
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(OO, DO) {
            const MO = this.mirror.getId(OO);
            return this.attachedIframes.set(MO, {
              element: OO,
              content: DO
            }), MO
          }
          attachIframe(OO, DO) {
            var MO;
            const TO = this.trackIframeContent(OO, DO);
            if (OO.contentDocument) {
              let DO = this.attachedDocuments.get(OO);
              DO || (DO = new Set, this.attachedDocuments.set(OO, DO)), DO.add(OO.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: TO,
                nextId: null,
                node: DO
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const SO = OO.contentWindow;
            if (this.recordCrossOriginIframes && SO && !this.nestedIframeListeners.has(SO)) {
              const DO = this.handleMessage.bind(this);
              uM((() => {
                SO.addEventListener("message", DO), this.nestedIframeListeners.set(SO, DO);
                let MO = this.attachedWindows.get(OO);
                MO || (MO = new Set, this.attachedWindows.set(OO, MO)), MO.add(SO)
              }))
            }
            uM((() => {
              const DO = OO.contentWindow;
              if (!DO) return;
              let MO = this.pageHideHandlers.get(OO);
              if (MO)
                for (const OO of MO)
                  if (OO.win === DO) return;
              const TO = () => {
                var DO;
                null === (DO = this.pageHideListener) || void 0 === DO || DO.call(this, OO), OO.contentDocument && this.mirror.removeNodeFromMap(OO.contentDocument)
              };
              DO.addEventListener("pagehide", TO), MO || (MO = new Set, this.pageHideHandlers.set(OO, MO)), MO.add({
                win: DO,
                handler: TO
              })
            })), null === (MO = this.loadListener) || void 0 === MO || MO.call(this, OO), OO.contentDocument && OO.contentDocument.adoptedStyleSheets && OO.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(OO.contentDocument.adoptedStyleSheets, this.mirror.getId(OO.contentDocument))
          }
          handleMessage(OO) {
            const DO = OO;
            if ("rrweb" !== DO.data.type || DO.origin !== DO.data.origin) return;
            if (!OO.source) return;
            const MO = this.crossOriginIframeMap.get(OO.source);
            if (!MO) return;
            const TO = this.transformCrossOriginEvent(MO, DO.data.event);
            TO && this.wrappedEmit(TO, DO.data.isCheckout)
          }
          transformCrossOriginEvent(OO, DO) {
            switch (DO.type) {
              case uO.FullSnapshot: {
                this.crossOriginIframeMirror.reset(OO), this.crossOriginIframeStyleMirror.reset(OO), this.replaceIdOnNode(DO.data.node, OO);
                const MO = DO.data.node.id;
                return this.crossOriginIframeRootIdMap.set(OO, MO), this.patchRootIdOnNode(DO.data.node, MO), this.trackIframeContent(OO, DO.data.node), {
                  timestamp: DO.timestamp,
                  type: uO.IncrementalSnapshot,
                  data: {
                    source: kO.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(OO),
                      nextId: null,
                      node: DO.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case uO.Meta:
              case uO.Load:
              case uO.DomContentLoaded:
                return !1;
              case uO.Plugin:
                return DO;
              case uO.Custom:
                return this.replaceIds(DO.data.payload, OO, ["id", "parentId", "previousId", "nextId"]), DO;
              case uO.IncrementalSnapshot:
                switch (DO.data.source) {
                  case kO.Mutation:
                    return DO.data.adds.forEach((DO => {
                      this.replaceIds(DO, OO, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(DO.node, OO);
                      const MO = this.crossOriginIframeRootIdMap.get(OO);
                      MO && this.patchRootIdOnNode(DO.node, MO)
                    })), DO.data.removes.forEach((DO => {
                      this.replaceIds(DO, OO, ["parentId", "id"])
                    })), DO.data.attributes.forEach((DO => {
                      this.replaceIds(DO, OO, ["id"])
                    })), DO.data.texts.forEach((DO => {
                      this.replaceIds(DO, OO, ["id"])
                    })), DO;
                  case kO.Drag:
                  case kO.TouchMove:
                  case kO.MouseMove:
                    return DO.data.positions.forEach((DO => {
                      this.replaceIds(DO, OO, ["id"])
                    })), DO;
                  case kO.ViewportResize:
                    return !1;
                  case kO.MediaInteraction:
                  case kO.MouseInteraction:
                  case kO.Scroll:
                  case kO.CanvasMutation:
                  case kO.Input:
                    return this.replaceIds(DO.data, OO, ["id"]), DO;
                  case kO.StyleSheetRule:
                  case kO.StyleDeclaration:
                    return this.replaceIds(DO.data, OO, ["id"]), this.replaceStyleIds(DO.data, OO, ["styleId"]), DO;
                  case kO.Font:
                    return DO;
                  case kO.Selection:
                    return DO.data.nL.forEach((DO => {
                      this.replaceIds(DO, OO, ["start", "end"])
                    })), DO;
                  case kO.AdoptedStyleSheet:
                    var MO;
                    return this.replaceIds(DO.data, OO, ["id"]), this.replaceStyleIds(DO.data, OO, ["styleIds"]), null === (MO = DO.data.styles) || void 0 === MO || MO.forEach((DO => {
                      this.replaceStyleIds(DO, OO, ["styleId"])
                    })), DO
                }
            }
            return !1
          }
          replace(OO, DO, MO, TO) {
            for (const SO of TO)(Array.isArray(DO[SO]) || "number" == typeof DO[SO]) && (DO[SO] = Array.isArray(DO[SO]) ? OO.getIds(MO, DO[SO]) : OO.getId(MO, DO[SO]));
            return DO
          }
          replaceIds(OO, DO, MO) {
            return this.replace(this.crossOriginIframeMirror, OO, DO, MO)
          }
          replaceStyleIds(OO, DO, MO) {
            return this.replace(this.crossOriginIframeStyleMirror, OO, DO, MO)
          }
          replaceIdOnNode(OO, DO) {
            this.replaceIds(OO, DO, ["id", "rootId"]), "childNodes" in OO && OO.childNodes.forEach((OO => {
              this.replaceIdOnNode(OO, DO)
            }))
          }
          patchRootIdOnNode(OO, DO) {
            OO.type === zO.Document || OO.rootId || (OO.rootId = DO), "childNodes" in OO && OO.childNodes.forEach((OO => {
              this.patchRootIdOnNode(OO, DO)
            }))
          }
          removeIframeById(OO) {
            const DO = this.attachedIframes.get(OO),
              MO = (null == DO ? void 0 : DO.element) || this.iframeElementsById.get(OO) || this.mirror.fW(OO);
            if (this.iframeElementsById.delete(OO), MO) {
              const OO = MO.contentWindow,
                DO = this.attachedWindows.get(MO);
              DO && (DO.forEach((OO => {
                const DO = this.nestedIframeListeners.get(OO);
                DO && (IM(OO, "message", DO), this.nestedIframeListeners.delete(OO)), this.crossOriginIframeMap.delete(OO)
              })), this.attachedWindows.delete(MO)), OO && this.nestedIframeListeners.has(OO) && (IM(OO, "message", this.nestedIframeListeners.get(OO)), this.nestedIframeListeners.delete(OO)), OO && this.crossOriginIframeMap.delete(OO), this.iframes.delete(MO), this.disposeLoadListeners(MO), this.removePageHideListener(MO);
              const TO = this.attachedDocuments.get(MO);
              TO && (TO.forEach((OO => {
                uM((() => this.mirror.removeNodeFromMap(OO)))
              })), uM((() => JM(MO, TO))), this.attachedDocuments.delete(MO))
            }
            DO && this.attachedIframes.delete(OO)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const OO = [];
            this.attachedIframes.forEach(((DO, MO) => {
              this.mirror.has(MO) || OO.push(MO)
            })), OO.forEach((OO => this.removeIframeById(OO)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((OO, DO) => {
              let {
                content: MO
              } = OO;
              this.mirror.has(DO) ? this.mutationCb({
                adds: [{
                  parentId: DO,
                  nextId: null,
                  node: MO
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(DO)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && IM(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((OO, DO) => {
              IM(DO, "message", OO)
            })), this.nestedIframeListeners.clear();
            const OO = new Set;
            this.iframeElementsById.forEach((DO => OO.add(DO))), this.attachedIframes.forEach((DO => {
              let {
                element: MO
              } = DO;
              return OO.add(MO)
            })), OO.forEach((OO => {
              this.disposeLoadListeners(OO), this.removePageHideListener(OO)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        DT = class {
          constructor(OO) {
            SD(this, "shadowDoms", new WeakSet), SD(this, "mutationCb", void 0), SD(this, "scrollCb", void 0), SD(this, "bypassOptions", void 0), SD(this, "mirror", void 0), SD(this, "restoreHandlers", []), this.mutationCb = OO.mutationCb, this.scrollCb = OO.scrollCb, this.bypassOptions = OO.bypassOptions, this.mirror = OO.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(OO, DO) {
            var MO, SO;
            if (!uD(OO)) return;
            if (this.shadowDoms.has(OO)) return;
            this.shadowDoms.add(OO);
            const HO = null !== (MO = null === (SO = jO.host(OO)) || void 0 === SO ? void 0 : SO.ownerDocument) && void 0 !== MO ? MO : DO,
              {
                observer: IO,
                buffer: uO
              } = rM(TO(TO({}, this.bypassOptions), {}, {
                doc: HO,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), OO);
            this.restoreHandlers.push({
              doc: HO,
              handler() {
                IO.disconnect(), uO.destroy(), uO.releaseCanvasManager();
                const OO = qM.indexOf(uO); - 1 !== OO && qM.splice(OO, 1)
              }
            }), this.restoreHandlers.push({
              doc: HO,
              handler: cM(TO(TO({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: OO,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              OO.adoptedStyleSheets && OO.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(OO.adoptedStyleSheets, this.mirror.getId(jO.host(OO))), this.restoreHandlers.push({
                doc: HO,
                handler: oM({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, OO)
              })
            }), 0)
          }
          observeAttachShadow(OO) {
            uM((() => {
              const DO = OO.contentWindow,
                MO = OO.contentDocument;
              DO && MO && this.patchAttachShadow(DO.Element, MO)
            }))
          }
          patchAttachShadow(OO, DO) {
            const MO = this;
            this.restoreHandlers.push({
              doc: DO,
              handler: RO(OO.prototype, "attachShadow", (function(OO) {
                return function(TO) {
                  const SO = OO.call(this, TO),
                    HO = jO.shadowRoot(this);
                  return HO && jM(this) && MO.addShadowRoot(HO, DO), SO
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((OO => {
              let {
                handler: DO
              } = OO;
              try {
                DO()
              } catch (DO) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(OO) {
            const DO = [];
            for (const MO of this.restoreHandlers)
              if (MO.doc === OO) try {
                MO.handler()
              } catch (OO) {} else DO.push(MO);
            this.restoreHandlers = DO
          }
        },
        MT = "skip-frame";

      function TT(OO) {
        if ("object" != typeof OO || null === OO) return !1;
        const {
          x: DO,
          y: MO,
          width: TO,
          height: SO
        } = OO;
        return Number.isFinite(DO) && Number.isFinite(MO) && Number.isFinite(TO) && Number.isFinite(SO) && TO >= 0 && SO >= 0
      }
      for (var ST = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", HT = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), IT = 0; 64 > IT; IT++) HT[ST.charCodeAt(IT)] = IT;
      var uT = function(OO) {
          var DO, MO = new Uint8Array(OO),
            TO = MO.length,
            SO = "";
          for (DO = 0; TO > DO; DO += 3) SO += ST[MO[DO] >> 2], SO += ST[(3 & MO[DO]) << 4 | MO[DO + 1] >> 4], SO += ST[(15 & MO[DO + 1]) << 2 | MO[DO + 2] >> 6], SO += ST[63 & MO[DO + 2]];
          return TO % 3 == 2 ? SO = SO.substring(0, SO.length - 1) + "=" : TO % 3 == 1 && (SO = SO.substring(0, SO.length - 2) + "=="), SO
        },
        kT = !1,
        aT = new Map,
        QT = (OO, DO, MO) => {
          if (!OO || !zT(OO, DO) && "object" != typeof OO) return;
          const TO = function(OO, DO) {
            let MO = aT.get(OO);
            return MO || (MO = new Map, aT.set(OO, MO)), MO.has(DO) || MO.set(DO, []), MO.get(DO)
          }(MO, OO.constructor.name);
          let SO = TO.indexOf(OO);
          return -1 === SO && (SO = TO.length, TO.push(OO)), SO
        };

      function LT(OO, DO, MO, TO) {
        if (OO instanceof Array) return OO.map((OO => LT(OO, DO, MO, TO)));
        if (null === OO) return OO;
        if (OO instanceof Float32Array || OO instanceof Float64Array || OO instanceof Int32Array || OO instanceof Uint32Array || OO instanceof Uint8Array || OO instanceof Uint16Array || OO instanceof Int16Array || OO instanceof Int8Array || OO instanceof Uint8ClampedArray) return {
          rr_type: OO.constructor.name,
          args: [Object.values(OO)]
        };
        if (OO instanceof ArrayBuffer) return {
          rr_type: OO.constructor.name,
          base64: uT(OO)
        };
        if (OO instanceof DataView) return {
          rr_type: OO.constructor.name,
          args: [LT(OO.buffer, DO, MO, TO), OO.byteOffset, OO.byteLength]
        };
        if (OO instanceof HTMLImageElement) {
          const DO = OO.constructor.name,
            {
              src: MO
            } = OO;
          return {
            rr_type: DO,
            src: MO
          }
        }
        if (OO instanceof HTMLCanvasElement) {
          const DO = "HTMLImageElement";
          let MO;
          try {
            MO = OO.toDataURL(TO.type, TO.quality)
          } catch (OO) {
            throw function(OO) {
              "SecurityError" === (null == OO ? void 0 : OO.name) ? kT || (kT = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", OO)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", OO)
            }(OO), OO
          }
          return {
            rr_type: DO,
            src: MO
          }
        }
        return OO instanceof ImageData ? {
          rr_type: OO.constructor.name,
          args: [LT(OO.data, DO, MO, TO), OO.width, OO.height]
        } : zT(OO, DO) || "object" == typeof OO ? {
          rr_type: OO.constructor.name,
          index: QT(OO, DO, MO)
        } : OO
      }
      var gT = (OO, DO, MO, TO) => OO.map((OO => LT(OO, DO, MO, TO))),
        zT = (OO, DO) => {
          const MO = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((OO => "function" == typeof DO[OO]));
          return Boolean(MO.find((MO => OO instanceof DO[MO])))
        },
        ET = ["webgl", "webgl2"];

      function PT(OO) {
        return "nodeType" in OO
      }

      function xT(OO, DO, MO, SO) {
        const HO = [];
        try {
          if (SO) {
            const SO = function(OO, DO, MO) {
              const SO = OO.GPUCanvasContext;
              if ((null == SO ? void 0 : SO.prototype) && "function" == typeof SO.prototype.configure) return RO(SO.prototype, "configure", (function(SO) {
                return function(HO) {
                  const IO = function(OO) {
                    const {
                      canvas: DO
                    } = OO;
                    return DO && "object" == typeof DO ? DO : null
                  }(this);
                  if (!IO || PT(IO) && pM(IO, DO, MO, !0)) return SO.call(this, HO);
                  PT(IO) && !("__context" in IO) && (IO.__context = "webgpu");
                  const uO = function(OO) {
                    const DO = OO.GPUTextureUsage;
                    return DO ? DO.COPY_SRC | DO.RENDER_ATTACHMENT : null
                  }(OO);
                  return SO.call(this, null !== uO && HO ? TO(TO({}, HO), {}, {
                    usage: "number" == typeof HO.usage ? HO.usage | uO : uO
                  }) : HO)
                }
              }))
            }(OO, DO, MO);
            SO && HO.push(SO)
          }
          const IO = RO(OO.HTMLCanvasElement.prototype, "getContext", (function(OO) {
            return function(TO) {
              const HO = function(OO) {
                return "experimental-webgl" === OO ? "webgl" : OO
              }(TO);
              for (var IO = arguments.length, uO = new Array(IO > 1 ? IO - 1 : 0), kO = 1; kO < IO; kO++) uO[kO - 1] = arguments[kO];
              if (!pM(this, DO, MO, !0) && ("__context" in this || (this.__context = HO), SO && ET.includes(HO)))
                if (uO[0] && "object" == typeof uO[0]) {
                  const OO = uO[0];
                  OO.preserveDrawingBuffer || (OO.preserveDrawingBuffer = !0)
                } else uO.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return OO.apply(this, [TO, ...uO])
            }
          }));
          HO.push(IO)
        } catch (OO) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          HO.forEach((OO => OO()))
        }
      }

      function XT(OO, DO, MO, TO, SO, HO, IO) {
        const uO = [],
          kO = Object.getOwnPropertyNames(OO);
        for (const aO of kO)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(aO)) try {
            if ("function" != typeof OO[aO]) continue;
            const kO = RO(OO, aO, (function(OO) {
              return function() {
                for (var uO = arguments.length, kO = new Array(uO), QO = 0; QO < uO; QO++) kO[QO] = arguments[QO];
                const LO = OO.apply(this, kO);
                if (QT(LO, HO, this), this.canvas && "tagName" in this.canvas && !pM(this.canvas, TO, SO, !0)) {
                  let TO;
                  try {
                    TO = gT(kO, HO, this, IO)
                  } catch (OO) {}
                  TO && MO(this.canvas, {
                    type: DO,
                    property: aO,
                    args: TO
                  })
                }
                return LO
              }
            }));
            uO.push(kO)
          } catch (HO) {
            const IO = gM(OO, aO, {
              set(OO) {
                this.canvas && "tagName" in this.canvas && !pM(this.canvas, TO, SO, !0) && MO(this.canvas, {
                  type: DO,
                  property: aO,
                  args: [OO],
                  setter: !0
                })
              }
            });
            uO.push(IO)
          }
        return uO
      }
      var pT = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        wT = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", pT], {
          type: "text/javascript;charset=utf-8"
        });

      function CT(OO) {
        let DO;
        try {
          if (DO = wT && (self.URL || self.webkitURL).createObjectURL(wT), !DO) throw "";
          const MO = new Worker(DO, {
            name: null == OO ? void 0 : OO.name
          });
          return MO.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(DO)
          })), MO
        } catch (DO) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(pT), {
            name: null == OO ? void 0 : OO.name
          })
        }
      }
      var ZT = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function KT(OO) {
        for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
        console.warn(`[replay] canvas capture: ${OO}`, ...MO)
      }
      var UT, sT, AT, RT = class {
          onFullSnapshot() {
            var OO;
            null === (OO = this.resetFrameDedup) || void 0 === OO || OO.call(this)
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
          constructor(OO) {
            SD(this, "pendingCanvasMutations", new Map), SD(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), SD(this, "mirror", void 0), SD(this, "mutationCb", void 0), SD(this, "resetObservers", void 0), SD(this, "frozen", !1), SD(this, "locked", !1), SD(this, "rafIdTimestamp", null), SD(this, "rafIdFlush", null), SD(this, "refCount", 0), SD(this, "torndown", !1), SD(this, "resetFrameDedup", null), SD(this, "processMutation", ((OO, DO) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(OO) || this.pendingCanvasMutations.set(OO, []), this.pendingCanvasMutations.get(OO).push(DO)
            }));
            const {
              sampling: DO = "all",
              win: MO,
              blockClass: TO,
              blockSelector: SO,
              recordCanvas: HO,
              dataURLOptions: IO,
              resolutionScale: uO,
              canvasMasking: kO
            } = OO;
            this.mutationCb = OO.mutationCb, this.mirror = OO.mirror, HO && "all" === DO && this.initCanvasMutationObserver(MO, TO, SO, IO), HO && "number" == typeof DO && this.initCanvasFPSObserver(DO, MO, TO, SO, {
              dataURLOptions: IO,
              resolutionScale: uO,
              canvasMasking: kO
            })
          }
          initCanvasFPSObserver(OO, DO, MO, TO, SO) {
            var IO = this;
            if (!("OffscreenCanvas" in DO)) return void KT("disabled because this browser does not support OffscreenCanvas");
            const uO = "number" == typeof SO.resolutionScale && Number.isFinite(SO.resolutionScale) ? Math.min(1, Math.max(.1, SO.resolutionScale)) : 1,
              kO = xT(DO, MO, TO, !0),
              aO = new Map;
            let QO;
            try {
              QO = new CT
            } catch (OO) {
              return KT(`disabled because the encode worker did not start. ${ZT}`, OO), void kO()
            }
            let gO = !1;
            QO.onerror = OO => {
              var DO;
              gO = !0, KT(`stopped because the encode worker failed. ${ZT}`, OO), cancelAnimationFrame(xO), null === (DO = QO.terminate) || void 0 === DO || DO.call(QO), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              QO.postMessage({
                resetFrameDedup: !0
              })
            }, QO.onmessage = OO => {
              const {
                id: DO
              } = OO.data;
              if (aO.set(DO, !1), !("base64" in OO.data)) return;
              const {
                base64: MO,
                type: TO,
                displayWidth: SO,
                displayHeight: HO
              } = OO.data;
              this.mutationCb({
                id: DO,
                type: LO["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, SO, HO]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: MO
                      }],
                      type: TO
                    }]
                  }, 0, 0, SO, HO]
                }],
                displayWidth: SO,
                displayHeight: HO
              })
            };
            let zO = !1,
              EO = !1;
            const PO = 1e3 / OO;
            let xO, XO = 0;
            const pO = OO => {
              var kO;
              gO || (XO && PO > OO - XO || (XO = OO, (() => {
                const OO = [],
                  SO = DO => {
                    try {
                      DO.querySelectorAll("canvas").forEach((DO => {
                        pM(DO, MO, TO, !0) || OO.push(DO)
                      })), DO.querySelectorAll("*").forEach((OO => {
                        OO.shadowRoot && SO(OO.shadowRoot)
                      }))
                    } catch (OO) {}
                  };
                return SO(DO.document), OO
              })().forEach((kO = HO((function*(OO) {
                const DO = IO.mirror.getId(OO);
                if (-1 !== DO && !aO.get(DO) && 0 !== OO.width && 0 !== OO.height) {
                  aO.set(DO, !0);
                  try {
                    if (["webgl", "webgl2"].includes(OO.__context)) {
                      var MO, TO;
                      const SO = OO.getContext(OO.__context);
                      if (null == SO || null === (MO = SO.isContextLost) || void 0 === MO ? void 0 : MO.call(SO)) return void aO.set(DO, !1);
                      !1 === (null == SO || null === (TO = SO.getContextAttributes()) || void 0 === TO ? void 0 : TO.preserveDrawingBuffer) && SO.clear(SO.COLOR_BUFFER_BIT)
                    }
                    const HO = OO.clientWidth || OO.width,
                      IO = OO.clientHeight || OO.height,
                      kO = Math.max(1, Math.round(HO * uO)),
                      LO = Math.max(1, Math.round(IO * uO)),
                      gO = function(OO, DO, MO, TO, SO, HO) {
                        if (!OO || "function" != typeof OO.regionsFn) return;
                        let IO;
                        try {
                          IO = OO.regionsFn(DO)
                        } catch (OO) {
                          return MT
                        }
                        if (void 0 === IO) return;
                        if (!Array.isArray(IO) || !IO.every(TT)) return MT;
                        const uO = MO / SO,
                          kO = TO / HO;
                        return IO.filter((OO => OO.width > 0 && OO.height > 0)).map((OO => {
                          const DO = Math.floor(OO.x * uO),
                            MO = Math.floor(OO.y * kO);
                          return {
                            x: DO,
                            y: MO,
                            width: Math.ceil((OO.x + OO.width) * uO) - DO,
                            height: Math.ceil((OO.y + OO.height) * kO) - MO
                          }
                        }))
                      }(SO.canvasMasking, OO, kO, LO, HO, IO);
                    if ("skip-frame" === gO) return zO || (zO = !0, KT("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void aO.set(DO, !1);
                    const EO = yield createImageBitmap(OO, 1 > uO ? {
                      resizeWidth: kO,
                      resizeHeight: LO,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: kO,
                      resizeHeight: LO
                    });
                    QO.postMessage({
                      id: DO,
                      bitmap: EO,
                      width: kO,
                      height: LO,
                      displayWidth: HO,
                      displayHeight: IO,
                      dataURLOptions: SO.dataURLOptions,
                      maskRegions: gO
                    }, [EO])
                  } catch (OO) {
                    EO || (EO = !0, KT("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", OO)), aO.set(DO, !1)
                  }
                }
              })), function(OO) {
                return kO.apply(this, arguments)
              }))), xO = requestAnimationFrame(pO))
            };
            xO = requestAnimationFrame(pO), this.resetObservers = () => {
              var OO;
              kO(), cancelAnimationFrame(xO), null === (OO = QO.terminate) || void 0 === OO || OO.call(QO), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(OO, DO, MO, TO) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const SO = xT(OO, DO, MO, !1),
              HO = function(OO, DO, MO, TO, SO) {
                const HO = [],
                  IO = Object.getOwnPropertyNames(DO.CanvasRenderingContext2D.prototype);
                for (const uO of IO) try {
                  if ("function" != typeof DO.CanvasRenderingContext2D.prototype[uO]) continue;
                  const IO = RO(DO.CanvasRenderingContext2D.prototype, uO, (function(HO) {
                    return function() {
                      for (var IO = arguments.length, kO = new Array(IO), aO = 0; aO < IO; aO++) kO[aO] = arguments[aO];
                      return pM(this.canvas, MO, TO, !0) || setTimeout((() => {
                        let MO;
                        try {
                          MO = gT(kO, DO, this, SO)
                        } catch (OO) {
                          return
                        }
                        OO(this.canvas, {
                          type: LO["2D"],
                          property: uO,
                          args: MO
                        })
                      }), 0), HO.apply(this, kO)
                    }
                  }));
                  HO.push(IO)
                } catch (SO) {
                  const IO = gM(DO.CanvasRenderingContext2D.prototype, uO, {
                    set(DO) {
                      pM(this.canvas, MO, TO, !0) || OO(this.canvas, {
                        type: LO["2D"],
                        property: uO,
                        args: [DO],
                        setter: !0
                      })
                    }
                  });
                  HO.push(IO)
                }
                return () => {
                  HO.forEach((OO => OO()))
                }
              }(this.processMutation.bind(this), OO, DO, MO, TO),
              IO = function(OO, DO, MO, TO, SO) {
                const HO = [];
                return void 0 !== DO.WebGLRenderingContext && HO.push(...XT(DO.WebGLRenderingContext.prototype, LO.WebGL, OO, MO, TO, DO, SO)), void 0 !== DO.WebGL2RenderingContext && HO.push(...XT(DO.WebGL2RenderingContext.prototype, LO.WebGL2, OO, MO, TO, DO, SO)), () => {
                  HO.forEach((OO => OO()))
                }
              }(this.processMutation.bind(this), OO, DO, MO, TO);
            this.resetObservers = () => {
              SO(), HO(), IO()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const OO = DO => {
              this.rafStamps.latestId = DO, this.rafIdTimestamp = requestAnimationFrame(OO)
            };
            this.rafIdTimestamp = requestAnimationFrame(OO)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((OO, DO) => {
              const MO = this.mirror.getId(DO);
              this.flushPendingCanvasMutationFor(DO, MO)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(OO, DO) {
            if (this.frozen || this.locked) return;
            const MO = this.pendingCanvasMutations.get(OO);
            if (!MO || -1 === DO) return;
            const TO = MO.map((OO => function(OO, DO) {
                if (null == OO) return {};
                var MO, TO, SO = function(OO, DO) {
                  if (null == OO) return {};
                  var MO = {};
                  for (var TO in OO)
                    if ({}.hasOwnProperty.call(OO, TO)) {
                      if (DO.includes(TO)) continue;
                      MO[TO] = OO[TO]
                    } return MO
                }(OO, DO);
                if (Object.getOwnPropertySymbols) {
                  var HO = Object.getOwnPropertySymbols(OO);
                  for (TO = 0; HO.length > TO; TO++) DO.includes(MO = HO[TO]) || {}.propertyIsEnumerable.call(OO, MO) && (SO[MO] = OO[MO])
                }
                return SO
              }(OO, IO))),
              {
                type: SO
              } = MO[0];
            this.mutationCb({
              id: DO,
              type: SO,
              commands: TO
            }), this.pendingCanvasMutations.delete(OO)
          }
        },
        jT = class {
          constructor(OO) {
            var DO;
            SD(this, "trackedLinkElements", new WeakSet), SD(this, "pendingDeferredSheets", new Set), SD(this, "mutationCb", void 0), SD(this, "adoptedStyleSheetCb", void 0), SD(this, "maskAllElementAttributes", void 0), SD(this, "maskAttributeFn", void 0), SD(this, "styleMirror", new AM), this.mutationCb = OO.mutationCb, this.adoptedStyleSheetCb = OO.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (DO = OO.maskAllElementAttributes) && void 0 !== DO && DO, this.maskAttributeFn = OO.maskAttributeFn
          }
          attachLinkElement(OO, DO) {
            "_cssText" in DO.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: DO.id,
                attributes: DO.attributes
              }]
            }), this.trackLinkElement(OO)
          }
          beginDeferredLinkInlining(OO, DO) {
            if (-1 === DO || !OO.isConnected) return null;
            let MO = null,
              TO = null;
            try {
              TO = OO.sheet, TO && (MO = function(OO) {
                const DO = [];
                let MO = !1,
                  TO = null;
                const SO = new Map;

                function HO(OO) {
                  const SO = DO.pop();
                  if ("group" === SO.kind) {
                    if (null === OO) {
                      for (; DO.length > 0 && "group" === DO[DO.length - 1].kind;) DO.pop();
                      return void HO(null)
                    }
                    const MO = DO[DO.length - 1];
                    return MO.parts.push(OO), void(MO.index += 1)
                  }
                  if (!SO.importRule) return MO = !0, void(TO = OO);
                  IO(DO[DO.length - 1], SO.importRule, OO)
                }

                function IO(OO, DO, MO) {
                  try {
                    let SO;
                    try {
                      SO = MO || aD(DO)
                    } catch (OO) {
                      SO = DO.cssText
                    }
                    try {
                      var TO;
                      SO && (null === (TO = DO.styleSheet) || void 0 === TO ? void 0 : TO.href) && (SO = yD(SO, DO.styleSheet.href))
                    } catch (OO) {}
                    SO && OO.parts.push(SO), OO.index += 1
                  } catch (OO) {
                    HO(null)
                  }
                }

                function uO(OO) {
                  const MO = OO.rules[OO.index];
                  if ("sheet" === OO.kind && ED(MO)) {
                    const TO = SO.get(MO);
                    return null === TO ? (OO.parts.push(MO.cssText), void(OO.index += 1)) : TO ? void DO.push({
                      kind: "sheet",
                      sheet: TO.sheet,
                      rules: TO.rules,
                      sheetHref: TO.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: MO
                    }) : void IO(OO, MO, null)
                  }
                  if (function(OO, MO) {
                      try {
                        const TO = function(OO) {
                          const DO = OO;
                          if (!DO.cssRules || 0 === DO.cssRules.length) return null;
                          if (DO.media && "string" == typeof DO.media.mediaText) return `@media ${DO.media.mediaText} {`;
                          if (PD(OO)) {
                            if ("number" == typeof DO.type && 1 !== DO.type) return null;
                            const MO = DO.style ? DO.style.cssText : "";
                            return `${OO.selectorText} {${MO?" "+MO:""}`
                          }
                          if ("containerName" in DO) return "string" != typeof DO.containerQuery || DO.containerName && !xD.test(DO.containerName) ? null : `@container ${DO.containerName?`${DO.containerName} `:""}${DO.containerQuery} {`;
                          if ("string" == typeof DO.conditionText) {
                            let TO = "";
                            try {
                              var MO;
                              TO = (null === (MO = OO.constructor) || void 0 === MO ? void 0 : MO.name) || ""
                            } catch (OO) {
                              return null
                            }
                            return "" === TO || "Object" === TO || "CSSSupportsRule" === TO ? `@supports ${DO.conditionText} {` : null
                          }
                          return "string" == typeof DO.name ? "keyText" in DO.cssRules[0] ? xD.test(DO.name) ? `@keyframes ${DO.name} {` : null : "" === DO.name ? "@layer {" : XD.test(DO.name) ? `@layer ${DO.name} {` : null : null
                        }(OO);
                        if (null === TO) return !1;
                        const SO = MO.sheetHref;
                        return DO.push({
                          kind: "group",
                          rules: Array.from(OO.cssRules),
                          sheetHref: SO,
                          index: 0,
                          parts: [],
                          prelude: SO ? yD(TO, SO) : TO,
                          fixColons: "sheet" === MO.kind && PD(OO) && OO.selectorText.includes(":")
                        }), !0
                      } catch (OO) {
                        return !1
                      }
                    }(MO, OO)) return;
                  let TO = MO.cssText;
                  "sheet" === OO.kind && PD(MO) && MO.selectorText.includes(":") && (TO = zD(TO)), OO.parts.push(OO.sheetHref ? yD(TO, OO.sheetHref) : TO), OO.index += 1
                }
                return function(OO) {
                  try {
                    const MO = OO.rules || OO.cssRules;
                    if (!MO) return !1;
                    VO(MO);
                    let TO = OO.href;
                    !TO && OO.ownerNode && (TO = OO.ownerNode.baseURI);
                    const HO = Array.from(MO);
                    return DO.push({
                        kind: "sheet",
                        sheet: OO,
                        rules: HO,
                        sheetHref: TO,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(OO, DO) {
                        const MO = [{
                          sheet: DO,
                          rules: OO,
                          index: 0
                        }];
                        for (; MO.length > 0;) {
                          const DO = MO[MO.length - 1];
                          if (DO.index >= DO.rules.length) {
                            MO.pop();
                            continue
                          }
                          const TO = DO.rules[DO.index];
                          if (DO.index += 1, !ED(TO) || SO.has(TO)) continue;
                          let HO = null;
                          try {
                            HO = TO.styleSheet
                          } catch (OO) {
                            SO.set(TO, null);
                            continue
                          }
                          if (HO && !MO.some((OO => OO.sheet === HO))) try {
                            const OO = HO.rules || HO.cssRules;
                            if (!OO) continue;
                            VO(OO);
                            let DO = HO.href;
                            !DO && HO.ownerNode && (DO = HO.ownerNode.baseURI);
                            const IO = Array.from(OO);
                            SO.set(TO, {
                              sheet: HO,
                              rules: IO,
                              sheetHref: DO
                            }), MO.push({
                              sheet: HO,
                              rules: IO,
                              index: 0
                            })
                          } catch (OO) {}
                        }
                      }(HO, OO), !0
                  } catch (OO) {
                    return !1
                  }
                }(OO) || (MO = !0), {
                  advance(OO) {
                    if (MO) return !0;
                    const SO = eO();
                    let IO = OO > 0 ? OO : 1;
                    try {
                      for (; !MO && IO > 0;) {
                        const MO = DO[DO.length - 1];
                        if (MO.index >= MO.rules.length) {
                          let DO = null;
                          try {
                            if ("group" === MO.kind) {
                              const OO = MO.prelude + MO.parts.join("") + "}";
                              DO = MO.fixColons ? zD(OO) : OO
                            } else DO = kD(MO.parts.join(""))
                          } catch (OO) {}
                          HO(DO)
                        } else {
                          IO -= 1;
                          try {
                            uO(MO)
                          } catch (OO) {
                            HO(null)
                          }
                        }
                      }
                    } catch (OO) {
                      MO = !0, TO = null
                    } finally {
                      GO(eO() - SO)
                    }
                    return MO
                  },
                  text: () => MO ? TO : null,
                  remainingRules() {
                    if (MO) return 0;
                    let OO = 0;
                    for (const MO of DO) OO += MO.rules.length - MO.index;
                    return OO
                  }
                }
              }(TO))
            } catch (OO) {}
            if (!MO || !TO) return DD(), null;
            const SO = MO;
            let HO = !1;
            const IO = {
              sheet: TO,
              invalidate() {
                HO = !0
              }
            };
            this.pendingDeferredSheets.add(IO);
            let uO = !1;
            return {
              advance: MO => {
                if (uO) return !0;
                const kO = eO(),
                  aO = WO();
                let QO = !0;
                try {
                  if (HO) return uO = !0, DD(), !0;
                  if (!SO.advance(MO)) return QO = !1, !1;
                  uO = !0;
                  const IO = SO.text();
                  if (!OO.isConnected) return !0;
                  let kO = null;
                  try {
                    kO = OO.sheet
                  } catch (OO) {}
                  return kO !== TO ? (DD(), !0) : IO ? (this.emitCssTextMutation(OO, DO, IO), !0) : (DD(), !0)
                } finally {
                  QO && this.pendingDeferredSheets.delete(IO), fO(LO = eO() - kO, null != (gO = aO) ? gO : yO) || (FO.totalMs += LO, LO > FO.slowestSliceMs && (FO.slowestSliceMs = LO))
                }
                var LO, gO
              },
              remainingRules: () => SO.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(IO)
              }
            }
          }
          onCssomSheetMutation(OO) {
            if (OO && 0 !== this.pendingDeferredSheets.size)
              for (const DO of this.pendingDeferredSheets) DO.sheet === OO && (this.pendingDeferredSheets.delete(DO), DO.invalidate())
          }
          inlineDeferredLinkElement(OO, DO) {
            var MO;
            null === (MO = this.beginDeferredLinkInlining(OO, DO)) || void 0 === MO || MO.advance(1 / 0)
          }
          emitCssTextMutation(OO, DO, MO) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: DO,
                attributes: {
                  _cssText: KD({
                    element: OO,
                    name: "_cssText",
                    value: MO,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(OO) {
            this.trackedLinkElements.has(OO) || (this.trackedLinkElements.add(OO), this.trackStylesheetInLinkElement(OO))
          }
          adoptStyleSheets(OO, DO) {
            if (0 === OO.length) return;
            const MO = {
                id: DO,
                styleIds: []
              },
              TO = [];
            for (const SO of OO) {
              let OO;
              if (this.styleMirror.has(SO)) OO = this.styleMirror.getId(SO);
              else {
                const DO = this.styleMirror.add(SO);
                OO = DO;
                const MO = eO();
                try {
                  bO((() => {
                    try {
                      const OO = SO.rules || SO.cssRules;
                      OO && VO(OO)
                    } catch (OO) {}
                    TO.push({
                      styleId: DO,
                      rules: Array.from(SO.rules || CSSRule, ((OO, DO) => ({
                        rule: gD(OO, SO.href),
                        index: DO
                      })))
                    })
                  }))
                } finally {
                  GO(eO() - MO)
                }
              }
              MO.styleIds.push(OO)
            }
            TO.length > 0 && (MO.styles = TO), this.adoptedStyleSheetCb(MO)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), bD.forEach((OO => OO.abort())), bD.clear()
          }
          trackStylesheetInLinkElement(OO) {}
        },
        eT = class {
          constructor() {
            SD(this, "nodeMap", new WeakMap), SD(this, "active", !1)
          }
          inOtherBuffer(OO, DO) {
            const MO = this.nodeMap.get(OO);
            return MO && Array.from(MO).some((OO => OO !== DO))
          }
          add(OO, DO) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(OO, (this.nodeMap.get(OO) || new Set).add(DO))
          }
          destroy() {}
        },
        yT = !1;
      try {
        if (2 !== Array.from([1], (OO => 2 * OO))[0]) {
          var iT;
          const OO = document.createElement("iframe");
          document.body.appendChild(OO), Array.from = (null === (iT = OO.contentWindow) || void 0 === iT ? void 0 : iT.Array.from) || Array.from, document.body.removeChild(OO)
        }
      } catch (OO) {
        console.debug("Unable to override Array.from", OO)
      }
      var YT = new pD,
        WT = new Set([kO.Mutation, kO.MediaInteraction, kO.StyleSheetRule, kO.CanvasMutation, kO.Font, kO.Log, kO.StyleDeclaration, kO.AdoptedStyleSheet]);

      function fT(OO) {
        const DO = window;
        if ("function" == typeof DO.requestIdleCallback) {
          const MO = DO.requestIdleCallback(OO, {
            timeout: 2e3
          });
          return {
            cancel() {
              var OO;
              return null === (OO = DO.cancelIdleCallback) || void 0 === OO ? void 0 : OO.call(DO, MO)
            }
          }
        }
        const MO = setTimeout(OO, 250);
        return {
          cancel: () => clearTimeout(MO)
        }
      }

      function NT() {
        let OO, DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          MO = !1,
          SO = !1;
        const {
          emit: HO,
          checkoutEveryNms: IO,
          checkoutEveryNth: aO,
          blockClass: QO = "rr-block",
          blockSelector: LO = null,
          ignoreClass: gO = "rr-ignore",
          ignoreSelector: zO = null,
          maskTextClass: EO = "rr-mask",
          maskTextSelector: PO = null,
          inlineStylesheet: xO = !0,
          inlineStylesheetBudgetRules: XO,
          maskAllInputs: pO,
          maskInputOptions: wO,
          slimDOMOptions: CO,
          maskInputFn: ZO,
          maskTextFn: KO,
          maskAllElementAttributes: UO = !1,
          maskAttributeFn: sO,
          hooks: AO,
          packFn: RO,
          sampling: eO = {},
          dataURLOptions: yO = {},
          canvasResolutionScale: iO,
          canvasMasking: WO,
          mousemoveWait: fO,
          recordDOM: NO = !0,
          recordCanvas: lO = !1,
          recordCrossOriginIframes: dO = !1,
          recordAfter: qO = ("DOMContentLoaded" === DO.recordAfter ? DO.recordAfter : "load"),
          userTriggeredOnInput: hO = !1,
          collectFonts: rO = !1,
          inlineImages: cO = !1,
          plugins: JO,
          keepIframeSrcFn: BO = () => !1,
          ignoreCSSAttributes: mO = new Set([]),
          attributeFilter: FO,
          errorHandler: vO
        } = DO;
        ! function(OO) {
          yM = OO
        }(vO);
        const VO = TO({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, yO),
          bO = !dO || window.parent === window;
        let GO = !1;
        if (!bO) try {
          window.parent.document && (GO = !1)
        } catch (DO) {
          GO = !0
        }
        if (bO && !HO) throw new Error("emit function is required");
        if (!bO && !GO) return () => {};
        void 0 !== fO && void 0 === eO.mousemove && (eO.mousemove = fO), YT.reset();
        const nO = !0 === pO ? {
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
          } : void 0 !== wO ? wO : {
            password: !0
          },
          DD = TM(void 0 !== CO && CO);
        let TD;
        ! function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in OO && !OO.NodeList.prototype.forEach && (OO.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in OO && !OO.DOMTokenList.prototype.forEach && (OO.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let SD = 0;
        const HD = new Map;
        let ID, uD;
        const kD = OO => {
          for (const DO of JO || []) DO.eventProcessor && (OO = DO.eventProcessor(OO));
          return RO && !GO && (OO = RO(OO)), OO
        };
        UT = (OO, DO) => {
          var MO;
          const TO = OO;
          if (TO.timestamp = zM(), !(null === (MO = qM[0]) || void 0 === MO ? void 0 : MO.isFrozen()) || TO.type === uO.FullSnapshot || TO.type === uO.IncrementalSnapshot && WT.has(TO.data.source) || qM.forEach((OO => OO.unfreeze())), bO) null == HO || HO(kD(TO), DO);
          else if (GO) {
            const OO = {
              type: "rrweb",
              event: kD(TO),
              origin: window.location.origin,
              isCheckout: DO
            };
            window.parent.postMessage(OO, "*")
          }
          if (TO.type === uO.FullSnapshot) TD = TO, SD = 0;
          else if (TO.type === uO.IncrementalSnapshot) {
            if (TO.data.source === kO.Mutation && TO.data.isAttachIframe) return;
            SD++, (aO && SD >= aO || IO && TO.timestamp - TD.timestamp > IO) && sT(!0)
          }
        };
        const aD = OO => {
            if (OO.removes && OO.removes.length > 0) {
              const DO = OO.adds.length > 0 ? new Set(OO.adds.map((OO => OO.node.id))) : null,
                MO = new Set;
              if (OO.adds.length > 0)
                for (const TO of OO.adds) {
                  const OO = YT.fW(TO.node.id);
                  OO && "IFRAME" === OO.nodeName && MO.add(OO)
                }
              OO.removes.forEach((OO => {
                let {
                  id: TO
                } = OO;
                if (DO && DO.has(TO)) return;
                const SO = zD.getIframeElementById(TO);
                SO && MO.has(SO) ? zD.forgetIframeId(TO) : (null == ID || ID(TO), zD.removeIframeById(TO))
              })), null == uD || uD(), zD.cleanupDetachedIframes()
            }
            UT({
              type: uO.IncrementalSnapshot,
              data: TO({
                source: kO.Mutation
              }, OO)
            })
          },
          QD = OO => UT({
            type: uO.IncrementalSnapshot,
            data: TO({
              source: kO.Scroll
            }, OO)
          }),
          LD = OO => UT({
            type: uO.IncrementalSnapshot,
            data: TO({
              source: kO.CanvasMutation
            }, OO)
          }),
          gD = new jT({
            mutationCb: aD,
            adoptedStyleSheetCb: OO => UT({
              type: uO.IncrementalSnapshot,
              data: TO({
                source: kO.AdoptedStyleSheet
              }, OO)
            }),
            maskAllElementAttributes: UO,
            maskAttributeFn: sO
          }),
          zD = new OT({
            mirror: YT,
            mutationCb: aD,
            stylesheetManager: gD,
            recordCrossOriginIframes: dO,
            wrappedEmit: UT
          });
        for (const TO of JO || []) TO.getMirror && TO.getMirror({
          nodeMirror: YT,
          crossOriginIframeMirror: zD.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: zD.crossOriginIframeStyleMirror
        });
        const ED = new eT,
          PD = null == WO ? void 0 : WO.configured;
        AT = new RT({
          recordCanvas: lO,
          mutationCb: LD,
          win: window,
          blockClass: QO,
          blockSelector: LO,
          mirror: YT,
          sampling: eO.canvas,
          dataURLOptions: VO,
          resolutionScale: iO,
          canvasMasking: WO
        });
        const xD = new DT({
          mutationCb: aD,
          scrollCb: QD,
          bypassOptions: {
            blockClass: QO,
            blockSelector: LO,
            maskTextClass: EO,
            maskTextSelector: PO,
            inlineStylesheet: xO,
            maskInputOptions: nO,
            dataURLOptions: VO,
            maskTextFn: KO,
            maskInputFn: ZO,
            maskAllElementAttributes: UO,
            maskAttributeFn: sO,
            recordCanvas: lO,
            canvasMaskingConfigured: PD,
            inlineImages: cO,
            sampling: eO,
            slimDOMOptions: DD,
            iframeManager: zD,
            stylesheetManager: gD,
            canvasManager: AT,
            keepIframeSrcFn: BO,
            processedNodeManager: ED,
            attributeFilter: FO
          },
          mirror: YT
        });
        sT = function() {
          let DO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (NO) {
            tO(XO);
            try {
              if (UT({
                  type: uO.Meta,
                  data: {
                    href: window.location.href,
                    width: xM(),
                    height: PM()
                  }
                }, DO), MO) return;
              null == OO || OO.cancel(), OO = void 0, gD.reset(), xD.init(), qM.forEach((OO => OO.lock()));
              let TO = null,
                SO = [];
              try {
                TO = function(OO, DO) {
                  const {
                    mirror: MO = new pD,
                    blockClass: TO = "rr-block",
                    blockSelector: SO = null,
                    maskTextClass: HO = "rr-mask",
                    maskTextSelector: IO = null,
                    inlineStylesheet: uO = !0,
                    inlineImages: kO = !1,
                    recordCanvas: aO = !1,
                    canvasMaskingConfigured: QO,
                    maskAllInputs: LO = !1,
                    maskTextFn: gO,
                    maskInputFn: zO,
                    maskAllElementAttributes: EO = !1,
                    maskAttributeFn: PO,
                    slimDOM: xO = !1,
                    dataURLOptions: XO,
                    preserveWhiteSpace: pO,
                    onSerialize: wO,
                    onIframeLoad: CO,
                    iframeLoadTimeout: ZO,
                    onIframeListenerRegistered: KO,
                    onStylesheetLoad: UO,
                    stylesheetLoadTimeout: sO,
                    keepIframeSrcFn: AO = () => !1,
                    maxDepth: RO,
                    inlineStylesheetBudgetRules: jO
                  } = DO || {}, eO = !0 === LO ? {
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
                  } : !1 === LO ? {
                    password: !0
                  } : LO, yO = TM(xO);
                  tO(jO);
                  try {
                    return MM(OO, {
                      doc: OO,
                      mirror: MO,
                      blockClass: TO,
                      blockSelector: SO,
                      maskTextClass: HO,
                      maskTextSelector: IO,
                      skipChild: !1,
                      inlineStylesheet: uO,
                      maskInputOptions: eO,
                      maskTextFn: gO,
                      maskInputFn: zO,
                      maskAllElementAttributes: EO,
                      maskAttributeFn: PO,
                      slimDOMOptions: yO,
                      dataURLOptions: XO,
                      inlineImages: kO,
                      recordCanvas: aO,
                      canvasMaskingConfigured: QO,
                      preserveWhiteSpace: pO,
                      onSerialize: wO,
                      onIframeLoad: CO,
                      iframeLoadTimeout: ZO,
                      onIframeListenerRegistered: KO,
                      onStylesheetLoad: UO,
                      stylesheetLoadTimeout: sO,
                      keepIframeSrcFn: AO,
                      newlyAddedElement: !1,
                      maxDepth: RO
                    })
                  } finally {
                    oO()
                  }
                }(document, {
                  mirror: YT,
                  blockClass: QO,
                  blockSelector: LO,
                  maskTextClass: EO,
                  maskTextSelector: PO,
                  inlineStylesheet: xO,
                  maskAllInputs: nO,
                  inlineStylesheetBudgetRules: XO,
                  maskTextFn: KO,
                  maskInputFn: ZO,
                  maskAllElementAttributes: UO,
                  maskAttributeFn: sO,
                  slimDOM: DD,
                  dataURLOptions: VO,
                  recordCanvas: lO,
                  canvasMaskingConfigured: PD,
                  inlineImages: cO,
                  onSerialize(OO) {
                    KM(OO, YT) && zD.addIframe(OO), UM(OO, YT) && gD.trackLinkElement(OO), sM(OO) && xD.addShadowRoot(jO.shadowRoot(OO), document)
                  },
                  onIframeLoad(OO, DO) {
                    zD.attachIframe(OO, DO), xD.observeAttachShadow(OO)
                  },
                  onIframeListenerRegistered(OO, DO) {
                    zD.registerLoadListenerDisposer(OO, DO)
                  },
                  onStylesheetLoad(OO, DO) {
                    gD.attachLinkElement(OO, DO)
                  },
                  keepIframeSrcFn: BO
                })
              } finally {
                SO = OD()
              }
              if (MO) return;
              if (!TO) return console.warn("Failed to snapshot the document");
              if (UT({
                  type: uO.FullSnapshot,
                  data: {
                    node: TO,
                    initialOffset: EM(window)
                  }
                }, DO), MO) return;
              if (qM.forEach((OO => OO.unlock())), AT.onFullSnapshot(), SO.length) {
                const DO = function(OO, DO, MO) {
                  let TO = !1,
                    SO = null,
                    HO = 0,
                    IO = null;
                  const uO = () => null !== IO || OO.length > HO,
                    kO = () => {
                      const MO = OO[HO];
                      OO[HO] = null, HO += 1, MO && uM((() => {
                        IO = DO.beginDeferredLinkInlining(MO, YT.getId(MO))
                      }))
                    },
                    aO = () => {
                      if (!IO) return;
                      const OO = IO;
                      let DO = !0;
                      uM((() => {
                        DO = OO.advance(200)
                      })), DO && (IO = null)
                    },
                    QO = OO => {
                      if (SO = null, TO) return;
                      let DO = 0;
                      do {
                        try {
                          IO || kO(), aO()
                        } catch (OO) {
                          null == IO || IO.discard(), IO = null, MD(1)
                        }
                        DO += 1
                      } while (!TO && uO() && (OO ? !OO.didTimeout && OO.timeRemaining() > 5 : 10 > DO));
                      TO || (uO() ? SO = fT(QO) : MO())
                    };
                  return SO = fT(QO), {
                    cancel() {
                      TO = !0, null == IO || IO.discard(), IO = null, null == SO || SO.cancel(), SO = null
                    },
                    flush() {
                      if (TO) return;
                      TO = !0, null == SO || SO.cancel(), SO = null;
                      let DO = 0,
                        QO = 0;
                      for (; uO() && 50 > DO;) {
                        IO || kO();
                        const MO = IO;
                        if (MO)
                          if (Math.floor(MO.remainingRules() / 200) + 1 > 50 - DO) MO.discard(), IO = null, QO += 1;
                          else {
                            try {
                              aO()
                            } catch (OO) {
                              null == IO || IO.discard(), IO = null, QO += 1
                            }
                            DO += 1
                          }
                      }
                      if (uO() || QO > 0) {
                        let DO = QO + (null !== IO ? 1 : 0);
                        for (let MO = HO; OO.length > MO; MO++) null !== OO[MO] && (DO += 1);
                        MD(DO), null == IO || IO.discard(), IO = null
                      }
                      MO()
                    }
                  }
                }(SO, gD, (() => {
                  OO === DO && (OO = void 0)
                }));
                OO = DO
              }
              dO && zD.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && gD.adoptStyleSheets(document.adoptedStyleSheets, YT.getId(document))
            } finally {
              oO()
            }
          }
        };
        try {
          const DO = [];
          DO.push(HM("pagehide", (() => {
            try {
              null == OO || OO.flush()
            } catch (DO) {}
            OO = void 0
          }), window));
          for (const OO of ["visibilitychange", "freeze", "resume"]) DO.push(HM(OO, YO, document));
          ID = OO => {
            const MO = HD.get(OO);
            MO && (MO.forEach((OO => {
              uM(OO);
              const MO = DO.indexOf(OO); - 1 !== MO && DO.splice(MO, 1)
            })), HD.delete(OO))
          }, uD = () => {
            for (const [DO] of HD) {
              const MO = YT.fW(DO);
              if (MO) try {
                MO.contentDocument && MO.contentDocument.defaultView || null == ID || ID(DO)
              } catch (OO) {
                null == ID || ID(DO)
              } else null == ID || ID(DO)
            }
          };
          const HO = OO => {
            var DO;
            return dM(VM)({
              mutationCb: aD,
              mousemoveCb: (OO, DO) => UT({
                type: uO.IncrementalSnapshot,
                data: {
                  source: DO,
                  positions: OO
                }
              }),
              mouseInteractionCb: OO => UT({
                type: uO.IncrementalSnapshot,
                data: TO({
                  source: kO.MouseInteraction
                }, OO)
              }),
              scrollCb: QD,
              viewportResizeCb: OO => UT({
                type: uO.IncrementalSnapshot,
                data: TO({
                  source: kO.ViewportResize
                }, OO)
              }),
              inputCb: OO => UT({
                type: uO.IncrementalSnapshot,
                data: TO({
                  source: kO.Input
                }, OO)
              }),
              mediaInteractionCb: OO => UT({
                type: uO.IncrementalSnapshot,
                data: TO({
                  source: kO.MediaInteraction
                }, OO)
              }),
              styleSheetRuleCb: OO => UT({
                type: uO.IncrementalSnapshot,
                data: TO({
                  source: kO.StyleSheetRule
                }, OO)
              }),
              styleDeclarationCb: OO => UT({
                type: uO.IncrementalSnapshot,
                data: TO({
                  source: kO.StyleDeclaration
                }, OO)
              }),
              canvasMutationCb: LD,
              fontCb: OO => UT({
                type: uO.IncrementalSnapshot,
                data: TO({
                  source: kO.Font
                }, OO)
              }),
              selectionCb(OO) {
                UT({
                  type: uO.IncrementalSnapshot,
                  data: TO({
                    source: kO.Selection
                  }, OO)
                })
              },
              customElementCb(OO) {
                UT({
                  type: uO.IncrementalSnapshot,
                  data: TO({
                    source: kO.CustomElement
                  }, OO)
                })
              },
              blockClass: QO,
              ignoreClass: gO,
              ignoreSelector: zO,
              maskTextClass: EO,
              maskTextSelector: PO,
              maskInputOptions: nO,
              inlineStylesheet: xO,
              sampling: eO,
              recordDOM: NO,
              recordCanvas: lO,
              canvasMaskingConfigured: PD,
              inlineImages: cO,
              userTriggeredOnInput: hO,
              collectFonts: rO,
              doc: OO,
              maskInputFn: ZO,
              maskTextFn: KO,
              maskAllElementAttributes: UO,
              maskAttributeFn: sO,
              keepIframeSrcFn: BO,
              blockSelector: LO,
              slimDOMOptions: DD,
              dataURLOptions: VO,
              mirror: YT,
              iframeManager: zD,
              stylesheetManager: gD,
              shadowDomManager: xD,
              processedNodeManager: ED,
              canvasManager: AT,
              ignoreCSSAttributes: mO,
              attributeFilter: FO,
              plugins: (null == JO || null === (DO = JO.filter((OO => OO.observer))) || void 0 === DO ? void 0 : DO.map((OO => ({
                name: OO.name,
                observer: OO.observer,
                options: OO.options,
                callback: DO => UT({
                  type: uO.Plugin,
                  data: {
                    plugin: OO.name,
                    payload: DO
                  }
                })
              })))) || []
            }, AO)
          };
          zD.addLoadListener((OO => {
            try {
              const MO = YT.getId(OO),
                TO = HO(OO.contentDocument);
              if ("function" == typeof TO && (DO.push(TO), -1 !== MO)) {
                let OO = HD.get(MO);
                OO || (OO = new Set, HD.set(MO, OO)), OO.add(TO)
              }
            } catch (DO) {
              console.warn(DO)
            }
          })), zD.addPageHideListener((OO => {
            const DO = YT.getId(OO);
            null == ID || ID(DO), JM(OO)
          }));
          let IO = -1;
          const aO = OO => UT({
              type: uO.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: OO
              }
            }),
            XO = () => {
              var OO, DO, MO, TO;
              const SO = document,
                HO = null !== (OO = null !== (DO = null !== (MO = null !== (TO = SO.fullscreenElement) && void 0 !== TO ? TO : SO.webkitFullscreenElement) && void 0 !== MO ? MO : SO.mozFullScreenElement) && void 0 !== DO ? DO : SO.msFullscreenElement) && void 0 !== OO ? OO : null,
                uO = HO ? YT.getId(HO) : -1;
              uO !== IO && (-1 !== IO && aO({
                id: IO,
                enter: !1
              }), IO = uO, -1 !== uO && aO({
                id: uO,
                enter: !0
              }))
            },
            pO = () => {
              if (MO || SO) return;
              if (SO = !0, sT(), MO) return;
              const OO = HO(document);
              MO ? "function" == typeof OO && kM([OO]) : ("function" == typeof OO && DO.push(OO), DO.push(HM("fullscreenchange", XO)), DO.push(HM("webkitfullscreenchange", XO)), DO.push(HM("mozfullscreenchange", XO)), DO.push(HM("MSFullscreenChange", XO)), yT = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? pO() : (DO.push(HM("DOMContentLoaded", (() => {
            UT({
              type: uO.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === qO && setTimeout(pO, 0)
          }))), DO.push(HM("load", (() => {
            UT({
              type: uO.Load,
              data: {}
            }), "load" === qO && pO()
          }), window))), () => {
            MO = !0;
            try {
              null == OO || OO.flush()
            } catch (DO) {}
            OO = void 0, kM(DO), ED.destroy(), zD.removeLoadListener(), zD.destroy(), HD.clear(), xD.reset(), YT.reset(), yT = !1, yM = void 0
          }
        } catch (DO) {
          console.warn(DO)
        }
      }
      NT.addCustomEvent = (OO, DO) => {
        if (!yT) throw new Error("please add custom event after start recording");
        UT({
          type: uO.Custom,
          data: {
            tag: OO,
            payload: DO
          }
        })
      }, NT.freezePage = () => {
        qM.forEach((OO => OO.freeze()))
      }, NT.takeFullSnapshot = OO => {
        if (!yT) throw new Error("please take full snapshot after start recording");
        sT(OO)
      }, NT.isRecording = () => yT, NT.mirror = YT, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var lT = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${lT.source}`, "i"), new RegExp(lT.source, "gi"), "0".repeat(32), "0".repeat(16);
      var dT = Object.create(null);

      function qT(OO) {
        return qT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
          return typeof OO
        } : function(OO) {
          return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
        }, qT(OO)
      }

      function hT(OO, DO, MO) {
        return (DO = function(OO) {
          var DO = function(OO) {
            if ("object" != qT(OO) || !OO) return OO;
            var DO = OO[Symbol.toPrimitive];
            if (void 0 !== DO) {
              var MO = DO.call(OO, "string");
              if ("object" != qT(MO)) return MO;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(OO)
          }(OO);
          return "symbol" == qT(DO) ? DO : DO + ""
        }(DO)) in OO ? Object.defineProperty(OO, DO, {
          value: MO,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : OO[DO] = MO, OO
      }
      dT.Node = Object.create(null), dT.ShadowRoot = Object.create(null), dT.MutationObserver = Object.create(null), dT.Element = Object.create(null);
      var rT = class {
          constructor(OO) {
            hT(this, "fileName", void 0), hT(this, "functionName", void 0), hT(this, "lineNumber", void 0), hT(this, "columnNumber", void 0), this.fileName = OO.fileName || "", this.functionName = OO.functionName || "", this.lineNumber = OO.lineNumber, this.columnNumber = OO.columnNumber
          }
          toString() {
            const OO = this.lineNumber || "",
              DO = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${OO}:${DO})` : `${this.fileName}:${OO}:${DO}`
          }
        },
        cT = /(^|@)\S+:\d+/,
        JT = /^\s*at .*(\S+:\d+|\(native\))/m,
        BT = /^(eval@)?(\[native code])?$/,
        mT = {
          parse(OO) {
            return OO ? void 0 !== OO.stacktrace || void 0 !== OO["opera#sourceloc"] ? this.parseOpera(OO) : OO.stack && OO.stack.match(JT) ? this.parseV8OrIE(OO) : OO.stack ? this.parseFFOrSafari(OO) : [] : []
          },
          extractLocation(OO) {
            if (-1 === OO.indexOf(":")) return [OO];
            const DO = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(OO.replace(/[()]/g, ""));
            if (!DO) throw new Error(`Cannot parse given url: ${OO}`);
            return [DO[1], DO[2] || void 0, DO[3] || void 0]
          },
          parseV8OrIE(OO) {
            return OO.stack.split("\n").filter((function(OO) {
              return !!OO.match(JT)
            }), this).map((function(OO) {
              OO.indexOf("(eval ") > -1 && (OO = OO.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let DO = OO.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const MO = DO.match(/ (\((.+):(\d+):(\d+)\)$)/);
              DO = MO ? DO.replace(MO[0], "") : DO;
              const TO = DO.split(/\s+/).slice(1),
                SO = this.extractLocation(MO ? MO[1] : TO.pop());
              return new rT({
                functionName: TO.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(SO[0]) > -1 ? void 0 : SO[0],
                lineNumber: SO[1],
                columnNumber: SO[2]
              })
            }), this)
          },
          parseFFOrSafari(OO) {
            return OO.stack.split("\n").filter((function(OO) {
              return !OO.match(BT)
            }), this).map((function(OO) {
              if (OO.indexOf(" > eval") > -1 && (OO = OO.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === OO.indexOf("@") && -1 === OO.indexOf(":")) return new rT({
                functionName: OO
              });
              {
                const DO = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  MO = OO.match(DO),
                  TO = MO && MO[1] ? MO[1] : void 0,
                  SO = this.extractLocation(OO.replace(DO, ""));
                return new rT({
                  functionName: TO,
                  fileName: SO[0],
                  lineNumber: SO[1],
                  columnNumber: SO[2]
                })
              }
            }), this)
          },
          parseOpera(OO) {
            return !OO.stacktrace || OO.message.indexOf("\n") > -1 && OO.message.split("\n").length > OO.stacktrace.split("\n").length ? this.parseOpera9(OO) : OO.stack ? this.parseOpera11(OO) : this.parseOpera10(OO)
          },
          parseOpera9(OO) {
            const DO = /Line (\d+).*script (?:in )?(\S+)/i,
              MO = OO.message.split("\n"),
              TO = [];
            for (let SO = 2, HO = MO.length; HO > SO; SO += 2) {
              const OO = DO.exec(MO[SO]);
              OO && TO.push(new rT({
                fileName: OO[2],
                lineNumber: parseFloat(OO[1])
              }))
            }
            return TO
          },
          parseOpera10(OO) {
            const DO = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              MO = OO.stacktrace.split("\n"),
              TO = [];
            for (let SO = 0, HO = MO.length; HO > SO; SO += 2) {
              const OO = DO.exec(MO[SO]);
              OO && TO.push(new rT({
                functionName: OO[3] || void 0,
                fileName: OO[2],
                lineNumber: parseFloat(OO[1])
              }))
            }
            return TO
          },
          parseOpera11(OO) {
            return OO.stack.split("\n").filter((function(OO) {
              return !!OO.match(cT) && !OO.match(/^Error created at/)
            }), this).map((function(OO) {
              const DO = OO.split("@"),
                MO = this.extractLocation(DO.pop());
              return new rT({
                functionName: (DO.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: MO[0],
                lineNumber: MO[1],
                columnNumber: MO[2]
              })
            }), this)
          }
        };

      function FT(OO) {
        if (!OO || !OO.outerHTML) return "";
        let DO = "";
        for (; OO.parentElement;) {
          let MO = OO.localName;
          if (!MO) break;
          MO = MO.toLowerCase();
          const TO = OO.parentElement,
            SO = [];
          if (TO.children && TO.children.length > 0)
            for (let OO = 0; TO.children.length > OO; OO++) {
              const DO = TO.children[OO];
              DO.localName && DO.localName.toLowerCase && DO.localName.toLowerCase() === MO && SO.push(DO)
            }
          SO.length > 1 && (MO += `:eq(${SO.indexOf(OO)})`), DO = MO + (DO ? ">" + DO : ""), OO = TO
        }
        return DO
      }

      function tT(OO) {
        return Array.isArray(OO)
      }

      function oT(OO) {
        return "object" == typeof OO && null !== OO && !tT(OO)
      }

      function vT(OO, DO) {
        if (0 === DO) return !0;
        const MO = Object.keys(OO);
        for (const TO of MO)
          if (oT(OO[TO]) && vT(OO[TO], DO - 1)) return !0;
        return !1
      }

      function VT(OO, DO) {
        const MO = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(MO, DO);
        const TO = [],
          SO = [];
        return JSON.stringify(OO, (function(OO, DO) {
          if (TO.length > 0) {
            const MO = TO.indexOf(this);
            ~MO ? TO.splice(MO + 1) : TO.push(this), ~MO ? SO.splice(MO, 1 / 0, OO) : SO.push(OO), ~TO.indexOf(DO) && (DO = TO[0] === DO ? "[Circular ~]" : "[Circular ~." + SO.slice(0, TO.indexOf(DO)).join(".") + "]")
          } else TO.push(DO);
          if (null === DO) return DO;
          if (void 0 === DO) return "undefined";
          if (oT(HO = DO) && Object.keys(HO).length > MO.numOfKeysLimit || "function" == typeof HO || oT(HO) && vT(HO, MO.depthOfLimit)) return function(OO) {
            let DO = OO.toString();
            return MO.stringLengthLimit && DO.length > MO.stringLengthLimit && (DO = `${DO.slice(0,MO.stringLengthLimit)}...`), DO
          }(DO);
          var HO;
          if ("bigint" == typeof DO) return DO.toString() + "n";
          if (DO instanceof Event) {
            const OO = {};
            for (const MO in DO) {
              const TO = DO[MO];
              OO[MO] = tT(TO) ? FT(TO.length ? TO[0] : null) : TO
            }
            return OO
          }
          return DO instanceof Node ? DO instanceof HTMLElement ? DO ? DO.outerHTML : "" : DO.nodeName : DO instanceof Error ? DO.stack ? DO.stack + "\nEnd of stack for Error object" : DO.name + ": " + DO.message : DO
        }))
      }
      var bT = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function GT(OO, DO, MO) {
        const TO = MO ? Object.assign({}, bT, MO) : bT,
          SO = TO.logger;
        if (!SO) return () => {};
        let HO;
        HO = "string" == typeof SO ? DO[SO] : SO;
        let IO = 0,
          uO = !1,
          kO = !0;
        const aO = [];
        if (TO.level.includes("error")) {
          const MO = DO => {
            const MO = DO.message;
            OO({
              level: "error",
              trace: mT.parse(DO.error).map((OO => OO.toString())),
              payload: [VT(MO, TO.stringifyOptions)]
            })
          };
          DO.addEventListener("error", MO), aO.push((() => {
            DO.removeEventListener("error", MO)
          }));
          const SO = DO => {
            let MO, SO;
            DO.reason instanceof Error ? (MO = DO.reason, SO = [VT(`Uncaught (in promise) ${MO.name}: ${MO.message}`, TO.stringifyOptions)]) : (MO = new Error, SO = [VT("Uncaught (in promise)", TO.stringifyOptions), VT(DO.reason, TO.stringifyOptions)]), OO({
              level: "error",
              trace: mT.parse(MO).map((OO => OO.toString())),
              payload: SO
            })
          };
          DO.addEventListener("unhandledrejection", SO), aO.push((() => {
            DO.removeEventListener("unhandledrejection", SO)
          }))
        }
        for (const LO of TO.level) aO.push(QO(HO, LO));
        return () => {
          kO = !1, aO.forEach((OO => OO()))
        };

        function QO(DO, MO) {
          return DO[MO] ? function(SO, HO) {
            try {
              if (!(HO in SO)) return () => {};
              const aO = SO[HO],
                QO = {
                  next: aO
                },
                LO = (SO => function() {
                  for (var HO = arguments.length, aO = new Array(HO), QO = 0; QO < HO; QO++) aO[QO] = arguments[QO];
                  if (SO.apply(DO, aO), kO && !("assert" === MO && aO[0] || uO)) {
                    uO = !0;
                    try {
                      const DO = mT.parse(new Error).map((OO => OO.toString())).splice(1),
                        SO = ("assert" === MO ? aO.slice(1) : aO).map((OO => VT(OO, TO.stringifyOptions)));
                      IO++, TO.lengthThreshold > IO ? OO({
                        level: MO,
                        trace: DO,
                        payload: SO
                      }) : IO === TO.lengthThreshold && OO({
                        level: "warn",
                        trace: [],
                        payload: [VT("The number of log records reached the threshold.")]
                      })
                    } catch (OO) {
                      SO.apply(DO, ["rrweb logger error:", OO, ...aO])
                    } finally {
                      uO = !1
                    }
                  }
                })((function() {
                  for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
                  return QO.next.apply(this, DO)
                }));
              return "function" == typeof LO && (LO.prototype = LO.prototype || {}, Object.defineProperties(LO, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: aO
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: QO
                }
              })), SO[HO] = LO, () => {
                if (SO[HO] === LO) return void(SO[HO] = QO.next);
                const OO = OO => {
                  var DO;
                  return "function" == typeof OO ? null !== (DO = OO.__rrweb_layer__) && void 0 !== DO ? DO : OO.__posthog_layer__ : void 0
                };
                let DO = SO[HO],
                  MO = OO(DO);
                for (; MO;) {
                  if (MO.next === LO) return void(MO.next = QO.next);
                  DO = MO.next, MO = OO(DO)
                }
              }
            } catch (OO) {
              return () => {}
            }
          }(DO, MO) : () => {}
        }
      }
      const nT = "u" > typeof window ? window : void 0,
        OS = "u" > typeof globalThis ? globalThis : nT,
        DS = null == OS ? void 0 : OS.document,
        MS = null == OS ? void 0 : OS.location;
      null != OS && OS.XMLHttpRequest && new OS.XMLHttpRequest;
      const TS = "undefined" != typeof globalThis ? globalThis : nT;
      TS && "undefined" == typeof self && (TS.self = TS), TS && "undefined" == typeof File && (TS.File = function() {});
      const SS = null != nT ? nT : {},
        HS = Object.prototype,
        IS = HS.hasOwnProperty,
        uS = HS.toString,
        kS = Array.isArray || function(OO) {
          return "[object Array]" === uS.call(OO)
        },
        aS = OO => "function" == typeof OO,
        QS = OO => OO === Object(OO) && !kS(OO),
        LS = OO => void 0 === OO,
        gS = OO => "[object String]" == uS.call(OO),
        zS = OO => null === OO,
        ES = OO => LS(OO) || zS(OO),
        PS = OO => "[object Number]" == uS.call(OO) && OO == OO,
        xS = OO => "[object Boolean]" === uS.call(OO),
        XS = OO => OO instanceof FormData;

      function pS(OO, DO, MO, TO, SO) {
        return DO > MO && (TO.warn("min cannot be greater than max."), DO = MO), PS(OO) ? OO > MO ? (TO.warn(" cannot be  greater than max: " + MO + ". Using max value instead."), MO) : DO > OO ? (TO.warn(" cannot be less than min: " + DO + ". Using min value instead."), DO) : OO : (TO.warn(" must be a number. using max or fallback. max: " + MO + ", fallback: " + SO), pS(null != SO ? SO : MO, DO, MO, TO))
      }
      var wS = class {
        constructor(OO) {
          this.C = {}, this.I = OO.I, this.R = pS(OO.bucketSize, 0, 100, OO.A), this.$ = pS(OO.refillRate, 0, this.R, OO.A), this.O = pS(OO.refillInterval, 0, 864e5, OO.A)
        }
        F(OO, DO) {
          const MO = Math.floor((DO - OO.lastAccess) / this.O);
          MO > 0 && (OO.tokens = Math.min(OO.tokens + MO * this.$, this.R), OO.lastAccess = OO.lastAccess + MO * this.O)
        }
        consumeRateLimit(OO) {
          var DO;
          const MO = Date.now(),
            TO = String(OO);
          let SO = this.C[TO];
          return SO ? this.F(SO, MO) : (SO = {
            tokens: this.R,
            lastAccess: MO
          }, this.C[TO] = SO), 0 === SO.tokens || (SO.tokens--, 0 === SO.tokens && (null === (DO = this.I) || void 0 === DO || DO.call(this, OO)), 0 === SO.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function CS(OO) {
        return OO ? OO.split("#")[0] : OO
      }
      const ZS = "NativeGzipValidationError";
      let KS;
      const US = OO => {
          throw function(OO, DO) {
            const MO = new Error(DO);
            try {
              Object.defineProperty(MO, "name", {
                value: OO,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (OO) {}
            return MO
          }(ZS, `Native gzip produced invalid output: ${OO}`)
        },
        sS = (AS = HO((function*(OO, DO) {
          18 > OO.size && US("too-short");
          const MO = new Uint8Array(yield OO.slice(0, 10).arrayBuffer());
          var TO;
          (2 > (TO = MO).length || 31 !== TO[0] || 139 !== TO[1] || 8 !== MO[2]) && US("invalid-header");
          const SO = new DataView(yield OO.slice(OO.size - 8).arrayBuffer());
          SO.getUint32(0, !0) !== (OO => {
            const DO = (() => {
              if (KS) return KS;
              KS = [];
              for (let OO = 0; 256 > OO; OO++) {
                let DO = OO;
                for (let OO = 0; 8 > OO; OO++) DO = 1 & DO ? 3988292384 ^ DO >>> 1 : DO >>> 1;
                KS[OO] = DO >>> 0
              }
              return KS
            })();
            let MO = 4294967295;
            for (let TO = 0; OO.length > TO; TO++) MO = DO[255 & (MO ^ OO[TO])] ^ MO >>> 8;
            return (4294967295 ^ MO) >>> 0
          })(DO) && US("invalid-crc");
          const HO = DO.length >>> 0;
          SO.getUint32(4, !0) !== HO && US("invalid-size")
        })), function(OO, DO) {
          return AS.apply(this, arguments)
        });
      var AS;

      function RS() {
        return RS = HO((function*(OO) {
          let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            MO = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const DO = (new TextEncoder).encode(OO),
              MO = new globalThis.CompressionStream("gzip"),
              SO = MO.writable.getWriter(),
              IO = SO.write(DO).then((() => SO.close())).catch((TO = HO((function*(OO) {
                try {
                  yield SO.abort(OO)
                } catch (OO) {}
                throw OO
              })), function(OO) {
                return TO.apply(this, arguments)
              })),
              uO = new Response(MO.readable).blob(),
              [kO] = yield Promise.all([uO, IO]);
            return yield sS(kO, DO), kO
          } catch (OO) {
            if (null == MO ? void 0 : MO.rethrow) throw OO;
            return DO && console.error("Failed to gzip compress data", OO), null
          }
          var TO
        })), RS.apply(this, arguments)
      }
      const jS = "0.9.4",
        eS = {
          DEBUG: !1,
          LIB_VERSION: jS,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: jS
        },
        yS = function(OO) {
          let {
            debugEnabled: DO
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const MO = {
            N(MO) {
              let TO;
              try {
                TO = typeof window > "u" ? void 0 : window
              } catch (OO) {
                return
              }
              for (var SO = arguments.length, HO = new Array(SO > 1 ? SO - 1 : 0), IO = 1; IO < SO; IO++) HO[IO - 1] = arguments[IO];
              TO && (eS.DEBUG || TO.POSTHOG_DEBUG || DO) && !LS(TO.console) && TO.console && ("__rrweb_original__" in TO.console[MO] ? TO.console[MO].__rrweb_original__ : TO.console[MO])(OO, ...HO)
            },
            debug() {
              for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
              MO.N("debug", ...DO)
            },
            info() {
              for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
              MO.N("log", ...DO)
            },
            warn() {
              for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
              MO.N("warn", ...DO)
            },
            error() {
              for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
              MO.N("error", ...DO)
            },
            critical() {
              for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
              console.error(OO, ...MO)
            },
            uninitializedWarning(OO) {
              MO.error(`You must initialize PostHog before calling ${OO}`)
            },
            createLogger: (DO, MO) => yS(`${OO} ${DO}`, MO)
          };
          return MO
        },
        iS = yS("[PostHog.js]"),
        YS = iS.createLogger;

      function WS(OO, DO) {
        if (!ES(OO))
          if (kS(OO)) OO.forEach(DO);
          else if (XS(OO)) OO.forEach(((OO, MO) => DO(OO, MO)));
        else
          for (const MO in OO) IS.call(OO, MO) && DO(OO[MO], MO)
      }

      function fS(OO, DO, MO, TO) {
        const {
          capture: SO = !1,
          passive: HO = !0
        } = null != TO ? TO : {};
        null == OO || OO.addEventListener(DO, MO, {
          capture: SO,
          passive: HO
        })
      }
      const NS = ["localhost", "127.0.0.1"],
        lS = OO => {
          const DO = null == DS ? void 0 : DS.createElement("a");
          return LS(DO) ? null : (DO.href = OO, DO)
        },
        dS = () => {},
        qS = OO => {
          var DO;
          if (aS(OO)) return null !== (DO = OO.__posthog_layer__) && void 0 !== DO ? DO : OO.__rrweb_layer__
        };

      function hS(OO, DO, MO) {
        try {
          if (!(DO in OO)) return dS;
          const TO = {
              next: OO[DO]
            },
            SO = MO((function() {
              for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
              return TO.next.apply(this, DO)
            }));
          return aS(SO) && (SO.prototype = SO.prototype || {}, Object.defineProperties(SO, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: TO
            }
          })), OO[DO] = SO, () => {
            if (OO[DO] === SO) return void(OO[DO] = TO.next);
            let MO = OO[DO],
              HO = qS(MO);
            for (; HO;) {
              if (HO.next === SO) return void(HO.next = TO.next);
              MO = HO.next, HO = qS(MO)
            }
          }
        } catch (OO) {
          return dS
        }
      }

      function rS(OO, DO) {
        var MO;
        const TO = function(OO) {
            try {
              return "string" == typeof OO ? new URL(OO).hostname : "url" in OO ? new URL(OO.url).hostname : OO.hostname
            } catch (OO) {
              return null
            }
          }(OO),
          SO = {
            hostname: TO,
            isHostDenied: !1
          };
        if (!(null === (MO = DO.payloadHostDenyList) || void 0 === MO ? void 0 : MO.length) || !(null == TO ? void 0 : TO.trim().length)) return SO;
        for (const HO of DO.payloadHostDenyList)
          if (TO.endsWith(HO)) return {
            hostname: TO,
            isHostDenied: !0
          };
        return SO
      }

      function cS(OO) {
        var DO;
        const MO = null == nT || null === (DO = nT.location) || void 0 === DO ? void 0 : DO.href;
        return LS(MO) ? void 0 : function(OO, DO) {
          var MO;
          const TO = null == OO || null === (MO = OO.config) || void 0 === MO ? void 0 : MO.get_current_url;
          if (!aS(TO)) return DO;
          try {
            const OO = TO(DO);
            return gS(OO) && OO ? OO : DO
          } catch (OO) {
            return iS.error("Error in get_current_url, falling back to window.location.href", OO), DO
          }
        }(OO, MO)
      }
      const JS = "$stored_person_properties",
        BS = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        mS = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        FS = [16, 15, 14, 13],
        tS = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        oS = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        vS = /[0-9A-Za-z_]/;

      function VS(OO) {
        let DO = 0,
          MO = !1;
        for (let TO = OO.length - 1; TO >= 0; TO--) {
          let SO = OO.charCodeAt(TO) - 48;
          MO && (SO *= 2, SO > 9 && (SO -= 9)), DO += SO, MO = !MO
        }
        return DO % 10 == 0
      }
      const bS = 1e6;

      function GS(OO) {
        var DO;
        return Math.min(bS, null !== (DO = OO.payloadSizeLimitBytes) && void 0 !== DO ? DO : bS)
      }
      const nS = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: OO => OO,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: bS,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        OH = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        DH = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        MH = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        TH = OO => {
          ES(OO) || WS(Object.keys(OO), (DO => {
            (OO => {
              const DO = OO.toLowerCase();
              return OH.includes(DO) || MH.some((OO => DO.includes(OO)))
            })(DO) && (OO[DO] = "redacted")
          }))
        },
        SH = ["/s/", "/e/", "/i/"];

      function HH(OO, DO, MO, TO) {
        if (ES(OO)) return OO;
        let SO = (null == DO ? void 0 : DO["content-length"]) || function(OO) {
          return new Blob([OO]).size
        }(OO);
        return gS(SO) && (SO = parseInt(SO)), SO > MO ? `[SessionRecording] ${TO} body too large to record (${SO} bytes)` : OO
      }

      function IH(OO, DO) {
        if (ES(OO)) return OO;
        let MO = OO;
        return function(OO) {
          let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (ES(OO)) return !1;
          if (gS(OO)) {
            if (OO = OO.trim(), DO ? BS.test((OO || "").replace(/[- ]/g, "")) : function(OO) {
                let DO;
                for (mS.lastIndex = 0; DO = mS.exec(OO);) {
                  const OO = DO[2];
                  if (!OO) continue;
                  const MO = OO.replace(/[- ]/g, "");
                  for (let DO = 0; MO.length > DO; DO++)
                    for (const OO of FS) {
                      const TO = DO + OO;
                      if (MO.length >= TO) {
                        const OO = MO.slice(DO, TO);
                        if (BS.test(OO) && VS(OO)) return !0
                      }
                    }
                }
                return !1
              }(OO)) return !1;
            if (DO ? tS.test(OO) : function(OO) {
                let DO;
                for (oS.lastIndex = 0; DO = oS.exec(OO);) {
                  const OO = DO[1],
                    MO = DO[3];
                  if (!(OO && MO && vS.test(OO) && vS.test(MO))) return !0
                }
                return !1
              }(OO)) return !1
          }
          return !0
        }(MO, !1) || (MO = "[SessionRecording] " + DO + " body redacted"), WS(DH, (OO => {
          (null == MO ? void 0 : MO.length) && -1 !== (null == MO ? void 0 : MO.indexOf(OO)) && (MO = "[SessionRecording] " + DO + " body redacted as might contain: " + OO)
        })), MO
      }
      const uH = new WeakSet,
        kH = YS("[Recorder]"),
        aH = OO => "navigation" === OO.entryType,
        QH = OO => "resource" === OO.entryType,
        LH = () => {};

      function gH(OO, DO) {
        var MO;
        return aH(DO) && "complete" === (null === (MO = OO.document) || void 0 === MO ? void 0 : MO.readyState) && DO.loadEventEnd > 0
      }

      function zH(OO, DO) {
        return DO.recordInitialRequests ? OO.performance.getEntries().filter((MO => gH(OO, MO) || QH(MO) && DO.initiatorTypes.includes(MO.initiatorType))) : DO.performanceEntryTypeToObserve.includes("navigation") ? function(OO) {
          var DO;
          return "complete" !== (null === (DO = OO.document) || void 0 === DO ? void 0 : DO.readyState) ? [] : OO.performance.getEntriesByType("navigation").filter((DO => gH(OO, DO)))
        }(OO) : []
      }

      function EH(OO, DO) {
        return !!DO && (xS(DO) || DO[OO])
      }

      function PH(OO) {
        if ("undefined" == typeof Request) return !1;
        if (OO instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(OO)
        } catch (OO) {
          return !1
        }
      }
      const xH = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function XH(OO) {
        let {
          type: DO,
          recordBody: MO,
          headers: TO,
          url: SO
        } = OO;

        function HO(OO) {
          const DO = Object.keys(TO).find((OO => "content-type" === OO.toLowerCase())),
            MO = DO && TO[DO];
          return OO.some((OO => null == MO ? void 0 : MO.toLowerCase().includes(OO)))
        }
        if (!MO) return !1;
        if (function OO(DO) {
            try {
              return "string" == typeof DO ? DO.startsWith("blob:") : DO instanceof URL ? "blob:" === DO.protocol : !!PH(DO) && OO(DO.url)
            } catch (OO) {
              return !1
            }
          }(SO)) return !1;
        if (HO(xH)) return !1;
        if (xS(MO)) return !0;
        if (kS(MO)) return HO(MO);
        const IO = MO[DO];
        return xS(IO) ? IO : HO(IO)
      }

      function pH(OO, DO, MO, TO, SO) {
        return wH.apply(this, arguments)
      }

      function wH() {
        return wH = HO((function*(OO, DO, MO, TO, SO) {
          let HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (HO > 10) return kH.warn("Failed to get performance entry for request", {
            url: MO,
            initiatorType: DO
          }), null;
          const IO = function(OO, DO) {
            for (let MO = OO.length - 1; MO >= 0; MO -= 1)
              if (DO(OO[MO])) return OO[MO]
          }(OO.performance.getEntriesByName(MO), (OO => QH(OO) && OO.initiatorType === DO && (LS(TO) || OO.startTime >= TO) && (LS(SO) || SO >= OO.startTime)));
          return IO || (yield new Promise((OO => setTimeout(OO, 50 * HO))), pH(OO, DO, MO, TO, SO, HO + 1))
        })), wH.apply(this, arguments)
      }

      function CH(OO) {
        let {
          body: DO,
          options: MO,
          url: TO
        } = OO;
        if (ES(DO)) return null;
        const {
          hostname: SO,
          isHostDenied: HO
        } = rS(TO, MO);
        if (HO) return SO + " is in deny list";
        if (gS(DO)) return DO;
        if ((OO => "u" > typeof Document && OO instanceof Document)(DO)) return DO.textContent;
        if (XS(DO)) return function(OO) {
          let DO, MO, TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const SO = [];
          return WS(OO, (function(OO, TO) {
            LS(OO) || LS(TO) || "undefined" === TO || (DO = encodeURIComponent((OO => OO instanceof File)(OO) ? OO.name : OO.toString()), MO = encodeURIComponent(TO), SO[SO.length] = MO + "=" + DO)
          })), SO.join(TO)
        }(DO);
        if (QS(DO)) try {
          return JSON.stringify(DO)
        } catch (DO) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(DO)
      }

      function ZH(OO, DO) {
        let {
          entry: MO,
          method: SO,
          status: HO,
          networkRequest: IO,
          isInitial: uO,
          start: kO,
          end: aO,
          url: QO,
          initiatorType: LO
        } = DO;
        kO = MO ? MO.startTime : kO, aO = MO ? MO.responseEnd : aO;
        const gO = Math.floor(Date.now() - OO.performance.now()),
          zO = Math.floor(gO + (kO || 0)),
          EO = [TO(TO({}, MO ? JSON.parse(JSON.stringify(MO.toJSON())) : {
            name: QO
          }), {}, {
            startTime: LS(kO) ? void 0 : Math.round(kO),
            endTime: LS(aO) ? void 0 : Math.round(aO),
            timeOrigin: gO,
            timestamp: zO,
            method: SO,
            initiatorType: LO || (MO ? MO.initiatorType : void 0),
            status: HO,
            requestHeaders: IO.requestHeaders,
            requestBody: IO.requestBody,
            responseHeaders: IO.responseHeaders,
            responseBody: IO.responseBody,
            isInitial: uO
          })];
        if ((OO => !zS(OO) && ("navigation" === OO.entryType || "resource" === OO.entryType))(MO))
          for (const TO of MO.serverTiming || []) EO.push({
            timeOrigin: gO,
            timestamp: zO,
            startTime: Math.round(MO.startTime),
            name: TO.name,
            duration: TO.duration,
            entryType: "serverTiming"
          });
        return EO
      }
      const KH = ["video/", "audio/"];

      function UH(OO) {
        return QS(OO) && aS(OO.getReader) && aS(OO.tee)
      }
      const sH = "[SessionReplay] Timeout while trying to read body",
        AH = "[SessionReplay] Failed to read body";

      function RH(OO) {
        return `${AH}: ${OO}`
      }

      function jH(OO) {
        return `[SessionReplay] Body too large to record (> ${OO} bytes)`
      }

      function eH(OO, DO) {
        if (!DO.streamNetworkBody) return function(OO) {
          return new Promise((DO => {
            const MO = setTimeout((() => DO(sH)), 500);
            try {
              OO.clone().text().then((OO => DO(OO)), (OO => DO(RH(OO)))).finally((() => clearTimeout(MO)))
            } catch (OO) {
              clearTimeout(MO), DO(AH)
            }
          }))
        }(OO);
        const MO = GS(DO);
        return function(OO, DO) {
          try {
            var MO, TO;
            const SO = null === (MO = OO.headers) || void 0 === MO || null === (TO = MO.get) || void 0 === TO ? void 0 : TO.call(MO, "content-length");
            if (!SO) return !1;
            const HO = parseInt(SO, 10);
            return Number.isFinite(HO) && HO > DO
          } catch (OO) {
            return !1
          }
        }(OO, MO) ? Promise.resolve(jH(MO)) : function(OO, DO) {
          return new Promise((MO => {
            let TO, SO = !1;

            function HO() {
              try {
                null == TO || TO.cancel().catch((() => {}))
              } catch (OO) {}
            }

            function IO(OO) {
              SO || (SO = !0, clearTimeout(uO), HO(), MO(OO))
            }
            const uO = setTimeout((() => IO(sH)), 500);
            let kO;
            try {
              kO = OO.clone()
            } catch (OO) {
              return void IO(AH)
            }
            const aO = kO.body;
            if (!UH(aO) || "undefined" == typeof TextDecoder) {
              try {
                kO.text().then((OO => IO(OO)), (OO => IO(RH(OO))))
              } catch (OO) {
                IO(AH)
              }
              return
            }
            try {
              TO = aO.getReader()
            } catch (OO) {
              return void IO(AH)
            }
            const QO = [];
            let LO = 0;
            ! function OO() {
              TO.read().then((MO => {
                let {
                  done: TO,
                  value: uO
                } = MO;
                if (SO) HO();
                else if (TO) IO((new TextDecoder).decode(function(OO, DO) {
                  const MO = new Uint8Array(DO);
                  let TO = 0;
                  for (const SO of OO) MO.set(SO, TO), TO += SO.byteLength;
                  return MO
                }(QO, LO)));
                else {
                  if (uO) {
                    if (LO + uO.byteLength > DO) return void IO(jH(DO));
                    LO += uO.byteLength, QO.push(uO)
                  }
                  OO()
                }
              }), (OO => IO(RH(OO))))
            }()
          }))
        }(OO, MO)
      }

      function yH(OO) {
        return iH.apply(this, arguments)
      }

      function iH() {
        return (iH = HO((function*(OO) {
          let {
            r: DO,
            options: MO,
            url: TO
          } = OO;
          const {
            hostname: SO,
            isHostDenied: HO
          } = rS(TO, MO);
          return HO ? Promise.resolve(SO + " is in deny list") : eH(DO, MO)
        }))).apply(this, arguments)
      }

      function YH(OO) {
        return WH.apply(this, arguments)
      }

      function WH() {
        return (WH = HO((function*(OO) {
          let {
            r: DO,
            options: MO,
            url: TO
          } = OO;
          const SO = function(OO) {
            let {
              r: DO,
              options: MO,
              url: TO
            } = OO;
            var SO;
            if ("chunked" === DO.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const HO = null === (SO = DO.headers.get("Content-Type")) || void 0 === SO ? void 0 : SO.toLowerCase(),
              IO = KH.some((OO => null == HO ? void 0 : HO.startsWith(OO)));
            if (HO && IO) return `Content-Type ${HO} is not supported`;
            const {
              hostname: uO,
              isHostDenied: kO
            } = rS(TO, MO);
            return kO ? uO + " is in deny list" : null
          }({
            r: DO,
            options: MO,
            url: TO
          });
          return zS(SO) ? eH(DO, MO) : Promise.resolve(SO)
        }))).apply(this, arguments)
      }
      let fH = null;

      function NH(OO, DO, MO) {
        if (!("performance" in DO)) return () => {};
        if (fH) return kH.warn("Network observer already initialised, doing nothing"), () => {};
        const SO = MO ? Object.assign({}, nS, MO) : nS;
        let IO = !0,
          uO = !1;
        const kO = DO => {
            if (!IO) return;
            const MO = [];
            let HO = !1;
            DO.requests.forEach((OO => {
              const DO = "serverTiming" === OO.entryType;
              if (DO && HO) return;
              let TO;
              try {
                TO = SO.maskRequestFn(OO)
              } catch (OO) {
                return uO || (uO = !0, kH.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(DO || (HO = !0))
              }
              DO || (HO = !TO || (OO => !!OO && uH.has(OO))(TO)), TO && MO.push(TO)
            })), MO.length > 0 && OO(TO(TO({}, DO), {}, {
              requests: MO
            }))
          },
          aO = function(OO, DO, MO) {
            try {
              OO({
                requests: zH(DO, MO).flatMap((OO => ZH(DO, {
                  entry: OO,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (OO) {
              kH.error("Failed to capture initial performance entries for network capture", OO)
            }
            const TO = DO.PerformanceObserver,
              SO = null == TO ? void 0 : TO.supportedEntryTypes;
            if (!TO || !kS(SO)) return;
            const HO = SO.filter((OO => MO.performanceEntryTypeToObserve.includes(OO)));
            if (!HO.length) return;
            const IO = new TO((TO => {
              OO({
                requests: TO.getEntries().filter((OO => aH(OO) || QH(OO) && MO.initiatorTypes.includes(OO.initiatorType) && (OO => !MO.recordBody && !MO.recordHeaders || "xmlhttprequest" !== OO.initiatorType && "fetch" !== OO.initiatorType)(OO))).flatMap((OO => ZH(DO, {
                  entry: OO,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return IO.observe({
              entryTypes: HO
            }), () => {
              IO.disconnect()
            }
          }(kO, DO, SO),
          QO = SO.recordHeaders || SO.recordBody;
        if (!aO && !QO) return IO = !1, LH;
        let LO = () => {},
          gO = () => {};
        return QO && (LO = function(OO, DO, MO) {
          if (!MO.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const TO = EH("request", MO.recordHeaders),
            SO = EH("response", MO.recordHeaders),
            HO = hS(DO.XMLHttpRequest.prototype, "open", (HO => function(IO, uO) {
              let kO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                aO = arguments.length > 3 ? arguments[3] : void 0,
                QO = arguments.length > 4 ? arguments[4] : void 0;
              const LO = this;
              try {
                const HO = new Request(uO),
                  kO = {};
                let aO, QO;
                const gO = {},
                  zO = LO.setRequestHeader.bind(LO);
                LO.setRequestHeader = (OO, DO) => (gO[OO] = DO, zO(OO, DO)), TO && (kO.requestHeaders = gO);
                const EO = LO.send.bind(LO);
                LO.send = OO => (XH({
                  type: "request",
                  headers: gO,
                  url: uO,
                  recordBody: MO.recordBody
                }) && (kO.requestBody = CH({
                  body: OO,
                  options: MO,
                  url: uO
                })), aO = DO.performance.now(), EO(OO));
                const PO = () => {
                    LO.removeEventListener("readystatechange", xO), LO.removeEventListener("error", PO), LO.removeEventListener("abort", PO), LO.removeEventListener("timeout", PO)
                  },
                  xO = () => {
                    if (LO.readyState !== LO.DONE) return;
                    PO(), QO = DO.performance.now();
                    const TO = {};
                    LO.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((OO => {
                      const DO = OO.split(": "),
                        MO = DO.shift(),
                        SO = DO.join(": ");
                      MO && (TO[MO] = SO)
                    })), SO && (kO.responseHeaders = TO), XH({
                      type: "response",
                      headers: TO,
                      url: uO,
                      recordBody: MO.recordBody
                    }) && (kO.responseBody = CH({
                      body: LO.response,
                      options: MO,
                      url: uO
                    })), pH(DO, "xmlhttprequest", HO.url, aO, QO).then((MO => {
                      OO({
                        requests: ZH(DO, {
                          entry: MO,
                          method: IO,
                          status: null == LO ? void 0 : LO.status,
                          networkRequest: kO,
                          start: aO,
                          end: QO,
                          url: uO.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                LO.addEventListener("readystatechange", xO), LO.addEventListener("error", PO), LO.addEventListener("abort", PO), LO.addEventListener("timeout", PO)
              } catch (OO) {
                kH.error("Failed to instrument XHR for network capture", OO)
              }
              HO.call(LO, IO, uO.toString(), kO, aO, QO)
            }));
          return () => {
            HO()
          }
        }(kO, DO, SO), gO = !0 === SO.captureFetchSynchronously ? function(OO, DO, MO) {
          if (!MO.initiatorTypes.includes("fetch")) return () => {};
          const TO = EH("request", MO.recordHeaders),
            SO = EH("response", MO.recordHeaders),
            IO = hS(DO, "fetch", (IO => function(uO, kO) {
              let aO;
              try {
                aO = new Request(uO, kO)
              } catch (OO) {
                kH.error("Failed to instrument fetch for network capture", OO);
                try {
                  return Promise.resolve(IO(uO, kO))
                } catch (OO) {
                  return new Promise(((MO, TO) => TO(OO)))
                }
              }
              const QO = {};
              let LO, gO;
              const zO = HO((function*() {
                  try {
                    const OO = {};
                    aO.headers.forEach(((DO, MO) => {
                      OO[MO] = DO
                    })), TO && (QO.requestHeaders = OO), !UH(null == kO ? void 0 : kO.body) && XH({
                      type: "request",
                      headers: OO,
                      url: uO,
                      recordBody: MO.recordBody
                    }) && (QO.requestBody = yield yH({
                      r: aO,
                      options: MO,
                      url: uO
                    }))
                  } catch (OO) {
                    kH.error("Failed to record fetch request for network capture", OO)
                  }
                }))(),
                EO = (PO = HO((function*(OO) {
                  try {
                    const DO = {};
                    OO.headers.forEach(((OO, MO) => {
                      DO[MO] = OO
                    })), SO && (QO.responseHeaders = DO), XH({
                      type: "response",
                      headers: DO,
                      url: uO,
                      recordBody: MO.recordBody
                    }) && (QO.responseBody = yield YH({
                      r: OO,
                      options: MO,
                      url: uO
                    }))
                  } catch (OO) {
                    kH.error("Failed to record fetch response for network capture", OO)
                  }
                })), function(OO) {
                  return PO.apply(this, arguments)
                });
              var PO;
              try {
                LO = DO.performance.now()
              } catch (OO) {}
              let xO;
              try {
                xO = PH(uO) ? IO(aO) : IO(uO, kO)
              } catch (OO) {
                xO = new Promise(((MO, TO) => TO(OO)))
              }
              const XO = Promise.resolve(xO).then((OO => {
                try {
                  gO = DO.performance.now()
                } catch (OO) {}
                return {
                  status: "fulfilled",
                  response: OO
                }
              }), (OO => ({
                status: "rejected",
                error: OO
              })));
              return HO((function*() {
                let MO;
                try {
                  yield zO;
                  const OO = yield XO;
                  if ("rejected" === OO.status) throw OO.error;
                  return MO = OO.response, yield EO(MO), MO
                } finally {
                  (TO = MO, pH(DO, "fetch", aO.url, LO, gO).then((MO => {
                    OO({
                      requests: ZH(DO, {
                        entry: MO,
                        method: aO.method,
                        status: null == TO ? void 0 : TO.status,
                        networkRequest: QO,
                        start: LO,
                        end: gO,
                        url: aO.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var TO
              }))()
            }));
          return () => {
            IO()
          }
        }(kO, DO, SO) : function(OO, DO, MO) {
          if (!MO.initiatorTypes.includes("fetch")) return () => {};
          const TO = EH("request", MO.recordHeaders),
            SO = EH("response", MO.recordHeaders),
            IO = hS(DO, "fetch", (IO => function() {
              var uO = HO((function*(HO, uO) {
                let kO, aO;
                try {
                  kO = new Request(HO, uO)
                } catch (OO) {
                  return kH.error("Failed to instrument fetch for network capture", OO), IO(HO, uO)
                }
                const QO = {};
                let LO, gO;
                try {
                  try {
                    const OO = {};
                    kO.headers.forEach(((DO, MO) => {
                      OO[MO] = DO
                    })), TO && (QO.requestHeaders = OO), !UH(null == uO ? void 0 : uO.body) && XH({
                      type: "request",
                      headers: OO,
                      url: HO,
                      recordBody: MO.recordBody
                    }) && (QO.requestBody = yield yH({
                      r: kO,
                      options: MO,
                      url: HO
                    }))
                  } catch (OO) {
                    kH.error("Failed to record fetch request for network capture", OO)
                  }
                  LO = DO.performance.now(), aO = PH(HO) ? yield IO(kO): yield IO(HO, uO), gO = DO.performance.now();
                  try {
                    const OO = {};
                    aO.headers.forEach(((DO, MO) => {
                      OO[MO] = DO
                    })), SO && (QO.responseHeaders = OO), XH({
                      type: "response",
                      headers: OO,
                      url: HO,
                      recordBody: MO.recordBody
                    }) && (QO.responseBody = yield YH({
                      r: aO,
                      options: MO,
                      url: HO
                    }))
                  } catch (OO) {
                    kH.error("Failed to record fetch response for network capture", OO)
                  }
                  return aO
                } finally {
                  pH(DO, "fetch", kO.url, LO, gO).then((MO => {
                    OO({
                      requests: ZH(DO, {
                        entry: MO,
                        method: kO.method,
                        status: null == aO ? void 0 : aO.status,
                        networkRequest: QO,
                        start: LO,
                        end: gO,
                        url: kO.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(OO, DO) {
                return uO.apply(this, arguments)
              }
            }()));
          return () => {
            IO()
          }
        }(kO, DO, SO)), fH = () => {
          IO = !1, null == aO || aO(), LO(), gO(), fH = null
        }, fH
      }
      const lH = "$replay_override_sampling",
        dH = "$replay_override_linked_flag",
        qH = "$replay_override_url_trigger",
        hH = "$replay_override_event_trigger",
        rH = "$session_is_sampled",
        cH = "$session_recording_url_trigger_activated_session",
        JH = "$session_recording_event_trigger_activated_session",
        BH = "$posthog_sr_group_event_trigger_",
        mH = "$posthog_sr_group_url_trigger_",
        FH = "$sess_rec_flush_size",
        tH = "$sdk_debug_replay_event_trigger_status",
        oH = "$sdk_debug_replay_linked_flag_trigger_status",
        vH = "$sdk_debug_replay_matched_recording_trigger_groups",
        VH = "$sdk_debug_replay_pending_trigger_conditions",
        bH = "$sdk_debug_replay_remote_trigger_matching_config",
        GH = "$sdk_debug_replay_trigger_groups_count",
        nH = "$sdk_debug_replay_url_trigger_status",
        OI = "$sdk_debug_rrweb_attached",
        DI = "$sdk_debug_rrweb_start_attempted",
        MI = "$session_recording_start_reason",
        TI = "disabled",
        SI = "sampled",
        HI = "active",
        II = "buffering",
        uI = "paused",
        kI = "rrweb_error",
        aI = "trigger_activated",
        QI = "trigger_pending",
        LI = "trigger_disabled";

      function gI(OO, DO, MO, TO, SO, HO) {
        return 0 === DO ? LI : (null == OO ? void 0 : OO.get_property(MO ? TO + MO : SO)) === HO ? aI : QI
      }

      function zI(OO, DO, MO) {
        return DO.some((DO => {
          var TO;
          return "regex" === DO.matching && (null !== (TO = null == MO ? void 0 : MO.get(DO.url)) && void 0 !== TO ? TO : new RegExp(DO.url)).test(OO)
        }))
      }

      function EI(OO) {
        return OO.includes("trigger_activated") ? aI : OO.includes("trigger_pending") ? QI : LI
      }

      function PI(OO) {
        const DO = new Set(OO);
        switch (DO.delete(LI), DO.size) {
          case 0:
            return LI;
          case 1:
            return Array.from(DO)[0];
          default:
            return QI
        }
      }
      var xI = class {
          constructor(OO) {
            this.q = OO
          }
          triggerStatus(OO) {
            return EI(this.q.map((DO => DO.triggerStatus(OO))))
          }
          triggerStatusNoSideEffects(OO) {
            return EI(this.q.map((DO => DO.triggerStatusNoSideEffects(OO))))
          }
          stop() {
            this.q.forEach((OO => OO.stop()))
          }
        },
        XI = class {
          constructor(OO) {
            this.q = OO
          }
          triggerStatus(OO) {
            return PI(this.q.map((DO => DO.triggerStatus(OO))))
          }
          triggerStatusNoSideEffects(OO) {
            return PI(this.q.map((DO => DO.triggerStatusNoSideEffects(OO))))
          }
          stop() {
            this.q.forEach((OO => OO.stop()))
          }
        },
        pI = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return aI
          }
          stop() {}
        };
      const wI = OO => "sessionRecording" in OO;
      var CI = class {
          constructor(OO, DO) {
            this._instance = OO, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = DO
          }
          onConfig(OO) {
            var DO, MO;
            this.j = (wI(OO) ? QS(OO.sessionRecording) ? null === (DO = OO.sessionRecording) || void 0 === DO ? void 0 : DO.urlTriggers : [] : null == OO ? void 0 : OO.urlTriggers) || [], this.B = (wI(OO) ? QS(OO.sessionRecording) ? null === (MO = OO.sessionRecording) || void 0 === MO ? void 0 : MO.urlBlocklist : [] : null == OO ? void 0 : OO.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const OO of this.j)
              if ("regex" === OO.matching && !this.H.has(OO.url)) try {
                this.H.set(OO.url, new RegExp(OO.url))
              } catch (DO) {
                iS.error("Invalid URL trigger regex pattern:", OO.url, DO)
              }
            for (const OO of this.B)
              if ("regex" === OO.matching && !this.U.has(OO.url)) try {
                this.U.set(OO.url, new RegExp(OO.url))
              } catch (DO) {
                iS.error("Invalid URL blocklist regex pattern:", OO.url, DO)
              }
          }
          onRemoteConfig(OO) {
            this.onConfig(OO)
          }
          Z(OO) {
            return gI(this._instance, this.j.length, this.V, mH, cH, OO)
          }
          triggerStatus(OO) {
            const DO = this.triggerStatusNoSideEffects(OO);
            return this._instance.register_for_session({
              [nH]: DO
            }), DO
          }
          triggerStatusNoSideEffects(OO) {
            return this.Z(OO)
          }
          isCurrentUrlBlocked() {
            const OO = cS(this._instance);
            if (!OO) return !1;
            try {
              return zI(OO, this.B, this.U)
            } catch (OO) {
              return !0
            }
          }
          checkUrlBlocklist(OO, DO) {
            const MO = cS(this._instance);
            if (!MO) return;
            if (MO === this.W) return;
            this.W = MO;
            const TO = this.urlBlocked,
              SO = zI(MO, this.B, this.U);
            TO && SO || (SO && !TO ? OO() : !SO && TO && DO())
          }
          checkUrlTriggerConditions(OO, DO, MO, TO) {
            const SO = cS(this._instance);
            if (!SO) return;
            if (SO === this.W) return;
            this.W = SO;
            const HO = this.urlBlocked,
              IO = zI(SO, this.B, this.U);
            IO && !HO ? OO() : !IO && HO && DO();
            const uO = this.Z(TO) === aI,
              kO = zI(SO, this.j, this.H);
            !uO && kO && MO("url", SO)
          }
          stop() {
            this.W = ""
          }
        },
        ZI = class {
          constructor(OO) {
            this._instance = OO, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const OO = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [oH]: OO
            }), OO
          }
          triggerStatusNoSideEffects() {
            let OO = QI;
            return ES(this.linkedFlag) && (OO = LI), this.linkedFlagSeen && (OO = aI), OO
          }
          onConfig(OO, DO) {
            var MO;
            if (this.linkedFlag = (wI(OO) ? QS(OO.sessionRecording) ? null === (MO = OO.sessionRecording) || void 0 === MO ? void 0 : MO.linkedFlag : null : null == OO ? void 0 : OO.linkedFlag) || null, !ES(this.linkedFlag) && !this.linkedFlagSeen) {
              const OO = gS(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                MO = gS(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((TO, SO) => {
                let HO = !1;
                if (QS(SO) && OO in SO) {
                  const DO = SO[OO];
                  HO = xS(DO) ? !0 === DO : MO ? DO === MO : !!DO
                }
                const IO = HO && !this.linkedFlagSeen;
                this.linkedFlagSeen = HO, IO && DO(OO, MO)
              }))
            }
          }
          onRemoteConfig(OO, DO) {
            this.onConfig(OO, DO)
          }
          stop() {
            this.J()
          }
        },
        KI = class {
          constructor(OO, DO) {
            this._instance = OO, this.K = [], this.V = DO
          }
          onConfig(OO) {
            var DO;
            this.K = (wI(OO) ? QS(OO.sessionRecording) ? null === (DO = OO.sessionRecording) || void 0 === DO ? void 0 : DO.eventTriggers : [] : null == OO ? void 0 : OO.eventTriggers) || []
          }
          onRemoteConfig(OO) {
            this.onConfig(OO)
          }
          X(OO) {
            return gI(this._instance, this.K.length, this.V, BH, JH, OO)
          }
          triggerStatus(OO) {
            const DO = this.triggerStatusNoSideEffects(OO);
            return this._instance.register_for_session({
              [tH]: DO
            }), DO
          }
          triggerStatusNoSideEffects(OO) {
            return this.X(OO)
          }
          checkEventTriggerConditions(OO, DO, MO) {
            if (0 === this.K.length) return;
            const TO = this.X(MO) === aI,
              SO = this.K.includes(OO);
            !TO && SO && DO("event", OO)
          }
          stop() {}
        },
        UI = class {
          constructor(OO, DO, MO) {
            if (this._instance = OO, this.group = DO, this.Y = new CI(OO, DO.id), this.tt = new KI(OO, DO.id), this.et = new ZI(OO), DO.conditions.events && DO.conditions.events.length > 0 || DO.conditions.urls && DO.conditions.urls.length > 0 || DO.conditions.flag) {
              const OO = (DO.conditions.events || []).map((OO => OO.name)),
                TO = {
                  urlTriggers: DO.conditions.urls || [],
                  eventTriggers: OO,
                  linkedFlag: DO.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(TO), this.tt.onConfig(TO), this.et.onConfig(TO, MO);
              const SO = [this.tt, this.Y, this.et];
              this.nt = "any" === DO.conditions.matchType ? new xI(SO) : new XI(SO)
            } else this.nt = new pI
          }
          triggerStatus(OO) {
            return this.nt.triggerStatus(OO)
          }
          triggerStatusNoSideEffects(OO) {
            return this.nt.triggerStatusNoSideEffects(OO)
          }
          getPendingTriggerConditions(OO) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(OO) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(OO)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(OO)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((OO => {
              let {
                status: DO
              } = OO;
              return DO === QI
            })).map((OO => {
              let {
                label: DO
              } = OO;
              return DO
            }))
          }
          checkEventTriggerConditions(OO, DO, MO) {
            this.tt.checkEventTriggerConditions(OO, DO, MO)
          }
          checkUrlTriggerConditions(OO, DO, MO, TO) {
            this.Y.checkUrlTriggerConditions(OO, DO, MO, TO)
          }
          activateTrigger(OO, DO) {
            var MO;
            const TO = "url" === OO ? mH + this.group.id : BH + this.group.id;
            null === (MO = this._instance.persistence) || void 0 === MO || MO.register({
              [TO]: DO
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function sI(OO) {
        if (OO.rrwebError) return kI;
        if (!OO.receivedFlags) return II;
        if (!OO.isRecordingEnabled) return TI;
        if (OO.urlTriggerMatching.urlBlocked) return uI;
        const DO = !0 === OO.isSampled,
          MO = new xI([OO.eventTriggerMatching, OO.urlTriggerMatching, OO.linkedFlagMatching]).triggerStatus(OO.sessionId);
        return DO ? SI : "trigger_activated" === MO ? HI : "trigger_pending" === MO ? II : !1 === OO.isSampled ? TI : HI
      }

      function AI(OO) {
        if (OO.rrwebError) return kI;
        if (!OO.receivedFlags) return II;
        if (!OO.isRecordingEnabled) return TI;
        if (OO.urlTriggerMatching.urlBlocked) return uI;
        const DO = new XI([OO.eventTriggerMatching, OO.urlTriggerMatching, OO.linkedFlagMatching]).triggerStatus(OO.sessionId),
          MO = DO !== LI,
          TO = xS(OO.isSampled);
        return MO && "trigger_pending" === DO ? II : MO && "trigger_disabled" === DO || TO && !OO.isSampled ? TI : !0 === OO.isSampled ? SI : HI
      }

      function RI() {
        const OO = [];
        return function(DO, MO) {
          if (QS(MO) || kS(MO)) {
            for (; OO.length > 0 && OO[OO.length - 1] !== this;) OO.pop();
            return OO.includes(MO) ? "[Circular]" : (OO.push(MO), MO)
          }
          return MO
        }
      }

      function jI(OO) {
        try {
          const DO = JSON.stringify(OO, RI());
          return DO ? new Blob([DO]).size : 0
        } catch (OO) {
          return -1
        }
      }

      function eI(OO) {
        if (zS(OO)) return 4;
        if (LS(OO)) return 0;
        switch (typeof OO) {
          case "string":
            return OO.length + 2;
          case "number":
            return String(OO).length;
          case "boolean":
            return OO ? 4 : 5;
          case "object": {
            if (kS(OO)) {
              let DO = 2;
              for (let MO = 0; OO.length > MO; MO++) {
                MO > 0 && (DO += 1);
                const TO = OO[MO];
                DO += LS(TO) || zS(TO) ? 4 : eI(TO)
              }
              return DO
            }
            const DO = OO;
            let MO = 2,
              TO = !0;
            for (const OO in DO) {
              if (!{}.hasOwnProperty.call(DO, OO)) continue;
              const SO = DO[OO];
              LS(SO) || (TO || (MO += 1), TO = !1, MO += OO.length + 3 + eI(SO))
            }
            return MO
          }
          default:
            return 0
        }
      }

      function yI(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (OO.size >= DO && OO.data.length > 1) {
          const DO = Math.floor(OO.data.length / 2),
            MO = OO.sizes.slice(0, DO),
            TO = OO.sizes.slice(DO);
          return [yI({
            size: MO.reduce(((OO, DO) => OO + DO), 0),
            data: OO.data.slice(0, DO),
            sizes: MO,
            sessionId: OO.sessionId,
            windowId: OO.windowId
          }), yI({
            size: TO.reduce(((OO, DO) => OO + DO), 0),
            data: OO.data.slice(DO),
            sizes: TO,
            sessionId: OO.sessionId,
            windowId: OO.windowId
          })].flatMap((OO => OO))
        }
        return [OO]
      }
      var iI = Uint8Array,
        YI = Uint16Array,
        WI = Uint32Array,
        fI = new iI([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        NI = new iI([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        lI = new iI([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        dI = function(OO, DO) {
          for (var MO = new YI(31), TO = 0; 31 > TO; ++TO) MO[TO] = DO += 1 << OO[TO - 1];
          var SO = new WI(MO[30]);
          for (TO = 1; 30 > TO; ++TO)
            for (var HO = MO[TO]; MO[TO + 1] > HO; ++HO) SO[HO] = HO - MO[TO] << 5 | TO;
          return [MO, SO]
        },
        qI = dI(fI, 2),
        hI = qI[1];
      qI[0][28] = 258, hI[258] = 28;
      for (var rI = dI(NI, 0)[1], cI = new YI(32768), JI = 0; 32768 > JI; ++JI) {
        var BI = (43690 & JI) >>> 1 | (21845 & JI) << 1;
        cI[JI] = ((65280 & (BI = (61680 & (BI = (52428 & BI) >>> 2 | (13107 & BI) << 2)) >>> 4 | (3855 & BI) << 4)) >>> 8 | (255 & BI) << 8) >>> 1
      }
      var mI = function(OO, DO, MO) {
          for (var TO = OO.length, SO = 0, HO = new YI(DO); TO > SO; ++SO) ++HO[OO[SO] - 1];
          var IO, uO = new YI(DO);
          for (SO = 0; DO > SO; ++SO) uO[SO] = uO[SO - 1] + HO[SO - 1] << 1;
          if (MO) {
            IO = new YI(1 << DO);
            var kO = 15 - DO;
            for (SO = 0; TO > SO; ++SO)
              if (OO[SO])
                for (var aO = SO << 4 | OO[SO], QO = DO - OO[SO], LO = uO[OO[SO] - 1]++ << QO, gO = LO | (1 << QO) - 1; gO >= LO; ++LO) IO[cI[LO] >>> kO] = aO
          } else
            for (IO = new YI(TO), SO = 0; TO > SO; ++SO) IO[SO] = cI[uO[OO[SO] - 1]++] >>> 15 - OO[SO];
          return IO
        },
        FI = new iI(288);
      for (JI = 0; 144 > JI; ++JI) FI[JI] = 8;
      for (JI = 144; 256 > JI; ++JI) FI[JI] = 9;
      for (JI = 256; 280 > JI; ++JI) FI[JI] = 7;
      for (JI = 280; 288 > JI; ++JI) FI[JI] = 8;
      var tI = new iI(32);
      for (JI = 0; 32 > JI; ++JI) tI[JI] = 5;
      var oI = mI(FI, 9, 0),
        vI = mI(tI, 5, 0),
        VI = function(OO) {
          return (OO / 8 | 0) + (7 & OO && 1)
        },
        bI = function(OO, DO, MO) {
          (null == DO || 0 > DO) && (DO = 0), (null == MO || MO > OO.length) && (MO = OO.length);
          var TO = new(OO instanceof YI ? YI : OO instanceof WI ? WI : iI)(MO - DO);
          return TO.set(OO.subarray(DO, MO)), TO
        },
        GI = function(OO, DO, MO) {
          var TO = DO / 8 | 0;
          OO[TO] |= MO <<= 7 & DO, OO[TO + 1] |= MO >>> 8
        },
        nI = function(OO, DO, MO) {
          var TO = DO / 8 | 0;
          OO[TO] |= MO <<= 7 & DO, OO[TO + 1] |= MO >>> 8, OO[TO + 2] |= MO >>> 16
        },
        Ou = function(OO, DO) {
          for (var MO = [], TO = 0; OO.length > TO; ++TO) OO[TO] && MO.push({
            s: TO,
            f: OO[TO]
          });
          var SO = MO.length,
            HO = MO.slice();
          if (!SO) return [new iI(0), 0];
          if (1 == SO) {
            var IO = new iI(MO[0].s + 1);
            return IO[MO[0].s] = 1, [IO, 1]
          }
          MO.sort((function(OO, DO) {
            return OO.f - DO.f
          })), MO.push({
            s: -1,
            f: 25001
          });
          var uO = MO[0],
            kO = MO[1],
            aO = 0,
            QO = 1,
            LO = 2;
          for (MO[0] = {
              s: -1,
              f: uO.f + kO.f,
              l: uO,
              r: kO
            }; QO != SO - 1;) uO = MO[MO[LO].f > MO[aO].f ? aO++ : LO++], kO = MO[aO != QO && MO[LO].f > MO[aO].f ? aO++ : LO++], MO[QO++] = {
            s: -1,
            f: uO.f + kO.f,
            l: uO,
            r: kO
          };
          var gO = HO[0].s;
          for (TO = 1; SO > TO; ++TO) HO[TO].s > gO && (gO = HO[TO].s);
          var zO = new YI(gO + 1),
            EO = Du(MO[QO - 1], zO, 0);
          if (EO > DO) {
            TO = 0;
            var PO = 0,
              xO = EO - DO,
              XO = 1 << xO;
            for (HO.sort((function(OO, DO) {
                return zO[DO.s] - zO[OO.s] || OO.f - DO.f
              })); SO > TO; ++TO) {
              var pO = HO[TO].s;
              if (DO >= zO[pO]) break;
              PO += XO - (1 << EO - zO[pO]), zO[pO] = DO
            }
            for (PO >>>= xO; PO > 0;) {
              var wO = HO[TO].s;
              DO > zO[wO] ? PO -= 1 << DO - zO[wO]++ - 1 : ++TO
            }
            for (; TO >= 0 && PO; --TO) {
              var CO = HO[TO].s;
              zO[CO] == DO && (--zO[CO], ++PO)
            }
            EO = DO
          }
          return [new iI(zO), EO]
        },
        Du = function(OO, DO, MO) {
          return -1 == OO.s ? Math.max(Du(OO.l, DO, MO + 1), Du(OO.r, DO, MO + 1)) : DO[OO.s] = MO
        },
        Mu = function(OO) {
          for (var DO = OO.length; DO && !OO[--DO];);
          for (var MO = new YI(++DO), TO = 0, SO = OO[0], HO = 1, IO = function(OO) {
              MO[TO++] = OO
            }, uO = 1; DO >= uO; ++uO)
            if (OO[uO] == SO && uO != DO) ++HO;
            else {
              if (!SO && HO > 2) {
                for (; HO > 138; HO -= 138) IO(32754);
                HO > 2 && (IO(HO > 10 ? HO - 11 << 5 | 28690 : HO - 3 << 5 | 12305), HO = 0)
              } else if (HO > 3) {
                for (IO(SO), --HO; HO > 6; HO -= 6) IO(8304);
                HO > 2 && (IO(HO - 3 << 5 | 8208), HO = 0)
              }
              for (; HO--;) IO(SO);
              HO = 1, SO = OO[uO]
            } return [MO.subarray(0, TO), DO]
        },
        Tu = function(OO, DO) {
          for (var MO = 0, TO = 0; DO.length > TO; ++TO) MO += OO[TO] * DO[TO];
          return MO
        },
        Su = function(OO, DO, MO) {
          var TO = MO.length,
            SO = VI(DO + 2);
          OO[SO] = 255 & TO, OO[SO + 1] = TO >>> 8, OO[SO + 2] = 255 ^ OO[SO], OO[SO + 3] = 255 ^ OO[SO + 1];
          for (var HO = 0; TO > HO; ++HO) OO[SO + HO + 4] = MO[HO];
          return 8 * (SO + 4 + TO)
        },
        Hu = function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO) {
          GI(DO, QO++, MO), ++SO[256];
          for (var LO = Ou(SO, 15), gO = LO[0], zO = LO[1], EO = Ou(HO, 15), PO = EO[0], xO = EO[1], XO = Mu(gO), pO = XO[0], wO = XO[1], CO = Mu(PO), ZO = CO[0], KO = CO[1], UO = new YI(19), sO = 0; pO.length > sO; ++sO) UO[31 & pO[sO]]++;
          for (sO = 0; ZO.length > sO; ++sO) UO[31 & ZO[sO]]++;
          for (var AO = Ou(UO, 7), RO = AO[0], jO = AO[1], eO = 19; eO > 4 && !RO[lI[eO - 1]]; --eO);
          var yO, iO, YO, WO, fO = aO + 5 << 3,
            NO = Tu(SO, FI) + Tu(HO, tI) + IO,
            lO = Tu(SO, gO) + Tu(HO, PO) + IO + 14 + 3 * eO + Tu(UO, RO) + (2 * UO[16] + 3 * UO[17] + 7 * UO[18]);
          if (NO >= fO && lO >= fO) return Su(DO, QO, OO.subarray(kO, kO + aO));
          if (GI(DO, QO, 1 + (NO > lO)), QO += 2, NO > lO) {
            yO = mI(gO, zO, 0), iO = gO, YO = mI(PO, xO, 0), WO = PO;
            var dO = mI(RO, jO, 0);
            for (GI(DO, QO, wO - 257), GI(DO, QO + 5, KO - 1), GI(DO, QO + 10, eO - 4), QO += 14, sO = 0; eO > sO; ++sO) GI(DO, QO + 3 * sO, RO[lI[sO]]);
            QO += 3 * eO;
            for (var qO = [pO, ZO], hO = 0; 2 > hO; ++hO) {
              var rO = qO[hO];
              for (sO = 0; rO.length > sO; ++sO) GI(DO, QO, dO[cO = 31 & rO[sO]]), QO += RO[cO], cO > 15 && (GI(DO, QO, rO[sO] >>> 5 & 127), QO += rO[sO] >>> 12)
            }
          } else yO = oI, iO = FI, YO = vI, WO = tI;
          for (sO = 0; uO > sO; ++sO)
            if (TO[sO] > 255) {
              var cO;
              nI(DO, QO, yO[257 + (cO = TO[sO] >>> 18 & 31)]), QO += iO[cO + 257], cO > 7 && (GI(DO, QO, TO[sO] >>> 23 & 31), QO += fI[cO]);
              var JO = 31 & TO[sO];
              nI(DO, QO, YO[JO]), QO += WO[JO], JO > 3 && (nI(DO, QO, TO[sO] >>> 5 & 8191), QO += NI[JO])
            } else nI(DO, QO, yO[TO[sO]]), QO += iO[TO[sO]];
          return nI(DO, QO, yO[256]), QO + iO[256]
        },
        Iu = new WI([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        uu = (new iI(0), function() {
          for (var OO = new WI(256), DO = 0; 256 > DO; ++DO) {
            for (var MO = DO, TO = 9; --TO;) MO = (1 & MO && 3988292384) ^ MO >>> 1;
            OO[DO] = MO
          }
          return OO
        }()),
        ku = function(OO, DO, MO) {
          for (; MO; ++DO) OO[DO] = MO, MO >>>= 8
        };

      function au(OO, DO) {
        var MO = "";
        if (!DO && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(OO);
        for (var TO = 0; OO.length > TO;) {
          var SO = OO[TO++];
          128 > SO || DO ? MO += String.fromCharCode(SO) : 224 > SO ? MO += String.fromCharCode((31 & SO) << 6 | 63 & OO[TO++]) : 240 > SO ? MO += String.fromCharCode((15 & SO) << 12 | (63 & OO[TO++]) << 6 | 63 & OO[TO++]) : (SO = ((15 & SO) << 18 | (63 & OO[TO++]) << 12 | (63 & OO[TO++]) << 6 | 63 & OO[TO++]) - 65536, MO += String.fromCharCode(55296 | SO >> 10, 56320 | 1023 & SO))
        }
        return MO
      }
      var Qu = class {
        constructor(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var MO, TO, SO, HO;
          this._rrweb = OO, this.it = DO, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const OO = Date.now(),
              DO = OO - this.ot;
            DO > 0 ? (this.ct = Math.min(this.dt, this.ct + DO / 1e3 * this.ht), this.ot = OO) : this.ot = OO
          }, this.ft = OO => {
            if (!this.rt[OO]) {
              var DO, MO;
              this.rt[OO] = !0;
              const TO = this.vt(OO);
              null === (DO = (MO = this.it).onBlockedNode) || void 0 === DO || DO.call(MO, OO, TO)
            }
          }, this.yt = OO => {
            const DO = this.vt(OO);
            if ("svg" !== (null == DO ? void 0 : DO.nodeName) && DO instanceof Element) {
              const OO = DO.closest("svg");
              if (OO) return [this._rrweb.mirror.getId(OO), OO]
            }
            return [OO, DO]
          }, this.vt = OO => this._rrweb.mirror.fW(OO), this.bt = OO => {
            var DO, MO, TO, SO, HO, IO, uO, kO;
            return (null !== (DO = null === (MO = OO.removes) || void 0 === MO ? void 0 : MO.length) && void 0 !== DO ? DO : 0) + (null !== (TO = null === (SO = OO.attributes) || void 0 === SO ? void 0 : SO.length) && void 0 !== TO ? TO : 0) + (null !== (HO = null === (IO = OO.texts) || void 0 === IO ? void 0 : IO.length) && void 0 !== HO ? HO : 0) + (null !== (uO = null === (kO = OO.adds) || void 0 === kO ? void 0 : kO.length) && void 0 !== uO ? uO : 0)
          }, this.throttleMutations = OO => {
            if (3 !== OO.type || 0 !== OO.data.source) return OO;
            const DO = OO.data,
              MO = this.bt(DO);
            if (DO.attributes) {
              const OO = DO.attributes.length;
              DO.attributes = DO.attributes.filter((OO => {
                const [DO] = this.yt(OO.id);
                return !this.wt.consumeRateLimit(DO) && OO
              }));
              const MO = OO - DO.attributes.length;
              var TO, SO;
              MO > 0 && (null === (TO = (SO = this.it).onDroppedAttributeMutations) || void 0 === TO || TO.call(SO, MO))
            }
            const HO = this.bt(DO);
            if (0 === HO && MO !== HO) return;
            if (this.kt) return OO;
            this.ut();
            const IO = eI(OO);
            var uO, kO;
            return IO > this.ct ? (null === (uO = (kO = this.it).onDroppedOversizedMutation) || void 0 === uO || uO.call(kO, IO), void this._t()) : (this.ct -= IO, OO)
          }, this._t = () => {
            if (this.St) return;
            const OO = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var OO, DO;
              this.St = void 0, this.st = Date.now(), null === (OO = (DO = this.it).requestFullSnapshot) || void 0 === OO || OO.call(DO)
            }), OO)
          }, this.wt = new wS({
            bucketSize: null !== (MO = this.it.bucketSize) && void 0 !== MO ? MO : 100,
            refillRate: null !== (TO = this.it.refillRate) && void 0 !== TO ? TO : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: iS
          }), this.dt = null !== (SO = this.it.bytesBucketSize) && void 0 !== SO ? SO : 0, this.ht = null !== (HO = this.it.bytesRefillRate) && void 0 !== HO ? HO : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const IO = this.it.resyncIntervalMs;
          this.xt = PS(IO) && Number.isFinite(IO) && IO > 0 ? IO : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(OO) {
        return 0 > OO ? Math.ceil(OO) : Math.floor(OO)
      }), Number.isInteger || (Number.isInteger = function(OO) {
        return PS(OO) && isFinite(OO) && Math.floor(OO) === OO
      }), nT && !LS(nT.crypto) && crypto;
      let Lu = null;
      const gu = {
        At() {
          if (!zS(Lu)) return Lu;
          if (Lu = !0, LS(nT)) Lu = !1;
          else try {
            const OO = "__support__";
            gu.$t(OO, "xyz"), '"xyz"' !== gu.Ot(OO) && (Lu = !1), gu.Pt(OO)
          } catch (OO) {
            Lu = !1
          }
          return Lu
        },
        Lt(OO) {
          iS.error("sessionStorage error: ", OO)
        },
        Ot(OO) {
          try {
            return null == nT ? void 0 : nT.sessionStorage.getItem(OO)
          } catch (OO) {
            gu.Lt(OO)
          }
          return null
        },
        Dt(OO) {
          try {
            return JSON.parse(gu.Ot(OO)) || null
          } catch (OO) {}
          return null
        },
        $t(OO, DO) {
          try {
            return null == nT || nT.sessionStorage.setItem(OO, JSON.stringify(DO)), !0
          } catch (OO) {
            gu.Lt(OO)
          }
          return !1
        },
        Pt(OO) {
          try {
            null == nT || nT.sessionStorage.removeItem(OO)
          } catch (OO) {
            gu.Lt(OO)
          }
        }
      };
      eS.DEBUG = !1, eS.LIB_VERSION = "1.438.7", eS.LIB_NAME = "web";
      var zu = eS,
        Eu = class {
          constructor(OO) {
            if (!OO.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = OO.get_property.bind(OO), this.Nt = OO.persistence.set_property.bind(OO.persistence)
          }
          trackSize(OO, DO) {
            this.Nt(FH, {
              sessionId: OO,
              size: this.currentTrackedSize(OO) + DO
            })
          }
          currentTrackedSize(OO) {
            const DO = this.Ft(FH);
            return QS(MO = DO) && gS(MO.sessionId) && PS(MO.size) && DO.sessionId === OO ? DO.size : 0;
            var MO
          }
        };

      function Pu(OO, DO) {
        return function(OO) {
          let DO = 0;
          for (let MO = 0; OO.length > MO; MO++) DO = (DO << 5) - DO + OO.charCodeAt(MO), DO |= 0;
          return Math.abs(DO)
        }(OO) % 100 < pS(100 * DO, 0, 100, iS)
      }
      const xu = (OO, DO) => {
          if (!(OO => {
              try {
                new RegExp(OO)
              } catch (OO) {
                return !1
              }
              return !0
            })(DO)) return !1;
          try {
            return new RegExp(DO).test(OO)
          } catch (OO) {
            return !1
          }
        },
        Xu = OO => OO.toLowerCase(),
        pu = {
          exact: (OO, DO) => DO.some((DO => OO.some((OO => DO === OO)))),
          is_not: (OO, DO) => DO.every((DO => OO.every((OO => DO !== OO)))),
          regex: (OO, DO) => DO.some((DO => OO.some((OO => xu(DO, OO))))),
          not_regex: (OO, DO) => DO.every((DO => OO.every((OO => !xu(DO, OO))))),
          icontains: (OO, DO) => DO.map(Xu).some((DO => OO.map(Xu).some((OO => DO.includes(OO))))),
          not_icontains: (OO, DO) => DO.map(Xu).every((DO => OO.map(Xu).every((OO => !DO.includes(OO))))),
          gt: (OO, DO) => DO.some((DO => {
            const MO = parseFloat(DO);
            return !isNaN(MO) && OO.some((OO => MO > parseFloat(OO)))
          })),
          lt: (OO, DO) => DO.some((DO => {
            const MO = parseFloat(DO);
            return !isNaN(MO) && OO.some((OO => MO < parseFloat(OO)))
          }))
        },
        wu = new Set(["is_not", "not_icontains", "not_regex"]);

      function Cu(OO, DO, MO) {
        return !OO || 0 === OO.length || OO.every((OO => {
          const TO = "person" === OO.type ? MO : DO,
            SO = null == TO ? void 0 : TO[OO.key],
            HO = OO.operator || "exact";
          if (LS(SO) || zS(SO)) return wu.has(HO);
          const IO = pu[HO];
          return !!IO && !LS(OO.value) && !zS(OO.value) && IO(kS(OO.value) ? OO.value.map(String) : [String(OO.value)], kS(SO) ? SO.map(String) : [String(SO)])
        }))
      }
      const Zu = YS("[SessionRecording]");

      function Ku(OO, DO) {
        return DO ? OO : "!" + OO
      }

      function Uu(OO, DO) {
        return OO === DO || OO !== "!" + DO && null
      }
      var su = class {
          constructor(OO, DO, MO, TO, SO, HO, IO) {
            this._instance = OO, this.Y = DO, this.tt = MO, this.et = TO, this.qt = SO, this.jt = HO, this.Bt = IO, this.zt = null, this.Ht = AI
          }
          onRemoteConfig(OO) {
            this.zt = PS(OO.sampleRate) ? OO.sampleRate : null, "any" === OO.triggerMatchType ? (this.Ut = new xI([this.tt, this.Y]), this.Ht = sI) : (this.Ut = new XI([this.tt, this.Y]), this.Ht = AI), this._instance.register_for_session({
              [bH]: OO.triggerMatchType
            }), this.Y.onConfig(OO), this.tt.onConfig(OO), this.et.onConfig(OO, ((OO, DO) => {
              this.qt("linked_flag_matched", {
                flag: OO,
                variant: DO
              }), this.Bt()
            }))
          }
          getStatus(OO) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: OO.isSampled,
              rrwebError: OO.rrwebError,
              urlTriggerMatching: OO.urlTriggerMatching,
              eventTriggerMatching: OO.eventTriggerMatching,
              linkedFlagMatching: OO.linkedFlagMatching,
              sessionId: OO.sessionId
            })
          }
          getMinimumDuration(OO) {
            const DO = this._instance.get_property("$session_recording_remote_config"),
              MO = null == DO ? void 0 : DO.minimumDurationMilliseconds;
            return PS(MO) ? MO : null
          }
          checkUrlTriggers(OO, DO, MO, TO) {
            this.Y.checkUrlTriggerConditions(DO, MO, TO, OO)
          }
          setupEventTriggerListeners(OO, DO, MO) {
            if (0 !== this.tt.K.length && ES(this.Wt)) return this.Wt = OO((OO => {
              try {
                this.tt.checkEventTriggerConditions(OO.event, MO, DO)
              } catch (OO) {
                Zu.error("Could not activate event trigger", OO)
              }
            })), this.Wt
          }
          makeSamplingDecisions(OO) {
            var DO;
            const MO = this.zt;
            var TO, SO;
            if (!PS(MO)) return null === (TO = this._instance.persistence) || void 0 === TO || TO.unregister("$session_is_sampled"), void(null === (SO = this._instance.persistence) || void 0 === SO || SO.unregister("$replay_sample_rate"));
            const HO = this._instance.get_property(rH),
              IO = this._instance.get_property("$replay_sample_rate"),
              uO = Uu(HO, OO),
              kO = PS(IO) && IO !== MO,
              aO = LS(IO) && HO === OO,
              QO = kO || aO || !xS(uO),
              LO = QO ? Pu(OO, MO) : uO;
            QO && (LO ? this.qt("sampled") : Zu.warn(`Sample rate (${MO}) has determined that this sessionId (${OO}) will not be sent to the server.`)), null === (DO = this._instance.persistence) || void 0 === DO || DO.register({
              $session_is_sampled: Ku(OO, LO),
              $replay_sample_rate: zS(IO) && HO === OO ? null : MO
            })
          }
          ensureSamplingDecision(OO) {
            if (!PS(this.zt)) return;
            const DO = this._instance.get_property(rH);
            xS(Uu(DO, OO)) || this.makeSamplingDecisions(OO)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var OO, DO, MO, TO, SO;
            null === (OO = this._instance.persistence) || void 0 === OO || OO.unregister("$session_recording_event_trigger_activated_session"), null === (DO = this._instance.persistence) || void 0 === DO || DO.unregister("$session_recording_url_trigger_activated_session"), null === (MO = this._instance.persistence) || void 0 === MO || MO.unregister("$session_is_sampled"), null === (TO = this._instance.persistence) || void 0 === TO || TO.unregister("$replay_sample_rate"), null === (SO = this._instance.persistence) || void 0 === SO || SO.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(OO) {}
          hasPendingTriggers(OO) {
            var DO;
            return (null === (DO = this.Ut) || void 0 === DO ? void 0 : DO.triggerStatus(OO)) === QI
          }
          getPendingTriggerConditions(OO) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(OO)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(OO)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((OO => {
              let {
                status: DO
              } = OO;
              return DO === QI
            })).map((OO => {
              let {
                label: DO
              } = OO;
              return DO
            }))
          }
          stop() {
            var OO;
            null === (OO = this.Wt) || void 0 === OO || OO.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Au = class {
          constructor(OO, DO, MO, TO, SO) {
            this._instance = OO, this.Y = DO, this.qt = MO, this.Vt = TO, this.Bt = SO, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(OO) {
            OO.triggerGroups && 0 !== OO.triggerGroups.length ? (this.Jt(OO.triggerGroups), this._instance.register_for_session({
              [bH]: "v2_trigger_groups",
              [GH]: OO.triggerGroups.length
            }), this.Y.onConfig(OO)) : Zu.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(OO) {
            return function(OO) {
              if (OO.rrwebError) return kI;
              if (!OO.receivedFlags) return II;
              if (!OO.isRecordingEnabled) return TI;
              if (OO.urlTriggerMatching.urlBlocked) return uI;
              const DO = OO.triggerGroupMatchers,
                MO = OO.triggerGroupSamplingResults;
              if (0 === DO.length) return TI;
              let TO = !1,
                SO = !1;
              for (const HO of DO) {
                const DO = HO.triggerStatus(OO.sessionId);
                if ("trigger_activated" === DO) {
                  const OO = HO.group.id,
                    DO = MO.get(OO);
                  LS(DO) ? iS.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: OO
                  }) : !0 === DO && (SO = !0)
                } else "trigger_pending" === DO && (TO = !0)
              }
              return SO ? SI : TO ? II : TI
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: OO.isSampled,
              rrwebError: OO.rrwebError,
              urlTriggerMatching: OO.urlTriggerMatching,
              eventTriggerMatching: OO.eventTriggerMatching,
              linkedFlagMatching: OO.linkedFlagMatching,
              sessionId: OO.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(OO.sessionId)
            })
          }
          getMinimumDuration(OO) {
            let DO = null;
            for (const MO of this.Gt)
              if ("trigger_activated" === MO.triggerStatus(OO)) {
                const OO = MO.group.minDurationMs;
                PS(OO) && (zS(DO) || DO > OO) && (DO = OO)
              } return DO
          }
          checkUrlTriggers(OO, DO, MO, TO) {
            this.Y.checkUrlBlocklist(DO, MO);
            for (const SO of this.Gt) SO.checkUrlTriggerConditions(DO, MO, (DO => {
              this.Kt(SO, void 0) && (SO.activateTrigger(DO, OO), this.updateActiveTriggers(OO), this.Bt(DO))
            }), OO)
          }
          setupEventTriggerListeners(OO, DO, MO) {
            return this.Wt = OO((OO => {
              var MO;
              if (this.Zt) return Zu.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (MO = this.Wt) || void 0 === MO || MO.call(this), void(this.Wt = void 0);
              try {
                for (const MO of this.Gt) MO.checkEventTriggerConditions(OO.event, (TO => {
                  if (!this.Kt(MO, OO.properties)) return;
                  const SO = (MO.group.conditions.events || []).filter((DO => DO.name === OO.event)),
                    HO = this._instance.get_property(JS);
                  SO.some((DO => !DO.properties || 0 === DO.properties.length || Cu(DO.properties, OO.properties, HO))) && (MO.activateTrigger(TO, DO), this.updateActiveTriggers(DO), this.Bt(TO))
                }), DO)
              } catch (OO) {
                Zu.error("Could not activate event trigger for trigger groups", OO)
              }
            })), this.Wt
          }
          makeSamplingDecisions(OO) {
            for (const MO of this.Gt) {
              var DO;
              const TO = MO.group,
                SO = TO.id,
                HO = TO.sampleRate,
                IO = "$posthog_sr_group_sampling_" + SO,
                uO = this._instance.get_property(IO);
              let kO = null,
                aO = !1,
                QO = !1,
                LO = !1;
              if (QS(uO)) {
                const DO = uO.sessionId,
                  MO = uO.sampleRate,
                  TO = uO.sampled;
                aO = "string" == typeof DO && DO !== OO, QO = PS(MO) && MO !== HO, kO = DO === OO && PS(MO) && MO === HO && xS(TO) ? TO : null
              } else kO = uO === OO || null, aO = "string" == typeof uO && uO !== OO, LO = uO === OO;
              const gO = aO || QO || LO || !xS(kO),
                zO = gO ? Pu(OO + SO, HO) : kO;
              gO && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: SO,
                group_name: TO.name,
                sampleRate: HO,
                isSampled: zO
              }), this.Qt.set(SO, zO), null === (DO = this._instance.persistence) || void 0 === DO || DO.register({
                [IO]: {
                  sessionId: OO,
                  sampleRate: HO,
                  sampled: zO
                }
              })
            }
            this.updateActiveTriggers(OO)
          }
          ensureSamplingDecision(OO) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var OO, DO, MO;
            null === (OO = this._instance.persistence) || void 0 === OO || OO.unregister("$session_is_sampled"), null === (DO = this._instance.persistence) || void 0 === DO || DO.unregister("$replay_sample_rate"), null === (MO = this._instance.persistence) || void 0 === MO || MO.unregister("$session_past_minimum_duration");
            for (const IO of this.Gt) {
              var TO, SO, HO;
              const OO = IO.group.id;
              null === (TO = this._instance.persistence) || void 0 === TO || TO.unregister("$posthog_sr_group_event_trigger_" + OO), null === (SO = this._instance.persistence) || void 0 === SO || SO.unregister("$posthog_sr_group_url_trigger_" + OO), null === (HO = this._instance.persistence) || void 0 === HO || HO.unregister("$posthog_sr_group_sampling_" + OO)
            }
          }
          updateActiveTriggers(OO) {
            const DO = [];
            for (const MO of this.Gt) {
              const TO = MO.group,
                SO = TO.id,
                HO = "trigger_activated" === MO.triggerStatus(OO),
                IO = !0 === this.Qt.get(SO);
              HO && DO.push({
                id: SO,
                name: TO.name,
                matched: !0,
                sampled: IO
              })
            }
            this._instance.register_for_session({
              [vH]: DO
            })
          }
          hasPendingTriggers(OO) {
            for (const DO of this.Gt)
              if ("trigger_pending" === DO.triggerStatus(OO)) return !0;
            return !1
          }
          getPendingTriggerConditions(OO) {
            return this.Gt.flatMap((DO => "trigger_pending" !== DO.triggerStatusNoSideEffects(OO) ? [] : DO.getPendingTriggerConditions(OO).map((OO => `trigger group "${DO.group.name}": ${OO}`))))
          }
          stop() {
            var OO;
            null === (OO = this.Wt) || void 0 === OO || OO.call(this), this.Wt = void 0, this.Gt.forEach((OO => OO.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(OO, DO) {
            const MO = OO.group.conditions.properties;
            return !MO || 0 === MO.length || Cu(MO, DO, this._instance.get_property(JS))
          }
          Jt(OO) {
            this.Gt.forEach((OO => OO.stop())), this.Gt = [], this.Qt.clear();
            for (const DO of OO) {
              const OO = new UI(this._instance, DO, ((OO, MO) => {
                this.qt("linked_flag_matched", {
                  flag: OO,
                  variant: MO,
                  group_id: DO.id,
                  group_name: DO.name
                }), this.Bt()
              }));
              this.Gt.push(OO)
            }
          }
        };
      const Ru = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        ju = 1e5,
        eu = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        yu = [],
        iu = () => !1,
        Yu = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Wu = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        fu = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Nu = "Accommodation AdministrativeArea Country Place State".split(" "),
        lu = {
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
            potentialAction: Wu,
            publisher: fu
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
            item: yu
          },
          Offer: {
            seller: fu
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
            manufacturer: fu,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: fu,
            areaServed: Nu,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: yu
          }
        },
        du = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), lu.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), lu.Event],
          [fu, lu.Organization],
          [Nu, lu.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), lu.Product]
        ];

      function qu(OO, DO) {
        return IS.call(OO, DO) ? OO[DO] : void 0
      }

      function hu(OO) {
        const DO = typeof OO;
        return zS(OO) || "string" === DO || "number" === DO || "boolean" === DO
      }

      function ru(OO, DO) {
        return DO && function(OO) {
          return gS(OO) && /^(https?:\/\/|\/|\.\.?\/)/i.test(OO.trim())
        }(OO) ? DO(OO.trim()) || void 0 : OO
      }

      function cu(OO, DO) {
        return kS(OO) && OO.every(hu) ? OO.map((OO => ru(OO, DO))).filter((OO => !LS(OO))) : hu(OO) ? ru(OO, DO) : void 0
      }

      function Ju(OO, DO) {
        if ("string" != typeof OO) return;
        const MO = OO.trim(),
          TO = MO.indexOf("#"),
          SO = 0 > TO ? MO : MO.slice(TO + 1);
        if (SO && !(0 > TO && (/^[a-z][a-z\d+.-]*:/i.test(MO) || MO.includes("/") || MO.includes("?")))) try {
          return DO(SO) ? SO : void 0
        } catch (OO) {
          return
        }
      }

      function Bu(OO) {
        if (IS.call(lu, OO)) return lu[OO];
        for (const [DO, MO] of du)
          if (DO.includes(OO)) return MO
      }

      function mu(OO, DO, MO) {
        Object.defineProperty(OO, DO, {
          configurable: !0,
          enumerable: !0,
          value: MO,
          writable: !0
        })
      }

      function Fu(OO, DO, MO, TO) {
        if (kS(OO)) {
          const SO = OO.map((OO => Fu(OO, DO, MO, TO))).filter((OO => !LS(OO)));
          return SO.length ? SO : void 0
        }
        return tu(OO, DO, MO, TO) || void 0
      }

      function tu(OO, DO, MO, TO) {
        if (!QS(OO) || ! function(OO) {
            return OO.remainingNodes ? (OO.remainingNodes--, !0) : (OO.exceeded = !0, !1)
          }(MO)) return null;
        const SO = qu(OO, "@type"),
          HO = function(OO) {
            const DO = new Set,
              MO = "string" == typeof OO ? [OO] : kS(OO) ? OO : [],
              TO = [];
            for (const SO of MO) {
              if ("string" != typeof SO) continue;
              const OO = SO.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= OO.length && eu.test(OO) && !DO.has(OO) && (DO.add(OO), TO.push(OO), 20 === TO.length)) break
            }
            return TO
          }(SO),
          IO = HO.filter((OO => !!Bu(OO) && (!TO || !TO.length || TO.includes(OO)))),
          uO = {};
        for (const aO of Yu) {
          const TO = "@type" === aO ? HO.length ? "string" == typeof SO ? HO[0] : HO : void 0 : "@id" === aO ? Ju(qu(OO, aO), DO) : cu(qu(OO, aO), MO.maskUrl);
          LS(TO) || mu(uO, aO, TO)
        }
        for (const aO of IO) {
          const TO = Bu(aO);
          for (const SO of Object.keys(TO)) {
            const HO = qu(OO, SO),
              IO = TO[SO];
            if (!0 === IO) {
              const OO = cu(HO, MO.maskUrl);
              LS(OO) || mu(uO, SO, OO)
            } else {
              const OO = Fu(HO, DO, MO, IO);
              LS(OO) || mu(uO, SO, OO)
            }
          }
        }
        const kO = Fu(qu(OO, "@graph"), DO, MO);
        return LS(kO) || mu(uO, "@graph", kO), Object.keys(uO).length ? uO : null
      }

      function ou(OO, DO, MO) {
        if (!QS(OO)) return null;
        const SO = qu(OO, "@context");
        if ("string" != typeof SO || !/^https?:\/\/schema\.org\/?$/.test(SO)) return null;
        const HO = tu(OO, DO, MO);
        return HO ? TO({
          "@context": "https://schema.org"
        }, HO) : null
      }

      function vu(OO) {
        var DO;
        return "SCRIPT" === OO.nodeName && "application/ld+json" === (null === (DO = OO.getAttribute("type")) || void 0 === DO ? void 0 : DO.trim().toLowerCase())
      }

      function Vu(OO, DO, MO) {
        if ("string" == typeof DO ? OO.classList.contains(DO) : DO && Array.from(OO.classList).some((OO => (DO.lastIndex = 0, DO.test(OO))))) return !0;
        try {
          return !!MO && OO.matches(MO)
        } catch (OO) {
          return !1
        }
      }

      function bu(OO, DO, MO) {
        for (let TO = OO; TO;) {
          if (Vu(TO, DO, MO)) return !0;
          const OO = TO.parentNode;
          TO = TO.parentElement || (OO && OO.nodeType === OO.DOCUMENT_FRAGMENT_NODE ? OO.host : null)
        }
        return !1
      }

      function Gu(OO) {
        return vu(OO) ? [OO] : OO.nodeType !== OO.ELEMENT_NODE ? [] : Array.from(OO.querySelectorAll("script")).filter(vu)
      }

      function nu(OO) {
        return QS(OO) ? OO.network_timing : OO
      }
      const Ok = YS("[SessionRecording]"),
        Dk = [1, 2, 3, 4, 5, 6, 7, 12],
        Mk = OO => ({
          rrwebMethod: OO,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Tk() {
        var OO;
        return null == SS || null === (OO = SS.__PosthogExtensions__) || void 0 === OO ? void 0 : OO.rrweb
      }

      function Sk() {
        var OO;
        return null === (OO = Tk()) || void 0 === OO ? void 0 : OO.record
      }

      function Hk(OO) {
        try {
          return JSON.stringify(OO)
        } catch (DO) {
          if (DO instanceof RangeError) throw DO;
          return JSON.stringify(OO, RI())
        }
      }

      function Ik(OO) {
        return au(function(OO, DO) {
          void 0 === DO && (DO = {});
          var MO = function() {
              var OO = 4294967295;
              return {
                p(DO) {
                  for (var MO = OO, TO = 0; DO.length > TO; ++TO) MO = uu[255 & MO ^ DO[TO]] ^ MO >>> 8;
                  OO = MO
                },
                d: () => 4294967295 ^ OO
              }
            }(),
            TO = OO.length;
          MO.p(OO);
          var SO, HO, IO, uO, kO = (uO = 10 + ((SO = DO).filename && SO.filename.length + 1 || 0), function(OO, DO, MO, TO, SO, HO) {
              var IO = OO.length,
                uO = new iI(TO + IO + 5 * (1 + Math.floor(IO / 7e3)) + 8),
                kO = uO.subarray(TO, uO.length - 8),
                aO = 0;
              if (!DO || 8 > IO)
                for (var QO = 0; IO >= QO; QO += 65535) {
                  var LO = QO + 65535;
                  IO > LO ? aO = Su(kO, aO, OO.subarray(QO, LO)) : (kO[QO] = HO, aO = Su(kO, aO, OO.subarray(QO, IO)))
                } else {
                  for (var gO = Iu[DO - 1], zO = gO >>> 13, EO = 8191 & gO, PO = (1 << MO) - 1, xO = new YI(32768), XO = new YI(PO + 1), pO = Math.ceil(MO / 3), wO = 2 * pO, CO = function(DO) {
                      return (OO[DO] ^ OO[DO + 1] << pO ^ OO[DO + 2] << wO) & PO
                    }, ZO = new WI(25e3), KO = new YI(288), UO = new YI(32), sO = 0, AO = 0, RO = (QO = 0, 0), jO = 0, eO = 0; IO > QO; ++QO) {
                    var yO = CO(QO),
                      iO = 32767 & QO,
                      YO = XO[yO];
                    if (xO[iO] = YO, XO[yO] = iO, QO >= jO) {
                      var WO = IO - QO;
                      if ((sO > 7e3 || RO > 24576) && WO > 423) {
                        aO = Hu(OO, kO, 0, ZO, KO, UO, AO, RO, eO, QO - eO, aO), RO = sO = AO = 0, eO = QO;
                        for (var fO = 0; 286 > fO; ++fO) KO[fO] = 0;
                        for (fO = 0; 30 > fO; ++fO) UO[fO] = 0
                      }
                      var NO = 2,
                        lO = 0,
                        dO = EO,
                        qO = iO - YO & 32767;
                      if (WO > 2 && yO == CO(QO - qO))
                        for (var hO = Math.min(zO, WO) - 1, rO = Math.min(32767, QO), cO = Math.min(258, WO); rO >= qO && --dO && iO != YO;) {
                          if (OO[QO + NO] == OO[QO + NO - qO]) {
                            for (var JO = 0; cO > JO && OO[QO + JO] == OO[QO + JO - qO]; ++JO);
                            if (JO > NO) {
                              if (NO = JO, lO = qO, JO > hO) break;
                              var BO = Math.min(qO, JO - 2),
                                mO = 0;
                              for (fO = 0; BO > fO; ++fO) {
                                var FO = QO - qO + fO + 32768 & 32767,
                                  tO = FO - xO[FO] + 32768 & 32767;
                                tO > mO && (mO = tO, YO = FO)
                              }
                            }
                          }
                          qO += (iO = YO) - (YO = xO[iO]) + 32768 & 32767
                        }
                      if (lO) {
                        ZO[RO++] = 268435456 | hI[NO] << 18 | rI[lO];
                        var oO = 31 & hI[NO],
                          vO = 31 & rI[lO];
                        AO += fI[oO] + NI[vO], ++KO[257 + oO], ++UO[vO], jO = QO + NO, ++sO
                      } else ZO[RO++] = OO[QO], ++KO[OO[QO]]
                    }
                  }
                  aO = Hu(OO, kO, HO, ZO, KO, UO, AO, RO, eO, QO - eO, aO)
                }
              return bI(uO, 0, TO + VI(aO) + 8)
            }(HO = OO, null == (IO = DO).level ? 6 : IO.level, null == IO.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(HO.length)))) : 12 + IO.mem, uO, 0, !0)),
            aO = kO.length;
          return function(OO, DO) {
            var MO = DO.filename;
            if (OO[0] = 31, OO[1] = 139, OO[2] = 8, OO[8] = 2 > DO.level ? 4 : 9 == DO.level ? 2 : 0, OO[9] = 3, 0 != DO.mtime && ku(OO, 4, Math.floor(new Date(DO.mtime || Date.now()) / 1e3)), MO) {
              OO[3] = 8;
              for (var TO = 0; MO.length >= TO; ++TO) OO[TO + 10] = MO.charCodeAt(TO)
            }
          }(kO, DO), ku(kO, aO - 8, MO.d()), ku(kO, aO - 4, TO), kO
        }(function(OO) {
          var DO = OO.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(OO);
          for (var MO = new iI(OO.length + (OO.length >>> 1)), TO = 0, SO = function(OO) {
              MO[TO++] = OO
            }, HO = 0; DO > HO; ++HO) {
            if (TO + 5 > MO.length) {
              var IO = new iI(TO + 8 + (DO - HO << 1));
              IO.set(MO), MO = IO
            }
            var uO = OO.charCodeAt(HO);
            128 > uO ? SO(uO) : 2048 > uO ? (SO(192 | uO >>> 6), SO(128 | 63 & uO)) : uO > 55295 && 57344 > uO ? (SO(240 | (uO = 65536 + (1047552 & uO) | 1023 & OO.charCodeAt(++HO)) >>> 18), SO(128 | uO >>> 12 & 63), SO(128 | uO >>> 6 & 63), SO(128 | 63 & uO)) : (SO(224 | uO >>> 12), SO(128 | uO >>> 6 & 63), SO(128 | 63 & uO))
          }
          return bI(MO, 0, TO)
        }(Hk(OO))), !0)
      }

      function uk(OO) {
        return kk.apply(this, arguments)
      }

      function kk() {
        return kk = HO((function*(OO) {
          const DO = yield function(OO) {
            return RS.apply(this, arguments)
          }(Hk(OO), zu.DEBUG, {
            rethrow: !0
          });
          return au(new Uint8Array(yield DO.arrayBuffer()), !0)
        })), kk.apply(this, arguments)
      }
      let ak, Qk;
      const Lk = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let gk = !1;

      function zk(OO) {
        var DO;
        return kS(OO) && 0 === OO.length ? (ak = null !== (DO = ak) && void 0 !== DO ? DO : Ik([]), ak) : Ik(OO)
      }

      function Ek(OO) {
        return Pk.apply(this, arguments)
      }

      function Pk() {
        return (Pk = HO((function*(OO) {
          var DO;
          return kS(OO) && 0 === OO.length ? ak || (Qk = null !== (DO = Qk) && void 0 !== DO ? DO : uk([]).then((OO => (ak = OO, OO))).catch((OO => {
            throw ak = void 0, Qk = void 0, OO
          })), Qk) : uk(OO)
        }))).apply(this, arguments)
      }

      function xk(OO) {
        return Lk && !gk && function(OO) {
          return 2 === OO.type || 3 === OO.type && (0 === OO.data.source || 8 === OO.data.source)
        }(OO)
      }

      function Xk(OO) {
        return {
          event: OO,
          size: eI(OO)
        }
      }

      function pk(OO, DO) {
        return TO(TO({}, OO), {}, {
          data: DO,
          cv: "2024-10"
        })
      }

      function wk(OO, DO) {
        return TO(TO({}, OO), {}, {
          cv: "2024-10",
          data: TO(TO({}, OO.data), DO)
        })
      }

      function Ck(OO) {
        try {
          if (2 === OO.type) return Xk(pk(OO, Ik(OO.data)));
          if (3 === OO.type && 0 === OO.data.source) return Xk(wk(OO, {
            texts: zk(OO.data.texts),
            attributes: zk(OO.data.attributes),
            removes: zk(OO.data.removes),
            adds: zk(OO.data.adds)
          }));
          if (3 === OO.type && 8 === OO.data.source) return Xk(wk(OO, {
            adds: OO.data.adds ? Ik(OO.data.adds) : void 0,
            removes: OO.data.removes ? Ik(OO.data.removes) : void 0
          }))
        } catch (OO) {
          Ok.warn("could not compress event - will use uncompressed event", OO)
        }
        return {
          event: OO,
          size: jI(OO)
        }
      }

      function Zk() {
        return (Zk = HO((function*(OO) {
          try {
            if (2 === OO.type) return Xk(pk(OO, yield uk(OO.data)));
            if (3 === OO.type && 0 === OO.data.source) {
              const [DO, MO, TO, SO] = yield Promise.all([Ek(OO.data.texts), Ek(OO.data.attributes), Ek(OO.data.removes), Ek(OO.data.adds)]);
              return Xk(wk(OO, {
                texts: DO,
                attributes: MO,
                removes: TO,
                adds: SO
              }))
            }
            if (3 === OO.type && 8 === OO.data.source) {
              const [DO, MO] = yield Promise.all([OO.data.adds ? uk(OO.data.adds) : void 0, OO.data.removes ? uk(OO.data.removes) : void 0]);
              return Xk(wk(OO, {
                adds: DO,
                removes: MO
              }))
            }
          } catch (DO) {
            return (OO => {
              if (!OO || "object" != typeof OO) return !1;
              const DO = "name" in OO ? String(OO.name) : "";
              return (OO => !(!OO || "object" != typeof OO) && "NotReadableError" === ("name" in OO ? String(OO.name) : ""))(OO) || DO === ZS
            })(DO) && (gk = !0), Ok.warn("could not compress event asynchronously - trying synchronous compression", DO), Ck(OO)
          }
          return {
            event: OO,
            size: jI(OO)
          }
        }))).apply(this, arguments)
      }

      function Kk(OO, DO) {
        return 5 === OO.type && OO.data.tag === DO
      }

      function Uk(OO) {
        return Kk(OO, "sessionIdle")
      }

      function sk(OO) {
        return Kk(OO, "$session_ending")
      }

      function Ak(OO) {
        return Kk(OO, "$session_starting")
      }
      var Rk = class {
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
          return Uu(this._instance.get_property(rH), this.sessionId)
        }
        get zt() {
          var OO;
          const DO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.sampleRate;
          return PS(DO) ? DO : null
        }
        get ie() {
          var OO, DO;
          return null !== (OO = null === (DO = this.re) || void 0 === DO ? void 0 : DO.getMinimumDuration(this.sessionId)) && void 0 !== OO ? OO : null
        }
        constructor(OO, DO) {
          this._instance = OO, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (OO, DO, MO) => {
            var TO, SO, HO, IO;
            if (!MO) return;
            if (OO === this.Xt && DO === this.je) return;
            const uO = !MO.noSessionId && (MO.activityTimeout || MO.sessionPastMaximumLength),
              kO = this.Xt,
              aO = this.je;
            var QO;
            if (uO && this.Vt("$session_ending", {
                currentSessionId: kO,
                currentWindowId: aO,
                nextSessionId: OO,
                nextWindowId: DO,
                changeReason: MO,
                lastActivityTimestamp: this.le,
                flushed_size: null === (QO = this.Be) || void 0 === QO ? void 0 : QO.currentTrackedSize(kO)
              }), null === (TO = this._instance.persistence) || void 0 === TO || TO.unregister("$debug_first_full_snapshot_timestamp"), null === (SO = Tk()) || void 0 === SO || null === (HO = SO.resetMaxDepthState) || void 0 === HO || HO.call(SO), this.Vt("$session_id_change", {
                sessionId: OO,
                windowId: DO,
                changeReason: MO
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === OO && this.je === DO)) {
              const DO = this.Xt !== OO && !1 !== this.de;
              this.de = "unknown", this.He(DO)
            }
            uO && this.Vt("$session_starting", {
              previousSessionId: kO,
              previousWindowId: aO,
              nextSessionId: OO,
              nextWindowId: DO,
              changeReason: MO,
              lastActivityTimestamp: this.le
            }), null === (IO = this.re) || void 0 === IO || IO.makeSamplingDecisions(OO)
          }, this.Ue = !1, this.We = () => {
            var OO;
            return (null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var OO, DO;
            if (0 === this.Rt.data.length) return null;
            const MO = null === (OO = this.Rt.data[0]) || void 0 === OO ? void 0 : OO.timestamp,
              TO = null === (DO = this.Rt.data[this.Rt.data.length - 1]) || void 0 === DO ? void 0 : DO.timestamp;
            return PS(MO) && PS(TO) ? TO - MO : null
          }, this.Ge = () => {
            var OO, DO;
            const MO = this.ie;
            if (!PS(MO)) return !1;
            if (null === (OO = null === (DO = this._instance.config.session_recording) || void 0 === DO ? void 0 : DO.strictMinimumDuration) || void 0 === OO || !OO) {
              const OO = this.Qe;
              return PS(OO) && OO >= 0 && MO > OO
            }
            if (this.We()) return !1;
            const TO = this.Ve();
            return !!zS(TO) || MO > TO || (null === (SO = this._instance.persistence) || void 0 === SO || SO.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var SO
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == DS ? void 0 : DS.visibilityState) && ("visible" === DS.visibilityState && (this.Je = !0), this.Vt("window " + DS.visibilityState, {}))
          }, this.Je = null == DO || DO;
          const {
            sessionId: MO,
            windowId: TO,
            sessionStartTimestamp: SO
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = MO, this.je = TO, this._sessionStartTimestamp = SO, this.et = new ZI(this._instance), this.Y = new CI(this._instance), this.tt = new KI(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Ok.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Eu(this._instance)
        }
        setDocumentWasEverVisible(OO) {
          OO && (this.Je = !0)
        }
        get ln() {
          var OO, DO, MO, TO, SO, HO, IO, uO, kO;
          const aO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.masking,
            QO = {
              maskAllInputs: null === (DO = this._instance.config.session_recording) || void 0 === DO ? void 0 : DO.maskAllInputs,
              maskTextSelector: null === (MO = this._instance.config.session_recording) || void 0 === MO ? void 0 : MO.maskTextSelector,
              blockSelector: null === (TO = this._instance.config.session_recording) || void 0 === TO ? void 0 : TO.blockSelector,
              maskAllElementAttributes: null === (SO = this._instance.config.session_recording) || void 0 === SO ? void 0 : SO.maskAllElementAttributes
            },
            LO = null !== (HO = null == QO ? void 0 : QO.maskAllInputs) && void 0 !== HO ? HO : null == aO ? void 0 : aO.maskAllInputs,
            gO = null !== (IO = null == QO ? void 0 : QO.maskTextSelector) && void 0 !== IO ? IO : null == aO ? void 0 : aO.maskTextSelector,
            zO = null !== (uO = null == QO ? void 0 : QO.blockSelector) && void 0 !== uO ? uO : null == aO ? void 0 : aO.blockSelector,
            EO = null !== (kO = null == QO ? void 0 : QO.maskAllElementAttributes) && void 0 !== kO ? kO : null == aO ? void 0 : aO.maskAllElementAttributes;
          return LS(LO) && LS(gO) && LS(zO) && LS(EO) ? void 0 : {
            maskAllInputs: null == LO || LO,
            maskTextSelector: gO,
            blockSelector: zO,
            maskAllElementAttributes: EO
          }
        }
        un() {
          var OO;
          if (this.xe) return;
          const DO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.masking;
          if (ES(DO)) return;
          const MO = this._instance.config.session_recording,
            TO = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((OO => {
              const TO = null == MO ? void 0 : MO[OO],
                SO = DO[OO];
              return !LS(TO) && TO !== SO
            }));
          0 !== TO.length && (this.xe = !0, Ok.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + TO.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == MO ? void 0 : MO.maskAllInputs,
              maskTextSelector: null == MO ? void 0 : MO.maskTextSelector,
              blockSelector: null == MO ? void 0 : MO.blockSelector,
              maskAllElementAttributes: null == MO ? void 0 : MO.maskAllElementAttributes
            },
            project: DO
          }))
        }
        get cn() {
          var OO;
          return pS(null === (OO = this._instance.config.session_recording.canvasCapture) || void 0 === OO ? void 0 : OO.resolutionScale, .1, 1, YS("canvas recording resolution scale"), 1)
        }
        get dn() {
          var OO, DO, MO, TO, SO, HO, IO;
          const uO = this._instance.config.session_recording.captureCanvas,
            kO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.canvasRecording,
            aO = null !== (DO = null !== (MO = null == uO ? void 0 : uO.recordCanvas) && void 0 !== MO ? MO : null == kO ? void 0 : kO.enabled) && void 0 !== DO && DO,
            QO = null !== (TO = null !== (SO = null == uO ? void 0 : uO.canvasFps) && void 0 !== SO ? SO : null == kO ? void 0 : kO.fps) && void 0 !== TO ? TO : 4;
          let LO = null !== (HO = null !== (IO = null == uO ? void 0 : uO.canvasQuality) && void 0 !== IO ? IO : null == kO ? void 0 : kO.quality) && void 0 !== HO ? HO : .4;
          if ("string" == typeof LO) {
            const OO = parseFloat(LO);
            LO = isNaN(OO) ? .4 : OO
          }
          return {
            enabled: aO,
            fps: pS(QO, 0, 12, YS("canvas recording fps"), 4),
            quality: pS(LO, 0, 1, YS("canvas recording quality"), .4)
          }
        }
        get hn() {
          var OO;
          const DO = !!(null === (OO = this.ne) || void 0 === OO ? void 0 : OO.consoleLogRecordingEnabled),
            MO = this._instance.config.enable_recording_console_log;
          return null != MO ? MO : DO
        }
        get PL() {
          var OO, DO, MO;
          const TO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.networkPayloadCapture,
            SO = {
              recordHeaders: null === (DO = this._instance.config.session_recording) || void 0 === DO ? void 0 : DO.recordHeaders,
              recordBody: null === (MO = this._instance.config.session_recording) || void 0 === MO ? void 0 : MO.recordBody
            },
            HO = (null == SO ? void 0 : SO.recordHeaders) || (null == TO ? void 0 : TO.recordHeaders),
            IO = (null == SO ? void 0 : SO.recordBody) || (null == TO ? void 0 : TO.recordBody),
            uO = nu(this._instance.config.capture_performance),
            kO = nu(null == TO ? void 0 : TO.capturePerformance),
            aO = !!(xS(uO) ? uO : kO);
          return HO || IO || aO ? {
            recordHeaders: HO,
            recordBody: IO,
            recordPerformance: aO
          } : void 0
        }
        vn() {
          var OO, DO;
          const MO = [],
            SO = null === (OO = SS.__PosthogExtensions__) || void 0 === OO || null === (OO = OO.rrwebPlugins) || void 0 === OO ? void 0 : OO.getRecordConsolePlugin;
          SO && this.hn && MO.push(SO());
          const HO = null === (DO = SS.__PosthogExtensions__) || void 0 === DO || null === (DO = DO.rrwebPlugins) || void 0 === DO ? void 0 : DO.getRecordNetworkPlugin;
          if (this.PL && aS(HO))
            if (!NS.includes(MS.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const OO = aS(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              MO.push(HO(TO(TO({}, ((OO, DO, MO) => {
                const SO = {
                    payloadSizeLimitBytes: nS.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...nS.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...DO.payloadHostDenyList || [], ...nS.payloadHostDenyList]
                  },
                  HO = !1 !== OO.session_recording.recordHeaders && DO.recordHeaders,
                  IO = !1 !== OO.session_recording.recordBody && DO.recordBody,
                  uO = !1 !== OO.capture_performance && DO.recordPerformance,
                  kO = (OO => {
                    const DO = GS(OO);
                    return OO => ((null == OO ? void 0 : OO.requestBody) && (OO.requestBody = HH(OO.requestBody, OO.requestHeaders, DO, "Request")), (null == OO ? void 0 : OO.responseBody) && (OO.responseBody = HH(OO.responseBody, OO.responseHeaders, DO, "Response")), OO)
                  })(SO),
                  aO = DO => {
                    return kO(((OO, DO, MO) => {
                      var TO;
                      if (null == MO ? void 0 : MO(OO.name)) return;
                      const SO = lS(OO.name);
                      let HO = 0 === DO.indexOf("http") ? null === (TO = lS(DO)) || void 0 === TO ? void 0 : TO.pathname : DO;
                      "/" === HO && (HO = "");
                      const IO = null == SO ? void 0 : SO.pathname.replace(HO || "", "");
                      return SO && IO && SH.some((OO => 0 === IO.indexOf(OO))) ? void 0 : OO
                    })((TH((TO = DO).requestHeaders), TH(TO.responseHeaders), TO), OO.api_host, MO));
                    var TO
                  },
                  QO = aS(OO.session_recording.maskNetworkRequestFn);
                return QO && aS(OO.session_recording.maskCapturedNetworkRequestFn) ? iS.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : QO && (OO.session_recording.maskCapturedNetworkRequestFn = DO => {
                  const MO = OO.session_recording.maskNetworkRequestFn({
                    url: DO.name
                  });
                  return !MO && DO.isInitial ? MO : TO(TO({}, DO), {}, {
                    name: null == MO ? void 0 : MO.url
                  })
                }), SO.maskRequestFn = aS(OO.session_recording.maskCapturedNetworkRequestFn) ? DO => {
                  var MO, TO;
                  const SO = aO(DO);
                  if (!SO) return;
                  const HO = SO.isInitial ? {
                      name: "",
                      entryType: SO.entryType,
                      startTime: SO.startTime,
                      duration: SO.duration,
                      endTime: SO.endTime,
                      timeOrigin: SO.timeOrigin,
                      timestamp: SO.timestamp,
                      isInitial: !0
                    } : void 0,
                    IO = null === (MO = (TO = OO.session_recording).maskCapturedNetworkRequestFn) || void 0 === MO ? void 0 : MO.call(TO, SO);
                  return ES(IO) && HO ? (uH.add(HO), HO) : null != IO ? IO : void 0
                } : OO => function(OO) {
                  if (!LS(OO)) return OO.requestBody = IH(OO.requestBody, "Request"), OO.responseBody = IH(OO.responseBody, "Response"), OO
                }(aO(OO)), TO(TO(TO({}, nS), SO), {}, {
                  recordHeaders: HO,
                  recordBody: IO,
                  recordPerformance: uO,
                  recordInitialRequests: uO,
                  streamNetworkBody: !0 === OO.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.PL, OO)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Ok.info("NetworkCapture not started because we are on localhost.");
          return MO
        }
        pn(OO) {
          return this._instance.config.disable_capture_url_hashes ? CS(OO) : OO
        }
        mn(OO) {
          const DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? CS(OO) : this.pn(OO),
            MO = this._instance.config.mask_personal_data_properties ? [...Ru, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(OO, DO) {
            if (!OO || !DO || !DO.length) return OO;
            const MO = OO.split("#"),
              TO = MO[1],
              SO = (MO[0] || "").split("?"),
              HO = SO[1],
              IO = SO[0],
              uO = (HO || "").split("&"),
              kO = [];
            for (let QO = 0; uO.length > QO; QO++) {
              const OO = uO[QO].split("=");
              kS(OO) && (DO.includes(OO[0]) ? kO.push(OO[0] + "=<masked>") : kO.push(uO[QO]))
            }
            let aO = IO;
            return null != HO && (aO += "?" + kO.join("&")), null != TO && (aO += "#" + TO), aO
          }(DO, MO))
        }
        gn(OO) {
          const DO = this._instance.config.session_recording;
          if (DO.maskCapturedNetworkRequestFn) {
            var MO;
            const TO = DO.maskCapturedNetworkRequestFn({
              name: OO
            });
            return null !== (MO = null == TO ? void 0 : TO.name) && void 0 !== MO ? MO : null == TO ? void 0 : TO.url
          }
          if (DO.maskNetworkRequestFn) {
            const MO = DO.maskNetworkRequestFn({
              url: OO
            });
            return null == MO ? void 0 : MO.url
          }
          return OO
        }
        yn(OO) {
          try {
            return OO.rrwebMethod(), !0
          } catch (DO) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: OO.enqueuedAt || Date.now(),
              attempt: OO.attempt + 1,
              rrwebMethod: OO.rrwebMethod
            }) : Ok.warn("could not emit queued rrweb event.", DO, OO), !1
          }
        }
        Vt(OO, DO) {
          return this.yn(Mk((() => Sk().addCustomEvent(OO, DO))))
        }
        bn() {
          var OO;
          return this.ae && !0 === (null === (OO = this._instance.config.session_recording) || void 0 === OO ? void 0 : OO.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(OO) {
          if (!this.bn()) return !1;
          try {
            const DO = Sk();
            return !!DO && (DO.addCustomEvent("$json_ld", OO), this.bn())
          } catch (OO) {
            return !1
          }
        }
        kn() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var DO;
            return null === (DO = this._n) || void 0 === DO ? void 0 : DO.scan(OO)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !nT) return;
            const OO = new URL(nT.location.href),
              DO = this.mn(OO.origin + OO.pathname + OO.search);
            this.xn !== DO && (this.xn = DO, this.Vt("$url_changed", {
              href: DO
            }))
          } catch (OO) {}
        }
        Cn() {
          if (this.ce.length) {
            const OO = [...this.ce];
            this.ce = [], OO.forEach((OO => {
              Date.now() - OO.enqueuedAt > 2e3 || this.yn(OO)
            }))
          }
        }
        jt() {
          return this.yn(Mk((() => Sk().takeFullSnapshot())))
        }
        get In() {
          var OO, DO, MO;
          if ((null === (OO = this.re) || void 0 === OO ? void 0 : OO.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var TO;
            const OO = null === (TO = this._instance.config.session_recording) || void 0 === TO ? void 0 : TO.trigger_pending_buffer_interval_millis;
            return PS(OO) && Number.isFinite(OO) && OO >= 1e3 && 36e5 >= OO ? OO : 6e4
          }
          return null !== (DO = null === (MO = this._instance.config.session_recording) || void 0 === MO ? void 0 : MO.full_snapshot_interval_millis) && void 0 !== DO ? DO : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const OO = this.In;
          OO && (this.Tn = setInterval((() => {
            this.jt()
          }), OO))
        }
        Bt(OO) {
          "event" === OO && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var OO;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (OO = this._n) || void 0 === OO || OO.scan(), clearInterval(this.Tn), Ok.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var OO;
          this.Y.urlBlocked && (null === (OO = this._n) || void 0 === OO || OO.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Ok.info("recording resumed"))
        }
        $n(OO, DO) {
          var MO;
          if ("event" === OO && this.Rn(), !this.ue && (null === (MO = this.re) || void 0 === MO ? void 0 : MO.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var TO, SO;
              const MO = "url" === OO ? cH : JH;
              null === (TO = this._instance.persistence) || void 0 === TO || TO.register({
                [MO]: this.sessionId
              }), null === (SO = this.re) || void 0 === SO || SO.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(OO + "_trigger_matched", {
                ["url" === OO ? "matchedUrl" : "matchedEvent"]: DO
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
          const OO = this._instance.get_property("$session_recording_remote_config");
          if (!OO) return;
          let DO;
          try {
            DO = QS(OO) ? OO : JSON.parse(OO)
          } catch (OO) {
            return void Ok.warn("persisted remote config for session recording is invalid and will be ignored", OO)
          }
          if (!this.isStarted && !this.Ue) {
            var MO;
            const TO = null !== (MO = DO.cache_timestamp) && void 0 !== MO ? MO : Date.now();
            if (Date.now() - TO > 36e5) return void Ok.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: TO,
              persistedConfig: OO
            })
          }
          return DO
        }
        On(OO, DO, MO) {
          this._instance.get_property(OO) && (DO(), MO())
        }
        start(OO) {
          var DO, MO;
          const TO = this.ne;
          if (!TO) return void Ok.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const OO = !1 !== this.de && !this.we;
            this.Ke(OO ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = OO, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: SO,
            windowId: HO,
            sessionStartTimestamp: IO
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = SO, this.je = HO, this._sessionStartTimestamp = IO, this.Ln(), null === (DO = this._instance.persistence) || void 0 === DO || DO.unregister("$debug_first_full_snapshot_timestamp"), (null == TO ? void 0 : TO.endpoint) && (this.oe = null == TO ? void 0 : TO.endpoint), this.re = 2 === (null == TO ? void 0 : TO.version) && (null == TO ? void 0 : TO.triggerGroups) && TO.triggerGroups.length > 0 ? new Au(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new su(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(TO), null === (MO = this.Wt) || void 0 === MO || MO.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((OO, DO) => this.$n(OO, DO))), this.On(lH, (() => {
            this.overrideSampling()
          }), (() => {
            var OO;
            return null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.unregister(lH)
          })), this.On(dH, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var OO;
            return null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.unregister(dH)
          })), this.On(hH, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var OO;
            return null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.unregister(hH)
          })), this.On(qH, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var OO;
            return null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.unregister(qH)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (fS(nT, "beforeunload", this.Ze), fS(nT, "pagehide", this.en), fS(nT, "offline", this.nn), fS(nT, "online", this.rn), fS(DS, "visibilitychange", this.sn), !this.De && aS(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && aS(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((OO, DO, MO) => {
              var TO;
              null === (TO = this.Ne) || void 0 === TO || TO.call(this), this.Ne = void 0, this.qe(OO, DO, MO)
            }))
          })) : aS(this.Yt.on) || Ok.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), ES(this.Le) && (this.Le = this._instance.on("eventCaptured", (OO => {
            try {
              if ("$pageview" === OO.event) {
                const DO = (null == OO ? void 0 : OO.properties.$current_url) ? this.mn(OO.properties.$current_url) : "";
                if (!DO) return;
                this.Vt("$pageview", {
                  href: DO
                })
              }
            } catch (OO) {
              Ok.error("Could not add $pageview to rrweb session", OO)
            }
          }))), "active" === this.status && this.qt(OO || "recording_initialized"))
        }
        Fn() {
          var OO, DO, MO, TO, SO, HO;
          null == nT || nT.removeEventListener("beforeunload", this.Ze), null == nT || nT.removeEventListener("pagehide", this.en), null == nT || nT.removeEventListener("offline", this.nn), null == nT || nT.removeEventListener("online", this.rn), null == DS || DS.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (OO = this.Le) || void 0 === OO || OO.call(this), this.Le = void 0, null === (DO = this.Wt) || void 0 === DO || DO.call(this), this.Wt = void 0, null === (MO = this.De) || void 0 === MO || MO.call(this), this.De = void 0, null === (TO = this.Fe) || void 0 === TO || TO.call(this), this.Fe = void 0, null === (SO = this.Ne) || void 0 === SO || SO.call(this), this.Ne = void 0, null === (HO = this.re) || void 0 === HO || HO.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var OO, DO;
          null === (OO = this.Bn) || void 0 === OO || OO.stop(), this.ce = [], null === (DO = this._n) || void 0 === DO || DO.stop(), this._n = void 0, this.ae = !1;
          try {
            var MO;
            null === (MO = this.se) || void 0 === MO || MO.call(this)
          } catch (OO) {
            Ok.warn("could not stop rrweb", OO)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const OO = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            OO === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Ok.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Ok.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Ok.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(OO) {
          this.Ue = !0, this.le = Date.now();
          try {
            var DO, MO;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (DO = Tk()) || void 0 === DO || null === (MO = DO.resetSnapshotCostState) || void 0 === MO || MO.call(DO), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(OO ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(OO) {
          let {
            preserveLogDedup: DO = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !LS(OO), this.Hn = OO, LS(OO)) return void(DO || (this.Vn = void 0));
          if (this.Ue) return;
          const MO = `${this.sessionId}:${OO}`;
          MO !== this.Vn && (this.Vn = MO, Ok.info(`holding buffer: ${OO}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: OO = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, OO && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Ok.info("discarded")
        }
        Qn(OO, DO, MO, TO, SO) {
          if (-1 === MO) return this.me += 1, void Ok.warn("could not stringify event - dropping it to keep the rest of the recording");
          const HO = {
            $snapshot_bytes: MO,
            $snapshot_data: DO,
            $session_id: TO,
            $window_id: SO
          };
          "disabled" !== this.status ? (this.Zn(OO, TO), this.Jn(HO)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (OO) {
            this.Se || (this.Se = !0, Ok.error("could not track full snapshot cost", OO))
          }
        }
        Xn() {
          var OO, DO;
          const MO = null === (OO = Tk()) || void 0 === OO || null === (DO = OO.getLastSnapshotCost) || void 0 === DO ? void 0 : DO.call(OO);
          MO && MO !== this.Wn && (this.Wn = MO, 500 > MO.durationMs || Ok.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(MO.durationMs),
            stylesheetMs: Math.round(MO.stylesheetMs),
            nodeCount: MO.nodeCount,
            cssRuleCount: MO.cssRuleCount,
            nonDeferrableCssRuleCount: MO.nonDeferrableCssRuleCount,
            deferredStylesheetCount: MO.deferredStylesheetCount
          }))
        }
        Zn(OO, DO) {
          2 !== OO.type ? 3 === OO.type && (LS(this.Te) || this.Te === DO || this.Re === DO || (this.Re = DO, Ok.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: DO
          }), this.jt())) : this.Te = DO
        }
        Yn(OO) {
          OO.counted && OO.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), OO.counted = !1, this.Ae = this.Ae.filter((DO => DO !== OO))
        }
        ti(OO, DO, MO) {
          OO.processed || OO.generation !== this.Oe || (OO.processed = !0, this.Qn(OO.event, DO, MO, OO.targetSessionId, OO.targetWindowId))
        }
        ei(OO) {
          try {
            let DO, MO = OO.event;
            if (OO.compressionEnabled) try {
              ({
                event: MO,
                size: DO
              } = Ck(OO.event))
            } catch (OO) {
              Ok.warn("could not process queued compression event - will use uncompressed event", OO)
            }
            LS(DO) && (DO = jI(OO.event));
            try {
              this.ti(OO, MO, DO)
            } catch (OO) {
              Ok.warn("could not capture queued compression event", OO)
            }
          } finally {
            this.Yn(OO)
          }
        }
        Xe() {
          [...this.Ae].forEach((OO => {
            try {
              this.ei(OO)
            } catch (OO) {
              Ok.warn("could not drain queued compression event", OO)
            }
          }))
        }
        ni(OO, DO, MO, TO) {
          var SO = this;
          const IO = {
            event: OO,
            compressionEnabled: DO,
            targetSessionId: MO,
            targetWindowId: TO,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(IO), this.$e += 1;
          const uO = (kO = HO((function*() {
            try {
              if (IO.processed) return;
              let MO, TO;
              try {
                const SO = DO ? xk(OO) ? yield function(OO) {
                  return Zk.apply(this, arguments)
                }(OO): Ck(OO): {
                  event: OO,
                  size: jI(OO)
                };
                MO = SO.event, TO = SO.size
              } catch (DO) {
                Ok.warn("could not process queued compression event - will use uncompressed event", DO), MO = OO, TO = jI(OO)
              }
              SO.ti(IO, MO, TO)
            } finally {
              SO.Yn(IO)
            }
          })), function() {
            return kO.apply(this, arguments)
          });
          var kO;
          this.jn = this.jn ? this.jn.catch((() => {})).then(uO) : uO()
        }
        onRRwebEmit(OO) {
          var DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !OO || !QS(OO)) return;
          if (4 === OO.type) {
            const DO = this.mn(OO.data.href);
            if (this.xn = DO, !DO) return;
            OO.data.href = DO
          } else this.Sn();
          if (null === (DO = this.re) || void 0 === DO || DO.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((OO, DO) => this.$n(OO, DO))), this.Y.urlBlocked && (5 !== (QO = OO).type || "recording paused" !== QO.data.tag)) return;
          2 === OO.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (LO = this.Bn) || void 0 === LO || LO.reset(), null === (gO = this._instance.persistence) || void 0 === gO || gO.register_once({
            $debug_first_full_snapshot_timestamp: OO.timestamp
          }, void 0));
          const zO = 2 === OO.type && (null === (MO = this.re) || void 0 === MO ? void 0 : MO.hasPendingTriggers(this.sessionId));
          zO && this.ii();
          const EO = this.Bn ? this.Bn.throttleMutations(OO) : OO;
          if (!EO) return void(!0 === this.de && this.he++);
          const PO = function(OO) {
              const DO = OO;
              if (DO && QS(DO) && 6 === DO.type && QS(DO.data) && "rrweb/console@1" === DO.data.plugin) {
                DO.data.payload.payload.length > 10 && (DO.data.payload.payload = DO.data.payload.payload.slice(0, 10), DO.data.payload.payload.push("...[truncated]"));
                const MO = [];
                for (let OO = 0; DO.data.payload.payload.length > OO; OO++) MO.push(DO.data.payload.payload[OO] && DO.data.payload.payload[OO].length > 2e3 ? DO.data.payload.payload[OO].slice(0, 2e3) + "...[truncated]" : DO.data.payload.payload[OO]);
                return DO.data.payload.payload = MO, OO
              }
              return OO
            }(EO),
            xO = function(OO) {
              return sk(OO) ? OO.data.payload : null
            }(PO),
            XO = function(OO) {
              return Ak(OO) ? OO.data.payload : null
            }(PO),
            pO = function(OO) {
              return Uk(OO) ? OO.data.payload : null
            }(PO);
          xO || XO ? (null == xO ? void 0 : xO.lastActivityTimestamp) && (PO.timestamp = xO.lastActivityTimestamp) : (null == pO ? void 0 : pO.sessionId) || this.ri(PO);
          const wO = null !== (TO = null !== (SO = null !== (HO = null == xO ? void 0 : xO.currentSessionId) && void 0 !== HO ? HO : null == XO ? void 0 : XO.nextSessionId) && void 0 !== SO ? SO : null == pO ? void 0 : pO.sessionId) && void 0 !== TO ? TO : this.Xt,
            CO = null !== (IO = null !== (uO = null !== (kO = null == xO ? void 0 : xO.currentWindowId) && void 0 !== kO ? kO : null == XO ? void 0 : XO.nextWindowId) && void 0 !== uO ? uO : null == pO ? void 0 : pO.windowId) && void 0 !== IO ? IO : this.je;
          if (!0 === this.de && ! function(OO) {
              return Uk(OO) || sk(OO) || Ak(OO)
            }(PO)) return void(function(OO) {
            return 2 === OO.type || 4 === OO.type || 3 === OO.type && 9 !== OO.data.source
          }(PO) && this.he++);
          2 === PO.type && (this.he = 0), pO && (PO.timestamp = pO.lastActivityTimestamp + pO.threshold);
          const ZO = this.ae;
          this.ae = !0, zO ? this.kn(!0) : ZO || this.kn();
          const KO = null === (aO = this._instance.config.session_recording.compress_events) || void 0 === aO || aO;
          if (5 === PO.type && "$json_ld" === PO.data.tag) {
            let DO;
            try {
              DO = nT ? this.mn(nT.location.href) : void 0
            } catch (OO) {}
            PO.data.href = DO
          }
          if (this.$e > 0 || KO && xk(PO)) return void this.ni(PO, KO, wO, CO);
          const {
            event: UO,
            size: sO
          } = KO ? Ck(PO) : {
            event: PO,
            size: jI(PO)
          };
          this.Qn(PO, UO, sO, wO, CO)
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
          }) : TI
        }
        log(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var MO;
          null === (MO = this._instance.sessionRecording) || void 0 === MO || MO.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: DO,
                trace: [],
                payload: [JSON.stringify(OO)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var OO;
          null === (OO = this._instance.persistence) || void 0 === OO || OO.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(OO) {
          this.$n(OO), this.Rn()
        }
        oi() {
          try {
            var OO;
            const DO = null == nT || null === (OO = nT.location) || void 0 === OO ? void 0 : OO.href;
            if (!DO) return;
            const MO = this.mn(DO);
            if (!MO) return;
            return new URL(MO).hostname || void 0
          } catch (OO) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((OO => 5 === (null == OO ? void 0 : OO.type) && !sk(OO) && !Ak(OO)))
        }
        li() {
          var OO, DO;
          return null !== (OO = null === (DO = this.re) || void 0 === DO ? void 0 : DO.getPendingTriggerConditions(this.sessionId)) && void 0 !== OO ? OO : []
        }
        ui(OO) {
          if ("buffering" !== OO) return LS(this.ci) || this._instance.register_for_session({
            [VH]: []
          }), void(this.ci = void 0);
          const DO = this.li();
          if (0 === DO.length) return LS(this.ci) || this._instance.register_for_session({
            [VH]: []
          }), void(this.ci = void 0);
          const MO = DO.join(", "),
            TO = `${this.sessionId}:${MO}`;
          TO !== this.ci && (this.ci = TO, this._instance.register_for_session({
            [VH]: DO
          }), Ok.info(`buffering: ${MO}`))
        }
        di() {
          var OO;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.hi) && gu.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, gu.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const OO = gu.Dt(this.an);
          gu.Pt(this.an), QS(OO) && kS(OO.data) && 0 !== OO.data.length && kS(OO.sizes) && OO.sizes.length === OO.data.length && PS(OO.size) && OO.sessionId === this.Xt && OO.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = OO))
        }
        Ye() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var DO;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (OO && this.fi(), this.Rt);
          const MO = this.Rt;
          null === (DO = this.re) || void 0 === DO || DO.ensureSamplingDecision(this.sessionId);
          const SO = this.Ge(),
            HO = this.status;
          if (this.ui(HO), "buffering" === HO || "paused" === HO || "disabled" === HO || SO) return !OO || "active" !== HO && "sampled" !== HO || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== MO) return this.Rt;
          if (MO.data.length > 0) {
            var IO;
            const OO = this.oi();
            yI(MO).forEach((DO => {
              try {
                var MO;
                null === (MO = this.Be) || void 0 === MO || MO.trackSize(DO.sessionId, DO.size), this.mi(TO(TO(TO(TO({
                  $snapshot_bytes: DO.size,
                  $snapshot_data: DO.data,
                  $session_id: DO.sessionId,
                  $window_id: DO.windowId,
                  $lib: zu.LIB_NAME,
                  $lib_version: zu.LIB_VERSION,
                  $snapshot_host: OO
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (OO) {
                Ok.warn("could not capture snapshot chunk - skipping it", OO)
              }
            })), LS(this.pi) || (gu.Pt(this.an), this.pi = void 0), null === (IO = this.re) || void 0 === IO || IO.onFlushComplete()
          }
          return this.tn()
        }
        Jn(OO) {
          var DO;
          const MO = 2 + ((null === (DO = this.Rt) || void 0 === DO ? void 0 : DO.data.length) || 0),
            TO = OO.$session_id,
            SO = this.Rt.sessionId !== TO;
          if (SO || !0 !== this.de && !this.ge && this.Rt.size + OO.$snapshot_bytes + MO > 943718.4) {
            const DO = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== DO) return;
            SO && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = TO, this.Rt.windowId = OO.$window_id
          }
          this.ge && (this.be || this.Rt.size + OO.$snapshot_bytes + MO > 943718.4) ? this.be = !0 : (this.Rt.size += OO.$snapshot_bytes, this.Rt.data.push(OO.$snapshot_data), this.Rt.sizes.push(OO.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(OO) {
          this._instance.capture("$snapshot", OO, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var OO, DO;
          const MO = null === (OO = this.Rt) || void 0 === OO ? void 0 : OO.data[(null === (DO = this.Rt) || void 0 === DO ? void 0 : DO.data.length) - 1];
          return MO ? MO.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let OO = -1;
          for (let DO = this.Rt.data.length - 1; DO >= 0; DO--)
            if (4 === this.Rt.data[DO].type) {
              OO = DO;
              break
            } return 0 > OO ? this.tn() : (this.Rt.data = this.Rt.data.slice(OO), this.Rt.sizes = this.Rt.sizes.slice(OO), this.Rt.size = this.Rt.sizes.reduce(((OO, DO) => OO + DO), 0), this.Rt)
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
        qt(OO, DO) {
          this._instance.register_for_session({
            [MI]: OO
          }), Ok.info(OO.replace("_", " "), DO), "session_id_changed" !== OO && this.Vt("$recording_started", TO({
            reason: OO
          }, DO))
        }
        gi(OO) {
          var DO;
          return 3 === OO.type && -1 !== Dk.indexOf(null === (DO = OO.data) || void 0 === DO ? void 0 : DO.source)
        }
        ri(OO) {
          const DO = this.gi(OO);
          DO || !0 === this.de || OO.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: OO.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: MO,
            sessionId: TO
          } = this.Yt.checkAndGetSessionAndWindowId(!DO, OO.timestamp);
          let SO = !1;
          if (DO && (this.le = OO.timestamp, this.de)) {
            const DO = "unknown" === this.de;
            this.de = !1, DO || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: OO.type
            }), SO = !0)
          }
          const HO = this.Xt !== TO,
            IO = this.je !== MO;
          if (this.je = MO, this.Xt = TO, HO || IO) {
            const OO = HO && !1 !== this.de;
            OO && (this.de = "unknown"), this.He(OO)
          } else if (DO && this.Rn(), SO) {
            var uO;
            const OO = ["sampled", "active"].includes(this.status) || (null === (uO = this.re) || void 0 === uO ? void 0 : uO.hasPendingTriggers(this.sessionId));
            this.he > 0 && OO && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var OO;
          null === (OO = this.re) || void 0 === OO || OO.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var OO;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (OO = this.Be) || void 0 === OO ? void 0 : OO.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [OI]: this.yi,
            [DI]: this._e
          }
        }
        get yi() {
          var OO, DO, MO;
          return !!this.se && (null === (OO = null === (DO = Sk()) || void 0 === DO || null === (MO = DO.isRecording) || void 0 === MO ? void 0 : MO.call(DO)) || void 0 === OO || OO)
        }
        Dn() {
          var OO;
          if (this.se) return;
          this._e = !0;
          const DO = {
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
            MO = this._instance.config.session_recording;
          for (const [QO, LO] of Object.entries(MO || {}))
            if (QO in DO)
              if ("maskInputOptions" === QO) DO.maskInputOptions = TO({
                password: !0
              }, LO);
              else if ("sampling" === QO) {
            const OO = null != LO ? LO : {},
              MO = {};
            LS(OO.mousemove) || (MO.mousemove = OO.mousemove), LS(OO.mouseInteraction) || (MO.mouseInteraction = OO.mouseInteraction), DO.sampling = MO
          } else DO[QO] = LO;
          var SO, HO, IO, uO;
          !0 === (null == MO ? void 0 : MO.captureJsonLd) && !0 !== DO.slimDOMOptions && "all" !== DO.slimDOMOptions && (DO.slimDOMOptions = TO(TO({}, DO.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (DO.recordCanvas = !0, DO.sampling = TO(TO({}, DO.sampling), {}, {
            canvas: this.dn.fps
          }), DO.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, DO.canvasResolutionScale = this.cn, DO.canvasMasking = {
            configured: () => {
              var OO;
              return aS(null === (OO = this._instance.config.session_recording) || void 0 === OO || null === (OO = OO.canvasCapture) || void 0 === OO ? void 0 : OO.maskRegionsFn)
            },
            regionsFn: OO => {
              var DO;
              const MO = null === (DO = this._instance.config.session_recording) || void 0 === DO || null === (DO = DO.canvasCapture) || void 0 === DO ? void 0 : DO.maskRegionsFn;
              if (aS(MO)) try {
                var TO;
                return null !== (TO = MO(OO)) && void 0 !== TO ? TO : null
              } catch (OO) {
                return this.Ie || (this.Ie = !0, Ok.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", OO)), null
              }
            }
          }), this.ln && (DO.maskAllInputs = null === (SO = this.ln.maskAllInputs) || void 0 === SO || SO, DO.maskTextSelector = null !== (HO = this.ln.maskTextSelector) && void 0 !== HO ? HO : void 0, DO.blockSelector = null !== (IO = this.ln.blockSelector) && void 0 !== IO ? IO : void 0, DO.maskAllElementAttributes = null !== (uO = this.ln.maskAllElementAttributes) && void 0 !== uO && uO), DO.maskAllElementAttributes && DO.maskAttributeFn && (DO.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Ok.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const kO = Sk();
          if (!kO) return void Ok.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (OO = this.Bn) && void 0 !== OO ? OO : new Qu(kO, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (OO, DO) => {
              const MO = `Too many mutations on node '${OO}'. Rate limiting. This could be due to SVG animations or something similar`;
              Ok.info(MO, {
                node: DO
              }), this.log("[SessionRecording] " + MO, "warn")
            },
            onDroppedAttributeMutations: OO => this.fe += OO,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: OO => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += OO
            },
            requestFullSnapshot: () => this.jt()
          });
          const aO = this.vn();
          if (this.se = kO(TO(TO({
              emit: OO => {
                this.onRRwebEmit(OO)
              },
              plugins: aO,
              errorHandler: (OO, DO) => "rrweb" === DO && (this.Me || (this.Me = !0, Ok.error("rrweb internal error - recording will continue but may be incomplete", OO)), !0)
            }, DO), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Ok.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == MO ? void 0 : MO.captureJsonLd) && DS && (null == nT ? void 0 : nT.MutationObserver) && !this._n && (this._n = function(OO, DO, MO) {
            const TO = new WeakMap,
              SO = MO.getCaptureState || (() => !0);
            let HO = ju;
            const IO = function(OO, DO) {
                const MO = DO.attributeFilter;
                return DO.maskAllElementAttributes || DO.maskAttributeFn || (null == MO ? void 0 : MO.length) && !MO.includes("id") ? iu : MO => {
                  const TO = OO.getElementById(MO);
                  return !!TO && "SCRIPT" !== TO.nodeName && (!DO.isRecordedElement || DO.isRecordedElement(TO)) && !bu(TO, DO.blockClass, DO.blockSelector)
                }
              }(OO, MO),
              uO = DO => {
                try {
                  const uO = SO();
                  if (!HO || !1 === uO || !DO.isConnected || DO.ownerDocument !== OO || function(OO, DO) {
                      return bu(OO, DO.blockClass, DO.blockSelector) || bu(OO, DO.maskTextClass, DO.maskTextSelector)
                    }(DO, MO)) return;
                  const kO = function(OO) {
                    let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iu,
                      MO = arguments.length > 2 ? arguments[2] : void 0;
                    if (!OO || OO.length > ju) return null;
                    try {
                      const TO = JSON.parse(OO),
                        SO = {
                          maskUrl: MO,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        HO = kS(TO) ? TO.map((OO => ou(OO, DO, SO))) : ou(TO, DO, SO);
                      if (SO.exceeded || zS(HO) || kS(HO) && (!HO.length || HO.some(zS))) return null;
                      const IO = JSON.stringify(HO);
                      return IO.length > 2e4 ? null : [HO, IO]
                    } catch (OO) {
                      return null
                    }
                  }(DO.text, IO, MO.maskUrl);
                  if (!kO) return void TO.delete(DO);
                  const [aO, QO] = kO;
                  if (zS(uO)) return void TO.set(DO, QO);
                  if (TO.get(DO) !== QO) {
                    if (QO.length > HO) return void(HO = 0);
                    MO.emit(aO) && (TO.set(DO, QO), HO -= QO.length)
                  }
                } catch (OO) {
                  return
                }
              };
            try {
              const MO = new DO((OO => {
                try {
                  if (!HO || !1 === SO()) return;
                  const DO = OO => {
                    for (const DO of Gu(OO)) uO(DO)
                  };
                  for (const MO of OO)
                    if ("childList" === MO.type) vu(MO.target) && uO(MO.target), MO.addedNodes.forEach(DO);
                    else if ("characterData" === MO.type) {
                    const OO = MO.target.parentNode;
                    OO && vu(OO) && uO(OO)
                  } else "attributes" === MO.type && vu(MO.target) && uO(MO.target)
                } catch (OO) {
                  return
                }
              }));
              return MO.observe(OO, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let DO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  HO && !1 !== SO() && Gu(OO.documentElement).forEach((OO => {
                    DO && TO.delete(OO), uO(OO)
                  }))
                },
                stop: () => MO.disconnect()
              }
            } catch (OO) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(DS, nT.MutationObserver, {
            maskUrl: OO => this.mn(OO),
            attributeFilter: DO.attributeFilter,
            blockClass: DO.blockClass,
            blockSelector: DO.blockSelector,
            isRecordedElement: OO => kO.mirror.getId(OO) > 0,
            maskAllElementAttributes: DO.maskAllElementAttributes,
            maskAttributeFn: DO.maskAttributeFn,
            maskTextClass: DO.maskTextClass,
            maskTextSelector: DO.maskTextSelector,
            getCaptureState: () => {
              var OO;
              return !0 !== (null === (OO = this._instance.config.session_recording) || void 0 === OO ? void 0 : OO.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: OO => this.wn(OO)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = xS(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: DO,
            activePlugins: aO.map((OO => null == OO ? void 0 : OO.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(OO, DO) {
          return this.Vt(OO, DO)
        }
      };
      SS.__PosthogExtensions__ = SS.__PosthogExtensions__ || {}, SS.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: OO => ({
          name: "rrweb/console@1",
          observer: GT,
          options: OO
        }),
        getRecordNetworkPlugin: OO => ({
          name: "rrweb/network@1",
          observer: NH,
          options: OO
        })
      }, SS.__PosthogExtensions__.rrweb = {
        record: NT,
        version: "v2",
        wasMaxDepthReached: () => DM,
        resetMaxDepthState() {
          DM = !1, OM = !1
        },
        getLastSnapshotCost: () => hO,
        getMutationCost: () => TO({}, mO),
        getDeferredStylesheetStats: () => TO({}, FO),
        getDiscardedDurationSamples: () => iO,
        getObserverInitFailures: () => vM.size ? Array.from(vM) : void 0,
        resetSnapshotCostState() {
          NO = 0, lO = 0, dO = 0, yO = 0, iO = 0, qO = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, hO = null, rO = null, cO = [], JO = 0, BO = 0, mO = {
            slowestBatchMs: 0
          }, FO = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, SS.__PosthogExtensions__.initSessionRecording = (OO, DO) => new Rk(OO, DO)
    }()
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);