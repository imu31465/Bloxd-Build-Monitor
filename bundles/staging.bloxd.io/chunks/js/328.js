/*! For license information please see gn1nl.328.ee7bb3fd.chunk.js.LICENSE.txt */
export const id = 328;
export const ids = [328];
export const modules = {
  44280: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => zp,
      i: () => Jp,
      l: () => WN
    });
    var tU, aU = Object.defineProperty,
      gU = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? aU(UU, uU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FU
      }) : UU[uU] = FU)(UU, "symbol" !== typeof uU ? uU + "" : uU, FU),
      pU = Object.defineProperty,
      nU = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? pU(UU, uU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FU
      }) : UU[uU] = FU)(UU, "symbol" !== typeof uU ? uU + "" : uU, FU),
      NU = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(NU || {});
    const dU = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      AU = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      oU = {},
      WU = {};

    function KU(UU) {
      if (oU[UU]) return oU[UU];
      const uU = globalThis[UU],
        FU = uU.prototype,
        tU = UU in dU ? dU[UU] : void 0,
        aU = Boolean(tU && tU.every((UU => {
          var uU, tU;
          return Boolean(null == (tU = null == (uU = Object.getOwnPropertyDescriptor(FU, UU)) ? void 0 : uU.get) ? void 0 : tU.toString().includes("[native code]"))
        }))),
        gU = UU in AU ? AU[UU] : void 0,
        pU = Boolean(gU && gU.every((UU => {
          var uU;
          return "function" === typeof FU[UU] && (null == (uU = FU[UU]) ? void 0 : uU.toString().includes("[native code]"))
        })));
      if (aU && pU && !globalThis.Zone) return oU[UU] = uU.prototype, uU.prototype;
      try {
        const tU = document.createElement("iframe");
        tU.style.display = "none", document.body.appendChild(tU);
        const aU = tU.contentWindow;
        if (!aU) return uU.prototype;
        const gU = aU[UU].prototype;
        if (!gU) return tU.remove(), FU;
        const pU = navigator.userAgent;
        return pU.includes("Safari") && !pU.includes("Chrome") ? (tU.classList.add("rr-block"), tU.setAttribute("__rrwebUntaintedMutationObserver", ""), WU[UU] = () => tU.remove()) : tU.remove(), oU[UU] = gU
      } catch {
        return FU
      }
    }
    const xU = {};

    function LU(UU, uU, FU) {
      var tU, aU;
      const gU = null == (tU = xU[UU]) ? void 0 : tU[FU];
      if (gU) return gU.call(uU);
      const pU = KU(UU),
        nU = null == (aU = Object.getOwnPropertyDescriptor(pU, FU)) ? void 0 : aU.get;
      return nU ? ((xU[UU] || (xU[UU] = {}))[FU] = nU, nU.call(uU)) : uU[FU]
    }
    const eU = {};

    function bU(UU, uU, FU) {
      const tU = `${UU}.${String(FU)}`;
      if (eU[tU]) return eU[tU].bind(uU);
      const aU = KU(UU)[FU];
      return "function" !== typeof aU ? uU[FU] : (eU[tU] = aU, aU.bind(uU))
    }
    let qU = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (qU = () => (new Date).getTime());
    const CU = {
      ownerDocument: function(UU) {
        return LU("Node", UU, "ownerDocument")
      },
      childNodes: function(UU) {
        return LU("Node", UU, "childNodes")
      },
      parentNode: function(UU) {
        return LU("Node", UU, "parentNode")
      },
      parentElement: function(UU) {
        return LU("Node", UU, "parentElement")
      },
      textContent: function(UU) {
        return LU("Node", UU, "textContent")
      },
      firstChild: function(UU) {
        return LU("Node", UU, "firstChild")
      },
      lastChild: function(UU) {
        return LU("Node", UU, "lastChild")
      },
      nextSibling: function(UU) {
        return LU("Node", UU, "nextSibling")
      },
      previousSibling: function(UU) {
        return LU("Node", UU, "previousSibling")
      },
      contains: function(UU, uU) {
        return bU("Node", UU, "contains")(uU)
      },
      getRootNode: function(UU) {
        return bU("Node", UU, "getRootNode")()
      },
      host: function(UU) {
        return UU && "host" in UU ? LU("ShadowRoot", UU, "host") : null
      },
      styleSheets: function(UU) {
        return UU.styleSheets
      },
      shadowRoot: function(UU) {
        return UU && "shadowRoot" in UU ? LU("Element", UU, "shadowRoot") : null
      },
      querySelector: function(UU, uU) {
        return LU("Element", UU, "querySelector")(uU)
      },
      querySelectorAll: function(UU, uU) {
        return LU("Element", UU, "querySelectorAll")(uU)
      },
      nowTimestamp: qU,
      mutationObserverCtor: function() {
        return [KU("MutationObserver").constructor, WU.MutationObserver ?? (() => {})]
      },
      patch: function(UU, uU, FU) {
        try {
          if (!(uU in UU)) return () => {};
          const tU = UU[uU],
            aU = FU(tU);
          return "function" === typeof aU && (aU.prototype = aU.prototype || {}, Object.defineProperties(aU, {
            __rrweb_original__: {
              enumerable: !1,
              value: tU
            }
          })), UU[uU] = aU, () => {
            UU[uU] = tU
          }
        } catch {
          return () => {}
        }
      }
    };

    function vU(UU) {
      return UU.nodeType === UU.ELEMENT_NODE
    }

    function iU(UU) {
      const uU = UU && "host" in UU && "mode" in UU && CU.host(UU) || null;
      return Boolean(uU && "shadowRoot" in uU && CU.shadowRoot(uU) === UU)
    }

    function sU(UU) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(UU)
    }

    function GU(UU) {
      try {
        const FU = UU.rules || UU.cssRules;
        if (!FU) return null;
        let tU = UU.href;
        !tU && UU.ownerNode && (tU = UU.ownerNode.baseURI);
        const aU = Array.from(FU, (UU => PU(UU, tU))).join("");
        return (uU = aU).includes(" background-clip: text;") && !uU.includes(" -webkit-background-clip: text;") && (uU = uU.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), uU
      } catch (FU) {
        return null
      }
      var uU
    }

    function PU(UU, uU) {
      if (function(UU) {
          return "styleSheet" in UU
        }(UU)) {
        let uU;
        try {
          uU = GU(UU.styleSheet) || function(UU) {
            const {
              cssText: uU
            } = UU;
            if (uU.split('"').length < 3) return uU;
            const FU = ["@import", `url(${JSON.stringify(UU.href)})`];
            return "" === UU.layerName ? FU.push("layer") : UU.layerName && FU.push(`layer(${UU.layerName})`), UU.supportsText && FU.push(`supports(${UU.supportsText})`), UU.media.length && FU.push(UU.media.mediaText), FU.join(" ") + ";"
          }(UU)
        } catch (FU) {
          uU = UU.cssText
        }
        return UU.styleSheet.href ? IU(uU, UU.styleSheet.href) : uU
      } {
        let FU = UU.cssText;
        return function(UU) {
          return "selectorText" in UU
        }(UU) && UU.selectorText.includes(":") && (FU = function(UU) {
          const uU = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return UU.replace(uU, "$1\\$2")
        }(FU)), uU ? IU(FU, uU) : FU
      }
    }
    class hU {
      constructor() {
        nU(this, "idNodeMap", new Map), nU(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var uU;
        if (!UU) return -1;
        return (null == (uU = this.getMeta(UU)) ? void 0 : uU.id) ?? -1
      }
      rgU(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const uU = this.getId(UU);
        this.idNodeMap.delete(uU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, uU) {
        const FU = uU.id;
        this.idNodeMap.set(FU, UU), this.nodeMetaMap.set(UU, uU)
      }
      replace(UU, uU) {
        const FU = this.rgU(UU);
        if (FU) {
          const UU = this.nodeMetaMap.get(FU);
          UU && this.nodeMetaMap.set(uU, UU)
        }
        this.idNodeMap.set(UU, uU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function EU() {
      return new hU
    }

    function yU(UU) {
      let {
        element: uU,
        maskInputOptions: FU,
        tagName: tU,
        type: aU,
        value: gU,
        maskInputFn: pU
      } = UU, nU = gU || "";
      const NU = aU && cU(aU);
      return (FU[tU.toLowerCase()] || NU && FU[NU]) && (nU = pU ? pU(nU, uU) : "*".repeat(nU.length)), nU
    }

    function cU(UU) {
      return UU.toLowerCase()
    }
    const zU = "__rrweb_original__";

    function JU(UU) {
      const uU = UU.type;
      return UU.hasAttribute("data-rr-is-password") ? "password" : uU ? cU(uU) : null
    }

    function SU(UU, uU) {
      let FU;
      try {
        FU = new URL(UU, uU ?? window.location.href)
      } catch (aU) {
        return null
      }
      const tU = FU.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == tU ? void 0 : tU[1]) ?? null
    }
    const ZU = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      jU = /^(?:[a-z+]+:)?\/\//i,
      QU = /^www\..*/i,
      rU = /^(data:)([^,]*),(.*)/i;

    function IU(UU, uU) {
      return (UU || "").replace(ZU, ((UU, FU, tU, aU, gU, pU) => {
        const nU = tU || gU || pU,
          NU = FU || aU || "";
        if (!nU) return UU;
        if (jU.test(nU) || QU.test(nU)) return `url(${NU}${nU}${NU})`;
        if (rU.test(nU)) return `url(${NU}${nU}${NU})`;
        if ("/" === nU[0]) return `url(${NU}${function(UU){let uU="";return uU=UU.indexOf("//")>-1?UU.split("/").slice(0,3).join("/"):UU.split("/")[0],uU=uU.split("?")[0],uU}(uU)+nU}${NU})`;
        const dU = nU.split("#")[0],
          AU = nU.substring(dU.length),
          oU = uU.split("#")[0].split("/"),
          WU = dU.split("/");
        oU.pop();
        for (const uU of WU) "." !== uU && (".." === uU ? oU.pop() : oU.push(uU));
        return `url(${NU}${oU.join("/")}${AU}${NU})`
      }))
    }
    const kU = "(?:/\\*[^*]*\\*/)|[\\s;]",
      BU = new RegExp(`${kU}|\\b(0)px?`, "g"),
      MU = new RegExp(kU, "g");

    function XU(UU) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? UU.replace(MU, "") : UU.replace(BU, "$1")
    }

    function RU(UU, uU) {
      return function(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = Array.from(uU.childNodes),
          aU = [];
        let gU = 0;
        if (tU.length > 1 && UU && "string" === typeof UU) {
          let uU = XU(UU, FU);
          const pU = uU.length / UU.length;
          for (let nU = 1; nU < tU.length; nU++)
            if (tU[nU].textContent && "string" === typeof tU[nU].textContent) {
              const NU = XU(tU[nU].textContent, FU),
                dU = 100;
              let AU = 3;
              for (; AU < NU.length && (NU[AU].match(/[a-zA-Z0-9]/) || -1 !== NU.indexOf(NU.substring(0, AU), 1)); AU++);
              for (; AU < NU.length; AU++) {
                let oU = NU.substring(0, AU),
                  WU = uU.split(oU),
                  KU = -1;
                if (2 === WU.length) KU = WU[0].length;
                else if (WU.length > 2 && "" === WU[0] && "" !== tU[nU - 1].textContent) KU = uU.indexOf(oU, 1);
                else if (1 === WU.length) {
                  if (oU = oU.substring(0, oU.length - 1), WU = uU.split(oU), WU.length <= 1) return aU.push(UU), aU;
                  AU = dU + 1
                } else AU === NU.length - 1 && (KU = uU.indexOf(oU));
                if (WU.length >= 2 && AU > dU) {
                  const UU = tU[nU - 1].textContent;
                  if (UU && "string" === typeof UU) {
                    const FU = XU(UU).length;
                    KU = uU.indexOf(oU, FU)
                  } - 1 === KU && (KU = WU[0].length)
                }
                if (-1 !== KU) {
                  let nU = Math.floor(KU / pU);
                  for (; nU > 0 && nU < UU.length;) {
                    if (gU += 1, gU > 50 * tU.length) return aU.push(UU), aU;
                    const NU = XU(UU.substring(0, nU), FU);
                    if (NU.length === KU) {
                      aU.push(UU.substring(0, nU)), UU = UU.substring(nU), uU = uU.substring(KU);
                      break
                    }
                    NU.length < KU ? nU += Math.max(1, Math.floor((KU - NU.length) / pU)) : nU -= Math.max(1, Math.floor((NU.length - KU) * pU))
                  }
                  break
                }
              }
            }
        }
        return aU.push(UU), aU
      }(UU, uU).join("/* rr_split */")
    }
    let fU = 1;
    const lU = new RegExp("[^a-z0-9-_:]");

    function OU() {
      return fU++
    }
    let TU, HU;
    const mU = /^[^ \t\n\r\u000c]+/,
      wU = /^[, \t\n\r\u000c]+/;
    const YU = new WeakMap;

    function VU(UU, uU) {
      return uU && "" !== uU.trim() ? Uu(UU, uU) : uU
    }

    function DU(UU) {
      return Boolean("svg" === UU.tagName || UU.ownerSVGElement)
    }

    function Uu(UU, uU) {
      let FU = YU.get(UU);
      if (FU || (FU = UU.createElement("a"), YU.set(UU, FU)), uU) {
        if (uU.startsWith("blob:") || uU.startsWith("data:")) return uU
      } else uU = "";
      return FU.setAttribute("href", uU), FU.href
    }

    function uu(UU, uU, FU, tU) {
      return tU ? "src" === FU || "href" === FU && ("use" !== uU || "#" !== tU[0]) || "xlink:href" === FU && "#" !== tU[0] || "background" === FU && ["table", "td", "th"].includes(uU) ? VU(UU, tU) : "srcset" === FU ? function(UU, uU) {
        if ("" === uU.trim()) return uU;
        let FU = 0;

        function tU(UU) {
          let tU;
          const aU = UU.exec(uU.substring(FU));
          return aU ? (tU = aU[0], FU += tU.length, tU) : ""
        }
        const aU = [];
        for (; tU(wU), !(FU >= uU.length);) {
          let gU = tU(mU);
          if ("," === gU.slice(-1)) gU = VU(UU, gU.substring(0, gU.length - 1)), aU.push(gU);
          else {
            let tU = "";
            gU = VU(UU, gU);
            let pU = !1;
            for (;;) {
              const UU = uU.charAt(FU);
              if ("" === UU) {
                aU.push((gU + tU).trim());
                break
              }
              if (pU) ")" === UU && (pU = !1);
              else {
                if ("," === UU) {
                  FU += 1, aU.push((gU + tU).trim());
                  break
                }
                "(" === UU && (pU = !0)
              }
              tU += UU, FU += 1
            }
          }
        }
        return aU.join(", ")
      }(UU, tU) : "style" === FU ? IU(tU, Uu(UU)) : "object" === uU && "data" === FU ? VU(UU, tU) : tU : tU
    }

    function Fu(UU, uU, FU) {
      return ["video", "audio"].includes(UU) && "autoplay" === cU(uU)
    }

    function tu(UU, uU, FU) {
      if (!UU) return !1;
      if (UU.nodeType !== UU.ELEMENT_NODE) return !!FU && tu(CU.parentNode(UU), uU, FU);
      for (let tU = UU.classList.length; tU--;) {
        const FU = UU.classList[tU];
        if (uU.test(FU)) return !0
      }
      return !!FU && tu(CU.parentNode(UU), uU, FU)
    }

    function au(UU, uU, FU, tU) {
      let aU;
      if (vU(UU)) {
        if (aU = UU, !CU.childNodes(aU).length) return !1
      } else {
        if (null === CU.parentElement(UU)) return !1;
        aU = CU.parentElement(UU)
      }
      try {
        if ("string" === typeof uU) {
          if (tU) {
            if (aU.closest(`.${uU}`)) return !0
          } else if (aU.classList.contains(uU)) return !0
        } else if (tu(aU, uU, tU)) return !0;
        if (FU)
          if (tU) {
            if (aU.closest(FU)) return !0
          } else if (aU.matches(FU)) return !0
      } catch (gU) {}
      return !1
    }

    function gu(UU, uU) {
      const {
        doc: FU,
        mirror: tU,
        blockClass: aU,
        blockSelector: gU,
        needsMask: pU,
        inlineStylesheet: nU,
        maskInputOptions: dU = {},
        maskTextFn: AU,
        maskInputFn: oU,
        dataURLOptions: WU = {},
        inlineImages: KU,
        recordCanvas: xU,
        keepIframeSrcFn: LU,
        newlyAddedElement: eU = !1,
        cssCaptured: bU = !1
      } = uU, qU = function(UU, uU) {
        if (!uU.hasNode(UU)) return;
        const FU = uU.getId(UU);
        return 1 === FU ? void 0 : FU
      }(FU, tU);
      switch (UU.nodeType) {
        case UU.DOCUMENT_NODE:
          return "CSS1Compat" !== UU.compatMode ? {
            type: NU.Document,
            childNodes: [],
            compatMode: UU.compatMode
          } : {
            type: NU.Document,
            childNodes: []
          };
        case UU.DOCUMENT_TYPE_NODE:
          return {
            type: NU.DocumentType, name: UU.name, publicId: UU.publicId, systemId: UU.systemId, rootId: qU
          };
        case UU.ELEMENT_NODE:
          return function(UU, uU) {
            const {
              doc: FU,
              blockClass: tU,
              blockSelector: aU,
              inlineStylesheet: gU,
              maskInputOptions: pU = {},
              maskInputFn: nU,
              dataURLOptions: dU = {},
              inlineImages: AU,
              recordCanvas: oU,
              keepIframeSrcFn: WU,
              newlyAddedElement: KU = !1,
              rootId: xU
            } = uU, LU = function(UU, uU, FU) {
              try {
                if ("string" === typeof uU) {
                  if (UU.classList.contains(uU)) return !0
                } else
                  for (let FU = UU.classList.length; FU--;) {
                    const tU = UU.classList[FU];
                    if (uU.test(tU)) return !0
                  }
                if (FU) return UU.matches(FU)
              } catch (tU) {}
              return !1
            }(UU, tU, aU), eU = function(UU) {
              if (UU instanceof HTMLFormElement) return "form";
              const uU = cU(UU.tagName);
              return lU.test(uU) ? "div" : uU
            }(UU);
            let bU = {};
            const qU = UU.attributes.length;
            for (let NU = 0; NU < qU; NU++) {
              const uU = UU.attributes[NU];
              Fu(eU, uU.name, uU.value) || (bU[uU.name] = uu(FU, eU, cU(uU.name), uU.value))
            }
            if ("link" === eU && gU) {
              const uU = Array.from(FU.styleSheets).find((uU => uU.href === UU.href));
              let tU = null;
              uU && (tU = GU(uU)), tU && (delete bU.rel, delete bU.href, bU._cssText = tU)
            }
            if ("style" === eU && UU.sheet) {
              let uU = GU(UU.sheet);
              uU && (UU.childNodes.length > 1 && (uU = RU(uU, UU)), bU._cssText = uU)
            }
            if (["input", "textarea", "select"].includes(eU)) {
              const uU = UU.value,
                FU = UU.checked;
              "radio" !== bU.type && "checkbox" !== bU.type && "submit" !== bU.type && "button" !== bU.type && uU ? bU.value = yU({
                element: UU,
                type: JU(UU),
                tagName: eU,
                value: uU,
                maskInputOptions: pU,
                maskInputFn: nU
              }) : FU && (bU.checked = FU)
            }
            "option" === eU && (UU.selected && !pU.select ? bU.selected = !0 : delete bU.selected);
            "dialog" === eU && UU.open && (bU.rr_open_mode = UU.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === eU && oU)
              if ("2d" === UU.__context)(function(UU) {
                const uU = UU.getContext("2d");
                if (!uU) return !0;
                for (let FU = 0; FU < UU.width; FU += 50)
                  for (let tU = 0; tU < UU.height; tU += 50) {
                    const aU = uU.getImageData,
                      gU = zU in aU ? aU[zU] : aU;
                    if (new Uint32Array(gU.call(uU, FU, tU, Math.min(50, UU.width - FU), Math.min(50, UU.height - tU)).data.buffer).some((UU => 0 !== UU))) return !1
                  }
                return !0
              })(UU) || (bU.rr_dataURL = UU.toDataURL(dU.type, dU.quality));
              else if (!("__context" in UU)) {
              const uU = UU.toDataURL(dU.type, dU.quality),
                tU = FU.createElement("canvas");
              tU.width = UU.width, tU.height = UU.height;
              uU !== tU.toDataURL(dU.type, dU.quality) && (bU.rr_dataURL = uU)
            }
            if ("img" === eU && AU) {
              TU || (TU = FU.createElement("canvas"), HU = TU.getContext("2d"));
              const uU = UU,
                tU = uU.currentSrc || uU.getAttribute("src") || "<unknown-src>",
                aU = uU.crossOrigin,
                gU = () => {
                  uU.removeEventListener("load", gU);
                  try {
                    TU.width = uU.naturalWidth, TU.height = uU.naturalHeight, HU.drawImage(uU, 0, 0), bU.rr_dataURL = TU.toDataURL(dU.type, dU.quality)
                  } catch (UU) {
                    if ("anonymous" !== uU.crossOrigin) return uU.crossOrigin = "anonymous", void(uU.complete && 0 !== uU.naturalWidth ? gU() : uU.addEventListener("load", gU));
                    console.warn(`Cannot inline img src=${tU}! Error: ${UU}`)
                  }
                  "anonymous" === uU.crossOrigin && (aU ? bU.crossOrigin = aU : uU.removeAttribute("crossorigin"))
                };
              uU.complete && 0 !== uU.naturalWidth ? gU() : uU.addEventListener("load", gU)
            }
            if (["audio", "video"].includes(eU)) {
              const uU = bU;
              uU.rr_mediaState = UU.paused ? "paused" : "played", uU.rr_mediaCurrentTime = UU.currentTime, uU.rr_mediaPlaybackRate = UU.playbackRate, uU.rr_mediaMuted = UU.muted, uU.rr_mediaLoop = UU.loop, uU.rr_mediaVolume = UU.volume
            }
            KU || (UU.scrollLeft && (bU.rr_scrollLeft = UU.scrollLeft), UU.scrollTop && (bU.rr_scrollTop = UU.scrollTop));
            if (LU) {
              const {
                width: uU,
                height: FU
              } = UU.getBoundingClientRect();
              bU = {
                class: bU.class,
                rr_width: `${uU}px`,
                rr_height: `${FU}px`
              }
            }
            "iframe" !== eU || WU(bU.src) || (UU.contentDocument || (bU.rr_src = bU.src), delete bU.src);
            let CU;
            try {
              customElements.get(eU) && (CU = !0)
            } catch (vU) {}
            return {
              type: NU.Element,
              tagName: eU,
              attributes: bU,
              childNodes: [],
              isSVG: DU(UU) || void 0,
              needBlock: LU,
              rootId: xU,
              isCustom: CU
            }
          }(UU, {
            doc: FU,
            blockClass: aU,
            blockSelector: gU,
            inlineStylesheet: nU,
            maskInputOptions: dU,
            maskInputFn: oU,
            dataURLOptions: WU,
            inlineImages: KU,
            recordCanvas: xU,
            keepIframeSrcFn: LU,
            newlyAddedElement: eU,
            rootId: qU
          });
        case UU.TEXT_NODE:
          return function(UU, uU) {
            const {
              needsMask: FU,
              maskTextFn: tU,
              rootId: aU,
              cssCaptured: gU
            } = uU, pU = CU.parentNode(UU), nU = pU && pU.tagName;
            let dU = "";
            const AU = "STYLE" === nU || void 0,
              oU = "SCRIPT" === nU || void 0;
            oU ? dU = "SCRIPT_PLACEHOLDER" : gU || (dU = CU.textContent(UU), AU && dU && (dU = IU(dU, Uu(uU.doc))));
            !AU && !oU && dU && FU && (dU = tU ? tU(dU, CU.parentElement(UU)) : dU.replace(/[\S]/g, "*"));
            return {
              type: NU.Text,
              textContent: dU || "",
              rootId: aU
            }
          }(UU, {
            doc: FU,
            needsMask: pU,
            maskTextFn: AU,
            rootId: qU,
            cssCaptured: bU
          });
        case UU.CDATA_SECTION_NODE:
          return {
            type: NU.CDATA, textContent: "", rootId: qU
          };
        case UU.COMMENT_NODE:
          return {
            type: NU.Comment, textContent: CU.textContent(UU) || "", rootId: qU
          };
        default:
          return !1
      }
    }

    function pu(UU) {
      return void 0 === UU || null === UU ? "" : UU.toLowerCase()
    }

    function nu(UU) {
      return !0 === UU || "all" === UU ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === UU,
        headMetaDescKeywords: "all" === UU,
        headTitleMutations: "all" === UU
      } : UU || {}
    }

    function Nu(UU, uU) {
      const {
        doc: FU,
        mirror: tU,
        blockClass: aU,
        blockSelector: gU,
        maskTextClass: pU,
        maskTextSelector: nU,
        skipChild: dU = !1,
        inlineStylesheet: AU = !0,
        maskInputOptions: oU = {},
        maskTextFn: WU,
        maskInputFn: KU,
        slimDOMOptions: xU,
        dataURLOptions: LU = {},
        inlineImages: eU = !1,
        recordCanvas: bU = !1,
        onSerialize: qU,
        onIframeLoad: GU,
        iframeLoadTimeout: PU = 5e3,
        onStylesheetLoad: hU,
        stylesheetLoadTimeout: EU = 5e3,
        keepIframeSrcFn: yU = () => !1,
        newlyAddedElement: cU = !1,
        cssCaptured: zU = !1
      } = uU;
      let {
        needsMask: JU
      } = uU, {
        preserveWhiteSpace: ZU = !0
      } = uU;
      if (!JU) {
        JU = au(UU, pU, nU, void 0 === JU)
      }
      const jU = gu(UU, {
        doc: FU,
        mirror: tU,
        blockClass: aU,
        blockSelector: gU,
        needsMask: JU,
        inlineStylesheet: AU,
        maskInputOptions: oU,
        maskTextFn: WU,
        maskInputFn: KU,
        dataURLOptions: LU,
        inlineImages: eU,
        recordCanvas: bU,
        keepIframeSrcFn: yU,
        newlyAddedElement: cU,
        cssCaptured: zU
      });
      if (!jU) return console.warn(UU, "not serialized"), null;
      let QU;
      QU = tU.hasNode(UU) ? tU.getId(UU) : function(UU, uU) {
        if (uU.comment && UU.type === NU.Comment) return !0;
        if (UU.type === NU.Element) {
          if (uU.script && ("script" === UU.tagName || "link" === UU.tagName && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === UU.tagName && "prefetch" === UU.attributes.rel && "string" === typeof UU.attributes.href && "js" === SU(UU.attributes.href))) return !0;
          if (uU.headFavicon && ("link" === UU.tagName && "shortcut icon" === UU.attributes.rel || "meta" === UU.tagName && (pu(UU.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === pu(UU.attributes.name) || "icon" === pu(UU.attributes.rel) || "apple-touch-icon" === pu(UU.attributes.rel) || "shortcut icon" === pu(UU.attributes.rel)))) return !0;
          if ("meta" === UU.tagName) {
            if (uU.headMetaDescKeywords && pu(UU.attributes.name).match(/^description|keywords$/)) return !0;
            if (uU.headMetaSocial && (pu(UU.attributes.property).match(/^(og|twitter|fb):/) || pu(UU.attributes.name).match(/^(og|twitter):/) || "pinterest" === pu(UU.attributes.name))) return !0;
            if (uU.headMetaRobots && ("robots" === pu(UU.attributes.name) || "googlebot" === pu(UU.attributes.name) || "bingbot" === pu(UU.attributes.name))) return !0;
            if (uU.headMetaHttpEquiv && void 0 !== UU.attributes["http-equiv"]) return !0;
            if (uU.headMetaAuthorship && ("author" === pu(UU.attributes.name) || "generator" === pu(UU.attributes.name) || "framework" === pu(UU.attributes.name) || "publisher" === pu(UU.attributes.name) || "progid" === pu(UU.attributes.name) || pu(UU.attributes.property).match(/^article:/) || pu(UU.attributes.property).match(/^product:/))) return !0;
            if (uU.headMetaVerification && ("google-site-verification" === pu(UU.attributes.name) || "yandex-verification" === pu(UU.attributes.name) || "csrf-token" === pu(UU.attributes.name) || "p:domain_verify" === pu(UU.attributes.name) || "verify-v1" === pu(UU.attributes.name) || "verification" === pu(UU.attributes.name) || "shopify-checkout-api-token" === pu(UU.attributes.name))) return !0
          }
        }
        return !1
      }(jU, xU) || !ZU && jU.type === NU.Text && !jU.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : OU();
      const rU = Object.assign(jU, {
        id: QU
      });
      if (tU.add(UU, rU), -2 === QU) return null;
      qU && qU(UU);
      let IU = !dU;
      if (rU.type === NU.Element) {
        IU = IU && !rU.needBlock, delete rU.needBlock;
        const uU = CU.shadowRoot(UU);
        uU && sU(uU) && (rU.isShadowHost = !0)
      }
      if ((rU.type === NU.Document || rU.type === NU.Element) && IU) {
        xU.headWhitespace && rU.type === NU.Element && "head" === rU.tagName && (ZU = !1);
        const uU = {
          doc: FU,
          mirror: tU,
          blockClass: aU,
          blockSelector: gU,
          needsMask: JU,
          maskTextClass: pU,
          maskTextSelector: nU,
          skipChild: dU,
          inlineStylesheet: AU,
          maskInputOptions: oU,
          maskTextFn: WU,
          maskInputFn: KU,
          slimDOMOptions: xU,
          dataURLOptions: LU,
          inlineImages: eU,
          recordCanvas: bU,
          preserveWhiteSpace: ZU,
          onSerialize: qU,
          onIframeLoad: GU,
          iframeLoadTimeout: PU,
          onStylesheetLoad: hU,
          stylesheetLoadTimeout: EU,
          keepIframeSrcFn: yU,
          cssCaptured: !1
        };
        if (rU.type === NU.Element && "textarea" === rU.tagName && void 0 !== rU.attributes.value);
        else {
          rU.type === NU.Element && void 0 !== rU.attributes._cssText && "string" === typeof rU.attributes._cssText && (uU.cssCaptured = !0);
          for (const FU of Array.from(CU.childNodes(UU))) {
            const UU = Nu(FU, uU);
            UU && rU.childNodes.push(UU)
          }
        }
        let iU = null;
        if (vU(UU) && (iU = CU.shadowRoot(UU)))
          for (const UU of Array.from(CU.childNodes(iU))) {
            const FU = Nu(UU, uU);
            FU && (sU(iU) && (FU.isShadow = !0), rU.childNodes.push(FU))
          }
      }
      const kU = CU.parentNode(UU);
      return kU && iU(kU) && sU(kU) && (rU.isShadow = !0), rU.type === NU.Element && "iframe" === rU.tagName && function(UU, uU, FU) {
        const tU = UU.contentWindow;
        if (!tU) return;
        let aU, gU = !1;
        try {
          aU = tU.document.readyState
        } catch (nU) {
          return
        }
        if ("complete" !== aU) {
          const tU = setTimeout((() => {
            gU || (uU(), gU = !0)
          }), FU);
          return void UU.addEventListener("load", (() => {
            clearTimeout(tU), gU = !0, uU()
          }))
        }
        const pU = "about:blank";
        if (tU.location.href !== pU || UU.src === pU || "" === UU.src) return setTimeout(uU, 0), UU.addEventListener("load", uU);
        UU.addEventListener("load", uU)
      }(UU, (() => {
        const uU = UU.contentDocument;
        if (uU && GU) {
          const FU = Nu(uU, {
            doc: uU,
            mirror: tU,
            blockClass: aU,
            blockSelector: gU,
            needsMask: JU,
            maskTextClass: pU,
            maskTextSelector: nU,
            skipChild: !1,
            inlineStylesheet: AU,
            maskInputOptions: oU,
            maskTextFn: WU,
            maskInputFn: KU,
            slimDOMOptions: xU,
            dataURLOptions: LU,
            inlineImages: eU,
            recordCanvas: bU,
            preserveWhiteSpace: ZU,
            onSerialize: qU,
            onIframeLoad: GU,
            iframeLoadTimeout: PU,
            onStylesheetLoad: hU,
            stylesheetLoadTimeout: EU,
            keepIframeSrcFn: yU
          });
          FU && GU(UU, FU)
        }
      }), PU), rU.type === NU.Element && "link" === rU.tagName && "string" === typeof rU.attributes.rel && ("stylesheet" === rU.attributes.rel || "preload" === rU.attributes.rel && "string" === typeof rU.attributes.href && "css" === SU(rU.attributes.href)) && function(UU, uU, FU) {
        let tU, aU = !1;
        try {
          tU = UU.sheet
        } catch (pU) {
          return
        }
        if (tU) return;
        const gU = setTimeout((() => {
          aU || (uU(), aU = !0)
        }), FU);
        UU.addEventListener("load", (() => {
          clearTimeout(gU), aU = !0, uU()
        }))
      }(UU, (() => {
        if (hU) {
          const uU = Nu(UU, {
            doc: FU,
            mirror: tU,
            blockClass: aU,
            blockSelector: gU,
            needsMask: JU,
            maskTextClass: pU,
            maskTextSelector: nU,
            skipChild: !1,
            inlineStylesheet: AU,
            maskInputOptions: oU,
            maskTextFn: WU,
            maskInputFn: KU,
            slimDOMOptions: xU,
            dataURLOptions: LU,
            inlineImages: eU,
            recordCanvas: bU,
            preserveWhiteSpace: ZU,
            onSerialize: qU,
            onIframeLoad: GU,
            iframeLoadTimeout: PU,
            onStylesheetLoad: hU,
            stylesheetLoadTimeout: EU,
            keepIframeSrcFn: yU
          });
          uU && hU(UU, uU)
        }
      }), EU), rU
    }
    const du = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Au = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(UU) {
            UU.params.match(du) && (UU.params = UU.params.replace(du, "$1-$2"))
          }
        })
      },
      ou = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const UU = [];
          return {
            Rule: function(uU) {
              -1 === UU.indexOf(uU) && (UU.push(uU), uU.selectors.forEach((function(UU) {
                UU.includes(":hover") && (uU.selector += ",\n" + UU.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Wu(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }

    function Ku(UU) {
      if (UU.__esModule) return UU;
      var uU = UU.default;
      if ("function" == typeof uU) {
        var FU = function UU() {
          return this instanceof UU ? Reflect.construct(uU, arguments, this.constructor) : uU.apply(this, arguments)
        };
        FU.prototype = uU.prototype
      } else FU = {};
      return Object.defineProperty(FU, "__esModule", {
        value: !0
      }), Object.keys(UU).forEach((function(uU) {
        var tU = Object.getOwnPropertyDescriptor(UU, uU);
        Object.defineProperty(FU, uU, tU.get ? tU : {
          enumerable: !0,
          get: function() {
            return UU[uU]
          }
        })
      })), FU
    }
    var xu, Lu = {
      exports: {}
    };

    function eu() {
      if (xu) return Lu.exports;
      xu = 1;
      var UU = String,
        uU = function() {
          return {
            isColorSupported: !1,
            reset: UU,
            bold: UU,
            dim: UU,
            italic: UU,
            underline: UU,
            inverse: UU,
            hidden: UU,
            strikethrough: UU,
            black: UU,
            red: UU,
            green: UU,
            yellow: UU,
            blue: UU,
            magenta: UU,
            cyan: UU,
            white: UU,
            gray: UU,
            bgBlack: UU,
            bgRed: UU,
            bgGreen: UU,
            bgYellow: UU,
            bgBlue: UU,
            bgMagenta: UU,
            bgCyan: UU,
            bgWhite: UU
          }
        };
      return Lu.exports = uU(), Lu.exports.createColors = uU, Lu.exports
    }
    const bu = Ku(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var qu, Cu;

    function vu() {
      if (Cu) return qu;
      Cu = 1;
      let UU = eu(),
        uU = bu;
      class FU extends Error {
        constructor(UU, uU, tU, aU, gU, pU) {
          super(UU), this.name = "CssSyntaxError", this.reason = UU, gU && (this.file = gU), aU && (this.source = aU), pU && (this.plugin = pU), "undefined" !== typeof uU && "undefined" !== typeof tU && ("number" === typeof uU ? (this.line = uU, this.column = tU) : (this.line = uU.line, this.column = uU.column, this.endLine = tU.line, this.endColumn = tU.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, FU)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(FU) {
          if (!this.source) return "";
          let tU = this.source;
          null == FU && (FU = UU.isColorSupported), uU && FU && (tU = uU(tU));
          let aU, gU, pU = tU.split(/\r?\n/),
            nU = Math.max(this.line - 3, 0),
            NU = Math.min(this.line + 2, pU.length),
            dU = String(NU).length;
          if (FU) {
            let {
              bold: uU,
              gray: FU,
              red: tU
            } = UU.createColors(!0);
            aU = UU => uU(tU(UU)), gU = UU => FU(UU)
          } else aU = gU = UU => UU;
          return pU.slice(nU, NU).map(((UU, uU) => {
            let FU = nU + 1 + uU,
              tU = " " + (" " + FU).slice(-dU) + " | ";
            if (FU === this.line) {
              let uU = gU(tU.replace(/\d/g, " ")) + UU.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return aU(">") + gU(tU) + UU + "\n " + uU + aU("^")
            }
            return " " + gU(tU) + UU
          })).join("\n")
        }
        toString() {
          let UU = this.showSourceCode();
          return UU && (UU = "\n\n" + UU + "\n"), this.name + ": " + this.message + UU
        }
      }
      return qu = FU, FU.default = FU, qu
    }
    var iu, su, Gu, Pu, hu, Eu, yu, cu, zu, Ju, Su, Zu, ju, Qu, ru, Iu, ku, Bu, Mu, Xu, Ru, fu, lu, Ou, Tu, Hu, mu, wu, Yu, Vu, Du, UF, uF, FF, tF, aF, gF, pF, nF, NF, dF, AF, oF, WF, KF, xF, LF, eF, bF, qF, CF, vF, iF, sF = {};

    function GF() {
      return iu || (iu = 1, sF.isClean = Symbol("isClean"), sF.my = Symbol("my")), sF
    }

    function PF() {
      if (Gu) return su;
      Gu = 1;
      const UU = {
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
      class uU {
        constructor(UU) {
          this.builder = UU
        }
        atrule(UU, uU) {
          let FU = "@" + UU.name,
            tU = UU.params ? this.rawValue(UU, "params") : "";
          if ("undefined" !== typeof UU.raws.afterName ? FU += UU.raws.afterName : tU && (FU += " "), UU.nodes) this.block(UU, FU + tU);
          else {
            let aU = (UU.raws.between || "") + (uU ? ";" : "");
            this.builder(FU + tU + aU, UU)
          }
        }
        beforeAfter(UU, uU) {
          let FU;
          FU = "decl" === UU.type ? this.raw(UU, null, "beforeDecl") : "comment" === UU.type ? this.raw(UU, null, "beforeComment") : "before" === uU ? this.raw(UU, null, "beforeRule") : this.raw(UU, null, "beforeClose");
          let tU = UU.parent,
            aU = 0;
          for (; tU && "root" !== tU.type;) aU += 1, tU = tU.parent;
          if (FU.includes("\n")) {
            let uU = this.raw(UU, null, "indent");
            if (uU.length)
              for (let UU = 0; UU < aU; UU++) FU += uU
          }
          return FU
        }
        block(UU, uU) {
          let FU, tU = this.raw(UU, "between", "beforeOpen");
          this.builder(uU + tU + "{", UU, "start"), UU.nodes && UU.nodes.length ? (this.body(UU), FU = this.raw(UU, "after")) : FU = this.raw(UU, "after", "emptyBody"), FU && this.builder(FU), this.builder("}", UU, "end")
        }
        body(UU) {
          let uU = UU.nodes.length - 1;
          for (; uU > 0 && "comment" === UU.nodes[uU].type;) uU -= 1;
          let FU = this.raw(UU, "semicolon");
          for (let tU = 0; tU < UU.nodes.length; tU++) {
            let aU = UU.nodes[tU],
              gU = this.raw(aU, "before");
            gU && this.builder(gU), this.stringify(aU, uU !== tU || FU)
          }
        }
        comment(UU) {
          let uU = this.raw(UU, "left", "commentLeft"),
            FU = this.raw(UU, "right", "commentRight");
          this.builder("/*" + uU + UU.text + FU + "*/", UU)
        }
        decl(UU, uU) {
          let FU = this.raw(UU, "between", "colon"),
            tU = UU.prop + FU + this.rawValue(UU, "value");
          UU.important && (tU += UU.raws.important || " !important"), uU && (tU += ";"), this.builder(tU, UU)
        }
        document(UU) {
          this.body(UU)
        }
        raw(uU, FU, tU) {
          let aU;
          if (tU || (tU = FU), FU && (aU = uU.raws[FU], "undefined" !== typeof aU)) return aU;
          let gU = uU.parent;
          if ("before" === tU) {
            if (!gU || "root" === gU.type && gU.first === uU) return "";
            if (gU && "document" === gU.type) return ""
          }
          if (!gU) return UU[tU];
          let pU = uU.root();
          if (pU.rawCache || (pU.rawCache = {}), "undefined" !== typeof pU.rawCache[tU]) return pU.rawCache[tU];
          if ("before" === tU || "after" === tU) return this.beforeAfter(uU, tU);
          {
            let UU = "raw" + ((nU = tU)[0].toUpperCase() + nU.slice(1));
            this[UU] ? aU = this[UU](pU, uU) : pU.walk((UU => {
              if (aU = UU.raws[FU], "undefined" !== typeof aU) return !1
            }))
          }
          var nU;
          return "undefined" === typeof aU && (aU = UU[tU]), pU.rawCache[tU] = aU, aU
        }
        rawBeforeClose(UU) {
          let uU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length > 0 && "undefined" !== typeof UU.raws.after) return uU = UU.raws.after, uU.includes("\n") && (uU = uU.replace(/[^\n]+$/, "")), !1
          })), uU && (uU = uU.replace(/\S/g, "")), uU
        }
        rawBeforeComment(UU, uU) {
          let FU;
          return UU.walkComments((UU => {
            if ("undefined" !== typeof UU.raws.before) return FU = UU.raws.before, FU.includes("\n") && (FU = FU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FU ? FU = this.raw(uU, null, "beforeDecl") : FU && (FU = FU.replace(/\S/g, "")), FU
        }
        rawBeforeDecl(UU, uU) {
          let FU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.before) return FU = UU.raws.before, FU.includes("\n") && (FU = FU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FU ? FU = this.raw(uU, null, "beforeRule") : FU && (FU = FU.replace(/\S/g, "")), FU
        }
        rawBeforeOpen(UU) {
          let uU;
          return UU.walk((UU => {
            if ("decl" !== UU.type && (uU = UU.raws.between, "undefined" !== typeof uU)) return !1
          })), uU
        }
        rawBeforeRule(UU) {
          let uU;
          return UU.walk((FU => {
            if (FU.nodes && (FU.parent !== UU || UU.first !== FU) && "undefined" !== typeof FU.raws.before) return uU = FU.raws.before, uU.includes("\n") && (uU = uU.replace(/[^\n]+$/, "")), !1
          })), uU && (uU = uU.replace(/\S/g, "")), uU
        }
        rawColon(UU) {
          let uU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.between) return uU = UU.raws.between.replace(/[^\s:]/g, ""), !1
          })), uU
        }
        rawEmptyBody(UU) {
          let uU;
          return UU.walk((UU => {
            if (UU.nodes && 0 === UU.nodes.length && (uU = UU.raws.after, "undefined" !== typeof uU)) return !1
          })), uU
        }
        rawIndent(UU) {
          if (UU.raws.indent) return UU.raws.indent;
          let uU;
          return UU.walk((FU => {
            let tU = FU.parent;
            if (tU && tU !== UU && tU.parent && tU.parent === UU && "undefined" !== typeof FU.raws.before) {
              let UU = FU.raws.before.split("\n");
              return uU = UU[UU.length - 1], uU = uU.replace(/\S/g, ""), !1
            }
          })), uU
        }
        rawSemicolon(UU) {
          let uU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length && "decl" === UU.last.type && (uU = UU.raws.semicolon, "undefined" !== typeof uU)) return !1
          })), uU
        }
        rawValue(UU, uU) {
          let FU = UU[uU],
            tU = UU.raws[uU];
          return tU && tU.value === FU ? tU.raw : FU
        }
        root(UU) {
          this.body(UU), UU.raws.after && this.builder(UU.raws.after)
        }
        rule(UU) {
          this.block(UU, this.rawValue(UU, "selector")), UU.raws.ownSemicolon && this.builder(UU.raws.ownSemicolon, UU, "end")
        }
        stringify(UU, uU) {
          if (!this[UU.type]) throw new Error("Unknown AST node type " + UU.type + ". Maybe you need to change PostCSS stringifier.");
          this[UU.type](UU, uU)
        }
      }
      return su = uU, uU.default = uU, su
    }

    function hF() {
      if (hu) return Pu;
      hu = 1;
      let UU = PF();

      function uU(uU, FU) {
        new UU(FU).stringify(uU)
      }
      return Pu = uU, uU.default = uU, Pu
    }

    function EF() {
      if (yu) return Eu;
      yu = 1;
      let {
        isClean: UU,
        my: uU
      } = GF(), FU = vu(), tU = PF(), aU = hF();

      function gU(UU, uU) {
        let FU = new UU.constructor;
        for (let tU in UU) {
          if (!Object.prototype.hasOwnProperty.call(UU, tU)) continue;
          if ("proxyCache" === tU) continue;
          let aU = UU[tU],
            pU = typeof aU;
          "parent" === tU && "object" === pU ? uU && (FU[tU] = uU) : "source" === tU ? FU[tU] = aU : Array.isArray(aU) ? FU[tU] = aU.map((UU => gU(UU, FU))) : ("object" === pU && null !== aU && (aU = gU(aU)), FU[tU] = aU)
        }
        return FU
      }
      class pU {
        constructor() {
          let FU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[UU] = !1, this[uU] = !0;
          for (let UU in FU)
            if ("nodes" === UU) {
              this.nodes = [];
              for (let uU of FU[UU]) "function" === typeof uU.clone ? this.append(uU.clone()) : this.append(uU)
            } else this[UU] = FU[UU]
        }
        addToError(UU) {
          if (UU.postcssNode = this, UU.stack && this.source && /\n\s{4}at /.test(UU.stack)) {
            let uU = this.source;
            UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${uU.input.from}:${uU.start.line}:${uU.start.column}$&`)
          }
          return UU
        }
        after(UU) {
          return this.parent.insertAfter(this, UU), this
        }
        assign() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let uU in UU) this[uU] = UU[uU];
          return this
        }
        before(UU) {
          return this.parent.insertBefore(this, UU), this
        }
        cleanRaws(UU) {
          delete this.raws.before, delete this.raws.after, UU || delete this.raws.between
        }
        clone() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            uU = gU(this);
          for (let FU in UU) uU[FU] = UU[FU];
          return uU
        }
        cloneAfter() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            uU = this.clone(UU);
          return this.parent.insertAfter(this, uU), uU
        }
        cloneBefore() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            uU = this.clone(UU);
          return this.parent.insertBefore(this, uU), uU
        }
        error(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: FU,
              start: tU
            } = this.rangeBy(uU);
            return this.source.input.error(UU, {
              column: tU.column,
              line: tU.line
            }, {
              column: FU.column,
              line: FU.line
            }, uU)
          }
          return new FU(UU)
        }
        getProxyProcessor() {
          return {
            get: (UU, uU) => "proxyOf" === uU ? UU : "root" === uU ? () => UU.root().toProxy() : UU[uU],
            set: (UU, uU, FU) => (UU[uU] === FU || (UU[uU] = FU, "prop" !== uU && "value" !== uU && "name" !== uU && "params" !== uU && "important" !== uU && "text" !== uU || UU.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[UU]) {
            this[UU] = !1;
            let uU = this;
            for (; uU = uU.parent;) uU[UU] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU + 1]
        }
        positionBy(UU, uU) {
          let FU = this.source.start;
          if (UU.index) FU = this.positionInside(UU.index, uU);
          else if (UU.word) {
            let tU = (uU = this.toString()).indexOf(UU.word); - 1 !== tU && (FU = this.positionInside(tU, uU))
          }
          return FU
        }
        positionInside(UU, uU) {
          let FU = uU || this.toString(),
            tU = this.source.start.column,
            aU = this.source.start.line;
          for (let gU = 0; gU < UU; gU++) "\n" === FU[gU] ? (tU = 1, aU += 1) : tU += 1;
          return {
            column: tU,
            line: aU
          }
        }
        prev() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU - 1]
        }
        rangeBy(UU) {
          let uU = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            FU = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: uU.column + 1,
              line: uU.line
            };
          if (UU.word) {
            let tU = this.toString(),
              aU = tU.indexOf(UU.word); - 1 !== aU && (uU = this.positionInside(aU, tU), FU = this.positionInside(aU + UU.word.length, tU))
          } else UU.start ? uU = {
            column: UU.start.column,
            line: UU.start.line
          } : UU.index && (uU = this.positionInside(UU.index)), UU.end ? FU = {
            column: UU.end.column,
            line: UU.end.line
          } : "number" === typeof UU.endIndex ? FU = this.positionInside(UU.endIndex) : UU.index && (FU = this.positionInside(UU.index + 1));
          return (FU.line < uU.line || FU.line === uU.line && FU.column <= uU.column) && (FU = {
            column: uU.column + 1,
            line: uU.line
          }), {
            end: FU,
            start: uU
          }
        }
        raw(UU, uU) {
          return (new tU).raw(this, UU, uU)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let tU = this,
              aU = !1;
            for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
            for (let UU of uU) UU === this ? aU = !0 : aU ? (this.parent.insertAfter(tU, UU), tU = UU) : this.parent.insertBefore(tU, UU);
            aU || this.remove()
          }
          return this
        }
        root() {
          let UU = this;
          for (; UU.parent && "document" !== UU.parent.type;) UU = UU.parent;
          return UU
        }
        toJSON(UU, uU) {
          let FU = {},
            tU = null == uU;
          uU = uU || new Map;
          let aU = 0;
          for (let gU in this) {
            if (!Object.prototype.hasOwnProperty.call(this, gU)) continue;
            if ("parent" === gU || "proxyCache" === gU) continue;
            let UU = this[gU];
            if (Array.isArray(UU)) FU[gU] = UU.map((UU => "object" === typeof UU && UU.toJSON ? UU.toJSON(null, uU) : UU));
            else if ("object" === typeof UU && UU.toJSON) FU[gU] = UU.toJSON(null, uU);
            else if ("source" === gU) {
              let tU = uU.get(UU.input);
              null == tU && (tU = aU, uU.set(UU.input, aU), aU++), FU[gU] = {
                end: UU.end,
                inputId: tU,
                start: UU.start
              }
            } else FU[gU] = UU
          }
          return tU && (FU.inputs = [...uU.keys()].map((UU => UU.toJSON()))), FU
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aU;
          UU.stringify && (UU = UU.stringify);
          let uU = "";
          return UU(this, (UU => {
            uU += UU
          })), uU
        }
        warn(UU, uU, FU) {
          let tU = {
            node: this
          };
          for (let aU in FU) tU[aU] = FU[aU];
          return UU.warn(uU, tU)
        }
        get proxyOf() {
          return this
        }
      }
      return Eu = pU, pU.default = pU, Eu
    }

    function yF() {
      if (zu) return cu;
      zu = 1;
      let UU = EF();
      class uU extends UU {
        constructor(UU) {
          UU && "undefined" !== typeof UU.value && "string" !== typeof UU.value && (UU = {
            ...UU,
            value: String(UU.value)
          }), super(UU), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return cu = uU, uU.default = uU, cu
    }

    function cF() {
      if (Su) return Ju;
      Su = 1;
      return Ju = {
        nanoid: function() {
          let UU = "",
            uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; uU--;) UU += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return UU
        },
        customAlphabet: function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let FU = "",
              tU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uU;
            for (; tU--;) FU += UU[Math.random() * UU.length | 0];
            return FU
          }
        }
      }, Ju
    }

    function zF() {
      if (ju) return Zu;
      ju = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: uU
      } = bu, {
        existsSync: FU,
        readFileSync: tU
      } = bu, {
        dirname: aU,
        join: gU
      } = bu;
      class pU {
        constructor(UU, uU) {
          if (!1 === uU.map) return;
          this.loadAnnotation(UU), this.inline = this.startWith(this.annotation, "data:");
          let FU = uU.map ? uU.map.prev : void 0,
            tU = this.loadMap(uU.from, FU);
          !this.mapFile && uU.from && (this.mapFile = uU.from), this.mapFile && (this.root = aU(this.mapFile)), tU && (this.text = tU)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new UU(this.text)), this.consumerCache
        }
        decodeInline(UU) {
          if (/^data:application\/json;charset=utf-?8,/.test(UU) || /^data:application\/json,/.test(UU)) return decodeURIComponent(UU.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(UU) || /^data:application\/json;base64,/.test(UU)) return uU = UU.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(uU, "base64").toString() : window.atob(uU);
          var uU;
          let FU = UU.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + FU)
        }
        getAnnotationURL(UU) {
          return UU.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(UU) {
          return "object" === typeof UU && ("string" === typeof UU.mappings || "string" === typeof UU._mappings || Array.isArray(UU.sections))
        }
        loadAnnotation(UU) {
          let uU = UU.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!uU) return;
          let FU = UU.lastIndexOf(uU.pop()),
            tU = UU.indexOf("*/", FU);
          FU > -1 && tU > -1 && (this.annotation = this.getAnnotationURL(UU.substring(FU, tU)))
        }
        loadFile(UU) {
          if (this.root = aU(UU), FU(UU)) return this.mapFile = UU, tU(UU, "utf-8").toString().trim()
        }
        loadMap(FU, tU) {
          if (!1 === tU) return !1;
          if (tU) {
            if ("string" === typeof tU) return tU;
            if ("function" !== typeof tU) {
              if (tU instanceof UU) return uU.fromSourceMap(tU).toString();
              if (tU instanceof uU) return tU.toString();
              if (this.isMap(tU)) return JSON.stringify(tU);
              throw new Error("Unsupported previous source map format: " + tU.toString())
            } {
              let UU = tU(FU);
              if (UU) {
                let uU = this.loadFile(UU);
                if (!uU) throw new Error("Unable to load previous source map: " + UU.toString());
                return uU
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let UU = this.annotation;
              return FU && (UU = gU(aU(FU), UU)), this.loadFile(UU)
            }
          }
        }
        startWith(UU, uU) {
          return !!UU && UU.substr(0, uU.length) === uU
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Zu = pU, pU.default = pU, Zu
    }

    function JF() {
      if (ru) return Qu;
      ru = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: uU
      } = bu, {
        fileURLToPath: FU,
        pathToFileURL: tU
      } = bu, {
        isAbsolute: aU,
        resolve: gU
      } = bu, {
        nanoid: pU
      } = cF(), nU = bu, NU = vu(), dU = zF(), AU = Symbol("fromOffsetCache"), oU = Boolean(UU && uU), WU = Boolean(gU && aU);
      class KU {
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
          if (this.css = UU.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, uU.from && (!WU || /^\w+:\/\//.test(uU.from) || aU(uU.from) ? this.file = uU.from : this.file = gU(uU.from)), WU && oU) {
            let UU = new dU(this.css, uU);
            if (UU.text) {
              this.map = UU;
              let uU = UU.consumer().file;
              !this.file && uU && (this.file = this.mapResolve(uU))
            }
          }
          this.file || (this.id = "<input css " + pU(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(UU, uU, FU) {
          let aU, gU, pU, nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (uU && "object" === typeof uU) {
            let UU = uU,
              tU = FU;
            if ("number" === typeof UU.offset) {
              let tU = this.fromOffset(UU.offset);
              uU = tU.line, FU = tU.col
            } else uU = UU.line, FU = UU.column;
            if ("number" === typeof tU.offset) {
              let UU = this.fromOffset(tU.offset);
              gU = UU.line, pU = UU.col
            } else gU = tU.line, pU = tU.column
          } else if (!FU) {
            let UU = this.fromOffset(uU);
            uU = UU.line, FU = UU.col
          }
          let dU = this.origin(uU, FU, gU, pU);
          return aU = dU ? new NU(UU, void 0 === dU.endLine ? dU.line : {
            column: dU.column,
            line: dU.line
          }, void 0 === dU.endLine ? dU.column : {
            column: dU.endColumn,
            line: dU.endLine
          }, dU.source, dU.file, nU.plugin) : new NU(UU, void 0 === gU ? uU : {
            column: FU,
            line: uU
          }, void 0 === gU ? FU : {
            column: pU,
            line: gU
          }, this.css, this.file, nU.plugin), aU.input = {
            column: FU,
            endColumn: pU,
            endLine: gU,
            line: uU,
            source: this.css
          }, this.file && (tU && (aU.input.url = tU(this.file).toString()), aU.input.file = this.file), aU
        }
        fromOffset(UU) {
          let uU, FU;
          if (this[AU]) FU = this[AU];
          else {
            let UU = this.css.split("\n");
            FU = new Array(UU.length);
            let uU = 0;
            for (let tU = 0, aU = UU.length; tU < aU; tU++) FU[tU] = uU, uU += UU[tU].length + 1;
            this[AU] = FU
          }
          uU = FU[FU.length - 1];
          let tU = 0;
          if (UU >= uU) tU = FU.length - 1;
          else {
            let uU, aU = FU.length - 2;
            for (; tU < aU;)
              if (uU = tU + (aU - tU >> 1), UU < FU[uU]) aU = uU - 1;
              else {
                if (!(UU >= FU[uU + 1])) {
                  tU = uU;
                  break
                }
                tU = uU + 1
              }
          }
          return {
            col: UU - FU[tU] + 1,
            line: tU + 1
          }
        }
        mapResolve(UU) {
          return /^\w+:\/\//.test(UU) ? UU : gU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
        }
        origin(UU, uU, gU, pU) {
          if (!this.map) return !1;
          let nU, NU, dU = this.map.consumer(),
            AU = dU.originalPositionFor({
              column: uU,
              line: UU
            });
          if (!AU.source) return !1;
          "number" === typeof gU && (nU = dU.originalPositionFor({
            column: pU,
            line: gU
          })), NU = aU(AU.source) ? tU(AU.source) : new URL(AU.source, this.map.consumer().sourceRoot || tU(this.map.mapFile));
          let oU = {
            column: AU.column,
            endColumn: nU && nU.column,
            endLine: nU && nU.line,
            line: AU.line,
            url: NU.toString()
          };
          if ("file:" === NU.protocol) {
            if (!FU) throw new Error("file: protocol is not available in this PostCSS build");
            oU.file = FU(NU)
          }
          let WU = dU.sourceContentFor(AU.source);
          return WU && (oU.source = WU), oU
        }
        toJSON() {
          let UU = {};
          for (let uU of ["hasBOM", "css", "file", "id"]) null != this[uU] && (UU[uU] = this[uU]);
          return this.map && (UU.map = {
            ...this.map
          }, UU.map.consumerCache && (UU.map.consumerCache = void 0)), UU
        }
        get from() {
          return this.file || this.id
        }
      }
      return Qu = KU, KU.default = KU, nU && nU.registerInput && nU.registerInput(KU), Qu
    }

    function SF() {
      if (ku) return Iu;
      ku = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: uU
      } = bu, {
        dirname: FU,
        relative: tU,
        resolve: aU,
        sep: gU
      } = bu, {
        pathToFileURL: pU
      } = bu, nU = JF(), NU = Boolean(UU && uU), dU = Boolean(FU && aU && tU && gU);
      return Iu = class {
        constructor(UU, uU, FU, tU) {
          this.stringify = UU, this.mapOpts = FU.map || {}, this.root = uU, this.opts = FU, this.css = tU, this.originalCSS = tU, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let UU;
          UU = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let uU = "\n";
          this.css.includes("\r\n") && (uU = "\r\n"), this.css += uU + "/*# sourceMappingURL=" + UU + " */"
        }
        applyPrevMaps() {
          for (let uU of this.previous()) {
            let tU, aU = this.toUrl(this.path(uU.file)),
              gU = uU.root || FU(uU.file);
            !1 === this.mapOpts.sourcesContent ? (tU = new UU(uU.text), tU.sourcesContent && (tU.sourcesContent = null)) : tU = uU.consumer(), this.map.applySourceMap(tU, aU, this.toUrl(this.path(gU)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let UU;
              for (let uU = this.root.nodes.length - 1; uU >= 0; uU--) UU = this.root.nodes[uU], "comment" === UU.type && 0 === UU.text.indexOf("# sourceMappingURL=") && this.root.removeChild(uU)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), dU && NU && this.isMap()) return this.generateMap();
          {
            let UU = "";
            return this.stringify(this.root, (uU => {
              UU += uU
            })), [UU]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let UU = this.previous()[0].consumer();
            UU.file = this.outputFile(), this.map = uU.fromSourceMap(UU, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new uU({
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
          this.css = "", this.map = new uU({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let UU, FU, tU = 1,
            aU = 1,
            gU = "<no source>",
            pU = {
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
          this.stringify(this.root, ((uU, nU, NU) => {
            if (this.css += uU, nU && "end" !== NU && (pU.generated.line = tU, pU.generated.column = aU - 1, nU.source && nU.source.start ? (pU.source = this.sourcePath(nU), pU.original.line = nU.source.start.line, pU.original.column = nU.source.start.column - 1, this.map.addMapping(pU)) : (pU.source = gU, pU.original.line = 1, pU.original.column = 0, this.map.addMapping(pU))), UU = uU.match(/\n/g), UU ? (tU += UU.length, FU = uU.lastIndexOf("\n"), aU = uU.length - FU) : aU += uU.length, nU && "start" !== NU) {
              let UU = nU.parent || {
                raws: {}
              };
              ("decl" === nU.type || "atrule" === nU.type && !nU.nodes) && nU === UU.last && !UU.raws.semicolon || (nU.source && nU.source.end ? (pU.source = this.sourcePath(nU), pU.original.line = nU.source.end.line, pU.original.column = nU.source.end.column - 1, pU.generated.line = tU, pU.generated.column = aU - 2, this.map.addMapping(pU)) : (pU.source = gU, pU.original.line = 1, pU.original.column = 0, pU.generated.line = tU, pU.generated.column = aU - 1, this.map.addMapping(pU)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((UU => UU.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let UU = this.mapOpts.annotation;
          return ("undefined" === typeof UU || !0 === UU) && (!this.previous().length || this.previous().some((UU => UU.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((UU => UU.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(UU) {
          if (this.mapOpts.absolute) return UU;
          if (60 === UU.charCodeAt(0)) return UU;
          if (/^\w+:\/\//.test(UU)) return UU;
          let uU = this.memoizedPaths.get(UU);
          if (uU) return uU;
          let gU = this.opts.to ? FU(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (gU = FU(aU(gU, this.mapOpts.annotation)));
          let pU = tU(gU, UU);
          return this.memoizedPaths.set(UU, pU), pU
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((UU => {
              if (UU.source && UU.source.input.map) {
                let uU = UU.source.input.map;
                this.previousMaps.includes(uU) || this.previousMaps.push(uU)
              }
            }));
            else {
              let UU = new nU(this.originalCSS, this.opts);
              UU.map && this.previousMaps.push(UU.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let UU = {};
          if (this.root) this.root.walk((uU => {
            if (uU.source) {
              let FU = uU.source.input.from;
              if (FU && !UU[FU]) {
                UU[FU] = !0;
                let tU = this.usesFileUrls ? this.toFileUrl(FU) : this.toUrl(this.path(FU));
                this.map.setSourceContent(tU, uU.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let UU = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(UU, this.css)
          }
        }
        sourcePath(UU) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(UU.source.input.from) : this.toUrl(this.path(UU.source.input.from))
        }
        toBase64(UU) {
          return Buffer ? Buffer.from(UU).toString("base64") : window.btoa(unescape(encodeURIComponent(UU)))
        }
        toFileUrl(UU) {
          let uU = this.memoizedFileURLs.get(UU);
          if (uU) return uU;
          if (pU) {
            let uU = pU(UU).toString();
            return this.memoizedFileURLs.set(UU, uU), uU
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(UU) {
          let uU = this.memoizedURLs.get(UU);
          if (uU) return uU;
          "\\" === gU && (UU = UU.replace(/\\/g, "/"));
          let FU = encodeURI(UU).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(UU, FU), FU
        }
      }
    }

    function ZF() {
      if (Mu) return Bu;
      Mu = 1;
      let UU = EF();
      class uU extends UU {
        constructor(UU) {
          super(UU), this.type = "comment"
        }
      }
      return Bu = uU, uU.default = uU, Bu
    }

    function jF() {
      if (Ru) return Xu;
      Ru = 1;
      let UU, uU, FU, tU, {
          isClean: aU,
          my: gU
        } = GF(),
        pU = yF(),
        nU = ZF(),
        NU = EF();

      function dU(UU) {
        return UU.map((UU => (UU.nodes && (UU.nodes = dU(UU.nodes)), delete UU.source, UU)))
      }

      function AU(UU) {
        if (UU[aU] = !1, UU.proxyOf.nodes)
          for (let uU of UU.proxyOf.nodes) AU(uU)
      }
      class oU extends NU {
        append() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          for (let tU of uU) {
            let UU = this.normalize(tU, this.last);
            for (let uU of UU) this.proxyOf.nodes.push(uU)
          }
          return this.markDirty(), this
        }
        cleanRaws(UU) {
          if (super.cleanRaws(UU), this.nodes)
            for (let uU of this.nodes) uU.cleanRaws(UU)
        }
        each(UU) {
          if (!this.proxyOf.nodes) return;
          let uU, FU, tU = this.getIterator();
          for (; this.indexes[tU] < this.proxyOf.nodes.length && (uU = this.indexes[tU], FU = UU(this.proxyOf.nodes[uU], uU), !1 !== FU);) this.indexes[tU] += 1;
          return delete this.indexes[tU], FU
        }
        every(UU) {
          return this.nodes.every(UU)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let UU = this.lastEach;
          return this.indexes[UU] = 0, UU
        }
        getProxyProcessor() {
          return {
            get: (UU, uU) => "proxyOf" === uU ? UU : UU[uU] ? "each" === uU || "string" === typeof uU && uU.startsWith("walk") ? function() {
              for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
              return UU[uU](...tU.map((UU => "function" === typeof UU ? (uU, FU) => UU(uU.toProxy(), FU) : UU)))
            } : "every" === uU || "some" === uU ? FU => UU[uU]((function(UU) {
              for (var uU = arguments.length, tU = new Array(uU > 1 ? uU - 1 : 0), aU = 1; aU < uU; aU++) tU[aU - 1] = arguments[aU];
              return FU(UU.toProxy(), ...tU)
            })) : "root" === uU ? () => UU.root().toProxy() : "nodes" === uU ? UU.nodes.map((UU => UU.toProxy())) : "first" === uU || "last" === uU ? UU[uU].toProxy() : UU[uU] : UU[uU],
            set: (UU, uU, FU) => (UU[uU] === FU || (UU[uU] = FU, "name" !== uU && "params" !== uU && "selector" !== uU || UU.markDirty()), !0)
          }
        }
        index(UU) {
          return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
        }
        insertAfter(UU, uU) {
          let FU, tU = this.index(UU),
            aU = this.normalize(uU, this.proxyOf.nodes[tU]).reverse();
          tU = this.index(UU);
          for (let gU of aU) this.proxyOf.nodes.splice(tU + 1, 0, gU);
          for (let gU in this.indexes) FU = this.indexes[gU], tU < FU && (this.indexes[gU] = FU + aU.length);
          return this.markDirty(), this
        }
        insertBefore(UU, uU) {
          let FU, tU = this.index(UU),
            aU = 0 === tU && "prepend",
            gU = this.normalize(uU, this.proxyOf.nodes[tU], aU).reverse();
          tU = this.index(UU);
          for (let pU of gU) this.proxyOf.nodes.splice(tU, 0, pU);
          for (let pU in this.indexes) FU = this.indexes[pU], tU <= FU && (this.indexes[pU] = FU + gU.length);
          return this.markDirty(), this
        }
        normalize(tU, NU) {
          if ("string" === typeof tU) tU = dU(UU(tU).nodes);
          else if ("undefined" === typeof tU) tU = [];
          else if (Array.isArray(tU)) {
            tU = tU.slice(0);
            for (let UU of tU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if ("root" === tU.type && "document" !== this.type) {
            tU = tU.nodes.slice(0);
            for (let UU of tU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if (tU.type) tU = [tU];
          else if (tU.prop) {
            if ("undefined" === typeof tU.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof tU.value && (tU.value = String(tU.value)), tU = [new pU(tU)]
          } else if (tU.selector) tU = [new uU(tU)];
          else if (tU.name) tU = [new FU(tU)];
          else {
            if (!tU.text) throw new Error("Unknown node type in node creation");
            tU = [new nU(tU)]
          }
          return tU.map((UU => (UU[gU] || oU.rebuild(UU), (UU = UU.proxyOf).parent && UU.parent.removeChild(UU), UU[aU] && AU(UU), "undefined" === typeof UU.raws.before && NU && "undefined" !== typeof NU.raws.before && (UU.raws.before = NU.raws.before.replace(/\S/g, "")), UU.parent = this.proxyOf, UU)))
        }
        prepend() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          uU = uU.reverse();
          for (let tU of uU) {
            let UU = this.normalize(tU, this.first, "prepend").reverse();
            for (let uU of UU) this.proxyOf.nodes.unshift(uU);
            for (let uU in this.indexes) this.indexes[uU] = this.indexes[uU] + UU.length
          }
          return this.markDirty(), this
        }
        push(UU) {
          return UU.parent = this, this.proxyOf.nodes.push(UU), this
        }
        removeAll() {
          for (let UU of this.proxyOf.nodes) UU.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(UU) {
          let uU;
          UU = this.index(UU), this.proxyOf.nodes[UU].parent = void 0, this.proxyOf.nodes.splice(UU, 1);
          for (let FU in this.indexes) uU = this.indexes[FU], uU >= UU && (this.indexes[FU] = uU - 1);
          return this.markDirty(), this
        }
        replaceValues(UU, uU, FU) {
          return FU || (FU = uU, uU = {}), this.walkDecls((tU => {
            uU.props && !uU.props.includes(tU.prop) || uU.fast && !tU.value.includes(uU.fast) || (tU.value = tU.value.replace(UU, FU))
          })), this.markDirty(), this
        }
        some(UU) {
          return this.nodes.some(UU)
        }
        walk(UU) {
          return this.each(((uU, FU) => {
            let tU;
            try {
              tU = UU(uU, FU)
            } catch (aU) {
              throw uU.addToError(aU)
            }
            return !1 !== tU && uU.walk && (tU = uU.walk(UU)), tU
          }))
        }
        walkAtRules(UU, uU) {
          return uU ? UU instanceof RegExp ? this.walk(((FU, tU) => {
            if ("atrule" === FU.type && UU.test(FU.name)) return uU(FU, tU)
          })) : this.walk(((FU, tU) => {
            if ("atrule" === FU.type && FU.name === UU) return uU(FU, tU)
          })) : (uU = UU, this.walk(((UU, FU) => {
            if ("atrule" === UU.type) return uU(UU, FU)
          })))
        }
        walkComments(UU) {
          return this.walk(((uU, FU) => {
            if ("comment" === uU.type) return UU(uU, FU)
          }))
        }
        walkDecls(UU, uU) {
          return uU ? UU instanceof RegExp ? this.walk(((FU, tU) => {
            if ("decl" === FU.type && UU.test(FU.prop)) return uU(FU, tU)
          })) : this.walk(((FU, tU) => {
            if ("decl" === FU.type && FU.prop === UU) return uU(FU, tU)
          })) : (uU = UU, this.walk(((UU, FU) => {
            if ("decl" === UU.type) return uU(UU, FU)
          })))
        }
        walkRules(UU, uU) {
          return uU ? UU instanceof RegExp ? this.walk(((FU, tU) => {
            if ("rule" === FU.type && UU.test(FU.selector)) return uU(FU, tU)
          })) : this.walk(((FU, tU) => {
            if ("rule" === FU.type && FU.selector === UU) return uU(FU, tU)
          })) : (uU = UU, this.walk(((UU, FU) => {
            if ("rule" === UU.type) return uU(UU, FU)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return oU.registerParse = uU => {
        UU = uU
      }, oU.registerRule = UU => {
        uU = UU
      }, oU.registerAtRule = UU => {
        FU = UU
      }, oU.registerRoot = UU => {
        tU = UU
      }, Xu = oU, oU.default = oU, oU.rebuild = UU => {
        "atrule" === UU.type ? Object.setPrototypeOf(UU, FU.prototype) : "rule" === UU.type ? Object.setPrototypeOf(UU, uU.prototype) : "decl" === UU.type ? Object.setPrototypeOf(UU, pU.prototype) : "comment" === UU.type ? Object.setPrototypeOf(UU, nU.prototype) : "root" === UU.type && Object.setPrototypeOf(UU, tU.prototype), UU[gU] = !0, UU.nodes && UU.nodes.forEach((UU => {
          oU.rebuild(UU)
        }))
      }, Xu
    }

    function QF() {
      if (lu) return fu;
      lu = 1;
      let UU, uU, FU = jF();
      class tU extends FU {
        constructor(UU) {
          super({
            type: "document",
            ...UU
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let FU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new uU, this, FU).stringify()
        }
      }
      return tU.registerLazyResult = uU => {
        UU = uU
      }, tU.registerProcessor = UU => {
        uU = UU
      }, fu = tU, tU.default = tU, fu
    }

    function rF() {
      if (Tu) return Ou;
      Tu = 1;
      let UU = {};
      return Ou = function(uU) {
        UU[uU] || (UU[uU] = !0, "undefined" !== typeof console && console.warn && console.warn(uU))
      }
    }

    function IF() {
      if (mu) return Hu;
      mu = 1;
      class UU {
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = UU, uU.node && uU.node.source) {
            let UU = uU.node.rangeBy(uU);
            this.line = UU.start.line, this.column = UU.start.column, this.endLine = UU.end.line, this.endColumn = UU.end.column
          }
          for (let FU in uU) this[FU] = uU[FU]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Hu = UU, UU.default = UU, Hu
    }

    function kF() {
      if (Yu) return wu;
      Yu = 1;
      let UU = IF();
      class uU {
        constructor(UU, uU, FU) {
          this.processor = UU, this.messages = [], this.root = uU, this.opts = FU, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          FU.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FU.plugin = this.lastPlugin.postcssPlugin);
          let tU = new UU(uU, FU);
          return this.messages.push(tU), tU
        }
        warnings() {
          return this.messages.filter((UU => "warning" === UU.type))
        }
        get content() {
          return this.css
        }
      }
      return wu = uU, uU.default = uU, wu
    }

    function BF() {
      if (uF) return UF;
      uF = 1;
      let UU = jF();
      class uU extends UU {
        constructor(UU) {
          super(UU), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return UF = uU, uU.default = uU, UU.registerAtRule(uU), UF
    }

    function MF() {
      if (tF) return FF;
      tF = 1;
      let UU, uU, FU = jF();
      class tU extends FU {
        constructor(UU) {
          super(UU), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(UU, uU, FU) {
          let tU = super.normalize(UU);
          if (uU)
            if ("prepend" === FU) this.nodes.length > 1 ? uU.raws.before = this.nodes[1].raws.before : delete uU.raws.before;
            else if (this.first !== uU)
            for (let aU of tU) aU.raws.before = uU.raws.before;
          return tU
        }
        removeChild(UU, uU) {
          let FU = this.index(UU);
          return !uU && 0 === FU && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[FU].raws.before), super.removeChild(UU)
        }
        toResult() {
          let FU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new uU, this, FU).stringify()
        }
      }
      return tU.registerLazyResult = uU => {
        UU = uU
      }, tU.registerProcessor = UU => {
        uU = UU
      }, FF = tU, tU.default = tU, FU.registerRoot(tU), FF
    }

    function XF() {
      if (gF) return aF;
      gF = 1;
      let UU = {
        comma: uU => UU.split(uU, [","], !0),
        space: uU => UU.split(uU, [" ", "\n", "\t"]),
        split(UU, uU, FU) {
          let tU = [],
            aU = "",
            gU = !1,
            pU = 0,
            nU = !1,
            NU = "",
            dU = !1;
          for (let AU of UU) dU ? dU = !1 : "\\" === AU ? dU = !0 : nU ? AU === NU && (nU = !1) : '"' === AU || "'" === AU ? (nU = !0, NU = AU) : "(" === AU ? pU += 1 : ")" === AU ? pU > 0 && (pU -= 1) : 0 === pU && uU.includes(AU) && (gU = !0), gU ? ("" !== aU && tU.push(aU.trim()), aU = "", gU = !1) : aU += AU;
          return (FU || "" !== aU) && tU.push(aU.trim()), tU
        }
      };
      return aF = UU, UU.default = UU, aF
    }

    function RF() {
      if (nF) return pF;
      nF = 1;
      let UU = jF(),
        uU = XF();
      class FU extends UU {
        constructor(UU) {
          super(UU), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return uU.comma(this.selector)
        }
        set selectors(UU) {
          let uU = this.selector ? this.selector.match(/,\s*/) : null,
            FU = uU ? uU[0] : "," + this.raw("between", "beforeOpen");
          this.selector = UU.join(FU)
        }
      }
      return pF = FU, FU.default = FU, UU.registerRule(FU), pF
    }

    function fF() {
      if (dF) return NF;
      dF = 1;
      let UU = yF(),
        uU = function() {
          if (Du) return Vu;
          Du = 1;
          const UU = "'".charCodeAt(0),
            uU = '"'.charCodeAt(0),
            FU = "\\".charCodeAt(0),
            tU = "/".charCodeAt(0),
            aU = "\n".charCodeAt(0),
            gU = " ".charCodeAt(0),
            pU = "\f".charCodeAt(0),
            nU = "\t".charCodeAt(0),
            NU = "\r".charCodeAt(0),
            dU = "[".charCodeAt(0),
            AU = "]".charCodeAt(0),
            oU = "(".charCodeAt(0),
            WU = ")".charCodeAt(0),
            KU = "{".charCodeAt(0),
            xU = "}".charCodeAt(0),
            LU = ";".charCodeAt(0),
            eU = "*".charCodeAt(0),
            bU = ":".charCodeAt(0),
            qU = "@".charCodeAt(0),
            CU = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            vU = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            iU = /.[\r\n"'(/\\]/,
            sU = /[\da-f]/i;
          return Vu = function(GU) {
            let PU, hU, EU, yU, cU, zU, JU, SU, ZU, jU, QU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              rU = GU.css.valueOf(),
              IU = QU.ignoreErrors,
              kU = rU.length,
              BU = 0,
              MU = [],
              XU = [];

            function RU(UU) {
              throw GU.error("Unclosed " + UU, BU)
            }
            return {
              back: function(UU) {
                XU.push(UU)
              },
              endOfFile: function() {
                return 0 === XU.length && BU >= kU
              },
              nextToken: function(GU) {
                if (XU.length) return XU.pop();
                if (BU >= kU) return;
                let QU = !!GU && GU.ignoreUnclosed;
                switch (PU = rU.charCodeAt(BU), PU) {
                  case aU:
                  case gU:
                  case nU:
                  case NU:
                  case pU:
                    hU = BU;
                    do {
                      hU += 1, PU = rU.charCodeAt(hU)
                    } while (PU === gU || PU === aU || PU === nU || PU === NU || PU === pU);
                    jU = ["space", rU.slice(BU, hU)], BU = hU - 1;
                    break;
                  case dU:
                  case AU:
                  case KU:
                  case xU:
                  case bU:
                  case LU:
                  case WU: {
                    let UU = String.fromCharCode(PU);
                    jU = [UU, UU, BU];
                    break
                  }
                  case oU:
                    if (SU = MU.length ? MU.pop()[1] : "", ZU = rU.charCodeAt(BU + 1), "url" === SU && ZU !== UU && ZU !== uU && ZU !== gU && ZU !== aU && ZU !== nU && ZU !== pU && ZU !== NU) {
                      hU = BU;
                      do {
                        if (zU = !1, hU = rU.indexOf(")", hU + 1), -1 === hU) {
                          if (IU || QU) {
                            hU = BU;
                            break
                          }
                          RU("bracket")
                        }
                        for (JU = hU; rU.charCodeAt(JU - 1) === FU;) JU -= 1, zU = !zU
                      } while (zU);
                      jU = ["brackets", rU.slice(BU, hU + 1), BU, hU], BU = hU
                    } else hU = rU.indexOf(")", BU + 1), yU = rU.slice(BU, hU + 1), -1 === hU || iU.test(yU) ? jU = ["(", "(", BU] : (jU = ["brackets", yU, BU, hU], BU = hU);
                    break;
                  case UU:
                  case uU:
                    EU = PU === UU ? "'" : '"', hU = BU;
                    do {
                      if (zU = !1, hU = rU.indexOf(EU, hU + 1), -1 === hU) {
                        if (IU || QU) {
                          hU = BU + 1;
                          break
                        }
                        RU("string")
                      }
                      for (JU = hU; rU.charCodeAt(JU - 1) === FU;) JU -= 1, zU = !zU
                    } while (zU);
                    jU = ["string", rU.slice(BU, hU + 1), BU, hU], BU = hU;
                    break;
                  case qU:
                    CU.lastIndex = BU + 1, CU.test(rU), hU = 0 === CU.lastIndex ? rU.length - 1 : CU.lastIndex - 2, jU = ["at-word", rU.slice(BU, hU + 1), BU, hU], BU = hU;
                    break;
                  case FU:
                    for (hU = BU, cU = !0; rU.charCodeAt(hU + 1) === FU;) hU += 1, cU = !cU;
                    if (PU = rU.charCodeAt(hU + 1), cU && PU !== tU && PU !== gU && PU !== aU && PU !== nU && PU !== NU && PU !== pU && (hU += 1, sU.test(rU.charAt(hU)))) {
                      for (; sU.test(rU.charAt(hU + 1));) hU += 1;
                      rU.charCodeAt(hU + 1) === gU && (hU += 1)
                    }
                    jU = ["word", rU.slice(BU, hU + 1), BU, hU], BU = hU;
                    break;
                  default:
                    PU === tU && rU.charCodeAt(BU + 1) === eU ? (hU = rU.indexOf("*/", BU + 2) + 1, 0 === hU && (IU || QU ? hU = rU.length : RU("comment")), jU = ["comment", rU.slice(BU, hU + 1), BU, hU], BU = hU) : (vU.lastIndex = BU + 1, vU.test(rU), hU = 0 === vU.lastIndex ? rU.length - 1 : vU.lastIndex - 2, jU = ["word", rU.slice(BU, hU + 1), BU, hU], MU.push(jU), BU = hU)
                }
                return BU++, jU
              },
              position: function() {
                return BU
              }
            }
          }, Vu
        }(),
        FU = ZF(),
        tU = BF(),
        aU = MF(),
        gU = RF();
      const pU = {
        empty: !0,
        space: !0
      };
      return NF = class {
        constructor(UU) {
          this.input = UU, this.root = new aU, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: UU,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(UU) {
          let uU, FU, aU, gU = new tU;
          gU.name = UU[1].slice(1), "" === gU.name && this.unnamedAtrule(gU, UU), this.init(gU, UU[2]);
          let pU = !1,
            nU = !1,
            NU = [],
            dU = [];
          for (; !this.tokenizer.endOfFile();) {
            if (uU = (UU = this.tokenizer.nextToken())[0], "(" === uU || "[" === uU ? dU.push("(" === uU ? ")" : "]") : "{" === uU && dU.length > 0 ? dU.push("}") : uU === dU[dU.length - 1] && dU.pop(), 0 === dU.length) {
              if (";" === uU) {
                gU.source.end = this.mC(UU[2]), gU.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === uU) {
                nU = !0;
                break
              }
              if ("}" === uU) {
                if (NU.length > 0) {
                  for (aU = NU.length - 1, FU = NU[aU]; FU && "space" === FU[0];) FU = NU[--aU];
                  FU && (gU.source.end = this.mC(FU[3] || FU[2]), gU.source.end.offset++)
                }
                this.end(UU);
                break
              }
              NU.push(UU)
            } else NU.push(UU);
            if (this.tokenizer.endOfFile()) {
              pU = !0;
              break
            }
          }
          gU.raws.between = this.spacesAndCommentsFromEnd(NU), NU.length ? (gU.raws.afterName = this.spacesAndCommentsFromStart(NU), this.raw(gU, "params", NU), pU && (UU = NU[NU.length - 1], gU.source.end = this.mC(UU[3] || UU[2]), gU.source.end.offset++, this.spaces = gU.raws.between, gU.raws.between = "")) : (gU.raws.afterName = "", gU.params = ""), nU && (gU.nodes = [], this.current = gU)
        }
        checkMissedSemicolon(UU) {
          let uU = this.colon(UU);
          if (!1 === uU) return;
          let FU, tU = 0;
          for (let aU = uU - 1; aU >= 0 && (FU = UU[aU], "space" === FU[0] || (tU += 1, 2 !== tU)); aU--);
          throw this.input.error("Missed semicolon", "word" === FU[0] ? FU[3] + 1 : FU[2])
        }
        colon(UU) {
          let uU, FU, tU, aU = 0;
          for (let [gU, pU] of UU.entries()) {
            if (uU = pU, FU = uU[0], "(" === FU && (aU += 1), ")" === FU && (aU -= 1), 0 === aU && ":" === FU) {
              if (tU) {
                if ("word" === tU[0] && "progid" === tU[1]) continue;
                return gU
              }
              this.doubleColon(uU)
            }
            tU = uU
          }
          return !1
        }
        comment(UU) {
          let uU = new FU;
          this.init(uU, UU[2]), uU.source.end = this.mC(UU[3] || UU[2]), uU.source.end.offset++;
          let tU = UU[1].slice(2, -2);
          if (/^\s*$/.test(tU)) uU.text = "", uU.raws.left = tU, uU.raws.right = "";
          else {
            let UU = tU.match(/^(\s*)([^]*\S)(\s*)$/);
            uU.text = UU[2], uU.raws.left = UU[1], uU.raws.right = UU[3]
          }
        }
        createTokenizer() {
          this.tokenizer = uU(this.input)
        }
        decl(uU, FU) {
          let tU = new UU;
          this.init(tU, uU[0][2]);
          let aU, gU = uU[uU.length - 1];
          for (";" === gU[0] && (this.semicolon = !0, uU.pop()), tU.source.end = this.mC(gU[3] || gU[2] || function(UU) {
              for (let uU = UU.length - 1; uU >= 0; uU--) {
                let FU = UU[uU],
                  tU = FU[3] || FU[2];
                if (tU) return tU
              }
            }(uU)), tU.source.end.offset++;
            "word" !== uU[0][0];) 1 === uU.length && this.unknownWord(uU), tU.raws.before += uU.shift()[1];
          for (tU.source.start = this.mC(uU[0][2]), tU.prop = ""; uU.length;) {
            let UU = uU[0][0];
            if (":" === UU || "space" === UU || "comment" === UU) break;
            tU.prop += uU.shift()[1]
          }
          for (tU.raws.between = ""; uU.length;) {
            if (aU = uU.shift(), ":" === aU[0]) {
              tU.raws.between += aU[1];
              break
            }
            "word" === aU[0] && /\w/.test(aU[1]) && this.unknownWord([aU]), tU.raws.between += aU[1]
          }
          "_" !== tU.prop[0] && "*" !== tU.prop[0] || (tU.raws.before += tU.prop[0], tU.prop = tU.prop.slice(1));
          let pU, nU = [];
          for (; uU.length && (pU = uU[0][0], "space" === pU || "comment" === pU);) nU.push(uU.shift());
          this.precheckMissedSemicolon(uU);
          for (let UU = uU.length - 1; UU >= 0; UU--) {
            if (aU = uU[UU], "!important" === aU[1].toLowerCase()) {
              tU.important = !0;
              let FU = this.stringFrom(uU, UU);
              FU = this.spacesFromEnd(uU) + FU, " !important" !== FU && (tU.raws.important = FU);
              break
            }
            if ("important" === aU[1].toLowerCase()) {
              let FU = uU.slice(0),
                aU = "";
              for (let uU = UU; uU > 0; uU--) {
                let UU = FU[uU][0];
                if (0 === aU.trim().indexOf("!") && "space" !== UU) break;
                aU = FU.pop()[1] + aU
              }
              0 === aU.trim().indexOf("!") && (tU.important = !0, tU.raws.important = aU, uU = FU)
            }
            if ("space" !== aU[0] && "comment" !== aU[0]) break
          }
          uU.some((UU => "space" !== UU[0] && "comment" !== UU[0])) && (tU.raws.between += nU.map((UU => UU[1])).join(""), nU = []), this.raw(tU, "value", nU.concat(uU), FU), tU.value.includes(":") && !FU && this.checkMissedSemicolon(uU)
        }
        doubleColon(UU) {
          throw this.input.error("Double colon", {
            offset: UU[2]
          }, {
            offset: UU[2] + UU[1].length
          })
        }
        emptyRule(UU) {
          let uU = new gU;
          this.init(uU, UU[2]), uU.selector = "", uU.raws.between = "", this.current = uU
        }
        end(UU) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.mC(UU[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(UU)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.mC(this.tokenizer.position())
        }
        freeSemicolon(UU) {
          if (this.spaces += UU[1], this.current.nodes) {
            let UU = this.current.nodes[this.current.nodes.length - 1];
            UU && "rule" === UU.type && !UU.raws.ownSemicolon && (UU.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        mC(UU) {
          let uU = this.input.fromOffset(UU);
          return {
            column: uU.col,
            line: uU.line,
            offset: UU
          }
        }
        init(UU, uU) {
          this.current.push(UU), UU.source = {
            input: this.input,
            start: this.mC(uU)
          }, UU.raws.before = this.spaces, this.spaces = "", "comment" !== UU.type && (this.semicolon = !1)
        }
        other(UU) {
          let uU = !1,
            FU = null,
            tU = !1,
            aU = null,
            gU = [],
            pU = UU[1].startsWith("--"),
            nU = [],
            NU = UU;
          for (; NU;) {
            if (FU = NU[0], nU.push(NU), "(" === FU || "[" === FU) aU || (aU = NU), gU.push("(" === FU ? ")" : "]");
            else if (pU && tU && "{" === FU) aU || (aU = NU), gU.push("}");
            else if (0 === gU.length) {
              if (";" === FU) {
                if (tU) return void this.decl(nU, pU);
                break
              }
              if ("{" === FU) return void this.rule(nU);
              if ("}" === FU) {
                this.tokenizer.back(nU.pop()), uU = !0;
                break
              }
              ":" === FU && (tU = !0)
            } else FU === gU[gU.length - 1] && (gU.pop(), 0 === gU.length && (aU = null));
            NU = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (uU = !0), gU.length > 0 && this.unclosedBracket(aU), uU && tU) {
            if (!pU)
              for (; nU.length && (NU = nU[nU.length - 1][0], "space" === NU || "comment" === NU);) this.tokenizer.back(nU.pop());
            this.decl(nU, pU)
          } else this.unknownWord(nU)
        }
        parse() {
          let UU;
          for (; !this.tokenizer.endOfFile();) switch (UU = this.tokenizer.nextToken(), UU[0]) {
            case "space":
              this.spaces += UU[1];
              break;
            case ";":
              this.freeSemicolon(UU);
              break;
            case "}":
              this.end(UU);
              break;
            case "comment":
              this.comment(UU);
              break;
            case "at-word":
              this.atrule(UU);
              break;
            case "{":
              this.emptyRule(UU);
              break;
            default:
              this.other(UU)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(UU, uU, FU, tU) {
          let aU, gU, nU, NU, dU = FU.length,
            AU = "",
            oU = !0;
          for (let WU = 0; WU < dU; WU += 1) aU = FU[WU], gU = aU[0], "space" !== gU || WU !== dU - 1 || tU ? "comment" === gU ? (NU = FU[WU - 1] ? FU[WU - 1][0] : "empty", nU = FU[WU + 1] ? FU[WU + 1][0] : "empty", pU[NU] || pU[nU] || "," === AU.slice(-1) ? oU = !1 : AU += aU[1]) : AU += aU[1] : oU = !1;
          if (!oU) {
            let tU = FU.reduce(((UU, uU) => UU + uU[1]), "");
            UU.raws[uU] = {
              raw: tU,
              value: AU
            }
          }
          UU[uU] = AU
        }
        rule(UU) {
          UU.pop();
          let uU = new gU;
          this.init(uU, UU[0][2]), uU.raws.between = this.spacesAndCommentsFromEnd(UU), this.raw(uU, "selector", UU), this.current = uU
        }
        spacesAndCommentsFromEnd(UU) {
          let uU, FU = "";
          for (; UU.length && (uU = UU[UU.length - 1][0], "space" === uU || "comment" === uU);) FU = UU.pop()[1] + FU;
          return FU
        }
        spacesAndCommentsFromStart(UU) {
          let uU, FU = "";
          for (; UU.length && (uU = UU[0][0], "space" === uU || "comment" === uU);) FU += UU.shift()[1];
          return FU
        }
        spacesFromEnd(UU) {
          let uU, FU = "";
          for (; UU.length && (uU = UU[UU.length - 1][0], "space" === uU);) FU = UU.pop()[1] + FU;
          return FU
        }
        stringFrom(UU, uU) {
          let FU = "";
          for (let tU = uU; tU < UU.length; tU++) FU += UU[tU][1];
          return UU.splice(uU, UU.length - uU), FU
        }
        unclosedBlock() {
          let UU = this.current.source.start;
          throw this.input.error("Unclosed block", UU.line, UU.column)
        }
        unclosedBracket(UU) {
          throw this.input.error("Unclosed bracket", {
            offset: UU[2]
          }, {
            offset: UU[2] + 1
          })
        }
        unexpectedClose(UU) {
          throw this.input.error("Unexpected }", {
            offset: UU[2]
          }, {
            offset: UU[2] + 1
          })
        }
        unknownWord(UU) {
          throw this.input.error("Unknown word", {
            offset: UU[0][2]
          }, {
            offset: UU[0][2] + UU[0][1].length
          })
        }
        unnamedAtrule(UU, uU) {
          throw this.input.error("At-rule without name", {
            offset: uU[2]
          }, {
            offset: uU[2] + uU[1].length
          })
        }
      }
    }

    function lF() {
      if (oF) return AF;
      oF = 1;
      let UU = jF(),
        uU = fF(),
        FU = JF();

      function tU(UU, tU) {
        let aU = new FU(UU, tU),
          gU = new uU(aU);
        try {
          gU.parse()
        } catch (pU) {
          throw pU
        }
        return gU.root
      }
      return AF = tU, tU.default = tU, UU.registerParse(tU), AF
    }

    function OF() {
      if (KF) return WF;
      KF = 1;
      let {
        isClean: UU,
        my: uU
      } = GF(), FU = SF(), tU = hF(), aU = jF(), gU = QF(), pU = (rF(), kF()), nU = lF(), NU = MF();
      const dU = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        AU = {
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
        oU = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function WU(UU) {
        return "object" === typeof UU && "function" === typeof UU.then
      }

      function KU(UU) {
        let uU = !1,
          FU = dU[UU.type];
        return "decl" === UU.type ? uU = UU.prop.toLowerCase() : "atrule" === UU.type && (uU = UU.name.toLowerCase()), uU && UU.append ? [FU, FU + "-" + uU, 0, FU + "Exit", FU + "Exit-" + uU] : uU ? [FU, FU + "-" + uU, FU + "Exit", FU + "Exit-" + uU] : UU.append ? [FU, 0, FU + "Exit"] : [FU, FU + "Exit"]
      }

      function xU(UU) {
        let uU;
        return uU = "document" === UU.type ? ["Document", 0, "DocumentExit"] : "root" === UU.type ? ["Root", 0, "RootExit"] : KU(UU), {
          eventIndex: 0,
          events: uU,
          iterator: 0,
          node: UU,
          visitorIndex: 0,
          visitors: []
        }
      }

      function LU(uU) {
        return uU[UU] = !1, uU.nodes && uU.nodes.forEach((UU => LU(UU))), uU
      }
      let eU = {};
      class bU {
        constructor(UU, FU, tU) {
          let gU;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof FU || null === FU || "root" !== FU.type && "document" !== FU.type)
            if (FU instanceof bU || FU instanceof pU) gU = LU(FU.root), FU.map && ("undefined" === typeof tU.map && (tU.map = {}), tU.map.inline || (tU.map.inline = !1), tU.map.prev = FU.map);
            else {
              let UU = nU;
              tU.syntax && (UU = tU.syntax.parse), tU.parser && (UU = tU.parser), UU.parse && (UU = UU.parse);
              try {
                gU = UU(FU, tU)
              } catch (NU) {
                this.processed = !0, this.error = NU
              }
              gU && !gU[uU] && aU.rebuild(gU)
            }
          else gU = LU(FU);
          this.result = new pU(UU, gU, tU), this.helpers = {
            ...eU,
            postcss: eU,
            result: this.result
          }, this.plugins = this.processor.plugins.map((UU => "object" === typeof UU && UU.prepare ? {
            ...UU,
            ...UU.prepare(this.result)
          } : UU))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (UU) {
          return this.async().catch(UU)
        } finally(UU) {
          return this.async().then(UU, UU)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(UU, uU) {
          let FU = this.result.lastPlugin;
          try {
            uU && uU.addToError(UU), this.error = UU, "CssSyntaxError" !== UU.name || UU.plugin ? FU.postcssVersion : (UU.plugin = FU.postcssPlugin, UU.setMessage())
          } catch (tU) {
            console && console.error && console.error(tU)
          }
          return UU
        }
        prepareVisitors() {
          this.listeners = {};
          let UU = (UU, uU, FU) => {
            this.listeners[uU] || (this.listeners[uU] = []), this.listeners[uU].push([UU, FU])
          };
          for (let uU of this.plugins)
            if ("object" === typeof uU)
              for (let FU in uU) {
                if (!AU[FU] && /^[A-Z]/.test(FU)) throw new Error(`Unknown event ${FU} in ${uU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!oU[FU])
                  if ("object" === typeof uU[FU])
                    for (let tU in uU[FU]) UU(uU, "*" === tU ? FU : FU + "-" + tU.toLowerCase(), uU[FU][tU]);
                  else "function" === typeof uU[FU] && UU(uU, FU, uU[FU])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let UU = 0; UU < this.plugins.length; UU++) {
            let FU = this.plugins[UU],
              tU = this.runOnRoot(FU);
            if (WU(tU)) try {
              await tU
            } catch (uU) {
              throw this.handleError(uU)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let uU = this.result.root;
            for (; !uU[UU];) {
              uU[UU] = !0;
              let tU = [xU(uU)];
              for (; tU.length > 0;) {
                let UU = this.visitTick(tU);
                if (WU(UU)) try {
                  await UU
                } catch (FU) {
                  let UU = tU[tU.length - 1].node;
                  throw this.handleError(FU, UU)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [UU, tU] of this.listeners.OnceExit) {
                this.result.lastPlugin = UU;
                try {
                  if ("document" === uU.type) {
                    let UU = uU.nodes.map((UU => tU(UU, this.helpers)));
                    await Promise.all(UU)
                  } else await tU(uU, this.helpers)
                } catch (FU) {
                  throw this.handleError(FU)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(UU) {
          this.result.lastPlugin = UU;
          try {
            if ("object" === typeof UU && UU.Once) {
              if ("document" === this.result.root.type) {
                let uU = this.result.root.nodes.map((uU => UU.Once(uU, this.helpers)));
                return WU(uU[0]) ? Promise.all(uU) : uU
              }
              return UU.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof UU) return UU(this.result.root, this.result)
          } catch (uU) {
            throw this.handleError(uU)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let UU = this.result.opts,
            uU = tU;
          UU.syntax && (uU = UU.syntax.stringify), UU.stringifier && (uU = UU.stringifier), uU.stringify && (uU = uU.stringify);
          let aU = new FU(uU, this.result.root, this.result.opts).generate();
          return this.result.css = aU[0], this.result.map = aU[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let UU of this.plugins) {
            if (WU(this.runOnRoot(UU))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let uU = this.result.root;
            for (; !uU[UU];) uU[UU] = !0, this.walkSync(uU);
            if (this.listeners.OnceExit)
              if ("document" === uU.type)
                for (let UU of uU.nodes) this.visitSync(this.listeners.OnceExit, UU);
              else this.visitSync(this.listeners.OnceExit, uU)
          }
          return this.result
        }
        then(UU, uU) {
          return this.async().then(UU, uU)
        }
        toString() {
          return this.css
        }
        visitSync(UU, uU) {
          for (let [tU, aU] of UU) {
            let UU;
            this.result.lastPlugin = tU;
            try {
              UU = aU(uU, this.helpers)
            } catch (FU) {
              throw this.handleError(FU, uU.proxyOf)
            }
            if ("root" !== uU.type && "document" !== uU.type && !uU.parent) return !0;
            if (WU(UU)) throw this.getAsyncError()
          }
        }
        visitTick(uU) {
          let FU = uU[uU.length - 1],
            {
              node: tU,
              visitors: aU
            } = FU;
          if ("root" !== tU.type && "document" !== tU.type && !tU.parent) return void uU.pop();
          if (aU.length > 0 && FU.visitorIndex < aU.length) {
            let [UU, uU] = aU[FU.visitorIndex];
            FU.visitorIndex += 1, FU.visitorIndex === aU.length && (FU.visitors = [], FU.visitorIndex = 0), this.result.lastPlugin = UU;
            try {
              return uU(tU.toProxy(), this.helpers)
            } catch (pU) {
              throw this.handleError(pU, tU)
            }
          }
          if (0 !== FU.iterator) {
            let aU, gU = FU.iterator;
            for (; aU = tU.nodes[tU.indexes[gU]];)
              if (tU.indexes[gU] += 1, !aU[UU]) return aU[UU] = !0, void uU.push(xU(aU));
            FU.iterator = 0, delete tU.indexes[gU]
          }
          let gU = FU.events;
          for (; FU.eventIndex < gU.length;) {
            let uU = gU[FU.eventIndex];
            if (FU.eventIndex += 1, 0 === uU) return void(tU.nodes && tU.nodes.length && (tU[UU] = !0, FU.iterator = tU.getIterator()));
            if (this.listeners[uU]) return void(FU.visitors = this.listeners[uU])
          }
          uU.pop()
        }
        walkSync(uU) {
          uU[UU] = !0;
          let FU = KU(uU);
          for (let tU of FU)
            if (0 === tU) uU.nodes && uU.each((uU => {
              uU[UU] || this.walkSync(uU)
            }));
            else {
              let UU = this.listeners[tU];
              if (UU && this.visitSync(UU, uU.toProxy())) return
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
      return bU.registerPostcss = UU => {
        eU = UU
      }, WF = bU, bU.default = bU, NU.registerLazyResult(bU), gU.registerLazyResult(bU), WF
    }

    function TF() {
      if (bF) return eF;
      bF = 1;
      let UU = function() {
          if (LF) return xF;
          LF = 1;
          let UU = SF(),
            uU = hF(),
            FU = (rF(), lF());
          const tU = kF();
          class aU {
            constructor(FU, aU, gU) {
              let pU;
              aU = aU.toString(), this.stringified = !1, this._processor = FU, this._css = aU, this._opts = gU, this._map = void 0;
              let nU = uU;
              this.result = new tU(this._processor, pU, this._opts), this.result.css = aU;
              let NU = this;
              Object.defineProperty(this.result, "root", {
                get: () => NU.root
              });
              let dU = new UU(nU, pU, this._opts, aU);
              if (dU.isMap()) {
                let [UU, uU] = dU.generate();
                UU && (this.result.css = UU), uU && (this.result.map = uU)
              } else dU.clearAnnotation(), this.result.css = dU.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (UU) {
              return this.async().catch(UU)
            } finally(UU) {
              return this.async().then(UU, UU)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(UU, uU) {
              return this.async().then(UU, uU)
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
              let UU, uU = FU;
              try {
                UU = uU(this._css, this._opts)
              } catch (tU) {
                this.error = tU
              }
              if (this.error) throw this.error;
              return this._root = UU, UU
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return xF = aU, aU.default = aU, xF
        }(),
        uU = OF(),
        FU = QF(),
        tU = MF();
      class aU {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(UU)
        }
        normalize(UU) {
          let uU = [];
          for (let FU of UU)
            if (!0 === FU.postcss ? FU = FU() : FU.postcss && (FU = FU.postcss), "object" === typeof FU && Array.isArray(FU.plugins)) uU = uU.concat(FU.plugins);
            else if ("object" === typeof FU && FU.postcssPlugin) uU.push(FU);
          else if ("function" === typeof FU) uU.push(FU);
          else {
            if ("object" !== typeof FU || !FU.parse && !FU.stringify) throw new Error(FU + " is not a PostCSS plugin")
          }
          return uU
        }
        process(FU) {
          let tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || tU.parser || tU.stringifier || tU.syntax ? new uU(this, FU, tU) : new UU(this, FU, tU)
        }
        use(UU) {
          return this.plugins = this.plugins.concat(this.normalize([UU])), this
        }
      }
      return eF = aU, aU.default = aU, tU.registerProcessor(aU), FU.registerProcessor(aU), eF
    }
    const HF = Wu(function() {
      if (iF) return vF;
      iF = 1;
      let UU = vu(),
        uU = yF(),
        FU = OF(),
        tU = jF(),
        aU = TF(),
        gU = hF(),
        pU = function() {
          if (CF) return qF;
          CF = 1;
          let UU = yF(),
            uU = zF(),
            FU = ZF(),
            tU = BF(),
            aU = JF(),
            gU = MF(),
            pU = RF();

          function nU(NU, dU) {
            if (Array.isArray(NU)) return NU.map((UU => nU(UU)));
            let {
              inputs: AU,
              ...oU
            } = NU;
            if (AU) {
              dU = [];
              for (let UU of AU) {
                let FU = {
                  ...UU,
                  __proto__: aU.prototype
                };
                FU.map && (FU.map = {
                  ...FU.map,
                  __proto__: uU.prototype
                }), dU.push(FU)
              }
            }
            if (oU.nodes && (oU.nodes = NU.nodes.map((UU => nU(UU, dU)))), oU.source) {
              let {
                inputId: UU,
                ...uU
              } = oU.source;
              oU.source = uU, null != UU && (oU.source.input = dU[UU])
            }
            if ("root" === oU.type) return new gU(oU);
            if ("decl" === oU.type) return new UU(oU);
            if ("rule" === oU.type) return new pU(oU);
            if ("comment" === oU.type) return new FU(oU);
            if ("atrule" === oU.type) return new tU(oU);
            throw new Error("Unknown node type: " + NU.type)
          }
          return qF = nU, nU.default = nU, qF
        }(),
        nU = QF(),
        NU = IF(),
        dU = ZF(),
        AU = BF(),
        oU = kF(),
        WU = JF(),
        KU = lF(),
        xU = XF(),
        LU = RF(),
        eU = MF(),
        bU = EF();

      function qU() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return 1 === uU.length && Array.isArray(uU[0]) && (uU = uU[0]), new aU(uU)
      }
      return qU.plugin = function(UU, uU) {
        let FU, tU = !1;

        function gU() {
          console && console.warn && !tU && (tU = !0, console.warn(UU + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(UU + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let FU = uU(...arguments);
          return FU.postcssPlugin = UU, FU.postcssVersion = (new aU).version, FU
        }
        return Object.defineProperty(gU, "postcss", {
          get: () => (FU || (FU = gU()), FU)
        }), gU.process = function(UU, uU, FU) {
          return qU([gU(FU)]).process(UU, uU)
        }, gU
      }, qU.stringify = gU, qU.parse = KU, qU.fromJSON = pU, qU.list = xU, qU.comment = UU => new dU(UU), qU.atRule = UU => new AU(UU), qU.decl = UU => new uU(UU), qU.rule = UU => new LU(UU), qU.root = UU => new eU(UU), qU.document = UU => new nU(UU), qU.CssSyntaxError = UU, qU.Declaration = uU, qU.bD = tU, qU.Processor = aU, qU.Document = nU, qU.Comment = dU, qU.Warning = NU, qU.AtRule = AU, qU.Result = oU, qU.Input = WU, qU.Rule = LU, qU.Root = eU, qU.Node = bU, FU.registerPostcss(qU), vF = qU, qU.default = qU, vF
    }());
    HF.stringify, HF.fromJSON, HF.plugin, HF.parse, HF.list, HF.document, HF.comment, HF.atRule, HF.rule, HF.decl, HF.root, HF.CssSyntaxError, HF.Declaration, HF.bD, HF.Processor, HF.Document, HF.Comment, HF.Warning, HF.AtRule, HF.Result, HF.Input, HF.Rule, HF.Root, HF.Node;
    const mF = {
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

    function wF(UU, uU) {
      const FU = null == uU ? void 0 : uU.stylesWithHoverClass.get(UU);
      if (FU) return FU;
      let tU = UU;
      try {
        tU = HF([Au, ou]).process(UU).css
      } catch (aU) {
        console.warn("Failed to adapt css for replay", aU)
      }
      return null == uU || uU.stylesWithHoverClass.set(UU, tU), tU
    }

    function YF() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const VF = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      DF = new WeakSet;

    function Ut(UU) {
      if (UU.UNSAFE_allowUnprotectedRebuild) return;
      const uU = UU.doc.defaultView;
      if (uU && (!DF.has(UU.doc) || ! function(UU) {
          if (!UU || "IFRAME" !== UU.tagName) return !1;
          if (!("sandbox" in UU)) return !1;
          const uU = Array.from(UU.sandbox);
          return 1 === uU.length && "allow-same-origin" === uU[0]
        }(uU.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function ut(UU, uU, FU, tU) {
      const {
        doc: aU,
        hackCss: gU,
        cache: pU
      } = tU;
      UU.childNodes.length ? function(UU, uU, FU, tU) {
        const aU = [];
        for (const AU of UU.childNodes) AU.type === NU.Text && aU.push(AU);
        const gU = uU.split("/* rr_split */");
        for (; gU.length > 1 && gU.length > aU.length;) gU.splice(-2, 2, gU.slice(-2).join(""));
        let pU = "";
        FU && (pU = wF(gU.join(""), tU));
        let nU = 0,
          dU = -1;
        for (let NU = 0; NU < aU.length && NU !== gU.length; NU++) {
          const UU = aU[NU];
          let uU = gU[NU];
          const tU = NU < gU.length - 1 ? gU[NU + 1] : null;
          if (FU && tU) {
            let UU = nU,
              FU = tU.length;
            FU = Math.min(FU, 30);
            let aU = !1;
            for (; FU > 2; FU--) {
              const uU = tU.substring(0, FU),
                gU = pU.substring(nU).indexOf(uU);
              if (aU = -1 !== gU, aU) {
                UU += gU;
                break
              }
            }
            aU || (UU += uU.length), uU = pU.substring(nU, UU), nU = UU
          } else FU && (uU = pU.substring(nU)); - 1 !== dU && (uU = uU.substring(dU)), tU && (-1 !== dU || uU.endsWith("0p") && tU.startsWith("x")) && (dU = tU.indexOf("}"), -1 !== dU && (dU += 1, uU += tU.substring(0, dU))), UU.textContent = uU
        }
      }(UU, FU, gU, pU) : (gU && (FU = wF(FU, pU)), uU.appendChild(aU.createTextNode(FU)))
    }

    function Ft(UU, uU) {
      var FU;
      const {
        doc: tU,
        hackCss: aU,
        cache: gU
      } = uU;
      switch (UU.type) {
        case NU.Document:
          return tU.implementation.createDocument(null, "", null);
        case NU.DocumentType:
          return tU.implementation.createDocumentType(UU.name || "html", UU.publicId, UU.systemId);
        case NU.Element: {
          const aU = function(UU) {
            let uU = mF[UU.tagName] ? mF[UU.tagName] : UU.tagName;
            return "link" === uU && UU.attributes._cssText && (uU = "style"), uU
          }(UU);
          let gU;
          UU.isSVG ? gU = tU.createElementNS("http://www.w3.org/2000/svg", aU) : (UU.isCustom && (null == (FU = tU.defaultView) ? void 0 : FU.customElements) && !tU.defaultView.customElements.get(UU.tagName) && tU.defaultView.customElements.define(UU.tagName, class extends tU.defaultView.HTMLElement {}), gU = tU.createElement(aU));
          const nU = {};
          for (const FU in UU.attributes) {
            if (!Object.prototype.hasOwnProperty.call(UU.attributes, FU)) continue;
            let NU = UU.attributes[FU];
            if (("option" !== aU || "selected" !== FU || !1 !== NU) && null !== NU)
              if (!0 === NU && (NU = ""), FU.startsWith("rr_")) nU[FU] = NU;
              else {
                if ("string" !== typeof NU);
                else {
                  if ("style" === aU && "_cssText" === FU) {
                    ut(UU, gU, NU, uU);
                    continue
                  }
                  if ("textarea" === aU && "value" === FU) {
                    gU.appendChild(tU.createTextNode(NU)), UU.childNodes = [];
                    continue
                  }
                }
                try {
                  if (UU.isSVG && "xlink:href" === FU) gU.setAttributeNS("http://www.w3.org/1999/xlink", FU, NU.toString());
                  else if ("onload" === FU || "onclick" === FU || "onmouse" === FU.substring(0, 7)) gU.setAttribute("_" + FU, NU.toString());
                  else {
                    if ("meta" === aU && "Content-Security-Policy" === UU.attributes["http-equiv"] && "content" === FU) {
                      gU.setAttribute("csp-content", NU.toString());
                      continue
                    }
                    "link" === aU && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === aU && "prefetch" === UU.attributes.rel && "string" === typeof UU.attributes.href && "js" === SU(UU.attributes.href) || ("img" === aU && UU.attributes.srcset && UU.attributes.rr_dataURL ? gU.setAttribute("rrweb-original-srcset", UU.attributes.srcset) : gU.setAttribute(FU, NU.toString()))
                  }
                } catch (pU) {}
              }
          }
          for (const uU in nU) {
            const FU = nU[uU];
            if ("canvas" === aU && "rr_dataURL" === uU) {
              const UU = tU.createElement("img");
              UU.onload = () => {
                const uU = gU.getContext("2d");
                uU && uU.drawImage(UU, 0, 0, UU.width, UU.height)
              }, UU.src = FU.toString(), gU.RRNodeType && (gU.rr_dataURL = FU.toString())
            } else if ("img" === aU && "rr_dataURL" === uU) {
              const uU = gU;
              uU.currentSrc.startsWith("data:") || (uU.setAttribute("rrweb-original-src", UU.attributes.src), uU.src = FU.toString())
            }
            if ("rr_width" === uU) gU.style.setProperty("width", FU.toString());
            else if ("rr_height" === uU) gU.style.setProperty("height", FU.toString());
            else if ("rr_mediaCurrentTime" === uU && "number" === typeof FU) gU.currentTime = FU;
            else if ("rr_mediaState" === uU) switch (FU) {
              case "played":
                gU.play().catch((UU => console.warn("media playback error", UU)));
                break;
              case "paused":
                gU.pause()
            } else "rr_mediaPlaybackRate" === uU && "number" === typeof FU ? gU.playbackRate = FU : "rr_mediaMuted" === uU && "boolean" === typeof FU ? gU.muted = FU : "rr_mediaLoop" === uU && "boolean" === typeof FU ? gU.loop = FU : "rr_mediaVolume" === uU && "number" === typeof FU ? gU.volume = FU : "rr_open_mode" === uU && gU.setAttribute("rr_open_mode", FU)
          }
          if (UU.isShadowHost)
            if (gU.shadowRoot)
              for (; gU.shadowRoot.firstChild;) gU.shadowRoot.removeChild(gU.shadowRoot.firstChild);
            else gU.attachShadow({
              mode: "open"
            });
          return "input" !== aU && "textarea" !== aU || gU.setAttribute("autocomplete", "off"), gU
        }
        case NU.Text:
          return UU.isStyle && aU ? tU.createTextNode(wF(UU.textContent, gU)) : tU.createTextNode(UU.textContent);
        case NU.CDATA:
          return tU.createCDATASection(UU.textContent);
        case NU.Comment:
          return tU.createComment(UU.textContent);
        default:
          return null
      }
    }

    function tt(UU, uU) {
      const {
        doc: FU,
        mirror: tU,
        skipChild: aU = !1,
        hackCss: gU = !0,
        afterAppend: pU,
        cache: nU
      } = uU;
      if (tU.has(UU.id)) {
        const uU = tU.rgU(UU.id),
          FU = tU.getMeta(uU);
        if (AU = UU, (dU = FU) && AU && dU.type === AU.type && (dU.type === NU.Document ? dU.compatMode === AU.compatMode : dU.type === NU.DocumentType ? dU.name === AU.name && dU.publicId === AU.publicId && dU.systemId === AU.systemId : dU.type === NU.Comment || dU.type === NU.Text || dU.type === NU.CDATA ? dU.textContent === AU.textContent : dU.type === NU.Element && dU.tagName === AU.tagName && JSON.stringify(dU.attributes) === JSON.stringify(AU.attributes) && dU.isSVG === AU.isSVG && dU.needBlock === AU.needBlock)) return tU.rgU(UU.id)
      }
      var dU, AU;
      let oU = Ft(UU, {
        doc: FU,
        hackCss: gU,
        cache: nU
      });
      if (!oU) return null;
      if (UU.rootId && tU.rgU(UU.rootId) !== FU && tU.replace(UU.rootId, FU), UU.type === NU.Document && (FU.close(), FU.open(), "BackCompat" === UU.compatMode && UU.childNodes && UU.childNodes[0].type !== NU.DocumentType && (UU.childNodes[0].type === NU.Element && "xmlns" in UU.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === UU.childNodes[0].attributes.xmlns ? FU.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : FU.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), oU = FU), tU.add(oU, UU), (UU.type === NU.Document || UU.type === NU.Element) && !aU)
        for (const WU of UU.childNodes) {
          const uU = tt(WU, {
            doc: FU,
            mirror: tU,
            skipChild: !1,
            hackCss: gU,
            afterAppend: pU,
            cache: nU
          });
          if (uU) {
            if (WU.isShadow && vU(oU) && oU.shadowRoot) oU.shadowRoot.appendChild(uU);
            else if (UU.type === NU.Document && WU.type == NU.Element) {
              const UU = uU;
              let FU = null;
              UU.childNodes.forEach((UU => {
                "BODY" === UU.nodeName && (FU = UU)
              })), FU ? (UU.removeChild(FU), oU.appendChild(uU), UU.appendChild(FU)) : oU.appendChild(uU)
            } else oU.appendChild(uU);
            pU && pU(uU, WU.id)
          } else console.warn("Failed to rebuild", WU)
        }
      return oU
    }

    function gt(UU, uU) {
      Ut(uU);
      const {
        doc: FU,
        onVisit: tU,
        hackCss: aU = !0,
        afterAppend: gU,
        cache: pU,
        mirror: nU = new hU
      } = uU, dU = tt(UU, {
        doc: FU,
        mirror: nU,
        skipChild: !1,
        hackCss: aU,
        afterAppend: gU,
        cache: pU
      });
      return function(UU, uU) {
        for (const tU of UU.getIds()) UU.has(tU) && (FU = UU.rgU(tU), uU(FU));
        var FU
      }(nU, (UU => {
        tU && tU(UU),
          function(UU, uU) {
            const FU = uU.getMeta(UU);
            if ((null == FU ? void 0 : FU.type) !== NU.Element) return;
            const tU = UU;
            for (const aU in FU.attributes) {
              if (!Object.prototype.hasOwnProperty.call(FU.attributes, aU) || !aU.startsWith("rr_")) continue;
              const UU = FU.attributes[aU];
              "rr_scrollLeft" === aU && (tU.scrollLeft = UU), "rr_scrollTop" === aU && (tU.scrollTop = UU)
            }
          }(UU, nU)
      })), dU
    }
    var pt = Object.defineProperty,
      nt = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? pt(UU, uU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FU
      }) : UU[uU] = FU)(UU, "symbol" !== typeof uU ? uU + "" : uU, FU),
      Nt = Object.defineProperty,
      dt = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? Nt(UU, uU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FU
      }) : UU[uU] = FU)(UU, "symbol" !== typeof uU ? uU + "" : uU, FU);
    Date.now().toString();
    let At = class {
      constructor() {
        dt(this, "idNodeMap", new Map), dt(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var uU;
        if (!UU) return -1;
        return (null == (uU = this.getMeta(UU)) ? void 0 : uU.id) ?? -1
      }
      rgU(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const uU = this.getId(UU);
        this.idNodeMap.delete(uU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, uU) {
        const FU = uU.id;
        this.idNodeMap.set(FU, UU), this.nodeMetaMap.set(UU, uU)
      }
      replace(UU, uU) {
        const FU = this.rgU(UU);
        if (FU) {
          const UU = this.nodeMetaMap.get(FU);
          UU && this.nodeMetaMap.set(uU, UU)
        }
        this.idNodeMap.set(UU, uU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function ot(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }

    function Wt(UU) {
      if (UU.__esModule) return UU;
      var uU = UU.default;
      if ("function" == typeof uU) {
        var FU = function UU() {
          return this instanceof UU ? Reflect.construct(uU, arguments, this.constructor) : uU.apply(this, arguments)
        };
        FU.prototype = uU.prototype
      } else FU = {};
      return Object.defineProperty(FU, "__esModule", {
        value: !0
      }), Object.keys(UU).forEach((function(uU) {
        var tU = Object.getOwnPropertyDescriptor(UU, uU);
        Object.defineProperty(FU, uU, tU.get ? tU : {
          enumerable: !0,
          get: function() {
            return UU[uU]
          }
        })
      })), FU
    }
    var Kt, xt = {
      exports: {}
    };

    function Lt() {
      if (Kt) return xt.exports;
      Kt = 1;
      var UU = String,
        uU = function() {
          return {
            isColorSupported: !1,
            reset: UU,
            bold: UU,
            dim: UU,
            italic: UU,
            underline: UU,
            inverse: UU,
            hidden: UU,
            strikethrough: UU,
            black: UU,
            red: UU,
            green: UU,
            yellow: UU,
            blue: UU,
            magenta: UU,
            cyan: UU,
            white: UU,
            gray: UU,
            bgBlack: UU,
            bgRed: UU,
            bgGreen: UU,
            bgYellow: UU,
            bgBlue: UU,
            bgMagenta: UU,
            bgCyan: UU,
            bgWhite: UU
          }
        };
      return xt.exports = uU(), xt.exports.createColors = uU, xt.exports
    }
    const et = Wt(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var bt, qt;

    function Ct() {
      if (qt) return bt;
      qt = 1;
      let UU = Lt(),
        uU = et;
      class FU extends Error {
        constructor(UU, uU, tU, aU, gU, pU) {
          super(UU), this.name = "CssSyntaxError", this.reason = UU, gU && (this.file = gU), aU && (this.source = aU), pU && (this.plugin = pU), "undefined" !== typeof uU && "undefined" !== typeof tU && ("number" === typeof uU ? (this.line = uU, this.column = tU) : (this.line = uU.line, this.column = uU.column, this.endLine = tU.line, this.endColumn = tU.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, FU)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(FU) {
          if (!this.source) return "";
          let tU = this.source;
          null == FU && (FU = UU.isColorSupported), uU && FU && (tU = uU(tU));
          let aU, gU, pU = tU.split(/\r?\n/),
            nU = Math.max(this.line - 3, 0),
            NU = Math.min(this.line + 2, pU.length),
            dU = String(NU).length;
          if (FU) {
            let {
              bold: uU,
              gray: FU,
              red: tU
            } = UU.createColors(!0);
            aU = UU => uU(tU(UU)), gU = UU => FU(UU)
          } else aU = gU = UU => UU;
          return pU.slice(nU, NU).map(((UU, uU) => {
            let FU = nU + 1 + uU,
              tU = " " + (" " + FU).slice(-dU) + " | ";
            if (FU === this.line) {
              let uU = gU(tU.replace(/\d/g, " ")) + UU.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return aU(">") + gU(tU) + UU + "\n " + uU + aU("^")
            }
            return " " + gU(tU) + UU
          })).join("\n")
        }
        toString() {
          let UU = this.showSourceCode();
          return UU && (UU = "\n\n" + UU + "\n"), this.name + ": " + this.message + UU
        }
      }
      return bt = FU, FU.default = FU, bt
    }
    var vt, it, st, Gt, Pt, ht, Et, yt, ct, zt, Jt, St, Zt, jt, Qt, rt, It, kt, Bt, Mt, Xt, Rt, ft, lt, Ot, Tt, Ht, mt, wt, Yt, Vt, Dt, Ua, ua, Fa, ta, aa, ga, pa, na, Na, da, Aa, oa, Wa, Ka, xa, La, ea, ba, qa, Ca, va, ia = {};

    function sa() {
      return vt || (vt = 1, ia.isClean = Symbol("isClean"), ia.my = Symbol("my")), ia
    }

    function Ga() {
      if (st) return it;
      st = 1;
      const UU = {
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
      class uU {
        constructor(UU) {
          this.builder = UU
        }
        atrule(UU, uU) {
          let FU = "@" + UU.name,
            tU = UU.params ? this.rawValue(UU, "params") : "";
          if ("undefined" !== typeof UU.raws.afterName ? FU += UU.raws.afterName : tU && (FU += " "), UU.nodes) this.block(UU, FU + tU);
          else {
            let aU = (UU.raws.between || "") + (uU ? ";" : "");
            this.builder(FU + tU + aU, UU)
          }
        }
        beforeAfter(UU, uU) {
          let FU;
          FU = "decl" === UU.type ? this.raw(UU, null, "beforeDecl") : "comment" === UU.type ? this.raw(UU, null, "beforeComment") : "before" === uU ? this.raw(UU, null, "beforeRule") : this.raw(UU, null, "beforeClose");
          let tU = UU.parent,
            aU = 0;
          for (; tU && "root" !== tU.type;) aU += 1, tU = tU.parent;
          if (FU.includes("\n")) {
            let uU = this.raw(UU, null, "indent");
            if (uU.length)
              for (let UU = 0; UU < aU; UU++) FU += uU
          }
          return FU
        }
        block(UU, uU) {
          let FU, tU = this.raw(UU, "between", "beforeOpen");
          this.builder(uU + tU + "{", UU, "start"), UU.nodes && UU.nodes.length ? (this.body(UU), FU = this.raw(UU, "after")) : FU = this.raw(UU, "after", "emptyBody"), FU && this.builder(FU), this.builder("}", UU, "end")
        }
        body(UU) {
          let uU = UU.nodes.length - 1;
          for (; uU > 0 && "comment" === UU.nodes[uU].type;) uU -= 1;
          let FU = this.raw(UU, "semicolon");
          for (let tU = 0; tU < UU.nodes.length; tU++) {
            let aU = UU.nodes[tU],
              gU = this.raw(aU, "before");
            gU && this.builder(gU), this.stringify(aU, uU !== tU || FU)
          }
        }
        comment(UU) {
          let uU = this.raw(UU, "left", "commentLeft"),
            FU = this.raw(UU, "right", "commentRight");
          this.builder("/*" + uU + UU.text + FU + "*/", UU)
        }
        decl(UU, uU) {
          let FU = this.raw(UU, "between", "colon"),
            tU = UU.prop + FU + this.rawValue(UU, "value");
          UU.important && (tU += UU.raws.important || " !important"), uU && (tU += ";"), this.builder(tU, UU)
        }
        document(UU) {
          this.body(UU)
        }
        raw(uU, FU, tU) {
          let aU;
          if (tU || (tU = FU), FU && (aU = uU.raws[FU], "undefined" !== typeof aU)) return aU;
          let gU = uU.parent;
          if ("before" === tU) {
            if (!gU || "root" === gU.type && gU.first === uU) return "";
            if (gU && "document" === gU.type) return ""
          }
          if (!gU) return UU[tU];
          let pU = uU.root();
          if (pU.rawCache || (pU.rawCache = {}), "undefined" !== typeof pU.rawCache[tU]) return pU.rawCache[tU];
          if ("before" === tU || "after" === tU) return this.beforeAfter(uU, tU);
          {
            let UU = "raw" + ((nU = tU)[0].toUpperCase() + nU.slice(1));
            this[UU] ? aU = this[UU](pU, uU) : pU.walk((UU => {
              if (aU = UU.raws[FU], "undefined" !== typeof aU) return !1
            }))
          }
          var nU;
          return "undefined" === typeof aU && (aU = UU[tU]), pU.rawCache[tU] = aU, aU
        }
        rawBeforeClose(UU) {
          let uU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length > 0 && "undefined" !== typeof UU.raws.after) return uU = UU.raws.after, uU.includes("\n") && (uU = uU.replace(/[^\n]+$/, "")), !1
          })), uU && (uU = uU.replace(/\S/g, "")), uU
        }
        rawBeforeComment(UU, uU) {
          let FU;
          return UU.walkComments((UU => {
            if ("undefined" !== typeof UU.raws.before) return FU = UU.raws.before, FU.includes("\n") && (FU = FU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FU ? FU = this.raw(uU, null, "beforeDecl") : FU && (FU = FU.replace(/\S/g, "")), FU
        }
        rawBeforeDecl(UU, uU) {
          let FU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.before) return FU = UU.raws.before, FU.includes("\n") && (FU = FU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FU ? FU = this.raw(uU, null, "beforeRule") : FU && (FU = FU.replace(/\S/g, "")), FU
        }
        rawBeforeOpen(UU) {
          let uU;
          return UU.walk((UU => {
            if ("decl" !== UU.type && (uU = UU.raws.between, "undefined" !== typeof uU)) return !1
          })), uU
        }
        rawBeforeRule(UU) {
          let uU;
          return UU.walk((FU => {
            if (FU.nodes && (FU.parent !== UU || UU.first !== FU) && "undefined" !== typeof FU.raws.before) return uU = FU.raws.before, uU.includes("\n") && (uU = uU.replace(/[^\n]+$/, "")), !1
          })), uU && (uU = uU.replace(/\S/g, "")), uU
        }
        rawColon(UU) {
          let uU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.between) return uU = UU.raws.between.replace(/[^\s:]/g, ""), !1
          })), uU
        }
        rawEmptyBody(UU) {
          let uU;
          return UU.walk((UU => {
            if (UU.nodes && 0 === UU.nodes.length && (uU = UU.raws.after, "undefined" !== typeof uU)) return !1
          })), uU
        }
        rawIndent(UU) {
          if (UU.raws.indent) return UU.raws.indent;
          let uU;
          return UU.walk((FU => {
            let tU = FU.parent;
            if (tU && tU !== UU && tU.parent && tU.parent === UU && "undefined" !== typeof FU.raws.before) {
              let UU = FU.raws.before.split("\n");
              return uU = UU[UU.length - 1], uU = uU.replace(/\S/g, ""), !1
            }
          })), uU
        }
        rawSemicolon(UU) {
          let uU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length && "decl" === UU.last.type && (uU = UU.raws.semicolon, "undefined" !== typeof uU)) return !1
          })), uU
        }
        rawValue(UU, uU) {
          let FU = UU[uU],
            tU = UU.raws[uU];
          return tU && tU.value === FU ? tU.raw : FU
        }
        root(UU) {
          this.body(UU), UU.raws.after && this.builder(UU.raws.after)
        }
        rule(UU) {
          this.block(UU, this.rawValue(UU, "selector")), UU.raws.ownSemicolon && this.builder(UU.raws.ownSemicolon, UU, "end")
        }
        stringify(UU, uU) {
          if (!this[UU.type]) throw new Error("Unknown AST node type " + UU.type + ". Maybe you need to change PostCSS stringifier.");
          this[UU.type](UU, uU)
        }
      }
      return it = uU, uU.default = uU, it
    }

    function Pa() {
      if (Pt) return Gt;
      Pt = 1;
      let UU = Ga();

      function uU(uU, FU) {
        new UU(FU).stringify(uU)
      }
      return Gt = uU, uU.default = uU, Gt
    }

    function ha() {
      if (Et) return ht;
      Et = 1;
      let {
        isClean: UU,
        my: uU
      } = sa(), FU = Ct(), tU = Ga(), aU = Pa();

      function gU(UU, uU) {
        let FU = new UU.constructor;
        for (let tU in UU) {
          if (!Object.prototype.hasOwnProperty.call(UU, tU)) continue;
          if ("proxyCache" === tU) continue;
          let aU = UU[tU],
            pU = typeof aU;
          "parent" === tU && "object" === pU ? uU && (FU[tU] = uU) : "source" === tU ? FU[tU] = aU : Array.isArray(aU) ? FU[tU] = aU.map((UU => gU(UU, FU))) : ("object" === pU && null !== aU && (aU = gU(aU)), FU[tU] = aU)
        }
        return FU
      }
      class pU {
        constructor() {
          let FU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[UU] = !1, this[uU] = !0;
          for (let UU in FU)
            if ("nodes" === UU) {
              this.nodes = [];
              for (let uU of FU[UU]) "function" === typeof uU.clone ? this.append(uU.clone()) : this.append(uU)
            } else this[UU] = FU[UU]
        }
        addToError(UU) {
          if (UU.postcssNode = this, UU.stack && this.source && /\n\s{4}at /.test(UU.stack)) {
            let uU = this.source;
            UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${uU.input.from}:${uU.start.line}:${uU.start.column}$&`)
          }
          return UU
        }
        after(UU) {
          return this.parent.insertAfter(this, UU), this
        }
        assign() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let uU in UU) this[uU] = UU[uU];
          return this
        }
        before(UU) {
          return this.parent.insertBefore(this, UU), this
        }
        cleanRaws(UU) {
          delete this.raws.before, delete this.raws.after, UU || delete this.raws.between
        }
        clone() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            uU = gU(this);
          for (let FU in UU) uU[FU] = UU[FU];
          return uU
        }
        cloneAfter() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            uU = this.clone(UU);
          return this.parent.insertAfter(this, uU), uU
        }
        cloneBefore() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            uU = this.clone(UU);
          return this.parent.insertBefore(this, uU), uU
        }
        error(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: FU,
              start: tU
            } = this.rangeBy(uU);
            return this.source.input.error(UU, {
              column: tU.column,
              line: tU.line
            }, {
              column: FU.column,
              line: FU.line
            }, uU)
          }
          return new FU(UU)
        }
        getProxyProcessor() {
          return {
            get: (UU, uU) => "proxyOf" === uU ? UU : "root" === uU ? () => UU.root().toProxy() : UU[uU],
            set: (UU, uU, FU) => (UU[uU] === FU || (UU[uU] = FU, "prop" !== uU && "value" !== uU && "name" !== uU && "params" !== uU && "important" !== uU && "text" !== uU || UU.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[UU]) {
            this[UU] = !1;
            let uU = this;
            for (; uU = uU.parent;) uU[UU] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU + 1]
        }
        positionBy(UU, uU) {
          let FU = this.source.start;
          if (UU.index) FU = this.positionInside(UU.index, uU);
          else if (UU.word) {
            let tU = (uU = this.toString()).indexOf(UU.word); - 1 !== tU && (FU = this.positionInside(tU, uU))
          }
          return FU
        }
        positionInside(UU, uU) {
          let FU = uU || this.toString(),
            tU = this.source.start.column,
            aU = this.source.start.line;
          for (let gU = 0; gU < UU; gU++) "\n" === FU[gU] ? (tU = 1, aU += 1) : tU += 1;
          return {
            column: tU,
            line: aU
          }
        }
        prev() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU - 1]
        }
        rangeBy(UU) {
          let uU = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            FU = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: uU.column + 1,
              line: uU.line
            };
          if (UU.word) {
            let tU = this.toString(),
              aU = tU.indexOf(UU.word); - 1 !== aU && (uU = this.positionInside(aU, tU), FU = this.positionInside(aU + UU.word.length, tU))
          } else UU.start ? uU = {
            column: UU.start.column,
            line: UU.start.line
          } : UU.index && (uU = this.positionInside(UU.index)), UU.end ? FU = {
            column: UU.end.column,
            line: UU.end.line
          } : "number" === typeof UU.endIndex ? FU = this.positionInside(UU.endIndex) : UU.index && (FU = this.positionInside(UU.index + 1));
          return (FU.line < uU.line || FU.line === uU.line && FU.column <= uU.column) && (FU = {
            column: uU.column + 1,
            line: uU.line
          }), {
            end: FU,
            start: uU
          }
        }
        raw(UU, uU) {
          return (new tU).raw(this, UU, uU)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let tU = this,
              aU = !1;
            for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
            for (let UU of uU) UU === this ? aU = !0 : aU ? (this.parent.insertAfter(tU, UU), tU = UU) : this.parent.insertBefore(tU, UU);
            aU || this.remove()
          }
          return this
        }
        root() {
          let UU = this;
          for (; UU.parent && "document" !== UU.parent.type;) UU = UU.parent;
          return UU
        }
        toJSON(UU, uU) {
          let FU = {},
            tU = null == uU;
          uU = uU || new Map;
          let aU = 0;
          for (let gU in this) {
            if (!Object.prototype.hasOwnProperty.call(this, gU)) continue;
            if ("parent" === gU || "proxyCache" === gU) continue;
            let UU = this[gU];
            if (Array.isArray(UU)) FU[gU] = UU.map((UU => "object" === typeof UU && UU.toJSON ? UU.toJSON(null, uU) : UU));
            else if ("object" === typeof UU && UU.toJSON) FU[gU] = UU.toJSON(null, uU);
            else if ("source" === gU) {
              let tU = uU.get(UU.input);
              null == tU && (tU = aU, uU.set(UU.input, aU), aU++), FU[gU] = {
                end: UU.end,
                inputId: tU,
                start: UU.start
              }
            } else FU[gU] = UU
          }
          return tU && (FU.inputs = [...uU.keys()].map((UU => UU.toJSON()))), FU
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aU;
          UU.stringify && (UU = UU.stringify);
          let uU = "";
          return UU(this, (UU => {
            uU += UU
          })), uU
        }
        warn(UU, uU, FU) {
          let tU = {
            node: this
          };
          for (let aU in FU) tU[aU] = FU[aU];
          return UU.warn(uU, tU)
        }
        get proxyOf() {
          return this
        }
      }
      return ht = pU, pU.default = pU, ht
    }

    function Ea() {
      if (ct) return yt;
      ct = 1;
      let UU = ha();
      class uU extends UU {
        constructor(UU) {
          UU && "undefined" !== typeof UU.value && "string" !== typeof UU.value && (UU = {
            ...UU,
            value: String(UU.value)
          }), super(UU), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return yt = uU, uU.default = uU, yt
    }

    function ya() {
      if (Jt) return zt;
      Jt = 1;
      return zt = {
        nanoid: function() {
          let UU = "",
            uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; uU--;) UU += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return UU
        },
        customAlphabet: function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let FU = "",
              tU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uU;
            for (; tU--;) FU += UU[Math.random() * UU.length | 0];
            return FU
          }
        }
      }, zt
    }

    function ca() {
      if (Zt) return St;
      Zt = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: uU
      } = et, {
        existsSync: FU,
        readFileSync: tU
      } = et, {
        dirname: aU,
        join: gU
      } = et;
      class pU {
        constructor(UU, uU) {
          if (!1 === uU.map) return;
          this.loadAnnotation(UU), this.inline = this.startWith(this.annotation, "data:");
          let FU = uU.map ? uU.map.prev : void 0,
            tU = this.loadMap(uU.from, FU);
          !this.mapFile && uU.from && (this.mapFile = uU.from), this.mapFile && (this.root = aU(this.mapFile)), tU && (this.text = tU)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new UU(this.text)), this.consumerCache
        }
        decodeInline(UU) {
          if (/^data:application\/json;charset=utf-?8,/.test(UU) || /^data:application\/json,/.test(UU)) return decodeURIComponent(UU.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(UU) || /^data:application\/json;base64,/.test(UU)) return uU = UU.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(uU, "base64").toString() : window.atob(uU);
          var uU;
          let FU = UU.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + FU)
        }
        getAnnotationURL(UU) {
          return UU.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(UU) {
          return "object" === typeof UU && ("string" === typeof UU.mappings || "string" === typeof UU._mappings || Array.isArray(UU.sections))
        }
        loadAnnotation(UU) {
          let uU = UU.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!uU) return;
          let FU = UU.lastIndexOf(uU.pop()),
            tU = UU.indexOf("*/", FU);
          FU > -1 && tU > -1 && (this.annotation = this.getAnnotationURL(UU.substring(FU, tU)))
        }
        loadFile(UU) {
          if (this.root = aU(UU), FU(UU)) return this.mapFile = UU, tU(UU, "utf-8").toString().trim()
        }
        loadMap(FU, tU) {
          if (!1 === tU) return !1;
          if (tU) {
            if ("string" === typeof tU) return tU;
            if ("function" !== typeof tU) {
              if (tU instanceof UU) return uU.fromSourceMap(tU).toString();
              if (tU instanceof uU) return tU.toString();
              if (this.isMap(tU)) return JSON.stringify(tU);
              throw new Error("Unsupported previous source map format: " + tU.toString())
            } {
              let UU = tU(FU);
              if (UU) {
                let uU = this.loadFile(UU);
                if (!uU) throw new Error("Unable to load previous source map: " + UU.toString());
                return uU
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let UU = this.annotation;
              return FU && (UU = gU(aU(FU), UU)), this.loadFile(UU)
            }
          }
        }
        startWith(UU, uU) {
          return !!UU && UU.substr(0, uU.length) === uU
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return St = pU, pU.default = pU, St
    }

    function za() {
      if (Qt) return jt;
      Qt = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: uU
      } = et, {
        fileURLToPath: FU,
        pathToFileURL: tU
      } = et, {
        isAbsolute: aU,
        resolve: gU
      } = et, {
        nanoid: pU
      } = ya(), nU = et, NU = Ct(), dU = ca(), AU = Symbol("fromOffsetCache"), oU = Boolean(UU && uU), WU = Boolean(gU && aU);
      class KU {
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
          if (this.css = UU.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, uU.from && (!WU || /^\w+:\/\//.test(uU.from) || aU(uU.from) ? this.file = uU.from : this.file = gU(uU.from)), WU && oU) {
            let UU = new dU(this.css, uU);
            if (UU.text) {
              this.map = UU;
              let uU = UU.consumer().file;
              !this.file && uU && (this.file = this.mapResolve(uU))
            }
          }
          this.file || (this.id = "<input css " + pU(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(UU, uU, FU) {
          let aU, gU, pU, nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (uU && "object" === typeof uU) {
            let UU = uU,
              tU = FU;
            if ("number" === typeof UU.offset) {
              let tU = this.fromOffset(UU.offset);
              uU = tU.line, FU = tU.col
            } else uU = UU.line, FU = UU.column;
            if ("number" === typeof tU.offset) {
              let UU = this.fromOffset(tU.offset);
              gU = UU.line, pU = UU.col
            } else gU = tU.line, pU = tU.column
          } else if (!FU) {
            let UU = this.fromOffset(uU);
            uU = UU.line, FU = UU.col
          }
          let dU = this.origin(uU, FU, gU, pU);
          return aU = dU ? new NU(UU, void 0 === dU.endLine ? dU.line : {
            column: dU.column,
            line: dU.line
          }, void 0 === dU.endLine ? dU.column : {
            column: dU.endColumn,
            line: dU.endLine
          }, dU.source, dU.file, nU.plugin) : new NU(UU, void 0 === gU ? uU : {
            column: FU,
            line: uU
          }, void 0 === gU ? FU : {
            column: pU,
            line: gU
          }, this.css, this.file, nU.plugin), aU.input = {
            column: FU,
            endColumn: pU,
            endLine: gU,
            line: uU,
            source: this.css
          }, this.file && (tU && (aU.input.url = tU(this.file).toString()), aU.input.file = this.file), aU
        }
        fromOffset(UU) {
          let uU, FU;
          if (this[AU]) FU = this[AU];
          else {
            let UU = this.css.split("\n");
            FU = new Array(UU.length);
            let uU = 0;
            for (let tU = 0, aU = UU.length; tU < aU; tU++) FU[tU] = uU, uU += UU[tU].length + 1;
            this[AU] = FU
          }
          uU = FU[FU.length - 1];
          let tU = 0;
          if (UU >= uU) tU = FU.length - 1;
          else {
            let uU, aU = FU.length - 2;
            for (; tU < aU;)
              if (uU = tU + (aU - tU >> 1), UU < FU[uU]) aU = uU - 1;
              else {
                if (!(UU >= FU[uU + 1])) {
                  tU = uU;
                  break
                }
                tU = uU + 1
              }
          }
          return {
            col: UU - FU[tU] + 1,
            line: tU + 1
          }
        }
        mapResolve(UU) {
          return /^\w+:\/\//.test(UU) ? UU : gU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
        }
        origin(UU, uU, gU, pU) {
          if (!this.map) return !1;
          let nU, NU, dU = this.map.consumer(),
            AU = dU.originalPositionFor({
              column: uU,
              line: UU
            });
          if (!AU.source) return !1;
          "number" === typeof gU && (nU = dU.originalPositionFor({
            column: pU,
            line: gU
          })), NU = aU(AU.source) ? tU(AU.source) : new URL(AU.source, this.map.consumer().sourceRoot || tU(this.map.mapFile));
          let oU = {
            column: AU.column,
            endColumn: nU && nU.column,
            endLine: nU && nU.line,
            line: AU.line,
            url: NU.toString()
          };
          if ("file:" === NU.protocol) {
            if (!FU) throw new Error("file: protocol is not available in this PostCSS build");
            oU.file = FU(NU)
          }
          let WU = dU.sourceContentFor(AU.source);
          return WU && (oU.source = WU), oU
        }
        toJSON() {
          let UU = {};
          for (let uU of ["hasBOM", "css", "file", "id"]) null != this[uU] && (UU[uU] = this[uU]);
          return this.map && (UU.map = {
            ...this.map
          }, UU.map.consumerCache && (UU.map.consumerCache = void 0)), UU
        }
        get from() {
          return this.file || this.id
        }
      }
      return jt = KU, KU.default = KU, nU && nU.registerInput && nU.registerInput(KU), jt
    }

    function Ja() {
      if (It) return rt;
      It = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: uU
      } = et, {
        dirname: FU,
        relative: tU,
        resolve: aU,
        sep: gU
      } = et, {
        pathToFileURL: pU
      } = et, nU = za(), NU = Boolean(UU && uU), dU = Boolean(FU && aU && tU && gU);
      return rt = class {
        constructor(UU, uU, FU, tU) {
          this.stringify = UU, this.mapOpts = FU.map || {}, this.root = uU, this.opts = FU, this.css = tU, this.originalCSS = tU, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let UU;
          UU = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let uU = "\n";
          this.css.includes("\r\n") && (uU = "\r\n"), this.css += uU + "/*# sourceMappingURL=" + UU + " */"
        }
        applyPrevMaps() {
          for (let uU of this.previous()) {
            let tU, aU = this.toUrl(this.path(uU.file)),
              gU = uU.root || FU(uU.file);
            !1 === this.mapOpts.sourcesContent ? (tU = new UU(uU.text), tU.sourcesContent && (tU.sourcesContent = null)) : tU = uU.consumer(), this.map.applySourceMap(tU, aU, this.toUrl(this.path(gU)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let UU;
              for (let uU = this.root.nodes.length - 1; uU >= 0; uU--) UU = this.root.nodes[uU], "comment" === UU.type && 0 === UU.text.indexOf("# sourceMappingURL=") && this.root.removeChild(uU)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), dU && NU && this.isMap()) return this.generateMap();
          {
            let UU = "";
            return this.stringify(this.root, (uU => {
              UU += uU
            })), [UU]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let UU = this.previous()[0].consumer();
            UU.file = this.outputFile(), this.map = uU.fromSourceMap(UU, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new uU({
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
          this.css = "", this.map = new uU({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let UU, FU, tU = 1,
            aU = 1,
            gU = "<no source>",
            pU = {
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
          this.stringify(this.root, ((uU, nU, NU) => {
            if (this.css += uU, nU && "end" !== NU && (pU.generated.line = tU, pU.generated.column = aU - 1, nU.source && nU.source.start ? (pU.source = this.sourcePath(nU), pU.original.line = nU.source.start.line, pU.original.column = nU.source.start.column - 1, this.map.addMapping(pU)) : (pU.source = gU, pU.original.line = 1, pU.original.column = 0, this.map.addMapping(pU))), UU = uU.match(/\n/g), UU ? (tU += UU.length, FU = uU.lastIndexOf("\n"), aU = uU.length - FU) : aU += uU.length, nU && "start" !== NU) {
              let UU = nU.parent || {
                raws: {}
              };
              ("decl" === nU.type || "atrule" === nU.type && !nU.nodes) && nU === UU.last && !UU.raws.semicolon || (nU.source && nU.source.end ? (pU.source = this.sourcePath(nU), pU.original.line = nU.source.end.line, pU.original.column = nU.source.end.column - 1, pU.generated.line = tU, pU.generated.column = aU - 2, this.map.addMapping(pU)) : (pU.source = gU, pU.original.line = 1, pU.original.column = 0, pU.generated.line = tU, pU.generated.column = aU - 1, this.map.addMapping(pU)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((UU => UU.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let UU = this.mapOpts.annotation;
          return ("undefined" === typeof UU || !0 === UU) && (!this.previous().length || this.previous().some((UU => UU.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((UU => UU.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(UU) {
          if (this.mapOpts.absolute) return UU;
          if (60 === UU.charCodeAt(0)) return UU;
          if (/^\w+:\/\//.test(UU)) return UU;
          let uU = this.memoizedPaths.get(UU);
          if (uU) return uU;
          let gU = this.opts.to ? FU(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (gU = FU(aU(gU, this.mapOpts.annotation)));
          let pU = tU(gU, UU);
          return this.memoizedPaths.set(UU, pU), pU
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((UU => {
              if (UU.source && UU.source.input.map) {
                let uU = UU.source.input.map;
                this.previousMaps.includes(uU) || this.previousMaps.push(uU)
              }
            }));
            else {
              let UU = new nU(this.originalCSS, this.opts);
              UU.map && this.previousMaps.push(UU.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let UU = {};
          if (this.root) this.root.walk((uU => {
            if (uU.source) {
              let FU = uU.source.input.from;
              if (FU && !UU[FU]) {
                UU[FU] = !0;
                let tU = this.usesFileUrls ? this.toFileUrl(FU) : this.toUrl(this.path(FU));
                this.map.setSourceContent(tU, uU.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let UU = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(UU, this.css)
          }
        }
        sourcePath(UU) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(UU.source.input.from) : this.toUrl(this.path(UU.source.input.from))
        }
        toBase64(UU) {
          return Buffer ? Buffer.from(UU).toString("base64") : window.btoa(unescape(encodeURIComponent(UU)))
        }
        toFileUrl(UU) {
          let uU = this.memoizedFileURLs.get(UU);
          if (uU) return uU;
          if (pU) {
            let uU = pU(UU).toString();
            return this.memoizedFileURLs.set(UU, uU), uU
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(UU) {
          let uU = this.memoizedURLs.get(UU);
          if (uU) return uU;
          "\\" === gU && (UU = UU.replace(/\\/g, "/"));
          let FU = encodeURI(UU).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(UU, FU), FU
        }
      }
    }

    function Sa() {
      if (Bt) return kt;
      Bt = 1;
      let UU = ha();
      class uU extends UU {
        constructor(UU) {
          super(UU), this.type = "comment"
        }
      }
      return kt = uU, uU.default = uU, kt
    }

    function Za() {
      if (Xt) return Mt;
      Xt = 1;
      let UU, uU, FU, tU, {
          isClean: aU,
          my: gU
        } = sa(),
        pU = Ea(),
        nU = Sa(),
        NU = ha();

      function dU(UU) {
        return UU.map((UU => (UU.nodes && (UU.nodes = dU(UU.nodes)), delete UU.source, UU)))
      }

      function AU(UU) {
        if (UU[aU] = !1, UU.proxyOf.nodes)
          for (let uU of UU.proxyOf.nodes) AU(uU)
      }
      class oU extends NU {
        append() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          for (let tU of uU) {
            let UU = this.normalize(tU, this.last);
            for (let uU of UU) this.proxyOf.nodes.push(uU)
          }
          return this.markDirty(), this
        }
        cleanRaws(UU) {
          if (super.cleanRaws(UU), this.nodes)
            for (let uU of this.nodes) uU.cleanRaws(UU)
        }
        each(UU) {
          if (!this.proxyOf.nodes) return;
          let uU, FU, tU = this.getIterator();
          for (; this.indexes[tU] < this.proxyOf.nodes.length && (uU = this.indexes[tU], FU = UU(this.proxyOf.nodes[uU], uU), !1 !== FU);) this.indexes[tU] += 1;
          return delete this.indexes[tU], FU
        }
        every(UU) {
          return this.nodes.every(UU)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let UU = this.lastEach;
          return this.indexes[UU] = 0, UU
        }
        getProxyProcessor() {
          return {
            get: (UU, uU) => "proxyOf" === uU ? UU : UU[uU] ? "each" === uU || "string" === typeof uU && uU.startsWith("walk") ? function() {
              for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
              return UU[uU](...tU.map((UU => "function" === typeof UU ? (uU, FU) => UU(uU.toProxy(), FU) : UU)))
            } : "every" === uU || "some" === uU ? FU => UU[uU]((function(UU) {
              for (var uU = arguments.length, tU = new Array(uU > 1 ? uU - 1 : 0), aU = 1; aU < uU; aU++) tU[aU - 1] = arguments[aU];
              return FU(UU.toProxy(), ...tU)
            })) : "root" === uU ? () => UU.root().toProxy() : "nodes" === uU ? UU.nodes.map((UU => UU.toProxy())) : "first" === uU || "last" === uU ? UU[uU].toProxy() : UU[uU] : UU[uU],
            set: (UU, uU, FU) => (UU[uU] === FU || (UU[uU] = FU, "name" !== uU && "params" !== uU && "selector" !== uU || UU.markDirty()), !0)
          }
        }
        index(UU) {
          return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
        }
        insertAfter(UU, uU) {
          let FU, tU = this.index(UU),
            aU = this.normalize(uU, this.proxyOf.nodes[tU]).reverse();
          tU = this.index(UU);
          for (let gU of aU) this.proxyOf.nodes.splice(tU + 1, 0, gU);
          for (let gU in this.indexes) FU = this.indexes[gU], tU < FU && (this.indexes[gU] = FU + aU.length);
          return this.markDirty(), this
        }
        insertBefore(UU, uU) {
          let FU, tU = this.index(UU),
            aU = 0 === tU && "prepend",
            gU = this.normalize(uU, this.proxyOf.nodes[tU], aU).reverse();
          tU = this.index(UU);
          for (let pU of gU) this.proxyOf.nodes.splice(tU, 0, pU);
          for (let pU in this.indexes) FU = this.indexes[pU], tU <= FU && (this.indexes[pU] = FU + gU.length);
          return this.markDirty(), this
        }
        normalize(tU, NU) {
          if ("string" === typeof tU) tU = dU(UU(tU).nodes);
          else if ("undefined" === typeof tU) tU = [];
          else if (Array.isArray(tU)) {
            tU = tU.slice(0);
            for (let UU of tU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if ("root" === tU.type && "document" !== this.type) {
            tU = tU.nodes.slice(0);
            for (let UU of tU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if (tU.type) tU = [tU];
          else if (tU.prop) {
            if ("undefined" === typeof tU.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof tU.value && (tU.value = String(tU.value)), tU = [new pU(tU)]
          } else if (tU.selector) tU = [new uU(tU)];
          else if (tU.name) tU = [new FU(tU)];
          else {
            if (!tU.text) throw new Error("Unknown node type in node creation");
            tU = [new nU(tU)]
          }
          return tU.map((UU => (UU[gU] || oU.rebuild(UU), (UU = UU.proxyOf).parent && UU.parent.removeChild(UU), UU[aU] && AU(UU), "undefined" === typeof UU.raws.before && NU && "undefined" !== typeof NU.raws.before && (UU.raws.before = NU.raws.before.replace(/\S/g, "")), UU.parent = this.proxyOf, UU)))
        }
        prepend() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          uU = uU.reverse();
          for (let tU of uU) {
            let UU = this.normalize(tU, this.first, "prepend").reverse();
            for (let uU of UU) this.proxyOf.nodes.unshift(uU);
            for (let uU in this.indexes) this.indexes[uU] = this.indexes[uU] + UU.length
          }
          return this.markDirty(), this
        }
        push(UU) {
          return UU.parent = this, this.proxyOf.nodes.push(UU), this
        }
        removeAll() {
          for (let UU of this.proxyOf.nodes) UU.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(UU) {
          let uU;
          UU = this.index(UU), this.proxyOf.nodes[UU].parent = void 0, this.proxyOf.nodes.splice(UU, 1);
          for (let FU in this.indexes) uU = this.indexes[FU], uU >= UU && (this.indexes[FU] = uU - 1);
          return this.markDirty(), this
        }
        replaceValues(UU, uU, FU) {
          return FU || (FU = uU, uU = {}), this.walkDecls((tU => {
            uU.props && !uU.props.includes(tU.prop) || uU.fast && !tU.value.includes(uU.fast) || (tU.value = tU.value.replace(UU, FU))
          })), this.markDirty(), this
        }
        some(UU) {
          return this.nodes.some(UU)
        }
        walk(UU) {
          return this.each(((uU, FU) => {
            let tU;
            try {
              tU = UU(uU, FU)
            } catch (aU) {
              throw uU.addToError(aU)
            }
            return !1 !== tU && uU.walk && (tU = uU.walk(UU)), tU
          }))
        }
        walkAtRules(UU, uU) {
          return uU ? UU instanceof RegExp ? this.walk(((FU, tU) => {
            if ("atrule" === FU.type && UU.test(FU.name)) return uU(FU, tU)
          })) : this.walk(((FU, tU) => {
            if ("atrule" === FU.type && FU.name === UU) return uU(FU, tU)
          })) : (uU = UU, this.walk(((UU, FU) => {
            if ("atrule" === UU.type) return uU(UU, FU)
          })))
        }
        walkComments(UU) {
          return this.walk(((uU, FU) => {
            if ("comment" === uU.type) return UU(uU, FU)
          }))
        }
        walkDecls(UU, uU) {
          return uU ? UU instanceof RegExp ? this.walk(((FU, tU) => {
            if ("decl" === FU.type && UU.test(FU.prop)) return uU(FU, tU)
          })) : this.walk(((FU, tU) => {
            if ("decl" === FU.type && FU.prop === UU) return uU(FU, tU)
          })) : (uU = UU, this.walk(((UU, FU) => {
            if ("decl" === UU.type) return uU(UU, FU)
          })))
        }
        walkRules(UU, uU) {
          return uU ? UU instanceof RegExp ? this.walk(((FU, tU) => {
            if ("rule" === FU.type && UU.test(FU.selector)) return uU(FU, tU)
          })) : this.walk(((FU, tU) => {
            if ("rule" === FU.type && FU.selector === UU) return uU(FU, tU)
          })) : (uU = UU, this.walk(((UU, FU) => {
            if ("rule" === UU.type) return uU(UU, FU)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return oU.registerParse = uU => {
        UU = uU
      }, oU.registerRule = UU => {
        uU = UU
      }, oU.registerAtRule = UU => {
        FU = UU
      }, oU.registerRoot = UU => {
        tU = UU
      }, Mt = oU, oU.default = oU, oU.rebuild = UU => {
        "atrule" === UU.type ? Object.setPrototypeOf(UU, FU.prototype) : "rule" === UU.type ? Object.setPrototypeOf(UU, uU.prototype) : "decl" === UU.type ? Object.setPrototypeOf(UU, pU.prototype) : "comment" === UU.type ? Object.setPrototypeOf(UU, nU.prototype) : "root" === UU.type && Object.setPrototypeOf(UU, tU.prototype), UU[gU] = !0, UU.nodes && UU.nodes.forEach((UU => {
          oU.rebuild(UU)
        }))
      }, Mt
    }

    function ja() {
      if (ft) return Rt;
      ft = 1;
      let UU, uU, FU = Za();
      class tU extends FU {
        constructor(UU) {
          super({
            type: "document",
            ...UU
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let FU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new uU, this, FU).stringify()
        }
      }
      return tU.registerLazyResult = uU => {
        UU = uU
      }, tU.registerProcessor = UU => {
        uU = UU
      }, Rt = tU, tU.default = tU, Rt
    }

    function Qa() {
      if (Ot) return lt;
      Ot = 1;
      let UU = {};
      return lt = function(uU) {
        UU[uU] || (UU[uU] = !0, "undefined" !== typeof console && console.warn && console.warn(uU))
      }
    }

    function ra() {
      if (Ht) return Tt;
      Ht = 1;
      class UU {
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = UU, uU.node && uU.node.source) {
            let UU = uU.node.rangeBy(uU);
            this.line = UU.start.line, this.column = UU.start.column, this.endLine = UU.end.line, this.endColumn = UU.end.column
          }
          for (let FU in uU) this[FU] = uU[FU]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Tt = UU, UU.default = UU, Tt
    }

    function Ia() {
      if (wt) return mt;
      wt = 1;
      let UU = ra();
      class uU {
        constructor(UU, uU, FU) {
          this.processor = UU, this.messages = [], this.root = uU, this.opts = FU, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          FU.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FU.plugin = this.lastPlugin.postcssPlugin);
          let tU = new UU(uU, FU);
          return this.messages.push(tU), tU
        }
        warnings() {
          return this.messages.filter((UU => "warning" === UU.type))
        }
        get content() {
          return this.css
        }
      }
      return mt = uU, uU.default = uU, mt
    }

    function ka() {
      if (Ua) return Dt;
      Ua = 1;
      let UU = Za();
      class uU extends UU {
        constructor(UU) {
          super(UU), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Dt = uU, uU.default = uU, UU.registerAtRule(uU), Dt
    }

    function Ba() {
      if (Fa) return ua;
      Fa = 1;
      let UU, uU, FU = Za();
      class tU extends FU {
        constructor(UU) {
          super(UU), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(UU, uU, FU) {
          let tU = super.normalize(UU);
          if (uU)
            if ("prepend" === FU) this.nodes.length > 1 ? uU.raws.before = this.nodes[1].raws.before : delete uU.raws.before;
            else if (this.first !== uU)
            for (let aU of tU) aU.raws.before = uU.raws.before;
          return tU
        }
        removeChild(UU, uU) {
          let FU = this.index(UU);
          return !uU && 0 === FU && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[FU].raws.before), super.removeChild(UU)
        }
        toResult() {
          let FU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new uU, this, FU).stringify()
        }
      }
      return tU.registerLazyResult = uU => {
        UU = uU
      }, tU.registerProcessor = UU => {
        uU = UU
      }, ua = tU, tU.default = tU, FU.registerRoot(tU), ua
    }

    function Ma() {
      if (aa) return ta;
      aa = 1;
      let UU = {
        comma: uU => UU.split(uU, [","], !0),
        space: uU => UU.split(uU, [" ", "\n", "\t"]),
        split(UU, uU, FU) {
          let tU = [],
            aU = "",
            gU = !1,
            pU = 0,
            nU = !1,
            NU = "",
            dU = !1;
          for (let AU of UU) dU ? dU = !1 : "\\" === AU ? dU = !0 : nU ? AU === NU && (nU = !1) : '"' === AU || "'" === AU ? (nU = !0, NU = AU) : "(" === AU ? pU += 1 : ")" === AU ? pU > 0 && (pU -= 1) : 0 === pU && uU.includes(AU) && (gU = !0), gU ? ("" !== aU && tU.push(aU.trim()), aU = "", gU = !1) : aU += AU;
          return (FU || "" !== aU) && tU.push(aU.trim()), tU
        }
      };
      return ta = UU, UU.default = UU, ta
    }

    function Xa() {
      if (pa) return ga;
      pa = 1;
      let UU = Za(),
        uU = Ma();
      class FU extends UU {
        constructor(UU) {
          super(UU), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return uU.comma(this.selector)
        }
        set selectors(UU) {
          let uU = this.selector ? this.selector.match(/,\s*/) : null,
            FU = uU ? uU[0] : "," + this.raw("between", "beforeOpen");
          this.selector = UU.join(FU)
        }
      }
      return ga = FU, FU.default = FU, UU.registerRule(FU), ga
    }

    function Ra() {
      if (Na) return na;
      Na = 1;
      let UU = Ea(),
        uU = function() {
          if (Vt) return Yt;
          Vt = 1;
          const UU = "'".charCodeAt(0),
            uU = '"'.charCodeAt(0),
            FU = "\\".charCodeAt(0),
            tU = "/".charCodeAt(0),
            aU = "\n".charCodeAt(0),
            gU = " ".charCodeAt(0),
            pU = "\f".charCodeAt(0),
            nU = "\t".charCodeAt(0),
            NU = "\r".charCodeAt(0),
            dU = "[".charCodeAt(0),
            AU = "]".charCodeAt(0),
            oU = "(".charCodeAt(0),
            WU = ")".charCodeAt(0),
            KU = "{".charCodeAt(0),
            xU = "}".charCodeAt(0),
            LU = ";".charCodeAt(0),
            eU = "*".charCodeAt(0),
            bU = ":".charCodeAt(0),
            qU = "@".charCodeAt(0),
            CU = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            vU = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            iU = /.[\r\n"'(/\\]/,
            sU = /[\da-f]/i;
          return Yt = function(GU) {
            let PU, hU, EU, yU, cU, zU, JU, SU, ZU, jU, QU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              rU = GU.css.valueOf(),
              IU = QU.ignoreErrors,
              kU = rU.length,
              BU = 0,
              MU = [],
              XU = [];

            function RU(UU) {
              throw GU.error("Unclosed " + UU, BU)
            }
            return {
              back: function(UU) {
                XU.push(UU)
              },
              endOfFile: function() {
                return 0 === XU.length && BU >= kU
              },
              nextToken: function(GU) {
                if (XU.length) return XU.pop();
                if (BU >= kU) return;
                let QU = !!GU && GU.ignoreUnclosed;
                switch (PU = rU.charCodeAt(BU), PU) {
                  case aU:
                  case gU:
                  case nU:
                  case NU:
                  case pU:
                    hU = BU;
                    do {
                      hU += 1, PU = rU.charCodeAt(hU)
                    } while (PU === gU || PU === aU || PU === nU || PU === NU || PU === pU);
                    jU = ["space", rU.slice(BU, hU)], BU = hU - 1;
                    break;
                  case dU:
                  case AU:
                  case KU:
                  case xU:
                  case bU:
                  case LU:
                  case WU: {
                    let UU = String.fromCharCode(PU);
                    jU = [UU, UU, BU];
                    break
                  }
                  case oU:
                    if (SU = MU.length ? MU.pop()[1] : "", ZU = rU.charCodeAt(BU + 1), "url" === SU && ZU !== UU && ZU !== uU && ZU !== gU && ZU !== aU && ZU !== nU && ZU !== pU && ZU !== NU) {
                      hU = BU;
                      do {
                        if (zU = !1, hU = rU.indexOf(")", hU + 1), -1 === hU) {
                          if (IU || QU) {
                            hU = BU;
                            break
                          }
                          RU("bracket")
                        }
                        for (JU = hU; rU.charCodeAt(JU - 1) === FU;) JU -= 1, zU = !zU
                      } while (zU);
                      jU = ["brackets", rU.slice(BU, hU + 1), BU, hU], BU = hU
                    } else hU = rU.indexOf(")", BU + 1), yU = rU.slice(BU, hU + 1), -1 === hU || iU.test(yU) ? jU = ["(", "(", BU] : (jU = ["brackets", yU, BU, hU], BU = hU);
                    break;
                  case UU:
                  case uU:
                    EU = PU === UU ? "'" : '"', hU = BU;
                    do {
                      if (zU = !1, hU = rU.indexOf(EU, hU + 1), -1 === hU) {
                        if (IU || QU) {
                          hU = BU + 1;
                          break
                        }
                        RU("string")
                      }
                      for (JU = hU; rU.charCodeAt(JU - 1) === FU;) JU -= 1, zU = !zU
                    } while (zU);
                    jU = ["string", rU.slice(BU, hU + 1), BU, hU], BU = hU;
                    break;
                  case qU:
                    CU.lastIndex = BU + 1, CU.test(rU), hU = 0 === CU.lastIndex ? rU.length - 1 : CU.lastIndex - 2, jU = ["at-word", rU.slice(BU, hU + 1), BU, hU], BU = hU;
                    break;
                  case FU:
                    for (hU = BU, cU = !0; rU.charCodeAt(hU + 1) === FU;) hU += 1, cU = !cU;
                    if (PU = rU.charCodeAt(hU + 1), cU && PU !== tU && PU !== gU && PU !== aU && PU !== nU && PU !== NU && PU !== pU && (hU += 1, sU.test(rU.charAt(hU)))) {
                      for (; sU.test(rU.charAt(hU + 1));) hU += 1;
                      rU.charCodeAt(hU + 1) === gU && (hU += 1)
                    }
                    jU = ["word", rU.slice(BU, hU + 1), BU, hU], BU = hU;
                    break;
                  default:
                    PU === tU && rU.charCodeAt(BU + 1) === eU ? (hU = rU.indexOf("*/", BU + 2) + 1, 0 === hU && (IU || QU ? hU = rU.length : RU("comment")), jU = ["comment", rU.slice(BU, hU + 1), BU, hU], BU = hU) : (vU.lastIndex = BU + 1, vU.test(rU), hU = 0 === vU.lastIndex ? rU.length - 1 : vU.lastIndex - 2, jU = ["word", rU.slice(BU, hU + 1), BU, hU], MU.push(jU), BU = hU)
                }
                return BU++, jU
              },
              position: function() {
                return BU
              }
            }
          }, Yt
        }(),
        FU = Sa(),
        tU = ka(),
        aU = Ba(),
        gU = Xa();
      const pU = {
        empty: !0,
        space: !0
      };
      return na = class {
        constructor(UU) {
          this.input = UU, this.root = new aU, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: UU,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(UU) {
          let uU, FU, aU, gU = new tU;
          gU.name = UU[1].slice(1), "" === gU.name && this.unnamedAtrule(gU, UU), this.init(gU, UU[2]);
          let pU = !1,
            nU = !1,
            NU = [],
            dU = [];
          for (; !this.tokenizer.endOfFile();) {
            if (uU = (UU = this.tokenizer.nextToken())[0], "(" === uU || "[" === uU ? dU.push("(" === uU ? ")" : "]") : "{" === uU && dU.length > 0 ? dU.push("}") : uU === dU[dU.length - 1] && dU.pop(), 0 === dU.length) {
              if (";" === uU) {
                gU.source.end = this.mC(UU[2]), gU.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === uU) {
                nU = !0;
                break
              }
              if ("}" === uU) {
                if (NU.length > 0) {
                  for (aU = NU.length - 1, FU = NU[aU]; FU && "space" === FU[0];) FU = NU[--aU];
                  FU && (gU.source.end = this.mC(FU[3] || FU[2]), gU.source.end.offset++)
                }
                this.end(UU);
                break
              }
              NU.push(UU)
            } else NU.push(UU);
            if (this.tokenizer.endOfFile()) {
              pU = !0;
              break
            }
          }
          gU.raws.between = this.spacesAndCommentsFromEnd(NU), NU.length ? (gU.raws.afterName = this.spacesAndCommentsFromStart(NU), this.raw(gU, "params", NU), pU && (UU = NU[NU.length - 1], gU.source.end = this.mC(UU[3] || UU[2]), gU.source.end.offset++, this.spaces = gU.raws.between, gU.raws.between = "")) : (gU.raws.afterName = "", gU.params = ""), nU && (gU.nodes = [], this.current = gU)
        }
        checkMissedSemicolon(UU) {
          let uU = this.colon(UU);
          if (!1 === uU) return;
          let FU, tU = 0;
          for (let aU = uU - 1; aU >= 0 && (FU = UU[aU], "space" === FU[0] || (tU += 1, 2 !== tU)); aU--);
          throw this.input.error("Missed semicolon", "word" === FU[0] ? FU[3] + 1 : FU[2])
        }
        colon(UU) {
          let uU, FU, tU, aU = 0;
          for (let [gU, pU] of UU.entries()) {
            if (uU = pU, FU = uU[0], "(" === FU && (aU += 1), ")" === FU && (aU -= 1), 0 === aU && ":" === FU) {
              if (tU) {
                if ("word" === tU[0] && "progid" === tU[1]) continue;
                return gU
              }
              this.doubleColon(uU)
            }
            tU = uU
          }
          return !1
        }
        comment(UU) {
          let uU = new FU;
          this.init(uU, UU[2]), uU.source.end = this.mC(UU[3] || UU[2]), uU.source.end.offset++;
          let tU = UU[1].slice(2, -2);
          if (/^\s*$/.test(tU)) uU.text = "", uU.raws.left = tU, uU.raws.right = "";
          else {
            let UU = tU.match(/^(\s*)([^]*\S)(\s*)$/);
            uU.text = UU[2], uU.raws.left = UU[1], uU.raws.right = UU[3]
          }
        }
        createTokenizer() {
          this.tokenizer = uU(this.input)
        }
        decl(uU, FU) {
          let tU = new UU;
          this.init(tU, uU[0][2]);
          let aU, gU = uU[uU.length - 1];
          for (";" === gU[0] && (this.semicolon = !0, uU.pop()), tU.source.end = this.mC(gU[3] || gU[2] || function(UU) {
              for (let uU = UU.length - 1; uU >= 0; uU--) {
                let FU = UU[uU],
                  tU = FU[3] || FU[2];
                if (tU) return tU
              }
            }(uU)), tU.source.end.offset++;
            "word" !== uU[0][0];) 1 === uU.length && this.unknownWord(uU), tU.raws.before += uU.shift()[1];
          for (tU.source.start = this.mC(uU[0][2]), tU.prop = ""; uU.length;) {
            let UU = uU[0][0];
            if (":" === UU || "space" === UU || "comment" === UU) break;
            tU.prop += uU.shift()[1]
          }
          for (tU.raws.between = ""; uU.length;) {
            if (aU = uU.shift(), ":" === aU[0]) {
              tU.raws.between += aU[1];
              break
            }
            "word" === aU[0] && /\w/.test(aU[1]) && this.unknownWord([aU]), tU.raws.between += aU[1]
          }
          "_" !== tU.prop[0] && "*" !== tU.prop[0] || (tU.raws.before += tU.prop[0], tU.prop = tU.prop.slice(1));
          let pU, nU = [];
          for (; uU.length && (pU = uU[0][0], "space" === pU || "comment" === pU);) nU.push(uU.shift());
          this.precheckMissedSemicolon(uU);
          for (let UU = uU.length - 1; UU >= 0; UU--) {
            if (aU = uU[UU], "!important" === aU[1].toLowerCase()) {
              tU.important = !0;
              let FU = this.stringFrom(uU, UU);
              FU = this.spacesFromEnd(uU) + FU, " !important" !== FU && (tU.raws.important = FU);
              break
            }
            if ("important" === aU[1].toLowerCase()) {
              let FU = uU.slice(0),
                aU = "";
              for (let uU = UU; uU > 0; uU--) {
                let UU = FU[uU][0];
                if (0 === aU.trim().indexOf("!") && "space" !== UU) break;
                aU = FU.pop()[1] + aU
              }
              0 === aU.trim().indexOf("!") && (tU.important = !0, tU.raws.important = aU, uU = FU)
            }
            if ("space" !== aU[0] && "comment" !== aU[0]) break
          }
          uU.some((UU => "space" !== UU[0] && "comment" !== UU[0])) && (tU.raws.between += nU.map((UU => UU[1])).join(""), nU = []), this.raw(tU, "value", nU.concat(uU), FU), tU.value.includes(":") && !FU && this.checkMissedSemicolon(uU)
        }
        doubleColon(UU) {
          throw this.input.error("Double colon", {
            offset: UU[2]
          }, {
            offset: UU[2] + UU[1].length
          })
        }
        emptyRule(UU) {
          let uU = new gU;
          this.init(uU, UU[2]), uU.selector = "", uU.raws.between = "", this.current = uU
        }
        end(UU) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.mC(UU[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(UU)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.mC(this.tokenizer.position())
        }
        freeSemicolon(UU) {
          if (this.spaces += UU[1], this.current.nodes) {
            let UU = this.current.nodes[this.current.nodes.length - 1];
            UU && "rule" === UU.type && !UU.raws.ownSemicolon && (UU.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        mC(UU) {
          let uU = this.input.fromOffset(UU);
          return {
            column: uU.col,
            line: uU.line,
            offset: UU
          }
        }
        init(UU, uU) {
          this.current.push(UU), UU.source = {
            input: this.input,
            start: this.mC(uU)
          }, UU.raws.before = this.spaces, this.spaces = "", "comment" !== UU.type && (this.semicolon = !1)
        }
        other(UU) {
          let uU = !1,
            FU = null,
            tU = !1,
            aU = null,
            gU = [],
            pU = UU[1].startsWith("--"),
            nU = [],
            NU = UU;
          for (; NU;) {
            if (FU = NU[0], nU.push(NU), "(" === FU || "[" === FU) aU || (aU = NU), gU.push("(" === FU ? ")" : "]");
            else if (pU && tU && "{" === FU) aU || (aU = NU), gU.push("}");
            else if (0 === gU.length) {
              if (";" === FU) {
                if (tU) return void this.decl(nU, pU);
                break
              }
              if ("{" === FU) return void this.rule(nU);
              if ("}" === FU) {
                this.tokenizer.back(nU.pop()), uU = !0;
                break
              }
              ":" === FU && (tU = !0)
            } else FU === gU[gU.length - 1] && (gU.pop(), 0 === gU.length && (aU = null));
            NU = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (uU = !0), gU.length > 0 && this.unclosedBracket(aU), uU && tU) {
            if (!pU)
              for (; nU.length && (NU = nU[nU.length - 1][0], "space" === NU || "comment" === NU);) this.tokenizer.back(nU.pop());
            this.decl(nU, pU)
          } else this.unknownWord(nU)
        }
        parse() {
          let UU;
          for (; !this.tokenizer.endOfFile();) switch (UU = this.tokenizer.nextToken(), UU[0]) {
            case "space":
              this.spaces += UU[1];
              break;
            case ";":
              this.freeSemicolon(UU);
              break;
            case "}":
              this.end(UU);
              break;
            case "comment":
              this.comment(UU);
              break;
            case "at-word":
              this.atrule(UU);
              break;
            case "{":
              this.emptyRule(UU);
              break;
            default:
              this.other(UU)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(UU, uU, FU, tU) {
          let aU, gU, nU, NU, dU = FU.length,
            AU = "",
            oU = !0;
          for (let WU = 0; WU < dU; WU += 1) aU = FU[WU], gU = aU[0], "space" !== gU || WU !== dU - 1 || tU ? "comment" === gU ? (NU = FU[WU - 1] ? FU[WU - 1][0] : "empty", nU = FU[WU + 1] ? FU[WU + 1][0] : "empty", pU[NU] || pU[nU] || "," === AU.slice(-1) ? oU = !1 : AU += aU[1]) : AU += aU[1] : oU = !1;
          if (!oU) {
            let tU = FU.reduce(((UU, uU) => UU + uU[1]), "");
            UU.raws[uU] = {
              raw: tU,
              value: AU
            }
          }
          UU[uU] = AU
        }
        rule(UU) {
          UU.pop();
          let uU = new gU;
          this.init(uU, UU[0][2]), uU.raws.between = this.spacesAndCommentsFromEnd(UU), this.raw(uU, "selector", UU), this.current = uU
        }
        spacesAndCommentsFromEnd(UU) {
          let uU, FU = "";
          for (; UU.length && (uU = UU[UU.length - 1][0], "space" === uU || "comment" === uU);) FU = UU.pop()[1] + FU;
          return FU
        }
        spacesAndCommentsFromStart(UU) {
          let uU, FU = "";
          for (; UU.length && (uU = UU[0][0], "space" === uU || "comment" === uU);) FU += UU.shift()[1];
          return FU
        }
        spacesFromEnd(UU) {
          let uU, FU = "";
          for (; UU.length && (uU = UU[UU.length - 1][0], "space" === uU);) FU = UU.pop()[1] + FU;
          return FU
        }
        stringFrom(UU, uU) {
          let FU = "";
          for (let tU = uU; tU < UU.length; tU++) FU += UU[tU][1];
          return UU.splice(uU, UU.length - uU), FU
        }
        unclosedBlock() {
          let UU = this.current.source.start;
          throw this.input.error("Unclosed block", UU.line, UU.column)
        }
        unclosedBracket(UU) {
          throw this.input.error("Unclosed bracket", {
            offset: UU[2]
          }, {
            offset: UU[2] + 1
          })
        }
        unexpectedClose(UU) {
          throw this.input.error("Unexpected }", {
            offset: UU[2]
          }, {
            offset: UU[2] + 1
          })
        }
        unknownWord(UU) {
          throw this.input.error("Unknown word", {
            offset: UU[0][2]
          }, {
            offset: UU[0][2] + UU[0][1].length
          })
        }
        unnamedAtrule(UU, uU) {
          throw this.input.error("At-rule without name", {
            offset: uU[2]
          }, {
            offset: uU[2] + uU[1].length
          })
        }
      }
    }

    function fa() {
      if (Aa) return da;
      Aa = 1;
      let UU = Za(),
        uU = Ra(),
        FU = za();

      function tU(UU, tU) {
        let aU = new FU(UU, tU),
          gU = new uU(aU);
        try {
          gU.parse()
        } catch (pU) {
          throw pU
        }
        return gU.root
      }
      return da = tU, tU.default = tU, UU.registerParse(tU), da
    }

    function la() {
      if (Wa) return oa;
      Wa = 1;
      let {
        isClean: UU,
        my: uU
      } = sa(), FU = Ja(), tU = Pa(), aU = Za(), gU = ja(), pU = (Qa(), Ia()), nU = fa(), NU = Ba();
      const dU = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        AU = {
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
        oU = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function WU(UU) {
        return "object" === typeof UU && "function" === typeof UU.then
      }

      function KU(UU) {
        let uU = !1,
          FU = dU[UU.type];
        return "decl" === UU.type ? uU = UU.prop.toLowerCase() : "atrule" === UU.type && (uU = UU.name.toLowerCase()), uU && UU.append ? [FU, FU + "-" + uU, 0, FU + "Exit", FU + "Exit-" + uU] : uU ? [FU, FU + "-" + uU, FU + "Exit", FU + "Exit-" + uU] : UU.append ? [FU, 0, FU + "Exit"] : [FU, FU + "Exit"]
      }

      function xU(UU) {
        let uU;
        return uU = "document" === UU.type ? ["Document", 0, "DocumentExit"] : "root" === UU.type ? ["Root", 0, "RootExit"] : KU(UU), {
          eventIndex: 0,
          events: uU,
          iterator: 0,
          node: UU,
          visitorIndex: 0,
          visitors: []
        }
      }

      function LU(uU) {
        return uU[UU] = !1, uU.nodes && uU.nodes.forEach((UU => LU(UU))), uU
      }
      let eU = {};
      class bU {
        constructor(UU, FU, tU) {
          let gU;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof FU || null === FU || "root" !== FU.type && "document" !== FU.type)
            if (FU instanceof bU || FU instanceof pU) gU = LU(FU.root), FU.map && ("undefined" === typeof tU.map && (tU.map = {}), tU.map.inline || (tU.map.inline = !1), tU.map.prev = FU.map);
            else {
              let UU = nU;
              tU.syntax && (UU = tU.syntax.parse), tU.parser && (UU = tU.parser), UU.parse && (UU = UU.parse);
              try {
                gU = UU(FU, tU)
              } catch (NU) {
                this.processed = !0, this.error = NU
              }
              gU && !gU[uU] && aU.rebuild(gU)
            }
          else gU = LU(FU);
          this.result = new pU(UU, gU, tU), this.helpers = {
            ...eU,
            postcss: eU,
            result: this.result
          }, this.plugins = this.processor.plugins.map((UU => "object" === typeof UU && UU.prepare ? {
            ...UU,
            ...UU.prepare(this.result)
          } : UU))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (UU) {
          return this.async().catch(UU)
        } finally(UU) {
          return this.async().then(UU, UU)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(UU, uU) {
          let FU = this.result.lastPlugin;
          try {
            uU && uU.addToError(UU), this.error = UU, "CssSyntaxError" !== UU.name || UU.plugin ? FU.postcssVersion : (UU.plugin = FU.postcssPlugin, UU.setMessage())
          } catch (tU) {
            console && console.error && console.error(tU)
          }
          return UU
        }
        prepareVisitors() {
          this.listeners = {};
          let UU = (UU, uU, FU) => {
            this.listeners[uU] || (this.listeners[uU] = []), this.listeners[uU].push([UU, FU])
          };
          for (let uU of this.plugins)
            if ("object" === typeof uU)
              for (let FU in uU) {
                if (!AU[FU] && /^[A-Z]/.test(FU)) throw new Error(`Unknown event ${FU} in ${uU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!oU[FU])
                  if ("object" === typeof uU[FU])
                    for (let tU in uU[FU]) UU(uU, "*" === tU ? FU : FU + "-" + tU.toLowerCase(), uU[FU][tU]);
                  else "function" === typeof uU[FU] && UU(uU, FU, uU[FU])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let UU = 0; UU < this.plugins.length; UU++) {
            let FU = this.plugins[UU],
              tU = this.runOnRoot(FU);
            if (WU(tU)) try {
              await tU
            } catch (uU) {
              throw this.handleError(uU)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let uU = this.result.root;
            for (; !uU[UU];) {
              uU[UU] = !0;
              let tU = [xU(uU)];
              for (; tU.length > 0;) {
                let UU = this.visitTick(tU);
                if (WU(UU)) try {
                  await UU
                } catch (FU) {
                  let UU = tU[tU.length - 1].node;
                  throw this.handleError(FU, UU)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [UU, tU] of this.listeners.OnceExit) {
                this.result.lastPlugin = UU;
                try {
                  if ("document" === uU.type) {
                    let UU = uU.nodes.map((UU => tU(UU, this.helpers)));
                    await Promise.all(UU)
                  } else await tU(uU, this.helpers)
                } catch (FU) {
                  throw this.handleError(FU)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(UU) {
          this.result.lastPlugin = UU;
          try {
            if ("object" === typeof UU && UU.Once) {
              if ("document" === this.result.root.type) {
                let uU = this.result.root.nodes.map((uU => UU.Once(uU, this.helpers)));
                return WU(uU[0]) ? Promise.all(uU) : uU
              }
              return UU.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof UU) return UU(this.result.root, this.result)
          } catch (uU) {
            throw this.handleError(uU)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let UU = this.result.opts,
            uU = tU;
          UU.syntax && (uU = UU.syntax.stringify), UU.stringifier && (uU = UU.stringifier), uU.stringify && (uU = uU.stringify);
          let aU = new FU(uU, this.result.root, this.result.opts).generate();
          return this.result.css = aU[0], this.result.map = aU[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let UU of this.plugins) {
            if (WU(this.runOnRoot(UU))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let uU = this.result.root;
            for (; !uU[UU];) uU[UU] = !0, this.walkSync(uU);
            if (this.listeners.OnceExit)
              if ("document" === uU.type)
                for (let UU of uU.nodes) this.visitSync(this.listeners.OnceExit, UU);
              else this.visitSync(this.listeners.OnceExit, uU)
          }
          return this.result
        }
        then(UU, uU) {
          return this.async().then(UU, uU)
        }
        toString() {
          return this.css
        }
        visitSync(UU, uU) {
          for (let [tU, aU] of UU) {
            let UU;
            this.result.lastPlugin = tU;
            try {
              UU = aU(uU, this.helpers)
            } catch (FU) {
              throw this.handleError(FU, uU.proxyOf)
            }
            if ("root" !== uU.type && "document" !== uU.type && !uU.parent) return !0;
            if (WU(UU)) throw this.getAsyncError()
          }
        }
        visitTick(uU) {
          let FU = uU[uU.length - 1],
            {
              node: tU,
              visitors: aU
            } = FU;
          if ("root" !== tU.type && "document" !== tU.type && !tU.parent) return void uU.pop();
          if (aU.length > 0 && FU.visitorIndex < aU.length) {
            let [UU, uU] = aU[FU.visitorIndex];
            FU.visitorIndex += 1, FU.visitorIndex === aU.length && (FU.visitors = [], FU.visitorIndex = 0), this.result.lastPlugin = UU;
            try {
              return uU(tU.toProxy(), this.helpers)
            } catch (pU) {
              throw this.handleError(pU, tU)
            }
          }
          if (0 !== FU.iterator) {
            let aU, gU = FU.iterator;
            for (; aU = tU.nodes[tU.indexes[gU]];)
              if (tU.indexes[gU] += 1, !aU[UU]) return aU[UU] = !0, void uU.push(xU(aU));
            FU.iterator = 0, delete tU.indexes[gU]
          }
          let gU = FU.events;
          for (; FU.eventIndex < gU.length;) {
            let uU = gU[FU.eventIndex];
            if (FU.eventIndex += 1, 0 === uU) return void(tU.nodes && tU.nodes.length && (tU[UU] = !0, FU.iterator = tU.getIterator()));
            if (this.listeners[uU]) return void(FU.visitors = this.listeners[uU])
          }
          uU.pop()
        }
        walkSync(uU) {
          uU[UU] = !0;
          let FU = KU(uU);
          for (let tU of FU)
            if (0 === tU) uU.nodes && uU.each((uU => {
              uU[UU] || this.walkSync(uU)
            }));
            else {
              let UU = this.listeners[tU];
              if (UU && this.visitSync(UU, uU.toProxy())) return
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
      return bU.registerPostcss = UU => {
        eU = UU
      }, oa = bU, bU.default = bU, NU.registerLazyResult(bU), gU.registerLazyResult(bU), oa
    }

    function Oa() {
      if (ea) return La;
      ea = 1;
      let UU = function() {
          if (xa) return Ka;
          xa = 1;
          let UU = Ja(),
            uU = Pa(),
            FU = (Qa(), fa());
          const tU = Ia();
          class aU {
            constructor(FU, aU, gU) {
              let pU;
              aU = aU.toString(), this.stringified = !1, this._processor = FU, this._css = aU, this._opts = gU, this._map = void 0;
              let nU = uU;
              this.result = new tU(this._processor, pU, this._opts), this.result.css = aU;
              let NU = this;
              Object.defineProperty(this.result, "root", {
                get: () => NU.root
              });
              let dU = new UU(nU, pU, this._opts, aU);
              if (dU.isMap()) {
                let [UU, uU] = dU.generate();
                UU && (this.result.css = UU), uU && (this.result.map = uU)
              } else dU.clearAnnotation(), this.result.css = dU.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (UU) {
              return this.async().catch(UU)
            } finally(UU) {
              return this.async().then(UU, UU)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(UU, uU) {
              return this.async().then(UU, uU)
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
              let UU, uU = FU;
              try {
                UU = uU(this._css, this._opts)
              } catch (tU) {
                this.error = tU
              }
              if (this.error) throw this.error;
              return this._root = UU, UU
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ka = aU, aU.default = aU, Ka
        }(),
        uU = la(),
        FU = ja(),
        tU = Ba();
      class aU {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(UU)
        }
        normalize(UU) {
          let uU = [];
          for (let FU of UU)
            if (!0 === FU.postcss ? FU = FU() : FU.postcss && (FU = FU.postcss), "object" === typeof FU && Array.isArray(FU.plugins)) uU = uU.concat(FU.plugins);
            else if ("object" === typeof FU && FU.postcssPlugin) uU.push(FU);
          else if ("function" === typeof FU) uU.push(FU);
          else {
            if ("object" !== typeof FU || !FU.parse && !FU.stringify) throw new Error(FU + " is not a PostCSS plugin")
          }
          return uU
        }
        process(FU) {
          let tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || tU.parser || tU.stringifier || tU.syntax ? new uU(this, FU, tU) : new UU(this, FU, tU)
        }
        use(UU) {
          return this.plugins = this.plugins.concat(this.normalize([UU])), this
        }
      }
      return La = aU, aU.default = aU, tU.registerProcessor(aU), FU.registerProcessor(aU), La
    }
    const Ta = ot(function() {
      if (va) return Ca;
      va = 1;
      let UU = Ct(),
        uU = Ea(),
        FU = la(),
        tU = Za(),
        aU = Oa(),
        gU = Pa(),
        pU = function() {
          if (qa) return ba;
          qa = 1;
          let UU = Ea(),
            uU = ca(),
            FU = Sa(),
            tU = ka(),
            aU = za(),
            gU = Ba(),
            pU = Xa();

          function nU(NU, dU) {
            if (Array.isArray(NU)) return NU.map((UU => nU(UU)));
            let {
              inputs: AU,
              ...oU
            } = NU;
            if (AU) {
              dU = [];
              for (let UU of AU) {
                let FU = {
                  ...UU,
                  __proto__: aU.prototype
                };
                FU.map && (FU.map = {
                  ...FU.map,
                  __proto__: uU.prototype
                }), dU.push(FU)
              }
            }
            if (oU.nodes && (oU.nodes = NU.nodes.map((UU => nU(UU, dU)))), oU.source) {
              let {
                inputId: UU,
                ...uU
              } = oU.source;
              oU.source = uU, null != UU && (oU.source.input = dU[UU])
            }
            if ("root" === oU.type) return new gU(oU);
            if ("decl" === oU.type) return new UU(oU);
            if ("rule" === oU.type) return new pU(oU);
            if ("comment" === oU.type) return new FU(oU);
            if ("atrule" === oU.type) return new tU(oU);
            throw new Error("Unknown node type: " + NU.type)
          }
          return ba = nU, nU.default = nU, ba
        }(),
        nU = ja(),
        NU = ra(),
        dU = Sa(),
        AU = ka(),
        oU = Ia(),
        WU = za(),
        KU = fa(),
        xU = Ma(),
        LU = Xa(),
        eU = Ba(),
        bU = ha();

      function qU() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return 1 === uU.length && Array.isArray(uU[0]) && (uU = uU[0]), new aU(uU)
      }
      return qU.plugin = function(UU, uU) {
        let FU, tU = !1;

        function gU() {
          console && console.warn && !tU && (tU = !0, console.warn(UU + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(UU + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let FU = uU(...arguments);
          return FU.postcssPlugin = UU, FU.postcssVersion = (new aU).version, FU
        }
        return Object.defineProperty(gU, "postcss", {
          get: () => (FU || (FU = gU()), FU)
        }), gU.process = function(UU, uU, FU) {
          return qU([gU(FU)]).process(UU, uU)
        }, gU
      }, qU.stringify = gU, qU.parse = KU, qU.fromJSON = pU, qU.list = xU, qU.comment = UU => new dU(UU), qU.atRule = UU => new AU(UU), qU.decl = UU => new uU(UU), qU.rule = UU => new LU(UU), qU.root = UU => new eU(UU), qU.document = UU => new nU(UU), qU.CssSyntaxError = UU, qU.Declaration = uU, qU.bD = tU, qU.Processor = aU, qU.Document = nU, qU.Comment = dU, qU.Warning = NU, qU.AtRule = AU, qU.Result = oU, qU.Input = WU, qU.Rule = LU, qU.Root = eU, qU.Node = bU, FU.registerPostcss(qU), Ca = qU, qU.default = qU, Ca
    }());
    Ta.stringify, Ta.fromJSON, Ta.plugin, Ta.parse, Ta.list, Ta.document, Ta.comment, Ta.atRule, Ta.rule, Ta.decl, Ta.root, Ta.CssSyntaxError, Ta.Declaration, Ta.bD, Ta.Processor, Ta.Document, Ta.Comment, Ta.Warning, Ta.AtRule, Ta.Result, Ta.Input, Ta.Rule, Ta.Root, Ta.Node;
    var Ha = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(Ha || {});

    function ma(UU) {
      const uU = [];
      for (const FU in UU) {
        const tU = UU[FU];
        if ("string" !== typeof tU) continue;
        const aU = Ug(FU);
        uU.push(`${aU}: ${tU};`)
      }
      return uU.join(" ")
    }
    const wa = /-([a-z])/g,
      Ya = /^--[a-zA-Z0-9-]+$/,
      Va = UU => Ya.test(UU) ? UU : UU.replace(wa, ((UU, uU) => uU ? uU.toUpperCase() : "")),
      Da = /\B([A-Z])/g,
      Ug = UU => UU.replace(Da, "-$1").toLowerCase();
    class ug {
      constructor() {
        nt(this, "parentElement", null), nt(this, "parentNode", null), nt(this, "ownerDocument"), nt(this, "firstChild", null), nt(this, "lastChild", null), nt(this, "previousSibling", null), nt(this, "nextSibling", null), nt(this, "ELEMENT_NODE", 1), nt(this, "TEXT_NODE", 3), nt(this, "nodeType"), nt(this, "nodeName"), nt(this, "RRNodeType")
      }
      get childNodes() {
        const UU = [];
        let uU = this.firstChild;
        for (; uU;) UU.push(uU), uU = uU.nextSibling;
        return UU
      }
      contains(UU) {
        if (!(UU instanceof ug)) return !1;
        if (UU.ownerDocument !== this.ownerDocument) return !1;
        if (UU === this) return !0;
        for (; UU.parentNode;) {
          if (UU.parentNode === this) return !0;
          UU = UU.parentNode
        }
        return !1
      }
      appendChild(UU) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(UU, uU) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(UU) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Fg extends ug {
      constructor() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        super(uU), nt(this, "nodeType", 9), nt(this, "nodeName", "#document"), nt(this, "compatMode", "CSS1Compat"), nt(this, "RRNodeType", Ha.Document), nt(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((UU => UU.RRNodeType === Ha.Element && "HTML" === UU.tagName)) || null
      }
      get body() {
        var UU;
        return (null == (UU = this.documentElement) ? void 0 : UU.childNodes.find((UU => UU.RRNodeType === Ha.Element && "BODY" === UU.tagName))) || null
      }
      get head() {
        var UU;
        return (null == (UU = this.documentElement) ? void 0 : UU.childNodes.find((UU => UU.RRNodeType === Ha.Element && "HEAD" === UU.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(UU) {
        const uU = UU.RRNodeType;
        if ((uU === Ha.Element || uU === Ha.DocumentType) && this.childNodes.some((UU => UU.RRNodeType === uU))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${uU===Ha.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const FU = og(this, UU);
        return FU.parentElement = null, FU
      }
      insertBefore(UU, uU) {
        const FU = UU.RRNodeType;
        if ((FU === Ha.Element || FU === Ha.DocumentType) && this.childNodes.some((UU => UU.RRNodeType === FU))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${FU===Ha.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const tU = Wg(this, UU, uU);
        return tU.parentElement = null, tU
      }
      removeChild(UU) {
        return Kg(this, UU)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(UU) {
        let uU;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === UU ? uU = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === UU && (uU = "-//W3C//DTD HTML 4.0 Transitional//EN"), uU) {
          const UU = this.createDocumentType("html", uU, "");
          this.open(), this.appendChild(UU)
        }
      }
      createDocument(UU, uU, FU) {
        return new Fg
      }
      createDocumentType(UU, uU, FU) {
        const tU = new tg(UU, uU, FU);
        return tU.ownerDocument = this, tU
      }
      createElement(UU) {
        const uU = new ag(UU);
        return uU.ownerDocument = this, uU
      }
      createElementNS(UU, uU) {
        return this.createElement(uU)
      }
      createTextNode(UU) {
        const uU = new ng(UU);
        return uU.ownerDocument = this, uU
      }
      createComment(UU) {
        const uU = new Ng(UU);
        return uU.ownerDocument = this, uU
      }
      createCDATASection(UU) {
        const uU = new dg(UU);
        return uU.ownerDocument = this, uU
      }
      toString() {
        return "RRDocument"
      }
    }
    class tg extends ug {
      constructor(UU, uU, FU) {
        super(), nt(this, "nodeType", 10), nt(this, "RRNodeType", Ha.DocumentType), nt(this, "name"), nt(this, "publicId"), nt(this, "systemId"), nt(this, "textContent", null), this.name = UU, this.publicId = uU, this.systemId = FU, this.nodeName = UU
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class ag extends ug {
      constructor(UU) {
        super(), nt(this, "nodeType", 1), nt(this, "RRNodeType", Ha.Element), nt(this, "tagName"), nt(this, "attributes", {}), nt(this, "shadowRoot", null), nt(this, "scrollLeft"), nt(this, "scrollTop"), this.tagName = UU.toUpperCase(), this.nodeName = UU.toUpperCase()
      }
      get textContent() {
        let UU = "";
        return this.childNodes.forEach((uU => UU += uU.textContent)), UU
      }
      set textContent(UU) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(UU))
      }
      get classList() {
        return new Ag(this.attributes.class, (UU => {
          this.attributes.class = UU
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const UU = this.attributes.style ? function(UU) {
            const uU = {},
              FU = /:(.+)/;
            return UU.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(UU) {
              if (UU) {
                const tU = UU.split(FU);
                tU.length > 1 && (uU[Va(tU[0].trim())] = tU[1].trim())
              }
            })), uU
          }(this.attributes.style) : {},
          uU = /\B([A-Z])/g;
        return UU.setProperty = (FU, tU, aU) => {
          if (uU.test(FU)) return;
          const gU = Va(FU);
          tU ? UU[gU] = tU : delete UU[gU], "important" === aU && (UU[gU] += " !important"), this.attributes.style = ma(UU)
        }, UU.removeProperty = FU => {
          if (uU.test(FU)) return "";
          const tU = Va(FU),
            aU = UU[tU] || "";
          return delete UU[tU], this.attributes.style = ma(UU), aU
        }, UU
      }
      getAttribute(UU) {
        return void 0 === this.attributes[UU] ? null : this.attributes[UU]
      }
      setAttribute(UU, uU) {
        this.attributes[UU] = uU
      }
      setAttributeNS(UU, uU, FU) {
        this.setAttribute(uU, FU)
      }
      removeAttribute(UU) {
        delete this.attributes[UU]
      }
      appendChild(UU) {
        return og(this, UU)
      }
      insertBefore(UU, uU) {
        return Wg(this, UU, uU)
      }
      removeChild(UU) {
        return Kg(this, UU)
      }
      attachShadow(UU) {
        const uU = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = uU, uU
      }
      dispatchEvent(UU) {
        return !0
      }
      toString() {
        let UU = "";
        for (const uU in this.attributes) UU += `${uU}="${this.attributes[uU]}" `;
        return `${this.tagName} ${UU}`
      }
    }
    class gg extends ag {
      constructor() {
        super(...arguments), nt(this, "currentTime"), nt(this, "volume"), nt(this, "paused"), nt(this, "muted"), nt(this, "playbackRate"), nt(this, "loop")
      }
      attachShadow(UU) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class pg extends ag {
      constructor() {
        super(...arguments), nt(this, "tagName", "DIALOG"), nt(this, "nodeName", "DIALOG")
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
    class ng extends ug {
      constructor(UU) {
        super(), nt(this, "nodeType", 3), nt(this, "nodeName", "#text"), nt(this, "RRNodeType", Ha.Text), nt(this, "data"), this.data = UU
      }
      get textContent() {
        return this.data
      }
      set textContent(UU) {
        this.data = UU
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class Ng extends ug {
      constructor(UU) {
        super(), nt(this, "nodeType", 8), nt(this, "nodeName", "#comment"), nt(this, "RRNodeType", Ha.Comment), nt(this, "data"), this.data = UU
      }
      get textContent() {
        return this.data
      }
      set textContent(UU) {
        this.data = UU
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class dg extends ug {
      constructor(UU) {
        super(), nt(this, "nodeName", "#cdata-section"), nt(this, "nodeType", 4), nt(this, "RRNodeType", Ha.CDATA), nt(this, "data"), this.data = UU
      }
      get textContent() {
        return this.data
      }
      set textContent(UU) {
        this.data = UU
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Ag {
      constructor(UU, uU) {
        var FU = this;
        if (nt(this, "onChange"), nt(this, "classes", []), nt(this, "add", (function() {
            for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
            for (const aU of uU) {
              const UU = String(aU);
              FU.classes.indexOf(UU) >= 0 || FU.classes.push(UU)
            }
            FU.onChange && FU.onChange(FU.classes.join(" "))
          })), nt(this, "remove", (function() {
            for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
            FU.classes = FU.classes.filter((UU => -1 === uU.indexOf(UU))), FU.onChange && FU.onChange(FU.classes.join(" "))
          })), UU) {
          const uU = UU.trim().split(/\s+/);
          this.classes.push(...uU)
        }
        this.onChange = uU
      }
    }

    function og(UU, uU) {
      return uU.parentNode && uU.parentNode.removeChild(uU), UU.lastChild ? (UU.lastChild.nextSibling = uU, uU.previousSibling = UU.lastChild) : (UU.firstChild = uU, uU.previousSibling = null), UU.lastChild = uU, uU.nextSibling = null, uU.parentNode = UU, uU.parentElement = UU, uU.ownerDocument = UU.ownerDocument, uU
    }

    function Wg(UU, uU, FU) {
      if (!FU) return og(UU, uU);
      if (FU.parentNode !== UU) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return uU === FU || (uU.parentNode && uU.parentNode.removeChild(uU), uU.previousSibling = FU.previousSibling, FU.previousSibling = uU, uU.nextSibling = FU, uU.previousSibling ? uU.previousSibling.nextSibling = uU : UU.firstChild = uU, uU.parentElement = UU, uU.parentNode = UU, uU.ownerDocument = UU.ownerDocument), uU
    }

    function Kg(UU, uU) {
      if (uU.parentNode !== UU) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return uU.previousSibling ? uU.previousSibling.nextSibling = uU.nextSibling : UU.firstChild = uU.nextSibling, uU.nextSibling ? uU.nextSibling.previousSibling = uU.previousSibling : UU.lastChild = uU.previousSibling, uU.previousSibling = null, uU.nextSibling = null, uU.parentElement = null, uU.parentNode = null, uU
    }
    var xg = (UU => (UU[UU.PLACEHOLDER = 0] = "PLACEHOLDER", UU[UU.ELEMENT_NODE = 1] = "ELEMENT_NODE", UU[UU.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", UU[UU.TEXT_NODE = 3] = "TEXT_NODE", UU[UU.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", UU[UU.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", UU[UU.ENTITY_NODE = 6] = "ENTITY_NODE", UU[UU.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", UU[UU.COMMENT_NODE = 8] = "COMMENT_NODE", UU[UU.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", UU[UU.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", UU[UU.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", UU))(xg || {});
    const Lg = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      eg = {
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
    let bg = null;

    function qg(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uU.mirror || uU.ownerDocument.mirror;
      UU = function(UU, uU, FU, tU) {
          var aU;
          FU.afterAppend && !bg && (bg = new WeakSet, setTimeout((() => {
            bg = null
          }), 0));
          if (!ig(UU, uU)) {
            const gU = vg(uU, FU.mirror, tU);
            null == (aU = UU.parentNode) || aU.replaceChild(gU, UU), UU = gU
          }
          switch (uU.RRNodeType) {
            case Ha.Document:
              if (!sg(UU, uU, FU.mirror, tU)) {
                const aU = tU.getMeta(uU);
                aU && (FU.mirror.removeNodeFromMap(UU), UU.close(), UU.open(), FU.mirror.add(UU, aU), null == bg || bg.add(UU))
              }
              break;
            case Ha.Element: {
              const aU = UU,
                gU = uU;
              switch (gU.tagName) {
                case "IFRAME": {
                  const aU = UU.contentDocument;
                  if (!aU) break;
                  qg(aU, uU.contentDocument, FU, tU);
                  break
                }
              }
              gU.shadowRoot && (aU.shadowRoot || aU.attachShadow({
                  mode: "open"
                }), Cg(aU.shadowRoot, gU.shadowRoot, FU, tU)),
                function(UU, uU, FU) {
                  const tU = UU.attributes,
                    aU = uU.attributes;
                  for (const pU in aU) {
                    const tU = aU[pU],
                      nU = FU.getMeta(uU);
                    if ((null == nU ? void 0 : nU.isSVG) && Lg[pU]) UU.setAttributeNS(Lg[pU], pU, tU);
                    else if ("CANVAS" === uU.tagName && "rr_dataURL" === pU) {
                      const uU = document.createElement("img");
                      uU.src = tU, uU.onload = () => {
                        const FU = UU.getContext("2d");
                        FU && FU.drawImage(uU, 0, 0, uU.width, uU.height)
                      }
                    } else {
                      if ("IFRAME" === uU.tagName && "srcdoc" === pU) continue;
                      try {
                        UU.setAttribute(pU, tU)
                      } catch (gU) {
                        console.warn(gU)
                      }
                    }
                  }
                  for (const {
                      name: pU
                    }
                    of Array.from(tU)) pU in aU || UU.removeAttribute(pU);
                  uU.scrollLeft && (UU.scrollLeft = uU.scrollLeft), uU.scrollTop && (UU.scrollTop = uU.scrollTop)
                }(aU, gU, tU);
              break
            }
          }
          return UU
        }(UU, uU, FU, tU), Cg(UU, uU, FU, tU),
        function(UU, uU, FU) {
          var tU;
          switch (uU.RRNodeType) {
            case Ha.Document: {
              const UU = uU.scrollData;
              UU && FU.applyScroll(UU, !0);
              break
            }
            case Ha.Element: {
              const tU = UU,
                gU = uU;
              switch (gU.scrollData && FU.applyScroll(gU.scrollData, !0), gU.inputData && FU.applyInput(gU.inputData), gU.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const uU = UU,
                    FU = gU;
                  void 0 !== FU.paused && (FU.paused ? uU.pause() : uU.play()), void 0 !== FU.muted && (uU.muted = FU.muted), void 0 !== FU.volume && (uU.volume = FU.volume), void 0 !== FU.currentTime && (uU.currentTime = FU.currentTime), void 0 !== FU.playbackRate && (uU.playbackRate = FU.playbackRate), void 0 !== FU.loop && (uU.loop = FU.loop);
                  break
                }
                case "CANVAS": {
                  const aU = uU;
                  if (null !== aU.rr_dataURL) {
                    const UU = document.createElement("img");
                    UU.onload = () => {
                      const uU = tU.getContext("2d");
                      uU && uU.drawImage(UU, 0, 0, UU.width, UU.height)
                    }, UU.src = aU.rr_dataURL
                  }
                  aU.canvasMutations.forEach((uU => FU.applyCanvas(uU.event, uU.mutation, UU)));
                  break
                }
                case "STYLE": {
                  const UU = tU.sheet;
                  UU && uU.rules.forEach((uU => FU.applyStyleSheetMutation(uU, UU)));
                  break
                }
                case "DIALOG": {
                  const UU = tU,
                    uU = gU,
                    FU = UU.open,
                    pU = UU.matches("dialog:modal"),
                    nU = uU.open,
                    NU = uU.isModal,
                    dU = pU !== NU,
                    AU = FU !== nU;
                  if ((dU || FU && AU) && UU.close(), nU && (AU || dU)) try {
                    NU ? UU.showModal() : UU.show()
                  } catch (aU) {
                    console.warn(aU)
                  }
                  break
                }
              }
              break
            }
            case Ha.Text:
            case Ha.Comment:
            case Ha.CDATA:
              UU.textContent !== uU.data && (UU.textContent = uU.data)
          }(null == bg ? void 0 : bg.has(UU)) && (bg.delete(UU), null == (tU = FU.afterAppend) || tU.call(FU, UU, FU.mirror.getId(UU)))
        }(UU, uU, FU)
    }

    function Cg(UU, uU, FU, tU) {
      const aU = Array.from(UU.childNodes),
        gU = uU.childNodes;
      if (0 === aU.length && 0 === gU.length) return;
      let pU, nU, NU = 0,
        dU = aU.length - 1,
        AU = 0,
        oU = gU.length - 1,
        WU = aU[NU],
        KU = aU[dU],
        xU = gU[AU],
        LU = gU[oU];
      for (; NU <= dU && AU <= oU;)
        if (void 0 === WU) WU = aU[++NU];
        else if (void 0 === KU) KU = aU[--dU];
      else if (sg(WU, xU, FU.mirror, tU)) WU = aU[++NU], xU = gU[++AU];
      else if (sg(KU, LU, FU.mirror, tU)) KU = aU[--dU], LU = gU[--oU];
      else if (sg(WU, LU, FU.mirror, tU)) {
        try {
          UU.insertBefore(WU, KU.nextSibling)
        } catch (qU) {
          console.warn(qU)
        }
        WU = aU[++NU], LU = gU[--oU]
      } else if (sg(KU, xU, FU.mirror, tU)) {
        try {
          UU.insertBefore(KU, WU)
        } catch (qU) {
          console.warn(qU)
        }
        KU = aU[--dU], xU = gU[++AU]
      } else {
        if (!pU) {
          pU = {};
          for (let UU = NU; UU <= dU; UU++) {
            const uU = aU[UU];
            uU && FU.mirror.hasNode(uU) && (pU[FU.mirror.getId(uU)] = UU)
          }
        }
        nU = pU[tU.getId(xU)];
        const uU = aU[nU];
        if (void 0 !== nU && uU && sg(uU, xU, FU.mirror, tU)) {
          try {
            UU.insertBefore(uU, WU)
          } catch (qU) {
            console.warn(qU)
          }
          aU[nU] = void 0
        } else {
          const uU = vg(xU, FU.mirror, tU);
          "#document" === UU.nodeName && WU && (uU.nodeType === uU.DOCUMENT_TYPE_NODE && WU.nodeType === WU.DOCUMENT_TYPE_NODE || uU.nodeType === uU.ELEMENT_NODE && WU.nodeType === WU.ELEMENT_NODE) && (UU.removeChild(WU), FU.mirror.removeNodeFromMap(WU), WU = aU[++NU]);
          try {
            UU.insertBefore(uU, WU || null)
          } catch (qU) {
            console.warn(qU)
          }
        }
        xU = gU[++AU]
      }
      if (NU > dU) {
        const uU = gU[oU + 1];
        let aU = null;
        for (uU && (aU = FU.mirror.rgU(tU.getId(uU))); AU <= oU; ++AU) {
          const uU = vg(gU[AU], FU.mirror, tU);
          try {
            UU.insertBefore(uU, aU)
          } catch (qU) {
            console.warn(qU)
          }
        }
      } else if (AU > oU)
        for (; NU <= dU; NU++) {
          const uU = aU[NU];
          if (uU && uU.parentNode === UU) try {
            UU.removeChild(uU), FU.mirror.removeNodeFromMap(uU)
          } catch (qU) {
            console.warn(qU)
          }
        }
      let eU = UU.firstChild,
        bU = uU.firstChild;
      for (; null !== eU && null !== bU;) qg(eU, bU, FU, tU), eU = eU.nextSibling, bU = bU.nextSibling
    }

    function vg(UU, uU, FU) {
      const tU = FU.getId(UU),
        aU = FU.getMeta(UU);
      let gU = null;
      if (tU > -1 && (gU = uU.rgU(tU)), null !== gU && ig(gU, UU)) return gU;
      switch (UU.RRNodeType) {
        case Ha.Document:
          gU = new Document;
          break;
        case Ha.DocumentType:
          gU = document.implementation.createDocumentType(UU.name, UU.publicId, UU.systemId);
          break;
        case Ha.Element: {
          let uU = UU.tagName.toLowerCase();
          uU = eg[uU] || uU, gU = aU && "isSVG" in aU && (null == aU ? void 0 : aU.isSVG) ? document.createElementNS(Lg.svg, uU) : document.createElement(UU.tagName);
          break
        }
        case Ha.Text:
          gU = document.createTextNode(UU.data);
          break;
        case Ha.Comment:
          gU = document.createComment(UU.data);
          break;
        case Ha.CDATA:
          gU = document.createCDATASection(UU.data)
      }
      aU && uU.add(gU, {
        ...aU
      });
      try {
        null == bg || bg.add(gU)
      } catch (pU) {}
      return gU
    }

    function ig(UU, uU) {
      return UU.nodeType === uU.nodeType && (UU.nodeType !== UU.ELEMENT_NODE || UU.tagName.toUpperCase() === uU.tagName)
    }

    function sg(UU, uU, FU, tU) {
      const aU = FU.getId(UU),
        gU = tU.getId(uU);
      return -1 !== aU && aU === gU && ig(UU, uU)
    }
    class Gg extends Fg {
      constructor(UU) {
        super(), nt(this, "UNSERIALIZED_STARTING_ID", -2), nt(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), nt(this, "mirror", new Ig), nt(this, "scrollData", null), UU && (this.mirror = UU)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(UU, uU, FU) {
        return new Gg
      }
      createDocumentType(UU, uU, FU) {
        const tU = new Pg(UU, uU, FU);
        return tU.ownerDocument = this, tU
      }
      createElement(UU) {
        const uU = UU.toUpperCase();
        let FU;
        switch (uU) {
          case "AUDIO":
          case "VIDEO":
            FU = new Eg(uU);
            break;
          case "IFRAME":
            FU = new Jg(uU, this.mirror);
            break;
          case "CANVAS":
            FU = new cg(uU);
            break;
          case "STYLE":
            FU = new zg(uU);
            break;
          case "DIALOG":
            FU = new yg(uU);
            break;
          default:
            FU = new hg(uU)
        }
        return FU.ownerDocument = this, FU
      }
      createComment(UU) {
        const uU = new Zg(UU);
        return uU.ownerDocument = this, uU
      }
      createCDATASection(UU) {
        const uU = new jg(UU);
        return uU.ownerDocument = this, uU
      }
      createTextNode(UU) {
        const uU = new Sg(UU);
        return uU.ownerDocument = this, uU
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Pg = tg;
    class hg extends ag {
      constructor() {
        super(...arguments), nt(this, "inputData", null), nt(this, "scrollData", null)
      }
    }
    class Eg extends gg {}
    class yg extends pg {}
    class cg extends hg {
      constructor() {
        super(...arguments), nt(this, "rr_dataURL", null), nt(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class zg extends hg {
      constructor() {
        super(...arguments), nt(this, "rules", [])
      }
    }
    class Jg extends hg {
      constructor(UU, uU) {
        super(UU), nt(this, "contentDocument", new Gg), this.contentDocument.mirror = uU
      }
    }
    const Sg = ng,
      Zg = Ng,
      jg = dg;

    function Qg(UU, uU, FU, tU) {
      let aU;
      switch (UU.nodeType) {
        case xg.DOCUMENT_NODE:
          tU && "IFRAME" === tU.nodeName ? aU = tU.contentDocument : (aU = uU, aU.compatMode = UU.compatMode);
          break;
        case xg.DOCUMENT_TYPE_NODE: {
          const FU = UU;
          aU = uU.createDocumentType(FU.name, FU.publicId, FU.systemId);
          break
        }
        case xg.ELEMENT_NODE: {
          const FU = UU,
            tU = (gU = FU) instanceof HTMLFormElement ? "FORM" : gU.tagName.toUpperCase();
          aU = uU.createElement(tU);
          const pU = aU;
          for (const {
              name: UU,
              value: uU
            }
            of Array.from(FU.attributes)) pU.attributes[UU] = uU;
          FU.scrollLeft && (pU.scrollLeft = FU.scrollLeft), FU.scrollTop && (pU.scrollTop = FU.scrollTop);
          break
        }
        case xg.TEXT_NODE:
          aU = uU.createTextNode(UU.textContent || "");
          break;
        case xg.CDATA_SECTION_NODE:
          aU = uU.createCDATASection(UU.data);
          break;
        case xg.COMMENT_NODE:
          aU = uU.createComment(UU.textContent || "");
          break;
        case xg.DOCUMENT_FRAGMENT_NODE:
          aU = tU.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var gU;
      let pU = FU.getMeta(UU);
      return uU instanceof Gg && (pU || (pU = kg(aU, uU.unserializedId), FU.add(UU, pU)), uU.mirror.add(aU, {
        ...pU
      })), aU
    }

    function rg(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new At,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Gg;
      return function UU(tU, aU) {
        const gU = Qg(tU, FU, uU, aU);
        if (null !== gU)
          if ("IFRAME" !== (null == aU ? void 0 : aU.nodeName) && tU.nodeType !== xg.DOCUMENT_FRAGMENT_NODE && (null == aU || aU.appendChild(gU), gU.parentNode = aU, gU.parentElement = aU), "IFRAME" === tU.nodeName) {
            const uU = tU.contentDocument;
            uU && UU(uU, gU)
          } else tU.nodeType !== xg.DOCUMENT_NODE && tU.nodeType !== xg.ELEMENT_NODE && tU.nodeType !== xg.DOCUMENT_FRAGMENT_NODE || (tU.nodeType === xg.ELEMENT_NODE && tU.shadowRoot && UU(tU.shadowRoot, gU), tU.childNodes.forEach((uU => UU(uU, gU))))
      }(UU, null), FU
    }
    class Ig {
      constructor() {
        nt(this, "idNodeMap", new Map), nt(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var uU;
        if (!UU) return -1;
        return (null == (uU = this.getMeta(UU)) ? void 0 : uU.id) ?? -1
      }
      rgU(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const uU = this.getId(UU);
        this.idNodeMap.delete(uU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, uU) {
        const FU = uU.id;
        this.idNodeMap.set(FU, UU), this.nodeMetaMap.set(UU, uU)
      }
      replace(UU, uU) {
        const FU = this.rgU(UU);
        if (FU) {
          const UU = this.nodeMetaMap.get(FU);
          UU && this.nodeMetaMap.set(uU, UU)
        }
        this.idNodeMap.set(UU, uU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function kg(UU, uU) {
      switch (UU.RRNodeType) {
        case Ha.Document:
          return {
            id: uU, type: UU.RRNodeType, childNodes: []
          };
        case Ha.DocumentType: {
          const FU = UU;
          return {
            id: uU,
            type: UU.RRNodeType,
            name: FU.name,
            publicId: FU.publicId,
            systemId: FU.systemId
          }
        }
        case Ha.Element:
          return {
            id: uU, type: UU.RRNodeType, tagName: UU.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Ha.Text:
        case Ha.Comment:
          return {
            id: uU, type: UU.RRNodeType, textContent: UU.textContent || ""
          };
        case Ha.CDATA:
          return {
            id: uU, type: UU.RRNodeType, textContent: ""
          }
      }
    }
    const Bg = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Mg = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Xg = {},
      Rg = {};

    function fg(UU) {
      if (Xg[UU]) return Xg[UU];
      const uU = globalThis[UU],
        FU = uU.prototype,
        tU = UU in Bg ? Bg[UU] : void 0,
        aU = Boolean(tU && tU.every((UU => {
          var uU, tU;
          return Boolean(null == (tU = null == (uU = Object.getOwnPropertyDescriptor(FU, UU)) ? void 0 : uU.get) ? void 0 : tU.toString().includes("[native code]"))
        }))),
        gU = UU in Mg ? Mg[UU] : void 0,
        pU = Boolean(gU && gU.every((UU => {
          var uU;
          return "function" === typeof FU[UU] && (null == (uU = FU[UU]) ? void 0 : uU.toString().includes("[native code]"))
        })));
      if (aU && pU && !globalThis.Zone) return Xg[UU] = uU.prototype, uU.prototype;
      try {
        const tU = document.createElement("iframe");
        tU.style.display = "none", document.body.appendChild(tU);
        const aU = tU.contentWindow;
        if (!aU) return uU.prototype;
        const gU = aU[UU].prototype;
        if (!gU) return tU.remove(), FU;
        const pU = navigator.userAgent;
        return pU.includes("Safari") && !pU.includes("Chrome") ? (tU.classList.add("rr-block"), tU.setAttribute("__rrwebUntaintedMutationObserver", ""), Rg[UU] = () => tU.remove()) : tU.remove(), Xg[UU] = gU
      } catch {
        return FU
      }
    }
    const lg = {};

    function Og(UU, uU, FU) {
      var tU, aU;
      const gU = null == (tU = lg[UU]) ? void 0 : tU[FU];
      if (gU) return gU.call(uU);
      const pU = fg(UU),
        nU = null == (aU = Object.getOwnPropertyDescriptor(pU, FU)) ? void 0 : aU.get;
      return nU ? ((lg[UU] || (lg[UU] = {}))[FU] = nU, nU.call(uU)) : uU[FU]
    }
    const Tg = {};

    function Hg(UU, uU, FU) {
      const tU = `${UU}.${String(FU)}`;
      if (Tg[tU]) return Tg[tU].bind(uU);
      const aU = fg(UU)[FU];
      return "function" !== typeof aU ? uU[FU] : (Tg[tU] = aU, aU.bind(uU))
    }

    function mg() {
      return [fg("MutationObserver").constructor, Rg.MutationObserver ?? (() => {})]
    }
    let wg = Date.now;

    function Yg(UU, uU, FU) {
      try {
        if (!(uU in UU)) return () => {};
        const tU = UU[uU],
          aU = FU(tU);
        return "function" === typeof aU && (aU.prototype = aU.prototype || {}, Object.defineProperties(aU, {
          __rrweb_original__: {
            enumerable: !1,
            value: tU
          }
        })), UU[uU] = aU, () => {
          UU[uU] = tU
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (wg = () => (new Date).getTime());
    const Vg = {
      ownerDocument: function(UU) {
        return Og("Node", UU, "ownerDocument")
      },
      childNodes: function(UU) {
        return Og("Node", UU, "childNodes")
      },
      parentNode: function(UU) {
        return Og("Node", UU, "parentNode")
      },
      parentElement: function(UU) {
        return Og("Node", UU, "parentElement")
      },
      textContent: function(UU) {
        return Og("Node", UU, "textContent")
      },
      firstChild: function(UU) {
        return Og("Node", UU, "firstChild")
      },
      lastChild: function(UU) {
        return Og("Node", UU, "lastChild")
      },
      nextSibling: function(UU) {
        return Og("Node", UU, "nextSibling")
      },
      previousSibling: function(UU) {
        return Og("Node", UU, "previousSibling")
      },
      contains: function(UU, uU) {
        return Hg("Node", UU, "contains")(uU)
      },
      getRootNode: function(UU) {
        return Hg("Node", UU, "getRootNode")()
      },
      host: function(UU) {
        return UU && "host" in UU ? Og("ShadowRoot", UU, "host") : null
      },
      styleSheets: function(UU) {
        return UU.styleSheets
      },
      shadowRoot: function(UU) {
        return UU && "shadowRoot" in UU ? Og("Element", UU, "shadowRoot") : null
      },
      querySelector: function(UU, uU) {
        return Og("Element", UU, "querySelector")(uU)
      },
      querySelectorAll: function(UU, uU) {
        return Og("Element", UU, "querySelectorAll")(uU)
      },
      nowTimestamp: wg,
      mutationObserverCtor: mg,
      patch: Yg
    };

    function Dg(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const tU = {
        capture: !0,
        passive: !0
      };
      return FU.addEventListener(UU, uU, tU), () => FU.removeEventListener(UU, uU, tU)
    }
    const Up = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Fp = {
      map: {},
      getId: () => (console.error(Up), -1),
      rgU: () => (console.error(Up), null),
      removeNodeFromMap() {
        console.error(Up)
      },
      has: () => (console.error(Up), !1),
      reset() {
        console.error(Up)
      }
    };

    function tp(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tU = null,
        aU = 0;
      return function() {
        for (var gU = arguments.length, pU = new Array(gU), nU = 0; nU < gU; nU++) pU[nU] = arguments[nU];
        const NU = Date.now();
        aU || !1 !== FU.leading || (aU = NU);
        const dU = uU - (NU - aU),
          AU = this;
        dU <= 0 || dU > uU ? (tU && (clearTimeout(tU), tU = null), aU = NU, UU.apply(AU, pU)) : tU || !1 === FU.trailing || (tU = setTimeout((() => {
          aU = !1 === FU.leading ? 0 : Date.now(), tU = null, UU.apply(AU, pU)
        }), dU))
      }
    }

    function ap(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const gU = aU.Object.getOwnPropertyDescriptor(UU, uU);
      return aU.Object.defineProperty(UU, uU, tU ? FU : {
        set(UU) {
          setTimeout((() => {
            FU.set.call(this, UU)
          }), 0), gU && gU.set && gU.set.call(this, UU)
        }
      }), () => ap(UU, uU, gU || {}, !0)
    }

    function gp(UU) {
      var uU, FU, tU, aU;
      const gU = UU.document;
      return {
        left: gU.scrollingElement ? gU.scrollingElement.scrollLeft : void 0 !== UU.pageXOffset ? UU.pageXOffset : gU.documentElement.scrollLeft || (null == gU ? void 0 : gU.body) && (null == (uU = Vg.parentElement(gU.body)) ? void 0 : uU.scrollLeft) || (null == (FU = null == gU ? void 0 : gU.body) ? void 0 : FU.scrollLeft) || 0,
        top: gU.scrollingElement ? gU.scrollingElement.scrollTop : void 0 !== UU.pageYOffset ? UU.pageYOffset : (null == gU ? void 0 : gU.documentElement.scrollTop) || (null == gU ? void 0 : gU.body) && (null == (tU = Vg.parentElement(gU.body)) ? void 0 : tU.scrollTop) || (null == (aU = null == gU ? void 0 : gU.body) ? void 0 : aU.scrollTop) || 0
      }
    }

    function pp() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function np() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Np(UU) {
      if (!UU) return null;
      return UU.nodeType === UU.ELEMENT_NODE ? UU : Vg.parentElement(UU)
    }

    function dp(UU, uU, FU, tU) {
      if (!UU) return !1;
      const aU = Np(UU);
      if (!aU) return !1;
      try {
        if ("string" === typeof uU) {
          if (aU.classList.contains(uU)) return !0;
          if (tU && null !== aU.closest("." + uU)) return !0
        } else if (tu(aU, uU, tU)) return !0
      } catch (gU) {}
      if (FU) {
        if (aU.matches(FU)) return !0;
        if (tU && null !== aU.closest(FU)) return !0
      }
      return !1
    }

    function Ap(UU, uU) {
      return -1 !== uU.getId(UU)
    }

    function op(UU, uU, FU) {
      return !("TITLE" !== UU.tagName || !FU.headTitleMutations) || -2 === uU.getId(UU)
    }

    function Wp(UU, uU) {
      if (iU(UU)) return !1;
      const FU = uU.getId(UU);
      if (!uU.has(FU)) return !0;
      const tU = Vg.parentNode(UU);
      return (!tU || tU.nodeType !== UU.DOCUMENT_NODE) && (!tU || Wp(tU, uU))
    }

    function Kp(UU) {
      return Boolean(UU.changedTouches)
    }

    function xp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in UU && !UU.NodeList.prototype.forEach && (UU.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in UU && !UU.DOMTokenList.prototype.forEach && (UU.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Lp(UU) {
      const uU = {},
        FU = (UU, FU) => {
          const tU = {
            value: UU,
            parent: FU,
            children: []
          };
          return uU[UU.node.id] = tU, tU
        },
        tU = [];
      for (const aU of UU) {
        const {
          nextId: UU,
          parentId: gU
        } = aU;
        if (UU && UU in uU) {
          const gU = uU[UU];
          if (gU.parent) {
            const UU = gU.parent.children.indexOf(gU);
            gU.parent.children.splice(UU, 0, FU(aU, gU.parent))
          } else {
            const UU = tU.indexOf(gU);
            tU.splice(UU, 0, FU(aU, null))
          }
        } else if (gU in uU) {
          const UU = uU[gU];
          UU.children.push(FU(aU, UU))
        } else tU.push(FU(aU, null))
      }
      return tU
    }

    function ep(UU, uU) {
      uU(UU.value);
      for (let FU = UU.children.length - 1; FU >= 0; FU--) ep(UU.children[FU], uU)
    }

    function bp(UU, uU) {
      return Boolean("IFRAME" === UU.nodeName && uU.getMeta(UU))
    }

    function qp(UU, uU) {
      return Boolean("LINK" === UU.nodeName && UU.nodeType === UU.ELEMENT_NODE && UU.getAttribute && "stylesheet" === UU.getAttribute("rel") && uU.getMeta(UU))
    }

    function Cp(UU, uU) {
      var FU, tU;
      const aU = null == (tU = null == (FU = UU.ownerDocument) ? void 0 : FU.defaultView) ? void 0 : tU.frameElement;
      if (!aU || aU === uU) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const gU = aU.getBoundingClientRect(),
        pU = Cp(aU, uU),
        nU = gU.height / aU.clientHeight;
      return {
        x: gU.x * pU.relativeScale + pU.x,
        y: gU.y * pU.relativeScale + pU.y,
        relativeScale: nU,
        absoluteScale: pU.absoluteScale * nU
      }
    }

    function vp(UU) {
      return !!UU && (UU instanceof ug && "shadowRoot" in UU ? Boolean(UU.shadowRoot) : Boolean(Vg.shadowRoot(UU)))
    }

    function ip(UU, uU) {
      const FU = null == UU ? void 0 : UU[uU[0]];
      return FU ? 1 === uU.length ? FU : ip(FU.cssRules, uU.slice(1)) : null
    }

    function sp(UU) {
      const uU = [...UU],
        FU = uU.pop();
      return {
        positions: uU,
        index: FU
      }
    }

    function Gp(UU) {
      const uU = new Set,
        FU = [];
      for (let tU = UU.length; tU--;) {
        const aU = UU[tU];
        uU.has(aU.id) || (FU.push(aU), uU.add(aU.id))
      }
      return FU
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Fp = new Proxy(Fp, {
      get: (UU, uU, FU) => ("map" === uU && console.error(Up), Reflect.get(UU, uU, FU))
    }));
    class Pp {
      constructor() {
        gU(this, "id", 1), gU(this, "styleIDMap", new WeakMap), gU(this, "idStyleMap", new Map)
      }
      getId(UU) {
        return this.styleIDMap.get(UU) ?? -1
      }
      has(UU) {
        return this.styleIDMap.has(UU)
      }
      add(UU, uU) {
        if (this.has(UU)) return this.getId(UU);
        let FU;
        return FU = void 0 === uU ? this.id++ : uU, this.styleIDMap.set(UU, FU), this.idStyleMap.set(FU, UU), FU
      }
      getStyle(UU) {
        return this.idStyleMap.get(UU) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function hp(UU) {
      var uU;
      let FU = null;
      return "getRootNode" in UU && (null == (uU = Vg.getRootNode(UU)) ? void 0 : uU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Vg.host(Vg.getRootNode(UU)) && (FU = Vg.host(Vg.getRootNode(UU))), FU
    }

    function Ep(UU) {
      let uU, FU = UU;
      for (; uU = hp(FU);) FU = uU;
      return FU
    }

    function yp(UU) {
      const uU = Vg.ownerDocument(UU);
      if (!uU) return !1;
      const FU = Ep(UU);
      return Vg.contains(uU, FU)
    }

    function cp(UU) {
      const uU = Vg.ownerDocument(UU);
      return !!uU && (Vg.contains(uU, UU) || yp(UU))
    }
    Symbol.toStringTag;
    var zp = (UU => (UU[UU.DomContentLoaded = 0] = "DomContentLoaded", UU[UU.Load = 1] = "Load", UU[UU.FullSnapshot = 2] = "FullSnapshot", UU[UU.IncrementalSnapshot = 3] = "IncrementalSnapshot", UU[UU.Meta = 4] = "Meta", UU[UU.Custom = 5] = "Custom", UU[UU.Plugin = 6] = "Plugin", UU[UU.Asset = 7] = "Asset", UU))(zp || {}),
      Jp = (UU => (UU[UU.Mutation = 0] = "Mutation", UU[UU.MouseMove = 1] = "MouseMove", UU[UU.MouseInteraction = 2] = "MouseInteraction", UU[UU.Scroll = 3] = "Scroll", UU[UU.ViewportResize = 4] = "ViewportResize", UU[UU.Input = 5] = "Input", UU[UU.TouchMove = 6] = "TouchMove", UU[UU.MediaInteraction = 7] = "MediaInteraction", UU[UU.StyleSheetRule = 8] = "StyleSheetRule", UU[UU.CanvasMutation = 9] = "CanvasMutation", UU[UU.Font = 10] = "Font", UU[UU.Log = 11] = "Log", UU[UU.Drag = 12] = "Drag", UU[UU.StyleDeclaration = 13] = "StyleDeclaration", UU[UU.Selection = 14] = "Selection", UU[UU.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", UU[UU.CustomElement = 16] = "CustomElement", UU))(Jp || {}),
      Sp = (UU => (UU[UU.MouseUp = 0] = "MouseUp", UU[UU.MouseDown = 1] = "MouseDown", UU[UU.Click = 2] = "Click", UU[UU.ContextMenu = 3] = "ContextMenu", UU[UU.DblClick = 4] = "DblClick", UU[UU.Focus = 5] = "Focus", UU[UU.Blur = 6] = "Blur", UU[UU.TouchStart = 7] = "TouchStart", UU[UU.TouchMove_Departed = 8] = "TouchMove_Departed", UU[UU.TouchEnd = 9] = "TouchEnd", UU[UU.TouchCancel = 10] = "TouchCancel", UU))(Sp || {}),
      Zp = (UU => (UU[UU.Mouse = 0] = "Mouse", UU[UU.Pen = 1] = "Pen", UU[UU.Touch = 2] = "Touch", UU))(Zp || {}),
      jp = (UU => (UU[UU["2D"] = 0] = "2D", UU[UU.WebGL = 1] = "WebGL", UU[UU.WebGL2 = 2] = "WebGL2", UU))(jp || {}),
      Qp = (UU => (UU[UU.Play = 0] = "Play", UU[UU.Pause = 1] = "Pause", UU[UU.Seeked = 2] = "Seeked", UU[UU.VolumeChange = 3] = "VolumeChange", UU[UU.RateChange = 4] = "RateChange", UU))(Qp || {}),
      rp = (UU => (UU.Start = "start", UU.Pause = "pause", UU.Resume = "resume", UU.Resize = "resize", UU.Finish = "finish", UU.FullsnapshotRebuilded = "fullsnapshot-rebuilded", UU.LoadStylesheetStart = "load-stylesheet-start", UU.LoadStylesheetEnd = "load-stylesheet-end", UU.SkipStart = "skip-start", UU.SkipEnd = "skip-end", UU.MouseInteraction = "mouse-interaction", UU.EventCast = "event-cast", UU.CustomEvent = "custom-event", UU.Flush = "flush", UU.StateChange = "state-change", UU.PlayBack = "play-back", UU.Destroy = "destroy", UU))(rp || {}),
      Ip = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(Ip || {});
    const kp = (UU, uU) => `${UU}@${uU}`;
    class Bp {
      constructor() {
        gU(this, "frozen", !1), gU(this, "locked", !1), gU(this, "texts", []), gU(this, "attributes", []), gU(this, "attributeMap", new WeakMap), gU(this, "removes", []), gU(this, "mapRemoves", []), gU(this, "movedMap", {}), gU(this, "addedSet", new Set), gU(this, "movedSet", new Set), gU(this, "droppedSet", new Set), gU(this, "removesSubTreeCache", new Set), gU(this, "mutationCb"), gU(this, "blockClass"), gU(this, "blockSelector"), gU(this, "maskTextClass"), gU(this, "maskTextSelector"), gU(this, "inlineStylesheet"), gU(this, "maskInputOptions"), gU(this, "maskTextFn"), gU(this, "maskInputFn"), gU(this, "keepIframeSrcFn"), gU(this, "recordCanvas"), gU(this, "inlineImages"), gU(this, "slimDOMOptions"), gU(this, "dataURLOptions"), gU(this, "doc"), gU(this, "mirror"), gU(this, "iframeManager"), gU(this, "stylesheetManager"), gU(this, "shadowDomManager"), gU(this, "canvasManager"), gU(this, "processedNodeManager"), gU(this, "unattachedDoc"), gU(this, "processMutations", (UU => {
          UU.forEach(this.processMutation), this.emit()
        })), gU(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const UU = [],
            uU = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const oU of this.movedSet) {
            const UU = Vg.parentNode(oU);
            this.removesSubTreeCache.has(UU) && !this.movedSet.has(UU) || this.addedSet.add(oU)
          }
          let FU = null,
            tU = null,
            aU = -1,
            gU = null,
            pU = !1;
          const nU = new Set,
            NU = this.addedSet.values();
          let dU = NU.next();
          for (; this.addedSet.size;) {
            if (null !== FU && this.addedSet.has(Vg.previousSibling(FU))) gU = FU, FU = Vg.previousSibling(FU);
            else {
              for (this.addedSet.has(dU.value) || (dU = NU.next()), FU = dU.value; tU = Vg.parentNode(FU), this.addedSet.has(tU);) FU = tU;
              if (nU.has(tU)) tU = null;
              else if (tU) {
                if (cp(tU) ? (pU = Xp(this.droppedSet, tU) || this.removesSubTreeCache.has(tU), pU && Xp(this.movedSet, FU) && (pU = !1)) : pU = !0, this.addedSet.has(Vg.lastChild(tU))) FU = Vg.lastChild(tU), gU = null;
                else
                  for (; gU = Vg.nextSibling(FU), this.addedSet.has(gU);) FU = gU;
                if (aU = iU(tU) ? this.mirror.getId(hp(FU)) : this.mirror.getId(tU), -1 === aU && tU.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const UU = Vg.host(tU);
                  aU = this.mirror.getId(UU)
                }
              }
            }
            if (this.addedSet.delete(FU), !tU || -1 === aU) {
              nU.add(FU);
              continue
            }
            if (pU) {
              this.droppedSet.add(FU);
              continue
            }
            let AU = !1;
            if (FU.nodeType === Node.TEXT_NODE) {
              const UU = tU.tagName;
              if ("TEXTAREA" === UU) continue;
              "STYLE" === UU && uU.has(aU) && (AU = !0)
            }
            let oU = gU ? this.mirror.getId(gU) : null;
            for (; - 2 === oU;) gU = gU && Vg.nextSibling(gU), oU = gU && this.mirror.getId(gU);
            if (-1 === oU) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", gU), FU = null;
              continue
            }
            const WU = Nu(FU, {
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
              onSerialize: UU => {
                bp(UU, this.mirror) && this.iframeManager.addIframe(UU), qp(UU, this.mirror) && this.stylesheetManager.trackLinkElement(UU), vp(FU) && this.shadowDomManager.addShadowRoot(Vg.shadowRoot(FU), this.doc)
              },
              onIframeLoad: (UU, uU) => {
                this.iframeManager.attachIframe(UU, uU), this.shadowDomManager.observeAttachShadow(UU)
              },
              onStylesheetLoad: (UU, uU) => {
                this.stylesheetManager.attachLinkElement(UU, uU)
              },
              cssCaptured: AU
            });
            WU && (UU.push({
              parentId: aU,
              nextId: oU,
              node: WU
            }), uU.add(WU.id))
          }
          const AU = {
            texts: this.texts.map((UU => {
              const uU = UU.node,
                FU = Vg.parentNode(uU);
              return FU && "TEXTAREA" === FU.tagName && this.genTextAreaValueMutation(FU), {
                id: this.mirror.getId(uU),
                value: UU.value
              }
            })).filter((UU => !uU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
            attributes: this.attributes.map((UU => {
              const {
                attributes: uU
              } = UU;
              if ("string" === typeof uU.style) {
                const FU = JSON.stringify(UU.styleDiff),
                  tU = JSON.stringify(UU._unchangedStyles);
                FU.length < uU.style.length && (FU + tU).split("var(").length === uU.style.split("var(").length && (uU.style = UU.styleDiff)
              }
              return {
                id: this.mirror.getId(UU.node),
                attributes: uU
              }
            })).filter((UU => !uU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
            removes: this.removes,
            adds: UU
          };
          (AU.texts.length || AU.attributes.length || AU.removes.length || AU.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(AU))
        })), gU(this, "genTextAreaValueMutation", (UU => {
          let uU = this.attributeMap.get(UU);
          uU || (uU = {
            node: UU,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(uU), this.attributeMap.set(UU, uU));
          const FU = Array.from(Vg.childNodes(UU), (UU => Vg.textContent(UU) || "")).join("");
          uU.attributes.value = yU({
            element: UU,
            maskInputOptions: this.maskInputOptions,
            tagName: UU.tagName,
            type: JU(UU),
            value: FU,
            maskInputFn: this.maskInputFn
          })
        })), gU(this, "processMutation", (UU => {
          if (!op(UU.target, this.mirror, this.slimDOMOptions)) switch (UU.type) {
            case "characterData": {
              const uU = Vg.textContent(UU.target);
              dp(UU.target, this.blockClass, this.blockSelector, !1) || uU === UU.oldValue || this.texts.push({
                value: au(UU.target, this.maskTextClass, this.maskTextSelector, !0) && uU ? this.maskTextFn ? this.maskTextFn(uU, Np(UU.target)) : uU.replace(/[\S]/g, "*") : uU,
                node: UU.target
              });
              break
            }
            case "attributes": {
              const FU = UU.target,
                tU = cU(FU.tagName);
              let aU = UU.attributeName,
                gU = UU.target.getAttribute(aU);
              if ("value" === aU) {
                const UU = JU(FU);
                gU = yU({
                  element: FU,
                  maskInputOptions: this.maskInputOptions,
                  tagName: FU.tagName,
                  type: UU,
                  value: gU,
                  maskInputFn: this.maskInputFn
                })
              }
              if (dp(UU.target, this.blockClass, this.blockSelector, !1) || gU === UU.oldValue) return;
              let pU = this.attributeMap.get(UU.target);
              if ("iframe" === tU && "src" === aU && !this.keepIframeSrcFn(gU)) {
                if (FU.contentDocument) return;
                aU = "rr_src"
              }
              if (pU || (pU = {
                  node: UU.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(pU), this.attributeMap.set(UU.target, pU)), "type" === aU && "input" === tU && "password" === (UU.oldValue || "").toLowerCase() && FU.setAttribute("data-rr-is-password", "true"), !Fu(tU, aU))
                if (pU.attributes[aU] = uu(this.doc, tU, cU(aU), gU), "style" === aU) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (uU) {
                    this.unattachedDoc = this.doc
                  }
                  const tU = this.unattachedDoc.createElement("span");
                  UU.oldValue && tU.setAttribute("style", UU.oldValue);
                  for (const UU of Array.from(FU.style)) {
                    const uU = FU.style.getPropertyValue(UU),
                      aU = FU.style.getPropertyPriority(UU);
                    uU !== tU.style.getPropertyValue(UU) || aU !== tU.style.getPropertyPriority(UU) ? pU.styleDiff[UU] = "" === aU ? uU : [uU, aU] : pU._unchangedStyles[UU] = [uU, aU]
                  }
                  for (const UU of Array.from(tU.style)) "" === FU.style.getPropertyValue(UU) && (pU.styleDiff[UU] = !1)
                } else "open" === aU && "DIALOG" === FU.tagName && (FU.matches("dialog:modal") ? pU.attributes.rr_open_mode = "modal" : pU.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (dp(UU.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === UU.target.tagName) return void this.genTextAreaValueMutation(UU.target);
              UU.addedNodes.forEach((uU => this.genAdds(uU, UU.target))), UU.removedNodes.forEach((uU => {
                const FU = this.mirror.getId(uU),
                  tU = iU(UU.target) ? this.mirror.getId(Vg.host(UU.target)) : this.mirror.getId(UU.target);
                dp(UU.target, this.blockClass, this.blockSelector, !1) || op(uU, this.mirror, this.slimDOMOptions) || !Ap(uU, this.mirror) || (this.addedSet.has(uU) ? (Mp(this.addedSet, uU), this.droppedSet.add(uU)) : this.addedSet.has(UU.target) && -1 === FU || Wp(UU.target, this.mirror) || (this.movedSet.has(uU) && this.movedMap[kp(FU, tU)] ? Mp(this.movedSet, uU) : (this.removes.push({
                  parentId: tU,
                  id: FU,
                  isShadow: !(!iU(UU.target) || !sU(UU.target)) || void 0
                }), function(UU, uU) {
                  const FU = [UU];
                  for (; FU.length;) {
                    const UU = FU.pop();
                    uU.has(UU) || (uU.add(UU), Vg.childNodes(UU).forEach((UU => FU.push(UU))))
                  }
                }(uU, this.removesSubTreeCache))), this.mapRemoves.push(uU))
              }))
          }
        })), gU(this, "genAdds", ((UU, uU) => {
          if (!this.processedNodeManager.inOtherBuffer(UU, this) && !this.addedSet.has(UU) && !this.movedSet.has(UU)) {
            if (this.mirror.hasNode(UU)) {
              if (op(UU, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(UU);
              let FU = null;
              uU && this.mirror.hasNode(uU) && (FU = this.mirror.getId(uU)), FU && -1 !== FU && (this.movedMap[kp(this.mirror.getId(UU), FU)] = !0)
            } else this.addedSet.add(UU), this.droppedSet.delete(UU);
            dp(UU, this.blockClass, this.blockSelector, !1) || (Vg.childNodes(UU).forEach((UU => this.genAdds(UU))), vp(UU) && Vg.childNodes(Vg.shadowRoot(UU)).forEach((uU => {
              this.processedNodeManager.add(uU, this), this.genAdds(uU, UU)
            })))
          }
        }))
      }
      init(UU) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((uU => {
          this[uU] = UU[uU]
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

    function Mp(UU, uU) {
      UU.delete(uU), Vg.childNodes(uU).forEach((uU => Mp(UU, uU)))
    }

    function Xp(UU, uU) {
      return 0 !== UU.size && Rp(UU, uU)
    }

    function Rp(UU, uU) {
      if (UU.has(uU)) return !0;
      const FU = Vg.parentNode(uU);
      return !!FU && Rp(UU, FU)
    }
    let fp;
    const lp = UU => {
        if (!fp) return UU;
        return function() {
          try {
            return UU(...arguments)
          } catch (uU) {
            if (fp && !0 === fp(uU)) return;
            throw uU
          }
        }
      },
      Op = [];

    function Tp(UU) {
      try {
        if ("composedPath" in UU) {
          const uU = UU.composedPath();
          if (uU.length) return uU[0]
        } else if ("path" in UU && UU.path.length) return UU.path[0]
      } catch {}
      return UU && UU.target
    }

    function Hp(UU, uU) {
      const FU = new Bp;
      Op.push(FU), FU.init(UU);
      const [tU, aU] = mg(), gU = new tU(lp(FU.processMutations.bind(FU)));
      return gU.observe(uU, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [gU, aU]
    }

    function mp(UU) {
      let {
        mouseInteractionCb: uU,
        doc: FU,
        mirror: tU,
        blockClass: aU,
        blockSelector: gU,
        sampling: pU
      } = UU;
      if (!1 === pU.mouseInteraction) return () => {};
      const nU = !0 === pU.mouseInteraction || void 0 === pU.mouseInteraction ? {} : pU.mouseInteraction,
        NU = [];
      let dU = null;
      return Object.keys(Sp).filter((UU => Number.isNaN(Number(UU)) && !UU.endsWith("_Departed") && !1 !== nU[UU])).forEach((UU => {
        let pU = cU(UU);
        const nU = (UU => FU => {
          const pU = Tp(FU);
          if (dp(pU, aU, gU, !0)) return;
          let nU = null,
            NU = UU;
          if ("pointerType" in FU) {
            switch (FU.pointerType) {
              case "mouse":
                nU = Zp.Mouse;
                break;
              case "touch":
                nU = Zp.Touch;
                break;
              case "pen":
                nU = Zp.Pen
            }
            nU === Zp.Touch ? Sp[UU] === Sp.MouseDown ? NU = "TouchStart" : Sp[UU] === Sp.MouseUp && (NU = "TouchEnd") : Zp.Pen
          } else Kp(FU) && (nU = Zp.Touch);
          null !== nU ? (dU = nU, (NU.startsWith("Touch") && nU === Zp.Touch || NU.startsWith("Mouse") && nU === Zp.Mouse) && (nU = null)) : Sp[UU] === Sp.Click && (nU = dU, dU = null);
          const AU = Kp(FU) ? FU.changedTouches[0] : FU;
          if (!AU) return;
          const oU = tU.getId(pU),
            {
              clientX: WU,
              clientY: KU
            } = AU;
          lp(uU)({
            type: Sp[NU],
            id: oU,
            x: WU,
            y: KU,
            ...null !== nU && {
              pointerType: nU
            }
          })
        })(UU);
        if (window.PointerEvent) switch (Sp[UU]) {
          case Sp.MouseDown:
          case Sp.MouseUp:
            pU = pU.replace("mouse", "pointer");
            break;
          case Sp.TouchStart:
          case Sp.TouchEnd:
            return
        }
        NU.push(Dg(pU, nU, FU))
      })), lp((() => {
        NU.forEach((UU => UU()))
      }))
    }

    function wp(UU) {
      let {
        scrollCb: uU,
        doc: FU,
        mirror: tU,
        blockClass: aU,
        blockSelector: gU,
        sampling: pU
      } = UU;
      const nU = lp(tp(lp((UU => {
        const pU = Tp(UU);
        if (!pU || dp(pU, aU, gU, !0)) return;
        const nU = tU.getId(pU);
        if (pU === FU && FU.defaultView) {
          const UU = gp(FU.defaultView);
          uU({
            id: nU,
            x: UU.left,
            y: UU.top
          })
        } else uU({
          id: nU,
          x: pU.scrollLeft,
          y: pU.scrollTop
        })
      })), pU.scroll || 100));
      return Dg("scroll", nU, FU)
    }
    const Yp = ["INPUT", "TEXTAREA", "SELECT"],
      Vp = new WeakMap;

    function Dp(UU) {
      return function UU(uU, FU) {
        if (tn("CSSGroupingRule") && uU.parentRule instanceof CSSGroupingRule || tn("CSSMediaRule") && uU.parentRule instanceof CSSMediaRule || tn("CSSSupportsRule") && uU.parentRule instanceof CSSSupportsRule || tn("CSSConditionRule") && uU.parentRule instanceof CSSConditionRule) {
          const tU = Array.from(uU.parentRule.cssRules).indexOf(uU);
          return FU.unshift(tU), UU(uU.parentRule, FU)
        }
        if (uU.parentStyleSheet) {
          const UU = Array.from(uU.parentStyleSheet.cssRules).indexOf(uU);
          FU.unshift(UU)
        }
        return FU
      }(UU, [])
    }

    function Un(UU, uU, FU) {
      let tU, aU;
      return UU ? (UU.ownerNode ? tU = uU.getId(UU.ownerNode) : aU = FU.getId(UU), {
        styleId: aU,
        id: tU
      }) : {}
    }

    function un(UU, uU) {
      let {
        mirror: FU,
        stylesheetManager: tU
      } = UU;
      var aU, gU, pU;
      let nU = null;
      nU = "#document" === uU.nodeName ? FU.getId(uU) : FU.getId(Vg.host(uU));
      const NU = "#document" === uU.nodeName ? null == (aU = uU.defaultView) ? void 0 : aU.Document : null == (pU = null == (gU = uU.ownerDocument) ? void 0 : gU.defaultView) ? void 0 : pU.ShadowRoot,
        dU = (null == NU ? void 0 : NU.prototype) ? Object.getOwnPropertyDescriptor(null == NU ? void 0 : NU.prototype, "adoptedStyleSheets") : void 0;
      return null !== nU && -1 !== nU && NU && dU ? (Object.defineProperty(uU, "adoptedStyleSheets", {
        configurable: dU.configurable,
        enumerable: dU.enumerable,
        get() {
          var UU;
          return null == (UU = dU.get) ? void 0 : UU.call(this)
        },
        set(UU) {
          var uU;
          const FU = null == (uU = dU.set) ? void 0 : uU.call(this, UU);
          if (null !== nU && -1 !== nU) try {
            tU.adoptStyleSheets(UU, nU)
          } catch (aU) {}
          return FU
        }
      }), lp((() => {
        Object.defineProperty(uU, "adoptedStyleSheets", {
          configurable: dU.configurable,
          enumerable: dU.enumerable,
          get: dU.get,
          set: dU.set
        })
      }))) : () => {}
    }

    function Fn(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FU = UU.doc.defaultView;
      if (!FU) return () => {};
      let tU;
      ! function(UU, uU) {
        const {
          mutationCb: FU,
          mousemoveCb: tU,
          mouseInteractionCb: aU,
          scrollCb: gU,
          viewportResizeCb: pU,
          inputCb: nU,
          mediaInteractionCb: NU,
          styleSheetRuleCb: dU,
          styleDeclarationCb: AU,
          canvasMutationCb: oU,
          fontCb: WU,
          selectionCb: KU,
          customElementCb: xU
        } = UU;
        UU.mutationCb = function() {
          uU.mutation && uU.mutation(...arguments), FU(...arguments)
        }, UU.mousemoveCb = function() {
          uU.mousemove && uU.mousemove(...arguments), tU(...arguments)
        }, UU.mouseInteractionCb = function() {
          uU.mouseInteraction && uU.mouseInteraction(...arguments), aU(...arguments)
        }, UU.scrollCb = function() {
          uU.scroll && uU.scroll(...arguments), gU(...arguments)
        }, UU.viewportResizeCb = function() {
          uU.viewportResize && uU.viewportResize(...arguments), pU(...arguments)
        }, UU.inputCb = function() {
          uU.input && uU.input(...arguments), nU(...arguments)
        }, UU.mediaInteractionCb = function() {
          uU.mediaInteaction && uU.mediaInteaction(...arguments), NU(...arguments)
        }, UU.styleSheetRuleCb = function() {
          uU.styleSheetRule && uU.styleSheetRule(...arguments), dU(...arguments)
        }, UU.styleDeclarationCb = function() {
          uU.styleDeclaration && uU.styleDeclaration(...arguments), AU(...arguments)
        }, UU.canvasMutationCb = function() {
          uU.canvasMutation && uU.canvasMutation(...arguments), oU(...arguments)
        }, UU.fontCb = function() {
          uU.font && uU.font(...arguments), WU(...arguments)
        }, UU.selectionCb = function() {
          uU.selection && uU.selection(...arguments), KU(...arguments)
        }, UU.customElementCb = function() {
          uU.customElement && uU.customElement(...arguments), xU(...arguments)
        }
      }(UU, uU);
      let aU = () => {};
      UU.recordDOM && ([tU, aU] = Hp(UU, UU.doc));
      const gU = function(UU) {
          let {
            mousemoveCb: uU,
            sampling: FU,
            doc: tU,
            mirror: aU
          } = UU;
          if (!1 === FU.mousemove) return () => {};
          const gU = "number" === typeof FU.mousemove ? FU.mousemove : 50,
            pU = "number" === typeof FU.mousemoveCallback ? FU.mousemoveCallback : 500;
          let nU, NU = [];
          const dU = tp(lp((UU => {
              const FU = Date.now() - nU;
              uU(NU.map((UU => (UU.timeOffset -= FU, UU))), UU), NU = [], nU = null
            })), pU),
            AU = lp(tp(lp((UU => {
              const uU = Tp(UU),
                {
                  clientX: FU,
                  clientY: tU
                } = Kp(UU) ? UU.changedTouches[0] : UU;
              nU || (nU = wg()), NU.push({
                x: FU,
                y: tU,
                id: aU.getId(uU),
                timeOffset: wg() - nU
              }), dU("undefined" !== typeof DragEvent && UU instanceof DragEvent ? Jp.Drag : UU instanceof MouseEvent ? Jp.MouseMove : Jp.TouchMove)
            })), gU, {
              trailing: !1
            })),
            oU = [Dg("mousemove", AU, tU), Dg("touchmove", AU, tU), Dg("drag", AU, tU)];
          return lp((() => {
            oU.forEach((UU => UU()))
          }))
        }(UU),
        pU = mp(UU),
        nU = wp(UU),
        NU = function(UU, uU) {
          let {
            viewportResizeCb: FU
          } = UU, {
            win: tU
          } = uU, aU = -1, gU = -1;
          return Dg("resize", lp(tp(lp((() => {
            const UU = pp(),
              uU = np();
            aU === UU && gU === uU || (FU({
              width: Number(uU),
              height: Number(UU)
            }), aU = UU, gU = uU)
          })), 200)), tU)
        }(UU, {
          win: FU
        }),
        dU = function(UU) {
          let {
            inputCb: uU,
            doc: FU,
            mirror: tU,
            blockClass: aU,
            blockSelector: gU,
            ignoreClass: pU,
            ignoreSelector: nU,
            maskInputOptions: NU,
            maskInputFn: dU,
            sampling: AU,
            userTriggeredOnInput: oU
          } = UU;

          function WU(UU) {
            let uU = Tp(UU);
            const tU = UU.isTrusted,
              AU = uU && uU.tagName;
            if (uU && "OPTION" === AU && (uU = Vg.parentElement(uU)), !uU || !AU || Yp.indexOf(AU) < 0 || dp(uU, aU, gU, !0)) return;
            if (uU.classList.contains(pU) || nU && uU.matches(nU)) return;
            let WU = uU.value,
              xU = !1;
            const LU = JU(uU) || "";
            "radio" === LU || "checkbox" === LU ? xU = uU.checked : (NU[AU.toLowerCase()] || NU[LU]) && (WU = yU({
              element: uU,
              maskInputOptions: NU,
              tagName: AU,
              type: LU,
              value: WU,
              maskInputFn: dU
            })), KU(uU, oU ? {
              text: WU,
              isChecked: xU,
              userTriggered: tU
            } : {
              text: WU,
              isChecked: xU
            });
            const eU = uU.name;
            "radio" === LU && eU && xU && FU.querySelectorAll(`input[type="radio"][name="${eU}"]`).forEach((UU => {
              if (UU !== uU) {
                const uU = UU.value;
                KU(UU, oU ? {
                  text: uU,
                  isChecked: !xU,
                  userTriggered: !1
                } : {
                  text: uU,
                  isChecked: !xU
                })
              }
            }))
          }

          function KU(UU, FU) {
            const aU = Vp.get(UU);
            if (!aU || aU.text !== FU.text || aU.isChecked !== FU.isChecked) {
              Vp.set(UU, FU);
              const aU = tU.getId(UU);
              lp(uU)({
                ...FU,
                id: aU
              })
            }
          }
          const xU = ("last" === AU.input ? ["change"] : ["input", "change"]).map((UU => Dg(UU, lp(WU), FU))),
            LU = FU.defaultView;
          if (!LU) return () => {
            xU.forEach((UU => UU()))
          };
          const eU = LU.Object.getOwnPropertyDescriptor(LU.HTMLInputElement.prototype, "value"),
            bU = [
              [LU.HTMLInputElement.prototype, "value"],
              [LU.HTMLInputElement.prototype, "checked"],
              [LU.HTMLSelectElement.prototype, "value"],
              [LU.HTMLTextAreaElement.prototype, "value"],
              [LU.HTMLSelectElement.prototype, "selectedIndex"],
              [LU.HTMLOptionElement.prototype, "selected"]
            ];
          return eU && eU.set && xU.push(...bU.map((UU => ap(UU[0], UU[1], {
            set() {
              lp(WU)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, LU)))), lp((() => {
            xU.forEach((UU => UU()))
          }))
        }(UU),
        AU = function(UU) {
          let {
            mediaInteractionCb: uU,
            blockClass: FU,
            blockSelector: tU,
            mirror: aU,
            sampling: gU,
            doc: pU
          } = UU;
          const nU = lp((UU => tp(lp((gU => {
              const pU = Tp(gU);
              if (!pU || dp(pU, FU, tU, !0)) return;
              const {
                currentTime: nU,
                volume: NU,
                muted: dU,
                playbackRate: AU,
                loop: oU
              } = pU;
              uU({
                type: UU,
                id: aU.getId(pU),
                currentTime: nU,
                volume: NU,
                muted: dU,
                playbackRate: AU,
                loop: oU
              })
            })), gU.media || 500))),
            NU = [Dg("play", nU(Qp.Play), pU), Dg("pause", nU(Qp.Pause), pU), Dg("seeked", nU(Qp.Seeked), pU), Dg("volumechange", nU(Qp.VolumeChange), pU), Dg("ratechange", nU(Qp.RateChange), pU)];
          return lp((() => {
            NU.forEach((UU => UU()))
          }))
        }(UU);
      let oU = () => {},
        WU = () => {},
        KU = () => {},
        xU = () => {};
      UU.recordDOM && (oU = function(UU, uU) {
        let {
          styleSheetRuleCb: FU,
          mirror: tU,
          stylesheetManager: aU
        } = UU, {
          win: gU
        } = uU;
        if (!gU.CSSStyleSheet || !gU.CSSStyleSheet.prototype) return () => {};
        const pU = gU.CSSStyleSheet.prototype.insertRule;
        gU.CSSStyleSheet.prototype.insertRule = new Proxy(pU, {
          apply: lp(((UU, uU, gU) => {
            const [pU, nU] = gU, {
              id: NU,
              styleId: dU
            } = Un(uU, tU, aU.styleMirror);
            return (NU && -1 !== NU || dU && -1 !== dU) && FU({
              id: NU,
              styleId: dU,
              adds: [{
                rule: pU,
                index: nU
              }]
            }), UU.apply(uU, gU)
          }))
        }), gU.CSSStyleSheet.prototype.addRule = function(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const tU = `${UU} { ${uU} }`;
          return gU.CSSStyleSheet.prototype.insertRule.apply(this, [tU, FU])
        };
        const nU = gU.CSSStyleSheet.prototype.deleteRule;
        let NU, dU;
        gU.CSSStyleSheet.prototype.deleteRule = new Proxy(nU, {
          apply: lp(((UU, uU, gU) => {
            const [pU] = gU, {
              id: nU,
              styleId: NU
            } = Un(uU, tU, aU.styleMirror);
            return (nU && -1 !== nU || NU && -1 !== NU) && FU({
              id: nU,
              styleId: NU,
              removes: [{
                index: pU
              }]
            }), UU.apply(uU, gU)
          }))
        }), gU.CSSStyleSheet.prototype.removeRule = function(UU) {
          return gU.CSSStyleSheet.prototype.deleteRule.apply(this, [UU])
        }, gU.CSSStyleSheet.prototype.replace && (NU = gU.CSSStyleSheet.prototype.replace, gU.CSSStyleSheet.prototype.replace = new Proxy(NU, {
          apply: lp(((UU, uU, gU) => {
            const [pU] = gU, {
              id: nU,
              styleId: NU
            } = Un(uU, tU, aU.styleMirror);
            return (nU && -1 !== nU || NU && -1 !== NU) && FU({
              id: nU,
              styleId: NU,
              replace: pU
            }), UU.apply(uU, gU)
          }))
        })), gU.CSSStyleSheet.prototype.replaceSync && (dU = gU.CSSStyleSheet.prototype.replaceSync, gU.CSSStyleSheet.prototype.replaceSync = new Proxy(dU, {
          apply: lp(((UU, uU, gU) => {
            const [pU] = gU, {
              id: nU,
              styleId: NU
            } = Un(uU, tU, aU.styleMirror);
            return (nU && -1 !== nU || NU && -1 !== NU) && FU({
              id: nU,
              styleId: NU,
              replaceSync: pU
            }), UU.apply(uU, gU)
          }))
        }));
        const AU = {};
        an("CSSGroupingRule") ? AU.CSSGroupingRule = gU.CSSGroupingRule : (an("CSSMediaRule") && (AU.CSSMediaRule = gU.CSSMediaRule), an("CSSConditionRule") && (AU.CSSConditionRule = gU.CSSConditionRule), an("CSSSupportsRule") && (AU.CSSSupportsRule = gU.CSSSupportsRule));
        const oU = {};
        return Object.entries(AU).forEach((UU => {
          let [uU, gU] = UU;
          oU[uU] = {
            insertRule: gU.prototype.insertRule,
            deleteRule: gU.prototype.deleteRule
          }, gU.prototype.insertRule = new Proxy(oU[uU].insertRule, {
            apply: lp(((UU, uU, gU) => {
              const [pU, nU] = gU, {
                id: NU,
                styleId: dU
              } = Un(uU.parentStyleSheet, tU, aU.styleMirror);
              return (NU && -1 !== NU || dU && -1 !== dU) && FU({
                id: NU,
                styleId: dU,
                adds: [{
                  rule: pU,
                  index: [...Dp(uU), nU || 0]
                }]
              }), UU.apply(uU, gU)
            }))
          }), gU.prototype.deleteRule = new Proxy(oU[uU].deleteRule, {
            apply: lp(((UU, uU, gU) => {
              const [pU] = gU, {
                id: nU,
                styleId: NU
              } = Un(uU.parentStyleSheet, tU, aU.styleMirror);
              return (nU && -1 !== nU || NU && -1 !== NU) && FU({
                id: nU,
                styleId: NU,
                removes: [{
                  index: [...Dp(uU), pU]
                }]
              }), UU.apply(uU, gU)
            }))
          })
        })), lp((() => {
          gU.CSSStyleSheet.prototype.insertRule = pU, gU.CSSStyleSheet.prototype.deleteRule = nU, NU && (gU.CSSStyleSheet.prototype.replace = NU), dU && (gU.CSSStyleSheet.prototype.replaceSync = dU), Object.entries(AU).forEach((UU => {
            let [uU, FU] = UU;
            FU.prototype.insertRule = oU[uU].insertRule, FU.prototype.deleteRule = oU[uU].deleteRule
          }))
        }))
      }(UU, {
        win: FU
      }), WU = un(UU, UU.doc), KU = function(UU, uU) {
        let {
          styleDeclarationCb: FU,
          mirror: tU,
          ignoreCSSAttributes: aU,
          stylesheetManager: gU
        } = UU, {
          win: pU
        } = uU;
        const nU = pU.CSSStyleDeclaration.prototype.setProperty;
        pU.CSSStyleDeclaration.prototype.setProperty = new Proxy(nU, {
          apply: lp(((UU, uU, pU) => {
            var NU;
            const [dU, AU, oU] = pU;
            if (aU.has(dU)) return nU.apply(uU, [dU, AU, oU]);
            const {
              id: WU,
              styleId: KU
            } = Un(null == (NU = uU.parentRule) ? void 0 : NU.parentStyleSheet, tU, gU.styleMirror);
            return (WU && -1 !== WU || KU && -1 !== KU) && FU({
              id: WU,
              styleId: KU,
              set: {
                property: dU,
                value: AU,
                priority: oU
              },
              index: Dp(uU.parentRule)
            }), UU.apply(uU, pU)
          }))
        });
        const NU = pU.CSSStyleDeclaration.prototype.removeProperty;
        return pU.CSSStyleDeclaration.prototype.removeProperty = new Proxy(NU, {
          apply: lp(((UU, uU, pU) => {
            var nU;
            const [dU] = pU;
            if (aU.has(dU)) return NU.apply(uU, [dU]);
            const {
              id: AU,
              styleId: oU
            } = Un(null == (nU = uU.parentRule) ? void 0 : nU.parentStyleSheet, tU, gU.styleMirror);
            return (AU && -1 !== AU || oU && -1 !== oU) && FU({
              id: AU,
              styleId: oU,
              remove: {
                property: dU
              },
              index: Dp(uU.parentRule)
            }), UU.apply(uU, pU)
          }))
        }), lp((() => {
          pU.CSSStyleDeclaration.prototype.setProperty = nU, pU.CSSStyleDeclaration.prototype.removeProperty = NU
        }))
      }(UU, {
        win: FU
      }), UU.collectFonts && (xU = function(UU) {
        let {
          fontCb: uU,
          doc: FU
        } = UU;
        const tU = FU.defaultView;
        if (!tU) return () => {};
        const aU = [],
          gU = new WeakMap,
          pU = tU.FontFace;
        tU.FontFace = function(UU, uU, FU) {
          const tU = new pU(UU, uU, FU);
          return gU.set(tU, {
            family: UU,
            buffer: "string" !== typeof uU,
            descriptors: FU,
            fontSource: "string" === typeof uU ? uU : JSON.stringify(Array.from(new Uint8Array(uU)))
          }), tU
        };
        const nU = Yg(FU.fonts, "add", (function(UU) {
          return function(FU) {
            return setTimeout(lp((() => {
              const UU = gU.get(FU);
              UU && (uU(UU), gU.delete(FU))
            })), 0), UU.apply(this, [FU])
          }
        }));
        return aU.push((() => {
          tU.FontFace = pU
        })), aU.push(nU), lp((() => {
          aU.forEach((UU => UU()))
        }))
      }(UU)));
      const LU = function(UU) {
          const {
            doc: uU,
            mirror: FU,
            blockClass: tU,
            blockSelector: aU,
            selectionCb: gU
          } = UU;
          let pU = !0;
          const nU = lp((() => {
            const UU = uU.getSelection();
            if (!UU || pU && (null == UU ? void 0 : UU.isCollapsed)) return;
            pU = UU.isCollapsed || !1;
            const nU = [],
              NU = UU.rangeCount || 0;
            for (let uU = 0; uU < NU; uU++) {
              const gU = UU.getRangeAt(uU),
                {
                  startContainer: pU,
                  startOffset: NU,
                  endContainer: dU,
                  endOffset: AU
                } = gU;
              dp(pU, tU, aU, !0) || dp(dU, tU, aU, !0) || nU.push({
                start: FU.getId(pU),
                startOffset: NU,
                end: FU.getId(dU),
                endOffset: AU
              })
            }
            gU({
              Ie: nU
            })
          }));
          return nU(), Dg("selectionchange", nU)
        }(UU),
        eU = function(UU) {
          let {
            doc: uU,
            customElementCb: FU
          } = UU;
          const tU = uU.defaultView;
          return tU && tU.customElements ? Yg(tU.customElements, "define", (function(UU) {
            return function(uU, tU, aU) {
              try {
                FU({
                  define: {
                    name: uU
                  }
                })
              } catch (gU) {
                console.warn(`Custom element callback failed for ${uU}`)
              }
              return UU.apply(this, [uU, tU, aU])
            }
          })) : () => {}
        }(UU),
        bU = [];
      for (const qU of UU.plugins) bU.push(qU.observer(qU.callback, FU, qU.options));
      return lp((() => {
        Op.forEach((UU => UU.reset())), null == tU || tU.disconnect(), aU(), gU(), pU(), nU(), NU(), dU(), AU(), oU(), WU(), KU(), xU(), LU(), eU(), bU.forEach((UU => UU()))
      }))
    }

    function tn(UU) {
      return "undefined" !== typeof window[UU]
    }

    function an(UU) {
      return Boolean("undefined" !== typeof window[UU] && window[UU].prototype && "insertRule" in window[UU].prototype && "deleteRule" in window[UU].prototype)
    }
    class gn {
      constructor(UU) {
        gU(this, "iframeIdToRemoteIdMap", new WeakMap), gU(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = UU
      }
      getId(UU, uU, FU, tU) {
        const aU = FU || this.getIdToRemoteIdMap(UU),
          gU = tU || this.getRemoteIdToIdMap(UU);
        let pU = aU.get(uU);
        return pU || (pU = this.generateIdFn(), aU.set(uU, pU), gU.set(pU, uU)), pU
      }
      getIds(UU, uU) {
        const FU = this.getIdToRemoteIdMap(UU),
          tU = this.getRemoteIdToIdMap(UU);
        return uU.map((uU => this.getId(UU, uU, FU, tU)))
      }
      getRemoteId(UU, uU, FU) {
        const tU = FU || this.getRemoteIdToIdMap(UU);
        if ("number" !== typeof uU) return uU;
        const aU = tU.get(uU);
        return aU || -1
      }
      getRemoteIds(UU, uU) {
        const FU = this.getRemoteIdToIdMap(UU);
        return uU.map((uU => this.getRemoteId(UU, uU, FU)))
      }
      reset(UU) {
        if (!UU) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(UU), this.iframeRemoteIdToIdMap.delete(UU)
      }
      getIdToRemoteIdMap(UU) {
        let uU = this.iframeIdToRemoteIdMap.get(UU);
        return uU || (uU = new Map, this.iframeIdToRemoteIdMap.set(UU, uU)), uU
      }
      getRemoteIdToIdMap(UU) {
        let uU = this.iframeRemoteIdToIdMap.get(UU);
        return uU || (uU = new Map, this.iframeRemoteIdToIdMap.set(UU, uU)), uU
      }
    }
    class pn {
      constructor(UU) {
        gU(this, "iframes", new WeakMap), gU(this, "crossOriginIframeMap", new WeakMap), gU(this, "crossOriginIframeMirror", new gn(OU)), gU(this, "crossOriginIframeStyleMirror"), gU(this, "crossOriginIframeRootIdMap", new WeakMap), gU(this, "mirror"), gU(this, "mutationCb"), gU(this, "wrappedEmit"), gU(this, "loadListener"), gU(this, "stylesheetManager"), gU(this, "recordCrossOriginIframes"), this.mutationCb = UU.mutationCb, this.wrappedEmit = UU.wrappedEmit, this.stylesheetManager = UU.stylesheetManager, this.recordCrossOriginIframes = UU.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new gn(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = UU.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(UU) {
        this.iframes.set(UU, !0), UU.contentWindow && this.crossOriginIframeMap.set(UU.contentWindow, UU)
      }
      addLoadListener(UU) {
        this.loadListener = UU
      }
      attachIframe(UU, uU) {
        var FU, tU;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(UU),
            nextId: null,
            node: uU
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (FU = UU.contentWindow) || FU.addEventListener("message", this.handleMessage.bind(this))), null == (tU = this.loadListener) || tU.call(this, UU), UU.contentDocument && UU.contentDocument.adoptedStyleSheets && UU.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(UU.contentDocument.adoptedStyleSheets, this.mirror.getId(UU.contentDocument))
      }
      handleMessage(UU) {
        const uU = UU;
        if ("rrweb" !== uU.data.type || uU.origin !== uU.data.origin) return;
        if (!UU.source) return;
        const FU = this.crossOriginIframeMap.get(UU.source);
        if (!FU) return;
        const tU = this.transformCrossOriginEvent(FU, uU.data.event);
        tU && this.wrappedEmit(tU, uU.data.isCheckout)
      }
      transformCrossOriginEvent(UU, uU) {
        var FU;
        switch (uU.type) {
          case zp.FullSnapshot: {
            this.crossOriginIframeMirror.reset(UU), this.crossOriginIframeStyleMirror.reset(UU), this.replaceIdOnNode(uU.data.node, UU);
            const FU = uU.data.node.id;
            return this.crossOriginIframeRootIdMap.set(UU, FU), this.patchRootIdOnNode(uU.data.node, FU), {
              timestamp: uU.timestamp,
              type: zp.IncrementalSnapshot,
              data: {
                source: Jp.Mutation,
                adds: [{
                  parentId: this.mirror.getId(UU),
                  nextId: null,
                  node: uU.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case zp.Meta:
          case zp.Load:
          case zp.DomContentLoaded:
            return !1;
          case zp.Plugin:
            return uU;
          case zp.Custom:
            return this.replaceIds(uU.data.payload, UU, ["id", "parentId", "previousId", "nextId"]), uU;
          case zp.IncrementalSnapshot:
            switch (uU.data.source) {
              case Jp.Mutation:
                return uU.data.adds.forEach((uU => {
                  this.replaceIds(uU, UU, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(uU.node, UU);
                  const FU = this.crossOriginIframeRootIdMap.get(UU);
                  FU && this.patchRootIdOnNode(uU.node, FU)
                })), uU.data.removes.forEach((uU => {
                  this.replaceIds(uU, UU, ["parentId", "id"])
                })), uU.data.attributes.forEach((uU => {
                  this.replaceIds(uU, UU, ["id"])
                })), uU.data.texts.forEach((uU => {
                  this.replaceIds(uU, UU, ["id"])
                })), uU;
              case Jp.Drag:
              case Jp.TouchMove:
              case Jp.MouseMove:
                return uU.data.positions.forEach((uU => {
                  this.replaceIds(uU, UU, ["id"])
                })), uU;
              case Jp.ViewportResize:
                return !1;
              case Jp.MediaInteraction:
              case Jp.MouseInteraction:
              case Jp.Scroll:
              case Jp.CanvasMutation:
              case Jp.Input:
                return this.replaceIds(uU.data, UU, ["id"]), uU;
              case Jp.StyleSheetRule:
              case Jp.StyleDeclaration:
                return this.replaceIds(uU.data, UU, ["id"]), this.replaceStyleIds(uU.data, UU, ["styleId"]), uU;
              case Jp.Font:
                return uU;
              case Jp.Selection:
                return uU.data.Ie.forEach((uU => {
                  this.replaceIds(uU, UU, ["start", "end"])
                })), uU;
              case Jp.AdoptedStyleSheet:
                return this.replaceIds(uU.data, UU, ["id"]), this.replaceStyleIds(uU.data, UU, ["styleIds"]), null == (FU = uU.data.styles) || FU.forEach((uU => {
                  this.replaceStyleIds(uU, UU, ["styleId"])
                })), uU
            }
        }
        return !1
      }
      replace(UU, uU, FU, tU) {
        for (const aU of tU)(Array.isArray(uU[aU]) || "number" === typeof uU[aU]) && (Array.isArray(uU[aU]) ? uU[aU] = UU.getIds(FU, uU[aU]) : uU[aU] = UU.getId(FU, uU[aU]));
        return uU
      }
      replaceIds(UU, uU, FU) {
        return this.replace(this.crossOriginIframeMirror, UU, uU, FU)
      }
      replaceStyleIds(UU, uU, FU) {
        return this.replace(this.crossOriginIframeStyleMirror, UU, uU, FU)
      }
      replaceIdOnNode(UU, uU) {
        this.replaceIds(UU, uU, ["id", "rootId"]), "childNodes" in UU && UU.childNodes.forEach((UU => {
          this.replaceIdOnNode(UU, uU)
        }))
      }
      patchRootIdOnNode(UU, uU) {
        UU.type === Ip.Document || UU.rootId || (UU.rootId = uU), "childNodes" in UU && UU.childNodes.forEach((UU => {
          this.patchRootIdOnNode(UU, uU)
        }))
      }
    }
    class nn {
      constructor(UU) {
        gU(this, "shadowDoms", new WeakSet), gU(this, "mutationCb"), gU(this, "scrollCb"), gU(this, "bypassOptions"), gU(this, "mirror"), gU(this, "restoreHandlers", []), this.mutationCb = UU.mutationCb, this.scrollCb = UU.scrollCb, this.bypassOptions = UU.bypassOptions, this.mirror = UU.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(UU, uU) {
        if (!sU(UU)) return;
        if (this.shadowDoms.has(UU)) return;
        this.shadowDoms.add(UU);
        const [FU] = Hp({
          ...this.bypassOptions,
          doc: uU,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, UU);
        this.restoreHandlers.push((() => FU.disconnect())), this.restoreHandlers.push(wp({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: UU,
          mirror: this.mirror
        })), setTimeout((() => {
          UU.adoptedStyleSheets && UU.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(UU.adoptedStyleSheets, this.mirror.getId(Vg.host(UU))), this.restoreHandlers.push(un({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, UU))
        }), 0)
      }
      observeAttachShadow(UU) {
        UU.contentWindow && UU.contentDocument && this.patchAttachShadow(UU.contentWindow.Element, UU.contentDocument)
      }
      patchAttachShadow(UU, uU) {
        const FU = this;
        this.restoreHandlers.push(Yg(UU.prototype, "attachShadow", (function(UU) {
          return function(tU) {
            const aU = UU.call(this, tU),
              gU = Vg.shadowRoot(this);
            return gU && cp(this) && FU.addShadowRoot(gU, uU), aU
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((UU => {
          try {
            UU()
          } catch (uU) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Nn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", dn = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), An = 0; An < 64; An++) dn[Nn.charCodeAt(An)] = An;
    const Wn = new Map;
    const Kn = (UU, uU, FU) => {
      if (!UU || !en(UU, uU) && "object" !== typeof UU) return;
      const tU = function(UU, uU) {
        let FU = Wn.get(UU);
        return FU || (FU = new Map, Wn.set(UU, FU)), FU.has(uU) || FU.set(uU, []), FU.get(uU)
      }(FU, UU.constructor.name);
      let aU = tU.indexOf(UU);
      return -1 === aU && (aU = tU.length, tU.push(UU)), aU
    };

    function xn(UU, uU, FU) {
      if (UU instanceof Array) return UU.map((UU => xn(UU, uU, FU)));
      if (null === UU) return UU;
      if (UU instanceof Float32Array || UU instanceof Float64Array || UU instanceof Int32Array || UU instanceof Uint32Array || UU instanceof Uint8Array || UU instanceof Uint16Array || UU instanceof Int16Array || UU instanceof Int8Array || UU instanceof Uint8ClampedArray) {
        return {
          rr_type: UU.constructor.name,
          args: [Object.values(UU)]
        }
      }
      if (UU instanceof ArrayBuffer) {
        return {
          rr_type: UU.constructor.name,
          base64: function(UU) {
            var uU, FU = new Uint8Array(UU),
              tU = FU.length,
              aU = "";
            for (uU = 0; uU < tU; uU += 3) aU += Nn[FU[uU] >> 2], aU += Nn[(3 & FU[uU]) << 4 | FU[uU + 1] >> 4], aU += Nn[(15 & FU[uU + 1]) << 2 | FU[uU + 2] >> 6], aU += Nn[63 & FU[uU + 2]];
            return tU % 3 === 2 ? aU = aU.substring(0, aU.length - 1) + "=" : tU % 3 === 1 && (aU = aU.substring(0, aU.length - 2) + "=="), aU
          }(UU)
        }
      }
      if (UU instanceof DataView) {
        return {
          rr_type: UU.constructor.name,
          args: [xn(UU.buffer, uU, FU), UU.byteOffset, UU.byteLength]
        }
      }
      if (UU instanceof HTMLImageElement) {
        const uU = UU.constructor.name,
          {
            src: FU
          } = UU;
        return {
          rr_type: uU,
          src: FU
        }
      }
      if (UU instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: UU.toDataURL()
        }
      }
      if (UU instanceof ImageData) {
        return {
          rr_type: UU.constructor.name,
          args: [xn(UU.data, uU, FU), UU.width, UU.height]
        }
      }
      if (en(UU, uU) || "object" === typeof UU) {
        return {
          rr_type: UU.constructor.name,
          index: Kn(UU, uU, FU)
        }
      }
      return UU
    }
    const Ln = (UU, uU, FU) => UU.map((UU => xn(UU, uU, FU))),
      en = (UU, uU) => {
        const FU = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((UU => "function" === typeof uU[UU]));
        return Boolean(FU.find((FU => UU instanceof uU[FU])))
      };

    function bn(UU, uU, FU, tU) {
      const aU = [];
      try {
        const gU = Yg(UU.HTMLCanvasElement.prototype, "getContext", (function(UU) {
          return function(aU) {
            for (var gU = arguments.length, pU = new Array(gU > 1 ? gU - 1 : 0), nU = 1; nU < gU; nU++) pU[nU - 1] = arguments[nU];
            if (!dp(this, uU, FU, !0)) {
              const UU = function(UU) {
                return "experimental-webgl" === UU ? "webgl" : UU
              }(aU);
              if ("__context" in this || (this.__context = UU), tU && ["webgl", "webgl2"].includes(UU))
                if (pU[0] && "object" === typeof pU[0]) {
                  const UU = pU[0];
                  UU.preserveDrawingBuffer || (UU.preserveDrawingBuffer = !0)
                } else pU.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return UU.apply(this, [aU, ...pU])
          }
        }));
        aU.push(gU)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        aU.forEach((UU => UU()))
      }
    }

    function qn(UU, uU, FU, tU, aU, gU) {
      const pU = [],
        nU = Object.getOwnPropertyNames(UU);
      for (const NU of nU)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(NU)) try {
          if ("function" !== typeof UU[NU]) continue;
          const nU = Yg(UU, NU, (function(UU) {
            return function() {
              for (var pU = arguments.length, nU = new Array(pU), dU = 0; dU < pU; dU++) nU[dU] = arguments[dU];
              const AU = UU.apply(this, nU);
              if (Kn(AU, gU, this), "tagName" in this.canvas && !dp(this.canvas, tU, aU, !0)) {
                const UU = Ln(nU, gU, this),
                  tU = {
                    type: uU,
                    property: NU,
                    args: UU
                  };
                FU(this.canvas, tU)
              }
              return AU
            }
          }));
          pU.push(nU)
        } catch {
          const tU = ap(UU, NU, {
            set(UU) {
              FU(this.canvas, {
                type: uU,
                property: NU,
                args: [UU],
                setter: !0
              })
            }
          });
          pU.push(tU)
        }
      return pU
    }
    const Cn = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      vn = "undefined" !== typeof self && self.Blob && new Blob([Cn], {
        type: "text/javascript;charset=utf-8"
      });

    function sn(UU) {
      let uU;
      try {
        if (uU = vn && (self.URL || self.webkitURL).createObjectURL(vn), !uU) throw "";
        const FU = new Worker(uU, {
          name: null == UU ? void 0 : UU.name
        });
        return FU.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(uU)
        })), FU
      } catch (FU) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Cn), {
          name: null == UU ? void 0 : UU.name
        })
      } finally {
        uU && (self.URL || self.webkitURL).revokeObjectURL(uU)
      }
    }
    class Gn {
      constructor(UU) {
        gU(this, "pendingCanvasMutations", new Map), gU(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), gU(this, "mirror"), gU(this, "mutationCb"), gU(this, "resetObservers"), gU(this, "frozen", !1), gU(this, "locked", !1), gU(this, "processMutation", ((UU, uU) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(UU) || this.pendingCanvasMutations.set(UU, []), this.pendingCanvasMutations.get(UU).push(uU)
        }));
        const {
          sampling: uU = "all",
          win: FU,
          blockClass: tU,
          blockSelector: aU,
          recordCanvas: pU,
          dataURLOptions: nU
        } = UU;
        this.mutationCb = UU.mutationCb, this.mirror = UU.mirror, pU && "all" === uU && this.initCanvasMutationObserver(FU, tU, aU), pU && "number" === typeof uU && this.initCanvasFPSObserver(uU, FU, tU, aU, {
          dataURLOptions: nU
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
      initCanvasFPSObserver(UU, uU, FU, tU, aU) {
        const gU = bn(uU, FU, tU, !0),
          pU = new Map,
          nU = new sn;
        nU.onmessage = UU => {
          const {
            id: uU
          } = UU.data;
          if (pU.set(uU, !1), !("base64" in UU.data)) return;
          const {
            base64: FU,
            type: tU,
            width: aU,
            height: gU
          } = UU.data;
          this.mutationCb({
            id: uU,
            type: jp["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, aU, gU]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: FU
                  }],
                  type: tU
                }]
              }, 0, 0]
            }]
          })
        };
        const NU = 1e3 / UU;
        let dU, AU = 0;
        const oU = UU => {
          AU && UU - AU < NU || (AU = UU, (() => {
            const UU = [];
            return uU.document.querySelectorAll("canvas").forEach((uU => {
              dp(uU, FU, tU, !0) || UU.push(uU)
            })), UU
          })().forEach((async UU => {
            var uU;
            const FU = this.mirror.getId(UU);
            if (pU.get(FU)) return;
            if (0 === UU.width || 0 === UU.height) return;
            if (pU.set(FU, !0), ["webgl", "webgl2"].includes(UU.__context)) {
              const FU = UU.getContext(UU.__context);
              !1 === (null == (uU = null == FU ? void 0 : FU.getContextAttributes()) ? void 0 : uU.preserveDrawingBuffer) && FU.clear(FU.COLOR_BUFFER_BIT)
            }
            const tU = await createImageBitmap(UU);
            nU.postMessage({
              id: FU,
              bitmap: tU,
              width: UU.width,
              height: UU.height,
              dataURLOptions: aU.dataURLOptions
            }, [tU])
          }))), dU = requestAnimationFrame(oU)
        };
        dU = requestAnimationFrame(oU), this.resetObservers = () => {
          gU(), cancelAnimationFrame(dU)
        }
      }
      initCanvasMutationObserver(UU, uU, FU) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const tU = bn(UU, uU, FU, !1),
          aU = function(UU, uU, FU, tU) {
            const aU = [],
              gU = Object.getOwnPropertyNames(uU.CanvasRenderingContext2D.prototype);
            for (const pU of gU) try {
              if ("function" !== typeof uU.CanvasRenderingContext2D.prototype[pU]) continue;
              const gU = Yg(uU.CanvasRenderingContext2D.prototype, pU, (function(aU) {
                return function() {
                  for (var gU = arguments.length, nU = new Array(gU), NU = 0; NU < gU; NU++) nU[NU] = arguments[NU];
                  return dp(this.canvas, FU, tU, !0) || setTimeout((() => {
                    const FU = Ln(nU, uU, this);
                    UU(this.canvas, {
                      type: jp["2D"],
                      property: pU,
                      args: FU
                    })
                  }), 0), aU.apply(this, nU)
                }
              }));
              aU.push(gU)
            } catch {
              const FU = ap(uU.CanvasRenderingContext2D.prototype, pU, {
                set(uU) {
                  UU(this.canvas, {
                    type: jp["2D"],
                    property: pU,
                    args: [uU],
                    setter: !0
                  })
                }
              });
              aU.push(FU)
            }
            return () => {
              aU.forEach((UU => UU()))
            }
          }(this.processMutation.bind(this), UU, uU, FU),
          gU = function(UU, uU, FU, tU) {
            const aU = [];
            return "undefined" !== typeof uU.WebGLRenderingContext && aU.push(...qn(uU.WebGLRenderingContext.prototype, jp.WebGL, UU, FU, tU, uU)), "undefined" !== typeof uU.WebGL2RenderingContext && aU.push(...qn(uU.WebGL2RenderingContext.prototype, jp.WebGL2, UU, FU, tU, uU)), () => {
              aU.forEach((UU => UU()))
            }
          }(this.processMutation.bind(this), UU, uU, FU);
        this.resetObservers = () => {
          tU(), aU(), gU()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const UU = uU => {
          this.rafStamps.latestId = uU, requestAnimationFrame(UU)
        };
        requestAnimationFrame(UU)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((UU, uU) => {
          const FU = this.mirror.getId(uU);
          this.flushPendingCanvasMutationFor(uU, FU)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(UU, uU) {
        if (this.frozen || this.locked) return;
        const FU = this.pendingCanvasMutations.get(UU);
        if (!FU || -1 === uU) return;
        const tU = FU.map((UU => {
            const {
              type: uU,
              ...FU
            } = UU;
            return FU
          })),
          {
            type: aU
          } = FU[0];
        this.mutationCb({
          id: uU,
          type: aU,
          commands: tU
        }), this.pendingCanvasMutations.delete(UU)
      }
    }
    class Pn {
      constructor(UU) {
        gU(this, "trackedLinkElements", new WeakSet), gU(this, "mutationCb"), gU(this, "adoptedStyleSheetCb"), gU(this, "styleMirror", new Pp), this.mutationCb = UU.mutationCb, this.adoptedStyleSheetCb = UU.adoptedStyleSheetCb
      }
      attachLinkElement(UU, uU) {
        "_cssText" in uU.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: uU.id,
            attributes: uU.attributes
          }]
        }), this.trackLinkElement(UU)
      }
      trackLinkElement(UU) {
        this.trackedLinkElements.has(UU) || (this.trackedLinkElements.add(UU), this.trackStylesheetInLinkElement(UU))
      }
      adoptStyleSheets(UU, uU) {
        if (0 === UU.length) return;
        const FU = {
            id: uU,
            styleIds: []
          },
          tU = [];
        for (const aU of UU) {
          let UU;
          this.styleMirror.has(aU) ? UU = this.styleMirror.getId(aU) : (UU = this.styleMirror.add(aU), tU.push({
            styleId: UU,
            rules: Array.from(aU.rules || CSSRule, ((UU, uU) => ({
              rule: PU(UU, aU.href),
              index: uU
            })))
          })), FU.styleIds.push(UU)
        }
        tU.length > 0 && (FU.styles = tU), this.adoptedStyleSheetCb(FU)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(UU) {}
    }
    class hn {
      constructor() {
        gU(this, "nodeMap", new WeakMap), gU(this, "active", !1)
      }
      inOtherBuffer(UU, uU) {
        const FU = this.nodeMap.get(UU);
        return FU && Array.from(FU).some((UU => UU !== uU))
      }
      add(UU, uU) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(UU, (this.nodeMap.get(UU) || new Set).add(uU))
      }
      destroy() {}
    }
    let En, yn, cn, zn = !1;
    try {
      if (2 !== Array.from([1], (UU => 2 * UU))[0]) {
        const UU = document.createElement("iframe");
        document.body.appendChild(UU), Array.from = (null == (tU = UU.contentWindow) ? void 0 : tU.Array.from) || Array.from, document.body.removeChild(UU)
      }
    } catch (eN) {
      console.debug("Unable to override Array.from", eN)
    }
    const Jn = EU();

    function Sn() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: uU,
        checkoutEveryNms: FU,
        checkoutEveryNth: tU,
        blockClass: aU = "rr-block",
        blockSelector: gU = null,
        ignoreClass: pU = "rr-ignore",
        ignoreSelector: nU = null,
        maskTextClass: NU = "rr-mask",
        maskTextSelector: dU = null,
        inlineStylesheet: AU = !0,
        maskAllInputs: oU,
        maskInputOptions: WU,
        slimDOMOptions: KU,
        maskInputFn: xU,
        maskTextFn: LU,
        hooks: eU,
        packFn: bU,
        sampling: qU = {},
        dataURLOptions: CU = {},
        mousemoveWait: vU,
        recordDOM: iU = !0,
        recordCanvas: sU = !1,
        recordCrossOriginIframes: GU = !1,
        recordAfter: PU = ("DOMContentLoaded" === UU.recordAfter ? UU.recordAfter : "load"),
        userTriggeredOnInput: EU = !1,
        collectFonts: yU = !1,
        inlineImages: cU = !1,
        plugins: zU,
        keepIframeSrcFn: JU = () => !1,
        ignoreCSSAttributes: SU = new Set([]),
        errorHandler: ZU
      } = UU;
      fp = ZU;
      const jU = !GU || window.parent === window;
      let QU = !1;
      if (!jU) try {
        window.parent.document && (QU = !1)
      } catch (mU) {
        QU = !0
      }
      if (jU && !uU) throw new Error("emit function is required");
      if (!jU && !QU) return () => {};
      void 0 !== vU && void 0 === qU.mousemove && (qU.mousemove = vU), Jn.reset();
      const rU = !0 === oU ? {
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
        } : void 0 !== WU ? WU : {
          password: !0
        },
        IU = nu(KU);
      let kU;
      xp();
      let BU = 0;
      const MU = UU => {
        for (const uU of zU || []) uU.eventProcessor && (UU = uU.eventProcessor(UU));
        return bU && !QU && (UU = bU(UU)), UU
      };
      En = (UU, aU) => {
        var gU;
        const pU = UU;
        if (pU.timestamp = wg(), !(null == (gU = Op[0]) ? void 0 : gU.isFrozen()) || pU.type === zp.FullSnapshot || pU.type === zp.IncrementalSnapshot && pU.data.source === Jp.Mutation || Op.forEach((UU => UU.unfreeze())), jU) null == uU || uU(MU(pU), aU);
        else if (QU) {
          const UU = {
            type: "rrweb",
            event: MU(pU),
            origin: window.location.origin,
            isCheckout: aU
          };
          window.parent.postMessage(UU, "*")
        }
        if (pU.type === zp.FullSnapshot) kU = pU, BU = 0;
        else if (pU.type === zp.IncrementalSnapshot) {
          if (pU.data.source === Jp.Mutation && pU.data.isAttachIframe) return;
          BU++;
          const UU = tU && BU >= tU,
            uU = FU && pU.timestamp - kU.timestamp > FU;
          (UU || uU) && yn(!0)
        }
      };
      const XU = UU => {
          En({
            type: zp.IncrementalSnapshot,
            data: {
              source: Jp.Mutation,
              ...UU
            }
          })
        },
        RU = UU => En({
          type: zp.IncrementalSnapshot,
          data: {
            source: Jp.Scroll,
            ...UU
          }
        }),
        fU = UU => En({
          type: zp.IncrementalSnapshot,
          data: {
            source: Jp.CanvasMutation,
            ...UU
          }
        }),
        lU = new Pn({
          mutationCb: XU,
          adoptedStyleSheetCb: UU => En({
            type: zp.IncrementalSnapshot,
            data: {
              source: Jp.AdoptedStyleSheet,
              ...UU
            }
          })
        }),
        OU = new pn({
          mirror: Jn,
          mutationCb: XU,
          stylesheetManager: lU,
          recordCrossOriginIframes: GU,
          wrappedEmit: En
        });
      for (const hU of zU || []) hU.getMirror && hU.getMirror({
        nodeMirror: Jn,
        crossOriginIframeMirror: OU.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: OU.crossOriginIframeStyleMirror
      });
      const TU = new hn;
      cn = new Gn({
        recordCanvas: sU,
        mutationCb: fU,
        win: window,
        blockClass: aU,
        blockSelector: gU,
        mirror: Jn,
        sampling: qU.canvas,
        dataURLOptions: CU
      });
      const HU = new nn({
        mutationCb: XU,
        scrollCb: RU,
        bypassOptions: {
          blockClass: aU,
          blockSelector: gU,
          maskTextClass: NU,
          maskTextSelector: dU,
          inlineStylesheet: AU,
          maskInputOptions: rU,
          dataURLOptions: CU,
          maskTextFn: LU,
          maskInputFn: xU,
          recordCanvas: sU,
          inlineImages: cU,
          sampling: qU,
          slimDOMOptions: IU,
          iframeManager: OU,
          stylesheetManager: lU,
          canvasManager: cn,
          keepIframeSrcFn: JU,
          processedNodeManager: TU
        },
        mirror: Jn
      });
      yn = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!iU) return;
        En({
          type: zp.Meta,
          data: {
            href: window.location.href,
            width: np(),
            height: pp()
          }
        }, UU), lU.reset(), HU.init(), Op.forEach((UU => UU.lock()));
        const uU = function(UU, uU) {
          const {
            mirror: FU = new hU,
            blockClass: tU = "rr-block",
            blockSelector: aU = null,
            maskTextClass: gU = "rr-mask",
            maskTextSelector: pU = null,
            inlineStylesheet: nU = !0,
            inlineImages: NU = !1,
            recordCanvas: dU = !1,
            maskAllInputs: AU = !1,
            maskTextFn: oU,
            maskInputFn: WU,
            slimDOM: KU = !1,
            dataURLOptions: xU,
            preserveWhiteSpace: LU,
            onSerialize: eU,
            onIframeLoad: bU,
            iframeLoadTimeout: qU,
            onStylesheetLoad: CU,
            stylesheetLoadTimeout: vU,
            keepIframeSrcFn: iU = () => !1
          } = uU;
          return Nu(UU, {
            doc: UU,
            mirror: FU,
            blockClass: tU,
            blockSelector: aU,
            maskTextClass: gU,
            maskTextSelector: pU,
            skipChild: !1,
            inlineStylesheet: nU,
            maskInputOptions: !0 === AU ? {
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
            } : !1 === AU ? {
              password: !0
            } : AU,
            maskTextFn: oU,
            maskInputFn: WU,
            slimDOMOptions: nu(KU),
            dataURLOptions: xU,
            inlineImages: NU,
            recordCanvas: dU,
            preserveWhiteSpace: LU,
            onSerialize: eU,
            onIframeLoad: bU,
            iframeLoadTimeout: qU,
            onStylesheetLoad: CU,
            stylesheetLoadTimeout: vU,
            keepIframeSrcFn: iU,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Jn,
          blockClass: aU,
          blockSelector: gU,
          maskTextClass: NU,
          maskTextSelector: dU,
          inlineStylesheet: AU,
          maskAllInputs: rU,
          maskTextFn: LU,
          maskInputFn: xU,
          slimDOM: IU,
          dataURLOptions: CU,
          recordCanvas: sU,
          inlineImages: cU,
          onSerialize: UU => {
            bp(UU, Jn) && OU.addIframe(UU), qp(UU, Jn) && lU.trackLinkElement(UU), vp(UU) && HU.addShadowRoot(Vg.shadowRoot(UU), document)
          },
          onIframeLoad: (UU, uU) => {
            OU.attachIframe(UU, uU), HU.observeAttachShadow(UU)
          },
          onStylesheetLoad: (UU, uU) => {
            lU.attachLinkElement(UU, uU)
          },
          keepIframeSrcFn: JU
        });
        if (!uU) return console.warn("Failed to snapshot the document");
        En({
          type: zp.FullSnapshot,
          data: {
            node: uU,
            initialOffset: gp(window)
          }
        }, UU), Op.forEach((UU => UU.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && lU.adoptStyleSheets(document.adoptedStyleSheets, Jn.getId(document))
      };
      try {
        const UU = [],
          uU = UU => {
            var uU;
            return lp(Fn)({
              mutationCb: XU,
              mousemoveCb: (UU, uU) => En({
                type: zp.IncrementalSnapshot,
                data: {
                  source: uU,
                  positions: UU
                }
              }),
              mouseInteractionCb: UU => En({
                type: zp.IncrementalSnapshot,
                data: {
                  source: Jp.MouseInteraction,
                  ...UU
                }
              }),
              scrollCb: RU,
              viewportResizeCb: UU => En({
                type: zp.IncrementalSnapshot,
                data: {
                  source: Jp.ViewportResize,
                  ...UU
                }
              }),
              inputCb: UU => En({
                type: zp.IncrementalSnapshot,
                data: {
                  source: Jp.Input,
                  ...UU
                }
              }),
              mediaInteractionCb: UU => En({
                type: zp.IncrementalSnapshot,
                data: {
                  source: Jp.MediaInteraction,
                  ...UU
                }
              }),
              styleSheetRuleCb: UU => En({
                type: zp.IncrementalSnapshot,
                data: {
                  source: Jp.StyleSheetRule,
                  ...UU
                }
              }),
              styleDeclarationCb: UU => En({
                type: zp.IncrementalSnapshot,
                data: {
                  source: Jp.StyleDeclaration,
                  ...UU
                }
              }),
              canvasMutationCb: fU,
              fontCb: UU => En({
                type: zp.IncrementalSnapshot,
                data: {
                  source: Jp.Font,
                  ...UU
                }
              }),
              selectionCb: UU => {
                En({
                  type: zp.IncrementalSnapshot,
                  data: {
                    source: Jp.Selection,
                    ...UU
                  }
                })
              },
              customElementCb: UU => {
                En({
                  type: zp.IncrementalSnapshot,
                  data: {
                    source: Jp.CustomElement,
                    ...UU
                  }
                })
              },
              blockClass: aU,
              ignoreClass: pU,
              ignoreSelector: nU,
              maskTextClass: NU,
              maskTextSelector: dU,
              maskInputOptions: rU,
              inlineStylesheet: AU,
              sampling: qU,
              recordDOM: iU,
              recordCanvas: sU,
              inlineImages: cU,
              userTriggeredOnInput: EU,
              collectFonts: yU,
              doc: UU,
              maskInputFn: xU,
              maskTextFn: LU,
              keepIframeSrcFn: JU,
              blockSelector: gU,
              slimDOMOptions: IU,
              dataURLOptions: CU,
              mirror: Jn,
              iframeManager: OU,
              stylesheetManager: lU,
              shadowDomManager: HU,
              processedNodeManager: TU,
              canvasManager: cn,
              ignoreCSSAttributes: SU,
              plugins: (null == (uU = null == zU ? void 0 : zU.filter((UU => UU.observer))) ? void 0 : uU.map((UU => ({
                observer: UU.observer,
                options: UU.options,
                callback: uU => En({
                  type: zp.Plugin,
                  data: {
                    plugin: UU.name,
                    payload: uU
                  }
                })
              })))) || []
            }, eU)
          };
        OU.addLoadListener((FU => {
          try {
            UU.push(uU(FU.contentDocument))
          } catch (tU) {
            console.warn(tU)
          }
        }));
        const FU = () => {
          yn(), UU.push(uU(document)), zn = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? FU() : (UU.push(Dg("DOMContentLoaded", (() => {
          En({
            type: zp.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === PU && FU()
        }))), UU.push(Dg("load", (() => {
          En({
            type: zp.Load,
            data: {}
          }), "load" === PU && FU()
        }), window))), () => {
          UU.forEach((UU => {
            try {
              UU()
            } catch (uU) {
              String(uU).toLowerCase().includes("cross-origin") || console.warn(uU)
            }
          })), TU.destroy(), zn = !1, fp = void 0
        }
      } catch (wU) {
        console.warn(wU)
      }
    }

    function Zn() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in uU.documentElement.style && !0 !== UU.__forceSmoothScrollPolyfill__) return;
      const FU = UU.HTMLElement || UU.Element,
        tU = {
          scroll: UU.scroll || UU.scrollTo,
          scrollBy: UU.scrollBy,
          elementScroll: FU.prototype.scroll || nU,
          scrollIntoView: FU.prototype.scrollIntoView
        },
        aU = UU.performance && UU.performance.now ? UU.performance.now.bind(UU.performance) : Date.now;
      const gU = (pU = UU.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(pU) ? 1 : 0);
      var pU;

      function nU(UU, uU) {
        this.scrollLeft = UU, this.scrollTop = uU
      }

      function NU(UU) {
        if (null === UU || "object" !== typeof UU || void 0 === UU.behavior || "auto" === UU.behavior || "instant" === UU.behavior) return !0;
        if ("object" === typeof UU && "smooth" === UU.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + UU.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function dU(UU, uU) {
        return "Y" === uU ? UU.clientHeight + gU < UU.scrollHeight : "X" === uU ? UU.clientWidth + gU < UU.scrollWidth : void 0
      }

      function AU(uU, FU) {
        const tU = UU.getComputedStyle(uU, null)["overflow" + FU];
        return "auto" === tU || "scroll" === tU
      }

      function oU(UU) {
        const uU = dU(UU, "Y") && AU(UU, "Y"),
          FU = dU(UU, "X") && AU(UU, "X");
        return uU || FU
      }

      function WU(uU) {
        let FU, tU, gU, pU = (aU() - uU.startTime) / 468;
        var nU;
        pU = pU > 1 ? 1 : pU, nU = pU, FU = .5 * (1 - Math.cos(Math.PI * nU)), tU = uU.startX + (uU.x - uU.startX) * FU, gU = uU.startY + (uU.y - uU.startY) * FU, uU.method.call(uU.scrollable, tU, gU), tU === uU.x && gU === uU.y || UU.requestAnimationFrame(WU.bind(UU, uU))
      }

      function KU(FU, gU, pU) {
        let NU, dU, AU, oU;
        const KU = aU();
        FU === uU.body ? (NU = UU, dU = UU.scrollX || UU.pageXOffset, AU = UU.scrollY || UU.pageYOffset, oU = tU.scroll) : (NU = FU, dU = FU.scrollLeft, AU = FU.scrollTop, oU = nU), WU({
          scrollable: NU,
          method: oU,
          startTime: KU,
          startX: dU,
          startY: AU,
          x: gU,
          y: pU
        })
      }
      UU.scroll = UU.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== NU(arguments[0]) ? KU.call(UU, uU.body, void 0 !== arguments[0].left ? ~~arguments[0].left : UU.scrollX || UU.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : UU.scrollY || UU.pageYOffset) : tU.scroll.call(UU, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : UU.scrollX || UU.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : UU.scrollY || UU.pageYOffset))
      }, UU.scrollBy = function() {
        void 0 !== arguments[0] && (NU(arguments[0]) ? tU.scrollBy.call(UU, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : KU.call(UU, uU.body, ~~arguments[0].left + (UU.scrollX || UU.pageXOffset), ~~arguments[0].top + (UU.scrollY || UU.pageYOffset)))
      }, FU.prototype.scroll = FU.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === NU(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void tU.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const UU = arguments[0].left,
          uU = arguments[0].top;
        KU.call(this, this, "undefined" === typeof UU ? this.scrollLeft : ~~UU, "undefined" === typeof uU ? this.scrollTop : ~~uU)
      }, FU.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== NU(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : tU.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, FU.prototype.scrollIntoView = function() {
        if (!0 === NU(arguments[0])) return void tU.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const FU = function(UU) {
            for (; UU !== uU.body && !1 === oU(UU);) UU = UU.parentNode || UU.host;
            return UU
          }(this),
          aU = FU.getBoundingClientRect(),
          gU = this.getBoundingClientRect();
        FU !== uU.body ? (KU.call(this, FU, FU.scrollLeft + gU.left - aU.left, FU.scrollTop + gU.top - aU.top), "fixed" !== UU.getComputedStyle(FU).position && UU.scrollBy({
          left: aU.left,
          top: aU.top,
          behavior: "smooth"
        })) : UU.scrollBy({
          left: gU.left,
          top: gU.top,
          behavior: "smooth"
        })
      }
    }
    Sn.addCustomEvent = (UU, uU) => {
      if (!zn) throw new Error("please add custom event after start recording");
      En({
        type: zp.Custom,
        data: {
          tag: UU,
          payload: uU
        }
      })
    }, Sn.freezePage = () => {
      Op.forEach((UU => UU.freeze()))
    }, Sn.takeFullSnapshot = UU => {
      if (!zn) throw new Error("please take full snapshot after start recording");
      yn(UU)
    }, Sn.mirror = Jn;
    class jn {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          uU = arguments.length > 1 ? arguments[1] : void 0;
        gU(this, "timeOffset", 0), gU(this, "speed"), gU(this, "actions"), gU(this, "raf", null), gU(this, "lastTimestamp"), this.actions = UU, this.speed = uU.speed
      }
      addAction(UU) {
        const uU = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= UU.delay) this.actions.push(UU);
        else {
          const uU = this.findActionIndex(UU);
          this.actions.splice(uU, 0, UU)
        }
        uU && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const UU = performance.now();
        for (this.timeOffset += (UU - this.lastTimestamp) * this.speed, this.lastTimestamp = UU; this.actions.length;) {
          const UU = this.actions[0];
          if (!(this.timeOffset >= UU.delay)) break;
          this.actions.shift(), UU.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(UU) {
        this.speed = UU
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(UU) {
        let uU = 0,
          FU = this.actions.length - 1;
        for (; uU <= FU;) {
          const tU = Math.floor((uU + FU) / 2);
          if (this.actions[tU].delay < UU.delay) uU = tU + 1;
          else {
            if (!(this.actions[tU].delay > UU.delay)) return tU + 1;
            FU = tU - 1
          }
        }
        return uU
      }
    }

    function Qn(UU, uU) {
      if (UU.type === zp.IncrementalSnapshot && UU.data.source === Jp.MouseMove && UU.data.positions && UU.data.positions.length) {
        const FU = UU.data.positions[0].timeOffset,
          tU = UU.timestamp + FU;
        return UU.delay = tU - uU, tU - uU
      }
      return UU.delay = UU.timestamp - uU, UU.delay
    }

    function rn(UU, uU) {
      var FU = "function" == typeof Symbol && UU[Symbol.iterator];
      if (!FU) return UU;
      var tU, aU, gU = FU.call(UU),
        pU = [];
      try {
        for (;
          (void 0 === uU || uU-- > 0) && !(tU = gU.next()).done;) pU.push(tU.value)
      } catch (nU) {
        aU = {
          error: nU
        }
      } finally {
        try {
          tU && !tU.done && (FU = gU.return) && FU.call(gU)
        } finally {
          if (aU) throw aU.error
        }
      }
      return pU
    }
    var In, kn;
    (kn = In || (In = {}))[kn.NotStarted = 0] = "NotStarted", kn[kn.Running = 1] = "Running", kn[kn.Stopped = 2] = "Stopped";
    var Bn = {
      type: "xstate.init"
    };

    function Mn(UU) {
      return void 0 === UU ? [] : [].concat(UU)
    }

    function Xn(UU) {
      return {
        type: "xstate.assign",
        assignment: UU
      }
    }

    function Rn(UU, uU) {
      return "string" == typeof(UU = "string" == typeof UU && uU && uU[UU] ? uU[UU] : UU) ? {
        type: UU
      } : "function" == typeof UU ? {
        type: UU.name,
        exec: UU
      } : UU
    }

    function fn(UU) {
      return function(uU) {
        return UU === uU
      }
    }

    function On(UU) {
      return "string" == typeof UU ? {
        type: UU
      } : UU
    }

    function Tn(UU, uU) {
      return {
        value: UU,
        context: uU,
        actions: [],
        changed: !1,
        matches: fn(UU)
      }
    }

    function Hn(UU, uU, FU) {
      var tU = uU,
        aU = !1;
      return [UU.filter((function(UU) {
        if ("xstate.assign" === UU.type) {
          aU = !0;
          var uU = Object.assign({}, tU);
          return "function" == typeof UU.assignment ? uU = UU.assignment(tU, FU) : Object.keys(UU.assignment).forEach((function(aU) {
            uU[aU] = "function" == typeof UU.assignment[aU] ? UU.assignment[aU](tU, FU) : UU.assignment[aU]
          })), tU = uU, !1
        }
        return !0
      })), tU, aU]
    }

    function mn(UU, uU) {
      void 0 === uU && (uU = {});
      var FU = rn(Hn(Mn(UU.states[UU.initial].entry).map((function(UU) {
          return Rn(UU, uU.actions)
        })), UU.context, Bn), 2),
        tU = FU[0],
        aU = FU[1],
        gU = {
          config: UU,
          _options: uU,
          initialState: {
            value: UU.initial,
            actions: tU,
            context: aU,
            matches: fn(UU.initial)
          },
          transition: function(uU, FU) {
            var tU, aU, pU = "string" == typeof uU ? {
                value: uU,
                context: UU.context
              } : uU,
              nU = pU.value,
              NU = pU.context,
              dU = On(FU),
              AU = UU.states[nU];
            if (AU.on) {
              var oU = Mn(AU.on[dU.type]);
              try {
                for (var WU = function(UU) {
                    var uU = "function" == typeof Symbol && Symbol.iterator,
                      FU = uU && UU[uU],
                      tU = 0;
                    if (FU) return FU.call(UU);
                    if (UU && "number" == typeof UU.length) return {
                      next: function() {
                        return UU && tU >= UU.length && (UU = void 0), {
                          value: UU && UU[tU++],
                          done: !UU
                        }
                      }
                    };
                    throw new TypeError(uU ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(oU), KU = WU.next(); !KU.done; KU = WU.next()) {
                  var xU = KU.value;
                  if (void 0 === xU) return Tn(nU, NU);
                  var LU = "string" == typeof xU ? {
                      target: xU
                    } : xU,
                    eU = LU.target,
                    bU = LU.actions,
                    qU = void 0 === bU ? [] : bU,
                    CU = LU.cond,
                    vU = void 0 === CU ? function() {
                      return !0
                    } : CU,
                    iU = void 0 === eU,
                    sU = null != eU ? eU : nU,
                    GU = UU.states[sU];
                  if (vU(NU, dU)) {
                    var PU = rn(Hn((iU ? Mn(qU) : [].concat(AU.exit, qU, GU.entry).filter((function(UU) {
                        return UU
                      }))).map((function(UU) {
                        return Rn(UU, gU._options.actions)
                      })), NU, dU), 3),
                      hU = PU[0],
                      EU = PU[1],
                      yU = PU[2],
                      cU = null != eU ? eU : nU;
                    return {
                      value: cU,
                      context: EU,
                      actions: hU,
                      changed: eU !== nU || hU.length > 0 || yU,
                      matches: fn(cU)
                    }
                  }
                }
              } catch (kn) {
                tU = {
                  error: kn
                }
              } finally {
                try {
                  KU && !KU.done && (aU = WU.return) && aU.call(WU)
                } finally {
                  if (tU) throw tU.error
                }
              }
            }
            return Tn(nU, NU)
          }
        };
      return gU
    }
    var wn = function(UU, uU) {
      return UU.actions.forEach((function(FU) {
        var tU = FU.exec;
        return tU && tU(UU.context, uU)
      }))
    };

    function Yn(UU) {
      var uU = UU.initialState,
        FU = In.NotStarted,
        tU = new Set,
        aU = {
          _machine: UU,
          send: function(aU) {
            FU === In.Running && (uU = UU.transition(uU, aU), wn(uU, On(aU)), tU.forEach((function(UU) {
              return UU(uU)
            })))
          },
          subscribe: function(UU) {
            return tU.add(UU), UU(uU), {
              unsubscribe: function() {
                return tU.delete(UU)
              }
            }
          },
          start: function(tU) {
            if (tU) {
              var gU = "object" == typeof tU ? tU : {
                context: UU.config.context,
                value: tU
              };
              uU = {
                value: gU.value,
                actions: [],
                context: gU.context,
                matches: fn(gU.value)
              }
            }
            return FU = In.Running, wn(uU, Bn), aU
          },
          stop: function() {
            return FU = In.Stopped, tU.clear(), aU
          },
          get state() {
            return uU
          },
          get status() {
            return FU
          }
        };
      return aU
    }

    function Vn(UU, uU) {
      let {
        getCastFn: FU,
        applyEventsSynchronously: tU,
        emitter: aU
      } = uU;
      return Yn(mn({
        id: "player",
        context: UU,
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
          castEvent: Xn({
            lastPlayedEvent: (UU, uU) => "CAST_EVENT" === uU.type ? uU.payload.event : UU.lastPlayedEvent
          }),
          recordTimeOffset: Xn(((UU, uU) => {
            let FU = UU.timeOffset;
            return "payload" in uU && "timeOffset" in uU.payload && (FU = uU.payload.timeOffset), {
              ...UU,
              timeOffset: FU,
              baselineTime: UU.events[0].timestamp + FU
            }
          })),
          play(UU) {
            var uU;
            const {
              timer: gU,
              events: pU,
              baselineTime: nU,
              lastPlayedEvent: NU
            } = UU;
            gU.clear();
            for (const FU of pU) Qn(FU, nU);
            const dU = function(UU, uU) {
              for (let FU = UU.length - 1; FU >= 0; FU--) {
                const tU = UU[FU];
                if (tU.type === zp.Meta && tU.timestamp <= uU) return UU.slice(FU)
              }
              return UU
            }(pU, nU);
            let AU = null == NU ? void 0 : NU.timestamp;
            (null == NU ? void 0 : NU.type) === zp.IncrementalSnapshot && NU.data.source === Jp.MouseMove && (AU = NU.timestamp + (null == (uU = NU.data.positions[0]) ? void 0 : uU.timeOffset)), nU < (AU || 0) && aU.emit(rp.PlayBack);
            const oU = new Array;
            for (const tU of dU)
              if (!(AU && AU < nU && (tU.timestamp <= AU || tU === NU)))
                if (tU.timestamp < nU) oU.push(tU);
                else {
                  const UU = FU(tU, !1);
                  gU.addAction({
                    doAction: () => {
                      UU()
                    },
                    delay: tU.delay
                  })
                } tU(oU), aU.emit(rp.Flush), gU.start()
          },
          pause(UU) {
            UU.timer.clear()
          },
          resetLastPlayedEvent: Xn((UU => ({
            ...UU,
            lastPlayedEvent: null
          }))),
          startLive: Xn({
            baselineTime: (UU, uU) => (UU.timer.start(), "TO_LIVE" === uU.type && uU.payload.baselineTime ? uU.payload.baselineTime : Date.now())
          }),
          addEvent: Xn(((UU, uU) => {
            const {
              baselineTime: tU,
              timer: aU,
              events: gU
            } = UU;
            if ("ADD_EVENT" === uU.type) {
              const {
                event: UU
              } = uU.payload;
              Qn(UU, tU);
              let pU = gU.length - 1;
              if (!gU[pU] || gU[pU].timestamp <= UU.timestamp) gU.push(UU);
              else {
                let uU = -1,
                  FU = 0;
                for (; FU <= pU;) {
                  const uU = Math.floor((FU + pU) / 2);
                  gU[uU].timestamp <= UU.timestamp ? FU = uU + 1 : pU = uU - 1
                } - 1 === uU && (uU = FU), gU.splice(uU, 0, UU)
              }
              const nU = UU.timestamp < tU,
                NU = FU(UU, nU);
              nU ? NU() : aU.isActive() && aU.addAction({
                doAction: () => {
                  NU()
                },
                delay: UU.delay
              })
            }
            return {
              ...UU,
              events: gU
            }
          }))
        }
      }))
    }
    const Dn = new Map;

    function UN(UU, uU) {
      let FU = Dn.get(UU);
      return FU || (FU = new Map, Dn.set(UU, FU)), FU.has(uU) || FU.set(uU, []), FU.get(uU)
    }

    function uN(UU, uU, FU) {
      return async tU => {
        if (tU && "object" === typeof tU && "rr_type" in tU) {
          if (FU && (FU.isUnchanged = !1), "ImageBitmap" === tU.rr_type && "args" in tU) {
            const aU = await uN(UU, uU, FU)(tU.args);
            return await createImageBitmap.apply(null, aU)
          }
          if ("index" in tU) {
            if (FU || null === uU) return tU;
            const {
              rr_type: UU,
              index: aU
            } = tU;
            return UN(uU, UU)[aU]
          }
          if ("args" in tU) {
            const {
              rr_type: aU,
              args: gU
            } = tU;
            return new(0, window[aU])(...await Promise.all(gU.map(uN(UU, uU, FU))))
          }
          if ("base64" in tU) return function(UU) {
            var uU, FU, tU, aU, gU, pU = .75 * UU.length,
              nU = UU.length,
              NU = 0;
            "=" === UU[UU.length - 1] && (pU--, "=" === UU[UU.length - 2] && pU--);
            var dU = new ArrayBuffer(pU),
              AU = new Uint8Array(dU);
            for (uU = 0; uU < nU; uU += 4) FU = dn[UU.charCodeAt(uU)], tU = dn[UU.charCodeAt(uU + 1)], aU = dn[UU.charCodeAt(uU + 2)], gU = dn[UU.charCodeAt(uU + 3)], AU[NU++] = FU << 2 | tU >> 4, AU[NU++] = (15 & tU) << 4 | aU >> 2, AU[NU++] = (3 & aU) << 6 | 63 & gU;
            return dU
          }(tU.base64);
          if ("src" in tU) {
            const uU = UU.get(tU.src);
            if (uU) return uU;
            {
              const uU = new Image;
              return uU.src = tU.src, UU.set(tU.src, uU), uU
            }
          }
          if ("data" in tU && "Blob" === tU.rr_type) {
            const aU = await Promise.all(tU.data.map(uN(UU, uU, FU)));
            return new Blob(aU, {
              type: tU.type
            })
          }
        } else if (Array.isArray(tU)) {
          return await Promise.all(tU.map(uN(UU, uU, FU)))
        }
        return tU
      }
    }
    const FN = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function tN(UU) {
      let {
        mutation: uU,
        target: FU,
        type: tU,
        imageMap: aU,
        errorHandler: gU
      } = UU;
      try {
        const UU = function(UU, uU) {
          try {
            return uU === jp.WebGL ? UU.getContext("webgl") || UU.getContext("experimental-webgl") : UU.getContext("webgl2")
          } catch (FU) {
            return null
          }
        }(FU, tU);
        if (!UU) return;
        if (uU.setter) return void(UU[uU.property] = uU.args[0]);
        const gU = UU[uU.property],
          pU = await Promise.all(uU.args.map(uN(aU, UU)));
        ! function(UU, uU) {
          if (!(null == uU ? void 0 : uU.constructor)) return;
          const {
            name: FU
          } = uU.constructor;
          if (!FN.includes(FU)) return;
          const tU = UN(UU, FU);
          tU.includes(uU) || tU.push(uU)
        }(UU, gU.apply(UU, pU))
      } catch (pU) {
        gU(uU, pU)
      }
    }
    async function aN(UU) {
      let {
        event: uU,
        mutation: FU,
        target: tU,
        imageMap: aU,
        canvasEventMap: gU,
        errorHandler: pU
      } = UU;
      try {
        const UU = gU.get(uU) || FU,
          nU = "commands" in UU ? UU.commands : [UU];
        if ([jp.WebGL, jp.WebGL2].includes(FU.type)) {
          for (let UU = 0; UU < nU.length; UU++) {
            const uU = nU[UU];
            await tN({
              mutation: uU,
              type: FU.type,
              target: tU,
              imageMap: aU,
              errorHandler: pU
            })
          }
          return
        }
        await async function(UU) {
          let {
            event: uU,
            mutations: FU,
            target: tU,
            imageMap: aU,
            errorHandler: gU
          } = UU;
          const pU = tU.getContext("2d");
          if (!pU) return void gU(FU[0], new Error("Canvas context is null"));
          const nU = FU.map((async UU => Promise.all(UU.args.map(uN(aU, pU)))));
          (await Promise.all(nU)).forEach(((UU, tU) => {
            const nU = FU[tU];
            try {
              if (nU.setter) return void(pU[nU.property] = nU.args[0]);
              const FU = pU[nU.property];
              "drawImage" === nU.property && "string" === typeof nU.args[0] ? (aU.get(uU), FU.apply(pU, nU.args)) : FU.apply(pU, UU)
            } catch (NU) {
              gU(nU, NU)
            }
          }))
        }({
          event: uU,
          mutations: nU,
          target: tU,
          imageMap: aU,
          errorHandler: pU
        })
      } catch (nU) {
        pU(FU, nU)
      }
    }
    class gN {
      constructor(UU) {
        gU(this, "mediaMap", new Map), gU(this, "warn"), gU(this, "service"), gU(this, "speedService"), gU(this, "emitter"), gU(this, "getCurrentTime"), gU(this, "metadataCallbackMap", new Map), this.warn = UU.warn, this.service = UU.service, this.speedService = UU.speedService, this.emitter = UU.emitter, this.getCurrentTime = UU.getCurrentTime, this.emitter.on(rp.Start, this.start.bind(this)), this.emitter.on(rp.SkipStart, this.start.bind(this)), this.emitter.on(rp.Pause, this.pause.bind(this)), this.emitter.on(rp.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((uU, FU) => {
          this.syncTargetWithState(FU), UU.pause && FU.pause()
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
      seekTo(UU) {
        let {
          time: uU,
          target: FU,
          mediaState: tU
        } = UU;
        if (tU.isPlaying) {
          const UU = (uU - tU.lastInteractionTimeOffset) / 1e3 * tU.playbackRate,
            aU = "duration" in FU && FU.duration;
          if (Number.isNaN(aU)) return void this.waitForMetadata(FU);
          let gU = tU.currentTimeAtLastInteraction + UU;
          FU.loop && !1 !== aU && (gU %= aU), FU.currentTime = gU
        } else FU.pause(), FU.currentTime = tU.currentTimeAtLastInteraction
      }
      waitForMetadata(UU) {
        if (this.metadataCallbackMap.has(UU)) return;
        if (!("addEventListener" in UU)) return;
        const uU = () => {
          this.metadataCallbackMap.delete(UU);
          const uU = this.mediaMap.get(UU);
          uU && this.seekTo({
            time: this.getCurrentTime(),
            target: UU,
            mediaState: uU
          })
        };
        this.metadataCallbackMap.set(UU, uU), UU.addEventListener("loadedmetadata", uU, {
          once: !0
        })
      }
      getMediaStateFromMutation(UU) {
        let {
          target: uU,
          timeOffset: FU,
          mutation: tU
        } = UU;
        const aU = this.mediaMap.get(uU),
          {
            type: gU,
            playbackRate: pU,
            currentTime: nU,
            muted: NU,
            volume: dU,
            loop: AU
          } = tU;
        return {
          isPlaying: gU === Qp.Play || gU !== Qp.Pause && ((null == aU ? void 0 : aU.isPlaying) || null !== uU.getAttribute("autoplay")),
          currentTimeAtLastInteraction: nU ?? (null == aU ? void 0 : aU.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: FU,
          playbackRate: pU ?? (null == aU ? void 0 : aU.playbackRate) ?? 1,
          volume: dU ?? (null == aU ? void 0 : aU.volume) ?? 1,
          muted: NU ?? (null == aU ? void 0 : aU.muted) ?? null === uU.getAttribute("muted"),
          loop: AU ?? (null == aU ? void 0 : aU.loop) ?? null === uU.getAttribute("loop")
        }
      }
      syncTargetWithState(UU) {
        const uU = this.mediaMap.get(UU);
        if (!uU) return;
        const {
          muted: FU,
          loop: tU,
          volume: aU,
          isPlaying: gU
        } = uU, pU = this.service.state.matches("paused"), nU = uU.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: UU,
            mediaState: uU
          }), UU.volume !== aU && (UU.volume = aU), UU.muted = FU, UU.loop = tU, UU.playbackRate !== nU && (UU.playbackRate = nU), gU && !pU ? UU.play() : UU.pause()
        } catch (NU) {
          this.warn(`Failed to replay media interactions: ${NU.message||NU}`)
        }
      }
      addMediaElements(UU, uU, FU) {
        if (!["AUDIO", "VIDEO"].includes(UU.nodeName)) return;
        const tU = UU,
          aU = FU.getMeta(tU);
        if (!aU || !("attributes" in aU)) return;
        const gU = this.service.state.matches("paused"),
          pU = aU.attributes;
        let nU = !1;
        nU = pU.rr_mediaState ? "played" === pU.rr_mediaState : null !== tU.getAttribute("autoplay"), nU && gU && tU.pause();
        let NU = 1;
        "number" === typeof pU.rr_mediaPlaybackRate && (NU = pU.rr_mediaPlaybackRate);
        let dU = !1;
        dU = "boolean" === typeof pU.rr_mediaMuted ? pU.rr_mediaMuted : null !== tU.getAttribute("muted");
        let AU = !1;
        AU = "boolean" === typeof pU.rr_mediaLoop ? pU.rr_mediaLoop : null !== tU.getAttribute("loop");
        let oU = 1;
        "number" === typeof pU.rr_mediaVolume && (oU = pU.rr_mediaVolume);
        let WU = 0;
        "number" === typeof pU.rr_mediaCurrentTime && (WU = pU.rr_mediaCurrentTime), this.mediaMap.set(tU, {
          isPlaying: nU,
          currentTimeAtLastInteraction: WU,
          lastInteractionTimeOffset: uU,
          playbackRate: NU,
          volume: oU,
          muted: dU,
          loop: AU
        }), this.syncTargetWithState(tU)
      }
      mediaMutation(UU) {
        let {
          target: uU,
          timeOffset: FU,
          mutation: tU
        } = UU;
        this.mediaMap.set(uU, this.getMediaStateFromMutation({
          target: uU,
          timeOffset: FU,
          mutation: tU
        })), this.syncTargetWithState(uU)
      }
      isSupportedMediaElement(UU) {
        return ["AUDIO", "VIDEO"].includes(UU.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function pN(UU, uU) {
      if ("DIALOG" !== UU.nodeName || UU instanceof ug) return;
      const FU = UU,
        tU = FU.open,
        aU = tU && FU.matches("dialog:modal"),
        gU = FU.getAttribute("rr_open_mode"),
        pU = "string" === typeof(null == uU ? void 0 : uU.attributes.open) || "string" === typeof FU.getAttribute("open"),
        nU = "modal" === gU;
      tU && !(aU && "non-modal" === gU || !aU && nU) || (FU.isConnected ? (tU && FU.close(), pU && (nU ? FU.showModal() : FU.show())) : console.warn("dialog is not attached to the dom", FU))
    }

    function nN(UU, uU) {
      if ("DIALOG" !== UU.nodeName || UU instanceof ug) return;
      const FU = UU;
      FU.isConnected ? null === uU.attributes.open && (FU.removeAttribute("open"), FU.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", FU)
    }
    const NN = function(UU) {
        return {
          all: UU = UU || new Map,
          on: function(uU, FU) {
            var tU = UU.get(uU);
            tU ? tU.push(FU) : UU.set(uU, [FU])
          },
          off: function(uU, FU) {
            var tU = UU.get(uU);
            tU && (FU ? tU.splice(tU.indexOf(FU) >>> 0, 1) : UU.set(uU, []))
          },
          emit: function(uU, FU) {
            var tU = UU.get(uU);
            tU && tU.slice().map((function(UU) {
              UU(FU)
            })), (tU = UU.get("*")) && tU.slice().map((function(UU) {
              UU(uU, FU)
            }))
          }
        }
      },
      dN = "[replayer]",
      AN = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function oN(UU) {
      return UU.type == zp.IncrementalSnapshot && (UU.data.source == Jp.TouchMove || UU.data.source == Jp.MouseInteraction && UU.data.type == Sp.TouchStart)
    }
    class WN {
      constructor(UU, uU) {
        var FU = this;
        if (gU(this, "wrapper"), gU(this, "iframe"), gU(this, "UNSAFE_replayCanvas", !1), gU(this, "service"), gU(this, "speedService"), gU(this, "config"), gU(this, "usingVirtualDom", !1), gU(this, "virtualDom", new Gg), gU(this, "mouse"), gU(this, "mouseTail", null), gU(this, "tailPositions", []), gU(this, "emitter", NN()), gU(this, "nextUserInteractionEvent"), gU(this, "legacy_missingNodeRetryMap", {}), gU(this, "cache", YF()), gU(this, "imageMap", new Map), gU(this, "canvasEventMap", new Map), gU(this, "mirror", EU()), gU(this, "styleMirror", new Pp), gU(this, "mediaManager"), gU(this, "firstFullSnapshot", null), gU(this, "newDocumentQueue", []), gU(this, "mousePos", null), gU(this, "touchActive", null), gU(this, "lastMouseDownEvent", null), gU(this, "lastHoveredRootNode"), gU(this, "lastSelectionData", null), gU(this, "constructedStyleMutations", []), gU(this, "adoptedStyleSheets", []), gU(this, "handleResize", (UU => {
            this.iframe.style.display = "inherit";
            for (const uU of [this.mouseTail, this.iframe]) uU && (uU.setAttribute("width", String(UU.width)), uU.setAttribute("height", String(UU.height)))
          })), gU(this, "applyEventsSynchronously", (UU => {
            for (const uU of UU) {
              switch (uU.type) {
                case zp.DomContentLoaded:
                case zp.Load:
                  continue;
                case zp.FullSnapshot:
                case zp.Meta:
                case zp.Plugin:
                case zp.IncrementalSnapshot:
              }
              this.getCastFn(uU, !0)()
            }
          })), gU(this, "getCastFn", (function(UU) {
            let uU, tU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (UU.type) {
              case zp.DomContentLoaded:
              case zp.Load:
                break;
              case zp.Custom:
                uU = () => {
                  FU.emitter.emit(rp.CustomEvent, UU)
                };
                break;
              case zp.Meta:
                uU = () => FU.emitter.emit(rp.Resize, {
                  width: UU.data.width,
                  height: UU.data.height
                });
                break;
              case zp.FullSnapshot:
                uU = () => {
                  var uU;
                  if (FU.firstFullSnapshot) {
                    if (FU.firstFullSnapshot === UU) return void(FU.firstFullSnapshot = !0)
                  } else FU.firstFullSnapshot = !0;
                  FU.mediaManager.reset(), FU.styleMirror.reset(), FU.rebuildFullSnapshot(UU, tU), null == (uU = FU.iframe.contentWindow) || uU.scrollTo(UU.data.initialOffset)
                };
                break;
              case zp.IncrementalSnapshot:
                uU = () => {
                  if (FU.applyIncremental(UU, tU), !tU && (UU === FU.nextUserInteractionEvent && (FU.nextUserInteractionEvent = null, FU.backToNormal()), FU.config.skipInactive && !FU.nextUserInteractionEvent)) {
                    for (const uU of FU.service.state.context.events)
                      if (!(uU.timestamp <= UU.timestamp) && FU.isUserInteraction(uU)) {
                        uU.delay - UU.delay > FU.config.inactivePeriodThreshold * FU.speedService.state.context.timer.speed && (FU.nextUserInteractionEvent = uU);
                        break
                      } if (FU.nextUserInteractionEvent) {
                      const uU = FU.nextUserInteractionEvent.delay - UU.delay,
                        tU = {
                          speed: Math.min(Math.round(uU / 5e3), FU.config.maxSpeed)
                        };
                      FU.speedService.send({
                        type: "FAST_FORWARD",
                        payload: tU
                      }), FU.emitter.emit(rp.SkipStart, tU)
                    }
                  }
                }
            }
            return () => {
              uU && uU();
              for (const uU of FU.config.plugins || []) uU.handler && uU.handler(UU, tU, {
                replayer: FU
              });
              FU.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: UU
                }
              });
              const aU = FU.service.state.context.events.length - 1;
              if (!FU.config.liveMode && UU === FU.service.state.context.events[aU]) {
                const uU = () => {
                  aU < FU.service.state.context.events.length - 1 || (FU.backToNormal(), FU.service.send("END"), FU.emitter.emit(rp.Finish))
                };
                let tU = 50;
                UU.type === zp.IncrementalSnapshot && UU.data.source === Jp.MouseMove && UU.data.positions.length && (tU += Math.max(0, -UU.data.positions[0].timeOffset)), setTimeout(uU, tU)
              }
              FU.emitter.emit(rp.EventCast, UU)
            }
          })), !(null == uU ? void 0 : uU.liveMode) && UU.length < 2) throw new Error("Replayer need at least 2 events.");
        const tU = {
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
          mouseTail: AN,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, tU, uU), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(rp.Resize, this.handleResize), this.setupDom();
        for (const gU of this.config.plugins || []) gU.getMirror && gU.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(rp.Flush, (() => {
          if (this.usingVirtualDom) {
            const FU = {
              mirror: this.mirror,
              applyCanvas: (UU, uU, FU) => {
                aN({
                  event: UU,
                  mutation: uU,
                  target: FU,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (UU, uU) => {
                UU.source === Jp.StyleSheetRule ? this.applyStyleSheetRule(UU, uU) : UU.source === Jp.StyleDeclaration && this.applyStyleDeclaration(UU, uU)
              },
              afterAppend: (UU, uU) => {
                for (const FU of this.config.plugins || []) FU.onBuild && FU.onBuild(UU, {
                  id: uU,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              qg(this.iframe.contentDocument, this.virtualDom, FU, this.virtualDom.mirror)
            } catch (UU) {
              this.warn(UU)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const UU in this.legacy_missingNodeRetryMap) try {
                const uU = this.legacy_missingNodeRetryMap[UU],
                  tU = vg(uU.node, this.mirror, this.virtualDom.mirror);
                qg(tU, uU.node, FU, this.virtualDom.mirror), uU.node = tU
              } catch (uU) {
                this.warn(uU)
              }
            this.constructedStyleMutations.forEach((UU => {
              this.applyStyleSheetMutation(UU)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((UU => {
              this.applyAdoptedStyleSheet(UU)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [UU, uU] = this.lastMouseDownEvent;
            UU.dispatchEvent(uU)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(rp.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const aU = new jn([], {
          speed: this.config.speed
        });
        this.service = Vn({
          events: UU.map((UU => uU && uU.unpackFn ? uU.unpackFn(UU) : UU)).sort(((UU, uU) => UU.timestamp - uU.timestamp)),
          timer: aU,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((UU => {
          this.emitter.emit(rp.StateChange, {
            player: UU
          })
        })), this.speedService = Yn(mn({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: aU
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
            setSpeed: (UU, uU) => {
              "payload" in uU && UU.timer.setSpeed(uU.payload.speed)
            },
            recordSpeed: Xn({
              normalSpeed: UU => UU.timer.speed
            }),
            restoreSpeed: UU => {
              UU.timer.setSpeed(UU.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((UU => {
          this.emitter.emit(rp.StateChange, {
            speed: UU
          })
        })), this.mediaManager = new gN({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const pU = this.service.state.context.events.find((UU => UU.type === zp.Meta)),
          nU = this.service.state.context.events.find((UU => UU.type === zp.FullSnapshot));
        if (pU) {
          const {
            width: UU,
            height: uU
          } = pU.data;
          setTimeout((() => {
            this.emitter.emit(rp.Resize, {
              width: UU,
              height: uU
            })
          }), 0)
        }
        nU && setTimeout((() => {
          var UU;
          this.firstFullSnapshot || (this.firstFullSnapshot = nU, this.rebuildFullSnapshot(nU), null == (UU = this.iframe.contentWindow) || UU.scrollTo(nU.data.initialOffset))
        }), 1), this.service.state.context.events.find(oN) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(UU, uU) {
        return this.emitter.on(UU, uU), this
      }
      off(UU, uU) {
        return this.emitter.off(UU, uU), this
      }
      setConfig(UU) {
        Object.keys(UU).forEach((uU => {
          UU[uU], this.config[uU] = UU[uU]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof UU.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: UU.speed
          }
        }), "undefined" !== typeof UU.mouseTail && (!1 === UU.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const UU = this.service.state.context.events[0],
          uU = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: UU.timestamp,
          endTime: uU.timestamp,
          totalTime: uU.timestamp - UU.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: UU,
          events: uU
        } = this.service.state.context;
        return UU - uU[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var uU, FU;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: UU
          }
        }), null == (FU = null == (uU = this.iframe.contentDocument) ? void 0 : uU.getElementsByTagName("html")[0]) || FU.classList.remove("rrweb-paused"), this.emitter.emit(rp.Start)
      }
      pause(UU) {
        var uU, FU;
        void 0 === UU && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof UU && (this.play(UU), this.service.send({
          type: "PAUSE"
        })), null == (FU = null == (uU = this.iframe.contentDocument) ? void 0 : uU.getElementsByTagName("html")[0]) || FU.classList.add("rrweb-paused"), this.emitter.emit(rp.Pause)
      }
      resume() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(UU), this.emitter.emit(rp.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(rp.Destroy)
      }
      startLive(UU) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: UU
          }
        })
      }
      addEvent(UU) {
        const uU = this.config.unpackFn ? this.config.unpackFn(UU) : UU;
        oN(uU) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: uU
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
        this.cache = YF()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(UU) {
          var uU;
          if (!UU.root.isConnected) throw new Error(VF);
          const FU = UU.root.ownerDocument.createElement("iframe");
          for (const [aU, gU] of Object.entries(UU.iframeAttributes || {})) "sandbox" !== aU && FU.setAttribute(aU, gU);
          FU.setAttribute("sandbox", "allow-same-origin"), UU.root.appendChild(FU);
          const tU = FU.contentDocument;
          if (!tU || !FU.contentWindow) throw null == (uU = FU.parentNode) || uU.removeChild(FU), new Error(VF);
          return DF.add(tU), FU
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Zn(this.iframe.contentWindow, this.iframe.contentDocument), xp(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const FU = [],
          tU = new Set,
          aU = (uU, aU) => {
            if ("DIALOG" === uU.nodeName && tU.add(uU), this.collectIframeAndAttachDocument(FU, uU), this.mediaManager.isSupportedMediaElement(uU)) {
              const {
                events: FU
              } = this.service.state.context;
              this.mediaManager.addMediaElements(uU, UU.timestamp - FU[0].timestamp, this.mirror)
            }
            for (const UU of this.config.plugins || []) UU.onBuild && UU.onBuild(uU, {
              id: aU,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), gt(UU.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: aU,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), aU(this.iframe.contentDocument, UU.data.node.id);
        for (const {
            mutationInQueue: nU,
            builtNode: NU
          }
          of FU) this.attachDocumentToIframe(nU, NU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== nU));
        const {
          documentElement: gU,
          head: pU
        } = this.iframe.contentDocument;
        this.insertStyleRules(gU, pU), tU.forEach((UU => pN(UU))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(rp.FullsnapshotRebuilded, UU), uU || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(UU, uU) {
        var FU;
        const tU = (aU = this.config.blockClass, [`.${aU} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var aU;
        if (this.config.pauseAnimation && tU.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), tU.length)
          if (this.usingVirtualDom) {
            const FU = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(FU, kg(FU, this.virtualDom.unserializedId)), UU.insertBefore(FU, uU), FU.rules.push({
              source: Jp.StyleSheetRule,
              adds: tU.map(((UU, uU) => ({
                rule: UU,
                index: uU
              })))
            })
          } else {
            const aU = document.createElement("style");
            UU.insertBefore(aU, uU);
            for (let UU = 0; UU < tU.length; UU++) null == (FU = aU.sheet) || FU.insertRule(tU[UU], UU)
          }
      }
      attachDocumentToIframe(UU, uU) {
        const FU = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          tU = [],
          aU = new Set,
          gU = (UU, gU) => {
            "DIALOG" === UU.nodeName && aU.add(UU), this.collectIframeAndAttachDocument(tU, UU);
            const pU = FU.getMeta(UU);
            if ((null == pU ? void 0 : pU.type) === Ip.Element && "HTML" === (null == pU ? void 0 : pU.tagName.toUpperCase())) {
              const {
                documentElement: UU,
                head: FU
              } = uU.contentDocument;
              this.insertStyleRules(UU, FU)
            }
            if (!this.usingVirtualDom)
              for (const uU of this.config.plugins || []) uU.onBuild && uU.onBuild(UU, {
                id: gU,
                replayer: this
              })
          };
        tt(UU.node, {
          doc: uU.contentDocument,
          mirror: FU,
          hackCss: !0,
          skipChild: !1,
          afterAppend: gU,
          cache: this.cache
        }), gU(uU.contentDocument, UU.node.id);
        for (const {
            mutationInQueue: pU,
            builtNode: nU
          }
          of tU) this.attachDocumentToIframe(pU, nU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== pU));
        aU.forEach((UU => pN(UU)))
      }
      collectIframeAndAttachDocument(UU, uU) {
        if (bp(uU, this.mirror)) {
          const FU = this.newDocumentQueue.find((UU => UU.parentId === this.mirror.getId(uU)));
          FU && UU.push({
            mutationInQueue: FU,
            builtNode: uU
          })
        }
      }
      waitForStylesheetLoad() {
        var UU;
        const uU = null == (UU = this.iframe.contentDocument) ? void 0 : UU.head;
        if (uU) {
          const UU = new Set;
          let FU, tU = this.service.state;
          const aU = () => {
            tU = this.service.state
          };
          this.emitter.on(rp.Start, aU), this.emitter.on(rp.Pause, aU);
          const gU = () => {
            this.emitter.off(rp.Start, aU), this.emitter.off(rp.Pause, aU)
          };
          uU.querySelectorAll('link[rel="stylesheet"]').forEach((uU => {
            uU.sheet || (UU.add(uU), uU.addEventListener("load", (() => {
              UU.delete(uU), 0 === UU.size && -1 !== FU && (tU.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(rp.LoadStylesheetEnd), FU && clearTimeout(FU), gU())
            })))
          })), UU.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(rp.LoadStylesheetStart), FU = setTimeout((() => {
            tU.matches("playing") && this.play(this.getCurrentTime()), FU = -1, gU()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const UU = [];
        for (const uU of this.service.state.context.events)
          if (uU.type === zp.IncrementalSnapshot && uU.data.source === Jp.CanvasMutation) {
            UU.push(this.deserializeAndPreloadCanvasEvents(uU.data, uU));
            ("commands" in uU.data ? uU.data.commands : [uU.data]).forEach((UU => {
              this.preloadImages(UU, uU)
            }))
          } return Promise.all(UU)
      }
      preloadImages(UU, uU) {
        if ("drawImage" === UU.property && "string" === typeof UU.args[0] && !this.imageMap.has(uU)) {
          const UU = document.createElement("canvas"),
            uU = UU.getContext("2d"),
            FU = null == uU ? void 0 : uU.createImageData(UU.width, UU.height);
          null == uU || uU.putImageData(FU, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(UU, uU) {
        if (!this.canvasEventMap.has(uU)) {
          const FU = {
            isUnchanged: !0
          };
          if ("commands" in UU) {
            const tU = await Promise.all(UU.commands.map((async UU => {
              const uU = await Promise.all(UU.args.map(uN(this.imageMap, null, FU)));
              return {
                ...UU,
                args: uU
              }
            })));
            !1 === FU.isUnchanged && this.canvasEventMap.set(uU, {
              ...UU,
              commands: tU
            })
          } else {
            const tU = await Promise.all(UU.args.map(uN(this.imageMap, null, FU)));
            !1 === FU.isUnchanged && this.canvasEventMap.set(uU, {
              ...UU,
              args: tU
            })
          }
        }
      }
      applyIncremental(UU, uU) {
        var FU, tU, aU;
        const {
          data: gU
        } = UU;
        switch (gU.source) {
          case Jp.Mutation:
            try {
              this.applyMutation(gU, uU)
            } catch (pU) {
              this.warn(`Exception in mutation ${pU.message||pU}`, gU)
            }
            break;
          case Jp.Drag:
          case Jp.TouchMove:
          case Jp.MouseMove:
            if (uU) {
              const UU = gU.positions[gU.positions.length - 1];
              this.mousePos = {
                x: UU.x,
                y: UU.y,
                id: UU.id,
                debugData: gU
              }
            } else gU.positions.forEach((FU => {
              const tU = {
                doAction: () => {
                  this.moveAndHover(FU.x, FU.y, FU.id, uU, gU)
                },
                delay: FU.timeOffset + UU.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(tU)
            })), this.timer.addAction({
              doAction() {},
              delay: UU.delay - (null == (FU = gU.positions[0]) ? void 0 : FU.timeOffset)
            });
            break;
          case Jp.MouseInteraction: {
            if (-1 === gU.id) break;
            const UU = new Event(cU(Sp[gU.type])),
              FU = this.mirror.rgU(gU.id);
            if (!FU) return this.debugNodeNotFound(gU, gU.id);
            this.emitter.emit(rp.MouseInteraction, {
              type: gU.type,
              target: FU
            });
            const {
              triggerFocus: tU
            } = this.config;
            switch (gU.type) {
              case Sp.Blur:
                "blur" in FU && FU.blur();
                break;
              case Sp.Focus:
                tU && FU.focus && FU.focus({
                  preventScroll: !0
                });
                break;
              case Sp.Click:
              case Sp.TouchStart:
              case Sp.TouchEnd:
              case Sp.MouseDown:
              case Sp.MouseUp:
                uU ? (gU.type === Sp.TouchStart ? this.touchActive = !0 : gU.type === Sp.TouchEnd && (this.touchActive = !1), gU.type === Sp.MouseDown ? this.lastMouseDownEvent = [FU, UU] : gU.type === Sp.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: gU.x || 0,
                  y: gU.y || 0,
                  id: gU.id,
                  debugData: gU
                }) : (gU.type === Sp.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(gU.x || 0, gU.y || 0, gU.id, uU, gU), gU.type === Sp.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : gU.type === Sp.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : gU.type === Sp.TouchEnd ? this.mouse.classList.remove("touch-active") : FU.dispatchEvent(UU));
                break;
              case Sp.TouchCancel:
                uU ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                FU.dispatchEvent(UU)
            }
            break
          }
          case Jp.Scroll:
            if (-1 === gU.id) break;
            if (this.usingVirtualDom) {
              const UU = this.virtualDom.mirror.rgU(gU.id);
              if (!UU) return this.debugNodeNotFound(gU, gU.id);
              UU.scrollData = gU;
              break
            }
            this.applyScroll(gU, uU);
            break;
          case Jp.ViewportResize:
            this.emitter.emit(rp.Resize, {
              width: gU.width,
              height: gU.height
            });
            break;
          case Jp.Input:
            if (-1 === gU.id) break;
            if (this.usingVirtualDom) {
              const UU = this.virtualDom.mirror.rgU(gU.id);
              if (!UU) return this.debugNodeNotFound(gU, gU.id);
              UU.inputData = gU;
              break
            }
            this.applyInput(gU);
            break;
          case Jp.MediaInteraction: {
            const uU = this.usingVirtualDom ? this.virtualDom.mirror.rgU(gU.id) : this.mirror.rgU(gU.id);
            if (!uU) return this.debugNodeNotFound(gU, gU.id);
            const FU = uU,
              {
                events: tU
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: FU,
              timeOffset: UU.timestamp - tU[0].timestamp,
              mutation: gU
            });
            break
          }
          case Jp.StyleSheetRule:
          case Jp.StyleDeclaration:
            this.usingVirtualDom ? gU.styleId ? this.constructedStyleMutations.push(gU) : gU.id && (null == (tU = this.virtualDom.mirror.rgU(gU.id)) || tU.rules.push(gU)) : this.applyStyleSheetMutation(gU);
            break;
          case Jp.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const uU = this.virtualDom.mirror.rgU(gU.id);
              if (!uU) return this.debugNodeNotFound(gU, gU.id);
              uU.canvasMutations.push({
                event: UU,
                mutation: gU
              })
            } else {
              const uU = this.mirror.rgU(gU.id);
              if (!uU) return this.debugNodeNotFound(gU, gU.id);
              aN({
                event: UU,
                mutation: gU,
                target: uU,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Jp.Font:
            try {
              const UU = new FontFace(gU.family, gU.buffer ? new Uint8Array(JSON.parse(gU.fontSource)) : gU.fontSource, gU.descriptors);
              null == (aU = this.iframe.contentDocument) || aU.fonts.add(UU)
            } catch (pU) {
              this.warn(pU)
            }
            break;
          case Jp.Selection:
            if (uU) {
              this.lastSelectionData = gU;
              break
            }
            this.applySelection(gU);
            break;
          case Jp.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(gU) : this.applyAdoptedStyleSheet(gU)
        }
      }
      applyMutation(UU, uU) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && uU && (this.usingVirtualDom = !0, rg(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const NU in this.legacy_missingNodeRetryMap) try {
            const UU = this.legacy_missingNodeRetryMap[NU],
              uU = Qg(UU.node, this.virtualDom, this.mirror);
            uU && (UU.node = uU)
          } catch (nU) {
            this.warn(nU)
          }
        const FU = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        UU.removes = UU.removes.filter((uU => !!FU.rgU(uU.id) || (this.warnNodeNotFound(UU, uU.id), !1))), UU.removes.forEach((uU => {
          var tU;
          const aU = FU.rgU(uU.id);
          if (!aU) return;
          let gU = FU.rgU(uU.parentId);
          if (!gU) return this.warnNodeNotFound(UU, uU.parentId);
          if (uU.isShadow && vp(gU) && (gU = gU.shadowRoot), FU.removeNodeFromMap(aU), gU) try {
            gU.removeChild(aU), this.usingVirtualDom && "#text" === aU.nodeName && "STYLE" === gU.nodeName && (null == (tU = gU.rules) ? void 0 : tU.length) > 0 && (gU.rules = [])
          } catch (nU) {
            if (!(nU instanceof DOMException)) throw nU;
            this.warn("parent could not remove child in mutation", gU, aU, UU)
          }
        }));
        const tU = {
            ...this.legacy_missingNodeRetryMap
          },
          aU = [],
          gU = UU => {
            var uU, gU;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let pU = FU.rgU(UU.parentId);
            if (!pU) return UU.node.type === Ip.Document ? this.newDocumentQueue.push(UU) : aU.push(UU);
            UU.node.isShadow && (vp(pU) || pU.attachShadow({
              mode: "open"
            }), pU = pU.shadowRoot);
            let nU = null,
              NU = null;
            if (UU.previousId && (nU = FU.rgU(UU.previousId)), UU.nextId && (NU = FU.rgU(UU.nextId)), (UU => {
                let uU = null;
                return UU.nextId && (uU = FU.rgU(UU.nextId)), null !== UU.nextId && void 0 !== UU.nextId && -1 !== UU.nextId && !uU
              })(UU)) return aU.push(UU);
            if (UU.node.rootId && !FU.rgU(UU.node.rootId)) return;
            const dU = UU.node.rootId ? FU.rgU(UU.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (bp(pU, FU)) return void this.attachDocumentToIframe(UU, pU);
            const AU = (UU, uU) => {
                if (!this.usingVirtualDom) {
                  pN(UU);
                  for (const FU of this.config.plugins || []) FU.onBuild && FU.onBuild(UU, {
                    id: uU,
                    replayer: this
                  })
                }
              },
              oU = tt(UU.node, {
                doc: dU,
                mirror: FU,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: AU
              });
            if (-1 === UU.previousId || -1 === UU.nextId) return void(tU[UU.node.id] = {
              node: oU,
              mutation: UU
            });
            const WU = FU.getMeta(pU);
            if (WU && WU.type === Ip.Element && UU.node.type === Ip.Text) {
              const UU = Array.isArray(pU.childNodes) ? pU.childNodes : Array.from(pU.childNodes);
              if ("textarea" === WU.tagName)
                for (const uU of UU) uU.nodeType === pU.TEXT_NODE && pU.removeChild(uU);
              else if ("style" === WU.tagName && 1 === UU.length)
                for (const uU of UU) uU.nodeType !== pU.TEXT_NODE || FU.hasNode(uU) || (oU.textContent = uU.textContent, pU.removeChild(uU))
            } else if ((null == WU ? void 0 : WU.type) === Ip.Document) {
              const FU = pU;
              UU.node.type === Ip.DocumentType && (null == (uU = FU.childNodes[0]) ? void 0 : uU.nodeType) === Node.DOCUMENT_TYPE_NODE && FU.removeChild(FU.childNodes[0]), "HTML" === oU.nodeName && FU.documentElement && FU.removeChild(FU.documentElement)
            }
            if (nU && nU.nextSibling && nU.nextSibling.parentNode ? pU.insertBefore(oU, nU.nextSibling) : NU && NU.parentNode ? pU.contains(NU) ? pU.insertBefore(oU, NU) : pU.insertBefore(oU, null) : pU.appendChild(oU), AU(oU, UU.node.id), this.usingVirtualDom && "#text" === oU.nodeName && "STYLE" === pU.nodeName && (null == (gU = pU.rules) ? void 0 : gU.length) > 0 && (pU.rules = []), bp(oU, this.mirror)) {
              const UU = this.mirror.getId(oU),
                uU = this.newDocumentQueue.find((uU => uU.parentId === UU));
              uU && (this.attachDocumentToIframe(uU, oU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== uU)))
            }(UU.previousId || UU.nextId) && this.legacy_resolveMissingNode(tU, pU, oU, UU)
          };
        UU.adds.forEach((UU => {
          gU(UU)
        }));
        const pU = Date.now();
        for (; aU.length;) {
          const UU = Lp(aU);
          if (aU.length = 0, Date.now() - pU > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", UU);
            break
          }
          for (const uU of UU) {
            FU.rgU(uU.value.parentId) ? ep(uU, (UU => {
              gU(UU)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", uU)
          }
        }
        Object.keys(tU).length && Object.assign(this.legacy_missingNodeRetryMap, tU), Gp(UU.texts).forEach((uU => {
          var tU;
          const aU = FU.rgU(uU.id);
          if (!aU) {
            if (UU.removes.find((UU => UU.id === uU.id))) return;
            return this.warnNodeNotFound(UU, uU.id)
          }
          const gU = aU.parentElement;
          if (uU.value && gU && "STYLE" === gU.tagName ? aU.textContent = wF(uU.value, this.cache) : aU.textContent = uU.value, this.usingVirtualDom) {
            const UU = aU.parentNode;
            (null == (tU = null == UU ? void 0 : UU.rules) ? void 0 : tU.length) > 0 && (UU.rules = [])
          }
        })), UU.attributes.forEach((uU => {
          var tU;
          const aU = FU.rgU(uU.id);
          if (!aU) {
            if (UU.removes.find((UU => UU.id === uU.id))) return;
            return this.warnNodeNotFound(UU, uU.id)
          }
          for (const UU in uU.attributes)
            if ("string" === typeof UU) {
              const pU = uU.attributes[UU];
              if (null === pU) aU.removeAttribute(UU), "open" === UU && nN(aU, uU);
              else if ("string" === typeof pU) try {
                if ("_cssText" === UU && ("LINK" === aU.nodeName || "STYLE" === aU.nodeName)) try {
                  const UU = FU.getMeta(aU),
                    tU = tt({
                      ...UU,
                      attributes: {
                        ...UU.attributes,
                        ...uU.attributes
                      }
                    }, {
                      doc: aU.ownerDocument,
                      mirror: FU,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(UU.attributes, uU.attributes);
                  const gU = aU.nextSibling,
                    pU = aU.parentNode;
                  if (tU && pU) {
                    pU.removeChild(aU), pU.insertBefore(tU, gU), FU.replace(uU.id, tU);
                    break
                  }
                } catch (gU) {}
                if ("value" === UU && "TEXTAREA" === aU.nodeName) {
                  const UU = aU;
                  UU.childNodes.forEach((uU => UU.removeChild(uU)));
                  const uU = null == (tU = aU.ownerDocument) ? void 0 : tU.createTextNode(pU);
                  uU && UU.appendChild(uU)
                } else aU.setAttribute(UU, pU);
                "rr_open_mode" === UU && "DIALOG" === aU.nodeName && pN(aU, uU)
              } catch (nU) {
                this.warn("An error occurred may due to the checkout feature.", nU)
              } else if ("style" === UU) {
                const UU = pU,
                  uU = aU;
                for (const FU in UU)
                  if (!1 === UU[FU]) uU.style.removeProperty(FU);
                  else if (UU[FU] instanceof Array) {
                  const tU = UU[FU];
                  uU.style.setProperty(FU, tU[0], tU[1])
                } else {
                  const tU = UU[FU];
                  uU.style.setProperty(FU, tU)
                }
              }
            }
        }))
      }
      applyScroll(UU, uU) {
        var FU, tU;
        const aU = this.mirror.rgU(UU.id);
        if (!aU) return this.debugNodeNotFound(UU, UU.id);
        const gU = this.mirror.getMeta(aU);
        if (aU === this.iframe.contentDocument) null == (FU = this.iframe.contentWindow) || FU.scrollTo({
          top: UU.y,
          left: UU.x,
          behavior: uU ? "auto" : "smooth"
        });
        else if ((null == gU ? void 0 : gU.type) === Ip.Document) null == (tU = aU.defaultView) || tU.scrollTo({
          top: UU.y,
          left: UU.x,
          behavior: uU ? "auto" : "smooth"
        });
        else try {
          aU.scrollTo({
            top: UU.y,
            left: UU.x,
            behavior: uU ? "auto" : "smooth"
          })
        } catch (pU) {}
      }
      applyInput(UU) {
        const uU = this.mirror.rgU(UU.id);
        if (!uU) return this.debugNodeNotFound(UU, UU.id);
        try {
          uU.checked = UU.isChecked, uU.value = UU.text
        } catch (FU) {}
      }
      applySelection(UU) {
        try {
          const uU = new Set,
            FU = UU.Ie.map((UU => {
              let {
                start: FU,
                startOffset: tU,
                end: aU,
                endOffset: gU
              } = UU;
              const pU = this.mirror.rgU(FU),
                nU = this.mirror.rgU(aU);
              if (!pU || !nU) return;
              const NU = new Range;
              NU.setStart(pU, tU), NU.setEnd(nU, gU);
              const dU = pU.ownerDocument,
                AU = null == dU ? void 0 : dU.getSelection();
              return AU && uU.add(AU), {
                range: NU,
                selection: AU
              }
            }));
          uU.forEach((UU => UU.removeAllRanges())), FU.forEach((UU => {
            var uU;
            return UU && (null == (uU = UU.selection) ? void 0 : uU.addRange(UU.range))
          }))
        } catch (uU) {}
      }
      applyStyleSheetMutation(UU) {
        var uU;
        let FU = null;
        UU.styleId ? FU = this.styleMirror.getStyle(UU.styleId) : UU.id && (FU = (null == (uU = this.mirror.rgU(UU.id)) ? void 0 : uU.sheet) || null), FU && (UU.source === Jp.StyleSheetRule ? this.applyStyleSheetRule(UU, FU) : UU.source === Jp.StyleDeclaration && this.applyStyleDeclaration(UU, FU))
      }
      applyStyleSheetRule(UU, uU) {
        var FU, tU, aU, gU;
        if (null == (FU = UU.adds) || FU.forEach((UU => {
            let {
              rule: FU,
              index: tU
            } = UU;
            try {
              if (Array.isArray(tU)) {
                const {
                  positions: UU,
                  index: aU
                } = sp(tU), gU = ip(uU.cssRules, UU);
                null == gU || gU.insertRule(FU, aU)
              } else {
                const UU = void 0 === tU ? void 0 : Math.min(tU, uU.cssRules.length);
                null == uU || uU.insertRule(FU, UU)
              }
            } catch (aU) {}
          })), null == (tU = UU.removes) || tU.forEach((UU => {
            let {
              index: FU
            } = UU;
            try {
              if (Array.isArray(FU)) {
                const {
                  positions: UU,
                  index: tU
                } = sp(FU), aU = ip(uU.cssRules, UU);
                null == aU || aU.deleteRule(tU || 0)
              } else null == uU || uU.deleteRule(FU)
            } catch (tU) {}
          })), "string" === typeof UU.replace) try {
          null == (aU = uU.replace) || aU.call(uU, UU.replace)
        } catch (pU) {}
        if ("string" === typeof UU.replaceSync) try {
          null == (gU = uU.replaceSync) || gU.call(uU, UU.replaceSync)
        } catch (pU) {}
      }
      applyStyleDeclaration(UU, uU) {
        if (UU.set) {
          const FU = ip(uU.rules, UU.index);
          (null == FU ? void 0 : FU.style) && FU.style.setProperty(UU.set.property, UU.set.value, UU.set.priority)
        }
        if (UU.remove) {
          const FU = ip(uU.rules, UU.index);
          (null == FU ? void 0 : FU.style) && FU.style.removeProperty(UU.remove.property)
        }
      }
      applyAdoptedStyleSheet(UU) {
        var uU;
        const FU = this.mirror.rgU(UU.id);
        if (!FU) return;
        null == (uU = UU.styles) || uU.forEach((UU => {
          var uU;
          let tU = null,
            aU = null;
          if (vp(FU) ? aU = (null == (uU = FU.ownerDocument) ? void 0 : uU.defaultView) || null : "#document" === FU.nodeName && (aU = FU.defaultView), aU) try {
            tU = new aU.CSSStyleSheet, this.styleMirror.add(tU, UU.styleId), this.applyStyleSheetRule({
              source: Jp.StyleSheetRule,
              adds: UU.rules
            }, tU)
          } catch (gU) {}
        }));
        let tU = 0;
        const aU = (UU, uU) => {
          const FU = uU.map((UU => this.styleMirror.getStyle(UU))).filter((UU => null !== UU));
          vp(UU) ? UU.shadowRoot.adoptedStyleSheets = FU : "#document" === UU.nodeName && (UU.adoptedStyleSheets = FU), FU.length !== uU.length && tU < 10 && (setTimeout((() => aU(UU, uU)), 0 + 100 * tU), tU++)
        };
        aU(FU, UU.styleIds)
      }
      legacy_resolveMissingNode(UU, uU, FU, tU) {
        const {
          previousId: aU,
          nextId: gU
        } = tU, pU = aU && UU[aU], nU = gU && UU[gU];
        if (pU) {
          const {
            node: tU,
            mutation: aU
          } = pU;
          uU.insertBefore(tU, FU), delete UU[aU.node.id], delete this.legacy_missingNodeRetryMap[aU.node.id], (aU.previousId || aU.nextId) && this.legacy_resolveMissingNode(UU, uU, tU, aU)
        }
        if (nU) {
          const {
            node: tU,
            mutation: aU
          } = nU;
          uU.insertBefore(tU, FU.nextSibling), delete UU[aU.node.id], delete this.legacy_missingNodeRetryMap[aU.node.id], (aU.previousId || aU.nextId) && this.legacy_resolveMissingNode(UU, uU, tU, aU)
        }
      }
      moveAndHover(UU, uU, FU, tU, aU) {
        const gU = this.mirror.rgU(FU);
        if (!gU) return this.debugNodeNotFound(aU, FU);
        const pU = Cp(gU, this.iframe),
          nU = UU * pU.absoluteScale + pU.x,
          NU = uU * pU.absoluteScale + pU.y;
        this.mouse.style.left = `${nU}px`, this.mouse.style.top = `${NU}px`, tU || this.drawMouseTail({
          x: nU,
          y: NU
        }), this.hoverElements(gU)
      }
      drawMouseTail(UU) {
        if (!this.mouseTail) return;
        const {
          lineCap: uU,
          lineWidth: FU,
          strokeStyle: tU,
          duration: aU
        } = !0 === this.config.mouseTail ? AN : Object.assign({}, AN, this.config.mouseTail), gU = () => {
          if (!this.mouseTail) return;
          const UU = this.mouseTail.getContext("2d");
          UU && this.tailPositions.length && (UU.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), UU.beginPath(), UU.lineWidth = FU, UU.lineCap = uU, UU.strokeStyle = tU, UU.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((uU => UU.lineTo(uU.x, uU.y))), UU.stroke())
        };
        this.tailPositions.push(UU), gU(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((uU => uU !== UU)), gU()
        }), aU / this.speedService.state.context.timer.speed)
      }
      hoverElements(UU) {
        var uU;
        null == (uU = this.lastHoveredRootNode || this.iframe.contentDocument) || uU.querySelectorAll(".\\:hover").forEach((UU => {
          UU.classList.remove(":hover")
        })), this.lastHoveredRootNode = UU.getRootNode();
        let FU = UU;
        for (; FU;) FU.classList && FU.classList.add(":hover"), FU = FU.parentElement
      }
      isUserInteraction(UU) {
        return UU.type === zp.IncrementalSnapshot && (UU.data.source > Jp.Mutation && UU.data.source <= Jp.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(rp.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(UU, uU) {
        this.warn(`Node with id '${uU}' not found. `, UU)
      }
      warnCanvasMutationFailed(UU, uU) {
        this.warn("Has error on canvas update", uU, "canvas mutation:", UU)
      }
      debugNodeNotFound(UU, uU) {
        this.debug(`Node with id '${uU}' not found. `, UU)
      }
      warn() {
        if (this.config.showWarning) {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          this.config.logger.warn(dN, ...uU)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          this.config.logger.log(dN, ...uU)
        }
      }
    }
    const {
      addCustomEvent: KN
    } = Sn, {
      freezePage: xN
    } = Sn, {
      takeFullSnapshot: LN
    } = Sn
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);