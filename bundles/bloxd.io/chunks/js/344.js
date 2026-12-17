/*! For license information please see a7xjci.344.6574e76a.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  44058: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => Zp,
      i: () => rp,
      j: () => Yp,
      m: () => uT
    });
    var nU, FU = Object.defineProperty,
      OU = (UU, jU, eU) => ((UU, jU, eU) => jU in UU ? FU(UU, jU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eU
      }) : UU[jU] = eU)(UU, "symbol" !== typeof jU ? jU + "" : jU, eU),
      pU = Object.defineProperty,
      KU = (UU, jU, eU) => ((UU, jU, eU) => jU in UU ? pU(UU, jU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eU
      }) : UU[jU] = eU)(UU, "symbol" !== typeof jU ? jU + "" : jU, eU),
      TU = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(TU || {});
    const wU = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      qU = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      uU = {},
      AU = {};

    function lU(UU) {
      if (uU[UU]) return uU[UU];
      const jU = globalThis[UU],
        eU = jU.prototype,
        nU = UU in wU ? wU[UU] : void 0,
        FU = Boolean(nU && nU.every((UU => {
          var jU, nU;
          return Boolean(null == (nU = null == (jU = Object.getOwnPropertyDescriptor(eU, UU)) ? void 0 : jU.get) ? void 0 : nU.toString().includes("[native code]"))
        }))),
        OU = UU in qU ? qU[UU] : void 0,
        pU = Boolean(OU && OU.every((UU => {
          var jU;
          return "function" === typeof eU[UU] && (null == (jU = eU[UU]) ? void 0 : jU.toString().includes("[native code]"))
        })));
      if (FU && pU && !globalThis.Zone) return uU[UU] = jU.prototype, jU.prototype;
      try {
        const nU = document.createElement("iframe");
        nU.style.display = "none", document.body.appendChild(nU);
        const FU = nU.contentWindow;
        if (!FU) return jU.prototype;
        const OU = FU[UU].prototype;
        if (!OU) return nU.remove(), eU;
        const pU = navigator.userAgent;
        return pU.includes("Safari") && !pU.includes("Chrome") ? (nU.classList.add("rr-block"), nU.setAttribute("__rrwebUntaintedMutationObserver", ""), AU[UU] = () => nU.remove()) : nU.remove(), uU[UU] = OU
      } catch {
        return eU
      }
    }
    const JU = {};

    function WU(UU, jU, eU) {
      var nU, FU;
      const OU = null == (nU = JU[UU]) ? void 0 : nU[eU];
      if (OU) return OU.call(jU);
      const pU = lU(UU),
        KU = null == (FU = Object.getOwnPropertyDescriptor(pU, eU)) ? void 0 : FU.get;
      return KU ? ((JU[UU] || (JU[UU] = {}))[eU] = KU, KU.call(jU)) : jU[eU]
    }
    const aU = {};

    function zU(UU, jU, eU) {
      const nU = `${UU}.${String(eU)}`;
      if (aU[nU]) return aU[nU].bind(jU);
      const FU = lU(UU)[eU];
      return "function" !== typeof FU ? jU[eU] : (aU[nU] = FU, FU.bind(jU))
    }
    let fU = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (fU = () => (new Date).getTime());
    const tU = {
      ownerDocument: function(UU) {
        return WU("Node", UU, "ownerDocument")
      },
      childNodes: function(UU) {
        return WU("Node", UU, "childNodes")
      },
      parentNode: function(UU) {
        return WU("Node", UU, "parentNode")
      },
      parentElement: function(UU) {
        return WU("Node", UU, "parentElement")
      },
      textContent: function(UU) {
        return WU("Node", UU, "textContent")
      },
      firstChild: function(UU) {
        return WU("Node", UU, "firstChild")
      },
      lastChild: function(UU) {
        return WU("Node", UU, "lastChild")
      },
      nextSibling: function(UU) {
        return WU("Node", UU, "nextSibling")
      },
      previousSibling: function(UU) {
        return WU("Node", UU, "previousSibling")
      },
      contains: function(UU, jU) {
        return zU("Node", UU, "contains")(jU)
      },
      getRootNode: function(UU) {
        return zU("Node", UU, "getRootNode")()
      },
      host: function(UU) {
        return UU && "host" in UU ? WU("ShadowRoot", UU, "host") : null
      },
      styleSheets: function(UU) {
        return UU.styleSheets
      },
      shadowRoot: function(UU) {
        return UU && "shadowRoot" in UU ? WU("Element", UU, "shadowRoot") : null
      },
      querySelector: function(UU, jU) {
        return WU("Element", UU, "querySelector")(jU)
      },
      querySelectorAll: function(UU, jU) {
        return WU("Element", UU, "querySelectorAll")(jU)
      },
      nowTimestamp: fU,
      mutationObserverCtor: function() {
        return [lU("MutationObserver").constructor, AU.MutationObserver ?? (() => {})]
      },
      patch: function(UU, jU, eU) {
        try {
          if (!(jU in UU)) return () => {};
          const nU = UU[jU],
            FU = eU(nU);
          return "function" === typeof FU && (FU.prototype = FU.prototype || {}, Object.defineProperties(FU, {
            __rrweb_original__: {
              enumerable: !1,
              value: nU
            }
          })), UU[jU] = FU, () => {
            UU[jU] = nU
          }
        } catch {
          return () => {}
        }
      }
    };

    function HU(UU) {
      return UU.nodeType === UU.ELEMENT_NODE
    }

    function DU(UU) {
      const jU = UU && "host" in UU && "mode" in UU && tU.host(UU) || null;
      return Boolean(jU && "shadowRoot" in jU && tU.shadowRoot(jU) === UU)
    }

    function RU(UU) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(UU)
    }

    function LU(UU) {
      try {
        const eU = UU.rules || UU.cssRules;
        if (!eU) return null;
        let nU = UU.href;
        !nU && UU.ownerNode && (nU = UU.ownerNode.baseURI);
        const FU = Array.from(eU, (UU => SU(UU, nU))).join("");
        return (jU = FU).includes(" background-clip: text;") && !jU.includes(" -webkit-background-clip: text;") && (jU = jU.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), jU
      } catch (eU) {
        return null
      }
      var jU
    }

    function SU(UU, jU) {
      if (function(UU) {
          return "styleSheet" in UU
        }(UU)) {
        let jU;
        try {
          jU = LU(UU.styleSheet) || function(UU) {
            const {
              cssText: jU
            } = UU;
            if (jU.split('"').length < 3) return jU;
            const eU = ["@import", `url(${JSON.stringify(UU.href)})`];
            return "" === UU.layerName ? eU.push("layer") : UU.layerName && eU.push(`layer(${UU.layerName})`), UU.supportsText && eU.push(`supports(${UU.supportsText})`), UU.media.length && eU.push(UU.media.mediaText), eU.join(" ") + ";"
          }(UU)
        } catch (eU) {
          jU = UU.cssText
        }
        return UU.styleSheet.href ? hU(jU, UU.styleSheet.href) : jU
      } {
        let eU = UU.cssText;
        return function(UU) {
          return "selectorText" in UU
        }(UU) && UU.selectorText.includes(":") && (eU = function(UU) {
          const jU = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return UU.replace(jU, "$1\\$2")
        }(eU)), jU ? hU(eU, jU) : eU
      }
    }
    class cU {
      constructor() {
        KU(this, "idNodeMap", new Map), KU(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var jU;
        if (!UU) return -1;
        return (null == (jU = this.getMeta(UU)) ? void 0 : jU.id) ?? -1
      }
      sG(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const jU = this.getId(UU);
        this.idNodeMap.delete(jU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, jU) {
        const eU = jU.id;
        this.idNodeMap.set(eU, UU), this.nodeMetaMap.set(UU, jU)
      }
      replace(UU, jU) {
        const eU = this.sG(UU);
        if (eU) {
          const UU = this.nodeMetaMap.get(eU);
          UU && this.nodeMetaMap.set(jU, UU)
        }
        this.idNodeMap.set(UU, jU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function NU() {
      return new cU
    }

    function XU(UU) {
      let {
        element: jU,
        maskInputOptions: eU,
        tagName: nU,
        type: FU,
        value: OU,
        maskInputFn: pU
      } = UU, KU = OU || "";
      const TU = FU && oU(FU);
      return (eU[nU.toLowerCase()] || TU && eU[TU]) && (KU = pU ? pU(KU, jU) : "*".repeat(KU.length)), KU
    }

    function oU(UU) {
      return UU.toLowerCase()
    }
    const EU = "__rrweb_original__";

    function BU(UU) {
      const jU = UU.type;
      return UU.hasAttribute("data-rr-is-password") ? "password" : jU ? oU(jU) : null
    }

    function ZU(UU, jU) {
      let eU;
      try {
        eU = new URL(UU, jU ?? window.location.href)
      } catch (FU) {
        return null
      }
      const nU = eU.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == nU ? void 0 : nU[1]) ?? null
    }
    const rU = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      YU = /^(?:[a-z+]+:)?\/\//i,
      IU = /^www\..*/i,
      GU = /^(data:)([^,]*),(.*)/i;

    function hU(UU, jU) {
      return (UU || "").replace(rU, ((UU, eU, nU, FU, OU, pU) => {
        const KU = nU || OU || pU,
          TU = eU || FU || "";
        if (!KU) return UU;
        if (YU.test(KU) || IU.test(KU)) return `url(${TU}${KU}${TU})`;
        if (GU.test(KU)) return `url(${TU}${KU}${TU})`;
        if ("/" === KU[0]) return `url(${TU}${function(UU){let jU="";return jU=UU.indexOf("//")>-1?UU.split("/").slice(0,3).join("/"):UU.split("/")[0],jU=jU.split("?")[0],jU}(jU)+KU}${TU})`;
        const wU = KU.split("#")[0],
          qU = KU.substring(wU.length),
          uU = jU.split("#")[0].split("/"),
          AU = wU.split("/");
        uU.pop();
        for (const jU of AU) "." !== jU && (".." === jU ? uU.pop() : uU.push(jU));
        return `url(${TU}${uU.join("/")}${qU}${TU})`
      }))
    }
    const VU = "(?:/\\*[^*]*\\*/)|[\\s;]",
      yU = new RegExp(`${VU}|\\b(0)px?`, "g"),
      iU = new RegExp(VU, "g");

    function gU(UU) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? UU.replace(iU, "") : UU.replace(yU, "$1")
    }

    function QU(UU, jU) {
      return function(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = Array.from(jU.childNodes),
          FU = [];
        let OU = 0;
        if (nU.length > 1 && UU && "string" === typeof UU) {
          let jU = gU(UU, eU);
          const pU = jU.length / UU.length;
          for (let KU = 1; KU < nU.length; KU++)
            if (nU[KU].textContent && "string" === typeof nU[KU].textContent) {
              const TU = gU(nU[KU].textContent, eU),
                wU = 100;
              let qU = 3;
              for (; qU < TU.length && (TU[qU].match(/[a-zA-Z0-9]/) || -1 !== TU.indexOf(TU.substring(0, qU), 1)); qU++);
              for (; qU < TU.length; qU++) {
                let uU = TU.substring(0, qU),
                  AU = jU.split(uU),
                  lU = -1;
                if (2 === AU.length) lU = AU[0].length;
                else if (AU.length > 2 && "" === AU[0] && "" !== nU[KU - 1].textContent) lU = jU.indexOf(uU, 1);
                else if (1 === AU.length) {
                  if (uU = uU.substring(0, uU.length - 1), AU = jU.split(uU), AU.length <= 1) return FU.push(UU), FU;
                  qU = wU + 1
                } else qU === TU.length - 1 && (lU = jU.indexOf(uU));
                if (AU.length >= 2 && qU > wU) {
                  const UU = nU[KU - 1].textContent;
                  if (UU && "string" === typeof UU) {
                    const eU = gU(UU).length;
                    lU = jU.indexOf(uU, eU)
                  } - 1 === lU && (lU = AU[0].length)
                }
                if (-1 !== lU) {
                  let KU = Math.floor(lU / pU);
                  for (; KU > 0 && KU < UU.length;) {
                    if (OU += 1, OU > 50 * nU.length) return FU.push(UU), FU;
                    const TU = gU(UU.substring(0, KU), eU);
                    if (TU.length === lU) {
                      FU.push(UU.substring(0, KU)), UU = UU.substring(KU), jU = jU.substring(lU);
                      break
                    }
                    TU.length < lU ? KU += Math.max(1, Math.floor((lU - TU.length) / pU)) : KU -= Math.max(1, Math.floor((TU.length - lU) * pU))
                  }
                  break
                }
              }
            }
        }
        return FU.push(UU), FU
      }(UU, jU).join("/* rr_split */")
    }
    let CU = 1;
    const mU = new RegExp("[^a-z0-9-_:]");

    function kU() {
      return CU++
    }
    let sU, bU;
    const MU = /^[^ \t\n\r\u000c]+/,
      xU = /^[, \t\n\r\u000c]+/;
    const vU = new WeakMap;

    function PU(UU, jU) {
      return jU && "" !== jU.trim() ? Uj(UU, jU) : jU
    }

    function dU(UU) {
      return Boolean("svg" === UU.tagName || UU.ownerSVGElement)
    }

    function Uj(UU, jU) {
      let eU = vU.get(UU);
      if (eU || (eU = UU.createElement("a"), vU.set(UU, eU)), jU) {
        if (jU.startsWith("blob:") || jU.startsWith("data:")) return jU
      } else jU = "";
      return eU.setAttribute("href", jU), eU.href
    }

    function jj(UU, jU, eU, nU) {
      return nU ? "src" === eU || "href" === eU && ("use" !== jU || "#" !== nU[0]) || "xlink:href" === eU && "#" !== nU[0] || "background" === eU && ["table", "td", "th"].includes(jU) ? PU(UU, nU) : "srcset" === eU ? function(UU, jU) {
        if ("" === jU.trim()) return jU;
        let eU = 0;

        function nU(UU) {
          let nU;
          const FU = UU.exec(jU.substring(eU));
          return FU ? (nU = FU[0], eU += nU.length, nU) : ""
        }
        const FU = [];
        for (; nU(xU), !(eU >= jU.length);) {
          let OU = nU(MU);
          if ("," === OU.slice(-1)) OU = PU(UU, OU.substring(0, OU.length - 1)), FU.push(OU);
          else {
            let nU = "";
            OU = PU(UU, OU);
            let pU = !1;
            for (;;) {
              const UU = jU.charAt(eU);
              if ("" === UU) {
                FU.push((OU + nU).trim());
                break
              }
              if (pU) ")" === UU && (pU = !1);
              else {
                if ("," === UU) {
                  eU += 1, FU.push((OU + nU).trim());
                  break
                }
                "(" === UU && (pU = !0)
              }
              nU += UU, eU += 1
            }
          }
        }
        return FU.join(", ")
      }(UU, nU) : "style" === eU ? hU(nU, Uj(UU)) : "object" === jU && "data" === eU ? PU(UU, nU) : nU : nU
    }

    function ej(UU, jU, eU) {
      return ["video", "audio"].includes(UU) && "autoplay" === oU(jU)
    }

    function nj(UU, jU, eU) {
      if (!UU) return !1;
      if (UU.nodeType !== UU.ELEMENT_NODE) return !!eU && nj(tU.parentNode(UU), jU, eU);
      for (let nU = UU.classList.length; nU--;) {
        const eU = UU.classList[nU];
        if (jU.test(eU)) return !0
      }
      return !!eU && nj(tU.parentNode(UU), jU, eU)
    }

    function Fj(UU, jU, eU, nU) {
      let FU;
      if (HU(UU)) {
        if (FU = UU, !tU.childNodes(FU).length) return !1
      } else {
        if (null === tU.parentElement(UU)) return !1;
        FU = tU.parentElement(UU)
      }
      try {
        if ("string" === typeof jU) {
          if (nU) {
            if (FU.closest(`.${jU}`)) return !0
          } else if (FU.classList.contains(jU)) return !0
        } else if (nj(FU, jU, nU)) return !0;
        if (eU)
          if (nU) {
            if (FU.closest(eU)) return !0
          } else if (FU.matches(eU)) return !0
      } catch (OU) {}
      return !1
    }

    function Oj(UU, jU) {
      const {
        doc: eU,
        mirror: nU,
        blockClass: FU,
        blockSelector: OU,
        needsMask: pU,
        inlineStylesheet: KU,
        maskInputOptions: wU = {},
        maskTextFn: qU,
        maskInputFn: uU,
        dataURLOptions: AU = {},
        inlineImages: lU,
        recordCanvas: JU,
        keepIframeSrcFn: WU,
        newlyAddedElement: aU = !1,
        cssCaptured: zU = !1
      } = jU, fU = function(UU, jU) {
        if (!jU.hasNode(UU)) return;
        const eU = jU.getId(UU);
        return 1 === eU ? void 0 : eU
      }(eU, nU);
      switch (UU.nodeType) {
        case UU.DOCUMENT_NODE:
          return "CSS1Compat" !== UU.compatMode ? {
            type: TU.Document,
            childNodes: [],
            compatMode: UU.compatMode
          } : {
            type: TU.Document,
            childNodes: []
          };
        case UU.DOCUMENT_TYPE_NODE:
          return {
            type: TU.DocumentType, name: UU.name, publicId: UU.publicId, systemId: UU.systemId, rootId: fU
          };
        case UU.ELEMENT_NODE:
          return function(UU, jU) {
            const {
              doc: eU,
              blockClass: nU,
              blockSelector: FU,
              inlineStylesheet: OU,
              maskInputOptions: pU = {},
              maskInputFn: KU,
              dataURLOptions: wU = {},
              inlineImages: qU,
              recordCanvas: uU,
              keepIframeSrcFn: AU,
              newlyAddedElement: lU = !1,
              rootId: JU
            } = jU, WU = function(UU, jU, eU) {
              try {
                if ("string" === typeof jU) {
                  if (UU.classList.contains(jU)) return !0
                } else
                  for (let eU = UU.classList.length; eU--;) {
                    const nU = UU.classList[eU];
                    if (jU.test(nU)) return !0
                  }
                if (eU) return UU.matches(eU)
              } catch (nU) {}
              return !1
            }(UU, nU, FU), aU = function(UU) {
              if (UU instanceof HTMLFormElement) return "form";
              const jU = oU(UU.tagName);
              return mU.test(jU) ? "div" : jU
            }(UU);
            let zU = {};
            const fU = UU.attributes.length;
            for (let TU = 0; TU < fU; TU++) {
              const jU = UU.attributes[TU];
              ej(aU, jU.name, jU.value) || (zU[jU.name] = jj(eU, aU, oU(jU.name), jU.value))
            }
            if ("link" === aU && OU) {
              const jU = Array.from(eU.styleSheets).find((jU => jU.href === UU.href));
              let nU = null;
              jU && (nU = LU(jU)), nU && (delete zU.rel, delete zU.href, zU._cssText = nU)
            }
            if ("style" === aU && UU.sheet) {
              let jU = LU(UU.sheet);
              jU && (UU.childNodes.length > 1 && (jU = QU(jU, UU)), zU._cssText = jU)
            }
            if (["input", "textarea", "select"].includes(aU)) {
              const jU = UU.value,
                eU = UU.checked;
              "radio" !== zU.type && "checkbox" !== zU.type && "submit" !== zU.type && "button" !== zU.type && jU ? zU.value = XU({
                element: UU,
                type: BU(UU),
                tagName: aU,
                value: jU,
                maskInputOptions: pU,
                maskInputFn: KU
              }) : eU && (zU.checked = eU)
            }
            "option" === aU && (UU.selected && !pU.select ? zU.selected = !0 : delete zU.selected);
            "dialog" === aU && UU.open && (zU.rr_open_mode = UU.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === aU && uU)
              if ("2d" === UU.__context)(function(UU) {
                const jU = UU.getContext("2d");
                if (!jU) return !0;
                for (let eU = 0; eU < UU.width; eU += 50)
                  for (let nU = 0; nU < UU.height; nU += 50) {
                    const FU = jU.getImageData,
                      OU = EU in FU ? FU[EU] : FU;
                    if (new Uint32Array(OU.call(jU, eU, nU, Math.min(50, UU.width - eU), Math.min(50, UU.height - nU)).data.buffer).some((UU => 0 !== UU))) return !1
                  }
                return !0
              })(UU) || (zU.rr_dataURL = UU.toDataURL(wU.type, wU.quality));
              else if (!("__context" in UU)) {
              const jU = UU.toDataURL(wU.type, wU.quality),
                nU = eU.createElement("canvas");
              nU.width = UU.width, nU.height = UU.height;
              jU !== nU.toDataURL(wU.type, wU.quality) && (zU.rr_dataURL = jU)
            }
            if ("img" === aU && qU) {
              sU || (sU = eU.createElement("canvas"), bU = sU.getContext("2d"));
              const jU = UU,
                nU = jU.currentSrc || jU.getAttribute("src") || "<unknown-src>",
                FU = jU.crossOrigin,
                OU = () => {
                  jU.removeEventListener("load", OU);
                  try {
                    sU.width = jU.naturalWidth, sU.height = jU.naturalHeight, bU.drawImage(jU, 0, 0), zU.rr_dataURL = sU.toDataURL(wU.type, wU.quality)
                  } catch (UU) {
                    if ("anonymous" !== jU.crossOrigin) return jU.crossOrigin = "anonymous", void(jU.complete && 0 !== jU.naturalWidth ? OU() : jU.addEventListener("load", OU));
                    console.warn(`Cannot inline img src=${nU}! Error: ${UU}`)
                  }
                  "anonymous" === jU.crossOrigin && (FU ? zU.crossOrigin = FU : jU.removeAttribute("crossorigin"))
                };
              jU.complete && 0 !== jU.naturalWidth ? OU() : jU.addEventListener("load", OU)
            }
            if (["audio", "video"].includes(aU)) {
              const jU = zU;
              jU.rr_mediaState = UU.paused ? "paused" : "played", jU.rr_mediaCurrentTime = UU.currentTime, jU.rr_mediaPlaybackRate = UU.playbackRate, jU.rr_mediaMuted = UU.muted, jU.rr_mediaLoop = UU.loop, jU.rr_mediaVolume = UU.volume
            }
            lU || (UU.scrollLeft && (zU.rr_scrollLeft = UU.scrollLeft), UU.scrollTop && (zU.rr_scrollTop = UU.scrollTop));
            if (WU) {
              const {
                width: jU,
                height: eU
              } = UU.getBoundingClientRect();
              zU = {
                class: zU.class,
                rr_width: `${jU}px`,
                rr_height: `${eU}px`
              }
            }
            "iframe" !== aU || AU(zU.src) || (UU.contentDocument || (zU.rr_src = zU.src), delete zU.src);
            let tU;
            try {
              customElements.get(aU) && (tU = !0)
            } catch (HU) {}
            return {
              type: TU.Element,
              tagName: aU,
              attributes: zU,
              childNodes: [],
              isSVG: dU(UU) || void 0,
              needBlock: WU,
              rootId: JU,
              isCustom: tU
            }
          }(UU, {
            doc: eU,
            blockClass: FU,
            blockSelector: OU,
            inlineStylesheet: KU,
            maskInputOptions: wU,
            maskInputFn: uU,
            dataURLOptions: AU,
            inlineImages: lU,
            recordCanvas: JU,
            keepIframeSrcFn: WU,
            newlyAddedElement: aU,
            rootId: fU
          });
        case UU.TEXT_NODE:
          return function(UU, jU) {
            const {
              needsMask: eU,
              maskTextFn: nU,
              rootId: FU,
              cssCaptured: OU
            } = jU, pU = tU.parentNode(UU), KU = pU && pU.tagName;
            let wU = "";
            const qU = "STYLE" === KU || void 0,
              uU = "SCRIPT" === KU || void 0;
            uU ? wU = "SCRIPT_PLACEHOLDER" : OU || (wU = tU.textContent(UU), qU && wU && (wU = hU(wU, Uj(jU.doc))));
            !qU && !uU && wU && eU && (wU = nU ? nU(wU, tU.parentElement(UU)) : wU.replace(/[\S]/g, "*"));
            return {
              type: TU.Text,
              textContent: wU || "",
              rootId: FU
            }
          }(UU, {
            doc: eU,
            needsMask: pU,
            maskTextFn: qU,
            rootId: fU,
            cssCaptured: zU
          });
        case UU.CDATA_SECTION_NODE:
          return {
            type: TU.CDATA, textContent: "", rootId: fU
          };
        case UU.COMMENT_NODE:
          return {
            type: TU.Comment, textContent: tU.textContent(UU) || "", rootId: fU
          };
        default:
          return !1
      }
    }

    function pj(UU) {
      return void 0 === UU || null === UU ? "" : UU.toLowerCase()
    }

    function Kj(UU) {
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

    function Tj(UU, jU) {
      const {
        doc: eU,
        mirror: nU,
        blockClass: FU,
        blockSelector: OU,
        maskTextClass: pU,
        maskTextSelector: KU,
        skipChild: wU = !1,
        inlineStylesheet: qU = !0,
        maskInputOptions: uU = {},
        maskTextFn: AU,
        maskInputFn: lU,
        slimDOMOptions: JU,
        dataURLOptions: WU = {},
        inlineImages: aU = !1,
        recordCanvas: zU = !1,
        onSerialize: fU,
        onIframeLoad: LU,
        iframeLoadTimeout: SU = 5e3,
        onStylesheetLoad: cU,
        stylesheetLoadTimeout: NU = 5e3,
        keepIframeSrcFn: XU = () => !1,
        newlyAddedElement: oU = !1,
        cssCaptured: EU = !1
      } = jU;
      let {
        needsMask: BU
      } = jU, {
        preserveWhiteSpace: rU = !0
      } = jU;
      if (!BU) {
        BU = Fj(UU, pU, KU, void 0 === BU)
      }
      const YU = Oj(UU, {
        doc: eU,
        mirror: nU,
        blockClass: FU,
        blockSelector: OU,
        needsMask: BU,
        inlineStylesheet: qU,
        maskInputOptions: uU,
        maskTextFn: AU,
        maskInputFn: lU,
        dataURLOptions: WU,
        inlineImages: aU,
        recordCanvas: zU,
        keepIframeSrcFn: XU,
        newlyAddedElement: oU,
        cssCaptured: EU
      });
      if (!YU) return console.warn(UU, "not serialized"), null;
      let IU;
      IU = nU.hasNode(UU) ? nU.getId(UU) : function(UU, jU) {
        if (jU.comment && UU.type === TU.Comment) return !0;
        if (UU.type === TU.Element) {
          if (jU.script && ("script" === UU.tagName || "link" === UU.tagName && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === UU.tagName && "prefetch" === UU.attributes.rel && "string" === typeof UU.attributes.href && "js" === ZU(UU.attributes.href))) return !0;
          if (jU.headFavicon && ("link" === UU.tagName && "shortcut icon" === UU.attributes.rel || "meta" === UU.tagName && (pj(UU.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === pj(UU.attributes.name) || "icon" === pj(UU.attributes.rel) || "apple-touch-icon" === pj(UU.attributes.rel) || "shortcut icon" === pj(UU.attributes.rel)))) return !0;
          if ("meta" === UU.tagName) {
            if (jU.headMetaDescKeywords && pj(UU.attributes.name).match(/^description|keywords$/)) return !0;
            if (jU.headMetaSocial && (pj(UU.attributes.property).match(/^(og|twitter|fb):/) || pj(UU.attributes.name).match(/^(og|twitter):/) || "pinterest" === pj(UU.attributes.name))) return !0;
            if (jU.headMetaRobots && ("robots" === pj(UU.attributes.name) || "googlebot" === pj(UU.attributes.name) || "bingbot" === pj(UU.attributes.name))) return !0;
            if (jU.headMetaHttpEquiv && void 0 !== UU.attributes["http-equiv"]) return !0;
            if (jU.headMetaAuthorship && ("author" === pj(UU.attributes.name) || "generator" === pj(UU.attributes.name) || "framework" === pj(UU.attributes.name) || "publisher" === pj(UU.attributes.name) || "progid" === pj(UU.attributes.name) || pj(UU.attributes.property).match(/^article:/) || pj(UU.attributes.property).match(/^product:/))) return !0;
            if (jU.headMetaVerification && ("google-site-verification" === pj(UU.attributes.name) || "yandex-verification" === pj(UU.attributes.name) || "csrf-token" === pj(UU.attributes.name) || "p:domain_verify" === pj(UU.attributes.name) || "verify-v1" === pj(UU.attributes.name) || "verification" === pj(UU.attributes.name) || "shopify-checkout-api-token" === pj(UU.attributes.name))) return !0
          }
        }
        return !1
      }(YU, JU) || !rU && YU.type === TU.Text && !YU.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : kU();
      const GU = Object.assign(YU, {
        id: IU
      });
      if (nU.add(UU, GU), -2 === IU) return null;
      fU && fU(UU);
      let hU = !wU;
      if (GU.type === TU.Element) {
        hU = hU && !GU.needBlock, delete GU.needBlock;
        const jU = tU.shadowRoot(UU);
        jU && RU(jU) && (GU.isShadowHost = !0)
      }
      if ((GU.type === TU.Document || GU.type === TU.Element) && hU) {
        JU.headWhitespace && GU.type === TU.Element && "head" === GU.tagName && (rU = !1);
        const jU = {
          doc: eU,
          mirror: nU,
          blockClass: FU,
          blockSelector: OU,
          needsMask: BU,
          maskTextClass: pU,
          maskTextSelector: KU,
          skipChild: wU,
          inlineStylesheet: qU,
          maskInputOptions: uU,
          maskTextFn: AU,
          maskInputFn: lU,
          slimDOMOptions: JU,
          dataURLOptions: WU,
          inlineImages: aU,
          recordCanvas: zU,
          preserveWhiteSpace: rU,
          onSerialize: fU,
          onIframeLoad: LU,
          iframeLoadTimeout: SU,
          onStylesheetLoad: cU,
          stylesheetLoadTimeout: NU,
          keepIframeSrcFn: XU,
          cssCaptured: !1
        };
        if (GU.type === TU.Element && "textarea" === GU.tagName && void 0 !== GU.attributes.value);
        else {
          GU.type === TU.Element && void 0 !== GU.attributes._cssText && "string" === typeof GU.attributes._cssText && (jU.cssCaptured = !0);
          for (const eU of Array.from(tU.childNodes(UU))) {
            const UU = Tj(eU, jU);
            UU && GU.childNodes.push(UU)
          }
        }
        let DU = null;
        if (HU(UU) && (DU = tU.shadowRoot(UU)))
          for (const UU of Array.from(tU.childNodes(DU))) {
            const eU = Tj(UU, jU);
            eU && (RU(DU) && (eU.isShadow = !0), GU.childNodes.push(eU))
          }
      }
      const VU = tU.parentNode(UU);
      return VU && DU(VU) && RU(VU) && (GU.isShadow = !0), GU.type === TU.Element && "iframe" === GU.tagName && function(UU, jU, eU) {
        const nU = UU.contentWindow;
        if (!nU) return;
        let FU, OU = !1;
        try {
          FU = nU.document.readyState
        } catch (KU) {
          return
        }
        if ("complete" !== FU) {
          const nU = setTimeout((() => {
            OU || (jU(), OU = !0)
          }), eU);
          return void UU.addEventListener("load", (() => {
            clearTimeout(nU), OU = !0, jU()
          }))
        }
        const pU = "about:blank";
        if (nU.location.href !== pU || UU.src === pU || "" === UU.src) return setTimeout(jU, 0), UU.addEventListener("load", jU);
        UU.addEventListener("load", jU)
      }(UU, (() => {
        const jU = UU.contentDocument;
        if (jU && LU) {
          const eU = Tj(jU, {
            doc: jU,
            mirror: nU,
            blockClass: FU,
            blockSelector: OU,
            needsMask: BU,
            maskTextClass: pU,
            maskTextSelector: KU,
            skipChild: !1,
            inlineStylesheet: qU,
            maskInputOptions: uU,
            maskTextFn: AU,
            maskInputFn: lU,
            slimDOMOptions: JU,
            dataURLOptions: WU,
            inlineImages: aU,
            recordCanvas: zU,
            preserveWhiteSpace: rU,
            onSerialize: fU,
            onIframeLoad: LU,
            iframeLoadTimeout: SU,
            onStylesheetLoad: cU,
            stylesheetLoadTimeout: NU,
            keepIframeSrcFn: XU
          });
          eU && LU(UU, eU)
        }
      }), SU), GU.type === TU.Element && "link" === GU.tagName && "string" === typeof GU.attributes.rel && ("stylesheet" === GU.attributes.rel || "preload" === GU.attributes.rel && "string" === typeof GU.attributes.href && "css" === ZU(GU.attributes.href)) && function(UU, jU, eU) {
        let nU, FU = !1;
        try {
          nU = UU.sheet
        } catch (pU) {
          return
        }
        if (nU) return;
        const OU = setTimeout((() => {
          FU || (jU(), FU = !0)
        }), eU);
        UU.addEventListener("load", (() => {
          clearTimeout(OU), FU = !0, jU()
        }))
      }(UU, (() => {
        if (cU) {
          const jU = Tj(UU, {
            doc: eU,
            mirror: nU,
            blockClass: FU,
            blockSelector: OU,
            needsMask: BU,
            maskTextClass: pU,
            maskTextSelector: KU,
            skipChild: !1,
            inlineStylesheet: qU,
            maskInputOptions: uU,
            maskTextFn: AU,
            maskInputFn: lU,
            slimDOMOptions: JU,
            dataURLOptions: WU,
            inlineImages: aU,
            recordCanvas: zU,
            preserveWhiteSpace: rU,
            onSerialize: fU,
            onIframeLoad: LU,
            iframeLoadTimeout: SU,
            onStylesheetLoad: cU,
            stylesheetLoadTimeout: NU,
            keepIframeSrcFn: XU
          });
          jU && cU(UU, jU)
        }
      }), NU), GU
    }
    const wj = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      qj = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(UU) {
            UU.params.match(wj) && (UU.params = UU.params.replace(wj, "$1-$2"))
          }
        })
      },
      uj = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const UU = [];
          return {
            Rule: function(jU) {
              -1 === UU.indexOf(jU) && (UU.push(jU), jU.selectors.forEach((function(UU) {
                UU.includes(":hover") && (jU.selector += ",\n" + UU.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Aj(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }

    function lj(UU) {
      if (UU.__esModule) return UU;
      var jU = UU.default;
      if ("function" == typeof jU) {
        var eU = function UU() {
          return this instanceof UU ? Reflect.construct(jU, arguments, this.constructor) : jU.apply(this, arguments)
        };
        eU.prototype = jU.prototype
      } else eU = {};
      return Object.defineProperty(eU, "__esModule", {
        value: !0
      }), Object.keys(UU).forEach((function(jU) {
        var nU = Object.getOwnPropertyDescriptor(UU, jU);
        Object.defineProperty(eU, jU, nU.get ? nU : {
          enumerable: !0,
          get: function() {
            return UU[jU]
          }
        })
      })), eU
    }
    var Jj, Wj = {
      exports: {}
    };

    function aj() {
      if (Jj) return Wj.exports;
      Jj = 1;
      var UU = String,
        jU = function() {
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
      return Wj.exports = jU(), Wj.exports.createColors = jU, Wj.exports
    }
    const zj = lj(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var fj, tj;

    function Hj() {
      if (tj) return fj;
      tj = 1;
      let UU = aj(),
        jU = zj;
      class eU extends Error {
        constructor(UU, jU, nU, FU, OU, pU) {
          super(UU), this.name = "CssSyntaxError", this.reason = UU, OU && (this.file = OU), FU && (this.source = FU), pU && (this.plugin = pU), "undefined" !== typeof jU && "undefined" !== typeof nU && ("number" === typeof jU ? (this.line = jU, this.column = nU) : (this.line = jU.line, this.column = jU.column, this.endLine = nU.line, this.endColumn = nU.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, eU)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(eU) {
          if (!this.source) return "";
          let nU = this.source;
          null == eU && (eU = UU.isColorSupported), jU && eU && (nU = jU(nU));
          let FU, OU, pU = nU.split(/\r?\n/),
            KU = Math.max(this.line - 3, 0),
            TU = Math.min(this.line + 2, pU.length),
            wU = String(TU).length;
          if (eU) {
            let {
              bold: jU,
              gray: eU,
              red: nU
            } = UU.createColors(!0);
            FU = UU => jU(nU(UU)), OU = UU => eU(UU)
          } else FU = OU = UU => UU;
          return pU.slice(KU, TU).map(((UU, jU) => {
            let eU = KU + 1 + jU,
              nU = " " + (" " + eU).slice(-wU) + " | ";
            if (eU === this.line) {
              let jU = OU(nU.replace(/\d/g, " ")) + UU.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return FU(">") + OU(nU) + UU + "\n " + jU + FU("^")
            }
            return " " + OU(nU) + UU
          })).join("\n")
        }
        toString() {
          let UU = this.showSourceCode();
          return UU && (UU = "\n\n" + UU + "\n"), this.name + ": " + this.message + UU
        }
      }
      return fj = eU, eU.default = eU, fj
    }
    var Dj, Rj, Lj, Sj, cj, Nj, Xj, oj, Ej, Bj, Zj, rj, Yj, Ij, Gj, hj, Vj, yj, ij, gj, Qj, Cj, mj, kj, sj, bj, Mj, xj, vj, Pj, dj, Ue, je, ee, ne, Fe, Oe, pe, Ke, Te, we, qe, ue, Ae, le, Je, We, ae, ze, fe, te, He, De, Re = {};

    function Le() {
      return Dj || (Dj = 1, Re.isClean = Symbol("isClean"), Re.my = Symbol("my")), Re
    }

    function Se() {
      if (Lj) return Rj;
      Lj = 1;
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
      class jU {
        constructor(UU) {
          this.builder = UU
        }
        atrule(UU, jU) {
          let eU = "@" + UU.name,
            nU = UU.params ? this.rawValue(UU, "params") : "";
          if ("undefined" !== typeof UU.raws.afterName ? eU += UU.raws.afterName : nU && (eU += " "), UU.nodes) this.block(UU, eU + nU);
          else {
            let FU = (UU.raws.between || "") + (jU ? ";" : "");
            this.builder(eU + nU + FU, UU)
          }
        }
        beforeAfter(UU, jU) {
          let eU;
          eU = "decl" === UU.type ? this.raw(UU, null, "beforeDecl") : "comment" === UU.type ? this.raw(UU, null, "beforeComment") : "before" === jU ? this.raw(UU, null, "beforeRule") : this.raw(UU, null, "beforeClose");
          let nU = UU.parent,
            FU = 0;
          for (; nU && "root" !== nU.type;) FU += 1, nU = nU.parent;
          if (eU.includes("\n")) {
            let jU = this.raw(UU, null, "indent");
            if (jU.length)
              for (let UU = 0; UU < FU; UU++) eU += jU
          }
          return eU
        }
        block(UU, jU) {
          let eU, nU = this.raw(UU, "between", "beforeOpen");
          this.builder(jU + nU + "{", UU, "start"), UU.nodes && UU.nodes.length ? (this.body(UU), eU = this.raw(UU, "after")) : eU = this.raw(UU, "after", "emptyBody"), eU && this.builder(eU), this.builder("}", UU, "end")
        }
        body(UU) {
          let jU = UU.nodes.length - 1;
          for (; jU > 0 && "comment" === UU.nodes[jU].type;) jU -= 1;
          let eU = this.raw(UU, "semicolon");
          for (let nU = 0; nU < UU.nodes.length; nU++) {
            let FU = UU.nodes[nU],
              OU = this.raw(FU, "before");
            OU && this.builder(OU), this.stringify(FU, jU !== nU || eU)
          }
        }
        comment(UU) {
          let jU = this.raw(UU, "left", "commentLeft"),
            eU = this.raw(UU, "right", "commentRight");
          this.builder("/*" + jU + UU.text + eU + "*/", UU)
        }
        decl(UU, jU) {
          let eU = this.raw(UU, "between", "colon"),
            nU = UU.prop + eU + this.rawValue(UU, "value");
          UU.important && (nU += UU.raws.important || " !important"), jU && (nU += ";"), this.builder(nU, UU)
        }
        document(UU) {
          this.body(UU)
        }
        raw(jU, eU, nU) {
          let FU;
          if (nU || (nU = eU), eU && (FU = jU.raws[eU], "undefined" !== typeof FU)) return FU;
          let OU = jU.parent;
          if ("before" === nU) {
            if (!OU || "root" === OU.type && OU.first === jU) return "";
            if (OU && "document" === OU.type) return ""
          }
          if (!OU) return UU[nU];
          let pU = jU.root();
          if (pU.rawCache || (pU.rawCache = {}), "undefined" !== typeof pU.rawCache[nU]) return pU.rawCache[nU];
          if ("before" === nU || "after" === nU) return this.beforeAfter(jU, nU);
          {
            let UU = "raw" + ((KU = nU)[0].toUpperCase() + KU.slice(1));
            this[UU] ? FU = this[UU](pU, jU) : pU.walk((UU => {
              if (FU = UU.raws[eU], "undefined" !== typeof FU) return !1
            }))
          }
          var KU;
          return "undefined" === typeof FU && (FU = UU[nU]), pU.rawCache[nU] = FU, FU
        }
        rawBeforeClose(UU) {
          let jU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length > 0 && "undefined" !== typeof UU.raws.after) return jU = UU.raws.after, jU.includes("\n") && (jU = jU.replace(/[^\n]+$/, "")), !1
          })), jU && (jU = jU.replace(/\S/g, "")), jU
        }
        rawBeforeComment(UU, jU) {
          let eU;
          return UU.walkComments((UU => {
            if ("undefined" !== typeof UU.raws.before) return eU = UU.raws.before, eU.includes("\n") && (eU = eU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eU ? eU = this.raw(jU, null, "beforeDecl") : eU && (eU = eU.replace(/\S/g, "")), eU
        }
        rawBeforeDecl(UU, jU) {
          let eU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.before) return eU = UU.raws.before, eU.includes("\n") && (eU = eU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eU ? eU = this.raw(jU, null, "beforeRule") : eU && (eU = eU.replace(/\S/g, "")), eU
        }
        rawBeforeOpen(UU) {
          let jU;
          return UU.walk((UU => {
            if ("decl" !== UU.type && (jU = UU.raws.between, "undefined" !== typeof jU)) return !1
          })), jU
        }
        rawBeforeRule(UU) {
          let jU;
          return UU.walk((eU => {
            if (eU.nodes && (eU.parent !== UU || UU.first !== eU) && "undefined" !== typeof eU.raws.before) return jU = eU.raws.before, jU.includes("\n") && (jU = jU.replace(/[^\n]+$/, "")), !1
          })), jU && (jU = jU.replace(/\S/g, "")), jU
        }
        rawColon(UU) {
          let jU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.between) return jU = UU.raws.between.replace(/[^\s:]/g, ""), !1
          })), jU
        }
        rawEmptyBody(UU) {
          let jU;
          return UU.walk((UU => {
            if (UU.nodes && 0 === UU.nodes.length && (jU = UU.raws.after, "undefined" !== typeof jU)) return !1
          })), jU
        }
        rawIndent(UU) {
          if (UU.raws.indent) return UU.raws.indent;
          let jU;
          return UU.walk((eU => {
            let nU = eU.parent;
            if (nU && nU !== UU && nU.parent && nU.parent === UU && "undefined" !== typeof eU.raws.before) {
              let UU = eU.raws.before.split("\n");
              return jU = UU[UU.length - 1], jU = jU.replace(/\S/g, ""), !1
            }
          })), jU
        }
        rawSemicolon(UU) {
          let jU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length && "decl" === UU.last.type && (jU = UU.raws.semicolon, "undefined" !== typeof jU)) return !1
          })), jU
        }
        rawValue(UU, jU) {
          let eU = UU[jU],
            nU = UU.raws[jU];
          return nU && nU.value === eU ? nU.raw : eU
        }
        root(UU) {
          this.body(UU), UU.raws.after && this.builder(UU.raws.after)
        }
        rule(UU) {
          this.block(UU, this.rawValue(UU, "selector")), UU.raws.ownSemicolon && this.builder(UU.raws.ownSemicolon, UU, "end")
        }
        stringify(UU, jU) {
          if (!this[UU.type]) throw new Error("Unknown AST node type " + UU.type + ". Maybe you need to change PostCSS stringifier.");
          this[UU.type](UU, jU)
        }
      }
      return Rj = jU, jU.default = jU, Rj
    }

    function ce() {
      if (cj) return Sj;
      cj = 1;
      let UU = Se();

      function jU(jU, eU) {
        new UU(eU).stringify(jU)
      }
      return Sj = jU, jU.default = jU, Sj
    }

    function Ne() {
      if (Xj) return Nj;
      Xj = 1;
      let {
        isClean: UU,
        my: jU
      } = Le(), eU = Hj(), nU = Se(), FU = ce();

      function OU(UU, jU) {
        let eU = new UU.constructor;
        for (let nU in UU) {
          if (!Object.prototype.hasOwnProperty.call(UU, nU)) continue;
          if ("proxyCache" === nU) continue;
          let FU = UU[nU],
            pU = typeof FU;
          "parent" === nU && "object" === pU ? jU && (eU[nU] = jU) : "source" === nU ? eU[nU] = FU : Array.isArray(FU) ? eU[nU] = FU.map((UU => OU(UU, eU))) : ("object" === pU && null !== FU && (FU = OU(FU)), eU[nU] = FU)
        }
        return eU
      }
      class pU {
        constructor() {
          let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[UU] = !1, this[jU] = !0;
          for (let UU in eU)
            if ("nodes" === UU) {
              this.nodes = [];
              for (let jU of eU[UU]) "function" === typeof jU.clone ? this.append(jU.clone()) : this.append(jU)
            } else this[UU] = eU[UU]
        }
        addToError(UU) {
          if (UU.postcssNode = this, UU.stack && this.source && /\n\s{4}at /.test(UU.stack)) {
            let jU = this.source;
            UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${jU.input.from}:${jU.start.line}:${jU.start.column}$&`)
          }
          return UU
        }
        after(UU) {
          return this.parent.insertAfter(this, UU), this
        }
        assign() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let jU in UU) this[jU] = UU[jU];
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
            jU = OU(this);
          for (let eU in UU) jU[eU] = UU[eU];
          return jU
        }
        cloneAfter() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jU = this.clone(UU);
          return this.parent.insertAfter(this, jU), jU
        }
        cloneBefore() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jU = this.clone(UU);
          return this.parent.insertBefore(this, jU), jU
        }
        error(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: eU,
              start: nU
            } = this.rangeBy(jU);
            return this.source.input.error(UU, {
              column: nU.column,
              line: nU.line
            }, {
              column: eU.column,
              line: eU.line
            }, jU)
          }
          return new eU(UU)
        }
        getProxyProcessor() {
          return {
            get: (UU, jU) => "proxyOf" === jU ? UU : "root" === jU ? () => UU.root().toProxy() : UU[jU],
            set: (UU, jU, eU) => (UU[jU] === eU || (UU[jU] = eU, "prop" !== jU && "value" !== jU && "name" !== jU && "params" !== jU && "important" !== jU && "text" !== jU || UU.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[UU]) {
            this[UU] = !1;
            let jU = this;
            for (; jU = jU.parent;) jU[UU] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU + 1]
        }
        positionBy(UU, jU) {
          let eU = this.source.start;
          if (UU.index) eU = this.positionInside(UU.index, jU);
          else if (UU.word) {
            let nU = (jU = this.toString()).indexOf(UU.word); - 1 !== nU && (eU = this.positionInside(nU, jU))
          }
          return eU
        }
        positionInside(UU, jU) {
          let eU = jU || this.toString(),
            nU = this.source.start.column,
            FU = this.source.start.line;
          for (let OU = 0; OU < UU; OU++) "\n" === eU[OU] ? (nU = 1, FU += 1) : nU += 1;
          return {
            column: nU,
            line: FU
          }
        }
        prev() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU - 1]
        }
        rangeBy(UU) {
          let jU = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            eU = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: jU.column + 1,
              line: jU.line
            };
          if (UU.word) {
            let nU = this.toString(),
              FU = nU.indexOf(UU.word); - 1 !== FU && (jU = this.positionInside(FU, nU), eU = this.positionInside(FU + UU.word.length, nU))
          } else UU.start ? jU = {
            column: UU.start.column,
            line: UU.start.line
          } : UU.index && (jU = this.positionInside(UU.index)), UU.end ? eU = {
            column: UU.end.column,
            line: UU.end.line
          } : "number" === typeof UU.endIndex ? eU = this.positionInside(UU.endIndex) : UU.index && (eU = this.positionInside(UU.index + 1));
          return (eU.line < jU.line || eU.line === jU.line && eU.column <= jU.column) && (eU = {
            column: jU.column + 1,
            line: jU.line
          }), {
            end: eU,
            start: jU
          }
        }
        raw(UU, jU) {
          return (new nU).raw(this, UU, jU)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let nU = this,
              FU = !1;
            for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
            for (let UU of jU) UU === this ? FU = !0 : FU ? (this.parent.insertAfter(nU, UU), nU = UU) : this.parent.insertBefore(nU, UU);
            FU || this.remove()
          }
          return this
        }
        root() {
          let UU = this;
          for (; UU.parent && "document" !== UU.parent.type;) UU = UU.parent;
          return UU
        }
        toJSON(UU, jU) {
          let eU = {},
            nU = null == jU;
          jU = jU || new Map;
          let FU = 0;
          for (let OU in this) {
            if (!Object.prototype.hasOwnProperty.call(this, OU)) continue;
            if ("parent" === OU || "proxyCache" === OU) continue;
            let UU = this[OU];
            if (Array.isArray(UU)) eU[OU] = UU.map((UU => "object" === typeof UU && UU.toJSON ? UU.toJSON(null, jU) : UU));
            else if ("object" === typeof UU && UU.toJSON) eU[OU] = UU.toJSON(null, jU);
            else if ("source" === OU) {
              let nU = jU.get(UU.input);
              null == nU && (nU = FU, jU.set(UU.input, FU), FU++), eU[OU] = {
                end: UU.end,
                inputId: nU,
                start: UU.start
              }
            } else eU[OU] = UU
          }
          return nU && (eU.inputs = [...jU.keys()].map((UU => UU.toJSON()))), eU
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FU;
          UU.stringify && (UU = UU.stringify);
          let jU = "";
          return UU(this, (UU => {
            jU += UU
          })), jU
        }
        warn(UU, jU, eU) {
          let nU = {
            node: this
          };
          for (let FU in eU) nU[FU] = eU[FU];
          return UU.warn(jU, nU)
        }
        get proxyOf() {
          return this
        }
      }
      return Nj = pU, pU.default = pU, Nj
    }

    function Xe() {
      if (Ej) return oj;
      Ej = 1;
      let UU = Ne();
      class jU extends UU {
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
      return oj = jU, jU.default = jU, oj
    }

    function oe() {
      if (Zj) return Bj;
      Zj = 1;
      return Bj = {
        nanoid: function() {
          let UU = "",
            jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; jU--;) UU += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return UU
        },
        customAlphabet: function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let eU = "",
              nU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jU;
            for (; nU--;) eU += UU[Math.random() * UU.length | 0];
            return eU
          }
        }
      }, Bj
    }

    function Ee() {
      if (Yj) return rj;
      Yj = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: jU
      } = zj, {
        existsSync: eU,
        readFileSync: nU
      } = zj, {
        dirname: FU,
        join: OU
      } = zj;
      class pU {
        constructor(UU, jU) {
          if (!1 === jU.map) return;
          this.loadAnnotation(UU), this.inline = this.startWith(this.annotation, "data:");
          let eU = jU.map ? jU.map.prev : void 0,
            nU = this.loadMap(jU.from, eU);
          !this.mapFile && jU.from && (this.mapFile = jU.from), this.mapFile && (this.root = FU(this.mapFile)), nU && (this.text = nU)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new UU(this.text)), this.consumerCache
        }
        decodeInline(UU) {
          if (/^data:application\/json;charset=utf-?8,/.test(UU) || /^data:application\/json,/.test(UU)) return decodeURIComponent(UU.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(UU) || /^data:application\/json;base64,/.test(UU)) return jU = UU.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(jU, "base64").toString() : window.atob(jU);
          var jU;
          let eU = UU.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + eU)
        }
        getAnnotationURL(UU) {
          return UU.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(UU) {
          return "object" === typeof UU && ("string" === typeof UU.mappings || "string" === typeof UU._mappings || Array.isArray(UU.sections))
        }
        loadAnnotation(UU) {
          let jU = UU.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!jU) return;
          let eU = UU.lastIndexOf(jU.pop()),
            nU = UU.indexOf("*/", eU);
          eU > -1 && nU > -1 && (this.annotation = this.getAnnotationURL(UU.substring(eU, nU)))
        }
        loadFile(UU) {
          if (this.root = FU(UU), eU(UU)) return this.mapFile = UU, nU(UU, "utf-8").toString().trim()
        }
        loadMap(eU, nU) {
          if (!1 === nU) return !1;
          if (nU) {
            if ("string" === typeof nU) return nU;
            if ("function" !== typeof nU) {
              if (nU instanceof UU) return jU.fromSourceMap(nU).toString();
              if (nU instanceof jU) return nU.toString();
              if (this.isMap(nU)) return JSON.stringify(nU);
              throw new Error("Unsupported previous source map format: " + nU.toString())
            } {
              let UU = nU(eU);
              if (UU) {
                let jU = this.loadFile(UU);
                if (!jU) throw new Error("Unable to load previous source map: " + UU.toString());
                return jU
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let UU = this.annotation;
              return eU && (UU = OU(FU(eU), UU)), this.loadFile(UU)
            }
          }
        }
        startWith(UU, jU) {
          return !!UU && UU.substr(0, jU.length) === jU
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return rj = pU, pU.default = pU, rj
    }

    function Be() {
      if (Gj) return Ij;
      Gj = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: jU
      } = zj, {
        fileURLToPath: eU,
        pathToFileURL: nU
      } = zj, {
        isAbsolute: FU,
        resolve: OU
      } = zj, {
        nanoid: pU
      } = oe(), KU = zj, TU = Hj(), wU = Ee(), qU = Symbol("fromOffsetCache"), uU = Boolean(UU && jU), AU = Boolean(OU && FU);
      class lU {
        constructor(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
          if (this.css = UU.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, jU.from && (!AU || /^\w+:\/\//.test(jU.from) || FU(jU.from) ? this.file = jU.from : this.file = OU(jU.from)), AU && uU) {
            let UU = new wU(this.css, jU);
            if (UU.text) {
              this.map = UU;
              let jU = UU.consumer().file;
              !this.file && jU && (this.file = this.mapResolve(jU))
            }
          }
          this.file || (this.id = "<input css " + pU(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(UU, jU, eU) {
          let FU, OU, pU, KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (jU && "object" === typeof jU) {
            let UU = jU,
              nU = eU;
            if ("number" === typeof UU.offset) {
              let nU = this.fromOffset(UU.offset);
              jU = nU.line, eU = nU.col
            } else jU = UU.line, eU = UU.column;
            if ("number" === typeof nU.offset) {
              let UU = this.fromOffset(nU.offset);
              OU = UU.line, pU = UU.col
            } else OU = nU.line, pU = nU.column
          } else if (!eU) {
            let UU = this.fromOffset(jU);
            jU = UU.line, eU = UU.col
          }
          let wU = this.origin(jU, eU, OU, pU);
          return FU = wU ? new TU(UU, void 0 === wU.endLine ? wU.line : {
            column: wU.column,
            line: wU.line
          }, void 0 === wU.endLine ? wU.column : {
            column: wU.endColumn,
            line: wU.endLine
          }, wU.source, wU.file, KU.plugin) : new TU(UU, void 0 === OU ? jU : {
            column: eU,
            line: jU
          }, void 0 === OU ? eU : {
            column: pU,
            line: OU
          }, this.css, this.file, KU.plugin), FU.input = {
            column: eU,
            endColumn: pU,
            endLine: OU,
            line: jU,
            source: this.css
          }, this.file && (nU && (FU.input.url = nU(this.file).toString()), FU.input.file = this.file), FU
        }
        fromOffset(UU) {
          let jU, eU;
          if (this[qU]) eU = this[qU];
          else {
            let UU = this.css.split("\n");
            eU = new Array(UU.length);
            let jU = 0;
            for (let nU = 0, FU = UU.length; nU < FU; nU++) eU[nU] = jU, jU += UU[nU].length + 1;
            this[qU] = eU
          }
          jU = eU[eU.length - 1];
          let nU = 0;
          if (UU >= jU) nU = eU.length - 1;
          else {
            let jU, FU = eU.length - 2;
            for (; nU < FU;)
              if (jU = nU + (FU - nU >> 1), UU < eU[jU]) FU = jU - 1;
              else {
                if (!(UU >= eU[jU + 1])) {
                  nU = jU;
                  break
                }
                nU = jU + 1
              }
          }
          return {
            col: UU - eU[nU] + 1,
            line: nU + 1
          }
        }
        mapResolve(UU) {
          return /^\w+:\/\//.test(UU) ? UU : OU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
        }
        origin(UU, jU, OU, pU) {
          if (!this.map) return !1;
          let KU, TU, wU = this.map.consumer(),
            qU = wU.originalPositionFor({
              column: jU,
              line: UU
            });
          if (!qU.source) return !1;
          "number" === typeof OU && (KU = wU.originalPositionFor({
            column: pU,
            line: OU
          })), TU = FU(qU.source) ? nU(qU.source) : new URL(qU.source, this.map.consumer().sourceRoot || nU(this.map.mapFile));
          let uU = {
            column: qU.column,
            endColumn: KU && KU.column,
            endLine: KU && KU.line,
            line: qU.line,
            url: TU.toString()
          };
          if ("file:" === TU.protocol) {
            if (!eU) throw new Error("file: protocol is not available in this PostCSS build");
            uU.file = eU(TU)
          }
          let AU = wU.sourceContentFor(qU.source);
          return AU && (uU.source = AU), uU
        }
        toJSON() {
          let UU = {};
          for (let jU of ["hasBOM", "css", "file", "id"]) null != this[jU] && (UU[jU] = this[jU]);
          return this.map && (UU.map = {
            ...this.map
          }, UU.map.consumerCache && (UU.map.consumerCache = void 0)), UU
        }
        get from() {
          return this.file || this.id
        }
      }
      return Ij = lU, lU.default = lU, KU && KU.registerInput && KU.registerInput(lU), Ij
    }

    function Ze() {
      if (Vj) return hj;
      Vj = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: jU
      } = zj, {
        dirname: eU,
        relative: nU,
        resolve: FU,
        sep: OU
      } = zj, {
        pathToFileURL: pU
      } = zj, KU = Be(), TU = Boolean(UU && jU), wU = Boolean(eU && FU && nU && OU);
      return hj = class {
        constructor(UU, jU, eU, nU) {
          this.stringify = UU, this.mapOpts = eU.map || {}, this.root = jU, this.opts = eU, this.css = nU, this.originalCSS = nU, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let UU;
          UU = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let jU = "\n";
          this.css.includes("\r\n") && (jU = "\r\n"), this.css += jU + "/*# sourceMappingURL=" + UU + " */"
        }
        applyPrevMaps() {
          for (let jU of this.previous()) {
            let nU, FU = this.toUrl(this.path(jU.file)),
              OU = jU.root || eU(jU.file);
            !1 === this.mapOpts.sourcesContent ? (nU = new UU(jU.text), nU.sourcesContent && (nU.sourcesContent = null)) : nU = jU.consumer(), this.map.applySourceMap(nU, FU, this.toUrl(this.path(OU)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let UU;
              for (let jU = this.root.nodes.length - 1; jU >= 0; jU--) UU = this.root.nodes[jU], "comment" === UU.type && 0 === UU.text.indexOf("# sourceMappingURL=") && this.root.removeChild(jU)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), wU && TU && this.isMap()) return this.generateMap();
          {
            let UU = "";
            return this.stringify(this.root, (jU => {
              UU += jU
            })), [UU]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let UU = this.previous()[0].consumer();
            UU.file = this.outputFile(), this.map = jU.fromSourceMap(UU, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new jU({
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
          this.css = "", this.map = new jU({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let UU, eU, nU = 1,
            FU = 1,
            OU = "<no source>",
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
          this.stringify(this.root, ((jU, KU, TU) => {
            if (this.css += jU, KU && "end" !== TU && (pU.generated.line = nU, pU.generated.column = FU - 1, KU.source && KU.source.start ? (pU.source = this.sourcePath(KU), pU.original.line = KU.source.start.line, pU.original.column = KU.source.start.column - 1, this.map.addMapping(pU)) : (pU.source = OU, pU.original.line = 1, pU.original.column = 0, this.map.addMapping(pU))), UU = jU.match(/\n/g), UU ? (nU += UU.length, eU = jU.lastIndexOf("\n"), FU = jU.length - eU) : FU += jU.length, KU && "start" !== TU) {
              let UU = KU.parent || {
                raws: {}
              };
              ("decl" === KU.type || "atrule" === KU.type && !KU.nodes) && KU === UU.last && !UU.raws.semicolon || (KU.source && KU.source.end ? (pU.source = this.sourcePath(KU), pU.original.line = KU.source.end.line, pU.original.column = KU.source.end.column - 1, pU.generated.line = nU, pU.generated.column = FU - 2, this.map.addMapping(pU)) : (pU.source = OU, pU.original.line = 1, pU.original.column = 0, pU.generated.line = nU, pU.generated.column = FU - 1, this.map.addMapping(pU)))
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
          let jU = this.memoizedPaths.get(UU);
          if (jU) return jU;
          let OU = this.opts.to ? eU(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (OU = eU(FU(OU, this.mapOpts.annotation)));
          let pU = nU(OU, UU);
          return this.memoizedPaths.set(UU, pU), pU
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((UU => {
              if (UU.source && UU.source.input.map) {
                let jU = UU.source.input.map;
                this.previousMaps.includes(jU) || this.previousMaps.push(jU)
              }
            }));
            else {
              let UU = new KU(this.originalCSS, this.opts);
              UU.map && this.previousMaps.push(UU.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let UU = {};
          if (this.root) this.root.walk((jU => {
            if (jU.source) {
              let eU = jU.source.input.from;
              if (eU && !UU[eU]) {
                UU[eU] = !0;
                let nU = this.usesFileUrls ? this.toFileUrl(eU) : this.toUrl(this.path(eU));
                this.map.setSourceContent(nU, jU.source.input.css)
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
          let jU = this.memoizedFileURLs.get(UU);
          if (jU) return jU;
          if (pU) {
            let jU = pU(UU).toString();
            return this.memoizedFileURLs.set(UU, jU), jU
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(UU) {
          let jU = this.memoizedURLs.get(UU);
          if (jU) return jU;
          "\\" === OU && (UU = UU.replace(/\\/g, "/"));
          let eU = encodeURI(UU).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(UU, eU), eU
        }
      }
    }

    function re() {
      if (ij) return yj;
      ij = 1;
      let UU = Ne();
      class jU extends UU {
        constructor(UU) {
          super(UU), this.type = "comment"
        }
      }
      return yj = jU, jU.default = jU, yj
    }

    function Ye() {
      if (Qj) return gj;
      Qj = 1;
      let UU, jU, eU, nU, {
          isClean: FU,
          my: OU
        } = Le(),
        pU = Xe(),
        KU = re(),
        TU = Ne();

      function wU(UU) {
        return UU.map((UU => (UU.nodes && (UU.nodes = wU(UU.nodes)), delete UU.source, UU)))
      }

      function qU(UU) {
        if (UU[FU] = !1, UU.proxyOf.nodes)
          for (let jU of UU.proxyOf.nodes) qU(jU)
      }
      class uU extends TU {
        append() {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          for (let nU of jU) {
            let UU = this.normalize(nU, this.last);
            for (let jU of UU) this.proxyOf.nodes.push(jU)
          }
          return this.markDirty(), this
        }
        cleanRaws(UU) {
          if (super.cleanRaws(UU), this.nodes)
            for (let jU of this.nodes) jU.cleanRaws(UU)
        }
        each(UU) {
          if (!this.proxyOf.nodes) return;
          let jU, eU, nU = this.getIterator();
          for (; this.indexes[nU] < this.proxyOf.nodes.length && (jU = this.indexes[nU], eU = UU(this.proxyOf.nodes[jU], jU), !1 !== eU);) this.indexes[nU] += 1;
          return delete this.indexes[nU], eU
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
            get: (UU, jU) => "proxyOf" === jU ? UU : UU[jU] ? "each" === jU || "string" === typeof jU && jU.startsWith("walk") ? function() {
              for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
              return UU[jU](...nU.map((UU => "function" === typeof UU ? (jU, eU) => UU(jU.toProxy(), eU) : UU)))
            } : "every" === jU || "some" === jU ? eU => UU[jU]((function(UU) {
              for (var jU = arguments.length, nU = new Array(jU > 1 ? jU - 1 : 0), FU = 1; FU < jU; FU++) nU[FU - 1] = arguments[FU];
              return eU(UU.toProxy(), ...nU)
            })) : "root" === jU ? () => UU.root().toProxy() : "nodes" === jU ? UU.nodes.map((UU => UU.toProxy())) : "first" === jU || "last" === jU ? UU[jU].toProxy() : UU[jU] : UU[jU],
            set: (UU, jU, eU) => (UU[jU] === eU || (UU[jU] = eU, "name" !== jU && "params" !== jU && "selector" !== jU || UU.markDirty()), !0)
          }
        }
        index(UU) {
          return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
        }
        insertAfter(UU, jU) {
          let eU, nU = this.index(UU),
            FU = this.normalize(jU, this.proxyOf.nodes[nU]).reverse();
          nU = this.index(UU);
          for (let OU of FU) this.proxyOf.nodes.splice(nU + 1, 0, OU);
          for (let OU in this.indexes) eU = this.indexes[OU], nU < eU && (this.indexes[OU] = eU + FU.length);
          return this.markDirty(), this
        }
        insertBefore(UU, jU) {
          let eU, nU = this.index(UU),
            FU = 0 === nU && "prepend",
            OU = this.normalize(jU, this.proxyOf.nodes[nU], FU).reverse();
          nU = this.index(UU);
          for (let pU of OU) this.proxyOf.nodes.splice(nU, 0, pU);
          for (let pU in this.indexes) eU = this.indexes[pU], nU <= eU && (this.indexes[pU] = eU + OU.length);
          return this.markDirty(), this
        }
        normalize(nU, TU) {
          if ("string" === typeof nU) nU = wU(UU(nU).nodes);
          else if ("undefined" === typeof nU) nU = [];
          else if (Array.isArray(nU)) {
            nU = nU.slice(0);
            for (let UU of nU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if ("root" === nU.type && "document" !== this.type) {
            nU = nU.nodes.slice(0);
            for (let UU of nU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if (nU.type) nU = [nU];
          else if (nU.prop) {
            if ("undefined" === typeof nU.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof nU.value && (nU.value = String(nU.value)), nU = [new pU(nU)]
          } else if (nU.selector) nU = [new jU(nU)];
          else if (nU.name) nU = [new eU(nU)];
          else {
            if (!nU.text) throw new Error("Unknown node type in node creation");
            nU = [new KU(nU)]
          }
          return nU.map((UU => (UU[OU] || uU.rebuild(UU), (UU = UU.proxyOf).parent && UU.parent.removeChild(UU), UU[FU] && qU(UU), "undefined" === typeof UU.raws.before && TU && "undefined" !== typeof TU.raws.before && (UU.raws.before = TU.raws.before.replace(/\S/g, "")), UU.parent = this.proxyOf, UU)))
        }
        prepend() {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          jU = jU.reverse();
          for (let nU of jU) {
            let UU = this.normalize(nU, this.first, "prepend").reverse();
            for (let jU of UU) this.proxyOf.nodes.unshift(jU);
            for (let jU in this.indexes) this.indexes[jU] = this.indexes[jU] + UU.length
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
          let jU;
          UU = this.index(UU), this.proxyOf.nodes[UU].parent = void 0, this.proxyOf.nodes.splice(UU, 1);
          for (let eU in this.indexes) jU = this.indexes[eU], jU >= UU && (this.indexes[eU] = jU - 1);
          return this.markDirty(), this
        }
        replaceValues(UU, jU, eU) {
          return eU || (eU = jU, jU = {}), this.walkDecls((nU => {
            jU.props && !jU.props.includes(nU.prop) || jU.fast && !nU.value.includes(jU.fast) || (nU.value = nU.value.replace(UU, eU))
          })), this.markDirty(), this
        }
        some(UU) {
          return this.nodes.some(UU)
        }
        walk(UU) {
          return this.each(((jU, eU) => {
            let nU;
            try {
              nU = UU(jU, eU)
            } catch (FU) {
              throw jU.addToError(FU)
            }
            return !1 !== nU && jU.walk && (nU = jU.walk(UU)), nU
          }))
        }
        walkAtRules(UU, jU) {
          return jU ? UU instanceof RegExp ? this.walk(((eU, nU) => {
            if ("atrule" === eU.type && UU.test(eU.name)) return jU(eU, nU)
          })) : this.walk(((eU, nU) => {
            if ("atrule" === eU.type && eU.name === UU) return jU(eU, nU)
          })) : (jU = UU, this.walk(((UU, eU) => {
            if ("atrule" === UU.type) return jU(UU, eU)
          })))
        }
        walkComments(UU) {
          return this.walk(((jU, eU) => {
            if ("comment" === jU.type) return UU(jU, eU)
          }))
        }
        walkDecls(UU, jU) {
          return jU ? UU instanceof RegExp ? this.walk(((eU, nU) => {
            if ("decl" === eU.type && UU.test(eU.prop)) return jU(eU, nU)
          })) : this.walk(((eU, nU) => {
            if ("decl" === eU.type && eU.prop === UU) return jU(eU, nU)
          })) : (jU = UU, this.walk(((UU, eU) => {
            if ("decl" === UU.type) return jU(UU, eU)
          })))
        }
        walkRules(UU, jU) {
          return jU ? UU instanceof RegExp ? this.walk(((eU, nU) => {
            if ("rule" === eU.type && UU.test(eU.selector)) return jU(eU, nU)
          })) : this.walk(((eU, nU) => {
            if ("rule" === eU.type && eU.selector === UU) return jU(eU, nU)
          })) : (jU = UU, this.walk(((UU, eU) => {
            if ("rule" === UU.type) return jU(UU, eU)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return uU.registerParse = jU => {
        UU = jU
      }, uU.registerRule = UU => {
        jU = UU
      }, uU.registerAtRule = UU => {
        eU = UU
      }, uU.registerRoot = UU => {
        nU = UU
      }, gj = uU, uU.default = uU, uU.rebuild = UU => {
        "atrule" === UU.type ? Object.setPrototypeOf(UU, eU.prototype) : "rule" === UU.type ? Object.setPrototypeOf(UU, jU.prototype) : "decl" === UU.type ? Object.setPrototypeOf(UU, pU.prototype) : "comment" === UU.type ? Object.setPrototypeOf(UU, KU.prototype) : "root" === UU.type && Object.setPrototypeOf(UU, nU.prototype), UU[OU] = !0, UU.nodes && UU.nodes.forEach((UU => {
          uU.rebuild(UU)
        }))
      }, gj
    }

    function Ie() {
      if (mj) return Cj;
      mj = 1;
      let UU, jU, eU = Ye();
      class nU extends eU {
        constructor(UU) {
          super({
            type: "document",
            ...UU
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new jU, this, eU).stringify()
        }
      }
      return nU.registerLazyResult = jU => {
        UU = jU
      }, nU.registerProcessor = UU => {
        jU = UU
      }, Cj = nU, nU.default = nU, Cj
    }

    function Ge() {
      if (sj) return kj;
      sj = 1;
      let UU = {};
      return kj = function(jU) {
        UU[jU] || (UU[jU] = !0, "undefined" !== typeof console && console.warn && console.warn(jU))
      }
    }

    function he() {
      if (Mj) return bj;
      Mj = 1;
      class UU {
        constructor(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = UU, jU.node && jU.node.source) {
            let UU = jU.node.rangeBy(jU);
            this.line = UU.start.line, this.column = UU.start.column, this.endLine = UU.end.line, this.endColumn = UU.end.column
          }
          for (let eU in jU) this[eU] = jU[eU]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return bj = UU, UU.default = UU, bj
    }

    function Ve() {
      if (vj) return xj;
      vj = 1;
      let UU = he();
      class jU {
        constructor(UU, jU, eU) {
          this.processor = UU, this.messages = [], this.root = jU, this.opts = eU, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(jU) {
          let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          eU.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (eU.plugin = this.lastPlugin.postcssPlugin);
          let nU = new UU(jU, eU);
          return this.messages.push(nU), nU
        }
        warnings() {
          return this.messages.filter((UU => "warning" === UU.type))
        }
        get content() {
          return this.css
        }
      }
      return xj = jU, jU.default = jU, xj
    }

    function ye() {
      if (je) return Ue;
      je = 1;
      let UU = Ye();
      class jU extends UU {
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
      return Ue = jU, jU.default = jU, UU.registerAtRule(jU), Ue
    }

    function ie() {
      if (ne) return ee;
      ne = 1;
      let UU, jU, eU = Ye();
      class nU extends eU {
        constructor(UU) {
          super(UU), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(UU, jU, eU) {
          let nU = super.normalize(UU);
          if (jU)
            if ("prepend" === eU) this.nodes.length > 1 ? jU.raws.before = this.nodes[1].raws.before : delete jU.raws.before;
            else if (this.first !== jU)
            for (let FU of nU) FU.raws.before = jU.raws.before;
          return nU
        }
        removeChild(UU, jU) {
          let eU = this.index(UU);
          return !jU && 0 === eU && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[eU].raws.before), super.removeChild(UU)
        }
        toResult() {
          let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new jU, this, eU).stringify()
        }
      }
      return nU.registerLazyResult = jU => {
        UU = jU
      }, nU.registerProcessor = UU => {
        jU = UU
      }, ee = nU, nU.default = nU, eU.registerRoot(nU), ee
    }

    function ge() {
      if (Oe) return Fe;
      Oe = 1;
      let UU = {
        comma: jU => UU.split(jU, [","], !0),
        space: jU => UU.split(jU, [" ", "\n", "\t"]),
        split(UU, jU, eU) {
          let nU = [],
            FU = "",
            OU = !1,
            pU = 0,
            KU = !1,
            TU = "",
            wU = !1;
          for (let qU of UU) wU ? wU = !1 : "\\" === qU ? wU = !0 : KU ? qU === TU && (KU = !1) : '"' === qU || "'" === qU ? (KU = !0, TU = qU) : "(" === qU ? pU += 1 : ")" === qU ? pU > 0 && (pU -= 1) : 0 === pU && jU.includes(qU) && (OU = !0), OU ? ("" !== FU && nU.push(FU.trim()), FU = "", OU = !1) : FU += qU;
          return (eU || "" !== FU) && nU.push(FU.trim()), nU
        }
      };
      return Fe = UU, UU.default = UU, Fe
    }

    function Qe() {
      if (Ke) return pe;
      Ke = 1;
      let UU = Ye(),
        jU = ge();
      class eU extends UU {
        constructor(UU) {
          super(UU), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return jU.comma(this.selector)
        }
        set selectors(UU) {
          let jU = this.selector ? this.selector.match(/,\s*/) : null,
            eU = jU ? jU[0] : "," + this.raw("between", "beforeOpen");
          this.selector = UU.join(eU)
        }
      }
      return pe = eU, eU.default = eU, UU.registerRule(eU), pe
    }

    function Ce() {
      if (we) return Te;
      we = 1;
      let UU = Xe(),
        jU = function() {
          if (dj) return Pj;
          dj = 1;
          const UU = "'".charCodeAt(0),
            jU = '"'.charCodeAt(0),
            eU = "\\".charCodeAt(0),
            nU = "/".charCodeAt(0),
            FU = "\n".charCodeAt(0),
            OU = " ".charCodeAt(0),
            pU = "\f".charCodeAt(0),
            KU = "\t".charCodeAt(0),
            TU = "\r".charCodeAt(0),
            wU = "[".charCodeAt(0),
            qU = "]".charCodeAt(0),
            uU = "(".charCodeAt(0),
            AU = ")".charCodeAt(0),
            lU = "{".charCodeAt(0),
            JU = "}".charCodeAt(0),
            WU = ";".charCodeAt(0),
            aU = "*".charCodeAt(0),
            zU = ":".charCodeAt(0),
            fU = "@".charCodeAt(0),
            tU = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            HU = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            DU = /.[\r\n"'(/\\]/,
            RU = /[\da-f]/i;
          return Pj = function(LU) {
            let SU, cU, NU, XU, oU, EU, BU, ZU, rU, YU, IU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              GU = LU.css.valueOf(),
              hU = IU.ignoreErrors,
              VU = GU.length,
              yU = 0,
              iU = [],
              gU = [];

            function QU(UU) {
              throw LU.error("Unclosed " + UU, yU)
            }
            return {
              back: function(UU) {
                gU.push(UU)
              },
              endOfFile: function() {
                return 0 === gU.length && yU >= VU
              },
              nextToken: function(LU) {
                if (gU.length) return gU.pop();
                if (yU >= VU) return;
                let IU = !!LU && LU.ignoreUnclosed;
                switch (SU = GU.charCodeAt(yU), SU) {
                  case FU:
                  case OU:
                  case KU:
                  case TU:
                  case pU:
                    cU = yU;
                    do {
                      cU += 1, SU = GU.charCodeAt(cU)
                    } while (SU === OU || SU === FU || SU === KU || SU === TU || SU === pU);
                    YU = ["space", GU.slice(yU, cU)], yU = cU - 1;
                    break;
                  case wU:
                  case qU:
                  case lU:
                  case JU:
                  case zU:
                  case WU:
                  case AU: {
                    let UU = String.fromCharCode(SU);
                    YU = [UU, UU, yU];
                    break
                  }
                  case uU:
                    if (ZU = iU.length ? iU.pop()[1] : "", rU = GU.charCodeAt(yU + 1), "url" === ZU && rU !== UU && rU !== jU && rU !== OU && rU !== FU && rU !== KU && rU !== pU && rU !== TU) {
                      cU = yU;
                      do {
                        if (EU = !1, cU = GU.indexOf(")", cU + 1), -1 === cU) {
                          if (hU || IU) {
                            cU = yU;
                            break
                          }
                          QU("bracket")
                        }
                        for (BU = cU; GU.charCodeAt(BU - 1) === eU;) BU -= 1, EU = !EU
                      } while (EU);
                      YU = ["brackets", GU.slice(yU, cU + 1), yU, cU], yU = cU
                    } else cU = GU.indexOf(")", yU + 1), XU = GU.slice(yU, cU + 1), -1 === cU || DU.test(XU) ? YU = ["(", "(", yU] : (YU = ["brackets", XU, yU, cU], yU = cU);
                    break;
                  case UU:
                  case jU:
                    NU = SU === UU ? "'" : '"', cU = yU;
                    do {
                      if (EU = !1, cU = GU.indexOf(NU, cU + 1), -1 === cU) {
                        if (hU || IU) {
                          cU = yU + 1;
                          break
                        }
                        QU("string")
                      }
                      for (BU = cU; GU.charCodeAt(BU - 1) === eU;) BU -= 1, EU = !EU
                    } while (EU);
                    YU = ["string", GU.slice(yU, cU + 1), yU, cU], yU = cU;
                    break;
                  case fU:
                    tU.lastIndex = yU + 1, tU.test(GU), cU = 0 === tU.lastIndex ? GU.length - 1 : tU.lastIndex - 2, YU = ["at-word", GU.slice(yU, cU + 1), yU, cU], yU = cU;
                    break;
                  case eU:
                    for (cU = yU, oU = !0; GU.charCodeAt(cU + 1) === eU;) cU += 1, oU = !oU;
                    if (SU = GU.charCodeAt(cU + 1), oU && SU !== nU && SU !== OU && SU !== FU && SU !== KU && SU !== TU && SU !== pU && (cU += 1, RU.test(GU.charAt(cU)))) {
                      for (; RU.test(GU.charAt(cU + 1));) cU += 1;
                      GU.charCodeAt(cU + 1) === OU && (cU += 1)
                    }
                    YU = ["word", GU.slice(yU, cU + 1), yU, cU], yU = cU;
                    break;
                  default:
                    SU === nU && GU.charCodeAt(yU + 1) === aU ? (cU = GU.indexOf("*/", yU + 2) + 1, 0 === cU && (hU || IU ? cU = GU.length : QU("comment")), YU = ["comment", GU.slice(yU, cU + 1), yU, cU], yU = cU) : (HU.lastIndex = yU + 1, HU.test(GU), cU = 0 === HU.lastIndex ? GU.length - 1 : HU.lastIndex - 2, YU = ["word", GU.slice(yU, cU + 1), yU, cU], iU.push(YU), yU = cU)
                }
                return yU++, YU
              },
              position: function() {
                return yU
              }
            }
          }, Pj
        }(),
        eU = re(),
        nU = ye(),
        FU = ie(),
        OU = Qe();
      const pU = {
        empty: !0,
        space: !0
      };
      return Te = class {
        constructor(UU) {
          this.input = UU, this.root = new FU, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: UU,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(UU) {
          let jU, eU, FU, OU = new nU;
          OU.name = UU[1].slice(1), "" === OU.name && this.unnamedAtrule(OU, UU), this.init(OU, UU[2]);
          let pU = !1,
            KU = !1,
            TU = [],
            wU = [];
          for (; !this.tokenizer.endOfFile();) {
            if (jU = (UU = this.tokenizer.nextToken())[0], "(" === jU || "[" === jU ? wU.push("(" === jU ? ")" : "]") : "{" === jU && wU.length > 0 ? wU.push("}") : jU === wU[wU.length - 1] && wU.pop(), 0 === wU.length) {
              if (";" === jU) {
                OU.source.end = this.jR(UU[2]), OU.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === jU) {
                KU = !0;
                break
              }
              if ("}" === jU) {
                if (TU.length > 0) {
                  for (FU = TU.length - 1, eU = TU[FU]; eU && "space" === eU[0];) eU = TU[--FU];
                  eU && (OU.source.end = this.jR(eU[3] || eU[2]), OU.source.end.offset++)
                }
                this.end(UU);
                break
              }
              TU.push(UU)
            } else TU.push(UU);
            if (this.tokenizer.endOfFile()) {
              pU = !0;
              break
            }
          }
          OU.raws.between = this.spacesAndCommentsFromEnd(TU), TU.length ? (OU.raws.afterName = this.spacesAndCommentsFromStart(TU), this.raw(OU, "params", TU), pU && (UU = TU[TU.length - 1], OU.source.end = this.jR(UU[3] || UU[2]), OU.source.end.offset++, this.spaces = OU.raws.between, OU.raws.between = "")) : (OU.raws.afterName = "", OU.params = ""), KU && (OU.nodes = [], this.current = OU)
        }
        checkMissedSemicolon(UU) {
          let jU = this.colon(UU);
          if (!1 === jU) return;
          let eU, nU = 0;
          for (let FU = jU - 1; FU >= 0 && (eU = UU[FU], "space" === eU[0] || (nU += 1, 2 !== nU)); FU--);
          throw this.input.error("Missed semicolon", "word" === eU[0] ? eU[3] + 1 : eU[2])
        }
        colon(UU) {
          let jU, eU, nU, FU = 0;
          for (let [OU, pU] of UU.entries()) {
            if (jU = pU, eU = jU[0], "(" === eU && (FU += 1), ")" === eU && (FU -= 1), 0 === FU && ":" === eU) {
              if (nU) {
                if ("word" === nU[0] && "progid" === nU[1]) continue;
                return OU
              }
              this.doubleColon(jU)
            }
            nU = jU
          }
          return !1
        }
        comment(UU) {
          let jU = new eU;
          this.init(jU, UU[2]), jU.source.end = this.jR(UU[3] || UU[2]), jU.source.end.offset++;
          let nU = UU[1].slice(2, -2);
          if (/^\s*$/.test(nU)) jU.text = "", jU.raws.left = nU, jU.raws.right = "";
          else {
            let UU = nU.match(/^(\s*)([^]*\S)(\s*)$/);
            jU.text = UU[2], jU.raws.left = UU[1], jU.raws.right = UU[3]
          }
        }
        createTokenizer() {
          this.tokenizer = jU(this.input)
        }
        decl(jU, eU) {
          let nU = new UU;
          this.init(nU, jU[0][2]);
          let FU, OU = jU[jU.length - 1];
          for (";" === OU[0] && (this.semicolon = !0, jU.pop()), nU.source.end = this.jR(OU[3] || OU[2] || function(UU) {
              for (let jU = UU.length - 1; jU >= 0; jU--) {
                let eU = UU[jU],
                  nU = eU[3] || eU[2];
                if (nU) return nU
              }
            }(jU)), nU.source.end.offset++;
            "word" !== jU[0][0];) 1 === jU.length && this.unknownWord(jU), nU.raws.before += jU.shift()[1];
          for (nU.source.start = this.jR(jU[0][2]), nU.prop = ""; jU.length;) {
            let UU = jU[0][0];
            if (":" === UU || "space" === UU || "comment" === UU) break;
            nU.prop += jU.shift()[1]
          }
          for (nU.raws.between = ""; jU.length;) {
            if (FU = jU.shift(), ":" === FU[0]) {
              nU.raws.between += FU[1];
              break
            }
            "word" === FU[0] && /\w/.test(FU[1]) && this.unknownWord([FU]), nU.raws.between += FU[1]
          }
          "_" !== nU.prop[0] && "*" !== nU.prop[0] || (nU.raws.before += nU.prop[0], nU.prop = nU.prop.slice(1));
          let pU, KU = [];
          for (; jU.length && (pU = jU[0][0], "space" === pU || "comment" === pU);) KU.push(jU.shift());
          this.precheckMissedSemicolon(jU);
          for (let UU = jU.length - 1; UU >= 0; UU--) {
            if (FU = jU[UU], "!important" === FU[1].toLowerCase()) {
              nU.important = !0;
              let eU = this.stringFrom(jU, UU);
              eU = this.spacesFromEnd(jU) + eU, " !important" !== eU && (nU.raws.important = eU);
              break
            }
            if ("important" === FU[1].toLowerCase()) {
              let eU = jU.slice(0),
                FU = "";
              for (let jU = UU; jU > 0; jU--) {
                let UU = eU[jU][0];
                if (0 === FU.trim().indexOf("!") && "space" !== UU) break;
                FU = eU.pop()[1] + FU
              }
              0 === FU.trim().indexOf("!") && (nU.important = !0, nU.raws.important = FU, jU = eU)
            }
            if ("space" !== FU[0] && "comment" !== FU[0]) break
          }
          jU.some((UU => "space" !== UU[0] && "comment" !== UU[0])) && (nU.raws.between += KU.map((UU => UU[1])).join(""), KU = []), this.raw(nU, "value", KU.concat(jU), eU), nU.value.includes(":") && !eU && this.checkMissedSemicolon(jU)
        }
        doubleColon(UU) {
          throw this.input.error("Double colon", {
            offset: UU[2]
          }, {
            offset: UU[2] + UU[1].length
          })
        }
        emptyRule(UU) {
          let jU = new OU;
          this.init(jU, UU[2]), jU.selector = "", jU.raws.between = "", this.current = jU
        }
        end(UU) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.jR(UU[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(UU)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.jR(this.tokenizer.position())
        }
        freeSemicolon(UU) {
          if (this.spaces += UU[1], this.current.nodes) {
            let UU = this.current.nodes[this.current.nodes.length - 1];
            UU && "rule" === UU.type && !UU.raws.ownSemicolon && (UU.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        jR(UU) {
          let jU = this.input.fromOffset(UU);
          return {
            column: jU.col,
            line: jU.line,
            offset: UU
          }
        }
        init(UU, jU) {
          this.current.push(UU), UU.source = {
            input: this.input,
            start: this.jR(jU)
          }, UU.raws.before = this.spaces, this.spaces = "", "comment" !== UU.type && (this.semicolon = !1)
        }
        other(UU) {
          let jU = !1,
            eU = null,
            nU = !1,
            FU = null,
            OU = [],
            pU = UU[1].startsWith("--"),
            KU = [],
            TU = UU;
          for (; TU;) {
            if (eU = TU[0], KU.push(TU), "(" === eU || "[" === eU) FU || (FU = TU), OU.push("(" === eU ? ")" : "]");
            else if (pU && nU && "{" === eU) FU || (FU = TU), OU.push("}");
            else if (0 === OU.length) {
              if (";" === eU) {
                if (nU) return void this.decl(KU, pU);
                break
              }
              if ("{" === eU) return void this.rule(KU);
              if ("}" === eU) {
                this.tokenizer.back(KU.pop()), jU = !0;
                break
              }
              ":" === eU && (nU = !0)
            } else eU === OU[OU.length - 1] && (OU.pop(), 0 === OU.length && (FU = null));
            TU = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (jU = !0), OU.length > 0 && this.unclosedBracket(FU), jU && nU) {
            if (!pU)
              for (; KU.length && (TU = KU[KU.length - 1][0], "space" === TU || "comment" === TU);) this.tokenizer.back(KU.pop());
            this.decl(KU, pU)
          } else this.unknownWord(KU)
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
        raw(UU, jU, eU, nU) {
          let FU, OU, KU, TU, wU = eU.length,
            qU = "",
            uU = !0;
          for (let AU = 0; AU < wU; AU += 1) FU = eU[AU], OU = FU[0], "space" !== OU || AU !== wU - 1 || nU ? "comment" === OU ? (TU = eU[AU - 1] ? eU[AU - 1][0] : "empty", KU = eU[AU + 1] ? eU[AU + 1][0] : "empty", pU[TU] || pU[KU] || "," === qU.slice(-1) ? uU = !1 : qU += FU[1]) : qU += FU[1] : uU = !1;
          if (!uU) {
            let nU = eU.reduce(((UU, jU) => UU + jU[1]), "");
            UU.raws[jU] = {
              raw: nU,
              value: qU
            }
          }
          UU[jU] = qU
        }
        rule(UU) {
          UU.pop();
          let jU = new OU;
          this.init(jU, UU[0][2]), jU.raws.between = this.spacesAndCommentsFromEnd(UU), this.raw(jU, "selector", UU), this.current = jU
        }
        spacesAndCommentsFromEnd(UU) {
          let jU, eU = "";
          for (; UU.length && (jU = UU[UU.length - 1][0], "space" === jU || "comment" === jU);) eU = UU.pop()[1] + eU;
          return eU
        }
        spacesAndCommentsFromStart(UU) {
          let jU, eU = "";
          for (; UU.length && (jU = UU[0][0], "space" === jU || "comment" === jU);) eU += UU.shift()[1];
          return eU
        }
        spacesFromEnd(UU) {
          let jU, eU = "";
          for (; UU.length && (jU = UU[UU.length - 1][0], "space" === jU);) eU = UU.pop()[1] + eU;
          return eU
        }
        stringFrom(UU, jU) {
          let eU = "";
          for (let nU = jU; nU < UU.length; nU++) eU += UU[nU][1];
          return UU.splice(jU, UU.length - jU), eU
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
        unnamedAtrule(UU, jU) {
          throw this.input.error("At-rule without name", {
            offset: jU[2]
          }, {
            offset: jU[2] + jU[1].length
          })
        }
      }
    }

    function me() {
      if (ue) return qe;
      ue = 1;
      let UU = Ye(),
        jU = Ce(),
        eU = Be();

      function nU(UU, nU) {
        let FU = new eU(UU, nU),
          OU = new jU(FU);
        try {
          OU.parse()
        } catch (pU) {
          throw pU
        }
        return OU.root
      }
      return qe = nU, nU.default = nU, UU.registerParse(nU), qe
    }

    function ke() {
      if (le) return Ae;
      le = 1;
      let {
        isClean: UU,
        my: jU
      } = Le(), eU = Ze(), nU = ce(), FU = Ye(), OU = Ie(), pU = (Ge(), Ve()), KU = me(), TU = ie();
      const wU = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        qU = {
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
        uU = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function AU(UU) {
        return "object" === typeof UU && "function" === typeof UU.then
      }

      function lU(UU) {
        let jU = !1,
          eU = wU[UU.type];
        return "decl" === UU.type ? jU = UU.prop.toLowerCase() : "atrule" === UU.type && (jU = UU.name.toLowerCase()), jU && UU.append ? [eU, eU + "-" + jU, 0, eU + "Exit", eU + "Exit-" + jU] : jU ? [eU, eU + "-" + jU, eU + "Exit", eU + "Exit-" + jU] : UU.append ? [eU, 0, eU + "Exit"] : [eU, eU + "Exit"]
      }

      function JU(UU) {
        let jU;
        return jU = "document" === UU.type ? ["Document", 0, "DocumentExit"] : "root" === UU.type ? ["Root", 0, "RootExit"] : lU(UU), {
          eventIndex: 0,
          events: jU,
          iterator: 0,
          node: UU,
          visitorIndex: 0,
          visitors: []
        }
      }

      function WU(jU) {
        return jU[UU] = !1, jU.nodes && jU.nodes.forEach((UU => WU(UU))), jU
      }
      let aU = {};
      class zU {
        constructor(UU, eU, nU) {
          let OU;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof eU || null === eU || "root" !== eU.type && "document" !== eU.type)
            if (eU instanceof zU || eU instanceof pU) OU = WU(eU.root), eU.map && ("undefined" === typeof nU.map && (nU.map = {}), nU.map.inline || (nU.map.inline = !1), nU.map.prev = eU.map);
            else {
              let UU = KU;
              nU.syntax && (UU = nU.syntax.parse), nU.parser && (UU = nU.parser), UU.parse && (UU = UU.parse);
              try {
                OU = UU(eU, nU)
              } catch (TU) {
                this.processed = !0, this.error = TU
              }
              OU && !OU[jU] && FU.rebuild(OU)
            }
          else OU = WU(eU);
          this.result = new pU(UU, OU, nU), this.helpers = {
            ...aU,
            postcss: aU,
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
        handleError(UU, jU) {
          let eU = this.result.lastPlugin;
          try {
            jU && jU.addToError(UU), this.error = UU, "CssSyntaxError" !== UU.name || UU.plugin ? eU.postcssVersion : (UU.plugin = eU.postcssPlugin, UU.setMessage())
          } catch (nU) {
            console && console.error && console.error(nU)
          }
          return UU
        }
        prepareVisitors() {
          this.listeners = {};
          let UU = (UU, jU, eU) => {
            this.listeners[jU] || (this.listeners[jU] = []), this.listeners[jU].push([UU, eU])
          };
          for (let jU of this.plugins)
            if ("object" === typeof jU)
              for (let eU in jU) {
                if (!qU[eU] && /^[A-Z]/.test(eU)) throw new Error(`Unknown event ${eU} in ${jU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!uU[eU])
                  if ("object" === typeof jU[eU])
                    for (let nU in jU[eU]) UU(jU, "*" === nU ? eU : eU + "-" + nU.toLowerCase(), jU[eU][nU]);
                  else "function" === typeof jU[eU] && UU(jU, eU, jU[eU])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let UU = 0; UU < this.plugins.length; UU++) {
            let eU = this.plugins[UU],
              nU = this.runOnRoot(eU);
            if (AU(nU)) try {
              await nU
            } catch (jU) {
              throw this.handleError(jU)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jU = this.result.root;
            for (; !jU[UU];) {
              jU[UU] = !0;
              let nU = [JU(jU)];
              for (; nU.length > 0;) {
                let UU = this.visitTick(nU);
                if (AU(UU)) try {
                  await UU
                } catch (eU) {
                  let UU = nU[nU.length - 1].node;
                  throw this.handleError(eU, UU)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [UU, nU] of this.listeners.OnceExit) {
                this.result.lastPlugin = UU;
                try {
                  if ("document" === jU.type) {
                    let UU = jU.nodes.map((UU => nU(UU, this.helpers)));
                    await Promise.all(UU)
                  } else await nU(jU, this.helpers)
                } catch (eU) {
                  throw this.handleError(eU)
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
                let jU = this.result.root.nodes.map((jU => UU.Once(jU, this.helpers)));
                return AU(jU[0]) ? Promise.all(jU) : jU
              }
              return UU.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof UU) return UU(this.result.root, this.result)
          } catch (jU) {
            throw this.handleError(jU)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let UU = this.result.opts,
            jU = nU;
          UU.syntax && (jU = UU.syntax.stringify), UU.stringifier && (jU = UU.stringifier), jU.stringify && (jU = jU.stringify);
          let FU = new eU(jU, this.result.root, this.result.opts).generate();
          return this.result.css = FU[0], this.result.map = FU[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let UU of this.plugins) {
            if (AU(this.runOnRoot(UU))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jU = this.result.root;
            for (; !jU[UU];) jU[UU] = !0, this.walkSync(jU);
            if (this.listeners.OnceExit)
              if ("document" === jU.type)
                for (let UU of jU.nodes) this.visitSync(this.listeners.OnceExit, UU);
              else this.visitSync(this.listeners.OnceExit, jU)
          }
          return this.result
        }
        then(UU, jU) {
          return this.async().then(UU, jU)
        }
        toString() {
          return this.css
        }
        visitSync(UU, jU) {
          for (let [nU, FU] of UU) {
            let UU;
            this.result.lastPlugin = nU;
            try {
              UU = FU(jU, this.helpers)
            } catch (eU) {
              throw this.handleError(eU, jU.proxyOf)
            }
            if ("root" !== jU.type && "document" !== jU.type && !jU.parent) return !0;
            if (AU(UU)) throw this.getAsyncError()
          }
        }
        visitTick(jU) {
          let eU = jU[jU.length - 1],
            {
              node: nU,
              visitors: FU
            } = eU;
          if ("root" !== nU.type && "document" !== nU.type && !nU.parent) return void jU.pop();
          if (FU.length > 0 && eU.visitorIndex < FU.length) {
            let [UU, jU] = FU[eU.visitorIndex];
            eU.visitorIndex += 1, eU.visitorIndex === FU.length && (eU.visitors = [], eU.visitorIndex = 0), this.result.lastPlugin = UU;
            try {
              return jU(nU.toProxy(), this.helpers)
            } catch (pU) {
              throw this.handleError(pU, nU)
            }
          }
          if (0 !== eU.iterator) {
            let FU, OU = eU.iterator;
            for (; FU = nU.nodes[nU.indexes[OU]];)
              if (nU.indexes[OU] += 1, !FU[UU]) return FU[UU] = !0, void jU.push(JU(FU));
            eU.iterator = 0, delete nU.indexes[OU]
          }
          let OU = eU.events;
          for (; eU.eventIndex < OU.length;) {
            let jU = OU[eU.eventIndex];
            if (eU.eventIndex += 1, 0 === jU) return void(nU.nodes && nU.nodes.length && (nU[UU] = !0, eU.iterator = nU.getIterator()));
            if (this.listeners[jU]) return void(eU.visitors = this.listeners[jU])
          }
          jU.pop()
        }
        walkSync(jU) {
          jU[UU] = !0;
          let eU = lU(jU);
          for (let nU of eU)
            if (0 === nU) jU.nodes && jU.each((jU => {
              jU[UU] || this.walkSync(jU)
            }));
            else {
              let UU = this.listeners[nU];
              if (UU && this.visitSync(UU, jU.toProxy())) return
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
      return zU.registerPostcss = UU => {
        aU = UU
      }, Ae = zU, zU.default = zU, TU.registerLazyResult(zU), OU.registerLazyResult(zU), Ae
    }

    function se() {
      if (ze) return ae;
      ze = 1;
      let UU = function() {
          if (We) return Je;
          We = 1;
          let UU = Ze(),
            jU = ce(),
            eU = (Ge(), me());
          const nU = Ve();
          class FU {
            constructor(eU, FU, OU) {
              let pU;
              FU = FU.toString(), this.stringified = !1, this._processor = eU, this._css = FU, this._opts = OU, this._map = void 0;
              let KU = jU;
              this.result = new nU(this._processor, pU, this._opts), this.result.css = FU;
              let TU = this;
              Object.defineProperty(this.result, "root", {
                get: () => TU.root
              });
              let wU = new UU(KU, pU, this._opts, FU);
              if (wU.isMap()) {
                let [UU, jU] = wU.generate();
                UU && (this.result.css = UU), jU && (this.result.map = jU)
              } else wU.clearAnnotation(), this.result.css = wU.css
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
            then(UU, jU) {
              return this.async().then(UU, jU)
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
              let UU, jU = eU;
              try {
                UU = jU(this._css, this._opts)
              } catch (nU) {
                this.error = nU
              }
              if (this.error) throw this.error;
              return this._root = UU, UU
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Je = FU, FU.default = FU, Je
        }(),
        jU = ke(),
        eU = Ie(),
        nU = ie();
      class FU {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(UU)
        }
        normalize(UU) {
          let jU = [];
          for (let eU of UU)
            if (!0 === eU.postcss ? eU = eU() : eU.postcss && (eU = eU.postcss), "object" === typeof eU && Array.isArray(eU.plugins)) jU = jU.concat(eU.plugins);
            else if ("object" === typeof eU && eU.postcssPlugin) jU.push(eU);
          else if ("function" === typeof eU) jU.push(eU);
          else {
            if ("object" !== typeof eU || !eU.parse && !eU.stringify) throw new Error(eU + " is not a PostCSS plugin")
          }
          return jU
        }
        process(eU) {
          let nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || nU.parser || nU.stringifier || nU.syntax ? new jU(this, eU, nU) : new UU(this, eU, nU)
        }
        use(UU) {
          return this.plugins = this.plugins.concat(this.normalize([UU])), this
        }
      }
      return ae = FU, FU.default = FU, nU.registerProcessor(FU), eU.registerProcessor(FU), ae
    }
    const be = Aj(function() {
      if (De) return He;
      De = 1;
      let UU = Hj(),
        jU = Xe(),
        eU = ke(),
        nU = Ye(),
        FU = se(),
        OU = ce(),
        pU = function() {
          if (te) return fe;
          te = 1;
          let UU = Xe(),
            jU = Ee(),
            eU = re(),
            nU = ye(),
            FU = Be(),
            OU = ie(),
            pU = Qe();

          function KU(TU, wU) {
            if (Array.isArray(TU)) return TU.map((UU => KU(UU)));
            let {
              inputs: qU,
              ...uU
            } = TU;
            if (qU) {
              wU = [];
              for (let UU of qU) {
                let eU = {
                  ...UU,
                  __proto__: FU.prototype
                };
                eU.map && (eU.map = {
                  ...eU.map,
                  __proto__: jU.prototype
                }), wU.push(eU)
              }
            }
            if (uU.nodes && (uU.nodes = TU.nodes.map((UU => KU(UU, wU)))), uU.source) {
              let {
                inputId: UU,
                ...jU
              } = uU.source;
              uU.source = jU, null != UU && (uU.source.input = wU[UU])
            }
            if ("root" === uU.type) return new OU(uU);
            if ("decl" === uU.type) return new UU(uU);
            if ("rule" === uU.type) return new pU(uU);
            if ("comment" === uU.type) return new eU(uU);
            if ("atrule" === uU.type) return new nU(uU);
            throw new Error("Unknown node type: " + TU.type)
          }
          return fe = KU, KU.default = KU, fe
        }(),
        KU = Ie(),
        TU = he(),
        wU = re(),
        qU = ye(),
        uU = Ve(),
        AU = Be(),
        lU = me(),
        JU = ge(),
        WU = Qe(),
        aU = ie(),
        zU = Ne();

      function fU() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        return 1 === jU.length && Array.isArray(jU[0]) && (jU = jU[0]), new FU(jU)
      }
      return fU.plugin = function(UU, jU) {
        let eU, nU = !1;

        function OU() {
          console && console.warn && !nU && (nU = !0, console.warn(UU + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let eU = jU(...arguments);
          return eU.postcssPlugin = UU, eU.postcssVersion = (new FU).version, eU
        }
        return Object.defineProperty(OU, "postcss", {
          get: () => (eU || (eU = OU()), eU)
        }), OU.process = function(UU, jU, eU) {
          return fU([OU(eU)]).process(UU, jU)
        }, OU
      }, fU.stringify = OU, fU.parse = lU, fU.fromJSON = pU, fU.list = JU, fU.comment = UU => new wU(UU), fU.atRule = UU => new qU(UU), fU.decl = UU => new jU(UU), fU.rule = UU => new WU(UU), fU.root = UU => new aU(UU), fU.document = UU => new KU(UU), fU.CssSyntaxError = UU, fU.Declaration = jU, fU.inU = nU, fU.Processor = FU, fU.Document = KU, fU.Comment = wU, fU.Warning = TU, fU.AtRule = qU, fU.Result = uU, fU.Input = AU, fU.Rule = WU, fU.Root = aU, fU.Node = zU, eU.registerPostcss(fU), He = fU, fU.default = fU, He
    }());
    be.stringify, be.fromJSON, be.plugin, be.parse, be.list, be.document, be.comment, be.atRule, be.rule, be.decl, be.root, be.CssSyntaxError, be.Declaration, be.inU, be.Processor, be.Document, be.Comment, be.Warning, be.AtRule, be.Result, be.Input, be.Rule, be.Root, be.Node;
    const Me = {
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

    function xe(UU, jU) {
      const eU = null == jU ? void 0 : jU.stylesWithHoverClass.get(UU);
      if (eU) return eU;
      let nU = UU;
      try {
        nU = be([qj, uj]).process(UU).css
      } catch (FU) {
        console.warn("Failed to adapt css for replay", FU)
      }
      return null == jU || jU.stylesWithHoverClass.set(UU, nU), nU
    }

    function ve() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Pe = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      de = new WeakSet;

    function Un(UU) {
      if (UU.UNSAFE_allowUnprotectedRebuild) return;
      const jU = UU.doc.defaultView;
      if (jU && (!de.has(UU.doc) || ! function(UU) {
          if (!UU || "IFRAME" !== UU.tagName) return !1;
          if (!("sandbox" in UU)) return !1;
          const jU = Array.from(UU.sandbox);
          return 1 === jU.length && "allow-same-origin" === jU[0]
        }(jU.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function jn(UU, jU, eU, nU) {
      const {
        doc: FU,
        hackCss: OU,
        cache: pU
      } = nU;
      UU.childNodes.length ? function(UU, jU, eU, nU) {
        const FU = [];
        for (const qU of UU.childNodes) qU.type === TU.Text && FU.push(qU);
        const OU = jU.split("/* rr_split */");
        for (; OU.length > 1 && OU.length > FU.length;) OU.splice(-2, 2, OU.slice(-2).join(""));
        let pU = "";
        eU && (pU = xe(OU.join(""), nU));
        let KU = 0,
          wU = -1;
        for (let TU = 0; TU < FU.length && TU !== OU.length; TU++) {
          const UU = FU[TU];
          let jU = OU[TU];
          const nU = TU < OU.length - 1 ? OU[TU + 1] : null;
          if (eU && nU) {
            let UU = KU,
              eU = nU.length;
            eU = Math.min(eU, 30);
            let FU = !1;
            for (; eU > 2; eU--) {
              const jU = nU.substring(0, eU),
                OU = pU.substring(KU).indexOf(jU);
              if (FU = -1 !== OU, FU) {
                UU += OU;
                break
              }
            }
            FU || (UU += jU.length), jU = pU.substring(KU, UU), KU = UU
          } else eU && (jU = pU.substring(KU)); - 1 !== wU && (jU = jU.substring(wU)), nU && (-1 !== wU || jU.endsWith("0p") && nU.startsWith("x")) && (wU = nU.indexOf("}"), -1 !== wU && (wU += 1, jU += nU.substring(0, wU))), UU.textContent = jU
        }
      }(UU, eU, OU, pU) : (OU && (eU = xe(eU, pU)), jU.appendChild(FU.createTextNode(eU)))
    }

    function en(UU, jU) {
      var eU;
      const {
        doc: nU,
        hackCss: FU,
        cache: OU
      } = jU;
      switch (UU.type) {
        case TU.Document:
          return nU.implementation.createDocument(null, "", null);
        case TU.DocumentType:
          return nU.implementation.createDocumentType(UU.name || "html", UU.publicId, UU.systemId);
        case TU.Element: {
          const FU = function(UU) {
            let jU = Me[UU.tagName] ? Me[UU.tagName] : UU.tagName;
            return "link" === jU && UU.attributes._cssText && (jU = "style"), jU
          }(UU);
          let OU;
          UU.isSVG ? OU = nU.createElementNS("http://www.w3.org/2000/svg", FU) : (UU.isCustom && (null == (eU = nU.defaultView) ? void 0 : eU.customElements) && !nU.defaultView.customElements.get(UU.tagName) && nU.defaultView.customElements.define(UU.tagName, class extends nU.defaultView.HTMLElement {}), OU = nU.createElement(FU));
          const KU = {};
          for (const eU in UU.attributes) {
            if (!Object.prototype.hasOwnProperty.call(UU.attributes, eU)) continue;
            let TU = UU.attributes[eU];
            if (("option" !== FU || "selected" !== eU || !1 !== TU) && null !== TU)
              if (!0 === TU && (TU = ""), eU.startsWith("rr_")) KU[eU] = TU;
              else {
                if ("string" !== typeof TU);
                else {
                  if ("style" === FU && "_cssText" === eU) {
                    jn(UU, OU, TU, jU);
                    continue
                  }
                  if ("textarea" === FU && "value" === eU) {
                    OU.appendChild(nU.createTextNode(TU)), UU.childNodes = [];
                    continue
                  }
                }
                try {
                  if (UU.isSVG && "xlink:href" === eU) OU.setAttributeNS("http://www.w3.org/1999/xlink", eU, TU.toString());
                  else if ("onload" === eU || "onclick" === eU || "onmouse" === eU.substring(0, 7)) OU.setAttribute("_" + eU, TU.toString());
                  else {
                    if ("meta" === FU && "Content-Security-Policy" === UU.attributes["http-equiv"] && "content" === eU) {
                      OU.setAttribute("csp-content", TU.toString());
                      continue
                    }
                    "link" === FU && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === FU && "prefetch" === UU.attributes.rel && "string" === typeof UU.attributes.href && "js" === ZU(UU.attributes.href) || ("img" === FU && UU.attributes.srcset && UU.attributes.rr_dataURL ? OU.setAttribute("rrweb-original-srcset", UU.attributes.srcset) : OU.setAttribute(eU, TU.toString()))
                  }
                } catch (pU) {}
              }
          }
          for (const jU in KU) {
            const eU = KU[jU];
            if ("canvas" === FU && "rr_dataURL" === jU) {
              const UU = nU.createElement("img");
              UU.onload = () => {
                const jU = OU.getContext("2d");
                jU && jU.drawImage(UU, 0, 0, UU.width, UU.height)
              }, UU.src = eU.toString(), OU.RRNodeType && (OU.rr_dataURL = eU.toString())
            } else if ("img" === FU && "rr_dataURL" === jU) {
              const jU = OU;
              jU.currentSrc.startsWith("data:") || (jU.setAttribute("rrweb-original-src", UU.attributes.src), jU.src = eU.toString())
            }
            if ("rr_width" === jU) OU.style.setProperty("width", eU.toString());
            else if ("rr_height" === jU) OU.style.setProperty("height", eU.toString());
            else if ("rr_mediaCurrentTime" === jU && "number" === typeof eU) OU.currentTime = eU;
            else if ("rr_mediaState" === jU) switch (eU) {
              case "played":
                OU.play().catch((UU => console.warn("media playback error", UU)));
                break;
              case "paused":
                OU.pause()
            } else "rr_mediaPlaybackRate" === jU && "number" === typeof eU ? OU.playbackRate = eU : "rr_mediaMuted" === jU && "boolean" === typeof eU ? OU.muted = eU : "rr_mediaLoop" === jU && "boolean" === typeof eU ? OU.loop = eU : "rr_mediaVolume" === jU && "number" === typeof eU ? OU.volume = eU : "rr_open_mode" === jU && OU.setAttribute("rr_open_mode", eU)
          }
          if (UU.isShadowHost)
            if (OU.shadowRoot)
              for (; OU.shadowRoot.firstChild;) OU.shadowRoot.removeChild(OU.shadowRoot.firstChild);
            else OU.attachShadow({
              mode: "open"
            });
          return "input" !== FU && "textarea" !== FU || OU.setAttribute("autocomplete", "off"), OU
        }
        case TU.Text:
          return UU.isStyle && FU ? nU.createTextNode(xe(UU.textContent, OU)) : nU.createTextNode(UU.textContent);
        case TU.CDATA:
          return nU.createCDATASection(UU.textContent);
        case TU.Comment:
          return nU.createComment(UU.textContent);
        default:
          return null
      }
    }

    function nn(UU, jU) {
      const {
        doc: eU,
        mirror: nU,
        skipChild: FU = !1,
        hackCss: OU = !0,
        afterAppend: pU,
        cache: KU
      } = jU;
      if (nU.has(UU.id)) {
        const jU = nU.sG(UU.id),
          eU = nU.getMeta(jU);
        if (qU = UU, (wU = eU) && qU && wU.type === qU.type && (wU.type === TU.Document ? wU.compatMode === qU.compatMode : wU.type === TU.DocumentType ? wU.name === qU.name && wU.publicId === qU.publicId && wU.systemId === qU.systemId : wU.type === TU.Comment || wU.type === TU.Text || wU.type === TU.CDATA ? wU.textContent === qU.textContent : wU.type === TU.Element && wU.tagName === qU.tagName && JSON.stringify(wU.attributes) === JSON.stringify(qU.attributes) && wU.isSVG === qU.isSVG && wU.needBlock === qU.needBlock)) return nU.sG(UU.id)
      }
      var wU, qU;
      let uU = en(UU, {
        doc: eU,
        hackCss: OU,
        cache: KU
      });
      if (!uU) return null;
      if (UU.rootId && nU.sG(UU.rootId) !== eU && nU.replace(UU.rootId, eU), UU.type === TU.Document && (eU.close(), eU.open(), "BackCompat" === UU.compatMode && UU.childNodes && UU.childNodes[0].type !== TU.DocumentType && (UU.childNodes[0].type === TU.Element && "xmlns" in UU.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === UU.childNodes[0].attributes.xmlns ? eU.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : eU.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), uU = eU), nU.add(uU, UU), (UU.type === TU.Document || UU.type === TU.Element) && !FU)
        for (const AU of UU.childNodes) {
          const jU = nn(AU, {
            doc: eU,
            mirror: nU,
            skipChild: !1,
            hackCss: OU,
            afterAppend: pU,
            cache: KU
          });
          if (jU) {
            if (AU.isShadow && HU(uU) && uU.shadowRoot) uU.shadowRoot.appendChild(jU);
            else if (UU.type === TU.Document && AU.type == TU.Element) {
              const UU = jU;
              let eU = null;
              UU.childNodes.forEach((UU => {
                "BODY" === UU.nodeName && (eU = UU)
              })), eU ? (UU.removeChild(eU), uU.appendChild(jU), UU.appendChild(eU)) : uU.appendChild(jU)
            } else uU.appendChild(jU);
            pU && pU(jU, AU.id)
          } else console.warn("Failed to rebuild", AU)
        }
      return uU
    }

    function Fn(UU, jU) {
      Un(jU);
      const {
        doc: eU,
        onVisit: nU,
        hackCss: FU = !0,
        afterAppend: OU,
        cache: pU,
        mirror: KU = new cU
      } = jU, wU = nn(UU, {
        doc: eU,
        mirror: KU,
        skipChild: !1,
        hackCss: FU,
        afterAppend: OU,
        cache: pU
      });
      return function(UU, jU) {
        for (const nU of UU.getIds()) UU.has(nU) && (eU = UU.sG(nU), jU(eU));
        var eU
      }(KU, (UU => {
        nU && nU(UU),
          function(UU, jU) {
            const eU = jU.getMeta(UU);
            if ((null == eU ? void 0 : eU.type) !== TU.Element) return;
            const nU = UU;
            for (const FU in eU.attributes) {
              if (!Object.prototype.hasOwnProperty.call(eU.attributes, FU) || !FU.startsWith("rr_")) continue;
              const UU = eU.attributes[FU];
              "rr_scrollLeft" === FU && (nU.scrollLeft = UU), "rr_scrollTop" === FU && (nU.scrollTop = UU)
            }
          }(UU, KU)
      })), wU
    }
    var On = Object.defineProperty,
      pn = (UU, jU, eU) => ((UU, jU, eU) => jU in UU ? On(UU, jU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eU
      }) : UU[jU] = eU)(UU, "symbol" !== typeof jU ? jU + "" : jU, eU),
      Kn = Object.defineProperty,
      Tn = (UU, jU, eU) => ((UU, jU, eU) => jU in UU ? Kn(UU, jU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eU
      }) : UU[jU] = eU)(UU, "symbol" !== typeof jU ? jU + "" : jU, eU);
    Date.now().toString();
    let wn = class {
      constructor() {
        Tn(this, "idNodeMap", new Map), Tn(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var jU;
        if (!UU) return -1;
        return (null == (jU = this.getMeta(UU)) ? void 0 : jU.id) ?? -1
      }
      sG(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const jU = this.getId(UU);
        this.idNodeMap.delete(jU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, jU) {
        const eU = jU.id;
        this.idNodeMap.set(eU, UU), this.nodeMetaMap.set(UU, jU)
      }
      replace(UU, jU) {
        const eU = this.sG(UU);
        if (eU) {
          const UU = this.nodeMetaMap.get(eU);
          UU && this.nodeMetaMap.set(jU, UU)
        }
        this.idNodeMap.set(UU, jU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function qn(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }

    function un(UU) {
      if (UU.__esModule) return UU;
      var jU = UU.default;
      if ("function" == typeof jU) {
        var eU = function UU() {
          return this instanceof UU ? Reflect.construct(jU, arguments, this.constructor) : jU.apply(this, arguments)
        };
        eU.prototype = jU.prototype
      } else eU = {};
      return Object.defineProperty(eU, "__esModule", {
        value: !0
      }), Object.keys(UU).forEach((function(jU) {
        var nU = Object.getOwnPropertyDescriptor(UU, jU);
        Object.defineProperty(eU, jU, nU.get ? nU : {
          enumerable: !0,
          get: function() {
            return UU[jU]
          }
        })
      })), eU
    }
    var An, Jn = {
      exports: {}
    };

    function Wn() {
      if (An) return Jn.exports;
      An = 1;
      var UU = String,
        jU = function() {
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
      return Jn.exports = jU(), Jn.exports.createColors = jU, Jn.exports
    }
    const an = un(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var zn, fn;

    function tn() {
      if (fn) return zn;
      fn = 1;
      let UU = Wn(),
        jU = an;
      class eU extends Error {
        constructor(UU, jU, nU, FU, OU, pU) {
          super(UU), this.name = "CssSyntaxError", this.reason = UU, OU && (this.file = OU), FU && (this.source = FU), pU && (this.plugin = pU), "undefined" !== typeof jU && "undefined" !== typeof nU && ("number" === typeof jU ? (this.line = jU, this.column = nU) : (this.line = jU.line, this.column = jU.column, this.endLine = nU.line, this.endColumn = nU.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, eU)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(eU) {
          if (!this.source) return "";
          let nU = this.source;
          null == eU && (eU = UU.isColorSupported), jU && eU && (nU = jU(nU));
          let FU, OU, pU = nU.split(/\r?\n/),
            KU = Math.max(this.line - 3, 0),
            TU = Math.min(this.line + 2, pU.length),
            wU = String(TU).length;
          if (eU) {
            let {
              bold: jU,
              gray: eU,
              red: nU
            } = UU.createColors(!0);
            FU = UU => jU(nU(UU)), OU = UU => eU(UU)
          } else FU = OU = UU => UU;
          return pU.slice(KU, TU).map(((UU, jU) => {
            let eU = KU + 1 + jU,
              nU = " " + (" " + eU).slice(-wU) + " | ";
            if (eU === this.line) {
              let jU = OU(nU.replace(/\d/g, " ")) + UU.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return FU(">") + OU(nU) + UU + "\n " + jU + FU("^")
            }
            return " " + OU(nU) + UU
          })).join("\n")
        }
        toString() {
          let UU = this.showSourceCode();
          return UU && (UU = "\n\n" + UU + "\n"), this.name + ": " + this.message + UU
        }
      }
      return zn = eU, eU.default = eU, zn
    }
    var Hn, Dn, Rn, Ln, Sn, cn, Nn, Xn, En, Bn, Zn, rn, Yn, In, Gn, hn, Vn, yn, gn, Qn, Cn, mn, kn, sn, bn, Mn, xn, vn, Pn, dn, UF, jF, eF, nF, FF, OF, pF, KF, TF, wF, qF, uF, AF, lF, JF, WF, aF, zF, fF, tF, HF, DF, RF, LF = {};

    function SF() {
      return Hn || (Hn = 1, LF.isClean = Symbol("isClean"), LF.my = Symbol("my")), LF
    }

    function cF() {
      if (Rn) return Dn;
      Rn = 1;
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
      class jU {
        constructor(UU) {
          this.builder = UU
        }
        atrule(UU, jU) {
          let eU = "@" + UU.name,
            nU = UU.params ? this.rawValue(UU, "params") : "";
          if ("undefined" !== typeof UU.raws.afterName ? eU += UU.raws.afterName : nU && (eU += " "), UU.nodes) this.block(UU, eU + nU);
          else {
            let FU = (UU.raws.between || "") + (jU ? ";" : "");
            this.builder(eU + nU + FU, UU)
          }
        }
        beforeAfter(UU, jU) {
          let eU;
          eU = "decl" === UU.type ? this.raw(UU, null, "beforeDecl") : "comment" === UU.type ? this.raw(UU, null, "beforeComment") : "before" === jU ? this.raw(UU, null, "beforeRule") : this.raw(UU, null, "beforeClose");
          let nU = UU.parent,
            FU = 0;
          for (; nU && "root" !== nU.type;) FU += 1, nU = nU.parent;
          if (eU.includes("\n")) {
            let jU = this.raw(UU, null, "indent");
            if (jU.length)
              for (let UU = 0; UU < FU; UU++) eU += jU
          }
          return eU
        }
        block(UU, jU) {
          let eU, nU = this.raw(UU, "between", "beforeOpen");
          this.builder(jU + nU + "{", UU, "start"), UU.nodes && UU.nodes.length ? (this.body(UU), eU = this.raw(UU, "after")) : eU = this.raw(UU, "after", "emptyBody"), eU && this.builder(eU), this.builder("}", UU, "end")
        }
        body(UU) {
          let jU = UU.nodes.length - 1;
          for (; jU > 0 && "comment" === UU.nodes[jU].type;) jU -= 1;
          let eU = this.raw(UU, "semicolon");
          for (let nU = 0; nU < UU.nodes.length; nU++) {
            let FU = UU.nodes[nU],
              OU = this.raw(FU, "before");
            OU && this.builder(OU), this.stringify(FU, jU !== nU || eU)
          }
        }
        comment(UU) {
          let jU = this.raw(UU, "left", "commentLeft"),
            eU = this.raw(UU, "right", "commentRight");
          this.builder("/*" + jU + UU.text + eU + "*/", UU)
        }
        decl(UU, jU) {
          let eU = this.raw(UU, "between", "colon"),
            nU = UU.prop + eU + this.rawValue(UU, "value");
          UU.important && (nU += UU.raws.important || " !important"), jU && (nU += ";"), this.builder(nU, UU)
        }
        document(UU) {
          this.body(UU)
        }
        raw(jU, eU, nU) {
          let FU;
          if (nU || (nU = eU), eU && (FU = jU.raws[eU], "undefined" !== typeof FU)) return FU;
          let OU = jU.parent;
          if ("before" === nU) {
            if (!OU || "root" === OU.type && OU.first === jU) return "";
            if (OU && "document" === OU.type) return ""
          }
          if (!OU) return UU[nU];
          let pU = jU.root();
          if (pU.rawCache || (pU.rawCache = {}), "undefined" !== typeof pU.rawCache[nU]) return pU.rawCache[nU];
          if ("before" === nU || "after" === nU) return this.beforeAfter(jU, nU);
          {
            let UU = "raw" + ((KU = nU)[0].toUpperCase() + KU.slice(1));
            this[UU] ? FU = this[UU](pU, jU) : pU.walk((UU => {
              if (FU = UU.raws[eU], "undefined" !== typeof FU) return !1
            }))
          }
          var KU;
          return "undefined" === typeof FU && (FU = UU[nU]), pU.rawCache[nU] = FU, FU
        }
        rawBeforeClose(UU) {
          let jU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length > 0 && "undefined" !== typeof UU.raws.after) return jU = UU.raws.after, jU.includes("\n") && (jU = jU.replace(/[^\n]+$/, "")), !1
          })), jU && (jU = jU.replace(/\S/g, "")), jU
        }
        rawBeforeComment(UU, jU) {
          let eU;
          return UU.walkComments((UU => {
            if ("undefined" !== typeof UU.raws.before) return eU = UU.raws.before, eU.includes("\n") && (eU = eU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eU ? eU = this.raw(jU, null, "beforeDecl") : eU && (eU = eU.replace(/\S/g, "")), eU
        }
        rawBeforeDecl(UU, jU) {
          let eU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.before) return eU = UU.raws.before, eU.includes("\n") && (eU = eU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eU ? eU = this.raw(jU, null, "beforeRule") : eU && (eU = eU.replace(/\S/g, "")), eU
        }
        rawBeforeOpen(UU) {
          let jU;
          return UU.walk((UU => {
            if ("decl" !== UU.type && (jU = UU.raws.between, "undefined" !== typeof jU)) return !1
          })), jU
        }
        rawBeforeRule(UU) {
          let jU;
          return UU.walk((eU => {
            if (eU.nodes && (eU.parent !== UU || UU.first !== eU) && "undefined" !== typeof eU.raws.before) return jU = eU.raws.before, jU.includes("\n") && (jU = jU.replace(/[^\n]+$/, "")), !1
          })), jU && (jU = jU.replace(/\S/g, "")), jU
        }
        rawColon(UU) {
          let jU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.between) return jU = UU.raws.between.replace(/[^\s:]/g, ""), !1
          })), jU
        }
        rawEmptyBody(UU) {
          let jU;
          return UU.walk((UU => {
            if (UU.nodes && 0 === UU.nodes.length && (jU = UU.raws.after, "undefined" !== typeof jU)) return !1
          })), jU
        }
        rawIndent(UU) {
          if (UU.raws.indent) return UU.raws.indent;
          let jU;
          return UU.walk((eU => {
            let nU = eU.parent;
            if (nU && nU !== UU && nU.parent && nU.parent === UU && "undefined" !== typeof eU.raws.before) {
              let UU = eU.raws.before.split("\n");
              return jU = UU[UU.length - 1], jU = jU.replace(/\S/g, ""), !1
            }
          })), jU
        }
        rawSemicolon(UU) {
          let jU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length && "decl" === UU.last.type && (jU = UU.raws.semicolon, "undefined" !== typeof jU)) return !1
          })), jU
        }
        rawValue(UU, jU) {
          let eU = UU[jU],
            nU = UU.raws[jU];
          return nU && nU.value === eU ? nU.raw : eU
        }
        root(UU) {
          this.body(UU), UU.raws.after && this.builder(UU.raws.after)
        }
        rule(UU) {
          this.block(UU, this.rawValue(UU, "selector")), UU.raws.ownSemicolon && this.builder(UU.raws.ownSemicolon, UU, "end")
        }
        stringify(UU, jU) {
          if (!this[UU.type]) throw new Error("Unknown AST node type " + UU.type + ". Maybe you need to change PostCSS stringifier.");
          this[UU.type](UU, jU)
        }
      }
      return Dn = jU, jU.default = jU, Dn
    }

    function NF() {
      if (Sn) return Ln;
      Sn = 1;
      let UU = cF();

      function jU(jU, eU) {
        new UU(eU).stringify(jU)
      }
      return Ln = jU, jU.default = jU, Ln
    }

    function XF() {
      if (Nn) return cn;
      Nn = 1;
      let {
        isClean: UU,
        my: jU
      } = SF(), eU = tn(), nU = cF(), FU = NF();

      function OU(UU, jU) {
        let eU = new UU.constructor;
        for (let nU in UU) {
          if (!Object.prototype.hasOwnProperty.call(UU, nU)) continue;
          if ("proxyCache" === nU) continue;
          let FU = UU[nU],
            pU = typeof FU;
          "parent" === nU && "object" === pU ? jU && (eU[nU] = jU) : "source" === nU ? eU[nU] = FU : Array.isArray(FU) ? eU[nU] = FU.map((UU => OU(UU, eU))) : ("object" === pU && null !== FU && (FU = OU(FU)), eU[nU] = FU)
        }
        return eU
      }
      class pU {
        constructor() {
          let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[UU] = !1, this[jU] = !0;
          for (let UU in eU)
            if ("nodes" === UU) {
              this.nodes = [];
              for (let jU of eU[UU]) "function" === typeof jU.clone ? this.append(jU.clone()) : this.append(jU)
            } else this[UU] = eU[UU]
        }
        addToError(UU) {
          if (UU.postcssNode = this, UU.stack && this.source && /\n\s{4}at /.test(UU.stack)) {
            let jU = this.source;
            UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${jU.input.from}:${jU.start.line}:${jU.start.column}$&`)
          }
          return UU
        }
        after(UU) {
          return this.parent.insertAfter(this, UU), this
        }
        assign() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let jU in UU) this[jU] = UU[jU];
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
            jU = OU(this);
          for (let eU in UU) jU[eU] = UU[eU];
          return jU
        }
        cloneAfter() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jU = this.clone(UU);
          return this.parent.insertAfter(this, jU), jU
        }
        cloneBefore() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jU = this.clone(UU);
          return this.parent.insertBefore(this, jU), jU
        }
        error(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: eU,
              start: nU
            } = this.rangeBy(jU);
            return this.source.input.error(UU, {
              column: nU.column,
              line: nU.line
            }, {
              column: eU.column,
              line: eU.line
            }, jU)
          }
          return new eU(UU)
        }
        getProxyProcessor() {
          return {
            get: (UU, jU) => "proxyOf" === jU ? UU : "root" === jU ? () => UU.root().toProxy() : UU[jU],
            set: (UU, jU, eU) => (UU[jU] === eU || (UU[jU] = eU, "prop" !== jU && "value" !== jU && "name" !== jU && "params" !== jU && "important" !== jU && "text" !== jU || UU.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[UU]) {
            this[UU] = !1;
            let jU = this;
            for (; jU = jU.parent;) jU[UU] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU + 1]
        }
        positionBy(UU, jU) {
          let eU = this.source.start;
          if (UU.index) eU = this.positionInside(UU.index, jU);
          else if (UU.word) {
            let nU = (jU = this.toString()).indexOf(UU.word); - 1 !== nU && (eU = this.positionInside(nU, jU))
          }
          return eU
        }
        positionInside(UU, jU) {
          let eU = jU || this.toString(),
            nU = this.source.start.column,
            FU = this.source.start.line;
          for (let OU = 0; OU < UU; OU++) "\n" === eU[OU] ? (nU = 1, FU += 1) : nU += 1;
          return {
            column: nU,
            line: FU
          }
        }
        prev() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU - 1]
        }
        rangeBy(UU) {
          let jU = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            eU = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: jU.column + 1,
              line: jU.line
            };
          if (UU.word) {
            let nU = this.toString(),
              FU = nU.indexOf(UU.word); - 1 !== FU && (jU = this.positionInside(FU, nU), eU = this.positionInside(FU + UU.word.length, nU))
          } else UU.start ? jU = {
            column: UU.start.column,
            line: UU.start.line
          } : UU.index && (jU = this.positionInside(UU.index)), UU.end ? eU = {
            column: UU.end.column,
            line: UU.end.line
          } : "number" === typeof UU.endIndex ? eU = this.positionInside(UU.endIndex) : UU.index && (eU = this.positionInside(UU.index + 1));
          return (eU.line < jU.line || eU.line === jU.line && eU.column <= jU.column) && (eU = {
            column: jU.column + 1,
            line: jU.line
          }), {
            end: eU,
            start: jU
          }
        }
        raw(UU, jU) {
          return (new nU).raw(this, UU, jU)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let nU = this,
              FU = !1;
            for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
            for (let UU of jU) UU === this ? FU = !0 : FU ? (this.parent.insertAfter(nU, UU), nU = UU) : this.parent.insertBefore(nU, UU);
            FU || this.remove()
          }
          return this
        }
        root() {
          let UU = this;
          for (; UU.parent && "document" !== UU.parent.type;) UU = UU.parent;
          return UU
        }
        toJSON(UU, jU) {
          let eU = {},
            nU = null == jU;
          jU = jU || new Map;
          let FU = 0;
          for (let OU in this) {
            if (!Object.prototype.hasOwnProperty.call(this, OU)) continue;
            if ("parent" === OU || "proxyCache" === OU) continue;
            let UU = this[OU];
            if (Array.isArray(UU)) eU[OU] = UU.map((UU => "object" === typeof UU && UU.toJSON ? UU.toJSON(null, jU) : UU));
            else if ("object" === typeof UU && UU.toJSON) eU[OU] = UU.toJSON(null, jU);
            else if ("source" === OU) {
              let nU = jU.get(UU.input);
              null == nU && (nU = FU, jU.set(UU.input, FU), FU++), eU[OU] = {
                end: UU.end,
                inputId: nU,
                start: UU.start
              }
            } else eU[OU] = UU
          }
          return nU && (eU.inputs = [...jU.keys()].map((UU => UU.toJSON()))), eU
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FU;
          UU.stringify && (UU = UU.stringify);
          let jU = "";
          return UU(this, (UU => {
            jU += UU
          })), jU
        }
        warn(UU, jU, eU) {
          let nU = {
            node: this
          };
          for (let FU in eU) nU[FU] = eU[FU];
          return UU.warn(jU, nU)
        }
        get proxyOf() {
          return this
        }
      }
      return cn = pU, pU.default = pU, cn
    }

    function oF() {
      if (En) return Xn;
      En = 1;
      let UU = XF();
      class jU extends UU {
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
      return Xn = jU, jU.default = jU, Xn
    }

    function EF() {
      if (Zn) return Bn;
      Zn = 1;
      return Bn = {
        nanoid: function() {
          let UU = "",
            jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; jU--;) UU += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return UU
        },
        customAlphabet: function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let eU = "",
              nU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jU;
            for (; nU--;) eU += UU[Math.random() * UU.length | 0];
            return eU
          }
        }
      }, Bn
    }

    function BF() {
      if (Yn) return rn;
      Yn = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: jU
      } = an, {
        existsSync: eU,
        readFileSync: nU
      } = an, {
        dirname: FU,
        join: OU
      } = an;
      class pU {
        constructor(UU, jU) {
          if (!1 === jU.map) return;
          this.loadAnnotation(UU), this.inline = this.startWith(this.annotation, "data:");
          let eU = jU.map ? jU.map.prev : void 0,
            nU = this.loadMap(jU.from, eU);
          !this.mapFile && jU.from && (this.mapFile = jU.from), this.mapFile && (this.root = FU(this.mapFile)), nU && (this.text = nU)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new UU(this.text)), this.consumerCache
        }
        decodeInline(UU) {
          if (/^data:application\/json;charset=utf-?8,/.test(UU) || /^data:application\/json,/.test(UU)) return decodeURIComponent(UU.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(UU) || /^data:application\/json;base64,/.test(UU)) return jU = UU.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(jU, "base64").toString() : window.atob(jU);
          var jU;
          let eU = UU.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + eU)
        }
        getAnnotationURL(UU) {
          return UU.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(UU) {
          return "object" === typeof UU && ("string" === typeof UU.mappings || "string" === typeof UU._mappings || Array.isArray(UU.sections))
        }
        loadAnnotation(UU) {
          let jU = UU.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!jU) return;
          let eU = UU.lastIndexOf(jU.pop()),
            nU = UU.indexOf("*/", eU);
          eU > -1 && nU > -1 && (this.annotation = this.getAnnotationURL(UU.substring(eU, nU)))
        }
        loadFile(UU) {
          if (this.root = FU(UU), eU(UU)) return this.mapFile = UU, nU(UU, "utf-8").toString().trim()
        }
        loadMap(eU, nU) {
          if (!1 === nU) return !1;
          if (nU) {
            if ("string" === typeof nU) return nU;
            if ("function" !== typeof nU) {
              if (nU instanceof UU) return jU.fromSourceMap(nU).toString();
              if (nU instanceof jU) return nU.toString();
              if (this.isMap(nU)) return JSON.stringify(nU);
              throw new Error("Unsupported previous source map format: " + nU.toString())
            } {
              let UU = nU(eU);
              if (UU) {
                let jU = this.loadFile(UU);
                if (!jU) throw new Error("Unable to load previous source map: " + UU.toString());
                return jU
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let UU = this.annotation;
              return eU && (UU = OU(FU(eU), UU)), this.loadFile(UU)
            }
          }
        }
        startWith(UU, jU) {
          return !!UU && UU.substr(0, jU.length) === jU
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return rn = pU, pU.default = pU, rn
    }

    function ZF() {
      if (Gn) return In;
      Gn = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: jU
      } = an, {
        fileURLToPath: eU,
        pathToFileURL: nU
      } = an, {
        isAbsolute: FU,
        resolve: OU
      } = an, {
        nanoid: pU
      } = EF(), KU = an, TU = tn(), wU = BF(), qU = Symbol("fromOffsetCache"), uU = Boolean(UU && jU), AU = Boolean(OU && FU);
      class lU {
        constructor(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
          if (this.css = UU.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, jU.from && (!AU || /^\w+:\/\//.test(jU.from) || FU(jU.from) ? this.file = jU.from : this.file = OU(jU.from)), AU && uU) {
            let UU = new wU(this.css, jU);
            if (UU.text) {
              this.map = UU;
              let jU = UU.consumer().file;
              !this.file && jU && (this.file = this.mapResolve(jU))
            }
          }
          this.file || (this.id = "<input css " + pU(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(UU, jU, eU) {
          let FU, OU, pU, KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (jU && "object" === typeof jU) {
            let UU = jU,
              nU = eU;
            if ("number" === typeof UU.offset) {
              let nU = this.fromOffset(UU.offset);
              jU = nU.line, eU = nU.col
            } else jU = UU.line, eU = UU.column;
            if ("number" === typeof nU.offset) {
              let UU = this.fromOffset(nU.offset);
              OU = UU.line, pU = UU.col
            } else OU = nU.line, pU = nU.column
          } else if (!eU) {
            let UU = this.fromOffset(jU);
            jU = UU.line, eU = UU.col
          }
          let wU = this.origin(jU, eU, OU, pU);
          return FU = wU ? new TU(UU, void 0 === wU.endLine ? wU.line : {
            column: wU.column,
            line: wU.line
          }, void 0 === wU.endLine ? wU.column : {
            column: wU.endColumn,
            line: wU.endLine
          }, wU.source, wU.file, KU.plugin) : new TU(UU, void 0 === OU ? jU : {
            column: eU,
            line: jU
          }, void 0 === OU ? eU : {
            column: pU,
            line: OU
          }, this.css, this.file, KU.plugin), FU.input = {
            column: eU,
            endColumn: pU,
            endLine: OU,
            line: jU,
            source: this.css
          }, this.file && (nU && (FU.input.url = nU(this.file).toString()), FU.input.file = this.file), FU
        }
        fromOffset(UU) {
          let jU, eU;
          if (this[qU]) eU = this[qU];
          else {
            let UU = this.css.split("\n");
            eU = new Array(UU.length);
            let jU = 0;
            for (let nU = 0, FU = UU.length; nU < FU; nU++) eU[nU] = jU, jU += UU[nU].length + 1;
            this[qU] = eU
          }
          jU = eU[eU.length - 1];
          let nU = 0;
          if (UU >= jU) nU = eU.length - 1;
          else {
            let jU, FU = eU.length - 2;
            for (; nU < FU;)
              if (jU = nU + (FU - nU >> 1), UU < eU[jU]) FU = jU - 1;
              else {
                if (!(UU >= eU[jU + 1])) {
                  nU = jU;
                  break
                }
                nU = jU + 1
              }
          }
          return {
            col: UU - eU[nU] + 1,
            line: nU + 1
          }
        }
        mapResolve(UU) {
          return /^\w+:\/\//.test(UU) ? UU : OU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
        }
        origin(UU, jU, OU, pU) {
          if (!this.map) return !1;
          let KU, TU, wU = this.map.consumer(),
            qU = wU.originalPositionFor({
              column: jU,
              line: UU
            });
          if (!qU.source) return !1;
          "number" === typeof OU && (KU = wU.originalPositionFor({
            column: pU,
            line: OU
          })), TU = FU(qU.source) ? nU(qU.source) : new URL(qU.source, this.map.consumer().sourceRoot || nU(this.map.mapFile));
          let uU = {
            column: qU.column,
            endColumn: KU && KU.column,
            endLine: KU && KU.line,
            line: qU.line,
            url: TU.toString()
          };
          if ("file:" === TU.protocol) {
            if (!eU) throw new Error("file: protocol is not available in this PostCSS build");
            uU.file = eU(TU)
          }
          let AU = wU.sourceContentFor(qU.source);
          return AU && (uU.source = AU), uU
        }
        toJSON() {
          let UU = {};
          for (let jU of ["hasBOM", "css", "file", "id"]) null != this[jU] && (UU[jU] = this[jU]);
          return this.map && (UU.map = {
            ...this.map
          }, UU.map.consumerCache && (UU.map.consumerCache = void 0)), UU
        }
        get from() {
          return this.file || this.id
        }
      }
      return In = lU, lU.default = lU, KU && KU.registerInput && KU.registerInput(lU), In
    }

    function rF() {
      if (Vn) return hn;
      Vn = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: jU
      } = an, {
        dirname: eU,
        relative: nU,
        resolve: FU,
        sep: OU
      } = an, {
        pathToFileURL: pU
      } = an, KU = ZF(), TU = Boolean(UU && jU), wU = Boolean(eU && FU && nU && OU);
      return hn = class {
        constructor(UU, jU, eU, nU) {
          this.stringify = UU, this.mapOpts = eU.map || {}, this.root = jU, this.opts = eU, this.css = nU, this.originalCSS = nU, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let UU;
          UU = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let jU = "\n";
          this.css.includes("\r\n") && (jU = "\r\n"), this.css += jU + "/*# sourceMappingURL=" + UU + " */"
        }
        applyPrevMaps() {
          for (let jU of this.previous()) {
            let nU, FU = this.toUrl(this.path(jU.file)),
              OU = jU.root || eU(jU.file);
            !1 === this.mapOpts.sourcesContent ? (nU = new UU(jU.text), nU.sourcesContent && (nU.sourcesContent = null)) : nU = jU.consumer(), this.map.applySourceMap(nU, FU, this.toUrl(this.path(OU)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let UU;
              for (let jU = this.root.nodes.length - 1; jU >= 0; jU--) UU = this.root.nodes[jU], "comment" === UU.type && 0 === UU.text.indexOf("# sourceMappingURL=") && this.root.removeChild(jU)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), wU && TU && this.isMap()) return this.generateMap();
          {
            let UU = "";
            return this.stringify(this.root, (jU => {
              UU += jU
            })), [UU]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let UU = this.previous()[0].consumer();
            UU.file = this.outputFile(), this.map = jU.fromSourceMap(UU, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new jU({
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
          this.css = "", this.map = new jU({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let UU, eU, nU = 1,
            FU = 1,
            OU = "<no source>",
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
          this.stringify(this.root, ((jU, KU, TU) => {
            if (this.css += jU, KU && "end" !== TU && (pU.generated.line = nU, pU.generated.column = FU - 1, KU.source && KU.source.start ? (pU.source = this.sourcePath(KU), pU.original.line = KU.source.start.line, pU.original.column = KU.source.start.column - 1, this.map.addMapping(pU)) : (pU.source = OU, pU.original.line = 1, pU.original.column = 0, this.map.addMapping(pU))), UU = jU.match(/\n/g), UU ? (nU += UU.length, eU = jU.lastIndexOf("\n"), FU = jU.length - eU) : FU += jU.length, KU && "start" !== TU) {
              let UU = KU.parent || {
                raws: {}
              };
              ("decl" === KU.type || "atrule" === KU.type && !KU.nodes) && KU === UU.last && !UU.raws.semicolon || (KU.source && KU.source.end ? (pU.source = this.sourcePath(KU), pU.original.line = KU.source.end.line, pU.original.column = KU.source.end.column - 1, pU.generated.line = nU, pU.generated.column = FU - 2, this.map.addMapping(pU)) : (pU.source = OU, pU.original.line = 1, pU.original.column = 0, pU.generated.line = nU, pU.generated.column = FU - 1, this.map.addMapping(pU)))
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
          let jU = this.memoizedPaths.get(UU);
          if (jU) return jU;
          let OU = this.opts.to ? eU(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (OU = eU(FU(OU, this.mapOpts.annotation)));
          let pU = nU(OU, UU);
          return this.memoizedPaths.set(UU, pU), pU
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((UU => {
              if (UU.source && UU.source.input.map) {
                let jU = UU.source.input.map;
                this.previousMaps.includes(jU) || this.previousMaps.push(jU)
              }
            }));
            else {
              let UU = new KU(this.originalCSS, this.opts);
              UU.map && this.previousMaps.push(UU.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let UU = {};
          if (this.root) this.root.walk((jU => {
            if (jU.source) {
              let eU = jU.source.input.from;
              if (eU && !UU[eU]) {
                UU[eU] = !0;
                let nU = this.usesFileUrls ? this.toFileUrl(eU) : this.toUrl(this.path(eU));
                this.map.setSourceContent(nU, jU.source.input.css)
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
          let jU = this.memoizedFileURLs.get(UU);
          if (jU) return jU;
          if (pU) {
            let jU = pU(UU).toString();
            return this.memoizedFileURLs.set(UU, jU), jU
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(UU) {
          let jU = this.memoizedURLs.get(UU);
          if (jU) return jU;
          "\\" === OU && (UU = UU.replace(/\\/g, "/"));
          let eU = encodeURI(UU).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(UU, eU), eU
        }
      }
    }

    function YF() {
      if (gn) return yn;
      gn = 1;
      let UU = XF();
      class jU extends UU {
        constructor(UU) {
          super(UU), this.type = "comment"
        }
      }
      return yn = jU, jU.default = jU, yn
    }

    function IF() {
      if (Cn) return Qn;
      Cn = 1;
      let UU, jU, eU, nU, {
          isClean: FU,
          my: OU
        } = SF(),
        pU = oF(),
        KU = YF(),
        TU = XF();

      function wU(UU) {
        return UU.map((UU => (UU.nodes && (UU.nodes = wU(UU.nodes)), delete UU.source, UU)))
      }

      function qU(UU) {
        if (UU[FU] = !1, UU.proxyOf.nodes)
          for (let jU of UU.proxyOf.nodes) qU(jU)
      }
      class uU extends TU {
        append() {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          for (let nU of jU) {
            let UU = this.normalize(nU, this.last);
            for (let jU of UU) this.proxyOf.nodes.push(jU)
          }
          return this.markDirty(), this
        }
        cleanRaws(UU) {
          if (super.cleanRaws(UU), this.nodes)
            for (let jU of this.nodes) jU.cleanRaws(UU)
        }
        each(UU) {
          if (!this.proxyOf.nodes) return;
          let jU, eU, nU = this.getIterator();
          for (; this.indexes[nU] < this.proxyOf.nodes.length && (jU = this.indexes[nU], eU = UU(this.proxyOf.nodes[jU], jU), !1 !== eU);) this.indexes[nU] += 1;
          return delete this.indexes[nU], eU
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
            get: (UU, jU) => "proxyOf" === jU ? UU : UU[jU] ? "each" === jU || "string" === typeof jU && jU.startsWith("walk") ? function() {
              for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
              return UU[jU](...nU.map((UU => "function" === typeof UU ? (jU, eU) => UU(jU.toProxy(), eU) : UU)))
            } : "every" === jU || "some" === jU ? eU => UU[jU]((function(UU) {
              for (var jU = arguments.length, nU = new Array(jU > 1 ? jU - 1 : 0), FU = 1; FU < jU; FU++) nU[FU - 1] = arguments[FU];
              return eU(UU.toProxy(), ...nU)
            })) : "root" === jU ? () => UU.root().toProxy() : "nodes" === jU ? UU.nodes.map((UU => UU.toProxy())) : "first" === jU || "last" === jU ? UU[jU].toProxy() : UU[jU] : UU[jU],
            set: (UU, jU, eU) => (UU[jU] === eU || (UU[jU] = eU, "name" !== jU && "params" !== jU && "selector" !== jU || UU.markDirty()), !0)
          }
        }
        index(UU) {
          return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
        }
        insertAfter(UU, jU) {
          let eU, nU = this.index(UU),
            FU = this.normalize(jU, this.proxyOf.nodes[nU]).reverse();
          nU = this.index(UU);
          for (let OU of FU) this.proxyOf.nodes.splice(nU + 1, 0, OU);
          for (let OU in this.indexes) eU = this.indexes[OU], nU < eU && (this.indexes[OU] = eU + FU.length);
          return this.markDirty(), this
        }
        insertBefore(UU, jU) {
          let eU, nU = this.index(UU),
            FU = 0 === nU && "prepend",
            OU = this.normalize(jU, this.proxyOf.nodes[nU], FU).reverse();
          nU = this.index(UU);
          for (let pU of OU) this.proxyOf.nodes.splice(nU, 0, pU);
          for (let pU in this.indexes) eU = this.indexes[pU], nU <= eU && (this.indexes[pU] = eU + OU.length);
          return this.markDirty(), this
        }
        normalize(nU, TU) {
          if ("string" === typeof nU) nU = wU(UU(nU).nodes);
          else if ("undefined" === typeof nU) nU = [];
          else if (Array.isArray(nU)) {
            nU = nU.slice(0);
            for (let UU of nU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if ("root" === nU.type && "document" !== this.type) {
            nU = nU.nodes.slice(0);
            for (let UU of nU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if (nU.type) nU = [nU];
          else if (nU.prop) {
            if ("undefined" === typeof nU.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof nU.value && (nU.value = String(nU.value)), nU = [new pU(nU)]
          } else if (nU.selector) nU = [new jU(nU)];
          else if (nU.name) nU = [new eU(nU)];
          else {
            if (!nU.text) throw new Error("Unknown node type in node creation");
            nU = [new KU(nU)]
          }
          return nU.map((UU => (UU[OU] || uU.rebuild(UU), (UU = UU.proxyOf).parent && UU.parent.removeChild(UU), UU[FU] && qU(UU), "undefined" === typeof UU.raws.before && TU && "undefined" !== typeof TU.raws.before && (UU.raws.before = TU.raws.before.replace(/\S/g, "")), UU.parent = this.proxyOf, UU)))
        }
        prepend() {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          jU = jU.reverse();
          for (let nU of jU) {
            let UU = this.normalize(nU, this.first, "prepend").reverse();
            for (let jU of UU) this.proxyOf.nodes.unshift(jU);
            for (let jU in this.indexes) this.indexes[jU] = this.indexes[jU] + UU.length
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
          let jU;
          UU = this.index(UU), this.proxyOf.nodes[UU].parent = void 0, this.proxyOf.nodes.splice(UU, 1);
          for (let eU in this.indexes) jU = this.indexes[eU], jU >= UU && (this.indexes[eU] = jU - 1);
          return this.markDirty(), this
        }
        replaceValues(UU, jU, eU) {
          return eU || (eU = jU, jU = {}), this.walkDecls((nU => {
            jU.props && !jU.props.includes(nU.prop) || jU.fast && !nU.value.includes(jU.fast) || (nU.value = nU.value.replace(UU, eU))
          })), this.markDirty(), this
        }
        some(UU) {
          return this.nodes.some(UU)
        }
        walk(UU) {
          return this.each(((jU, eU) => {
            let nU;
            try {
              nU = UU(jU, eU)
            } catch (FU) {
              throw jU.addToError(FU)
            }
            return !1 !== nU && jU.walk && (nU = jU.walk(UU)), nU
          }))
        }
        walkAtRules(UU, jU) {
          return jU ? UU instanceof RegExp ? this.walk(((eU, nU) => {
            if ("atrule" === eU.type && UU.test(eU.name)) return jU(eU, nU)
          })) : this.walk(((eU, nU) => {
            if ("atrule" === eU.type && eU.name === UU) return jU(eU, nU)
          })) : (jU = UU, this.walk(((UU, eU) => {
            if ("atrule" === UU.type) return jU(UU, eU)
          })))
        }
        walkComments(UU) {
          return this.walk(((jU, eU) => {
            if ("comment" === jU.type) return UU(jU, eU)
          }))
        }
        walkDecls(UU, jU) {
          return jU ? UU instanceof RegExp ? this.walk(((eU, nU) => {
            if ("decl" === eU.type && UU.test(eU.prop)) return jU(eU, nU)
          })) : this.walk(((eU, nU) => {
            if ("decl" === eU.type && eU.prop === UU) return jU(eU, nU)
          })) : (jU = UU, this.walk(((UU, eU) => {
            if ("decl" === UU.type) return jU(UU, eU)
          })))
        }
        walkRules(UU, jU) {
          return jU ? UU instanceof RegExp ? this.walk(((eU, nU) => {
            if ("rule" === eU.type && UU.test(eU.selector)) return jU(eU, nU)
          })) : this.walk(((eU, nU) => {
            if ("rule" === eU.type && eU.selector === UU) return jU(eU, nU)
          })) : (jU = UU, this.walk(((UU, eU) => {
            if ("rule" === UU.type) return jU(UU, eU)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return uU.registerParse = jU => {
        UU = jU
      }, uU.registerRule = UU => {
        jU = UU
      }, uU.registerAtRule = UU => {
        eU = UU
      }, uU.registerRoot = UU => {
        nU = UU
      }, Qn = uU, uU.default = uU, uU.rebuild = UU => {
        "atrule" === UU.type ? Object.setPrototypeOf(UU, eU.prototype) : "rule" === UU.type ? Object.setPrototypeOf(UU, jU.prototype) : "decl" === UU.type ? Object.setPrototypeOf(UU, pU.prototype) : "comment" === UU.type ? Object.setPrototypeOf(UU, KU.prototype) : "root" === UU.type && Object.setPrototypeOf(UU, nU.prototype), UU[OU] = !0, UU.nodes && UU.nodes.forEach((UU => {
          uU.rebuild(UU)
        }))
      }, Qn
    }

    function GF() {
      if (kn) return mn;
      kn = 1;
      let UU, jU, eU = IF();
      class nU extends eU {
        constructor(UU) {
          super({
            type: "document",
            ...UU
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new jU, this, eU).stringify()
        }
      }
      return nU.registerLazyResult = jU => {
        UU = jU
      }, nU.registerProcessor = UU => {
        jU = UU
      }, mn = nU, nU.default = nU, mn
    }

    function hF() {
      if (bn) return sn;
      bn = 1;
      let UU = {};
      return sn = function(jU) {
        UU[jU] || (UU[jU] = !0, "undefined" !== typeof console && console.warn && console.warn(jU))
      }
    }

    function VF() {
      if (xn) return Mn;
      xn = 1;
      class UU {
        constructor(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = UU, jU.node && jU.node.source) {
            let UU = jU.node.rangeBy(jU);
            this.line = UU.start.line, this.column = UU.start.column, this.endLine = UU.end.line, this.endColumn = UU.end.column
          }
          for (let eU in jU) this[eU] = jU[eU]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Mn = UU, UU.default = UU, Mn
    }

    function yF() {
      if (Pn) return vn;
      Pn = 1;
      let UU = VF();
      class jU {
        constructor(UU, jU, eU) {
          this.processor = UU, this.messages = [], this.root = jU, this.opts = eU, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(jU) {
          let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          eU.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (eU.plugin = this.lastPlugin.postcssPlugin);
          let nU = new UU(jU, eU);
          return this.messages.push(nU), nU
        }
        warnings() {
          return this.messages.filter((UU => "warning" === UU.type))
        }
        get content() {
          return this.css
        }
      }
      return vn = jU, jU.default = jU, vn
    }

    function iF() {
      if (eF) return jF;
      eF = 1;
      let UU = IF();
      class jU extends UU {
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
      return jF = jU, jU.default = jU, UU.registerAtRule(jU), jF
    }

    function gF() {
      if (FF) return nF;
      FF = 1;
      let UU, jU, eU = IF();
      class nU extends eU {
        constructor(UU) {
          super(UU), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(UU, jU, eU) {
          let nU = super.normalize(UU);
          if (jU)
            if ("prepend" === eU) this.nodes.length > 1 ? jU.raws.before = this.nodes[1].raws.before : delete jU.raws.before;
            else if (this.first !== jU)
            for (let FU of nU) FU.raws.before = jU.raws.before;
          return nU
        }
        removeChild(UU, jU) {
          let eU = this.index(UU);
          return !jU && 0 === eU && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[eU].raws.before), super.removeChild(UU)
        }
        toResult() {
          let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new jU, this, eU).stringify()
        }
      }
      return nU.registerLazyResult = jU => {
        UU = jU
      }, nU.registerProcessor = UU => {
        jU = UU
      }, nF = nU, nU.default = nU, eU.registerRoot(nU), nF
    }

    function QF() {
      if (pF) return OF;
      pF = 1;
      let UU = {
        comma: jU => UU.split(jU, [","], !0),
        space: jU => UU.split(jU, [" ", "\n", "\t"]),
        split(UU, jU, eU) {
          let nU = [],
            FU = "",
            OU = !1,
            pU = 0,
            KU = !1,
            TU = "",
            wU = !1;
          for (let qU of UU) wU ? wU = !1 : "\\" === qU ? wU = !0 : KU ? qU === TU && (KU = !1) : '"' === qU || "'" === qU ? (KU = !0, TU = qU) : "(" === qU ? pU += 1 : ")" === qU ? pU > 0 && (pU -= 1) : 0 === pU && jU.includes(qU) && (OU = !0), OU ? ("" !== FU && nU.push(FU.trim()), FU = "", OU = !1) : FU += qU;
          return (eU || "" !== FU) && nU.push(FU.trim()), nU
        }
      };
      return OF = UU, UU.default = UU, OF
    }

    function CF() {
      if (TF) return KF;
      TF = 1;
      let UU = IF(),
        jU = QF();
      class eU extends UU {
        constructor(UU) {
          super(UU), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return jU.comma(this.selector)
        }
        set selectors(UU) {
          let jU = this.selector ? this.selector.match(/,\s*/) : null,
            eU = jU ? jU[0] : "," + this.raw("between", "beforeOpen");
          this.selector = UU.join(eU)
        }
      }
      return KF = eU, eU.default = eU, UU.registerRule(eU), KF
    }

    function mF() {
      if (qF) return wF;
      qF = 1;
      let UU = oF(),
        jU = function() {
          if (UF) return dn;
          UF = 1;
          const UU = "'".charCodeAt(0),
            jU = '"'.charCodeAt(0),
            eU = "\\".charCodeAt(0),
            nU = "/".charCodeAt(0),
            FU = "\n".charCodeAt(0),
            OU = " ".charCodeAt(0),
            pU = "\f".charCodeAt(0),
            KU = "\t".charCodeAt(0),
            TU = "\r".charCodeAt(0),
            wU = "[".charCodeAt(0),
            qU = "]".charCodeAt(0),
            uU = "(".charCodeAt(0),
            AU = ")".charCodeAt(0),
            lU = "{".charCodeAt(0),
            JU = "}".charCodeAt(0),
            WU = ";".charCodeAt(0),
            aU = "*".charCodeAt(0),
            zU = ":".charCodeAt(0),
            fU = "@".charCodeAt(0),
            tU = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            HU = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            DU = /.[\r\n"'(/\\]/,
            RU = /[\da-f]/i;
          return dn = function(LU) {
            let SU, cU, NU, XU, oU, EU, BU, ZU, rU, YU, IU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              GU = LU.css.valueOf(),
              hU = IU.ignoreErrors,
              VU = GU.length,
              yU = 0,
              iU = [],
              gU = [];

            function QU(UU) {
              throw LU.error("Unclosed " + UU, yU)
            }
            return {
              back: function(UU) {
                gU.push(UU)
              },
              endOfFile: function() {
                return 0 === gU.length && yU >= VU
              },
              nextToken: function(LU) {
                if (gU.length) return gU.pop();
                if (yU >= VU) return;
                let IU = !!LU && LU.ignoreUnclosed;
                switch (SU = GU.charCodeAt(yU), SU) {
                  case FU:
                  case OU:
                  case KU:
                  case TU:
                  case pU:
                    cU = yU;
                    do {
                      cU += 1, SU = GU.charCodeAt(cU)
                    } while (SU === OU || SU === FU || SU === KU || SU === TU || SU === pU);
                    YU = ["space", GU.slice(yU, cU)], yU = cU - 1;
                    break;
                  case wU:
                  case qU:
                  case lU:
                  case JU:
                  case zU:
                  case WU:
                  case AU: {
                    let UU = String.fromCharCode(SU);
                    YU = [UU, UU, yU];
                    break
                  }
                  case uU:
                    if (ZU = iU.length ? iU.pop()[1] : "", rU = GU.charCodeAt(yU + 1), "url" === ZU && rU !== UU && rU !== jU && rU !== OU && rU !== FU && rU !== KU && rU !== pU && rU !== TU) {
                      cU = yU;
                      do {
                        if (EU = !1, cU = GU.indexOf(")", cU + 1), -1 === cU) {
                          if (hU || IU) {
                            cU = yU;
                            break
                          }
                          QU("bracket")
                        }
                        for (BU = cU; GU.charCodeAt(BU - 1) === eU;) BU -= 1, EU = !EU
                      } while (EU);
                      YU = ["brackets", GU.slice(yU, cU + 1), yU, cU], yU = cU
                    } else cU = GU.indexOf(")", yU + 1), XU = GU.slice(yU, cU + 1), -1 === cU || DU.test(XU) ? YU = ["(", "(", yU] : (YU = ["brackets", XU, yU, cU], yU = cU);
                    break;
                  case UU:
                  case jU:
                    NU = SU === UU ? "'" : '"', cU = yU;
                    do {
                      if (EU = !1, cU = GU.indexOf(NU, cU + 1), -1 === cU) {
                        if (hU || IU) {
                          cU = yU + 1;
                          break
                        }
                        QU("string")
                      }
                      for (BU = cU; GU.charCodeAt(BU - 1) === eU;) BU -= 1, EU = !EU
                    } while (EU);
                    YU = ["string", GU.slice(yU, cU + 1), yU, cU], yU = cU;
                    break;
                  case fU:
                    tU.lastIndex = yU + 1, tU.test(GU), cU = 0 === tU.lastIndex ? GU.length - 1 : tU.lastIndex - 2, YU = ["at-word", GU.slice(yU, cU + 1), yU, cU], yU = cU;
                    break;
                  case eU:
                    for (cU = yU, oU = !0; GU.charCodeAt(cU + 1) === eU;) cU += 1, oU = !oU;
                    if (SU = GU.charCodeAt(cU + 1), oU && SU !== nU && SU !== OU && SU !== FU && SU !== KU && SU !== TU && SU !== pU && (cU += 1, RU.test(GU.charAt(cU)))) {
                      for (; RU.test(GU.charAt(cU + 1));) cU += 1;
                      GU.charCodeAt(cU + 1) === OU && (cU += 1)
                    }
                    YU = ["word", GU.slice(yU, cU + 1), yU, cU], yU = cU;
                    break;
                  default:
                    SU === nU && GU.charCodeAt(yU + 1) === aU ? (cU = GU.indexOf("*/", yU + 2) + 1, 0 === cU && (hU || IU ? cU = GU.length : QU("comment")), YU = ["comment", GU.slice(yU, cU + 1), yU, cU], yU = cU) : (HU.lastIndex = yU + 1, HU.test(GU), cU = 0 === HU.lastIndex ? GU.length - 1 : HU.lastIndex - 2, YU = ["word", GU.slice(yU, cU + 1), yU, cU], iU.push(YU), yU = cU)
                }
                return yU++, YU
              },
              position: function() {
                return yU
              }
            }
          }, dn
        }(),
        eU = YF(),
        nU = iF(),
        FU = gF(),
        OU = CF();
      const pU = {
        empty: !0,
        space: !0
      };
      return wF = class {
        constructor(UU) {
          this.input = UU, this.root = new FU, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: UU,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(UU) {
          let jU, eU, FU, OU = new nU;
          OU.name = UU[1].slice(1), "" === OU.name && this.unnamedAtrule(OU, UU), this.init(OU, UU[2]);
          let pU = !1,
            KU = !1,
            TU = [],
            wU = [];
          for (; !this.tokenizer.endOfFile();) {
            if (jU = (UU = this.tokenizer.nextToken())[0], "(" === jU || "[" === jU ? wU.push("(" === jU ? ")" : "]") : "{" === jU && wU.length > 0 ? wU.push("}") : jU === wU[wU.length - 1] && wU.pop(), 0 === wU.length) {
              if (";" === jU) {
                OU.source.end = this.jR(UU[2]), OU.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === jU) {
                KU = !0;
                break
              }
              if ("}" === jU) {
                if (TU.length > 0) {
                  for (FU = TU.length - 1, eU = TU[FU]; eU && "space" === eU[0];) eU = TU[--FU];
                  eU && (OU.source.end = this.jR(eU[3] || eU[2]), OU.source.end.offset++)
                }
                this.end(UU);
                break
              }
              TU.push(UU)
            } else TU.push(UU);
            if (this.tokenizer.endOfFile()) {
              pU = !0;
              break
            }
          }
          OU.raws.between = this.spacesAndCommentsFromEnd(TU), TU.length ? (OU.raws.afterName = this.spacesAndCommentsFromStart(TU), this.raw(OU, "params", TU), pU && (UU = TU[TU.length - 1], OU.source.end = this.jR(UU[3] || UU[2]), OU.source.end.offset++, this.spaces = OU.raws.between, OU.raws.between = "")) : (OU.raws.afterName = "", OU.params = ""), KU && (OU.nodes = [], this.current = OU)
        }
        checkMissedSemicolon(UU) {
          let jU = this.colon(UU);
          if (!1 === jU) return;
          let eU, nU = 0;
          for (let FU = jU - 1; FU >= 0 && (eU = UU[FU], "space" === eU[0] || (nU += 1, 2 !== nU)); FU--);
          throw this.input.error("Missed semicolon", "word" === eU[0] ? eU[3] + 1 : eU[2])
        }
        colon(UU) {
          let jU, eU, nU, FU = 0;
          for (let [OU, pU] of UU.entries()) {
            if (jU = pU, eU = jU[0], "(" === eU && (FU += 1), ")" === eU && (FU -= 1), 0 === FU && ":" === eU) {
              if (nU) {
                if ("word" === nU[0] && "progid" === nU[1]) continue;
                return OU
              }
              this.doubleColon(jU)
            }
            nU = jU
          }
          return !1
        }
        comment(UU) {
          let jU = new eU;
          this.init(jU, UU[2]), jU.source.end = this.jR(UU[3] || UU[2]), jU.source.end.offset++;
          let nU = UU[1].slice(2, -2);
          if (/^\s*$/.test(nU)) jU.text = "", jU.raws.left = nU, jU.raws.right = "";
          else {
            let UU = nU.match(/^(\s*)([^]*\S)(\s*)$/);
            jU.text = UU[2], jU.raws.left = UU[1], jU.raws.right = UU[3]
          }
        }
        createTokenizer() {
          this.tokenizer = jU(this.input)
        }
        decl(jU, eU) {
          let nU = new UU;
          this.init(nU, jU[0][2]);
          let FU, OU = jU[jU.length - 1];
          for (";" === OU[0] && (this.semicolon = !0, jU.pop()), nU.source.end = this.jR(OU[3] || OU[2] || function(UU) {
              for (let jU = UU.length - 1; jU >= 0; jU--) {
                let eU = UU[jU],
                  nU = eU[3] || eU[2];
                if (nU) return nU
              }
            }(jU)), nU.source.end.offset++;
            "word" !== jU[0][0];) 1 === jU.length && this.unknownWord(jU), nU.raws.before += jU.shift()[1];
          for (nU.source.start = this.jR(jU[0][2]), nU.prop = ""; jU.length;) {
            let UU = jU[0][0];
            if (":" === UU || "space" === UU || "comment" === UU) break;
            nU.prop += jU.shift()[1]
          }
          for (nU.raws.between = ""; jU.length;) {
            if (FU = jU.shift(), ":" === FU[0]) {
              nU.raws.between += FU[1];
              break
            }
            "word" === FU[0] && /\w/.test(FU[1]) && this.unknownWord([FU]), nU.raws.between += FU[1]
          }
          "_" !== nU.prop[0] && "*" !== nU.prop[0] || (nU.raws.before += nU.prop[0], nU.prop = nU.prop.slice(1));
          let pU, KU = [];
          for (; jU.length && (pU = jU[0][0], "space" === pU || "comment" === pU);) KU.push(jU.shift());
          this.precheckMissedSemicolon(jU);
          for (let UU = jU.length - 1; UU >= 0; UU--) {
            if (FU = jU[UU], "!important" === FU[1].toLowerCase()) {
              nU.important = !0;
              let eU = this.stringFrom(jU, UU);
              eU = this.spacesFromEnd(jU) + eU, " !important" !== eU && (nU.raws.important = eU);
              break
            }
            if ("important" === FU[1].toLowerCase()) {
              let eU = jU.slice(0),
                FU = "";
              for (let jU = UU; jU > 0; jU--) {
                let UU = eU[jU][0];
                if (0 === FU.trim().indexOf("!") && "space" !== UU) break;
                FU = eU.pop()[1] + FU
              }
              0 === FU.trim().indexOf("!") && (nU.important = !0, nU.raws.important = FU, jU = eU)
            }
            if ("space" !== FU[0] && "comment" !== FU[0]) break
          }
          jU.some((UU => "space" !== UU[0] && "comment" !== UU[0])) && (nU.raws.between += KU.map((UU => UU[1])).join(""), KU = []), this.raw(nU, "value", KU.concat(jU), eU), nU.value.includes(":") && !eU && this.checkMissedSemicolon(jU)
        }
        doubleColon(UU) {
          throw this.input.error("Double colon", {
            offset: UU[2]
          }, {
            offset: UU[2] + UU[1].length
          })
        }
        emptyRule(UU) {
          let jU = new OU;
          this.init(jU, UU[2]), jU.selector = "", jU.raws.between = "", this.current = jU
        }
        end(UU) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.jR(UU[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(UU)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.jR(this.tokenizer.position())
        }
        freeSemicolon(UU) {
          if (this.spaces += UU[1], this.current.nodes) {
            let UU = this.current.nodes[this.current.nodes.length - 1];
            UU && "rule" === UU.type && !UU.raws.ownSemicolon && (UU.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        jR(UU) {
          let jU = this.input.fromOffset(UU);
          return {
            column: jU.col,
            line: jU.line,
            offset: UU
          }
        }
        init(UU, jU) {
          this.current.push(UU), UU.source = {
            input: this.input,
            start: this.jR(jU)
          }, UU.raws.before = this.spaces, this.spaces = "", "comment" !== UU.type && (this.semicolon = !1)
        }
        other(UU) {
          let jU = !1,
            eU = null,
            nU = !1,
            FU = null,
            OU = [],
            pU = UU[1].startsWith("--"),
            KU = [],
            TU = UU;
          for (; TU;) {
            if (eU = TU[0], KU.push(TU), "(" === eU || "[" === eU) FU || (FU = TU), OU.push("(" === eU ? ")" : "]");
            else if (pU && nU && "{" === eU) FU || (FU = TU), OU.push("}");
            else if (0 === OU.length) {
              if (";" === eU) {
                if (nU) return void this.decl(KU, pU);
                break
              }
              if ("{" === eU) return void this.rule(KU);
              if ("}" === eU) {
                this.tokenizer.back(KU.pop()), jU = !0;
                break
              }
              ":" === eU && (nU = !0)
            } else eU === OU[OU.length - 1] && (OU.pop(), 0 === OU.length && (FU = null));
            TU = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (jU = !0), OU.length > 0 && this.unclosedBracket(FU), jU && nU) {
            if (!pU)
              for (; KU.length && (TU = KU[KU.length - 1][0], "space" === TU || "comment" === TU);) this.tokenizer.back(KU.pop());
            this.decl(KU, pU)
          } else this.unknownWord(KU)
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
        raw(UU, jU, eU, nU) {
          let FU, OU, KU, TU, wU = eU.length,
            qU = "",
            uU = !0;
          for (let AU = 0; AU < wU; AU += 1) FU = eU[AU], OU = FU[0], "space" !== OU || AU !== wU - 1 || nU ? "comment" === OU ? (TU = eU[AU - 1] ? eU[AU - 1][0] : "empty", KU = eU[AU + 1] ? eU[AU + 1][0] : "empty", pU[TU] || pU[KU] || "," === qU.slice(-1) ? uU = !1 : qU += FU[1]) : qU += FU[1] : uU = !1;
          if (!uU) {
            let nU = eU.reduce(((UU, jU) => UU + jU[1]), "");
            UU.raws[jU] = {
              raw: nU,
              value: qU
            }
          }
          UU[jU] = qU
        }
        rule(UU) {
          UU.pop();
          let jU = new OU;
          this.init(jU, UU[0][2]), jU.raws.between = this.spacesAndCommentsFromEnd(UU), this.raw(jU, "selector", UU), this.current = jU
        }
        spacesAndCommentsFromEnd(UU) {
          let jU, eU = "";
          for (; UU.length && (jU = UU[UU.length - 1][0], "space" === jU || "comment" === jU);) eU = UU.pop()[1] + eU;
          return eU
        }
        spacesAndCommentsFromStart(UU) {
          let jU, eU = "";
          for (; UU.length && (jU = UU[0][0], "space" === jU || "comment" === jU);) eU += UU.shift()[1];
          return eU
        }
        spacesFromEnd(UU) {
          let jU, eU = "";
          for (; UU.length && (jU = UU[UU.length - 1][0], "space" === jU);) eU = UU.pop()[1] + eU;
          return eU
        }
        stringFrom(UU, jU) {
          let eU = "";
          for (let nU = jU; nU < UU.length; nU++) eU += UU[nU][1];
          return UU.splice(jU, UU.length - jU), eU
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
        unnamedAtrule(UU, jU) {
          throw this.input.error("At-rule without name", {
            offset: jU[2]
          }, {
            offset: jU[2] + jU[1].length
          })
        }
      }
    }

    function kF() {
      if (AF) return uF;
      AF = 1;
      let UU = IF(),
        jU = mF(),
        eU = ZF();

      function nU(UU, nU) {
        let FU = new eU(UU, nU),
          OU = new jU(FU);
        try {
          OU.parse()
        } catch (pU) {
          throw pU
        }
        return OU.root
      }
      return uF = nU, nU.default = nU, UU.registerParse(nU), uF
    }

    function sF() {
      if (JF) return lF;
      JF = 1;
      let {
        isClean: UU,
        my: jU
      } = SF(), eU = rF(), nU = NF(), FU = IF(), OU = GF(), pU = (hF(), yF()), KU = kF(), TU = gF();
      const wU = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        qU = {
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
        uU = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function AU(UU) {
        return "object" === typeof UU && "function" === typeof UU.then
      }

      function lU(UU) {
        let jU = !1,
          eU = wU[UU.type];
        return "decl" === UU.type ? jU = UU.prop.toLowerCase() : "atrule" === UU.type && (jU = UU.name.toLowerCase()), jU && UU.append ? [eU, eU + "-" + jU, 0, eU + "Exit", eU + "Exit-" + jU] : jU ? [eU, eU + "-" + jU, eU + "Exit", eU + "Exit-" + jU] : UU.append ? [eU, 0, eU + "Exit"] : [eU, eU + "Exit"]
      }

      function JU(UU) {
        let jU;
        return jU = "document" === UU.type ? ["Document", 0, "DocumentExit"] : "root" === UU.type ? ["Root", 0, "RootExit"] : lU(UU), {
          eventIndex: 0,
          events: jU,
          iterator: 0,
          node: UU,
          visitorIndex: 0,
          visitors: []
        }
      }

      function WU(jU) {
        return jU[UU] = !1, jU.nodes && jU.nodes.forEach((UU => WU(UU))), jU
      }
      let aU = {};
      class zU {
        constructor(UU, eU, nU) {
          let OU;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof eU || null === eU || "root" !== eU.type && "document" !== eU.type)
            if (eU instanceof zU || eU instanceof pU) OU = WU(eU.root), eU.map && ("undefined" === typeof nU.map && (nU.map = {}), nU.map.inline || (nU.map.inline = !1), nU.map.prev = eU.map);
            else {
              let UU = KU;
              nU.syntax && (UU = nU.syntax.parse), nU.parser && (UU = nU.parser), UU.parse && (UU = UU.parse);
              try {
                OU = UU(eU, nU)
              } catch (TU) {
                this.processed = !0, this.error = TU
              }
              OU && !OU[jU] && FU.rebuild(OU)
            }
          else OU = WU(eU);
          this.result = new pU(UU, OU, nU), this.helpers = {
            ...aU,
            postcss: aU,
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
        handleError(UU, jU) {
          let eU = this.result.lastPlugin;
          try {
            jU && jU.addToError(UU), this.error = UU, "CssSyntaxError" !== UU.name || UU.plugin ? eU.postcssVersion : (UU.plugin = eU.postcssPlugin, UU.setMessage())
          } catch (nU) {
            console && console.error && console.error(nU)
          }
          return UU
        }
        prepareVisitors() {
          this.listeners = {};
          let UU = (UU, jU, eU) => {
            this.listeners[jU] || (this.listeners[jU] = []), this.listeners[jU].push([UU, eU])
          };
          for (let jU of this.plugins)
            if ("object" === typeof jU)
              for (let eU in jU) {
                if (!qU[eU] && /^[A-Z]/.test(eU)) throw new Error(`Unknown event ${eU} in ${jU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!uU[eU])
                  if ("object" === typeof jU[eU])
                    for (let nU in jU[eU]) UU(jU, "*" === nU ? eU : eU + "-" + nU.toLowerCase(), jU[eU][nU]);
                  else "function" === typeof jU[eU] && UU(jU, eU, jU[eU])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let UU = 0; UU < this.plugins.length; UU++) {
            let eU = this.plugins[UU],
              nU = this.runOnRoot(eU);
            if (AU(nU)) try {
              await nU
            } catch (jU) {
              throw this.handleError(jU)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jU = this.result.root;
            for (; !jU[UU];) {
              jU[UU] = !0;
              let nU = [JU(jU)];
              for (; nU.length > 0;) {
                let UU = this.visitTick(nU);
                if (AU(UU)) try {
                  await UU
                } catch (eU) {
                  let UU = nU[nU.length - 1].node;
                  throw this.handleError(eU, UU)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [UU, nU] of this.listeners.OnceExit) {
                this.result.lastPlugin = UU;
                try {
                  if ("document" === jU.type) {
                    let UU = jU.nodes.map((UU => nU(UU, this.helpers)));
                    await Promise.all(UU)
                  } else await nU(jU, this.helpers)
                } catch (eU) {
                  throw this.handleError(eU)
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
                let jU = this.result.root.nodes.map((jU => UU.Once(jU, this.helpers)));
                return AU(jU[0]) ? Promise.all(jU) : jU
              }
              return UU.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof UU) return UU(this.result.root, this.result)
          } catch (jU) {
            throw this.handleError(jU)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let UU = this.result.opts,
            jU = nU;
          UU.syntax && (jU = UU.syntax.stringify), UU.stringifier && (jU = UU.stringifier), jU.stringify && (jU = jU.stringify);
          let FU = new eU(jU, this.result.root, this.result.opts).generate();
          return this.result.css = FU[0], this.result.map = FU[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let UU of this.plugins) {
            if (AU(this.runOnRoot(UU))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jU = this.result.root;
            for (; !jU[UU];) jU[UU] = !0, this.walkSync(jU);
            if (this.listeners.OnceExit)
              if ("document" === jU.type)
                for (let UU of jU.nodes) this.visitSync(this.listeners.OnceExit, UU);
              else this.visitSync(this.listeners.OnceExit, jU)
          }
          return this.result
        }
        then(UU, jU) {
          return this.async().then(UU, jU)
        }
        toString() {
          return this.css
        }
        visitSync(UU, jU) {
          for (let [nU, FU] of UU) {
            let UU;
            this.result.lastPlugin = nU;
            try {
              UU = FU(jU, this.helpers)
            } catch (eU) {
              throw this.handleError(eU, jU.proxyOf)
            }
            if ("root" !== jU.type && "document" !== jU.type && !jU.parent) return !0;
            if (AU(UU)) throw this.getAsyncError()
          }
        }
        visitTick(jU) {
          let eU = jU[jU.length - 1],
            {
              node: nU,
              visitors: FU
            } = eU;
          if ("root" !== nU.type && "document" !== nU.type && !nU.parent) return void jU.pop();
          if (FU.length > 0 && eU.visitorIndex < FU.length) {
            let [UU, jU] = FU[eU.visitorIndex];
            eU.visitorIndex += 1, eU.visitorIndex === FU.length && (eU.visitors = [], eU.visitorIndex = 0), this.result.lastPlugin = UU;
            try {
              return jU(nU.toProxy(), this.helpers)
            } catch (pU) {
              throw this.handleError(pU, nU)
            }
          }
          if (0 !== eU.iterator) {
            let FU, OU = eU.iterator;
            for (; FU = nU.nodes[nU.indexes[OU]];)
              if (nU.indexes[OU] += 1, !FU[UU]) return FU[UU] = !0, void jU.push(JU(FU));
            eU.iterator = 0, delete nU.indexes[OU]
          }
          let OU = eU.events;
          for (; eU.eventIndex < OU.length;) {
            let jU = OU[eU.eventIndex];
            if (eU.eventIndex += 1, 0 === jU) return void(nU.nodes && nU.nodes.length && (nU[UU] = !0, eU.iterator = nU.getIterator()));
            if (this.listeners[jU]) return void(eU.visitors = this.listeners[jU])
          }
          jU.pop()
        }
        walkSync(jU) {
          jU[UU] = !0;
          let eU = lU(jU);
          for (let nU of eU)
            if (0 === nU) jU.nodes && jU.each((jU => {
              jU[UU] || this.walkSync(jU)
            }));
            else {
              let UU = this.listeners[nU];
              if (UU && this.visitSync(UU, jU.toProxy())) return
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
      return zU.registerPostcss = UU => {
        aU = UU
      }, lF = zU, zU.default = zU, TU.registerLazyResult(zU), OU.registerLazyResult(zU), lF
    }

    function bF() {
      if (fF) return zF;
      fF = 1;
      let UU = function() {
          if (aF) return WF;
          aF = 1;
          let UU = rF(),
            jU = NF(),
            eU = (hF(), kF());
          const nU = yF();
          class FU {
            constructor(eU, FU, OU) {
              let pU;
              FU = FU.toString(), this.stringified = !1, this._processor = eU, this._css = FU, this._opts = OU, this._map = void 0;
              let KU = jU;
              this.result = new nU(this._processor, pU, this._opts), this.result.css = FU;
              let TU = this;
              Object.defineProperty(this.result, "root", {
                get: () => TU.root
              });
              let wU = new UU(KU, pU, this._opts, FU);
              if (wU.isMap()) {
                let [UU, jU] = wU.generate();
                UU && (this.result.css = UU), jU && (this.result.map = jU)
              } else wU.clearAnnotation(), this.result.css = wU.css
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
            then(UU, jU) {
              return this.async().then(UU, jU)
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
              let UU, jU = eU;
              try {
                UU = jU(this._css, this._opts)
              } catch (nU) {
                this.error = nU
              }
              if (this.error) throw this.error;
              return this._root = UU, UU
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return WF = FU, FU.default = FU, WF
        }(),
        jU = sF(),
        eU = GF(),
        nU = gF();
      class FU {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(UU)
        }
        normalize(UU) {
          let jU = [];
          for (let eU of UU)
            if (!0 === eU.postcss ? eU = eU() : eU.postcss && (eU = eU.postcss), "object" === typeof eU && Array.isArray(eU.plugins)) jU = jU.concat(eU.plugins);
            else if ("object" === typeof eU && eU.postcssPlugin) jU.push(eU);
          else if ("function" === typeof eU) jU.push(eU);
          else {
            if ("object" !== typeof eU || !eU.parse && !eU.stringify) throw new Error(eU + " is not a PostCSS plugin")
          }
          return jU
        }
        process(eU) {
          let nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || nU.parser || nU.stringifier || nU.syntax ? new jU(this, eU, nU) : new UU(this, eU, nU)
        }
        use(UU) {
          return this.plugins = this.plugins.concat(this.normalize([UU])), this
        }
      }
      return zF = FU, FU.default = FU, nU.registerProcessor(FU), eU.registerProcessor(FU), zF
    }
    const MF = qn(function() {
      if (RF) return DF;
      RF = 1;
      let UU = tn(),
        jU = oF(),
        eU = sF(),
        nU = IF(),
        FU = bF(),
        OU = NF(),
        pU = function() {
          if (HF) return tF;
          HF = 1;
          let UU = oF(),
            jU = BF(),
            eU = YF(),
            nU = iF(),
            FU = ZF(),
            OU = gF(),
            pU = CF();

          function KU(TU, wU) {
            if (Array.isArray(TU)) return TU.map((UU => KU(UU)));
            let {
              inputs: qU,
              ...uU
            } = TU;
            if (qU) {
              wU = [];
              for (let UU of qU) {
                let eU = {
                  ...UU,
                  __proto__: FU.prototype
                };
                eU.map && (eU.map = {
                  ...eU.map,
                  __proto__: jU.prototype
                }), wU.push(eU)
              }
            }
            if (uU.nodes && (uU.nodes = TU.nodes.map((UU => KU(UU, wU)))), uU.source) {
              let {
                inputId: UU,
                ...jU
              } = uU.source;
              uU.source = jU, null != UU && (uU.source.input = wU[UU])
            }
            if ("root" === uU.type) return new OU(uU);
            if ("decl" === uU.type) return new UU(uU);
            if ("rule" === uU.type) return new pU(uU);
            if ("comment" === uU.type) return new eU(uU);
            if ("atrule" === uU.type) return new nU(uU);
            throw new Error("Unknown node type: " + TU.type)
          }
          return tF = KU, KU.default = KU, tF
        }(),
        KU = GF(),
        TU = VF(),
        wU = YF(),
        qU = iF(),
        uU = yF(),
        AU = ZF(),
        lU = kF(),
        JU = QF(),
        WU = CF(),
        aU = gF(),
        zU = XF();

      function fU() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        return 1 === jU.length && Array.isArray(jU[0]) && (jU = jU[0]), new FU(jU)
      }
      return fU.plugin = function(UU, jU) {
        let eU, nU = !1;

        function OU() {
          console && console.warn && !nU && (nU = !0, console.warn(UU + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let eU = jU(...arguments);
          return eU.postcssPlugin = UU, eU.postcssVersion = (new FU).version, eU
        }
        return Object.defineProperty(OU, "postcss", {
          get: () => (eU || (eU = OU()), eU)
        }), OU.process = function(UU, jU, eU) {
          return fU([OU(eU)]).process(UU, jU)
        }, OU
      }, fU.stringify = OU, fU.parse = lU, fU.fromJSON = pU, fU.list = JU, fU.comment = UU => new wU(UU), fU.atRule = UU => new qU(UU), fU.decl = UU => new jU(UU), fU.rule = UU => new WU(UU), fU.root = UU => new aU(UU), fU.document = UU => new KU(UU), fU.CssSyntaxError = UU, fU.Declaration = jU, fU.inU = nU, fU.Processor = FU, fU.Document = KU, fU.Comment = wU, fU.Warning = TU, fU.AtRule = qU, fU.Result = uU, fU.Input = AU, fU.Rule = WU, fU.Root = aU, fU.Node = zU, eU.registerPostcss(fU), DF = fU, fU.default = fU, DF
    }());
    MF.stringify, MF.fromJSON, MF.plugin, MF.parse, MF.list, MF.document, MF.comment, MF.atRule, MF.rule, MF.decl, MF.root, MF.CssSyntaxError, MF.Declaration, MF.inU, MF.Processor, MF.Document, MF.Comment, MF.Warning, MF.AtRule, MF.Result, MF.Input, MF.Rule, MF.Root, MF.Node;
    var xF = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(xF || {});

    function vF(UU) {
      const jU = [];
      for (const eU in UU) {
        const nU = UU[eU];
        if ("string" !== typeof nU) continue;
        const FU = eO(eU);
        jU.push(`${FU}: ${nU};`)
      }
      return jU.join(" ")
    }
    const PF = /-([a-z])/g,
      dF = /^--[a-zA-Z0-9-]+$/,
      UO = UU => dF.test(UU) ? UU : UU.replace(PF, ((UU, jU) => jU ? jU.toUpperCase() : "")),
      jO = /\B([A-Z])/g,
      eO = UU => UU.replace(jO, "-$1").toLowerCase();
    class nO {
      constructor() {
        pn(this, "parentElement", null), pn(this, "parentNode", null), pn(this, "ownerDocument"), pn(this, "firstChild", null), pn(this, "lastChild", null), pn(this, "previousSibling", null), pn(this, "nextSibling", null), pn(this, "ELEMENT_NODE", 1), pn(this, "TEXT_NODE", 3), pn(this, "nodeType"), pn(this, "nodeName"), pn(this, "RRNodeType")
      }
      get childNodes() {
        const UU = [];
        let jU = this.firstChild;
        for (; jU;) UU.push(jU), jU = jU.nextSibling;
        return UU
      }
      contains(UU) {
        if (!(UU instanceof nO)) return !1;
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
      insertBefore(UU, jU) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(UU) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class FO extends nO {
      constructor() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        super(jU), pn(this, "nodeType", 9), pn(this, "nodeName", "#document"), pn(this, "compatMode", "CSS1Compat"), pn(this, "RRNodeType", xF.Document), pn(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((UU => UU.RRNodeType === xF.Element && "HTML" === UU.tagName)) || null
      }
      get body() {
        var UU;
        return (null == (UU = this.documentElement) ? void 0 : UU.childNodes.find((UU => UU.RRNodeType === xF.Element && "BODY" === UU.tagName))) || null
      }
      get head() {
        var UU;
        return (null == (UU = this.documentElement) ? void 0 : UU.childNodes.find((UU => UU.RRNodeType === xF.Element && "HEAD" === UU.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(UU) {
        const jU = UU.RRNodeType;
        if ((jU === xF.Element || jU === xF.DocumentType) && this.childNodes.some((UU => UU.RRNodeType === jU))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${jU===xF.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const eU = lO(this, UU);
        return eU.parentElement = null, eU
      }
      insertBefore(UU, jU) {
        const eU = UU.RRNodeType;
        if ((eU === xF.Element || eU === xF.DocumentType) && this.childNodes.some((UU => UU.RRNodeType === eU))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${eU===xF.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const nU = JO(this, UU, jU);
        return nU.parentElement = null, nU
      }
      removeChild(UU) {
        return WO(this, UU)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(UU) {
        let jU;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === UU ? jU = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === UU && (jU = "-//W3C//DTD HTML 4.0 Transitional//EN"), jU) {
          const UU = this.createDocumentType("html", jU, "");
          this.open(), this.appendChild(UU)
        }
      }
      createDocument(UU, jU, eU) {
        return new FO
      }
      createDocumentType(UU, jU, eU) {
        const nU = new OO(UU, jU, eU);
        return nU.ownerDocument = this, nU
      }
      createElement(UU) {
        const jU = new pO(UU);
        return jU.ownerDocument = this, jU
      }
      createElementNS(UU, jU) {
        return this.createElement(jU)
      }
      createTextNode(UU) {
        const jU = new wO(UU);
        return jU.ownerDocument = this, jU
      }
      createComment(UU) {
        const jU = new qO(UU);
        return jU.ownerDocument = this, jU
      }
      createCDATASection(UU) {
        const jU = new uO(UU);
        return jU.ownerDocument = this, jU
      }
      toString() {
        return "RRDocument"
      }
    }
    class OO extends nO {
      constructor(UU, jU, eU) {
        super(), pn(this, "nodeType", 10), pn(this, "RRNodeType", xF.DocumentType), pn(this, "name"), pn(this, "publicId"), pn(this, "systemId"), pn(this, "textContent", null), this.name = UU, this.publicId = jU, this.systemId = eU, this.nodeName = UU
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class pO extends nO {
      constructor(UU) {
        super(), pn(this, "nodeType", 1), pn(this, "RRNodeType", xF.Element), pn(this, "tagName"), pn(this, "attributes", {}), pn(this, "shadowRoot", null), pn(this, "scrollLeft"), pn(this, "scrollTop"), this.tagName = UU.toUpperCase(), this.nodeName = UU.toUpperCase()
      }
      get textContent() {
        let UU = "";
        return this.childNodes.forEach((jU => UU += jU.textContent)), UU
      }
      set textContent(UU) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(UU))
      }
      get classList() {
        return new AO(this.attributes.class, (UU => {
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
            const jU = {},
              eU = /:(.+)/;
            return UU.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(UU) {
              if (UU) {
                const nU = UU.split(eU);
                nU.length > 1 && (jU[UO(nU[0].trim())] = nU[1].trim())
              }
            })), jU
          }(this.attributes.style) : {},
          jU = /\B([A-Z])/g;
        return UU.setProperty = (eU, nU, FU) => {
          if (jU.test(eU)) return;
          const OU = UO(eU);
          nU ? UU[OU] = nU : delete UU[OU], "important" === FU && (UU[OU] += " !important"), this.attributes.style = vF(UU)
        }, UU.removeProperty = eU => {
          if (jU.test(eU)) return "";
          const nU = UO(eU),
            FU = UU[nU] || "";
          return delete UU[nU], this.attributes.style = vF(UU), FU
        }, UU
      }
      getAttribute(UU) {
        return void 0 === this.attributes[UU] ? null : this.attributes[UU]
      }
      setAttribute(UU, jU) {
        this.attributes[UU] = jU
      }
      setAttributeNS(UU, jU, eU) {
        this.setAttribute(jU, eU)
      }
      removeAttribute(UU) {
        delete this.attributes[UU]
      }
      appendChild(UU) {
        return lO(this, UU)
      }
      insertBefore(UU, jU) {
        return JO(this, UU, jU)
      }
      removeChild(UU) {
        return WO(this, UU)
      }
      attachShadow(UU) {
        const jU = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = jU, jU
      }
      dispatchEvent(UU) {
        return !0
      }
      toString() {
        let UU = "";
        for (const jU in this.attributes) UU += `${jU}="${this.attributes[jU]}" `;
        return `${this.tagName} ${UU}`
      }
    }
    class KO extends pO {
      constructor() {
        super(...arguments), pn(this, "currentTime"), pn(this, "volume"), pn(this, "paused"), pn(this, "muted"), pn(this, "playbackRate"), pn(this, "loop")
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
    class TO extends pO {
      constructor() {
        super(...arguments), pn(this, "tagName", "DIALOG"), pn(this, "nodeName", "DIALOG")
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
    class wO extends nO {
      constructor(UU) {
        super(), pn(this, "nodeType", 3), pn(this, "nodeName", "#text"), pn(this, "RRNodeType", xF.Text), pn(this, "data"), this.data = UU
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
    class qO extends nO {
      constructor(UU) {
        super(), pn(this, "nodeType", 8), pn(this, "nodeName", "#comment"), pn(this, "RRNodeType", xF.Comment), pn(this, "data"), this.data = UU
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
    class uO extends nO {
      constructor(UU) {
        super(), pn(this, "nodeName", "#cdata-section"), pn(this, "nodeType", 4), pn(this, "RRNodeType", xF.CDATA), pn(this, "data"), this.data = UU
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
    class AO {
      constructor(UU, jU) {
        var eU = this;
        if (pn(this, "onChange"), pn(this, "classes", []), pn(this, "add", (function() {
            for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
            for (const FU of jU) {
              const UU = String(FU);
              eU.classes.indexOf(UU) >= 0 || eU.classes.push(UU)
            }
            eU.onChange && eU.onChange(eU.classes.join(" "))
          })), pn(this, "remove", (function() {
            for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
            eU.classes = eU.classes.filter((UU => -1 === jU.indexOf(UU))), eU.onChange && eU.onChange(eU.classes.join(" "))
          })), UU) {
          const jU = UU.trim().split(/\s+/);
          this.classes.push(...jU)
        }
        this.onChange = jU
      }
    }

    function lO(UU, jU) {
      return jU.parentNode && jU.parentNode.removeChild(jU), UU.lastChild ? (UU.lastChild.nextSibling = jU, jU.previousSibling = UU.lastChild) : (UU.firstChild = jU, jU.previousSibling = null), UU.lastChild = jU, jU.nextSibling = null, jU.parentNode = UU, jU.parentElement = UU, jU.ownerDocument = UU.ownerDocument, jU
    }

    function JO(UU, jU, eU) {
      if (!eU) return lO(UU, jU);
      if (eU.parentNode !== UU) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return jU === eU || (jU.parentNode && jU.parentNode.removeChild(jU), jU.previousSibling = eU.previousSibling, eU.previousSibling = jU, jU.nextSibling = eU, jU.previousSibling ? jU.previousSibling.nextSibling = jU : UU.firstChild = jU, jU.parentElement = UU, jU.parentNode = UU, jU.ownerDocument = UU.ownerDocument), jU
    }

    function WO(UU, jU) {
      if (jU.parentNode !== UU) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return jU.previousSibling ? jU.previousSibling.nextSibling = jU.nextSibling : UU.firstChild = jU.nextSibling, jU.nextSibling ? jU.nextSibling.previousSibling = jU.previousSibling : UU.lastChild = jU.previousSibling, jU.previousSibling = null, jU.nextSibling = null, jU.parentElement = null, jU.parentNode = null, jU
    }
    var aO = (UU => (UU[UU.PLACEHOLDER = 0] = "PLACEHOLDER", UU[UU.ELEMENT_NODE = 1] = "ELEMENT_NODE", UU[UU.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", UU[UU.TEXT_NODE = 3] = "TEXT_NODE", UU[UU.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", UU[UU.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", UU[UU.ENTITY_NODE = 6] = "ENTITY_NODE", UU[UU.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", UU[UU.COMMENT_NODE = 8] = "COMMENT_NODE", UU[UU.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", UU[UU.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", UU[UU.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", UU))(aO || {});
    const zO = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      fO = {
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
    let tO = null;

    function HO(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jU.mirror || jU.ownerDocument.mirror;
      UU = function(UU, jU, eU, nU) {
          var FU;
          eU.afterAppend && !tO && (tO = new WeakSet, setTimeout((() => {
            tO = null
          }), 0));
          if (!LO(UU, jU)) {
            const OU = RO(jU, eU.mirror, nU);
            null == (FU = UU.parentNode) || FU.replaceChild(OU, UU), UU = OU
          }
          switch (jU.RRNodeType) {
            case xF.Document:
              if (!SO(UU, jU, eU.mirror, nU)) {
                const FU = nU.getMeta(jU);
                FU && (eU.mirror.removeNodeFromMap(UU), UU.close(), UU.open(), eU.mirror.add(UU, FU), null == tO || tO.add(UU))
              }
              break;
            case xF.Element: {
              const FU = UU,
                OU = jU;
              switch (OU.tagName) {
                case "IFRAME": {
                  const FU = UU.contentDocument;
                  if (!FU) break;
                  HO(FU, jU.contentDocument, eU, nU);
                  break
                }
              }
              OU.shadowRoot && (FU.shadowRoot || FU.attachShadow({
                  mode: "open"
                }), DO(FU.shadowRoot, OU.shadowRoot, eU, nU)),
                function(UU, jU, eU) {
                  const nU = UU.attributes,
                    FU = jU.attributes;
                  for (const pU in FU) {
                    const nU = FU[pU],
                      KU = eU.getMeta(jU);
                    if ((null == KU ? void 0 : KU.isSVG) && zO[pU]) UU.setAttributeNS(zO[pU], pU, nU);
                    else if ("CANVAS" === jU.tagName && "rr_dataURL" === pU) {
                      const jU = document.createElement("img");
                      jU.src = nU, jU.onload = () => {
                        const eU = UU.getContext("2d");
                        eU && eU.drawImage(jU, 0, 0, jU.width, jU.height)
                      }
                    } else {
                      if ("IFRAME" === jU.tagName && "srcdoc" === pU) continue;
                      try {
                        UU.setAttribute(pU, nU)
                      } catch (OU) {
                        console.warn(OU)
                      }
                    }
                  }
                  for (const {
                      name: pU
                    }
                    of Array.from(nU)) pU in FU || UU.removeAttribute(pU);
                  jU.scrollLeft && (UU.scrollLeft = jU.scrollLeft), jU.scrollTop && (UU.scrollTop = jU.scrollTop)
                }(FU, OU, nU);
              break
            }
          }
          return UU
        }(UU, jU, eU, nU), DO(UU, jU, eU, nU),
        function(UU, jU, eU) {
          var nU;
          switch (jU.RRNodeType) {
            case xF.Document: {
              const UU = jU.scrollData;
              UU && eU.applyScroll(UU, !0);
              break
            }
            case xF.Element: {
              const nU = UU,
                OU = jU;
              switch (OU.scrollData && eU.applyScroll(OU.scrollData, !0), OU.inputData && eU.applyInput(OU.inputData), OU.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const jU = UU,
                    eU = OU;
                  void 0 !== eU.paused && (eU.paused ? jU.pause() : jU.play()), void 0 !== eU.muted && (jU.muted = eU.muted), void 0 !== eU.volume && (jU.volume = eU.volume), void 0 !== eU.currentTime && (jU.currentTime = eU.currentTime), void 0 !== eU.playbackRate && (jU.playbackRate = eU.playbackRate), void 0 !== eU.loop && (jU.loop = eU.loop);
                  break
                }
                case "CANVAS": {
                  const FU = jU;
                  if (null !== FU.rr_dataURL) {
                    const UU = document.createElement("img");
                    UU.onload = () => {
                      const jU = nU.getContext("2d");
                      jU && jU.drawImage(UU, 0, 0, UU.width, UU.height)
                    }, UU.src = FU.rr_dataURL
                  }
                  FU.canvasMutations.forEach((jU => eU.applyCanvas(jU.event, jU.mutation, UU)));
                  break
                }
                case "STYLE": {
                  const UU = nU.sheet;
                  UU && jU.rules.forEach((jU => eU.applyStyleSheetMutation(jU, UU)));
                  break
                }
                case "DIALOG": {
                  const UU = nU,
                    jU = OU,
                    eU = UU.open,
                    pU = UU.matches("dialog:modal"),
                    KU = jU.open,
                    TU = jU.isModal,
                    wU = pU !== TU,
                    qU = eU !== KU;
                  if ((wU || eU && qU) && UU.close(), KU && (qU || wU)) try {
                    TU ? UU.showModal() : UU.show()
                  } catch (FU) {
                    console.warn(FU)
                  }
                  break
                }
              }
              break
            }
            case xF.Text:
            case xF.Comment:
            case xF.CDATA:
              UU.textContent !== jU.data && (UU.textContent = jU.data)
          }(null == tO ? void 0 : tO.has(UU)) && (tO.delete(UU), null == (nU = eU.afterAppend) || nU.call(eU, UU, eU.mirror.getId(UU)))
        }(UU, jU, eU)
    }

    function DO(UU, jU, eU, nU) {
      const FU = Array.from(UU.childNodes),
        OU = jU.childNodes;
      if (0 === FU.length && 0 === OU.length) return;
      let pU, KU, TU = 0,
        wU = FU.length - 1,
        qU = 0,
        uU = OU.length - 1,
        AU = FU[TU],
        lU = FU[wU],
        JU = OU[qU],
        WU = OU[uU];
      for (; TU <= wU && qU <= uU;)
        if (void 0 === AU) AU = FU[++TU];
        else if (void 0 === lU) lU = FU[--wU];
      else if (SO(AU, JU, eU.mirror, nU)) AU = FU[++TU], JU = OU[++qU];
      else if (SO(lU, WU, eU.mirror, nU)) lU = FU[--wU], WU = OU[--uU];
      else if (SO(AU, WU, eU.mirror, nU)) {
        try {
          UU.insertBefore(AU, lU.nextSibling)
        } catch (fU) {
          console.warn(fU)
        }
        AU = FU[++TU], WU = OU[--uU]
      } else if (SO(lU, JU, eU.mirror, nU)) {
        try {
          UU.insertBefore(lU, AU)
        } catch (fU) {
          console.warn(fU)
        }
        lU = FU[--wU], JU = OU[++qU]
      } else {
        if (!pU) {
          pU = {};
          for (let UU = TU; UU <= wU; UU++) {
            const jU = FU[UU];
            jU && eU.mirror.hasNode(jU) && (pU[eU.mirror.getId(jU)] = UU)
          }
        }
        KU = pU[nU.getId(JU)];
        const jU = FU[KU];
        if (void 0 !== KU && jU && SO(jU, JU, eU.mirror, nU)) {
          try {
            UU.insertBefore(jU, AU)
          } catch (fU) {
            console.warn(fU)
          }
          FU[KU] = void 0
        } else {
          const jU = RO(JU, eU.mirror, nU);
          "#document" === UU.nodeName && AU && (jU.nodeType === jU.DOCUMENT_TYPE_NODE && AU.nodeType === AU.DOCUMENT_TYPE_NODE || jU.nodeType === jU.ELEMENT_NODE && AU.nodeType === AU.ELEMENT_NODE) && (UU.removeChild(AU), eU.mirror.removeNodeFromMap(AU), AU = FU[++TU]);
          try {
            UU.insertBefore(jU, AU || null)
          } catch (fU) {
            console.warn(fU)
          }
        }
        JU = OU[++qU]
      }
      if (TU > wU) {
        const jU = OU[uU + 1];
        let FU = null;
        for (jU && (FU = eU.mirror.sG(nU.getId(jU))); qU <= uU; ++qU) {
          const jU = RO(OU[qU], eU.mirror, nU);
          try {
            UU.insertBefore(jU, FU)
          } catch (fU) {
            console.warn(fU)
          }
        }
      } else if (qU > uU)
        for (; TU <= wU; TU++) {
          const jU = FU[TU];
          if (jU && jU.parentNode === UU) try {
            UU.removeChild(jU), eU.mirror.removeNodeFromMap(jU)
          } catch (fU) {
            console.warn(fU)
          }
        }
      let aU = UU.firstChild,
        zU = jU.firstChild;
      for (; null !== aU && null !== zU;) HO(aU, zU, eU, nU), aU = aU.nextSibling, zU = zU.nextSibling
    }

    function RO(UU, jU, eU) {
      const nU = eU.getId(UU),
        FU = eU.getMeta(UU);
      let OU = null;
      if (nU > -1 && (OU = jU.sG(nU)), null !== OU && LO(OU, UU)) return OU;
      switch (UU.RRNodeType) {
        case xF.Document:
          OU = new Document;
          break;
        case xF.DocumentType:
          OU = document.implementation.createDocumentType(UU.name, UU.publicId, UU.systemId);
          break;
        case xF.Element: {
          let jU = UU.tagName.toLowerCase();
          jU = fO[jU] || jU, OU = FU && "isSVG" in FU && (null == FU ? void 0 : FU.isSVG) ? document.createElementNS(zO.svg, jU) : document.createElement(UU.tagName);
          break
        }
        case xF.Text:
          OU = document.createTextNode(UU.data);
          break;
        case xF.Comment:
          OU = document.createComment(UU.data);
          break;
        case xF.CDATA:
          OU = document.createCDATASection(UU.data)
      }
      FU && jU.add(OU, {
        ...FU
      });
      try {
        null == tO || tO.add(OU)
      } catch (pU) {}
      return OU
    }

    function LO(UU, jU) {
      return UU.nodeType === jU.nodeType && (UU.nodeType !== UU.ELEMENT_NODE || UU.tagName.toUpperCase() === jU.tagName)
    }

    function SO(UU, jU, eU, nU) {
      const FU = eU.getId(UU),
        OU = nU.getId(jU);
      return -1 !== FU && FU === OU && LO(UU, jU)
    }
    class cO extends FO {
      constructor(UU) {
        super(), pn(this, "UNSERIALIZED_STARTING_ID", -2), pn(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), pn(this, "mirror", new yO), pn(this, "scrollData", null), UU && (this.mirror = UU)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(UU, jU, eU) {
        return new cO
      }
      createDocumentType(UU, jU, eU) {
        const nU = new NO(UU, jU, eU);
        return nU.ownerDocument = this, nU
      }
      createElement(UU) {
        const jU = UU.toUpperCase();
        let eU;
        switch (jU) {
          case "AUDIO":
          case "VIDEO":
            eU = new oO(jU);
            break;
          case "IFRAME":
            eU = new rO(jU, this.mirror);
            break;
          case "CANVAS":
            eU = new BO(jU);
            break;
          case "STYLE":
            eU = new ZO(jU);
            break;
          case "DIALOG":
            eU = new EO(jU);
            break;
          default:
            eU = new XO(jU)
        }
        return eU.ownerDocument = this, eU
      }
      createComment(UU) {
        const jU = new IO(UU);
        return jU.ownerDocument = this, jU
      }
      createCDATASection(UU) {
        const jU = new GO(UU);
        return jU.ownerDocument = this, jU
      }
      createTextNode(UU) {
        const jU = new YO(UU);
        return jU.ownerDocument = this, jU
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const NO = OO;
    class XO extends pO {
      constructor() {
        super(...arguments), pn(this, "inputData", null), pn(this, "scrollData", null)
      }
    }
    class oO extends KO {}
    class EO extends TO {}
    class BO extends XO {
      constructor() {
        super(...arguments), pn(this, "rr_dataURL", null), pn(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class ZO extends XO {
      constructor() {
        super(...arguments), pn(this, "rules", [])
      }
    }
    class rO extends XO {
      constructor(UU, jU) {
        super(UU), pn(this, "contentDocument", new cO), this.contentDocument.mirror = jU
      }
    }
    const YO = wO,
      IO = qO,
      GO = uO;

    function hO(UU, jU, eU, nU) {
      let FU;
      switch (UU.nodeType) {
        case aO.DOCUMENT_NODE:
          nU && "IFRAME" === nU.nodeName ? FU = nU.contentDocument : (FU = jU, FU.compatMode = UU.compatMode);
          break;
        case aO.DOCUMENT_TYPE_NODE: {
          const eU = UU;
          FU = jU.createDocumentType(eU.name, eU.publicId, eU.systemId);
          break
        }
        case aO.ELEMENT_NODE: {
          const eU = UU,
            nU = (OU = eU) instanceof HTMLFormElement ? "FORM" : OU.tagName.toUpperCase();
          FU = jU.createElement(nU);
          const pU = FU;
          for (const {
              name: UU,
              value: jU
            }
            of Array.from(eU.attributes)) pU.attributes[UU] = jU;
          eU.scrollLeft && (pU.scrollLeft = eU.scrollLeft), eU.scrollTop && (pU.scrollTop = eU.scrollTop);
          break
        }
        case aO.TEXT_NODE:
          FU = jU.createTextNode(UU.textContent || "");
          break;
        case aO.CDATA_SECTION_NODE:
          FU = jU.createCDATASection(UU.data);
          break;
        case aO.COMMENT_NODE:
          FU = jU.createComment(UU.textContent || "");
          break;
        case aO.DOCUMENT_FRAGMENT_NODE:
          FU = nU.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var OU;
      let pU = eU.getMeta(UU);
      return jU instanceof cO && (pU || (pU = iO(FU, jU.unserializedId), eU.add(UU, pU)), jU.mirror.add(FU, {
        ...pU
      })), FU
    }

    function VO(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new wn,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cO;
      return function UU(nU, FU) {
        const OU = hO(nU, eU, jU, FU);
        if (null !== OU)
          if ("IFRAME" !== (null == FU ? void 0 : FU.nodeName) && nU.nodeType !== aO.DOCUMENT_FRAGMENT_NODE && (null == FU || FU.appendChild(OU), OU.parentNode = FU, OU.parentElement = FU), "IFRAME" === nU.nodeName) {
            const jU = nU.contentDocument;
            jU && UU(jU, OU)
          } else nU.nodeType !== aO.DOCUMENT_NODE && nU.nodeType !== aO.ELEMENT_NODE && nU.nodeType !== aO.DOCUMENT_FRAGMENT_NODE || (nU.nodeType === aO.ELEMENT_NODE && nU.shadowRoot && UU(nU.shadowRoot, OU), nU.childNodes.forEach((jU => UU(jU, OU))))
      }(UU, null), eU
    }
    class yO {
      constructor() {
        pn(this, "idNodeMap", new Map), pn(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var jU;
        if (!UU) return -1;
        return (null == (jU = this.getMeta(UU)) ? void 0 : jU.id) ?? -1
      }
      sG(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const jU = this.getId(UU);
        this.idNodeMap.delete(jU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, jU) {
        const eU = jU.id;
        this.idNodeMap.set(eU, UU), this.nodeMetaMap.set(UU, jU)
      }
      replace(UU, jU) {
        const eU = this.sG(UU);
        if (eU) {
          const UU = this.nodeMetaMap.get(eU);
          UU && this.nodeMetaMap.set(jU, UU)
        }
        this.idNodeMap.set(UU, jU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function iO(UU, jU) {
      switch (UU.RRNodeType) {
        case xF.Document:
          return {
            id: jU, type: UU.RRNodeType, childNodes: []
          };
        case xF.DocumentType: {
          const eU = UU;
          return {
            id: jU,
            type: UU.RRNodeType,
            name: eU.name,
            publicId: eU.publicId,
            systemId: eU.systemId
          }
        }
        case xF.Element:
          return {
            id: jU, type: UU.RRNodeType, tagName: UU.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case xF.Text:
        case xF.Comment:
          return {
            id: jU, type: UU.RRNodeType, textContent: UU.textContent || ""
          };
        case xF.CDATA:
          return {
            id: jU, type: UU.RRNodeType, textContent: ""
          }
      }
    }
    const gO = {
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
      CO = {},
      mO = {};

    function kO(UU) {
      if (CO[UU]) return CO[UU];
      const jU = globalThis[UU],
        eU = jU.prototype,
        nU = UU in gO ? gO[UU] : void 0,
        FU = Boolean(nU && nU.every((UU => {
          var jU, nU;
          return Boolean(null == (nU = null == (jU = Object.getOwnPropertyDescriptor(eU, UU)) ? void 0 : jU.get) ? void 0 : nU.toString().includes("[native code]"))
        }))),
        OU = UU in QO ? QO[UU] : void 0,
        pU = Boolean(OU && OU.every((UU => {
          var jU;
          return "function" === typeof eU[UU] && (null == (jU = eU[UU]) ? void 0 : jU.toString().includes("[native code]"))
        })));
      if (FU && pU && !globalThis.Zone) return CO[UU] = jU.prototype, jU.prototype;
      try {
        const nU = document.createElement("iframe");
        nU.style.display = "none", document.body.appendChild(nU);
        const FU = nU.contentWindow;
        if (!FU) return jU.prototype;
        const OU = FU[UU].prototype;
        if (!OU) return nU.remove(), eU;
        const pU = navigator.userAgent;
        return pU.includes("Safari") && !pU.includes("Chrome") ? (nU.classList.add("rr-block"), nU.setAttribute("__rrwebUntaintedMutationObserver", ""), mO[UU] = () => nU.remove()) : nU.remove(), CO[UU] = OU
      } catch {
        return eU
      }
    }
    const sO = {};

    function bO(UU, jU, eU) {
      var nU, FU;
      const OU = null == (nU = sO[UU]) ? void 0 : nU[eU];
      if (OU) return OU.call(jU);
      const pU = kO(UU),
        KU = null == (FU = Object.getOwnPropertyDescriptor(pU, eU)) ? void 0 : FU.get;
      return KU ? ((sO[UU] || (sO[UU] = {}))[eU] = KU, KU.call(jU)) : jU[eU]
    }
    const MO = {};

    function xO(UU, jU, eU) {
      const nU = `${UU}.${String(eU)}`;
      if (MO[nU]) return MO[nU].bind(jU);
      const FU = kO(UU)[eU];
      return "function" !== typeof FU ? jU[eU] : (MO[nU] = FU, FU.bind(jU))
    }

    function vO() {
      return [kO("MutationObserver").constructor, mO.MutationObserver ?? (() => {})]
    }
    let PO = Date.now;

    function dO(UU, jU, eU) {
      try {
        if (!(jU in UU)) return () => {};
        const nU = UU[jU],
          FU = eU(nU);
        return "function" === typeof FU && (FU.prototype = FU.prototype || {}, Object.defineProperties(FU, {
          __rrweb_original__: {
            enumerable: !1,
            value: nU
          }
        })), UU[jU] = FU, () => {
          UU[jU] = nU
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (PO = () => (new Date).getTime());
    const Up = {
      ownerDocument: function(UU) {
        return bO("Node", UU, "ownerDocument")
      },
      childNodes: function(UU) {
        return bO("Node", UU, "childNodes")
      },
      parentNode: function(UU) {
        return bO("Node", UU, "parentNode")
      },
      parentElement: function(UU) {
        return bO("Node", UU, "parentElement")
      },
      textContent: function(UU) {
        return bO("Node", UU, "textContent")
      },
      firstChild: function(UU) {
        return bO("Node", UU, "firstChild")
      },
      lastChild: function(UU) {
        return bO("Node", UU, "lastChild")
      },
      nextSibling: function(UU) {
        return bO("Node", UU, "nextSibling")
      },
      previousSibling: function(UU) {
        return bO("Node", UU, "previousSibling")
      },
      contains: function(UU, jU) {
        return xO("Node", UU, "contains")(jU)
      },
      getRootNode: function(UU) {
        return xO("Node", UU, "getRootNode")()
      },
      host: function(UU) {
        return UU && "host" in UU ? bO("ShadowRoot", UU, "host") : null
      },
      styleSheets: function(UU) {
        return UU.styleSheets
      },
      shadowRoot: function(UU) {
        return UU && "shadowRoot" in UU ? bO("Element", UU, "shadowRoot") : null
      },
      querySelector: function(UU, jU) {
        return bO("Element", UU, "querySelector")(jU)
      },
      querySelectorAll: function(UU, jU) {
        return bO("Element", UU, "querySelectorAll")(jU)
      },
      nowTimestamp: PO,
      mutationObserverCtor: vO,
      patch: dO
    };

    function jp(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const nU = {
        capture: !0,
        passive: !0
      };
      return eU.addEventListener(UU, jU, nU), () => eU.removeEventListener(UU, jU, nU)
    }
    const ep = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let np = {
      map: {},
      getId: () => (console.error(ep), -1),
      sG: () => (console.error(ep), null),
      removeNodeFromMap() {
        console.error(ep)
      },
      has: () => (console.error(ep), !1),
      reset() {
        console.error(ep)
      }
    };

    function Fp(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        nU = null,
        FU = 0;
      return function() {
        for (var OU = arguments.length, pU = new Array(OU), KU = 0; KU < OU; KU++) pU[KU] = arguments[KU];
        const TU = Date.now();
        FU || !1 !== eU.leading || (FU = TU);
        const wU = jU - (TU - FU),
          qU = this;
        wU <= 0 || wU > jU ? (nU && (clearTimeout(nU), nU = null), FU = TU, UU.apply(qU, pU)) : nU || !1 === eU.trailing || (nU = setTimeout((() => {
          FU = !1 === eU.leading ? 0 : Date.now(), nU = null, UU.apply(qU, pU)
        }), wU))
      }
    }

    function Op(UU, jU, eU, nU) {
      let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const OU = FU.Object.getOwnPropertyDescriptor(UU, jU);
      return FU.Object.defineProperty(UU, jU, nU ? eU : {
        set(UU) {
          setTimeout((() => {
            eU.set.call(this, UU)
          }), 0), OU && OU.set && OU.set.call(this, UU)
        }
      }), () => Op(UU, jU, OU || {}, !0)
    }

    function pp(UU) {
      var jU, eU, nU, FU;
      const OU = UU.document;
      return {
        left: OU.scrollingElement ? OU.scrollingElement.scrollLeft : void 0 !== UU.pageXOffset ? UU.pageXOffset : OU.documentElement.scrollLeft || (null == OU ? void 0 : OU.body) && (null == (jU = Up.parentElement(OU.body)) ? void 0 : jU.scrollLeft) || (null == (eU = null == OU ? void 0 : OU.body) ? void 0 : eU.scrollLeft) || 0,
        top: OU.scrollingElement ? OU.scrollingElement.scrollTop : void 0 !== UU.pageYOffset ? UU.pageYOffset : (null == OU ? void 0 : OU.documentElement.scrollTop) || (null == OU ? void 0 : OU.body) && (null == (nU = Up.parentElement(OU.body)) ? void 0 : nU.scrollTop) || (null == (FU = null == OU ? void 0 : OU.body) ? void 0 : FU.scrollTop) || 0
      }
    }

    function Kp() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Tp() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function wp(UU) {
      if (!UU) return null;
      return UU.nodeType === UU.ELEMENT_NODE ? UU : Up.parentElement(UU)
    }

    function qp(UU, jU, eU, nU) {
      if (!UU) return !1;
      const FU = wp(UU);
      if (!FU) return !1;
      try {
        if ("string" === typeof jU) {
          if (FU.classList.contains(jU)) return !0;
          if (nU && null !== FU.closest("." + jU)) return !0
        } else if (nj(FU, jU, nU)) return !0
      } catch (OU) {}
      if (eU) {
        if (FU.matches(eU)) return !0;
        if (nU && null !== FU.closest(eU)) return !0
      }
      return !1
    }

    function Ap(UU, jU) {
      return -1 !== jU.getId(UU)
    }

    function lp(UU, jU, eU) {
      return !("TITLE" !== UU.tagName || !eU.headTitleMutations) || -2 === jU.getId(UU)
    }

    function Jp(UU, jU) {
      if (DU(UU)) return !1;
      const eU = jU.getId(UU);
      if (!jU.has(eU)) return !0;
      const nU = Up.parentNode(UU);
      return (!nU || nU.nodeType !== UU.DOCUMENT_NODE) && (!nU || Jp(nU, jU))
    }

    function Wp(UU) {
      return Boolean(UU.changedTouches)
    }

    function ap() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in UU && !UU.NodeList.prototype.forEach && (UU.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in UU && !UU.DOMTokenList.prototype.forEach && (UU.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function zp(UU) {
      const jU = {},
        eU = (UU, eU) => {
          const nU = {
            value: UU,
            parent: eU,
            children: []
          };
          return jU[UU.node.id] = nU, nU
        },
        nU = [];
      for (const FU of UU) {
        const {
          nextId: UU,
          parentId: OU
        } = FU;
        if (UU && UU in jU) {
          const OU = jU[UU];
          if (OU.parent) {
            const UU = OU.parent.children.indexOf(OU);
            OU.parent.children.splice(UU, 0, eU(FU, OU.parent))
          } else {
            const UU = nU.indexOf(OU);
            nU.splice(UU, 0, eU(FU, null))
          }
        } else if (OU in jU) {
          const UU = jU[OU];
          UU.children.push(eU(FU, UU))
        } else nU.push(eU(FU, null))
      }
      return nU
    }

    function fp(UU, jU) {
      jU(UU.value);
      for (let eU = UU.children.length - 1; eU >= 0; eU--) fp(UU.children[eU], jU)
    }

    function tp(UU, jU) {
      return Boolean("IFRAME" === UU.nodeName && jU.getMeta(UU))
    }

    function Hp(UU, jU) {
      return Boolean("LINK" === UU.nodeName && UU.nodeType === UU.ELEMENT_NODE && UU.getAttribute && "stylesheet" === UU.getAttribute("rel") && jU.getMeta(UU))
    }

    function Dp(UU, jU) {
      var eU, nU;
      const FU = null == (nU = null == (eU = UU.ownerDocument) ? void 0 : eU.defaultView) ? void 0 : nU.frameElement;
      if (!FU || FU === jU) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const OU = FU.getBoundingClientRect(),
        pU = Dp(FU, jU),
        KU = OU.height / FU.clientHeight;
      return {
        x: OU.x * pU.relativeScale + pU.x,
        y: OU.y * pU.relativeScale + pU.y,
        relativeScale: KU,
        absoluteScale: pU.absoluteScale * KU
      }
    }

    function Rp(UU) {
      return !!UU && (UU instanceof nO && "shadowRoot" in UU ? Boolean(UU.shadowRoot) : Boolean(Up.shadowRoot(UU)))
    }

    function Lp(UU, jU) {
      const eU = null == UU ? void 0 : UU[jU[0]];
      return eU ? 1 === jU.length ? eU : Lp(eU.cssRules, jU.slice(1)) : null
    }

    function Sp(UU) {
      const jU = [...UU],
        eU = jU.pop();
      return {
        positions: jU,
        index: eU
      }
    }

    function cp(UU) {
      const jU = new Set,
        eU = [];
      for (let nU = UU.length; nU--;) {
        const FU = UU[nU];
        jU.has(FU.id) || (eU.push(FU), jU.add(FU.id))
      }
      return eU
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (np = new Proxy(np, {
      get: (UU, jU, eU) => ("map" === jU && console.error(ep), Reflect.get(UU, jU, eU))
    }));
    class Np {
      constructor() {
        OU(this, "id", 1), OU(this, "styleIDMap", new WeakMap), OU(this, "idStyleMap", new Map)
      }
      getId(UU) {
        return this.styleIDMap.get(UU) ?? -1
      }
      has(UU) {
        return this.styleIDMap.has(UU)
      }
      add(UU, jU) {
        if (this.has(UU)) return this.getId(UU);
        let eU;
        return eU = void 0 === jU ? this.id++ : jU, this.styleIDMap.set(UU, eU), this.idStyleMap.set(eU, UU), eU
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

    function Xp(UU) {
      var jU;
      let eU = null;
      return "getRootNode" in UU && (null == (jU = Up.getRootNode(UU)) ? void 0 : jU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Up.host(Up.getRootNode(UU)) && (eU = Up.host(Up.getRootNode(UU))), eU
    }

    function op(UU) {
      let jU, eU = UU;
      for (; jU = Xp(eU);) eU = jU;
      return eU
    }

    function Ep(UU) {
      const jU = Up.ownerDocument(UU);
      if (!jU) return !1;
      const eU = op(UU);
      return Up.contains(jU, eU)
    }

    function Bp(UU) {
      const jU = Up.ownerDocument(UU);
      return !!jU && (Up.contains(jU, UU) || Ep(UU))
    }
    Symbol.toStringTag;
    var Zp = (UU => (UU[UU.DomContentLoaded = 0] = "DomContentLoaded", UU[UU.Load = 1] = "Load", UU[UU.FullSnapshot = 2] = "FullSnapshot", UU[UU.IncrementalSnapshot = 3] = "IncrementalSnapshot", UU[UU.Meta = 4] = "Meta", UU[UU.Custom = 5] = "Custom", UU[UU.Plugin = 6] = "Plugin", UU[UU.Asset = 7] = "Asset", UU))(Zp || {}),
      rp = (UU => (UU[UU.Mutation = 0] = "Mutation", UU[UU.MouseMove = 1] = "MouseMove", UU[UU.MouseInteraction = 2] = "MouseInteraction", UU[UU.Scroll = 3] = "Scroll", UU[UU.ViewportResize = 4] = "ViewportResize", UU[UU.Input = 5] = "Input", UU[UU.TouchMove = 6] = "TouchMove", UU[UU.MediaInteraction = 7] = "MediaInteraction", UU[UU.StyleSheetRule = 8] = "StyleSheetRule", UU[UU.CanvasMutation = 9] = "CanvasMutation", UU[UU.Font = 10] = "Font", UU[UU.Log = 11] = "Log", UU[UU.Drag = 12] = "Drag", UU[UU.StyleDeclaration = 13] = "StyleDeclaration", UU[UU.Selection = 14] = "Selection", UU[UU.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", UU[UU.CustomElement = 16] = "CustomElement", UU))(rp || {}),
      Yp = (UU => (UU[UU.MouseUp = 0] = "MouseUp", UU[UU.MouseDown = 1] = "MouseDown", UU[UU.Click = 2] = "Click", UU[UU.ContextMenu = 3] = "ContextMenu", UU[UU.DblClick = 4] = "DblClick", UU[UU.Focus = 5] = "Focus", UU[UU.Blur = 6] = "Blur", UU[UU.TouchStart = 7] = "TouchStart", UU[UU.TouchMove_Departed = 8] = "TouchMove_Departed", UU[UU.TouchEnd = 9] = "TouchEnd", UU[UU.TouchCancel = 10] = "TouchCancel", UU))(Yp || {}),
      Ip = (UU => (UU[UU.Mouse = 0] = "Mouse", UU[UU.Pen = 1] = "Pen", UU[UU.Touch = 2] = "Touch", UU))(Ip || {}),
      Gp = (UU => (UU[UU["2D"] = 0] = "2D", UU[UU.WebGL = 1] = "WebGL", UU[UU.WebGL2 = 2] = "WebGL2", UU))(Gp || {}),
      hp = (UU => (UU[UU.Play = 0] = "Play", UU[UU.Pause = 1] = "Pause", UU[UU.Seeked = 2] = "Seeked", UU[UU.VolumeChange = 3] = "VolumeChange", UU[UU.RateChange = 4] = "RateChange", UU))(hp || {}),
      Vp = (UU => (UU.Start = "start", UU.Pause = "pause", UU.Resume = "resume", UU.Resize = "resize", UU.Finish = "finish", UU.FullsnapshotRebuilded = "fullsnapshot-rebuilded", UU.LoadStylesheetStart = "load-stylesheet-start", UU.LoadStylesheetEnd = "load-stylesheet-end", UU.SkipStart = "skip-start", UU.SkipEnd = "skip-end", UU.MouseInteraction = "mouse-interaction", UU.EventCast = "event-cast", UU.CustomEvent = "custom-event", UU.Flush = "flush", UU.StateChange = "state-change", UU.PlayBack = "play-back", UU.Destroy = "destroy", UU))(Vp || {}),
      yp = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(yp || {});
    const ip = (UU, jU) => `${UU}@${jU}`;
    class gp {
      constructor() {
        OU(this, "frozen", !1), OU(this, "locked", !1), OU(this, "texts", []), OU(this, "attributes", []), OU(this, "attributeMap", new WeakMap), OU(this, "removes", []), OU(this, "mapRemoves", []), OU(this, "movedMap", {}), OU(this, "addedSet", new Set), OU(this, "movedSet", new Set), OU(this, "droppedSet", new Set), OU(this, "removesSubTreeCache", new Set), OU(this, "mutationCb"), OU(this, "blockClass"), OU(this, "blockSelector"), OU(this, "maskTextClass"), OU(this, "maskTextSelector"), OU(this, "inlineStylesheet"), OU(this, "maskInputOptions"), OU(this, "maskTextFn"), OU(this, "maskInputFn"), OU(this, "keepIframeSrcFn"), OU(this, "recordCanvas"), OU(this, "inlineImages"), OU(this, "slimDOMOptions"), OU(this, "dataURLOptions"), OU(this, "doc"), OU(this, "mirror"), OU(this, "iframeManager"), OU(this, "stylesheetManager"), OU(this, "shadowDomManager"), OU(this, "canvasManager"), OU(this, "processedNodeManager"), OU(this, "unattachedDoc"), OU(this, "processMutations", (UU => {
          UU.forEach(this.processMutation), this.emit()
        })), OU(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const UU = [],
            jU = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const uU of this.movedSet) {
            const UU = Up.parentNode(uU);
            this.removesSubTreeCache.has(UU) && !this.movedSet.has(UU) || this.addedSet.add(uU)
          }
          let eU = null,
            nU = null,
            FU = -1,
            OU = null,
            pU = !1;
          const KU = new Set,
            TU = this.addedSet.values();
          let wU = TU.next();
          for (; this.addedSet.size;) {
            if (null !== eU && this.addedSet.has(Up.previousSibling(eU))) OU = eU, eU = Up.previousSibling(eU);
            else {
              for (this.addedSet.has(wU.value) || (wU = TU.next()), eU = wU.value; nU = Up.parentNode(eU), this.addedSet.has(nU);) eU = nU;
              if (KU.has(nU)) nU = null;
              else if (nU) {
                if (Bp(nU) ? (pU = Cp(this.droppedSet, nU) || this.removesSubTreeCache.has(nU), pU && Cp(this.movedSet, eU) && (pU = !1)) : pU = !0, this.addedSet.has(Up.lastChild(nU))) eU = Up.lastChild(nU), OU = null;
                else
                  for (; OU = Up.nextSibling(eU), this.addedSet.has(OU);) eU = OU;
                if (FU = DU(nU) ? this.mirror.getId(Xp(eU)) : this.mirror.getId(nU), -1 === FU && nU.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const UU = Up.host(nU);
                  FU = this.mirror.getId(UU)
                }
              }
            }
            if (this.addedSet.delete(eU), !nU || -1 === FU) {
              KU.add(eU);
              continue
            }
            if (pU) {
              this.droppedSet.add(eU);
              continue
            }
            let qU = !1;
            if (eU.nodeType === Node.TEXT_NODE) {
              const UU = nU.tagName;
              if ("TEXTAREA" === UU) continue;
              "STYLE" === UU && jU.has(FU) && (qU = !0)
            }
            let uU = OU ? this.mirror.getId(OU) : null;
            for (; - 2 === uU;) OU = OU && Up.nextSibling(OU), uU = OU && this.mirror.getId(OU);
            if (-1 === uU) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", OU), eU = null;
              continue
            }
            const AU = Tj(eU, {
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
                tp(UU, this.mirror) && this.iframeManager.addIframe(UU), Hp(UU, this.mirror) && this.stylesheetManager.trackLinkElement(UU), Rp(eU) && this.shadowDomManager.addShadowRoot(Up.shadowRoot(eU), this.doc)
              },
              onIframeLoad: (UU, jU) => {
                this.iframeManager.attachIframe(UU, jU), this.shadowDomManager.observeAttachShadow(UU)
              },
              onStylesheetLoad: (UU, jU) => {
                this.stylesheetManager.attachLinkElement(UU, jU)
              },
              cssCaptured: qU
            });
            AU && (UU.push({
              parentId: FU,
              nextId: uU,
              node: AU
            }), jU.add(AU.id))
          }
          const qU = {
            texts: this.texts.map((UU => {
              const jU = UU.node,
                eU = Up.parentNode(jU);
              return eU && "TEXTAREA" === eU.tagName && this.genTextAreaValueMutation(eU), {
                id: this.mirror.getId(jU),
                value: UU.value
              }
            })).filter((UU => !jU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
            attributes: this.attributes.map((UU => {
              const {
                attributes: jU
              } = UU;
              if ("string" === typeof jU.style) {
                const eU = JSON.stringify(UU.styleDiff),
                  nU = JSON.stringify(UU._unchangedStyles);
                eU.length < jU.style.length && (eU + nU).split("var(").length === jU.style.split("var(").length && (jU.style = UU.styleDiff)
              }
              return {
                id: this.mirror.getId(UU.node),
                attributes: jU
              }
            })).filter((UU => !jU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
            removes: this.removes,
            adds: UU
          };
          (qU.texts.length || qU.attributes.length || qU.removes.length || qU.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(qU))
        })), OU(this, "genTextAreaValueMutation", (UU => {
          let jU = this.attributeMap.get(UU);
          jU || (jU = {
            node: UU,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(jU), this.attributeMap.set(UU, jU));
          const eU = Array.from(Up.childNodes(UU), (UU => Up.textContent(UU) || "")).join("");
          jU.attributes.value = XU({
            element: UU,
            maskInputOptions: this.maskInputOptions,
            tagName: UU.tagName,
            type: BU(UU),
            value: eU,
            maskInputFn: this.maskInputFn
          })
        })), OU(this, "processMutation", (UU => {
          if (!lp(UU.target, this.mirror, this.slimDOMOptions)) switch (UU.type) {
            case "characterData": {
              const jU = Up.textContent(UU.target);
              qp(UU.target, this.blockClass, this.blockSelector, !1) || jU === UU.oldValue || this.texts.push({
                value: Fj(UU.target, this.maskTextClass, this.maskTextSelector, !0) && jU ? this.maskTextFn ? this.maskTextFn(jU, wp(UU.target)) : jU.replace(/[\S]/g, "*") : jU,
                node: UU.target
              });
              break
            }
            case "attributes": {
              const eU = UU.target,
                nU = oU(eU.tagName);
              let FU = UU.attributeName,
                OU = UU.target.getAttribute(FU);
              if ("value" === FU) {
                const UU = BU(eU);
                OU = XU({
                  element: eU,
                  maskInputOptions: this.maskInputOptions,
                  tagName: eU.tagName,
                  type: UU,
                  value: OU,
                  maskInputFn: this.maskInputFn
                })
              }
              if (qp(UU.target, this.blockClass, this.blockSelector, !1) || OU === UU.oldValue) return;
              let pU = this.attributeMap.get(UU.target);
              if ("iframe" === nU && "src" === FU && !this.keepIframeSrcFn(OU)) {
                if (eU.contentDocument) return;
                FU = "rr_src"
              }
              if (pU || (pU = {
                  node: UU.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(pU), this.attributeMap.set(UU.target, pU)), "type" === FU && "input" === nU && "password" === (UU.oldValue || "").toLowerCase() && eU.setAttribute("data-rr-is-password", "true"), !ej(nU, FU))
                if (pU.attributes[FU] = jj(this.doc, nU, oU(FU), OU), "style" === FU) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (jU) {
                    this.unattachedDoc = this.doc
                  }
                  const nU = this.unattachedDoc.createElement("span");
                  UU.oldValue && nU.setAttribute("style", UU.oldValue);
                  for (const UU of Array.from(eU.style)) {
                    const jU = eU.style.getPropertyValue(UU),
                      FU = eU.style.getPropertyPriority(UU);
                    jU !== nU.style.getPropertyValue(UU) || FU !== nU.style.getPropertyPriority(UU) ? pU.styleDiff[UU] = "" === FU ? jU : [jU, FU] : pU._unchangedStyles[UU] = [jU, FU]
                  }
                  for (const UU of Array.from(nU.style)) "" === eU.style.getPropertyValue(UU) && (pU.styleDiff[UU] = !1)
                } else "open" === FU && "DIALOG" === eU.tagName && (eU.matches("dialog:modal") ? pU.attributes.rr_open_mode = "modal" : pU.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (qp(UU.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === UU.target.tagName) return void this.genTextAreaValueMutation(UU.target);
              UU.addedNodes.forEach((jU => this.genAdds(jU, UU.target))), UU.removedNodes.forEach((jU => {
                const eU = this.mirror.getId(jU),
                  nU = DU(UU.target) ? this.mirror.getId(Up.host(UU.target)) : this.mirror.getId(UU.target);
                qp(UU.target, this.blockClass, this.blockSelector, !1) || lp(jU, this.mirror, this.slimDOMOptions) || !Ap(jU, this.mirror) || (this.addedSet.has(jU) ? (Qp(this.addedSet, jU), this.droppedSet.add(jU)) : this.addedSet.has(UU.target) && -1 === eU || Jp(UU.target, this.mirror) || (this.movedSet.has(jU) && this.movedMap[ip(eU, nU)] ? Qp(this.movedSet, jU) : (this.removes.push({
                  parentId: nU,
                  id: eU,
                  isShadow: !(!DU(UU.target) || !RU(UU.target)) || void 0
                }), function(UU, jU) {
                  const eU = [UU];
                  for (; eU.length;) {
                    const UU = eU.pop();
                    jU.has(UU) || (jU.add(UU), Up.childNodes(UU).forEach((UU => eU.push(UU))))
                  }
                }(jU, this.removesSubTreeCache))), this.mapRemoves.push(jU))
              }))
          }
        })), OU(this, "genAdds", ((UU, jU) => {
          if (!this.processedNodeManager.inOtherBuffer(UU, this) && !this.addedSet.has(UU) && !this.movedSet.has(UU)) {
            if (this.mirror.hasNode(UU)) {
              if (lp(UU, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(UU);
              let eU = null;
              jU && this.mirror.hasNode(jU) && (eU = this.mirror.getId(jU)), eU && -1 !== eU && (this.movedMap[ip(this.mirror.getId(UU), eU)] = !0)
            } else this.addedSet.add(UU), this.droppedSet.delete(UU);
            qp(UU, this.blockClass, this.blockSelector, !1) || (Up.childNodes(UU).forEach((UU => this.genAdds(UU))), Rp(UU) && Up.childNodes(Up.shadowRoot(UU)).forEach((jU => {
              this.processedNodeManager.add(jU, this), this.genAdds(jU, UU)
            })))
          }
        }))
      }
      init(UU) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((jU => {
          this[jU] = UU[jU]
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

    function Qp(UU, jU) {
      UU.delete(jU), Up.childNodes(jU).forEach((jU => Qp(UU, jU)))
    }

    function Cp(UU, jU) {
      return 0 !== UU.size && mp(UU, jU)
    }

    function mp(UU, jU) {
      if (UU.has(jU)) return !0;
      const eU = Up.parentNode(jU);
      return !!eU && mp(UU, eU)
    }
    let kp;
    const sp = UU => {
        if (!kp) return UU;
        return function() {
          try {
            return UU(...arguments)
          } catch (jU) {
            if (kp && !0 === kp(jU)) return;
            throw jU
          }
        }
      },
      bp = [];

    function Mp(UU) {
      try {
        if ("composedPath" in UU) {
          const jU = UU.composedPath();
          if (jU.length) return jU[0]
        } else if ("path" in UU && UU.path.length) return UU.path[0]
      } catch {}
      return UU && UU.target
    }

    function xp(UU, jU) {
      const eU = new gp;
      bp.push(eU), eU.init(UU);
      const [nU, FU] = vO(), OU = new nU(sp(eU.processMutations.bind(eU)));
      return OU.observe(jU, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [OU, FU]
    }

    function vp(UU) {
      let {
        mouseInteractionCb: jU,
        doc: eU,
        mirror: nU,
        blockClass: FU,
        blockSelector: OU,
        sampling: pU
      } = UU;
      if (!1 === pU.mouseInteraction) return () => {};
      const KU = !0 === pU.mouseInteraction || void 0 === pU.mouseInteraction ? {} : pU.mouseInteraction,
        TU = [];
      let wU = null;
      return Object.keys(Yp).filter((UU => Number.isNaN(Number(UU)) && !UU.endsWith("_Departed") && !1 !== KU[UU])).forEach((UU => {
        let pU = oU(UU);
        const KU = (UU => eU => {
          const pU = Mp(eU);
          if (qp(pU, FU, OU, !0)) return;
          let KU = null,
            TU = UU;
          if ("pointerType" in eU) {
            switch (eU.pointerType) {
              case "mouse":
                KU = Ip.Mouse;
                break;
              case "touch":
                KU = Ip.Touch;
                break;
              case "pen":
                KU = Ip.Pen
            }
            KU === Ip.Touch ? Yp[UU] === Yp.MouseDown ? TU = "TouchStart" : Yp[UU] === Yp.MouseUp && (TU = "TouchEnd") : Ip.Pen
          } else Wp(eU) && (KU = Ip.Touch);
          null !== KU ? (wU = KU, (TU.startsWith("Touch") && KU === Ip.Touch || TU.startsWith("Mouse") && KU === Ip.Mouse) && (KU = null)) : Yp[UU] === Yp.Click && (KU = wU, wU = null);
          const qU = Wp(eU) ? eU.changedTouches[0] : eU;
          if (!qU) return;
          const uU = nU.getId(pU),
            {
              clientX: AU,
              clientY: lU
            } = qU;
          sp(jU)({
            type: Yp[TU],
            id: uU,
            x: AU,
            y: lU,
            ...null !== KU && {
              pointerType: KU
            }
          })
        })(UU);
        if (window.PointerEvent) switch (Yp[UU]) {
          case Yp.MouseDown:
          case Yp.MouseUp:
            pU = pU.replace("mouse", "pointer");
            break;
          case Yp.TouchStart:
          case Yp.TouchEnd:
            return
        }
        TU.push(jp(pU, KU, eU))
      })), sp((() => {
        TU.forEach((UU => UU()))
      }))
    }

    function Pp(UU) {
      let {
        scrollCb: jU,
        doc: eU,
        mirror: nU,
        blockClass: FU,
        blockSelector: OU,
        sampling: pU
      } = UU;
      const KU = sp(Fp(sp((UU => {
        const pU = Mp(UU);
        if (!pU || qp(pU, FU, OU, !0)) return;
        const KU = nU.getId(pU);
        if (pU === eU && eU.defaultView) {
          const UU = pp(eU.defaultView);
          jU({
            id: KU,
            x: UU.left,
            y: UU.top
          })
        } else jU({
          id: KU,
          x: pU.scrollLeft,
          y: pU.scrollTop
        })
      })), pU.scroll || 100));
      return jp("scroll", KU, eU)
    }
    const dp = ["INPUT", "TEXTAREA", "SELECT"],
      UK = new WeakMap;

    function jK(UU) {
      return function UU(jU, eU) {
        if (OK("CSSGroupingRule") && jU.parentRule instanceof CSSGroupingRule || OK("CSSMediaRule") && jU.parentRule instanceof CSSMediaRule || OK("CSSSupportsRule") && jU.parentRule instanceof CSSSupportsRule || OK("CSSConditionRule") && jU.parentRule instanceof CSSConditionRule) {
          const nU = Array.from(jU.parentRule.cssRules).indexOf(jU);
          return eU.unshift(nU), UU(jU.parentRule, eU)
        }
        if (jU.parentStyleSheet) {
          const UU = Array.from(jU.parentStyleSheet.cssRules).indexOf(jU);
          eU.unshift(UU)
        }
        return eU
      }(UU, [])
    }

    function eK(UU, jU, eU) {
      let nU, FU;
      return UU ? (UU.ownerNode ? nU = jU.getId(UU.ownerNode) : FU = eU.getId(UU), {
        styleId: FU,
        id: nU
      }) : {}
    }

    function nK(UU, jU) {
      let {
        mirror: eU,
        stylesheetManager: nU
      } = UU;
      var FU, OU, pU;
      let KU = null;
      KU = "#document" === jU.nodeName ? eU.getId(jU) : eU.getId(Up.host(jU));
      const TU = "#document" === jU.nodeName ? null == (FU = jU.defaultView) ? void 0 : FU.Document : null == (pU = null == (OU = jU.ownerDocument) ? void 0 : OU.defaultView) ? void 0 : pU.ShadowRoot,
        wU = (null == TU ? void 0 : TU.prototype) ? Object.getOwnPropertyDescriptor(null == TU ? void 0 : TU.prototype, "adoptedStyleSheets") : void 0;
      return null !== KU && -1 !== KU && TU && wU ? (Object.defineProperty(jU, "adoptedStyleSheets", {
        configurable: wU.configurable,
        enumerable: wU.enumerable,
        get() {
          var UU;
          return null == (UU = wU.get) ? void 0 : UU.call(this)
        },
        set(UU) {
          var jU;
          const eU = null == (jU = wU.set) ? void 0 : jU.call(this, UU);
          if (null !== KU && -1 !== KU) try {
            nU.adoptStyleSheets(UU, KU)
          } catch (FU) {}
          return eU
        }
      }), sp((() => {
        Object.defineProperty(jU, "adoptedStyleSheets", {
          configurable: wU.configurable,
          enumerable: wU.enumerable,
          get: wU.get,
          set: wU.set
        })
      }))) : () => {}
    }

    function FK(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eU = UU.doc.defaultView;
      if (!eU) return () => {};
      let nU;
      ! function(UU, jU) {
        const {
          mutationCb: eU,
          mousemoveCb: nU,
          mouseInteractionCb: FU,
          scrollCb: OU,
          viewportResizeCb: pU,
          inputCb: KU,
          mediaInteractionCb: TU,
          styleSheetRuleCb: wU,
          styleDeclarationCb: qU,
          canvasMutationCb: uU,
          fontCb: AU,
          selectionCb: lU,
          customElementCb: JU
        } = UU;
        UU.mutationCb = function() {
          jU.mutation && jU.mutation(...arguments), eU(...arguments)
        }, UU.mousemoveCb = function() {
          jU.mousemove && jU.mousemove(...arguments), nU(...arguments)
        }, UU.mouseInteractionCb = function() {
          jU.mouseInteraction && jU.mouseInteraction(...arguments), FU(...arguments)
        }, UU.scrollCb = function() {
          jU.scroll && jU.scroll(...arguments), OU(...arguments)
        }, UU.viewportResizeCb = function() {
          jU.viewportResize && jU.viewportResize(...arguments), pU(...arguments)
        }, UU.inputCb = function() {
          jU.input && jU.input(...arguments), KU(...arguments)
        }, UU.mediaInteractionCb = function() {
          jU.mediaInteaction && jU.mediaInteaction(...arguments), TU(...arguments)
        }, UU.styleSheetRuleCb = function() {
          jU.styleSheetRule && jU.styleSheetRule(...arguments), wU(...arguments)
        }, UU.styleDeclarationCb = function() {
          jU.styleDeclaration && jU.styleDeclaration(...arguments), qU(...arguments)
        }, UU.canvasMutationCb = function() {
          jU.canvasMutation && jU.canvasMutation(...arguments), uU(...arguments)
        }, UU.fontCb = function() {
          jU.font && jU.font(...arguments), AU(...arguments)
        }, UU.selectionCb = function() {
          jU.selection && jU.selection(...arguments), lU(...arguments)
        }, UU.customElementCb = function() {
          jU.customElement && jU.customElement(...arguments), JU(...arguments)
        }
      }(UU, jU);
      let FU = () => {};
      UU.recordDOM && ([nU, FU] = xp(UU, UU.doc));
      const OU = function(UU) {
          let {
            mousemoveCb: jU,
            sampling: eU,
            doc: nU,
            mirror: FU
          } = UU;
          if (!1 === eU.mousemove) return () => {};
          const OU = "number" === typeof eU.mousemove ? eU.mousemove : 50,
            pU = "number" === typeof eU.mousemoveCallback ? eU.mousemoveCallback : 500;
          let KU, TU = [];
          const wU = Fp(sp((UU => {
              const eU = Date.now() - KU;
              jU(TU.map((UU => (UU.timeOffset -= eU, UU))), UU), TU = [], KU = null
            })), pU),
            qU = sp(Fp(sp((UU => {
              const jU = Mp(UU),
                {
                  clientX: eU,
                  clientY: nU
                } = Wp(UU) ? UU.changedTouches[0] : UU;
              KU || (KU = PO()), TU.push({
                x: eU,
                y: nU,
                id: FU.getId(jU),
                timeOffset: PO() - KU
              }), wU("undefined" !== typeof DragEvent && UU instanceof DragEvent ? rp.Drag : UU instanceof MouseEvent ? rp.MouseMove : rp.TouchMove)
            })), OU, {
              trailing: !1
            })),
            uU = [jp("mousemove", qU, nU), jp("touchmove", qU, nU), jp("drag", qU, nU)];
          return sp((() => {
            uU.forEach((UU => UU()))
          }))
        }(UU),
        pU = vp(UU),
        KU = Pp(UU),
        TU = function(UU, jU) {
          let {
            viewportResizeCb: eU
          } = UU, {
            win: nU
          } = jU, FU = -1, OU = -1;
          return jp("resize", sp(Fp(sp((() => {
            const UU = Kp(),
              jU = Tp();
            FU === UU && OU === jU || (eU({
              width: Number(jU),
              height: Number(UU)
            }), FU = UU, OU = jU)
          })), 200)), nU)
        }(UU, {
          win: eU
        }),
        wU = function(UU) {
          let {
            inputCb: jU,
            doc: eU,
            mirror: nU,
            blockClass: FU,
            blockSelector: OU,
            ignoreClass: pU,
            ignoreSelector: KU,
            maskInputOptions: TU,
            maskInputFn: wU,
            sampling: qU,
            userTriggeredOnInput: uU
          } = UU;

          function AU(UU) {
            let jU = Mp(UU);
            const nU = UU.isTrusted,
              qU = jU && jU.tagName;
            if (jU && "OPTION" === qU && (jU = Up.parentElement(jU)), !jU || !qU || dp.indexOf(qU) < 0 || qp(jU, FU, OU, !0)) return;
            if (jU.classList.contains(pU) || KU && jU.matches(KU)) return;
            let AU = jU.value,
              JU = !1;
            const WU = BU(jU) || "";
            "radio" === WU || "checkbox" === WU ? JU = jU.checked : (TU[qU.toLowerCase()] || TU[WU]) && (AU = XU({
              element: jU,
              maskInputOptions: TU,
              tagName: qU,
              type: WU,
              value: AU,
              maskInputFn: wU
            })), lU(jU, uU ? {
              text: AU,
              isChecked: JU,
              userTriggered: nU
            } : {
              text: AU,
              isChecked: JU
            });
            const aU = jU.name;
            "radio" === WU && aU && JU && eU.querySelectorAll(`input[type="radio"][name="${aU}"]`).forEach((UU => {
              if (UU !== jU) {
                const jU = UU.value;
                lU(UU, uU ? {
                  text: jU,
                  isChecked: !JU,
                  userTriggered: !1
                } : {
                  text: jU,
                  isChecked: !JU
                })
              }
            }))
          }

          function lU(UU, eU) {
            const FU = UK.get(UU);
            if (!FU || FU.text !== eU.text || FU.isChecked !== eU.isChecked) {
              UK.set(UU, eU);
              const FU = nU.getId(UU);
              sp(jU)({
                ...eU,
                id: FU
              })
            }
          }
          const JU = ("last" === qU.input ? ["change"] : ["input", "change"]).map((UU => jp(UU, sp(AU), eU))),
            WU = eU.defaultView;
          if (!WU) return () => {
            JU.forEach((UU => UU()))
          };
          const aU = WU.Object.getOwnPropertyDescriptor(WU.HTMLInputElement.prototype, "value"),
            zU = [
              [WU.HTMLInputElement.prototype, "value"],
              [WU.HTMLInputElement.prototype, "checked"],
              [WU.HTMLSelectElement.prototype, "value"],
              [WU.HTMLTextAreaElement.prototype, "value"],
              [WU.HTMLSelectElement.prototype, "selectedIndex"],
              [WU.HTMLOptionElement.prototype, "selected"]
            ];
          return aU && aU.set && JU.push(...zU.map((UU => Op(UU[0], UU[1], {
            set() {
              sp(AU)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, WU)))), sp((() => {
            JU.forEach((UU => UU()))
          }))
        }(UU),
        qU = function(UU) {
          let {
            mediaInteractionCb: jU,
            blockClass: eU,
            blockSelector: nU,
            mirror: FU,
            sampling: OU,
            doc: pU
          } = UU;
          const KU = sp((UU => Fp(sp((OU => {
              const pU = Mp(OU);
              if (!pU || qp(pU, eU, nU, !0)) return;
              const {
                currentTime: KU,
                volume: TU,
                muted: wU,
                playbackRate: qU,
                loop: uU
              } = pU;
              jU({
                type: UU,
                id: FU.getId(pU),
                currentTime: KU,
                volume: TU,
                muted: wU,
                playbackRate: qU,
                loop: uU
              })
            })), OU.media || 500))),
            TU = [jp("play", KU(hp.Play), pU), jp("pause", KU(hp.Pause), pU), jp("seeked", KU(hp.Seeked), pU), jp("volumechange", KU(hp.VolumeChange), pU), jp("ratechange", KU(hp.RateChange), pU)];
          return sp((() => {
            TU.forEach((UU => UU()))
          }))
        }(UU);
      let uU = () => {},
        AU = () => {},
        lU = () => {},
        JU = () => {};
      UU.recordDOM && (uU = function(UU, jU) {
        let {
          styleSheetRuleCb: eU,
          mirror: nU,
          stylesheetManager: FU
        } = UU, {
          win: OU
        } = jU;
        if (!OU.CSSStyleSheet || !OU.CSSStyleSheet.prototype) return () => {};
        const pU = OU.CSSStyleSheet.prototype.insertRule;
        OU.CSSStyleSheet.prototype.insertRule = new Proxy(pU, {
          apply: sp(((UU, jU, OU) => {
            const [pU, KU] = OU, {
              id: TU,
              styleId: wU
            } = eK(jU, nU, FU.styleMirror);
            return (TU && -1 !== TU || wU && -1 !== wU) && eU({
              id: TU,
              styleId: wU,
              adds: [{
                rule: pU,
                index: KU
              }]
            }), UU.apply(jU, OU)
          }))
        }), OU.CSSStyleSheet.prototype.addRule = function(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const nU = `${UU} { ${jU} }`;
          return OU.CSSStyleSheet.prototype.insertRule.apply(this, [nU, eU])
        };
        const KU = OU.CSSStyleSheet.prototype.deleteRule;
        let TU, wU;
        OU.CSSStyleSheet.prototype.deleteRule = new Proxy(KU, {
          apply: sp(((UU, jU, OU) => {
            const [pU] = OU, {
              id: KU,
              styleId: TU
            } = eK(jU, nU, FU.styleMirror);
            return (KU && -1 !== KU || TU && -1 !== TU) && eU({
              id: KU,
              styleId: TU,
              removes: [{
                index: pU
              }]
            }), UU.apply(jU, OU)
          }))
        }), OU.CSSStyleSheet.prototype.removeRule = function(UU) {
          return OU.CSSStyleSheet.prototype.deleteRule.apply(this, [UU])
        }, OU.CSSStyleSheet.prototype.replace && (TU = OU.CSSStyleSheet.prototype.replace, OU.CSSStyleSheet.prototype.replace = new Proxy(TU, {
          apply: sp(((UU, jU, OU) => {
            const [pU] = OU, {
              id: KU,
              styleId: TU
            } = eK(jU, nU, FU.styleMirror);
            return (KU && -1 !== KU || TU && -1 !== TU) && eU({
              id: KU,
              styleId: TU,
              replace: pU
            }), UU.apply(jU, OU)
          }))
        })), OU.CSSStyleSheet.prototype.replaceSync && (wU = OU.CSSStyleSheet.prototype.replaceSync, OU.CSSStyleSheet.prototype.replaceSync = new Proxy(wU, {
          apply: sp(((UU, jU, OU) => {
            const [pU] = OU, {
              id: KU,
              styleId: TU
            } = eK(jU, nU, FU.styleMirror);
            return (KU && -1 !== KU || TU && -1 !== TU) && eU({
              id: KU,
              styleId: TU,
              replaceSync: pU
            }), UU.apply(jU, OU)
          }))
        }));
        const qU = {};
        pK("CSSGroupingRule") ? qU.CSSGroupingRule = OU.CSSGroupingRule : (pK("CSSMediaRule") && (qU.CSSMediaRule = OU.CSSMediaRule), pK("CSSConditionRule") && (qU.CSSConditionRule = OU.CSSConditionRule), pK("CSSSupportsRule") && (qU.CSSSupportsRule = OU.CSSSupportsRule));
        const uU = {};
        return Object.entries(qU).forEach((UU => {
          let [jU, OU] = UU;
          uU[jU] = {
            insertRule: OU.prototype.insertRule,
            deleteRule: OU.prototype.deleteRule
          }, OU.prototype.insertRule = new Proxy(uU[jU].insertRule, {
            apply: sp(((UU, jU, OU) => {
              const [pU, KU] = OU, {
                id: TU,
                styleId: wU
              } = eK(jU.parentStyleSheet, nU, FU.styleMirror);
              return (TU && -1 !== TU || wU && -1 !== wU) && eU({
                id: TU,
                styleId: wU,
                adds: [{
                  rule: pU,
                  index: [...jK(jU), KU || 0]
                }]
              }), UU.apply(jU, OU)
            }))
          }), OU.prototype.deleteRule = new Proxy(uU[jU].deleteRule, {
            apply: sp(((UU, jU, OU) => {
              const [pU] = OU, {
                id: KU,
                styleId: TU
              } = eK(jU.parentStyleSheet, nU, FU.styleMirror);
              return (KU && -1 !== KU || TU && -1 !== TU) && eU({
                id: KU,
                styleId: TU,
                removes: [{
                  index: [...jK(jU), pU]
                }]
              }), UU.apply(jU, OU)
            }))
          })
        })), sp((() => {
          OU.CSSStyleSheet.prototype.insertRule = pU, OU.CSSStyleSheet.prototype.deleteRule = KU, TU && (OU.CSSStyleSheet.prototype.replace = TU), wU && (OU.CSSStyleSheet.prototype.replaceSync = wU), Object.entries(qU).forEach((UU => {
            let [jU, eU] = UU;
            eU.prototype.insertRule = uU[jU].insertRule, eU.prototype.deleteRule = uU[jU].deleteRule
          }))
        }))
      }(UU, {
        win: eU
      }), AU = nK(UU, UU.doc), lU = function(UU, jU) {
        let {
          styleDeclarationCb: eU,
          mirror: nU,
          ignoreCSSAttributes: FU,
          stylesheetManager: OU
        } = UU, {
          win: pU
        } = jU;
        const KU = pU.CSSStyleDeclaration.prototype.setProperty;
        pU.CSSStyleDeclaration.prototype.setProperty = new Proxy(KU, {
          apply: sp(((UU, jU, pU) => {
            var TU;
            const [wU, qU, uU] = pU;
            if (FU.has(wU)) return KU.apply(jU, [wU, qU, uU]);
            const {
              id: AU,
              styleId: lU
            } = eK(null == (TU = jU.parentRule) ? void 0 : TU.parentStyleSheet, nU, OU.styleMirror);
            return (AU && -1 !== AU || lU && -1 !== lU) && eU({
              id: AU,
              styleId: lU,
              set: {
                property: wU,
                value: qU,
                priority: uU
              },
              index: jK(jU.parentRule)
            }), UU.apply(jU, pU)
          }))
        });
        const TU = pU.CSSStyleDeclaration.prototype.removeProperty;
        return pU.CSSStyleDeclaration.prototype.removeProperty = new Proxy(TU, {
          apply: sp(((UU, jU, pU) => {
            var KU;
            const [wU] = pU;
            if (FU.has(wU)) return TU.apply(jU, [wU]);
            const {
              id: qU,
              styleId: uU
            } = eK(null == (KU = jU.parentRule) ? void 0 : KU.parentStyleSheet, nU, OU.styleMirror);
            return (qU && -1 !== qU || uU && -1 !== uU) && eU({
              id: qU,
              styleId: uU,
              remove: {
                property: wU
              },
              index: jK(jU.parentRule)
            }), UU.apply(jU, pU)
          }))
        }), sp((() => {
          pU.CSSStyleDeclaration.prototype.setProperty = KU, pU.CSSStyleDeclaration.prototype.removeProperty = TU
        }))
      }(UU, {
        win: eU
      }), UU.collectFonts && (JU = function(UU) {
        let {
          fontCb: jU,
          doc: eU
        } = UU;
        const nU = eU.defaultView;
        if (!nU) return () => {};
        const FU = [],
          OU = new WeakMap,
          pU = nU.FontFace;
        nU.FontFace = function(UU, jU, eU) {
          const nU = new pU(UU, jU, eU);
          return OU.set(nU, {
            family: UU,
            buffer: "string" !== typeof jU,
            descriptors: eU,
            fontSource: "string" === typeof jU ? jU : JSON.stringify(Array.from(new Uint8Array(jU)))
          }), nU
        };
        const KU = dO(eU.fonts, "add", (function(UU) {
          return function(eU) {
            return setTimeout(sp((() => {
              const UU = OU.get(eU);
              UU && (jU(UU), OU.delete(eU))
            })), 0), UU.apply(this, [eU])
          }
        }));
        return FU.push((() => {
          nU.FontFace = pU
        })), FU.push(KU), sp((() => {
          FU.forEach((UU => UU()))
        }))
      }(UU)));
      const WU = function(UU) {
          const {
            doc: jU,
            mirror: eU,
            blockClass: nU,
            blockSelector: FU,
            selectionCb: OU
          } = UU;
          let pU = !0;
          const KU = sp((() => {
            const UU = jU.getSelection();
            if (!UU || pU && (null == UU ? void 0 : UU.isCollapsed)) return;
            pU = UU.isCollapsed || !1;
            const KU = [],
              TU = UU.rangeCount || 0;
            for (let jU = 0; jU < TU; jU++) {
              const OU = UU.getRangeAt(jU),
                {
                  startContainer: pU,
                  startOffset: TU,
                  endContainer: wU,
                  endOffset: qU
                } = OU;
              qp(pU, nU, FU, !0) || qp(wU, nU, FU, !0) || KU.push({
                start: eU.getId(pU),
                startOffset: TU,
                end: eU.getId(wU),
                endOffset: qU
              })
            }
            OU({
              pA: KU
            })
          }));
          return KU(), jp("selectionchange", KU)
        }(UU),
        aU = function(UU) {
          let {
            doc: jU,
            customElementCb: eU
          } = UU;
          const nU = jU.defaultView;
          return nU && nU.customElements ? dO(nU.customElements, "define", (function(UU) {
            return function(jU, nU, FU) {
              try {
                eU({
                  define: {
                    name: jU
                  }
                })
              } catch (OU) {
                console.warn(`Custom element callback failed for ${jU}`)
              }
              return UU.apply(this, [jU, nU, FU])
            }
          })) : () => {}
        }(UU),
        zU = [];
      for (const fU of UU.plugins) zU.push(fU.observer(fU.callback, eU, fU.options));
      return sp((() => {
        bp.forEach((UU => UU.reset())), null == nU || nU.disconnect(), FU(), OU(), pU(), KU(), TU(), wU(), qU(), uU(), AU(), lU(), JU(), WU(), aU(), zU.forEach((UU => UU()))
      }))
    }

    function OK(UU) {
      return "undefined" !== typeof window[UU]
    }

    function pK(UU) {
      return Boolean("undefined" !== typeof window[UU] && window[UU].prototype && "insertRule" in window[UU].prototype && "deleteRule" in window[UU].prototype)
    }
    class KK {
      constructor(UU) {
        OU(this, "iframeIdToRemoteIdMap", new WeakMap), OU(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = UU
      }
      getId(UU, jU, eU, nU) {
        const FU = eU || this.getIdToRemoteIdMap(UU),
          OU = nU || this.getRemoteIdToIdMap(UU);
        let pU = FU.get(jU);
        return pU || (pU = this.generateIdFn(), FU.set(jU, pU), OU.set(pU, jU)), pU
      }
      getIds(UU, jU) {
        const eU = this.getIdToRemoteIdMap(UU),
          nU = this.getRemoteIdToIdMap(UU);
        return jU.map((jU => this.getId(UU, jU, eU, nU)))
      }
      getRemoteId(UU, jU, eU) {
        const nU = eU || this.getRemoteIdToIdMap(UU);
        if ("number" !== typeof jU) return jU;
        const FU = nU.get(jU);
        return FU || -1
      }
      getRemoteIds(UU, jU) {
        const eU = this.getRemoteIdToIdMap(UU);
        return jU.map((jU => this.getRemoteId(UU, jU, eU)))
      }
      reset(UU) {
        if (!UU) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(UU), this.iframeRemoteIdToIdMap.delete(UU)
      }
      getIdToRemoteIdMap(UU) {
        let jU = this.iframeIdToRemoteIdMap.get(UU);
        return jU || (jU = new Map, this.iframeIdToRemoteIdMap.set(UU, jU)), jU
      }
      getRemoteIdToIdMap(UU) {
        let jU = this.iframeRemoteIdToIdMap.get(UU);
        return jU || (jU = new Map, this.iframeRemoteIdToIdMap.set(UU, jU)), jU
      }
    }
    class TK {
      constructor(UU) {
        OU(this, "iframes", new WeakMap), OU(this, "crossOriginIframeMap", new WeakMap), OU(this, "crossOriginIframeMirror", new KK(kU)), OU(this, "crossOriginIframeStyleMirror"), OU(this, "crossOriginIframeRootIdMap", new WeakMap), OU(this, "mirror"), OU(this, "mutationCb"), OU(this, "wrappedEmit"), OU(this, "loadListener"), OU(this, "stylesheetManager"), OU(this, "recordCrossOriginIframes"), this.mutationCb = UU.mutationCb, this.wrappedEmit = UU.wrappedEmit, this.stylesheetManager = UU.stylesheetManager, this.recordCrossOriginIframes = UU.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new KK(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = UU.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(UU) {
        this.iframes.set(UU, !0), UU.contentWindow && this.crossOriginIframeMap.set(UU.contentWindow, UU)
      }
      addLoadListener(UU) {
        this.loadListener = UU
      }
      attachIframe(UU, jU) {
        var eU, nU;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(UU),
            nextId: null,
            node: jU
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (eU = UU.contentWindow) || eU.addEventListener("message", this.handleMessage.bind(this))), null == (nU = this.loadListener) || nU.call(this, UU), UU.contentDocument && UU.contentDocument.adoptedStyleSheets && UU.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(UU.contentDocument.adoptedStyleSheets, this.mirror.getId(UU.contentDocument))
      }
      handleMessage(UU) {
        const jU = UU;
        if ("rrweb" !== jU.data.type || jU.origin !== jU.data.origin) return;
        if (!UU.source) return;
        const eU = this.crossOriginIframeMap.get(UU.source);
        if (!eU) return;
        const nU = this.transformCrossOriginEvent(eU, jU.data.event);
        nU && this.wrappedEmit(nU, jU.data.isCheckout)
      }
      transformCrossOriginEvent(UU, jU) {
        var eU;
        switch (jU.type) {
          case Zp.FullSnapshot: {
            this.crossOriginIframeMirror.reset(UU), this.crossOriginIframeStyleMirror.reset(UU), this.replaceIdOnNode(jU.data.node, UU);
            const eU = jU.data.node.id;
            return this.crossOriginIframeRootIdMap.set(UU, eU), this.patchRootIdOnNode(jU.data.node, eU), {
              timestamp: jU.timestamp,
              type: Zp.IncrementalSnapshot,
              data: {
                source: rp.Mutation,
                adds: [{
                  parentId: this.mirror.getId(UU),
                  nextId: null,
                  node: jU.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case Zp.Meta:
          case Zp.Load:
          case Zp.DomContentLoaded:
            return !1;
          case Zp.Plugin:
            return jU;
          case Zp.Custom:
            return this.replaceIds(jU.data.payload, UU, ["id", "parentId", "previousId", "nextId"]), jU;
          case Zp.IncrementalSnapshot:
            switch (jU.data.source) {
              case rp.Mutation:
                return jU.data.adds.forEach((jU => {
                  this.replaceIds(jU, UU, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(jU.node, UU);
                  const eU = this.crossOriginIframeRootIdMap.get(UU);
                  eU && this.patchRootIdOnNode(jU.node, eU)
                })), jU.data.removes.forEach((jU => {
                  this.replaceIds(jU, UU, ["parentId", "id"])
                })), jU.data.attributes.forEach((jU => {
                  this.replaceIds(jU, UU, ["id"])
                })), jU.data.texts.forEach((jU => {
                  this.replaceIds(jU, UU, ["id"])
                })), jU;
              case rp.Drag:
              case rp.TouchMove:
              case rp.MouseMove:
                return jU.data.positions.forEach((jU => {
                  this.replaceIds(jU, UU, ["id"])
                })), jU;
              case rp.ViewportResize:
                return !1;
              case rp.MediaInteraction:
              case rp.MouseInteraction:
              case rp.Scroll:
              case rp.CanvasMutation:
              case rp.Input:
                return this.replaceIds(jU.data, UU, ["id"]), jU;
              case rp.StyleSheetRule:
              case rp.StyleDeclaration:
                return this.replaceIds(jU.data, UU, ["id"]), this.replaceStyleIds(jU.data, UU, ["styleId"]), jU;
              case rp.Font:
                return jU;
              case rp.Selection:
                return jU.data.pA.forEach((jU => {
                  this.replaceIds(jU, UU, ["start", "end"])
                })), jU;
              case rp.AdoptedStyleSheet:
                return this.replaceIds(jU.data, UU, ["id"]), this.replaceStyleIds(jU.data, UU, ["styleIds"]), null == (eU = jU.data.styles) || eU.forEach((jU => {
                  this.replaceStyleIds(jU, UU, ["styleId"])
                })), jU
            }
        }
        return !1
      }
      replace(UU, jU, eU, nU) {
        for (const FU of nU)(Array.isArray(jU[FU]) || "number" === typeof jU[FU]) && (Array.isArray(jU[FU]) ? jU[FU] = UU.getIds(eU, jU[FU]) : jU[FU] = UU.getId(eU, jU[FU]));
        return jU
      }
      replaceIds(UU, jU, eU) {
        return this.replace(this.crossOriginIframeMirror, UU, jU, eU)
      }
      replaceStyleIds(UU, jU, eU) {
        return this.replace(this.crossOriginIframeStyleMirror, UU, jU, eU)
      }
      replaceIdOnNode(UU, jU) {
        this.replaceIds(UU, jU, ["id", "rootId"]), "childNodes" in UU && UU.childNodes.forEach((UU => {
          this.replaceIdOnNode(UU, jU)
        }))
      }
      patchRootIdOnNode(UU, jU) {
        UU.type === yp.Document || UU.rootId || (UU.rootId = jU), "childNodes" in UU && UU.childNodes.forEach((UU => {
          this.patchRootIdOnNode(UU, jU)
        }))
      }
    }
    class wK {
      constructor(UU) {
        OU(this, "shadowDoms", new WeakSet), OU(this, "mutationCb"), OU(this, "scrollCb"), OU(this, "bypassOptions"), OU(this, "mirror"), OU(this, "restoreHandlers", []), this.mutationCb = UU.mutationCb, this.scrollCb = UU.scrollCb, this.bypassOptions = UU.bypassOptions, this.mirror = UU.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(UU, jU) {
        if (!RU(UU)) return;
        if (this.shadowDoms.has(UU)) return;
        this.shadowDoms.add(UU);
        const [eU] = xp({
          ...this.bypassOptions,
          doc: jU,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, UU);
        this.restoreHandlers.push((() => eU.disconnect())), this.restoreHandlers.push(Pp({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: UU,
          mirror: this.mirror
        })), setTimeout((() => {
          UU.adoptedStyleSheets && UU.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(UU.adoptedStyleSheets, this.mirror.getId(Up.host(UU))), this.restoreHandlers.push(nK({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, UU))
        }), 0)
      }
      observeAttachShadow(UU) {
        UU.contentWindow && UU.contentDocument && this.patchAttachShadow(UU.contentWindow.Element, UU.contentDocument)
      }
      patchAttachShadow(UU, jU) {
        const eU = this;
        this.restoreHandlers.push(dO(UU.prototype, "attachShadow", (function(UU) {
          return function(nU) {
            const FU = UU.call(this, nU),
              OU = Up.shadowRoot(this);
            return OU && Bp(this) && eU.addShadowRoot(OU, jU), FU
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((UU => {
          try {
            UU()
          } catch (jU) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var qK = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", uK = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), AK = 0; AK < 64; AK++) uK[qK.charCodeAt(AK)] = AK;
    const lK = new Map;
    const JK = (UU, jU, eU) => {
      if (!UU || !zK(UU, jU) && "object" !== typeof UU) return;
      const nU = function(UU, jU) {
        let eU = lK.get(UU);
        return eU || (eU = new Map, lK.set(UU, eU)), eU.has(jU) || eU.set(jU, []), eU.get(jU)
      }(eU, UU.constructor.name);
      let FU = nU.indexOf(UU);
      return -1 === FU && (FU = nU.length, nU.push(UU)), FU
    };

    function WK(UU, jU, eU) {
      if (UU instanceof Array) return UU.map((UU => WK(UU, jU, eU)));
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
            var jU, eU = new Uint8Array(UU),
              nU = eU.length,
              FU = "";
            for (jU = 0; jU < nU; jU += 3) FU += qK[eU[jU] >> 2], FU += qK[(3 & eU[jU]) << 4 | eU[jU + 1] >> 4], FU += qK[(15 & eU[jU + 1]) << 2 | eU[jU + 2] >> 6], FU += qK[63 & eU[jU + 2]];
            return nU % 3 === 2 ? FU = FU.substring(0, FU.length - 1) + "=" : nU % 3 === 1 && (FU = FU.substring(0, FU.length - 2) + "=="), FU
          }(UU)
        }
      }
      if (UU instanceof DataView) {
        return {
          rr_type: UU.constructor.name,
          args: [WK(UU.buffer, jU, eU), UU.byteOffset, UU.byteLength]
        }
      }
      if (UU instanceof HTMLImageElement) {
        const jU = UU.constructor.name,
          {
            src: eU
          } = UU;
        return {
          rr_type: jU,
          src: eU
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
          args: [WK(UU.data, jU, eU), UU.width, UU.height]
        }
      }
      if (zK(UU, jU) || "object" === typeof UU) {
        return {
          rr_type: UU.constructor.name,
          index: JK(UU, jU, eU)
        }
      }
      return UU
    }
    const aK = (UU, jU, eU) => UU.map((UU => WK(UU, jU, eU))),
      zK = (UU, jU) => {
        const eU = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((UU => "function" === typeof jU[UU]));
        return Boolean(eU.find((eU => UU instanceof jU[eU])))
      };

    function fK(UU, jU, eU, nU) {
      const FU = [];
      try {
        const OU = dO(UU.HTMLCanvasElement.prototype, "getContext", (function(UU) {
          return function(FU) {
            for (var OU = arguments.length, pU = new Array(OU > 1 ? OU - 1 : 0), KU = 1; KU < OU; KU++) pU[KU - 1] = arguments[KU];
            if (!qp(this, jU, eU, !0)) {
              const UU = function(UU) {
                return "experimental-webgl" === UU ? "webgl" : UU
              }(FU);
              if ("__context" in this || (this.__context = UU), nU && ["webgl", "webgl2"].includes(UU))
                if (pU[0] && "object" === typeof pU[0]) {
                  const UU = pU[0];
                  UU.preserveDrawingBuffer || (UU.preserveDrawingBuffer = !0)
                } else pU.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return UU.apply(this, [FU, ...pU])
          }
        }));
        FU.push(OU)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        FU.forEach((UU => UU()))
      }
    }

    function tK(UU, jU, eU, nU, FU, OU) {
      const pU = [],
        KU = Object.getOwnPropertyNames(UU);
      for (const TU of KU)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(TU)) try {
          if ("function" !== typeof UU[TU]) continue;
          const KU = dO(UU, TU, (function(UU) {
            return function() {
              for (var pU = arguments.length, KU = new Array(pU), wU = 0; wU < pU; wU++) KU[wU] = arguments[wU];
              const qU = UU.apply(this, KU);
              if (JK(qU, OU, this), "tagName" in this.canvas && !qp(this.canvas, nU, FU, !0)) {
                const UU = aK(KU, OU, this),
                  nU = {
                    type: jU,
                    property: TU,
                    args: UU
                  };
                eU(this.canvas, nU)
              }
              return qU
            }
          }));
          pU.push(KU)
        } catch {
          const nU = Op(UU, TU, {
            set(UU) {
              eU(this.canvas, {
                type: jU,
                property: TU,
                args: [UU],
                setter: !0
              })
            }
          });
          pU.push(nU)
        }
      return pU
    }
    const HK = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      DK = "undefined" !== typeof self && self.Blob && new Blob([HK], {
        type: "text/javascript;charset=utf-8"
      });

    function RK(UU) {
      let jU;
      try {
        if (jU = DK && (self.URL || self.webkitURL).createObjectURL(DK), !jU) throw "";
        const eU = new Worker(jU, {
          name: null == UU ? void 0 : UU.name
        });
        return eU.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(jU)
        })), eU
      } catch (eU) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(HK), {
          name: null == UU ? void 0 : UU.name
        })
      } finally {
        jU && (self.URL || self.webkitURL).revokeObjectURL(jU)
      }
    }
    class LK {
      constructor(UU) {
        OU(this, "pendingCanvasMutations", new Map), OU(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), OU(this, "mirror"), OU(this, "mutationCb"), OU(this, "resetObservers"), OU(this, "frozen", !1), OU(this, "locked", !1), OU(this, "processMutation", ((UU, jU) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(UU) || this.pendingCanvasMutations.set(UU, []), this.pendingCanvasMutations.get(UU).push(jU)
        }));
        const {
          sampling: jU = "all",
          win: eU,
          blockClass: nU,
          blockSelector: FU,
          recordCanvas: pU,
          dataURLOptions: KU
        } = UU;
        this.mutationCb = UU.mutationCb, this.mirror = UU.mirror, pU && "all" === jU && this.initCanvasMutationObserver(eU, nU, FU), pU && "number" === typeof jU && this.initCanvasFPSObserver(jU, eU, nU, FU, {
          dataURLOptions: KU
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
      initCanvasFPSObserver(UU, jU, eU, nU, FU) {
        const OU = fK(jU, eU, nU, !0),
          pU = new Map,
          KU = new RK;
        KU.onmessage = UU => {
          const {
            id: jU
          } = UU.data;
          if (pU.set(jU, !1), !("base64" in UU.data)) return;
          const {
            base64: eU,
            type: nU,
            width: FU,
            height: OU
          } = UU.data;
          this.mutationCb({
            id: jU,
            type: Gp["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, FU, OU]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: eU
                  }],
                  type: nU
                }]
              }, 0, 0]
            }]
          })
        };
        const TU = 1e3 / UU;
        let wU, qU = 0;
        const uU = UU => {
          qU && UU - qU < TU || (qU = UU, (() => {
            const UU = [];
            return jU.document.querySelectorAll("canvas").forEach((jU => {
              qp(jU, eU, nU, !0) || UU.push(jU)
            })), UU
          })().forEach((async UU => {
            var jU;
            const eU = this.mirror.getId(UU);
            if (pU.get(eU)) return;
            if (0 === UU.width || 0 === UU.height) return;
            if (pU.set(eU, !0), ["webgl", "webgl2"].includes(UU.__context)) {
              const eU = UU.getContext(UU.__context);
              !1 === (null == (jU = null == eU ? void 0 : eU.getContextAttributes()) ? void 0 : jU.preserveDrawingBuffer) && eU.clear(eU.COLOR_BUFFER_BIT)
            }
            const nU = await createImageBitmap(UU);
            KU.postMessage({
              id: eU,
              bitmap: nU,
              width: UU.width,
              height: UU.height,
              dataURLOptions: FU.dataURLOptions
            }, [nU])
          }))), wU = requestAnimationFrame(uU)
        };
        wU = requestAnimationFrame(uU), this.resetObservers = () => {
          OU(), cancelAnimationFrame(wU)
        }
      }
      initCanvasMutationObserver(UU, jU, eU) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const nU = fK(UU, jU, eU, !1),
          FU = function(UU, jU, eU, nU) {
            const FU = [],
              OU = Object.getOwnPropertyNames(jU.CanvasRenderingContext2D.prototype);
            for (const pU of OU) try {
              if ("function" !== typeof jU.CanvasRenderingContext2D.prototype[pU]) continue;
              const OU = dO(jU.CanvasRenderingContext2D.prototype, pU, (function(FU) {
                return function() {
                  for (var OU = arguments.length, KU = new Array(OU), TU = 0; TU < OU; TU++) KU[TU] = arguments[TU];
                  return qp(this.canvas, eU, nU, !0) || setTimeout((() => {
                    const eU = aK(KU, jU, this);
                    UU(this.canvas, {
                      type: Gp["2D"],
                      property: pU,
                      args: eU
                    })
                  }), 0), FU.apply(this, KU)
                }
              }));
              FU.push(OU)
            } catch {
              const eU = Op(jU.CanvasRenderingContext2D.prototype, pU, {
                set(jU) {
                  UU(this.canvas, {
                    type: Gp["2D"],
                    property: pU,
                    args: [jU],
                    setter: !0
                  })
                }
              });
              FU.push(eU)
            }
            return () => {
              FU.forEach((UU => UU()))
            }
          }(this.processMutation.bind(this), UU, jU, eU),
          OU = function(UU, jU, eU, nU) {
            const FU = [];
            return "undefined" !== typeof jU.WebGLRenderingContext && FU.push(...tK(jU.WebGLRenderingContext.prototype, Gp.WebGL, UU, eU, nU, jU)), "undefined" !== typeof jU.WebGL2RenderingContext && FU.push(...tK(jU.WebGL2RenderingContext.prototype, Gp.WebGL2, UU, eU, nU, jU)), () => {
              FU.forEach((UU => UU()))
            }
          }(this.processMutation.bind(this), UU, jU, eU);
        this.resetObservers = () => {
          nU(), FU(), OU()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const UU = jU => {
          this.rafStamps.latestId = jU, requestAnimationFrame(UU)
        };
        requestAnimationFrame(UU)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((UU, jU) => {
          const eU = this.mirror.getId(jU);
          this.flushPendingCanvasMutationFor(jU, eU)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(UU, jU) {
        if (this.frozen || this.locked) return;
        const eU = this.pendingCanvasMutations.get(UU);
        if (!eU || -1 === jU) return;
        const nU = eU.map((UU => {
            const {
              type: jU,
              ...eU
            } = UU;
            return eU
          })),
          {
            type: FU
          } = eU[0];
        this.mutationCb({
          id: jU,
          type: FU,
          commands: nU
        }), this.pendingCanvasMutations.delete(UU)
      }
    }
    class SK {
      constructor(UU) {
        OU(this, "trackedLinkElements", new WeakSet), OU(this, "mutationCb"), OU(this, "adoptedStyleSheetCb"), OU(this, "styleMirror", new Np), this.mutationCb = UU.mutationCb, this.adoptedStyleSheetCb = UU.adoptedStyleSheetCb
      }
      attachLinkElement(UU, jU) {
        "_cssText" in jU.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: jU.id,
            attributes: jU.attributes
          }]
        }), this.trackLinkElement(UU)
      }
      trackLinkElement(UU) {
        this.trackedLinkElements.has(UU) || (this.trackedLinkElements.add(UU), this.trackStylesheetInLinkElement(UU))
      }
      adoptStyleSheets(UU, jU) {
        if (0 === UU.length) return;
        const eU = {
            id: jU,
            styleIds: []
          },
          nU = [];
        for (const FU of UU) {
          let UU;
          this.styleMirror.has(FU) ? UU = this.styleMirror.getId(FU) : (UU = this.styleMirror.add(FU), nU.push({
            styleId: UU,
            rules: Array.from(FU.rules || CSSRule, ((UU, jU) => ({
              rule: SU(UU, FU.href),
              index: jU
            })))
          })), eU.styleIds.push(UU)
        }
        nU.length > 0 && (eU.styles = nU), this.adoptedStyleSheetCb(eU)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(UU) {}
    }
    class cK {
      constructor() {
        OU(this, "nodeMap", new WeakMap), OU(this, "active", !1)
      }
      inOtherBuffer(UU, jU) {
        const eU = this.nodeMap.get(UU);
        return eU && Array.from(eU).some((UU => UU !== jU))
      }
      add(UU, jU) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(UU, (this.nodeMap.get(UU) || new Set).add(jU))
      }
      destroy() {}
    }
    let NK, XK, oK, EK = !1;
    try {
      if (2 !== Array.from([1], (UU => 2 * UU))[0]) {
        const UU = document.createElement("iframe");
        document.body.appendChild(UU), Array.from = (null == (nU = UU.contentWindow) ? void 0 : nU.Array.from) || Array.from, document.body.removeChild(UU)
      }
    } catch (WT) {
      console.debug("Unable to override Array.from", WT)
    }
    const BK = NU();

    function ZK() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: jU,
        checkoutEveryNms: eU,
        checkoutEveryNth: nU,
        blockClass: FU = "rr-block",
        blockSelector: OU = null,
        ignoreClass: pU = "rr-ignore",
        ignoreSelector: KU = null,
        maskTextClass: TU = "rr-mask",
        maskTextSelector: wU = null,
        inlineStylesheet: qU = !0,
        maskAllInputs: uU,
        maskInputOptions: AU,
        slimDOMOptions: lU,
        maskInputFn: JU,
        maskTextFn: WU,
        hooks: aU,
        packFn: zU,
        sampling: fU = {},
        dataURLOptions: tU = {},
        mousemoveWait: HU,
        recordDOM: DU = !0,
        recordCanvas: RU = !1,
        recordCrossOriginIframes: LU = !1,
        recordAfter: SU = ("DOMContentLoaded" === UU.recordAfter ? UU.recordAfter : "load"),
        userTriggeredOnInput: NU = !1,
        collectFonts: XU = !1,
        inlineImages: oU = !1,
        plugins: EU,
        keepIframeSrcFn: BU = () => !1,
        ignoreCSSAttributes: ZU = new Set([]),
        errorHandler: rU
      } = UU;
      kp = rU;
      const YU = !LU || window.parent === window;
      let IU = !1;
      if (!YU) try {
        window.parent.document && (IU = !1)
      } catch (MU) {
        IU = !0
      }
      if (YU && !jU) throw new Error("emit function is required");
      if (!YU && !IU) return () => {};
      void 0 !== HU && void 0 === fU.mousemove && (fU.mousemove = HU), BK.reset();
      const GU = !0 === uU ? {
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
        } : void 0 !== AU ? AU : {
          password: !0
        },
        hU = Kj(lU);
      let VU;
      ap();
      let yU = 0;
      const iU = UU => {
        for (const jU of EU || []) jU.eventProcessor && (UU = jU.eventProcessor(UU));
        return zU && !IU && (UU = zU(UU)), UU
      };
      NK = (UU, FU) => {
        var OU;
        const pU = UU;
        if (pU.timestamp = PO(), !(null == (OU = bp[0]) ? void 0 : OU.isFrozen()) || pU.type === Zp.FullSnapshot || pU.type === Zp.IncrementalSnapshot && pU.data.source === rp.Mutation || bp.forEach((UU => UU.unfreeze())), YU) null == jU || jU(iU(pU), FU);
        else if (IU) {
          const UU = {
            type: "rrweb",
            event: iU(pU),
            origin: window.location.origin,
            isCheckout: FU
          };
          window.parent.postMessage(UU, "*")
        }
        if (pU.type === Zp.FullSnapshot) VU = pU, yU = 0;
        else if (pU.type === Zp.IncrementalSnapshot) {
          if (pU.data.source === rp.Mutation && pU.data.isAttachIframe) return;
          yU++;
          const UU = nU && yU >= nU,
            jU = eU && pU.timestamp - VU.timestamp > eU;
          (UU || jU) && XK(!0)
        }
      };
      const gU = UU => {
          NK({
            type: Zp.IncrementalSnapshot,
            data: {
              source: rp.Mutation,
              ...UU
            }
          })
        },
        QU = UU => NK({
          type: Zp.IncrementalSnapshot,
          data: {
            source: rp.Scroll,
            ...UU
          }
        }),
        CU = UU => NK({
          type: Zp.IncrementalSnapshot,
          data: {
            source: rp.CanvasMutation,
            ...UU
          }
        }),
        mU = new SK({
          mutationCb: gU,
          adoptedStyleSheetCb: UU => NK({
            type: Zp.IncrementalSnapshot,
            data: {
              source: rp.AdoptedStyleSheet,
              ...UU
            }
          })
        }),
        kU = new TK({
          mirror: BK,
          mutationCb: gU,
          stylesheetManager: mU,
          recordCrossOriginIframes: LU,
          wrappedEmit: NK
        });
      for (const cU of EU || []) cU.getMirror && cU.getMirror({
        nodeMirror: BK,
        crossOriginIframeMirror: kU.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: kU.crossOriginIframeStyleMirror
      });
      const sU = new cK;
      oK = new LK({
        recordCanvas: RU,
        mutationCb: CU,
        win: window,
        blockClass: FU,
        blockSelector: OU,
        mirror: BK,
        sampling: fU.canvas,
        dataURLOptions: tU
      });
      const bU = new wK({
        mutationCb: gU,
        scrollCb: QU,
        bypassOptions: {
          blockClass: FU,
          blockSelector: OU,
          maskTextClass: TU,
          maskTextSelector: wU,
          inlineStylesheet: qU,
          maskInputOptions: GU,
          dataURLOptions: tU,
          maskTextFn: WU,
          maskInputFn: JU,
          recordCanvas: RU,
          inlineImages: oU,
          sampling: fU,
          slimDOMOptions: hU,
          iframeManager: kU,
          stylesheetManager: mU,
          canvasManager: oK,
          keepIframeSrcFn: BU,
          processedNodeManager: sU
        },
        mirror: BK
      });
      XK = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!DU) return;
        NK({
          type: Zp.Meta,
          data: {
            href: window.location.href,
            width: Tp(),
            height: Kp()
          }
        }, UU), mU.reset(), bU.init(), bp.forEach((UU => UU.lock()));
        const jU = function(UU, jU) {
          const {
            mirror: eU = new cU,
            blockClass: nU = "rr-block",
            blockSelector: FU = null,
            maskTextClass: OU = "rr-mask",
            maskTextSelector: pU = null,
            inlineStylesheet: KU = !0,
            inlineImages: TU = !1,
            recordCanvas: wU = !1,
            maskAllInputs: qU = !1,
            maskTextFn: uU,
            maskInputFn: AU,
            slimDOM: lU = !1,
            dataURLOptions: JU,
            preserveWhiteSpace: WU,
            onSerialize: aU,
            onIframeLoad: zU,
            iframeLoadTimeout: fU,
            onStylesheetLoad: tU,
            stylesheetLoadTimeout: HU,
            keepIframeSrcFn: DU = () => !1
          } = jU;
          return Tj(UU, {
            doc: UU,
            mirror: eU,
            blockClass: nU,
            blockSelector: FU,
            maskTextClass: OU,
            maskTextSelector: pU,
            skipChild: !1,
            inlineStylesheet: KU,
            maskInputOptions: !0 === qU ? {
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
            } : !1 === qU ? {
              password: !0
            } : qU,
            maskTextFn: uU,
            maskInputFn: AU,
            slimDOMOptions: Kj(lU),
            dataURLOptions: JU,
            inlineImages: TU,
            recordCanvas: wU,
            preserveWhiteSpace: WU,
            onSerialize: aU,
            onIframeLoad: zU,
            iframeLoadTimeout: fU,
            onStylesheetLoad: tU,
            stylesheetLoadTimeout: HU,
            keepIframeSrcFn: DU,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: BK,
          blockClass: FU,
          blockSelector: OU,
          maskTextClass: TU,
          maskTextSelector: wU,
          inlineStylesheet: qU,
          maskAllInputs: GU,
          maskTextFn: WU,
          maskInputFn: JU,
          slimDOM: hU,
          dataURLOptions: tU,
          recordCanvas: RU,
          inlineImages: oU,
          onSerialize: UU => {
            tp(UU, BK) && kU.addIframe(UU), Hp(UU, BK) && mU.trackLinkElement(UU), Rp(UU) && bU.addShadowRoot(Up.shadowRoot(UU), document)
          },
          onIframeLoad: (UU, jU) => {
            kU.attachIframe(UU, jU), bU.observeAttachShadow(UU)
          },
          onStylesheetLoad: (UU, jU) => {
            mU.attachLinkElement(UU, jU)
          },
          keepIframeSrcFn: BU
        });
        if (!jU) return console.warn("Failed to snapshot the document");
        NK({
          type: Zp.FullSnapshot,
          data: {
            node: jU,
            initialOffset: pp(window)
          }
        }, UU), bp.forEach((UU => UU.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && mU.adoptStyleSheets(document.adoptedStyleSheets, BK.getId(document))
      };
      try {
        const UU = [],
          jU = UU => {
            var jU;
            return sp(FK)({
              mutationCb: gU,
              mousemoveCb: (UU, jU) => NK({
                type: Zp.IncrementalSnapshot,
                data: {
                  source: jU,
                  positions: UU
                }
              }),
              mouseInteractionCb: UU => NK({
                type: Zp.IncrementalSnapshot,
                data: {
                  source: rp.MouseInteraction,
                  ...UU
                }
              }),
              scrollCb: QU,
              viewportResizeCb: UU => NK({
                type: Zp.IncrementalSnapshot,
                data: {
                  source: rp.ViewportResize,
                  ...UU
                }
              }),
              inputCb: UU => NK({
                type: Zp.IncrementalSnapshot,
                data: {
                  source: rp.Input,
                  ...UU
                }
              }),
              mediaInteractionCb: UU => NK({
                type: Zp.IncrementalSnapshot,
                data: {
                  source: rp.MediaInteraction,
                  ...UU
                }
              }),
              styleSheetRuleCb: UU => NK({
                type: Zp.IncrementalSnapshot,
                data: {
                  source: rp.StyleSheetRule,
                  ...UU
                }
              }),
              styleDeclarationCb: UU => NK({
                type: Zp.IncrementalSnapshot,
                data: {
                  source: rp.StyleDeclaration,
                  ...UU
                }
              }),
              canvasMutationCb: CU,
              fontCb: UU => NK({
                type: Zp.IncrementalSnapshot,
                data: {
                  source: rp.Font,
                  ...UU
                }
              }),
              selectionCb: UU => {
                NK({
                  type: Zp.IncrementalSnapshot,
                  data: {
                    source: rp.Selection,
                    ...UU
                  }
                })
              },
              customElementCb: UU => {
                NK({
                  type: Zp.IncrementalSnapshot,
                  data: {
                    source: rp.CustomElement,
                    ...UU
                  }
                })
              },
              blockClass: FU,
              ignoreClass: pU,
              ignoreSelector: KU,
              maskTextClass: TU,
              maskTextSelector: wU,
              maskInputOptions: GU,
              inlineStylesheet: qU,
              sampling: fU,
              recordDOM: DU,
              recordCanvas: RU,
              inlineImages: oU,
              userTriggeredOnInput: NU,
              collectFonts: XU,
              doc: UU,
              maskInputFn: JU,
              maskTextFn: WU,
              keepIframeSrcFn: BU,
              blockSelector: OU,
              slimDOMOptions: hU,
              dataURLOptions: tU,
              mirror: BK,
              iframeManager: kU,
              stylesheetManager: mU,
              shadowDomManager: bU,
              processedNodeManager: sU,
              canvasManager: oK,
              ignoreCSSAttributes: ZU,
              plugins: (null == (jU = null == EU ? void 0 : EU.filter((UU => UU.observer))) ? void 0 : jU.map((UU => ({
                observer: UU.observer,
                options: UU.options,
                callback: jU => NK({
                  type: Zp.Plugin,
                  data: {
                    plugin: UU.name,
                    payload: jU
                  }
                })
              })))) || []
            }, aU)
          };
        kU.addLoadListener((eU => {
          try {
            UU.push(jU(eU.contentDocument))
          } catch (nU) {
            console.warn(nU)
          }
        }));
        const eU = () => {
          XK(), UU.push(jU(document)), EK = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? eU() : (UU.push(jp("DOMContentLoaded", (() => {
          NK({
            type: Zp.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === SU && eU()
        }))), UU.push(jp("load", (() => {
          NK({
            type: Zp.Load,
            data: {}
          }), "load" === SU && eU()
        }), window))), () => {
          UU.forEach((UU => {
            try {
              UU()
            } catch (jU) {
              String(jU).toLowerCase().includes("cross-origin") || console.warn(jU)
            }
          })), sU.destroy(), EK = !1, kp = void 0
        }
      } catch (xU) {
        console.warn(xU)
      }
    }

    function rK() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in jU.documentElement.style && !0 !== UU.__forceSmoothScrollPolyfill__) return;
      const eU = UU.HTMLElement || UU.Element,
        nU = {
          scroll: UU.scroll || UU.scrollTo,
          scrollBy: UU.scrollBy,
          elementScroll: eU.prototype.scroll || KU,
          scrollIntoView: eU.prototype.scrollIntoView
        },
        FU = UU.performance && UU.performance.now ? UU.performance.now.bind(UU.performance) : Date.now;
      const OU = (pU = UU.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(pU) ? 1 : 0);
      var pU;

      function KU(UU, jU) {
        this.scrollLeft = UU, this.scrollTop = jU
      }

      function TU(UU) {
        if (null === UU || "object" !== typeof UU || void 0 === UU.behavior || "auto" === UU.behavior || "instant" === UU.behavior) return !0;
        if ("object" === typeof UU && "smooth" === UU.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + UU.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function wU(UU, jU) {
        return "Y" === jU ? UU.clientHeight + OU < UU.scrollHeight : "X" === jU ? UU.clientWidth + OU < UU.scrollWidth : void 0
      }

      function qU(jU, eU) {
        const nU = UU.getComputedStyle(jU, null)["overflow" + eU];
        return "auto" === nU || "scroll" === nU
      }

      function uU(UU) {
        const jU = wU(UU, "Y") && qU(UU, "Y"),
          eU = wU(UU, "X") && qU(UU, "X");
        return jU || eU
      }

      function AU(jU) {
        let eU, nU, OU, pU = (FU() - jU.startTime) / 468;
        var KU;
        pU = pU > 1 ? 1 : pU, KU = pU, eU = .5 * (1 - Math.cos(Math.PI * KU)), nU = jU.startX + (jU.x - jU.startX) * eU, OU = jU.startY + (jU.y - jU.startY) * eU, jU.method.call(jU.scrollable, nU, OU), nU === jU.x && OU === jU.y || UU.requestAnimationFrame(AU.bind(UU, jU))
      }

      function lU(eU, OU, pU) {
        let TU, wU, qU, uU;
        const lU = FU();
        eU === jU.body ? (TU = UU, wU = UU.scrollX || UU.pageXOffset, qU = UU.scrollY || UU.pageYOffset, uU = nU.scroll) : (TU = eU, wU = eU.scrollLeft, qU = eU.scrollTop, uU = KU), AU({
          scrollable: TU,
          method: uU,
          startTime: lU,
          startX: wU,
          startY: qU,
          x: OU,
          y: pU
        })
      }
      UU.scroll = UU.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== TU(arguments[0]) ? lU.call(UU, jU.body, void 0 !== arguments[0].left ? ~~arguments[0].left : UU.scrollX || UU.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : UU.scrollY || UU.pageYOffset) : nU.scroll.call(UU, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : UU.scrollX || UU.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : UU.scrollY || UU.pageYOffset))
      }, UU.scrollBy = function() {
        void 0 !== arguments[0] && (TU(arguments[0]) ? nU.scrollBy.call(UU, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : lU.call(UU, jU.body, ~~arguments[0].left + (UU.scrollX || UU.pageXOffset), ~~arguments[0].top + (UU.scrollY || UU.pageYOffset)))
      }, eU.prototype.scroll = eU.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === TU(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void nU.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const UU = arguments[0].left,
          jU = arguments[0].top;
        lU.call(this, this, "undefined" === typeof UU ? this.scrollLeft : ~~UU, "undefined" === typeof jU ? this.scrollTop : ~~jU)
      }, eU.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== TU(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : nU.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, eU.prototype.scrollIntoView = function() {
        if (!0 === TU(arguments[0])) return void nU.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const eU = function(UU) {
            for (; UU !== jU.body && !1 === uU(UU);) UU = UU.parentNode || UU.host;
            return UU
          }(this),
          FU = eU.getBoundingClientRect(),
          OU = this.getBoundingClientRect();
        eU !== jU.body ? (lU.call(this, eU, eU.scrollLeft + OU.left - FU.left, eU.scrollTop + OU.top - FU.top), "fixed" !== UU.getComputedStyle(eU).position && UU.scrollBy({
          left: FU.left,
          top: FU.top,
          behavior: "smooth"
        })) : UU.scrollBy({
          left: OU.left,
          top: OU.top,
          behavior: "smooth"
        })
      }
    }
    ZK.addCustomEvent = (UU, jU) => {
      if (!EK) throw new Error("please add custom event after start recording");
      NK({
        type: Zp.Custom,
        data: {
          tag: UU,
          payload: jU
        }
      })
    }, ZK.freezePage = () => {
      bp.forEach((UU => UU.freeze()))
    }, ZK.takeFullSnapshot = UU => {
      if (!EK) throw new Error("please take full snapshot after start recording");
      XK(UU)
    }, ZK.mirror = BK;
    class YK {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          jU = arguments.length > 1 ? arguments[1] : void 0;
        OU(this, "timeOffset", 0), OU(this, "speed"), OU(this, "actions"), OU(this, "raf", null), OU(this, "lastTimestamp"), this.actions = UU, this.speed = jU.speed
      }
      addAction(UU) {
        const jU = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= UU.delay) this.actions.push(UU);
        else {
          const jU = this.findActionIndex(UU);
          this.actions.splice(jU, 0, UU)
        }
        jU && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let jU = 0,
          eU = this.actions.length - 1;
        for (; jU <= eU;) {
          const nU = Math.floor((jU + eU) / 2);
          if (this.actions[nU].delay < UU.delay) jU = nU + 1;
          else {
            if (!(this.actions[nU].delay > UU.delay)) return nU + 1;
            eU = nU - 1
          }
        }
        return jU
      }
    }

    function IK(UU, jU) {
      if (UU.type === Zp.IncrementalSnapshot && UU.data.source === rp.MouseMove && UU.data.positions && UU.data.positions.length) {
        const eU = UU.data.positions[0].timeOffset,
          nU = UU.timestamp + eU;
        return UU.delay = nU - jU, nU - jU
      }
      return UU.delay = UU.timestamp - jU, UU.delay
    }

    function GK(UU, jU) {
      var eU = "function" == typeof Symbol && UU[Symbol.iterator];
      if (!eU) return UU;
      var nU, FU, OU = eU.call(UU),
        pU = [];
      try {
        for (;
          (void 0 === jU || jU-- > 0) && !(nU = OU.next()).done;) pU.push(nU.value)
      } catch (KU) {
        FU = {
          error: KU
        }
      } finally {
        try {
          nU && !nU.done && (eU = OU.return) && eU.call(OU)
        } finally {
          if (FU) throw FU.error
        }
      }
      return pU
    }
    var hK, VK;
    (VK = hK || (hK = {}))[VK.NotStarted = 0] = "NotStarted", VK[VK.Running = 1] = "Running", VK[VK.Stopped = 2] = "Stopped";
    var yK = {
      type: "xstate.init"
    };

    function iK(UU) {
      return void 0 === UU ? [] : [].concat(UU)
    }

    function gK(UU) {
      return {
        type: "xstate.assign",
        assignment: UU
      }
    }

    function QK(UU, jU) {
      return "string" == typeof(UU = "string" == typeof UU && jU && jU[UU] ? jU[UU] : UU) ? {
        type: UU
      } : "function" == typeof UU ? {
        type: UU.name,
        exec: UU
      } : UU
    }

    function CK(UU) {
      return function(jU) {
        return UU === jU
      }
    }

    function mK(UU) {
      return "string" == typeof UU ? {
        type: UU
      } : UU
    }

    function kK(UU, jU) {
      return {
        value: UU,
        context: jU,
        actions: [],
        changed: !1,
        matches: CK(UU)
      }
    }

    function sK(UU, jU, eU) {
      var nU = jU,
        FU = !1;
      return [UU.filter((function(UU) {
        if ("xstate.assign" === UU.type) {
          FU = !0;
          var jU = Object.assign({}, nU);
          return "function" == typeof UU.assignment ? jU = UU.assignment(nU, eU) : Object.keys(UU.assignment).forEach((function(FU) {
            jU[FU] = "function" == typeof UU.assignment[FU] ? UU.assignment[FU](nU, eU) : UU.assignment[FU]
          })), nU = jU, !1
        }
        return !0
      })), nU, FU]
    }

    function bK(UU, jU) {
      void 0 === jU && (jU = {});
      var eU = GK(sK(iK(UU.states[UU.initial].entry).map((function(UU) {
          return QK(UU, jU.actions)
        })), UU.context, yK), 2),
        nU = eU[0],
        FU = eU[1],
        OU = {
          config: UU,
          _options: jU,
          initialState: {
            value: UU.initial,
            actions: nU,
            context: FU,
            matches: CK(UU.initial)
          },
          transition: function(jU, eU) {
            var nU, FU, pU = "string" == typeof jU ? {
                value: jU,
                context: UU.context
              } : jU,
              KU = pU.value,
              TU = pU.context,
              wU = mK(eU),
              qU = UU.states[KU];
            if (qU.on) {
              var uU = iK(qU.on[wU.type]);
              try {
                for (var AU = function(UU) {
                    var jU = "function" == typeof Symbol && Symbol.iterator,
                      eU = jU && UU[jU],
                      nU = 0;
                    if (eU) return eU.call(UU);
                    if (UU && "number" == typeof UU.length) return {
                      next: function() {
                        return UU && nU >= UU.length && (UU = void 0), {
                          value: UU && UU[nU++],
                          done: !UU
                        }
                      }
                    };
                    throw new TypeError(jU ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(uU), lU = AU.next(); !lU.done; lU = AU.next()) {
                  var JU = lU.value;
                  if (void 0 === JU) return kK(KU, TU);
                  var WU = "string" == typeof JU ? {
                      target: JU
                    } : JU,
                    aU = WU.target,
                    zU = WU.actions,
                    fU = void 0 === zU ? [] : zU,
                    tU = WU.cond,
                    HU = void 0 === tU ? function() {
                      return !0
                    } : tU,
                    DU = void 0 === aU,
                    RU = null != aU ? aU : KU,
                    LU = UU.states[RU];
                  if (HU(TU, wU)) {
                    var SU = GK(sK((DU ? iK(fU) : [].concat(qU.exit, fU, LU.entry).filter((function(UU) {
                        return UU
                      }))).map((function(UU) {
                        return QK(UU, OU._options.actions)
                      })), TU, wU), 3),
                      cU = SU[0],
                      NU = SU[1],
                      XU = SU[2],
                      oU = null != aU ? aU : KU;
                    return {
                      value: oU,
                      context: NU,
                      actions: cU,
                      changed: aU !== KU || cU.length > 0 || XU,
                      matches: CK(oU)
                    }
                  }
                }
              } catch (VK) {
                nU = {
                  error: VK
                }
              } finally {
                try {
                  lU && !lU.done && (FU = AU.return) && FU.call(AU)
                } finally {
                  if (nU) throw nU.error
                }
              }
            }
            return kK(KU, TU)
          }
        };
      return OU
    }
    var MK = function(UU, jU) {
      return UU.actions.forEach((function(eU) {
        var nU = eU.exec;
        return nU && nU(UU.context, jU)
      }))
    };

    function xK(UU) {
      var jU = UU.initialState,
        eU = hK.NotStarted,
        nU = new Set,
        FU = {
          _machine: UU,
          send: function(FU) {
            eU === hK.Running && (jU = UU.transition(jU, FU), MK(jU, mK(FU)), nU.forEach((function(UU) {
              return UU(jU)
            })))
          },
          subscribe: function(UU) {
            return nU.add(UU), UU(jU), {
              unsubscribe: function() {
                return nU.delete(UU)
              }
            }
          },
          start: function(nU) {
            if (nU) {
              var OU = "object" == typeof nU ? nU : {
                context: UU.config.context,
                value: nU
              };
              jU = {
                value: OU.value,
                actions: [],
                context: OU.context,
                matches: CK(OU.value)
              }
            }
            return eU = hK.Running, MK(jU, yK), FU
          },
          stop: function() {
            return eU = hK.Stopped, nU.clear(), FU
          },
          get state() {
            return jU
          },
          get status() {
            return eU
          }
        };
      return FU
    }

    function vK(UU, jU) {
      let {
        getCastFn: eU,
        applyEventsSynchronously: nU,
        emitter: FU
      } = jU;
      return xK(bK({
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
          castEvent: gK({
            lastPlayedEvent: (UU, jU) => "CAST_EVENT" === jU.type ? jU.payload.event : UU.lastPlayedEvent
          }),
          recordTimeOffset: gK(((UU, jU) => {
            let eU = UU.timeOffset;
            return "payload" in jU && "timeOffset" in jU.payload && (eU = jU.payload.timeOffset), {
              ...UU,
              timeOffset: eU,
              baselineTime: UU.events[0].timestamp + eU
            }
          })),
          play(UU) {
            var jU;
            const {
              timer: OU,
              events: pU,
              baselineTime: KU,
              lastPlayedEvent: TU
            } = UU;
            OU.clear();
            for (const eU of pU) IK(eU, KU);
            const wU = function(UU, jU) {
              for (let eU = UU.length - 1; eU >= 0; eU--) {
                const nU = UU[eU];
                if (nU.type === Zp.Meta && nU.timestamp <= jU) return UU.slice(eU)
              }
              return UU
            }(pU, KU);
            let qU = null == TU ? void 0 : TU.timestamp;
            (null == TU ? void 0 : TU.type) === Zp.IncrementalSnapshot && TU.data.source === rp.MouseMove && (qU = TU.timestamp + (null == (jU = TU.data.positions[0]) ? void 0 : jU.timeOffset)), KU < (qU || 0) && FU.emit(Vp.PlayBack);
            const uU = new Array;
            for (const nU of wU)
              if (!(qU && qU < KU && (nU.timestamp <= qU || nU === TU)))
                if (nU.timestamp < KU) uU.push(nU);
                else {
                  const UU = eU(nU, !1);
                  OU.addAction({
                    doAction: () => {
                      UU()
                    },
                    delay: nU.delay
                  })
                } nU(uU), FU.emit(Vp.Flush), OU.start()
          },
          pause(UU) {
            UU.timer.clear()
          },
          resetLastPlayedEvent: gK((UU => ({
            ...UU,
            lastPlayedEvent: null
          }))),
          startLive: gK({
            baselineTime: (UU, jU) => (UU.timer.start(), "TO_LIVE" === jU.type && jU.payload.baselineTime ? jU.payload.baselineTime : Date.now())
          }),
          addEvent: gK(((UU, jU) => {
            const {
              baselineTime: nU,
              timer: FU,
              events: OU
            } = UU;
            if ("ADD_EVENT" === jU.type) {
              const {
                event: UU
              } = jU.payload;
              IK(UU, nU);
              let pU = OU.length - 1;
              if (!OU[pU] || OU[pU].timestamp <= UU.timestamp) OU.push(UU);
              else {
                let jU = -1,
                  eU = 0;
                for (; eU <= pU;) {
                  const jU = Math.floor((eU + pU) / 2);
                  OU[jU].timestamp <= UU.timestamp ? eU = jU + 1 : pU = jU - 1
                } - 1 === jU && (jU = eU), OU.splice(jU, 0, UU)
              }
              const KU = UU.timestamp < nU,
                TU = eU(UU, KU);
              KU ? TU() : FU.isActive() && FU.addAction({
                doAction: () => {
                  TU()
                },
                delay: UU.delay
              })
            }
            return {
              ...UU,
              events: OU
            }
          }))
        }
      }))
    }
    const PK = new Map;

    function dK(UU, jU) {
      let eU = PK.get(UU);
      return eU || (eU = new Map, PK.set(UU, eU)), eU.has(jU) || eU.set(jU, []), eU.get(jU)
    }

    function UT(UU, jU, eU) {
      return async nU => {
        if (nU && "object" === typeof nU && "rr_type" in nU) {
          if (eU && (eU.isUnchanged = !1), "ImageBitmap" === nU.rr_type && "args" in nU) {
            const FU = await UT(UU, jU, eU)(nU.args);
            return await createImageBitmap.apply(null, FU)
          }
          if ("index" in nU) {
            if (eU || null === jU) return nU;
            const {
              rr_type: UU,
              index: FU
            } = nU;
            return dK(jU, UU)[FU]
          }
          if ("args" in nU) {
            const {
              rr_type: FU,
              args: OU
            } = nU;
            return new(0, window[FU])(...await Promise.all(OU.map(UT(UU, jU, eU))))
          }
          if ("base64" in nU) return function(UU) {
            var jU, eU, nU, FU, OU, pU = .75 * UU.length,
              KU = UU.length,
              TU = 0;
            "=" === UU[UU.length - 1] && (pU--, "=" === UU[UU.length - 2] && pU--);
            var wU = new ArrayBuffer(pU),
              qU = new Uint8Array(wU);
            for (jU = 0; jU < KU; jU += 4) eU = uK[UU.charCodeAt(jU)], nU = uK[UU.charCodeAt(jU + 1)], FU = uK[UU.charCodeAt(jU + 2)], OU = uK[UU.charCodeAt(jU + 3)], qU[TU++] = eU << 2 | nU >> 4, qU[TU++] = (15 & nU) << 4 | FU >> 2, qU[TU++] = (3 & FU) << 6 | 63 & OU;
            return wU
          }(nU.base64);
          if ("src" in nU) {
            const jU = UU.get(nU.src);
            if (jU) return jU;
            {
              const jU = new Image;
              return jU.src = nU.src, UU.set(nU.src, jU), jU
            }
          }
          if ("data" in nU && "Blob" === nU.rr_type) {
            const FU = await Promise.all(nU.data.map(UT(UU, jU, eU)));
            return new Blob(FU, {
              type: nU.type
            })
          }
        } else if (Array.isArray(nU)) {
          return await Promise.all(nU.map(UT(UU, jU, eU)))
        }
        return nU
      }
    }
    const jT = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function eT(UU) {
      let {
        mutation: jU,
        target: eU,
        type: nU,
        imageMap: FU,
        errorHandler: OU
      } = UU;
      try {
        const UU = function(UU, jU) {
          try {
            return jU === Gp.WebGL ? UU.getContext("webgl") || UU.getContext("experimental-webgl") : UU.getContext("webgl2")
          } catch (eU) {
            return null
          }
        }(eU, nU);
        if (!UU) return;
        if (jU.setter) return void(UU[jU.property] = jU.args[0]);
        const OU = UU[jU.property],
          pU = await Promise.all(jU.args.map(UT(FU, UU)));
        ! function(UU, jU) {
          if (!(null == jU ? void 0 : jU.constructor)) return;
          const {
            name: eU
          } = jU.constructor;
          if (!jT.includes(eU)) return;
          const nU = dK(UU, eU);
          nU.includes(jU) || nU.push(jU)
        }(UU, OU.apply(UU, pU))
      } catch (pU) {
        OU(jU, pU)
      }
    }
    async function nT(UU) {
      let {
        event: jU,
        mutation: eU,
        target: nU,
        imageMap: FU,
        canvasEventMap: OU,
        errorHandler: pU
      } = UU;
      try {
        const UU = OU.get(jU) || eU,
          KU = "commands" in UU ? UU.commands : [UU];
        if ([Gp.WebGL, Gp.WebGL2].includes(eU.type)) {
          for (let UU = 0; UU < KU.length; UU++) {
            const jU = KU[UU];
            await eT({
              mutation: jU,
              type: eU.type,
              target: nU,
              imageMap: FU,
              errorHandler: pU
            })
          }
          return
        }
        await async function(UU) {
          let {
            event: jU,
            mutations: eU,
            target: nU,
            imageMap: FU,
            errorHandler: OU
          } = UU;
          const pU = nU.getContext("2d");
          if (!pU) return void OU(eU[0], new Error("Canvas context is null"));
          const KU = eU.map((async UU => Promise.all(UU.args.map(UT(FU, pU)))));
          (await Promise.all(KU)).forEach(((UU, nU) => {
            const KU = eU[nU];
            try {
              if (KU.setter) return void(pU[KU.property] = KU.args[0]);
              const eU = pU[KU.property];
              "drawImage" === KU.property && "string" === typeof KU.args[0] ? (FU.get(jU), eU.apply(pU, KU.args)) : eU.apply(pU, UU)
            } catch (TU) {
              OU(KU, TU)
            }
          }))
        }({
          event: jU,
          mutations: KU,
          target: nU,
          imageMap: FU,
          errorHandler: pU
        })
      } catch (KU) {
        pU(eU, KU)
      }
    }
    class FT {
      constructor(UU) {
        OU(this, "mediaMap", new Map), OU(this, "warn"), OU(this, "service"), OU(this, "speedService"), OU(this, "emitter"), OU(this, "getCurrentTime"), OU(this, "metadataCallbackMap", new Map), this.warn = UU.warn, this.service = UU.service, this.speedService = UU.speedService, this.emitter = UU.emitter, this.getCurrentTime = UU.getCurrentTime, this.emitter.on(Vp.Start, this.start.bind(this)), this.emitter.on(Vp.SkipStart, this.start.bind(this)), this.emitter.on(Vp.Pause, this.pause.bind(this)), this.emitter.on(Vp.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((jU, eU) => {
          this.syncTargetWithState(eU), UU.pause && eU.pause()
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
          time: jU,
          target: eU,
          mediaState: nU
        } = UU;
        if (nU.isPlaying) {
          const UU = (jU - nU.lastInteractionTimeOffset) / 1e3 * nU.playbackRate,
            FU = "duration" in eU && eU.duration;
          if (Number.isNaN(FU)) return void this.waitForMetadata(eU);
          let OU = nU.currentTimeAtLastInteraction + UU;
          eU.loop && !1 !== FU && (OU %= FU), eU.currentTime = OU
        } else eU.pause(), eU.currentTime = nU.currentTimeAtLastInteraction
      }
      waitForMetadata(UU) {
        if (this.metadataCallbackMap.has(UU)) return;
        if (!("addEventListener" in UU)) return;
        const jU = () => {
          this.metadataCallbackMap.delete(UU);
          const jU = this.mediaMap.get(UU);
          jU && this.seekTo({
            time: this.getCurrentTime(),
            target: UU,
            mediaState: jU
          })
        };
        this.metadataCallbackMap.set(UU, jU), UU.addEventListener("loadedmetadata", jU, {
          once: !0
        })
      }
      getMediaStateFromMutation(UU) {
        let {
          target: jU,
          timeOffset: eU,
          mutation: nU
        } = UU;
        const FU = this.mediaMap.get(jU),
          {
            type: OU,
            playbackRate: pU,
            currentTime: KU,
            muted: TU,
            volume: wU,
            loop: qU
          } = nU;
        return {
          isPlaying: OU === hp.Play || OU !== hp.Pause && ((null == FU ? void 0 : FU.isPlaying) || null !== jU.getAttribute("autoplay")),
          currentTimeAtLastInteraction: KU ?? (null == FU ? void 0 : FU.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: eU,
          playbackRate: pU ?? (null == FU ? void 0 : FU.playbackRate) ?? 1,
          volume: wU ?? (null == FU ? void 0 : FU.volume) ?? 1,
          muted: TU ?? (null == FU ? void 0 : FU.muted) ?? null === jU.getAttribute("muted"),
          loop: qU ?? (null == FU ? void 0 : FU.loop) ?? null === jU.getAttribute("loop")
        }
      }
      syncTargetWithState(UU) {
        const jU = this.mediaMap.get(UU);
        if (!jU) return;
        const {
          muted: eU,
          loop: nU,
          volume: FU,
          isPlaying: OU
        } = jU, pU = this.service.state.matches("paused"), KU = jU.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: UU,
            mediaState: jU
          }), UU.volume !== FU && (UU.volume = FU), UU.muted = eU, UU.loop = nU, UU.playbackRate !== KU && (UU.playbackRate = KU), OU && !pU ? UU.play() : UU.pause()
        } catch (TU) {
          this.warn(`Failed to replay media interactions: ${TU.message||TU}`)
        }
      }
      addMediaElements(UU, jU, eU) {
        if (!["AUDIO", "VIDEO"].includes(UU.nodeName)) return;
        const nU = UU,
          FU = eU.getMeta(nU);
        if (!FU || !("attributes" in FU)) return;
        const OU = this.service.state.matches("paused"),
          pU = FU.attributes;
        let KU = !1;
        KU = pU.rr_mediaState ? "played" === pU.rr_mediaState : null !== nU.getAttribute("autoplay"), KU && OU && nU.pause();
        let TU = 1;
        "number" === typeof pU.rr_mediaPlaybackRate && (TU = pU.rr_mediaPlaybackRate);
        let wU = !1;
        wU = "boolean" === typeof pU.rr_mediaMuted ? pU.rr_mediaMuted : null !== nU.getAttribute("muted");
        let qU = !1;
        qU = "boolean" === typeof pU.rr_mediaLoop ? pU.rr_mediaLoop : null !== nU.getAttribute("loop");
        let uU = 1;
        "number" === typeof pU.rr_mediaVolume && (uU = pU.rr_mediaVolume);
        let AU = 0;
        "number" === typeof pU.rr_mediaCurrentTime && (AU = pU.rr_mediaCurrentTime), this.mediaMap.set(nU, {
          isPlaying: KU,
          currentTimeAtLastInteraction: AU,
          lastInteractionTimeOffset: jU,
          playbackRate: TU,
          volume: uU,
          muted: wU,
          loop: qU
        }), this.syncTargetWithState(nU)
      }
      mediaMutation(UU) {
        let {
          target: jU,
          timeOffset: eU,
          mutation: nU
        } = UU;
        this.mediaMap.set(jU, this.getMediaStateFromMutation({
          target: jU,
          timeOffset: eU,
          mutation: nU
        })), this.syncTargetWithState(jU)
      }
      isSupportedMediaElement(UU) {
        return ["AUDIO", "VIDEO"].includes(UU.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function OT(UU, jU) {
      if ("DIALOG" !== UU.nodeName || UU instanceof nO) return;
      const eU = UU,
        nU = eU.open,
        FU = nU && eU.matches("dialog:modal"),
        OU = eU.getAttribute("rr_open_mode"),
        pU = "string" === typeof(null == jU ? void 0 : jU.attributes.open) || "string" === typeof eU.getAttribute("open"),
        KU = "modal" === OU;
      nU && !(FU && "non-modal" === OU || !FU && KU) || (eU.isConnected ? (nU && eU.close(), pU && (KU ? eU.showModal() : eU.show())) : console.warn("dialog is not attached to the dom", eU))
    }

    function pT(UU, jU) {
      if ("DIALOG" !== UU.nodeName || UU instanceof nO) return;
      const eU = UU;
      eU.isConnected ? null === jU.attributes.open && (eU.removeAttribute("open"), eU.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", eU)
    }
    const KT = function(UU) {
        return {
          all: UU = UU || new Map,
          on: function(jU, eU) {
            var nU = UU.get(jU);
            nU ? nU.push(eU) : UU.set(jU, [eU])
          },
          off: function(jU, eU) {
            var nU = UU.get(jU);
            nU && (eU ? nU.splice(nU.indexOf(eU) >>> 0, 1) : UU.set(jU, []))
          },
          emit: function(jU, eU) {
            var nU = UU.get(jU);
            nU && nU.slice().map((function(UU) {
              UU(eU)
            })), (nU = UU.get("*")) && nU.slice().map((function(UU) {
              UU(jU, eU)
            }))
          }
        }
      },
      TT = "[replayer]",
      wT = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function qT(UU) {
      return UU.type == Zp.IncrementalSnapshot && (UU.data.source == rp.TouchMove || UU.data.source == rp.MouseInteraction && UU.data.type == Yp.TouchStart)
    }
    class uT {
      constructor(UU, jU) {
        var eU = this;
        if (OU(this, "wrapper"), OU(this, "iframe"), OU(this, "UNSAFE_replayCanvas", !1), OU(this, "service"), OU(this, "speedService"), OU(this, "config"), OU(this, "usingVirtualDom", !1), OU(this, "virtualDom", new cO), OU(this, "mouse"), OU(this, "mouseTail", null), OU(this, "tailPositions", []), OU(this, "emitter", KT()), OU(this, "nextUserInteractionEvent"), OU(this, "legacy_missingNodeRetryMap", {}), OU(this, "cache", ve()), OU(this, "imageMap", new Map), OU(this, "canvasEventMap", new Map), OU(this, "mirror", NU()), OU(this, "styleMirror", new Np), OU(this, "mediaManager"), OU(this, "firstFullSnapshot", null), OU(this, "newDocumentQueue", []), OU(this, "mousePos", null), OU(this, "touchActive", null), OU(this, "lastMouseDownEvent", null), OU(this, "lastHoveredRootNode"), OU(this, "lastSelectionData", null), OU(this, "constructedStyleMutations", []), OU(this, "adoptedStyleSheets", []), OU(this, "handleResize", (UU => {
            this.iframe.style.display = "inherit";
            for (const jU of [this.mouseTail, this.iframe]) jU && (jU.setAttribute("width", String(UU.width)), jU.setAttribute("height", String(UU.height)))
          })), OU(this, "applyEventsSynchronously", (UU => {
            for (const jU of UU) {
              switch (jU.type) {
                case Zp.DomContentLoaded:
                case Zp.Load:
                  continue;
                case Zp.FullSnapshot:
                case Zp.Meta:
                case Zp.Plugin:
                case Zp.IncrementalSnapshot:
              }
              this.getCastFn(jU, !0)()
            }
          })), OU(this, "getCastFn", (function(UU) {
            let jU, nU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (UU.type) {
              case Zp.DomContentLoaded:
              case Zp.Load:
                break;
              case Zp.Custom:
                jU = () => {
                  eU.emitter.emit(Vp.CustomEvent, UU)
                };
                break;
              case Zp.Meta:
                jU = () => eU.emitter.emit(Vp.Resize, {
                  width: UU.data.width,
                  height: UU.data.height
                });
                break;
              case Zp.FullSnapshot:
                jU = () => {
                  var jU;
                  if (eU.firstFullSnapshot) {
                    if (eU.firstFullSnapshot === UU) return void(eU.firstFullSnapshot = !0)
                  } else eU.firstFullSnapshot = !0;
                  eU.mediaManager.reset(), eU.styleMirror.reset(), eU.rebuildFullSnapshot(UU, nU), null == (jU = eU.iframe.contentWindow) || jU.scrollTo(UU.data.initialOffset)
                };
                break;
              case Zp.IncrementalSnapshot:
                jU = () => {
                  if (eU.applyIncremental(UU, nU), !nU && (UU === eU.nextUserInteractionEvent && (eU.nextUserInteractionEvent = null, eU.backToNormal()), eU.config.skipInactive && !eU.nextUserInteractionEvent)) {
                    for (const jU of eU.service.state.context.events)
                      if (!(jU.timestamp <= UU.timestamp) && eU.isUserInteraction(jU)) {
                        jU.delay - UU.delay > eU.config.inactivePeriodThreshold * eU.speedService.state.context.timer.speed && (eU.nextUserInteractionEvent = jU);
                        break
                      } if (eU.nextUserInteractionEvent) {
                      const jU = eU.nextUserInteractionEvent.delay - UU.delay,
                        nU = {
                          speed: Math.min(Math.round(jU / 5e3), eU.config.maxSpeed)
                        };
                      eU.speedService.send({
                        type: "FAST_FORWARD",
                        payload: nU
                      }), eU.emitter.emit(Vp.SkipStart, nU)
                    }
                  }
                }
            }
            return () => {
              jU && jU();
              for (const jU of eU.config.plugins || []) jU.handler && jU.handler(UU, nU, {
                replayer: eU
              });
              eU.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: UU
                }
              });
              const FU = eU.service.state.context.events.length - 1;
              if (!eU.config.liveMode && UU === eU.service.state.context.events[FU]) {
                const jU = () => {
                  FU < eU.service.state.context.events.length - 1 || (eU.backToNormal(), eU.service.send("END"), eU.emitter.emit(Vp.Finish))
                };
                let nU = 50;
                UU.type === Zp.IncrementalSnapshot && UU.data.source === rp.MouseMove && UU.data.positions.length && (nU += Math.max(0, -UU.data.positions[0].timeOffset)), setTimeout(jU, nU)
              }
              eU.emitter.emit(Vp.EventCast, UU)
            }
          })), !(null == jU ? void 0 : jU.liveMode) && UU.length < 2) throw new Error("Replayer need at least 2 events.");
        const nU = {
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
          mouseTail: wT,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, nU, jU), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Vp.Resize, this.handleResize), this.setupDom();
        for (const OU of this.config.plugins || []) OU.getMirror && OU.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Vp.Flush, (() => {
          if (this.usingVirtualDom) {
            const eU = {
              mirror: this.mirror,
              applyCanvas: (UU, jU, eU) => {
                nT({
                  event: UU,
                  mutation: jU,
                  target: eU,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (UU, jU) => {
                UU.source === rp.StyleSheetRule ? this.applyStyleSheetRule(UU, jU) : UU.source === rp.StyleDeclaration && this.applyStyleDeclaration(UU, jU)
              },
              afterAppend: (UU, jU) => {
                for (const eU of this.config.plugins || []) eU.onBuild && eU.onBuild(UU, {
                  id: jU,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              HO(this.iframe.contentDocument, this.virtualDom, eU, this.virtualDom.mirror)
            } catch (UU) {
              this.warn(UU)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const UU in this.legacy_missingNodeRetryMap) try {
                const jU = this.legacy_missingNodeRetryMap[UU],
                  nU = RO(jU.node, this.mirror, this.virtualDom.mirror);
                HO(nU, jU.node, eU, this.virtualDom.mirror), jU.node = nU
              } catch (jU) {
                this.warn(jU)
              }
            this.constructedStyleMutations.forEach((UU => {
              this.applyStyleSheetMutation(UU)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((UU => {
              this.applyAdoptedStyleSheet(UU)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [UU, jU] = this.lastMouseDownEvent;
            UU.dispatchEvent(jU)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Vp.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const FU = new YK([], {
          speed: this.config.speed
        });
        this.service = vK({
          events: UU.map((UU => jU && jU.unpackFn ? jU.unpackFn(UU) : UU)).sort(((UU, jU) => UU.timestamp - jU.timestamp)),
          timer: FU,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((UU => {
          this.emitter.emit(Vp.StateChange, {
            player: UU
          })
        })), this.speedService = xK(bK({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: FU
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
            setSpeed: (UU, jU) => {
              "payload" in jU && UU.timer.setSpeed(jU.payload.speed)
            },
            recordSpeed: gK({
              normalSpeed: UU => UU.timer.speed
            }),
            restoreSpeed: UU => {
              UU.timer.setSpeed(UU.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((UU => {
          this.emitter.emit(Vp.StateChange, {
            speed: UU
          })
        })), this.mediaManager = new FT({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const pU = this.service.state.context.events.find((UU => UU.type === Zp.Meta)),
          KU = this.service.state.context.events.find((UU => UU.type === Zp.FullSnapshot));
        if (pU) {
          const {
            width: UU,
            height: jU
          } = pU.data;
          setTimeout((() => {
            this.emitter.emit(Vp.Resize, {
              width: UU,
              height: jU
            })
          }), 0)
        }
        KU && setTimeout((() => {
          var UU;
          this.firstFullSnapshot || (this.firstFullSnapshot = KU, this.rebuildFullSnapshot(KU), null == (UU = this.iframe.contentWindow) || UU.scrollTo(KU.data.initialOffset))
        }), 1), this.service.state.context.events.find(qT) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(UU, jU) {
        return this.emitter.on(UU, jU), this
      }
      off(UU, jU) {
        return this.emitter.off(UU, jU), this
      }
      setConfig(UU) {
        Object.keys(UU).forEach((jU => {
          UU[jU], this.config[jU] = UU[jU]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof UU.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: UU.speed
          }
        }), "undefined" !== typeof UU.mouseTail && (!1 === UU.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const UU = this.service.state.context.events[0],
          jU = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: UU.timestamp,
          endTime: jU.timestamp,
          totalTime: jU.timestamp - UU.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: UU,
          events: jU
        } = this.service.state.context;
        return UU - jU[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var jU, eU;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: UU
          }
        }), null == (eU = null == (jU = this.iframe.contentDocument) ? void 0 : jU.getElementsByTagName("html")[0]) || eU.classList.remove("rrweb-paused"), this.emitter.emit(Vp.Start)
      }
      pause(UU) {
        var jU, eU;
        void 0 === UU && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof UU && (this.play(UU), this.service.send({
          type: "PAUSE"
        })), null == (eU = null == (jU = this.iframe.contentDocument) ? void 0 : jU.getElementsByTagName("html")[0]) || eU.classList.add("rrweb-paused"), this.emitter.emit(Vp.Pause)
      }
      resume() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(UU), this.emitter.emit(Vp.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Vp.Destroy)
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
        const jU = this.config.unpackFn ? this.config.unpackFn(UU) : UU;
        qT(jU) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: jU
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
        this.cache = ve()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(UU) {
          var jU;
          if (!UU.root.isConnected) throw new Error(Pe);
          const eU = UU.root.ownerDocument.createElement("iframe");
          for (const [FU, OU] of Object.entries(UU.iframeAttributes || {})) "sandbox" !== FU && eU.setAttribute(FU, OU);
          eU.setAttribute("sandbox", "allow-same-origin"), UU.root.appendChild(eU);
          const nU = eU.contentDocument;
          if (!nU || !eU.contentWindow) throw null == (jU = eU.parentNode) || jU.removeChild(eU), new Error(Pe);
          return de.add(nU), eU
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (rK(this.iframe.contentWindow, this.iframe.contentDocument), ap(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const eU = [],
          nU = new Set,
          FU = (jU, FU) => {
            if ("DIALOG" === jU.nodeName && nU.add(jU), this.collectIframeAndAttachDocument(eU, jU), this.mediaManager.isSupportedMediaElement(jU)) {
              const {
                events: eU
              } = this.service.state.context;
              this.mediaManager.addMediaElements(jU, UU.timestamp - eU[0].timestamp, this.mirror)
            }
            for (const UU of this.config.plugins || []) UU.onBuild && UU.onBuild(jU, {
              id: FU,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Fn(UU.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: FU,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), FU(this.iframe.contentDocument, UU.data.node.id);
        for (const {
            mutationInQueue: KU,
            builtNode: TU
          }
          of eU) this.attachDocumentToIframe(KU, TU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== KU));
        const {
          documentElement: OU,
          head: pU
        } = this.iframe.contentDocument;
        this.insertStyleRules(OU, pU), nU.forEach((UU => OT(UU))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Vp.FullsnapshotRebuilded, UU), jU || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(UU, jU) {
        var eU;
        const nU = (FU = this.config.blockClass, [`.${FU} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var FU;
        if (this.config.pauseAnimation && nU.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), nU.length)
          if (this.usingVirtualDom) {
            const eU = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(eU, iO(eU, this.virtualDom.unserializedId)), UU.insertBefore(eU, jU), eU.rules.push({
              source: rp.StyleSheetRule,
              adds: nU.map(((UU, jU) => ({
                rule: UU,
                index: jU
              })))
            })
          } else {
            const FU = document.createElement("style");
            UU.insertBefore(FU, jU);
            for (let UU = 0; UU < nU.length; UU++) null == (eU = FU.sheet) || eU.insertRule(nU[UU], UU)
          }
      }
      attachDocumentToIframe(UU, jU) {
        const eU = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          nU = [],
          FU = new Set,
          OU = (UU, OU) => {
            "DIALOG" === UU.nodeName && FU.add(UU), this.collectIframeAndAttachDocument(nU, UU);
            const pU = eU.getMeta(UU);
            if ((null == pU ? void 0 : pU.type) === yp.Element && "HTML" === (null == pU ? void 0 : pU.tagName.toUpperCase())) {
              const {
                documentElement: UU,
                head: eU
              } = jU.contentDocument;
              this.insertStyleRules(UU, eU)
            }
            if (!this.usingVirtualDom)
              for (const jU of this.config.plugins || []) jU.onBuild && jU.onBuild(UU, {
                id: OU,
                replayer: this
              })
          };
        nn(UU.node, {
          doc: jU.contentDocument,
          mirror: eU,
          hackCss: !0,
          skipChild: !1,
          afterAppend: OU,
          cache: this.cache
        }), OU(jU.contentDocument, UU.node.id);
        for (const {
            mutationInQueue: pU,
            builtNode: KU
          }
          of nU) this.attachDocumentToIframe(pU, KU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== pU));
        FU.forEach((UU => OT(UU)))
      }
      collectIframeAndAttachDocument(UU, jU) {
        if (tp(jU, this.mirror)) {
          const eU = this.newDocumentQueue.find((UU => UU.parentId === this.mirror.getId(jU)));
          eU && UU.push({
            mutationInQueue: eU,
            builtNode: jU
          })
        }
      }
      waitForStylesheetLoad() {
        var UU;
        const jU = null == (UU = this.iframe.contentDocument) ? void 0 : UU.head;
        if (jU) {
          const UU = new Set;
          let eU, nU = this.service.state;
          const FU = () => {
            nU = this.service.state
          };
          this.emitter.on(Vp.Start, FU), this.emitter.on(Vp.Pause, FU);
          const OU = () => {
            this.emitter.off(Vp.Start, FU), this.emitter.off(Vp.Pause, FU)
          };
          jU.querySelectorAll('link[rel="stylesheet"]').forEach((jU => {
            jU.sheet || (UU.add(jU), jU.addEventListener("load", (() => {
              UU.delete(jU), 0 === UU.size && -1 !== eU && (nU.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Vp.LoadStylesheetEnd), eU && clearTimeout(eU), OU())
            })))
          })), UU.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Vp.LoadStylesheetStart), eU = setTimeout((() => {
            nU.matches("playing") && this.play(this.getCurrentTime()), eU = -1, OU()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const UU = [];
        for (const jU of this.service.state.context.events)
          if (jU.type === Zp.IncrementalSnapshot && jU.data.source === rp.CanvasMutation) {
            UU.push(this.deserializeAndPreloadCanvasEvents(jU.data, jU));
            ("commands" in jU.data ? jU.data.commands : [jU.data]).forEach((UU => {
              this.preloadImages(UU, jU)
            }))
          } return Promise.all(UU)
      }
      preloadImages(UU, jU) {
        if ("drawImage" === UU.property && "string" === typeof UU.args[0] && !this.imageMap.has(jU)) {
          const UU = document.createElement("canvas"),
            jU = UU.getContext("2d"),
            eU = null == jU ? void 0 : jU.createImageData(UU.width, UU.height);
          null == jU || jU.putImageData(eU, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(UU, jU) {
        if (!this.canvasEventMap.has(jU)) {
          const eU = {
            isUnchanged: !0
          };
          if ("commands" in UU) {
            const nU = await Promise.all(UU.commands.map((async UU => {
              const jU = await Promise.all(UU.args.map(UT(this.imageMap, null, eU)));
              return {
                ...UU,
                args: jU
              }
            })));
            !1 === eU.isUnchanged && this.canvasEventMap.set(jU, {
              ...UU,
              commands: nU
            })
          } else {
            const nU = await Promise.all(UU.args.map(UT(this.imageMap, null, eU)));
            !1 === eU.isUnchanged && this.canvasEventMap.set(jU, {
              ...UU,
              args: nU
            })
          }
        }
      }
      applyIncremental(UU, jU) {
        var eU, nU, FU;
        const {
          data: OU
        } = UU;
        switch (OU.source) {
          case rp.Mutation:
            try {
              this.applyMutation(OU, jU)
            } catch (pU) {
              this.warn(`Exception in mutation ${pU.message||pU}`, OU)
            }
            break;
          case rp.Drag:
          case rp.TouchMove:
          case rp.MouseMove:
            if (jU) {
              const UU = OU.positions[OU.positions.length - 1];
              this.mousePos = {
                x: UU.x,
                y: UU.y,
                id: UU.id,
                debugData: OU
              }
            } else OU.positions.forEach((eU => {
              const nU = {
                doAction: () => {
                  this.moveAndHover(eU.x, eU.y, eU.id, jU, OU)
                },
                delay: eU.timeOffset + UU.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(nU)
            })), this.timer.addAction({
              doAction() {},
              delay: UU.delay - (null == (eU = OU.positions[0]) ? void 0 : eU.timeOffset)
            });
            break;
          case rp.MouseInteraction: {
            if (-1 === OU.id) break;
            const UU = new Event(oU(Yp[OU.type])),
              eU = this.mirror.sG(OU.id);
            if (!eU) return this.debugNodeNotFound(OU, OU.id);
            this.emitter.emit(Vp.MouseInteraction, {
              type: OU.type,
              target: eU
            });
            const {
              triggerFocus: nU
            } = this.config;
            switch (OU.type) {
              case Yp.Blur:
                "blur" in eU && eU.blur();
                break;
              case Yp.Focus:
                nU && eU.focus && eU.focus({
                  preventScroll: !0
                });
                break;
              case Yp.Click:
              case Yp.TouchStart:
              case Yp.TouchEnd:
              case Yp.MouseDown:
              case Yp.MouseUp:
                jU ? (OU.type === Yp.TouchStart ? this.touchActive = !0 : OU.type === Yp.TouchEnd && (this.touchActive = !1), OU.type === Yp.MouseDown ? this.lastMouseDownEvent = [eU, UU] : OU.type === Yp.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: OU.x || 0,
                  y: OU.y || 0,
                  id: OU.id,
                  debugData: OU
                }) : (OU.type === Yp.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(OU.x || 0, OU.y || 0, OU.id, jU, OU), OU.type === Yp.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : OU.type === Yp.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : OU.type === Yp.TouchEnd ? this.mouse.classList.remove("touch-active") : eU.dispatchEvent(UU));
                break;
              case Yp.TouchCancel:
                jU ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                eU.dispatchEvent(UU)
            }
            break
          }
          case rp.Scroll:
            if (-1 === OU.id) break;
            if (this.usingVirtualDom) {
              const UU = this.virtualDom.mirror.sG(OU.id);
              if (!UU) return this.debugNodeNotFound(OU, OU.id);
              UU.scrollData = OU;
              break
            }
            this.applyScroll(OU, jU);
            break;
          case rp.ViewportResize:
            this.emitter.emit(Vp.Resize, {
              width: OU.width,
              height: OU.height
            });
            break;
          case rp.Input:
            if (-1 === OU.id) break;
            if (this.usingVirtualDom) {
              const UU = this.virtualDom.mirror.sG(OU.id);
              if (!UU) return this.debugNodeNotFound(OU, OU.id);
              UU.inputData = OU;
              break
            }
            this.applyInput(OU);
            break;
          case rp.MediaInteraction: {
            const jU = this.usingVirtualDom ? this.virtualDom.mirror.sG(OU.id) : this.mirror.sG(OU.id);
            if (!jU) return this.debugNodeNotFound(OU, OU.id);
            const eU = jU,
              {
                events: nU
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: eU,
              timeOffset: UU.timestamp - nU[0].timestamp,
              mutation: OU
            });
            break
          }
          case rp.StyleSheetRule:
          case rp.StyleDeclaration:
            this.usingVirtualDom ? OU.styleId ? this.constructedStyleMutations.push(OU) : OU.id && (null == (nU = this.virtualDom.mirror.sG(OU.id)) || nU.rules.push(OU)) : this.applyStyleSheetMutation(OU);
            break;
          case rp.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const jU = this.virtualDom.mirror.sG(OU.id);
              if (!jU) return this.debugNodeNotFound(OU, OU.id);
              jU.canvasMutations.push({
                event: UU,
                mutation: OU
              })
            } else {
              const jU = this.mirror.sG(OU.id);
              if (!jU) return this.debugNodeNotFound(OU, OU.id);
              nT({
                event: UU,
                mutation: OU,
                target: jU,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case rp.Font:
            try {
              const UU = new FontFace(OU.family, OU.buffer ? new Uint8Array(JSON.parse(OU.fontSource)) : OU.fontSource, OU.descriptors);
              null == (FU = this.iframe.contentDocument) || FU.fonts.add(UU)
            } catch (pU) {
              this.warn(pU)
            }
            break;
          case rp.Selection:
            if (jU) {
              this.lastSelectionData = OU;
              break
            }
            this.applySelection(OU);
            break;
          case rp.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(OU) : this.applyAdoptedStyleSheet(OU)
        }
      }
      applyMutation(UU, jU) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && jU && (this.usingVirtualDom = !0, VO(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const TU in this.legacy_missingNodeRetryMap) try {
            const UU = this.legacy_missingNodeRetryMap[TU],
              jU = hO(UU.node, this.virtualDom, this.mirror);
            jU && (UU.node = jU)
          } catch (KU) {
            this.warn(KU)
          }
        const eU = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        UU.removes = UU.removes.filter((jU => !!eU.sG(jU.id) || (this.warnNodeNotFound(UU, jU.id), !1))), UU.removes.forEach((jU => {
          var nU;
          const FU = eU.sG(jU.id);
          if (!FU) return;
          let OU = eU.sG(jU.parentId);
          if (!OU) return this.warnNodeNotFound(UU, jU.parentId);
          if (jU.isShadow && Rp(OU) && (OU = OU.shadowRoot), eU.removeNodeFromMap(FU), OU) try {
            OU.removeChild(FU), this.usingVirtualDom && "#text" === FU.nodeName && "STYLE" === OU.nodeName && (null == (nU = OU.rules) ? void 0 : nU.length) > 0 && (OU.rules = [])
          } catch (KU) {
            if (!(KU instanceof DOMException)) throw KU;
            this.warn("parent could not remove child in mutation", OU, FU, UU)
          }
        }));
        const nU = {
            ...this.legacy_missingNodeRetryMap
          },
          FU = [],
          OU = UU => {
            var jU, OU;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let pU = eU.sG(UU.parentId);
            if (!pU) return UU.node.type === yp.Document ? this.newDocumentQueue.push(UU) : FU.push(UU);
            UU.node.isShadow && (Rp(pU) || pU.attachShadow({
              mode: "open"
            }), pU = pU.shadowRoot);
            let KU = null,
              TU = null;
            if (UU.previousId && (KU = eU.sG(UU.previousId)), UU.nextId && (TU = eU.sG(UU.nextId)), (UU => {
                let jU = null;
                return UU.nextId && (jU = eU.sG(UU.nextId)), null !== UU.nextId && void 0 !== UU.nextId && -1 !== UU.nextId && !jU
              })(UU)) return FU.push(UU);
            if (UU.node.rootId && !eU.sG(UU.node.rootId)) return;
            const wU = UU.node.rootId ? eU.sG(UU.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (tp(pU, eU)) return void this.attachDocumentToIframe(UU, pU);
            const qU = (UU, jU) => {
                if (!this.usingVirtualDom) {
                  OT(UU);
                  for (const eU of this.config.plugins || []) eU.onBuild && eU.onBuild(UU, {
                    id: jU,
                    replayer: this
                  })
                }
              },
              uU = nn(UU.node, {
                doc: wU,
                mirror: eU,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: qU
              });
            if (-1 === UU.previousId || -1 === UU.nextId) return void(nU[UU.node.id] = {
              node: uU,
              mutation: UU
            });
            const AU = eU.getMeta(pU);
            if (AU && AU.type === yp.Element && UU.node.type === yp.Text) {
              const UU = Array.isArray(pU.childNodes) ? pU.childNodes : Array.from(pU.childNodes);
              if ("textarea" === AU.tagName)
                for (const jU of UU) jU.nodeType === pU.TEXT_NODE && pU.removeChild(jU);
              else if ("style" === AU.tagName && 1 === UU.length)
                for (const jU of UU) jU.nodeType !== pU.TEXT_NODE || eU.hasNode(jU) || (uU.textContent = jU.textContent, pU.removeChild(jU))
            } else if ((null == AU ? void 0 : AU.type) === yp.Document) {
              const eU = pU;
              UU.node.type === yp.DocumentType && (null == (jU = eU.childNodes[0]) ? void 0 : jU.nodeType) === Node.DOCUMENT_TYPE_NODE && eU.removeChild(eU.childNodes[0]), "HTML" === uU.nodeName && eU.documentElement && eU.removeChild(eU.documentElement)
            }
            if (KU && KU.nextSibling && KU.nextSibling.parentNode ? pU.insertBefore(uU, KU.nextSibling) : TU && TU.parentNode ? pU.contains(TU) ? pU.insertBefore(uU, TU) : pU.insertBefore(uU, null) : pU.appendChild(uU), qU(uU, UU.node.id), this.usingVirtualDom && "#text" === uU.nodeName && "STYLE" === pU.nodeName && (null == (OU = pU.rules) ? void 0 : OU.length) > 0 && (pU.rules = []), tp(uU, this.mirror)) {
              const UU = this.mirror.getId(uU),
                jU = this.newDocumentQueue.find((jU => jU.parentId === UU));
              jU && (this.attachDocumentToIframe(jU, uU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== jU)))
            }(UU.previousId || UU.nextId) && this.legacy_resolveMissingNode(nU, pU, uU, UU)
          };
        UU.adds.forEach((UU => {
          OU(UU)
        }));
        const pU = Date.now();
        for (; FU.length;) {
          const UU = zp(FU);
          if (FU.length = 0, Date.now() - pU > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", UU);
            break
          }
          for (const jU of UU) {
            eU.sG(jU.value.parentId) ? fp(jU, (UU => {
              OU(UU)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", jU)
          }
        }
        Object.keys(nU).length && Object.assign(this.legacy_missingNodeRetryMap, nU), cp(UU.texts).forEach((jU => {
          var nU;
          const FU = eU.sG(jU.id);
          if (!FU) {
            if (UU.removes.find((UU => UU.id === jU.id))) return;
            return this.warnNodeNotFound(UU, jU.id)
          }
          const OU = FU.parentElement;
          if (jU.value && OU && "STYLE" === OU.tagName ? FU.textContent = xe(jU.value, this.cache) : FU.textContent = jU.value, this.usingVirtualDom) {
            const UU = FU.parentNode;
            (null == (nU = null == UU ? void 0 : UU.rules) ? void 0 : nU.length) > 0 && (UU.rules = [])
          }
        })), UU.attributes.forEach((jU => {
          var nU;
          const FU = eU.sG(jU.id);
          if (!FU) {
            if (UU.removes.find((UU => UU.id === jU.id))) return;
            return this.warnNodeNotFound(UU, jU.id)
          }
          for (const UU in jU.attributes)
            if ("string" === typeof UU) {
              const pU = jU.attributes[UU];
              if (null === pU) FU.removeAttribute(UU), "open" === UU && pT(FU, jU);
              else if ("string" === typeof pU) try {
                if ("_cssText" === UU && ("LINK" === FU.nodeName || "STYLE" === FU.nodeName)) try {
                  const UU = eU.getMeta(FU),
                    nU = nn({
                      ...UU,
                      attributes: {
                        ...UU.attributes,
                        ...jU.attributes
                      }
                    }, {
                      doc: FU.ownerDocument,
                      mirror: eU,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(UU.attributes, jU.attributes);
                  const OU = FU.nextSibling,
                    pU = FU.parentNode;
                  if (nU && pU) {
                    pU.removeChild(FU), pU.insertBefore(nU, OU), eU.replace(jU.id, nU);
                    break
                  }
                } catch (OU) {}
                if ("value" === UU && "TEXTAREA" === FU.nodeName) {
                  const UU = FU;
                  UU.childNodes.forEach((jU => UU.removeChild(jU)));
                  const jU = null == (nU = FU.ownerDocument) ? void 0 : nU.createTextNode(pU);
                  jU && UU.appendChild(jU)
                } else FU.setAttribute(UU, pU);
                "rr_open_mode" === UU && "DIALOG" === FU.nodeName && OT(FU, jU)
              } catch (KU) {
                this.warn("An error occurred may due to the checkout feature.", KU)
              } else if ("style" === UU) {
                const UU = pU,
                  jU = FU;
                for (const eU in UU)
                  if (!1 === UU[eU]) jU.style.removeProperty(eU);
                  else if (UU[eU] instanceof Array) {
                  const nU = UU[eU];
                  jU.style.setProperty(eU, nU[0], nU[1])
                } else {
                  const nU = UU[eU];
                  jU.style.setProperty(eU, nU)
                }
              }
            }
        }))
      }
      applyScroll(UU, jU) {
        var eU, nU;
        const FU = this.mirror.sG(UU.id);
        if (!FU) return this.debugNodeNotFound(UU, UU.id);
        const OU = this.mirror.getMeta(FU);
        if (FU === this.iframe.contentDocument) null == (eU = this.iframe.contentWindow) || eU.scrollTo({
          top: UU.y,
          left: UU.x,
          behavior: jU ? "auto" : "smooth"
        });
        else if ((null == OU ? void 0 : OU.type) === yp.Document) null == (nU = FU.defaultView) || nU.scrollTo({
          top: UU.y,
          left: UU.x,
          behavior: jU ? "auto" : "smooth"
        });
        else try {
          FU.scrollTo({
            top: UU.y,
            left: UU.x,
            behavior: jU ? "auto" : "smooth"
          })
        } catch (pU) {}
      }
      applyInput(UU) {
        const jU = this.mirror.sG(UU.id);
        if (!jU) return this.debugNodeNotFound(UU, UU.id);
        try {
          jU.checked = UU.isChecked, jU.value = UU.text
        } catch (eU) {}
      }
      applySelection(UU) {
        try {
          const jU = new Set,
            eU = UU.pA.map((UU => {
              let {
                start: eU,
                startOffset: nU,
                end: FU,
                endOffset: OU
              } = UU;
              const pU = this.mirror.sG(eU),
                KU = this.mirror.sG(FU);
              if (!pU || !KU) return;
              const TU = new Range;
              TU.setStart(pU, nU), TU.setEnd(KU, OU);
              const wU = pU.ownerDocument,
                qU = null == wU ? void 0 : wU.getSelection();
              return qU && jU.add(qU), {
                range: TU,
                selection: qU
              }
            }));
          jU.forEach((UU => UU.removeAllRanges())), eU.forEach((UU => {
            var jU;
            return UU && (null == (jU = UU.selection) ? void 0 : jU.addRange(UU.range))
          }))
        } catch (jU) {}
      }
      applyStyleSheetMutation(UU) {
        var jU;
        let eU = null;
        UU.styleId ? eU = this.styleMirror.getStyle(UU.styleId) : UU.id && (eU = (null == (jU = this.mirror.sG(UU.id)) ? void 0 : jU.sheet) || null), eU && (UU.source === rp.StyleSheetRule ? this.applyStyleSheetRule(UU, eU) : UU.source === rp.StyleDeclaration && this.applyStyleDeclaration(UU, eU))
      }
      applyStyleSheetRule(UU, jU) {
        var eU, nU, FU, OU;
        if (null == (eU = UU.adds) || eU.forEach((UU => {
            let {
              rule: eU,
              index: nU
            } = UU;
            try {
              if (Array.isArray(nU)) {
                const {
                  positions: UU,
                  index: FU
                } = Sp(nU), OU = Lp(jU.cssRules, UU);
                null == OU || OU.insertRule(eU, FU)
              } else {
                const UU = void 0 === nU ? void 0 : Math.min(nU, jU.cssRules.length);
                null == jU || jU.insertRule(eU, UU)
              }
            } catch (FU) {}
          })), null == (nU = UU.removes) || nU.forEach((UU => {
            let {
              index: eU
            } = UU;
            try {
              if (Array.isArray(eU)) {
                const {
                  positions: UU,
                  index: nU
                } = Sp(eU), FU = Lp(jU.cssRules, UU);
                null == FU || FU.deleteRule(nU || 0)
              } else null == jU || jU.deleteRule(eU)
            } catch (nU) {}
          })), "string" === typeof UU.replace) try {
          null == (FU = jU.replace) || FU.call(jU, UU.replace)
        } catch (pU) {}
        if ("string" === typeof UU.replaceSync) try {
          null == (OU = jU.replaceSync) || OU.call(jU, UU.replaceSync)
        } catch (pU) {}
      }
      applyStyleDeclaration(UU, jU) {
        if (UU.set) {
          const eU = Lp(jU.rules, UU.index);
          (null == eU ? void 0 : eU.style) && eU.style.setProperty(UU.set.property, UU.set.value, UU.set.priority)
        }
        if (UU.remove) {
          const eU = Lp(jU.rules, UU.index);
          (null == eU ? void 0 : eU.style) && eU.style.removeProperty(UU.remove.property)
        }
      }
      applyAdoptedStyleSheet(UU) {
        var jU;
        const eU = this.mirror.sG(UU.id);
        if (!eU) return;
        null == (jU = UU.styles) || jU.forEach((UU => {
          var jU;
          let nU = null,
            FU = null;
          if (Rp(eU) ? FU = (null == (jU = eU.ownerDocument) ? void 0 : jU.defaultView) || null : "#document" === eU.nodeName && (FU = eU.defaultView), FU) try {
            nU = new FU.CSSStyleSheet, this.styleMirror.add(nU, UU.styleId), this.applyStyleSheetRule({
              source: rp.StyleSheetRule,
              adds: UU.rules
            }, nU)
          } catch (OU) {}
        }));
        let nU = 0;
        const FU = (UU, jU) => {
          const eU = jU.map((UU => this.styleMirror.getStyle(UU))).filter((UU => null !== UU));
          Rp(UU) ? UU.shadowRoot.adoptedStyleSheets = eU : "#document" === UU.nodeName && (UU.adoptedStyleSheets = eU), eU.length !== jU.length && nU < 10 && (setTimeout((() => FU(UU, jU)), 0 + 100 * nU), nU++)
        };
        FU(eU, UU.styleIds)
      }
      legacy_resolveMissingNode(UU, jU, eU, nU) {
        const {
          previousId: FU,
          nextId: OU
        } = nU, pU = FU && UU[FU], KU = OU && UU[OU];
        if (pU) {
          const {
            node: nU,
            mutation: FU
          } = pU;
          jU.insertBefore(nU, eU), delete UU[FU.node.id], delete this.legacy_missingNodeRetryMap[FU.node.id], (FU.previousId || FU.nextId) && this.legacy_resolveMissingNode(UU, jU, nU, FU)
        }
        if (KU) {
          const {
            node: nU,
            mutation: FU
          } = KU;
          jU.insertBefore(nU, eU.nextSibling), delete UU[FU.node.id], delete this.legacy_missingNodeRetryMap[FU.node.id], (FU.previousId || FU.nextId) && this.legacy_resolveMissingNode(UU, jU, nU, FU)
        }
      }
      moveAndHover(UU, jU, eU, nU, FU) {
        const OU = this.mirror.sG(eU);
        if (!OU) return this.debugNodeNotFound(FU, eU);
        const pU = Dp(OU, this.iframe),
          KU = UU * pU.absoluteScale + pU.x,
          TU = jU * pU.absoluteScale + pU.y;
        this.mouse.style.left = `${KU}px`, this.mouse.style.top = `${TU}px`, nU || this.drawMouseTail({
          x: KU,
          y: TU
        }), this.hoverElements(OU)
      }
      drawMouseTail(UU) {
        if (!this.mouseTail) return;
        const {
          lineCap: jU,
          lineWidth: eU,
          strokeStyle: nU,
          duration: FU
        } = !0 === this.config.mouseTail ? wT : Object.assign({}, wT, this.config.mouseTail), OU = () => {
          if (!this.mouseTail) return;
          const UU = this.mouseTail.getContext("2d");
          UU && this.tailPositions.length && (UU.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), UU.beginPath(), UU.lineWidth = eU, UU.lineCap = jU, UU.strokeStyle = nU, UU.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((jU => UU.lineTo(jU.x, jU.y))), UU.stroke())
        };
        this.tailPositions.push(UU), OU(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((jU => jU !== UU)), OU()
        }), FU / this.speedService.state.context.timer.speed)
      }
      hoverElements(UU) {
        var jU;
        null == (jU = this.lastHoveredRootNode || this.iframe.contentDocument) || jU.querySelectorAll(".\\:hover").forEach((UU => {
          UU.classList.remove(":hover")
        })), this.lastHoveredRootNode = UU.getRootNode();
        let eU = UU;
        for (; eU;) eU.classList && eU.classList.add(":hover"), eU = eU.parentElement
      }
      isUserInteraction(UU) {
        return UU.type === Zp.IncrementalSnapshot && (UU.data.source > rp.Mutation && UU.data.source <= rp.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Vp.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(UU, jU) {
        this.warn(`Node with id '${jU}' not found. `, UU)
      }
      warnCanvasMutationFailed(UU, jU) {
        this.warn("Has error on canvas update", jU, "canvas mutation:", UU)
      }
      debugNodeNotFound(UU, jU) {
        this.debug(`Node with id '${jU}' not found. `, UU)
      }
      warn() {
        if (this.config.showWarning) {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          this.config.logger.warn(TT, ...jU)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          this.config.logger.log(TT, ...jU)
        }
      }
    }
    const {
      addCustomEvent: AT
    } = ZK, {
      freezePage: lT
    } = ZK, {
      takeFullSnapshot: JT
    } = ZK
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);