/*! For license information please see kq0h7.344.d164f72e.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  43712: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => jI,
      f: () => eI,
      g: () => yI,
      h: () => uk
    });
    var TO, SO = Object.defineProperty,
      HO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? SO(OO, DO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: MO
      }) : OO[DO] = MO)(OO, "symbol" !== typeof DO ? DO + "" : DO, MO),
      IO = Object.defineProperty,
      uO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? IO(OO, DO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: MO
      }) : OO[DO] = MO)(OO, "symbol" !== typeof DO ? DO + "" : DO, MO),
      kO = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(kO || {});
    const aO = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      QO = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      LO = {},
      gO = {};

    function zO(OO) {
      if (LO[OO]) return LO[OO];
      const DO = globalThis[OO],
        MO = DO.prototype,
        TO = OO in aO ? aO[OO] : void 0,
        SO = Boolean(TO && TO.every((OO => {
          var DO, TO;
          return Boolean(null == (TO = null == (DO = Object.getOwnPropertyDescriptor(MO, OO)) ? void 0 : DO.get) ? void 0 : TO.toString().includes("[native code]"))
        }))),
        HO = OO in QO ? QO[OO] : void 0,
        IO = Boolean(HO && HO.every((OO => {
          var DO;
          return "function" === typeof MO[OO] && (null == (DO = MO[OO]) ? void 0 : DO.toString().includes("[native code]"))
        })));
      if (SO && IO && !globalThis.Zone) return LO[OO] = DO.prototype, DO.prototype;
      try {
        const TO = document.createElement("iframe");
        TO.style.display = "none", document.body.appendChild(TO);
        const SO = TO.contentWindow;
        if (!SO) return DO.prototype;
        const HO = SO[OO].prototype;
        if (!HO) return TO.remove(), MO;
        const IO = navigator.userAgent;
        return IO.includes("Safari") && !IO.includes("Chrome") ? (TO.classList.add("rr-block"), TO.setAttribute("__rrwebUntaintedMutationObserver", ""), gO[OO] = () => TO.remove()) : TO.remove(), LO[OO] = HO
      } catch {
        return MO
      }
    }
    const EO = {};

    function PO(OO, DO, MO) {
      var TO, SO;
      const HO = null == (TO = EO[OO]) ? void 0 : TO[MO];
      if (HO) return HO.call(DO);
      const IO = zO(OO),
        uO = null == (SO = Object.getOwnPropertyDescriptor(IO, MO)) ? void 0 : SO.get;
      return uO ? ((EO[OO] || (EO[OO] = {}))[MO] = uO, uO.call(DO)) : DO[MO]
    }
    const xO = {};

    function XO(OO, DO, MO) {
      const TO = `${OO}.${String(MO)}`;
      if (xO[TO]) return xO[TO].bind(DO);
      const SO = zO(OO)[MO];
      return "function" !== typeof SO ? DO[MO] : (xO[TO] = SO, SO.bind(DO))
    }
    let pO = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (pO = () => (new Date).getTime());
    const wO = {
      ownerDocument: function(OO) {
        return PO("Node", OO, "ownerDocument")
      },
      childNodes: function(OO) {
        return PO("Node", OO, "childNodes")
      },
      parentNode: function(OO) {
        return PO("Node", OO, "parentNode")
      },
      parentElement: function(OO) {
        return PO("Node", OO, "parentElement")
      },
      textContent: function(OO) {
        return PO("Node", OO, "textContent")
      },
      firstChild: function(OO) {
        return PO("Node", OO, "firstChild")
      },
      lastChild: function(OO) {
        return PO("Node", OO, "lastChild")
      },
      nextSibling: function(OO) {
        return PO("Node", OO, "nextSibling")
      },
      previousSibling: function(OO) {
        return PO("Node", OO, "previousSibling")
      },
      contains: function(OO, DO) {
        return XO("Node", OO, "contains")(DO)
      },
      getRootNode: function(OO) {
        return XO("Node", OO, "getRootNode")()
      },
      host: function(OO) {
        return OO && "host" in OO ? PO("ShadowRoot", OO, "host") : null
      },
      styleSheets: function(OO) {
        return OO.styleSheets
      },
      shadowRoot: function(OO) {
        return OO && "shadowRoot" in OO ? PO("Element", OO, "shadowRoot") : null
      },
      querySelector: function(OO, DO) {
        return PO("Element", OO, "querySelector")(DO)
      },
      querySelectorAll: function(OO, DO) {
        return PO("Element", OO, "querySelectorAll")(DO)
      },
      nowTimestamp: pO,
      mutationObserverCtor: function() {
        return [zO("MutationObserver").constructor, gO.MutationObserver ?? (() => {})]
      },
      patch: function(OO, DO, MO) {
        try {
          if (!(DO in OO)) return () => {};
          const TO = OO[DO],
            SO = MO(TO);
          return "function" === typeof SO && (SO.prototype = SO.prototype || {}, Object.defineProperties(SO, {
            __rrweb_original__: {
              enumerable: !1,
              value: TO
            }
          })), OO[DO] = SO, () => {
            OO[DO] = TO
          }
        } catch {
          return () => {}
        }
      }
    };

    function CO(OO) {
      return OO.nodeType === OO.ELEMENT_NODE
    }

    function ZO(OO) {
      const DO = OO && "host" in OO && "mode" in OO && wO.host(OO) || null;
      return Boolean(DO && "shadowRoot" in DO && wO.shadowRoot(DO) === OO)
    }

    function KO(OO) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(OO)
    }

    function UO(OO) {
      try {
        const MO = OO.rules || OO.cssRules;
        if (!MO) return null;
        let TO = OO.href;
        !TO && OO.ownerNode && (TO = OO.ownerNode.baseURI);
        const SO = Array.from(MO, (OO => sO(OO, TO))).join("");
        return (DO = SO).includes(" background-clip: text;") && !DO.includes(" -webkit-background-clip: text;") && (DO = DO.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), DO
      } catch (MO) {
        return null
      }
      var DO
    }

    function sO(OO, DO) {
      if (function(OO) {
          return "styleSheet" in OO
        }(OO)) {
        let DO;
        try {
          DO = UO(OO.styleSheet) || function(OO) {
            const {
              cssText: DO
            } = OO;
            if (DO.split('"').length < 3) return DO;
            const MO = ["@import", `url(${JSON.stringify(OO.href)})`];
            return "" === OO.layerName ? MO.push("layer") : OO.layerName && MO.push(`layer(${OO.layerName})`), OO.supportsText && MO.push(`supports(${OO.supportsText})`), OO.media.length && MO.push(OO.media.mediaText), MO.join(" ") + ";"
          }(OO)
        } catch (MO) {
          DO = OO.cssText
        }
        return OO.styleSheet.href ? dO(DO, OO.styleSheet.href) : DO
      } {
        let MO = OO.cssText;
        return function(OO) {
          return "selectorText" in OO
        }(OO) && OO.selectorText.includes(":") && (MO = function(OO) {
          const DO = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return OO.replace(DO, "$1\\$2")
        }(MO)), DO ? dO(MO, DO) : MO
      }
    }
    class AO {
      constructor() {
        uO(this, "idNodeMap", new Map), uO(this, "nodeMetaMap", new WeakMap)
      }
      getId(OO) {
        var DO;
        if (!OO) return -1;
        return (null == (DO = this.getMeta(OO)) ? void 0 : DO.id) ?? -1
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
        this.idNodeMap.delete(DO), OO.childNodes && OO.childNodes.forEach((OO => this.removeNodeFromMap(OO)))
      }
      has(OO) {
        return this.idNodeMap.has(OO)
      }
      hasNode(OO) {
        return this.nodeMetaMap.has(OO)
      }
      add(OO, DO) {
        const MO = DO.id;
        this.idNodeMap.set(MO, OO), this.nodeMetaMap.set(OO, DO)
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
    }

    function RO() {
      return new AO
    }

    function jO(OO) {
      let {
        element: DO,
        maskInputOptions: MO,
        tagName: TO,
        type: SO,
        value: HO,
        maskInputFn: IO
      } = OO, uO = HO || "";
      const kO = SO && eO(SO);
      return (MO[TO.toLowerCase()] || kO && MO[kO]) && (uO = IO ? IO(uO, DO) : "*".repeat(uO.length)), uO
    }

    function eO(OO) {
      return OO.toLowerCase()
    }
    const yO = "__rrweb_original__";

    function iO(OO) {
      const DO = OO.type;
      return OO.hasAttribute("data-rr-is-password") ? "password" : DO ? eO(DO) : null
    }

    function YO(OO, DO) {
      let MO;
      try {
        MO = new URL(OO, DO ?? window.location.href)
      } catch (SO) {
        return null
      }
      const TO = MO.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == TO ? void 0 : TO[1]) ?? null
    }
    const WO = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      fO = /^(?:[a-z+]+:)?\/\//i,
      NO = /^www\..*/i,
      lO = /^(data:)([^,]*),(.*)/i;

    function dO(OO, DO) {
      return (OO || "").replace(WO, ((OO, MO, TO, SO, HO, IO) => {
        const uO = TO || HO || IO,
          kO = MO || SO || "";
        if (!uO) return OO;
        if (fO.test(uO) || NO.test(uO)) return `url(${kO}${uO}${kO})`;
        if (lO.test(uO)) return `url(${kO}${uO}${kO})`;
        if ("/" === uO[0]) return `url(${kO}${function(OO){let DO="";return DO=OO.indexOf("//")>-1?OO.split("/").slice(0,3).join("/"):OO.split("/")[0],DO=DO.split("?")[0],DO}(DO)+uO}${kO})`;
        const aO = uO.split("#")[0],
          QO = uO.substring(aO.length),
          LO = DO.split("#")[0].split("/"),
          gO = aO.split("/");
        LO.pop();
        for (const DO of gO) "." !== DO && (".." === DO ? LO.pop() : LO.push(DO));
        return `url(${kO}${LO.join("/")}${QO}${kO})`
      }))
    }
    const qO = "(?:/\\*[^*]*\\*/)|[\\s;]",
      hO = new RegExp(`${qO}|\\b(0)px?`, "g"),
      rO = new RegExp(qO, "g");

    function cO(OO) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? OO.replace(rO, "") : OO.replace(hO, "$1")
    }

    function JO(OO, DO) {
      return function(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = Array.from(DO.childNodes),
          SO = [];
        let HO = 0;
        if (TO.length > 1 && OO && "string" === typeof OO) {
          let DO = cO(OO, MO);
          const IO = DO.length / OO.length;
          for (let uO = 1; uO < TO.length; uO++)
            if (TO[uO].textContent && "string" === typeof TO[uO].textContent) {
              const kO = cO(TO[uO].textContent, MO),
                aO = 100;
              let QO = 3;
              for (; QO < kO.length && (kO[QO].match(/[a-zA-Z0-9]/) || -1 !== kO.indexOf(kO.substring(0, QO), 1)); QO++);
              for (; QO < kO.length; QO++) {
                let LO = kO.substring(0, QO),
                  gO = DO.split(LO),
                  zO = -1;
                if (2 === gO.length) zO = gO[0].length;
                else if (gO.length > 2 && "" === gO[0] && "" !== TO[uO - 1].textContent) zO = DO.indexOf(LO, 1);
                else if (1 === gO.length) {
                  if (LO = LO.substring(0, LO.length - 1), gO = DO.split(LO), gO.length <= 1) return SO.push(OO), SO;
                  QO = aO + 1
                } else QO === kO.length - 1 && (zO = DO.indexOf(LO));
                if (gO.length >= 2 && QO > aO) {
                  const OO = TO[uO - 1].textContent;
                  if (OO && "string" === typeof OO) {
                    const MO = cO(OO).length;
                    zO = DO.indexOf(LO, MO)
                  } - 1 === zO && (zO = gO[0].length)
                }
                if (-1 !== zO) {
                  let uO = Math.floor(zO / IO);
                  for (; uO > 0 && uO < OO.length;) {
                    if (HO += 1, HO > 50 * TO.length) return SO.push(OO), SO;
                    const kO = cO(OO.substring(0, uO), MO);
                    if (kO.length === zO) {
                      SO.push(OO.substring(0, uO)), OO = OO.substring(uO), DO = DO.substring(zO);
                      break
                    }
                    kO.length < zO ? uO += Math.max(1, Math.floor((zO - kO.length) / IO)) : uO -= Math.max(1, Math.floor((kO.length - zO) * IO))
                  }
                  break
                }
              }
            }
        }
        return SO.push(OO), SO
      }(OO, DO).join("/* rr_split */")
    }
    let BO = 1;
    const mO = new RegExp("[^a-z0-9-_:]");

    function FO() {
      return BO++
    }
    let tO, oO;
    const vO = /^[^ \t\n\r\u000c]+/,
      VO = /^[, \t\n\r\u000c]+/;
    const bO = new WeakMap;

    function GO(OO, DO) {
      return DO && "" !== DO.trim() ? OD(OO, DO) : DO
    }

    function nO(OO) {
      return Boolean("svg" === OO.tagName || OO.ownerSVGElement)
    }

    function OD(OO, DO) {
      let MO = bO.get(OO);
      if (MO || (MO = OO.createElement("a"), bO.set(OO, MO)), DO) {
        if (DO.startsWith("blob:") || DO.startsWith("data:")) return DO
      } else DO = "";
      return MO.setAttribute("href", DO), MO.href
    }

    function DD(OO, DO, MO, TO) {
      return TO ? "src" === MO || "href" === MO && ("use" !== DO || "#" !== TO[0]) || "xlink:href" === MO && "#" !== TO[0] || "background" === MO && ["table", "td", "th"].includes(DO) ? GO(OO, TO) : "srcset" === MO ? function(OO, DO) {
        if ("" === DO.trim()) return DO;
        let MO = 0;

        function TO(OO) {
          let TO;
          const SO = OO.exec(DO.substring(MO));
          return SO ? (TO = SO[0], MO += TO.length, TO) : ""
        }
        const SO = [];
        for (; TO(VO), !(MO >= DO.length);) {
          let HO = TO(vO);
          if ("," === HO.slice(-1)) HO = GO(OO, HO.substring(0, HO.length - 1)), SO.push(HO);
          else {
            let TO = "";
            HO = GO(OO, HO);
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
      }(OO, TO) : "style" === MO ? dO(TO, OD(OO)) : "object" === DO && "data" === MO ? GO(OO, TO) : TO : TO
    }

    function MD(OO, DO, MO) {
      return ["video", "audio"].includes(OO) && "autoplay" === eO(DO)
    }

    function TD(OO, DO, MO) {
      if (!OO) return !1;
      if (OO.nodeType !== OO.ELEMENT_NODE) return !!MO && TD(wO.parentNode(OO), DO, MO);
      for (let TO = OO.classList.length; TO--;) {
        const MO = OO.classList[TO];
        if (DO.test(MO)) return !0
      }
      return !!MO && TD(wO.parentNode(OO), DO, MO)
    }

    function SD(OO, DO, MO, TO) {
      let SO;
      if (CO(OO)) {
        if (SO = OO, !wO.childNodes(SO).length) return !1
      } else {
        if (null === wO.parentElement(OO)) return !1;
        SO = wO.parentElement(OO)
      }
      try {
        if ("string" === typeof DO) {
          if (TO) {
            if (SO.closest(`.${DO}`)) return !0
          } else if (SO.classList.contains(DO)) return !0
        } else if (TD(SO, DO, TO)) return !0;
        if (MO)
          if (TO) {
            if (SO.closest(MO)) return !0
          } else if (SO.matches(MO)) return !0
      } catch (HO) {}
      return !1
    }

    function HD(OO, DO) {
      const {
        doc: MO,
        mirror: TO,
        blockClass: SO,
        blockSelector: HO,
        needsMask: IO,
        inlineStylesheet: uO,
        maskInputOptions: aO = {},
        maskTextFn: QO,
        maskInputFn: LO,
        dataURLOptions: gO = {},
        inlineImages: zO,
        recordCanvas: EO,
        keepIframeSrcFn: PO,
        newlyAddedElement: xO = !1,
        cssCaptured: XO = !1
      } = DO, pO = function(OO, DO) {
        if (!DO.hasNode(OO)) return;
        const MO = DO.getId(OO);
        return 1 === MO ? void 0 : MO
      }(MO, TO);
      switch (OO.nodeType) {
        case OO.DOCUMENT_NODE:
          return "CSS1Compat" !== OO.compatMode ? {
            type: kO.Document,
            childNodes: [],
            compatMode: OO.compatMode
          } : {
            type: kO.Document,
            childNodes: []
          };
        case OO.DOCUMENT_TYPE_NODE:
          return {
            type: kO.DocumentType, name: OO.name, publicId: OO.publicId, systemId: OO.systemId, rootId: pO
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
              dataURLOptions: aO = {},
              inlineImages: QO,
              recordCanvas: LO,
              keepIframeSrcFn: gO,
              newlyAddedElement: zO = !1,
              rootId: EO
            } = DO, PO = function(OO, DO, MO) {
              try {
                if ("string" === typeof DO) {
                  if (OO.classList.contains(DO)) return !0
                } else
                  for (let MO = OO.classList.length; MO--;) {
                    const TO = OO.classList[MO];
                    if (DO.test(TO)) return !0
                  }
                if (MO) return OO.matches(MO)
              } catch (TO) {}
              return !1
            }(OO, TO, SO), xO = function(OO) {
              if (OO instanceof HTMLFormElement) return "form";
              const DO = eO(OO.tagName);
              return mO.test(DO) ? "div" : DO
            }(OO);
            let XO = {};
            const pO = OO.attributes.length;
            for (let kO = 0; kO < pO; kO++) {
              const DO = OO.attributes[kO];
              MD(xO, DO.name, DO.value) || (XO[DO.name] = DD(MO, xO, eO(DO.name), DO.value))
            }
            if ("link" === xO && HO) {
              const DO = Array.from(MO.styleSheets).find((DO => DO.href === OO.href));
              let TO = null;
              DO && (TO = UO(DO)), TO && (delete XO.rel, delete XO.href, XO._cssText = TO)
            }
            if ("style" === xO && OO.sheet) {
              let DO = UO(OO.sheet);
              DO && (OO.childNodes.length > 1 && (DO = JO(DO, OO)), XO._cssText = DO)
            }
            if (["input", "textarea", "select"].includes(xO)) {
              const DO = OO.value,
                MO = OO.checked;
              "radio" !== XO.type && "checkbox" !== XO.type && "submit" !== XO.type && "button" !== XO.type && DO ? XO.value = jO({
                element: OO,
                type: iO(OO),
                tagName: xO,
                value: DO,
                maskInputOptions: IO,
                maskInputFn: uO
              }) : MO && (XO.checked = MO)
            }
            "option" === xO && (OO.selected && !IO.select ? XO.selected = !0 : delete XO.selected);
            "dialog" === xO && OO.open && (XO.rr_open_mode = OO.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === xO && LO)
              if ("2d" === OO.__context)(function(OO) {
                const DO = OO.getContext("2d");
                if (!DO) return !0;
                for (let MO = 0; MO < OO.width; MO += 50)
                  for (let TO = 0; TO < OO.height; TO += 50) {
                    const SO = DO.getImageData,
                      HO = yO in SO ? SO[yO] : SO;
                    if (new Uint32Array(HO.call(DO, MO, TO, Math.min(50, OO.width - MO), Math.min(50, OO.height - TO)).data.buffer).some((OO => 0 !== OO))) return !1
                  }
                return !0
              })(OO) || (XO.rr_dataURL = OO.toDataURL(aO.type, aO.quality));
              else if (!("__context" in OO)) {
              const DO = OO.toDataURL(aO.type, aO.quality),
                TO = MO.createElement("canvas");
              TO.width = OO.width, TO.height = OO.height;
              DO !== TO.toDataURL(aO.type, aO.quality) && (XO.rr_dataURL = DO)
            }
            if ("img" === xO && QO) {
              tO || (tO = MO.createElement("canvas"), oO = tO.getContext("2d"));
              const DO = OO,
                TO = DO.currentSrc || DO.getAttribute("src") || "<unknown-src>",
                SO = DO.crossOrigin,
                HO = () => {
                  DO.removeEventListener("load", HO);
                  try {
                    tO.width = DO.naturalWidth, tO.height = DO.naturalHeight, oO.drawImage(DO, 0, 0), XO.rr_dataURL = tO.toDataURL(aO.type, aO.quality)
                  } catch (OO) {
                    if ("anonymous" !== DO.crossOrigin) return DO.crossOrigin = "anonymous", void(DO.complete && 0 !== DO.naturalWidth ? HO() : DO.addEventListener("load", HO));
                    console.warn(`Cannot inline img src=${TO}! Error: ${OO}`)
                  }
                  "anonymous" === DO.crossOrigin && (SO ? XO.crossOrigin = SO : DO.removeAttribute("crossorigin"))
                };
              DO.complete && 0 !== DO.naturalWidth ? HO() : DO.addEventListener("load", HO)
            }
            if (["audio", "video"].includes(xO)) {
              const DO = XO;
              DO.rr_mediaState = OO.paused ? "paused" : "played", DO.rr_mediaCurrentTime = OO.currentTime, DO.rr_mediaPlaybackRate = OO.playbackRate, DO.rr_mediaMuted = OO.muted, DO.rr_mediaLoop = OO.loop, DO.rr_mediaVolume = OO.volume
            }
            zO || (OO.scrollLeft && (XO.rr_scrollLeft = OO.scrollLeft), OO.scrollTop && (XO.rr_scrollTop = OO.scrollTop));
            if (PO) {
              const {
                width: DO,
                height: MO
              } = OO.getBoundingClientRect();
              XO = {
                class: XO.class,
                rr_width: `${DO}px`,
                rr_height: `${MO}px`
              }
            }
            "iframe" !== xO || gO(XO.src) || (OO.contentDocument || (XO.rr_src = XO.src), delete XO.src);
            let wO;
            try {
              customElements.get(xO) && (wO = !0)
            } catch (CO) {}
            return {
              type: kO.Element,
              tagName: xO,
              attributes: XO,
              childNodes: [],
              isSVG: nO(OO) || void 0,
              needBlock: PO,
              rootId: EO,
              isCustom: wO
            }
          }(OO, {
            doc: MO,
            blockClass: SO,
            blockSelector: HO,
            inlineStylesheet: uO,
            maskInputOptions: aO,
            maskInputFn: LO,
            dataURLOptions: gO,
            inlineImages: zO,
            recordCanvas: EO,
            keepIframeSrcFn: PO,
            newlyAddedElement: xO,
            rootId: pO
          });
        case OO.TEXT_NODE:
          return function(OO, DO) {
            const {
              needsMask: MO,
              maskTextFn: TO,
              rootId: SO,
              cssCaptured: HO
            } = DO, IO = wO.parentNode(OO), uO = IO && IO.tagName;
            let aO = "";
            const QO = "STYLE" === uO || void 0,
              LO = "SCRIPT" === uO || void 0;
            LO ? aO = "SCRIPT_PLACEHOLDER" : HO || (aO = wO.textContent(OO), QO && aO && (aO = dO(aO, OD(DO.doc))));
            !QO && !LO && aO && MO && (aO = TO ? TO(aO, wO.parentElement(OO)) : aO.replace(/[\S]/g, "*"));
            return {
              type: kO.Text,
              textContent: aO || "",
              rootId: SO
            }
          }(OO, {
            doc: MO,
            needsMask: IO,
            maskTextFn: QO,
            rootId: pO,
            cssCaptured: XO
          });
        case OO.CDATA_SECTION_NODE:
          return {
            type: kO.CDATA, textContent: "", rootId: pO
          };
        case OO.COMMENT_NODE:
          return {
            type: kO.Comment, textContent: wO.textContent(OO) || "", rootId: pO
          };
        default:
          return !1
      }
    }

    function ID(OO) {
      return void 0 === OO || null === OO ? "" : OO.toLowerCase()
    }

    function uD(OO) {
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
      } : OO || {}
    }

    function kD(OO, DO) {
      const {
        doc: MO,
        mirror: TO,
        blockClass: SO,
        blockSelector: HO,
        maskTextClass: IO,
        maskTextSelector: uO,
        skipChild: aO = !1,
        inlineStylesheet: QO = !0,
        maskInputOptions: LO = {},
        maskTextFn: gO,
        maskInputFn: zO,
        slimDOMOptions: EO,
        dataURLOptions: PO = {},
        inlineImages: xO = !1,
        recordCanvas: XO = !1,
        onSerialize: pO,
        onIframeLoad: UO,
        iframeLoadTimeout: sO = 5e3,
        onStylesheetLoad: AO,
        stylesheetLoadTimeout: RO = 5e3,
        keepIframeSrcFn: jO = () => !1,
        newlyAddedElement: eO = !1,
        cssCaptured: yO = !1
      } = DO;
      let {
        needsMask: iO
      } = DO, {
        preserveWhiteSpace: WO = !0
      } = DO;
      if (!iO) {
        iO = SD(OO, IO, uO, void 0 === iO)
      }
      const fO = HD(OO, {
        doc: MO,
        mirror: TO,
        blockClass: SO,
        blockSelector: HO,
        needsMask: iO,
        inlineStylesheet: QO,
        maskInputOptions: LO,
        maskTextFn: gO,
        maskInputFn: zO,
        dataURLOptions: PO,
        inlineImages: xO,
        recordCanvas: XO,
        keepIframeSrcFn: jO,
        newlyAddedElement: eO,
        cssCaptured: yO
      });
      if (!fO) return console.warn(OO, "not serialized"), null;
      let NO;
      NO = TO.hasNode(OO) ? TO.getId(OO) : function(OO, DO) {
        if (DO.comment && OO.type === kO.Comment) return !0;
        if (OO.type === kO.Element) {
          if (DO.script && ("script" === OO.tagName || "link" === OO.tagName && ("preload" === OO.attributes.rel && "script" === OO.attributes.as || "modulepreload" === OO.attributes.rel) || "link" === OO.tagName && "prefetch" === OO.attributes.rel && "string" === typeof OO.attributes.href && "js" === YO(OO.attributes.href))) return !0;
          if (DO.headFavicon && ("link" === OO.tagName && "shortcut icon" === OO.attributes.rel || "meta" === OO.tagName && (ID(OO.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === ID(OO.attributes.name) || "icon" === ID(OO.attributes.rel) || "apple-touch-icon" === ID(OO.attributes.rel) || "shortcut icon" === ID(OO.attributes.rel)))) return !0;
          if ("meta" === OO.tagName) {
            if (DO.headMetaDescKeywords && ID(OO.attributes.name).match(/^description|keywords$/)) return !0;
            if (DO.headMetaSocial && (ID(OO.attributes.property).match(/^(og|twitter|fb):/) || ID(OO.attributes.name).match(/^(og|twitter):/) || "pinterest" === ID(OO.attributes.name))) return !0;
            if (DO.headMetaRobots && ("robots" === ID(OO.attributes.name) || "googlebot" === ID(OO.attributes.name) || "bingbot" === ID(OO.attributes.name))) return !0;
            if (DO.headMetaHttpEquiv && void 0 !== OO.attributes["http-equiv"]) return !0;
            if (DO.headMetaAuthorship && ("author" === ID(OO.attributes.name) || "generator" === ID(OO.attributes.name) || "framework" === ID(OO.attributes.name) || "publisher" === ID(OO.attributes.name) || "progid" === ID(OO.attributes.name) || ID(OO.attributes.property).match(/^article:/) || ID(OO.attributes.property).match(/^product:/))) return !0;
            if (DO.headMetaVerification && ("google-site-verification" === ID(OO.attributes.name) || "yandex-verification" === ID(OO.attributes.name) || "csrf-token" === ID(OO.attributes.name) || "p:domain_verify" === ID(OO.attributes.name) || "verify-v1" === ID(OO.attributes.name) || "verification" === ID(OO.attributes.name) || "shopify-checkout-api-token" === ID(OO.attributes.name))) return !0
          }
        }
        return !1
      }(fO, EO) || !WO && fO.type === kO.Text && !fO.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : FO();
      const lO = Object.assign(fO, {
        id: NO
      });
      if (TO.add(OO, lO), -2 === NO) return null;
      pO && pO(OO);
      let dO = !aO;
      if (lO.type === kO.Element) {
        dO = dO && !lO.needBlock, delete lO.needBlock;
        const DO = wO.shadowRoot(OO);
        DO && KO(DO) && (lO.isShadowHost = !0)
      }
      if ((lO.type === kO.Document || lO.type === kO.Element) && dO) {
        EO.headWhitespace && lO.type === kO.Element && "head" === lO.tagName && (WO = !1);
        const DO = {
          doc: MO,
          mirror: TO,
          blockClass: SO,
          blockSelector: HO,
          needsMask: iO,
          maskTextClass: IO,
          maskTextSelector: uO,
          skipChild: aO,
          inlineStylesheet: QO,
          maskInputOptions: LO,
          maskTextFn: gO,
          maskInputFn: zO,
          slimDOMOptions: EO,
          dataURLOptions: PO,
          inlineImages: xO,
          recordCanvas: XO,
          preserveWhiteSpace: WO,
          onSerialize: pO,
          onIframeLoad: UO,
          iframeLoadTimeout: sO,
          onStylesheetLoad: AO,
          stylesheetLoadTimeout: RO,
          keepIframeSrcFn: jO,
          cssCaptured: !1
        };
        if (lO.type === kO.Element && "textarea" === lO.tagName && void 0 !== lO.attributes.value);
        else {
          lO.type === kO.Element && void 0 !== lO.attributes._cssText && "string" === typeof lO.attributes._cssText && (DO.cssCaptured = !0);
          for (const MO of Array.from(wO.childNodes(OO))) {
            const OO = kD(MO, DO);
            OO && lO.childNodes.push(OO)
          }
        }
        let ZO = null;
        if (CO(OO) && (ZO = wO.shadowRoot(OO)))
          for (const OO of Array.from(wO.childNodes(ZO))) {
            const MO = kD(OO, DO);
            MO && (KO(ZO) && (MO.isShadow = !0), lO.childNodes.push(MO))
          }
      }
      const qO = wO.parentNode(OO);
      return qO && ZO(qO) && KO(qO) && (lO.isShadow = !0), lO.type === kO.Element && "iframe" === lO.tagName && function(OO, DO, MO) {
        const TO = OO.contentWindow;
        if (!TO) return;
        let SO, HO = !1;
        try {
          SO = TO.document.readyState
        } catch (uO) {
          return
        }
        if ("complete" !== SO) {
          const TO = setTimeout((() => {
            HO || (DO(), HO = !0)
          }), MO);
          return void OO.addEventListener("load", (() => {
            clearTimeout(TO), HO = !0, DO()
          }))
        }
        const IO = "about:blank";
        if (TO.location.href !== IO || OO.src === IO || "" === OO.src) return setTimeout(DO, 0), OO.addEventListener("load", DO);
        OO.addEventListener("load", DO)
      }(OO, (() => {
        const DO = OO.contentDocument;
        if (DO && UO) {
          const MO = kD(DO, {
            doc: DO,
            mirror: TO,
            blockClass: SO,
            blockSelector: HO,
            needsMask: iO,
            maskTextClass: IO,
            maskTextSelector: uO,
            skipChild: !1,
            inlineStylesheet: QO,
            maskInputOptions: LO,
            maskTextFn: gO,
            maskInputFn: zO,
            slimDOMOptions: EO,
            dataURLOptions: PO,
            inlineImages: xO,
            recordCanvas: XO,
            preserveWhiteSpace: WO,
            onSerialize: pO,
            onIframeLoad: UO,
            iframeLoadTimeout: sO,
            onStylesheetLoad: AO,
            stylesheetLoadTimeout: RO,
            keepIframeSrcFn: jO
          });
          MO && UO(OO, MO)
        }
      }), sO), lO.type === kO.Element && "link" === lO.tagName && "string" === typeof lO.attributes.rel && ("stylesheet" === lO.attributes.rel || "preload" === lO.attributes.rel && "string" === typeof lO.attributes.href && "css" === YO(lO.attributes.href)) && function(OO, DO, MO) {
        let TO, SO = !1;
        try {
          TO = OO.sheet
        } catch (IO) {
          return
        }
        if (TO) return;
        const HO = setTimeout((() => {
          SO || (DO(), SO = !0)
        }), MO);
        OO.addEventListener("load", (() => {
          clearTimeout(HO), SO = !0, DO()
        }))
      }(OO, (() => {
        if (AO) {
          const DO = kD(OO, {
            doc: MO,
            mirror: TO,
            blockClass: SO,
            blockSelector: HO,
            needsMask: iO,
            maskTextClass: IO,
            maskTextSelector: uO,
            skipChild: !1,
            inlineStylesheet: QO,
            maskInputOptions: LO,
            maskTextFn: gO,
            maskInputFn: zO,
            slimDOMOptions: EO,
            dataURLOptions: PO,
            inlineImages: xO,
            recordCanvas: XO,
            preserveWhiteSpace: WO,
            onSerialize: pO,
            onIframeLoad: UO,
            iframeLoadTimeout: sO,
            onStylesheetLoad: AO,
            stylesheetLoadTimeout: RO,
            keepIframeSrcFn: jO
          });
          DO && AO(OO, DO)
        }
      }), RO), lO
    }
    const aD = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      QD = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(OO) {
            OO.params.match(aD) && (OO.params = OO.params.replace(aD, "$1-$2"))
          }
        })
      },
      LD = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const OO = [];
          return {
            Rule: function(DO) {
              -1 === OO.indexOf(DO) && (OO.push(DO), DO.selectors.forEach((function(OO) {
                OO.includes(":hover") && (DO.selector += ",\n" + OO.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function gD(OO) {
      return OO && OO.__esModule && Object.prototype.hasOwnProperty.call(OO, "default") ? OO.default : OO
    }

    function zD(OO) {
      if (OO.__esModule) return OO;
      var DO = OO.default;
      if ("function" == typeof DO) {
        var MO = function OO() {
          return this instanceof OO ? Reflect.construct(DO, arguments, this.constructor) : DO.apply(this, arguments)
        };
        MO.prototype = DO.prototype
      } else MO = {};
      return Object.defineProperty(MO, "__esModule", {
        value: !0
      }), Object.keys(OO).forEach((function(DO) {
        var TO = Object.getOwnPropertyDescriptor(OO, DO);
        Object.defineProperty(MO, DO, TO.get ? TO : {
          enumerable: !0,
          get: function() {
            return OO[DO]
          }
        })
      })), MO
    }
    var ED, PD = {
      exports: {}
    };

    function xD() {
      if (ED) return PD.exports;
      ED = 1;
      var OO = String,
        DO = function() {
          return {
            isColorSupported: !1,
            reset: OO,
            bold: OO,
            dim: OO,
            italic: OO,
            underline: OO,
            inverse: OO,
            hidden: OO,
            strikethrough: OO,
            black: OO,
            red: OO,
            green: OO,
            yellow: OO,
            blue: OO,
            magenta: OO,
            cyan: OO,
            white: OO,
            gray: OO,
            bgBlack: OO,
            bgRed: OO,
            bgGreen: OO,
            bgYellow: OO,
            bgBlue: OO,
            bgMagenta: OO,
            bgCyan: OO,
            bgWhite: OO
          }
        };
      return PD.exports = DO(), PD.exports.createColors = DO, PD.exports
    }
    const XD = zD(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var pD, wD;

    function CD() {
      if (wD) return pD;
      wD = 1;
      let OO = xD(),
        DO = XD;
      class MO extends Error {
        constructor(OO, DO, TO, SO, HO, IO) {
          super(OO), this.name = "CssSyntaxError", this.reason = OO, HO && (this.file = HO), SO && (this.source = SO), IO && (this.plugin = IO), "undefined" !== typeof DO && "undefined" !== typeof TO && ("number" === typeof DO ? (this.line = DO, this.column = TO) : (this.line = DO.line, this.column = DO.column, this.endLine = TO.line, this.endColumn = TO.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, MO)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(MO) {
          if (!this.source) return "";
          let TO = this.source;
          null == MO && (MO = OO.isColorSupported), DO && MO && (TO = DO(TO));
          let SO, HO, IO = TO.split(/\r?\n/),
            uO = Math.max(this.line - 3, 0),
            kO = Math.min(this.line + 2, IO.length),
            aO = String(kO).length;
          if (MO) {
            let {
              bold: DO,
              gray: MO,
              red: TO
            } = OO.createColors(!0);
            SO = OO => DO(TO(OO)), HO = OO => MO(OO)
          } else SO = HO = OO => OO;
          return IO.slice(uO, kO).map(((OO, DO) => {
            let MO = uO + 1 + DO,
              TO = " " + (" " + MO).slice(-aO) + " | ";
            if (MO === this.line) {
              let DO = HO(TO.replace(/\d/g, " ")) + OO.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return SO(">") + HO(TO) + OO + "\n " + DO + SO("^")
            }
            return " " + HO(TO) + OO
          })).join("\n")
        }
        toString() {
          let OO = this.showSourceCode();
          return OO && (OO = "\n\n" + OO + "\n"), this.name + ": " + this.message + OO
        }
      }
      return pD = MO, MO.default = MO, pD
    }
    var ZD, KD, UD, sD, AD, RD, jD, eD, yD, iD, YD, WD, fD, ND, lD, dD, qD, hD, rD, cD, JD, BD, mD, FD, tD, oD, vD, VD, bD, GD, nD, OM, DM, MM, TM, SM, HM, IM, uM, kM, aM, QM, LM, gM, zM, EM, PM, xM, XM, pM, wM, CM, ZM, KM = {};

    function UM() {
      return ZD || (ZD = 1, KM.isClean = Symbol("isClean"), KM.my = Symbol("my")), KM
    }

    function sM() {
      if (UD) return KD;
      UD = 1;
      const OO = {
        after: "\n",
        beforeClose: "\n",
        beforeComment: "\n",
        beforeDecl: "\n",
        beforeOpen: " ",
        beforeRule: "\n",
        colon: ": ",
        commentLeft: " ",
        commentRight: " ",
        emptyBody: "",
        indent: "    ",
        semicolon: !1
      };
      class DO {
        constructor(OO) {
          this.builder = OO
        }
        atrule(OO, DO) {
          let MO = "@" + OO.name,
            TO = OO.params ? this.rawValue(OO, "params") : "";
          if ("undefined" !== typeof OO.raws.afterName ? MO += OO.raws.afterName : TO && (MO += " "), OO.nodes) this.block(OO, MO + TO);
          else {
            let SO = (OO.raws.between || "") + (DO ? ";" : "");
            this.builder(MO + TO + SO, OO)
          }
        }
        beforeAfter(OO, DO) {
          let MO;
          MO = "decl" === OO.type ? this.raw(OO, null, "beforeDecl") : "comment" === OO.type ? this.raw(OO, null, "beforeComment") : "before" === DO ? this.raw(OO, null, "beforeRule") : this.raw(OO, null, "beforeClose");
          let TO = OO.parent,
            SO = 0;
          for (; TO && "root" !== TO.type;) SO += 1, TO = TO.parent;
          if (MO.includes("\n")) {
            let DO = this.raw(OO, null, "indent");
            if (DO.length)
              for (let OO = 0; OO < SO; OO++) MO += DO
          }
          return MO
        }
        block(OO, DO) {
          let MO, TO = this.raw(OO, "between", "beforeOpen");
          this.builder(DO + TO + "{", OO, "start"), OO.nodes && OO.nodes.length ? (this.body(OO), MO = this.raw(OO, "after")) : MO = this.raw(OO, "after", "emptyBody"), MO && this.builder(MO), this.builder("}", OO, "end")
        }
        body(OO) {
          let DO = OO.nodes.length - 1;
          for (; DO > 0 && "comment" === OO.nodes[DO].type;) DO -= 1;
          let MO = this.raw(OO, "semicolon");
          for (let TO = 0; TO < OO.nodes.length; TO++) {
            let SO = OO.nodes[TO],
              HO = this.raw(SO, "before");
            HO && this.builder(HO), this.stringify(SO, DO !== TO || MO)
          }
        }
        comment(OO) {
          let DO = this.raw(OO, "left", "commentLeft"),
            MO = this.raw(OO, "right", "commentRight");
          this.builder("/*" + DO + OO.text + MO + "*/", OO)
        }
        decl(OO, DO) {
          let MO = this.raw(OO, "between", "colon"),
            TO = OO.prop + MO + this.rawValue(OO, "value");
          OO.important && (TO += OO.raws.important || " !important"), DO && (TO += ";"), this.builder(TO, OO)
        }
        document(OO) {
          this.body(OO)
        }
        raw(DO, MO, TO) {
          let SO;
          if (TO || (TO = MO), MO && (SO = DO.raws[MO], "undefined" !== typeof SO)) return SO;
          let HO = DO.parent;
          if ("before" === TO) {
            if (!HO || "root" === HO.type && HO.first === DO) return "";
            if (HO && "document" === HO.type) return ""
          }
          if (!HO) return OO[TO];
          let IO = DO.root();
          if (IO.rawCache || (IO.rawCache = {}), "undefined" !== typeof IO.rawCache[TO]) return IO.rawCache[TO];
          if ("before" === TO || "after" === TO) return this.beforeAfter(DO, TO);
          {
            let OO = "raw" + ((uO = TO)[0].toUpperCase() + uO.slice(1));
            this[OO] ? SO = this[OO](IO, DO) : IO.walk((OO => {
              if (SO = OO.raws[MO], "undefined" !== typeof SO) return !1
            }))
          }
          var uO;
          return "undefined" === typeof SO && (SO = OO[TO]), IO.rawCache[TO] = SO, SO
        }
        rawBeforeClose(OO) {
          let DO;
          return OO.walk((OO => {
            if (OO.nodes && OO.nodes.length > 0 && "undefined" !== typeof OO.raws.after) return DO = OO.raws.after, DO.includes("\n") && (DO = DO.replace(/[^\n]+$/, "")), !1
          })), DO && (DO = DO.replace(/\S/g, "")), DO
        }
        rawBeforeComment(OO, DO) {
          let MO;
          return OO.walkComments((OO => {
            if ("undefined" !== typeof OO.raws.before) return MO = OO.raws.before, MO.includes("\n") && (MO = MO.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof MO ? MO = this.raw(DO, null, "beforeDecl") : MO && (MO = MO.replace(/\S/g, "")), MO
        }
        rawBeforeDecl(OO, DO) {
          let MO;
          return OO.walkDecls((OO => {
            if ("undefined" !== typeof OO.raws.before) return MO = OO.raws.before, MO.includes("\n") && (MO = MO.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof MO ? MO = this.raw(DO, null, "beforeRule") : MO && (MO = MO.replace(/\S/g, "")), MO
        }
        rawBeforeOpen(OO) {
          let DO;
          return OO.walk((OO => {
            if ("decl" !== OO.type && (DO = OO.raws.between, "undefined" !== typeof DO)) return !1
          })), DO
        }
        rawBeforeRule(OO) {
          let DO;
          return OO.walk((MO => {
            if (MO.nodes && (MO.parent !== OO || OO.first !== MO) && "undefined" !== typeof MO.raws.before) return DO = MO.raws.before, DO.includes("\n") && (DO = DO.replace(/[^\n]+$/, "")), !1
          })), DO && (DO = DO.replace(/\S/g, "")), DO
        }
        rawColon(OO) {
          let DO;
          return OO.walkDecls((OO => {
            if ("undefined" !== typeof OO.raws.between) return DO = OO.raws.between.replace(/[^\s:]/g, ""), !1
          })), DO
        }
        rawEmptyBody(OO) {
          let DO;
          return OO.walk((OO => {
            if (OO.nodes && 0 === OO.nodes.length && (DO = OO.raws.after, "undefined" !== typeof DO)) return !1
          })), DO
        }
        rawIndent(OO) {
          if (OO.raws.indent) return OO.raws.indent;
          let DO;
          return OO.walk((MO => {
            let TO = MO.parent;
            if (TO && TO !== OO && TO.parent && TO.parent === OO && "undefined" !== typeof MO.raws.before) {
              let OO = MO.raws.before.split("\n");
              return DO = OO[OO.length - 1], DO = DO.replace(/\S/g, ""), !1
            }
          })), DO
        }
        rawSemicolon(OO) {
          let DO;
          return OO.walk((OO => {
            if (OO.nodes && OO.nodes.length && "decl" === OO.last.type && (DO = OO.raws.semicolon, "undefined" !== typeof DO)) return !1
          })), DO
        }
        rawValue(OO, DO) {
          let MO = OO[DO],
            TO = OO.raws[DO];
          return TO && TO.value === MO ? TO.raw : MO
        }
        root(OO) {
          this.body(OO), OO.raws.after && this.builder(OO.raws.after)
        }
        rule(OO) {
          this.block(OO, this.rawValue(OO, "selector")), OO.raws.ownSemicolon && this.builder(OO.raws.ownSemicolon, OO, "end")
        }
        stringify(OO, DO) {
          if (!this[OO.type]) throw new Error("Unknown AST node type " + OO.type + ". Maybe you need to change PostCSS stringifier.");
          this[OO.type](OO, DO)
        }
      }
      return KD = DO, DO.default = DO, KD
    }

    function AM() {
      if (AD) return sD;
      AD = 1;
      let OO = sM();

      function DO(DO, MO) {
        new OO(MO).stringify(DO)
      }
      return sD = DO, DO.default = DO, sD
    }

    function RM() {
      if (jD) return RD;
      jD = 1;
      let {
        isClean: OO,
        my: DO
      } = UM(), MO = CD(), TO = sM(), SO = AM();

      function HO(OO, DO) {
        let MO = new OO.constructor;
        for (let TO in OO) {
          if (!Object.prototype.hasOwnProperty.call(OO, TO)) continue;
          if ("proxyCache" === TO) continue;
          let SO = OO[TO],
            IO = typeof SO;
          "parent" === TO && "object" === IO ? DO && (MO[TO] = DO) : "source" === TO ? MO[TO] = SO : Array.isArray(SO) ? MO[TO] = SO.map((OO => HO(OO, MO))) : ("object" === IO && null !== SO && (SO = HO(SO)), MO[TO] = SO)
        }
        return MO
      }
      class IO {
        constructor() {
          let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[OO] = !1, this[DO] = !0;
          for (let OO in MO)
            if ("nodes" === OO) {
              this.nodes = [];
              for (let DO of MO[OO]) "function" === typeof DO.clone ? this.append(DO.clone()) : this.append(DO)
            } else this[OO] = MO[OO]
        }
        addToError(OO) {
          if (OO.postcssNode = this, OO.stack && this.source && /\n\s{4}at /.test(OO.stack)) {
            let DO = this.source;
            OO.stack = OO.stack.replace(/\n\s{4}at /, `$&${DO.input.from}:${DO.start.line}:${DO.start.column}$&`)
          }
          return OO
        }
        after(OO) {
          return this.parent.insertAfter(this, OO), this
        }
        assign() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let DO in OO) this[DO] = OO[DO];
          return this
        }
        before(OO) {
          return this.parent.insertBefore(this, OO), this
        }
        cleanRaws(OO) {
          delete this.raws.before, delete this.raws.after, OO || delete this.raws.between
        }
        clone() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DO = HO(this);
          for (let MO in OO) DO[MO] = OO[MO];
          return DO
        }
        cloneAfter() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DO = this.clone(OO);
          return this.parent.insertAfter(this, DO), DO
        }
        cloneBefore() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DO = this.clone(OO);
          return this.parent.insertBefore(this, DO), DO
        }
        error(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: MO,
              start: TO
            } = this.rangeBy(DO);
            return this.source.input.error(OO, {
              column: TO.column,
              line: TO.line
            }, {
              column: MO.column,
              line: MO.line
            }, DO)
          }
          return new MO(OO)
        }
        getProxyProcessor() {
          return {
            get: (OO, DO) => "proxyOf" === DO ? OO : "root" === DO ? () => OO.root().toProxy() : OO[DO],
            set: (OO, DO, MO) => (OO[DO] === MO || (OO[DO] = MO, "prop" !== DO && "value" !== DO && "name" !== DO && "params" !== DO && "important" !== DO && "text" !== DO || OO.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[OO]) {
            this[OO] = !1;
            let DO = this;
            for (; DO = DO.parent;) DO[OO] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let OO = this.parent.index(this);
          return this.parent.nodes[OO + 1]
        }
        positionBy(OO, DO) {
          let MO = this.source.start;
          if (OO.index) MO = this.positionInside(OO.index, DO);
          else if (OO.word) {
            let TO = (DO = this.toString()).indexOf(OO.word); - 1 !== TO && (MO = this.positionInside(TO, DO))
          }
          return MO
        }
        positionInside(OO, DO) {
          let MO = DO || this.toString(),
            TO = this.source.start.column,
            SO = this.source.start.line;
          for (let HO = 0; HO < OO; HO++) "\n" === MO[HO] ? (TO = 1, SO += 1) : TO += 1;
          return {
            column: TO,
            line: SO
          }
        }
        prev() {
          if (!this.parent) return;
          let OO = this.parent.index(this);
          return this.parent.nodes[OO - 1]
        }
        rangeBy(OO) {
          let DO = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            MO = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: DO.column + 1,
              line: DO.line
            };
          if (OO.word) {
            let TO = this.toString(),
              SO = TO.indexOf(OO.word); - 1 !== SO && (DO = this.positionInside(SO, TO), MO = this.positionInside(SO + OO.word.length, TO))
          } else OO.start ? DO = {
            column: OO.start.column,
            line: OO.start.line
          } : OO.index && (DO = this.positionInside(OO.index)), OO.end ? MO = {
            column: OO.end.column,
            line: OO.end.line
          } : "number" === typeof OO.endIndex ? MO = this.positionInside(OO.endIndex) : OO.index && (MO = this.positionInside(OO.index + 1));
          return (MO.line < DO.line || MO.line === DO.line && MO.column <= DO.column) && (MO = {
            column: DO.column + 1,
            line: DO.line
          }), {
            end: MO,
            start: DO
          }
        }
        raw(OO, DO) {
          return (new TO).raw(this, OO, DO)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let TO = this,
              SO = !1;
            for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
            for (let OO of DO) OO === this ? SO = !0 : SO ? (this.parent.insertAfter(TO, OO), TO = OO) : this.parent.insertBefore(TO, OO);
            SO || this.remove()
          }
          return this
        }
        root() {
          let OO = this;
          for (; OO.parent && "document" !== OO.parent.type;) OO = OO.parent;
          return OO
        }
        toJSON(OO, DO) {
          let MO = {},
            TO = null == DO;
          DO = DO || new Map;
          let SO = 0;
          for (let HO in this) {
            if (!Object.prototype.hasOwnProperty.call(this, HO)) continue;
            if ("parent" === HO || "proxyCache" === HO) continue;
            let OO = this[HO];
            if (Array.isArray(OO)) MO[HO] = OO.map((OO => "object" === typeof OO && OO.toJSON ? OO.toJSON(null, DO) : OO));
            else if ("object" === typeof OO && OO.toJSON) MO[HO] = OO.toJSON(null, DO);
            else if ("source" === HO) {
              let TO = DO.get(OO.input);
              null == TO && (TO = SO, DO.set(OO.input, SO), SO++), MO[HO] = {
                end: OO.end,
                inputId: TO,
                start: OO.start
              }
            } else MO[HO] = OO
          }
          return TO && (MO.inputs = [...DO.keys()].map((OO => OO.toJSON()))), MO
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO;
          OO.stringify && (OO = OO.stringify);
          let DO = "";
          return OO(this, (OO => {
            DO += OO
          })), DO
        }
        warn(OO, DO, MO) {
          let TO = {
            node: this
          };
          for (let SO in MO) TO[SO] = MO[SO];
          return OO.warn(DO, TO)
        }
        get proxyOf() {
          return this
        }
      }
      return RD = IO, IO.default = IO, RD
    }

    function jM() {
      if (yD) return eD;
      yD = 1;
      let OO = RM();
      class DO extends OO {
        constructor(OO) {
          OO && "undefined" !== typeof OO.value && "string" !== typeof OO.value && (OO = {
            ...OO,
            value: String(OO.value)
          }), super(OO), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return eD = DO, DO.default = DO, eD
    }

    function eM() {
      if (YD) return iD;
      YD = 1;
      return iD = {
        nanoid: function() {
          let OO = "",
            DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; DO--;) OO += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return OO
        },
        customAlphabet: function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let MO = "",
              TO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DO;
            for (; TO--;) MO += OO[Math.random() * OO.length | 0];
            return MO
          }
        }
      }, iD
    }

    function yM() {
      if (fD) return WD;
      fD = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: DO
      } = XD, {
        existsSync: MO,
        readFileSync: TO
      } = XD, {
        dirname: SO,
        join: HO
      } = XD;
      class IO {
        constructor(OO, DO) {
          if (!1 === DO.map) return;
          this.loadAnnotation(OO), this.inline = this.startWith(this.annotation, "data:");
          let MO = DO.map ? DO.map.prev : void 0,
            TO = this.loadMap(DO.from, MO);
          !this.mapFile && DO.from && (this.mapFile = DO.from), this.mapFile && (this.root = SO(this.mapFile)), TO && (this.text = TO)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new OO(this.text)), this.consumerCache
        }
        decodeInline(OO) {
          if (/^data:application\/json;charset=utf-?8,/.test(OO) || /^data:application\/json,/.test(OO)) return decodeURIComponent(OO.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(OO) || /^data:application\/json;base64,/.test(OO)) return DO = OO.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(DO, "base64").toString() : window.atob(DO);
          var DO;
          let MO = OO.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + MO)
        }
        getAnnotationURL(OO) {
          return OO.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(OO) {
          return "object" === typeof OO && ("string" === typeof OO.mappings || "string" === typeof OO._mappings || Array.isArray(OO.sections))
        }
        loadAnnotation(OO) {
          let DO = OO.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!DO) return;
          let MO = OO.lastIndexOf(DO.pop()),
            TO = OO.indexOf("*/", MO);
          MO > -1 && TO > -1 && (this.annotation = this.getAnnotationURL(OO.substring(MO, TO)))
        }
        loadFile(OO) {
          if (this.root = SO(OO), MO(OO)) return this.mapFile = OO, TO(OO, "utf-8").toString().trim()
        }
        loadMap(MO, TO) {
          if (!1 === TO) return !1;
          if (TO) {
            if ("string" === typeof TO) return TO;
            if ("function" !== typeof TO) {
              if (TO instanceof OO) return DO.fromSourceMap(TO).toString();
              if (TO instanceof DO) return TO.toString();
              if (this.isMap(TO)) return JSON.stringify(TO);
              throw new Error("Unsupported previous source map format: " + TO.toString())
            } {
              let OO = TO(MO);
              if (OO) {
                let DO = this.loadFile(OO);
                if (!DO) throw new Error("Unable to load previous source map: " + OO.toString());
                return DO
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let OO = this.annotation;
              return MO && (OO = HO(SO(MO), OO)), this.loadFile(OO)
            }
          }
        }
        startWith(OO, DO) {
          return !!OO && OO.substr(0, DO.length) === DO
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return WD = IO, IO.default = IO, WD
    }

    function iM() {
      if (lD) return ND;
      lD = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: DO
      } = XD, {
        fileURLToPath: MO,
        pathToFileURL: TO
      } = XD, {
        isAbsolute: SO,
        resolve: HO
      } = XD, {
        nanoid: IO
      } = eM(), uO = XD, kO = CD(), aO = yM(), QO = Symbol("fromOffsetCache"), LO = Boolean(OO && DO), gO = Boolean(HO && SO);
      class zO {
        constructor(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === OO || "undefined" === typeof OO || "object" === typeof OO && !OO.toString) throw new Error(`PostCSS received ${OO} instead of CSS string`);
          if (this.css = OO.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, DO.from && (!gO || /^\w+:\/\//.test(DO.from) || SO(DO.from) ? this.file = DO.from : this.file = HO(DO.from)), gO && LO) {
            let OO = new aO(this.css, DO);
            if (OO.text) {
              this.map = OO;
              let DO = OO.consumer().file;
              !this.file && DO && (this.file = this.mapResolve(DO))
            }
          }
          this.file || (this.id = "<input css " + IO(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(OO, DO, MO) {
          let SO, HO, IO, uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (DO && "object" === typeof DO) {
            let OO = DO,
              TO = MO;
            if ("number" === typeof OO.offset) {
              let TO = this.fromOffset(OO.offset);
              DO = TO.line, MO = TO.col
            } else DO = OO.line, MO = OO.column;
            if ("number" === typeof TO.offset) {
              let OO = this.fromOffset(TO.offset);
              HO = OO.line, IO = OO.col
            } else HO = TO.line, IO = TO.column
          } else if (!MO) {
            let OO = this.fromOffset(DO);
            DO = OO.line, MO = OO.col
          }
          let aO = this.origin(DO, MO, HO, IO);
          return SO = aO ? new kO(OO, void 0 === aO.endLine ? aO.line : {
            column: aO.column,
            line: aO.line
          }, void 0 === aO.endLine ? aO.column : {
            column: aO.endColumn,
            line: aO.endLine
          }, aO.source, aO.file, uO.plugin) : new kO(OO, void 0 === HO ? DO : {
            column: MO,
            line: DO
          }, void 0 === HO ? MO : {
            column: IO,
            line: HO
          }, this.css, this.file, uO.plugin), SO.input = {
            column: MO,
            endColumn: IO,
            endLine: HO,
            line: DO,
            source: this.css
          }, this.file && (TO && (SO.input.url = TO(this.file).toString()), SO.input.file = this.file), SO
        }
        fromOffset(OO) {
          let DO, MO;
          if (this[QO]) MO = this[QO];
          else {
            let OO = this.css.split("\n");
            MO = new Array(OO.length);
            let DO = 0;
            for (let TO = 0, SO = OO.length; TO < SO; TO++) MO[TO] = DO, DO += OO[TO].length + 1;
            this[QO] = MO
          }
          DO = MO[MO.length - 1];
          let TO = 0;
          if (OO >= DO) TO = MO.length - 1;
          else {
            let DO, SO = MO.length - 2;
            for (; TO < SO;)
              if (DO = TO + (SO - TO >> 1), OO < MO[DO]) SO = DO - 1;
              else {
                if (!(OO >= MO[DO + 1])) {
                  TO = DO;
                  break
                }
                TO = DO + 1
              }
          }
          return {
            col: OO - MO[TO] + 1,
            line: TO + 1
          }
        }
        mapResolve(OO) {
          return /^\w+:\/\//.test(OO) ? OO : HO(this.map.consumer().sourceRoot || this.map.root || ".", OO)
        }
        origin(OO, DO, HO, IO) {
          if (!this.map) return !1;
          let uO, kO, aO = this.map.consumer(),
            QO = aO.originalPositionFor({
              column: DO,
              line: OO
            });
          if (!QO.source) return !1;
          "number" === typeof HO && (uO = aO.originalPositionFor({
            column: IO,
            line: HO
          })), kO = SO(QO.source) ? TO(QO.source) : new URL(QO.source, this.map.consumer().sourceRoot || TO(this.map.mapFile));
          let LO = {
            column: QO.column,
            endColumn: uO && uO.column,
            endLine: uO && uO.line,
            line: QO.line,
            url: kO.toString()
          };
          if ("file:" === kO.protocol) {
            if (!MO) throw new Error("file: protocol is not available in this PostCSS build");
            LO.file = MO(kO)
          }
          let gO = aO.sourceContentFor(QO.source);
          return gO && (LO.source = gO), LO
        }
        toJSON() {
          let OO = {};
          for (let DO of ["hasBOM", "css", "file", "id"]) null != this[DO] && (OO[DO] = this[DO]);
          return this.map && (OO.map = {
            ...this.map
          }, OO.map.consumerCache && (OO.map.consumerCache = void 0)), OO
        }
        get from() {
          return this.file || this.id
        }
      }
      return ND = zO, zO.default = zO, uO && uO.registerInput && uO.registerInput(zO), ND
    }

    function YM() {
      if (qD) return dD;
      qD = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: DO
      } = XD, {
        dirname: MO,
        relative: TO,
        resolve: SO,
        sep: HO
      } = XD, {
        pathToFileURL: IO
      } = XD, uO = iM(), kO = Boolean(OO && DO), aO = Boolean(MO && SO && TO && HO);
      return dD = class {
        constructor(OO, DO, MO, TO) {
          this.stringify = OO, this.mapOpts = MO.map || {}, this.root = DO, this.opts = MO, this.css = TO, this.originalCSS = TO, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let OO;
          OO = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let DO = "\n";
          this.css.includes("\r\n") && (DO = "\r\n"), this.css += DO + "/*# sourceMappingURL=" + OO + " */"
        }
        applyPrevMaps() {
          for (let DO of this.previous()) {
            let TO, SO = this.toUrl(this.path(DO.file)),
              HO = DO.root || MO(DO.file);
            !1 === this.mapOpts.sourcesContent ? (TO = new OO(DO.text), TO.sourcesContent && (TO.sourcesContent = null)) : TO = DO.consumer(), this.map.applySourceMap(TO, SO, this.toUrl(this.path(HO)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let OO;
              for (let DO = this.root.nodes.length - 1; DO >= 0; DO--) OO = this.root.nodes[DO], "comment" === OO.type && 0 === OO.text.indexOf("# sourceMappingURL=") && this.root.removeChild(DO)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), aO && kO && this.isMap()) return this.generateMap();
          {
            let OO = "";
            return this.stringify(this.root, (DO => {
              OO += DO
            })), [OO]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let OO = this.previous()[0].consumer();
            OO.file = this.outputFile(), this.map = DO.fromSourceMap(OO, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new DO({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          }), this.map.addMapping({
            generated: {
              column: 0,
              line: 1
            },
            original: {
              column: 0,
              line: 1
            },
            source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>"
          });
          return this.isSourcesContent() && this.setSourcesContent(), this.root && this.previous().length > 0 && this.applyPrevMaps(), this.isAnnotation() && this.addAnnotation(), this.isInline() ? [this.css] : [this.css, this.map]
        }
        generateString() {
          this.css = "", this.map = new DO({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let OO, MO, TO = 1,
            SO = 1,
            HO = "<no source>",
            IO = {
              generated: {
                column: 0,
                line: 0
              },
              original: {
                column: 0,
                line: 0
              },
              source: ""
            };
          this.stringify(this.root, ((DO, uO, kO) => {
            if (this.css += DO, uO && "end" !== kO && (IO.generated.line = TO, IO.generated.column = SO - 1, uO.source && uO.source.start ? (IO.source = this.sourcePath(uO), IO.original.line = uO.source.start.line, IO.original.column = uO.source.start.column - 1, this.map.addMapping(IO)) : (IO.source = HO, IO.original.line = 1, IO.original.column = 0, this.map.addMapping(IO))), OO = DO.match(/\n/g), OO ? (TO += OO.length, MO = DO.lastIndexOf("\n"), SO = DO.length - MO) : SO += DO.length, uO && "start" !== kO) {
              let OO = uO.parent || {
                raws: {}
              };
              ("decl" === uO.type || "atrule" === uO.type && !uO.nodes) && uO === OO.last && !OO.raws.semicolon || (uO.source && uO.source.end ? (IO.source = this.sourcePath(uO), IO.original.line = uO.source.end.line, IO.original.column = uO.source.end.column - 1, IO.generated.line = TO, IO.generated.column = SO - 2, this.map.addMapping(IO)) : (IO.source = HO, IO.original.line = 1, IO.original.column = 0, IO.generated.line = TO, IO.generated.column = SO - 1, this.map.addMapping(IO)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((OO => OO.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let OO = this.mapOpts.annotation;
          return ("undefined" === typeof OO || !0 === OO) && (!this.previous().length || this.previous().some((OO => OO.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((OO => OO.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(OO) {
          if (this.mapOpts.absolute) return OO;
          if (60 === OO.charCodeAt(0)) return OO;
          if (/^\w+:\/\//.test(OO)) return OO;
          let DO = this.memoizedPaths.get(OO);
          if (DO) return DO;
          let HO = this.opts.to ? MO(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (HO = MO(SO(HO, this.mapOpts.annotation)));
          let IO = TO(HO, OO);
          return this.memoizedPaths.set(OO, IO), IO
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((OO => {
              if (OO.source && OO.source.input.map) {
                let DO = OO.source.input.map;
                this.previousMaps.includes(DO) || this.previousMaps.push(DO)
              }
            }));
            else {
              let OO = new uO(this.originalCSS, this.opts);
              OO.map && this.previousMaps.push(OO.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let OO = {};
          if (this.root) this.root.walk((DO => {
            if (DO.source) {
              let MO = DO.source.input.from;
              if (MO && !OO[MO]) {
                OO[MO] = !0;
                let TO = this.usesFileUrls ? this.toFileUrl(MO) : this.toUrl(this.path(MO));
                this.map.setSourceContent(TO, DO.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let OO = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(OO, this.css)
          }
        }
        sourcePath(OO) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(OO.source.input.from) : this.toUrl(this.path(OO.source.input.from))
        }
        toBase64(OO) {
          return Buffer ? Buffer.from(OO).toString("base64") : window.btoa(unescape(encodeURIComponent(OO)))
        }
        toFileUrl(OO) {
          let DO = this.memoizedFileURLs.get(OO);
          if (DO) return DO;
          if (IO) {
            let DO = IO(OO).toString();
            return this.memoizedFileURLs.set(OO, DO), DO
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(OO) {
          let DO = this.memoizedURLs.get(OO);
          if (DO) return DO;
          "\\" === HO && (OO = OO.replace(/\\/g, "/"));
          let MO = encodeURI(OO).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(OO, MO), MO
        }
      }
    }

    function WM() {
      if (rD) return hD;
      rD = 1;
      let OO = RM();
      class DO extends OO {
        constructor(OO) {
          super(OO), this.type = "comment"
        }
      }
      return hD = DO, DO.default = DO, hD
    }

    function fM() {
      if (JD) return cD;
      JD = 1;
      let OO, DO, MO, TO, {
          isClean: SO,
          my: HO
        } = UM(),
        IO = jM(),
        uO = WM(),
        kO = RM();

      function aO(OO) {
        return OO.map((OO => (OO.nodes && (OO.nodes = aO(OO.nodes)), delete OO.source, OO)))
      }

      function QO(OO) {
        if (OO[SO] = !1, OO.proxyOf.nodes)
          for (let DO of OO.proxyOf.nodes) QO(DO)
      }
      class LO extends kO {
        append() {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          for (let TO of DO) {
            let OO = this.normalize(TO, this.last);
            for (let DO of OO) this.proxyOf.nodes.push(DO)
          }
          return this.markDirty(), this
        }
        cleanRaws(OO) {
          if (super.cleanRaws(OO), this.nodes)
            for (let DO of this.nodes) DO.cleanRaws(OO)
        }
        each(OO) {
          if (!this.proxyOf.nodes) return;
          let DO, MO, TO = this.getIterator();
          for (; this.indexes[TO] < this.proxyOf.nodes.length && (DO = this.indexes[TO], MO = OO(this.proxyOf.nodes[DO], DO), !1 !== MO);) this.indexes[TO] += 1;
          return delete this.indexes[TO], MO
        }
        every(OO) {
          return this.nodes.every(OO)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let OO = this.lastEach;
          return this.indexes[OO] = 0, OO
        }
        getProxyProcessor() {
          return {
            get: (OO, DO) => "proxyOf" === DO ? OO : OO[DO] ? "each" === DO || "string" === typeof DO && DO.startsWith("walk") ? function() {
              for (var MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
              return OO[DO](...TO.map((OO => "function" === typeof OO ? (DO, MO) => OO(DO.toProxy(), MO) : OO)))
            } : "every" === DO || "some" === DO ? MO => OO[DO]((function(OO) {
              for (var DO = arguments.length, TO = new Array(DO > 1 ? DO - 1 : 0), SO = 1; SO < DO; SO++) TO[SO - 1] = arguments[SO];
              return MO(OO.toProxy(), ...TO)
            })) : "root" === DO ? () => OO.root().toProxy() : "nodes" === DO ? OO.nodes.map((OO => OO.toProxy())) : "first" === DO || "last" === DO ? OO[DO].toProxy() : OO[DO] : OO[DO],
            set: (OO, DO, MO) => (OO[DO] === MO || (OO[DO] = MO, "name" !== DO && "params" !== DO && "selector" !== DO || OO.markDirty()), !0)
          }
        }
        index(OO) {
          return "number" === typeof OO ? OO : (OO.proxyOf && (OO = OO.proxyOf), this.proxyOf.nodes.indexOf(OO))
        }
        insertAfter(OO, DO) {
          let MO, TO = this.index(OO),
            SO = this.normalize(DO, this.proxyOf.nodes[TO]).reverse();
          TO = this.index(OO);
          for (let HO of SO) this.proxyOf.nodes.splice(TO + 1, 0, HO);
          for (let HO in this.indexes) MO = this.indexes[HO], TO < MO && (this.indexes[HO] = MO + SO.length);
          return this.markDirty(), this
        }
        insertBefore(OO, DO) {
          let MO, TO = this.index(OO),
            SO = 0 === TO && "prepend",
            HO = this.normalize(DO, this.proxyOf.nodes[TO], SO).reverse();
          TO = this.index(OO);
          for (let IO of HO) this.proxyOf.nodes.splice(TO, 0, IO);
          for (let IO in this.indexes) MO = this.indexes[IO], TO <= MO && (this.indexes[IO] = MO + HO.length);
          return this.markDirty(), this
        }
        normalize(TO, kO) {
          if ("string" === typeof TO) TO = aO(OO(TO).nodes);
          else if ("undefined" === typeof TO) TO = [];
          else if (Array.isArray(TO)) {
            TO = TO.slice(0);
            for (let OO of TO) OO.parent && OO.parent.removeChild(OO, "ignore")
          } else if ("root" === TO.type && "document" !== this.type) {
            TO = TO.nodes.slice(0);
            for (let OO of TO) OO.parent && OO.parent.removeChild(OO, "ignore")
          } else if (TO.type) TO = [TO];
          else if (TO.prop) {
            if ("undefined" === typeof TO.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof TO.value && (TO.value = String(TO.value)), TO = [new IO(TO)]
          } else if (TO.selector) TO = [new DO(TO)];
          else if (TO.name) TO = [new MO(TO)];
          else {
            if (!TO.text) throw new Error("Unknown node type in node creation");
            TO = [new uO(TO)]
          }
          return TO.map((OO => (OO[HO] || LO.rebuild(OO), (OO = OO.proxyOf).parent && OO.parent.removeChild(OO), OO[SO] && QO(OO), "undefined" === typeof OO.raws.before && kO && "undefined" !== typeof kO.raws.before && (OO.raws.before = kO.raws.before.replace(/\S/g, "")), OO.parent = this.proxyOf, OO)))
        }
        prepend() {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          DO = DO.reverse();
          for (let TO of DO) {
            let OO = this.normalize(TO, this.first, "prepend").reverse();
            for (let DO of OO) this.proxyOf.nodes.unshift(DO);
            for (let DO in this.indexes) this.indexes[DO] = this.indexes[DO] + OO.length
          }
          return this.markDirty(), this
        }
        push(OO) {
          return OO.parent = this, this.proxyOf.nodes.push(OO), this
        }
        removeAll() {
          for (let OO of this.proxyOf.nodes) OO.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(OO) {
          let DO;
          OO = this.index(OO), this.proxyOf.nodes[OO].parent = void 0, this.proxyOf.nodes.splice(OO, 1);
          for (let MO in this.indexes) DO = this.indexes[MO], DO >= OO && (this.indexes[MO] = DO - 1);
          return this.markDirty(), this
        }
        replaceValues(OO, DO, MO) {
          return MO || (MO = DO, DO = {}), this.walkDecls((TO => {
            DO.props && !DO.props.includes(TO.prop) || DO.fast && !TO.value.includes(DO.fast) || (TO.value = TO.value.replace(OO, MO))
          })), this.markDirty(), this
        }
        some(OO) {
          return this.nodes.some(OO)
        }
        walk(OO) {
          return this.each(((DO, MO) => {
            let TO;
            try {
              TO = OO(DO, MO)
            } catch (SO) {
              throw DO.addToError(SO)
            }
            return !1 !== TO && DO.walk && (TO = DO.walk(OO)), TO
          }))
        }
        walkAtRules(OO, DO) {
          return DO ? OO instanceof RegExp ? this.walk(((MO, TO) => {
            if ("atrule" === MO.type && OO.test(MO.name)) return DO(MO, TO)
          })) : this.walk(((MO, TO) => {
            if ("atrule" === MO.type && MO.name === OO) return DO(MO, TO)
          })) : (DO = OO, this.walk(((OO, MO) => {
            if ("atrule" === OO.type) return DO(OO, MO)
          })))
        }
        walkComments(OO) {
          return this.walk(((DO, MO) => {
            if ("comment" === DO.type) return OO(DO, MO)
          }))
        }
        walkDecls(OO, DO) {
          return DO ? OO instanceof RegExp ? this.walk(((MO, TO) => {
            if ("decl" === MO.type && OO.test(MO.prop)) return DO(MO, TO)
          })) : this.walk(((MO, TO) => {
            if ("decl" === MO.type && MO.prop === OO) return DO(MO, TO)
          })) : (DO = OO, this.walk(((OO, MO) => {
            if ("decl" === OO.type) return DO(OO, MO)
          })))
        }
        walkRules(OO, DO) {
          return DO ? OO instanceof RegExp ? this.walk(((MO, TO) => {
            if ("rule" === MO.type && OO.test(MO.selector)) return DO(MO, TO)
          })) : this.walk(((MO, TO) => {
            if ("rule" === MO.type && MO.selector === OO) return DO(MO, TO)
          })) : (DO = OO, this.walk(((OO, MO) => {
            if ("rule" === OO.type) return DO(OO, MO)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return LO.registerParse = DO => {
        OO = DO
      }, LO.registerRule = OO => {
        DO = OO
      }, LO.registerAtRule = OO => {
        MO = OO
      }, LO.registerRoot = OO => {
        TO = OO
      }, cD = LO, LO.default = LO, LO.rebuild = OO => {
        "atrule" === OO.type ? Object.setPrototypeOf(OO, MO.prototype) : "rule" === OO.type ? Object.setPrototypeOf(OO, DO.prototype) : "decl" === OO.type ? Object.setPrototypeOf(OO, IO.prototype) : "comment" === OO.type ? Object.setPrototypeOf(OO, uO.prototype) : "root" === OO.type && Object.setPrototypeOf(OO, TO.prototype), OO[HO] = !0, OO.nodes && OO.nodes.forEach((OO => {
          LO.rebuild(OO)
        }))
      }, cD
    }

    function NM() {
      if (mD) return BD;
      mD = 1;
      let OO, DO, MO = fM();
      class TO extends MO {
        constructor(OO) {
          super({
            type: "document",
            ...OO
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new OO(new DO, this, MO).stringify()
        }
      }
      return TO.registerLazyResult = DO => {
        OO = DO
      }, TO.registerProcessor = OO => {
        DO = OO
      }, BD = TO, TO.default = TO, BD
    }

    function lM() {
      if (tD) return FD;
      tD = 1;
      let OO = {};
      return FD = function(DO) {
        OO[DO] || (OO[DO] = !0, "undefined" !== typeof console && console.warn && console.warn(DO))
      }
    }

    function dM() {
      if (vD) return oD;
      vD = 1;
      class OO {
        constructor(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = OO, DO.node && DO.node.source) {
            let OO = DO.node.rangeBy(DO);
            this.line = OO.start.line, this.column = OO.start.column, this.endLine = OO.end.line, this.endColumn = OO.end.column
          }
          for (let MO in DO) this[MO] = DO[MO]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return oD = OO, OO.default = OO, oD
    }

    function qM() {
      if (bD) return VD;
      bD = 1;
      let OO = dM();
      class DO {
        constructor(OO, DO, MO) {
          this.processor = OO, this.messages = [], this.root = DO, this.opts = MO, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(DO) {
          let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          MO.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (MO.plugin = this.lastPlugin.postcssPlugin);
          let TO = new OO(DO, MO);
          return this.messages.push(TO), TO
        }
        warnings() {
          return this.messages.filter((OO => "warning" === OO.type))
        }
        get content() {
          return this.css
        }
      }
      return VD = DO, DO.default = DO, VD
    }

    function hM() {
      if (DM) return OM;
      DM = 1;
      let OO = fM();
      class DO extends OO {
        constructor(OO) {
          super(OO), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return OM = DO, DO.default = DO, OO.registerAtRule(DO), OM
    }

    function rM() {
      if (TM) return MM;
      TM = 1;
      let OO, DO, MO = fM();
      class TO extends MO {
        constructor(OO) {
          super(OO), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(OO, DO, MO) {
          let TO = super.normalize(OO);
          if (DO)
            if ("prepend" === MO) this.nodes.length > 1 ? DO.raws.before = this.nodes[1].raws.before : delete DO.raws.before;
            else if (this.first !== DO)
            for (let SO of TO) SO.raws.before = DO.raws.before;
          return TO
        }
        removeChild(OO, DO) {
          let MO = this.index(OO);
          return !DO && 0 === MO && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[MO].raws.before), super.removeChild(OO)
        }
        toResult() {
          let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new OO(new DO, this, MO).stringify()
        }
      }
      return TO.registerLazyResult = DO => {
        OO = DO
      }, TO.registerProcessor = OO => {
        DO = OO
      }, MM = TO, TO.default = TO, MO.registerRoot(TO), MM
    }

    function cM() {
      if (HM) return SM;
      HM = 1;
      let OO = {
        comma: DO => OO.split(DO, [","], !0),
        space: DO => OO.split(DO, [" ", "\n", "\t"]),
        split(OO, DO, MO) {
          let TO = [],
            SO = "",
            HO = !1,
            IO = 0,
            uO = !1,
            kO = "",
            aO = !1;
          for (let QO of OO) aO ? aO = !1 : "\\" === QO ? aO = !0 : uO ? QO === kO && (uO = !1) : '"' === QO || "'" === QO ? (uO = !0, kO = QO) : "(" === QO ? IO += 1 : ")" === QO ? IO > 0 && (IO -= 1) : 0 === IO && DO.includes(QO) && (HO = !0), HO ? ("" !== SO && TO.push(SO.trim()), SO = "", HO = !1) : SO += QO;
          return (MO || "" !== SO) && TO.push(SO.trim()), TO
        }
      };
      return SM = OO, OO.default = OO, SM
    }

    function JM() {
      if (uM) return IM;
      uM = 1;
      let OO = fM(),
        DO = cM();
      class MO extends OO {
        constructor(OO) {
          super(OO), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return DO.comma(this.selector)
        }
        set selectors(OO) {
          let DO = this.selector ? this.selector.match(/,\s*/) : null,
            MO = DO ? DO[0] : "," + this.raw("between", "beforeOpen");
          this.selector = OO.join(MO)
        }
      }
      return IM = MO, MO.default = MO, OO.registerRule(MO), IM
    }

    function BM() {
      if (aM) return kM;
      aM = 1;
      let OO = jM(),
        DO = function() {
          if (nD) return GD;
          nD = 1;
          const OO = "'".charCodeAt(0),
            DO = '"'.charCodeAt(0),
            MO = "\\".charCodeAt(0),
            TO = "/".charCodeAt(0),
            SO = "\n".charCodeAt(0),
            HO = " ".charCodeAt(0),
            IO = "\f".charCodeAt(0),
            uO = "\t".charCodeAt(0),
            kO = "\r".charCodeAt(0),
            aO = "[".charCodeAt(0),
            QO = "]".charCodeAt(0),
            LO = "(".charCodeAt(0),
            gO = ")".charCodeAt(0),
            zO = "{".charCodeAt(0),
            EO = "}".charCodeAt(0),
            PO = ";".charCodeAt(0),
            xO = "*".charCodeAt(0),
            XO = ":".charCodeAt(0),
            pO = "@".charCodeAt(0),
            wO = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            CO = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            ZO = /.[\r\n"'(/\\]/,
            KO = /[\da-f]/i;
          return GD = function(UO) {
            let sO, AO, RO, jO, eO, yO, iO, YO, WO, fO, NO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              lO = UO.css.valueOf(),
              dO = NO.ignoreErrors,
              qO = lO.length,
              hO = 0,
              rO = [],
              cO = [];

            function JO(OO) {
              throw UO.error("Unclosed " + OO, hO)
            }
            return {
              back: function(OO) {
                cO.push(OO)
              },
              endOfFile: function() {
                return 0 === cO.length && hO >= qO
              },
              nextToken: function(UO) {
                if (cO.length) return cO.pop();
                if (hO >= qO) return;
                let NO = !!UO && UO.ignoreUnclosed;
                switch (sO = lO.charCodeAt(hO), sO) {
                  case SO:
                  case HO:
                  case uO:
                  case kO:
                  case IO:
                    AO = hO;
                    do {
                      AO += 1, sO = lO.charCodeAt(AO)
                    } while (sO === HO || sO === SO || sO === uO || sO === kO || sO === IO);
                    fO = ["space", lO.slice(hO, AO)], hO = AO - 1;
                    break;
                  case aO:
                  case QO:
                  case zO:
                  case EO:
                  case XO:
                  case PO:
                  case gO: {
                    let OO = String.fromCharCode(sO);
                    fO = [OO, OO, hO];
                    break
                  }
                  case LO:
                    if (YO = rO.length ? rO.pop()[1] : "", WO = lO.charCodeAt(hO + 1), "url" === YO && WO !== OO && WO !== DO && WO !== HO && WO !== SO && WO !== uO && WO !== IO && WO !== kO) {
                      AO = hO;
                      do {
                        if (yO = !1, AO = lO.indexOf(")", AO + 1), -1 === AO) {
                          if (dO || NO) {
                            AO = hO;
                            break
                          }
                          JO("bracket")
                        }
                        for (iO = AO; lO.charCodeAt(iO - 1) === MO;) iO -= 1, yO = !yO
                      } while (yO);
                      fO = ["brackets", lO.slice(hO, AO + 1), hO, AO], hO = AO
                    } else AO = lO.indexOf(")", hO + 1), jO = lO.slice(hO, AO + 1), -1 === AO || ZO.test(jO) ? fO = ["(", "(", hO] : (fO = ["brackets", jO, hO, AO], hO = AO);
                    break;
                  case OO:
                  case DO:
                    RO = sO === OO ? "'" : '"', AO = hO;
                    do {
                      if (yO = !1, AO = lO.indexOf(RO, AO + 1), -1 === AO) {
                        if (dO || NO) {
                          AO = hO + 1;
                          break
                        }
                        JO("string")
                      }
                      for (iO = AO; lO.charCodeAt(iO - 1) === MO;) iO -= 1, yO = !yO
                    } while (yO);
                    fO = ["string", lO.slice(hO, AO + 1), hO, AO], hO = AO;
                    break;
                  case pO:
                    wO.lastIndex = hO + 1, wO.test(lO), AO = 0 === wO.lastIndex ? lO.length - 1 : wO.lastIndex - 2, fO = ["at-word", lO.slice(hO, AO + 1), hO, AO], hO = AO;
                    break;
                  case MO:
                    for (AO = hO, eO = !0; lO.charCodeAt(AO + 1) === MO;) AO += 1, eO = !eO;
                    if (sO = lO.charCodeAt(AO + 1), eO && sO !== TO && sO !== HO && sO !== SO && sO !== uO && sO !== kO && sO !== IO && (AO += 1, KO.test(lO.charAt(AO)))) {
                      for (; KO.test(lO.charAt(AO + 1));) AO += 1;
                      lO.charCodeAt(AO + 1) === HO && (AO += 1)
                    }
                    fO = ["word", lO.slice(hO, AO + 1), hO, AO], hO = AO;
                    break;
                  default:
                    sO === TO && lO.charCodeAt(hO + 1) === xO ? (AO = lO.indexOf("*/", hO + 2) + 1, 0 === AO && (dO || NO ? AO = lO.length : JO("comment")), fO = ["comment", lO.slice(hO, AO + 1), hO, AO], hO = AO) : (CO.lastIndex = hO + 1, CO.test(lO), AO = 0 === CO.lastIndex ? lO.length - 1 : CO.lastIndex - 2, fO = ["word", lO.slice(hO, AO + 1), hO, AO], rO.push(fO), hO = AO)
                }
                return hO++, fO
              },
              position: function() {
                return hO
              }
            }
          }, GD
        }(),
        MO = WM(),
        TO = hM(),
        SO = rM(),
        HO = JM();
      const IO = {
        empty: !0,
        space: !0
      };
      return kM = class {
        constructor(OO) {
          this.input = OO, this.root = new SO, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: OO,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(OO) {
          let DO, MO, SO, HO = new TO;
          HO.name = OO[1].slice(1), "" === HO.name && this.unnamedAtrule(HO, OO), this.init(HO, OO[2]);
          let IO = !1,
            uO = !1,
            kO = [],
            aO = [];
          for (; !this.tokenizer.endOfFile();) {
            if (DO = (OO = this.tokenizer.nextToken())[0], "(" === DO || "[" === DO ? aO.push("(" === DO ? ")" : "]") : "{" === DO && aO.length > 0 ? aO.push("}") : DO === aO[aO.length - 1] && aO.pop(), 0 === aO.length) {
              if (";" === DO) {
                HO.source.end = this.gC(OO[2]), HO.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === DO) {
                uO = !0;
                break
              }
              if ("}" === DO) {
                if (kO.length > 0) {
                  for (SO = kO.length - 1, MO = kO[SO]; MO && "space" === MO[0];) MO = kO[--SO];
                  MO && (HO.source.end = this.gC(MO[3] || MO[2]), HO.source.end.offset++)
                }
                this.end(OO);
                break
              }
              kO.push(OO)
            } else kO.push(OO);
            if (this.tokenizer.endOfFile()) {
              IO = !0;
              break
            }
          }
          HO.raws.between = this.spacesAndCommentsFromEnd(kO), kO.length ? (HO.raws.afterName = this.spacesAndCommentsFromStart(kO), this.raw(HO, "params", kO), IO && (OO = kO[kO.length - 1], HO.source.end = this.gC(OO[3] || OO[2]), HO.source.end.offset++, this.spaces = HO.raws.between, HO.raws.between = "")) : (HO.raws.afterName = "", HO.params = ""), uO && (HO.nodes = [], this.current = HO)
        }
        checkMissedSemicolon(OO) {
          let DO = this.colon(OO);
          if (!1 === DO) return;
          let MO, TO = 0;
          for (let SO = DO - 1; SO >= 0 && (MO = OO[SO], "space" === MO[0] || (TO += 1, 2 !== TO)); SO--);
          throw this.input.error("Missed semicolon", "word" === MO[0] ? MO[3] + 1 : MO[2])
        }
        colon(OO) {
          let DO, MO, TO, SO = 0;
          for (let [HO, IO] of OO.entries()) {
            if (DO = IO, MO = DO[0], "(" === MO && (SO += 1), ")" === MO && (SO -= 1), 0 === SO && ":" === MO) {
              if (TO) {
                if ("word" === TO[0] && "progid" === TO[1]) continue;
                return HO
              }
              this.doubleColon(DO)
            }
            TO = DO
          }
          return !1
        }
        comment(OO) {
          let DO = new MO;
          this.init(DO, OO[2]), DO.source.end = this.gC(OO[3] || OO[2]), DO.source.end.offset++;
          let TO = OO[1].slice(2, -2);
          if (/^\s*$/.test(TO)) DO.text = "", DO.raws.left = TO, DO.raws.right = "";
          else {
            let OO = TO.match(/^(\s*)([^]*\S)(\s*)$/);
            DO.text = OO[2], DO.raws.left = OO[1], DO.raws.right = OO[3]
          }
        }
        createTokenizer() {
          this.tokenizer = DO(this.input)
        }
        decl(DO, MO) {
          let TO = new OO;
          this.init(TO, DO[0][2]);
          let SO, HO = DO[DO.length - 1];
          for (";" === HO[0] && (this.semicolon = !0, DO.pop()), TO.source.end = this.gC(HO[3] || HO[2] || function(OO) {
              for (let DO = OO.length - 1; DO >= 0; DO--) {
                let MO = OO[DO],
                  TO = MO[3] || MO[2];
                if (TO) return TO
              }
            }(DO)), TO.source.end.offset++;
            "word" !== DO[0][0];) 1 === DO.length && this.unknownWord(DO), TO.raws.before += DO.shift()[1];
          for (TO.source.start = this.gC(DO[0][2]), TO.prop = ""; DO.length;) {
            let OO = DO[0][0];
            if (":" === OO || "space" === OO || "comment" === OO) break;
            TO.prop += DO.shift()[1]
          }
          for (TO.raws.between = ""; DO.length;) {
            if (SO = DO.shift(), ":" === SO[0]) {
              TO.raws.between += SO[1];
              break
            }
            "word" === SO[0] && /\w/.test(SO[1]) && this.unknownWord([SO]), TO.raws.between += SO[1]
          }
          "_" !== TO.prop[0] && "*" !== TO.prop[0] || (TO.raws.before += TO.prop[0], TO.prop = TO.prop.slice(1));
          let IO, uO = [];
          for (; DO.length && (IO = DO[0][0], "space" === IO || "comment" === IO);) uO.push(DO.shift());
          this.precheckMissedSemicolon(DO);
          for (let OO = DO.length - 1; OO >= 0; OO--) {
            if (SO = DO[OO], "!important" === SO[1].toLowerCase()) {
              TO.important = !0;
              let MO = this.stringFrom(DO, OO);
              MO = this.spacesFromEnd(DO) + MO, " !important" !== MO && (TO.raws.important = MO);
              break
            }
            if ("important" === SO[1].toLowerCase()) {
              let MO = DO.slice(0),
                SO = "";
              for (let DO = OO; DO > 0; DO--) {
                let OO = MO[DO][0];
                if (0 === SO.trim().indexOf("!") && "space" !== OO) break;
                SO = MO.pop()[1] + SO
              }
              0 === SO.trim().indexOf("!") && (TO.important = !0, TO.raws.important = SO, DO = MO)
            }
            if ("space" !== SO[0] && "comment" !== SO[0]) break
          }
          DO.some((OO => "space" !== OO[0] && "comment" !== OO[0])) && (TO.raws.between += uO.map((OO => OO[1])).join(""), uO = []), this.raw(TO, "value", uO.concat(DO), MO), TO.value.includes(":") && !MO && this.checkMissedSemicolon(DO)
        }
        doubleColon(OO) {
          throw this.input.error("Double colon", {
            offset: OO[2]
          }, {
            offset: OO[2] + OO[1].length
          })
        }
        emptyRule(OO) {
          let DO = new HO;
          this.init(DO, OO[2]), DO.selector = "", DO.raws.between = "", this.current = DO
        }
        end(OO) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.gC(OO[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(OO)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.gC(this.tokenizer.position())
        }
        freeSemicolon(OO) {
          if (this.spaces += OO[1], this.current.nodes) {
            let OO = this.current.nodes[this.current.nodes.length - 1];
            OO && "rule" === OO.type && !OO.raws.ownSemicolon && (OO.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        gC(OO) {
          let DO = this.input.fromOffset(OO);
          return {
            column: DO.col,
            line: DO.line,
            offset: OO
          }
        }
        init(OO, DO) {
          this.current.push(OO), OO.source = {
            input: this.input,
            start: this.gC(DO)
          }, OO.raws.before = this.spaces, this.spaces = "", "comment" !== OO.type && (this.semicolon = !1)
        }
        other(OO) {
          let DO = !1,
            MO = null,
            TO = !1,
            SO = null,
            HO = [],
            IO = OO[1].startsWith("--"),
            uO = [],
            kO = OO;
          for (; kO;) {
            if (MO = kO[0], uO.push(kO), "(" === MO || "[" === MO) SO || (SO = kO), HO.push("(" === MO ? ")" : "]");
            else if (IO && TO && "{" === MO) SO || (SO = kO), HO.push("}");
            else if (0 === HO.length) {
              if (";" === MO) {
                if (TO) return void this.decl(uO, IO);
                break
              }
              if ("{" === MO) return void this.rule(uO);
              if ("}" === MO) {
                this.tokenizer.back(uO.pop()), DO = !0;
                break
              }
              ":" === MO && (TO = !0)
            } else MO === HO[HO.length - 1] && (HO.pop(), 0 === HO.length && (SO = null));
            kO = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (DO = !0), HO.length > 0 && this.unclosedBracket(SO), DO && TO) {
            if (!IO)
              for (; uO.length && (kO = uO[uO.length - 1][0], "space" === kO || "comment" === kO);) this.tokenizer.back(uO.pop());
            this.decl(uO, IO)
          } else this.unknownWord(uO)
        }
        parse() {
          let OO;
          for (; !this.tokenizer.endOfFile();) switch (OO = this.tokenizer.nextToken(), OO[0]) {
            case "space":
              this.spaces += OO[1];
              break;
            case ";":
              this.freeSemicolon(OO);
              break;
            case "}":
              this.end(OO);
              break;
            case "comment":
              this.comment(OO);
              break;
            case "at-word":
              this.atrule(OO);
              break;
            case "{":
              this.emptyRule(OO);
              break;
            default:
              this.other(OO)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(OO, DO, MO, TO) {
          let SO, HO, uO, kO, aO = MO.length,
            QO = "",
            LO = !0;
          for (let gO = 0; gO < aO; gO += 1) SO = MO[gO], HO = SO[0], "space" !== HO || gO !== aO - 1 || TO ? "comment" === HO ? (kO = MO[gO - 1] ? MO[gO - 1][0] : "empty", uO = MO[gO + 1] ? MO[gO + 1][0] : "empty", IO[kO] || IO[uO] || "," === QO.slice(-1) ? LO = !1 : QO += SO[1]) : QO += SO[1] : LO = !1;
          if (!LO) {
            let TO = MO.reduce(((OO, DO) => OO + DO[1]), "");
            OO.raws[DO] = {
              raw: TO,
              value: QO
            }
          }
          OO[DO] = QO
        }
        rule(OO) {
          OO.pop();
          let DO = new HO;
          this.init(DO, OO[0][2]), DO.raws.between = this.spacesAndCommentsFromEnd(OO), this.raw(DO, "selector", OO), this.current = DO
        }
        spacesAndCommentsFromEnd(OO) {
          let DO, MO = "";
          for (; OO.length && (DO = OO[OO.length - 1][0], "space" === DO || "comment" === DO);) MO = OO.pop()[1] + MO;
          return MO
        }
        spacesAndCommentsFromStart(OO) {
          let DO, MO = "";
          for (; OO.length && (DO = OO[0][0], "space" === DO || "comment" === DO);) MO += OO.shift()[1];
          return MO
        }
        spacesFromEnd(OO) {
          let DO, MO = "";
          for (; OO.length && (DO = OO[OO.length - 1][0], "space" === DO);) MO = OO.pop()[1] + MO;
          return MO
        }
        stringFrom(OO, DO) {
          let MO = "";
          for (let TO = DO; TO < OO.length; TO++) MO += OO[TO][1];
          return OO.splice(DO, OO.length - DO), MO
        }
        unclosedBlock() {
          let OO = this.current.source.start;
          throw this.input.error("Unclosed block", OO.line, OO.column)
        }
        unclosedBracket(OO) {
          throw this.input.error("Unclosed bracket", {
            offset: OO[2]
          }, {
            offset: OO[2] + 1
          })
        }
        unexpectedClose(OO) {
          throw this.input.error("Unexpected }", {
            offset: OO[2]
          }, {
            offset: OO[2] + 1
          })
        }
        unknownWord(OO) {
          throw this.input.error("Unknown word", {
            offset: OO[0][2]
          }, {
            offset: OO[0][2] + OO[0][1].length
          })
        }
        unnamedAtrule(OO, DO) {
          throw this.input.error("At-rule without name", {
            offset: DO[2]
          }, {
            offset: DO[2] + DO[1].length
          })
        }
      }
    }

    function mM() {
      if (LM) return QM;
      LM = 1;
      let OO = fM(),
        DO = BM(),
        MO = iM();

      function TO(OO, TO) {
        let SO = new MO(OO, TO),
          HO = new DO(SO);
        try {
          HO.parse()
        } catch (IO) {
          throw IO
        }
        return HO.root
      }
      return QM = TO, TO.default = TO, OO.registerParse(TO), QM
    }

    function FM() {
      if (zM) return gM;
      zM = 1;
      let {
        isClean: OO,
        my: DO
      } = UM(), MO = YM(), TO = AM(), SO = fM(), HO = NM(), IO = (lM(), qM()), uO = mM(), kO = rM();
      const aO = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        QO = {
          AtRule: !0,
          AtRuleExit: !0,
          Comment: !0,
          CommentExit: !0,
          Declaration: !0,
          DeclarationExit: !0,
          Document: !0,
          DocumentExit: !0,
          Once: !0,
          OnceExit: !0,
          postcssPlugin: !0,
          prepare: !0,
          Root: !0,
          RootExit: !0,
          Rule: !0,
          RuleExit: !0
        },
        LO = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function gO(OO) {
        return "object" === typeof OO && "function" === typeof OO.then
      }

      function zO(OO) {
        let DO = !1,
          MO = aO[OO.type];
        return "decl" === OO.type ? DO = OO.prop.toLowerCase() : "atrule" === OO.type && (DO = OO.name.toLowerCase()), DO && OO.append ? [MO, MO + "-" + DO, 0, MO + "Exit", MO + "Exit-" + DO] : DO ? [MO, MO + "-" + DO, MO + "Exit", MO + "Exit-" + DO] : OO.append ? [MO, 0, MO + "Exit"] : [MO, MO + "Exit"]
      }

      function EO(OO) {
        let DO;
        return DO = "document" === OO.type ? ["Document", 0, "DocumentExit"] : "root" === OO.type ? ["Root", 0, "RootExit"] : zO(OO), {
          eventIndex: 0,
          events: DO,
          iterator: 0,
          node: OO,
          visitorIndex: 0,
          visitors: []
        }
      }

      function PO(DO) {
        return DO[OO] = !1, DO.nodes && DO.nodes.forEach((OO => PO(OO))), DO
      }
      let xO = {};
      class XO {
        constructor(OO, MO, TO) {
          let HO;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof MO || null === MO || "root" !== MO.type && "document" !== MO.type)
            if (MO instanceof XO || MO instanceof IO) HO = PO(MO.root), MO.map && ("undefined" === typeof TO.map && (TO.map = {}), TO.map.inline || (TO.map.inline = !1), TO.map.prev = MO.map);
            else {
              let OO = uO;
              TO.syntax && (OO = TO.syntax.parse), TO.parser && (OO = TO.parser), OO.parse && (OO = OO.parse);
              try {
                HO = OO(MO, TO)
              } catch (kO) {
                this.processed = !0, this.error = kO
              }
              HO && !HO[DO] && SO.rebuild(HO)
            }
          else HO = PO(MO);
          this.result = new IO(OO, HO, TO), this.helpers = {
            ...xO,
            postcss: xO,
            result: this.result
          }, this.plugins = this.processor.plugins.map((OO => "object" === typeof OO && OO.prepare ? {
            ...OO,
            ...OO.prepare(this.result)
          } : OO))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (OO) {
          return this.async().catch(OO)
        } finally(OO) {
          return this.async().then(OO, OO)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(OO, DO) {
          let MO = this.result.lastPlugin;
          try {
            DO && DO.addToError(OO), this.error = OO, "CssSyntaxError" !== OO.name || OO.plugin ? MO.postcssVersion : (OO.plugin = MO.postcssPlugin, OO.setMessage())
          } catch (TO) {
            console && console.error && console.error(TO)
          }
          return OO
        }
        prepareVisitors() {
          this.listeners = {};
          let OO = (OO, DO, MO) => {
            this.listeners[DO] || (this.listeners[DO] = []), this.listeners[DO].push([OO, MO])
          };
          for (let DO of this.plugins)
            if ("object" === typeof DO)
              for (let MO in DO) {
                if (!QO[MO] && /^[A-Z]/.test(MO)) throw new Error(`Unknown event ${MO} in ${DO.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!LO[MO])
                  if ("object" === typeof DO[MO])
                    for (let TO in DO[MO]) OO(DO, "*" === TO ? MO : MO + "-" + TO.toLowerCase(), DO[MO][TO]);
                  else "function" === typeof DO[MO] && OO(DO, MO, DO[MO])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let OO = 0; OO < this.plugins.length; OO++) {
            let MO = this.plugins[OO],
              TO = this.runOnRoot(MO);
            if (gO(TO)) try {
              await TO
            } catch (DO) {
              throw this.handleError(DO)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let DO = this.result.root;
            for (; !DO[OO];) {
              DO[OO] = !0;
              let TO = [EO(DO)];
              for (; TO.length > 0;) {
                let OO = this.visitTick(TO);
                if (gO(OO)) try {
                  await OO
                } catch (MO) {
                  let OO = TO[TO.length - 1].node;
                  throw this.handleError(MO, OO)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [OO, TO] of this.listeners.OnceExit) {
                this.result.lastPlugin = OO;
                try {
                  if ("document" === DO.type) {
                    let OO = DO.nodes.map((OO => TO(OO, this.helpers)));
                    await Promise.all(OO)
                  } else await TO(DO, this.helpers)
                } catch (MO) {
                  throw this.handleError(MO)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(OO) {
          this.result.lastPlugin = OO;
          try {
            if ("object" === typeof OO && OO.Once) {
              if ("document" === this.result.root.type) {
                let DO = this.result.root.nodes.map((DO => OO.Once(DO, this.helpers)));
                return gO(DO[0]) ? Promise.all(DO) : DO
              }
              return OO.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof OO) return OO(this.result.root, this.result)
          } catch (DO) {
            throw this.handleError(DO)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let OO = this.result.opts,
            DO = TO;
          OO.syntax && (DO = OO.syntax.stringify), OO.stringifier && (DO = OO.stringifier), DO.stringify && (DO = DO.stringify);
          let SO = new MO(DO, this.result.root, this.result.opts).generate();
          return this.result.css = SO[0], this.result.map = SO[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let OO of this.plugins) {
            if (gO(this.runOnRoot(OO))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let DO = this.result.root;
            for (; !DO[OO];) DO[OO] = !0, this.walkSync(DO);
            if (this.listeners.OnceExit)
              if ("document" === DO.type)
                for (let OO of DO.nodes) this.visitSync(this.listeners.OnceExit, OO);
              else this.visitSync(this.listeners.OnceExit, DO)
          }
          return this.result
        }
        then(OO, DO) {
          return this.async().then(OO, DO)
        }
        toString() {
          return this.css
        }
        visitSync(OO, DO) {
          for (let [TO, SO] of OO) {
            let OO;
            this.result.lastPlugin = TO;
            try {
              OO = SO(DO, this.helpers)
            } catch (MO) {
              throw this.handleError(MO, DO.proxyOf)
            }
            if ("root" !== DO.type && "document" !== DO.type && !DO.parent) return !0;
            if (gO(OO)) throw this.getAsyncError()
          }
        }
        visitTick(DO) {
          let MO = DO[DO.length - 1],
            {
              node: TO,
              visitors: SO
            } = MO;
          if ("root" !== TO.type && "document" !== TO.type && !TO.parent) return void DO.pop();
          if (SO.length > 0 && MO.visitorIndex < SO.length) {
            let [OO, DO] = SO[MO.visitorIndex];
            MO.visitorIndex += 1, MO.visitorIndex === SO.length && (MO.visitors = [], MO.visitorIndex = 0), this.result.lastPlugin = OO;
            try {
              return DO(TO.toProxy(), this.helpers)
            } catch (IO) {
              throw this.handleError(IO, TO)
            }
          }
          if (0 !== MO.iterator) {
            let SO, HO = MO.iterator;
            for (; SO = TO.nodes[TO.indexes[HO]];)
              if (TO.indexes[HO] += 1, !SO[OO]) return SO[OO] = !0, void DO.push(EO(SO));
            MO.iterator = 0, delete TO.indexes[HO]
          }
          let HO = MO.events;
          for (; MO.eventIndex < HO.length;) {
            let DO = HO[MO.eventIndex];
            if (MO.eventIndex += 1, 0 === DO) return void(TO.nodes && TO.nodes.length && (TO[OO] = !0, MO.iterator = TO.getIterator()));
            if (this.listeners[DO]) return void(MO.visitors = this.listeners[DO])
          }
          DO.pop()
        }
        walkSync(DO) {
          DO[OO] = !0;
          let MO = zO(DO);
          for (let TO of MO)
            if (0 === TO) DO.nodes && DO.each((DO => {
              DO[OO] || this.walkSync(DO)
            }));
            else {
              let OO = this.listeners[TO];
              if (OO && this.visitSync(OO, DO.toProxy())) return
            }
        }
        warnings() {
          return this.sync().warnings()
        }
        get content() {
          return this.stringify().content
        }
        get css() {
          return this.stringify().css
        }
        get map() {
          return this.stringify().map
        }
        get messages() {
          return this.sync().messages
        }
        get opts() {
          return this.result.opts
        }
        get processor() {
          return this.result.processor
        }
        get root() {
          return this.sync().root
        }
        get[Symbol.toStringTag]() {
          return "LazyResult"
        }
      }
      return XO.registerPostcss = OO => {
        xO = OO
      }, gM = XO, XO.default = XO, kO.registerLazyResult(XO), HO.registerLazyResult(XO), gM
    }

    function tM() {
      if (XM) return xM;
      XM = 1;
      let OO = function() {
          if (PM) return EM;
          PM = 1;
          let OO = YM(),
            DO = AM(),
            MO = (lM(), mM());
          const TO = qM();
          class SO {
            constructor(MO, SO, HO) {
              let IO;
              SO = SO.toString(), this.stringified = !1, this._processor = MO, this._css = SO, this._opts = HO, this._map = void 0;
              let uO = DO;
              this.result = new TO(this._processor, IO, this._opts), this.result.css = SO;
              let kO = this;
              Object.defineProperty(this.result, "root", {
                get: () => kO.root
              });
              let aO = new OO(uO, IO, this._opts, SO);
              if (aO.isMap()) {
                let [OO, DO] = aO.generate();
                OO && (this.result.css = OO), DO && (this.result.map = DO)
              } else aO.clearAnnotation(), this.result.css = aO.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (OO) {
              return this.async().catch(OO)
            } finally(OO) {
              return this.async().then(OO, OO)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(OO, DO) {
              return this.async().then(OO, DO)
            }
            toString() {
              return this._css
            }
            warnings() {
              return []
            }
            get content() {
              return this.result.css
            }
            get css() {
              return this.result.css
            }
            get map() {
              return this.result.map
            }
            get messages() {
              return []
            }
            get opts() {
              return this.result.opts
            }
            get processor() {
              return this.result.processor
            }
            get root() {
              if (this._root) return this._root;
              let OO, DO = MO;
              try {
                OO = DO(this._css, this._opts)
              } catch (TO) {
                this.error = TO
              }
              if (this.error) throw this.error;
              return this._root = OO, OO
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return EM = SO, SO.default = SO, EM
        }(),
        DO = FM(),
        MO = NM(),
        TO = rM();
      class SO {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(OO)
        }
        normalize(OO) {
          let DO = [];
          for (let MO of OO)
            if (!0 === MO.postcss ? MO = MO() : MO.postcss && (MO = MO.postcss), "object" === typeof MO && Array.isArray(MO.plugins)) DO = DO.concat(MO.plugins);
            else if ("object" === typeof MO && MO.postcssPlugin) DO.push(MO);
          else if ("function" === typeof MO) DO.push(MO);
          else {
            if ("object" !== typeof MO || !MO.parse && !MO.stringify) throw new Error(MO + " is not a PostCSS plugin")
          }
          return DO
        }
        process(MO) {
          let TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || TO.parser || TO.stringifier || TO.syntax ? new DO(this, MO, TO) : new OO(this, MO, TO)
        }
        use(OO) {
          return this.plugins = this.plugins.concat(this.normalize([OO])), this
        }
      }
      return xM = SO, SO.default = SO, TO.registerProcessor(SO), MO.registerProcessor(SO), xM
    }
    const oM = gD(function() {
      if (ZM) return CM;
      ZM = 1;
      let OO = CD(),
        DO = jM(),
        MO = FM(),
        TO = fM(),
        SO = tM(),
        HO = AM(),
        IO = function() {
          if (wM) return pM;
          wM = 1;
          let OO = jM(),
            DO = yM(),
            MO = WM(),
            TO = hM(),
            SO = iM(),
            HO = rM(),
            IO = JM();

          function uO(kO, aO) {
            if (Array.isArray(kO)) return kO.map((OO => uO(OO)));
            let {
              inputs: QO,
              ...LO
            } = kO;
            if (QO) {
              aO = [];
              for (let OO of QO) {
                let MO = {
                  ...OO,
                  __proto__: SO.prototype
                };
                MO.map && (MO.map = {
                  ...MO.map,
                  __proto__: DO.prototype
                }), aO.push(MO)
              }
            }
            if (LO.nodes && (LO.nodes = kO.nodes.map((OO => uO(OO, aO)))), LO.source) {
              let {
                inputId: OO,
                ...DO
              } = LO.source;
              LO.source = DO, null != OO && (LO.source.input = aO[OO])
            }
            if ("root" === LO.type) return new HO(LO);
            if ("decl" === LO.type) return new OO(LO);
            if ("rule" === LO.type) return new IO(LO);
            if ("comment" === LO.type) return new MO(LO);
            if ("atrule" === LO.type) return new TO(LO);
            throw new Error("Unknown node type: " + kO.type)
          }
          return pM = uO, uO.default = uO, pM
        }(),
        uO = NM(),
        kO = dM(),
        aO = WM(),
        QO = hM(),
        LO = qM(),
        gO = iM(),
        zO = mM(),
        EO = cM(),
        PO = JM(),
        xO = rM(),
        XO = RM();

      function pO() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        return 1 === DO.length && Array.isArray(DO[0]) && (DO = DO[0]), new SO(DO)
      }
      return pO.plugin = function(OO, DO) {
        let MO, TO = !1;

        function HO() {
          console && console.warn && !TO && (TO = !0, console.warn(OO + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
            NODE_ENV: "production",
            PUBLIC_URL: "",
            WDS_SOCKET_HOST: void 0,
            WDS_SOCKET_PATH: void 0,
            WDS_SOCKET_PORT: void 0,
            FAST_REFRESH: !0,
            REACT_APP_DEV_URLS: "false"
          }.LANG && {
            NODE_ENV: "production",
            PUBLIC_URL: "",
            WDS_SOCKET_HOST: void 0,
            WDS_SOCKET_PATH: void 0,
            WDS_SOCKET_PORT: void 0,
            FAST_REFRESH: !0,
            REACT_APP_DEV_URLS: "false"
          }.LANG.startsWith("cn") && console.warn(OO + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let MO = DO(...arguments);
          return MO.postcssPlugin = OO, MO.postcssVersion = (new SO).version, MO
        }
        return Object.defineProperty(HO, "postcss", {
          get: () => (MO || (MO = HO()), MO)
        }), HO.process = function(OO, DO, MO) {
          return pO([HO(MO)]).process(OO, DO)
        }, HO
      }, pO.stringify = HO, pO.parse = zO, pO.fromJSON = IO, pO.list = EO, pO.comment = OO => new aO(OO), pO.atRule = OO => new QO(OO), pO.decl = OO => new DO(OO), pO.rule = OO => new PO(OO), pO.root = OO => new xO(OO), pO.document = OO => new uO(OO), pO.CssSyntaxError = OO, pO.Declaration = DO, pO.YTO = TO, pO.Processor = SO, pO.Document = uO, pO.Comment = aO, pO.Warning = kO, pO.AtRule = QO, pO.Result = LO, pO.Input = gO, pO.Rule = PO, pO.Root = xO, pO.Node = XO, MO.registerPostcss(pO), CM = pO, pO.default = pO, CM
    }());
    oM.stringify, oM.fromJSON, oM.plugin, oM.parse, oM.list, oM.document, oM.comment, oM.atRule, oM.rule, oM.decl, oM.root, oM.CssSyntaxError, oM.Declaration, oM.YTO, oM.Processor, oM.Document, oM.Comment, oM.Warning, oM.AtRule, oM.Result, oM.Input, oM.Rule, oM.Root, oM.Node;
    const vM = {
      script: "noscript",
      altglyph: "altGlyph",
      altglyphdef: "altGlyphDef",
      altglyphitem: "altGlyphItem",
      animatecolor: "animateColor",
      animatemotion: "animateMotion",
      animatetransform: "animateTransform",
      clippath: "clipPath",
      feblend: "feBlend",
      fecolormatrix: "feColorMatrix",
      fecomponenttransfer: "feComponentTransfer",
      fecomposite: "feComposite",
      feconvolvematrix: "feConvolveMatrix",
      fediffuselighting: "feDiffuseLighting",
      fedisplacementmap: "feDisplacementMap",
      fedistantlight: "feDistantLight",
      fedropshadow: "feDropShadow",
      feflood: "feFlood",
      fefunca: "feFuncA",
      fefuncb: "feFuncB",
      fefuncg: "feFuncG",
      fefuncr: "feFuncR",
      fegaussianblur: "feGaussianBlur",
      feimage: "feImage",
      femerge: "feMerge",
      femergenode: "feMergeNode",
      femorphology: "feMorphology",
      feoffset: "feOffset",
      fepointlight: "fePointLight",
      fespecularlighting: "feSpecularLighting",
      fespotlight: "feSpotLight",
      fetile: "feTile",
      feturbulence: "feTurbulence",
      foreignobject: "foreignObject",
      glyphref: "glyphRef",
      lineargradient: "linearGradient",
      radialgradient: "radialGradient"
    };

    function VM(OO, DO) {
      const MO = null == DO ? void 0 : DO.stylesWithHoverClass.get(OO);
      if (MO) return MO;
      let TO = OO;
      try {
        TO = oM([QD, LD]).process(OO).css
      } catch (SO) {
        console.warn("Failed to adapt css for replay", SO)
      }
      return null == DO || DO.stylesWithHoverClass.set(OO, TO), TO
    }

    function bM() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const GM = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      nM = new WeakSet;

    function OT(OO) {
      if (OO.UNSAFE_allowUnprotectedRebuild) return;
      const DO = OO.doc.defaultView;
      if (DO && (!nM.has(OO.doc) || ! function(OO) {
          if (!OO || "IFRAME" !== OO.tagName) return !1;
          if (!("sandbox" in OO)) return !1;
          const DO = Array.from(OO.sandbox);
          return 1 === DO.length && "allow-same-origin" === DO[0]
        }(DO.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function DT(OO, DO, MO, TO) {
      const {
        doc: SO,
        hackCss: HO,
        cache: IO
      } = TO;
      OO.childNodes.length ? function(OO, DO, MO, TO) {
        const SO = [];
        for (const QO of OO.childNodes) QO.type === kO.Text && SO.push(QO);
        const HO = DO.split("/* rr_split */");
        for (; HO.length > 1 && HO.length > SO.length;) HO.splice(-2, 2, HO.slice(-2).join(""));
        let IO = "";
        MO && (IO = VM(HO.join(""), TO));
        let uO = 0,
          aO = -1;
        for (let kO = 0; kO < SO.length && kO !== HO.length; kO++) {
          const OO = SO[kO];
          let DO = HO[kO];
          const TO = kO < HO.length - 1 ? HO[kO + 1] : null;
          if (MO && TO) {
            let OO = uO,
              MO = TO.length;
            MO = Math.min(MO, 30);
            let SO = !1;
            for (; MO > 2; MO--) {
              const DO = TO.substring(0, MO),
                HO = IO.substring(uO).indexOf(DO);
              if (SO = -1 !== HO, SO) {
                OO += HO;
                break
              }
            }
            SO || (OO += DO.length), DO = IO.substring(uO, OO), uO = OO
          } else MO && (DO = IO.substring(uO)); - 1 !== aO && (DO = DO.substring(aO)), TO && (-1 !== aO || DO.endsWith("0p") && TO.startsWith("x")) && (aO = TO.indexOf("}"), -1 !== aO && (aO += 1, DO += TO.substring(0, aO))), OO.textContent = DO
        }
      }(OO, MO, HO, IO) : (HO && (MO = VM(MO, IO)), DO.appendChild(SO.createTextNode(MO)))
    }

    function MT(OO, DO) {
      var MO;
      const {
        doc: TO,
        hackCss: SO,
        cache: HO
      } = DO;
      switch (OO.type) {
        case kO.Document:
          return TO.implementation.createDocument(null, "", null);
        case kO.DocumentType:
          return TO.implementation.createDocumentType(OO.name || "html", OO.publicId, OO.systemId);
        case kO.Element: {
          const SO = function(OO) {
            let DO = vM[OO.tagName] ? vM[OO.tagName] : OO.tagName;
            return "link" === DO && OO.attributes._cssText && (DO = "style"), DO
          }(OO);
          let HO;
          OO.isSVG ? HO = TO.createElementNS("http://www.w3.org/2000/svg", SO) : (OO.isCustom && (null == (MO = TO.defaultView) ? void 0 : MO.customElements) && !TO.defaultView.customElements.get(OO.tagName) && TO.defaultView.customElements.define(OO.tagName, class extends TO.defaultView.HTMLElement {}), HO = TO.createElement(SO));
          const uO = {};
          for (const MO in OO.attributes) {
            if (!Object.prototype.hasOwnProperty.call(OO.attributes, MO)) continue;
            let kO = OO.attributes[MO];
            if (("option" !== SO || "selected" !== MO || !1 !== kO) && null !== kO)
              if (!0 === kO && (kO = ""), MO.startsWith("rr_")) uO[MO] = kO;
              else {
                if ("string" !== typeof kO);
                else {
                  if ("style" === SO && "_cssText" === MO) {
                    DT(OO, HO, kO, DO);
                    continue
                  }
                  if ("textarea" === SO && "value" === MO) {
                    HO.appendChild(TO.createTextNode(kO)), OO.childNodes = [];
                    continue
                  }
                }
                try {
                  if (OO.isSVG && "xlink:href" === MO) HO.setAttributeNS("http://www.w3.org/1999/xlink", MO, kO.toString());
                  else if ("onload" === MO || "onclick" === MO || "onmouse" === MO.substring(0, 7)) HO.setAttribute("_" + MO, kO.toString());
                  else {
                    if ("meta" === SO && "Content-Security-Policy" === OO.attributes["http-equiv"] && "content" === MO) {
                      HO.setAttribute("csp-content", kO.toString());
                      continue
                    }
                    "link" === SO && ("preload" === OO.attributes.rel && "script" === OO.attributes.as || "modulepreload" === OO.attributes.rel) || "link" === SO && "prefetch" === OO.attributes.rel && "string" === typeof OO.attributes.href && "js" === YO(OO.attributes.href) || ("img" === SO && OO.attributes.srcset && OO.attributes.rr_dataURL ? HO.setAttribute("rrweb-original-srcset", OO.attributes.srcset) : HO.setAttribute(MO, kO.toString()))
                  }
                } catch (IO) {}
              }
          }
          for (const DO in uO) {
            const MO = uO[DO];
            if ("canvas" === SO && "rr_dataURL" === DO) {
              const OO = TO.createElement("img");
              OO.onload = () => {
                const DO = HO.getContext("2d");
                DO && DO.drawImage(OO, 0, 0, OO.width, OO.height)
              }, OO.src = MO.toString(), HO.RRNodeType && (HO.rr_dataURL = MO.toString())
            } else if ("img" === SO && "rr_dataURL" === DO) {
              const DO = HO;
              DO.currentSrc.startsWith("data:") || (DO.setAttribute("rrweb-original-src", OO.attributes.src), DO.src = MO.toString())
            }
            if ("rr_width" === DO) HO.style.setProperty("width", MO.toString());
            else if ("rr_height" === DO) HO.style.setProperty("height", MO.toString());
            else if ("rr_mediaCurrentTime" === DO && "number" === typeof MO) HO.currentTime = MO;
            else if ("rr_mediaState" === DO) switch (MO) {
              case "played":
                HO.play().catch((OO => console.warn("media playback error", OO)));
                break;
              case "paused":
                HO.pause()
            } else "rr_mediaPlaybackRate" === DO && "number" === typeof MO ? HO.playbackRate = MO : "rr_mediaMuted" === DO && "boolean" === typeof MO ? HO.muted = MO : "rr_mediaLoop" === DO && "boolean" === typeof MO ? HO.loop = MO : "rr_mediaVolume" === DO && "number" === typeof MO ? HO.volume = MO : "rr_open_mode" === DO && HO.setAttribute("rr_open_mode", MO)
          }
          if (OO.isShadowHost)
            if (HO.shadowRoot)
              for (; HO.shadowRoot.firstChild;) HO.shadowRoot.removeChild(HO.shadowRoot.firstChild);
            else HO.attachShadow({
              mode: "open"
            });
          return "input" !== SO && "textarea" !== SO || HO.setAttribute("autocomplete", "off"), HO
        }
        case kO.Text:
          return OO.isStyle && SO ? TO.createTextNode(VM(OO.textContent, HO)) : TO.createTextNode(OO.textContent);
        case kO.CDATA:
          return TO.createCDATASection(OO.textContent);
        case kO.Comment:
          return TO.createComment(OO.textContent);
        default:
          return null
      }
    }

    function TT(OO, DO) {
      const {
        doc: MO,
        mirror: TO,
        skipChild: SO = !1,
        hackCss: HO = !0,
        afterAppend: IO,
        cache: uO
      } = DO;
      if (TO.has(OO.id)) {
        const DO = TO.fW(OO.id),
          MO = TO.getMeta(DO);
        if (QO = OO, (aO = MO) && QO && aO.type === QO.type && (aO.type === kO.Document ? aO.compatMode === QO.compatMode : aO.type === kO.DocumentType ? aO.name === QO.name && aO.publicId === QO.publicId && aO.systemId === QO.systemId : aO.type === kO.Comment || aO.type === kO.Text || aO.type === kO.CDATA ? aO.textContent === QO.textContent : aO.type === kO.Element && aO.tagName === QO.tagName && JSON.stringify(aO.attributes) === JSON.stringify(QO.attributes) && aO.isSVG === QO.isSVG && aO.needBlock === QO.needBlock)) return TO.fW(OO.id)
      }
      var aO, QO;
      let LO = MT(OO, {
        doc: MO,
        hackCss: HO,
        cache: uO
      });
      if (!LO) return null;
      if (OO.rootId && TO.fW(OO.rootId) !== MO && TO.replace(OO.rootId, MO), OO.type === kO.Document && (MO.close(), MO.open(), "BackCompat" === OO.compatMode && OO.childNodes && OO.childNodes[0].type !== kO.DocumentType && (OO.childNodes[0].type === kO.Element && "xmlns" in OO.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === OO.childNodes[0].attributes.xmlns ? MO.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : MO.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), LO = MO), TO.add(LO, OO), (OO.type === kO.Document || OO.type === kO.Element) && !SO)
        for (const gO of OO.childNodes) {
          const DO = TT(gO, {
            doc: MO,
            mirror: TO,
            skipChild: !1,
            hackCss: HO,
            afterAppend: IO,
            cache: uO
          });
          if (DO) {
            if (gO.isShadow && CO(LO) && LO.shadowRoot) LO.shadowRoot.appendChild(DO);
            else if (OO.type === kO.Document && gO.type == kO.Element) {
              const OO = DO;
              let MO = null;
              OO.childNodes.forEach((OO => {
                "BODY" === OO.nodeName && (MO = OO)
              })), MO ? (OO.removeChild(MO), LO.appendChild(DO), OO.appendChild(MO)) : LO.appendChild(DO)
            } else LO.appendChild(DO);
            IO && IO(DO, gO.id)
          } else console.warn("Failed to rebuild", gO)
        }
      return LO
    }

    function ST(OO, DO) {
      OT(DO);
      const {
        doc: MO,
        onVisit: TO,
        hackCss: SO = !0,
        afterAppend: HO,
        cache: IO,
        mirror: uO = new AO
      } = DO, aO = TT(OO, {
        doc: MO,
        mirror: uO,
        skipChild: !1,
        hackCss: SO,
        afterAppend: HO,
        cache: IO
      });
      return function(OO, DO) {
        for (const TO of OO.getIds()) OO.has(TO) && (MO = OO.fW(TO), DO(MO));
        var MO
      }(uO, (OO => {
        TO && TO(OO),
          function(OO, DO) {
            const MO = DO.getMeta(OO);
            if ((null == MO ? void 0 : MO.type) !== kO.Element) return;
            const TO = OO;
            for (const SO in MO.attributes) {
              if (!Object.prototype.hasOwnProperty.call(MO.attributes, SO) || !SO.startsWith("rr_")) continue;
              const OO = MO.attributes[SO];
              "rr_scrollLeft" === SO && (TO.scrollLeft = OO), "rr_scrollTop" === SO && (TO.scrollTop = OO)
            }
          }(OO, uO)
      })), aO
    }
    var HT = Object.defineProperty,
      IT = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? HT(OO, DO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: MO
      }) : OO[DO] = MO)(OO, "symbol" !== typeof DO ? DO + "" : DO, MO),
      uT = Object.defineProperty,
      kT = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? uT(OO, DO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: MO
      }) : OO[DO] = MO)(OO, "symbol" !== typeof DO ? DO + "" : DO, MO);
    Date.now().toString();
    let aT = class {
      constructor() {
        kT(this, "idNodeMap", new Map), kT(this, "nodeMetaMap", new WeakMap)
      }
      getId(OO) {
        var DO;
        if (!OO) return -1;
        return (null == (DO = this.getMeta(OO)) ? void 0 : DO.id) ?? -1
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
        this.idNodeMap.delete(DO), OO.childNodes && OO.childNodes.forEach((OO => this.removeNodeFromMap(OO)))
      }
      has(OO) {
        return this.idNodeMap.has(OO)
      }
      hasNode(OO) {
        return this.nodeMetaMap.has(OO)
      }
      add(OO, DO) {
        const MO = DO.id;
        this.idNodeMap.set(MO, OO), this.nodeMetaMap.set(OO, DO)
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

    function QT(OO) {
      return OO && OO.__esModule && Object.prototype.hasOwnProperty.call(OO, "default") ? OO.default : OO
    }

    function LT(OO) {
      if (OO.__esModule) return OO;
      var DO = OO.default;
      if ("function" == typeof DO) {
        var MO = function OO() {
          return this instanceof OO ? Reflect.construct(DO, arguments, this.constructor) : DO.apply(this, arguments)
        };
        MO.prototype = DO.prototype
      } else MO = {};
      return Object.defineProperty(MO, "__esModule", {
        value: !0
      }), Object.keys(OO).forEach((function(DO) {
        var TO = Object.getOwnPropertyDescriptor(OO, DO);
        Object.defineProperty(MO, DO, TO.get ? TO : {
          enumerable: !0,
          get: function() {
            return OO[DO]
          }
        })
      })), MO
    }
    var gT, zT = {
      exports: {}
    };

    function ET() {
      if (gT) return zT.exports;
      gT = 1;
      var OO = String,
        DO = function() {
          return {
            isColorSupported: !1,
            reset: OO,
            bold: OO,
            dim: OO,
            italic: OO,
            underline: OO,
            inverse: OO,
            hidden: OO,
            strikethrough: OO,
            black: OO,
            red: OO,
            green: OO,
            yellow: OO,
            blue: OO,
            magenta: OO,
            cyan: OO,
            white: OO,
            gray: OO,
            bgBlack: OO,
            bgRed: OO,
            bgGreen: OO,
            bgYellow: OO,
            bgBlue: OO,
            bgMagenta: OO,
            bgCyan: OO,
            bgWhite: OO
          }
        };
      return zT.exports = DO(), zT.exports.createColors = DO, zT.exports
    }
    const PT = LT(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var xT, XT;

    function pT() {
      if (XT) return xT;
      XT = 1;
      let OO = ET(),
        DO = PT;
      class MO extends Error {
        constructor(OO, DO, TO, SO, HO, IO) {
          super(OO), this.name = "CssSyntaxError", this.reason = OO, HO && (this.file = HO), SO && (this.source = SO), IO && (this.plugin = IO), "undefined" !== typeof DO && "undefined" !== typeof TO && ("number" === typeof DO ? (this.line = DO, this.column = TO) : (this.line = DO.line, this.column = DO.column, this.endLine = TO.line, this.endColumn = TO.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, MO)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(MO) {
          if (!this.source) return "";
          let TO = this.source;
          null == MO && (MO = OO.isColorSupported), DO && MO && (TO = DO(TO));
          let SO, HO, IO = TO.split(/\r?\n/),
            uO = Math.max(this.line - 3, 0),
            kO = Math.min(this.line + 2, IO.length),
            aO = String(kO).length;
          if (MO) {
            let {
              bold: DO,
              gray: MO,
              red: TO
            } = OO.createColors(!0);
            SO = OO => DO(TO(OO)), HO = OO => MO(OO)
          } else SO = HO = OO => OO;
          return IO.slice(uO, kO).map(((OO, DO) => {
            let MO = uO + 1 + DO,
              TO = " " + (" " + MO).slice(-aO) + " | ";
            if (MO === this.line) {
              let DO = HO(TO.replace(/\d/g, " ")) + OO.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return SO(">") + HO(TO) + OO + "\n " + DO + SO("^")
            }
            return " " + HO(TO) + OO
          })).join("\n")
        }
        toString() {
          let OO = this.showSourceCode();
          return OO && (OO = "\n\n" + OO + "\n"), this.name + ": " + this.message + OO
        }
      }
      return xT = MO, MO.default = MO, xT
    }
    var wT, CT, ZT, KT, UT, sT, AT, RT, jT, eT, yT, iT, YT, WT, fT, NT, lT, dT, qT, hT, rT, cT, JT, BT, mT, FT, tT, oT, vT, VT, bT, GT, nT, OS, DS, MS, TS, SS, HS, IS, uS, kS, aS, QS, LS, gS, zS, ES, PS, xS, XS, pS, wS, CS = {};

    function ZS() {
      return wT || (wT = 1, CS.isClean = Symbol("isClean"), CS.my = Symbol("my")), CS
    }

    function KS() {
      if (ZT) return CT;
      ZT = 1;
      const OO = {
        after: "\n",
        beforeClose: "\n",
        beforeComment: "\n",
        beforeDecl: "\n",
        beforeOpen: " ",
        beforeRule: "\n",
        colon: ": ",
        commentLeft: " ",
        commentRight: " ",
        emptyBody: "",
        indent: "    ",
        semicolon: !1
      };
      class DO {
        constructor(OO) {
          this.builder = OO
        }
        atrule(OO, DO) {
          let MO = "@" + OO.name,
            TO = OO.params ? this.rawValue(OO, "params") : "";
          if ("undefined" !== typeof OO.raws.afterName ? MO += OO.raws.afterName : TO && (MO += " "), OO.nodes) this.block(OO, MO + TO);
          else {
            let SO = (OO.raws.between || "") + (DO ? ";" : "");
            this.builder(MO + TO + SO, OO)
          }
        }
        beforeAfter(OO, DO) {
          let MO;
          MO = "decl" === OO.type ? this.raw(OO, null, "beforeDecl") : "comment" === OO.type ? this.raw(OO, null, "beforeComment") : "before" === DO ? this.raw(OO, null, "beforeRule") : this.raw(OO, null, "beforeClose");
          let TO = OO.parent,
            SO = 0;
          for (; TO && "root" !== TO.type;) SO += 1, TO = TO.parent;
          if (MO.includes("\n")) {
            let DO = this.raw(OO, null, "indent");
            if (DO.length)
              for (let OO = 0; OO < SO; OO++) MO += DO
          }
          return MO
        }
        block(OO, DO) {
          let MO, TO = this.raw(OO, "between", "beforeOpen");
          this.builder(DO + TO + "{", OO, "start"), OO.nodes && OO.nodes.length ? (this.body(OO), MO = this.raw(OO, "after")) : MO = this.raw(OO, "after", "emptyBody"), MO && this.builder(MO), this.builder("}", OO, "end")
        }
        body(OO) {
          let DO = OO.nodes.length - 1;
          for (; DO > 0 && "comment" === OO.nodes[DO].type;) DO -= 1;
          let MO = this.raw(OO, "semicolon");
          for (let TO = 0; TO < OO.nodes.length; TO++) {
            let SO = OO.nodes[TO],
              HO = this.raw(SO, "before");
            HO && this.builder(HO), this.stringify(SO, DO !== TO || MO)
          }
        }
        comment(OO) {
          let DO = this.raw(OO, "left", "commentLeft"),
            MO = this.raw(OO, "right", "commentRight");
          this.builder("/*" + DO + OO.text + MO + "*/", OO)
        }
        decl(OO, DO) {
          let MO = this.raw(OO, "between", "colon"),
            TO = OO.prop + MO + this.rawValue(OO, "value");
          OO.important && (TO += OO.raws.important || " !important"), DO && (TO += ";"), this.builder(TO, OO)
        }
        document(OO) {
          this.body(OO)
        }
        raw(DO, MO, TO) {
          let SO;
          if (TO || (TO = MO), MO && (SO = DO.raws[MO], "undefined" !== typeof SO)) return SO;
          let HO = DO.parent;
          if ("before" === TO) {
            if (!HO || "root" === HO.type && HO.first === DO) return "";
            if (HO && "document" === HO.type) return ""
          }
          if (!HO) return OO[TO];
          let IO = DO.root();
          if (IO.rawCache || (IO.rawCache = {}), "undefined" !== typeof IO.rawCache[TO]) return IO.rawCache[TO];
          if ("before" === TO || "after" === TO) return this.beforeAfter(DO, TO);
          {
            let OO = "raw" + ((uO = TO)[0].toUpperCase() + uO.slice(1));
            this[OO] ? SO = this[OO](IO, DO) : IO.walk((OO => {
              if (SO = OO.raws[MO], "undefined" !== typeof SO) return !1
            }))
          }
          var uO;
          return "undefined" === typeof SO && (SO = OO[TO]), IO.rawCache[TO] = SO, SO
        }
        rawBeforeClose(OO) {
          let DO;
          return OO.walk((OO => {
            if (OO.nodes && OO.nodes.length > 0 && "undefined" !== typeof OO.raws.after) return DO = OO.raws.after, DO.includes("\n") && (DO = DO.replace(/[^\n]+$/, "")), !1
          })), DO && (DO = DO.replace(/\S/g, "")), DO
        }
        rawBeforeComment(OO, DO) {
          let MO;
          return OO.walkComments((OO => {
            if ("undefined" !== typeof OO.raws.before) return MO = OO.raws.before, MO.includes("\n") && (MO = MO.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof MO ? MO = this.raw(DO, null, "beforeDecl") : MO && (MO = MO.replace(/\S/g, "")), MO
        }
        rawBeforeDecl(OO, DO) {
          let MO;
          return OO.walkDecls((OO => {
            if ("undefined" !== typeof OO.raws.before) return MO = OO.raws.before, MO.includes("\n") && (MO = MO.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof MO ? MO = this.raw(DO, null, "beforeRule") : MO && (MO = MO.replace(/\S/g, "")), MO
        }
        rawBeforeOpen(OO) {
          let DO;
          return OO.walk((OO => {
            if ("decl" !== OO.type && (DO = OO.raws.between, "undefined" !== typeof DO)) return !1
          })), DO
        }
        rawBeforeRule(OO) {
          let DO;
          return OO.walk((MO => {
            if (MO.nodes && (MO.parent !== OO || OO.first !== MO) && "undefined" !== typeof MO.raws.before) return DO = MO.raws.before, DO.includes("\n") && (DO = DO.replace(/[^\n]+$/, "")), !1
          })), DO && (DO = DO.replace(/\S/g, "")), DO
        }
        rawColon(OO) {
          let DO;
          return OO.walkDecls((OO => {
            if ("undefined" !== typeof OO.raws.between) return DO = OO.raws.between.replace(/[^\s:]/g, ""), !1
          })), DO
        }
        rawEmptyBody(OO) {
          let DO;
          return OO.walk((OO => {
            if (OO.nodes && 0 === OO.nodes.length && (DO = OO.raws.after, "undefined" !== typeof DO)) return !1
          })), DO
        }
        rawIndent(OO) {
          if (OO.raws.indent) return OO.raws.indent;
          let DO;
          return OO.walk((MO => {
            let TO = MO.parent;
            if (TO && TO !== OO && TO.parent && TO.parent === OO && "undefined" !== typeof MO.raws.before) {
              let OO = MO.raws.before.split("\n");
              return DO = OO[OO.length - 1], DO = DO.replace(/\S/g, ""), !1
            }
          })), DO
        }
        rawSemicolon(OO) {
          let DO;
          return OO.walk((OO => {
            if (OO.nodes && OO.nodes.length && "decl" === OO.last.type && (DO = OO.raws.semicolon, "undefined" !== typeof DO)) return !1
          })), DO
        }
        rawValue(OO, DO) {
          let MO = OO[DO],
            TO = OO.raws[DO];
          return TO && TO.value === MO ? TO.raw : MO
        }
        root(OO) {
          this.body(OO), OO.raws.after && this.builder(OO.raws.after)
        }
        rule(OO) {
          this.block(OO, this.rawValue(OO, "selector")), OO.raws.ownSemicolon && this.builder(OO.raws.ownSemicolon, OO, "end")
        }
        stringify(OO, DO) {
          if (!this[OO.type]) throw new Error("Unknown AST node type " + OO.type + ". Maybe you need to change PostCSS stringifier.");
          this[OO.type](OO, DO)
        }
      }
      return CT = DO, DO.default = DO, CT
    }

    function US() {
      if (UT) return KT;
      UT = 1;
      let OO = KS();

      function DO(DO, MO) {
        new OO(MO).stringify(DO)
      }
      return KT = DO, DO.default = DO, KT
    }

    function sS() {
      if (AT) return sT;
      AT = 1;
      let {
        isClean: OO,
        my: DO
      } = ZS(), MO = pT(), TO = KS(), SO = US();

      function HO(OO, DO) {
        let MO = new OO.constructor;
        for (let TO in OO) {
          if (!Object.prototype.hasOwnProperty.call(OO, TO)) continue;
          if ("proxyCache" === TO) continue;
          let SO = OO[TO],
            IO = typeof SO;
          "parent" === TO && "object" === IO ? DO && (MO[TO] = DO) : "source" === TO ? MO[TO] = SO : Array.isArray(SO) ? MO[TO] = SO.map((OO => HO(OO, MO))) : ("object" === IO && null !== SO && (SO = HO(SO)), MO[TO] = SO)
        }
        return MO
      }
      class IO {
        constructor() {
          let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[OO] = !1, this[DO] = !0;
          for (let OO in MO)
            if ("nodes" === OO) {
              this.nodes = [];
              for (let DO of MO[OO]) "function" === typeof DO.clone ? this.append(DO.clone()) : this.append(DO)
            } else this[OO] = MO[OO]
        }
        addToError(OO) {
          if (OO.postcssNode = this, OO.stack && this.source && /\n\s{4}at /.test(OO.stack)) {
            let DO = this.source;
            OO.stack = OO.stack.replace(/\n\s{4}at /, `$&${DO.input.from}:${DO.start.line}:${DO.start.column}$&`)
          }
          return OO
        }
        after(OO) {
          return this.parent.insertAfter(this, OO), this
        }
        assign() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let DO in OO) this[DO] = OO[DO];
          return this
        }
        before(OO) {
          return this.parent.insertBefore(this, OO), this
        }
        cleanRaws(OO) {
          delete this.raws.before, delete this.raws.after, OO || delete this.raws.between
        }
        clone() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DO = HO(this);
          for (let MO in OO) DO[MO] = OO[MO];
          return DO
        }
        cloneAfter() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DO = this.clone(OO);
          return this.parent.insertAfter(this, DO), DO
        }
        cloneBefore() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DO = this.clone(OO);
          return this.parent.insertBefore(this, DO), DO
        }
        error(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: MO,
              start: TO
            } = this.rangeBy(DO);
            return this.source.input.error(OO, {
              column: TO.column,
              line: TO.line
            }, {
              column: MO.column,
              line: MO.line
            }, DO)
          }
          return new MO(OO)
        }
        getProxyProcessor() {
          return {
            get: (OO, DO) => "proxyOf" === DO ? OO : "root" === DO ? () => OO.root().toProxy() : OO[DO],
            set: (OO, DO, MO) => (OO[DO] === MO || (OO[DO] = MO, "prop" !== DO && "value" !== DO && "name" !== DO && "params" !== DO && "important" !== DO && "text" !== DO || OO.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[OO]) {
            this[OO] = !1;
            let DO = this;
            for (; DO = DO.parent;) DO[OO] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let OO = this.parent.index(this);
          return this.parent.nodes[OO + 1]
        }
        positionBy(OO, DO) {
          let MO = this.source.start;
          if (OO.index) MO = this.positionInside(OO.index, DO);
          else if (OO.word) {
            let TO = (DO = this.toString()).indexOf(OO.word); - 1 !== TO && (MO = this.positionInside(TO, DO))
          }
          return MO
        }
        positionInside(OO, DO) {
          let MO = DO || this.toString(),
            TO = this.source.start.column,
            SO = this.source.start.line;
          for (let HO = 0; HO < OO; HO++) "\n" === MO[HO] ? (TO = 1, SO += 1) : TO += 1;
          return {
            column: TO,
            line: SO
          }
        }
        prev() {
          if (!this.parent) return;
          let OO = this.parent.index(this);
          return this.parent.nodes[OO - 1]
        }
        rangeBy(OO) {
          let DO = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            MO = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: DO.column + 1,
              line: DO.line
            };
          if (OO.word) {
            let TO = this.toString(),
              SO = TO.indexOf(OO.word); - 1 !== SO && (DO = this.positionInside(SO, TO), MO = this.positionInside(SO + OO.word.length, TO))
          } else OO.start ? DO = {
            column: OO.start.column,
            line: OO.start.line
          } : OO.index && (DO = this.positionInside(OO.index)), OO.end ? MO = {
            column: OO.end.column,
            line: OO.end.line
          } : "number" === typeof OO.endIndex ? MO = this.positionInside(OO.endIndex) : OO.index && (MO = this.positionInside(OO.index + 1));
          return (MO.line < DO.line || MO.line === DO.line && MO.column <= DO.column) && (MO = {
            column: DO.column + 1,
            line: DO.line
          }), {
            end: MO,
            start: DO
          }
        }
        raw(OO, DO) {
          return (new TO).raw(this, OO, DO)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let TO = this,
              SO = !1;
            for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
            for (let OO of DO) OO === this ? SO = !0 : SO ? (this.parent.insertAfter(TO, OO), TO = OO) : this.parent.insertBefore(TO, OO);
            SO || this.remove()
          }
          return this
        }
        root() {
          let OO = this;
          for (; OO.parent && "document" !== OO.parent.type;) OO = OO.parent;
          return OO
        }
        toJSON(OO, DO) {
          let MO = {},
            TO = null == DO;
          DO = DO || new Map;
          let SO = 0;
          for (let HO in this) {
            if (!Object.prototype.hasOwnProperty.call(this, HO)) continue;
            if ("parent" === HO || "proxyCache" === HO) continue;
            let OO = this[HO];
            if (Array.isArray(OO)) MO[HO] = OO.map((OO => "object" === typeof OO && OO.toJSON ? OO.toJSON(null, DO) : OO));
            else if ("object" === typeof OO && OO.toJSON) MO[HO] = OO.toJSON(null, DO);
            else if ("source" === HO) {
              let TO = DO.get(OO.input);
              null == TO && (TO = SO, DO.set(OO.input, SO), SO++), MO[HO] = {
                end: OO.end,
                inputId: TO,
                start: OO.start
              }
            } else MO[HO] = OO
          }
          return TO && (MO.inputs = [...DO.keys()].map((OO => OO.toJSON()))), MO
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO;
          OO.stringify && (OO = OO.stringify);
          let DO = "";
          return OO(this, (OO => {
            DO += OO
          })), DO
        }
        warn(OO, DO, MO) {
          let TO = {
            node: this
          };
          for (let SO in MO) TO[SO] = MO[SO];
          return OO.warn(DO, TO)
        }
        get proxyOf() {
          return this
        }
      }
      return sT = IO, IO.default = IO, sT
    }

    function AS() {
      if (jT) return RT;
      jT = 1;
      let OO = sS();
      class DO extends OO {
        constructor(OO) {
          OO && "undefined" !== typeof OO.value && "string" !== typeof OO.value && (OO = {
            ...OO,
            value: String(OO.value)
          }), super(OO), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return RT = DO, DO.default = DO, RT
    }

    function RS() {
      if (yT) return eT;
      yT = 1;
      return eT = {
        nanoid: function() {
          let OO = "",
            DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; DO--;) OO += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return OO
        },
        customAlphabet: function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let MO = "",
              TO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DO;
            for (; TO--;) MO += OO[Math.random() * OO.length | 0];
            return MO
          }
        }
      }, eT
    }

    function jS() {
      if (YT) return iT;
      YT = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: DO
      } = PT, {
        existsSync: MO,
        readFileSync: TO
      } = PT, {
        dirname: SO,
        join: HO
      } = PT;
      class IO {
        constructor(OO, DO) {
          if (!1 === DO.map) return;
          this.loadAnnotation(OO), this.inline = this.startWith(this.annotation, "data:");
          let MO = DO.map ? DO.map.prev : void 0,
            TO = this.loadMap(DO.from, MO);
          !this.mapFile && DO.from && (this.mapFile = DO.from), this.mapFile && (this.root = SO(this.mapFile)), TO && (this.text = TO)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new OO(this.text)), this.consumerCache
        }
        decodeInline(OO) {
          if (/^data:application\/json;charset=utf-?8,/.test(OO) || /^data:application\/json,/.test(OO)) return decodeURIComponent(OO.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(OO) || /^data:application\/json;base64,/.test(OO)) return DO = OO.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(DO, "base64").toString() : window.atob(DO);
          var DO;
          let MO = OO.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + MO)
        }
        getAnnotationURL(OO) {
          return OO.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(OO) {
          return "object" === typeof OO && ("string" === typeof OO.mappings || "string" === typeof OO._mappings || Array.isArray(OO.sections))
        }
        loadAnnotation(OO) {
          let DO = OO.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!DO) return;
          let MO = OO.lastIndexOf(DO.pop()),
            TO = OO.indexOf("*/", MO);
          MO > -1 && TO > -1 && (this.annotation = this.getAnnotationURL(OO.substring(MO, TO)))
        }
        loadFile(OO) {
          if (this.root = SO(OO), MO(OO)) return this.mapFile = OO, TO(OO, "utf-8").toString().trim()
        }
        loadMap(MO, TO) {
          if (!1 === TO) return !1;
          if (TO) {
            if ("string" === typeof TO) return TO;
            if ("function" !== typeof TO) {
              if (TO instanceof OO) return DO.fromSourceMap(TO).toString();
              if (TO instanceof DO) return TO.toString();
              if (this.isMap(TO)) return JSON.stringify(TO);
              throw new Error("Unsupported previous source map format: " + TO.toString())
            } {
              let OO = TO(MO);
              if (OO) {
                let DO = this.loadFile(OO);
                if (!DO) throw new Error("Unable to load previous source map: " + OO.toString());
                return DO
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let OO = this.annotation;
              return MO && (OO = HO(SO(MO), OO)), this.loadFile(OO)
            }
          }
        }
        startWith(OO, DO) {
          return !!OO && OO.substr(0, DO.length) === DO
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return iT = IO, IO.default = IO, iT
    }

    function eS() {
      if (fT) return WT;
      fT = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: DO
      } = PT, {
        fileURLToPath: MO,
        pathToFileURL: TO
      } = PT, {
        isAbsolute: SO,
        resolve: HO
      } = PT, {
        nanoid: IO
      } = RS(), uO = PT, kO = pT(), aO = jS(), QO = Symbol("fromOffsetCache"), LO = Boolean(OO && DO), gO = Boolean(HO && SO);
      class zO {
        constructor(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === OO || "undefined" === typeof OO || "object" === typeof OO && !OO.toString) throw new Error(`PostCSS received ${OO} instead of CSS string`);
          if (this.css = OO.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, DO.from && (!gO || /^\w+:\/\//.test(DO.from) || SO(DO.from) ? this.file = DO.from : this.file = HO(DO.from)), gO && LO) {
            let OO = new aO(this.css, DO);
            if (OO.text) {
              this.map = OO;
              let DO = OO.consumer().file;
              !this.file && DO && (this.file = this.mapResolve(DO))
            }
          }
          this.file || (this.id = "<input css " + IO(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(OO, DO, MO) {
          let SO, HO, IO, uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (DO && "object" === typeof DO) {
            let OO = DO,
              TO = MO;
            if ("number" === typeof OO.offset) {
              let TO = this.fromOffset(OO.offset);
              DO = TO.line, MO = TO.col
            } else DO = OO.line, MO = OO.column;
            if ("number" === typeof TO.offset) {
              let OO = this.fromOffset(TO.offset);
              HO = OO.line, IO = OO.col
            } else HO = TO.line, IO = TO.column
          } else if (!MO) {
            let OO = this.fromOffset(DO);
            DO = OO.line, MO = OO.col
          }
          let aO = this.origin(DO, MO, HO, IO);
          return SO = aO ? new kO(OO, void 0 === aO.endLine ? aO.line : {
            column: aO.column,
            line: aO.line
          }, void 0 === aO.endLine ? aO.column : {
            column: aO.endColumn,
            line: aO.endLine
          }, aO.source, aO.file, uO.plugin) : new kO(OO, void 0 === HO ? DO : {
            column: MO,
            line: DO
          }, void 0 === HO ? MO : {
            column: IO,
            line: HO
          }, this.css, this.file, uO.plugin), SO.input = {
            column: MO,
            endColumn: IO,
            endLine: HO,
            line: DO,
            source: this.css
          }, this.file && (TO && (SO.input.url = TO(this.file).toString()), SO.input.file = this.file), SO
        }
        fromOffset(OO) {
          let DO, MO;
          if (this[QO]) MO = this[QO];
          else {
            let OO = this.css.split("\n");
            MO = new Array(OO.length);
            let DO = 0;
            for (let TO = 0, SO = OO.length; TO < SO; TO++) MO[TO] = DO, DO += OO[TO].length + 1;
            this[QO] = MO
          }
          DO = MO[MO.length - 1];
          let TO = 0;
          if (OO >= DO) TO = MO.length - 1;
          else {
            let DO, SO = MO.length - 2;
            for (; TO < SO;)
              if (DO = TO + (SO - TO >> 1), OO < MO[DO]) SO = DO - 1;
              else {
                if (!(OO >= MO[DO + 1])) {
                  TO = DO;
                  break
                }
                TO = DO + 1
              }
          }
          return {
            col: OO - MO[TO] + 1,
            line: TO + 1
          }
        }
        mapResolve(OO) {
          return /^\w+:\/\//.test(OO) ? OO : HO(this.map.consumer().sourceRoot || this.map.root || ".", OO)
        }
        origin(OO, DO, HO, IO) {
          if (!this.map) return !1;
          let uO, kO, aO = this.map.consumer(),
            QO = aO.originalPositionFor({
              column: DO,
              line: OO
            });
          if (!QO.source) return !1;
          "number" === typeof HO && (uO = aO.originalPositionFor({
            column: IO,
            line: HO
          })), kO = SO(QO.source) ? TO(QO.source) : new URL(QO.source, this.map.consumer().sourceRoot || TO(this.map.mapFile));
          let LO = {
            column: QO.column,
            endColumn: uO && uO.column,
            endLine: uO && uO.line,
            line: QO.line,
            url: kO.toString()
          };
          if ("file:" === kO.protocol) {
            if (!MO) throw new Error("file: protocol is not available in this PostCSS build");
            LO.file = MO(kO)
          }
          let gO = aO.sourceContentFor(QO.source);
          return gO && (LO.source = gO), LO
        }
        toJSON() {
          let OO = {};
          for (let DO of ["hasBOM", "css", "file", "id"]) null != this[DO] && (OO[DO] = this[DO]);
          return this.map && (OO.map = {
            ...this.map
          }, OO.map.consumerCache && (OO.map.consumerCache = void 0)), OO
        }
        get from() {
          return this.file || this.id
        }
      }
      return WT = zO, zO.default = zO, uO && uO.registerInput && uO.registerInput(zO), WT
    }

    function yS() {
      if (lT) return NT;
      lT = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: DO
      } = PT, {
        dirname: MO,
        relative: TO,
        resolve: SO,
        sep: HO
      } = PT, {
        pathToFileURL: IO
      } = PT, uO = eS(), kO = Boolean(OO && DO), aO = Boolean(MO && SO && TO && HO);
      return NT = class {
        constructor(OO, DO, MO, TO) {
          this.stringify = OO, this.mapOpts = MO.map || {}, this.root = DO, this.opts = MO, this.css = TO, this.originalCSS = TO, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let OO;
          OO = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let DO = "\n";
          this.css.includes("\r\n") && (DO = "\r\n"), this.css += DO + "/*# sourceMappingURL=" + OO + " */"
        }
        applyPrevMaps() {
          for (let DO of this.previous()) {
            let TO, SO = this.toUrl(this.path(DO.file)),
              HO = DO.root || MO(DO.file);
            !1 === this.mapOpts.sourcesContent ? (TO = new OO(DO.text), TO.sourcesContent && (TO.sourcesContent = null)) : TO = DO.consumer(), this.map.applySourceMap(TO, SO, this.toUrl(this.path(HO)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let OO;
              for (let DO = this.root.nodes.length - 1; DO >= 0; DO--) OO = this.root.nodes[DO], "comment" === OO.type && 0 === OO.text.indexOf("# sourceMappingURL=") && this.root.removeChild(DO)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), aO && kO && this.isMap()) return this.generateMap();
          {
            let OO = "";
            return this.stringify(this.root, (DO => {
              OO += DO
            })), [OO]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let OO = this.previous()[0].consumer();
            OO.file = this.outputFile(), this.map = DO.fromSourceMap(OO, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new DO({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          }), this.map.addMapping({
            generated: {
              column: 0,
              line: 1
            },
            original: {
              column: 0,
              line: 1
            },
            source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>"
          });
          return this.isSourcesContent() && this.setSourcesContent(), this.root && this.previous().length > 0 && this.applyPrevMaps(), this.isAnnotation() && this.addAnnotation(), this.isInline() ? [this.css] : [this.css, this.map]
        }
        generateString() {
          this.css = "", this.map = new DO({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let OO, MO, TO = 1,
            SO = 1,
            HO = "<no source>",
            IO = {
              generated: {
                column: 0,
                line: 0
              },
              original: {
                column: 0,
                line: 0
              },
              source: ""
            };
          this.stringify(this.root, ((DO, uO, kO) => {
            if (this.css += DO, uO && "end" !== kO && (IO.generated.line = TO, IO.generated.column = SO - 1, uO.source && uO.source.start ? (IO.source = this.sourcePath(uO), IO.original.line = uO.source.start.line, IO.original.column = uO.source.start.column - 1, this.map.addMapping(IO)) : (IO.source = HO, IO.original.line = 1, IO.original.column = 0, this.map.addMapping(IO))), OO = DO.match(/\n/g), OO ? (TO += OO.length, MO = DO.lastIndexOf("\n"), SO = DO.length - MO) : SO += DO.length, uO && "start" !== kO) {
              let OO = uO.parent || {
                raws: {}
              };
              ("decl" === uO.type || "atrule" === uO.type && !uO.nodes) && uO === OO.last && !OO.raws.semicolon || (uO.source && uO.source.end ? (IO.source = this.sourcePath(uO), IO.original.line = uO.source.end.line, IO.original.column = uO.source.end.column - 1, IO.generated.line = TO, IO.generated.column = SO - 2, this.map.addMapping(IO)) : (IO.source = HO, IO.original.line = 1, IO.original.column = 0, IO.generated.line = TO, IO.generated.column = SO - 1, this.map.addMapping(IO)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((OO => OO.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let OO = this.mapOpts.annotation;
          return ("undefined" === typeof OO || !0 === OO) && (!this.previous().length || this.previous().some((OO => OO.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((OO => OO.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(OO) {
          if (this.mapOpts.absolute) return OO;
          if (60 === OO.charCodeAt(0)) return OO;
          if (/^\w+:\/\//.test(OO)) return OO;
          let DO = this.memoizedPaths.get(OO);
          if (DO) return DO;
          let HO = this.opts.to ? MO(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (HO = MO(SO(HO, this.mapOpts.annotation)));
          let IO = TO(HO, OO);
          return this.memoizedPaths.set(OO, IO), IO
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((OO => {
              if (OO.source && OO.source.input.map) {
                let DO = OO.source.input.map;
                this.previousMaps.includes(DO) || this.previousMaps.push(DO)
              }
            }));
            else {
              let OO = new uO(this.originalCSS, this.opts);
              OO.map && this.previousMaps.push(OO.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let OO = {};
          if (this.root) this.root.walk((DO => {
            if (DO.source) {
              let MO = DO.source.input.from;
              if (MO && !OO[MO]) {
                OO[MO] = !0;
                let TO = this.usesFileUrls ? this.toFileUrl(MO) : this.toUrl(this.path(MO));
                this.map.setSourceContent(TO, DO.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let OO = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(OO, this.css)
          }
        }
        sourcePath(OO) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(OO.source.input.from) : this.toUrl(this.path(OO.source.input.from))
        }
        toBase64(OO) {
          return Buffer ? Buffer.from(OO).toString("base64") : window.btoa(unescape(encodeURIComponent(OO)))
        }
        toFileUrl(OO) {
          let DO = this.memoizedFileURLs.get(OO);
          if (DO) return DO;
          if (IO) {
            let DO = IO(OO).toString();
            return this.memoizedFileURLs.set(OO, DO), DO
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(OO) {
          let DO = this.memoizedURLs.get(OO);
          if (DO) return DO;
          "\\" === HO && (OO = OO.replace(/\\/g, "/"));
          let MO = encodeURI(OO).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(OO, MO), MO
        }
      }
    }

    function iS() {
      if (qT) return dT;
      qT = 1;
      let OO = sS();
      class DO extends OO {
        constructor(OO) {
          super(OO), this.type = "comment"
        }
      }
      return dT = DO, DO.default = DO, dT
    }

    function YS() {
      if (rT) return hT;
      rT = 1;
      let OO, DO, MO, TO, {
          isClean: SO,
          my: HO
        } = ZS(),
        IO = AS(),
        uO = iS(),
        kO = sS();

      function aO(OO) {
        return OO.map((OO => (OO.nodes && (OO.nodes = aO(OO.nodes)), delete OO.source, OO)))
      }

      function QO(OO) {
        if (OO[SO] = !1, OO.proxyOf.nodes)
          for (let DO of OO.proxyOf.nodes) QO(DO)
      }
      class LO extends kO {
        append() {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          for (let TO of DO) {
            let OO = this.normalize(TO, this.last);
            for (let DO of OO) this.proxyOf.nodes.push(DO)
          }
          return this.markDirty(), this
        }
        cleanRaws(OO) {
          if (super.cleanRaws(OO), this.nodes)
            for (let DO of this.nodes) DO.cleanRaws(OO)
        }
        each(OO) {
          if (!this.proxyOf.nodes) return;
          let DO, MO, TO = this.getIterator();
          for (; this.indexes[TO] < this.proxyOf.nodes.length && (DO = this.indexes[TO], MO = OO(this.proxyOf.nodes[DO], DO), !1 !== MO);) this.indexes[TO] += 1;
          return delete this.indexes[TO], MO
        }
        every(OO) {
          return this.nodes.every(OO)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let OO = this.lastEach;
          return this.indexes[OO] = 0, OO
        }
        getProxyProcessor() {
          return {
            get: (OO, DO) => "proxyOf" === DO ? OO : OO[DO] ? "each" === DO || "string" === typeof DO && DO.startsWith("walk") ? function() {
              for (var MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
              return OO[DO](...TO.map((OO => "function" === typeof OO ? (DO, MO) => OO(DO.toProxy(), MO) : OO)))
            } : "every" === DO || "some" === DO ? MO => OO[DO]((function(OO) {
              for (var DO = arguments.length, TO = new Array(DO > 1 ? DO - 1 : 0), SO = 1; SO < DO; SO++) TO[SO - 1] = arguments[SO];
              return MO(OO.toProxy(), ...TO)
            })) : "root" === DO ? () => OO.root().toProxy() : "nodes" === DO ? OO.nodes.map((OO => OO.toProxy())) : "first" === DO || "last" === DO ? OO[DO].toProxy() : OO[DO] : OO[DO],
            set: (OO, DO, MO) => (OO[DO] === MO || (OO[DO] = MO, "name" !== DO && "params" !== DO && "selector" !== DO || OO.markDirty()), !0)
          }
        }
        index(OO) {
          return "number" === typeof OO ? OO : (OO.proxyOf && (OO = OO.proxyOf), this.proxyOf.nodes.indexOf(OO))
        }
        insertAfter(OO, DO) {
          let MO, TO = this.index(OO),
            SO = this.normalize(DO, this.proxyOf.nodes[TO]).reverse();
          TO = this.index(OO);
          for (let HO of SO) this.proxyOf.nodes.splice(TO + 1, 0, HO);
          for (let HO in this.indexes) MO = this.indexes[HO], TO < MO && (this.indexes[HO] = MO + SO.length);
          return this.markDirty(), this
        }
        insertBefore(OO, DO) {
          let MO, TO = this.index(OO),
            SO = 0 === TO && "prepend",
            HO = this.normalize(DO, this.proxyOf.nodes[TO], SO).reverse();
          TO = this.index(OO);
          for (let IO of HO) this.proxyOf.nodes.splice(TO, 0, IO);
          for (let IO in this.indexes) MO = this.indexes[IO], TO <= MO && (this.indexes[IO] = MO + HO.length);
          return this.markDirty(), this
        }
        normalize(TO, kO) {
          if ("string" === typeof TO) TO = aO(OO(TO).nodes);
          else if ("undefined" === typeof TO) TO = [];
          else if (Array.isArray(TO)) {
            TO = TO.slice(0);
            for (let OO of TO) OO.parent && OO.parent.removeChild(OO, "ignore")
          } else if ("root" === TO.type && "document" !== this.type) {
            TO = TO.nodes.slice(0);
            for (let OO of TO) OO.parent && OO.parent.removeChild(OO, "ignore")
          } else if (TO.type) TO = [TO];
          else if (TO.prop) {
            if ("undefined" === typeof TO.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof TO.value && (TO.value = String(TO.value)), TO = [new IO(TO)]
          } else if (TO.selector) TO = [new DO(TO)];
          else if (TO.name) TO = [new MO(TO)];
          else {
            if (!TO.text) throw new Error("Unknown node type in node creation");
            TO = [new uO(TO)]
          }
          return TO.map((OO => (OO[HO] || LO.rebuild(OO), (OO = OO.proxyOf).parent && OO.parent.removeChild(OO), OO[SO] && QO(OO), "undefined" === typeof OO.raws.before && kO && "undefined" !== typeof kO.raws.before && (OO.raws.before = kO.raws.before.replace(/\S/g, "")), OO.parent = this.proxyOf, OO)))
        }
        prepend() {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          DO = DO.reverse();
          for (let TO of DO) {
            let OO = this.normalize(TO, this.first, "prepend").reverse();
            for (let DO of OO) this.proxyOf.nodes.unshift(DO);
            for (let DO in this.indexes) this.indexes[DO] = this.indexes[DO] + OO.length
          }
          return this.markDirty(), this
        }
        push(OO) {
          return OO.parent = this, this.proxyOf.nodes.push(OO), this
        }
        removeAll() {
          for (let OO of this.proxyOf.nodes) OO.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(OO) {
          let DO;
          OO = this.index(OO), this.proxyOf.nodes[OO].parent = void 0, this.proxyOf.nodes.splice(OO, 1);
          for (let MO in this.indexes) DO = this.indexes[MO], DO >= OO && (this.indexes[MO] = DO - 1);
          return this.markDirty(), this
        }
        replaceValues(OO, DO, MO) {
          return MO || (MO = DO, DO = {}), this.walkDecls((TO => {
            DO.props && !DO.props.includes(TO.prop) || DO.fast && !TO.value.includes(DO.fast) || (TO.value = TO.value.replace(OO, MO))
          })), this.markDirty(), this
        }
        some(OO) {
          return this.nodes.some(OO)
        }
        walk(OO) {
          return this.each(((DO, MO) => {
            let TO;
            try {
              TO = OO(DO, MO)
            } catch (SO) {
              throw DO.addToError(SO)
            }
            return !1 !== TO && DO.walk && (TO = DO.walk(OO)), TO
          }))
        }
        walkAtRules(OO, DO) {
          return DO ? OO instanceof RegExp ? this.walk(((MO, TO) => {
            if ("atrule" === MO.type && OO.test(MO.name)) return DO(MO, TO)
          })) : this.walk(((MO, TO) => {
            if ("atrule" === MO.type && MO.name === OO) return DO(MO, TO)
          })) : (DO = OO, this.walk(((OO, MO) => {
            if ("atrule" === OO.type) return DO(OO, MO)
          })))
        }
        walkComments(OO) {
          return this.walk(((DO, MO) => {
            if ("comment" === DO.type) return OO(DO, MO)
          }))
        }
        walkDecls(OO, DO) {
          return DO ? OO instanceof RegExp ? this.walk(((MO, TO) => {
            if ("decl" === MO.type && OO.test(MO.prop)) return DO(MO, TO)
          })) : this.walk(((MO, TO) => {
            if ("decl" === MO.type && MO.prop === OO) return DO(MO, TO)
          })) : (DO = OO, this.walk(((OO, MO) => {
            if ("decl" === OO.type) return DO(OO, MO)
          })))
        }
        walkRules(OO, DO) {
          return DO ? OO instanceof RegExp ? this.walk(((MO, TO) => {
            if ("rule" === MO.type && OO.test(MO.selector)) return DO(MO, TO)
          })) : this.walk(((MO, TO) => {
            if ("rule" === MO.type && MO.selector === OO) return DO(MO, TO)
          })) : (DO = OO, this.walk(((OO, MO) => {
            if ("rule" === OO.type) return DO(OO, MO)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return LO.registerParse = DO => {
        OO = DO
      }, LO.registerRule = OO => {
        DO = OO
      }, LO.registerAtRule = OO => {
        MO = OO
      }, LO.registerRoot = OO => {
        TO = OO
      }, hT = LO, LO.default = LO, LO.rebuild = OO => {
        "atrule" === OO.type ? Object.setPrototypeOf(OO, MO.prototype) : "rule" === OO.type ? Object.setPrototypeOf(OO, DO.prototype) : "decl" === OO.type ? Object.setPrototypeOf(OO, IO.prototype) : "comment" === OO.type ? Object.setPrototypeOf(OO, uO.prototype) : "root" === OO.type && Object.setPrototypeOf(OO, TO.prototype), OO[HO] = !0, OO.nodes && OO.nodes.forEach((OO => {
          LO.rebuild(OO)
        }))
      }, hT
    }

    function WS() {
      if (JT) return cT;
      JT = 1;
      let OO, DO, MO = YS();
      class TO extends MO {
        constructor(OO) {
          super({
            type: "document",
            ...OO
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new OO(new DO, this, MO).stringify()
        }
      }
      return TO.registerLazyResult = DO => {
        OO = DO
      }, TO.registerProcessor = OO => {
        DO = OO
      }, cT = TO, TO.default = TO, cT
    }

    function fS() {
      if (mT) return BT;
      mT = 1;
      let OO = {};
      return BT = function(DO) {
        OO[DO] || (OO[DO] = !0, "undefined" !== typeof console && console.warn && console.warn(DO))
      }
    }

    function NS() {
      if (tT) return FT;
      tT = 1;
      class OO {
        constructor(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = OO, DO.node && DO.node.source) {
            let OO = DO.node.rangeBy(DO);
            this.line = OO.start.line, this.column = OO.start.column, this.endLine = OO.end.line, this.endColumn = OO.end.column
          }
          for (let MO in DO) this[MO] = DO[MO]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return FT = OO, OO.default = OO, FT
    }

    function lS() {
      if (vT) return oT;
      vT = 1;
      let OO = NS();
      class DO {
        constructor(OO, DO, MO) {
          this.processor = OO, this.messages = [], this.root = DO, this.opts = MO, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(DO) {
          let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          MO.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (MO.plugin = this.lastPlugin.postcssPlugin);
          let TO = new OO(DO, MO);
          return this.messages.push(TO), TO
        }
        warnings() {
          return this.messages.filter((OO => "warning" === OO.type))
        }
        get content() {
          return this.css
        }
      }
      return oT = DO, DO.default = DO, oT
    }

    function dS() {
      if (nT) return GT;
      nT = 1;
      let OO = YS();
      class DO extends OO {
        constructor(OO) {
          super(OO), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return GT = DO, DO.default = DO, OO.registerAtRule(DO), GT
    }

    function qS() {
      if (DS) return OS;
      DS = 1;
      let OO, DO, MO = YS();
      class TO extends MO {
        constructor(OO) {
          super(OO), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(OO, DO, MO) {
          let TO = super.normalize(OO);
          if (DO)
            if ("prepend" === MO) this.nodes.length > 1 ? DO.raws.before = this.nodes[1].raws.before : delete DO.raws.before;
            else if (this.first !== DO)
            for (let SO of TO) SO.raws.before = DO.raws.before;
          return TO
        }
        removeChild(OO, DO) {
          let MO = this.index(OO);
          return !DO && 0 === MO && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[MO].raws.before), super.removeChild(OO)
        }
        toResult() {
          let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new OO(new DO, this, MO).stringify()
        }
      }
      return TO.registerLazyResult = DO => {
        OO = DO
      }, TO.registerProcessor = OO => {
        DO = OO
      }, OS = TO, TO.default = TO, MO.registerRoot(TO), OS
    }

    function hS() {
      if (TS) return MS;
      TS = 1;
      let OO = {
        comma: DO => OO.split(DO, [","], !0),
        space: DO => OO.split(DO, [" ", "\n", "\t"]),
        split(OO, DO, MO) {
          let TO = [],
            SO = "",
            HO = !1,
            IO = 0,
            uO = !1,
            kO = "",
            aO = !1;
          for (let QO of OO) aO ? aO = !1 : "\\" === QO ? aO = !0 : uO ? QO === kO && (uO = !1) : '"' === QO || "'" === QO ? (uO = !0, kO = QO) : "(" === QO ? IO += 1 : ")" === QO ? IO > 0 && (IO -= 1) : 0 === IO && DO.includes(QO) && (HO = !0), HO ? ("" !== SO && TO.push(SO.trim()), SO = "", HO = !1) : SO += QO;
          return (MO || "" !== SO) && TO.push(SO.trim()), TO
        }
      };
      return MS = OO, OO.default = OO, MS
    }

    function rS() {
      if (HS) return SS;
      HS = 1;
      let OO = YS(),
        DO = hS();
      class MO extends OO {
        constructor(OO) {
          super(OO), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return DO.comma(this.selector)
        }
        set selectors(OO) {
          let DO = this.selector ? this.selector.match(/,\s*/) : null,
            MO = DO ? DO[0] : "," + this.raw("between", "beforeOpen");
          this.selector = OO.join(MO)
        }
      }
      return SS = MO, MO.default = MO, OO.registerRule(MO), SS
    }

    function cS() {
      if (uS) return IS;
      uS = 1;
      let OO = AS(),
        DO = function() {
          if (bT) return VT;
          bT = 1;
          const OO = "'".charCodeAt(0),
            DO = '"'.charCodeAt(0),
            MO = "\\".charCodeAt(0),
            TO = "/".charCodeAt(0),
            SO = "\n".charCodeAt(0),
            HO = " ".charCodeAt(0),
            IO = "\f".charCodeAt(0),
            uO = "\t".charCodeAt(0),
            kO = "\r".charCodeAt(0),
            aO = "[".charCodeAt(0),
            QO = "]".charCodeAt(0),
            LO = "(".charCodeAt(0),
            gO = ")".charCodeAt(0),
            zO = "{".charCodeAt(0),
            EO = "}".charCodeAt(0),
            PO = ";".charCodeAt(0),
            xO = "*".charCodeAt(0),
            XO = ":".charCodeAt(0),
            pO = "@".charCodeAt(0),
            wO = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            CO = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            ZO = /.[\r\n"'(/\\]/,
            KO = /[\da-f]/i;
          return VT = function(UO) {
            let sO, AO, RO, jO, eO, yO, iO, YO, WO, fO, NO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              lO = UO.css.valueOf(),
              dO = NO.ignoreErrors,
              qO = lO.length,
              hO = 0,
              rO = [],
              cO = [];

            function JO(OO) {
              throw UO.error("Unclosed " + OO, hO)
            }
            return {
              back: function(OO) {
                cO.push(OO)
              },
              endOfFile: function() {
                return 0 === cO.length && hO >= qO
              },
              nextToken: function(UO) {
                if (cO.length) return cO.pop();
                if (hO >= qO) return;
                let NO = !!UO && UO.ignoreUnclosed;
                switch (sO = lO.charCodeAt(hO), sO) {
                  case SO:
                  case HO:
                  case uO:
                  case kO:
                  case IO:
                    AO = hO;
                    do {
                      AO += 1, sO = lO.charCodeAt(AO)
                    } while (sO === HO || sO === SO || sO === uO || sO === kO || sO === IO);
                    fO = ["space", lO.slice(hO, AO)], hO = AO - 1;
                    break;
                  case aO:
                  case QO:
                  case zO:
                  case EO:
                  case XO:
                  case PO:
                  case gO: {
                    let OO = String.fromCharCode(sO);
                    fO = [OO, OO, hO];
                    break
                  }
                  case LO:
                    if (YO = rO.length ? rO.pop()[1] : "", WO = lO.charCodeAt(hO + 1), "url" === YO && WO !== OO && WO !== DO && WO !== HO && WO !== SO && WO !== uO && WO !== IO && WO !== kO) {
                      AO = hO;
                      do {
                        if (yO = !1, AO = lO.indexOf(")", AO + 1), -1 === AO) {
                          if (dO || NO) {
                            AO = hO;
                            break
                          }
                          JO("bracket")
                        }
                        for (iO = AO; lO.charCodeAt(iO - 1) === MO;) iO -= 1, yO = !yO
                      } while (yO);
                      fO = ["brackets", lO.slice(hO, AO + 1), hO, AO], hO = AO
                    } else AO = lO.indexOf(")", hO + 1), jO = lO.slice(hO, AO + 1), -1 === AO || ZO.test(jO) ? fO = ["(", "(", hO] : (fO = ["brackets", jO, hO, AO], hO = AO);
                    break;
                  case OO:
                  case DO:
                    RO = sO === OO ? "'" : '"', AO = hO;
                    do {
                      if (yO = !1, AO = lO.indexOf(RO, AO + 1), -1 === AO) {
                        if (dO || NO) {
                          AO = hO + 1;
                          break
                        }
                        JO("string")
                      }
                      for (iO = AO; lO.charCodeAt(iO - 1) === MO;) iO -= 1, yO = !yO
                    } while (yO);
                    fO = ["string", lO.slice(hO, AO + 1), hO, AO], hO = AO;
                    break;
                  case pO:
                    wO.lastIndex = hO + 1, wO.test(lO), AO = 0 === wO.lastIndex ? lO.length - 1 : wO.lastIndex - 2, fO = ["at-word", lO.slice(hO, AO + 1), hO, AO], hO = AO;
                    break;
                  case MO:
                    for (AO = hO, eO = !0; lO.charCodeAt(AO + 1) === MO;) AO += 1, eO = !eO;
                    if (sO = lO.charCodeAt(AO + 1), eO && sO !== TO && sO !== HO && sO !== SO && sO !== uO && sO !== kO && sO !== IO && (AO += 1, KO.test(lO.charAt(AO)))) {
                      for (; KO.test(lO.charAt(AO + 1));) AO += 1;
                      lO.charCodeAt(AO + 1) === HO && (AO += 1)
                    }
                    fO = ["word", lO.slice(hO, AO + 1), hO, AO], hO = AO;
                    break;
                  default:
                    sO === TO && lO.charCodeAt(hO + 1) === xO ? (AO = lO.indexOf("*/", hO + 2) + 1, 0 === AO && (dO || NO ? AO = lO.length : JO("comment")), fO = ["comment", lO.slice(hO, AO + 1), hO, AO], hO = AO) : (CO.lastIndex = hO + 1, CO.test(lO), AO = 0 === CO.lastIndex ? lO.length - 1 : CO.lastIndex - 2, fO = ["word", lO.slice(hO, AO + 1), hO, AO], rO.push(fO), hO = AO)
                }
                return hO++, fO
              },
              position: function() {
                return hO
              }
            }
          }, VT
        }(),
        MO = iS(),
        TO = dS(),
        SO = qS(),
        HO = rS();
      const IO = {
        empty: !0,
        space: !0
      };
      return IS = class {
        constructor(OO) {
          this.input = OO, this.root = new SO, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: OO,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(OO) {
          let DO, MO, SO, HO = new TO;
          HO.name = OO[1].slice(1), "" === HO.name && this.unnamedAtrule(HO, OO), this.init(HO, OO[2]);
          let IO = !1,
            uO = !1,
            kO = [],
            aO = [];
          for (; !this.tokenizer.endOfFile();) {
            if (DO = (OO = this.tokenizer.nextToken())[0], "(" === DO || "[" === DO ? aO.push("(" === DO ? ")" : "]") : "{" === DO && aO.length > 0 ? aO.push("}") : DO === aO[aO.length - 1] && aO.pop(), 0 === aO.length) {
              if (";" === DO) {
                HO.source.end = this.gC(OO[2]), HO.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === DO) {
                uO = !0;
                break
              }
              if ("}" === DO) {
                if (kO.length > 0) {
                  for (SO = kO.length - 1, MO = kO[SO]; MO && "space" === MO[0];) MO = kO[--SO];
                  MO && (HO.source.end = this.gC(MO[3] || MO[2]), HO.source.end.offset++)
                }
                this.end(OO);
                break
              }
              kO.push(OO)
            } else kO.push(OO);
            if (this.tokenizer.endOfFile()) {
              IO = !0;
              break
            }
          }
          HO.raws.between = this.spacesAndCommentsFromEnd(kO), kO.length ? (HO.raws.afterName = this.spacesAndCommentsFromStart(kO), this.raw(HO, "params", kO), IO && (OO = kO[kO.length - 1], HO.source.end = this.gC(OO[3] || OO[2]), HO.source.end.offset++, this.spaces = HO.raws.between, HO.raws.between = "")) : (HO.raws.afterName = "", HO.params = ""), uO && (HO.nodes = [], this.current = HO)
        }
        checkMissedSemicolon(OO) {
          let DO = this.colon(OO);
          if (!1 === DO) return;
          let MO, TO = 0;
          for (let SO = DO - 1; SO >= 0 && (MO = OO[SO], "space" === MO[0] || (TO += 1, 2 !== TO)); SO--);
          throw this.input.error("Missed semicolon", "word" === MO[0] ? MO[3] + 1 : MO[2])
        }
        colon(OO) {
          let DO, MO, TO, SO = 0;
          for (let [HO, IO] of OO.entries()) {
            if (DO = IO, MO = DO[0], "(" === MO && (SO += 1), ")" === MO && (SO -= 1), 0 === SO && ":" === MO) {
              if (TO) {
                if ("word" === TO[0] && "progid" === TO[1]) continue;
                return HO
              }
              this.doubleColon(DO)
            }
            TO = DO
          }
          return !1
        }
        comment(OO) {
          let DO = new MO;
          this.init(DO, OO[2]), DO.source.end = this.gC(OO[3] || OO[2]), DO.source.end.offset++;
          let TO = OO[1].slice(2, -2);
          if (/^\s*$/.test(TO)) DO.text = "", DO.raws.left = TO, DO.raws.right = "";
          else {
            let OO = TO.match(/^(\s*)([^]*\S)(\s*)$/);
            DO.text = OO[2], DO.raws.left = OO[1], DO.raws.right = OO[3]
          }
        }
        createTokenizer() {
          this.tokenizer = DO(this.input)
        }
        decl(DO, MO) {
          let TO = new OO;
          this.init(TO, DO[0][2]);
          let SO, HO = DO[DO.length - 1];
          for (";" === HO[0] && (this.semicolon = !0, DO.pop()), TO.source.end = this.gC(HO[3] || HO[2] || function(OO) {
              for (let DO = OO.length - 1; DO >= 0; DO--) {
                let MO = OO[DO],
                  TO = MO[3] || MO[2];
                if (TO) return TO
              }
            }(DO)), TO.source.end.offset++;
            "word" !== DO[0][0];) 1 === DO.length && this.unknownWord(DO), TO.raws.before += DO.shift()[1];
          for (TO.source.start = this.gC(DO[0][2]), TO.prop = ""; DO.length;) {
            let OO = DO[0][0];
            if (":" === OO || "space" === OO || "comment" === OO) break;
            TO.prop += DO.shift()[1]
          }
          for (TO.raws.between = ""; DO.length;) {
            if (SO = DO.shift(), ":" === SO[0]) {
              TO.raws.between += SO[1];
              break
            }
            "word" === SO[0] && /\w/.test(SO[1]) && this.unknownWord([SO]), TO.raws.between += SO[1]
          }
          "_" !== TO.prop[0] && "*" !== TO.prop[0] || (TO.raws.before += TO.prop[0], TO.prop = TO.prop.slice(1));
          let IO, uO = [];
          for (; DO.length && (IO = DO[0][0], "space" === IO || "comment" === IO);) uO.push(DO.shift());
          this.precheckMissedSemicolon(DO);
          for (let OO = DO.length - 1; OO >= 0; OO--) {
            if (SO = DO[OO], "!important" === SO[1].toLowerCase()) {
              TO.important = !0;
              let MO = this.stringFrom(DO, OO);
              MO = this.spacesFromEnd(DO) + MO, " !important" !== MO && (TO.raws.important = MO);
              break
            }
            if ("important" === SO[1].toLowerCase()) {
              let MO = DO.slice(0),
                SO = "";
              for (let DO = OO; DO > 0; DO--) {
                let OO = MO[DO][0];
                if (0 === SO.trim().indexOf("!") && "space" !== OO) break;
                SO = MO.pop()[1] + SO
              }
              0 === SO.trim().indexOf("!") && (TO.important = !0, TO.raws.important = SO, DO = MO)
            }
            if ("space" !== SO[0] && "comment" !== SO[0]) break
          }
          DO.some((OO => "space" !== OO[0] && "comment" !== OO[0])) && (TO.raws.between += uO.map((OO => OO[1])).join(""), uO = []), this.raw(TO, "value", uO.concat(DO), MO), TO.value.includes(":") && !MO && this.checkMissedSemicolon(DO)
        }
        doubleColon(OO) {
          throw this.input.error("Double colon", {
            offset: OO[2]
          }, {
            offset: OO[2] + OO[1].length
          })
        }
        emptyRule(OO) {
          let DO = new HO;
          this.init(DO, OO[2]), DO.selector = "", DO.raws.between = "", this.current = DO
        }
        end(OO) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.gC(OO[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(OO)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.gC(this.tokenizer.position())
        }
        freeSemicolon(OO) {
          if (this.spaces += OO[1], this.current.nodes) {
            let OO = this.current.nodes[this.current.nodes.length - 1];
            OO && "rule" === OO.type && !OO.raws.ownSemicolon && (OO.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        gC(OO) {
          let DO = this.input.fromOffset(OO);
          return {
            column: DO.col,
            line: DO.line,
            offset: OO
          }
        }
        init(OO, DO) {
          this.current.push(OO), OO.source = {
            input: this.input,
            start: this.gC(DO)
          }, OO.raws.before = this.spaces, this.spaces = "", "comment" !== OO.type && (this.semicolon = !1)
        }
        other(OO) {
          let DO = !1,
            MO = null,
            TO = !1,
            SO = null,
            HO = [],
            IO = OO[1].startsWith("--"),
            uO = [],
            kO = OO;
          for (; kO;) {
            if (MO = kO[0], uO.push(kO), "(" === MO || "[" === MO) SO || (SO = kO), HO.push("(" === MO ? ")" : "]");
            else if (IO && TO && "{" === MO) SO || (SO = kO), HO.push("}");
            else if (0 === HO.length) {
              if (";" === MO) {
                if (TO) return void this.decl(uO, IO);
                break
              }
              if ("{" === MO) return void this.rule(uO);
              if ("}" === MO) {
                this.tokenizer.back(uO.pop()), DO = !0;
                break
              }
              ":" === MO && (TO = !0)
            } else MO === HO[HO.length - 1] && (HO.pop(), 0 === HO.length && (SO = null));
            kO = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (DO = !0), HO.length > 0 && this.unclosedBracket(SO), DO && TO) {
            if (!IO)
              for (; uO.length && (kO = uO[uO.length - 1][0], "space" === kO || "comment" === kO);) this.tokenizer.back(uO.pop());
            this.decl(uO, IO)
          } else this.unknownWord(uO)
        }
        parse() {
          let OO;
          for (; !this.tokenizer.endOfFile();) switch (OO = this.tokenizer.nextToken(), OO[0]) {
            case "space":
              this.spaces += OO[1];
              break;
            case ";":
              this.freeSemicolon(OO);
              break;
            case "}":
              this.end(OO);
              break;
            case "comment":
              this.comment(OO);
              break;
            case "at-word":
              this.atrule(OO);
              break;
            case "{":
              this.emptyRule(OO);
              break;
            default:
              this.other(OO)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(OO, DO, MO, TO) {
          let SO, HO, uO, kO, aO = MO.length,
            QO = "",
            LO = !0;
          for (let gO = 0; gO < aO; gO += 1) SO = MO[gO], HO = SO[0], "space" !== HO || gO !== aO - 1 || TO ? "comment" === HO ? (kO = MO[gO - 1] ? MO[gO - 1][0] : "empty", uO = MO[gO + 1] ? MO[gO + 1][0] : "empty", IO[kO] || IO[uO] || "," === QO.slice(-1) ? LO = !1 : QO += SO[1]) : QO += SO[1] : LO = !1;
          if (!LO) {
            let TO = MO.reduce(((OO, DO) => OO + DO[1]), "");
            OO.raws[DO] = {
              raw: TO,
              value: QO
            }
          }
          OO[DO] = QO
        }
        rule(OO) {
          OO.pop();
          let DO = new HO;
          this.init(DO, OO[0][2]), DO.raws.between = this.spacesAndCommentsFromEnd(OO), this.raw(DO, "selector", OO), this.current = DO
        }
        spacesAndCommentsFromEnd(OO) {
          let DO, MO = "";
          for (; OO.length && (DO = OO[OO.length - 1][0], "space" === DO || "comment" === DO);) MO = OO.pop()[1] + MO;
          return MO
        }
        spacesAndCommentsFromStart(OO) {
          let DO, MO = "";
          for (; OO.length && (DO = OO[0][0], "space" === DO || "comment" === DO);) MO += OO.shift()[1];
          return MO
        }
        spacesFromEnd(OO) {
          let DO, MO = "";
          for (; OO.length && (DO = OO[OO.length - 1][0], "space" === DO);) MO = OO.pop()[1] + MO;
          return MO
        }
        stringFrom(OO, DO) {
          let MO = "";
          for (let TO = DO; TO < OO.length; TO++) MO += OO[TO][1];
          return OO.splice(DO, OO.length - DO), MO
        }
        unclosedBlock() {
          let OO = this.current.source.start;
          throw this.input.error("Unclosed block", OO.line, OO.column)
        }
        unclosedBracket(OO) {
          throw this.input.error("Unclosed bracket", {
            offset: OO[2]
          }, {
            offset: OO[2] + 1
          })
        }
        unexpectedClose(OO) {
          throw this.input.error("Unexpected }", {
            offset: OO[2]
          }, {
            offset: OO[2] + 1
          })
        }
        unknownWord(OO) {
          throw this.input.error("Unknown word", {
            offset: OO[0][2]
          }, {
            offset: OO[0][2] + OO[0][1].length
          })
        }
        unnamedAtrule(OO, DO) {
          throw this.input.error("At-rule without name", {
            offset: DO[2]
          }, {
            offset: DO[2] + DO[1].length
          })
        }
      }
    }

    function JS() {
      if (aS) return kS;
      aS = 1;
      let OO = YS(),
        DO = cS(),
        MO = eS();

      function TO(OO, TO) {
        let SO = new MO(OO, TO),
          HO = new DO(SO);
        try {
          HO.parse()
        } catch (IO) {
          throw IO
        }
        return HO.root
      }
      return kS = TO, TO.default = TO, OO.registerParse(TO), kS
    }

    function BS() {
      if (LS) return QS;
      LS = 1;
      let {
        isClean: OO,
        my: DO
      } = ZS(), MO = yS(), TO = US(), SO = YS(), HO = WS(), IO = (fS(), lS()), uO = JS(), kO = qS();
      const aO = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        QO = {
          AtRule: !0,
          AtRuleExit: !0,
          Comment: !0,
          CommentExit: !0,
          Declaration: !0,
          DeclarationExit: !0,
          Document: !0,
          DocumentExit: !0,
          Once: !0,
          OnceExit: !0,
          postcssPlugin: !0,
          prepare: !0,
          Root: !0,
          RootExit: !0,
          Rule: !0,
          RuleExit: !0
        },
        LO = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function gO(OO) {
        return "object" === typeof OO && "function" === typeof OO.then
      }

      function zO(OO) {
        let DO = !1,
          MO = aO[OO.type];
        return "decl" === OO.type ? DO = OO.prop.toLowerCase() : "atrule" === OO.type && (DO = OO.name.toLowerCase()), DO && OO.append ? [MO, MO + "-" + DO, 0, MO + "Exit", MO + "Exit-" + DO] : DO ? [MO, MO + "-" + DO, MO + "Exit", MO + "Exit-" + DO] : OO.append ? [MO, 0, MO + "Exit"] : [MO, MO + "Exit"]
      }

      function EO(OO) {
        let DO;
        return DO = "document" === OO.type ? ["Document", 0, "DocumentExit"] : "root" === OO.type ? ["Root", 0, "RootExit"] : zO(OO), {
          eventIndex: 0,
          events: DO,
          iterator: 0,
          node: OO,
          visitorIndex: 0,
          visitors: []
        }
      }

      function PO(DO) {
        return DO[OO] = !1, DO.nodes && DO.nodes.forEach((OO => PO(OO))), DO
      }
      let xO = {};
      class XO {
        constructor(OO, MO, TO) {
          let HO;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof MO || null === MO || "root" !== MO.type && "document" !== MO.type)
            if (MO instanceof XO || MO instanceof IO) HO = PO(MO.root), MO.map && ("undefined" === typeof TO.map && (TO.map = {}), TO.map.inline || (TO.map.inline = !1), TO.map.prev = MO.map);
            else {
              let OO = uO;
              TO.syntax && (OO = TO.syntax.parse), TO.parser && (OO = TO.parser), OO.parse && (OO = OO.parse);
              try {
                HO = OO(MO, TO)
              } catch (kO) {
                this.processed = !0, this.error = kO
              }
              HO && !HO[DO] && SO.rebuild(HO)
            }
          else HO = PO(MO);
          this.result = new IO(OO, HO, TO), this.helpers = {
            ...xO,
            postcss: xO,
            result: this.result
          }, this.plugins = this.processor.plugins.map((OO => "object" === typeof OO && OO.prepare ? {
            ...OO,
            ...OO.prepare(this.result)
          } : OO))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (OO) {
          return this.async().catch(OO)
        } finally(OO) {
          return this.async().then(OO, OO)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(OO, DO) {
          let MO = this.result.lastPlugin;
          try {
            DO && DO.addToError(OO), this.error = OO, "CssSyntaxError" !== OO.name || OO.plugin ? MO.postcssVersion : (OO.plugin = MO.postcssPlugin, OO.setMessage())
          } catch (TO) {
            console && console.error && console.error(TO)
          }
          return OO
        }
        prepareVisitors() {
          this.listeners = {};
          let OO = (OO, DO, MO) => {
            this.listeners[DO] || (this.listeners[DO] = []), this.listeners[DO].push([OO, MO])
          };
          for (let DO of this.plugins)
            if ("object" === typeof DO)
              for (let MO in DO) {
                if (!QO[MO] && /^[A-Z]/.test(MO)) throw new Error(`Unknown event ${MO} in ${DO.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!LO[MO])
                  if ("object" === typeof DO[MO])
                    for (let TO in DO[MO]) OO(DO, "*" === TO ? MO : MO + "-" + TO.toLowerCase(), DO[MO][TO]);
                  else "function" === typeof DO[MO] && OO(DO, MO, DO[MO])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let OO = 0; OO < this.plugins.length; OO++) {
            let MO = this.plugins[OO],
              TO = this.runOnRoot(MO);
            if (gO(TO)) try {
              await TO
            } catch (DO) {
              throw this.handleError(DO)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let DO = this.result.root;
            for (; !DO[OO];) {
              DO[OO] = !0;
              let TO = [EO(DO)];
              for (; TO.length > 0;) {
                let OO = this.visitTick(TO);
                if (gO(OO)) try {
                  await OO
                } catch (MO) {
                  let OO = TO[TO.length - 1].node;
                  throw this.handleError(MO, OO)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [OO, TO] of this.listeners.OnceExit) {
                this.result.lastPlugin = OO;
                try {
                  if ("document" === DO.type) {
                    let OO = DO.nodes.map((OO => TO(OO, this.helpers)));
                    await Promise.all(OO)
                  } else await TO(DO, this.helpers)
                } catch (MO) {
                  throw this.handleError(MO)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(OO) {
          this.result.lastPlugin = OO;
          try {
            if ("object" === typeof OO && OO.Once) {
              if ("document" === this.result.root.type) {
                let DO = this.result.root.nodes.map((DO => OO.Once(DO, this.helpers)));
                return gO(DO[0]) ? Promise.all(DO) : DO
              }
              return OO.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof OO) return OO(this.result.root, this.result)
          } catch (DO) {
            throw this.handleError(DO)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let OO = this.result.opts,
            DO = TO;
          OO.syntax && (DO = OO.syntax.stringify), OO.stringifier && (DO = OO.stringifier), DO.stringify && (DO = DO.stringify);
          let SO = new MO(DO, this.result.root, this.result.opts).generate();
          return this.result.css = SO[0], this.result.map = SO[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let OO of this.plugins) {
            if (gO(this.runOnRoot(OO))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let DO = this.result.root;
            for (; !DO[OO];) DO[OO] = !0, this.walkSync(DO);
            if (this.listeners.OnceExit)
              if ("document" === DO.type)
                for (let OO of DO.nodes) this.visitSync(this.listeners.OnceExit, OO);
              else this.visitSync(this.listeners.OnceExit, DO)
          }
          return this.result
        }
        then(OO, DO) {
          return this.async().then(OO, DO)
        }
        toString() {
          return this.css
        }
        visitSync(OO, DO) {
          for (let [TO, SO] of OO) {
            let OO;
            this.result.lastPlugin = TO;
            try {
              OO = SO(DO, this.helpers)
            } catch (MO) {
              throw this.handleError(MO, DO.proxyOf)
            }
            if ("root" !== DO.type && "document" !== DO.type && !DO.parent) return !0;
            if (gO(OO)) throw this.getAsyncError()
          }
        }
        visitTick(DO) {
          let MO = DO[DO.length - 1],
            {
              node: TO,
              visitors: SO
            } = MO;
          if ("root" !== TO.type && "document" !== TO.type && !TO.parent) return void DO.pop();
          if (SO.length > 0 && MO.visitorIndex < SO.length) {
            let [OO, DO] = SO[MO.visitorIndex];
            MO.visitorIndex += 1, MO.visitorIndex === SO.length && (MO.visitors = [], MO.visitorIndex = 0), this.result.lastPlugin = OO;
            try {
              return DO(TO.toProxy(), this.helpers)
            } catch (IO) {
              throw this.handleError(IO, TO)
            }
          }
          if (0 !== MO.iterator) {
            let SO, HO = MO.iterator;
            for (; SO = TO.nodes[TO.indexes[HO]];)
              if (TO.indexes[HO] += 1, !SO[OO]) return SO[OO] = !0, void DO.push(EO(SO));
            MO.iterator = 0, delete TO.indexes[HO]
          }
          let HO = MO.events;
          for (; MO.eventIndex < HO.length;) {
            let DO = HO[MO.eventIndex];
            if (MO.eventIndex += 1, 0 === DO) return void(TO.nodes && TO.nodes.length && (TO[OO] = !0, MO.iterator = TO.getIterator()));
            if (this.listeners[DO]) return void(MO.visitors = this.listeners[DO])
          }
          DO.pop()
        }
        walkSync(DO) {
          DO[OO] = !0;
          let MO = zO(DO);
          for (let TO of MO)
            if (0 === TO) DO.nodes && DO.each((DO => {
              DO[OO] || this.walkSync(DO)
            }));
            else {
              let OO = this.listeners[TO];
              if (OO && this.visitSync(OO, DO.toProxy())) return
            }
        }
        warnings() {
          return this.sync().warnings()
        }
        get content() {
          return this.stringify().content
        }
        get css() {
          return this.stringify().css
        }
        get map() {
          return this.stringify().map
        }
        get messages() {
          return this.sync().messages
        }
        get opts() {
          return this.result.opts
        }
        get processor() {
          return this.result.processor
        }
        get root() {
          return this.sync().root
        }
        get[Symbol.toStringTag]() {
          return "LazyResult"
        }
      }
      return XO.registerPostcss = OO => {
        xO = OO
      }, QS = XO, XO.default = XO, kO.registerLazyResult(XO), HO.registerLazyResult(XO), QS
    }

    function mS() {
      if (PS) return ES;
      PS = 1;
      let OO = function() {
          if (zS) return gS;
          zS = 1;
          let OO = yS(),
            DO = US(),
            MO = (fS(), JS());
          const TO = lS();
          class SO {
            constructor(MO, SO, HO) {
              let IO;
              SO = SO.toString(), this.stringified = !1, this._processor = MO, this._css = SO, this._opts = HO, this._map = void 0;
              let uO = DO;
              this.result = new TO(this._processor, IO, this._opts), this.result.css = SO;
              let kO = this;
              Object.defineProperty(this.result, "root", {
                get: () => kO.root
              });
              let aO = new OO(uO, IO, this._opts, SO);
              if (aO.isMap()) {
                let [OO, DO] = aO.generate();
                OO && (this.result.css = OO), DO && (this.result.map = DO)
              } else aO.clearAnnotation(), this.result.css = aO.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (OO) {
              return this.async().catch(OO)
            } finally(OO) {
              return this.async().then(OO, OO)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(OO, DO) {
              return this.async().then(OO, DO)
            }
            toString() {
              return this._css
            }
            warnings() {
              return []
            }
            get content() {
              return this.result.css
            }
            get css() {
              return this.result.css
            }
            get map() {
              return this.result.map
            }
            get messages() {
              return []
            }
            get opts() {
              return this.result.opts
            }
            get processor() {
              return this.result.processor
            }
            get root() {
              if (this._root) return this._root;
              let OO, DO = MO;
              try {
                OO = DO(this._css, this._opts)
              } catch (TO) {
                this.error = TO
              }
              if (this.error) throw this.error;
              return this._root = OO, OO
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return gS = SO, SO.default = SO, gS
        }(),
        DO = BS(),
        MO = WS(),
        TO = qS();
      class SO {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(OO)
        }
        normalize(OO) {
          let DO = [];
          for (let MO of OO)
            if (!0 === MO.postcss ? MO = MO() : MO.postcss && (MO = MO.postcss), "object" === typeof MO && Array.isArray(MO.plugins)) DO = DO.concat(MO.plugins);
            else if ("object" === typeof MO && MO.postcssPlugin) DO.push(MO);
          else if ("function" === typeof MO) DO.push(MO);
          else {
            if ("object" !== typeof MO || !MO.parse && !MO.stringify) throw new Error(MO + " is not a PostCSS plugin")
          }
          return DO
        }
        process(MO) {
          let TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || TO.parser || TO.stringifier || TO.syntax ? new DO(this, MO, TO) : new OO(this, MO, TO)
        }
        use(OO) {
          return this.plugins = this.plugins.concat(this.normalize([OO])), this
        }
      }
      return ES = SO, SO.default = SO, TO.registerProcessor(SO), MO.registerProcessor(SO), ES
    }
    const FS = QT(function() {
      if (wS) return pS;
      wS = 1;
      let OO = pT(),
        DO = AS(),
        MO = BS(),
        TO = YS(),
        SO = mS(),
        HO = US(),
        IO = function() {
          if (XS) return xS;
          XS = 1;
          let OO = AS(),
            DO = jS(),
            MO = iS(),
            TO = dS(),
            SO = eS(),
            HO = qS(),
            IO = rS();

          function uO(kO, aO) {
            if (Array.isArray(kO)) return kO.map((OO => uO(OO)));
            let {
              inputs: QO,
              ...LO
            } = kO;
            if (QO) {
              aO = [];
              for (let OO of QO) {
                let MO = {
                  ...OO,
                  __proto__: SO.prototype
                };
                MO.map && (MO.map = {
                  ...MO.map,
                  __proto__: DO.prototype
                }), aO.push(MO)
              }
            }
            if (LO.nodes && (LO.nodes = kO.nodes.map((OO => uO(OO, aO)))), LO.source) {
              let {
                inputId: OO,
                ...DO
              } = LO.source;
              LO.source = DO, null != OO && (LO.source.input = aO[OO])
            }
            if ("root" === LO.type) return new HO(LO);
            if ("decl" === LO.type) return new OO(LO);
            if ("rule" === LO.type) return new IO(LO);
            if ("comment" === LO.type) return new MO(LO);
            if ("atrule" === LO.type) return new TO(LO);
            throw new Error("Unknown node type: " + kO.type)
          }
          return xS = uO, uO.default = uO, xS
        }(),
        uO = WS(),
        kO = NS(),
        aO = iS(),
        QO = dS(),
        LO = lS(),
        gO = eS(),
        zO = JS(),
        EO = hS(),
        PO = rS(),
        xO = qS(),
        XO = sS();

      function pO() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        return 1 === DO.length && Array.isArray(DO[0]) && (DO = DO[0]), new SO(DO)
      }
      return pO.plugin = function(OO, DO) {
        let MO, TO = !1;

        function HO() {
          console && console.warn && !TO && (TO = !0, console.warn(OO + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
            NODE_ENV: "production",
            PUBLIC_URL: "",
            WDS_SOCKET_HOST: void 0,
            WDS_SOCKET_PATH: void 0,
            WDS_SOCKET_PORT: void 0,
            FAST_REFRESH: !0,
            REACT_APP_DEV_URLS: "false"
          }.LANG && {
            NODE_ENV: "production",
            PUBLIC_URL: "",
            WDS_SOCKET_HOST: void 0,
            WDS_SOCKET_PATH: void 0,
            WDS_SOCKET_PORT: void 0,
            FAST_REFRESH: !0,
            REACT_APP_DEV_URLS: "false"
          }.LANG.startsWith("cn") && console.warn(OO + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let MO = DO(...arguments);
          return MO.postcssPlugin = OO, MO.postcssVersion = (new SO).version, MO
        }
        return Object.defineProperty(HO, "postcss", {
          get: () => (MO || (MO = HO()), MO)
        }), HO.process = function(OO, DO, MO) {
          return pO([HO(MO)]).process(OO, DO)
        }, HO
      }, pO.stringify = HO, pO.parse = zO, pO.fromJSON = IO, pO.list = EO, pO.comment = OO => new aO(OO), pO.atRule = OO => new QO(OO), pO.decl = OO => new DO(OO), pO.rule = OO => new PO(OO), pO.root = OO => new xO(OO), pO.document = OO => new uO(OO), pO.CssSyntaxError = OO, pO.Declaration = DO, pO.YTO = TO, pO.Processor = SO, pO.Document = uO, pO.Comment = aO, pO.Warning = kO, pO.AtRule = QO, pO.Result = LO, pO.Input = gO, pO.Rule = PO, pO.Root = xO, pO.Node = XO, MO.registerPostcss(pO), pS = pO, pO.default = pO, pS
    }());
    FS.stringify, FS.fromJSON, FS.plugin, FS.parse, FS.list, FS.document, FS.comment, FS.atRule, FS.rule, FS.decl, FS.root, FS.CssSyntaxError, FS.Declaration, FS.YTO, FS.Processor, FS.Document, FS.Comment, FS.Warning, FS.AtRule, FS.Result, FS.Input, FS.Rule, FS.Root, FS.Node;
    var tS = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(tS || {});

    function oS(OO) {
      const DO = [];
      for (const MO in OO) {
        const TO = OO[MO];
        if ("string" !== typeof TO) continue;
        const SO = nS(MO);
        DO.push(`${SO}: ${TO};`)
      }
      return DO.join(" ")
    }
    const vS = /-([a-z])/g,
      VS = /^--[a-zA-Z0-9-]+$/,
      bS = OO => VS.test(OO) ? OO : OO.replace(vS, ((OO, DO) => DO ? DO.toUpperCase() : "")),
      GS = /\B([A-Z])/g,
      nS = OO => OO.replace(GS, "-$1").toLowerCase();
    class OH {
      constructor() {
        IT(this, "parentElement", null), IT(this, "parentNode", null), IT(this, "ownerDocument"), IT(this, "firstChild", null), IT(this, "lastChild", null), IT(this, "previousSibling", null), IT(this, "nextSibling", null), IT(this, "ELEMENT_NODE", 1), IT(this, "TEXT_NODE", 3), IT(this, "nodeType"), IT(this, "nodeName"), IT(this, "RRNodeType")
      }
      get childNodes() {
        const OO = [];
        let DO = this.firstChild;
        for (; DO;) OO.push(DO), DO = DO.nextSibling;
        return OO
      }
      contains(OO) {
        if (!(OO instanceof OH)) return !1;
        if (OO.ownerDocument !== this.ownerDocument) return !1;
        if (OO === this) return !0;
        for (; OO.parentNode;) {
          if (OO.parentNode === this) return !0;
          OO = OO.parentNode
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
    }
    class DH extends OH {
      constructor() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        super(DO), IT(this, "nodeType", 9), IT(this, "nodeName", "#document"), IT(this, "compatMode", "CSS1Compat"), IT(this, "RRNodeType", tS.Document), IT(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((OO => OO.RRNodeType === tS.Element && "HTML" === OO.tagName)) || null
      }
      get body() {
        var OO;
        return (null == (OO = this.documentElement) ? void 0 : OO.childNodes.find((OO => OO.RRNodeType === tS.Element && "BODY" === OO.tagName))) || null
      }
      get head() {
        var OO;
        return (null == (OO = this.documentElement) ? void 0 : OO.childNodes.find((OO => OO.RRNodeType === tS.Element && "HEAD" === OO.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(OO) {
        const DO = OO.RRNodeType;
        if ((DO === tS.Element || DO === tS.DocumentType) && this.childNodes.some((OO => OO.RRNodeType === DO))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${DO===tS.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const MO = QH(this, OO);
        return MO.parentElement = null, MO
      }
      insertBefore(OO, DO) {
        const MO = OO.RRNodeType;
        if ((MO === tS.Element || MO === tS.DocumentType) && this.childNodes.some((OO => OO.RRNodeType === MO))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${MO===tS.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const TO = LH(this, OO, DO);
        return TO.parentElement = null, TO
      }
      removeChild(OO) {
        return gH(this, OO)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(OO) {
        let DO;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === OO ? DO = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === OO && (DO = "-//W3C//DTD HTML 4.0 Transitional//EN"), DO) {
          const OO = this.createDocumentType("html", DO, "");
          this.open(), this.appendChild(OO)
        }
      }
      createDocument(OO, DO, MO) {
        return new DH
      }
      createDocumentType(OO, DO, MO) {
        const TO = new MH(OO, DO, MO);
        return TO.ownerDocument = this, TO
      }
      createElement(OO) {
        const DO = new TH(OO);
        return DO.ownerDocument = this, DO
      }
      createElementNS(OO, DO) {
        return this.createElement(DO)
      }
      createTextNode(OO) {
        const DO = new IH(OO);
        return DO.ownerDocument = this, DO
      }
      createComment(OO) {
        const DO = new uH(OO);
        return DO.ownerDocument = this, DO
      }
      createCDATASection(OO) {
        const DO = new kH(OO);
        return DO.ownerDocument = this, DO
      }
      toString() {
        return "RRDocument"
      }
    }
    class MH extends OH {
      constructor(OO, DO, MO) {
        super(), IT(this, "nodeType", 10), IT(this, "RRNodeType", tS.DocumentType), IT(this, "name"), IT(this, "publicId"), IT(this, "systemId"), IT(this, "textContent", null), this.name = OO, this.publicId = DO, this.systemId = MO, this.nodeName = OO
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class TH extends OH {
      constructor(OO) {
        super(), IT(this, "nodeType", 1), IT(this, "RRNodeType", tS.Element), IT(this, "tagName"), IT(this, "attributes", {}), IT(this, "shadowRoot", null), IT(this, "scrollLeft"), IT(this, "scrollTop"), this.tagName = OO.toUpperCase(), this.nodeName = OO.toUpperCase()
      }
      get textContent() {
        let OO = "";
        return this.childNodes.forEach((DO => OO += DO.textContent)), OO
      }
      set textContent(OO) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(OO))
      }
      get classList() {
        return new aH(this.attributes.class, (OO => {
          this.attributes.class = OO
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const OO = this.attributes.style ? function(OO) {
            const DO = {},
              MO = /:(.+)/;
            return OO.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(OO) {
              if (OO) {
                const TO = OO.split(MO);
                TO.length > 1 && (DO[bS(TO[0].trim())] = TO[1].trim())
              }
            })), DO
          }(this.attributes.style) : {},
          DO = /\B([A-Z])/g;
        return OO.setProperty = (MO, TO, SO) => {
          if (DO.test(MO)) return;
          const HO = bS(MO);
          TO ? OO[HO] = TO : delete OO[HO], "important" === SO && (OO[HO] += " !important"), this.attributes.style = oS(OO)
        }, OO.removeProperty = MO => {
          if (DO.test(MO)) return "";
          const TO = bS(MO),
            SO = OO[TO] || "";
          return delete OO[TO], this.attributes.style = oS(OO), SO
        }, OO
      }
      getAttribute(OO) {
        return void 0 === this.attributes[OO] ? null : this.attributes[OO]
      }
      setAttribute(OO, DO) {
        this.attributes[OO] = DO
      }
      setAttributeNS(OO, DO, MO) {
        this.setAttribute(DO, MO)
      }
      removeAttribute(OO) {
        delete this.attributes[OO]
      }
      appendChild(OO) {
        return QH(this, OO)
      }
      insertBefore(OO, DO) {
        return LH(this, OO, DO)
      }
      removeChild(OO) {
        return gH(this, OO)
      }
      attachShadow(OO) {
        const DO = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = DO, DO
      }
      dispatchEvent(OO) {
        return !0
      }
      toString() {
        let OO = "";
        for (const DO in this.attributes) OO += `${DO}="${this.attributes[DO]}" `;
        return `${this.tagName} ${OO}`
      }
    }
    class SH extends TH {
      constructor() {
        super(...arguments), IT(this, "currentTime"), IT(this, "volume"), IT(this, "paused"), IT(this, "muted"), IT(this, "playbackRate"), IT(this, "loop")
      }
      attachShadow(OO) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class HH extends TH {
      constructor() {
        super(...arguments), IT(this, "tagName", "DIALOG"), IT(this, "nodeName", "DIALOG")
      }
      get isModal() {
        return "modal" === this.getAttribute("rr_open_mode")
      }
      get open() {
        return null !== this.getAttribute("open")
      }
      close() {
        this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
      }
      show() {
        this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
      }
      showModal() {
        this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
      }
    }
    class IH extends OH {
      constructor(OO) {
        super(), IT(this, "nodeType", 3), IT(this, "nodeName", "#text"), IT(this, "RRNodeType", tS.Text), IT(this, "data"), this.data = OO
      }
      get textContent() {
        return this.data
      }
      set textContent(OO) {
        this.data = OO
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class uH extends OH {
      constructor(OO) {
        super(), IT(this, "nodeType", 8), IT(this, "nodeName", "#comment"), IT(this, "RRNodeType", tS.Comment), IT(this, "data"), this.data = OO
      }
      get textContent() {
        return this.data
      }
      set textContent(OO) {
        this.data = OO
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class kH extends OH {
      constructor(OO) {
        super(), IT(this, "nodeName", "#cdata-section"), IT(this, "nodeType", 4), IT(this, "RRNodeType", tS.CDATA), IT(this, "data"), this.data = OO
      }
      get textContent() {
        return this.data
      }
      set textContent(OO) {
        this.data = OO
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class aH {
      constructor(OO, DO) {
        var MO = this;
        if (IT(this, "onChange"), IT(this, "classes", []), IT(this, "add", (function() {
            for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
            for (const SO of DO) {
              const OO = String(SO);
              MO.classes.indexOf(OO) >= 0 || MO.classes.push(OO)
            }
            MO.onChange && MO.onChange(MO.classes.join(" "))
          })), IT(this, "remove", (function() {
            for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
            MO.classes = MO.classes.filter((OO => -1 === DO.indexOf(OO))), MO.onChange && MO.onChange(MO.classes.join(" "))
          })), OO) {
          const DO = OO.trim().split(/\s+/);
          this.classes.push(...DO)
        }
        this.onChange = DO
      }
    }

    function QH(OO, DO) {
      return DO.parentNode && DO.parentNode.removeChild(DO), OO.lastChild ? (OO.lastChild.nextSibling = DO, DO.previousSibling = OO.lastChild) : (OO.firstChild = DO, DO.previousSibling = null), OO.lastChild = DO, DO.nextSibling = null, DO.parentNode = OO, DO.parentElement = OO, DO.ownerDocument = OO.ownerDocument, DO
    }

    function LH(OO, DO, MO) {
      if (!MO) return QH(OO, DO);
      if (MO.parentNode !== OO) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return DO === MO || (DO.parentNode && DO.parentNode.removeChild(DO), DO.previousSibling = MO.previousSibling, MO.previousSibling = DO, DO.nextSibling = MO, DO.previousSibling ? DO.previousSibling.nextSibling = DO : OO.firstChild = DO, DO.parentElement = OO, DO.parentNode = OO, DO.ownerDocument = OO.ownerDocument), DO
    }

    function gH(OO, DO) {
      if (DO.parentNode !== OO) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return DO.previousSibling ? DO.previousSibling.nextSibling = DO.nextSibling : OO.firstChild = DO.nextSibling, DO.nextSibling ? DO.nextSibling.previousSibling = DO.previousSibling : OO.lastChild = DO.previousSibling, DO.previousSibling = null, DO.nextSibling = null, DO.parentElement = null, DO.parentNode = null, DO
    }
    var zH = (OO => (OO[OO.PLACEHOLDER = 0] = "PLACEHOLDER", OO[OO.ELEMENT_NODE = 1] = "ELEMENT_NODE", OO[OO.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", OO[OO.TEXT_NODE = 3] = "TEXT_NODE", OO[OO.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", OO[OO.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", OO[OO.ENTITY_NODE = 6] = "ENTITY_NODE", OO[OO.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", OO[OO.COMMENT_NODE = 8] = "COMMENT_NODE", OO[OO.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", OO[OO.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", OO[OO.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", OO))(zH || {});
    const EH = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      PH = {
        altglyph: "altGlyph",
        altglyphdef: "altGlyphDef",
        altglyphitem: "altGlyphItem",
        animatecolor: "animateColor",
        animatemotion: "animateMotion",
        animatetransform: "animateTransform",
        clippath: "clipPath",
        feblend: "feBlend",
        fecolormatrix: "feColorMatrix",
        fecomponenttransfer: "feComponentTransfer",
        fecomposite: "feComposite",
        feconvolvematrix: "feConvolveMatrix",
        fediffuselighting: "feDiffuseLighting",
        fedisplacementmap: "feDisplacementMap",
        fedistantlight: "feDistantLight",
        fedropshadow: "feDropShadow",
        feflood: "feFlood",
        fefunca: "feFuncA",
        fefuncb: "feFuncB",
        fefuncg: "feFuncG",
        fefuncr: "feFuncR",
        fegaussianblur: "feGaussianBlur",
        feimage: "feImage",
        femerge: "feMerge",
        femergenode: "feMergeNode",
        femorphology: "feMorphology",
        feoffset: "feOffset",
        fepointlight: "fePointLight",
        fespecularlighting: "feSpecularLighting",
        fespotlight: "feSpotLight",
        fetile: "feTile",
        feturbulence: "feTurbulence",
        foreignobject: "foreignObject",
        glyphref: "glyphRef",
        lineargradient: "linearGradient",
        radialgradient: "radialGradient"
      };
    let xH = null;

    function XH(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DO.mirror || DO.ownerDocument.mirror;
      OO = function(OO, DO, MO, TO) {
          var SO;
          MO.afterAppend && !xH && (xH = new WeakSet, setTimeout((() => {
            xH = null
          }), 0));
          if (!CH(OO, DO)) {
            const HO = wH(DO, MO.mirror, TO);
            null == (SO = OO.parentNode) || SO.replaceChild(HO, OO), OO = HO
          }
          switch (DO.RRNodeType) {
            case tS.Document:
              if (!ZH(OO, DO, MO.mirror, TO)) {
                const SO = TO.getMeta(DO);
                SO && (MO.mirror.removeNodeFromMap(OO), OO.close(), OO.open(), MO.mirror.add(OO, SO), null == xH || xH.add(OO))
              }
              break;
            case tS.Element: {
              const SO = OO,
                HO = DO;
              switch (HO.tagName) {
                case "IFRAME": {
                  const SO = OO.contentDocument;
                  if (!SO) break;
                  XH(SO, DO.contentDocument, MO, TO);
                  break
                }
              }
              HO.shadowRoot && (SO.shadowRoot || SO.attachShadow({
                  mode: "open"
                }), pH(SO.shadowRoot, HO.shadowRoot, MO, TO)),
                function(OO, DO, MO) {
                  const TO = OO.attributes,
                    SO = DO.attributes;
                  for (const IO in SO) {
                    const TO = SO[IO],
                      uO = MO.getMeta(DO);
                    if ((null == uO ? void 0 : uO.isSVG) && EH[IO]) OO.setAttributeNS(EH[IO], IO, TO);
                    else if ("CANVAS" === DO.tagName && "rr_dataURL" === IO) {
                      const DO = document.createElement("img");
                      DO.src = TO, DO.onload = () => {
                        const MO = OO.getContext("2d");
                        MO && MO.drawImage(DO, 0, 0, DO.width, DO.height)
                      }
                    } else {
                      if ("IFRAME" === DO.tagName && "srcdoc" === IO) continue;
                      try {
                        OO.setAttribute(IO, TO)
                      } catch (HO) {
                        console.warn(HO)
                      }
                    }
                  }
                  for (const {
                      name: IO
                    }
                    of Array.from(TO)) IO in SO || OO.removeAttribute(IO);
                  DO.scrollLeft && (OO.scrollLeft = DO.scrollLeft), DO.scrollTop && (OO.scrollTop = DO.scrollTop)
                }(SO, HO, TO);
              break
            }
          }
          return OO
        }(OO, DO, MO, TO), pH(OO, DO, MO, TO),
        function(OO, DO, MO) {
          var TO;
          switch (DO.RRNodeType) {
            case tS.Document: {
              const OO = DO.scrollData;
              OO && MO.applyScroll(OO, !0);
              break
            }
            case tS.Element: {
              const TO = OO,
                HO = DO;
              switch (HO.scrollData && MO.applyScroll(HO.scrollData, !0), HO.inputData && MO.applyInput(HO.inputData), HO.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const DO = OO,
                    MO = HO;
                  void 0 !== MO.paused && (MO.paused ? DO.pause() : DO.play()), void 0 !== MO.muted && (DO.muted = MO.muted), void 0 !== MO.volume && (DO.volume = MO.volume), void 0 !== MO.currentTime && (DO.currentTime = MO.currentTime), void 0 !== MO.playbackRate && (DO.playbackRate = MO.playbackRate), void 0 !== MO.loop && (DO.loop = MO.loop);
                  break
                }
                case "CANVAS": {
                  const SO = DO;
                  if (null !== SO.rr_dataURL) {
                    const OO = document.createElement("img");
                    OO.onload = () => {
                      const DO = TO.getContext("2d");
                      DO && DO.drawImage(OO, 0, 0, OO.width, OO.height)
                    }, OO.src = SO.rr_dataURL
                  }
                  SO.canvasMutations.forEach((DO => MO.applyCanvas(DO.event, DO.mutation, OO)));
                  break
                }
                case "STYLE": {
                  const OO = TO.sheet;
                  OO && DO.rules.forEach((DO => MO.applyStyleSheetMutation(DO, OO)));
                  break
                }
                case "DIALOG": {
                  const OO = TO,
                    DO = HO,
                    MO = OO.open,
                    IO = OO.matches("dialog:modal"),
                    uO = DO.open,
                    kO = DO.isModal,
                    aO = IO !== kO,
                    QO = MO !== uO;
                  if ((aO || MO && QO) && OO.close(), uO && (QO || aO)) try {
                    kO ? OO.showModal() : OO.show()
                  } catch (SO) {
                    console.warn(SO)
                  }
                  break
                }
              }
              break
            }
            case tS.Text:
            case tS.Comment:
            case tS.CDATA:
              OO.textContent !== DO.data && (OO.textContent = DO.data)
          }(null == xH ? void 0 : xH.has(OO)) && (xH.delete(OO), null == (TO = MO.afterAppend) || TO.call(MO, OO, MO.mirror.getId(OO)))
        }(OO, DO, MO)
    }

    function pH(OO, DO, MO, TO) {
      const SO = Array.from(OO.childNodes),
        HO = DO.childNodes;
      if (0 === SO.length && 0 === HO.length) return;
      let IO, uO, kO = 0,
        aO = SO.length - 1,
        QO = 0,
        LO = HO.length - 1,
        gO = SO[kO],
        zO = SO[aO],
        EO = HO[QO],
        PO = HO[LO];
      for (; kO <= aO && QO <= LO;)
        if (void 0 === gO) gO = SO[++kO];
        else if (void 0 === zO) zO = SO[--aO];
      else if (ZH(gO, EO, MO.mirror, TO)) gO = SO[++kO], EO = HO[++QO];
      else if (ZH(zO, PO, MO.mirror, TO)) zO = SO[--aO], PO = HO[--LO];
      else if (ZH(gO, PO, MO.mirror, TO)) {
        try {
          OO.insertBefore(gO, zO.nextSibling)
        } catch (pO) {
          console.warn(pO)
        }
        gO = SO[++kO], PO = HO[--LO]
      } else if (ZH(zO, EO, MO.mirror, TO)) {
        try {
          OO.insertBefore(zO, gO)
        } catch (pO) {
          console.warn(pO)
        }
        zO = SO[--aO], EO = HO[++QO]
      } else {
        if (!IO) {
          IO = {};
          for (let OO = kO; OO <= aO; OO++) {
            const DO = SO[OO];
            DO && MO.mirror.hasNode(DO) && (IO[MO.mirror.getId(DO)] = OO)
          }
        }
        uO = IO[TO.getId(EO)];
        const DO = SO[uO];
        if (void 0 !== uO && DO && ZH(DO, EO, MO.mirror, TO)) {
          try {
            OO.insertBefore(DO, gO)
          } catch (pO) {
            console.warn(pO)
          }
          SO[uO] = void 0
        } else {
          const DO = wH(EO, MO.mirror, TO);
          "#document" === OO.nodeName && gO && (DO.nodeType === DO.DOCUMENT_TYPE_NODE && gO.nodeType === gO.DOCUMENT_TYPE_NODE || DO.nodeType === DO.ELEMENT_NODE && gO.nodeType === gO.ELEMENT_NODE) && (OO.removeChild(gO), MO.mirror.removeNodeFromMap(gO), gO = SO[++kO]);
          try {
            OO.insertBefore(DO, gO || null)
          } catch (pO) {
            console.warn(pO)
          }
        }
        EO = HO[++QO]
      }
      if (kO > aO) {
        const DO = HO[LO + 1];
        let SO = null;
        for (DO && (SO = MO.mirror.fW(TO.getId(DO))); QO <= LO; ++QO) {
          const DO = wH(HO[QO], MO.mirror, TO);
          try {
            OO.insertBefore(DO, SO)
          } catch (pO) {
            console.warn(pO)
          }
        }
      } else if (QO > LO)
        for (; kO <= aO; kO++) {
          const DO = SO[kO];
          if (DO && DO.parentNode === OO) try {
            OO.removeChild(DO), MO.mirror.removeNodeFromMap(DO)
          } catch (pO) {
            console.warn(pO)
          }
        }
      let xO = OO.firstChild,
        XO = DO.firstChild;
      for (; null !== xO && null !== XO;) XH(xO, XO, MO, TO), xO = xO.nextSibling, XO = XO.nextSibling
    }

    function wH(OO, DO, MO) {
      const TO = MO.getId(OO),
        SO = MO.getMeta(OO);
      let HO = null;
      if (TO > -1 && (HO = DO.fW(TO)), null !== HO && CH(HO, OO)) return HO;
      switch (OO.RRNodeType) {
        case tS.Document:
          HO = new Document;
          break;
        case tS.DocumentType:
          HO = document.implementation.createDocumentType(OO.name, OO.publicId, OO.systemId);
          break;
        case tS.Element: {
          let DO = OO.tagName.toLowerCase();
          DO = PH[DO] || DO, HO = SO && "isSVG" in SO && (null == SO ? void 0 : SO.isSVG) ? document.createElementNS(EH.svg, DO) : document.createElement(OO.tagName);
          break
        }
        case tS.Text:
          HO = document.createTextNode(OO.data);
          break;
        case tS.Comment:
          HO = document.createComment(OO.data);
          break;
        case tS.CDATA:
          HO = document.createCDATASection(OO.data)
      }
      SO && DO.add(HO, {
        ...SO
      });
      try {
        null == xH || xH.add(HO)
      } catch (IO) {}
      return HO
    }

    function CH(OO, DO) {
      return OO.nodeType === DO.nodeType && (OO.nodeType !== OO.ELEMENT_NODE || OO.tagName.toUpperCase() === DO.tagName)
    }

    function ZH(OO, DO, MO, TO) {
      const SO = MO.getId(OO),
        HO = TO.getId(DO);
      return -1 !== SO && SO === HO && CH(OO, DO)
    }
    class KH extends DH {
      constructor(OO) {
        super(), IT(this, "UNSERIALIZED_STARTING_ID", -2), IT(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), IT(this, "mirror", new lH), IT(this, "scrollData", null), OO && (this.mirror = OO)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(OO, DO, MO) {
        return new KH
      }
      createDocumentType(OO, DO, MO) {
        const TO = new UH(OO, DO, MO);
        return TO.ownerDocument = this, TO
      }
      createElement(OO) {
        const DO = OO.toUpperCase();
        let MO;
        switch (DO) {
          case "AUDIO":
          case "VIDEO":
            MO = new AH(DO);
            break;
          case "IFRAME":
            MO = new yH(DO, this.mirror);
            break;
          case "CANVAS":
            MO = new jH(DO);
            break;
          case "STYLE":
            MO = new eH(DO);
            break;
          case "DIALOG":
            MO = new RH(DO);
            break;
          default:
            MO = new sH(DO)
        }
        return MO.ownerDocument = this, MO
      }
      createComment(OO) {
        const DO = new YH(OO);
        return DO.ownerDocument = this, DO
      }
      createCDATASection(OO) {
        const DO = new WH(OO);
        return DO.ownerDocument = this, DO
      }
      createTextNode(OO) {
        const DO = new iH(OO);
        return DO.ownerDocument = this, DO
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const UH = MH;
    class sH extends TH {
      constructor() {
        super(...arguments), IT(this, "inputData", null), IT(this, "scrollData", null)
      }
    }
    class AH extends SH {}
    class RH extends HH {}
    class jH extends sH {
      constructor() {
        super(...arguments), IT(this, "rr_dataURL", null), IT(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class eH extends sH {
      constructor() {
        super(...arguments), IT(this, "rules", [])
      }
    }
    class yH extends sH {
      constructor(OO, DO) {
        super(OO), IT(this, "contentDocument", new KH), this.contentDocument.mirror = DO
      }
    }
    const iH = IH,
      YH = uH,
      WH = kH;

    function fH(OO, DO, MO, TO) {
      let SO;
      switch (OO.nodeType) {
        case zH.DOCUMENT_NODE:
          TO && "IFRAME" === TO.nodeName ? SO = TO.contentDocument : (SO = DO, SO.compatMode = OO.compatMode);
          break;
        case zH.DOCUMENT_TYPE_NODE: {
          const MO = OO;
          SO = DO.createDocumentType(MO.name, MO.publicId, MO.systemId);
          break
        }
        case zH.ELEMENT_NODE: {
          const MO = OO,
            TO = (HO = MO) instanceof HTMLFormElement ? "FORM" : HO.tagName.toUpperCase();
          SO = DO.createElement(TO);
          const IO = SO;
          for (const {
              name: OO,
              value: DO
            }
            of Array.from(MO.attributes)) IO.attributes[OO] = DO;
          MO.scrollLeft && (IO.scrollLeft = MO.scrollLeft), MO.scrollTop && (IO.scrollTop = MO.scrollTop);
          break
        }
        case zH.TEXT_NODE:
          SO = DO.createTextNode(OO.textContent || "");
          break;
        case zH.CDATA_SECTION_NODE:
          SO = DO.createCDATASection(OO.data);
          break;
        case zH.COMMENT_NODE:
          SO = DO.createComment(OO.textContent || "");
          break;
        case zH.DOCUMENT_FRAGMENT_NODE:
          SO = TO.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var HO;
      let IO = MO.getMeta(OO);
      return DO instanceof KH && (IO || (IO = dH(SO, DO.unserializedId), MO.add(OO, IO)), DO.mirror.add(SO, {
        ...IO
      })), SO
    }

    function NH(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new aT,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new KH;
      return function OO(TO, SO) {
        const HO = fH(TO, MO, DO, SO);
        if (null !== HO)
          if ("IFRAME" !== (null == SO ? void 0 : SO.nodeName) && TO.nodeType !== zH.DOCUMENT_FRAGMENT_NODE && (null == SO || SO.appendChild(HO), HO.parentNode = SO, HO.parentElement = SO), "IFRAME" === TO.nodeName) {
            const DO = TO.contentDocument;
            DO && OO(DO, HO)
          } else TO.nodeType !== zH.DOCUMENT_NODE && TO.nodeType !== zH.ELEMENT_NODE && TO.nodeType !== zH.DOCUMENT_FRAGMENT_NODE || (TO.nodeType === zH.ELEMENT_NODE && TO.shadowRoot && OO(TO.shadowRoot, HO), TO.childNodes.forEach((DO => OO(DO, HO))))
      }(OO, null), MO
    }
    class lH {
      constructor() {
        IT(this, "idNodeMap", new Map), IT(this, "nodeMetaMap", new WeakMap)
      }
      getId(OO) {
        var DO;
        if (!OO) return -1;
        return (null == (DO = this.getMeta(OO)) ? void 0 : DO.id) ?? -1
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
        this.idNodeMap.delete(DO), OO.childNodes && OO.childNodes.forEach((OO => this.removeNodeFromMap(OO)))
      }
      has(OO) {
        return this.idNodeMap.has(OO)
      }
      hasNode(OO) {
        return this.nodeMetaMap.has(OO)
      }
      add(OO, DO) {
        const MO = DO.id;
        this.idNodeMap.set(MO, OO), this.nodeMetaMap.set(OO, DO)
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
    }

    function dH(OO, DO) {
      switch (OO.RRNodeType) {
        case tS.Document:
          return {
            id: DO, type: OO.RRNodeType, childNodes: []
          };
        case tS.DocumentType: {
          const MO = OO;
          return {
            id: DO,
            type: OO.RRNodeType,
            name: MO.name,
            publicId: MO.publicId,
            systemId: MO.systemId
          }
        }
        case tS.Element:
          return {
            id: DO, type: OO.RRNodeType, tagName: OO.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case tS.Text:
        case tS.Comment:
          return {
            id: DO, type: OO.RRNodeType, textContent: OO.textContent || ""
          };
        case tS.CDATA:
          return {
            id: DO, type: OO.RRNodeType, textContent: ""
          }
      }
    }
    const qH = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      hH = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      rH = {},
      cH = {};

    function JH(OO) {
      if (rH[OO]) return rH[OO];
      const DO = globalThis[OO],
        MO = DO.prototype,
        TO = OO in qH ? qH[OO] : void 0,
        SO = Boolean(TO && TO.every((OO => {
          var DO, TO;
          return Boolean(null == (TO = null == (DO = Object.getOwnPropertyDescriptor(MO, OO)) ? void 0 : DO.get) ? void 0 : TO.toString().includes("[native code]"))
        }))),
        HO = OO in hH ? hH[OO] : void 0,
        IO = Boolean(HO && HO.every((OO => {
          var DO;
          return "function" === typeof MO[OO] && (null == (DO = MO[OO]) ? void 0 : DO.toString().includes("[native code]"))
        })));
      if (SO && IO && !globalThis.Zone) return rH[OO] = DO.prototype, DO.prototype;
      try {
        const TO = document.createElement("iframe");
        TO.style.display = "none", document.body.appendChild(TO);
        const SO = TO.contentWindow;
        if (!SO) return DO.prototype;
        const HO = SO[OO].prototype;
        if (!HO) return TO.remove(), MO;
        const IO = navigator.userAgent;
        return IO.includes("Safari") && !IO.includes("Chrome") ? (TO.classList.add("rr-block"), TO.setAttribute("__rrwebUntaintedMutationObserver", ""), cH[OO] = () => TO.remove()) : TO.remove(), rH[OO] = HO
      } catch {
        return MO
      }
    }
    const BH = {};

    function mH(OO, DO, MO) {
      var TO, SO;
      const HO = null == (TO = BH[OO]) ? void 0 : TO[MO];
      if (HO) return HO.call(DO);
      const IO = JH(OO),
        uO = null == (SO = Object.getOwnPropertyDescriptor(IO, MO)) ? void 0 : SO.get;
      return uO ? ((BH[OO] || (BH[OO] = {}))[MO] = uO, uO.call(DO)) : DO[MO]
    }
    const FH = {};

    function tH(OO, DO, MO) {
      const TO = `${OO}.${String(MO)}`;
      if (FH[TO]) return FH[TO].bind(DO);
      const SO = JH(OO)[MO];
      return "function" !== typeof SO ? DO[MO] : (FH[TO] = SO, SO.bind(DO))
    }

    function oH() {
      return [JH("MutationObserver").constructor, cH.MutationObserver ?? (() => {})]
    }
    let vH = Date.now;

    function VH(OO, DO, MO) {
      try {
        if (!(DO in OO)) return () => {};
        const TO = OO[DO],
          SO = MO(TO);
        return "function" === typeof SO && (SO.prototype = SO.prototype || {}, Object.defineProperties(SO, {
          __rrweb_original__: {
            enumerable: !1,
            value: TO
          }
        })), OO[DO] = SO, () => {
          OO[DO] = TO
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (vH = () => (new Date).getTime());
    const bH = {
      ownerDocument: function(OO) {
        return mH("Node", OO, "ownerDocument")
      },
      childNodes: function(OO) {
        return mH("Node", OO, "childNodes")
      },
      parentNode: function(OO) {
        return mH("Node", OO, "parentNode")
      },
      parentElement: function(OO) {
        return mH("Node", OO, "parentElement")
      },
      textContent: function(OO) {
        return mH("Node", OO, "textContent")
      },
      firstChild: function(OO) {
        return mH("Node", OO, "firstChild")
      },
      lastChild: function(OO) {
        return mH("Node", OO, "lastChild")
      },
      nextSibling: function(OO) {
        return mH("Node", OO, "nextSibling")
      },
      previousSibling: function(OO) {
        return mH("Node", OO, "previousSibling")
      },
      contains: function(OO, DO) {
        return tH("Node", OO, "contains")(DO)
      },
      getRootNode: function(OO) {
        return tH("Node", OO, "getRootNode")()
      },
      host: function(OO) {
        return OO && "host" in OO ? mH("ShadowRoot", OO, "host") : null
      },
      styleSheets: function(OO) {
        return OO.styleSheets
      },
      shadowRoot: function(OO) {
        return OO && "shadowRoot" in OO ? mH("Element", OO, "shadowRoot") : null
      },
      querySelector: function(OO, DO) {
        return mH("Element", OO, "querySelector")(DO)
      },
      querySelectorAll: function(OO, DO) {
        return mH("Element", OO, "querySelectorAll")(DO)
      },
      nowTimestamp: vH,
      mutationObserverCtor: oH,
      patch: VH
    };

    function GH(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const TO = {
        capture: !0,
        passive: !0
      };
      return MO.addEventListener(OO, DO, TO), () => MO.removeEventListener(OO, DO, TO)
    }
    const nH = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let OI = {
      map: {},
      getId: () => (console.error(nH), -1),
      fW: () => (console.error(nH), null),
      removeNodeFromMap() {
        console.error(nH)
      },
      has: () => (console.error(nH), !1),
      reset() {
        console.error(nH)
      }
    };

    function DI(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        TO = null,
        SO = 0;
      return function() {
        for (var HO = arguments.length, IO = new Array(HO), uO = 0; uO < HO; uO++) IO[uO] = arguments[uO];
        const kO = Date.now();
        SO || !1 !== MO.leading || (SO = kO);
        const aO = DO - (kO - SO),
          QO = this;
        aO <= 0 || aO > DO ? (TO && (clearTimeout(TO), TO = null), SO = kO, OO.apply(QO, IO)) : TO || !1 === MO.trailing || (TO = setTimeout((() => {
          SO = !1 === MO.leading ? 0 : Date.now(), TO = null, OO.apply(QO, IO)
        }), aO))
      }
    }

    function MI(OO, DO, MO, TO) {
      let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const HO = SO.Object.getOwnPropertyDescriptor(OO, DO);
      return SO.Object.defineProperty(OO, DO, TO ? MO : {
        set(OO) {
          setTimeout((() => {
            MO.set.call(this, OO)
          }), 0), HO && HO.set && HO.set.call(this, OO)
        }
      }), () => MI(OO, DO, HO || {}, !0)
    }

    function TI(OO) {
      var DO, MO, TO, SO;
      const HO = OO.document;
      return {
        left: HO.scrollingElement ? HO.scrollingElement.scrollLeft : void 0 !== OO.pageXOffset ? OO.pageXOffset : HO.documentElement.scrollLeft || (null == HO ? void 0 : HO.body) && (null == (DO = bH.parentElement(HO.body)) ? void 0 : DO.scrollLeft) || (null == (MO = null == HO ? void 0 : HO.body) ? void 0 : MO.scrollLeft) || 0,
        top: HO.scrollingElement ? HO.scrollingElement.scrollTop : void 0 !== OO.pageYOffset ? OO.pageYOffset : (null == HO ? void 0 : HO.documentElement.scrollTop) || (null == HO ? void 0 : HO.body) && (null == (TO = bH.parentElement(HO.body)) ? void 0 : TO.scrollTop) || (null == (SO = null == HO ? void 0 : HO.body) ? void 0 : SO.scrollTop) || 0
      }
    }

    function SI() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function HI() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function II(OO) {
      if (!OO) return null;
      return OO.nodeType === OO.ELEMENT_NODE ? OO : bH.parentElement(OO)
    }

    function uI(OO, DO, MO, TO) {
      if (!OO) return !1;
      const SO = II(OO);
      if (!SO) return !1;
      try {
        if ("string" === typeof DO) {
          if (SO.classList.contains(DO)) return !0;
          if (TO && null !== SO.closest("." + DO)) return !0
        } else if (TD(SO, DO, TO)) return !0
      } catch (HO) {}
      if (MO) {
        if (SO.matches(MO)) return !0;
        if (TO && null !== SO.closest(MO)) return !0
      }
      return !1
    }

    function kI(OO, DO) {
      return -1 !== DO.getId(OO)
    }

    function aI(OO, DO, MO) {
      return !("TITLE" !== OO.tagName || !MO.headTitleMutations) || -2 === DO.getId(OO)
    }

    function QI(OO, DO) {
      if (ZO(OO)) return !1;
      const MO = DO.getId(OO);
      if (!DO.has(MO)) return !0;
      const TO = bH.parentNode(OO);
      return (!TO || TO.nodeType !== OO.DOCUMENT_NODE) && (!TO || QI(TO, DO))
    }

    function LI(OO) {
      return Boolean(OO.changedTouches)
    }

    function gI() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in OO && !OO.NodeList.prototype.forEach && (OO.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in OO && !OO.DOMTokenList.prototype.forEach && (OO.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function zI(OO) {
      const DO = {},
        MO = (OO, MO) => {
          const TO = {
            value: OO,
            parent: MO,
            children: []
          };
          return DO[OO.node.id] = TO, TO
        },
        TO = [];
      for (const SO of OO) {
        const {
          nextId: OO,
          parentId: HO
        } = SO;
        if (OO && OO in DO) {
          const HO = DO[OO];
          if (HO.parent) {
            const OO = HO.parent.children.indexOf(HO);
            HO.parent.children.splice(OO, 0, MO(SO, HO.parent))
          } else {
            const OO = TO.indexOf(HO);
            TO.splice(OO, 0, MO(SO, null))
          }
        } else if (HO in DO) {
          const OO = DO[HO];
          OO.children.push(MO(SO, OO))
        } else TO.push(MO(SO, null))
      }
      return TO
    }

    function EI(OO, DO) {
      DO(OO.value);
      for (let MO = OO.children.length - 1; MO >= 0; MO--) EI(OO.children[MO], DO)
    }

    function PI(OO, DO) {
      return Boolean("IFRAME" === OO.nodeName && DO.getMeta(OO))
    }

    function xI(OO, DO) {
      return Boolean("LINK" === OO.nodeName && OO.nodeType === OO.ELEMENT_NODE && OO.getAttribute && "stylesheet" === OO.getAttribute("rel") && DO.getMeta(OO))
    }

    function XI(OO, DO) {
      var MO, TO;
      const SO = null == (TO = null == (MO = OO.ownerDocument) ? void 0 : MO.defaultView) ? void 0 : TO.frameElement;
      if (!SO || SO === DO) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const HO = SO.getBoundingClientRect(),
        IO = XI(SO, DO),
        uO = HO.height / SO.clientHeight;
      return {
        x: HO.x * IO.relativeScale + IO.x,
        y: HO.y * IO.relativeScale + IO.y,
        relativeScale: uO,
        absoluteScale: IO.absoluteScale * uO
      }
    }

    function pI(OO) {
      return !!OO && (OO instanceof OH && "shadowRoot" in OO ? Boolean(OO.shadowRoot) : Boolean(bH.shadowRoot(OO)))
    }

    function wI(OO, DO) {
      const MO = null == OO ? void 0 : OO[DO[0]];
      return MO ? 1 === DO.length ? MO : wI(MO.cssRules, DO.slice(1)) : null
    }

    function CI(OO) {
      const DO = [...OO],
        MO = DO.pop();
      return {
        positions: DO,
        index: MO
      }
    }

    function ZI(OO) {
      const DO = new Set,
        MO = [];
      for (let TO = OO.length; TO--;) {
        const SO = OO[TO];
        DO.has(SO.id) || (MO.push(SO), DO.add(SO.id))
      }
      return MO
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (OI = new Proxy(OI, {
      get: (OO, DO, MO) => ("map" === DO && console.error(nH), Reflect.get(OO, DO, MO))
    }));
    class KI {
      constructor() {
        HO(this, "id", 1), HO(this, "styleIDMap", new WeakMap), HO(this, "idStyleMap", new Map)
      }
      getId(OO) {
        return this.styleIDMap.get(OO) ?? -1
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
    }

    function UI(OO) {
      var DO;
      let MO = null;
      return "getRootNode" in OO && (null == (DO = bH.getRootNode(OO)) ? void 0 : DO.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && bH.host(bH.getRootNode(OO)) && (MO = bH.host(bH.getRootNode(OO))), MO
    }

    function sI(OO) {
      let DO, MO = OO;
      for (; DO = UI(MO);) MO = DO;
      return MO
    }

    function AI(OO) {
      const DO = bH.ownerDocument(OO);
      if (!DO) return !1;
      const MO = sI(OO);
      return bH.contains(DO, MO)
    }

    function RI(OO) {
      const DO = bH.ownerDocument(OO);
      return !!DO && (bH.contains(DO, OO) || AI(OO))
    }
    Symbol.toStringTag;
    var jI = (OO => (OO[OO.DomContentLoaded = 0] = "DomContentLoaded", OO[OO.Load = 1] = "Load", OO[OO.FullSnapshot = 2] = "FullSnapshot", OO[OO.IncrementalSnapshot = 3] = "IncrementalSnapshot", OO[OO.Meta = 4] = "Meta", OO[OO.Custom = 5] = "Custom", OO[OO.Plugin = 6] = "Plugin", OO[OO.Asset = 7] = "Asset", OO))(jI || {}),
      eI = (OO => (OO[OO.Mutation = 0] = "Mutation", OO[OO.MouseMove = 1] = "MouseMove", OO[OO.MouseInteraction = 2] = "MouseInteraction", OO[OO.Scroll = 3] = "Scroll", OO[OO.ViewportResize = 4] = "ViewportResize", OO[OO.Input = 5] = "Input", OO[OO.TouchMove = 6] = "TouchMove", OO[OO.MediaInteraction = 7] = "MediaInteraction", OO[OO.StyleSheetRule = 8] = "StyleSheetRule", OO[OO.CanvasMutation = 9] = "CanvasMutation", OO[OO.Font = 10] = "Font", OO[OO.Log = 11] = "Log", OO[OO.Drag = 12] = "Drag", OO[OO.StyleDeclaration = 13] = "StyleDeclaration", OO[OO.Selection = 14] = "Selection", OO[OO.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", OO[OO.CustomElement = 16] = "CustomElement", OO))(eI || {}),
      yI = (OO => (OO[OO.MouseUp = 0] = "MouseUp", OO[OO.MouseDown = 1] = "MouseDown", OO[OO.Click = 2] = "Click", OO[OO.ContextMenu = 3] = "ContextMenu", OO[OO.DblClick = 4] = "DblClick", OO[OO.Focus = 5] = "Focus", OO[OO.Blur = 6] = "Blur", OO[OO.TouchStart = 7] = "TouchStart", OO[OO.TouchMove_Departed = 8] = "TouchMove_Departed", OO[OO.TouchEnd = 9] = "TouchEnd", OO[OO.TouchCancel = 10] = "TouchCancel", OO))(yI || {}),
      iI = (OO => (OO[OO.Mouse = 0] = "Mouse", OO[OO.Pen = 1] = "Pen", OO[OO.Touch = 2] = "Touch", OO))(iI || {}),
      YI = (OO => (OO[OO["2D"] = 0] = "2D", OO[OO.WebGL = 1] = "WebGL", OO[OO.WebGL2 = 2] = "WebGL2", OO))(YI || {}),
      WI = (OO => (OO[OO.Play = 0] = "Play", OO[OO.Pause = 1] = "Pause", OO[OO.Seeked = 2] = "Seeked", OO[OO.VolumeChange = 3] = "VolumeChange", OO[OO.RateChange = 4] = "RateChange", OO))(WI || {}),
      fI = (OO => (OO.Start = "start", OO.Pause = "pause", OO.Resume = "resume", OO.Resize = "resize", OO.Finish = "finish", OO.FullsnapshotRebuilded = "fullsnapshot-rebuilded", OO.LoadStylesheetStart = "load-stylesheet-start", OO.LoadStylesheetEnd = "load-stylesheet-end", OO.SkipStart = "skip-start", OO.SkipEnd = "skip-end", OO.MouseInteraction = "mouse-interaction", OO.EventCast = "event-cast", OO.CustomEvent = "custom-event", OO.Flush = "flush", OO.StateChange = "state-change", OO.PlayBack = "play-back", OO.Destroy = "destroy", OO))(fI || {}),
      NI = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(NI || {});
    const lI = (OO, DO) => `${OO}@${DO}`;
    class dI {
      constructor() {
        HO(this, "frozen", !1), HO(this, "locked", !1), HO(this, "texts", []), HO(this, "attributes", []), HO(this, "attributeMap", new WeakMap), HO(this, "removes", []), HO(this, "mapRemoves", []), HO(this, "movedMap", {}), HO(this, "addedSet", new Set), HO(this, "movedSet", new Set), HO(this, "droppedSet", new Set), HO(this, "removesSubTreeCache", new Set), HO(this, "mutationCb"), HO(this, "blockClass"), HO(this, "blockSelector"), HO(this, "maskTextClass"), HO(this, "maskTextSelector"), HO(this, "inlineStylesheet"), HO(this, "maskInputOptions"), HO(this, "maskTextFn"), HO(this, "maskInputFn"), HO(this, "keepIframeSrcFn"), HO(this, "recordCanvas"), HO(this, "inlineImages"), HO(this, "slimDOMOptions"), HO(this, "dataURLOptions"), HO(this, "doc"), HO(this, "mirror"), HO(this, "iframeManager"), HO(this, "stylesheetManager"), HO(this, "shadowDomManager"), HO(this, "canvasManager"), HO(this, "processedNodeManager"), HO(this, "unattachedDoc"), HO(this, "processMutations", (OO => {
          OO.forEach(this.processMutation), this.emit()
        })), HO(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const OO = [],
            DO = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const LO of this.movedSet) {
            const OO = bH.parentNode(LO);
            this.removesSubTreeCache.has(OO) && !this.movedSet.has(OO) || this.addedSet.add(LO)
          }
          let MO = null,
            TO = null,
            SO = -1,
            HO = null,
            IO = !1;
          const uO = new Set,
            kO = this.addedSet.values();
          let aO = kO.next();
          for (; this.addedSet.size;) {
            if (null !== MO && this.addedSet.has(bH.previousSibling(MO))) HO = MO, MO = bH.previousSibling(MO);
            else {
              for (this.addedSet.has(aO.value) || (aO = kO.next()), MO = aO.value; TO = bH.parentNode(MO), this.addedSet.has(TO);) MO = TO;
              if (uO.has(TO)) TO = null;
              else if (TO) {
                if (RI(TO) ? (IO = hI(this.droppedSet, TO) || this.removesSubTreeCache.has(TO), IO && hI(this.movedSet, MO) && (IO = !1)) : IO = !0, this.addedSet.has(bH.lastChild(TO))) MO = bH.lastChild(TO), HO = null;
                else
                  for (; HO = bH.nextSibling(MO), this.addedSet.has(HO);) MO = HO;
                if (SO = ZO(TO) ? this.mirror.getId(UI(MO)) : this.mirror.getId(TO), -1 === SO && TO.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const OO = bH.host(TO);
                  SO = this.mirror.getId(OO)
                }
              }
            }
            if (this.addedSet.delete(MO), !TO || -1 === SO) {
              uO.add(MO);
              continue
            }
            if (IO) {
              this.droppedSet.add(MO);
              continue
            }
            let QO = !1;
            if (MO.nodeType === Node.TEXT_NODE) {
              const OO = TO.tagName;
              if ("TEXTAREA" === OO) continue;
              "STYLE" === OO && DO.has(SO) && (QO = !0)
            }
            let LO = HO ? this.mirror.getId(HO) : null;
            for (; - 2 === LO;) HO = HO && bH.nextSibling(HO), LO = HO && this.mirror.getId(HO);
            if (-1 === LO) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", HO), MO = null;
              continue
            }
            const gO = kD(MO, {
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
              slimDOMOptions: this.slimDOMOptions,
              dataURLOptions: this.dataURLOptions,
              recordCanvas: this.recordCanvas,
              inlineImages: this.inlineImages,
              onSerialize: OO => {
                PI(OO, this.mirror) && this.iframeManager.addIframe(OO), xI(OO, this.mirror) && this.stylesheetManager.trackLinkElement(OO), pI(MO) && this.shadowDomManager.addShadowRoot(bH.shadowRoot(MO), this.doc)
              },
              onIframeLoad: (OO, DO) => {
                this.iframeManager.attachIframe(OO, DO), this.shadowDomManager.observeAttachShadow(OO)
              },
              onStylesheetLoad: (OO, DO) => {
                this.stylesheetManager.attachLinkElement(OO, DO)
              },
              cssCaptured: QO
            });
            gO && (OO.push({
              parentId: SO,
              nextId: LO,
              node: gO
            }), DO.add(gO.id))
          }
          const QO = {
            texts: this.texts.map((OO => {
              const DO = OO.node,
                MO = bH.parentNode(DO);
              return MO && "TEXTAREA" === MO.tagName && this.genTextAreaValueMutation(MO), {
                id: this.mirror.getId(DO),
                value: OO.value
              }
            })).filter((OO => !DO.has(OO.id))).filter((OO => this.mirror.has(OO.id))),
            attributes: this.attributes.map((OO => {
              const {
                attributes: DO
              } = OO;
              if ("string" === typeof DO.style) {
                const MO = JSON.stringify(OO.styleDiff),
                  TO = JSON.stringify(OO._unchangedStyles);
                MO.length < DO.style.length && (MO + TO).split("var(").length === DO.style.split("var(").length && (DO.style = OO.styleDiff)
              }
              return {
                id: this.mirror.getId(OO.node),
                attributes: DO
              }
            })).filter((OO => !DO.has(OO.id))).filter((OO => this.mirror.has(OO.id))),
            removes: this.removes,
            adds: OO
          };
          (QO.texts.length || QO.attributes.length || QO.removes.length || QO.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(QO))
        })), HO(this, "genTextAreaValueMutation", (OO => {
          let DO = this.attributeMap.get(OO);
          DO || (DO = {
            node: OO,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(DO), this.attributeMap.set(OO, DO));
          const MO = Array.from(bH.childNodes(OO), (OO => bH.textContent(OO) || "")).join("");
          DO.attributes.value = jO({
            element: OO,
            maskInputOptions: this.maskInputOptions,
            tagName: OO.tagName,
            type: iO(OO),
            value: MO,
            maskInputFn: this.maskInputFn
          })
        })), HO(this, "processMutation", (OO => {
          if (!aI(OO.target, this.mirror, this.slimDOMOptions)) switch (OO.type) {
            case "characterData": {
              const DO = bH.textContent(OO.target);
              uI(OO.target, this.blockClass, this.blockSelector, !1) || DO === OO.oldValue || this.texts.push({
                value: SD(OO.target, this.maskTextClass, this.maskTextSelector, !0) && DO ? this.maskTextFn ? this.maskTextFn(DO, II(OO.target)) : DO.replace(/[\S]/g, "*") : DO,
                node: OO.target
              });
              break
            }
            case "attributes": {
              const MO = OO.target,
                TO = eO(MO.tagName);
              let SO = OO.attributeName,
                HO = OO.target.getAttribute(SO);
              if ("value" === SO) {
                const OO = iO(MO);
                HO = jO({
                  element: MO,
                  maskInputOptions: this.maskInputOptions,
                  tagName: MO.tagName,
                  type: OO,
                  value: HO,
                  maskInputFn: this.maskInputFn
                })
              }
              if (uI(OO.target, this.blockClass, this.blockSelector, !1) || HO === OO.oldValue) return;
              let IO = this.attributeMap.get(OO.target);
              if ("iframe" === TO && "src" === SO && !this.keepIframeSrcFn(HO)) {
                if (MO.contentDocument) return;
                SO = "rr_src"
              }
              if (IO || (IO = {
                  node: OO.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(IO), this.attributeMap.set(OO.target, IO)), "type" === SO && "input" === TO && "password" === (OO.oldValue || "").toLowerCase() && MO.setAttribute("data-rr-is-password", "true"), !MD(TO, SO))
                if (IO.attributes[SO] = DD(this.doc, TO, eO(SO), HO), "style" === SO) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (DO) {
                    this.unattachedDoc = this.doc
                  }
                  const TO = this.unattachedDoc.createElement("span");
                  OO.oldValue && TO.setAttribute("style", OO.oldValue);
                  for (const OO of Array.from(MO.style)) {
                    const DO = MO.style.getPropertyValue(OO),
                      SO = MO.style.getPropertyPriority(OO);
                    DO !== TO.style.getPropertyValue(OO) || SO !== TO.style.getPropertyPriority(OO) ? IO.styleDiff[OO] = "" === SO ? DO : [DO, SO] : IO._unchangedStyles[OO] = [DO, SO]
                  }
                  for (const OO of Array.from(TO.style)) "" === MO.style.getPropertyValue(OO) && (IO.styleDiff[OO] = !1)
                } else "open" === SO && "DIALOG" === MO.tagName && (MO.matches("dialog:modal") ? IO.attributes.rr_open_mode = "modal" : IO.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (uI(OO.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === OO.target.tagName) return void this.genTextAreaValueMutation(OO.target);
              OO.addedNodes.forEach((DO => this.genAdds(DO, OO.target))), OO.removedNodes.forEach((DO => {
                const MO = this.mirror.getId(DO),
                  TO = ZO(OO.target) ? this.mirror.getId(bH.host(OO.target)) : this.mirror.getId(OO.target);
                uI(OO.target, this.blockClass, this.blockSelector, !1) || aI(DO, this.mirror, this.slimDOMOptions) || !kI(DO, this.mirror) || (this.addedSet.has(DO) ? (qI(this.addedSet, DO), this.droppedSet.add(DO)) : this.addedSet.has(OO.target) && -1 === MO || QI(OO.target, this.mirror) || (this.movedSet.has(DO) && this.movedMap[lI(MO, TO)] ? qI(this.movedSet, DO) : (this.removes.push({
                  parentId: TO,
                  id: MO,
                  isShadow: !(!ZO(OO.target) || !KO(OO.target)) || void 0
                }), function(OO, DO) {
                  const MO = [OO];
                  for (; MO.length;) {
                    const OO = MO.pop();
                    DO.has(OO) || (DO.add(OO), bH.childNodes(OO).forEach((OO => MO.push(OO))))
                  }
                }(DO, this.removesSubTreeCache))), this.mapRemoves.push(DO))
              }))
          }
        })), HO(this, "genAdds", ((OO, DO) => {
          if (!this.processedNodeManager.inOtherBuffer(OO, this) && !this.addedSet.has(OO) && !this.movedSet.has(OO)) {
            if (this.mirror.hasNode(OO)) {
              if (aI(OO, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(OO);
              let MO = null;
              DO && this.mirror.hasNode(DO) && (MO = this.mirror.getId(DO)), MO && -1 !== MO && (this.movedMap[lI(this.mirror.getId(OO), MO)] = !0)
            } else this.addedSet.add(OO), this.droppedSet.delete(OO);
            uI(OO, this.blockClass, this.blockSelector, !1) || (bH.childNodes(OO).forEach((OO => this.genAdds(OO))), pI(OO) && bH.childNodes(bH.shadowRoot(OO)).forEach((DO => {
              this.processedNodeManager.add(DO, this), this.genAdds(DO, OO)
            })))
          }
        }))
      }
      init(OO) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((DO => {
          this[DO] = OO[DO]
        }))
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
        this.shadowDomManager.reset(), this.canvasManager.reset()
      }
    }

    function qI(OO, DO) {
      OO.delete(DO), bH.childNodes(DO).forEach((DO => qI(OO, DO)))
    }

    function hI(OO, DO) {
      return 0 !== OO.size && rI(OO, DO)
    }

    function rI(OO, DO) {
      if (OO.has(DO)) return !0;
      const MO = bH.parentNode(DO);
      return !!MO && rI(OO, MO)
    }
    let cI;
    const JI = OO => {
        if (!cI) return OO;
        return function() {
          try {
            return OO(...arguments)
          } catch (DO) {
            if (cI && !0 === cI(DO)) return;
            throw DO
          }
        }
      },
      BI = [];

    function mI(OO) {
      try {
        if ("composedPath" in OO) {
          const DO = OO.composedPath();
          if (DO.length) return DO[0]
        } else if ("path" in OO && OO.path.length) return OO.path[0]
      } catch {}
      return OO && OO.target
    }

    function FI(OO, DO) {
      const MO = new dI;
      BI.push(MO), MO.init(OO);
      const [TO, SO] = oH(), HO = new TO(JI(MO.processMutations.bind(MO)));
      return HO.observe(DO, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [HO, SO]
    }

    function tI(OO) {
      let {
        mouseInteractionCb: DO,
        doc: MO,
        mirror: TO,
        blockClass: SO,
        blockSelector: HO,
        sampling: IO
      } = OO;
      if (!1 === IO.mouseInteraction) return () => {};
      const uO = !0 === IO.mouseInteraction || void 0 === IO.mouseInteraction ? {} : IO.mouseInteraction,
        kO = [];
      let aO = null;
      return Object.keys(yI).filter((OO => Number.isNaN(Number(OO)) && !OO.endsWith("_Departed") && !1 !== uO[OO])).forEach((OO => {
        let IO = eO(OO);
        const uO = (OO => MO => {
          const IO = mI(MO);
          if (uI(IO, SO, HO, !0)) return;
          let uO = null,
            kO = OO;
          if ("pointerType" in MO) {
            switch (MO.pointerType) {
              case "mouse":
                uO = iI.Mouse;
                break;
              case "touch":
                uO = iI.Touch;
                break;
              case "pen":
                uO = iI.Pen
            }
            uO === iI.Touch ? yI[OO] === yI.MouseDown ? kO = "TouchStart" : yI[OO] === yI.MouseUp && (kO = "TouchEnd") : iI.Pen
          } else LI(MO) && (uO = iI.Touch);
          null !== uO ? (aO = uO, (kO.startsWith("Touch") && uO === iI.Touch || kO.startsWith("Mouse") && uO === iI.Mouse) && (uO = null)) : yI[OO] === yI.Click && (uO = aO, aO = null);
          const QO = LI(MO) ? MO.changedTouches[0] : MO;
          if (!QO) return;
          const LO = TO.getId(IO),
            {
              clientX: gO,
              clientY: zO
            } = QO;
          JI(DO)({
            type: yI[kO],
            id: LO,
            x: gO,
            y: zO,
            ...null !== uO && {
              pointerType: uO
            }
          })
        })(OO);
        if (window.PointerEvent) switch (yI[OO]) {
          case yI.MouseDown:
          case yI.MouseUp:
            IO = IO.replace("mouse", "pointer");
            break;
          case yI.TouchStart:
          case yI.TouchEnd:
            return
        }
        kO.push(GH(IO, uO, MO))
      })), JI((() => {
        kO.forEach((OO => OO()))
      }))
    }

    function oI(OO) {
      let {
        scrollCb: DO,
        doc: MO,
        mirror: TO,
        blockClass: SO,
        blockSelector: HO,
        sampling: IO
      } = OO;
      const uO = JI(DI(JI((OO => {
        const IO = mI(OO);
        if (!IO || uI(IO, SO, HO, !0)) return;
        const uO = TO.getId(IO);
        if (IO === MO && MO.defaultView) {
          const OO = TI(MO.defaultView);
          DO({
            id: uO,
            x: OO.left,
            y: OO.top
          })
        } else DO({
          id: uO,
          x: IO.scrollLeft,
          y: IO.scrollTop
        })
      })), IO.scroll || 100));
      return GH("scroll", uO, MO)
    }
    const vI = ["INPUT", "TEXTAREA", "SELECT"],
      VI = new WeakMap;

    function bI(OO) {
      return function OO(DO, MO) {
        if (Du("CSSGroupingRule") && DO.parentRule instanceof CSSGroupingRule || Du("CSSMediaRule") && DO.parentRule instanceof CSSMediaRule || Du("CSSSupportsRule") && DO.parentRule instanceof CSSSupportsRule || Du("CSSConditionRule") && DO.parentRule instanceof CSSConditionRule) {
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

    function GI(OO, DO, MO) {
      let TO, SO;
      return OO ? (OO.ownerNode ? TO = DO.getId(OO.ownerNode) : SO = MO.getId(OO), {
        styleId: SO,
        id: TO
      }) : {}
    }

    function nI(OO, DO) {
      let {
        mirror: MO,
        stylesheetManager: TO
      } = OO;
      var SO, HO, IO;
      let uO = null;
      uO = "#document" === DO.nodeName ? MO.getId(DO) : MO.getId(bH.host(DO));
      const kO = "#document" === DO.nodeName ? null == (SO = DO.defaultView) ? void 0 : SO.Document : null == (IO = null == (HO = DO.ownerDocument) ? void 0 : HO.defaultView) ? void 0 : IO.ShadowRoot,
        aO = (null == kO ? void 0 : kO.prototype) ? Object.getOwnPropertyDescriptor(null == kO ? void 0 : kO.prototype, "adoptedStyleSheets") : void 0;
      return null !== uO && -1 !== uO && kO && aO ? (Object.defineProperty(DO, "adoptedStyleSheets", {
        configurable: aO.configurable,
        enumerable: aO.enumerable,
        get() {
          var OO;
          return null == (OO = aO.get) ? void 0 : OO.call(this)
        },
        set(OO) {
          var DO;
          const MO = null == (DO = aO.set) ? void 0 : DO.call(this, OO);
          if (null !== uO && -1 !== uO) try {
            TO.adoptStyleSheets(OO, uO)
          } catch (SO) {}
          return MO
        }
      }), JI((() => {
        Object.defineProperty(DO, "adoptedStyleSheets", {
          configurable: aO.configurable,
          enumerable: aO.enumerable,
          get: aO.get,
          set: aO.set
        })
      }))) : () => {}
    }

    function Ou(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const MO = OO.doc.defaultView;
      if (!MO) return () => {};
      let TO;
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
      let SO = () => {};
      OO.recordDOM && ([TO, SO] = FI(OO, OO.doc));
      const HO = function(OO) {
          let {
            mousemoveCb: DO,
            sampling: MO,
            doc: TO,
            mirror: SO
          } = OO;
          if (!1 === MO.mousemove) return () => {};
          const HO = "number" === typeof MO.mousemove ? MO.mousemove : 50,
            IO = "number" === typeof MO.mousemoveCallback ? MO.mousemoveCallback : 500;
          let uO, kO = [];
          const aO = DI(JI((OO => {
              const MO = Date.now() - uO;
              DO(kO.map((OO => (OO.timeOffset -= MO, OO))), OO), kO = [], uO = null
            })), IO),
            QO = JI(DI(JI((OO => {
              const DO = mI(OO),
                {
                  clientX: MO,
                  clientY: TO
                } = LI(OO) ? OO.changedTouches[0] : OO;
              uO || (uO = vH()), kO.push({
                x: MO,
                y: TO,
                id: SO.getId(DO),
                timeOffset: vH() - uO
              }), aO("undefined" !== typeof DragEvent && OO instanceof DragEvent ? eI.Drag : OO instanceof MouseEvent ? eI.MouseMove : eI.TouchMove)
            })), HO, {
              trailing: !1
            })),
            LO = [GH("mousemove", QO, TO), GH("touchmove", QO, TO), GH("drag", QO, TO)];
          return JI((() => {
            LO.forEach((OO => OO()))
          }))
        }(OO),
        IO = tI(OO),
        uO = oI(OO),
        kO = function(OO, DO) {
          let {
            viewportResizeCb: MO
          } = OO, {
            win: TO
          } = DO, SO = -1, HO = -1;
          return GH("resize", JI(DI(JI((() => {
            const OO = SI(),
              DO = HI();
            SO === OO && HO === DO || (MO({
              width: Number(DO),
              height: Number(OO)
            }), SO = OO, HO = DO)
          })), 200)), TO)
        }(OO, {
          win: MO
        }),
        aO = function(OO) {
          let {
            inputCb: DO,
            doc: MO,
            mirror: TO,
            blockClass: SO,
            blockSelector: HO,
            ignoreClass: IO,
            ignoreSelector: uO,
            maskInputOptions: kO,
            maskInputFn: aO,
            sampling: QO,
            userTriggeredOnInput: LO
          } = OO;

          function gO(OO) {
            let DO = mI(OO);
            const TO = OO.isTrusted,
              QO = DO && DO.tagName;
            if (DO && "OPTION" === QO && (DO = bH.parentElement(DO)), !DO || !QO || vI.indexOf(QO) < 0 || uI(DO, SO, HO, !0)) return;
            if (DO.classList.contains(IO) || uO && DO.matches(uO)) return;
            let gO = DO.value,
              EO = !1;
            const PO = iO(DO) || "";
            "radio" === PO || "checkbox" === PO ? EO = DO.checked : (kO[QO.toLowerCase()] || kO[PO]) && (gO = jO({
              element: DO,
              maskInputOptions: kO,
              tagName: QO,
              type: PO,
              value: gO,
              maskInputFn: aO
            })), zO(DO, LO ? {
              text: gO,
              isChecked: EO,
              userTriggered: TO
            } : {
              text: gO,
              isChecked: EO
            });
            const xO = DO.name;
            "radio" === PO && xO && EO && MO.querySelectorAll(`input[type="radio"][name="${xO}"]`).forEach((OO => {
              if (OO !== DO) {
                const DO = OO.value;
                zO(OO, LO ? {
                  text: DO,
                  isChecked: !EO,
                  userTriggered: !1
                } : {
                  text: DO,
                  isChecked: !EO
                })
              }
            }))
          }

          function zO(OO, MO) {
            const SO = VI.get(OO);
            if (!SO || SO.text !== MO.text || SO.isChecked !== MO.isChecked) {
              VI.set(OO, MO);
              const SO = TO.getId(OO);
              JI(DO)({
                ...MO,
                id: SO
              })
            }
          }
          const EO = ("last" === QO.input ? ["change"] : ["input", "change"]).map((OO => GH(OO, JI(gO), MO))),
            PO = MO.defaultView;
          if (!PO) return () => {
            EO.forEach((OO => OO()))
          };
          const xO = PO.Object.getOwnPropertyDescriptor(PO.HTMLInputElement.prototype, "value"),
            XO = [
              [PO.HTMLInputElement.prototype, "value"],
              [PO.HTMLInputElement.prototype, "checked"],
              [PO.HTMLSelectElement.prototype, "value"],
              [PO.HTMLTextAreaElement.prototype, "value"],
              [PO.HTMLSelectElement.prototype, "selectedIndex"],
              [PO.HTMLOptionElement.prototype, "selected"]
            ];
          return xO && xO.set && EO.push(...XO.map((OO => MI(OO[0], OO[1], {
            set() {
              JI(gO)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, PO)))), JI((() => {
            EO.forEach((OO => OO()))
          }))
        }(OO),
        QO = function(OO) {
          let {
            mediaInteractionCb: DO,
            blockClass: MO,
            blockSelector: TO,
            mirror: SO,
            sampling: HO,
            doc: IO
          } = OO;
          const uO = JI((OO => DI(JI((HO => {
              const IO = mI(HO);
              if (!IO || uI(IO, MO, TO, !0)) return;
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
            kO = [GH("play", uO(WI.Play), IO), GH("pause", uO(WI.Pause), IO), GH("seeked", uO(WI.Seeked), IO), GH("volumechange", uO(WI.VolumeChange), IO), GH("ratechange", uO(WI.RateChange), IO)];
          return JI((() => {
            kO.forEach((OO => OO()))
          }))
        }(OO);
      let LO = () => {},
        gO = () => {},
        zO = () => {},
        EO = () => {};
      OO.recordDOM && (LO = function(OO, DO) {
        let {
          styleSheetRuleCb: MO,
          mirror: TO,
          stylesheetManager: SO
        } = OO, {
          win: HO
        } = DO;
        if (!HO.CSSStyleSheet || !HO.CSSStyleSheet.prototype) return () => {};
        const IO = HO.CSSStyleSheet.prototype.insertRule;
        HO.CSSStyleSheet.prototype.insertRule = new Proxy(IO, {
          apply: JI(((OO, DO, HO) => {
            const [IO, uO] = HO, {
              id: kO,
              styleId: aO
            } = GI(DO, TO, SO.styleMirror);
            return (kO && -1 !== kO || aO && -1 !== aO) && MO({
              id: kO,
              styleId: aO,
              adds: [{
                rule: IO,
                index: uO
              }]
            }), OO.apply(DO, HO)
          }))
        }), HO.CSSStyleSheet.prototype.addRule = function(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const TO = `${OO} { ${DO} }`;
          return HO.CSSStyleSheet.prototype.insertRule.apply(this, [TO, MO])
        };
        const uO = HO.CSSStyleSheet.prototype.deleteRule;
        let kO, aO;
        HO.CSSStyleSheet.prototype.deleteRule = new Proxy(uO, {
          apply: JI(((OO, DO, HO) => {
            const [IO] = HO, {
              id: uO,
              styleId: kO
            } = GI(DO, TO, SO.styleMirror);
            return (uO && -1 !== uO || kO && -1 !== kO) && MO({
              id: uO,
              styleId: kO,
              removes: [{
                index: IO
              }]
            }), OO.apply(DO, HO)
          }))
        }), HO.CSSStyleSheet.prototype.removeRule = function(OO) {
          return HO.CSSStyleSheet.prototype.deleteRule.apply(this, [OO])
        }, HO.CSSStyleSheet.prototype.replace && (kO = HO.CSSStyleSheet.prototype.replace, HO.CSSStyleSheet.prototype.replace = new Proxy(kO, {
          apply: JI(((OO, DO, HO) => {
            const [IO] = HO, {
              id: uO,
              styleId: kO
            } = GI(DO, TO, SO.styleMirror);
            return (uO && -1 !== uO || kO && -1 !== kO) && MO({
              id: uO,
              styleId: kO,
              replace: IO
            }), OO.apply(DO, HO)
          }))
        })), HO.CSSStyleSheet.prototype.replaceSync && (aO = HO.CSSStyleSheet.prototype.replaceSync, HO.CSSStyleSheet.prototype.replaceSync = new Proxy(aO, {
          apply: JI(((OO, DO, HO) => {
            const [IO] = HO, {
              id: uO,
              styleId: kO
            } = GI(DO, TO, SO.styleMirror);
            return (uO && -1 !== uO || kO && -1 !== kO) && MO({
              id: uO,
              styleId: kO,
              replaceSync: IO
            }), OO.apply(DO, HO)
          }))
        }));
        const QO = {};
        Mu("CSSGroupingRule") ? QO.CSSGroupingRule = HO.CSSGroupingRule : (Mu("CSSMediaRule") && (QO.CSSMediaRule = HO.CSSMediaRule), Mu("CSSConditionRule") && (QO.CSSConditionRule = HO.CSSConditionRule), Mu("CSSSupportsRule") && (QO.CSSSupportsRule = HO.CSSSupportsRule));
        const LO = {};
        return Object.entries(QO).forEach((OO => {
          let [DO, HO] = OO;
          LO[DO] = {
            insertRule: HO.prototype.insertRule,
            deleteRule: HO.prototype.deleteRule
          }, HO.prototype.insertRule = new Proxy(LO[DO].insertRule, {
            apply: JI(((OO, DO, HO) => {
              const [IO, uO] = HO, {
                id: kO,
                styleId: aO
              } = GI(DO.parentStyleSheet, TO, SO.styleMirror);
              return (kO && -1 !== kO || aO && -1 !== aO) && MO({
                id: kO,
                styleId: aO,
                adds: [{
                  rule: IO,
                  index: [...bI(DO), uO || 0]
                }]
              }), OO.apply(DO, HO)
            }))
          }), HO.prototype.deleteRule = new Proxy(LO[DO].deleteRule, {
            apply: JI(((OO, DO, HO) => {
              const [IO] = HO, {
                id: uO,
                styleId: kO
              } = GI(DO.parentStyleSheet, TO, SO.styleMirror);
              return (uO && -1 !== uO || kO && -1 !== kO) && MO({
                id: uO,
                styleId: kO,
                removes: [{
                  index: [...bI(DO), IO]
                }]
              }), OO.apply(DO, HO)
            }))
          })
        })), JI((() => {
          HO.CSSStyleSheet.prototype.insertRule = IO, HO.CSSStyleSheet.prototype.deleteRule = uO, kO && (HO.CSSStyleSheet.prototype.replace = kO), aO && (HO.CSSStyleSheet.prototype.replaceSync = aO), Object.entries(QO).forEach((OO => {
            let [DO, MO] = OO;
            MO.prototype.insertRule = LO[DO].insertRule, MO.prototype.deleteRule = LO[DO].deleteRule
          }))
        }))
      }(OO, {
        win: MO
      }), gO = nI(OO, OO.doc), zO = function(OO, DO) {
        let {
          styleDeclarationCb: MO,
          mirror: TO,
          ignoreCSSAttributes: SO,
          stylesheetManager: HO
        } = OO, {
          win: IO
        } = DO;
        const uO = IO.CSSStyleDeclaration.prototype.setProperty;
        IO.CSSStyleDeclaration.prototype.setProperty = new Proxy(uO, {
          apply: JI(((OO, DO, IO) => {
            var kO;
            const [aO, QO, LO] = IO;
            if (SO.has(aO)) return uO.apply(DO, [aO, QO, LO]);
            const {
              id: gO,
              styleId: zO
            } = GI(null == (kO = DO.parentRule) ? void 0 : kO.parentStyleSheet, TO, HO.styleMirror);
            return (gO && -1 !== gO || zO && -1 !== zO) && MO({
              id: gO,
              styleId: zO,
              set: {
                property: aO,
                value: QO,
                priority: LO
              },
              index: bI(DO.parentRule)
            }), OO.apply(DO, IO)
          }))
        });
        const kO = IO.CSSStyleDeclaration.prototype.removeProperty;
        return IO.CSSStyleDeclaration.prototype.removeProperty = new Proxy(kO, {
          apply: JI(((OO, DO, IO) => {
            var uO;
            const [aO] = IO;
            if (SO.has(aO)) return kO.apply(DO, [aO]);
            const {
              id: QO,
              styleId: LO
            } = GI(null == (uO = DO.parentRule) ? void 0 : uO.parentStyleSheet, TO, HO.styleMirror);
            return (QO && -1 !== QO || LO && -1 !== LO) && MO({
              id: QO,
              styleId: LO,
              remove: {
                property: aO
              },
              index: bI(DO.parentRule)
            }), OO.apply(DO, IO)
          }))
        }), JI((() => {
          IO.CSSStyleDeclaration.prototype.setProperty = uO, IO.CSSStyleDeclaration.prototype.removeProperty = kO
        }))
      }(OO, {
        win: MO
      }), OO.collectFonts && (EO = function(OO) {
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
            buffer: "string" !== typeof DO,
            descriptors: MO,
            fontSource: "string" === typeof DO ? DO : JSON.stringify(Array.from(new Uint8Array(DO)))
          }), TO
        };
        const uO = VH(MO.fonts, "add", (function(OO) {
          return function(MO) {
            return setTimeout(JI((() => {
              const OO = HO.get(MO);
              OO && (DO(OO), HO.delete(MO))
            })), 0), OO.apply(this, [MO])
          }
        }));
        return SO.push((() => {
          TO.FontFace = IO
        })), SO.push(uO), JI((() => {
          SO.forEach((OO => OO()))
        }))
      }(OO)));
      const PO = function(OO) {
          const {
            doc: DO,
            mirror: MO,
            blockClass: TO,
            blockSelector: SO,
            selectionCb: HO
          } = OO;
          let IO = !0;
          const uO = JI((() => {
            const OO = DO.getSelection();
            if (!OO || IO && (null == OO ? void 0 : OO.isCollapsed)) return;
            IO = OO.isCollapsed || !1;
            const uO = [],
              kO = OO.rangeCount || 0;
            for (let DO = 0; DO < kO; DO++) {
              const HO = OO.getRangeAt(DO),
                {
                  startContainer: IO,
                  startOffset: kO,
                  endContainer: aO,
                  endOffset: QO
                } = HO;
              uI(IO, TO, SO, !0) || uI(aO, TO, SO, !0) || uO.push({
                start: MO.getId(IO),
                startOffset: kO,
                end: MO.getId(aO),
                endOffset: QO
              })
            }
            HO({
              nL: uO
            })
          }));
          return uO(), GH("selectionchange", uO)
        }(OO),
        xO = function(OO) {
          let {
            doc: DO,
            customElementCb: MO
          } = OO;
          const TO = DO.defaultView;
          return TO && TO.customElements ? VH(TO.customElements, "define", (function(OO) {
            return function(DO, TO, SO) {
              try {
                MO({
                  define: {
                    name: DO
                  }
                })
              } catch (HO) {
                console.warn(`Custom element callback failed for ${DO}`)
              }
              return OO.apply(this, [DO, TO, SO])
            }
          })) : () => {}
        }(OO),
        XO = [];
      for (const pO of OO.plugins) XO.push(pO.observer(pO.callback, MO, pO.options));
      return JI((() => {
        BI.forEach((OO => OO.reset())), null == TO || TO.disconnect(), SO(), HO(), IO(), uO(), kO(), aO(), QO(), LO(), gO(), zO(), EO(), PO(), xO(), XO.forEach((OO => OO()))
      }))
    }

    function Du(OO) {
      return "undefined" !== typeof window[OO]
    }

    function Mu(OO) {
      return Boolean("undefined" !== typeof window[OO] && window[OO].prototype && "insertRule" in window[OO].prototype && "deleteRule" in window[OO].prototype)
    }
    class Tu {
      constructor(OO) {
        HO(this, "iframeIdToRemoteIdMap", new WeakMap), HO(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = OO
      }
      getId(OO, DO, MO, TO) {
        const SO = MO || this.getIdToRemoteIdMap(OO),
          HO = TO || this.getRemoteIdToIdMap(OO);
        let IO = SO.get(DO);
        return IO || (IO = this.generateIdFn(), SO.set(DO, IO), HO.set(IO, DO)), IO
      }
      getIds(OO, DO) {
        const MO = this.getIdToRemoteIdMap(OO),
          TO = this.getRemoteIdToIdMap(OO);
        return DO.map((DO => this.getId(OO, DO, MO, TO)))
      }
      getRemoteId(OO, DO, MO) {
        const TO = MO || this.getRemoteIdToIdMap(OO);
        if ("number" !== typeof DO) return DO;
        const SO = TO.get(DO);
        return SO || -1
      }
      getRemoteIds(OO, DO) {
        const MO = this.getRemoteIdToIdMap(OO);
        return DO.map((DO => this.getRemoteId(OO, DO, MO)))
      }
      reset(OO) {
        if (!OO) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(OO), this.iframeRemoteIdToIdMap.delete(OO)
      }
      getIdToRemoteIdMap(OO) {
        let DO = this.iframeIdToRemoteIdMap.get(OO);
        return DO || (DO = new Map, this.iframeIdToRemoteIdMap.set(OO, DO)), DO
      }
      getRemoteIdToIdMap(OO) {
        let DO = this.iframeRemoteIdToIdMap.get(OO);
        return DO || (DO = new Map, this.iframeRemoteIdToIdMap.set(OO, DO)), DO
      }
    }
    class Su {
      constructor(OO) {
        HO(this, "iframes", new WeakMap), HO(this, "crossOriginIframeMap", new WeakMap), HO(this, "crossOriginIframeMirror", new Tu(FO)), HO(this, "crossOriginIframeStyleMirror"), HO(this, "crossOriginIframeRootIdMap", new WeakMap), HO(this, "mirror"), HO(this, "mutationCb"), HO(this, "wrappedEmit"), HO(this, "loadListener"), HO(this, "stylesheetManager"), HO(this, "recordCrossOriginIframes"), this.mutationCb = OO.mutationCb, this.wrappedEmit = OO.wrappedEmit, this.stylesheetManager = OO.stylesheetManager, this.recordCrossOriginIframes = OO.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Tu(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = OO.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(OO) {
        this.iframes.set(OO, !0), OO.contentWindow && this.crossOriginIframeMap.set(OO.contentWindow, OO)
      }
      addLoadListener(OO) {
        this.loadListener = OO
      }
      attachIframe(OO, DO) {
        var MO, TO;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(OO),
            nextId: null,
            node: DO
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (MO = OO.contentWindow) || MO.addEventListener("message", this.handleMessage.bind(this))), null == (TO = this.loadListener) || TO.call(this, OO), OO.contentDocument && OO.contentDocument.adoptedStyleSheets && OO.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(OO.contentDocument.adoptedStyleSheets, this.mirror.getId(OO.contentDocument))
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
        var MO;
        switch (DO.type) {
          case jI.FullSnapshot: {
            this.crossOriginIframeMirror.reset(OO), this.crossOriginIframeStyleMirror.reset(OO), this.replaceIdOnNode(DO.data.node, OO);
            const MO = DO.data.node.id;
            return this.crossOriginIframeRootIdMap.set(OO, MO), this.patchRootIdOnNode(DO.data.node, MO), {
              timestamp: DO.timestamp,
              type: jI.IncrementalSnapshot,
              data: {
                source: eI.Mutation,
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
          case jI.Meta:
          case jI.Load:
          case jI.DomContentLoaded:
            return !1;
          case jI.Plugin:
            return DO;
          case jI.Custom:
            return this.replaceIds(DO.data.payload, OO, ["id", "parentId", "previousId", "nextId"]), DO;
          case jI.IncrementalSnapshot:
            switch (DO.data.source) {
              case eI.Mutation:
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
              case eI.Drag:
              case eI.TouchMove:
              case eI.MouseMove:
                return DO.data.positions.forEach((DO => {
                  this.replaceIds(DO, OO, ["id"])
                })), DO;
              case eI.ViewportResize:
                return !1;
              case eI.MediaInteraction:
              case eI.MouseInteraction:
              case eI.Scroll:
              case eI.CanvasMutation:
              case eI.Input:
                return this.replaceIds(DO.data, OO, ["id"]), DO;
              case eI.StyleSheetRule:
              case eI.StyleDeclaration:
                return this.replaceIds(DO.data, OO, ["id"]), this.replaceStyleIds(DO.data, OO, ["styleId"]), DO;
              case eI.Font:
                return DO;
              case eI.Selection:
                return DO.data.nL.forEach((DO => {
                  this.replaceIds(DO, OO, ["start", "end"])
                })), DO;
              case eI.AdoptedStyleSheet:
                return this.replaceIds(DO.data, OO, ["id"]), this.replaceStyleIds(DO.data, OO, ["styleIds"]), null == (MO = DO.data.styles) || MO.forEach((DO => {
                  this.replaceStyleIds(DO, OO, ["styleId"])
                })), DO
            }
        }
        return !1
      }
      replace(OO, DO, MO, TO) {
        for (const SO of TO)(Array.isArray(DO[SO]) || "number" === typeof DO[SO]) && (Array.isArray(DO[SO]) ? DO[SO] = OO.getIds(MO, DO[SO]) : DO[SO] = OO.getId(MO, DO[SO]));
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
        OO.type === NI.Document || OO.rootId || (OO.rootId = DO), "childNodes" in OO && OO.childNodes.forEach((OO => {
          this.patchRootIdOnNode(OO, DO)
        }))
      }
    }
    class Hu {
      constructor(OO) {
        HO(this, "shadowDoms", new WeakSet), HO(this, "mutationCb"), HO(this, "scrollCb"), HO(this, "bypassOptions"), HO(this, "mirror"), HO(this, "restoreHandlers", []), this.mutationCb = OO.mutationCb, this.scrollCb = OO.scrollCb, this.bypassOptions = OO.bypassOptions, this.mirror = OO.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(OO, DO) {
        if (!KO(OO)) return;
        if (this.shadowDoms.has(OO)) return;
        this.shadowDoms.add(OO);
        const [MO] = FI({
          ...this.bypassOptions,
          doc: DO,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, OO);
        this.restoreHandlers.push((() => MO.disconnect())), this.restoreHandlers.push(oI({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: OO,
          mirror: this.mirror
        })), setTimeout((() => {
          OO.adoptedStyleSheets && OO.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(OO.adoptedStyleSheets, this.mirror.getId(bH.host(OO))), this.restoreHandlers.push(nI({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, OO))
        }), 0)
      }
      observeAttachShadow(OO) {
        OO.contentWindow && OO.contentDocument && this.patchAttachShadow(OO.contentWindow.Element, OO.contentDocument)
      }
      patchAttachShadow(OO, DO) {
        const MO = this;
        this.restoreHandlers.push(VH(OO.prototype, "attachShadow", (function(OO) {
          return function(TO) {
            const SO = OO.call(this, TO),
              HO = bH.shadowRoot(this);
            return HO && RI(this) && MO.addShadowRoot(HO, DO), SO
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((OO => {
          try {
            OO()
          } catch (DO) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Iu = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", uu = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), ku = 0; ku < 64; ku++) uu[Iu.charCodeAt(ku)] = ku;
    const au = new Map;
    const Qu = (OO, DO, MO) => {
      if (!OO || !zu(OO, DO) && "object" !== typeof OO) return;
      const TO = function(OO, DO) {
        let MO = au.get(OO);
        return MO || (MO = new Map, au.set(OO, MO)), MO.has(DO) || MO.set(DO, []), MO.get(DO)
      }(MO, OO.constructor.name);
      let SO = TO.indexOf(OO);
      return -1 === SO && (SO = TO.length, TO.push(OO)), SO
    };

    function Lu(OO, DO, MO) {
      if (OO instanceof Array) return OO.map((OO => Lu(OO, DO, MO)));
      if (null === OO) return OO;
      if (OO instanceof Float32Array || OO instanceof Float64Array || OO instanceof Int32Array || OO instanceof Uint32Array || OO instanceof Uint8Array || OO instanceof Uint16Array || OO instanceof Int16Array || OO instanceof Int8Array || OO instanceof Uint8ClampedArray) {
        return {
          rr_type: OO.constructor.name,
          args: [Object.values(OO)]
        }
      }
      if (OO instanceof ArrayBuffer) {
        return {
          rr_type: OO.constructor.name,
          base64: function(OO) {
            var DO, MO = new Uint8Array(OO),
              TO = MO.length,
              SO = "";
            for (DO = 0; DO < TO; DO += 3) SO += Iu[MO[DO] >> 2], SO += Iu[(3 & MO[DO]) << 4 | MO[DO + 1] >> 4], SO += Iu[(15 & MO[DO + 1]) << 2 | MO[DO + 2] >> 6], SO += Iu[63 & MO[DO + 2]];
            return TO % 3 === 2 ? SO = SO.substring(0, SO.length - 1) + "=" : TO % 3 === 1 && (SO = SO.substring(0, SO.length - 2) + "=="), SO
          }(OO)
        }
      }
      if (OO instanceof DataView) {
        return {
          rr_type: OO.constructor.name,
          args: [Lu(OO.buffer, DO, MO), OO.byteOffset, OO.byteLength]
        }
      }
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
        return {
          rr_type: "HTMLImageElement",
          src: OO.toDataURL()
        }
      }
      if (OO instanceof ImageData) {
        return {
          rr_type: OO.constructor.name,
          args: [Lu(OO.data, DO, MO), OO.width, OO.height]
        }
      }
      if (zu(OO, DO) || "object" === typeof OO) {
        return {
          rr_type: OO.constructor.name,
          index: Qu(OO, DO, MO)
        }
      }
      return OO
    }
    const gu = (OO, DO, MO) => OO.map((OO => Lu(OO, DO, MO))),
      zu = (OO, DO) => {
        const MO = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((OO => "function" === typeof DO[OO]));
        return Boolean(MO.find((MO => OO instanceof DO[MO])))
      };

    function Eu(OO, DO, MO, TO) {
      const SO = [];
      try {
        const HO = VH(OO.HTMLCanvasElement.prototype, "getContext", (function(OO) {
          return function(SO) {
            for (var HO = arguments.length, IO = new Array(HO > 1 ? HO - 1 : 0), uO = 1; uO < HO; uO++) IO[uO - 1] = arguments[uO];
            if (!uI(this, DO, MO, !0)) {
              const OO = function(OO) {
                return "experimental-webgl" === OO ? "webgl" : OO
              }(SO);
              if ("__context" in this || (this.__context = OO), TO && ["webgl", "webgl2"].includes(OO))
                if (IO[0] && "object" === typeof IO[0]) {
                  const OO = IO[0];
                  OO.preserveDrawingBuffer || (OO.preserveDrawingBuffer = !0)
                } else IO.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return OO.apply(this, [SO, ...IO])
          }
        }));
        SO.push(HO)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        SO.forEach((OO => OO()))
      }
    }

    function Pu(OO, DO, MO, TO, SO, HO) {
      const IO = [],
        uO = Object.getOwnPropertyNames(OO);
      for (const kO of uO)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(kO)) try {
          if ("function" !== typeof OO[kO]) continue;
          const uO = VH(OO, kO, (function(OO) {
            return function() {
              for (var IO = arguments.length, uO = new Array(IO), aO = 0; aO < IO; aO++) uO[aO] = arguments[aO];
              const QO = OO.apply(this, uO);
              if (Qu(QO, HO, this), "tagName" in this.canvas && !uI(this.canvas, TO, SO, !0)) {
                const OO = gu(uO, HO, this),
                  TO = {
                    type: DO,
                    property: kO,
                    args: OO
                  };
                MO(this.canvas, TO)
              }
              return QO
            }
          }));
          IO.push(uO)
        } catch {
          const TO = MI(OO, kO, {
            set(OO) {
              MO(this.canvas, {
                type: DO,
                property: kO,
                args: [OO],
                setter: !0
              })
            }
          });
          IO.push(TO)
        }
      return IO
    }
    const xu = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Xu = "undefined" !== typeof self && self.Blob && new Blob([xu], {
        type: "text/javascript;charset=utf-8"
      });

    function pu(OO) {
      let DO;
      try {
        if (DO = Xu && (self.URL || self.webkitURL).createObjectURL(Xu), !DO) throw "";
        const MO = new Worker(DO, {
          name: null == OO ? void 0 : OO.name
        });
        return MO.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(DO)
        })), MO
      } catch (MO) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(xu), {
          name: null == OO ? void 0 : OO.name
        })
      } finally {
        DO && (self.URL || self.webkitURL).revokeObjectURL(DO)
      }
    }
    class wu {
      constructor(OO) {
        HO(this, "pendingCanvasMutations", new Map), HO(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), HO(this, "mirror"), HO(this, "mutationCb"), HO(this, "resetObservers"), HO(this, "frozen", !1), HO(this, "locked", !1), HO(this, "processMutation", ((OO, DO) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(OO) || this.pendingCanvasMutations.set(OO, []), this.pendingCanvasMutations.get(OO).push(DO)
        }));
        const {
          sampling: DO = "all",
          win: MO,
          blockClass: TO,
          blockSelector: SO,
          recordCanvas: IO,
          dataURLOptions: uO
        } = OO;
        this.mutationCb = OO.mutationCb, this.mirror = OO.mirror, IO && "all" === DO && this.initCanvasMutationObserver(MO, TO, SO), IO && "number" === typeof DO && this.initCanvasFPSObserver(DO, MO, TO, SO, {
          dataURLOptions: uO
        })
      }
      reset() {
        this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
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
      initCanvasFPSObserver(OO, DO, MO, TO, SO) {
        const HO = Eu(DO, MO, TO, !0),
          IO = new Map,
          uO = new pu;
        uO.onmessage = OO => {
          const {
            id: DO
          } = OO.data;
          if (IO.set(DO, !1), !("base64" in OO.data)) return;
          const {
            base64: MO,
            type: TO,
            width: SO,
            height: HO
          } = OO.data;
          this.mutationCb({
            id: DO,
            type: YI["2D"],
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
              }, 0, 0]
            }]
          })
        };
        const kO = 1e3 / OO;
        let aO, QO = 0;
        const LO = OO => {
          QO && OO - QO < kO || (QO = OO, (() => {
            const OO = [];
            return DO.document.querySelectorAll("canvas").forEach((DO => {
              uI(DO, MO, TO, !0) || OO.push(DO)
            })), OO
          })().forEach((async OO => {
            var DO;
            const MO = this.mirror.getId(OO);
            if (IO.get(MO)) return;
            if (0 === OO.width || 0 === OO.height) return;
            if (IO.set(MO, !0), ["webgl", "webgl2"].includes(OO.__context)) {
              const MO = OO.getContext(OO.__context);
              !1 === (null == (DO = null == MO ? void 0 : MO.getContextAttributes()) ? void 0 : DO.preserveDrawingBuffer) && MO.clear(MO.COLOR_BUFFER_BIT)
            }
            const TO = await createImageBitmap(OO);
            uO.postMessage({
              id: MO,
              bitmap: TO,
              width: OO.width,
              height: OO.height,
              dataURLOptions: SO.dataURLOptions
            }, [TO])
          }))), aO = requestAnimationFrame(LO)
        };
        aO = requestAnimationFrame(LO), this.resetObservers = () => {
          HO(), cancelAnimationFrame(aO)
        }
      }
      initCanvasMutationObserver(OO, DO, MO) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const TO = Eu(OO, DO, MO, !1),
          SO = function(OO, DO, MO, TO) {
            const SO = [],
              HO = Object.getOwnPropertyNames(DO.CanvasRenderingContext2D.prototype);
            for (const IO of HO) try {
              if ("function" !== typeof DO.CanvasRenderingContext2D.prototype[IO]) continue;
              const HO = VH(DO.CanvasRenderingContext2D.prototype, IO, (function(SO) {
                return function() {
                  for (var HO = arguments.length, uO = new Array(HO), kO = 0; kO < HO; kO++) uO[kO] = arguments[kO];
                  return uI(this.canvas, MO, TO, !0) || setTimeout((() => {
                    const MO = gu(uO, DO, this);
                    OO(this.canvas, {
                      type: YI["2D"],
                      property: IO,
                      args: MO
                    })
                  }), 0), SO.apply(this, uO)
                }
              }));
              SO.push(HO)
            } catch {
              const MO = MI(DO.CanvasRenderingContext2D.prototype, IO, {
                set(DO) {
                  OO(this.canvas, {
                    type: YI["2D"],
                    property: IO,
                    args: [DO],
                    setter: !0
                  })
                }
              });
              SO.push(MO)
            }
            return () => {
              SO.forEach((OO => OO()))
            }
          }(this.processMutation.bind(this), OO, DO, MO),
          HO = function(OO, DO, MO, TO) {
            const SO = [];
            return "undefined" !== typeof DO.WebGLRenderingContext && SO.push(...Pu(DO.WebGLRenderingContext.prototype, YI.WebGL, OO, MO, TO, DO)), "undefined" !== typeof DO.WebGL2RenderingContext && SO.push(...Pu(DO.WebGL2RenderingContext.prototype, YI.WebGL2, OO, MO, TO, DO)), () => {
              SO.forEach((OO => OO()))
            }
          }(this.processMutation.bind(this), OO, DO, MO);
        this.resetObservers = () => {
          TO(), SO(), HO()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const OO = DO => {
          this.rafStamps.latestId = DO, requestAnimationFrame(OO)
        };
        requestAnimationFrame(OO)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((OO, DO) => {
          const MO = this.mirror.getId(DO);
          this.flushPendingCanvasMutationFor(DO, MO)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(OO, DO) {
        if (this.frozen || this.locked) return;
        const MO = this.pendingCanvasMutations.get(OO);
        if (!MO || -1 === DO) return;
        const TO = MO.map((OO => {
            const {
              type: DO,
              ...MO
            } = OO;
            return MO
          })),
          {
            type: SO
          } = MO[0];
        this.mutationCb({
          id: DO,
          type: SO,
          commands: TO
        }), this.pendingCanvasMutations.delete(OO)
      }
    }
    class Cu {
      constructor(OO) {
        HO(this, "trackedLinkElements", new WeakSet), HO(this, "mutationCb"), HO(this, "adoptedStyleSheetCb"), HO(this, "styleMirror", new KI), this.mutationCb = OO.mutationCb, this.adoptedStyleSheetCb = OO.adoptedStyleSheetCb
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
          this.styleMirror.has(SO) ? OO = this.styleMirror.getId(SO) : (OO = this.styleMirror.add(SO), TO.push({
            styleId: OO,
            rules: Array.from(SO.rules || CSSRule, ((OO, DO) => ({
              rule: sO(OO, SO.href),
              index: DO
            })))
          })), MO.styleIds.push(OO)
        }
        TO.length > 0 && (MO.styles = TO), this.adoptedStyleSheetCb(MO)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(OO) {}
    }
    class Zu {
      constructor() {
        HO(this, "nodeMap", new WeakMap), HO(this, "active", !1)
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
    }
    let Ku, Uu, su, Au = !1;
    try {
      if (2 !== Array.from([1], (OO => 2 * OO))[0]) {
        const OO = document.createElement("iframe");
        document.body.appendChild(OO), Array.from = (null == (TO = OO.contentWindow) ? void 0 : TO.Array.from) || Array.from, document.body.removeChild(OO)
      }
    } catch (Lk) {
      console.debug("Unable to override Array.from", Lk)
    }
    const Ru = RO();

    function ju() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: DO,
        checkoutEveryNms: MO,
        checkoutEveryNth: TO,
        blockClass: SO = "rr-block",
        blockSelector: HO = null,
        ignoreClass: IO = "rr-ignore",
        ignoreSelector: uO = null,
        maskTextClass: kO = "rr-mask",
        maskTextSelector: aO = null,
        inlineStylesheet: QO = !0,
        maskAllInputs: LO,
        maskInputOptions: gO,
        slimDOMOptions: zO,
        maskInputFn: EO,
        maskTextFn: PO,
        hooks: xO,
        packFn: XO,
        sampling: pO = {},
        dataURLOptions: wO = {},
        mousemoveWait: CO,
        recordDOM: ZO = !0,
        recordCanvas: KO = !1,
        recordCrossOriginIframes: UO = !1,
        recordAfter: sO = ("DOMContentLoaded" === OO.recordAfter ? OO.recordAfter : "load"),
        userTriggeredOnInput: RO = !1,
        collectFonts: jO = !1,
        inlineImages: eO = !1,
        plugins: yO,
        keepIframeSrcFn: iO = () => !1,
        ignoreCSSAttributes: YO = new Set([]),
        errorHandler: WO
      } = OO;
      cI = WO;
      const fO = !UO || window.parent === window;
      let NO = !1;
      if (!fO) try {
        window.parent.document && (NO = !1)
      } catch (vO) {
        NO = !0
      }
      if (fO && !DO) throw new Error("emit function is required");
      if (!fO && !NO) return () => {};
      void 0 !== CO && void 0 === pO.mousemove && (pO.mousemove = CO), Ru.reset();
      const lO = !0 === LO ? {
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
        } : void 0 !== gO ? gO : {
          password: !0
        },
        dO = uD(zO);
      let qO;
      gI();
      let hO = 0;
      const rO = OO => {
        for (const DO of yO || []) DO.eventProcessor && (OO = DO.eventProcessor(OO));
        return XO && !NO && (OO = XO(OO)), OO
      };
      Ku = (OO, SO) => {
        var HO;
        const IO = OO;
        if (IO.timestamp = vH(), !(null == (HO = BI[0]) ? void 0 : HO.isFrozen()) || IO.type === jI.FullSnapshot || IO.type === jI.IncrementalSnapshot && IO.data.source === eI.Mutation || BI.forEach((OO => OO.unfreeze())), fO) null == DO || DO(rO(IO), SO);
        else if (NO) {
          const OO = {
            type: "rrweb",
            event: rO(IO),
            origin: window.location.origin,
            isCheckout: SO
          };
          window.parent.postMessage(OO, "*")
        }
        if (IO.type === jI.FullSnapshot) qO = IO, hO = 0;
        else if (IO.type === jI.IncrementalSnapshot) {
          if (IO.data.source === eI.Mutation && IO.data.isAttachIframe) return;
          hO++;
          const OO = TO && hO >= TO,
            DO = MO && IO.timestamp - qO.timestamp > MO;
          (OO || DO) && Uu(!0)
        }
      };
      const cO = OO => {
          Ku({
            type: jI.IncrementalSnapshot,
            data: {
              source: eI.Mutation,
              ...OO
            }
          })
        },
        JO = OO => Ku({
          type: jI.IncrementalSnapshot,
          data: {
            source: eI.Scroll,
            ...OO
          }
        }),
        BO = OO => Ku({
          type: jI.IncrementalSnapshot,
          data: {
            source: eI.CanvasMutation,
            ...OO
          }
        }),
        mO = new Cu({
          mutationCb: cO,
          adoptedStyleSheetCb: OO => Ku({
            type: jI.IncrementalSnapshot,
            data: {
              source: eI.AdoptedStyleSheet,
              ...OO
            }
          })
        }),
        FO = new Su({
          mirror: Ru,
          mutationCb: cO,
          stylesheetManager: mO,
          recordCrossOriginIframes: UO,
          wrappedEmit: Ku
        });
      for (const AO of yO || []) AO.getMirror && AO.getMirror({
        nodeMirror: Ru,
        crossOriginIframeMirror: FO.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: FO.crossOriginIframeStyleMirror
      });
      const tO = new Zu;
      su = new wu({
        recordCanvas: KO,
        mutationCb: BO,
        win: window,
        blockClass: SO,
        blockSelector: HO,
        mirror: Ru,
        sampling: pO.canvas,
        dataURLOptions: wO
      });
      const oO = new Hu({
        mutationCb: cO,
        scrollCb: JO,
        bypassOptions: {
          blockClass: SO,
          blockSelector: HO,
          maskTextClass: kO,
          maskTextSelector: aO,
          inlineStylesheet: QO,
          maskInputOptions: lO,
          dataURLOptions: wO,
          maskTextFn: PO,
          maskInputFn: EO,
          recordCanvas: KO,
          inlineImages: eO,
          sampling: pO,
          slimDOMOptions: dO,
          iframeManager: FO,
          stylesheetManager: mO,
          canvasManager: su,
          keepIframeSrcFn: iO,
          processedNodeManager: tO
        },
        mirror: Ru
      });
      Uu = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!ZO) return;
        Ku({
          type: jI.Meta,
          data: {
            href: window.location.href,
            width: HI(),
            height: SI()
          }
        }, OO), mO.reset(), oO.init(), BI.forEach((OO => OO.lock()));
        const DO = function(OO, DO) {
          const {
            mirror: MO = new AO,
            blockClass: TO = "rr-block",
            blockSelector: SO = null,
            maskTextClass: HO = "rr-mask",
            maskTextSelector: IO = null,
            inlineStylesheet: uO = !0,
            inlineImages: kO = !1,
            recordCanvas: aO = !1,
            maskAllInputs: QO = !1,
            maskTextFn: LO,
            maskInputFn: gO,
            slimDOM: zO = !1,
            dataURLOptions: EO,
            preserveWhiteSpace: PO,
            onSerialize: xO,
            onIframeLoad: XO,
            iframeLoadTimeout: pO,
            onStylesheetLoad: wO,
            stylesheetLoadTimeout: CO,
            keepIframeSrcFn: ZO = () => !1
          } = DO;
          return kD(OO, {
            doc: OO,
            mirror: MO,
            blockClass: TO,
            blockSelector: SO,
            maskTextClass: HO,
            maskTextSelector: IO,
            skipChild: !1,
            inlineStylesheet: uO,
            maskInputOptions: !0 === QO ? {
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
            } : !1 === QO ? {
              password: !0
            } : QO,
            maskTextFn: LO,
            maskInputFn: gO,
            slimDOMOptions: uD(zO),
            dataURLOptions: EO,
            inlineImages: kO,
            recordCanvas: aO,
            preserveWhiteSpace: PO,
            onSerialize: xO,
            onIframeLoad: XO,
            iframeLoadTimeout: pO,
            onStylesheetLoad: wO,
            stylesheetLoadTimeout: CO,
            keepIframeSrcFn: ZO,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Ru,
          blockClass: SO,
          blockSelector: HO,
          maskTextClass: kO,
          maskTextSelector: aO,
          inlineStylesheet: QO,
          maskAllInputs: lO,
          maskTextFn: PO,
          maskInputFn: EO,
          slimDOM: dO,
          dataURLOptions: wO,
          recordCanvas: KO,
          inlineImages: eO,
          onSerialize: OO => {
            PI(OO, Ru) && FO.addIframe(OO), xI(OO, Ru) && mO.trackLinkElement(OO), pI(OO) && oO.addShadowRoot(bH.shadowRoot(OO), document)
          },
          onIframeLoad: (OO, DO) => {
            FO.attachIframe(OO, DO), oO.observeAttachShadow(OO)
          },
          onStylesheetLoad: (OO, DO) => {
            mO.attachLinkElement(OO, DO)
          },
          keepIframeSrcFn: iO
        });
        if (!DO) return console.warn("Failed to snapshot the document");
        Ku({
          type: jI.FullSnapshot,
          data: {
            node: DO,
            initialOffset: TI(window)
          }
        }, OO), BI.forEach((OO => OO.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && mO.adoptStyleSheets(document.adoptedStyleSheets, Ru.getId(document))
      };
      try {
        const OO = [],
          DO = OO => {
            var DO;
            return JI(Ou)({
              mutationCb: cO,
              mousemoveCb: (OO, DO) => Ku({
                type: jI.IncrementalSnapshot,
                data: {
                  source: DO,
                  positions: OO
                }
              }),
              mouseInteractionCb: OO => Ku({
                type: jI.IncrementalSnapshot,
                data: {
                  source: eI.MouseInteraction,
                  ...OO
                }
              }),
              scrollCb: JO,
              viewportResizeCb: OO => Ku({
                type: jI.IncrementalSnapshot,
                data: {
                  source: eI.ViewportResize,
                  ...OO
                }
              }),
              inputCb: OO => Ku({
                type: jI.IncrementalSnapshot,
                data: {
                  source: eI.Input,
                  ...OO
                }
              }),
              mediaInteractionCb: OO => Ku({
                type: jI.IncrementalSnapshot,
                data: {
                  source: eI.MediaInteraction,
                  ...OO
                }
              }),
              styleSheetRuleCb: OO => Ku({
                type: jI.IncrementalSnapshot,
                data: {
                  source: eI.StyleSheetRule,
                  ...OO
                }
              }),
              styleDeclarationCb: OO => Ku({
                type: jI.IncrementalSnapshot,
                data: {
                  source: eI.StyleDeclaration,
                  ...OO
                }
              }),
              canvasMutationCb: BO,
              fontCb: OO => Ku({
                type: jI.IncrementalSnapshot,
                data: {
                  source: eI.Font,
                  ...OO
                }
              }),
              selectionCb: OO => {
                Ku({
                  type: jI.IncrementalSnapshot,
                  data: {
                    source: eI.Selection,
                    ...OO
                  }
                })
              },
              customElementCb: OO => {
                Ku({
                  type: jI.IncrementalSnapshot,
                  data: {
                    source: eI.CustomElement,
                    ...OO
                  }
                })
              },
              blockClass: SO,
              ignoreClass: IO,
              ignoreSelector: uO,
              maskTextClass: kO,
              maskTextSelector: aO,
              maskInputOptions: lO,
              inlineStylesheet: QO,
              sampling: pO,
              recordDOM: ZO,
              recordCanvas: KO,
              inlineImages: eO,
              userTriggeredOnInput: RO,
              collectFonts: jO,
              doc: OO,
              maskInputFn: EO,
              maskTextFn: PO,
              keepIframeSrcFn: iO,
              blockSelector: HO,
              slimDOMOptions: dO,
              dataURLOptions: wO,
              mirror: Ru,
              iframeManager: FO,
              stylesheetManager: mO,
              shadowDomManager: oO,
              processedNodeManager: tO,
              canvasManager: su,
              ignoreCSSAttributes: YO,
              plugins: (null == (DO = null == yO ? void 0 : yO.filter((OO => OO.observer))) ? void 0 : DO.map((OO => ({
                observer: OO.observer,
                options: OO.options,
                callback: DO => Ku({
                  type: jI.Plugin,
                  data: {
                    plugin: OO.name,
                    payload: DO
                  }
                })
              })))) || []
            }, xO)
          };
        FO.addLoadListener((MO => {
          try {
            OO.push(DO(MO.contentDocument))
          } catch (TO) {
            console.warn(TO)
          }
        }));
        const MO = () => {
          Uu(), OO.push(DO(document)), Au = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? MO() : (OO.push(GH("DOMContentLoaded", (() => {
          Ku({
            type: jI.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === sO && MO()
        }))), OO.push(GH("load", (() => {
          Ku({
            type: jI.Load,
            data: {}
          }), "load" === sO && MO()
        }), window))), () => {
          OO.forEach((OO => {
            try {
              OO()
            } catch (DO) {
              String(DO).toLowerCase().includes("cross-origin") || console.warn(DO)
            }
          })), tO.destroy(), Au = !1, cI = void 0
        }
      } catch (VO) {
        console.warn(VO)
      }
    }

    function eu() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in DO.documentElement.style && !0 !== OO.__forceSmoothScrollPolyfill__) return;
      const MO = OO.HTMLElement || OO.Element,
        TO = {
          scroll: OO.scroll || OO.scrollTo,
          scrollBy: OO.scrollBy,
          elementScroll: MO.prototype.scroll || uO,
          scrollIntoView: MO.prototype.scrollIntoView
        },
        SO = OO.performance && OO.performance.now ? OO.performance.now.bind(OO.performance) : Date.now;
      const HO = (IO = OO.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(IO) ? 1 : 0);
      var IO;

      function uO(OO, DO) {
        this.scrollLeft = OO, this.scrollTop = DO
      }

      function kO(OO) {
        if (null === OO || "object" !== typeof OO || void 0 === OO.behavior || "auto" === OO.behavior || "instant" === OO.behavior) return !0;
        if ("object" === typeof OO && "smooth" === OO.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + OO.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function aO(OO, DO) {
        return "Y" === DO ? OO.clientHeight + HO < OO.scrollHeight : "X" === DO ? OO.clientWidth + HO < OO.scrollWidth : void 0
      }

      function QO(DO, MO) {
        const TO = OO.getComputedStyle(DO, null)["overflow" + MO];
        return "auto" === TO || "scroll" === TO
      }

      function LO(OO) {
        const DO = aO(OO, "Y") && QO(OO, "Y"),
          MO = aO(OO, "X") && QO(OO, "X");
        return DO || MO
      }

      function gO(DO) {
        let MO, TO, HO, IO = (SO() - DO.startTime) / 468;
        var uO;
        IO = IO > 1 ? 1 : IO, uO = IO, MO = .5 * (1 - Math.cos(Math.PI * uO)), TO = DO.startX + (DO.x - DO.startX) * MO, HO = DO.startY + (DO.y - DO.startY) * MO, DO.method.call(DO.scrollable, TO, HO), TO === DO.x && HO === DO.y || OO.requestAnimationFrame(gO.bind(OO, DO))
      }

      function zO(MO, HO, IO) {
        let kO, aO, QO, LO;
        const zO = SO();
        MO === DO.body ? (kO = OO, aO = OO.scrollX || OO.pageXOffset, QO = OO.scrollY || OO.pageYOffset, LO = TO.scroll) : (kO = MO, aO = MO.scrollLeft, QO = MO.scrollTop, LO = uO), gO({
          scrollable: kO,
          method: LO,
          startTime: zO,
          startX: aO,
          startY: QO,
          x: HO,
          y: IO
        })
      }
      OO.scroll = OO.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== kO(arguments[0]) ? zO.call(OO, DO.body, void 0 !== arguments[0].left ? ~~arguments[0].left : OO.scrollX || OO.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : OO.scrollY || OO.pageYOffset) : TO.scroll.call(OO, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : OO.scrollX || OO.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : OO.scrollY || OO.pageYOffset))
      }, OO.scrollBy = function() {
        void 0 !== arguments[0] && (kO(arguments[0]) ? TO.scrollBy.call(OO, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : zO.call(OO, DO.body, ~~arguments[0].left + (OO.scrollX || OO.pageXOffset), ~~arguments[0].top + (OO.scrollY || OO.pageYOffset)))
      }, MO.prototype.scroll = MO.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === kO(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void TO.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const OO = arguments[0].left,
          DO = arguments[0].top;
        zO.call(this, this, "undefined" === typeof OO ? this.scrollLeft : ~~OO, "undefined" === typeof DO ? this.scrollTop : ~~DO)
      }, MO.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== kO(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : TO.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, MO.prototype.scrollIntoView = function() {
        if (!0 === kO(arguments[0])) return void TO.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const MO = function(OO) {
            for (; OO !== DO.body && !1 === LO(OO);) OO = OO.parentNode || OO.host;
            return OO
          }(this),
          SO = MO.getBoundingClientRect(),
          HO = this.getBoundingClientRect();
        MO !== DO.body ? (zO.call(this, MO, MO.scrollLeft + HO.left - SO.left, MO.scrollTop + HO.top - SO.top), "fixed" !== OO.getComputedStyle(MO).position && OO.scrollBy({
          left: SO.left,
          top: SO.top,
          behavior: "smooth"
        })) : OO.scrollBy({
          left: HO.left,
          top: HO.top,
          behavior: "smooth"
        })
      }
    }
    ju.addCustomEvent = (OO, DO) => {
      if (!Au) throw new Error("please add custom event after start recording");
      Ku({
        type: jI.Custom,
        data: {
          tag: OO,
          payload: DO
        }
      })
    }, ju.freezePage = () => {
      BI.forEach((OO => OO.freeze()))
    }, ju.takeFullSnapshot = OO => {
      if (!Au) throw new Error("please take full snapshot after start recording");
      Uu(OO)
    }, ju.mirror = Ru;
    class yu {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          DO = arguments.length > 1 ? arguments[1] : void 0;
        HO(this, "timeOffset", 0), HO(this, "speed"), HO(this, "actions"), HO(this, "raf", null), HO(this, "lastTimestamp"), this.actions = OO, this.speed = DO.speed
      }
      addAction(OO) {
        const DO = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= OO.delay) this.actions.push(OO);
        else {
          const DO = this.findActionIndex(OO);
          this.actions.splice(DO, 0, OO)
        }
        DO && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const OO = performance.now();
        for (this.timeOffset += (OO - this.lastTimestamp) * this.speed, this.lastTimestamp = OO; this.actions.length;) {
          const OO = this.actions[0];
          if (!(this.timeOffset >= OO.delay)) break;
          this.actions.shift(), OO.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(OO) {
        this.speed = OO
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(OO) {
        let DO = 0,
          MO = this.actions.length - 1;
        for (; DO <= MO;) {
          const TO = Math.floor((DO + MO) / 2);
          if (this.actions[TO].delay < OO.delay) DO = TO + 1;
          else {
            if (!(this.actions[TO].delay > OO.delay)) return TO + 1;
            MO = TO - 1
          }
        }
        return DO
      }
    }

    function iu(OO, DO) {
      if (OO.type === jI.IncrementalSnapshot && OO.data.source === eI.MouseMove && OO.data.positions && OO.data.positions.length) {
        const MO = OO.data.positions[0].timeOffset,
          TO = OO.timestamp + MO;
        return OO.delay = TO - DO, TO - DO
      }
      return OO.delay = OO.timestamp - DO, OO.delay
    }

    function Yu(OO, DO) {
      var MO = "function" == typeof Symbol && OO[Symbol.iterator];
      if (!MO) return OO;
      var TO, SO, HO = MO.call(OO),
        IO = [];
      try {
        for (;
          (void 0 === DO || DO-- > 0) && !(TO = HO.next()).done;) IO.push(TO.value)
      } catch (uO) {
        SO = {
          error: uO
        }
      } finally {
        try {
          TO && !TO.done && (MO = HO.return) && MO.call(HO)
        } finally {
          if (SO) throw SO.error
        }
      }
      return IO
    }
    var Wu, fu;
    (fu = Wu || (Wu = {}))[fu.NotStarted = 0] = "NotStarted", fu[fu.Running = 1] = "Running", fu[fu.Stopped = 2] = "Stopped";
    var Nu = {
      type: "xstate.init"
    };

    function lu(OO) {
      return void 0 === OO ? [] : [].concat(OO)
    }

    function du(OO) {
      return {
        type: "xstate.assign",
        assignment: OO
      }
    }

    function qu(OO, DO) {
      return "string" == typeof(OO = "string" == typeof OO && DO && DO[OO] ? DO[OO] : OO) ? {
        type: OO
      } : "function" == typeof OO ? {
        type: OO.name,
        exec: OO
      } : OO
    }

    function hu(OO) {
      return function(DO) {
        return OO === DO
      }
    }

    function ru(OO) {
      return "string" == typeof OO ? {
        type: OO
      } : OO
    }

    function cu(OO, DO) {
      return {
        value: OO,
        context: DO,
        actions: [],
        changed: !1,
        matches: hu(OO)
      }
    }

    function Ju(OO, DO, MO) {
      var TO = DO,
        SO = !1;
      return [OO.filter((function(OO) {
        if ("xstate.assign" === OO.type) {
          SO = !0;
          var DO = Object.assign({}, TO);
          return "function" == typeof OO.assignment ? DO = OO.assignment(TO, MO) : Object.keys(OO.assignment).forEach((function(SO) {
            DO[SO] = "function" == typeof OO.assignment[SO] ? OO.assignment[SO](TO, MO) : OO.assignment[SO]
          })), TO = DO, !1
        }
        return !0
      })), TO, SO]
    }

    function Bu(OO, DO) {
      void 0 === DO && (DO = {});
      var MO = Yu(Ju(lu(OO.states[OO.initial].entry).map((function(OO) {
          return qu(OO, DO.actions)
        })), OO.context, Nu), 2),
        TO = MO[0],
        SO = MO[1],
        HO = {
          config: OO,
          _options: DO,
          initialState: {
            value: OO.initial,
            actions: TO,
            context: SO,
            matches: hu(OO.initial)
          },
          transition: function(DO, MO) {
            var TO, SO, IO = "string" == typeof DO ? {
                value: DO,
                context: OO.context
              } : DO,
              uO = IO.value,
              kO = IO.context,
              aO = ru(MO),
              QO = OO.states[uO];
            if (QO.on) {
              var LO = lu(QO.on[aO.type]);
              try {
                for (var gO = function(OO) {
                    var DO = "function" == typeof Symbol && Symbol.iterator,
                      MO = DO && OO[DO],
                      TO = 0;
                    if (MO) return MO.call(OO);
                    if (OO && "number" == typeof OO.length) return {
                      next: function() {
                        return OO && TO >= OO.length && (OO = void 0), {
                          value: OO && OO[TO++],
                          done: !OO
                        }
                      }
                    };
                    throw new TypeError(DO ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(LO), zO = gO.next(); !zO.done; zO = gO.next()) {
                  var EO = zO.value;
                  if (void 0 === EO) return cu(uO, kO);
                  var PO = "string" == typeof EO ? {
                      target: EO
                    } : EO,
                    xO = PO.target,
                    XO = PO.actions,
                    pO = void 0 === XO ? [] : XO,
                    wO = PO.cond,
                    CO = void 0 === wO ? function() {
                      return !0
                    } : wO,
                    ZO = void 0 === xO,
                    KO = null != xO ? xO : uO,
                    UO = OO.states[KO];
                  if (CO(kO, aO)) {
                    var sO = Yu(Ju((ZO ? lu(pO) : [].concat(QO.exit, pO, UO.entry).filter((function(OO) {
                        return OO
                      }))).map((function(OO) {
                        return qu(OO, HO._options.actions)
                      })), kO, aO), 3),
                      AO = sO[0],
                      RO = sO[1],
                      jO = sO[2],
                      eO = null != xO ? xO : uO;
                    return {
                      value: eO,
                      context: RO,
                      actions: AO,
                      changed: xO !== uO || AO.length > 0 || jO,
                      matches: hu(eO)
                    }
                  }
                }
              } catch (fu) {
                TO = {
                  error: fu
                }
              } finally {
                try {
                  zO && !zO.done && (SO = gO.return) && SO.call(gO)
                } finally {
                  if (TO) throw TO.error
                }
              }
            }
            return cu(uO, kO)
          }
        };
      return HO
    }
    var mu = function(OO, DO) {
      return OO.actions.forEach((function(MO) {
        var TO = MO.exec;
        return TO && TO(OO.context, DO)
      }))
    };

    function Fu(OO) {
      var DO = OO.initialState,
        MO = Wu.NotStarted,
        TO = new Set,
        SO = {
          _machine: OO,
          send: function(SO) {
            MO === Wu.Running && (DO = OO.transition(DO, SO), mu(DO, ru(SO)), TO.forEach((function(OO) {
              return OO(DO)
            })))
          },
          subscribe: function(OO) {
            return TO.add(OO), OO(DO), {
              unsubscribe: function() {
                return TO.delete(OO)
              }
            }
          },
          start: function(TO) {
            if (TO) {
              var HO = "object" == typeof TO ? TO : {
                context: OO.config.context,
                value: TO
              };
              DO = {
                value: HO.value,
                actions: [],
                context: HO.context,
                matches: hu(HO.value)
              }
            }
            return MO = Wu.Running, mu(DO, Nu), SO
          },
          stop: function() {
            return MO = Wu.Stopped, TO.clear(), SO
          },
          get state() {
            return DO
          },
          get status() {
            return MO
          }
        };
      return SO
    }

    function tu(OO, DO) {
      let {
        getCastFn: MO,
        applyEventsSynchronously: TO,
        emitter: SO
      } = DO;
      return Fu(Bu({
        id: "player",
        context: OO,
        initial: "paused",
        states: {
          playing: {
            on: {
              PAUSE: {
                target: "paused",
                actions: ["pause"]
              },
              CAST_EVENT: {
                target: "playing",
                actions: "castEvent"
              },
              END: {
                target: "paused",
                actions: ["resetLastPlayedEvent", "pause"]
              },
              ADD_EVENT: {
                target: "playing",
                actions: ["addEvent"]
              }
            }
          },
          paused: {
            on: {
              PLAY: {
                target: "playing",
                actions: ["recordTimeOffset", "play"]
              },
              CAST_EVENT: {
                target: "paused",
                actions: "castEvent"
              },
              TO_LIVE: {
                target: "live",
                actions: ["startLive"]
              },
              ADD_EVENT: {
                target: "paused",
                actions: ["addEvent"]
              }
            }
          },
          live: {
            on: {
              ADD_EVENT: {
                target: "live",
                actions: ["addEvent"]
              },
              CAST_EVENT: {
                target: "live",
                actions: ["castEvent"]
              }
            }
          }
        }
      }, {
        actions: {
          castEvent: du({
            lastPlayedEvent: (OO, DO) => "CAST_EVENT" === DO.type ? DO.payload.event : OO.lastPlayedEvent
          }),
          recordTimeOffset: du(((OO, DO) => {
            let MO = OO.timeOffset;
            return "payload" in DO && "timeOffset" in DO.payload && (MO = DO.payload.timeOffset), {
              ...OO,
              timeOffset: MO,
              baselineTime: OO.events[0].timestamp + MO
            }
          })),
          play(OO) {
            var DO;
            const {
              timer: HO,
              events: IO,
              baselineTime: uO,
              lastPlayedEvent: kO
            } = OO;
            HO.clear();
            for (const MO of IO) iu(MO, uO);
            const aO = function(OO, DO) {
              for (let MO = OO.length - 1; MO >= 0; MO--) {
                const TO = OO[MO];
                if (TO.type === jI.Meta && TO.timestamp <= DO) return OO.slice(MO)
              }
              return OO
            }(IO, uO);
            let QO = null == kO ? void 0 : kO.timestamp;
            (null == kO ? void 0 : kO.type) === jI.IncrementalSnapshot && kO.data.source === eI.MouseMove && (QO = kO.timestamp + (null == (DO = kO.data.positions[0]) ? void 0 : DO.timeOffset)), uO < (QO || 0) && SO.emit(fI.PlayBack);
            const LO = new Array;
            for (const TO of aO)
              if (!(QO && QO < uO && (TO.timestamp <= QO || TO === kO)))
                if (TO.timestamp < uO) LO.push(TO);
                else {
                  const OO = MO(TO, !1);
                  HO.addAction({
                    doAction: () => {
                      OO()
                    },
                    delay: TO.delay
                  })
                } TO(LO), SO.emit(fI.Flush), HO.start()
          },
          pause(OO) {
            OO.timer.clear()
          },
          resetLastPlayedEvent: du((OO => ({
            ...OO,
            lastPlayedEvent: null
          }))),
          startLive: du({
            baselineTime: (OO, DO) => (OO.timer.start(), "TO_LIVE" === DO.type && DO.payload.baselineTime ? DO.payload.baselineTime : Date.now())
          }),
          addEvent: du(((OO, DO) => {
            const {
              baselineTime: TO,
              timer: SO,
              events: HO
            } = OO;
            if ("ADD_EVENT" === DO.type) {
              const {
                event: OO
              } = DO.payload;
              iu(OO, TO);
              let IO = HO.length - 1;
              if (!HO[IO] || HO[IO].timestamp <= OO.timestamp) HO.push(OO);
              else {
                let DO = -1,
                  MO = 0;
                for (; MO <= IO;) {
                  const DO = Math.floor((MO + IO) / 2);
                  HO[DO].timestamp <= OO.timestamp ? MO = DO + 1 : IO = DO - 1
                } - 1 === DO && (DO = MO), HO.splice(DO, 0, OO)
              }
              const uO = OO.timestamp < TO,
                kO = MO(OO, uO);
              uO ? kO() : SO.isActive() && SO.addAction({
                doAction: () => {
                  kO()
                },
                delay: OO.delay
              })
            }
            return {
              ...OO,
              events: HO
            }
          }))
        }
      }))
    }
    const ou = new Map;

    function vu(OO, DO) {
      let MO = ou.get(OO);
      return MO || (MO = new Map, ou.set(OO, MO)), MO.has(DO) || MO.set(DO, []), MO.get(DO)
    }

    function Vu(OO, DO, MO) {
      return async TO => {
        if (TO && "object" === typeof TO && "rr_type" in TO) {
          if (MO && (MO.isUnchanged = !1), "ImageBitmap" === TO.rr_type && "args" in TO) {
            const SO = await Vu(OO, DO, MO)(TO.args);
            return await createImageBitmap.apply(null, SO)
          }
          if ("index" in TO) {
            if (MO || null === DO) return TO;
            const {
              rr_type: OO,
              index: SO
            } = TO;
            return vu(DO, OO)[SO]
          }
          if ("args" in TO) {
            const {
              rr_type: SO,
              args: HO
            } = TO;
            return new(0, window[SO])(...await Promise.all(HO.map(Vu(OO, DO, MO))))
          }
          if ("base64" in TO) return function(OO) {
            var DO, MO, TO, SO, HO, IO = .75 * OO.length,
              uO = OO.length,
              kO = 0;
            "=" === OO[OO.length - 1] && (IO--, "=" === OO[OO.length - 2] && IO--);
            var aO = new ArrayBuffer(IO),
              QO = new Uint8Array(aO);
            for (DO = 0; DO < uO; DO += 4) MO = uu[OO.charCodeAt(DO)], TO = uu[OO.charCodeAt(DO + 1)], SO = uu[OO.charCodeAt(DO + 2)], HO = uu[OO.charCodeAt(DO + 3)], QO[kO++] = MO << 2 | TO >> 4, QO[kO++] = (15 & TO) << 4 | SO >> 2, QO[kO++] = (3 & SO) << 6 | 63 & HO;
            return aO
          }(TO.base64);
          if ("src" in TO) {
            const DO = OO.get(TO.src);
            if (DO) return DO;
            {
              const DO = new Image;
              return DO.src = TO.src, OO.set(TO.src, DO), DO
            }
          }
          if ("data" in TO && "Blob" === TO.rr_type) {
            const SO = await Promise.all(TO.data.map(Vu(OO, DO, MO)));
            return new Blob(SO, {
              type: TO.type
            })
          }
        } else if (Array.isArray(TO)) {
          return await Promise.all(TO.map(Vu(OO, DO, MO)))
        }
        return TO
      }
    }
    const bu = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function Gu(OO) {
      let {
        mutation: DO,
        target: MO,
        type: TO,
        imageMap: SO,
        errorHandler: HO
      } = OO;
      try {
        const OO = function(OO, DO) {
          try {
            return DO === YI.WebGL ? OO.getContext("webgl") || OO.getContext("experimental-webgl") : OO.getContext("webgl2")
          } catch (MO) {
            return null
          }
        }(MO, TO);
        if (!OO) return;
        if (DO.setter) return void(OO[DO.property] = DO.args[0]);
        const HO = OO[DO.property],
          IO = await Promise.all(DO.args.map(Vu(SO, OO)));
        ! function(OO, DO) {
          if (!(null == DO ? void 0 : DO.constructor)) return;
          const {
            name: MO
          } = DO.constructor;
          if (!bu.includes(MO)) return;
          const TO = vu(OO, MO);
          TO.includes(DO) || TO.push(DO)
        }(OO, HO.apply(OO, IO))
      } catch (IO) {
        HO(DO, IO)
      }
    }
    async function nu(OO) {
      let {
        event: DO,
        mutation: MO,
        target: TO,
        imageMap: SO,
        canvasEventMap: HO,
        errorHandler: IO
      } = OO;
      try {
        const OO = HO.get(DO) || MO,
          uO = "commands" in OO ? OO.commands : [OO];
        if ([YI.WebGL, YI.WebGL2].includes(MO.type)) {
          for (let OO = 0; OO < uO.length; OO++) {
            const DO = uO[OO];
            await Gu({
              mutation: DO,
              type: MO.type,
              target: TO,
              imageMap: SO,
              errorHandler: IO
            })
          }
          return
        }
        await async function(OO) {
          let {
            event: DO,
            mutations: MO,
            target: TO,
            imageMap: SO,
            errorHandler: HO
          } = OO;
          const IO = TO.getContext("2d");
          if (!IO) return void HO(MO[0], new Error("Canvas context is null"));
          const uO = MO.map((async OO => Promise.all(OO.args.map(Vu(SO, IO)))));
          (await Promise.all(uO)).forEach(((OO, TO) => {
            const uO = MO[TO];
            try {
              if (uO.setter) return void(IO[uO.property] = uO.args[0]);
              const MO = IO[uO.property];
              "drawImage" === uO.property && "string" === typeof uO.args[0] ? (SO.get(DO), MO.apply(IO, uO.args)) : MO.apply(IO, OO)
            } catch (kO) {
              HO(uO, kO)
            }
          }))
        }({
          event: DO,
          mutations: uO,
          target: TO,
          imageMap: SO,
          errorHandler: IO
        })
      } catch (uO) {
        IO(MO, uO)
      }
    }
    class Ok {
      constructor(OO) {
        HO(this, "mediaMap", new Map), HO(this, "warn"), HO(this, "service"), HO(this, "speedService"), HO(this, "emitter"), HO(this, "getCurrentTime"), HO(this, "metadataCallbackMap", new Map), this.warn = OO.warn, this.service = OO.service, this.speedService = OO.speedService, this.emitter = OO.emitter, this.getCurrentTime = OO.getCurrentTime, this.emitter.on(fI.Start, this.start.bind(this)), this.emitter.on(fI.SkipStart, this.start.bind(this)), this.emitter.on(fI.Pause, this.pause.bind(this)), this.emitter.on(fI.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((DO, MO) => {
          this.syncTargetWithState(MO), OO.pause && MO.pause()
        }))
      }
      start() {
        this.syncAllMediaElements()
      }
      pause() {
        this.syncAllMediaElements({
          pause: !0
        })
      }
      seekTo(OO) {
        let {
          time: DO,
          target: MO,
          mediaState: TO
        } = OO;
        if (TO.isPlaying) {
          const OO = (DO - TO.lastInteractionTimeOffset) / 1e3 * TO.playbackRate,
            SO = "duration" in MO && MO.duration;
          if (Number.isNaN(SO)) return void this.waitForMetadata(MO);
          let HO = TO.currentTimeAtLastInteraction + OO;
          MO.loop && !1 !== SO && (HO %= SO), MO.currentTime = HO
        } else MO.pause(), MO.currentTime = TO.currentTimeAtLastInteraction
      }
      waitForMetadata(OO) {
        if (this.metadataCallbackMap.has(OO)) return;
        if (!("addEventListener" in OO)) return;
        const DO = () => {
          this.metadataCallbackMap.delete(OO);
          const DO = this.mediaMap.get(OO);
          DO && this.seekTo({
            time: this.getCurrentTime(),
            target: OO,
            mediaState: DO
          })
        };
        this.metadataCallbackMap.set(OO, DO), OO.addEventListener("loadedmetadata", DO, {
          once: !0
        })
      }
      getMediaStateFromMutation(OO) {
        let {
          target: DO,
          timeOffset: MO,
          mutation: TO
        } = OO;
        const SO = this.mediaMap.get(DO),
          {
            type: HO,
            playbackRate: IO,
            currentTime: uO,
            muted: kO,
            volume: aO,
            loop: QO
          } = TO;
        return {
          isPlaying: HO === WI.Play || HO !== WI.Pause && ((null == SO ? void 0 : SO.isPlaying) || null !== DO.getAttribute("autoplay")),
          currentTimeAtLastInteraction: uO ?? (null == SO ? void 0 : SO.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: MO,
          playbackRate: IO ?? (null == SO ? void 0 : SO.playbackRate) ?? 1,
          volume: aO ?? (null == SO ? void 0 : SO.volume) ?? 1,
          muted: kO ?? (null == SO ? void 0 : SO.muted) ?? null === DO.getAttribute("muted"),
          loop: QO ?? (null == SO ? void 0 : SO.loop) ?? null === DO.getAttribute("loop")
        }
      }
      syncTargetWithState(OO) {
        const DO = this.mediaMap.get(OO);
        if (!DO) return;
        const {
          muted: MO,
          loop: TO,
          volume: SO,
          isPlaying: HO
        } = DO, IO = this.service.state.matches("paused"), uO = DO.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: OO,
            mediaState: DO
          }), OO.volume !== SO && (OO.volume = SO), OO.muted = MO, OO.loop = TO, OO.playbackRate !== uO && (OO.playbackRate = uO), HO && !IO ? OO.play() : OO.pause()
        } catch (kO) {
          this.warn(`Failed to replay media interactions: ${kO.message||kO}`)
        }
      }
      addMediaElements(OO, DO, MO) {
        if (!["AUDIO", "VIDEO"].includes(OO.nodeName)) return;
        const TO = OO,
          SO = MO.getMeta(TO);
        if (!SO || !("attributes" in SO)) return;
        const HO = this.service.state.matches("paused"),
          IO = SO.attributes;
        let uO = !1;
        uO = IO.rr_mediaState ? "played" === IO.rr_mediaState : null !== TO.getAttribute("autoplay"), uO && HO && TO.pause();
        let kO = 1;
        "number" === typeof IO.rr_mediaPlaybackRate && (kO = IO.rr_mediaPlaybackRate);
        let aO = !1;
        aO = "boolean" === typeof IO.rr_mediaMuted ? IO.rr_mediaMuted : null !== TO.getAttribute("muted");
        let QO = !1;
        QO = "boolean" === typeof IO.rr_mediaLoop ? IO.rr_mediaLoop : null !== TO.getAttribute("loop");
        let LO = 1;
        "number" === typeof IO.rr_mediaVolume && (LO = IO.rr_mediaVolume);
        let gO = 0;
        "number" === typeof IO.rr_mediaCurrentTime && (gO = IO.rr_mediaCurrentTime), this.mediaMap.set(TO, {
          isPlaying: uO,
          currentTimeAtLastInteraction: gO,
          lastInteractionTimeOffset: DO,
          playbackRate: kO,
          volume: LO,
          muted: aO,
          loop: QO
        }), this.syncTargetWithState(TO)
      }
      mediaMutation(OO) {
        let {
          target: DO,
          timeOffset: MO,
          mutation: TO
        } = OO;
        this.mediaMap.set(DO, this.getMediaStateFromMutation({
          target: DO,
          timeOffset: MO,
          mutation: TO
        })), this.syncTargetWithState(DO)
      }
      isSupportedMediaElement(OO) {
        return ["AUDIO", "VIDEO"].includes(OO.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Dk(OO, DO) {
      if ("DIALOG" !== OO.nodeName || OO instanceof OH) return;
      const MO = OO,
        TO = MO.open,
        SO = TO && MO.matches("dialog:modal"),
        HO = MO.getAttribute("rr_open_mode"),
        IO = "string" === typeof(null == DO ? void 0 : DO.attributes.open) || "string" === typeof MO.getAttribute("open"),
        uO = "modal" === HO;
      TO && !(SO && "non-modal" === HO || !SO && uO) || (MO.isConnected ? (TO && MO.close(), IO && (uO ? MO.showModal() : MO.show())) : console.warn("dialog is not attached to the dom", MO))
    }

    function Mk(OO, DO) {
      if ("DIALOG" !== OO.nodeName || OO instanceof OH) return;
      const MO = OO;
      MO.isConnected ? null === DO.attributes.open && (MO.removeAttribute("open"), MO.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", MO)
    }
    const Tk = function(OO) {
        return {
          all: OO = OO || new Map,
          on: function(DO, MO) {
            var TO = OO.get(DO);
            TO ? TO.push(MO) : OO.set(DO, [MO])
          },
          off: function(DO, MO) {
            var TO = OO.get(DO);
            TO && (MO ? TO.splice(TO.indexOf(MO) >>> 0, 1) : OO.set(DO, []))
          },
          emit: function(DO, MO) {
            var TO = OO.get(DO);
            TO && TO.slice().map((function(OO) {
              OO(MO)
            })), (TO = OO.get("*")) && TO.slice().map((function(OO) {
              OO(DO, MO)
            }))
          }
        }
      },
      Sk = "[replayer]",
      Hk = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Ik(OO) {
      return OO.type == jI.IncrementalSnapshot && (OO.data.source == eI.TouchMove || OO.data.source == eI.MouseInteraction && OO.data.type == yI.TouchStart)
    }
    class uk {
      constructor(OO, DO) {
        var MO = this;
        if (HO(this, "wrapper"), HO(this, "iframe"), HO(this, "UNSAFE_replayCanvas", !1), HO(this, "service"), HO(this, "speedService"), HO(this, "config"), HO(this, "usingVirtualDom", !1), HO(this, "virtualDom", new KH), HO(this, "mouse"), HO(this, "mouseTail", null), HO(this, "tailPositions", []), HO(this, "emitter", Tk()), HO(this, "nextUserInteractionEvent"), HO(this, "legacy_missingNodeRetryMap", {}), HO(this, "cache", bM()), HO(this, "imageMap", new Map), HO(this, "canvasEventMap", new Map), HO(this, "mirror", RO()), HO(this, "styleMirror", new KI), HO(this, "mediaManager"), HO(this, "firstFullSnapshot", null), HO(this, "newDocumentQueue", []), HO(this, "mousePos", null), HO(this, "touchActive", null), HO(this, "lastMouseDownEvent", null), HO(this, "lastHoveredRootNode"), HO(this, "lastSelectionData", null), HO(this, "constructedStyleMutations", []), HO(this, "adoptedStyleSheets", []), HO(this, "handleResize", (OO => {
            this.iframe.style.display = "inherit";
            for (const DO of [this.mouseTail, this.iframe]) DO && (DO.setAttribute("width", String(OO.width)), DO.setAttribute("height", String(OO.height)))
          })), HO(this, "applyEventsSynchronously", (OO => {
            for (const DO of OO) {
              switch (DO.type) {
                case jI.DomContentLoaded:
                case jI.Load:
                  continue;
                case jI.FullSnapshot:
                case jI.Meta:
                case jI.Plugin:
                case jI.IncrementalSnapshot:
              }
              this.getCastFn(DO, !0)()
            }
          })), HO(this, "getCastFn", (function(OO) {
            let DO, TO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (OO.type) {
              case jI.DomContentLoaded:
              case jI.Load:
                break;
              case jI.Custom:
                DO = () => {
                  MO.emitter.emit(fI.CustomEvent, OO)
                };
                break;
              case jI.Meta:
                DO = () => MO.emitter.emit(fI.Resize, {
                  width: OO.data.width,
                  height: OO.data.height
                });
                break;
              case jI.FullSnapshot:
                DO = () => {
                  var DO;
                  if (MO.firstFullSnapshot) {
                    if (MO.firstFullSnapshot === OO) return void(MO.firstFullSnapshot = !0)
                  } else MO.firstFullSnapshot = !0;
                  MO.mediaManager.reset(), MO.styleMirror.reset(), MO.rebuildFullSnapshot(OO, TO), null == (DO = MO.iframe.contentWindow) || DO.scrollTo(OO.data.initialOffset)
                };
                break;
              case jI.IncrementalSnapshot:
                DO = () => {
                  if (MO.applyIncremental(OO, TO), !TO && (OO === MO.nextUserInteractionEvent && (MO.nextUserInteractionEvent = null, MO.backToNormal()), MO.config.skipInactive && !MO.nextUserInteractionEvent)) {
                    for (const DO of MO.service.state.context.events)
                      if (!(DO.timestamp <= OO.timestamp) && MO.isUserInteraction(DO)) {
                        DO.delay - OO.delay > MO.config.inactivePeriodThreshold * MO.speedService.state.context.timer.speed && (MO.nextUserInteractionEvent = DO);
                        break
                      } if (MO.nextUserInteractionEvent) {
                      const DO = MO.nextUserInteractionEvent.delay - OO.delay,
                        TO = {
                          speed: Math.min(Math.round(DO / 5e3), MO.config.maxSpeed)
                        };
                      MO.speedService.send({
                        type: "FAST_FORWARD",
                        payload: TO
                      }), MO.emitter.emit(fI.SkipStart, TO)
                    }
                  }
                }
            }
            return () => {
              DO && DO();
              for (const DO of MO.config.plugins || []) DO.handler && DO.handler(OO, TO, {
                replayer: MO
              });
              MO.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: OO
                }
              });
              const SO = MO.service.state.context.events.length - 1;
              if (!MO.config.liveMode && OO === MO.service.state.context.events[SO]) {
                const DO = () => {
                  SO < MO.service.state.context.events.length - 1 || (MO.backToNormal(), MO.service.send("END"), MO.emitter.emit(fI.Finish))
                };
                let TO = 50;
                OO.type === jI.IncrementalSnapshot && OO.data.source === eI.MouseMove && OO.data.positions.length && (TO += Math.max(0, -OO.data.positions[0].timeOffset)), setTimeout(DO, TO)
              }
              MO.emitter.emit(fI.EventCast, OO)
            }
          })), !(null == DO ? void 0 : DO.liveMode) && OO.length < 2) throw new Error("Replayer need at least 2 events.");
        const TO = {
          speed: 1,
          maxSpeed: 360,
          root: document.body,
          loadTimeout: 0,
          skipInactive: !1,
          inactivePeriodThreshold: 1e4,
          showWarning: !0,
          showDebug: !1,
          blockClass: "rr-block",
          liveMode: !1,
          insertStyleRules: [],
          triggerFocus: !0,
          UNSAFE_replayCanvas: !1,
          pauseAnimation: !0,
          mouseTail: Hk,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, TO, DO), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(fI.Resize, this.handleResize), this.setupDom();
        for (const HO of this.config.plugins || []) HO.getMirror && HO.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(fI.Flush, (() => {
          if (this.usingVirtualDom) {
            const MO = {
              mirror: this.mirror,
              applyCanvas: (OO, DO, MO) => {
                nu({
                  event: OO,
                  mutation: DO,
                  target: MO,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (OO, DO) => {
                OO.source === eI.StyleSheetRule ? this.applyStyleSheetRule(OO, DO) : OO.source === eI.StyleDeclaration && this.applyStyleDeclaration(OO, DO)
              },
              afterAppend: (OO, DO) => {
                for (const MO of this.config.plugins || []) MO.onBuild && MO.onBuild(OO, {
                  id: DO,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              XH(this.iframe.contentDocument, this.virtualDom, MO, this.virtualDom.mirror)
            } catch (OO) {
              this.warn(OO)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const OO in this.legacy_missingNodeRetryMap) try {
                const DO = this.legacy_missingNodeRetryMap[OO],
                  TO = wH(DO.node, this.mirror, this.virtualDom.mirror);
                XH(TO, DO.node, MO, this.virtualDom.mirror), DO.node = TO
              } catch (DO) {
                this.warn(DO)
              }
            this.constructedStyleMutations.forEach((OO => {
              this.applyStyleSheetMutation(OO)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((OO => {
              this.applyAdoptedStyleSheet(OO)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [OO, DO] = this.lastMouseDownEvent;
            OO.dispatchEvent(DO)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(fI.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const SO = new yu([], {
          speed: this.config.speed
        });
        this.service = tu({
          events: OO.map((OO => DO && DO.unpackFn ? DO.unpackFn(OO) : OO)).sort(((OO, DO) => OO.timestamp - DO.timestamp)),
          timer: SO,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((OO => {
          this.emitter.emit(fI.StateChange, {
            player: OO
          })
        })), this.speedService = Fu(Bu({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: SO
          },
          initial: "normal",
          states: {
            normal: {
              on: {
                FAST_FORWARD: {
                  target: "skipping",
                  actions: ["recordSpeed", "setSpeed"]
                },
                SET_SPEED: {
                  target: "normal",
                  actions: ["setSpeed"]
                }
              }
            },
            skipping: {
              on: {
                BACK_TO_NORMAL: {
                  target: "normal",
                  actions: ["restoreSpeed"]
                },
                SET_SPEED: {
                  target: "normal",
                  actions: ["setSpeed"]
                }
              }
            }
          }
        }, {
          actions: {
            setSpeed: (OO, DO) => {
              "payload" in DO && OO.timer.setSpeed(DO.payload.speed)
            },
            recordSpeed: du({
              normalSpeed: OO => OO.timer.speed
            }),
            restoreSpeed: OO => {
              OO.timer.setSpeed(OO.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((OO => {
          this.emitter.emit(fI.StateChange, {
            speed: OO
          })
        })), this.mediaManager = new Ok({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const IO = this.service.state.context.events.find((OO => OO.type === jI.Meta)),
          uO = this.service.state.context.events.find((OO => OO.type === jI.FullSnapshot));
        if (IO) {
          const {
            width: OO,
            height: DO
          } = IO.data;
          setTimeout((() => {
            this.emitter.emit(fI.Resize, {
              width: OO,
              height: DO
            })
          }), 0)
        }
        uO && setTimeout((() => {
          var OO;
          this.firstFullSnapshot || (this.firstFullSnapshot = uO, this.rebuildFullSnapshot(uO), null == (OO = this.iframe.contentWindow) || OO.scrollTo(uO.data.initialOffset))
        }), 1), this.service.state.context.events.find(Ik) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(OO, DO) {
        return this.emitter.on(OO, DO), this
      }
      off(OO, DO) {
        return this.emitter.off(OO, DO), this
      }
      setConfig(OO) {
        Object.keys(OO).forEach((DO => {
          OO[DO], this.config[DO] = OO[DO]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof OO.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: OO.speed
          }
        }), "undefined" !== typeof OO.mouseTail && (!1 === OO.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const OO = this.service.state.context.events[0],
          DO = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: OO.timestamp,
          endTime: DO.timestamp,
          totalTime: DO.timestamp - OO.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: OO,
          events: DO
        } = this.service.state.context;
        return OO - DO[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var DO, MO;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: OO
          }
        }), null == (MO = null == (DO = this.iframe.contentDocument) ? void 0 : DO.getElementsByTagName("html")[0]) || MO.classList.remove("rrweb-paused"), this.emitter.emit(fI.Start)
      }
      pause(OO) {
        var DO, MO;
        void 0 === OO && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof OO && (this.play(OO), this.service.send({
          type: "PAUSE"
        })), null == (MO = null == (DO = this.iframe.contentDocument) ? void 0 : DO.getElementsByTagName("html")[0]) || MO.classList.add("rrweb-paused"), this.emitter.emit(fI.Pause)
      }
      resume() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(OO), this.emitter.emit(fI.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(fI.Destroy)
      }
      startLive(OO) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: OO
          }
        })
      }
      addEvent(OO) {
        const DO = this.config.unpackFn ? this.config.unpackFn(OO) : OO;
        Ik(DO) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: DO
          }
        })))
      }
      enableInteract() {
        this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
      }
      disableInteract() {
        this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
      }
      resetCache() {
        this.cache = bM()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(OO) {
          var DO;
          if (!OO.root.isConnected) throw new Error(GM);
          const MO = OO.root.ownerDocument.createElement("iframe");
          for (const [SO, HO] of Object.entries(OO.iframeAttributes || {})) "sandbox" !== SO && MO.setAttribute(SO, HO);
          MO.setAttribute("sandbox", "allow-same-origin"), OO.root.appendChild(MO);
          const TO = MO.contentDocument;
          if (!TO || !MO.contentWindow) throw null == (DO = MO.parentNode) || DO.removeChild(MO), new Error(GM);
          return nM.add(TO), MO
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (eu(this.iframe.contentWindow, this.iframe.contentDocument), gI(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const MO = [],
          TO = new Set,
          SO = (DO, SO) => {
            if ("DIALOG" === DO.nodeName && TO.add(DO), this.collectIframeAndAttachDocument(MO, DO), this.mediaManager.isSupportedMediaElement(DO)) {
              const {
                events: MO
              } = this.service.state.context;
              this.mediaManager.addMediaElements(DO, OO.timestamp - MO[0].timestamp, this.mirror)
            }
            for (const OO of this.config.plugins || []) OO.onBuild && OO.onBuild(DO, {
              id: SO,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), ST(OO.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: SO,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), SO(this.iframe.contentDocument, OO.data.node.id);
        for (const {
            mutationInQueue: uO,
            builtNode: kO
          }
          of MO) this.attachDocumentToIframe(uO, kO), this.newDocumentQueue = this.newDocumentQueue.filter((OO => OO !== uO));
        const {
          documentElement: HO,
          head: IO
        } = this.iframe.contentDocument;
        this.insertStyleRules(HO, IO), TO.forEach((OO => Dk(OO))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(fI.FullsnapshotRebuilded, OO), DO || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(OO, DO) {
        var MO;
        const TO = (SO = this.config.blockClass, [`.${SO} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var SO;
        if (this.config.pauseAnimation && TO.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), TO.length)
          if (this.usingVirtualDom) {
            const MO = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(MO, dH(MO, this.virtualDom.unserializedId)), OO.insertBefore(MO, DO), MO.rules.push({
              source: eI.StyleSheetRule,
              adds: TO.map(((OO, DO) => ({
                rule: OO,
                index: DO
              })))
            })
          } else {
            const SO = document.createElement("style");
            OO.insertBefore(SO, DO);
            for (let OO = 0; OO < TO.length; OO++) null == (MO = SO.sheet) || MO.insertRule(TO[OO], OO)
          }
      }
      attachDocumentToIframe(OO, DO) {
        const MO = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          TO = [],
          SO = new Set,
          HO = (OO, HO) => {
            "DIALOG" === OO.nodeName && SO.add(OO), this.collectIframeAndAttachDocument(TO, OO);
            const IO = MO.getMeta(OO);
            if ((null == IO ? void 0 : IO.type) === NI.Element && "HTML" === (null == IO ? void 0 : IO.tagName.toUpperCase())) {
              const {
                documentElement: OO,
                head: MO
              } = DO.contentDocument;
              this.insertStyleRules(OO, MO)
            }
            if (!this.usingVirtualDom)
              for (const DO of this.config.plugins || []) DO.onBuild && DO.onBuild(OO, {
                id: HO,
                replayer: this
              })
          };
        TT(OO.node, {
          doc: DO.contentDocument,
          mirror: MO,
          hackCss: !0,
          skipChild: !1,
          afterAppend: HO,
          cache: this.cache
        }), HO(DO.contentDocument, OO.node.id);
        for (const {
            mutationInQueue: IO,
            builtNode: uO
          }
          of TO) this.attachDocumentToIframe(IO, uO), this.newDocumentQueue = this.newDocumentQueue.filter((OO => OO !== IO));
        SO.forEach((OO => Dk(OO)))
      }
      collectIframeAndAttachDocument(OO, DO) {
        if (PI(DO, this.mirror)) {
          const MO = this.newDocumentQueue.find((OO => OO.parentId === this.mirror.getId(DO)));
          MO && OO.push({
            mutationInQueue: MO,
            builtNode: DO
          })
        }
      }
      waitForStylesheetLoad() {
        var OO;
        const DO = null == (OO = this.iframe.contentDocument) ? void 0 : OO.head;
        if (DO) {
          const OO = new Set;
          let MO, TO = this.service.state;
          const SO = () => {
            TO = this.service.state
          };
          this.emitter.on(fI.Start, SO), this.emitter.on(fI.Pause, SO);
          const HO = () => {
            this.emitter.off(fI.Start, SO), this.emitter.off(fI.Pause, SO)
          };
          DO.querySelectorAll('link[rel="stylesheet"]').forEach((DO => {
            DO.sheet || (OO.add(DO), DO.addEventListener("load", (() => {
              OO.delete(DO), 0 === OO.size && -1 !== MO && (TO.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(fI.LoadStylesheetEnd), MO && clearTimeout(MO), HO())
            })))
          })), OO.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(fI.LoadStylesheetStart), MO = setTimeout((() => {
            TO.matches("playing") && this.play(this.getCurrentTime()), MO = -1, HO()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const OO = [];
        for (const DO of this.service.state.context.events)
          if (DO.type === jI.IncrementalSnapshot && DO.data.source === eI.CanvasMutation) {
            OO.push(this.deserializeAndPreloadCanvasEvents(DO.data, DO));
            ("commands" in DO.data ? DO.data.commands : [DO.data]).forEach((OO => {
              this.preloadImages(OO, DO)
            }))
          } return Promise.all(OO)
      }
      preloadImages(OO, DO) {
        if ("drawImage" === OO.property && "string" === typeof OO.args[0] && !this.imageMap.has(DO)) {
          const OO = document.createElement("canvas"),
            DO = OO.getContext("2d"),
            MO = null == DO ? void 0 : DO.createImageData(OO.width, OO.height);
          null == DO || DO.putImageData(MO, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(OO, DO) {
        if (!this.canvasEventMap.has(DO)) {
          const MO = {
            isUnchanged: !0
          };
          if ("commands" in OO) {
            const TO = await Promise.all(OO.commands.map((async OO => {
              const DO = await Promise.all(OO.args.map(Vu(this.imageMap, null, MO)));
              return {
                ...OO,
                args: DO
              }
            })));
            !1 === MO.isUnchanged && this.canvasEventMap.set(DO, {
              ...OO,
              commands: TO
            })
          } else {
            const TO = await Promise.all(OO.args.map(Vu(this.imageMap, null, MO)));
            !1 === MO.isUnchanged && this.canvasEventMap.set(DO, {
              ...OO,
              args: TO
            })
          }
        }
      }
      applyIncremental(OO, DO) {
        var MO, TO, SO;
        const {
          data: HO
        } = OO;
        switch (HO.source) {
          case eI.Mutation:
            try {
              this.applyMutation(HO, DO)
            } catch (IO) {
              this.warn(`Exception in mutation ${IO.message||IO}`, HO)
            }
            break;
          case eI.Drag:
          case eI.TouchMove:
          case eI.MouseMove:
            if (DO) {
              const OO = HO.positions[HO.positions.length - 1];
              this.mousePos = {
                x: OO.x,
                y: OO.y,
                id: OO.id,
                debugData: HO
              }
            } else HO.positions.forEach((MO => {
              const TO = {
                doAction: () => {
                  this.moveAndHover(MO.x, MO.y, MO.id, DO, HO)
                },
                delay: MO.timeOffset + OO.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(TO)
            })), this.timer.addAction({
              doAction() {},
              delay: OO.delay - (null == (MO = HO.positions[0]) ? void 0 : MO.timeOffset)
            });
            break;
          case eI.MouseInteraction: {
            if (-1 === HO.id) break;
            const OO = new Event(eO(yI[HO.type])),
              MO = this.mirror.fW(HO.id);
            if (!MO) return this.debugNodeNotFound(HO, HO.id);
            this.emitter.emit(fI.MouseInteraction, {
              type: HO.type,
              target: MO
            });
            const {
              triggerFocus: TO
            } = this.config;
            switch (HO.type) {
              case yI.Blur:
                "blur" in MO && MO.blur();
                break;
              case yI.Focus:
                TO && MO.focus && MO.focus({
                  preventScroll: !0
                });
                break;
              case yI.Click:
              case yI.TouchStart:
              case yI.TouchEnd:
              case yI.MouseDown:
              case yI.MouseUp:
                DO ? (HO.type === yI.TouchStart ? this.touchActive = !0 : HO.type === yI.TouchEnd && (this.touchActive = !1), HO.type === yI.MouseDown ? this.lastMouseDownEvent = [MO, OO] : HO.type === yI.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: HO.x || 0,
                  y: HO.y || 0,
                  id: HO.id,
                  debugData: HO
                }) : (HO.type === yI.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(HO.x || 0, HO.y || 0, HO.id, DO, HO), HO.type === yI.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : HO.type === yI.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : HO.type === yI.TouchEnd ? this.mouse.classList.remove("touch-active") : MO.dispatchEvent(OO));
                break;
              case yI.TouchCancel:
                DO ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                MO.dispatchEvent(OO)
            }
            break
          }
          case eI.Scroll:
            if (-1 === HO.id) break;
            if (this.usingVirtualDom) {
              const OO = this.virtualDom.mirror.fW(HO.id);
              if (!OO) return this.debugNodeNotFound(HO, HO.id);
              OO.scrollData = HO;
              break
            }
            this.applyScroll(HO, DO);
            break;
          case eI.ViewportResize:
            this.emitter.emit(fI.Resize, {
              width: HO.width,
              height: HO.height
            });
            break;
          case eI.Input:
            if (-1 === HO.id) break;
            if (this.usingVirtualDom) {
              const OO = this.virtualDom.mirror.fW(HO.id);
              if (!OO) return this.debugNodeNotFound(HO, HO.id);
              OO.inputData = HO;
              break
            }
            this.applyInput(HO);
            break;
          case eI.MediaInteraction: {
            const DO = this.usingVirtualDom ? this.virtualDom.mirror.fW(HO.id) : this.mirror.fW(HO.id);
            if (!DO) return this.debugNodeNotFound(HO, HO.id);
            const MO = DO,
              {
                events: TO
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: MO,
              timeOffset: OO.timestamp - TO[0].timestamp,
              mutation: HO
            });
            break
          }
          case eI.StyleSheetRule:
          case eI.StyleDeclaration:
            this.usingVirtualDom ? HO.styleId ? this.constructedStyleMutations.push(HO) : HO.id && (null == (TO = this.virtualDom.mirror.fW(HO.id)) || TO.rules.push(HO)) : this.applyStyleSheetMutation(HO);
            break;
          case eI.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const DO = this.virtualDom.mirror.fW(HO.id);
              if (!DO) return this.debugNodeNotFound(HO, HO.id);
              DO.canvasMutations.push({
                event: OO,
                mutation: HO
              })
            } else {
              const DO = this.mirror.fW(HO.id);
              if (!DO) return this.debugNodeNotFound(HO, HO.id);
              nu({
                event: OO,
                mutation: HO,
                target: DO,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case eI.Font:
            try {
              const OO = new FontFace(HO.family, HO.buffer ? new Uint8Array(JSON.parse(HO.fontSource)) : HO.fontSource, HO.descriptors);
              null == (SO = this.iframe.contentDocument) || SO.fonts.add(OO)
            } catch (IO) {
              this.warn(IO)
            }
            break;
          case eI.Selection:
            if (DO) {
              this.lastSelectionData = HO;
              break
            }
            this.applySelection(HO);
            break;
          case eI.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(HO) : this.applyAdoptedStyleSheet(HO)
        }
      }
      applyMutation(OO, DO) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && DO && (this.usingVirtualDom = !0, NH(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const kO in this.legacy_missingNodeRetryMap) try {
            const OO = this.legacy_missingNodeRetryMap[kO],
              DO = fH(OO.node, this.virtualDom, this.mirror);
            DO && (OO.node = DO)
          } catch (uO) {
            this.warn(uO)
          }
        const MO = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        OO.removes = OO.removes.filter((DO => !!MO.fW(DO.id) || (this.warnNodeNotFound(OO, DO.id), !1))), OO.removes.forEach((DO => {
          var TO;
          const SO = MO.fW(DO.id);
          if (!SO) return;
          let HO = MO.fW(DO.parentId);
          if (!HO) return this.warnNodeNotFound(OO, DO.parentId);
          if (DO.isShadow && pI(HO) && (HO = HO.shadowRoot), MO.removeNodeFromMap(SO), HO) try {
            HO.removeChild(SO), this.usingVirtualDom && "#text" === SO.nodeName && "STYLE" === HO.nodeName && (null == (TO = HO.rules) ? void 0 : TO.length) > 0 && (HO.rules = [])
          } catch (uO) {
            if (!(uO instanceof DOMException)) throw uO;
            this.warn("parent could not remove child in mutation", HO, SO, OO)
          }
        }));
        const TO = {
            ...this.legacy_missingNodeRetryMap
          },
          SO = [],
          HO = OO => {
            var DO, HO;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let IO = MO.fW(OO.parentId);
            if (!IO) return OO.node.type === NI.Document ? this.newDocumentQueue.push(OO) : SO.push(OO);
            OO.node.isShadow && (pI(IO) || IO.attachShadow({
              mode: "open"
            }), IO = IO.shadowRoot);
            let uO = null,
              kO = null;
            if (OO.previousId && (uO = MO.fW(OO.previousId)), OO.nextId && (kO = MO.fW(OO.nextId)), (OO => {
                let DO = null;
                return OO.nextId && (DO = MO.fW(OO.nextId)), null !== OO.nextId && void 0 !== OO.nextId && -1 !== OO.nextId && !DO
              })(OO)) return SO.push(OO);
            if (OO.node.rootId && !MO.fW(OO.node.rootId)) return;
            const aO = OO.node.rootId ? MO.fW(OO.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (PI(IO, MO)) return void this.attachDocumentToIframe(OO, IO);
            const QO = (OO, DO) => {
                if (!this.usingVirtualDom) {
                  Dk(OO);
                  for (const MO of this.config.plugins || []) MO.onBuild && MO.onBuild(OO, {
                    id: DO,
                    replayer: this
                  })
                }
              },
              LO = TT(OO.node, {
                doc: aO,
                mirror: MO,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: QO
              });
            if (-1 === OO.previousId || -1 === OO.nextId) return void(TO[OO.node.id] = {
              node: LO,
              mutation: OO
            });
            const gO = MO.getMeta(IO);
            if (gO && gO.type === NI.Element && OO.node.type === NI.Text) {
              const OO = Array.isArray(IO.childNodes) ? IO.childNodes : Array.from(IO.childNodes);
              if ("textarea" === gO.tagName)
                for (const DO of OO) DO.nodeType === IO.TEXT_NODE && IO.removeChild(DO);
              else if ("style" === gO.tagName && 1 === OO.length)
                for (const DO of OO) DO.nodeType !== IO.TEXT_NODE || MO.hasNode(DO) || (LO.textContent = DO.textContent, IO.removeChild(DO))
            } else if ((null == gO ? void 0 : gO.type) === NI.Document) {
              const MO = IO;
              OO.node.type === NI.DocumentType && (null == (DO = MO.childNodes[0]) ? void 0 : DO.nodeType) === Node.DOCUMENT_TYPE_NODE && MO.removeChild(MO.childNodes[0]), "HTML" === LO.nodeName && MO.documentElement && MO.removeChild(MO.documentElement)
            }
            if (uO && uO.nextSibling && uO.nextSibling.parentNode ? IO.insertBefore(LO, uO.nextSibling) : kO && kO.parentNode ? IO.contains(kO) ? IO.insertBefore(LO, kO) : IO.insertBefore(LO, null) : IO.appendChild(LO), QO(LO, OO.node.id), this.usingVirtualDom && "#text" === LO.nodeName && "STYLE" === IO.nodeName && (null == (HO = IO.rules) ? void 0 : HO.length) > 0 && (IO.rules = []), PI(LO, this.mirror)) {
              const OO = this.mirror.getId(LO),
                DO = this.newDocumentQueue.find((DO => DO.parentId === OO));
              DO && (this.attachDocumentToIframe(DO, LO), this.newDocumentQueue = this.newDocumentQueue.filter((OO => OO !== DO)))
            }(OO.previousId || OO.nextId) && this.legacy_resolveMissingNode(TO, IO, LO, OO)
          };
        OO.adds.forEach((OO => {
          HO(OO)
        }));
        const IO = Date.now();
        for (; SO.length;) {
          const OO = zI(SO);
          if (SO.length = 0, Date.now() - IO > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", OO);
            break
          }
          for (const DO of OO) {
            MO.fW(DO.value.parentId) ? EI(DO, (OO => {
              HO(OO)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", DO)
          }
        }
        Object.keys(TO).length && Object.assign(this.legacy_missingNodeRetryMap, TO), ZI(OO.texts).forEach((DO => {
          var TO;
          const SO = MO.fW(DO.id);
          if (!SO) {
            if (OO.removes.find((OO => OO.id === DO.id))) return;
            return this.warnNodeNotFound(OO, DO.id)
          }
          const HO = SO.parentElement;
          if (DO.value && HO && "STYLE" === HO.tagName ? SO.textContent = VM(DO.value, this.cache) : SO.textContent = DO.value, this.usingVirtualDom) {
            const OO = SO.parentNode;
            (null == (TO = null == OO ? void 0 : OO.rules) ? void 0 : TO.length) > 0 && (OO.rules = [])
          }
        })), OO.attributes.forEach((DO => {
          var TO;
          const SO = MO.fW(DO.id);
          if (!SO) {
            if (OO.removes.find((OO => OO.id === DO.id))) return;
            return this.warnNodeNotFound(OO, DO.id)
          }
          for (const OO in DO.attributes)
            if ("string" === typeof OO) {
              const IO = DO.attributes[OO];
              if (null === IO) SO.removeAttribute(OO), "open" === OO && Mk(SO, DO);
              else if ("string" === typeof IO) try {
                if ("_cssText" === OO && ("LINK" === SO.nodeName || "STYLE" === SO.nodeName)) try {
                  const OO = MO.getMeta(SO),
                    TO = TT({
                      ...OO,
                      attributes: {
                        ...OO.attributes,
                        ...DO.attributes
                      }
                    }, {
                      doc: SO.ownerDocument,
                      mirror: MO,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(OO.attributes, DO.attributes);
                  const HO = SO.nextSibling,
                    IO = SO.parentNode;
                  if (TO && IO) {
                    IO.removeChild(SO), IO.insertBefore(TO, HO), MO.replace(DO.id, TO);
                    break
                  }
                } catch (HO) {}
                if ("value" === OO && "TEXTAREA" === SO.nodeName) {
                  const OO = SO;
                  OO.childNodes.forEach((DO => OO.removeChild(DO)));
                  const DO = null == (TO = SO.ownerDocument) ? void 0 : TO.createTextNode(IO);
                  DO && OO.appendChild(DO)
                } else SO.setAttribute(OO, IO);
                "rr_open_mode" === OO && "DIALOG" === SO.nodeName && Dk(SO, DO)
              } catch (uO) {
                this.warn("An error occurred may due to the checkout feature.", uO)
              } else if ("style" === OO) {
                const OO = IO,
                  DO = SO;
                for (const MO in OO)
                  if (!1 === OO[MO]) DO.style.removeProperty(MO);
                  else if (OO[MO] instanceof Array) {
                  const TO = OO[MO];
                  DO.style.setProperty(MO, TO[0], TO[1])
                } else {
                  const TO = OO[MO];
                  DO.style.setProperty(MO, TO)
                }
              }
            }
        }))
      }
      applyScroll(OO, DO) {
        var MO, TO;
        const SO = this.mirror.fW(OO.id);
        if (!SO) return this.debugNodeNotFound(OO, OO.id);
        const HO = this.mirror.getMeta(SO);
        if (SO === this.iframe.contentDocument) null == (MO = this.iframe.contentWindow) || MO.scrollTo({
          top: OO.y,
          left: OO.x,
          behavior: DO ? "auto" : "smooth"
        });
        else if ((null == HO ? void 0 : HO.type) === NI.Document) null == (TO = SO.defaultView) || TO.scrollTo({
          top: OO.y,
          left: OO.x,
          behavior: DO ? "auto" : "smooth"
        });
        else try {
          SO.scrollTo({
            top: OO.y,
            left: OO.x,
            behavior: DO ? "auto" : "smooth"
          })
        } catch (IO) {}
      }
      applyInput(OO) {
        const DO = this.mirror.fW(OO.id);
        if (!DO) return this.debugNodeNotFound(OO, OO.id);
        try {
          DO.checked = OO.isChecked, DO.value = OO.text
        } catch (MO) {}
      }
      applySelection(OO) {
        try {
          const DO = new Set,
            MO = OO.nL.map((OO => {
              let {
                start: MO,
                startOffset: TO,
                end: SO,
                endOffset: HO
              } = OO;
              const IO = this.mirror.fW(MO),
                uO = this.mirror.fW(SO);
              if (!IO || !uO) return;
              const kO = new Range;
              kO.setStart(IO, TO), kO.setEnd(uO, HO);
              const aO = IO.ownerDocument,
                QO = null == aO ? void 0 : aO.getSelection();
              return QO && DO.add(QO), {
                range: kO,
                selection: QO
              }
            }));
          DO.forEach((OO => OO.removeAllRanges())), MO.forEach((OO => {
            var DO;
            return OO && (null == (DO = OO.selection) ? void 0 : DO.addRange(OO.range))
          }))
        } catch (DO) {}
      }
      applyStyleSheetMutation(OO) {
        var DO;
        let MO = null;
        OO.styleId ? MO = this.styleMirror.getStyle(OO.styleId) : OO.id && (MO = (null == (DO = this.mirror.fW(OO.id)) ? void 0 : DO.sheet) || null), MO && (OO.source === eI.StyleSheetRule ? this.applyStyleSheetRule(OO, MO) : OO.source === eI.StyleDeclaration && this.applyStyleDeclaration(OO, MO))
      }
      applyStyleSheetRule(OO, DO) {
        var MO, TO, SO, HO;
        if (null == (MO = OO.adds) || MO.forEach((OO => {
            let {
              rule: MO,
              index: TO
            } = OO;
            try {
              if (Array.isArray(TO)) {
                const {
                  positions: OO,
                  index: SO
                } = CI(TO), HO = wI(DO.cssRules, OO);
                null == HO || HO.insertRule(MO, SO)
              } else {
                const OO = void 0 === TO ? void 0 : Math.min(TO, DO.cssRules.length);
                null == DO || DO.insertRule(MO, OO)
              }
            } catch (SO) {}
          })), null == (TO = OO.removes) || TO.forEach((OO => {
            let {
              index: MO
            } = OO;
            try {
              if (Array.isArray(MO)) {
                const {
                  positions: OO,
                  index: TO
                } = CI(MO), SO = wI(DO.cssRules, OO);
                null == SO || SO.deleteRule(TO || 0)
              } else null == DO || DO.deleteRule(MO)
            } catch (TO) {}
          })), "string" === typeof OO.replace) try {
          null == (SO = DO.replace) || SO.call(DO, OO.replace)
        } catch (IO) {}
        if ("string" === typeof OO.replaceSync) try {
          null == (HO = DO.replaceSync) || HO.call(DO, OO.replaceSync)
        } catch (IO) {}
      }
      applyStyleDeclaration(OO, DO) {
        if (OO.set) {
          const MO = wI(DO.rules, OO.index);
          (null == MO ? void 0 : MO.style) && MO.style.setProperty(OO.set.property, OO.set.value, OO.set.priority)
        }
        if (OO.remove) {
          const MO = wI(DO.rules, OO.index);
          (null == MO ? void 0 : MO.style) && MO.style.removeProperty(OO.remove.property)
        }
      }
      applyAdoptedStyleSheet(OO) {
        var DO;
        const MO = this.mirror.fW(OO.id);
        if (!MO) return;
        null == (DO = OO.styles) || DO.forEach((OO => {
          var DO;
          let TO = null,
            SO = null;
          if (pI(MO) ? SO = (null == (DO = MO.ownerDocument) ? void 0 : DO.defaultView) || null : "#document" === MO.nodeName && (SO = MO.defaultView), SO) try {
            TO = new SO.CSSStyleSheet, this.styleMirror.add(TO, OO.styleId), this.applyStyleSheetRule({
              source: eI.StyleSheetRule,
              adds: OO.rules
            }, TO)
          } catch (HO) {}
        }));
        let TO = 0;
        const SO = (OO, DO) => {
          const MO = DO.map((OO => this.styleMirror.getStyle(OO))).filter((OO => null !== OO));
          pI(OO) ? OO.shadowRoot.adoptedStyleSheets = MO : "#document" === OO.nodeName && (OO.adoptedStyleSheets = MO), MO.length !== DO.length && TO < 10 && (setTimeout((() => SO(OO, DO)), 0 + 100 * TO), TO++)
        };
        SO(MO, OO.styleIds)
      }
      legacy_resolveMissingNode(OO, DO, MO, TO) {
        const {
          previousId: SO,
          nextId: HO
        } = TO, IO = SO && OO[SO], uO = HO && OO[HO];
        if (IO) {
          const {
            node: TO,
            mutation: SO
          } = IO;
          DO.insertBefore(TO, MO), delete OO[SO.node.id], delete this.legacy_missingNodeRetryMap[SO.node.id], (SO.previousId || SO.nextId) && this.legacy_resolveMissingNode(OO, DO, TO, SO)
        }
        if (uO) {
          const {
            node: TO,
            mutation: SO
          } = uO;
          DO.insertBefore(TO, MO.nextSibling), delete OO[SO.node.id], delete this.legacy_missingNodeRetryMap[SO.node.id], (SO.previousId || SO.nextId) && this.legacy_resolveMissingNode(OO, DO, TO, SO)
        }
      }
      moveAndHover(OO, DO, MO, TO, SO) {
        const HO = this.mirror.fW(MO);
        if (!HO) return this.debugNodeNotFound(SO, MO);
        const IO = XI(HO, this.iframe),
          uO = OO * IO.absoluteScale + IO.x,
          kO = DO * IO.absoluteScale + IO.y;
        this.mouse.style.left = `${uO}px`, this.mouse.style.top = `${kO}px`, TO || this.drawMouseTail({
          x: uO,
          y: kO
        }), this.hoverElements(HO)
      }
      drawMouseTail(OO) {
        if (!this.mouseTail) return;
        const {
          lineCap: DO,
          lineWidth: MO,
          strokeStyle: TO,
          duration: SO
        } = !0 === this.config.mouseTail ? Hk : Object.assign({}, Hk, this.config.mouseTail), HO = () => {
          if (!this.mouseTail) return;
          const OO = this.mouseTail.getContext("2d");
          OO && this.tailPositions.length && (OO.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), OO.beginPath(), OO.lineWidth = MO, OO.lineCap = DO, OO.strokeStyle = TO, OO.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((DO => OO.lineTo(DO.x, DO.y))), OO.stroke())
        };
        this.tailPositions.push(OO), HO(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((DO => DO !== OO)), HO()
        }), SO / this.speedService.state.context.timer.speed)
      }
      hoverElements(OO) {
        var DO;
        null == (DO = this.lastHoveredRootNode || this.iframe.contentDocument) || DO.querySelectorAll(".\\:hover").forEach((OO => {
          OO.classList.remove(":hover")
        })), this.lastHoveredRootNode = OO.getRootNode();
        let MO = OO;
        for (; MO;) MO.classList && MO.classList.add(":hover"), MO = MO.parentElement
      }
      isUserInteraction(OO) {
        return OO.type === jI.IncrementalSnapshot && (OO.data.source > eI.Mutation && OO.data.source <= eI.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(fI.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(OO, DO) {
        this.warn(`Node with id '${DO}' not found. `, OO)
      }
      warnCanvasMutationFailed(OO, DO) {
        this.warn("Has error on canvas update", DO, "canvas mutation:", OO)
      }
      debugNodeNotFound(OO, DO) {
        this.debug(`Node with id '${DO}' not found. `, OO)
      }
      warn() {
        if (this.config.showWarning) {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          this.config.logger.warn(Sk, ...DO)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          this.config.logger.log(Sk, ...DO)
        }
      }
    }
    const {
      addCustomEvent: kk
    } = ju, {
      freezePage: ak
    } = ju, {
      takeFullSnapshot: Qk
    } = ju
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);